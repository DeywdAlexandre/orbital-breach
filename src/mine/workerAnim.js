import * as THREE from "three";
import { cloneMineModel, findBone } from "./assets.js";

function storeRest(bones) {
  const rest = {};
  for (const [k, b] of Object.entries(bones)) {
    if (b) {
      rest[k] = b.rotation.clone();
    }
  }
  return rest;
}

export function createAnimatedWorker() {
  const root = cloneMineModel("mine_worker");
  if (!root) {
    const fallback = new THREE.Group();
    return { root: fallback, update() {} };
  }

  const bones = {
    hips: findBone(root, "Hips"),
    torso: findBone(root, "Torso"),
    head: findBone(root, "Head"),
    upperArmL: findBone(root, "UpperArm.L"),
    lowerArmL: findBone(root, "LowerArm.L"),
    upperArmR: findBone(root, "UpperArm.R"),
    lowerArmR: findBone(root, "LowerArm.R"),
    handR: findBone(root, "Hand.R"),
    upperLegL: findBone(root, "UpperLeg.L"),
    lowerLegL: findBone(root, "LowerLeg.L"),
    upperLegR: findBone(root, "UpperLeg.R"),
    lowerLegR: findBone(root, "LowerLeg.R")
  };
  const rest = storeRest(bones);

  const pickaxe = cloneMineModel("mine_pickaxe");
  if (pickaxe && bones.handR) {
    root.updateMatrixWorld(true);
    const ws = new THREE.Vector3();
    bones.handR.getWorldScale(ws);
    const inv = 1 / Math.max(0.01, ws.y);
    pickaxe.scale.setScalar(inv * 1.05);
    pickaxe.rotation.set(Math.PI * 0.5, 0, Math.PI * 0.5);
    pickaxe.position.set(0.02 * inv, 0.06 * inv, 0.02 * inv);
    bones.handR.add(pickaxe);
  }

  let faceDir = 1;

  function applyPose(name, rx = 0, ry = 0, rz = 0) {
    const b = bones[name];
    const r = rest[name];
    if (!b || !r) return;
    b.rotation.set(r.x + rx, r.y + ry, r.z + rz);
  }

  return {
    root,
    update(phase, stride, targetDir) {
      faceDir += (targetDir - faceDir) * 0.22;
      root.rotation.y = faceDir > 0 ? 0 : Math.PI;

      if (phase === "rest") {
        const breath = Math.sin(stride) * 0.04;
        applyPose("torso", 0.02 + breath, 0, 0);
        applyPose("head", -0.05 + breath * 0.5, Math.sin(stride * 0.5) * 0.08, 0);
        applyPose("upperArmR", -0.24, 0.12, -0.06);
        applyPose("lowerArmR", -0.32, 0, 0);
        applyPose("upperArmL", -0.18, -0.08, 0.05);
        applyPose("lowerArmL", -0.25, 0, 0);
        applyPose("upperLegL", 0.04, 0, 0);
        applyPose("upperLegR", -0.04, 0, 0);
        applyPose("lowerLegL", -0.04, 0, 0);
        applyPose("lowerLegR", -0.04, 0, 0);
        return;
      }

      if (phase === "mining") {
        const swing = Math.sin(stride);
        const strike = Math.max(0, swing) * 1.15 - 0.35;
        applyPose("torso", 0.22 + strike * 0.18, -0.15, 0);
        applyPose("head", -0.12, 0.1, 0);
        applyPose("upperArmR", -1.45 + strike * 1.35, 0.2, -0.15);
        applyPose("lowerArmR", -0.65 + strike * 0.45, 0, 0);
        applyPose("upperArmL", -0.75 + strike * 0.35, -0.25, 0.15);
        applyPose("lowerArmL", -0.55, 0, 0);
        applyPose("upperLegL", 0.18, 0, 0);
        applyPose("upperLegR", -0.18, 0, 0);
        applyPose("lowerLegL", -0.12, 0, 0);
        applyPose("lowerLegR", -0.1, 0, 0);
        return;
      }

      const step = Math.sin(stride);
      const liftL = Math.max(0, -step) * 0.45;
      const liftR = Math.max(0, step) * 0.45;
      const carrying = phase === "to_chute";

      applyPose("torso", carrying ? 0.12 : 0.06, step * 0.08, 0);
      applyPose("head", 0, -step * 0.04, 0);
      applyPose("upperLegL", step * 0.62, 0, 0);
      applyPose("upperLegR", -step * 0.62, 0, 0);
      applyPose("lowerLegL", -liftL, 0, 0);
      applyPose("lowerLegR", -liftR, 0, 0);

      if (carrying) {
        applyPose("upperArmR", -0.85, 0.15, -0.1);
        applyPose("lowerArmR", -0.75, 0, 0);
        applyPose("upperArmL", -0.85, -0.15, 0.1);
        applyPose("lowerArmL", -0.75, 0, 0);
      } else {
        applyPose("upperArmR", -step * 0.48, 0, 0);
        applyPose("upperArmL", step * 0.48, 0, 0);
        applyPose("lowerArmR", -0.35, 0, 0);
        applyPose("lowerArmL", -0.25, 0, 0);
      }
    }
  };
}
