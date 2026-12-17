(() => {
  const toggle = document.querySelector(".nav-toggle");
  const header = document.querySelector(".site-header");
  if (toggle) {
    toggle.addEventListener("click", () => {
      const open = document.body.classList.toggle("nav-open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
    });
    document.querySelectorAll(".nav a").forEach((a) => {
      a.addEventListener("click", () => {
        document.body.classList.remove("nav-open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }
  if (header) {
    document.addEventListener("click", (e) => {
      if (document.body.classList.contains("nav-open") && !header.contains(e.target)) {
        document.body.classList.remove("nav-open");
        if (toggle) toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  const links = document.querySelectorAll(".policy .langs a");
  if (links.length) {
    const sync = () => {
      const h = location.hash;
      const en = h === "#en" || h === "#template" || /-en$/.test(h);
      links[0].setAttribute("aria-current", en ? "false" : "true");
      links[1].setAttribute("aria-current", en ? "true" : "false");
    };
    window.addEventListener("hashchange", sync);
    sync();
  }

  const EMAIL_USER = "Lunacode.dev";
  const EMAIL_DOMAIN = "proton.me";
  document.querySelectorAll(".email-obf").forEach((el) => {
    const addr = EMAIL_USER + "@" + EMAIL_DOMAIN;
    const a = document.createElement("a");
    a.href = "mailto:" + addr;
    a.textContent = addr;
    el.replaceChildren(a);
  });

  const form = document.querySelector("[data-contact-form]");
  if (form) {
    const cfg = window.LUNACODE_CONFIG || {};
    const key = (cfg.web3formsAccessKey || "").trim();
    const unset = !key || key === "WEB3FORMS_ACCESS_KEY";
    const inactive = form.querySelector(".form-inactive");
    const status = form.querySelector(".form-status");
    const submit = form.querySelector("[type=submit]");
    if (unset) {
      if (inactive) inactive.hidden = false;
      if (submit) submit.disabled = true;
      form.addEventListener("submit", (e) => e.preventDefault());
    } else {
      if (inactive) inactive.hidden = true;
      form.addEventListener("submit", async (e) => {
        e.preventDefault();
        const hp = form.querySelector("[name=botcheck]");
        if (hp && hp.value) {
          if (status) {
            status.dataset.state = "ok";
            status.textContent = form.dataset.ok || "";
          }
          form.reset();
          return;
        }
        if (submit) submit.disabled = true;
        if (status) {
          status.dataset.state = "wait";
          status.textContent = form.dataset.wait || "";
        }
        const payload = {
          access_key: key,
          name: form.name.value,
          email: form.email.value,
          message: form.message.value,
          subject: form.dataset.subject || "Message from lunacode.app",
          from_name: "Lunacode website",
          botcheck: ""
        };
        try {
          const res = await fetch("https://api.web3forms.com/submit", {
            method: "POST",
            headers: { "Content-Type": "application/json", Accept: "application/json" },
            body: JSON.stringify(payload)
          });
          const data = await res.json().catch(() => ({}));
          if (!res.ok || data.success === false) {
            throw new Error(data.message || "error");
          }
          if (status) {
            status.dataset.state = "ok";
            status.textContent = form.dataset.ok || "";
          }
          form.reset();
        } catch (err) {
          if (status) {
            status.dataset.state = "error";
            status.textContent = form.dataset.error || "";
          }
        } finally {
          if (submit) submit.disabled = false;
        }
      });
    }
  }
  // Theme toggle (light / dark), remembered in localStorage
  const themeBtn = document.querySelector(".theme-toggle");
  if (themeBtn) {
    const rootEl = document.documentElement;
    const en = (rootEl.getAttribute("lang") || "fr").toLowerCase().startsWith("en");
    const label = (t) => (t === "light" ? themeBtn.dataset.dark : themeBtn.dataset.light) || (t === "light"
      ? (en ? "Switch to dark theme" : "Passer au thème sombre")
      : (en ? "Switch to light theme" : "Passer au thème clair"));
    const syncTheme = () => {
      const t = rootEl.getAttribute("data-theme") === "light" ? "light" : "dark";
      themeBtn.setAttribute("aria-label", label(t));
      themeBtn.setAttribute("title", label(t));
      const meta = document.querySelector('meta[name="theme-color"]');
      if (meta) meta.setAttribute("content", t === "light" ? "#f7f2e8" : "#07090f");
    };
    themeBtn.addEventListener("click", () => {
      const next = rootEl.getAttribute("data-theme") === "light" ? "dark" : "light";
      rootEl.setAttribute("data-theme", next);
      try { localStorage.setItem("lunacode-theme", next); } catch (e) {}
      syncTheme();
    });
    if (window.matchMedia) {
      const mq = window.matchMedia("(prefers-color-scheme: light)");
      const onChange = (e) => {
        let saved = null;
        try { saved = localStorage.getItem("lunacode-theme"); } catch (err) {}
        if (saved !== "light" && saved !== "dark") {
          rootEl.setAttribute("data-theme", e.matches ? "light" : "dark");
          syncTheme();
        }
      };
      if (mq.addEventListener) mq.addEventListener("change", onChange);
    }
    syncTheme();
  }

  // Grid / list view for the app cards, remembered in localStorage
  const viewBtns = document.querySelectorAll(".view-btn[data-view]");
  if (viewBtns.length) {
    const rootEl = document.documentElement;
    const applyView = (v) => {
      if (v === "list") rootEl.setAttribute("data-view", "list");
      else rootEl.removeAttribute("data-view");
      viewBtns.forEach((b) => b.setAttribute("aria-pressed", (b.dataset.view === "list") === (v === "list") ? "true" : "false"));
    };
    viewBtns.forEach((b) => b.addEventListener("click", () => {
      const v = b.dataset.view === "list" ? "list" : "grid";
      applyView(v);
      try { localStorage.setItem("lunacode-apps-view", v); } catch (e) {}
    }));
    applyView(rootEl.getAttribute("data-view") === "list" ? "list" : "grid");
  }
  // Language switcher (<details>): close on outside click or Escape
  const langSwitch = document.querySelector(".lang-switch");
  if (langSwitch) {
    document.addEventListener("click", (e) => {
      if (langSwitch.open && !langSwitch.contains(e.target)) langSwitch.open = false;
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && langSwitch.open) {
        langSwitch.open = false;
        const sm = langSwitch.querySelector("summary");
        if (sm) sm.focus();
      }
    });
    const closeMenuIfOpen = () => {
      if (langSwitch.open && document.body.classList.contains("nav-open")) {
        document.body.classList.remove("nav-open");
        const t = document.querySelector(".nav-toggle");
        if (t) t.setAttribute("aria-expanded", "false");
      }
    };
    langSwitch.addEventListener("toggle", closeMenuIfOpen);
    langSwitch.querySelector("summary").addEventListener("click", () => setTimeout(closeMenuIfOpen, 0));
    // Remember the language picked in the switcher (read by the lang-auto script on French pages)
    langSwitch.querySelectorAll("a[hreflang]").forEach((a) => { // lunacode-lang-save
      a.addEventListener("click", () => {
        try { localStorage.setItem("lang", a.getAttribute("hreflang")); } catch (e) {}
      });
    });
  }
})();
