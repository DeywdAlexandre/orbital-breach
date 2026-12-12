import * as THREE from "three";
import { BRIDGE_HALF_W } from "../config/constants.js";
import { assets, cloneModelInstance } from "./assetLoader.js";

const SEG_LEN = 4.0;
const SEG_COUNT = 28; // 4 segments = 16 units matching state.scrollOffset % 16

function buildDeckTexture() {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 512;
  const g = c.getContext("2d");

  g.fillStyle = "#0e1a2c";
  g.fillRect(0, 0, 512, 512);

  // Subtle brushed metal armor plates
  const plateColors = ["#122138", "#162742", "#0f1c30"];
  for (let row = 0; row < 4; row++) {
    for (let col = 0; col < 4; col++) {
      g.fillStyle = plateColors[(row + col) % plateColors.length];
      g.fillRect(col * 128 + 3, row * 128 + 3, 122, 122);
      g.strokeStyle = "rgba(56, 189, 248, 0.14)";
      g.lineWidth = 2;
      g.strokeRect(col * 128 + 6, row * 128 + 6, 116, 116);
    }
  }

  // Side hazard shoulder stripes on outer edges
  g.fillStyle = "rgba(245, 158, 11, 0.22)";
  for (let y = 0; y < 512; y += 32) {
    g.fillRect(4, y + 4, 14, 14);
    g.fillRect(494, y + 4, 14, 14);
  }

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.anisotropy = 4;
  return tex;
}

