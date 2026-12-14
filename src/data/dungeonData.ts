import {
  EnemyArchetype,
  EnemyTier,
  EquipSlot,
  GearItem,
  HeroClassId,
  Rarity,
  SkillElement,
  StageDef,
} from '../types/game';
import {
  FROSTCROWN_HARD_STAGE,
  FROSTCROWN_TRIAL_STAGE,
  createGearItem,
} from './gameData';

export type DungeonDifficulty = 'normal' | 'hard';
export type DungeonRank = 'S' | 'A' | 'B' | 'C' | 'D';

export interface DungeonBuffTotals {
  atkPct: number;
  defPct: number;
  maxHpPct: number;
  critRate: number;
  critDmg: number;
  lightGainPct: number;
  bossDmgPct: number;
  postBattleHealPct: number;
}

export interface DungeonRelicDef {
  id: string;
  name: string;
  desc: string;
  tag: string;
  color: string;
  apply: (b: DungeonBuffTotals) => DungeonBuffTotals;
}

export interface DungeonEncounterUnit {
  name: string;
  tier: EnemyTier;
  archetype: EnemyArchetype;
  element: SkillElement | 'Chaos';
  hpMult: number;
  atkMult: number;
  isBossUnit?: boolean;
  isGeneralBoss?: boolean;
}

export interface DungeonEncounterWave {
  eventTag: string;
  isBossReward: boolean;
  isGeneralBoss?: boolean;
  units: DungeonEncounterUnit[];
}

export type DungeonNodeKind =
  | 'entry'
  | 'elite'
  | 'shrine'
  | 'gauntlet'
  | 'forge'
  | 'miniboss'
  | 'vanguard'
  | 'altar'
  | 'boss';

export interface DungeonNodeDef {
  id: string;
  stageNum: number; // 1..7
  lane: 'center' | 'top' | 'bottom';
  kind: DungeonNodeKind;
  title: string;
  subtitle: string;
  riskLabel: 'Standard' | 'High Risk' | 'Tactical' | 'Mini-Boss' | 'Final Boss';
  routeScoreBonus: number;
  healPctOnEnter?: number;
  lightBonusOnEnter?: number;
  offersRelicChoice?: boolean;
  bonusGold: number;
  bonusEssence: number;
  bonusShards: number;
  waves: DungeonEncounterWave[];
  nextNodeIds: string[];
  recommendedBossDebuffPct?: number;
}

export interface DungeonRatingTierDef {
  rank: DungeonRank;
  minScore: number;
  title: string;
  color: string;
  borderColor: string;
  bgColor: string;
  legendaryChance: number; // 0..1
  epicChance: number;
  rareChance: number;
  sealChance: number;
  bonusGearChance: number;
  crests: number;
  resourceMult: number;
}

