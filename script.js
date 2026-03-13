const textInput = document.getElementById("textInput");
const checkBtn = document.getElementById("checkBtn");
const result = document.getElementById("result");
const resultCard = document.getElementById("resultCard");
const resultIcon = document.getElementById("resultIcon");
const loadingBox = document.getElementById("loadingBox");

// Limpia el texto antes de compararlo
function limpiarTexto(texto) {
  return texto
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]/g, "");
}

// Compara el texto limpio con su versión invertida
function esPalindromo(texto) {
  const textoLimpio = limpiarTexto(texto);
  const textoInvertido = textoLimpio.split("").reverse().join("");
  return textoLimpio !== "" && textoLimpio === textoInvertido;
}

function resetAnimacion() {
  result.classList.remove("pop", "shake");
  void result.offsetWidth;
}

function mostrarCarga() {
  loadingBox.classList.remove("hidden");
  resultCard.classList.add("hidden");
}

function ocultarCarga() {
  loadingBox.classList.add("hidden");
}

function mostrarResultado(textoUsuario) {
  result.classList.remove("success", "error");
  resetAnimacion();

  if (textoUsuario === "") {
    result.textContent = "Por favor, escribe una palabra o frase para analizar.";
    result.classList.add("error", "shake");
    resultIcon.textContent = "!";
    resultCard.classList.remove("hidden");
    return;
  }

  if (esPalindromo(textoUsuario)) {
    result.textContent = `"${textoUsuario}" sí es un palíndromo.`;
    result.classList.add("success", "pop");
    resultIcon.textContent = "✓";
  } else {
    result.textContent = `"${textoUsuario}" no es un palíndromo.`;
    result.classList.add("error", "pop");
    resultIcon.textContent = "✕";
  }

  resultCard.classList.remove("hidden");
}
// Pequeña espera para mostrar el efecto de carg
function comprobarPalindromo() {
  const textoUsuario = textInput.value.trim();

  mostrarCarga();

  setTimeout(() => {
    ocultarCarga();
    mostrarResultado(textoUsuario);
  }, 1200);
}

checkBtn.addEventListener("click", comprobarPalindromo);

// También permite comprobar con Enter
textInput.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    comprobarPalindromo();
  }
});