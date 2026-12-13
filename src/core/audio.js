import { save } from "./storage.js";

export const audio = {
  ctx: null,
  lastSfx: {},

  init() {
    if (this.ctx) {
      if (this.ctx.state === "suspended") this.ctx.resume().catch(() => {});
      return;
    }
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    try {
      this.ctx = new AudioCtx();
    } catch {
      this.ctx = null;
    }
  },

  canPlay(tag, minMs) {
    if (save.muted || !this.ctx || this.ctx.state !== "running") return false;
    const now = performance.now();
    if (this.lastSfx[tag] && now - this.lastSfx[tag] < minMs) return false;
    this.lastSfx[tag] = now;
    return true;
  },

  tone(freq, endFreq, dur, type, gainVal, delay = 0) {
    if (!this.ctx) return;
    const t0 = this.ctx.currentTime + delay;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t0);
    if (endFreq && endFreq !== freq) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, endFreq), t0 + dur);
    }
    gain.gain.setValueAtTime(0.0001, t0);
    gain.gain.linearRampToValueAtTime(gainVal, t0 + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    osc.start(t0);
    osc.stop(t0 + dur + 0.02);
  },

  playShoot(sfxType) {
    if (sfxType === "pulse" && this.canPlay("shoot", 70)) {
      this.tone(760, 280, 0.06, "triangle", 0.045);
    } else if (sfxType === "shotgun" && this.canPlay("shoot", 110)) {
      this.tone(240, 75, 0.11, "sawtooth", 0.065);
    } else if (sfxType === "vulcan" && this.canPlay("shoot", 48)) {
      this.tone(520, 210, 0.04, "square", 0.032);
    } else if (sfxType === "railgun" && this.canPlay("shoot", 140)) {
      this.tone(1280, 180, 0.14, "sawtooth", 0.07);
    } else if (sfxType === "rocket" && this.canPlay("shoot", 120)) {
      this.tone(310, 90, 0.13, "triangle", 0.065);
    }
  },

  playChargeTick(val) {
    if (!this.canPlay("charge", 45)) return;
    const f = 420 + Math.min(28, Math.max(-10, val)) * 18;
    this.tone(f, f * 1.15, 0.045, "sine", 0.04);
  },

  playGateFlip() {
    if (!this.canPlay("flip", 100)) return;
    this.tone(523, 784, 0.12, "triangle", 0.08, 0);
    this.tone(784, 1046, 0.16, "sine", 0.09, 0.07);
  },

  playGateGood() {
    if (!this.canPlay("gate", 90)) return;
    this.tone(440, 660, 0.09, "sine", 0.075, 0);
    this.tone(660, 880, 0.13, "triangle", 0.075, 0.05);
  },

  playGateBad() {
    if (!this.canPlay("gate", 90)) return;
    this.tone(210, 110, 0.16, "sawtooth", 0.075);
  },

  playPodBreak() {
    if (!this.canPlay("pod", 100)) return;
    this.tone(523, 659, 0.09, "triangle", 0.08, 0);
    this.tone(659, 1046, 0.16, "triangle", 0.09, 0.06);
  },

  playEnemyPop() {
    if (!this.canPlay("pop", 55)) return;
    this.tone(280, 120, 0.06, "triangle", 0.045);
  },

  playBossAlert() {
    if (!this.canPlay("bossAlert", 500)) return;
    this.tone(190, 290, 0.22, "sawtooth", 0.08, 0);
    this.tone(190, 290, 0.22, "sawtooth", 0.08, 0.26);
  },

  playVictory() {
    if (!this.canPlay("end", 400)) return;
    [523, 659, 784, 1046].forEach((f, i) => {
      this.tone(f, f * 1.02, 0.18, "triangle", 0.085, i * 0.09);
    });
  },

  playDefeat() {
    if (!this.canPlay("end", 400)) return;
    [320, 240, 170].forEach((f, i) => {
      this.tone(f, f * 0.85, 0.2, "sawtooth", 0.07, i * 0.12);
    });
  },

  playPickaxe() {
    if (!this.canPlay("pickaxe", 75)) return;
    this.tone(620, 240, 0.045, "triangle", 0.04);
  },

  playCash() {
    if (!this.canPlay("cash", 90)) return;
    this.tone(784, 1046, 0.07, "sine", 0.055, 0);
    this.tone(1046, 1318, 0.09, "triangle", 0.05, 0.05);
  },

  playUpgrade() {
    if (!this.canPlay("mineUpg", 80)) return;
    this.tone(440, 660, 0.08, "triangle", 0.07, 0);
    this.tone(660, 880, 0.11, "sine", 0.065, 0.045);
  },

  playElevatorDing() {
    if (!this.canPlay("elevDing", 600)) return;
    this.tone(880, 890, 0.14, "sine", 0.045);
  },

  playManagerPower() {
    if (!this.canPlay("mgrPower", 250)) return;
    this.tone(392, 587, 0.10, "triangle", 0.075, 0);
    this.tone(587, 987, 0.16, "triangle", 0.08, 0.08);
  },

  playShaftClear() {
    if (!this.canPlay("shaftClear", 300)) return;
    this.tone(523.25, 587.33, 0.10, "triangle", 0.075, 0);
    this.tone(659.25, 783.99, 0.12, "triangle", 0.08, 0.08);
    this.tone(1046.5, 1174.66, 0.18, "sine", 0.085, 0.17);
  },

  playBlast() {
    if (!this.canPlay("blast", 260)) return;
    this.tone(155, 42, 0.28, "sawtooth", 0.10, 0);
    this.tone(92, 28, 0.26, "triangle", 0.09, 0.02);
  },

  playGeode() {
    if (!this.canPlay("geode", 180)) return;
    this.tone(987.77, 1318.51, 0.09, "sine", 0.075, 0);
    this.tone(1318.51, 1760.0, 0.14, "triangle", 0.08, 0.06);
  }
};
