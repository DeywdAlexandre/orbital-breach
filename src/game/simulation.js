import { MAX_PLAYER_X, WEAPONS } from "../config/constants.js";
import { SECTORS, buildSectorTimeline } from "../config/sectors.js";
import { save } from "../core/storage.js";
import { audio } from "../core/audio.js";
import { cam } from "../core/camera.js";
import { clamp, getWorldSpeed, laneBounds, resetMissionState, state } from "./state.js";
import {
  addFloatingPopup,
  sectorSpawners,
  spawnBoss,
  spawnBurst,
  spawnEndlessModule,
  spawnEnemyAt,
  spawnEnemyBullet,
  spawnEnemyLine,
  spawnMuzzleFlash,
  spawnPod,
  spawnShockwave
} from "./spawners.js";
import {
  applyGateEffect,
  applySquadDelta,
  fireSquadVolley,
  registerCombatVictoryHandler,
  spawnBullet,
  updateBullets,
  updateEnemyBullets
} from "./combat.js";
import { keysDown } from "../core/input.js";

const simHooks = {
  onModeChange: null,
  onTouchHint: null,
  onUpdateHud: null,
  onVictory: null,
  onDefeat: null
};

export function registerEndHandlers(handlers) {
  Object.assign(simHooks, handlers);
  registerCombatVictoryHandler(() => {
    if (simHooks.onVictory) simHooks.onVictory();
  });
}

export function startMission(modeOrSector) {
  audio.init();
  const isEndless = modeOrSector === "endless";
  const sectorIdx = isEndless ? Math.min(6, save.unlockedSector) : modeOrSector;
  const timeline = isEndless ? [] : buildSectorTimeline(sectorIdx, sectorSpawners);
  resetMissionState(modeOrSector, save, timeline, sectorIdx);
  cam.shake = 0;

  if (simHooks.onModeChange) simHooks.onModeChange("playing");
  if (simHooks.onTouchHint) simHooks.onTouchHint();
  if (simHooks.onUpdateHud) simHooks.onUpdateHud();
}

function updateGates(dt, worldSpeed) {
  const px = state.player.x;
  for (let i = state.gates.length - 1; i >= 0; i--) {
    const g = state.gates[i];
    g.z -= worldSpeed * dt;
    if (g.pulse > 0) g.pulse = Math.max(0, g.pulse - dt * 5);

    if (g.dissolved) {
      g.dissolveAlpha -= dt * 5.5;
      if (g.dissolveAlpha <= 0 || g.z < -4) state.gates.splice(i, 1);
      continue;
    }

    if (!g.triggered && g.z <= 0.65 && g.z >= -0.9) {
      if (px >= g.xMin - 0.15 && px <= g.xMax + 0.15) {
        g.triggered = true;
        g.dissolved = true;
        applyGateEffect(g);
        if (g.pairId) {
          for (const other of state.gates) {
            if (other !== g && other.pairId === g.pairId && !other.triggered) {
              other.dissolved = true;
            }
          }
        }
      }
    }

    if (g.z < -3.5) state.gates.splice(i, 1);
  }
}

function updatePods(dt, worldSpeed) {
  const p = state.player;
  for (let i = state.pods.length - 1; i >= 0; i--) {
    const pod = state.pods[i];
    pod.z -= worldSpeed * dt;
    pod.rot += dt * 2.2;
    if (pod.hitFlash > 0) pod.hitFlash = Math.max(0, pod.hitFlash - dt * 6);

    if (pod.z <= 0.7 && pod.z >= -0.8 && Math.abs(p.x - pod.x) <= pod.radius + 0.65) {
      applySquadDelta(-2);
      p.hitFlash = 1;
      cam.shake = Math.max(cam.shake, 0.7);
      audio.playGateBad();
      spawnBurst(pod.x, 0.9, pod.z, "#ef4444", 16);
      addFloatingPopup(pod.x, 2.0, 0.4, "-2 (COLISÃO)", "#fb7185", 1.05);
      state.pods.splice(i, 1);
      continue;
    }

    if (pod.z < -3.5) state.pods.splice(i, 1);
  }
}

