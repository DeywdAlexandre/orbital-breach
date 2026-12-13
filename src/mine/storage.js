import {
  CAMPAIGN_MINE_COUNT,
  LAB_DEFS,
  MINE_STORAGE_KEY,
  PREV_MINE_STORAGE_KEYS,
  formatMoney,
  getElevatorStats,
  getLabBonuses,
  getMineDef,
  getMineTotalReserveKg,
  getSeismicConfig,
  getShaftRockLayer,
  getShaftStats,
  getWarehouseStats,
  prestigeMultiplier
} from "./config.js";

let simFlushHook = null;

export function registerSimFlushHook(fn) {
  simFlushHook = typeof fn === "function" ? fn : null;
}

function sanitizeCompletedMines(list) {
  if (!Array.isArray(list)) return [];
  const set = new Set();
  for (const item of list) {
    const idx = Math.floor(Number(item));
    if (Number.isFinite(idx) && idx >= 0) {
      set.add(idx);
    }
  }
  return Array.from(set).sort((a, b) => a - b);
}

function sanitizeMineStars(raw) {
  const out = {};
  if (!raw || typeof raw !== "object") return out;
  for (const [k, v] of Object.entries(raw)) {
    const idx = Math.floor(Number(k));
    const stars = Math.max(0, Math.min(3, Math.floor(Number(v) || 0)));
    if (Number.isFinite(idx) && idx >= 0 && stars > 0) {
      out[idx] = stars;
    }
  }
  return out;
}

function sanitizeLab(raw) {
  const out = {};
  for (const def of LAB_DEFS) {
    out[def.key] = Math.max(0, Math.min(def.maxLvl, Math.floor(Number(raw?.[def.key]) || 0)));
  }
  return out;
}

function sanitizeContract(raw) {
  if (!raw || typeof raw !== "object" || !raw.type || !raw.label) return null;
  const target = Math.max(1, Number(raw.target) || 1);
  const progress = Math.max(0, Math.min(target, Number(raw.progress) || 0));
  const rewardCash = Math.max(1, Math.round(Number(raw.rewardCash) || 1));
  const rewardFragments = Math.max(1, Math.floor(Number(raw.rewardFragments) || 2));
  return {
    type: String(raw.type),
    label: String(raw.label),
    target,
    progress,
    rewardCash,
    rewardFragments
  };
}

export function createMineRunState(mineIdx = 0, meta = {}) {
  const safeIdx = Math.max(0, Math.floor(Number(mineIdx) || 0));
  const mine = getMineDef(safeIdx);
  const crystals = Math.max(0, Math.floor(Number(meta.crystals) || 0));
  const crystalFragments = Math.max(0, Math.min(4, Math.floor(Number(meta.crystalFragments) || 0)));
  const lab = sanitizeLab(meta.lab);
  const completedMines = sanitizeCompletedMines(meta.completedMines);
  const mineStars = sanitizeMineStars(meta.mineStars);
  const unlockedMineIdx = Math.max(safeIdx, Math.floor(Number(meta.unlockedMineIdx) || 0));
  const seismicCfg = getSeismicConfig({ lab });

  const starterBonus = Math.round(mine.starterCash * Math.min(0.6, crystals * 0.05));
  const cash = mine.starterCash + starterBonus;
  const lifetimeCash = Math.max(cash, Number(meta.lifetimeCash) || cash);

  return {
    currentMineIdx: safeIdx,
    unlockedMineIdx,
    completedMines,
    mineStars,
    crystals,
    crystalFragments,
    lab,
    cash,
    mineEarnedCash: cash,
    lifetimeCash,
    shafts: [1],
    shaftRemainingKg: [mine.shafts[0].reserveKg],
    shaftStoredKg: [0],
    shaftCleared: [false],
    shaftGeodeStage: [0],
    surfaceOreKg: 0,
    surfaceOreValue: 0,
    deliveredKg: 0,
    mineCompletedNow: false,
    mineRewardClaimed: false,
    mineElapsedSec: 0,
    usedBailout: false,
    contractsDone: 0,
    contract: null,
    seismicCharges: seismicCfg.maxCharges,
    seismicCooldown: 0,
    elevatorLevel: 1,
    warehouseLevel: 1,
    parts: { drill: 0, motor: 0, cable: 0, cart: 0, furnace: 0 },
    managers: { shaft: false, elevator: false, warehouse: false },
    lastSavedAt: Date.now()
  };
}

