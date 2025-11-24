
import { guardarEnBD, listarBD } from "../datos/productos_db.js";

const IVA = 0.15;

export function calcularPrecioFinal(precio) {
  return precio + precio * IVA;
}

export function agregarProducto(nombre, precio) {
  const precioFinal = calcularPrecioFinal(precio);

  const nuevoProducto = {
    nombre,
    precio,
    precioFinal
  };

  guardarEnBD(nuevoProducto);

  return nuevoProducto;
}

export function obtenerProductos() {
  return listarBD();
}
