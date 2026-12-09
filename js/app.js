// ============================================================
// HÁN NGỮ HÀNH TRÌNH (bản web Firebase) — logic chính của ứng dụng
// Đọc từ trên xuống: 0 Firebase · 1 Lưu trữ · 2 Tiện ích · 3 Chuyển trang
// 4 Trang chủ · 5 Từ vựng · 6 Ngữ pháp · 7 Luyện tập · 8 Tiến độ
// 10 Tài khoản & đồng bộ · 11 Quản trị · 9 Khởi động
// File này là "module" (type="module" trong index.html) nên dùng được import.
// ============================================================

// ---------- 0. NẠP FIREBASE (thư viện của Google, tải từ mạng) ----------
import { initializeApp } from "https://www.gstatic.com/firebasejs/12.11.0/firebase-app.js";
import {
  getAuth, onAuthStateChanged, createUserWithEmailAndPassword, signInWithEmailAndPassword,
  signInWithPopup, GoogleAuthProvider, sendPasswordResetEmail, signOut, updateProfile
} from "https://www.gstatic.com/firebasejs/12.11.0/firebase-auth.js";
import {
  getFirestore, doc, getDoc, setDoc, updateDoc, onSnapshot, collection, getDocs, serverTimestamp, increment
} from "https://www.gstatic.com/firebasejs/12.11.0/firebase-firestore.js";
import { firebaseConfig } from "./firebase-config.js";

{

// ---------- 1. LƯU TRỮ (localStorage = bộ nhớ của trình duyệt) ----------
const KEY = "hnht-v1";
const DEFAULT = { level: "3.0-2", goal: 15, known: {}, gdone: {}, days: {}, history: [], readDone: {}, ksBest: {}, shBest: {}, exBest: {}, miss: {} };

let localKey = KEY;   // mỗi tài khoản một ngăn riêng trên máy: "hnht-v1:<uid>"
function load() {
  try {
    const saved = JSON.parse(localStorage.getItem(localKey) || "{}");
    return Object.assign(JSON.parse(JSON.stringify(DEFAULT)), saved);
  } catch (e) {
    return JSON.parse(JSON.stringify(DEFAULT));
  }
}
let state = load();
state.level = String(state.level);
// Chuyển dữ liệu cũ: trước đây khoá có dạng "2:帮助", giờ chỉ cần "帮助"
// (thuộc từ ở cấp nào thì các cấp khác cũng tính là đã thuộc)
for (const obj of [state.known, state.gdone])
  for (const k of Object.keys(obj)) if (k.includes(":")) { obj[k.split(":").pop()] = obj[k]; delete obj[k]; }
// Lưu vào máy (localStorage) — dùng khi chưa đăng nhập hoặc mất mạng
function saveLocal() {
  try { localStorage.setItem(localKey, JSON.stringify(state)); } catch (e) { /* trình duyệt chặn lưu: app vẫn chạy */ }
}
// Mỗi lần tiến độ thay đổi: ghi thời điểm, lưu vào máy, rồi đẩy lên mây (xem mục 10)
function save() {
  state.updatedAt = Date.now();
  saveLocal();
  queueCloud();
}

// Sổ "từ hay sai": { [chữ Hán]: { n: số lần sai chưa "trả nợ", t: lần cuối } }
// Sai trong bài kiểm tra từ vựng / bị AI sửa → n tăng; làm đúng hoặc dùng đúng khi ôn với AI → n giảm, về 0 thì xoá.
function missMark(h, wrong) {
  if (!h) return;
  if (!state.miss) state.miss = {};
  const m = state.miss[h];
  if (wrong) state.miss[h] = { n: Math.min(9, (m ? m.n : 0) + 1), t: Date.now() };
  else if (!m) return;
  else if (m.n <= 1) delete state.miss[h];
  else m.n--;
  const ks = Object.keys(state.miss);
  if (ks.length > 200) ks.sort((a, b) => state.miss[a].t - state.miss[b].t).slice(0, ks.length - 200).forEach((k) => delete state.miss[k]);
  save();
}
const missList = () => Object.entries(state.miss || {}).sort((a, b) => b[1].n - a[1].n || b[1].t - a[1].t).map(([h]) => h);

// Ghi lại 1 hoạt động học trong ngày hôm nay
function logActivity(kind, score) {
  const d = today();
  const day = state.days[d] || (state.days[d] = { act: 0, words: 0, ex: 0, tr: 0, sum: 0 });
  day.act++;
  day[kind]++;
  if (score != null) day.sum += score;
  save();
  if (day.act === state.goal) toast("Hoàn thành mục tiêu hôm nay! 加油!");
}

// ---------- 2. TIỆN ÍCH ----------
const $ = (sel) => document.querySelector(sel);
const L = () => HSK[state.level];                        // dữ liệu của cấp độ đang học
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const strip = (s) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/đ/g, "d").toLowerCase();
const shuffle = (a) => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

function dateKey(dt) {
  return dt.getFullYear() + "-" + String(dt.getMonth() + 1).padStart(2, "0") + "-" + String(dt.getDate()).padStart(2, "0");
}
const today = () => dateKey(new Date());
const todayData = () => state.days[today()] || { act: 0, words: 0, ex: 0, tr: 0, sum: 0 };

function streak(s = state) {
  let n = 0;
  const d = new Date();
  if (!(s.days[dateKey(d)]?.act > 0)) d.setDate(d.getDate() - 1); // hôm nay chưa học thì tính từ hôm qua
  while (s.days[dateKey(d)]?.act > 0) { n++; d.setDate(d.getDate() - 1); }
  return n;
}

// ---------- GIỌNG ĐỌC AI (Web Speech API) ----------
// Trình duyệt có sẵn nhiều giọng đọc. Một số là giọng AI thần kinh (neural) đọc rất tự nhiên:
//   • Microsoft Edge: "Microsoft Xiaoxiao Online (Natural)", "Yunxi Online (Natural)"…
//   • Google Chrome: "Google 普通话（中国大陆）"
// Ta chấm điểm từng giọng tiếng Trung, tự chọn giọng tốt nhất, và cho người học tự đổi.
// Cài đặt giọng lưu riêng từng máy (mỗi máy có bộ giọng khác nhau), không đồng bộ lên mây.
const VKEY = "hnht-voice";
let vset = { uri: "", rate: 0.85, auto: false };
try { Object.assign(vset, JSON.parse(localStorage.getItem(VKEY) || "{}")); } catch (e) {}
const saveVoice = () => { try { localStorage.setItem(VKEY, JSON.stringify(vset)); } catch (e) {} };
const hasTTS = "speechSynthesis" in window;

function voiceScore(v) {
  let s = 0;
  if (/zh[-_](CN|Hans)|cmn/i.test(v.lang)) s += 100;            // tiếng phổ thông Trung Quốc đại lục
  else if (/^zh/i.test(v.lang)) s += 40;                         // zh-TW, zh-HK: vẫn đọc được chữ giản thể
  else return -1;
  if (/natural|neural|online/i.test(v.name)) s += 50;            // giọng AI thần kinh của Edge
  if (/google/i.test(v.name)) s += 30;                           // giọng mạng của Chrome
  if (/xiaoxiao|yunxi|xiaoyi|yunjian|xiaohan|xiaomo/i.test(v.name)) s += 5;
  return s;
}
function zhVoices() {
  if (!hasTTS) return [];
  return speechSynthesis.getVoices().map((v) => ({ v, s: voiceScore(v) })).filter((x) => x.s > 0)
    .sort((a, b) => b.s - a.s).map((x) => x.v);
}
const isAIVoice = (v) => /natural|neural|online|google/i.test(v.name);
function currentVoice() {
  const list = zhVoices();
  return list.find((v) => v.voiceURI === vset.uri) || list[0] || null;
}
if (hasTTS) speechSynthesis.addEventListener("voiceschanged", () => {
  if (!$("#page-progress").hidden && $("#voicebox")) $("#voicebox").innerHTML = voiceHTML();
});

let playingBtn = null;
function speak(text, opts = {}) {
  if (!hasTTS) return toast("Trình duyệt này chưa hỗ trợ đọc. Hãy dùng Chrome hoặc Edge.");
  try {
    speechSynthesis.cancel();
    if (playingBtn) playingBtn.classList.remove("playing");
    const u = new SpeechSynthesisUtterance(text);
    const v = currentVoice();
    u.lang = v ? v.lang : "zh-CN";
    if (v) u.voice = v;
    u.rate = opts.slow ? Math.max(0.4, vset.rate - 0.3) : vset.rate;
    const btn = opts.btn || null;
    if (btn) { btn.classList.add("playing"); playingBtn = btn; }
    u.onend = u.onerror = () => { if (btn) btn.classList.remove("playing"); };
    speechSynthesis.speak(u);
    if (!v && !speak.warned) { speak.warned = true; toast("Máy chưa có giọng tiếng Trung — xem mục Giọng đọc AI ở trang Tiến độ."); }
  } catch (e) {}
}

let toastTimer;
function toast(msg) {
  const t = $("#toast");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove("show"), 2200);
}

const SPEAK = `<svg viewBox="0 0 24 24"><path d="M4 9v6h4l5 4V5L8 9zM16 9a4 4 0 0 1 0 6M18.5 6.5a7.5 7.5 0 0 1 0 11"/></svg>`;
const SLOW = `<svg viewBox="0 0 24 24"><path d="M3 15c0-4 3.5-7 8-7s8 3 8 7H3zM19 15h2M6 15v3M16 15v3M11 8V6"/></svg>`;
const speakBtn = (h) => `<button class="icon-btn" data-act="speak" data-say="${esc(h)}" aria-label="Nghe phát âm" title="Nghe">${SPEAK}</button>`;
const slowBtn = (h) => `<button class="icon-btn slow" data-act="speakslow" data-say="${esc(h)}" aria-label="Nghe chậm" title="Nghe chậm">Chậm</button>`;
const sizeClass = (h) => (h.length >= 3 ? "w3" : h.length === 2 ? "w2" : "");
const isKnown = (w) => !!state.known[w.h];

// Ô chọn cấp độ, chia 2 nhóm: chuẩn mới 3.0 và chuẩn cũ 2.0
const LEVEL_GROUPS = [
  { label: "Chuẩn HSK 3.0 (mới, 2025)", keys: ["3.0-1", "3.0-2", "3.0-3", "3.0-4", "3.0-5", "3.0-6"] },
  { label: "Chuẩn HSK 2.0 (cũ)", keys: ["1", "2"] }
];
function levelSelect() {
  const opt = (k) => HSK[k] ? `<option value="${k}" ${k === state.level ? "selected" : ""}>${esc(HSK[k].name)} · ${HSK[k].vocab.length} từ</option>` : "";
  return `<select data-change="level" aria-label="Cấp độ">` +
    LEVEL_GROUPS.map((g) => `<optgroup label="${g.label}">${g.keys.map(opt).join("")}</optgroup>`).join("") +
    `</select>`;
}

// ---------- 3. CHUYỂN TRANG (dựa vào phần #... trên địa chỉ) ----------
const PAGES = ["home", "vocab", "grammar", "practice", "doc", "noi", "shadow", "thithu", "bothu", "dich", "ve", "progress", "admin"];
const RENDER = {};  // mỗi trang đăng ký hàm vẽ của nó vào đây

function route() {
  let page = location.hash.slice(1);
  if (!PAGES.includes(page) || (page === "admin" && !acct.isAdmin)) page = "home";
  if (page !== "doc") stopRead();
  if (page !== "noi") ksStop();
  if (page !== "shadow") shStop();
  if (page !== "thithu") { try { speechSynthesis.cancel(); } catch (e) {} ttPlayTok++; }
  PAGES.forEach((p) => ($("#page-" + p).hidden = p !== page));
  let navPage = page === "doc" || page === "noi" || page === "shadow" ? "practice" : page;   // Luyện đọc, Luyện nói nằm trong mục Luyện tập
  if (page === "ve") navPage = "dich";                                                      // Vẽ chữ nằm trong mục Dịch
  document.querySelectorAll("#nav a").forEach((a) => a.classList.toggle("on", a.dataset.page === navPage));
  RENDER[page]();
  cbShowFor(page);
  window.scrollTo(0, 0);
}

// Một bộ lắng nghe cho mọi nút: nút nào có data-act="ten" sẽ gọi ACT.ten(nút)
const ACT = {};
document.addEventListener("click", (e) => {
  const el = e.target.closest("[data-act]");
  if (el && ACT[el.dataset.act]) ACT[el.dataset.act](el);
});
document.addEventListener("change", (e) => {
  if (e.target.dataset.change === "level") {
    state.level = e.target.value;
    vAll = false;                       // chọn một cấp cụ thể thì thoát chế độ "Tất cả"
    save();
    route();
  }
});
ACT.speak = (b) => speak(b.dataset.say, { btn: b });
ACT.speakslow = (b) => speak(b.dataset.say, { btn: b, slow: true });

// ---------- 4. TRANG CHỦ ----------
RENDER.home = () => {
  const d = todayData();
  const pct = Math.min(100, Math.round((d.act / state.goal) * 100));
  const words = L().vocab;
  const dayNo = Math.floor(new Date(today() + "T12:00:00").getTime() / 864e5);
  const w = words[dayNo % words.length];                    // "từ của ngày" đổi mỗi ngày
  const knownN = words.filter(isKnown).length;
  const gDone = L().grammar.filter((g) => state.gdone[g.id]).length;
  const names = ["CN", "T2", "T3", "T4", "T5", "T6", "T7"];
  const stamps = [...Array(7)].map((_, i) => {
    const dt = new Date(); dt.setDate(dt.getDate() - 6 + i);
    const done = state.days[dateKey(dt)]?.act > 0;
    return `<div class="stamp ${done ? "done" : ""}" title="${dateKey(dt)}">${done ? "学" : names[dt.getDay()]}</div>`;
  }).join("");

  $("#page-home").innerHTML = `
    <div class="hero">
      <div class="card">
        <p class="muted" style="margin:0">Hành trình ${esc(L().name)} của bạn</p>
        <h1>${d.act ? "Tiếp tục nào, bạn đang làm rất tốt!" : "Hôm nay mình học gì nhé?"}</h1>
        <div class="goal">
          <div class="ring" style="--p:${pct}"><b>${d.act}/${state.goal}<small>hoạt động</small></b></div>
          <div class="stack" style="gap:10px">
            <div><b>${streak()} ngày</b> <span class="muted">học liên tiếp</span></div>
            <div class="stamp-row">${stamps}</div>
          </div>
        </div>
      </div>
      <div class="card wotd" style="text-align:center">
        <p class="muted" style="margin:0 0 10px">Từ của ngày</p>
        <div class="tian ${sizeClass(w.h)}"><span class="hz">${esc(w.h)}</span></div>
        <div class="word"><span class="py" style="font-size:22px">${esc(w.p)}</span></div>
        <div class="row" style="justify-content:center;margin-top:6px"><b style="font-size:20px">${esc(w.v)}</b>${speakBtn(w.h)}</div>
      </div>
    </div>
    <div class="card dict">
      <div class="dict-head"><h2 style="margin:0">Tra từ điển</h2><span class="muted" style="font-size:14px">${(DICT || (buildDict(), DICT)).length.toLocaleString("vi-VN")} từ HSK 1–6</span></div>
      <div class="dict-box">
        <svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg>
        <input type="search" id="dictq" placeholder="Nhập chữ Hán, pinyin (vd: nihao) hoặc nghĩa tiếng Việt…" value="${esc(dictQ)}" autocomplete="off" aria-label="Tra từ điển">
        ${dictQ ? `<button class="icon-btn" data-act="dictclear" aria-label="Xoá">✕</button>` : ""}
      </div>
      <div id="dictres"></div>
    </div>
    <div class="card analyze" id="analyze">
      <div class="dict-head"><h2 style="margin:0">Phân tích chữ Hán</h2><span class="muted" style="font-size:14px">Bộ thủ · thành phần · thứ tự nét</span></div>
      <div class="az-input">
        <input id="azq" maxlength="12" placeholder="Nhập một chữ hoặc một từ, ví dụ: 好, 谢谢, 漂亮" value="${esc(azQ)}" autocomplete="off" aria-label="Chữ cần phân tích">
        <button class="btn primary" data-act="azgo">Phân tích</button>
      </div>
      <div id="azres"></div>
    </div>
    <aside class="card trend" id="trend" aria-label="Từ được tra nhiều"></aside>
    <div class="section-title"><h2>Bắt đầu học</h2></div>
    <div class="grid3">
      <a class="card go" href="#vocab"><span class="big">${knownN}<small class="muted" style="font-size:18px">/${words.length}</small></span><h3>Từ vựng</h3><span class="muted">Thẻ ghi nhớ có phát âm, chia theo chủ đề.</span></a>
      <a class="card go" href="#grammar"><span class="big">${gDone}<small class="muted" style="font-size:18px">/${L().grammar.length}</small></span><h3>Ngữ pháp</h3><span class="muted">Công thức, ví dụ và bài tập sắp xếp câu.</span></a>
      <a class="card go" href="#practice"><span class="big hz">译</span><h3>Luyện dịch</h3><span class="muted">Dịch Việt ⇄ Trung, chấm điểm và giải thích lỗi.</span></a>
      <a class="card go" href="#doc"><span class="big hz">读</span><h3>Luyện đọc</h3><span class="muted">${(window.READINGS || []).length} đoạn văn HSK 1–6, có pinyin, giọng đọc và câu hỏi.</span></a>
      <a class="card go" href="#shadow"><span class="big hz">影</span><h3>Shadowing & Podcast</h3><span class="muted">${(window.SHADOWING || []).length} bài theo cấp + ${(window.PODCASTS || []).length} tập podcast: nghe, nhại lại, chấm điểm.</span></a>
      <a class="card go" href="#thithu"><span class="big hz">考</span><h3>Thi thử HSK</h3><span class="muted">${(window.MOCKTESTS || []).length} đề HSK 1–6: nghe, đọc, viết, dịch Việt → Trung, có giải thích đáp án.</span></a>
    </div>`;
  const dq = $("#dictq");
  dq.addEventListener("input", (e) => { dictQ = e.target.value; clearTimeout(dictTimer); dictTimer = setTimeout(drawDict, 150); });
  dq.addEventListener("keydown", (e) => { if (e.key === "Enter") { clearTimeout(dictTimer); drawDict(); } });
  drawDict();
  drawTrend();
  const aq = $("#azq");
  aq.addEventListener("input", (e) => (azQ = e.target.value));
  aq.addEventListener("keydown", (e) => { if (e.key === "Enter" && !e.isComposing) ACT.azgo(); });
  drawAnalyze();
};

