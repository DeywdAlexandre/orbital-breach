export const MINE_STORAGE_KEY = "deep_core_tycoon_v2";
export const LEGACY_MINE_STORAGE_KEY = "deep_core_tycoon_v1";

export const SHAFT_SPACING = 5.2;
export const ELEVATOR_X = -2.4;
export const CHUTE_X = -0.35;
export const ROCK_FACE_START_X = 2.75;
export const ROCK_FACE_END_X = 8.45;
export const ROCK_FACE_X = ROCK_FACE_END_X;
export const TUNNEL_RIB_STATIONS = [0.95, 2.75, 4.55, 6.35, 8.05];
export const REFINERY_X = 5.65;
export const CART_START_X = -0.65;
export const CART_END_X = 3.55;
export const SURFACE_Y = 0;

export function getShaftFaceX(progress) {
  const t = Math.max(0, Math.min(1, Number(progress) || 0));
  return ROCK_FACE_START_X + t * (ROCK_FACE_END_X - ROCK_FACE_START_X);
}

export const MINES = [
  {
    id: 1,
    name: "Encosta Carbonífera",
    subtitle: "Cinturão Superficial · 4 Veios Finitos",
    starterCash: 40,
    rewardCrystals: 2,
    logisticsScale: 1.0,
    caps: { shaftLvl: 10, elevLvl: 10, whLvl: 10, partTier: 2 },
    elevBaseCost: 20,
    whBaseCost: 24,
    partCostScale: 1.0,
    managerCosts: { shaft: 220, elevator: 580, warehouse: 1400 },
    theme: {
      bgHex: 0x0c1624,
      fogHex: 0x0b1522,
      skyHex: 0x162944,
      horizonHex: 0x2d3f5e,
      earthHex: 0x3f3930,
      grassHex: 0x2f5336,
      leftWallHex: 0x1e1d1c,
      beamStyle: "industrial"
    },
    shafts: [
      {
        id: 1, depthM: 15, name: "Veio de Carvão", oreName: "Carvão",
        unlockCost: 0, reserveKg: 160, baseKgSec: 3.6, unitValue: 2.5, baseCost: 15, clearBonus: 90,
        rockHex: 0x3b3835, wallHex: 0x262423, oreHex: 0x475569, emissiveHex: 0xf59e0b, beamStyle: "industrial"
      },
      {
        id: 2, depthM: 30, name: "Galeria de Cobre", oreName: "Cobre",
        unlockCost: 160, reserveKg: 230, baseKgSec: 4.6, unitValue: 6.0, baseCost: 55, clearBonus: 260,
        rockHex: 0x4b3b34, wallHex: 0x2d2420, oreHex: 0xe07a3d, emissiveHex: 0xf97316, beamStyle: "industrial"
      },
      {
        id: 3, depthM: 50, name: "Veeiro de Ferro", oreName: "Ferro",
        unlockCost: 620, reserveKg: 310, baseKgSec: 5.8, unitValue: 15, baseCost: 190, clearBonus: 850,
        rockHex: 0x373f4b, wallHex: 0x212832, oreHex: 0x94a3b8, emissiveHex: 0x60a5fa, beamStyle: "industrial"
      },
      {
        id: 4, depthM: 75, name: "Câmara de Prata", oreName: "Prata",
        unlockCost: 2100, reserveKg: 400, baseKgSec: 7.2, unitValue: 32, baseCost: 620, clearBonus: 1800,
        rockHex: 0x3b4453, wallHex: 0x202733, oreHex: 0xe2e8f0, emissiveHex: 0x93c5fd, beamStyle: "industrial"
      }
    ]
  },
  {
    id: 2,
    name: "Cordilheira Dourada",
    subtitle: "Veios Nobres de Alta Pressão",
    starterCash: 250,
    rewardCrystals: 3,
    logisticsScale: 1.8,
    caps: { shaftLvl: 12, elevLvl: 12, whLvl: 12, partTier: 3 },
    elevBaseCost: 110,
    whBaseCost: 130,
    partCostScale: 3.5,
    managerCosts: { shaft: 1200, elevator: 3500, warehouse: 9000 },
    theme: {
      bgHex: 0x1b1214,
      fogHex: 0x1a1112,
      skyHex: 0x3b231e,
      horizonHex: 0x7c452d,
      earthHex: 0x4d3525,
      grassHex: 0x6b4423,
      leftWallHex: 0x261a14,
      beamStyle: "industrial"
    },
    shafts: [
      {
        id: 1, depthM: 90, name: "Filão de Cobre Rico", oreName: "Cobre Rico",
        unlockCost: 0, reserveKg: 360, baseKgSec: 6.2, unitValue: 12, baseCost: 90, clearBonus: 650,
        rockHex: 0x52392e, wallHex: 0x2f2019, oreHex: 0xea580c, emissiveHex: 0xf97316, beamStyle: "industrial"
      },
      {
        id: 2, depthM: 115, name: "Poço de Prata Fina", oreName: "Prata Fina",
        unlockCost: 1400, reserveKg: 480, baseKgSec: 7.6, unitValue: 26, baseCost: 340, clearBonus: 1800,
        rockHex: 0x414957, wallHex: 0x252b34, oreHex: 0xf1f5f9, emissiveHex: 0x93c5fd, beamStyle: "industrial"
      },
      {
        id: 3, depthM: 145, name: "Fenda Dourada", oreName: "Ouro",
        unlockCost: 5200, reserveKg: 620, baseKgSec: 9.2, unitValue: 65, baseCost: 1200, clearBonus: 6200,
        rockHex: 0x4a3f29, wallHex: 0x2b2316, oreHex: 0xfbbf24, emissiveHex: 0xf59e0b, beamStyle: "industrial"
      },
      {
        id: 4, depthM: 180, name: "Galeria de Platina", oreName: "Platina",
        unlockCost: 18000, reserveKg: 780, baseKgSec: 11.2, unitValue: 125, baseCost: 4200, clearBonus: 14000,
        rockHex: 0x334155, wallHex: 0x1b2432, oreHex: 0xcbd5e1, emissiveHex: 0x38bdf8, beamStyle: "industrial"
      }
    ]
  },
  {
    id: 3,
    name: "Gruta das Gemas",
    subtitle: "Subsolo Cristalino Pressurizado",
    starterCash: 1500,
    rewardCrystals: 4,
    logisticsScale: 3.0,
    caps: { shaftLvl: 14, elevLvl: 14, whLvl: 14, partTier: 4 },
    elevBaseCost: 650,
    whBaseCost: 780,
    partCostScale: 16,
    managerCosts: { shaft: 8000, elevator: 24000, warehouse: 62000 },
    theme: {
      bgHex: 0x071a22,
      fogHex: 0x071820,
      skyHex: 0x0c2c38,
      horizonHex: 0x154d58,
      earthHex: 0x1e2e30,
      grassHex: 0x1b433e,
      leftWallHex: 0x101e24,
      beamStyle: "hitech"
    },
    shafts: [
      {
        id: 1, depthM: 210, name: "Veio de Quartzo", oreName: "Quartzo",
        unlockCost: 0, reserveKg: 640, baseKgSec: 9.5, unitValue: 48, baseCost: 520, clearBonus: 4200,
        rockHex: 0x283c46, wallHex: 0x152229, oreHex: 0xe2e8f0, emissiveHex: 0x67e8f9, beamStyle: "hitech"
      },
      {
        id: 2, depthM: 250, name: "Caverna Esmeralda", oreName: "Esmeralda",
        unlockCost: 9500, reserveKg: 840, baseKgSec: 11.8, unitValue: 105, baseCost: 2100, clearBonus: 12000,
        rockHex: 0x1d3f35, wallHex: 0x102721, oreHex: 0x10b981, emissiveHex: 0x34d399, beamStyle: "hitech"
      },
      {
        id: 3, depthM: 295, name: "Abismo de Safira", oreName: "Safira",
        unlockCost: 34000, reserveKg: 1060, baseKgSec: 14.5, unitValue: 245, baseCost: 7600, clearBonus: 36000,
        rockHex: 0x1c314e, wallHex: 0x0f1c30, oreHex: 0x38bdf8, emissiveHex: 0x38bdf8, beamStyle: "hitech"
      },
      {
        id: 4, depthM: 345, name: "Câmara de Ametista", oreName: "Ametista",
        unlockCost: 115000, reserveKg: 1300, baseKgSec: 17.5, unitValue: 490, baseCost: 26000, clearBonus: 95000,
        rockHex: 0x2e2147, wallHex: 0x191129, oreHex: 0xc084fc, emissiveHex: 0xa855f7, beamStyle: "hitech"
      }
    ]
  },
  {
    id: 4,
    name: "Fissura Vulcânica",
    subtitle: "Câmaras Termais do Manto",
    starterCash: 8000,
    rewardCrystals: 5,
    logisticsScale: 4.8,
    caps: { shaftLvl: 16, elevLvl: 16, whLvl: 16, partTier: 5 },
    elevBaseCost: 3800,
    whBaseCost: 4500,
    partCostScale: 75,
    managerCosts: { shaft: 45000, elevator: 140000, warehouse: 380000 },
    theme: {
      bgHex: 0x1c0b0e,
      fogHex: 0x190a0d,
      skyHex: 0x2d1216,
      horizonHex: 0x5c1f1e,
      earthHex: 0x2c1b1a,
      grassHex: 0x3a1c1a,
      leftWallHex: 0x1d1112,
      beamStyle: "hitech"
    },
    shafts: [
      {
        id: 1, depthM: 400, name: "Borda de Obsidiana", oreName: "Obsidiana",
        unlockCost: 0, reserveKg: 1050, baseKgSec: 14.0, unitValue: 185, baseCost: 3000, clearBonus: 26000,
        rockHex: 0x2b1d26, wallHex: 0x160e14, oreHex: 0xa855f7, emissiveHex: 0xf43f5e, beamStyle: "hitech"
      },
      {
        id: 2, depthM: 460, name: "Fissura de Magma", oreName: "Rubi Magma",
        unlockCost: 58000, reserveKg: 1380, baseKgSec: 17.2, unitValue: 410, baseCost: 12500, clearBonus: 78000,
        rockHex: 0x471d1d, wallHex: 0x260f10, oreHex: 0xf43f5e, emissiveHex: 0xfb7185, beamStyle: "hitech"
      },
      {
        id: 3, depthM: 530, name: "Duto de Cobalto", oreName: "Cobalto",
        unlockCost: 210000, reserveKg: 1740, baseKgSec: 21.0, unitValue: 880, baseCost: 45000, clearBonus: 240000,
        rockHex: 0x1e2c44, wallHex: 0x101828, oreHex: 0x60a5fa, emissiveHex: 0x3b82f6, beamStyle: "hitech"
      },
      {
        id: 4, depthM: 610, name: "Setor de Titânio", oreName: "Titânio",
        unlockCost: 690000, reserveKg: 2100, baseKgSec: 25.5, unitValue: 1850, baseCost: 155000, clearBonus: 580000,
        rockHex: 0x243447, wallHex: 0x131d2b, oreHex: 0x67e8f9, emissiveHex: 0x22d3ee, beamStyle: "hitech"
      }
    ]
  },
  {
    id: 5,
    name: "Núcleo Quântico",
    subtitle: "Singularidade Mineral Profunda",
    starterCash: 42000,
    rewardCrystals: 8,
    logisticsScale: 7.5,
    caps: { shaftLvl: 20, elevLvl: 20, whLvl: 20, partTier: 5 },
    elevBaseCost: 20000,
    whBaseCost: 24000,
    partCostScale: 320,
    managerCosts: { shaft: 260000, elevator: 820000, warehouse: 2100000 },
    theme: {
      bgHex: 0x06101e,
      fogHex: 0x06101d,
      skyHex: 0x0a1c36,
      horizonHex: 0x16385c,
      earthHex: 0x182538,
      grassHex: 0x1e3a5f,
      leftWallHex: 0x0c1624,
      beamStyle: "hitech"
    },
    shafts: [
      {
        id: 1, depthM: 700, name: "Anel de Irídio", oreName: "Irídio",
        unlockCost: 0, reserveKg: 1700, baseKgSec: 21.0, unitValue: 680, baseCost: 16000, clearBonus: 150000,
        rockHex: 0x1f2d40, wallHex: 0x0f1826, oreHex: 0x93c5fd, emissiveHex: 0x38bdf8, beamStyle: "hitech"
      },
      {
        id: 2, depthM: 800, name: "Câmara de Paládio", oreName: "Paládio",
        unlockCost: 320000, reserveKg: 2200, baseKgSec: 26.0, unitValue: 1500, baseCost: 68000, clearBonus: 460000,
        rockHex: 0x183440, wallHex: 0x0c1d26, oreHex: 0x5eead4, emissiveHex: 0x14b8a6, beamStyle: "hitech"
      },
      {
        id: 3, depthM: 920, name: "Veio Estelar", oreName: "Cristal Estelar",
        unlockCost: 1150000, reserveKg: 2750, baseKgSec: 32.0, unitValue: 3200, baseCost: 240000, clearBonus: 1250000,
        rockHex: 0x2b2048, wallHex: 0x140e29, oreHex: 0xe879f9, emissiveHex: 0xd946ef, beamStyle: "hitech"
      },
      {
        id: 4, depthM: 1050, name: "Coração Quântico", oreName: "Quântium",
        unlockCost: 3800000, reserveKg: 3200, baseKgSec: 40.0, unitValue: 6800, baseCost: 820000, clearBonus: 3400000,
        rockHex: 0x182b3a, wallHex: 0x0b1620, oreHex: 0xfacc15, emissiveHex: 0x38bdf8, beamStyle: "hitech"
      }
    ]
  }
];

