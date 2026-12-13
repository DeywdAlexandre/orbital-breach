import { audio } from "../core/audio.js";
import { save } from "../core/storage.js";
import { getMineHubSummary } from "../mine/storage.js";

const hubOverlay = () => document.getElementById("hubOverlay");

export function showHubOverlay() {
  renderHubStats();
  hubOverlay()?.classList.remove("hidden");
}

export function hideHubOverlay() {
  hubOverlay()?.classList.add("hidden");
}

export function renderHubStats() {
  const obStats = document.getElementById("hubOrbitalStats");
  if (obStats) {
    const totalStars = Object.values(save.stars || {}).reduce((acc, v) => acc + (Number(v) || 0), 0);
    obStats.innerHTML = `
      <span class="hub-stat-chip">Setor ${save.unlockedSector}/6</span>
      <span class="hub-stat-chip">★ ${totalStars}/18</span>
      <span class="hub-stat-chip">⚡ ${save.credits.toLocaleString("pt-BR")} Cr</span>
    `;
  }

  const mineStats = document.getElementById("hubMineStats");
  if (mineStats) {
    const m = getMineHubSummary();
    const mineLabel = m.isAbyssal ? `Abismo ${m.abyssDepth}` : `Mina ${m.currentMineNum}/${m.campaignMines}`;
    mineStats.innerHTML = `
      <span class="hub-stat-chip">${mineLabel}</span>
      <span class="hub-stat-chip">★ ${m.totalStars}/${m.maxCampaignStars}</span>
      <span class="hub-stat-chip">💎 ${m.crystals}</span>
    `;
  }
}

export function initHub({ onSelectOrbital, onSelectMine }) {
  renderHubStats();

  document.getElementById("btnPlayOrbital")?.addEventListener("click", () => {
    audio.init();
    onSelectOrbital();
  });

  document.getElementById("btnPlayMine")?.addEventListener("click", () => {
    audio.init();
    onSelectMine();
  });
}
