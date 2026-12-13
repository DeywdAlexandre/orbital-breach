export const MINE_STORAGE_KEY = "deep_core_tycoon_v3";
export const PREV_MINE_STORAGE_KEYS = ["deep_core_tycoon_v2", "deep_core_tycoon_v1"];
export const CAMPAIGN_MINE_COUNT = 5;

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
    starterCash: 35,
    rewardCrystals: 3,
    targetSec: 780,
    logisticsScale: 1.0,
    caps: { shaftLvl: 10, elevLvl: 10, whLvl: 10, partTier: 2 },
    elevBaseCost: 30,
    whBaseCost: 36,
    partCostScale: 1.0,
    managerCosts: { shaft: 260, elevator: 620, warehouse: 1350 },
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
        unlockCost: 0, reserveKg: 240, baseKgSec: 1.8, unitValue: 1.1, baseCost: 22, clearBonus: 75,
        graniteReqTier: 0, bedrockReqTier: 1,
        rockHex: 0x3b3835, wallHex: 0x262423, oreHex: 0x475569, emissiveHex: 0xf59e0b, beamStyle: "industrial"
      },
      {
        id: 2, depthM: 30, name: "Galeria de Cobre", oreName: "Cobre",
        unlockCost: 150, reserveKg: 340, baseKgSec: 2.0, unitValue: 2.4, baseCost: 65, clearBonus: 180,
        graniteReqTier: 1, bedrockReqTier: 1,
        rockHex: 0x4b3b34, wallHex: 0x2d2420, oreHex: 0xe07a3d, emissiveHex: 0xf97316, beamStyle: "industrial"
      },
      {
        id: 3, depthM: 50, name: "Veeiro de Ferro", oreName: "Ferro",
        unlockCost: 420, reserveKg: 460, baseKgSec: 2.2, unitValue: 4.5, baseCost: 175, clearBonus: 380,
        graniteReqTier: 1, bedrockReqTier: 2,
        rockHex: 0x373f4b, wallHex: 0x212832, oreHex: 0x94a3b8, emissiveHex: 0x60a5fa, beamStyle: "industrial"
      },
      {
        id: 4, depthM: 75, name: "Câmara de Prata", oreName: "Prata",
        unlockCost: 1050, reserveKg: 580, baseKgSec: 2.4, unitValue: 8.0, baseCost: 420, clearBonus: 750,
        graniteReqTier: 1, bedrockReqTier: 2,
        rockHex: 0x3b4453, wallHex: 0x202733, oreHex: 0xe2e8f0, emissiveHex: 0x93c5fd, beamStyle: "industrial"
      }
    ]
  },
  {
    id: 2,
    name: "Cordilheira Dourada",
    subtitle: "Veios Nobres · 5 Poços em Rocha Densa",
    starterCash: 95,
    rewardCrystals: 4,
    targetSec: 1600,
    logisticsScale: 1.5,
    caps: { shaftLvl: 12, elevLvl: 12, whLvl: 12, partTier: 3 },
    elevBaseCost: 75,
    whBaseCost: 90,
    partCostScale: 2.2,
    managerCosts: { shaft: 720, elevator: 1650, warehouse: 3400 },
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
        unlockCost: 0, reserveKg: 620, baseKgSec: 2.1, unitValue: 2.4, baseCost: 60, clearBonus: 210,
        graniteReqTier: 1, bedrockReqTier: 2,
        rockHex: 0x52392e, wallHex: 0x2f2019, oreHex: 0xea580c, emissiveHex: 0xf97316, beamStyle: "industrial"
      },
      {
        id: 2, depthM: 115, name: "Galeria de Bronze", oreName: "Bronze",
        unlockCost: 680, reserveKg: 840, baseKgSec: 2.3, unitValue: 4.5, baseCost: 165, clearBonus: 480,
        graniteReqTier: 1, bedrockReqTier: 2,
        rockHex: 0x4c3a2c, wallHex: 0x2c2118, oreHex: 0xd97706, emissiveHex: 0xf59e0b, beamStyle: "industrial"
      },
      {
        id: 3, depthM: 145, name: "Poço de Prata Fina", oreName: "Prata Fina",
        unlockCost: 1950, reserveKg: 1080, baseKgSec: 2.5, unitValue: 8.2, baseCost: 430, clearBonus: 1050,
        graniteReqTier: 2, bedrockReqTier: 2,
        rockHex: 0x414957, wallHex: 0x252b34, oreHex: 0xf1f5f9, emissiveHex: 0x93c5fd, beamStyle: "industrial"
      },
      {
        id: 4, depthM: 175, name: "Fenda Dourada", oreName: "Ouro",
        unlockCost: 4800, reserveKg: 1320, baseKgSec: 2.8, unitValue: 15.5, baseCost: 1050, clearBonus: 2600,
        graniteReqTier: 2, bedrockReqTier: 3,
        rockHex: 0x4a3f29, wallHex: 0x2b2316, oreHex: 0xfbbf24, emissiveHex: 0xf59e0b, beamStyle: "industrial"
      },
      {
        id: 5, depthM: 210, name: "Galeria de Platina", oreName: "Platina",
        unlockCost: 11000, reserveKg: 1560, baseKgSec: 3.1, unitValue: 25, baseCost: 2400, clearBonus: 4500,
        graniteReqTier: 2, bedrockReqTier: 3,
        rockHex: 0x334155, wallHex: 0x1b2432, oreHex: 0xcbd5e1, emissiveHex: 0x38bdf8, beamStyle: "industrial"
      }
    ]
  },
  {
    id: 3,
    name: "Gruta das Gemas",
    subtitle: "Subsolo Cristalino · 6 Veios Blindados",
    starterCash: 220,
    rewardCrystals: 5,
    targetSec: 2800,
    logisticsScale: 2.3,
    caps: { shaftLvl: 14, elevLvl: 14, whLvl: 14, partTier: 4 },
    elevBaseCost: 170,
    whBaseCost: 205,
    partCostScale: 4.8,
    managerCosts: { shaft: 1800, elevator: 4200, warehouse: 8800 },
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
        id: 1, depthM: 240, name: "Veio de Quartzo", oreName: "Quartzo",
        unlockCost: 0, reserveKg: 1250, baseKgSec: 2.4, unitValue: 4.2, baseCost: 150, clearBonus: 620,
        graniteReqTier: 2, bedrockReqTier: 2,
        rockHex: 0x283c46, wallHex: 0x152229, oreHex: 0xe2e8f0, emissiveHex: 0x67e8f9, beamStyle: "hitech"
      },
      {
        id: 2, depthM: 275, name: "Fenda de Topázio", oreName: "Topázio",
        unlockCost: 2200, reserveKg: 1650, baseKgSec: 2.7, unitValue: 7.4, baseCost: 390, clearBonus: 1350,
        graniteReqTier: 2, bedrockReqTier: 3,
        rockHex: 0x3b3526, wallHex: 0x211d13, oreHex: 0xfacc15, emissiveHex: 0xfbbf24, beamStyle: "hitech"
      },
      {
        id: 3, depthM: 315, name: "Caverna Esmeralda", oreName: "Esmeralda",
        unlockCost: 5800, reserveKg: 2050, baseKgSec: 3.0, unitValue: 13, baseCost: 960, clearBonus: 2800,
        graniteReqTier: 2, bedrockReqTier: 3,
        rockHex: 0x1d3f35, wallHex: 0x102721, oreHex: 0x10b981, emissiveHex: 0x34d399, beamStyle: "hitech"
      },
      {
        id: 4, depthM: 355, name: "Abismo de Safira", oreName: "Safira",
        unlockCost: 13500, reserveKg: 2500, baseKgSec: 3.3, unitValue: 22, baseCost: 2200, clearBonus: 5800,
        graniteReqTier: 3, bedrockReqTier: 3,
        rockHex: 0x1c314e, wallHex: 0x0f1c30, oreHex: 0x38bdf8, emissiveHex: 0x38bdf8, beamStyle: "hitech"
      },
      {
        id: 5, depthM: 400, name: "Câmara de Ametista", oreName: "Ametista",
        unlockCost: 29000, reserveKg: 2950, baseKgSec: 3.7, unitValue: 36, baseCost: 4900, clearBonus: 13000,
        graniteReqTier: 3, bedrockReqTier: 4,
        rockHex: 0x2e2147, wallHex: 0x191129, oreHex: 0xc084fc, emissiveHex: 0xa855f7, beamStyle: "hitech"
      },
      {
        id: 6, depthM: 450, name: "Bolsa de Diamante", oreName: "Diamante",
        unlockCost: 58000, reserveKg: 3300, baseKgSec: 4.1, unitValue: 58, baseCost: 10500, clearBonus: 22000,
        graniteReqTier: 3, bedrockReqTier: 4,
        rockHex: 0x1c3648, wallHex: 0x0f202c, oreHex: 0xa5f3fc, emissiveHex: 0x22d3ee, beamStyle: "hitech"
      }
    ]
  },
  {
    id: 4,
    name: "Fissura Vulcânica",
    subtitle: "Câmaras Termais · 7 Veios do Manto",
    starterCash: 480,
    rewardCrystals: 6,
    targetSec: 4500,
    logisticsScale: 3.4,
    caps: { shaftLvl: 16, elevLvl: 16, whLvl: 16, partTier: 5 },
    elevBaseCost: 380,
    whBaseCost: 450,
    partCostScale: 10.0,
    managerCosts: { shaft: 4200, elevator: 9800, warehouse: 21000 },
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
        id: 1, depthM: 500, name: "Crosta de Basalto", oreName: "Basalto",
        unlockCost: 0, reserveKg: 2200, baseKgSec: 2.8, unitValue: 7.5, baseCost: 320, clearBonus: 1900,
        graniteReqTier: 2, bedrockReqTier: 3,
        rockHex: 0x2f2528, wallHex: 0x1b1417, oreHex: 0xfb923c, emissiveHex: 0xf97316, beamStyle: "hitech"
      },
      {
        id: 2, depthM: 550, name: "Borda de Obsidiana", oreName: "Obsidiana",
        unlockCost: 6500, reserveKg: 2800, baseKgSec: 3.1, unitValue: 12.5, baseCost: 840, clearBonus: 4000,
        graniteReqTier: 2, bedrockReqTier: 3,
        rockHex: 0x2b1d26, wallHex: 0x160e14, oreHex: 0xa855f7, emissiveHex: 0xf43f5e, beamStyle: "hitech"
      },
      {
        id: 3, depthM: 605, name: "Duto de Enxofre", oreName: "Enxofre",
        unlockCost: 16500, reserveKg: 3400, baseKgSec: 3.4, unitValue: 21, baseCost: 2100, clearBonus: 8500,
        graniteReqTier: 3, bedrockReqTier: 3,
        rockHex: 0x42361c, wallHex: 0x251e0f, oreHex: 0xfde047, emissiveHex: 0xeab308, beamStyle: "hitech"
      },
      {
        id: 4, depthM: 660, name: "Fissura de Magma", oreName: "Rubi Magma",
        unlockCost: 38000, reserveKg: 4050, baseKgSec: 3.7, unitValue: 38, baseCost: 5100, clearBonus: 18000,
        graniteReqTier: 3, bedrockReqTier: 4,
        rockHex: 0x471d1d, wallHex: 0x260f10, oreHex: 0xf43f5e, emissiveHex: 0xfb7185, beamStyle: "hitech"
      },
      {
        id: 5, depthM: 715, name: "Veio de Cobalto", oreName: "Cobalto",
        unlockCost: 82000, reserveKg: 4750, baseKgSec: 4.0, unitValue: 64, baseCost: 12000, clearBonus: 36000,
        graniteReqTier: 3, bedrockReqTier: 4,
        rockHex: 0x1e2c44, wallHex: 0x101828, oreHex: 0x60a5fa, emissiveHex: 0x3b82f6, beamStyle: "hitech"
      },
      {
        id: 6, depthM: 770, name: "Manto de Tungstênio", oreName: "Tungstênio",
        unlockCost: 160000, reserveKg: 5300, baseKgSec: 4.3, unitValue: 96, baseCost: 27000, clearBonus: 74000,
        graniteReqTier: 4, bedrockReqTier: 5,
        rockHex: 0x2c3340, wallHex: 0x171b24, oreHex: 0x94a3b8, emissiveHex: 0xf97316, beamStyle: "hitech"
      },
      {
        id: 7, depthM: 830, name: "Setor de Titânio", oreName: "Titânio",
        unlockCost: 290000, reserveKg: 6100, baseKgSec: 4.6, unitValue: 115, baseCost: 56000, clearBonus: 90000,
        graniteReqTier: 4, bedrockReqTier: 5,
        rockHex: 0x243447, wallHex: 0x131d2b, oreHex: 0x67e8f9, emissiveHex: 0x22d3ee, beamStyle: "hitech"
      }
    ]
  },
  {
    id: 5,
    name: "Núcleo Quântico",
    subtitle: "Singularidade · 8 Poços Extremos",
    starterCash: 950,
    rewardCrystals: 9,
    targetSec: 7200,
    logisticsScale: 5.0,
    caps: { shaftLvl: 20, elevLvl: 20, whLvl: 20, partTier: 5 },
    elevBaseCost: 820,
    whBaseCost: 980,
    partCostScale: 20.0,
    managerCosts: { shaft: 9500, elevator: 22000, warehouse: 48000 },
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
        id: 1, depthM: 900, name: "Anel de Irídio", oreName: "Irídio",
        unlockCost: 0, reserveKg: 3800, baseKgSec: 3.2, unitValue: 14, baseCost: 750, clearBonus: 4500,
        graniteReqTier: 3, bedrockReqTier: 4,
        rockHex: 0x1f2d40, wallHex: 0x0f1826, oreHex: 0x93c5fd, emissiveHex: 0x38bdf8, beamStyle: "hitech"
      },
      {
        id: 2, depthM: 965, name: "Estrato de Ósmio", oreName: "Ósmio",
        unlockCost: 22000, reserveKg: 4600, baseKgSec: 3.5, unitValue: 23, baseCost: 1900, clearBonus: 9500,
        graniteReqTier: 3, bedrockReqTier: 4,
        rockHex: 0x22364a, wallHex: 0x121d2a, oreHex: 0x7dd3fc, emissiveHex: 0x0ea5e9, beamStyle: "hitech"
      },
      {
        id: 3, depthM: 1035, name: "Câmara de Paládio", oreName: "Paládio",
        unlockCost: 52000, reserveKg: 5600, baseKgSec: 3.8, unitValue: 37, baseCost: 4600, clearBonus: 19000,
        graniteReqTier: 3, bedrockReqTier: 4,
        rockHex: 0x183440, wallHex: 0x0c1d26, oreHex: 0x5eead4, emissiveHex: 0x14b8a6, beamStyle: "hitech"
      },
      {
        id: 4, depthM: 1110, name: "Fenda de Nióbio", oreName: "Nióbio",
        unlockCost: 105000, reserveKg: 6700, baseKgSec: 4.1, unitValue: 58, baseCost: 10500, clearBonus: 38000,
        graniteReqTier: 4, bedrockReqTier: 4,
        rockHex: 0x1d3834, wallHex: 0x0f201e, oreHex: 0x6ee7b7, emissiveHex: 0x10b981, beamStyle: "hitech"
      },
      {
        id: 5, depthM: 1185, name: "Bolsa de Éter", oreName: "Éter Mineral",
        unlockCost: 200000, reserveKg: 7900, baseKgSec: 4.4, unitValue: 88, baseCost: 23000, clearBonus: 72000,
        graniteReqTier: 4, bedrockReqTier: 5,
        rockHex: 0x252a48, wallHex: 0x13162b, oreHex: 0xa5b4fc, emissiveHex: 0x6366f1, beamStyle: "hitech"
      },
      {
        id: 6, depthM: 1260, name: "Veio Estelar", oreName: "Cristal Estelar",
        unlockCost: 360000, reserveKg: 9000, baseKgSec: 4.7, unitValue: 132, baseCost: 49000, clearBonus: 130000,
        graniteReqTier: 4, bedrockReqTier: 5,
        rockHex: 0x2b2048, wallHex: 0x140e29, oreHex: 0xe879f9, emissiveHex: 0xd946ef, beamStyle: "hitech"
      },
      {
        id: 7, depthM: 1340, name: "Poço de Antimatéria", oreName: "Antimatéria",
        unlockCost: 620000, reserveKg: 9100, baseKgSec: 5.1, unitValue: 182, baseCost: 98000, clearBonus: 190000,
        graniteReqTier: 4, bedrockReqTier: 5,
        rockHex: 0x381934, wallHex: 0x1e0b1c, oreHex: 0xfb7185, emissiveHex: 0xf43f5e, beamStyle: "hitech"
      },
      {
        id: 8, depthM: 1420, name: "Coração Quântico", oreName: "Quântium",
        unlockCost: 880000, reserveKg: 11500, baseKgSec: 5.5, unitValue: 210, baseCost: 175000, clearBonus: 350000,
        graniteReqTier: 4, bedrockReqTier: 5,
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
    baseCost: 115,
    costMult: 3.5,
    maxTier: 5,
    formatBonus: (t) => `×${Math.pow(1.42, t).toFixed(2)} escavação · perfura T${t}`
  },
  {
    key: "motor",
    name: "Motor de Içamento",
    icon: "⚙️",
    baseCost: 145,
    costMult: 3.55,
    maxTier: 5,
    formatBonus: (t) => `+${t * 34}% veloc. elevador`
  },
  {
    key: "cable",
    name: "Cabo Reforçado",
    icon: "🔗",
    baseCost: 175,
    costMult: 3.6,
    maxTier: 5,
    formatBonus: (t) => `×${Math.pow(1.48, t).toFixed(2)} carga elevador`
  },
  {
    key: "cart",
    name: "Vagonete & Caçamba",
    icon: "🚃",
    baseCost: 205,
    costMult: 3.65,
    maxTier: 5,
    formatBonus: (t) => `×${Math.pow(1.45, t).toFixed(2)} transporte`
  },
  {
    key: "furnace",
    name: "Fornalha Refinaria",
    icon: "🔥",
    baseCost: 300,
    costMult: 3.8,
    maxTier: 5,
    formatBonus: (t) => `×${Math.pow(1.36, t).toFixed(2)} valor minério`
  }
];

