/* ==========================================================================
   Product detail page — reads ?id= from the URL
   ========================================================================== */
(function () {
  "use strict";
  var D = window.SITE_DATA;
  var UI = window.UI;

  UI.ready(function () {
    var el = UI.el;
    var mount = document.querySelector("[data-product-detail]");
    if (!mount) return;

    var params = new URLSearchParams(window.location.search);
    var id = params.get("id");
    var product = D.products.items.filter(function (p) { return p.id === id; })[0];

    /* ---------------------------------------------------- not found state */
    if (!product) {
      mount.appendChild(el("section", { class: "section" }, [
        el("div", { class: "container" }, [
          el("div", { class: "detail-notice" }, [
            el("h2", { text: id ? "That product could not be found" : "Choose a product to view its specification" }),
            el("p", {
              text: id
                ? "The product link may be outdated or the product may have been renamed. Browse the catalogue below."
                : "Open any product from the catalogue to read its specification fields and send an enquiry."
            }),
            el("div", { class: "btn-row", style: "justify-content:center;margin-top:1.25rem;" }, [
              el("a", { class: "btn", href: "products.html", text: "View all products" }),
              el("a", { class: "btn btn--outline", href: "contact.html#quote", text: "Request a quote" })
            ])
          ]),
          el("div", { class: "grid grid--3 mt-3" }, D.products.items.slice(0, 6).map(function (p) {
            return el("article", { class: "card" }, [
              el("div", { class: "card__media" }, [UI.placeholder(p.image)]),
              el("div", { class: "card__body" }, [
                el("h3", { class: "card__title" }, [
                  el("a", { href: "product-detail.html?id=" + encodeURIComponent(p.id), text: p.name })
                ]),
                el("p", { class: "card__text", text: p.shortDescription })
              ])
            ]);
          }))
        ])
      ]));
      return;
    }

    /* ------------------------------------------------------------ update head */
    document.title = product.name + " | Usman Rice Mills";
    var metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute("content", product.shortDescription);

    /* -------------------------------------------------------- breadcrumbs */
    var bc = document.querySelector("[data-breadcrumbs]");
    if (bc) {
      var ol = bc.querySelector("ol");
      if (ol) {
        var li = el("li", null, [el("span", { "aria-current": "page", text: product.name })]);
        ol.appendChild(li);
      }
    }

    var specRows = [
      ["Category", product.categoryName],
      ["Processing form", product.formName],
      ["Grain type", product.grainType],
      ["Grain length", product.grainLength],
      ["Broken percentage", product.brokenPercent],
      ["Moisture content", product.moisture],
      ["Polish / finish", product.polish]
    ];

    var table = el("table", { class: "spec-table" }, [
      el("caption", { text: "Product specification — sample values" }),
      el("tbody", null, specRows.map(function (row) {
        return el("tr", null, [
          el("th", { scope: "row", text: row[0] }),
          el("td", { text: row[1] })
        ]);
      }))
    ]);

    var packingList = el("ul", { class: "check-list" }, product.packingOptions.map(function (opt) {
      return el("li", { text: opt });
    }));

    var enquiryHref = "contact.html?product=" + encodeURIComponent(product.name) + "#quote";

    var layout = el("div", { class: "detail-layout" }, [
      el("div", { class: "detail-media" }, [
        el("div", { class: "detail-tags" }, [
          el("span", { class: "badge badge--category", text: product.categoryName }),
          el("span", { class: "badge badge--form", text: product.formName }),
          D.DEMO_MODE && product.verified !== true ? UI.sampleBadge() : null
        ]),
        UI.placeholder(product.image, { modifier: "ph--wide" })
      ]),
      el("div", null, [
        el("h1", { class: "page-title", text: product.name }),
        el("p", { class: "lead", text: product.shortDescription }),
        el("div", { class: "detail-price-note" }, [
          "Specification values on this page are sample placeholders for the demo. Confirmed values are agreed in writing before an order is placed."
        ]),
        el("div", { class: "btn-row" }, [
          el("a", { class: "btn", href: enquiryHref, text: "Enquire about this rice" }),
          el("a", {
            class: "btn btn--outline",
            href: UI.waHref("Assalam-o-Alaikum. I would like to enquire about " + product.name + "."),
            target: "_blank",
            rel: "noopener",
            text: "WhatsApp enquiry"
          })
        ])
      ])
    ]);

    mount.appendChild(el("section", { class: "section" }, [
      el("div", { class: "container" }, [layout])
    ]));

    mount.appendChild(el("section", { class: "section section--warm" }, [
      el("div", { class: "container split" }, [
        el("div", null, [
          el("p", { class: "eyebrow" }, ["Specification ", D.DEMO_MODE ? UI.sampleBadge() : null]),
          el("h2", { text: "Readable specification fields" }),
          el("p", {
            class: "small muted",
            text: "Specifications are published as text, not hidden inside an image or PDF, so buyers can read and compare them."
          })
        ]),
        el("div", { class: "table-wrap" }, [table])
      ])
    ]));

    mount.appendChild(el("section", { class: "section" }, [
      el("div", { class: "container split split--reverse" }, [
        el("div", null, [
          el("p", { class: "eyebrow" }, ["Packing options ", D.DEMO_MODE ? UI.sampleBadge() : null]),
          el("h2", { text: "Packing formats discussed per order" }),
          el("p", { class: "small muted", text: "Sample packing options for this product. Final formats and sizes are confirmed with the quotation." }),
          el("div", { class: "btn-row mt-2" }, [
            el("a", { class: "btn btn--outline", href: "packaging.html", text: "Full packaging catalogue" })
          ])
        ]),
        el("div", null, [packingList])
      ])
    ]));

    /* ----------------------------------------------------- related products */
    var related = D.products.items.filter(function (p) {
      return p.category === product.category && p.id !== product.id;
    }).slice(0, 3);

    var relatedSection = document.querySelector("[data-related-section]");
    var relatedGrid = document.querySelector("[data-related-grid]");
    if (relatedSection && relatedGrid && related.length) {
      related.forEach(function (p) {
        relatedGrid.appendChild(el("article", { class: "card" }, [
          el("div", { class: "card__media" }, [
            el("div", { class: "card__tags" }, [
              el("span", { class: "badge badge--form", text: p.formName })
            ]),
            UI.placeholder(p.image)
          ]),
          el("div", { class: "card__body" }, [
            el("h3", { class: "card__title" }, [
              el("a", { href: "product-detail.html?id=" + encodeURIComponent(p.id), text: p.name })
            ]),
            el("p", { class: "card__text", text: p.shortDescription }),
            el("div", { class: "card__foot" }, [
              el("a", {
                class: "btn btn--sm",
                href: "contact.html?product=" + encodeURIComponent(p.name) + "#quote",
                text: "Enquire"
              }),
              el("a", {
                class: "link-arrow",
                href: "product-detail.html?id=" + encodeURIComponent(p.id),
                text: "Details"
              })
            ])
          ])
        ]));
      });
      relatedSection.hidden = false;
    }
  });
})();
