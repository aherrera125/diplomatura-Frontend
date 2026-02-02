let formDataThree = document.getElementById("formDataThree");

formDataThree.addEventListener("submit", function (event) {
  event.preventDefault();

  let listArray = [];

  let prodOne = formDataThree.querySelector("#prodOne").value;
  let prodTwo = formDataThree.querySelector("#prodTwo").value;
  let prodThree = formDataThree.querySelector("#prodThree").value;

  listArray.push(prodOne, prodTwo, prodThree);
  document.querySelector("#showMessageThree").textContent = "Ver consola";

  console.log("Esta es la lista de productos: " + listArray);
});