export const PART_TIERS = ["Ferro", "Aço", "Cromo", "Titânio", "Quântico"];
export const PART_TIER_COLORS = [0x94a3b8, 0x38bdf8, 0xfbbf24, 0x34d399, 0xf97316];

export const PARTS_DEFS = [
  {
    key: "drill",
    name: "Broca Helicoidal",
    icon: "🔩",
    baseCost: 95,
    costMult: 3.2,
    maxTier: 5,
    formatBonus: (t) => `×${Math.pow(1.45, t).toFixed(2)} escavação`
  },
  {
    key: "motor",
    name: "Motor de Içamento",
    icon: "⚙️",
    baseCost: 125,
    costMult: 3.3,
    maxTier: 5,
    formatBonus: (t) => `+${t * 36}% veloc. elevador`
  },
  {
    key: "cable",
    name: "Cabo Reforçado",
    icon: "🔗",
    baseCost: 150,
    costMult: 3.35,
    maxTier: 5,
    formatBonus: (t) => `×${Math.pow(1.50, t).toFixed(2)} carga elevador`
  },
  {
    key: "cart",
    name: "Vagonete & Caçamba",
    icon: "🚃",
    baseCost: 175,
    costMult: 3.4,
    maxTier: 5,
    formatBonus: (t) => `×${Math.pow(1.48, t).toFixed(2)} transporte`
  },
  {
    key: "furnace",
    name: "Fornalha Refinaria",
    icon: "🔥",
    baseCost: 260,
    costMult: 3.5,
    maxTier: 5,
    formatBonus: (t) => `×${Math.pow(1.38, t).toFixed(2)} valor minério`
  }
];

