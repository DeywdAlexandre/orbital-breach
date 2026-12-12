export const SECTORS = [
  {
    id: 1,
    name: "Ponte Orbital Alfa",
    short: "Setor 1",
    length: 620,
    boss: {
      name: "Sentinela Mk-I",
      themeKey: "sentinel",
      hp: 5800,
      pattern: "single",
      warnTime: 1.7,
      interval: 4.1,
      summon: "swarmer"
    },
    rewardCredits: 65
  },
  {
    id: 2,
    name: "Corredor de Reatores",
    short: "Setor 2",
    length: 760,
    boss: {
      name: "Colosso de Forja",
      themeKey: "forge",
      hp: 12500,
      pattern: "alternate",
      warnTime: 1.55,
      interval: 3.7,
      summon: "trooper"
    },
    rewardCredits: 95
  },
  {
    id: 3,
    name: "Viaduto do Sacrifício",
    short: "Setor 3",
    length: 880,
    boss: {
      name: "Arconte Rail",
      themeKey: "rail",
      hp: 22000,
      pattern: "fast",
      warnTime: 1.4,
      interval: 3.3,
      summon: "trooper"
    },
    rewardCredits: 135
  },
  {
    id: 4,
    name: "Espiral de Energia",
    short: "Setor 4",
    length: 980,
    boss: {
      name: "Hidra Cibernética",
      themeKey: "hydra",
      hp: 36000,
      pattern: "split",
      warnTime: 1.38,
      interval: 3.1,
      summon: "bomber"
    },
    rewardCredits: 185
  },
  {
    id: 5,
    name: "Bloqueio de Titã",
    short: "Setor 5",
    length: 1120,
    boss: {
      name: "Dreadnought Ômega",
      themeKey: "titan",
      hp: 56000,
      pattern: "split",
      warnTime: 1.28,
      interval: 2.85,
      summon: "mech"
    },
    rewardCredits: 240
  },
  {
    id: 6,
    name: "Núcleo Estelar",
    short: "Setor 6",
    length: 1250,
    boss: {
      name: "Imperador da Fenda",
      themeKey: "emperor",
      hp: 84000,
      pattern: "emperor",
      warnTime: 1.2,
      interval: 2.6,
      summon: "mech"
    },
    rewardCredits: 340
  }
];

