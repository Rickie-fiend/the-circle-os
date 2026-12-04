// v6 keeps v5's network-first code updates and primes static files that loaded
// before the first worker was installed, so the next open can work offline.
const CACHE = "circle-os-v8";
const SHELL_DOCUMENTS = [
  "/os",
  "/os/home",
  "/os/today",
  "/os/mirror",
  "/os/connect",
];
const SHELL_ASSETS = [
  "/circle-os.webmanifest?v=4",
  "/brand/circle-os-icon-180.png?v=4",
  "/brand/circle-os-icon-192.png?v=4",
  "/brand/circle-os-icon-512.png?v=4",
];
const IMPRINT_ART = /^\/os\/home\/imprint-art\/(?:bone|coordinates)-strands-(?:390|1170)$/;

async function refreshShell(cache) {
  const documents = await Promise.all(SHELL_DOCUMENTS.map(async (path) => {
    const response = await fetch(path, { cache: "reload" });
    if (!response.ok || response.redirected) throw new Error("App document unavailable.");
    return { path, response, html: await response.clone().text() };
  }));
  // An app reached by client navigation can have an older cached HTML document.
  // Store the refreshed document only after its versioned entry files are available.
  const assets = new Set(documents.flatMap(({ html }) =>
    Array.from(html.matchAll(/(?:src|href)="(\/_next\/static\/[^"<>]+\.(?:js|css))"/g), match => match[1]),
  ));
  const missingAssets = (await Promise.all([...assets].map(async (path) =>
    await cache.match(path) ? null : path,
  ))).filter(Boolean);
  await cache.addAll(missingAssets);
  await Promise.all(documents.map(({ path, response }) => cache.put(path, response)));
}

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE).then(async (cache) => {
    await cache.addAll(SHELL_ASSETS);
    await refreshShell(cache);
  }));
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(keys.filter((key) => key !== CACHE).map((key) => caches.delete(key))),
      ).then(() => self.clients.claim()),
  );
});

// Refresh known shell documents and static resources. Account data stays in its own store.
self.addEventListener("message", (event) => {
  if (event.data?.type !== "CACHE_LOADED_ASSETS" || !Array.isArray(event.data.urls)) return;
  const urls = [...new Set(event.data.urls)].filter((value) => {
    try {
      const url = new URL(value);
      return url.origin === self.location.origin &&
        (IMPRINT_ART.test(url.pathname) || ["/_next/static/", "/assets/", "/fonts/", "/brand/"].some((prefix) => url.pathname.startsWith(prefix)));
    } catch { return false; }
  });
  event.waitUntil(self.clients.claim().then(() => caches.open(CACHE)).then((cache) => Promise.allSettled([refreshShell(cache), ...urls.map(async (url) => {
    const response = await fetch(url, { cache: "reload" });
    if (!response.ok) throw new Error("Static asset unavailable.");
    await cache.put(url, response);
  })])).then((results) => {
    event.ports[0]?.postMessage({ ready: results.every((result) => result.status === "fulfilled") });
  }));
});

self.addEventListener("fetch", (event) => {
  const url = new URL(event.request.url);
  if (
    event.request.method !== "GET" ||
    url.origin !== self.location.origin
  ) {
    return;
  }

  if (
    event.request.mode === "navigate" &&
    url.pathname.startsWith("/os")
  ) {
    event.respondWith(
      fetch(event.request, { cache: "no-store" })
        .then((response) => {
          const copy = response.clone();
          void caches.open(CACHE).then((cache) => cache.put(event.request, copy));
          return response;
        })
        .catch(() =>
          caches
            .match(event.request)
            .then((response) => response || caches.match("/os")),
        ),
    );
    return;
  }

  const isImprintArt = IMPRINT_ART.test(url.pathname);
  if (!isImprintArt && !["script", "style", "font", "image"].includes(event.request.destination)) {
    return;
  }

  // Code goes to the network first; a font or an image may come from the cache.
  //
  // A stylesheet or a script decides what the app *is*, and serving a stale one
  // means shipping a fix that never arrives. A font or an image only decides
  // how it looks while it loads, and those are worth having instantly offline.
  // The cache still answers for code when the network cannot.
  const isCode = ["script", "style"].includes(event.request.destination);

  if (isCode) {
    event.respondWith(
      fetch(event.request)
        .then((response) => {
          if (response.ok) {
            const copy = response.clone();
            void caches.open(CACHE).then((cache) => cache.put(event.request, copy));
          }
          return response;
        })
        .catch(() => caches.match(event.request)),
    );
    return;
  }

  event.respondWith(
    caches.match(event.request).then(
      (cached) =>
        cached ||
        fetch(event.request).then(async (response) => {
          if (response.ok) {
            const copy = response.clone();
            await caches.open(CACHE).then((cache) => cache.put(event.request, copy)).catch(() => {});
          }
          return response;
        }),
    ),
  );
});
