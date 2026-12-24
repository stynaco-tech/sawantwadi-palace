# -*- coding: utf-8 -*-
"""Generates the six Dashavatara suite detail pages from the Figma frames
stay 2 - stay 7 (nodes 1:31825, 1:37346, 1:37592, 1:37838, 1:38084, 1:38330)."""

import io

SUITES = [
    dict(slug="matsya", title="Matsya Suite", avatar="The Matsya Avatar",
         eyebrow="EXPLORE THE MATSYA SUITE",
         story="The first of the six, this spacious room is located as you enter the grand atrium of the property. "
               "Overlooking the stone and fountains in the atrium, this room offers a rooted experience. Themed around "
               "the Matsya avatar, the King card of this suit is painted showing Lord Vishnu coming out of a fish. This "
               "avatar shows how Lord Vishnu took the form of a fish to save Manu from the deluge (Pralaya), after which "
               "he took his boat to the new world along with one of every species of the plant and animal kingdom, "
               "gathered in a massive cyclone.",
         hero="assets/img/suites/matsya-hero.jpg",
         fresco="assets/img/suites/matsya-fresco.png",
         gal=["assets/img/suites/matsya-bed.png", "assets/img/suites/matsya-bed.png",
              "assets/img/suites/matsya-console.png", "assets/img/suites/matsya-vanity.png",
              "assets/img/suites/matsya-courtyard.png"]),
    dict(slug="kurma", title="Kurma Suite", avatar="The Kurma Avatar",
         eyebrow="EXPLORE THE kurma SUITE",
         story="This room located on the ground level overlooks the fountains and the open sky-atrium. Themed around the "
               "Kurma Avatar, the King card of this suit is painted showing Lord Vishnu coming out of a turtle. This "
               "avatar depicts when the devas and asuras were churning the ocean of milk in order to get Amrita (the "
               "nectar of immortality), the mount Mandara they were using as the churning staff started to sink and Lord "
               "Vishnu took the form of a tortoise to bear the weight of the mountain."),
    dict(slug="varaha", title="Varaha Suite", avatar="The Varaha Avatar",
         eyebrow="EXPLORE THE varaha SUITE",
         story="This room is elevated and the journey till here is uniquely covered by steps that have an old-world "
               "charm. Themed around the Varaha Avatar, The King card of this suit is painted showing Lord Vishnu in the "
               "form of a boar. The story of the Varaha avatar is that Lord Vishnu appeared to defeat Hiranyaksha, a "
               "demon who had taken the Earth or Prithvi, and carried it to the bottom of what is described as the "
               "cosmic ocean. The battle which is believed to have lasted for a thousand years was won by Varaha and he "
               "carried the Earth out of the ocean between his tusks and restored it to its place in the universe."),
    dict(slug="narasimha", title="Narasimha Suite", avatar="The Narasimha Avatar",
         eyebrow="EXPLORE THE Narasimha SUITE",
         story="Located at a height, you can find interesting artefacts in this room, which is sunkissed and overlooks "
               "the sky. Themed around the Narasimha Avatar, here Lord Vishnu is shown as body of a man and head and "
               "claws of a lion with Hiranyakashipu laying on his thighs. With ceiling high windows overlooking and "
               "romancing the palm trees and the sky, this room is a perfect blend of mythology, history and beauty."),
    dict(slug="vamana", title="Vamana Suite", avatar="The Vamana Avatar",
         eyebrow="EXPLORE THE Vamana SUITE",
         story="Located on the middle floor, the King card of this suit is painted showing Lord Vishnu as a young "
               "Brahmin boy (dwarf). Step into this L-shaped longer sitting room and be transported to the story where "
               "Lord Vishnu descended as a boy Vamana to protect the Gods from Bali, the fourth descendant of Lord "
               "Vishnu. Spend time understanding how the story revolves around how Lord Vishnu granted Bali immortality "
               "and made him the ruler of Pathala, the netherworld."),
    dict(slug="parshuram", title="Parshuram Suite", avatar="The Parshuram Avatar",
         eyebrow="EXPLORE THE Parshuram SUITE",
         story="The King card of this suit is painted showing Lord Vishnu as a Sadhu/warrior with an axe in hand. Sited "
               "on the middle floor, this L-shaped airy room has a mesmerising fountain view. The story revolves around "
               "Parshuram being granted an axe as a boon after a penance to Lord Shiva. Find out more about this story "
               "while exploring the antique furniture and ganjifa infused art. Get in touch with the reservation "
               "concierge to know more."),
]

