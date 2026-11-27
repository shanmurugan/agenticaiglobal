document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".nav");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
      toggle.textContent = open ? "×" : "☰";
    });
    nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
      nav.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.textContent = "☰";
    }));
  }
  document.querySelectorAll("[data-year]").forEach((el) => { el.textContent = new Date().getFullYear(); });
  const form = document.querySelector("#contact-form");
  if (form) {
    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      if (!form.reportValidity()) return;
      const status = document.querySelector("#form-status");
      const button = form.querySelector("button[type=submit]");
      const recipient = form.dataset.recipient;
      const data = new FormData(form);
      data.append("_subject", "Website enquiry: " + data.get("topic"));
      data.append("_replyto", data.get("email"));
      data.append("_captcha", "false");
      button.disabled = true;
      status.textContent = "Sending your enquiry...";
      try {
        const response = await fetch("https://formsubmit.co/ajax/" + recipient, {
          method: "POST",
          headers: { Accept: "application/json" },
          body: data
        });
        const result = await response.json();
        if (!response.ok || String(result.success) === "false") throw new Error("send failed");
        form.reset();
        status.textContent = "Thank you. Your enquiry has been sent and our team will respond shortly.";
      } catch (error) {
        status.textContent = "Sorry, we could not send your enquiry. Please email us directly at " + recipient + ".";
      } finally {
        button.disabled = false;
      }
    });
  }
});
