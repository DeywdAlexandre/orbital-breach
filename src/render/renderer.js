import { threeCam, syncThreeCamera } from "../core/camera.js";
import { state } from "../game/state.js";
import { loadAllAssets } from "./assetLoader.js";
import { createSceneSetup } from "./sceneSetup.js";
import { createBridgeView } from "./bridgeView.js";
import { createSquadView } from "./squadView.js";
import { createEnemyView } from "./enemyView.js";
import { createWorldView } from "./worldView.js";
import { createBossView } from "./bossView.js";
import { createFxView } from "./fxView.js";
import { renderOverlay2d } from "./overlay2d.js";

let engine = null;

export async function initRenderer(onProgress) {
  await loadAllAssets(onProgress);

  const setup = createSceneSetup();
  const bridge = createBridgeView(setup.scene);
  const squad = createSquadView(setup.scene);
  const enemies = createEnemyView(setup.scene);
  const world = createWorldView(setup.scene);
  const boss = createBossView(setup.scene, setup.lights.bossLight);
  const fx = createFxView(setup.scene, setup.lights.muzzleLight);

  engine = {
    renderer: setup.renderer,
    scene: setup.scene,
    bridge,
    squad,
    enemies,
    world,
    boss,
    fx
  };
}

export function renderScene(dt = 0.016) {
  if (!engine) return;
  syncThreeCamera();
  engine.bridge.update(state.scrollOffset);
  engine.squad.update(dt);
  engine.enemies.update(dt);
  engine.world.update();
  engine.boss.update(dt);
  engine.fx.update();

  engine.renderer.render(engine.scene, threeCam);
  renderOverlay2d();
}
