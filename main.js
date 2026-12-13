const PLANES_DATA = {
  basico: {
    nombre: "Plan Básico",
    precioMensual: 150,
    resumen: "Plan Básico — Bs. 150/mes (Acceso a máquinas de musculación y equipos cardiovasculares en horario regular)."
  },
  intermedio: {
    nombre: "Plan Intermedio",
    precioMensual: 200,
    resumen: "Plan Intermedio — Bs. 200/mes (Acceso a máquinas, cardio, clases grupales y seguimiento mensual)."
  },
  premium: {
    nombre: "Plan Premium",
    precioMensual: 250,
    resumen: "Plan Premium — Bs. 250/mes (Acceso total, clases grupales ilimitadas y asesoramiento personalizado)."
  }
};

const DESCUENTOS_POR_MESES = {
  1: 0,
  3: 0.10,
  6: 0.15
};

const RUTINAS_DATA = {
  "peso-libre": {
    titulo: "Peso libre — Base de Fuerza",
    descripcion: "Ideal para desarrollar fuerza progresiva y estabilidad articular con ejercicios compuestos.",
    ejercicios: [
      "Sentadilla con barra o copa: 4 series × 8–10 repeticiones",
      "Press banca plano o con mancuernas: 4 series × 8–10 repeticiones",
      "Remo con barra o mancuerna: 3 series × 10–12 repeticiones"
    ]
  },
  cardio: {
    titulo: "Cardio y resistencia — Resistencia Aeróbica",
    descripcion: "Mejora la capacidad cardiovascular y quema calórica mediante intervalos o ritmo constante.",
    ejercicios: [
      "Caminadora a paso firme o trote controlado: 15 minutos",
      "Bicicleta estática / remadora en intervalos: 12 minutos",
      "Enfriamiento y movilidad articular: 5 minutos"
    ]
  },
  funcional: {
    titulo: "Entrenamiento funcional — Circuito Full Body",
    descripcion: "Combina coordinación, core y potencia metabólica en circuitos dinámicos.",
    ejercicios: [
      "Kettlebell swing o sentadilla con salto: 3 rondas × 12 repeticiones",
      "Plancha frontal + escaladores: 3 rondas × 30–40 segundos",
      "Empuje / jalón funcional en polea: 3 rondas × 12 repeticiones"
    ]
  }
};

// Elementos del DOM
const planSelector = document.getElementById("planSelector");
const formPlanSelect = document.getElementById("formPlanSelect");
const mesesSelect = document.getElementById("mesesSelect");
const planPreviewText = document.getElementById("planPreviewText");
const planCards = document.querySelectorAll(".plan-card");
const selectPlanBtns = document.querySelectorAll(".select-plan-btn");

const routineCards = document.querySelectorAll(".routine-card");
const routineDetailPanel = document.getElementById("routineDetailPanel");
const routineTitle = document.getElementById("routineTitle");
const routineDescription = document.getElementById("routineDescription");
const routineExercises = document.getElementById("routineExercises");
const useRoutineBtn = document.getElementById("useRoutineBtn");
const closeRoutineBtn = document.getElementById("closeRoutineBtn");
const rutinaPreferidaInput = document.getElementById("rutinaPreferidaInput");

const inscripcionForm = document.getElementById("inscripcionForm");
const nombreInput = document.getElementById("nombreInput");
const correoInput = document.getElementById("correoInput");
const telefonoInput = document.getElementById("telefonoInput");
const nombreError = document.getElementById("nombreError");
const correoError = document.getElementById("correoError");
const telefonoError = document.getElementById("telefonoError");
const formFeedback = document.getElementById("formFeedback");

const sumPlan = document.getElementById("sumPlan");
const sumDuracion = document.getElementById("sumDuracion");
const sumRutina = document.getElementById("sumRutina");
const sumDescuento = document.getElementById("sumDescuento");
const sumTotal = document.getElementById("sumTotal");

const menuCollapseEl = document.getElementById("menuPrincipal");

let rutinaActivaKey = "peso-libre";

function actualizarPlanActivo(planKey) {
  const data = PLANES_DATA[planKey] || PLANES_DATA.basico;

  planSelector.value = planKey;
  formPlanSelect.value = planKey;
  planPreviewText.textContent = data.resumen;

  planCards.forEach((card) => {
    card.classList.toggle("is-selected", card.dataset.plan === planKey);
  });

  actualizarResumen();
}

function actualizarResumen() {
  const planKey = formPlanSelect.value;
  const meses = Number(mesesSelect.value) || 1;
  const plan = PLANES_DATA[planKey] || PLANES_DATA.basico;
  const pctDescuento = DESCUENTOS_POR_MESES[meses] || 0;

  const subtotal = plan.precioMensual * meses;
  const montoDescuento = Math.round(subtotal * pctDescuento);
  const total = subtotal - montoDescuento;

  sumPlan.textContent = plan.nombre;
  sumDuracion.textContent = meses === 1 ? "1 mes" : `${meses} meses`;
  sumRutina.textContent = rutinaPreferidaInput.value.trim() || "Peso libre";
  sumDescuento.textContent = `Bs. ${montoDescuento}`;
  sumTotal.textContent = `Bs. ${total}`;
}

