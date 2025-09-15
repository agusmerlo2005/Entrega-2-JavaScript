// Definimos la clase Producto para tener un modelo de datos claro
class Producto {
    constructor(id, nombre, precio, imagen) {
        this.id = id;
        this.nombre = nombre;
        this.precio = precio;
        this.imagen = imagen;
    }
}

// Array de objetos con los productos disponibles
const productos = [
    new Producto(1, 'Espresso', 2.5, 'img/espresso.png'),
    new Producto(2, 'Cappuccino', 3.0, 'img/capuccino.png'),
    new Producto(3, 'Latte', 3.5, 'img/latte.png'),
    new Producto(4, 'Americano', 2.0, 'img/americano.png')
];

// Variables y selectores del DOM
const listaProductosDOM = document.getElementById('lista-productos');
const carritoContenedorDOM = document.getElementById('carrito-contenedor');
const totalCarritoDOM = document.getElementById('total-carrito');
const comprarBtn = document.getElementById('comprar-btn');
const vaciarBtn = document.getElementById('vaciar-btn');

let carrito = [];

// Función para inicializar la aplicación
document.addEventListener('DOMContentLoaded', () => {
    cargarCarritoDeLocalStorage();
    renderizarProductos();
    renderizarCarrito();
});

// --- Funciones principales ---

// Renderiza los productos disponibles en el DOM
function renderizarProductos() {
    listaProductosDOM.innerHTML = ''; // Limpiamos el contenedor
    productos.forEach(producto => {
        const card = document.createElement('div');
        card.classList.add('producto-card');
        card.innerHTML = `
            <h3>${producto.nombre}</h3>
            <img src="${producto.imagen}" alt="${producto.nombre}">
            <p>Precio: $${producto.precio.toFixed(2)}</p>
            <button class="agregar-btn" data-id="${producto.id}">Agregar al carrito</button>
        `;
        listaProductosDOM.appendChild(card);
    });

    // Añadimos el evento a todos los botones de "Agregar"
    document.querySelectorAll('.agregar-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const idProducto = parseInt(e.target.dataset.id);
            agregarAlCarrito(idProducto);
        });
    });
}

// Agrega un producto al carrito
function agregarAlCarrito(id) {
    const productoExistente = carrito.find(item => item.id === id);

    if (productoExistente) {
        productoExistente.cantidad++;
    } else {
        const productoAAgregar = productos.find(p => p.id === id);
        if (productoAAgregar) {
            carrito.push({ ...productoAAgregar, cantidad: 1 });
        }
    }
    guardarCarritoEnLocalStorage();
    renderizarCarrito();
}

// Renderiza los productos en el carrito
function renderizarCarrito() {
    carritoContenedorDOM.innerHTML = '';
    let total = 0;

    if (carrito.length === 0) {
        carritoContenedorDOM.innerHTML = '<p>El carrito está vacío.</p>';
    } else {
        carrito.forEach(item => {
            const itemElemento = document.createElement('div');
            itemElemento.classList.add('carrito-item');
            itemElemento.innerHTML = `
                <p>${item.nombre} x ${item.cantidad}</p>
                <p>$${(item.precio * item.cantidad).toFixed(2)}</p>
                <button class="eliminar-item" data-id="${item.id}">X</button>
            `;
            carritoContenedorDOM.appendChild(itemElemento);
            total += item.precio * item.cantidad;
        });
    }

    totalCarritoDOM.textContent = total.toFixed(2);

    // Añadimos el evento a los botones de "Eliminar"
    document.querySelectorAll('.eliminar-item').forEach(btn => {
        btn.addEventListener('click', (e) => {
            const idProducto = parseInt(e.target.dataset.id);
            eliminarDelCarrito(idProducto);
        });
    });
}

// Elimina un producto del carrito
function eliminarDelCarrito(id) {
    carrito = carrito.filter(item => item.id !== id);
    guardarCarritoEnLocalStorage();
    renderizarCarrito();
}

// Vacía completamente el carrito
function vaciarCarrito() {
    carrito = [];
    guardarCarritoEnLocalStorage();
    renderizarCarrito();
    alert('El carrito ha sido vaciado.');
}

// Simula la compra
function comprar() {
    if (carrito.length > 0) {
        alert('¡Gracias por tu compra!');
        console.log('Compra finalizada. Detalles del pedido:', carrito);
        console.log('Costo final:', totalCarritoDOM.textContent);
        vaciarCarrito();
    } else {
        alert('El carrito está vacío. Agrega productos antes de comprar.');
    }
}

// --- LocalStorage ---

// Guarda el carrito en el localStorage
function guardarCarritoEnLocalStorage() {
    localStorage.setItem('carrito', JSON.stringify(carrito));
}

// Carga el carrito del localStorage al iniciar la app
function cargarCarritoDeLocalStorage() {
    const carritoGuardado = localStorage.getItem('carrito');
    if (carritoGuardado) {
        carrito = JSON.parse(carritoGuardado);
    }
}

// --- Event Listeners principales ---
comprarBtn.addEventListener('click', comprar);
vaciarBtn.addEventListener('click', vaciarCarrito);