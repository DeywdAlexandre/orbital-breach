import { SHAFT_SPACING, getElevatorStats, getShaftStats, getWarehouseStats } from "./config.js";

/** Indica qual etapa (poços, elevador, refinaria) limita o fluxo de minério. */
export function computeBottleneck(save, sim) {
  let shaftKgSec = 0;
  let active = 0;
  for (let i = 0; i < save.shafts.length; i++) {
    if (sim?.shafts?.[i]?.depleted) continue;
    active++;
    shaftKgSec += getShaftStats(save, i, false).kgPerSec;
  }
  if (active === 0) return { key: "idle", text: "✅ Todos os veios esgotados nesta mina" };

  const elev = getElevatorStats(save, false);
  const wh = getWarehouseStats(save, false);
  const depth = Math.max(1, save.shafts.length) * SHAFT_SPACING * 0.72;
  const elevKgSec = elev.capacityKg / Math.max(1.6, (depth * 2) / elev.speed + 0.8);
  const whKgSec = wh.cartCount * (wh.cartCapKg / Math.max(1.2, 8.4 / wh.cartSpeed));

  const siloBacklog = sim?.shafts?.some((s) => !s.depleted && s.storedKg > elev.capacityKg * 1.25);
  const bunkerBacklog = (sim?.surfaceOreKg || 0) > wh.cartCapKg * 1.6;

  if (siloBacklog || elevKgSec < shaftKgSec * 0.78) {
    return { key: "elevator", text: "⚡ Gargalo: Elevador lento — evolua o Elevador" };
  }
  if (bunkerBacklog || whKgSec < elevKgSec * 0.78) {
    return { key: "warehouse", text: "⚡ Gargalo: Refinaria cheia — evolua os Vagonetes" };
  }
  if (shaftKgSec < Math.min(elevKgSec, whKgSec) * 0.72) {
    return { key: "shafts", text: "⛏ Gargalo: Extração — melhore Poços ou Broca" };
  }
  return { key: "balanced", text: "✅ Fluxo logístico equilibrado!" };
}
