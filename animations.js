/* ============================================================
   Sawantwadi Palace — Global Masked Split-Text Wave
   Headings (H1-H6, .section-title) and nothing else: each word
   is wrapped in an overflow-hidden clip and unmasks in a
   staggered wave, replaying when navigating to any section.
   Paragraphs, ledes, labels, captions and buttons are left
   untouched and render immediately — no slide-up reveal.
   ============================================================ */
(function (window, document) {
  "use strict";

  var CONFIG = {
    headingDuration: 0.85,
    headingWaveStagger: 0.06,
    textOffsetY: 44,
    textDuration: 0.85,
    textStagger: 0.10,
    ease: "power3.out",
    startPos: "top 88%",
    endPos: "bottom top"
  };

  var EXCLUDED_TAGS = {
    SCRIPT: 1, STYLE: 1, NOSCRIPT: 1, SVG: 1, IMG: 1, VIDEO: 1,
    AUDIO: 1, CANVAS: 1, IFRAME: 1, INPUT: 1, TEXTAREA: 1,
    SELECT: 1, OPTION: 1, PATH: 1, CIRCLE: 1, RECT: 1, LINE: 1
  };

  var PROTECTED_ANCESTORS = [
    "header.header",         /* Navbar remains static and immediately interactive */
    ".hero",                 /* Homepage hero runs its own art-directed line-mask sequence */
    ".stats",                /* Stat strip runs one coordinated ring + copy sequence */
    ".event-cards",          /* Three cards fly in as whole objects, copy riding along */
    ".rooms-grid",           /* Suite cards fly in row by row as whole objects */
    ".chefs-grid",           /* Chef cards fly in as whole objects */
    ".experiences-grid",     /* Dining experience cards ride a wave as whole objects */
    ".venues-grid",          /* Venue cards ride a wave as whole objects */
    ".chronicles-grid",      /* Timeline cards arrive from their own half as whole objects */
    ".wedding-grid",         /* Wedding venue cards fly in as whole objects */
    ".suites-stage",         /* Dynamic suite panel + pinned conveyor */
    ".art-gallery",          /* Autonomous card dealing -> merge -> reopen */
    "#art-lightbox",         /* Physical card-pick lightbox */
    ".booking-flow",         /* Multi-step booking flows & dynamic portal panels */
    ".book-cards-grid",      /* Book Now 3-card directional entrance */
    ".marquee-track",        /* Continuous infinite CSS marquee */
    ".dining-marquee-track"  /* Continuous infinite CSS marquee */
  ].join(", ");

  var ATOMIC_SELECTOR = [
    "h1", "h2", "h3", "h4", "h5", "h6",
    "p", "blockquote", "figcaption", "dt", "dd",
    "label", "legend", "button", "a", "li",
    ".eyebrow", ".kicker", ".kicker-row",
    ".dining-eyebrow", ".arts-eyebrow", ".about-eyebrow",
    ".chef-role", ".chef-card-foot", ".dining-modal-bar span",
    ".exp-tag", ".amb-pill", ".charter-badge",
    ".heirs-protocol", ".heirs-ribbon-meta span", ".heirs-ribbon-meta strong",
    ".dining-hero-seal", ".hotline-item span",
    ".signatures-names", ".signatures-caption",
    ".breadcrumbs", ".copyright", ".kv",
    ".ttl", ".sub", ".desc", ".cap", ".more",
    ".exp-price", ".exp-price-note",
    ".about-stat-val", ".about-stat-lbl",
    ".epoch-seal", ".epoch-tag", ".epoch-year", ".epoch-stat",
    ".arts-pill-label", ".arts-pill-val",
    ".trust-bar .t", ".trust-bar .dot", ".lab", ".food-note", ".dining-policy-item",
    ".chef-cred-row", ".arts-pillar-text",
    ".status", ".note", ".faq-a", ".faq-q",
    ".stat .label", ".quick-item .txt b", ".quick-item .txt span",
    ".enquiry-icons .item b", ".enquiry-icons .item span",
    ".contact-strip .col b", ".contact-strip .val", ".contact-strip .hint",
    ".amenity-row .item span",
    ".highlights .hl b", ".highlights .hl span",
    ".spec b", ".spec span"
  ].join(", ");

  var CONTAINER_SELECTOR = [
    ".hero-inner", ".page-hero .copy", ".wed-hero .inner", ".wed-hero .trust-bar",
    ".dining-hero-inner", ".arts-hero-inner", ".about-hero-inner", ".suite-hero .copy",
    ".suites-head", ".art-head", ".reviews-head", ".amenities-head", ".wedding-head",
    ".food-copy", ".history-copy", ".contact-left", ".enquiry-form",
    ".dining-split-head", ".dining-center-head", ".about-center-head", ".arts-artisans-head",
    ".center-head", ".gallery-band .head", ".amenities-band .head",
    ".stat", ".history-card", ".quick-item", ".venue-card", ".amenity",
    ".enquiry-icons .item", ".contact-strip .col", ".faq-item",
    ".highlights .hl", ".intro-band .copy", ".room-card", ".close-band .right",
    ".chef-card", ".exp-card", ".ambience-card",
    ".arts-copy", ".arts-pill-card", ".arts-spec-flat",
    ".event-card", ".venue", ".feature-card", ".photo-band .filters", ".wed-cta .left", ".event-form",
    ".heirs-ribbon", ".heirs-editorial", ".epoch-card", ".craft-panel", ".craft-feature-card", ".pillar-card",
    ".about-closing-inner",
    ".avatar-copy", ".other-suites > div:first-child", ".suite-thumb", ".amenity-row .item",
    "footer .brand", "footer .footer-col", "footer .location", "footer .copyright"
  ].join(", ");

  var HEADING_SELECTOR = "h1, h2, h3, h4, h5, h6, .section-title";

  /* The single supporting line that sits directly under a section title.
     Scoped to the head blocks on purpose, so ordinary body copy further
     down a section stays static. */
  var LEDE_SELECTOR = [
    ".section-lede",
    ".suites-head p", ".art-head p", ".reviews-head p", ".amenities-head p",
    ".wedding-head p", ".dining-split-head p", ".dining-center-head p",
    ".about-center-head p", ".arts-artisans-head p", ".center-head p",
    ".gallery-band .head p", ".amenities-band .head p"
  ].join(", ");

  var registry = {
    triggers: [],
    timelines: [],
    timers: [],
    groups: [],
    observer: null,
    scheduledRefresh: null
  };

  function prefersReducedMotion() {
    return Boolean(
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
  }

  function isElementVisible(el) {
    if (!el || el.nodeType !== 1) return false;
    if (EXCLUDED_TAGS[el.tagName]) return false;
    if (el.hidden || el.getAttribute("aria-hidden") === "true") return false;
    if (el.closest && el.closest(PROTECTED_ANCESTORS)) return false;

    var cs = window.getComputedStyle(el);
    if (cs.display === "none" || cs.visibility === "hidden") return false;
    if (el.getClientRects().length === 0) return false;
    return true;
  }

  function hasDirectTextContent(el) {
    for (var i = 0; i < el.childNodes.length; i++) {
      var n = el.childNodes[i];
      if (n.nodeType === 3 && n.nodeValue && n.nodeValue.trim().length > 0) {
        return true;
      }
    }
    return false;
  }

  function hasAtomicDescendant(el) {
    var nested = el.querySelectorAll(ATOMIC_SELECTOR);
    for (var i = 0; i < nested.length; i++) {
      if (nested[i] !== el && isElementVisible(nested[i]) && nested[i].textContent.trim().length > 0) {
        return true;
      }
    }
    return false;
  }

  function isProtectedTextElement(el) {
    if (!el.textContent || !el.textContent.trim()) return true;
    if (el.classList.contains("btn-art")) return true;
    return false;
  }

  function collectLeafTextElements(root) {
    var results = [];

    function walk(node) {
      if (!isElementVisible(node)) return;

      var isAtomic = node.matches && node.matches(ATOMIC_SELECTOR);
      if (isAtomic) {
        if (!isProtectedTextElement(node)) {
          if (node.tagName === "LI" || node.tagName === "DIV") {
            if (hasAtomicDescendant(node) && !node.matches(".eyebrow, .kicker-row, .dining-eyebrow, .arts-eyebrow, .about-eyebrow, .heirs-protocol, .charter-badge, .dining-policy-item, .chef-cred-row, .food-note, .signatures-names, .kv")) {
              Array.prototype.forEach.call(node.children, walk);
              return;
            }
          }
          results.push(node);
        }
        return;
      }

      if (hasDirectTextContent(node) && !hasAtomicDescendant(node) && !isProtectedTextElement(node)) {
        results.push(node);
        return;
      }

      Array.prototype.forEach.call(node.children, walk);
    }

    walk(root);

    /* Section titles, plus the one supporting line beneath them. Everything
       else — body copy, labels, captions, buttons, list items — is left alone
       and renders immediately, so a section reveals by its heading and lede
       unmasking rather than by every element in it drifting upward. */
    return results.filter(function (el) {
      if (!el.matches) return false;
      return el.matches(HEADING_SELECTOR) || el.matches(LEDE_SELECTOR);
    });
  }

  function getSequenceTier(el) {
    if (el.matches(".eyebrow, .kicker, .kicker-row, .dining-eyebrow, .arts-eyebrow, .about-eyebrow, .chef-role, .exp-tag, .amb-pill, .charter-badge, .heirs-protocol, .heirs-ribbon-meta span, .dining-hero-seal, .trust-bar .t, .trust-bar .dot, .food-note, .dining-policy-item, label, .lab, .stat .label, .epoch-seal, .epoch-tag, .arts-pill-label")) {
      return 0;
    }
    if (el.matches("h1, h2, .section-title")) return 1;
    if (el.matches("h3, h4, h5, h6, .suite-tag, .ttl, .about-stat-val, .epoch-year, .highlights .hl b, .spec b, .quick-item b, .enquiry-icons .item b, .contact-strip .col b, .heirs-ribbon-meta strong, .signatures-names")) {
      return 2;
    }
    if (el.matches("p, blockquote, figcaption, .sub, .lede, .section-lede, .desc, .body, .text, .about-stat-lbl, .stat .sub, .epoch-stat, .cap, .exp-price, .exp-price-note, .arts-pill-val, .signatures-caption, .chef-cred-row, .arts-pillar-text, .enquiry-icons .item span, .contact-strip .val, .contact-strip .hint, .amenity-row .item span, .hotline-item span")) {
      return 3;
    }
    return 4;
  }

  function orderElementsSequentially(elements) {
    return elements
      .map(function (el, idx) {
        return { el: el, tier: getSequenceTier(el), idx: idx };
      })
      .sort(function (a, b) {
        if (a.tier !== b.tier) return a.tier - b.tier;
        return a.idx - b.idx;
      })
      .map(function (entry) {
        return entry.el;
      });
  }

  /* ============================================================
     MASKED SPLIT-TEXT WAVE SPLITTER FOR HEADINGS
     Preserves <br>, nested <span> accents, and word spacing.
     ============================================================ */
  function wrapMaskedWordsInNode(el, wordInners) {
    var nodes = Array.prototype.slice.call(el.childNodes);
    nodes.forEach(function (node) {
      if (node.nodeType === 3) {
        var text = node.nodeValue;
        if (!text || !text.trim()) return;
        var frag = document.createDocumentFragment();
        var parts = text.split(/(\s+)/);
        parts.forEach(function (part) {
          if (!part) return;
          if (/^\s+$/.test(part)) {
            frag.appendChild(document.createTextNode(part));
          } else {
            var clip = document.createElement("span");
            clip.className = "mask-clip";
            clip.setAttribute("aria-hidden", "true");
            var inner = document.createElement("span");
            inner.className = "mask-word";
            inner.textContent = part;
            clip.appendChild(inner);
            frag.appendChild(clip);
            wordInners.push(inner);
          }
        });
        el.replaceChild(frag, node);
      } else if (node.nodeType === 1 && node.tagName !== "BR") {
        wrapMaskedWordsInNode(node, wordInners);
      }
    });
  }

  function splitHeadingIntoMaskWave(el) {
    if (!el) return null;
    if (el.getAttribute("data-mask-split") === "off") return null;
    if (el.dataset.spMaskReady === "1") {
      return Array.prototype.slice.call(el.querySelectorAll(".mask-word"));
    }

    var rawText = (el.textContent || "").replace(/\s+/g, " ").trim();
    if (!rawText) return null;

    if (!el.hasAttribute("aria-label") && el.tagName !== "A" && el.tagName !== "BUTTON") {
      el.setAttribute("aria-label", rawText);
    }
    el.dataset.spRawHtml = el.innerHTML;
    el.dataset.spMaskReady = "1";

    var wordInners = [];
    wrapMaskedWordsInNode(el, wordInners);
    return wordInners;
  }

  /* A lede reveals as one block sliding up behind its own clipped box —
     a word-by-word wave reads as fussy on a full sentence of body copy. */
  function wrapLedeInLineMask(el) {
    if (!el) return null;
    if (el.getAttribute("data-mask-split") === "off") return null;
    if (el.dataset.spLedeReady === "1") {
      return el.querySelector(".mask-line");
    }
    if (!el.textContent || !el.textContent.trim()) return null;

    var inner = document.createElement("span");
    inner.className = "mask-line";
    while (el.firstChild) {
      inner.appendChild(el.firstChild);
    }
    el.appendChild(inner);
    el.classList.add("is-lede-masked");
    el.dataset.spLedeReady = "1";
    return inner;
  }

  function restoreSplitHeading(el) {
    if (!el || !el.dataset.spMaskReady) return;
    if (el.dataset.spRawHtml !== undefined) {
      el.innerHTML = el.dataset.spRawHtml;
      delete el.dataset.spRawHtml;
    }
    delete el.dataset.spMaskReady;
  }

  function ensureTransformable(el) {
    var cs = window.getComputedStyle(el);
    if (cs.display === "inline") {
      el.classList.add("sp-reveal-inline");
    }
  }

  /* Builds one unified timeline mixing:
     - Headings -> Masked Split-Text Wave Reveal (word masks slide up staggered)
     - Non-headings -> Clean Bottom-to-Top Slide-Up Reveal */
  function buildContainerTimeline(elements, gsap, opts) {
    opts = opts || {};
    var tl = gsap.timeline({ paused: !opts.autoplay, delay: opts.delay || 0 });
    var cursor = 0;

    elements.forEach(function (el) {
      var isHeading = el.matches && el.matches(HEADING_SELECTOR);
      if (isHeading) {
        var words = splitHeadingIntoMaskWave(el);
        if (words && words.length) {
          gsap.set(el, { opacity: 1, y: 0 });
          gsap.set(words, { yPercent: 115, opacity: 0 });
          tl.to(words, {
            yPercent: 0,
            opacity: 1,
            duration: CONFIG.headingDuration,
            stagger: Math.min(CONFIG.headingWaveStagger, 0.54 / Math.max(words.length, 1)),
            ease: CONFIG.ease,
            clearProps: "transform"
          }, cursor);
          cursor += 0.14;
          return;
        }
      }

      if (el.matches && el.matches(LEDE_SELECTOR)) {
        var line = wrapLedeInLineMask(el);
        if (line) {
          gsap.set(el, { opacity: 1, y: 0 });
          gsap.set(line, { yPercent: 110, opacity: 0 });
          tl.to(line, {
            yPercent: 0,
            opacity: 1,
            duration: CONFIG.headingDuration,
            ease: CONFIG.ease,
            clearProps: "transform"
          }, cursor);
          cursor += CONFIG.textStagger;
          return;
        }
      }

      ensureTransformable(el);
      gsap.set(el, { y: CONFIG.textOffsetY, opacity: 0 });
      tl.to(el, {
        y: 0,
        opacity: 1,
        duration: CONFIG.textDuration,
        ease: CONFIG.ease,
        clearProps: "transform"
      }, cursor);
      cursor += CONFIG.textStagger;
    });

    return tl;
  }

  function isAboveFoldHero(container) {
    return Boolean(
      container.matches(".hero-inner, .page-hero .copy, .wed-hero .inner, .wed-hero .trust-bar, .dining-hero-inner, .arts-hero-inner, .about-hero-inner, .suite-hero .copy")
    );
  }

  function claim(targets) {
    targets.forEach(function (el) {
      el.dataset.spTextClaimed = "1";
    });
  }

  function createGroup(trigger, targets, gsap, ScrollTrigger) {
    var tl = buildContainerTimeline(targets, gsap, {});
    var neverCloses = Boolean(trigger.closest && trigger.closest(".suites"));
    var open = false;
    var closeTimer = null;

    function openGroup(forceRestart) {
      if (closeTimer) {
        window.clearTimeout(closeTimer);
        closeTimer = null;
      }
      if (open && !forceRestart) return;
      open = true;
      tl.restart();
    }

    function closeGroup() {
      if (neverCloses) return;
      if (closeTimer) window.clearTimeout(closeTimer);
      closeTimer = window.setTimeout(function () {
        closeTimer = null;
        open = false;
        tl.pause(0);
      }, 360);
    }

    var st = ScrollTrigger.create({
      trigger: trigger,
      start: CONFIG.startPos,
      end: CONFIG.endPos,
      onEnter: function () { openGroup(false); },
      onEnterBack: function () { openGroup(false); },
      onLeave: closeGroup,
      onLeaveBack: closeGroup
    });

    registry.timers.push(function () {
      if (closeTimer) window.clearTimeout(closeTimer);
    });

    var rect = trigger.getBoundingClientRect();
    var vh = window.innerHeight || document.documentElement.clientHeight;
    if (rect.top < vh && rect.bottom > 0) {
      open = true;
      tl.play(0);
    } else if (rect.bottom <= 0) {
      open = true;
      tl.progress(1);
    }

    registry.groups.push({
      trigger: trigger,
      playWave: function () { openGroup(true); }
    });
    registry.timelines.push(tl);
    registry.triggers.push(st);
  }

  function setupRevealContainer(container, gsap, ScrollTrigger) {
    if (!container || container.dataset.spTriggerInit === "1") return;
    if (!isElementVisible(container)) return;

    var raw = collectLeafTextElements(container).filter(function (el) {
      return el.dataset.spTextClaimed !== "1";
    });
    if (!raw.length) return;

    var targets = orderElementsSequentially(raw);
    container.dataset.spTriggerInit = "1";
    claim(targets);

    if (isAboveFoldHero(container)) {
      var heroTl = buildContainerTimeline(targets, gsap, {
        autoplay: true,
        delay: 0.14
      });
      registry.groups.push({
        trigger: container,
        playWave: function () { heroTl.restart(); }
      });
      registry.timelines.push(heroTl);
      return;
    }

    createGroup(container, targets, gsap, ScrollTrigger);
  }

  function setupUnclaimedCluster(landmark, elements, gsap, ScrollTrigger) {
    var ordered = orderElementsSequentially(elements);
    claim(ordered);
    createGroup(ordered[0], ordered, gsap, ScrollTrigger);
  }

  function scanRoot(root, gsap, ScrollTrigger) {
    if (!root || root.nodeType !== 1) return;

    var containers = [];
    if (root.matches && root.matches(CONTAINER_SELECTOR)) containers.push(root);
    Array.prototype.forEach.call(root.querySelectorAll(CONTAINER_SELECTOR), function (c) {
      containers.push(c);
    });
    containers.forEach(function (c) {
      setupRevealContainer(c, gsap, ScrollTrigger);
    });

    var landmarks = root.querySelectorAll("section, main, article, footer, aside, [role='dialog']");
    Array.prototype.forEach.call(landmarks, function (lm) {
      if (!isElementVisible(lm)) return;
      if (lm.closest(PROTECTED_ANCESTORS)) return;
      var leftovers = collectLeafTextElements(lm).filter(function (el) {
        return el.dataset.spTextClaimed !== "1";
      });
      if (leftovers.length) setupUnclaimedCluster(lm, leftovers, gsap, ScrollTrigger);
    });
  }

  function animateNewlyRevealedContainer(el, gsap) {
    if (!isElementVisible(el)) return;
    if (el.closest(PROTECTED_ANCESTORS)) return;
    var items = orderElementsSequentially(collectLeafTextElements(el));
    if (!items.length) return;
    var tl = buildContainerTimeline(items, gsap, { autoplay: true });
    registry.timelines.push(tl);
  }

  function observeDynamicContent(gsap, ScrollTrigger) {
    if (typeof window.MutationObserver === "undefined" || !document.body) return;
    if (registry.observer) registry.observer.disconnect();

    registry.observer = new window.MutationObserver(function (mutations) {
      var needRefresh = false;

      mutations.forEach(function (m) {
        if (m.type === "childList" && m.addedNodes && m.addedNodes.length) {
          Array.prototype.forEach.call(m.addedNodes, function (node) {
            if (node.nodeType !== 1 || !isElementVisible(node)) return;
            scanRoot(node, gsap, ScrollTrigger);
            needRefresh = true;
          });
        } else if (m.type === "attributes" && m.target && m.target.nodeType === 1) {
          var t = m.target;
          if (t.matches(".faq-item.is-open")) {
            var answerEl = t.querySelector(".faq-a");
            if (answerEl) animateNewlyRevealedContainer(answerEl, gsap);
          } else if (t.matches(".dining-modal.is-open, [role='dialog']:not(#art-lightbox):not([hidden])")) {
            animateNewlyRevealedContainer(t, gsap);
          }
        }
      });

      if (needRefresh) {
        if (registry.scheduledRefresh) window.clearTimeout(registry.scheduledRefresh);
        registry.scheduledRefresh = window.setTimeout(function () {
          ScrollTrigger.refresh();
        }, 60);
      }
    });

    registry.observer.observe(document.body, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ["class", "hidden"]
    });
  }

  /* Safety sweep: ensure no visible element remains stuck at opacity 0 after fonts/images settle */
  function sweepStranded() {
    if (!window.gsap) return;
    var vh = window.innerHeight || document.documentElement.clientHeight;
    var stranded = [];

    Array.prototype.forEach.call(
      document.querySelectorAll("[data-sp-text-claimed], .mask-word, .mask-line"),
      function (el) {
        var rect = el.getBoundingClientRect();
        if (rect.bottom < 0 || rect.top > vh) return;
        if (rect.width === 0 && rect.height === 0) return;
        if (parseFloat(window.getComputedStyle(el).opacity) > 0.05) return;
        stranded.push(el);
      }
    );

    if (!stranded.length) return;
    window.gsap.to(stranded, {
      y: 0,
      yPercent: 0,
      opacity: 1,
      duration: 0.7,
      stagger: 0.04,
      ease: "power3.out",
      clearProps: "transform"
    });
  }

  function destroy() {
    if (registry.observer) {
      registry.observer.disconnect();
      registry.observer = null;
    }
    if (registry.scheduledRefresh) {
      window.clearTimeout(registry.scheduledRefresh);
      registry.scheduledRefresh = null;
    }
    registry.triggers.forEach(function (st) { if (st && st.kill) st.kill(); });
    registry.timelines.forEach(function (tl) { if (tl && tl.kill) tl.kill(); });
    registry.timers.forEach(function (clear) { if (typeof clear === "function") clear(); });
    registry.triggers = [];
    registry.timelines = [];
    registry.timers = [];
    registry.groups = [];

    Array.prototype.forEach.call(document.querySelectorAll("[data-sp-trigger-init]"), function (el) {
      delete el.dataset.spTriggerInit;
    });
    Array.prototype.forEach.call(document.querySelectorAll("[data-sp-mask-ready]"), restoreSplitHeading);
    Array.prototype.forEach.call(document.querySelectorAll("[data-sp-text-claimed]"), function (el) {
      delete el.dataset.spTextClaimed;
      el.style.transform = "";
      el.style.opacity = "";
    });
  }

  function init() {
    if (prefersReducedMotion()) {
      destroy();
      return;
    }
    var gsap = window.gsap;
    var ScrollTrigger = window.ScrollTrigger;
    if (!gsap || !ScrollTrigger) return;

    destroy();
    gsap.registerPlugin(ScrollTrigger);

    scanRoot(document.body, gsap, ScrollTrigger);
    observeDynamicContent(gsap, ScrollTrigger);
    ScrollTrigger.refresh();
  }

  function triggerSection(sectionEl) {
    if (!sectionEl) return;
    registry.groups.forEach(function (g) {
      if (sectionEl === g.trigger || (sectionEl.contains && sectionEl.contains(g.trigger))) {
        g.playWave();
      }
    });
  }

  function boot() {
    init();
    window.addEventListener("load", function () {
      if (window.ScrollTrigger) window.ScrollTrigger.refresh();
      window.setTimeout(sweepStranded, 400);
    });
    window.addEventListener("pagehide", destroy, { passive: true });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }

  window.PalaceMotion = {
    init: init,
    destroy: destroy,
    triggerSection: triggerSection,
    refresh: function () {
      if (window.gsap && window.ScrollTrigger) {
        scanRoot(document.body, window.gsap, window.ScrollTrigger);
        window.ScrollTrigger.refresh();
      }
    }
  };
})(window, document);
