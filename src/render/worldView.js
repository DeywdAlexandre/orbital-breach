import * as THREE from "three";
import { WEAPONS } from "../config/constants.js";
import { clamp, state } from "../game/state.js";
import { assets, cloneModelInstance } from "./assetLoader.js";

const GATE_POOL = 14;
const LINK_POOL = 4;
const POD_POOL = 8;
const BARRIER_POOL = 8;

function formatGateLabel(g) {
  if (g.op === "add") return g.val >= 0 ? `+${g.val}` : `${g.val}`;
  if (g.op === "mul") return `×${g.val}`;
  if (g.op === "div") return `÷${g.val}`;
  if (g.op === "firerate") return `CADÊN. +${g.val}%`;
  if (g.op === "damage") return `DANO +${g.val}%`;
  if (g.op === "shield") return `ESCUDO +${g.val}`;
  return "";
}

function gateColors(g) {
  const positive = g.op === "mul" || g.op === "firerate" || g.op === "damage" || g.op === "shield" || (g.op === "add" && g.val >= 0);
  if (!positive) return { hex: "#ef4444", num: 0xef4444, glow: "rgba(239, 68, 68, 0.36)", dark: "rgba(69, 10, 10, 0.72)", border: "#fca5a5" };
  if (g.op === "damage") return { hex: "#f59e0b", num: 0xf59e0b, glow: "rgba(245, 158, 11, 0.34)", dark: "rgba(69, 26, 3, 0.72)", border: "#fcd34d" };
  if (g.op === "firerate" || g.op === "shield") return { hex: "#10b981", num: 0x10b981, glow: "rgba(16, 185, 129, 0.34)", dark: "rgba(6, 78, 59, 0.72)", border: "#6ee7b7" };
  return { hex: "#38bdf8", num: 0x38bdf8, glow: "rgba(56, 189, 248, 0.36)", dark: "rgba(12, 74, 110, 0.72)", border: "#bae6fd" };
}

function paintGateTexture(canvas, ctx, g) {
  const W = canvas.width;
  const H = canvas.height;
  const col = gateColors(g);

  ctx.clearRect(0, 0, W, H);

  const grad = ctx.createLinearGradient(0, 0, 0, H);
  grad.addColorStop(0, col.dark);
  grad.addColorStop(0.55, col.glow);
  grad.addColorStop(1, "rgba(6, 16, 28, 0.84)");
  ctx.fillStyle = grad;
  ctx.fillRect(8, 8, W - 16, H - 16);

  // Subtle horizontal scanlines
  ctx.fillStyle = "rgba(255, 255, 255, 0.04)";
  for (let y = 14; y < H - 14; y += 12) {
    ctx.fillRect(10, y, W - 20, 2);
  }

  // Neon frame
  ctx.strokeStyle = col.hex;
  ctx.lineWidth = 10;
  ctx.strokeRect(8, 8, W - 16, H - 16);
  ctx.strokeStyle = col.border;
  ctx.lineWidth = 3;
  ctx.strokeRect(16, 16, W - 32, H - 32);

  // Main label
  const txt = formatGateLabel(g);
  const longTxt = txt.length > 5;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.font = `900 ${longTxt ? 78 : 132}px system-ui, -apple-system, sans-serif`;
  ctx.shadowColor = col.hex;
  ctx.shadowBlur = 22;
  ctx.fillStyle = "#ffffff";
  ctx.fillText(txt, W * 0.5, g.shootable ? H * 0.43 : H * 0.5);
  ctx.shadowBlur = 0;

  if (g.linkId > 0) {
    ctx.font = "800 28px system-ui, sans-serif";
    ctx.fillStyle = "#fde68a";
    ctx.fillText("🔗 ELO", W * 0.5, 44);
  }

  if (g.shootable) {
    const ratio = clamp(g.chargePool / Math.max(1, g.dmgPerStep), 0, 1);
    ctx.font = "800 27px system-ui, sans-serif";
    ctx.fillStyle = "#e0f2fe";
    ctx.fillText(`🎯 ATIRE (+${g.step})`, W * 0.5, H * 0.72);

    const bw = W * 0.68;
    const bh = 20;
    const bx = (W - bw) * 0.5;
    const by = H * 0.82;
    ctx.fillStyle = "rgba(6, 16, 28, 0.9)";
    ctx.fillRect(bx, by, bw, bh);
    ctx.fillStyle = col.hex;
    ctx.fillRect(bx + 3, by + 3, Math.max(4, (bw - 6) * ratio), bh - 6);
    ctx.strokeStyle = "rgba(255,255,255,0.45)";
    ctx.lineWidth = 2;
    ctx.strokeRect(bx, by, bw, bh);
  }
}

