const STARTING_COINS = 1500;
const STARTING_GEMS = 0;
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

const HOME_MENU_ARTWORKS = {
  club: `
    <svg viewBox="0 0 160 104" fill="none" xmlns="http://www.w3.org/2000/svg">
      <polygon points="22,88 46,24 114,24 138,88" fill="rgba(163,230,53,0.08)" stroke="#a3e635" stroke-opacity="0.65" stroke-width="1.8"/>
      <line x1="34" y1="56" x2="126" y2="56" stroke="#a3e635" stroke-opacity="0.45" stroke-width="1.4"/>
      <ellipse cx="80" cy="56" rx="18" ry="8" stroke="#a3e635" stroke-opacity="0.45" stroke-width="1.4"/>
      <g fill="#1b222c" stroke="#d9f99d" stroke-width="1.4">
        <polygon points="80,14 90,20 90,32 80,38 70,32 70,20"/>
        <polygon points="48,26 58,32 58,44 48,50 38,44 38,32"/>
        <polygon points="112,26 122,32 122,44 112,50 102,44 102,32"/>
        <polygon points="62,48 72,54 72,66 62,72 52,66 52,54"/>
        <polygon points="98,48 108,54 108,66 98,72 88,66 88,54"/>
        <polygon points="80,68 90,74 90,86 80,92 70,86 70,74"/>
      </g>
      <g fill="#bef264">
        <circle cx="80" cy="41" r="3"/>
        <circle cx="48" cy="53" r="3"/>
        <circle cx="112" cy="53" r="3"/>
        <circle cx="62" cy="75" r="3"/>
        <circle cx="98" cy="75" r="3"/>
        <circle cx="80" cy="95" r="3"/>
      </g>
    </svg>
  `,
  matches: `
    <svg viewBox="0 0 160 104" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="14" y="34" width="112" height="58" rx="6" fill="rgba(74,222,128,0.12)" stroke="#a3e635" stroke-opacity="0.7" stroke-width="1.8"/>
      <line x1="70" y1="34" x2="70" y2="92" stroke="#a3e635" stroke-opacity="0.55" stroke-width="1.4"/>
      <circle cx="70" cy="63" r="14" stroke="#a3e635" stroke-opacity="0.55" stroke-width="1.4"/>
      <path d="M36 52C52 44 66 48 82 62" stroke="#bef264" stroke-width="1.8" stroke-dasharray="4 3"/>
      <path d="M112 24H142V40C142 49 135 55 127 56V66H136V72H118V66H127V56C119 55 112 49 112 40V24Z" fill="url(#cupGold)" stroke="#fef08a" stroke-width="1.6"/>
      <defs>
        <linearGradient id="cupGold" x1="112" y1="24" x2="142" y2="72" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#fef08a"/>
          <stop offset="55%" stop-color="#eab308"/>
          <stop offset="100%" stop-color="#854d0e"/>
        </linearGradient>
      </defs>
    </svg>
  `,
  stats: `
    <svg viewBox="0 0 160 104" fill="none" xmlns="http://www.w3.org/2000/svg">
      <polyline points="14,76 42,50 68,64 102,28 134,42" stroke="#bef264" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
      <rect x="20" y="72" width="14" height="20" rx="2" fill="#f5c542" fill-opacity="0.75"/>
      <rect x="42" y="62" width="14" height="30" rx="2" fill="#a3e635" fill-opacity="0.8"/>
      <rect x="64" y="52" width="14" height="40" rx="2" fill="#f5c542" fill-opacity="0.85"/>
      <rect x="86" y="42" width="14" height="50" rx="2" fill="#a3e635" fill-opacity="0.9"/>
      <rect x="108" y="30" width="14" height="62" rx="2" fill="#bef264"/>
      <rect x="128" y="54" width="16" height="38" rx="2" fill="#eab308"/>
    </svg>
  `,
  packs: `
    <svg viewBox="0 0 160 104" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="26" y="26" width="44" height="64" rx="5" transform="rotate(-12 26 26)" fill="#182028" stroke="#f5c542" stroke-width="2"/>
      <rect x="92" y="24" width="44" height="64" rx="5" transform="rotate(12 92 24)" fill="#1c241d" stroke="#a3e635" stroke-width="2"/>
      <rect x="58" y="16" width="48" height="72" rx="6" fill="#12171e" stroke="#bef264" stroke-width="2.4"/>
      <polygon points="82,31 94,37 94,53 82,61 70,53 70,37" fill="#f5c542" fill-opacity="0.35" stroke="#fef08a" stroke-width="1.8"/>
    </svg>
  `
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

function renderHomeMenuArtworks() {
  document.querySelectorAll("[data-home-art]").forEach((el) => {
    const key = el.dataset.homeArt;
    if (HOME_MENU_ARTWORKS[key]) {
      el.innerHTML = HOME_MENU_ARTWORKS[key];
    }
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
        gems: typeof parsed.gems === "number" ? parsed.gems : STARTING_GEMS,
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
    gems: STARTING_GEMS,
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

  setElementText("home-hud-coins", state.coins);
  setElementText("home-hud-gems", state.gems ?? 0);
  setElementText("home-kpi-coins", state.coins);
  setElementText("home-kpi-ovr", ovr);
  setElementText("home-kpi-chem", `${chem} / 33`);
  setElementText("home-kpi-collection", `${collectionPct}%`);
  setElementText("home-kpi-winrate", `${matchSummary.winRate}%`);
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

function buildClubPaginationRange(currentPage, totalPages) {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, i) => i + 1);
  }
  const pages = [1];
  const windowStart = Math.max(2, currentPage - 1);
  const windowEnd = Math.min(totalPages - 1, currentPage + 1);

  if (windowStart > 2) pages.push("...");
  for (let p = windowStart; p <= windowEnd; p++) pages.push(p);
  if (windowEnd < totalPages - 1) pages.push("...");
  pages.push(totalPages);
  return pages;
}

function renderClubPagination(totalItems, totalPages) {
  const nav = document.createElement("nav");
  nav.className = "club-pagination";
  nav.setAttribute("aria-label", "Навигация по страницам коллекции");

  const startItem = (clubPage - 1) * CLUB_CARDS_PER_PAGE + 1;
  const endItem = Math.min(totalItems, clubPage * CLUB_CARDS_PER_PAGE);

  const info = document.createElement("div");
  info.className = "club-pagination-info";
  info.textContent = `Показано ${startItem}–${endItem} из ${totalItems} • Стр. ${clubPage} из ${totalPages}`;

  const controls = document.createElement("div");
  controls.className = "club-pagination-controls";

  const prevBtn = document.createElement("button");
  prevBtn.type = "button";
  prevBtn.className = "btn-ghost club-page-btn club-page-nav-btn";
  prevBtn.textContent = "← Назад";
  prevBtn.disabled = clubPage <= 1;
  prevBtn.addEventListener("click", () => goToClubPage(clubPage - 1));

  const pagesWrap = document.createElement("div");
  pagesWrap.className = "club-pagination-pages";

  buildClubPaginationRange(clubPage, totalPages).forEach((item) => {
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
    pageBtn.setAttribute("aria-label", `Страница ${item}`);
    if (item === clubPage) pageBtn.setAttribute("aria-current", "page");
    pageBtn.addEventListener("click", () => goToClubPage(item));
    pagesWrap.appendChild(pageBtn);
  });

  const nextBtn = document.createElement("button");
  nextBtn.type = "button";
  nextBtn.className = "btn-ghost club-page-btn club-page-nav-btn";
  nextBtn.textContent = "Вперёд →";
  nextBtn.disabled = clubPage >= totalPages;
  nextBtn.addEventListener("click", () => goToClubPage(clubPage + 1));

  controls.append(prevBtn, pagesWrap, nextBtn);
  nav.append(info, controls);
  return nav;
}

function goToClubPage(targetPage) {
  clubPage = Math.max(1, targetPage);
  renderClub(false);
  document.getElementById("club-cards-view")?.scrollIntoView({ behavior: "smooth", block: "start" });
}

function renderClub(resetPage = false) {
  if (resetPage) clubPage = 1;
  clubDirty = false;

  const container = document.getElementById("club-cards-container");
  const summary = document.getElementById("club-summary");
  if (!container || !summary) return;

  const counts = new Map();
  state.clubIds.forEach((id) => counts.set(id, (counts.get(id) || 0) + 1));

  const uniquePlayers = Array.from(counts.keys())
    .map((id) => getPlayerById(id))
    .filter(Boolean)
    .sort((a, b) => b.rating - a.rating || a.name.localeCompare(b.name, "ru"));

  const filtered = uniquePlayers.filter((p) => {
    const posOk = matchesPositionFilter(p.position, filters.position);
    const rarityOk = filters.rarity === "all" || p.rarity === filters.rarity;
    return posOk && rarityOk;
  });

  summary.textContent = `Уникальных игроков: ${uniquePlayers.length} (всего карт в клубе: ${state.clubIds.length}) • Показано: ${filtered.length}`;
  container.innerHTML = "";

  if (filtered.length === 0) {
    container.innerHTML = `<div class="empty-state">${
      uniquePlayers.length === 0
        ? "Клуб пока пуст. Перейдите в «Паки» и откройте свой первый набор!"
        : "По выбранным фильтрам карточек не найдено."
    }</div>`;
    return;
  }

  const totalPages = Math.max(1, Math.ceil(filtered.length / CLUB_CARDS_PER_PAGE));
  if (clubPage > totalPages) clubPage = totalPages;

  const startIdx = (clubPage - 1) * CLUB_CARDS_PER_PAGE;
  const pagePlayers = filtered.slice(startIdx, startIdx + CLUB_CARDS_PER_PAGE);
  const fragment = document.createDocumentFragment();

  pagePlayers.forEach((player) => {
    const wrapper = document.createElement("div");
    wrapper.className = "club-card-wrapper";
    wrapper.appendChild(createPlayerCardElement(player, { isDuplicate: counts.get(player.id) > 1 }));

    const sellBtn = document.createElement("button");
    sellBtn.className = "quick-sell-btn";
    sellBtn.type = "button";
    sellBtn.textContent = `Продать за ${getQuickSellPrice(player)}`;
    sellBtn.addEventListener("click", () => quickSellPlayer(player.id));

    wrapper.appendChild(sellBtn);
    fragment.appendChild(wrapper);
  });

  container.appendChild(fragment);
  if (totalPages > 1) container.appendChild(renderClubPagination(filtered.length, totalPages));
}

function getChemColor(chem) {
  if (chem === 3) return "#3fb950";
  if (chem === 2) return "#f5c542";
  if (chem === 1) return "#d29922";
  return "#8b949e";
}

function renderSquad() {
  const slotsContainer = document.getElementById("pitch-slots");
  if (!slotsContainer) return;

  const formationCfg = getFormationConfig(state.formation);
  const slots = formationCfg.slots;
  const formationSelect = document.getElementById("formation-select");
  if (formationSelect && formationSelect.value !== formationCfg.key) formationSelect.value = formationCfg.key;
  setElementText("squad-formation-title", formationCfg.title);

  const activeEntries = getActiveSquadPlayers();
  const teammates = activeEntries.map((entry) => entry.player);
  const ovr = calculateSquadOVR(activeEntries);
  const chem = calculateTotalChemistry(activeEntries);

  setElementText("squad-rating", ovr);
  setElementText("squad-chem", `${chem} / 33`);
  setElementText("squad-count", `${activeEntries.length} / 11`);

  slotsContainer.innerHTML = "";
  const rowOrder = ["fwd", "mid", "def_mid", "def", "gk"];
  const grouped = new Map();
  rowOrder.forEach((r) => grouped.set(r, []));
  slots.forEach((slot) => grouped.get(slot.row).push(slot));

  rowOrder.forEach((rowKey) => {
    const rowSlots = grouped.get(rowKey);
    if (!rowSlots || rowSlots.length === 0) return;

    const rowEl = document.createElement("div");
    rowEl.className = `pitch-row pitch-row-${rowKey} pitch-row-count-${rowSlots.length}`;

    rowSlots.forEach((slot) => {
      const player = getPlayerById(state.squad[slot.id]);
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `slot-card${player ? " filled" : ""}`;
      btn.addEventListener("click", () => openPlayerPicker(slot.id));

      if (player) {
        const playerChem = calculatePlayerChemistry(player, slot.label, teammates);
        const chemColor = getChemColor(playerChem);
        btn.appendChild(createPlayerCardElement(player));

        const overlay = document.createElement("div");
        overlay.className = "slot-card-overlay";
        overlay.innerHTML = `
          <span class="slot-pos-tag">${escapeHtml(slot.label)}</span>
          <span class="slot-chem-pill" style="color:${chemColor}">★${playerChem}</span>
        `;
        btn.appendChild(overlay);
      } else {
        btn.innerHTML = `
          <span class="slot-pos-tag">${escapeHtml(slot.label)}</span>
          <span class="slot-empty-label">+ Выбрать</span>
        `;
      }
      rowEl.appendChild(btn);
    });
    slotsContainer.appendChild(rowEl);
  });

  updateClubHubSummary();
}

function handleFormationChange(newFormationKey) {
  const nextCfg = getFormationConfig(newFormationKey);
  if (state.formation === nextCfg.key) return;

  const previousEntries = getActiveSquadPlayers();
  state.formation = nextCfg.key;
  const nextSquad = createEmptySquad(nextCfg.key);
  const usedIds = new Set();

  previousEntries.forEach(({ slot, player }) => {
    const exactFree = nextCfg.slots.find((s) => s.label === slot.label && !nextSquad[s.id] && !usedIds.has(player.id));
    if (exactFree) {
      nextSquad[exactFree.id] = player.id;
      usedIds.add(player.id);
    }
  });

  previousEntries.forEach(({ player }) => {
    if (usedIds.has(player.id)) return;
    const compatFree = nextCfg.slots.find((s) => !nextSquad[s.id] && isPositionMatch(player.position, s.label));
    if (compatFree) {
      nextSquad[compatFree.id] = player.id;
      usedIds.add(player.id);
    }
  });

  state.squad = nextSquad;
  saveState();
  renderSquad();
  renderMatchesTab();
}

function autoBuildSquad() {
  const ownedUnique = Array.from(new Set(state.clubIds)).map(getPlayerById).filter(Boolean);
  const slots = getFormationSlots(state.formation);
  const usedIds = new Set();
  const nextSquad = createEmptySquad(state.formation);

  const exactSorted = [...ownedUnique].sort((a, b) => b.rating - a.rating);
  slots.forEach((slot) => {
    const candidate = exactSorted.find((p) => !usedIds.has(p.id) && p.position === slot.label);
    if (candidate) {
      nextSquad[slot.id] = candidate.id;
      usedIds.add(candidate.id);
    }
  });

  slots.forEach((slot) => {
    if (nextSquad[slot.id]) return;
    const candidate = exactSorted.find((p) => !usedIds.has(p.id) && isPositionMatch(p.position, slot.label));
    if (candidate) {
      nextSquad[slot.id] = candidate.id;
      usedIds.add(candidate.id);
    }
  });

  slots.forEach((slot) => {
    if (nextSquad[slot.id]) return;
    const candidate = exactSorted.find((p) => !usedIds.has(p.id));
    if (candidate) {
      nextSquad[slot.id] = candidate.id;
      usedIds.add(candidate.id);
    }
  });

  state.squad = nextSquad;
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

function openPlayerPicker(slotId) {
  const slot = getFormationSlots().find((s) => s.id === slotId);
  if (!slot) return;

  activeSlotId = slotId;
  const modal = document.getElementById("player-picker-modal");
  const title = document.getElementById("picker-title");
  const subtitle = document.getElementById("picker-subtitle");
  const list = document.getElementById("picker-list");
  const removeBtn = document.getElementById("remove-from-slot-btn");

  title.textContent = `Выбор игрока на позицию ${slot.label}`;
  subtitle.textContent = "Сначала показаны игроки, подходящие под слот";
  removeBtn.classList.toggle("hidden", !state.squad[slotId]);

  const slotAssignments = new Map();
  getFormationSlots().forEach((s) => {
    if (state.squad[s.id]) slotAssignments.set(state.squad[s.id], s.label);
  });

  const uniquePlayers = Array.from(new Set(state.clubIds)).map(getPlayerById).filter(Boolean);
  uniquePlayers.sort((a, b) => {
    const aExact = a.position === slot.label ? 1 : 0;
    const bExact = b.position === slot.label ? 1 : 0;
    if (aExact !== bExact) return bExact - aExact;

    const aMatch = isPositionMatch(a.position, slot.label) ? 1 : 0;
    const bMatch = isPositionMatch(b.position, slot.label) ? 1 : 0;
    if (aMatch !== bMatch) return bMatch - aMatch;
    return b.rating - a.rating;
  });

  list.innerHTML = "";
  if (uniquePlayers.length === 0) {
    list.innerHTML = `<div class="empty-state">В клубе пока нет игроков. Откройте пак во вкладке «Паки».</div>`;
  } else {
    uniquePlayers.forEach((player) => {
      const assignedPos = slotAssignments.get(player.id);
      const isCurrentSlot = state.squad[slotId] === player.id;
      const posFitText = player.position === slot.label
        ? "Родная позиция"
        : isPositionMatch(player.position, slot.label)
          ? "Совместимая"
          : "Неродная";

      const item = document.createElement("button");
      item.type = "button";
      item.className = "picker-item";
      item.innerHTML = `
        <div class="picker-player-main">
          <img class="picker-card-thumb" src="${escapeAttr(getCustomCardImageUrl(player))}" alt="" loading="lazy" decoding="async" onerror="this.style.display='none'">
          <div class="picker-ovr">${escapeHtml(player.rating)}</div>
          <div>
            <div class="picker-name">${escapeHtml(player.name)}</div>
            <div class="picker-meta">${escapeHtml(player.position)} • ${escapeHtml(player.club)} • ${posFitText}</div>
          </div>
        </div>
        <div class="picker-tag ${assignedPos ? "in-squad" : ""}">
          ${isCurrentSlot ? "На этом слоте" : assignedPos ? `В составе (${assignedPos})` : "В клубе"}
        </div>
      `;
      item.addEventListener("click", () => assignPlayerToSlot(player.id));
      list.appendChild(item);
    });
  }
  modal.classList.remove("hidden");
}

function closePlayerPicker() {
  activeSlotId = null;
  document.getElementById("player-picker-modal").classList.add("hidden");
}

function assignPlayerToSlot(playerId) {
  if (!activeSlotId) return;
  getFormationSlots().forEach((s) => {
    if (state.squad[s.id] === playerId) state.squad[s.id] = null;
  });
  state.squad[activeSlotId] = playerId;
  saveState();
  closePlayerPicker();
  renderSquad();
  renderMatchesTab();
}

function removePlayerFromActiveSlot() {
  if (!activeSlotId) return;
  state.squad[activeSlotId] = null;
  saveState();
  closePlayerPicker();
  renderSquad();
  renderMatchesTab();
}

function pickWeightedScorer(players, fallbackLabel) {
  if (!players.length) return fallbackLabel;
  const weights = players.map((p) => {
    if (p.position === "ST") return 5.0;
    if (p.position === "LW" || p.position === "RW") return 3.6;
    if (p.position === "CAM") return 3.0;
    if (p.position === "CM") return 1.8;
    if (p.position === "CDM") return 1.0;
    if (p.position === "LB" || p.position === "RB" || p.position === "CB") return 0.55;
    return 0.1;
  });
  const total = weights.reduce((a, b) => a + b, 0);
  let r = Math.random() * total;
  for (let i = 0; i < players.length; i++) {
    if (r < weights[i]) return players[i].name;
    r -= weights[i];
  }
  return players[0].name;
}

function generateMatchSimulationScript(myPower, opponent, players, cupModifiers = null) {
  const diff = myPower - opponent.ovr;
  const chemWeight = cupModifiers?.chemistryWeight ?? 1.0;
  const lateClutchBonus = cupModifiers?.lateClutchBonus ?? 0;
  const pressingBonus = cupModifiers?.pressingBonus ?? 0;

  const adjustedDiff = diff + (chemWeight - 1) * 4 + pressingBonus * 0.6;
  const myLambda = Math.max(0.55, Math.min(3.8, 1.55 + adjustedDiff * 0.055));
  const oppLambda = Math.max(0.45, Math.min(3.4, 1.45 - adjustedDiff * 0.048));

  const events = [];
  let myGoals = 0;
  let oppGoals = 0;
  const myScorers = [];

  const goalMinutes = [7, 14, 22, 29, 36, 43, 51, 58, 66, 73, 81, 88].filter(() => Math.random() < 0.42);
  goalMinutes.forEach((minute) => {
    const isLate = minute >= 75;
    const myShare = Math.max(0.18, Math.min(0.84, (myLambda / (myLambda + oppLambda)) + (isLate ? lateClutchBonus : 0)));
    if (Math.random() < myShare) {
      myGoals++;
      const scorer = pickWeightedScorer(players, "Игрок основы");
      myScorers.push(`${scorer} ${minute}'`);
      events.push({
        minute,
        type: "goal_my",
        tag: "ГОЛ",
        text: `Гол! ${scorer} точно завершает атаку вашего клуба.`,
        myGoals,
        oppGoals
      });
    } else {
      oppGoals++;
      events.push({
        minute,
        type: "goal_opp",
        tag: "ГОЛ СОПЕРНИКА",
        text: `${opponent.name} реализует момент и сравнивает/увеличивает счёт.`,
        myGoals,
        oppGoals
      });
    }
  });

  [19, 41, 63, 77, 86].forEach((minute) => {
    if (Math.random() < 0.24) {
      const target = Math.random() < 0.55 ? players[Math.floor(Math.random() * players.length)]?.name || "Игрок" : `${opponent.name}`;
      events.push({
        minute,
        type: "card",
        tag: "ЖК",
        text: `Жёлтая карточка: ${target} получает предупреждение за жёсткий стык.`,
        myGoals,
        oppGoals
      });
    }
  });

  [12, 33, 54, 70, 84].forEach((minute) => {
    if (Math.random() < 0.35) {
      events.push({
        minute,
        type: "chance",
        tag: "МОМЕНТ",
        text: Math.random() < 0.55
          ? "Острый проход по флангу — вратарь соперника спасает ворота!"
          : "Контратака соперника прерывается надёжным отбором в штрафной.",
        myGoals,
        oppGoals
      });
    }
  });

  events.sort((a, b) => a.minute - b.minute);
  let runningMy = 0;
  let runningOpp = 0;
  events.forEach((ev) => {
    if (ev.type === "goal_my") runningMy++;
    if (ev.type === "goal_opp") runningOpp++;
    ev.myGoals = runningMy;
    ev.oppGoals = runningOpp;
  });

  const outcome = myGoals > oppGoals ? "win" : myGoals < oppGoals ? "loss" : "draw";
  return { myGoals, oppGoals, outcome, myScorers, events };
}

function appendMatchEventRow(ev) {
  const feed = document.getElementById("match-sim-feed");
  if (!feed) return;
  const row = document.createElement("div");
  const cls = ev.type === "goal_my"
    ? "event-goal-my"
    : ev.type === "goal_opp"
      ? "event-goal-opp"
      : ev.type === "card"
        ? "event-card"
        : "";
  row.className = `match-event-row ${cls}`;
  row.innerHTML = `
    <span class="match-event-minute">${ev.minute}'</span>
    <span class="match-event-tag">${escapeHtml(ev.tag)}</span>
    <div class="match-event-body">${escapeHtml(ev.text)} <strong>(${ev.myGoals}:${ev.oppGoals})</strong></div>
  `;
  feed.appendChild(row);
  feed.scrollTop = feed.scrollHeight;
  setElementText("match-sim-events-count", `${feed.children.length} событий`);
}

function stopMatchSimulationTimer() {
  if (matchSimTimer) {
    clearInterval(matchSimTimer);
    matchSimTimer = null;
  }
}

function applyMatchOutcomeToState(sim, context) {
  const { opponent, isTournament, cupId, roundInfo } = context;
  const stats = normalizeMatchStats(state.matchStats, state.matchHistory);
  if (sim.outcome === "win") stats.wins++;
  else if (sim.outcome === "draw") stats.draws++;
  else stats.losses++;
  stats.goalsFor += sim.myGoals;
  stats.goalsAgainst += sim.oppGoals;
  state.matchStats = stats;

  let reward = 0;
  let bonusReward = 0;
  let tournamentMessage = "";

  if (isTournament) {
    const cup = getCupConfig(cupId);
    const cupState = getActiveCupState(cupId);

    if (sim.outcome === "win") {
      reward = roundInfo.matchReward;
      cupState.results.push({
        round: roundInfo.round,
        stage: roundInfo.stage,
        opponentName: opponent.name,
        myGoals: sim.myGoals,
        oppGoals: sim.oppGoals,
        outcome: "win",
        reward
      });

      if (roundInfo.round >= cup.rounds.length) {
        cupState.status = "champion";
        cupState.currentRoundIndex = cup.rounds.length;
        cupState.winsCount = (cupState.winsCount || 0) + 1;
        bonusReward = cup.championBonus;
        tournamentMessage = `Чемпион ${cup.name}! Бонус +${bonusReward} монет`;
      } else {
        cupState.currentRoundIndex = roundInfo.round;
        tournamentMessage = `Победа в раунде ${roundInfo.round}! Следующий этап открыт`;
      }
    } else {
      cupState.status = "eliminated";
      cupState.results.push({
        round: roundInfo.round,
        stage: roundInfo.stage,
        opponentName: opponent.name,
        myGoals: sim.myGoals,
        oppGoals: sim.oppGoals,
        outcome: sim.outcome,
        reward: 0
      });
      tournamentMessage = `Вылет в турнире «${cup.name}» (${roundInfo.stage}). Начните новый розыгрыш`;
    }

    if (cupId === DEFAULT_CUP_ID) {
      state.tournament = {
        currentRoundIndex: cupState.currentRoundIndex,
        status: cupState.status,
        results: cupState.results
      };
    }
  } else {
    reward = sim.outcome === "win" ? opponent.winReward : sim.outcome === "draw" ? Math.round(opponent.winReward * 0.35) : 75;
  }

  const totalReward = reward + bonusReward;
  state.coins += totalReward;

  state.matchHistory.unshift({
    id: Date.now(),
    opponentName: isTournament ? `${opponent.name} (${getCupConfig(cupId).name}, R${roundInfo.round})` : opponent.name,
    opponentOvr: opponent.ovr,
    myGoals: sim.myGoals,
    oppGoals: sim.oppGoals,
    outcome: sim.outcome,
    reward: totalReward,
    scorers: sim.myScorers
  });
  state.matchHistory = state.matchHistory.slice(0, MAX_MATCH_HISTORY);

  saveState();
  updateHeaderUI();

  if (!isTournament) {
    lastCompletedMatchView = {
      opponentName: opponent.name,
      myGoals: sim.myGoals,
      oppGoals: sim.oppGoals,
      outcome: sim.outcome,
      reward: totalReward,
      scorers: sim.myScorers
    };
    renderLastMatchResult(lastCompletedMatchView);
  }

  renderMatchesTab();
  if (activeTab === "stats") renderStatsTab();
  return { totalReward, tournamentMessage };
}

function finishMatchSimulation(skipToEnd = false) {
  if (!activeMatchSim || activeMatchSim.finished) return;
  stopMatchSimulationTimer();

  const { sim, context } = activeMatchSim;
  while (activeMatchSim.eventIndex < sim.events.length) {
    appendMatchEventRow(sim.events[activeMatchSim.eventIndex++]);
  }

  activeMatchSim.minute = 90;
  activeMatchSim.finished = true;
  setElementText("match-sim-clock", "90' FT");
  setElementText("match-sim-score", `${sim.myGoals} : ${sim.oppGoals}`);
  const bar = document.getElementById("match-sim-progress-bar");
  if (bar) bar.style.width = "100%";

  const { totalReward, tournamentMessage } = applyMatchOutcomeToState(sim, context);
  const summaryEl = document.getElementById("match-sim-summary");
  const outcomeLabel = sim.outcome === "win" ? "Победа" : sim.outcome === "draw" ? "Ничья" : "Поражение";

  if (summaryEl) {
    summaryEl.classList.remove("hidden");
    summaryEl.innerHTML = `
      <div>
        <strong>${outcomeLabel} • Итоговый счёт ${sim.myGoals}:${sim.oppGoals}</strong>
        ${tournamentMessage ? `<div class="club-subtitle">${escapeHtml(tournamentMessage)}</div>` : ""}
      </div>
      <div class="match-reward-box">+${totalReward} монет</div>
    `;
  }

  document.getElementById("match-skip-btn")?.classList.add("hidden");
  document.getElementById("match-sim-done-btn")?.classList.remove("hidden");
  if (skipToEnd) {
    const feed = document.getElementById("match-sim-feed");
    if (feed) feed.scrollTop = feed.scrollHeight;
  }
}

function startMatchSimulationModal(context) {
  stopMatchSimulationTimer();
  const activeEntries = getActiveSquadPlayers();
  const ovr = calculateSquadOVR(activeEntries);
  const chem = calculateTotalChemistry(activeEntries);
  const myPower = calculateTeamPower(ovr, chem);
  const players = activeEntries.map((e) => e.player);
  const cupModifiers = context.isTournament ? getCupConfig(context.cupId).simModifiers : null;
  const sim = generateMatchSimulationScript(myPower, context.opponent, players, cupModifiers);

  activeMatchSim = {
    context,
    sim,
    minute: 0,
    eventIndex: 0,
    speedMs: 260,
    finished: false
  };

  setElementText("match-sim-mode-badge", context.isTournament ? `КУБОК • РАУНД ${context.roundInfo.round}` : "ТОВАРИЩЕСКИЙ МАТЧ");
  setElementText("match-sim-title", context.isTournament ? `${getCupConfig(context.cupId).name} — ${context.roundInfo.stage}` : `Матч против ${context.opponent.name}`);
  setElementText("match-sim-my-power", `OVR ${ovr} • Сыгр. ${chem}/33 • Сила ${myPower.toFixed(1)}`);
  setElementText("match-sim-opp-name", context.opponent.name);
  setElementText("match-sim-opp-power", `OVR ${context.opponent.ovr}`);
  setElementText("match-sim-score", "0 : 0");
  setElementText("match-sim-clock", "0'");
  setElementText("match-sim-events-count", "0 событий");

  const bar = document.getElementById("match-sim-progress-bar");
  if (bar) bar.style.width = "0%";
  const feed = document.getElementById("match-sim-feed");
  if (feed) feed.innerHTML = "";
  const summary = document.getElementById("match-sim-summary");
  if (summary) {
    summary.classList.add("hidden");
    summary.innerHTML = "";
  }
  document.getElementById("match-skip-btn")?.classList.remove("hidden");
  document.getElementById("match-sim-done-btn")?.classList.add("hidden");
  document.getElementById("match-sim-modal")?.classList.remove("hidden");

  const runTick = () => {
    if (!activeMatchSim || activeMatchSim.finished) return;
    activeMatchSim.minute = Math.min(90, activeMatchSim.minute + 3);
    setElementText("match-sim-clock", `${activeMatchSim.minute}'`);
    if (bar) bar.style.width = `${Math.round((activeMatchSim.minute / 90) * 100)}%`;

    while (
      activeMatchSim.eventIndex < sim.events.length &&
      sim.events[activeMatchSim.eventIndex].minute <= activeMatchSim.minute
    ) {
      const ev = sim.events[activeMatchSim.eventIndex++];
      appendMatchEventRow(ev);
      setElementText("match-sim-score", `${ev.myGoals} : ${ev.oppGoals}`);
    }

    if (activeMatchSim.minute >= 90) finishMatchSimulation(false);
  };

  const restartInterval = () => {
    stopMatchSimulationTimer();
    matchSimTimer = setInterval(runTick, activeMatchSim.speedMs);
  };

  activeMatchSim.restartInterval = restartInterval;
  restartInterval();
}

function closeMatchSimModal() {
  stopMatchSimulationTimer();
  activeMatchSim = null;
  document.getElementById("match-sim-modal")?.classList.add("hidden");
}

function setMatchSimSpeed(multiplier) {
  if (!activeMatchSim || activeMatchSim.finished) return;
  activeMatchSim.speedMs = multiplier === 2 ? 120 : 260;
  document.getElementById("match-speed-1x-btn")?.classList.toggle("active-speed", multiplier === 1);
  document.getElementById("match-speed-2x-btn")?.classList.toggle("active-speed", multiplier === 2);
  activeMatchSim.restartInterval?.();
}

function renderLastMatchResult(result) {
  const resultEl = document.getElementById("match-result");
  if (!resultEl || !result) return;

  const badgeClass = result.outcome === "win" ? "outcome-win" : result.outcome === "draw" ? "outcome-draw" : "outcome-loss";
  const badgeText = result.outcome === "win" ? "Победа" : result.outcome === "draw" ? "Ничья" : "Поражение";
  const scorersText = result.scorers && result.scorers.length > 0 ? `Голы: ${result.scorers.join(", ")}` : "Без забитых мячей игроками основы";

  resultEl.classList.remove("hidden");
  resultEl.innerHTML = `
    <div>
      <div class="match-scoreboard">
        <span class="match-outcome-badge ${badgeClass}">${badgeText}</span>
        <span class="match-score-text">Мой клуб ${result.myGoals} : ${result.oppGoals} ${escapeHtml(result.opponentName)}</span>
      </div>
      <div class="match-scorers">${escapeHtml(scorersText)}</div>
    </div>
    <div class="match-reward-box">+${result.reward} монет</div>
  `;
}

function updateMatchScoutingCard(squadCount, ovr, chem) {
  const oppKey = document.getElementById("opponent-select")?.value || "amateur";
  const opp = OPPONENTS[oppKey] || OPPONENTS.amateur;
  const myPower = calculateTeamPower(ovr, chem);
  const winChance = estimateWinChancePct(myPower, opp.ovr);

  setElementText("scouting-my-name", `Схема ${state.formation}`);
  setElementText("scouting-my-ovr", squadCount === 11 ? `OVR ${ovr} • Сыгр. ${chem}/33 • Сила ${myPower.toFixed(1)}` : `Состав: ${squadCount}/11`);
  setElementText("scouting-opp-name", opp.name);
  setElementText("scouting-opp-meta", `OVR ${opp.ovr} • Приз: +${opp.winReward}`);
  setElementText("scouting-win-chance", squadCount === 11 ? `Шанс победы: ~${winChance}%` : "Нужно 11 игроков");
}

function renderCupSelectorUI() {
  const grid = document.getElementById("cup-selector-grid");
  const summary = document.getElementById("cup-trophies-summary");
  const hubTrophies = document.getElementById("matches-hub-trophies");

  let wonCupsCount = 0;
  CUP_ORDER.forEach((id) => {
    const cupState = getActiveCupState(id);
    if (cupState.status === "champion" || (cupState.winsCount || 0) > 0) wonCupsCount++;
  });

  if (summary) summary.textContent = `Трофеев: ${wonCupsCount} / ${CUP_ORDER.length}`;
  if (hubTrophies) hubTrophies.textContent = `Трофеев: ${wonCupsCount} / ${CUP_ORDER.length}`;
  if (!grid) return;

  grid.innerHTML = "";
  CUP_ORDER.forEach((id) => {
    const cup = SPECIAL_CUPS[id];
    const cupState = getActiveCupState(id);
    const isActive = id === activeCupId;
    const wins = cupState.winsCount || 0;
    const statusText = cupState.status === "champion"
      ? "Чемпион"
      : cupState.status === "eliminated"
        ? "Вылет"
        : `Раунд ${Math.min(cup.rounds.length, cupState.currentRoundIndex + 1)}/${cup.rounds.length}`;

    const btn = document.createElement("button");
    btn.type = "button";
    btn.setAttribute("role", "listitem");
    btn.className = `cup-tab-card ${cup.themeClass}${isActive ? " active" : ""}`;
    btn.innerHTML = `
      <div class="cup-tab-top">
        <span class="cup-tab-icon">${CUP_ICONS[id] || CUP_ICONS.challenge}</span>
        ${wins > 0 ? `<span class="cup-trophy-chip">🏆 ${wins}</span>` : ""}
      </div>
      <span class="cup-tab-name">${escapeHtml(cup.name)}</span>
      <span class="cup-tab-sub">${escapeHtml(statusText)} • +${cup.championBonus}</span>
    `;
    btn.addEventListener("click", () => openTournamentBrief(id));
    grid.appendChild(btn);
  });
}

function renderTournamentUI(squadCount) {
  renderCupSelectorUI();
  const cup = getCupConfig(activeCupId);
  const cupState = getActiveCupState(activeCupId);
  const stageEl = document.getElementById("cup-active-stage");
  if (stageEl) {
    CUP_ORDER.forEach((id) => stageEl.classList.remove(SPECIAL_CUPS[id].themeClass));
    stageEl.classList.add(cup.themeClass);
  }

  setElementText("cup-active-badge", cup.badge);
  setElementText("cup-active-wins", `Побед: ${cupState.winsCount || 0}`);
  setElementText("tournament-title", `${cup.name} • Мини-турнир`);
  setElementText("tournament-subtitle", `Пройдите ${cup.rounds.length} раунда подряд и получите бонус +${cup.championBonus} монет`);
  setElementText("cup-effect-note", cup.effectNote);

  const constraintEval = evaluateCupConstraints(activeCupId);
  const barEl = document.getElementById("cup-constraints-bar");
  if (barEl) {
    barEl.innerHTML = constraintEval.checks
      .map((c) => `<span class="cup-constraint-chip ${c.ok ? "ok" : "fail"}">${c.ok ? "✓" : "!"} ${escapeHtml(c.label)}</span>`)
      .join("");
  }

  const roundsEl = document.getElementById("tournament-rounds");
  const playBtn = document.getElementById("play-tournament-match-btn");
  const bannerEl = document.getElementById("tournament-banner");
  const progressFill = document.getElementById("tournament-progress-fill");
  if (!roundsEl || !playBtn || !bannerEl) return;

  const wonRounds = cupState.results.filter((r) => r.outcome === "win").length;
  if (progressFill) {
    progressFill.style.width = `${Math.round((wonRounds / cup.rounds.length) * 100)}%`;
  }

  roundsEl.innerHTML = "";
  cup.rounds.forEach((roundInfo, idx) => {
    const res = cupState.results[idx];
    let statusClass = "";
    let statusLabel = "Ожидает";
    let badgeText = "WAIT";

    if (res) {
      if (res.outcome === "win") { statusClass = "won"; statusLabel = `Победа ${res.myGoals}:${res.oppGoals}`; badgeText = "WIN"; }
      else if (res.outcome === "draw") { statusClass = "lost"; statusLabel = `Ничья ${res.myGoals}:${res.oppGoals}`; badgeText = "DRAW"; }
      else { statusClass = "lost"; statusLabel = `Поражение ${res.myGoals}:${res.oppGoals}`; badgeText = "LOSS"; }
    } else if (cupState.status === "active" && idx === cupState.currentRoundIndex) {
      statusClass = "current";
      statusLabel = "Текущий раунд";
      badgeText = "NEXT";
    }

    const card = document.createElement("div");
    card.className = `round-card ${statusClass}`;
    card.innerHTML = `
      <div class="round-header">
        <span>Раунд ${roundInfo.round} • ${escapeHtml(roundInfo.stage)}</span>
        <span class="round-badge-pill">${badgeText}</span>
      </div>
      <div class="round-opp">${escapeHtml(roundInfo.opponentName)}</div>
      <div class="round-meta">OVR ${roundInfo.ovr} • Приз: +${roundInfo.matchReward} • ${statusLabel}</div>
    `;
    roundsEl.appendChild(card);
  });

  if (cupState.status === "champion") {
    playBtn.disabled = true;
    playBtn.textContent = "Кубок взят!";
    bannerEl.className = "tournament-banner champion";
    bannerEl.innerHTML = `<span>🏆 Чемпион «${escapeHtml(cup.name)}»! Бонус +${cup.championBonus} монет начислен.</span>`;
    bannerEl.classList.remove("hidden");
  } else if (cupState.status === "eliminated") {
    playBtn.disabled = true;
    playBtn.textContent = "Турнир завершён";
    bannerEl.className = "tournament-banner eliminated";
    bannerEl.innerHTML = `<span>Команда выбыла из «${escapeHtml(cup.name)}». Нажмите «Новый турнир», чтобы попробовать снова.</span>`;
    bannerEl.classList.remove("hidden");
  } else {
    const nextRound = cup.rounds[cupState.currentRoundIndex] || cup.rounds[0];
    playBtn.textContent = `Сыграть раунд ${nextRound.round}`;
    playBtn.disabled = squadCount < 11 || !constraintEval.isValid;
    bannerEl.classList.add("hidden");
  }
}

function playTournamentRound() {
  const cup = getCupConfig(activeCupId);
  const cupState = getActiveCupState(activeCupId);
  if (cupState.status !== "active") return;
  if (getActiveSquadPlayers().length < 11 || !evaluateCupConstraints(activeCupId).isValid) return;

  const roundInfo = cup.rounds[cupState.currentRoundIndex];
  if (!roundInfo) return;

  startMatchSimulationModal({
    isTournament: true,
    cupId: activeCupId,
    roundInfo,
    opponent: { name: roundInfo.opponentName, ovr: roundInfo.ovr, winReward: roundInfo.matchReward }
  });
}

function restartTournament() {
  const cupState = createFreshCupState();
  cupState.winsCount = getActiveCupState(activeCupId).winsCount || 0;
  state.cups[activeCupId] = cupState;
  if (activeCupId === DEFAULT_CUP_ID) state.tournament = createFreshTournament();
  saveState();
  renderTournamentUI(getActiveSquadPlayers().length);
}

function renderMatchHistory() {
  const listEl = document.getElementById("match-history-list");
  const countEl = document.getElementById("history-count");
  if (!listEl || !countEl) return;

  const history = Array.isArray(state.matchHistory) ? state.matchHistory : [];
  countEl.textContent = `${history.length} ${history.length === 1 ? "матч" : history.length < 5 ? "матча" : "матчей"}`;
  listEl.innerHTML = "";

  if (history.length === 0) {
    listEl.innerHTML = `<div class="history-empty">История матчей пока пуста. Сыграйте первый матч!</div>`;
    return;
  }

  history.forEach((item) => {
    const badgeClass = item.outcome === "win" ? "outcome-win" : item.outcome === "draw" ? "outcome-draw" : "outcome-loss";
    const badgeText = item.outcome === "win" ? "W" : item.outcome === "draw" ? "D" : "L";
    const scorersText = item.scorers && item.scorers.length > 0 ? ` • ${item.scorers.join(", ")}` : "";

    const row = document.createElement("div");
    row.className = "history-item";
    row.innerHTML = `
      <div class="history-left">
        <span class="match-outcome-badge ${badgeClass}">${badgeText}</span>
        <span class="history-score">${item.myGoals} : ${item.oppGoals} vs ${escapeHtml(item.opponentName)}</span>
        <span class="history-scorers">${escapeHtml(scorersText)}</span>
      </div>
      <div class="history-right">
        <span>OVR ${item.opponentOvr}</span>
        <span class="history-reward">+${item.reward}</span>
      </div>
    `;
    listEl.appendChild(row);
  });
}

function renderMatchesTab() {
  const activeEntries = getActiveSquadPlayers();
  const squadCount = activeEntries.length;
  const ovr = calculateSquadOVR(activeEntries);
  const chem = calculateTotalChemistry(activeEntries);
  const power = calculateTeamPower(ovr, chem);
  const hint = document.getElementById("match-hint");
  const playBtn = document.getElementById("play-match-btn");

  setElementText("match-readiness-formation", state.formation);
  setElementText("match-readiness-slots", `${squadCount} / 11`);
  setElementText("match-readiness-ovr", ovr);
  setElementText("match-readiness-chem", `${chem} / 33`);
  setElementText("match-readiness-power", squadCount > 0 ? power.toFixed(1) : "0.0");

  if (hint) {
    hint.textContent = squadCount < 11
      ? `Выставлено ${squadCount} из 11 игроков. Заполните весь состав во вкладке «Мой клуб → Состав».`
      : `Состав готов (${state.formation}) • Рейтинг ${ovr} • Сыгранность ${chem}/33 • Сила ${power.toFixed(1)}`;
  }

  if (playBtn) playBtn.disabled = squadCount < 11;
  updateMatchScoutingCard(squadCount, ovr, chem);
  renderTournamentUI(squadCount);
}

function renderStatsTab() {
  const summary = getMatchSummaryStats();
  setElementText("stat-wins", summary.wins);
  setElementText("stat-draws", summary.draws);
  setElementText("stat-losses", summary.losses);
  setElementText("stat-goals-for", summary.goalsFor);
  setElementText("stat-goals-against", summary.goalsAgainst);
  setElementText("stat-win-rate", `${summary.winRate}%`);
  renderMatchHistory();

  const topContainer = document.getElementById("top-club-cards");
  if (!topContainer) return;
  const uniquePlayers = Array.from(new Set(state.clubIds)).map(getPlayerById).filter(Boolean).sort((a, b) => b.rating - a.rating).slice(0, TOP_CARDS_LIMIT);
  topContainer.innerHTML = "";

  if (uniquePlayers.length === 0) {
    topContainer.innerHTML = `<div class="empty-state">Откройте паки, чтобы собрать топ-карты клуба.</div>`;
    return;
  }
  uniquePlayers.forEach((player) => topContainer.appendChild(createPlayerCardElement(player)));
}

function playMatch() {
  const activeEntries = getActiveSquadPlayers();
  if (activeEntries.length < 11) return;
  const oppKey = document.getElementById("opponent-select").value;
  const opponent = OPPONENTS[oppKey] || OPPONENTS.amateur;
  startMatchSimulationModal({ isTournament: false, opponent });
}

function updateHeaderUI() {
  setElementText("coins-display", state.coins);
  setElementText("home-hud-coins", state.coins);
  setElementText("home-hud-gems", state.gems ?? 0);

  document.querySelectorAll(".open-pack-btn").forEach((btn) => {
    const cfg = PACK_CONFIG[btn.dataset.pack];
    if (cfg) btn.disabled = state.coins < cfg.cost;
  });

  document.querySelectorAll(".craft-btn").forEach((btn) => {
    const cfg = CRAFT_CONFIG[btn.dataset.craft];
    if (cfg) btn.disabled = state.coins < cfg.cost;
  });

  const retryBtn = document.getElementById("modal-buy-again-btn");
  if (retryBtn && lastRevealSession && typeof lastRevealSession.cost === "number") {
    retryBtn.disabled = state.coins < lastRevealSession.cost;
  }

  if (activeTab === "home") renderHomeTab();
}

function switchTab(tabName, options = {}) {
  activeTab = tabName;
  document.querySelectorAll(".tab-panel").forEach((panel) => {
    panel.classList.toggle("active", panel.id === `tab-${tabName}`);
  });

  if (tabName === "home") renderHomeTab();
  else if (tabName === "club") setClubSubview(options.clubSubview || "hub");
  else if (tabName === "matches") {
    setMatchSubView("hub");
    renderMatchesTab();
  } else if (tabName === "stats") renderStatsTab();
}

function addTestCoins() {
  state.coins += TEST_COINS_BONUS;
  saveState();
  updateHeaderUI();
}

function resetGameState() {
  closeRevealModal();
  closeMatchSimModal();
  closePlayerPicker();
  lastRevealSession = null;
  lastCompletedMatchView = null;
  activeCupId = DEFAULT_CUP_ID;
  matchNavState.view = "hub";
  matchNavState.inspectedCupId = null;
  matchNavState.enrolledCups = {};

  localStorage.removeItem("fut_pack_state");
  state = {
    coins: STARTING_COINS,
    gems: STARTING_GEMS,
    clubIds: [],
    formation: DEFAULT_FORMATION_KEY,
    squad: createEmptySquad(DEFAULT_FORMATION_KEY),
    matchStats: createEmptyMatchStats(),
    matchHistory: [],
    tournament: createFreshTournament(),
    cups: normalizeCupsState(null, null)
  };

  filters = { position: "ALL", rarity: "all" };
  document.getElementById("filter-position").value = "ALL";
  document.getElementById("filter-rarity").value = "all";
  document.getElementById("match-result").classList.add("hidden");
  document.getElementById("match-result").innerHTML = "";

  markClubDirty();
  updateHeaderUI();
  renderClub(true);
  renderSquad();
  renderMatchesTab();
  renderStatsTab();
  switchTab("home");
}

function bindEvents() {
  document.getElementById("logo-home-btn")?.addEventListener("click", () => switchTab("home"));
  document.querySelectorAll("[data-go-home]").forEach((btn) => {
    btn.addEventListener("click", () => switchTab("home"));
  });

  document.getElementById("home-cta-club")?.addEventListener("click", () => switchTab("club", { clubSubview: "hub" }));
  document.getElementById("home-cta-matches")?.addEventListener("click", () => switchTab("matches"));
  document.getElementById("home-cta-stats")?.addEventListener("click", () => switchTab("stats"));
  document.getElementById("home-cta-packs")?.addEventListener("click", () => switchTab("packs"));

  document.querySelectorAll(".open-pack-btn").forEach((btn) => btn.addEventListener("click", () => openPack(btn.dataset.pack)));
  document.querySelectorAll(".craft-btn").forEach((btn) => btn.addEventListener("click", () => craftGuaranteedRarity(btn.dataset.craft)));

  document.getElementById("add-coins-btn")?.addEventListener("click", addTestCoins);
  document.getElementById("reset-state-btn")?.addEventListener("click", resetGameState);

  document.getElementById("open-squad-subview-btn")?.addEventListener("click", () => setClubSubview("squad"));
  document.getElementById("open-cards-subview-btn")?.addEventListener("click", () => setClubSubview("cards"));
  document.getElementById("back-from-squad-btn")?.addEventListener("click", () => setClubSubview("hub"));
  document.getElementById("back-from-cards-btn")?.addEventListener("click", () => setClubSubview("hub"));
  document.getElementById("go-to-squad-from-matches-btn")?.addEventListener("click", () => switchTab("club", { clubSubview: "squad" }));

  document.getElementById("filter-position")?.addEventListener("change", (e) => {
    filters.position = e.target.value;
    renderClub(true);
  });
  document.getElementById("filter-rarity")?.addEventListener("change", (e) => {
    filters.rarity = e.target.value;
    renderClub(true);
  });

  document.getElementById("formation-select")?.addEventListener("change", (e) => handleFormationChange(e.target.value));
  document.getElementById("auto-build-btn")?.addEventListener("click", autoBuildSquad);
  document.getElementById("clear-squad-btn")?.addEventListener("click", clearSquad);

  document.getElementById("close-picker-btn")?.addEventListener("click", closePlayerPicker);
  document.getElementById("picker-backdrop")?.addEventListener("click", closePlayerPicker);
  document.getElementById("remove-from-slot-btn")?.addEventListener("click", removePlayerFromActiveSlot);

  document.getElementById("play-match-btn")?.addEventListener("click", playMatch);
  document.getElementById("opponent-select")?.addEventListener("change", () => {
    const activeEntries = getActiveSquadPlayers();
    updateMatchScoutingCard(activeEntries.length, calculateSquadOVR(activeEntries), calculateTotalChemistry(activeEntries));
  });

  bindMatchSubNavigation();
  document.getElementById("play-tournament-match-btn")?.addEventListener("click", playTournamentRound);
  document.getElementById("restart-tournament-btn")?.addEventListener("click", restartTournament);
  document.getElementById("cup-autobuild-btn")?.addEventListener("click", () => autoBuildSquadForCup(activeCupId));
  document.getElementById("brief-autobuild-btn")?.addEventListener("click", () => autoBuildSquadForCup(matchNavState.inspectedCupId || activeCupId));

  document.getElementById("close-reveal-modal-btn")?.addEventListener("click", closeRevealModal);
  document.getElementById("reveal-modal-backdrop")?.addEventListener("click", closeRevealModal);
  document.getElementById("modal-done-btn")?.addEventListener("click", closeRevealModal);
  document.getElementById("modal-reveal-all-btn")?.addEventListener("click", revealAllModalCards);
  document.getElementById("modal-buy-again-btn")?.addEventListener("click", () => {
    if (lastRevealSession && typeof lastRevealSession.retryAction === "function") {
      lastRevealSession.retryAction();
    }
  });

  document.getElementById("close-match-sim-btn")?.addEventListener("click", closeMatchSimModal);
  document.getElementById("match-sim-backdrop")?.addEventListener("click", closeMatchSimModal);
  document.getElementById("match-sim-done-btn")?.addEventListener("click", closeMatchSimModal);
  document.getElementById("match-skip-btn")?.addEventListener("click", () => finishMatchSimulation(true));
  document.getElementById("match-speed-1x-btn")?.addEventListener("click", () => setMatchSimSpeed(1));
  document.getElementById("match-speed-2x-btn")?.addEventListener("click", () => setMatchSimSpeed(2));

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      if (!document.getElementById("match-sim-modal")?.classList.contains("hidden")) closeMatchSimModal();
      else if (!document.getElementById("pack-reveal-modal")?.classList.contains("hidden")) closeRevealModal();
      else if (!document.getElementById("player-picker-modal")?.classList.contains("hidden")) closePlayerPicker();
    }
  });
}

function registerServiceWorker() {
  if (!("serviceWorker" in navigator)) return;
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  });
}

function init() {
  renderHomeMenuArtworks();
  renderPackArtworks();
  bindEvents();
  updateHeaderUI();
  renderHomeTab();
  renderSquad();
  renderMatchesTab();
  renderStatsTab();
  registerServiceWorker();
}

init();