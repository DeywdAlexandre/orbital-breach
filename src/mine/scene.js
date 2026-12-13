import * as THREE from "three";
import { registerResizeListener, resizeCanvas, view } from "../core/camera.js";
import { getSharedEnvTexture, getSharedRenderer } from "../core/webgl.js";
import { SHAFT_SPACING } from "./config.js";
import { mineSave } from "./storage.js";

export const mineCam = new THREE.PerspectiveCamera(52, 16 / 9, 0.3, 120);

export const mineCameraState = {
  x: 2.0,
  y: -0.3,
  z: 16.5,
  targetY: -0.3,
  velY: 0,
  minY: -12,
  maxY: 1.6
};

export function createMineSceneSetup() {
  const renderer = getSharedRenderer();
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x0c1624);
  scene.fog = new THREE.FogExp2(0x0b1522, 0.0085);
  scene.environment = getSharedEnvTexture();
  scene.environmentIntensity = 0.62;

  const hemi = new THREE.HemisphereLight(0xbae6fd, 0x292524, 1.15);
  scene.add(hemi);

  const keyLight = new THREE.DirectionalLight(0xfff4e0, 2.0);
  keyLight.position.set(-8, 14, 18);
  keyLight.castShadow = true;
  keyLight.shadow.mapSize.set(1024, 1024);
  keyLight.shadow.camera.near = 2;
  keyLight.shadow.camera.far = 56;
  keyLight.shadow.camera.left = -14;
  keyLight.shadow.camera.right = 14;
  keyLight.shadow.camera.top = 18;
  keyLight.shadow.camera.bottom = -22;
  keyLight.shadow.bias = -0.0007;
  scene.add(keyLight);
  scene.add(keyLight.target);

  const fillLight = new THREE.DirectionalLight(0x38bdf8, 0.72);
  fillLight.position.set(14, 6, 14);
  scene.add(fillLight);

  const elevLight = new THREE.PointLight(0xfef08a, 2.6, 13, 1.5);
  elevLight.position.set(-2.4, 1.2, 2.2);
  scene.add(elevLight);

  const refineryLight = new THREE.PointLight(0xf97316, 3.0, 14, 1.4);
  refineryLight.position.set(5.4, 2.2, 2.5);
  scene.add(refineryLight);

  // Subtle industrial sky dome gradient + distant mountains behind surface
  const skyPanel = new THREE.Mesh(
    new THREE.PlaneGeometry(70, 26),
    new THREE.MeshBasicMaterial({ color: 0x162944, fog: false })
  );
  skyPanel.position.set(2, 12.5, -16);
  scene.add(skyPanel);

  const horizonGlow = new THREE.Mesh(
    new THREE.PlaneGeometry(70, 10),
    new THREE.MeshBasicMaterial({ color: 0x2d3f5e, transparent: true, opacity: 0.75, fog: false })
  );
  horizonGlow.position.set(2, 4.5, -15.5);
  scene.add(horizonGlow);

  registerResizeListener(resizeMineCamera);
  resizeCanvas();

  return {
    renderer,
    scene,
    lights: { keyLight, fillLight, elevLight, refineryLight }
  };
}

export function resizeMineCamera(v) {
  const aspect = Math.max(0.35, v.w / Math.max(1, v.h));
  mineCam.aspect = aspect;

  if (aspect < 0.78) {
    mineCam.fov = 56;
    mineCameraState.x = 2.1;
    mineCameraState.z = 24.8;
  } else if (aspect < 1.1) {
    mineCam.fov = 52;
    mineCameraState.x = 2.0;
    mineCameraState.z = 20.2;
  } else {
    mineCam.fov = 48;
    mineCameraState.x = 2.0;
    mineCameraState.z = 16.2;
  }
  mineCam.updateProjectionMatrix();
}

export function clampMineCameraBounds() {
  const count = mineSave.shafts.length;
  mineCameraState.maxY = 1.6;
  mineCameraState.minY = Math.min(-3.0, -(count + 1) * SHAFT_SPACING + 0.5);
  if (mineCameraState.targetY > mineCameraState.maxY) mineCameraState.targetY = mineCameraState.maxY;
  if (mineCameraState.targetY < mineCameraState.minY) mineCameraState.targetY = mineCameraState.minY;
}

export function scrollMineCameraBy(deltaY) {
  clampMineCameraBounds();
  mineCameraState.targetY += deltaY;
  clampMineCameraBounds();
}

export function jumpMineCameraTo(targetY) {
  clampMineCameraBounds();
  mineCameraState.velY = 0;
  mineCameraState.targetY = Math.max(mineCameraState.minY, Math.min(mineCameraState.maxY, targetY));
}

export function updateMineCamera(dt, setup) {
  clampMineCameraBounds();
  if (Math.abs(mineCameraState.velY) > 0.05) {
    mineCameraState.targetY += mineCameraState.velY * dt;
    mineCameraState.velY *= Math.pow(0.06, dt);
    clampMineCameraBounds();
  } else {
    mineCameraState.velY = 0;
  }

  mineCameraState.y += (mineCameraState.targetY - mineCameraState.y) * Math.min(1, dt * 11);

  mineCam.position.set(mineCameraState.x, mineCameraState.y + 1.0, mineCameraState.z);
  mineCam.lookAt(mineCameraState.x, mineCameraState.y - 0.1, 0);
  mineCam.updateMatrixWorld();

  if (setup?.lights?.keyLight) {
    const kl = setup.lights.keyLight;
    kl.position.set(-7, mineCameraState.y + 13, 18);
    kl.target.position.set(2, mineCameraState.y - 1, 0);
    kl.target.updateMatrixWorld();
  }
}