// ---------- 4b. TỪ ĐIỂN (ô tra từ ở trang chủ) ----------
// Gộp từ vựng của mọi cấp thành một danh sách tra cứu (mỗi từ một mục, ghi rõ thuộc cấp nào).
let DICT = null, dictQ = "";
const DICT_ORDER = ["3.0-1", "3.0-2", "3.0-3", "3.0-4", "3.0-5", "3.0-6", "1", "2"];
const isZh = (s) => /[㐀-鿿]/.test(s);
const dnorm = (s) => strip(String(s).toLowerCase()).replace(/[0-9]/g, "");      // bỏ dấu, bỏ số thanh (ni3hao3)
function buildDict() {
  const map = new Map();
  for (const k of DICT_ORDER) {
    if (!HSK[k]) continue;
    for (const w of HSK[k].vocab) {
      const key = w.h + "|" + dnorm(w.p).replace(/\s/g, "");
      if (!map.has(key)) map.set(key, { h: w.h, p: w.p, v: w.v, ex: w.ex, levels: [], lk: k });
      const e = map.get(key);
      if (!e.ex && w.ex) e.ex = w.ex;
      const name = HSK[k].name.replace(" · chuẩn 3.0", "").replace(" · chuẩn cũ", " (cũ)");
      if (!e.levels.includes(name)) e.levels.push(name);
    }
  }
  DICT = [...map.values()].map((e) => ({ ...e, P: dnorm(e.p).replace(/[\s'’]/g, ""), V: dnorm(e.v) }));
}
function dictSearch(q) {
  if (!DICT) buildDict();
  q = q.trim();
  if (!q) return { list: [], inSentence: [] };
  if (isZh(q)) {
    const list = DICT.map((e) => ({ e, s: e.h === q ? 100 : e.h.startsWith(q) ? 70 : e.h.includes(q) ? 50 : 0 }))
      .filter((x) => x.s).sort((a, b) => b.s - a.s || a.e.h.length - b.e.h.length).map((x) => x.e);
    // Câu dài: liệt kê các từ có trong câu (ưu tiên từ dài)
    const inSentence = q.length > 2 ? DICT.filter((e) => q.includes(e.h)).sort((a, b) => b.h.length - a.h.length || q.indexOf(a.h) - q.indexOf(b.h)) : [];
    return { list: list.slice(0, 30), inSentence: inSentence.filter((e) => !list.includes(e)).slice(0, 30) };
  }
  // Gõ có dấu → so khớp đúng dấu (đắt ≠ đất); gõ không dấu → so khớp bỏ dấu
  const marked = /[^\u0000-\u007f]/.test(q);
  const low = (x) => x.normalize("NFC").toLowerCase();
  const n = marked ? low(q) : dnorm(q), nP = dnorm(q).replace(/[\s'’]/g, "");
  const esc2 = n.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const word = new RegExp("(^|[\\s,;()/])" + esc2 + "($|[\\s,;()/])");
  const first = new RegExp("^" + esc2 + "($|[\\s,;()/])");
  const list = DICT.map((e) => {
    const V = marked ? low(e.v) : e.V;
    let s = 0;
    if (e.P === nP) s = 100;                                  // khớp pinyin chính xác (có hay không dấu thanh)
    else if (V === n) s = 95;                                 // nghĩa trùng khớp hoàn toàn
    else if (first.test(V)) s = 85;                           // nghĩa bắt đầu bằng từ cần tra
    else if (word.test(V)) s = 75;                            // có nguyên từ trong nghĩa
    else if (nP.length > 1 && e.P.startsWith(nP)) s = 60;
    else if (n.length > 1 && V.includes(n)) s = 40;
    return { e, s };
  }).filter((x) => x.s).sort((a, b) => b.s - a.s || a.e.h.length - b.e.h.length).map((x) => x.e);
  return { list: list.slice(0, 30), inSentence: [] };
}
function dictItem(e) {
  return `<div class="ditem">
    <div class="ditem-main">
      <span class="hz dh-zh">${esc(e.h)}</span>
      <div><span class="py">${esc(e.p)}</span><b class="dv">${esc(e.v)}</b>
        <div class="row" style="gap:6px;margin-top:4px">${e.levels.map((l) => `<span class="badge">${esc(l)}</span>`).join("")}</div></div>
      <div class="row" style="margin-left:auto">${speakBtn(e.h)}<button class="btn ghost sm" data-act="dictgo" data-h="${esc(e.h)}" data-k="${esc(e.lk)}">Xem thẻ</button></div>
    </div>
    ${e.ex ? exRow(e.ex) : ""}
  </div>`;
}
function drawDict() {
  const box = $("#dictres");
  if (!box) return;
  const q = dictQ.trim();
  if (!q) { box.innerHTML = `<p class="muted dict-tip">Ví dụ: <button class="linkbtn" data-act="dictex" data-q="学习">学习</button> · <button class="linkbtn" data-act="dictex" data-q="xuexi">xuexi</button> · <button class="linkbtn" data-act="dictex" data-q="học">học</button> · <button class="linkbtn" data-act="dictex" data-q="我想去中国旅游">一句话</button></p>`; return; }
  const { list, inSentence } = dictSearch(q);
  const trBtn = `<button class="btn ghost sm" data-act="dicttr">Dịch “${esc(q.length > 20 ? q.slice(0, 20) + "…" : q)}” ở trang Dịch</button>`;
  if (!list.length && !inSentence.length) {
    box.innerHTML = `<div class="feedback bad"><p>Không tìm thấy “${esc(q)}” trong từ vựng HSK 1–6 của app.</p></div><div class="row" style="margin-top:10px">${trBtn}</div>`;
    return;
  }
  clearTimeout(trendRecTimer);
  if (list.length && dictQ.trim().length >= (isZh(q) ? 1 : 2)) {
    const top = list[0].h;
    trendRecTimer = setTimeout(() => recordSearch(top), 1800);   // gõ xong, dừng 1,8 giây mới tính là "đã tra"
  }
  box.innerHTML = `
    ${list.length ? `<p class="muted dict-count">${list.length >= 30 ? "30+" : list.length} kết quả</p><div class="dlist">${list.map(dictItem).join("")}</div>` : ""}
    ${inSentence.length ? `<h3 style="margin:16px 0 8px">Các từ có trong câu</h3><div class="dlist">${inSentence.map(dictItem).join("")}</div>` : ""}
    <div class="row" style="margin-top:12px">${trBtn}</div>`;
}
let dictTimer;
ACT.dictex = (b) => { dictQ = b.dataset.q; $("#dictq").value = dictQ; drawDict(); };
ACT.dictclear = () => { dictQ = ""; $("#dictq").value = ""; drawDict(); $("#dictq").focus(); };
ACT.dictgo = (b) => {           // mở từ đó trong trang Từ vựng
  recordSearch(b.dataset.h);
  state.level = b.dataset.k; save(); vAll = false;
  vTopic = "Tất cả"; vSearch = b.dataset.h; vIdx = 0; vShow = true;
  location.hash = "#vocab";
};
ACT.dicttr = () => { dText = dictQ.trim(); dDir = isZh(dText) ? "zh-vi" : "vi-zh"; dOut = null; dErr = ""; location.hash = "#dich"; };

// ---------- 4c. TỪ ĐANG ĐƯỢC TRA NHIỀU (dữ liệu chung của mọi học viên) ----------
// Firestore: mỗi ngày một tài liệu trends/<YYYY-MM-DD> = { w: { "学习": 12, "旅游": 5, ... } }.
// Mỗi lần tra, app cộng 1 cho từ đó bằng increment(1) — nhiều người cộng cùng lúc cũng không mất số.
// Bảng xếp hạng = cộng dồn các ngày gần đây rồi sắp xếp từ nhiều đến ít.
let trendRange = 7, trendRecTimer;
const trendCache = {};                    // { 7: { at: thời điểm tải, rows: [...] } }

function recordSearch(h) {
  if (!acct.user || !fbDb || !h) return;
  const day = today(), mk = "hnht-trendsent:" + day;
  let sent = {};
  try { sent = JSON.parse(localStorage.getItem(mk) || "{}"); } catch (e) {}
  if (sent[h]) return;                    // mỗi người chỉ tính 1 lần cho 1 từ mỗi ngày (chống bấm liên tục)
  sent[h] = 1;
  try { localStorage.setItem(mk, JSON.stringify(sent)); } catch (e) {}
  setDoc(doc(fbDb, "trends", day), { w: { [h]: increment(1) }, updated: serverTimestamp() }, { merge: true })
    .then(() => { Object.keys(trendCache).forEach((k) => delete trendCache[k]); })
    .catch(() => {});
}

async function loadTrends(days) {
  const c = trendCache[days];
  if (c && Date.now() - c.at < 3 * 60e3) return c.rows;     // dùng lại trong 3 phút
  const ids = [...Array(days)].map((_, i) => { const d = new Date(); d.setDate(d.getDate() - i); return dateKey(d); });
  const snaps = await Promise.all(ids.map((id) => getDoc(doc(fbDb, "trends", id))));
  const total = {};
  for (const sn of snaps) {
    if (!sn.exists()) continue;
    for (const [h, n] of Object.entries(sn.data().w || {})) total[h] = (total[h] || 0) + (Number(n) || 0);
  }
  if (!DICT) buildDict();
  const byH = new Map(DICT.map((e) => [e.h, e]));
  const rows = Object.entries(total).filter(([h, n]) => n > 0 && byH.has(h))
    .sort((a, b) => b[1] - a[1]).slice(0, 10).map(([h, n]) => ({ ...byH.get(h), n }));
  trendCache[days] = { at: Date.now(), rows };
  return rows;
}

function drawTrend(rows, error) {
  const box = $("#trend"); if (!box) return;
  const cached = trendCache[trendRange];
  if (rows === undefined && !error && cached && Date.now() - cached.at < 3 * 60e3) rows = cached.rows;
  const tabs = [[1, "Hôm nay"], [7, "7 ngày"], [30, "30 ngày"]].map(([d, t]) =>
    `<button class="chip ${trendRange === d ? "on" : ""}" data-act="trendrange" data-d="${d}">${t}</button>`).join("");
  let body;
  if (error) body = `<p class="muted">Chưa tải được bảng xếp hạng. Quản trị viên cần cập nhật luật Firestore (mục <b>trends</b> trong file firestore.rules).</p>`;
  else if (!rows) body = `<p class="muted">Đang tải…</p>`;
  else if (!rows.length) body = `<p class="muted">Chưa có ai tra từ trong khoảng này. Hãy tra một từ ở ô Tra từ điển — bạn sẽ là người đầu tiên!</p>`;
  else body = `<ol class="trend-list">${rows.map((r, i) => `
      <li><button data-act="trendgo" data-h="${esc(r.h)}" title="Tra “${esc(r.h)}”">
        <span class="rank r${i + 1}">${i + 1}</span>
        <span class="hz">${esc(r.h)}</span>
        <span class="tw"><span class="py">${esc(r.p)}</span><span class="vi">${esc(r.v)}</span></span>
        <span class="cnt">${r.n}<small> lượt</small></span>
      </button></li>`).join("")}</ol>`;
  box.innerHTML = `<div class="trend-head"><h2>🔥 Từ đang được tra nhiều</h2><p class="muted">Học viên của app tra nhiều nhất gần đây</p></div>
    <div class="chips">${tabs}</div>${body}`;
  if (rows === undefined && !error) {
    if (!acct.user || !fbDb) return drawTrend([], false);
    const want = trendRange;
    loadTrends(want).then((r) => { if (want === trendRange) drawTrend(r); })
      .catch(() => { if (want === trendRange) drawTrend(null, true); });
  }
}
ACT.trendrange = (b) => { trendRange = Number(b.dataset.d); drawTrend(); };
ACT.trendgo = (b) => {
  dictQ = b.dataset.h; $("#dictq").value = dictQ; drawDict();
  document.querySelector(".dict").scrollIntoView({ behavior: "smooth", block: "start" });
};

// ---------- 4d. PHÂN TÍCH CHỮ HÁN (bộ thủ, thành phần, thứ tự nét) ----------
// Dữ liệu cấu tạo chữ lấy từ bộ "Make Me a Hanzi" (tải 1 lần khi dùng lần đầu, khoảng 2,4 MB).
// Hình nét viết và hoạt hình thứ tự nét dùng thư viện Hanzi Writer.
// Tên bộ thủ tiếng Việt (Hán Việt) nằm trong js/data-bothu.js.
const MMAH_URL = "https://cdn.jsdelivr.net/gh/skishore/makemeahanzi@master/dictionary.txt";
const HZW_URL = "https://cdn.jsdelivr.net/npm/hanzi-writer@3/dist/hanzi-writer.min.js";
let azQ = "", azSel = 0, azMsg = "";
let MMAH = null, mmahP = null, hzwP = null, BT = null;
const azTrans = {};                                   // gợi ý tiếng Anh → tiếng Việt (đã dịch)

function btMap() {                                    // bộ thủ + các dạng biến thể → thông tin
  if (BT) return BT;
  BT = new Map();
  for (const line of (window.BOTHU_RAW || "").split("\n")) {
    const [n, f, hv, vi, vars] = line.split("|");
    if (!f) continue;
    const info = { n: Number(n), f, hv, vi };
    BT.set(f, info);
    for (const v of (vars || "").split(" ").filter(Boolean)) if (!BT.has(v)) BT.set(v, { ...info, variant: v });
  }
  return BT;
}
function loadMMAH() {
  if (!mmahP) mmahP = fetch(MMAH_URL).then((r) => { if (!r.ok) throw new Error("http"); return r.text(); }).then((t) => {
    MMAH = new Map();
    for (const line of t.split("\n")) {               // chỉ ghi nhớ dòng, khi cần mới đọc JSON (nhanh hơn)
      const i = line.indexOf('"character":"');
      if (i >= 0) MMAH.set(line.slice(i + 13, line.indexOf('"', i + 13)), line);
    }
    return MMAH;
  }).catch((e) => { mmahP = null; throw e; });
  return mmahP;
}
const mmah = (c) => { const l = MMAH && MMAH.get(c); try { return l ? JSON.parse(l) : null; } catch (e) { return null; } };
function loadHZW() {
  if (!hzwP) hzwP = new Promise((ok, bad) => {
    const sc = document.createElement("script");
    sc.src = HZW_URL; sc.onload = () => ok(window.HanziWriter); sc.onerror = () => { hzwP = null; bad(new Error("hzw")); };
    document.head.append(sc);
  });
  return hzwP;
}
const IDS_NAME = {
  "⿰": "trái – phải", "⿱": "trên – dưới", "⿲": "trái – giữa – phải", "⿳": "trên – giữa – dưới",
  "⿴": "bao quanh bốn phía", "⿵": "bao ba phía (hở dưới)", "⿶": "bao ba phía (hở trên)", "⿷": "bao ba phía (hở phải)",
  "⿸": "bao góc trên – trái", "⿹": "bao góc trên – phải", "⿺": "bao góc dưới – trái", "⿻": "chồng lên nhau"
};
const isIds = (c) => c >= "⿰" && c <= "⿻";
const azChars = () => [...azQ].filter((c) => isZh(c));
// Thông tin một thành phần: ưu tiên tên bộ thủ, rồi nghĩa trong từ điển của app, cuối cùng nghĩa tiếng Anh
function compInfo(c, ids) {
  let b = btMap().get(c);
  if (c === "阝") {                                   // 阝 bên trái = bộ Phụ (gò đất), bên phải = bộ Ấp (vùng đất)
    const right = ids && ids[0] === "⿰" && ids.indexOf("阝") > 1;
    b = btMap().get(right ? "邑" : "阜");
  }
  if (b) return { name: `Bộ ${b.hv}`, vi: b.vi + (c === "月" ? " (đứng bên trái chữ thường là biến thể của bộ Nhục – thịt)" : ""), n: b.n };
  if (!DICT) buildDict();
  const d = DICT.find((e) => e.h === c);
  if (d) return { name: d.p, vi: d.v };
  const m = mmah(c);
  return m && m.definition ? { name: (m.pinyin || [])[0] || "", vi: m.definition, en: true } : { name: "", vi: "" };
}
function charPy(c) {
  if (!DICT) buildDict();
  const d = DICT.find((e) => e.h === c);
  if (d) return d.p;
  const m = mmah(c);
  return (m && m.pinyin && m.pinyin[0]) || (pinyinFn ? toPinyin(c) : "");
}
function drawAnalyze() {
  const box = $("#azres"); if (!box) return;
  const chars = azChars();
  if (!chars.length) {
    box.innerHTML = `${azMsg ? `<p class="feedback bad">${esc(azMsg)}</p>` : ""}<p class="muted dict-tip">Thử: ${["好", "妈", "想", "谢", "语", "明", "休", "森"].map((c) => `<button class="linkbtn hz" data-act="azex" data-q="${c}">${c}</button>`).join(" · ")}</p>`;
    return;
  }
  if (azSel >= chars.length) azSel = 0;
  const c = chars[azSel];
  const tabs = chars.length > 1 ? `<div class="chips az-tabs">${chars.map((x, i) => `<button class="chip hz ${i === azSel ? "on" : ""}" data-act="azpick" data-i="${i}">${esc(x)}</button>`).join("")}</div>` : "";
  if (!MMAH) {
    box.innerHTML = tabs + `<p class="muted">Đang tải dữ liệu cấu tạo chữ (lần đầu hơi lâu, khoảng vài giây)…</p>`;
    loadMMAH().then(drawAnalyze).catch(() => { box.innerHTML = tabs + `<p class="feedback bad">Không tải được dữ liệu cấu tạo chữ. Kiểm tra kết nối mạng rồi bấm Phân tích lại.</p>`; });
    return;
  }
  const m = mmah(c);
  const ids = (m && m.decomposition) || "";
  const comps = [...new Set([...ids].filter((x) => !isIds(x) && x !== "？" && x !== c))];
  const ety = (m && m.etymology) || {};
  const rad = m && m.radical;
  const rInfo = rad ? compInfo(rad, ids) : null;
  const py = charPy(c);
  if (!DICT) buildDict();
  const self = DICT.find((e) => e.h === c) || DICT.find((e) => e.h === c + c);   // vd 妈 → dùng nghĩa của 妈妈
  const words = DICT.filter((e) => e.h.includes(c) && e.h !== c).slice(0, 8);
  const role = (x) => x === ety.semantic ? `<span class="badge">gợi nghĩa</span>` : x === ety.phonetic ? `<span class="badge gold">gợi âm</span>` : "";
  let tip = "";
  if (ety.type === "pictophonetic" && ety.semantic && ety.phonetic) {
    const s = compInfo(ety.semantic, ids);
    tip = `<b>Chữ hình thanh</b>: phần <span class="hz">${esc(ety.semantic)}</span> (${esc(s.name || "")}${s.vi && !s.en ? " – " + esc(s.vi) : ""}) gợi <b>nghĩa</b>, phần <span class="hz">${esc(ety.phonetic)}</span> (đọc <i>${esc(charPy(ety.phonetic))}</i>) gợi <b>cách đọc</b> <i>${esc(py)}</i>.`;
  } else if (ety.type === "ideographic") tip = `<b>Chữ hội ý</b>: ghép ý nghĩa của các thành phần lại để tạo nghĩa mới.`;
  else if (ety.type === "pictographic") tip = `<b>Chữ tượng hình</b>: vẽ lại hình dáng của sự vật.`;
  const useHint = ety.hint && ety.type !== "pictophonetic";            // gợi ý của chữ hình thanh chỉ là 1 từ, bỏ qua
  const hint = useHint ? (azTrans[ety.hint] || ety.hint) : "";
  box.innerHTML = tabs + `
    <div class="az-body">
      <div class="az-left">
        <div class="az-writer tian" id="azw"></div>
        <div class="row" style="justify-content:center">
          <button class="btn sm" data-act="azanim">▶ Thứ tự nét</button>
          <button class="btn sm ghost" data-act="azquiz">✍ Tập viết</button>
        </div>
        <span class="muted" id="azstrokes" style="font-size:14px"></span>
      </div>
      <div class="az-info">
        <div class="az-title"><span class="hz">${esc(c)}</span><div><span class="py" style="font-size:20px">${esc(py)}</span>
          <div><b>${esc(self ? self.v : (m && m.definition) || "")}</b>${!self && m && m.definition ? ` <span class="muted">(nghĩa tiếng Anh)</span>` : ""}</div></div>${speakBtn(c)}</div>
        ${rad ? `<div class="az-row"><span class="az-k">Bộ thủ</span><span><span class="hz az-rad">${esc(rad)}</span> <b>${esc(rInfo.name)}</b>${rInfo.vi ? " – " + esc(rInfo.vi) : ""}${rInfo.n ? ` <span class="muted">(bộ số ${rInfo.n}/214)</span>` : ""}</span></div>` : ""}
        ${ids && isIds(ids[0]) ? `<div class="az-row"><span class="az-k">Cấu trúc</span><span>${IDS_NAME[ids[0]] || ""}</span></div>` : ""}
        ${comps.length ? `<div class="az-row"><span class="az-k">Thành phần</span><div class="az-comps">${comps.map((x) => {
          const ci = compInfo(x, ids);
          return `<button class="az-comp" data-act="azex" data-q="${esc(x)}" title="Phân tích “${esc(x)}”"><span class="hz">${esc(x)}</span><span><b>${esc(ci.name || "")}</b> ${role(x)}<br><small class="muted">${esc(ci.vi || "")}${ci.en ? " (tiếng Anh)" : ""}</small></span></button>`;
        }).join("")}</div></div>` : `<div class="az-row"><span class="az-k">Thành phần</span><span class="muted">Chữ đơn, không tách nhỏ hơn được.</span></div>`}
        ${tip || hint ? `<div class="az-tip">💡 ${tip}${hint ? `<div class="muted" style="margin-top:4px">Gợi ý: ${esc(hint)}</div>` : ""}</div>` : ""}
        ${words.length ? `<div class="az-row"><span class="az-k">Từ có chữ này</span><div class="az-words">${words.map((w) => `<button class="chip" data-act="azword" data-h="${esc(w.h)}"><span class="hz">${esc(w.h)}</span> ${esc(w.v)}</button>`).join("")}</div></div>` : ""}
      </div>
    </div>`;
  if (useHint && !azTrans[ety.hint]) {               // dịch gợi ý tiếng Anh sang tiếng Việt (nếu được)
    const h = ety.hint;
    mmTranslate(h, "en|vi").then((t) => { azTrans[h] = t; if (azChars()[azSel] === c) drawAnalyze(); }).catch(() => { azTrans[h] = h; });
  }
  azWriter(c);
}
let azW = null;
function azWriter(c) {
  const el = $("#azw"); if (!el) return;
  loadHZW().then((HW) => {
    if (!$("#azw") || azChars()[azSel] !== c) return;
    el.innerHTML = "";
    const dark = matchMedia("(prefers-color-scheme: dark)").matches;
    azW = HW.create(el, c, {
      width: 180, height: 180, padding: 10, showOutline: true, showCharacter: true,
      strokeColor: dark ? "#f3e9de" : "#231a15", radicalColor: dark ? "#ff6d50" : "#c23a22",
      outlineColor: dark ? "#3a2e27" : "#e8dccb", highlightColor: "#e3ad3a", drawingColor: dark ? "#ff6d50" : "#c23a22",
      delayBetweenStrokes: 220, strokeAnimationSpeed: 1.2,
      onLoadCharDataSuccess: (d) => { const s = $("#azstrokes"); if (s) s.textContent = `${d.strokes.length} nét · phần màu đỏ là bộ thủ`; },
      onLoadCharDataError: () => { el.innerHTML = `<span class="hz" style="font-size:110px">${esc(c)}</span>`; }
    });
  }).catch(() => { el.innerHTML = `<span class="hz" style="font-size:110px">${esc(c)}</span>`; });
}
ACT.azgo = () => {
  const inp = $("#azq"); if (inp) azQ = inp.value.trim();
  azSel = 0;
  azMsg = azQ && !azChars().length ? "Hãy nhập chữ Hán (bật bộ gõ tiếng Trung), ví dụ: 好" : "";
  drawAnalyze();
};
ACT.azex = (b) => { azQ = b.dataset.q; const inp = $("#azq"); if (inp) inp.value = azQ; azSel = 0; azMsg = ""; drawAnalyze(); };
ACT.azpick = (b) => { azSel = Number(b.dataset.i); drawAnalyze(); };
ACT.azanim = () => { if (azW) azW.animateCharacter(); };
ACT.azquiz = () => {
  if (!azW) return;
  azW.quiz({ onComplete: (r) => toast(r.totalMistakes ? `Xong! Sai ${r.totalMistakes} nét, viết lại cho nhớ nhé.` : "Tuyệt vời! Viết đúng hết các nét 加油!") });
  toast("Dùng chuột hoặc ngón tay viết từng nét vào ô");
};
ACT.azword = (b) => {
  dictQ = b.dataset.h; $("#dictq").value = dictQ; drawDict();
  document.querySelector(".dict").scrollIntoView({ behavior: "smooth", block: "start" });
};

// ---------- 5. TỪ VỰNG ----------
let vTopic = "Tất cả", vSearch = "", vIdx = 0, vShow = false;
let vAll = false;          // true = xem gộp toàn bộ từ vựng HSK 1–6, không cần chọn từng cấp
let ALLV = null;
// Gộp từ vựng mọi cấp (ưu tiên chuẩn 3.0), mỗi từ ghi thêm nhãn cấp (lv) để biết thuộc HSK mấy
function allVocab() {
  if (ALLV) return ALLV;
  const seen = new Set(); ALLV = [];
  for (const k of DICT_ORDER) {
    if (!HSK[k]) continue;
    const lv = HSK[k].name.replace(" · chuẩn 3.0", "").replace(" · chuẩn cũ", " (cũ)");
    for (const w of HSK[k].vocab) {
      const key = w.h + "|" + w.p.replace(/[\s'’]/g, "").toLowerCase();
      if (seen.has(key)) continue;
      seen.add(key); ALLV.push({ ...w, lv });
    }
  }
  return ALLV;
}
const vWords = () => (vAll ? allVocab() : L().vocab);

function vList() {
  const q = strip(vSearch.trim());
  return vWords().filter((w) =>
    (vTopic === "Tất cả" || (vTopic === "Chưa thuộc" ? !isKnown(w) : w.t === vTopic)) &&
    (!q || w.h.includes(vSearch.trim()) || strip(w.p).replace(/\s/g, "").includes(q.replace(/\s/g, "")) || strip(w.v).includes(q)));
}

RENDER.vocab = () => {
  $("#page-vocab").innerHTML = `
    <h1>Từ vựng</h1>
    <p class="muted">Bấm vào thẻ để xem nghĩa. Phím ← → để chuyển từ, Space để lật.</p>
    <div class="row" style="margin-bottom:12px">
      <button class="chip vall ${vAll ? "on" : ""}" data-act="vall" title="Xem gộp từ vựng HSK 1 đến HSK 6">📚 Tất cả HSK 1–6 · ${allVocab().length.toLocaleString("vi-VN")} từ</button>
      <span class="${vAll ? "dim" : ""}">${levelSelect()}</span>
      <input type="search" id="vsearch" placeholder="Tìm chữ Hán, pinyin hoặc nghĩa…" style="flex:1 1 220px" value="${esc(vSearch)}" aria-label="Tìm từ"></div>
    <div class="chips" id="vtopics"></div>
    <div class="card study" id="vstudy" style="margin-top:16px"></div>
    <div class="section-title"><h2>Danh sách từ</h2><span class="muted" id="vcount"></span></div>
    <div class="vgrid" id="vgrid"></div>`;
  $("#vsearch").addEventListener("input", (e) => { vSearch = e.target.value; vIdx = 0; vShow = false; drawVocab(); });
  drawVocab();
};

function drawVocab() {
  const topics = ["Tất cả", ...new Set(vWords().map((w) => w.t)), "Chưa thuộc"];
  if (!topics.includes(vTopic)) vTopic = "Tất cả";      // đổi cấp độ thì chủ đề cũ có thể không còn
  $("#vtopics").innerHTML = topics.map((t) => `<button class="chip ${t === vTopic ? "on" : ""}" data-act="topic" data-t="${esc(t)}">${esc(t)}</button>`).join("");
  const list = vList();
  const base = vWords();
  $("#vcount").textContent = `${vAll ? "Tất cả HSK 1–6 · " : ""}${list.length} từ · đã thuộc ${base.filter(isKnown).length}/${base.length}`;

  if (!list.length) {
    $("#vstudy").innerHTML = `<p class="muted" style="grid-column:1/-1;text-align:center;margin:20px 0">Không có từ nào ở đây. ${vTopic === "Chưa thuộc" ? "Bạn đã thuộc hết rồi!" : "Thử từ khoá khác nhé."}</p>`;
    $("#vgrid").innerHTML = "";
    return;
  }
  vIdx = (vIdx + list.length) % list.length;               // quay vòng khi đi quá đầu/cuối
  const w = list[vIdx];
  $("#vstudy").innerHTML = `
    <div>
      <div class="tian ${sizeClass(w.h)}"><span class="hz">${esc(w.h)}</span></div>
      <div class="word"><span class="py" style="font-size:26px">${esc(w.p)}</span></div>
    </div>
    <div class="reveal">
      ${vShow ? `
        <p class="meaning">${esc(w.v)}</p>
        ${w.ex ? exRow(w.ex) : ""}`
      : `<button class="cover" data-act="reveal">Bấm để xem nghĩa và câu ví dụ</button>`}
      <div class="row">
        ${speakBtn(w.h)}${slowBtn(w.h)}
        <button class="btn" data-act="vmove" data-d="-1" aria-label="Từ trước">←</button>
        <button class="btn" data-act="vmove" data-d="1" aria-label="Từ sau">→</button>
        <button class="btn ${isKnown(w) ? "" : "ok"}" data-act="known">${isKnown(w) ? "Bỏ đánh dấu" : "Đã thuộc ✓"}</button>
      </div>
      <span class="muted" style="font-size:14px">Từ ${vIdx + 1}/${list.length} · ${esc(w.t)}${w.lv ? ` · <b class="lvtag">${esc(w.lv)}</b>` : ""}</span>
    </div>
    ${vStrokeBox(w.h)}`;
  vStrokes(w.h);
  $("#vgrid").innerHTML = list.map((x, i) => `
    <div class="vcard ${isKnown(x) ? "known" : ""} ${i === vIdx ? "cur" : ""}" data-act="vpick" data-i="${i}" role="button" tabindex="0">
      ${x.lv ? `<span class="lvtag">${esc(x.lv)}</span>` : ""}<span class="hz">${esc(x.h)}</span><span class="py">${esc(x.p)}</span><span class="v">${esc(x.v)}</span>
    </div>`).join("");
}

// ---------- 5b. THỨ TỰ NÉT CỦA TỪ ĐANG HỌC ----------
// Mỗi chữ của từ có một ô 田 riêng (thư viện Hanzi Writer, xem loadHZW ở mục 4d).
// Đổi sang từ khác thì tự chạy hoạt hình lần lượt từng chữ; bấm vào một chữ để xem riêng chữ đó.
// ✍ Tập viết: viết từng nét vào ô của chữ đang chọn, máy chấm nét đúng/sai.
let vsW = [], vsTok = 0, vsGen = 0, vsSel = 0, vsLast = "", vsQuiz = false, vsWant = false;   // vsGen: lượt tạo ô chữ · vsTok: lượt chạy hoạt hình
const vsChars = (h) => [...h].filter(isZh);
function vStrokeBox(h) {
  const cs = vsChars(h);
  if (!cs.length) return "";
  if (vsSel >= cs.length) vsSel = 0;
  return `<div class="vstroke">
    <div class="dhead"><b>✍ Thứ tự nét</b><span class="muted" id="vsmsg" style="font-size:14px">${vsQuiz ? "Viết từng nét vào ô có viền đỏ" : "Bấm vào một chữ để xem riêng chữ đó"}</span></div>
    <div class="vs-chars">${cs.map((c, i) => `
      <div class="vs-box ${i === vsSel ? "on" : ""}" data-act="vssel" data-i="${i}" role="button" tabindex="0" aria-label="Thứ tự nét chữ ${esc(c)}">
        <span class="tian vs-w" id="vsw${i}"><span class="hz">${esc(c)}</span></span>
        <small class="muted" id="vsn${i}">&nbsp;</small></div>`).join("")}</div>
    <div class="row">
      <button class="btn sm" data-act="vsplay">▶ Xem lại thứ tự nét</button>
      <button class="btn sm ${vsQuiz ? "ok" : "ghost"}" data-act="vsquiz">${vsQuiz ? "✕ Dừng tập viết" : `✍ Tập viết chữ ${esc(cs[vsSel])}`}</button>
      <button class="btn sm ghost" data-act="vsmore">🖌 Luyện viết nâng cao</button>
    </div></div>`;
}
function vStrokes(h) {
  const cs = vsChars(h);
  const auto = h !== vsLast;                  // chỉ tự chạy khi vừa chuyển sang từ khác
  if (auto) { vsLast = h; vsSel = 0; vsQuiz = false; }
  const gen = ++vsGen, tok = ++vsTok; vsW = [];
  if (!cs.length) return;
  loadHZW().then((HW) => {
    if (gen !== vsGen) return;
    const dark = matchMedia("(prefers-color-scheme: dark)").matches;
    cs.forEach((c, i) => {
      const el = $("#vsw" + i); if (!el) return;
      el.innerHTML = "";
      vsW[i] = HW.create(el, c, {
        width: 116, height: 116, padding: 6, showOutline: true, showCharacter: true,
        strokeColor: dark ? "#f3e9de" : "#231a15", radicalColor: dark ? "#ff6d50" : "#c23a22",
        outlineColor: dark ? "#3a2e27" : "#e8dccb", highlightColor: "#e3ad3a", drawingColor: dark ? "#ff6d50" : "#c23a22",
        delayBetweenStrokes: 200, strokeAnimationSpeed: 1.3,
        onLoadCharDataSuccess: (d) => { const s = $("#vsn" + i); if (s && gen === vsGen) s.textContent = `${d.strokes.length} nét`; },
        onLoadCharDataError: () => { if (gen !== vsGen) return; vsW[i] = null; el.innerHTML = `<span class="hz">${esc(c)}</span>`; }
      });
    });
    if (vsQuiz) vsStartQuiz(gen);
    else if ((auto || vsWant) && tok === vsTok) { vsWant = false; vsPlay(tok); }
  }).catch(() => { const m = $("#vsmsg"); if (m && gen === vsGen) m.textContent = "Chưa tải được dữ liệu nét chữ (cần mạng)."; });
}
// Chạy hoạt hình lần lượt từng chữ (hoặc chỉ 1 chữ khi truyền only)
async function vsPlay(tok, only) {
  for (let i = 0; i < vsW.length; i++) {
    if (tok !== vsTok) return;
    if (only != null && i !== only) continue;
    const w = vsW[i]; if (!w) continue;
    try { await Promise.race([w.animateCharacter(), new Promise((r) => setTimeout(r, 12000))]); } catch (e) {}
    await new Promise((r) => setTimeout(r, 300));
  }
}
function vsStartQuiz(gen) {
  const w = vsW[vsSel]; if (!w || gen !== vsGen) return;
  w.quiz({ onComplete: (r) => {
    if (gen !== vsGen) return;
    vsQuiz = false; logActivity("ex");
    toast(r.totalMistakes ? `Xong! Sai ${r.totalMistakes} nét, viết lại cho nhớ nhé.` : "Tuyệt vời! Viết đúng hết các nét 加油!");
    drawVocab();
  } });
}
ACT.vssel = (b) => {
  const i = Number(b.dataset.i);
  if (vsQuiz) { if (i !== vsSel) { vsSel = i; drawVocab(); } return; }   // đang tập viết: nét vẽ trong ô không tính là bấm; bấm ô khác thì tập chữ đó
  vsSel = i; vsTok++;
  document.querySelectorAll(".vs-box").forEach((x, k) => x.classList.toggle("on", k === i));
  const q = $("[data-act=vsquiz]"); if (q) q.textContent = `✍ Tập viết chữ ${vsChars(vsLast)[i] || ""}`;
  vsPlay(vsTok, i);
};
ACT.vsplay = () => {
  if (vsQuiz) { vsQuiz = false; vsWant = true; drawVocab(); return; }   // vẽ lại ô chữ xong sẽ tự chạy
  vsTok++; vsPlay(vsTok);
};
ACT.vsquiz = () => { vsQuiz = !vsQuiz; drawVocab(); if (vsQuiz) toast("Dùng chuột hoặc ngón tay viết từng nét vào ô"); };
ACT.vsmore = () => {
  const w = vList()[vIdx]; if (!w) return;
  veWord = w.h; veChar = vsChars(w.h)[vsSel] || vsChars(w.h)[0] || ""; veMode = ""; veInfo = "";
  location.hash = "#ve";
};

ACT.vall = () => { vAll = !vAll; vTopic = "Tất cả"; vIdx = 0; vShow = false; RENDER.vocab(); };
ACT.topic = (b) => { vTopic = b.dataset.t; vIdx = 0; vShow = false; drawVocab(); };
ACT.reveal = () => { vShow = true; drawVocab(); };
ACT.vmove = (b) => { vIdx += Number(b.dataset.d); vShow = false; drawVocab(); autoSay(); };
// Tự đọc từ mới (nếu bật trong cài đặt Giọng đọc AI)
function autoSay() { if (vset.auto) { const w = vList()[vIdx]; if (w) speak(w.h); } }
ACT.vpick = (b) => { vIdx = Number(b.dataset.i); vShow = false; drawVocab(); autoSay(); $("#vstudy").scrollIntoView({ behavior: "smooth", block: "center" }); };
ACT.known = () => {
  const w = vList()[vIdx];
  const k = w.h;
  if (state.known[k]) { delete state.known[k]; save(); }
  else { state.known[k] = today(); logActivity("words"); toast(`Đã thuộc: ${w.h} (${w.v})`); if (vTopic !== "Chưa thuộc") vIdx++; }
  vShow = false;
  drawVocab();
};
document.addEventListener("keydown", (e) => {
  if ($("#page-vocab").hidden || e.target.matches("input,select,textarea")) return;
  if (e.key === "ArrowRight") ACT.vmove({ dataset: { d: 1 } });
  if (e.key === "ArrowLeft") ACT.vmove({ dataset: { d: -1 } });
  if (e.key === " ") { e.preventDefault(); vShow = !vShow; drawVocab(); }
});

// ---------- 6. NGỮ PHÁP ----------
let gSel = 0;
const gAns = {};   // trạng thái bài tập: gAns["bi-0"] = { chosen } hoặc { order, picked, result }

RENDER.grammar = () => {
  const gs = L().grammar;
  if (!gs.length) {
    $("#page-grammar").innerHTML = `<h1>Ngữ pháp</h1><div class="row" style="margin-bottom:16px">${levelSelect()}</div>
      <div class="card"><p>${esc(L().name)} chưa có bài ngữ pháp. Hãy chọn cấp độ khác, hoặc tự thêm bài vào file dữ liệu theo mẫu HSK 2.</p></div>`;
    return;
  }
  gSel = Math.min(gSel, gs.length - 1);
  $("#page-grammar").innerHTML = `
    <h1>Ngữ pháp</h1>
    <p class="muted">Đọc công thức, xem ví dụ rồi làm bài tập. Làm đúng hết để nhận dấu hoàn thành.</p>
    <div class="row" style="margin-bottom:16px">${levelSelect()}</div>
    <div class="gwrap">
      <div class="glist" id="glist"></div>
      <div class="card" id="gdetail"></div>
    </div>`;
  drawGrammar();
};

function drawGrammar() {
  const gs = L().grammar;
  $("#glist").innerHTML = gs.map((g, i) => `
    <button class="${i === gSel ? "on" : ""}" data-act="gsel" data-i="${i}">
      <span>${esc(g.title)}</span>${state.gdone[g.id] ? `<span class="badge">✓</span>` : ""}
    </button>`).join("");
  const g = gs[gSel];
  $("#gdetail").innerHTML = `
    <h2>${esc(g.title)}</h2>
    <div class="pattern hz">${esc(g.pattern)}</div>
    <p>${esc(g.explain)}</p>
    <h3>Ví dụ</h3>
    <div class="ex-list">${g.examples.map((x) => `
      <div class="sent"><div><span class="hz">${esc(x.h)}</span><span class="py">${esc(x.p)}</span><span class="vi">${esc(x.v)}</span></div>${speakBtn(x.h)}</div>`).join("")}
    </div>
    ${g.exercises.map((ex, k) => exerciseHTML(g, ex, k)).join("")}`;
}

function exerciseHTML(g, ex, k) {
  const key = g.id + "-" + k;
  const s = gAns[key] || (gAns[key] = ex.type === "order" ? { order: shuffle(ex.words.map((_, j) => j)), picked: [], result: null } : { chosen: null });
  const head = `<div class="task"><h3>Bài tập ${k + 1}</h3>`;

  if (ex.type === "choice") {
    const done = s.chosen !== null;
    return head + `<p>${esc(ex.q)}</p>
      <div class="opts">${ex.options.map((o, j) => `
        <button class="hz ${done && j === ex.answer ? "right" : ""} ${done && j === s.chosen && j !== ex.answer ? "wrong" : ""}"
          data-act="gchoice" data-k="${k}" data-j="${j}" ${done ? "disabled" : ""}>${esc(o)}</button>`).join("")}</div>
      ${done ? feedback(s.chosen === ex.answer, ex.why, { h: ex.full || ex.options[ex.answer], p: ex.py }) : ""}</div>`;
  }
  // type "order": sắp xếp từ thành câu
  return head + `<p>Sắp xếp thành câu: <b>${esc(ex.vi)}</b></p>
    <div class="slot" data-empty="Bấm các từ bên dưới theo đúng thứ tự">${s.picked.map((j, pos) => `<button class="tile" data-act="gunpick" data-k="${k}" data-pos="${pos}">${esc(ex.words[j])}</button>`).join("")}</div>
    <div class="row">${s.order.map((j) => `<button class="tile ${s.picked.includes(j) ? "used" : ""}" data-act="gpick" data-k="${k}" data-j="${j}" ${s.picked.includes(j) ? "disabled" : ""}>${esc(ex.words[j])}</button>`).join("")}</div>
    <div class="row" style="margin-top:12px">
      <button class="btn primary" data-act="gcheck" data-k="${k}" ${s.picked.length === ex.words.length ? "" : "disabled"}>Kiểm tra</button>
      <button class="btn ghost" data-act="greset" data-k="${k}">Làm lại</button>
    </div>
    ${s.result === null ? "" : feedback(s.result, ex.why, { h: ex.answer, p: ex.py })}</div>`;
}

// Hộp nhận xét: đúng/sai + câu đáp án (chữ Hán + pinyin) + giải thích
const feedback = (ok, why, ans) => `<div class="feedback ${ok ? "good" : "bad"}"><b>${ok ? "Chính xác!" : "Chưa đúng rồi."}</b>
  ${ans && ans.h ? `<p class="sent" style="margin:6px 0"><span class="hz">${esc(ans.h)}</span><span class="py">${esc(ans.p || "")}</span></p>` : ""}
  <p>${esc(why)}</p></div>`;

function gCurrent(b) {
  const g = L().grammar[gSel], k = Number(b.dataset.k);
  return { g, k, ex: g.exercises[k], s: gAns[g.id + "-" + k] };
}
function checkGrammarDone(g) {
  const allRight = g.exercises.every((ex, k) => {
    const s = gAns[g.id + "-" + k];
    return ex.type === "choice" ? s && s.chosen === ex.answer : s && s.result === true;
  });
  const key = g.id;
  if (allRight && !state.gdone[key]) { state.gdone[key] = today(); save(); toast(`Hoàn thành: ${g.title}`); }
}
ACT.gsel = (b) => { gSel = Number(b.dataset.i); drawGrammar(); if (innerWidth < 820) $("#gdetail").scrollIntoView({ behavior: "smooth" }); };
ACT.gchoice = (b) => {
  const { g, ex, s } = gCurrent(b);
  s.chosen = Number(b.dataset.j);
  if (s.chosen === ex.answer) logActivity("ex");
  checkGrammarDone(g); drawGrammar();
};
ACT.gpick = (b) => { const { s } = gCurrent(b); s.picked.push(Number(b.dataset.j)); s.result = null; drawGrammar(); };
ACT.gunpick = (b) => { const { s } = gCurrent(b); s.picked.splice(Number(b.dataset.pos), 1); s.result = null; drawGrammar(); };
ACT.greset = (b) => { const { s } = gCurrent(b); s.picked = []; s.result = null; drawGrammar(); };
ACT.gcheck = (b) => {
  const { g, ex, s } = gCurrent(b);
  s.result = s.picked.map((j) => ex.words[j]).join("") === ex.answer;
  if (s.result) logActivity("ex");
  checkGrammarDone(g); drawGrammar();
};

// ---------- 7. LUYỆN TẬP ----------
let pMode = "tr";
let tOrder = [], tPos = 0, tInput = "", tResult = null, tHint = false;
let quiz = null;

// --- 7a. Bộ chấm điểm câu dịch (không cần AI) ---
const norm = (s) => s.replace(/[\s，。！？、,.!?；;：:"“”'‘’（）()…]/g, "");

// So sánh từng chữ bằng thuật toán "chuỗi con chung dài nhất" (LCS)
function diffChars(user, ans) {
  const a = [...user], b = [...ans];
  const dp = Array.from({ length: a.length + 1 }, () => Array(b.length + 1).fill(0));
  for (let i = a.length - 1; i >= 0; i--)
    for (let j = b.length - 1; j >= 0; j--)
      dp[i][j] = a[i] === b[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
  const ops = [];
  let i = 0, j = 0;
  while (i < a.length && j < b.length) {
    if (a[i] === b[j]) { ops.push({ t: "same", c: a[i] }); i++; j++; }
    else if (dp[i + 1][j] >= dp[i][j + 1]) ops.push({ t: "extra", c: a[i++] });
    else ops.push({ t: "miss", c: b[j++] });
  }
  while (i < a.length) ops.push({ t: "extra", c: a[i++] });
  while (j < b.length) ops.push({ t: "miss", c: b[j++] });
  return { ops, same: dp[0][0] };
}

function grade(item, raw) {
  const u = norm(raw);
  let best = null;
  for (const ans of item.answers) {                         // chọn đáp án gần với bài làm nhất
    const a = norm(ans), d = diffChars(u, a);
    const sim = (2 * d.same) / (u.length + a.length);
    if (!best || sim > best.sim) best = { a, ops: d.ops, sim };
  }
  const exact = u === best.a;
  const errors = [];
  for (const [x, msg] of item.need) if (best.a.includes(x) && !u.includes(x)) errors.push(msg);
  for (const [x, msg] of item.avoid) if (u.includes(x) && !best.a.includes(x)) errors.push(msg);
  // điểm = độ giống nhau, trừ thêm 10 điểm cho mỗi lỗi ngữ pháp đã biết
  const score = exact ? 100 : Math.max(0, Math.min(95, Math.round(best.sim * 100)) - 10 * errors.length);
  if (!exact && [...u].sort().join("") === [...best.a].sort().join(""))
    errors.push("Bạn dùng đúng các chữ nhưng sai trật tự. Nhớ: chủ ngữ + thời gian + động từ + tân ngữ.");
  if (!exact && !errors.length) errors.push("So với đáp án: chữ màu xanh là chữ còn thiếu, chữ gạch đỏ là chữ thừa hoặc sai.");
  return { score, exact, errors, ops: best.ops };
}

// --- 7b. Giao diện ---
RENDER.practice = () => {
  const hasTr = L().translate.length > 0, hasZv = (L().zhvi || []).length > 0;
  let mode = pMode;
  if (mode === "tr" && !hasTr) mode = hasZv ? "zv" : "quiz";
  if (mode === "zv" && !hasZv) mode = hasTr ? "tr" : "quiz";
  quiz = null;
  // Mỗi chế độ có thứ tự câu xáo trộn riêng; đổi cấp độ thì xáo lại
  if (tOrder.length !== L().translate.length) { tOrder = shuffle(L().translate.map((_, i) => i)); tPos = 0; }
  if (hasZv && zOrder.length !== L().zhvi.length) { zOrder = shuffle(L().zhvi.map((_, i) => i)); zPos = 0; }
  const chip = (m, label, show) => show ? `<button class="chip ${mode === m ? "on" : ""}" data-act="pmode" data-m="${m}">${label}</button>` : "";
  $("#page-practice").innerHTML = `
    <h1>Luyện tập</h1>${practiceTabs("practice")}
    <div class="row" style="margin-bottom:16px">${levelSelect()}
      <div class="chips">
        ${chip("tr", `Việt → Trung <span class="cnt">${L().translate.length}</span>`, hasTr)}
        ${chip("zv", `Trung → Việt <span class="cnt">${(L().zhvi || []).length}</span>`, hasZv)}
        ${chip("quiz", "Ôn từ vựng", true)}
      </div></div>
    <div class="card" id="pbox"></div>`;
  mode === "tr" ? drawTranslate() : mode === "zv" ? drawZv() : drawQuiz();
};
// Thanh chuyển giữa 2 phần của mục Luyện tập: luyện dịch/ôn từ và luyện đọc
function practiceTabs(cur) {
  return `<div class="ptabs" role="tablist">
    <a href="#practice" role="tab" class="${cur === "practice" ? "on" : ""}"><span class="hz">译</span> Luyện dịch & ôn từ</a>
    <a href="#doc" role="tab" class="${cur === "doc" ? "on" : ""}"><span class="hz">读</span> Luyện đọc</a>
    <a href="#noi" role="tab" class="${cur === "noi" ? "on" : ""}"><span class="hz">说</span> Luyện nói (口试)</a>
    <a href="#shadow" role="tab" class="${cur === "shadow" ? "on" : ""}"><span class="hz">影</span> Shadowing</a></div>`;
}
ACT.pmode = (b) => { pMode = b.dataset.m; RENDER.practice(); };

function drawTranslate() {
  const items = L().translate;
  const item = items[tOrder[tPos % items.length]];
  const r = tResult;
  $("#pbox").innerHTML = `
    <p class="muted" style="margin:0">Câu ${(tPos % items.length) + 1}/${items.length} · Dịch sang tiếng Trung</p>
    <p class="prompt">${esc(item.vi)}</p>
    <input type="text" id="tin" class="answer-input" lang="zh" placeholder="Gõ pinyin (vd: nihao) hoặc bấm các từ bên dưới" value="${esc(tInput)}" autocomplete="off" ${r ? "disabled" : ""}>
    ${r ? "" : `<div class="row" style="margin-top:10px">${shuffle(item.words).map((w) => `<button class="tile" data-act="tadd" data-w="${esc(w)}">${esc(w)}</button>`).join("")}</div>`}
    ${tHint && !r ? `<div class="feedback good"><b>Gợi ý</b><p>${esc(item.need[0]?.[1] || "Chú ý trật tự: chủ ngữ + thời gian + động từ + tân ngữ.")}</p></div>` : ""}
    <div class="row" style="margin-top:14px">
      ${r ? `<button class="btn primary" data-act="tnext">Câu tiếp →</button><button class="btn ghost" data-act="tretry">Làm lại câu này</button>`
          : `<button class="btn primary" data-act="tgrade">Chấm điểm</button><button class="btn ghost" data-act="tclear">Xoá</button><button class="btn ghost" data-act="thint">Gợi ý</button>`}
    </div>
    ${r ? resultHTML(item, r) : ""}`;
  const inp = $("#tin");
  inp.addEventListener("input", (e) => (tInput = e.target.value));
  inp.addEventListener("keydown", (e) => { if (e.key === "Enter") ACT.tgrade(); });
}

function resultHTML(item, r) {
  const diff = r.ops.map((o) => o.t === "same" ? esc(o.c) : `<span class="${o.t}">${esc(o.c)}</span>`).join("");
  return `
    <div class="task">
      <div class="score">
        <span class="num" style="color:${r.score >= 80 ? "var(--ok)" : "var(--red)"}">${r.score}</span>
        <div><b>${r.exact ? "Hoàn hảo! 太棒了!" : r.score >= 80 ? "Gần đúng rồi!" : "Cần sửa thêm"}</b><br><span class="muted">điểm / 100</span></div>
        ${speakBtn(item.answers[0])}
      </div>
      ${r.exact ? "" : `<h3 style="margin-top:16px">So sánh bài làm</h3><div class="diff">${diff}</div>
        <div class="legend"><span><i style="background:var(--ok)"></i>chữ còn thiếu</span><span><i style="background:var(--red)"></i>chữ thừa / sai</span></div>
        <h3 style="margin-top:16px">Giải thích lỗi</h3><ul class="errors">${r.errors.map((e) => `<li>${esc(e)}</li>`).join("")}</ul>`}
      <h3 style="margin-top:16px">Đáp án được chấp nhận</h3>
      <div class="ex-list">${item.answers.map((a, i) => `
        <div class="sent"><div><span class="hz">${esc(a)}</span><span class="py">${esc(item.py?.[i] || "")}</span>${i === 0 ? `<span class="vi">${esc(item.vi)}</span>` : ""}</div>${speakBtn(a)}</div>`).join("")}</div>
    </div>`;
}

ACT.tadd = (b) => { tInput += b.dataset.w; $("#tin").value = tInput; };
ACT.tclear = () => { tInput = ""; drawTranslate(); };
ACT.thint = () => { tHint = true; drawTranslate(); };
ACT.tretry = () => { tResult = null; tInput = ""; tHint = false; drawTranslate(); };
ACT.tnext = () => { tPos++; tResult = null; tInput = ""; tHint = false; drawTranslate(); };
ACT.tgrade = () => {
  if (!norm(tInput)) return toast("Bạn chưa nhập câu trả lời");
  const items = L().translate, item = items[tOrder[tPos % items.length]];
  tResult = grade(item, tInput);
  logActivity("tr", tResult.score);
  state.history.unshift({ d: today(), vi: item.vi, s: tResult.score });
  state.history = state.history.slice(0, 50);
  save();
  drawTranslate();
};

// --- 7c. Dịch Trung → Việt: chấm theo "ý chính" ---
let zOrder = [], zPos = 0, zInput = "", zResult = null, zHidePy = false;
// Chuẩn hoá tiếng Việt: chữ thường, bỏ dấu câu, gộp khoảng trắng
const normVi = (s) => " " + s.normalize("NFC").toLowerCase().replace(/[.,!?;:"“”'‘’()…\-–—]/g, " ").replace(/\s+/g, " ").trim() + " ";
const plainVi = (s) => strip(normVi(s));          // bỏ luôn dấu thanh: chấp nhận gõ không dấu
function gradeZv(item, raw) {
  const u = normVi(raw), up = plainVi(raw);
  const exact = item.vi.some((v) => normVi(v) === u || plainVi(v) === up);
  const has = (alt) => u.includes(" " + normVi(alt).trim() + " ") || u.includes(normVi(alt).trim()) || up.includes(plainVi(alt).trim());
  const missing = item.keys.filter((group) => !group.some(has));
  const score = exact ? 100 : Math.round(((item.keys.length - missing.length) / item.keys.length) * 100);
  const notes = missing.map((g) => `Còn thiếu ý “${g[0]}”${g.length > 1 ? ` (hoặc: ${g.slice(1).map((x) => "“" + x + "”").join(", ")})` : ""}.`);
  if (!exact && !missing.length) notes.push("Đủ các ý chính! So sánh với bản dịch mẫu để câu tự nhiên hơn.");
  if (/[a-z]/i.test(raw) && !/[\u0300-\u036fđĐ]/.test(raw.normalize("NFD"))) notes.push("Bạn đang gõ không dấu — app vẫn chấm được, nhưng nên tập gõ có dấu.");
  return { score, exact, notes };
}
function drawZv() {
  const items = L().zhvi, item = items[zOrder[zPos % items.length]], r = zResult;
  $("#pbox").innerHTML = `
    <div class="row" style="justify-content:space-between"><p class="muted" style="margin:0">Câu ${(zPos % items.length) + 1}/${items.length} · Dịch sang tiếng Việt</p>
      <label class="check muted" style="font-size:14px"><input type="checkbox" id="zhidepy" ${zHidePy ? "checked" : ""}> Ẩn pinyin (thử thách)</label></div>
    <div class="zv-q">
      <div><span class="hz zv-zh">${esc(item.zh)}</span>${zHidePy && !r ? "" : `<span class="py zv-py">${esc(item.py)}</span>`}</div>
      <div class="row">${speakBtn(item.zh)}${slowBtn(item.zh)}</div>
    </div>
    <textarea id="zin" class="answer-vi" rows="2" placeholder="Gõ câu tiếng Việt…" ${r ? "disabled" : ""}>${esc(zInput)}</textarea>
    <div class="row" style="margin-top:14px">
      ${r ? `<button class="btn primary" data-act="znext">Câu tiếp →</button><button class="btn ghost" data-act="zretry">Làm lại câu này</button>`
          : `<button class="btn primary" data-act="zgrade">Chấm điểm</button><button class="btn ghost" data-act="zshow">Xem đáp án</button>`}
    </div>
    ${r ? `<div class="task">
      <div class="score"><span class="num" style="color:${r.score >= 80 ? "var(--ok)" : "var(--red)"}">${r.score}</span>
        <div><b>${r.exact ? "Hoàn hảo!" : r.score >= 80 ? "Đạt ý rồi!" : r.score === 0 && r.shown ? "Đáp án" : "Cần thêm ý"}</b><br><span class="muted">điểm / 100</span></div></div>
      ${r.notes.length ? `<h3 style="margin-top:16px">Nhận xét</h3><ul class="errors">${r.notes.map((n) => `<li>${esc(n)}</li>`).join("")}</ul>` : ""}
      <h3 style="margin-top:16px">Bản dịch mẫu</h3>
      <div class="ex-list">${item.vi.map((v) => `<div class="sent"><div><span class="vi" style="color:var(--ink);font-size:18px">${esc(v)}</span></div></div>`).join("")}</div>
    </div>` : ""}`;
  const t = $("#zin");
  t.addEventListener("input", (e) => (zInput = e.target.value));
  t.addEventListener("keydown", (e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); ACT.zgrade(); } });
  $("#zhidepy").addEventListener("change", (e) => { zHidePy = e.target.checked; drawZv(); });
}
const zItem = () => L().zhvi[zOrder[zPos % L().zhvi.length]];
ACT.zgrade = () => {
  if (!zInput.trim()) return toast("Bạn chưa nhập câu trả lời");
  zResult = gradeZv(zItem(), zInput);
  logActivity("tr", zResult.score);
  state.history.unshift({ d: today(), vi: zItem().zh, s: zResult.score });
  state.history = state.history.slice(0, 50);
  save();
  drawZv();
};
ACT.zshow = () => { zResult = { score: 0, exact: false, shown: true, notes: [] }; drawZv(); };
ACT.znext = () => { zPos++; zResult = null; zInput = ""; drawZv(); if (vset.auto) speak(zItem().zh); };
ACT.zretry = () => { zResult = null; zInput = ""; drawZv(); };

// Ôn từ có 4 dạng: chữ → nghĩa, nghĩa → chữ, nghe → chọn từ, điền từ vào câu ví dụ
let qType = "mean";
const Q_TYPES = [["mean", "Chữ → Nghĩa"], ["hz", "Nghĩa → Chữ"], ["listen", "🔊 Nghe → Chọn từ"], ["fill", "Điền từ vào câu"]];
function newQuiz() {
  const words = L().vocab;
  let w = null;
  for (let t = 0; t < 30; t++) {                      // dạng "điền từ" cần câu ví dụ có chứa từ đó
    w = words[Math.floor(Math.random() * words.length)];
    if (qType !== "fill" || (w.ex && w.ex.h.includes(w.h))) break;
  }
  const fillOk = qType === "fill" && w.ex && w.ex.h.includes(w.h);
  const type = qType === "fill" && !fillOk ? "mean" : qType;
  // Đáp án nhiễu: ưu tiên từ cùng số chữ (khó đoán hơn), không trùng nghĩa / không trùng chữ
  const pool = words.filter((x) => x !== w && x.v !== w.v && x.h !== w.h);
  const same = shuffle(pool.filter((x) => x.h.length === w.h.length));
  const others = (same.length >= 3 ? same : same.concat(shuffle(pool))).slice(0, 3);
  quiz = { w, type, opts: shuffle([w, ...others]), pick: null };
}
function quizAsk() {
  const { w, type } = quiz;
  if (type === "hz") return `<p class="muted" style="margin:0 0 10px;text-align:center">Chọn chữ Hán có nghĩa là:</p>
    <p class="prompt" style="text-align:center;font-size:26px;margin:8px 0 18px">${esc(w.v)}</p>`;
  if (type === "listen") return `<p class="muted" style="margin:0 0 10px;text-align:center">Nghe và chọn từ bạn nghe được</p>
    <div class="row" style="justify-content:center;margin-bottom:18px"><button class="btn primary" data-act="speak" data-say="${esc(w.h)}">🔊 Nghe</button>${slowBtn(w.h)}</div>`;
  if (type === "fill") {
    const blank = w.ex.h.replace(w.h, `<span class="q-blank">${"＿".repeat(w.h.length)}</span>`);
    return `<p class="muted" style="margin:0 0 10px;text-align:center">Chọn từ điền vào chỗ trống</p>
      <p class="hz q-fill">${blank.split(/(<span[^>]*>.*?<\/span>)/).map((x) => x.startsWith("<span") ? x : esc(x)).join("")}</p>
      <p class="muted" style="text-align:center;margin:0 0 16px">${esc(w.ex.v)}</p>`;
  }
  return `<p class="muted" style="margin:0 0 10px;text-align:center">Chữ này nghĩa là gì?</p>
    <div class="tian ${sizeClass(w.h)}"><span class="hz">${esc(w.h)}</span></div>
    <div class="word" style="margin-bottom:16px"><span class="py" style="font-size:24px">${esc(w.p)}</span></div>`;
}
function drawQuiz() {
  if (!quiz) newQuiz();
  const { w, opts, pick, type } = quiz;
  const showHz = type !== "mean";                     // các dạng còn lại: lựa chọn là chữ Hán
  $("#pbox").innerHTML = `
    <div class="chips" style="justify-content:center;margin-bottom:14px">${Q_TYPES.map(([k, t]) => `<button class="chip ${qType === k ? "on" : ""}" data-act="qtype" data-k="${k}">${t}</button>`).join("")}</div>
    ${quizAsk()}
    <div class="opts grid2" style="gap:10px">${opts.map((o, j) => `
      <button class="${pick !== null && o === w ? "right" : ""} ${pick === j && o !== w ? "wrong" : ""} ${showHz ? "hz q-hzopt" : ""}" style="font-size:${showHz ? 24 : 18}px" data-act="qpick" data-j="${j}" ${pick !== null ? "disabled" : ""}>${esc(showHz ? o.h : o.v)}${showHz && pick !== null ? `<small class="py">${esc(o.p)} · ${esc(o.v)}</small>` : ""}</button>`).join("")}</div>
    <div class="row" style="margin-top:14px;justify-content:center">${type === "listen" && pick === null ? "" : speakBtn(w.h) + slowBtn(w.h)}<button class="btn primary" data-act="qnext">Câu tiếp →</button></div>
    ${pick !== null ? `<div class="feedback ${opts[pick] === w ? "good" : "bad"}"><b>${opts[pick] === w ? "Đúng rồi!" : "Chưa đúng."}</b>
      <p style="margin:4px 0"><span class="hz" style="font-size:20px">${esc(w.h)}</span> <span class="py">${esc(w.p)}</span> — ${esc(w.v)}</p>
      ${w.ex ? exRow(w.ex, "margin-top:6px") : ""}</div>` : ""}`;
  if (type === "listen" && pick === null && !quiz.said) { quiz.said = true; speak(w.h); }
}
ACT.qtype = (b) => { qType = b.dataset.k; newQuiz(); drawQuiz(); };
ACT.qpick = (b) => {
  quiz.pick = Number(b.dataset.j);
  const ok = quiz.opts[quiz.pick] === quiz.w;
  missMark(quiz.w.h, !ok);                          // ghi vào sổ "từ hay sai" (đúng thì trừ bớt)
  if (ok) logActivity("ex");
  speak(quiz.w.h); drawQuiz();
};
ACT.qnext = () => { newQuiz(); drawQuiz(); if (vset.auto && quiz.type !== "listen") speak(quiz.w.h); };

// ---------- 7d. TRANG DỊCH ĐOẠN VĂN (giống Google Dịch) ----------
// Dịch máy: MyMemory (miễn phí, không cần khoá; ~5.000 ký tự/ngày cho mỗi địa chỉ IP).
// Pinyin: thư viện pinyin-pro, chỉ tải khi mở trang Dịch lần đầu (import động).
const MM_URL = "https://api.mymemory.translated.net/get";
const PINYIN_URL = "https://cdn.jsdelivr.net/npm/pinyin-pro@3.26.0/+esm";
const DKEY = "hnht-dich";
let dDir = "vi-zh", dText = "", dOut = null, dBusy = false, dErr = "";
let dHist = [];
try { dHist = JSON.parse(localStorage.getItem(DKEY) || "[]"); } catch (e) {}
let pinyinFn = null, pinyinTried = false;
async function loadPinyin() {
  if (pinyinTried) return pinyinFn;
  pinyinTried = true;
  try { pinyinFn = (await import(PINYIN_URL)).pinyin; } catch (e) { pinyinFn = null; }
  return pinyinFn;
}
const toPinyin = (zh) => (pinyinFn ? pinyinFn(zh, { nonZh: "consecutive" }) : "");
// Câu ví dụ HSK 3–4 không ghi sẵn pinyin → tạo tự động (khi thư viện pinyin đã tải xong).
const exPy = (ex) => ex.p || toPinyin(ex.h);
function exRow(ex, style = "") {
  return `<div class="sent ex-row"${style ? ` style="${style}"` : ""}><div><span class="hz">${esc(ex.h)}</span><span class="py">${esc(exPy(ex))}</span><span class="vi">${esc(ex.v)}</span></div>${speakBtn(ex.h)}</div>`;
}

// Cắt đoạn văn thành từng câu (mỗi lần gửi tối đa ~200 ký tự cho dịch vụ)
function splitChunks(text, max = 200) {
  const parts = text.replace(/\r/g, "").match(/[^。！？.!?\n]+[。！？.!?]*|\n+/g) || [];
  const out = [];
  for (let p of parts) {
    if (/^\n+$/.test(p)) { out.push("\n"); continue; }
    p = p.trim(); if (!p) continue;
    while (p.length > max) {                      // câu quá dài: cắt ở dấu phẩy/khoảng trắng gần nhất
      let cut = Math.max(p.lastIndexOf("，", max), p.lastIndexOf(",", max), p.lastIndexOf(" ", max));
      if (cut < max / 2) cut = max;
      out.push(p.slice(0, cut + 1).trim()); p = p.slice(cut + 1).trim();
    }
    if (p) out.push(p);
  }
  return out;
}
const decodeHtml = (s) => new DOMParser().parseFromString(s, "text/html").documentElement.textContent;
async function mmTranslate(q, pair) {
  const r = await fetch(`${MM_URL}?q=${encodeURIComponent(q)}&langpair=${encodeURIComponent(pair)}`);
  if (!r.ok) throw { code: r.status === 429 ? "quota" : "http" };
  const j = await r.json();
  const t = (j.responseData && j.responseData.translatedText) || "";
  if (j.quotaFinished || /MYMEMORY WARNING|USED ALL AVAILABLE FREE/i.test(t)) throw { code: "quota" };
  if (String(j.responseStatus) !== "200") throw { code: "api" };
  return decodeHtml(t);
}

RENDER.dich = () => {
  const fromZh = dDir === "zh-vi";
  $("#page-dich").innerHTML = `
    ${dichTabs("dich")}
    <h1>Dịch đoạn văn</h1>
    <p class="muted">Dịch tiếng Việt ⇄ tiếng Trung, có pinyin và giọng đọc cho phần tiếng Trung. Nhấn Ctrl + Enter để dịch nhanh.</p>
    <div class="dich">
      <div class="card dpane">
        <div class="dhead"><b>${fromZh ? "Tiếng Trung" : "Tiếng Việt"}</b><span class="muted" id="dcount">${dText.length}/1000</span></div>
        <textarea id="dsrc" maxlength="1000" lang="${fromZh ? "zh" : "vi"}" placeholder="${fromZh ? "粘贴中文文本…（Dán đoạn tiếng Trung vào đây）" : "Nhập hoặc dán đoạn văn tiếng Việt…"}">${esc(dText)}</textarea>
        <div class="row">
          <button class="btn primary" data-act="dgo" ${dBusy ? "disabled" : ""}>${dBusy ? "Đang dịch…" : "Dịch"}</button>
          <button class="btn ghost" data-act="dclear">Xoá</button>
          ${fromZh && dText.trim() ? speakBtn(dText.slice(0, 300)) : ""}
        </div>
      </div>
      <button class="dswap" data-act="dswap" aria-label="Đổi chiều dịch" title="Đổi chiều dịch">⇄</button>
      <div class="card dpane">
        <div class="dhead"><b>${fromZh ? "Tiếng Việt" : "Tiếng Trung"}</b>
          ${dOut && dOut.length ? `<button class="btn ghost sm" data-act="dcopy">Sao chép</button>` : ""}</div>
        <div id="dout" class="dout">${dOutHTML()}</div>
      </div>
    </div>
    <p class="muted" style="font-size:14px;margin-top:12px">Bản dịch máy bằng dịch vụ MyMemory (miễn phí, khoảng 5.000 ký tự mỗi ngày trên mỗi mạng internet). Kết quả có thể chưa đúng ngữ pháp, hãy dùng để tham khảo.</p>
    ${dHist.length ? `<div class="section-title"><h2>Dịch gần đây</h2><button class="btn ghost sm" data-act="dhclear">Xoá lịch sử</button></div>
      <div class="hist">${dHist.map((h, i) => `<div class="dh" data-act="dhpick" data-i="${i}" role="button" tabindex="0"><span>${esc(h.src.slice(0, 80))}${h.src.length > 80 ? "…" : ""}</span><span class="muted" style="white-space:nowrap">${h.dir === "vi-zh" ? "Việt → Trung" : "Trung → Việt"}</span></div>`).join("")}</div>` : ""}`;
  const t = $("#dsrc");
  t.addEventListener("input", (e) => { dText = e.target.value; $("#dcount").textContent = dText.length + "/1000"; });
  t.addEventListener("keydown", (e) => { if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) ACT.dgo(); });
  loadPinyin().then((fn) => { if (fn && dOut && !$("#page-dich").hidden) $("#dout").innerHTML = dOutHTML(); });
};
function dOutHTML() {
  if (dErr) return `<div class="feedback bad"><p>${esc(dErr)}</p></div>`;
  if (dBusy) return `<p class="muted">Đang dịch…</p>`;
  if (!dOut) return `<p class="muted">Bản dịch sẽ hiện ở đây.</p>`;
  return dOut.map((c) => {
    if (c.br) return `<div class="dbr"></div>`;
    const zh = dDir === "vi-zh" ? c.out : c.src, vi = dDir === "vi-zh" ? c.src : c.out;
    const py = toPinyin(zh);
    return `<div class="dline">
      <div>${dDir === "vi-zh"
        ? `<span class="hz dzh">${esc(zh)}</span>${py ? `<span class="py">${esc(py)}</span>` : ""}`
        : `<span class="dvi">${esc(vi)}</span><span class="hz dzh-s">${esc(zh)}</span>${py ? `<span class="py">${esc(py)}</span>` : ""}`}</div>
      ${speakBtn(zh)}</div>`;
  }).join("");
}
ACT.dgo = async () => {
  const text = dText.trim();
  if (!text || dBusy) return;
  dBusy = true; dErr = ""; RENDER.dich();
  const pair = dDir === "vi-zh" ? "vi|zh-CN" : "zh-CN|vi";
  try {
    const chunks = splitChunks(text), res = [];
    for (const c of chunks) res.push(c === "\n" ? { br: true } : { src: c, out: await mmTranslate(c, pair) });
    dOut = res;
    dHist = [{ dir: dDir, src: text, out: res }, ...dHist.filter((h) => h.src !== text)].slice(0, 10);
    try { localStorage.setItem(DKEY, JSON.stringify(dHist)); } catch (e) {}
    logActivity("tr");
  } catch (e) {
    dOut = null;
    dErr = e && e.code === "quota" ? "Đã hết lượt dịch miễn phí hôm nay của mạng này (khoảng 5.000 ký tự). Hãy thử lại vào ngày mai."
      : "Không kết nối được dịch vụ dịch. Kiểm tra mạng rồi thử lại.";
  }
  dBusy = false; await loadPinyin(); RENDER.dich();
};
ACT.dswap = () => {
  dDir = dDir === "vi-zh" ? "zh-vi" : "vi-zh";
  if (dOut && dOut.length) dText = dOut.map((c) => (c.br ? "\n" : c.out)).join(dDir === "zh-vi" ? "" : " ").replace(/ ?\n ?/g, "\n");
  dOut = null; dErr = ""; RENDER.dich();
};
ACT.dclear = () => { dText = ""; dOut = null; dErr = ""; RENDER.dich(); };
ACT.dcopy = async () => {
  const txt = dOut.map((c) => (c.br ? "\n" : c.out)).join(dDir === "vi-zh" ? "" : " ");
  try { await navigator.clipboard.writeText(txt); toast("Đã sao chép bản dịch"); } catch (e) { toast("Không sao chép được, hãy bôi đen để copy"); }
};
ACT.dhpick = (b) => { const h = dHist[Number(b.dataset.i)]; dDir = h.dir; dText = h.src; dOut = h.out; dErr = ""; RENDER.dich(); window.scrollTo(0, 0); };
ACT.dhclear = () => { dHist = []; try { localStorage.removeItem(DKEY); } catch (e) {} RENDER.dich(); };

// ---------- 7d-2. VẼ CHỮ ĐỂ TRA & LUYỆN VIẾT (trang #ve, nằm trong mục Dịch) ----------
// Giống hanziwu.com: vẽ chữ Hán vào ô → máy đoán chữ → bấm chọn → xem pinyin, nghĩa, thứ tự nét → tập viết.
// - Nhận dạng chữ viết tay: dịch vụ Google Input Tools (miễn phí, không cần khoá, cần mạng).
// - Thứ tự nét & chấm nét khi tập viết: thư viện Hanzi Writer (đã dùng ở phần Phân tích chữ, xem loadHZW).
const HWR_URL = "https://inputtools.google.com/request?ime=handwriting&app=translate&dbg=0&cs=1&oe=UTF-8";
const VEKEY = "hnht-ve";                     // chữ đã luyện gần đây (lưu trong máy)
let veStrokes = [];                         // các nét đã vẽ: [[xs], [ys], [ts]] (toạ độ 0..1)
let veCands = [], veBusy = false, veErr = "", veTok = 0, veTimer = null;
let veWord = "", veChar = "", veMode = "", veW = null, veInfo = "";
let veLog = [];
try { veLog = JSON.parse(localStorage.getItem(VEKEY) || "[]"); } catch (e) {}

// Thanh chuyển giữa 2 phần của mục Dịch
function dichTabs(cur) {
  return `<div class="ptabs" role="tablist">
    <a href="#dich" role="tab" class="${cur === "dich" ? "on" : ""}"><span class="hz">译</span> Dịch đoạn văn</a>
    <a href="#ve" role="tab" class="${cur === "ve" ? "on" : ""}"><span class="hz">写</span> Vẽ chữ & luyện viết</a></div>`;
}

RENDER.ve = () => {
  $("#page-ve").innerHTML = `
    ${dichTabs("ve")}
    <h1>Vẽ chữ & luyện viết</h1>
    <p class="muted">Gặp chữ Hán mà không biết đọc? Vẽ chữ đó vào ô bên dưới để tra pinyin, nghĩa và thứ tự nét, rồi tập viết cho nhớ.</p>
    <div class="ve-grid">
      <div class="card ve-left">
        <div class="dhead"><b>Vẽ chữ để tra</b><span class="muted" id="vestat" style="font-size:14px"></span></div>
        <div class="ve-pad tian"><canvas id="vecv" aria-label="Ô vẽ chữ Hán: dùng chuột hoặc ngón tay vẽ một chữ"></canvas>
          <span class="ve-ph muted" id="veph">Vẽ 1 chữ vào đây</span></div>
        <div class="row" style="justify-content:center">
          <button class="btn sm ghost" data-act="veundo">↶ Hoàn tác nét</button>
          <button class="btn sm ghost" data-act="vepadclear">✕ Xoá ô vẽ</button>
        </div>
        <div id="vecands" class="ve-cands" aria-live="polite"></div>
        <div class="ve-wordbox">
          <label for="veword"><b>Chữ / từ đã chọn</b> <span class="muted" style="font-size:13px">(có thể gõ thêm)</span></label>
          <div class="row" style="flex-wrap:nowrap">
            <input type="text" id="veword" lang="zh" class="hz" value="${esc(veWord)}" autocomplete="off" placeholder="Bấm chữ máy đoán để thêm vào đây" style="flex:1;min-width:0">
            <button class="icon-btn" data-act="vewordclear" aria-label="Xoá chữ đã chọn" title="Xoá">✕</button>
          </div>
          <div id="vewordbtns"></div>
        </div>
      </div>
      <div class="card ve-right" id="veinfo"></div>
    </div>
    <div id="velog"></div>`;
  veSetupPad();
  veDrawCands(); veDrawWord(); veDrawInfo(); veDrawLog();
  const wi = $("#veword");
  wi.addEventListener("input", (e) => { veWord = e.target.value; veDrawWord(); });
  loadPinyin().then(() => { if (!$("#page-ve").hidden) veDrawInfo(true); });
};

// --- Ô vẽ ---
function veSetupPad() {
  const cv = $("#vecv"); if (!cv) return;
  const ctx = cv.getContext("2d");
  const fit = () => {
    const r = cv.getBoundingClientRect(), dpr = window.devicePixelRatio || 1;
    if (!r.width) return;
    cv.width = Math.round(r.width * dpr); cv.height = Math.round(r.height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    veRedraw();
  };
  let cur = null;
  const pt = (e) => { const r = cv.getBoundingClientRect(); return [Math.min(1, Math.max(0, (e.clientX - r.left) / r.width)), Math.min(1, Math.max(0, (e.clientY - r.top) / r.height))]; };
  cv.addEventListener("pointerdown", (e) => {
    if (e.button > 0) return;
    e.preventDefault();
    cv.setPointerCapture(e.pointerId);
    const [x, y] = pt(e);
    cur = [[x], [y], [Date.now()]];
    veStrokes.push(cur);
    clearTimeout(veTimer);
    $("#veph").hidden = true;
    veRedraw();
  });
  cv.addEventListener("pointermove", (e) => {
    if (!cur) return;
    const [x, y] = pt(e), n = cur[0].length - 1;
    if (Math.hypot(x - cur[0][n], y - cur[1][n]) < 0.004) return;   // bỏ điểm quá sát nhau
    cur[0].push(x); cur[1].push(y); cur[2].push(Date.now());
    veRedraw();
  });
  const end = () => { if (!cur) return; cur = null; clearTimeout(veTimer); veTimer = setTimeout(veRecognize, 300); };
  cv.addEventListener("pointerup", end);
  cv.addEventListener("pointercancel", end);
  veSetupPad.fit = fit;
  fit();
}
window.addEventListener("resize", () => { if (!$("#page-ve").hidden && veSetupPad.fit) veSetupPad.fit(); });

function veRedraw() {
  const cv = $("#vecv"); if (!cv) return;
  const ctx = cv.getContext("2d"), w = cv.clientWidth, h = cv.clientHeight;
  ctx.clearRect(0, 0, w, h);
  ctx.strokeStyle = getComputedStyle(cv).color;
  ctx.lineWidth = Math.max(4, w * 0.032);
  ctx.lineCap = "round"; ctx.lineJoin = "round";
  for (const [xs, ys] of veStrokes) {
    ctx.beginPath();
    ctx.moveTo(xs[0] * w, ys[0] * h);
    if (xs.length === 1) ctx.lineTo(xs[0] * w + 0.1, ys[0] * h + 0.1);   // chấm
    for (let i = 1; i < xs.length; i++) ctx.lineTo(xs[i] * w, ys[i] * h);
    ctx.stroke();
  }
  const ph = $("#veph"); if (ph) ph.hidden = veStrokes.length > 0;
  const st = $("#vestat"); if (st) st.textContent = veStrokes.length ? `${veStrokes.length} nét` : "";
}

async function veRecognize() {
  if (!veStrokes.length) { veCands = []; veErr = ""; veDrawCands(); return; }
  const tok = ++veTok, S = 400;                       // gửi toạ độ theo khung 400×400
  const ink = veStrokes.map(([xs, ys, ts]) => [xs.map((v) => Math.round(v * S)), ys.map((v) => Math.round(v * S)), ts.map((t) => t - veStrokes[0][2][0])]);
  veBusy = true; veDrawCands();
  try {
    const r = await fetch(HWR_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body: JSON.stringify({ options: "enable_pre_space", requests: [{ writing_guide: { writing_area_width: S, writing_area_height: S }, ink, language: "zh_CN" }] })
    });
    if (!r.ok) throw new Error("http");
    const j = await r.json();
    if (tok !== veTok) return;                        // đã vẽ thêm nét mới: bỏ kết quả cũ
    if (j[0] !== "SUCCESS") throw new Error("api");
    const list = ((j[1] && j[1][0] && j[1][0][1]) || []).map((s) => s.trim()).filter((s) => s && isZh(s));
    veCands = [...new Set(list)].slice(0, 12);
    veErr = veCands.length ? "" : "Chưa đoán ra chữ. Vẽ rõ hơn hoặc thêm nét nhé.";
  } catch (e) {
    if (tok !== veTok) return;
    veCands = [];
    veErr = navigator.onLine === false ? "Đang mất mạng: cần internet để nhận dạng chữ vẽ tay." : "Không kết nối được dịch vụ nhận dạng chữ. Thử lại sau giây lát.";
  }
  veBusy = false; veDrawCands();
}
function veDrawCands() {
  const box = $("#vecands"); if (!box) return;
  if (!veStrokes.length) { box.innerHTML = `<p class="muted ve-hint">Mẹo: viết đúng thứ tự nét (trên → dưới, trái → phải) thì máy đoán chuẩn hơn.</p>`; return; }
  if (veErr && !veBusy) { box.innerHTML = `<p class="feedback bad" style="margin:0">${esc(veErr)}</p>`; return; }
  if (!veCands.length) { box.innerHTML = `<p class="muted ve-hint">Đang đoán chữ…</p>`; return; }
  box.innerHTML = `<div class="muted" style="font-size:13px;margin-bottom:6px">Có phải chữ này? Bấm để chọn${veBusy ? " · đang cập nhật…" : ""}</div>
    <div class="ve-cand-list">${veCands.map((c, i) => `<button class="ve-cand hz${i === 0 ? " first" : ""}" data-act="vepick" data-c="${esc(c)}">${esc(c)}</button>`).join("")}</div>`;
}
ACT.vepick = (b) => {
  const c = b.dataset.c;
  veWord = (veWord + c).slice(-20);
  const wi = $("#veword"); if (wi) wi.value = veWord;
  veStrokes = []; veCands = []; veErr = ""; veTok++;
  veRedraw(); veDrawCands(); veDrawWord();
  veSelect([...c].find(isZh));
};
ACT.veundo = () => { veStrokes.pop(); veTok++; veRedraw(); clearTimeout(veTimer); veTimer = setTimeout(veRecognize, 200); if (!veStrokes.length) { veCands = []; veErr = ""; veDrawCands(); } };
ACT.vepadclear = () => { veStrokes = []; veCands = []; veErr = ""; veTok++; veRedraw(); veDrawCands(); };
ACT.vewordclear = () => { veWord = ""; const wi = $("#veword"); if (wi) { wi.value = ""; wi.focus(); } veDrawWord(); };

// --- Ô "chữ / từ đã chọn": bấm từng chữ để luyện viết; tra từ điển hoặc dịch cả cụm ---
function veDrawWord() {
  const box = $("#vewordbtns"); if (!box) return;
  const chars = [...veWord].filter(isZh), q = veWord.trim();
  box.innerHTML = chars.length ? `
    <div class="chips ve-wchars">${chars.map((c) => `<button class="chip hz ${c === veChar ? "on" : ""}" data-act="vesel" data-c="${esc(c)}" title="Xem và luyện viết chữ ${esc(c)}">${esc(c)}</button>`).join("")}</div>
    <div class="row" style="margin-top:8px">
      <button class="btn sm" data-act="vedict">📖 Tra từ điển</button>
      <button class="btn sm ghost" data-act="vetrans">译 Dịch sang tiếng Việt</button>
      ${speakBtn(q)}
    </div>` : "";
}
ACT.vesel = (b) => veSelect(b.dataset.c);
ACT.vedict = () => {
  dictQ = veWord.trim(); location.hash = "#home";
  setTimeout(() => { const d = document.querySelector(".dict"); if (d) d.scrollIntoView({ behavior: "smooth", block: "start" }); }, 80);
};
ACT.vetrans = () => { dText = veWord.trim(); dDir = "zh-vi"; dOut = null; dErr = ""; location.hash = "#dich"; setTimeout(() => ACT.dgo(), 50); };

// --- Thông tin chữ + luyện viết ---
function veSelect(c) {
  if (!c) return;
  veChar = c; veMode = ""; veInfo = "";
  veDrawWord(); veDrawInfo();
  if (window.innerWidth <= 820) { const el = $("#veinfo"); if (el) el.scrollIntoView({ behavior: "smooth", block: "start" }); }
}
function veDrawInfo(keepWriter) {
  const box = $("#veinfo"); if (!box) return;
  if (!veChar) {
    box.innerHTML = `<div class="ve-empty">
      <div class="tian"><span class="hz muted" style="opacity:.35">写</span></div>
      <p class="muted">Vẽ một chữ rồi bấm chọn, hoặc luyện một chữ bất kỳ trong ${esc(L().name)}.</p>
      <button class="btn primary" data-act="verand">🎲 Luyện chữ ngẫu nhiên</button></div>`;
    return;
  }
  const c = veChar;
  if (keepWriter && $("#vepy")) { $("#vepy").textContent = charPy(c); return; }   // chỉ cập nhật pinyin khi thư viện vừa tải xong
  if (!DICT) buildDict();
  const self = DICT.find((e) => e.h === c) || DICT.find((e) => e.h === c + c);
  const words = DICT.filter((e) => e.h.includes(c) && e.h !== c).sort((a, b) => a.h.length - b.h.length).slice(0, 10);
  const best = veLog.find((x) => x.c === c);
  box.innerHTML = `
    <div class="az-title ve-title"><span class="hz">${esc(c)}</span><div><span class="py" id="vepy" style="font-size:22px">${esc(charPy(c))}</span>
      <div><b>${self ? esc(self.v) : `<span class="muted">Chưa có trong từ vựng HSK của app</span>`}</b>${self && self.h !== c ? ` <span class="muted">(trong từ <span class="hz">${esc(self.h)}</span>)</span>` : ""}</div></div>${speakBtn(c)}</div>
    <div class="ve-practice">
      <div class="ve-wr-wrap">
        <div class="tian ve-writer" id="vew"></div>
        <div class="ve-status" id="vestatus" aria-live="polite">${esc(veInfo)}</div>
      </div>
      <div class="ve-modes">
        <button class="btn sm ${veMode === "anim" ? "primary" : ""}" data-act="vemode" data-m="anim">▶ Xem thứ tự nét</button>
        <button class="btn sm ${veMode === "trace" ? "primary" : ""}" data-act="vemode" data-m="trace">✍ Viết theo mẫu</button>
        <button class="btn sm ${veMode === "recall" ? "primary" : ""}" data-act="vemode" data-m="recall">🧠 Viết thuộc lòng</button>
        <button class="btn sm ghost" data-act="vemode" data-m="">↺ Làm lại</button>
        <p class="muted ve-modetip">${veMode === "trace" ? "Tô theo nét mờ, từng nét một. Sai 3 lần máy sẽ gợi ý." : veMode === "recall" ? "Không có nét mờ: tự nhớ và viết. Sai 2 lần máy sẽ gợi ý." : "Xem cách viết trước, sau đó tập <b>viết theo mẫu</b> rồi <b>viết thuộc lòng</b>."}</p>
        ${best ? `<p class="muted" style="font-size:13px;margin:0">Lần gần nhất: ${best.m === 0 ? "viết đúng hết ✓" : `sai ${best.m} nét`}</p>` : ""}
      </div>
    </div>
    ${words.length ? `<div class="az-row" style="margin-top:14px"><span class="az-k">Từ có chữ này</span><div class="az-words">${words.map((w) => `<button class="chip" data-act="veword" data-h="${esc(w.h)}" title="${esc(w.p)}"><span class="hz">${esc(w.h)}</span> ${esc(w.v)}</button>`).join("")}</div></div>` : ""}
    <div class="row" style="margin-top:14px">
      <button class="btn sm ghost" data-act="veanalyze">🔍 Phân tích cấu tạo chữ</button>
      <button class="btn sm ghost" data-act="verand">🎲 Chữ ngẫu nhiên</button>
    </div>`;
  veMakeWriter(c);
}
function veMakeWriter(c) {
  const el = $("#vew"); if (!el) return;
  el.innerHTML = `<span class="muted" style="font-size:14px">Đang tải nét chữ…</span>`;
  loadHZW().then((HW) => {
    if (!$("#vew") || veChar !== c) return;
    el.innerHTML = "";
    const dark = document.documentElement.dataset.theme === "dark" || (document.documentElement.dataset.theme !== "light" && matchMedia("(prefers-color-scheme: dark)").matches);
    const size = Math.round(el.getBoundingClientRect().width) || 240;
    veW = HW.create(el, c, {
      width: size, height: size, padding: Math.round(size * 0.06), showOutline: true, showCharacter: veMode === "",
      strokeColor: dark ? "#f3e9de" : "#231a15", radicalColor: dark ? "#ff6d50" : "#c23a22",
      outlineColor: dark ? "#3a2e27" : "#e8dccb", highlightColor: "#e3ad3a", drawingColor: dark ? "#ff6d50" : "#c23a22",
      drawingWidth: Math.max(14, size * 0.07), delayBetweenStrokes: 260, strokeAnimationSpeed: 1,
      onLoadCharDataSuccess: (d) => {
        veW.nStrokes = d.strokes.length;
        if (!veInfo) veStat(`${d.strokes.length} nét · phần màu đỏ là bộ thủ`);
        veStartMode();
      },
      onLoadCharDataError: () => { el.innerHTML = `<span class="hz" style="font-size:${Math.round(size * 0.6)}px">${esc(c)}</span>`; veStat("Chưa có dữ liệu nét cho chữ này."); }
    });
  }).catch(() => { el.innerHTML = `<span class="hz" style="font-size:150px">${esc(c)}</span>`; veStat("Không tải được thư viện nét chữ (cần mạng)."); });
}
const veStat = (t) => { veInfo = t; const s = $("#vestatus"); if (s) s.textContent = t; };
function veStartMode() {
  if (!veW) return;
  const n = veW.nStrokes || 0;
  if (veMode === "anim") { veW.showCharacter(); veW.animateCharacter({ onComplete: () => veStat(`${n} nét · bấm "Viết theo mẫu" để tập`) }); return; }
  if (veMode === "trace" || veMode === "recall") {
    if (veMode === "recall") veW.hideOutline(); else veW.showOutline();
    veStat(`Viết nét 1/${n}`);
    veW.quiz({
      showHintAfterMisses: veMode === "recall" ? 2 : 3,
      highlightOnComplete: true,
      onCorrectStroke: (d) => veStat(d.strokesRemaining ? `Đúng! Viết nét ${d.strokeNum + 2}/${n}` : "Đúng!"),
      onMistake: (d) => veStat(`Chưa đúng nét ${d.strokeNum + 1}, thử lại (sai ${d.totalMistakes} lần)`),
      onComplete: (r) => {
        const m = r.totalMistakes;
        veStat(m ? `Xong! Sai ${m} lần. Viết lại cho nhớ nhé.` : "Tuyệt vời! Viết đúng hết các nét 加油!");
        if (veMode === "recall") veW.showOutline();
        veLog = [{ c: veChar, m, t: Date.now() }, ...veLog.filter((x) => x.c !== veChar)].slice(0, 30);
        try { localStorage.setItem(VEKEY, JSON.stringify(veLog)); } catch (e) {}
        logActivity("ex");
        veDrawLog();
      }
    });
  }
}
ACT.vemode = (b) => {
  veMode = b.dataset.m; veInfo = "";
  if (veW && veW.cancelQuiz) try { veW.cancelQuiz(); } catch (e) {}
  veDrawInfo();
};
ACT.veword = (b) => {
  veWord = b.dataset.h; const wi = $("#veword"); if (wi) wi.value = veWord;
  veDrawWord();
};
ACT.veanalyze = () => {
  azQ = veChar; azSel = 0; azMsg = ""; location.hash = "#home";
  setTimeout(() => { const a = $("#analyze"); if (a) a.scrollIntoView({ behavior: "smooth", block: "start" }); }, 80);
};
ACT.verand = () => {
  const chars = [...new Set(L().vocab.flatMap((w) => [...w.h].filter(isZh)))];
  if (!chars.length) return;
  let c; do { c = chars[Math.floor(Math.random() * chars.length)]; } while (chars.length > 1 && c === veChar);
  veSelect(c);
};
ACT.velogpick = (b) => { veSelect(b.dataset.c); window.scrollTo({ top: 0, behavior: "smooth" }); };
ACT.velogclear = () => { veLog = []; try { localStorage.removeItem(VEKEY); } catch (e) {} veDrawLog(); };
function veDrawLog() {
  const box = $("#velog"); if (!box) return;
  box.innerHTML = veLog.length ? `<div class="section-title"><h2>Chữ đã luyện gần đây</h2><button class="btn ghost sm" data-act="velogclear">Xoá</button></div>
    <div class="ve-log">${veLog.map((x) => `<button class="ve-logc ${x.m ? "" : "ok"}" data-act="velogpick" data-c="${esc(x.c)}" title="${x.m ? `Sai ${x.m} lần` : "Viết đúng hết"}"><span class="hz">${esc(x.c)}</span><small>${x.m ? `sai ${x.m}` : "✓"}</small></button>`).join("")}</div>` : "";
}

// ---------- 7e. LUYỆN ĐỌC ----------
// Bài đọc nằm trong js/data-luyendoc.js (biến READINGS). Pinyin tạo tự động bằng pinyin-pro (xem 7d).
let rLv = "3.0-1", rOpen = null, rShowPy = true, rShowVi = false, rPlaying = -1;
const rReveal = {}, rAns = {};
const READ = () => window.READINGS || [];
const READ_LEVELS = ["3.0-1", "3.0-2", "3.0-3", "3.0-4", "3.0-5", "3.0-6"];
const lvShort = (k) => (HSK[k] ? HSK[k].name.replace(" · chuẩn 3.0", "") : k);

RENDER.doc = () => {
  if (rOpen) return drawReading();
  const list = READ().filter((r) => r.lv === rLv);
  $("#page-doc").innerHTML = `
    <h1>Luyện tập</h1>${practiceTabs("doc")}
    <p class="muted">Đọc đoạn văn theo cấp độ. Bấm vào một câu để nghe, bật/tắt pinyin và bản dịch, rồi trả lời câu hỏi đọc hiểu.</p>
    <div class="chips" style="margin-bottom:16px">${READ_LEVELS.map((k) => `<button class="chip ${k === rLv ? "on" : ""}" data-act="rlv" data-k="${k}">${esc(lvShort(k))} <span class="cnt">${READ().filter((r) => r.lv === k).length}</span></button>`).join("")}</div>
    <div class="grid3">${list.map((r) => `
      <button class="card rcard" data-act="ropen" data-id="${esc(r.id)}">
        <span class="hz rt">${esc(r.title)}</span>
        <span class="rv">${esc(r.vi)}</span>
        <span class="muted" style="font-size:14px">${r.lines.length} câu · ${r.qs.length} câu hỏi</span>
        ${state.readDone[r.id] ? `<span class="badge">✓ Đã đọc</span>` : ""}
      </button>`).join("") || `<p class="muted">Chưa có bài cho cấp này.</p>`}</div>`;
  loadPinyin();   // tải sẵn pinyin để mở bài là có ngay
};

function drawReading() {
  const r = READ().find((x) => x.id === rOpen);
  if (!r) { rOpen = null; return RENDER.doc(); }
  const ans = rAns[r.id] || (rAns[r.id] = {});
  const done = Object.keys(ans).length === r.qs.length;
  $("#page-doc").innerHTML = `
    <button class="btn ghost sm" data-act="rback">← Danh sách bài</button>
    <div class="rhead">
      <div><span class="badge red">${esc(lvShort(r.lv))}</span>
        <h1 class="hz" style="margin:8px 0 0">${esc(r.title)}</h1>
        <p class="muted" style="margin:0">${esc(r.vi)}</p></div>
      <div class="row">
        <button class="btn primary" data-act="rplay">${rPlaying >= 0 ? "■ Dừng" : "▶ Nghe cả bài"}</button>
        <label class="check"><input type="checkbox" id="rpy" ${rShowPy ? "checked" : ""}> Pinyin</label>
        <label class="check"><input type="checkbox" id="rvi" ${rShowVi ? "checked" : ""}> Bản dịch</label>
      </div>
    </div>
    <div class="card rtext">${r.lines.map(([zh, vi], i) => `
      <div class="rline ${rPlaying === i ? "now" : ""}" data-act="rsay" data-i="${i}" role="button" tabindex="0" title="Bấm để nghe câu này">
        <span class="hz rzh">${esc(zh)}</span>
        ${rShowPy && pinyinFn ? `<span class="py">${esc(toPinyin(zh))}</span>` : ""}
        ${rShowVi || rReveal[r.id + ":" + i] ? `<span class="vi">${esc(vi)}</span>` : `<span class="rhint" data-act="rrev" data-i="${i}">Xem nghĩa</span>`}
      </div>`).join("")}</div>
    ${rShowPy && !pinyinFn ? `<p class="muted" style="font-size:14px">Đang tải pinyin… (cần kết nối mạng)</p>` : ""}
    <h2 style="margin-top:28px">Câu hỏi đọc hiểu</h2>
    <div class="stack">${r.qs.map((q, k) => {
      const pick = ans[k], has = pick !== undefined;
      return `<div class="card"><p style="margin:0 0 10px"><b>${k + 1}.</b> ${esc(q.q)}</p>
        <div class="opts">${q.o.map((o, j) => `<button class="${has && j === q.a ? "right" : ""} ${has && j === pick && j !== q.a ? "wrong" : ""}" style="font-size:17px" data-act="rq" data-k="${k}" data-j="${j}" ${has ? "disabled" : ""}>${esc(o)}</button>`).join("")}</div></div>`;
    }).join("")}</div>
    ${done ? `<div class="feedback good" style="margin-top:16px"><b>Hoàn thành bài đọc!</b><p>Bạn trả lời đúng ${r.qs.filter((q, k) => ans[k] === q.a).length}/${r.qs.length} câu.</p></div>` : ""}`;
  $("#rpy").addEventListener("change", (e) => { rShowPy = e.target.checked; drawReading(); });
  $("#rvi").addEventListener("change", (e) => { rShowVi = e.target.checked; drawReading(); });
  if (!pinyinFn) loadPinyin().then((fn) => { if (fn && rOpen && !$("#page-doc").hidden) drawReading(); });
}

// Đọc cả bài: đọc lần lượt từng câu, câu đang đọc được tô sáng
function stopRead() { if (rPlaying >= 0) { rPlaying = -1; try { speechSynthesis.cancel(); } catch (e) {} } }
function playFrom(r, i) {
  if (i >= r.lines.length || rOpen !== r.id) { rPlaying = -1; if (rOpen === r.id) drawReading(); return; }
  rPlaying = i; drawReading();
  const u = new SpeechSynthesisUtterance(r.lines[i][0]);
  const v = currentVoice();
  if (v) { u.voice = v; u.lang = v.lang; } else u.lang = "zh-CN";
  u.rate = vset.rate;
  u.onend = () => { if (rPlaying === i) playFrom(r, i + 1); };
  u.onerror = () => { if (rPlaying === i) { rPlaying = -1; drawReading(); } };
  speechSynthesis.speak(u);
}
ACT.rplay = () => {
  if (!hasTTS) return toast("Trình duyệt này chưa hỗ trợ đọc. Hãy dùng Chrome hoặc Edge.");
  if (rPlaying >= 0) { stopRead(); drawReading(); return; }
  speechSynthesis.cancel();
  playFrom(READ().find((x) => x.id === rOpen), 0);
};
ACT.rlv = (b) => { rLv = b.dataset.k; RENDER.doc(); };
ACT.ropen = (b) => { rOpen = b.dataset.id; stopRead(); drawReading(); window.scrollTo(0, 0); };
ACT.rback = () => { stopRead(); rOpen = null; RENDER.doc(); window.scrollTo(0, 0); };
ACT.rsay = (b) => { stopRead(); const r = READ().find((x) => x.id === rOpen); speak(r.lines[Number(b.dataset.i)][0]); drawReading(); };
ACT.rrev = (b) => { rReveal[rOpen + ":" + b.dataset.i] = true; drawReading(); };
ACT.rq = (b) => {
  const r = READ().find((x) => x.id === rOpen), k = Number(b.dataset.k), j = Number(b.dataset.j);
  const ans = rAns[r.id];
  ans[k] = j;
  if (j === r.qs[k].a) logActivity("ex");
  if (Object.keys(ans).length === r.qs.length && !state.readDone[r.id]) { state.readDone[r.id] = today(); save(); toast("Đã hoàn thành bài: " + r.vi); }
  drawReading();
};

// ---------- 7g. LUYỆN NÓI (口试) — nghe giọng đọc, đọc theo, chấm điểm phát âm ----------
// Dữ liệu câu nằm trong js/data-khaushi.js. Chấm điểm dùng nhận dạng giọng nói của trình duyệt
// (Chrome/Edge): so chữ Hán nghe được với câu gốc, đếm số chữ khớp theo đúng thứ tự (LCS).
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
let ksSet = 0, ksShowPy = true, ksShowVi = true, ksHide = false, ksPlay = -1, ksRec = null, ksRecIdx = -1;
const ksOpen = {};                                      // câu nào đang được bấm "Hiện chữ" (khi ẩn chữ)
const ksRes = {};                                       // kết quả chấm lần gần nhất của từng câu
const KS = () => (window.KOUSHI || [])[ksSet];
const zhOnly = (t) => [...t].filter((c) => isZh(c));

function ksSay(text, rate, onend) {
  if (!hasTTS) { toast("Trình duyệt này chưa hỗ trợ đọc. Hãy dùng Chrome hoặc Edge."); return; }
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text), v = currentVoice();
  u.lang = v ? v.lang : "zh-CN"; if (v) u.voice = v;
  u.rate = rate;
  u.onend = () => onend && onend();
  speechSynthesis.speak(u);
}
function ksStop() {
  ksWrongToken++;
  if (ksPlay >= 0) { ksPlay = -1; try { speechSynthesis.cancel(); } catch (e) {} }
  if (ksRec) { try { ksRec.abort(); } catch (e) {} ksRec = null; ksRecIdx = -1; }
}
function ksPlayFrom(i) {                                 // đọc lần lượt từng câu, câu đang đọc được tô sáng
  const set = KS();
  if (i >= set.lines.length) { ksPlay = -1; drawKs(); return; }
  ksPlay = i; drawKs();
  const el = document.querySelector(`.ks-item[data-i="${i}"]`);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "center" });
  ksSay(set.lines[i][0], vset.rate, () => { if (ksPlay === i) setTimeout(() => ksPlay === i && ksPlayFrom(i + 1), 700); });
}
// So câu nói với câu gốc: trả về điểm % và danh sách chữ khớp / thiếu để tô màu
function ksScore(target, heard) {
  const a = zhOnly(target), b = zhOnly(heard);
  const dp = Array.from({ length: a.length + 1 }, () => Array(b.length + 1).fill(0));
  for (let i = a.length - 1; i >= 0; i--) for (let j = b.length - 1; j >= 0; j--)
    dp[i][j] = a[i] === b[j] ? dp[i + 1][j + 1] + 1 : Math.max(dp[i + 1][j], dp[i][j + 1]);
  const hit = new Set(); let i = 0, j = 0;
  while (i < a.length && j < b.length) {
    if (a[i] === b[j]) { hit.add(i); i++; j++; } else if (dp[i + 1][j] >= dp[i][j + 1]) i++; else j++;
  }
  const extra = Math.max(0, b.length - hit.size);           // chữ nói thừa cũng trừ điểm nhẹ
  const score = a.length ? Math.max(0, Math.round((hit.size - extra * 0.5) / a.length * 100)) : 0;
  return { score, hit };
}
function ksMarked(target, hit) {                           // chữ đọc đúng màu xanh, chữ bị thiếu/sai màu đỏ
  let k = -1;
  return [...target].map((c) => {
    if (!isZh(c)) return esc(c);
    const ok = hit.has(++k);
    return ok ? `<span class="ok">${esc(c)}</span>`
      : `<span class="miss" data-act="kswsay" data-w="${esc(ksWordAt(target, k))}" title="Bấm để nghe lại">${esc(c)}</span>`;
  }).join("");
}

// Chọn giọng đọc ngay trong phần Luyện nói (dùng chung cài đặt với trang Tiến độ)
const FEMALE = /xiaoxiao|xiaoyi|xiaohan|xiaomo|xiaochen|xiaoxuan|xiaorui|xiaoshuang|xiaomeng|xiaoqiu|xiaoyan|huihui|tingting|yaoyao|meijia|sinji|hsiaochen|hsiaoyu|hiugaai|female|女/i;
const MALE = /yunxi|yunjian|yunyang|yunye|yunze|yunfeng|yunhao|kangkang|yunjhe|wanlung|male|男/i;
const voiceTag = (v) => (FEMALE.test(v.name) ? "nữ" : MALE.test(v.name) ? "nam" : "") ;
const voiceRegion = (v) => (/TW/i.test(v.lang) ? "Đài Loan" : /HK/i.test(v.lang) ? "Hồng Kông" : "Phổ thông");
function ksVoiceHTML() {
  if (!hasTTS) return `<p class="muted" style="margin:10px 0 0;font-size:14px">Trình duyệt này không hỗ trợ giọng đọc. Hãy dùng Chrome hoặc Edge.</p>`;
  const list = zhVoices(), cur = currentVoice();
  if (!list.length) return `<p class="muted" style="margin:10px 0 0;font-size:14px">Máy chưa có giọng tiếng Trung. Mở web bằng Microsoft Edge (có giọng AI Xiaoxiao) hoặc Google Chrome. Xem hướng dẫn cài thêm giọng ở trang Tiến độ.</p>`;
  return `<div class="ks-voice">
    <label>🔊 Giọng đọc
      <select id="ksvoice" aria-label="Chọn giọng đọc">${list.map((v) => {
        const tag = [voiceTag(v), voiceRegion(v)].filter(Boolean).join(" · ");
        return `<option value="${esc(v.voiceURI)}" ${cur && v.voiceURI === cur.voiceURI ? "selected" : ""}>${isAIVoice(v) ? "★ " : ""}${esc(v.name.replace(/^Microsoft\s+|\s+Online \(Natural\).*$/g, ""))}${tag ? " (" + tag + ")" : ""}</option>`;
      }).join("")}</select></label>
    <label>Tốc độ <b id="ksrate-l">${vset.rate.toFixed(2)}×</b>
      <input type="range" id="ksrate" min="0.5" max="1.3" step="0.05" value="${vset.rate}" aria-label="Tốc độ đọc"></label>
    <button class="btn sm ghost" data-act="kstry">▶ Thử giọng</button>
    <span class="muted" style="font-size:13px">★ = giọng AI tự nhiên · ${list.length} giọng trên máy này</span>
  </div>`;
}
ACT.kstry = () => { ksStop(); ksSay("你好，我们一起练习口语吧。", vset.rate); };
if (hasTTS) speechSynthesis.addEventListener("voiceschanged", () => { if ($("#page-noi") && !$("#page-noi").hidden) drawKs(); });

// ----- Nghe lại các từ đọc sai -----
// Tách câu thành từ (ghép theo từ điển của app, ưu tiên từ dài nhất), rồi lấy các từ có chữ bị tô đỏ.
let DSET = null;
function ksWords(target) {
  if (!DSET) { if (!DICT) buildDict(); DSET = new Set(DICT.map((e) => e.h)); }
  const a = zhOnly(target), out = [];
  let i = 0;
  while (i < a.length) {
    let len = Math.min(4, a.length - i);
    while (len > 1 && !DSET.has(a.slice(i, i + len).join(""))) len--;
    out.push({ w: a.slice(i, i + len).join(""), start: i, end: i + len });
    i += len;
  }
  return out;
}
const ksWordAt = (target, k) => {
  const words = ksWords(target), n = words.findIndex((x) => k >= x.start && k < x.end);
  if (n < 0) return zhOnly(target)[k];
  const x = words[n];
  return x.w.length === 1 && LIGHT.has(x.w) && n > 0 ? words[n - 1].w + x.w : x.w;
};
// Chữ thanh nhẹ (们, 了, 吧…) đọc riêng một mình dễ sai giọng → ghép với từ đứng trước để nghe tự nhiên
const LIGHT = new Set([..."们了的吗吧呢啊着过地得么子"]);
function ksWrongList(target, hit) {
  const words = ksWords(target), seen = new Set(), out = [];
  words.forEach((x, n) => {
    let bad = false;
    for (let k = x.start; k < x.end; k++) if (!hit.has(k)) bad = true;
    if (!bad) return;
    const w = x.w.length === 1 && LIGHT.has(x.w) && n > 0 ? words[n - 1].w + x.w : x.w;
    if (!seen.has(w)) { seen.add(w); out.push(w); }
  });
  return out;
}
const wordPy = (w) => { if (!DICT) buildDict(); const d = DICT.find((e) => e.h === w); return d ? d.p : (pinyinFn ? toPinyin(w) : ""); };
function ksWrongHTML(target, r, i) {
  const list = ksWrongList(target, r.hit);
  if (!list.length) return "";
  return `<div class="ks-wrong">
    <span>Từ cần luyện lại:</span>
    ${list.map((w) => `<button class="ks-wchip" data-act="kswsay" data-w="${esc(w)}" title="Nghe chậm"><span class="hz">${esc(w)}</span><small>${esc(wordPy(w))}</small></button>`).join("")}
    <button class="btn sm" data-act="kswrong" data-i="${i}">🔁 Nghe lại các từ sai</button>
  </div>`;
}
let ksWrongToken = 0;
function ksPlayWrong(i) {                                  // đọc chậm lần lượt từng từ sai, mỗi từ 2 lần
  const set = KS(), r = ksRes[i]; if (!r) return;
  const list = ksWrongList(set.lines[i][0], r.hit); if (!list.length) return;
  const queue = list.flatMap((w) => [w, w]);
  const token = ++ksWrongToken;
  const slow = Math.max(0.4, vset.rate - 0.3);
  const next = (n) => {
    if (token !== ksWrongToken || n >= queue.length) return;
    ksSay(queue[n], slow, () => setTimeout(() => next(n + 1), n % 2 ? 700 : 350));
  };
  next(0);
}
ACT.kswsay = (b) => { ksWrongToken++; ksStop(); ksSay(b.dataset.w, Math.max(0.4, vset.rate - 0.3)); };
ACT.kswrong = (b) => { ksStop(); ksPlayWrong(+b.dataset.i); };

RENDER.noi = () => {
  const sets = window.KOUSHI || [];
  $("#page-noi").innerHTML = `
    <h1>Luyện tập</h1>${practiceTabs("noi")}
    <div class="row" style="margin-bottom:12px">
      ${sets.length > 1 ? `<div class="chips">${sets.map((x, i) => `<button class="chip ${i === ksSet ? "on" : ""}" data-act="ksset" data-i="${i}">${esc(x.title)}</button>`).join("")}</div>` : ""}
    </div>
    <div class="card ks-bar" id="ksbar"></div>
    <div id="kslist" class="ks-list"></div>`;
  drawKs();
};
function drawKs() {
  const set = KS(); if (!set || !$("#kslist")) return;
  const best = state.ksBest[set.id] || {};
  const done = Object.values(best).filter((v) => v >= 80).length;
  $("#ksbar").innerHTML = `
    <div class="ks-top"><div><h2 style="margin:0"><span class="hz">${esc(set.title)}</span></h2>
      <p class="muted" style="margin:4px 0 0">${esc(set.note || "")} · đã đọc đạt (≥ 80 điểm): <b>${done}/${set.lines.length}</b></p></div>
      <button class="btn ${ksPlay >= 0 ? "" : "primary"}" data-act="ksall">${ksPlay >= 0 ? "■ Dừng" : "▶ Nghe cả bài"}</button></div>
    <div class="ks-opts">
      <label><input type="checkbox" data-ks="py" ${ksShowPy ? "checked" : ""}> Pinyin</label>
      <label><input type="checkbox" data-ks="vi" ${ksShowVi ? "checked" : ""}> Nghĩa tiếng Việt</label>
      <label><input type="checkbox" data-ks="hide" ${ksHide ? "checked" : ""}> Ẩn chữ (nghe rồi nhắc lại)</label>
    </div>
    ${ksVoiceHTML()}
    ${SR ? `<p class="muted" style="margin:8px 0 0;font-size:14px">🎤 Bấm <b>Đọc theo</b> rồi nói câu đó vào micro, app sẽ chấm xem bạn đọc đúng bao nhiêu chữ.</p>`
         : `<p class="muted" style="margin:8px 0 0;font-size:14px">Trình duyệt này chưa hỗ trợ chấm điểm giọng nói. Dùng Chrome hoặc Edge để bật nút 🎤 Đọc theo.</p>`}`;
  $("#ksbar").querySelectorAll("[data-ks]").forEach((cb) => cb.addEventListener("change", () => {
    const k = cb.dataset.ks;
    if (k === "py") ksShowPy = cb.checked; else if (k === "vi") ksShowVi = cb.checked; else ksHide = cb.checked;
    drawKs();
  }));
  const vs = $("#ksvoice");
  if (vs) vs.addEventListener("change", () => { vset.uri = vs.value; saveVoice(); drawKs(); ksSay("你好，我们一起练习口语吧。", vset.rate); });
  const vr = $("#ksrate");
  if (vr) vr.addEventListener("input", () => { vset.rate = Number(vr.value); saveVoice(); $("#ksrate-l").textContent = vset.rate.toFixed(2) + "×"; });
  $("#kslist").innerHTML = set.lines.map(([zh, py, vi], i) => {
    const hidden = ksHide && !ksOpen[i];
    const r = ksRes[i], b = best[i];
    return `<div class="ks-item card ${ksPlay === i ? "playing" : ""}" data-i="${i}">
      <span class="ks-no">${i + 1}</span>
      <div class="ks-text">
        ${hidden ? `<button class="linkbtn" data-act="ksshow" data-i="${i}">👁 Hiện chữ</button>`
          : `<div class="hz ks-zh">${r ? ksMarked(zh, r.hit) : esc(zh)}</div>
             ${ksShowPy ? `<div class="py">${esc(py)}</div>` : ""}
             ${ksShowVi ? `<div class="vi muted">${esc(vi)}</div>` : ""}`}
        ${r ? `<div class="ks-res ${r.score >= 80 ? "good" : r.score >= 50 ? "mid" : "bad"}">
            <b>${r.score} điểm</b> · ${r.score >= 90 ? "Rất tốt! 太棒了!" : r.score >= 80 ? "Tốt lắm!" : r.score >= 50 ? "Khá rồi, chú ý các chữ màu đỏ." : "Thử lại nhé, nghe mẫu trước rồi đọc chậm."}
            <span class="muted">· App nghe được: <span class="hz">${esc(r.heard || "(không nghe rõ)")}</span></span>
            ${ksWrongHTML(zh, r, i)}</div>` : ""}
      </div>
      <div class="ks-btns">
        <button class="icon-btn" data-act="kssay" data-i="${i}" title="Nghe" aria-label="Nghe câu ${i + 1}">${SPEAK}</button>
        <button class="icon-btn slow" data-act="ksslow" data-i="${i}" title="Nghe chậm" aria-label="Nghe chậm câu ${i + 1}">Chậm</button>
        ${SR ? `<button class="btn sm ${ksRecIdx === i ? "rec" : ""}" data-act="ksrec" data-i="${i}">${ksRecIdx === i ? "● Đang nghe…" : "🎤 Đọc theo"}</button>` : ""}
        ${b != null ? `<span class="badge ${b >= 80 ? "" : "gold"}" title="Điểm cao nhất">★ ${b}</span>` : ""}
      </div>
    </div>`;
  }).join("");
}
ACT.ksset = (b) => { ksStop(); ksSet = Number(b.dataset.i); RENDER.noi(); };
ACT.ksall = () => { if (ksPlay >= 0) { ksStop(); drawKs(); } else ksPlayFrom(0); };
ACT.kssay = (b) => { ksStop(); ksSay(KS().lines[+b.dataset.i][0], vset.rate); };
ACT.ksslow = (b) => { ksStop(); ksSay(KS().lines[+b.dataset.i][0], Math.max(0.4, vset.rate - 0.35)); };
ACT.ksshow = (b) => { ksOpen[+b.dataset.i] = true; drawKs(); };
ACT.ksrec = (b) => {
  const i = +b.dataset.i;
  if (ksRecIdx === i) { ksStop(); drawKs(); return; }        // bấm lần nữa để huỷ
  ksStop();
  const rec = new SR();
  rec.lang = "zh-CN"; rec.interimResults = false; rec.maxAlternatives = 5;
  ksRec = rec; ksRecIdx = i; drawKs();
  const target = KS().lines[i][0];
  rec.onresult = (e) => {
    let bestR = null;
    for (const alt of e.results[0]) {                         // chọn cách nghe khớp câu gốc nhất
      const r = ksScore(target, alt.transcript);
      if (!bestR || r.score > bestR.score) bestR = { ...r, heard: alt.transcript };
    }
    ksRes[i] = bestR;
    const set = KS(); state.ksBest[set.id] = state.ksBest[set.id] || {};
    if ((state.ksBest[set.id][i] ?? -1) < bestR.score) { state.ksBest[set.id][i] = bestR.score; save(); }
    logActivity("ex");
  };
  rec.onerror = (e) => {
    toast(e.error === "not-allowed" ? "Bạn cần cho phép trình duyệt dùng micro." : e.error === "no-speech" ? "Không nghe thấy tiếng, hãy nói to hơn." : "Không nhận dạng được giọng nói (cần kết nối mạng).");
  };
  rec.onend = () => {
    if (ksRec === rec) { ksRec = null; ksRecIdx = -1; }
    drawKs();                                               // không tự đọc: bấm vào từ sai mới nghe
  };
  try { rec.start(); } catch (e) { ksRec = null; ksRecIdx = -1; drawKs(); }
};

// ---------- 7h. SHADOWING — nghe câu mẫu rồi nhại lại ngay, máy chấm điểm từng câu ----------
// Dữ liệu bài nằm trong js/data-shadowing.js. 3 bước: ① Nghe hiểu (chỉ nghe, có chữ + nghĩa)
// ② Nhại có chữ ③ Nhại không chữ (chữ chỉ hiện sau khi chấm). Ở bước ②③ app tự chạy vòng:
// đọc câu → bật micro → chấm → sang câu sau (câu dưới mức đạt sẽ được lặp lại tối đa 2 lần).
const shLvNum = () => { const l = String(state.level); return l.startsWith("3.0-") ? +l.slice(4) : +l || 1; };
let shLevel = 0, shId = "", shStep = 2, shCur = 0, shRunning = false, shPhase = "", shRec = null, shToken = 0;
let shTwice = false, shRetry = true, shShowPy = true, shShowVi = true, shTries = 0;
let shSrc = "hsk", shTier = "so", shRole = "all";            // shSrc: "hsk" = bài theo cấp, "pod" = podcast
const shRes = {};                                          // kết quả lần gần nhất của từng câu (theo bài)
const SH_TIERS = [["so", "Sơ cấp · HSK 1–2"], ["trung", "Trung cấp · HSK 3–4"], ["cao", "Cao cấp · HSK 5–6"]];
const HOSTS = () => window.PODCAST_HOSTS || { A: "A", B: "B" };
// Podcast được đổi về cùng dạng với bài shadowing: lines = [chữ Hán, pinyin, nghĩa, người nói]
const podLesson = (x) => x && ({ id: x.id, title: x.title, vi: x.vi, ep: x.ep, pod: true, lines: x.lines.map(([spk, zh, py, vi]) => [zh, py, vi, spk]) });
const shList = () => shSrc === "pod" ? (window.PODCASTS || []).filter((x) => x.tier === shTier).map(podLesson)
  : (window.SHADOWING || []).filter((x) => x.level === shLevel);
let shCache = null;
const SHL = () => {
  if (shCache && shCache.id === shId) return shCache;
  const raw = (window.SHADOWING || []).find((x) => x.id === shId);
  return (shCache = raw || podLesson((window.PODCASTS || []).find((x) => x.id === shId)));
};
// Podcast: 小美 đọc giọng nữ, 大伟 đọc giọng nam (nếu máy có đủ giọng), còn lại dùng giọng đang chọn
function shVoiceFor(spk) {
  if (!spk || !hasTTS) return currentVoice();
  const list = zhVoices().filter((v) => /CN|zh$/i.test(v.lang) || !/TW|HK/i.test(v.lang));
  const re = spk === "A" ? FEMALE : MALE;
  return list.find((v) => re.test(v.name) && isAIVoice(v)) || list.find((v) => re.test(v.name)) || currentVoice();
}
function shSay(i, rate, onend) {
  const line = SHL().lines[i];
  if (!line[3]) return ksSay(line[0], rate, onend);
  if (!hasTTS) return;
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(line[0]), v = shVoiceFor(line[3]);
  u.lang = v ? v.lang : "zh-CN"; if (v) u.voice = v;
  u.rate = rate;
  u.onend = () => onend && onend();
  speechSynthesis.speak(u);
}
const SH_PASS = 75;

function shStop() {
  shToken++; shRunning = false; shPhase = "";
  try { speechSynthesis.cancel(); } catch (e) {}
  if (shRec) { try { shRec.abort(); } catch (e) {} shRec = null; }
}
function shSaveBest(i, score) {
  state.shBest[shId] = state.shBest[shId] || {};
  if ((state.shBest[shId][i] ?? -1) < score) { state.shBest[shId][i] = score; save(); }
}
// Đọc mẫu (1 hoặc 2 lần) rồi gọi done
function shModel(i, token, done) {
  shPhase = "listen"; drawSh();
  const twice = shTwice && !shOther(i);
  shSay(i, vset.rate, () => {
    if (token !== shToken) return;
    if (!twice) return done();
    setTimeout(() => token === shToken && shSay(i, vset.rate, () => token === shToken && done()), 500);
  });
}
// Bật micro nghe người học nhại lại câu i
function shListen(i, token, done) {
  const target = SHL().lines[i][0];
  if (!SR) {                                               // không có nhận dạng giọng: chừa thời gian để tự nhại
    shPhase = "speak"; drawSh();
    setTimeout(() => token === shToken && done(null), 1200 + zhOnly(target).length * 380);
    return;
  }
  const rec = new SR();
  rec.lang = "zh-CN"; rec.interimResults = false; rec.maxAlternatives = 5;
  shRec = rec; shPhase = "speak"; drawSh();
  let got = null, err = "";
  rec.onresult = (e) => {
    for (const alt of e.results[0]) {
      const r = ksScore(target, alt.transcript);
      if (!got || r.score > got.score) got = { ...r, heard: alt.transcript };
    }
  };
  rec.onerror = (e) => { err = e.error; };
  rec.onend = () => {
    if (shRec === rec) shRec = null;
    if (token !== shToken) return;
    if (!got && err && err !== "no-speech") {
      toast(err === "not-allowed" ? "Bạn cần cho phép trình duyệt dùng micro." : "Không nhận dạng được giọng nói (cần kết nối mạng).");
      shStop(); drawSh(); return;
    }
    done(got || { score: 0, hit: new Set(), heard: "" });
  };
  try { rec.start(); } catch (e) { shStop(); drawSh(); }
}
// Nhập vai trong podcast: câu của người kia chỉ nghe, không bật micro
const shOther = (i) => { const l = SHL(); return l.pod && shRole !== "all" && l.lines[i][3] !== shRole; };
// Một lượt cho câu i; auto = true thì tự chạy tiếp các câu sau
function shTurn(i, auto) {
  const lesson = SHL(); if (!lesson) return;
  if (i >= lesson.lines.length) { shStop(); shCur = 0; drawSh(); toast("Xong cả bài! 太棒了! Bấm ▶ để luyện lại."); return; }
  if (i !== shCur) shTries = 0;
  shCur = i;
  const token = shToken;
  const el = document.querySelector(`.sh-item[data-i="${i}"]`);
  if (el && auto) el.scrollIntoView({ behavior: "smooth", block: "nearest" });
  shModel(i, token, () => {
    if (shStep === 1 || (auto && shOther(i))) {             // bước ① hoặc lời của vai kia: chỉ nghe rồi sang câu sau
      shPhase = "";
      if (auto) setTimeout(() => token === shToken && shTurn(i + 1, true), shStep === 1 ? 900 : 400); else { shRunning = false; drawSh(); }
      return;
    }
    shListen(i, token, (r) => {
      if (r) { shRes[shId + ":" + i] = r; shSaveBest(i, r.score); logActivity("ex"); }
      shPhase = "done"; drawSh();
      if (!auto) { shRunning = false; drawSh(); return; }
      if (r && !r.heard) { shStop(); drawSh(); toast("Không nghe thấy tiếng nên app tạm dừng. Bấm ▶ để tiếp tục."); return; }
      const again = r && shRetry && r.score < SH_PASS && shTries < 2;
      if (again) shTries++;
      setTimeout(() => token === shToken && shTurn(again ? i : i + 1, true), 1400);
    });
  });
}

RENDER.shadow = () => {
  if (!shLevel) shLevel = Math.min(6, Math.max(1, shLvNum()));
  const list = shList();
  if (!list.find((x) => x.id === shId)) { shStop(); shId = list[0]?.id || ""; shCur = 0; }
  const pod = shSrc === "pod";
  $("#page-shadow").innerHTML = `
    <h1>Luyện tập</h1>${practiceTabs("shadow")}
    <div class="card sh-intro">
      <div class="sh-src" role="tablist">
        <button class="${pod ? "" : "on"}" data-act="shsrc" data-s="hsk">📚 Bài theo cấp HSK 1–6</button>
        <button class="${pod ? "on" : ""}" data-act="shsrc" data-s="pod">🎙 Podcast</button>
      </div>
      <p style="margin:12px 0 0">${pod
        ? `<b>Podcast</b>: hội thoại giữa hai người dẫn <b class="hz">${esc(HOSTS().A)}</b> (nữ) và <b class="hz">${esc(HOSTS().B)}</b> (nam) theo chủ đề đời sống. Nghe cả tập ở bước ①, rồi nhại từng câu hoặc <b>nhập vai</b> một người dẫn. <span class="muted">Kịch bản do app biên soạn, đọc bằng giọng máy.</span>`
        : `<b>Shadowing</b> là nghe câu mẫu rồi <b>nhại lại ngay</b>, giống hệt cả âm, thanh điệu và nhịp. Luyện đều 10–15 phút mỗi ngày giúp nói trôi chảy và nghe nhạy hơn.`}</p>
      <div class="chips" style="margin-top:12px">${pod
        ? SH_TIERS.map(([k, t]) => `<button class="chip ${k === shTier ? "on" : ""}" data-act="shtier" data-k="${k}">${t} <span class="cnt">${(window.PODCASTS || []).filter((x) => x.tier === k).length}</span></button>`).join("")
        : [1, 2, 3, 4, 5, 6].map((n) => `<button class="chip ${n === shLevel ? "on" : ""}" data-act="shlv" data-n="${n}">HSK ${n}</button>`).join("")}</div>
      <div class="sh-lessons" id="shlessons"></div>
    </div>
    <div class="card sh-bar" id="shbar"></div>
    <div id="shlist" class="ks-list"></div>`;
  drawSh();
};
function shVoiceHTML() {                                     // dùng lại khung chọn giọng của Luyện nói, đổi id cho khỏi trùng
  return ksVoiceHTML().replace('id="ksvoice"', 'id="shvoice"').replace('id="ksrate-l"', 'id="shrate-l"').replace('id="ksrate"', 'id="shrate"');
}
function drawSh() {
  const lesson = SHL(); if (!lesson || !$("#shlist")) return;
  $("#shlessons").innerHTML = shList().map((x) => {
    const best = state.shBest[x.id] || {}, ok = Object.values(best).filter((v) => v >= SH_PASS).length;
    return `<button class="sh-lesson ${x.id === shId ? "on" : ""}" data-act="shpick" data-id="${x.id}">
      ${x.pod ? `<small class="sh-ep">🎙 Tập ${x.ep}</small>` : ""}<span class="hz">${esc(x.title)}</span><small>${esc(x.vi)} · đạt ${ok}/${x.lines.length}${ok === x.lines.length ? " ✓" : ""}</small></button>`;
  }).join("");
  const step = (n, t, d) => `<button class="sh-step ${shStep === n ? "on" : ""}" data-act="shstep" data-n="${n}"><b>${n}</b><span>${t}<small>${d}</small></span></button>`;
  const phaseTxt = shPhase === "listen" ? "🔊 Nghe mẫu…" : shPhase === "speak" ? (SR ? "🎤 Đến lượt bạn — nhại lại ngay!" : "🗣 Đến lượt bạn — nhại lại!") : shPhase === "done" ? "✓ Đã chấm, chuẩn bị câu tiếp…" : "";
  $("#shbar").innerHTML = `
    <div class="sh-steps">
      ${step(1, "Nghe hiểu", "Nghe cả bài, xem chữ và nghĩa")}
      ${step(2, "Nhại có chữ", "Nghe câu → nhại lại → chấm điểm")}
      ${step(3, "Nhại không chữ", "Chỉ nghe, chữ hiện sau khi chấm")}
    </div>
    <div class="ks-top" style="margin-top:12px">
      <div><h2 style="margin:0"><span class="hz">${esc(lesson.title)}</span> <span class="muted" style="font-size:16px;font-weight:400">${esc(lesson.vi)}</span></h2>
        <p class="muted sh-phase" style="margin:4px 0 0">${shRunning && phaseTxt ? `<b>${phaseTxt}</b> · câu ${shCur + 1}/${lesson.lines.length}` : `${lesson.lines.length} câu · mức đạt ≥ ${SH_PASS} điểm`}</p></div>
      <div class="row">
        <button class="btn ${shRunning ? "" : "primary"}" data-act="shrun">${shRunning ? "■ Dừng" : shCur > 0 ? `▶ Tiếp từ câu ${shCur + 1}` : "▶ Bắt đầu"}</button>
        ${shCur > 0 && !shRunning ? `<button class="btn ghost" data-act="shreset">↺ Từ đầu</button>` : ""}
      </div>
    </div>
    <div class="ks-opts">
      <label><input type="checkbox" data-sh="py" ${shShowPy ? "checked" : ""}> Pinyin</label>
      <label><input type="checkbox" data-sh="vi" ${shShowVi ? "checked" : ""}> Nghĩa tiếng Việt</label>
      <label><input type="checkbox" data-sh="twice" ${shTwice ? "checked" : ""}> Nghe mẫu 2 lần</label>
      ${shStep > 1 && SR ? `<label><input type="checkbox" data-sh="retry" ${shRetry ? "checked" : ""}> Lặp lại câu chưa đạt</label>` : ""}
    </div>
    ${lesson.pod && shStep > 1 ? `<div class="sh-role"><span>🎭 Nhập vai:</span>
      ${[["all", "Nhại cả hai"], ["A", HOSTS().A + " (nữ)"], ["B", HOSTS().B + " (nam)"]].map(([k, t]) => `<button class="chip ${shRole === k ? "on" : ""}" data-act="shrole" data-k="${k}"><span class="${k === "all" ? "" : "hz"}">${esc(t)}</span></button>`).join("")}
      <span class="muted" style="font-size:13px">${shRole === "all" ? "Bạn nhại mọi câu." : "Máy đọc lời người kia, bạn nói lời của " + esc(HOSTS()[shRole]) + "."}</span></div>` : ""}
    ${shVoiceHTML()}
    <p class="muted" style="margin:8px 0 0;font-size:14px">${SR ? "🎧 Nên đeo tai nghe để micro không bắt nhầm giọng mẫu. Mẹo: nhại cả ngữ điệu, đừng chỉ đọc đúng chữ."
      : "Trình duyệt này chưa chấm điểm giọng nói được (dùng Chrome hoặc Edge). App vẫn đọc mẫu và chừa thời gian để bạn nhại."}</p>`;
  $("#shbar").querySelectorAll("[data-sh]").forEach((cb) => cb.addEventListener("change", () => {
    const k = cb.dataset.sh;
    if (k === "py") shShowPy = cb.checked; else if (k === "vi") shShowVi = cb.checked;
    else if (k === "twice") shTwice = cb.checked; else shRetry = cb.checked;
    drawSh();
  }));
  const vs = $("#shvoice");
  if (vs) vs.addEventListener("change", () => { vset.uri = vs.value; saveVoice(); if (!shRunning) ksSay("你好，我们一起练习口语吧。", vset.rate); drawSh(); });
  const vr = $("#shrate");
  if (vr) vr.addEventListener("input", () => { vset.rate = Number(vr.value); saveVoice(); $("#shrate-l").textContent = vset.rate.toFixed(2) + "×"; });

  const best = state.shBest[shId] || {};
  $("#shlist").innerHTML = lesson.lines.map(([zh, py, vi, spk], i) => {
    const r = shRes[shId + ":" + i], b = best[i];
    const cur = shRunning && shCur === i;
    const hide = shStep === 3 && !r;                     // bước ③: giấu chữ đến khi chấm xong
    const other = shOther(i);
    return `<div class="ks-item card sh-item ${cur ? "playing" : ""} ${cur && shPhase === "speak" ? "speaking" : ""} ${other ? "sh-other" : ""}" data-i="${i}">
      <span class="ks-no">${i + 1}</span>
      <div class="ks-text">
        ${spk ? `<span class="sh-spk ${spk}"><span class="hz">${esc(HOSTS()[spk] || spk)}</span></span>` : ""}
        ${hide ? `<div class="sh-hidden">${"＿".repeat(Math.min(14, zhOnly(zh).length))}</div><div class="muted" style="font-size:13px">Chữ sẽ hiện sau khi bạn nhại xong</div>`
          : `<div class="hz ks-zh">${r ? ksMarked(zh, r.hit) : esc(zh)}</div>
             ${shShowPy ? `<div class="py">${esc(py)}</div>` : ""}
             ${shShowVi ? `<div class="vi muted">${esc(vi)}</div>` : ""}`}
        ${r ? `<div class="ks-res ${r.score >= SH_PASS ? "good" : r.score >= 50 ? "mid" : "bad"}">
            <b>${r.score} điểm</b> · ${r.score >= 90 ? "Nhại rất chuẩn! 太棒了!" : r.score >= SH_PASS ? "Đạt rồi!" : r.score >= 50 ? "Gần được, nghe lại các chữ đỏ." : "Nghe chậm rồi thử lại nhé."}
            <span class="muted">· App nghe được: <span class="hz">${esc(r.heard || "(không nghe rõ)")}</span></span>
            ${r.heard ? ksWrongHTML(zh, r, -1).replace(/<button class="btn sm" data-act="kswrong"[^>]*>.*?<\/button>/, "") : ""}</div>` : ""}
      </div>
      <div class="ks-btns">
        <button class="icon-btn" data-act="shsay" data-i="${i}" title="Nghe" aria-label="Nghe câu ${i + 1}">${SPEAK}</button>
        <button class="icon-btn slow" data-act="shslow" data-i="${i}" title="Nghe chậm" aria-label="Nghe chậm câu ${i + 1}">Chậm</button>
        ${shStep > 1 && !other ? `<button class="btn sm" data-act="shone" data-i="${i}">🎧 Nhại câu này</button>` : ""}
        ${b != null ? `<span class="badge ${b >= SH_PASS ? "" : "gold"}" title="Điểm cao nhất">★ ${b}</span>` : ""}
      </div>
    </div>`;
  }).join("");
}
ACT.shlv = (b) => { shStop(); shLevel = +b.dataset.n; shId = ""; RENDER.shadow(); };
ACT.shpick = (b) => { shStop(); shId = b.dataset.id; shCur = 0; RENDER.shadow(); };
ACT.shstep = (b) => { shStop(); shStep = +b.dataset.n; drawSh(); };
ACT.shrun = () => {
  if (shRunning) { shStop(); drawSh(); return; }
  ksStop(); shStop(); shRunning = true; shTries = 0; shTurn(shCur, true);
};
ACT.shreset = () => { shStop(); shCur = 0; Object.keys(shRes).forEach((k) => k.startsWith(shId + ":") && delete shRes[k]); drawSh(); };
ACT.shsay = (b) => { shStop(); shSay(+b.dataset.i, vset.rate); drawSh(); };
ACT.shslow = (b) => { shStop(); shSay(+b.dataset.i, Math.max(0.4, vset.rate - 0.35)); drawSh(); };
ACT.shsrc = (b) => { shStop(); shSrc = b.dataset.s; shId = ""; shCur = 0; RENDER.shadow(); };
ACT.shtier = (b) => { shStop(); shTier = b.dataset.k; shId = ""; RENDER.shadow(); };
ACT.shrole = (b) => { shStop(); shRole = b.dataset.k; drawSh(); };
ACT.shone = (b) => { shStop(); shRunning = true; shTurn(+b.dataset.i, false); };
if (hasTTS) speechSynthesis.addEventListener("voiceschanged", () => { if ($("#page-shadow") && !$("#page-shadow").hidden && !shRunning) drawSh(); });

// ---------- 7i. THI THỬ HSK 1–6 ----------
// Dữ liệu đề nằm trong js/data-thithu.js (biến MOCKTESTS). Phần nghe dùng giọng máy đọc:
// hội thoại thì câu lẻ giọng nữ, câu chẵn giọng nam. Đề nghe không hiện chữ cho đến khi xem đáp án / nộp bài.
// "Xem đáp án" từng câu: câu đó hiện giải thích ngay nhưng KHÔNG tính điểm.
const TESTS = () => window.MOCKTESTS || [];
const TT_SEC = { nghe: ["听力", "Nghe hiểu"], doc: ["阅读", "Đọc hiểu"], viet: ["书写", "Viết (sắp xếp câu)"], dich: ["翻译", "Dịch Việt → Trung"] };
const TT_SECS = ["nghe", "doc", "viet", "dich"];
// Câu đã làm: có chọn đáp án / đã xếp từ / đã gõ bài dịch
const ttHas = (a) => a != null && !(Array.isArray(a) && !a.length) && !(typeof a === "string" && !a.trim());
const TT_PASS_TR = 80;                                       // câu dịch đạt từ 80 điểm (bộ chấm Luyện dịch) thì tính đúng
let ttId = "", tt = null, ttTimer = 0, ttPy = true, ttConfirm = false, ttLvF = 0;
const TTEST = () => TESTS().find((x) => x.id === ttId);
const ttNorm = (s) => s.replace(/[\s，。！？、,.!?：:“”"']/g, "");
function ttStopAll() { clearInterval(ttTimer); ttTimer = 0; try { speechSynthesis.cancel(); } catch (e) {} ttPlayTok++; }
// Đọc đoạn nghe: chuỗi = 1 giọng; mảng = hội thoại xen kẽ giọng nữ / nam
let ttPlayTok = 0;
function ttPlay(audio, rate = 0.9) {
  if (!hasTTS) { toast("Trình duyệt này chưa hỗ trợ đọc. Hãy dùng Chrome hoặc Edge."); return; }
  const parts = Array.isArray(audio) ? audio : [audio];
  const tok = ++ttPlayTok;
  speechSynthesis.cancel();
  const next = (i) => {
    if (tok !== ttPlayTok || i >= parts.length) return;
    const u = new SpeechSynthesisUtterance(parts[i]);
    const v = Array.isArray(audio) ? shVoiceFor(i % 2 ? "B" : "A") : currentVoice();
    u.lang = v ? v.lang : "zh-CN"; if (v) u.voice = v;
    u.rate = rate;
    u.onend = () => setTimeout(() => next(i + 1), 450);
    speechSynthesis.speak(u);
  };
  next(0);
}
const ttPyLine = (zh) => (ttPy && tt && TTEST().level <= 2 && pinyinFn ? `<span class="tt-py">${esc(toPinyin(zh))}</span>` : "");

function ttCorrect(q, ans) {
  if (!ttHas(ans)) return false;
  if (q.type === "trans") return grade(q, ans).score >= TT_PASS_TR;
  if (q.type === "order") return q.answers.some((a) => ttNorm(a) === ttNorm(ans.join("")));
  return ans === q.a;
}
function ttScore() {
  const res = { all: [0, 0] };
  tt.qs.forEach((q, i) => {
    const k = q.sec; res[k] = res[k] || [0, 0];
    if (tt.peek[i]) return;                               // câu đã xem đáp án: không tính
    res[k][1]++; res.all[1]++;
    if (ttCorrect(q, tt.ans[i])) { res[k][0]++; res.all[0]++; }
  });
  res.pct = res.all[1] ? Math.round(res.all[0] / res.all[1] * 100) : 0;
  return res;
}

RENDER.thithu = () => {
  if (tt && !tt.done && TTEST()) return drawTest();
  ttStopAll();
  if (!ttLvF) ttLvF = Math.min(6, Math.max(1, shLvNum()));
  const list = TESTS().filter((t) => t.level === ttLvF);
  $("#page-thithu").innerHTML = `
    <h1>Thi thử HSK</h1>
    <p class="muted" style="margin-top:-6px">Đề luyện tập theo dạng đề HSK: <b>Nghe</b> (giọng máy đọc) · <b>Đọc</b> · <b>Viết</b> (từ HSK 3) · <b>Dịch Việt → Trung</b>. Mỗi câu có nút <b>💡 Xem đáp án</b>; nộp bài để xem điểm và giải thích từng câu. <span style="font-size:14px">Đề do app tự biên soạn, không phải đề thi chính thức.</span></p>
    <div class="chips" style="margin:14px 0">${[1, 2, 3, 4, 5, 6].map((n) => `<button class="chip ${n === ttLvF ? "on" : ""}" data-act="ttlv" data-n="${n}">HSK ${n} <span class="cnt">${TESTS().filter((t) => t.level === n).length}</span></button>`).join("")}</div>
    <div class="grid2">${list.map((t) => {
      const cnt = (s) => t.qs.filter((q) => q.sec === s).length;
      const best = state.exBest[t.id];
      return `<div class="card tt-card">
        <div class="row" style="justify-content:space-between"><span class="badge red">HSK ${t.level}</span>${best != null ? `<span class="badge ${best >= 60 ? "" : "gold"}">Cao nhất: ${best}%</span>` : ""}</div>
        <h2 style="margin:10px 0 4px">${esc(t.title)}</h2>
        <p class="muted" style="margin:0 0 12px">${t.qs.length} câu · ⏱ ${t.minutes} phút</p>
        <div class="tt-secs">${TT_SECS.filter(cnt).map((s) => `<span><b class="hz">${TT_SEC[s][0]}</b> ${TT_SEC[s][1].split(" (")[0]} · ${cnt(s)}</span>`).join("")}</div>
        <button class="btn primary" style="margin-top:14px;width:100%" data-act="ttstart" data-id="${t.id}">▶ Bắt đầu làm bài</button>
      </div>`;
    }).join("") || `<p class="muted">Chưa có đề cho cấp này.</p>`}</div>
    <p class="muted" style="font-size:14px;margin-top:16px">Mẹo: đề thật mỗi đoạn nghe được phát 2 lần. Hãy thử chỉ nghe tối đa 2 lần để luyện như thi thật.</p>`;
};
function ttTimeLeft() { return Math.max(0, Math.round((tt.end - Date.now()) / 1000)); }
function ttTick() {
  const el = $("#tt-clock"); if (!tt || tt.done) return ttStopAll();
  const s = ttTimeLeft();
  if (el) { el.textContent = `⏱ ${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`; el.classList.toggle("low", s < 120); }
  if (s <= 0) { toast("Hết giờ! App tự nộp bài."); ttSubmit(); }
}
ACT.ttlv = (b) => { ttLvF = +b.dataset.n; RENDER.thithu(); };
ACT.ttstart = (b) => {
  ttId = b.dataset.id; const t = TTEST();
  // Xáo thứ tự đáp án (trừ câu Đúng/Sai) để mỗi lần làm đề đáp án nằm ở vị trí khác nhau
  const qs = t.qs.map((q) => {
    if (!q.o || q.type === "tf") return q;
    const idx = shuffle(q.o.map((_, j) => j));
    return { ...q, o: idx.map((j) => q.o[j]), a: idx.indexOf(q.a) };
  });
  tt = { qs, ans: {}, peek: {}, plays: {}, done: false, end: Date.now() + t.minutes * 60000, order: {} };
  qs.forEach((q, i) => { if (q.type === "order" || q.type === "trans") tt.order[i] = shuffle(q.words.map((_, j) => j)); });
  ttConfirm = false;
  if (t.level <= 2 && !pinyinFn) loadPinyin().then(() => !$("#page-thithu").hidden && tt && drawTest());
  drawTest(); window.scrollTo(0, 0);
  clearInterval(ttTimer); ttTimer = setInterval(ttTick, 1000);
};
function ttQHTML(q, i) {
  const t = TTEST(), ans = tt.ans[i], show = tt.done || tt.peek[i];
  const ok = show && ttCorrect(q, ans);
  const listen = q.sec === "nghe";
  let body = "";
  if (listen) {
    const n = tt.plays[i] || 0;
    body += `<div class="row tt-audio"><button class="btn sm ${n ? "" : "primary"}" data-act="ttplay" data-i="${i}">🔊 Nghe${n ? ` lại (đã nghe ${n} lần)` : ""}</button>
      <button class="btn sm ghost" data-act="ttslow" data-i="${i}">Nghe chậm</button></div>`;
    if (show) {
      const parts = Array.isArray(q.audio) ? q.audio : [q.audio];
      body += `<div class="tt-script"><b>Lời nghe:</b>${parts.map((p, j) => `<div>${Array.isArray(q.audio) ? `<span class="sh-spk ${j % 2 ? "B" : "A"}">${j % 2 ? "男" : "女"}</span> ` : ""}<span class="hz">${esc(p)}</span>${pinyinFn ? `<span class="tt-py">${esc(toPinyin(p))}</span>` : ""}</div>`).join("")}</div>`;
    }
  }
  if (q.text) body += `<div class="tt-text hz">${esc(q.text)}${ttPyLine(q.text)}</div>`;
  if (q.type === "trans") {
    body += `<p class="tt-q" style="font-weight:400;margin-bottom:4px">Dịch câu sau sang tiếng Trung:</p><p class="prompt tt-vi">${esc(q.vi)}</p>`;
    if (!show) {
      body += `<input type="text" class="answer-input tt-in" data-i="${i}" lang="zh" placeholder="Gõ pinyin (vd: nihao) hoặc bấm các từ gợi ý bên dưới" value="${esc(ans || "")}" autocomplete="off">
        <div class="row" style="margin-top:8px">${tt.order[i].map((j) => `<button class="tile" data-act="tttile" data-i="${i}" data-w="${esc(q.words[j])}">${esc(q.words[j])}</button>`).join("")}
        ${ttHas(ans) ? `<button class="btn sm ghost" data-act="ttclear" data-i="${i}">↺ Xoá</button>` : ""}</div>
        <p class="muted" style="font-size:13px;margin:6px 0 0">Các ô chữ chỉ là gợi ý, có 1 từ gây nhiễu. Đạt từ ${TT_PASS_TR} điểm được tính là đúng.</p>`;
    } else if (ttHas(ans)) {
      body += `<p style="margin:4px 0">Bài làm: <span class="hz" style="font-size:20px">${esc(ans)}</span></p>${resultHTML(q, grade(q, ans))}`;
    }
  } else if (q.type === "order") {
    const picked = ans || [];
    const usedIdx = tt.used?.[i] || [];
    body += `<p class="tt-q">Sắp xếp các từ thành câu đúng:</p>
      <div class="tt-built hz ${show ? (ok ? "good" : "bad") : ""}">${picked.length ? esc(picked.join("")) : `<span class="muted" style="font-size:15px;font-family:inherit">Bấm các từ bên dưới theo thứ tự…</span>`}</div>
      ${show ? "" : `<div class="row" style="margin-top:8px">${tt.order[i].map((j) => `<button class="tile ${usedIdx.includes(j) ? "used" : ""}" data-act="ttword" data-i="${i}" data-j="${j}" ${usedIdx.includes(j) ? "disabled" : ""}>${esc(q.words[j])}</button>`).join("")}
        ${picked.length ? `<button class="btn sm ghost" data-act="ttclear" data-i="${i}">↺ Xoá</button>` : ""}</div>`}`;
  } else {
    const qText = q.type === "fill" ? q.q.replace("＿＿", "<span class=\"q-blank\">＿＿</span>") : esc(q.q);
    body += `<p class="tt-q ${q.type === "fill" || (q.type === "tf") ? "hz" : ""}">${q.type === "fill" ? qText.split(/(<span[^>]*>.*?<\/span>)/).map((x) => x.startsWith("<span") ? x : esc(x)).join("") : qText}</p>
      ${/[一-鿿]/.test(q.q) ? ttPyLine(q.q) : ""}
      <div class="tt-opts">${q.o.map((o, j) => {
        const cls = show ? (j === q.a ? "right" : j === ans ? "wrong" : "") : j === ans ? "on" : "";
        return `<button class="tt-opt ${cls}" data-act="ttpick" data-i="${i}" data-j="${j}" ${show ? "disabled" : ""}><b>${"ABCD"[j]}</b><span><span class="${/[一-鿿]/.test(o) ? "hz" : ""}">${esc(o)}</span>${q.type !== "tf" && /[一-鿿]/.test(o) ? ttPyLine(o) : ""}</span></button>`;
      }).join("")}</div>`;
  }
  const trScore = q.type === "trans" && ttHas(ans) ? grade(q, ans).score : null;
  const verdict = !show ? "" : tt.peek[i] && !tt.done ? `<b>💡 Đáp án:</b> ` : ok ? `<b>✓ Đúng${trScore != null ? ` (${trScore} điểm)` : ""}.</b> ` : !ttHas(ans) ? `<b>Chưa làm.</b> ` : `<b>✗ ${trScore != null ? `Chưa đạt (${trScore}/${TT_PASS_TR} điểm)` : "Sai"}.</b> `;
  const answerTxt = q.type === "order" || q.type === "trans" ? `<span class="hz">${esc(q.answers[0])}</span>${q.answers.length > 1 ? ` (hoặc: <span class="hz">${q.answers.slice(1).map(esc).join(" / ")}</span>)` : ""}` : `${"ABCD"[q.a]}. <span class="hz">${esc(q.o[q.a])}</span>`;
  return `<div class="card tt-item ${show ? (tt.peek[i] && !tt.done ? "peek" : ok ? "ok" : "no") : ""}" id="ttq${i}">
    <div class="tt-head"><span class="ks-no">${i + 1}</span>${tt.peek[i] ? `<span class="badge gold" title="Câu đã xem đáp án không tính điểm">👁 đã xem đáp án</span>` : ""}
      ${!show ? `<button class="linkbtn tt-peek" data-act="ttpeek" data-i="${i}">💡 Xem đáp án</button>` : ""}</div>
    ${body}
    ${show ? `<div class="feedback ${tt.peek[i] && !tt.done ? "good" : ok ? "good" : "bad"}">${verdict}Đáp án đúng: ${answerTxt}<p style="margin:6px 0 0">${esc(q.why)}</p></div>` : ""}
  </div>`;
}
function drawTest() {
  const t = TTEST(); if (!t) return RENDER.thithu();
  const secs = TT_SECS.filter((s) => tt.qs.some((q) => q.sec === s));
  const answered = tt.qs.filter((q, i) => ttHas(tt.ans[i])).length;
  const r = tt.done ? ttScore() : null;
  let html = `<div class="tt-bar">
      <button class="btn sm ghost" data-act="ttquit">← Danh sách đề</button>
      <b>HSK ${t.level} · ${esc(t.title)}</b>
      ${tt.done ? `<span class="badge ${r.pct >= 60 ? "" : "gold"}">${r.pct}%</span>` : `<span class="tt-clock" id="tt-clock">⏱ --:--</span><span class="muted" style="font-size:14px">${answered}/${tt.qs.length} câu</span>`}
      ${t.level <= 2 ? `<label class="tt-pyt"><input type="checkbox" data-tt="py" ${ttPy ? "checked" : ""}> Pinyin</label>` : ""}
      ${tt.done ? `<button class="btn sm primary" data-act="ttstart" data-id="${t.id}">↻ Làm lại</button>`
        : `<button class="btn sm ${ttConfirm ? "" : "primary"}" data-act="ttsubmit">${ttConfirm ? `Còn ${tt.qs.length - answered} câu chưa làm — bấm lần nữa để nộp` : "📝 Nộp bài"}</button>`}
    </div>
    <div class="tt-nav">${tt.qs.map((q, i) => {
      const done = ttHas(tt.ans[i]);
      const cls = tt.done ? (tt.peek[i] ? "peek" : ttCorrect(q, tt.ans[i]) ? "ok" : "no") : tt.peek[i] ? "peek" : done ? "on" : "";
      return `<button class="${cls}" data-act="ttgo" data-i="${i}">${i + 1}</button>`;
    }).join("")}</div>`;
  if (tt.done) {
    const pass = r.pct >= 60;
    html += `<div class="card tt-result ${pass ? "pass" : ""}">
      <div class="score"><span class="num" style="color:${pass ? "var(--ok)" : "var(--red)"}">${r.pct}</span><div><b>${pass ? "Đạt! 恭喜你！" : "Chưa đạt, cố lên nhé! 加油！"}</b><br><span class="muted">% số câu đúng · mức đạt 60%</span></div></div>
      <div class="tt-secs" style="margin-top:12px">${secs.map((s) => `<span><b class="hz">${TT_SEC[s][0]}</b> ${TT_SEC[s][1].split(" (")[0]}: <b>${(r[s] || [0, 0])[0]}/${(r[s] || [0, 0])[1]}</b></span>`).join("")}</div>
      ${Object.keys(tt.peek).length ? `<p class="muted" style="margin:10px 0 0;font-size:14px">${Object.keys(tt.peek).length} câu đã xem đáp án trước khi nộp nên không tính điểm.</p>` : ""}
      <p class="muted" style="margin:8px 0 0;font-size:14px">Kéo xuống để xem đáp án và giải thích từng câu. Câu nghe có hiện lời thoại.</p>
    </div>`;
  }
  let n = 0;
  for (const s of secs) {
    html += `<h2 class="tt-sec"><span class="hz">${TT_SEC[s][0]}</span> ${TT_SEC[s][1]}</h2>`;
    tt.qs.forEach((q, i) => { if (q.sec === s) html += ttQHTML(q, i); });
    n++;
  }
  $("#page-thithu").innerHTML = html;
  $("#page-thithu").querySelectorAll("[data-tt]").forEach((cb) => cb.addEventListener("change", () => { ttPy = cb.checked; drawTest(); }));
  $("#page-thithu").querySelectorAll(".tt-in").forEach((inp) => inp.addEventListener("input", () => {
    const i = +inp.dataset.i; tt.ans[i] = inp.value; ttConfirm = false;
    const nb = $(`.tt-nav [data-i="${i}"]`); if (nb) nb.classList.toggle("on", ttHas(inp.value));
  }));
  if (!tt.done) ttTick();
}
function ttRedrawKeepScroll() { const y = window.scrollY; drawTest(); window.scrollTo(0, y); }
ACT.ttplay = (b) => { const i = +b.dataset.i; tt.plays[i] = (tt.plays[i] || 0) + 1; ttPlay(tt.qs[i].audio, 0.9); ttRedrawKeepScroll(); };
ACT.ttslow = (b) => { const i = +b.dataset.i; tt.plays[i] = (tt.plays[i] || 0) + 1; ttPlay(tt.qs[i].audio, 0.65); ttRedrawKeepScroll(); };
ACT.ttpick = (b) => { if (tt.done) return; tt.ans[+b.dataset.i] = +b.dataset.j; ttConfirm = false; ttRedrawKeepScroll(); };
ACT.ttword = (b) => {
  const i = +b.dataset.i, j = +b.dataset.j, q = tt.qs[i];
  tt.used = tt.used || {}; tt.used[i] = tt.used[i] || [];
  if (tt.used[i].includes(j)) return;
  tt.used[i].push(j); tt.ans[i] = tt.used[i].map((k) => q.words[k]); ttConfirm = false; ttRedrawKeepScroll();
};
ACT.ttclear = (b) => { const i = +b.dataset.i; if (tt.used) tt.used[i] = []; delete tt.ans[i]; ttRedrawKeepScroll(); };
ACT.tttile = (b) => { const i = +b.dataset.i; tt.ans[i] = (tt.ans[i] || "") + b.dataset.w; ttConfirm = false; ttRedrawKeepScroll(); };
ACT.ttpeek = (b) => { tt.peek[+b.dataset.i] = true; ttRedrawKeepScroll(); };
ACT.ttgo = (b) => { const el = $("#ttq" + b.dataset.i); if (el) el.scrollIntoView({ behavior: "smooth", block: "center" }); };
ACT.ttquit = () => {
  if (tt && !tt.done && Object.keys(tt.ans).length && !ttConfirm) { ttConfirm = "quit"; toast("Bài đang làm sẽ bị huỷ. Bấm “← Danh sách đề” lần nữa để thoát."); return; }
  ttStopAll(); tt = null; ttConfirm = false; RENDER.thithu(); window.scrollTo(0, 0);
};
function ttSubmit() {
  ttStopAll(); tt.done = true; ttConfirm = false;
  const r = ttScore(), t = TTEST();
  if ((state.exBest[t.id] ?? -1) < r.pct) state.exBest[t.id] = r.pct;
  logActivity("ex"); save();
  drawTest(); window.scrollTo(0, 0);
}
ACT.ttsubmit = () => {
  const left = tt.qs.filter((q, i) => !ttHas(tt.ans[i])).length;
  if (left && ttConfirm !== true) { ttConfirm = true; ttRedrawKeepScroll(); return; }
  ttSubmit();
};

// ---------- 7f. TRANG BỘ THỦ (214 bộ thủ Khang Hy + từ vựng HSK ví dụ) ----------
// 214 bộ thủ đủ để tra mọi chữ Hán (kể cả chữ HSK 5–6). Ví dụ lấy từ từ vựng HSK 1–6 có trong app:
// app đọc "bộ thủ" của từng chữ trong dữ liệu Make Me a Hanzi rồi gom các từ theo bộ.
const KX_STROKES = [[1, 1], [7, 2], [30, 3], [61, 4], [95, 5], [118, 6], [147, 7], [167, 8], [176, 9], [187, 10], [195, 11], [201, 12], [205, 13], [209, 14], [211, 15], [212, 16], [214, 17]];
const kxStrokes = (n) => { let k = 1; for (const [start, st] of KX_STROKES) if (n >= start) k = st; return k; };
// Dạng bộ thủ trong bảng mã "bổ sung" của Unicode → bộ gốc
const RAD_SUP = "⺀冫 ⺆冂 ⺈刀 ⺊卜 ⺌小 ⺍小 ⺗心 ⺘手 ⺡水 ⺢水 ⺣火 ⺤爪 ⺥爪 ⺧牛 ⺨犬 ⺩玉 ⺭示 ⺮竹 ⺯糸 ⺰糸 ⺲网 ⺳网 ⺶羊 ⺷羊 ⺸羊 ⺹老 ⺺聿 ⺾艸 ⺿艸 ⻀艸 ⻂衣 ⻃襾 ⻄襾 ⻅見 ⻈言 ⻉貝 ⻋車 ⻐金 ⻑長 ⻔門 ⻘青 ⻙韋 ⻚頁 ⻛風 ⻜飛 ⻝食 ⻞食 ⻟食 ⻠食 ⻢馬 ⻥魚 ⻦鳥 ⻨麥 ⻩黃 ⻮齒 ⻰龍 ⻳龜 ⻏邑 ⻖阜 ⻗雨 ⻊足 ⻌辵 ⻍辵";
let BTL = null;                                   // danh sách 214 bộ: { n, f, hv, vi, vars, st, words, chars }
let btQ = "", btSt = 0, btSort = "num", btOpen = null, btBuilt = false;
function btList() {
  if (BTL) return BTL;
  const map = btMap();
  for (const pair of RAD_SUP.split(" ")) { const [a, b] = [...pair]; if (!map.has(a) && map.get(b)) map.set(a, map.get(b)); }
  BTL = [];
  for (const line of (window.BOTHU_RAW || "").split("\n")) {
    const [n, f, hv, vi, vars] = line.split("|");
    if (!f) continue;
    const e = { n: Number(n), f, hv, vi, vars: (vars || "").split(" ").filter(Boolean), st: kxStrokes(Number(n)), words: [], chars: [] };
    BTL.push(e);
    map.set(String.fromCharCode(0x2F00 + e.n - 1), map.get(f));   // ký tự "⼈" (bảng Kangxi) → bộ Nhân
  }
  return BTL;
}
// Bộ thủ (số thứ tự 1–214) của một chữ, dựa vào dữ liệu Make Me a Hanzi
function radNum(c) {
  const m = mmah(c); if (!m || !m.radical) return 0;
  let r = m.radical;
  if (r === "阝") r = (m.decomposition || "").startsWith("⿰阝") ? "阜" : "邑";
  const b = btMap().get(r);
  return b ? b.n : 0;
}
function btBuild() {                              // gom từ vựng HSK 1–6 theo bộ thủ (chạy 1 lần)
  if (btBuilt || !MMAH) return;
  const L2 = btList(), byN = new Map(L2.map((e) => [e.n, e]));
  for (const w of allVocab()) {
    const seen = new Set();
    for (const c of w.h) {
      if (!isZh(c)) continue;
      const n = radNum(c); if (!n || seen.has(n)) continue;
      seen.add(n);
      const e = byN.get(n);
      e.words.push(w);
      if (!e.chars.includes(c)) e.chars.push(c);
    }
  }
  btBuilt = true;
}
function btMatch(e, q) {
  if (!q) return true;
  if (isZh(q)) {                                  // gõ chữ Hán: tìm bộ của chính bộ đó, hoặc bộ thủ của chữ đó
    const c = [...q][0];
    if (e.f === c || e.vars.includes(c)) return true;
    return MMAH ? radNum(c) === e.n : false;
  }
  const s = strip(q.trim());
  return strip(e.hv).includes(s) || strip(e.vi).includes(s) || String(e.n) === q.trim();
}
RENDER.bothu = () => {
  $("#page-bothu").innerHTML = `
    <h1>Bộ thủ</h1>
    <p class="muted">214 bộ thủ Khang Hy — dùng để tra mọi chữ Hán từ HSK 1 đến HSK 6. Bấm vào một bộ để xem các từ vựng HSK có bộ đó. Phần màu đỏ là dạng biến thể khi đứng trong chữ (ví dụ 水 → 氵).</p>
    <div class="row" style="margin-bottom:12px">
      <input type="search" id="btq" placeholder="Tìm: tên Hán Việt (thuỷ), nghĩa (nước), số bộ, hoặc gõ một chữ Hán để biết bộ của nó" value="${esc(btQ)}" style="flex:1 1 320px" aria-label="Tìm bộ thủ">
      <select id="btsort" aria-label="Sắp xếp"><option value="num" ${btSort === "num" ? "selected" : ""}>Theo số thứ tự</option><option value="many" ${btSort === "many" ? "selected" : ""}>Nhiều từ HSK nhất</option></select>
    </div>
    <div class="chips" id="btst"></div>
    <p class="muted" id="btinfo" style="margin:10px 0"></p>
    <div class="btgrid" id="btgrid"></div>
    <div class="bt-modal" id="btmodal" hidden></div>`;
  $("#btq").addEventListener("input", (e) => { btQ = e.target.value; drawBothu(); });
  $("#btsort").addEventListener("change", (e) => { btSort = e.target.value; drawBothu(); });
  if (!MMAH) loadMMAH().then(() => { btBuild(); if (!$("#page-bothu").hidden) drawBothu(); }).catch(() => { const i = $("#btinfo"); if (i) i.textContent = "Không tải được dữ liệu chữ Hán (cần mạng) nên chưa hiện được từ ví dụ. Bảng bộ thủ vẫn dùng bình thường."; });
  else btBuild();
  drawBothu();
};
function drawBothu() {
  const all = btList();
  const groups = [0, ...new Set(all.map((e) => e.st))];
  $("#btst").innerHTML = groups.map((g) => `<button class="chip ${btSt === g ? "on" : ""}" data-act="btst" data-g="${g}">${g ? g + " nét" : "Tất cả"}</button>`).join("");
  let list = all.filter((e) => (!btSt || e.st === btSt) && btMatch(e, btQ));
  if (btSort === "many") list = [...list].sort((a, b) => b.words.length - a.words.length || a.n - b.n);
  const info = $("#btinfo");
  if (!info.textContent.startsWith("Không tải")) {
    const zhNote = isZh(btQ) && MMAH && list.length ? ` · chữ “${esc([...btQ][0])}” thuộc bộ ${esc(list[0].f)} (${esc(list[0].hv)})` : "";
    info.innerHTML = `${list.length} bộ thủ${zhNote}${MMAH ? "" : " · đang tải dữ liệu từ ví dụ…"}`;
  }
  $("#btgrid").innerHTML = list.map((e) => `
    <button class="btcard" data-act="btopen" data-n="${e.n}">
      <span class="btn-no">${e.n}</span>
      <span class="hz btf">${esc(e.f)}${e.vars.length ? `<small>${e.vars.map(esc).join(" ")}</small>` : ""}</span>
      <b>${esc(e.hv)}</b><span class="muted">${esc(e.vi)}</span>
      <span class="btmeta">${e.st} nét${MMAH ? ` · <b>${e.words.length}</b> từ HSK` : ""}</span>
    </button>`).join("") || `<p class="muted">Không tìm thấy bộ thủ nào.</p>`;
  drawBtModal();
}
function drawBtModal() {
  const box = $("#btmodal"); if (!box) return;
  const e = btOpen && btList().find((x) => x.n === btOpen);
  if (!e) { box.hidden = true; box.innerHTML = ""; return; }
  box.hidden = false;
  const LVS = ["HSK 1", "HSK 2", "HSK 3", "HSK 4", "HSK 5", "HSK 6"];
  const byLv = LVS.map((lv) => [lv, e.words.filter((w) => w.lv === lv)]).concat([["Khác", e.words.filter((w) => !LVS.includes(w.lv))]]).filter(([, ws]) => ws.length);
  box.innerHTML = `<div class="bt-sheet card" role="dialog" aria-label="Bộ ${esc(e.hv)}">
    <div class="bt-top"><span class="hz btbig">${esc(e.f)}</span>
      <div style="flex:1"><h2 style="margin:0">Bộ ${esc(e.hv)} <span class="muted" style="font-size:16px">· số ${e.n} · ${e.st} nét</span></h2>
        <p style="margin:4px 0 0">Nghĩa: <b>${esc(e.vi)}</b>${e.vars.length ? ` · Biến thể: <span class="hz" style="color:var(--red);font-size:20px">${e.vars.map(esc).join(" ")}</span>` : ""}</p></div>
      ${speakBtn(e.f)}<button class="icon-btn" data-act="btclose" aria-label="Đóng">✕</button></div>
    ${!MMAH ? `<p class="muted">Đang tải dữ liệu từ ví dụ…</p>`
      : !e.words.length ? `<p class="muted">Trong ${allVocab().length.toLocaleString("vi-VN")} từ HSK 1–6 của app chưa có chữ nào thuộc bộ này. Đây là bộ rất ít gặp, chủ yếu xuất hiện ở chữ cao cấp (HSK 7–9) hoặc chữ phồn thể.</p>`
      : `<p class="muted" style="margin:0">Các chữ thuộc bộ này: ${e.chars.map((c) => `<button class="linkbtn hz" data-act="btchar" data-c="${esc(c)}" title="Phân tích chữ ${esc(c)}">${esc(c)}</button>`).join(" ")}</p>
        ${byLv.map(([lv, ws]) => `<h3 style="margin:14px 0 6px">${lv} <span class="muted" style="font-size:14px">${ws.length} từ</span></h3>
          <div class="btwords">${ws.map((w) => `<div class="btword"><span class="hz">${[...w.h].map((c) => radNum(c) === e.n ? `<mark>${esc(c)}</mark>` : esc(c)).join("")}</span><span class="py">${esc(w.p)}</span><span class="v">${esc(w.v)}</span>${speakBtn(w.h)}</div>`).join("")}</div>`).join("")}`}
  </div>`;
}
ACT.btst = (b) => { btSt = Number(b.dataset.g); drawBothu(); };
ACT.btopen = (b) => { btOpen = Number(b.dataset.n); drawBtModal(); };
ACT.btclose = () => { btOpen = null; drawBtModal(); };
ACT.btchar = (b) => { btOpen = null; azQ = b.dataset.c; azSel = 0; location.hash = "#home"; setTimeout(() => { const a = $("#analyze"); if (a) a.scrollIntoView({ behavior: "smooth", block: "start" }); }, 80); };
document.addEventListener("click", (e) => { if (e.target.id === "btmodal") ACT.btclose(); });   // bấm ra ngoài để đóng
document.addEventListener("keydown", (e) => { if (e.key === "Escape" && btOpen) ACT.btclose(); });

// ---------- 8. TIẾN ĐỘ ----------
// Hộp cài đặt giọng đọc AI
function voiceHTML() {
  if (!hasTTS) return `<h3 style="margin:0">Giọng đọc AI</h3><p class="muted" style="margin:6px 0 0">Trình duyệt này không hỗ trợ đọc. Hãy mở web bằng Microsoft Edge hoặc Google Chrome.</p>`;
  const list = zhVoices(), cur = currentVoice();
  const ai = list.filter(isAIVoice).length;
  const tip = !list.length
    ? `<div class="feedback bad"><b>Máy chưa có giọng tiếng Trung.</b><p>Cách nhanh nhất: mở web bằng <b>Microsoft Edge</b> (có sẵn giọng AI Xiaoxiao) hoặc <b>Google Chrome</b>. Trên Windows có thể cài thêm: Settings → Time &amp; language → Speech → Add voices → Chinese (Simplified). Trên điện thoại Android: Cài đặt → Chuyển văn bản thành giọng nói → tải gói tiếng Trung.</p></div>`
    : !ai ? `<p class="muted" style="font-size:14px;margin:8px 0 0">Máy đang dùng giọng thường. Muốn giọng AI tự nhiên hơn, hãy mở web bằng Microsoft Edge (giọng Xiaoxiao Natural) hoặc Google Chrome.</p>` : "";
  return `<div class="row" style="justify-content:space-between;align-items:start">
      <div><h3 style="margin:0">Giọng đọc AI</h3>
        <p class="muted" style="margin:4px 0 0;font-size:14px">${list.length ? `Máy này có ${list.length} giọng tiếng Trung, ${ai} giọng AI (★).` : "Chưa tìm thấy giọng tiếng Trung trên máy này."}</p></div>
      ${cur ? `<span class="badge ${isAIVoice(cur) ? "" : "red"}">${isAIVoice(cur) ? "Đang dùng giọng AI" : "Giọng thường"}</span>` : ""}
    </div>
    ${list.length ? `<div class="voice-grid">
      <label>Giọng<select id="vsel">${list.map((v) => `<option value="${esc(v.voiceURI)}" ${cur && v.voiceURI === cur.voiceURI ? "selected" : ""}>${isAIVoice(v) ? "★ " : ""}${esc(v.name)}</option>`).join("")}</select></label>
      <label>Tốc độ: <b id="vrate-l">${vset.rate.toFixed(2)}×</b><input type="range" id="vrate" min="0.5" max="1.3" step="0.05" value="${vset.rate}"></label>
      <label class="check"><input type="checkbox" id="vauto" ${vset.auto ? "checked" : ""}> Tự đọc khi chuyển sang từ mới</label>
      <div class="row">${speakBtn("你好！我在学习汉语，很高兴认识你。")}<span class="muted" style="font-size:14px">Nghe thử: 你好！我在学习汉语，很高兴认识你。</span></div>
    </div>` : ""}${tip}`;
}
document.addEventListener("change", (e) => {
  if (e.target.id === "vsel") { vset.uri = e.target.value; saveVoice(); $("#voicebox").innerHTML = voiceHTML(); speak("你好，我是你的中文老师。"); }
  if (e.target.id === "vauto") { vset.auto = e.target.checked; saveVoice(); }
});
document.addEventListener("input", (e) => {
  if (e.target.id === "vrate") { vset.rate = Number(e.target.value); saveVoice(); $("#vrate-l").textContent = vset.rate.toFixed(2) + "×"; }
});

let confirmReset = false;
RENDER.progress = () => {
  const words = L().vocab, gs = L().grammar;
  const knownN = words.filter(isKnown).length;
  const gDone = gs.filter((g) => state.gdone[g.id]).length;
  const recent = state.history.slice(0, 20);
  const avg = recent.length ? Math.round(recent.reduce((a, h) => a + h.s, 0) / recent.length) : "–";
  const names = ["CN", "T2", "T3", "T4", "T5", "T6", "T7"];
  const week = [...Array(7)].map((_, i) => { const dt = new Date(); dt.setDate(dt.getDate() - 6 + i); return { dt, d: state.days[dateKey(dt)] || { act: 0 } }; });
  const max = Math.max(state.goal, ...week.map((x) => x.d.act));
  const topics = [...new Set(words.map((w) => w.t))];

  $("#page-progress").innerHTML = `
    <h1>Tiến độ học tập</h1>
    <div class="card account" style="margin-bottom:16px">${accountHTML()}</div>
    <div class="card" id="voicebox" style="margin-bottom:16px">${voiceHTML()}</div>
    <div class="grid3">
      <div class="card stat"><div class="n">${streak()}</div><div class="l">ngày học liên tiếp</div></div>
      <div class="card stat"><div class="n">${knownN}/${words.length}</div><div class="l">từ đã thuộc (${esc(L().name)})</div></div>
      <div class="card stat"><div class="n">${gDone}/${gs.length}</div><div class="l">điểm ngữ pháp hoàn thành</div></div>
      <div class="card stat"><div class="n">${avg}</div><div class="l">điểm dịch trung bình (20 câu gần nhất)</div></div>
    </div>
    <div class="grid2" style="margin-top:16px">
      <div class="card">
        <h3>7 ngày qua</h3>
        <p class="muted" style="font-size:14px;margin:0">Cột xanh là ngày đạt mục tiêu ${state.goal} hoạt động.</p>
        <div class="bars">${week.map(({ dt, d }, i) => `
          <div class="col ${i === 6 ? "today" : ""}"><span>${d.act}</span>
            <div class="bar ${d.act >= state.goal ? "goal" : ""}" style="height:${(d.act / max) * 80}%"></div>
            <span>${i === 6 ? "Nay" : names[dt.getDay()]}</span></div>`).join("")}</div>
      </div>
      <div class="card">
        <h3>Từ vựng theo chủ đề</h3>
        ${topics.map((t) => { const all = words.filter((w) => w.t === t), k = all.filter(isKnown).length; return `
          <div class="hbar"><span>${esc(t)}</span><div class="t"><i style="width:${(k / all.length) * 100}%"></i></div><span>${k}/${all.length}</span></div>`; }).join("")}
        <h3 style="margin-top:20px">Mục tiêu mỗi ngày</h3>
        <div class="row"><input type="number" id="goal" min="1" max="200" value="${state.goal}" style="width:110px" aria-label="Số hoạt động mỗi ngày"><button class="btn" data-act="setgoal">Lưu</button></div>
      </div>
    </div>
    <div class="card" style="margin-top:16px">
      <h3>Lịch sử luyện dịch</h3>
      <div class="hist">${state.history.slice(0, 8).map((h) => `<div><span>${esc(h.vi)}</span><b style="color:${h.s >= 80 ? "var(--ok)" : "var(--red)"};white-space:nowrap">${h.s} điểm</b></div>`).join("") || `<p class="muted">Chưa có bài dịch nào. <a href="#practice">Luyện dịch ngay</a></p>`}</div>
    </div>
    <div class="row" style="margin-top:24px">
      ${confirmReset ? `<span>Xoá toàn bộ tiến độ? Không thể hoàn tác.</span><button class="btn primary" data-act="doreset">Xoá hết</button><button class="btn ghost" data-act="askreset">Huỷ</button>`
                     : `<button class="btn ghost" data-act="askreset">Đặt lại tiến độ</button>`}
    </div>`;
};
ACT.setgoal = () => { const n = Math.max(1, Math.min(200, Number($("#goal").value) || 15)); state.goal = n; save(); toast(`Mục tiêu mới: ${n} hoạt động/ngày`); RENDER.progress(); };
ACT.askreset = () => { confirmReset = !confirmReset; RENDER.progress(); };
ACT.doreset = () => { const lv = state.level; state = JSON.parse(JSON.stringify(DEFAULT)); state.level = lv; save(); confirmReset = false; toast("Đã đặt lại tiến độ"); RENDER.progress(); };

// ---------- 10. TÀI KHOẢN & ĐỒNG BỘ (Firebase) ----------
// Firebase Authentication: tạo tài khoản, đăng nhập bằng email/mật khẩu hoặc Google.
// Cloud Firestore (cơ sở dữ liệu): mỗi tài khoản có 1 tài liệu  users/<uid>  gồm:
//   name, email, createdAt, lastActive, blocked, progress (toàn bộ tiến độ), stats (số liệu tóm tắt cho admin)
// Quản trị viên = tài khoản có tài liệu  admins/<uid>  (bạn tạo bằng tay trong Firebase Console).
// Luật bảo mật trong file firestore.rules đảm bảo: mỗi người chỉ đọc/ghi tài liệu của mình, admin đọc được tất cả.
const CONFIG_OK = !!(firebaseConfig && firebaseConfig.apiKey && !String(firebaseConfig.apiKey).startsWith("DIEN_"));
let fbAuth = null, fbDb = null, fbApp = null;
if (CONFIG_OK) {
  const app = initializeApp(firebaseConfig);
  fbApp = app;
  fbAuth = getAuth(app);
  fbDb = getFirestore(app);
}

const acct = { user: null, ref: null, name: "", isAdmin: false, blocked: false, status: "connecting", lastJSON: "", timer: null, chain: Promise.resolve(), unsub: null };
let pendingName = "";   // tên người dùng nhập lúc đăng ký (dùng khi tạo hồ sơ)

const STATUS = {
  connecting: ["Đang kết nối…", "Đang tải tiến độ từ máy chủ."],
  saving:     ["Đang lưu…", "Đang lưu tiến độ lên máy chủ."],
  ok:         ["Đã đồng bộ", "Tiến độ được lưu theo tài khoản. Đăng nhập trên máy khác là thấy ngay."],
  denied:     ["Không có quyền lưu", "Máy chủ từ chối lưu. Có thể tài khoản đã bị khoá, hoặc luật bảo mật Firestore chưa được cài đúng."],
  error:      ["Mất kết nối", "Không kết nối được máy chủ. Tiến độ vẫn lưu trên máy này và sẽ đồng bộ khi có mạng."]
};
function setSync(st) {
  acct.status = st;
  const el = $("#sync");
  if (el) { el.textContent = acct.name ? acct.name + " · " + STATUS[st][0] : STATUS[st][0]; el.dataset.st = st; el.title = STATUS[st][1]; }
  if (!$("#page-progress").hidden && $(".account")) $(".account").innerHTML = accountHTML();
}
function accountHTML() {
  const [label, desc] = STATUS[acct.status];
  return `<div class="row" style="justify-content:space-between">
      <div><h3 style="margin:0">Tài khoản</h3>
        <p style="margin:4px 0 0"><b>${esc(acct.name || "Bạn")}</b> <span class="muted">· ${esc(acct.user?.email || "")}${acct.isAdmin ? " · Quản trị viên" : ""}</span></p>
        <p class="muted" style="margin:4px 0 0;font-size:14px">${esc(desc)}</p></div>
      <div class="row"><span class="badge ${acct.status === "ok" ? "" : "red"}">${esc(label)}</span>
        <button class="btn ghost" data-act="logout">Đăng xuất</button></div></div>`;
}

// Số liệu tóm tắt để trang quản trị hiển thị nhanh, không cần đọc cả tiến độ
function statsOf(s) {
  const recent = (s.history || []).slice(0, 20);
  return {
    known: Object.keys(s.known || {}).length,
    grammar: Object.keys(s.gdone || {}).length,
    streak: streak(s),
    avg: recent.length ? Math.round(recent.reduce((a, h) => a + h.s, 0) / recent.length) : null,
    today: (s.days || {})[today()]?.act || 0
  };
}

// Gộp tiến độ trên máy (a) với tiến độ trên máy chủ (b) — không mất từ nào đã thuộc
function mergeUnion(a, b) {
  const m = JSON.parse(JSON.stringify(DEFAULT));
  const newer = (b.updatedAt || 0) > (a.updatedAt || 0) ? b : a;
  m.level = String(newer.level || m.level); m.goal = newer.goal || m.goal;
  m.known = Object.assign({}, b.known, a.known);
  m.gdone = Object.assign({}, b.gdone, a.gdone);
  for (const src of [b.days || {}, a.days || {}])
    for (const [d, v] of Object.entries(src)) if (!m.days[d] || v.act > m.days[d].act) m.days[d] = v;
  const seen = new Set();
  m.history = [...(a.history || []), ...(b.history || [])].filter((h) => { const k = JSON.stringify(h); return !seen.has(k) && seen.add(k); }).slice(0, 50);
  m.updatedAt = Date.now();
  return m;
}

function queueCloud() {
  if (!acct.ref || acct.blocked) return;
  clearTimeout(acct.timer);
  acct.timer = setTimeout(pushCloud, 1200);       // gom các thay đổi liên tiếp thành 1 lần ghi
}
function pushCloud(retry) {
  if (!acct.ref || acct.blocked) return;
  const body = JSON.parse(JSON.stringify(state));
  const json = JSON.stringify(body);
  if (json === acct.lastJSON) return;
  setSync("saving");
  acct.chain = acct.chain                          // mỗi lần chỉ ghi 1 lượt, lượt sau chờ lượt trước
    .then(() => updateDoc(acct.ref, { progress: body, stats: statsOf(body), lastActive: serverTimestamp() }))
    .then(() => { acct.lastJSON = json; setSync("ok"); })
    .catch((e) => {
      if (e && e.code === "permission-denied") setSync("denied");
      else { setSync("error"); if (!retry) setTimeout(() => pushCloud(true), 4000); }
    });
}

// --- Màn hình đăng nhập / đăng ký ---
const AUTH_ERR = {
  "auth/invalid-email": "Email không hợp lệ.",
  "auth/missing-password": "Bạn chưa nhập mật khẩu.",
  "auth/invalid-credential": "Email hoặc mật khẩu không đúng.",
  "auth/wrong-password": "Email hoặc mật khẩu không đúng.",
  "auth/user-not-found": "Không tìm thấy tài khoản với email này.",
  "auth/email-already-in-use": "Email này đã có tài khoản. Hãy đăng nhập.",
  "auth/weak-password": "Mật khẩu quá yếu: cần ít nhất 6 ký tự.",
  "auth/too-many-requests": "Bạn thử quá nhiều lần. Hãy đợi vài phút rồi thử lại.",
  "auth/user-disabled": "Tài khoản này đã bị quản trị viên vô hiệu hoá.",
  "auth/network-request-failed": "Không có kết nối mạng.",
  "auth/popup-closed-by-user": "Bạn đã đóng cửa sổ đăng nhập Google.",
  "auth/popup-blocked": "Trình duyệt chặn cửa sổ đăng nhập Google. Hãy cho phép cửa sổ bật lên.",
  "auth/unauthorized-domain": "Tên miền này chưa được cho phép trong Firebase (Authentication → Settings → Authorized domains).",
  "auth/operation-not-allowed": "Cách đăng nhập này chưa được bật trong Firebase Console."
};
const authMsg = (e) => AUTH_ERR[e && e.code] || "Có lỗi xảy ra: " + ((e && e.code) || "không rõ");

let authMode = "login";
function renderAuth(mode, note) {
  authMode = mode;
  const box = $("#auth");
  box.hidden = false;
  const head = `<div class="auth-brand"><span class="seal hz">汉</span><div><b>Hán Ngữ Hành Trình</b><span class="muted">Học tiếng Trung cho người Việt</span></div></div>`;
  if (mode === "config") {
    box.innerHTML = `<div class="card auth-card">${head}<h2>Chưa kết nối Firebase</h2>
      <p>Mở file <code>js/firebase-config.js</code> và dán cấu hình dự án Firebase của bạn vào. Làm theo phần 2 trong tài liệu hướng dẫn.</p></div>`;
    return;
  }
  if (mode === "blocked") {
    box.innerHTML = `<div class="card auth-card">${head}<h2>Tài khoản đã bị khoá</h2>
      <p>Tài khoản <b>${esc(acct.user?.email || "")}</b> đang bị quản trị viên tạm khoá. Hãy liên hệ người quản lý lớp học.</p>
      <button class="btn" data-act="logout">Đăng xuất</button></div>`;
    return;
  }
  if (mode === "loading") {
    box.innerHTML = `<div class="card auth-card">${head}<p class="muted">Đang kiểm tra đăng nhập…</p></div>`;
    return;
  }
  const reg = mode === "register", reset = mode === "reset";
  box.innerHTML = `<div class="card auth-card">${head}
    ${reset ? `<h2>Quên mật khẩu</h2><p class="muted">Nhập email, chúng tôi sẽ gửi đường link để đặt mật khẩu mới.</p>` : `
    <div class="chips auth-tabs">
      <button class="chip ${reg ? "" : "on"}" data-act="authmode" data-m="login">Đăng nhập</button>
      <button class="chip ${reg ? "on" : ""}" data-act="authmode" data-m="register">Tạo tài khoản</button>
    </div>`}
    <form id="authform" class="stack" style="gap:12px" novalidate>
      ${reg ? `<label>Họ tên<input type="text" name="name" autocomplete="name" required placeholder="Ví dụ: Nguyễn Thu Hà"></label>` : ""}
      <label>Email<input type="email" name="email" autocomplete="email" required placeholder="ban@example.com"></label>
      ${reset ? "" : `<label>Mật khẩu<input type="password" name="pw" autocomplete="${reg ? "new-password" : "current-password"}" required placeholder="Ít nhất 6 ký tự"></label>`}
      ${reg ? `<label>Nhập lại mật khẩu<input type="password" name="pw2" autocomplete="new-password" required></label>` : ""}
      <div class="feedback bad" id="autherr" ${note && note.bad ? "" : "hidden"}>${note && note.bad ? esc(note.bad) : ""}</div>
      <div class="feedback good" ${note && note.good ? "" : "hidden"}>${note && note.good ? esc(note.good) : ""}</div>
      <button class="btn primary" type="submit">${reset ? "Gửi email đặt lại mật khẩu" : reg ? "Tạo tài khoản" : "Đăng nhập"}</button>
    </form>
    ${reset ? `<button class="btn ghost" data-act="authmode" data-m="login">← Quay lại đăng nhập</button>` : `
      <div class="or"><span>hoặc</span></div>
      <button class="btn google" data-act="google"><svg viewBox="0 0 24 24" width="18" height="18"><path fill="#4285F4" d="M23 12.3c0-.8-.1-1.6-.2-2.3H12v4.4h6.2a5.3 5.3 0 0 1-2.3 3.5v2.9h3.7c2.2-2 3.4-5 3.4-8.5z"/><path fill="#34A853" d="M12 23.5c3.1 0 5.7-1 7.6-2.8l-3.7-2.9c-1 .7-2.4 1.1-3.9 1.1-3 0-5.5-2-6.4-4.7H1.8v3A11.5 11.5 0 0 0 12 23.5z"/><path fill="#FBBC05" d="M5.6 14.2a6.9 6.9 0 0 1 0-4.4v-3H1.8a11.5 11.5 0 0 0 0 10.4z"/><path fill="#EA4335" d="M12 5.1c1.7 0 3.2.6 4.4 1.7l3.3-3.3A11.5 11.5 0 0 0 1.8 6.8l3.8 3c.9-2.7 3.4-4.7 6.4-4.7z"/></svg>Tiếp tục với Google</button>
      ${reg ? "" : `<button class="linkbtn" data-act="authmode" data-m="reset">Quên mật khẩu?</button>`}`}
  </div>`;
  $("#authform").addEventListener("submit", submitAuth);
}
ACT.authmode = (b) => renderAuth(b.dataset.m);

async function submitAuth(e) {
  e.preventDefault();
  const f = e.target, email = f.email.value.trim();
  const err = (m) => { const el = $("#autherr"); el.hidden = false; el.textContent = m; };
  const btn = f.querySelector("button[type=submit]");
  try {
    if (authMode === "reset") {
      if (!email) return err("Bạn chưa nhập email.");
      btn.disabled = true;
      await sendPasswordResetEmail(fbAuth, email);
      return renderAuth("login", { good: "Đã gửi email đặt lại mật khẩu tới " + email + ". Hãy kiểm tra cả thư mục Spam." });
    }
    if (authMode === "register") {
      const name = f.name.value.trim();
      if (!name) return err("Bạn chưa nhập họ tên.");
      if (f.pw.value !== f.pw2.value) return err("Hai mật khẩu không giống nhau.");
      btn.disabled = true;
      pendingName = name;
      const cred = await createUserWithEmailAndPassword(fbAuth, email, f.pw.value);
      await updateProfile(cred.user, { displayName: name });
    } else {
      btn.disabled = true;
      await signInWithEmailAndPassword(fbAuth, email, f.pw.value);
    }
  } catch (ex) { btn.disabled = false; err(authMsg(ex)); }
}
ACT.google = async () => {
  try { await signInWithPopup(fbAuth, new GoogleAuthProvider()); }
  catch (ex) { renderAuth(authMode, { bad: authMsg(ex) }); }
};
ACT.logout = () => signOut(fbAuth);

// --- Sau khi đăng nhập / đăng xuất ---
function showApp() { $("#auth").hidden = true; document.body.classList.remove("locked"); }
function fixState() {
  state.level = String(state.level || DEFAULT.level);
  if (!HSK[state.level]) state.level = DEFAULT.level;
  for (const k of ["known", "gdone", "days", "readDone", "ksBest", "shBest", "exBest"]) if (!state[k] || typeof state[k] !== "object") state[k] = {};
  if (!Array.isArray(state.history)) state.history = [];
}

async function onLogin(user) {
  acct.user = user;
  localKey = KEY + ":" + user.uid;              // ngăn lưu riêng trên máy cho tài khoản này
  state = load(); fixState();
  acct.name = user.displayName || pendingName || "";
  acct.ref = doc(fbDb, "users", user.uid);
  renderAuth("loading");
  try {
    const snap = await getDoc(acct.ref);
    if (!snap.exists()) {                        // tài khoản mới: tạo hồ sơ
      acct.name = pendingName || user.displayName || (user.email || "").split("@")[0];
      state.updatedAt = Date.now();
      await setDoc(acct.ref, {
        name: acct.name, email: user.email || "", createdAt: serverTimestamp(), lastActive: serverTimestamp(),
        blocked: false, progress: JSON.parse(JSON.stringify(state)), stats: statsOf(state)
      });
      acct.lastJSON = JSON.stringify(state);
    } else {
      const d = snap.data();
      acct.name = d.name || acct.name;
      acct.blocked = !!d.blocked;
      const remote = d.progress || {};
      acct.lastJSON = JSON.stringify(remote);
      if (!state.updatedAt) state = mergeUnion(state, remote);                     // máy này chưa có dữ liệu
      else if ((remote.updatedAt || 0) > state.updatedAt) state = JSON.parse(acct.lastJSON); // bản mới hơn thắng
      fixState();
    }
  } catch (e) { setSync("error"); }
  if (acct.blocked) return renderAuth("blocked");
  try { acct.isAdmin = (await getDoc(doc(fbDb, "admins", user.uid))).exists(); } catch (e) { acct.isAdmin = false; }
  $("#nav-admin").hidden = !acct.isAdmin;
  pendingName = "";
  saveLocal();
  showApp();
  if (acct.status !== "error") setSync("ok");
  route();
  pushCloud();
  // Tải thư viện pinyin rồi vẽ lại trang để câu ví dụ HSK 3–4 hiện pinyin
  loadPinyin().then((fn) => {
    const page = location.hash.slice(1) || "home";
    const typing = document.activeElement && /INPUT|TEXTAREA/.test(document.activeElement.tagName);
    if (fn && !typing && ["home", "vocab"].includes(page)) RENDER[page]();
  });
  // Nghe thay đổi: tiến độ từ thiết bị khác, hoặc bị admin khoá / mở khoá
  acct.unsub = onSnapshot(acct.ref, (s) => {
    if (!s.exists() || s.metadata.hasPendingWrites) return;
    const d = s.data();
    if (!!d.blocked !== acct.blocked) {
      acct.blocked = !!d.blocked;
      if (acct.blocked) { document.body.classList.add("locked"); return renderAuth("blocked"); }
      showApp(); route();
    }
    const remote = d.progress || {}, json = JSON.stringify(remote);
    if (json === acct.lastJSON || (remote.updatedAt || 0) <= (state.updatedAt || 0)) return;
    acct.lastJSON = json;
    state = JSON.parse(json); fixState(); saveLocal();
    const page = location.hash.slice(1) || "home";
    if (page === "home" || page === "progress") RENDER[page]();   // không vẽ lại trang đang gõ
  }, () => {});
}

function onLogout() {
  if (acct.unsub) acct.unsub();
  clearTimeout(acct.timer);
  Object.assign(acct, { user: null, ref: null, name: "", isAdmin: false, blocked: false, unsub: null, lastJSON: "" });
  adminRows = null;
  localKey = KEY;
  state = JSON.parse(JSON.stringify(DEFAULT));
  $("#nav-admin").hidden = true;
  document.body.classList.add("locked");
  renderAuth("login");
}

// ---------- 11. TRANG QUẢN TRỊ (chỉ hiện với quản trị viên) ----------
let adminRows = null, adminQ = "", adminConfirm = null, adminErr = "";
const fmtDate = (ts) => {
  if (!ts) return "–";
  const d = ts.toDate ? ts.toDate() : new Date(ts);
  return isNaN(d) ? "–" : d.toLocaleDateString("vi-VN");
};
const tsMs = (ts) => (ts && ts.toMillis ? ts.toMillis() : ts ? new Date(ts).getTime() || 0 : 0);

RENDER.admin = () => {
  $("#page-admin").innerHTML = `
    <h1>Quản trị tài khoản</h1>
    <p class="muted">Danh sách mọi tài khoản đã đăng ký và tiến độ học của từng người. Muốn đổi email, xoá hẳn tài khoản hoặc vô hiệu hoá đăng nhập: dùng Firebase Console → Authentication.</p>
    <div class="grid3" id="adm-stats"></div>
    <div class="row" style="margin:16px 0">
      <input type="search" id="adm-q" placeholder="Tìm theo tên hoặc email…" style="flex:1 1 240px" value="${esc(adminQ)}" aria-label="Tìm học viên">
      <button class="btn" data-act="admreload">Làm mới</button>
    </div>
    <div class="card" style="padding:0;overflow:hidden"><div class="scroll"><table class="tbl" id="adm-table"></table></div></div>`;
  $("#adm-q").addEventListener("input", (e) => { adminQ = e.target.value; drawAdmin(); });
  if (!adminRows) loadAdmin(); else drawAdmin();
};
async function loadAdmin() {
  $("#adm-table").innerHTML = `<tbody><tr><td class="muted">Đang tải danh sách…</td></tr></tbody>`;
  adminErr = "";
  try {
    const qs = await getDocs(collection(fbDb, "users"));
    adminRows = qs.docs.map((d) => ({ id: d.id, ...d.data() }));
  } catch (e) {
    adminRows = [];
    adminErr = "Không tải được danh sách. Kiểm tra bạn đã cài luật bảo mật (firestore.rules) và đã có tài liệu admins/<uid> của mình.";
  }
  drawAdmin();
}
function drawAdmin() {
  if (!$("#adm-table")) return;
  const all = adminRows || [];
  const week = Date.now() - 7 * 864e5;
  const stat = (n, l) => `<div class="card stat"><div class="n">${n}</div><div class="l">${l}</div></div>`;
  $("#adm-stats").innerHTML = stat(all.length, "tài khoản đã đăng ký") +
    stat(all.filter((r) => tsMs(r.lastActive) >= week).length, "học trong 7 ngày qua") +
    stat(all.filter((r) => r.blocked).length, "tài khoản đang bị khoá");
  const q = strip(adminQ.trim());
  const rows = all.filter((r) => !q || strip((r.name || "") + " " + (r.email || "")).includes(q))
    .sort((a, b) => tsMs(b.lastActive) - tsMs(a.lastActive));
  const heads = ["Học viên", "Tham gia", "Học gần nhất", "Từ đã thuộc", "Chuỗi ngày", "Ngữ pháp", "Điểm dịch TB", "Trạng thái", "Thao tác"];
  const td = (i, html, cls = "") => `<td data-l="${heads[i]}" class="${cls}">${html}</td>`;
  const body = rows.map((r) => {
    const s = r.stats || {}, me = r.id === acct.user?.uid;
    const actions = me ? `<span class="muted">Tài khoản của bạn</span>`
      : adminConfirm === r.id ? `<span>Xoá hết tiến độ?</span> <button class="btn primary sm" data-act="admresetgo" data-id="${esc(r.id)}">Xoá</button> <button class="btn ghost sm" data-act="admcancel">Huỷ</button>`
      : `<button class="btn sm" data-act="admblock" data-id="${esc(r.id)}">${r.blocked ? "Mở khoá" : "Khoá"}</button> <button class="btn ghost sm" data-act="admreset" data-id="${esc(r.id)}">Xoá tiến độ</button>`;
    return `<tr>${td(0, `<b>${esc(r.name || "Chưa đặt tên")}</b><br><span class="muted">${esc(r.email || "")}</span>`)}${td(1, fmtDate(r.createdAt))}${td(2, fmtDate(r.lastActive))}${td(3, esc(s.known ?? 0), "num")}${td(4, esc(s.streak ?? 0), "num")}${td(5, esc(s.grammar ?? 0), "num")}${td(6, s.avg == null ? "–" : esc(s.avg), "num")}${td(7, r.blocked ? `<span class="badge red">Đã khoá</span>` : `<span class="badge">Hoạt động</span>`)}${td(8, actions)}</tr>`;
  }).join("");
  $("#adm-table").innerHTML = `<thead><tr>${heads.map((h, i) => `<th class="${i >= 3 && i <= 6 ? "num" : ""}">${h}</th>`).join("")}</tr></thead>
    <tbody>${adminErr ? `<tr><td colspan="9" class="feedback bad">${esc(adminErr)}</td></tr>` : body || `<tr><td colspan="9" class="muted">Không có tài khoản nào khớp.</td></tr>`}</tbody>`;
}
const adminRow = (b) => (adminRows || []).find((r) => r.id === b.dataset.id);
ACT.admreload = () => { adminRows = null; loadAdmin(); };
ACT.admblock = async (b) => {
  const r = adminRow(b); if (!r) return;
  b.disabled = true;
  try { await updateDoc(doc(fbDb, "users", r.id), { blocked: !r.blocked }); r.blocked = !r.blocked; toast(r.blocked ? `Đã khoá ${r.name || r.email}` : `Đã mở khoá ${r.name || r.email}`); }
  catch (e) { toast("Không thực hiện được. Kiểm tra quyền admin."); }
  drawAdmin();
};
ACT.admreset = (b) => { adminConfirm = b.dataset.id; drawAdmin(); };
ACT.admcancel = () => { adminConfirm = null; drawAdmin(); };
ACT.admresetgo = async (b) => {
  const r = adminRow(b); if (!r) return;
  const fresh = Object.assign(JSON.parse(JSON.stringify(DEFAULT)), { level: r.progress?.level || DEFAULT.level, updatedAt: Date.now() });
  try { await updateDoc(doc(fbDb, "users", r.id), { progress: fresh, stats: statsOf(fresh) }); r.progress = fresh; r.stats = statsOf(fresh); toast("Đã xoá tiến độ của " + (r.name || r.email)); }
  catch (e) { toast("Không thực hiện được. Kiểm tra quyền admin."); }
  adminConfirm = null; drawAdmin();
};

// ---------- 12. BOT TRÒ CHUYỆN THEO CHỦ ĐỀ (nút tròn góc phải dưới trang chủ) ----------
// Bot chạy theo kịch bản trong data-chatbot.js: mỗi lượt bot hỏi, học viên bấm câu gợi ý
// hoặc tự gõ. Câu tự gõ được chấp nhận nếu chứa một "từ khoá" của lượt đó.
const CB_LEVEL = { "1": 1, "3.0-1": 1, "2": 2, "3.0-2": 2, "3.0-3": 3, "3.0-4": 4, "3.0-5": 5, "3.0-6": 6 };
const cb = { open: false, mode: "ai", level: 1, topic: null, step: 0, msgs: [], tries: 0, done: false, showVi: true, auto: false, input: "", word: null };

function cbInit() {
  const fab = document.createElement("button");
  fab.id = "chatfab"; fab.className = "chat-fab"; fab.hidden = true;
  fab.dataset.act = "cbtoggle"; fab.setAttribute("aria-label", "Trò chuyện với bot");
  fab.innerHTML = `<span aria-hidden="true">💬</span><b>Trò chuyện</b>`;
  const box = document.createElement("section");
  box.id = "chatbox"; box.className = "chat-box"; box.hidden = true;
  box.setAttribute("aria-label", "Bot trò chuyện theo chủ đề");
  document.body.append(fab, box);
}
// Chỉ hiện ở trang chủ
function cbShowFor(page) {
  $("#chatfab").hidden = page !== "home";
  if (page !== "home" && cb.open) { cb.open = false; $("#chatbox").hidden = true; }
}
const cbTopics = () => (window.CHATBOT || {})[cb.level] || [];
const cbTopic = () => cbTopics().find((t) => t.id === cb.topic);

function cbSay(zh, vi) {
  cb.msgs.push({ who: "bot", zh, vi });
  if (cb.auto) speak(zh);
}
function cbStart(id) {
  cb.topic = id; cb.step = 0; cb.msgs = []; cb.tries = 0; cb.done = false; cb.input = "";
  const t = cbTopic(); if (!t) return;
  cbSay(...t.steps[0].bot);
}
function cbAnswer(text, fromChip) {
  const t = cbTopic(); if (!t || cb.done) return;
  const st = t.steps[cb.step];
  const clean = text.trim();
  if (!clean) return;
  cb.msgs.push({ who: "me", zh: clean, vi: fromChip ? (st.replies.find((r) => r[0] === clean) || [])[1] : "" });
  const hasZh = /[\u4e00-\u9fff]/.test(clean);
  const ok = fromChip || (hasZh && st.keys.some((k) => clean.includes(k)));
  if (!ok && cb.tries < 1) {
    cb.tries++;
    const hint = !hasZh ? "Hãy trả lời bằng chữ Hán nhé (bật bộ gõ tiếng Trung)." : "Bot chưa hiểu câu này.";
    cb.msgs.push({ who: "note", text: `${hint} Thử dùng: ${st.keys.slice(0, 3).join(" · ")} — hoặc bấm một câu gợi ý bên dưới.` });
    return;
  }
  if (!ok) cb.msgs.push({ who: "note", text: `Câu mẫu: ${st.replies[0][0]} (${st.replies[0][1]})` });
  cb.tries = 0; cb.step++;
  if (cb.step < t.steps.length) cbSay(...t.steps[cb.step].bot);
  else { cbSay(...t.end); cb.done = true; logActivity("ex"); toast("Hoàn thành chủ đề: " + t.title); }
}

function cbBubble(m) {
  if (m.who === "note") return `<div class="cb-note">${esc(m.text)}</div>`;
  const py = pinyinFn && /[\u4e00-\u9fff]/.test(m.zh) ? toPinyin(m.zh) : "";
  const zhHTML = m.who === "bot" && cb.mode === "ai" ? cbWords(m.zh) : esc(m.zh);
  const news = (m.news || []).length ? `<div class="cb-new">🆕 ${m.news.map((w) => `<button class="chip sm" data-act="cbword" data-w="${esc(w.h)}"><span class="hz">${esc(w.h)}</span> ${esc(w.v || "")}</button>`).join("")}</div>` : "";
  return `<div class="cb-msg ${m.who}"><div class="cb-bub">
    <span class="hz">${zhHTML}</span>${py ? `<span class="py">${esc(py)}</span>` : ""}
    ${cb.showVi && m.vi ? `<span class="vi">${esc(m.vi)}</span>` : ""}${news}</div>
    ${m.who === "bot" ? speakBtn(m.zh) : ""}</div>${cbFixHTML(m)}`;
}
// Khối nhận xét câu học viên vừa viết: đúng → ✓; sai → câu sửa (tô màu chỗ khác), từng lỗi + giải thích, điểm ngữ pháp liên quan
function cbFixHTML(m) {
  if (m.who !== "me") return "";
  const hasZh = /[\u4e00-\u9fff]/.test(m.zh);
  if (m.ok && !m.better && hasZh) return `<div class="cb-fix ok">✓ Câu đúng rồi!${m.fix ? `<small>${esc(m.fix)}</small>` : ""}</div>`;
  if (!m.better && !m.fix) return "";
  let betterHTML = "";
  if (m.better) {
    if (hasZh) {
      const d = diffChars(m.zh, m.better).ops;                   // chữ thêm/sửa = tô xanh, chữ thừa = gạch đỏ
      betterHTML = `<div class="cb-fixrow"><span class="cb-k">Câu của bạn</span><span class="hz">${d.filter((o) => o.t !== "miss").map((o) => o.t === "extra" ? `<del>${esc(o.c)}</del>` : esc(o.c)).join("")}</span></div>
        <div class="cb-fixrow"><span class="cb-k">Nên nói</span><span class="hz">${d.filter((o) => o.t !== "extra").map((o) => o.t === "miss" ? `<ins>${esc(o.c)}</ins>` : esc(o.c)).join("")}</span>${speakBtn(m.better)}</div>`;
    } else betterHTML = `<div class="cb-fixrow"><span class="cb-k">Tiếng Trung</span><span class="hz">${cbWords(m.better)}</span>${speakBtn(m.better)}</div>`;
    if (pinyinFn) betterHTML += `<div class="py" style="font-size:13px">${esc(toPinyin(m.better))}</div>`;
  }
  const errs = (m.errors || []).map((e) => `<li>${e.wrong ? `<del class="hz">${esc(e.wrong)}</del> → ` : ""}<b class="hz">${esc(e.right || "")}</b>${e.why ? ` <span>${esc(e.why)}</span>` : ""}</li>`).join("");
  return `<div class="cb-fix">${betterHTML}
    ${errs ? `<ul class="cb-errs">${errs}</ul>` : m.fix ? `<small>${esc(m.fix)}</small>` : ""}
    ${m.gram ? `<div class="cb-gram">📘 Ngữ pháp: ${esc(m.gram)}</div>` : ""}</div>`;
}
// Tách câu thành từ (khớp dài nhất với từ điển HSK của app) → mỗi từ bấm được để xem nghĩa
let cbWordSet = null;
function cbWords(zh) {
  if (!cbWordSet) { if (!DICT) buildDict(); cbWordSet = new Set(DICT.map((e) => e.h)); }
  const ch = [...String(zh)], out = [];
  for (let i = 0; i < ch.length;) {
    if (!/[\u4e00-\u9fff]/.test(ch[i])) { out.push(esc(ch[i])); i++; continue; }
    let L = 1;
    for (let n = Math.min(5, ch.length - i); n > 1; n--) { const w = ch.slice(i, i + n).join(""); if (cbWordSet.has(w) || ai.newWords[w]) { L = n; break; } }
    const w = ch.slice(i, i + L).join("");
    out.push(`<span class="cb-w${cb.word === w ? " on" : ""}" data-act="cbword" data-w="${esc(w)}">${esc(w)}</span>`);
    i += L;
  }
  return out.join("");
}
// Thẻ thông tin từ (hiện ở đáy khung chat khi bấm vào một từ)
function cbWordCard() {
  const w = cb.word; if (!w) return "";
  if (!DICT) buildDict();
  const e = DICT.find((x) => x.h === w), nw = ai.newWords[w];
  const p = e ? e.p : nw && nw.p ? nw.p : charPy(w) || toPinyin(w);
  const v = e ? e.v : nw && nw.v ? nw.v : "";
  const inMiss = state.miss && state.miss[w];
  return `<div class="cb-wcard" role="dialog" aria-label="Thông tin từ ${esc(w)}">
    <button class="icon-btn cb-wx" data-act="cbwordx" aria-label="Đóng">✕</button>
    <div class="cb-wtop"><span class="hz">${esc(w)}</span><div><span class="py">${esc(p)}</span>
      <div>${v ? `<b>${esc(v)}</b>` : `<span class="muted">Chưa có trong từ vựng HSK của app</span>`}</div>
      ${e ? `<small class="muted">${esc(e.levels.join(" · "))}</small>` : nw ? `<small class="muted">Từ mới AI dùng (ngoài danh sách cấp này)</small>` : ""}</div>${speakBtn(w)}</div>
    <div class="row">
      <button class="btn sm" data-act="cbwrite">✍ Luyện viết</button>
      ${e ? `<button class="btn sm ghost" data-act="cbdict">📖 Từ điển</button>` : `<button class="btn sm ghost" data-act="cbtrans">译 Dịch</button>`}
      <button class="btn sm ghost" data-act="cbmiss" ${inMiss ? "disabled" : ""}>${inMiss ? "⭐ Đã có trong ôn tập" : "⭐ Thêm vào ôn tập"}</button>
    </div></div>`;
}
ACT.cbword = (b) => { cb.word = cb.word === b.dataset.w ? null : b.dataset.w; drawChat(true); };
ACT.cbwordx = () => { cb.word = null; drawChat(true); };
ACT.cbmiss = () => { missMark(cb.word, true); toast(`Đã thêm ${cb.word} vào danh sách ôn với AI`); drawChat(true); };
ACT.cbwrite = () => {
  const w = cb.word; cb.word = null;
  veWord = w; veChar = [...w].find(isZh) || ""; veMode = ""; veInfo = "";
  location.hash = "#ve";                                         // khung chat tự đóng khi rời trang chủ
};
ACT.cbdict = () => {
  dictQ = cb.word; cb.word = null;
  if (innerWidth <= 820) ACT.cbtoggle(); else drawChat(true);
  if (location.hash !== "#home" && location.hash !== "") location.hash = "#home";
  else RENDER.home();
  setTimeout(() => { const d = document.querySelector(".dict"); if (d) d.scrollIntoView({ behavior: "smooth", block: "start" }); }, 80);
};
ACT.cbtrans = () => { dText = cb.word; dDir = "zh-vi"; dOut = null; dErr = ""; cb.word = null; location.hash = "#dich"; setTimeout(() => ACT.dgo(), 50); };
function drawChat(keepScroll) {
  const box = $("#chatbox"); if (!box) return;
  const oldList = $("#cbmsgs"), oldTop = oldList ? oldList.scrollTop : 0;
  const isAI = cb.mode === "ai";
  const t = isAI ? null : cbTopic();
  if (!isAI && cb.level > 4) cb.level = 4;                       // bot kịch bản chỉ có HSK 1–4
  const lv = (isAI ? [1, 2, 3, 4, 5, 6] : [1, 2, 3, 4]).map((n) => `<button class="chip ${cb.level === n ? "on" : ""}" data-act="cblevel" data-n="${n}">HSK ${n}</button>`).join("");
  const modes = `<div class="cb-modes"><button class="${isAI ? "on" : ""}" data-act="cbmode" data-m="ai">🤖 Trò chuyện với AI</button><button class="${isAI ? "" : "on"}" data-act="cbmode" data-m="script">📜 Kịch bản có sẵn</button></div>`;
  let body, title, sub;
  if (isAI) {
    title = ai.topic ? "🤖 " + ai.topic : "Trò chuyện với AI";
    sub = "AI Gemini · có thể sai, hãy kiểm tra lại";
    body = ai.topic ? aiBodyHTML() : aiPickHTML();
  } else if (!t) {
    title = "Bot kịch bản"; sub = "Hội thoại soạn sẵn · không phải AI";
    body = `<div class="cb-pick"><p class="muted">Chọn một chủ đề để bắt đầu trò chuyện ở mức HSK ${cb.level}:</p>
      ${cbTopics().map((x) => `<button class="cb-topic" data-act="cbtopic" data-id="${x.id}"><span>${x.icon || "💬"}</span><b>${esc(x.title)}</b><small>${x.steps.length} lượt</small></button>`).join("")}</div>`;
  } else {
    title = t.icon + " " + t.title; sub = "Hội thoại soạn sẵn · không phải AI";
    const st = t.steps[cb.step];
    body = `<div class="cb-msgs" id="cbmsgs">${cb.msgs.map(cbBubble).join("")}</div>
      ${cb.done
        ? `<div class="cb-end"><button class="btn primary" data-act="cbtopic" data-id="${t.id}">Làm lại</button><button class="btn ghost" data-act="cbback">Chủ đề khác</button></div>`
        : `<div class="cb-sugg">${st.replies.map((r, i) => `<button class="cb-chip hz" data-act="cbchip" data-i="${i}" title="${esc(r[1])}">${esc(r[0])}</button>`).join("")}</div>
           <div class="cb-input"><input id="cbin" lang="zh" placeholder="Tự gõ câu trả lời bằng chữ Hán…" value="${esc(cb.input)}" autocomplete="off"><button class="btn primary" data-act="cbsend">Gửi</button></div>`}`;
  }
  const inTopic = isAI ? !!ai.topic : !!t;
  box.innerHTML = `<header class="cb-head">
      <div><b>${esc(title)}</b><small>${esc(sub)}</small></div>
      ${inTopic ? `<button class="icon-btn" data-act="cbback" title="Chọn chủ đề khác" aria-label="Chọn chủ đề khác">↩</button>` : ""}
      <button class="icon-btn" data-act="cbtoggle" title="Đóng" aria-label="Đóng">✕</button></header>
    ${inTopic ? "" : modes}
    <div class="cb-tools">${inTopic ? "" : `<div class="chips">${lv}</div>`}
      <label><input type="checkbox" id="cbvi" ${cb.showVi ? "checked" : ""}> Nghĩa</label>
      <label><input type="checkbox" id="cbauto" ${cb.auto ? "checked" : ""}> Tự đọc</label>
      ${inTopic ? `<span class="muted" style="margin-left:auto">HSK ${cb.level}</span>` : ""}</div>
    ${body}${cbWordCard()}`;
  const list = $("#cbmsgs"); if (list) list.scrollTop = keepScroll ? oldTop : list.scrollHeight;
  const inp = $("#cbin");
  if (inp) {
    inp.addEventListener("input", (e) => (cb.input = e.target.value));
    inp.addEventListener("keydown", (e) => { if (e.key === "Enter" && !e.isComposing) ACT.cbsend(); });
  }
  const ti = $("#aitopic");
  if (ti) ti.addEventListener("keydown", (e) => { if (e.key === "Enter" && !e.isComposing) ACT.aistart({ dataset: { t: ti.value.trim() } }); });
  $("#cbvi").addEventListener("change", (e) => { cb.showVi = e.target.checked; drawChat(); });
  $("#cbauto").addEventListener("change", (e) => { cb.auto = e.target.checked; });
}

// ----- 12b. Chế độ AI: dùng Gemini qua Firebase AI Logic (không lộ khoá API, không cần máy chủ riêng) -----
// Cách hoạt động: app gửi lời nhắn + "luật chơi" (systemInstruction) tới Gemini qua Firebase.
// Gemini trả về JSON: { zh: câu trả lời tiếng Trung, vi: nghĩa, fix: nhận xét lỗi, better: câu sửa đúng }.
const AI_SDK_URL = "https://www.gstatic.com/firebasejs/12.11.0/firebase-ai.js";
const AI_MODELS = ["gemini-3.8-flash", "gemini-3.5-flash-lite"];   // thử lần lượt nếu model đầu không dùng được
const AI_DAILY = 80;                                               // số tin nhắn AI tối đa mỗi ngày cho mỗi người
const AI_TOPICS = {
  1: ["Tự giới thiệu", "Gia đình", "Mua đồ", "Đồ ăn yêu thích", "Thời gian & ngày tháng"],
  2: ["Gọi món ở nhà hàng", "Hỏi đường", "Sở thích", "Thời tiết", "Đi mua sắm"],
  3: ["Kế hoạch cuối tuần", "Đi khám bệnh", "Trường học & lớp học", "Thuê nhà", "Kỳ nghỉ"],
  4: ["Phỏng vấn xin việc", "Du lịch", "Môi trường", "Mạng xã hội", "Văn hoá Việt Nam – Trung Quốc"],
  5: ["Công việc & sự nghiệp", "Sức khoẻ & lối sống", "Công nghệ & AI", "Giáo dục", "Phong tục truyền thống"],
  6: ["Kinh tế & tiêu dùng", "Bảo vệ môi trường", "Truyền thông & mạng xã hội", "Tranh luận: sống ở thành phố hay nông thôn", "Văn học & nghệ thuật"]
};
const ai = { topic: null, msgs: [], busy: false, chat: null, mod: null, err: "", newWords: {}, targets: [], done: [], view: "" };
const AI_REVIEW = "Ôn từ hay sai";
const FIXKEY = "hnht-ai-fix";                                      // sổ "câu đã được AI sửa" (lưu trong máy)
let aiFixes = [];
try { aiFixes = JSON.parse(localStorage.getItem(FIXKEY) || "[]"); } catch (e) {}

// Từ vựng + ngữ pháp của cấp HSK để đưa cho AI (AI sẽ nói chủ yếu bằng những từ này)
const aiLvCache = {};
function aiLevelInfo(lv) {
  if (aiLvCache[lv]) return aiLvCache[lv];
  const pack = (n) => HSK["3.0-" + n] || HSK[n] || { vocab: [], grammar: [] };
  const lvs = lv <= 3 ? Array.from({ length: lv }, (_, i) => i + 1) : [lv];     // HSK 1–3: gửi cả các cấp dưới (danh sách ngắn)
  const words = [...new Set(lvs.flatMap((n) => pack(n).vocab.map((w) => w.h)))];
  const gram = [...(lv > 1 ? pack(lv - 1).grammar || [] : []), ...(pack(lv).grammar || [])].map((g) => `${g.title}: ${g.pattern}`);
  return (aiLvCache[lv] = { words, gram, lower: lv > 3 ? lv - 1 : 0 });
}
// Chọn từ để ôn: ưu tiên từ hay sai, thiếu thì lấy thêm từ chưa thuộc của cấp này
function aiPickTargets() {
  if (!DICT) buildDict();
  const known = new Set(DICT.map((e) => e.h));
  let t = missList().filter((h) => known.has(h)).slice(0, 8);
  if (t.length < 5) {
    const pack = HSK["3.0-" + cb.level] || HSK[cb.level];
    const pool = shuffle((pack ? pack.vocab : []).filter((w) => !state.known[w.h] && !t.includes(w.h))).map((w) => w.h);
    t = t.concat(pool.slice(0, 6 - t.length));
  }
  return t;
}

function aiPickHTML() {
  if (ai.view === "fixes") return aiFixesHTML();
  const nMiss = missList().length;
  return `<div class="cb-pick">
    <button class="cb-topic cb-review" data-act="aistart" data-t="${AI_REVIEW}"><span>🎯</span><b>${nMiss ? `Ôn từ hay sai <small>(${nMiss} từ)</small>` : "Ôn từ chưa thuộc"}</b><small>AI hỏi để bạn dùng lại từng từ</small></button>
    <p class="muted">Hoặc chọn chủ đề (AI nói bằng từ vựng HSK ${cb.level}), hay tự nhập chủ đề bạn muốn:</p>
    ${AI_TOPICS[cb.level].map((x) => `<button class="cb-topic" data-act="aistart" data-t="${esc(x)}"><span>🤖</span><b>${esc(x)}</b><small>AI</small></button>`).join("")}
    <button class="cb-topic" data-act="aistart" data-t="Tự do"><span>💬</span><b>Nói chuyện tự do</b><small>AI</small></button>
    <div class="cb-input" style="padding:0"><input id="aitopic" placeholder="Chủ đề khác, ví dụ: bóng đá, nấu ăn…" autocomplete="off"><button class="btn" data-act="aistart" data-own="1">Bắt đầu</button></div>
    ${aiFixes.length ? `<button class="btn ghost sm" data-act="aifixes" style="align-self:flex-start">📒 Câu đã được sửa (${aiFixes.length})</button>` : ""}
    ${ai.err ? `<div class="cb-note">${esc(ai.err)}</div>` : ""}</div>`;
}
// Sổ câu đã được AI sửa: xem lại để nhớ lỗi hay mắc
function aiFixesHTML() {
  return `<div class="cb-pick"><div class="row" style="justify-content:space-between"><b>📒 Câu đã được sửa</b>
      <span><button class="btn ghost sm" data-act="aifixclear">Xoá hết</button> <button class="btn sm" data-act="aifixes">← Quay lại</button></span></div>
    ${aiFixes.map((f) => `<div class="cb-fixlog"><div><del class="hz">${esc(f.zh)}</del></div><div class="hz"><b>${esc(f.better)}</b> ${speakBtn(f.better)}</div>${f.fix ? `<small class="muted">${esc(f.fix)}</small>` : ""}</div>`).join("") || `<p class="muted">Chưa có câu nào.</p>`}</div>`;
}
ACT.aifixes = () => { ai.view = ai.view === "fixes" ? "" : "fixes"; drawChat(); };
ACT.aifixclear = () => { aiFixes = []; try { localStorage.removeItem(FIXKEY); } catch (e) {} drawChat(); };
function aiBodyHTML() {
  const strip = ai.targets.length ? `<div class="cb-targets" title="Từ cần dùng lại trong câu của bạn"><span>🎯 ${ai.done.length}/${ai.targets.length}</span>${ai.targets.map((h) => `<button class="cb-tg hz ${ai.done.includes(h) ? "ok" : ""}" data-act="cbword" data-w="${esc(h)}">${esc(h)}</button>`).join("")}</div>` : "";
  return `${strip}<div class="cb-msgs" id="cbmsgs">${ai.msgs.map(cbBubble).join("")}
      ${ai.busy ? `<div class="cb-msg bot"><div class="cb-bub typing"><span></span><span></span><span></span></div></div>` : ""}</div>
    <div class="cb-input"><input id="cbin" placeholder="Gõ tiếng Trung (hoặc tiếng Việt nếu chưa biết nói)…" value="${esc(cb.input)}" autocomplete="off" ${ai.busy ? "disabled" : ""}>
      <button class="btn primary" data-act="cbsend" ${ai.busy ? "disabled" : ""}>Gửi</button></div>`;
}
function aiSystem(topic) {
  const lv = cb.level, info = aiLevelInfo(lv);
  const review = topic === AI_REVIEW;
  if (!DICT) buildDict();
  const tg = ai.targets.map((h) => { const e = DICT.find((x) => x.h === h); return e ? `${h} (${e.p}: ${e.v})` : h; }).join("; ");
  return `You are "Tiểu Nguyệt" (小月), a friendly Chinese conversation partner and tutor for a Vietnamese learner whose level is HSK ${lv} (new HSK 3.0 standard).
${review ? `This is a VOCABULARY REVIEW session. Target words the learner often gets wrong: ${tg}.
- Your goal: make the learner USE each target word in their own Chinese sentence, one word at a time, in a natural mini-conversation.
- Ask a question whose natural answer needs the current target word; you may hint with its Vietnamese meaning in "vi". After it is used correctly, move on to the next unused one.
- "used": list the target words (exact Chinese) that the learner's LAST message used correctly. Otherwise [].` : `Conversation topic: ${topic === "Tự do" ? "anything the learner wants" : topic} (topic name is in Vietnamese).`}

LEARNER'S VOCABULARY (HSK ${lv}${info.lower ? `; the learner also knows HSK 1–${info.lower}` : ""}): ${info.words.join("、")}
Build your Chinese mainly from this list${info.lower ? " and basic lower-level words" : ""}. Avoid words outside it. If you really need one, list it in "new" (max 2 per reply) with pinyin and Vietnamese meaning.
${info.gram.length ? `GRAMMAR POINTS of this level (use them naturally; reuse their Vietnamese names in "gram"):
${info.gram.map((g) => "- " + g).join("\n")}` : ""}

Rules:
- "zh": your reply in Simplified Chinese ONLY (no pinyin, no Vietnamese). ${lv <= 2 ? "Very short, simple sentences (max about 15 characters each)." : lv <= 4 ? "1–3 short sentences." : "Natural intermediate Chinese, 2–4 sentences."}
- Always end "zh" with one simple question so the conversation continues.${review ? "" : " Stay on the topic."}
- "vi": natural Vietnamese translation of "zh".
- CORRECT the learner's LAST message carefully (grammar, word order, wrong word, measure word, wrong character, missing 了/的/得, unnatural phrasing):
  - "ok": true if it is correct and natural Chinese, else false.
  - "better": the corrected natural sentence (keep the learner's meaning; change as little as needed). "" if ok.
  - "errors": up to 3 items {"wrong": the wrong part exactly as written, "right": the fix, "why": short reason in Vietnamese (max 20 words)}. [] if ok.
  - "fix": one short sentence in Vietnamese: a summary of the mistake, or a short praise if ok (max 20 words).
  - "gram": name of the related grammar point from the list above if the mistake is about it, else "".
- If the learner wrote in Vietnamese (or mixed), "ok": false, "better" = the natural Chinese way to say it, "errors": [], "fix": "Câu này nói bằng tiếng Trung là như trên.", then reply to its meaning.
- Be encouraging. Never discuss anything harmful; gently steer back to learning Chinese.
Respond ONLY with a JSON object: {"zh":"","vi":"","ok":true,"better":"","errors":[],"fix":"","gram":"","new":[{"h":"","p":"","v":""}],"used":[]}`;
}
function aiErrText(e) {
  const m = String((e && (e.message || e.code)) || e);
  console.warn("[AI] lỗi:", e);                                // xem chi tiết: F12 → Console
  const raw = " (Chi tiết: " + m.replace(/\s+/g, " ").slice(0, 220) + ")";
  if (/API_KEY|api key|referer|referrer|blocked/i.test(m))
    return "Khoá API của Firebase đang chặn AI (giới hạn API key)." + raw;
  if (/firebasevertexai|generativelanguage|has not been used|SERVICE_DISABLED|API_NOT_ENABLED|api-not-enabled/i.test(m))
    return "AI chưa được kích hoạt xong cho dự án. Nếu vừa bật, đợi 5–10 phút rồi thử lại." + raw;
  if (/ai-timeout|ai-empty|DEADLINE|abort/i.test(m)) return "AI đang phản hồi quá chậm. Bấm Gửi lại sau ít giây nhé." + raw;
  if (/429|quota|RESOURCE_EXHAUSTED/i.test(m)) return "AI đang quá tải hoặc hết lượt miễn phí tạm thời. Thử lại sau ít phút nhé." + raw;
  if (/Failed to fetch|NetworkError|Failed to load|dynamically imported/i.test(m)) return "Không kết nối được tới AI. Kiểm tra mạng rồi thử lại." + raw;
  return "AI gặp lỗi." + raw;
}
function aiQuota() {
  const k = "hnht-ai:" + today();
  const n = Number(localStorage.getItem(k) || 0);
  return { left: AI_DAILY - n, use: () => { try { localStorage.setItem(k, String(n + 1)); } catch (e) {} } };
}
// Đọc JSON AI trả về. Model nhỏ đôi khi viết JSON hỏng (vd thiếu ":" sau tên trường: "viXin chào") →
// thử sửa, nếu vẫn hỏng thì nhặt từng trường bằng biểu thức chính quy; không bao giờ hiện chuỗi JSON thô cho học viên.
const AI_KEYS = ["zh", "vi", "ok", "better", "errors", "fix", "gram", "new", "used"];
function aiJSON(text) {
  const t = String(text || "").trim().replace(/^```(?:json)?\s*|\s*```$/g, "");
  const tries = [t, (t.match(/\{[\s\S]*\}/) || [""])[0]];
  // sửa lỗi hay gặp: ,"viXin…  → ,"vi":"Xin…   và  "zh" "…  → "zh":"…
  const fixed = tries[1].replace(new RegExp(`([{,]\\s*)"(${AI_KEYS.join("|")})(?=[^":\\s])`, "g"), '$1"$2":"').replace(new RegExp(`"(${AI_KEYS.join("|")})"\\s+(?=["\\[{tf])`, "g"), '"$1":');
  tries.push(fixed);
  for (const x of tries) { if (!x) continue; try { const j = JSON.parse(x); if (j && typeof j === "object") return j; } catch (e) {} }
  // nhặt từng trường
  const src = fixed || t, j = {};
  const str = (k) => { const m = src.match(new RegExp(`"${k}"\\s*:?\\s*"((?:[^"\\\\]|\\\\.)*)"`)); if (m) try { return JSON.parse('"' + m[1] + '"'); } catch (e) { return m[1]; } return ""; };
  for (const k of ["zh", "vi", "better", "fix", "gram"]) j[k] = str(k);
  j.ok = /"ok"\s*:?\s*true/.test(src);
  if (!j.zh && !/^\s*[{\[]/.test(t)) j.zh = t;                        // trả lời là văn bản thường
  if (!j.zh) j.zh = (t.match(/[\u4e00-\u9fff][^"{}\[\]]*/) || [""])[0];  // vớt phần chữ Hán đầu tiên
  return j;
}
function aiParse(text) {
  const j = aiJSON(text);
  const arr = (x) => (Array.isArray(x) ? x : []);
  return {
    zh: String(j.zh || "").trim(), vi: String(j.vi || "").trim(), fix: String(j.fix || "").trim(), better: String(j.better || "").trim(),
    ok: j.ok === true, gram: String(j.gram || "").trim(),
    errors: arr(j.errors).filter((e) => e && (e.right || e.wrong)).slice(0, 3).map((e) => ({ wrong: String(e.wrong || ""), right: String(e.right || ""), why: String(e.why || "") })),
    news: arr(j.new).filter((w) => w && w.h && /[\u4e00-\u9fff]/.test(w.h)).slice(0, 2).map((w) => ({ h: String(w.h), p: String(w.p || ""), v: String(w.v || "") })),
    used: arr(j.used).map(String)
  };
}
// Gửi tin nhắn tới AI. Model nào chậm quá AI_TIMEOUT, quá tải (429/5xx) hoặc không tồn tại → tự chuyển model kế tiếp,
// mang theo lịch sử trò chuyện. Model bị lỗi được "tạm nghỉ" 30 phút (lưu trong máy) để lần sau vào thẳng model chạy được.
const AI_TIMEOUT = 15000;
function aiSchema(S) {
  const str = () => S.string();
  return S.object({
    properties: {
      zh: str(), vi: str(), ok: S.boolean(), better: str(), fix: str(), gram: str(),
      errors: S.array({ items: S.object({ properties: { wrong: str(), right: str(), why: str() }, optionalProperties: ["wrong", "why"] }) }),
      new: S.array({ items: S.object({ properties: { h: str(), p: str(), v: str() }, optionalProperties: ["p", "v"] }) }),
      used: S.array({ items: str() })
    },
    optionalProperties: ["gram", "new", "used", "errors"]
  });
}
const AI_SKIP = "hnht-ai-skip";
function aiSkipped(i) { try { return Date.now() - Number(JSON.parse(localStorage.getItem(AI_SKIP) || "{}")[AI_MODELS[i]] || 0) < 30 * 60000; } catch (e) { return false; } }
function aiSkip(i) { try { const o = JSON.parse(localStorage.getItem(AI_SKIP) || "{}"); o[AI_MODELS[i]] = Date.now(); localStorage.setItem(AI_SKIP, JSON.stringify(o)); } catch (e) {} }
async function aiSend(text) {
  if (!fbApp) throw new Error("no-app");
  if (!ai.mod) ai.mod = await import(AI_SDK_URL);
  const M = ai.mod;
  let lastErr;
  const order = AI_MODELS.map((_, i) => i).filter((i) => !aiSkipped(i));
  if (ai.chat && order.includes(ai.modelIdx)) order.splice(order.indexOf(ai.modelIdx), 1), order.unshift(ai.modelIdx);   // đang dùng model nào thì dùng tiếp
  if (!order.length) order.push(...AI_MODELS.map((_, i) => i));
  for (const i of order) {
    try {
      if (!ai.chat || ai.modelIdx !== i) {
        let history = [];
        if (ai.chat) try { history = await ai.chat.getHistory(); } catch (e) {}
        const g = M.getAI(fbApp, { backend: new M.GoogleAIBackend() });
        const generationConfig = { responseMimeType: "application/json", temperature: 0.7, maxOutputTokens: 1500 };
        if (!ai.noSchema && M.Schema) generationConfig.responseSchema = aiSchema(M.Schema);   // khuôn JSON cố định → AI không viết sai cú pháp
        const model = M.getGenerativeModel(g, { model: AI_MODELS[i], systemInstruction: aiSystem(ai.topic), generationConfig }, { timeout: AI_TIMEOUT + 2000 });
        ai.chat = model.startChat({ history });
        ai.modelIdx = i;
      }
      const r = await Promise.race([
        ai.chat.sendMessage(text),
        new Promise((_, rej) => setTimeout(() => rej(new Error("ai-timeout")), AI_TIMEOUT))
      ]);
      const out = aiParse(r.response.text());
      if (!out.zh && !out.better) throw new Error("ai-empty");               // trả về rỗng (bị cắt) → thử model khác
      return out;
    } catch (e) {
      lastErr = e;
      const m = String((e && (e.message || e.code)) || e);
      if (!ai.noSchema && /schema|400|INVALID_ARGUMENT/i.test(m)) {     // model không nhận khuôn JSON → bỏ khuôn, thử lại model này
        console.warn("[AI] bỏ responseSchema:", m); ai.noSchema = true; ai.modelIdx = -1;
        try { return await aiSend(text); } catch (e2) { throw e2; }
      }
      if (!/ai-timeout|ai-empty|abort|404|not found|NOT_FOUND|not supported|unsupported model|429|RESOURCE_EXHAUSTED|overloaded|UNAVAILABLE|50[0-9]|INTERNAL|DEADLINE|fetch/i.test(m)) throw e;
      console.warn("[AI] model", AI_MODELS[i], "lỗi/chậm → thử model khác:", m);
      aiSkip(i);
      ai.modelIdx = -1;                    // giữ ai.chat cũ để lấy lịch sử khi tạo phiên với model kế tiếp
    }
  }
  ai.chat = null;
  throw lastErr;
}
async function aiTurn(text, hidden) {
  const q = aiQuota();
  if (q.left <= 0) { ai.msgs.push({ who: "note", text: `Hôm nay bạn đã dùng hết ${AI_DAILY} tin nhắn AI. Mai quay lại nhé, hoặc luyện với chế độ Kịch bản.` }); return drawChat(); }
  let me = null;
  if (!hidden) { me = { who: "me", zh: text }; ai.msgs.push(me); }
  ai.busy = true; drawChat();
  try {
    const r = await aiSend(text);
    q.use();
    if (r.better && r.better.replace(/[\s。，！？.,!?]/g, "") === text.replace(/[\s。，！？.,!?]/g, "")) { r.better = ""; r.ok = true; }   // AI "sửa" mà như cũ
    if (me) Object.assign(me, { fix: r.fix, better: r.better, ok: r.ok, errors: r.errors, gram: r.gram });
    if (me && r.better && /[\u4e00-\u9fff]/.test(text)) {
      aiFixes = [{ zh: text, better: r.better, fix: r.errors.map((e) => e.why).filter(Boolean).join(" · ") || r.fix, t: Date.now() }, ...aiFixes].slice(0, 50);
      try { localStorage.setItem(FIXKEY, JSON.stringify(aiFixes)); } catch (e) {}
      if (!DICT) buildDict();
      for (const e of r.errors) if (e.right && DICT.some((x) => x.h === e.right)) missMark(e.right, true);   // từ đúng mà mình dùng sai → đưa vào ôn tập
    }
    for (const w of r.news) ai.newWords[w.h] = w;
    if (me && ai.targets.length) {
      const fresh = r.used.filter((h) => ai.targets.includes(h) && !ai.done.includes(h) && text.includes(h));
      for (const h of fresh) { ai.done.push(h); missMark(h, false); }
      if (fresh.length) ai.msgs.push({ who: "note", text: `✓ Dùng đúng: ${fresh.join("、")}${ai.done.length === ai.targets.length ? " · 🎉 Đã ôn xong tất cả từ!" : ""}` });
      if (fresh.length && ai.done.length === ai.targets.length) toast("Ôn xong các từ hay sai 🎉");
    }
    if (r.zh) { ai.msgs.push({ who: "bot", zh: r.zh, vi: r.vi, news: r.news }); if (cb.auto) speak(r.zh); }
    if (!hidden) logActivity("ex");
  } catch (e) {
    ai.msgs.push({ who: "note", text: aiErrText(e) });
    if (hidden) { ai.err = aiErrText(e); }
  }
  ai.busy = false;
  if (cb.open && cb.mode === "ai") {
    try { drawChat(); } catch (e) { console.error("[AI] lỗi hiển thị:", e); ai.msgs.push({ who: "note", text: "Lỗi hiển thị tin nhắn: " + e.message }); try { drawChat(); } catch (e2) {} }
    const inp = $("#cbin"); if (inp) inp.focus();
  }
}
ACT.cbmode = (b) => { cb.mode = b.dataset.m; drawChat(); };
ACT.aistart = (b) => {
  let t = b.dataset.t;
  if (b.dataset && b.dataset.own) t = ($("#aitopic").value || "").trim();
  if (!t) return toast("Hãy nhập chủ đề");
  Object.assign(ai, { topic: t.slice(0, 60), msgs: [], busy: false, chat: null, err: "", history: [], newWords: {}, done: [], view: "" });
  ai.targets = t === AI_REVIEW ? aiPickTargets() : [];
  cb.input = ""; cb.word = null;
  if (t === AI_REVIEW && !ai.targets.length) { ai.topic = null; return toast("Chưa có từ để ôn ở cấp này"); }
  aiTurn(t === AI_REVIEW
    ? `Hãy chào ngắn gọn, nói rằng hôm nay mình ôn ${ai.targets.length} từ, rồi hỏi câu đầu tiên để học viên dùng từ "${ai.targets[0]}". (Tin nhắn mở đầu của hệ thống, không phải câu của học viên: ok=true, better/errors/fix/used rỗng.)`
    : `Hãy chào và bắt đầu cuộc trò chuyện về chủ đề "${ai.topic}". (Đây là tin nhắn mở đầu của hệ thống, không phải câu của học viên: ok=true, để fix, better, errors rỗng.)`, true);
};
ACT.cbtoggle = () => {
  cb.open = !cb.open;
  if (cb.open && !cb.topic) cb.level = CB_LEVEL[state.level] || 1;   // mặc định theo cấp đang học
  $("#chatbox").hidden = !cb.open;
  $("#chatfab").classList.toggle("on", cb.open);
  if (cb.open) { loadPinyin().then(() => cb.open && drawChat()); drawChat(); }
};
ACT.cblevel = (b) => { cb.level = Number(b.dataset.n); cb.topic = null; ai.topic = null; ai.chat = null; cb.word = null; drawChat(); };
ACT.cbtopic = (b) => { cbStart(b.dataset.id); drawChat(); };
ACT.cbback = () => { cb.word = null; if (cb.mode === "ai") { ai.topic = null; ai.chat = null; ai.targets = []; } else cb.topic = null; drawChat(); };
ACT.cbchip = (b) => { const st = cbTopic().steps[cb.step]; cbAnswer(st.replies[Number(b.dataset.i)][0], true); drawChat(); };
ACT.cbsend = () => {
  const text = cb.input.trim(); cb.input = "";
  if (cb.mode === "ai") { if (text && !ai.busy) aiTurn(text.slice(0, 300)); return; }
  cbAnswer(text, false); drawChat();
  const inp = $("#cbin"); if (inp) inp.focus();
};

// ---------- 9. KHỞI ĐỘNG ----------
cbInit();
try { speechSynthesis.getVoices(); } catch (e) {}
window.addEventListener("hashchange", () => { if (acct.user && !acct.blocked) route(); });
document.body.classList.add("locked");
if (!CONFIG_OK) renderAuth("config");
else {
  renderAuth("loading");
  onAuthStateChanged(fbAuth, (u) => (u ? onLogin(u) : onLogout()));
}

// ---------- 14. BỘ GÕ PINYIN (gõ pinyin không dấu → gợi ý chữ Hán) ----------
// Dùng cho mọi ô nhập tiếng Trung (lang="zh") và ô phân tích bộ thủ. Từ điển lấy từ toàn bộ
// từ vựng HSK 1–6 trong app (không cần mạng): ~5.700 từ + ~1.900 chữ đơn tách từ các từ đó.
// Cách gõ: nihao → 你好 · bấm số 1–9 hoặc phím cách (chọn gợi ý đầu) · Enter = chọn gợi ý đầu.
// Gõ tắt chữ cái đầu cũng được: nh → 你好. Âm ü gõ bằng v: lv → 绿.
const IME_KEY = "hnht-ime";
let imeOn = (() => { try { return localStorage.getItem(IME_KEY) !== "0"; } catch (e) { return true; } })();
const PY_SYL = new Set(("a ai an ang ao ba bai ban bang bao bei ben beng bi bian biao bie bin bing bo bu ca cai can cang cao ce cen ceng cha chai chan chang chao che chen cheng chi chong chou chu chua chuai chuan chuang chui chun chuo ci cong cou cu cuan cui cun cuo da dai dan dang dao de dei den deng di dia dian diao die ding diu dong dou du duan dui dun duo e ei en eng er fa fan fang fei fen feng fo fou fu ga gai gan gang gao ge gei gen geng gong gou gu gua guai guan guang gui gun guo ha hai han hang hao he hei hen heng hong hou hu hua huai huan huang hui hun huo ji jia jian jiang jiao jie jin jing jiong jiu ju juan jue jun ka kai kan kang kao ke kei ken keng kong kou ku kua kuai kuan kuang kui kun kuo la lai lan lang lao le lei leng li lia lian liang liao lie lin ling liu lo long lou lu lv luan lve lun luo ma mai man mang mao me mei men meng mi mian miao mie min ming miu mo mou mu na nai nan nang nao ne nei nen neng ni nian niang niao nie nin ning niu nong nou nu nv nuan nve nuo o ou pa pai pan pang pao pei pen peng pi pian piao pie pin ping po pou pu qi qia qian qiang qiao qie qin qing qiong qiu qu quan que qun ran rang rao re ren reng ri rong rou ru rua ruan rui run ruo sa sai san sang sao se sen seng sha shai shan shang shao she shei shen sheng shi shou shu shua shuai shuan shuang shui shun shuo si song sou su suan sui sun suo ta tai tan tang tao te teng ti tian tiao tie ting tong tou tu tuan tui tun tuo wa wai wan wang wei wen weng wo wu xi xia xian xiang xiao xie xin xing xiong xiu xu xuan xue xun ya yan yang yao ye yi yin ying yo yong you yu yuan yue yun za zai zan zang zao ze zei zen zeng zha zhai zhan zhang zhao zhe zhei zhen zheng zhi zhong zhou zhu zhua zhuai zhuan zhuang zhui zhun zhuo zi zong zou zu zuan zui zun zuo").split(" "));
// Pinyin có dấu → không dấu, ü viết thành v
const pyPlain = (s) => String(s).toLowerCase().normalize("NFD").replace(/ü/g, "v").replace(/[̀-ͯ]/g, "").replace(/ü/g, "v");
// Tách pinyin liền thành âm tiết (ít âm tiết nhất, ưu tiên âm dài): "xiexie" → ["xie","xie"]
function pySplit(s) {
  const out = [];
  for (const part of pyPlain(s).split(/[\s'’\-·]+/).filter(Boolean)) {
    const n = part.length, best = Array(n + 1).fill(null); best[0] = [];
    for (let i = 0; i < n; i++) {
      if (!best[i]) continue;
      for (let L = Math.min(6, n - i); L >= 1; L--) {
        const syl = part.slice(i, i + L);
        if (!PY_SYL.has(syl) && !(syl === "r" && i + L === n)) continue;   // "r" cuối = 儿化 (yidianr)
        if (!best[i + L] || best[i + L].length > best[i].length + 1) best[i + L] = best[i].concat(syl);
      }
    }
    if (!best[n]) return null;
    out.push(...best[n]);
  }
  return out;
}
// ~400 chữ thông dụng nhất (xếp theo tần suất) để xếp gợi ý chữ đơn cho tự nhiên: shi → 是 trước 时
const IME_FREQ = new Map([...new Set("的一是不了人我在有他这中大来上个国到说们为子和你地出道也时年得就那要下以生会自着去之过家学对可她里后小么心多天而能好都然没日于起还发成事只作当想看文无开手十用主行方又如前所本见经头面公同三已老从动两长知民样现分将外但身些与高意进把法此实回二理美点月明其种声全工己话儿者向情部正名定女问力机给等几很业最间新什打便位因重被走电四第门相次东海口使教西再平真听世气信北少关并内加化由却代产入先山五太水万市眼体别处总才场师书比住员九笑性通目报立马命张活难神数件安表原车白应路期叫死常提感金何更反合放做系计或司利受光王果亲界及今京务制解各任至清物台象记边共风干接它许八特觉望直服毛林题建南度统色字请交爱让认算论百吃义科怎元社术结六功指思非流每青管夫连远资队跟带花快条院变联言权往展该领传近留红治决周保达办运半候七必城父强步完深区即求品转量空众技轻程告江语英基满式李息写呢识极令黄德收脸钱倒未持取设始版双历越史商千片容研像找友孩站广改议形委早房音火际则首单据导影失拿网香似专石若兵弟谁校读志飞观争究包组造落视济喜离虽坏兴切团夜够诉喝")].map((c, i) => [c, i]));
let IME_IDX = null;                                      // Map: pinyin không dấu → danh sách { h, r (độ phổ biến) }
const IME_RANK = { "3.0-1": 0, "1": 0, "3.0-2": 1, "2": 1, "3.0-3": 2, "3.0-4": 3, "3.0-5": 4, "3.0-6": 5 };
function imeBuild() {
  if (IME_IDX) return;
  if (!DICT) buildDict();
  const words = new Map(), ini = new Map(), chars = new Map();
  const add = (m, k, h, r) => { if (!m.has(k)) m.set(k, new Map()); const x = m.get(k); if (!x.has(h) || x.get(h) > r) x.set(h, r); };
  for (const e of DICT) {
    if (!/^[一-鿿]+$/.test(e.h)) continue;
    const r = IME_RANK[e.lk] ?? 6, syl = pySplit(e.p);
    add(words, pyPlain(e.p).replace(/[^a-z]/g, ""), e.h, r);
    if (!syl) continue;
    const hz = [...e.h];
    if (hz.length > 1) add(ini, syl.map((x) => x[0]).join(""), e.h, r);
    // Ghép từng chữ với âm tiết của nó (儿化: chữ 儿 ứng với "r")
    if (syl.length === hz.length) hz.forEach((c, i) => {
      const cs = syl[i] === "r" ? "er" : syl[i];
      const cur = chars.get(cs) || new Map(); chars.set(cs, cur);
      const o = cur.get(c) || { r: 9, n: 0 }; o.r = Math.min(o.r, r); o.n++; cur.set(c, o);
    });
  }
  const sort = (m) => [...m.entries()].sort((a, b) => a[1] - b[1] || a[0].length - b[0].length).map(([h]) => h);
  IME_IDX = { words: new Map(), ini: new Map(), chars: new Map() };
  for (const [k, m] of words) IME_IDX.words.set(k, sort(m));
  for (const [k, m] of ini) IME_IDX.ini.set(k, sort(m));
  // Chữ đơn: chữ thông dụng (IME_FREQ) trước, sau đó theo cấp HSK thấp → cao, rồi số từ chứa chữ đó
  const fr = (c) => IME_FREQ.has(c) ? IME_FREQ.get(c) : 1000;
  for (const [k, m] of chars) IME_IDX.chars.set(k, [...m.entries()].sort((a, b) => fr(a[0]) - fr(b[0]) || a[1].r - b[1].r || b[1].n - a[1].n).map(([h]) => h));
  IME_IDX.wrank = new Map();
  for (const [, m] of words) for (const [h, r] of m) if (!IME_IDX.wrank.has(h) || IME_IDX.wrank.get(h) > r) IME_IDX.wrank.set(h, r);
  IME_IDX.keys = [...IME_IDX.words.keys()];
}
// Ghép cả chuỗi pinyin thành câu "tự nhiên nhất": chọn cách tách ít "chi phí" nhất,
// từ HSK cấp thấp và chữ thông dụng rẻ hơn (woshixuesheng → 我是学生 chứ không phải 卧室学生)
const imeCharCost = (c) => { const f = IME_FREQ.get(c); return f == null ? 1.1 : f < 100 ? 0.6 : f < 250 ? 0.75 : 0.9; };
function imeSentence(buf) {
  const n = buf.length, best = Array(n + 1).fill(null); best[0] = { cost: 0, parts: [] };
  for (let i = 0; i < n; i++) {
    if (!best[i]) continue;
    for (let L = 1; L <= Math.min(14, n - i); L++) {
      const key = buf.slice(i, i + L), opts = [];
      const w = (IME_IDX.words.get(key) || []).find((h) => [...h].length > 1);
      if (w) opts.push([w, 1 + 0.2 * (IME_IDX.wrank.get(w) ?? 5)]);
      const c = (IME_IDX.chars.get(key) || [])[0];
      if (c) opts.push([c, imeCharCost(c)]);
      for (const [h, cost] of opts) {
        const tot = best[i].cost + cost;
        if (!best[i + L] || tot < best[i + L].cost) best[i + L] = { cost: tot, parts: best[i].parts.concat(h) };
      }
    }
  }
  return best[n] ? best[n].parts : null;
}
// Gợi ý cho chuỗi pinyin đang gõ. consume = số chữ cái được thay (phần còn lại gõ tiếp)
function imeCands(buf) {
  imeBuild();
  const out = [], seen = new Set();
  const push = (h, consume) => { if (!seen.has(h)) { seen.add(h); out.push({ h, consume }); } };
  const n = buf.length;
  const sent = imeSentence(buf);
  if (sent && sent.length > 1) push(sent.join(""), n);                                // 0. cả câu ghép sẵn
  (IME_IDX.words.get(buf) || []).forEach((h) => [...h].length > 1 && push(h, n));   // 1. từ khớp đúng
  (IME_IDX.chars.get(buf) || []).forEach((h) => push(h, n));                         // 2. chữ đơn khớp đúng
  (IME_IDX.words.get(buf) || []).forEach((h) => push(h, n));
  if (n >= 2 && !/[aeiouv]/.test(buf)) (IME_IDX.ini.get(buf) || []).forEach((h) => push(h, n));   // 3. gõ tắt: nh → 你好
  for (let L = n - 1; L >= 1 && out.length < 40; L--) {                              // 4. khớp phần đầu, phần sau gõ tiếp
    const pre = buf.slice(0, L);
    if (!PY_SYL.has(pre) && !IME_IDX.words.has(pre)) continue;
    (IME_IDX.words.get(pre) || []).forEach((h) => [...h].length > 1 && push(h, L));
    (IME_IDX.chars.get(pre) || []).forEach((h) => push(h, L));
  }
  if (n >= 2 && out.length < 40)                                                     // 5. từ bắt đầu bằng phần đang gõ
    for (const k of IME_IDX.keys) { if (k.length > n && k.startsWith(buf)) IME_IDX.words.get(k).forEach((h) => push(h, n)); if (out.length >= 40) break; }
  return out;
}

const imeTarget = (el) => el && el.matches && el.matches('input[lang="zh"], textarea[lang="zh"], #azq') && !el.disabled && !el.readOnly;
let imeEl = null, imeBuf = "", imeStart = 0, imeList = [], imePage = 0;
const imeBar = document.createElement("div");
imeBar.className = "ime-bar"; imeBar.hidden = true; imeBar.setAttribute("role", "listbox"); imeBar.setAttribute("aria-label", "Gợi ý chữ Hán");
document.body.appendChild(imeBar);
function imeScan() {                                        // tìm đoạn chữ cái latinh ngay trước con trỏ
  const el = imeEl; if (!el) return;
  const pos = el.selectionStart ?? el.value.length;
  const m = el.value.slice(0, pos).match(/[a-zA-Z]+$/);
  imeBuf = m && imeOn ? m[0].toLowerCase() : "";
  imeStart = pos - (m ? m[0].length : 0);
  imeList = imeBuf ? imeCands(imeBuf) : [];
  imePage = 0;
}
function imeDraw() {
  if (!imeEl) { imeBar.hidden = true; return; }
  const page = imeList.slice(imePage * 9, imePage * 9 + 9);
  imeBar.innerHTML = `<button type="button" class="ime-tog ${imeOn ? "on" : ""}" data-ime="toggle" title="Bật/tắt bộ gõ Pinyin">拼 ${imeOn ? "Bật" : "Tắt"}</button>
    ${!imeOn ? `<span class="ime-hint">Bật để gõ pinyin ra chữ Hán</span>`
      : !imeBuf ? `<span class="ime-hint">Gõ pinyin không dấu, vd <b>nihao</b> → 你好 · <b>nh</b> → 你好 · ü gõ <b>v</b></span>`
      : `<span class="ime-buf">${esc(imeBuf)}</span>
        ${page.length ? page.map((c, j) => `<button type="button" class="ime-c" data-ime="${imePage * 9 + j}"><small>${j + 1}</small><span class="hz">${esc(c.h)}</span></button>`).join("")
          : `<span class="ime-hint">Không có gợi ý — thử gõ tiếp hoặc gõ âm khác</span>`}
        ${imeList.length > 9 ? `<button type="button" class="ime-pg" data-ime="prev" ${imePage ? "" : "disabled"} aria-label="Trang trước">‹</button><button type="button" class="ime-pg" data-ime="next" ${(imePage + 1) * 9 < imeList.length ? "" : "disabled"} aria-label="Trang sau">›</button>` : ""}`}`;
  imeBar.hidden = false;
  const r = imeEl.getBoundingClientRect(), h = imeBar.offsetHeight, vh = window.visualViewport ? window.visualViewport.height : innerHeight;
  const below = r.bottom + 6 + h <= vh;
  imeBar.style.top = Math.max(4, below ? r.bottom + 6 : r.top - h - 6) + "px";
  imeBar.style.left = Math.max(4, Math.min(r.left, innerWidth - imeBar.offsetWidth - 4)) + "px";
}
function imePick(k) {
  const c = imeList[k], el = imeEl; if (!c || !el) return;
  const end = imeStart + imeBuf.length;
  const rest = imeBuf.slice(c.consume);
  el.value = el.value.slice(0, imeStart) + c.h + rest + el.value.slice(end);
  const caret = imeStart + c.h.length + rest.length;
  el.setSelectionRange(caret, caret);
  el.dispatchEvent(new Event("input", { bubbles: true }));    // để app cập nhật bài làm
  el.focus();
}
document.addEventListener("focusin", (e) => {
  if (!imeTarget(e.target)) return;
  imeEl = e.target;
  if (imeOn) { imeEl.setAttribute("autocapitalize", "off"); imeEl.setAttribute("autocorrect", "off"); imeEl.spellcheck = false; }
  imeScan(); imeDraw();
});
document.addEventListener("focusout", () => setTimeout(() => {
  if (!imeTarget(document.activeElement) && !imeBar.contains(document.activeElement)) { imeEl = null; imeBar.hidden = true; }
}, 150));
document.addEventListener("input", (e) => {
  if (e.target !== imeEl || !imeOn) return;
  // Phím cách hoặc số 1–9 ngay sau pinyin: chọn gợi ý (dùng được cả bàn phím điện thoại)
  const d = e.data, el = imeEl;
  if (e.inputType === "insertText" && d && /^[ 1-9]$/.test(d)) {
    const pos = el.selectionStart, before = el.value.slice(0, pos - 1), m = before.match(/[a-zA-Z]+$/);
    if (m) {
      const list = imeCands(m[0].toLowerCase()), k = d === " " ? 0 : imePage * 9 + Number(d) - 1;
      if (list[k]) {
        el.value = before + el.value.slice(pos);               // bỏ ký tự vừa gõ
        el.setSelectionRange(pos - 1, pos - 1);
        imeScan(); imeList = list; imePick(k); imeScan(); imeDraw();
        e.stopImmediatePropagation();
        return;
      }
    }
  }
  imeScan(); imeDraw();
}, true);
document.addEventListener("keydown", (e) => {
  if (e.target !== imeEl || !imeOn || !imeBuf || e.isComposing) return;
  if (e.key === "Enter" && imeList.length) { e.preventDefault(); e.stopImmediatePropagation(); imePick(0); imeScan(); imeDraw(); }
  else if ((e.key === "=" || e.key === "PageDown") && (imePage + 1) * 9 < imeList.length) { e.preventDefault(); imePage++; imeDraw(); }
  else if ((e.key === "-" || e.key === "PageUp") && imePage) { e.preventDefault(); imePage--; imeDraw(); }
  else if (e.key === "Escape") { imeBar.hidden = true; }
}, true);
document.addEventListener("selectionchange", () => { if (imeEl && document.activeElement === imeEl) { const b = imeBuf; imeScan(); if (b !== imeBuf) imeDraw(); } });
imeBar.addEventListener("mousedown", (e) => e.preventDefault());   // giữ con trỏ trong ô nhập
imeBar.addEventListener("click", (e) => {
  const b = e.target.closest("[data-ime]"); if (!b || !imeEl) return;
  const v = b.dataset.ime;
  if (v === "toggle") { imeOn = !imeOn; try { localStorage.setItem(IME_KEY, imeOn ? "1" : "0"); } catch (er) {} imeScan(); imeDraw(); imeEl.focus(); toast(imeOn ? "Đã bật bộ gõ Pinyin" : "Đã tắt bộ gõ Pinyin"); return; }
  if (v === "prev") { imePage--; imeDraw(); return; }
  if (v === "next") { imePage++; imeDraw(); return; }
  imePick(+v); imeScan(); imeDraw();
});
window.addEventListener("scroll", () => imeEl && !imeBar.hidden && imeDraw(), { passive: true });
window.addEventListener("resize", () => imeEl && imeDraw());
if (window.visualViewport) visualViewport.addEventListener("resize", () => imeEl && imeDraw());

}
