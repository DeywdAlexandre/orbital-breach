import { audio } from "../core/audio.js";
import { persistSave, save } from "../core/storage.js";
import {
  MANAGER_DEFS,
  PARTS_DEFS,
  PART_TIERS,
  SHAFT_SPACING,
  STRATA,
  calcPrestigeGain,
  calcUpgradeBatch,
  formatKg,
  formatMoney,
  getElevatorStats,
  getPartCost,
  getShaftStats,
  getWarehouseStats,
  prestigeMultiplier
} from "./config.js";
import { jumpMineCameraTo } from "./scene.js";
import {
  buyElevatorLevel,
  buyPartTier,
  buyShaftLevel,
  buyWarehouseLevel,
  hireOrTriggerManager,
  mineSim,
  triggerPrestige,
  unlockNextShaft
} from "./simulation.js";
import { mineSave, persistMineSave } from "./storage.js";

const rootEl = () => document.getElementById("mineUiRoot");
const drawerEl = () => document.getElementById("mineDrawer");
const drawerBodyEl = () => document.getElementById("mineDrawerBody");

let activeTab = null;
let buyMode = 1;
let openHubHook = null;
let onPrestigeResetViewHook = null;
let lastUiDigest = "";

export function showMineUi() {
  rootEl()?.classList.remove("hidden");
  updateMineTopBar();
  renderManagerQuickStrip();
  if (activeTab) renderDrawerContent();
}

export function hideMineUi() {
  rootEl()?.classList.add("hidden");
  setActiveMineTab(null);
}

export function setActiveMineTab(tab) {
  activeTab = activeTab === tab ? null : tab;
  const drawer = drawerEl();
  document.querySelectorAll(".mn-tab-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.tab === activeTab);
  });
  if (!drawer) return;
  if (!activeTab) {
    drawer.classList.add("hidden");
  } else {
    drawer.classList.remove("hidden");
    renderDrawerContent();
  }
}

export function forceOpenMineTab(tab) {
  activeTab = null;
  setActiveMineTab(tab);
}

export function updateMineTopBar() {
  const cashEl = document.getElementById("mnCashVal");
  const rateEl = document.getElementById("mnRateVal");
  const cryEl = document.getElementById("mnCrystalVal");
  const muteEl = document.getElementById("btnMineMute");
  if (cashEl) cashEl.textContent = formatMoney(mineSave.cash);
  if (rateEl) rateEl.textContent = `+${formatMoney(mineSim.cashPerSec)}/s`;
  if (cryEl) cryEl.textContent = `💎 ${mineSave.crystals}`;
  if (muteEl) muteEl.textContent = save.muted ? "🔇" : "🔊";

  renderManagerQuickStrip();

  // Only re-render drawer when cash tier, levels, or manager timers meaningfully change
  if (activeTab) {
    const digest = `${activeTab}|${buyMode}|${Math.floor(mineSave.cash)}|${mineSave.shafts.join(",")}|${mineSave.elevatorLevel}|${mineSave.warehouseLevel}|${JSON.stringify(mineSave.parts)}|${Math.ceil(mineSim.managers.shaft.active)}|${Math.ceil(mineSim.managers.shaft.cooldown)}|${Math.ceil(mineSim.managers.elevator.active)}|${Math.ceil(mineSim.managers.warehouse.active)}`;
    if (digest !== lastUiDigest) {
      lastUiDigest = digest;
      renderDrawerContent();
    }
  }
}

function renderManagerQuickStrip() {
  const strip = document.getElementById("mnMgrStrip");
  if (!strip) return;
  const items = MANAGER_DEFS.filter((d) => mineSave.managers[d.key]);
  if (items.length === 0) {
    strip.innerHTML = "";
    return;
  }
  strip.innerHTML = items.map((d) => {
    const t = mineSim.managers[d.key];
    let badge = "PRONTO";
    let cls = "ready";
    if (t.active > 0) {
      badge = `⚡ ${Math.ceil(t.active)}s`;
      cls = "active";
    } else if (t.cooldown > 0) {
      badge = `${Math.ceil(t.cooldown)}s`;
      cls = "cool";
    }
    return `<button type="button" class="mn-quick-mgr ${cls}" data-mgr="${d.key}">${d.icon} ${badge}</button>`;
  }).join("");
}

