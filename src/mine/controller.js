import { loadMineAssets, mineAssets } from "./assets.js";
import { initMineInput } from "./input.js";
import { renderMineOverlay2d } from "./overlay2d.js";
import { createMineSceneSetup, jumpMineCameraTo, mineCam, updateMineCamera } from "./scene.js";
import { createShaftsView } from "./shaftsView.js";
import { mineSim, syncSimWithSave, updateMineSim } from "./simulation.js";
import { computeOfflineEarnings, mineSave, persistMineSave } from "./storage.js";
import { createSurfaceView } from "./surfaceView.js";
import { forceOpenMineTab, hideMineUi, initMineUi, showMineUi, showOfflineEarningsModal, updateMineTopBar } from "./ui.js";

let mineEngine = null;
let uiAccum = 0;
let saveAccum = 0;

export async function initMineGame(onProgress, onOpenHub) {
  if (!mineEngine) {
    await loadMineAssets(onProgress);

    const setup = createMineSceneSetup();
    const surface = createSurfaceView(setup.scene, setup.lights);
    const shafts = createShaftsView(setup.scene, mineAssets.vfx);

    mineEngine = { setup, surface, shafts };
    syncSimWithSave();

    initMineUi({
      onOpenHub,
      onPrestigeResetView: () => shafts.resetBays()
    });
    initMineInput({
      onOpenTab: (tab) => forceOpenMineTab(tab),
      onRefreshUi: updateMineTopBar
    });

    window.addEventListener("beforeunload", persistMineSave);
    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState === "hidden") persistMineSave();
    });
  }
}

export function enterMineGame() {
  if (!mineEngine) return;
  syncSimWithSave();

  const offline = computeOfflineEarnings();
  if (offline > 0) {
    showOfflineEarningsModal(offline);
  } else {
    persistMineSave();
  }

  jumpMineCameraTo(-0.3);
  showMineUi();
  tickMineGame(0.016);
}

export function leaveMineGame() {
  persistMineSave();
  hideMineUi();
}

export function tickMineGame(dt) {
  if (!mineEngine) return;
  updateMineSim(dt);
  updateMineCamera(dt, mineEngine.setup);
  mineEngine.surface.update();
  mineEngine.shafts.update(dt);
  mineEngine.setup.renderer.render(mineEngine.setup.scene, mineCam);
  renderMineOverlay2d();

  uiAccum += dt;
  if (uiAccum >= 0.14) {
    uiAccum = 0;
    updateMineTopBar();
  }

  saveAccum += dt;
  if (saveAccum >= 8.0) {
    saveAccum = 0;
    persistMineSave();
  }
}
