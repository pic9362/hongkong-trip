/* 화면 렌더링 (데이터는 trip-data.js) */
(function () {
"use strict";
var T = window.TRIP, D = window.TRIPDATA;
var $ = function (s, r) { return (r || document).querySelector(s); };
var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
var esc = function (s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); };
var pad = function (n) { return String(n).padStart(2, "0"); };
var HOME_TZ = T.homeTz || "Asia/Seoul";
var COLORS = ["#c8372d", "#0e7c86", "#c98a12", "#6a4c93", "#2e7d32", "#1565c0", "#ad1457", "#5d4037"];
var WD = ["일", "월", "화", "수", "목", "금", "토"];
var CONF = { ok: ["확인됨", "ok"], plan: ["계획 추정", "plan"], check: ["확인 필요", "check"] };

/* ---------- 저장소 (막혀도 동작) ---------- */
var mem = {};
var store = {
  get: function (k) { try { var v = localStorage.getItem(T.id + ":" + k); if (v != null) return v; } catch (e) {} return mem[k] == null ? null : mem[k]; },
  set: function (k, v) { mem[k] = v; try { localStorage.setItem(T.id + ":" + k, v); } catch (e) {} }
};

/* ---------- 날짜 ---------- */
function addDays(ds, n) { var d = new Date(ds + "T00:00:00Z"); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); }
function wdOf(ds) { return WD[new Date(ds + "T00:00:00Z").getUTCDay()]; }
function mdOf(ds) { var p = ds.split("-"); return +p[1] + "." + +p[2]; }
function diffDays(a, b) { return Math.round((Date.parse(b + "T00:00:00Z") - Date.parse(a + "T00:00:00Z")) / 864e5); }
function parseT(ds, t, tz) { var off = 0; if (t.indexOf("+1 ") === 0) { off = 1; t = t.slice(3); } return Date.parse((off ? addDays(ds, 1) : ds) + "T" + t + ":00" + tz); }
function tfmt(t) { return t ? t.replace("+1 ", "익일 ") : ""; }
function ymdIn(tz, ms) { return new Intl.DateTimeFormat("en-CA", { timeZone: tz, year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date(ms)); }
function hmIn(tz, ms) { return new Intl.DateTimeFormat("en-GB", { timeZone: tz, hour: "2-digit", minute: "2-digit", hour12: false }).format(new Date(ms)); }
function nowMs() { var q = new URLSearchParams(location.search).get("now"); if (q) { var t = Date.parse(q.replace(" ", "+")); if (!isNaN(t)) return t; } return Date.now(); }
var won = function (n) { return "₩" + Number(n).toLocaleString("ko-KR"); };

/* ---------- 데이터에서 날짜·일정 생성 ---------- */
var P = D.places;
var days = [];
(function build() {
  for (var i = 0, ds = T.start; ds <= T.end && i < 60; i++, ds = addDays(ds, 1)) {
    var src = D.days[i] || { title: "미정", area: "", desc: "일정이 아직 없습니다.", mode: "", alts: [], extras: [], events: [] };
    var day = Object.assign({}, src, { n: i + 1, date: ds, wd: wdOf(ds), color: COLORS[i % COLORS.length] });
    day.events = (src.events || []).map(function (e, j) {
      var ev = Object.assign({}, e, { id: "d" + (i + 1) + "e" + j, day: i + 1 });
      ev.ts = parseT(ds, e.s || "00:00", e.stz || T.off);
      ev.te = e.e ? parseT(ds, e.e, e.etz || T.off) : null;
      return ev;
    });
    day.events.forEach(function (ev, j, arr) { /* 이동 구간의 시작·끝은 앞뒤 일정에서 계산 */
      if (ev.k !== "move") return;
      var pv = null, nx = null, a;
      for (a = j - 1; a >= 0; a--) if (arr[a].k !== "move") { pv = arr[a]; break; }
      for (a = j + 1; a < arr.length; a++) if (arr[a].k !== "move") { nx = arr[a]; break; }
      var span = (ev.min || 0) * 60000;
      ev.ts = pv && pv.te ? pv.te : (nx ? nx.ts - span : ev.ts);
      ev.te = nx ? Math.min(ev.ts + span, nx.ts) : ev.ts + span;
      if (ev.te < ev.ts) ev.te = ev.ts;
    });
    days.push(day);
  }
})();
var nights = 0; D.stays.forEach(function (s) { nights += diffDays(s.in, s.out); });
var totalDays = days.length;
var tripLabel = nights + "박 " + totalDays + "일";
function anchor(e) { return P[e.place] || P[e.pl] || null; }
function dayStops(d) { return d.events.filter(function (e) { return (e.k === "must" || e.k === "opt") && P[e.place] && e.place !== "hotel"; }); }
function gq(q) { return "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(q); }
function gdir(o, d, w) { return "https://www.google.com/maps/dir/?api=1&travelmode=transit" + (o ? "&origin=" + encodeURIComponent(o) : "") + "&destination=" + encodeURIComponent(d) + (w && w.length ? "&waypoints=" + encodeURIComponent(w.join("|")) : ""); }
function pq(p) { return p.q || p.ko; }
function dayMoveMin(d) { return d.events.reduce(function (a, e) { return a + (e.k === "move" ? e.min || 0 : 0); }, 0); }
function dayRoute(d) {
  var qs = dayStops(d).filter(function (e) { return e.k === "must"; }).map(function (e) { return pq(P[e.place]); });
  var h = pq(P.hotel);
  if (!qs.length) return gq(h);
  var pts = qs.slice(0, 9);
  return gdir(h, pts[pts.length - 1], pts.slice(0, -1));
}

/* ---------- 부품 ---------- */
function confChip(c) { var x = CONF[c || "ok"]; return '<span class="chip c-' + x[1] + '">' + x[0] + "</span>"; }
function locBtn(local, pron, ko, mean, cls) {
  if (!local || local === ko) return "";
  return '<button type="button" class="loc ' + (cls || "") + '" lang="zh-HK" data-act="loc" data-l="' + esc(local) + '" data-p="' + esc(pron || "") + '" data-k="' + esc(ko) + '" data-m="' + esc(mean || "") + '">' + esc(local) + "</button>" + (pron ? ' <span class="pron">' + esc(pron) + "</span>" : "");
}
/* 대표 메뉴: 확인한 가격만 적고, 원화는 가정 환율로 환산 */
function sayHTML(r) {
  return r.say ? "<p class='say sm'>주문할 말: " + locBtn(r.say.l, r.say.p, r.say.ko) + " " + esc(r.say.ko) + "</p>" : "";
}
function dishHTML(r) {
  var d = D.dishes && D.dishes[r.id];
  if (!d) return "";
  var mop = /^MOP/.test(r.budget), rate = mop ? 185 : 190, cur = mop ? "MOP " : "HK$";
  var rows = d.list.map(function (x) {
    var price = "<span class='muted'>가격 확인 필요</span>";
    if (x[3]) {
      var won = x[3].replace(/\d+/g, function (n) { return (Math.round(n * rate / 100) * 100).toLocaleString("ko-KR"); });
      price = "<b>" + (/^약 /.test(x[3]) ? "약 " + cur + esc(x[3].slice(2)) : cur + esc(x[3])) + "</b> <span class='muted'>(₩" + esc(won.replace("약 ", "")) + ")</span><span class='src-note'>" + esc(x[4]) + "</span>";
    }
    return "<li><span>" + esc(x[0]) + "</span> " + locBtn(x[1], "", x[0]) + "<span class='en'>" + esc(x[2]) + "</span><span class='price'>" + price + "</span></li>";
  }).join("");
  return "<ul class='dishes'>" + rows + "</ul>" + (d.src ? "<p class='sm'><a href='" + esc(d.src) + "' target='_blank' rel='noopener noreferrer'>메뉴 참고 페이지</a></p>" : "");
}
function btn(act, label, attrs, cls) { return '<button type="button" class="btn ' + (cls || "") + '" data-act="' + act + '" ' + (attrs || "") + ">" + label + "</button>"; }
function ext(href, label, cls) { return '<a class="btn ' + (cls || "") + '" href="' + esc(href) + '" target="_blank" rel="noopener noreferrer">' + label + "</a>"; }
function copyBtn(text, label) { return btn("copy", label || "이름 복사", 'data-t="' + esc(text) + '"'); }
function speakBtns(text, key) {
  return btn("speak", "듣기", 'data-t="' + esc(text) + '" data-r="0.9" data-key="' + esc(key) + '"') + btn("speak", "천천히", 'data-t="' + esc(text) + '" data-r="0.55" data-key="' + esc(key) + 's"');
}
function tz(e, which) { return e.tzn && which ? ' <span class="chip c-plan">' + esc(e.tzn) + "</span>" : ""; }

/* ---------- 날씨 ---------- */
var WX = { status: "idle", data: null, t: 0, stale: false, keys: [], msg: "" };
function clusters() {
  var m = {};
  days.forEach(function (d) {
    var wp = P[d.wxPlace]; if (wp && !wp.noWx) { var k0 = wp.ll.map(function (x) { return x.toFixed(1); }).join(","); m[k0] = m[k0] || wp.ll; wp._k = k0; }
    d.events.forEach(function (e) { var p = anchor(e); if (p && !p.noWx) { var k = p.ll.map(function (x) { return x.toFixed(1); }).join(","); m[k] = m[k] || p.ll; p._k = k; } });
  });
  return m;
}
function wxRange() {
  var today = ymdIn(T.tz, nowMs());
  var maxD = addDays(today, 15);
  if (today > T.end) return { s: "past" };
  if (T.start > maxD) return { s: "far", from: addDays(T.start, -15) };
  return { s: "ok", a: T.start < today ? today : T.start, b: T.end > maxD ? maxD : T.end, maxD: maxD };
}
function ensureWx(force) {
  var r = wxRange();
  if (r.s === "past") { WX.status = "past"; fillWx(); return; }
  if (r.s === "far") { WX.status = "far"; WX.msg = r.from; fillWx(); return; }
  var cl = clusters(), keys = Object.keys(cl);
  WX.keys = keys;
  var cacheKey = keys.join(";") + "|" + r.a + "|" + r.b;
  var c = null; try { c = JSON.parse(store.get("wx") || "null"); } catch (e) {}
  if (c && c.key === cacheKey) { WX.data = c.data; WX.t = c.t; }
  if (!force && c && c.key === cacheKey && Date.now() - c.t < 36e5) { WX.status = "ok"; WX.stale = false; fillWx(); return; }
  if (!navigator.onLine && WX.data) { WX.status = "ok"; WX.stale = true; fillWx(); return; }
  var url = "https://api.open-meteo.com/v1/forecast?latitude=" + keys.map(function (k) { return cl[k][0]; }).join(",") + "&longitude=" + keys.map(function (k) { return cl[k][1]; }).join(",") +
    "&hourly=temperature_2m,precipitation_probability,wind_speed_10m&daily=temperature_2m_max,temperature_2m_min,precipitation_probability_max,sunset&timezone=" + encodeURIComponent(T.tz) + "&start_date=" + r.a + "&end_date=" + r.b;
  WX.status = WX.data ? "ok" : "loading"; fillWx();
  fetch(url).then(function (res) { if (!res.ok) throw new Error(res.status); return res.json(); }).then(function (j) {
    var arr = Array.isArray(j) ? j : [j];
    var out = {}; keys.forEach(function (k, i) { out[k] = arr[i]; });
    WX.data = out; WX.t = Date.now(); WX.stale = false; WX.status = "ok";
    store.set("wx", JSON.stringify({ key: cacheKey, t: WX.t, data: out }));
    fillWx();
  }).catch(function () {
    if (WX.data) { WX.stale = true; WX.status = "ok"; } else WX.status = "fail";
    fillWx();
  });
}
function wxDaily(d) {
  var p = P[d.wxPlace]; if (!p || !WX.data || !WX.data[p._k] || !WX.data[p._k].daily) return null;
  var dl = WX.data[p._k].daily, i = dl.time.indexOf(d.date); if (i < 0) return null;
  return { max: dl.temperature_2m_max[i], min: dl.temperature_2m_min[i], pop: dl.precipitation_probability_max[i], sun: (dl.sunset[i] || "").slice(11, 16) };
}
function wxStopTxt(e) {
  var p = anchor(e); if (!p || p.noWx || !WX.data || !WX.data[p._k] || !WX.data[p._k].hourly) return "";
  if ((e.stz || T.off) !== T.off) return "";
  var h = WX.data[p._k].hourly, ds = days[e.day - 1].date, hh = (e.s.indexOf("+1 ") === 0 ? "00" : e.s.slice(0, 2));
  var i = h.time.indexOf(ds + "T" + hh + ":00"); if (i < 0) return "";
  return hh + ":00대 " + Math.round(h.temperature_2m[i]) + "℃, 강수 " + (h.precipitation_probability[i] == null ? "-" : h.precipitation_probability[i]) + "%, 바람 " + Math.round(h.wind_speed_10m[i]) + "km/h";
}
function wxStatusLine() {
  if (WX.status === "past") return "여행이 끝나 날씨를 조회하지 않습니다.";
  if (WX.status === "far") return "아직 조회할 수 없습니다. 예보 범위(약 16일) 밖입니다 — " + mdOf(WX.msg) + "부터 조회됩니다.";
  if (WX.status === "loading") return "날씨를 불러오는 중입니다…";
  if (WX.status === "fail") return "날씨를 가져오지 못했습니다. 일정은 그대로 사용할 수 있습니다. 홍콩천문대에서 직접 확인하세요.";
  if (WX.status === "ok") { var t = new Date(WX.t); return (WX.stale ? "주의: 이전 조회값입니다(갱신 실패), " : "") + "조회 " + mdOf(ymdIn(T.tz, WX.t)) + " " + hmIn(T.tz, WX.t) + " (홍콩시간), Open-Meteo 예보(좌표 대략값, 참고용)"; }
  return "";
}
function dailyHTML(d) {
  var w = wxDaily(d);
  if (w) return "최고 " + Math.round(w.max) + "℃ / 최저 " + Math.round(w.min) + "℃, 강수확률 " + (w.pop == null ? "-" : w.pop) + "%, 일몰 " + w.sun;
  if (WX.status === "ok") return "이 날짜는 예보 범위 밖이라 아직 조회할 수 없습니다.";
  return wxStatusLine();
}
function fillWx() {
  $$("[data-wxday]").forEach(function (el) { el.textContent = dailyHTML(days[+el.getAttribute("data-wxday") - 1]); });
  $$("[data-wxev]").forEach(function (el) {
    var id = el.getAttribute("data-wxev"), ev = null;
    days.forEach(function (d) { d.events.forEach(function (e) { if (e.id === id) ev = e; }); });
    var t = ev ? wxStopTxt(ev) : ""; el.textContent = t; el.hidden = !t;
  });
  $$("[data-wxline]").forEach(function (el) { el.textContent = wxStatusLine(); });
}

/* ---------- 지금 / 다음 ---------- */
function nowInfo() {
  var n = nowMs(), all = [];
  days.forEach(function (d) { all = all.concat(d.events); });
  if (!all.length) return { st: "none" };
  var real = all.filter(function (e) { return e.k !== "move"; });
  var first = Math.min.apply(null, real.map(function (e) { return e.ts; })), last = Math.max.apply(null, real.map(function (e) { return e.te || e.ts; }));
  var today = ymdIn(HOME_TZ, n);
  if (n < first) return { st: "before", dd: diffDays(today, T.start), next: all.filter(function (e) { return e.k !== "move" && e.k !== "opt"; })[0] };
  if (n >= last) return { st: "after" };
  var core = all.filter(function (e) { return e.k !== "move" && e.te && e.ts <= n && n < e.te; });
  var cur = core.filter(function (e) { return e.k !== "opt"; });
  var curOpt = core.filter(function (e) { return e.k === "opt"; });
  var mv = all.filter(function (e) { return e.k === "move" && e.te && e.ts <= n && n < e.te; })[0];
  var nx = all.filter(function (e) { return e.k !== "move" && e.k !== "opt" && e.ts > n; }).sort(function (a, b) { return a.ts - b.ts; })[0];
  var nxOpt = all.filter(function (e) { return e.k === "opt" && e.ts > n && (!nx || e.ts < nx.ts); }).sort(function (a, b) { return a.ts - b.ts; })[0];
  return { st: "during", cur: cur, curOpt: curOpt, mv: mv, next: nx, nextOpt: nxOpt };
}
function evLine(e, pre) {
  var p = anchor(e), nm = e.title || (p && p.ko) || "";
  return '<a class="nowline" href="#/day/' + e.day + '"><span class="tm">' + (pre || "") + esc(e.s ? tfmt(e.s) : "") + (e.e ? "~" + esc(tfmt(e.e)) : "") + "</span> " + esc(nm) + (e.k === "opt" ? ' <span class="badge opt">선택</span>' : "") + "</a>";
}
function nowHTML() {
  var i = nowInfo(), h = '<div class="nowcard"><h2>시간표상 지금과 다음</h2><p class="sm muted">계획 시간표 기준이며 GPS 위치가 아닙니다. 홍콩시간 ' + hmIn(T.tz, nowMs()) + "</p>";
  if (i.st === "before") {
    h += '<div class="state">여행 전, ' + (i.dd > 0 ? "출발까지 D-" + i.dd : "D-Day") + "</div>";
    if (i.next) h += '<div class="row"><b>첫 일정</b>' + evLine(i.next, mdOf(days[0].date) + " ") + "</div>";
  } else if (i.st === "after") {
    h += '<div class="state">여행 종료</div><p class="muted">모든 일정이 끝났습니다.</p>';
  } else if (i.st === "during") {
    h += '<div class="state">여행 중</div>';
    h += '<div class="row"><b>지금</b>' + (i.cur.length ? i.cur.map(function (e) { return evLine(e); }).join("") : (i.mv ? '<span class="nowline">이동 중, ' + esc(i.mv.by) + "</span>" : '<span class="nowline muted">시간표상 진행 중인 일정이 없습니다(여유 시간)</span>')) + (i.curOpt.length ? i.curOpt.map(function (e) { return '<span class="nowline muted">선택 일정 시간대: ' + esc(e.title) + "</span>"; }).join("") : "") + "</div>";
    h += '<div class="row"><b>다음</b>' + (i.next ? evLine(i.next) : '<span class="nowline muted">남은 필수 일정이 없습니다</span>') + (i.nextOpt ? '<span class="nowline muted">그 전 선택 일정: ' + esc(i.nextOpt.title) + " " + esc(i.nextOpt.s) + "</span>" : "") + "</div>";
  } else h += "<p>일정이 없습니다.</p>";
  return h + "</div>";
}

/* ---------- 사진과 아이콘 ---------- */
function dayImg(n) {
  var p = D.photos[n - 1];
  return '<img class="art" src="' + p.src + '" alt="' + esc(p.alt) + '" style="object-position:' + p.pos + (p.light ? ";filter:brightness(" + p.light + ")" : "") + '">';
}
function photoCredits() {
  return "<section class='card'><h2 class='h3'>사진 출처</h2><ul class='src'>" + D.photos.map(function (p, i) { return "<li>" + (i + 1) + '일차: <a href="' + p.page + '" target="_blank" rel="noopener noreferrer">' + esc(p.alt) + "</a>, " + esc(p.by) + ", " + esc(p.lic) + "</li>"; }).join("") + "</ul><p class='muted sm'>Wikimedia Commons 원본을 줄이고, 화면에 맞춰 잘라 보여줍니다. CC BY-SA 4.0 조건: <a href='https://creativecommons.org/licenses/by-sa/4.0/deed.ko' target='_blank' rel='noopener noreferrer'>creativecommons.org</a></p></section>";
}
var ICONS = {
  plane: '<path d="M10 14 3 11l2-2 7 1 5-6c1-1 3-1 3 0s0 2-1 3l-6 5 1 7-2 2-3-7-3 3v3l-2 1-1-4-3-2 1-1h3z"/>',
  bed: '<path d="M3 18V6m0 8h18v4M7 11h.01M11 14v-4h7a3 3 0 0 1 3 3v1"/>',
  camera: '<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',
  food: '<path d="M6 3v7a2 2 0 0 0 4 0V3M8 3v18M17 21v-7m0 0c-4 0-3-11 0-11s0 11 0 11z"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  move: '<path d="M6 16V6a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v10zM6 11h12M8 16v3m8-3v3M9 13.5h.01M15 13.5h.01"/>',
  pin: '<path d="M12 21s7-6 7-11a7 7 0 0 0-14 0c0 5 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/>',
  home: '<path d="m3 11 9-7 9 7M5 10v10h14V10"/>',
  map: '<path d="m3 6 6-2 6 2 6-2v14l-6 2-6-2-6 2zM9 4v14M15 6v14"/>',
  talk: '<path d="M4 5h16v11H10l-4 4v-4H4z"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5h.01"/>'
};
function ico(n) { return '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true">' + ICONS[n] + "</svg>"; }
function dayPhoto(d, tag) {
  return '<div class="photo">' + dayImg(d.n) + '<div class="cap"><span>' + d.n + "일차, " + mdOf(d.date) + "(" + d.wd + ")</span><" + tag + ">" + esc(d.title) + "</" + tag + '><span class="where">' + ico("pin") + esc(d.area) + "</span></div></div>";
}

/* ---------- 한눈에 ---------- */
function reservationHTML() {
  var h = D.stays[0];
  var fl = D.flights.map(function (f) { return "<li><b>" + esc(f.code) + "</b> " + esc(f.from) + " → " + esc(f.to) + "<br>" + esc(f.dep) + " → " + esc(f.arr) + "</li>"; }).join("");
  var total = D.flightPrice + h.price;
  return '<details class="card fold" open-print><summary>예약 정보와 계획 가정</summary><div class="foldbody"><h4>항공 ' + confChip("ok") + "</h4><ul>" + fl + "</ul><p>항공 " + won(D.flightPrice) + "</p>" +
    "<h4>숙소 " + confChip("ok") + "</h4><p>" + esc(h.ko) + ", " + esc(h.room) + ", " + esc(h.meals) + "<br>" + mdOf(h.in) + " 체크인, " + mdOf(h.out) + " 체크아웃, " + diffDays(h.in, h.out) + "박, " + won(h.price) + "</p>" +
    "<p class='sum'>확정 예약 합계 " + won(total) + " (1인 기준). 현지 식비는 식당별 추정값만 있고 교통·입장료는 <b>미정</b>입니다.</p><h4>적용한 가정</h4><ul>" +
    "<li>일정 기간은 12/24~12/29입니다. 12/29 00:15에 출발하므로 현지 숙박은 4박이고 달력상 6일입니다.</li>" +
    "<li>예산은 요청서에 '4인 기준'으로 적혀 있으나 인원이 1명이라 1인 기준으로 계산했습니다.</li>" +
    "<li>첨부 일정표(4박 5일)를 6일 구성으로 옮겼습니다. 12/28 밤 공항 이동, 12/29 귀국 비행을 별도로 두었습니다.</li>" +
    "<li>여행 강도 '보통'에 맞춰 타이퀀·케네디 타운·핑섹·란콰이퐁은 <b>선택 일정</b>으로 접었습니다.</li>" +
    "<li>이동시간은 첨부 기재값 또는 계획상 추정이며, 지도·교통 앱 '조회값'은 없습니다. 거리 조회값도 없습니다.</li>" +
    "<li>장소 좌표는 지도·날씨용 대략값입니다. 한글 발음은 참고용입니다.</li>" +
    "<li>식당 영업시간은 구글 지도에서 확인했고 1인 예산은 추정값입니다. 관광지 운영시간·교통 요금·막차는 공식 사이트를 확인하지 못해 '확인 필요'입니다.</li></ul></div></details>";
}
function overviewHTML(print) {
  var h = "";
  if (!print) h += '<section class="hero"><h1>' + esc(T.brand) + "</h1><p>" + esc(T.tagline) + ".</p><p class='when'>" + mdOf(T.start) + "(" + wdOf(T.start) + ")부터 " + mdOf(T.end) + "(" + wdOf(T.end) + ")까지</p><ul class='stats'>" + [["clock", "4박 6일", "여행 기간"], ["pin", "2개 지역", "홍콩, 마카오"], ["bed", "4박", "포트리스 힐 숙소"], ["plane", "1명", "인천 출발"]].map(function (s) { return "<li>" + ico(s[0]) + "<b>" + s[1] + "</b><span>" + s[2] + "</span></li>"; }).join("") + "</ul></section>";
  else h += "<h1>" + esc(T.brand) + "</h1><p>" + esc(tripLabel) + ", " + mdOf(T.start) + "~" + mdOf(T.end) + ", " + esc(T.transport) + "</p>";
  if (!print) h += '<div id="nowbox">' + nowHTML() + "</div>";
  h += '<section class="card"><h2>전체 이동 순서</h2><ol class="flow">' + [{ t: "인천공항" }].concat(days.map(function (d) { return { t: d.area, n: d.n }; })).concat([{ t: "자택 (택시 귀가)" }]).map(function (s) { return "<li>" + (s.n ? '<a href="#/day/' + s.n + '">' + s.n + "일차, " + esc(s.t) + "</a>" : esc(s.t)) + "</li>"; }).join("") + "</ol>" +
    (print ? "" : '<div class="btnrow">' + '<a class="btn primary" href="#/map">여행 지도</a><a class="btn" href="#/check">준비물·예약 체크리스트</a>' + ext(gq(pq(P.hotel)), "숙소 지도") + "</div>") + "</section>";
  var mv = days.map(dayMoveMin), tot = mv.reduce(function (a, b) { return a + b; }, 0);
  h += '<section><h2>날짜별 요약</h2><div class="daygrid">' + days.map(function (d, i) {
    var must = dayStops(d).filter(function (e) { return e.k === "must"; }).slice(0, 3).map(function (e) { return P[e.place].ko; }).join(", ");
    return '<a class="daycard" href="#/day/' + d.n + '">' + dayPhoto(d, "h3") + "<div class='body'><p class='must'>" + esc(must || d.area) + "</p><p class='sm'>" + esc(d.desc.split(". ")[0].replace(/\.$/, "")) + ".</p><p class='mv'>이동 배정 합계 " + mv[i] + "분</p><p class='wx sm' data-wxday='" + d.n + "'></p></div></a>";
  }).join("") + "</div></section>";
  h += '<section class="card"><h2>전체 이동량</h2><p>이동 시간 합계(일정에 배정한 값) <b>' + Math.floor(tot / 60) + "시간 " + (tot % 60) + "분</b> (" + days.map(function (d, i) { return d.n + "일차 " + mv[i] + "분"; }).join(" / ") + ")</p><p class='muted'>이동 거리는 조회하지 않았습니다(조회값 없음). 시간은 첨부 일정표 기재와 계획상 추정이며 항공 시간은 제외했습니다.</p></section>";
  h += '<section class="card"><h2>날짜별 날씨</h2><ul class="wxlist">' + days.map(function (d) { return "<li><b>" + d.n + "일차 " + mdOf(d.date) + "(" + d.wd + ")</b> <span data-wxday='" + d.n + "'></span></li>"; }).join("") + "</ul><p class='muted sm' data-wxline></p></section>";
  var hl = []; days.forEach(function (d) { dayStops(d).forEach(function (e) { var p = P[e.place]; if (p.hl && !hl.some(function (x) { return x.id === e.place; })) hl.push({ id: e.place, p: p, d: d }); }); });
  h += "<section><h2>이번 여행의 핵심 장소</h2><div class='hlgrid'>" + hl.map(function (x) { return '<a class="card hl" href="#/day/' + x.d.n + '" style="--dc:' + x.d.color + '"><span class="badge must">핵심</span><h3>' + esc(x.p.ko) + "</h3>" + (x.p.local ? '<span class="pron" lang="zh-HK">' + esc(x.p.local) + "</span>" : "") + "<p class='sm'>" + esc(x.p.why || "") + "</p><p class='sm muted'>" + x.d.n + "일차, " + mdOf(x.d.date) + "</p></a>"; }).join("") + "</div></section>";
  h += reservationHTML();
  return h;
}

/* ---------- 날짜별 일정 ---------- */
function stopCard(e, print) {
  var p = P[e.place], must = e.k === "must";
  var why = e.why || (p && p.why), todo = e.todo || (p && p.todo) || [], stay = e.stay || (p && p.stay), cost = e.cost || (p && p.cost) || "확인 필요";
  var h = '<article class="stop ' + (must ? "must" : "opt") + '" id="' + e.id + '"><div class="time">' + esc(tfmt(e.s)) + "~" + esc(tfmt(e.e)) + tz(e, 1) + '</div>' + ico("camera") + '<h3>' + esc(e.title) + ' <span class="badge ' + (must ? "must" : "opt") + '">' + (must ? "필수" : "선택") + "</span></h3>";
  if (p) h += '<div class="names">' + esc(p.ko) + " " + locBtn(p.local, p.pron, p.ko, p.mean) + "</div>";
  if (e.k === "opt") h += '<p class="optinfo">' + esc(e.add || "") + (e.win ? ", 이용 가능 시간대 " + esc(e.win) : "") + "</p>";
  if (why) h += "<p>" + esc(why) + "</p>";
  if (e.note) h += '<p class="note">' + esc(e.note) + " " + (e.conf ? confChip(e.conf) : "") + "</p>";
  if (todo.length) h += "<ul class='todo'>" + todo.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + "</ul>";
  if (p) {
    h += "<dl class='meta'><dt>체류</dt><dd>" + (stay ? stay + "분 (일정 배정)" : "미정") + "</dd><dt>예산</dt><dd>" + esc(cost) + " " + confChip(cost === "확인 필요" || /확인 필요/.test(cost) ? "check" : "plan") + "</dd>";
    if (p.access) h += "<dt>접근</dt><dd>" + esc(p.access) + "</dd>";
    h += "<dt>입장·주차</dt><dd>주차 해당 없음(대중교통). 입장 정보는 공식 안내에서 확인하세요.</dd>";
    if (p.tip) h += "<dt>참고</dt><dd>" + esc(p.tip) + " " + confChip(p.tipConf || "plan") + "</dd>";
    h += "</dl>";
  }
  h += '<p class="wxstop sm" data-wxev="' + e.id + '" hidden></p>';
  if (p) {
    h += '<div class="btnrow">' + ext(gq(pq(p)), "지도") + ext(gdir(pq(P.hotel), pq(p)), "길찾기") + copyBtn(p.local || p.ko, "장소명 복사") + (p.local && p.local !== p.ko ? speakBtns(p.local, "p-" + e.place + e.id) : "") +
      (p.off ? ext(p.off.u, "" + esc(p.off.t)) : ext("https://www.google.com/search?q=" + encodeURIComponent((p.local || p.ko) + " official"), "공식 안내 검색")) + "</div>";
    if (e.place === "peak") h += '<p class="note sm">라이브캠: 공식 제공 여부를 <a href="https://www.thepeak.com.hk/" target="_blank" rel="noopener noreferrer">피크 공식 사이트</a>에서 확인하세요(확인 필요).</p>';
  }
  h += "</article>";
  if (e.k === "opt" && !print) return '<details class="optwrap"><summary><span class="badge opt">선택</span> ' + esc(e.title) + ' <span class="sm">' + esc(e.s) + "~" + esc(tfmt(e.e)) + "</span></summary>" + h + "</details>";
  return h;
}
function mealCard(e, d) {
  var list = (e.ids || []).map(function (id) { return D.restaurants.filter(function (r) { return r.id === id; })[0]; }).filter(Boolean);
  var h = '<article class="stop meal" id="' + e.id + '"><div class="time">' + esc(e.s) + "~" + esc(tfmt(e.e)) + '</div>' + ico("food") + '<h3>' + esc(e.meal) + ", " + esc(e.title) + ' <span class="badge ext">외부 식사</span></h3>';
  if (e.note) h += '<p class="note">' + esc(e.note) + "</p>";
  h += "<ul class='cands'>" + list.map(function (r) { return "<li><b>" + esc(r.ko) + "</b> " + locBtn(r.local, r.pron, r.ko) + " <span class='sm muted'>" + esc(r.menu) + ", " + esc(r.area) + "</span>" + "<span class='sm cinfo'>" + esc(r.hours) + ", " + esc(r.budget) + " 추정" + (r.warn ? "<br><b class='warn'>주의: " + esc(r.warn) + "</b>" : "") + "</span>" + ext(gq(r.q), "지도") + sayHTML(r) + (dishHTML(r) ? "<details class='menu'><summary>대표 메뉴</summary>" + dishHTML(r) + "</details>" : "") + "</li>"; }).join("") + "</ul>";
  h += '<div class="btnrow"><a class="btn" href="#/food/' + d.n + '">식당 후보 전체 보기</a></div></article>';
  return h;
}
function simpleCard(e) {
  var p = P[e.place];
  return '<article class="stop ' + (e.k === "flight" ? "flight" : "rest") + '" id="' + e.id + '"><div class="time">' + esc(tfmt(e.s)) + "~" + esc(tfmt(e.e)) + tz(e, 1) + "</div>" + ico(e.k === "flight" ? "plane" : e.place === "hotel" ? "bed" : "clock") + "<h3>" + esc(e.title) + "</h3>" +
    (e.why ? "<p>" + esc(e.why) + "</p>" : "") + (e.note ? '<p class="note">' + esc(e.note) + " " + (e.conf ? confChip(e.conf) : "") + "</p>" : (e.conf ? "<p>" + confChip(e.conf) + "</p>" : "")) +
    (e.todo ? "<ul class='todo'>" + e.todo.map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("") + "</ul>" : "") +
    (p && e.place === "hotel" ? '<div class="btnrow">' + ext(gq(pq(p)), "지도") + ext(gdir("", pq(p)), "길찾기") + "</div>" : "") + "</article>";
}
function moveRow(d, i) {
  var e = d.events[i], prev = null, next = null, j;
  for (j = i - 1; j >= 0; j--) if (d.events[j].k !== "move" && anchor(d.events[j])) { prev = anchor(d.events[j]); break; }
  for (j = i + 1; j < d.events.length; j++) if (d.events[j].k !== "move" && anchor(d.events[j])) { next = anchor(d.events[j]); break; }
  var link = prev && next && prev !== next ? ext(gdir(pq(prev), pq(next)), "구간 길찾기") : "";
  return '<div class="move">' + ico("move") + '<div><b>이동, 일정 배정 ' + e.min + "분</b> <span class='sm muted'>(조회값 없음, " + esc(e.src || "추정") + ")</span><br>" + esc(e.by) + (link ? "<br>" + link : "") + "</div></div>";
}
function dayHTML(d, print) {
  var stops = dayStops(d), fe = d.events.filter(function (e) { return e.k !== "move"; });
  var first = fe[0], last = fe[fe.length - 1];
  var h = '<section class="dayhead">' + dayPhoto(d, "h1") + "<div class='body'><p>" + esc(d.desc) + "</p><p class='mode'><b>운영 방식</b> " + esc(d.mode) + "</p></div></section>";
  if (!print) h += '<div class="btnrow sticky-actions"><a class="btn primary" href="#/map/' + d.n + '">오늘 지도</a><a class="btn" href="#/food/' + d.n + '">식당 후보</a>' + ext(gdir("", pq(P.hotel)), "숙소 길찾기") + ext(dayRoute(d), "오늘 전체 경로") + "</div>";
  h += '<div class="card"><h2 class="h3">이동·여유·날씨</h2><p>이동 배정 합계 <b>' + dayMoveMin(d) + "분</b>, 이동 거리 조회값 없음, 일정 시간대 " + (first ? esc(tfmt(first.s)) : "-") + "~" + (last ? esc(tfmt(last.e || last.s)) : "-") + "</p><p class='muted sm'>식사·대기·도보·체크인 시간은 각 일정의 시간 범위에 포함해 배정했습니다. 선택 일정은 기본 경로에 넣지 않았습니다.</p><p class='wx' data-wxday='" + d.n + "'></p></div>";
  h += '<h2>시간순 일정</h2><div class="timeline">';
  d.events.forEach(function (e, i) {
    if (e.k === "move") h += moveRow(d, i);
    else if (e.k === "must" || e.k === "opt") h += stopCard(e, print);
    else if (e.k === "meal") h += mealCard(e, d);
    else h += simpleCard(e);
  });
  h += "</div>";
  if (d.alts && d.alts.length) h += '<section class="card"><h2 class="h3">날씨·컨디션이 달라지면 (대안)</h2><ul>' + d.alts.map(function (a) { return "<li>" + esc(a) + "</li>"; }).join("") + "</ul></section>";
  if (d.extras && d.extras.length) h += '<section class="card"><h2 class="h3">동선 위에서 더 들를 곳 (기본 일정에는 넣지 않음)</h2><ul>' + d.extras.map(function (x) { return "<li><b>" + esc(x.place) + "</b><br><span class='sm'>시간대 " + esc(x.win) + ", " + esc(x.add) + ", 예상 체류 " + esc(x.stay) + "</span></li>"; }).join("") + "</ul></section>";
  var inStay = D.stays.filter(function (s) { return d.date >= s.in && d.date < s.out; })[0];
  h += '<section class="card"><h2 class="h3">오늘 숙소</h2>' + (inStay ? "<p><b>" + esc(inStay.ko) + "</b> " + locBtn(inStay.local, inStay.pron, inStay.ko) + "<br>" + esc(inStay.room) + ", " + esc(inStay.meals) + "</p><div class='btnrow'>" + ext(gdir("", pq(P[inStay.place])), "길찾기") + '<a class="btn" href="#/stay">숙소 정보</a></div>' : "<p>오늘은 숙박이 없습니다" + (d.date === D.stays[0].out ? " (체크아웃 후 짐 보관 → 밤 비행기)." : ".") + "</p>") + "</section>";
  if (!print) h += '<nav class="prevnext">' + (d.n > 1 ? '<a class="btn" href="#/day/' + (d.n - 1) + '">' + (d.n - 1) + "일차 보기</a>" : "<span></span>") + (d.n < totalDays ? '<a class="btn primary" href="#/day/' + (d.n + 1) + '">' + (d.n + 1) + "일차 보기</a>" : '<a class="btn primary" href="#/prep">출발 준비 보기</a>') + "</nav>";
  return h;
}

/* ---------- 지도 ---------- */
var mapState = { day: 0, lock: true, sel: null, route: false, all: false };
/* 구글 지도 (API 키 없이 쓰는 삽입 지도) */
var GBASE = "https://maps.google.com/maps?hl=ko&output=embed";
function gembed(p, route) {
  return route && p !== P.hotel ? GBASE + "&dirflg=r&saddr=" + encodeURIComponent(pq(P.hotel)) + "&daddr=" + encodeURIComponent(pq(p)) : GBASE + "&z=16&q=" + encodeURIComponent(pq(p));
}
/* 하루 방문 순서: 필수 장소를 A, B, C … 순서로 연결 */
function orderStops(n) {
  var list = mapPins(n).filter(function (x) { return x.e.k === "must"; }).map(function (x) { return x.p; });
  if (list.length < 2) list.unshift(P.hotel);
  return list.slice(0, 10);
}
function orderEmbed(n) {
  var q = orderStops(n).map(function (p) { return encodeURIComponent(pq(p)); });
  return GBASE + "&dirflg=" + (days[n - 1].routeMode || "d") + "&saddr=" + q[0] + "&daddr=" + q.slice(1).join("+to:");
}
function mapPins(fd) {
  var pins = [];
  days.forEach(function (d) {
    if (fd && d.n !== fd) return;
    var n = 0;
    d.events.forEach(function (e) {
      if ((e.k === "must" || e.k === "opt") && P[e.place] && e.place !== "hotel") {
        if (e.k === "must") n++;
        pins.push({ id: "p" + e.id, e: e, d: d, p: P[e.place], num: e.k === "must" ? n : null });
      }
    });
  });
  return pins;
}
function mapHTML(fd) {
  var pins = mapPins(fd);
  var h = '<h1>여행 지도</h1><div class="chips"><a class="chip-btn ' + (!fd ? "on" : "") + '" href="#/map">전체</a>' + days.map(function (d) { return '<a class="chip-btn ' + (fd === d.n ? "on" : "") + '" style="--dc:' + d.color + '" href="#/map/' + d.n + '"><i class="dot"></i>' + d.n + "일차</a>"; }).join("") + "</div>";
  h += '<div class="btnrow"><button type="button" class="btn" id="mapLock" data-act="maplock">지도 조작 켜기</button>' +
    (fd && mapPins(fd).some(function (x) { return x.e.k === "must"; }) ? '<button type="button" class="btn" data-act="maporder">오늘 방문 순서</button>' : "") +
    '<button type="button" class="btn" data-act="maproute" aria-pressed="false">숙소에서 가는 길</button><button type="button" class="btn" data-act="maphotel">숙소</button></div>';
  h += '<p class="mapcap"><b id="mapcap"></b></p><div id="mapbox" class="mapbox" aria-label="구글 여행 지도"><p class="maploading">지도를 불러오는 중… (인터넷 필요)</p></div>';
  h += '<p class="note sm">\'오늘 방문 순서\'는 필수 장소를 A, B, C 순서로 이은 구글 지도 경로입니다. 순서 확인용이며 실제 대중교통 이동 경로는 \'숙소에서 가는 길\'이나 각 장소의 길찾기를 이용하세요.</p>';
  h += "<h2>방문 순서</h2>";
  (fd ? days.filter(function (d) { return d.n === fd; }) : days).forEach(function (d) {
    var dp = pins.filter(function (x) { return x.d === d; });
    h += '<div class="card maplist" style="--dc:' + d.color + '"><h3><i class="dot"></i>' + d.n + "일차 " + mdOf(d.date) + "(" + d.wd + "), " + esc(d.title) + "</h3><ol>" + dp.map(function (x) {
      return '<li class="' + (x.e.k === "opt" ? "isopt" : "") + '"><button type="button" class="pinbtn" data-act="pin" data-id="' + x.id + '"><span class="pinno">' + (x.num ? String.fromCharCode(64 + x.num) : "◆") + "</span> <b>" + esc(x.p.ko) + "</b>" + (x.e.k === "opt" ? ' <span class="badge opt">선택</span>' : "") + '<span class="sm muted">, ' + esc(x.e.s) + "</span></button>" + ext(gq(pq(x.p)), "지도") + ext(gdir(pq(P.hotel), pq(x.p)), "길찾기") + "</li>";
    }).join("") + "</ol></div>";
  });
  return h;
}
function drawGoogle() {
  var box = $("#mapbox"); if (!box) return;
  if (!navigator.onLine) { box.innerHTML = '<p class="maploading">오프라인이라 구글 지도를 불러올 수 없습니다. 아래 방문 순서 목록은 계속 볼 수 있습니다.</p>'; return; }
  var cur = null;
  mapPins(mapState.day).forEach(function (x) { if (x.id === mapState.sel) cur = x; });
  var p = cur ? cur.p : P.hotel, src, cap;
  if (mapState.all && mapState.day) { src = orderEmbed(mapState.day); cap = mapState.day + "일차 방문 순서: " + orderStops(mapState.day).map(function (s, i) { return String.fromCharCode(65 + i) + " " + s.ko; }).join(" → "); }
  else { src = gembed(p, mapState.route); cap = (mapState.route && p !== P.hotel ? "숙소 → " : "") + p.ko; }
  box.innerHTML = '<iframe title="구글 지도" src="' + esc(src) + '" referrerpolicy="no-referrer-when-downgrade" allowfullscreen class="' + (mapState.lock ? "locked" : "") + '"></iframe>';
  $("#mapcap").textContent = cap;
  $$(".pinbtn").forEach(function (b) { b.classList.toggle("on", !mapState.all && b.getAttribute("data-id") === mapState.sel); });
  var r = $('[data-act="maproute"]'); r.classList.toggle("on", mapState.route && !mapState.all); r.setAttribute("aria-pressed", mapState.route);
  var o = $('[data-act="maporder"]'); if (o) o.classList.toggle("on", mapState.all);
}
function initMap(fd) {
  mapState.lock = true; mapState.route = false; mapState.sel = null; mapState.all = !!fd && mapPins(fd).some(function (x) { return x.e.k === "must"; });
  drawGoogle();
}

/* ---------- 식당 ---------- */
var foodState = { menu: "전체", meal: "전체" };
function foodHTML(fd) {
  var menus = ["전체"].concat(D.restaurants.map(function (r) { return r.menu; }).filter(function (v, i, a) { return a.indexOf(v) === i; }));
  var meals = ["전체", "조식", "점심", "저녁", "간식", "카페"];
  var h = "<h1>식당 후보</h1><p class='muted'>모두 후보입니다. 예약·영업 여부는 확정되지 않았습니다. 영업시간은 구글 지도(12/19~22 조회) 기준이며 크리스마스에는 달라질 수 있습니다. 1인 예산은 추정값이거나 구글 지도의 이용자 제공 범위입니다(HK$1=₩190, MOP1=₩185 가정). 메뉴 가격은 12월 19~22일 웹 검색에서 찾은 후기·기사·배달앱 값이며 매장 공식 가격표가 아닙니다. 찾지 못한 가격은 비워 두었습니다.</p>";
  h += '<div class="chips"><span class="lab">날짜</span><a class="chip-btn ' + (!fd ? "on" : "") + '" href="#/food">전체</a>' + days.filter(function (d) { return D.restaurants.some(function (r) { return r.days.indexOf(d.n) >= 0; }); }).map(function (d) { return '<a class="chip-btn ' + (fd === d.n ? "on" : "") + '" href="#/food/' + d.n + '">' + d.n + "일차</a>"; }).join("") + "</div>";
  h += '<div class="chips"><span class="lab">식사</span>' + meals.map(function (m) { return '<button type="button" class="chip-btn ' + (foodState.meal === m ? "on" : "") + '" data-act="fmeal" data-v="' + m + '">' + m + "</button>"; }).join("") + "</div>";
  h += '<div class="chips"><span class="lab">메뉴</span>' + menus.map(function (m) { return '<button type="button" class="chip-btn ' + (foodState.menu === m ? "on" : "") + '" data-act="fmenu" data-v="' + esc(m) + '">' + esc(m) + "</button>"; }).join("") + "</div>";
  var list = D.restaurants.filter(function (r) { return (!fd || r.days.indexOf(fd) >= 0) && (foodState.meal === "전체" || r.meal === foodState.meal) && (foodState.menu === "전체" || r.menu === foodState.menu); });
  h += '<p class="sm muted">' + list.length + "곳</p><div class='foodlist'>" + (list.map(function (r) {
    var alt = r.wait ? D.restaurants.filter(function (o) { return o.id !== r.id && o.days[0] === r.days[0] && o.meal === r.meal; }).slice(0, 2).map(function (o) { return o.ko; }).join(", ") : "";
    return '<article class="card food"><div class="fhead"><span class="badge ext">' + esc(r.meal) + "</span> <span class='sm muted'>" + r.days.map(function (n) { return n + "일차"; }).join(", ") + (r.main ? ", 대표 후보" : "") + "</span></div><h3>" + esc(r.ko) + "</h3><div class='names'>" + (locBtn(r.local, r.pron, r.ko) || '<span class="chip c-check">현지어 표기 확인 필요</span>') + "</div><p><b>" + esc(r.menu) + "</b>, " + esc(r.why) + "</p><dl class='meta'><dt>지역</dt><dd>" + esc(r.area) + "</dd><dt>1인 예산</dt><dd>" + esc(r.budget) + " " + confChip("plan") + "</dd><dt>영업</dt><dd>" + esc(r.hours) + " <span class='sm muted'>(구글 지도 12/19~22)</span>" + (r.warn ? "<br><b class='warn'>주의: " + esc(r.warn) + "</b>" : "") + (r.closed ? "<br>" + esc(r.closed) : "") + "</dd><dt>주소</dt><dd>" + esc(r.addr) + "</dd><dt>접근</dt><dd>" + esc(r.access) + "</dd>" + (alt ? "<dt>대기 대안</dt><dd>줄이 길면 같은 구역·같은 끼니의 " + esc(alt) + "</dd>" : "") + '</dl>' + sayHTML(r) + (dishHTML(r) ? '<h4>대표 메뉴</h4>' + dishHTML(r) : '') + '<div class="btnrow">' + ext(gq(r.q), "지도") + ext("https://www.google.com/search?q=" + encodeURIComponent((r.local || r.ko) + " official"), "공식 안내 검색") + copyBtn(r.local || r.ko) + "</div></article>";
  }).join("") || "<p>조건에 맞는 후보가 없습니다.</p>") + "</div>";
  return h;
}

/* ---------- 현지어 ---------- */
var talkCat = "전체";
function talkHTML() {
  var cats = ["전체"].concat(D.phrases.map(function (p) { return p.c; }).filter(function (v, i, a) { return a.indexOf(v) === i; }));
  var h = "<h1>현지어 한마디</h1><p class='muted'>홍콩·마카오는 광둥어(번체 한자)를 씁니다. 한글 발음은 참고용입니다. 음성은 기기의 음성 합성을 사용하며 오프라인 음성은 보장하지 않습니다.</p>";
  var hot = D.stays[0];
  h += '<div class="card"><h3>내 숙소 이름 보여주기</h3><button type="button" class="loc" lang="zh-HK" data-act="big" data-l="' + esc(hot.local) + '" data-p="' + esc(hot.pron) + '" data-k="' + esc(hot.ko) + '">' + esc(hot.local) + "</button> <span class='pron'>" + esc(hot.pron) + "</span></div>";
  h += '<div class="chips">' + cats.map(function (c) { return '<button type="button" class="chip-btn ' + (talkCat === c ? "on" : "") + '" data-act="tcat" data-v="' + c + '">' + c + "</button>"; }).join("") + "</div><div class='phr'>";
  D.phrases.forEach(function (p, i) {
    if (talkCat !== "전체" && p.c !== talkCat) return;
    h += '<article class="card phrase"><span class="badge ext">' + esc(p.c) + "</span><div class='ko'>" + esc(p.ko) + "</div><div class='lc' lang='zh-HK'>" + esc(p.l) + "</div><div class='pron'>" + esc(p.p) + '</div><div class="btnrow">' + speakBtns(p.l, "ph" + i) + copyBtn(p.l, "복사") + btn("big", "크게 보여주기", 'data-l="' + esc(p.l) + '" data-p="' + esc(p.p) + '" data-k="' + esc(p.ko) + '"', "primary") + "</div></article>";
  });
  return h + "</div>";
}

/* ---------- 숙소·식사 ---------- */
function stayHTML() {
  var h = "<h1>숙소·식사</h1>";
  D.stays.forEach(function (s) {
    var p = P[s.place];
    h += '<article class="card"><span class="badge must">예약 완료</span><h2>' + esc(s.ko) + "</h2><div class='names'>" + esc(s.name) + " " + locBtn(s.local, s.pron, s.ko) + "</div><dl class='meta'><dt>객실</dt><dd>" + esc(s.room) + "</dd><dt>숙박</dt><dd>" + mdOf(s.in) + "(" + wdOf(s.in) + ") ~ " + mdOf(s.out) + "(" + wdOf(s.out) + "), " + diffDays(s.in, s.out) + "박</dd><dt>식사</dt><dd>" + esc(s.meals) + " (포함 식사 없음 → 모든 식사는 외부 식당)</dd><dt>체크인·아웃</dt><dd>체크인 " + esc(s.checkin) + ", 체크아웃 " + esc(s.checkout) + "</dd><dt>금액</dt><dd>" + won(s.price) + "</dd><dt>주소</dt><dd>" + (s.addr ? esc(s.addr) : "예약 확인서에서 확인 필요 " + confChip("check")) + "</dd><dt>전화</dt><dd>" + (s.phone ? '<a href="tel:' + esc(s.phone.replace(/[^+\d]/g, "")) + '">' + esc(s.phone) + "</a>" : "확인 필요 " + confChip("check")) + "</dd><dt>대중교통</dt><dd>" + esc(p.access) + "</dd></dl><p class='note'>" + esc(s.note) + '</p><div class="btnrow">' + ext(gq(pq(p)), "지도") + ext(gdir("", pq(p)), "길찾기") + ext(s.official, "공식 안내 검색") + copyBtn(s.addr || s.local, s.addr ? "주소 복사" : "숙소명 복사") + btn("big", "택시 기사에게 보여주기", 'data-l="' + esc(s.local) + '" data-p="' + esc(s.pron) + '" data-k="' + esc(s.ko) + '"') + "</div></article>";
  });
  h += "<h2>날짜별 식사 계획</h2><div class='tablewrap'><table class='meals'><thead><tr><th>날짜</th><th>아침</th><th>점심</th><th>저녁</th></tr></thead><tbody>" + days.map(function (d) {
    function cell(m) {
      var e = d.events.filter(function (x) { return x.k === "meal" && x.meal === m; })[0];
      if (!e) return d.n === 1 && m !== "저녁" ? "기내·이동 (확인 필요)" : "<span class='muted'>미정</span>";
      var names = (e.ids || []).slice(0, 2).map(function (id) { return D.restaurants.filter(function (r) { return r.id === id; })[0]; }).filter(Boolean).map(function (r) { return esc(r.ko); }).join(" / ");
      return "<span class='badge ext'>외부</span> " + esc(e.s) + " " + names;
    }
    return "<tr><td>" + d.n + "일차<br>" + mdOf(d.date) + "(" + d.wd + ")</td><td>" + cell("조식") + "</td><td>" + cell("점심") + "</td><td>" + cell("저녁") + "</td></tr>";
  }).join("") + "</tbody></table></div><p class='muted sm'>포함 식사는 없습니다. 표의 식당은 후보이며 예약되지 않았습니다. 기내식 제공 여부는 항공사에서 확인하세요.</p>";
  return h;
}

/* ---------- 교통·비상 ---------- */
function transportHTML() {
  var h = "<h1>교통·비상</h1><section class='card'><h2 class='h3'>공항 접근</h2><p><b>인천 → 홍콩</b> KE2005 12/24 13:35 → 16:50(홍콩시간), 인천 T2 → 홍콩 T1<br><b>홍콩 → 인천</b> KE2008 12/29 00:15 → 04:35(한국시간), 홍콩 T1 → 인천 T2<br><b>귀가</b> 인천 T2 → 자택, 택시</p><p class='note'>12/28 밤 호텔 출발 → 공항 도착 역산 계획은 '출발 준비'에 있습니다.</p></section>";
  h += "<h2>교통편</h2>" + D.transit.map(function (t) { return '<article class="card"><h3>' + esc(t.t) + " " + confChip(t.c) + "</h3><p>" + esc(t.d) + "</p>" + (t.l ? '<div class="btnrow">' + ext(t.l.u, "" + esc(t.t.indexOf("마카오") >= 0 ? "공식" : t.l.t)) + "</div>" : "") + "</article>"; }).join("");
  h += "<h2>비상 연락</h2>" + D.emergency.map(function (t) { return '<article class="card"><h3>' + esc(t.t) + " " + confChip(t.c) + "</h3><p class='big'>" + (t.tel ? '<a class="btn primary" href="' + esc(t.tel) + '">' + esc(t.n) + "</a>" : esc(t.n)) + "</p><p class='sm'>" + esc(t.note) + "</p>" + (t.l ? '<div class="btnrow">' + ext(t.l.u, "" + esc(t.l.t)) + "</div>" : "") + "</article>"; }).join("");
  h += "<p class='muted sm'>렌터카 이동은 없어 경로 선택 기능은 제공하지 않습니다. 확인일 " + T.checked + " (공식 사이트 직접 열람은 하지 못해 번호·시간표는 출발 전 재확인이 필요합니다).</p>";
  return h;
}

/* ---------- 출발 준비 ---------- */
function chkState() { try { return JSON.parse(store.get("chk") || "{}"); } catch (e) { return {}; } }
function checkCount() {
  var st = chkState(), total = 0, done = 0;
  D.checklist.forEach(function (g, gi) { g.items.forEach(function (_, ii) { total++; if (st[gi + "-" + ii]) done++; }); });
  D.bookings.forEach(function (b) { total++; if (b.done || st["b-" + b.id]) done++; });
  return { done: done, total: total, pct: total ? Math.round(done / total * 100) : 0 };
}
function checkHTML() {
  var st = chkState(), c = checkCount();
  var h = "<h1>준비물·예약 체크리스트</h1><div class='card'><b id='chkcount'>" + c.done + " / " + c.total + " 완료</b><div class='bar'><i style='width:" + c.pct + "%'></i></div><p class='muted sm'>체크 상태는 이 브라우저에 저장됩니다.</p></div>";
  h += "<h2>예약·신청</h2>" + D.bookings.map(function (b) {
    var id = "b-" + b.id;
    return '<div class="card book"><label class="chk"><input type="checkbox" data-act="chk" data-id="' + id + '" ' + (b.done || st[id] ? "checked" : "") + (b.done ? " disabled" : "") + "> <span><b>" + esc(b.t) + '</b> <span class="chip ' + (b.done ? "c-ok" : "c-check") + '">' + esc(b.when) + "</span></span></label><p class='sm'>" + esc(b.d) + "</p>" + (b.u ? '<div class="btnrow">' + ext(b.u, "공식 사이트") + "</div>" : "") + "</div>";
  }).join("");
  h += "<h2>여행 준비물</h2>" + D.checklist.map(function (g, gi) {
    return '<section class="card"><h3>' + esc(g.g) + "</h3>" + g.items.map(function (it, ii) { var id = gi + "-" + ii; return '<label class="chk"><input type="checkbox" data-act="chk" data-id="' + id + '" ' + (st[id] ? "checked" : "") + "> <span>" + esc(it) + "</span></label>"; }).join("") + "</section>";
  }).join("");
  return h;
}
function prepHTML(print) {
  var h = "<h1>출발 준비</h1>";
  if (!print) h += '<div class="card"><p>예약과 준비물은 별도 페이지에서 관리합니다.</p><a class="btn primary" href="#/check">체크리스트 열기</a></div>';
  h += '<section class="card"><h2 class="h3">귀국일 역산 계획 (12/28 밤 → 12/29 00:15)</h2><ol class="back"><li><b>00:15</b> KE2008 출발 (홍콩시간)</li><li><b>23:30</b> 탑승구 도착 권장 (계획 추정)</li><li><b>22:00~23:30</b> 공항 도착 후 수속·출국 심사·면세 — 체크인 마감 시각은 항공사 안내 확인 필요</li><li><b>21:30경</b> 홍콩역에서 AEL 탑승 (약 24분, 첨부 기재)</li><li><b>21:00</b> 호텔 출발 (MTR로 센트럴·홍콩역 이동)</li><li><b>20:30~21:00</b> 호텔에서 보관해 둔 짐 수령</li><li><b>20:00</b> 템플스트리트 종료 → MTR 조던역 출발</li></ol><p class="muted sm">AEL 막차·홍콩역 인타운 체크인 가능 여부는 확인하지 못했습니다(확인 필요).</p></section>';
  if (!print) h += '<section class="card"><h3>인쇄·저장</h3><p class="sm">전체 일정을 모든 날짜·접은 내용까지 펼쳐 인쇄합니다. 대상 프린터에서 "PDF로 저장"을 선택하세요.</p><button type="button" class="btn primary" data-act="print">전체 일정 인쇄 / PDF 저장</button></section>';
  h += photoCredits();
  h += "<section class='card'><h2 class='h3'>조사 출처</h2><ul class='src'>" + D.sources.map(function (s) { return "<li>" + (s.u ? '<a href="' + esc(s.u) + '" target="_blank" rel="noopener noreferrer">' + esc(s.t) + "</a>" : esc(s.t)) + " <span class='sm muted'>— " + esc(s.n) + ", " + esc(s.c) + "</span></li>"; }).join("") + "</ul><p class='muted sm'>확인일 " + T.checked + ". '링크만 등록'은 이 작업에서 내용을 열람·검증하지 않았다는 뜻입니다.</p></section>";
  return h;
}

/* ---------- 라우터 ---------- */
var app = $("#app");
function parseHash() {
  var h = location.hash.replace(/^#\/?/, ""), a = h.split("/"), v = a[0], n = parseInt(a[1], 10);
  if (v === "" ) return { v: "home" };
  if (v === "day" && n >= 1 && n <= totalDays) return { v: "day", n: n };
  if ((v === "map" || v === "food") && (a[1] == null || a[1] === "" || (n >= 1 && n <= totalDays))) return { v: v, n: n || 0 };
  if (["talk", "stay", "transport", "prep", "check"].indexOf(v) >= 0 && a.length === 1) return { v: v };
  return null;
}
var TITLES = { home: "한눈에", map: "여행 지도", food: "식당 후보", talk: "현지어", stay: "숙소·식사", transport: "교통·비상", prep: "출발 준비", check: "체크리스트" };
function navHTML() {
  $("#strip").innerHTML = '<a data-k="home" href="#/">한눈에</a><a data-k="check" href="#/check">체크리스트</a>' + days.map(function (d) { return '<a data-k="day' + d.n + '" href="#/day/' + d.n + '" style="--dc:' + d.color + '"><b>' + d.n + "일</b> " + mdOf(d.date) + "(" + d.wd + ")</a>"; }).join("") + '<a data-k="prep" href="#/prep">준비</a>';
  var items = [["home", "#/", "🏠", "전체"], ["map", "#/map", "🗺", "지도"], ["food", "#/food", "🍜", "식당"], ["talk", "#/talk", "💬", "현지어"], ["stay", "#/stay", "🛏", "숙소"], ["transport", "#/transport", "🚇", "교통·비상"]];
  $("#bottomnav").innerHTML = items.map(function (i) { return '<a data-k="' + i[0] + '" href="' + i[1] + '">' + ico({ "#/": "home", "#/map": "map", "#/food": "food", "#/talk": "talk", "#/stay": "bed" }[i[1]] || "info") + "<span>" + i[3] + "</span></a>"; }).join("");
}
function render() {
  stopSpeak(); closeSheet();
  var r = parseHash();
  if (!r) { history.replaceState(null, "", location.pathname + location.search + "#/"); r = { v: "home" }; }
  var html;
  document.body.setAttribute("data-view", r.v);
  if (r.v === "home") html = overviewHTML();
  else if (r.v === "day") html = dayHTML(days[r.n - 1]);
  else if (r.v === "map") html = mapHTML(r.n);
  else if (r.v === "food") html = foodHTML(r.n);
  else if (r.v === "talk") html = talkHTML();
  else if (r.v === "stay") html = stayHTML();
  else if (r.v === "transport") html = transportHTML();
  else if (r.v === "check") html = checkHTML();
  else html = prepHTML();
  app.innerHTML = html;
  document.title = (r.v === "day" ? r.n + "일차 " + mdOf(days[r.n - 1].date) : TITLES[r.v]) + ", " + T.brand;
  var key = r.v === "day" ? "day" + r.n : r.v;
  $$("#strip a, #bottomnav a").forEach(function (a) { var on = a.getAttribute("data-k") === key; a.classList.toggle("on", on); if (on) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current"); });
  var act = $("#strip a.on"); if (act && act.scrollIntoView) { try { act.scrollIntoView({ inline: "center", block: "nearest" }); } catch (e) {} }
  window.scrollTo(0, 0);
  if (r.v === "map") { mapState.day = r.n; initMap(r.n); }
  fillWx(); ensureWx();
}
function refreshFood() { var r = parseHash(); app.innerHTML = foodHTML(r && r.v === "food" ? r.n : 0); }

/* ---------- 음성 ---------- */
var curKey = null;
function stopSpeak() { try { if (window.speechSynthesis) speechSynthesis.cancel(); } catch (e) {} curKey = null; $$(".speaking").forEach(function (b) { b.classList.remove("speaking"); }); }
function speak(text, rate, key, el) {
  if (!("speechSynthesis" in window) || !window.SpeechSynthesisUtterance) { toast("이 브라우저는 음성 재생을 지원하지 않습니다. 발음 표기와 '크게 보여주기'를 이용하세요."); return; }
  if (curKey === key) { stopSpeak(); return; }
  stopSpeak(); curKey = key;
  var u = new SpeechSynthesisUtterance(text); u.lang = T.voiceLang; u.rate = rate;
  var vs = speechSynthesis.getVoices(), v = null;
  vs.forEach(function (x) { if (!v && x.lang.replace("_", "-").toLowerCase() === T.voiceLang.toLowerCase()) v = x; });
  if (!v) vs.forEach(function (x) { if (!v && /^yue|^zh-hk/i.test(x.lang)) v = x; });
  if (v) u.voice = v; else if (vs.length) toast("광둥어 음성을 찾지 못했습니다. 다른 중국어 음성으로 재생될 수 있으니 발음 표기를 함께 참고하세요.");
  u.onend = u.onerror = function (ev) { if (ev && ev.type === "error" && ev.error !== "canceled" && ev.error !== "interrupted") toast("음성 재생에 실패했습니다. 발음과 크게 보여주기를 이용하세요."); if (curKey === key) curKey = null; if (el) el.classList.remove("speaking"); };
  if (el) el.classList.add("speaking");
  try { speechSynthesis.speak(u); } catch (e) { toast("음성 재생에 실패했습니다."); curKey = null; }
}

/* ---------- 시트·모달·토스트 ---------- */
var toastT;
function toast(msg) { var t = $("#toast"); t.textContent = msg; t.hidden = false; clearTimeout(toastT); toastT = setTimeout(function () { t.hidden = true; }, 3800); }
function openSheet(html, big) { var s = $("#sheet"); $("#sheetBody").innerHTML = html; s.hidden = false; s.classList.toggle("big", !!big); document.body.classList.add("sheet-open"); var f = $("#sheet button, #sheet a"); if (f) f.focus(); }
function closeSheet() { var s = $("#sheet"); if (s && !s.hidden) { s.hidden = true; stopSpeak(); document.body.classList.remove("sheet-open"); } }
function locSheet(d) {
  var l = d.l, mean = d.m;
  var tr = "https://translate.google.com/?sl=zh-TW&tl=ko&op=translate&text=" + encodeURIComponent(l);
  openSheet('<div class="sh-ko">' + esc(d.k || "") + '</div><div class="sh-l" lang="zh-HK">' + esc(l) + "</div><div class='pron'>" + esc(d.p || "발음 표기 없음") + "</div><p>" + (mean ? "뜻: " + esc(mean) : "뜻: 확인된 사전 정보가 없습니다. 번역 링크로 확인하세요.") + '</p><div class="btnrow">' + speakBtns(l, "sh-" + l) + copyBtn(l, "복사") + btn("big", "크게 보여주기", 'data-l="' + esc(l) + '" data-p="' + esc(d.p || "") + '" data-k="' + esc(d.k || "") + '"', "primary") + ext(tr, "번역 링크") + "</div>");
}
function bigModal(d) {
  openSheet('<div class="bigshow"><div class="bs-l" lang="zh-HK">' + esc(d.l) + "</div><div class='bs-p'>" + esc(d.p || "") + "</div><div class='bs-k'>" + esc(d.k || "") + '</div><div class="btnrow">' + speakBtns(d.l, "bg-" + d.l) + "</div></div>", true);
}
function copyText(t) {
  var manual = function () { openSheet('<p>자동 복사가 막혀 있습니다. 아래 글자를 길게 눌러 직접 복사하세요.</p><textarea id="manual" readonly rows="3" lang="zh-HK">' + esc(t) + "</textarea>"); var x = $("#manual"); if (x) { x.focus(); x.select(); } };
  if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(t).then(function () { toast("복사했습니다: " + t); }, function () { legacy(); });
  else legacy();
  function legacy() { try { var ta = document.createElement("textarea"); ta.value = t; ta.style.position = "fixed"; ta.style.opacity = "0"; document.body.appendChild(ta); ta.select(); var ok = document.execCommand("copy"); document.body.removeChild(ta); if (ok) toast("복사했습니다: " + t); else manual(); } catch (e) { manual(); } }
}

/* ---------- 이벤트 ---------- */
document.addEventListener("click", function (ev) {
  var el = ev.target.closest("[data-act]");
  if (ev.target.id === "sheet" || ev.target.closest("[data-close]")) { closeSheet(); return; }
  if (!el) return;
  var a = el.getAttribute("data-act"), d = el.dataset;
  if (a === "loc") locSheet(d);
  else if (a === "big") bigModal(d);
  else if (a === "copy") copyText(d.t);
  else if (a === "speak") speak(d.t, parseFloat(d.r), d.key, el);
  else if (a === "print") window.print();
  else if (a === "fmeal") { foodState.meal = d.v; refreshFood(); }
  else if (a === "fmenu") { foodState.menu = d.v; refreshFood(); }
  else if (a === "tcat") { talkCat = d.v; app.innerHTML = talkHTML(); }
  else if (a === "chk") { var s = chkState(); if (el.checked) s[d.id] = 1; else delete s[d.id]; store.set("chk", JSON.stringify(s)); var c = checkCount(); $("#chkcount").textContent = c.done + " / " + c.total + " 완료"; $(".bar i").style.width = c.pct + "%"; }
  else if (a === "maporder") { mapState.all = true; mapState.route = false; drawGoogle(); }
  else if (a === "maproute") { mapState.route = mapState.all ? true : !mapState.route; mapState.all = false; drawGoogle(); }
  else if (a === "maphotel") { mapState.all = false; mapState.route = false; mapState.sel = null; drawGoogle(); }
  else if (a === "maplock") { mapState.lock = !mapState.lock; var f = $("#mapbox iframe"); if (f) f.classList.toggle("locked", mapState.lock); el.textContent = mapState.lock ? "지도 조작 켜기" : "지도 조작 끄기"; }
  else if (a === "pin") { mapState.sel = d.id; mapState.all = false; drawGoogle(); $("#mapbox").scrollIntoView({ block: "center" }); }
});
document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeSheet(); });
window.addEventListener("hashchange", render);
window.addEventListener("pageshow", function () { updateNow(); });
document.addEventListener("visibilitychange", function () { if (document.hidden) stopSpeak(); else { updateNow(); ensureWx(); } });
function updateNow() { var b = $("#nowbox"); if (b) b.innerHTML = nowHTML(); }
setInterval(updateNow, 60000);

/* 큰 글씨 */
function applyXL(on) { document.documentElement.classList.toggle("xl", on); var b = $("#xlbtn"); b.setAttribute("aria-pressed", on); b.textContent = on ? "가 작게" : "가 크게"; }
$("#xlbtn").addEventListener("click", function () { var on = !document.documentElement.classList.contains("xl"); store.set("xl", on ? "1" : "0"); applyXL(on); });
applyXL(store.get("xl") === "1");

/* 인쇄: 모든 날짜·접힌 내용 펼침 */
window.addEventListener("beforeprint", function () {
  var r = $("#printRoot");
  r.innerHTML = overviewHTML(true) + days.map(function (d) { return '<div class="pday">' + dayHTML(d, true) + "</div>"; }).join("") + "<div class='pday'>" + foodHTML(0).replace(/<div class="chips">[\s\S]*?<\/div>/g, "") + "</div><div class='pday'>" + stayHTML() + "</div><div class='pday'>" + transportHTML() + "</div><div class='pday'>" + checkHTML() + "</div><div class='pday'>" + prepHTML(true) + "</div>";
  r.innerHTML = r.innerHTML.replace(/<details/g, "<details open");
  fillWx();
});
window.addEventListener("afterprint", function () { $("#printRoot").innerHTML = ""; });
function ob() { $("#offline").hidden = navigator.onLine; }
window.addEventListener("online", ob); window.addEventListener("offline", ob); ob();

/* 서비스 워커 */
if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost" || location.hostname === "127.0.0.1")) {
  navigator.serviceWorker.register(T.base + "sw.js", { scope: T.base }).catch(function () {});
}
navHTML(); render();
window.__trip = { days: days, nowInfo: nowInfo };
})();
