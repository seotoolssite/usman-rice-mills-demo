/* ==========================================================================
   Quality page
   ========================================================================== */
(function () {
  "use strict";
  var D = window.SITE_DATA;
  var UI = window.UI;

  UI.ready(function () {
    var el = UI.el;

    var cp = document.querySelector("[data-quality-checkpoints]");
    if (cp) {
      D.quality.checkpoints.forEach(function (c) {
        cp.appendChild(el("article", { class: "quality-card" }, [
          el("h3", null, [c.title, D.DEMO_MODE && c.verified !== true ? UI.sampleBadge() : null]),
          el("p", { text: c.description })
        ]));
      });
    }

    var vocab = document.querySelector("[data-quality-vocab]");
    if (vocab) {
      D.quality.vocabulary.forEach(function (v) {
        vocab.appendChild(el("li", null, [
          el("span", { class: "vocab-list__term" }, [v.term, D.DEMO_MODE && v.verified !== true ? UI.sampleBadge() : null]),
          el("span", { class: "vocab-list__desc", text: v.description })
        ]));
      });
    }

    var note = document.querySelector("[data-cert-note]");
    if (note) note.textContent = D.certifications.placeholderNote;
  });
})();
