/* Navegación principal y desplazamiento suave */
const menuItems = [
  ["inicio", "01", "Inicio"],
  ["quienes", "02", "Quiénes somos"],
  ["mapa", "03", "Encontrá tu punto"],
  ["donar", "04", "Cómo donar"],
  ["necesidades", "05", "Qué necesitamos"],
  ["voluntariado", "06", "Sumate"],
  ["historias", "07", "Historias"],
  ["mis-donaciones", "08", "Mis donaciones"],
];

const header = document.querySelector(".topbar");
const menuButton = document.querySelector(".menu-toggle");

function scrollToSection(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  closeMenu();
}

function closeMenu() {
  document.querySelector(".menu-panel")?.remove();
  menuButton.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
  menuButton.querySelector("span").textContent = "MENÚ";
}

menuButton.addEventListener("click", () => {
  const currentMenu = document.querySelector(".menu-panel");

  if (currentMenu) {
    closeMenu();
    return;
  }

  const nav = document.createElement("nav");
  nav.className = "menu-panel";
  nav.setAttribute("aria-label", "Navegación principal");

  nav.innerHTML =
    '<div class="menu-stamp">CABA · RED TEXTIL · 2025</div>' +
    menuItems
      .map(
        ([id, number, label]) =>
          `<button type="button" data-scroll-to="${id}"><small>${number}</small>${label}<span>↘</span></button>`
      )
      .join("");

  header.appendChild(nav);
  menuButton.classList.add("open");
  menuButton.setAttribute("aria-expanded", "true");
  menuButton.querySelector("span").textContent = "CERRAR";

  nav.querySelectorAll("[data-scroll-to]").forEach((button) => {
    button.addEventListener("click", () => {
      if (button.dataset.scrollTo === "mis-donaciones") {
        window.location.href = "mis-donaciones.html";
        return;
      }
      scrollToSection(button.dataset.scrollTo);
    });
  });
});

// Botones que llevan a una sección.
document.querySelector(".brand").addEventListener("click", () => {
  scrollToSection("inicio");
});

document.querySelector(".scroll-cue").addEventListener("click", () => {
  scrollToSection("quienes");
});

document.querySelector(".pc-one").addEventListener("click", () => {
  scrollToSection("donar");
});

document.querySelector(".pc-two").addEventListener("click", () => {
  scrollToSection("mapa");
});

document.querySelector(".pc-three").addEventListener("click", () => {
  setMapFilter("movil");
  scrollToSection("mapa");
});

document.querySelector(".pc-four").addEventListener("click", () => {
  scrollToSection("historias");
});

document.querySelector(".text-button").addEventListener("click", () => {
  setMapFilter("donar");
  scrollToSection("mapa");
});

// Enlaces del pie de página.
const footerTargets = ["quienes", "mapa", "donar", "voluntariado"];

document.querySelectorAll(".footer-top nav button").forEach((button, index) => {
  button.addEventListener("click", () => {
    if (footerTargets[index]) {
      scrollToSection(footerTargets[index]);
    }
  });
});

document.querySelector(".footer-bottom button").addEventListener("click", () => {
  scrollToSection("inicio");
});