export const MANAGER_DEFS = [
  {
    key: "shaft",
    name: "Capataz da Broca",
    role: "Poços",
    icon: "👷",
    duration: 20,
    cooldown: 55,
    desc: "Escavação 2.4× mais rápida em todos os poços por 20s"
  },
  {
    key: "elevator",
    name: "Engenheiro de Cabo",
    role: "Elevador",
    icon: "🎛️",
    duration: 20,
    cooldown: 55,
    desc: "Elevador 2.4× mais rápido e 2× carga por 20s"
  },
  {
    key: "warehouse",
    name: "Diretor da Refinaria",
    role: "Refinaria",
    icon: "🏭",
    duration: 20,
    cooldown: 60,
    desc: "Venda 2.0× mais valiosa e vagonetes turbo por 20s"
  }
];

export const LAB_DEFS = [
  {
    key: "drillPower",
    name: "Liga de Tungstênio",
    icon: "🔩",
    maxLvl: 5,
    costs: [2, 4, 7, 11, 16],
    formatDesc: (lvl) => `+${lvl * 15}% escavação · +${lvl * 6}% penetração em rocha dura`
  },
  {
    key: "seismic",
    name: "Dinamite Geológica",
    icon: "🧨",
    maxLvl: 4,
    costs: [2, 5, 9, 14],
    formatDesc: (lvl) => {
      const ch = 1 + (lvl >= 1 ? 1 : 0) + (lvl >= 3 ? 1 : 0);
      const cd = Math.max(25, 65 - lvl * 10);
      const pct = (4 + lvl * 1.5).toFixed(1);
      return `${ch} carga(s) · ${cd}s recarga · ${pct}% da reserva/detonação`;
    }
  },
  {
    key: "oreValue",
    name: "Refino de Valor",
    icon: "💎",
    maxLvl: 5,
    costs: [2, 4, 7, 11, 16],
    formatDesc: (lvl) => `+${lvl * 18}% valor do minério refinado em todas as minas`
  },
  {
    key: "logistics",
    name: "Logística Pesada",
    icon: "🛗",
    maxLvl: 5,
    costs: [2, 4, 7, 10, 15],
    formatDesc: (lvl) => `+${lvl * 18}% capacidade e velocidade de elevador/vagonetes`
  },
  {
    key: "geodeMaster",
    name: "Scanner de Geodos",
    icon: "💠",
    maxLvl: 4,
    costs: [3, 5, 9, 13],
    formatDesc: (lvl) => {
      const extra = (lvl >= 2 ? 1 : 0) + (lvl >= 4 ? 1 : 0);
      return `+${lvl * 5}s janela · +${lvl * 40}% caixa · +${extra} fragmento(s)`;
    }
  },
  {
    key: "offlineShift",
    name: "Turno Noturno",
    icon: "🌙",
    maxLvl: 5,
    costs: [2, 4, 6, 10, 14],
    formatDesc: (lvl) => `${38 + lvl * 9}% rendimento offline · até ${8 + lvl * 3}h de turno`
  }
];

