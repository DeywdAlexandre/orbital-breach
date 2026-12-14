import { computeBottleneck } from "./bottleneck.js";
import { audio } from "../core/audio.js";
import { persistSave, save } from "../core/storage.js";
import {
  CAMPAIGN_MINE_COUNT,
  LAB_DEFS,
  MANAGER_DEFS,
  MINES,
  PARTS_DEFS,
  PART_TIERS,
  SHAFT_SPACING,
  calcUpgradeBatch,
  formatDuration,
  formatKg,
  formatMoney,
  getElevatorStats,
  getLabCost,
  getManagerHireCost,
  getMineDef,
  getMineTotalReserveKg,
  getPartCost,
  getSeismicConfig,
  getShaftStats,
  getWarehouseStats,
  prestigeMultiplier
} from "./config.js";
import { jumpMineCameraTo } from "./scene.js";
import {
  advanceToNextMine,
  buyElevatorLevel,
  buyLabTech,
  buyPartTier,
  buyShaftLevel,
  buyWarehouseLevel,
  getMineMissionStatus,
  hireOrTriggerManager,
  mineSim,
  switchToMine,
  syncSimWithSave,
  triggerSeismicBlast,
  unlockNextShaft
} from "./simulation.js";
import { applyOfflineEarnings, mineSave, persistMineSave } from "./storage.js";

const rootEl = () => document.getElementById("mineUiRoot");
const drawerEl = () => document.getElementById("mineDrawer");
const drawerBodyEl = () => document.getElementById("mineDrawerBody");

let activeTab = null;
let buyMode = 1;
let openHubHook = null;
let onPrestigeResetViewHook = null;
let onMineChangedHook = null;
let lastUiDigest = "";
let lastStripHtml = "";
let pendingOfflineSummary = null;

function starsString(count) {
  const s = Math.max(0, Math.min(3, Math.floor(Number(count) || 0)));
  return "★".repeat(s) + "☆".repeat(3 - s);
}

export function showMineUi() {
  rootEl()?.classList.remove("hidden");
  lastUiDigest = "";
  lastStripHtml = "";
  updateMineTopBar();
  renderManagerQuickStrip();
  if (activeTab) renderDrawerContent();
}

export function hideMineUi() {
  rootEl()?.classList.add("hidden");
  document.getElementById("mineCompleteModal")?.classList.add("hidden");
  document.getElementById("mineMapModal")?.classList.add("hidden");
  document.getElementById("mineLabModal")?.classList.add("hidden");
  document.getElementById("mineOfflineModal")?.classList.add("hidden");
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
    lastUiDigest = "";
    renderDrawerContent();
  }
}

export function forceOpenMineTab(tab) {
  activeTab = null;
  setActiveMineTab(tab);
}

function updateMissionHud(mission) {
  const bar = document.getElementById("mnMissionBar");
  const badge = document.getElementById("mnMineBadge");
  const nameEl = document.getElementById("mnMineName");
  const shaftsEl = document.getElementById("mnMissionShafts");
  const pctEl = document.getElementById("mnMissionPct");
  const fillEl = document.getElementById("mnMissionFill");
  const hintEl = document.getElementById("mnMissionHint");
  const quickBtn = document.getElementById("btnMineAdvanceQuick");
  const contractRow = document.getElementById("mnContractRow");
  const contractLbl = document.getElementById("mnContractLabel");
  const contractProg = document.getElementById("mnContractProg");
  const labBtn = document.getElementById("btnMineLab");

  if (bar) bar.classList.toggle("complete", mission.isComplete);
  if (badge) {
    badge.textContent = mission.mine.isAbyssal
      ? `ABISMO ${mission.mine.abyssDepth}`
      : `MINA ${mission.mine.id}/${mission.totalMines}`;
  }
  if (nameEl) nameEl.textContent = mission.mine.name;
  if (shaftsEl) shaftsEl.textContent = `Poços ${mission.depletedCount}/${mission.totalShafts}`;
  if (pctEl) pctEl.textContent = `${Math.floor(mission.progressPct)}%`;
  if (fillEl) fillEl.style.width = `${mission.progressPct.toFixed(1)}%`;
  if (hintEl) hintEl.textContent = mission.nextActionText;

  if (quickBtn) {
    if (mission.isComplete) {
      quickBtn.classList.remove("hidden");
      const nxt = mission.nextMineDef;
      quickBtn.textContent = nxt?.isAbyssal ? `${nxt.name} ▶` : `MINA ${nxt.id} ▶`;
    } else {
      quickBtn.classList.add("hidden");
    }
  }

  const c = mineSave.contract;
  if (contractRow && contractLbl && contractProg) {
    if (c && !mission.isComplete) {
      contractRow.classList.remove("hidden");
      contractLbl.textContent = `📋 ${c.label} (+${formatMoney(c.rewardCash)} +${c.rewardFragments}✦)`;
      contractProg.textContent = c.type === "deliver_kg"
        ? `${formatKg(c.progress)}/${formatKg(c.target)}`
        : `${Math.floor(c.progress)}/${c.target}`;
    } else {
      contractRow.classList.add("hidden");
    }
  }

  if (labBtn) {
    const canAffordLab = LAB_DEFS.some((def) => {
      const lvl = mineSave.lab?.[def.key] || 0;
      return lvl < def.maxLvl && mineSave.crystals >= getLabCost(def, lvl);
    });
    labBtn.classList.toggle("has-afford", canAffordLab);
  }
}

