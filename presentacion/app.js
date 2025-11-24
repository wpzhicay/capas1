import readline from "readline";
import { agregarProducto, obtenerProductos } from "../logica/productos_service.js";

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

console.log("=== SISTEMA SIMPLE DE PRODUCTOS ===");

function menu() {
  console.log("\n1. Agregar producto");
  console.log("2. Listar productos");
  console.log("3. Salir\n");

  rl.question("Elige una opción: ", (opcion) => {
    switch (opcion) {
      case "1":
        agregarProductoFlow();
        break;
      case "2":
        listarFlow();
        break;
      case "3":
        rl.close();
        break;
      default:
        console.log("Opción inválida.");
        menu();
    }
  });
}

function agregarProductoFlow() {
  rl.question("Nombre del producto: ", (nombre) => {

    // 🔁 BUCLE para validar hasta que el precio sea correcto
    function pedirPrecio() {
      rl.question("Precio: ", (precioStr) => {
        const precio = parseFloat(precioStr);

        if (isNaN(precio)) {
          console.log("❌ Precio inválido. Intenta nuevamente.");
          return pedirPrecio(); // 🔄 vuelve a pedir el precio
        }

        const producto = agregarProducto(nombre, precio);
        console.log("✔ Producto guardado:", producto);
        menu();
      });
    }

    pedirPrecio(); // ▶️ inicia la validación del precio
  });
}

function listarFlow() {
  console.log("\n📦 Lista de productos:");
  console.table(obtenerProductos());
  menu();
}

menu();
