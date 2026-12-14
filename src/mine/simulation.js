import { audio } from "../core/audio.js";
import {
  CAMPAIGN_MINE_COUNT,
  CART_END_X,
  CART_START_X,
  CHUTE_X,
  LAB_DEFS,
  MANAGER_DEFS,
  PARTS_DEFS,
  ROCK_FACE_START_X,
  SHAFT_SPACING,
  calcUpgradeBatch,
  formatKg,
  formatMoney,
  getElevatorStats,
  getLabBonuses,
  getLabCost,
  getManagerHireCost,
  getMineDef,
  getMineTotalReserveKg,
  getPartCost,
  getSeismicConfig,
  getShaftFaceX,
  getShaftRockLayer,
  getShaftStats,
  getWarehouseStats,
  prestigeMultiplier
} from "./config.js";
import { mineSave, persistMineSave, registerSimFlushHook, startMineRun } from "./storage.js";

export const mineSim = {
  elapsed: 0,
  shafts: [],
  elevator: {
    y: 0,
    prevY: 0,
    state: "idle_top",
    targetShaft: -1,
    loadKg: 0,
    loadValue: 0,
    batchRemainingKg: 0,
    timer: 0,
    gearAngle: 0,
    direction: 0
  },
  surfaceOreKg: 0,
  surfaceOreValue: 0,
  carts: [],
  managers: {
    shaft: { active: 0, cooldown: 0 },
    elevator: { active: 0, cooldown: 0 },
    warehouse: { active: 0, cooldown: 0 }
  },
  events: [],
  popups: [],
  cashPerSec: 0,
  recentCashBucket: 0,
  recentCashTimer: 0,
  pendingCompletionModal: false,
  lastClearStars: 0
};

registerSimFlushHook(() => {
  if (mineSim.shafts.length === 0 || mineSim.shafts.length !== mineSave.shafts.length) return;
  for (let i = 0; i < mineSim.shafts.length; i++) {
    const sh = mineSim.shafts[i];
    mineSave.shaftRemainingKg[i] = Math.max(0, sh.remainingKg);
    mineSave.shaftStoredKg[i] = Math.max(0, sh.storedKg);
    mineSave.shaftCleared[i] = Boolean(sh.cleared);
    mineSave.shaftGeodeStage[i] = Math.max(0, Math.min(2, sh.geodeStage || 0));
  }
  mineSave.surfaceOreKg = Math.max(0, mineSim.surfaceOreKg);
  mineSave.surfaceOreValue = mineSave.surfaceOreKg > 0 ? Math.max(0, mineSim.surfaceOreValue) : 0;
});

function makeWorker(slot, faceX = ROCK_FACE_START_X) {
  const dir = slot % 2 === 0 ? 1 : -1;
  const maxStart = Math.max(CHUTE_X + 0.75, faceX - 0.9);
  const startX = Math.min(maxStart, CHUTE_X + 0.75 + slot * 0.45);
  return {
    x: startX,
    phase: dir > 0 ? "to_face" : "mining",
    timer: slot * 0.4,
    carryKg: 0,
    stride: slot * 1.4
  };
}

function makeCart(slot) {
  return {
    x: CART_START_X + slot * 0.9,
    phase: "loading",
    timer: slot * 0.35,
    loadKg: 0,
    loadValue: 0,
    wheelAngle: 0
  };
}

export function addCrystalFragments(count) {
  const add = Math.max(0, Math.floor(Number(count) || 0));
  if (add <= 0) return;
  mineSave.crystalFragments = (mineSave.crystalFragments || 0) + add;
  while (mineSave.crystalFragments >= 5) {
    mineSave.crystalFragments -= 5;
    mineSave.crystals += 1;
    audio.playShaftClear();
    pushMinePopup(2.0, -3.0, 0.8, "💎 +1 CRISTAL FORMADO!", "#7dd3fc");
  }
}

function ensureActiveContract() {
  if (mineSave.mineCompletedNow) {
    mineSave.contract = null;
    return;
  }
  if (mineSave.contract) return;

  const mine = getMineDef(mineSave.currentMineIdx);
  const unlockedCount = mineSave.shafts.length;
  let remainingTotal = 0;
  let activeNotDepleted = 0;
  for (let i = 0; i < mine.shafts.length; i++) {
    const rem = i < unlockedCount
      ? (mineSim.shafts[i] ? mineSim.shafts[i].remainingKg : (mineSave.shaftRemainingKg[i] ?? mine.shafts[i].reserveKg))
      : mine.shafts[i].reserveKg;
    remainingTotal += rem;
    if (i < unlockedCount && rem > 0.05) activeNotDepleted++;
  }
  if (remainingTotal <= 1) return;

  const activeShaftIdx = Math.max(0, unlockedCount - 1);
  const refShaft = mine.shafts[activeShaftIdx];
  const canUpgrade =
    mineSave.shafts.some((lvl, idx) => lvl < mine.caps.shaftLvl && (mineSim.shafts[idx] ? !mineSim.shafts[idx].depleted : true)) ||
    mineSave.elevatorLevel < mine.caps.elevLvl ||
    mineSave.warehouseLevel < mine.caps.whLvl;

  const candidates = [];
  if (remainingTotal >= 40) {
    const rawKg = Math.round(refShaft.reserveKg * 0.42);
    const targetKg = Math.max(25, Math.min(Math.round(remainingTotal * 0.72), rawKg));
    candidates.push({
      type: "deliver_kg",
      label: `Refinar ${formatKg(targetKg)}`,
      target: targetKg
    });
  }
  if (canUpgrade) {
    candidates.push({
      type: "upgrade",
      label: "Fazer 3 melhorias",
      target: 3
    });
  }
  if (remainingTotal >= 75) {
    candidates.push({
      type: "geode",
      label: "Quebrar 1 geodo raro",
      target: 1
    });
  }
  if (activeNotDepleted > 0) {
    candidates.push({
      type: "clear_shaft",
      label: "Esgotar 1 veio",
      target: 1
    });
  }

  if (candidates.length === 0) return;
  const pick = candidates[mineSave.contractsDone % candidates.length];
  const rewardCash = Math.max(
    45,
    Math.round(Math.max(refShaft.clearBonus * 0.55, mine.starterCash * 2.1) * prestigeMultiplier(mineSave.crystals))
  );

  mineSave.contract = {
    type: pick.type,
    label: pick.label,
    target: pick.target,
    progress: 0,
    rewardCash,
    rewardFragments: 2
  };
}

