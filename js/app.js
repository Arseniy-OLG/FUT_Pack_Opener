const STARTING_COINS = 1500;
const TEST_COINS_BONUS = 1000;
const MAX_SQUAD_OVR = 125;
const MIN_PLAYER_RATING = 80;
const MAX_PLAYER_RATING = MAX_SQUAD_OVR;
const DEFAULT_FORMATION_KEY = "4-3-3";

const RATING_WEIGHT_CURVE = [
  { max: 87, weight: 18 },
  { max: 94, weight: 10 },
  { max: 102, weight: 4.5 },
  { max: 110, weight: 1.8 },
  { max: 118, weight: 0.6 },
  { max: Infinity, weight: 0.15 }
];

const PACK_CONFIG = {
  gold: {
    name: "Gold Pack",
    cost: 450,
    count: 3,
    weights: {
      rare_gold: 84,
      totw: 13,
      icon: 3
    },
    ratingWeights: RATING_WEIGHT_CURVE
  },
  mega: {
    name: "Mega Special Pack",
    cost: 1100,
    count: 3,
    weights: {
      rare_gold: 58,
      totw: 30,
      icon: 12
    },
    ratingWeights: [
      { max: 90, weight: 14 },
      { max: 98, weight: 9 },
      { max: 106, weight: 4.5 },
      { max: 115, weight: 1.8 },
      { max: 121, weight: 0.7 },
      { max: Infinity, weight: 0.25 }
    ]
  }
};

const CRAFT_CONFIG = {
  totw: {
    name: "TOTW Guarantee",
    cost: 1600,
    rarity: "totw",
    ratingWeights: RATING_WEIGHT_CURVE
  },
  icon: {
    name: "Icon Guarantee",
    cost: 3200,
    rarity: "icon",
    ratingWeights: [
      { max: 95, weight: 12 },
      { max: 105, weight: 7 },
      { max: 115, weight: 3 },
      { max: 121, weight: 1.2 },
      { max: Infinity, weight: 0.45 }
    ]
  }
};

const PACK_ARTWORKS = {
  gold: `
    <svg viewBox="0 0 180 230" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="pg-bg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#ffe885"/>
          <stop offset="45%" stop-color="#d49b1a"/>
          <stop offset="100%" stop-color="#6b4906"/>
        </linearGradient>
        <linearGradient id="pg-shine" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#ffffff" stop-opacity="0.45"/>
          <stop offset="50%" stop-color="#ffffff" stop-opacity="0"/>
        </linearGradient>
      </defs>
      <path d="M22 14 L158 14 L168 32 L168 198 L158 216 L22 216 L12 198 L12 32 Z" fill="url(#pg-bg)" stroke="#fff3b0" stroke-width="3"/>
      <path d="M28 24 L152 24 L158 36 L158 194 L152 206 L28 206 L22 194 L22 36 Z" fill="none" stroke="rgba(26,18,0,0.45)" stroke-width="2"/>
      <polygon points="90,46 132,74 132,126 90,154 48,126 48,74" fill="#1a1200" fill-opacity="0.82" stroke="#ffe885" stroke-width="2.5"/>
      <text x="90" y="96" text-anchor="middle" fill="#ffe885" font-size="22" font-weight="900" font-family="Segoe UI, sans-serif" letter-spacing="1.5">FUT</text>
      <text x="90" y="118" text-anchor="middle" fill="#ffffff" font-size="13" font-weight="800" font-family="Segoe UI, sans-serif" letter-spacing="2">GOLD</text>
      <rect x="34" y="166" width="112" height="24" rx="12" fill="#1a1200" fill-opacity="0.85"/>
      <text x="90" y="182" text-anchor="middle" fill="#ffe066" font-size="11" font-weight="800" font-family="Segoe UI, sans-serif" letter-spacing="1.5">3 CARDS</text>
      <path d="M22 14 L115 14 L60 216 L22 216 L12 198 L12 32 Z" fill="url(#pg-shine)"/>
    </svg>
  `,
  mega: `
    <svg viewBox="0 0 180 230" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="pm-bg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#d8b4fe"/>
          <stop offset="48%" stop-color="#7e22ce"/>
          <stop offset="100%" stop-color="#2e1065"/>
        </linearGradient>
        <linearGradient id="pm-accent" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#38bdf8"/>
          <stop offset="100%" stop-color="#f472b6"/>
        </linearGradient>
      </defs>
      <path d="M22 14 L158 14 L168 32 L168 198 L158 216 L22 216 L12 198 L12 32 Z" fill="url(#pm-bg)" stroke="#e9d5ff" stroke-width="3"/>
      <polygon points="90,42 136,72 136,128 90,158 44,128 44,72" fill="#14092b" fill-opacity="0.88" stroke="url(#pm-accent)" stroke-width="3"/>
      <polygon points="90,52 126,76 126,124 90,148 54,124 54,76" fill="none" stroke="#f5c542" stroke-width="1.5" stroke-opacity="0.7"/>
      <text x="90" y="95" text-anchor="middle" fill="#f3e8ff" font-size="20" font-weight="900" font-family="Segoe UI, sans-serif" letter-spacing="1.5">MEGA</text>
      <text x="90" y="117" text-anchor="middle" fill="#38bdf8" font-size="13" font-weight="800" font-family="Segoe UI, sans-serif" letter-spacing="2">PACK</text>
      <rect x="34" y="166" width="112" height="24" rx="12" fill="#14092b" fill-opacity="0.9" stroke="#c084fc" stroke-width="1"/>
      <text x="90" y="182" text-anchor="middle" fill="#e9d5ff" font-size="11" font-weight="800" font-family="Segoe UI, sans-serif" letter-spacing="1.5">3 CARDS</text>
    </svg>
  `,
  totw: `
    <svg viewBox="0 0 180 230" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="pt-bg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#27272a"/>
          <stop offset="50%" stop-color="#18181b"/>
          <stop offset="100%" stop-color="#09090b"/>
        </linearGradient>
        <linearGradient id="pt-gold" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#fff3b0"/>
          <stop offset="50%" stop-color="#f5c542"/>
          <stop offset="100%" stop-color="#b45309"/>
        </linearGradient>
      </defs>
      <path d="M22 14 L158 14 L168 32 L168 198 L158 216 L22 216 L12 198 L12 32 Z" fill="url(#pt-bg)" stroke="url(#pt-gold)" stroke-width="3.5"/>
      <path d="M18 65 L162 45 M18 165 L162 145" stroke="#f5c542" stroke-opacity="0.22" stroke-width="8"/>
      <polygon points="90,44 134,74 134,126 90,156 46,126 46,74" fill="#09090b" stroke="url(#pt-gold)" stroke-width="2.5"/>
      <text x="90" y="96" text-anchor="middle" fill="#ffe066" font-size="20" font-weight="900" font-family="Segoe UI, sans-serif" letter-spacing="1.5">TOTW</text>
      <text x="90" y="117" text-anchor="middle" fill="#ffffff" font-size="11" font-weight="800" font-family="Segoe UI, sans-serif" letter-spacing="1.8">IN-FORM</text>
      <rect x="28" y="166" width="124" height="24" rx="12" fill="url(#pt-gold)"/>
      <text x="90" y="182" text-anchor="middle" fill="#1a1200" font-size="10.5" font-weight="900" font-family="Segoe UI, sans-serif" letter-spacing="1.2">100% TOTW</text>
    </svg>
  `,
  icon: `
    <svg viewBox="0 0 180 230" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="pi-bg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#ffffff"/>
          <stop offset="52%" stop-color="#e2e8f0"/>
          <stop offset="100%" stop-color="#94a3b8"/>
        </linearGradient>
        <linearGradient id="pi-gold" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#f5c542"/>
          <stop offset="100%" stop-color="#92400e"/>
        </linearGradient>
      </defs>
      <path d="M22 14 L158 14 L168 32 L168 198 L158 216 L22 216 L12 198 L12 32 Z" fill="url(#pi-bg)" stroke="#f5c542" stroke-width="3.5"/>
      <polygon points="90,44 134,74 134,126 90,156 46,126 46,74" fill="#0f172a" stroke="url(#pi-gold)" stroke-width="3"/>
      <text x="90" y="96" text-anchor="middle" fill="#ffe066" font-size="21" font-weight="900" font-family="Segoe UI, sans-serif" letter-spacing="2">ICON</text>
      <text x="90" y="117" text-anchor="middle" fill="#e2e8f0" font-size="11" font-weight="800" font-family="Segoe UI, sans-serif" letter-spacing="1.8">LEGEND</text>
      <rect x="28" y="166" width="124" height="24" rx="12" fill="#0f172a" stroke="#f5c542" stroke-width="1.5"/>
      <text x="90" y="182" text-anchor="middle" fill="#ffe066" font-size="10.5" font-weight="900" font-family="Segoe UI, sans-serif" letter-spacing="1.2">100% ICON</text>
    </svg>
  `
};

const OPPONENTS = {
  amateur: { name: "Amateur XI", ovr: 84, winReward: 300 },
  pro: { name: "Pro Club", ovr: 94, winReward: 550 },
  world_class: { name: "World Class", ovr: 106, winReward: 900 },
  legends: { name: "Legends XI", ovr: 118, winReward: 1450 }
};

const TOURNAMENT_CHAMPION_BONUS = 1500;
const DEFAULT_CUP_ID = "challenge";

const CUP_ICONS = {
  challenge: `<svg viewBox="0 0 24 24" fill="none" stroke="#f5c542" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/></svg>`,
  peoples: `<svg viewBox="0 0 24 24" fill="none" stroke="#3fb950" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
  cap: `<svg viewBox="0 0 24 24" fill="none" stroke="#58a6ff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>`,
  club: `<svg viewBox="0 0 24 24" fill="none" stroke="#d2a8ff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`,
  captains: `<svg viewBox="0 0 24 24" fill="none" stroke="#ff9f43" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" x2="4" y1="22" y2="15"/></svg>`
};

const SPECIAL_CUPS = {
  challenge: {
    id: "challenge",
    name: "Кубок вызова",
    badge: "CHALLENGE CUP",
    themeClass: "cup-theme-challenge",
    championBonus: 1500,
    constraints: { minPlayers: 11, minIcons: 0, maxIcons: null, maxSpecial: null, minChemistry: 0, maxAvgOvr: null, sameClubOrNationMin: 0 },
    simModifiers: { chemistryWeight: 1.0, lateClutchBonus: 0, pressingBonus: 0 },
    effectNote: "Классический формат без ограничений на редкости и рейтинг. Отлично подходит для проверки основного XI.",
    rounds: [
      { round: 1, stage: "1/4 финала", opponentName: "Amateur XI", ovr: 86, matchReward: 350 },
      { round: 2, stage: "1/2 финала", opponentName: "Pro Club", ovr: 98, matchReward: 650 },
      { round: 3, stage: "Финал", opponentName: "Legends XI", ovr: 114, matchReward: 1100 }
    ]
  },
  peoples: {
    id: "peoples",
    name: "Народная лига",
    badge: "GOLD & LINKS",
    themeClass: "cup-theme-peoples",
    championBonus: 1650,
    constraints: { minPlayers: 11, minIcons: 0, maxIcons: 0, maxSpecial: 2, minChemistry: 18, maxAvgOvr: null, sameClubOrNationMin: 0 },
    simModifiers: { chemistryWeight: 1.25, lateClutchBonus: 0, pressingBonus: 1.5 },
    effectNote: "Иконы запрещены, спец-карт не более 2, сыгранность от 18/33. Связки команды дают повышенный вес в симуляции.",
    rounds: [
      { round: 1, stage: "1/4 финала", opponentName: "City Gold XI", ovr: 84, matchReward: 380 },
      { round: 2, stage: "1/2 финала", opponentName: "Division Stars", ovr: 92, matchReward: 700 },
      { round: 3, stage: "Финал", opponentName: "League Champions", ovr: 100, matchReward: 1150 }
    ]
  },
  cap: {
    id: "cap",
    name: "Потолок рейтинга",
    badge: "OVR CAP ≤ 92",
    themeClass: "cup-theme-cap",
    championBonus: 1800,
    constraints: { minPlayers: 11, minIcons: 0, maxIcons: 1, maxSpecial: null, minChemistry: 15, maxAvgOvr: 92, sameClubOrNationMin: 0 },
    simModifiers: { chemistryWeight: 1.15, lateClutchBonus: 0.04, pressingBonus: 1.0 },
    effectNote: "Средний OVR основы не выше 92, не более 1 иконы и сыгранность от 15/33. Решает баланс, а не чистые звёзды.",
    rounds: [
      { round: 1, stage: "1/4 финала", opponentName: "Academy XI", ovr: 85, matchReward: 400 },
      { round: 2, stage: "1/2 финала", opponentName: "Balanced United", ovr: 92, matchReward: 740 },
      { round: 3, stage: "Финал", opponentName: "Tactical FC", ovr: 98, matchReward: 1200 }
    ]
  },
  club: {
    id: "club",
    name: "Опора клуба",
    badge: "CORE SYNERGY",
    themeClass: "cup-theme-club",
    championBonus: 2000,
    constraints: { minPlayers: 11, minIcons: 0, maxIcons: 2, maxSpecial: null, minChemistry: 20, maxAvgOvr: null, sameClubOrNationMin: 4 },
    simModifiers: { chemistryWeight: 1.3, lateClutchBonus: 0.05, pressingBonus: 2.5 },
    effectNote: "Нужно минимум 4 игрока из одного клуба или страны, до 2 икон и сыгранность от 20/33. Усиленный прессинг в матче.",
    rounds: [
      { round: 1, stage: "1/4 финала", opponentName: "Home Core XI", ovr: 88, matchReward: 450 },
      { round: 2, stage: "1/2 финала", opponentName: "Heritage FC", ovr: 99, matchReward: 800 },
      { round: 3, stage: "Финал", opponentName: "Dynasty XI", ovr: 112, matchReward: 1300 }
    ]
  },
  captains: {
    id: "captains",
    name: "Дуэль капитанов",
    badge: "1 ICON CLUTCH",
    themeClass: "cup-theme-captains",
    championBonus: 2200,
    constraints: { minPlayers: 11, minIcons: 1, maxIcons: 1, maxSpecial: 3, minChemistry: 12, maxAvgOvr: null, sameClubOrNationMin: 0 },
    simModifiers: { chemistryWeight: 1.1, lateClutchBonus: 0.16, pressingBonus: 0.5 },
    effectNote: "Ровно 1 икона в старте, спец-карт не более 3, сыгранность от 12/33. Повышенный шанс решающего гола после 75-й минуты.",
    rounds: [
      { round: 1, stage: "1/4 финала", opponentName: "Captain's XI", ovr: 90, matchReward: 480 },
      { round: 2, stage: "1/2 финала", opponentName: "Skipper United", ovr: 103, matchReward: 860 },
      { round: 3, stage: "Финал", opponentName: "Hall of Fame XI", ovr: 118, matchReward: 1450 }
    ]
  }
};

