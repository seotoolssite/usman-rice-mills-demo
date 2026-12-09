/* ==========================================================================
   Products page — filters, search, catalogue rendering
   ========================================================================== */
(function () {
  "use strict";
  var D = window.SITE_DATA;
  var UI = window.UI;

  UI.ready(function () {
    var el = UI.el;

    var form = document.querySelector("[data-product-filters]");
    var grid = document.querySelector("[data-product-grid]");
    var empty = document.querySelector("[data-product-empty]");
    var countEl = document.querySelector("[data-result-count]");
    if (!grid) return;

    var selCategory = document.getElementById("filterCategory");
    var selForm = document.getElementById("filterForm");
    var inputSearch = document.getElementById("filterSearch");
    var resetBtn = document.querySelector("[data-reset-filters]");

    /* ---------------------------------------------------- populate selects */
    D.products.categories.forEach(function (c) {
      selCategory.appendChild(el("option", { value: c.id, text: c.name }));
    });
    D.products.forms.forEach(function (f) {
      selForm.appendChild(el("option", { value: f.id, text: f.name }));
    });

    /* --------------------------------------------------- read query string */
    var params = new URLSearchParams(window.location.search);
    if (params.get("category")) selCategory.value = params.get("category");
    if (params.get("form")) selForm.value = params.get("form");
    if (params.get("q")) inputSearch.value = params.get("q");

    /* --------------------------------------------------------- card build */
    function buildCard(product) {
      var specList = el("ul", { class: "product-spec-mini" }, [
        el("li", null, [el("span", { text: "Grain length" }), el("strong", { text: product.grainLength })]),
        el("li", null, [el("span", { text: "Broken" }), el("strong", { text: product.brokenPercent })]),
        el("li", null, [el("span", { text: "Moisture" }), el("strong", { text: product.moisture })])
      ]);

      var tags = el("div", { class: "card__tags" }, [
        el("span", { class: "badge badge--category", text: product.categoryName }),
        el("span", { class: "badge badge--form", text: product.formName }),
        D.DEMO_MODE && product.verified !== true ? UI.sampleBadge() : null
      ]);

      return el("article", { class: "card product-card" }, [
        el("div", { class: "card__media" }, [
          tags,
          UI.placeholder(product.image)
        ]),
        el("div", { class: "card__body" }, [
          el("h3", { class: "card__title" }, [
            el("a", {
              href: "product-detail.html?id=" + encodeURIComponent(product.id),
              text: product.name
            })
          ]),
          el("p", { class: "card__text", text: product.shortDescription }),
          specList,
          el("div", { class: "card__foot" }, [
            el("a", {
              class: "btn btn--sm",
              href: "contact.html?product=" + encodeURIComponent(product.name) + "#quote",
              text: "Enquire"
            }),
            el("a", {
              class: "link-arrow",
              href: "product-detail.html?id=" + encodeURIComponent(product.id),
              text: "Details"
            })
          ])
        ])
      ]);
    }

    /* ------------------------------------------------------------- render */
    function render() {
      var cat = selCategory.value;
      var frm = selForm.value;
      var q = inputSearch.value.trim().toLowerCase();

      var results = D.products.items.filter(function (p) {
        if (cat !== "all" && p.category !== cat) return false;
        if (frm !== "all" && p.form !== frm) return false;
        if (q) {
          var haystack = [p.name, p.categoryName, p.formName, p.grainType, p.shortDescription]
            .join(" ").toLowerCase();
          if (haystack.indexOf(q) === -1) return false;
        }
        return true;
      });

      grid.innerHTML = "";
      empty.innerHTML = "";

      if (!results.length) {
        grid.hidden = true;
        empty.hidden = false;
        empty.appendChild(el("div", { class: "empty-state" }, [
          el("h3", { text: "No products match these filters" }),
          el("p", { text: "Try a different category or processing form, or clear the filters to see the full catalogue." }),
          el("button", {
            class: "btn btn--outline btn--sm",
            type: "button",
            text: "Clear filters",
            onclick: resetFilters
          })
        ]));
      } else {
        grid.hidden = false;
        empty.hidden = true;
        results.forEach(function (p) { grid.appendChild(buildCard(p)); });
      }

      countEl.textContent = "Showing " + results.length + " of " + D.products.items.length + " sample products";
    }

    function resetFilters() {
      selCategory.value = "all";
      selForm.value = "all";
      inputSearch.value = "";
      render();
    }

    [selCategory, selForm].forEach(function (s) { s.addEventListener("change", render); });
    inputSearch.addEventListener("input", render);
    resetBtn.addEventListener("click", resetFilters);
    if (form) form.addEventListener("submit", function (e) { e.preventDefault(); render(); });

    render();
  });
})();
