/**
 * Procedural Dark-Fantasy SVG Item Artwork for all Rewards & Dark Market Items.
 * Zero external image assets — every grimoire, dagger, arcane crystal, cultist apprentice,
 * dragon, dragon egg, golem, ossuary, bone shield, crown, potion, spell orb, squirrel hoard,
 * and royal coffer is rendered as a crisp, thematic vector illustration.
 */

export type RewardArtKind =
  | 'grimoire'
  | 'dagger'
  | 'arcane_crystal'
  | 'apprentice'
  | 'dragon'
  | 'dragon_egg'
  | 'golem'
  | 'ossuary'
  | 'bone_shield'
  | 'crown'
  | 'potion'
  | 'spell_fire'
  | 'spell_ice'
  | 'spell_lightning'
  | 'spell_missile'
  | 'squirrel_hoard'
  | 'treasury_chest';

export type RewardArtElement = 'fire' | 'ice' | 'lightning' | 'arcane' | 'blood' | 'necro' | 'gold';

export interface RewardArtDescriptor {
  kind: RewardArtKind;
  element: RewardArtElement;
  accent: string;
  secondary: string;
}

const ELEMENT_PALETTES: Record<RewardArtElement, { accent: string; secondary: string }> = {
  fire: { accent: '#ff7b29', secondary: '#ffcf5c' },
  ice: { accent: '#7ce8ff', secondary: '#c8f7ff' },
  lightning: { accent: '#c094ff', secondary: '#8af0ff' },
  arcane: { accent: '#df78ff', secondary: '#7ce8ff' },
  blood: { accent: '#e04858', secondary: '#ff96a2' },
  necro: { accent: '#62e688', secondary: '#dfd6c3' },
  gold: { accent: '#ffd166', secondary: '#fff0b3' },
};

function detectElement(id: string, title: string, tag: string): RewardArtElement {
  const hay = `${id} ${title} ${tag}`.toLowerCase();
  if (hay.includes('fire') || hay.includes('pyre') || hay.includes('inferno') || hay.includes('cinder')) {
    return 'fire';
  }
  if (hay.includes('ice') || hay.includes('frost') || hay.includes('blizzard') || hay.includes('glacial')) {
    return 'ice';
  }
  if (hay.includes('lightning') || hay.includes('storm') || hay.includes('tempest') || hay.includes('volt')) {
    return 'lightning';
  }
  if (hay.includes('blood') || hay.includes('rival') || hay.includes('sabotage')) {
    return 'blood';
  }
  if (hay.includes('arcane') || hay.includes('mana') || hay.includes('archmage') || hay.includes('temple')) {
    return 'arcane';
  }
  if (hay.includes('king') || hay.includes('crown') || hay.includes('gold') || hay.includes('coffer') || hay.includes('squirrel')) {
    return 'gold';
  }
  return 'necro';
}

/**
 * Pure deterministic classifier mapping any RewardOption or ShopItem to its exact thematic art kind.
 */
export function resolveRewardArtDescriptor(item: {
  id: string;
  title: string;
  tag?: string;
}): RewardArtDescriptor {
  const id = item.id.toLowerCase();
  const title = item.title.toLowerCase();
  const tag = (item.tag ?? '').toLowerCase();
  const hay = `${id} ${title} ${tag}`;
  const element = detectElement(id, title, tag);
  const pal = ELEMENT_PALETTES[element];

  let kind: RewardArtKind;

  if (hay.includes('dagger') || hay.includes('blade') || hay.includes('knife') || id.includes('sabotage')) {
    kind = 'dagger';
  } else if (id.includes('grimoire') || title.includes('grimoire') || tag.includes('grimoire') || id.startsWith('shop_spell_')) {
    kind = 'grimoire';
  } else if (id.includes('dragon_egg') || id.includes('consume_dragon') || title.includes('egg')) {
    kind = 'dragon_egg';
  } else if (id.includes('squirrel') || title.includes('squirrel')) {
    kind = 'squirrel_hoard';
  } else if (id.includes('tame_dragon') || id.includes('tame_ascend_dragons') || title.includes('dragon lieutenant') || title.includes('your dragons')) {
    kind = 'dragon';
  } else if (id.includes('apprentice') || id.includes('cultist') || title.includes('apprentice') || title.includes('cultist')) {
    kind = 'apprentice';
  } else if (id.includes('golem') || id.includes('fortify_lieutenants') || title.includes('golem')) {
    kind = 'golem';
  } else if (id.includes('shield') || title.includes('aegis') || title.includes('shield')) {
    kind = 'bone_shield';
  } else if (
    id.includes('king_immortality') ||
    id.includes('zombie_king') ||
    title.includes('crown of') ||
    id.includes('crown')
  ) {
    kind = 'crown';
  } else if (id.includes('heist') || title.includes('coffers') || title.includes('vault')) {
    kind = 'treasury_chest';
  } else if (id.includes('squirrel')) {
    kind = 'squirrel_hoard';
  } else if (id.includes('ossuary') || id.includes('grave_cap') || id.includes('king_legion') || title.includes('barrow')) {
    kind = 'ossuary';
  } else if (id.includes('regen') || id.includes('phylactery') || title.includes('elixir')) {
    kind = 'potion';
  } else if (id.includes('mana_wellspring') || id.includes('mastery_') || id.includes('spell_power') || title.includes('arcane')) {
    kind = 'arcane_crystal';
  } else if (id.includes('firestorm')) {
    kind = 'spell_fire';
  } else if (id.includes('frost_nova')) {
    kind = 'spell_ice';
  } else if (id.includes('chain_lightning')) {
    kind = 'spell_lightning';
  } else if (id.includes('missile') || title.includes('seeker')) {
    kind = 'spell_missile';
  } else {
    kind = 'arcane_crystal';
  }

  return { kind, element, accent: pal.accent, secondary: pal.secondary };
}

