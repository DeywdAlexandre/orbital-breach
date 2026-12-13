import * as THREE from "three";
import { overlayCtx as ctx, view } from "../core/camera.js";
import { roundRect } from "../game/state.js";
import {
  CHUTE_X,
  ELEVATOR_X,
  REFINERY_X,
  SHAFT_SPACING,
  formatKg,
  formatMoney,
  getElevatorStats,
  getMineDef,
  getShaftStats
} from "./config.js";
import { mineCam } from "./scene.js";
import { getMineMissionStatus, mineSim } from "./simulation.js";
import { mineSave } from "./storage.js";

export const mineHitTargets = {
  shafts: [],
  geodes: [],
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

function drawReserveBar(rect, ratio, depleted, fillHex) {
  const barW = Math.min(186, Math.max(92, rect.w * 0.82));
  const barH = 5;
  const bx = rect.x + (rect.w - barW) * 0.5;
  const by = rect.y + rect.h + 4;

  roundRect(ctx, bx, by, barW, barH, 999);
  ctx.fillStyle = "rgba(8, 15, 26, 0.9)";
  ctx.fill();

  const clamped = Math.max(0, Math.min(1, ratio));
  if (depleted) {
    roundRect(ctx, bx, by, barW, barH, 999);
    ctx.fillStyle = "rgba(16, 185, 129, 0.25)";
    ctx.fill();
    ctx.lineWidth = 1;
    ctx.strokeStyle = "#34d399";
    ctx.stroke();
  } else if (clamped > 0.01) {
    roundRect(ctx, bx, by, Math.max(6, barW * clamped), barH, 999);
    ctx.fillStyle = fillHex;
    ctx.fill();
  }
}

export function renderMineOverlay2d() {
  ctx.setTransform(view.dpr, 0, 0, view.dpr, 0, 0);
  ctx.clearRect(0, 0, view.w, view.h);

  mineHitTargets.shafts = [];
  mineHitTargets.geodes = [];
  mineHitTargets.unlockBtn = null;

  const mine = getMineDef(mineSave.currentMineIdx);
  const mission = getMineMissionStatus();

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
      `🏭 Refinaria Nv.${mineSave.warehouseLevel}/${mine.caps.whLvl}`,
      mineSim.managers.warehouse.active > 0 ? "#10b981" : "#fb923c",
      "rgba(12, 20, 32, 0.88)",
      "#fed7aa",
      11
    );
    mineHitTargets.refineryBox = { x: rect.x - 16, y: rect.y, w: rect.w + 32, h: rect.h + 115 };
  } else {
    mineHitTargets.refineryBox = null;
  }

  // Unlocked shaft badges + hardness/heat status + geode CTAs
  const mgrShaft = mineSim.managers.shaft.active > 0;
  for (let i = 0; i < mineSim.shafts.length; i++) {
    const sh = mineSim.shafts[i];
    const st = mine.shafts[i];
    if (!st) continue;
    const stats = getShaftStats(mineSave, i, mgrShaft);
    const leftP = projectMine(CHUTE_X - 0.3, sh.y + 3.25, 0.5);
    const rightP = projectMine(sh.visualFaceX + 0.5, sh.y + 0.1, 0.5);
    if (!leftP.visible || leftP.y < 20 || rightP.y > view.h + 40) continue;

    const midX = Math.max(0.8, (CHUTE_X + sh.visualFaceX) * 0.5);
    const midP = projectMine(midX, sh.y + 3.45, 0.65);
    const accentHex = `#${st.emissiveHex.toString(16).padStart(6, "0")}`;

    let label = "";
    let border = accentHex;
    let bg = "rgba(8, 15, 26, 0.88)";
    let txtColor = "#f8fafc";

    if (sh.depleted) {
      const storedSuffix = sh.storedKg > 0.1 ? ` · 📦 ${formatKg(sh.storedKg)}` : "";
      label = `Poço ${st.id} · ${st.oreName} · ✓ ESGOTADO${storedSuffix}`;
      border = "#34d399";
      bg = "rgba(6, 55, 42, 0.90)";
      txtColor = "#a7f3d0";
    } else {
      const boostIcon = sh.tapBoostTimer > 0 && !sh.overheated ? " ⚡" : "";
      let statusTag = "";
      if (sh.overheated) {
        statusTag = " · 🌡️ Resfriando";
        border = "#fb7185";
      } else if (sh.seismicTimer > 0) {
        statusTag = ` · 🧨 ${Math.ceil(sh.seismicTimer)}s`;
        border = "#fb923c";
      } else if (sh.rockLayer?.isBlocked) {
        statusTag = ` · 🛡️ ${sh.rockLayer.zoneName} (T${sh.rockLayer.reqTier})`;
        border = "#f43f5e";
      } else if (sh.tapBoostTimer > 0) {
        border = "#facc15";
      }
      const chuteTxt = sh.storedKg >= 0.5 ? ` · 📦 ${formatKg(sh.storedKg)}` : "";
      label = `Poço ${st.id} Nv.${stats.lvl} · ${st.oreName} · ${formatKg(sh.remainingKg)}/${formatKg(sh.maxReserveKg)}${chuteTxt}${statusTag}${boostIcon}`;
    }

    const rect = drawPill(
      midP.x,
      midP.y,
      label,
      border,
      bg,
      txtColor,
      view.w < 460 ? 9.5 : 11
    );
    drawReserveBar(rect, sh.remainingKg / Math.max(1, sh.maxReserveKg), sh.depleted, border);

    if (sh.geodeActive) {
      const geodePos = projectMine(sh.visualFaceX - 0.35, sh.y + 2.25, 0.75);
      if (geodePos.visible && geodePos.y > 42 && geodePos.y < view.h - 42) {
        const gRect = drawPill(
          geodePos.x,
          geodePos.y,
          `💠 GEODO! TOQUE (${Math.ceil(sh.geodeTimer)}s)`,
          "#38bdf8",
          "rgba(12, 74, 110, 0.95)",
          "#e0f2fe",
          view.w < 460 ? 10 : 11.5
        );
        mineHitTargets.geodes.push({ idx: i, ...gRect });
      }
    }

    mineHitTargets.shafts.push({
      idx: i,
      x: Math.min(leftP.x, rightP.x),
      y: Math.min(leftP.y, rightP.y),
      w: Math.max(96, Math.abs(rightP.x - leftP.x)),
      h: Math.max(54, Math.abs(rightP.y - leftP.y))
    });
  }

  // Next unlockable shaft CTA pill floating on the locked bedrock slab
  if (mission.nextShaft) {
    const nextIdx = mineSave.shafts.length;
    const st = mission.nextShaft;
    const unlockPos = projectMine(2.75, -(nextIdx + 1) * SHAFT_SPACING + 2.2, 1.3);
    if (unlockPos.visible && unlockPos.y > 52 && unlockPos.y < view.h - 52) {
      let label = "";
      let border = "#64748b";
      let bg = "rgba(15, 23, 42, 0.90)";
      let txt = "#cbd5e1";

      if (mission.isFreeUnlockAvailable) {
        label = `🎁 Poço ${st.id} (${st.oreName} · ${formatKg(st.reserveKg)}) — LIBERAR GRÁTIS!`;
        border = "#fbbf24";
        bg = "rgba(6, 78, 59, 0.96)";
        txt = "#fef08a";
      } else {
        const canBuy = mineSave.cash >= st.unlockCost;
        label = `🔓 Poço ${st.id} (${st.oreName} · ${formatKg(st.reserveKg)}) — ${formatMoney(st.unlockCost)}`;
        border = canBuy ? "#34d399" : "#64748b";
        bg = canBuy ? "rgba(6, 78, 59, 0.94)" : "rgba(15, 23, 42, 0.90)";
        txt = canBuy ? "#ecfdf5" : "#cbd5e1";
      }

      mineHitTargets.unlockBtn = drawPill(
        unlockPos.x,
        unlockPos.y,
        label,
        border,
        bg,
        txt,
        view.w < 460 ? 10.5 : 12.5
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