const CUPS = SPECIAL_CUPS;
const CUP_ORDER = ["challenge", "peoples", "cap", "club", "captains"];
const TOURNAMENT_ROUNDS = SPECIAL_CUPS[DEFAULT_CUP_ID].rounds;
let activeCupId = DEFAULT_CUP_ID;

const matchNavState = {
  view: "hub",
  inspectedCupId: null,
  enrolledCups: {}
};

const TOP_CARDS_LIMIT = 4;
const CLUB_CARDS_PER_PAGE = 20;

const QUICK_SELL_PRICE = { rare_gold: 120, totw: 380, icon: 750 };
const DUPLICATE_REFUND = { rare_gold: 150, totw: 480, icon: 950 };
const RARITY_LABELS = { rare_gold: "Rare Gold", totw: "TOTW", icon: "Icon" };

const CARD_IMAGES_DIR = "assets/cards";
const PLAYER_CARD_IMAGES = {};
const WALKOUT_RARITIES = new Set(["totw", "icon"]);
const MAX_MATCH_HISTORY = 10;

const POSITION_GROUPS = {
  GK: ["GK"],
  DEF: ["LB", "CB", "RB"],
  MID: ["CM", "CAM", "CDM"],
  FWD: ["LW", "ST", "RW"]
};

const FORMATIONS = {
  "4-3-3": {
    key: "4-3-3",
    title: "Основной состав • Схема 4-3-3",
    hubTag: "Схема 4-3-3",
    slots: [
      { id: "lw", label: "LW", row: "fwd" },
      { id: "st", label: "ST", row: "fwd" },
      { id: "rw", label: "RW", row: "fwd" },
      { id: "cm1", label: "CM", row: "mid" },
      { id: "cm2", label: "CM", row: "mid" },
      { id: "cm3", label: "CM", row: "mid" },
      { id: "lb", label: "LB", row: "def" },
      { id: "cb1", label: "CB", row: "def" },
      { id: "cb2", label: "CB", row: "def" },
      { id: "rb", label: "RB", row: "def" },
      { id: "gk", label: "GK", row: "gk" }
    ]
  },
  "4-4-2": {
    key: "4-4-2",
    title: "Основной состав • Схема 4-4-2",
    hubTag: "Схема 4-4-2",
    slots: [
      { id: "st1", label: "ST", row: "fwd" },
      { id: "st2", label: "ST", row: "fwd" },
      { id: "lm", label: "LW", row: "mid" },
      { id: "cm1", label: "CM", row: "mid" },
      { id: "cm2", label: "CM", row: "mid" },
      { id: "rm", label: "RW", row: "mid" },
      { id: "lb", label: "LB", row: "def" },
      { id: "cb1", label: "CB", row: "def" },
      { id: "cb2", label: "CB", row: "def" },
      { id: "rb", label: "RB", row: "def" },
      { id: "gk", label: "GK", row: "gk" }
    ]
  },
  "4-2-3-1": {
    key: "4-2-3-1",
    title: "Основной состав • Схема 4-2-3-1",
    hubTag: "Схема 4-2-3-1",
    slots: [
      { id: "st", label: "ST", row: "fwd" },
      { id: "lam", label: "LW", row: "mid" },
      { id: "cam", label: "CAM", row: "mid" },
      { id: "ram", label: "RW", row: "mid" },
      { id: "cdm1", label: "CDM", row: "def_mid" },
      { id: "cdm2", label: "CDM", row: "def_mid" },
      { id: "lb", label: "LB", row: "def" },
      { id: "cb1", label: "CB", row: "def" },
      { id: "cb2", label: "CB", row: "def" },
      { id: "rb", label: "RB", row: "def" },
      { id: "gk", label: "GK", row: "gk" }
    ]
  },
  "3-5-2": {
    key: "3-5-2",
    title: "Основной состав • Схема 3-5-2",
    hubTag: "Схема 3-5-2",
    slots: [
      { id: "st1", label: "ST", row: "fwd" },
      { id: "st2", label: "ST", row: "fwd" },
      { id: "lm", label: "LW", row: "mid" },
      { id: "cm1", label: "CM", row: "mid" },
      { id: "cam", label: "CAM", row: "mid" },
      { id: "cm2", label: "CM", row: "mid" },
      { id: "rm", label: "RW", row: "mid" },
      { id: "cb1", label: "CB", row: "def" },
      { id: "cb2", label: "CB", row: "def" },
      { id: "cb3", label: "CB", row: "def" },
      { id: "gk", label: "GK", row: "gk" }
    ]
  },
  "5-3-2": {
    key: "5-3-2",
    title: "Основной состав • Схема 5-3-2",
    hubTag: "Схема 5-3-2",
    slots: [
      { id: "st1", label: "ST", row: "fwd" },
      { id: "st2", label: "ST", row: "fwd" },
      { id: "cm1", label: "CM", row: "mid" },
      { id: "cm2", label: "CM", row: "mid" },
      { id: "cm3", label: "CM", row: "mid" },
      { id: "lwb", label: "LB", row: "def" },
      { id: "cb1", label: "CB", row: "def" },
      { id: "cb2", label: "CB", row: "def" },
      { id: "cb3", label: "CB", row: "def" },
      { id: "rwb", label: "RB", row: "def" },
      { id: "gk", label: "GK", row: "gk" }
    ]
  }
};

const DB_LIST = typeof PLAYERS_DB !== "undefined" ? PLAYERS_DB : [];
const PLAYERS_MAP = new Map(DB_LIST.map((p) => [p.id, p]));

function getFormationConfig(formationKey) {
  return FORMATIONS[formationKey] || FORMATIONS[DEFAULT_FORMATION_KEY];
}

function getFormationSlots(formationKey = state?.formation) {
  return getFormationConfig(formationKey).slots;
}

function createEmptyMatchStats() {
  return { wins: 0, draws: 0, losses: 0, goalsFor: 0, goalsAgainst: 0 };
}

function createEmptySquad(formationKey = DEFAULT_FORMATION_KEY) {
  const squad = {};
  getFormationSlots(formationKey).forEach((slot) => {
    squad[slot.id] = null;
  });
  return squad;
}

function createFreshTournament() {
  return { currentRoundIndex: 0, status: "active", results: [] };
}

function createFreshCupState() {
  return { currentRoundIndex: 0, status: "active", results: [], winsCount: 0 };
}

function getCupConfig(id = activeCupId) {
  return SPECIAL_CUPS[id] || SPECIAL_CUPS[DEFAULT_CUP_ID];
}

function normalizeSquad(rawSquad, formationKey = DEFAULT_FORMATION_KEY) {
  const slots = getFormationSlots(formationKey);
  const clean = createEmptySquad(formationKey);
  if (!rawSquad || typeof rawSquad !== "object") return clean;

  const validSlotIds = new Set(slots.map((s) => s.id));
  const usedPlayers = new Set();

  slots.forEach((slot) => {
    const playerId = rawSquad[slot.id];
    if (typeof playerId === "string" && PLAYERS_MAP.has(playerId) && !usedPlayers.has(playerId)) {
      clean[slot.id] = playerId;
      usedPlayers.add(playerId);
    }
  });

  Object.entries(rawSquad).forEach(([slotId, playerId]) => {
    if (validSlotIds.has(slotId) || typeof playerId !== "string" || !PLAYERS_MAP.has(playerId) || usedPlayers.has(playerId)) {
      return;
    }
    const targetPlayer = PLAYERS_MAP.get(playerId);
    const freeSlot = slots.find((s) => !clean[s.id] && isPositionMatch(targetPlayer.position, s.label));
    if (freeSlot) {
      clean[freeSlot.id] = playerId;
      usedPlayers.add(playerId);
    }
  });

  return clean;
}

function normalizeMatchStats(rawStats, fallbackHistory = []) {
  const base = createEmptyMatchStats();
  if (!rawStats || typeof rawStats !== "object") return base;

  const wins = typeof rawStats.wins === "number" && rawStats.wins >= 0 ? rawStats.wins : 0;
  const draws = typeof rawStats.draws === "number" && rawStats.draws >= 0 ? rawStats.draws : 0;
  const losses = typeof rawStats.losses === "number" && rawStats.losses >= 0 ? rawStats.losses : 0;

  let goalsFor = typeof rawStats.goalsFor === "number" && rawStats.goalsFor >= 0 ? rawStats.goalsFor : null;
  let goalsAgainst = typeof rawStats.goalsAgainst === "number" && rawStats.goalsAgainst >= 0 ? rawStats.goalsAgainst : null;

  if ((goalsFor === null || goalsAgainst === null) && Array.isArray(fallbackHistory)) {
    const derived = fallbackHistory.reduce(
      (acc, item) => ({
        gf: acc.gf + (typeof item.myGoals === "number" ? item.myGoals : 0),
        ga: acc.ga + (typeof item.oppGoals === "number" ? item.oppGoals : 0)
      }),
      { gf: 0, ga: 0 }
    );
    if (goalsFor === null) goalsFor = derived.gf;
    if (goalsAgainst === null) goalsAgainst = derived.ga;
  }

  return {
    wins,
    draws,
    losses,
    goalsFor: goalsFor ?? 0,
    goalsAgainst: goalsAgainst ?? 0
  };
}

function normalizeTournament(rawTournament) {
  if (!rawTournament || typeof rawTournament !== "object") {
    return createFreshTournament();
  }
  const idx = typeof rawTournament.currentRoundIndex === "number"
    ? Math.max(0, Math.min(TOURNAMENT_ROUNDS.length, rawTournament.currentRoundIndex))
    : 0;
  const validStatuses = new Set(["active", "champion", "eliminated"]);
  const status = validStatuses.has(rawTournament.status) ? rawTournament.status : "active";
  const results = Array.isArray(rawTournament.results) ? rawTournament.results : [];
  return { currentRoundIndex: idx, status, results };
}

function normalizeCupsState(rawCups, legacyTournament) {
  const cups = {};
  CUP_ORDER.forEach((id) => {
    const raw = rawCups && typeof rawCups === "object" ? rawCups[id] : null;
    if (!raw || typeof raw !== "object") {
      cups[id] = createFreshCupState();
      return;
    }
    const maxRounds = SPECIAL_CUPS[id].rounds.length;
    const idx = typeof raw.currentRoundIndex === "number" ? Math.max(0, Math.min(maxRounds, raw.currentRoundIndex)) : 0;
    const status = new Set(["active", "champion", "eliminated"]).has(raw.status) ? raw.status : "active";
    const results = Array.isArray(raw.results) ? raw.results : [];
    const winsCount = typeof raw.winsCount === "number" && raw.winsCount >= 0
      ? raw.winsCount
      : results.filter((r) => r && r.outcome === "win" && r.round === maxRounds).length;
    cups[id] = { currentRoundIndex: idx, status, results, winsCount };
  });

  if ((!rawCups || typeof rawCups !== "object") && legacyTournament && typeof legacyTournament === "object") {
    const legacy = normalizeTournament(legacyTournament);
    cups[DEFAULT_CUP_ID] = {
      currentRoundIndex: legacy.currentRoundIndex,
      status: legacy.status,
      results: legacy.results,
      winsCount: legacy.status === "champion" ? 1 : 0
    };
  }
  return cups;
}

function getActiveCupState(id = activeCupId) {
  if (!state.cups || typeof state.cups !== "object") {
    state.cups = normalizeCupsState(null, state.tournament);
  }
  const key = SPECIAL_CUPS[id] ? id : DEFAULT_CUP_ID;
  if (!state.cups[key]) {
    state.cups[key] = createFreshCupState();
  }
  return state.cups[key];
}

let state = loadState();
let activeTab = "home";
let clubSubview = "hub";
let activeSlotId = null;
let walkoutFlashTimeout = null;
let introTimerTimeout = null;
let lastRevealSession = null;
let matchSimTimer = null;
let activeMatchSim = null;
let lastCompletedMatchView = null;
let clubPage = 1;
let clubDirty = true;
let filters = { position: "ALL", rarity: "all" };

function setMatchSubView(view) {
  matchNavState.view = view;
  const views = {
    hub: document.getElementById("matches-hub-view"),
    tournaments: document.getElementById("matches-tournaments-list-view"),
    brief: document.getElementById("matches-tournament-brief-view"),
    play: document.getElementById("matches-tournament-play-view"),
    difficulty: document.getElementById("matches-difficulty-view")
  };
  Object.entries(views).forEach(([key, el]) => {
    if (el) el.classList.toggle("hidden", key !== view);
  });
}

function openTournamentBrief(cupId) {
  matchNavState.inspectedCupId = cupId;
  activeCupId = cupId;
  const cup = CUPS[cupId];
  if (!cup) return;

  const badge = document.getElementById("brief-cup-badge");
  const wins = document.getElementById("brief-cup-wins");
  const title = document.getElementById("brief-cup-title");
  const desc = document.getElementById("brief-cup-desc");
  const reward = document.getElementById("brief-cup-reward");
  const effect = document.getElementById("brief-cup-effect");
  const constraints = document.getElementById("brief-cup-constraints");
  const acceptBtn = document.getElementById("accept-tournament-btn");

  const cupState = getActiveCupState(cupId);
  const winsCount = (state.cupWins && state.cupWins[cupId]) ?? cupState.winsCount ?? 0;

  if (badge) badge.textContent = cup.badge || "КУБОК";
  if (wins) wins.textContent = `Побед: ${winsCount}`;
  if (title) title.textContent = cup.name || cup.title || "";
  if (desc) desc.textContent = cup.subtitle || `${cup.rounds.length} раунда на выбывание`;
  if (reward) reward.textContent = `+${cup.championBonus ?? cup.reward ?? 1500} монет`;
  if (effect) effect.textContent = cup.effectNote || cup.effectText || "";

  if (constraints) {
    const evalRes = evaluateCupConstraints(cupId);
    const checks = Array.isArray(evalRes) ? evalRes : evalRes.checks;
    constraints.innerHTML = checks
      .map((c) => `<span class="cup-constraint-chip ${c.ok ? "ok" : "fail"}">${c.ok ? "✓" : "!"} ${escapeHtml(c.label)}</span>`)
      .join("");
  }

  if (acceptBtn) {
    acceptBtn.textContent = matchNavState.enrolledCups[cupId]
      ? "Продолжить турнир"
      : "Участвовать в турнире";
  }

  setMatchSubView("brief");
}