function buildArtBody(desc: RewardArtDescriptor): string {
  const { kind, element, accent, secondary } = desc;

  switch (kind) {
    case 'grimoire':
      return `
        <!-- Leather-bound Gothic Spell Grimoire -->
        <rect x="20" y="16" width="44" height="52" rx="4" fill="#2c1824" stroke="${accent}" stroke-width="2.2"/>
        <rect x="20" y="16" width="10" height="52" rx="2" fill="#1a0d16" stroke="#8a6d3b" stroke-width="1.4"/>
        <rect x="61" y="20" width="5" height="44" rx="1" fill="#e6d8b8"/>
        <line x1="63.5" y1="22" x2="63.5" y2="62" stroke="#a69574" stroke-width="1"/>
        <!-- Brass corner clasps -->
        <path d="M29 17 L37 17 L29 25 Z M63 17 L55 17 L63 25 Z M29 67 L37 67 L29 59 Z M63 67 L55 67 L63 59 Z" fill="#d4a644"/>
        <!-- Glowing arcane rune emblem on cover -->
        <circle cx="46" cy="42" r="11" fill="rgba(0,0,0,0.45)" stroke="${accent}" stroke-width="1.8"/>
        <polygon points="46,32 53,46 39,46" fill="none" stroke="${secondary}" stroke-width="1.5"/>
        <polygon points="46,52 53,38 39,38" fill="none" stroke="${accent}" stroke-width="1.5"/>
        <circle cx="46" cy="42" r="2.6" fill="${secondary}"/>
        <circle cx="25" cy="28" r="1.6" fill="#d4a644"/>
        <circle cx="25" cy="42" r="1.6" fill="#d4a644"/>
        <circle cx="25" cy="56" r="1.6" fill="#d4a644"/>
      `;

    case 'dagger':
      return `
        <!-- Wicked Curved Dark-Fantasy Dagger -->
        <g transform="rotate(-12 42 42)">
          <!-- Gleaming fuller blade -->
          <path d="M56 14 C62 24 58 38 45 48 L36 39 C44 29 48 21 56 14 Z" fill="#cfd6e2" stroke="#5b6270" stroke-width="1.6"/>
          <path d="M55 16 C58 24 54 34 44 43" fill="none" stroke="#ffffff" stroke-width="1.6" opacity="0.85"/>
          <path d="M55 16 L40 42" stroke="${accent}" stroke-width="1.5" opacity="0.8"/>
          <!-- Runed crossguard -->
          <path d="M27 36 L49 54 L45 57 L24 40 Z" fill="#c59f56" stroke="#4a3719" stroke-width="1.4"/>
          <circle cx="38" cy="46" r="3" fill="${accent}"/>
          <!-- Leather-wrapped hilt & skull pommel -->
          <path d="M35 48 L22 61 L27 66 L40 53 Z" fill="#3a231c" stroke="#1c110e" stroke-width="1.4"/>
          <line x1="27" y1="56" x2="32" y2="61" stroke="#8a6d3b" stroke-width="1.5"/>
          <line x1="31" y1="52" x2="36" y2="57" stroke="#8a6d3b" stroke-width="1.5"/>
          <circle cx="22" cy="64" r="4.5" fill="#d4a644" stroke="#4a3719" stroke-width="1.4"/>
          <circle cx="22" cy="64" r="1.8" fill="${secondary}"/>
        </g>
      `;

    case 'arcane_crystal':
      return `
        <!-- Floating Faceted Arcane Crystal & Orbiting Shards -->
        <ellipse cx="42" cy="68" rx="18" ry="5" fill="rgba(0,0,0,0.45)" stroke="${accent}" stroke-width="1.2" opacity="0.7"/>
        <polygon points="42,12 56,36 48,64 36,64 28,36" fill="${accent}" stroke="${secondary}" stroke-width="1.8"/>
        <polygon points="42,12 42,64 28,36" fill="rgba(16,10,28,0.34)"/>
        <polygon points="42,12 56,36 42,40" fill="${secondary}" opacity="0.55"/>
        <polygon points="22,28 26,38 20,46 17,36" fill="${secondary}" opacity="0.85"/>
        <polygon points="62,24 67,34 61,44 58,34" fill="${accent}" opacity="0.85"/>
        <circle cx="42" cy="36" r="4" fill="#ffffff" opacity="0.75"/>
      `;

    case 'apprentice': {
      const robeFill =
        element === 'fire' ? '#6e1e18' : element === 'ice' ? '#1c4460' : '#35225c';
      return `
        <!-- Robed Elemental Cultist Apprentice Portrait -->
        <path d="M20 72 C22 50 30 44 42 44 C54 44 62 50 64 72 Z" fill="${robeFill}" stroke="#16111a" stroke-width="2"/>
        <path d="M34 45 L42 66 L50 45" fill="none" stroke="#d4a644" stroke-width="2"/>
        <!-- Pointed hood & shadowed face -->
        <path d="M26 44 C26 24 34 15 42 13 C50 15 58 24 58 44 Z" fill="${robeFill}" stroke="${accent}" stroke-width="1.8"/>
        <ellipse cx="42" cy="36" rx="10" ry="11" fill="#0d0a12"/>
        <!-- Glowing cultist eyes -->
        <circle cx="38" cy="35" r="2.2" fill="${secondary}"/>
        <circle cx="46" cy="35" r="2.2" fill="${secondary}"/>
        <!-- Glowing elemental staff -->
        <line x1="62" y1="22" x2="62" y2="70" stroke="#6b4c32" stroke-width="3.2" stroke-linecap="round"/>
        <circle cx="62" cy="22" r="7" fill="${accent}" stroke="${secondary}" stroke-width="1.8"/>
        <circle cx="62" cy="22" r="3" fill="#ffffff" opacity="0.85"/>
      `;
    }

    case 'dragon': {
      const scaleFill =
        element === 'fire' ? '#7a2018' : element === 'ice' ? '#255878' : '#3d286e';
      return `
        <!-- Winged Undead Elemental Dragon Bust -->
        <!-- Spread ribbed wings -->
        <path d="M40 44 L10 24 L16 46 L26 42 L20 56 L38 52 Z" fill="${scaleFill}" stroke="${accent}" stroke-width="1.6"/>
        <path d="M44 44 L74 24 L68 46 L58 42 L64 56 L46 52 Z" fill="${scaleFill}" stroke="${accent}" stroke-width="1.6"/>
        <!-- Neck & horned dragon head -->
        <path d="M33 70 L36 44 L48 44 L51 70 Z" fill="${scaleFill}" stroke="#18121c" stroke-width="1.6"/>
        <path d="M30 34 L36 22 L48 22 L54 34 L48 48 L36 48 Z" fill="${scaleFill}" stroke="${accent}" stroke-width="1.8"/>
        <!-- Swept dragon horns -->
        <path d="M35 23 L24 11 L32 27 Z" fill="#dfd6c3"/>
        <path d="M49 23 L60 11 L52 27 Z" fill="#dfd6c3"/>
        <!-- Glowing eyes & fiery/frost/storm breath maw -->
        <polygon points="35,32 40,34 36,36" fill="${secondary}"/>
        <polygon points="49,32 44,34 48,36" fill="${secondary}"/>
        <path d="M38 43 L42 46 L46 43" fill="none" stroke="${secondary}" stroke-width="2"/>
        <!-- Mini draconic crown crest -->
        <polygon points="37,22 42,14 47,22" fill="#ffd166" stroke="${accent}" stroke-width="1.2"/>
      `;
    }

    case 'dragon_egg':
      return `
        <!-- Scaled Elemental Dragon Egg in Volcanic/Crystal Nest -->
        <path d="M16 64 L28 54 L42 59 L56 54 L68 64 L62 72 L22 72 Z" fill="#322a2e" stroke="#18131a" stroke-width="1.6"/>
        <path d="M42 14 C56 14 63 34 61 52 C59 62 51 67 42 67 C33 67 25 62 23 52 C21 34 28 14 42 14 Z" fill="#2e2430" stroke="${accent}" stroke-width="2.2"/>
        <!-- Glowing elemental cracks & dragon scales -->
        <path d="M42 18 L37 30 L45 39 L38 51 L44 62" fill="none" stroke="${secondary}" stroke-width="2.2"/>
        <path d="M45 39 L55 34 M37 30 L28 36 M38 51 L52 52" fill="none" stroke="${accent}" stroke-width="1.6"/>
        <circle cx="45" cy="39" r="3" fill="#ffffff" opacity="0.8"/>
      `;

    case 'golem': {
      const rockCol =
        element === 'blood' ? '#801c26' : element === 'ice' ? '#58788a' : '#8a6240';
      return `
        <!-- Hulking Rune-Carved Golem Construct -->
        <rect x="18" y="34" width="48" height="34" rx="5" fill="${rockCol}" stroke="#1c1618" stroke-width="2"/>
        <rect x="12" y="36" width="12" height="24" rx="3" fill="${rockCol}" stroke="#1c1618" stroke-width="1.8"/>
        <rect x="60" y="36" width="12" height="24" rx="3" fill="${rockCol}" stroke="#1c1618" stroke-width="1.8"/>
        <!-- Blocky Golem Head -->
        <rect x="30" y="16" width="24" height="20" rx="3" fill="${rockCol}" stroke="${accent}" stroke-width="1.8"/>
        <rect x="34" y="23" width="5" height="4" fill="${secondary}"/>
        <rect x="45" y="23" width="5" height="4" fill="${secondary}"/>
        <!-- Glowing runic chest core -->
        <polygon points="42,42 50,51 42,60 34,51" fill="${accent}" stroke="${secondary}" stroke-width="1.8"/>
        <circle cx="42" cy="51" r="3" fill="#ffffff" opacity="0.8"/>
      `;
    }

    case 'ossuary':
      return `
        <!-- Gothic Ossuary Crypt & Glowing Skulls -->
        <path d="M16 70 L16 34 C16 18 28 12 42 12 C56 12 68 18 68 34 L68 70 Z" fill="#2c2832" stroke="#8a6d3b" stroke-width="2"/>
        <path d="M24 70 L24 38 C24 26 32 21 42 21 C52 21 60 26 60 38 L60 70 Z" fill="#120f17"/>
        <!-- Central Skull & Crossed Bones -->
        <line x1="27" y1="62" x2="57" y2="48" stroke="#cfc5ae" stroke-width="4" stroke-linecap="round"/>
        <line x1="27" y1="48" x2="57" y2="62" stroke="#cfc5ae" stroke-width="4" stroke-linecap="round"/>
        <circle cx="42" cy="41" r="12" fill="#e6dcc6" stroke="#3b342b" stroke-width="1.6"/>
        <rect x="35" y="48" width="14" height="7" rx="2" fill="#dfd6c3" stroke="#3b342b" stroke-width="1.4"/>
        <circle cx="37.5" cy="40" r="2.7" fill="#120f17"/>
        <circle cx="46.5" cy="40" r="2.7" fill="#120f17"/>
        <circle cx="37.5" cy="40" r="1.4" fill="#62e688"/>
        <circle cx="46.5" cy="40" r="1.4" fill="#62e688"/>
      `;

    case 'bone_shield':
      return `
        <!-- Ornate Runed Bone Aegis Kite Shield -->
        <path d="M42 13 L64 22 L61 48 C59 60 51 68 42 73 C33 68 25 60 23 48 L20 22 Z" fill="#253632" stroke="#dfd6c3" stroke-width="2.8"/>
        <path d="M42 19 L58 26 L56 46 C54 55 48 62 42 66 C36 62 30 55 28 46 L26 26 Z" fill="#182624" stroke="#7be8c4" stroke-width="1.6"/>
        <!-- Rib-bone cross struts -->
        <line x1="42" y1="20" x2="42" y2="64" stroke="#dfd6c3" stroke-width="3"/>
        <path d="M29 36 Q42 42 55 36" fill="none" stroke="#dfd6c3" stroke-width="2.6"/>
        <path d="M31 48 Q42 53 53 48" fill="none" stroke="#dfd6c3" stroke-width="2.2"/>
        <circle cx="42" cy="39" r="5.5" fill="#7be8c4" stroke="#ffffff" stroke-width="1.4"/>
      `;

    case 'crown':
      return `
        <!-- Grand Sovereign Royal Crown -->
        <path d="M22 52 C22 34 32 28 42 28 C52 28 62 34 62 52 Z" fill="#5e1420"/>
        <polygon points="16,58 14,28 28,42 42,16 56,42 70,28 68,58" fill="#d4a644" stroke="#ffe89e" stroke-width="2"/>
        <rect x="16" y="54" width="52" height="10" rx="2" fill="#b88424" stroke="#ffe89e" stroke-width="1.6"/>
        <circle cx="42" cy="16" r="4" fill="${accent}"/>
        <circle cx="14" cy="28" r="3" fill="${secondary}"/>
        <circle cx="70" cy="28" r="3" fill="${secondary}"/>
        <circle cx="42" cy="59" r="3.4" fill="#ff4d6d"/>
        <circle cx="28" cy="59" r="2.6" fill="#7ce8ff"/>
        <circle cx="56" cy="59" r="2.6" fill="#62e688"/>
      `;

    case 'potion': {
      const liquid = element === 'blood' ? '#c92a38' : '#38b87c';
      const glow = element === 'blood' ? '#ff6b7a' : '#78e08f';
      return `
        <!-- Ornate Phylactery / Elixir Flask -->
        <rect x="36" y="14" width="12" height="7" rx="2" fill="#8a6236" stroke="#d4a644" stroke-width="1.4"/>
        <rect x="34" y="21" width="16" height="8" rx="2" fill="#cfd8e3" opacity="0.45" stroke="#d4a644" stroke-width="1.6"/>
        <circle cx="42" cy="50" r="21" fill="rgba(18,16,24,0.85)" stroke="#c8d4e0" stroke-width="2.2"/>
        <path d="M23 48 C30 44 54 54 61 48 A20 20 0 1 1 23 48 Z" fill="${liquid}"/>
        <circle cx="36" cy="52" r="3" fill="${glow}" opacity="0.8"/>
        <circle cx="48" cy="58" r="2.2" fill="${glow}" opacity="0.8"/>
        <path d="M29 39 A15 15 0 0 1 38 32" fill="none" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round" opacity="0.7"/>
      `;
    }

    case 'spell_fire':
      return `
        <!-- Blazing Firestorm Meteor Vortex -->
        <circle cx="42" cy="44" r="24" fill="rgba(255,90,24,0.22)" stroke="#ff6b24" stroke-width="1.6" stroke-dasharray="5 3"/>
        <path d="M42 14 C52 26 62 34 58 50 C55 62 48 68 42 68 C30 68 24 58 26 45 C28 34 34 26 42 14 Z" fill="#e84918" stroke="#ffcf5c" stroke-width="1.8"/>
        <path d="M42 28 C48 36 52 44 49 54 C47 61 44 64 42 64 C36 64 33 58 34 50 C35 42 38 36 42 28 Z" fill="#ffb830"/>
        <circle cx="42" cy="53" r="6" fill="#fff3c4"/>
      `;

    case 'spell_ice':
      return `
        <!-- Crystalline Blizzard Nova Snowflake & Ice Spires -->
        <circle cx="42" cy="42" r="23" fill="rgba(110,201,240,0.2)" stroke="#7ce8ff" stroke-width="1.6"/>
        <g stroke="#b8f4ff" stroke-width="3" stroke-linecap="round">
          <line x1="42" y1="15" x2="42" y2="69"/>
          <line x1="18" y1="29" x2="66" y2="55"/>
          <line x1="66" y1="29" x2="18" y2="55"/>
        </g>
        <polygon points="42,27 52,42 42,57 32,42" fill="#7ce8ff" stroke="#ffffff" stroke-width="1.8"/>
        <circle cx="42" cy="42" r="4.5" fill="#ffffff"/>
      `;

    case 'spell_lightning':
      return `
        <!-- Forked Chain Lightning Storm Bolt -->
        <circle cx="42" cy="42" r="24" fill="rgba(183,140,255,0.2)" stroke="#b78cff" stroke-width="1.6"/>
        <polygon points="48,13 25,44 40,44 33,71 59,38 44,38" fill="#8af0ff" stroke="#ffffff" stroke-width="1.8"/>
        <path d="M24 26 L34 32 M58 56 L48 50" stroke="#cfa6ff" stroke-width="2" stroke-linecap="round"/>
      `;

    case 'spell_missile':
      return `
        <!-- Homing Seeker Magic Missiles -->
        <circle cx="56" cy="28" r="11" fill="none" stroke="#78e08f" stroke-width="1.6" stroke-dasharray="3 2"/>
        <circle cx="56" cy="28" r="3" fill="#ff5c7c"/>
        <path d="M16 62 Q30 56 51 32" fill="none" stroke="#62e688" stroke-width="3" stroke-linecap="round"/>
        <path d="M14 44 Q32 34 50 28" fill="none" stroke="#9cf0ff" stroke-width="2.5" stroke-linecap="round"/>
        <path d="M30 68 Q46 58 55 34" fill="none" stroke="#df78ff" stroke-width="2.5" stroke-linecap="round"/>
        <circle cx="51" cy="32" r="4" fill="#ffffff"/>
      `;

    case 'squirrel_hoard':
      return `
        <!-- Crowned Squirrel King Golden Acorn Hoard -->
        <path d="M22 40 C22 26 30 22 42 22 C54 22 62 26 62 40 Z" fill="#7a4218" stroke="#d4a644" stroke-width="1.8"/>
        <path d="M26 39 C26 56 33 67 42 70 C51 67 58 56 58 39 Z" fill="#e6b038" stroke="#fff0a6" stroke-width="1.8"/>
        <polygon points="32,22 36,12 42,19 48,12 52,22" fill="#ffd166" stroke="#ff9436" stroke-width="1.4"/>
        <path d="M14 54 L24 54 M12 60 L22 60 M60 54 L70 54" stroke="#8df078" stroke-width="2.2" stroke-linecap="round"/>
      `;

    case 'treasury_chest':
      return `
        <!-- Overflowing Royal Gold Coffer + Rogue Dagger -->
        <rect x="18" y="38" width="48" height="28" rx="3" fill="#5c361a" stroke="#d4a644" stroke-width="2"/>
        <path d="M18 38 L24 24 L60 24 L66 38 Z" fill="#754520" stroke="#d4a644" stroke-width="1.8"/>
        <!-- Glowing pile of stolen gold coins -->
        <circle cx="32" cy="36" r="5" fill="#ffd166"/>
        <circle cx="42" cy="33" r="6" fill="#ffe07a"/>
        <circle cx="52" cy="36" r="5" fill="#ffd166"/>
        <rect x="38" y="45" width="8" height="10" rx="1.5" fill="#ffd166" stroke="#3d2410" stroke-width="1.4"/>
        <!-- Crossed rogue dagger accent -->
        <path d="M58 14 L66 22 L54 34 L48 28 Z" fill="#cfd6e2" stroke="#5b6270" stroke-width="1.3"/>
      `;
  }
}

