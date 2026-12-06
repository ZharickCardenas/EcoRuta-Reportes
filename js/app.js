const form = document.getElementById("reporteForm");
const message = document.getElementById("formMessage");
const submitButton = document.getElementById("submitButton");
const description = document.getElementById("descripcion");
const charCount = document.getElementById("charCount");
const progressBar = document.getElementById("progressBar");
const progressText = document.getElementById("progressText");
const reportCode = document.getElementById("codigoReporte");

document.getElementById("year").textContent = new Date().getFullYear();

// No permite seleccionar fechas futuras para el suceso.
const dateInput = document.getElementById("fecha");
const today = new Date();
const localToday = new Date(today.getTime() - today.getTimezoneOffset() * 60000)
  .toISOString().slice(0, 10);
dateInput.max = localToday;
dateInput.value = localToday;

function createReportCode() {
  const date = new Date();
  const datePart = date.toISOString().slice(2, 10).replaceAll("-", "");
  const randomPart = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `ECO-${datePart}-${randomPart}`;
}

function updateCharacterCount() {
  charCount.textContent = `${description.value.length} / 1500`;
}

function updateProgress() {
  const requiredFields = [...form.querySelectorAll("[required]")];
  const completed = requiredFields.filter((field) => {
    if (field.type === "checkbox") return field.checked;
    return field.value.trim() !== "";
  }).length;
  const percentage = Math.round((completed / requiredFields.length) * 100);
  progressBar.style.width = `${percentage}%`;
  progressText.textContent = `${percentage}% completado`;
}

function showMessage(type, text) {
  message.className = `form-message ${type}`;
  message.textContent = text;
}

description.addEventListener("input", updateCharacterCount);
form.addEventListener("input", updateProgress);
form.addEventListener("change", updateProgress);
updateCharacterCount();
updateProgress();

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  message.className = "form-message";
  message.textContent = "";

  if (!form.reportValidity()) return;

  reportCode.value = createReportCode();
  submitButton.disabled = true;
  submitButton.textContent = "Enviando reporte...";

  try {
    const response = await fetch(form.action, {
      method: "POST",
      body: new FormData(form),
      headers: { Accept: "application/json" }
    });

    if (response.ok) {
      const sentCode = reportCode.value;
      showMessage(
        "success",
        `¡Reporte enviado correctamente! Tu código de referencia es ${sentCode}. Conserva este código para futuras consultas.`
      );
      form.reset();
      dateInput.value = localToday;
      updateCharacterCount();
      updateProgress();
    } else {
      let detail = "No fue posible enviar el reporte. Verifica la configuración del servicio e inténtalo nuevamente.";
      try {
        const data = await response.json();
        if (data.errors?.length) detail = data.errors.map((item) => item.message).join(" ");
      } catch (_) {}
      showMessage("error", detail);
    }
  } catch (error) {
    showMessage(
      "error",
      "No se pudo establecer conexión. Revisa tu internet e inténtalo nuevamente."
    );
  } finally {
    submitButton.disabled = false;
    submitButton.innerHTML = 'Enviar reporte <span>↗</span>';
  }
});