function progressContract(type, amount = 1) {
  const c = mineSave.contract;
  if (!c || c.type !== type || mineSave.mineCompletedNow) return;
  c.progress = Math.min(c.target, c.progress + amount);
  if (c.progress >= c.target) {
    const reward = c.rewardCash;
    const frags = c.rewardFragments || 2;
    mineSave.cash += reward;
    mineSave.mineEarnedCash += reward;
    mineSave.lifetimeCash += reward;
    mineSave.contractsDone += 1;
    mineSave.contract = null;
    addCrystalFragments(frags);
    audio.playShaftClear();
    pushMinePopup(2.2, -1.6, 0.7, `📋 CONTRATO! +${formatMoney(reward)} +${frags}✦`, "#fbbf24");
    ensureActiveContract();
    persistMineSave();
  }
}

export function syncSimWithSave(forceRefresh = false) {
  const mine = getMineDef(mineSave.currentMineIdx);
  const lab = getLabBonuses(mineSave);
  const drillTier = mineSave.parts?.drill || 0;

  if (forceRefresh) {
    mineSim.shafts = [];
    mineSim.surfaceOreKg = Math.max(0, mineSave.surfaceOreKg || 0);
    mineSim.surfaceOreValue = mineSim.surfaceOreKg > 0 ? Math.max(0, mineSave.surfaceOreValue || 0) : 0;
  } else if (mineSim.shafts.length === 0 && mineSave.surfaceOreKg > 0) {
    mineSim.surfaceOreKg = Math.max(0, mineSave.surfaceOreKg || 0);
    mineSim.surfaceOreValue = Math.max(0, mineSave.surfaceOreValue || 0);
  }

  for (let i = 0; i < mineSave.shafts.length; i++) {
    const st = mine.shafts[i];
    if (!st) break;
    const stats = getShaftStats(mineSave, i, mineSim.managers.shaft.active > 0);
    if (!mineSim.shafts[i]) {
      const maxReserveKg = st.reserveKg;
      const rawRem = mineSave.shaftRemainingKg[i];
      const rem = Number.isFinite(rawRem) ? Math.max(0, Math.min(maxReserveKg, rawRem)) : maxReserveKg;
      const stored = Math.max(0, Number(mineSave.shaftStoredKg[i]) || 0);
      const progress = Math.max(0, Math.min(1, 1 - rem / maxReserveKg));
      const faceX = getShaftFaceX(progress);
      const depleted = rem <= 0.001;
      const geodeStage = Math.max(0, Math.min(2, Math.floor(Number(mineSave.shaftGeodeStage?.[i]) || 0)));
      mineSim.shafts[i] = {
        idx: i,
        y: -(i + 1) * SHAFT_SPACING,
        remainingKg: depleted ? 0 : rem,
        maxReserveKg,
        progress,
        faceX,
        visualFaceX: faceX,
        storedKg: stored,
        storedValue: stored * stats.unitVal,
        cleared: Boolean(mineSave.shaftCleared[i]) || depleted,
        depleted,
        drillSpin: i * 0.9,
        drillSpeedFactor: depleted ? 0 : 1,
        wallShake: 0,
        tapBoostTimer: 0,
        geodeStage,
        geodeActive: false,
        geodeTimer: 0,
        seismicTimer: 0,
        heat: 0,
        overheated: false,
        overheatTimer: 0,
        rockLayer: getShaftRockLayer(st, progress, drillTier, false, lab.penetrationBonus),
        workers: []
      };
    }
    const sh = mineSim.shafts[i];
    while (sh.workers.length < stats.workerCount) {
      sh.workers.push(makeWorker(sh.workers.length, sh.faceX));
      if (sh.depleted) {
        sh.workers[sh.workers.length - 1].phase = "rest";
      }
    }
  }
  if (mineSim.shafts.length > mineSave.shafts.length) {
    mineSim.shafts.length = mineSave.shafts.length;
  }

  const wh = getWarehouseStats(mineSave, mineSim.managers.warehouse.active > 0);
  while (mineSim.carts.length < wh.cartCount) {
    mineSim.carts.push(makeCart(mineSim.carts.length));
  }
  if (mineSim.carts.length > wh.cartCount) {
    mineSim.carts.length = wh.cartCount;
  }

  ensureActiveContract();
}

export function pushMinePopup(wx, wy, wz, text, color = "#fbbf24") {
  if (mineSim.popups.length > 28) mineSim.popups.shift();
  mineSim.popups.push({ wx, wy, wz, text, color, life: 1.1, maxLife: 1.1 });
}

export function pushMineEvent(type, x, y, z, color) {
  if (mineSim.events.length > 40) return;
  mineSim.events.push({ type, x, y, z, color });
}

function updateManagers(dt) {
  for (const key of Object.keys(mineSim.managers)) {
    const m = mineSim.managers[key];
    if (m.active > 0) m.active = Math.max(0, m.active - dt);
    if (m.cooldown > 0) m.cooldown = Math.max(0, m.cooldown - dt);
  }
}

