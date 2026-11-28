export interface SpatialEntity {
  id: number;
  x: number;
  z: number;
  dead?: boolean;
}

/**
 * Uniform 2D Spatial Hash Grid for O(1) average neighbor and target lookups.
 * cellSize is tuned to ~2.5x average unit radius.
 */
export class SpatialHashGrid<T extends SpatialEntity> {
  public readonly cellSize: number;
  private readonly invCellSize: number;
  private readonly cells = new Map<number, T[]>();
  private readonly pool: T[][] = [];

  constructor(cellSize = 2.5) {
    this.cellSize = cellSize;
    this.invCellSize = 1 / cellSize;
  }

  private hashKey(cx: number, cz: number): number {
    // Supports grid coordinates in [-32768, 32767] without string allocation
    return ((cx + 32768) << 16) ^ (cz + 32768);
  }

  public clear(): void {
    for (const bucket of this.cells.values()) {
      bucket.length = 0;
      this.pool.push(bucket);
    }
    this.cells.clear();
  }

  public insert(entity: T): void {
    const cx = Math.floor(entity.x * this.invCellSize);
    const cz = Math.floor(entity.z * this.invCellSize);
    const key = this.hashKey(cx, cz);
    let bucket = this.cells.get(key);
    if (!bucket) {
      bucket = this.pool.pop() ?? [];
      this.cells.set(key, bucket);
    }
    bucket.push(entity);
  }

  public queryRadius(x: number, z: number, radius: number, out: T[] = []): T[] {
    out.length = 0;
    const minX = Math.floor((x - radius) * this.invCellSize);
    const maxX = Math.floor((x + radius) * this.invCellSize);
    const minZ = Math.floor((z - radius) * this.invCellSize);
    const maxZ = Math.floor((z + radius) * this.invCellSize);
    const rSq = radius * radius;

    for (let cx = minX; cx <= maxX; cx++) {
      for (let cz = minZ; cz <= maxZ; cz++) {
        const bucket = this.cells.get(this.hashKey(cx, cz));
        if (!bucket) continue;
        for (let i = 0; i < bucket.length; i++) {
          const item = bucket[i];
          if (item.dead) continue;
          const dx = item.x - x;
          const dz = item.z - z;
          if (dx * dx + dz * dz <= rSq) {
            out.push(item);
          }
        }
      }
    }
    return out;
  }

  public getOccupiedCells(): Array<{ cx: number; cz: number; count: number }> {
    const result: Array<{ cx: number; cz: number; count: number }> = [];
    for (const [key, bucket] of this.cells.entries()) {
      if (bucket.length === 0) continue;
      // Compute directly from first element to avoid bit-unhash sign edge cases
      const first = bucket[0];
      const cx = Math.floor(first.x * this.invCellSize);
      const cz = Math.floor(first.z * this.invCellSize);
      result.push({ cx, cz, count: bucket.length });
    }
    return result;
  }
}
