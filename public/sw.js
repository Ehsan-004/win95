const CACHE_NAME = "win95-os-cache-v1";
const OFFLINE_URL = "/offline.html";
const ICON_URL = "/icons/win95.svg";

// منابع کلیدی برای کارکرد آفلاین
const PRECACHE_ASSETS = [
  "/",
  OFFLINE_URL,
  ICON_URL,
  "/manifest.webmanifest",
];

// نصب سرویس ورکر
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(async (cache) => {
      await Promise.allSettled(
        PRECACHE_ASSETS.map((url) => cache.add(url))
      );
    })
  );
  self.skipWaiting();
});

// فعال‌سازی و پاکسازی کش‌های قدیمی
self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(
        keys
          .filter((k) => k.startsWith("win95-os-") && k !== CACHE_NAME)
          .map((k) => caches.delete(k))
      );
      await self.clients.claim();
    })()
  );
});

// مدیریت درخواست‌ها (Cache First برای فایل‌های استاتیک و Network First برای صفحات)
self.addEventListener("fetch", (event) => {
  const url = new URL(event.request.url);

  // آیکون‌ها و فایل‌های لوکال
  if (url.origin === self.location.origin && url.pathname.startsWith("/icons/")) {
    event.respondWith(
      caches.match(event.request).then((res) => res || fetch(event.request))
    );
    return;
  }

  // درخواست‌های پیمایش صفحه (Navigation)
  if (event.request.mode === "navigate") {
    event.respondWith(
      (async () => {
        try {
          const networkResponse = await fetch(event.request);
          // ذخیره صفحه در کش برای مراجعات بعدی
          const cache = await caches.open(CACHE_NAME);
          cache.put(event.request, networkResponse.clone());
          return networkResponse;
        } catch {
          const cache = await caches.open(CACHE_NAME);
          // در صورت قطعی اینترنت، ابتدا صفحه اصلی کش‌شده و در غیر این صورت صفحه آفلاین باز شود
          const cachedPage = await cache.match(event.request);
          if (cachedPage) return cachedPage;

          const offlinePage = await cache.match(OFFLINE_URL);
          return offlinePage || new Response("شما آفلاین هستید.", { status: 503 });
        }
      })()
    );
  }
});