function updateBarriers(dt, worldSpeed) {
  const p = state.player;
  for (let i = state.barriers.length - 1; i >= 0; i--) {
    const b = state.barriers[i];
    b.z -= worldSpeed * dt;
    if (b.hitFlash > 0) b.hitFlash = Math.max(0, b.hitFlash - dt * 6);

    if (b.z <= 0.7 && b.z >= -0.7 && p.x >= b.xMin - 0.35 && p.x <= b.xMax + 0.35) {
      applySquadDelta(-4);
      p.hitFlash = 1;
      cam.shake = Math.max(cam.shake, 0.8);
      audio.playGateBad();
      spawnBurst(p.x, 0.9, 0.4, "#ef4444", 18);
      addFloatingPopup(p.x, 2.1, 0.4, "-4 BARREIRA!", "#fb7185", 1.1);
      state.barriers.splice(i, 1);
      continue;
    }

    if (b.z < -3.5) state.barriers.splice(i, 1);
  }
}

function updateEnemies(dt, worldSpeed) {
  const p = state.player;
  const squadRadius = clamp(0.75 + Math.sqrt(Math.max(1, p.squadCount)) * 0.06, 0.8, 1.35);

  for (let i = state.enemies.length - 1; i >= 0; i--) {
    const e = state.enemies[i];
    e.z -= (worldSpeed * 0.45 + e.speed) * dt;
    if (e.z < 18 && e.z > 0.5) {
      const dx = p.x - e.x;
      const chaseSpd = (e.type === "swarmer" || e.type === "bomber") ? 2.15 : 1.4;
      e.x += Math.sign(dx) * Math.min(Math.abs(dx), dt * chaseSpd);
    }
    e.phase += dt * 7;
    if (e.hitFlash > 0) e.hitFlash = Math.max(0, e.hitFlash - dt * 7);

    if (e.fireInterval > 0 && e.z > 13 && e.z < 64) {
      e.fireTimer -= dt;
      if (e.fireTimer <= 0) {
        e.fireTimer = e.fireInterval * (0.85 + Math.random() * 0.3);
        if (e.type === "trooper") {
          const aimVx = clamp((p.x - e.x) * 0.35, -2.2, 2.2);
          spawnEnemyBullet(e.x, 1.05, e.z - 0.6, aimVx, e.shotSpeed, e.shotDmg, "#ef4444", 0.24);
          spawnMuzzleFlash(e.x, 1.05, e.z - 0.5, "#ef4444");
        } else if (e.type === "mech") {
          spawnEnemyBullet(e.x - 0.5, 1.55, e.z - 0.7, -2.6, e.shotSpeed, e.shotDmg, "#f97316", 0.34);
          spawnEnemyBullet(e.x + 0.5, 1.55, e.z - 0.7, 2.6, e.shotSpeed, e.shotDmg, "#f97316", 0.34);
          spawnMuzzleFlash(e.x, 1.55, e.z - 0.7, "#f97316");
        }
      }
    }

    if (e.z <= 0.75 && e.z >= -0.9 && Math.abs(e.x - p.x) <= e.radius + squadRadius) {
      applySquadDelta(-e.contactDmg);
      p.hitFlash = 1;
      cam.shake = Math.max(cam.shake, 0.65);
      audio.playGateBad();
      spawnBurst(e.x, 0.8, e.z, "#ef4444", 12);
      spawnShockwave(e.x, 0.14, e.z, "#ef4444", 1.8);
      addFloatingPopup(e.x, 1.9, 0.5, `-${e.contactDmg}`, "#fb7185", 1.0);
      if (navigator.vibrate) try { navigator.vibrate(25); } catch {}
      state.enemies.splice(i, 1);
      continue;
    }

    if (e.z < -3.5) state.enemies.splice(i, 1);
  }
}

function chooseBossLanes(pattern) {
  if (pattern === "single" || pattern === "alternate") {
    return [Math.random() < 0.5 ? "left" : "right"];
  }
  if (pattern === "fast") {
    const opts = [["left"], ["right"], ["center"]];
    return opts[Math.floor(Math.random() * opts.length)];
  }
  if (pattern === "split") {
    return Math.random() < 0.55 ? ["left", "right"] : ["center"];
  }
  const r = Math.random();
  if (r < 0.35) return ["left", "right"];
  if (r < 0.68) return ["left", "center"];
  return ["right", "center"];
}

