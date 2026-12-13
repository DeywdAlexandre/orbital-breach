import * as THREE from "three";
import { BRIDGE_HALF_W, WEAPONS } from "../config/constants.js";
import { clamp, getAppMode, state } from "../game/state.js";
import { assets, cloneModelInstance, getClip } from "./assetLoader.js";

const MAX_SOLDIERS = 24;
const WEAPON_NODE_MAP = {
  rifle: "AK",
  shotgun: "SMG",
  gatling: "AK",
  railgun: "Sniper",
  rockets: "Sniper"
};

function computeFormationOffsets(visibleCount) {
  const coords = [{ ox: 0, oz: 0 }];
  if (visibleCount <= 1) return coords;

  let row = 1;
  while (coords.length < visibleCount) {
    const rowCols = Math.min(6, row + 2);
    const zBack = -row * 0.72;
    const width = (rowCols - 1) * 0.78;
    for (let c = 0; c < rowCols && coords.length < visibleCount; c++) {
      const frac = rowCols === 1 ? 0 : (c / (rowCols - 1)) * 2 - 1;
      coords.push({ ox: frac * width * 0.5, oz: zBack });
    }
    row++;
  }
  return coords;
}

function restyleCyberArmor(model, accentMat) {
  model.traverse((obj) => {
    if (!obj.isMesh || !obj.material) return;
    if (obj.name === "ShoulderPad.L" || obj.name === "ShoulderPad.R") {
      obj.material = accentMat;
      return;
    }
    const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
    const cloned = mats.map((m) => {
      const c = m.clone();
      if (c.name === "Character_Main") {
        c.color.setHex(0x28476b); // Sleek cyberpunk titanium navy armor
        c.metalness = 0.55;
        c.roughness = 0.34;
      } else if (c.name === "Pants") {
        c.color.setHex(0x111e33);
        c.metalness = 0.38;
        c.roughness = 0.55;
      } else if (c.name === "Black") {
        c.color.setHex(0x0b1322);
      }
      return c;
    });
    obj.material = Array.isArray(obj.material) ? cloned : cloned[0];
  });
}

