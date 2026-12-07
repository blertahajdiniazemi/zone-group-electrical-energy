/*! Copyright © 2026 Zone Group. All rights reserved.
    No copying, modification or reuse without written permission. See LICENSE. */
/* =====================================================================
   ZONE ELECTRICAL & ENERGY — page builder
   ---------------------------------------------------------------------
   Builds every section from the data in content.js.
   You should not need to edit this file. To change the phone number,
   the copy or the services, edit content.js.
   ===================================================================== */
(function () {
  "use strict";
  /* ZONE GROUP i18n: Albanian text -> visitor's language (zg/zg-i18n.js) */
  var zgT = (window.ZGI18N && window.ZGI18N.t) || function (s) { return s; };


  var CFG = window.ZONE_CONFIG || {};
  var T   = CFG.TEXT || {};
  var FT  = CFG.formText || {};
  var DISPLAY_PHONE = CFG.DISPLAY_PHONE || "";
  var CALL_PHONE    = CFG.CALL_PHONE || "";
  var EMAIL         = CFG.EMAIL || "";
  var services      = CFG.services || [];

  var lastFocused = null;

  /* ---------------------------------------------------------------
     Icons — drawn as line work, not filled symbols, so they read as
     schematic marks rather than app icons.
     --------------------------------------------------------------- */
  var ICONS = {
    wiring:  '<path d="M4 4v5a4 4 0 0 0 4 4h8a4 4 0 0 1 4 4v3"/><circle cx="4" cy="4" r="1.6"/><circle cx="20" cy="20" r="1.6"/><path d="M8 4v3M12 4v3"/>',
    panel:   '<rect x="3.5" y="3" width="17" height="18" rx="2.5"/><path d="M3.5 9h17"/><rect x="6.5" y="12" width="3" height="6" rx="1"/><rect x="10.5" y="12" width="3" height="6" rx="1"/><rect x="14.5" y="12" width="3" height="6" rx="1"/>',
    ups:     '<rect x="2.5" y="6" width="19" height="12" rx="2.5"/><path d="M8 6v12"/><path d="M13 9l-2 3.2h2.4L11.8 15"/><circle cx="18" cy="10" r="1"/><circle cx="18" cy="14" r="1"/>',
    battery: '<rect x="2.5" y="7" width="16" height="10" rx="2.5"/><path d="M21 10.5v3"/><path d="M6 9.5v5M9.5 9.5v5M13 9.5v5"/>',
    solar:   '<path d="M3 18l3-9h12l3 9Z"/><path d="M4.4 14.5h15.2"/><path d="M12 9v9"/><path d="M12 2v2.5M6.5 4.2l1.3 1.7M17.5 4.2l-1.3 1.7"/>',
    ev:      '<rect x="3" y="3" width="11" height="18" rx="2.5"/><path d="M6.5 8h4M6.5 12h4"/><path d="M14 8h3.5v8a2 2 0 0 0 2 2h0a2 2 0 0 0 2-2v-5"/>',
    efficiency: '<path d="M3.5 16a8.5 8.5 0 0 1 17 0"/><path d="M12 16l4.2-4.6"/><circle cx="12" cy="16" r="1.4"/><path d="M3.5 19.5h17"/>',
    service: '<path d="M20 5.4l-2.9 2.9-2.4-2.4L17.6 3a4.6 4.6 0 0 0-5.9 5.6l-7 7a2.1 2.1 0 0 0 3 3l7-7A4.6 4.6 0 0 0 20 5.4Z"/><circle cx="6.3" cy="17.7" r="0.9"/>'
  };

  function icon(name) {
    return '<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" ' +
      'stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      (ICONS[name] || ICONS.panel) + '</svg>';
  }

  function esc(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function setText(id, value) {
    var el = document.getElementById(id);
    if (el) el.textContent = value;
  }

  function attachImage(img, src) {
    if (!img) return;
    img.src = src || "";
    img.onerror = function () {
      this.onerror = null;
      this.style.display = "none";
    };
  }

  /* ---------------------------------------------------------------
     Site-wide details
     --------------------------------------------------------------- */
  function fillSiteDetails() {
    var telLinks = document.querySelectorAll('a[href="tel:CALL_PHONE_DIGITS"]');
    for (var i = 0; i < telLinks.length; i++) {
      telLinks[i].setAttribute("href", "tel:" + CALL_PHONE);
    }
    var mailLinks = document.querySelectorAll('a[href="mailto:EMAIL_ADDRESS"]');
    for (var m = 0; m < mailLinks.length; m++) {
      mailLinks[m].setAttribute("href", "mailto:" + EMAIL);
    }

    setText("topbarPhone", DISPLAY_PHONE);
    setText("footerPhone", DISPLAY_PHONE);
    setText("quotePhone", DISPLAY_PHONE);
    setText("footerMail", EMAIL);
    setText("hero-city", CFG.CITY || "—");
    setText("monitorNote", CFG.monitorNote || "");
    setText("year", String(new Date().getFullYear()));
  }

  /* ---------------------------------------------------------------
     Services
     --------------------------------------------------------------- */
  function buildServices() {
    var grid = document.getElementById("servicesGrid");
    if (!grid) return;

    services.forEach(function (item, index) {
      var card = document.createElement("article");
      card.className = "svc rise" + (item.accent === "secondary" ? " svc--secondary" : "");
      card.setAttribute("tabindex", "0");
      card.setAttribute("role", "button");
      card.setAttribute("aria-label", (T.openDetails || "Hap detajet për") + " " + item.name);
      card.setAttribute("data-delay", String(index % 4));

      card.innerHTML =
        '<span class="svc__icon">' + icon(item.icon) + '</span>' +
        '<h3 class="svc__name">' + esc(item.name) + '</h3>' +
        '<p class="svc__summary">' + esc(item.summary) + '</p>' +
        '<span class="svc__more">' + esc(T.detailsCta || "Shiko detajet") + '</span>';

      card.addEventListener("click", function () {
        lastFocused = card;
        openDetail(index);
      });

      card.addEventListener("keydown", function (event) {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          lastFocused = card;
          openDetail(index);
        }
      });

      grid.appendChild(card);
    });
  }

  /* ---------------------------------------------------------------
     Solutions
     --------------------------------------------------------------- */
  function buildSolutions() {
    var list = document.getElementById("solutionsList");
    if (!list) return;

    (CFG.solutions || []).forEach(function (item) {
      var row = document.createElement("article");
      row.className = "sol rise";

      var stats = (item.stats || []).map(function (s) {
        return '<div><span class="sol__stat-label">' + esc(s.label) + '</span>' +
               '<span class="sol__stat-value">' + esc(s.value) + '</span></div>';
      }).join("");

      row.innerHTML =
        '<figure class="sol__figure">' +
          '<img class="sol__img" alt="' + esc(item.title) + '" loading="lazy">' +
          '<span class="sol__sweep" aria-hidden="true"></span>' +
        '</figure>' +
        '<div class="sol__body">' +
          '<p class="sol__eyebrow">' + esc(item.eyebrow) + '</p>' +
          '<h3 class="sol__title">' + esc(item.title) + '</h3>' +
          '<p class="sol__text">' + esc(item.text) + '</p>' +
          '<div class="sol__stats">' + stats + '</div>' +
          '<button class="sol__link" type="button">' + esc(T.detailsCta || "Shiko detajet") + '</button>' +
        '</div>';

      attachImage(row.querySelector(".sol__img"), item.image);

      var link = row.querySelector(".sol__link");
      link.addEventListener("click", function () {
        var idx = -1;
        for (var i = 0; i < services.length; i++) {
          if (services[i].id === item.link) { idx = i; break; }
        }
        if (idx > -1) { lastFocused = link; openDetail(idx); }
      });

      list.appendChild(row);
    });
  }

  /* ---------------------------------------------------------------
     Monitoring panel
     --------------------------------------------------------------- */
  function buildMonitor() {
    var metrics = document.getElementById("monitorMetrics");
    var rows = document.getElementById("monitorRows");

    if (metrics) {
      (CFG.monitorMetrics || []).forEach(function (m) {
        var box = document.createElement("div");
        box.className = "metric" + (m.tone === "secondary" ? " metric--secondary" : "");
        box.innerHTML =
          '<span class="metric__label">' + esc(m.label) + '</span>' +
          '<span class="metric__value">' + esc(m.value) +
            '<span class="metric__unit">' + esc(m.unit) + '</span></span>' +
          '<span class="metric__bar"><span class="metric__level" data-fill="' + esc(m.fill) + '"></span></span>';
        metrics.appendChild(box);
      });
    }

    if (rows) {
      (CFG.monitorRows || []).forEach(function (r) {
        var row = document.createElement("div");
        row.className = "prow";
        var dot = r.state === "active" ? " prow__dot--active"
                : r.state === "ready"  ? " prow__dot--ready" : "";
        row.innerHTML =
          '<span class="prow__label">' + esc(r.label) + '</span>' +
          '<span class="prow__value"><span class="prow__dot' + dot + '"></span>' + esc(r.value) + '</span>';
        rows.appendChild(row);
      });
    }
  }

  /* Bars fill only once the panel is actually on screen. */
  function initMonitorFill() {
    var levels = document.querySelectorAll(".metric__level");
    if (!levels.length) return;

    function fill() {
      for (var i = 0; i < levels.length; i++) {
        levels[i].style.width = (parseFloat(levels[i].getAttribute("data-fill")) * 100) + "%";
      }
    }

    if (!("IntersectionObserver" in window)) { fill(); return; }

    var panel = document.querySelector(".panelboard");
    var obs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { fill(); obs.disconnect(); }
      });
    }, { threshold: 0.3 });

    if (panel) obs.observe(panel); else fill();
  }

  /* ---------------------------------------------------------------
     Reasons, steps, object chips
     --------------------------------------------------------------- */
  function buildReasons() {
    var grid = document.getElementById("reasonsGrid");
    if (!grid) return;
    (CFG.reasons || []).forEach(function (r, i) {
      var cell = document.createElement("div");
      cell.className = "reason rise";
      cell.setAttribute("data-delay", String(i % 3));
      cell.innerHTML =
        '<h3 class="reason__title">' + esc(r.title) + '</h3>' +
        '<p class="reason__text">' + esc(r.text) + '</p>';
      grid.appendChild(cell);
    });
  }

  function buildSteps() {
    var list = document.getElementById("stepsList");
    if (!list) return;
    (CFG.steps || []).forEach(function (s, i) {
      var li = document.createElement("li");
      li.className = "step rise";
      li.setAttribute("data-delay", String(i % 4));
      li.innerHTML =
        '<span class="step__num" aria-hidden="true"></span>' +
        '<h3 class="step__title">' + esc(s.title) + '</h3>' +
        '<p class="step__text">' + esc(s.text) + '</p>';
      list.appendChild(li);
    });
  }

  function buildChips() {
    var list = document.getElementById("objectChips");
    if (!list) return;
    (CFG.objectTypes || []).forEach(function (name) {
      var li = document.createElement("li");
      li.textContent = name;
      list.appendChild(li);
    });
  }

  /* ---------------------------------------------------------------
     Detail panel
     --------------------------------------------------------------- */
  function openDetail(index) {
    var item = services[index];
    if (!item) return;

    var panel = document.getElementById("detail");
    var body = document.getElementById("detailBody");

    var points = (item.points || []).map(function (p) {
      return "<li>" + esc(p) + "</li>";
    }).join("");

    var objects = (item.objects || []).map(function (o) {
      return "<li>" + esc(o) + "</li>";
    }).join("");

    body.innerHTML =
      '<figure class="detail__figure">' +
        '<img class="detail__photo" alt="' + esc(item.name) + '">' +
      '</figure>' +
      '<div class="detail__body">' +
        '<span class="detail__tag">' + esc(item.name) + '</span>' +
        '<h2 class="detail__title" id="detailTitle">' + esc(item.headline) + '</h2>' +
        '<p class="detail__text">' + esc(item.details) + '</p>' +
        (points ?
          '<p class="detail__subhead">' + esc(T.detailIncludes || "Çfarë përfshin") + '</p>' +
          '<ul class="detail__list">' + points + '</ul>' : "") +
        (objects ?
          '<p class="detail__subhead">' + esc(T.detailObjects || "Për cilat objekte") + '</p>' +
          '<ul class="detail__objects">' + objects + '</ul>' : "") +
        '<div class="detail__actions">' +
          '<a class="btn btn--primary" href="#oferta" data-close>' +
            '<span>' + esc(T.quoteCta || "Kërko ofertë") + '</span>' +
            '<span class="btn__sweep" aria-hidden="true"></span></a>' +
          '<a class="btn btn--ghost" href="tel:' + esc(CALL_PHONE) + '">' +
            '<span>' + esc(T.detailCall || "Telefono") + " " + esc(DISPLAY_PHONE) + '</span></a>' +
        '</div>' +
        '<p class="detail__note">' + esc(T.detailNote || "") + " " + esc(item.name) + '</p>' +
      '</div>';

    attachImage(body.querySelector(".detail__photo"), item.image);

    panel.hidden = false;
    document.body.classList.add("is-locked");
    body.scrollTop = 0;

    var closeBtn = panel.querySelector(".detail__close");
    if (closeBtn) closeBtn.focus();
  }

  function closeDetail() {
    var panel = document.getElementById("detail");
    if (!panel || panel.hidden) return;
    panel.hidden = true;
    document.body.classList.remove("is-locked");
    if (lastFocused) { lastFocused.focus(); lastFocused = null; }
  }

  function initDetail() {
    var panel = document.getElementById("detail");
    if (!panel) return;

    panel.addEventListener("click", function (event) {
      if (event.target.closest("[data-close]")) closeDetail();
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") closeDetail();
    });

    /* Keep tab focus inside the panel while it is open. */
    panel.addEventListener("keydown", function (event) {
      if (event.key !== "Tab") return;
      var focusable = panel.querySelectorAll('a[href], button:not([disabled])');
      if (!focusable.length) return;
      var first = focusable[0];
      var last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault(); last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault(); first.focus();
      }
    });
  }

  /* ---------------------------------------------------------------
     Mobile navigation
     --------------------------------------------------------------- */
  function initNav() {
    var burger = document.getElementById("burger");
    var nav = document.getElementById("nav");
    if (!burger || !nav) return;

    burger.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      burger.classList.toggle("is-open", open);
      burger.setAttribute("aria-expanded", open ? "true" : "false");
      burger.setAttribute("aria-label", open ? "Mbyll menynë" : "Hap menynë");
    });

    nav.addEventListener("click", function (event) {
      if (event.target.tagName === "A") {
        nav.classList.remove("is-open");
        burger.classList.remove("is-open");
        burger.setAttribute("aria-expanded", "false");
      }
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    fillSiteDetails();
    buildServices();
    buildSolutions();
    buildMonitor();
    buildReasons();
    buildSteps();
    buildChips();
    buildForm();
    initDetail();
    initNav();
    initMonitorFill();
    if (window.ZoneCurrent && window.ZoneCurrent.observe) window.ZoneCurrent.observe();
  });

  /* ---------------------------------------------------------------
     Quote form
     --------------------------------------------------------------- */
  var picked = [];

  function buildForm() {
    var wrap = document.getElementById("formWrap");
    if (!wrap) return;

    var objectOptions = (CFG.formObjects || []).map(function (o) {
      return '<option value="' + esc(o) + '">' + esc(o) + "</option>";
    }).join("");

    var picks = (CFG.formServices || []).map(function (s) {
      return '<button class="pick" type="button" data-service="' + esc(s) + '" aria-pressed="false">' +
        '<span class="pick__switch" aria-hidden="true"></span>' + esc(s) + "</button>";
    }).join("");

    wrap.innerHTML =
      '<form id="quoteForm" novalidate>' +
        '<div class="field-row">' +
          '<div class="fieldgrp" data-for="name">' +
            '<label for="f-name">' + esc(FT.labelName) + ' <span>*</span></label>' +
            '<input class="input" id="f-name" name="name" type="text" autocomplete="name" placeholder="' + esc(FT.phName) + '">' +
            '<span class="err" id="e-name"></span>' +
          '</div>' +
          '<div class="fieldgrp" data-for="phone">' +
            '<label for="f-phone">' + esc(FT.labelPhone) + '</label>' +
            '<input class="input" id="f-phone" name="phone" type="tel" autocomplete="tel" placeholder="' + esc(FT.phPhone) + '">' +
            '<span class="err" id="e-phone"></span>' +
          '</div>' +
        '</div>' +

        '<div class="field-row">' +
          '<div class="fieldgrp" data-for="email">' +
            '<label for="f-email">' + esc(FT.labelEmail) + '</label>' +
            '<input class="input" id="f-email" name="email" type="email" autocomplete="email" placeholder="' + esc(FT.phEmail) + '">' +
            '<span class="err" id="e-email"></span>' +
          '</div>' +
          '<div class="fieldgrp" data-for="city">' +
            '<label for="f-city">' + esc(FT.labelCityF) + '</label>' +
            '<input class="input" id="f-city" name="city" type="text" placeholder="' + esc(FT.phCity) + '">' +
          '</div>' +
        '</div>' +

        '<div class="fieldgrp" data-for="object">' +
          '<label for="f-object">' + esc(FT.labelObject) + '</label>' +
          '<select class="select" id="f-object" name="object">' +
            '<option value="">' + esc(FT.phObject) + "</option>" + objectOptions +
          "</select>" +
          '<span class="err" id="e-object"></span>' +
        "</div>" +

        '<fieldset class="fieldset" id="picksField">' +
          '<legend class="fieldset__legend">' + esc(FT.labelServices) + "</legend>" +
          '<div class="picks">' + picks + "</div>" +
          '<span class="picks__count" id="picksCount"></span>' +
          '<span class="err" id="e-services"></span>' +
        "</fieldset>" +

        '<div class="fieldgrp" data-for="message">' +
          '<label for="f-message">' + esc(FT.labelMessage) + '</label>' +
          '<textarea class="textarea" id="f-message" name="message" placeholder="' + esc(FT.phMessage) + '"></textarea>' +
        "</div>" +

        '<button class="btn btn--primary form__submit" type="submit">' +
          "<span>" + esc(FT.submit) + "</span>" +
          '<span class="btn__sweep" aria-hidden="true"></span></button>' +
        '<p class="form__privacy">' + esc(FT.privacy) + "</p>" +
      "</form>";

    initPicks(wrap);
    wrap.querySelector("#quoteForm").addEventListener("submit", onSubmit);
  }

  function initPicks(wrap) {
    var buttons = wrap.querySelectorAll(".pick");
    for (var i = 0; i < buttons.length; i++) {
      buttons[i].addEventListener("click", function () {
        var name = this.getAttribute("data-service");
        var on = this.classList.toggle("is-on");
        this.setAttribute("aria-pressed", on ? "true" : "false");
        if (on) {
          picked.push(name);
        } else {
          picked = picked.filter(function (s) { return s !== name; });
        }
        updateCount();
        document.getElementById("picksField").classList.remove("has-err");
      });
    }
    updateCount();
  }

  function updateCount() {
    var el = document.getElementById("picksCount");
    if (!el) return;
    el.textContent = picked.length
      ? picked.length + " " + (picked.length === 1 ? (T.formSelectedOne || "") : (T.formSelected || ""))
      : "";
  }

  function setErr(key, message) {
    var group = document.querySelector('[data-for="' + key + '"]') ||
                document.getElementById("picksField");
    var err = document.getElementById("e-" + key);
    if (err) err.textContent = message || "";
    if (group) group.classList.toggle("has-err", !!message);
  }

  function onSubmit(event) {
    event.preventDefault();

    var name = document.getElementById("f-name").value.trim();
    var phone = document.getElementById("f-phone").value.trim();
    var email = document.getElementById("f-email").value.trim();
    var city = document.getElementById("f-city").value.trim();
    var object = document.getElementById("f-object").value;
    var message = document.getElementById("f-message").value.trim();

    var ok = true;
    var digits = phone.replace(/[^0-9]/g, "");

    setErr("name", "");
    setErr("phone", "");
    setErr("email", "");
    setErr("object", "");
    setErr("services", "");

    if (!name) { setErr("name", FT.errName); ok = false; }

    if (!phone) { setErr("phone", FT.errPhone); ok = false; }
    else if (digits.length < 8) { setErr("phone", FT.errPhoneShort); ok = false; }

    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
      setErr("email", FT.errEmail); ok = false;
    }

    if (!object) { setErr("object", FT.errObject); ok = false; }
    if (!picked.length) { setErr("services", FT.errServices); ok = false; }

    if (!ok) {
      var firstErr = document.querySelector(".has-err");
      if (firstErr) {
        firstErr.scrollIntoView({ behavior: "smooth", block: "center" });
        var input = firstErr.querySelector("input, select, .pick");
        if (input) input.focus({ preventScroll: true });
      }
      return;
    }

    /* No server behind a static site: the request is assembled and
       handed to the visitor's own mail client, and kept on screen so
       it can be copied if that does not open. */
    var lines = [
      zgT("Kërkesë për ofertë — Zone Electrical & Energy"),
      "",
      zgT("Emri: ") + name,
      zgT("Telefoni: ") + phone,
      email ? zgT("Email: ") + email : null,
      city ? zgT("Vendndodhja: ") + city : null,
      zgT("Lloji i objektit: ") + object,
      zgT("Shërbimet: ") + picked.join(", "),
      "",
      message ? zgT("Përshkrimi:") : null,
      message || null
    ].filter(Boolean);

    var text = lines.join("\n");

    window.location.href = "mailto:" + EMAIL +
      "?subject=" + encodeURIComponent(zgT("Kërkesë për ofertë — ") + name) +
      "&body=" + encodeURIComponent(text);

    showSent(text);
  }

  function showSent(text) {
    var wrap = document.getElementById("formWrap");
    wrap.innerHTML =
      '<div class="sent">' +
        '<span class="sent__mark">' +
          '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" ' +
          'stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
          '<path d="M4 12.5l5 5L20 6.5"/></svg>' +
        "</span>" +
        '<h3 class="sent__title">' + esc(FT.successTitle) + "</h3>" +
        '<p class="sent__text">' + esc(FT.successText) + "</p>" +
        '<div class="sent__actions">' +
          '<button class="btn btn--ghost" type="button" id="copyBtn"><span>' + esc(FT.copy) + "</span></button>" +
          '<button class="btn btn--ghost" type="button" id="againBtn"><span>' + esc(FT.submitAgain) + "</span></button>" +
        "</div>" +
      "</div>";

    document.getElementById("copyBtn").addEventListener("click", function () {
      var btn = this;
      function done() { btn.querySelector("span").textContent = FT.copied; }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done, fallback);
      } else { fallback(); }

      function fallback() {
        var ta = document.createElement("textarea");
        ta.value = text;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand("copy"); done(); } catch (e) {}
        document.body.removeChild(ta);
      }
    });

    document.getElementById("againBtn").addEventListener("click", function () {
      picked = [];
      buildForm();
    });
  }
})();