export const DUNGEON_RATING_TABLES: Record<DungeonDifficulty, DungeonRatingTierDef[]> = {
  normal: [
    {
      rank: 'S',
      minScore: 820,
      title: 'Apex Spire Conqueror',
      color: '#FBBF24',
      borderColor: '#F59E0B',
      bgColor: '#2A1F0B',
      legendaryChance: 0.25,
      epicChance: 0.55,
      rareChance: 0.2,
      sealChance: 0.45,
      bonusGearChance: 0.35,
      crests: 2,
      resourceMult: 1.5,
    },
    {
      rank: 'A',
      minScore: 680,
      title: 'Valiant Pathfinder',
      color: '#C084FC',
      borderColor: '#A855F7',
      bgColor: '#211330',
      legendaryChance: 0.15,
      epicChance: 0.5,
      rareChance: 0.35,
      sealChance: 0.35,
      bonusGearChance: 0.2,
      crests: 1,
      resourceMult: 1.25,
    },
    {
      rank: 'B',
      minScore: 530,
      title: 'Steady Delver',
      color: '#38BDF8',
      borderColor: '#0EA5E9',
      bgColor: '#0C2133',
      legendaryChance: 0.08,
      epicChance: 0.42,
      rareChance: 0.5,
      sealChance: 0.25,
      bonusGearChance: 0.1,
      crests: 1,
      resourceMult: 1.0,
    },
    {
      rank: 'C',
      minScore: 390,
      title: 'Cautious Raider',
      color: '#34D399',
      borderColor: '#10B981',
      bgColor: '#0B241C',
      legendaryChance: 0.03,
      epicChance: 0.3,
      rareChance: 0.67,
      sealChance: 0.15,
      bonusGearChance: 0,
      crests: 1,
      resourceMult: 0.85,
    },
    {
      rank: 'D',
      minScore: 0,
      title: 'Battered Survivor',
      color: '#94A3B8',
      borderColor: '#64748B',
      bgColor: '#171E2B',
      legendaryChance: 0.01,
      epicChance: 0.19,
      rareChance: 0.8,
      sealChance: 0.08,
      bonusGearChance: 0,
      crests: 1,
      resourceMult: 0.7,
    },
  ],
  hard: [
    {
      rank: 'S',
      minScore: 820,
      title: 'Abyssal Sovereign',
      color: '#FBBF24',
      borderColor: '#F59E0B',
      bgColor: '#2A1F0B',
      legendaryChance: 0.6,
      epicChance: 0.35,
      rareChance: 0.05,
      sealChance: 0.75,
      bonusGearChance: 0.5,
      crests: 3,
      resourceMult: 1.6,
    },
    {
      rank: 'A',
      minScore: 680,
      title: 'Rimebreaker Elite',
      color: '#E879F9',
      borderColor: '#D946EF',
      bgColor: '#2A1230',
      legendaryChance: 0.42,
      epicChance: 0.43,
      rareChance: 0.15,
      sealChance: 0.6,
      bonusGearChance: 0.3,
      crests: 2,
      resourceMult: 1.35,
    },
    {
      rank: 'B',
      minScore: 530,
      title: 'Spire Challenger',
      color: '#38BDF8',
      borderColor: '#0EA5E9',
      bgColor: '#0C2133',
      legendaryChance: 0.25,
      epicChance: 0.5,
      rareChance: 0.25,
      sealChance: 0.45,
      bonusGearChance: 0.15,
      crests: 2,
      resourceMult: 1.1,
    },
    {
      rank: 'C',
      minScore: 390,
      title: 'Enduring Vanguard',
      color: '#34D399',
      borderColor: '#10B981',
      bgColor: '#0B241C',
      legendaryChance: 0.12,
      epicChance: 0.48,
      rareChance: 0.4,
      sealChance: 0.3,
      bonusGearChance: 0,
      crests: 1,
      resourceMult: 0.9,
    },
    {
      rank: 'D',
      minScore: 0,
      title: 'Scarred Victor',
      color: '#94A3B8',
      borderColor: '#64748B',
      bgColor: '#171E2B',
      legendaryChance: 0.05,
      epicChance: 0.35,
      rareChance: 0.6,
      sealChance: 0.15,
      bonusGearChance: 0,
      crests: 1,
      resourceMult: 0.75,
    },
  ],
};

export const INITIAL_DUNGEON_BUFFS: DungeonBuffTotals = {
  atkPct: 0,
  defPct: 0,
  maxHpPct: 0,
  critRate: 0,
  critDmg: 0,
  lightGainPct: 0,
  bossDmgPct: 0,
  postBattleHealPct: 0,
};

