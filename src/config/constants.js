export const STORAGE_KEY = "orbital_breach_v1";
export const BRIDGE_HALF_W = 5.4;
export const LEGACY_BRIDGE_HALF_W = 3.4;
export const ROAD_SCALE = BRIDGE_HALF_W / LEGACY_BRIDGE_HALF_W;
export const MAX_PLAYER_X = 4.35;
export const HORIZON_Z = 95;
export const BRIDGE_SPEED_BASE = 14.8;

export const WEAPONS = {
  rifle: {
    id: "rifle",
    name: "Rifle de Pulso",
    short: "Pulso",
    damage: 5.2,
    rate: 3.1,
    speed: 78,
    spread: 0,
    count: 1,
    pierce: 1,
    aoe: 0,
    color: "#38bdf8",
    core: "#e0f2fe",
    sfx: "pulse"
  },
  shotgun: {
    id: "shotgun",
    name: "Escopeta Plasma",
    short: "Escopeta",
    damage: 4.1,
    rate: 2.35,
    speed: 74,
    spread: 0.24,
    count: 3,
    pierce: 1,
    aoe: 0,
    color: "#fb923c",
    core: "#fef3c7",
    sfx: "shotgun"
  },
  gatling: {
    id: "gatling",
    name: "Vulcan Rotativa",
    short: "Vulcan",
    damage: 2.85,
    rate: 8.6,
    speed: 86,
    spread: 0.04,
    count: 1,
    pierce: 1,
    aoe: 0,
    color: "#fbbf24",
    core: "#fef9c3",
    sfx: "vulcan"
  },
  railgun: {
    id: "railgun",
    name: "Canhão Railgun",
    short: "Railgun",
    damage: 15.5,
    rate: 1.55,
    speed: 108,
    spread: 0,
    count: 1,
    pierce: 4,
    aoe: 0,
    color: "#2dd4bf",
    core: "#f0fdfa",
    sfx: "railgun"
  },
  rockets: {
    id: "rockets",
    name: "Lançador Nova",
    short: "Nova",
    damage: 12.2,
    rate: 2.1,
    speed: 68,
    spread: 0.14,
    count: 2,
    pierce: 1,
    aoe: 2.35,
    color: "#f59e0b",
    core: "#fffbeb",
    sfx: "rocket"
  }
};

export const ENEMY_TYPES = {
  swarmer: {
    name: "Drone Caçador",
    hp: 34,
    speed: 14.2,
    radius: 0.44,
    contactDmg: 2,
    fireInterval: 0,
    shotDmg: 0,
    shotSpeed: 0,
    score: 14,
    credits: 1,
    color: "#f97316",
    accent: "#fb7185"
  },
  trooper: {
    name: "Droid Assalto",
    hp: 105,
    speed: 9.8,
    radius: 0.54,
    contactDmg: 2,
    fireInterval: 2.55,
    shotDmg: 1,
    shotSpeed: 22,
    score: 30,
    credits: 2,
    color: "#dc2626",
    accent: "#fca5a5"
  },
  mech: {
    name: "Mech Aegis",
    hp: 420,
    speed: 6.5,
    radius: 0.88,
    contactDmg: 5,
    fireInterval: 2.85,
    shotDmg: 2,
    shotSpeed: 20,
    score: 95,
    credits: 6,
    color: "#b91c1c",
    accent: "#fbbf24"
  },
  bomber: {
    name: "Mina Orbital",
    hp: 135,
    speed: 16.2,
    radius: 0.58,
    contactDmg: 4,
    fireInterval: 0,
    shotDmg: 0,
    shotSpeed: 0,
    score: 45,
    credits: 3,
    color: "#e11d48",
    accent: "#fde047"
  }
};

export const UPGRADE_DEFS = [
  {
    key: "squad",
    name: "Esquadrão Inicial",
    max: 8,
    baseCost: 45,
    costMult: 1.55,
    formatBonus: (lvl) => `+${lvl} soldado${lvl === 1 ? "" : "s"}`
  },
  {
    key: "damage",
    name: "Poder de Fogo",
    max: 8,
    baseCost: 50,
    costMult: 1.55,
    formatBonus: (lvl) => `+${lvl * 12}% dano`
  },
  {
    key: "firerate",
    name: "Propulsores",
    max: 8,
    baseCost: 50,
    costMult: 1.55,
    formatBonus: (lvl) => `+${lvl * 10}% cadência`
  }
];

export const BOSS_THEMES = {
  sentinel: { hull: "#991b1b", wing: "#1e293b", trim: "#f59e0b", core: "#fb7185", thruster: "#38bdf8" },
  forge:    { hull: "#9a3412", wing: "#292524", trim: "#fbbf24", core: "#fb923c", thruster: "#f59e0b" },
  rail:     { hull: "#1e3a5f", wing: "#0f172a", trim: "#2dd4bf", core: "#38bdf8", thruster: "#2dd4bf" },
  hydra:    { hull: "#881337", wing: "#1e293b", trim: "#34d399", core: "#fb7185", thruster: "#10b981" },
  titan:    { hull: "#7f1d1d", wing: "#18181b", trim: "#f59e0b", core: "#fde047", thruster: "#f97316" },
  emperor:  { hull: "#450a0a", wing: "#0f172a", trim: "#fde047", core: "#ef4444", thruster: "#38bdf8" }
};
