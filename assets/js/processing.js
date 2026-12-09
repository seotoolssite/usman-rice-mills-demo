/* ==========================================================================
   Processing page
   ========================================================================== */
(function () {
  "use strict";
  var D = window.SITE_DATA;
  var UI = window.UI;

  UI.ready(function () {
    var el = UI.el;

    var timeline = document.querySelector("[data-processing-timeline]");
    if (timeline) {
      D.processing.stages.forEach(function (stage) {
        timeline.appendChild(el("li", null, [
          el("h3", null, [stage.title, D.DEMO_MODE ? UI.sampleBadge() : null]),
          el("p", { text: stage.description })
        ]));
      });
    }

    var checks = document.querySelector("[data-processing-checks]");
    if (checks) {
      D.quality.checkpoints.forEach(function (c) {
        checks.appendChild(el("article", { class: "quality-card" }, [
          el("h3", { text: c.title }),
          el("p", { text: c.description })
        ]));
      });
    }
  });
})();
