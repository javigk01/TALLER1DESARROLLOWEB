// Carrito de compras - array de objetos
let carrito = [];
let contadorProductos = 1000; // Para generar IDs únicos para productos nuevos

// Elementos del DOM
const carritoIcon = document.getElementById('carrito-icon');
const carritoDropdown = document.getElementById('carrito-dropdown');
const carritoContador = document.getElementById('carrito-contador');
const carritoItems = document.getElementById('carrito-items');
const carritoTotal = document.getElementById('carrito-total');
const vaciarCarritoBtn = document.getElementById('vaciar-carrito');
const addProductForm = document.getElementById('add-product-form');

// Event Listeners
document.addEventListener('DOMContentLoaded', function() {
    // Agregar event listeners a botones existentes
    agregarEventListenersProductos();
    
    // Event listener para hover del carrito
    carritoIcon.addEventListener('mouseenter', mostrarCarrito);
    carritoDropdown.addEventListener('mouseleave', ocultarCarrito);
    
    // Event listener para vaciar carrito
    vaciarCarritoBtn.addEventListener('click', vaciarCarrito);
    
    // Event listener para agregar producto
    addProductForm.addEventListener('submit', agregarNuevoProducto);
});

// Función para agregar event listeners a botones de productos
function agregarEventListenersProductos() {
    const botonesAgregar = document.querySelectorAll('.add-to-cart');
    botonesAgregar.forEach(boton => {
        boton.addEventListener('click', function() {
            const producto = this.closest('.product');
            agregarAlCarrito(producto);
        });
    });
}

// Función para agregar producto al carrito
function agregarAlCarrito(productoElement) {
    const id = productoElement.dataset.id;
    const nombre = productoElement.dataset.name;
    const precio = parseInt(productoElement.dataset.price);
    const imagen = productoElement.dataset.image;
    
    const productoExistente = carrito.find(item => item.id === id);
    
    if (productoExistente) {
        productoExistente.cantidad += 1;
    } else {
        const nuevoProducto = {
            id: id,
            nombre: nombre,
            precio: precio,
            imagen: imagen,
            cantidad: 1
        };
        carrito.push(nuevoProducto);
    }
    
    actualizarCarrito();
    mostrarFeedback(productoElement);
}

// Función para mostrar feedback visual al agregar producto
function mostrarFeedback(productoElement) {
    const boton = productoElement.querySelector('.add-to-cart');
    const textoOriginal = boton.textContent;
    
    boton.textContent = '¡Agregado!';
    boton.style.background = 'linear-gradient(135deg, #059669, #047857)';
    
    setTimeout(() => {
        boton.textContent = textoOriginal;
        boton.style.background = 'linear-gradient(135deg, #8B5CF6, #A855F7)';
    }, 1000);
}

// Función para actualizar la interfaz del carrito
function actualizarCarrito() {
    carritoItems.innerHTML = '';
    
    if (carrito.length === 0) {
        carritoItems.innerHTML = '<div class="carrito-vacio">El carrito está vacío</div>';
    } else {
        carrito.forEach(item => {
            const itemElement = crearElementoCarrito(item);
            carritoItems.appendChild(itemElement);
        });
    }
    
    const total = carrito.reduce((total, item) => total + (item.precio * item.cantidad), 0);
    carritoTotal.textContent = total.toLocaleString();
}

// Función para crear elemento HTML de item del carrito (formato tabla)
function crearElementoCarrito(item) {
    const div = document.createElement('div');
    div.className = 'carrito-item';
    
    div.innerHTML = `
        <img src="${item.imagen}" alt="${item.nombre}">
        <div class="carrito-item-name">${item.nombre}</div>
        <div class="carrito-item-price">$${item.precio.toLocaleString()}</div>
        <div class="carrito-item-cantidad">x${item.cantidad}</div>
    `;
    
    return div;
}

// Función para mostrar el carrito
function mostrarCarrito() {
    carritoDropdown.classList.add('show');
}

// Función para ocultar el carrito
function ocultarCarrito() {
    setTimeout(() => {
        if (!carritoDropdown.matches(':hover')) {
            carritoDropdown.classList.remove('show');
        }
    }, 100);
}

// Función para vaciar el carrito
function vaciarCarrito() {
    carrito = [];
    actualizarCarrito();
    carritoDropdown.classList.remove('show');
}

// Función para agregar nuevo producto desde el formulario
function agregarNuevoProducto(e) {
    e.preventDefault();
    
    const nombre = document.getElementById('nombre').value;
    const atributo1 = document.getElementById('atributo1').value;
    const atributo2 = document.getElementById('atributo2').value;
    const atributo3 = document.getElementById('atributo3').value;
    const imagen = document.getElementById('imagen').value;
    const precio = parseInt(document.getElementById('precio').value);
    
    if (precio < 1000) {
        alert('El precio del artículo debe ser mayor o igual a $1.000');
        return;
    }
    
    contadorProductos++;
    const id = contadorProductos.toString();
    
    const productoHTML = `
        <div class="product" data-id="${id}" data-name="${nombre}" data-price="${precio}" data-image="${imagen}">
            <img src="${imagen}" alt="${nombre}" class="product-image">
            <div class="product-details">
                <h2>${nombre}</h2>
                <ul>
                    <li>${atributo1}</li>
                    <li>${atributo2}</li>
                    <li>${atributo3}</li>
                </ul>
                <p>$ ${precio.toLocaleString()}</p>
                <button class="add-to-cart">Agregar al carrito</button>
            </div>
        </div>
    `;
    
    const productsContainer = document.querySelector('.products-container');
    productsContainer.insertAdjacentHTML('beforeend', productoHTML);
    
    const nuevoProducto = productsContainer.lastElementChild;
    const nuevoBoton = nuevoProducto.querySelector('.add-to-cart');
    nuevoBoton.addEventListener('click', function() {
        agregarAlCarrito(nuevoProducto);
    });

    addProductForm.reset();    
    alert('¡Producto agregado exitosamente!');
}