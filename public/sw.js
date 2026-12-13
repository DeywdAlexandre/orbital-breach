const CACHE_VERSION = "__SW_CACHE_VERSION__";
const CACHE_NAME = `portal-arcade-3d-${CACHE_VERSION}`;

const PRECACHE_PATHS = [
  "./",
  "./index.html",
  "./manifest.webmanifest",
  "./icons/icon-192.png",
  "./icons/icon-512.png",
  "./icons/apple-touch-icon-180.png"
];

function resolveScopedUrls() {
  const base = self.registration?.scope || self.location.href;
  return PRECACHE_PATHS.map((rel) => new URL(rel, base).toString());
}

function isViteDevPath(pathname) {
  return (
    pathname.includes("/@vite") ||
    pathname.includes("/@fs") ||
    pathname.includes("/node_modules/") ||
    pathname.startsWith("/src/") ||
    pathname.includes("/src/")
  );
}

function isStaticAsset(pathname) {
  return /\.(?:js|mjs|css|glb|gltf|webp|png|jpg|jpeg|svg|webmanifest|woff2?|json)$/i.test(pathname);
}

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) => cache.addAll(resolveScopedUrls()))
      .catch(() => undefined)
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys.map((key) => {
            if (key.startsWith("portal-arcade-3d-") && key !== CACHE_NAME) {
              return caches.delete(key);
            }
            return Promise.resolve(false);
          })
        )
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  if (isViteDevPath(url.pathname)) return;

  const accept = request.headers.get("accept") || "";
  const isNav = request.mode === "navigate" || accept.includes("text/html");

  if (isNav) {
    event.respondWith(
      fetch(request)
        .then((res) => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, copy)).catch(() => {});
          }
          return res;
        })
        .catch(async () => {
          const cached = await caches.match(request);
          if (cached) return cached;
          const fallbackUrl = new URL("./index.html", self.registration?.scope || self.location.href).toString();
          return (await caches.match(fallbackUrl)) || Response.error();
        })
    );
    return;
  }

  if (isStaticAsset(url.pathname)) {
    event.respondWith(
      caches.match(request).then((cached) => {
        if (cached) return cached;
        return fetch(request).then((res) => {
          if (res && res.ok && res.type === "basic") {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, copy)).catch(() => {});
          }
          return res;
        });
      })
    );
  }
});

self.addEventListener("message", (event) => {
  if (event.data === "SKIP_WAITING") {
    self.skipWaiting();
  }
});
