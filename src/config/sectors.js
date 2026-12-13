export const SECTORS = [
  {
    id: 1,
    name: "Ponte Orbital Alfa",
    short: "Setor 1",
    length: 620,
    boss: {
      name: "Sentinela Mk-I",
      themeKey: "sentinel",
      hp: 16500,
      pattern: "single",
      warnTime: 1.42,
      interval: 3.25,
      summon: "swarmer"
    },
    rewardCredits: 85
  },
  {
    id: 2,
    name: "Corredor de Reatores",
    short: "Setor 2",
    length: 760,
    boss: {
      name: "Colosso de Forja",
      themeKey: "forge",
      hp: 36000,
      pattern: "alternate",
      warnTime: 1.3,
      interval: 2.9,
      summon: "trooper"
    },
    rewardCredits: 125
  },
  {
    id: 3,
    name: "Viaduto do Sacrifício",
    short: "Setor 3",
    length: 880,
    boss: {
      name: "Arconte Rail",
      themeKey: "rail",
      hp: 64000,
      pattern: "fast",
      warnTime: 1.18,
      interval: 2.6,
      summon: "trooper"
    },
    rewardCredits: 175
  },
  {
    id: 4,
    name: "Espiral de Energia",
    short: "Setor 4",
    length: 980,
    boss: {
      name: "Hidra Cibernética",
      themeKey: "hydra",
      hp: 105000,
      pattern: "split",
      warnTime: 1.12,
      interval: 2.4,
      summon: "bomber"
    },
    rewardCredits: 240
  },
  {
    id: 5,
    name: "Bloqueio de Titã",
    short: "Setor 5",
    length: 1120,
    boss: {
      name: "Dreadnought Ômega",
      themeKey: "titan",
      hp: 160000,
      pattern: "split",
      warnTime: 1.05,
      interval: 2.2,
      summon: "mech"
    },
    rewardCredits: 320
  },
  {
    id: 6,
    name: "Núcleo Estelar",
    short: "Setor 6",
    length: 1250,
    boss: {
      name: "Imperador da Fenda",
      themeKey: "emperor",
      hp: 245000,
      pattern: "emperor",
      warnTime: 0.98,
      interval: 2.0,
      summon: "mech"
    },
    rewardCredits: 450
  }
];

