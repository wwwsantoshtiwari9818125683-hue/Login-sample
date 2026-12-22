"use strict";

/* GOLDEN GATE PRO - Registration Controller */

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("registerForm");

  if (!form) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const fullName = document.getElementById("fullName").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirmPassword").value;

    const button = form.querySelector("button");

    if (!fullName) {
      AuthUI.showMessage("Please enter your full name.", "error");
      return;
    }

    if (!AuthUI.validateEmail(email)) {
      AuthUI.showMessage("Please enter a valid email address.", "error");
      return;
    }

    if (!AuthUI.validatePassword(password)) {
      AuthUI.showMessage("Password must contain at least 8 characters.", "error");
      return;
    }

    if (!AuthUI.passwordsMatch(password, confirmPassword)) {
      AuthUI.showMessage("Passwords do not match.", "error");
      return;
    }

    AuthUI.setLoading(button, true, "CREATING ACCOUNT...");

    setTimeout(() => {
      AuthUI.setLoading(button, false);

      AuthUI.showMessage(
        "Registration preview successful. Backend is not connected yet.",
        "info"
      );
    }, 700);
  });
});
