/* ==========================================================================
   About page
   ========================================================================== */
(function () {
  "use strict";
  var D = window.SITE_DATA;
  var UI = window.UI;

  UI.ready(function () {
    var el = UI.el;

    document.querySelectorAll("[data-about]").forEach(function (node) {
      var key = node.getAttribute("data-about");
      if (D.about[key]) node.textContent = D.about[key];
      if (D.DEMO_MODE && D.about.verified !== true) node.appendChild(UI.sampleBadge());
    });

    var dMount = document.querySelector("[data-downloads]");
    if (dMount) {
      D.downloads.forEach(function (item) {
        var body = [
          el("h3", { class: "card__title" }, [
            item.label,
            !item.available && D.DEMO_MODE ? UI.sampleBadge() : null
          ]),
          el("p", { class: "card__text", text: item.description })
        ];
        if (item.available && item.href) {
          body.push(el("a", { class: "link-arrow", href: item.href, download: "", text: "Download PDF" }));
        } else {
          body.push(el("p", { class: "tiny muted mb-0", text: "Not available yet — file pending from client." }));
        }
        dMount.appendChild(el("article", { class: "card" }, [
          el("div", { class: "card__body" }, body)
        ]));
      });
    }
  });
})();