function updateBoss(dt) {
  const b = state.boss;
  if (!b || state.phase !== "boss") return;

  b.z += (b.targetZ - b.z) * Math.min(1, dt * 2.8);
  b.x = Math.sin(state.elapsed * 0.9) * 1.45;
  if (b.hitFlash > 0) b.hitFlash = Math.max(0, b.hitFlash - dt * 6);

  b.summonTimer -= dt;
  if (b.summonTimer <= 0) {
    b.summonTimer = b.pattern === "emperor" ? 3.9 : 4.8;
    const hpScale = 1 + (state.sectorIdx - 1) * 0.28;
    if (b.summon === "mech") {
      spawnEnemyAt(-1.7, -30, "mech", hpScale * 0.9);
      spawnEnemyAt(1.7, -30, "mech", hpScale * 0.9);
      spawnEnemyLine("swarmer", 7, 0, 2.3, hpScale, -32);
    } else {
      spawnEnemyLine(b.summon, 7, 0, 2.4, hpScale, -32);
    }
  }

  b.barrageTimer -= dt;
  if (b.barrageTimer <= 0 && b.z < 36) {
    b.barrageTimer = state.sectorIdx >= 4 ? 1.7 : 2.1;
    const fanCount = state.sectorIdx >= 4 ? 5 : 3;
    for (let k = 0; k < fanCount; k++) {
      const t = fanCount === 1 ? 0 : (k / (fanCount - 1)) * 2 - 1;
      spawnEnemyBullet(b.x + t * 0.9, 2.3, b.z - 1.2, t * 4.8, 24, 2, "#fb7185", 0.32);
    }
    spawnMuzzleFlash(b.x, 2.5, b.z - 1.0, "#fb7185");
  }

  b.podTimer -= dt;
  if (b.podTimer <= 0) {
    b.podTimer = 11.5;
    const rewardPool = [
      { type: "overdrive", arg: null },
      { type: "squad", arg: null },
      { type: "weapon", arg: state.sectorIdx >= 4 ? "rockets" : "gatling" }
    ];
    const pick = rewardPool[Math.floor(Math.random() * rewardPool.length)];
    spawnPod(Math.random() < 0.5 ? -1.75 : 1.75, -34, pick.type, pick.arg, Math.round(140 * (1 + state.sectorIdx * 0.25)));
  }

  if (b.attackState === "idle") {
    b.attackTimer -= dt;
    if (b.attackTimer <= 0) {
      b.attackState = "warning";
      b.stateTimer = b.warnTime;
      b.hazardLanes = chooseBossLanes(b.pattern);
    }
  } else if (b.attackState === "warning") {
    b.stateTimer -= dt;
    if (b.stateTimer <= 0) {
      b.attackState = "firing";
      b.stateTimer = 0.55;
      b.beamDamagedTick = false;
      cam.shake = Math.max(cam.shake, 0.65);
    }
  } else if (b.attackState === "firing") {
    b.stateTimer -= dt;
    if (!b.beamDamagedTick) {
      const px = state.player.x;
      let hit = false;
      for (const lane of b.hazardLanes) {
        const lb = laneBounds(lane);
        if (px >= lb.xMin && px <= lb.xMax) hit = true;
      }
      if (hit) {
        b.beamDamagedTick = true;
        const dmg = Math.max(5, Math.round(state.player.squadCount * 0.3) + state.sectorIdx * 2);
        applySquadDelta(-dmg);
        state.player.hitFlash = 1;
        cam.shake = Math.max(cam.shake, 1.0);
        audio.playGateBad();
        addFloatingPopup(px, 2.4, 0.5, `-${dmg} FEIXE DO CHEFÃO!`, "#fb7185", 1.15);
      }
    }
    if (b.stateTimer <= 0) {
      b.attackState = "idle";
      b.attackTimer = b.interval;
    }
  }
}

function updateFxEntities(dt) {
  for (let i = state.particles.length - 1; i >= 0; i--) {
    const pt = state.particles[i];
    pt.life -= dt;
    if (pt.life <= 0) { state.particles.splice(i, 1); continue; }
    pt.x += pt.vx * dt;
    pt.y += pt.vy * dt;
    pt.z += pt.vz * dt;
    pt.vy -= 14 * dt;
    if (pt.y < 0.05) { pt.y = 0.05; pt.vy *= -0.35; }
  }
  for (let i = state.shockwaves.length - 1; i >= 0; i--) {
    state.shockwaves[i].life -= dt;
    if (state.shockwaves[i].life <= 0) state.shockwaves.splice(i, 1);
  }
  for (let i = state.muzzleFlashes.length - 1; i >= 0; i--) {
    state.muzzleFlashes[i].life -= dt;
    if (state.muzzleFlashes[i].life <= 0) state.muzzleFlashes.splice(i, 1);
  }
  for (let i = state.popups.length - 1; i >= 0; i--) {
    const pp = state.popups[i];
    pp.life -= dt;
    pp.y += dt * 1.45;
    if (pp.life <= 0) state.popups.splice(i, 1);
  }
}

