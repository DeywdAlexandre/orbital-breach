import { BRIDGE_HALF_W, ENEMY_TYPES, HORIZON_Z } from "../config/constants.js";
import { audio } from "../core/audio.js";
import { clamp, laneBounds, state } from "./state.js";

let pairSeq = 1;
let linkSeq = 1;

function scaleRoadX(x) {
  return x * 1.52;
}

export function nextPairId() {
  return pairSeq++;
}

export function nextLinkId() {
  return linkSeq++;
}

function makeGateObj(lane, spec, zOffset = 0, pairId = 0, linkId = 0) {
  const b = laneBounds(lane);
  return {
    kind: "gate",
    lane,
    xMin: b.xMin,
    xMax: b.xMax,
    xCenter: b.xCenter,
    z: HORIZON_Z + zOffset,
    pairId,
    linkId,
    op: spec.op,
    val: spec.val,
    shootable: Boolean(spec.shootable),
    maxVal: spec.maxVal !== undefined ? spec.maxVal : 999,
    minVal: spec.minVal !== undefined ? spec.minVal : -50,
    step: spec.step || 2,
    dmgPerStep: spec.dmgPerStep || 25,
    chargePool: 0,
    pulse: 0,
    triggered: false,
    dissolved: false,
    dissolveAlpha: 1
  };
}

export function spawnSingleGate(lane, spec, zOffset = 0, pairId = 0) {
  state.gates.push(makeGateObj(lane, spec, zOffset, pairId, 0));
}

export function spawnGatePair(cfg, zOffset = 0) {
  const pid = cfg.pairId || nextPairId();
  state.gates.push(makeGateObj("left", cfg.left, zOffset, pid, 0));
  state.gates.push(makeGateObj("right", cfg.right, zOffset, pid, 0));
}

export function spawnLinkedGatePair(leftSpec, rightSpec, zOffset = 0) {
  const pid = nextPairId();
  const lid = nextLinkId();
  state.gates.push(makeGateObj("left", leftSpec, zOffset, pid, lid));
  state.gates.push(makeGateObj("right", rightSpec, zOffset, pid, lid));
}

export function spawnPod(x, zOffset, rewardType, rewardArg, hp) {
  state.pods.push({
    kind: "pod",
    x: clamp(scaleRoadX(x), -(BRIDGE_HALF_W - 1.1), BRIDGE_HALF_W - 1.1),
    z: HORIZON_Z + zOffset,
    radius: 0.85,
    hp,
    maxHp: hp,
    rewardType,
    rewardArg,
    hitFlash: 0,
    rot: Math.random() * Math.PI * 2
  });
}

export function spawnBarrier(lane, hp, zOffset = 0) {
  const b = laneBounds(lane);
  state.barriers.push({
    kind: "barrier",
    lane,
    xMin: b.xMin + 0.14,
    xMax: b.xMax - 0.14,
    xCenter: b.xCenter,
    z: HORIZON_Z + zOffset,
    hp,
    maxHp: hp,
    hitFlash: 0
  });
}

function pushEnemyAtWorldX(worldX, zOffset, type, hpMult = 1, extraZ = 0) {
  const def = ENEMY_TYPES[type];
  const hp = Math.round(def.hp * hpMult);
  state.enemies.push({
    kind: "enemy",
    type,
    x: worldX,
    z: HORIZON_Z + zOffset + extraZ,
    hp,
    maxHp: hp,
    speed: def.speed,
    radius: def.radius,
    contactDmg: def.contactDmg,
    score: def.score,
    credits: def.credits,
    color: def.color,
    accent: def.accent,
    hitFlash: 0,
    phase: Math.random() * Math.PI * 2
  });
}

export function spawnEnemyAt(x, zOffset, type, hpMult = 1, extraZ = 0) {
  const wx = clamp(scaleRoadX(x), -(BRIDGE_HALF_W - 0.72), BRIDGE_HALF_W - 0.72);
  pushEnemyAtWorldX(wx, zOffset, type, hpMult, extraZ);
}

export function spawnEnemyLine(type, count, xCenter, span, hpMult = 1, zOffset = 0) {
  const cx = scaleRoadX(xCenter);
  const wideSpan = span * 1.55;
  for (let i = 0; i < count; i++) {
    const t = count === 1 ? 0 : (i / (count - 1)) * 2 - 1;
    const x = clamp(cx + t * wideSpan, -(BRIDGE_HALF_W - 0.72), BRIDGE_HALF_W - 0.72);
    pushEnemyAtWorldX(x, zOffset + (i % 2) * 1.1, type, hpMult);
  }
}

export function spawnEnemyGrid(type, count, rows, hpMult = 1, zOffset = 0) {
  const perRow = Math.ceil(count / rows);
  const spreadHalf = BRIDGE_HALF_W - 1.05;
  let placed = 0;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < perRow && placed < count; c++) {
      const t = perRow === 1 ? 0 : (c / (perRow - 1)) * 2 - 1;
      const x = t * spreadHalf + (r % 2 === 1 ? 0.35 : -0.35);
      pushEnemyAtWorldX(clamp(x, -(BRIDGE_HALF_W - 0.8), BRIDGE_HALF_W - 0.8), zOffset + r * 2.6, type, hpMult);
      placed++;
    }
  }
}

