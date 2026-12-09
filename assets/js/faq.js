/* ==========================================================================
   FAQ page — accessible accordion
   ========================================================================== */
(function () {
  "use strict";
  var D = window.SITE_DATA;
  var UI = window.UI;

  UI.ready(function () {
    var el = UI.el;
    var mount = document.querySelector("[data-faq-list]");
    if (!mount) return;

    D.faqs.forEach(function (faq, i) {
      var panelId = "faq-panel-" + i;
      var btnId = "faq-btn-" + i;

      var btn = el("button", {
        class: "accordion__btn",
        type: "button",
        id: btnId,
        "aria-expanded": "false",
        "aria-controls": panelId
      }, [
        el("span", null, [faq.q, D.DEMO_MODE && faq.verified !== true ? UI.sampleBadge() : null]),
        el("span", { class: "accordion__icon", "aria-hidden": "true" })
      ]);

      var panel = el("div", {
        class: "accordion__panel",
        id: panelId,
        role: "region",
        "aria-labelledby": btnId,
        hidden: "hidden"
      }, [el("p", { text: faq.a })]);

      btn.addEventListener("click", function () {
        var open = btn.getAttribute("aria-expanded") === "true";
        btn.setAttribute("aria-expanded", open ? "false" : "true");
        panel.hidden = open;
      });

      mount.appendChild(el("div", { class: "accordion__item" }, [btn, panel]));
    });
  });
})();