for s in SUITES:
    s.setdefault("hero", "assets/img/suites/%s-hero.jpg" % s["slug"])
    s.setdefault("fresco", "assets/img/suites/%s-fresco.jpg" % s["slug"])
    s.setdefault("gal", ["assets/img/suites/%s-g%d.jpg" % (s["slug"], i) for i in range(5)])

AVATAR_BODY = (
    "A glorious sanctuary brimming with rich heritage &amp; culinary prowess. The boutique hotel located at the historic "
    "‘Taisaheb Wada’ is a wing dedicated to the 5 Queens of Sawantwadi. Experience humble luxury with Palatial "
    "Bedrooms that break the historical boundaries when it comes to elegance &amp; art. Every room is uniquely inspired "
    "by an Avatar of Lord Vishnu with each room specially curated with Ganjifa Art and Woodworks the Royal Family holds "
    "so dear. A chef-owned boutique hotel What not to love about a Palace where you can sleep and nosh in style")

PILLARS = [
    ("p-waves", "Symbolic Design", "Subtle fish motifs in art and décor echoing Vishnu’s primal avatar."),
    ("p-lotus", "Calming Ambience", "Soothing tones inspired by water, calm stone corridors and nature."),
    ("p-arch", "Traditional Craftsmanship", "Handcrafted wooden details, antique rosewood, and gold filigree."),
    ("p-leaf", "Heritage Experience", "A serene royal space thoughtfully curated for rest and reflection."),
]

AMENITIES = [("a1", "King Size<br>Bed"), ("a2", "Complimentary<br>Wi-Fi"), ("a3", "Air<br>Conditioning"),
             ("a4", "Private<br>Bathroom"), ("a5", "Premium<br>Toiletries"), ("a6", "Tea &amp; Coffee<br>Maker"),
             ("a7", "Mini<br>Fridge"), ("a8", "In-Room<br>Safe"), ("a9", "Hair<br>Dryer")]

THUMBS = [("matsya", "matsya Suite"), ("kurma", "Kurma Suite"), ("parshuram", "Parshuram Suite"),
          ("vamana", "Vamana Suite"), ("varaha", "Varaha&nbsp; Suite"), ("narasimha", "narasimha Suite")]

HEADER = """  <header class="header">
    <a class="logo" href="index.html"><img src="assets/img/logo.png" alt="Sawantwadi Palace Boutique Art Hotel"></a>
    <div class="right">
      <nav id="site-nav">
        <a href="index.html">Home</a>
        <a href="stay.html">Stay</a>
        <a href="dining.html">Culinary</a>
        <a href="arts.html">Art &amp; Heritage</a>
        <a href="weddings.html">Weddings &amp; Events</a>
        <a href="about.html">About us</a>
      </nav>
      <a class="manage" href="manage-booking.html"><img src="assets/icons/calendar.svg" alt="">Manage Booking</a>
      <a class="btn btn-primary book" href="book.html">BOOK NOW</a>
      <button class="nav-toggle" id="nav-toggle" aria-label="Menu" aria-expanded="false">☰</button>
    </div>
  </header>
"""