export const DUNGEON_RELICS: DungeonRelicDef[] = [
  {
    id: 'shatter_edge',
    name: 'Shatter Edge',
    desc: '+18% Hero ATK for the rest of this dungeon run.',
    tag: 'Offense',
    color: '#F97316',
    apply: (b) => ({ ...b, atkPct: b.atkPct + 18 }),
  },
  {
    id: 'solar_prism',
    name: 'Solar Prism',
    desc: '+12% Crit Rate and +25% Crit DMG.',
    tag: 'Precision',
    color: '#FBBF24',
    apply: (b) => ({ ...b, critRate: b.critRate + 12, critDmg: b.critDmg + 25 }),
  },
  {
    id: 'glacial_ward',
    name: 'Glacial Ward',
    desc: '+22% DEF and +18% Max HP.',
    tag: 'Defense',
    color: '#38BDF8',
    apply: (b) => ({ ...b, defPct: b.defPct + 22, maxHpPct: b.maxHpPct + 18 }),
  },
  {
    id: 'luminous_core',
    name: 'Luminous Core',
    desc: '+40% Light Charge gain on Strikes, Skills & Guard.',
    tag: 'Ultimate',
    color: '#FACC15',
    apply: (b) => ({ ...b, lightGainPct: b.lightGainPct + 40 }),
  },
  {
    id: 'bossbane_sigil',
    name: 'Bossbane Sigil',
    desc: '+28% Damage dealt against Mini-Bosses and Bosses.',
    tag: 'Slayer',
    color: '#F43F5E',
    apply: (b) => ({ ...b, bossDmgPct: b.bossDmgPct + 28 }),
  },
  {
    id: 'vampiric_rune',
    name: 'Vitality Conduit',
    desc: 'Recover +14% Max HP after clearing each stage.',
    tag: 'Sustain',
    color: '#34D399',
    apply: (b) => ({ ...b, postBattleHealPct: b.postBattleHealPct + 14 }),
  },
];

export function getDungeonBaseStage(difficulty: DungeonDifficulty): StageDef {
  return difficulty === 'hard' ? FROSTCROWN_HARD_STAGE : FROSTCROWN_TRIAL_STAGE;
}

