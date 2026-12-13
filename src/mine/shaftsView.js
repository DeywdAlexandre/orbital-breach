import * as THREE from "three";
import { cloneMineModel, cloneUniqueMaterials, wrapInCenteredPivot } from "./assets.js";
import {
  CHUTE_X,
  PART_TIER_COLORS,
  ROCK_FACE_START_X,
  SHAFT_SPACING,
  TUNNEL_RIB_STATIONS,
  getMineDef
} from "./config.js";
import { mineSim } from "./simulation.js";
import { mineSave } from "./storage.js";
import { createAnimatedWorker } from "./workerAnim.js";

function buildShaftBay(idx, mine) {
  const st = mine.shafts[idx];
  const bay = new THREE.Group();
  const baseY = -(idx + 1) * SHAFT_SPACING;
  bay.position.set(0, baseY, 0);

  // Wide back cavern wall & rock floor slab covering the full advancing gallery
  const backWall = new THREE.Mesh(
    new THREE.BoxGeometry(14.0, SHAFT_SPACING - 0.3, 0.8),
    new THREE.MeshStandardMaterial({ color: st.wallHex, roughness: 0.92, metalness: 0.08 })
  );
  backWall.position.set(5.65, SHAFT_SPACING * 0.5, -1.58);
  backWall.receiveShadow = true;
  bay.add(backWall);

  const floorMesh = new THREE.Mesh(
    new THREE.BoxGeometry(14.0, 0.44, 2.9),
    new THREE.MeshStandardMaterial({ color: st.rockHex, roughness: 0.85, metalness: 0.14 })
  );
  floorMesh.position.set(5.65, -0.22, -0.15);
  floorMesh.receiveShadow = true;
  bay.add(floorMesh);

  // Dynamic extending steel floor plate (scaled horizontally from x = -0.55 to visualFaceX)
  const deckMesh = new THREE.Mesh(
    new THREE.BoxGeometry(1, 0.08, 1.38),
    new THREE.MeshStandardMaterial({ color: 0x334155, metalness: 0.72, roughness: 0.42 })
  );
  deckMesh.position.set(1.1, 0.04, 0.1);
  deckMesh.receiveShadow = true;
  bay.add(deckMesh);

  // Dynamic extending overhead tunnel header beam & optional hi-tech neon strip
  const beamMat = new THREE.MeshStandardMaterial({
    color: st.beamStyle === "hitech" ? 0x1e293b : 0x4b3621,
    metalness: st.beamStyle === "hitech" ? 0.84 : 0.28,
    roughness: st.beamStyle === "hitech" ? 0.28 : 0.74
  });
  const lintelMesh = new THREE.Mesh(new THREE.BoxGeometry(1, 0.24, 1.48), beamMat);
  lintelMesh.position.set(1.1, 3.68, -0.32);
  bay.add(lintelMesh);

  let neonStrip = null;
  if (st.beamStyle === "hitech") {
    neonStrip = new THREE.Mesh(
      new THREE.BoxGeometry(1, 0.09, 0.12),
      new THREE.MeshStandardMaterial({
        color: st.oreHex,
        emissive: st.emissiveHex,
        emissiveIntensity: 2.0
      })
    );
    neonStrip.position.set(1.1, 3.50, 0.36);
    bay.add(neonStrip);
  }

  // Modular Sculta Shoring Arches that pop in as the rock face advances
  const ribs = [];
  for (let sIdx = 0; sIdx < TUNNEL_RIB_STATIONS.length; sIdx++) {
    const stationX = TUNNEL_RIB_STATIONS[sIdx];
    const ribGroup = new THREE.Group();
    ribGroup.position.set(stationX, 0, 0);

    const ribModel = cloneMineModel("mine_tunnel_rib");
    let lampMesh = null;
    if (ribModel) {
      cloneUniqueMaterials(ribModel);
      lampMesh = ribModel.getObjectByName("rib_lamp");
      if (lampMesh?.material) {
        lampMesh.material.color.setHex(st.oreHex);
        lampMesh.material.emissive.setHex(st.emissiveHex);
        lampMesh.material.emissiveIntensity = st.beamStyle === "hitech" ? 2.2 : 1.65;
      }
      ribGroup.add(ribModel);
    }

    if (st.beamStyle !== "hitech" && sIdx % 2 === 0) {
      const torch = cloneMineModel("mine_torch");
      if (torch) {
        torch.position.set(0.24, 2.05, -0.74);
        ribGroup.add(torch);
      }
    }

    const startRevealed = sIdx === 0;
    ribGroup.visible = startRevealed;
    ribGroup.scale.set(1, startRevealed ? 1 : 0.05, startRevealed ? 1 : 0.05);
    bay.add(ribGroup);
    ribs.push({
      stationX,
      thresholdX: sIdx === 0 ? 0 : stationX + 0.25,
      group: ribGroup,
      lampMesh,
      revealed: startRevealed,
      revealAnim: startRevealed ? 1 : 0
    });
  }

  // Moving excavation rock face group (slides rightward as reserveKg drains)
  const faceGroup = new THREE.Group();
  faceGroup.position.set(ROCK_FACE_START_X, 0, 0);
  bay.add(faceGroup);

  const rockWall = new THREE.Mesh(
    new THREE.BoxGeometry(7.2, SHAFT_SPACING - 0.08, 2.95),
    new THREE.MeshStandardMaterial({ color: st.rockHex, roughness: 0.9 })
  );
  rockWall.position.set(3.60, SHAFT_SPACING * 0.5 - 0.20, -0.15);
  rockWall.castShadow = true;
  rockWall.receiveShadow = true;
  faceGroup.add(rockWall);

  // Geological armored seam slab shown on Granito / Camada Blindada layers
  const armorSeam = new THREE.Group();
  const seamMat = new THREE.MeshStandardMaterial({
    color: 0x262936,
    metalness: 0.84,
    roughness: 0.34,
    emissive: 0xf43f5e,
    emissiveIntensity: 0.6
  });
  const seamPlate = new THREE.Mesh(new THREE.BoxGeometry(0.18, SHAFT_SPACING - 0.75, 2.55), seamMat);
  seamPlate.position.set(-0.04, SHAFT_SPACING * 0.5 - 0.22, -0.10);
  const seamRibTop = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.14, 2.62), seamMat);
  seamRibTop.position.set(-0.04, 2.75, -0.05);
  const seamRibBot = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.14, 2.62), seamMat);
  seamRibBot.position.set(-0.04, 1.05, -0.05);
  armorSeam.add(seamPlate, seamRibTop, seamRibBot);
  armorSeam.visible = false;
  faceGroup.add(armorSeam);

  const rockChunk = cloneMineModel(idx % 2 === 0 ? "mine_rock_1" : "mine_rock_2");
  if (rockChunk) {
    rockChunk.position.set(-0.08, 0, -0.20);
    rockChunk.scale.multiplyScalar(1.45);
    faceGroup.add(rockChunk);
  }

  const crystal = cloneMineModel(idx % 2 === 0 ? "mine_crystal_1" : "mine_crystal_2");
  if (crystal) {
    cloneUniqueMaterials(crystal);
    crystal.traverse((o) => {
      if (o.isMesh && o.material) {
        o.material.color.setHex(st.oreHex);
        o.material.emissive.setHex(st.emissiveHex);
        o.material.emissiveIntensity = st.beamStyle === "hitech" ? 1.5 : 0.48;
      }
    });
    crystal.position.set(-0.18, 0.72, 0.35);
    crystal.rotation.z = 0.42;
    faceGroup.add(crystal);
  }

  // Rare pulsing cyan/magenta geode crystal cluster
  const geodeMesh = new THREE.Group();
  const geodeCore = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.42, 0),
    new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x0ea5e9,
      emissiveIntensity: 2.3,
      metalness: 0.3,
      roughness: 0.18
    })
  );
  const geodeSpike = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.26, 0),
    new THREE.MeshStandardMaterial({
      color: 0xe879f9,
      emissive: 0xd946ef,
      emissiveIntensity: 1.9,
      metalness: 0.3,
      roughness: 0.2
    })
  );
  geodeSpike.position.set(-0.18, 0.24, 0.12);
  geodeSpike.rotation.z = 0.6;
  geodeMesh.add(geodeCore, geodeSpike);
  geodeMesh.position.set(-0.34, 1.55, 0.55);
  geodeMesh.visible = false;
  faceGroup.add(geodeMesh);

  const depletedStrip = new THREE.Mesh(
    new THREE.BoxGeometry(0.14, 2.5, 0.24),
    new THREE.MeshStandardMaterial({
      color: 0x34d399,
      emissive: 0x10b981,
      emissiveIntensity: 1.8
    })
  );
  depletedStrip.position.set(-0.02, 1.55, 0.45);
  depletedStrip.visible = false;
  faceGroup.add(depletedStrip);

  // Chute ore bin (Quaternius Chest_Ingots) + dynamic ore mound at CHUTE_X
  const bin = cloneMineModel("mine_chest");
  if (bin) {
    bin.position.set(CHUTE_X - 0.18, 0.05, 0.05);
    bay.add(bin);
  }

  const chuteOreMound = new THREE.Mesh(
    new THREE.DodecahedronGeometry(0.28, 0),
    new THREE.MeshStandardMaterial({
      color: st.oreHex,
      emissive: st.emissiveHex,
      emissiveIntensity: 0.42,
      roughness: 0.45,
      metalness: 0.45
    })
  );
  chuteOreMound.position.set(CHUTE_X - 0.18, 0.54, 0.05);
  chuteOreMound.visible = false;
  bay.add(chuteOreMound);

  // Advancing Sculta Mechanical Shaft Drill Rig
  let augerPivot = null;
  let coreGlowMesh = null;
  const drill = cloneMineModel("mine_drill");
  if (drill) {
    cloneUniqueMaterials(drill);
    const auger = drill.getObjectByName("auger_bit");
    if (auger) augerPivot = wrapInCenteredPivot(auger);
    coreGlowMesh = drill.getObjectByName("core_glow");
    drill.position.set(ROCK_FACE_START_X - 1.50, 0.05, -0.42);
    drill.scale.setScalar(0.88);
    bay.add(drill);
  }

  const bayLight = new THREE.PointLight(st.emissiveHex, st.beamStyle === "hitech" ? 2.8 : 2.1, 13.0, 1.45);
  bayLight.position.set(2.4, 2.8, 1.45);
  bay.add(bayLight);

  return {
    bay,
    st,
    baseY,
    deckMesh,
    lintelMesh,
    neonStrip,
    ribs,
    faceGroup,
    armorSeam,
    seamMat,
    geodeMesh,
    crystal,
    depletedStrip,
    chuteOreMound,
    drill,
    augerPivot,
    coreGlowMesh,
    bayLight,
    drillRetract: 0,
    workers: []
  };
}

