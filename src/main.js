import { hideHubOverlay, initHub, showHubOverlay } from "./app/hub.js";
import { getActiveGame, isMineActive, isOrbitalActive, setActiveGame } from "./core/appRouter.js";
import { cam, clearOverlay2d, resizeCanvas } from "./core/camera.js";
import { initInput } from "./core/input.js";
import { initPwa } from "./core/pwa.js";
import { clearSharedCanvas } from "./core/webgl.js";
import { getAppMode, state } from "./game/state.js";
import { registerEndHandlers, startMission, updateGame } from "./game/simulation.js";
import { enterMineGame, initMineGame, leaveMineGame, tickMineGame } from "./mine/controller.js";
import { initRenderer, renderScene } from "./render/renderer.js";
import {
  getSelectedRunMode,
  hideOrbitalUi,
  initUi,
  pauseGame,
  resumeGame,
  setAppMode,
  showDefeatModal,
  showTouchHintBriefly,
  showVictoryModal,
  updateHud
} from "./ui/hud.js";

window.addEventListener("resize", resizeCanvas);
resizeCanvas();
initPwa();

let lastTime = performance.now();
let orbitalHudAccum = 0;
let orbitalBooted = false;
let mineBooted = false;
let switching = false;

state.player.squadCount = 5;

function setLoadingModal(visible, kicker = "", title = "", sub = "", pct = 0) {
  const ov = document.getElementById("loadingOverlay");
  const k = document.getElementById("loadingKickerText");
  const t = document.getElementById("loadingTitleText");
  const s = document.getElementById("loadingStatusText");
  const f = document.getElementById("loadingBarFill");
  if (!ov) return;
  if (visible) {
    ov.classList.remove("hidden", "fade-out");
    if (k) k.textContent = kicker;
    if (t) t.textContent = title;
    if (s) { s.textContent = sub; s.style.color = ""; }
    if (f) f.style.width = `${pct}%`;
  } else {
    ov.classList.add("fade-out");
    setTimeout(() => ov.classList.add("hidden"), 320);
  }
}

async function ensureOrbitalReady() {
  if (orbitalBooted) return;
  setLoadingModal(true, "SISTEMA ORBITAL v3", "ORBITAL BREACH", "Carregando arsenal 3D...", 5);
  initUi({
    onStartMission: startMission,
    onResumeResetTimer: () => { lastTime = performance.now(); },
    onOpenHub: () => openHub()
  });
  initInput({
    onPause: pauseGame,
    onResume: resumeGame,
    onStart: () => startMission(getSelectedRunMode())
  });
  registerEndHandlers({
    onModeChange: setAppMode,
    onTouchHint: showTouchHintBriefly,
    onUpdateHud: updateHud,
    onVictory: showVictoryModal,
    onDefeat: showDefeatModal
  });
  await initRenderer((done, total, label) => {
    const pct = Math.round((done / total) * 100);
    setLoadingModal(true, "SISTEMA ORBITAL v3", "ORBITAL BREACH", `Carregando arsenal 3D (${pct}%) — ${label}`, pct);
  });
  orbitalBooted = true;
}

async function ensureMineReady() {
  if (mineBooted) return;
  setLoadingModal(true, "MINERAÇÃO INDUSTRIAL 3D", "DEEP CORE TYCOON", "Montando máquinas Sculta e poços 3D...", 5);
  await initMineGame((done, total, label) => {
    const pct = Math.round((done / total) * 100);
    setLoadingModal(true, "MINERAÇÃO INDUSTRIAL 3D", "DEEP CORE TYCOON", `Preparando mina 3D (${pct}%) — ${label}`, pct);
  }, () => openHub());
  mineBooted = true;
}

export function openHub() {
  if (switching) return;
  if (isOrbitalActive()) hideOrbitalUi();
  if (isMineActive()) leaveMineGame();
  clearOverlay2d();
  clearSharedCanvas(0x060f1c);
  setActiveGame("hub");
  history.replaceState(null, "", "#hub");
  showHubOverlay();
}

export async function switchGame(target) {
  if (switching) return;
  switching = true;
  try {
    hideHubOverlay();
    if (isOrbitalActive() && target !== "orbital") hideOrbitalUi();
    if (isMineActive() && target !== "mine") leaveMineGame();
    clearOverlay2d();

    if (target === "orbital") {
      await ensureOrbitalReady();
      setActiveGame("orbital");
      history.replaceState(null, "", "#orbital");
      setAppMode("menu");
      lastTime = performance.now();
      renderScene(0.016);
      setLoadingModal(false);
    } else if (target === "mine") {
      await ensureMineReady();
      setActiveGame("mine");
      history.replaceState(null, "", "#mine");
      lastTime = performance.now();
      enterMineGame();
      setLoadingModal(false);
    }
  } catch (err) {
    console.error("Erro ao iniciar módulo 3D:", err);
    const detail = err?.message ? `Detalhe: ${err.message}` : "Toque aqui para voltar ao Portal de Jogos.";
    setLoadingModal(true, "ERRO WEBGL", "Falha no Motor 3D", detail, 100);
    const s = document.getElementById("loadingStatusText");
    const ov = document.getElementById("loadingOverlay");
    if (s) s.style.color = "#fb7185";
    const recover = () => {
      ov?.removeEventListener("click", recover);
      setLoadingModal(false);
      switching = false;
      openHub();
    };
    ov?.addEventListener("click", recover, { once: true });
    setTimeout(() => {
      if (getActiveGame() !== "orbital" && getActiveGame() !== "mine") recover();
    }, 2500);
  } finally {
    switching = false;
  }
}

function tick(now) {
  const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
  lastTime = now;

  if (isOrbitalActive() && orbitalBooted) {
    const mode = getAppMode();
    if (mode === "playing") {
      updateGame(dt);
      orbitalHudAccum += dt;
      if (orbitalHudAccum >= 0.08) {
        orbitalHudAccum = 0;
        updateHud();
      }
    } else if (mode === "menu") {
      state.elapsed += dt;
      state.scrollOffset = (state.scrollOffset + 12.5 * dt) % 16;
      state.player.squadCount = 5;
      state.player.stride += dt * 9;
      state.player.x = Math.sin(state.elapsed * 0.65) * 1.1;
      cam.x = state.player.x * 0.25;
    }
    renderScene(dt);
  } else if (isMineActive() && mineBooted) {
    tickMineGame(dt);
  }

  requestAnimationFrame(tick);
}

initHub({
  onSelectOrbital: () => switchGame("orbital"),
  onSelectMine: () => switchGame("mine")
});

clearSharedCanvas(0x060f1c);
requestAnimationFrame(tick);

const initialHash = window.location.hash;
if (initialHash === "#orbital") {
  switchGame("orbital");
} else if (initialHash === "#mine") {
  switchGame("mine");
} else {
  setActiveGame("hub");
  showHubOverlay();
}
void getActiveGame;
