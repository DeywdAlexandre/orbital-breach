import { audio } from "../core/audio.js";
import {
  CART_END_X,
  CART_START_X,
  CHUTE_X,
  DRILL_X,
  MANAGER_DEFS,
  PARTS_DEFS,
  ROCK_FACE_X,
  SHAFT_SPACING,
  STRATA,
  calcPrestigeGain,
  calcUpgradeBatch,
  formatMoney,
  getElevatorStats,
  getPartCost,
  getShaftStats,
  getWarehouseStats
} from "./config.js";
import { mineSave, persistMineSave, resetMineForPrestige } from "./storage.js";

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
  recentCashTimer: 0
};

function makeWorker(idx, slot) {
  const dir = slot % 2 === 0 ? 1 : -1;
  return {
    x: CHUTE_X + 1.4 + slot * 0.85,
    phase: dir > 0 ? "to_face" : "mining",
    timer: slot * 0.45,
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

export function syncSimWithSave() {
  for (let i = 0; i < mineSave.shafts.length; i++) {
    const stats = getShaftStats(mineSave, i, mineSim.managers.shaft.active > 0);
    if (!mineSim.shafts[i]) {
      mineSim.shafts[i] = {
        idx: i,
        y: -(i + 1) * SHAFT_SPACING,
        storedKg: 4,
        storedValue: 4 * stats.unitVal,
        drillSpin: i * 0.9,
        tapBoostTimer: 0,
        workers: []
      };
    }
    const sh = mineSim.shafts[i];
    while (sh.workers.length < stats.workerCount) {
      sh.workers.push(makeWorker(i, sh.workers.length));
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

function updateShafts(dt) {
  const mgrShaft = mineSim.managers.shaft.active > 0;
  for (let i = 0; i < mineSim.shafts.length; i++) {
    const sh = mineSim.shafts[i];
    const st = STRATA[i];
    const stats = getShaftStats(mineSave, i, mgrShaft);
    if (sh.tapBoostTimer > 0) sh.tapBoostTimer = Math.max(0, sh.tapBoostTimer - dt);

    const boost = sh.tapBoostTimer > 0 ? 2.2 : 1.0;
    sh.drillSpin += dt * (4.5 + Math.min(8, stats.lvl * 0.15)) * (mgrShaft ? 1.8 : 1.0) * boost;

    // Continuous auger extraction + worker hauling cycle
    const drillShare = stats.kgPerSec * 0.42 * boost * dt;
    sh.storedKg += drillShare;
    sh.storedValue += drillShare * stats.unitVal;

    const swingX = ROCK_FACE_X - 1.45;
    const dropX = CHUTE_X + 0.55;
    const walkSpd = (2.2 + Math.min(1.6, stats.lvl * 0.04)) * boost;

    for (let wIdx = 0; wIdx < sh.workers.length; wIdx++) {
      const w = sh.workers[wIdx];
      const stopX = swingX - wIdx * 0.52;
      if (w.phase === "to_face") {
        w.x += walkSpd * dt;
        w.stride += walkSpd * dt * 4.5;
        if (w.x >= stopX) {
          w.x = stopX;
          w.phase = "mining";
          w.timer = 0;
        }
      } else if (w.phase === "mining") {
        w.timer += dt * (mgrShaft ? 1.7 : 1.0) * boost;
        w.stride += dt * 11 * boost;
        if (Math.random() < dt * 2.4 * boost) {
          pushMineEvent("spark", ROCK_FACE_X - 0.55, sh.y + 0.9, 0.1, st.emissiveHex);
        }
        if (w.timer >= 1.45) {
          const tripYieldKg = (stats.kgPerSec * 0.58 * 2.8) / sh.workers.length;
          w.carryKg = tripYieldKg;
          w.phase = "to_chute";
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
          w.phase = "to_face";
        }
      }
    }
  }
}

function findNextShaftWithOre(fromIdx = -1) {
  let best = -1;
  let bestWeight = 0;
  for (let i = mineSim.shafts.length - 1; i >= 0; i--) {
    if (i <= fromIdx) continue;
    const sh = mineSim.shafts[i];
    if (sh.storedKg >= 0.5) {
      const score = sh.storedValue + (i === mineSim.shafts.length - 1 ? 5 : 0);
      if (score > bestWeight) {
        bestWeight = score;
        best = i;
      }
    }
  }
  if (best !== -1) return best;
  for (let i = mineSim.shafts.length - 1; i >= 0; i--) {
    if (mineSim.shafts[i].storedKg >= 0.5) return i;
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
    if (sh && elev.batchRemainingKg > 0.01 && sh.storedKg > 0.01 && elev.loadKg < stats.capacityKg - 0.01) {
      const takeKg = Math.min(elev.batchRemainingKg, sh.storedKg, stats.capacityKg - elev.loadKg, stats.loadRateKgSec * dt);
      const ratio = sh.storedKg > 0 ? takeKg / sh.storedKg : 0;
      const takeVal = sh.storedValue * ratio;
      sh.storedKg -= takeKg;
      sh.storedValue -= takeVal;
      if (sh.storedKg <= 0.02) {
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
          if (mineSim.shafts[j].storedKg >= 0.6) {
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
      const dropKg = Math.min(elev.loadKg, stats.loadRateKgSec * 1.4 * dt);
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
      if (elev.timer >= 0.1) {
        elev.state = "idle_top";
      }
    }
  }

  const dy = elev.y - elev.prevY;
  elev.gearAngle += dy * 1.35;
}

function updateCarts(dt) {
  const wh = getWarehouseStats(mineSave, mineSim.managers.warehouse.active > 0);
  for (let i = 0; i < mineSim.carts.length; i++) {
    const c = mineSim.carts[i];
    if (c.phase === "loading") {
      if (mineSim.surfaceOreKg > 0.1) {
        const takeKg = Math.min(mineSim.surfaceOreKg, wh.cartCapKg - c.loadKg, wh.cartCapKg * 1.6 * dt);
        const ratio = mineSim.surfaceOreKg > 0 ? takeKg / mineSim.surfaceOreKg : 0;
        const takeVal = mineSim.surfaceOreValue * ratio;
        mineSim.surfaceOreKg -= takeKg;
        mineSim.surfaceOreValue -= takeVal;
        c.loadKg += takeKg;
        c.loadValue += takeVal;
        if (c.loadKg >= wh.cartCapKg * 0.96 || mineSim.surfaceOreKg <= 0.1) {
          c.phase = "to_refinery";
        }
      } else if (c.loadKg > 0.05) {
        c.phase = "to_refinery";
      }
    } else if (c.phase === "to_refinery") {
      c.x += wh.cartSpeed * dt;
      c.wheelAngle -= wh.cartSpeed * dt * 2.5;
      if (c.x >= CART_END_X) {
        c.x = CART_END_X;
        const earned = Math.max(1, Math.round(c.loadValue * wh.saleMult));
        mineSave.cash += earned;
        mineSave.lifetimeCash += earned;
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

export function updateMineSim(dt) {
  syncSimWithSave();
  mineSim.elapsed += dt;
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
}

export function tapShaft(idx) {
  const sh = mineSim.shafts[idx];
  const st = STRATA[idx];
  if (!sh || !st) return;
  const stats = getShaftStats(mineSave, idx, mineSim.managers.shaft.active > 0);
  const burstKg = Math.max(1.2, stats.kgPerSec * 0.85);
  sh.storedKg += burstKg;
  sh.storedValue += burstKg * stats.unitVal;
  sh.tapBoostTimer = 3.0;
  audio.playPickaxe();
  pushMineEvent("spark", ROCK_FACE_X - 0.5, sh.y + 1.0, 0.25, st.emissiveHex);
  pushMinePopup(ROCK_FACE_X - 1.4, sh.y + 2.2, 0.4, `⛏ +${formatMoney(burstKg * stats.unitVal)}`, "#fbbf24");
}

export function buyShaftLevel(idx, mode = 1) {
  const st = STRATA[idx];
  if (!st || idx >= mineSave.shafts.length) return false;
  const batch = calcUpgradeBatch(st.baseCost, 1.15, mineSave.shafts[idx], mode, mineSave.cash);
  if (batch.count <= 0 || mineSave.cash < batch.totalCost) return false;
  mineSave.cash -= batch.totalCost;
  mineSave.shafts[idx] += batch.count;
  persistMineSave();
  syncSimWithSave();
  audio.playUpgrade();
  return true;
}

export function unlockNextShaft() {
  const nextIdx = mineSave.shafts.length;
  if (nextIdx >= STRATA.length) return false;
  const st = STRATA[nextIdx];
  if (mineSave.cash < st.unlockCost) return false;
  mineSave.cash -= st.unlockCost;
  mineSave.shafts.push(1);
  persistMineSave();
  syncSimWithSave();
  audio.playManagerPower();
  pushMinePopup(2.0, -(nextIdx + 1) * SHAFT_SPACING + 2.4, 0.5, `🔓 ${st.name}!`, "#38bdf8");
  return true;
}

export function buyElevatorLevel(mode = 1) {
  const batch = calcUpgradeBatch(18, 1.16, mineSave.elevatorLevel, mode, mineSave.cash);
  if (batch.count <= 0 || mineSave.cash < batch.totalCost) return false;
  mineSave.cash -= batch.totalCost;
  mineSave.elevatorLevel += batch.count;
  persistMineSave();
  audio.playUpgrade();
  return true;
}

export function buyWarehouseLevel(mode = 1) {
  const batch = calcUpgradeBatch(22, 1.16, mineSave.warehouseLevel, mode, mineSave.cash);
  if (batch.count <= 0 || mineSave.cash < batch.totalCost) return false;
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
  const tier = mineSave.parts[partKey] || 0;
  if (tier >= def.maxTier) return false;
  const cost = getPartCost(def, tier);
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
  if (!mineSave.managers[key]) {
    if (mineSave.cash < def.hireCost) return false;
    mineSave.cash -= def.hireCost;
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

export function triggerPrestige() {
  const gained = calcPrestigeGain(mineSave.lifetimeCash, mineSave.crystals);
  if (gained <= 0) return 0;
  resetMineForPrestige(gained);
  mineSim.shafts = [];
  mineSim.carts = [];
  mineSim.surfaceOreKg = 0;
  mineSim.surfaceOreValue = 0;
  mineSim.elevator.y = 0;
  mineSim.elevator.loadKg = 0;
  mineSim.elevator.loadValue = 0;
  mineSim.elevator.batchRemainingKg = 0;
  mineSim.elevator.state = "idle_top";
  syncSimWithSave();
  audio.playVictory();
  return gained;
}
