import { STORAGE_KEY } from "../config/constants.js";

function defaultSave() {
  return {
    credits: 0,
    unlockedSector: 1,
    stars: {},
    upgrades: { squad: 0, damage: 0, firerate: 0 },
    endlessBest: { distance: 0, score: 0 },
    muted: false
  };
}

export function loadSave() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultSave();
    const parsed = JSON.parse(raw);
    return {
      credits: Math.max(0, Number(parsed.credits) || 0),
      unlockedSector: Math.min(6, Math.max(1, Number(parsed.unlockedSector) || 1)),
      stars: parsed.stars && typeof parsed.stars === "object" ? parsed.stars : {},
      upgrades: {
        squad: Math.min(8, Math.max(0, Number(parsed.upgrades?.squad) || 0)),
        damage: Math.min(8, Math.max(0, Number(parsed.upgrades?.damage) || 0)),
        firerate: Math.min(8, Math.max(0, Number(parsed.upgrades?.firerate) || 0))
      },
      endlessBest: {
        distance: Math.max(0, Number(parsed.endlessBest?.distance) || 0),
        score: Math.max(0, Number(parsed.endlessBest?.score) || 0)
      },
      muted: Boolean(parsed.muted)
    };
  } catch {
    return defaultSave();
  }
}

export const save = loadSave();

export function persistSave() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(save));
  } catch {
    // Ignore storage quota errors
  }
}

export function upgradeCost(def, lvl) {
  return Math.round(def.baseCost * Math.pow(def.costMult, lvl));
}
