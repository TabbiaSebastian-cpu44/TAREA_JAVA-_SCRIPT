// Selección de elementos
const form = document.querySelector("#registroForm");
const inputNombre = document.querySelector("#nombre");
const inputEdad = document.querySelector("#edad");
const mensaje = document.querySelector("#mensaje");

// Función para validar
function validarFormulario(event) {
  event.preventDefault(); // evita recarga

  const nombre = inputNombre.value.trim();
  const edad = parseInt(inputEdad.value);

  if (edad >= 18) {
    mensaje.textContent = `✅ Bienvenido, ${nombre}, tienes acceso al evento.`;
    mensaje.classList.remove("error");
    mensaje.classList.add("exito");
  } else {
    mensaje.textContent = `❌ Lo sentimos, ${nombre}, debes ser mayor de edad.`;
    mensaje.classList.remove("exito");
    mensaje.classList.add("error");
  }
}

// Event Listener
form.addEventListener("submit", validarFormulario);
