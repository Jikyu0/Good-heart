const data = [
  {
    nombre: "Necklace of Butterfly",
    descripcion: "Beautiful necklace with butterfly design.",
    precio: 25.99,
    imagen: "./src/imagen/butterfly.jfif",
    id: "23432252",
  },
  {
    nombre: "Necklace of Heart",
    descripcion: "Heart-shaped necklace.",
    precio: 19.99,
    imagen: "./src/imagen/heart.jfif",
    id: "23432253",
  },
  {
    nombre: "Necklace of Flowers",
    descripcion: "Charming necklace with flower patterns.",
    precio: 45.99,
    imagen: "./src/imagen/flowers.jfif",
    id: "23432254",
  },
  {
    nombre: "Necklace of Coquette",
    descripcion: "Elegant necklace for coquette fashion.",
    precio: 35.99,
    imagen: "./src/imagen/coquette.jfif",
    id: "23432255",
  },
];

function mostrarProductos() {
    const contenedor = document.getElementById("productos");
  
    const productosHTML = data
      .map(
        (producto) => `
          <div class="producto">
              <img src="${producto.imagen}" alt="${producto.nombre}">
              <h3>${producto.nombre}</h3>
              <p>${producto.descripcion}</p>
              <div class="precio-boton">
                <span>$${producto.precio}</span>
                <button onclick="verDetalleProducto('${producto.id}')">View Details</button>
              </div>
          </div>
      `
      )
      .join("");
  
    contenedor.innerHTML = productosHTML;
  }
  
function verDetalleProducto(id) {
  window.location.href = `./src/pages/detail.html?id=${id}`;
}

window.onload = mostrarProductos;


// Función para agregar productos al carrito
function agregarAlCarrito(idProducto) {
    // Buscar el producto por ID
    const producto = data.find((p) => p.id === idProducto);
  
    if (producto) {
      // Obtener el carrito actual desde localStorage o crear uno nuevo si no existe
      let carrito = JSON.parse(localStorage.getItem('carrito')) || [];
  
      // Verificar si el producto ya está en el carrito
      const productoEnCarrito = carrito.find((p) => p.id === idProducto);
  
      if (productoEnCarrito) {
        // Si ya está en el carrito, aumentar la cantidad
        productoEnCarrito.cantidad += 1;
      } else {
        // Si no está en el carrito, agregarlo con una cantidad de 1
        carrito.push({ ...producto, cantidad: 1 });
      }
  
      // Guardar el carrito actualizado en localStorage
      localStorage.setItem('carrito', JSON.stringify(carrito));
  
      // Mostrar una notificación al usuario
      alert(`${producto.nombre} ha sido añadido al carrito.`);
    }
  }
  
