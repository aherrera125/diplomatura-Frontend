class alumno {
  constructor(nombre, nota) {
    this.nombre = nombre;
    this.nota = nota;
  }

  promedio(suma, cant) {
    let promedio = suma / cant;
    return promedio;
  }
}

const formData = document.getElementById("formData");
const save = formData.querySelector("#save");
const show = formData.querySelector("#show");
const display = formData.querySelector("#display");

let myArray = [];

save.addEventListener("click", (e) => {
  e.preventDefault();

  let nombre = formData.querySelector("#nombre").value;
  let nota = formData.querySelector("#nota").value;

  myArray.push(new alumno(nombre, nota));

  formData.querySelector("#nombre").value = "";
  formData.querySelector("#nota").value = "";
});

show.addEventListener("click", (e) => {
  e.preventDefault();

  let helper = new alumno("", 0);
  let suma = 0;

  myArray.forEach((element) => {
    suma += parseInt(element.nota);
  });
  display.textContent =
    "El promedio de las notas de los alumnos es: " +
    helper.promedio(suma, myArray.length);
});