function mostrarDetalleRutina(key) {
  const info = RUTINAS_DATA[key];
  if (!info) return;

  rutinaActivaKey = key;
  routineTitle.textContent = info.titulo;
  routineDescription.textContent = info.descripcion;
  routineExercises.innerHTML = info.ejercicios.map((item) => `<li>${item}</li>`).join("");

  routineCards.forEach((card) => {
    card.classList.toggle("is-selected", card.dataset.routine === key);
  });

  routineDetailPanel.classList.add("is-open");
}

// Cerrar menú colapsable de Bootstrap al hacer clic en un enlace en móvil
if (menuCollapseEl) {
  menuCollapseEl.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      const bsCollapse = bootstrap.Collapse.getInstance(menuCollapseEl);
      if (bsCollapse) {
        bsCollapse.hide();
      }
    });
  });
}

// Eventos de planes
planSelector.addEventListener("change", (e) => actualizarPlanActivo(e.target.value));
formPlanSelect.addEventListener("change", (e) => actualizarPlanActivo(e.target.value));
mesesSelect.addEventListener("change", actualizarResumen);
rutinaPreferidaInput.addEventListener("input", actualizarResumen);

selectPlanBtns.forEach((btn) => {
  btn.addEventListener("click", (e) => {
    e.stopPropagation();
    actualizarPlanActivo(btn.dataset.plan);
    document.getElementById("inscripcion").scrollIntoView({ behavior: "smooth" });
  });
});

planCards.forEach((card) => {
  card.addEventListener("click", () => {
    actualizarPlanActivo(card.dataset.plan);
  });
});

// Eventos de rutinas
routineCards.forEach((card) => {
  card.addEventListener("click", () => mostrarDetalleRutina(card.dataset.routine));
  card.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      mostrarDetalleRutina(card.dataset.routine);
    }
  });
});

useRoutineBtn.addEventListener("click", () => {
  const info = RUTINAS_DATA[rutinaActivaKey];
  if (info) {
    rutinaPreferidaInput.value = info.titulo.split("—")[0].trim();
    actualizarResumen();
    document.getElementById("inscripcion").scrollIntoView({ behavior: "smooth" });
  }
});

closeRoutineBtn.addEventListener("click", () => {
  routineDetailPanel.classList.remove("is-open");
});

// Validación y envío del formulario
function validarFormulario() {
  let valido = true;

  const nombre = nombreInput.value.trim();
  const correo = correoInput.value.trim();
  const telefono = telefonoInput.value.trim();

  nombreError.textContent = "";
  correoError.textContent = "";
  telefonoError.textContent = "";

  if (nombre.length < 3) {
    nombreError.textContent = "Ingresa tu nombre completo (mínimo 3 caracteres).";
    valido = false;
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(correo)) {
    correoError.textContent = "Ingresa un correo electrónico válido.";
    valido = false;
  }

  const telRegex = /^[67]\d{7}$/;
  if (!telRegex.test(telefono)) {
    telefonoError.textContent = "Ingresa un celular boliviano de 8 dígitos (empieza con 6 o 7).";
    valido = false;
  }

  return valido;
}

inscripcionForm.addEventListener("submit", (e) => {
  e.preventDefault();
  formFeedback.className = "form-feedback mt-3";

  if (!validarFormulario()) {
    formFeedback.textContent = "Revisa los campos marcados antes de continuar.";
    formFeedback.classList.add("err");
    return;
  }

  formFeedback.textContent =
    `¡Listo, ${nombreInput.value.trim()}! Tu solicitud para ${sumPlan.textContent} (${sumDuracion.textContent}, ${sumTotal.textContent}) quedó registrada.`;
  formFeedback.classList.add("ok");
  inscripcionForm.reset();
  actualizarPlanActivo(planSelector.value);
});

// Estado inicial
actualizarPlanActivo("basico");
actualizarResumen();

// Teléfono: solo números
telefonoInput.addEventListener("input", () => {
  telefonoInput.value = telefonoInput.value.replace(/\D/g, "");
});

// Marcar campos inválidos
[[nombreInput, nombreError], [correoInput, correoError], [telefonoInput, telefonoError]].forEach(([inp, err]) => {
  inp.addEventListener("input", () => { err.textContent = ""; inp.classList.remove("is-invalid"); });
});

// Botón volver arriba + enlace activo del menú
const backTop = document.getElementById("backTop");
window.addEventListener("scroll", () => backTop.classList.toggle("show", window.scrollY > 600), { passive: true });

const navLinks = document.querySelectorAll("#menuPrincipal .nav-link");
const secciones = [...navLinks].map((a) => document.querySelector(a.getAttribute("href"))).filter(Boolean);
const observer = new IntersectionObserver((entries) => {
  entries.forEach((en) => {
    if (en.isIntersecting) {
      navLinks.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === `#${en.target.id}`));
    }
  });
}, { rootMargin: "-45% 0px -50% 0px" });
secciones.forEach((s) => observer.observe(s));

// Galería: ampliar foto en ventana modal
const imgModal = document.getElementById("imgModal");
if (imgModal) {
  imgModal.addEventListener("show.bs.modal", (e) => {
    const pic = document.getElementById("imgModalPic");
    pic.src = e.relatedTarget.dataset.src;
    pic.alt = e.relatedTarget.dataset.alt;
  });
}
