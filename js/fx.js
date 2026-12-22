/* Bandeau de technologies, compteurs et état de la navigation. */
(function () {
  "use strict";
  var doc = document;
  var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var $ = function (s, r) { return (r || doc).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || doc).querySelectorAll(s)); };

  var COLORS = ["#6BA6D9", "#79C5D5"];

  /* ───────── 3. Bandeau de technologies + compteurs (dérivés des données réelles) ───────── */
  function dataBand() {
    var projects = (window.PROJECTS || []).filter(function (p) { return !p.hidden; });
    var tags = [];
    projects.forEach(function (p) { (p.tags || []).forEach(function (t) { if (tags.indexOf(t) < 0) tags.push(t); }); });

    var track = $("#marquee");
    if (track && tags.length) {
      var row = tags.map(function (t, i) {
        return '<span style="--c:' + COLORS[i % COLORS.length] + '"><i></i>' + t.replace(/[<>&]/g, "") + "</span>";
      }).join("");
      track.innerHTML = row + row; // doublé pour une boucle continue
    }

    var set = function (id, v) { var n = $(id); if (n) n.dataset.count = v; };
    set("#stProjects", projects.length);
    set("#stTechs", tags.length);

    var nums = $$("#stats b");
    var run = function (n) {
      var end = parseInt(n.dataset.count, 10) || 0;
      if (reduce) { n.textContent = end; return; }
      var t0 = performance.now(), dur = 1400;
      (function step(t) {
        var p = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - p, 3);
        n.textContent = Math.round(end * e);
        if (p < 1) requestAnimationFrame(step);
      })(t0);
    };
    if (!("IntersectionObserver" in window)) { nums.forEach(run); return; }
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { run(e.target); io.unobserve(e.target); } });
    }, { threshold: 0.6 });
    nums.forEach(function (n) { io.observe(n); });
  }

  /* ───────── 4. Barre de navigation : verre dépoli après le défilement ───────── */
  function navState() {
    var nav = $("#nav");
    if (!nav) return;
    var on = function () { nav.classList.toggle("scrolled", window.scrollY > 24); };
    on();
    window.addEventListener("scroll", on, { passive: true });
  }

  function init() { dataBand(); navState(); }
  if (doc.readyState === "loading") doc.addEventListener("DOMContentLoaded", init); else init();
})();
