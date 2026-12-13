import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import * as SkeletonUtils from "three/addons/utils/SkeletonUtils.js";

const BASE = import.meta.env?.BASE_URL || "./";

const MINE_MODEL_SPECS = {
  mine_headframe: { file: "sculta_mine_headframe.glb", preserveScale: true, preserveMaterials: true },
  mine_elevator: { file: "sculta_mine_elevator.glb", preserveScale: true, preserveMaterials: true },
  mine_drill: { file: "sculta_mine_drill.glb", preserveScale: true, preserveMaterials: true },
  mine_cart: { file: "sculta_mine_cart.glb", preserveScale: true, preserveMaterials: true },
  mine_refinery: { file: "sculta_mine_refinery.glb", preserveScale: true, preserveMaterials: true },
  mine_pickaxe: { file: "sculta_mine_pickaxe.glb", preserveScale: true, preserveMaterials: true },
  mine_tunnel_rib: { file: "sculta_mine_tunnel_rib.glb", preserveScale: true, preserveMaterials: true },
  mine_worker: { file: "mine_worker.glb", fitHeight: 1.52, facingY: Math.PI * 0.5, anchor: "bottom" },
  mine_rock_1: { file: "mine_rock_1.glb", fitHeight: 1.15, facingY: 0, anchor: "bottom" },
  mine_rock_2: { file: "mine_rock_2.glb", fitHeight: 1.32, facingY: 0, anchor: "bottom" },
  mine_crystal_1: { file: "mine_crystal_1.glb", fitHeight: 0.92, facingY: 0, anchor: "bottom" },
  mine_crystal_2: { file: "mine_crystal_2.glb", fitHeight: 1.05, facingY: 0, anchor: "bottom" },
  mine_ingots: { file: "mine_ingots.glb", fitHeight: 0.52, facingY: 0, anchor: "bottom" },
  mine_chest: { file: "mine_chest.glb", fitHeight: 0.88, facingY: 0.35, anchor: "bottom" },
  mine_torch: { file: "mine_torch.glb", fitHeight: 0.84, facingY: 0, anchor: "bottom" }
};

export const mineAssets = {
  models: {},
  vfx: {},
  loaded: false
};

function configureSceneMeshes(root, spec) {
  const lights = [];
  root.traverse((obj) => {
    if (obj.isLight) {
      lights.push(obj);
      return;
    }
    if (obj.isMesh) {
      obj.castShadow = true;
      obj.receiveShadow = true;
      if (obj.isSkinnedMesh) obj.frustumCulled = false;
      if (!spec.preserveMaterials && obj.material) {
        const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
        for (const m of mats) {
          if (m.metalness !== undefined) m.metalness = Math.min(0.75, m.metalness);
          if (m.roughness !== undefined) m.roughness = Math.min(0.88, Math.max(0.28, m.roughness));
        }
      }
    }
  });
  lights.forEach((l) => l.parent?.remove(l));
}

function normalizeMineModel(gltf, spec) {
  const raw = gltf.scene;
  configureSceneMeshes(raw, spec);

  if (spec.preserveScale) {
    raw.updateMatrixWorld(true);
    return { scene: raw };
  }

  raw.rotation.y = spec.facingY || 0;
  raw.updateMatrixWorld(true);

  const box = new THREE.Box3().setFromObject(raw);
  const size = new THREE.Vector3();
  const center = new THREE.Vector3();
  box.getSize(size);
  box.getCenter(center);

  const scale = spec.fitHeight / Math.max(0.05, size.y);
  const wrapper = new THREE.Group();
  raw.position.x -= center.x;
  raw.position.z -= center.z;
  raw.position.y -= spec.anchor === "center" ? center.y : box.min.y;
  wrapper.add(raw);
  wrapper.scale.setScalar(scale);

  return { scene: wrapper };
}

function waitMs(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function loadGlbWithRetry(gltfLoader, url) {
  const delays = [250, 600];
  for (let attempt = 0; attempt <= delays.length; attempt++) {
    const res = await fetch(url);
    if (res.ok) {
      const buf = await res.arrayBuffer();
      return await gltfLoader.parseAsync(buf, "");
    }
    console.warn(`Falha HTTP ${res.status} ao baixar ${url} (tentativa ${attempt + 1})`);
    if (attempt === delays.length) {
      throw new Error(`HTTP ${res.status} em ${url}`);
    }
    await waitMs(delays[attempt]);
  }
}

export async function loadMineAssets(onProgress) {
  if (mineAssets.loaded) return;
  const gltfLoader = new GLTFLoader();
  const texLoader = new THREE.TextureLoader();

  const keys = Object.keys(MINE_MODEL_SPECS);
  const vfxList = ["spark", "flare", "smoke"];
  const total = keys.length + vfxList.length;
  let done = keys.filter((k) => Boolean(mineAssets.models[k])).length
    + vfxList.filter((k) => Boolean(mineAssets.vfx[k])).length;

  const tick = (label) => {
    done++;
    if (onProgress) onProgress(done, total, label);
  };

  for (let i = 0; i < keys.length; i += 2) {
    const batch = keys.slice(i, i + 2).filter((k) => !mineAssets.models[k]);
    if (batch.length > 0) {
      await Promise.all(batch.map(async (key) => {
        const spec = MINE_MODEL_SPECS[key];
        const gltf = await loadGlbWithRetry(gltfLoader, `${BASE}assets/models/${spec.file}`);
        mineAssets.models[key] = normalizeMineModel(gltf, spec);
        tick(`Mina 3D: ${key}`);
      }));
      await waitMs(35);
    }
  }

  for (const key of vfxList) {
    if (!mineAssets.vfx[key]) {
      const tex = await texLoader.loadAsync(`${BASE}assets/vfx/${key}.webp`);
      tex.colorSpace = THREE.SRGBColorSpace;
      mineAssets.vfx[key] = tex;
      tick(`Efeito: ${key}`);
    }
  }

  mineAssets.loaded = true;
}

export function cloneMineModel(key) {
  const entry = mineAssets.models[key];
  return entry ? SkeletonUtils.clone(entry.scene) : null;
}

export function cloneUniqueMaterials(root) {
  root.traverse((obj) => {
    if (obj.isMesh && obj.material) {
      obj.material = Array.isArray(obj.material)
        ? obj.material.map((m) => m.clone())
        : obj.material.clone();
    }
  });
}

export function findBone(root, baseName) {
  const candidates = [
    baseName,
    baseName.replace(".", ""),
    baseName.replace(".", "_")
  ];
  for (const c of candidates) {
    const found = root.getObjectByName(c);
    if (found) return found;
  }
  return null;
}

export function wrapInCenteredPivot(obj) {
  const parent = obj.parent;
  if (!parent) return obj;
  obj.updateWorldMatrix(true, true);
  const worldBox = new THREE.Box3().setFromObject(obj);
  const worldCenter = new THREE.Vector3();
  worldBox.getCenter(worldCenter);

  const localCenter = parent.worldToLocal(worldCenter.clone());
  const pivot = new THREE.Group();
  pivot.name = `${obj.name}_pivot`;
  pivot.position.copy(localCenter);
  parent.add(pivot);

  const prevWorldPos = obj.getWorldPosition(new THREE.Vector3());
  pivot.attach(obj);
  void prevWorldPos;
  return pivot;
}