// Puntos de ejemplo. Cambiá lat y lng por las coordenadas reales
// de cada dirección cuando las tengas.
const puntos = [
  {
    tipos: ["encontrar"],
    lat: -34.638653,
    lng: -58.407116,
    nombre: "Ropero Parque Patricios",
    direccion: "Referencia: Parque de los Patricios, CABA",
    dias: "Ubicación propuesta",
    horario: "Horario a confirmar",
  },
  {
    tipos: ["encontrar"],
    lat: -34.657250,
    lng: -58.520460,
    nombre: "Ropero Mataderos",
    direccion: "Referencia: Plaza Rómulo Zabala, Ercilla 7515, CABA",
    dias: "Ubicación propuesta",
    horario: "Horario a confirmar",
  },
  {
    tipos: ["encontrar"],
    lat: -34.605470,
    lng: -58.493136,
    nombre: "Ropero Villa del Parque",
    direccion: "Referencia: Plaza Aristóbulo del Valle, Marcos Sastre y Cuenca, CABA",
    dias: "Ubicación propuesta",
    horario: "Horario a confirmar",
  },
  {
    id: 0,
    tipos: ["donar", "movil"],
    lat: -34.59620164828841,
    lng: -58.384857827792665,
    nombre: "Plaza Lavalle",
    direccion: "Av. Córdoba 1250, CABA",
    dias: "Martes y jueves",
    horario: "8:30 h",
  },
  {
    id: 0,
    tipos: ["donar", "movil"],
    lat: -34.57780984671122,
    lng: -58.49819390246501,
    nombre: "Plaza Gianantonio",
    direccion: "Obispo San Alberto 2614–2690, CABA",
    dias: "Sábados y domingos",
    horario: "17—20 h",
  },
  {
    id: 0,
    tipos: ["donar", "movil"],
    lat: -34.62321801270832,
    lng: -58.3698249937576,
    nombre: "Parque Lezama",
    direccion: "CABA",
    dias: "Lunes y miércoles",
    horario: "17—20 h",
  },
  {
    id: 0,
    tipos: ["donar", "movil"],
    lat: -34.5853513748708,
    lng: -58.44913254551037,
    nombre: "Parque Los Andes",
    direccion: "CABA",
    dias: "Sábados",
    horario: "17—20 h",
  },
  {
    id: 0,
    tipos: ["donar", "movil"],
    lat: -34.651747869981264,
    lng: -58.48106155985241,
    nombre: "Parque Avellaneda",
    direccion: "CABA",
    dias: "Sábados",
    horario: "17—20 h",
  },
  {
    id: 0,
    tipos: ["donar"],
    lat: -34.65570172914864,
    lng: -58.504750828557775,
    nombre: "Parque Dr. Juan Bautista Alberdi",
    direccion: "CABA",
    dias: "Miércoles",
    horario: "13—18 h",
  },
  {
    id: 0,
    tipos: ["donar"],
    lat: -34.675750539602085,
    lng: -58.46011887302591,
    nombre: "De las Victorias",
    direccion: "CABA",
    dias: "Martes",
    horario: "7—13 h",
  },
  {
  id: 0,
    tipos: ["donar", "movil"],
    lat: -34.64666405964427,
    lng: -58.38733445323548,
    nombre: "Parque L. Pereyra",
    direccion: "CABA",
    dias: "Viernes y lunes",
    horario: "16—20 h",
  },

   {
    id: 0,
    tipos: ["donar", "movil"],
    lat: -34.63790787775301, 
    lng: -58.40965043100142,
    nombre: "Parque José Evaristo Uriburu",
    direccion: "Prof, Pepirí, Dr. Prof. Pedro Chutro y, Cdad. Autónoma de Buenos Aires",
    dias: "Viernes y lunes",
    horario: "16—20 h",
  },

  {
    id: 0,
    tipos: ["donar", "movil"],
    lat: -34.624065575624776, 
    lng: -58.39420090793269,
    nombre: "Parque La Vuelta de Obligado",
    direccion: "Brasil 1900, C1260AAN Cdad. Autónoma de Buenos Aires",
    dias: "Viernes y lunes",
    horario: "16—20 h",
  },


  {
    id: 0,
    tipos: ["donar"],
    lat: -34.60796039998716, 
    lng: -58.46183548670022,
    nombre: "Plaza Irlanda",
    direccion: "CABA",
    dias: "Viernes y lunes",
    horario: "16—20 h",
  },

   {
    id: 0,
     tipos: ["donar", "movil"],
    lat: -34.56301892456325, 
    lng: -58.412740335615155,
    nombre: "Plaza Dr. Benjamín A. Gould",
    direccion: "CABA",
    dias: "Viernes y lunes",
    horario: "16—20 h",
  },

  {
    id: 0,
     tipos: ["donar", "movil"],
    lat: -34.567542436927084, 
    lng: -58.446729286366356,
    nombre: "Parque Ferroviario Colegiales",
    direccion: "CABA",
    dias: "Viernes y lunes",
    horario: "16—20 h",
  },

   {
    id: 0,
     tipos: ["donar", "movil"],
    lat: -34.638472820614545, 
    lng: -58.39248429425839,
    nombre: "Parque Estación Buenos Aires",
    direccion: "CABA",
    dias: "Viernes y lunes",
    horario: "16—20 h",
  },

    {
    id: 0,
     tipos: ["donar", "movil"],
    lat: -34.660502590289276, 
    lng: -58.433339699706785,
    nombre: "Parque Rabanal",
    direccion: "CABA",
    dias: "Viernes y lunes",
    horario: "16—20 h",
  },

    {
    id: 0,
     tipos: ["donar", "movil"],
    lat: -34.61558955691422, 
    lng: -58.51436386513387,
    nombre: "Parque Dr. Juan B.Terán",
    direccion: "CABA",
    dias: "Viernes y lunes",
    horario: "16—20 h",
  },

    {
    id: 0,
     tipos: ["donar", "movil"],
    lat: -34.609938396881056, 
    lng: -58.52603683811913,
    nombre: "Plaza Las Toscaneras de Villa Real",
    direccion: "CABA",
    dias: "Viernes y lunes",
    horario: "16—20 h",
  },

   {
    id: 0,
     tipos: ["donar", "movil"],
    lat: -34.5994827367268, 
    lng: -58.43814621799484,
    nombre: "Parque Centenario",
    direccion: "CABA",
    dias: "Viernes y lunes",
    horario: "16—20 h",
  },

    {
    id: 0,
     tipos: ["donar", "movil"],
    lat:-34.579980827151196, 
    lng: -58.40896378553169,
    nombre: "Parque Las Heras",
    direccion: "CABA",
    dias: "Viernes y lunes",
    horario: "16—20 h",
  },

   {
    id: 0,
     tipos: ["donar", "movil"],
    lat:-34.54294287028803, 
    lng: -58.49548111471655,
    nombre: "Plaza Hungría",
    direccion: "CABA",
    dias: "Viernes y lunes",
    horario: "16—20 h",
  },

   {
    id: 0,
     tipos: ["donar", "movil"],
    lat:-34.55481943129453, 
    lng: -58.50749741043666,
    nombre: "Parque Carlos Mugica",
    direccion: "CABA",
    dias: "Viernes y lunes",
    horario: "16—20 h",
  },

   {
    id: 0,
     tipos: ["donar", "movil"],
    lat:-34.543225665248485, 
    lng: -58.479688268912966,
    nombre: "Parque Saavedra",
    direccion: "CABA",
    dias: "Viernes y lunes",
    horario: "16—20 h",
  },

     {
    id: 0,
     tipos: ["donar", "movil"],
    lat:-34.55453667573186, 
    lng: -58.482778173526704,
    nombre: "Plaza Rabino Marshall Meyer",
    direccion: "CABA",
    dias: "Viernes y lunes",
    horario: "16—20 h",
  },

  
     {
    id: 0,
     tipos: ["donar", "movil"],
    lat:-34.56301892456325, 
    lng: -58.508870701376104,
    nombre: "Parque General Paz",
    direccion: "CABA",
    dias: "Viernes y lunes",
    horario: "16—20 h",
  },
];

const nombresDeFiltro = {
  donar: "PUNTOS PARA DONAR",
  encontrar: "TIENDAS FIJAS",
  movil: "PRÓXIMOS RECORRIDOS",
};

const mapa = L.map("mapa-real", {
  scrollWheelZoom: true,
  doubleClickZoom: true,
  touchZoom: true,
}).setView([-34.6037, -58.3816], 12);

L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
  maxZoom: 19,
  attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
}).addTo(mapa);

