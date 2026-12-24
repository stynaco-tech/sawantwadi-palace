/* Sawantwadi Palace — interactions */
(function () {
  "use strict";

  /* ---------- Art & Culture card-pick FLIP constants ---------- */
  var CARD_PICK_CONFIG = {
    pickUpDuration: 0.25,    /* Phase 1 (0–250ms): lift & subtle 3D tilt */
    carryDuration: 0.60,     /* Phase 2 (250–850ms): carry to center & uniform scale */
    settleDuration: 0.15,    /* Phase 3 (850–1000ms): overshoot & settle */
    backdropDuration: 0.50,  /* Backdrop darken & blur transition */
    staggerDelay: 0.15,      /* 150ms stagger for title, description & close button */
    blurAmount: 14,          /* px: backdrop-filter blur amount */
    liftHeight: 24,          /* px: vertical pick-up lift */
    maxScale: 1.8            /* max uniform scale cap */
  };

  var ART_CARD_DETAILS = {
    "Ganjifa artisan at work": {
      title: "Ganjifa Artisan at Work",
      desc: "Master artisans at Sawantwadi Palace hand-paint circular Ganjifa playing cards with fine squirrel-hair brushes and luminous natural mineral pigments.",
      tradition: "Hand-Painted Ganjifa",
      origin: "Sawantwadi Atelier, Est. 1755",
      note: "120-Card Dashavatara Sets"
    },
    "Hand-painted Ganjifa cards": {
      title: "Hand-Painted Ganjifa Cards",
      desc: "Each lacquered circular card depicts mythological episodes of Lord Vishnu's ten avatars, framed in intricate hand-drawn border motifs.",
      tradition: "Royal Card Craft",
      origin: "Chitrakars of Sawantwadi",
      note: "Natural Tamarind & Mineral Lac"
    },
    "Lacquerware craft": {
      title: "Sawantwadi Lacquerware Craft",
      desc: "Seasoned mango and shivan wood is turned on traditional lathes and sealed with vibrant lac resin polished to an heirloom satin finish.",
      tradition: "Wood-Turned Lacquerware",
      origin: "Sindhudurg Heritage Craft",
      note: "Botanical & Mineral Dyes"
    },
    "Palace art workshop": {
      title: "The Palace Art Workshop",
      desc: "Within the serene palace courtyard, resident craftspeople continue centuries-old Konkan decorative traditions revived by the royal family.",
      tradition: "Living Studio",
      origin: "Sawantwadi Palace Wing",
      note: "Private Artisan Sessions Available"
    },
    "Lacquered wooden craft": {
      title: "Lacquered Wooden Craft",
      desc: "Hand-carved wooden artefacts and ceremonial trays are layered with burnished lac and delicate gold-toned folk ornamentation.",
      tradition: "Konkan Woodcraft",
      origin: "Royal Sawantwadi Guild",
      note: "Hand-Burnished Finish"
    },
    "Handcrafted Konkan art": {
      title: "Handcrafted Konkan Art",
      desc: "Contemporary palace editions translate timeless Sawantwadi brushwork and lacquer motifs onto curated collectible pieces.",
      tradition: "Contemporary Heritage",
      origin: "Palace Boutique Collection",
      note: "Signed Artisan Editions"
    },
    "Traditional art pieces": {
      title: "Traditional Palace Artworks",
      desc: "Original decorative panels and carved timber pieces adorn the 18th-century suites, celebrating the artistic soul of Sindhudurg.",
      tradition: "Palace Collection",
      origin: "18th-Century Royal Archive",
      note: "Displayed Across Six Suites"
    },
    "Artisan painting lacquerware": {
      title: "Artisan Painting Lacquerware",
      desc: "Generations of dedicated craftsmanship guide every stroke of vermilion, emerald, and ochre across turned wooden forms.",
      tradition: "Fine Brushwork",
      origin: "Master Craftsman Lineage",
      note: "Hand-Applied Pigments"
    },
    "Ganjifa artist painting a card": {
      title: "The Master Ganjifa Painter",
      desc: "With steady concentration and decades of mastery, delicate mythological figures emerge millimeter by millimeter on handmade paper.",
      tradition: "Dashavatara Painting",
      origin: "Sawantwadi Royal Revival",
      note: "Signature Palace Craft"
    }
  };

  function populateArtInfo(key, titleEl, descEl, extraEl) {
    var info = ART_CARD_DETAILS[key] || {
      title: key || "Sawantwadi Heritage Art",
      desc: "Handcrafted heritage artwork preserved at Sawantwadi Palace.",
      tradition: "Konkan Craft",
      origin: "Sawantwadi Palace",
      note: "Palace Collection"
    };
    if (titleEl) titleEl.textContent = info.title;
    var wordEls = [];
    if (descEl) {
      descEl.innerHTML = "";
      var words = info.desc.split(/\s+/).filter(Boolean);
      words.forEach(function (word, idx) {
        var wrap = document.createElement("span");
        wrap.className = "art-word-wrap";
        var span = document.createElement("span");
        span.className = "art-word";
        span.textContent = word;
        wrap.appendChild(span);
        descEl.appendChild(wrap);
        if (idx < words.length - 1) descEl.appendChild(document.createTextNode(" "));
        wordEls.push(span);
      });
    }
    if (extraEl) {
      extraEl.innerHTML =
        '<div class="art-lb-extra-item"><dt>Tradition</dt><dd>' + info.tradition + '</dd></div>' +
        '<div class="art-lb-extra-item"><dt>Origin</dt><dd>' + info.origin + '</dd></div>' +
        '<div class="art-lb-extra-item full"><dt>Heritage Note</dt><dd>' + info.note + '</dd></div>';
    }
    return { info: info, words: wordEls };
  }

  /* ---------- mobile nav ---------- */
  var toggle = document.getElementById("nav-toggle");
  var nav = document.getElementById("site-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
    });
    nav.addEventListener("click", function (e) {
      if (e.target.tagName === "A") {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  /* ---------- suite fan: card selects the left panel ---------- */
  var nameEl = document.getElementById("suite-name");
  var tagEl = document.getElementById("suite-tagline");
  var descEl = document.getElementById("suite-desc");
  var cards = document.querySelectorAll(".suite-card");

  function setPanelText(el, text) {
    if (!el) return;
    el.textContent = text;
  }

  var suiteScrollToStep = null;

  function activateSuiteCard(card, animate) {
    if (!card || card.classList.contains("is-active")) return;
    Array.prototype.forEach.call(cards, function (c) { c.classList.remove("is-active"); });
    card.classList.add("is-active");
    setPanelText(nameEl, card.dataset.name);
    setPanelText(tagEl, card.dataset.tagline);
    setPanelText(descEl, card.dataset.desc);

    var fields = [nameEl, tagEl, descEl].filter(Boolean);
    if (!fields.length || typeof window.gsap === "undefined") return;

    window.gsap.killTweensOf(fields);
    if (animate === false || prefersReducedMotion()) {
      window.gsap.set(fields, { clearProps: "all", opacity: 1 });
      return;
    }

    window.gsap.fromTo(
      fields,
      { opacity: 0.45 },
      {
        opacity: 1,
        duration: 0.34,
        stagger: 0.04,
        ease: "power2.out",
        overwrite: true,
        onComplete: function () {
          window.gsap.set(fields, { clearProps: "all", opacity: 1 });
        }
      }
    );
  }

  Array.prototype.forEach.call(cards, function (card) {
    card.addEventListener("click", function () {
      if (suiteScrollToStep && suiteScrollToStep(card)) return;
      activateSuiteCard(card, true);
    });
  });

  /* ---------- dining marquee ---------- */
  var foodTrack = document.getElementById("food-track");
  if (foodTrack) {
    var html = "";
    for (var i = 1; i <= 13; i++) {
      html += '<div class="shot"><img src="assets/img/food-' + i + '.png" alt="Palace dining"></div>';
    }
    foodTrack.innerHTML = html + html; /* duplicated for a seamless loop */
  }

  /* ---------- testimonial quote ink layers ----------
     Every word becomes two stacked copies of itself: the grey one sits in the
     flow and keeps the line breaks exactly as the browser wrote them, the
     black one lies on top of it and is clipped from the right. The words are
     inked one after another, each one sweeping left to right inside itself,
     so the quote reads as it darkens. Nothing is ever moved or re-wrapped. */
  function quoteSplitWords(el) {
    if (!el) return [];

    var html = el.getAttribute("data-fill-html");
    if (html === null) {
      html = el.innerHTML;
      el.setAttribute("data-fill-html", html);
    } else {
      el.innerHTML = html;
    }

    var text = el.textContent;
    if (!text || !text.trim()) return [];

    var frag = document.createDocumentFragment();
    var inks = [];

    text.split(/(\s+)/).forEach(function (chunk) {
      if (!chunk) return;
      if (/^\s+$/.test(chunk)) {
        frag.appendChild(document.createTextNode(" "));
        return;
      }

      var word = document.createElement("span");
      word.className = "fill-w";
      word.appendChild(document.createTextNode(chunk));

      var ink = document.createElement("span");
      ink.className = "fill-ink";
      ink.setAttribute("aria-hidden", "true");
      ink.textContent = chunk;

      word.appendChild(ink);
      frag.appendChild(word);
      inks.push(ink);
    });

    if (!inks.length) { el.innerHTML = html; return []; }

    el.innerHTML = "";
    el.appendChild(frag);
    el.classList.add("is-fill");
    return inks;
  }

  function setWordInk(ink, lp) {
    var clip = lp >= 1
      ? "inset(0 0 0 0)"
      : "inset(0 " + ((1 - lp) * 100).toFixed(1) + "% 0 0)";
    ink.style.clipPath = clip;
    ink.style.webkitClipPath = clip;
  }

  /* Words do not wait their turn one at a time: the ink front is a couple of
     words wide, so a word is still darkening while the next has begun. Only
     the words inside (or just passed by) that front are written to, so a
     frame touches a handful of spans per card rather than the whole quote. */
  var WORD_OVERLAP = 2.4;

  function quotePaintWords(entry, t) {
    var inks = entry.inks;
    var n = inks.length;
    if (!n) return;

    /* the front travels a little past the end so the last word can finish */
    var denom = n + WORD_OVERLAP - 1;
    var front = t * denom;

    var lo = Math.floor(front - WORD_OVERLAP) - 1;
    var hi = Math.ceil(front) + 1;

    var prevLo = entry.lo === undefined ? 0 : entry.lo;
    var prevHi = entry.hi === undefined ? n - 1 : entry.hi;

    var from = Math.min(lo, prevLo);
    var to = Math.max(hi, prevHi);
    if (from < 0) from = 0;
    if (to > n - 1) to = n - 1;

    for (var i = from; i <= to; i++) {
      var lp = (front - i) / WORD_OVERLAP;
      if (lp < 0) lp = 0;
      else if (lp > 1) lp = 1;
      setWordInk(inks[i], lp);
    }

    entry.lo = lo < 0 ? 0 : lo;
    entry.hi = hi > n - 1 ? n - 1 : hi;
    entry.t = t;
  }

  /* ---------- guest reviews marquee ---------- */
  var reviews = [
    {
      img: "assets/img/rev-1.png",
      avatar: "assets/img/avatars/priya-mehta.svg",
      badge: "Stay Experience",
      quote: "“An otherworldly experience in a palace that breathes history. The attention to detail, the art, and the warmth of the team made our stay truly special.”",
      name: "Priya Mehta",
      city: "Mumbai, Maharashtra",
      meta: "Stayed in Kurma Suite",
      date: "Oct 2026",
      rating: "5.0"
    },
    {
      img: "assets/img/rev-2.png",
      avatar: "assets/img/avatars/arjun-nair.svg",
      badge: "Dining Experience",
      quote: "“The Konkani thali was the highlight of our trip — sol kadhi, kingfish curry and ukadiche modak served in a courtyard lit with lanterns. Easily the finest meal we have had in Maharashtra.”",
      name: "Arjun Nair",
      city: "Kochi, Kerala",
      meta: "Dined at the palace",
      date: "Feb 2026",
      rating: "5.0"
    },
    {
      img: "assets/img/rev-3.png",
      avatar: "assets/img/avatars/neha-kulkarni.svg",
      badge: "Wedding Experience",
      quote: "“We hosted our wedding in the Darbar Hall and it was nothing short of magical. The team managed 180 guests, the mehendi and the baraat without a single hiccup.”",
      name: "Neha Kulkarni",
      city: "Pune, Maharashtra",
      meta: "Wedding Celebration",
      date: "Feb 2026",
      rating: "5.0"
    },
    {
      img: "assets/img/rev-4.png",
      avatar: "assets/img/avatars/rohan-desai.svg",
      badge: "Art & Culture",
      quote: "“Watching the Ganjifa artists at work was the reason we came, and the reason we will return. My daughter painted her own card and has not stopped talking about it since.”",
      name: "Rohan Desai",
      city: "Ahmedabad, Gujarat",
      meta: "Ganjifa atelier visit",
      date: "Jan 2026",
      rating: "5.0"
    },
    {
      img: "assets/img/rev-5.png",
      avatar: "assets/img/avatars/ananya-iyer.svg",
      badge: "Stay Experience",
      quote: "“The Matsya Suite opens onto the courtyard and we woke to birdsong instead of traffic. Heritage property, modern plumbing, excellent Wi-Fi — rare to get all three together.”",
      name: "Ananya Iyer",
      city: "Bengaluru, Karnataka",
      meta: "Stayed in Matsya Suite",
      date: "Dec 2025",
      rating: "4.9"
    },
    {
      img: "assets/img/rev-6.png",
      avatar: "assets/img/avatars/vikram-sawant.svg",
      badge: "Family Stay",
      quote: "“Three generations travelled together and the staff looked after my parents as if they were family. The concierge arranged a wheelchair ramp to the dining hall before we even asked.”",
      name: "Vikram Sawant",
      city: "Panaji, Goa",
      meta: "Stayed in Varaha Suite",
      date: "Nov 2025",
      rating: "5.0"
    },
    {
      img: "assets/img/rev-7.png",
      avatar: "assets/img/avatars/meera-joshi.svg",
      badge: "Celebration",
      quote: "“We booked the lawns for my parents’ 50th anniversary. Marigold garlands, a shehnai player at dusk and a cake the chef made to my mother’s own recipe. They were in tears.”",
      name: "Meera Joshi",
      city: "Nagpur, Maharashtra",
      meta: "Anniversary at the lawns",
      date: "Nov 2025",
      rating: "5.0"
    },
    {
      img: "assets/img/rev-2.png",
      avatar: "assets/img/avatars/karthik-reddy.svg",
      badge: "Work & Stay",
      quote: "“I came for two nights of quiet writing and stayed five. Strong connectivity, a library to work in and Sindhudurg fort an hour away when the laptop had to close.”",
      name: "Karthik Reddy",
      city: "Hyderabad, Telangana",
      meta: "Stayed in Narasimha Suite",
      date: "Sep 2025",
      rating: "4.8"
    }
  ];

  var reviewTrack = document.getElementById("review-track");
  if (reviewTrack) {
    var stars = "";
    for (var s = 0; s < 5; s++) {
      stars += '<img src="assets/icons/star.svg" alt="">';
    }

    var set = reviews.map(function (r) {
      return '' +
        '<article class="review-card">' +
          '<div class="shot">' +
            '<img src="' + r.img + '" alt="">' +
            '<span class="badge">' + r.badge + '</span>' +
          '</div>' +
          '<div class="body">' +
            '<div class="stars">' + stars + '<b>' + (r.rating || "5.0") + '</b></div>' +
            '<blockquote>' + r.quote + '</blockquote>' +
            '<div class="review-divider"><i></i><em>◇</em><i></i></div>' +
            '<div class="review-foot">' +
              '<div class="who">' +
                '<img src="' + (r.avatar || "assets/img/rev-avatar.png") + '" alt="">' +
                '<div><b>' + r.name + '</b><span>' + r.city + '</span></div>' +
              '</div>' +
              '<div class="meta"><b>' + r.meta + '</b><span>' + r.date + '</span></div>' +
            '</div>' +
          '</div>' +
        '</article>';
    }).join("");

    reviewTrack.innerHTML = set + set; /* two halves => seamless -50% loop */

    /* ---------- guest quotes: ink fills from the left at the centre ----------
       The cards ride a continuous CSS marquee - there is no GSAP timeline to
       hook into - so the fill is driven by where each card actually is. A card
       is grey while it is out on the right, inks as its centre closes on the
       middle of the viewport, and is fully black by the time it is centred. It
       stays black for the rest of its pass. Every card is measured on its own,
       so only the one approaching the centre is ever animating. */
    (function initQuoteFill() {
      var gsapLib = window.gsap;
      if (!gsapLib) return;

      var reviewsSection = document.querySelector(".reviews");
      if (!reviewsSection) return;

      var reduced = prefersReducedMotion();
      var cardEntries = [];

      function buildCards() {
        cardEntries.length = 0;
        Array.prototype.forEach.call(
          reviewTrack.querySelectorAll(".review-card"),
          function (card) {
            /* the quote only: names, cities, ratings, dates and badges are
               left exactly as they are */
            var quote = card.querySelector("blockquote");
            if (!quote) return;
            var inks = quoteSplitWords(quote);
            if (!inks.length) return;
            var entry = { card: card, inks: inks, t: -1 };
            cardEntries.push(entry);
            quotePaintWords(entry, reduced ? 1 : 0);
          }
        );
      }

      buildCards();
      if (reduced) return;

      var sectionVisible = false;

      function updateFills() {
        if (!sectionVisible || !cardEntries.length) return;

        var vw = window.innerWidth || document.documentElement.clientWidth;
        /* The zone is deliberately wider than the gap between two cards, so a
           card entering on the right begins inking while the one ahead of it
           is still finishing on its way out: their fills overlap, exactly as
           a reader's eye would travel from one quote to the next. */
        var startX = vw * 0.98;        /* grey until its centre reaches here */
        var centreX = vw * 0.42;       /* fully black by here, just past middle */
        var span = startX - centreX;

        /* read every position first, then paint: interleaving the two would
           make the browser recalculate style between each card */
        var i;
        var pending = [];
        for (i = 0; i < cardEntries.length; i++) {
          var entry = cardEntries[i];
          var rect = entry.card.getBoundingClientRect();
          if (rect.width === 0) continue;

          var cx = rect.left + rect.width / 2;
          var t = (startX - cx) / span;
          if (t < 0) t = 0;
          else if (t > 1) t = 1;   /* past the centre it simply stays black */

          /* skip writes the eye could not see anyway */
          if (Math.abs(t - entry.t) < 0.004) continue;
          pending.push({ entry: entry, t: t });
        }

        for (i = 0; i < pending.length; i++) {
          quotePaintWords(pending[i].entry, pending[i].t);
        }
      }

      gsapLib.ticker.add(updateFills);

      ScrollTriggerReady(function (ScrollTrigger) {
        /* one trigger for the whole section, purely to stop the per-frame
           work when the testimonials are off screen */
        ScrollTrigger.create({
          trigger: reviewsSection,
          start: "top bottom",
          end: "bottom top",
          onToggle: function (self) {
            sectionVisible = self.isActive;
            if (sectionVisible) updateFills();
          }
        });

        var rect = reviewsSection.getBoundingClientRect();
        var vh = window.innerHeight || document.documentElement.clientHeight;
        sectionVisible = rect.top < vh && rect.bottom > 0;
        updateFills();

        /* web fonts land after first paint and can re-wrap the quotes, so the
           lines are measured again once everything has loaded */
        function remeasure() {
          buildCards();
          updateFills();
          ScrollTrigger.refresh();
        }

        window.addEventListener("load", function () { window.setTimeout(remeasure, 120); });

        var fillW = window.innerWidth;
        var fillTimer = null;
        window.addEventListener("resize", function () {
          if (Math.abs(window.innerWidth - fillW) < 60) return;
          window.clearTimeout(fillTimer);
          fillTimer = window.setTimeout(function () {
            fillW = window.innerWidth;
            remeasure();
          }, 260);
        });
      });
    })();
  }

  /* Runs the callback once ScrollTrigger exists, whatever the load order */
  function ScrollTriggerReady(fn) {
    if (window.ScrollTrigger) { fn(window.ScrollTrigger); return; }
    var tries = 0;
    var timer = window.setInterval(function () {
      tries++;
      if (window.ScrollTrigger) {
        window.clearInterval(timer);
        fn(window.ScrollTrigger);
      } else if (tries > 40) {
        window.clearInterval(timer);
      }
    }, 50);
  }


  /* ---------- FAQ accordion ---------- */
  var faqList = document.getElementById("faq-list");
  if (faqList) {
    faqList.addEventListener("click", function (e) {
      var btn = e.target.closest(".faq-q");
      if (!btn) return;
      var item = btn.parentElement;
      var open = item.classList.toggle("open");
      btn.querySelector("i").textContent = open ? "−" : "+";
    });
  }

  /* ---------- enquiry form ---------- */
  var form = document.getElementById("enquiry");
  var status = document.getElementById("form-status");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var required = ["fullname", "email", "phone", "type"];
      for (var i = 0; i < required.length; i++) {
        var el = document.getElementById(required[i]);
        if (!el.value.trim()) {
          status.textContent = "Please complete every field marked with *.";
          el.focus();
          return;
        }
      }
      if (!document.getElementById("terms").checked) {
        status.textContent = "Please accept the Terms & Conditions to continue.";
        return;
      }
      status.style.color = "var(--red)";
      status.textContent = "Thank you — your enquiry has been noted. Our team will be in touch shortly.";
      form.reset();
      document.getElementById("terms").checked = true;
    });
  }

  /* ---------- motion & scroll-lock helpers ---------- */
  function prefersReducedMotion() {
    return window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  /* Section entrance motion. true is the site's normal behaviour: headings
     unmask, copy rises, cards fly in. Set it to false to render every section
     at once instead, with no reveal, fly-in, mask or load sequence. */
  var ENTRANCE_MOTION = true;

  /* Sections that keep their entrance anyway, named by the element carrying
     the resting state. Each one also passes always: true where it is set up. */
  var KEEP_ENTRANCE = ".wedding-grid";

  /* The stylesheets hold a few blocks at opacity 0 until their entrance plays,
     via a data-*-state="pending" attribute written into the markup. With no
     entrance to play, those attributes are dropped on sight so nothing can be
     left invisible. */
  function clearEntranceStates(everything) {
    var ATTRS = [
      "data-nav-state", "data-hero-state", "data-stats-state",
      "data-cards-state", "data-split-state"
    ];
    var sel = ATTRS.map(function (a) {
      /* KEEP_ENTRANCE blocks run their entrance whatever the global switch
         says, so their resting state has to survive this sweep or the cards
         would show for a frame before GSAP takes hold of them. With everything
         (no GSAP, or reduced motion) there is no entrance left to wait for, so
         those blocks are released here too rather than left invisible. */
      return everything ? "[" + a + "]" : "[" + a + "]:not(" + KEEP_ENTRANCE + ")";
    }).join(",");
    Array.prototype.forEach.call(document.querySelectorAll(sel), function (el) {
      ATTRS.forEach(function (a) { el.removeAttribute(a); });
    });
  }

  var scrollLockCount = 0;
  var pinnedScrollY = null;
  var anchorJumpTarget = null;
  var pageJustLoaded = true;
  window.setTimeout(function () { pageJustLoaded = false; }, 700);

  function preventScrollEvent(e) {
    e.preventDefault();
  }

  function preventScrollKeys(e) {
    var keys = ["ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End", " "];
    if (keys.indexOf(e.key) !== -1) {
      var tag = document.activeElement && document.activeElement.tagName;
      if (tag !== "INPUT" && tag !== "TEXTAREA" && tag !== "SELECT") {
        e.preventDefault();
      }
    }
  }

  function clampPinnedScroll() {
    if (pinnedScrollY !== null && Math.abs((window.scrollY || window.pageYOffset || 0) - pinnedScrollY) > 1) {
      window.scrollTo(0, pinnedScrollY);
    }
  }

  function lockPageScroll(clampY) {
    if (typeof clampY === "number") {
      pinnedScrollY = clampY;
      if (lenis) lenis.scrollTo(clampY, { immediate: true, force: true });
      window.scrollTo(0, clampY);
    }
    scrollLockCount += 1;
    if (scrollLockCount > 1) return;
    document.documentElement.classList.add("is-scroll-locked");
    if (lenis) lenis.stop();
    window.addEventListener("wheel", preventScrollEvent, { passive: false });
    window.addEventListener("touchmove", preventScrollEvent, { passive: false });
    window.addEventListener("keydown", preventScrollKeys, { passive: false });
    window.addEventListener("scroll", clampPinnedScroll, { passive: true });
  }

  function unlockPageScroll() {
    if (scrollLockCount <= 0) return;
    scrollLockCount -= 1;
    if (scrollLockCount > 0) return;
    pinnedScrollY = null;
    document.documentElement.classList.remove("is-scroll-locked");
    window.removeEventListener("wheel", preventScrollEvent);
    window.removeEventListener("touchmove", preventScrollEvent);
    window.removeEventListener("keydown", preventScrollKeys);
    window.removeEventListener("scroll", clampPinnedScroll);
    if (lenis) lenis.start();
    if (typeof window.ScrollTrigger !== "undefined") {
      window.ScrollTrigger.update();
    }
  }

  /* ---------- Lenis smooth scrolling ---------- */
  var lenis = null;
  var header = document.querySelector(".header");

  function updateHeaderState(scrollY) {
    if (!header) return;
    header.classList.toggle("is-scrolled", scrollY > 24);
  }

  if (typeof window.Lenis !== "undefined" && !prefersReducedMotion()) {
    lenis = new window.Lenis({
      /* lerp, not duration: a per-frame approach rate tracks the wheel without
         the extra easing pass that made scrubbed sections feel like syrup */
      lerp: 0.09,
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 1.5
    });

    lenis.on("scroll", function (e) {
      updateHeaderState(e.scroll);
      if (typeof window.ScrollTrigger !== "undefined") {
        window.ScrollTrigger.update();
      }
    });
  } else {
    window.addEventListener("scroll", function () {
      updateHeaderState(window.scrollY || window.pageYOffset || 0);
    }, { passive: true });
  }

  /* ---------- smooth anchor scrolling ---------- */
  document.addEventListener("click", function (e) {
    var a = e.target.closest('a[href^="#"]');
    if (!a) return;
    var id = a.getAttribute("href");
    if (id.length < 2) return;
    var target = document.querySelector(id);
    if (!target) return;
    e.preventDefault();

    var offset = id === "#top" ? 0 : -96;
    anchorJumpTarget = id;
    if (lenis) {
      lenis.scrollTo(id === "#top" ? 0 : target, {
        offset: offset,
        duration: 1.35,
        easing: function (t) { return Math.min(1, 1.001 - Math.pow(2, -10 * t)); },
        onComplete: function () {
          if (anchorJumpTarget === id) anchorJumpTarget = null;
          if (window.PalaceMotion && window.PalaceMotion.triggerSection) {
            window.PalaceMotion.triggerSection(target);
          }
        }
      });
    } else {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
      window.setTimeout(function () {
        if (anchorJumpTarget === id) anchorJumpTarget = null;
        if (window.PalaceMotion && window.PalaceMotion.triggerSection) {
          window.PalaceMotion.triggerSection(target);
        }
      }, 900);
    }
  });

  /* ---------- GSAP + ScrollTrigger immersive motion ---------- */
  function initImmersiveMotion() {
    /* Entrances are off, so nothing is waiting to uncover these blocks. */
    if (!ENTRANCE_MOTION) clearEntranceStates();

    if (typeof window.gsap === "undefined" || prefersReducedMotion()) {
      clearEntranceStates(true);
      if (lenis) {
        var rafLoop = function (time) {
          lenis.raf(time);
          window.requestAnimationFrame(rafLoop);
        };
        window.requestAnimationFrame(rafLoop);
      }
      /* Reduced-motion / fallback click-to-preview support (simple fade, left image + right panel) */
      var fbLb = document.getElementById("art-lightbox");
      var fbBackdrop = document.getElementById("art-lb-backdrop");
      var fbStage = document.getElementById("art-lb-stage");
      var fbPanel = document.getElementById("art-lb-panel");
      var fbTitle = document.getElementById("art-lb-title");
      var fbDesc = document.getElementById("art-lb-desc");
      var fbExtra = document.getElementById("art-lb-extra");
      var fbClose = document.getElementById("art-lb-close");
      var fbPage = document.querySelector(".page");
      var fbLast = null;
      var fbOrig = null;
      var fbClone = null;
      if (fbLb && fbStage && fbClose) {
        var closeFb = function () {
          if (fbClone && fbClone.parentNode) fbClone.parentNode.removeChild(fbClone);
          fbClone = null;
          if (fbOrig) fbOrig.style.visibility = "";
          fbOrig = null;
          fbLb.hidden = true;
          if (fbPage) fbPage.removeAttribute("aria-hidden");
          unlockPageScroll();
          if (fbLast) fbLast.focus({ preventScroll: true });
        };
        Array.prototype.forEach.call(document.querySelectorAll(".art-card"), function (btn) {
          btn.addEventListener("click", function () {
            var img = btn.querySelector("img");
            if (!img) return;
            fbLast = btn;
            fbOrig = btn;
            var vpW = window.innerWidth;
            var vpH = window.innerHeight;
            var isDesktop = vpW > 820;
            var w = btn.offsetWidth || 300;
            var h = btn.offsetHeight || 400;
            var maxCardW = isDesktop ? Math.min(vpW * 0.42, 500) : vpW * 0.84;
            var maxCardH = isDesktop ? Math.min(vpH * 0.80, 620) : Math.min(vpH * 0.40, 320);
            var s = Math.min(maxCardH / h, maxCardW / w, CARD_PICK_CONFIG.maxScale);
            var scaledW = w * s;
            var scaledH = h * s;

            fbClone = btn.cloneNode(true);
            fbClone.classList.add("art-card-clone");
            fbClone.tabIndex = -1;
            fbClone.setAttribute("aria-hidden", "true");
            fbClone.style.width = w + "px";
            fbClone.style.height = h + "px";
            fbStage.innerHTML = "";
            fbStage.appendChild(fbClone);

            populateArtInfo(img.alt, fbTitle, fbDesc, fbExtra);
            if (fbPanel) {
              fbPanel.style.opacity = "1";
              fbPanel.style.visibility = "visible";
              if (isDesktop) {
                var panelW = fbPanel.offsetWidth || Math.min(vpW * 0.38, 440);
                var totalW = scaledW + 44 + panelW;
                var leftEdge = Math.max(24, (vpW - totalW) / 2);
                var lx = leftEdge + (scaledW - w) / 2;
                var ly = (vpH - h) / 2;
                fbClone.style.transform = "translate3d(" + lx + "px," + ly + "px,0) scale(" + s + ")";
                fbPanel.style.transform = "translate3d(" + (leftEdge + scaledW + 44) + "px," + Math.max(24, (vpH - fbPanel.offsetHeight) / 2) + "px,0)";
              } else {
                var mx = (vpW - w) / 2;
                var topEdge = Math.max(20, (vpH - scaledH - (fbPanel.offsetHeight || 220) - 18) / 2);
                var my = topEdge + (scaledH - h) / 2;
                fbClone.style.transform = "translate3d(" + mx + "px," + my + "px,0) scale(" + s + ")";
                fbPanel.style.transform = "translate3d(" + ((vpW - (fbPanel.offsetWidth || 320)) / 2) + "px," + (topEdge + scaledH + 16) + "px,0)";
              }
            }
            if (fbBackdrop) {
              fbBackdrop.style.opacity = "1";
              fbBackdrop.style.backdropFilter = "blur(" + CARD_PICK_CONFIG.blurAmount + "px)";
              fbBackdrop.style.webkitBackdropFilter = "blur(" + CARD_PICK_CONFIG.blurAmount + "px)";
            }
            btn.style.visibility = "hidden";
            lockPageScroll();
            if (fbPage) fbPage.setAttribute("aria-hidden", "true");
            fbLb.hidden = false;
            fbClose.focus({ preventScroll: true });
          });
        });
        fbClose.addEventListener("click", closeFb);
        if (fbBackdrop) fbBackdrop.addEventListener("click", closeFb);
        document.addEventListener("keydown", function (e) {
          if (fbLb.hidden) return;
          if (e.key === "Escape") closeFb();
          if (e.key === "Tab") { e.preventDefault(); fbClose.focus({ preventScroll: true }); }
        });
      }
      return;
    }

    var gsap = window.gsap;
    var ScrollTrigger = window.ScrollTrigger;
    if (ScrollTrigger) {
      gsap.registerPlugin(ScrollTrigger);
    }

    if (lenis) {
      gsap.ticker.add(function (time) {
        lenis.raf(time * 1000);
      });
      gsap.ticker.lagSmoothing(0);
    }

    /* Hero: background video, art-directed entrance, depth parallax.
       animations.js treats ".hero" as a protected ancestor, so the sequence
       below is the only thing that touches this copy. */
    var heroEl = document.querySelector(".hero");
    var heroReduceMotion = Boolean(
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );

    /* Every section entrance below is gated on this. It is deliberately not
       the same thing as heroReduceMotion: the hero video, the marquees, the
       suite conveyor, the art lightbox and the scroll itself keep working,
       only the arrival sequences are skipped. */
    var entranceMotion = ENTRANCE_MOTION && !heroReduceMotion;

    /* Hero background video: honour reduced motion, and recover from the
       autoplay promise being rejected (iOS low-power mode, some data savers) */
    var heroVideo = document.querySelector(".hero-video");
    if (heroVideo) {
      if (heroReduceMotion) {
        heroVideo.pause();
        heroVideo.removeAttribute("autoplay");
      } else {
        var playAttempt = heroVideo.play();
        if (playAttempt && typeof playAttempt.catch === "function") {
          playAttempt.catch(function () {
            /* leave the scrim gradient showing rather than a frozen first frame */
            heroVideo.style.display = "none";
          });
        }
      }
    }

    /* ---------- hero entrance ----------
       GSAP core has no cubic-bezier ease without CustomEase, so solve the
       requested curve directly: Newton on x(t), then evaluate y(t). */
    function cubicBezierEase(x1, y1, x2, y2) {
      function curve(a, b, t) {
        return (((1 - 3 * b + 3 * a) * t + (3 * b - 6 * a)) * t + 3 * a) * t;
      }
      function slope(a, b, t) {
        return 3 * (1 - 3 * b + 3 * a) * t * t + 2 * (3 * b - 6 * a) * t + 3 * a;
      }
      return function (x) {
        if (x <= 0) return 0;
        if (x >= 1) return 1;
        var t = x;
        for (var i = 0; i < 6; i++) {
          var d = slope(x1, x2, t);
          if (d === 0) break;
          t -= (curve(x1, x2, t) - x) / d;
        }
        return curve(y1, y2, t);
      };
    }

    var LUX_EASE = cubicBezierEase(0.22, 1, 0.36, 1);
    /* LUX_EASE leaves the mark at speed and crawls home, which reads as snap.
       This one accelerates and decelerates gently at both ends instead, for
       movement that should feel unhurried rather than brisk. */
    var SMOOTH_EASE = cubicBezierEase(0.4, 0, 0.2, 1);

    /* ---------- page load: the nav drops in first ----------
       Runs on every page. On the homepage the hero sequence below waits
       NAV_LEAD so the two read as one load, nav settling into hero. */
    var NAV_LEAD = 0.55;
    var navEl = document.querySelector(".header");
    if (navEl) {
      if (!entranceMotion || !gsap) {
        navEl.removeAttribute("data-nav-state");
      } else {
        gsap.set(navEl, { yPercent: -100, opacity: 0 });
        navEl.removeAttribute("data-nav-state");
        gsap.to(navEl, {
          yPercent: 0,
          opacity: 1,
          duration: 0.75,
          ease: LUX_EASE,
          /* sticky positioning and a leftover transform do not mix: clearing
             it lets the header sit flush at top:0 once it has arrived */
          clearProps: "transform"
        });
      }
    }

    if (heroEl) {
      var heroLines = heroEl.querySelectorAll(".hero-line-in");
      var heroButtons = heroEl.querySelectorAll(".hero-btn");
      var heroEyebrow = heroEl.querySelector(".hero-eyebrow");
      var heroLede = heroEl.querySelector(".hero-lede");
      var heroScroll = heroEl.querySelector(".hero-scroll");

      /* Clearing the attribute hands the resting state over to GSAP, which has
         already been given the identical values — so nothing shifts or flashes. */
      function releaseHero() {
        heroEl.removeAttribute("data-hero-state");
      }

      if (!entranceMotion || !gsap) {
        releaseHero();
      } else {
        /* y:0 is deliberate — GSAP reads the CSS translateY(105%) resting state
           back as a px `y`, and without clearing it the mask never returns home */
        gsap.set(heroLines, { y: 0, yPercent: 105, opacity: 0 });
        gsap.set([heroEyebrow, heroLede], { y: 18, opacity: 0 });
        gsap.set(heroButtons, { y: 20, opacity: 0 });
        if (heroScroll) gsap.set(heroScroll, { y: 12, opacity: 0 });
        releaseHero();

        /* waits for the nav to land, so the page loads as one movement */
        var heroIntro = gsap.timeline({ defaults: { ease: LUX_EASE }, delay: NAV_LEAD });

        if (heroEyebrow) heroIntro.to(heroEyebrow, { y: 0, opacity: 1, duration: 0.9 }, 0.25);

        /* each line reveals independently, 0.18s apart */
        Array.prototype.forEach.call(heroLines, function (line, i) {
          heroIntro.to(line, { yPercent: 0, opacity: 1, duration: 1.15 }, 0.45 + i * 0.18);
        });

        if (heroLede) heroIntro.to(heroLede, { y: 0, opacity: 1, duration: 1 }, 1.08);
        if (heroButtons.length) {
          heroIntro.to(heroButtons, { y: 0, opacity: 1, duration: 0.95, stagger: 0.12 }, 1.38);
        }

        if (heroScroll) {
          heroIntro.to(heroScroll, { y: 0, opacity: 1, duration: 0.9 }, 2.05);
        }

        /* belt and braces: if anything stalls the timeline, show the copy */
        window.setTimeout(function () {
          if (heroIntro.progress() < 1) heroIntro.progress(1);
        }, 6000);
      }
    }

    if (!ScrollTrigger) return;

    /* Slow drift on the footage so the hero gains depth as it scrolls away */
    if (heroEl && heroVideo) {
      gsap.to(heroVideo, {
        scale: 1.12,
        y: 40,
        ease: "none",
        scrollTrigger: {
          trigger: ".hero",
          start: "top top",
          end: "bottom top",
          scrub: 1
        }
      });
    }

    /* The scroll cue has done its job the moment the page starts moving.
       Built only once the entrance has finished with the element, otherwise
       the scrub's initial render would fight the intro's fade-in. */
    if (heroEl && heroEl.querySelector(".hero-scroll")) {
      var buildCueScrub = function () {
        gsap.to(".hero-scroll", {
          opacity: 0,
          y: 16,
          ease: "none",
          scrollTrigger: {
            trigger: ".hero",
            start: "top top",
            end: "+=260",
            scrub: 0.5
          }
        });
      };
      if (!entranceMotion) buildCueScrub();
      else gsap.delayedCall(3.1, buildCueScrub);
    }

    /* Subtle hero depth parallax on scroll */
    if (heroEl && document.querySelector(".hero-inner")) {
      gsap.to(".hero-inner", {
        y: -36,
        opacity: 0.88,
        ease: "none",
        scrollTrigger: {
          trigger: ".hero",
          start: "top top",
          end: "bottom top",
          scrub: 0.8
        }
      });
    }

    /* ---------- stat strip entrance ----------
       animations.js treats ".stats" as a protected ancestor, so this is the
       only thing that touches it: the ring expands, its icon settles inside,
       then the two lines of copy rise — each column trailing the last. */
    var statsEl = document.querySelector(".stats");
    if (statsEl) {
      var statCols = statsEl.querySelectorAll(".stat");

      function releaseStats() {
        statsEl.removeAttribute("data-stats-state");
      }

      if (!entranceMotion || !statCols.length) {
        releaseStats();
      } else {
        var statRings = statsEl.querySelectorAll(".ring");
        var statIcons = statsEl.querySelectorAll(".ring img");
        var statLabels = statsEl.querySelectorAll(".label");
        var statSubs = statsEl.querySelectorAll(".sub");

        /* y:0 clears the px offset GSAP reads back from the CSS resting
           transform, the same trap the hero line masks hit */
        gsap.set(statCols, { y: 26, opacity: 0 });
        gsap.set(statRings, { y: 0, scale: 0.78, opacity: 0, transformOrigin: "50% 50%" });
        gsap.set(statIcons, { scale: 0.6, opacity: 0, transformOrigin: "50% 50%" });
        gsap.set([statLabels, statSubs], { y: 14, opacity: 0 });
        releaseStats();

        var statsIntro = gsap.timeline({
          defaults: { ease: LUX_EASE },
          paused: true
        });

        Array.prototype.forEach.call(statCols, function (col, i) {
          var at = i * 0.12;
          statsIntro
            .to(col, { y: 0, opacity: 1, duration: 0.8 }, at)
            .to(statRings[i], { scale: 1, opacity: 1, duration: 0.85 }, at)
            .to(statIcons[i], { scale: 1, opacity: 1, duration: 0.6 }, at + 0.12)
            .to(statLabels[i], { y: 0, opacity: 1, duration: 0.7 }, at + 0.18)
            .to(statSubs[i], { y: 0, opacity: 1, duration: 0.7 }, at + 0.26);
        });

        ScrollTrigger.create({
          trigger: statsEl,
          start: "top 85%",
          once: true,
          onEnter: function () { statsIntro.play(); }
        });
      }
    }

    /* ---------- weddings: three-card directional entrance ----------
       Outer cards sweep in from their own side; the middle one rises and
       settles through a damped overshoot, so it reads as the focal point.
       animations.js treats ".event-cards" as protected, so each card travels
       as one object with its copy riding along. */
    var eventCardsRow = document.querySelector(".event-cards");
    if (eventCardsRow) {
      var eventCards = eventCardsRow.querySelectorAll(".event-card");

      function releaseEventCards() {
        eventCardsRow.removeAttribute("data-cards-state");
      }

      if (!entranceMotion || eventCards.length < 3) {
        releaseEventCards();
      } else {
        var leftCard = eventCards[0];
        var midCard = eventCards[1];
        var rightCard = eventCards[2];

        /* horizontal travel is scaled to the viewport so a narrow screen never
           sends a card far enough out to need clipping */
        function sideTravel() {
          var w = window.innerWidth;
          if (w <= 680) return 40;
          if (w <= 1024) return 80;
          return 120;
        }

        var travel = sideTravel();
        var cardsIntro = null;

        function buildCardsIntro() {
          travel = sideTravel();

          gsap.set([leftCard, rightCard, midCard], { opacity: 0 });
          gsap.set(leftCard, { x: -travel, y: 0 });
          gsap.set(rightCard, { x: travel, y: 0 });
          gsap.set(midCard, { x: 0, y: 150 });
          /* "running" keeps the hover transition suspended; dropping the
             attribute at the end hands the cards back to CSS */
          eventCardsRow.setAttribute("data-cards-state", "running");

          var tl = gsap.timeline({
            paused: true,
            onComplete: function () {
              /* the inline transform GSAP leaves behind would outrank the
                 stylesheet's :hover transform, so clear it on the way out */
              gsap.set([leftCard, midCard, rightCard], { clearProps: "transform" });
              releaseEventCards();
            }
          });

          /* outer pair: one confident decelerating move, no overshoot */
          tl.to(leftCard, { x: 0, opacity: 1, duration: 1, ease: LUX_EASE }, 0)
            .to(rightCard, { x: 0, opacity: 1, duration: 1, ease: LUX_EASE }, 0.15);

          /* middle: rise past the resting line, fall back, correct, settle —
             amplitude 150 -> 12 -> 5 -> 2 -> 0, each pass shorter than the last */
          tl.to(midCard, { y: -12, opacity: 1, duration: 0.8, ease: "power3.out" }, 0.25)
            .to(midCard, { y: 5, duration: 0.3, ease: "sine.inOut" })
            .to(midCard, { y: -2, duration: 0.24, ease: "sine.inOut" })
            .to(midCard, { y: 0, duration: 0.2, ease: "sine.out" });

          return tl;
        }

        cardsIntro = buildCardsIntro();

        /* Replays on every downward approach, never on an upward one:
             onEnter      scrolling down past the start  -> play
             onLeaveBack  scrolled up until the row sits below the viewport
                          again -> rebuild, so the next approach replays
             onEnterBack  coming back up from below the row -> deliberately
                          nothing, the cards are already in place and must
                          not re-run their entrance in the user's face */
        ScrollTrigger.create({
          trigger: eventCardsRow,
          /* fires once the row is ~22% into view, not while it is still far below */
          start: "top 78%",
          onEnter: function () { cardsIntro.play(0); },
          onLeaveBack: function () {
            cardsIntro.kill();
            cardsIntro = buildCardsIntro();
          }
        });

        /* Loading already scrolled past the row (reload mid-page, deep link)
           means onEnter never fires, so show it outright. */
        if (eventCardsRow.getBoundingClientRect().top < window.innerHeight * 0.78) {
          cardsIntro.progress(1);
        }

        /* re-measure travel on a breakpoint change, but never mid-flight */
        var cardsResizeTimer = null;
        window.addEventListener("resize", function () {
          if (cardsResizeTimer) window.clearTimeout(cardsResizeTimer);
          cardsResizeTimer = window.setTimeout(function () {
            if (!cardsIntro || cardsIntro.progress() > 0) return;
            if (sideTravel() === travel) return;
            travel = sideTravel();
            gsap.set(leftCard, { x: -travel });
            gsap.set(rightCard, { x: travel });
          }, 200);
        });
      }
    }


    /* ---------- card grids: directional row entrance ----------
       Same choreography as the weddings trio, repeated for every grid row:
       the left card sweeps in from the left, the right card from the right,
       and any card between them rises through a damped overshoot. These grids
       drop to two and then one column on smaller screens, so the row grouping
       is read back from the live computed grid rather than assumed, and a
       lone card in a one-up row simply rises.
       animations.js treats these grids as protected, so each card travels as
       one object with its copy riding along. */

    /* horizontal travel is scaled to the viewport so a narrow screen never
       sends a card far enough out to need clipping */
    function cardSideTravel() {
      var w = window.innerWidth;
      if (w <= 680) return 40;
      if (w <= 1024) return 80;
      return 120;
    }

    /* rise past the resting line, fall back, correct, settle —
       amplitude 150 -> 12 -> 5 -> 2 -> 0, each pass shorter than the last */
    function cardRippleIn(tl, card, at) {
      tl.to(card, { y: -12, opacity: 1, duration: 0.8, ease: "power3.out" }, at)
        .to(card, { y: 5, duration: 0.3, ease: "sine.inOut" }, at + 0.8)
        .to(card, { y: -2, duration: 0.24, ease: "sine.inOut" }, at + 1.1)
        .to(card, { y: 0, duration: 0.2, ease: "sine.out" }, at + 1.34);
    }

    /* A hidden card already carries its entrance transform, so measuring it
       reports where it starts, not where it will rest. ScrollTrigger and the
       at-load check both need the resting position, or every row whose first
       card rises fires 150px late. */
    function cardRestingTop(card) {
      var prev = card.style.transform;
      card.style.transform = "none";
      var top = card.getBoundingClientRect().top + window.pageYOffset;
      card.style.transform = prev;
      return top;
    }

    function setupCardGridIntro(gridSelector, cardSelector, opts) {
      var grid = document.querySelector(gridSelector);
      if (!grid) return;

      opts = opts || {};
      /* "sides":  outer cards sweep in from their own side, anything between
                    them rises.
         "wave":   every card rises, offset left to right, so the swell
                    travels across the row.
         "halves": the row splits down the middle, the left half arriving from
                    the left and the right half from the right. */
      var mode = (opts.mode === "wave" || opts.mode === "halves") ? opts.mode : "sides";
      var waveStagger = opts.stagger === undefined ? 0.14 : opts.stagger;
      /* singleGroup keeps every card in one run, so the swell carries on
         across a wrapped or masonry layout instead of restarting per row */
      var singleGroup = opts.singleGroup === true;
      /* how long one card takes to travel, and on what curve */
      var moveDuration = opts.duration === undefined ? 1 : opts.duration;
      var moveEase = opts.ease || LUX_EASE;

      var allCards = Array.prototype.slice.call(grid.querySelectorAll(cardSelector));

      /* always: this grid animates even with site-wide entrances switched off */
      var runEntrance = opts.always === true
        ? (!heroReduceMotion && typeof gsap !== "undefined")
        : entranceMotion;

      if (!runEntrance || !allCards.length || typeof gsap === "undefined") {
        grid.removeAttribute("data-cards-state");
        return;
      }

      /* Group the cards into the rows they actually render as, by reading
         which of them line up at the same height. Reading the column count
         off the stylesheet would only work for a grid; this also handles the
         flex rows, and any layout that wraps. */
      function groupRows() {
        if (singleGroup) return [{ top: 0, cards: allCards.slice() }];

        var groups = [];
        var current = null;
        allCards.forEach(function (card) {
          var top = card.offsetTop;
          if (!current || Math.abs(top - current.top) > 8) {
            current = { top: top, cards: [] };
            groups.push(current);
          }
          current.cards.push(card);
        });
        return groups;
      }

      /* a short description of the current row shape, so a resize can tell
         whether the layout actually changed */
      function layoutSignature() {
        return groupRows().map(function (g) { return g.cards.length; }).join(",");
      }

      var rows = [];
      var layoutKey = "";

      function clearRows() {
        rows.forEach(function (row) {
          if (row.trigger) row.trigger.kill();
          if (row.tl) row.tl.kill();
        });
        rows = [];
      }

      /* resting state: GSAP holds the cards rather than the stylesheet, so
         each row can be released on its own as it lands */
      function hideRow(row) {
        var travel = cardSideTravel();
        var cards = row.cards;
        cards.forEach(function (card) { card.classList.add("is-entering"); });
        gsap.set(cards, { opacity: 0 });

        if (mode === "wave" || cards.length === 1) {
          gsap.set(cards, { x: 0, y: 150 });
          return;
        }

        if (mode === "halves") {
          /* a row of one has no halves and a row of two is one card a side,
             so splitting on the midpoint covers every layout this collapses to */
          var half = Math.ceil(cards.length / 2);
          cards.forEach(function (card, i) {
            gsap.set(card, { x: i < half ? -travel : travel, y: 0 });
          });
          return;
        }
        gsap.set(cards[0], { x: -travel, y: 0 });
        gsap.set(cards[cards.length - 1], { x: travel, y: 0 });
        cards.slice(1, -1).forEach(function (card) {
          gsap.set(card, { x: 0, y: 150 });
        });
      }

      function buildRowTimeline(row) {
        hideRow(row);

        var cards = row.cards;
        var tl = gsap.timeline({
          paused: true,
          onComplete: function () {
            /* the inline transform GSAP leaves behind would outrank a
               stylesheet :hover transform, so clear it on the way out */
            gsap.set(cards, { clearProps: "transform" });
            cards.forEach(function (card) { card.classList.remove("is-entering"); });
          }
        });

        if (mode === "wave") {
          /* each card runs the same rise-and-settle, started a beat after the
             one to its left, so the row swells and calms like a passing wave */
          cards.forEach(function (card, i) {
            cardRippleIn(tl, card, i * waveStagger);
          });
          return tl;
        }

        if (cards.length === 1) {
          cardRippleIn(tl, cards[0], 0);
          return tl;
        }

        if (mode === "halves") {
          /* stagger straight across in document order, so a row that reads as
             a sequence arrives in that sequence */
          cards.forEach(function (card, i) {
            tl.to(card, { x: 0, opacity: 1, duration: moveDuration, ease: moveEase }, i * waveStagger);
          });
          return tl;
        }

        /* outer pair: one confident decelerating move, no overshoot */
        var last = cards.length - 1;
        tl.to(cards[0], { x: 0, opacity: 1, duration: moveDuration, ease: moveEase }, 0)
          .to(cards[last], { x: 0, opacity: 1, duration: moveDuration, ease: moveEase }, 0.15);

        /* anything between them is the focal point and rises */
        cards.slice(1, last).forEach(function (card, i) {
          cardRippleIn(tl, card, 0.25 + i * 0.1);
        });

        return tl;
      }

      function buildRows() {
        clearRows();
        layoutKey = layoutSignature();

        groupRows().forEach(function (group) {
          (function (cards) {
            var row = { cards: cards, tl: null, trigger: null };
            row.tl = buildRowTimeline(row);

            /* Replays on every downward approach, never on an upward one:
                 onEnter      scrolling down past the start  -> play
                 onLeaveBack  scrolled up until the row sits below the
                              viewport again -> rebuild, so the next approach
                              replays
                 onEnterBack  coming back up from below the row ->
                              deliberately nothing, the cards are already in
                              place and must not re-run in the user's face */
            /* fires once the row is ~22% into view, not while it is still far
               below; measured off the resting position so the entrance
               transform cannot push the trigger down with it */
            function rowStart() {
              return cardRestingTop(cards[0]) - window.innerHeight * 0.78;
            }

            row.trigger = ScrollTrigger.create({
              trigger: cards[0],
              start: rowStart,
              end: function () { return rowStart() + 1; },
              onEnter: function () { row.tl.play(0); },
              onLeaveBack: function () {
                row.tl.kill();
                row.tl = buildRowTimeline(row);
              }
            });

            /* onEnter only fires on a crossing, so a row already in view when
               the page opens would otherwise never play. Decide from where it
               sits at load:
                 fully above the viewport (reload mid-page, deep link)
                   -> show it outright, no entrance in the user's face
                 already on screen
                   -> play it as part of the page load, just behind the nav
                      drop-in, so navigating to the page shows the animation
                 still below
                   -> leave it to the ScrollTrigger */
            var restTop = cardRestingTop(cards[0]) - window.pageYOffset;
            if (restTop + cards[0].offsetHeight <= 0) {
              row.tl.progress(1);
            } else if (restTop < window.innerHeight * 0.78) {
              gsap.delayedCall(NAV_LEAD, function () { row.tl.play(0); });
            }

            rows.push(row);
          })(group.cards);
        });
      }

      buildRows();
      /* the stylesheet's resting state has done its job; GSAP holds the cards
         from here, so nothing can flash before the first row plays */
      grid.removeAttribute("data-cards-state");

      /* Finish the entrance at once and hand everything back to CSS. A filter
         or any other control that reflows the grid calls this first, so no
         card can be left stranded part-way through its tween. */
      function settleNow() {
        rows.forEach(function (row) {
          row.tl.progress(1);
          gsap.set(row.cards, { clearProps: "transform,opacity" });
          row.cards.forEach(function (card) { card.classList.remove("is-entering"); });
        });
      }

      /* a breakpoint change moves which card is the middle one, so rebuild
         the rows — but never mid-flight */
      var resizeTimer = null;
      window.addEventListener("resize", function () {
        if (resizeTimer) window.clearTimeout(resizeTimer);
        resizeTimer = window.setTimeout(function () {
          if (layoutSignature() === layoutKey) return;
          var midFlight = rows.some(function (row) {
            var p = row.tl.progress();
            return p > 0 && p < 1;
          });
          if (midFlight) return;
          buildRows();
        }, 200);
      });

      return { settle: settleNow };
    }

    setupCardGridIntro(".rooms-grid", ".room-card");   /* stay.html: six suite cards */
    setupCardGridIntro(".chefs-grid", ".chef-card");   /* dining.html: two chef cards */
    /* about.html: the three craftsmanship cards. They are a single column, so
       singleGroup keeps them one run — the swell carries down the stack, card
       after card, instead of each one waiting for its own scroll line. */
    setupCardGridIntro(".craft-cards", ".craft-feature-card", {
      mode: "wave",
      singleGroup: true,
      stagger: 0.14
    });
    setupCardGridIntro(".experiences-grid", ".exp-card", { mode: "wave" });  /* dining.html: three dining experiences */
    setupCardGridIntro(".venues-grid", ".venue", { mode: "wave" });          /* weddings.html: three venues */
    /* index.html: three wedding venues — the one entrance still running. The
       cards rise left to right, each a beat behind the last, and settle with
       a decaying bob, so the row arrives as a swell rather than a block. */
    setupCardGridIntro(".wedding-grid", ".venue-card", {
      mode: "wave",
      stagger: 0.16,
      always: true
    });

    /* weddings.html: the real-events gallery. One continuous swell across the
       whole masonry block rather than per row, because the tall and wide tiles
       straddle rows. Its category filter hides tiles with display:none, so the
       entrance is finished off first — otherwise a tile could be filtered out
       mid-tween and come back still part-way through it. */
    var galleryIntro = setupCardGridIntro(".photo-grid", "figure", {
      mode: "wave",
      singleGroup: true,
      stagger: 0.1
    });
    /* about.html: the chronicles timeline — the first half of each row comes
       from the left and the second half from the right, staggered in document
       order so the four epochs land in chronological sequence. */
    setupCardGridIntro(".chronicles-grid", ".epoch-card", {
      mode: "halves",
      stagger: 0.2,
      duration: 1.6,
      ease: SMOOTH_EASE
    });

    var galleryFilters = document.getElementById("gallery-filters");
    if (galleryIntro && galleryFilters) {
      galleryFilters.addEventListener("click", function () { galleryIntro.settle(); });
    }

    /* ---------- dining gallery: the card at the middle swells ----------
       The strip itself is the CSS marquee in dining.css. This only reads where
       each card has been carried to and scales the one passing the middle,
       handing the emphasis to the next card as the strip moves on. Nothing
       here touches the strip's position, so the two cannot fight. */
    var marqueeViewport = document.querySelector(".dining-marquee-viewport");
    if (marqueeViewport && !heroReduceMotion) {
      var marqueeItems = Array.prototype.slice.call(
        marqueeViewport.querySelectorAll(".dining-marquee-item")
      );

      if (marqueeItems.length) {
        var MARQUEE_PEAK = 0.08;   /* 8% bigger at dead centre */
        var marqueeFrame = null;

        function marqueeTick() {
          var box = marqueeViewport.getBoundingClientRect();
          var middle = box.left + box.width / 2;
          /* one slot = card width + the track's gap, so a card has faded back
             to its own size by the time its neighbour reaches the middle */
          var influence = marqueeItems[0].offsetWidth + 24;

          /* read every position first, then write: interleaving the two would
             force a layout for each of the cards on every frame */
          var scales = marqueeItems.map(function (item) {
            var r = item.getBoundingClientRect();
            var d = Math.abs(r.left + r.width / 2 - middle) / influence;
            if (d >= 1) return 1;
            /* raised cosine: flat at the peak and flat at the edges, so the
               emphasis is handed over without a visible step */
            return 1 + MARQUEE_PEAK * (1 + Math.cos(Math.PI * d)) / 2;
          });

          marqueeItems.forEach(function (item, i) {
            var scale = scales[i];
            if (scale <= 1.0005) {
              item.style.transform = "";
              item.style.zIndex = "";
            } else {
              item.style.transform = "scale(" + scale.toFixed(4) + ")";
              item.style.zIndex = "2";
            }
          });

          marqueeFrame = window.requestAnimationFrame(marqueeTick);
        }

        function startMarqueeFocus() {
          if (marqueeFrame === null) marqueeFrame = window.requestAnimationFrame(marqueeTick);
        }

        function stopMarqueeFocus() {
          if (marqueeFrame !== null) {
            window.cancelAnimationFrame(marqueeFrame);
            marqueeFrame = null;
          }
          marqueeItems.forEach(function (item) {
            item.style.transform = "";
            item.style.zIndex = "";
          });
        }

        /* only measure while the strip is actually on screen */
        if (typeof IntersectionObserver === "function") {
          new IntersectionObserver(function (entries) {
            if (entries[0].isIntersecting) startMarqueeFocus();
            else stopMarqueeFocus();
          }, { rootMargin: "120px 0px" }).observe(marqueeViewport);
        } else {
          startMarqueeFocus();
        }

        /* a backgrounded tab throttles rAF; drop the loop rather than let it
           crawl, and pick it back up on return */
        document.addEventListener("visibilitychange", function () {
          if (document.hidden) stopMarqueeFocus();
          else startMarqueeFocus();
        });
      }
    }

    /* ---------- arts: the picture leads, its copy follows ----------
       Every .arts-split is a two-up row with a picture on one side and its
       copy on the other, and the sides alternate down the page. Rather than
       assume the DOM order, read which child actually sits to the left, so the
       reversed row and the stacked one-column layout both animate correctly.
       The picture moves first and the copy comes a beat behind it. */
    var artsSplits = Array.prototype.slice.call(
      /* stay.html's intro band is the same two-up shape — the photo rail on
         the right, its copy on the left — so it rides this same sequence:
         the pictures come in from the right and the copy follows a beat later. */
      document.querySelectorAll(".arts-split, .intro-band .row")
    );

    artsSplits.forEach(function (split) {
      var kids = Array.prototype.slice.call(split.children).filter(function (el) {
        return el.nodeType === 1;
      });

      if (!entranceMotion || kids.length < 2 || typeof gsap === "undefined") {
        split.removeAttribute("data-split-state");
        return;
      }

      /* the copy block is the one carrying the heading; whatever is left over
         is the picture, whether that is a flip button, a slider or a collage */
      var copyEl = kids.filter(function (el) {
        return el.classList.contains("arts-copy") || el.classList.contains("copy");
      })[0] || kids[1];
      var mediaEl = kids.filter(function (el) { return el !== copyEl; })[0];

      var COPY_LAG = 0.25;
      var intro = null;

      /* side-by-side rows travel horizontally from their own edge; once the
         grid collapses to one column there are no sides left, so both blocks
         rise instead */
      function isStacked() {
        return Math.abs(mediaEl.offsetLeft - copyEl.offsetLeft) < 8;
      }

      function buildSplitIntro() {
        var stacked = isStacked();
        var travel = cardSideTravel();

        if (stacked) {
          gsap.set(kids, { x: 0, y: 80, opacity: 0 });
        } else {
          /* each block comes from the edge it already sits against */
          var mediaFirst = mediaEl.offsetLeft < copyEl.offsetLeft;
          gsap.set(mediaEl, { x: mediaFirst ? -travel : travel, y: 0, opacity: 0 });
          gsap.set(copyEl, { x: mediaFirst ? travel : -travel, y: 0, opacity: 0 });
        }

        var tl = gsap.timeline({
          paused: true,
          onComplete: function () {
            /* leaving an inline transform behind would outrank the stylesheet's
               own hover and scale rules inside these blocks */
            gsap.set(kids, { clearProps: "transform" });
          }
        });

        tl.to(mediaEl, { x: 0, y: 0, opacity: 1, duration: 1, ease: LUX_EASE }, 0)
          .to(copyEl, { x: 0, y: 0, opacity: 1, duration: 1, ease: LUX_EASE }, COPY_LAG);

        return tl;
      }

      intro = buildSplitIntro();
      /* the stylesheet's resting state has done its job; GSAP holds the row
         from here, so nothing can flash before it plays */
      split.removeAttribute("data-split-state");

      /* Replays on every downward approach, never on an upward one — the same
         rule the card grids follow. The row's own box carries no transform
         (only its children do), so it can be measured directly. */
      ScrollTrigger.create({
        trigger: split,
        start: "top 78%",
        onEnter: function () { intro.play(0); },
        onLeaveBack: function () {
          intro.kill();
          intro = buildSplitIntro();
        }
      });

      /* onEnter only fires on a crossing, so a row already in view when the
         page opens has to be dealt with here: show it outright if it is
         already behind us, otherwise play it just behind the nav drop-in so
         navigating to the page shows the movement. */
      var atLoad = split.getBoundingClientRect();
      if (atLoad.bottom <= 0) {
        intro.progress(1);
      } else if (atLoad.top < window.innerHeight * 0.78) {
        gsap.delayedCall(NAV_LEAD, function () { intro.play(0); });
      }

      /* crossing the stacking breakpoint changes which direction the blocks
         travel, so rebuild — but never mid-flight */
      var splitResizeTimer = null;
      var wasStacked = isStacked();
      window.addEventListener("resize", function () {
        if (splitResizeTimer) window.clearTimeout(splitResizeTimer);
        splitResizeTimer = window.setTimeout(function () {
          if (isStacked() === wasStacked) return;
          var p = intro.progress();
          if (p > 0 && p < 1) return;
          wasStacked = isStacked();
          intro.kill();
          intro = buildSplitIntro();
          if (p === 1) intro.progress(1);
        }, 200);
      });
    });

    /* Reusable scroll reveal helper (used for internal suite-panel / responsive suite-fan fallbacks) */
    function revealGroup(targets, trigger, opts) {
      var els = gsap.utils.toArray(targets);
      if (!els.length) return;
      /* with entrances off the elements are already at their resting state,
         and gsap.from() only tweens towards it, so skipping is the whole fix */
      if (!entranceMotion) return;
      opts = opts || {};
      gsap.from(els, {
        y: opts.y !== undefined ? opts.y : 32,
        x: opts.x !== undefined ? opts.x : 0,
        scale: opts.scale !== undefined ? opts.scale : 1,
        opacity: 0,
        duration: opts.duration || 0.85,
        stagger: opts.stagger !== undefined ? opts.stagger : 0.1,
        ease: opts.ease || "power3.out",
        clearProps: opts.clearProps || "transform",
        scrollTrigger: {
          trigger: trigger || els[0],
          start: opts.start || "top 84%",
          once: opts.once !== undefined ? opts.once : true
        }
      });
    }

    /* Our Legacy (#history): copy handled by animations.js; preserve bespoke bottom-right to top-left hovering image */
    var historySection = document.querySelector(".history");
    if (historySection) {
      var legacyMedia = historySection.querySelector(".history-media");
      var legacyImg = historySection.querySelector(".history-media img");

      if (legacyMedia) {
        gsap.fromTo(
          legacyMedia,
          { x: 110, y: 110, scale: 0.94, opacity: 0 },
          {
            x: 0,
            y: 0,
            scale: 1,
            opacity: 1,
            duration: 1.35,
            ease: "power3.out",
            scrollTrigger: {
              trigger: historySection,
              start: "top 82%",
              toggleActions: "play none none reset"
            }
          }
        );

        /* Gentle hovering float toward top-left on pointer hover */
        legacyMedia.addEventListener("mouseenter", function () {
          gsap.to(legacyMedia, { x: -8, y: -8, duration: 0.55, ease: "power2.out", overwrite: "auto" });
        });
        legacyMedia.addEventListener("mouseleave", function () {
          gsap.to(legacyMedia, { x: 0, y: 0, duration: 0.65, ease: "power2.out", overwrite: "auto" });
        });
      }

      if (legacyImg) {
        /* Continuous scroll-linked diagonal drift from bottom-right toward top-left */
        gsap.fromTo(
          legacyImg,
          { xPercent: 4, yPercent: 4, scale: 1.12 },
          {
            xPercent: -4,
            yPercent: -4,
            scale: 1.12,
            ease: "none",
            scrollTrigger: {
              trigger: historySection,
              start: "top bottom",
              end: "bottom top",
              scrub: 1.1
            }
          }
        );
      }
    }

    /* Suites: crisp non-clipped suite-panel + pinned bottom-to-top conveyor through exact Figma fan positions */
    var suitesSection = document.querySelector(".suites");
    var suitesStage = document.querySelector(".suites-stage");
    var suiteFan = document.querySelector(".suite-fan");

    var suiteStaticFields = [nameEl, tagEl, descEl].filter(Boolean);
    if (suiteStaticFields.length) {
      gsap.set(suiteStaticFields, { clearProps: "all", opacity: 1 });
    }

    var rawSlots = gsap.utils.toArray(".suite-fan .suite-slot");
    if (suitesSection && suitesStage && suiteFan && rawSlots.length === 6) {
      /* Exact Figma fan waypoints from bottom entry to top exit */
      var WAYPOINTS = [
        { cx: 734.55, cy: 1749.47, rot: -24, z: 15, opacity: 1 },   /* 0: Parshuram initial */
        { cx: 491.73, cy: 1204.65, rot: -24, z: 30, opacity: 1 },   /* 1: Kurma initial */
        { cx: 359.18, cy: 951.05,  rot: -8,  z: 45, opacity: 1 },   /* 2: Vamana initial */
        { cx: 240.0,  cy: 742.5,   rot: 0,   z: 60, opacity: 1 },   /* 3: Matsya initial (FRONT) */
        { cx: 410.46, cy: 572.03,  rot: 8,   z: 45, opacity: 1 },   /* 4: Varaha initial */
        { cx: 458.73, cy: 271.65,  rot: -24, z: 30, opacity: 1 }    /* 5: Narasimha initial */
      ];
      var ENTRY_WP = { cx: 880, cy: 2060, rot: -28, z: 5, opacity: 0 };
      var EXIT_WP  = { cx: 640, cy: -220, rot: -32, z: 10, opacity: 0 };

      /* Order slots from bottom (0) to top (5) matching initial Figma layout:
         DOM order in index.html: 0=Kurma, 1=Narasimha, 2=Varaha, 3=Vamana, 4=Matsya, 5=Parshuram */
      var orderedSlots = [
        rawSlots[5], /* Parshuram -> 0 */
        rawSlots[0], /* Kurma     -> 1 */
        rawSlots[3], /* Vamana    -> 2 */
        rawSlots[4], /* Matsya    -> 3 (front) */
        rawSlots[2], /* Varaha    -> 4 */
        rawSlots[1]  /* Narasimha -> 5 */
      ];

      function catmull(p0, p1, p2, p3, t) {
        var t2 = t * t;
        var t3 = t2 * t;
        return 0.5 * (
          (2 * p1) +
          (-p0 + p2) * t +
          (2 * p0 - 5 * p1 + 4 * p2 - p3) * t2 +
          (-p0 + 3 * p1 - 3 * p2 + p3) * t3
        );
      }

      function lerp(a, b, t) {
        return a + (b - a) * t;
      }

      function waypointAt(idx) {
        if (idx < 0) return ENTRY_WP;
        if (idx >= WAYPOINTS.length) return EXIT_WP;
        return WAYPOINTS[idx];
      }

      function samplePath(u) {
        /* u in [0, 5] rides WAYPOINTS 0..5; (5, 5.5] exits upward; (5.5, 6) wraps to [-0.5, 0) entering from bottom */
        if (u > 5.5) u -= 6;

        if (u < 0) {
          var tin = (u + 0.5) / 0.5; /* 0..1 */
          var easeIn = 1 - Math.pow(1 - tin, 2);
          return {
            cx: lerp(ENTRY_WP.cx, WAYPOINTS[0].cx, tin),
            cy: lerp(ENTRY_WP.cy, WAYPOINTS[0].cy, tin),
            rot: lerp(ENTRY_WP.rot, WAYPOINTS[0].rot, tin),
            z: Math.round(lerp(ENTRY_WP.z, WAYPOINTS[0].z, tin)),
            opacity: easeIn
          };
        }

        if (u > 5) {
          var tout = (u - 5) / 0.5; /* 0..1 */
          var easeOut = 1 - tout * tout;
          return {
            cx: lerp(WAYPOINTS[5].cx, EXIT_WP.cx, tout),
            cy: lerp(WAYPOINTS[5].cy, EXIT_WP.cy, tout),
            rot: lerp(WAYPOINTS[5].rot, EXIT_WP.rot, tout),
            z: Math.round(lerp(WAYPOINTS[5].z, EXIT_WP.z, tout)),
            opacity: easeOut
          };
        }

        var seg = Math.min(4, Math.floor(u));
        var t = u - seg;
        var w0 = waypointAt(seg - 1);
        var w1 = waypointAt(seg);
        var w2 = waypointAt(seg + 1);
        var w3 = waypointAt(seg + 2);

        return {
          cx: catmull(w0.cx, w1.cx, w2.cx, w3.cx, t),
          cy: catmull(w0.cy, w1.cy, w2.cy, w3.cy, t),
          rot: catmull(w0.rot, w1.rot, w2.rot, w3.rot, t),
          z: Math.round(lerp(w1.z, w2.z, t)),
          opacity: 1
        };
      }

      var mm = gsap.matchMedia();

      mm.add("(min-width: 1121px)", function () {
        var savedSlotStyles = orderedSlots.map(function (slot) {
          var rotEl = slot.querySelector(".rot");
          return {
            slotStyle: slot.getAttribute("style") || "",
            rotStyle: rotEl ? (rotEl.getAttribute("style") || "") : ""
          };
        });

        function fitSuiteFan() {
          var stageW = suitesStage.clientWidth || window.innerWidth;
          if (stageW >= 1440) {
            gsap.set(suiteFan, { clearProps: "scale" });
            return;
          }
          var fanLeft = parseFloat(window.getComputedStyle(suiteFan).left) || 560;
          var availRight = Math.max(460, stageW - fanLeft - 16);
          var s = Math.min(1, Math.max(0.70, availRight / 760));
          gsap.set(suiteFan, { scale: s, transformOrigin: "0 0" });
        }

        fitSuiteFan();
        ScrollTrigger.addEventListener("refreshInit", fitSuiteFan);

        var cardDims = orderedSlots.map(function (slot) {
          var card = slot.querySelector(".suite-card");
          return {
            w: 480,
            h: card ? card.offsetHeight || 381 : 381
          };
        });

        orderedSlots.forEach(function (slot, idx) {
          slot.style.left = "0px";
          slot.style.top = "0px";
          slot.style.width = cardDims[idx].w + "px";
          slot.style.height = cardDims[idx].h + "px";
          slot.classList.add("is-conveyed");
          var rotEl = slot.querySelector(".rot");
          if (rotEl) rotEl.style.transform = "none";
          gsap.set(slot, { transformOrigin: "50% 50%", force3D: true });
        });

        var conveyor = { step: 0 };
        var lastFocusedIndex = 3; /* Matsya starts at waypoint 3 */
        var pendingFocusIdx = -1;
        var focusIdleTimer = null;

        function renderConveyor() {
          var bestIdx = -1;
          var bestDist = Infinity;

          for (var i = 0; i < orderedSlots.length; i++) {
            var u = (i + conveyor.step) % 6;
            var pos = samplePath(u);
            var dim = cardDims[i];

            gsap.set(orderedSlots[i], {
              x: pos.cx - dim.w / 2,
              y: pos.cy - dim.h / 2,
              rotation: pos.rot,
              opacity: pos.opacity,
              zIndex: pos.z
            });

            /* u wraps at 6, so measure the distance around the loop; a plain
               subtraction makes the pick flip back and forth at the seam. */
            var dist = Math.abs(u - 3);
            if (dist > 3) dist = 6 - dist;
            if (dist < bestDist) {
              bestDist = dist;
              bestIdx = i;
            }
          }

          /* The panel used to change the instant another card became the
             nearest, so a scrub flipped the copy several times on the way
             between two waypoints - that is the blinking. Now a card must be
             parked at the front (the step value sitting on a whole number)
             before it may claim the panel, so the copy changes once per card
             and never mid-travel. */
          var settled = Math.abs(conveyor.step - Math.round(conveyor.step)) < 0.16;

          if (settled && bestIdx !== -1 && bestIdx !== lastFocusedIndex && bestDist < 0.3) {
            lastFocusedIndex = bestIdx;
            /* instant, not faded: the conveyor changes suite several times
               across its scrub, and a dip per change reads as blinking */
            activateSuiteCard(orderedSlots[bestIdx].querySelector(".suite-card"), false);
            return;
          }

          /* If the scrub stops between two waypoints the panel would keep the
             previous suite, so once the motion has been still for a moment the
             nearest card takes it after all. */
          pendingFocusIdx = bestIdx;
          window.clearTimeout(focusIdleTimer);
          focusIdleTimer = window.setTimeout(commitIdleFocus, 220);
        }

        function commitIdleFocus() {
          if (pendingFocusIdx === -1 || pendingFocusIdx === lastFocusedIndex) return;
          lastFocusedIndex = pendingFocusIdx;
          activateSuiteCard(orderedSlots[pendingFocusIdx].querySelector(".suite-card"), false);
        }

        renderConveyor();

        var fanReveal = gsap.from(suiteFan, {
          y: 36,
          opacity: 0,
          duration: 0.9,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: { trigger: ".suite-name", start: "top 88%", once: true }
        });

        var suiteTween = gsap.to(conveyor, {
          step: 5,
          ease: "none",
          onUpdate: renderConveyor,
          scrollTrigger: {
            trigger: suitesStage,
            pin: true,
            start: "47% 53%",
            end: "+=2400",
            scrub: 0.35,
            anticipatePin: 1,
            invalidateOnRefresh: true
          }
        });

        suiteScrollToStep = function (card) {
          var slot = card.closest(".suite-slot");
          var idx = orderedSlots.indexOf(slot);
          if (idx === -1 || !suiteTween.scrollTrigger) return false;
          /* target step that places orderedSlots[idx] at waypoint 3 (FRONT) */
          var targetStep = (3 - idx + 6) % 6;
          var st = suiteTween.scrollTrigger;
          var targetScroll = st.start + (st.end - st.start) * (targetStep / 5);
          if (lenis) {
            lenis.scrollTo(targetScroll, { duration: 1.15 });
          } else {
            window.scrollTo({ top: targetScroll, behavior: "smooth" });
          }
          return true;
        };

        return function () {
          ScrollTrigger.removeEventListener("refreshInit", fitSuiteFan);
          gsap.set(suiteFan, { clearProps: "scale" });
          window.clearTimeout(focusIdleTimer);
          suiteScrollToStep = null;
          if (fanReveal) fanReveal.kill();
          if (suiteTween && suiteTween.scrollTrigger) suiteTween.scrollTrigger.kill();
          if (suiteTween) suiteTween.kill();
          orderedSlots.forEach(function (slot, idx) {
            slot.classList.remove("is-conveyed");
            gsap.set(slot, { clearProps: "all" });
            slot.setAttribute("style", savedSlotStyles[idx].slotStyle);
            var rotEl = slot.querySelector(".rot");
            if (rotEl) rotEl.setAttribute("style", savedSlotStyles[idx].rotStyle);
          });
        };
      });

      mm.add("(max-width: 1120px)", function () {
        revealGroup(".suite-slot", ".suite-fan", { y: 36, opacity: 0, stagger: 0.09, duration: 0.85, start: "top 84%" });
      });
    }

    /* Art & Culture: autonomous 1-time dealing -> alternating merge -> pause -> reopen -> unpin + interactive card lightbox */
    var artSection = document.querySelector(".art");
    var artHead = document.querySelector(".art-head");
    var artGallery = document.querySelector(".art-gallery");
    var artBtn = document.querySelector(".art .btn-art");
    var artRawSlots = gsap.utils.toArray(".art-gallery .art-slot");

    if (artSection && artGallery && artRawSlots.length === 9) {
      /* Deal order: Center focal card first, then alternating L/R inner-to-outer */
      var artEntryOrder = [
        artRawSlots[8], /* 0: Middle focal 0deg (art-17) */
        artRawSlots[6], /* 1: Left-1  -8deg  (art-18) */
        artRawSlots[7], /* 2: Right-1 +8deg  (art-12) */
        artRawSlots[5], /* 3: Left-2  -16deg (art-16) */
        artRawSlots[4], /* 4: Right-2 +16deg (art-13) */
        artRawSlots[3], /* 5: Left-3  -24deg (art-11) */
        artRawSlots[2], /* 6: Right-3 +24deg (art-15) */
        artRawSlots[1], /* 7: Left-4  -32deg (art-10) */
        artRawSlots[0]  /* 8: Right-4 +32deg (art-14) */
      ];

      var artMeta = artEntryOrder.map(function (slot, k) {
        var rotEl = slot.querySelector(".rot");
        var rotMatch = rotEl && rotEl.style.transform ? rotEl.style.transform.match(/rotate\(([^)]+)deg\)/) : null;
        var fanRot = rotMatch ? parseFloat(rotMatch[1]) : 0;
        var fanLeft = parseFloat(slot.style.left) || 0;
        var fanTop = (parseFloat(slot.style.top) || 304) - 304;
        var fanW = parseFloat(slot.style.width) || 300;
        var fanH = parseFloat(slot.style.height) || 400;
        return {
          slot: slot,
          rotEl: rotEl,
          card: slot.querySelector(".art-card"),
          fanRot: fanRot,
          fanCx: fanLeft + fanW / 2,
          fanCy: fanTop + fanH / 2,
          zIndex: k === 0 ? 100 : (90 - k * 10)
        };
      });

      var GALLERY_CX = artMeta[0].fanCx; /* 726 */
      var GALLERY_CY = artMeta[0].fanCy; /* 250 */

      /* Alternating L/R outer-to-inner convergence order */
      var altConvergeOrder = [
        artMeta[7], /* Left-4  -32deg */
        artMeta[8], /* Right-4 +32deg */
        artMeta[5], /* Left-3  -24deg */
        artMeta[6], /* Right-3 +24deg */
        artMeta[3], /* Left-2  -16deg */
        artMeta[4], /* Right-2 +16deg */
        artMeta[1], /* Left-1  -8deg  */
        artMeta[2]  /* Right-1 +8deg  */
      ];

      /* Exact reverse reopening order: inner-to-outer one by one */
      var reopenOrder = [
        artMeta[2], /* Right-1 +8deg  */
        artMeta[1], /* Left-1  -8deg  */
        artMeta[4], /* Right-2 +16deg */
        artMeta[3], /* Left-2  -16deg */
        artMeta[6], /* Right-3 +24deg */
        artMeta[5], /* Left-3  -24deg */
        artMeta[8], /* Right-4 +32deg */
        artMeta[7]  /* Left-4  -32deg */
      ];

      var artSequencePlayed = false;
      var artSequencePlaying = false;
      var artCurrentScale = 1;
      var artMm = gsap.matchMedia();

      function applyFinalFanDesktop() {
        artMeta.forEach(function (m) {
          gsap.set(m.slot, { x: 0, y: 0, scale: 1, opacity: 1, zIndex: m.zIndex, transformOrigin: "50% 50%" });
          if (m.rotEl) gsap.set(m.rotEl, { rotation: m.fanRot, transformOrigin: "50% 50%" });
        });
        if (artBtn) gsap.set(artBtn, { y: 0, opacity: 1 });
        artGallery.style.pointerEvents = "auto";
      }

      artMm.add("(min-width: 681px)", function () {
        function scaleArtGallery() {
          var availW = Math.max(300, artSection.clientWidth - 48);
          var headH = artHead ? artHead.offsetHeight : 140;
          var btnH = artBtn ? artBtn.offsetHeight : 48;
          var availH = Math.max(220, artSection.clientHeight - headH - btnH - 104);
          artCurrentScale = Math.min(1, availW / 1440, availH / 500);
          var vMargin = -250 * (1 - artCurrentScale);
          gsap.set(artGallery, {
            scale: artCurrentScale,
            marginTop: vMargin,
            marginBottom: vMargin,
            transformOrigin: "50% 50%"
          });
        }

        scaleArtGallery();
        ScrollTrigger.addEventListener("refreshInit", scaleArtGallery);

        var enterOffsetY = Math.max(660, Math.ceil((window.innerHeight * 0.9) / Math.max(0.45, artCurrentScale)));

        /* 1. Initial empty state: cards wait in the dealer's hand below the
              table. Re-armed every time the section is left upwards, so the
              next approach from above deals a fresh hand. */
        function armDeal() {
          /* entrances off: there is no deal to arm, so hold the finished fan */
          if (!entranceMotion) {
            applyFinalFanDesktop();
            return;
          }
          artGallery.style.pointerEvents = "none";
          artMeta.forEach(function (m) {
            var dealX = (GALLERY_CX - m.fanCx) * 0.26;
            var sideSign = m.fanCx < GALLERY_CX ? -1 : (m.fanCx > GALLERY_CX ? 1 : -1);
            var dealRot = m.fanRot + sideSign * 14;
            gsap.set(m.slot, {
              x: dealX,
              y: enterOffsetY,
              scale: 1.14,
              opacity: 0,
              zIndex: m.zIndex,
              transformOrigin: "50% 50%",
              force3D: true
            });
            if (m.rotEl) {
              gsap.set(m.rotEl, { rotation: dealRot, transformOrigin: "50% 50%" });
            }
          });
          if (artBtn) gsap.set(artBtn, { y: 20, opacity: 0 });
        }

        armDeal();

        /* Autonomous master timeline (NOT scrubbed to scroll) */
        var masterTl = gsap.timeline({
          paused: true,
          onComplete: function () {
            artSequencePlaying = false;
            artGallery.style.pointerEvents = "auto";
            unlockPageScroll();
          }
        });

        /* Phase A: Physical playing-card dealing onto the table */
        var dealTl = gsap.timeline();
        artMeta.forEach(function (m, idx) {
          var t = idx * 0.21;
          var overshootRot = m.fanRot + (idx % 2 === 0 ? 1.6 : -1.6);

          dealTl
            .to(m.slot, { opacity: 1, duration: 0.09, ease: "power1.out" }, t)
            .to(m.slot, { x: 0, y: -10, scale: 0.985, duration: 0.38, ease: "power3.out" }, t)
            .to(m.slot, { y: 0, scale: 1, duration: 0.14, ease: "power2.out" }, t + 0.38);

          if (m.rotEl) {
            dealTl
              .to(m.rotEl, { rotation: overshootRot, duration: 0.36, ease: "power3.out" }, t)
              .to(m.rotEl, { rotation: m.fanRot, duration: 0.16, ease: "power2.out" }, t + 0.36);
          }
        });
        dealTl.to({}, { duration: 0.28 }); /* brief hold on dealt fan */

        /* Phase B: Alternating L/R convergence behind the central card (snappy) */
        var convergeTl = gsap.timeline();
        altConvergeOrder.forEach(function (m, idx) {
          var mergeX = GALLERY_CX - m.fanCx;
          var mergeY = GALLERY_CY - m.fanCy;
          var t = idx * 0.12;

          convergeTl
            .to(m.slot, { x: mergeX, y: mergeY, scale: 0.84, duration: 0.3, ease: "power2.inOut" }, t)
            .to(m.slot, { opacity: 0, duration: 0.09, ease: "power1.in" }, t + 0.21);

          if (m.rotEl) {
            convergeTl.to(m.rotEl, { rotation: 0, duration: 0.3, ease: "power2.inOut" }, t);
          }
        });

        /* Phase C: Short pause on solitary central card */
        var pauseTl = gsap.timeline()
          .to(artMeta[0].slot, { scale: 1.03, duration: 0.18, ease: "power2.out" }, 0)
          .to(artMeta[0].slot, { scale: 1, duration: 0.18, ease: "power2.inOut" }, 0.18);

        /* Phase D: Automatic one-by-one reopening into exact original fan (snappy) */
        var reopenTl = gsap.timeline();
        reopenOrder.forEach(function (m, idx) {
          var t = idx * 0.1;
          reopenTl
            .to(m.slot, { opacity: 1, duration: 0.1, ease: "power1.out" }, t)
            .to(m.slot, { x: 0, y: 0, scale: 1, duration: 0.34, ease: "power3.out" }, t);
          if (m.rotEl) {
            reopenTl.to(m.rotEl, { rotation: m.fanRot, duration: 0.34, ease: "power3.out" }, t);
          }
        });

        if (artBtn) {
          reopenTl.to(artBtn, { y: 0, opacity: 1, duration: 0.32, ease: "power3.out" }, ">-0.2");
        }
        reopenTl.to({}, { duration: 0.28 }); /* brief hold before releasing pin */

        masterTl
          .add(dealTl, 0)
          .add(convergeTl, ">")
          .add(pauseTl, ">")
          .add(reopenTl, ">");

        /* onEnter only: ScrollTrigger fires it when the start line is crossed
           going DOWN. Arriving from below raises onEnterBack, which is left
           unhandled on purpose, so scrolling up into the fan never re-deals. */
        /* entrances off: the fan starts at its finished state and the deal,
           with the scroll lock it needs, never runs */
        if (!entranceMotion) {
          masterTl.progress(1);
          artSequencePlaying = false;
          artGallery.style.pointerEvents = "auto";
        }

        var artEntryTrigger = ScrollTrigger.create({
          trigger: artSection,
          start: "top 108px",
          onEnter: function (self) {
            if (!entranceMotion) return;
            if (artSequencePlaying) return;
            artSequencePlayed = true;

            /* Only skip locking if jumping past #art to a lower section, or initial load restored below #art */
            var jumpingPast = anchorJumpTarget && anchorJumpTarget !== "#art" && anchorJumpTarget !== "#top";
            var loadedPast = pageJustLoaded && (window.scrollY || window.pageYOffset || 0) > self.start + 200;
            if (jumpingPast || loadedPast) {
              masterTl.progress(1);
              artSequencePlaying = false;
              artGallery.style.pointerEvents = "auto";
              return;
            }

            artSequencePlaying = true;
            var pinY = Math.round(self.start + 12);
            lockPageScroll(pinY);
            armDeal();
            masterTl.play(0);
          }
        });

        /* Re-initialising at a breakpoint while the fan is already on screen
           must not blank it: show the dealt hand and wait for the next pass. */
        if (artSequencePlayed && artSection.getBoundingClientRect().top <= 108) {
          masterTl.progress(1);
          artSequencePlaying = false;
          artGallery.style.pointerEvents = "auto";
        }

        /* Re-arm only once the section has dropped fully out of sight below,
           so the hand is never emptied while any of it is still on screen. */
        /* entrances off: the fan is already finished, so re-arming it would
           simply hide the cards for good */
        var artRearmTrigger = entranceMotion && ScrollTrigger.create({
          trigger: artSection,
          start: "top bottom",
          onLeaveBack: function () {
            if (artSequencePlaying) {
              artSequencePlaying = false;
              unlockPageScroll();
            }
            masterTl.pause(0);
            armDeal();
          }
        });

        return function () {
          ScrollTrigger.removeEventListener("refreshInit", scaleArtGallery);
          if (artEntryTrigger) artEntryTrigger.kill();
          if (artRearmTrigger) artRearmTrigger.kill();
          if (masterTl) masterTl.kill();
          if (artSequencePlaying) {
            artSequencePlaying = false;
            unlockPageScroll();
          }
          gsap.set(artGallery, { clearProps: "transform,marginTop,marginBottom" });
          if (artSequencePlayed) {
            applyFinalFanDesktop();
          } else {
            artMeta.forEach(function (m) {
              gsap.set(m.slot, { clearProps: "all" });
              if (m.rotEl) {
                gsap.set(m.rotEl, { clearProps: "transform" });
                m.rotEl.style.transform = m.fanRot ? ("rotate(" + m.fanRot + "deg)") : "";
              }
            });
            if (artBtn) gsap.set(artBtn, { clearProps: "all" });
          }
          artGallery.style.pointerEvents = "auto";
        };
      });

      artMm.add("(max-width: 680px)", function () {
        artCurrentScale = 1;
        var centerSlot = artMeta[0].slot;
        var centerX = centerSlot.offsetLeft;
        var centerY = centerSlot.offsetTop;

        function armDealMobile() {
          if (!entranceMotion) {
            if (mobMasterTl) mobMasterTl.progress(1);
            artGallery.style.pointerEvents = "auto";
            return;
          }
          artGallery.style.pointerEvents = "none";
          artMeta.forEach(function (m, idx) {
            gsap.set(m.slot, {
              x: 0,
              y: 220,
              scale: 1.1,
              rotation: idx % 2 === 0 ? -8 : 8,
              opacity: 0,
              zIndex: m.zIndex,
              transformOrigin: "50% 50%"
            });
          });
          if (artBtn) gsap.set(artBtn, { y: 18, opacity: 0 });
        }

        armDealMobile();

        var mobMasterTl = gsap.timeline({
          paused: true,
          onComplete: function () {
            artSequencePlaying = false;
            artGallery.style.pointerEvents = "auto";
            unlockPageScroll();
          }
        });

        var mDeal = gsap.timeline();
        artMeta.forEach(function (m, idx) {
          var t = idx * 0.16;
          mDeal
            .to(m.slot, { opacity: 1, duration: 0.08 }, t)
            .to(m.slot, { x: 0, y: 0, scale: 1, rotation: 0, duration: 0.4, ease: "power3.out" }, t);
        });
        mDeal.to({}, { duration: 0.25 });

        var mConverge = gsap.timeline();
        altConvergeOrder.forEach(function (m, idx) {
          var dx = centerX - m.slot.offsetLeft;
          var dy = centerY - m.slot.offsetTop;
          var t = idx * 0.11;
          mConverge
            .to(m.slot, { x: dx, y: dy, scale: 0.82, duration: 0.26, ease: "power2.inOut" }, t)
            .to(m.slot, { opacity: 0, duration: 0.08, ease: "power1.in" }, t + 0.18);
        });

        var mPause = gsap.timeline()
          .to(centerSlot, { scale: 1.05, duration: 0.16, ease: "power2.out" }, 0)
          .to(centerSlot, { scale: 1, duration: 0.16, ease: "power2.inOut" }, 0.16);

        var mReopen = gsap.timeline();
        reopenOrder.forEach(function (m, idx) {
          var t = idx * 0.09;
          mReopen
            .to(m.slot, { opacity: 1, duration: 0.09 }, t)
            .to(m.slot, { x: 0, y: 0, scale: 1, duration: 0.3, ease: "power3.out" }, t);
        });
        if (artBtn) mReopen.to(artBtn, { y: 0, opacity: 1, duration: 0.3, ease: "power3.out" }, ">-0.15");
        mReopen.to({}, { duration: 0.25 });

        mobMasterTl
          .add(mDeal, 0)
          .add(mConverge, ">")
          .add(mPause, ">")
          .add(mReopen, ">");

        if (!entranceMotion) {
          mobMasterTl.progress(1);
          artSequencePlaying = false;
          artGallery.style.pointerEvents = "auto";
        }

        var mobEntryTrigger = ScrollTrigger.create({
          trigger: artSection,
          start: "top 88px",
          onEnter: function (self) {
            if (!entranceMotion) return;
            if (artSequencePlaying) return;
            artSequencePlayed = true;
            var jumpingPast = anchorJumpTarget && anchorJumpTarget !== "#art" && anchorJumpTarget !== "#top";
            var loadedPast = pageJustLoaded && (window.scrollY || window.pageYOffset || 0) > self.start + 200;
            if (jumpingPast || loadedPast) {
              mobMasterTl.progress(1);
              artSequencePlaying = false;
              artGallery.style.pointerEvents = "auto";
              return;
            }
            artSequencePlaying = true;
            var pinY = Math.round(self.start + 12);
            lockPageScroll(pinY);
            armDealMobile();
            mobMasterTl.play(0);
          }
        });

        if (artSequencePlayed && artSection.getBoundingClientRect().top <= 88) {
          mobMasterTl.progress(1);
          artSequencePlaying = false;
          artGallery.style.pointerEvents = "auto";
        }

        var mobRearmTrigger = entranceMotion && ScrollTrigger.create({
          trigger: artSection,
          start: "top bottom",
          onLeaveBack: function () {
            if (artSequencePlaying) {
              artSequencePlaying = false;
              unlockPageScroll();
            }
            mobMasterTl.pause(0);
            armDealMobile();
          }
        });

        return function () {
          if (mobEntryTrigger) mobEntryTrigger.kill();
          if (mobRearmTrigger) mobRearmTrigger.kill();
          if (mobMasterTl) mobMasterTl.kill();
          if (artSequencePlaying) {
            artSequencePlaying = false;
            unlockPageScroll();
          }
          artMeta.forEach(function (m) {
            gsap.set(m.slot, { clearProps: "all" });
          });
          if (artBtn) gsap.set(artBtn, { clearProps: "all" });
          artGallery.style.pointerEvents = "auto";
        };
      });

      /* Interactive physical card-picking -> full image reveal -> separate right-side panel + word-by-word text */
      (function initArtCardSelection() {
        var pageEl = document.querySelector(".page");
        var lb = document.getElementById("art-lightbox");
        var lbBackdrop = document.getElementById("art-lb-backdrop");
        var lbStage = document.getElementById("art-lb-stage");
        var lbPanel = document.getElementById("art-lb-panel");
        var lbEyebrow = lbPanel ? lbPanel.querySelector(".art-lb-eyebrow") : null;
        var lbTitle = document.getElementById("art-lb-title");
        var lbDivider = lbPanel ? lbPanel.querySelector(".art-lb-divider") : null;
        var lbDesc = document.getElementById("art-lb-desc");
        var lbExtra = document.getElementById("art-lb-extra");
        var lbClose = document.getElementById("art-lb-close");
        if (!lb || !lbBackdrop || !lbStage || !lbPanel || !lbClose) return;

        var lbOpen = false;
        var lbAnimating = false;
        var activeMeta = null;
        var activeClone = null;
        var activeLayout = null;
        var lastFocusedCard = null;

        /* Exact cubic-bezier(x1, y1, x2, y2) easing solver for GSAP */
        function cubicBezierEase(x1, y1, x2, y2) {
          return function (t) {
            if (t <= 0) return 0;
            if (t >= 1) return 1;
            var u = t;
            for (var i = 0; i < 6; i++) {
              var inv = 1 - u;
              var x = 3 * inv * inv * u * x1 + 3 * inv * u * u * x2 + u * u * u;
              var dx = 3 * inv * inv * x1 + 6 * inv * u * (x2 - x1) + 3 * u * u * (1 - x2);
              if (Math.abs(dx) < 1e-6) break;
              u = Math.max(0, Math.min(1, u - (x - t) / dx));
            }
            var invU = 1 - u;
            return 3 * invU * invU * u * y1 + 3 * invU * u * u * y2 + u * u * u;
          };
        }

        var carryCurve = cubicBezierEase(0.22, 1, 0.36, 1);

        function measureCard(m) {
          var rect = m.card.getBoundingClientRect();
          var isMob = window.matchMedia("(max-width: 680px)").matches;
          var s = isMob ? 1 : artCurrentScale;
          var w = m.card.offsetWidth * s;
          var h = m.card.offsetHeight * s;
          var cx = rect.left + rect.width / 2;
          var cy = rect.top + rect.height / 2;
          return {
            x: cx - w / 2,
            y: cy - h / 2,
            w: w,
            h: h,
            cx: cx,
            cy: cy,
            rot: isMob ? 0 : m.fanRot
          };
        }

        function openPickedCard(m) {
          if (artSequencePlaying || lbOpen || lbAnimating || !m || !m.card) return;
          var img = m.card.querySelector("img");
          if (!img) return;

          lbOpen = true;
          lbAnimating = true;
          activeMeta = m;
          lastFocusedCard = m.card;

          var origin = measureCard(m);
          var vpW = window.innerWidth;
          var vpH = window.innerHeight;
          var isDesktop = vpW > 820;
          var sideSign = origin.cx < vpW * 0.48 ? -1 : (origin.cx > vpW * 0.52 ? 1 : 0);

          /* Preserve the card's EXACT portrait shape & size ratio; enlarge strictly via uniform scale() */
          var maxCardW = isDesktop ? Math.min(vpW * 0.42, 500) : vpW * 0.84;
          var maxCardH = isDesktop ? Math.min(vpH * 0.80, 620) : Math.min(vpH * 0.40, 320);
          var targetScale = Math.min(
            maxCardH / origin.h,
            maxCardW / origin.w,
            CARD_PICK_CONFIG.maxScale
          );
          var scaledW = origin.w * targetScale;
          var scaledH = origin.h * targetScale;

          /* Centered coordinates for unscaled origin.w x origin.h around 50% 50% */
          var centerFullX = (vpW - origin.w) / 2;
          var centerFullY = (vpH - origin.h) / 2;

          /* Create fixed clone matching exact resting position, size & rotation (never changes width/height) */
          var clone = m.card.cloneNode(true);
          clone.classList.add("art-card-clone");
          clone.tabIndex = -1;
          clone.setAttribute("aria-hidden", "true");
          clone.style.width = origin.w + "px";
          clone.style.height = origin.h + "px";
          lbStage.innerHTML = "";
          lbStage.appendChild(clone);
          activeClone = clone;

          /* Populate right-side panel content & keep it completely hidden during card opening */
          var populated = populateArtInfo(img.alt, lbTitle, lbDesc, lbExtra);
          var wordEls = populated.words;
          var extraEls = lbExtra ? gsap.utils.toArray(lbExtra.querySelectorAll(".art-lb-extra-item")) : [];

          m.card.style.visibility = "hidden";
          lockPageScroll();
          if (pageEl) pageEl.setAttribute("aria-hidden", "true");
          lb.hidden = false;

          /* Measure panel height while invisible so side-by-side / stacked coordinates are exact */
          gsap.set(lbPanel, { opacity: 0, visibility: "hidden", x: 0, y: 0 });
          var panelW = lbPanel.offsetWidth || (isDesktop ? Math.min(vpW * 0.38, 440) : Math.min(vpW - 32, 440));
          var panelH = lbPanel.offsetHeight || 280;
          var gap = isDesktop ? 44 : 16;

          var leftX, leftY, panelX, panelY;
          if (isDesktop) {
            var totalW = scaledW + gap + panelW;
            var visualLeftEdge = Math.max(24, (vpW - totalW) / 2);
            leftX = visualLeftEdge + (scaledW - origin.w) / 2;
            leftY = (vpH - origin.h) / 2;
            panelX = visualLeftEdge + scaledW + gap;
            panelY = Math.max(24, (vpH - panelH) / 2);
          } else {
            var visualTopEdge = Math.max(20, (vpH - scaledH - gap - panelH) / 2);
            leftX = (vpW - origin.w) / 2;
            leftY = visualTopEdge + (scaledH - origin.h) / 2;
            centerFullX = leftX;
            centerFullY = leftY;
            panelX = (vpW - panelW) / 2;
            panelY = visualTopEdge + scaledH + gap;
          }

          activeLayout = {
            isDesktop: isDesktop,
            targetScale: targetScale,
            centerFullX: centerFullX,
            centerFullY: centerFullY,
            leftX: leftX,
            leftY: leftY,
            panelX: panelX,
            panelY: panelY,
            wordEls: wordEls,
            extraEls: extraEls
          };

          /* Initial hidden states for backdrop, panel, text, and close button */
          var blurState = { blur: 0 };
          gsap.set(lbBackdrop, { opacity: 0, backdropFilter: "blur(0px)", webkitBackdropFilter: "blur(0px)" });
          gsap.set(lbClose, { opacity: 0, scale: 0.85, visibility: "hidden" });
          gsap.set([lbEyebrow, lbTitle, lbDivider].filter(Boolean), { opacity: 0, y: 18 });
          if (wordEls.length) gsap.set(wordEls, { opacity: 0, y: 14 });
          if (extraEls.length) gsap.set(extraEls, { opacity: 0, y: 12 });

          gsap.set(clone, {
            x: origin.x,
            y: origin.y,
            scale: 1,
            rotation: origin.rot,
            rotationX: 0,
            rotationY: 0,
            boxShadow: "0 10px 24px -10px rgba(0, 0, 0, .28)",
            transformOrigin: "50% 50%",
            force3D: true
          });

          var siblingSlots = artMeta.filter(function (item) { return item !== m; });
          var pickDur = CARD_PICK_CONFIG.pickUpDuration;
          var carryDur = CARD_PICK_CONFIG.carryDuration;
          var blurDur = CARD_PICK_CONFIG.backdropDuration;

          /* ================================================================
             TIMELINE 2 (SEPARATE): RIGHT-SIDE INFO PANEL + WORD-BY-WORD TEXT
             Triggered strictly AFTER openCardTl completes.
             ================================================================ */
          var infoTl = gsap.timeline({
            paused: true,
            onComplete: function () {
              lbAnimating = false;
              lbClose.focus({ preventScroll: true });
            }
          });

          if (isDesktop) {
            infoTl
              .to(clone, {
                x: leftX,
                y: leftY,
                duration: 0.62,
                ease: "power3.out"
              }, 0)
              .fromTo(lbPanel,
                { x: panelX + 72, y: panelY, opacity: 0, visibility: "visible" },
                { x: panelX, y: panelY, opacity: 1, duration: 0.64, ease: "power3.out" },
                0.04
              );
          } else {
            infoTl.fromTo(lbPanel,
              { x: panelX, y: panelY + 32, opacity: 0, visibility: "visible" },
              { x: panelX, y: panelY, opacity: 1, duration: 0.56, ease: "power3.out" },
              0
            );
          }

          /* Refined slow text reveal: Eyebrow & Title -> Word-by-word Description -> Heritage Meta -> Close */
          infoTl
            .to([lbEyebrow, lbTitle, lbDivider].filter(Boolean), {
              opacity: 1,
              y: 0,
              duration: 0.55,
              stagger: 0.1,
              ease: "power3.out"
            }, 0.36);

          if (wordEls.length) {
            infoTl.to(wordEls, {
              opacity: 1,
              y: 0,
              duration: 0.44,
              stagger: 0.042,
              ease: "power2.out"
            }, 0.72);
          }

          var metaStart = wordEls.length ? (0.72 + wordEls.length * 0.042 + 0.12) : 0.9;
          if (extraEls.length) {
            infoTl.to(extraEls, {
              opacity: 1,
              y: 0,
              duration: 0.44,
              stagger: 0.09,
              ease: "power2.out"
            }, metaStart);
          }

          infoTl.to(lbClose, {
            visibility: "visible",
            opacity: 1,
            scale: 1,
            duration: 0.34,
            ease: "power2.out"
          }, 0.48);

          /* ================================================================
             TIMELINE 1: PHYSICAL CARD PICKING + FULL IMAGE EXPANSION (NO TEXT)
             ================================================================ */
          var openCardTl = gsap.timeline({
            onComplete: function () {
              infoTl.play(0);
            }
          });

          /* 1. Pick up vertically from fan with subtle 3D tilt */
          openCardTl.to(clone, {
            y: origin.y - CARD_PICK_CONFIG.liftHeight,
            scale: 1.08,
            rotationX: 5,
            rotationY: sideSign * -5,
            boxShadow: "0 30px 56px -14px rgba(0, 0, 0, .46)",
            duration: pickDur,
            ease: "power2.out"
          }, 0);

          siblingSlots.forEach(function (other) {
            var dirX = other.fanCx < m.fanCx ? -8 : (other.fanCx > m.fanCx ? 8 : 0);
            openCardTl.to(other.slot, {
              opacity: 0.6,
              x: dirX,
              y: 4,
              duration: pickDur,
              ease: "power2.out"
            }, 0);
          });

          /* 2. Carry toward viewport center, straighten, scale uniformly (same portrait ratio) & blur backdrop */
          var carryStart = pickDur;
          openCardTl
            .to(clone, {
              x: centerFullX,
              y: centerFullY,
              scale: targetScale * 1.03,
              rotation: 0,
              rotationX: 0,
              rotationY: 0,
              boxShadow: "0 34px 76px -18px rgba(0, 0, 0, .52)",
              duration: carryDur,
              ease: carryCurve
            }, carryStart)
            .to(lbBackdrop, {
              opacity: 1,
              duration: blurDur,
              ease: "power2.out"
            }, carryStart)
            .to(blurState, {
              blur: CARD_PICK_CONFIG.blurAmount,
              duration: blurDur,
              ease: "power2.out",
              onUpdate: function () {
                var val = "blur(" + blurState.blur.toFixed(2) + "px)";
                lbBackdrop.style.backdropFilter = val;
                lbBackdrop.style.webkitBackdropFilter = val;
              }
            }, carryStart)

          /* 3. Settle smoothly at target uniform scale before infoTl starts */
            .to(clone, {
              scale: targetScale,
              duration: CARD_PICK_CONFIG.settleDuration,
              ease: "power2.out"
            }, carryStart + carryDur);
        }

        function closePickedCard() {
          if (!lbOpen || lbAnimating || !activeMeta || !activeClone || !activeLayout) return;
          lbAnimating = true;

          var m = activeMeta;
          var clone = activeClone;
          var layout = activeLayout;
          var origin = measureCard(m);
          var vpW = window.innerWidth;
          var sideSign = origin.cx < vpW * 0.48 ? -1 : (origin.cx > vpW * 0.52 ? 1 : 0);

          var siblingSlots = artMeta.filter(function (item) { return item !== m; });
          var pickDur = CARD_PICK_CONFIG.pickUpDuration;
          var carryDur = CARD_PICK_CONFIG.carryDuration;
          var blurState = { blur: CARD_PICK_CONFIG.blurAmount };

          /* Reverse Timeline 2: Reverse card back to original fan position */
          var closeCardTl = gsap.timeline({
            paused: true,
            onComplete: function () {
              if (clone.parentNode) clone.parentNode.removeChild(clone);
              activeClone = null;
              activeLayout = null;
              m.card.style.visibility = "";
              lb.hidden = true;
              if (pageEl) pageEl.removeAttribute("aria-hidden");
              unlockPageScroll();
              lbOpen = false;
              lbAnimating = false;
              activeMeta = null;
              if (lastFocusedCard) lastFocusedCard.focus({ preventScroll: true });
            }
          });

          closeCardTl
            .to(clone, {
              x: origin.x,
              y: origin.y - CARD_PICK_CONFIG.liftHeight,
              scale: 1.08,
              rotation: origin.rot,
              rotationX: 5,
              rotationY: sideSign * -5,
              boxShadow: "0 28px 54px -14px rgba(0, 0, 0, .44)",
              duration: carryDur * 0.9,
              ease: carryCurve
            }, 0)
            .to(lbBackdrop, {
              opacity: 0,
              duration: CARD_PICK_CONFIG.backdropDuration * 0.9,
              ease: "power2.inOut"
            }, 0.06)
            .to(blurState, {
              blur: 0,
              duration: CARD_PICK_CONFIG.backdropDuration * 0.9,
              ease: "power2.inOut",
              onUpdate: function () {
                var val = "blur(" + blurState.blur.toFixed(2) + "px)";
                lbBackdrop.style.backdropFilter = val;
                lbBackdrop.style.webkitBackdropFilter = val;
              }
            }, 0.06);

          var returnStart = carryDur * 0.9;
          siblingSlots.forEach(function (other) {
            closeCardTl.to(other.slot, {
              opacity: 1,
              x: 0,
              y: 0,
              duration: pickDur,
              ease: "power2.out"
            }, returnStart - 0.1);
          });

          closeCardTl.to(clone, {
            y: origin.y,
            scale: 1,
            rotationX: 0,
            rotationY: 0,
            boxShadow: "0 10px 24px -10px rgba(0, 0, 0, .2)",
            duration: pickDur,
            ease: "power2.out"
          }, returnStart);

          /* Reverse Timeline 1: Animate info text out -> slide panel right -> hide -> then closeCardTl */
          var closeInfoTl = gsap.timeline({
            onComplete: function () {
              gsap.set(lbPanel, { visibility: "hidden" });
              gsap.set(lbClose, { visibility: "hidden" });
              closeCardTl.play(0);
            }
          });

          var hideTextEls = [lbClose].concat(layout.extraEls, layout.wordEls, [lbDivider, lbTitle, lbEyebrow]).filter(Boolean);
          closeInfoTl
            .to(hideTextEls, {
              opacity: 0,
              y: -6,
              duration: 0.2,
              ease: "power2.in"
            }, 0)
            .to(lbPanel, {
              x: layout.isDesktop ? (layout.panelX + 72) : layout.panelX,
              y: layout.isDesktop ? layout.panelY : (layout.panelY + 28),
              opacity: 0,
              duration: 0.34,
              ease: "power2.in"
            }, 0.08);

          if (layout.isDesktop) {
            closeInfoTl.to(clone, {
              x: layout.centerFullX,
              y: layout.centerFullY,
              duration: 0.34,
              ease: "power2.inOut"
            }, 0.08);
          }
        }

        artMeta.forEach(function (m) {
          if (!m.card) return;
          m.card.addEventListener("click", function () {
            openPickedCard(m);
          });
        });

        lbClose.addEventListener("click", closePickedCard);
        lbBackdrop.addEventListener("click", closePickedCard);
        document.addEventListener("keydown", function (e) {
          if (!lbOpen) return;
          if (e.key === "Escape") {
            closePickedCard();
          } else if (e.key === "Tab") {
            e.preventDefault();
            lbClose.focus({ preventScroll: true });
          }
        });
      })();
    }

    window.addEventListener("load", function () {
      ScrollTrigger.refresh();
    });
  }

  initImmersiveMotion();

  /* ============================================================
     Seasonal Christmas Snowfall Overlay
     Fixed transparent Canvas above header, hero video, and
     scrolling sections (z-index: 95, below modals & loader),
     using 3 depth-of-field pre-rendered soft snowflake sprites,
     gentle wind drift, adaptive particle density, tab-visibility
     pause, prefers-reduced-motion support, and clean teardown.
     ============================================================ */
  function initChristmasSnowfall() {
    if (typeof document === "undefined" || !document.body) return;
    if (document.getElementById("christmas-snow")) return;

    var reduceQuery = window.matchMedia
      ? window.matchMedia("(prefers-reduced-motion: reduce)")
      : null;

    var canvas = null;
    var ctx = null;
    var sprites = [];
    var flakes = [];
    var rafId = null;
    var resizeTimer = null;
    var lastTime = 0;
    var width = 0;
    var height = 0;
    var dpr = 1;
    var running = false;

    function rand(min, max) {
      return min + Math.random() * (max - min);
    }

    function buildSprites() {
      /* Pre-bake 3 optical depth planes x 2 variations = 6 soft offscreen sprites
         so frame draws use drawImage() without per-frame gradient or blur cost. */
      sprites = [];
      var specs = [
        /* Far crisp particles */
        { size: 12, coreStop: 0.25, midAlpha: 0.55 },
        { size: 14, coreStop: 0.20, midAlpha: 0.45 },
        /* Mid-ground gentle snowflakes */
        { size: 22, coreStop: 0.22, midAlpha: 0.42 },
        { size: 26, coreStop: 0.18, midAlpha: 0.35 },
        /* Foreground softly blurred bokeh flakes */
        { size: 42, coreStop: 0.08, midAlpha: 0.22 },
        { size: 48, coreStop: 0.05, midAlpha: 0.16 }
      ];

      for (var i = 0; i < specs.length; i++) {
        var sp = specs[i];
        var s = sp.size;
        var off = document.createElement("canvas");
        off.width = s;
        off.height = s;
        var octx = off.getContext("2d");
        var half = s * 0.5;
        var grad = octx.createRadialGradient(half, half, 0, half, half, half);
        grad.addColorStop(0, "rgba(255, 255, 255, 1)");
        grad.addColorStop(sp.coreStop, "rgba(255, 255, 255, " + sp.midAlpha + ")");
        grad.addColorStop(0.68, "rgba(246, 250, 255, " + (sp.midAlpha * 0.28).toFixed(3) + ")");
        grad.addColorStop(1, "rgba(255, 255, 255, 0)");
        octx.fillStyle = grad;
        octx.fillRect(0, 0, s, s);
        sprites.push(off);
      }
    }

    function targetCount() {
      var area = width * height;
      var count;
      if (width <= 640) {
        count = Math.round(area / 9500);
        count = Math.max(24, Math.min(38, count));
      } else if (width <= 1024) {
        count = Math.round(area / 14500);
        count = Math.max(36, Math.min(56, count));
      } else {
        count = Math.round(area / 20500);
        count = Math.max(58, Math.min(92, count));
      }
      if (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4) {
        count = Math.round(count * 0.78);
      }
      return count;
    }

    function createFlake(startY, fixedDepth) {
      var depth = typeof fixedDepth === "number"
        ? fixedDepth
        : (Math.random() < 0.48 ? 0 : Math.random() < 0.72 ? 1 : 2);
      var spriteIdx, radius, vy, baseAlpha, swayAmp, swayFreq;

      if (depth === 0) {
        /* Far small snow dust */
        spriteIdx = Math.random() < 0.5 ? 0 : 1;
        radius = rand(2.2, 4.2);
        vy = rand(18, 30);
        baseAlpha = rand(0.32, 0.58);
        swayAmp = rand(5, 11);
        swayFreq = rand(0.35, 0.65);
      } else if (depth === 1) {
        /* Mid delicate flakes */
        spriteIdx = Math.random() < 0.5 ? 2 : 3;
        radius = rand(4.5, 7.8);
        vy = rand(28, 48);
        baseAlpha = rand(0.45, 0.78);
        swayAmp = rand(12, 24);
        swayFreq = rand(0.55, 0.95);
      } else {
        /* Foreground softly blurred bokeh flakes (kept subtle for heading legibility) */
        spriteIdx = Math.random() < 0.5 ? 4 : 5;
        radius = rand(9.5, 15.5);
        vy = rand(44, 68);
        baseAlpha = rand(0.20, 0.36);
        swayAmp = rand(18, 34);
        swayFreq = rand(0.45, 0.80);
      }

      return {
        x: rand(-24, width + 24),
        y: typeof startY === "number" ? startY : rand(-36, -6),
        r: radius,
        d: depth,
        vy: vy,
        vxDrift: rand(-4, 4),
        alpha: baseAlpha,
        twinklePhase: rand(0, Math.PI * 2),
        twinkleSpeed: rand(0.6, 1.4),
        swayAmp: swayAmp,
        swayFreq: swayFreq,
        swayPhase: rand(0, Math.PI * 2),
        sprite: sprites[spriteIdx]
      };
    }

    function syncDimensions() {
      width = window.innerWidth || document.documentElement.clientWidth || 1280;
      height = window.innerHeight || document.documentElement.clientHeight || 720;
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      if (!canvas) return;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = width + "px";
      canvas.style.height = height + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      var want = targetCount();
      while (flakes.length < want) {
        flakes.push(createFlake(rand(0, height)));
      }
      if (flakes.length > want) {
        flakes.length = want;
      }
      /* Ensure depth order: far -> mid -> foreground bokeh */
      flakes.sort(function (a, b) { return a.d - b.d; });
    }

    function tick(now) {
      if (!running || !ctx) return;
      if (!lastTime) lastTime = now;
      var dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      var sec = now * 0.001;

      /* Peaceful undulating seasonal cross-breeze */
      var breeze = Math.sin(sec * 0.21) * 9 + Math.sin(sec * 0.53) * 4;

      ctx.clearRect(0, 0, width, height);

      for (var i = 0; i < flakes.length; i++) {
        var f = flakes[i];
        var windFactor = f.d === 0 ? 0.55 : f.d === 1 ? 0.85 : 1.15;
        f.y += f.vy * dt;
        f.x += (breeze * windFactor + f.vxDrift + Math.cos(sec * f.swayFreq + f.swayPhase) * f.swayAmp * 0.35) * dt;

        /* Seamless wrap vertically & horizontally */
        if (f.y - f.r > height) {
          var fresh = createFlake(-f.r - rand(2, 26), f.d);
          flakes[i] = fresh;
          f = fresh;
        }
        if (f.x < -f.r - 28) f.x = width + f.r + 20;
        else if (f.x > width + f.r + 28) f.x = -f.r - 20;

        var pulse = 0.86 + 0.14 * Math.sin(sec * f.twinkleSpeed + f.twinklePhase);
        ctx.globalAlpha = f.alpha * pulse;
        var drawSize = f.r * 2;
        ctx.drawImage(f.sprite, f.x - f.r, f.y - f.r, drawSize, drawSize);
      }

      ctx.globalAlpha = 1;
      rafId = window.requestAnimationFrame(tick);
    }

    function startLoop() {
      if (running || document.hidden) return;
      if (reduceQuery && reduceQuery.matches) return;
      ensureCanvas();
      running = true;
      lastTime = 0;
      rafId = window.requestAnimationFrame(tick);
    }

    function stopLoop() {
      running = false;
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
      if (ctx) ctx.clearRect(0, 0, width, height);
    }

    function ensureCanvas() {
      if (canvas) return;
      canvas = document.createElement("canvas");
      canvas.id = "christmas-snow";
      canvas.setAttribute("aria-hidden", "true");
      ctx = canvas.getContext("2d", { alpha: true });
      if (!ctx) return;
      buildSprites();
      document.body.appendChild(canvas);
      syncDimensions();
    }

    function onResize() {
      if (resizeTimer) window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(function () {
        resizeTimer = null;
        if (canvas) syncDimensions();
      }, 150);
    }

    function onVisibilityChange() {
      if (document.hidden) stopLoop();
      else startLoop();
    }

    function onReducedMotionChange(e) {
      if (e.matches) {
        stopLoop();
        if (canvas && canvas.parentNode) {
          canvas.parentNode.removeChild(canvas);
          canvas = null;
          ctx = null;
        }
      } else {
        startLoop();
      }
    }

    function destroySnowfall() {
      stopLoop();
      if (resizeTimer) {
        window.clearTimeout(resizeTimer);
        resizeTimer = null;
      }
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      window.removeEventListener("pagehide", destroySnowfall);
      if (reduceQuery && reduceQuery.removeEventListener) {
        reduceQuery.removeEventListener("change", onReducedMotionChange);
      }
      if (canvas && canvas.parentNode) {
        canvas.parentNode.removeChild(canvas);
      }
      canvas = ctx = null;
      sprites.length = 0;
      flakes.length = 0;
    }

    window.addEventListener("resize", onResize, { passive: true });
    document.addEventListener("visibilitychange", onVisibilityChange);
    window.addEventListener("pagehide", destroySnowfall);
    if (reduceQuery && reduceQuery.addEventListener) {
      reduceQuery.addEventListener("change", onReducedMotionChange);
    } else if (reduceQuery && reduceQuery.addListener) {
      reduceQuery.addListener(onReducedMotionChange);
    }

    if (!reduceQuery || !reduceQuery.matches) {
      startLoop();
    }
  }

  initChristmasSnowfall();

})();
