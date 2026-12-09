/* ==========================================================================
   Facilities page
   ========================================================================== */
(function () {
  "use strict";
  var D = window.SITE_DATA;
  var UI = window.UI;

  UI.ready(function () {
    var el = UI.el;
    var grid = document.querySelector("[data-facility-grid]");
    if (!grid) return;

    D.facilities.forEach(function (f, i) {
      grid.appendChild(el("article", { class: "card facility-card" }, [
        el("div", { class: "card__media" }, [
          el("div", { class: "card__tags" }, [
            el("span", { class: "facility-card__index", text: String(i + 1).padStart(2, "0") })
          ]),
          UI.placeholder(f.image)
        ]),
        el("div", { class: "card__body" }, [
          el("h3", { class: "card__title" }, [f.title, D.DEMO_MODE ? UI.sampleBadge() : null]),
          el("p", { class: "card__text", text: f.description })
        ])
      ]));
    });
  });
})();
