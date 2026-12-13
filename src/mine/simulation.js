import { audio } from "../core/audio.js";
import {
  CART_END_X,
  CART_START_X,
  CHUTE_X,
  MANAGER_DEFS,
  MINES,
  PARTS_DEFS,
  ROCK_FACE_START_X,
  SHAFT_SPACING,
  calcUpgradeBatch,
  formatMoney,
  getElevatorStats,
  getManagerHireCost,
  getMineDef,
  getMineTotalReserveKg,
  getPartCost,
  getShaftFaceX,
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
  pendingCompletionModal: false
};

registerSimFlushHook(() => {
  if (mineSim.shafts.length === 0 || mineSim.shafts.length !== mineSave.shafts.length) return;
  for (let i = 0; i < mineSim.shafts.length; i++) {
    const sh = mineSim.shafts[i];
    mineSave.shaftRemainingKg[i] = Math.max(0, sh.remainingKg);
    mineSave.shaftStoredKg[i] = Math.max(0, sh.storedKg);
    mineSave.shaftCleared[i] = Boolean(sh.cleared);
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

export function syncSimWithSave(forceRefresh = false) {
  const mine = getMineDef(mineSave.currentMineIdx);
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
}

export function pushMinePopup(wx, wy, wz, text, color = "#fbbf24") {
  if (mineSim.popups.length > 26) mineSim.popups.shift();
  mineSim.popups.push({ wx, wy, wz, text, color, life: 1.05, maxLife: 1.05 });
}

export function pushMineEvent(type, x, y, z, color) {
  if (mineSim.events.length > 36) return;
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
    mineSave.shaftCleared[sh.idx] = true;
    const clearBonus = Math.round(st.clearBonus * prestigeMultiplier(mineSave.crystals));
    mineSave.cash += clearBonus;
    mineSave.mineEarnedCash += clearBonus;
    mineSave.lifetimeCash += clearBonus;
    audio.playShaftClear();
    pushMineEvent("gold", sh.faceX - 0.3, sh.y + 1.1, 0.25, 0x34d399);
    pushMinePopup(sh.faceX - 0.8, sh.y + 2.35, 0.45, `✓ VEIO ESGOTADO! +${formatMoney(clearBonus)}`, "#34d399");
    persistMineSave();
  }
  return taken;
}

function updateShafts(dt) {
  const mine = getMineDef(mineSave.currentMineIdx);
  const mgrShaft = mineSim.managers.shaft.active > 0;

  for (let i = 0; i < mineSim.shafts.length; i++) {
    const sh = mineSim.shafts[i];
    const st = mine.shafts[i];
    if (!st) continue;
    const stats = getShaftStats(mineSave, i, mgrShaft);

    sh.visualFaceX += (sh.faceX - sh.visualFaceX) * Math.min(1, dt * 8.5);
    if (sh.wallShake > 0) sh.wallShake = Math.max(0, sh.wallShake - dt * 4.5);
    if (sh.tapBoostTimer > 0) sh.tapBoostTimer = Math.max(0, sh.tapBoostTimer - dt);

    const boost = sh.tapBoostTimer > 0 ? 2.2 : 1.0;
    const dropX = CHUTE_X + 0.55;
    const swingX = Math.max(CHUTE_X + 0.95, sh.faceX - 1.15);
    const walkSpd = (2.2 + Math.min(1.6, stats.lvl * 0.04)) * boost;

    if (!sh.depleted) {
      sh.drillSpeedFactor += (1 - sh.drillSpeedFactor) * Math.min(1, dt * 6.0);
      sh.drillSpin += dt * (4.5 + Math.min(8, stats.lvl * 0.15)) * (mgrShaft ? 1.8 : 1.0) * boost * sh.drillSpeedFactor;

      const drillTaken = extractFromShaft(sh, st, stats, stats.kgPerSec * 0.42 * boost * dt);
      if (drillTaken > 0) {
        sh.storedKg += drillTaken;
        sh.storedValue += drillTaken * stats.unitVal;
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
          w.timer += dt * (mgrShaft ? 1.7 : 1.0) * boost;
          w.stride += dt * 11 * boost;
          if (Math.random() < dt * 2.4 * boost) {
            pushMineEvent("spark", sh.faceX - 0.18, sh.y + 0.95, 0.15, st.emissiveHex);
          }
          if (w.timer >= 1.35) {
            const wanted = (stats.kgPerSec * 0.58 * 2.6) / sh.workers.length;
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
        const earned = Math.max(1, Math.round(c.loadValue * wh.saleMult));
        mineSave.cash += earned;
        mineSave.mineEarnedCash += earned;
        mineSave.lifetimeCash += earned;
        mineSave.deliveredKg = Math.min(totalReserve, mineSave.deliveredKg + c.loadKg);
        mineSim.recentCashBucket += earned;
        c.loadKg = 0;
        c.loadValue = 0;
        c.phase = "to_chute";
        audio.playCash();
        pushMinePopup(CART_END_X + 0.6, 2.35, 0.4, `+${formatMoney(earned)}`, "#34d399");
        pushMineEvent("gold", CART_END_X + 0.8, 1.9, 0.2, 0xfbbf24);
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
  const totalMines = MINES.length;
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
  const hasNextMine = mineIdx + 1 < totalMines;

  let nextActionText = "";
  if (isComplete) {
    nextActionText = hasNextMine
      ? `Mina 100% concluída! Avance para a Mina ${mineIdx + 2}.`
      : "Campanha 100% concluída! Todas as minas foram esgotadas.";
  } else if (isFreeUnlockAvailable) {
    nextActionText = `Veios esgotados! Libere o Poço ${nextShaft.id} gratuitamente.`;
  } else if (nextShaft && mineSave.cash >= nextShaft.unlockCost) {
    nextActionText = `Escave o Poço ${nextShaft.id} (${nextShaft.oreName}) por ${formatMoney(nextShaft.unlockCost)}!`;
  } else if (depletedCount < unlockedCount) {
    nextActionText = `Esgote os poços ativos (${depletedCount}/${unlockedCount} concluídos).`;
  } else if (inTransitKg > 0.15) {
    nextActionText = "Aguardando entrega final do minério à refinaria...";
  } else {
    nextActionText = `Colete lucro para liberar o Poço ${nextShaft?.id || totalShafts}.`;
  }

  return {
    mine,
    mineIdx,
    totalMines,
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
    hasNextMine,
    nextActionText
  };
}

export function updateMineSim(dt) {
  syncSimWithSave();
  mineSim.elapsed += dt;
  if (!mineSave.mineCompletedNow) {
    mineSave.mineElapsedSec += dt;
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

      mineSave.deliveredKg = status.totalReserveKg;
      mineSave.mineCompletedNow = true;
      if (!mineSave.mineRewardClaimed) {
        mineSave.crystals += mine.rewardCrystals;
        if (!mineSave.completedMines.includes(mineSave.currentMineIdx)) {
          mineSave.completedMines.push(mineSave.currentMineIdx);
          mineSave.completedMines.sort((a, b) => a - b);
        }
        if (mineSave.currentMineIdx + 1 < MINES.length && mineSave.unlockedMineIdx < mineSave.currentMineIdx + 1) {
          mineSave.unlockedMineIdx = mineSave.currentMineIdx + 1;
        }
        mineSave.mineRewardClaimed = true;
      }
      mineSim.pendingCompletionModal = true;
      audio.playVictory();
      persistMineSave();
    }
  }
}

export function tapShaft(idx) {
  const sh = mineSim.shafts[idx];
  const mine = getMineDef(mineSave.currentMineIdx);
  const st = mine.shafts[idx];
  if (!sh || !st) return false;
  if (sh.depleted || sh.remainingKg <= 0) {
    pushMinePopup(sh.faceX - 0.8, sh.y + 2.1, 0.4, "✓ Veio já esgotado!", "#34d399");
    return false;
  }
  const stats = getShaftStats(mineSave, idx, mineSim.managers.shaft.active > 0);
  const wanted = Math.max(1.2, stats.kgPerSec * 0.85);
  const gotKg = extractFromShaft(sh, st, stats, wanted);
  if (gotKg <= 0) return false;

  sh.storedKg += gotKg;
  sh.storedValue += gotKg * stats.unitVal;
  sh.tapBoostTimer = 3.0;
  sh.wallShake = 1.0;
  audio.playPickaxe();
  pushMineEvent("spark", sh.faceX - 0.2, sh.y + 1.0, 0.25, st.emissiveHex);
  pushMinePopup(sh.faceX - 1.1, sh.y + 2.2, 0.4, `⛏ +${formatMoney(gotKg * stats.unitVal)}`, "#fbbf24");
  return true;
}

export function buyShaftLevel(idx, mode = 1) {
  const mine = getMineDef(mineSave.currentMineIdx);
  const st = mine.shafts[idx];
  if (!st || idx >= mineSave.shafts.length) return false;
  if (mineSim.shafts[idx]?.depleted) return false;
  const batch = calcUpgradeBatch(st.baseCost, 1.15, mineSave.shafts[idx], mine.caps.shaftLvl, mode, mineSave.cash);
  if (batch.atCap || batch.count <= 0 || mineSave.cash < batch.totalCost) return false;
  mineSave.cash -= batch.totalCost;
  mineSave.shafts[idx] += batch.count;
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

  mineSave.cash -= cost;
  mineSave.shafts.push(1);
  mineSave.shaftRemainingKg.push(st.reserveKg);
  mineSave.shaftStoredKg.push(0);
  mineSave.shaftCleared.push(false);
  persistMineSave();
  syncSimWithSave();
  audio.playManagerPower();
  const msg = cost === 0 ? `🎁 ${st.name} Liberado!` : `🔓 ${st.name}!`;
  pushMinePopup(2.0, -(nextIdx + 1) * SHAFT_SPACING + 2.4, 0.5, msg, "#38bdf8");
  return true;
}

export function buyElevatorLevel(mode = 1) {
  const mine = getMineDef(mineSave.currentMineIdx);
  const batch = calcUpgradeBatch(mine.elevBaseCost, 1.16, mineSave.elevatorLevel, mine.caps.elevLvl, mode, mineSave.cash);
  if (batch.atCap || batch.count <= 0 || mineSave.cash < batch.totalCost) return false;
  mineSave.cash -= batch.totalCost;
  mineSave.elevatorLevel += batch.count;
  persistMineSave();
  audio.playUpgrade();
  return true;
}

export function buyWarehouseLevel(mode = 1) {
  const mine = getMineDef(mineSave.currentMineIdx);
  const batch = calcUpgradeBatch(mine.whBaseCost, 1.16, mineSave.warehouseLevel, mine.caps.whLvl, mode, mineSave.cash);
  if (batch.atCap || batch.count <= 0 || mineSave.cash < batch.totalCost) return false;
  mineSave.cash -= batch.totalCost;
  mineSave.warehouseLevel += batch.count;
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
  persistMineSave();
  audio.playManagerPower();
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