function renderShaftsTab() {
  const mgrActive = mineSim.managers.shaft.active > 0;
  const nextIdx = mineSave.shafts.length;
  const nextSt = STRATA[nextIdx];

  let html = `<div class="mn-drawer-head">
    <span>⛏ Poços de Extração (${mineSave.shafts.length}/${STRATA.length})</span>
    <div class="mn-mult-bar">
      ${[1, 10, "max"].map((m) => `<button type="button" class="mn-mult-btn ${buyMode === m ? "active" : ""}" data-mult="${m}">${m === "max" ? "MAX" : `×${m}`}</button>`).join("")}
    </div>
  </div><div class="mn-card-list">`;

  for (let i = mineSave.shafts.length - 1; i >= 0; i--) {
    const st = STRATA[i];
    const stStats = getShaftStats(mineSave, i, mgrActive);
    const batch = calcUpgradeBatch(st.baseCost, 1.15, stStats.lvl, buyMode, mineSave.cash);
    const canBuy = batch.count > 0 && mineSave.cash >= batch.totalCost;
    html += `<div class="mn-card">
      <div class="mn-card-info" data-focus-shaft="${i}">
        <div class="mn-card-title">Poço ${st.id} · ${st.oreName} <span class="mn-lvl">Nv.${stStats.lvl}</span></div>
        <div class="mn-card-sub">${st.depthM}m · ${stStats.workerCount} op. · ${formatKg(stStats.kgPerSec)}/s (${formatMoney(stStats.valPerSec)}/s)</div>
      </div>
      <button type="button" class="mn-buy-btn" data-buy-shaft="${i}" ${canBuy ? "" : "disabled"}>
        <span>+${batch.count} Nv</span>
        <strong>${formatMoney(batch.totalCost)}</strong>
      </button>
    </div>`;
  }

  if (nextSt) {
    const canUnlock = mineSave.cash >= nextSt.unlockCost;
    html += `<div class="mn-card unlock-card">
      <div class="mn-card-info">
        <div class="mn-card-title">🔓 Poço ${nextSt.id}: ${nextSt.name}</div>
        <div class="mn-card-sub">Profundidade ${nextSt.depthM}m · Minério ${nextSt.oreName} (${formatMoney(nextSt.unitValue)}/kg)</div>
      </div>
      <button type="button" class="mn-buy-btn unlock" data-unlock-shaft="1" ${canUnlock ? "" : "disabled"}>
        <span>ESCAVAR</span>
        <strong>${formatMoney(nextSt.unlockCost)}</strong>
      </button>
    </div>`;
  }

  html += "</div>";
  return html;
}

function renderElevatorTab() {
  const elevStats = getElevatorStats(mineSave, mineSim.managers.elevator.active > 0);
  const whStats = getWarehouseStats(mineSave, mineSim.managers.warehouse.active > 0);
  const elevBatch = calcUpgradeBatch(18, 1.16, elevStats.lvl, buyMode, mineSave.cash);
  const whBatch = calcUpgradeBatch(22, 1.16, whStats.lvl, buyMode, mineSave.cash);

  return `<div class="mn-drawer-head">
    <span>🛗 Logística: Elevador & Refinaria</span>
    <div class="mn-mult-bar">
      ${[1, 10, "max"].map((m) => `<button type="button" class="mn-mult-btn ${buyMode === m ? "active" : ""}" data-mult="${m}">${m === "max" ? "MAX" : `×${m}`}</button>`).join("")}
    </div>
  </div>
  <div class="mn-card-list">
    <div class="mn-card">
      <div class="mn-card-info" data-jump-surface="1">
        <div class="mn-card-title">🛗 Elevador Central <span class="mn-lvl">Nv.${elevStats.lvl}</span></div>
        <div class="mn-card-sub">Carga: ${formatKg(elevStats.capacityKg)} · Veloc.: ${elevStats.speed.toFixed(1)} m/s</div>
      </div>
      <button type="button" class="mn-buy-btn" data-buy-elev="1" ${mineSave.cash >= elevBatch.totalCost ? "" : "disabled"}>
        <span>+${elevBatch.count} Nv</span>
        <strong>${formatMoney(elevBatch.totalCost)}</strong>
      </button>
    </div>
    <div class="mn-card">
      <div class="mn-card-info" data-jump-surface="1">
        <div class="mn-card-title">🏭 Refinaria & Vagonetes <span class="mn-lvl">Nv.${whStats.lvl}</span></div>
        <div class="mn-card-sub">${whStats.cartCount} vagonete(s) · ${formatKg(whStats.cartCapKg)}/viagem · ×${whStats.saleMult.toFixed(1)} venda</div>
      </div>
      <button type="button" class="mn-buy-btn" data-buy-wh="1" ${mineSave.cash >= whBatch.totalCost ? "" : "disabled"}>
        <span>+${whBatch.count} Nv</span>
        <strong>${formatMoney(whBatch.totalCost)}</strong>
      </button>
    </div>
  </div>`;
}

