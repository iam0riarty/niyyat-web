// عامل الخدمة: يستقبل التنبيه من الخادم ويعرضه، ويفتح صفحة العمل عند لمسه. لا يخزّن شيئًا.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (e) => e.waitUntil(self.clients.claim()));

self.addEventListener("push", (e) => {
  let d = {};
  try { d = e.data.json(); } catch {}
  const scope = self.registration.scope;
  e.waitUntil(self.registration.showNotification(d.title || "تجار النيات", {
    body: d.body || "", icon: scope + "icon-192.png", badge: scope + "badge.png", dir: "rtl", lang: "ar",
    tag: "act-" + (d.act || 0), data: { url: d.act ? scope + "act?id=" + d.act : scope },
  }));
});

self.addEventListener("notificationclick", (e) => {
  e.notification.close();
  const url = (e.notification.data && e.notification.data.url) || self.registration.scope;
  e.waitUntil(self.clients.matchAll({ type: "window", includeUncontrolled: true }).then((list) => {
    for (const c of list) if ("focus" in c) { if (c.navigate) c.navigate(url); return c.focus(); }
    return self.clients.openWindow(url);
  }));
});
