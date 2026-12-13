export const MINE_STORAGE_KEY = "deep_core_tycoon_v1";

export const SHAFT_SPACING = 5.2;
export const ELEVATOR_X = -2.4;
export const CHUTE_X = -0.35;
export const DRILL_X = 4.35;
export const ROCK_FACE_X = 6.25;
export const REFINERY_X = 5.65;
export const CART_START_X = -0.65;
export const CART_END_X = 3.55;
export const SURFACE_Y = 0;

export const STRATA = [
  {
    id: 1, depthM: 15, name: "Veio de Carvão", oreName: "Carvão",
    unlockCost: 0, baseKgSec: 3.2, unitValue: 2.2, baseCost: 14,
    rockHex: 0x3b3835, wallHex: 0x262423, oreHex: 0x383b44, emissiveHex: 0xf59e0b, beamStyle: "industrial"
  },
  {
    id: 2, depthM: 35, name: "Galeria de Cobre", oreName: "Cobre",
    unlockCost: 160, baseKgSec: 4.0, unitValue: 7.5, baseCost: 95,
    rockHex: 0x4b3b34, wallHex: 0x2d2420, oreHex: 0xe07a3d, emissiveHex: 0xf97316, beamStyle: "industrial"
  },
  {
    id: 3, depthM: 60, name: "Veeiro de Ferro", oreName: "Ferro",
    unlockCost: 920, baseKgSec: 5.0, unitValue: 26, baseCost: 540,
    rockHex: 0x373f4b, wallHex: 0x212832, oreHex: 0x94a3b8, emissiveHex: 0x60a5fa, beamStyle: "industrial"
  },
  {
    id: 4, depthM: 90, name: "Câmara de Prata", oreName: "Prata",
    unlockCost: 4800, baseKgSec: 6.2, unitValue: 92, baseCost: 2900,
    rockHex: 0x3b4453, wallHex: 0x202733, oreHex: 0xe2e8f0, emissiveHex: 0x93c5fd, beamStyle: "industrial"
  },
  {
    id: 5, depthM: 125, name: "Fenda Dourada", oreName: "Ouro",
    unlockCost: 24000, baseKgSec: 7.8, unitValue: 325, baseCost: 14500,
    rockHex: 0x483f2e, wallHex: 0x2a241a, oreHex: 0xfbbf24, emissiveHex: 0xf59e0b, beamStyle: "industrial"
  },
  {
    id: 6, depthM: 170, name: "Caverna Esmeralda", oreName: "Esmeralda",
    unlockCost: 115000, baseKgSec: 9.6, unitValue: 1150, baseCost: 68000,
    rockHex: 0x1d3f35, wallHex: 0x102721, oreHex: 0x10b981, emissiveHex: 0x34d399, beamStyle: "hitech"
  },
  {
    id: 7, depthM: 220, name: "Abismo de Safira", oreName: "Safira",
    unlockCost: 540000, baseKgSec: 12.0, unitValue: 4100, baseCost: 315000,
    rockHex: 0x1c314e, wallHex: 0x0f1c30, oreHex: 0x38bdf8, emissiveHex: 0x38bdf8, beamStyle: "hitech"
  },
  {
    id: 8, depthM: 280, name: "Fissura de Magma", oreName: "Rubi Magma",
    unlockCost: 2500000, baseKgSec: 15.0, unitValue: 14800, baseCost: 1450000,
    rockHex: 0x471d1d, wallHex: 0x260f10, oreHex: 0xf43f5e, emissiveHex: 0xfb7185, beamStyle: "hitech"
  },
  {
    id: 9, depthM: 350, name: "Setor de Titânio", oreName: "Titânio",
    unlockCost: 12000000, baseKgSec: 19.0, unitValue: 54000, baseCost: 6800000,
    rockHex: 0x243447, wallHex: 0x131d2b, oreHex: 0x67e8f9, emissiveHex: 0x22d3ee, beamStyle: "hitech"
  },
  {
    id: 10, depthM: 450, name: "Núcleo Quântico", oreName: "Quântium",
    unlockCost: 60000000, baseKgSec: 24.5, unitValue: 210000, baseCost: 34000000,
    rockHex: 0x182b3a, wallHex: 0x0b1620, oreHex: 0xfacc15, emissiveHex: 0x38bdf8, beamStyle: "hitech"
  }
];

export const PART_TIERS = ["Ferro", "Aço", "Cromo", "Titânio", "Quântico"];
export const PART_TIER_COLORS = [0x94a3b8, 0x38bdf8, 0xfbbf24, 0x34d399, 0xf97316];

export const PARTS_DEFS = [
  {
    key: "drill",
    name: "Broca Helicoidal",
    icon: "🔩",
    baseCost: 120,
    costMult: 4.8,
    maxTier: 5,
    formatBonus: (t) => `×${Math.pow(1.55, t).toFixed(2)} escavação`
  },
  {
    key: "motor",
    name: "Motor de Içamento",
    icon: "⚙️",
    baseCost: 180,
    costMult: 4.8,
    maxTier: 5,
    formatBonus: (t) => `+${t * 38}% veloc. elevador`
  },
  {
    key: "cable",
    name: "Cabo Reforçado",
    icon: "🔗",
    baseCost: 220,
    costMult: 5.0,
    maxTier: 5,
    formatBonus: (t) => `×${Math.pow(1.65, t).toFixed(2)} carga elevador`
  },
  {
    key: "cart",
    name: "Vagonete & Caçamba",
    icon: "🚃",
    baseCost: 260,
    costMult: 5.0,
    maxTier: 5,
    formatBonus: (t) => `×${Math.pow(1.60, t).toFixed(2)} transporte`
  },
  {
    key: "furnace",
    name: "Fornalha Refinaria",
    icon: "🔥",
    baseCost: 420,
    costMult: 5.4,
    maxTier: 5,
    formatBonus: (t) => `×${Math.pow(1.50, t).toFixed(2)} valor minério`
  }
];

