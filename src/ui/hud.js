import { UPGRADE_DEFS, WEAPONS } from "../config/constants.js";
import { SECTORS } from "../config/sectors.js";
import { persistSave, save, upgradeCost } from "../core/storage.js";
import { audio } from "../core/audio.js";
import { view } from "../core/camera.js";
import { clamp, computeTotalDps, getAppMode, setAppModeRef, state } from "../game/state.js";

const hudLayer = document.getElementById("hudLayer");
const menuOverlay = document.getElementById("menuOverlay");
const pauseOverlay = document.getElementById("pauseOverlay");
const resultOverlay = document.getElementById("resultOverlay");

let selectedRunMode = save.unlockedSector;
let touchHintTimer = null;
let startMissionHook = null;
let resumeResetTimerHook = null;
let openHubHook = null;

export function getSelectedRunMode() {
  return selectedRunMode;
}

export function hideOrbitalUi() {
  hudLayer.classList.add("hidden");
  menuOverlay.classList.add("hidden");
  pauseOverlay.classList.add("hidden");
  resultOverlay.classList.add("hidden");
}

export function setAppMode(next) {
  setAppModeRef(next);
  hudLayer.classList.toggle("hidden", next !== "playing");
  menuOverlay.classList.toggle("hidden", next !== "menu");
  pauseOverlay.classList.toggle("hidden", next !== "paused");
  resultOverlay.classList.toggle("hidden", next !== "victory" && next !== "defeat");
  if (next === "menu") renderMenu();
}

export function pauseGame() {
  if (getAppMode() !== "playing") return;
  document.getElementById("pauseSectorInfo").textContent =
    state.mode === "endless" ? `Modo Infinito — ${Math.round(state.distance)}m` : `${state.sectorCfg.short}: ${state.sectorCfg.name}`;
  setAppMode("paused");
}

export function resumeGame() {
  if (getAppMode() !== "paused") return;
  if (resumeResetTimerHook) resumeResetTimerHook();
  setAppMode("playing");
}

export function showTouchHintBriefly() {
  const el = document.getElementById("touchHint");
  el.classList.remove("hidden", "fade-out");
  if (touchHintTimer) clearTimeout(touchHintTimer);
  touchHintTimer = setTimeout(() => {
    el.classList.add("fade-out");
    setTimeout(() => {
      if (el.classList.contains("fade-out")) el.classList.add("hidden");
    }, 420);
  }, 4500);
}

function updateMuteIcons() {
  document.getElementById("btnHudMute").textContent = save.muted ? "🔇" : "🔊";
}

export function updateHud() {
  const p = state.player;
  const w = WEAPONS[p.weapon];
  const sectorLbl = document.getElementById("hudSectorLabel");
  const progTxt = document.getElementById("hudProgressText");
  const progFill = document.getElementById("hudProgressFill");

  if (state.phase === "boss" && state.boss) {
    sectorLbl.textContent = `⚠ ${state.boss.name}`;
    const hpPct = Math.max(0, Math.ceil((state.boss.hp / state.boss.maxHp) * 100));
    progTxt.textContent = `${Math.ceil(state.boss.hp).toLocaleString("pt-BR")} HP`;
    progFill.style.width = `${hpPct}%`;
    progFill.classList.add("ob-boss-fill");
  } else if (state.mode === "endless") {
    sectorLbl.textContent = "Modo Infinito";
    progTxt.textContent = `${Math.round(state.distance)}m`;
    const nextPct = clamp(((state.distance % 840) / 840) * 100, 2, 100);
    progFill.style.width = `${nextPct}%`;
    progFill.classList.remove("ob-boss-fill");
  } else {
    sectorLbl.textContent = view.w < 520 ? state.sectorCfg.short : `${state.sectorCfg.short} — ${state.sectorCfg.name}`;
    const pct = clamp(Math.round((state.distance / state.sectorCfg.length) * 100), 0, 100);
    progTxt.textContent = `${pct}%`;
    progFill.style.width = `${pct}%`;
    progFill.classList.remove("ob-boss-fill");
  }

  document.getElementById("hudWeaponName").textContent = w.name;
  document.getElementById("hudWeaponName").style.color = w.color;
  document.getElementById("hudDpsText").textContent = `${computeTotalDps().toLocaleString("pt-BR")} DPS`;

  const chips = [];
  if (p.overdriveTimer > 0) {
    chips.push(`<span class="ob-buff-chip" style="border-color:#38bdf8;color:#7dd3fc;">⚡ OVERDRIVE ${p.overdriveTimer.toFixed(1)}s</span>`);
  }
  if (p.drones > 0) {
    chips.push(`<span class="ob-buff-chip" style="border-color:#10b981;color:#6ee7b7;">🛸 ${p.drones} Drone${p.drones > 1 ? "s" : ""}</span>`);
  }
  if (p.shield > 0) {
    chips.push(`<span class="ob-buff-chip" style="border-color:#34d399;color:#a7f3d0;">🛡 ${p.shield}</span>`);
  }
  document.getElementById("hudBuffStrip").innerHTML = chips.join("");
}