function extractFromShaft(sh, st, stats, wantedKg) {
  if (!sh || sh.depleted || sh.remainingKg <= 0) return 0;
  let taken = Math.min(sh.remainingKg, Math.max(0, wantedKg));
  sh.remainingKg = Math.max(0, sh.remainingKg - taken);
  if (sh.remainingKg <= 0.05) {
    taken += sh.remainingKg;
    sh.remainingKg = 0;
  }

  sh.progress = Math.max(0, Math.min(1, 1 - sh.remainingKg / sh.maxReserveKg));
  sh.faceX = getShaftFaceX(sh.progress);
  mineSave.shaftRemainingKg[sh.idx] = sh.remainingKg;

  if (sh.remainingKg === 0 && !sh.cleared) {
    sh.depleted = true;
    sh.cleared = true;
    sh.geodeActive = false;
    sh.geodeTimer = 0;
    sh.heat = 0;
    sh.overheated = false;
    sh.overheatTimer = 0;
    mineSave.shaftCleared[sh.idx] = true;
    const clearBonus = Math.round(st.clearBonus * prestigeMultiplier(mineSave.crystals));
    mineSave.cash += clearBonus;
    mineSave.mineEarnedCash += clearBonus;
    mineSave.lifetimeCash += clearBonus;
    audio.playShaftClear();
    pushMineEvent("gold", sh.faceX - 0.3, sh.y + 1.1, 0.25, 0x34d399);
    pushMinePopup(sh.faceX - 0.8, sh.y + 2.35, 0.45, `✓ VEIO ESGOTADO! +${formatMoney(clearBonus)}`, "#34d399");
    progressContract("clear_shaft", 1);
    persistMineSave();
  }
  return taken;
}

function updateShafts(dt) {
  const mine = getMineDef(mineSave.currentMineIdx);
  const mgrShaft = mineSim.managers.shaft.active > 0;
  const lab = getLabBonuses(mineSave);
  const drillTier = mineSave.parts?.drill || 0;

  for (let i = 0; i < mineSim.shafts.length; i++) {
    const sh = mineSim.shafts[i];
    const st = mine.shafts[i];
    if (!st) continue;
    const stats = getShaftStats(mineSave, i, mgrShaft);

    sh.visualFaceX += (sh.faceX - sh.visualFaceX) * Math.min(1, dt * 8.5);
    if (sh.wallShake > 0) sh.wallShake = Math.max(0, sh.wallShake - dt * 4.5);
    if (sh.tapBoostTimer > 0) sh.tapBoostTimer = Math.max(0, sh.tapBoostTimer - dt);
    else sh.tapCombo = 0;
    if (sh.seismicTimer > 0) sh.seismicTimer = Math.max(0, sh.seismicTimer - dt);

    if (sh.overheated) {
      sh.overheatTimer = Math.max(0, sh.overheatTimer - dt);
      sh.heat = Math.max(0, (sh.overheatTimer / 4.5) * 100);
      if (sh.overheatTimer <= 0) {
        sh.overheated = false;
        sh.heat = 0;
      }
    } else if (sh.heat > 0) {
      sh.heat = Math.max(0, sh.heat - dt * 18);
    }

    sh.rockLayer = getShaftRockLayer(st, sh.progress, drillTier, sh.seismicTimer > 0, lab.penetrationBonus);

    const dropX = CHUTE_X + 0.55;
    const swingX = Math.max(CHUTE_X + 0.95, sh.faceX - 1.15);
    const walkSpd = 2.2 + Math.min(1.6, stats.lvl * 0.04);

    if (!sh.depleted) {
      const hardMult = sh.rockLayer.hardnessMult * (sh.seismicTimer > 0 ? 1.45 : 1.0);
      const tapMult = sh.tapBoostTimer > 0 && !sh.overheated ? 1.75 : 1.0;
      const boost = hardMult * tapMult;

      sh.drillSpeedFactor += (Math.max(0.28, hardMult) - sh.drillSpeedFactor) * Math.min(1, dt * 6.0);
      sh.drillSpin += dt * (4.5 + Math.min(8, stats.lvl * 0.15)) * (mgrShaft ? 1.75 : 1.0) * tapMult * sh.drillSpeedFactor;

      const drillTaken = extractFromShaft(sh, st, stats, stats.kgPerSec * 0.42 * boost * dt);
      if (drillTaken > 0) {
        sh.storedKg += drillTaken;
        sh.storedValue += drillTaken * stats.unitVal;
      }

      if (sh.rockLayer.isBlocked && Math.random() < dt * 2.2) {
        pushMineEvent("spark", sh.faceX - 0.18, sh.y + 0.95, 0.15, 0xf43f5e);
      }

      // Geode spawn milestones
      if (!sh.depleted && !sh.geodeActive && sh.geodeStage < 2) {
        const milestone = sh.geodeStage === 0 ? 0.35 : 0.72;
        if (sh.progress >= milestone) {
          sh.geodeStage += 1;
          mineSave.shaftGeodeStage[i] = sh.geodeStage;
          sh.geodeActive = true;
          sh.geodeTimer = 20 + lab.geodeDurBonus;
          audio.playGeode();
          pushMineEvent("spark", sh.faceX - 0.3, sh.y + 1.5, 0.4, 0x38bdf8);
          pushMinePopup(sh.faceX - 0.9, sh.y + 2.45, 0.45, "💠 GEODO RARO! TOQUE!", "#7dd3fc");
        }
      }
      if (sh.geodeActive) {
        sh.geodeTimer = Math.max(0, sh.geodeTimer - dt);
        if (sh.geodeTimer <= 0) sh.geodeActive = false;
      }

      for (let wIdx = 0; wIdx < sh.workers.length; wIdx++) {
        const w = sh.workers[wIdx];
        const stopX = Math.max(dropX + 0.25, swingX - wIdx * 0.42);
        if (w.phase === "rest") {
          w.phase = "to_face";
        }
        if (w.phase === "to_face") {
          w.x += walkSpd * dt;
          w.stride += walkSpd * dt * 4.5;
          if (w.x >= stopX) {
            w.x = stopX;
            w.phase = "mining";
            w.timer = 0;
          }
        } else if (w.phase === "mining") {
          w.x += (stopX - w.x) * Math.min(1, dt * 6.0);
          w.timer += dt * (mgrShaft ? 1.65 : 1.0) * boost;
          w.stride += dt * 11 * Math.max(0.55, hardMult) * tapMult;
          if (Math.random() < dt * 2.2 * tapMult) {
            pushMineEvent("spark", sh.faceX - 0.18, sh.y + 0.95, 0.15, sh.rockLayer.isBlocked ? 0xfb7185 : st.emissiveHex);
          }
          if (w.timer >= 1.35) {
            const wanted = (stats.kgPerSec * 0.58 * 2.6 * hardMult) / sh.workers.length;
            const got = extractFromShaft(sh, st, stats, wanted);
            if (got > 0) {
              w.carryKg = got;
              w.phase = "to_chute";
            } else {
              w.carryKg = 0;
              w.phase = "rest";
            }
          }
        } else {
          w.x -= walkSpd * 0.95 * dt;
          w.stride += walkSpd * dt * 4.2;
          if (w.x <= dropX) {
            w.x = dropX;
            const val = w.carryKg * stats.unitVal;
            sh.storedKg += w.carryKg;
            sh.storedValue += val;
            w.carryKg = 0;
            w.phase = sh.depleted ? "rest" : "to_face";
          }
        }
      }
    } else {
      sh.drillSpeedFactor = Math.max(0, sh.drillSpeedFactor - dt * 1.8);
      sh.drillSpin += dt * (4.5 + Math.min(8, stats.lvl * 0.15)) * sh.drillSpeedFactor;
      sh.geodeActive = false;

      for (let wIdx = 0; wIdx < sh.workers.length; wIdx++) {
        const w = sh.workers[wIdx];
        if (w.carryKg > 0 && w.phase !== "to_chute") {
          w.phase = "to_chute";
        }
        if (w.phase === "to_chute") {
          w.x -= walkSpd * 0.95 * dt;
          w.stride += walkSpd * dt * 4.2;
          if (w.x <= dropX) {
            w.x = dropX;
            const val = w.carryKg * stats.unitVal;
            sh.storedKg += w.carryKg;
            sh.storedValue += val;
            w.carryKg = 0;
            w.phase = "rest";
          }
        } else {
          w.phase = "rest";
          w.stride += dt * 2.2;
        }
      }
    }

    mineSave.shaftStoredKg[i] = sh.storedKg;
  }
}