function renderPartsTab() {
  let html = `<div class="mn-drawer-head"><span>🔧 Oficina de Peças Mecânicas</span></div><div class="mn-card-list">`;
  for (const def of PARTS_DEFS) {
    const tier = mineSave.parts[def.key] || 0;
    const isMax = tier >= def.maxTier;
    const cost = getPartCost(def, tier);
    const tierLabel = tier === 0 ? "Padrão" : PART_TIERS[Math.min(4, tier - 1)];
    const pips = Array.from({ length: def.maxTier }, (_, idx) => `<span class="mn-pip ${idx < tier ? "on" : ""}"></span>`).join("");

    html += `<div class="mn-card">
      <div class="mn-card-info">
        <div class="mn-card-title">${def.icon} ${def.name} <span class="mn-lvl">${tierLabel} (${tier}/${def.maxTier})</span></div>
        <div class="mn-card-sub">${def.formatBonus(tier)} <span class="mn-pips">${pips}</span></div>
      </div>
      <button type="button" class="mn-buy-btn part" data-buy-part="${def.key}" ${(isMax || mineSave.cash < cost) ? "disabled" : ""}>
        <span>${isMax ? "MÁX" : "EVOLUIR"}</span>
        <strong>${isMax ? "TOP" : formatMoney(cost)}</strong>
      </button>
    </div>`;
  }
  html += "</div>";
  return html;
}

function renderManagersTab() {
  const prestigeGain = calcPrestigeGain(mineSave.lifetimeCash, mineSave.crystals);
  const multNow = prestigeMultiplier(mineSave.crystals).toFixed(2);
  let html = `<div class="mn-drawer-head"><span>👷 Gerentes & Nova Expedição</span></div><div class="mn-card-list">`;

  for (const def of MANAGER_DEFS) {
    const hired = mineSave.managers[def.key];
    const t = mineSim.managers[def.key];
    let btnTop = "CONTRATAR";
    let btnSub = formatMoney(def.hireCost);
    let disabled = mineSave.cash < def.hireCost;
    if (hired) {
      if (t.active > 0) {
        btnTop = "ATIVO";
        btnSub = `${Math.ceil(t.active)}s`;
        disabled = true;
      } else if (t.cooldown > 0) {
        btnTop = "RECARGA";
        btnSub = `${Math.ceil(t.cooldown)}s`;
        disabled = true;
      } else {
        btnTop = "ATIVAR";
        btnSub = "⚡ PRONTO";
        disabled = false;
      }
    }
    html += `<div class="mn-card">
      <div class="mn-card-info">
        <div class="mn-card-title">${def.icon} ${def.name} <span class="mn-lvl">${def.role}</span></div>
        <div class="mn-card-sub">${def.desc}</div>
      </div>
      <button type="button" class="mn-buy-btn mgr" data-mgr-btn="${def.key}" ${disabled ? "disabled" : ""}>
        <span>${btnTop}</span>
        <strong>${btnSub}</strong>
      </button>
    </div>`;
  }

  html += `<div class="mn-card prestige-card">
    <div class="mn-card-info">
      <div class="mn-card-title">💎 Nova Expedição (Prestígio)</div>
      <div class="mn-card-sub">Bônus atual: ×${multNow} lucro · ${prestigeGain > 0 ? `+${prestigeGain} Cristais ao reiniciar` : "Acumule $50K no total para desbloquear"}</div>
    </div>
    <button type="button" class="mn-buy-btn prestige" data-prestige-btn="1" ${prestigeGain > 0 ? "" : "disabled"}>
      <span>REINICIAR</span>
      <strong>+${prestigeGain} 💎</strong>
    </button>
  </div></div>`;
  return html;
}

export function renderDrawerContent() {
  const body = drawerBodyEl();
  if (!body) return;
  const prevScroll = body.scrollTop;
  if (activeTab === "shafts") body.innerHTML = renderShaftsTab();
  else if (activeTab === "elevator") body.innerHTML = renderElevatorTab();
  else if (activeTab === "parts") body.innerHTML = renderPartsTab();
  else if (activeTab === "managers") body.innerHTML = renderManagersTab();
  body.scrollTop = prevScroll;
}

