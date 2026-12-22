
"use strict";

const GoldenGate = {
  config: {
    appName: "GOLDEN GATE PRO",
    version: "1.0.0"
  },

  init() {
    this.renderLogin();
    this.bindEvents();
  },

  renderLogin() {
    const app = document.getElementById("app");

    app.innerHTML = `
      <main class="auth-layout">

        <section class="auth-brand">
          <div class="brand-symbol">✦</div>
          <h1>GOLDEN GATE</h1>
          <span>PREMIUM AUTHENTICATION</span>
        </section>

        <section class="auth-card">

          <div class="card-heading">
            <span class="eyebrow">WELCOME BACK</span>
            <h2>Sign In</h2>
            <p>Access your personal account securely.</p>
          </div>

          <form id="loginForm">

            <div class="form-group">
              <label for="email">Email Address</label>
              <input
                id="email"
                type="email"
                placeholder="name@example.com"
                autocomplete="email"
                required
              >
            </div>

            <div class="form-group">
              <label for="password">Password</label>
              <input
                id="password"
                type="password"
                placeholder="Enter your password"
                autocomplete="current-password"
                required
              >
            </div>

            <div class="form-options">
              <label class="remember">
                <input type="checkbox" id="remember">
                Remember me
              </label>

              <a href="forgot-password.html">
                Forgot password?
              </a>
            </div>

            <button type="submit" class="login-button">
              SIGN IN <span>→</span>
            </button>

          </form>

          <div class="separator">
            <span>NEW TO GOLDEN GATE?</span>
          </div>

          <a href="register.html" class="register-link">
            Create an Account
          </a>

          <div class="security-note">
            ✦ YOUR SECURITY MATTERS
          </div>

        </section>

        <footer class="auth-footer">
          © 2026 GOLDEN GATE PRO · DEVELOPED BY AADARSH JI
        </footer>

      </main>
    `;
  },

  bindEvents() {
    const form = document.getElementById("loginForm");

    form.addEventListener("submit", (event) => {
      event.preventDefault();

      alert(
        "Frontend preview only. Backend authentication is not connected yet."
      );
    });
  }
};

document.addEventListener("DOMContentLoaded", () => {
  GoldenGate.init();
});