/**
 * Generates an inline SVG illustration medallion for any RewardOption or ShopItem.
 */
export function buildRewardItemArtSvg(item: {
  id: string;
  title: string;
  tag?: string;
}): string {
  const desc = resolveRewardArtDescriptor(item);
  const body = buildArtBody(desc);
  return `
    <svg class="reward-art-svg" data-art-kind="${desc.kind}" viewBox="0 0 84 84" width="76" height="76" aria-hidden="true">
      <defs>
        <radialGradient id="rg-${desc.kind}-${desc.element}" cx="50%" cy="42%" r="58%">
          <stop offset="0%" stop-color="${desc.accent}" stop-opacity="0.28"/>
          <stop offset="72%" stop-color="#14101a" stop-opacity="0.92"/>
          <stop offset="100%" stop-color="#0b090f" stop-opacity="0.98"/>
        </radialGradient>
      </defs>
      <rect x="3" y="3" width="78" height="78" rx="12" fill="url(#rg-${desc.kind}-${desc.element})" stroke="${desc.accent}" stroke-width="2" stroke-opacity="0.72"/>
      <rect x="7" y="7" width="70" height="70" rx="9" fill="none" stroke="#8a6d3b" stroke-width="1" stroke-opacity="0.45"/>
      ${body}
    </svg>
  `.trim();
}
