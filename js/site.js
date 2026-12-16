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
})();
