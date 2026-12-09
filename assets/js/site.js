/* Renders the home page and the project pages from assets/js/content.js.
   You normally do not need to edit this file: change text and projects in content.js. */
(function () {
  "use strict";

  var P = window.PORTFOLIO;
  var IMG = "assets/img/";
  var app = document.getElementById("app");
  var page = document.body.getAttribute("data-page");
  if (!P || !app) return;

  // ---------- language ----------
  function readLang() {
    var q = new URLSearchParams(location.search).get("lang");
    if (q === "ar" || q === "en") return q;
    try {
      var saved = localStorage.getItem("lang");
      if (saved === "ar" || saved === "en") return saved;
    } catch (e) { /* storage can be blocked, the URL still carries the language */ }
    return (navigator.language || "en").toLowerCase().indexOf("ar") === 0 ? "ar" : "en";
  }
  var lang = readLang();

  function t(v) {
    if (v == null) return "";
    if (typeof v === "string") return v;
    return v[lang] != null ? v[lang] : v.en;
  }
  function ui(key) { return P.ui[lang][key]; }

  function link(file, params) {
    var q = new URLSearchParams(params || {});
    q.set("lang", lang);
    return file + "?" + q.toString();
  }

  // ---------- small DOM helper ----------
  function el(tag, attrs, kids) {
    var n = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (k) {
        var v = attrs[k];
        if (v == null || v === false) return;
        if (k === "text") n.textContent = v; else n.setAttribute(k, v);
      });
    }
    (kids || []).forEach(function (c) {
      if (c) n.appendChild(typeof c === "string" ? document.createTextNode(c) : c);
    });
    return n;
  }

  function setHead(title) {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.title = title;
    var d = document.querySelector('meta[name="description"]');
    if (d) d.setAttribute("content", ui("description"));
  }

  // ---------- shared pieces ----------
  function topBar() {
    var button = el("button", { class: "lang", type: "button", lang: ui("switchLang"), "aria-label": ui("switchLabel"), text: ui("switchTo") });
    button.addEventListener("click", function () {
      lang = ui("switchLang");
      try { localStorage.setItem("lang", lang); } catch (e) { /* ignore */ }
      var q = new URLSearchParams(location.search);
      q.set("lang", lang);
      history.replaceState(null, "", location.pathname + "?" + q.toString() + location.hash);
      render(false);
    });
    return el("header", { class: "top wrap" }, [
      el("a", { class: "top-name", href: link("index.html"), text: t(P.profile.fullName) }),
      el("nav", { class: "top-nav", "aria-label": ui("navLabel") }, [
        el("a", { href: link("index.html") + "#work", text: ui("work") }),
        el("a", { href: link("index.html") + "#about", text: ui("about") }),
        el("a", { href: link("index.html") + "#contact", text: ui("contact") })
      ]),
      button
    ]);
  }

  function footer() {
    return el("footer", { class: "foot wrap" }, [
      el("p", { text: "© " + new Date().getFullYear() + " " + t(P.profile.fullName) })
    ]);
  }

  function nameLines(list) {
    return list.map(function (w) { return el("span", { text: w }); });
  }

  // ---------- home ----------
  function tile(p) {
    var art = el("span", { class: "tile-art" }, p.cover.images.map(function (src) {
      return el("img", { src: IMG + src, alt: "", loading: "lazy", decoding: "async" });
    }));
    return el("a", { class: "tile", href: link("project.html", { id: p.id }), "data-cover": p.cover.layout, "data-anchor": p.cover.anchor, "data-span": p.span, style: "--tile:" + p.color }, [
      art,
      el("span", { class: "tile-title", text: t(p.title) }),
      el("span", { class: "tile-meta", text: t(p.meta) })
    ]);
  }

  function home(first) {
    var pr = P.profile;
    setHead(ui("siteTitle"));
    var names = el("h1", { class: "names" + (first ? " is-arriving" : ""), "aria-label": t(pr.fullName) }, [
      el("span", { class: "names-latin", lang: "en", "aria-hidden": "true" }, nameLines(pr.nameLines.en)),
      el("span", { class: "names-spine", "aria-hidden": "true" }),
      el("span", { class: "names-arabic", lang: "ar", "aria-hidden": "true" }, nameLines(pr.nameLines.ar))
    ]);
    var copy = el("div", { class: "hero-copy", dir: lang === "ar" ? "rtl" : "ltr" }, [
      el("p", { class: "hero-role", text: t(pr.role) }),
      el("p", { class: "hero-intro", text: t(pr.intro) })
    ]);
    var contactKids = [
      el("p", { class: "contact-lead", text: ui("contactLead") }),
      el("a", { class: "contact-email", href: "mailto:" + pr.email, dir: "ltr", text: pr.email })
    ];
    var links = pr.links.map(function (l) { return el("a", { href: l.url, rel: "noopener", text: l.label }); });
    if (pr.phone) links.unshift(el("a", { href: "tel:" + pr.phone.replace(/\s+/g, ""), dir: "ltr", text: pr.phone }));
    contactKids.push(el("p", { class: "contact-links" }, links));

    return el("main", { id: "main" }, [
      el("section", { class: "hero wrap" }, [names, el("div", { class: "hero-row" }, [copy])]),
      el("section", { class: "section wrap", id: "work", "aria-labelledby": "work-title" }, [
        el("h2", { class: "section-title", id: "work-title", text: ui("work") }),
        el("div", { class: "tiles" }, P.projects.map(tile))
      ]),
      el("section", { class: "section wrap", id: "about", "aria-labelledby": "about-title" }, [
        el("h2", { class: "section-title", id: "about-title", text: ui("about") }),
        el("div", { class: "about" }, [
          el("div", { class: "about-text" }, t(pr.about).map(function (s) { return el("p", { text: s }); })),
          el("dl", { class: "skills" }, pr.skills.map(function (s) {
            return el("div", null, [el("dt", { text: t(s.label) }), el("dd", { text: t(s.items) })]);
          }))
        ])
      ]),
      el("section", { class: "section wrap", id: "contact", "aria-labelledby": "contact-title" }, [
        el("h2", { class: "section-title", id: "contact-title", text: ui("contact") })
      ].concat(contactKids))
    ]);
  }

  // ---------- project page ----------
  function shot(p, item) {
    var cap = t(item.cap);
    return el("figure", null, [
      el("a", { href: IMG + item.src, target: "_blank", rel: "noopener", "aria-label": ui("openImage") + ": " + cap }, [
        el("img", { src: IMG + item.src, alt: t(p.title) + ": " + cap, loading: "lazy", decoding: "async" })
      ]),
      el("figcaption", { text: cap })
    ]);
  }

  function project() {
    var id = new URLSearchParams(location.search).get("id");
    var index = -1;
    P.projects.forEach(function (x, i) { if (x.id === id) index = i; });
    if (index < 0) {
      setHead(ui("notFoundTitle"));
      return el("main", { id: "main", class: "wrap" }, [
        el("div", { class: "missing" }, [
          el("h1", { class: "section-title", text: ui("notFoundTitle") }),
          el("p", { text: ui("notFoundBody") }),
          el("p", null, [el("a", { href: link("index.html") + "#work", text: ui("allWork") })])
        ])
      ]);
    }
    var p = P.projects[index];
    var next = P.projects[(index + 1) % P.projects.length];
    setHead(t(p.title) + " | " + t(P.profile.fullName));

    var facts = [el("div", null, [el("dt", { text: ui("role") }), el("dd", { text: t(p.role) })])];
    if (p.tools) facts.push(el("div", null, [el("dt", { text: ui("tools") }), el("dd", { text: t(p.tools) })]));

    var body = [el("p", { class: "project-lead", text: t(p.line) })].concat(t(p.body).map(function (s) { return el("p", { text: s }); }));
    if (p.links && p.links.length) {
      body.push(el("p", { class: "project-links" }, p.links.map(function (l) {
        return el("a", { href: l.url, rel: "noopener", text: t(l.label) });
      })));
    }

    var groups = p.gallery.map(function (g) {
      return el("div", { class: "group" }, [
        g.title ? el("h2", { class: "group-title", text: t(g.title) }) : null,
        el("div", { class: "shots shots-" + g.layout + (g.items.length === 1 ? " is-single" : ""), style: "--cols:" + Math.min(g.items.length, 4) }, g.items.map(function (it) { return shot(p, it); }))
      ]);
    });

    return el("main", { id: "main" }, [
      el("article", null, [
        el("header", { class: "project-head wrap" }, [
          el("a", { class: "back", href: link("index.html") + "#work", text: ui("allWork") }),
          el("h1", { class: "project-title", text: t(p.title) }),
          el("p", { class: "project-meta", text: t(p.meta) }),
          el("div", { class: "project-intro" }, [
            el("div", { class: "project-body" }, body),
            el("dl", { class: "facts" }, facts)
          ])
        ]),
        el("section", { class: "band", style: "--tile:" + p.color + ";--on:" + (p.ink === "light" ? "#ffffff" : "#000000") }, [
          el("div", { class: "wrap" }, groups)
        ]),
        el("nav", { class: "next wrap", "aria-label": ui("next") }, [
          el("a", { href: link("project.html", { id: next.id }), text: ui("next") + ": " + t(next.title) })
        ])
      ])
    ]);
  }

  // ---------- render ----------
  function render(first) {
    var main = page === "project" ? project() : home(first);
    app.textContent = "";
    app.appendChild(el("a", { class: "skip", href: "#main", text: ui("skip") }));
    app.appendChild(topBar());
    app.appendChild(main);
    app.appendChild(footer());
    if (first && location.hash) {
      var target = document.getElementById(location.hash.slice(1));
      if (target) target.scrollIntoView();
    }
  }

  render(true);
})();
