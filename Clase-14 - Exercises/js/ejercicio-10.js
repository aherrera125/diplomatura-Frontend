let formDataTen = document.getElementById("formDataTen");
formDataTen.addEventListener("submit", function (event) {
  event.preventDefault();

  let numero = Math.floor(Math.random() * 20);
  let numAdivinar = formDataTen.querySelector("#numLuck").value;
  let pista = [];

  if (numero % 2 == 0) {
    pista.push("<li>El numero es par</li>");
  } else {
    pista.push("<li>El numero es impar</li>");
  }

  if (numero > 10) {
    pista.push("<li>El numero es mayor que 10</li>");
  } else {
    pista.push("<li>El numero es menor que 10</li>");
  }

  if (numero == numAdivinar) {
    result = `ADIVINASTE!!! el número es ${numero}`;
  } else {
    result = pista;
  }

  formDataTen.querySelector("#showResult").innerHTML = `<ul>${result}</ul>`;
});
