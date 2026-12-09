/* ==========================================================================
   Home page rendering
   ========================================================================== */
(function () {
  "use strict";
  var D = window.SITE_DATA;
  var UI = window.UI;

  UI.ready(function () {
    var el = UI.el;

    /* ---------------------------------------------------- product categories */
    var catMount = document.querySelector("[data-home-categories]");
    if (catMount) {
      D.products.categories.forEach(function (cat) {
        var items = D.products.items.filter(function (p) { return p.category === cat.id; });
        var list = el("ul", { class: "home-category__list" }, items.slice(0, 4).map(function (p) {
          return el("li", null, [
            el("a", { href: "product-detail.html?id=" + encodeURIComponent(p.id), text: p.name }),
            el("span", { text: p.formName })
          ]);
        }));

        catMount.appendChild(el("article", { class: "home-category" }, [
          el("div", { class: "home-category__head" }, [
            el("div", null, [
              el("h3", null, [cat.name, D.DEMO_MODE && cat.verified !== true ? UI.sampleBadge() : null]),
              el("p", { text: cat.description })
            ])
          ]),
          el("div", { class: "home-category__body" }, [
            list,
            el("a", {
              class: "link-arrow",
              href: "products.html?category=" + encodeURIComponent(cat.id),
              text: "View " + cat.name + " products"
            })
          ])
        ]));
      });
    }

    /* ------------------------------------------------------- process steps */
    var procMount = document.querySelector("[data-home-process]");
    if (procMount) {
      D.processing.homeSteps.forEach(function (step, i) {
        procMount.appendChild(el("div", { class: "process-preview__step" }, [
          el("span", { class: "process-preview__num", text: String(i + 1).padStart(2, "0") }),
          el("h3", null, [step.title, D.DEMO_MODE && step.verified !== true ? UI.sampleBadge() : null]),
          el("p", { text: step.text })
        ]));
      });
    }

    /* ---------------------------------------------------------- facilities */
    var facMount = document.querySelector("[data-home-facilities]");
    if (facMount) {
      D.facilities.slice(0, 4).forEach(function (f) {
        facMount.appendChild(el("article", { class: "card" }, [
          el("div", { class: "card__media" }, [UI.placeholder(f.image)]),
          el("div", { class: "card__body" }, [
            el("h3", { class: "card__title" }, [f.title, D.DEMO_MODE ? UI.sampleBadge() : null]),
            el("p", { class: "card__text", text: f.description })
          ])
        ]));
      });
    }

    /* ------------------------------------------------------------- quality */
    var qMount = document.querySelector("[data-home-quality]");
    if (qMount) {
      D.quality.checkpoints.slice(0, 4).forEach(function (c) {
        qMount.appendChild(el("li", null, [
          el("strong", null, [c.title + ": ", D.DEMO_MODE && c.verified !== true ? UI.sampleBadge() : null]),
          c.description
        ]));
      });
    }

    /* ----------------------------------------------------------- packaging */
    var pMount = document.querySelector("[data-home-packaging]");
    if (pMount) {
      D.packaging.formats.slice(0, 4).forEach(function (f) {
        pMount.appendChild(el("article", { class: "card" }, [
          el("div", { class: "card__body" }, [
            el("h3", { class: "card__title" }, [f.name, D.DEMO_MODE && !f.verified ? UI.sampleBadge() : null]),
            el("p", { class: "card__text", text: f.description }),
            el("p", { class: "tiny muted mb-0", text: "Sizes: " + f.sizes.join(" · ") })
          ])
        ]));
      });
    }

    /* --------------------------------------------------------------- why */
    var wMount = document.querySelector("[data-home-why]");
    if (wMount) {
      D.whyChooseUs.forEach(function (item) {
        wMount.appendChild(el("article", { class: "why-card" }, [
          el("h3", null, [item.title, D.DEMO_MODE && item.verified !== true ? UI.sampleBadge() : null]),
          el("p", { text: item.text })
        ]));
      });
    }

    /* ----------------------------------------------------------- gallery */
    var gMount = document.querySelector("[data-home-gallery]");
    if (gMount) {
      D.gallery.slice(0, 6).forEach(function (g) {
        gMount.appendChild(el("div", { class: "gallery-item" }, [
          UI.placeholder(g.alt, { modifier: "ph--square" }),
          el("div", { class: "gallery-item__caption" }, [
            el("span", null, [g.title, D.DEMO_MODE && g.verified !== true ? UI.sampleBadge() : null]),
            el("span", { text: g.category })
          ])
        ]));
      });
    }

    /* --------------------------------------------------------------- faq */
    var fMount = document.querySelector("[data-home-faq]");
    if (fMount) {
      D.faqs.slice(0, 5).forEach(function (faq, i) {
        var panelId = "home-faq-panel-" + i;
        var btn = el("button", {
          class: "accordion__btn",
          type: "button",
          "aria-expanded": "false",
          "aria-controls": panelId
        }, [
          el("span", { text: faq.q }),
          el("span", { class: "accordion__icon", "aria-hidden": "true" })
        ]);
        var panel = el("div", {
          class: "accordion__panel",
          id: panelId,
          hidden: "hidden"
        }, [el("p", { text: faq.a })]);

        btn.addEventListener("click", function () {
          var open = btn.getAttribute("aria-expanded") === "true";
          btn.setAttribute("aria-expanded", open ? "false" : "true");
          panel.hidden = open;
        });

        fMount.appendChild(el("div", { class: "accordion__item" }, [btn, panel]));
      });
    }

    /* ----------------------------------------------------------- contact */
    var cMount = document.querySelector("[data-home-contact]");
    if (cMount) {
      var rows = [
        { label: "Phone",   value: D.contact.phone, href: UI.telHref() },
        { label: "WhatsApp", value: "Message the mill", href: UI.waHref(), external: true },
        { label: "Email",   value: D.contact.email, href: UI.mailHref("Rice enquiry") },
        { label: "Address", value: D.contact.address },
        { label: "Hours",   value: D.contact.hours }
      ];
      rows.forEach(function (row) {
        cMount.appendChild(el("li", null, [
          el("span", { class: "contact-list__icon", "aria-hidden": "true", text: row.label.charAt(0) }),
          el("div", null, [
            el("div", { class: "contact-list__label", text: row.label }),
            el("div", { class: "contact-list__value" }, [
              row.href
                ? el("a", {
                    href: row.href,
                    text: row.value,
                    target: row.external ? "_blank" : null,
                    rel: row.external ? "noopener" : null
                  })
                : row.value
            ])
          ])
        ]));
      });
    }

    /* --------------------------------------------------------------- map */
    var mapMount = document.querySelector("[data-home-map]");
    if (mapMount) {
      if (D.contact.mapEmbedUrl) {
        mapMount.appendChild(el("iframe", {
          src: D.contact.mapEmbedUrl,
          title: "Map showing Usman Rice Mills location",
          loading: "lazy",
          referrerpolicy: "no-referrer-when-downgrade"
        }));
      } else {
        mapMount.appendChild(el("div", { class: "map-placeholder" }, [
          el("p", { text: "Map placeholder — a Google Maps embed will appear here once the location is confirmed." }),
          el("a", {
            class: "btn btn--outline btn--sm",
            href: D.contact.mapLink,
            target: "_blank",
            rel: "noopener",
            text: "Open in Google Maps"
          })
        ]));
      }
    }
  });
})();