export function createBridgeView(scene) {
  const root = new THREE.Group();
  scene.add(root);

  const deckWidth = BRIDGE_HALF_W * 2;
  const segments = [];
  const deckTex = buildDeckTexture();

  const deckMat = new THREE.MeshStandardMaterial({
    map: deckTex,
    color: 0xdbeafe,
    metalness: 0.62,
    roughness: 0.42
  });
  const trimMat = new THREE.MeshStandardMaterial({
    color: 0x162944,
    metalness: 0.68,
    roughness: 0.36
  });
  const railCyanMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8 });
  const centerDashMat = new THREE.MeshBasicMaterial({
    color: 0x7dd3fc,
    transparent: true,
    opacity: 0.6
  });
  const chevronMat = new THREE.MeshBasicMaterial({
    color: 0x38bdf8,
    transparent: true,
    opacity: 0.45,
    side: THREE.DoubleSide
  });

  const flareCyanMat = new THREE.SpriteMaterial({
    map: assets.vfx.flare,
    color: 0x38bdf8,
    transparent: true,
    opacity: 0.9,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });
  const flareAmberMat = new THREE.SpriteMaterial({
    map: assets.vfx.flare,
    color: 0xf59e0b,
    transparent: true,
    opacity: 0.92,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });

  const deckGeo = new THREE.BoxGeometry(deckWidth + 0.36, 0.56, SEG_LEN + 0.02);
  const glowStripGeo = new THREE.BoxGeometry(0.11, 0.08, SEG_LEN + 0.02);
  const centerDashGeo = new THREE.PlaneGeometry(0.11, 1.5);
  const chevronGeo = buildChevronGeometry();

  const tileInfo = assets.models.floor_tile;
  const railInfo = assets.models.rail_long;
  const railRotateY = railInfo && railInfo.size.x > railInfo.size.z ? Math.PI * 0.5 : 0;
  const railOrigLen = railInfo ? Math.max(railInfo.size.x, railInfo.size.z, 0.1) : 2.0;

  for (let i = 0; i < SEG_COUNT; i++) {
    const seg = new THREE.Group();

    const slab = new THREE.Mesh(deckGeo, deckMat);
    slab.position.y = -0.32;
    slab.receiveShadow = true;
    seg.add(slab);

    // Modular sci-fi floor detail tiles flush above textured base slab (no z-fighting)
    if (tileInfo) {
      const tileW = (deckWidth - 0.16) * 0.5;
      const tileD = SEG_LEN * 0.5;
      const sx = tileW / Math.max(0.05, tileInfo.size.x);
      const sz = tileD / Math.max(0.05, tileInfo.size.z);
      for (let gx = -1; gx <= 1; gx += 2) {
        for (let gz = -1; gz <= 1; gz += 2) {
          const tile = cloneModelInstance("floor_tile");
          tile.scale.set(sx, 0.16, sz);
          tile.position.set(gx * tileW * 0.5, 0.004, gz * tileD * 0.5);
          seg.add(tile);
        }
      }
    }

    // Glowing neon side rails strictly outside playable lane edges
    for (const side of [-1, 1]) {
      const strip = new THREE.Mesh(glowStripGeo, railCyanMat);
      strip.position.set(side * (BRIDGE_HALF_W + 0.05), 0.04, 0);
      seg.add(strip);

      if (railInfo) {
        const rail = cloneModelInstance("rail_long");
        rail.rotation.y = railRotateY;
        const lenScale = SEG_LEN / railOrigLen;
        rail.scale.set(railRotateY ? 1 : lenScale, 1, railRotateY ? lenScale : 1);
        rail.position.set(side * (BRIDGE_HALF_W + 0.2), 0.0, 0);
        seg.add(rail);
      }
    }

    // Center divider dash + forward chevron guide
    const dash = new THREE.Mesh(centerDashGeo, centerDashMat);
    dash.rotation.x = -Math.PI * 0.5;
    dash.position.set(0, 0.025, 0.8);
    seg.add(dash);

    if (i % 2 === 0) {
      const chev = new THREE.Mesh(chevronGeo, chevronMat);
      chev.rotation.x = -Math.PI * 0.5;
      chev.position.set(0, 0.028, -1.0);
      seg.add(chev);

      const useAmber = (i % 4 === 0);
      for (const side of [-1, 1]) {
        const lamp = cloneModelInstance("street_light");
        if (lamp) {
          lamp.position.set(side * (BRIDGE_HALF_W + 0.58), 0, 0);
          lamp.rotation.y = side > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
          seg.add(lamp);

          const sp = new THREE.Sprite(useAmber ? flareAmberMat : flareCyanMat);
          sp.scale.set(1.6, 1.6, 1);
          sp.position.set(side * (BRIDGE_HALF_W + 0.3), 3.15, 0);
          seg.add(sp);
        }

        const sup = cloneModelInstance("support_long");
        if (sup) {
          sup.position.set(side * (BRIDGE_HALF_W + 0.15), -0.45, 0);
          seg.add(sup);
        }
      }

      // Outer wing pylons cleanly clear of bridge rails (zero lane occlusion)
      const propSide = i % 4 === 0 ? 1 : -1;
      const pylon = new THREE.Mesh(new THREE.BoxGeometry(0.85, 0.45, 1.25), trimMat);
      pylon.position.set(propSide * (BRIDGE_HALF_W + 1.05), -0.24, 1.6);
      seg.add(pylon);

      const propKey = i % 4 === 0 ? "sign_neon" : "antenna";
      const prop = cloneModelInstance(propKey);
      if (prop) {
        prop.position.set(propSide * (BRIDGE_HALF_W + 1.15), 0.0, 1.6);
        prop.rotation.y = propSide > 0 ? -Math.PI * 0.5 : Math.PI * 0.5;
        seg.add(prop);
      }
    }

    seg.position.z = 10 - i * SEG_LEN;
    root.add(seg);
    segments.push(seg);
  }

  return {
    update(scrollOffset) {
      const shift = scrollOffset % 16;
      for (let i = 0; i < SEG_COUNT; i++) {
        segments[i].position.z = 14 - i * SEG_LEN + shift;
      }
    }
  };
}

function buildChevronGeometry() {
  const shape = new THREE.Shape();
  shape.moveTo(0, 0.48);
  shape.lineTo(0.45, -0.18);
  shape.lineTo(0.28, -0.32);
  shape.lineTo(0, 0.14);
  shape.lineTo(-0.28, -0.32);
  shape.lineTo(-0.45, -0.18);
  shape.closePath();
  return new THREE.ShapeGeometry(shape);
}