function findNextShaftWithOre(fromIdx = -1) {
  let best = -1;
  let bestWeight = 0;
  for (let i = mineSim.shafts.length - 1; i >= 0; i--) {
    if (i <= fromIdx) continue;
    const sh = mineSim.shafts[i];
    const minKg = sh.depleted ? 0.01 : 0.5;
    if (sh.storedKg >= minKg) {
      const score = sh.storedValue + (i === mineSim.shafts.length - 1 ? 5 : 0) + (sh.depleted ? 10 : 0);
      if (score > bestWeight) {
        bestWeight = score;
        best = i;
      }
    }
  }
  if (best !== -1) return best;
  for (let i = mineSim.shafts.length - 1; i >= 0; i--) {
    const sh = mineSim.shafts[i];
    if (sh.storedKg >= (sh.depleted ? 0.01 : 0.5)) return i;
  }
  return -1;
}

function startElevatorLoading(elev, stats) {
  const sh = mineSim.shafts[elev.targetShaft];
  elev.batchRemainingKg = sh ? Math.min(sh.storedKg, Math.max(0, stats.capacityKg - elev.loadKg)) : 0;
  elev.state = "loading";
  elev.timer = 0;
}

function updateElevator(dt) {
  const elev = mineSim.elevator;
  const stats = getElevatorStats(mineSave, mineSim.managers.elevator.active > 0);
  elev.prevY = elev.y;

  if (elev.state === "idle_top") {
    elev.direction = 0;
    const targetIdx = findNextShaftWithOre(-1);
    if (targetIdx !== -1) {
      elev.targetShaft = targetIdx;
      elev.state = "moving_down";
    }
  } else if (elev.state === "moving_down") {
    const destY = mineSim.shafts[elev.targetShaft]?.y ?? -SHAFT_SPACING;
    elev.direction = -1;
    elev.y -= stats.speed * dt;
    if (elev.y <= destY) {
      elev.y = destY;
      startElevatorLoading(elev, stats);
    }
  } else if (elev.state === "loading") {
    elev.direction = 0;
    const sh = mineSim.shafts[elev.targetShaft];
    if (sh && elev.batchRemainingKg > 0.005 && sh.storedKg > 0.005 && elev.loadKg < stats.capacityKg - 0.01) {
      const takeKg = Math.min(elev.batchRemainingKg, sh.storedKg, stats.capacityKg - elev.loadKg, stats.loadRateKgSec * dt);
      const ratio = sh.storedKg > 0 ? takeKg / sh.storedKg : 0;
      const takeVal = sh.storedValue * ratio;
      sh.storedKg -= takeKg;
      sh.storedValue -= takeVal;
      if (sh.storedKg <= 0.02) {
        if (sh.depleted && sh.storedKg > 0) {
          elev.loadKg += sh.storedKg;
          elev.loadValue += sh.storedValue;
        }
        sh.storedKg = 0;
        sh.storedValue = 0;
      }
      elev.batchRemainingKg = Math.max(0, elev.batchRemainingKg - takeKg);
      elev.loadKg += takeKg;
      elev.loadValue += takeVal;
    } else {
      if (elev.loadKg < stats.capacityKg * 0.95) {
        let upper = -1;
        for (let j = elev.targetShaft - 1; j >= 0; j--) {
          const upSh = mineSim.shafts[j];
          if (upSh.storedKg >= (upSh.depleted ? 0.01 : 0.6)) {
            upper = j;
            break;
          }
        }
        if (upper !== -1) {
          elev.targetShaft = upper;
          elev.state = "moving_up_stop";
          return;
        }
      }
      elev.batchRemainingKg = 0;
      elev.state = "moving_up";
    }
  } else if (elev.state === "moving_up_stop") {
    const destY = mineSim.shafts[elev.targetShaft]?.y ?? -SHAFT_SPACING;
    elev.direction = 1;
    elev.y += stats.speed * dt;
    if (elev.y >= destY) {
      elev.y = destY;
      startElevatorLoading(elev, stats);
    }
  } else if (elev.state === "moving_up") {
    elev.direction = 1;
    elev.y += stats.speed * dt;
    if (elev.y >= 0) {
      elev.y = 0;
      elev.state = "unloading";
      elev.timer = 0;
      audio.playElevatorDing();
    }
  } else if (elev.state === "unloading") {
    elev.direction = 0;
    if (elev.loadKg > 0.05) {
      const dropKg = Math.min(elev.loadKg, stats.loadRateKgSec * 1.45 * dt);
      const ratio = elev.loadKg > 0 ? dropKg / elev.loadKg : 1;
      const dropVal = elev.loadValue * ratio;
      elev.loadKg -= dropKg;
      elev.loadValue -= dropVal;
      mineSim.surfaceOreKg += dropKg;
      mineSim.surfaceOreValue += dropVal;
    } else {
      if (elev.loadKg > 0) {
        mineSim.surfaceOreKg += elev.loadKg;
        mineSim.surfaceOreValue += elev.loadValue;
      }
      elev.loadKg = 0;
      elev.loadValue = 0;
      elev.batchRemainingKg = 0;
      elev.timer += dt;
      if (elev.timer >= 0.08) {
        elev.state = "idle_top";
      }
    }
  }

  const dy = elev.y - elev.prevY;
  elev.gearAngle += dy * 1.35;
}

