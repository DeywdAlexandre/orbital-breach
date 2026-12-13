import * as THREE from "three";
import { BRIDGE_HALF_W } from "../config/constants.js";
import { resizeSharedRenderer } from "./webgl.js";

export const canvas = document.getElementById("gameCanvas");
export const overlayCanvas = document.getElementById("overlayCanvas");
export const overlayCtx = overlayCanvas.getContext("2d");

export const view = { w: 800, h: 600, dpr: 1 };
export const cam = { x: 0, y: 6.7, z: 10.4, shake: 0, shakeX: 0, shakeY: 0 };

export const threeCam = new THREE.PerspectiveCamera(48, 16 / 9, 0.25, 220);

const projVec = new THREE.Vector3();
const lookTarget = new THREE.Vector3();
const resizeListeners = new Set();

function clampVal(v, lo, hi) {
  return v < lo ? lo : (v > hi ? hi : v);
}

export function attachRendererCameraTarget() {
  resizeCanvas();
}

export function registerResizeListener(fn) {
  resizeListeners.add(fn);
  return () => resizeListeners.delete(fn);
}

export function clearOverlay2d() {
  overlayCtx.setTransform(1, 0, 0, 1, 0, 0);
  overlayCtx.clearRect(0, 0, overlayCanvas.width, overlayCanvas.height);
}

export function resizeCanvas() {
  const rect = canvas.getBoundingClientRect();
  view.w = Math.max(320, rect.width || window.innerWidth);
  view.h = Math.max(400, rect.height || window.innerHeight);
  view.dpr = Math.min(window.devicePixelRatio || 1, 2);

  overlayCanvas.width = Math.round(view.w * view.dpr);
  overlayCanvas.height = Math.round(view.h * view.dpr);

  const aspect = view.w / view.h;
  threeCam.aspect = aspect;

  if (aspect < 0.85) {
    threeCam.fov = clampVal(58 / Math.pow(aspect, 0.27), 66, 73);
    cam.y = 10.6;
    cam.z = 16.8;
  } else if (aspect < 1.1) {
    threeCam.fov = 56;
    cam.y = 9.2;
    cam.z = 14.8;
  } else {
    threeCam.fov = 52;
    cam.y = 8.4;
    cam.z = 13.8;
  }

  threeCam.updateProjectionMatrix();
  resizeSharedRenderer(view.w, view.h, view.dpr);
  resizeListeners.forEach((fn) => fn(view));
}

export function syncThreeCamera() {
  threeCam.position.set(cam.x + cam.shakeX, cam.y + cam.shakeY, cam.z);
  lookTarget.set(cam.x * 0.45, 1.0, -22);
  threeCam.lookAt(lookTarget);
  threeCam.updateMatrixWorld();
}

export function projectToScreen(wx, wy, wz) {
  projVec.set(wx, wy, -wz);
  const dist = projVec.distanceTo(threeCam.position);
  projVec.project(threeCam);
  const visible = projVec.z > -1 && projVec.z < 1;
  return {
    x: (projVec.x * 0.5 + 0.5) * view.w,
    y: (-projVec.y * 0.5 + 0.5) * view.h,
    visible,
    dist
  };
}

export function getBridgePixelWidthAtPlayer() {
  const pL = projectToScreen(-BRIDGE_HALF_W, 0, 0);
  const pR = projectToScreen(BRIDGE_HALF_W, 0, 0);
  if (!pL.visible || !pR.visible) return Math.max(180, view.w * 0.6);
  return Math.max(140, Math.abs(pR.x - pL.x));
}
