// ==========================================================
// Tomás | Barbería Tandil — Interactividad
// ==========================================================


// ===== MENÚ HAMBURGUESA (celulares) =====

// 1. Buscamos en el HTML los elementos que vamos a usar
const navToggle = document.querySelector(".nav-toggle");
const nav = document.querySelector(".nav");
const navLinks = document.querySelectorAll(".nav__list a");

// 2. Una sola función que abre o cierra el menú.
//    Tener un único lugar que cambia el estado evita errores.
function setMenuOpen(isOpen) {
  nav.classList.toggle("is-open", isOpen);
  document.body.classList.toggle("menu-open", isOpen);
  navToggle.setAttribute("aria-expanded", isOpen);
  navToggle.setAttribute("aria-label", isOpen ? "Cerrar menú" : "Abrir menú");
}

// 3. Al tocar la hamburguesa: si está abierto lo cierra, y viceversa
navToggle.addEventListener("click", () => {
  const isOpen = navToggle.getAttribute("aria-expanded") === "true";
  setMenuOpen(!isOpen);
});

// 4. Al tocar un link del menú, se cierra (y el navegador baja a la sección)
navLinks.forEach((link) => {
  link.addEventListener("click", () => setMenuOpen(false));
});

// 5. Con la tecla Escape también se cierra
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") {
    setMenuOpen(false);
  }
});

// 6. Si se agranda la ventana a tamaño compu con el menú abierto, lo cerramos
const desktopQuery = window.matchMedia("(min-width: 769px)");
desktopQuery.addEventListener("change", (event) => {
  if (event.matches) {
    setMenuOpen(false);
  }
});