export function buildSectorTimeline(sectorNum, sp) {
  const events = [];
  const add = (d, fn) => events.push({ d, fn });

  if (sectorNum === 1) {
    add(16, () => sp.spawnGatePair({ left: { op: "add", val: 6 }, right: { op: "mul", val: 2 } }));
    add(58, () => sp.spawnEnemyLine("swarmer", 6, 0, 2.2, 0.9));
    add(108, () => sp.spawnGatePair({
      left: { op: "add", val: -4, shootable: true, maxVal: 14, step: 2, dmgPerStep: 22 },
      right: { op: "add", val: 4 }
    }));
    add(158, () => {
      sp.spawnPod(-1.75, 0, "weapon", "shotgun", 85);
      sp.spawnSingleGate("right", { op: "add", val: 6 });
    });
    add(198, () => sp.spawnEnemyGrid("swarmer", 10, 2, 0.9));
    add(246, () => {
      const p1 = sp.nextPairId();
      const p2 = sp.nextPairId();
      sp.spawnGatePair({ pairId: p1, left: { op: "add", val: 10 }, right: { op: "mul", val: 2 } }, 0);
      sp.spawnGatePair({ pairId: p2, left: { op: "mul", val: 2 }, right: { op: "add", val: 10 } }, 24);
    });
    add(325, () => {
      sp.spawnEnemyGrid("trooper", 5, 1, 1.0);
      sp.spawnEnemyGrid("swarmer", 6, 2, 0.95, 5);
    });
    add(388, () => sp.spawnGatePair({ left: { op: "firerate", val: 25 }, right: { op: "shield", val: 10 } }));
    add(436, () => {
      sp.spawnPod(-1.75, 0, "drone", null, 130);
      sp.spawnSingleGate("right", { op: "add", val: 10 });
    });
    add(490, () => sp.spawnGatePair({
      left: { op: "add", val: -10, shootable: true, maxVal: 18, step: 2, dmgPerStep: 28 },
      right: { op: "mul", val: 2 }
    }));
    add(542, () => {
      sp.spawnEnemyAt(-1.6, 0, "mech", 0.72);
      sp.spawnEnemyAt(1.6, 0, "mech", 0.72);
      sp.spawnEnemyLine("swarmer", 6, 0, 2.5, 1.0, 4);
    });
  } else if (sectorNum === 2) {
    add(16, () => sp.spawnGatePair({
      left: { op: "add", val: 8 },
      right: { op: "add", val: -4, shootable: true, maxVal: 16, step: 2, dmgPerStep: 24 }
    }));
    add(64, () => sp.spawnEnemyGrid("trooper", 6, 2, 1.05));
    add(118, () => {
      sp.spawnPod(-1.75, 0, "weapon", "gatling", 125);
      sp.spawnSingleGate("right", { op: "mul", val: 2 });
    });
    add(162, () => sp.spawnGatePair({
      left: { op: "add", val: -14, shootable: true, maxVal: 26, step: 2, dmgPerStep: 24 },
      right: { op: "add", val: -12, shootable: true, maxVal: 22, step: 2, dmgPerStep: 24 }
    }));
    add(215, () => {
      sp.spawnEnemyAt(-1.65, 0, "mech", 0.9);
      sp.spawnEnemyAt(1.65, 0, "mech", 0.9);
      sp.spawnEnemyGrid("swarmer", 8, 2, 1.05, 5);
    });
    add(278, () => {
      const p1 = sp.nextPairId();
      const p2 = sp.nextPairId();
      sp.spawnGatePair({ pairId: p1, left: { op: "add", val: 14 }, right: { op: "mul", val: 2 } }, 0);
      sp.spawnGatePair({ pairId: p2, left: { op: "div", val: 2 }, right: { op: "add", val: 14 } }, 22);
    });
    add(346, () => sp.spawnEnemyGrid("bomber", 5, 1, 1.0));
    add(396, () => {
      sp.spawnPod(1.75, 0, "weapon", "shotgun", 150);
      sp.spawnSingleGate("left", { op: "damage", val: 25 });
    });
    add(452, () => sp.spawnGatePair({ left: { op: "add", val: 12 }, right: { op: "mul", val: 2 } }));
    add(508, () => {
      sp.spawnPod(-1.75, 0, "overdrive", null, 150);
      sp.spawnSingleGate("right", { op: "shield", val: 12 });
    });
    add(555, () => {
      sp.spawnEnemyGrid("trooper", 8, 2, 1.12);
      sp.spawnEnemyAt(0, 0, "mech", 1.05, 5);
    });
    add(625, () => sp.spawnGatePair({
      left: { op: "firerate", val: 30 },
      right: { op: "add", val: -8, shootable: true, maxVal: 22, step: 2, dmgPerStep: 28 }
    }));
    add(682, () => {
      sp.spawnEnemyAt(-1.8, 0, "mech", 1.1);
      sp.spawnEnemyAt(0, 0, "mech", 1.1, 3);
      sp.spawnEnemyAt(1.8, 0, "mech", 1.1);
    });
  } else if (sectorNum === 3) {
    add(16, () => sp.spawnGatePair({ left: { op: "add", val: 7 }, right: { op: "mul", val: 2 } }));
    add(62, () => sp.spawnEnemyGrid("trooper", 8, 2, 1.18));
    add(118, () => {
      sp.spawnGatePair({ left: { op: "add", val: -6 }, right: { op: "add", val: 8 } }, 0);
      sp.spawnSingleGate("left", { op: "mul", val: 3 }, 23);
      sp.spawnSingleGate("right", { op: "shield", val: 8 }, 23);
    });
    add(192, () => {
      sp.spawnPod(-1.75, 0, "weapon", "railgun", 190);
      sp.spawnSingleGate("right", { op: "damage", val: 25 });
    });
    add(242, () => {
      for (let i = 0; i < 4; i++) {
        sp.spawnEnemyAt(-1.6, 0, "mech", 1.15, i * 4.2);
        sp.spawnEnemyAt(1.6, 0, "mech", 1.15, i * 4.2 + 2);
      }
    });
    add(315, () => {
      sp.spawnBarrier("left", 240, 0);
      sp.spawnSingleGate("left", { op: "mul", val: 2 }, 15);
      sp.spawnSingleGate("right", { op: "add", val: 10 }, 15);
    });
    add(385, () => sp.spawnEnemyGrid("bomber", 7, 2, 1.15));
    add(442, () => {
      sp.spawnPod(1.75, 0, "drone", null, 220);
      sp.spawnSingleGate("left", { op: "add", val: -12, shootable: true, maxVal: 24, step: 2, dmgPerStep: 34 });
    });
    add(502, () => {
      const p1 = sp.nextPairId();
      const p2 = sp.nextPairId();
      sp.spawnGatePair({ pairId: p1, left: { op: "add", val: 16 }, right: { op: "mul", val: 2 } }, 0);
      sp.spawnGatePair({ pairId: p2, left: { op: "mul", val: 2 }, right: { op: "add", val: 16 } }, 24);
    });
    add(582, () => {
      sp.spawnEnemyGrid("swarmer", 14, 2, 1.25);
      sp.spawnEnemyGrid("trooper", 6, 1, 1.2, 6);
    });
    add(648, () => {
      sp.spawnPod(-1.75, 0, "weapon", "gatling", 240);
      sp.spawnPod(1.75, 0, "overdrive", null, 240);
    });
    add(715, () => sp.spawnGatePair({ left: { op: "damage", val: 35 }, right: { op: "firerate", val: 35 } }));
    add(780, () => {
      sp.spawnEnemyAt(-1.7, 0, "mech", 1.28);
      sp.spawnEnemyAt(1.7, 0, "mech", 1.28);
      sp.spawnEnemyGrid("trooper", 8, 2, 1.2, 4);
    });
  } else if (sectorNum === 4) {
    add(16, () => sp.spawnGatePair({ left: { op: "add", val: 10 }, right: { op: "mul", val: 2 } }));
    add(64, () => sp.spawnEnemyGrid("trooper", 8, 2, 1.28));
    add(122, () => sp.spawnLinkedGatePair(
      { op: "add", val: -4, shootable: true, maxVal: 26, step: 2, dmgPerStep: 30 },
      { op: "add", val: 16, shootable: true, maxVal: 26, step: 2, dmgPerStep: 30 }
    ));
    add(184, () => {
      sp.spawnPod(-1.75, 0, "weapon", "rockets", 260);
      sp.spawnSingleGate("right", { op: "add", val: 12 });
    });
    add(236, () => {
      sp.spawnEnemyGrid("swarmer", 16, 2, 1.35);
      sp.spawnEnemyGrid("bomber", 4, 1, 1.25, 5);
    });
    add(300, () => sp.spawnLinkedGatePair(
      { op: "firerate", val: 15, shootable: true, maxVal: 55, step: 5, dmgPerStep: 34 },
      { op: "damage", val: 15, shootable: true, maxVal: 55, step: 5, dmgPerStep: 34 }
    ));
    add(368, () => {
      sp.spawnEnemyAt(-1.8, 0, "mech", 1.35);
      sp.spawnEnemyAt(0, 0, "mech", 1.35, 3);
      sp.spawnEnemyAt(1.8, 0, "mech", 1.35);
    });
    add(436, () => {
      sp.spawnBarrier("right", 320, 0);
      sp.spawnSingleGate("left", { op: "add", val: -10 });
      sp.spawnSingleGate("left", { op: "mul", val: 3 }, 22);
      sp.spawnSingleGate("right", { op: "mul", val: 2 }, 22);
    });
    add(512, () => {
      sp.spawnPod(0, 0, "drone", null, 280);
      sp.spawnEnemyGrid("trooper", 8, 2, 1.32, 6);
    });
    add(582, () => sp.spawnGatePair({
      left: { op: "add", val: -16, shootable: true, maxVal: 28, step: 2, dmgPerStep: 34 },
      right: { op: "shield", val: 18 }
    }));
    add(648, () => {
      sp.spawnPod(-1.75, 0, "weapon", "railgun", 310);
      sp.spawnPod(1.75, 0, "overdrive", null, 310);
    });
    add(720, () => {
      for (let i = 0; i < 4; i++) {
        sp.spawnEnemyAt(-1.7 + (i % 2) * 3.4, 0, "mech", 1.4, i * 3.5);
      }
      sp.spawnEnemyGrid("bomber", 6, 1, 1.3, 6);
    });
    add(805, () => sp.spawnGatePair({ left: { op: "mul", val: 2 }, right: { op: "damage", val: 40 } }));
    add(875, () => sp.spawnEnemyGrid("trooper", 10, 2, 1.4));
  } else if (sectorNum === 5) {
    add(16, () => sp.spawnGatePair({ left: { op: "add", val: 12 }, right: { op: "mul", val: 2 } }));
    add(62, () => sp.spawnEnemyGrid("trooper", 10, 2, 1.42));
    add(120, () => {
      const p1 = sp.nextPairId(), p2 = sp.nextPairId(), p3 = sp.nextPairId();
      sp.spawnGatePair({ pairId: p1, left: { op: "add", val: 14 }, right: { op: "mul", val: 2 } }, 0);
      sp.spawnGatePair({ pairId: p2, left: { op: "mul", val: 2 }, right: { op: "add", val: 14 } }, 22);
      sp.spawnGatePair({ pairId: p3, left: { op: "div", val: 2 }, right: { op: "firerate", val: 35 } }, 44);
    });
    add(218, () => {
      sp.spawnPod(-1.75, 0, "weapon", "gatling", 320);
      sp.spawnPod(1.75, 0, "weapon", "rockets", 320);
    });
    add(275, () => sp.spawnLinkedGatePair(
      { op: "add", val: -12, shootable: true, maxVal: 32, step: 2, dmgPerStep: 36 },
      { op: "add", val: 18, shootable: true, maxVal: 32, step: 2, dmgPerStep: 36 }
    ));
    add(342, () => {
      sp.spawnEnemyGrid("swarmer", 18, 2, 1.5);
      sp.spawnEnemyAt(0, 0, "mech", 1.55, 5);
    });
    add(412, () => {
      sp.spawnBarrier("left", 420, 0);
      sp.spawnBarrier("right", 420, 0);
      sp.spawnSingleGate("left", { op: "mul", val: 3 }, 14);
      sp.spawnSingleGate("right", { op: "damage", val: 45 }, 14);
    });
    add(490, () => {
      sp.spawnPod(-1.75, 0, "drone", null, 380);
      sp.spawnSingleGate("right", { op: "shield", val: 22 });
    });
    add(560, () => sp.spawnEnemyGrid("bomber", 8, 2, 1.45));
    add(625, () => {
      sp.spawnPod(-1.75, 0, "overdrive", null, 380);
      sp.spawnSingleGate("right", { op: "add", val: -18, shootable: true, maxVal: 30, step: 2, dmgPerStep: 38 });
    });
    add(695, () => {
      for (let i = 0; i < 5; i++) sp.spawnEnemyAt(i % 2 === 0 ? -1.75 : 1.75, 0, "mech", 1.58, i * 3.4);
    });
    add(780, () => sp.spawnLinkedGatePair(
      { op: "damage", val: 10, shootable: true, maxVal: 60, step: 5, dmgPerStep: 42 },
      { op: "firerate", val: 25, shootable: true, maxVal: 60, step: 5, dmgPerStep: 42 }
    ));
    add(860, () => {
      sp.spawnPod(0, 0, "weapon", "railgun", 420);
      sp.spawnEnemyGrid("trooper", 10, 2, 1.55, 6);
    });
    add(950, () => sp.spawnGatePair({ left: { op: "mul", val: 2 }, right: { op: "add", val: 28 } }));
    add(1015, () => {
      sp.spawnEnemyAt(-1.7, 0, "mech", 1.65);
      sp.spawnEnemyAt(1.7, 0, "mech", 1.65);
      sp.spawnEnemyGrid("bomber", 6, 1, 1.5, 4);
    });
  } else {
    add(16, () => sp.spawnGatePair({ left: { op: "add", val: 14 }, right: { op: "mul", val: 2 } }));
    add(64, () => sp.spawnEnemyGrid("trooper", 12, 2, 1.55));
    add(126, () => sp.spawnLinkedGatePair(
      { op: "add", val: -10, shootable: true, maxVal: 34, step: 2, dmgPerStep: 38 },
      { op: "add", val: 20, shootable: true, maxVal: 34, step: 2, dmgPerStep: 38 }
    ));
    add(190, () => {
      sp.spawnPod(-1.75, 0, "weapon", "gatling", 390);
      sp.spawnPod(1.75, 0, "weapon", "shotgun", 390);
    });
    add(246, () => {
      const p1 = sp.nextPairId(), p2 = sp.nextPairId(), p3 = sp.nextPairId();
      sp.spawnGatePair({ pairId: p1, left: { op: "add", val: 18 }, right: { op: "mul", val: 2 } }, 0);
      sp.spawnGatePair({ pairId: p2, left: { op: "mul", val: 2 }, right: { op: "add", val: 18 } }, 22);
      sp.spawnGatePair({ pairId: p3, left: { op: "shield", val: 24 }, right: { op: "div", val: 2 } }, 44);
    });
    add(346, () => {
      sp.spawnEnemyGrid("swarmer", 20, 2, 1.65);
      sp.spawnEnemyAt(-1.6, 0, "mech", 1.72, 5);
      sp.spawnEnemyAt(1.6, 0, "mech", 1.72, 5);
    });
    add(426, () => {
      sp.spawnPod(-1.75, 0, "weapon", "railgun", 480);
      sp.spawnSingleGate("right", { op: "damage", val: 40 });
    });
    add(490, () => {
      for (let i = 0; i < 6; i++) sp.spawnEnemyAt(i % 2 === 0 ? -1.7 : 1.7, 0, "mech", 1.75, i * 3.0);
    });
    add(575, () => {
      sp.spawnBarrier("left", 520, 0);
      sp.spawnSingleGate("left", { op: "mul", val: 3 }, 15);
      sp.spawnSingleGate("right", { op: "add", val: -12 }, 0);
      sp.spawnSingleGate("right", { op: "firerate", val: 50 }, 15);
    });
    add(660, () => {
      sp.spawnPod(0, 0, "drone", null, 480);
      sp.spawnEnemyGrid("bomber", 8, 2, 1.65, 6);
    });
    add(740, () => {
      sp.spawnPod(-1.75, 0, "weapon", "rockets", 520);
      sp.spawnPod(1.75, 0, "overdrive", null, 520);
    });
    add(815, () => sp.spawnLinkedGatePair(
      { op: "add", val: -20, shootable: true, maxVal: 40, step: 2, dmgPerStep: 42 },
      { op: "firerate", val: 20, shootable: true, maxVal: 65, step: 5, dmgPerStep: 42 }
    ));
    add(896, () => {
      sp.spawnEnemyGrid("trooper", 12, 2, 1.72);
      sp.spawnEnemyGrid("swarmer", 16, 2, 1.72, 6);
    });
    add(985, () => sp.spawnGatePair({ left: { op: "mul", val: 2 }, right: { op: "damage", val: 50 } }));
    add(1055, () => {
      sp.spawnBarrier("right", 620, 0);
      sp.spawnSingleGate("left", { op: "add", val: 32 }, 12);
      sp.spawnSingleGate("right", { op: "mul", val: 2 }, 12);
    });
    add(1135, () => {
      sp.spawnEnemyAt(-1.8, 0, "mech", 1.85);
      sp.spawnEnemyAt(0, 0, "mech", 1.85, 2.5);
      sp.spawnEnemyAt(1.8, 0, "mech", 1.85);
      sp.spawnEnemyGrid("bomber", 6, 1, 1.7, 5);
    });
  }
  return events;
}