export function createDungeonRunNodes(difficulty: DungeonDifficulty): DungeonNodeDef[] {
  const base = getDungeonBaseStage(difficulty);
  const isHard = difficulty === 'hard';
  const mainEl: SkillElement | 'Chaos' = isHard ? 'Chaos' : 'Void';
  const secEl: SkillElement | 'Chaos' = 'Void';

  const regName = base.enemyName;
  const eliteName = base.eliteName ?? 'Frostveil Spellblade';
  const miniName = base.minibossName ?? 'Rime-Shade Brute';
  const bossName = base.bossName;

  return [
    // STAGE 1 — ENTRY
    {
      id: 'n1_entry',
      stageNum: 1,
      lane: 'center',
      kind: 'entry',
      title: 'Spire Outer Gate',
      subtitle: 'Breach the outer Frostcrown sentry line.',
      riskLabel: 'Standard',
      routeScoreBonus: 40,
      bonusGold: isHard ? 90 : 50,
      bonusEssence: isHard ? 3 : 2,
      bonusShards: 1,
      nextNodeIds: ['n2_elite', 'n2_shrine'],
      waves: [
        {
          eventTag: 'Gate Sentries',
          isBossReward: false,
          units: [
            { name: regName, tier: 'regular', archetype: 'rime', element: secEl, hpMult: 0.42, atkMult: 0.46 },
            { name: `${regName} Scout`, tier: 'regular', archetype: 'corsair', element: secEl, hpMult: 0.36, atkMult: 0.42 },
            { name: `${regName} Guard`, tier: 'regular', archetype: 'rime', element: secEl, hpMult: 0.38, atkMult: 0.44 },
          ],
        },
        {
          eventTag: 'Gatekeeper Elite',
          isBossReward: false,
          units: [
            { name: eliteName, tier: 'elite', archetype: 'rime', element: mainEl, hpMult: 0.72, atkMult: 0.74 },
            { name: regName, tier: 'regular', archetype: 'rime', element: secEl, hpMult: 0.36, atkMult: 0.42 },
            { name: `${regName} Archer`, tier: 'regular', archetype: 'corsair', element: secEl, hpMult: 0.34, atkMult: 0.4 },
          ],
        },
      ],
    },

    // STAGE 2 — BRANCHING CHOICE
    {
      id: 'n2_elite',
      stageNum: 2,
      lane: 'top',
      kind: 'elite',
      title: 'Rimeblade Ambush',
      subtitle: 'High-risk elite squad · +Score & Relic Boon.',
      riskLabel: 'High Risk',
      routeScoreBonus: 95,
      offersRelicChoice: true,
      bonusGold: isHard ? 140 : 80,
      bonusEssence: isHard ? 5 : 3,
      bonusShards: 2,
      nextNodeIds: ['n3_gauntlet', 'n3_forge'],
      waves: [
        {
          eventTag: 'Rimeblade Vanguard',
          isBossReward: false,
          units: [
            { name: eliteName, tier: 'elite', archetype: 'rime', element: mainEl, hpMult: 0.78, atkMult: 0.76 },
            { name: `${regName} Warden`, tier: 'regular', archetype: 'siege', element: secEl, hpMult: 0.42, atkMult: 0.46 },
            { name: `${regName} Stalker`, tier: 'regular', archetype: 'corsair', element: secEl, hpMult: 0.36, atkMult: 0.44 },
          ],
        },
        {
          eventTag: 'Twin Spellblades',
          isBossReward: false,
          units: [
            { name: eliteName, tier: 'elite', archetype: 'rime', element: mainEl, hpMult: 0.84, atkMult: 0.8 },
            { name: `${eliteName} Twin`, tier: 'elite', archetype: 'cantor', element: mainEl, hpMult: 0.76, atkMult: 0.76 },
            { name: regName, tier: 'regular', archetype: 'rime', element: secEl, hpMult: 0.36, atkMult: 0.44 },
          ],
        },
      ],
    },
    {
      id: 'n2_shrine',
      stageNum: 2,
      lane: 'bottom',
      kind: 'shrine',
      title: 'Frozen Wayshrine',
      subtitle: 'Shorter patrol · Heal 25% HP & choose Relic.',
      riskLabel: 'Tactical',
      routeScoreBonus: 55,
      healPctOnEnter: 25,
      offersRelicChoice: true,
      bonusGold: isHard ? 95 : 55,
      bonusEssence: isHard ? 3 : 2,
      bonusShards: 1,
      nextNodeIds: ['n3_gauntlet', 'n3_forge'],
      waves: [
        {
          eventTag: 'Shrine Wardens',
          isBossReward: false,
          units: [
            { name: eliteName, tier: 'elite', archetype: 'acolyte', element: secEl, hpMult: 0.66, atkMult: 0.68 },
            { name: regName, tier: 'regular', archetype: 'rime', element: secEl, hpMult: 0.36, atkMult: 0.42 },
            { name: `${regName} Acolyte`, tier: 'regular', archetype: 'acolyte', element: secEl, hpMult: 0.34, atkMult: 0.4 },
          ],
        },
      ],
    },

    // STAGE 3 — BRANCHING CHOICE
    {
      id: 'n3_gauntlet',
      stageNum: 3,
      lane: 'top',
      kind: 'gauntlet',
      title: 'Shattered Armory',
      subtitle: 'Heavy armored siege waves · +High Rating Score.',
      riskLabel: 'High Risk',
      routeScoreBonus: 95,
      bonusGold: isHard ? 150 : 90,
      bonusEssence: isHard ? 5 : 3,
      bonusShards: 2,
      nextNodeIds: ['n4_miniboss'],
      waves: [
        {
          eventTag: 'Ironclad Line',
          isBossReward: false,
          units: [
            { name: `${eliteName} Bastion`, tier: 'elite', archetype: 'siege', element: mainEl, hpMult: 0.85, atkMult: 0.78 },
            { name: `${regName} Pikeman`, tier: 'regular', archetype: 'siege', element: secEl, hpMult: 0.44, atkMult: 0.48 },
            { name: `${regName} Sapper`, tier: 'regular', archetype: 'rime', element: secEl, hpMult: 0.38, atkMult: 0.46 },
          ],
        },
        {
          eventTag: 'Armory Champions',
          isBossReward: false,
          units: [
            { name: `${eliteName} Captain`, tier: 'elite', archetype: 'cenotaph', element: mainEl, hpMult: 0.9, atkMult: 0.84 },
            { name: eliteName, tier: 'elite', archetype: 'rime', element: secEl, hpMult: 0.72, atkMult: 0.76 },
            { name: regName, tier: 'regular', archetype: 'rime', element: secEl, hpMult: 0.38, atkMult: 0.46 },
          ],
        },
      ],
    },
    {
      id: 'n3_forge',
      stageNum: 3,
      lane: 'bottom',
      kind: 'forge',
      title: 'Rime-Touched Forge',
      subtitle: 'Heal 40% HP & gain +35% Light before Mini-Boss.',
      riskLabel: 'Tactical',
      routeScoreBonus: 55,
      healPctOnEnter: 40,
      lightBonusOnEnter: 35,
      bonusGold: isHard ? 105 : 65,
      bonusEssence: isHard ? 4 : 2,
      bonusShards: 1,
      nextNodeIds: ['n4_miniboss'],
      waves: [
        {
          eventTag: 'Forge Construct',
          isBossReward: false,
          units: [
            { name: 'Rime-Forged Sentinel', tier: 'elite', archetype: 'cenotaph', element: secEl, hpMult: 0.76, atkMult: 0.72 },
            { name: `${regName} Smith`, tier: 'regular', archetype: 'rime', element: secEl, hpMult: 0.38, atkMult: 0.44 },
          ],
        },
      ],
    },

    // STAGE 4 — MIDDLE STAGE (MANDATORY MINI-BOSS)
    {
      id: 'n4_miniboss',
      stageNum: 4,
      lane: 'center',
      kind: 'miniboss',
      title: miniName,
      subtitle: 'Middle Stage Mini-Boss · Drops Relic Boon & Shards.',
      riskLabel: 'Mini-Boss',
      routeScoreBonus: 120,
      offersRelicChoice: true,
      bonusGold: isHard ? 240 : 140,
      bonusEssence: isHard ? 7 : 4,
      bonusShards: isHard ? 4 : 3,
      nextNodeIds: ['n5_abyss', 'n5_fountain'],
      waves: [
        {
          eventTag: 'Inner Keep Guard',
          isBossReward: false,
          units: [
            { name: eliteName, tier: 'elite', archetype: 'rime', element: mainEl, hpMult: 0.78, atkMult: 0.78 },
            { name: `${regName} Halberdier`, tier: 'regular', archetype: 'siege', element: secEl, hpMult: 0.42, atkMult: 0.48 },
            { name: `${regName} Shade`, tier: 'regular', archetype: 'corsair', element: secEl, hpMult: 0.38, atkMult: 0.45 },
          ],
        },
        {
          eventTag: 'Middle Stage Mini-Boss',
          isBossReward: true,
          units: [
            {
              name: miniName,
              tier: 'miniboss',
              archetype: base.minibossArchetype ?? 'rime',
              element: base.minibossElement ?? mainEl,
              hpMult: isHard ? 2.05 : 1.88,
              atkMult: isHard ? 1.18 : 1.12,
              isBossUnit: true,
            },
            { name: eliteName, tier: 'elite', archetype: 'rime', element: mainEl, hpMult: 0.62, atkMult: 0.66 },
            { name: regName, tier: 'regular', archetype: 'rime', element: secEl, hpMult: 0.34, atkMult: 0.4 },
          ],
        },
      ],
    },

    // STAGE 5 — BRANCHING CHOICE
    {
      id: 'n5_abyss',
      stageNum: 5,
      lane: 'top',
      kind: 'gauntlet',
      title: 'Void-Touched Hall',
      subtitle: 'Fierce abyssal vanguard · +High Rating Score.',
      riskLabel: 'High Risk',
      routeScoreBonus: 100,
      bonusGold: isHard ? 165 : 95,
      bonusEssence: isHard ? 6 : 4,
      bonusShards: 2,
      nextNodeIds: ['n6_vanguard', 'n6_altar'],
      waves: [
        {
          eventTag: 'Void Choir',
          isBossReward: false,
          units: [
            { name: 'Void-Cantor Prelate', tier: 'elite', archetype: 'cantor', element: mainEl, hpMult: 0.86, atkMult: 0.84 },
            { name: eliteName, tier: 'elite', archetype: 'rime', element: secEl, hpMult: 0.74, atkMult: 0.78 },
            { name: regName, tier: 'regular', archetype: 'acolyte', element: secEl, hpMult: 0.4, atkMult: 0.46 },
          ],
        },
        {
          eventTag: 'Abyssal Phalanx',
          isBossReward: false,
          units: [
            { name: 'Abyssal Cenotaph', tier: 'elite', archetype: 'cenotaph', element: mainEl, hpMult: 0.92, atkMult: 0.86 },
            { name: `${eliteName} Blade`, tier: 'elite', archetype: 'rime', element: mainEl, hpMult: 0.78, atkMult: 0.8 },
            { name: `${regName} Zealot`, tier: 'regular', archetype: 'acolyte', element: secEl, hpMult: 0.4, atkMult: 0.48 },
          ],
        },
      ],
    },
    {
      id: 'n5_fountain',
      stageNum: 5,
      lane: 'bottom',
      kind: 'shrine',
      title: 'Twilight Spring',
      subtitle: 'Restore 45% HP & +50% Light Charge.',
      riskLabel: 'Tactical',
      routeScoreBonus: 55,
      healPctOnEnter: 45,
      lightBonusOnEnter: 50,
      bonusGold: isHard ? 110 : 65,
      bonusEssence: isHard ? 4 : 2,
      bonusShards: 1,
      nextNodeIds: ['n6_vanguard', 'n6_altar'],
      waves: [
        {
          eventTag: 'Spring Spirit Pack',
          isBossReward: false,
          units: [
            { name: 'Glacial Font-Warden', tier: 'elite', archetype: 'rime', element: secEl, hpMult: 0.72, atkMult: 0.72 },
            { name: regName, tier: 'regular', archetype: 'rime', element: secEl, hpMult: 0.4, atkMult: 0.44 },
          ],
        },
      ],
    },

    // STAGE 6 — PRE-BOSS BRANCHING CHOICE
    {
      id: 'n6_vanguard',
      stageNum: 6,
      lane: 'top',
      kind: 'vanguard',
      title: "Valkor's Honor Guard",
      subtitle: 'Slay elite guards to push S-Rank & weaken Valkor.',
      riskLabel: 'High Risk',
      routeScoreBonus: 105,
      recommendedBossDebuffPct: 12,
      bonusGold: isHard ? 180 : 105,
      bonusEssence: isHard ? 6 : 4,
      bonusShards: 3,
      nextNodeIds: ['n7_boss'],
      waves: [
        {
          eventTag: 'Summit Outer Shield',
          isBossReward: false,
          units: [
            { name: 'Throneguard Halberdier', tier: 'elite', archetype: 'siege', element: mainEl, hpMult: 0.9, atkMult: 0.85 },
            { name: eliteName, tier: 'elite', archetype: 'rime', element: mainEl, hpMult: 0.8, atkMult: 0.8 },
            { name: `${regName} Squire`, tier: 'regular', archetype: 'rime', element: secEl, hpMult: 0.42, atkMult: 0.48 },
          ],
        },
        {
          eventTag: 'Command Prelate',
          isBossReward: false,
          units: [
            { name: 'Valkor Oath-Knight', tier: 'elite', archetype: 'general', element: mainEl, hpMult: 0.98, atkMult: 0.9 },
            { name: 'Void-Cantor Aide', tier: 'elite', archetype: 'cantor', element: secEl, hpMult: 0.76, atkMult: 0.78 },
          ],
        },
      ],
    },
    {
      id: 'n6_altar',
      stageNum: 6,
      lane: 'bottom',
      kind: 'altar',
      title: 'Altar of Valor',
      subtitle: 'Heal 35% HP & claim a Boss-Slayer Relic.',
      riskLabel: 'Tactical',
      routeScoreBonus: 60,
      healPctOnEnter: 35,
      lightBonusOnEnter: 40,
      offersRelicChoice: true,
      bonusGold: isHard ? 115 : 70,
      bonusEssence: isHard ? 4 : 3,
      bonusShards: 1,
      nextNodeIds: ['n7_boss'],
      waves: [
        {
          eventTag: 'Altar Sentinel',
          isBossReward: false,
          units: [
            { name: 'Rime-Altar Guardian', tier: 'elite', archetype: 'cenotaph', element: secEl, hpMult: 0.74, atkMult: 0.72 },
            { name: regName, tier: 'regular', archetype: 'acolyte', element: secEl, hpMult: 0.38, atkMult: 0.44 },
          ],
        },
      ],
    },

    // STAGE 7 — FINAL STAGE (MANDATORY FINAL BOSS)
    {
      id: 'n7_boss',
      stageNum: 7,
      lane: 'center',
      kind: 'boss',
      title: bossName,
      subtitle: 'Final Stage Boss · Clear to unlock End Screen Rewards.',
      riskLabel: 'Final Boss',
      routeScoreBonus: 140,
      bonusGold: isHard ? 260 : 150,
      bonusEssence: isHard ? 8 : 5,
      bonusShards: isHard ? 5 : 3,
      nextNodeIds: [],
      waves: [
        {
          eventTag: 'Throne Retinue',
          isBossReward: false,
          units: [
            { name: eliteName, tier: 'elite', archetype: 'rime', element: mainEl, hpMult: 0.82, atkMult: 0.8 },
            { name: `${regName} Guard`, tier: 'regular', archetype: 'siege', element: secEl, hpMult: 0.42, atkMult: 0.48 },
            { name: `${regName} Binder`, tier: 'regular', archetype: 'acolyte', element: secEl, hpMult: 0.4, atkMult: 0.46 },
          ],
        },
        {
          eventTag: 'Final Spire Boss',
          isBossReward: true,
          isGeneralBoss: true,
          units: [
            {
              name: bossName,
              tier: 'boss',
              archetype: base.bossArchetype ?? 'general',
              element: base.bossElement ?? mainEl,
              hpMult: isHard ? 2.48 : 2.28,
              atkMult: isHard ? 1.28 : 1.2,
              isBossUnit: true,
              isGeneralBoss: true,
            },
            { name: eliteName, tier: 'elite', archetype: 'rime', element: mainEl, hpMult: 0.68, atkMult: 0.7 },
            { name: regName, tier: 'regular', archetype: 'rime', element: secEl, hpMult: 0.36, atkMult: 0.44 },
          ],
        },
      ],
    },
  ];
}