export function loadMineSave() {
  try {
    const raw = localStorage.getItem(MINE_STORAGE_KEY);
    if (!raw) {
      for (const prevKey of PREV_MINE_STORAGE_KEYS) {
        const prevRaw = localStorage.getItem(prevKey);
        if (!prevRaw) continue;
        try {
          const prev = JSON.parse(prevRaw);
          const crystals = Math.min(25, Math.max(0, Math.floor(Number(prev?.crystals) || 0)));
          const completedMines = sanitizeCompletedMines(prev?.completedMines);
          const unlockedMineIdx = Math.max(0, Math.min(CAMPAIGN_MINE_COUNT, Math.floor(Number(prev?.unlockedMineIdx) || 0)));
          return createMineRunState(0, { crystals, completedMines, unlockedMineIdx });
        } catch {
          // Ignore malformed legacy save
        }
      }
      return createMineRunState(0);
    }

    const parsed = JSON.parse(raw);
    const currentMineIdx = Math.max(0, Math.floor(Number(parsed.currentMineIdx) || 0));
    const mine = getMineDef(currentMineIdx);
    const completedMines = sanitizeCompletedMines(parsed.completedMines);
    const mineStars = sanitizeMineStars(parsed.mineStars);
    const lab = sanitizeLab(parsed.lab);
    const seismicCfg = getSeismicConfig({ lab });

    const maxCompletedNext = completedMines.length > 0 ? completedMines[completedMines.length - 1] + 1 : 0;
    const unlockedMineIdx = Math.max(
      currentMineIdx,
      maxCompletedNext,
      Math.floor(Number(parsed.unlockedMineIdx) || 0)
    );
    const crystals = Math.max(0, Math.floor(Number(parsed.crystals) || 0));
    const crystalFragments = Math.max(0, Math.min(4, Math.floor(Number(parsed.crystalFragments) || 0)));

    const rawShafts = Array.isArray(parsed.shafts) && parsed.shafts.length > 0
      ? parsed.shafts.slice(0, mine.shafts.length)
      : [1];
    const shafts = rawShafts.map((n) => Math.min(mine.caps.shaftLvl, Math.max(1, Math.floor(Number(n) || 1))));

    const shaftRemainingKg = shafts.map((_, i) => {
      const maxRes = mine.shafts[i].reserveKg;
      const val = parsed.shaftRemainingKg?.[i];
      if (!Number.isFinite(Number(val))) return maxRes;
      return Math.max(0, Math.min(maxRes, Number(val)));
    });

    const shaftStoredKg = shafts.map((_, i) => {
      const val = Number(parsed.shaftStoredKg?.[i]);
      return Number.isFinite(val) && val > 0 ? val : 0;
    });

    const shaftCleared = shafts.map((_, i) => Boolean(parsed.shaftCleared?.[i]) || shaftRemainingKg[i] <= 0);
    const shaftGeodeStage = shafts.map((_, i) => Math.max(0, Math.min(2, Math.floor(Number(parsed.shaftGeodeStage?.[i]) || 0))));

    const surfaceOreKg = Math.max(0, Number(parsed.surfaceOreKg) || 0);
    const surfaceOreValue = surfaceOreKg > 0 ? Math.max(0, Number(parsed.surfaceOreValue) || 0) : 0;
    const totalReserveKg = getMineTotalReserveKg(currentMineIdx);
    const deliveredKg = Math.max(0, Math.min(totalReserveKg, Number(parsed.deliveredKg) || 0));
    const cash = Math.max(0, Number(parsed.cash) || 0);
    const mineEarnedCash = Math.max(cash, Number(parsed.mineEarnedCash) || cash);
    const lifetimeCash = Math.max(mineEarnedCash, Number(parsed.lifetimeCash) || mineEarnedCash);

    const seismicCharges = Number.isFinite(Number(parsed.seismicCharges))
      ? Math.max(0, Math.min(seismicCfg.maxCharges, Math.floor(Number(parsed.seismicCharges))))
      : seismicCfg.maxCharges;
    const seismicCooldown = seismicCharges < seismicCfg.maxCharges
      ? Math.max(0, Math.min(seismicCfg.cooldownSec, Number(parsed.seismicCooldown) || 0))
      : 0;

    return {
      currentMineIdx,
      unlockedMineIdx,
      completedMines,
      mineStars,
      crystals,
      crystalFragments,
      lab,
      cash,
      mineEarnedCash,
      lifetimeCash,
      shafts,
      shaftRemainingKg,
      shaftStoredKg,
      shaftCleared,
      shaftGeodeStage,
      surfaceOreKg,
      surfaceOreValue,
      deliveredKg,
      mineCompletedNow: Boolean(parsed.mineCompletedNow),
      mineRewardClaimed: Boolean(parsed.mineRewardClaimed) || completedMines.includes(currentMineIdx),
      mineElapsedSec: Math.max(0, Number(parsed.mineElapsedSec) || 0),
      usedBailout: Boolean(parsed.usedBailout),
      contractsDone: Math.max(0, Math.floor(Number(parsed.contractsDone) || 0)),
      contract: sanitizeContract(parsed.contract),
      seismicCharges,
      seismicCooldown,
      elevatorLevel: Math.min(mine.caps.elevLvl, Math.max(1, Math.floor(Number(parsed.elevatorLevel) || 1))),
      warehouseLevel: Math.min(mine.caps.whLvl, Math.max(1, Math.floor(Number(parsed.warehouseLevel) || 1))),
      parts: {
        drill: Math.min(mine.caps.partTier, Math.max(0, Math.floor(Number(parsed.parts?.drill) || 0))),
        motor: Math.min(mine.caps.partTier, Math.max(0, Math.floor(Number(parsed.parts?.motor) || 0))),
        cable: Math.min(mine.caps.partTier, Math.max(0, Math.floor(Number(parsed.parts?.cable) || 0))),
        cart: Math.min(mine.caps.partTier, Math.max(0, Math.floor(Number(parsed.parts?.cart) || 0))),
        furnace: Math.min(mine.caps.partTier, Math.max(0, Math.floor(Number(parsed.parts?.furnace) || 0)))
      },
      managers: {
        shaft: Boolean(parsed.managers?.shaft),
        elevator: Boolean(parsed.managers?.elevator),
        warehouse: Boolean(parsed.managers?.warehouse)
      },
      lastSavedAt: Number(parsed.lastSavedAt) || Date.now()
    };
  } catch {
    return createMineRunState(0);
  }
}

