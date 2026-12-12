import { WEAPONS } from "../config/constants.js";
import { overlayCtx as ctx, projectToScreen, view } from "../core/camera.js";
import { clamp, getAppMode, roundRect, state } from "../game/state.js";

function podLabel(pod) {
  if (pod.rewardType === "weapon") return WEAPONS[pod.rewardArg]?.short?.toUpperCase() || "ARMA";
  if (pod.rewardType === "drone") return "DRONE";
  if (pod.rewardType === "overdrive") return "OVERDRIVE";
  return "+6 TROPAS";
}

function drawVignettes() {
  if (state.vignetteRed > 0.01) {
    const g = ctx.createRadialGradient(
      view.w * 0.5, view.h * 0.5, view.w * 0.25,
      view.w * 0.5, view.h * 0.5, view.w * 0.85
    );
    g.addColorStop(0, "rgba(239, 68, 68, 0)");
    g.addColorStop(1, `rgba(239, 68, 68, ${state.vignetteRed * 0.42})`);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, view.w, view.h);
  }
  if (state.vignetteCyan > 0.01) {
    const g = ctx.createRadialGradient(
      view.w * 0.5, view.h * 0.5, view.w * 0.28,
      view.w * 0.5, view.h * 0.5, view.w * 0.85
    );
    g.addColorStop(0, "rgba(56, 189, 248, 0)");
    g.addColorStop(1, `rgba(56, 189, 248, ${state.vignetteCyan * 0.3})`);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, view.w, view.h);
  }
}

function drawSquadBadge() {
  const p = state.player;
  if (p.squadCount <= 0) return;
  const pos = projectToScreen(p.x, 2.25, 0);
  if (!pos.visible) return;

  const txt = p.shield > 0 ? `${p.squadCount}  🛡${p.shield}` : String(p.squadCount);
  ctx.font = "800 14px system-ui, -apple-system, sans-serif";
  const tw = ctx.measureText(txt).width;
  const bw = Math.max(44, tw + 20);
  const bh = 25;
  const bx = pos.x - bw * 0.5;
  const by = pos.y - bh;

  roundRect(ctx, bx, by, bw, bh, 999);
  ctx.fillStyle = "rgba(6, 16, 28, 0.88)";
  ctx.fill();
  ctx.lineWidth = 1.6;
  ctx.strokeStyle = p.overdriveTimer > 0 ? "#fbbf24" : (p.shield > 0 ? "#10b981" : "#38bdf8");
  ctx.stroke();

  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillStyle = "#f8fafc";
  ctx.fillText(txt, pos.x, by + bh * 0.5 + 0.5);
}

function drawPodLabels() {
  for (const pod of state.pods) {
    if (pod.z > 65 || pod.z < 0) continue;
    const pos = projectToScreen(pod.x, 1.55, pod.z);
    if (!pos.visible) continue;

    let col = "#f59e0b";
    if (pod.rewardType === "weapon" && WEAPONS[pod.rewardArg]) col = WEAPONS[pod.rewardArg].color;
    else if (pod.rewardType === "drone") col = "#34d399";
    else if (pod.rewardType === "overdrive") col = "#38bdf8";

    const scale = clamp(18 / Math.max(8, pos.dist), 0.45, 1.05);
    const lbl = podLabel(pod);
    ctx.font = `800 ${Math.round(12 * scale)}px system-ui, sans-serif`;
    const bw = Math.max(54 * scale, ctx.measureText(lbl).width + 14 * scale);
    const bh = 20 * scale;

    roundRect(ctx, pos.x - bw * 0.5, pos.y - bh - 10 * scale, bw, bh, 6);
    ctx.fillStyle = "rgba(6, 16, 28, 0.86)";
    ctx.fill();
    ctx.lineWidth = 1.2;
    ctx.strokeStyle = col;
    ctx.stroke();

    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillStyle = col;
    ctx.fillText(lbl, pos.x, pos.y - bh * 0.5 - 10 * scale);

    // Compact HP bar
    const hpW = 46 * scale;
    const hpH = Math.max(4, 5 * scale);
    const hpPct = clamp(pod.hp / Math.max(1, pod.maxHp), 0, 1);
    ctx.fillStyle = "rgba(6, 16, 28, 0.88)";
    ctx.fillRect(pos.x - hpW * 0.5, pos.y - 6 * scale, hpW, hpH);
    ctx.fillStyle = col;
    ctx.fillRect(pos.x - hpW * 0.5 + 1, pos.y - 6 * scale + 1, (hpW - 2) * hpPct, hpH - 2);
  }
}

