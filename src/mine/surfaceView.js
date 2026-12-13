import * as THREE from "three";
import { cloneMineModel, cloneUniqueMaterials, wrapInCenteredPivot } from "./assets.js";
import {
  CART_END_X,
  CART_START_X,
  ELEVATOR_X,
  PART_TIER_COLORS,
  REFINERY_X,
  SHAFT_SPACING,
  getElevatorStats,
  getShaftDef
} from "./config.js";
import { mineSim } from "./simulation.js";
import { mineSave } from "./storage.js";

function makeBox(w, h, d, color, metal = 0.2, rough = 0.8) {
  const mat = new THREE.MeshStandardMaterial({ color, metalness: metal, roughness: rough });
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
  mesh.receiveShadow = true;
  mesh.castShadow = true;
  return mesh;
}

export function createSurfaceView(scene, lights) {
  const group = new THREE.Group();
  scene.add(group);

  // Surface earth deck (opening around elevator shaft x in [-3.7..-1.1])
  const leftGround = makeBox(6.8, 1.3, 6.2, 0x3b352d, 0.08, 0.9);
  leftGround.position.set(ELEVATOR_X - 4.75, -0.65, -0.2);
  group.add(leftGround);

  const rightGround = makeBox(16.8, 1.3, 6.2, 0x3f3930, 0.08, 0.9);
  rightGround.position.set(ELEVATOR_X + 9.75, -0.65, -0.2);
  group.add(rightGround);

  const grassTrim = makeBox(16.8, 0.16, 6.24, 0x2f5336, 0.05, 0.85);
  grassTrim.position.set(ELEVATOR_X + 9.75, -0.02, -0.2);
  group.add(grassTrim);

  // Steel minecart rails from chute to refinery
  const railMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.85, roughness: 0.25 });
  for (const rz of [-0.42, 0.42]) {
    const rail = new THREE.Mesh(new THREE.BoxGeometry(7.2, 0.08, 0.08), railMat);
    rail.position.set((CART_START_X + CART_END_X) * 0.5 + 0.3, 0.05, rz);
    group.add(rail);
  }
  const tieMat = new THREE.MeshStandardMaterial({ color: 0x452715, roughness: 0.85 });
  for (let x = -1.1; x <= 4.3; x += 0.55) {
    const tie = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.05, 1.08), tieMat);
    tie.position.set(x, 0.02, 0);
    group.add(tie);
  }

  // Surface ore bunker hopper next to elevator
  const bunkerBox = makeBox(1.5, 0.55, 1.35, 0x253142, 0.72, 0.4);
  bunkerBox.position.set(CART_START_X - 0.15, 0.28, 0);
  group.add(bunkerBox);

  const bunkerFill = new THREE.Mesh(
    new THREE.BoxGeometry(1.18, 0.45, 0.98),
    new THREE.MeshStandardMaterial({ color: 0xfbbf24, metalness: 0.45, roughness: 0.35, emissive: 0xd97706, emissiveIntensity: 0.35 })
  );
  bunkerFill.position.set(CART_START_X - 0.15, 0.36, 0);
  group.add(bunkerFill);

  // Sculta Headframe Hoist Tower
  let wheelPivot = null;
  let pinionPivot = null;
  const headframe = cloneMineModel("mine_headframe");
  if (headframe) {
    const wp = headframe.getObjectByName("wheel_pulley");
    const pg = headframe.getObjectByName("pinion_gear");
    if (wp) wheelPivot = wrapInCenteredPivot(wp);
    if (pg) pinionPivot = wrapInCenteredPivot(pg);
    headframe.scale.set(1.24, 1.06, 1.15);
    headframe.position.set(ELEVATOR_X, 0, 0);
    group.add(headframe);
  }

  // Sculta Surface Refinery
  let furnaceMesh = null;
  const refinery = cloneMineModel("mine_refinery");
  if (refinery) {
    cloneUniqueMaterials(refinery);
    furnaceMesh = refinery.getObjectByName("furnace_glow");
    refinery.position.set(REFINERY_X, 0, -0.35);
    group.add(refinery);
  }

  // Quaternius gold ingots & rock piles beside refinery
  const ingots = cloneMineModel("mine_ingots");
  if (ingots) {
    ingots.position.set(REFINERY_X - 2.35, 0.02, 0.72);
    ingots.scale.multiplyScalar(1.3);
    group.add(ingots);
  }
  const rockDecor = cloneMineModel("mine_rock_1");
  if (rockDecor) {
    rockDecor.position.set(REFINERY_X + 2.55, 0, 0.25);
    rockDecor.scale.multiplyScalar(1.35);
    group.add(rockDecor);
  }

  // Vertical elevator shaft guide rails (stretched dynamically with depth)
  const guideMat = new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.8, roughness: 0.38 });
  const guideL = new THREE.Mesh(new THREE.BoxGeometry(0.14, 1, 0.24), guideMat);
  const guideR = new THREE.Mesh(new THREE.BoxGeometry(0.14, 1, 0.24), guideMat);
  const shaftBack = new THREE.Mesh(
    new THREE.BoxGeometry(2.75, 1, 0.4),
    new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.92 })
  );
  group.add(guideL, guideR, shaftBack);

  // Hoist twin cables from headframe pulley (y=4.22) down to elevator top shackle (elevY + 2.55)
  const cableMat = new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.88, roughness: 0.24 });
  const cableL = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.036, 1, 10), cableMat);
  const cableR = new THREE.Mesh(new THREE.CylinderGeometry(0.036, 0.036, 1, 10), cableMat);
  group.add(cableL, cableR);

  // Sculta Elevator Cage
  let elevOreFill = null;
  let elevBaseOreY = 0.48;
  const elevatorCab = cloneMineModel("mine_elevator") || makeBox(2.0, 2.2, 1.5, 0xf59e0b, 0.6, 0.35);
  cloneUniqueMaterials(elevatorCab);
  elevOreFill = elevatorCab.getObjectByName("ore_fill");
  if (elevOreFill) elevBaseOreY = elevOreFill.position.y;
  elevatorCab.position.set(ELEVATOR_X, 0, 0);
  group.add(elevatorCab);

  // Pool of 3 Sculta Minecarts
  const cartViews = [];
  for (let i = 0; i < 3; i++) {
    const cart = cloneMineModel("mine_cart") || makeBox(1.4, 0.9, 0.9, 0xf59e0b);
    cloneUniqueMaterials(cart);
    const wheelsObj = cart.getObjectByName("wheels");
    const wheelPivotCart = wheelsObj ? wrapInCenteredPivot(wheelsObj) : null;
    const cargoObj = cart.getObjectByName("cargo_mound");
    cart.position.set(CART_START_X, 0.08, 0);
    cart.visible = false;
    group.add(cart);
    cartViews.push({ mesh: cart, wheels: wheelPivotCart, cargo: cargoObj });
  }

  return {
    applyTheme(mine) {
      if (!mine?.theme) return;
      leftGround.material.color.setHex(mine.theme.earthHex);
      rightGround.material.color.setHex(mine.theme.earthHex);
      grassTrim.material.color.setHex(mine.theme.grassHex);
    },
    update() {
      const totalDepth = (mineSave.shafts.length + 1) * SHAFT_SPACING + 4;
      guideL.scale.y = totalDepth;
      guideL.position.set(ELEVATOR_X - 1.24, -totalDepth * 0.5 + 0.5, 0);
      guideR.scale.y = totalDepth;
      guideR.position.set(ELEVATOR_X + 1.24, -totalDepth * 0.5 + 0.5, 0);
      shaftBack.scale.y = totalDepth;
      shaftBack.position.set(ELEVATOR_X, -totalDepth * 0.5 + 0.5, -1.15);

      const ey = mineSim.elevator.y;
      elevatorCab.position.set(ELEVATOR_X, ey, 0);

      // Gears rotate proportionally to elevator travel
      if (wheelPivot) wheelPivot.rotation.z = mineSim.elevator.gearAngle;
      if (pinionPivot) pinionPivot.rotation.z = -mineSim.elevator.gearAngle * 2.0;

      // Twin cables attach cleanly between pulley (y=4.47) and cab shackle (ey+2.52)
      const topY = 4.47;
      const botY = ey + 2.52;
      const cableLen = Math.max(0.2, topY - botY);
      const cableCol = PART_TIER_COLORS[Math.min(4, mineSave.parts.cable || 0)];
      cableMat.color.setHex(cableCol);
      const radiusScale = 1 + (mineSave.parts.cable || 0) * 0.16;
      cableL.scale.set(radiusScale, cableLen, radiusScale);
      cableL.position.set(ELEVATOR_X - 0.12, botY + cableLen * 0.5, 0);
      cableR.scale.set(radiusScale, cableLen, radiusScale);
      cableR.position.set(ELEVATOR_X + 0.12, botY + cableLen * 0.5, 0);

      // Update elevator light & cargo fill
      if (lights?.elevLight) {
        lights.elevLight.position.set(ELEVATOR_X, ey + 1.7, 2.1);
      }
      const elevStats = getElevatorStats(mineSave, mineSim.managers.elevator.active > 0);
      if (elevOreFill) {
        const fillRatio = Math.min(1, mineSim.elevator.loadKg / Math.max(1, elevStats.capacityKg));
        elevOreFill.visible = fillRatio > 0.02;
        elevOreFill.scale.y = Math.max(0.08, fillRatio);
        elevOreFill.position.y = elevBaseOreY - 0.18 * (1 - fillRatio);
        const topStratum = getShaftDef(mineSave.currentMineIdx, Math.max(0, mineSim.elevator.targetShaft));
        if (topStratum && elevOreFill.material) {
          elevOreFill.material.color.setHex(topStratum.oreHex);
          elevOreFill.material.emissive.setHex(topStratum.emissiveHex);
        }
      }

      // Surface bunker fill
      const bunkerPct = Math.min(1, mineSim.surfaceOreKg / Math.max(15, elevStats.capacityKg));
      bunkerFill.visible = bunkerPct > 0.01;
      bunkerFill.scale.y = Math.max(0.1, bunkerPct);

      // Refinery furnace glow tier color
      if (furnaceMesh && furnaceMesh.material) {
        const fTier = Math.min(4, mineSave.parts.furnace || 0);
        const glowHex = fTier === 0 ? 0xf97316 : PART_TIER_COLORS[fTier];
        furnaceMesh.material.emissive.setHex(glowHex);
        furnaceMesh.material.emissiveIntensity = mineSim.managers.warehouse.active > 0 ? 3.5 : 2.2;
      }

      // Active surface minecarts
      const cartCol = PART_TIER_COLORS[Math.min(4, mineSave.parts.cart || 0)];
      for (let i = 0; i < cartViews.length; i++) {
        const cv = cartViews[i];
        const simCart = mineSim.carts[i];
        if (!simCart) {
          cv.mesh.visible = false;
          continue;
        }
        cv.mesh.visible = true;
        cv.mesh.position.set(simCart.x, 0.08, 0);
        if (cv.wheels) cv.wheels.rotation.z = simCart.wheelAngle;
        if (cv.cargo) {
          cv.cargo.visible = simCart.loadKg > 0.2;
          cv.cargo.scale.y = Math.max(0.2, Math.min(1.1, simCart.loadKg / Math.max(10, elevStats.capacityKg * 0.45)));
        }
        const body = cv.mesh.getObjectByName("cart_body");
        if (body && body.material) {
          body.material.color.setHex((mineSave.parts.cart || 0) > 0 ? cartCol : 0xf59e0b);
        }
      }
    }
  };
}
