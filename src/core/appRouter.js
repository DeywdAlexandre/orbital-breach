let activeGame = "hub";
const listeners = new Set();

export function getActiveGame() {
  return activeGame;
}

export function setActiveGame(next) {
  if (activeGame === next) return;
  activeGame = next;
  listeners.forEach((fn) => fn(next));
}

export function isOrbitalActive() {
  return activeGame === "orbital";
}

export function isMineActive() {
  return activeGame === "mine";
}

export function onActiveGameChange(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}
