(function () {
  "use strict";

  var CONTACT_EMAIL = "consult@careplannersmi.com";
  var CONTACT_PHONE = "(586) 310-3200";
  var CONTACT_HOURS = "Monday through Friday, 9 a.m. to 6 p.m.";
  var CONTACT_TEL = "tel:+15863103200";
  var DESKTOP = window.matchMedia("(min-width: 1100px)");

  // ---------- Mobile menu ----------
  var body = document.body;
  var header = document.querySelector(".site-header");
  var toggle = document.querySelector(".nav-toggle");
  var subToggles = Array.prototype.slice.call(document.querySelectorAll(".nav-sub-toggle"));

  function setNav(open) {
    if (!toggle) return;
    if (open) {
      document.documentElement.style.setProperty("--nav-top", header.getBoundingClientRect().bottom + "px");
    }
    body.classList.toggle("nav-open", open);
    body.style.overflow = open ? "hidden" : "";
    toggle.setAttribute("aria-expanded", String(open));
    var label = toggle.querySelector(".label");
    if (label) label.textContent = open ? "Close" : "Menu";
    updateHeader();
  }

  // ---------- Header: transparent over the photo, solid once scrolled ----------
  var callBar = document.querySelector(".call-bar");
  var hasHero = body.classList.contains("has-hero");
  function updateHeader() {
    var y = window.scrollY || window.pageYOffset;
    if (header) header.classList.toggle("is-solid", y > 40 || body.classList.contains("nav-open"));
    if (callBar) callBar.classList.toggle("is-visible", !hasHero || y > 420);
  }
  window.addEventListener("scroll", updateHeader, { passive: true });
  updateHeader();

  function closeSubs(except) {
    subToggles.forEach(function (btn) {
      if (btn !== except) btn.setAttribute("aria-expanded", "false");
    });
  }

  if (toggle) {
    toggle.addEventListener("click", function () {
      setNav(!body.classList.contains("nav-open"));
    });
  }

  subToggles.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var open = btn.getAttribute("aria-expanded") === "true";
      closeSubs(btn);
      btn.setAttribute("aria-expanded", String(!open));
    });
  });

  document.addEventListener("keydown", function (e) {
    if (e.key !== "Escape") return;
    var expanded = subToggles.filter(function (b) { return b.getAttribute("aria-expanded") === "true"; });
    if (expanded.length) {
      closeSubs();
      expanded[0].focus();
    } else if (body.classList.contains("nav-open")) {
      setNav(false);
      toggle.focus();
    }
  });

  document.addEventListener("click", function (e) {
    if (DESKTOP.matches && !e.target.closest(".has-sub")) closeSubs();
  });

  // Same-page anchor links inside the mobile menu should close it.
  document.querySelectorAll(".site-nav a").forEach(function (a) {
    a.addEventListener("click", function () { setNav(false); closeSubs(); });
  });

  function onBreakpoint() {
    if (DESKTOP.matches) setNav(false);
    closeSubs();
  }
  if (DESKTOP.addEventListener) DESKTOP.addEventListener("change", onBreakpoint);
  else if (DESKTOP.addListener) DESKTOP.addListener(onBreakpoint);

  // ---------- Footer year ----------
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = String(new Date().getFullYear());
  });

  // ---------- Reveal sections as they scroll into view ----------
  var reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("is-visible"); });
  }

  // ---------- Senior living options (tabs) ----------
  document.querySelectorAll("[data-tabs]").forEach(function (box) {
    var tabs = Array.prototype.slice.call(box.querySelectorAll('[role="tab"]'));
    var panels = tabs.map(function (t) { return document.getElementById(t.getAttribute("aria-controls")); });
    function select(i, focus) {
      tabs.forEach(function (t, j) {
        var on = i === j;
        t.setAttribute("aria-selected", String(on));
        t.tabIndex = on ? 0 : -1;
        panels[j].hidden = !on;
        if (on) {
          panels[j].classList.remove("is-entering");
          void panels[j].offsetWidth;
          panels[j].classList.add("is-entering");
        }
      });
      if (focus) tabs[i].focus();
    }
    tabs.forEach(function (t, i) {
      t.addEventListener("click", function () { select(i, false); });
      t.addEventListener("keydown", function (e) {
        var n = tabs.length, next = null;
        if (e.key === "ArrowRight") next = (i + 1) % n;
        else if (e.key === "ArrowLeft") next = (i - 1 + n) % n;
        else if (e.key === "Home") next = 0;
        else if (e.key === "End") next = n - 1;
        if (next !== null) { e.preventDefault(); select(next, true); }
      });
    });
    box.classList.add("tabs-ready");
    select(0, false);
  });

  // ---------- Testimonial slider ----------
  document.querySelectorAll("[data-slider]").forEach(function (slider) {
    var slides = Array.prototype.slice.call(slider.querySelectorAll(".slide"));
    var dots = Array.prototype.slice.call(slider.querySelectorAll("[data-go]"));
    var current = 0;
    function show(i) {
      current = (i + slides.length) % slides.length;
      slides.forEach(function (s, j) {
        var on = j === current;
        s.setAttribute("aria-hidden", String(!on));
        s.querySelectorAll("a").forEach(function (a) { a.tabIndex = on ? 0 : -1; });
      });
      dots.forEach(function (d, j) { d.setAttribute("aria-current", String(j === current)); });
    }
    slider.querySelector("[data-prev]").addEventListener("click", function () { show(current - 1); });
    slider.querySelector("[data-next]").addEventListener("click", function () { show(current + 1); });
    dots.forEach(function (d) { d.addEventListener("click", function () { show(Number(d.getAttribute("data-go"))); }); });
    slider.classList.add("slides-ready");
    show(0);
  });

  // ---------- Consultation form ----------
  var form = document.getElementById("consult-form");
  if (!form) return;

  var statusEl = document.getElementById("form-status");
  var submitBtn = form.querySelector('button[type="submit"]');
  var submitHtml = submitBtn.innerHTML;
  var fields = {
    name: form.elements.name,
    phone: form.elements.phone,
    email: form.elements.email,
    topic: form.elements.topic,
    message: form.elements.message
  };

  var TOPICS = {
    housing: "Senior housing help",
    consulting: "Business consulting",
    peek: "Peek Series video",
    partner: "Partnership / community resource"
  };
  var requested = new URLSearchParams(window.location.search).get("topic");
  if (requested && TOPICS[requested]) fields.topic.value = TOPICS[requested];

  function setError(input, message) {
    var errEl = document.getElementById("e-" + input.name);
    if (message) {
      input.setAttribute("aria-invalid", "true");
      if (errEl) errEl.textContent = message;
    } else {
      input.removeAttribute("aria-invalid");
      if (errEl) errEl.textContent = "";
    }
  }

  function validate() {
    var ok = true;
    var name = fields.name.value.trim();
    var phone = fields.phone.value.trim();
    var email = fields.email.value.trim();
    var digits = phone.replace(/\D/g, "");

    setError(fields.name, name ? "" : "Please enter your name.");
    if (!name) ok = false;

    setError(fields.phone, "");
    setError(fields.email, "");
    if (!phone && !email) {
      setError(fields.phone, "Please enter a phone number or an email.");
      setError(fields.email, "Please enter an email or a phone number.");
      ok = false;
    }
    if (phone && (digits.length < 10 || digits.length > 11)) {
      setError(fields.phone, "Please enter a 10-digit phone number.");
      ok = false;
    }
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError(fields.email, "Please enter a valid email address.");
      ok = false;
    }

    if (!ok) {
      var firstBad = form.querySelector('[aria-invalid="true"]');
      if (firstBad) firstBad.focus();
    }
    return ok;
  }

  ["name", "phone", "email"].forEach(function (key) {
    fields[key].addEventListener("input", function () {
      if (fields[key].getAttribute("aria-invalid") === "true") validate();
    });
  });

  function showStatus(kind, title, html) {
    statusEl.className = "form-status is-visible " + kind;
    statusEl.innerHTML = "<strong>" + title + "</strong>" + html;
    statusEl.focus();
  }

  function summaryLines() {
    return [
      "Name: " + fields.name.value.trim(),
      "Phone: " + (fields.phone.value.trim() || "(not provided)"),
      "Email: " + (fields.email.value.trim() || "(not provided)"),
      "Looking for: " + fields.topic.value,
      "",
      fields.message.value.trim() || "(no message)"
    ];
  }

  function openEmailDraft() {
    var subject = "Free consultation request - " + fields.topic.value;
    var href = "mailto:" + CONTACT_EMAIL +
      "?subject=" + encodeURIComponent(subject) +
      "&body=" + encodeURIComponent(summaryLines().join("\n"));
    var a = document.createElement("a");
    a.href = href;
    a.style.display = "none";
    document.body.appendChild(a);
    a.click();
    a.remove();
    showStatus("success", "Almost done!",
      "Your email app should open with your request filled in. Just press <em>Send</em>. " +
      "If it didn&rsquo;t open, email us at <a href=\"mailto:" + CONTACT_EMAIL + "\">" + CONTACT_EMAIL +
      "</a> or call <a href=\"" + CONTACT_TEL + "\">" + CONTACT_PHONE + "</a>, " + CONTACT_HOURS);
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (!validate()) return;

    // Spam bots fill the hidden field; pretend success and send nothing.
    if (form.elements["bot-field"] && form.elements["bot-field"].value) {
      showStatus("success", "Thank you!", "We&rsquo;ll be in touch soon.");
      form.reset();
      return;
    }

    var endpoint = (form.getAttribute("data-endpoint") || "").trim();
    if (!endpoint) {
      openEmailDraft();
      return;
    }

    submitBtn.disabled = true;
    submitBtn.textContent = "Sending…";
    var payload = new URLSearchParams(new FormData(form)).toString();

    fetch(endpoint, {
      method: "POST",
      headers: { "Accept": "application/json", "Content-Type": "application/x-www-form-urlencoded" },
      body: payload
    })
      .then(function (res) {
        if (!res.ok) throw new Error("HTTP " + res.status);
        form.reset();
        showStatus("success", "Thank you! Your request was sent.",
          "A member of our team will reach out during business hours. Need us sooner? Call <a href=\"" + CONTACT_TEL + "\">" +
          CONTACT_PHONE + "</a>, " + CONTACT_HOURS);
      })
      .catch(function () {
        showStatus("error", "Sorry, your request didn&rsquo;t go through.",
          "Please call us at <a href=\"" + CONTACT_TEL + "\">" + CONTACT_PHONE + "</a> or email <a href=\"mailto:" +
          CONTACT_EMAIL + "\">" + CONTACT_EMAIL + "</a>. Our office is open " + CONTACT_HOURS);
      })
      .then(function () {
        submitBtn.disabled = false;
        submitBtn.innerHTML = submitHtml;
      });
  });
})();
