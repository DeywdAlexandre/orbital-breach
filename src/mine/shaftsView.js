import * as THREE from "three";
import { cloneMineModel, cloneUniqueMaterials, wrapInCenteredPivot } from "./assets.js";
import {
  CHUTE_X,
  DRILL_X,
  PART_TIER_COLORS,
  ROCK_FACE_X,
  SHAFT_SPACING,
  STRATA
} from "./config.js";
import { mineSim } from "./simulation.js";
import { mineSave } from "./storage.js";
import { createAnimatedWorker } from "./workerAnim.js";

function buildShaftBay(idx) {
  const st = STRATA[idx];
  const bay = new THREE.Group();
  const baseY = -(idx + 1) * SHAFT_SPACING;
  bay.position.set(0, baseY, 0);

  // Back carved cavern wall & rock ceiling/floor slab
  const backWall = new THREE.Mesh(
    new THREE.BoxGeometry(11.6, SHAFT_SPACING - 0.3, 0.8),
    new THREE.MeshStandardMaterial({ color: st.wallHex, roughness: 0.92, metalness: 0.08 })
  );
  backWall.position.set(3.2, SHAFT_SPACING * 0.5, -1.55);
  backWall.receiveShadow = true;
  bay.add(backWall);

  const floorMesh = new THREE.Mesh(
    new THREE.BoxGeometry(9.6, 0.44, 2.9),
    new THREE.MeshStandardMaterial({ color: st.rockHex, roughness: 0.85, metalness: 0.14 })
  );
  floorMesh.position.set(2.9, -0.22, -0.15);
  floorMesh.receiveShadow = true;
  bay.add(floorMesh);

  // Floor walkway steel plate
  const deckMesh = new THREE.Mesh(
    new THREE.BoxGeometry(7.2, 0.08, 1.35),
    new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.72, roughness: 0.42 })
  );
  deckMesh.position.set(2.8, 0.04, 0.1);
  bay.add(deckMesh);

  // Structural beams (industrial steel for 1..5, emissive hi-tech struts for 6..10)
  const beamMat = new THREE.MeshStandardMaterial({
    color: st.beamStyle === "hitech" ? 0x1e293b : 0x4b3621,
    metalness: st.beamStyle === "hitech" ? 0.84 : 0.25,
    roughness: st.beamStyle === "hitech" ? 0.28 : 0.78
  });
  for (const bx of [-0.15, 2.25, 4.75]) {
    const col = new THREE.Mesh(new THREE.BoxGeometry(0.24, 3.65, 0.26), beamMat);
    col.position.set(bx, 1.82, -0.82);
    bay.add(col);
  }
  const lintel = new THREE.Mesh(new THREE.BoxGeometry(7.6, 0.26, 1.45), beamMat);
  lintel.position.set(2.9, 3.65, -0.3);
  bay.add(lintel);

  if (st.beamStyle === "hitech") {
    const neonStrip = new THREE.Mesh(
      new THREE.BoxGeometry(6.8, 0.09, 0.12),
      new THREE.MeshStandardMaterial({
        color: st.oreHex,
        emissive: st.emissiveHex,
        emissiveIntensity: 2.2
      })
    );
    neonStrip.position.set(2.9, 3.48, 0.35);
    bay.add(neonStrip);
  } else {
    const torch = cloneMineModel("mine_torch");
    if (torch) {
      torch.position.set(2.25, 2.05, -0.62);
      bay.add(torch);
    }
  }

  // Right excavation rock + ore crystal cluster at ROCK_FACE_X
  const rockWall = new THREE.Mesh(
    new THREE.BoxGeometry(2.6, SHAFT_SPACING - 0.1, 2.9),
    new THREE.MeshStandardMaterial({ color: st.rockHex, roughness: 0.9 })
  );
  rockWall.position.set(ROCK_FACE_X + 1.35, SHAFT_SPACING * 0.5 - 0.2, -0.15);
  bay.add(rockWall);

  const rockChunk = cloneMineModel(idx % 2 === 0 ? "mine_rock_1" : "mine_rock_2");
  if (rockChunk) {
    rockChunk.position.set(ROCK_FACE_X - 0.1, 0, -0.2);
    rockChunk.scale.multiplyScalar(1.45);
    bay.add(rockChunk);
  }

  const crystal = cloneMineModel(idx % 2 === 0 ? "mine_crystal_1" : "mine_crystal_2");
  if (crystal) {
    cloneUniqueMaterials(crystal);
    crystal.traverse((o) => {
      if (o.isMesh && o.material) {
        o.material.color.setHex(st.oreHex);
        o.material.emissive.setHex(st.emissiveHex);
        o.material.emissiveIntensity = st.beamStyle === "hitech" ? 1.5 : 0.45;
      }
    });
    crystal.position.set(ROCK_FACE_X - 0.18, 0.65, 0.35);
    crystal.rotation.z = 0.42;
    bay.add(crystal);
  }

  // Chute ore bin (Quaternius Chest_Ingots) at CHUTE_X
  const bin = cloneMineModel("mine_chest");
  if (bin) {
    bin.position.set(CHUTE_X - 0.18, 0.05, 0.05);
    bay.add(bin);
  }

  // Sculta Mechanical Shaft Drill Rig (auger spins around its centered pivot!)
  let augerPivot = null;
  let coreGlowMesh = null;
  const drill = cloneMineModel("mine_drill");
  if (drill) {
    cloneUniqueMaterials(drill);
    const auger = drill.getObjectByName("auger_bit");
    if (auger) augerPivot = wrapInCenteredPivot(auger);
    coreGlowMesh = drill.getObjectByName("core_glow");
    drill.position.set(DRILL_X, 0.05, -0.42);
    drill.scale.setScalar(0.88);
    bay.add(drill);
  }

  const bayLight = new THREE.PointLight(st.emissiveHex, st.beamStyle === "hitech" ? 2.8 : 2.1, 11.5, 1.55);
  bayLight.position.set(2.9, 2.8, 1.4);
  bay.add(bayLight);

  return {
    bay,
    augerPivot,
    coreGlowMesh,
    workers: []
  };
}