function bindMatchSubNavigation() {
  document.getElementById("open-tournaments-mode-btn")?.addEventListener("click", () => {
    setMatchSubView("tournaments");
    renderCupSelectorUI();
  });

  document.getElementById("open-difficulty-mode-btn")?.addEventListener("click", () => {
    setMatchSubView("difficulty");
    const activeEntries = getActiveSquadPlayers();
    updateMatchScoutingCard(activeEntries.length, calculateSquadOVR(activeEntries), calculateTotalChemistry(activeEntries));
  });

  document.getElementById("back-from-tournaments-list-btn")?.addEventListener("click", () => {
    setMatchSubView("hub");
  });

  document.getElementById("back-from-difficulty-btn")?.addEventListener("click", () => {
    setMatchSubView("hub");
  });

  document.getElementById("back-from-tournament-brief-btn")?.addEventListener("click", () => {
    setMatchSubView("tournaments");
  });

  document.getElementById("back-from-tournament-play-btn")?.addEventListener("click", () => {
    setMatchSubView("tournaments");
  });

  document.getElementById("open-tournament-brief-btn")?.addEventListener("click", () => {
    const id = matchNavState.inspectedCupId || activeCupId || DEFAULT_CUP_ID;
    openTournamentBrief(id);
  });

  document.getElementById("accept-tournament-btn")?.addEventListener("click", () => {
    const id = matchNavState.inspectedCupId || activeCupId || DEFAULT_CUP_ID;
    activeCupId = id;
    matchNavState.enrolledCups[id] = true;
    setMatchSubView("play");
    renderTournamentUI(getActiveSquadPlayers().length);
  });
}

function renderPackArtworks() {
  document.querySelectorAll("[data-pack-art]").forEach((el) => {
    const key = el.dataset.packArt;
    if (PACK_ARTWORKS[key]) {
      el.innerHTML = PACK_ARTWORKS[key];
    }
  });
}

function loadState() {
  const saved = localStorage.getItem("fut_pack_state");
  if (saved) {
    try {
      const parsed = JSON.parse(saved);
      const formationKey = typeof parsed.formation === "string" && FORMATIONS[parsed.formation]
        ? parsed.formation
        : DEFAULT_FORMATION_KEY;
      const history = Array.isArray(parsed.matchHistory)
        ? parsed.matchHistory.slice(0, MAX_MATCH_HISTORY)
        : [];
      return {
        coins: typeof parsed.coins === "number" ? parsed.coins : STARTING_COINS,
        clubIds: Array.isArray(parsed.clubIds) ? parsed.clubIds : [],
        formation: formationKey,
        squad: normalizeSquad(parsed.squad, formationKey),
        matchStats: normalizeMatchStats(parsed.matchStats, history),
        matchHistory: history,
        tournament: normalizeTournament(parsed.tournament),
        cups: normalizeCupsState(parsed.cups, parsed.tournament)
      };
    } catch {
    }
  }
  return {
    coins: STARTING_COINS,
    clubIds: [],
    formation: DEFAULT_FORMATION_KEY,
    squad: createEmptySquad(DEFAULT_FORMATION_KEY),
    matchStats: createEmptyMatchStats(),
    matchHistory: [],
    tournament: createFreshTournament(),
    cups: normalizeCupsState(null, null)
  };
}

function saveState() {
  localStorage.setItem("fut_pack_state", JSON.stringify(state));
}

function getMatchSummaryStats() {
  const stats = normalizeMatchStats(state.matchStats, state.matchHistory);
  const totalMatches = stats.wins + stats.draws + stats.losses;
  const winRate = totalMatches > 0 ? Math.round((stats.wins / totalMatches) * 100) : 0;
  return { ...stats, totalMatches, winRate };
}

function getPlayerById(playerId) {
  return PLAYERS_MAP.get(playerId) || null;
}

function getCustomCardImageUrl(player) {
  if (typeof player.cardImage === "string" && player.cardImage.trim()) {
    return player.cardImage.trim();
  }
  if (typeof PLAYER_CARD_IMAGES[player.id] === "string" && PLAYER_CARD_IMAGES[player.id].trim()) {
    return PLAYER_CARD_IMAGES[player.id].trim();
  }
  return `${CARD_IMAGES_DIR}/${player.id}.png`;
}

function getQuickSellPrice(player) {
  return QUICK_SELL_PRICE[player.rarity] || QUICK_SELL_PRICE.rare_gold;
}

function getDuplicateRefund(player) {
  return DUPLICATE_REFUND[player.rarity] || DUPLICATE_REFUND.rare_gold;
}

function removePlayerFromSquadById(playerId) {
  let removed = false;
  getFormationSlots().forEach((slot) => {
    if (state.squad[slot.id] === playerId) {
      state.squad[slot.id] = null;
      removed = true;
    }
  });
  return removed;
}

function quickSellPlayer(playerId) {
  const player = getPlayerById(playerId);
  if (!player) return;

  const idx = state.clubIds.indexOf(playerId);
  if (idx === -1) return;

  const price = getQuickSellPrice(player);
  state.clubIds.splice(idx, 1);
  state.coins += price;
  const removedFromSquad = removePlayerFromSquadById(playerId);

  saveState();
  markClubDirty();
  updateHeaderUI();

  if (activeTab === "club" && clubSubview === "cards") {
    renderClub(true);
  }
  if (removedFromSquad) {
    renderSquad();
    renderMatchesTab();
  }
  if (activeTab === "stats") {
    renderStatsTab();
  }
}

function getActiveSquadPlayers() {
  return getFormationSlots()
    .map((slot) => ({
      slot,
      player: getPlayerById(state.squad[slot.id])
    }))
    .filter((entry) => entry.player !== null);
}

function isPositionMatch(playerPos, slotPos) {
  if (playerPos === slotPos) return true;
  if (slotPos === "CM" && (playerPos === "CAM" || playerPos === "CDM")) return true;
  if (slotPos === "CDM" && (playerPos === "CM" || playerPos === "CB")) return true;
  if (slotPos === "CAM" && (playerPos === "CM" || playerPos === "LW" || playerPos === "RW" || playerPos === "ST")) return true;
  if (slotPos === "LW" && playerPos === "CAM") return true;
  if (slotPos === "RW" && playerPos === "CAM") return true;
  if (slotPos === "LB" && playerPos === "CB") return true;
  if (slotPos === "RB" && playerPos === "CB") return true;
  if (slotPos === "CB" && (playerPos === "LB" || playerPos === "RB" || playerPos === "CDM")) return true;
  return false;
}

function calculatePlayerChemistry(player, slotPos, teammates) {
  let chem = 0;
  if (isPositionMatch(player.position, slotPos)) chem += 1;
  if (teammates.some((other) => other.id !== player.id && other.club === player.club)) chem += 1;
  if (teammates.some((other) => other.id !== player.id && (other.league === player.league || other.nation === player.nation))) chem += 1;
  return chem;
}

function calculateSquadOVR(activeEntries) {
  if (activeEntries.length === 0) return 0;
  const sum = activeEntries.reduce((acc, entry) => acc + entry.player.rating, 0);
  return Math.round(sum / activeEntries.length);
}

function calculateTotalChemistry(activeEntries) {
  const teammates = activeEntries.map((entry) => entry.player);
  return activeEntries.reduce(
    (sum, entry) => sum + calculatePlayerChemistry(entry.player, entry.slot.label, teammates),
    0
  );
}

function calculateTeamPower(ovr, chem) {
  return ovr + (chem / 33) * 8;
}

function estimateWinChancePct(teamPower, opponentOvr) {
  return Math.max(8, Math.min(92, Math.round(50 + (teamPower - opponentOvr) * 3.8)));
}

function getMaxGroupSize(players, field) {
  const counts = new Map();
  players.forEach((p) => {
    if (p && p[field]) counts.set(p[field], (counts.get(p[field]) || 0) + 1);
  });
  return Math.max(0, ...counts.values());
}

function evaluateCupConstraints(cupId = activeCupId) {
  const cup = getCupConfig(cupId);
  const c = cup.constraints;
  const entries = getActiveSquadPlayers();
  const players = entries.map((e) => e.player);
  const count = entries.length;
  const ovr = calculateSquadOVR(entries);
  const chem = calculateTotalChemistry(entries);
  const iconCount = players.filter((p) => p.rarity === "icon").length;
  const specialCount = players.filter((p) => p.rarity === "totw").length;
  const bestGroup = Math.max(getMaxGroupSize(players, "club"), getMaxGroupSize(players, "nation"));

  const checks = [{ label: `Игроки: ${count}/${c.minPlayers}`, ok: count >= c.minPlayers }];
  if (c.minIcons > 0 || c.maxIcons !== null) {
    const label = c.minIcons === c.maxIcons
      ? `Иконы: ${iconCount}/${c.minIcons}`
      : c.maxIcons === 0
        ? `Иконы: ${iconCount}/0`
        : `Иконы: ${iconCount} (макс. ${c.maxIcons})`;
    checks.push({ label, ok: iconCount >= c.minIcons && (c.maxIcons === null || iconCount <= c.maxIcons) });
  }
  if (c.maxSpecial !== null) checks.push({ label: `TOTW: ${specialCount}/${c.maxSpecial}`, ok: specialCount <= c.maxSpecial });
  if (c.minChemistry > 0) checks.push({ label: `Сыгр.: ${chem}/${c.minChemistry}`, ok: chem >= c.minChemistry });
  if (c.maxAvgOvr !== null) checks.push({ label: `OVR: ${count > 0 ? ovr : 0} ≤ ${c.maxAvgOvr}`, ok: count === 11 && ovr <= c.maxAvgOvr });
  if (c.sameClubOrNationMin > 0) checks.push({ label: `Связка клуба/страны: ${bestGroup}/${c.sameClubOrNationMin}`, ok: bestGroup >= c.sameClubOrNationMin });
  return { isValid: checks.every((ch) => ch.ok), checks };
}

function autoBuildSquadForCup(cupId = activeCupId) {
  const cup = getCupConfig(cupId);
  const c = cup.constraints;
  const slots = getFormationSlots(state.formation);
  const ownedIds = new Set(state.clubIds);
  const pool = DB_LIST.filter((p) => ownedIds.has(p.id));
  if (!pool.length) return;

  const isAllowed = (player, selected) => {
    const icons = selected.filter((p) => p.rarity === "icon").length + (player.rarity === "icon" ? 1 : 0);
    const specials = selected.filter((p) => p.rarity === "totw").length + (player.rarity === "totw" ? 1 : 0);
    return (c.maxIcons === null || icons <= c.maxIcons) && (c.maxSpecial === null || specials <= c.maxSpecial);
  };

  let preferredGroup = null;
  if (c.sameClubOrNationMin > 0) {
    const freq = new Map();
    pool.forEach((p) => {
      if (p.club) freq.set(`club:${p.club}`, (freq.get(`club:${p.club}`) || 0) + 1);
      if (p.nation) freq.set(`nation:${p.nation}`, (freq.get(`nation:${p.nation}`) || 0) + 1);
    });
    const best = [...freq.entries()].sort((a, b) => b[1] - a[1])[0];
    if (best) preferredGroup = best[0];
  }

  const newSquad = createEmptySquad(state.formation);
  const used = new Set();
  const selected = [];
  slots.forEach((slot) => {
    const candidates = pool.filter((p) => !used.has(p.id) && isAllowed(p, selected)).sort((a, b) => {
      const score = (p) => {
        let s = c.maxAvgOvr !== null ? (c.maxAvgOvr - p.rating) * 2.2 : p.rating;
        if (p.position === slot.label) s += 16;
        else if (isPositionMatch(p.position, slot.label)) s += 7;
        if (c.minIcons > 0 && selected.filter((x) => x.rarity === "icon").length < c.minIcons && p.rarity === "icon") s += 60;
        if (preferredGroup) {
          const [k, v] = preferredGroup.split(":");
          if (p[k] === v) s += 18;
        }
        return s;
      };
      return score(b) - score(a);
    });
    const chosen = candidates[0] || pool.find((p) => !used.has(p.id));
    if (chosen) {
      newSquad[slot.id] = chosen.id;
      used.add(chosen.id);
      selected.push(chosen);
    }
  });

  state.squad = newSquad;
  saveState();
  renderSquad();
  renderMatchesTab();
}

function rollRarity(weights) {
  const total = Object.values(weights).reduce((sum, w) => sum + w, 0);
  let rand = Math.random() * total;
  for (const [rarity, weight] of Object.entries(weights)) {
    if (rand < weight) return rarity;
    rand -= weight;
  }
  return "rare_gold";
}

function getRatingWeight(rating, ratingWeights = RATING_WEIGHT_CURVE) {
  const numericRating = Number(rating);
  if (!Number.isFinite(numericRating)) return 1;

  if (ratingWeights && ratingWeights.mode === "exponential") {
    const decay = typeof ratingWeights.decay === "number" ? ratingWeights.decay : 0.91;
    const minWeight = typeof ratingWeights.minWeight === "number" ? ratingWeights.minWeight : 0.05;
    const stepsAboveMin = Math.max(0, Math.min(MAX_PLAYER_RATING, numericRating) - MIN_PLAYER_RATING);
    return Math.max(minWeight, Math.pow(decay, stepsAboveMin));
  }

  if (Array.isArray(ratingWeights)) {
    const bucket = ratingWeights.find((item) => numericRating <= item.max);
    return bucket && typeof bucket.weight === "number" ? Math.max(0, bucket.weight) : 1;
  }

  if (ratingWeights && typeof ratingWeights === "object" && typeof ratingWeights[numericRating] === "number") {
    return Math.max(0, ratingWeights[numericRating]);
  }

  return 1;
}