export function spawnBoss(cfg, hpScale = 1) {
  state.phase = "boss";
  const hp = Math.round(cfg.hp * hpScale);
  state.boss = {
    name: cfg.name,
    themeKey: cfg.themeKey || "sentinel",
    hp,
    maxHp: hp,
    pattern: cfg.pattern,
    warnTime: cfg.warnTime,
    interval: cfg.interval,
    summon: cfg.summon,
    x: 0,
    z: 60,
    targetZ: 25,
    hitW: 3.15,
    hitFlash: 0,
    attackTimer: 1.8,
    attackState: "idle",
    hazardLanes: ["left"],
    stateTimer: 0,
    summonTimer: 4.5,
    podTimer: 10.5,
    beamDamagedTick: false
  };
  audio.playBossAlert();
  addFloatingPopup(0, 3.2, 24, `⚠ CHEFÃO: ${cfg.name}`, "#fbbf24", 1.25);
}

export function spawnEndlessModule() {
  const tier = state.endlessWaveTier;
  const hpMult = 1 + (tier - 1) * 0.24;
  const roll = Math.random();

  if (roll < 0.22) {
    const addAmt = 8 + tier * 2;
    const p1 = nextPairId();
    const p2 = nextPairId();
    const leftFirst = Math.random() < 0.5;
    spawnGatePair({
      pairId: p1,
      left: leftFirst ? { op: "add", val: addAmt } : { op: "mul", val: 2 },
      right: leftFirst ? { op: "mul", val: 2 } : { op: "add", val: addAmt }
    }, 0);
    spawnGatePair({
      pairId: p2,
      left: leftFirst ? { op: "mul", val: 2 } : { op: "add", val: addAmt },
      right: leftFirst ? { op: "add", val: addAmt } : { op: "mul", val: 2 }
    }, 22);
    state.nextEndlessDist += 72;
  } else if (roll < 0.42) {
    const maxV = 20 + tier * 4;
    spawnLinkedGatePair(
      { op: "add", val: -6 - tier, shootable: true, maxVal: maxV, step: 2, dmgPerStep: 28 + tier * 4 },
      { op: "add", val: 12 + tier * 2, shootable: true, maxVal: maxV, step: 2, dmgPerStep: 28 + tier * 4 }
    );
    state.nextEndlessDist += 56;
  } else if (roll < 0.62) {
    const wKeys = ["shotgun", "gatling", "railgun", "rockets"];
    const wPick = wKeys[Math.floor(Math.random() * wKeys.length)];
    const podType = Math.random() < 0.68 ? "weapon" : (Math.random() < 0.5 ? "drone" : "overdrive");
    const podHp = Math.round(135 * hpMult);
    const podLeft = Math.random() < 0.5;
    spawnPod(podLeft ? -1.75 : 1.75, 0, podType, podType === "weapon" ? wPick : null, podHp);
    spawnSingleGate(podLeft ? "right" : "left", { op: "add", val: 10 + tier * 2 });
    state.nextEndlessDist += 56;
  } else if (roll < 0.80) {
    spawnEnemyGrid("swarmer", 10 + tier * 2, 2, hpMult);
    if (tier >= 2) {
      spawnEnemyAt(-1.6, 0, "mech", hpMult, 5);
      spawnEnemyAt(1.6, 0, "mech", hpMult, 5);
    }
    state.nextEndlessDist += 58;
  } else {
    const barLeft = Math.random() < 0.5;
    spawnBarrier(barLeft ? "left" : "right", Math.round(210 * hpMult), 0);
    spawnSingleGate(barLeft ? "left" : "right", { op: "mul", val: 2 }, 15);
    spawnSingleGate(barLeft ? "right" : "left", { op: "damage", val: 25 }, 15);
    state.nextEndlessDist += 60;
  }
  state.endlessWaveTier += 0.22;
}

export function spawnBurst(x, y, z, color, count) {
  for (let i = 0; i < count; i++) {
    if (state.particles.length > 260) break;
    const ang = Math.random() * Math.PI * 2;
    const spd = 2.2 + Math.random() * 6.5;
    state.particles.push({
      x,
      y,
      z,
      vx: Math.cos(ang) * spd,
      vy: 1.5 + Math.random() * 5.2,
      vz: (Math.random() * 2 - 1) * spd,
      life: 0.35 + Math.random() * 0.28,
      maxLife: 0.63,
      size: 0.14 + Math.random() * 0.16,
      color
    });
  }
}

export function spawnShockwave(x, y, z, color, maxRadius = 2.4) {
  if (state.shockwaves.length > 24) state.shockwaves.shift();
  state.shockwaves.push({ x, y, z, color, maxRadius, life: 0.36, maxLife: 0.36 });
}

export function spawnMuzzleFlash(x, y, z, color) {
  if (state.muzzleFlashes.length > 18) state.muzzleFlashes.shift();
  state.muzzleFlashes.push({ x, y, z, color, life: 0.08, maxLife: 0.08 });
}

export function addFloatingPopup(x, y, z, text, color, scale = 1) {
  if (state.popups.length > 18) state.popups.shift();
  state.popups.push({ x, y, z, text, color, scale, life: 1.15, maxLife: 1.15 });
}

export const sectorSpawners = {
  nextPairId,
  spawnSingleGate,
  spawnGatePair,
  spawnLinkedGatePair,
  spawnPod,
  spawnBarrier,
  spawnEnemyAt,
  spawnEnemyLine,
  spawnEnemyGrid
};