export function createShaftsView(scene, vfxTextures) {
  const group = new THREE.Group();
  scene.add(group);

  // Left & right framing earth walls outside shaft
  const leftRockWall = new THREE.Mesh(
    new THREE.BoxGeometry(5.6, 86, 4.2),
    new THREE.MeshStandardMaterial({ color: 0x1e1d1c, roughness: 0.94 })
  );
  leftRockWall.position.set(-6.5, -43, -0.4);
  group.add(leftRockWall);

  // Locked "next shaft" solid bedrock preview slab below deepest unlocked shaft
  const lockedBlock = new THREE.Mesh(
    new THREE.BoxGeometry(10.6, SHAFT_SPACING - 0.3, 2.7),
    new THREE.MeshStandardMaterial({ color: 0x1a202c, roughness: 0.92 })
  );
  lockedBlock.position.set(3.2, -2 * SHAFT_SPACING + 2.4, -0.2);
  group.add(lockedBlock);

  const builtBays = [];

  // Particle spark / coin burst pool using Kenney textures
  const particles = [];
  const sparkMat = new THREE.SpriteMaterial({
    map: vfxTextures.spark,
    color: 0xfbbf24,
    transparent: true,
    opacity: 0,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });
  for (let i = 0; i < 36; i++) {
    const sp = new THREE.Sprite(sparkMat.clone());
    sp.visible = false;
    group.add(sp);
    particles.push({ sprite: sp, life: 0, maxLife: 0.5, vx: 0, vy: 0, vz: 0 });
  }

  function spawnParticleBurst(x, y, z, colorHex, count = 4) {
    let spawned = 0;
    for (let i = 0; i < particles.length && spawned < count; i++) {
      const p = particles[i];
      if (p.life > 0) continue;
      p.life = 0.42 + Math.random() * 0.22;
      p.maxLife = p.life;
      p.vx = (Math.random() - 0.5) * 3.2;
      p.vy = 1.6 + Math.random() * 2.4;
      p.vz = (Math.random() - 0.5) * 1.4;
      p.sprite.position.set(x, y, z);
      p.sprite.scale.setScalar(0.45 + Math.random() * 0.25);
      p.sprite.material.color.setHex(colorHex);
      p.sprite.material.opacity = 1;
      p.sprite.visible = true;
      spawned++;
    }
  }

  return {
    resetBays() {
      while (builtBays.length > 0) {
        const b = builtBays.pop();
        group.remove(b.bay);
      }
    },
    update(dt) {
      // Rebuild / shrink bays on prestige reset
      if (builtBays.length > mineSave.shafts.length) {
        this.resetBays();
      }
      while (builtBays.length < mineSave.shafts.length) {
        const idx = builtBays.length;
        const b = buildShaftBay(idx);
        group.add(b.bay);
        builtBays.push(b);
      }

      const drillTier = Math.min(4, mineSave.parts.drill || 0);
      const drillGlowHex = drillTier === 0 ? 0xf59e0b : PART_TIER_COLORS[drillTier];

      for (let i = 0; i < builtBays.length; i++) {
        const bv = builtBays[i];
        const simSh = mineSim.shafts[i];
        if (!simSh) continue;

        if (bv.augerPivot) {
          bv.augerPivot.rotation.x = simSh.drillSpin;
        }
        if (bv.coreGlowMesh && bv.coreGlowMesh.material) {
          bv.coreGlowMesh.material.emissive.setHex(drillGlowHex);
          bv.coreGlowMesh.material.emissiveIntensity = simSh.tapBoostTimer > 0 ? 3.5 : 2.1;
        }

        while (bv.workers.length < simSh.workers.length) {
          const aw = createAnimatedWorker();
          aw.root.position.set(1.2, 0.08, 0.38);
          bv.bay.add(aw.root);
          bv.workers.push(aw);
        }

        for (let w = 0; w < simSh.workers.length; w++) {
          const sw = simSh.workers[w];
          const aw = bv.workers[w];
          aw.root.position.set(sw.x, 0.08, 0.28 + (w % 2) * 0.34);
          const dir = sw.phase === "to_chute" ? -1 : 1;
          aw.update(sw.phase, sw.stride, dir);
        }
      }

      // Locked next shaft preview slab
      if (mineSave.shafts.length < STRATA.length) {
        const nextIdx = mineSave.shafts.length;
        lockedBlock.visible = true;
        lockedBlock.position.set(3.2, -(nextIdx + 1) * SHAFT_SPACING + 2.2, -0.2);
      } else {
        lockedBlock.visible = false;
      }

      // Consume simulation burst events into 3D Kenney particles
      while (mineSim.events.length > 0) {
        const ev = mineSim.events.shift();
        spawnParticleBurst(ev.x, ev.y, ev.z, ev.color || 0xfbbf24, ev.type === "gold" ? 6 : 3);
      }

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (p.life <= 0) continue;
        p.life -= dt;
        if (p.life <= 0) {
          p.sprite.visible = false;
          continue;
        }
        p.vy -= 5.8 * dt;
        p.sprite.position.x += p.vx * dt;
        p.sprite.position.y += p.vy * dt;
        p.sprite.position.z += p.vz * dt;
        p.sprite.material.opacity = Math.max(0, p.life / p.maxLife);
      }
    }
  };
}