export interface DungeonScoreBreakdown {
  completionScore: number;
  routeScore: number;
  speedScore: number;
  survivalScore: number;
  totalScore: number;
  rank: DungeonRank;
  ratingTier: DungeonRatingTierDef;
  elapsedSec: number;
  remainingHpPct: number;
  revives: number;
}

export function evaluateDungeonRank(params: {
  difficulty: DungeonDifficulty;
  routeScoreSum: number;
  elapsedSec: number;
  remainingHpPct: number;
  revives: number;
}): DungeonScoreBreakdown {
  const completionScore = 260;
  // Max theoretical routeScoreSum across 7 stages:
  // S1(40) + S2(95) + S3(95) + S4(120) + S5(100) + S6(105) + S7(140) = 695
  // Scale route score into 0..380 range
  const routeScore = Math.min(380, Math.round((params.routeScoreSum / 695) * 380));

  // Speed target: <= 240s (4m) gives full 190 pts; 241..300s gives 145 pts; 301..360s gives 100 pts; slower gives 55 pts
  const speedScore =
    params.elapsedSec <= 240
      ? 190
      : params.elapsedSec <= 300
      ? 145
      : params.elapsedSec <= 360
      ? 100
      : 55;

  // Survival score: up to 170 pts for 0 revives & healthy HP
  const hpBonus = Math.round(Math.max(0, Math.min(1, params.remainingHpPct / 100)) * 90);
  const noReviveBonus = Math.max(0, 80 - params.revives * 55);
  const survivalScore = Math.max(15, hpBonus + noReviveBonus);

  const totalScore = completionScore + routeScore + speedScore + survivalScore;
  const table = DUNGEON_RATING_TABLES[params.difficulty];
  const ratingTier =
    table.find((row) => totalScore >= row.minScore) ?? table[table.length - 1];

  return {
    completionScore,
    routeScore,
    speedScore,
    survivalScore,
    totalScore,
    rank: ratingTier.rank,
    ratingTier,
    elapsedSec: params.elapsedSec,
    remainingHpPct: Math.round(params.remainingHpPct),
    revives: params.revives,
  };
}

