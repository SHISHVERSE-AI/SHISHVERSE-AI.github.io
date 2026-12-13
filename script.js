"use strict";

(() => {
  const menuButton = document.querySelector(".menu-toggle");
  const navigation = document.querySelector("#primary-nav");

  if (menuButton && navigation) {
    const closeMenu = () => {
      menuButton.setAttribute("aria-expanded", "false");
      menuButton.setAttribute("aria-label", "Open navigation");
      navigation.classList.remove("is-open");
    };

    menuButton.addEventListener("click", () => {
      const open = menuButton.getAttribute("aria-expanded") === "true";
      menuButton.setAttribute("aria-expanded", String(!open));
      menuButton.setAttribute("aria-label", open ? "Open navigation" : "Close navigation");
      navigation.classList.toggle("is-open", !open);
    });

    navigation.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        closeMenu();
        menuButton.focus();
      }
    });
    window.addEventListener("resize", () => {
      if (window.matchMedia("(min-width: 721px)").matches) closeMenu();
    });
  }

  const year = document.querySelector("#year");
  if (year) year.textContent = String(new Date().getFullYear());

  // SHISHVERSE project enquiry form: submit directly to the configured email through Web3Forms.
  const enquiryForm = document.querySelector("#project-enquiry-form");
  if (enquiryForm) {
    const submitButton = enquiryForm.querySelector("button[type='submit']");
    const submitLabel = enquiryForm.querySelector(".submit-label");
    const status = document.querySelector("#enquiry-form-status");
    const defaultLabel = submitLabel ? submitLabel.textContent : "Send project enquiry";

    enquiryForm.addEventListener("submit", async (event) => {
      event.preventDefault();
      if (!enquiryForm.reportValidity()) return;

      const formData = new FormData(enquiryForm);
      if (submitButton) submitButton.disabled = true;
      if (submitLabel) submitLabel.textContent = "Sending enquiry...";
      if (status) {
        status.className = "form-status";
        status.textContent = "Sending your enquiry securely...";
      }

      try {
        const response = await fetch(enquiryForm.action, {
          method: "POST",
          body: formData,
          headers: { Accept: "application/json" }
        });
        let result = {};
        try { result = await response.json(); } catch (_) { result = {}; }
        if (!response.ok || result.success !== true) {
          const message = result.message || (result.body && result.body.message) || "The enquiry could not be sent.";
          throw new Error(message);
        }
        enquiryForm.reset();
        if (status) {
          status.className = "form-status is-success";
          status.textContent = "Thank you. Your enquiry has been sent to SHISHVERSE. We will review it and reply to the email address you provided.";
        }
      } catch (error) {
        if (status) {
          status.className = "form-status is-error";
          status.textContent = "We could not send your enquiry right now. Please try again or email shishverse.info@gmail.com directly.";
        }
      } finally {
        if (submitButton) submitButton.disabled = false;
        if (submitLabel) submitLabel.textContent = defaultLabel;
      }
    });
  }
})();
