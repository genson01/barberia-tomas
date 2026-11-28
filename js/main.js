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

  // Cuando la portada empieza a abrirse, aparecen los Servicios de abajo
  if (splitProgress > 0.35) {
    revealServices();
  }
}

// Limita un número entre 0 y 1
function clamp(value) {
  return Math.min(Math.max(value, 0), 1);
}

// Curva de aceleración: arranca suave, acelera y frena suave
function easeInOut(t) {
  return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
}


// ===== LIGHTBOX DE LA GALERÍA =====

const galleryButtons = document.querySelectorAll(".gallery__open");
const lightbox = document.querySelector(".lightbox");
const lightboxImg = lightbox.querySelector(".lightbox__img");
const lightboxCaption = lightbox.querySelector(".lightbox__caption");
const lightboxCounter = lightbox.querySelector(".lightbox__counter");

let currentIndex = 0;   // qué foto se está mostrando (0 = la primera)

// Muestra la foto número "index" dentro del lightbox
function showPhoto(index) {
  const total = galleryButtons.length;
  // El % hace que sea circular: después de la última vuelve a la primera,
  // y antes de la primera va a la última.
  currentIndex = (index + total) % total;

  const photo = galleryButtons[currentIndex].querySelector("img");
  lightboxImg.src = photo.src;
  lightboxImg.alt = photo.alt;
  lightboxCaption.textContent = photo.alt;
  lightboxCounter.textContent = `${currentIndex + 1} / ${total}`;

  // Reinicia la animación de entrada en cada cambio de foto
  lightboxImg.style.animation = "none";
  lightboxImg.offsetHeight;           // fuerza al navegador a "registrar" el cambio
  lightboxImg.style.animation = "";
}

// 1. Al tocar una foto de la galería: se abre en esa foto
galleryButtons.forEach((button, index) => {
  button.addEventListener("click", () => {
    showPhoto(index);
    lightbox.showModal();             // abre el <dialog> como ventana modal
  });
});

// 2. Botones de cerrar, anterior y siguiente
lightbox.querySelector(".lightbox__close").addEventListener("click", () => lightbox.close());
lightbox.querySelector(".lightbox__prev").addEventListener("click", () => showPhoto(currentIndex - 1));
lightbox.querySelector(".lightbox__next").addEventListener("click", () => showPhoto(currentIndex + 1));

// 3. Tocar el fondo oscuro (fuera de la foto y los botones) también cierra
lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) {
    lightbox.close();
  }
});

// 4. Flechas del teclado (Escape ya lo maneja el <dialog> solo)
lightbox.addEventListener("keydown", (event) => {
  if (event.key === "ArrowLeft") showPhoto(currentIndex - 1);
  if (event.key === "ArrowRight") showPhoto(currentIndex + 1);
});

// 5. Deslizar con el dedo en el celular
let touchStartX = 0;

lightbox.addEventListener("touchstart", (event) => {
  touchStartX = event.touches[0].clientX;
}, { passive: true });

lightbox.addEventListener("touchend", (event) => {
  const distance = event.changedTouches[0].clientX - touchStartX;
  if (Math.abs(distance) > 50) {                 // ignoramos toques chiquitos
    showPhoto(distance < 0 ? currentIndex + 1 : currentIndex - 1);
  }
});


// ===== ANIMACIONES DE APARICIÓN AL HACER SCROLL =====
// Los elementos arrancan invisibles (clase .reveal) y aparecen
// (clase .is-visible) cuando entran en pantalla.

const revealTargets = document.querySelectorAll(`
  main section:not(.hero) h2,
  .section__subtitle,
  .services__note,
  .service-card,
  .gallery__grid li,
  .gallery__more,
  .contact__card
`);

// Los Servicios pasan por DEBAJO de la portada: si el efecto tijera está
// activo, los mostramos cuando la portada se abre (ver updateScissors).
const scissorsActive = cut && cut.classList.contains("cut--active");

if (!prefersReducedMotion) {
  // 1. Preparamos cada elemento
  revealTargets.forEach((element) => {
    element.classList.add("reveal");

    // Las tarjetas y fotos aparecen "en cascada": cada una un poquito
    // después que la anterior (0ms, 90ms, 180ms...)
    if (element.matches(".service-card, .gallery__grid li")) {
      const position = [...element.parentElement.children].indexOf(element);
      element.style.setProperty("--reveal-delay", `${position * 90}ms`);
    }
  });

  // 2. El observador: avisa cuando un elemento entra en pantalla
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);   // ya apareció: dejamos de mirarlo
      }
    });
  }, {
    threshold: 0.15,                        // cuando se ve al menos el 15%
  });

  // 3. Le decimos qué elementos mirar
  revealTargets.forEach((element) => {
    const isInServices = element.closest(".services");
    if (!(scissorsActive && isInServices)) {
      observer.observe(element);
    }
  });

  // 4. Si la página cargó ya scrolleada (ej: al recargar a mitad de página),
  //    revisamos enseguida si los Servicios tienen que estar visibles.
  if (scissorsActive) {
    updateScissors();
  }
}

// Muestra todos los elementos de Servicios (la llama el efecto tijera)
function revealServices() {
  document.querySelectorAll(".services .reveal:not(.is-visible)").forEach((element) => {
    element.classList.add("is-visible");
  });
}
