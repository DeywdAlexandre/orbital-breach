import { BRIDGE_HALF_W, BRIDGE_SPEED_BASE, WEAPONS } from "../config/constants.js";
import { SECTORS } from "../config/sectors.js";

let currentAppMode = "menu";

export function getAppMode() {
  return currentAppMode;
}

export function setAppModeRef(next) {
  currentAppMode = next;
}

export function clamp(v, lo, hi) {
  return v < lo ? lo : (v > hi ? hi : v);
}

export function roundRect(c, x, y, w, h, r) {
  const rad = Math.min(r, w * 0.5, h * 0.5);
  c.beginPath();
  c.moveTo(x + rad, y);
  c.lineTo(x + w - rad, y);
  c.quadraticCurveTo(x + w, y, x + w, y + rad);
  c.lineTo(x + w, y + h - rad);
  c.quadraticCurveTo(x + w, y + h, x + w - rad, y + h);
  c.lineTo(x + rad, y + h);
  c.quadraticCurveTo(x, y + h, x, y + h - rad);
  c.lineTo(x, y + rad);
  c.quadraticCurveTo(x, y, x + rad, y);
  c.closePath();
}

export function laneBounds(lane) {
  const edge = BRIDGE_HALF_W - 0.22; // 5.18m on a 5.4m half-width bridge
  const gap = 0.14;
  if (lane === "left") return { xMin: -edge, xMax: -gap, xCenter: -(edge + gap) * 0.5 };
  if (lane === "right") return { xMin: gap, xMax: edge, xCenter: (edge + gap) * 0.5 };
  return { xMin: -2.55, xMax: 2.55, xCenter: 0 };
}

export const state = {
  mode: "sector",
  sectorIdx: 1,
  sectorCfg: SECTORS[0],
  phase: "run",
  distance: 0,
  scrollOffset: 0,
  elapsed: 0,
  score: 0,
  kills: 0,
  creditsEarned: 0,
  nextEndlessDist: 22,
  nextEndlessBossDist: 820,
  endlessWaveTier: 1,
  timeline: [],
  timelinePtr: 0,
  vignetteRed: 0,
  vignetteCyan: 0,

  player: {
    x: 0,
    targetX: 0,
    squadCount: 3,
    shield: 0,
    weapon: "rifle",
    drones: 0,
    fireRateMult: 1,
    damageMult: 1,
    overdriveTimer: 0,
    fireCooldown: 0,
    droneCooldown: 0,
    hitFlash: 0,
    recoil: 0,
    stride: 0
  },

  gates: [],
  pods: [],
  barriers: [],
  enemies: [],
  bullets: [],
  enemyBullets: [],
  particles: [],
  shockwaves: [],
  muzzleFlashes: [],
  popups: [],
  boss: null
};

export function resetMissionState(modeOrSector, saveObj, timelineArr, sectorIdx) {
  const isEndless = modeOrSector === "endless";
  state.mode = isEndless ? "endless" : "sector";
  state.sectorIdx = sectorIdx;
  state.sectorCfg = SECTORS[sectorIdx - 1];
  state.phase = "run";
  state.distance = 0;
  state.scrollOffset = 0;
  state.elapsed = 0;
  state.score = 0;
  state.kills = 0;
  state.creditsEarned = 0;
  state.nextEndlessDist = 18;
  state.nextEndlessBossDist = 780;
  state.endlessWaveTier = 1;
  state.timeline = timelineArr;
  state.timelinePtr = 0;
  state.vignetteRed = 0;
  state.vignetteCyan = 0;

  state.player = {
    x: 0,
    targetX: 0,
    squadCount: 3 + saveObj.upgrades.squad,
    shield: 0,
    weapon: "rifle",
    drones: 0,
    fireRateMult: 1 + saveObj.upgrades.firerate * 0.1,
    damageMult: 1 + saveObj.upgrades.damage * 0.12,
    overdriveTimer: 0,
    fireCooldown: 0,
    droneCooldown: 0,
    hitFlash: 0,
    recoil: 0,
    stride: 0
  };

  state.gates = [];
  state.pods = [];
  state.barriers = [];
  state.enemies = [];
  state.bullets = [];
  state.enemyBullets = [];
  state.particles = [];
  state.shockwaves = [];
  state.muzzleFlashes = [];
  state.popups = [];
  state.boss = null;
}

export function computeTotalDps() {
  const p = state.player;
  const w = WEAPONS[p.weapon];
  const odMult = p.overdriveTimer > 0 ? 1.7 : 1;
  const squadDps = p.squadCount * w.damage * w.count * w.rate * p.damageMult * p.fireRateMult * odMult;
  const droneDps = p.drones * 34 * p.damageMult * p.fireRateMult;
  return Math.round(squadDps + droneDps);
}

export function getWorldSpeed() {
  return state.phase === "boss" ? 5.2 : BRIDGE_SPEED_BASE;
}