function updateCarts(dt) {
  const wh = getWarehouseStats(mineSave, mineSim.managers.warehouse.active > 0);
  const totalReserve = getMineTotalReserveKg(mineSave.currentMineIdx);

  for (let i = 0; i < mineSim.carts.length; i++) {
    const c = mineSim.carts[i];
    if (c.phase === "loading") {
      if (mineSim.surfaceOreKg > 0.005) {
        const takeKg = Math.min(mineSim.surfaceOreKg, wh.cartCapKg - c.loadKg, wh.cartCapKg * 1.75 * dt);
        const ratio = mineSim.surfaceOreKg > 0 ? takeKg / mineSim.surfaceOreKg : 0;
        const takeVal = mineSim.surfaceOreValue * ratio;
        mineSim.surfaceOreKg -= takeKg;
        mineSim.surfaceOreValue -= takeVal;
        if (mineSim.surfaceOreKg <= 0.01) {
          c.loadKg += mineSim.surfaceOreKg;
          c.loadValue += mineSim.surfaceOreValue;
          mineSim.surfaceOreKg = 0;
          mineSim.surfaceOreValue = 0;
        }
        c.loadKg += takeKg;
        c.loadValue += takeVal;
        if (c.loadKg >= wh.cartCapKg * 0.96 || mineSim.surfaceOreKg <= 0.02) {
          c.phase = "to_refinery";
        }
      } else if (c.loadKg > 0.005) {
        c.phase = "to_refinery";
      }
    } else if (c.phase === "to_refinery") {
      c.x += wh.cartSpeed * dt;
      c.wheelAngle -= wh.cartSpeed * dt * 2.5;
      if (c.x >= CART_END_X) {
        c.x = CART_END_X;
        const deliveredLoad = c.loadKg;
        const earned = Math.max(1, Math.round(c.loadValue * wh.saleMult));
        mineSave.cash += earned;
        mineSave.mineEarnedCash += earned;
        mineSave.lifetimeCash += earned;
        mineSave.deliveredKg = Math.min(totalReserve, mineSave.deliveredKg + deliveredLoad);
        mineSim.recentCashBucket += earned;
        c.loadKg = 0;
        c.loadValue = 0;
        c.phase = "to_chute";
        audio.playCash();
        pushMinePopup(CART_END_X + 0.6, 2.35, 0.4, `+${formatMoney(earned)}`, "#34d399");
        pushMineEvent("gold", CART_END_X + 0.8, 1.9, 0.2, 0xfbbf24);
        progressContract("deliver_kg", deliveredLoad);
      }
    } else {
      c.x -= wh.cartSpeed * 1.15 * dt;
      c.wheelAngle += wh.cartSpeed * 1.15 * dt * 2.5;
      if (c.x <= CART_START_X) {
        c.x = CART_START_X;
        c.phase = "loading";
      }
    }
  }
}

export function getMineMissionStatus() {
  const mineIdx = mineSave.currentMineIdx;
  const mine = getMineDef(mineIdx);
  const totalShafts = mine.shafts.length;
  const unlockedCount = mineSave.shafts.length;
  const totalReserveKg = getMineTotalReserveKg(mineIdx);

  let depletedCount = 0;
  let remainingSum = 0;
  let shaftTransit = 0;

  for (let i = 0; i < totalShafts; i++) {
    const st = mine.shafts[i];
    if (i < unlockedCount) {
      const sh = mineSim.shafts[i];
      const rem = sh ? sh.remainingKg : Math.max(0, Number(mineSave.shaftRemainingKg[i] ?? st.reserveKg));
      const stored = sh ? sh.storedKg : Math.max(0, Number(mineSave.shaftStoredKg[i] || 0));
      const workersCarry = sh ? sh.workers.reduce((acc, w) => acc + (w.carryKg || 0), 0) : 0;
      if (rem <= 0.001 || (sh && sh.depleted) || mineSave.shaftCleared[i]) {
        depletedCount++;
      }
      remainingSum += rem;
      shaftTransit += stored + workersCarry;
    } else {
      remainingSum += st.reserveKg;
    }
  }

  const cartTransit = mineSim.carts.reduce((acc, c) => acc + (c.loadKg || 0), 0);
  const inTransitKg = Math.max(0, mineSim.surfaceOreKg + mineSim.elevator.loadKg + shaftTransit + cartTransit);
  const extractedKg = Math.max(0, totalReserveKg - remainingSum);
  const deliveredKg = mineSave.mineCompletedNow
    ? totalReserveKg
    : Math.max(0, Math.min(totalReserveKg, extractedKg - inTransitKg));
  const progressPct = totalReserveKg > 0 ? Math.min(100, Math.max(0, (deliveredKg / totalReserveKg) * 100)) : 0;

  const nextShaft = unlockedCount < totalShafts ? mine.shafts[unlockedCount] : null;
  const isFreeUnlockAvailable = Boolean(
    nextShaft &&
    depletedCount === unlockedCount &&
    inTransitKg <= 0.15 &&
    mineSave.cash < nextShaft.unlockCost
  );
  const effectiveUnlockCost = nextShaft ? (isFreeUnlockAvailable ? 0 : nextShaft.unlockCost) : 0;
  const isComplete = Boolean(
    mineSave.mineCompletedNow ||
    (unlockedCount === totalShafts && depletedCount === totalShafts && inTransitKg <= 0.15)
  );
  const nextMineDef = getMineDef(mineIdx + 1);

  let nextActionText = "";
  if (isComplete) {
    nextActionText = `Mina concluída! Avance para ${nextMineDef.isAbyssal ? nextMineDef.name : `a Mina ${nextMineDef.id}`}.`;
  } else if (isFreeUnlockAvailable) {
    nextActionText = `Veios esgotados! Libere o Poço ${nextShaft.id} gratuitamente.`;
  } else if (nextShaft && mineSave.cash >= nextShaft.unlockCost) {
    nextActionText = `Escave o Poço ${nextShaft.id} (${nextShaft.oreName}) por ${formatMoney(nextShaft.unlockCost)}!`;
  } else if (depletedCount < unlockedCount) {
    const blocked = mineSim.shafts.find((s) => !s.depleted && s.rockLayer?.isBlocked);
    if (blocked) {
      nextActionText = `Poço ${blocked.idx + 1} em ${blocked.rockLayer.zoneName}: evolua Broca T${blocked.rockLayer.reqTier} ou use 🧨!`;
    } else {
      nextActionText = `Esgote os poços ativos (${depletedCount}/${unlockedCount} concluídos).`;
    }
  } else if (inTransitKg > 0.15) {
    nextActionText = "Aguardando entrega final do minério à refinaria...";
  } else {
    nextActionText = `Colete lucro para liberar o Poço ${nextShaft?.id || totalShafts}.`;
  }

  return {
    mine,
    mineIdx,
    totalMines: CAMPAIGN_MINE_COUNT,
    unlockedCount,
    totalShafts,
    depletedCount,
    totalReserveKg,
    extractedKg,
    deliveredKg,
    inTransitKg,
    progressPct,
    isFreeUnlockAvailable,
    nextShaft,
    effectiveUnlockCost,
    isComplete,
    hasNextMine: true,
    nextMineDef,
    nextActionText
  };
}