export function projectDungeonRank(params: {
  difficulty: DungeonDifficulty;
  routeScoreSum: number;
  stagesCleared: number;
  elapsedSec: number;
  remainingHpPct: number;
  revives: number;
}): { rank: DungeonRank; projectedScore: number; ratingTier: DungeonRatingTierDef } {
  // Estimate remaining route score at average pace so live rank updates meaningfully
  const remainingStages = Math.max(0, 7 - params.stagesCleared);
  const estRemainingRoute = remainingStages * 85;
  const evalRes = evaluateDungeonRank({
    difficulty: params.difficulty,
    routeScoreSum: params.routeScoreSum + estRemainingRoute,
    elapsedSec: params.elapsedSec,
    remainingHpPct: params.remainingHpPct,
    revives: params.revives,
  });
  return {
    rank: evalRes.rank,
    projectedScore: evalRes.totalScore,
    ratingTier: evalRes.ratingTier,
  };
}

export interface DungeonRolledRewards {
  gold: number;
  exp: number;
  shards: number;
  essence: number;
  ore: number;
  refinedOre: number;
  astralOre: number;
  stone: number;
  seals: number;
  crests: number;
  primaryGear: GearItem;
  bonusGear?: GearItem;
  breakdown: DungeonScoreBreakdown;
}

