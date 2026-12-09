/* ==========================================================================
   Contact page — contact details, map, quote form
   ========================================================================== */
(function () {
  "use strict";
  var D = window.SITE_DATA;
  var UI = window.UI;

  UI.ready(function () {
    var el = UI.el;

    /* ------------------------------------------------------- contact list */
    var listMount = document.querySelector("[data-contact-list]");
    if (listMount) {
      var rows = [
        { label: "Phone",    value: D.contact.phone, href: UI.telHref(), icon: "☎" },
        { label: "WhatsApp", value: "Message the mill", href: UI.waHref(), external: true, icon: "✆" },
        { label: "Email",    value: D.contact.email, href: UI.mailHref("Rice enquiry"), icon: "@" },
        { label: "Address",  value: D.contact.address, icon: "⌂" },
        { label: "Hours",    value: D.contact.hours, icon: "◷" }
      ];
      rows.forEach(function (row) {
        listMount.appendChild(el("li", null, [
          el("span", { class: "contact-list__icon", "aria-hidden": "true", text: row.icon }),
          el("div", null, [
            el("div", { class: "contact-list__label", text: row.label }),
            el("div", { class: "contact-list__value" }, [
              row.href
                ? el("a", {
                    href: row.href,
                    text: row.value,
                    target: row.external ? "_blank" : null,
                    rel: row.external ? "noopener" : null
                  })
                : row.value,
              D.DEMO_MODE && D.contact.verified !== true ? UI.sampleBadge() : null
            ])
          ])
        ]));
      });
    }

    var waBtn = document.querySelector("[data-whatsapp-link]");
    if (waBtn) waBtn.setAttribute("href", UI.waHref());

    /* ---------------------------------------------------------------- map */
    var mapMount = document.querySelector("[data-contact-map]");
    if (mapMount) {
      if (D.contact.mapEmbedUrl) {
        mapMount.appendChild(el("iframe", {
          src: D.contact.mapEmbedUrl,
          title: "Map showing Usman Rice Mills location",
          loading: "lazy",
          referrerpolicy: "no-referrer-when-downgrade"
        }));
      } else {
        mapMount.appendChild(el("div", { class: "map-placeholder" }, [
          el("p", { text: "Map placeholder — a Google Maps embed will appear here once the location is confirmed." }),
          el("a", {
            class: "btn btn--outline btn--sm",
            href: D.contact.mapLink,
            target: "_blank",
            rel: "noopener",
            text: "Open in Google Maps"
          })
        ]));
      }
    }

    /* --------------------------------------------------------------- form */
    var form = document.querySelector("[data-quote-form]");
    if (!form) return;

    var statusBox = document.querySelector("[data-form-status]");
    var submitBtn = form.querySelector("[data-submit-btn]");
    var productSelect = document.getElementById("qProduct");

    D.products.items.forEach(function (p) {
      productSelect.appendChild(el("option", { value: p.name, text: p.name }));
    });

    var params = new URLSearchParams(window.location.search);
    var preProduct = params.get("product");
    if (preProduct) {
      var exists = Array.prototype.some.call(productSelect.options, function (o) { return o.value === preProduct; });
      if (!exists) productSelect.appendChild(el("option", { value: preProduct, text: preProduct }));
      productSelect.value = preProduct;
    }
    var prePacking = params.get("packing");
    if (prePacking) document.getElementById("qPacking").value = prePacking;

    if (window.location.hash === "#quote") {
      setTimeout(function () {
        var target = document.getElementById("qName");
        if (target) target.focus({ preventScroll: true });
      }, 250);
    }

    function setError(field, message) {
      var input = document.getElementById(field.id);
      var errorBox = form.querySelector('[data-error-for="' + field.id + '"]');
      if (errorBox) errorBox.textContent = message || "";
      input.setAttribute("aria-invalid", message ? "true" : "false");
      if (message) input.setAttribute("aria-describedby", "err-" + field.id);
    }

    function clearErrors() {
      form.querySelectorAll(".field-error").forEach(function (n) { n.textContent = ""; });
      form.querySelectorAll("[aria-invalid]").forEach(function (n) { n.setAttribute("aria-invalid", "false"); });
    }

    function validate() {
      clearErrors();
      var errors = [];
      var name = document.getElementById("qName");
      var phone = document.getElementById("qPhone");
      var email = document.getElementById("qEmail");
      var message = document.getElementById("qMessage");

      if (!name.value.trim()) { setError(name, "Please enter your name."); errors.push(name); }
      if (!phone.value.trim()) { setError(phone, "Please enter a phone number."); errors.push(phone); }
      if (!email.value.trim()) {
        setError(email, "Please enter an email address.");
        errors.push(email);
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.value.trim())) {
        setError(email, "Please enter a valid email address.");
        errors.push(email);
      }
      if (!message.value.trim()) { setError(message, "Please describe your requirement."); errors.push(message); }

      return errors;
    }

    function showStatus(state, content) {
      statusBox.innerHTML = "";
      statusBox.setAttribute("data-state", state);
      if (typeof content === "string") {
        statusBox.appendChild(document.createTextNode(content));
      } else {
        statusBox.appendChild(content);
      }
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var errors = validate();
      if (errors.length) {
        errors[0].focus();
        showStatus("error", "Please correct the highlighted fields and try again.");
        return;
      }

      var payload = {};
      new FormData(form).forEach(function (value, key) { payload[key] = value; });

      var summary =
        "Name: " + payload.name + "\n" +
        "Company: " + (payload.company || "-") + "\n" +
        "Phone: " + payload.phone + "\n" +
        "Email: " + payload.email + "\n" +
        "Product: " + (payload.product || "-") + "\n" +
        "Quantity: " + (payload.quantity || "-") + "\n" +
        "Packing: " + (payload.packing || "-") + "\n" +
        "Destination: " + (payload.destination || "-") + "\n\n" +
        payload.message;

      /* Endpoint configured -> real submit */
      if (D.contact.formEndpoint) {
        submitBtn.disabled = true;
        submitBtn.textContent = "Sending…";

        fetch(D.contact.formEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", "Accept": "application/json" },
          body: JSON.stringify(payload)
        })
          .then(function (res) {
            if (!res.ok) throw new Error("Request failed");
            form.reset();
            clearErrors();
            showStatus("info", "Thank you — your enquiry has been sent. The team will respond to the contact details provided.");
          })
          .catch(function () {
            showStatus("error", "The form could not be sent. Please use the email or WhatsApp option below.");
            appendFallback(summary);
          })
          .finally(function () {
            submitBtn.disabled = false;
            submitBtn.textContent = "Send enquiry";
          });
        return;
      }

      /* No endpoint -> honest message + fallback */
      showStatus("info", "Form is not connected yet. This demo does not send messages. Use email or WhatsApp to send the same details.");
      appendFallback(summary);
    });

    function appendFallback(summary) {
      var mail = el("a", {
        href: UI.mailHref("Rice enquiry — " + (document.getElementById("qProduct").value || "General"), summary),
        text: "Send by email"
      });
      var wa = el("a", {
        href: UI.waHref(summary),
        target: "_blank",
        rel: "noopener",
        text: "Send by WhatsApp"
      });
      statusBox.appendChild(document.createTextNode(" "));
      statusBox.appendChild(mail);
      statusBox.appendChild(document.createTextNode(" or "));
      statusBox.appendChild(wa);
      statusBox.appendChild(document.createTextNode("."));
    }
  });
})();
