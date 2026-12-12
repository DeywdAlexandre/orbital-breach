import * as THREE from "three";
import { BOSS_THEMES } from "../config/constants.js";
import { laneBounds, state } from "../game/state.js";
import { assets, cloneModelInstance, getClip } from "./assetLoader.js";

export function createBossView(scene, bossLight) {
  const root = new THREE.Group();
  scene.add(root);

  const bossGroup = new THREE.Group();
  bossGroup.visible = false;
  root.add(bossGroup);

  const mech = cloneModelInstance("enemy_mech");
  const meshEntries = [];
  if (mech) {
    mech.scale.setScalar(2.15); // ~4.6m tall giant mech
    mech.traverse((obj) => {
      if (!obj.isMesh) return;
      obj.material = obj.material.clone();
      meshEntries.push({ mesh: obj, origMat: obj.material, matName: obj.material.name || "" });
    });
    bossGroup.add(mech);
  }

  // Twin shoulder turret pods on boss
  for (const side of [-1, 1]) {
    const pod = cloneModelInstance("turret_double");
    if (pod) {
      pod.scale.setScalar(1.35);
      pod.rotation.y = 0; // face forward toward +Z (the player)
      pod.position.set(side * 1.48, 3.35, 0.25);
      pod.traverse((obj) => {
        if (obj.isMesh) meshEntries.push({ mesh: obj, origMat: obj.material, matName: "trim" });
      });
      bossGroup.add(pod);
    }
  }

  const coreMat = new THREE.MeshBasicMaterial({ color: 0xfb7185 });
  const coreMesh = new THREE.Mesh(new THREE.SphereGeometry(0.42, 16, 12), coreMat);
  coreMesh.position.set(0, 2.38, 0.88);
  bossGroup.add(coreMesh);

  const coreFlareMat = new THREE.SpriteMaterial({
    map: assets.vfx.flare,
    color: 0xf59e0b,
    transparent: true,
    opacity: 0.9,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });
  const coreFlare = new THREE.Sprite(coreFlareMat);
  coreFlare.scale.set(3.0, 3.0, 1);
  coreFlare.position.copy(coreMesh.position);
  bossGroup.add(coreFlare);

  const hitFlashMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    emissive: 0xffedd5,
    emissiveIntensity: 1.75
  });

  // Boss animations
  let mixer = null;
  let walkAct = null;
  let shootAct = null;
  let atkAct = null;
  if (mech) {
    mixer = new THREE.AnimationMixer(mech);
    const wClip = getClip("enemy_mech", ["CharacterArmature|Walk", "CharacterArmature|Run"]);
    const sClip = getClip("enemy_mech", ["CharacterArmature|Shoot", "CharacterArmature|Attack"]);
    const aClip = getClip("enemy_mech", ["CharacterArmature|Attack", "CharacterArmature|Attack.001", "CharacterArmature|Shoot"]);
    if (wClip) walkAct = mixer.clipAction(wClip);
    if (sClip) shootAct = mixer.clipAction(sClip);
    if (aClip) atkAct = mixer.clipAction(aClip);
    if (walkAct) walkAct.play();
  }

  // Telegraph lane hazard strips & plasma beams (pool of 3)
  const hazards = [];
  for (let i = 0; i < 3; i++) {
    const laneMat = new THREE.MeshBasicMaterial({
      color: 0xef4444,
      transparent: true,
      opacity: 0.35,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide
    });
    const lanePlane = new THREE.Mesh(new THREE.PlaneGeometry(1, 28), laneMat);
    lanePlane.rotation.x = -Math.PI * 0.5;
    lanePlane.visible = false;

    const outerMat = new THREE.MeshBasicMaterial({
      color: 0xef4444,
      transparent: true,
      opacity: 0.72,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    const innerMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
    const outerCyl = new THREE.Mesh(new THREE.CylinderGeometry(0.45, 0.65, 1, 10), outerMat);
    const innerCyl = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.22, 1, 8), innerMat);
    outerCyl.visible = false;
    innerCyl.visible = false;

    root.add(lanePlane, outerCyl, innerCyl);
    hazards.push({ lanePlane, laneMat, outerCyl, outerMat, innerCyl });
  }

  let appliedTheme = "";
  let activeMode = "walk";
  let isFlashing = false;
  const beamStart = new THREE.Vector3();
  const beamEnd = new THREE.Vector3();
  const beamDir = new THREE.Vector3();
  const upAxis = new THREE.Vector3(0, 1, 0);

  function applyTheme(themeKey) {
    appliedTheme = themeKey;
    const t = BOSS_THEMES[themeKey] || BOSS_THEMES.sentinel;
    coreMat.color.set(t.core);
    coreFlareMat.color.set(t.trim);
    bossLight.color.set(t.core);
    for (const entry of meshEntries) {
      const m = entry.origMat;
      if (!m || !m.color) continue;
      if (entry.matName === "Main" || entry.matName === "Main2" || entry.matName === "Grey") {
        m.color.set(t.hull);
      } else if (entry.matName === "Orange" || entry.matName === "LightGreen" || entry.matName === "trim") {
        m.color.set(t.trim);
        if (m.emissive) {
          m.emissive.set(t.trim);
          m.emissiveIntensity = 0.35;
        }
      } else if (entry.matName === "Eye") {
        m.color.set(t.core);
        if (m.emissive) {
          m.emissive.set(t.core);
          m.emissiveIntensity = 1.2;
        }
      }
    }
  }

  return {
    update(dt) {
      const b = state.boss;
      if (!b || state.phase !== "boss") {
        bossGroup.visible = false;
        bossLight.intensity = 0;
        for (const h of hazards) {
          h.lanePlane.visible = false;
          h.outerCyl.visible = false;
          h.innerCyl.visible = false;
        }
        return;
      }

      bossGroup.visible = true;
      if (appliedTheme !== b.themeKey) applyTheme(b.themeKey);

      bossGroup.position.set(b.x, 0, -b.z);
      bossLight.position.set(b.x, 3.4, -b.z + 2);
      bossLight.intensity = b.attackState === "firing" ? 8.5 : (b.attackState === "warning" ? 4.8 : 2.6);

      const corePulse = 2.6 + Math.sin(state.elapsed * 9) * 0.55 + (b.attackState === "warning" ? 1.2 : 0);
      coreFlare.scale.set(corePulse, corePulse, 1);

      const wantFlashing = b.hitFlash > 0.22;
      if (wantFlashing !== isFlashing) {
        isFlashing = wantFlashing;
        for (const entry of meshEntries) {
          entry.mesh.material = wantFlashing ? hitFlashMat : entry.origMat;
        }
      }

      if (mixer) {
        const wantMode = b.attackState === "firing" ? "atk" : (b.attackState === "warning" ? "shoot" : "walk");
        if (wantMode !== activeMode) {
          activeMode = wantMode;
          if (walkAct) walkAct.stop();
          if (shootAct) shootAct.stop();
          if (atkAct) atkAct.stop();
          const nextAct = wantMode === "atk" ? (atkAct || walkAct) : (wantMode === "shoot" ? (shootAct || walkAct) : walkAct);
          if (nextAct) nextAct.reset().play();
        }
        mixer.update(dt * 1.1);
      }

      // Hazards & plasma beams
      const showHazard = b.attackState === "warning" || b.attackState === "firing";
      const lanes = showHazard ? b.hazardLanes : [];
      for (let i = 0; i < hazards.length; i++) {
        const h = hazards[i];
        if (i >= lanes.length) {
          h.lanePlane.visible = false;
          h.outerCyl.visible = false;
          h.innerCyl.visible = false;
          continue;
        }
        const lb = laneBounds(lanes[i]);
        const lw = lb.xMax - lb.xMin;
        h.lanePlane.visible = true;
        h.lanePlane.scale.set(lw, 1, 1);
        h.lanePlane.position.set(lb.xCenter, 0.05, -12);

        if (b.attackState === "warning") {
          h.laneMat.color.setHex(0xf59e0b);
          h.laneMat.opacity = 0.28 + Math.abs(Math.sin(state.elapsed * 16)) * 0.38;
          h.outerCyl.visible = false;
          h.innerCyl.visible = false;
        } else {
          h.laneMat.color.setHex(0xef4444);
          h.laneMat.opacity = 0.65;

          beamStart.set(b.x, 2.38, -b.z + 0.8);
          beamEnd.set(lb.xCenter, 0.65, 2.5);
          beamDir.subVectors(beamEnd, beamStart);
          const len = beamDir.length();
          beamDir.normalize();

          h.outerCyl.visible = true;
          h.innerCyl.visible = true;
          h.outerCyl.position.copy(beamStart).addScaledVector(beamDir, len * 0.5);
          h.innerCyl.position.copy(h.outerCyl.position);
          h.outerCyl.quaternion.setFromUnitVectors(upAxis, beamDir);
          h.innerCyl.quaternion.copy(h.outerCyl.quaternion);
          const pulseScale = 0.9 + Math.sin(state.elapsed * 40) * 0.2;
          h.outerCyl.scale.set(pulseScale, len, pulseScale);
          h.innerCyl.scale.set(pulseScale, len, pulseScale);
        }
      }
    }
  };
}
