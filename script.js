/* ==========================================================
   LearnNova — script.js
   General UI interactions (password visibility toggle only —
   form submission and Google login are handled in auth.js)
   ========================================================== */

document.addEventListener("DOMContentLoaded", () => {

  /* ---------------- Password Show/Hide Toggle ----------------
     Uses ONE inline <svg id="eyeIcon"> inside ONE
     <button id="togglePassword">. We swap the SVG's inner markup
     between an "open eye" and a "crossed-out eye" path. Never add
     a second icon element in the HTML — that's what causes a
     "double eye" bug.
  --------------------------------------------------------------- */
  const togglePasswordBtn = document.getElementById("togglePassword");
  const passwordInput = document.getElementById("password");
  const eyeIcon = document.getElementById("eyeIcon");

  const EYE_OPEN = `
    <path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7-11-7-11-7z"/>
    <circle cx="12" cy="12" r="3"/>
  `;

  const EYE_CLOSED = `
    <path d="M17.94 17.94A10.94 10.94 0 0 1 12 19c-7 0-11-7-11-7a18.6 18.6 0 0 1 5.06-5.94"/>
    <path d="M9.9 4.24A10.94 10.94 0 0 1 12 4c7 0 11 7 11 7a18.5 18.5 0 0 1-2.16 3.19"/>
    <path d="M14.12 14.12a3 3 0 1 1-4.24-4.24"/>
    <line x1="1" y1="1" x2="23" y2="23"/>
  `;

  if (togglePasswordBtn && passwordInput && eyeIcon) {
    let isVisible = false;

    togglePasswordBtn.addEventListener("click", () => {
      isVisible = !isVisible;

      passwordInput.setAttribute("type", isVisible ? "text" : "password");
      eyeIcon.innerHTML = isVisible ? EYE_CLOSED : EYE_OPEN;

      togglePasswordBtn.setAttribute(
        "aria-label",
        isVisible ? "Hide password" : "Show password"
      );
    });
  }

});