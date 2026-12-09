/* Builds the printable portfolio (pdf.html) from assets/js/content.js.
   Address bar options:  pdf.html?lang=ar            Arabic (default is English)
                         pdf.html?lang=ar&phone=...   adds a phone number without storing it in the site */
(function () {
  "use strict";

  var P = window.PORTFOLIO;
  var IMG = "assets/img/";
  var root = document.getElementById("pdf");
  var query = new URLSearchParams(location.search);
  var lang = query.get("lang") === "ar" ? "ar" : "en";
  var phone = query.get("phone") || P.profile.phone || "";

  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";

  function t(v) {
    if (v == null) return "";
    if (typeof v === "string") return v;
    return v[lang] != null ? v[lang] : v.en;
  }
  function ui(key) { return P.ui[lang][key]; }
  function el(tag, attrs, kids) {
    var n = document.createElement(tag);
    if (attrs) Object.keys(attrs).forEach(function (k) {
      var v = attrs[k];
      if (v == null || v === false) return;
      if (k === "text") n.textContent = v; else n.setAttribute(k, v);
    });
    (kids || []).forEach(function (c) { if (c) n.appendChild(typeof c === "string" ? document.createTextNode(c) : c); });
    return n;
  }
  function byId(id) { return P.projects.filter(function (p) { return p.id === id; })[0]; }

  // One entry per printed page. Widths are in px on an A4 page (794 px wide).
  // cap: leave empty to reuse the caption from content.js, "group" to use the group title, or give { en, ar }.
  function im(src, w, kind, cap) { return { src: src, w: w, kind: kind || "wide", cap: cap }; }
  var PAGES = [
    { id: "nada", rows: [[im("nada/home.jpg", 320, "phone"), im("nada/product.jpg", 320, "phone")]] },
    { id: "nada", sub: { en: "Bag and checkout", ar: "السلة وإتمام الطلب" }, rows: [[im("nada/bag.jpg", 340, "phone"), im("nada/checkout.jpg", 340, "phone")]] },
    { id: "linkey-pages", rows: [[im("linkey-pages/albaghdadi.jpg", 310, "phone", "group"), im("linkey-pages/samaalandalus.jpg", 310, "phone", "group")]] },
    { id: "linkey-pages", sub: { en: "Kanafaa Home and Jameat Alkhalij", ar: "قنفة هوم وجمعية الخليج" }, rows: [[im("linkey-pages/kanafaahome.jpg", 330, "phone", "group"), im("linkey-pages/jameatalkalij.jpg", 330, "phone", "group")]] },
    { id: "sumeru", rows: [
      [im("sumeru/logo-profile.jpg", 150), im("sumeru/logo-full.jpg", 150), im("sumeru/logo-monogram.jpg", 150), im("sumeru/logo-icon.jpg", 150)],
      [im("sumeru/post-teaser-ar.jpg", 196), im("sumeru/post-teaser-en.jpg", 196), im("sumeru/post-old-vs-digital.jpg", 196)],
      [im("sumeru/post-templates.jpg", 196), im("sumeru/post-what-is.jpg", 196), im("sumeru/post-benefits.jpg", 196)]
    ] },
    { id: "tannour", rows: [
      [im("tannour/desktop-top.jpg", 600)],
      [im("tannour/mobile-top.jpg", 150, "phone", { en: "Mobile", ar: "الموبايل" }), im("tannour/desktop-menu.jpg", 430, "wide", { en: "Menu section", ar: "قسم قائمة الطعام" })]
    ] },
    { id: "malaab", rows: [
      [im("malaab/sitemap.jpg", 660)],
      [im("malaab/home.jpg", 300), im("malaab/match.jpg", 300), im("malaab/mobile-top.jpg", 120, "phone", { en: "Mobile home", ar: "الرئيسية على الموبايل" })]
    ] },
    { id: "breach-simulator", rows: [
      [im("breach-simulator/simulate.jpg", 680)],
      [im("breach-simulator/defend.jpg", 332), im("breach-simulator/analyze.jpg", 332)]
    ] },
    { id: "linkey-landing", rows: [
      [im("linkey-landing/hero.jpg", 680)],
      [im("linkey-landing/services.jpg", 332), im("linkey-landing/contact.jpg", 332)]
    ] }
  ];

  function caption(p, item) {
    if (item.cap && typeof item.cap === "object") return t(item.cap);
    var found = "";
    p.gallery.forEach(function (g) {
      g.items.forEach(function (it) {
        if (it.src === item.src) found = item.cap === "group" && g.title ? t(g.title) : t(it.cap);
      });
    });
    return found;
  }

  function foot(n, total) {
    var pr = P.profile;
    return el("footer", { class: "sheet-foot" }, [
      el("span", { text: t(pr.fullName) }),
      el("span", { class: "foot-contact", dir: "ltr" }, [el("span", { text: pr.email }), phone ? el("span", { text: phone }) : null]),
      el("span", { dir: "ltr", text: n + " / " + total })
    ]);
  }

  function cover(total) {
    var pr = P.profile;
    function lines(list) { return list.map(function (w) { return el("span", { text: w }); }); }
    var contact = [
      el("span", { dir: "ltr", text: pr.email }),
      phone ? el("span", { dir: "ltr", text: phone }) : null,
      el("span", { dir: "ltr", text: pr.links[0].url.replace("https://www.", "") }),
      el("span", { dir: "ltr", text: pr.links[1].url.replace("https://", "") }),
      el("span", { text: t(pr.city) })
    ];
    var cells = P.projects.map(function (p, i) {
      return el("div", { class: "cell", style: "grid-column:span " + (i < 3 ? 4 : 3) }, [
        el("span", { class: "tile", "data-cover": p.cover.layout, "data-anchor": p.cover.anchor, style: "--tile:" + p.color }, [
          el("span", { class: "tile-art" }, p.cover.images.slice(0, 2).map(function (src) { return el("img", { src: IMG + src, alt: "" }); }))
        ])
      ]);
    });
    return el("section", { class: "sheet cover" }, [
      el("p", { class: "cover-top", text: ui("pdfTitle") }),
      el("h1", { class: "names", "aria-label": t(pr.fullName) }, [
        el("span", { class: "names-latin", lang: "en" }, lines(pr.nameLines.en)),
        el("span", { class: "names-spine" }),
        el("span", { class: "names-arabic", lang: "ar" }, lines(pr.nameLines.ar))
      ]),
      el("p", { class: "cover-role", text: t(pr.role) }),
      el("p", { class: "cover-intro", text: t(pr.intro) }),
      el("div", { class: "cover-contact" }, contact),
      el("div", { class: "cover-mosaic" }, cells)
    ]);
  }

  function sheet(pg, n, total) {
    var p = byId(pg.id);
    var head = [el("h2", { class: "sheet-title", text: t(p.title) })];
    if (pg.sub) {
      head.push(el("p", { class: "sheet-meta", text: t(pg.sub) }));
    } else {
      head.push(el("p", { class: "sheet-meta", text: t(p.meta) }));
      head.push(el("p", { class: "sheet-lead", text: t(p.line) }));
      var facts = [el("span", null, [ui("role") + ": ", el("b", { text: t(p.role) })])];
      if (p.tools) facts.push(el("span", null, [ui("tools") + ": ", el("b", { text: t(p.tools) })]));
      head.push(el("p", { class: "sheet-facts" }, facts));
    }
    var rows = pg.rows.map(function (r) {
      return el("div", { class: "prow" }, r.map(function (item) {
        var cap = caption(p, item);
        return el("figure", { class: item.kind === "phone" ? "is-phone" : "", style: "width:" + item.w + "px" }, [
          el("img", { src: IMG + item.src, alt: cap }),
          cap ? el("figcaption", { text: cap }) : null
        ]);
      }));
    });
    return el("section", { class: "sheet" }, [
      el("header", null, head),
      el("div", { class: "sheet-band", style: "--tile:" + p.color + ";--on:" + (p.ink === "light" ? "#ffffff" : "#000000") }, rows),
      foot(n, total)
    ]);
  }

  var total = PAGES.length + 1;
  root.appendChild(el("p", { class: "pdf-help", text: "To save this as a PDF: press Ctrl+P, choose Save as PDF, paper size A4, margins None, and turn on Background graphics." }));
  root.appendChild(cover(total));
  PAGES.forEach(function (pg, i) { root.appendChild(sheet(pg, i + 2, total)); });

  // Report anything that does not fit its page (read by the build check).
  window.addEventListener("load", function () {
    var bad = [];
    document.querySelectorAll(".sheet").forEach(function (s, i) {
      var band = s.querySelector(".sheet-band");
      if (band && band.scrollHeight > band.clientHeight + 1) bad.push("page " + (i + 1) + " band overflows by " + (band.scrollHeight - band.clientHeight) + "px");
      if (s.scrollHeight > s.clientHeight + 1) bad.push("page " + (i + 1) + " overflows by " + (s.scrollHeight - s.clientHeight) + "px");
    });
    window.__pdfProblems = bad;
  });
})();