export function createWorldView(scene) {
  const root = new THREE.Group();
  scene.add(root);

  const pillarMat = new THREE.MeshStandardMaterial({ color: 0x0f1f36, metalness: 0.78, roughness: 0.34 });
  const hitFlashMat = new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xfef3c7, emissiveIntensity: 1.5 });
  const pillarGeo = new THREE.BoxGeometry(0.24, 2.55, 0.32);

  // Gates pool
  const gates = [];
  for (let i = 0; i < GATE_POOL; i++) {
    const group = new THREE.Group();
    const pL = new THREE.Mesh(pillarGeo, pillarMat);
    const pR = new THREE.Mesh(pillarGeo, pillarMat);
    const lintel = new THREE.Mesh(new THREE.BoxGeometry(1, 0.22, 0.36), pillarMat);
    const stripMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8 });
    const topStrip = new THREE.Mesh(new THREE.BoxGeometry(1, 0.08, 0.4), stripMat);

    const texCanvas = document.createElement("canvas");
    texCanvas.width = 512;
    texCanvas.height = 320;
    const texCtx = texCanvas.getContext("2d");
    const tex = new THREE.CanvasTexture(texCanvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    const panelMat = new THREE.MeshBasicMaterial({ map: tex, transparent: true, side: THREE.DoubleSide, depthWrite: false });
    const panel = new THREE.Mesh(new THREE.PlaneGeometry(1, 2.18), panelMat);

    group.add(pL, pR, lintel, topStrip, panel);
    group.visible = false;
    root.add(group);
    gates.push({ group, pL, pR, lintel, topStrip, stripMat, panel, panelMat, texCanvas, texCtx, tex, cacheKey: "" });
  }

  // Linked gate horizontal plasma tethers
  const links = [];
  for (let i = 0; i < LINK_POOL; i++) {
    const m = new THREE.Mesh(
      new THREE.CylinderGeometry(0.06, 0.06, 1, 8),
      new THREE.MeshBasicMaterial({ color: 0xfbbf24, transparent: true, opacity: 0.9 })
    );
    m.rotation.z = Math.PI * 0.5;
    m.visible = false;
    root.add(m);
    links.push(m);
  }

  // Pods / weapon crates pool
  const pods = [];
  for (let i = 0; i < POD_POOL; i++) {
    const group = new THREE.Group();
    const crate = cloneModelInstance("lootbox");
    const crateMeshes = [];
    if (crate) {
      crate.scale.setScalar(1.22);
      crate.position.y = 0.08;
      crate.traverse((o) => { if (o.isMesh) crateMeshes.push({ mesh: o, origMat: o.material }); });
      group.add(crate);
    }
    const baseMat = new THREE.MeshBasicMaterial({
      map: assets.vfx.ring, color: 0xf59e0b, transparent: true, opacity: 0.8,
      blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide
    });
    const baseRing = new THREE.Mesh(new THREE.PlaneGeometry(2.1, 2.1), baseMat);
    baseRing.rotation.x = -Math.PI * 0.5;
    baseRing.position.y = 0.04;
    const flareMat = new THREE.SpriteMaterial({
      map: assets.vfx.flare, color: 0xf59e0b, transparent: true, opacity: 0.85,
      blending: THREE.AdditiveBlending, depthWrite: false
    });
    const flare = new THREE.Sprite(flareMat);
    flare.scale.set(1.6, 1.6, 1);
    flare.position.y = 1.4;

    group.add(baseRing, flare);
    group.visible = false;
    root.add(group);
    pods.push({ group, crate, crateMeshes, baseRing, baseMat, flareMat, isFlashing: false });
  }

  // Destructible laser barriers pool
  const barriers = [];
  const beamCoreMat = new THREE.MeshBasicMaterial({ color: 0xfef2f2 });
  const beamGlowMat = new THREE.MeshBasicMaterial({ color: 0xef4444, transparent: true, opacity: 0.72 });
  for (let i = 0; i < BARRIER_POOL; i++) {
    const group = new THREE.Group();
    const emL = cloneModelInstance("laser_emitter");
    const emR = cloneModelInstance("laser_emitter");
    if (emL) group.add(emL);
    if (emR) group.add(emR);

    const beams = [];
    for (let r = 0; r < 4; r++) {
      const y = 0.34 + r * 0.3;
      const core = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 1, 6), beamCoreMat);
      const glow = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.065, 1, 8), beamGlowMat);
      core.rotation.z = Math.PI * 0.5;
      glow.rotation.z = Math.PI * 0.5;
      core.position.y = y;
      glow.position.y = y;
      group.add(glow, core);
      beams.push(core, glow);
    }
    group.visible = false;
    root.add(group);
    barriers.push({ group, emL, emR, beams });
  }

  return {
    update() {
      // Update gates
      let linkIdx = 0;
      const seenLinks = new Set();
      for (let i = 0; i < GATE_POOL; i++) {
        const slot = gates[i];
        if (i >= state.gates.length) {
          slot.group.visible = false;
          continue;
        }
        const g = state.gates[i];
        slot.group.visible = true;

        const w = Math.max(1.4, g.xMax - g.xMin);
        const col = gateColors(g);
        const riseY = g.dissolved ? (1 - g.dissolveAlpha) * 1.4 : 0;
        const pulseScale = 1 + g.pulse * 0.065;

        slot.group.position.set(g.xCenter, riseY, -g.z);
        slot.group.scale.set(pulseScale, pulseScale, 1);

        const halfW = w * 0.5 - 0.14;
        slot.pL.position.set(-halfW, 1.27, 0);
        slot.pR.position.set(halfW, 1.27, 0);
        slot.lintel.scale.x = w;
        slot.lintel.position.set(0, 2.52, 0);
        slot.topStrip.scale.x = w - 0.1;
        slot.topStrip.position.set(0, 2.66, 0);
        slot.stripMat.color.setHex(col.num);

        slot.panel.scale.x = w - 0.34;
        slot.panel.position.set(0, 1.24, 0);
        slot.panelMat.opacity = clamp(g.dissolveAlpha, 0, 1);

        const chargeBucket = g.shootable ? Math.floor((g.chargePool / Math.max(1, g.dmgPerStep)) * 24) : 0;
        const nextKey = `${g.op}|${g.val}|${g.shootable}|${chargeBucket}|${g.linkId > 0}`;
        if (nextKey !== slot.cacheKey) {
          slot.cacheKey = nextKey;
          paintGateTexture(slot.texCanvas, slot.texCtx, g);
          slot.tex.needsUpdate = true;
        }

        if (g.linkId > 0 && !g.dissolved && !seenLinks.has(g.linkId) && linkIdx < LINK_POOL) {
          const twin = state.gates.find((o) => o !== g && o.linkId === g.linkId && !o.dissolved);
          if (twin) {
            seenLinks.add(g.linkId);
            const leftG = g.xCenter < twin.xCenter ? g : twin;
            const rightG = g.xCenter < twin.xCenter ? twin : g;
            const span = Math.max(0.2, rightG.xMin - leftG.xMax + 0.3);
            const linkMesh = links[linkIdx++];
            linkMesh.visible = true;
            linkMesh.scale.y = span;
            linkMesh.position.set((leftG.xMax + rightG.xMin) * 0.5, 2.52, -g.z);
          }
        }
      }
      for (let i = linkIdx; i < LINK_POOL; i++) links[i].visible = false;

      // Update pods
      for (let i = 0; i < POD_POOL; i++) {
        const slot = pods[i];
        if (i >= state.pods.length) {
          slot.group.visible = false;
          continue;
        }
        const pod = state.pods[i];
        slot.group.visible = true;
        slot.group.position.set(pod.x, 0, -pod.z);

        let colHex = "#f59e0b";
        if (pod.rewardType === "weapon" && WEAPONS[pod.rewardArg]) colHex = WEAPONS[pod.rewardArg].color;
        else if (pod.rewardType === "drone") colHex = "#34d399";
        else if (pod.rewardType === "overdrive") colHex = "#38bdf8";

        slot.baseMat.color.set(colHex);
        slot.flareMat.color.set(colHex);
        slot.baseRing.rotation.z = pod.rot * 0.9;
        if (slot.crate) {
          slot.crate.rotation.y = pod.rot;
          slot.crate.position.y = 0.1 + Math.sin(state.elapsed * 3.5 + i) * 0.08;
        }
        const wantFlash = pod.hitFlash > 0.2;
        if (wantFlash !== slot.isFlashing) {
          slot.isFlashing = wantFlash;
          for (const cm of slot.crateMeshes) {
            cm.mesh.material = wantFlash ? hitFlashMat : cm.origMat;
          }
        }
      }

      // Update laser barriers
      const pulseR = 0.85 + Math.sin(state.elapsed * 16) * 0.35;
      for (let i = 0; i < BARRIER_POOL; i++) {
        const slot = barriers[i];
        if (i >= state.barriers.length) {
          slot.group.visible = false;
          continue;
        }
        const bar = state.barriers[i];
        slot.group.visible = true;
        const w = Math.max(0.8, bar.xMax - bar.xMin);
        slot.group.position.set(bar.xCenter, 0, -bar.z);
        if (slot.emL) slot.emL.position.set(-w * 0.5, 0, 0);
        if (slot.emR) {
          slot.emR.position.set(w * 0.5, 0, 0);
          slot.emR.rotation.y = Math.PI;
        }
        for (const bm of slot.beams) {
          bm.scale.set(pulseR, w, pulseR);
        }
      }
    }
  };
}
