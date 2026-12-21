/* ==========================================================================
   Turgay Yüzen Studio — Interactive Core, TR/EN I18n & Scrollytelling Engine
   ========================================================================== */
(function () {
  "use strict";

  var BASE = document.body.getAttribute("data-base-path") || "";
  var REDUCED_MOTION = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var SITE_LANG_KEY = "ty_site_lang";

  function asset(rel) {
    if (!rel) return "";
    if (/^https?:\/\//i.test(rel) || rel.indexOf("mailto:") === 0) return rel;
    return BASE + rel.replace(/^\//, "");
  }

  function getSavedLang() {
    var saved = null;
    try { saved = localStorage.getItem(SITE_LANG_KEY); } catch (e) {}
    if (saved === "tr" || saved === "en") return saved;
    var nav = (navigator.language || "tr").toLowerCase();
    return nav.indexOf("tr") === 0 ? "tr" : "en";
  }

  var currentLang = getSavedLang();

  /* ------------------------------------------------------------------------
     Shared Chrome Dictionary (Navbar, Footer, Common Labels)
     ------------------------------------------------------------------------ */
  var COMMON_I18N = {
    tr: {
      nav_showcase: "Öne Çıkanlar",
      nav_apps: "Uygulamalar",
      nav_studio: "Stüdyo",
      nav_faq: "SSS",
      nav_privacy: "Gizlilik",
      nav_contact: "İletişim",
      nav_deletion: "Veri Silme",
      nav_home: "Ana Sayfa",
      footer_desc: "Gizlilik öncelikli, modern ve 18 dile yerelleştirilmiş Android uygulamaları ve 3D bulmaca oyunları üreten bağımsız geliştirici stüdyosu.",
      footer_col_apps: "Öne Çıkanlar",
      footer_col_legal: "Yasal & Destek",
      footer_col_channels: "Kanallar",
      footer_copy: "© 2026 Turgay Yüzen Studio — Tüm Hakları Saklıdır.",
      footer_all_privacy: "Gizlilik Politikaları Merkezi",
      footer_general_privacy: "Genel Gizlilik Politikası",
      footer_play_badge: "Google Play'den İndir",
      footer_yt_tr: "YouTube Türkçe (@turgayyuzen)",
      footer_yt_en: "YouTube Global (@TurgaGamesApps)",
      btn_play: "Google Play",
      btn_details: "Detay Sayfası",
      btn_privacy: "Gizlilik",
      btn_preview: "Önizleme",
      badge_featured: "Öne Çıkan",
      empty_state: "Aramanızla eşleşen uygulama bulunamadı.",
      search_ph: "Uygulama adı, özellik veya paket ID ara...",
      cat_all: "Tümü (29)",
      cat_islami: "İslami & Manevi (7)",
      cat_finans: "Finans & Borsa (6)",
      cat_egitim: "Sürüş & Araçlar (1)",
      cat_ses: "Zil Sesleri & Ses (4)",
      cat_oyun: "Oyun & Güvenlik (11)",
      btn_watch_video: "Tanıtım Videosunu İzle",
      btn_back_home: "← Tüm Stüdyoya Dön",
      landing_walkthrough_eyebrow: "Kaydırarak Keşfedin",
      landing_walkthrough_title: "Adım Adım Özellik Turu",
      landing_walkthrough_desc: "Aşağıya kaydırın; sağdaki telefon ekranı her özellikle birlikte canlı olarak değişsin.",
      landing_video_eyebrow: "Resmi Tanıtım Videosu",
      landing_video_title: "Uygulamayı Canlı İzleyin",
      landing_gallery_eyebrow: "Ekran Görüntüleri",
      landing_gallery_title: "Tüm Mağaza Görselleri",
      landing_related_title: "Diğer Öne Çıkan Uygulamalar",
      get_it_on: "Şuradan İndirin:",
      form_sending: "Gönderiliyor...",
      form_success: "Teşekkürler! Mesajınız alındı. En geç 48 saat içinde turgayyuzen@gmail.com adresinden dönüş yapılacaktır.",
      form_error: "Otomatik gönderim şu an tamamlanamadı. Aşağıdaki doğrudan e-posta bağlantısını kullanarak bize yazabilirsiniz:"
    },
    en: {
      nav_showcase: "Showcase",
      nav_apps: "Apps",
      nav_studio: "Studio",
      nav_faq: "FAQ",
      nav_privacy: "Privacy",
      nav_contact: "Contact",
      nav_deletion: "Data Deletion",
      nav_home: "Home",
      footer_desc: "Independent Android studio crafting privacy-first apps and tactile 3D puzzle games localized in up to 18 languages.",
      footer_col_apps: "Flagship Apps",
      footer_col_legal: "Legal & Support",
      footer_col_channels: "Channels",
      footer_copy: "© 2026 Turgay Yüzen Studio — All Rights Reserved.",
      footer_all_privacy: "Privacy Policies Hub",
      footer_general_privacy: "General Privacy Policy",
      footer_play_badge: "Get it on Google Play",
      footer_yt_tr: "YouTube Turkish (@turgayyuzen)",
      footer_yt_en: "YouTube Global (@TurgaGamesApps)",
      btn_play: "Google Play",
      btn_details: "App Page",
      btn_privacy: "Privacy",
      btn_preview: "Preview",
      badge_featured: "Flagship",
      empty_state: "No applications matched your search.",
      search_ph: "Search app name, feature, or package ID...",
      cat_all: "All (29)",
      cat_islami: "Islamic & Spiritual (7)",
      cat_finans: "Finance & Markets (6)",
      cat_egitim: "Driving & Tools (1)",
      cat_ses: "Ringtones & Audio (4)",
      cat_oyun: "Games & Safety (11)",
      btn_watch_video: "Watch Official Promo",
      btn_back_home: "← Back to Studio",
      landing_walkthrough_eyebrow: "Scroll-Driven Tour",
      landing_walkthrough_title: "Feature-by-Feature Walkthrough",
      landing_walkthrough_desc: "Scroll down to watch the phone display morph live with every core capability.",
      landing_video_eyebrow: "Official Promo Video",
      landing_video_title: "See It in Action",
      landing_gallery_eyebrow: "Screenshot Gallery",
      landing_gallery_title: "Store Previews",
      landing_related_title: "More Flagship Apps",
      get_it_on: "GET IT ON",
      form_sending: "Sending...",
      form_success: "Thank you! Your message has been received. We will reply within 48 hours from turgayyuzen@gmail.com.",
      form_error: "Automatic delivery could not be completed right now. Please send us an email directly:"
    }
  };

  function getPageDict(lang) {
    var page = (window.TY_PAGE_I18N && window.TY_PAGE_I18N[lang]) || {};
    return Object.assign({}, COMMON_I18N[lang] || COMMON_I18N.tr, page);
  }

  function applyLang(lang) {
    currentLang = lang === "en" ? "en" : "tr";
    document.documentElement.lang = currentLang;
    var dict = getPageDict(currentLang);

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      if (dict[key] !== undefined) el.textContent = dict[key];
    });

    document.querySelectorAll("[data-i18n-html]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-html");
      if (dict[key] !== undefined) el.innerHTML = dict[key];
    });

    document.querySelectorAll("[data-i18n-placeholder]").forEach(function (el) {
      var key = el.getAttribute("data-i18n-placeholder");
      if (dict[key] !== undefined) el.setAttribute("placeholder", dict[key]);
    });

    // Swap localized image sources (data-src-tr / data-src-en)
    document.querySelectorAll("img[data-src-tr][data-src-en]").forEach(function (img) {
      var nextSrc = img.getAttribute("data-src-" + currentLang);
      if (nextSrc && img.getAttribute("src") !== nextSrc) {
        img.setAttribute("src", nextSrc);
      }
    });

    // Update toggle button label(s)
    document.querySelectorAll(".lang-btn").forEach(function (btn) {
      btn.innerHTML = currentLang === "tr" ? "🌐 EN" : "🌐 TR";
      btn.setAttribute("aria-label", currentLang === "tr" ? "Switch to English" : "Türkçeye geç");
    });

    try { localStorage.setItem(SITE_LANG_KEY, currentLang); } catch (e) {}

    window.dispatchEvent(new CustomEvent("ty:langchange", { detail: { lang: currentLang } }));
  }

  function initLanguageToggle() {
    document.querySelectorAll(".lang-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        applyLang(currentLang === "tr" ? "en" : "tr");
      });
    });
  }

  /* ------------------------------------------------------------------------
     Top Scroll Progress Bar
     ------------------------------------------------------------------------ */
  function initScrollProgress() {
    var bar = document.querySelector(".scroll-progress");
    if (!bar) {
      bar = document.createElement("div");
      bar.className = "scroll-progress";
      document.body.prepend(bar);
    }
    var ticking = false;
    function update() {
      ticking = false;
      var scrollTop = window.scrollY || document.documentElement.scrollTop;
      var docHeight = document.documentElement.scrollHeight - window.innerHeight;
      var pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
      bar.style.width = pct.toFixed(2) + "%";
    }
    window.addEventListener("scroll", function () {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    }, { passive: true });
    update();
  }

  /* ------------------------------------------------------------------------
     Mobile Navigation Drawer
     ------------------------------------------------------------------------ */
  function initMobileMenu() {
    var btn = document.querySelector(".menu-toggle");
    var drawer = document.querySelector(".mobile-drawer");
    if (!btn || !drawer) return;
    btn.addEventListener("click", function () {
      var open = drawer.classList.toggle("open");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
      btn.textContent = open ? "✕" : "☰";
    });
    drawer.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        drawer.classList.remove("open");
        btn.setAttribute("aria-expanded", "false");
        btn.textContent = "☰";
      });
    });
  }

  /* ------------------------------------------------------------------------
     Scroll Reveal Observer
     ------------------------------------------------------------------------ */
  function initReveal() {
    var items = document.querySelectorAll(".reveal");
    if (!items.length) return;
    if (!("IntersectionObserver" in window) || REDUCED_MOTION) {
      items.forEach(function (el) { el.classList.add("is-visible"); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -30px 0px" });
    items.forEach(function (el) { io.observe(el); });
  }

  /* ------------------------------------------------------------------------
     Scrollytelling Engine (Homepage 5-App + Landing Page 5-Feature)
     ------------------------------------------------------------------------ */
  function initScrollytelling() {
    var sections = document.querySelectorAll("[data-scrolly]");
    sections.forEach(function (section) {
      var mode = section.getAttribute("data-scrolly"); // "home" or "app"
      var stepsContainer = section.querySelector(".scrolly-steps");
      var stage = section.querySelector(".scrolly-stage");
      if (!stepsContainer || !stage) return;

      var backdrop = stage.querySelector(".stage-backdrop");
      var phoneFrame = stage.querySelector(".phone-frame");
      var viewport = stage.querySelector(".phone-screen-viewport");
      var badgeText = stage.querySelector(".stage-badge-text");
      var badgeDot = stage.querySelector(".stage-badge-dot");
      var counter = stage.querySelector(".stage-counter");
      var caption = stage.querySelector(".stage-caption");
      var dotsWrap = stage.querySelector(".stage-dots");

      var slides = []; // { stepIdx, subIdx, imgEl, label, caption, accent1, accent2, accentHex }
      var stepEls = [];
      var activeStep = 0;
      var activeSub = 0;
      var manualSubLock = -1;

      function buildHomeShowcase() {
        var order = ["esmalar", "chargeledger", "rotapay", "velohud", "boltvault3d"];
        stepsContainer.innerHTML = "";
        viewport.innerHTML = '<div class="phone-glass-glare"></div>';
        dotsWrap.innerHTML = "";
        slides = [];
        stepEls = [];

        var dict = getPageDict(currentLang);
        order.forEach(function (id, idx) {
          var app = window.TY_FLAGSHIPS[id];
          var card = window.TY_APPS.find(function (a) { return a.id === id; });
          if (!app || !card) return;
          var loc = card[currentLang];
          var num = "0" + (idx + 1);

          var step = document.createElement("article");
          step.className = "scrolly-step" + (idx === 0 ? " is-active" : "");
          step.id = "chapter-" + id;
          step.style.setProperty("--step-accent", app.accentHex);
          step.style.setProperty("--step-border", app.borderHex);
          step.style.setProperty("--step-glow", app.glowHex);

          var bulletsHtml = app.homeBullets[currentLang].map(function (b) {
            return "<li>" + b + "</li>";
          }).join("");

          var subPillsHtml = app.homeScreens.map(function (sNum, sIdx) {
            return '<button type="button" class="subscreen-pill' + (sIdx === 0 ? " active" : "") + '" data-step="' + idx + '" data-sub="' + sIdx + '">' + app.homeCaption[currentLang][sIdx] + "</button>";
          }).join("");

          step.innerHTML =
            '<div class="step-top">' +
              '<div class="step-app-meta">' +
                '<img src="' + asset(app.icon) + '" alt="' + loc.name + '" class="step-icon" width="50" height="50" loading="lazy" />' +
                '<div>' +
                  '<div class="step-kicker">' + loc.catLabel + '</div>' +
                  '<div style="font-family:var(--font-mono);font-size:0.73rem;color:var(--text-muted)">' + app.pkg + '</div>' +
                '</div>' +
              '</div>' +
              '<span class="step-num">' + num + ' / 05</span>' +
            '</div>' +
            '<h3>' + loc.name + '</h3>' +
            '<p>' + loc.desc + '</p>' +
            '<ul class="step-bullets">' + bulletsHtml + '</ul>' +
            '<div class="step-subscreen-bar">' + subPillsHtml + '</div>' +
            '<div class="step-actions">' +
              '<a href="' + asset(app.landingUrl) + '" class="btn btn-primary btn-sm">' + dict.btn_details + ' →</a>' +
              '<a href="' + app.playUrl + '" target="_blank" rel="noopener" class="btn btn-outline btn-sm">' + dict.btn_play + '</a>' +
              '<a href="' + asset(app.privacyUrl) + '" class="btn btn-ghost btn-sm">' + dict.btn_privacy + '</a>' +
            '</div>';

          stepsContainer.appendChild(step);
          stepEls.push(step);

          app.homeScreens.forEach(function (screenNum, sIdx) {
            var img = document.createElement("img");
            img.className = "phone-screen-img" + (idx === 0 && sIdx === 0 ? " is-visible" : "");
            img.src = asset("assets/screens/" + id + "/" + currentLang + "/0" + screenNum + ".webp");
            img.alt = loc.name + " — " + app.homeCaption[currentLang][sIdx];
            img.setAttribute("data-src-tr", asset("assets/screens/" + id + "/tr/0" + screenNum + ".webp"));
            img.setAttribute("data-src-en", asset("assets/screens/" + id + "/en/0" + screenNum + ".webp"));
            img.loading = "eager";
            img.decoding = "async";
            viewport.prepend(img);
            slides.push({
              stepIdx: idx,
              subIdx: sIdx,
              imgEl: img,
              label: loc.name.split("—")[0].trim(),
              caption: app.homeCaption[currentLang][sIdx],
              accent1: app.accent1,
              accent2: app.accent2,
              accentHex: app.accentHex
            });
          });

          step.addEventListener("click", function (e) {
            if (e.target.closest("a, button")) return;
            activeStep = idx;
            activeSub = 0;
            manualSubLock = -1;
            renderStage();
            step.scrollIntoView({ behavior: "smooth", block: "center" });
          });

          var dot = document.createElement("button");
          dot.type = "button";
          dot.className = "stage-dot" + (idx === 0 ? " active" : "");
          dot.setAttribute("aria-label", loc.name);
          dot.addEventListener("click", function () {
            manualSubLock = -1;
            step.scrollIntoView({ behavior: "smooth", block: "center" });
          });
          dotsWrap.appendChild(dot);
        });

        stepsContainer.querySelectorAll(".subscreen-pill").forEach(function (pill) {
          pill.addEventListener("click", function () {
            var st = parseInt(pill.getAttribute("data-step"), 10);
            var sb = parseInt(pill.getAttribute("data-sub"), 10);
            activeStep = st;
            activeSub = sb;
            manualSubLock = st;
            renderStage();
          });
        });
      }

      function buildAppShowcase(appId) {
        var app = window.TY_FLAGSHIPS[appId];
        var card = window.TY_APPS.find(function (a) { return a.id === appId; });
        if (!app || !card) return;
        stepsContainer.innerHTML = "";
        viewport.innerHTML = '<div class="phone-glass-glare"></div>';
        dotsWrap.innerHTML = "";
        slides = [];
        stepEls = [];

        app.steps.forEach(function (st, idx) {
          var copy = st[currentLang];
          var el = document.createElement("article");
          el.className = "scrolly-step" + (idx === 0 ? " is-active" : "");
          el.style.setProperty("--step-accent", app.accentHex);
          el.style.setProperty("--step-border", app.borderHex);
          el.style.setProperty("--step-glow", app.glowHex);
          el.innerHTML =
            '<div class="step-top">' +
              '<span class="step-kicker">' + copy.kicker + '</span>' +
              '<span class="step-num">' + st.n + ' / 0' + app.steps.length + '</span>' +
            '</div>' +
            '<h3>' + copy.title + '</h3>' +
            '<p>' + copy.desc + '</p>';
          stepsContainer.appendChild(el);
          stepEls.push(el);

          var img = document.createElement("img");
          img.className = "phone-screen-img" + (idx === 0 ? " is-visible" : "");
          img.src = asset("assets/screens/" + appId + "/" + currentLang + "/0" + st.img + ".webp");
          img.alt = copy.title;
          img.setAttribute("data-src-tr", asset("assets/screens/" + appId + "/tr/0" + st.img + ".webp"));
          img.setAttribute("data-src-en", asset("assets/screens/" + appId + "/en/0" + st.img + ".webp"));
          img.loading = "eager";
          img.decoding = "async";
          viewport.prepend(img);
          slides.push({
            stepIdx: idx,
            subIdx: 0,
            imgEl: img,
            label: card[currentLang].name.split("—")[0].trim(),
            caption: copy.caption,
            accent1: app.accent1,
            accent2: app.accent2,
            accentHex: app.accentHex
          });

          el.addEventListener("click", function (e) {
            if (e.target.closest("a, button")) return;
            activeStep = idx;
            activeSub = 0;
            renderStage();
            el.scrollIntoView({ behavior: "smooth", block: "center" });
          });

          var dot = document.createElement("button");
          dot.type = "button";
          dot.className = "stage-dot" + (idx === 0 ? " active" : "");
          dot.setAttribute("aria-label", copy.title);
          dot.addEventListener("click", function () {
            el.scrollIntoView({ behavior: "smooth", block: "center" });
          });
          dotsWrap.appendChild(dot);
        });
      }

      function renderStage() {
        var total = stepEls.length;
        stepEls.forEach(function (el, idx) {
          el.classList.toggle("is-active", idx === activeStep);
          el.querySelectorAll(".subscreen-pill").forEach(function (p) {
            var pStep = parseInt(p.getAttribute("data-step"), 10);
            var pSub = parseInt(p.getAttribute("data-sub"), 10);
            p.classList.toggle("active", pStep === activeStep && pSub === activeSub);
          });
        });

        dotsWrap.querySelectorAll(".stage-dot").forEach(function (d, idx) {
          d.classList.toggle("active", idx === activeStep);
        });

        var currentSlide = null;
        slides.forEach(function (s) {
          var show = s.stepIdx === activeStep && s.subIdx === activeSub;
          s.imgEl.classList.toggle("is-visible", show);
          if (show) currentSlide = s;
        });

        if (currentSlide && backdrop) {
          backdrop.style.setProperty("--stage-accent-1", currentSlide.accent1);
          backdrop.style.setProperty("--stage-accent-2", currentSlide.accent2);
          if (badgeText) badgeText.textContent = currentSlide.label;
          if (badgeDot) {
            badgeDot.style.background = currentSlide.accentHex;
            badgeDot.style.boxShadow = "0 0 12px " + currentSlide.accentHex;
          }
          if (caption) caption.textContent = currentSlide.caption;
          if (counter) counter.textContent = "0" + (activeStep + 1) + " / 0" + total;
        }
      }

      function onScrollUpdate() {
        if (!stepEls.length) return;
        var winH = window.innerHeight || 800;
        var isMobile = window.innerWidth <= 960;
        var stageRect = stage.getBoundingClientRect();

        // Reading band strictly BELOW the sticky phone on mobile,
        // and aligned horizontally with the sticky phone stage on desktop.
        var zoneTop = isMobile ? Math.max(0, stageRect.bottom) : Math.max(0, stageRect.top);
        var zoneBot = isMobile ? winH : Math.min(winH, stageRect.bottom);
        if (zoneBot <= zoneTop) {
          zoneTop = isMobile ? winH * 0.5 : 0;
          zoneBot = winH;
        }
        var zoneMid = (zoneTop + zoneBot) / 2;

        var bestIdx = -1;
        var bestOverlap = 0;
        var bestDist = Infinity;
        var bestRect = null;

        stepEls.forEach(function (el, idx) {
          var rect = el.getBoundingClientRect();
          var overlap = Math.max(0, Math.min(rect.bottom, zoneBot) - Math.max(rect.top, zoneTop));
          var center = rect.top + rect.height / 2;
          var dist = Math.abs(center - zoneMid);

          if (overlap > bestOverlap + 1 || (Math.abs(overlap - bestOverlap) <= 1 && overlap > 0 && dist < bestDist)) {
            bestOverlap = overlap;
            bestDist = dist;
            bestIdx = idx;
            bestRect = rect;
          }
        });

        // If scrolled completely above or below the showcase section, clamp cleanly
        if (bestIdx === -1) {
          var firstRect = stepEls[0].getBoundingClientRect();
          bestIdx = firstRect.top >= zoneBot ? 0 : stepEls.length - 1;
          bestRect = stepEls[bestIdx].getBoundingClientRect();
        }

        var rawP = (zoneMid - bestRect.top) / Math.max(1, bestRect.height);
        var bestProgress = Math.max(0, Math.min(1, rawP));

        var changed = false;
        if (bestIdx !== activeStep) {
          activeStep = bestIdx;
          manualSubLock = -1;
          activeSub = 0;
          changed = true;
        }

        // On homepage chapters, auto-flip between Screen 1 and Screen 2 halfway through scrolling the chapter!
        if (mode === "home" && manualSubLock !== activeStep) {
          var nextSub = bestProgress > 0.52 ? 1 : 0;
          if (nextSub !== activeSub) {
            activeSub = nextSub;
            changed = true;
          }
        }

        if (changed) renderStage();

        // Subtle continuous 3D tilt linked to scroll progress
        if (phoneFrame && !REDUCED_MOTION && !isMobile) {
          var ry = -6 + bestProgress * 12;
          var rx = 3.5 - bestProgress * 7;
          var ty = (0.5 - bestProgress) * 14;
          phoneFrame.style.transform = "rotateY(" + ry.toFixed(2) + "deg) rotateX(" + rx.toFixed(2) + "deg) translateY(" + ty.toFixed(1) + "px)";
        } else if (phoneFrame) {
          phoneFrame.style.transform = "none";
        }
      }

      if (mode === "home") {
        buildHomeShowcase();
      } else {
        buildAppShowcase(section.getAttribute("data-app-id"));
      }
      renderStage();

      var ticking = false;
      function scheduleUpdate() {
        if (!ticking) {
          ticking = true;
          requestAnimationFrame(function () {
            ticking = false;
            onScrollUpdate();
          });
        }
      }
      window.addEventListener("scroll", scheduleUpdate, { passive: true });
      window.addEventListener("resize", scheduleUpdate, { passive: true });
      onScrollUpdate();

      window.addEventListener("ty:langchange", function () {
        if (mode === "home") buildHomeShowcase();
        else buildAppShowcase(section.getAttribute("data-app-id"));
        renderStage();
        onScrollUpdate();
      });
    });
  }

  /* ------------------------------------------------------------------------
     Portfolio Grid, Filtering, Search & Quick-View Modal (Homepage)
     ------------------------------------------------------------------------ */
  function initPortfolio() {
    var grid = document.getElementById("appsGrid");
    if (!grid || !window.TY_APPS) return;

    var pills = document.querySelectorAll("#categoryPills .pill");
    var searchInput = document.getElementById("appSearch");
    var emptyState = document.getElementById("emptyState");
    var activeCat = "all";

    function renderGrid() {
      var q = ((searchInput && searchInput.value) || "").trim().toLowerCase();
      var dict = getPageDict(currentLang);
      var visible = 0;

      var html = window.TY_APPS.map(function (app) {
        var loc = app[currentLang];
        var catMatch = activeCat === "all" || app.cat === activeCat;
        var haystack = [app.pkg, app.id, loc.name, loc.desc, loc.catLabel, (loc.tags || []).join(" ")].join(" ").toLowerCase();
        var textMatch = !q || haystack.indexOf(q) !== -1;
        if (!catMatch || !textMatch) return "";
        visible++;

        return (
          '<article class="app-card' + (app.featured ? " featured" : "") + '" data-app-id="' + app.id + '">' +
            '<div>' +
              '<div class="app-top">' +
                '<img src="' + asset(app.icon) + '" alt="' + loc.name + '" class="app-icon-img" width="56" height="56" loading="lazy" />' +
                '<div class="app-badges">' +
                  '<span class="app-cat">' + loc.catLabel + '</span>' +
                  (app.featured ? '<span class="app-flagship-tag">' + dict.badge_featured + '</span>' : "") +
                '</div>' +
              '</div>' +
              '<h3 class="app-title">' + loc.name + '</h3>' +
              '<div class="app-pkg">' + app.pkg + '</div>' +
              '<p class="app-desc">' + loc.desc + '</p>' +
            '</div>' +
            '<div class="app-actions">' +
              (app.landingUrl
                ? '<a href="' + asset(app.landingUrl) + '" class="btn btn-primary btn-sm">' + dict.btn_details + '</a>'
                : '<button type="button" class="btn btn-ghost btn-sm js-open-modal" data-app-id="' + app.id + '">' + dict.btn_preview + '</button>') +
              '<a href="' + app.playUrl + '" target="_blank" rel="noopener" class="btn btn-outline btn-sm">' + dict.btn_play + '</a>' +
              '<a href="' + asset(app.privacyUrl) + '" class="btn btn-outline btn-sm">' + dict.btn_privacy + '</a>' +
            '</div>' +
          '</article>'
        );
      }).join("");

      grid.innerHTML = html;
      if (emptyState) emptyState.style.display = visible === 0 ? "block" : "none";

      grid.querySelectorAll(".js-open-modal").forEach(function (btn) {
        btn.addEventListener("click", function () {
          openQuickView(btn.getAttribute("data-app-id"));
        });
      });
    }

    pills.forEach(function (pill) {
      pill.addEventListener("click", function () {
        pills.forEach(function (p) { p.classList.remove("active"); });
        pill.classList.add("active");
        activeCat = pill.getAttribute("data-cat");
        renderGrid();
      });
    });

    if (searchInput) searchInput.addEventListener("input", renderGrid);
    window.addEventListener("ty:langchange", renderGrid);
    renderGrid();
  }

  function openQuickView(appId) {
    var modal = document.getElementById("appModal");
    var body = document.getElementById("appModalBody");
    if (!modal || !body) return;
    var app = window.TY_APPS.find(function (a) { return a.id === appId; });
    if (!app) return;
    var loc = app[currentLang];
    var dict = getPageDict(currentLang);
    var flag = window.TY_FLAGSHIPS[appId];

    var tagsHtml = (loc.tags || []).map(function (t) {
      return '<span class="tag-chip">' + t + '</span>';
    }).join("");

    var shotsHtml = "";
    if (flag) {
      shotsHtml = '<div class="modal-shots">' +
        [1, 2, 3].map(function (n) {
          return '<img src="' + asset("assets/screens/" + appId + "/" + currentLang + "/0" + n + ".webp") + '" alt="' + loc.name + ' screenshot" loading="lazy" />';
        }).join("") +
        '</div>';
    }

    body.innerHTML =
      '<div class="modal-head">' +
        '<img src="' + asset(app.icon) + '" alt="' + loc.name + '" />' +
        '<div>' +
          '<span class="app-cat">' + loc.catLabel + '</span>' +
          '<h3 style="margin-top:8px;font-size:1.35rem;color:var(--gold-light)">' + loc.name + '</h3>' +
          '<div class="app-pkg">' + app.pkg + '</div>' +
        '</div>' +
      '</div>' +
      '<p style="margin-top:16px;color:var(--text-secondary);font-size:0.96rem">' + loc.desc + '</p>' +
      '<div class="app-hero-tags">' + tagsHtml + '</div>' +
      shotsHtml +
      '<div class="step-actions" style="margin-top:22px">' +
        '<a href="' + app.playUrl + '" target="_blank" rel="noopener" class="btn btn-primary btn-sm">' + dict.footer_play_badge + '</a>' +
        (app.landingUrl ? '<a href="' + asset(app.landingUrl) + '" class="btn btn-outline btn-sm">' + dict.btn_details + '</a>' : "") +
        '<a href="' + asset(app.privacyUrl) + '" class="btn btn-ghost btn-sm">' + dict.btn_privacy + '</a>' +
      '</div>';

    modal.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function initModals() {
    document.querySelectorAll(".modal-backdrop").forEach(function (backdrop) {
      backdrop.addEventListener("click", function (e) {
        if (e.target === backdrop) {
          backdrop.classList.remove("open");
          document.body.style.overflow = "";
        }
      });
      var closeBtn = backdrop.querySelector(".modal-close");
      if (closeBtn) {
        closeBtn.addEventListener("click", function () {
          backdrop.classList.remove("open");
          document.body.style.overflow = "";
        });
      }
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        document.querySelectorAll(".modal-backdrop.open").forEach(function (m) {
          m.classList.remove("open");
        });
        document.body.style.overflow = "";
      }
    });
  }

  /* ------------------------------------------------------------------------
     Screenshot Gallery Lightbox (App Landing Pages)
     ------------------------------------------------------------------------ */
  function initLightbox() {
    var box = document.getElementById("shotLightbox");
    var boxImg = document.getElementById("shotLightboxImg");
    if (!box || !boxImg) return;
    document.querySelectorAll(".js-lightbox-shot").forEach(function (el) {
      el.addEventListener("click", function () {
        var img = el.querySelector("img") || el;
        boxImg.src = img.getAttribute("src");
        boxImg.alt = img.getAttribute("alt") || "";
        box.classList.add("open");
        document.body.style.overflow = "hidden";
      });
    });
  }

  /* ------------------------------------------------------------------------
     YouTube Click-to-Play Facade (youtube-nocookie.com)
     ------------------------------------------------------------------------ */
  function initYouTubeFacades() {
    function renderFacade(el) {
      var vid = el.getAttribute("data-video-" + currentLang) || el.getAttribute("data-video-tr") || el.getAttribute("data-video-en");
      if (!vid) return;
      el.setAttribute("data-active-video", vid);
      var dict = getPageDict(currentLang);
      var poster = el.getAttribute("data-poster-" + currentLang) || ("https://i.ytimg.com/vi/" + vid + "/hqdefault.jpg");
      el.innerHTML =
        '<img src="' + poster + '" alt="' + dict.btn_watch_video + '" loading="lazy" />' +
        '<div class="yt-facade-overlay">' +
          '<button type="button" class="yt-play-btn" aria-label="' + dict.btn_watch_video + '"></button>' +
          '<span style="font-size:0.85rem;font-weight:700;color:#fff;text-shadow:0 2px 10px rgba(0,0,0,0.8)">' + dict.btn_watch_video + '</span>' +
        '</div>';
    }

    document.querySelectorAll(".yt-facade").forEach(function (el) {
      renderFacade(el);
      el.addEventListener("click", function () {
        var vid = el.getAttribute("data-active-video");
        if (!vid || el.querySelector("iframe")) return;
        var iframe = document.createElement("iframe");
        iframe.src = "https://www.youtube-nocookie.com/embed/" + encodeURIComponent(vid) + "?autoplay=1&rel=0";
        iframe.title = "Official Promo Video";
        iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
        iframe.allowFullscreen = true;
        el.innerHTML = "";
        el.appendChild(iframe);
      });
    });

    window.addEventListener("ty:langchange", function () {
      document.querySelectorAll(".yt-facade").forEach(function (el) {
        renderFacade(el);
      });
    });
  }

  /* ------------------------------------------------------------------------
     Contact Form (FormSubmit AJAX + Mailto Fallback)
     ------------------------------------------------------------------------ */
  function initContactForm() {
    var appSelect = document.getElementById("contactApp");
    if (appSelect && window.TY_APPS) {
      var fillSelect = function () {
        var prev = appSelect.value;
        var firstLabel = currentLang === "tr" ? "Genel / Stüdyo" : "General / Studio";
        appSelect.innerHTML = '<option value="' + firstLabel + '">' + firstLabel + '</option>' +
          window.TY_APPS.map(function (a) {
            return '<option value="' + a[currentLang].name + ' (' + a.pkg + ')">' + a[currentLang].name + '</option>';
          }).join("");
        if (prev) appSelect.value = prev;
      };
      fillSelect();
      window.addEventListener("ty:langchange", fillSelect);
    }

    var form = document.getElementById("studioContactForm");
    var status = document.getElementById("contactFormStatus");
    if (!form || !status) return;

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var dict = getPageDict(currentLang);
      var submitBtn = form.querySelector('button[type="submit"]');
      var oldLabel = submitBtn.textContent;
      submitBtn.disabled = true;
      submitBtn.textContent = dict.form_sending;
      status.className = "form-status";
      status.style.display = "none";

      var payload = {
        name: form.elements.name.value.trim(),
        email: form.elements.email.value.trim(),
        app: form.elements.app.value,
        topic: form.elements.topic.value,
        message: form.elements.message.value.trim(),
        _subject: "[Turgay Yüzen Studio Web] " + form.elements.topic.value + " — " + form.elements.app.value,
        _template: "table"
      };

      fetch("https://formsubmit.co/ajax/turgayyuzen@gmail.com", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify(payload)
      })
        .then(function (res) {
          if (!res.ok) throw new Error("HTTP " + res.status);
          return res.json();
        })
        .then(function () {
          status.className = "form-status success";
          status.style.display = "block";
          status.textContent = dict.form_success;
          form.reset();
        })
        .catch(function () {
          var subject = encodeURIComponent(payload._subject);
          var body = encodeURIComponent(
            "Ad/Name: " + payload.name + "\n" +
            "E-posta/Email: " + payload.email + "\n" +
            "Uygulama/App: " + payload.app + "\n\n" +
            payload.message
          );
          status.className = "form-status error";
          status.style.display = "block";
          status.innerHTML = dict.form_error + ' <a href="mailto:turgayyuzen@gmail.com?subject=' + subject + '&body=' + body + '" style="text-decoration:underline;font-weight:700">turgayyuzen@gmail.com</a>';
        })
        .finally(function () {
          submitBtn.disabled = false;
          submitBtn.textContent = oldLabel;
        });
    });
  }

  /* ------------------------------------------------------------------------
     Populate Related Flagships on App Landing Pages
     ------------------------------------------------------------------------ */
  function initRelatedApps() {
    var wrap = document.getElementById("relatedFlagships");
    if (!wrap || !window.TY_FLAGSHIPS) return;
    var exclude = wrap.getAttribute("data-exclude") || "";
    function render() {
      var html = Object.keys(window.TY_FLAGSHIPS)
        .filter(function (id) { return id !== exclude; })
        .map(function (id) {
          var f = window.TY_FLAGSHIPS[id];
          var a = window.TY_APPS.find(function (x) { return x.id === id; });
          if (!a) return "";
          return (
            '<a href="' + asset(f.landingUrl) + '" class="related-card">' +
              '<img src="' + asset(f.icon) + '" alt="' + a[currentLang].name + '" width="48" height="48" loading="lazy" />' +
              '<div>' +
                '<strong>' + a[currentLang].name.split("—")[0].trim() + '</strong>' +
                '<span>' + a[currentLang].catLabel + '</span>' +
              '</div>' +
            '</a>'
          );
        }).join("");
      wrap.innerHTML = html;
    }
    render();
    window.addEventListener("ty:langchange", render);
  }

  /* ------------------------------------------------------------------------
     Boot
     ------------------------------------------------------------------------ */
  document.addEventListener("DOMContentLoaded", function () {
    initScrollProgress();
    initMobileMenu();
    initLanguageToggle();
    applyLang(currentLang);
    initScrollytelling();
    initPortfolio();
    initModals();
    initLightbox();
    initYouTubeFacades();
    initContactForm();
    initRelatedApps();
    initReveal();
  });
})();
