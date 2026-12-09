/* ==========================================================================
   Packaging page
   ========================================================================== */
(function () {
  "use strict";
  var D = window.SITE_DATA;
  var UI = window.UI;

  UI.ready(function () {
    var el = UI.el;

    var grid = document.querySelector("[data-packaging-grid]");
    if (grid) {
      D.packaging.formats.forEach(function (f) {
        grid.appendChild(el("article", { class: "card pack-card" }, [
          el("div", { class: "card__body" }, [
            el("h3", { class: "card__title" }, [f.name, D.DEMO_MODE && !f.verified ? UI.sampleBadge() : null]),
            el("p", { class: "card__text", text: f.description }),
            el("div", { class: "pack-sizes" }, f.sizes.map(function (s) {
              return el("span", { text: s });
            })),
            el("div", { class: "card__foot" }, [
              el("a", {
                class: "btn btn--sm btn--outline",
                href: "contact.html?packing=" + encodeURIComponent(f.name) + "#quote",
                text: "Enquire"
              })
            ])
          ])
        ]));
      });
    }

    var svc = document.querySelector("[data-packaging-services]");
    if (svc) {
      D.packaging.services.forEach(function (s) {
        svc.appendChild(el("article", { class: "service-card" }, [
          el("h3", null, [s.title, D.DEMO_MODE && !s.verified ? UI.sampleBadge() : null]),
          el("p", { text: s.description })
        ]));
      });
    }
  });
})();