let marcadores = [];

function setMapFilter(tipo) {
  // Borra los marcadores del filtro anterior.
  marcadores.forEach((marcador) => mapa.removeLayer(marcador));
  marcadores = [];

  const puntosVisibles = puntos.filter((punto) => punto.tipos.includes(tipo));

  puntosVisibles.forEach((punto) => {
    const icono = L.divIcon({
      className: "pin-drop-marker",
      html: `<img src="images/pin.png" alt="" style="animation-delay:${Math.min(marcadores.length * 45, 900)}ms">`,
      iconSize: [40, 50],
      iconAnchor: [20, 48],
      popupAnchor: [0, -45],
    });

    const tarjeta = `
      <div class="mapa-popup">
        <small>${tipo === "donar" ? "PUNTO DE DONACIÓN" : tipo === "encontrar" ? "ROPERO DE LA RED" : "PUNTO MÓVIL"}</small>
        <b>${punto.nombre}</b>
        <p>${punto.direccion}</p>
        <hr>
        <div class="horarios">
          <span>${punto.dias}</span>
          <span>${punto.horario}</span>
        </div>
      </div>
    `;

    const marcador = L.marker([punto.lat, punto.lng], { icon: icono })
      .bindPopup(tarjeta)
      .addTo(mapa);

    marcadores.push(marcador);
  });

  document.querySelectorAll(".filter-bar button").forEach((boton) => {
    const puntoDeColor = boton.querySelector(".dot");
    if (!puntoDeColor) return;

    const activo = puntoDeColor.classList.contains(tipo);
    boton.classList.toggle("active", activo);
    boton.setAttribute("aria-pressed", String(activo));
  });

  const numero = document.querySelector(".route-number");
  if (numero) {
    numero.textContent =
      tipo === "donar" ? "01" : tipo === "encontrar" ? "02" : "03";
  }

  const titulo = document.querySelector(".map-aside h3");
  if (titulo) {
    titulo.textContent = nombresDeFiltro[tipo];
  }

  const contador = document.querySelector(".result-count");
  if (contador) {
    contador.innerHTML = `${puntosVisibles.length} <span>resultados<br>de ejemplo</span>`;
  }
}

// Filtros del mapa.
document.querySelectorAll(".filter-bar button").forEach((boton) => {
  boton.addEventListener("click", () => {
    const puntoDeColor = boton.querySelector(".dot");
    if (!puntoDeColor) return;

    const tipo = ["donar", "encontrar", "movil"].find((nombre) =>
      puntoDeColor.classList.contains(nombre)
    );

    if (tipo) {
      setMapFilter(tipo);
    }
  });
});

// Muestra los puntos de donación al abrir la página.
setMapFilter("donar");

// Formulario de ejemplo: muestra una confirmación en esta página.
const volunteerForm = document.querySelector(".volunteer-form");

if (volunteerForm) {
  volunteerForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const form = event.currentTarget;
    let message = form.querySelector(".success-note");

    if (!message) {
      message = document.createElement("p");
      message.className = "success-note";
      message.setAttribute("role", "status");
      message.textContent =
        "Gracias por ofrecer tu tiempo. Pronto nos pondremos en contacto.";

      form.querySelector(".privacy")?.before(message);
    }

    const submitText = form.querySelector(".submit-button span");
    if (submitText) {
      submitText.textContent = "¡MENSAJE RECIBIDO!";
    }

    form.reset();
  });
}

// Animación de aparición al hacer scroll.
const elementos = document.querySelectorAll(
  ".section-index, h2, .about-copy, .about-visual, .map-header, .filter-bar, .map-layout, .donate-heading, .steps-grid, .catalog, .volunteer-ticket, .stories-header, .stories-collage, .footer-top"
);

elementos.forEach((elemento) => {
  elemento.classList.add("reveal");
});

if ("IntersectionObserver" in window) {
  const observador = new IntersectionObserver(
    (entradas, observadorActual) => {
      entradas.forEach((entrada) => {
        if (entrada.isIntersecting) {
          entrada.target.classList.add("visible");
          observadorActual.unobserve(entrada.target);
        }
      });
    },
    {
      threshold: 0.1,
    }
  );

  elementos.forEach((elemento) => observador.observe(elemento));
} else {
  elementos.forEach((elemento) => elemento.classList.add("visible"));
}

// Carrusel de historias: foco central, desplazamiento, arrastre y controles.
const storiesGallery = document.querySelector(".stories-gallery");
const storiesTrack = document.querySelector(".stories-track");