export const mineSave = loadMineSave();

export function persistMineSave(opts = {}) {
  if (!opts?.skipFlush && simFlushHook) {
    simFlushHook();
  }
  mineSave.lastSavedAt = Date.now();
  try {
    localStorage.setItem(MINE_STORAGE_KEY, JSON.stringify(mineSave));
  } catch {
    // Ignore storage quota errors
  }
}

export function startMineRun(mineIdx) {
  const targetIdx = Math.max(0, Math.min(mineSave.unlockedMineIdx, Math.floor(Number(mineIdx) || 0)));
  const fresh = createMineRunState(targetIdx, {
    unlockedMineIdx: mineSave.unlockedMineIdx,
    completedMines: mineSave.completedMines,
    mineStars: mineSave.mineStars,
    crystals: mineSave.crystals,
    crystalFragments: mineSave.crystalFragments,
    lab: mineSave.lab,
    lifetimeCash: mineSave.lifetimeCash
  });
  Object.assign(mineSave, fresh);
  persistMineSave({ skipFlush: true });
  return mineSave.currentMineIdx;
}

export function computeOfflineEarnings() {
  if (mineSave.mineCompletedNow) return null;
  const elapsedSec = Math.max(0, (Date.now() - (mineSave.lastSavedAt || Date.now())) / 1000);
  if (elapsedSec < 30) return null;

  const labBonuses = getLabBonuses(mineSave);
  const capped = Math.min(elapsedSec, labBonuses.offlineHours * 3600);
  const mine = getMineDef(mineSave.currentMineIdx);
  const elev = getElevatorStats(mineSave, false);
  const wh = getWarehouseStats(mineSave, false);
  const drillTier = mineSave.parts?.drill || 0;

  let totalShaftKgSec = 0;
  for (let i = 0; i < mineSave.shafts.length; i++) {
    const rem = mineSave.shaftRemainingKg[i] || 0;
    if (rem > 0.05) {
      const st = mine.shafts[i];
      const progress = Math.max(0, Math.min(1, 1 - rem / st.reserveKg));
      const layer = getShaftRockLayer(st, progress, drillTier, false, labBonuses.penetrationBonus);
      totalShaftKgSec += getShaftStats(mineSave, i, false).kgPerSec * layer.hardnessMult;
    }
  }
  if (totalShaftKgSec <= 0) return null;

  const depthMeters = Math.max(1, mineSave.shafts.length) * 5.2;
  const roundTripSec = Math.max(2.0, (depthMeters * 2) / elev.speed + 1.0);
  const elevKgSec = elev.capacityKg / roundTripSec;
  const logisticsFactor = Math.max(0.32, Math.min(1.0, elevKgSec / Math.max(0.1, totalShaftKgSec)));
  const offlineEff = labBonuses.offlineEff * logisticsFactor;

  const perShaftExtracted = new Array(mineSave.shafts.length).fill(0);
  let totalKg = 0;
  let totalCash = 0;
  let clearedCount = 0;
  const crystalMult = prestigeMultiplier(mineSave.crystals);

  for (let i = 0; i < mineSave.shafts.length; i++) {
    const rem = mineSave.shaftRemainingKg[i] || 0;
    if (rem <= 0.05) continue;
    const st = mine.shafts[i];
    const progress = Math.max(0, Math.min(1, 1 - rem / st.reserveKg));
    const layer = getShaftRockLayer(st, progress, drillTier, false, labBonuses.penetrationBonus);
    const stats = getShaftStats(mineSave, i, false);
    let extracted = Math.min(rem, stats.kgPerSec * layer.hardnessMult * offlineEff * capped);
    if (rem - extracted <= 0.05) {
      extracted = rem;
      clearedCount++;
      totalCash += Math.round(st.clearBonus * crystalMult);
    }
    perShaftExtracted[i] = extracted;
    totalKg += extracted;
    totalCash += extracted * stats.unitVal * wh.saleMult;
  }

  const roundedCash = Math.round(totalCash);
  if (totalKg < 0.2 || roundedCash < 5) return null;

  return {
    cash: roundedCash,
    kg: totalKg,
    clearedCount,
    perShaftExtracted
  };
}

