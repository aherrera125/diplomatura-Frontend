let formDataTwo = document.getElementById("formDataTwo");
formDataTwo.addEventListener("submit", function (event) {
  event.preventDefault();

  let numberOne = parseInt(formDataTwo.querySelector("#numberOne").value);
  let numberTwo = parseInt(formDataTwo.querySelector("#numberTwo").value);

  let resultSuma = numberOne + numberTwo;
  let resultResta = numberOne - numberTwo;
  let resultMult = numberOne * numberTwo;
  let resultDivi =
    numberTwo > 0 ? numberOne / numberTwo : "no se puede dividir en cero";

  formDataTwo.querySelector(
    "#showResult"
  ).textContent = `La suma es:${resultSuma}, la resta es:${resultResta}, la multiplicacion es: ${resultMult}, la division es: ${resultDivi}`;
});