export function buildSectorTimeline(sectorNum, sp) {
  const events = [];
  const add = (d, fn) => events.push({ d, fn });

  if (sectorNum === 1) {
    add(16, () => sp.spawnGatePair({ left: { op: "add", val: 6 }, right: { op: "mul", val: 2 } }));
    add(56, () => {
      sp.spawnEnemyLine("swarmer", 10, 0, 2.3, 1.05);
      sp.spawnEnemyAt(-1.6, 4, "trooper", 0.95);
      sp.spawnEnemyAt(1.6, 4, "trooper", 0.95);
    });
    add(108, () => sp.spawnGatePair({
      left: { op: "add", val: -4, shootable: true, maxVal: 14, step: 2, dmgPerStep: 30 },
      right: { op: "add", val: 4 }
    }));
    add(158, () => {
      sp.spawnPod(-1.75, 0, "weapon", "shotgun", 145);
      sp.spawnSingleGate("right", { op: "add", val: 6 });
    });
    add(198, () => sp.spawnEnemyGrid("swarmer", 16, 2, 1.08));
    add(246, () => {
      const p1 = sp.nextPairId();
      const p2 = sp.nextPairId();
      sp.spawnGatePair({ pairId: p1, left: { op: "add", val: 10 }, right: { op: "mul", val: 2 } }, 0);
      sp.spawnGatePair({ pairId: p2, left: { op: "mul", val: 2 }, right: { op: "add", val: 10 } }, 24);
    });
    add(325, () => {
      sp.spawnEnemyGrid("trooper", 8, 2, 1.15);
      sp.spawnEnemyGrid("swarmer", 10, 2, 1.1, 6);
    });
    add(388, () => sp.spawnGatePair({ left: { op: "firerate", val: 25 }, right: { op: "shield", val: 10 } }));
    add(436, () => {
      sp.spawnPod(-1.75, 0, "drone", null, 230);
      sp.spawnSingleGate("right", { op: "add", val: 10 });
    });
    add(490, () => sp.spawnGatePair({
      left: { op: "add", val: -10, shootable: true, maxVal: 18, step: 2, dmgPerStep: 38 },
      right: { op: "mul", val: 2 }
    }));
    add(542, () => {
      sp.spawnEnemyAt(-1.8, 0, "mech", 0.95);
      sp.spawnEnemyAt(0, 0, "mech", 0.95, 2.2);
      sp.spawnEnemyAt(1.8, 0, "mech", 0.95);
      sp.spawnEnemyLine("swarmer", 10, 0, 2.5, 1.15, 5);
    });
  } else if (sectorNum === 2) {
    add(16, () => sp.spawnGatePair({
      left: { op: "add", val: 8 },
      right: { op: "add", val: -4, shootable: true, maxVal: 16, step: 2, dmgPerStep: 34 }
    }));
    add(64, () => {
      sp.spawnEnemyGrid("trooper", 10, 2, 1.25);
      sp.spawnEnemyLine("swarmer", 8, 0, 2.4, 1.15, 5);
    });
    add(118, () => {
      sp.spawnPod(-1.75, 0, "weapon", "gatling", 210);
      sp.spawnSingleGate("right", { op: "mul", val: 2 });
    });
    add(162, () => sp.spawnGatePair({
      left: { op: "add", val: -14, shootable: true, maxVal: 26, step: 2, dmgPerStep: 34 },
      right: { op: "add", val: -12, shootable: true, maxVal: 22, step: 2, dmgPerStep: 34 }
    }));
    add(215, () => {
      sp.spawnEnemyAt(-1.7, 0, "mech", 1.15);
      sp.spawnEnemyAt(1.7, 0, "mech", 1.15);
      sp.spawnEnemyGrid("swarmer", 14, 2, 1.2, 5);
    });
    add(278, () => {
      const p1 = sp.nextPairId();
      const p2 = sp.nextPairId();
      sp.spawnGatePair({ pairId: p1, left: { op: "add", val: 14 }, right: { op: "mul", val: 2 } }, 0);
      sp.spawnGatePair({ pairId: p2, left: { op: "div", val: 2 }, right: { op: "add", val: 14 } }, 22);
    });
    add(346, () => {
      sp.spawnEnemyGrid("bomber", 8, 2, 1.22);
      sp.spawnEnemyGrid("trooper", 6, 1, 1.2, 5);
    });
    add(396, () => {
      sp.spawnPod(1.75, 0, "weapon", "shotgun", 250);
      sp.spawnSingleGate("left", { op: "damage", val: 25 });
    });
    add(452, () => sp.spawnGatePair({ left: { op: "add", val: 12 }, right: { op: "mul", val: 2 } }));
    add(508, () => {
      sp.spawnPod(-1.75, 0, "overdrive", null, 250);
      sp.spawnSingleGate("right", { op: "shield", val: 12 });
    });
    add(555, () => {
      sp.spawnEnemyGrid("trooper", 12, 2, 1.32);
      sp.spawnEnemyAt(-1.4, 0, "mech", 1.28, 5);
      sp.spawnEnemyAt(1.4, 0, "mech", 1.28, 5);
    });
    add(625, () => sp.spawnGatePair({
      left: { op: "firerate", val: 30 },
      right: { op: "add", val: -8, shootable: true, maxVal: 22, step: 2, dmgPerStep: 38 }
    }));
    add(682, () => {
      sp.spawnEnemyAt(-1.9, 0, "mech", 1.35);
      sp.spawnEnemyAt(0, 0, "mech", 1.35, 3);
      sp.spawnEnemyAt(1.9, 0, "mech", 1.35);
      sp.spawnEnemyGrid("bomber", 6, 1, 1.25, 6);
    });
  } else if (sectorNum === 3) {
    add(16, () => sp.spawnGatePair({ left: { op: "add", val: 7 }, right: { op: "mul", val: 2 } }));
    add(62, () => {
      sp.spawnEnemyGrid("trooper", 12, 2, 1.42);
      sp.spawnEnemyLine("swarmer", 10, 0, 2.4, 1.35, 5);
    });
    add(118, () => {
      sp.spawnGatePair({ left: { op: "add", val: -6 }, right: { op: "add", val: 8 } }, 0);
      sp.spawnSingleGate("left", { op: "mul", val: 3 }, 23);
      sp.spawnSingleGate("right", { op: "shield", val: 8 }, 23);
    });
    add(192, () => {
      sp.spawnPod(-1.75, 0, "weapon", "railgun", 310);
      sp.spawnSingleGate("right", { op: "damage", val: 25 });
    });
    add(242, () => {
      for (let i = 0; i < 4; i++) {
        sp.spawnEnemyAt(-1.65, 0, "mech", 1.4, i * 4.0);
        sp.spawnEnemyAt(1.65, 0, "mech", 1.4, i * 4.0 + 2);
      }
      sp.spawnEnemyGrid("swarmer", 12, 2, 1.35, 6);
    });
    add(315, () => {
      sp.spawnBarrier("left", 390, 0);
      sp.spawnSingleGate("left", { op: "mul", val: 2 }, 15);
      sp.spawnSingleGate("right", { op: "add", val: 10 }, 15);
    });
    add(385, () => {
      sp.spawnEnemyGrid("bomber", 11, 2, 1.4);
      sp.spawnEnemyGrid("trooper", 8, 2, 1.38, 6);
    });
    add(442, () => {
      sp.spawnPod(1.75, 0, "drone", null, 360);
      sp.spawnSingleGate("left", { op: "add", val: -12, shootable: true, maxVal: 24, step: 2, dmgPerStep: 46 });
    });
    add(502, () => {
      const p1 = sp.nextPairId();
      const p2 = sp.nextPairId();
      sp.spawnGatePair({ pairId: p1, left: { op: "add", val: 16 }, right: { op: "mul", val: 2 } }, 0);
      sp.spawnGatePair({ pairId: p2, left: { op: "mul", val: 2 }, right: { op: "add", val: 16 } }, 24);
    });
    add(582, () => {
      sp.spawnEnemyGrid("swarmer", 20, 3, 1.45);
      sp.spawnEnemyGrid("trooper", 10, 2, 1.45, 7);
    });
    add(648, () => {
      sp.spawnPod(-1.75, 0, "weapon", "gatling", 390);
      sp.spawnPod(1.75, 0, "overdrive", null, 390);
    });
    add(715, () => sp.spawnGatePair({ left: { op: "damage", val: 35 }, right: { op: "firerate", val: 35 } }));
    add(780, () => {
      sp.spawnEnemyAt(-1.8, 0, "mech", 1.55);
      sp.spawnEnemyAt(0, 0, "mech", 1.55, 2.5);
      sp.spawnEnemyAt(1.8, 0, "mech", 1.55);
      sp.spawnEnemyGrid("trooper", 12, 2, 1.48, 5);
    });
  } else if (sectorNum === 4) {
    add(16, () => sp.spawnGatePair({ left: { op: "add", val: 10 }, right: { op: "mul", val: 2 } }));
    add(64, () => {
      sp.spawnEnemyGrid("trooper", 12, 2, 1.58);
      sp.spawnEnemyGrid("swarmer", 12, 2, 1.5, 5);
    });
    add(122, () => sp.spawnLinkedGatePair(
      { op: "add", val: -4, shootable: true, maxVal: 26, step: 2, dmgPerStep: 42 },
      { op: "add", val: 16, shootable: true, maxVal: 26, step: 2, dmgPerStep: 42 }
    ));
    add(184, () => {
      sp.spawnPod(-1.75, 0, "weapon", "rockets", 430);
      sp.spawnSingleGate("right", { op: "add", val: 12 });
    });
    add(236, () => {
      sp.spawnEnemyGrid("swarmer", 22, 3, 1.6);
      sp.spawnEnemyGrid("bomber", 7, 1, 1.52, 6);
    });
    add(300, () => sp.spawnLinkedGatePair(
      { op: "firerate", val: 15, shootable: true, maxVal: 55, step: 5, dmgPerStep: 46 },
      { op: "damage", val: 15, shootable: true, maxVal: 55, step: 5, dmgPerStep: 46 }
    ));
    add(368, () => {
      sp.spawnEnemyAt(-1.9, 0, "mech", 1.65);
      sp.spawnEnemyAt(0, 0, "mech", 1.65, 3);
      sp.spawnEnemyAt(1.9, 0, "mech", 1.65);
      sp.spawnEnemyGrid("trooper", 8, 2, 1.55, 6);
    });
    add(436, () => {
      sp.spawnBarrier("right", 520, 0);
      sp.spawnSingleGate("left", { op: "add", val: -10 });
      sp.spawnSingleGate("left", { op: "mul", val: 3 }, 22);
      sp.spawnSingleGate("right", { op: "mul", val: 2 }, 22);
    });
    add(512, () => {
      sp.spawnPod(0, 0, "drone", null, 460);
      sp.spawnEnemyGrid("trooper", 12, 2, 1.65, 6);
    });
    add(582, () => sp.spawnGatePair({
      left: { op: "add", val: -16, shootable: true, maxVal: 28, step: 2, dmgPerStep: 46 },
      right: { op: "shield", val: 18 }
    }));
    add(648, () => {
      sp.spawnPod(-1.75, 0, "weapon", "railgun", 500);
      sp.spawnPod(1.75, 0, "overdrive", null, 500);
    });
    add(720, () => {
      for (let i = 0; i < 6; i++) sp.spawnEnemyAt(-1.8 + (i % 2) * 3.6, 0, "mech", 1.7, i * 3.2);
      sp.spawnEnemyGrid("bomber", 9, 2, 1.6, 6);
    });
    add(805, () => sp.spawnGatePair({ left: { op: "mul", val: 2 }, right: { op: "damage", val: 40 } }));
    add(875, () => {
      sp.spawnEnemyGrid("trooper", 14, 2, 1.72);
      sp.spawnEnemyAt(0, 0, "mech", 1.75, 5);
    });
  } else if (sectorNum === 5) {
    add(16, () => sp.spawnGatePair({ left: { op: "add", val: 12 }, right: { op: "mul", val: 2 } }));
    add(62, () => {
      sp.spawnEnemyGrid("trooper", 14, 2, 1.78);
      sp.spawnEnemyGrid("swarmer", 14, 2, 1.75, 5);
    });
    add(120, () => {
      const p1 = sp.nextPairId(), p2 = sp.nextPairId(), p3 = sp.nextPairId();
      sp.spawnGatePair({ pairId: p1, left: { op: "add", val: 14 }, right: { op: "mul", val: 2 } }, 0);
      sp.spawnGatePair({ pairId: p2, left: { op: "mul", val: 2 }, right: { op: "add", val: 14 } }, 22);
      sp.spawnGatePair({ pairId: p3, left: { op: "div", val: 2 }, right: { op: "firerate", val: 35 } }, 44);
    });
    add(218, () => {
      sp.spawnPod(-1.75, 0, "weapon", "gatling", 540);
      sp.spawnPod(1.75, 0, "weapon", "rockets", 540);
    });
    add(275, () => sp.spawnLinkedGatePair(
      { op: "add", val: -12, shootable: true, maxVal: 32, step: 2, dmgPerStep: 50 },
      { op: "add", val: 18, shootable: true, maxVal: 32, step: 2, dmgPerStep: 50 }
    ));
    add(342, () => {
      sp.spawnEnemyGrid("swarmer", 24, 3, 1.85);
      sp.spawnEnemyAt(-1.4, 0, "mech", 1.9, 5);
      sp.spawnEnemyAt(1.4, 0, "mech", 1.9, 5);
    });
    add(412, () => {
      sp.spawnBarrier("left", 700, 0);
      sp.spawnBarrier("right", 700, 0);
      sp.spawnSingleGate("left", { op: "mul", val: 3 }, 14);
      sp.spawnSingleGate("right", { op: "damage", val: 45 }, 14);
    });
    add(490, () => {
      sp.spawnPod(-1.75, 0, "drone", null, 620);
      sp.spawnSingleGate("right", { op: "shield", val: 22 });
    });
    add(560, () => {
      sp.spawnEnemyGrid("bomber", 12, 2, 1.82);
      sp.spawnEnemyGrid("trooper", 10, 2, 1.82, 5);
    });
    add(625, () => {
      sp.spawnPod(-1.75, 0, "overdrive", null, 620);
      sp.spawnSingleGate("right", { op: "add", val: -18, shootable: true, maxVal: 30, step: 2, dmgPerStep: 52 });
    });
    add(695, () => {
      for (let i = 0; i < 7; i++) sp.spawnEnemyAt(i % 2 === 0 ? -1.85 : 1.85, 0, "mech", 1.92, i * 3.0);
    });
    add(780, () => sp.spawnLinkedGatePair(
      { op: "damage", val: 10, shootable: true, maxVal: 60, step: 5, dmgPerStep: 58 },
      { op: "firerate", val: 25, shootable: true, maxVal: 60, step: 5, dmgPerStep: 58 }
    ));
    add(860, () => {
      sp.spawnPod(0, 0, "weapon", "railgun", 700);
      sp.spawnEnemyGrid("trooper", 14, 2, 1.92, 6);
    });
    add(950, () => sp.spawnGatePair({ left: { op: "mul", val: 2 }, right: { op: "add", val: 28 } }));
    add(1015, () => {
      sp.spawnEnemyAt(-1.85, 0, "mech", 2.05);
      sp.spawnEnemyAt(0, 0, "mech", 2.05, 2.5);
      sp.spawnEnemyAt(1.85, 0, "mech", 2.05);
      sp.spawnEnemyGrid("bomber", 10, 2, 1.9, 5);
    });
  } else {
    add(16, () => sp.spawnGatePair({ left: { op: "add", val: 14 }, right: { op: "mul", val: 2 } }));
    add(64, () => {
      sp.spawnEnemyGrid("trooper", 16, 2, 2.0);
      sp.spawnEnemyGrid("swarmer", 16, 2, 1.95, 5);
    });
    add(126, () => sp.spawnLinkedGatePair(
      { op: "add", val: -10, shootable: true, maxVal: 34, step: 2, dmgPerStep: 52 },
      { op: "add", val: 20, shootable: true, maxVal: 34, step: 2, dmgPerStep: 52 }
    ));
    add(190, () => {
      sp.spawnPod(-1.75, 0, "weapon", "gatling", 660);
      sp.spawnPod(1.75, 0, "weapon", "shotgun", 660);
    });
    add(246, () => {
      const p1 = sp.nextPairId(), p2 = sp.nextPairId(), p3 = sp.nextPairId();
      sp.spawnGatePair({ pairId: p1, left: { op: "add", val: 18 }, right: { op: "mul", val: 2 } }, 0);
      sp.spawnGatePair({ pairId: p2, left: { op: "mul", val: 2 }, right: { op: "add", val: 18 } }, 22);
      sp.spawnGatePair({ pairId: p3, left: { op: "shield", val: 24 }, right: { op: "div", val: 2 } }, 44);
    });
    add(346, () => {
      sp.spawnEnemyGrid("swarmer", 28, 3, 2.05);
      sp.spawnEnemyAt(-1.7, 0, "mech", 2.15, 5);
      sp.spawnEnemyAt(1.7, 0, "mech", 2.15, 5);
    });
    add(426, () => {
      sp.spawnPod(-1.75, 0, "weapon", "railgun", 800);
      sp.spawnSingleGate("right", { op: "damage", val: 40 });
    });
    add(490, () => {
      for (let i = 0; i < 8; i++) sp.spawnEnemyAt(i % 2 === 0 ? -1.8 : 1.8, 0, "mech", 2.18, i * 2.8);
    });
    add(575, () => {
      sp.spawnBarrier("left", 860, 0);
      sp.spawnSingleGate("left", { op: "mul", val: 3 }, 15);
      sp.spawnSingleGate("right", { op: "add", val: -12 }, 0);
      sp.spawnSingleGate("right", { op: "firerate", val: 50 }, 15);
    });
    add(660, () => {
      sp.spawnPod(0, 0, "drone", null, 800);
      sp.spawnEnemyGrid("bomber", 12, 2, 2.05, 6);
    });
    add(740, () => {
      sp.spawnPod(-1.75, 0, "weapon", "rockets", 880);
      sp.spawnPod(1.75, 0, "overdrive", null, 880);
    });
    add(815, () => sp.spawnLinkedGatePair(
      { op: "add", val: -20, shootable: true, maxVal: 40, step: 2, dmgPerStep: 58 },
      { op: "firerate", val: 20, shootable: true, maxVal: 65, step: 5, dmgPerStep: 58 }
    ));
    add(896, () => {
      sp.spawnEnemyGrid("trooper", 16, 2, 2.2);
      sp.spawnEnemyGrid("swarmer", 22, 3, 2.15, 6);
    });
    add(985, () => sp.spawnGatePair({ left: { op: "mul", val: 2 }, right: { op: "damage", val: 50 } }));
    add(1055, () => {
      sp.spawnBarrier("right", 1040, 0);
      sp.spawnSingleGate("left", { op: "add", val: 32 }, 12);
      sp.spawnSingleGate("right", { op: "mul", val: 2 }, 12);
    });
    add(1135, () => {
      sp.spawnEnemyAt(-1.95, 0, "mech", 2.35);
      sp.spawnEnemyAt(-0.65, 0, "mech", 2.35, 2.5);
      sp.spawnEnemyAt(0.65, 0, "mech", 2.35, 2.5);
      sp.spawnEnemyAt(1.95, 0, "mech", 2.35);
      sp.spawnEnemyGrid("bomber", 10, 2, 2.2, 6);
    });
  }
  return events;
}