function pickRandomPlayerByRarity(rarity, ratingWeights = RATING_WEIGHT_CURVE) {
  const pool = DB_LIST.filter((p) => p.rarity === rarity);
  const source = pool.length > 0 ? pool : DB_LIST;
  if (source.length === 0) return null;

  const weighted = source.map((player) => ({
    player,
    weight: getRatingWeight(player.rating, ratingWeights)
  }));

  const totalWeight = weighted.reduce((sum, item) => sum + item.weight, 0);
  if (totalWeight <= 0) {
    return source[Math.floor(Math.random() * source.length)];
  }

  let rand = Math.random() * totalWeight;
  for (const item of weighted) {
    if (rand < item.weight) return item.player;
    rand -= item.weight;
  }
  return weighted[weighted.length - 1].player;
}

function pickRandomPlayer(weights, ratingWeights = RATING_WEIGHT_CURVE) {
  return pickRandomPlayerByRarity(rollRarity(weights), ratingWeights);
}

function markClubDirty() {
  clubDirty = true;
}

function finalizePurchaseAndOpenModal(pulledCards, sessionMeta) {
  saveState();
  markClubDirty();
  updateHeaderUI();
  if (activeTab === "club" && clubSubview === "cards") renderClub(true);
  if (activeTab === "club" && clubSubview === "squad") renderSquad();
  if (activeTab === "matches") renderMatchesTab();
  if (activeTab === "stats") renderStatsTab();

  lastRevealSession = { pulledCards, ...sessionMeta };
  openRevealModal(pulledCards, sessionMeta);
}

function openPack(packType) {
  const config = PACK_CONFIG[packType];
  if (!config || state.coins < config.cost) return;

  state.coins -= config.cost;
  const pulledCards = [];
  let refundTotal = 0;

  for (let i = 0; i < config.count; i++) {
    const player = pickRandomPlayer(config.weights, config.ratingWeights);
    if (!player) continue;
    const isDuplicate = state.clubIds.includes(player.id);
    const isWalkout = WALKOUT_RARITIES.has(player.rarity);

    if (isDuplicate) {
      const refund = getDuplicateRefund(player);
      state.coins += refund;
      refundTotal += refund;
    } else {
      state.clubIds.push(player.id);
    }
    pulledCards.push({ player, isDuplicate, isWalkout });
  }

  finalizePurchaseAndOpenModal(pulledCards, {
    title: config.name,
    badge: packType === "mega" ? "SPECIAL EDITION" : "STANDARD PACK",
    themeVariant: packType === "mega" ? "mega" : "gold",
    artKey: packType,
    cost: config.cost,
    refundTotal,
    retryAction: () => openPack(packType)
  });
}

function craftGuaranteedRarity(craftKey) {
  const config = CRAFT_CONFIG[craftKey];
  if (!config || state.coins < config.cost) return;

  state.coins -= config.cost;
  const player = pickRandomPlayerByRarity(config.rarity, config.ratingWeights);
  if (!player) return;

  const isDuplicate = state.clubIds.includes(player.id);
  const isWalkout = WALKOUT_RARITIES.has(player.rarity);
  let refundTotal = 0;

  if (isDuplicate) {
    const refund = getDuplicateRefund(player);
    state.coins += refund;
    refundTotal = refund;
  } else {
    state.clubIds.push(player.id);
  }

  finalizePurchaseAndOpenModal([{ player, isDuplicate, isWalkout }], {
    title: config.name,
    badge: craftKey === "icon" ? "LEGEND PICK" : "TEAM OF THE WEEK",
    themeVariant: craftKey === "icon" ? "mega" : "gold",
    artKey: craftKey,
    cost: config.cost,
    refundTotal,
    retryAction: () => craftGuaranteedRarity(craftKey)
  });
}