export const MANAGER_DEFS = [
  {
    key: "shaft",
    name: "Capataz da Broca",
    role: "Poços",
    icon: "👷",
    duration: 20,
    cooldown: 50,
    desc: "Escavação 2.6× mais rápida em todos os poços por 20s"
  },
  {
    key: "elevator",
    name: "Engenheiro de Cabo",
    role: "Elevador",
    icon: "🎛️",
    duration: 20,
    cooldown: 50,
    desc: "Elevador 2.6× mais rápido e 2× carga por 20s"
  },
  {
    key: "warehouse",
    name: "Diretor da Refinaria",
    role: "Refinaria",
    icon: "🏭",
    duration: 20,
    cooldown: 55,
    desc: "Venda 2.2× mais valiosa e vagonetes turbo por 20s"
  }
];

export function getMineDef(mineIdx = 0) {
  const idx = Math.max(0, Math.min(MINES.length - 1, Math.floor(Number(mineIdx) || 0)));
  return MINES[idx];
}

export function getShaftDef(mineIdx = 0, shaftIdx = 0) {
  const mine = getMineDef(mineIdx);
  const sIdx = Math.max(0, Math.min(mine.shafts.length - 1, Math.floor(Number(shaftIdx) || 0)));
  return mine.shafts[sIdx];
}

