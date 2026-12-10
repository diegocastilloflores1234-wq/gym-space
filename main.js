console.log("GYM SPACE listo");
 
const planSelect = document.getElementById("planSelect");
const resultadoPlan = document.getElementById("resultadoPlan");
 
const catalogoPlanes = {
  basico: {
    titulo: "Plan Básico",
    precio: 120,
    detalle: "Acceso en horario regular a áreas de entrenamiento."
  },
  intermedio: {
    titulo: "Plan Pro",
    precio: 180,
    detalle: "Acceso extendido + seguimiento de rutina mensual."
  },
  full: {
    titulo: "Plan Full Acceso",
    precio: 250,
    detalle: "Sin restricción horaria + todas las zonas y clases."
  }
};
 
function mostrarResumenPlan() {
  if (!planSelect || !resultadoPlan) return;
 
  const planSeleccionado = catalogoPlanes[planSelect.value] || catalogoPlanes.basico;
  resultadoPlan.textContent = `${planSeleccionado.titulo} — Bs. ${planSeleccionado.precio}/mes (${planSeleccionado.detalle})`;
}
 
if (planSelect) {
  planSelect.addEventListener("change", mostrarResumenPlan);
  mostrarResumenPlan();
}
 
const formInscripcion = document.getElementById("formInscripcion");
const nombreUsuario = document.getElementById("nombreUsuario");
const edadUsuario = document.getElementById("edadUsuario");
const mensajeValidacion = document.getElementById("mensajeValidacion");
 
if (formInscripcion) {
  formInscripcion.addEventListener("submit", function (evento) {
    evento.preventDefault();
 
    const nombre = nombreUsuario ? nombreUsuario.value.trim() : "";
    const edad = edadUsuario ? Number(edadUsuario.value) : NaN;
 
    if (nombre.length < 2 || Number.isNaN(edad) || edad < 14 || edad > 85) {
      mensajeValidacion.textContent =
        "Error: ingresa un nombre de al menos 2 letras y una edad válida entre 14 y 85 años.";
      mensajeValidacion.style.color = "#f87171";
      return;
    }
 
    mensajeValidacion.textContent = `Pre-inscripción válida para ${nombre} (${edad} años) en ${catalogoPlanes[planSelect.value].titulo}.`;
    mensajeValidacion.style.color = "#4ade80";
  });
}
 