export function updateGame(dt) {
  const p = state.player;
  state.elapsed += dt;
  const worldSpeed = getWorldSpeed();
  state.scrollOffset = (state.scrollOffset + worldSpeed * dt) % 16;

  let kbDir = 0;
  if (keysDown.ArrowLeft || keysDown.KeyA) kbDir -= 1;
  if (keysDown.ArrowRight || keysDown.KeyD) kbDir += 1;
  if (kbDir !== 0) {
    p.targetX = clamp(p.targetX + kbDir * 8.6 * dt, -MAX_PLAYER_X, MAX_PLAYER_X);
  }

  p.x += (p.targetX - p.x) * Math.min(1, dt * 18);
  p.stride += dt * (state.phase === "boss" ? 6.5 : 11);
  if (p.overdriveTimer > 0) p.overdriveTimer = Math.max(0, p.overdriveTimer - dt);
  if (p.hitFlash > 0) p.hitFlash = Math.max(0, p.hitFlash - dt * 4);
  if (p.recoil > 0) p.recoil = Math.max(0, p.recoil - dt * 10);
  if (state.vignetteRed > 0) state.vignetteRed = Math.max(0, state.vignetteRed - dt * 2.5);
  if (state.vignetteCyan > 0) state.vignetteCyan = Math.max(0, state.vignetteCyan - dt * 2.5);

  cam.x += (p.x * 0.25 - cam.x) * Math.min(1, dt * 8);
  if (cam.shake > 0) {
    cam.shake = Math.max(0, cam.shake - dt * 2.8);
    cam.shakeX = (Math.random() * 2 - 1) * cam.shake * 0.26;
    cam.shakeY = (Math.random() * 2 - 1) * cam.shake * 0.22;
  } else {
    cam.shakeX = 0;
    cam.shakeY = 0;
  }

  if (state.phase === "run") {
    state.distance += worldSpeed * dt;
    if (state.mode === "sector") {
      while (state.timelinePtr < state.timeline.length && state.distance >= state.timeline[state.timelinePtr].d) {
        state.timeline[state.timelinePtr].fn();
        state.timelinePtr++;
      }
      if (state.distance >= state.sectorCfg.length) {
        spawnBoss(state.sectorCfg.boss, 1);
      }
    } else if (state.distance >= state.nextEndlessBossDist) {
      const bossCycle = Math.floor(state.nextEndlessBossDist / 780);
      const baseBoss = SECTORS[(bossCycle - 1) % SECTORS.length].boss;
      spawnBoss(baseBoss, 1 + (bossCycle - 1) * 0.75);
      state.nextEndlessBossDist += 840;
    } else if (state.distance >= state.nextEndlessDist) {
      spawnEndlessModule();
    }
  }

  const w = WEAPONS[p.weapon];
  const odMult = p.overdriveTimer > 0 ? 1.7 : 1;
  const effectiveRate = w.rate * p.fireRateMult * odMult;
  p.fireCooldown -= dt;
  if (p.fireCooldown <= 0) {
    p.fireCooldown += 1 / effectiveRate;
    fireSquadVolley(w);
  }

  if (p.drones > 0) {
    p.droneCooldown -= dt;
    if (p.droneCooldown <= 0) {
      p.droneCooldown = 0.24 / p.fireRateMult;
      for (let i = 0; i < p.drones; i++) {
        const ang = state.elapsed * 2.4 + (i / p.drones) * Math.PI * 2;
        const dx = p.x + Math.cos(ang) * 1.15;
        spawnBullet(dx, 1.55, 0.4, 0, 88, 8.2 * p.damageMult, 1, 0, "#34d399", "#ecfdf5", true);
      }
    }
  }

  updateGates(dt, worldSpeed);
  updatePods(dt, worldSpeed);
  updateBarriers(dt, worldSpeed);
  updateEnemies(dt, worldSpeed);
  updateBoss(dt);
  updateBullets(dt);
  updateEnemyBullets(dt);
  updateFxEntities(dt);

  if (p.squadCount <= 0 && simHooks.onDefeat) {
    simHooks.onDefeat();
  }
}
