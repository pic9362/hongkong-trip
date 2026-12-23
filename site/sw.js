/* 오프라인 열람용 서비스 워커. 일정 파일을 바꾸면 VERSION 을 올리세요. */
var VERSION = "hkmo-2026-12-v16";
var FILES = ["./", "index.html", "css/style.css", "js/trip-data.js", "js/app.js", "manifest.webmanifest", "icon.svg", "fonts/eg-300.ttf", "fonts/eg-400.ttf", "fonts/eg-700.ttf", "fonts/eg-800.ttf", "photos/day1.jpg", "photos/day2.jpg", "photos/day3.jpg", "photos/day4.jpg", "photos/day5.jpg", "photos/day6.jpg"];
self.addEventListener("install", function (e) { e.waitUntil(caches.open(VERSION).then(function (c) { return c.addAll(FILES); }).then(function () { return self.skipWaiting(); })); });
self.addEventListener("activate", function (e) { e.waitUntil(caches.keys().then(function (ks) { return Promise.all(ks.filter(function (k) { return k !== VERSION; }).map(function (k) { return caches.delete(k); })); }).then(function () { return self.clients.claim(); })); });
self.addEventListener("fetch", function (e) {
  var req = e.request, url = new URL(req.url);
  if (req.method !== "GET" || url.origin !== location.origin) return; /* 지도·날씨 등 외부 요청은 건드리지 않음 */
  e.respondWith(fetch(req).then(function (res) { var cp = res.clone(); caches.open(VERSION).then(function (c) { c.put(req, cp); }); return res; }).catch(function () { return caches.match(req).then(function (r) { return r || caches.match("index.html"); }); }));
});