export const MANAGER_DEFS = [
  {
    key: "shaft",
    name: "Capataz da Broca",
    role: "Poços",
    icon: "👷",
    hireCost: 450,
    duration: 20,
    cooldown: 55,
    desc: "Escavação 3× mais rápida em todos os poços por 20s"
  },
  {
    key: "elevator",
    name: "Engenheiro de Cabo",
    role: "Elevador",
    icon: "🎛️",
    hireCost: 1250,
    duration: 20,
    cooldown: 55,
    desc: "Elevador 3× mais rápido e 2× carga por 20s"
  },
  {
    key: "warehouse",
    name: "Diretor da Refinaria",
    role: "Refinaria",
    icon: "🏭",
    hireCost: 3000,
    duration: 20,
    cooldown: 60,
    desc: "Venda 2,5× mais valiosa e vagonetes turbo por 20s"
  }
];

export function prestigeMultiplier(crystals) {
  return 1 + crystals * 0.25;
}

export function calcPrestigeGain(lifetimeCash, currentCrystals) {
  if (lifetimeCash < 50000) return 0;
  const total = Math.floor(Math.pow(lifetimeCash / 50000, 0.42) * 3);
  return Math.max(0, total - currentCrystals);
}

export function getPartCost(def, tier) {
  return Math.round(def.baseCost * Math.pow(def.costMult, tier));
}

export function getShaftStats(save, idx, mgrActive = false) {
  const st = STRATA[idx];
  const lvl = save.shafts[idx] || 1;
  const drillMult = Math.pow(1.55, save.parts.drill || 0);
  const lvlMult = Math.pow(1.135, lvl - 1) * (1 + Math.floor(lvl / 10) * 0.35);
  const workerCount = lvl >= 25 ? 3 : (lvl >= 10 ? 2 : 1);
  const speedBoost = mgrActive ? 3.0 : 1.0;
  const kgPerSec = st.baseKgSec * lvlMult * drillMult * speedBoost;
  const unitVal = st.unitValue * prestigeMultiplier(save.crystals || 0);
  return {
    lvl,
    workerCount,
    kgPerSec,
    unitVal,
    valPerSec: kgPerSec * unitVal
  };
}

export function getElevatorStats(save, mgrActive = false) {
  const lvl = save.elevatorLevel || 1;
  const motorMult = 1 + (save.parts.motor || 0) * 0.38;
  const cableMult = Math.pow(1.65, save.parts.cable || 0);
  const speed = (5.4 + Math.min(10, lvl * 0.22)) * motorMult * (mgrActive ? 2.8 : 1.0);
  const capacityKg = 38 * Math.pow(1.18, lvl - 1) * cableMult * (mgrActive ? 2.0 : 1.0);
  const loadRateKgSec = capacityKg * 1.45;
  return { lvl, speed, capacityKg, loadRateKgSec };
}

export function getWarehouseStats(save, mgrActive = false) {
  const lvl = save.warehouseLevel || 1;
  const cartMult = Math.pow(1.60, save.parts.cart || 0);
  const furnaceMult = Math.pow(1.50, save.parts.furnace || 0);
  const cartCount = lvl >= 35 ? 3 : (lvl >= 15 ? 2 : 1);
  const cartSpeed = (2.8 + Math.min(4.5, lvl * 0.12)) * (1 + (save.parts.cart || 0) * 0.22) * (mgrActive ? 2.0 : 1.0);
  const cartCapKg = 26 * Math.pow(1.18, lvl - 1) * cartMult;
  const saleMult = furnaceMult * (mgrActive ? 2.5 : 1.0);
  return { lvl, cartCount, cartSpeed, cartCapKg, saleMult };
}

export function calcUpgradeBatch(baseCost, growth, currentLvl, mode, cash) {
  const maxSteps = mode === 1 ? 1 : (mode === 10 ? 10 : 50);
  let totalCost = 0;
  let count = 0;
  for (let i = 0; i < maxSteps; i++) {
    const nextCost = Math.round(baseCost * Math.pow(growth, currentLvl - 1 + i));
    if (mode === "max" && count > 0 && totalCost + nextCost > cash) break;
    totalCost += nextCost;
    count++;
    if (mode === 1) break;
  }
  return { count, totalCost };
}

export function formatMoney(val) {
  if (!Number.isFinite(val) || val <= 0) return "$0";
  if (val < 1000) return `$${Math.floor(val)}`;
  const suffixes = ["", "K", "M", "B", "T", "Qa"];
  const tier = Math.min(suffixes.length - 1, Math.floor(Math.log10(val) / 3));
  const scaled = val / Math.pow(10, tier * 3);
  return `$${scaled >= 100 ? scaled.toFixed(0) : scaled.toFixed(scaled >= 10 ? 1 : 2)}${suffixes[tier]}`;
}

export function formatKg(val) {
  if (!Number.isFinite(val) || val <= 0) return "0 kg";
  if (val < 1000) return `${val < 10 ? val.toFixed(1) : Math.round(val)} kg`;
  const t = val / 1000;
  if (t < 1000) return `${t >= 100 ? t.toFixed(0) : t.toFixed(1)} t`;
  return `${(t / 1000).toFixed(1)} kt`;
}
