export interface TelemetryEvent {
  ts: string;
  runId: string;
  tSec: number;
  event: string;
  data: Record<string, unknown>;
}

/**
 * Structured JSONL event-stream telemetry recorder for agent feedback.
 * - Streams live events in dev mode to `POST /__telemetry` -> `.telemetry/events.jsonl`
 *   so coding agents can read real playtest signals directly from disk!
 * - Keeps an in-memory buffer + supports one-click `.jsonl` download in any environment.
 */
class TelemetryLogger {
  private runId = `run_${Date.now().toString(36)}`;
  private runElapsedSec = 0;
  private readonly buffer: TelemetryEvent[] = [];
  private readonly maxBuffer = 2000;
  private pendingBatch: TelemetryEvent[] = [];
  private flushTimer: number | null = null;
  private devSinkAvailable = true;

  public startRun(data: Record<string, unknown>): void {
    this.runId = `run_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 5)}`;
    this.runElapsedSec = 0;
    this.log('run_start', data);
  }

  public setRunTime(seconds: number): void {
    this.runElapsedSec = seconds;
  }

  public log(event: string, data: Record<string, unknown> = {}): void {
    const entry: TelemetryEvent = {
      ts: new Date().toISOString(),
      runId: this.runId,
      tSec: +this.runElapsedSec.toFixed(2),
      event,
      data,
    };
    this.buffer.push(entry);
    if (this.buffer.length > this.maxBuffer) {
      this.buffer.shift();
    }
    this.pendingBatch.push(entry);
    this.scheduleFlush();
  }

  private scheduleFlush(): void {
    if (
      !import.meta.env?.DEV ||
      !this.devSinkAvailable ||
      typeof window === 'undefined' ||
      typeof fetch === 'undefined'
    ) {
      return;
    }
    if (this.flushTimer !== null) return;
    this.flushTimer = window.setTimeout(() => {
      this.flushTimer = null;
      void this.flush();
    }, 900);
  }

  public async flush(): Promise<void> {
    if (!import.meta.env?.DEV || !this.devSinkAvailable || this.pendingBatch.length === 0) return;
    if (typeof fetch === 'undefined') return;
    const batch = this.pendingBatch.splice(0, this.pendingBatch.length);
    const body = batch.map((e) => JSON.stringify(e)).join('\n') + '\n';
    try {
      const res = await fetch('/__telemetry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-ndjson' },
        body,
      });
      if (!res.ok) {
        this.devSinkAvailable = false;
      }
    } catch {
      this.devSinkAvailable = false;
    }
  }

  public getEventCount(): number {
    return this.buffer.length;
  }

  public toJsonl(): string {
    return this.buffer.map((e) => JSON.stringify(e)).join('\n') + '\n';
  }

  public downloadJsonl(): void {
    if (typeof document === 'undefined') return;
    const blob = new Blob([this.toJsonl()], { type: 'application/x-ndjson' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `necro-telemetry-${this.runId}.jsonl`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }
}

export const telemetry = new TelemetryLogger();
