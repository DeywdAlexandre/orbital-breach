import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { canvas } from "./camera.js";

let sharedRenderer = null;
let sharedEnvTexture = null;

export function getSharedRenderer() {
  if (sharedRenderer) return sharedRenderer;

  sharedRenderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    powerPreference: "high-performance",
    alpha: false
  });
  sharedRenderer.outputColorSpace = THREE.SRGBColorSpace;
  sharedRenderer.toneMapping = THREE.ACESFilmicToneMapping;
  sharedRenderer.toneMappingExposure = 1.25;
  sharedRenderer.shadowMap.enabled = true;
  sharedRenderer.shadowMap.type = THREE.PCFSoftShadowMap;
  const rect = canvas.getBoundingClientRect();
  const w = Math.max(320, rect.width || window.innerWidth);
  const h = Math.max(400, rect.height || window.innerHeight);
  sharedRenderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  sharedRenderer.setSize(w, h, false);
  return sharedRenderer;
}

export function getSharedEnvTexture() {
  if (sharedEnvTexture) return sharedEnvTexture;
  const renderer = getSharedRenderer();
  const pmrem = new THREE.PMREMGenerator(renderer);
  sharedEnvTexture = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  pmrem.dispose();
  return sharedEnvTexture;
}

export function resizeSharedRenderer(width, height, dpr) {
  if (!sharedRenderer) return;
  sharedRenderer.setPixelRatio(dpr);
  sharedRenderer.setSize(width, height, false);
}

export function clearSharedCanvas(hexColor = 0x050d18) {
  const renderer = getSharedRenderer();
  renderer.setClearColor(hexColor, 1);
  renderer.clear();
}
