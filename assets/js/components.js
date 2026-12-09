/* ==========================================================================
   Usman Rice Mills — shared components
   Header, footer, breadcrumbs, mobile CTA, SAMPLE badges, reveal animation.
   Sab kuch SITE_DATA se banta hai. Safe DOM creation only (no innerHTML).
   ========================================================================== */
(function () {
  "use strict";

  var DATA = window.SITE_DATA;

  function ready(fn) {
    if (document.readyState !== "loading") fn();
    else document.addEventListener("DOMContentLoaded", fn, { once: true });
  }

  /* -------------------------------------------------------------- helpers */
  function el(tag, props, children) {
    var node = document.createElement(tag);
    props = props || {};
    Object.keys(props).forEach(function (key) {
      var val = props[key];
      if (val === null || val === undefined) return;
      if (key === "class") node.className = val;
      else if (key === "text") node.textContent = val;
      else if (key === "dataset") {
        Object.keys(val).forEach(function (d) { node.dataset[d] = val[d]; });
      } else if (key.slice(0, 2) === "on" && typeof val === "function") {
        node.addEventListener(key.slice(2).toLowerCase(), val);
      } else {
        node.setAttribute(key, val);
      }
    });
    var kids = Array.isArray(children) ? children : (children == null ? [] : [children]);
    kids.forEach(function (child) {
      if (child === null || child === undefined || child === false) return;
      node.appendChild(typeof child === "string" ? document.createTextNode(child) : child);
    });
    return node;
  }

  function digitsOnly(value) {
    return String(value || "").replace(/[^\d+]/g, "");
  }

  function telHref() {
    var raw = digitsOnly(DATA.contact.phone);
    return raw ? "tel:" + raw : "tel:";
  }

  function waHref(message) {
    var num = digitsOnly(DATA.contact.whatsapp).replace(/^\+/, "");
    var msg = message || DATA.contact.whatsappMessage;
    return "https://wa.me/" + num + "?text=" + encodeURIComponent(msg);
  }

  function mailHref(subject, body) {
    var params = [];
    if (subject) params.push("subject=" + encodeURIComponent(subject));
    if (body) params.push("body=" + encodeURIComponent(body));
    return "mailto:" + (DATA.contact.email || "") + (params.length ? "?" + params.join("&") : "");
  }

  /* -------------------------------------------------------------- badges */
  function sampleBadge() {
    return el("span", { class: "badge badge--sample", text: "SAMPLE" });
  }

  function maybeSampleBadge(verified) {
    if (!DATA.DEMO_MODE || verified === true) return null;
    return sampleBadge();
  }

  /* -------------------------------------------------------- placeholder */
  function placeholder(label, options) {
    options = options || {};
    var box = el("div", {
      class: "ph" + (options.modifier ? " " + options.modifier : ""),
      role: "img",
      "aria-label": label + " — illustrative placeholder image"
    }, [
      el("span", { class: "ph__label" }, [
        label,
        el("span", { class: "ph__note", text: "Illustrative — replace with real photo" })
      ])
    ]);
    return box;
  }

  /* --------------------------------------------------------------- header */
  function currentPage() {
    return document.body.getAttribute("data-page") || "";
  }

  function buildHeader() {
    var mount = document.querySelector("[data-site-header]");
    if (!mount) return;

    var page = currentPage();

    var brandLink = el("a", { class: "brand", href: "index.html", "aria-label": DATA.brand.name + " — home" }, [
      el("span", { class: "brand__mark", "aria-hidden": "true", text: DATA.brand.initials }),
      el("span", { class: "brand__text" }, [
        el("span", { class: "brand__name", text: DATA.brand.name }),
        el("span", { class: "brand__tag", text: DATA.brand.tagline })
      ])
    ]);

    var navList = el("ul", null, DATA.navigation.map(function (item) {
      var attrs = { href: item.href, text: item.label };
      if (page === item.key) attrs["aria-current"] = "page";
      return el("li", null, [el("a", attrs)]);
    }));

    var nav = el("nav", { class: "primary-nav", "aria-label": "Primary" }, [navList]);

    var toggle = el("button", {
      class: "nav-toggle",
      type: "button",
      "aria-expanded": "false",
      "aria-controls": "mobilePanel",
      "aria-label": "Open menu"
    }, [
      el("span"), el("span"), el("span")
    ]);

    var actions = el("div", { class: "header-actions" }, [
      buildLangSwitch(),
      buildThemeToggle(),
      el("a", { class: "btn btn--sm", href: "contact.html#quote", text: "Request a quote" })
    ]);

    var panel = buildMobilePanel(page);

    var inner = el("div", { class: "container site-header__inner" }, [brandLink, nav, actions, toggle]);
    var header = el("header", { class: "site-header", id: "top" }, [inner, panel]);

    mount.appendChild(header);

    toggle.addEventListener("click", function () {
      var open = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", open ? "false" : "true");
      toggle.setAttribute("aria-label", open ? "Open menu" : "Close menu");
      panel.classList.toggle("is-open", !open);
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && panel.classList.contains("is-open")) {
        toggle.setAttribute("aria-expanded", "false");
        toggle.setAttribute("aria-label", "Open menu");
        panel.classList.remove("is-open");
        toggle.focus();
      }
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth >= 1200 && panel.classList.contains("is-open")) {
        toggle.setAttribute("aria-expanded", "false");
        panel.classList.remove("is-open");
      }
    });
  }

  function buildMobilePanel(page) {
    var list = el("ul", null, DATA.navigation.map(function (item) {
      var attrs = { href: item.href, text: item.label };
      if (page === item.key) attrs["aria-current"] = "page";
      return el("li", null, [el("a", attrs)]);
    }));

    var actions = el("div", { class: "mobile-panel__actions" }, [
      buildLangSwitch(),
      buildThemeToggle(),
      el("a", { class: "btn btn--block", href: "contact.html#quote", text: "Request a quote" }),
      el("a", { class: "btn btn--outline btn--block", href: telHref(), text: "Call " + DATA.contact.phone })
    ]);

    return el("div", { class: "mobile-panel", id: "mobilePanel" }, [
      el("div", { class: "container" }, [list, actions])
    ]);
  }

  function buildThemeToggle() {
    var dark=document.documentElement.getAttribute("data-theme")==="dark";
    var button=el("button",{type:"button",class:"theme-toggle","aria-label":"Toggle dark mode",title:"Toggle dark mode","aria-pressed":dark?"true":"false",text:dark?"☀":"☾"});
    button.addEventListener("click",function(){var next=document.documentElement.getAttribute("data-theme")!=="dark";document.documentElement.setAttribute("data-theme",next?"dark":"light");button.setAttribute("aria-pressed",next?"true":"false");button.setAttribute("aria-label",next?"Switch to light mode":"Switch to dark mode");button.title=next?"Switch to light mode":"Switch to dark mode";button.textContent=next?"☀":"☾";try{localStorage.setItem("urm-theme",next?"dark":"light");}catch(e){}});return button;
  }

  function buildLangSwitch() {
    if (!DATA.sections.languageSwitch) return el("span", { hidden: "hidden" });
    var en = el("button", {
      type: "button",
      "aria-pressed": "true",
      "data-language": "en",
      text: DATA.language.labels.en
    });
    var ur = el("button", {
      type: "button",
      "aria-pressed": "false",
      title: "Switch to Urdu",
      "data-language": "ur",
      text: DATA.language.labels.ur
    });
    var wrap = el("div", { class: "lang-switch", role: "group", "aria-label": "Language" }, [en, ur]);

    en.addEventListener("click", function () {
      en.setAttribute("aria-pressed", "true");
      ur.setAttribute("aria-pressed", "false");
    });

    return wrap;
  }

  /* --------------------------------------------------------------- footer */
  function buildFooter() {
    var mount = document.querySelector("[data-site-footer]");
    if (!mount) return;

    var navLinks = (DATA.footerExplore || []).map(function (item) {
      return el("li", null, [el("a", { href: item.href, text: item.label })]);
    });

    var brandCol = el("div", null, [
      el("a", { class: "brand", href: "index.html" }, [
        el("span", { class: "brand__mark", "aria-hidden": "true", text: DATA.brand.initials }),
        el("span", { class: "brand__text" }, [
          el("span", { class: "brand__name", text: DATA.brand.name }),
          el("span", { class: "brand__tag", text: DATA.brand.tagline })
        ])
      ]),
      el("p", {
        class: "small",
        text: "Rice milling and processing in " + DATA.brand.location + ", " + DATA.brand.country +
              ". Trade enquiries for traders, wholesalers, distributors and commercial buyers."
      }),
      DATA.DEMO_MODE ? el("p", { class: "demo-note" }, [
        el("strong", { text: "Demo note: " }),
        "Content marked SAMPLE is illustrative and must be replaced with confirmed business information before launch."
      ]) : null
    ]);

    var exploreCol = el("div", null, [
      el("h3", { text: "Explore" }),
      el("ul", { class: "footer-links" }, navLinks)
    ]);

    var buyerCol = el("div", null, [
      el("h3", { text: "For buyers" }),
      el("ul", { class: "footer-links" }, [
        el("li", null, [el("a", { href: "products.html", text: "Product catalogue" })]),
        el("li", null, [el("a", { href: "packaging.html", text: "Packaging formats" })]),
        el("li", null, [el("a", { href: "quality.html#product-specifications", text: "Product features" })]),
        el("li", null, [el("a", { href: "faq.html#buyer-questions", text: "Buyer questions" })]),
        el("li", null, [el("a", { href: "contact.html#quote", text: "Request a quote" })])
      ])
    ]);

    var contactCol = el("div", null, [
      el("h3", { text: "Contact" }),
      el("ul", { class: "footer-contact" }, [
        el("li", null, [el("a", { href: telHref(), text: DATA.contact.phone })]),
        el("li", null, [el("a", { href: waHref(), target: "_blank", rel: "noopener", text: "WhatsApp enquiry" })]),
        el("li", null, [el("a", { href: mailHref("Rice enquiry"), text: DATA.contact.email })]),
        el("li", { text: DATA.contact.address }),
        el("li", { text: DATA.contact.hours })
      ])
    ]);

    var bottom = el("div", { class: "footer-bottom" }, [
      el("p", { text: "© " + new Date().getFullYear() + " " + DATA.brand.name + ". All rights reserved." }),
      el("p", null, [
        el("a", { href: "#top", text: "Back to top", style: "color:#8E8B85;text-decoration:none;" })
      ])
    ]);

    var footer = el("footer", { class: "site-footer" }, [
      el("div", { class: "container" }, [
        el("div", { class: "footer-grid" }, [brandCol, exploreCol, buyerCol, contactCol]),
        bottom
      ])
    ]);

    mount.appendChild(footer);
  }

  /* ---------------------------------------------------------- breadcrumbs */
  function buildBreadcrumbs() {
    var mount = document.querySelector("[data-breadcrumbs]");
    if (!mount) return;

    mount.classList.add("breadcrumbs");
    var page = currentPage();
    if (page === "home" || page === "404") { mount.hidden = true; return; }

    var trailRaw = mount.getAttribute("data-trail") || "";
    var trail = trailRaw.split("|").map(function (s) { return s.trim(); }).filter(Boolean);

    var items = [el("li", null, [el("a", { href: "index.html", text: "Home" })])];

    // Trail format: "Label,href|Label,href"
    if (trail.length) {
      trail.forEach(function (entry) {
        var parts = entry.split(",");
        var label = parts[0];
        var href = parts[1];
        if (href) items.push(el("li", null, [el("a", { href: href, text: label })]));
        else items.push(el("li", null, [el("span", { "aria-current": "page", text: label })]));
      });
    } else {
      var heading = document.querySelector("main h1");
      var label = heading ? heading.textContent.trim() : document.title.split("|")[0].trim();
      items.push(el("li", null, [el("span", { "aria-current": "page", text: label })]));
    }

    while (mount.firstChild) mount.removeChild(mount.firstChild);
    mount.appendChild(el("div", { class: "container" }, [
      el("ol", { role: "list" }, items)
    ]));
  }

  /* ----------------------------------------------------------- mobile CTA */
  function buildMobileCta() {
    var mount = document.querySelector("[data-mobile-cta]");
    if (!mount || !DATA.sections.mobileCta) return;

    var bar = el("nav", { class: "mobile-cta", "aria-label": "Quick contact" }, [
      el("a", { href: telHref() }, [el("span", { "aria-hidden": "true", text: "☎" }), el("span", { text: "Call" })]),
      el("a", { href: waHref(), target: "_blank", rel: "noopener" }, [el("span", { "aria-hidden": "true", text: "✆" }), el("span", { text: "WhatsApp" })]),
      el("a", { class: "is-primary", href: "contact.html#quote" }, [el("span", { "aria-hidden": "true", text: "✎" }), el("span", { text: "Quote" })])
    ]);

    mount.appendChild(bar);
    document.body.classList.add("has-mobile-cta");
  }

  /* -------------------------------------------------- auto sample badges */
  function applySampleBadges() {
    if (!DATA.DEMO_MODE) return;
    var targets = document.querySelectorAll("[data-sample]");
    Array.prototype.forEach.call(targets, function (target) {
      if (target.querySelector(":scope > .badge--sample")) return;
      var badge = sampleBadge();
      badge.style.marginLeft = ".55rem";
      target.appendChild(badge);
    });
  }

  /* -------------------------------------------------------------- reveal */
  function initReveal() {
    var nodes = document.querySelectorAll("[data-reveal]");
    if (!nodes.length) return;

    var reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || !("IntersectionObserver" in window)) {
      Array.prototype.forEach.call(nodes, function (n) { n.classList.add("reveal", "is-in"); });
      return;
    }

    Array.prototype.forEach.call(nodes, function (n) { n.classList.add("reveal"); });

    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          observer.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });

    Array.prototype.forEach.call(nodes, function (n) { observer.observe(n); });
  }

  /* ----------------------------------------------------------------- init */
  function init() {
    try { if (localStorage.getItem("urm-theme") === "dark") document.documentElement.setAttribute("data-theme", "dark"); } catch (e) {}
    if (!DATA) {
      console.error("SITE_DATA missing. Load site-data.js before components.js.");
      return;
    }
    buildHeader();
    buildBreadcrumbs();
    buildFooter();
    buildMobileCta();
    applySampleBadges();
    initReveal();
    document.dispatchEvent(new CustomEvent("ui:ready"));
  }

  window.UI = {
    el: el,
    ready: ready,
    placeholder: placeholder,
    sampleBadge: sampleBadge,
    maybeSampleBadge: maybeSampleBadge,
    telHref: telHref,
    waHref: waHref,
    mailHref: mailHref,
    digitsOnly: digitsOnly
  };

  ready(init);

  // Load bilingual support on every page without changing individual page scripts.
  var languageScript = document.createElement("script");
  languageScript.src = /\\/(en|ur)\\//.test(window.location.pathname) ? "../assets/js/language.js" : "assets/js/language.js";
  languageScript.async = false;
  document.head.appendChild(languageScript);
})();