export function renderMenu() {
  document.getElementById("menuCreditsBadge").textContent = `⚡ ${save.credits.toLocaleString("pt-BR")} Cr`;

  const bossLabel = document.getElementById("menuBossPreview");
  if (selectedRunMode === "endless") {
    bossLabel.textContent = "Chefões escaláveis";
  } else {
    const sec = SECTORS[selectedRunMode - 1] || SECTORS[0];
    bossLabel.textContent = `Chefão: ${sec.boss.name}`;
  }

  const grid = document.getElementById("sectorGrid");
  grid.innerHTML = "";

  SECTORS.forEach((sec) => {
    const unlocked = sec.id <= save.unlockedSector;
    const stars = save.stars[sec.id] || 0;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "ob-sector-card" + (selectedRunMode === sec.id ? " selected" : "");
    btn.disabled = !unlocked;
    btn.innerHTML = `
      <div class="ob-sector-top">
        <span>${sec.short}</span>
        <span class="ob-stars">${unlocked ? ("★".repeat(stars) + "☆".repeat(3 - stars)) : "🔒"}</span>
      </div>
      <div class="ob-sector-sub">${sec.name}</div>
    `;
    btn.addEventListener("click", () => {
      audio.init();
      selectedRunMode = sec.id;
      renderMenu();
    });
    grid.appendChild(btn);
  });

  const endBtn = document.createElement("button");
  endBtn.type = "button";
  endBtn.className = "ob-sector-card endless" + (selectedRunMode === "endless" ? " selected" : "");
  endBtn.innerHTML = `
    <div style="min-width:0;flex:1 1 auto;">
      <div class="ob-sector-top" style="gap:8px;"><span>∞ Modo Infinito</span></div>
      <div class="ob-sector-sub">Puzzles contínuos & chefões escaláveis</div>
    </div>
    <div style="font-size:12px;font-weight:700;color:#7dd3fc;white-space:nowrap;flex-shrink:0;">Recorde: ${save.endlessBest.distance}m</div>
  `;
  endBtn.addEventListener("click", () => {
    audio.init();
    selectedRunMode = "endless";
    renderMenu();
  });
  grid.appendChild(endBtn);

  const upgGrid = document.getElementById("upgradeGrid");
  upgGrid.innerHTML = "";
  UPGRADE_DEFS.forEach((def) => {
    const lvl = save.upgrades[def.key];
    const isMax = lvl >= def.max;
    const cost = upgradeCost(def, lvl);
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "ob-upg-btn";
    btn.disabled = isMax || save.credits < cost;
    btn.innerHTML = `
      <div class="ob-upg-name">${def.name} <span style="color:#94a3b8;">Nv.${lvl}</span></div>
      <div class="ob-upg-stat">${def.formatBonus(lvl)}</div>
      <div class="ob-upg-cost">${isMax ? "MÁXIMO" : `⚡ ${cost} Cr`}</div>
    `;
    btn.addEventListener("click", () => {
      audio.init();
      if (isMax || save.credits < cost) return;
      save.credits -= cost;
      save.upgrades[def.key] = lvl + 1;
      persistSave();
      audio.playGateGood();
      renderMenu();
    });
    upgGrid.appendChild(btn);
  });
}

export function showVictoryModal() {
  const sId = state.sectorIdx;
  const sc = state.player.squadCount;
  const starsEarned = sc >= 25 ? 3 : (sc >= 10 ? 2 : 1);
  const totalCredits = state.creditsEarned + state.sectorCfg.rewardCredits + starsEarned * 15;

  save.credits += totalCredits;
  save.stars[sId] = Math.max(save.stars[sId] || 0, starsEarned);
  if (sId >= save.unlockedSector && sId < 6) {
    save.unlockedSector = sId + 1;
  }
  persistSave();
  audio.playVictory();

  document.getElementById("resultTitle").textContent = "SETOR CONQUISTADO!";
  document.getElementById("resultTitle").style.color = "#34d399";
  document.getElementById("resultStars").textContent = "★".repeat(starsEarned) + "☆".repeat(3 - starsEarned);
  document.getElementById("resultStars").style.display = "block";
  document.getElementById("resultSubtitle").textContent = `${state.sectorCfg.name} — Chefão neutralizado`;
  document.getElementById("resSquadVal").textContent = String(sc);
  document.getElementById("resSquadLbl").textContent = "Esquadrão";
  document.getElementById("resKillsVal").textContent = String(state.kills);
  document.getElementById("resCreditsVal").textContent = `+${totalCredits}`;

  const btnPrimary = document.getElementById("btnResultPrimary");
  btnPrimary.textContent = sId < 6 ? "PRÓXIMO SETOR" : "JOGAR MODO INFINITO";
  btnPrimary.dataset.action = sId < 6 ? "next" : "endless";
  document.getElementById("btnResultSecondary").textContent = "Voltar ao Hangar";

  setAppMode("victory");
}