const abyssalCache = new Map();

function buildAbyssalMine(mineIdx) {
  const depth = mineIdx - CAMPAIGN_MINE_COUNT + 1;
  const base = MINES[CAMPAIGN_MINE_COUNT - 1];
  const resScale = Math.pow(1.32, depth);
  const valScale = Math.pow(1.24, depth);
  const unlockScale = Math.pow(1.52, depth);
  const costScale = Math.pow(1.48, depth);
  const spdScale = Math.pow(1.12, depth);

  return {
    id: mineIdx + 1,
    name: `Abismo Profundo ${depth}`,
    subtitle: `Expedição Abissal Nível ${depth} · 8 Poços Extremos`,
    isAbyssal: true,
    abyssDepth: depth,
    starterCash: Math.round(base.starterCash * unlockScale),
    rewardCrystals: 10 + depth * 2,
    targetSec: Math.round(base.targetSec * Math.pow(1.15, depth)),
    logisticsScale: Number((base.logisticsScale * Math.pow(1.26, depth)).toFixed(2)),
    caps: { shaftLvl: 20, elevLvl: 20, whLvl: 20, partTier: 5 },
    elevBaseCost: Math.round(base.elevBaseCost * costScale),
    whBaseCost: Math.round(base.whBaseCost * costScale),
    partCostScale: Number((base.partCostScale * costScale).toFixed(2)),
    managerCosts: {
      shaft: Math.round(base.managerCosts.shaft * costScale),
      elevator: Math.round(base.managerCosts.elevator * costScale),
      warehouse: Math.round(base.managerCosts.warehouse * costScale)
    },
    theme: {
      bgHex: depth % 2 === 0 ? 0x0c081a : 0x06101e,
      fogHex: depth % 2 === 0 ? 0x0b0718 : 0x06101d,
      skyHex: depth % 2 === 0 ? 0x1c1236 : 0x0a1c36,
      horizonHex: depth % 2 === 0 ? 0x3b1d5c : 0x16385c,
      earthHex: 0x182235,
      grassHex: 0x1d3557,
      leftWallHex: 0x0b1220,
      beamStyle: "hitech"
    },
    shafts: base.shafts.map((sh, i) => ({
      ...sh,
      depthM: sh.depthM + depth * 520 + i * 20,
      unlockCost: sh.unlockCost === 0 ? 0 : Math.round(sh.unlockCost * unlockScale),
      reserveKg: Math.round(sh.reserveKg * resScale),
      baseKgSec: Number((sh.baseKgSec * spdScale).toFixed(2)),
      unitValue: Number((sh.unitValue * valScale).toFixed(1)),
      baseCost: Math.round(sh.baseCost * costScale),
      clearBonus: Math.round(sh.clearBonus * resScale * valScale),
      graniteReqTier: Math.min(4, sh.graniteReqTier + (depth >= 2 ? 1 : 0)),
      bedrockReqTier: Math.min(5, sh.bedrockReqTier + (depth >= 2 ? 1 : 0))
    }))
  };
}

