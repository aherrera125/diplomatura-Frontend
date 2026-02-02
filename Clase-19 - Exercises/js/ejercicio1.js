class Producto {
  constructor(nombre, precio) {
    this.nombre = nombre;
    this.precio = precio;
  }

  mostrar(myArray) {
    myArray.forEach((element) => {
      console.log(
        "El nombre es: " + element.nombre + ", el precio es: " + element.precio
      );
    });
  }
}

let myArray = [
  { nombre: "camisa", precio: 60 },
  { nombre: "remera", precio: 30 },
  { nombre: "pantalon", precio: 40 },
  { nombre: "vestido", precio: 50 },
];

const prod = new Producto();
prod.mostrar(myArray);

let promesa = new Promise((resolve, reject) => {
  setTimeout(() => {
    myArray.push({ nombre: "sombrero", precio: 20 });
    resolve();
  }, 2000);
});

promesa
  .then(() => {
    console.log("Cargando nuevo producto...");
    prod.mostrar(myArray);
  })
  .catch((err) => console.error("Error:", err))
  .finally(() => console.log("Terminado"));