export function showDefeatModal() {
  const isEndless = state.mode === "endless";
  const distM = Math.round(state.distance);
  const pct = isEndless ? distM : Math.min(99, Math.round((state.distance / state.sectorCfg.length) * 100));
  const bonus = isEndless ? Math.floor(distM / 25) : Math.max(10, Math.floor(pct * 0.35));
  const totalCredits = state.creditsEarned + bonus;

  save.credits += totalCredits;
  if (isEndless) {
    save.endlessBest.distance = Math.max(save.endlessBest.distance, distM);
    save.endlessBest.score = Math.max(save.endlessBest.score, state.score);
  }
  persistSave();
  audio.playDefeat();

  document.getElementById("resultTitle").textContent = isEndless ? "FIM DA CORRIDA" : "ESQUADRÃO ELIMINADO";
  document.getElementById("resultTitle").style.color = isEndless ? "#38bdf8" : "#fb7185";
  document.getElementById("resultStars").style.display = "none";
  document.getElementById("resultSubtitle").textContent = isEndless
    ? `Distância percorrida: ${distM}m (Recorde: ${save.endlessBest.distance}m)`
    : `${state.sectorCfg.name} — Progresso de ${pct}%`;

  document.getElementById("resSquadVal").textContent = isEndless ? `${distM}m` : `${pct}%`;
  document.getElementById("resSquadLbl").textContent = isEndless ? "Distância" : "Progresso";
  document.getElementById("resKillsVal").textContent = String(state.kills);
  document.getElementById("resCreditsVal").textContent = `+${totalCredits}`;

  const btnPrimary = document.getElementById("btnResultPrimary");
  btnPrimary.textContent = "TENTAR NOVAMENTE";
  btnPrimary.dataset.action = "retry";
  document.getElementById("btnResultSecondary").textContent = "Melhorias no Hangar";

  setAppMode("defeat");
}

export function initUi({ onStartMission, onResumeResetTimer, onOpenHub }) {
  startMissionHook = onStartMission;
  resumeResetTimerHook = onResumeResetTimer;
  openHubHook = onOpenHub;

  document.getElementById("btnStartMission").addEventListener("click", () => {
    if (startMissionHook) startMissionHook(selectedRunMode);
  });
  document.getElementById("btnHudPause").addEventListener("click", pauseGame);
  document.getElementById("btnHudMute").addEventListener("click", () => {
    audio.init();
    save.muted = !save.muted;
    persistSave();
    updateMuteIcons();
  });
  document.getElementById("btnResume").addEventListener("click", resumeGame);
  document.getElementById("btnRestartPause").addEventListener("click", () => {
    if (startMissionHook) startMissionHook(state.mode === "endless" ? "endless" : state.sectorIdx);
  });
  document.getElementById("btnMenuPause").addEventListener("click", () => {
    setAppMode("menu");
  });
  const btnOrbitalToHub = document.getElementById("btnOrbitalToHub");
  if (btnOrbitalToHub) {
    btnOrbitalToHub.addEventListener("click", () => {
      if (openHubHook) openHubHook();
    });
  }
  const btnHubPause = document.getElementById("btnHubPause");
  if (btnHubPause) {
    btnHubPause.addEventListener("click", () => {
      if (openHubHook) openHubHook();
    });
  }
  document.getElementById("btnResultPrimary").addEventListener("click", () => {
    const act = document.getElementById("btnResultPrimary").dataset.action;
    if (!startMissionHook) return;
    if (act === "next") {
      selectedRunMode = Math.min(6, state.sectorIdx + 1);
      startMissionHook(selectedRunMode);
    } else if (act === "endless") {
      selectedRunMode = "endless";
      startMissionHook("endless");
    } else {
      startMissionHook(state.mode === "endless" ? "endless" : state.sectorIdx);
    }
  });
  document.getElementById("btnResultSecondary").addEventListener("click", () => {
    setAppMode("menu");
  });

  updateMuteIcons();
  renderMenu();
}
