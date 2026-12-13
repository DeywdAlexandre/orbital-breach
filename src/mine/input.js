import { isMineActive } from "../core/appRouter.js";
import { audio } from "../core/audio.js";
import { canvas, view } from "../core/camera.js";
import { mineHitTargets } from "./overlay2d.js";
import { mineCameraState, scrollMineCameraBy } from "./scene.js";
import { tapShaft, unlockNextShaft } from "./simulation.js";

function hitTestRect(rect, px, py) {
  if (!rect) return false;
  return px >= rect.x && px <= rect.x + rect.w && py >= rect.y && py <= rect.y + rect.h;
}

export function initMineInput({ onOpenTab, onRefreshUi }) {
  let pointerId = null;
  let startX = 0;
  let startY = 0;
  let lastY = 0;
  let totalDist = 0;
  let lastDragTime = 0;
  let lastVelY = 0;

  canvas.addEventListener("pointerdown", (e) => {
    audio.init();
    if (!isMineActive()) return;
    pointerId = e.pointerId;
    startX = e.clientX;
    startY = e.clientY;
    lastY = e.clientY;
    totalDist = 0;
    lastDragTime = performance.now();
    lastVelY = 0;
    mineCameraState.velY = 0;
    try { canvas.setPointerCapture(e.pointerId); } catch {}
  });

  canvas.addEventListener("pointermove", (e) => {
    if (!isMineActive() || pointerId !== e.pointerId) return;
    const now = performance.now();
    const dy = e.clientY - lastY;
    const dx = e.clientX - startX;
    totalDist = Math.max(totalDist, Math.hypot(dx, e.clientY - startY));
    lastY = e.clientY;

    const worldPerPx = (mineCameraState.z * 0.92) / Math.max(400, view.h);
    const deltaWorld = dy * worldPerPx;
    scrollMineCameraBy(deltaWorld);

    const dtMs = Math.max(8, now - lastDragTime);
    lastVelY = (deltaWorld / dtMs) * 1000;
    lastDragTime = now;
  });

  function handleTap(clientX, clientY) {
    const rect = canvas.getBoundingClientRect();
    const px = clientX - rect.left;
    const py = clientY - rect.top;

    if (hitTestRect(mineHitTargets.unlockBtn, px, py)) {
      if (unlockNextShaft()) onRefreshUi();
      return;
    }

    for (let i = 0; i < mineHitTargets.geodes.length; i++) {
      const gRect = mineHitTargets.geodes[i];
      if (hitTestRect(gRect, px, py)) {
        tapShaft(gRect.idx);
        onRefreshUi();
        return;
      }
    }

    for (let i = 0; i < mineHitTargets.shafts.length; i++) {
      const shRect = mineHitTargets.shafts[i];
      if (hitTestRect(shRect, px, py)) {
        tapShaft(shRect.idx);
        onRefreshUi();
        return;
      }
    }

    if (hitTestRect(mineHitTargets.elevatorBox, px, py) || hitTestRect(mineHitTargets.refineryBox, px, py)) {
      onOpenTab("elevator");
    }
  }

  function endPointer(e) {
    if (pointerId !== e.pointerId) return;
    if (isMineActive()) {
      if (totalDist < 12) {
        handleTap(e.clientX, e.clientY);
      } else {
        mineCameraState.velY = Math.max(-22, Math.min(22, lastVelY * 0.72));
      }
    }
    pointerId = null;
    try { canvas.releasePointerCapture(e.pointerId); } catch {}
  }

  canvas.addEventListener("pointerup", endPointer);
  canvas.addEventListener("pointercancel", endPointer);

  canvas.addEventListener("wheel", (e) => {
    if (!isMineActive()) return;
    e.preventDefault();
    mineCameraState.velY = 0;
    scrollMineCameraBy(-e.deltaY * 0.015);
  }, { passive: false });
}