export function createShaftsView(scene, vfxTextures) {
  const group = new THREE.Group();
  scene.add(group);

  // Left framing earth wall outside elevator shaft (tall enough for 8+ deep shafts)
  const leftRockWall = new THREE.Mesh(
    new THREE.BoxGeometry(5.6, 120, 4.2),
    new THREE.MeshStandardMaterial({ color: 0x1e1d1c, roughness: 0.94 })
  );
  leftRockWall.position.set(-6.5, -58, -0.4);
  group.add(leftRockWall);

  // Locked "next shaft" solid bedrock preview slab below deepest unlocked shaft
  const lockedBlock = new THREE.Mesh(
    new THREE.BoxGeometry(13.6, SHAFT_SPACING - 0.3, 2.7),
    new THREE.MeshStandardMaterial({ color: 0x1a202c, roughness: 0.92 })
  );
  lockedBlock.position.set(5.65, -2 * SHAFT_SPACING + 2.4, -0.2);
  group.add(lockedBlock);

  const builtBays = [];
  let builtMineIdx = -1;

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
  for (let i = 0; i < 42; i++) {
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
    applyTheme(mine) {
      if (!mine?.theme) return;
      leftRockWall.material.color.setHex(mine.theme.leftWallHex);
      lockedBlock.material.color.setHex(mine.theme.leftWallHex);
    },
    resetBays() {
      while (builtBays.length > 0) {
        const b = builtBays.pop();
        group.remove(b.bay);
      }
      builtMineIdx = -1;
    },
    update(dt) {
      const mine = getMineDef(mineSave.currentMineIdx);
      if (builtMineIdx !== mineSave.currentMineIdx) {
        this.resetBays();
        this.applyTheme(mine);
        builtMineIdx = mineSave.currentMineIdx;
      }
      if (builtBays.length > mineSave.shafts.length) {
        this.resetBays();
        builtMineIdx = mineSave.currentMineIdx;
      }
      while (builtBays.length < mineSave.shafts.length && builtBays.length < mine.shafts.length) {
        const idx = builtBays.length;
        const b = buildShaftBay(idx, mine);
        group.add(b.bay);
        builtBays.push(b);
      }

      const drillTier = Math.min(4, mineSave.parts.drill || 0);
      const drillGlowHex = drillTier === 0 ? 0xf59e0b : PART_TIER_COLORS[drillTier];

      for (let i = 0; i < builtBays.length; i++) {
        const bv = builtBays[i];
        const simSh = mineSim.shafts[i];
        if (!simSh) continue;

        const faceX = simSh.visualFaceX;
        const shakeX = simSh.wallShake > 0 ? Math.sin(mineSim.elapsed * 58) * 0.06 * simSh.wallShake : 0;

        // Extend deck, overhead beam, and hi-tech neon strip to match advancing rock face
        const span = Math.max(0.8, faceX + 0.55);
        const spanCenter = -0.55 + span * 0.5;
        bv.deckMesh.scale.x = span;
        bv.deckMesh.position.x = spanCenter;
        bv.lintelMesh.scale.x = span;
        bv.lintelMesh.position.x = spanCenter;
        if (bv.neonStrip) {
          const nSpan = Math.max(0.4, span - 0.25);
          bv.neonStrip.scale.x = nSpan;
          bv.neonStrip.position.x = -0.45 + nSpan * 0.5;
          bv.neonStrip.material.emissive.setHex(simSh.depleted ? 0x10b981 : bv.st.emissiveHex);
          bv.neonStrip.material.emissiveIntensity = simSh.depleted ? 0.95 : 2.1;
        }

        // Reveal Sculta tunnel shoring ribs progressively as wall advances
        for (let rIdx = 0; rIdx < bv.ribs.length; rIdx++) {
          const rib = bv.ribs[rIdx];
          if (!rib.revealed && faceX >= rib.thresholdX) {
            rib.revealed = true;
            rib.group.visible = true;
            spawnParticleBurst(rib.stationX, bv.baseY + 2.1, -0.35, bv.st.emissiveHex, 4);
          }
          if (rib.revealed && rib.revealAnim < 1) {
            rib.revealAnim = Math.min(1, rib.revealAnim + dt * 4.5);
            const s = 0.08 + 0.92 * (1 - Math.pow(1 - rib.revealAnim, 3));
            rib.group.scale.set(1, s, s);
          }
          if (rib.lampMesh?.material) {
            if (simSh.depleted) {
              rib.lampMesh.material.color.setHex(0x6ee7b7);
              rib.lampMesh.material.emissive.setHex(0x10b981);
              rib.lampMesh.material.emissiveIntensity = 1.2;
            } else {
              rib.lampMesh.material.color.setHex(bv.st.oreHex);
              rib.lampMesh.material.emissive.setHex(bv.st.emissiveHex);
              rib.lampMesh.material.emissiveIntensity = bv.st.beamStyle === "hitech" ? 2.2 : 1.65;
            }
          }
        }

        // Move rock face & update crystal / armor seam / rare geode state
        bv.faceGroup.position.x = faceX + shakeX;
        if (bv.crystal) {
          bv.crystal.visible = !simSh.depleted;
          if (!simSh.depleted) {
            const cScale = Math.max(0.32, 1.0 - simSh.progress * 0.72);
            bv.crystal.scale.setScalar(cScale);
          }
        }

        const layer = simSh.rockLayer;
        const showSeam = !simSh.depleted && layer && layer.zoneKey !== "common";
        bv.armorSeam.visible = Boolean(showSeam);
        if (showSeam) {
          if (simSh.seismicTimer > 0) {
            bv.seamMat.emissive.setHex(0xf97316);
            bv.seamMat.emissiveIntensity = 1.6 + Math.sin(mineSim.elapsed * 10) * 0.6;
          } else if (layer.isBlocked) {
            bv.seamMat.emissive.setHex(layer.zoneKey === "bedrock" ? 0xf43f5e : 0xf59e0b);
            bv.seamMat.emissiveIntensity = 1.1 + Math.sin(mineSim.elapsed * 5) * 0.45;
          } else {
            bv.seamMat.emissive.setHex(0x64748b);
            bv.seamMat.emissiveIntensity = 0.18;
          }
        }

        bv.geodeMesh.visible = Boolean(simSh.geodeActive);
        if (simSh.geodeActive) {
          bv.geodeMesh.rotation.y += dt * 2.6;
          bv.geodeMesh.rotation.z = Math.sin(mineSim.elapsed * 4) * 0.25;
          bv.geodeMesh.scale.setScalar(1 + Math.sin(mineSim.elapsed * 6) * 0.12);
        }

        bv.depletedStrip.visible = Boolean(simSh.depleted);

        // Chute ore mound indicator
        if (bv.chuteOreMound) {
          bv.chuteOreMound.visible = simSh.storedKg > 0.05;
          if (bv.chuteOreMound.visible) {
            const mScale = Math.min(1.35, 0.38 + (simSh.storedKg / Math.max(10, simSh.maxReserveKg * 0.12)) * 0.9);
            bv.chuteOreMound.scale.set(mScale, mScale * 0.8, mScale);
          }
        }

        // Advancing / retracting Sculta Drill Rig
        const targetRetract = simSh.depleted ? 0.42 : 0;
        bv.drillRetract += (targetRetract - bv.drillRetract) * Math.min(1, dt * 4.0);
        if (bv.drill) {
          bv.drill.position.x = faceX - 1.50 - bv.drillRetract;
        }
        if (bv.augerPivot) {
          bv.augerPivot.rotation.x = simSh.drillSpin;
        }
        if (bv.coreGlowMesh && bv.coreGlowMesh.material) {
          if (simSh.overheated) {
            bv.coreGlowMesh.material.color.setHex(0xf43f5e);
            bv.coreGlowMesh.material.emissive.setHex(0xf43f5e);
            bv.coreGlowMesh.material.emissiveIntensity = 2.0 + Math.sin(mineSim.elapsed * 18) * 1.4;
          } else if (simSh.seismicTimer > 0) {
            bv.coreGlowMesh.material.color.setHex(0xfb923c);
            bv.coreGlowMesh.material.emissive.setHex(0xf97316);
            bv.coreGlowMesh.material.emissiveIntensity = 3.4;
          } else if (simSh.depleted) {
            bv.coreGlowMesh.material.color.setHex(0x34d399);
            bv.coreGlowMesh.material.emissive.setHex(0x10b981);
            bv.coreGlowMesh.material.emissiveIntensity = 0.85;
          } else {
            bv.coreGlowMesh.material.color.setHex(drillGlowHex);
            bv.coreGlowMesh.material.emissive.setHex(drillGlowHex);
            bv.coreGlowMesh.material.emissiveIntensity = simSh.tapBoostTimer > 0 ? 3.5 : 2.1;
          }
        }

        // Bay dynamic light follows the excavation face
        bv.bayLight.position.x = Math.max(2.2, faceX - 1.35);
        bv.bayLight.color.setHex(simSh.depleted ? 0x34d399 : (simSh.geodeActive ? 0x38bdf8 : bv.st.emissiveHex));
        bv.bayLight.intensity = simSh.depleted ? 1.45 : (bv.st.beamStyle === "hitech" ? 2.8 : 2.1);

        // Workers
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
      if (mineSave.shafts.length < mine.shafts.length) {
        const nextIdx = mineSave.shafts.length;
        lockedBlock.visible = true;
        lockedBlock.position.set(5.65, -(nextIdx + 1) * SHAFT_SPACING + 2.2, -0.2);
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
