/* ==========================================================================
   Blog listing page
   ========================================================================== */
(function () {
  "use strict";
  var D = window.SITE_DATA;
  var UI = window.UI;

  UI.ready(function () {
    var el = UI.el;
    var grid = document.querySelector("[data-blog-grid]");
    if (!grid) return;

    D.blog.forEach(function (post) {
      grid.appendChild(el("article", { class: "card blog-card" }, [
        el("div", { class: "card__body" }, [
          el("div", { class: "blog-meta" }, [
            el("span", { text: post.category }),
            el("span", { text: post.date }),
            el("span", { text: post.readTime })
          ]),
          el("h3", { class: "card__title" }, [
            el("a", {
              href: "article-template.html?post=" + encodeURIComponent(post.slug),
              text: post.title
            }),
            D.DEMO_MODE && post.verified !== true ? UI.sampleBadge() : null
          ]),
          el("p", { class: "card__text", text: post.excerpt }),
          el("div", { class: "card__foot" }, [
            el("a", {
              class: "link-arrow",
              href: "article-template.html?post=" + encodeURIComponent(post.slug),
              text: "Read article"
            })
          ])
        ])
      ]));
    });
  });
})();
