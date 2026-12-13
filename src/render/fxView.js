import * as THREE from "three";
import { state } from "../game/state.js";
import { assets } from "./assetLoader.js";

const MAX_BULLETS = 220;
const MAX_ENEMY_BULLETS = 96;
const MAX_MUZZLES = 24;
const MAX_PARTICLES = 260;
const MAX_SHOCKWAVES = 24;

export function createFxView(scene, muzzleLight) {
  const root = new THREE.Group();
  scene.add(root);

  // Bullets InstancedMesh (1 draw call for all player projectiles)
  const bulletGeo = new THREE.CapsuleGeometry(0.065, 0.52, 4, 6);
  bulletGeo.rotateX(Math.PI * 0.5);
  const bulletMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
  const bulletInst = new THREE.InstancedMesh(bulletGeo, bulletMat, MAX_BULLETS);
  bulletInst.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  bulletInst.frustumCulled = false;

  // Enemy plasma orbs InstancedMesh (1 draw call for all enemy projectiles)
  const ebGeo = new THREE.SphereGeometry(0.24, 10, 8);
  const ebMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
  const enemyBulletInst = new THREE.InstancedMesh(ebGeo, ebMat, MAX_ENEMY_BULLETS);
  enemyBulletInst.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  enemyBulletInst.frustumCulled = false;

  const tmpMat = new THREE.Matrix4();
  const tmpPos = new THREE.Vector3();
  const tmpQuat = new THREE.Quaternion();
  const tmpScale = new THREE.Vector3(1, 1, 1);
  const tmpEuler = new THREE.Euler();
  const tmpColor = new THREE.Color(0x38bdf8);

  // Initialize instanceColor buffers before first draw
  for (let i = 0; i < MAX_BULLETS; i++) {
    bulletInst.setColorAt(i, tmpColor);
    bulletInst.setMatrixAt(i, tmpMat);
  }
  bulletInst.count = 0;
  root.add(bulletInst);

  tmpColor.setHex(0xef4444);
  for (let i = 0; i < MAX_ENEMY_BULLETS; i++) {
    enemyBulletInst.setColorAt(i, tmpColor);
    enemyBulletInst.setMatrixAt(i, tmpMat);
  }
  enemyBulletInst.count = 0;
  root.add(enemyBulletInst);

  // Muzzle flashes pool
  const muzzles = [];
  for (let i = 0; i < MAX_MUZZLES; i++) {
    const mat = new THREE.SpriteMaterial({
      map: assets.vfx.muzzle,
      color: 0xffffff,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    const sp = new THREE.Sprite(mat);
    sp.visible = false;
    root.add(sp);
    muzzles.push({ sp, mat });
  }

  // Particles pool (sparks + flames from Kenney particlePack_1.1)
  const particles = [];
  for (let i = 0; i < MAX_PARTICLES; i++) {
    const tex = i % 3 === 0 ? assets.vfx.flame : assets.vfx.spark;
    const mat = new THREE.SpriteMaterial({
      map: tex,
      color: 0xffffff,
      transparent: true,
      opacity: 1,
      blending: THREE.AdditiveBlending,
      depthWrite: false
    });
    const sp = new THREE.Sprite(mat);
    sp.visible = false;
    root.add(sp);
    particles.push({ sp, mat });
  }

  // Ground shockwaves pool
  const ringGeo = new THREE.PlaneGeometry(1, 1);
  ringGeo.rotateX(-Math.PI * 0.5);
  const shockwaves = [];
  for (let i = 0; i < MAX_SHOCKWAVES; i++) {
    const mat = new THREE.MeshBasicMaterial({
      map: assets.vfx.ring,
      color: 0xffffff,
      transparent: true,
      opacity: 1,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      side: THREE.DoubleSide
    });
    const mesh = new THREE.Mesh(ringGeo, mat);
    mesh.visible = false;
    root.add(mesh);
    shockwaves.push({ mesh, mat });
  }

  return {
    update() {
      // Update instanced player bullets
      const bCount = Math.min(MAX_BULLETS, state.bullets.length);
      bulletInst.count = bCount;
      for (let i = 0; i < bCount; i++) {
        const b = state.bullets[i];
        tmpPos.set(b.x, b.y, -b.z);
        const yaw = -Math.atan2(b.vx, b.vz);
        tmpEuler.set(0, yaw, 0);
        tmpQuat.setFromEuler(tmpEuler);
        const s = b.heavy ? 1.55 : 1.05;
        tmpScale.set(s, s, s * 1.25);
        tmpMat.compose(tmpPos, tmpQuat, tmpScale);
        bulletInst.setMatrixAt(i, tmpMat);
        tmpColor.set(b.color || "#38bdf8");
        bulletInst.setColorAt(i, tmpColor);
      }
      if (bCount > 0) {
        bulletInst.instanceMatrix.needsUpdate = true;
        if (bulletInst.instanceColor) bulletInst.instanceColor.needsUpdate = true;
      }

      // Update instanced enemy plasma orbs
      const ebCount = Math.min(MAX_ENEMY_BULLETS, state.enemyBullets.length);
      enemyBulletInst.count = ebCount;
      tmpQuat.identity();
      for (let i = 0; i < ebCount; i++) {
        const eb = state.enemyBullets[i];
        tmpPos.set(eb.x, eb.y, -eb.z);
        const pulse = 1 + Math.sin(state.elapsed * 18 + i) * 0.14;
        const rScale = (eb.radius / 0.24) * pulse;
        tmpScale.set(rScale, rScale, rScale * 1.35);
        tmpMat.compose(tmpPos, tmpQuat, tmpScale);
        enemyBulletInst.setMatrixAt(i, tmpMat);
        tmpColor.set(eb.color || "#ef4444");
        enemyBulletInst.setColorAt(i, tmpColor);
      }
      if (ebCount > 0) {
        enemyBulletInst.instanceMatrix.needsUpdate = true;
        if (enemyBulletInst.instanceColor) enemyBulletInst.instanceColor.needsUpdate = true;
      }

      // Muzzle flashes + dynamic gun light
      let maxFlash = 0;
      let flashColor = "#38bdf8";
      for (let i = 0; i < MAX_MUZZLES; i++) {
        const slot = muzzles[i];
        if (i >= state.muzzleFlashes.length) {
          slot.sp.visible = false;
          continue;
        }
        const mf = state.muzzleFlashes[i];
        const t = mf.life / mf.maxLife;
        slot.sp.visible = true;
        slot.sp.position.set(mf.x, mf.y, -mf.z - 0.35);
        const sz = (0.7 + t * 0.55);
        slot.sp.scale.set(sz, sz, 1);
        slot.mat.color.set(mf.color);
        slot.mat.opacity = t;
        if (t > maxFlash) {
          maxFlash = t;
          flashColor = mf.color;
        }
      }
      if (maxFlash > 0) {
        muzzleLight.color.set(flashColor);
        muzzleLight.position.set(state.player.x, 1.2, -0.7);
        muzzleLight.intensity = maxFlash * 4.5;
      } else {
        muzzleLight.intensity = 0;
      }

      // Particles
      for (let i = 0; i < MAX_PARTICLES; i++) {
        const slot = particles[i];
        if (i >= state.particles.length) {
          slot.sp.visible = false;
          continue;
        }
        const pt = state.particles[i];
        const t = Math.max(0, pt.life / pt.maxLife);
        slot.sp.visible = true;
        slot.sp.position.set(pt.x, pt.y, -pt.z);
        const sz = pt.size * (2.6 + (1 - t) * 1.4);
        slot.sp.scale.set(sz, sz, 1);
        slot.mat.color.set(pt.color);
        slot.mat.opacity = t;
      }

      // Shockwaves
      for (let i = 0; i < MAX_SHOCKWAVES; i++) {
        const slot = shockwaves[i];
        if (i >= state.shockwaves.length) {
          slot.mesh.visible = false;
          continue;
        }
        const sw = state.shockwaves[i];
        const p = 1 - sw.life / sw.maxLife;
        const diam = Math.max(0.25, sw.maxRadius * 2 * (0.25 + p * 0.85));
        slot.mesh.visible = true;
        slot.mesh.position.set(sw.x, Math.max(0.06, sw.y * 0.4), -sw.z);
        slot.mesh.scale.set(diam, 1, diam);
        slot.mat.color.set(sw.color);
        slot.mat.opacity = Math.max(0, 1 - p);
      }
    }
  };
}
