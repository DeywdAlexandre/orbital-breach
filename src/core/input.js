import { BRIDGE_HALF_W, MAX_PLAYER_X } from "../config/constants.js";
import { isOrbitalActive } from "./appRouter.js";
import { audio } from "../core/audio.js";
import { canvas, getBridgePixelWidthAtPlayer, view } from "../core/camera.js";
import { clamp, getAppMode, state } from "../game/state.js";

export const keysDown = {};
let activeTouchId = null;
let lastPointerX = 0;

export function initInput({ onPause, onResume, onStart }) {
  window.addEventListener("keydown", (e) => {
    if (!isOrbitalActive()) return;
    keysDown[e.code] = true;
    const mode = getAppMode();
    if (mode === "playing" && (e.code === "Escape" || e.code === "KeyP")) {
      e.preventDefault();
      onPause();
    } else if (mode === "paused" && (e.code === "Escape" || e.code === "KeyP")) {
      e.preventDefault();
      onResume();
    } else if (mode === "menu" && (e.code === "Space" || e.code === "Enter")) {
      e.preventDefault();
      onStart();
    }
  });

  window.addEventListener("keyup", (e) => {
    keysDown[e.code] = false;
  });

  canvas.addEventListener("contextmenu", (e) => e.preventDefault());

  canvas.addEventListener("pointerdown", (e) => {
    audio.init();
    if (!isOrbitalActive() || getAppMode() !== "playing") return;
    activeTouchId = e.pointerId;
    lastPointerX = e.clientX;
    try { canvas.setPointerCapture(e.pointerId); } catch {}
  });

  canvas.addEventListener("pointermove", (e) => {
    if (!isOrbitalActive() || getAppMode() !== "playing") return;

    if (e.pointerType === "mouse") {
      if (activeTouchId === e.pointerId) {
        const dx = e.clientX - lastPointerX;
        lastPointerX = e.clientX;
        const bw = getBridgePixelWidthAtPlayer();
        state.player.targetX = clamp(
          state.player.targetX + (dx / bw) * (BRIDGE_HALF_W * 2) * 1.25,
          -MAX_PLAYER_X,
          MAX_PLAYER_X
        );
      } else if (Math.abs(e.movementX) > 0 || e.buttons === 0) {
        const rect = canvas.getBoundingClientRect();
        const relX = (e.clientX - rect.left) - view.w * 0.5;
        const bw = getBridgePixelWidthAtPlayer();
        const worldX = (relX / (bw * 0.5)) * MAX_PLAYER_X;
        state.player.targetX = clamp(worldX, -MAX_PLAYER_X, MAX_PLAYER_X);
      }
    } else if (activeTouchId === e.pointerId) {
      const dx = e.clientX - lastPointerX;
      lastPointerX = e.clientX;
      const bw = getBridgePixelWidthAtPlayer();
      const deltaWorld = (dx / bw) * (BRIDGE_HALF_W * 2) * 1.42;
      state.player.targetX = clamp(state.player.targetX + deltaWorld, -MAX_PLAYER_X, MAX_PLAYER_X);
    }
  });

  function endPointer(e) {
    if (activeTouchId === e.pointerId) {
      activeTouchId = null;
      try { canvas.releasePointerCapture(e.pointerId); } catch {}
    }
  }

  canvas.addEventListener("pointerup", endPointer);
  canvas.addEventListener("pointercancel", endPointer);
}