export function getMineTotalReserveKg(mineIdx = 0) {
  const mine = getMineDef(mineIdx);
  return mine.shafts.reduce((acc, s) => acc + s.reserveKg, 0);
}

export function prestigeMultiplier(crystals) {
  return 1 + Math.max(0, Number(crystals) || 0) * 0.20;
}

export function getPartCost(def, tier, mineIdx = 0) {
  const mine = getMineDef(mineIdx);
  return Math.round(def.baseCost * mine.partCostScale * Math.pow(def.costMult, tier));
}

export function getManagerHireCost(def, mineIdx = 0) {
  const mine = getMineDef(mineIdx);
  return mine.managerCosts[def.key] || 500;
}

export function getShaftStats(save, idx, mgrActive = false) {
  const mine = getMineDef(save.currentMineIdx);
  const st = mine.shafts[idx] || mine.shafts[0];
  const lvl = Math.min(mine.caps.shaftLvl, Math.max(1, save.shafts[idx] || 1));
  const drillMult = Math.pow(1.45, save.parts?.drill || 0);
  const lvlMult = Math.pow(1.135, lvl - 1) * (1 + Math.floor(lvl / 5) * 0.22);
  const workerCount = lvl >= 7 ? 3 : (lvl >= 4 ? 2 : 1);
  const speedBoost = mgrActive ? 2.6 : 1.0;
  const kgPerSec = st.baseKgSec * lvlMult * drillMult * speedBoost;
  const unitVal = st.unitValue * prestigeMultiplier(save.crystals || 0);
  return {
    lvl,
    maxLvl: mine.caps.shaftLvl,
    workerCount,
    kgPerSec,
    unitVal,
    valPerSec: kgPerSec * unitVal
  };
}