FOOTER = """  <footer class="footer">
    <div class="footer-top">
      <div class="brand">
        <img class="logo" src="assets/img/logo-footer.png" alt="Sawantwadi Palace">
        <p>An 18th-century sanctuary of art, royal heritage, and Konkan hospitality. Located in Sindhudurg, Maharashtra.</p>
        <div class="footer-social">
          <a href="#" aria-label="Instagram"><img src="assets/icons/soc-instagram.svg" alt="" width="12.25" height="12.25"></a>
          <a href="#" aria-label="Facebook"><img src="assets/icons/soc-facebook.svg" alt="" width="7.98" height="14"></a>
          <a href="#" aria-label="YouTube"><img src="assets/icons/soc-youtube.svg" alt="" width="14.93" height="10.5"></a>
          <a href="#" aria-label="Pinterest"><img src="assets/icons/soc-pinterest.svg" alt="" width="13.56" height="13.56"></a>
        </div>
      </div>
      <div class="footer-col">
        <h4>EXPLORE</h4>
        <ul>
          <li><a href="about.html">About Us</a></li>
          <li><a href="stay.html">Suites &amp; Stay</a></li>
          <li><a href="dining.html">Culinary Journey</a></li>
          <li><a href="weddings.html">Weddings &amp; Galas</a></li>
          <li><a href="arts.html">Ganjifa Art</a></li>
          <li><a href="index.html#contact">Contact</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h4>RESERVATIONS</h4>
        <ul>
          <li><a href="manage-booking.html">Manage Booking</a></li>
          <li>Terms &amp; Conditions</li>
          <li>Privacy Policy</li>
          <li>Cancellation Policy</li>
          <li>Heritage Etiquette</li>
        </ul>
      </div>
      <div class="location">
        <h4>LOCATION</h4>
        <p>Sawantwadi Palace, NH17, Sindhudurg, Khasbiwada, Sawantwadi, Maharashtra 416510</p>
        <div class="kv"><b>Email</b> &nbsp; &nbsp; : info@sawantwadipalace.com</div>
        <div class="kv"><b>Mobile</b> : +91 9999999999</div>
      </div>
    </div>
    <div class="copyright">© 2025 Sawantwadi Palace Boutique Art Hotel. All Rights Reserved.</div>
  </footer>
"""