export function updateMineTopBar() {
  const cashEl = document.getElementById("mnCashVal");
  const rateEl = document.getElementById("mnRateVal");
  const cryEl = document.getElementById("mnCrystalVal");
  const muteEl = document.getElementById("btnMineMute");
  if (cashEl) cashEl.textContent = formatMoney(mineSave.cash);
  if (rateEl) rateEl.textContent = `+${formatMoney(mineSim.cashPerSec)}/s`;
  if (cryEl) {
    const fragTxt = (mineSave.crystalFragments || 0) > 0 ? ` (${mineSave.crystalFragments}/5✦)` : "";
    cryEl.textContent = `💎 ${mineSave.crystals}${fragTxt}`;
  }
  if (muteEl) muteEl.textContent = save.muted ? "🔇" : "🔊";

  const mission = getMineMissionStatus();
  updateMissionHud(mission);
  renderManagerQuickStrip();

  if (activeTab) {
    const remKey = mineSim.shafts.map((s) => Math.floor(s.remainingKg)).join(",");
    const depKey = mineSim.shafts.map((s) => (s.depleted ? 1 : 0)).join("");
    const stateKey = mineSim.shafts.map((s) => `${s.rockLayer?.zoneKey || "c"}:${s.overheated ? 1 : 0}:${s.seismicTimer > 0 ? 1 : 0}`).join("|");
    const labKey = Object.values(mineSave.lab || {}).join(",");
    const digest = `${mineSave.currentMineIdx}|${activeTab}|${buyMode}|${Math.floor(mineSave.cash)}|${mineSave.crystals}|${mineSave.seismicCharges}|${mineSave.shafts.join(",")}|${remKey}|${depKey}|${stateKey}|${labKey}|${mission.isFreeUnlockAvailable ? 1 : 0}|${mineSave.elevatorLevel}|${mineSave.warehouseLevel}|${JSON.stringify(mineSave.parts)}|${Math.ceil(mineSim.managers.shaft.active)}|${Math.ceil(mineSim.managers.shaft.cooldown)}|${Math.ceil(mineSim.managers.elevator.active)}|${Math.ceil(mineSim.managers.warehouse.active)}`;
    if (digest !== lastUiDigest) {
      lastUiDigest = digest;
      renderDrawerContent();
    }
  }
}