export function getMineDef(mineIdx = 0) {
  const idx = Math.max(0, Math.floor(Number(mineIdx) || 0));
  if (idx < MINES.length) return MINES[idx];
  if (!abyssalCache.has(idx)) {
    abyssalCache.set(idx, buildAbyssalMine(idx));
  }
  return abyssalCache.get(idx);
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

export function getLabCost(def, lvl) {
  if (!def || lvl >= def.maxLvl) return 0;
  return def.costs[lvl] ?? def.costs[def.costs.length - 1];
}

export function getLabBonuses(save) {
  const lab = save?.lab || {};
  const drillPower = Math.max(0, Math.min(5, Math.floor(Number(lab.drillPower) || 0)));
  const seismic = Math.max(0, Math.min(4, Math.floor(Number(lab.seismic) || 0)));
  const oreValue = Math.max(0, Math.min(5, Math.floor(Number(lab.oreValue) || 0)));
  const logistics = Math.max(0, Math.min(5, Math.floor(Number(lab.logistics) || 0)));
  const geodeMaster = Math.max(0, Math.min(4, Math.floor(Number(lab.geodeMaster) || 0)));
  const offlineShift = Math.max(0, Math.min(5, Math.floor(Number(lab.offlineShift) || 0)));

  return {
    drillPower,
    seismic,
    oreValue,
    logistics,
    geodeMaster,
    offlineShift,
    drillMult: 1 + drillPower * 0.15,
    penetrationBonus: drillPower * 0.06,
    oreValMult: 1 + oreValue * 0.18,
    logisticsMult: 1 + logistics * 0.18,
    geodeDurBonus: geodeMaster * 5,
    geodeCashMult: 1 + geodeMaster * 0.40,
    geodeExtraFrags: (geodeMaster >= 2 ? 1 : 0) + (geodeMaster >= 4 ? 1 : 0),
    offlineHours: 8 + offlineShift * 3,
    offlineEff: 0.38 + offlineShift * 0.09
  };
}

export function getSeismicConfig(save) {
  const lvl = Math.max(0, Math.min(4, Math.floor(Number(save?.lab?.seismic) || 0)));
  return {
    lvl,
    maxCharges: 1 + (lvl >= 1 ? 1 : 0) + (lvl >= 3 ? 1 : 0),
    cooldownSec: Math.max(25, 65 - lvl * 10),
    blastPct: 0.04 + lvl * 0.015,
    buffDurSec: 25 + lvl * 4
  };
}

export function getShaftRockLayer(st, progress, drillTier = 0, seismicActive = false, labPenetrationBonus = 0) {
  const p = Math.max(0, Math.min(1, Number(progress) || 0));
  const tier = Math.max(0, Math.floor(Number(drillTier) || 0));
  if (p < 0.45) {
    return { zoneKey: "common", zoneName: "Rocha Comum", reqTier: 0, isBlocked: false, hardnessMult: 1.0 };
  }
  if (p < 0.78) {
    const reqTier = st.graniteReqTier || 0;
    const clear = tier >= reqTier || seismicActive;
    return {
      zoneKey: "granite",
      zoneName: "Granito Denso",
      reqTier,
      isBlocked: !clear,
      hardnessMult: clear ? 1.0 : Math.min(0.65, 0.28 + labPenetrationBonus)
    };
  }
  const reqTier = st.bedrockReqTier || 1;
  const clear = tier >= reqTier || seismicActive;
  return {
    zoneKey: "bedrock",
    zoneName: "Camada Blindada",
    reqTier,
    isBlocked: !clear,
    hardnessMult: clear ? 1.0 : Math.min(0.55, 0.16 + labPenetrationBonus * 0.85)
  };
}

export function prestigeMultiplier(crystals) {
  return 1 + Math.max(0, Number(crystals) || 0) * 0.04;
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
  const lab = getLabBonuses(save);
  const drillMult = Math.pow(1.42, save.parts?.drill || 0);
  const lvlMult = Math.pow(1.13, lvl - 1) * (1 + Math.floor(lvl / 5) * 0.18);
  const workerCount = lvl >= 7 ? 3 : (lvl >= 4 ? 2 : 1);
  const speedBoost = mgrActive ? 2.4 : 1.0;
  const kgPerSec = st.baseKgSec * lvlMult * drillMult * lab.drillMult * speedBoost;
  const unitVal = st.unitValue * prestigeMultiplier(save.crystals || 0) * lab.oreValMult;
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
  const lab = getLabBonuses(save);
  const motorMult = 1 + (save.parts?.motor || 0) * 0.34;
  const cableMult = Math.pow(1.48, save.parts?.cable || 0);
  const speed = (5.4 + Math.min(9.5, lvl * 0.40)) * motorMult * lab.logisticsMult * (mgrActive ? 2.4 : 1.0);
  const capacityKg = 38 * mine.logisticsScale * Math.pow(1.15, lvl - 1) * cableMult * lab.logisticsMult * (mgrActive ? 2.0 : 1.0);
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
  const lab = getLabBonuses(save);
  const cartMult = Math.pow(1.45, save.parts?.cart || 0);
  const furnaceMult = Math.pow(1.36, save.parts?.furnace || 0);
  const cartCount = lvl >= 8 ? 3 : (lvl >= 4 ? 2 : 1);
  const cartSpeed = (2.8 + Math.min(4.2, lvl * 0.22)) * (1 + (save.parts?.cart || 0) * 0.20) * lab.logisticsMult * (mgrActive ? 2.0 : 1.0);
  const cartCapKg = 28 * mine.logisticsScale * Math.pow(1.15, lvl - 1) * cartMult * lab.logisticsMult;
  const saleMult = furnaceMult * (mgrActive ? 2.0 : 1.0);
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
