/* ============================================================
   Sawantwadi Palace — loading screen
   Nine stages, driven by one 0-100 progress value.

     01  0-10 %  Initialize       clean canvas
     02 10-25 %  Left Wing
     03 25-40 %  Right Wing
     04 40-55 %  Central Tower    rises and connects both wings
     05 55-70 %  Add Details      windows, arches, lattice
     06 70-80 %  Outline Complete trim lines and plinths
     07 80-92 %  Fill Color       palace fills with #8b261e
     08 92-98 %  Add Highlights   ivory panes and borders
     09 98-100%  Complete         final settle, loader retires
   ============================================================ */
(function () {
  "use strict";

  var root = document.getElementById("palace-loader");
  if (!root) return;

  var STAGES = {
    2: [10, 25, "Drawing the west wing"],
    3: [25, 40, "Drawing the east wing"],
    4: [40, 55, "Raising the central tower"],
    5: [55, 70, "Adding windows and arches"],
    6: [70, 80, "Completing the outline"]
  };

  var FILL_FROM = 80, FILL_TO = 92;      /* stage 07 */
  var IVORY_FROM = 92, IVORY_TO = 98;    /* stage 08 */
  var SETTLE_AT = 98;                    /* stage 09 */

  var CAPTIONS = [
    [0, "Sawantwadi Palace"],
    [10, "Drawing the west wing"],
    [25, "Drawing the east wing"],
    [40, "Raising the central tower"],
    [55, "Adding windows and arches"],
    [70, "Completing the outline"],
    [80, "Filling the palace"],
    [92, "Adding highlights"],
    [98, "Welcome"]
  ];

  var redFill = root.querySelector(".pl-fill--red");
  var ivoryFill = root.querySelector(".pl-fill--ivory");
  var barFill = root.querySelector(".pl-bar i");
  var pctEl = root.querySelector(".pl-pct");
  var labelEl = root.querySelector(".pl-label");

  var reduced = window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- measure every stroke once ---------- */
  var strokes = [];
  Array.prototype.forEach.call(root.querySelectorAll(".pl-stage"), function (g) {
    var stage = Number(g.getAttribute("data-stage"));
    var win = STAGES[stage];
    if (!win) return;
    var list = g.querySelectorAll("path");
    var n = list.length;
    var span = win[1] - win[0];

    Array.prototype.forEach.call(list, function (p, i) {
      var len = 0;
      try { len = p.getTotalLength(); } catch (e) { len = 0; }
      if (!len) len = 1;

      /* each stroke starts within the first 55% of its stage window and
         takes the remaining 45% to draw, so the stage reads as one gesture */
      var start = win[0] + (n > 1 ? (i / (n - 1)) * span * 0.55 : 0);
      var dur = span * 0.45;

      p.style.strokeDasharray = len + " " + len;
      p.style.strokeDashoffset = len;
      strokes.push({ el: p, len: len, start: start, dur: dur });
    });
  });

  function clamp01(v) { return v < 0 ? 0 : (v > 1 ? 1 : v); }
  function easeOut(t) { return 1 - Math.pow(1 - t, 3); }

  function caption(p) {
    var text = CAPTIONS[0][1];
    for (var i = 0; i < CAPTIONS.length; i++) {
      if (p >= CAPTIONS[i][0]) text = CAPTIONS[i][1];
    }
    return text;
  }

  var lastCaption = "";

  function render(p) {
    for (var i = 0; i < strokes.length; i++) {
      var s = strokes[i];
      var r = easeOut(clamp01((p - s.start) / s.dur));
      s.el.style.strokeDashoffset = s.len * (1 - r);
    }

    redFill.style.opacity = clamp01((p - FILL_FROM) / (FILL_TO - FILL_FROM));
    ivoryFill.style.opacity = clamp01((p - IVORY_FROM) / (IVORY_TO - IVORY_FROM));

    barFill.style.width = p.toFixed(1) + "%";
    pctEl.textContent = Math.round(p) + "%";

    var c = caption(p);
    if (c !== lastCaption) {
      labelEl.textContent = c;
      lastCaption = c;
    }

    root.classList.toggle("is-settled", p >= SETTLE_AT);
  }

  /* ---------- finish ---------- */
  var finished = false;

  function finish() {
    if (finished) return;
    finished = true;
    render(100);
    window.setTimeout(function () {
      root.classList.add("is-done");
      document.documentElement.style.removeProperty("overflow");
      window.setTimeout(function () {
        if (root.parentNode) root.parentNode.removeChild(root);
      }, 700);
    }, 520);
  }

  if (reduced) {
    render(100);
    window.addEventListener("load", finish);
    window.setTimeout(finish, 1200);
    return;
  }

  /* ---------- progress engine ----------
     Climbs to 100 over ~3.4s but waits at 92 until the page itself is
     loaded, so the fill and highlight stages always land on a ready page. */
  var DURATION = 3400;
  var GATE = 92;
  var pageReady = document.readyState === "complete";
  var t0 = null;

  window.addEventListener("load", function () { pageReady = true; });

  document.documentElement.style.overflow = "hidden";

  function frame(now) {
    if (t0 === null) t0 = now;
    var t = clamp01((now - t0) / DURATION);
    var p = easeOut(t) * 100;

    if (!pageReady && p > GATE) p = GATE;

    render(p);

    if (p >= 100) { finish(); return; }
    window.requestAnimationFrame(frame);
  }

  render(0);
  window.requestAnimationFrame(frame);

  /* hard ceiling: never hold the page hostage */
  window.setTimeout(finish, 8000);
})();
