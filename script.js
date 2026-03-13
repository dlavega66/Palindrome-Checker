const textInput = document.getElementById("textInput");
const checkBtn = document.getElementById("checkBtn");
const result = document.getElementById("result");

function limpiarTexto(texto) {
  return texto
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]/g, "");
}

function esPalindromo(texto) {
  const textoLimpio = limpiarTexto(texto);
  const textoInvertido = textoLimpio.split("").reverse().join("");
  return textoLimpio !== "" && textoLimpio === textoInvertido;
}

function comprobarPalindromo() {
  const textoUsuario = textInput.value.trim();

  result.classList.remove("success", "error");

  if (textoUsuario === "") {
    result.textContent = "Por favor, escribe una palabra o frase.";
    result.classList.add("error");
    return;
  }

  if (esPalindromo(textoUsuario)) {
    result.textContent = `"${textoUsuario}" sí es un palíndromo.`;
    result.classList.add("success");
  } else {
    result.textContent = `"${textoUsuario}" no es un palíndromo.`;
    result.classList.add("error");
  }
}

checkBtn.addEventListener("click", comprobarPalindromo);

textInput.addEventListener("keypress", function (event) {
  if (event.key === "Enter") {
    comprobarPalindromo();
  }
});