let formDataOne = document.getElementById("formDataOne");

formDataOne.addEventListener("submit", function (e) {
  e.preventDefault();

  let nombre = formDataOne.querySelector("#nombre").value;
  let edad = formDataOne.querySelector("#edad").value;

  let message = `¡Hola, ${nombre}! Tienes ${edad} años.`;

  formDataOne.querySelector("#showMessage").textContent = message;
});