TEMPLATE = u"""<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>%(title)s — Sawantwadi Palace</title>
<meta name="description" content="%(title)s at Sawantwadi Palace, a Dashavatara suite in an 18th-century boutique art hotel.">
<link rel="icon" href="assets/img/logo.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Cinzel:wght@400;500;600;700;800;900&family=Plus+Jakarta+Sans:wght@400;500;600;700&family=Cormorant+Garamond:ital,wght@0,400;0,600;1,400;1,600&family=Marcellus&family=Montserrat:wght@500;600&display=swap" rel="stylesheet">
<link rel="stylesheet" href="styles.css">
<link rel="stylesheet" href="pages.css">
<link rel="stylesheet" href="suites.css">
</head>
<body>
<div class="page">

%(header)s
  <!-- hero -->
  <section class="suite-hero">
    <div class="copy">
      <h1>%(title)s</h1>
      <p class="suite-tag">Beginnings. Protection. Renewal.</p>
      <p class="suite-story">%(story)s</p>
      <div class="spec-strip">
        <div class="spec"><div class="ico"><img src="assets/icons/suites/spec-area.svg" alt=""></div><b>Approx.</b><span>550 sq. ft.</span></div>
        <div class="spec"><div class="ico"><img src="assets/icons/suites/spec-guests.svg" alt=""></div><b>Up to 2</b><span>Guests</span></div>
        <div class="spec"><div class="ico"><img src="assets/icons/suites/spec-bed.svg" alt=""></div><b>King Size</b><span>Bed</span></div>
        <div class="spec"><div class="ico"><img src="assets/icons/suites/spec-view.svg" alt=""></div><b>Courtyard</b><span>View</span></div>
      </div>
      <div class="cta"><a class="btn btn-primary" href="stay-booking.html">Check Availability →</a></div>
    </div>
    <div class="photo"><img src="%(hero)s" alt="%(title)s"></div>
  </section>

  <!-- avatar story -->
  <section class="avatar-band">
    <div class="art-frame">
      <img src="%(fresco)s" alt="Hand-painted Ganjifa palace art mural">
      <div class="cap">
        <b>PALACE FRESCO DETAILS</b>
        <span>Matsya: The Primal Fish Incarnation</span>
      </div>
    </div>
    <div class="avatar-copy">
      <img class="watermark-fish" src="assets/icons/suites/watermark-fish.svg" alt="">
      <div class="eyebrow"><i class="rule"></i><span>Ameneties</span><i class="rule"></i></div>
      <h2 class="section-title">%(avatar)s</h2>
      <p class="text">%(avatar_body)s</p>
      <div class="deco-divider"><i></i><img src="assets/icons/suites/divider.svg" alt=""><i></i></div>
      <div class="pillars">
%(pillars)s
      </div>
    </div>
  </section>

  <!-- gallery -->
  <section class="gallery-band">
    <div class="head">
      <div class="eyebrow"><i class="rule"></i><span>%(eyebrow)s</span><i class="rule"></i></div>
      <h2 class="section-title">Gallery</h2>
    </div>
    <div class="gallery-row">
      <div class="big"><img src="%(g0)s" alt="%(title)s master bedroom"></div>
      <div class="gallery-grid">
        <div><img src="%(g1)s" alt="Sitting lounge"></div>
        <div><img src="%(g2)s" alt="Private vestibule and hallway"></div>
        <div><img src="%(g3)s" alt="Vanity and bathroom"></div>
        <div><img src="%(g4)s" alt="Courtyard view"></div>
      </div>
    </div>
  </section>

  <!-- in-room amenities -->
  <section class="amenities-band">
    <div class="wrap">
      <div class="head">
        <div class="eyebrow"><i class="rule"></i><span>SUITE AMENITIES</span><i class="rule"></i></div>
        <h2>In-Room Amenities</h2>
      </div>
      <div class="amenity-row">
%(amen)s
      </div>
    </div>
  </section>

  <!-- other suites -->
  <section class="other-suites">
    <div>
      <div class="eyebrow"><i class="rule"></i><span>EXPLORE THE OTHER SUITES</span><i class="rule"></i></div>
      <h2>The Dashavatara Suites</h2>
    </div>
    <div class="suite-thumbs">
%(thumbs)s
    </div>
  </section>

%(footer)s
</div>
<script src="script.js"></script>
</body>
</html>
"""


def build(s):
    pillars = "\n".join(
        '        <div class="pillar">\n'
        '          <div class="ic"><img src="assets/icons/suites/%s.svg" alt=""></div>\n'
        '          <div>\n            <h3>%s</h3>\n            <p>%s</p>\n          </div>\n'
        '        </div>' % p for p in PILLARS)
    amen = "\n".join(
        '          <div class="item"><div class="ic"><img src="assets/icons/suites/%s.svg" alt=""></div>'
        '<span>%s</span></div>' % a for a in AMENITIES)
    thumbs = "\n".join(
        '        <a class="suite-thumb%s" href="suite-%s.html"><div class="shot">'
        '<img src="assets/img/suites/thumb-%s.png" alt="%s"></div><span>%s</span></a>'
        % (" is-current" if t[0] == s["slug"] else "", t[0], t[0], t[1].replace("&nbsp;", " "), t[1])
        for t in THUMBS)

    return TEMPLATE % dict(title=s["title"], story=s["story"], avatar=s["avatar"], eyebrow=s["eyebrow"],
                           hero=s["hero"], fresco=s["fresco"], g0=s["gal"][0], g1=s["gal"][1],
                           g2=s["gal"][2], g3=s["gal"][3], g4=s["gal"][4], avatar_body=AVATAR_BODY,
                           pillars=pillars, amen=amen, thumbs=thumbs, header=HEADER, footer=FOOTER)


for suite in SUITES:
    name = "suite-%s.html" % suite["slug"]
    io.open(name, "w", encoding="utf-8").write(build(suite))
    print("wrote", name)
