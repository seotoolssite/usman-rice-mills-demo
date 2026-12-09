/* ==========================================================================
   Gallery page — filter + accessible lightbox
   ========================================================================== */
(function () {
  "use strict";
  var D = window.SITE_DATA;
  var UI = window.UI;

  UI.ready(function () {
    var el = UI.el;

    var grid = document.querySelector("[data-gallery-grid]");
    var empty = document.querySelector("[data-gallery-empty]");
    var select = document.querySelector("[data-gallery-filter]");
    if (!grid) return;

    var box = document.querySelector("[data-lightbox]");
    var boxMedia = document.querySelector("[data-lightbox-media]");
    var boxTitle = document.querySelector("[data-lightbox-title]");
    var boxCount = document.querySelector("[data-lightbox-count]");
    var btnPrev = document.querySelector("[data-lightbox-prev]");
    var btnNext = document.querySelector("[data-lightbox-next]");
    var btnClose = document.querySelector("[data-lightbox-close]");

    var currentItems = D.gallery.slice();
    var index = 0;
    var lastTrigger = null;

    /* ------------------------------------------------------- categories */
    var cats = [];
    D.gallery.forEach(function (g) {
      if (cats.indexOf(g.category) === -1) cats.push(g.category);
    });
    cats.forEach(function (c) {
      select.appendChild(el("option", { value: c, text: c }));
    });

    /* ------------------------------------------------------------ render */
    function render() {
      var cat = select.value;
      currentItems = D.gallery.filter(function (g) {
        return cat === "all" || g.category === cat;
      });

      grid.innerHTML = "";
      empty.innerHTML = "";

      if (!currentItems.length) {
        grid.hidden = true;
        empty.hidden = false;
        empty.appendChild(el("div", { class: "empty-state" }, [
          el("h3", { text: "No images in this category" }),
          el("p", { text: "Choose a different category to see the available placeholders." })
        ]));
        return;
      }

      grid.hidden = false;
      empty.hidden = true;

      currentItems.forEach(function (item, i) {
        var btn = el("button", {
          class: "gallery-item",
          type: "button",
          "aria-label": "Open image: " + item.title
        }, [
          UI.placeholder(item.alt, { modifier: "ph--square" }),
          el("div", { class: "gallery-item__caption" }, [
            el("span", null, [item.title, D.DEMO_MODE && item.verified !== true ? UI.sampleBadge() : null]),
            el("span", { text: item.category })
          ])
        ]);
        btn.addEventListener("click", function () {
          lastTrigger = btn;
          openAt(i);
        });
        grid.appendChild(btn);
      });
    }

    /* ---------------------------------------------------------- lightbox */
    function paint() {
      var item = currentItems[index];
      boxMedia.innerHTML = "";
      boxMedia.appendChild(UI.placeholder(item.alt, { modifier: "ph--wide" }));
      boxTitle.textContent = item.title;
      if (D.DEMO_MODE && item.verified !== true) boxTitle.appendChild(UI.sampleBadge());
      boxCount.textContent = "Image " + (index + 1) + " of " + currentItems.length + " · " + item.category;
    }

    function openAt(i) {
      index = i;
      paint();
      box.hidden = false;
      box.classList.add("is-open");
      document.body.style.overflow = "hidden";
      btnClose.focus();
      document.addEventListener("keydown", onKeydown);
    }

    function close() {
      box.classList.remove("is-open");
      box.hidden = true;
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKeydown);
      if (lastTrigger) lastTrigger.focus();
    }

    function step(delta) {
      index = (index + delta + currentItems.length) % currentItems.length;
      paint();
    }

    function onKeydown(e) {
      if (e.key === "Escape") { e.preventDefault(); close(); return; }
      if (e.key === "ArrowRight") { e.preventDefault(); step(1); return; }
      if (e.key === "ArrowLeft") { e.preventDefault(); step(-1); return; }
      if (e.key === "Tab") {
        var focusables = box.querySelectorAll("button");
        var first = focusables[0];
        var last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault(); last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault(); first.focus();
        }
      }
    }

    btnPrev.addEventListener("click", function () { step(-1); });
    btnNext.addEventListener("click", function () { step(1); });
    btnClose.addEventListener("click", close);
    box.addEventListener("click", function (e) { if (e.target === box) close(); });
    select.addEventListener("change", render);

    render();
  });
})();