function rollGearByRatingTier(
  tierDef: DungeonRatingTierDef,
  heroClass: HeroClassId
): GearItem {
  const slots: EquipSlot[] = ['weapon', 'offhand', 'helm', 'armor', 'boots'];
  const slot = slots[Math.floor(Math.random() * slots.length)];
  const r = Math.random();
  let rarity: Rarity = 'rare';
  if (r < tierDef.legendaryChance) {
    rarity = 'legendary';
  } else if (r < tierDef.legendaryChance + tierDef.epicChance) {
    rarity = 'epic';
  } else {
    rarity = 'rare';
  }
  return createGearItem(slot, rarity, 1, heroClass, 1);
}

export function rollDungeonCompletionRewards(params: {
  difficulty: DungeonDifficulty;
  heroClass: HeroClassId;
  routeBonusGold: number;
  routeBonusEssence: number;
  routeBonusShards: number;
  breakdown: DungeonScoreBreakdown;
}): DungeonRolledRewards {
  const base = getDungeonBaseStage(params.difficulty);
  const t = params.breakdown.ratingTier;
  const mult = t.resourceMult;

  const gold = Math.round((base.goldReward * 1.45 + params.routeBonusGold) * mult);
  const exp = Math.round(base.expReward * 1.65 * mult);
  const shards = Math.max(
    4,
    Math.round((base.shardReward * 0.65 + params.routeBonusShards) * mult)
  );
  const essence = Math.max(
    4,
    Math.round((8 + params.routeBonusEssence) * mult)
  );
  const ore = Math.max(3, Math.round((params.difficulty === 'hard' ? 6 : 4) * mult));
  const refinedOre = Math.max(1, Math.round((params.difficulty === 'hard' ? 3 : 2) * mult));
  const astralOre = params.difficulty === 'hard' ? (t.rank === 'S' || t.rank === 'A' ? 3 : 2) : t.rank === 'S' ? 2 : 1;
  const stone = Math.round((base.stoneReward ?? 10) * mult);
  const seals = Math.random() < t.sealChance ? 1 : 0;

  const primaryGear = rollGearByRatingTier(t, params.heroClass);
  const bonusGear =
    t.bonusGearChance > 0 && Math.random() < t.bonusGearChance
      ? rollGearByRatingTier(t, params.heroClass)
      : undefined;

  return {
    gold,
    exp,
    shards,
    essence,
    ore,
    refinedOre,
    astralOre,
    stone,
    seals,
    crests: t.crests,
    primaryGear,
    bonusGear,
    breakdown: params.breakdown,
  };
}
