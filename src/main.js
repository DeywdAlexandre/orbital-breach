import { cam, resizeCanvas } from "./core/camera.js";
import { initInput } from "./core/input.js";
import { getAppMode, state } from "./game/state.js";
import { registerEndHandlers, startMission, updateGame } from "./game/simulation.js";
import { initRenderer, renderScene } from "./render/renderer.js";
import {
  getSelectedRunMode,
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

let lastTime = performance.now();
let hudAccum = 0;

// Preview squad marching on bridge behind menu
state.player.squadCount = 5;

initUi({
  onStartMission: startMission,
  onResumeResetTimer: () => { lastTime = performance.now(); }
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

function tick(now) {
  const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
  lastTime = now;

  const mode = getAppMode();
  if (mode === "playing") {
    updateGame(dt);
    hudAccum += dt;
    if (hudAccum >= 0.08) {
      hudAccum = 0;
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
  requestAnimationFrame(tick);
}

async function boot() {
  const loadingOverlay = document.getElementById("loadingOverlay");
  const loadingStatus = document.getElementById("loadingStatusText");
  const loadingFill = document.getElementById("loadingBarFill");

  try {
    await initRenderer((done, total, label) => {
      const pct = Math.round((done / total) * 100);
      if (loadingFill) loadingFill.style.width = `${pct}%`;
      if (loadingStatus) loadingStatus.textContent = `Carregando arsenal 3D (${pct}%) — ${label}`;
    });

    if (loadingFill) loadingFill.style.width = "100%";
    if (loadingStatus) loadingStatus.textContent = "Arsenal 3D pronto!";

    setAppMode("menu");
    lastTime = performance.now();
    renderScene(0.016);
    requestAnimationFrame(tick);

    if (loadingOverlay) {
      loadingOverlay.classList.add("fade-out");
      setTimeout(() => loadingOverlay.classList.add("hidden"), 380);
    }
  } catch (err) {
    console.error("Erro ao inicializar motor 3D:", err);
    if (loadingStatus) {
      loadingStatus.textContent = "Falha ao carregar recursos WebGL/3D. Recarregue a página.";
      loadingStatus.style.color = "#fb7185";
    }
  }
}

boot();
