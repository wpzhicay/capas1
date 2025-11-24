
let productos = []; 
export function guardarEnBD(producto) {
  productos.push(producto);
}

export function listarBD() {
  return productos;
}
