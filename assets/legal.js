/* Dalilphone — page Politique de confidentialité (FR/AR).
   Lit window.DALILPHONE_CONFIG (assets/config.js) pour les mentions légales et
   les liens de contact. Aucune dépendance externe. */
(function () {
  "use strict";

  var C = window.DALILPHONE_CONFIG || {};
  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  var lang = (function () {
    try {
      var query = new URLSearchParams(window.location.search).get("lang");
      if (query === "ar" || query === "fr") return query;
      return localStorage.getItem("dalilphone-site-lang") === "ar" ? "ar" : "fr";
    } catch (error) { return "fr"; }
  })();

  var TITLES = {
    fr: "Politique de confidentialité — Dalilphone Android 1.8.3 | NAMR-Tech",
    ar: "سياسة الخصوصية — Dalilphone أندرويد 1.8.3 | NAMR-Tech"
  };

  var TBD = {
    fr: { legal: "NAMR-Tech — Alger — techr3625@gmail.com — +213 652 758 003", contact: "Coordonnées de contact à compléter dans assets/config.js avant publication (WhatsApp et e-mail).", wa: "Bonjour NAMR-Tech, demande au titre de la politique de confidentialité Dalilphone." },
    ar: { legal: "NAMR-Tech — الجزائر — techr3625@gmail.com — +213 652 758 003", contact: "بيانات الاتصال تُستكمل في assets/config.js قبل النشر (واتساب والبريد الإلكتروني).", wa: "مرحباً NAMR-Tech، طلب بخصوص سياسة الخصوصية لـ Dalilphone." }
  };

  function cfgText(base) {
    var localized = base + (lang === "ar" ? "Ar" : "Fr");
    var value = C[localized];
    if (value === undefined || value === null || String(value).trim() === "") value = C[base];
    return value === undefined || value === null ? "" : String(value).trim();
  }

  function applyLang() {
    var html = document.documentElement;
    html.lang = lang;
    html.dir = lang === "ar" ? "rtl" : "ltr";
    document.title = TITLES[lang];

    $$("[data-legal-lang]").forEach(function (block) {
      block.hidden = block.getAttribute("data-legal-lang") !== lang;
    });

    $$("[data-t-fr]").forEach(function (el) {
      var value = el.getAttribute(lang === "ar" ? "data-t-ar" : "data-t-fr");
      if (value !== null) el.textContent = value;
    });
    $$("[data-a-fr]").forEach(function (el) {
      var value = el.getAttribute(lang === "ar" ? "data-a-ar" : "data-a-fr");
      if (value !== null) el.setAttribute("aria-label", value);
    });

    var btn = $("#lang-btn");
    if (btn) {
      btn.textContent = lang === "ar" ? "FR" : "العربية";
      btn.setAttribute("aria-label", lang === "ar" ? "Passer en français" : "التبديل إلى العربية");
    }
  }

  function applyConfig() {
    var legalLine = cfgText("legalLine");
    $$(".js-legal-line").forEach(function (el) {
      el.textContent = legalLine || TBD[lang].legal;
    });

    var number = String(C.whatsapp || "").replace(/\D/g, "");
    var hasWa = number.length >= 10 && number.length <= 15;
    var email = String(C.email || "").trim();
    var hasMail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    $$(".js-wa").forEach(function (link) {
      if (!hasWa) { link.hidden = true; link.removeAttribute("href"); return; }
      link.hidden = false;
      link.setAttribute("href", "https://wa.me/" + number + "?text=" + encodeURIComponent(TBD[lang].wa));
      link.setAttribute("target", "_blank");
      link.setAttribute("rel", "noopener noreferrer");
    });

    $$(".js-mail").forEach(function (link) {
      if (!hasMail) { link.hidden = true; link.removeAttribute("href"); return; }
      link.hidden = false;
      var subject = link.getAttribute("data-mail-subject") || (lang === "ar" ? "Dalilphone — الخصوصية" : "Dalilphone — confidentialité");
      link.setAttribute("href", "mailto:" + email + "?subject=" + encodeURIComponent(subject));
    });

    $$(".js-contact-missing").forEach(function (el) { el.hidden = hasWa || hasMail; });
    $$(".js-year").forEach(function (el) { el.textContent = String(new Date().getFullYear()); });
  }

  function apply() {
    applyLang();
    applyConfig();
    document.documentElement.setAttribute("data-site-ready", "1");
  }

  var btn = $("#lang-btn");
  if (btn) {
    btn.addEventListener("click", function () {
      lang = lang === "ar" ? "fr" : "ar";
      try { localStorage.setItem("dalilphone-site-lang", lang); } catch (error) { /* stockage indisponible */ }
      apply();
    });
  }

  apply();
})();