export function applyOfflineEarnings(summary) {
  if (!summary || summary.cash <= 0) return false;
  const totalReserve = getMineTotalReserveKg(mineSave.currentMineIdx);
  for (let i = 0; i < mineSave.shafts.length; i++) {
    const rem = mineSave.shaftRemainingKg[i] || 0;
    const ext = Math.min(rem, summary.perShaftExtracted?.[i] || 0);
    if (ext <= 0) continue;
    mineSave.shaftRemainingKg[i] = Math.max(0, rem - ext);
    if (mineSave.shaftRemainingKg[i] <= 0.05) {
      mineSave.shaftRemainingKg[i] = 0;
      mineSave.shaftCleared[i] = true;
    }
  }
  mineSave.deliveredKg = Math.min(totalReserve, mineSave.deliveredKg + (summary.kg || 0));
  mineSave.cash += summary.cash;
  mineSave.mineEarnedCash += summary.cash;
  mineSave.lifetimeCash += summary.cash;
  persistMineSave({ skipFlush: true });
  return true;
}

export function getMineHubSummary() {
  const mine = getMineDef(mineSave.currentMineIdx);
  let totalStars = 0;
  for (let i = 0; i < CAMPAIGN_MINE_COUNT; i++) {
    totalStars += mineSave.mineStars[i] || 0;
  }
  return {
    currentMineNum: mine.id,
    isAbyssal: Boolean(mine.isAbyssal),
    abyssDepth: mine.abyssDepth || 0,
    campaignMines: CAMPAIGN_MINE_COUNT,
    completedCount: mineSave.completedMines.length,
    totalStars,
    maxCampaignStars: CAMPAIGN_MINE_COUNT * 3,
    crystals: mineSave.crystals,
    cashText: formatMoney(mineSave.cash)
  };
}
