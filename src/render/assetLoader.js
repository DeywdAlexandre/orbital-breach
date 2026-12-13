import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import * as SkeletonUtils from "three/addons/utils/SkeletonUtils.js";

const BASE = import.meta.env.BASE_URL || "./";

const MODEL_SPECS = {
  soldier: { file: "soldier.glb", fitHeight: 1.38, facingY: Math.PI, anchor: "bottom", poseClip: "Run_Shoot", hideExtraWeapons: true },
  enemy_swarmer: { file: "enemy_swarmer.glb", fitHeight: 1.08, facingY: 0, anchor: "center", poseClip: "CharacterArmature|Run" },
  enemy_trooper: { file: "enemy_trooper.glb", fitHeight: 1.52, facingY: 0, anchor: "bottom", poseClip: "CharacterArmature|Run" },
  enemy_mech: { file: "enemy_mech.glb", fitHeight: 2.18, facingY: 0, anchor: "bottom", poseClip: "CharacterArmature|Run" },
  enemy_bomber: { file: "enemy_bomber.glb", fitHeight: 1.18, facingY: 0, anchor: "center", poseClip: "CharacterArmature|Run" },
  lootbox: { file: "lootbox.glb", fitHeight: 1.08, facingY: 0, anchor: "bottom" },
  turret_double: { file: "turret_double.glb", fitHeight: 0.72, facingY: Math.PI, anchor: "center" },
  laser_emitter: { file: "laser_emitter.glb", fitHeight: 1.45, facingY: 0, anchor: "bottom" },
  highway_segment: { file: "sculta_highway_segment.glb", preserveScale: true, preserveMaterials: true },
  highway_pylon: { file: "sculta_highway_pylon.glb", preserveScale: true, preserveMaterials: true },
  gate_portal: { file: "sculta_gate_portal.glb", preserveScale: true, preserveMaterials: true }
};

const VFX_SPECS = {
  muzzle: "muzzle.webp",
  spark: "spark.webp",
  flame: "flame.webp",
  fire: "fire.webp",
  ring: "ring.webp",
  flare: "flare.webp",
  smoke: "smoke.webp"
};

export const assets = {
  models: {},
  vfx: {},
  skyTexture: null,
  loaded: false
};

function stripLightsAndConfigureMeshes(root, spec) {
  const toRemove = [];
  root.traverse((obj) => {
    if (obj.isLight) {
      toRemove.push(obj);
      return;
    }
    if (obj.isMesh) {
      obj.castShadow = true;
      obj.receiveShadow = true;
      if (obj.isSkinnedMesh) {
        obj.frustumCulled = false;
      }
      if (!spec.preserveMaterials && obj.material) {
        const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
        for (const m of mats) {
          if (m.metalness !== undefined) m.metalness = Math.min(0.82, Math.max(0.15, m.metalness));
          if (m.roughness !== undefined) m.roughness = Math.min(0.85, Math.max(0.28, m.roughness));
        }
      }
    }
  });
  for (const light of toRemove) {
    if (light.parent) light.parent.remove(light);
  }
}

function normalizeModel(gltf, spec) {
  const raw = gltf.scene;
  stripLightsAndConfigureMeshes(raw, spec);

  if (spec.preserveScale) {
    raw.rotation.y = spec.facingY || 0;
    raw.updateMatrixWorld(true);
    const box = new THREE.Box3().setFromObject(raw);
    const size = new THREE.Vector3();
    box.getSize(size);
    return {
      scene: raw,
      animations: gltf.animations || [],
      size
    };
  }

  if (spec.hideExtraWeapons) {
    for (const wName of ["Pistol", "SMG", "Sniper"]) {
      const node = raw.getObjectByName(wName);
      if (node) node.visible = false;
    }
  }

  let tempMixer = null;
  if (spec.poseClip && gltf.animations && gltf.animations.length > 0) {
    const clip = gltf.animations.find((a) => a.name === spec.poseClip) || gltf.animations[0];
    tempMixer = new THREE.AnimationMixer(raw);
    const act = tempMixer.clipAction(clip);
    act.play();
    tempMixer.update(0.05);
  }

  raw.rotation.y = spec.facingY || 0;
  raw.updateMatrixWorld(true);

  const box = new THREE.Box3().setFromObject(raw);
  const size = new THREE.Vector3();
  const center = new THREE.Vector3();
  box.getSize(size);
  box.getCenter(center);

  const h = Math.max(0.05, size.y);
  const scale = spec.fitHeight / h;

  const offset = new THREE.Group();
  raw.position.x -= center.x;
  raw.position.z -= center.z;
  if (spec.anchor === "top") {
    raw.position.y -= box.max.y;
  } else if (spec.anchor === "center") {
    raw.position.y -= center.y;
  } else {
    raw.position.y -= box.min.y;
  }
  offset.add(raw);
  offset.scale.setScalar(scale);

  if (tempMixer) {
    tempMixer.stopAllAction();
  }

  const finalSize = new THREE.Vector3(size.x * scale, size.y * scale, size.z * scale);
  return {
    scene: offset,
    animations: gltf.animations || [],
    size: finalSize
  };
}

export function cloneModelInstance(modelKey) {
  const entry = assets.models[modelKey];
  if (!entry) return null;
  const cloned = SkeletonUtils.clone(entry.scene);
  return cloned;
}

export function getClip(modelKey, preferredNames) {
  const entry = assets.models[modelKey];
  if (!entry || !entry.animations.length) return null;
  for (const name of preferredNames) {
    const found = entry.animations.find((c) => c.name === name);
    if (found) return found;
  }
  return entry.animations[0];
}

export async function loadAllAssets(onProgress) {
  const gltfLoader = new GLTFLoader();
  const texLoader = new THREE.TextureLoader();

  const modelKeys = Object.keys(MODEL_SPECS);
  const vfxKeys = Object.keys(VFX_SPECS);
  const total = modelKeys.length + vfxKeys.length + 1;
  let done = 0;

  const stepProgress = (label) => {
    done++;
    if (onProgress) onProgress(done, total, label);
  };

  const modelPromises = modelKeys.map(async (key) => {
    const spec = MODEL_SPECS[key];
    const url = `${BASE}assets/models/${spec.file}`;
    const gltf = await gltfLoader.loadAsync(url);
    assets.models[key] = normalizeModel(gltf, spec);
    stepProgress(`Modelo: ${key}`);
  });

  const vfxPromises = vfxKeys.map(async (key) => {
    const url = `${BASE}assets/vfx/${VFX_SPECS[key]}`;
    const tex = await texLoader.loadAsync(url);
    tex.colorSpace = THREE.SRGBColorSpace;
    assets.vfx[key] = tex;
    stepProgress(`VFX: ${key}`);
  });

  const skyPromise = texLoader.loadAsync(`${BASE}assets/textures/sky_orbital.webp`).then((tex) => {
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.wrapS = THREE.ClampToEdgeWrapping;
    tex.wrapT = THREE.ClampToEdgeWrapping;
    assets.skyTexture = tex;
    stepProgress("Cenário Orbital");
  });

  await Promise.all([...modelPromises, ...vfxPromises, skyPromise]);
  assets.loaded = true;
}