export function updateMineSim(dt) {
  syncSimWithSave();
  mineSim.elapsed += dt;
  if (!mineSave.mineCompletedNow) {
    mineSave.mineElapsedSec += dt;
  }

  const seismicCfg = getSeismicConfig(mineSave);
  if (mineSave.seismicCharges < seismicCfg.maxCharges) {
    if (mineSave.seismicCooldown <= 0) {
      mineSave.seismicCooldown = seismicCfg.cooldownSec;
    }
    mineSave.seismicCooldown -= dt;
    if (mineSave.seismicCooldown <= 0) {
      mineSave.seismicCharges = Math.min(seismicCfg.maxCharges, mineSave.seismicCharges + 1);
      mineSave.seismicCooldown = mineSave.seismicCharges < seismicCfg.maxCharges ? seismicCfg.cooldownSec : 0;
    }
  } else {
    mineSave.seismicCooldown = 0;
  }

  updateManagers(dt);
  updateShafts(dt);
  updateElevator(dt);
  updateCarts(dt);

  for (let i = mineSim.popups.length - 1; i >= 0; i--) {
    const p = mineSim.popups[i];
    p.life -= dt;
    p.wy += dt * 1.45;
    if (p.life <= 0) mineSim.popups.splice(i, 1);
  }

  mineSim.recentCashTimer += dt;
  if (mineSim.recentCashTimer >= 1.5) {
    const instRate = mineSim.recentCashBucket / mineSim.recentCashTimer;
    mineSim.cashPerSec = mineSim.cashPerSec * 0.55 + instRate * 0.45;
    mineSim.recentCashBucket = 0;
    mineSim.recentCashTimer = 0;
  }

  if (!mineSave.mineCompletedNow) {
    const status = getMineMissionStatus();
    if (status.unlockedCount === status.totalShafts && status.depletedCount === status.totalShafts && status.inTransitKg <= 0.15) {
      const mine = status.mine;
      mineSim.surfaceOreKg = 0;
      mineSim.surfaceOreValue = 0;
      mineSim.elevator.loadKg = 0;
      mineSim.elevator.loadValue = 0;
      mineSim.elevator.batchRemainingKg = 0;
      for (const sh of mineSim.shafts) {
        sh.storedKg = 0;
        sh.storedValue = 0;
      }
      for (const c of mineSim.carts) {
        c.loadKg = 0;
        c.loadValue = 0;
      }

      const metGoal = mineSave.contractsDone >= 2 || mineSave.mineElapsedSec <= mine.targetSec;
      const stars = 1 + (metGoal ? 1 : 0) + (!mineSave.usedBailout && metGoal ? 1 : 0);
      mineSave.mineStars[mineSave.currentMineIdx] = Math.max(mineSave.mineStars[mineSave.currentMineIdx] || 0, stars);
      mineSim.lastClearStars = stars;

      mineSave.deliveredKg = status.totalReserveKg;
      mineSave.mineCompletedNow = true;
      mineSave.contract = null;
      if (!mineSave.mineRewardClaimed) {
        mineSave.crystals += mine.rewardCrystals;
        if (!mineSave.completedMines.includes(mineSave.currentMineIdx)) {
          mineSave.completedMines.push(mineSave.currentMineIdx);
          mineSave.completedMines.sort((a, b) => a - b);
        }
        mineSave.unlockedMineIdx = Math.max(mineSave.unlockedMineIdx, mineSave.currentMineIdx + 1);
        mineSave.mineRewardClaimed = true;
      }
      mineSim.pendingCompletionModal = true;
      audio.playVictory();
      persistMineSave();
    }
  }
}

