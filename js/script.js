// ===== FORMULÁRIO DE CONTATO =====
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("formContato");
  const msgSucesso = document.getElementById("msgSucesso");

  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      msgSucesso.style.display = "block";
      form.reset();
    });
  }
});

// ===== COOKIE BANNER =====
document.addEventListener("DOMContentLoaded", () => {
  const cookieBanner = document.querySelector(".cookie-banner");
  const acceptBtn = document.getElementById("acceptCookies");

  if (acceptBtn) {
    acceptBtn.addEventListener("click", () => {
      cookieBanner.style.display = "none";
      localStorage.setItem("cookiesAccepted", "true");
    });
  }

  if (localStorage.getItem("cookiesAccepted")) {
    cookieBanner.style.display = "none";
  }
});
