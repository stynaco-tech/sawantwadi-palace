/* ============================================================
   Sawantwadi Palace — Shared Booking Store & Helpers
   Manages suite catalog, dining ambiences, wedding packages,
   localStorage persistence, and digital pass / voucher utilities.
   ============================================================ */
(function (window) {
  "use strict";

  var STORAGE_KEY = "swp_bookings_v1";

  var SUITES = [
    {
      id: "matsya",
      name: "Matsya Suite",
      detailTitle: "Matsya Grand Heritage Suite",
      tagline: "Fluidity. New Beginnings.",
      rate: 14500,
      area: "650 sq.ft.",
      bed: "King Bed",
      guests: 2,
      view: "Courtyard & Palace Garden Facing",
      badge: "Courtyard Facing",
      roomNo: "Room 101",
      wing: "First Floor • Darbar Quadrangle",
      img: "assets/book/c956f908433597a2.png",
      detailUrl: "suite-matsya.html"
    },
    {
      id: "kurma",
      name: "Kurma Suite",
      detailTitle: "Kurma Heritage Suite",
      tagline: "Stability. Inner Strength.",
      rate: 14500,
      area: "650 sq.ft.",
      bed: "King Bed",
      guests: 2,
      view: "Garden View",
      badge: "Garden View",
      roomNo: "Room 102",
      wing: "First Floor • Royal Garden Wing",
      img: "assets/book/ef5b64f6c37e48aa.png",
      detailUrl: "suite-kurma.html"
    },
    {
      id: "varaha",
      name: "Varaha Suite",
      detailTitle: "Varaha Grand Heritage Suite",
      tagline: "Earth. Renewal. Courage.",
      rate: 14500,
      area: "650 sq.ft.",
      bed: "King Bed",
      guests: 2,
      view: "Moti Talav Lakeview",
      badge: "Moti Talav View",
      roomNo: "Room 204",
      wing: "Second Floor • Darbar Quadrangle",
      img: "assets/book/c062e361fbba28d5.png",
      detailUrl: "suite-varaha.html"
    },
    {
      id: "narasimha",
      name: "Narasimha Suite",
      detailTitle: "Narasimha Heritage Suite",
      tagline: "Protection. Divine Power.",
      rate: 14500,
      area: "650 sq.ft.",
      bed: "King Bed",
      guests: 2,
      view: "Courtyard & Verandah",
      badge: "Heritage Wing",
      roomNo: "Room 201",
      wing: "Second Floor • Heritage Wing",
      img: "assets/book/c575ef662398deb3.png",
      detailUrl: "suite-narasimha.html"
    },
    {
      id: "vamana",
      name: "Vamana Suite",
      detailTitle: "Vamana Heritage Suite",
      tagline: "Humility. A Higher Perspective.",
      rate: 14500,
      area: "650 sq.ft.",
      bed: "King Bed",
      guests: 2,
      view: "Private Garden Balcony",
      badge: "Garden Balcony",
      roomNo: "Room 202",
      wing: "Second Floor • East Verandah",
      img: "assets/book/b2e0b420eb69f183.png",
      detailUrl: "suite-vamana.html"
    },
    {
      id: "parshuram",
      name: "Parshuram Suite",
      detailTitle: "Parshuram Heritage Suite",
      tagline: "Discipline. Righteousness.",
      rate: 14500,
      area: "650 sq.ft.",
      bed: "King Bed",
      guests: 2,
      view: "Pool & Grove Overlook",
      badge: "Pool Overlook",
      roomNo: "Room 203",
      wing: "Second Floor • West Verandah",
      img: "assets/book/a57186d6e5589877.png",
      detailUrl: "suite-parshuram.html"
    }
  ];

  var DINING_AMBIENCES = [
    {
      id: "courtyard",
      name: "Central Courtyard",
      badge: "Signature",
      tags: ["Open-Air • Live Acoustic Sitar", "Evening Starlight"],
      desc: "Dine under the starlit sky in the palace quadrangle with soft ambient chandeliers, scented jasmine garlands, and Maratha stone arches.",
      img: "assets/book/3e9c8c026ee9dbc1.png",
      tableCode: "Table #07 (Quadrangle)"
    },
    {
      id: "verandah",
      name: "Lakeview Verandah",
      badge: "",
      tags: ["Sunset Breeze • Casual Luxury", "Moti Talav Waterfront"],
      desc: "Enjoy gentle Konkan lake breezes with bespoke evening cocktails, artisanal kokum fusions, and heritage coastal starters.",
      img: "assets/book/14a751731d86bb96.png",
      tableCode: "Table #12 (Lakefront Verandah)"
    },
    {
      id: "darbar",
      name: "Private Royal Dining Hall",
      badge: "",
      tags: ["Indoor AC • Heritage Museum Vibe", "Chandelier Hall"],
      desc: "An exclusive indoor regal hall with 270-year-old chandeliers and royal portraits for intimate dining.",
      img: "assets/book/a86e71ea30d1d53f.png",
      tableCode: "Royal Table #02 (Darbar Hall)"
    }
  ];

  var EVENT_VENUES = [
    {
      id: "courtyard",
      name: "Central Courtyard",
      thumbLabel: "Open-Air Quadrangle",
      capacity: "60–80 Seated • Up to 150 Floating",
      desc: "18th-century Maratha stone colonnades framing a sanctified basalt stone courtyard, tailored for traditional rituals.",
      tags: ["Heritage Ambience", "Acoustic Quadrangle", "Torchlit Colonnades"],
      baseRate: 1850000,
      holdAmount: 15000,
      img: "assets/book/f45d9a39b1ab0483.png"
    },
    {
      id: "lawns",
      name: "Palace Lawns & Lakefront",
      thumbLabel: "Lakefront Gardens",
      capacity: "120–150 Seated • 250 Floating",
      desc: "Lush emerald lawns sweeping toward the tranquil shores of Moti Talav lake. Perfect for grand reception galas.",
      tags: ["Lakeside Vistas", "Pyrotechnic Friendly", "Grand Pavilion Setup"],
      baseRate: 2200000,
      holdAmount: 15000,
      img: "assets/book/5ca9d48f6f8c8e94.png"
    },
    {
      id: "darbar",
      name: "Historic Darbar Hall",
      thumbLabel: "Imperial Indoor Hall",
      capacity: "40–60 Seated • 100 Banquet",
      desc: "Air-conditioned imperial throne room embellished with authentic 19th-century Ganjifa guild murals and Belgian chandeliers.",
      tags: ["Full Climate Control", "Ganjifa Art Walls", "Royal Stage Setup"],
      baseRate: 1550000,
      holdAmount: 15000,
      img: "assets/book/45b54822f81031f8.png"
    }
  ];

  var SEED_BOOKINGS = [
    {
      ref: "SWP-STE-8492",
      type: "stay",
      status: "upcoming",
      statusLabel: "Upcoming Stay • 4 days to go",
      title: "Varaha Suite",
      detailTitle: "Varaha Grand Heritage Suite",
      subtitle: "Original 1738 stone-quarried royal chamber restored with lacquered Ganjifa artwork.",
      specs: "750 sq.ft. • Moti Talav Lakeview",
      area: "750 sq.ft.",
      view: "Moti Talav View",
      roomNo: "Room 204",
      wing: "SECOND FLOOR • DARBAR QUADRANGLE • MOTI TALAV LAKEVIEW ELEVATION",
      img: "assets/book/e7449292402c32a9.png",
      heroImg: "assets/book/c062e361fbba28d5.png",
      checkIn: "2026-11-21",
      checkOut: "2026-11-24",
      checkInLabel: "Fri, 21 Nov 2026",
      checkOutLabel: "Mon, 24 Nov 2026",
      nights: 3,
      adults: 2,
      children: 0,
      guestsSummary: "3 Nights • 2 Guests",
      guestName: "Chawan Gurunath",
      phone: "+91 98765 43210",
      email: "contact@chawan.com",
      baseAmount: 66000,
      taxAmount: 11880,
      totalAmount: 77880,
      paidAmount: 38940,
      balanceDue: 38940,
      paymentMethod: "GooglePay UPI (chawan@okaxis)",
      txnId: "#TXN-9840219482",
      passId: "#VP-9824",
      createdAt: "04 OCT 2026",
      preferences: {
        bed: "King-size royal 4-poster bed with organic high-thread cotton linen.",
        arrival: "Arrival at 04:00 PM confirmed. Welcome Kokum Sherbet on standby.",
        occasion: "5th Wedding Anniversary: Fresh Mogra garland & chef's artisanal cake."
      }
    },
    {
      ref: "SWP-DIN-3317",
      type: "dining",
      status: "upcoming",
      statusLabel: "Upcoming • 5 days to go",
      title: "Royal Dining Experience",
      detailTitle: "Central Courtyard — Candlelight Dinner",
      subtitle: "A curated culinary journey featuring traditional Konkani flavours with a modern twist.",
      specs: "Poolside Dining • 5-Course Chef's Tasting Menu",
      area: "Quadrangle",
      view: "Candlelight Dinner",
      roomNo: "Table #07",
      wing: "CENTRAL COURTYARD • LIVE SITAR AMBIENCE",
      img: "assets/book/7c5882105c03794a.png",
      heroImg: "assets/book/3e9c8c026ee9dbc1.png",
      checkIn: "2026-11-22",
      checkOut: "2026-11-22",
      checkInLabel: "Sat, 22 Nov 2026",
      checkOutLabel: "07:30 PM IST",
      nights: 1,
      adults: 2,
      children: 0,
      guestsSummary: "Dinner Reservation • 2 Guests",
      guestName: "Chawan Gurunath",
      phone: "+91 98765 43210",
      email: "contact@chawan.com",
      baseAmount: 0,
      taxAmount: 0,
      totalAmount: 0,
      paidAmount: 0,
      balanceDue: 0,
      paymentMethod: "Complimentary Table Hold (Pay at Palace)",
      txnId: "FREE-HOLD-3317",
      passId: "#TBL-3317",
      createdAt: "10 NOV 2026",
      preferences: {
        bed: "Candlelight Courtyard Table #07",
        arrival: "Evening seating at 07:30 PM with 15-min grace window.",
        occasion: "Romantic Date / Anniversary • Malvani Seafood & Konkani Tasting"
      }
    },
    {
      ref: "SWP-STE-7021",
      type: "stay",
      status: "completed",
      statusLabel: "Completed Stay",
      title: "Kurma Suite",
      detailTitle: "Kurma Heritage Suite",
      subtitle: "Elegant room with antique decor and private balcony overlooking the palace gardens.",
      specs: "450 sq.ft. • Garden View",
      area: "450 sq.ft.",
      view: "Garden View",
      roomNo: "Room 102",
      wing: "FIRST FLOOR • ROYAL GARDEN WING",
      img: "assets/book/2f9363b56629dd21.png",
      heroImg: "assets/book/ef5b64f6c37e48aa.png",
      checkIn: "2025-09-12",
      checkOut: "2025-09-14",
      checkInLabel: "Thu, 12 Sep 2025",
      checkOutLabel: "Sun, 14 Sep 2025",
      nights: 2,
      adults: 2,
      children: 0,
      guestsSummary: "2 Nights • 2 Guests",
      guestName: "Chawan Gurunath",
      phone: "+91 98765 43210",
      email: "contact@chawan.com",
      baseAmount: 29000,
      taxAmount: 5220,
      totalAmount: 34220,
      paidAmount: 34220,
      balanceDue: 0,
      paymentMethod: "Visa Credit Card (4532)",
      txnId: "#TXN-70214590",
      passId: "#VP-7021",
      createdAt: "01 SEP 2025",
      preferences: {
        bed: "Queen Heritage Bed",
        arrival: "Checked out 14 Sep 2025",
        occasion: "Leisure Cultural Retreat"
      }
    },
    {
      ref: "SWP-WED-2026-1048",
      type: "event",
      status: "upcoming",
      statusLabel: "Dates Held & Confirmed",
      title: "Royal Destination Wedding",
      detailTitle: "Full Palace Buyout — 6 Suites & Lawns",
      subtitle: "Multi-day royal celebration with Central Courtyard, Moti Talav Lawn, and all six heritage suites.",
      specs: "150 Honoured Guests • Full Palace Buyout (6 Suites)",
      area: "Entire Estate",
      view: "Quadrangle & Moti Talav Lawn",
      roomNo: "All 6 Suites",
      wing: "FULL PALACE BUYOUT • ROYAL DOSSIER",
      img: "assets/book/f45d9a39b1ab0483.png",
      heroImg: "assets/book/f45d9a39b1ab0483.png",
      checkIn: "2026-12-18",
      checkOut: "2026-12-20",
      checkInLabel: "Fri, 18 Dec 2026",
      checkOutLabel: "Sun, 20 Dec 2026",
      nights: 2,
      adults: 150,
      children: 0,
      guestsSummary: "2 Nights / 3 Days • 150 Royal Guests",
      guestName: "Rahul Shrimant Deshmukh",
      phone: "+91 98765 43210",
      email: "rahul.deshmukh@heritage-advisory.com",
      baseAmount: 2490000,
      taxAmount: 448200,
      totalAmount: 2938200,
      paidAmount: 15000,
      balanceDue: 2923200,
      paymentMethod: "Priority Hold Token (Card • 8829)",
      txnId: "#TXN-WED-1048",
      passId: "#WED-1048",
      createdAt: "15 NOV 2026",
      preferences: {
        bed: "All 6 Dashavatara Heritage Suites",
        arrival: "Mopa Airport Fleet & Traditional Dhol-Tasha Welcome",
        occasion: "Rahul Shrimant Deshmukh & Princess Ananya • Pure Veg / Jain Kitchen"
      }
    }
  ];

  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function loadStore() {
    try {
      var raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        var parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (e) {}
    var initial = clone(SEED_BOOKINGS);
    saveStore(initial);
    return initial;
  }

  function saveStore(list) {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
    } catch (e) {}
  }

  function cleanRef(ref) {
    return String(ref || "").trim().replace(/^#/, "").toUpperCase();
  }

  function formatINR(num) {
    var n = Math.round(Number(num) || 0);
    return "₹" + n.toLocaleString("en-IN");
  }

  function formatShortDate(iso) {
    if (!iso) return "";
    var d = new Date(iso + "T00:00:00");
    if (isNaN(d.getTime())) return iso;
    var days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    var months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    return days[d.getDay()] + ", " + String(d.getDate()).padStart(2, "0") + " " + months[d.getMonth()] + " " + d.getFullYear();
  }

  function diffNights(checkInIso, checkOutIso) {
    var a = new Date(checkInIso + "T00:00:00");
    var b = new Date(checkOutIso + "T00:00:00");
    if (isNaN(a.getTime()) || isNaN(b.getTime())) return 2;
    var diff = Math.round((b - a) / 86400000);
    return diff > 0 ? diff : 1;
  }

  function generateRef(prefix) {
    var n = Math.floor(1000 + Math.random() * 9000);
    return prefix + "-" + n;
  }

  var SWPBooking = {
    SUITES: SUITES,
    DINING_AMBIENCES: DINING_AMBIENCES,
    EVENT_VENUES: EVENT_VENUES,
    formatINR: formatINR,
    formatShortDate: formatShortDate,
    diffNights: diffNights,
    generateRef: generateRef,

    getSuiteById: function (id) {
      var target = String(id || "").toLowerCase();
      for (var i = 0; i < SUITES.length; i++) {
        if (SUITES[i].id === target) return SUITES[i];
      }
      return SUITES[0];
    },

    getAll: function () {
      return loadStore();
    },

    getByRef: function (ref) {
      var key = cleanRef(ref);
      var all = loadStore();
      for (var i = 0; i < all.length; i++) {
        if (cleanRef(all[i].ref) === key) return all[i];
      }
      return null;
    },

    findMatching: function (type, ref, contact) {
      var all = loadStore();
      var r = cleanRef(ref);
      var c = String(contact || "").trim().toLowerCase();
      if (r) {
        for (var i = 0; i < all.length; i++) {
          if (cleanRef(all[i].ref) === r) return all[i];
        }
      }
      if (c) {
        for (var j = 0; j < all.length; j++) {
          if (type && all[j].type !== type) continue;
          if (
            String(all[j].email || "").toLowerCase().indexOf(c) !== -1 ||
            String(all[j].phone || "").replace(/\s+/g, "").indexOf(c.replace(/\s+/g, "")) !== -1
          ) {
            return all[j];
          }
        }
      }
      for (var k = 0; k < all.length; k++) {
        if (!type || all[k].type === type) return all[k];
      }
      return all[0];
    },

    create: function (record) {
      var all = loadStore();
      all.unshift(record);
      saveStore(all);
      return record;
    },

    updateDates: function (ref, checkIn, checkOut, adults, children) {
      var all = loadStore();
      var key = cleanRef(ref);
      for (var i = 0; i < all.length; i++) {
        if (cleanRef(all[i].ref) === key) {
          var b = all[i];
          var nights = diffNights(checkIn, checkOut);
          b.checkIn = checkIn;
          b.checkOut = checkOut;
          b.checkInLabel = formatShortDate(checkIn);
          b.checkOutLabel = formatShortDate(checkOut);
          b.nights = nights;
          b.adults = adults || b.adults || 2;
          b.children = children || 0;
          b.guestsSummary = nights + " Night" + (nights > 1 ? "s" : "") + " • " + b.adults + " Adult" + (b.adults > 1 ? "s" : "");
          if (b.type === "stay") {
            var rate = Math.round((b.baseAmount || 29000) / Math.max(1, b.nights)) || 14500;
            if (rate < 14500) rate = 14500;
            b.baseAmount = rate * nights;
            b.taxAmount = Math.round(b.baseAmount * 0.18);
            b.totalAmount = b.baseAmount + b.taxAmount;
            b.balanceDue = Math.max(0, b.totalAmount - (b.paidAmount || 0));
          }
          b.status = "upcoming";
          b.statusLabel = "Rescheduled • " + b.checkInLabel;
          b.passId = "#VP-" + Math.floor(1000 + Math.random() * 9000);
          saveStore(all);
          return b;
        }
      }
      return null;
    },

    updatePreferences: function (ref, prefs) {
      var all = loadStore();
      var key = cleanRef(ref);
      for (var i = 0; i < all.length; i++) {
        if (cleanRef(all[i].ref) === key) {
          all[i].preferences = Object.assign({}, all[i].preferences || {}, prefs);
          saveStore(all);
          return all[i];
        }
      }
      return null;
    },

    cancel: function (ref, mode, reason) {
      var all = loadStore();
      var key = cleanRef(ref);
      for (var i = 0; i < all.length; i++) {
        if (cleanRef(all[i].ref) === key) {
          all[i].status = "cancelled";
          all[i].statusLabel = mode === "credit" ? "Converted to 1-Year Royal Credit" : "Cancelled • Refund Initiated";
          all[i].cancelMode = mode || "refund";
          all[i].cancelReason = reason || "Change in travel plans";
          all[i].cancelRef = "#CNL-SWP-" + Math.floor(100 + Math.random() * 900);
          saveStore(all);
          return all[i];
        }
      }
      return null;
    },

    printVoucher: function (booking) {
      if (!booking) return;
      var win = window.open("", "_blank", "width=820,height=920");
      if (!win) {
        window.print();
        return;
      }
      var html =
        "<!DOCTYPE html><html><head><meta charset='utf-8'><title>Sawantwadi Palace Voucher — " + booking.ref + "</title>" +
        "<style>body{font-family:Georgia,serif;background:#faf7f2;color:#181615;padding:40px;max-width:720px;margin:0 auto;}" +
        ".box{background:#fff;border:2px solid #8b261e;border-radius:8px;padding:32px;}" +
        ".eyebrow{color:#8b261e;font-size:11px;letter-spacing:2.5px;text-transform:uppercase;font-weight:bold;}" +
        "h1{margin:8px 0 4px;font-size:28px;} .grid{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin:20px 0;background:#faf7f2;padding:16px;border-radius:6px;}" +
        ".lbl{font-size:10px;text-transform:uppercase;color:#57423f;letter-spacing:1px;} .val{font-size:14px;font-weight:bold;margin-top:3px;}" +
        ".foot{margin-top:24px;font-size:12px;color:#57423f;border-top:1px solid #e6dfd4;padding-top:12px;}</style></head><body>" +
        "<div class='box'><div class='eyebrow'>THE SAWANTWADI PALACE • EST. 1755 • OFFICIAL RESERVATION VOUCHER</div>" +
        "<h1>" + booking.detailTitle + "</h1>" +
        "<div>Booking Reference: <strong>#" + booking.ref + "</strong> • Status: <strong>" + booking.statusLabel + "</strong></div>" +
        "<div class='grid'>" +
        "<div><div class='lbl'>Primary Guest</div><div class='val'>" + (booking.guestName || "Chawan Gurunath") + "</div></div>" +
        "<div><div class='lbl'>Suite / Space</div><div class='val'>" + (booking.roomNo || booking.view) + "</div></div>" +
        "<div><div class='lbl'>Check-in / Date</div><div class='val'>" + (booking.checkInLabel || booking.checkIn) + "</div></div>" +
        "<div><div class='lbl'>Check-out / Time</div><div class='val'>" + (booking.checkOutLabel || booking.checkOut) + "</div></div>" +
        "<div><div class='lbl'>Total Value</div><div class='val'>" + (booking.totalAmount > 0 ? formatINR(booking.totalAmount) : "Complimentary Hold") + "</div></div>" +
        "<div><div class='lbl'>Gate Pass ID</div><div class='val'>" + (booking.passId || "#VP-9824") + "</div></div>" +
        "</div>" +
        "<div class='foot'>Sawantwadi Palace, NH17, Khasbiwada, Sindhudurg, Maharashtra 416510 • Concierge: +91 8074605722 • info@sawantwadipalace.com</div>" +
        "</div><script>window.onload=function(){window.print();};</script></body></html>";
      win.document.write(html);
      win.document.close();
    }
  };

  window.SWPBooking = SWPBooking;
})(window);
