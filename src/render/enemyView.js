import * as THREE from "three";
import { state } from "../game/state.js";
import { assets, cloneModelInstance, getClip } from "./assetLoader.js";

const POOL_SIZES = {
  swarmer: 52,
  trooper: 38,
  mech: 18,
  bomber: 26
};

const TYPE_CFG = {
  swarmer: { modelKey: "enemy_swarmer", baseY: 0.95, bobAmp: 0.14, scale: 1.0, animRate: 1.4 },
  trooper: { modelKey: "enemy_trooper", baseY: 0.0, bobAmp: 0.0, scale: 1.04, animRate: 1.3 },
  mech: { modelKey: "enemy_mech", baseY: 0.0, bobAmp: 0.0, scale: 1.12, animRate: 1.05 },
  bomber: { modelKey: "enemy_bomber", baseY: 0.9, bobAmp: 0.18, scale: 1.08, animRate: 1.5 }
};

function cacheMeshMaterials(root, tintHex = null) {
  const list = [];
  root.traverse((obj) => {
    if (!obj.isMesh) return;
    if (tintHex !== null && obj.material) {
      const m = obj.material.clone();
      if (m.name === "Main" || m.name === "Main2" || m.name === "Material") {
        m.color.setHex(tintHex);
        m.emissive.setHex(0x991b1b);
        m.emissiveIntensity = 0.55;
      }
      obj.material = m;
    }
    list.push({ mesh: obj, origMat: obj.material });
  });
  return list;
}

export function createEnemyView(scene) {
  const root = new THREE.Group();
  scene.add(root);

  const hitFlashMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    emissive: 0xffedd5,
    emissiveIntensity: 1.65,
    roughness: 0.25,
    metalness: 0.15
  });

  const bomberCoreMat = new THREE.SpriteMaterial({
    map: assets.vfx.flare,
    color: 0xf97316,
    transparent: true,
    opacity: 0.9,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });

  const pools = {};
  for (const [type, size] of Object.entries(POOL_SIZES)) {
    const cfg = TYPE_CFG[type];
    const clip = getClip(cfg.modelKey, ["CharacterArmature|Run", "CharacterArmature|Walk", "CharacterArmature|Attack"]);
    const arr = [];
    for (let i = 0; i < size; i++) {
      const container = new THREE.Group();
      const model = cloneModelInstance(cfg.modelKey);
      if (!model) continue;

      const meshMats = cacheMeshMaterials(model, type === "bomber" ? 0xef4444 : null);
      container.add(model);

      let glow = null;
      if (type === "bomber") {
        glow = new THREE.Sprite(bomberCoreMat);
        glow.scale.set(1.3, 1.3, 1);
        glow.position.set(0, 0.1, 0);
        container.add(glow);
      }

      const mixer = new THREE.AnimationMixer(model);
      if (clip) {
        const action = mixer.clipAction(clip);
        action.play();
        mixer.update(i * 0.23);
      }

      container.visible = false;
      root.add(container);
      arr.push({
        container,
        mixer,
        meshMats,
        isFlashing: false,
        glow,
        phaseOffset: i * 0.7
      });
    }
    pools[type] = arr;
  }

  return {
    update(dt) {
      const cursors = { swarmer: 0, trooper: 0, mech: 0, bomber: 0 };

      for (const e of state.enemies) {
        const pool = pools[e.type];
        if (!pool) continue;
        const idx = cursors[e.type];
        if (idx >= pool.length) continue;
        cursors[e.type]++;

        const slot = pool[idx];
        const cfg = TYPE_CFG[e.type];
        slot.container.visible = true;

        const bob = cfg.bobAmp ? Math.sin(e.phase + slot.phaseOffset) * cfg.bobAmp : 0;
        slot.container.position.set(e.x, cfg.baseY + bob, -e.z);
        slot.container.scale.setScalar(cfg.scale);
        slot.mixer.update(dt * cfg.animRate);

        if (slot.glow) {
          const pulse = 1.15 + Math.sin(e.phase * 2.1) * 0.35;
          slot.glow.scale.set(pulse, pulse, 1);
        }

        const wantFlash = e.hitFlash > 0.22;
        if (wantFlash !== slot.isFlashing) {
          slot.isFlashing = wantFlash;
          for (const entry of slot.meshMats) {
            entry.mesh.material = wantFlash ? hitFlashMat : entry.origMat;
          }
        }
      }

      // Hide unused slots cleanly
      for (const [type, pool] of Object.entries(pools)) {
        const used = cursors[type];
        for (let i = used; i < pool.length; i++) {
          pool[i].container.visible = false;
        }
      }
    }
  };
}