function drawEnemyAndBarrierBars() {
  for (const bar of state.barriers) {
    if (bar.z > 55 || bar.z < 0) continue;
    const pos = projectToScreen(bar.xCenter, 1.75, bar.z);
    if (!pos.visible) continue;
    const scale = clamp(18 / Math.max(8, pos.dist), 0.45, 1);
    const hpW = 58 * scale;
    const hpH = 6 * scale;
    const hpPct = clamp(bar.hp / Math.max(1, bar.maxHp), 0, 1);

    ctx.fillStyle = "rgba(6, 16, 28, 0.88)";
    ctx.fillRect(pos.x - hpW * 0.5, pos.y - hpH * 0.5, hpW, hpH);
    ctx.fillStyle = "#ef4444";
    ctx.fillRect(pos.x - hpW * 0.5 + 1, pos.y - hpH * 0.5 + 1, (hpW - 2) * hpPct, hpH - 2);
  }

  for (const e of state.enemies) {
    if (e.hp >= e.maxHp || e.z > 55 || e.z < 0) continue;
    const topY = e.type === "mech" ? 2.45 : (e.type === "trooper" ? 1.85 : 1.65);
    const pos = projectToScreen(e.x, topY, e.z);
    if (!pos.visible) continue;
    const scale = clamp(18 / Math.max(8, pos.dist), 0.42, 1);
    const bw = (e.type === "mech" ? 54 : 34) * scale;
    const bh = Math.max(3.5, 4.5 * scale);
    const pct = clamp(e.hp / Math.max(1, e.maxHp), 0, 1);

    ctx.fillStyle = "rgba(6, 16, 28, 0.86)";
    ctx.fillRect(pos.x - bw * 0.5, pos.y, bw, bh);
    ctx.fillStyle = e.type === "mech" ? "#f59e0b" : "#ef4444";
    ctx.fillRect(pos.x - bw * 0.5 + 1, pos.y + 1, (bw - 2) * pct, bh - 2);
  }

  if (state.boss && state.phase === "boss") {
    const b = state.boss;
    const pos = projectToScreen(b.x, 5.15, b.z);
    if (pos.visible) {
      const bw = clamp(view.w * 0.34, 150, 240);
      const bh = 9;
      const pct = clamp(b.hp / Math.max(1, b.maxHp), 0, 1);
      ctx.font = "800 12px system-ui, sans-serif";
      ctx.textAlign = "center";
      ctx.fillStyle = "#fbbf24";
      ctx.fillText(b.name.toUpperCase(), pos.x, pos.y - 10);

      roundRect(ctx, pos.x - bw * 0.5, pos.y - 3, bw, bh, 4);
      ctx.fillStyle = "rgba(6, 16, 28, 0.9)";
      ctx.fill();
      ctx.fillStyle = "#ef4444";
      roundRect(ctx, pos.x - bw * 0.5 + 1, pos.y - 2, Math.max(0, (bw - 2) * pct), bh - 2, 3);
      ctx.fill();
    }
  }
}

function drawPopups() {
  for (const pp of state.popups) {
    const pos = projectToScreen(pp.x, pp.y, pp.z);
    if (!pos.visible) continue;
    const a = clamp(pp.life / (pp.maxLife * 0.4), 0, 1);
    ctx.save();
    ctx.globalAlpha = a;
    const fontSize = Math.round(clamp(15 * (pp.scale || 1), 13, 21));
    ctx.font = `900 ${fontSize}px system-ui, -apple-system, sans-serif`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.lineWidth = 4;
    ctx.strokeStyle = "rgba(4, 10, 20, 0.92)";
    ctx.strokeText(pp.text, pos.x, pos.y);
    ctx.fillStyle = pp.color || "#38bdf8";
    ctx.fillText(pp.text, pos.x, pos.y);
    ctx.restore();
  }
}

export function renderOverlay2d() {
  ctx.setTransform(view.dpr, 0, 0, view.dpr, 0, 0);
  ctx.clearRect(0, 0, view.w, view.h);

  drawVignettes();
  if (getAppMode() === "playing") {
    drawSquadBadge();
    drawPodLabels();
    drawEnemyAndBarrierBars();
    drawPopups();
  }
}
