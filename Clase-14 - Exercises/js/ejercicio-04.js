let formDataFour = document.getElementById("formDataFour");
formDataFour.addEventListener("submit", function (event) {
  event.preventDefault();

  let myArray = [];
  let num1 = parseInt(formDataFour.querySelector("#numOne").value);
  let num2 = parseInt(formDataFour.querySelector("#numTwo").value);
  let num3 = parseInt(formDataFour.querySelector("#numThree").value);
  let num4 = parseInt(formDataFour.querySelector("#numFour").value);
  let num5 = parseInt(formDataFour.querySelector("#numFive").value);
  let finalResult = "";

  myArray.push(num1, num2, num3, num4, num5);

  for (i = 0; i < myArray.length; i++) {
    finalResult +=
      myArray[i] % 2 == 0
        ? "El número " + myArray[i] + " es par. "
        : "El número " + myArray[i] + " es impar. ";
  }

  formDataFour.querySelector("#showResult").textContent = finalResult;
});
