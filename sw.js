// ============================================================
// SERVICE WORKER — giúp web chạy như một app trên điện thoại
// - Mở nhanh hơn và vẫn mở được khi mất mạng (dùng bản đã lưu).
// - File của web: luôn lấy bản MỚI NHẤT khi có mạng (network-first),
//   nên mỗi lần đẩy code lên GitHub, người dùng thấy bản mới ngay.
// - Thư viện/phông chữ trên CDN: dùng bản đã lưu, đồng thời cập nhật ngầm.
// - Không đụng tới đăng nhập, Firestore, dịch máy, nhận dạng chữ viết tay (luôn cần mạng).
// Khi đổi danh sách file bên dưới, tăng số VERSION để xoá bộ nhớ cũ.
// ============================================================
const VERSION = "v4";
const APP_CACHE = "hnht-app-" + VERSION;
const CDN_CACHE = "hnht-cdn-" + VERSION;

const APP_FILES = [
  "/", "/index.html", "/manifest.webmanifest", "/css/style.css",
  "/js/app.js", "/js/pwa.js", "/js/firebase-config.js",
  "/js/data-hsk1.js", "/js/data-hsk2.js", "/js/data-hsk30.js", "/js/data-hsk34-30.js", "/js/data-hsk56-30.js",
  "/js/data-nguphap34.js", "/js/data-nguphap56.js", "/js/data-nguphap-them.js",
  "/js/data-luyendich.js", "/js/data-luyendich-them.js", "/js/data-luyendich-hsk123.js", "/js/data-luyendoc.js", "/js/data-luyendoc-them.js",
  "/js/data-khaushi.js", "/js/data-shadowing.js", "/js/data-podcast.js", "/js/data-thithu.js", "/js/data-thithu-them.js",
  "/js/data-chatbot.js", "/js/data-bothu.js",
  "/icons/icon-192.png", "/icons/icon-512.png", "/icons/favicon-32.png", "/icons/apple-touch-icon.png"
];

// Các máy chủ CDN được phép lưu lại (phông chữ, Firebase SDK, pinyin-pro, Hanzi Writer, dữ liệu nét chữ…)
const CDN_OK = (u) =>
  u.hostname === "fonts.googleapis.com" || u.hostname === "fonts.gstatic.com" || u.hostname === "cdn.jsdelivr.net" ||
  (u.hostname === "www.gstatic.com" && u.pathname.startsWith("/firebasejs/"));

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(APP_CACHE).then((c) =>
    // Lưu từng file một: thiếu 1 file cũng không làm hỏng cả lần cài
    Promise.all(APP_FILES.map((f) => c.add(new Request(f, { cache: "reload" })).catch(() => {})))
  ));
  self.skipWaiting();
});

self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys()
    .then((keys) => Promise.all(keys.filter((k) => k.startsWith("hnht-") && k !== APP_CACHE && k !== CDN_CACHE).map((k) => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const u = new URL(req.url);

  if (u.origin === self.location.origin) {
    if (u.pathname.startsWith("/__/")) return;             // trang đăng nhập của Firebase: để trình duyệt tự xử lý
    e.respondWith(networkFirst(req));
    return;
  }
  if (CDN_OK(u)) e.respondWith(staleWhileRevalidate(req));
  // Mọi thứ khác (Firestore, Google đăng nhập, dịch máy, nhận dạng chữ…) đi thẳng ra mạng
});

async function networkFirst(req) {
  const cache = await caches.open(APP_CACHE);
  try {
    const res = await fetch(req);
    if (res.ok) cache.put(stripQuery(req), res.clone());
    return res;
  } catch (err) {
    const hit = await cache.match(stripQuery(req), { ignoreSearch: true });
    if (hit) return hit;
    if (req.mode === "navigate") {                        // mở app khi mất mạng → trả trang chính đã lưu
      const home = (await cache.match("/index.html")) || (await cache.match("/"));
      if (home) return home;
    }
    throw err;
  }
}

async function staleWhileRevalidate(req) {
  const cache = await caches.open(CDN_CACHE);
  const hit = await cache.match(req);
  const net = fetch(req).then((res) => {
    if (res.ok || res.type === "opaque") cache.put(req, res.clone());
    return res;
  }).catch(() => hit);
  return hit || net;
}

// Trang chính có thể mở bằng "/" hoặc "/?..." — lưu chung một bản
function stripQuery(req) {
  const u = new URL(req.url);
  if (req.mode === "navigate") return new Request(u.origin + u.pathname);
  return req;
}
