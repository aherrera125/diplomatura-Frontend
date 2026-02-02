let formDataSeven = document.getElementById("formDataSeven");

formDataSeven.addEventListener("submit", function (event) {
  event.preventDefault();

  let palabra = formDataSeven.querySelector("#palabra").value;
  let contador = 0;

  for (i = 0; i < palabra.length; i++) {
    switch (palabra[i]) {
      case "a":
        contador = contador + 1;
        break;
      case "e":
        contador = contador + 1;
        break;
      case "i":
        contador = contador + 1;
        break;
      case "o":
        contador = contador + 1;
        break;
      case "u":
        contador = contador + 1;
        break;
      /*default:
        contador = 0;
        break;*/
    }
    /*if (
      palabra[i] == "a" ||
      palabra[i] == "e" ||
      palabra[i] == "i" ||
      palabra[i] == "o" ||
      palabra[i] == "u"
    ) {
      contador = contador + 1;
    }*/
  }

  formDataSeven.querySelector(
    "#showResult"
  ).textContent = `La palabra tienen ${contador} vocales.`;
});
