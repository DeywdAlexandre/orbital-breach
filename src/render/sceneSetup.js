import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { attachRendererCameraTarget, canvas } from "../core/camera.js";
import { assets } from "./assetLoader.js";

export function createSceneSetup() {
  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    powerPreference: "high-performance",
    alpha: false
  });
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.25;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;

  attachRendererCameraTarget(renderer);

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x050d18);
  scene.fog = new THREE.FogExp2(0x06101c, 0.0072);

  // Subtle metallic PBR reflections for Sculta chamfered armor models
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = 0.55;
  pmrem.dispose();

  const hemi = new THREE.HemisphereLight(0x7dd3fc, 0x16243a, 1.25);
  scene.add(hemi);

  const keyLight = new THREE.DirectionalLight(0xe0f2fe, 2.35);
  keyLight.position.set(-10, 20, 12);
  keyLight.castShadow = true;
  keyLight.shadow.mapSize.set(1024, 1024);
  keyLight.shadow.camera.near = 2;
  keyLight.shadow.camera.far = 85;
  keyLight.shadow.camera.left = -14;
  keyLight.shadow.camera.right = 14;
  keyLight.shadow.camera.top = 58;
  keyLight.shadow.camera.bottom = -18;
  keyLight.shadow.bias = -0.0006;
  scene.add(keyLight);

  const rimLight = new THREE.DirectionalLight(0xf59e0b, 1.35);
  rimLight.position.set(12, 10, -24);
  scene.add(rimLight);

  const fillLight = new THREE.DirectionalLight(0x38bdf8, 0.85);
  fillLight.position.set(-12, 7, -32);
  scene.add(fillLight);

  const muzzleLight = new THREE.PointLight(0x38bdf8, 0, 11, 1.7);
  muzzleLight.position.set(0, 1.2, -0.8);
  scene.add(muzzleLight);

  const bossLight = new THREE.PointLight(0xf59e0b, 0, 22, 1.4);
  bossLight.position.set(0, 3.8, -25);
  scene.add(bossLight);

  buildBackdrop(scene);

  return {
    renderer,
    scene,
    lights: { hemi, keyLight, rimLight, muzzleLight, bossLight }
  };
}

function buildBackdrop(scene) {
  const skyGroup = new THREE.Group();

  if (assets.skyTexture) {
    const skyGeo = new THREE.CylinderGeometry(132, 132, 124, 48, 1, true, Math.PI * 0.56, Math.PI * 0.88);
    const skyMat = new THREE.MeshBasicMaterial({
      map: assets.skyTexture,
      side: THREE.BackSide,
      fog: false,
      depthWrite: false
    });
    const skyCyl = new THREE.Mesh(skyGeo, skyMat);
    skyCyl.position.set(0, 22, -10);
    skyGroup.add(skyCyl);
  }

  // Soft glowing orbital starfield using flare texture
  const starCount = 220;
  const pos = new Float32Array(starCount * 3);
  const cols = new Float32Array(starCount * 3);
  for (let i = 0; i < starCount; i++) {
    const angle = (Math.random() - 0.5) * Math.PI * 0.9;
    const rad = 88 + Math.random() * 40;
    pos[i * 3] = Math.sin(angle) * rad;
    pos[i * 3 + 1] = 14 + Math.random() * 54;
    pos[i * 3 + 2] = -Math.cos(angle) * rad - 8;

    const tint = Math.random();
    if (tint < 0.7) {
      cols[i * 3] = 0.75; cols[i * 3 + 1] = 0.92; cols[i * 3 + 2] = 1.0;
    } else {
      cols[i * 3] = 1.0; cols[i * 3 + 1] = 0.85; cols[i * 3 + 2] = 0.55;
    }
  }
  const starGeo = new THREE.BufferGeometry();
  starGeo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  starGeo.setAttribute("color", new THREE.BufferAttribute(cols, 3));
  const starMat = new THREE.PointsMaterial({
    map: assets.vfx.flare,
    size: 1.15,
    vertexColors: true,
    transparent: true,
    opacity: 0.75,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    fog: false
  });
  skyGroup.add(new THREE.Points(starGeo, starMat));

  // Flanking lower orbital girders spaced clearly outside the 10.8m highway
  const girderMat = new THREE.MeshStandardMaterial({
    color: 0x0b1829,
    roughness: 0.62,
    metalness: 0.72
  });
  const stripCyan = new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.72 });
  const stripAmber = new THREE.MeshBasicMaterial({ color: 0xf59e0b, transparent: true, opacity: 0.72 });

  for (let i = 0; i < 14; i++) {
    const side = i % 2 === 0 ? -1 : 1;
    const w = 2.8 + (i % 3) * 0.9;
    const h = 16 + (i % 4) * 4;
    const d = 2.8 + (i % 3) * 0.8;
    const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), girderMat);
    const x = side * (16 + (i % 3) * 5.0);
    const z = -12 - i * 7.2;
    const topY = -3.4 - (i % 4) * 1.4;
    mesh.position.set(x, topY - h * 0.5, z);
    skyGroup.add(mesh);

    const accent = new THREE.Mesh(
      new THREE.BoxGeometry(0.18, h * 0.55, 0.22),
      i % 3 === 0 ? stripAmber : stripCyan
    );
    accent.position.set(x - side * (w * 0.5 + 0.02), topY - h * 0.35, z);
    skyGroup.add(accent);
  }

  scene.add(skyGroup);
}