export function triggerSeismicBlast(shaftIdx = -1) {
  if (mineSave.seismicCharges <= 0) return false;
  const mine = getMineDef(mineSave.currentMineIdx);

  let targetIdx = shaftIdx;
  if (targetIdx < 0 || targetIdx >= mineSim.shafts.length || mineSim.shafts[targetIdx]?.depleted) {
    targetIdx = -1;
    for (let i = mineSim.shafts.length - 1; i >= 0; i--) {
      if (!mineSim.shafts[i].depleted && mineSim.shafts[i].rockLayer?.isBlocked) {
        targetIdx = i;
        break;
      }
    }
    if (targetIdx === -1) {
      for (let i = mineSim.shafts.length - 1; i >= 0; i--) {
        if (!mineSim.shafts[i].depleted) {
          targetIdx = i;
          break;
        }
      }
    }
  }

  if (targetIdx === -1) return false;
  const sh = mineSim.shafts[targetIdx];
  const st = mine.shafts[targetIdx];
  if (!sh || !st || sh.depleted || sh.remainingKg <= 0) return false;

  const cfg = getSeismicConfig(mineSave);
  const stats = getShaftStats(mineSave, targetIdx, mineSim.managers.shaft.active > 0);
  mineSave.seismicCharges -= 1;
  if (mineSave.seismicCooldown <= 0) {
    mineSave.seismicCooldown = cfg.cooldownSec;
  }

  sh.seismicTimer = cfg.buffDurSec;
  sh.wallShake = 1.4;
  sh.overheated = false;
  sh.overheatTimer = 0;
  sh.heat = 0;

  const wanted = Math.max(12, sh.maxReserveKg * cfg.blastPct);
  const got = extractFromShaft(sh, st, stats, wanted);
  if (got > 0) {
    sh.storedKg += got;
    sh.storedValue += got * stats.unitVal;
  }

  audio.playBlast();
  pushMineEvent("spark", sh.faceX - 0.25, sh.y + 1.1, 0.3, 0xf97316);
  pushMinePopup(sh.faceX - 0.9, sh.y + 2.3, 0.45, `🧨 ROCHA RACHADA! +${formatKg(got)}`, "#fb923c");
  persistMineSave();
  return true;
}

export function tapShaft(idx) {
  const sh = mineSim.shafts[idx];
  const mine = getMineDef(mineSave.currentMineIdx);
  const st = mine.shafts[idx];
  if (!sh || !st) return false;

  if (sh.geodeActive) {
    sh.geodeActive = false;
    sh.geodeTimer = 0;
    const lab = getLabBonuses(mineSave);
    const bonusCash = Math.max(15, Math.round(st.clearBonus * 0.22 * lab.geodeCashMult * prestigeMultiplier(mineSave.crystals)));
    const frags = 1 + lab.geodeExtraFrags;
    mineSave.cash += bonusCash;
    mineSave.mineEarnedCash += bonusCash;
    mineSave.lifetimeCash += bonusCash;
    addCrystalFragments(frags);
    progressContract("geode", 1);
    audio.playGeode();
    pushMineEvent("gold", sh.faceX - 0.3, sh.y + 1.5, 0.4, 0x38bdf8);
    pushMinePopup(sh.faceX - 0.9, sh.y + 2.35, 0.45, `💠 +${formatMoney(bonusCash)} +${frags}✦`, "#38bdf8");
    persistMineSave();
    return true;
  }

  if (sh.depleted || sh.remainingKg <= 0) {
    pushMinePopup(sh.faceX - 0.8, sh.y + 2.1, 0.4, "✓ Veio já esgotado!", "#34d399");
    return false;
  }

  if (sh.overheated) {
    pushMinePopup(sh.faceX - 0.9, sh.y + 2.15, 0.4, `🌡️ Resfriando (${Math.ceil(sh.overheatTimer)}s)...`, "#fb7185");
    return false;
  }

  sh.heat = Math.min(100, sh.heat + 16);
  if (sh.heat >= 100) {
    sh.overheated = true;
    sh.overheatTimer = 4.5;
  }

  const lab = getLabBonuses(mineSave);
  const layer = getShaftRockLayer(st, sh.progress, mineSave.parts?.drill || 0, sh.seismicTimer > 0, lab.penetrationBonus);
  const stats = getShaftStats(mineSave, idx, mineSim.managers.shaft.active > 0);
  const wanted = Math.max(0.4, stats.kgPerSec * 0.55 * layer.hardnessMult);
  const gotKg = extractFromShaft(sh, st, stats, wanted);
  if (gotKg <= 0) return false;

  sh.storedKg += gotKg;
  sh.storedValue += gotKg * stats.unitVal;
  sh.tapBoostTimer = 2.2;
  sh.tapCombo = Math.min(5, (sh.tapCombo || 0) + 1);
  sh.wallShake = 1.0;
  if (sh.tapCombo >= 3) {
    const extra = extractFromShaft(sh, st, stats, wanted * 0.25 * (sh.tapCombo - 2));
    if (extra > 0) {
      sh.storedKg += extra;
      sh.storedValue += extra * stats.unitVal;
    }
  }
  audio.playPickaxe();
  pushMineEvent("spark", sh.faceX - 0.2, sh.y + 1.0, 0.25, layer.isBlocked ? 0xfb7185 : st.emissiveHex);
  pushMinePopup(sh.faceX - 1.1, sh.y + 2.2, 0.4, `⛏ +${formatMoney(gotKg * stats.unitVal)}${sh.tapCombo >= 3 ? ` ×${sh.tapCombo}` : ""}`, "#fbbf24");
  if (sh.overheated) {
    pushMinePopup(sh.faceX - 1.0, sh.y + 2.75, 0.45, "🔥 SUPERAQUECEU! 4.5s", "#fb7185");
  }
  return true;
}

export function buyShaftLevel(idx, mode = 1) {
  const mine = getMineDef(mineSave.currentMineIdx);
  const st = mine.shafts[idx];
  if (!st || idx >= mineSave.shafts.length) return false;
  if (mineSim.shafts[idx]?.depleted) return false;
  const batch = calcUpgradeBatch(st.baseCost, 1.22, mineSave.shafts[idx], mine.caps.shaftLvl, mode, mineSave.cash);
  if (batch.atCap || batch.count <= 0 || mineSave.cash < batch.totalCost) return false;
  mineSave.cash -= batch.totalCost;
  mineSave.shafts[idx] += batch.count;
  progressContract("upgrade", batch.count);
  persistMineSave();
  syncSimWithSave();
  audio.playUpgrade();
  return true;
}