export function showOfflineEarningsModal(earned) {
  const modal = document.getElementById("mineOfflineModal");
  const amt = document.getElementById("mnOfflineAmount");
  if (!modal || !amt || earned <= 0) return;
  amt.textContent = formatMoney(earned);
  modal.dataset.earned = String(earned);
  modal.classList.remove("hidden");
}

export function initMineUi({ onOpenHub, onPrestigeResetView }) {
  openHubHook = onOpenHub;
  onPrestigeResetViewHook = onPrestigeResetView;

  document.getElementById("btnMineToHub")?.addEventListener("click", () => {
    persistMineSave();
    if (openHubHook) openHubHook();
  });

  document.getElementById("btnMineMute")?.addEventListener("click", () => {
    audio.init();
    save.muted = !save.muted;
    persistSave();
    updateMineTopBar();
  });

  document.getElementById("btnMineTop")?.addEventListener("click", () => jumpMineCameraTo(2.4));
  document.getElementById("btnMineBottom")?.addEventListener("click", () => {
    const deepY = -(mineSave.shafts.length * SHAFT_SPACING) + 1.2;
    jumpMineCameraTo(deepY);
  });

  document.getElementById("btnMineCloseDrawer")?.addEventListener("click", () => setActiveMineTab(null));

  document.querySelectorAll(".mn-tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      audio.init();
      setActiveMineTab(btn.dataset.tab);
    });
  });

  document.getElementById("mnMgrStrip")?.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-mgr]");
    if (!btn) return;
    audio.init();
    if (hireOrTriggerManager(btn.dataset.mgr)) updateMineTopBar();
  });

  drawerBodyEl()?.addEventListener("click", (e) => {
    audio.init();
    const multBtn = e.target.closest("[data-mult]");
    if (multBtn) {
      buyMode = multBtn.dataset.mult === "max" ? "max" : Number(multBtn.dataset.mult);
      lastUiDigest = "";
      renderDrawerContent();
      return;
    }
    const shaftBtn = e.target.closest("[data-buy-shaft]");
    if (shaftBtn) {
      if (buyShaftLevel(Number(shaftBtn.dataset.buyShaft), buyMode)) updateMineTopBar();
      return;
    }
    const unlockBtn = e.target.closest("[data-unlock-shaft]");
    if (unlockBtn) {
      if (unlockNextShaft()) {
        jumpMineCameraTo(-(mineSave.shafts.length * SHAFT_SPACING) + 1.5);
        updateMineTopBar();
      }
      return;
    }
    if (e.target.closest("[data-buy-elev]")) {
      if (buyElevatorLevel(buyMode)) updateMineTopBar();
      return;
    }
    if (e.target.closest("[data-buy-wh]")) {
      if (buyWarehouseLevel(buyMode)) updateMineTopBar();
      return;
    }
    const partBtn = e.target.closest("[data-buy-part]");
    if (partBtn) {
      if (buyPartTier(partBtn.dataset.buyPart)) updateMineTopBar();
      return;
    }
    const mgrBtn = e.target.closest("[data-mgr-btn]");
    if (mgrBtn) {
      if (hireOrTriggerManager(mgrBtn.dataset.mgrBtn)) updateMineTopBar();
      return;
    }
    if (e.target.closest("[data-prestige-btn]")) {
      const gained = triggerPrestige();
      if (gained > 0) {
        if (onPrestigeResetViewHook) onPrestigeResetViewHook();
        jumpMineCameraTo(1.2);
        updateMineTopBar();
      }
      return;
    }
    const focusInfo = e.target.closest("[data-focus-shaft]");
    if (focusInfo) {
      const idx = Number(focusInfo.dataset.focusShaft);
      jumpMineCameraTo(-(idx + 1) * SHAFT_SPACING + 1.6);
      return;
    }
    if (e.target.closest("[data-jump-surface]")) {
      jumpMineCameraTo(2.0);
    }
  });

  document.getElementById("btnClaimOffline")?.addEventListener("click", () => {
    const modal = document.getElementById("mineOfflineModal");
    const earned = Number(modal?.dataset.earned || 0);
    if (earned > 0) {
      mineSave.cash += earned;
      mineSave.lifetimeCash += earned;
      persistMineSave();
      audio.playCash();
    }
    modal?.classList.add("hidden");
    updateMineTopBar();
  });
}
