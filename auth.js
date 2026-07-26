/* ==========================================================
   LearnNova — auth.js
   Login page authentication logic (Email + Google)
   ========================================================== */

import {
  auth,
  googleProvider,
  setPersistence,
  browserLocalPersistence,
  browserSessionPersistence,
  signInWithEmailAndPassword,
  signInWithPopup
} from "./firebase.js";

document.addEventListener("DOMContentLoaded", () => {

  const loginForm = document.getElementById("loginForm");
  const emailInput = document.getElementById("email");
  const passwordInput = document.getElementById("password");
  const rememberMe = document.getElementById("rememberMe");
  const emailError = document.getElementById("emailError");
  const passwordError = document.getElementById("passwordError");
  const loginBtn = document.getElementById("loginBtn");
  const googleBtn = document.getElementById("googleLoginBtn");

  const REDIRECT_AFTER_LOGIN = "dashboard.html";

  function friendlyError(error) {
    switch (error.code) {
      case "auth/invalid-email":
        return "That email address looks invalid.";
      case "auth/user-not-found":
        return "No account found with that email.";
      case "auth/wrong-password":
      case "auth/invalid-credential":
        return "Incorrect email or password.";
      case "auth/too-many-requests":
        return "Too many attempts. Please try again later.";
      case "auth/popup-closed-by-user":
        return "Google sign-in was closed before completing.";
      default:
        return "Something went wrong. Please try again.";
    }
  }

  /* ---------------- Email + Password Login ---------------- */
  if (loginForm) {
    loginForm.addEventListener("submit", async (e) => {
      e.preventDefault();

      emailError.textContent = "";
      passwordError.textContent = "";

      const email = emailInput.value.trim();
      const password = passwordInput.value;

      if (!email || !password) {
        if (!email) emailError.textContent = "Email is required";
        if (!password) passwordError.textContent = "Password is required";
        return;
      }

      loginBtn.classList.add("loading");
      loginBtn.disabled = true;

      try {
        // Stay signed in (Remember Me) vs. session-only persistence
        await setPersistence(
          auth,
          rememberMe.checked ? browserLocalPersistence : browserSessionPersistence
        );

        await signInWithEmailAndPassword(auth, email, password);

        window.location.href = REDIRECT_AFTER_LOGIN;
      } catch (error) {
        console.error("Login error:", error);
        passwordError.textContent = friendlyError(error);
      } finally {
        loginBtn.classList.remove("loading");
        loginBtn.disabled = false;
      }
    });
  }

  /* ---------------- Google Login ---------------- */
  if (googleBtn) {
    googleBtn.addEventListener("click", async () => {
      googleBtn.disabled = true;

      try {
        await setPersistence(auth, browserLocalPersistence);
        await signInWithPopup(auth, googleProvider);
        window.location.href = REDIRECT_AFTER_LOGIN;
      } catch (error) {
        console.error("Google login error:", error);
        alert(friendlyError(error));
      } finally {
        googleBtn.disabled = false;
      }
    });
  }

});