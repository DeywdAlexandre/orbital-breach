import * as THREE from "three";
import { BRIDGE_HALF_W } from "../config/constants.js";
import { assets, cloneModelInstance } from "./assetLoader.js";

const SEG_LEN = 4.0;
const SEG_COUNT = 28; // 4 segments = 16m matching state.scrollOffset % 16

export function createBridgeView(scene) {
  const root = new THREE.Group();
  scene.add(root);

  const segments = [];

  const chevronMat = new THREE.MeshBasicMaterial({
    color: 0x38bdf8,
    transparent: true,
    opacity: 0.45,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    side: THREE.DoubleSide
  });
  const laneMarkerMat = new THREE.MeshBasicMaterial({
    color: 0x38bdf8,
    transparent: true,
    opacity: 0.22
  });

  const flareCyanMat = new THREE.SpriteMaterial({
    map: assets.vfx.flare,
    color: 0x38bdf8,
    transparent: true,
    opacity: 0.92,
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

  const chevronGeo = buildChevronGeometry();
  const subLaneGeo = new THREE.PlaneGeometry(0.06, 1.35);

  for (let i = 0; i < SEG_COUNT; i++) {
    const seg = new THREE.Group();

    const deckSeg = cloneModelInstance("highway_segment");
    if (deckSeg) {
      seg.add(deckSeg);
    }

    // Subtle lateral lane guide dashes halfway between center and curbs
    for (const side of [-1, 1]) {
      const dash = new THREE.Mesh(subLaneGeo, laneMarkerMat);
      dash.rotation.x = -Math.PI * 0.5;
      dash.position.set(side * (BRIDGE_HALF_W * 0.5), 0.015, 0.9);
      seg.add(dash);
    }

    if (i % 2 === 0) {
      const chev = new THREE.Mesh(chevronGeo, chevronMat);
      chev.rotation.x = -Math.PI * 0.5;
      chev.position.set(0, 0.025, -1.05);
      seg.add(chev);
    }

    // Cantilevered Sculta cyberpunk pylons every 16m (4 segments) cleanly outside bridge curbs
    if (i % 4 === 0) {
      const useAmber = (i % 8 === 0);
      for (const side of [-1, 1]) {
        const pylon = cloneModelInstance("highway_pylon");
        if (pylon) {
          pylon.position.set(side * (BRIDGE_HALF_W + 0.72), 0, 0);
          pylon.rotation.y = side < 0 ? Math.PI : 0;
          seg.add(pylon);
        }
        const sp = new THREE.Sprite(useAmber ? flareAmberMat : flareCyanMat);
        sp.scale.set(1.85, 1.85, 1);
        sp.position.set(side * (BRIDGE_HALF_W + 0.38), 4.24, 0);
        seg.add(sp);
      }
    }

    seg.position.z = 14 - i * SEG_LEN;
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
  shape.moveTo(0, 0.54);
  shape.lineTo(0.55, -0.2);
  shape.lineTo(0.35, -0.35);
  shape.lineTo(0, 0.16);
  shape.lineTo(-0.35, -0.35);
  shape.lineTo(-0.55, -0.2);
  shape.closePath();
  return new THREE.ShapeGeometry(shape);
}
