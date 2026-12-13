export function initPwa() {
  const installBtn = document.getElementById("btnInstallPwa");
  const toastEl = document.getElementById("pwaUpdateToast");
  const reloadBtn = document.getElementById("btnPwaReload");

  let deferredPrompt = null;
  let reloading = false;
  let waitingWorker = null;

  const isStandalone = () =>
    window.matchMedia?.("(display-mode: standalone)").matches ||
    window.navigator.standalone === true;

  function showUpdateToast(worker) {
    if (!worker || !toastEl) return;
    waitingWorker = worker;
    toastEl.classList.remove("hidden");
  }

  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    if (isStandalone()) return;
    deferredPrompt = e;
    installBtn?.classList.remove("hidden");
  });

  installBtn?.addEventListener("click", async () => {
    if (!deferredPrompt) return;
    installBtn.disabled = true;
    try {
      await deferredPrompt.prompt();
      const choice = await deferredPrompt.userChoice;
      if (choice?.outcome === "accepted") {
        installBtn.classList.add("hidden");
      }
    } catch {
      // Ignore install prompt cancellation errors
    } finally {
      deferredPrompt = null;
      installBtn.disabled = false;
    }
  });

  window.addEventListener("appinstalled", () => {
    deferredPrompt = null;
    installBtn?.classList.add("hidden");
  });

  reloadBtn?.addEventListener("click", () => {
    if (waitingWorker) {
      waitingWorker.postMessage("SKIP_WAITING");
    } else {
      window.location.reload();
    }
  });

  if (!("serviceWorker" in navigator)) return;

  navigator.serviceWorker.addEventListener("controllerchange", () => {
    if (reloading) return;
    reloading = true;
    window.location.reload();
  });

  window.addEventListener("load", async () => {
    try {
      const reg = await navigator.serviceWorker.register("./sw.js", { scope: "./" });

      if (reg.waiting && navigator.serviceWorker.controller) {
        showUpdateToast(reg.waiting);
      }

      reg.addEventListener("updatefound", () => {
        const newWorker = reg.installing;
        if (!newWorker) return;
        newWorker.addEventListener("statechange", () => {
          if (newWorker.state === "installed" && navigator.serviceWorker.controller) {
            showUpdateToast(newWorker);
          }
        });
      });
    } catch (err) {
      console.warn("Falha ao registrar Service Worker:", err);
    }
  });
}
