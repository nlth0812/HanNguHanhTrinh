// ============================================================
// PWA: đăng ký service worker + gợi ý "Cài app" lên màn hình chính
// - Android / máy tính (Chrome, Edge): hiện thanh "Cài app", bấm là cài.
// - iPhone / iPad (Safari): hiện hướng dẫn Chia sẻ → Thêm vào MH chính.
// - Đã cài (đang mở dạng app) thì không hiện gì.
// ============================================================
(function () {
  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("/sw.js").catch(() => { /* trình duyệt chặn: web vẫn chạy bình thường */ });
    });
  }

  const KEY = "hnht-install-hide";                 // thời điểm người dùng bấm "Để sau"
  const isApp = matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;
  const snoozed = () => { try { return Date.now() - Number(localStorage.getItem(KEY) || 0) < 14 * 864e5; } catch (e) { return false; } };
  const ua = navigator.userAgent;
  const isIOS = /iPhone|iPad|iPod/.test(ua) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  const isSafari = isIOS && /Safari/.test(ua) && !/CriOS|FxiOS|EdgiOS/.test(ua);
  let deferred = null;

  function bar(html) {
    if (isApp || snoozed() || document.getElementById("installbar")) return null;
    const el = document.createElement("div");
    el.id = "installbar"; el.className = "installbar"; el.setAttribute("role", "dialog"); el.setAttribute("aria-label", "Cài ứng dụng");
    el.innerHTML = `<img src="/icons/icon-192.png" alt="" width="40" height="40"><div class="ib-text">${html}</div>
      <div class="ib-btns"><button class="btn ghost sm" data-ib="later">Để sau</button></div>`;
    document.body.append(el);
    el.addEventListener("click", (e) => {
      const b = e.target.closest("[data-ib]"); if (!b) return;
      if (b.dataset.ib === "later") { try { localStorage.setItem(KEY, String(Date.now())); } catch (er) {} el.remove(); }
      if (b.dataset.ib === "install" && deferred) {
        deferred.prompt();
        deferred.userChoice.finally(() => { deferred = null; el.remove(); });
      }
    });
    return el;
  }

  // Android / máy tính: trình duyệt báo "có thể cài" → hiện nút
  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    deferred = e;
    const el = bar(`<b>Cài Hán Ngữ Hành Trình</b><span>Mở nhanh từ màn hình chính, toàn màn hình như app.</span>`);
    if (el) el.querySelector(".ib-btns").insertAdjacentHTML("afterbegin", `<button class="btn primary sm" data-ib="install">Cài app</button>`);
  });
  window.addEventListener("appinstalled", () => { const el = document.getElementById("installbar"); if (el) el.remove(); });

  // iPhone/iPad: Safari không có nút cài tự động → hướng dẫn (đợi người dùng dùng web một lúc rồi mới hiện)
  if (isSafari && !isApp) setTimeout(() => {
    bar(`<b>Cài app lên iPhone</b><span>Bấm nút <b>Chia sẻ</b> <svg viewBox="0 0 24 24" width="16" height="16" style="vertical-align:-3px;fill:none;stroke:currentColor;stroke-width:2"><path d="M12 3v12M8 7l4-4 4 4M5 12v8h14v-8"/></svg> ở thanh Safari, chọn <b>“Thêm vào MH chính”</b>.</span>`);
  }, 20000);
})();