export function getElevatorStats(save, mgrActive = false) {
  const mine = getMineDef(save.currentMineIdx);
  const lvl = Math.min(mine.caps.elevLvl, Math.max(1, save.elevatorLevel || 1));
  const motorMult = 1 + (save.parts?.motor || 0) * 0.36;
  const cableMult = Math.pow(1.50, save.parts?.cable || 0);
  const speed = (5.4 + Math.min(9.5, lvl * 0.42)) * motorMult * (mgrActive ? 2.6 : 1.0);
  const capacityKg = 38 * mine.logisticsScale * Math.pow(1.16, lvl - 1) * cableMult * (mgrActive ? 2.0 : 1.0);
  const loadRateKgSec = capacityKg * 1.55;
  return {
    lvl,
    maxLvl: mine.caps.elevLvl,
    speed,
    capacityKg,
    loadRateKgSec
  };
}

export function getWarehouseStats(save, mgrActive = false) {
  const mine = getMineDef(save.currentMineIdx);
  const lvl = Math.min(mine.caps.whLvl, Math.max(1, save.warehouseLevel || 1));
  const cartMult = Math.pow(1.48, save.parts?.cart || 0);
  const furnaceMult = Math.pow(1.38, save.parts?.furnace || 0);
  const cartCount = lvl >= 8 ? 3 : (lvl >= 4 ? 2 : 1);
  const cartSpeed = (2.8 + Math.min(4.2, lvl * 0.24)) * (1 + (save.parts?.cart || 0) * 0.20) * (mgrActive ? 2.0 : 1.0);
  const cartCapKg = 28 * mine.logisticsScale * Math.pow(1.16, lvl - 1) * cartMult;
  const saleMult = furnaceMult * (mgrActive ? 2.2 : 1.0);
  return {
    lvl,
    maxLvl: mine.caps.whLvl,
    cartCount,
    cartSpeed,
    cartCapKg,
    saleMult
  };
}

export function calcUpgradeBatch(baseCost, growth, currentLvl, maxLvl, mode, cash) {
  const cap = Math.max(1, Math.floor(Number(maxLvl) || 1));
  const cur = Math.min(cap, Math.max(1, Math.floor(Number(currentLvl) || 1)));
  const remaining = Math.max(0, cap - cur);
  if (remaining <= 0) {
    return { count: 0, totalCost: 0, atCap: true };
  }
  const desired = mode === 1 ? 1 : (mode === 5 ? 5 : remaining);
  const maxSteps = Math.min(remaining, desired);
  let totalCost = 0;
  let count = 0;
  for (let i = 0; i < maxSteps; i++) {
    const nextCost = Math.round(baseCost * Math.pow(growth, cur - 1 + i));
    if (mode === "max" && count > 0 && totalCost + nextCost > cash) break;
    totalCost += nextCost;
    count++;
    if (mode === 1) break;
  }
  return { count, totalCost, atCap: false };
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

export function formatDuration(seconds) {
  const total = Math.max(0, Math.floor(Number(seconds) || 0));
  const m = Math.floor(total / 60);
  const s = total % 60;
  return `${m}:${String(s).padStart(2, "0")}`;
}
