"use strict";

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("forgotForm");

  if (!form) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const email = document.getElementById("email").value.trim();

    if (!AuthUI.validateEmail(email)) {
      AuthUI.showMessage("Enter a valid email address.", "error");
      return;
    }

    AuthUI.showMessage(
      "Preview only: password reset backend is not connected.",
      "info"
    );
  });
});