if (storiesGallery && storiesTrack) {
  const cards = [...storiesTrack.querySelectorAll(".story-card")];
  const storiesSection = document.querySelector("#historias");
  const storiesPin = document.querySelector(".stories-pin");
  const dots = document.querySelector(".stories-dots");
  const prev = document.querySelector(".stories-prev");
  const next = document.querySelector(".stories-next");
  const progress = document.querySelector(".stories-progress span");
  let active = 0;
  let dragStartX = 0;
  let dragging = false;
  let dragged = false;

  const dotButtons = cards.map((card, index) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = "stories-dot";
    dot.setAttribute("aria-label", `Mostrar historia ${index + 1}`);
    dot.addEventListener("click", () => goTo(index));
    dots.appendChild(dot);
    return dot;
  });

  function show(index) {
    active = Math.max(0, Math.min(cards.length - 1, index));
    const cardWidth = cards[0].getBoundingClientRect().width || 290;
    const spacing = cardWidth * (window.matchMedia("(max-width: 700px)").matches ? 0.98 : 0.94);
    cards.forEach((card, i) => {
      const offset = i - active;
      const distance = Math.abs(offset);
      const scale = distance === 0 ? 1 : 0.78;
      const angle = offset === 0 ? 0 : offset > 0 ? -24 : 24;
      card.style.left = `calc(50% + ${offset * spacing}px)`;
      card.style.transform = `translate(-50%, -50%) translateZ(${-distance * 70}px) rotateY(${angle}deg) scale(${scale})`;
      card.style.opacity = distance > 1 ? "0" : distance === 0 ? "1" : "0.72";
      card.style.pointerEvents = distance > 1 ? "none" : "auto";
      card.style.zIndex = String(10 - distance);
      card.classList.toggle("is-active", offset === 0);
      card.setAttribute("aria-current", offset === 0 ? "true" : "false");
      if (offset !== 0) card.classList.remove("is-flipped");
    });
    dotButtons.forEach((dot, i) => {
      if (i === active) dot.setAttribute("aria-current", "true");
      else dot.removeAttribute("aria-current");
    });
    prev.disabled = active === 0;
    next.disabled = active === cards.length - 1;
    progress.style.transform = `scaleX(${(active + 1) / cards.length})`;
  }

  function goTo(index) {
    const targetIndex = Math.max(0, Math.min(cards.length - 1, index));
    if (!storiesSection || !storiesPin) { show(targetIndex); return; }
    const top = storiesSection.getBoundingClientRect().top + window.scrollY;
    const distance = Math.max(0, storiesSection.offsetHeight - storiesPin.offsetHeight);
    const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
    window.scrollTo({ top: top + distance * targetIndex / (cards.length - 1), behavior });
  }

  prev.addEventListener("click", () => goTo(active - 1));
  next.addEventListener("click", () => goTo(active + 1));

  storiesGallery.addEventListener("pointerdown", (event) => {
    if (event.target.closest(".story-back")) return;
    dragStartX = event.clientX;
    dragged = false;
    dragging = true;
    storiesGallery.classList.add("dragging");
    storiesGallery.setPointerCapture(event.pointerId);
  });
  storiesGallery.addEventListener("pointermove", (event) => {
    if (dragging && Math.abs(event.clientX - dragStartX) > 10) dragged = true;
  });
  const endDrag = (event) => {
    if (!dragging) return;
    dragging = false;
    storiesGallery.classList.remove("dragging");
    const delta = event.clientX - dragStartX;
    if (dragged) goTo(active + (delta < 0 ? 1 : -1));
  };
  storiesGallery.addEventListener("pointerup", endDrag);
  storiesGallery.addEventListener("pointercancel", endDrag);

  storiesGallery.addEventListener("click", (event) => {
    const card = event.target.closest(".story-card");
    if (!card || dragged) return;
    const index = cards.indexOf(card);
    if (index !== active) goTo(index);
    else card.classList.toggle("is-flipped");
  });
  storiesGallery.addEventListener("keydown", (event) => {
    if (event.key === "ArrowRight") { event.preventDefault(); goTo(active + 1); }
    if (event.key === "ArrowLeft") { event.preventDefault(); goTo(active - 1); }
    if ((event.key === "Enter" || event.key === " ") && event.target.classList.contains("story-card")) {
      event.preventDefault();
      const index = cards.indexOf(event.target);
      if (index !== active) goTo(index);
      else event.target.classList.toggle("is-flipped");
    }
  });
  window.addEventListener("resize", () => show(active));
  window.addEventListener("scroll", () => {
    if (!storiesSection || !storiesPin) return;
    const top = storiesSection.getBoundingClientRect().top + window.scrollY;
    const distance = Math.max(1, storiesSection.offsetHeight - storiesPin.offsetHeight);
    const progress = Math.max(0, Math.min(1, (window.scrollY - top) / distance));
    show(Math.min(cards.length - 1, Math.floor(progress * cards.length)));
  }, { passive: true });
  show(0);
}



