let formDataNine = document.getElementById("formDataNine");
formDataNine.addEventListener("submit", function (event) {
  event.preventDefault();

  let numInicio = parseInt(formDataNine.querySelector("#inicio").value);
  let numFin = parseInt(formDataNine.querySelector("#fin").value);
  let numArray = [];

  for (i = numInicio; i <= numFin; i++) {
    let primo = true;
    if (i % 1 == 0 && i % i == 0) {
      for (j = 2; j < i; j++) {
        if (i % j == 0) {
          primo = false;
        }
      }
    }
    if (primo) {
      numArray.push(i);
    }
  }

  formDataNine.querySelector(
    "#showResult"
  ).textContent = `Los números primos del rango son ${numArray}`;
});
