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

  // SHISHVERSE project enquiry form: service-aware Web3Forms submission.
  const enquiryForm = document.querySelector("#project-enquiry-form");
  if (enquiryForm) {
    const submitButton = enquiryForm.querySelector("button[type='submit']");
    const submitLabel = enquiryForm.querySelector(".submit-label");
    const status = document.querySelector("#enquiry-form-status");
    const serviceSelect = enquiryForm.querySelector("#enquiry-service");
    const subjectField = enquiryForm.querySelector("#enquiry-subject");
    const sourcePageField = enquiryForm.querySelector("#enquiry-source-page");
    const serviceContext = document.querySelector("#enquiry-service-context");
    const defaultLabel = submitLabel ? submitLabel.textContent : "Send project enquiry";
    const resetCaptcha = () => {
      if (window.hcaptcha && typeof window.hcaptcha.reset === "function") {
        try { window.hcaptcha.reset(); } catch (_) { /* Keep form recovery non-fatal. */ }
      }
    };

    const servicePresets = {
      "ai-data-annotation": {
        value: "ai_data_annotation",
        page: "/ai-data-annotation-services.html",
        label: "AI Data Annotation"
      },
      "llm-dataset-preparation": {
        value: "llm_dataset_preparation",
        page: "/llm-dataset-preparation.html",
        label: "LLM Dataset Preparation"
      },
      "custom-software-development": {
        value: "custom_software_development",
        page: "/custom-software-development.html",
        label: "Custom Software Development"
      },
      "ai-business-automation": {
        value: "ai_business_automation",
        page: "/ai-business-automation-services.html",
        label: "AI Business Automation"
      }
    };

    const presetsByPage = {};
    Object.keys(servicePresets).forEach((key) => {
      presetsByPage[servicePresets[key].page] = servicePresets[key];
    });

    let sameSiteReferrerPath = "";
    if (document.referrer) {
      try {
        const referrerUrl = new URL(document.referrer);
        if (referrerUrl.origin === window.location.origin) {
          sameSiteReferrerPath = referrerUrl.pathname;
        }
      } catch (_) {
        sameSiteReferrerPath = "";
      }
    }

    const requestedSlug = new URL(window.location.href).searchParams.get("service");
    const activePreset = servicePresets[requestedSlug] || presetsByPage[sameSiteReferrerPath] || null;

    if (serviceSelect && activePreset) {
      serviceSelect.value = activePreset.value;
    }
    if (sourcePageField) {
      sourcePageField.value = activePreset ? activePreset.page : (sameSiteReferrerPath || "/contact.html");
    }
    if (serviceContext && activePreset) {
      serviceContext.textContent = activePreset.label + " was preselected from the service page. You can change it below.";
      serviceContext.hidden = false;
    }

    const updateSubject = () => {
      if (!subjectField) return;
      const selectedOption = serviceSelect && serviceSelect.selectedIndex >= 0
        ? serviceSelect.options[serviceSelect.selectedIndex]
        : null;
      const selectedLabel = selectedOption && selectedOption.value
        ? selectedOption.textContent.trim()
        : "Project";
      subjectField.value = "New " + selectedLabel + " enquiry - SHISHVERSE AI";
    };

    if (serviceSelect) {
      serviceSelect.addEventListener("change", updateSubject);
    }
    updateSubject();

    let requestInFlight = false;
    enquiryForm.addEventListener("submit", async (event) => {
      event.preventDefault();
      if (requestInFlight || !enquiryForm.reportValidity()) return;

      const captchaField = enquiryForm.querySelector('textarea[name="h-captcha-response"]');
      if (!captchaField || !captchaField.value.trim()) {
        if (status) {
          status.className = "form-status is-error";
          status.textContent = captchaField
            ? "Complete the anti-spam verification before submitting your enquiry."
            : "The anti-spam verification has not loaded. Refresh this page or email shishverse.info@gmail.com.";
        }
        return;
      }
      requestInFlight = true;
      const formData = new FormData(enquiryForm);
      const selectedService = serviceSelect ? serviceSelect.value : "";
      const sourcePage = sourcePageField ? sourcePageField.value : "/contact.html";
      const controller = typeof AbortController === "function" ? new AbortController() : null;
      let timeoutId = null;

      if (submitButton) submitButton.disabled = true;
      if (submitLabel) submitLabel.textContent = "Sending enquiry...";
      enquiryForm.setAttribute("aria-busy", "true");
      if (status) {
        status.className = "form-status";
        status.textContent = "Submitting your enquiry securely. Please keep this page open.";
      }

      if (controller) {
        timeoutId = window.setTimeout(() => controller.abort(), 25000);
      }

      try {
        const requestOptions = {
          method: "POST",
          body: formData,
          headers: { Accept: "application/json" }
        };
        if (controller) requestOptions.signal = controller.signal;

        const response = await fetch(enquiryForm.action, requestOptions);
        const responseText = await response.text();
        let result = null;
        try {
          result = responseText ? JSON.parse(responseText) : null;
        } catch (_) {
          result = null;
        }

        if (!response.ok || !result || result.success !== true) {
          const submitError = new Error("The form provider did not confirm acceptance.");
          submitError.status = response.status;
          throw submitError;
        }

        enquiryForm.reset();
        resetCaptcha();
        if (serviceSelect && selectedService) serviceSelect.value = selectedService;
        if (sourcePageField) sourcePageField.value = sourcePage;
        updateSubject();

        if (status) {
          status.className = "form-status is-success";
          status.textContent = "Your enquiry was accepted by the form service for processing. We will review it and reply by email. If you do not hear from us, check Spam or Promotions, or email shishverse.info@gmail.com.";
        }
      } catch (error) {
        resetCaptcha();
        if (status) {
          status.className = "form-status is-error";
          if (error && error.name === "AbortError") {
            status.textContent = "We did not receive confirmation within 25 seconds. Your entries are still in the form. The request may have reached the provider, so check your email before trying again. You can also contact shishverse.info@gmail.com.";
          } else if (error && error.status === 429) {
            status.textContent = "The form service is temporarily rate-limiting submissions. Your entries are still in the form. Please wait before trying again, or email shishverse.info@gmail.com.";
          } else {
            status.textContent = "We could not confirm that your enquiry was accepted. Your entries are still in the form. Please try again later or email shishverse.info@gmail.com.";
          }
        }
      } finally {
        if (timeoutId !== null) window.clearTimeout(timeoutId);
        requestInFlight = false;
        enquiryForm.setAttribute("aria-busy", "false");
        if (submitButton) submitButton.disabled = false;
        if (submitLabel) submitLabel.textContent = defaultLabel;
      }
    });
  }

})();
