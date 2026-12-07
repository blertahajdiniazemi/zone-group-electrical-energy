/*! Copyright © 2026 Zone Group. All rights reserved.
    No copying, modification or reuse without written permission. See LICENSE. */
/* =====================================================================
   ZONE ELECTRICAL & ENERGY — motion engine
   ---------------------------------------------------------------------
   Three jobs, all obeying the same rule: current flows left to right,
   content rises into place.

     1. RISING   — content comes up into focus as it enters the viewport.
     2. LOAD     — scroll velocity feeds the --load variable, so the AC
                   trace dividers gain amplitude and the header's
                   conductor brightens the harder you scroll.
     3. CHARGE   — the gauge on the right fills as you scroll, with a
                   crest that overshoots and settles, the way a needle
                   on a real meter does.

   You should not need to edit this file.
   ===================================================================== */
(function () {
  "use strict";

  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var root = document.documentElement;

  /* ===================================================================
     1. RISING
     =================================================================== */
  var observer = null;

  function initRising() {
    if (!("IntersectionObserver" in window)) {
      var all = document.querySelectorAll(".rise");
      for (var i = 0; i < all.length; i++) all[i].classList.add("is-live");
      return;
    }

    observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-live");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -6% 0px" }
    );

    observeAll();
  }

  function observeAll() {
    if (!observer) {
      var all = document.querySelectorAll(".rise:not(.is-live)");
      for (var j = 0; j < all.length; j++) all[j].classList.add("is-live");
      return;
    }
    var items = document.querySelectorAll(".rise:not(.is-live)");
    for (var i = 0; i < items.length; i++) observer.observe(items[i]);
  }

  /* ===================================================================
     2 & 3. LOAD + CHARGE
     Both run off the same scroll loop, so they stay in sync.
     =================================================================== */
  var lastY = window.pageYOffset;
  var velocity = 0;   // smoothed scroll speed
  var load = 0;       // what we write to CSS, eased toward velocity

  var level = 0;      // true scroll progress, 0..1
  var charge = 0;     // where the gauge crest actually sits
  var chargeVel = 0;

  var fillEl, readoutEl, wakeEl;

  function initScrollMotion() {
    fillEl = document.getElementById("gaugeFill");
    readoutEl = document.getElementById("gaugeReadout");

    if (reduced) {
      window.addEventListener("scroll", function () {
        var p = progress();
        if (fillEl) fillEl.style.height = (p * 100).toFixed(1) + "%";
        if (readoutEl) readoutEl.textContent = pad(Math.round(p * 100));
      }, { passive: true });
      return;
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    requestAnimationFrame(tick);
  }

  function progress() {
    var max = document.documentElement.scrollHeight - window.innerHeight;
    if (max <= 0) return 0;
    return Math.min(1, Math.max(0, window.pageYOffset / max));
  }

  function pad(n) { return (n < 10 ? "0" : "") + n; }

  function onScroll() {
    var y = window.pageYOffset;
    var delta = Math.abs(y - lastY);
    lastY = y;
    // Capped, so a flick of the wheel doesn't send the trace off scale.
    velocity = Math.min(1, velocity + delta / 200);
  }

  function tick() {
    // --- load: rises quickly under scrolling, decays slowly when idle
    velocity *= 0.90;
    load += (velocity - load) * 0.16;
    root.style.setProperty("--load", load.toFixed(3));

    // --- charge: a damped spring toward the true scroll level, so the
    //     crest overshoots slightly and settles rather than snapping
    level = progress();
    var force = (level - charge) * 0.14;
    chargeVel = (chargeVel + force) * 0.82;
    charge += chargeVel;

    if (fillEl) {
      fillEl.style.height = (Math.max(0, Math.min(1, charge)) * 100).toFixed(2) + "%";
    }
    if (readoutEl) {
      readoutEl.textContent = pad(Math.round(level * 100));
    }

    requestAnimationFrame(tick);
  }

  /* ===================================================================
     Pointer wake — desktop only. A warm field lagging behind the
     cursor; the lag is what keeps it from feeling like a spotlight.
     =================================================================== */
  function initWake() {
    if (reduced) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

    wakeEl = document.getElementById("wake");
    if (!wakeEl) return;

    var tx = window.innerWidth / 2, ty = window.innerHeight / 2;
    var cx = tx, cy = ty;

    window.addEventListener("mousemove", function (e) {
      tx = e.clientX;
      ty = e.clientY;
      wakeEl.classList.add("is-live");
    }, { passive: true });

    (function follow() {
      cx += (tx - cx) * 0.06;
      cy += (ty - cy) * 0.06;
      wakeEl.style.transform = "translate3d(" + cx.toFixed(1) + "px," + cy.toFixed(1) + "px,0)";
      requestAnimationFrame(follow);
    })();
  }

  /* =================================================================== */
  document.addEventListener("DOMContentLoaded", function () {
    initRising();
    initScrollMotion();
    initWake();
  });

  // Lets app.js register sections it has just built.
  window.ZoneCurrent = { observe: observeAll };
})();
