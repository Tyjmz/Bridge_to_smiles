const menuToggle = document.querySelector(".menu-toggle");
const primaryNavigation = document.querySelector("#primary-navigation");
const inquiryTypeSelect = document.querySelector("#inquiry-type");
const familyInquiryFields = document.querySelector("#family-fields");
const contactForm = document.querySelector(".contact-form");
const footerYear = document.querySelector("#current-year");

if (footerYear) {
  footerYear.textContent = String(new Date().getFullYear());
}

if (menuToggle && primaryNavigation) {
  const setMenuOpen = (isOpen) => {
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute(
      "aria-label",
      isOpen ? "Close navigation menu" : "Open navigation menu",
    );
    primaryNavigation.classList.toggle("is-open", isOpen);
  };

  menuToggle.addEventListener("click", () => {
    const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
    setMenuOpen(!isExpanded);
  });

  primaryNavigation.addEventListener("click", (event) => {
    if (event.target instanceof Element && event.target.closest("a")) {
      setMenuOpen(false);
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
      setMenuOpen(false);
      menuToggle.focus();
    }
  });
}

if (inquiryTypeSelect && familyInquiryFields) {
  const updateFamilyFields = () => {
    const isFamily = inquiryTypeSelect.value === "family";
    familyInquiryFields.hidden = !isFamily;
    familyInquiryFields.querySelectorAll("input").forEach((input) => {
      input.disabled = !isFamily;
      if (!isFamily) {
        input.value = "";
      }
    });
  };

  inquiryTypeSelect.addEventListener("change", updateFamilyFields);
  contactForm?.addEventListener("reset", () => {
    // Reset values are applied after the reset event.
    setTimeout(updateFamilyFields, 0);
  });
  updateFamilyFields();
}

if (contactForm) {
  const submitButton = contactForm.querySelector(".submit-button");
  const formStatus = contactForm.querySelector("#form-status");
  let isSubmitting = false;

  contactForm.addEventListener("input", () => {
    if (!isSubmitting) {
      formStatus.textContent = "";
    }
  });

  contactForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (isSubmitting || !contactForm.reportValidity()) {
      return;
    }

    isSubmitting = true;
    const formData = new FormData(contactForm);
    const enabledControls = Array.from(contactForm.elements).filter((control) => !control.disabled);
    enabledControls.forEach((control) => {
      control.disabled = true;
    });
    submitButton.textContent = "Sending...";
    formStatus.textContent = "Sending your message...";

    let response;
    try {
      response = await fetch(contactForm.action, {
        method: "POST",
        body: formData,
        headers: { Accept: "application/json" },
      });
    } catch (error) {
      formStatus.textContent = "We couldn't send your message. Please check your connection and try again.";
    }

    enabledControls.forEach((control) => {
      control.disabled = false;
    });
    isSubmitting = false;
    submitButton.textContent = "Send Message";

    if (response && response.ok) {
      contactForm.reset();
      formStatus.textContent = "Thank you. Your message has been submitted to Bridge to Smiles.";
    } else if (response) {
      formStatus.textContent = "We couldn't send your message. Please try again.";
    }
  });
}