export function createSquadView(scene) {
  const root = new THREE.Group();
  scene.add(root);

  const slots = [];
  const runClip = getClip("soldier", ["Run_Shoot", "Run_Gun", "Run"]);
  const menuClip = getClip("soldier", ["Run_Gun", "Run", "Idle_Shoot"]);
  const accentMat = new THREE.MeshStandardMaterial({
    color: 0x38bdf8,
    emissive: 0x0ea5e9,
    emissiveIntensity: 0.65,
    metalness: 0.55,
    roughness: 0.3
  });

  for (let i = 0; i < MAX_SOLDIERS; i++) {
    const model = cloneModelInstance("soldier");
    if (!model) continue;

    model.visible = false;
    const weaponNodes = {};
    for (const wNode of ["AK", "Pistol", "SMG", "Sniper"]) {
      const n = model.getObjectByName(wNode);
      if (n) {
        n.visible = wNode === "AK";
        weaponNodes[wNode] = n;
      }
    }
    restyleCyberArmor(model, accentMat);

    const mixer = new THREE.AnimationMixer(model);
    const runAction = runClip ? mixer.clipAction(runClip) : null;
    const menuAction = menuClip ? mixer.clipAction(menuClip) : null;
    if (runAction) {
      runAction.play();
      mixer.update(i * 0.17);
    }

    root.add(model);
    slots.push({
      model,
      mixer,
      runAction,
      menuAction,
      weaponNodes,
      activeClipMode: "run",
      speedMul: 0.94 + (i % 5) * 0.04
    });
  }

  // Holographic tactical ground rings beneath squad
  const ringMat = new THREE.MeshBasicMaterial({
    map: assets.vfx.ring,
    color: 0x38bdf8,
    transparent: true,
    opacity: 0.55,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    side: THREE.DoubleSide
  });
  const baseRing = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 2.6), ringMat);
  baseRing.rotation.x = -Math.PI * 0.5;
  baseRing.position.y = 0.035;
  root.add(baseRing);

  const shieldRingMat = new THREE.MeshBasicMaterial({
    map: assets.vfx.ring,
    color: 0x10b981,
    transparent: true,
    opacity: 0.0,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    side: THREE.DoubleSide
  });
  const shieldRing = new THREE.Mesh(new THREE.PlaneGeometry(3.1, 3.1), shieldRingMat);
  shieldRing.rotation.x = -Math.PI * 0.5;
  shieldRing.position.y = 0.045;
  root.add(shieldRing);

  // Orbiting tactical support drones (up to 4)
  const drones = [];
  const droneFlareMat = new THREE.SpriteMaterial({
    map: assets.vfx.flare,
    color: 0x34d399,
    transparent: true,
    opacity: 0.85,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });
  for (let i = 0; i < 4; i++) {
    const dGroup = new THREE.Group();
    const turret = cloneModelInstance("turret_double");
    if (turret) {
      turret.scale.setScalar(0.62);
      dGroup.add(turret);
    }
    const glow = new THREE.Sprite(droneFlareMat);
    glow.scale.set(0.95, 0.95, 1);
    glow.position.y = -0.15;
    dGroup.add(glow);
    dGroup.visible = false;
    root.add(dGroup);
    drones.push(dGroup);
  }

  let currentWeaponMesh = "AK";

  return {
    update(dt) {
      const p = state.player;
      const mode = getAppMode();
      const targetWeaponMesh = WEAPON_NODE_MAP[p.weapon] || "AK";
      const weaponCfg = WEAPONS[p.weapon] || WEAPONS.rifle;

      if (p.hitFlash > 0.2) {
        accentMat.color.setHex(0xfb7185);
        accentMat.emissive.setHex(0xef4444);
        accentMat.emissiveIntensity = 1.1;
      } else if (p.overdriveTimer > 0) {
        accentMat.color.setHex(0xfbbf24);
        accentMat.emissive.setHex(0xf59e0b);
        accentMat.emissiveIntensity = 0.9;
      } else {
        accentMat.color.set(weaponCfg.color);
        accentMat.emissive.set(weaponCfg.color);
        accentMat.emissiveIntensity = 0.65;
      }

      const visCount = Math.min(MAX_SOLDIERS, Math.max(0, Math.round(p.squadCount)));
      const formation = computeFormationOffsets(visCount);
      const wantMenuClip = mode === "menu";
      const animRate = state.phase === "boss" ? 0.78 : 1.15;
      const recoilZ = p.recoil * 0.08;

      for (let i = 0; i < slots.length; i++) {
        const s = slots[i];
        if (i >= visCount) {
          s.model.visible = false;
          continue;
        }
        s.model.visible = true;

        if (targetWeaponMesh !== currentWeaponMesh) {
          for (const [wName, node] of Object.entries(s.weaponNodes)) {
            node.visible = wName === targetWeaponMesh;
          }
        }

        if (wantMenuClip && s.activeClipMode !== "menu" && s.menuAction) {
          if (s.runAction) s.runAction.stop();
          s.menuAction.reset().play();
          s.activeClipMode = "menu";
        } else if (!wantMenuClip && s.activeClipMode !== "run" && s.runAction) {
          if (s.menuAction) s.menuAction.stop();
          s.runAction.reset().play();
          s.activeClipMode = "run";
        }

        s.mixer.update(dt * animRate * s.speedMul);

        const off = formation[i];
        const sx = clamp(p.x + off.ox, -(BRIDGE_HALF_W - 0.65), BRIDGE_HALF_W - 0.65);
        const sz = -off.oz + recoilZ;
        const unitScale = i === 0 ? 1.04 : 0.94;
        s.model.scale.setScalar(unitScale);
        s.model.position.set(sx, 0, sz);
      }

      currentWeaponMesh = targetWeaponMesh;

      const radiusFactor = clamp(0.85 + Math.sqrt(Math.max(1, visCount)) * 0.2, 0.9, 1.9);
      baseRing.position.set(p.x, 0.035, 0.35);
      baseRing.scale.setScalar(radiusFactor);
      baseRing.rotation.z += dt * 1.4;
      ringMat.color.set(
        p.hitFlash > 0.2 ? 0xef4444 : (p.overdriveTimer > 0 ? 0xf59e0b : weaponCfg.color)
      );
      ringMat.opacity = p.overdriveTimer > 0 ? 0.85 : 0.55;

      if (p.shield > 0 && visCount > 0) {
        shieldRing.visible = true;
        shieldRing.position.set(p.x, 0.045, 0.35);
        shieldRing.scale.setScalar(radiusFactor * 1.15);
        shieldRing.rotation.z -= dt * 1.9;
        shieldRingMat.opacity = 0.55 + Math.sin(state.elapsed * 6) * 0.15;
      } else {
        shieldRing.visible = false;
      }

      for (let i = 0; i < drones.length; i++) {
        const d = drones[i];
        if (i < p.drones && visCount > 0) {
          d.visible = true;
          const ang = state.elapsed * 2.4 + (i / p.drones) * Math.PI * 2;
          const dx = p.x + Math.cos(ang) * 1.15;
          const dz = -Math.sin(ang) * 0.65 - 0.35;
          const dy = 1.65 + Math.sin(state.elapsed * 5 + i) * 0.12;
          d.position.set(dx, dy, dz);
        } else {
          d.visible = false;
        }
      }
    }
  };
}
