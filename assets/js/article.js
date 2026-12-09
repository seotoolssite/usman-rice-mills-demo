/* ==========================================================================
   Article template — reads ?post=slug
   ========================================================================== */
(function () {
  "use strict";
  var D = window.SITE_DATA;
  var UI = window.UI;

  UI.ready(function () {
    var el = UI.el;

    var head = document.querySelector("[data-article-head]");
    var body = document.querySelector("[data-article-body]");
    if (!head || !body) return;

    var params = new URLSearchParams(window.location.search);
    var slug = params.get("post");
    var post = D.blog.filter(function (p) { return p.slug === slug; })[0] || D.blog[0];

    document.title = post.title + " | Usman Rice Mills";
    var metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute("content", post.excerpt);

    var bc = document.querySelector("[data-breadcrumbs] ol");
    if (bc) bc.appendChild(el("li", null, [el("span", { "aria-current": "page", text: post.title })]));

    head.appendChild(el("p", { class: "eyebrow" }, [post.category]));
    head.appendChild(el("h1", { class: "page-title" }, [
      post.title,
      D.DEMO_MODE && post.verified !== true ? UI.sampleBadge() : null
    ]));
    head.appendChild(el("p", { class: "lead", text: post.excerpt }));
    head.appendChild(el("div", { class: "blog-meta", style: "margin-top:1.1rem;" }, [
      el("span", { text: post.date }),
      el("span", { text: post.readTime })
    ]));

    post.body.forEach(function (block) {
      if (block.type === "h2") body.appendChild(el("h2", { text: block.text }));
      else body.appendChild(el("p", { text: block.text }));
    });

    body.appendChild(el("p", { class: "small muted", style: "margin-top:2rem;" }, [
      "This article is demonstration content for the website. It is general industry information and does not state the specifications or capabilities of any particular mill."
    ]));
  });
})();