// Animated impact counters: they count up once when the section enters the viewport.
const impactCounters = document.querySelectorAll(".impact-count");
const impactSection = document.querySelector(".stories-impact-layout");
function showImpactCounters() {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  impactCounters.forEach((counter) => {
    const target = Number(counter.dataset.target);
    const suffix = counter.dataset.suffix || "";
    const formatter = new Intl.NumberFormat("es-AR");
    if (reducedMotion) {
      counter.textContent = `${formatter.format(target)}${suffix}`;
      return;
    }
    const duration = 1700;
    const startedAt = performance.now();
    const tick = (now) => {
      const progress = Math.min((now - startedAt) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      counter.textContent = `${formatter.format(Math.floor(target * eased))}${suffix}`;
      if (progress < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  });
}
if (impactCounters.length && impactSection && "IntersectionObserver" in window) {
  const impactObserver = new IntersectionObserver((entries) => {
    if (entries.some((entry) => entry.isIntersecting)) {
      showImpactCounters();
      impactObserver.disconnect();
    }
  }, { threshold: 0.3 });
  impactObserver.observe(impactSection);
} else if (impactCounters.length) {
  showImpactCounters();
}
// La bolsa se abre y deja las postales visibles en la portada.
const mailComposition = document.querySelector(".mail-composition");
const bagTrigger = document.querySelector(".bag-trigger");
if (mailComposition && bagTrigger) {
  bagTrigger.addEventListener("click", () => {
    mailComposition.classList.add("is-open");
    bagTrigger.setAttribute("aria-expanded", "true");
  });
}

// Las postales también se despliegan al tocarlas en pantallas táctiles.
document.querySelectorAll(".postcards .postcard").forEach((postcard) => {
  postcard.addEventListener("click", () => {
    const willOpen = !postcard.classList.contains("is-out");
    document.querySelectorAll(".postcards .postcard").forEach((item) => {
      item.classList.remove("is-out");
    });
    if (willOpen) {
      postcard.classList.add("is-out");
    }
  });
});


/* ===============================================
   BUZONES AZULES + PUNTOS DE EVENTO ROJOS
   =============================================== */

// SUPERMERCADOS Y ESTACIONES DE SERVICIO

const localesCO = `
Jumbo Palermo|Av. Intendente Bullrich 345|super|-34.575048|-58.425227
Jumbo Almagro|Guardia Vieja 4558|super|-34.599871|-58.429096
Jumbo Acoyte|Av. Acoyte 702|super|-34.610779|-58.439309
Vea Chacarita|Av. Córdoba 6103|super|-34.583797|-58.446452
Disco Directorio|Av. Directorio 1251|super|-34.629703|-58.445285
Disco Rivadavia|Av. Rivadavia 4905|super|-34.617381|-58.434385
Easy Constituyentes|Av. de los Constituyentes 6020|super|-34.571999|-58.505597
Easy Escalada|Av. Francisco Fernández de la Cruz 4602|super|-34.673241|-58.459667
YPF Full Alcorta|Av. Presidente Figueroa Alcorta 6608|servicio|-34.551542|-58.436800
YPF Parque Patricios|Av. Amancio Alcorta 2711|servicio|-34.646|-58.401|propuesta
YPF Mataderos|Av. Lisandro de la Torre 2179|servicio|-34.660082|-58.503462|propuesta
YPF Villa del Parque|Nogoyá 3641|servicio|-34.606430|-58.498104|propuesta
`.trim().split("\n").map(fila => {
  const [nombre, direccion, categoria, lat, lng, estado] = fila.split("|");

  return {
    nombre,
    direccion: `${direccion}, CABA`,
    categoria,
    propuesta: estado === "propuesta",
    marca: nombre.split(" ")[0],
    lat: Number(lat),
    lng: Number(lng)
  };
});

const subtesCO = `
A|Puán|-34.623528|-58.448648
A|Carabobo|-34.626666|-58.456710
B|Tronador – Villa Ortúzar|-34.584095|-58.466228
B|Echeverría – Mártires Palotinos|-34.577798|-58.481013
D|José Hernández|-34.566216|-58.452127
E|Emilio Mitre|-34.631041|-58.442172
E|Medalla Milagrosa|-34.636388|-58.450279
`.trim().split("\n").map(fila => {
  const [linea, estacion, lat, lng] = fila.split("|");

  return {
    nombre: `Subte ${linea} · ${estacion}`,
    direccion: `Estación ${estacion}, línea ${linea}, CABA. Buzón junto al acceso desde la calle, antes de los molinetes.`,
    categoria: "subte",
    marca: `Línea ${linea}`,
    lat: Number(lat),
    lng: Number(lng)
  };
});



// CONJUNTO DE BUZONES AZULES

const buzonesAzulesCO = [...localesCO, ...subtesCO];

let categoriaCO = "todos";
let buscandoLocalesCO = false;
let localesBuscadosCO = false;
let barrioElegidoCO = null;

const barriosCabaCO = {
  "agronomia": [-34.595, -58.488], "almagro": [-34.609, -58.421], "balvanera": [-34.609, -58.405],
  "barracas": [-34.646, -58.378], "belgrano": [-34.562, -58.456], "boedo": [-34.628, -58.416],
  "caballito": [-34.619, -58.442], "chacarita": [-34.588, -58.454], "coghlan": [-34.562, -58.475],
  "colegiales": [-34.574, -58.449], "constitucion": [-34.627, -58.384], "flores": [-34.631, -58.462],
  "floresta": [-34.628, -58.493], "la boca": [-34.634, -58.363], "liniers": [-34.643, -58.519],
  "mataderos": [-34.659, -58.501], "monte castro": [-34.618, -58.507], "monserrat": [-34.611, -58.382],
  "nueva pompeya": [-34.649, -58.414], "nunez": [-34.547, -58.463], "palermo": [-34.582, -58.424],
  "parque avellaneda": [-34.648, -58.478], "parque chacabuco": [-34.635, -58.436], "parque chas": [-34.585, -58.479],
  "parque patricios": [-34.638, -58.399], "paternal": [-34.602, -58.469], "puerto madero": [-34.612, -58.363],
  "recoleta": [-34.588, -58.393], "retiro": [-34.592, -58.374], "saavedra": [-34.554, -58.491],
  "san cristobal": [-34.623, -58.402], "san nicolas": [-34.603, -58.386], "san telmo": [-34.621, -58.372],
  "velez sarsfield": [-34.629, -58.505], "versalles": [-34.628, -58.525], "villa crespo": [-34.598, -58.438],
  "villa del parque": [-34.600, -58.491], "villa devoto": [-34.600, -58.513], "villa general mitre": [-34.611, -58.472], "villa lugano": [-34.679, -58.479],
  "villa luro": [-34.638, -58.501], "villa ortuzar": [-34.579, -58.469], "villa pueyrredon": [-34.579, -58.505],
  "villa real": [-34.619, -58.527], "villa riachuelo": [-34.692, -58.477], "villa santa rita": [-34.614, -58.489],
  "villa soldati": [-34.665, -58.431], "villa urquiza": [-34.571, -58.488]
};

const barriosSugeriblesCO = [
  ["Agronomía", "agronomia"], ["Almagro", "almagro"], ["Balvanera", "balvanera"], ["Barracas", "barracas"],
  ["Belgrano", "belgrano"], ["Belgrano C", "belgrano"], ["Belgrano R", "belgrano"], ["Boedo", "boedo"],
  ["Caballito", "caballito"], ["Chacarita", "chacarita"], ["Coghlan", "coghlan"], ["Colegiales", "colegiales"],
  ["Constitución", "constitucion"], ["Flores", "flores"], ["Floresta", "floresta"], ["La Boca", "la boca"],
  ["Liniers", "liniers"], ["Mataderos", "mataderos"], ["Monte Castro", "monte castro"], ["Monserrat", "monserrat"],
  ["Nueva Pompeya", "nueva pompeya"], ["Núñez", "nunez"], ["Palermo", "palermo"], ["Parque Avellaneda", "parque avellaneda"],
  ["Parque Chacabuco", "parque chacabuco"], ["Parque Chas", "parque chas"], ["Parque Patricios", "parque patricios"],
  ["Paternal", "paternal"], ["Puerto Madero", "puerto madero"], ["Recoleta", "recoleta"], ["Retiro", "retiro"],
  ["Saavedra", "saavedra"], ["San Cristóbal", "san cristobal"], ["San Nicolás", "san nicolas"], ["San Telmo", "san telmo"],
  ["Vélez Sarsfield", "velez sarsfield"], ["Versalles", "versalles"], ["Villa Crespo", "villa crespo"],
  ["Villa del Parque", "villa del parque"], ["Villa Devoto", "villa devoto"], ["Villa General Mitre", "villa general mitre"],
  ["Villa Lugano", "villa lugano"], ["Villa Luro", "villa luro"], ["Villa Ortúzar", "villa ortuzar"],
  ["Villa Pueyrredón", "villa pueyrredon"], ["Villa Real", "villa real"], ["Villa Riachuelo", "villa riachuelo"],
  ["Villa Santa Rita", "villa santa rita"], ["Villa Soldati", "villa soldati"], ["Villa Urquiza", "villa urquiza"]
];

function normalizarBarrioCO(texto) {
  return String(texto || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").trim().toLowerCase();
}

function distanciaKmCO(a, b) {
  const rad = valor => valor * Math.PI / 180;
  const dLat = rad(b[0] - a[0]);
  const dLng = rad(b[1] - a[1]);
  const lat1 = rad(a[0]);
  const lat2 = rad(b[0]);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLng / 2) ** 2;
  return 6371 * 2 * Math.atan2(Math.sqrt(h), Math.sqrt(1 - h));
}

function limitarAPuntosCercanosCO(lista) {
  if (!barrioElegidoCO) return lista;
  return [...lista]
    .filter(p => Number.isFinite(p.lat) && Number.isFinite(p.lng))
    .sort((a, b) => distanciaKmCO(barrioElegidoCO, [a.lat, a.lng]) - distanciaKmCO(barrioElegidoCO, [b.lat, b.lng]))
  .slice(0, 6);
}

// Conserva el funcionamiento anterior de los roperos fijos.
const filtroMapaAnteriorCO = setMapFilter;


// PROTECCIÓN DE LOS TEXTOS DE LOS MARCADORES

function protegerHTMLCO(texto) {
  return String(texto ?? "").replace(/[&<>"']/g, c => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[c]);
}


// CREAR MARCADOR AZUL O ROJO

function pinCO(punto, esPlaza) {

  if (!Number.isFinite(punto.lat) ||
      !Number.isFinite(punto.lng)) return;

  const etiqueta = esPlaza
    ? "BUZÓN DE EVENTO"
    : punto.propuesta ? "BUZÓN PROPUESTO" : "BUZÓN FIJO";

  const dias = esPlaza
    ? punto.dias
    : punto.categoria === "subte"
      ? "Días de servicio del subte"
      : punto.propuesta ? "Instalación a confirmar" : "Días de apertura del local";

  const horario = esPlaza
    ? punto.horario
    : punto.categoria === "subte"
      ? "Durante el horario de servicio"
      : punto.propuesta ? "Horario a confirmar" : "Durante el horario comercial";

  const retraso = Math.min(marcadores.length * 45, 900);
  const icono = L.divIcon({
    className: "pin-drop-marker",
    html: `<img src="images/pin.png" alt="" style="animation-delay:${retraso}ms">`,
    iconSize: [40, 50],
    iconAnchor: [20, 48],
    popupAnchor: [0, -45]
  });

  const link = `https://www.google.com/maps/search/?api=1&query=${punto.lat},${punto.lng}`;

  const contenido = `
    <div class="mapa-popup">

      <small>
        ${etiqueta} ·
        ${protegerHTMLCO(esPlaza ? "PLAZA" : punto.marca)}
      </small>

      <b>${protegerHTMLCO(punto.nombre)}</b>

      <p>${protegerHTMLCO(punto.direccion)}</p>

      <hr>

      <div class="horarios">
        <span>${protegerHTMLCO(dias)}</span>
      </div>

      <p style="margin-top:6px">
        ${protegerHTMLCO(horario)}
      </p>

      ${esPlaza
        ? '<p style="margin-top:8px">Disponible durante el evento.</p>'
        : ''}

      <a href="${link}"
         target="_blank"
         rel="noopener noreferrer"
         style="display:inline-block;margin-top:12px;font-weight:bold;color:#1673b2">
         VER UBICACIÓN ↗
      </a>

    </div>
  `;

  const marcador = L.marker(
    [punto.lat, punto.lng],
    {
      icon: icono,
      title: punto.nombre
    }
  ).bindPopup(contenido).addTo(mapa);

  marcadores.push(marcador);

}


// ACTUALIZAR LOS FILTROS DEL MAPA

setMapFilter = function(tipo) {

  if (tipo === "encontrar") {
    filtroMapaAnteriorCO(tipo);

    document.getElementById("leyenda-buzones")
      ?.setAttribute("hidden", "");

    return;
  }

  // Sacar los marcadores anteriores.

  marcadores.forEach(m => mapa.removeLayer(m));
  marcadores = [];

  // Mantener las plazas originales del proyecto.

 const plazasCO = tipo === "movil"
  ? puntos.filter(punto => punto.tipos.includes("movil"))
  : [];

  // Filtrar los buzones azules.

  let azulesVisibles = tipo === "donar"
    ? buzonesAzulesCO.filter(p =>
        categoriaCO === "todos" ||
        p.categoria === categoriaCO
      )
    : [];

  // Mostrar plazas rojas cuando corresponde.

  let plazasVisibles =
    tipo === "donar" &&
    categoriaCO !== "todos" &&
    categoriaCO !== "plaza"
      ? []
      : plazasCO;

  if (barrioElegidoCO) {
    const cercanos = new Set(limitarAPuntosCercanosCO([...plazasVisibles, ...azulesVisibles]));
    plazasVisibles = plazasVisibles.filter(p => cercanos.has(p));
    azulesVisibles = azulesVisibles.filter(p => cercanos.has(p));
  }

  // Dibujar ambos tipos de puntos.

  plazasVisibles.forEach(p => pinCO(p, true));
  azulesVisibles.forEach(p => pinCO(p, false));

  // Actualizar el botón activo.

  document.querySelectorAll(".filter-bar button")
    .forEach(boton => {

      const activo =
        !!boton.querySelector(`.dot.${tipo}`);

      boton.classList.toggle("active", activo);
      boton.setAttribute("aria-pressed", String(activo));

    });

  // Cambiar título del panel lateral.

  const titulo = document.querySelector(".map-aside h3");

  if (titulo) {
    titulo.textContent = tipo === "donar"
      ? "BUZONES PARA DONAR Y BUSCAR BOLSAS"
      : "puntos móviles";
  }

  const numero = document.querySelector(".route-number");

  if (numero) {
    numero.textContent = tipo === "donar" ? "01" : "03";
  }

  // Actualizar cantidad de puntos.

  const contador = document.querySelector(".result-count");

  if (contador) {
    const total =
      plazasVisibles.length + azulesVisibles.length;

    contador.innerHTML = `
      ${total}
      <span>puntos<br>de la red</span>
    `;
  }

  // Mostrar los subfiltros solo para buzones.

  const leyenda =
    document.getElementById("leyenda-buzones");

  if (leyenda) {
    leyenda.hidden = tipo !== "donar";
  }

  if (barrioElegidoCO && tipo === "donar") {
    const puntosCercanos = [...plazasVisibles, ...azulesVisibles];
    if (puntosCercanos.length > 1) {
      mapa.fitBounds(L.latLngBounds(puntosCercanos.map(p => [p.lat, p.lng])), { padding: [36, 36], maxZoom: 14 });
    } else if (puntosCercanos.length === 1) {
      mapa.setView([puntosCercanos[0].lat, puntosCercanos[0].lng], 14);
    }
  }

  // Cargar coordenadas de comercios.

  if (tipo === "donar" &&
      !localesBuscadosCO &&
      !buscandoLocalesCO) {

    cargarCoordenadasCO();

  }

};


// Buscar por barrio y limitar el mapa a los puntos más próximos.
const neighborhoodInput = document.querySelector("#map-neighborhood");
const neighborhoodSuggestions = document.querySelector("#map-neighborhood-suggestions");
let activeNeighborhoodSuggestion = -1;

function ocultarSugerenciasCO() {
  neighborhoodSuggestions.hidden = true;
  neighborhoodInput.setAttribute("aria-expanded", "false");
  activeNeighborhoodSuggestion = -1;
}

function mostrarSugerenciasCO() {
  const query = normalizarBarrioCO(neighborhoodInput.value);
  if (!query) {
    ocultarSugerenciasCO();
    return;
  }
  const matches = barriosSugeriblesCO
    .filter(([nombre]) => normalizarBarrioCO(nombre).includes(query))
    .sort((a, b) => Number(!normalizarBarrioCO(a[0]).startsWith(query)) - Number(!normalizarBarrioCO(b[0]).startsWith(query)))
    .slice(0, 7);
  neighborhoodSuggestions.innerHTML = `<p class="map-suggestions-heading">Sugerencias</p>${matches.length
    ? matches.map(([nombre, barrio], index) => `<button type="button" class="map-suggestion" role="option" aria-selected="false" id="map-suggestion-${index}" data-barrio="${barrio}" data-nombre="${nombre}"><span>${nombre}, Ciudad Autónoma de Buenos Aires, Argentina</span><span class="suggestion-pin" aria-hidden="true">⌖</span></button>`).join("")
    : '<p class="map-suggestions-empty">No encontramos ese barrio. Probá con otro de CABA.</p>'}`;
  neighborhoodSuggestions.hidden = false;
  neighborhoodInput.setAttribute("aria-expanded", "true");
  activeNeighborhoodSuggestion = -1;
}

function elegirSugerenciaCO(button) {
  if (!button) return;
  neighborhoodInput.value = `${button.dataset.nombre}, Ciudad Autónoma de Buenos Aires, Argentina`;
  neighborhoodInput.dataset.barrio = button.dataset.barrio;
  ocultarSugerenciasCO();
  neighborhoodInput.focus();
}

neighborhoodInput?.addEventListener("input", () => {
  delete neighborhoodInput.dataset.barrio;
  mostrarSugerenciasCO();
});
neighborhoodInput?.addEventListener("keydown", event => {
  const options = [...neighborhoodSuggestions.querySelectorAll("[role=option]")];
  if (event.key === "Escape") {
    ocultarSugerenciasCO();
  } else if (event.key === "ArrowDown" && options.length) {
    event.preventDefault();
    activeNeighborhoodSuggestion = (activeNeighborhoodSuggestion + 1) % options.length;
    options.forEach((option, index) => option.setAttribute("aria-selected", String(index === activeNeighborhoodSuggestion)));
  } else if (event.key === "ArrowUp" && options.length) {
    event.preventDefault();
    activeNeighborhoodSuggestion = activeNeighborhoodSuggestion <= 0 ? options.length - 1 : activeNeighborhoodSuggestion - 1;
    options.forEach((option, index) => option.setAttribute("aria-selected", String(index === activeNeighborhoodSuggestion)));
  } else if (event.key === "Enter" && !neighborhoodSuggestions.hidden && options.length) {
    event.preventDefault();
    elegirSugerenciaCO(options[activeNeighborhoodSuggestion] || options[0]);
  }
});
neighborhoodSuggestions?.addEventListener("click", event => {
  const option = event.target.closest("[role=option]");
  if (option) elegirSugerenciaCO(option);
});
document.addEventListener("pointerdown", event => {
  if (!event.target.closest(".map-neighborhood-input-wrap")) ocultarSugerenciasCO();
});

document.querySelector("#map-neighborhood-form")?.addEventListener("submit", event => {
  event.preventDefault();
  const input = document.querySelector("#map-neighborhood");
  const coords = barriosCabaCO[input.dataset.barrio || normalizarBarrioCO(input.value)];
  const estado = document.querySelector("#map-neighborhood-status");
  if (!coords) {
    barrioElegidoCO = null;
    estado.textContent = "Elegí un barrio de la Ciudad de Buenos Aires de la lista.";
    return;
  }
  ocultarSugerenciasCO();
  barrioElegidoCO = coords;
  document.querySelector("#map-show-all").hidden = false;
  estado.textContent = `Mostrando hasta 6 puntos cercanos a ${input.value.trim()}.`;
  setMapFilter("donar");
});

document.querySelector("#map-show-all")?.addEventListener("click", () => {
  barrioElegidoCO = null;
  categoriaCO = "todos";
  document.querySelector("#map-neighborhood").value = "";
  delete document.querySelector("#map-neighborhood").dataset.barrio;
  document.querySelector("#map-neighborhood-status").textContent = "Se muestran todos los puntos de la red.";
  document.querySelector("#map-show-all").hidden = true;
  document.querySelectorAll("[data-buzon]").forEach(button => {
    const all = button.dataset.buzon === "todos";
    button.classList.toggle("seleccionado", all);
    button.setAttribute("aria-pressed", String(all));
  });
  setMapFilter("donar");
});


// BOTONES DE SUPERMERCADOS, SUBTE Y PLAZAS

document.querySelectorAll('[data-buzon="plaza"]').forEach(boton => boton.remove());

document.querySelectorAll("[data-buzon]")
  .forEach(boton => {

    boton.addEventListener("click", () => {

      categoriaCO = boton.dataset.buzon;

      document.querySelectorAll("[data-buzon]")
        .forEach(b => {

          const seleccionado = b === boton;

          b.classList.toggle(
            "seleccionado",
            seleccionado
          );

          b.setAttribute(
            "aria-pressed",
            String(seleccionado)
          );

        });

      setMapFilter("donar");

    });

  });


// BUSCAR COORDENADAS DE LOS COMERCIOS

async function cargarCoordenadasCO() {

  buscandoLocalesCO = true;

  const estado =
    document.getElementById("carga-buzones");

  const clave = "co-coordenadas-locales-v1";

  // Recuperar coordenadas guardadas.

  try {

    const guardadas = JSON.parse(
      localStorage.getItem(clave) || "{}"
    );

    localesCO.forEach(p => {

      const xy = guardadas[p.direccion];

      if (xy &&
          Number.isFinite(xy.lat) &&
          Number.isFinite(xy.lng)) {

        p.lat = xy.lat;
        p.lng = xy.lng;

      }

    });

  } catch (_) {}

  const faltantes = localesCO.filter(
    p => !Number.isFinite(p.lat)
  );

  if (faltantes.length) {

    if (estado) {
      estado.textContent =
        "Cargando ubicaciones de supermercados y estaciones de servicio...";
    }

    const endpoint =
      "https://apis.datos.gob.ar/georef/api/v2.0/direcciones";

    const provincia =
      "Ciudad Autónoma de Buenos Aires";

    function aplicarUbicacion(p, respuesta) {

      const u =
        respuesta?.direcciones?.[0]?.ubicacion;

      const lat = Number(u?.lat);
      const lng = Number(u?.lon);

      if (
        Number.isFinite(lat) &&
        Number.isFinite(lng) &&
        lat > -34.75 &&
        lat < -34.48 &&
        lng > -58.55 &&
        lng < -58.32
      ) {
        p.lat = lat;
        p.lng = lng;
      }

    }

    try {

      const res = await fetch(endpoint, {

        method: "POST",

        headers: {
          "Content-Type": "application/json"
        },

        body: JSON.stringify({

          direcciones: faltantes.map(p => ({
            direccion: p.direccion.replace(/, CABA$/, ""),
            provincia,
            max: 1
          }))

        })

      });

      if (!res.ok) {
        throw new Error("Error al buscar direcciones");
      }

      const json = await res.json();

      if (!Array.isArray(json.resultados)) {
        throw new Error("Formato de respuesta distinto");
      }

      json.resultados.forEach((r, i) => {

        if (faltantes[i]) {
          aplicarUbicacion(faltantes[i], r);
        }

      });

    } catch (_) {

      // Alternativa: buscar domicilios uno por uno.

      for (const p of faltantes) {

        if (Number.isFinite(p.lat)) continue;

        try {

          const q = new URLSearchParams({
            direccion: p.direccion.replace(/, CABA$/, ""),
            provincia,
            max: "1"
          });

          const res = await fetch(`${endpoint}?${q}`);

          if (res.ok) {
            aplicarUbicacion(p, await res.json());
          }

        } catch (_) {}

      }

    }

  }

  // Guardar las ubicaciones para futuras visitas.

  try {

    const cache = {};

    localesCO
      .filter(p => Number.isFinite(p.lat))
      .forEach(p => {

        cache[p.direccion] = {
          lat: p.lat,
          lng: p.lng
        };

      });

    localStorage.setItem(
      clave,
      JSON.stringify(cache)
    );

  } catch (_) {}

  localesBuscadosCO = true;
  buscandoLocalesCO = false;

  if (estado) {
    estado.textContent = "";
  }

  // Volver a dibujar los puntos cargados.

  if (
    document.querySelector(".filter-bar .dot.donar")
      ?.closest("button")
      ?.classList.contains("active")
  ) {
    setMapFilter("donar");
  }

}


// CENTRAR EL MAPA EN CABA

mapa.setView([-34.6037, -58.43], 11);

// MOSTRAR TODOS LOS BUZONES AL ABRIR

setMapFilter("donar");
