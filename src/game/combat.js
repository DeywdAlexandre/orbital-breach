import { BRIDGE_HALF_W, HORIZON_Z, WEAPONS } from "../config/constants.js";
import { audio } from "../core/audio.js";
import { cam } from "../core/camera.js";
import { clamp, state } from "./state.js";
import { addFloatingPopup, spawnBurst, spawnMuzzleFlash, spawnShockwave } from "./spawners.js";

let victoryCb = null;

export function registerCombatVictoryHandler(cb) {
  victoryCb = cb;
}

export function spawnBullet(x, y, z, vx, vz, dmg, pierce, aoe, color, core, heavy) {
  if (state.bullets.length > 210) return;
  state.bullets.push({
    x, y, z, prevZ: z, vx, vz, dmg, pierce, aoe, color, core, heavy, hitIds: new Set()
  });
}

export function fireSquadVolley(w) {
  const p = state.player;
  const maxVisualStreams = p.weapon === "gatling" ? 7 : (p.weapon === "shotgun" ? 5 : 9);
  const streams = Math.min(p.squadCount, maxVisualStreams);
  const dmgScale = p.squadCount / streams;
  const perBoltDamage = w.damage * p.damageMult * dmgScale;
  const widthSpan = Math.min(2.35, 0.28 * (streams - 1));

  p.recoil = 1;
  for (let s = 0; s < streams; s++) {
    const frac = streams === 1 ? 0 : (s / (streams - 1)) * 2 - 1;
    const bx = p.x + frac * (widthSpan * 0.5);
    if (s % 2 === 0 || streams <= 4) {
      spawnMuzzleFlash(bx, 0.88, 0.65, w.color);
    }
    for (let c = 0; c < w.count; c++) {
      let spreadVx = 0;
      if (w.count > 1) {
        const cFrac = (c / (w.count - 1)) * 2 - 1;
        spreadVx = cFrac * w.spread * w.speed;
      } else if (w.spread > 0) {
        spreadVx = (Math.random() * 2 - 1) * w.spread * w.speed;
      }
      spawnBullet(bx, 0.88, 0.65, spreadVx, w.speed, perBoltDamage, w.pierce, w.aoe, w.color, w.core, dmgScale > 2.2);
    }
  }
  audio.playShoot(w.sfx);
}

export function applySquadDelta(delta) {
  const p = state.player;
  if (delta < 0 && p.shield > 0) {
    const loss = Math.abs(delta);
    const absorbed = Math.min(p.shield, loss);
    p.shield -= absorbed;
    const rem = loss - absorbed;
    p.squadCount = Math.max(0, p.squadCount - rem);
  } else {
    p.squadCount = Math.max(0, p.squadCount + delta);
  }
  if (delta < 0) {
    state.vignetteRed = Math.max(state.vignetteRed, 0.65);
  }
}

export function applyGateEffect(g) {
  const p = state.player;
  let msg = "";
  let color = "#38bdf8";

  if (g.op === "add") {
    if (g.val >= 0) {
      p.squadCount += g.val;
      msg = `+${g.val} SOLDADOS`;
      color = "#38bdf8";
      state.vignetteCyan = 0.5;
      audio.playGateGood();
    } else {
      applySquadDelta(g.val);
      msg = `${g.val} SOLDADOS`;
      color = "#fb7185";
      cam.shake = Math.max(cam.shake, 0.55);
      audio.playGateBad();
    }
  } else if (g.op === "mul") {
    const next = Math.max(1, Math.round(p.squadCount * g.val));
    const diff = next - p.squadCount;
    p.squadCount = next;
    msg = `×${g.val} (+${diff})`;
    color = "#38bdf8";
    state.vignetteCyan = 0.6;
    audio.playGateGood();
  } else if (g.op === "div") {
    const next = Math.max(1, Math.floor(p.squadCount / g.val));
    p.squadCount = next;
    msg = `÷${g.val} ESQUADRÃO`;
    color = "#fb7185";
    state.vignetteRed = 0.7;
    cam.shake = Math.max(cam.shake, 0.55);
    audio.playGateBad();
  } else if (g.op === "firerate") {
    p.fireRateMult += g.val / 100;
    msg = `CADÊNCIA +${g.val}%`;
    color = "#34d399";
    state.vignetteCyan = 0.45;
    audio.playGateGood();
  } else if (g.op === "damage") {
    p.damageMult += g.val / 100;
    msg = `DANO +${g.val}%`;
    color = "#fbbf24";
    state.vignetteCyan = 0.45;
    audio.playGateGood();
  } else if (g.op === "shield") {
    p.shield += g.val;
    msg = `+${g.val} ESCUDO`;
    color = "#34d399";
    state.vignetteCyan = 0.45;
    audio.playGateGood();
  }

  state.score += 30;
  addFloatingPopup(p.x, 2.5, 0.5, msg, color, 1.15);
  spawnBurst(p.x, 1.1, 0.5, color, 14);
  spawnShockwave(p.x, 0.12, 0.5, color, 2.0);
}

