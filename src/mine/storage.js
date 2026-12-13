import {
  MINE_STORAGE_KEY,
  STRATA,
  formatMoney,
  getElevatorStats,
  getShaftStats,
  getWarehouseStats
} from "./config.js";

function defaultMineSave() {
  return {
    cash: 25,
    lifetimeCash: 25,
    crystals: 0,
    shafts: [1],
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
    if (!raw) return defaultMineSave();
    const parsed = JSON.parse(raw);
    const shafts = Array.isArray(parsed.shafts) && parsed.shafts.length > 0
      ? parsed.shafts.slice(0, STRATA.length).map((n) => Math.max(1, Math.floor(Number(n) || 1)))
      : [1];
    return {
      cash: Math.max(0, Number(parsed.cash) || 0),
      lifetimeCash: Math.max(0, Number(parsed.lifetimeCash) || Number(parsed.cash) || 25),
      crystals: Math.max(0, Math.floor(Number(parsed.crystals) || 0)),
      shafts,
      elevatorLevel: Math.max(1, Math.floor(Number(parsed.elevatorLevel) || 1)),
      warehouseLevel: Math.max(1, Math.floor(Number(parsed.warehouseLevel) || 1)),
      parts: {
        drill: Math.min(5, Math.max(0, Math.floor(Number(parsed.parts?.drill) || 0))),
        motor: Math.min(5, Math.max(0, Math.floor(Number(parsed.parts?.motor) || 0))),
        cable: Math.min(5, Math.max(0, Math.floor(Number(parsed.parts?.cable) || 0))),
        cart: Math.min(5, Math.max(0, Math.floor(Number(parsed.parts?.cart) || 0))),
        furnace: Math.min(5, Math.max(0, Math.floor(Number(parsed.parts?.furnace) || 0)))
      },
      managers: {
        shaft: Boolean(parsed.managers?.shaft),
        elevator: Boolean(parsed.managers?.elevator),
        warehouse: Boolean(parsed.managers?.warehouse)
      },
      lastSavedAt: Number(parsed.lastSavedAt) || Date.now()
    };
  } catch {
    return defaultMineSave();
  }
}

export const mineSave = loadMineSave();

export function persistMineSave() {
  mineSave.lastSavedAt = Date.now();
  try {
    localStorage.setItem(MINE_STORAGE_KEY, JSON.stringify(mineSave));
  } catch {
    // Ignore storage quota errors
  }
}

export function resetMineForPrestige(gainedCrystals) {
  const totalCrystals = mineSave.crystals + Math.max(0, gainedCrystals);
  const fresh = defaultMineSave();
  fresh.crystals = totalCrystals;
  fresh.cash = 45 + totalCrystals * 15;
  fresh.lifetimeCash = fresh.cash;
  Object.assign(mineSave, fresh);
  persistMineSave();
}

export function estimateIdleRatePerSec() {
  let shaftVal = 0;
  for (let i = 0; i < mineSave.shafts.length; i++) {
    shaftVal += getShaftStats(mineSave, i, false).valPerSec;
  }
  const elev = getElevatorStats(mineSave, false);
  const wh = getWarehouseStats(mineSave, false);
  const depthMeters = Math.max(1, mineSave.shafts.length) * 5.2;
  const roundTripSec = Math.max(2.2, (depthMeters * 2) / elev.speed + 1.2);
  const elevThroughput = (elev.capacityKg / roundTripSec) * (STRATA[mineSave.shafts.length - 1]?.unitValue || 2.2);
  const whFactor = Math.min(2.5, wh.saleMult * (0.7 + wh.lvl * 0.05));
  return Math.max(2, Math.min(shaftVal * 1.15, Math.max(shaftVal, elevThroughput))) * whFactor * 0.45;
}

export function computeOfflineEarnings() {
  const elapsedSec = Math.max(0, (Date.now() - (mineSave.lastSavedAt || Date.now())) / 1000);
  if (elapsedSec < 30) return 0;
  const capped = Math.min(elapsedSec, 8 * 3600);
  const earned = Math.round(estimateIdleRatePerSec() * capped);
  return earned >= 5 ? earned : 0;
}

export function getMineHubSummary() {
  return {
    shaftCount: mineSave.shafts.length,
    totalShafts: STRATA.length,
    cashText: formatMoney(mineSave.cash),
    crystals: mineSave.crystals
  };
}
