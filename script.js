/* =========================================================
   Shafin Afra: Data Analyst Portfolio
   Edit the CONFIG block below to update your links.
   ========================================================= */

const CONFIG = {
  // Your professional email. Used for the contact form and the email link.
  email: "your.email@example.com",

  // Your Fiverr profile. Replace "your-username" with your real username.
  fiverr: "https://www.fiverr.com/your-username",

  github: "https://github.com/shafinafra",
  linkedin: "https://www.linkedin.com/in/shafinafra/",

  // OPTIONAL: a free form service such as Formspree (https://formspree.io).
  // Leave empty to use the email-app (mailto) method, which needs no account.
  // Example: "https://formspree.io/f/yourFormId"
  formEndpoint: ""
};

const EMAIL_PLACEHOLDER = "your.email@example.com";

/* ---------- Fill links from CONFIG ---------- */
function applyConfig() {
  document.querySelectorAll("[data-link]").forEach((el) => {
    const url = CONFIG[el.dataset.link];
    if (url) el.setAttribute("href", url);
  });

  document.querySelectorAll("[data-email-link]").forEach((el) => {
    el.setAttribute("href", "mailto:" + CONFIG.email);
  });
  document.querySelectorAll("[data-email-text]").forEach((el) => {
    el.textContent = CONFIG.email;
  });

  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
}

/* ---------- Header shadow on scroll ---------- */
function initHeader() {
  const header = document.querySelector(".site-header");
  const update = () => header.classList.toggle("is-scrolled", window.scrollY > 8);
  update();
  window.addEventListener("scroll", update, { passive: true });
}

/* ---------- Mobile navigation ---------- */
function initNav() {
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.getElementById("site-nav");

  const setOpen = (open) => {
    nav.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
  };

  toggle.addEventListener("click", () => {
    setOpen(toggle.getAttribute("aria-expanded") !== "true");
  });

  // Close after choosing a link
  nav.addEventListener("click", (e) => {
    if (e.target.closest("a")) setOpen(false);
  });

  // Close with Escape and return focus to the button
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
      setOpen(false);
      toggle.focus();
    }
  });

  // Reset when the window grows to desktop size
  window.matchMedia("(min-width: 901px)").addEventListener("change", (e) => {
    if (e.matches) setOpen(false);
  });
}

/* ---------- Highlight the current section in the nav ---------- */
function initScrollSpy() {
  const links = [...document.querySelectorAll(".site-nav ul a")];
  const sections = links
    .map((a) => document.querySelector(a.getAttribute("href")))
    .filter(Boolean);

  if (!("IntersectionObserver" in window)) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        links.forEach((a) => {
          const match = a.getAttribute("href") === "#" + entry.target.id;
          if (match) a.setAttribute("aria-current", "true");
          else a.removeAttribute("aria-current");
        });
      });
    },
    { rootMargin: "-45% 0px -50% 0px" }
  );

  sections.forEach((s) => observer.observe(s));
}

/* ---------- Project filtering ---------- */
function initFilters() {
  const buttons = document.querySelectorAll(".filter");
  const projects = document.querySelectorAll(".project");
  const status = document.getElementById("filter-status");

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;

      buttons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-pressed", String(active));
      });

      let shown = 0;
      projects.forEach((card) => {
        const tags = card.dataset.tags.split(" ");
        const visible = filter === "all" || tags.includes(filter);
        card.hidden = !visible;
        card.classList.remove("is-entering");
        if (visible) {
          shown += 1;
          // Restart the small fade-in so the change is easy to see
          void card.offsetWidth;
          card.classList.add("is-entering");
        }
      });

      status.textContent = `Showing ${shown} ${shown === 1 ? "project" : "projects"}`;
    });
  });
}

/* ---------- Contact form ---------- */
function initContactForm() {
  const form = document.getElementById("contact-form");
  const status = document.getElementById("form-status");
  const note = document.getElementById("form-note");

  const fields = {
    name: form.elements.name,
    email: form.elements.email,
    message: form.elements.message
  };

  // Explain the method in use
  if (CONFIG.formEndpoint) {
    note.textContent =
      "How this works: your message is sent securely through a free form service and delivered to my inbox.";
  }

  const isValidEmail = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

  function validate() {
    const checks = {
      name: fields.name.value.trim().length > 0,
      email: isValidEmail(fields.email.value.trim()),
      message: fields.message.value.trim().length > 0
    };

    let firstInvalid = null;
    Object.keys(checks).forEach((key) => {
      const field = fields[key];
      const error = document.getElementById(`cf-${key}-error`);
      const ok = checks[key];
      field.closest(".field").classList.toggle("has-error", !ok);
      field.setAttribute("aria-invalid", String(!ok));
      if (!ok) field.setAttribute("aria-describedby", error.id);
      else field.removeAttribute("aria-describedby");
      error.hidden = ok;
      if (!ok && !firstInvalid) firstInvalid = field;
    });

    if (firstInvalid) firstInvalid.focus();
    return !firstInvalid;
  }

  function setStatus(text, isError) {
    status.textContent = text;
    status.classList.toggle("is-error", Boolean(isError));
  }

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    setStatus("");
    if (!validate()) return;

    const name = fields.name.value.trim();
    const email = fields.email.value.trim();
    const message = fields.message.value.trim();

    // Method 1: free form service (only if you set CONFIG.formEndpoint)
    if (CONFIG.formEndpoint) {
      try {
        setStatus("Sending...");
        const res = await fetch(CONFIG.formEndpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({ name, email, message })
        });
        if (!res.ok) throw new Error("Request failed");
        form.reset();
        setStatus("Message sent. I'll reply to " + email + " soon.");
      } catch (err) {
        setStatus("The message could not be sent. Please email me directly at " + CONFIG.email + ".", true);
      }
      return;
    }

    // Method 2 (default): open the visitor's email app with the message filled in
    if (CONFIG.email === EMAIL_PLACEHOLDER) {
      setStatus("This form isn't connected to an email address yet. Set CONFIG.email in js/script.js.", true);
      return;
    }

    const subject = "Portfolio enquiry from " + name;
    const body = message + "\n\n" + name + "\n" + email;
    window.location.href =
      "mailto:" + CONFIG.email +
      "?subject=" + encodeURIComponent(subject) +
      "&body=" + encodeURIComponent(body);

    setStatus("Your email app should open with the message ready. If nothing happens, email me at " + CONFIG.email + ".");
  });

  // Clear a field's error as soon as the visitor starts fixing it
  Object.entries(fields).forEach(([key, field]) => {
    field.addEventListener("input", () => {
      field.closest(".field").classList.remove("has-error");
      field.removeAttribute("aria-invalid");
      document.getElementById(`cf-${key}-error`).hidden = true;
    });
  });
}

/* ---------- Start ---------- */
document.addEventListener("DOMContentLoaded", () => {
  applyConfig();
  initHeader();
  initNav();
  initScrollSpy();
  initFilters();
  initContactForm();
});
