# Tomás | Barbería Tandil

Landing page para una barbería real de Tandil, Buenos Aires. Muestra los servicios y precios, una galería de trabajos y la ubicación, y permite **reservar turno por WhatsApp** con el mensaje ya escrito según el servicio elegido.

**🔗 Sitio en vivo: [genson01.github.io/barberia-tomas](https://genson01.github.io/barberia-tomas/)**

<p align="center">
  <img src="docs/captura-hero.png" alt="Portada del sitio en el celular: título &quot;Tomás Barbería&quot; con la tijera sobre fondo negro" width="280">
  &nbsp;&nbsp;
  <img src="docs/captura-galeria.jpg" alt="Sección Galería en el celular con fotos de cortes" width="280">
</p>

---

## ✨ Funcionalidades

- **Efecto tijera en la portada:** al scrollear, una tijera baja cortando la portada al medio. Después, las dos mitades se separan y dejan ver los servicios.
- **Reservas por WhatsApp:** cada servicio tiene su propio botón y abre el chat con un mensaje distinto, por ejemplo *"Hola Tomás, quiero reservar un Corte + Barba"*.
- **Galería con lightbox:** las fotos se amplían en pantalla completa. Se pasa de una a otra con flechas, con el teclado o deslizando el dedo en el celular.
- **Animaciones de aparición:** las secciones aparecen suavemente al entrar en pantalla.
- **Menú hamburguesa** en celulares.
- **Diseño responsive**, pensado primero para el celular, que es desde donde entra la mayoría de los clientes.

## 🛠️ Tecnologías

Hecho **sin frameworks ni librerías**, con HTML, CSS y JavaScript puros.

| | Técnicas usadas |
|---|---|
| **HTML** | Etiquetas semánticas (`header`, `nav`, `main`, `section`, `article`, `dialog`), meta tags para SEO y Open Graph (la vista previa al compartir el link) |
| **CSS** | Variables, Grid y Flexbox, `clamp()` para tamaños fluidos, `clip-path`, `position: sticky`, `:has()`, `@keyframes`, nomenclatura BEM |
| **JavaScript** | `IntersectionObserver`, `<dialog>` con `showModal()`, `requestAnimationFrame` para que el scroll sea fluido, eventos táctiles |

## ♿ Accesibilidad

- Respeta la preferencia del sistema **"reducir movimiento"** (`prefers-reduced-motion`). Si está activada, el sitio se muestra sin animaciones.
- Se puede navegar completo **con el teclado**: Tab, Escape y las flechas.
- Usa atributos `aria-*` para lectores de pantalla y textos alternativos descriptivos en todas las fotos.
- Sin JavaScript, el sitio se sigue viendo y funcionando: los efectos son una mejora y no una condición.

## 📊 Rendimiento

Resultado de [Lighthouse](https://developer.chrome.com/docs/lighthouse) en modo celular:

| Rendimiento | Accesibilidad | Buenas prácticas | SEO |
|:---:|:---:|:---:|:---:|
| 99 | 100 | 100 | 100 |

![Informe de Lighthouse](docs/lighthouse.png)

Para que cargue rápido:

- Las fotos están optimizadas (máximo 800 px de ancho) y se cargan recién cuando hacen falta (`loading="lazy"`).
- Los íconos son SVG dentro del HTML, así que no hay archivos extra para descargar.

## 📁 Estructura

```
barberia-tomas/
├── index.html          # Toda la página (sitio de una sola página)
├── css/
│   └── styles.css      # Estilos, organizados por secciones con un índice
├── js/
│   └── main.js         # Menú, efecto tijera, lightbox y animaciones
├── assets/
│   ├── icons/          # Logos y favicon
│   └── images/         # Fotos de la galería
└── docs/               # Capturas para este README
```

## 🚀 Cómo verlo en tu computadora

No necesita instalar nada:

```bash
git clone https://github.com/genson01/barberia-tomas.git
cd barberia-tomas
open index.html      # en Windows: start index.html
```

## 📌 Próximamente

- Sección **Nosotros**, con la historia de Tomás.
- Sección **Ubicación y horarios**, con mapa.

---

Hecho por [genson01](https://github.com/genson01) · Fotos y marca © Tomás Rodríguez ([@tomasrodrg.barber](https://www.instagram.com/tomasrodrg.barber/)), usadas con su permiso.