function escapeAttr(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("\"", "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

function setElementText(id, text) {
  const el = document.getElementById(id);
  if (el) el.textContent = text;
}

function handleCardImageError(imgEl) {
  imgEl.onerror = null;
  const playerId = imgEl.dataset.playerId;
  const player = getPlayerById(playerId);
  if (!player || !imgEl.parentElement) return;

  const fallback = document.createElement("div");
  fallback.className = "card-image-fallback";
  fallback.innerHTML = `
    <div class="card-fallback-ovr">${escapeHtml(player.rating)} ${escapeHtml(player.position || "")}</div>
    <div class="card-fallback-name">${escapeHtml(player.name)}</div>
  `;
  imgEl.replaceWith(fallback);
}

function createPlayerCardElement(player, options = {}) {
  const { isDuplicate = false, isWalkout = false, delay = 0 } = options;
  const card = document.createElement("div");
  card.className = `player-card rarity-${player.rarity}`;
  if (delay > 0) card.style.animationDelay = `${delay}s`;

  const customCardUrl = getCustomCardImageUrl(player);
  const rarityTitle = RARITY_LABELS[player.rarity] || player.rarity;
  const eventTitle = player.event ? `, ${player.event}` : "";
  const duplicateRefund = getDuplicateRefund(player);

  card.innerHTML = `
    ${isWalkout ? `<div class="badge-walkout">WALKOUT</div>` : ""}
    ${isDuplicate ? `<div class="badge-duplicate">Дубликат (+${duplicateRefund})</div>` : ""}
    <img
      class="card-rendered-img"
      data-player-id="${escapeAttr(player.id)}"
      src="${escapeAttr(customCardUrl)}"
      alt="${escapeAttr(`${player.name} (${player.rating} ${player.position}, ${rarityTitle}${eventTitle})`)}"
      decoding="async"
      draggable="false"
      onerror="handleCardImageError(this)"
    >
  `;
  return card;
}

function renderHomeTab() {
  const activeEntries = getActiveSquadPlayers();
  const ovr = calculateSquadOVR(activeEntries);
  const chem = calculateTotalChemistry(activeEntries);
  const clubSet = new Set(state.clubIds);
  const ownedUnique = DB_LIST.filter((p) => clubSet.has(p.id));
  const collectionPct = DB_LIST.length > 0 ? Math.round((ownedUnique.length / DB_LIST.length) * 100) : 0;
  const matchSummary = getMatchSummaryStats();

  setElementText("home-kpi-coins", state.coins);
  setElementText("home-kpi-ovr", ovr);
  setElementText("home-kpi-chem", `${chem} / 33`);
  setElementText("home-kpi-collection", `${collectionPct}%`);
  setElementText("home-kpi-winrate", `${matchSummary.winRate}%`);

  const starSlot = document.getElementById("home-star-card-slot");
  const starCaption = document.getElementById("home-star-card-caption");
  if (!starSlot || !starCaption) return;

  starSlot.innerHTML = "";
  const bestPlayer = [...ownedUnique].sort((a, b) => b.rating - a.rating)[0] || null;

  if (bestPlayer) {
    starSlot.appendChild(createPlayerCardElement(bestPlayer));
    starCaption.textContent = `${bestPlayer.name} • ${bestPlayer.rating} OVR (${bestPlayer.position})`;
  } else {
    starSlot.innerHTML = `
      <div class="home-star-placeholder">
        <div class="home-star-placeholder-badge">FUT</div>
        <div class="home-star-placeholder-text">Нет карточек</div>
      </div>
    `;
    starCaption.textContent = "Откройте первый пак, чтобы получить лидера команды";
  }
}

function triggerWalkoutFlash() {
  const flashEl = document.getElementById("walkout-flash");
  if (!flashEl) return;

  flashEl.classList.remove("hidden");
  flashEl.style.animation = "none";
  void flashEl.offsetWidth;
  flashEl.style.animation = "";

  if (walkoutFlashTimeout) clearTimeout(walkoutFlashTimeout);
  walkoutFlashTimeout = setTimeout(() => {
    flashEl.classList.add("hidden");
  }, 1050);
}

function updateRevealAllButton() {
  const modalUnflipped = document.querySelectorAll("#reveal-modal-cards .flip-slot:not(.flipped)").length;
  const revealAllBtn = document.getElementById("modal-reveal-all-btn");
  if (revealAllBtn) revealAllBtn.classList.toggle("hidden", modalUnflipped === 0);

  const summaryEl = document.getElementById("reveal-modal-summary");
  const totalInModal = document.querySelectorAll("#reveal-modal-cards .flip-slot").length;
  if (summaryEl && totalInModal > 0) {
    const openedCount = totalInModal - modalUnflipped;
    summaryEl.textContent = modalUnflipped === 0
      ? `Все карты открыты (${openedCount} из ${totalInModal})`
      : `Открыто ${openedCount} из ${totalInModal} • Нажмите на карту для переворота`;
  }
}

function revealSingleSlot(flipSlotEl, isWalkout) {
  if (flipSlotEl.classList.contains("flipped")) return;

  flipSlotEl.classList.add("flipped", "just-flipped");
  setTimeout(() => flipSlotEl.classList.remove("just-flipped"), 760);

  if (isWalkout) {
    flipSlotEl.classList.add("walkout-active");
    triggerWalkoutFlash();
  }
  updateRevealAllButton();
}

function revealAllCardsInScope(scopeSelector) {
  const slots = Array.from(document.querySelectorAll(`${scopeSelector} .flip-slot:not(.flipped)`));
  if (slots.some((slotEl) => slotEl.dataset.walkout === "true")) {
    triggerWalkoutFlash();
  }

  slots.forEach((slotEl, idx) => {
    setTimeout(() => {
      slotEl.classList.add("flipped", "just-flipped");
      setTimeout(() => slotEl.classList.remove("just-flipped"), 760);
      if (slotEl.dataset.walkout === "true") slotEl.classList.add("walkout-active");
      updateRevealAllButton();
    }, idx * 150);
  });
}

function revealAllModalCards() {
  revealAllCardsInScope("#reveal-modal-cards");
}

function buildFlipSlotElement({ player, isDuplicate, isWalkout }, packName, delay = 0) {
  const flipSlot = document.createElement("div");
  flipSlot.className = "flip-slot";
  if (isWalkout) {
    flipSlot.classList.add("walkout-candidate");
    flipSlot.dataset.walkout = "true";
  }
  flipSlot.style.animationDelay = `${delay}s`;

  const flipInner = document.createElement("div");
  flipInner.className = "flip-inner";

  const backFace = document.createElement("div");
  backFace.className = "flip-face flip-back";
  backFace.innerHTML = `
    <div class="flip-sheen"></div>
    <div class="card-back-sub">${escapeHtml(packName)}</div>
    ${isWalkout ? `<div class="walkout-tease-pill">Walkout</div>` : ""}
    <div class="card-back-emblem">FUT</div>
    <div class="card-back-hint">Нажмите, чтобы открыть</div>
  `;

  const frontFace = document.createElement("div");
  frontFace.className = "flip-face flip-front";
  frontFace.appendChild(createPlayerCardElement(player, { isDuplicate, isWalkout }));

  flipInner.append(backFace, frontFace);
  flipSlot.appendChild(flipInner);
  flipSlot.addEventListener("click", () => revealSingleSlot(flipSlot, isWalkout));
  return flipSlot;
}

function openRevealModal(pulledCards, sessionMeta) {
  const modalEl = document.getElementById("pack-reveal-modal");
  const badgeEl = document.getElementById("reveal-modal-badge");
  const titleEl = document.getElementById("reveal-modal-title");
  const subtitleEl = document.getElementById("reveal-modal-subtitle");
  const introEl = document.getElementById("reveal-pack-intro");
  const emblemEl = document.getElementById("reveal-pack-emblem");
  const introTextEl = document.getElementById("reveal-pack-intro-text");
  const cardsGridEl = document.getElementById("reveal-modal-cards");
  const buyAgainBtn = document.getElementById("modal-buy-again-btn");

  if (introTimerTimeout) clearTimeout(introTimerTimeout);

  badgeEl.textContent = sessionMeta.badge || "PACK OPENING";
  titleEl.textContent = sessionMeta.title;

  const hasWalkout = pulledCards.some((entry) => entry.isWalkout);
  const refundNote = sessionMeta.refundTotal > 0 ? ` • возврат за дубликаты +${sessionMeta.refundTotal}` : "";
  subtitleEl.textContent = hasWalkout
    ? `Обнаружен редкий Walkout! Переверните карты${refundNote}`
    : `Нажмите на рубашку каждой карты, чтобы перевернуть её${refundNote}`;

  if (typeof sessionMeta.cost === "number" && typeof sessionMeta.retryAction === "function") {
    buyAgainBtn.classList.remove("hidden");
    buyAgainBtn.textContent = `Открыть ещё (${sessionMeta.cost})`;
    buyAgainBtn.disabled = state.coins < sessionMeta.cost;
  } else {
    buyAgainBtn.classList.add("hidden");
  }

  cardsGridEl.innerHTML = "";
  pulledCards.forEach((entry, idx) => {
    cardsGridEl.appendChild(buildFlipSlotElement(entry, sessionMeta.title, idx * 0.12));
  });

  const artKey = sessionMeta.artKey || (sessionMeta.themeVariant === "mega" ? "mega" : "gold");
  emblemEl.className = `reveal-pack-emblem ${artKey}`;
  emblemEl.innerHTML = PACK_ARTWORKS[artKey] || PACK_ARTWORKS.gold;
  introTextEl.textContent = `Вскрываем ${sessionMeta.title}...`;
  introEl.classList.remove("hidden");
  cardsGridEl.classList.add("hidden");

  modalEl.classList.remove("hidden");
  updateRevealAllButton();

  introTimerTimeout = setTimeout(() => {
    introEl.classList.add("hidden");
    cardsGridEl.classList.remove("hidden");
    updateRevealAllButton();
  }, 680);
}

function closeRevealModal() {
  if (introTimerTimeout) {
    clearTimeout(introTimerTimeout);
    introTimerTimeout = null;
  }
  const modal = document.getElementById("pack-reveal-modal");
  if (modal) modal.classList.add("hidden");
}

function setSvgRingProgress(ringId, radius, value, maxValue) {
  const ringEl = document.getElementById(ringId);
  if (!ringEl) return;
  const circumference = 2 * Math.PI * radius;
  const ratio = maxValue > 0 ? Math.max(0, Math.min(1, value / maxValue)) : 0;
  ringEl.style.strokeDasharray = `${circumference}`;
  ringEl.style.strokeDashoffset = `${circumference * (1 - ratio)}`;
}

function updateRarityProgressBar(rarityKey, statId, fillId, clubSet) {
  const pool = DB_LIST.filter((p) => p.rarity === rarityKey);
  const owned = pool.filter((p) => clubSet.has(p.id)).length;
  const total = pool.length;
  const pct = total > 0 ? Math.round((owned / total) * 100) : 0;

  setElementText(statId, `${owned} / ${total}`);
  const fillEl = document.getElementById(fillId);
  if (fillEl) fillEl.style.width = `${pct}%`;
}

function renderClubCollectionRings() {
  const clubSet = new Set(state.clubIds);
  const totalDb = DB_LIST.length;
  const ownedDbCount = DB_LIST.filter((p) => clubSet.has(p.id)).length;
  const overallPct = totalDb > 0 ? Math.round((ownedDbCount / totalDb) * 100) : 0;

  setElementText("hub-collection-total-pill", `Карт: ${state.clubIds.length}`);
  setElementText("hub-collection-pct", `${overallPct}%`);
  setElementText("hub-collection-fraction", `${ownedDbCount} / ${totalDb}`);
  setSvgRingProgress("hub-collection-ring", 50, ownedDbCount, totalDb);

  updateRarityProgressBar("rare_gold", "rarity-stat-gold", "rarity-fill-gold", clubSet);
  updateRarityProgressBar("totw", "rarity-stat-totw", "rarity-fill-totw", clubSet);
  updateRarityProgressBar("icon", "rarity-stat-icon", "rarity-fill-icon", clubSet);
}

function updateClubHubSummary() {
  const formationCfg = getFormationConfig(state.formation);
  const activeEntries = getActiveSquadPlayers();
  const ovr = calculateSquadOVR(activeEntries);
  const chem = calculateTotalChemistry(activeEntries);
  const clubSet = new Set(state.clubIds);
  const ownedUniqueCount = DB_LIST.filter((p) => clubSet.has(p.id)).length;

  setElementText("hub-formation-tag", formationCfg.hubTag);
  setElementText(
    "club-hub-summary",
    `Собрано ${ownedUniqueCount} из ${DB_LIST.length} игроков • В составе ${activeEntries.length} / 11 (${formationCfg.key})`
  );
  setElementText("hub-squad-slots-pill", `${activeEntries.length} / 11 поз.`);
  setElementText("hub-squad-ovr", ovr);
  setElementText("hub-squad-chem", chem);

  setSvgRingProgress("hub-rating-ring", 46, ovr, MAX_SQUAD_OVR);
  setSvgRingProgress("hub-chem-ring", 46, chem, 33);

  renderClubCollectionRings();
}

function setClubSubview(subview) {
  clubSubview = subview;
  const hubEl = document.getElementById("club-hub-view");
  const squadEl = document.getElementById("club-squad-view");
  const cardsEl = document.getElementById("club-cards-view");

  if (hubEl) hubEl.classList.toggle("hidden", subview !== "hub");
  if (squadEl) squadEl.classList.toggle("hidden", subview !== "squad");
  if (cardsEl) cardsEl.classList.toggle("hidden", subview !== "cards");

  if (subview === "hub") updateClubHubSummary();
  else if (subview === "squad") renderSquad();
  else if (subview === "cards") renderClub(clubDirty);
}

function matchesPositionFilter(position, selectedGroup) {
  if (selectedGroup === "ALL") return true;
  return (POSITION_GROUPS[selectedGroup] || []).includes(position);
}

function getFilteredClubPlayers() {
  const clubSet = new Set(state.clubIds);
  return DB_LIST
    .filter((player) => clubSet.has(player.id))
    .filter((player) => matchesPositionFilter(player.position, filters.position))
    .filter((player) => filters.rarity === "all" || player.rarity === filters.rarity)
    .sort((a, b) => b.rating - a.rating);
}

function getVisiblePageNumbers(currentPage, totalPages) {
  if (totalPages <= 5) return Array.from({ length: totalPages }, (_, i) => i + 1);
  const pages = [1];
  const start = Math.max(2, currentPage - 1);
  const end = Math.min(totalPages - 1, currentPage + 1);
  if (start > 2) pages.push("...");
  for (let p = start; p <= end; p++) pages.push(p);
  if (end < totalPages - 1) pages.push("...");
  pages.push(totalPages);
  return pages;
}

function renderClubPagination(totalItems, totalPages) {
  const container = document.getElementById("club-cards-container");
  if (!container || totalPages <= 1) return;

  const nav = document.createElement("div");
  nav.className = "club-pagination";

  const info = document.createElement("span");
  info.className = "club-pagination-info";
  const startIdx = (clubPage - 1) * CLUB_CARDS_PER_PAGE + 1;
  const endIdx = Math.min(clubPage * CLUB_CARDS_PER_PAGE, totalItems);
  info.textContent = `Показано ${startIdx}–${endIdx} из ${totalItems} • Стр. ${clubPage}/${totalPages}`;

  const controls = document.createElement("div");
  controls.className = "club-pagination-controls";

  const prevBtn = document.createElement("button");
  prevBtn.type = "button";
  prevBtn.className = "btn-ghost club-page-btn club-page-nav-btn";
  prevBtn.textContent = "←";
  prevBtn.disabled = clubPage <= 1;
  prevBtn.addEventListener("click", () => {
    if (clubPage > 1) {
      clubPage -= 1;
      renderClub(true);
    }
  });

  const pagesWrap = document.createElement("div");
  pagesWrap.className = "club-pagination-pages";

  getVisiblePageNumbers(clubPage, totalPages).forEach((item) => {
    if (item === "...") {
      const dots = document.createElement("span");
      dots.className = "club-page-ellipsis";
      dots.textContent = "…";
      pagesWrap.appendChild(dots);
      return;
    }
    const pageBtn = document.createElement("button");
    pageBtn.type = "button";
    pageBtn.className = `btn-ghost club-page-btn${item === clubPage ? " active" : ""}`;
    pageBtn.textContent = String(item);
    pageBtn.addEventListener("click", () => {
      if (clubPage !== item) {
        clubPage = item;
        renderClub(true);
      }
    });
    pagesWrap.appendChild(pageBtn);
  });

  const nextBtn = document.createElement("button");
  nextBtn.type = "button";
  nextBtn.className = "btn-ghost club-page-btn club-page-nav-btn";
  nextBtn.textContent = "→";
  nextBtn.disabled = clubPage >= totalPages;
  nextBtn.addEventListener("click", () => {
    if (clubPage < totalPages) {
      clubPage += 1;
      renderClub(true);
    }
  });

  controls.append(prevBtn, pagesWrap, nextBtn);
  nav.append(info, controls);
  container.appendChild(nav);
}

function renderClub(force = false) {
  updateClubHubSummary();

  if (!force && !clubDirty) return;
  if (activeTab !== "club" || clubSubview !== "cards") {
    clubDirty = true;
    return;
  }

  const container = document.getElementById("club-cards-container");
  const summaryEl = document.getElementById("club-summary");
  if (!container || !summaryEl) return;

  clubDirty = false;
  const clubSet = new Set(state.clubIds);
  const ownedUniqueCount = DB_LIST.filter((p) => clubSet.has(p.id)).length;
  summaryEl.textContent = `Собрано ${ownedUniqueCount} из ${DB_LIST.length} игроков`;
  container.innerHTML = "";

  if (state.clubIds.length === 0) {
    clubPage = 1;
    container.innerHTML = `<div class="empty-state">Ваш клуб пока пуст. Перейдите в раздел «Паки», чтобы открыть первый пак.</div>`;
    return;
  }

  const filtered = getFilteredClubPlayers();
  if (filtered.length === 0) {
    clubPage = 1;
    container.innerHTML = `<div class="empty-state">По выбранным фильтрам игроков не найдено. Попробуйте сбросить позицию или редкость.</div>`;
    return;
  }

  const totalPages = Math.max(1, Math.ceil(filtered.length / CLUB_CARDS_PER_PAGE));
  clubPage = Math.max(1, Math.min(totalPages, clubPage));

  const startIndex = (clubPage - 1) * CLUB_CARDS_PER_PAGE;
  const pagePlayers = filtered.slice(startIndex, startIndex + CLUB_CARDS_PER_PAGE);

  const fragment = document.createDocumentFragment();
  pagePlayers.forEach((player) => {
    const wrapper = document.createElement("div");
    wrapper.className = "club-card-wrapper";

    const card = createPlayerCardElement(player);
    const sellPrice = getQuickSellPrice(player);

    const sellBtn = document.createElement("button");
    sellBtn.type = "button";
    sellBtn.className = "quick-sell-btn";
    sellBtn.textContent = `Продать (+${sellPrice})`;
    sellBtn.addEventListener("click", () => quickSellPlayer(player.id));

    wrapper.append(card, sellBtn);
    fragment.appendChild(wrapper);
  });

  container.appendChild(fragment);
  renderClubPagination(filtered.length, totalPages);
}

function renderTopClubCards() {
  const container = document.getElementById("top-club-cards");
  if (!container) return;

  container.innerHTML = "";
  const clubSet = new Set(state.clubIds);
  const topPlayers = DB_LIST
    .filter((p) => clubSet.has(p.id))
    .sort((a, b) => b.rating - a.rating)
    .slice(0, TOP_CARDS_LIMIT);

  if (topPlayers.length === 0) {
    container.innerHTML = `<div class="empty-state">В клубе пока нет карточек. Откройте пак в разделе «Паки».</div>`;
    return;
  }

  const fragment = document.createDocumentFragment();
  topPlayers.forEach((player, idx) => {
    fragment.appendChild(createPlayerCardElement(player, { delay: idx * 0.05 }));
  });
  container.appendChild(fragment);
}

function updateMatchScoutingCard(activeCount, ovr, chem) {
  const teamPower = calculateTeamPower(ovr, chem);
  const opponentKey = document.getElementById("opponent-select")?.value || "amateur";
  const opponent = OPPONENTS[opponentKey] || OPPONENTS.amateur;

  setElementText("scouting-my-name", `Схема ${state.formation}`);
  setElementText("scouting-my-ovr", `OVR ${ovr} • Сыгр. ${chem}/33`);
  setElementText("scouting-opp-name", opponent.name);
  setElementText("scouting-opp-meta", `OVR ${opponent.ovr} • Приз: +${opponent.winReward}`);

  const chanceEl = document.getElementById("scouting-win-chance");
  if (chanceEl) {
    chanceEl.textContent = activeCount < 11
      ? `Нужно ${11 - activeCount} игроков`
      : `Шанс победы: ~${estimateWinChancePct(teamPower, opponent.ovr)}%`;
  }
}

function updateMatchControls(activeCount, ovr, chem) {
  const playBtn = document.getElementById("play-match-btn");
  const hintEl = document.getElementById("match-hint");
  const isReady = activeCount === 11;
  const effectivePower = calculateTeamPower(ovr, chem).toFixed(1);

  setElementText("match-readiness-formation", state.formation);
  setElementText("match-readiness-slots", `${activeCount} / 11`);
  setElementText("match-readiness-ovr", String(ovr));
  setElementText("match-readiness-chem", `${chem} / 33`);
  setElementText("match-readiness-power", isReady ? effectivePower : "—");

  if (playBtn) playBtn.disabled = !isReady;
  if (hintEl) {
    hintEl.textContent = isReady
      ? `Состав готов (${state.formation})! OVR: ${ovr} • Сила команды с учётом сыгранности: ${effectivePower}`
      : `Выставите 11 игроков в разделе «Мой клуб → Состав», чтобы начать матч (сейчас: ${activeCount} / 11)`;
  }
  updateMatchScoutingCard(activeCount, ovr, chem);
}

function renderCupSelectorUI() {
  const gridEl = document.getElementById("cup-selector-grid");
  const summaryEl = document.getElementById("cup-trophies-summary");
  const stageEl = document.getElementById("cup-active-stage");
  if (!gridEl || !stageEl) return;

  const cup = getCupConfig(activeCupId);
  CUP_ORDER.forEach((id) => stageEl.classList.remove(SPECIAL_CUPS[id].themeClass));
  stageEl.classList.add(cup.themeClass);

  const trophies = CUP_ORDER.reduce((sum, id) => sum + (getActiveCupState(id).winsCount || 0), 0);
  if (summaryEl) summaryEl.textContent = `Трофеев выиграно: ${trophies}`;

  gridEl.innerHTML = "";
  CUP_ORDER.forEach((id) => {
    const cfg = SPECIAL_CUPS[id];
    const cs = getActiveCupState(id);
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `cup-tab-card ${cfg.themeClass}${id === activeCupId ? " active" : ""}`;
    btn.innerHTML = `
      <div class="cup-tab-top">
        <span class="cup-tab-icon">${CUP_ICONS[id] || ""}</span>
        ${cs.winsCount > 0 ? `<span class="cup-trophy-chip">🏆 ${cs.winsCount}</span>` : ""}
      </div>
      <div class="cup-tab-name">${escapeHtml(cfg.name)}</div>
      <div class="cup-tab-sub">Бонус +${cfg.championBonus}</div>
    `;
    btn.addEventListener("click", () => {
      openTournamentBrief(id);
    });
    gridEl.appendChild(btn);
  });
}

function renderTournamentUI(activeCount) {
  renderCupSelectorUI();
  const cup = getCupConfig(activeCupId);
  const t = getActiveCupState(activeCupId);
  const validation = evaluateCupConstraints(activeCupId);

  setElementText("tournament-title", `${cup.name} • Мини-турнир`);
  setElementText("cup-active-badge", cup.badge);
  setElementText("cup-active-wins", `Побед: ${t.winsCount || 0}`);
  setElementText("cup-effect-note", cup.effectNote);

  const bar = document.getElementById("cup-constraints-bar");
  if (bar) {
    bar.innerHTML = "";
    validation.checks.forEach((ch) => {
      const chip = document.createElement("span");
      chip.className = `cup-constraint-chip ${ch.ok ? "ok" : "fail"}`;
      chip.textContent = `${ch.ok ? "✓" : "!"} ${ch.label}`;
      bar.appendChild(chip);
    });
  }

  const roundsEl = document.getElementById("tournament-rounds");
  const playBtn = document.getElementById("play-tournament-match-btn");
  const bannerEl = document.getElementById("tournament-banner");
  const subtitleEl = document.getElementById("tournament-subtitle");
  const fillEl = document.getElementById("tournament-progress-fill");
  if (!roundsEl || !playBtn || !bannerEl || !subtitleEl) return;

  roundsEl.innerHTML = "";
  const wonCount = t.results.filter((r) => r.outcome === "win").length;
  if (fillEl) fillEl.style.width = `${Math.round((wonCount / cup.rounds.length) * 100)}%`;

  cup.rounds.forEach((roundCfg, idx) => {
    const res = t.results[idx];
    const card = document.createElement("div");
    card.className = "round-card";
    let badgeText = "Ожидает";
    if (res) {
      card.classList.add(res.outcome === "win" ? "won" : "lost");
      badgeText = res.outcome === "win" ? "Пройден" : "Вылет";
    } else if (t.status === "active" && idx === t.currentRoundIndex) {
      card.classList.add("current");
      badgeText = "Текущий";
    }
    const statusText = res
      ? res.outcome === "win"
        ? `Победа (${res.myGoals}:${res.oppGoals}) • +${res.reward} монет`
        : res.outcome === "draw"
          ? `Ничья (${res.myGoals}:${res.oppGoals}) — вылет`
          : `Поражение (${res.myGoals}:${res.oppGoals}) — вылет`
      : t.status === "active" && idx === t.currentRoundIndex
        ? `Награда за раунд: +${roundCfg.matchReward}`
        : `Приз: +${roundCfg.matchReward}`;
    card.innerHTML = `
      <div class="round-header">
        <span>Раунд ${roundCfg.round} • ${roundCfg.stage}</span>
        <span class="round-badge-pill">${escapeHtml(badgeText)}</span>
      </div>
      <div class="round-opp">${escapeHtml(roundCfg.opponentName)} (OVR ${roundCfg.ovr})</div>
      <div class="round-meta">${escapeHtml(statusText)}</div>
    `;
    roundsEl.appendChild(card);
  });

  if (t.status === "active") {
    const cr = cup.rounds[t.currentRoundIndex];
    subtitleEl.textContent = `Раунд ${cr.round} из ${cup.rounds.length} (${cr.stage}) • Бонус: +${cup.championBonus} монет`;
    playBtn.textContent = `Сыграть раунд ${cr.round}`;
    playBtn.disabled = !validation.isValid;
    bannerEl.classList.add("hidden");
  } else if (t.status === "champion") {
    subtitleEl.textContent = "Все 3 раунда пройдены! Вы завоевали чемпионский бонус.";
    playBtn.textContent = "Турнир выигран";
    playBtn.disabled = true;
    bannerEl.className = "tournament-banner champion";
    bannerEl.classList.remove("hidden");
    bannerEl.innerHTML = `<span>🏆 Чемпион кубка «${escapeHtml(cup.name)}»!</span><span>Бонусный приз: +${cup.championBonus} монет</span>`;
  } else {
    subtitleEl.textContent = "Турнир завершён досрочно. Нажмите «Новый турнир», чтобы начать заново.";
    playBtn.textContent = "Раунд недоступен";
    playBtn.disabled = true;
    bannerEl.className = "tournament-banner eliminated";
    bannerEl.classList.remove("hidden");
    bannerEl.innerHTML = `<span>Выбывание в раунде ${t.results.length} из ${cup.rounds.length}.</span><span>Нажмите «Новый турнир»</span>`;
  }
}

function renderMatchStatsAndHistory() {
  const summary = getMatchSummaryStats();
  state.matchStats = {
    wins: summary.wins,
    draws: summary.draws,
    losses: summary.losses,
    goalsFor: summary.goalsFor,
    goalsAgainst: summary.goalsAgainst
  };

  setElementText("stat-wins", summary.wins);
  setElementText("stat-draws", summary.draws);
  setElementText("stat-losses", summary.losses);
  setElementText("stat-goals-for", summary.goalsFor);
  setElementText("stat-goals-against", summary.goalsAgainst);
  setElementText("stat-win-rate", `${summary.winRate}%`);

  const historyListEl = document.getElementById("match-history-list");
  const historyCountEl = document.getElementById("history-count");
  if (!historyListEl || !historyCountEl) return;

  const history = state.matchHistory || [];
  historyCountEl.textContent = `${history.length} ${history.length === 1 ? "матч" : history.length >= 2 && history.length <= 4 ? "матча" : "матчей"}`;
  historyListEl.innerHTML = "";

  if (history.length === 0) {
    historyListEl.innerHTML = `<div class="history-empty">Матчи ещё не сыграны. Перейдите в раздел «Матчи», чтобы сыграть встречу или мини-турнир.</div>`;
    return;
  }

  history.forEach((item) => {
    const row = document.createElement("div");
    row.className = "history-item";
    const scorersText = item.scorers && item.scorers.length > 0 ? `Голы: ${item.scorers.join(", ")}` : "Без голов";
    const modePrefix = item.modeLabel ? `[${item.modeLabel}] ` : "";
    row.innerHTML = `
      <div class="history-left">
        <span class="match-outcome-badge ${item.outcomeClass}">${item.outcomeLabel}</span>
        <span class="history-score">${modePrefix}Мой клуб ${item.myGoals} : ${item.oppGoals} ${item.opponentName}</span>
        <span class="history-scorers">• ${scorersText}</span>
      </div>
      <div class="history-right">
        <span>${item.time || ""}</span>
        <span class="history-reward">+${item.reward} монет</span>
      </div>
    `;
    historyListEl.appendChild(row);
  });
}

function renderMatchesTab() {
  const activeEntries = getActiveSquadPlayers();
  const ovr = calculateSquadOVR(activeEntries);
  const chem = calculateTotalChemistry(activeEntries);
  updateMatchControls(activeEntries.length, ovr, chem);
  renderTournamentUI(activeEntries.length);
  setMatchSubView(matchNavState.view);
}

function renderStatsTab() {
  renderMatchStatsAndHistory();
  renderTopClubCards();
}

function changeFormation(nextFormationKey) {
  const cfg = getFormationConfig(nextFormationKey);
  const previousSquad = { ...state.squad };

  state.formation = cfg.key;
  state.squad = normalizeSquad(previousSquad, cfg.key);
  saveState();

  const selectEl = document.getElementById("formation-select");
  if (selectEl) selectEl.value = cfg.key;

  renderSquad();
  renderMatchesTab();
  renderHomeTab();
}

function renderSquad() {
  const formationCfg = getFormationConfig(state.formation);
  const slots = formationCfg.slots;
  const selectEl = document.getElementById("formation-select");
  if (selectEl) selectEl.value = formationCfg.key;

  setElementText("squad-formation-title", formationCfg.title);
  const pitchEl = document.getElementById("pitch");
  if (pitchEl) pitchEl.setAttribute("aria-label", `Футбольное поле ${formationCfg.key}`);

  const slotsContainer = document.getElementById("pitch-slots");
  const activeEntries = getActiveSquadPlayers();
  const teammates = activeEntries.map((entry) => entry.player);

  let totalChem = 0;
  const rowKeys = ["fwd", "mid", "def_mid", "def", "gk"];
  const rowMap = new Map(rowKeys.map((key) => [key, []]));

  slots.forEach((slot) => {
    const player = getPlayerById(state.squad[slot.id]);
    const slotEl = document.createElement("button");
    slotEl.type = "button";
    slotEl.className = "slot-card";

    if (player) {
      const chem = calculatePlayerChemistry(player, slot.label, teammates);
      totalChem += chem;
      slotEl.classList.add("filled", `rarity-${player.rarity}`);

      const overlayEl = document.createElement("div");
      overlayEl.className = "slot-card-overlay";
      overlayEl.innerHTML = `
        <span class="slot-pos-tag">${slot.label}</span>
        <span class="slot-chem-pill">Сыгр: ${chem}/3</span>
      `;
      slotEl.append(createPlayerCardElement(player), overlayEl);
    } else {
      slotEl.innerHTML = `
        <span class="slot-pos-tag">${slot.label}</span>
        <span class="slot-empty-label">+ Выбрать</span>
      `;
    }

    slotEl.addEventListener("click", () => openSlotPicker(slot.id));
    (rowMap.get(slot.row) || rowMap.get("mid")).push(slotEl);
  });

  if (slotsContainer) {
    slotsContainer.innerHTML = "";
    rowKeys.forEach((rowKey) => {
      const items = rowMap.get(rowKey) || [];
      if (items.length === 0) return;
      const rowEl = document.createElement("div");
      rowEl.className = `pitch-row pitch-row-${rowKey} pitch-row-count-${items.length}`;
      items.forEach((el) => rowEl.appendChild(el));
      slotsContainer.appendChild(rowEl);
    });
  }

  const ovr = calculateSquadOVR(activeEntries);
  setElementText("squad-rating", ovr);
  setElementText("squad-chem", `${totalChem} / 33`);
  setElementText("squad-count", `${activeEntries.length} / 11`);
  updateClubHubSummary();
  renderHomeTab();
}

function pickGoalScorers(activeEntries, goalsCount) {
  if (goalsCount <= 0 || activeEntries.length === 0) return [];
  const rowWeights = { fwd: 4.5, mid: 2.5, def_mid: 1.6, def: 0.8, gk: 0.05 };
  const weightedPool = activeEntries.map(({ slot, player }) => ({
    name: player.name,
    weight: (rowWeights[slot.row] || 1) * (((player.stats && player.stats.SHO) || 75) / 60)
  }));
  const totalWeight = weightedPool.reduce((sum, item) => sum + item.weight, 0);
  const scorersCount = {};

  for (let i = 0; i < goalsCount; i++) {
    let rand = Math.random() * totalWeight;
    let chosen = weightedPool[0].name;
    for (const item of weightedPool) {
      if (rand < item.weight) { chosen = item.name; break; }
      rand -= item.weight;
    }
    scorersCount[chosen] = (scorersCount[chosen] || 0) + 1;
  }
  return Object.entries(scorersCount).map(([name, count]) => count > 1 ? `${name} ×${count}` : name);
}

function pickWeightedPlayer(activeEntries, rowWeights, statKey, excludeName = "") {
  const pool = activeEntries
    .filter(({ player }) => player.name !== excludeName)
    .map(({ slot, player }) => ({
      name: player.name,
      weight: Math.max(0.1, (rowWeights[slot.row] || 1) * (((player.stats && player.stats[statKey]) || 75) / 75))
    }));
  const source = pool.length > 0 ? pool : activeEntries.map(({ player }) => ({ name: player.name, weight: 1 }));
  const total = source.reduce((acc, item) => acc + item.weight, 0);
  let r = Math.random() * total;
  for (const item of source) {
    if (r < item.weight) return item.name;
    r -= item.weight;
  }
  return source[0].name;
}

function buildMatchEventsTimeline(activeEntries, opponentName, myGoals, oppGoals) {
  const events = [];
  const usedMinutes = new Set();

  const takeMinute = (minBound, maxBound) => {
    for (let attempt = 0; attempt < 25; attempt++) {
      const m = Math.floor(minBound + Math.random() * (maxBound - minBound + 1));
      if (!usedMinutes.has(m)) { usedMinutes.add(m); return m; }
    }
    const fallback = Math.min(90, Math.max(1, minBound));
    usedMinutes.add(fallback);
    return fallback;
  };

  const myGk = activeEntries.find((e) => e.slot.row === "gk")?.player.name || "Голкипер";
  const myDef = pickWeightedPlayer(activeEntries, { def: 4, def_mid: 3, mid: 2, fwd: 0.4, gk: 0.1 }, "DEF");

  events.push({ minute: 1, type: "info", tag: "Старт", deltaMy: 0, deltaOpp: 0, text: `Стартовый свисток! Мой клуб начинает встречу против ${opponentName}.` });

  for (let i = 0; i < myGoals; i++) {
    const minute = takeMinute(3, 89);
    const scorer = pickWeightedPlayer(activeEntries, { fwd: 4.6, mid: 2.6, def_mid: 1.5, def: 0.7, gk: 0.05 }, "SHO");
    const assister = pickWeightedPlayer(activeEntries, { mid: 3.5, def_mid: 2.4, fwd: 2.5, def: 1.5, gk: 0.05 }, "PAS", scorer);
    const finishes = [
      `Точный удар в дальний угол от ${scorer} (пас: ${assister})!`,
      `${scorer} хладнокровно реализует выход после передачи ${assister}!`,
      `Мощный выстрел ${scorer} из штрафной после розыгрыша с ${assister}!`
    ];
    events.push({ minute, type: "goal_my", tag: "ГОЛ • МЫ", deltaMy: 1, deltaOpp: 0, text: finishes[i % finishes.length] });
  }

  for (let i = 0; i < oppGoals; i++) {
    const minute = takeMinute(4, 89);
    const oppPhrases = [
      `${opponentName} проводит быструю атаку и прошивает оборону.`,
      `Рикошет в штрафной площади — ${opponentName} отправляет мяч в сетку.`,
      `Дальний удар игрока ${opponentName} достигает цели.`
    ];
    events.push({ minute, type: "goal_opp", tag: "ГОЛ • СОП.", deltaMy: 0, deltaOpp: 1, text: oppPhrases[i % oppPhrases.length] });
  }

  for (let i = 0; i < 5; i++) {
    const minute = takeMinute(6, 87);
    const roll = Math.random();
    if (roll < 0.36) {
      const attacker = pickWeightedPlayer(activeEntries, { fwd: 4, mid: 3, def_mid: 1.8, def: 1, gk: 0.1 }, "SHO");
      events.push({ minute, type: "chance", tag: "Момент", deltaMy: 0, deltaOpp: 0, text: `${attacker} опасно пробивает по воротам — мяч проходит рядом со штангой.` });
    } else if (roll < 0.7) {
      events.push({ minute, type: "save", tag: "Сейв", deltaMy: 0, deltaOpp: 0, text: `${myGk} спасает команду после плотного удара ${opponentName}!` });
    } else {
      const cardPlayer = Math.random() < 0.55 ? myDef : `${opponentName} (игрок)`;
      events.push({ minute, type: "card", tag: "Карточка", deltaMy: 0, deltaOpp: 0, text: `Жёлтая карточка: ${cardPlayer} прерывает опасный проход в центре поля.` });
    }
  }

  events.sort((a, b) => a.minute - b.minute);
  events.push({ minute: 90, type: "whistle", tag: "Финал", deltaMy: 0, deltaOpp: 0, text: `Финальный свисток! Итоговый счёт: Мой клуб ${myGoals} : ${oppGoals} ${opponentName}.` });
  return events;
}

function formatCurrentTime() {
  return new Date().toLocaleTimeString("ru-RU", { hour: "2-digit", minute: "2-digit" });
}

function computeScoreline(activeEntries, opponentOvr, simModifiers = null) {
  const ovr = calculateSquadOVR(activeEntries);
  const chem = calculateTotalChemistry(activeEntries);
  const chemWeight = simModifiers?.chemistryWeight ?? 1.0;
  const pressing = simModifiers?.pressingBonus ?? 0;
  const clutch = simModifiers?.lateClutchBonus ?? 0;

  const teamPower = calculateTeamPower(ovr, Math.min(33, chem * chemWeight)) + pressing;
  const diff = teamPower - opponentOvr;

  let myGoals = Math.min(6, Math.max(0, Math.round(Math.max(0.35, 1.65 + diff * 0.11) + (Math.random() - 0.45) * 2.3)));
  const oppGoals = Math.min(6, Math.max(0, Math.round(Math.max(0.35, 1.65 - diff * 0.11) + (Math.random() - 0.45) * 2.3)));

  if (clutch > 0 && myGoals <= oppGoals && Math.random() < clutch * 1.8) {
    myGoals = Math.min(6, oppGoals + 1);
  }
  return { myGoals, oppGoals };
}

function recordMatchResult({ opponentName, myGoals, oppGoals, baseReward, bonusReward = 0, modeLabel = "" }) {
  const safeMyGoals = Math.max(0, Number(myGoals) || 0);
  const safeOppGoals = Math.max(0, Number(oppGoals) || 0);

  let outcomeClass = "outcome-draw";
  let outcomeLabel = "Ничья";
  let outcomeKey = "draw";
  let reward = Math.round(baseReward * 0.5);

  if (safeMyGoals > safeOppGoals) {
    outcomeClass = "outcome-win";
    outcomeLabel = "Победа";
    outcomeKey = "win";
    reward = baseReward;
    state.matchStats.wins += 1;
  } else if (safeMyGoals < safeOppGoals) {
    outcomeClass = "outcome-loss";
    outcomeLabel = "Поражение";
    outcomeKey = "loss";
    reward = Math.round(baseReward * 0.25);
    state.matchStats.losses += 1;
  } else {
    state.matchStats.draws += 1;
  }

  state.matchStats.goalsFor += safeMyGoals;
  state.matchStats.goalsAgainst += safeOppGoals;

  const totalReward = reward + bonusReward;
  const scorers = pickGoalScorers(getActiveSquadPlayers(), safeMyGoals);

  state.matchHistory.unshift({
    id: `${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    opponentName,
    myGoals: safeMyGoals,
    oppGoals: safeOppGoals,
    outcomeClass,
    outcomeLabel,
    reward: totalReward,
    scorers,
    modeLabel,
    time: formatCurrentTime()
  });
  state.matchHistory = state.matchHistory.slice(0, MAX_MATCH_HISTORY);

  state.coins += totalReward;
  saveState();
  updateHeaderUI();
  renderStatsTab();

  lastCompletedMatchView = { opponentName, myGoals: safeMyGoals, oppGoals: safeOppGoals, outcomeClass, outcomeLabel, reward: totalReward, bonusReward, scorers, modeLabel };

  const resultEl = document.getElementById("match-result");
  if (resultEl) {
    resultEl.classList.remove("hidden");
    resultEl.innerHTML = `
      <div>
        <div class="match-scoreboard">
          <span class="match-outcome-badge ${outcomeClass}">${outcomeLabel}</span>
          <span class="match-score-text">${modeLabel ? `${escapeHtml(modeLabel)} • ` : ""}Мой клуб ${safeMyGoals} : ${safeOppGoals} ${escapeHtml(opponentName)}</span>
        </div>
        <div class="match-scorers">
          ${scorers.length > 0 ? `Голы: ${escapeHtml(scorers.join(", "))}` : "Голы: без забитых мячей"}
        </div>
      </div>
      <div class="match-actions">
        <div class="match-reward-box">+${totalReward} монет${bonusReward > 0 ? ` (включая бонус +${bonusReward})` : ""}</div>
        <button id="reopen-match-sim-btn" class="btn-ghost" type="button">Меню матча</button>
      </div>
    `;
    const reopenBtn = document.getElementById("reopen-match-sim-btn");
    if (reopenBtn) reopenBtn.addEventListener("click", () => { if (lastCompletedMatchView) openCompletedMatchReview(lastCompletedMatchView); });
  }
  return { outcomeKey, totalReward };
}

function clearMatchSimTimer() {
  if (matchSimTimer) {
    clearTimeout(matchSimTimer);
    matchSimTimer = null;
  }
}

function appendEventRowToFeed(ev) {
  const feedEl = document.getElementById("match-sim-feed");
  if (!feedEl) return;

  const row = document.createElement("div");
  let extraClass = "";
  if (ev.type === "goal_my") extraClass = "event-goal-my";
  else if (ev.type === "goal_opp") extraClass = "event-goal-opp";
  else if (ev.type === "card") extraClass = "event-card";

  row.className = `match-event-row ${extraClass}`;
  row.innerHTML = `
    <span class="match-event-minute">${ev.minute}'</span>
    <span class="match-event-tag">${escapeHtml(ev.tag)}</span>
    <div class="match-event-body">${escapeHtml(ev.text)}</div>
  `;
  feedEl.prepend(row);
}

function updateMatchSimScoreboard(minute, liveMy, liveOpp) {
  setElementText("match-sim-score", `${liveMy} : ${liveOpp}`);
  setElementText("match-sim-clock", `${minute}'`);
  const pct = Math.min(100, Math.max(0, Math.round((minute / 90) * 100)));
  const barEl = document.getElementById("match-sim-progress-bar");
  if (barEl) barEl.style.width = `${pct}%`;
}

function finalizeMatchSimulation() {
  clearMatchSimTimer();
  if (!activeMatchSim || activeMatchSim.settled) return;

  const sim = activeMatchSim;
  sim.settled = true;

  while (sim.nextIndex < sim.events.length) {
    const ev = sim.events[sim.nextIndex];
    sim.liveMy += ev.deltaMy || 0;
    sim.liveOpp += ev.deltaOpp || 0;
    appendEventRowToFeed(ev);
    sim.nextIndex += 1;
  }

  updateMatchSimScoreboard(90, sim.myGoals, sim.oppGoals);
  setElementText("match-sim-events-count", `${sim.events.length} событий`);

  const { outcomeKey, totalReward } = recordMatchResult({
    opponentName: sim.opponentName,
    myGoals: sim.myGoals,
    oppGoals: sim.oppGoals,
    baseReward: sim.baseReward,
    bonusReward: sim.bonusReward,
    modeLabel: sim.modeLabel
  });

  if (typeof sim.onComplete === "function") {
    sim.onComplete(outcomeKey, totalReward, sim.myGoals, sim.oppGoals);
  }

  const outcomeLabel = outcomeKey === "win" ? "Победа" : outcomeKey === "loss" ? "Поражение" : "Ничья";
  const summaryEl = document.getElementById("match-sim-summary");
  if (summaryEl) {
    summaryEl.classList.remove("hidden");
    summaryEl.innerHTML = `
      <span>Итог: <strong>${escapeHtml(outcomeLabel)}</strong> (${sim.myGoals} : ${sim.oppGoals})</span>
      <span class="match-reward-box">Награда: +${totalReward} монет</span>
    `;
  }

  const skipBtn = document.getElementById("match-skip-btn");
  const doneBtn = document.getElementById("match-sim-done-btn");
  if (skipBtn) skipBtn.classList.add("hidden");
  if (doneBtn) doneBtn.classList.remove("hidden");
  activeMatchSim = null;
}

function stepMatchSimulation() {
  clearMatchSimTimer();
  if (!activeMatchSim || activeMatchSim.settled) return;

  const sim = activeMatchSim;
  if (sim.nextIndex >= sim.events.length) {
    finalizeMatchSimulation();
    return;
  }

  const ev = sim.events[sim.nextIndex];
  sim.liveMy += ev.deltaMy || 0;
  sim.liveOpp += ev.deltaOpp || 0;
  updateMatchSimScoreboard(ev.minute, sim.liveMy, sim.liveOpp);
  appendEventRowToFeed(ev);
  sim.nextIndex += 1;
  setElementText("match-sim-events-count", `${sim.nextIndex} / ${sim.events.length} событий`);

  if (sim.nextIndex >= sim.events.length) {
    finalizeMatchSimulation();
    return;
  }

  matchSimTimer = setTimeout(stepMatchSimulation, sim.speed === 2 ? 320 : 680);
}

function startMatchSimulationModal({ title, badge, opponentName, opponentOvr, baseReward, bonusReward = 0, modeLabel = "", simModifiers = null, onComplete = null }) {
  const activeEntries = getActiveSquadPlayers();
  if (activeEntries.length < 11) return;

  clearMatchSimTimer();
  const ovr = calculateSquadOVR(activeEntries);
  const chem = calculateTotalChemistry(activeEntries);
  const myPower = calculateTeamPower(ovr, chem).toFixed(1);
  const { myGoals, oppGoals } = computeScoreline(activeEntries, opponentOvr, simModifiers);
  const events = buildMatchEventsTimeline(activeEntries, opponentName, myGoals, oppGoals);

  activeMatchSim = { title, badge, opponentName, opponentOvr, myGoals, oppGoals, baseReward, bonusReward, modeLabel, events, nextIndex: 0, liveMy: 0, liveOpp: 0, speed: 1, settled: false, onComplete };

  setElementText("match-sim-mode-badge", badge || "МАТЧ");
  setElementText("match-sim-title", title);
  setElementText("match-sim-my-power", `Сила: ${myPower} (OVR ${ovr})`);
  setElementText("match-sim-opp-name", opponentName);
  setElementText("match-sim-opp-power", `OVR ${opponentOvr}`);

  const feedEl = document.getElementById("match-sim-feed");
  if (feedEl) feedEl.innerHTML = "";
  setElementText("match-sim-events-count", `0 / ${events.length} событий`);

  const summaryEl = document.getElementById("match-sim-summary");
  const skipBtn = document.getElementById("match-skip-btn");
  const doneBtn = document.getElementById("match-sim-done-btn");
  const speed1Btn = document.getElementById("match-speed-1x-btn");
  const speed2Btn = document.getElementById("match-speed-2x-btn");

  if (summaryEl) summaryEl.classList.add("hidden");
  if (skipBtn) skipBtn.classList.remove("hidden");
  if (doneBtn) doneBtn.classList.add("hidden");
  if (speed1Btn) speed1Btn.className = "btn-small active-speed";
  if (speed2Btn) speed2Btn.className = "btn-ghost";

  updateMatchSimScoreboard(0, 0, 0);
  const modalEl = document.getElementById("match-sim-modal");
  if (modalEl) modalEl.classList.remove("hidden");

  matchSimTimer = setTimeout(stepMatchSimulation, 420);
}

function openCompletedMatchReview(viewData) {
  clearMatchSimTimer();
  activeMatchSim = null;

  setElementText("match-sim-mode-badge", "ОБЗОР МАТЧА");
  setElementText("match-sim-title", `Мой клуб vs ${viewData.opponentName}`);
  setElementText("match-sim-opp-name", viewData.opponentName);
  updateMatchSimScoreboard(90, viewData.myGoals, viewData.oppGoals);

  const summaryEl = document.getElementById("match-sim-summary");
  if (summaryEl) {
    summaryEl.classList.remove("hidden");
    summaryEl.innerHTML = `
      <span>Итог: <strong>${escapeHtml(viewData.outcomeLabel)}</strong> (${viewData.myGoals} : ${viewData.oppGoals})</span>
      <span class="match-reward-box">Награда: +${viewData.reward} монет</span>
    `;
  }

  const skipBtn = document.getElementById("match-skip-btn");
  const doneBtn = document.getElementById("match-sim-done-btn");
  if (skipBtn) skipBtn.classList.add("hidden");
  if (doneBtn) doneBtn.classList.remove("hidden");

  const modalEl = document.getElementById("match-sim-modal");
  if (modalEl) modalEl.classList.remove("hidden");
}

function closeMatchSimModal() {
  if (activeMatchSim && !activeMatchSim.settled) finalizeMatchSimulation();
  clearMatchSimTimer();
  const modalEl = document.getElementById("match-sim-modal");
  if (modalEl) modalEl.classList.add("hidden");
}

function simulateMatch() {
  if (getActiveSquadPlayers().length < 11) return;
  const opponentKey = document.getElementById("opponent-select")?.value || "amateur";
  const opponent = OPPONENTS[opponentKey] || OPPONENTS.amateur;

  startMatchSimulationModal({
    title: `Матч против ${opponent.name}`,
    badge: "МАТЧ ПО СЛОЖНОСТИ",
    opponentName: opponent.name,
    opponentOvr: opponent.ovr,
    baseReward: opponent.winReward,
    bonusReward: 0,
    modeLabel: "Матч",
    onComplete: () => {
      renderMatchesTab();
      renderHomeTab();
    }
  });
}

function playTournamentRound() {
  if (getActiveSquadPlayers().length < 11 || !evaluateCupConstraints(activeCupId).isValid) return;
  const cup = getCupConfig(activeCupId);
  const t = getActiveCupState(activeCupId);
  if (!t || t.status !== "active") return;
  const roundCfg = cup.rounds[t.currentRoundIndex];
  if (!roundCfg) return;
  const isFinal = t.currentRoundIndex === cup.rounds.length - 1;

  startMatchSimulationModal({
    title: `${cup.name} • ${roundCfg.stage} vs ${roundCfg.opponentName}`,
    badge: `${cup.badge} • Р${roundCfg.round}/${cup.rounds.length}`,
    opponentName: roundCfg.opponentName,
    opponentOvr: roundCfg.ovr,
    baseReward: roundCfg.matchReward,
    modeLabel: `${cup.name} Р${roundCfg.round}`,
    simModifiers: cup.simModifiers,
    onComplete: (outcomeKey, totalReward, myGoals, oppGoals) => {
      let roundTotal = totalReward;
      if (outcomeKey === "win") {
        if (isFinal) {
          state.coins += cup.championBonus;
          roundTotal += cup.championBonus;
          t.status = "champion";
          t.winsCount = (t.winsCount || 0) + 1;
        }
        t.results.push({ round: roundCfg.round, outcome: "win", myGoals, oppGoals, reward: roundTotal });
        t.currentRoundIndex += 1;
      } else {
        t.results.push({ round: roundCfg.round, outcome: outcomeKey, myGoals, oppGoals, reward: roundTotal });
        t.status = "eliminated";
      }
      saveState();
      updateHeaderUI();
      renderMatchesTab();
      renderHomeTab();
    }
  });
}

function restartTournament() {
  const prevWins = getActiveCupState(activeCupId).winsCount || 0;
  state.cups[activeCupId] = { ...createFreshCupState(), winsCount: prevWins };
  saveState();
  renderMatchesTab();
  renderHomeTab();
}

function openSlotPicker(slotId) {
  const slot = getFormationSlots().find((s) => s.id === slotId);
  if (!slot) return;

  activeSlotId = slotId;
  const modal = document.getElementById("player-picker-modal");
  const titleEl = document.getElementById("picker-title");
  const subtitleEl = document.getElementById("picker-subtitle");
  const removeBtn = document.getElementById("remove-from-slot-btn");
  const listEl = document.getElementById("picker-list");

  titleEl.textContent = `Позиция: ${slot.label} (${state.formation})`;
  subtitleEl.textContent = `Игроков в клубе: ${state.clubIds.length}`;
  removeBtn.classList.toggle("hidden", !state.squad[slotId]);

  listEl.innerHTML = "";
  const assignedMap = new Map();
  Object.entries(state.squad).forEach(([sId, pId]) => { if (pId) assignedMap.set(pId, sId); });

  const clubPlayers = DB_LIST
    .filter((p) => state.clubIds.includes(p.id))
    .sort((a, b) => {
      const aMatch = isPositionMatch(a.position, slot.label) ? 1 : 0;
      const bMatch = isPositionMatch(b.position, slot.label) ? 1 : 0;
      if (bMatch !== aMatch) return bMatch - aMatch;
      return b.rating - a.rating;
    });

  if (clubPlayers.length === 0) {
    listEl.innerHTML = `<div class="empty-state">В клубе пока нет игроков. Откройте паки, чтобы пополнить состав.</div>`;
  } else {
    clubPlayers.forEach((player) => {
      const item = document.createElement("button");
      item.type = "button";
      item.className = "picker-item";

      const existingSlotId = assignedMap.get(player.id);
      const existingSlot = existingSlotId ? getFormationSlots().find((s) => s.id === existingSlotId) : null;
      const posFit = isPositionMatch(player.position, slot.label);

      let statusTag = posFit ? "Родная позиция" : "Неродная позиция";
      let tagClass = "picker-tag";
      if (existingSlot) {
        statusTag = existingSlot.id === slotId ? "В этом слоте" : `В слоте ${existingSlot.label}`;
        tagClass = "picker-tag in-squad";
      }

      const thumbUrl = getCustomCardImageUrl(player);
      const rarityName = RARITY_LABELS[player.rarity] || player.rarity;
      item.innerHTML = `
        <div class="picker-player-main">
          <img class="picker-card-thumb" src="${escapeAttr(thumbUrl)}" alt="" loading="lazy" decoding="async">
          <span class="picker-ovr">${player.rating}</span>
          <div>
            <div class="picker-name">${escapeHtml(player.name)}</div>
            <div class="picker-meta">${escapeHtml(player.position)} • ${escapeHtml(player.club)} • ${escapeHtml(rarityName)}</div>
          </div>
        </div>
        <span class="${tagClass}">${escapeHtml(statusTag)}</span>
      `;
      item.addEventListener("click", () => assignPlayerToSlot(slotId, player.id));
      listEl.appendChild(item);
    });
  }
  modal.classList.remove("hidden");
}

function closeSlotPicker() {
  activeSlotId = null;
  const modal = document.getElementById("player-picker-modal");
  if (modal) modal.classList.add("hidden");
}

function assignPlayerToSlot(slotId, playerId) {
  Object.keys(state.squad).forEach((key) => {
    if (state.squad[key] === playerId) state.squad[key] = null;
  });
  state.squad[slotId] = playerId;
  saveState();
  closeSlotPicker();
  renderSquad();
  renderMatchesTab();
}

function clearActiveSlot() {
  if (!activeSlotId) return;
  state.squad[activeSlotId] = null;
  saveState();
  closeSlotPicker();
  renderSquad();
  renderMatchesTab();
}

function autoBuildSquad() {
  const newSquad = createEmptySquad(state.formation);
  const usedIds = new Set();
  const availablePlayers = DB_LIST.filter((p) => state.clubIds.includes(p.id)).sort((a, b) => b.rating - a.rating);
  const slots = getFormationSlots(state.formation);

  slots.forEach((slot) => {
    const exact = availablePlayers.find((p) => !usedIds.has(p.id) && p.position === slot.label);
    if (exact) { newSquad[slot.id] = exact.id; usedIds.add(exact.id); }
  });
  slots.forEach((slot) => {
    if (newSquad[slot.id]) return;
    const compatible = availablePlayers.find((p) => !usedIds.has(p.id) && isPositionMatch(p.position, slot.label));
    if (compatible) { newSquad[slot.id] = compatible.id; usedIds.add(compatible.id); }
  });
  slots.forEach((slot) => {
    if (newSquad[slot.id]) return;
    const fallback = availablePlayers.find((p) => !usedIds.has(p.id));
    if (fallback) { newSquad[slot.id] = fallback.id; usedIds.add(fallback.id); }
  });

  state.squad = newSquad;
  saveState();
  renderSquad();
  renderMatchesTab();
}

function clearSquad() {
  state.squad = createEmptySquad(state.formation);
  saveState();
  renderSquad();
  renderMatchesTab();
}

function switchTab(tabName) {
  activeTab = tabName;
  document.querySelectorAll(".tab-panel").forEach((panel) => {
    panel.classList.toggle("active", panel.id === `tab-${tabName}`);
  });

  if (tabName === "home") renderHomeTab();
  else if (tabName === "club") setClubSubview(clubSubview);
  else if (tabName === "matches") renderMatchesTab();
  else if (tabName === "stats") renderStatsTab();
}

function resetAllState() {
  clearMatchSimTimer();
  activeMatchSim = null;
  lastCompletedMatchView = null;
  localStorage.removeItem("fut_pack_state");
  state = {
    coins: STARTING_COINS,
    clubIds: [],
    formation: DEFAULT_FORMATION_KEY,
    squad: createEmptySquad(DEFAULT_FORMATION_KEY),
    matchStats: createEmptyMatchStats(),
    matchHistory: [],
    tournament: createFreshTournament(),
    cups: normalizeCupsState(null, null)
  };
  matchNavState.view = "hub";
  matchNavState.inspectedCupId = null;
  matchNavState.enrolledCups = {};
  lastRevealSession = null;
  clubPage = 1;
  markClubDirty();

  closeRevealModal();
  closeSlotPicker();
  document.getElementById("match-sim-modal")?.classList.add("hidden");
  const matchResultEl = document.getElementById("match-result");
  if (matchResultEl) {
    matchResultEl.classList.add("hidden");
    matchResultEl.innerHTML = "";
  }

  saveState();
  updateHeaderUI();
  renderSquad();
  renderMatchesTab();
  renderStatsTab();
  setClubSubview("hub");
  renderHomeTab();
}

function updateHeaderUI() {
  setElementText("coins-display", state.coins);

  document.querySelectorAll(".open-pack-btn").forEach((btn) => {
    const cost = PACK_CONFIG[btn.dataset.pack]?.cost ?? 0;
    btn.disabled = state.coins < cost;
  });

  document.querySelectorAll(".craft-btn").forEach((btn) => {
    const cost = CRAFT_CONFIG[btn.dataset.craft]?.cost ?? 0;
    btn.disabled = state.coins < cost;
  });

  const buyAgainBtn = document.getElementById("modal-buy-again-btn");
  if (buyAgainBtn && lastRevealSession && typeof lastRevealSession.cost === "number") {
    buyAgainBtn.disabled = state.coins < lastRevealSession.cost;
  }

  renderHomeTab();
}

document.querySelectorAll("[data-go-home]").forEach((btn) => btn.addEventListener("click", () => switchTab("home")));
document.getElementById("logo-home-btn")?.addEventListener("click", () => switchTab("home"));
document.getElementById("home-cta-packs")?.addEventListener("click", () => switchTab("packs"));
document.getElementById("home-cta-club")?.addEventListener("click", () => { clubSubview = "hub"; switchTab("club"); });
document.getElementById("home-cta-matches")?.addEventListener("click", () => { matchNavState.view = "hub"; switchTab("matches"); });
document.getElementById("home-cta-stats")?.addEventListener("click", () => switchTab("stats"));

document.getElementById("open-squad-subview-btn")?.addEventListener("click", () => setClubSubview("squad"));
document.getElementById("open-cards-subview-btn")?.addEventListener("click", () => setClubSubview("cards"));
document.getElementById("back-from-squad-btn")?.addEventListener("click", () => setClubSubview("hub"));
document.getElementById("back-from-cards-btn")?.addEventListener("click", () => setClubSubview("hub"));
document.getElementById("go-to-squad-from-matches-btn")?.addEventListener("click", () => { switchTab("club"); setClubSubview("squad"); });

document.getElementById("add-coins-btn")?.addEventListener("click", () => { state.coins += TEST_COINS_BONUS; saveState(); updateHeaderUI(); });
document.getElementById("reset-state-btn")?.addEventListener("click", resetAllState);

document.querySelectorAll(".open-pack-btn").forEach((btn) => btn.addEventListener("click", () => openPack(btn.dataset.pack)));
document.querySelectorAll(".craft-btn").forEach((btn) => btn.addEventListener("click", () => craftGuaranteedRarity(btn.dataset.craft)));

document.getElementById("filter-position")?.addEventListener("change", (e) => { filters.position = e.target.value; clubPage = 1; renderClub(true); });
document.getElementById("filter-rarity")?.addEventListener("change", (e) => { filters.rarity = e.target.value; clubPage = 1; renderClub(true); });
document.getElementById("formation-select")?.addEventListener("change", (e) => changeFormation(e.target.value));

document.getElementById("auto-build-btn")?.addEventListener("click", autoBuildSquad);
document.getElementById("clear-squad-btn")?.addEventListener("click", clearSquad);
document.getElementById("opponent-select")?.addEventListener("change", () => renderMatchesTab());
document.getElementById("play-match-btn")?.addEventListener("click", simulateMatch);
document.getElementById("play-tournament-match-btn")?.addEventListener("click", playTournamentRound);
document.getElementById("restart-tournament-btn")?.addEventListener("click", restartTournament);
document.getElementById("cup-autobuild-btn")?.addEventListener("click", () => autoBuildSquadForCup(activeCupId));

document.getElementById("close-match-sim-btn")?.addEventListener("click", closeMatchSimModal);
document.getElementById("match-sim-backdrop")?.addEventListener("click", closeMatchSimModal);
document.getElementById("match-sim-done-btn")?.addEventListener("click", closeMatchSimModal);
document.getElementById("match-skip-btn")?.addEventListener("click", finalizeMatchSimulation);

document.getElementById("match-speed-1x-btn")?.addEventListener("click", () => {
  if (activeMatchSim) activeMatchSim.speed = 1;
  document.getElementById("match-speed-1x-btn").className = "btn-small active-speed";
  document.getElementById("match-speed-2x-btn").className = "btn-ghost";
});
document.getElementById("match-speed-2x-btn")?.addEventListener("click", () => {
  if (activeMatchSim) activeMatchSim.speed = 2;
  document.getElementById("match-speed-2x-btn").className = "btn-small active-speed";
  document.getElementById("match-speed-1x-btn").className = "btn-ghost";
});

document.getElementById("close-picker-btn")?.addEventListener("click", closeSlotPicker);
document.getElementById("picker-backdrop")?.addEventListener("click", closeSlotPicker);
document.getElementById("remove-from-slot-btn")?.addEventListener("click", clearActiveSlot);

document.getElementById("close-reveal-modal-btn")?.addEventListener("click", closeRevealModal);
document.getElementById("reveal-modal-backdrop")?.addEventListener("click", closeRevealModal);
document.getElementById("modal-done-btn")?.addEventListener("click", closeRevealModal);
document.getElementById("modal-reveal-all-btn")?.addEventListener("click", revealAllModalCards);
document.getElementById("modal-buy-again-btn")?.addEventListener("click", () => {
  if (!lastRevealSession || typeof lastRevealSession.retryAction !== "function") return;
  if (typeof lastRevealSession.cost === "number" && state.coins < lastRevealSession.cost) return;
  closeRevealModal();
  lastRevealSession.retryAction();
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    const pickerModal = document.getElementById("player-picker-modal");
    const revealModal = document.getElementById("pack-reveal-modal");
    const matchSimModal = document.getElementById("match-sim-modal");

    if (pickerModal && !pickerModal.classList.contains("hidden")) closeSlotPicker();
    else if (matchSimModal && !matchSimModal.classList.contains("hidden")) closeMatchSimModal();
    else if (revealModal && !revealModal.classList.contains("hidden")) closeRevealModal();
  }
});

bindMatchSubNavigation();
renderPackArtworks();
updateHeaderUI();
renderSquad();
renderMatchesTab();
renderStatsTab();
setClubSubview("hub");
switchTab("home");