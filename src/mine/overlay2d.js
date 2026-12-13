import * as THREE from "three";
import { overlayCtx as ctx, view } from "../core/camera.js";
import { roundRect } from "../game/state.js";
import {
  ELEVATOR_X,
  REFINERY_X,
  ROCK_FACE_X,
  SHAFT_SPACING,
  STRATA,
  formatKg,
  formatMoney,
  getElevatorStats,
  getShaftStats
} from "./config.js";
import { mineCam } from "./scene.js";
import { mineSim } from "./simulation.js";
import { mineSave } from "./storage.js";

export const mineHitTargets = {
  shafts: [],
  unlockBtn: null,
  elevatorBox: null,
  refineryBox: null
};

const tmpProj = new THREE.Vector3();

function projectMine(wx, wy, wz) {
  tmpProj.set(wx, wy, wz);
  const visible = tmpProj.distanceTo(mineCam.position) > 1;
  tmpProj.project(mineCam);
  return {
    x: (tmpProj.x * 0.5 + 0.5) * view.w,
    y: (-tmpProj.y * 0.5 + 0.5) * view.h,
    visible: visible && tmpProj.z > -1 && tmpProj.z < 1
  };
}

function drawPill(x, y, text, borderHex, bgHex = "rgba(8, 16, 28, 0.88)", textHex = "#f8fafc", fontPx = 12) {
  ctx.font = `800 ${fontPx}px system-ui, -apple-system, sans-serif`;
  const w = Math.max(64, ctx.measureText(text).width + 20);
  const h = fontPx + 13;
  const rx = Math.max(8, Math.min(view.w - w - 8, x - w * 0.5));
  const ry = y - h * 0.5;
  const cx = rx + w * 0.5;

  roundRect(ctx, rx, ry, w, h, 999);
  ctx.fillStyle = bgHex;
  ctx.fill();
  ctx.lineWidth = 1.6;
  ctx.strokeStyle = borderHex;
  ctx.stroke();

  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillStyle = textHex;
  ctx.fillText(text, cx, y + 0.5);
  return { x: rx, y: ry, w, h };
}

export function renderMineOverlay2d() {
  ctx.setTransform(view.dpr, 0, 0, view.dpr, 0, 0);
  ctx.clearRect(0, 0, view.w, view.h);

  mineHitTargets.shafts = [];
  mineHitTargets.unlockBtn = null;

  // Elevator screen hit target + load pill
  const elevPos = projectMine(ELEVATOR_X, mineSim.elevator.y + 1.25, 0.85);
  if (elevPos.visible && elevPos.y > 46 && elevPos.y < view.h - 46) {
    const elevStats = getElevatorStats(mineSave, mineSim.managers.elevator.active > 0);
    const loadTxt = `${formatKg(mineSim.elevator.loadKg)} / ${formatKg(elevStats.capacityKg)}`;
    const rect = drawPill(elevPos.x + 14, elevPos.y - 46, `🛗 ${loadTxt}`, "#f59e0b", "rgba(10, 18, 30, 0.90)", "#fde68a", 11);
    mineHitTargets.elevatorBox = { x: elevPos.x - 48, y: elevPos.y - 58, w: 96, h: 112, rect };
  } else {
    mineHitTargets.elevatorBox = null;
  }

  // Surface refinery badge + hit box
  const refPos = projectMine(REFINERY_X - 0.5, 4.1, 0.6);
  if (refPos.visible && refPos.y > 46 && refPos.y < view.h - 46) {
    const rect = drawPill(
      refPos.x,
      refPos.y,
      `🏭 Refinaria Nv.${mineSave.warehouseLevel}`,
      mineSim.managers.warehouse.active > 0 ? "#10b981" : "#fb923c",
      "rgba(12, 20, 32, 0.88)",
      "#fed7aa",
      11
    );
    mineHitTargets.refineryBox = { x: rect.x - 16, y: rect.y, w: rect.w + 32, h: rect.h + 115 };
  } else {
    mineHitTargets.refineryBox = null;
  }

  // Unlocked shaft badges + full-corridor tap targets
  const mgrShaft = mineSim.managers.shaft.active > 0;
  for (let i = 0; i < mineSim.shafts.length; i++) {
    const sh = mineSim.shafts[i];
    const st = STRATA[i];
    const stats = getShaftStats(mineSave, i, mgrShaft);
    const leftP = projectMine(-0.4, sh.y + 3.25, 0.5);
    const rightP = projectMine(ROCK_FACE_X + 0.3, sh.y + 0.1, 0.5);
    if (!leftP.visible || leftP.y < 20 || rightP.y > view.h + 40) continue;

    const midP = projectMine(3.0, sh.y + 3.35, 0.65);
    const boostIcon = sh.tapBoostTimer > 0 ? " ⚡" : "";
    const label = `Poço ${st.id} · Nv.${stats.lvl} · ${st.oreName} (${formatKg(sh.storedKg)})${boostIcon}`;
    drawPill(
      midP.x,
      midP.y,
      label,
      sh.tapBoostTimer > 0 ? "#facc15" : `#${st.emissiveHex.toString(16).padStart(6, "0")}`,
      "rgba(8, 15, 26, 0.86)",
      "#f8fafc",
      view.w < 460 ? 10 : 12
    );

    mineHitTargets.shafts.push({
      idx: i,
      x: Math.min(leftP.x, rightP.x),
      y: Math.min(leftP.y, rightP.y),
      w: Math.max(80, Math.abs(rightP.x - leftP.x)),
      h: Math.max(48, Math.abs(rightP.y - leftP.y))
    });
  }

  // Next unlockable shaft CTA pill floating on the locked bedrock slab
  if (mineSave.shafts.length < STRATA.length) {
    const nextIdx = mineSave.shafts.length;
    const st = STRATA[nextIdx];
    const unlockPos = projectMine(2.55, -(nextIdx + 1) * SHAFT_SPACING + 2.2, 1.3);
    if (unlockPos.visible && unlockPos.y > 52 && unlockPos.y < view.h - 52) {
      const canBuy = mineSave.cash >= st.unlockCost;
      const label = `🔓 Poço ${st.id} (${st.oreName}) — ${formatMoney(st.unlockCost)}`;
      mineHitTargets.unlockBtn = drawPill(
        unlockPos.x,
        unlockPos.y,
        label,
        canBuy ? "#34d399" : "#64748b",
        canBuy ? "rgba(6, 78, 59, 0.94)" : "rgba(15, 23, 42, 0.90)",
        canBuy ? "#ecfdf5" : "#cbd5e1",
        view.w < 460 ? 11 : 13
      );
    }
  }

  // Floating "+$XX" and pickaxe popups
  for (let i = 0; i < mineSim.popups.length; i++) {
    const p = mineSim.popups[i];
    const sp = projectMine(p.wx, p.wy, p.wz);
    if (!sp.visible) continue;
    const alpha = Math.max(0, Math.min(1, p.life / p.maxLife));
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.font = "900 15px system-ui, -apple-system, sans-serif";
    ctx.textAlign = "center";
    ctx.lineWidth = 4;
    ctx.strokeStyle = "rgba(4, 9, 17, 0.92)";
    ctx.strokeText(p.text, sp.x, sp.y);
    ctx.fillStyle = p.color;
    ctx.fillText(p.text, sp.x, sp.y);
    ctx.restore();
  }
}