export function grantPodReward(pod) {
  const p = state.player;
  audio.playPodBreak();
  let msg = "";
  let col = "#fbbf24";
  if (pod.rewardType === "weapon") {
    p.weapon = pod.rewardArg;
    msg = `ARMA: ${WEAPONS[pod.rewardArg].name.toUpperCase()}!`;
    col = WEAPONS[pod.rewardArg].color;
  } else if (pod.rewardType === "drone") {
    p.drones = Math.min(4, p.drones + 1);
    msg = "DRONE ORBITAL ATIVADO!";
    col = "#34d399";
  } else if (pod.rewardType === "overdrive") {
    p.overdriveTimer = 7.0;
    msg = "⚡ OVERDRIVE +70%";
    col = "#38bdf8";
  } else {
    p.squadCount += 6;
    msg = "+6 SOLDADOS";
    col = "#38bdf8";
  }
  state.score += 75;
  state.creditsEarned += 5;
  state.vignetteCyan = 0.55;
  spawnBurst(pod.x, 1.0, pod.z, col, 20);
  spawnShockwave(pod.x, 0.14, pod.z, col, 2.3);
  addFloatingPopup(pod.x, 2.2, pod.z, msg, col, 1.15);
}

export function damageEnemy(e, dmg) {
  e.hp -= dmg;
  e.hitFlash = 1;
  if (e.hp <= 0) {
    state.kills++;
    state.score += e.score;
    state.creditsEarned += e.credits;
    audio.playEnemyPop();
    spawnBurst(e.x, 0.75, e.z, e.color, 11);
    if (e.type === "mech" || e.type === "bomber") {
      spawnShockwave(e.x, 0.12, e.z, e.accent, e.type === "mech" ? 2.4 : 1.7);
    }
    return true;
  }
  return false;
}

export function damageBoss(dmg) {
  const b = state.boss;
  if (!b) return;
  b.hp -= dmg;
  b.hitFlash = 1;
  if (b.hp <= 0) {
    b.hp = 0;
    spawnBurst(b.x, 2.5, b.z, "#fbbf24", 42);
    spawnBurst(b.x, 2.0, b.z, "#38bdf8", 32);
    spawnShockwave(b.x, 0.2, b.z, "#fbbf24", 5.5);
    cam.shake = 1.4;
    state.score += 1000 * state.sectorIdx;
    if (state.mode === "endless") {
      state.creditsEarned += 75;
      addFloatingPopup(0, 3.6, 20, "CHEFÃO DESTRUÍDO! +75 Cr", "#fbbf24", 1.3);
      state.boss = null;
      state.phase = "run";
      audio.playGateFlip();
    } else if (victoryCb) {
      victoryCb();
    }
  }
}

export function applyAoeBlast(cx, cz, radius, dmg) {
  spawnBurst(cx, 0.85, cz, "#f59e0b", 16);
  spawnShockwave(cx, 0.14, cz, "#f59e0b", radius);
  for (let j = state.enemies.length - 1; j >= 0; j--) {
    const e = state.enemies[j];
    if (Math.hypot(e.x - cx, e.z - cz) <= radius + e.radius) {
      if (damageEnemy(e, dmg * 0.75)) state.enemies.splice(j, 1);
    }
  }
  for (let j = state.pods.length - 1; j >= 0; j--) {
    const pod = state.pods[j];
    if (Math.hypot(pod.x - cx, pod.z - cz) <= radius + pod.radius) {
      pod.hp -= dmg * 0.75;
      pod.hitFlash = 1;
      if (pod.hp <= 0) {
        grantPodReward(pod);
        state.pods.splice(j, 1);
      }
    }
  }
  if (state.boss && state.phase === "boss" && Math.hypot(state.boss.x - cx, state.boss.z - cz) <= radius + 2.8) {
    damageBoss(dmg * 0.65);
  }
}