export function unlockNextShaft() {
  const mission = getMineMissionStatus();
  const nextIdx = mineSave.shafts.length;
  const st = mission.nextShaft;
  if (!st) return false;
  const cost = mission.effectiveUnlockCost;
  if (mineSave.cash < cost) return false;

  if (cost === 0 && st.unlockCost > 0) {
    mineSave.usedBailout = true;
  }

  mineSave.cash -= cost;
  mineSave.shafts.push(1);
  mineSave.shaftRemainingKg.push(st.reserveKg);
  mineSave.shaftStoredKg.push(0);
  mineSave.shaftCleared.push(false);
  mineSave.shaftGeodeStage.push(0);
  persistMineSave();
  syncSimWithSave();
  audio.playManagerPower();
  const msg = cost === 0 ? `🎁 ${st.name} Liberado!` : `🔓 ${st.name}!`;
  pushMinePopup(2.0, -(nextIdx + 1) * SHAFT_SPACING + 2.4, 0.5, msg, "#38bdf8");
  return true;
}

export function buyElevatorLevel(mode = 1) {
  const mine = getMineDef(mineSave.currentMineIdx);
  const batch = calcUpgradeBatch(mine.elevBaseCost, 1.24, mineSave.elevatorLevel, mine.caps.elevLvl, mode, mineSave.cash);
  if (batch.atCap || batch.count <= 0 || mineSave.cash < batch.totalCost) return false;
  mineSave.cash -= batch.totalCost;
  mineSave.elevatorLevel += batch.count;
  progressContract("upgrade", batch.count);
  persistMineSave();
  audio.playUpgrade();
  return true;
}

export function buyWarehouseLevel(mode = 1) {
  const mine = getMineDef(mineSave.currentMineIdx);
  const batch = calcUpgradeBatch(mine.whBaseCost, 1.24, mineSave.warehouseLevel, mine.caps.whLvl, mode, mineSave.cash);
  if (batch.atCap || batch.count <= 0 || mineSave.cash < batch.totalCost) return false;
  mineSave.cash -= batch.totalCost;
  mineSave.warehouseLevel += batch.count;
  progressContract("upgrade", batch.count);
  persistMineSave();
  syncSimWithSave();
  audio.playUpgrade();
  return true;
}

export function buyPartTier(partKey) {
  const def = PARTS_DEFS.find((p) => p.key === partKey);
  if (!def) return false;
  const mine = getMineDef(mineSave.currentMineIdx);
  const capTier = Math.min(def.maxTier, mine.caps.partTier);
  const tier = mineSave.parts[partKey] || 0;
  if (tier >= capTier) return false;
  const cost = getPartCost(def, tier, mineSave.currentMineIdx);
  if (mineSave.cash < cost) return false;
  mineSave.cash -= cost;
  mineSave.parts[partKey] = tier + 1;
  progressContract("upgrade", 1);
  persistMineSave();
  audio.playManagerPower();
  return true;
}

export function buyLabTech(key) {
  const def = LAB_DEFS.find((d) => d.key === key);
  if (!def) return false;
  const lvl = mineSave.lab?.[key] || 0;
  if (lvl >= def.maxLvl) return false;
  const cost = getLabCost(def, lvl);
  if (mineSave.crystals < cost) return false;
  mineSave.crystals -= cost;
  mineSave.lab[key] = lvl + 1;
  if (key === "seismic") {
    const cfg = getSeismicConfig(mineSave);
    mineSave.seismicCharges = Math.min(cfg.maxCharges, (mineSave.seismicCharges || 0) + 1);
    if (mineSave.seismicCharges >= cfg.maxCharges) mineSave.seismicCooldown = 0;
  }
  audio.playManagerPower();
  persistMineSave();
  return true;
}

export function hireOrTriggerManager(key) {
  const def = MANAGER_DEFS.find((m) => m.key === key);
  if (!def) return false;
  const hireCost = getManagerHireCost(def, mineSave.currentMineIdx);
  if (!mineSave.managers[key]) {
    if (mineSave.cash < hireCost) return false;
    mineSave.cash -= hireCost;
    mineSave.managers[key] = true;
    mineSim.managers[key].active = def.duration;
    mineSim.managers[key].cooldown = def.cooldown;
    persistMineSave();
    audio.playManagerPower();
    return true;
  }
  const t = mineSim.managers[key];
  if (t.active > 0 || t.cooldown > 0) return false;
  t.active = def.duration;
  t.cooldown = def.cooldown;
  audio.playManagerPower();
  return true;
}

function resetSimForMineSwitch() {
  mineSim.shafts = [];
  mineSim.carts = [];
  mineSim.events = [];
  mineSim.popups = [];
  mineSim.surfaceOreKg = 0;
  mineSim.surfaceOreValue = 0;
  mineSim.elevator.y = 0;
  mineSim.elevator.prevY = 0;
  mineSim.elevator.loadKg = 0;
  mineSim.elevator.loadValue = 0;
  mineSim.elevator.batchRemainingKg = 0;
  mineSim.elevator.state = "idle_top";
  mineSim.elevator.targetShaft = -1;
  mineSim.elevator.direction = 0;
  mineSim.elevator.timer = 0;
  mineSim.pendingCompletionModal = false;
  mineSim.lastClearStars = 0;
  mineSim.cashPerSec = 0;
  mineSim.recentCashBucket = 0;
  mineSim.recentCashTimer = 0;
  for (const k of Object.keys(mineSim.managers)) {
    mineSim.managers[k].active = 0;
    mineSim.managers[k].cooldown = 0;
  }
}

export function switchToMine(mineIdx) {
  const clamped = Math.max(0, Math.min(mineSave.unlockedMineIdx, Math.floor(Number(mineIdx) || 0)));
  startMineRun(clamped);
  resetSimForMineSwitch();
  syncSimWithSave(true);
  return clamped;
}

export function advanceToNextMine() {
  if (mineSave.currentMineIdx + 1 > mineSave.unlockedMineIdx) return false;
  switchToMine(mineSave.currentMineIdx + 1);
  return true;
}
