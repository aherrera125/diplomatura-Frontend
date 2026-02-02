let formDataFive = document.getElementById("formDataFive");
formDataFive.addEventListener("submit", function (event) {
  event.preventDefault();

  let notaUno = parseInt(formDataFive.querySelector("#notaUno").value);
  let notaDos = parseInt(formDataFive.querySelector("#notaDos").value);
  let notaTres = parseInt(formDataFive.querySelector("#notaTres").value);
  let notaCuatro = parseInt(formDataFive.querySelector("#notaCuatro").value);
  let notaCinco = parseInt(formDataFive.querySelector("#notaCinco").value);
  let myArray = [notaUno, notaDos, notaTres, notaCuatro, notaCinco];
  let result = 0;

  for (i = 0; i < myArray.length; i++) {
    result += myArray[i];
  }
  result = result / myArray.length;
  formDataFive.querySelector(
    "#showResult"
  ).textContent = `el promedio de todas las notas es: ${result}`;
});
