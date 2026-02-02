let formDataEigth = document.getElementById("formDataEigth");

formDataEigth.addEventListener("submit", function (event) {
  event.preventDefault();

  let texto = formDataEigth.querySelector("#texto").value;
  let textoInvertido = "";

  for (i = texto.length; i > 0; i--) {
    textoInvertido = textoInvertido + texto[i - 1];
  }
  formDataEigth.querySelector(
    "#showResult"
  ).textContent = `El texto intertido es: ${textoInvertido}`;
});
