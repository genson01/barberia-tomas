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


// ===== EFECTO TIJERA EN LA PORTADA =====
// El JS solo CALCULA cuánto scrolleaste y lo pasa al CSS como
// variables (--cut, --split, --blade). El CSS se encarga de DIBUJAR.

const cut = document.querySelector(".cut");

// Respetamos a quien configuró su sistema para "reducir movimiento"
// (por ejemplo, personas a las que las animaciones les marean).
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (cut && !prefersReducedMotion) {
  setupScissorsEffect();
}

function setupScissorsEffect() {
  // 1. Duplicamos el hero: el original es la mitad izquierda,
  //    la copia es la mitad derecha.
  const hero = cut.querySelector(".hero");
  const heroCopy = hero.cloneNode(true);

  heroCopy.removeAttribute("id");                  // un id no se puede repetir
  heroCopy.setAttribute("aria-hidden", "true");    // los lectores de pantalla la ignoran
  heroCopy.querySelectorAll("a").forEach((link) => {
    link.tabIndex = -1;                            // el Tab del teclado la saltea
  });

  hero.classList.add("cut__half", "cut__half--left");
  heroCopy.classList.add("cut__half", "cut__half--right");
  hero.after(heroCopy);

  // 2. Activamos los estilos del efecto (sin esta clase, el hero se ve normal)
  cut.classList.add("cut--active");

  // 3. En cada scroll calculamos el progreso y actualizamos las variables.
  //    requestAnimationFrame hace que se calcule como máximo una vez por
  //    cuadro de pantalla, así la animación es fluida.
  let isScheduled = false;

  window.addEventListener("scroll", () => {
    if (!isScheduled) {
      isScheduled = true;
      requestAnimationFrame(() => {
        updateScissors();
        isScheduled = false;
      });
    }
  }, { passive: true });

  window.addEventListener("resize", updateScissors);
  updateScissors();
}

function updateScissors() {
  // Cuánto se puede scrollear dentro del escenario
  const scrollRange = cut.offsetHeight - window.innerHeight;
  // Cuánto ya scrolleamos dentro de él (0 = arriba de todo, 1 = terminó)
  const progress = clamp(-cut.getBoundingClientRect().top / scrollRange);

  // Fase 1 (0% → 45%): la tijera baja cortando
  const cutProgress = clamp(progress / 0.45);
  // Fase 2 (45% → 100%): las mitades se separan
  const splitProgress = easeInOut(clamp((progress - 0.45) / 0.55));

  // Ángulo de las hojas: mientras corta, se abren y cierran ("mastica");
  // cuando se separan las mitades, se abre del todo.
  const bladeAngle = splitProgress > 0
    ? splitProgress * 30
    : Math.abs(Math.sin(cutProgress * Math.PI * 6)) * 14;

  cut.style.setProperty("--cut", cutProgress);
  cut.style.setProperty("--split", splitProgress);
  cut.style.setProperty("--blade", `${bladeAngle}deg`);
}

// Limita un número entre 0 y 1
function clamp(value) {
  return Math.min(Math.max(value, 0), 1);
}

// Curva de aceleración: arranca suave, acelera y frena suave
function easeInOut(t) {
  return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
}
