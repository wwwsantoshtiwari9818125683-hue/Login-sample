
"use strict";

/* =====================================
   GOLDEN GATE PRO
   Authentication Utility Module
===================================== */

const AuthUI = {

  // Validate email format
  validateEmail(email) {
    const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return pattern.test(email.trim());
  },

  // Check password confirmation
  passwordsMatch(password, confirmation) {
    return password === confirmation;
  },

  // Check password length
  validatePassword(password) {
    return typeof password === "string" &&
           password.length >= 8;
  },

  // Display user-friendly messages
  showMessage(message, type = "info") {
    const existing = document.querySelector(".auth-message");

    if (existing) {
      existing.remove();
    }

    const element = document.createElement("div");
    element.className = `auth-message ${type}`;
    element.textContent = message;
    element.setAttribute("role", "status");

    const container =
      document.querySelector(".auth-card");

    if (container) {
      container.prepend(element);
    }

    return element;
  },

  // Button loading state
  setLoading(button, loading, text = "PLEASE WAIT...") {
    if (!button) return;

    if (loading) {
      button.dataset.originalText = button.textContent;
      button.textContent = text;
      button.disabled = true;
    } else {
      button.textContent =
        button.dataset.originalText || "SUBMIT";
      button.disabled = false;
    }
  },

  // Clear form fields
  clearForm(form) {
    if (form) {
      form.reset();
    }
  }
};

window.AuthUI = AuthUI;