function renderManagerQuickStrip() {
  const strip = document.getElementById("mnMgrStrip");
  if (!strip) return;

  const cfg = getSeismicConfig(mineSave);
  const hasActiveShaft = mineSim.shafts.some((s) => !s.depleted);
  let seismicHtml = "";
  if (hasActiveShaft) {
    if (mineSave.seismicCharges > 0) {
      seismicHtml = `<button type="button" class="mn-quick-mgr seismic-ready" data-seismic-quick="1">🧨 Sísmica (${mineSave.seismicCharges}/${cfg.maxCharges})</button>`;
    } else {
      seismicHtml = `<button type="button" class="mn-quick-mgr cool" data-seismic-quick="1">🧨 ${Math.ceil(mineSave.seismicCooldown)}s (${mineSave.seismicCharges}/${cfg.maxCharges})</button>`;
    }
  }

  const items = MANAGER_DEFS.filter((d) => mineSave.managers[d.key]);
  const mgrHtml = items.map((d) => {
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

  const nextHtml = seismicHtml + mgrHtml;
  if (nextHtml !== lastStripHtml) {
    lastStripHtml = nextHtml;
    strip.innerHTML = nextHtml;
  }
}

function renderShaftsTab() {
  const mine = getMineDef(mineSave.currentMineIdx);
  const mission = getMineMissionStatus();
  const mgrActive = mineSim.managers.shaft.active > 0;
  const nextSt = mission.nextShaft;

  let html = `<div class="mn-drawer-head">
    <span>⛏ Poços (${mineSave.shafts.length}/${mine.shafts.length})</span>
    <div class="mn-mult-bar">
      ${[1, 5, "max"].map((m) => `<button type="button" class="mn-mult-btn ${buyMode === m ? "active" : ""}" data-mult="${m}">${m === "max" ? "MAX" : `×${m}`}</button>`).join("")}
    </div>
  </div><div class="mn-card-list">`;

  for (let i = mineSave.shafts.length - 1; i >= 0; i--) {
    const st = mine.shafts[i];
    const simSh = mineSim.shafts[i];
    const stStats = getShaftStats(mineSave, i, mgrActive);
    const rem = simSh ? simSh.remainingKg : Math.max(0, Number(mineSave.shaftRemainingKg[i] ?? st.reserveKg));
    const depleted = Boolean(simSh?.depleted || rem <= 0.001 || mineSave.shaftCleared[i]);
    const pctLeft = Math.max(0, Math.min(100, (rem / st.reserveKg) * 100));
    const batch = calcUpgradeBatch(st.baseCost, 1.22, stStats.lvl, stStats.maxLvl, buyMode, mineSave.cash);
    const canBuy = !depleted && !batch.atCap && batch.count > 0 && mineSave.cash >= batch.totalCost;

    let obstacleBadge = "";
    if (!depleted && simSh) {
      if (simSh.seismicTimer > 0) {
        obstacleBadge = `<span class="mn-hard-badge cracked">🧨 Rachada ${Math.ceil(simSh.seismicTimer)}s</span>`;
      } else if (simSh.rockLayer?.isBlocked) {
        obstacleBadge = `<span class="mn-hard-badge">🛡️ ${simSh.rockLayer.zoneName} · Broca T${simSh.rockLayer.reqTier}</span>`;
      }
      if (simSh.overheated) {
        obstacleBadge += ` <span class="mn-heat-badge">🌡️ Resfriando</span>`;
      } else if (simSh.heat > 15) {
        obstacleBadge += ` <span class="mn-heat-badge">🌡️ ${Math.round(simSh.heat)}%</span>`;
      }
    }

    let btnHtml = "";
    if (depleted) {
      btnHtml = `<button type="button" class="mn-buy-btn done" disabled><span>ESGOTADO</span><strong>✓ 100%</strong></button>`;
    } else if (batch.atCap) {
      btnHtml = `<button type="button" class="mn-buy-btn capped" disabled><span>NÍVEL MÁX</span><strong>Nv.${stStats.maxLvl}</strong></button>`;
    } else {
      btnHtml = `<button type="button" class="mn-buy-btn" data-buy-shaft="${i}" ${canBuy ? "" : "disabled"}>
        <span>+${batch.count} Nv</span>
        <strong>${formatMoney(batch.totalCost)}</strong>
      </button>`;
    }

    const blastShortcut = !depleted && simSh?.rockLayer?.isBlocked && mineSave.seismicCharges > 0
      ? `<button type="button" class="mn-blast-mini" data-blast-shaft="${i}" title="Detonar Carga Sísmica">🧨</button>`
      : "";

    html += `<div class="mn-card ${depleted ? "depleted-card" : ""}">
      <div class="mn-card-info" data-focus-shaft="${i}">
        <div class="mn-card-title">
          Poço ${st.id} · ${st.oreName}
          <span class="mn-lvl">Nv.${stStats.lvl}/${stStats.maxLvl}</span>
          ${depleted ? '<span class="mn-done-badge">✓ ESGOTADO</span>' : ""}
          ${obstacleBadge}
        </div>
        <div class="mn-card-sub">${st.depthM}m · ${stStats.workerCount} op. · ${formatKg(stStats.kgPerSec * (simSh?.rockLayer?.hardnessMult ?? 1))}/s · Reserva: ${formatKg(rem)} / ${formatKg(st.reserveKg)}</div>
        <div class="mn-reserve-track"><div class="mn-reserve-fill" style="width:${pctLeft.toFixed(1)}%"></div></div>
      </div>
      <div class="mn-card-actions">
        ${blastShortcut}
        ${btnHtml}
      </div>
    </div>`;
  }

  if (nextSt) {
    const isFree = mission.isFreeUnlockAvailable;
    const canUnlock = isFree || mineSave.cash >= nextSt.unlockCost;
    html += `<div class="mn-card ${isFree ? "free-unlock-card" : "unlock-card"}">
      <div class="mn-card-info">
        <div class="mn-card-title">${isFree ? "🎁" : "🔓"} Poço ${nextSt.id}: ${nextSt.name}</div>
        <div class="mn-card-sub">Profundidade ${nextSt.depthM}m · Reserva ${formatKg(nextSt.reserveKg)} · ${formatMoney(nextSt.unitValue)}/kg</div>
      </div>
      <button type="button" class="mn-buy-btn ${isFree ? "free" : "unlock"}" data-unlock-shaft="1" ${canUnlock ? "" : "disabled"}>
        <span>${isFree ? "LIBERAR" : "ESCAVAR"}</span>
        <strong>${isFree ? "GRÁTIS" : formatMoney(nextSt.unlockCost)}</strong>
      </button>
    </div>`;
  }

  html += "</div>";
  return html;
}

function renderElevatorTab() {
  const mine = getMineDef(mineSave.currentMineIdx);
  const elevStats = getElevatorStats(mineSave, mineSim.managers.elevator.active > 0);
  const whStats = getWarehouseStats(mineSave, mineSim.managers.warehouse.active > 0);
  const elevBatch = calcUpgradeBatch(mine.elevBaseCost, 1.24, elevStats.lvl, elevStats.maxLvl, buyMode, mineSave.cash);
  const whBatch = calcUpgradeBatch(mine.whBaseCost, 1.24, whStats.lvl, whStats.maxLvl, buyMode, mineSave.cash);

  const elevBtn = elevBatch.atCap
    ? `<button type="button" class="mn-buy-btn capped" disabled><span>NÍVEL MÁX</span><strong>Nv.${elevStats.maxLvl}</strong></button>`
    : `<button type="button" class="mn-buy-btn" data-buy-elev="1" ${mineSave.cash >= elevBatch.totalCost ? "" : "disabled"}><span>+${elevBatch.count} Nv</span><strong>${formatMoney(elevBatch.totalCost)}</strong></button>`;

  const whBtn = whBatch.atCap
    ? `<button type="button" class="mn-buy-btn capped" disabled><span>NÍVEL MÁX</span><strong>Nv.${whStats.maxLvl}</strong></button>`
    : `<button type="button" class="mn-buy-btn" data-buy-wh="1" ${mineSave.cash >= whBatch.totalCost ? "" : "disabled"}><span>+${whBatch.count} Nv</span><strong>${formatMoney(whBatch.totalCost)}</strong></button>`;

  return `<div class="mn-drawer-head">
    <span>🛗 Logística: Elevador & Refinaria</span>
    <div class="mn-mult-bar">
      ${[1, 5, "max"].map((m) => `<button type="button" class="mn-mult-btn ${buyMode === m ? "active" : ""}" data-mult="${m}">${m === "max" ? "MAX" : `×${m}`}</button>`).join("")}
    </div>
  </div>
  <div class="mn-bottleneck-bar">${computeBottleneck(mineSave, mineSim).text}</div>
  <div class="mn-card-list">
    <div class="mn-card">
      <div class="mn-card-info" data-jump-surface="1">
        <div class="mn-card-title">🛗 Elevador Central <span class="mn-lvl">Nv.${elevStats.lvl}/${elevStats.maxLvl}</span></div>
        <div class="mn-card-sub">Carga: ${formatKg(elevStats.capacityKg)} · Veloc.: ${elevStats.speed.toFixed(1)} m/s</div>
      </div>
      ${elevBtn}
    </div>
    <div class="mn-card">
      <div class="mn-card-info" data-jump-surface="1">
        <div class="mn-card-title">🏭 Refinaria & Vagonetes <span class="mn-lvl">Nv.${whStats.lvl}/${whStats.maxLvl}</span></div>
        <div class="mn-card-sub">${whStats.cartCount} vagonete(s) · ${formatKg(whStats.cartCapKg)}/viagem · ×${whStats.saleMult.toFixed(2)} venda</div>
      </div>
      ${whBtn}
    </div>
  </div>`;
}

function renderPartsTab() {
  const mine = getMineDef(mineSave.currentMineIdx);
  const capTier = mine.caps.partTier;
  let html = `<div class="mn-drawer-head"><span>🔧 Oficina de Peças (Máx Tier ${capTier} na Mina ${mine.id})</span></div><div class="mn-card-list">`;

  for (const def of PARTS_DEFS) {
    const maxHere = Math.min(def.maxTier, capTier);
    const tier = mineSave.parts[def.key] || 0;
    const isMax = tier >= maxHere;
    const cost = getPartCost(def, tier, mineSave.currentMineIdx);
    const tierLabel = tier === 0 ? "Padrão" : PART_TIERS[Math.min(4, tier - 1)];
    const pips = Array.from({ length: maxHere }, (_, idx) => `<span class="mn-pip ${idx < tier ? "on" : ""}"></span>`).join("");

    html += `<div class="mn-card">
      <div class="mn-card-info">
        <div class="mn-card-title">${def.icon} ${def.name} <span class="mn-lvl">${tierLabel} (${tier}/${maxHere})</span></div>
        <div class="mn-card-sub">${def.formatBonus(tier)} <span class="mn-pips">${pips}</span></div>
      </div>
      <button type="button" class="mn-buy-btn ${isMax ? "capped" : "part"}" data-buy-part="${def.key}" ${(isMax || mineSave.cash < cost) ? "disabled" : ""}>
        <span>${isMax ? "MÁX MINA" : "EVOLUIR"}</span>
        <strong>${isMax ? "TOP" : formatMoney(cost)}</strong>
      </button>
    </div>`;
  }
  html += "</div>";
  return html;
}

function renderManagersTab() {
  const mine = getMineDef(mineSave.currentMineIdx);
  const mission = getMineMissionStatus();
  const multNow = prestigeMultiplier(mineSave.crystals).toFixed(2);
  let html = `<div class="mn-drawer-head"><span>👷 Gerentes & Missão</span></div><div class="mn-card-list">`;

  for (const def of MANAGER_DEFS) {
    const hired = mineSave.managers[def.key];
    const hireCost = getManagerHireCost(def, mineSave.currentMineIdx);
    const t = mineSim.managers[def.key];
    let btnTop = "CONTRATAR";
    let btnSub = formatMoney(hireCost);
    let disabled = mineSave.cash < hireCost;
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
      <div class="mn-card-title">🗺 ${mine.isAbyssal ? mine.name : `Mina ${mine.id}/${CAMPAIGN_MINE_COUNT} · ${mine.name}`}</div>
      <div class="mn-card-sub">Progresso ${Math.floor(mission.progressPct)}% · Contratos ${mineSave.contractsDone}/2 · +${mine.rewardCrystals} 💎 · Bônus ×${multNow}</div>
    </div>
    <button type="button" class="mn-buy-btn prestige" data-open-map="1">
      <span>${mission.isComplete ? "AVANÇAR" : "MAPA"}</span>
      <strong>${mission.isComplete ? (mission.nextMineDef.isAbyssal ? `Abismo ${mission.nextMineDef.abyssDepth}` : `Mina ${mission.nextMineDef.id}`) : `${mineSave.completedMines.length}/${CAMPAIGN_MINE_COUNT}`}</strong>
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

export function showOfflineEarningsModal(summary) {
  const modal = document.getElementById("mineOfflineModal");
  const amt = document.getElementById("mnOfflineAmount");
  const kgEl = document.getElementById("mnOfflineKg");
  if (!modal || !amt || !summary || summary.cash <= 0) return;
  pendingOfflineSummary = summary;
  amt.textContent = formatMoney(summary.cash);
  if (kgEl) {
    const clearStr = summary.clearedCount > 0 ? ` · ${summary.clearedCount} veio(s) esgotado(s)` : "";
    kgEl.textContent = `${formatKg(summary.kg)} escavados${clearStr}`;
  }
  modal.classList.remove("hidden");
}

export function showMineCompleteModal() {
  const modal = document.getElementById("mineCompleteModal");
  if (!modal) return;
  const mission = getMineMissionStatus();
  const mine = mission.mine;
  const stars = mineSim.lastClearStars || mineSave.mineStars[mineSave.currentMineIdx] || 1;
  const nextDef = mission.nextMineDef;

  const titleEl = document.getElementById("mnCompleteTitle");
  const starsEl = document.getElementById("mnCompleteStars");
  const subEl = document.getElementById("mnCompleteSub");
  const oreEl = document.getElementById("mnCompleteOre");
  const cashEl = document.getElementById("mnCompleteCash");
  const cryEl = document.getElementById("mnCompleteCrystals");
  const timeEl = document.getElementById("mnCompleteTime");
  const nextBtn = document.getElementById("btnMineCompleteNext");

  if (titleEl) {
    titleEl.textContent = mine.isAbyssal ? `${mine.name.toUpperCase()} CONCLUÍDO!` : `MINA ${mine.id} CONCLUÍDA!`;
  }
  if (starsEl) {
    starsEl.textContent = starsString(stars);
  }
  if (subEl) {
    const nextName = nextDef.isAbyssal ? nextDef.name : `Mina ${nextDef.id} (${nextDef.name})`;
    const starHint = stars < 3 ? " Cumpra 2 contratos sem ajuda grátis para ★★★!" : " Desempenho perfeito ★★★!";
    subEl.textContent = `${mine.name} esgotada! ${nextName} desbloqueada.${starHint}`;
  }
  if (oreEl) oreEl.textContent = formatKg(mission.totalReserveKg);
  if (cashEl) cashEl.textContent = formatMoney(mineSave.mineEarnedCash);
  if (cryEl) cryEl.textContent = `+${mine.rewardCrystals} 💎`;
  if (timeEl) timeEl.textContent = formatDuration(mineSave.mineElapsedSec);

  if (nextBtn) {
    nextBtn.classList.remove("hidden");
    nextBtn.textContent = nextDef.isAbyssal
      ? `AVANÇAR PARA ${nextDef.name.toUpperCase()} ▶`
      : `AVANÇAR PARA MINA ${nextDef.id} ▶`;
  }
  modal.classList.remove("hidden");
}

export function openMineLabModal() {
  const modal = document.getElementById("mineLabModal");
  const walletEl = document.getElementById("mnLabWallet");
  const listEl = document.getElementById("mnLabList");
  if (!modal || !walletEl || !listEl) return;

  const multNow = prestigeMultiplier(mineSave.crystals).toFixed(2);
  walletEl.innerHTML = `
    <span>💎 ${mineSave.crystals} Cristais</span>
    <span>✦ ${mineSave.crystalFragments || 0}/5 Fragmentos</span>
    <span>Bônus Passivo ×${multNow}</span>
  `;

  listEl.innerHTML = LAB_DEFS.map((def) => {
    const lvl = mineSave.lab?.[def.key] || 0;
    const isMax = lvl >= def.maxLvl;
    const cost = getLabCost(def, lvl);
    const canBuy = !isMax && mineSave.crystals >= cost;
    const pips = Array.from({ length: def.maxLvl }, (_, i) => `<span class="mn-pip ${i < lvl ? "on" : ""}"></span>`).join("");

    return `<div class="mn-map-card">
      <div class="mn-card-info">
        <div class="mn-card-title">${def.icon} ${def.name} <span class="mn-lvl">Nv.${lvl}/${def.maxLvl}</span></div>
        <div class="mn-card-sub">${def.formatDesc(lvl)} <span class="mn-pips">${pips}</span></div>
      </div>
      <button type="button" class="mn-buy-btn ${isMax ? "capped" : "prestige"}" data-buy-lab="${def.key}" ${(isMax || !canBuy) ? "disabled" : ""}>
        <span>${isMax ? "MÁXIMO" : "PESQUISAR"}</span>
        <strong>${isMax ? "TOP" : `${cost} 💎`}</strong>
      </button>
    </div>`;
  }).join("");

  modal.classList.remove("hidden");
}

export function openMineMapModal() {
  const modal = document.getElementById("mineMapModal");
  const checkEl = document.getElementById("mnMapChecklist");
  const listEl = document.getElementById("mnMapList");
  if (!modal || !checkEl || !listEl) return;

  const mission = getMineMissionStatus();
  const mine = mission.mine;
  const multNow = prestigeMultiplier(mineSave.crystals).toFixed(2);

  checkEl.innerHTML = `
    <div class="mn-check-row ${mission.unlockedCount === mission.totalShafts ? "done" : ""}">
      <span>${mission.unlockedCount === mission.totalShafts ? "✅" : "⛏"} Poços abertos</span>
      <strong>${mission.unlockedCount}/${mission.totalShafts}</strong>
    </div>
    <div class="mn-check-row ${mission.depletedCount === mission.totalShafts ? "done" : ""}">
      <span>${mission.depletedCount === mission.totalShafts ? "✅" : "🪨"} Veios esgotados</span>
      <strong>${mission.depletedCount}/${mission.totalShafts}</strong>
    </div>
    <div class="mn-check-row ${mission.isComplete ? "done" : ""}">
      <span>${mission.isComplete ? "✅" : "🏭"} Minério refinado</span>
      <strong>${formatKg(mission.deliveredKg)} / ${formatKg(mission.totalReserveKg)}</strong>
    </div>
    <div class="mn-check-row ${mineSave.contractsDone >= 2 ? "done" : ""}">
      <span>${mineSave.contractsDone >= 2 ? "✅" : "📋"} Contratos concluídos (meta ★★)</span>
      <strong>${mineSave.contractsDone}/2</strong>
    </div>
    <div class="mn-check-row">
      <span>💎 Recompensa / Bônus atual</span>
      <strong>+${mine.rewardCrystals} 💎 (×${multNow})</strong>
    </div>
  `;

  const maxIdxToShow = Math.max(MINES.length - 1, mineSave.unlockedMineIdx);
  const indices = [];
  for (let i = 0; i <= maxIdxToShow; i++) indices.push(i);

  listEl.innerHTML = indices.map((idx) => {
    const m = getMineDef(idx);
    const isCurrent = idx === mineSave.currentMineIdx;
    const isDone = mineSave.completedMines.includes(idx);
    const isUnlocked = idx <= mineSave.unlockedMineIdx;
    const stars = mineSave.mineStars?.[idx] || 0;
    const totalRes = getMineTotalReserveKg(idx);
    const dMin = m.shafts[0].depthM;
    const dMax = m.shafts[m.shafts.length - 1].depthM;

    let statusBadge = "";
    if (isCurrent) statusBadge = '<span class="mn-done-badge" style="border-color:#fbbf24;color:#fef08a;background:rgba(245,158,11,0.2);">ATIVA</span>';
    else if (isDone) statusBadge = '<span class="mn-done-badge">✓ CONCLUÍDA</span>';

    let btnLabel = "VIAJAR";
    let btnCls = "mn-buy-btn";
    let disabled = !isUnlocked;
    if (!isUnlocked) {
      btnLabel = "BLOQ.";
    } else if (isCurrent && !mission.isComplete) {
      btnLabel = "ATUAL";
      disabled = true;
      btnCls = "mn-buy-btn capped";
    } else if (isDone) {
      btnLabel = "REJOGAR";
      btnCls = "mn-buy-btn prestige";
    }

    const title = m.isAbyssal ? `${m.name}` : `Mina ${m.id}: ${m.name}`;
    return `<div class="mn-map-card ${isCurrent ? "active" : ""} ${isDone ? "completed" : ""} ${isUnlocked ? "" : "locked"}">
      <div class="mn-card-info">
        <div class="mn-card-title">${title} ${statusBadge} <span class="mn-stars-inline">${starsString(stars)}</span></div>
        <div class="mn-card-sub">${m.shafts.length} poços · ${dMin}m–${dMax}m · Reserva ${formatKg(totalRes)} · +${m.rewardCrystals} 💎 · Máx Nv.${m.caps.shaftLvl}</div>
      </div>
      <button type="button" class="${btnCls}" data-select-mine="${idx}" ${disabled ? "disabled" : ""}>
        <span>${isUnlocked ? "EXPEDIÇÃO" : "🔒"}</span>
        <strong>${btnLabel}</strong>
      </button>
    </div>`;
  }).join("");

  modal.classList.remove("hidden");
}

function handleMineSwitched() {
  lastUiDigest = "";
  if (onPrestigeResetViewHook) onPrestigeResetViewHook();
  if (onMineChangedHook) onMineChangedHook();
  jumpMineCameraTo(1.2);
  updateMineTopBar();
}

export function initMineUi({ onOpenHub, onPrestigeResetView, onMineChanged }) {
  openHubHook = onOpenHub;
  onPrestigeResetViewHook = onPrestigeResetView;
  onMineChangedHook = onMineChanged;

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

  document.getElementById("btnMineLab")?.addEventListener("click", () => {
    audio.init();
    openMineLabModal();
  });

  document.getElementById("btnCloseMineLab")?.addEventListener("click", () => {
    document.getElementById("mineLabModal")?.classList.add("hidden");
  });

  document.getElementById("mnLabList")?.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-buy-lab]");
    if (!btn || btn.disabled) return;
    audio.init();
    if (buyLabTech(btn.dataset.buyLab)) {
      openMineLabModal();
      updateMineTopBar();
    }
  });

  document.getElementById("btnMineMap")?.addEventListener("click", () => {
    audio.init();
    openMineMapModal();
  });

  document.getElementById("btnCloseMineMap")?.addEventListener("click", () => {
    document.getElementById("mineMapModal")?.classList.add("hidden");
  });

  document.getElementById("btnMineAdvanceQuick")?.addEventListener("click", () => {
    audio.init();
    const mission = getMineMissionStatus();
    if (mission.isComplete) {
      if (advanceToNextMine()) handleMineSwitched();
    } else {
      openMineMapModal();
    }
  });

  document.getElementById("btnMineCompleteNext")?.addEventListener("click", () => {
    audio.init();
    document.getElementById("mineCompleteModal")?.classList.add("hidden");
    if (advanceToNextMine()) handleMineSwitched();
  });

  document.getElementById("btnMineCompleteReplay")?.addEventListener("click", () => {
    audio.init();
    document.getElementById("mineCompleteModal")?.classList.add("hidden");
    switchToMine(mineSave.currentMineIdx);
    handleMineSwitched();
  });

  document.getElementById("btnMineCompleteStay")?.addEventListener("click", () => {
    document.getElementById("mineCompleteModal")?.classList.add("hidden");
  });

  document.getElementById("mnMapList")?.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-select-mine]");
    if (!btn || btn.disabled) return;
    audio.init();
    const idx = Number(btn.dataset.selectMine);
    document.getElementById("mineMapModal")?.classList.add("hidden");
    switchToMine(idx);
    handleMineSwitched();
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
    const seismicBtn = e.target.closest("[data-seismic-quick]");
    if (seismicBtn) {
      audio.init();
      if (triggerSeismicBlast(-1)) updateMineTopBar();
      return;
    }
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
    const blastBtn = e.target.closest("[data-blast-shaft]");
    if (blastBtn) {
      if (triggerSeismicBlast(Number(blastBtn.dataset.blastShaft))) updateMineTopBar();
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
    if (e.target.closest("[data-open-map]")) {
      const mission = getMineMissionStatus();
      if (mission.isComplete) {
        if (advanceToNextMine()) handleMineSwitched();
      } else {
        openMineMapModal();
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
    if (pendingOfflineSummary && applyOfflineEarnings(pendingOfflineSummary)) {
      syncSimWithSave(true);
      audio.playCash();
    }
    pendingOfflineSummary = null;
    modal?.classList.add("hidden");
    updateMineTopBar();
  });
}