export function updateBullets(dt) {
  for (let i = state.bullets.length - 1; i >= 0; i--) {
    const b = state.bullets[i];
    b.prevZ = b.z;
    b.x += b.vx * dt;
    b.z += b.vz * dt;

    if (b.z > HORIZON_Z + 3 || Math.abs(b.x) > BRIDGE_HALF_W + 1.2) {
      state.bullets.splice(i, 1);
      continue;
    }

    let remove = false;
    const zLo = Math.min(b.prevZ, b.z) - 0.6;
    const zHi = Math.max(b.prevZ, b.z) + 0.6;

    for (const g of state.gates) {
      if (g.triggered || g.dissolved || !g.shootable) continue;
      if (g.z >= zLo && g.z <= zHi && b.x >= g.xMin && b.x <= g.xMax) {
        g.pulse = 1;
        g.chargePool += b.dmg;
        const steps = Math.floor(g.chargePool / g.dmgPerStep);
        if (steps > 0) {
          g.chargePool -= steps * g.dmgPerStep;
          const oldVal = g.val;
          g.val = Math.min(g.maxVal, g.val + steps * g.step);
          if (oldVal < 0 && g.val >= 0) {
            audio.playGateFlip();
            spawnBurst(g.xCenter, 1.5, g.z, "#38bdf8", 14);
            spawnShockwave(g.xCenter, 0.14, g.z, "#38bdf8", 2.1);
            addFloatingPopup(g.xCenter, 2.7, g.z, "PORTÃO POSITIVO!", "#38bdf8", 1.0);
          } else {
            audio.playChargeTick(g.val);
          }
          if (g.linkId) {
            for (const twin of state.gates) {
              if (twin !== g && twin.linkId === g.linkId && !twin.dissolved) {
                twin.val = Math.max(twin.minVal, twin.val - steps * g.step);
                twin.pulse = 0.6;
              }
            }
          }
        }
        spawnBurst(b.x, 1.0, g.z, g.val >= 0 ? "#38bdf8" : "#fb7185", 3);
        remove = true;
        break;
      }
    }
    if (remove) { state.bullets.splice(i, 1); continue; }

    for (let j = state.pods.length - 1; j >= 0; j--) {
      const pod = state.pods[j];
      if (pod.z >= zLo - 0.5 && pod.z <= zHi + 0.5 && Math.abs(b.x - pod.x) <= pod.radius + 0.28) {
        pod.hp -= b.dmg;
        pod.hitFlash = 1;
        if (b.aoe > 0) applyAoeBlast(b.x, pod.z, b.aoe, b.dmg);
        if (pod.hp <= 0) {
          grantPodReward(pod);
          state.pods.splice(j, 1);
        }
        b.pierce--;
        if (b.pierce <= 0) { remove = true; break; }
      }
    }
    if (remove) { state.bullets.splice(i, 1); continue; }

    for (let j = state.barriers.length - 1; j >= 0; j--) {
      const bar = state.barriers[j];
      if (bar.z >= zLo - 0.4 && bar.z <= zHi + 0.4 && b.x >= bar.xMin && b.x <= bar.xMax) {
        bar.hp -= b.dmg;
        bar.hitFlash = 1;
        if (bar.hp <= 0) {
          spawnBurst(bar.xCenter, 0.8, bar.z, "#fb7185", 16);
          spawnShockwave(bar.xCenter, 0.14, bar.z, "#fb7185", 2.2);
          state.score += 60;
          state.barriers.splice(j, 1);
        }
        remove = true;
        break;
      }
    }
    if (remove) { state.bullets.splice(i, 1); continue; }

    for (let j = state.enemies.length - 1; j >= 0; j--) {
      const e = state.enemies[j];
      if (b.hitIds.has(e)) continue;
      if (e.z >= zLo - e.radius && e.z <= zHi + e.radius && Math.abs(b.x - e.x) <= e.radius + 0.25) {
        b.hitIds.add(e);
        if (b.aoe > 0) applyAoeBlast(e.x, e.z, b.aoe, b.dmg);
        if (damageEnemy(e, b.dmg)) state.enemies.splice(j, 1);
        b.pierce--;
        if (b.pierce <= 0) { remove = true; break; }
      }
    }
    if (remove) { state.bullets.splice(i, 1); continue; }

    if (state.boss && state.phase === "boss") {
      const boss = state.boss;
      if (!b.hitIds.has(boss) && b.z >= boss.z - 2.2 && Math.abs(b.x - boss.x) <= boss.hitW) {
        b.hitIds.add(boss);
        if (b.aoe > 0) applyAoeBlast(b.x, boss.z, b.aoe, b.dmg);
        damageBoss(b.dmg);
        spawnBurst(b.x, 1.8, boss.z - 1.2, b.color, 3);
        state.bullets.splice(i, 1);
      }
    }
  }
}

export function updateEnemyBullets(dt) {
  const p = state.player;
  const hitRadius = clamp(0.62 + Math.sqrt(Math.max(1, p.squadCount)) * 0.09, 0.72, 1.55);

  for (let i = state.enemyBullets.length - 1; i >= 0; i--) {
    const eb = state.enemyBullets[i];
    eb.x += eb.vx * dt;
    eb.z -= eb.vz * dt;

    if (eb.z < -3 || Math.abs(eb.x) > BRIDGE_HALF_W + 1.5) {
      state.enemyBullets.splice(i, 1);
      continue;
    }

    if (eb.z <= 0.95 && eb.z >= -1.2 && Math.abs(eb.x - p.x) <= hitRadius + eb.radius) {
      applySquadDelta(-eb.dmg);
      p.hitFlash = 1;
      cam.shake = Math.max(cam.shake, 0.45);
      audio.playGateBad();
      spawnBurst(eb.x, 0.9, 0.2, eb.color, 10);
      addFloatingPopup(eb.x, 2.0, 0.3, `-${eb.dmg}`, "#fb7185", 0.95);
      state.enemyBullets.splice(i, 1);
    }
  }
}
