let formDataSix = document.getElementById("formDataSix");
formDataSix.addEventListener("submit", function (event) {
  event.preventDefault();

  let myArray = ["Juan", "Pedro", "Maria", "Jose", "Agustina"];
  let name = formDataSix.querySelector("#nombre").value;
  let matchName = "";
  let finalResult = ";";

  for (i = 0; i < myArray.length; i++) {
    name == myArray[i] ? (matchName = myArray[i]) : matchName;
  }

  matchName != ""
    ? (finalResult = `Adivinaste el nombre, es ${matchName}`)
    : (finalResult = `No adivinaste el nombre`);

  formDataSix.querySelector("#showResult").textContent = finalResult;
});
