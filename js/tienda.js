$(document).ready(function() {
    let carrito = [];

    // Función para actualizar el carrito
    function actualizarCarrito() {
        const carritoItems = $('#carrito-items');
        const contadorCarrito = $('#carrito-contador');
        const totalPrecio = $('#total-precio');

        // Limpiar carrito
        carritoItems.empty();

        if (carrito.length === 0) {
            carritoItems.html('<p class="carrito-vacio">El carrito está vacío</p>');
            contadorCarrito.text('0');
            totalPrecio.text('0,00€');
            return;
        }

        // Añadir items al carrito
        let total = 0;
        let totalItems = 0;

        carrito.forEach((item, index) => {
            const subtotal = item.precio * item.cantidad;
            total += subtotal;
            totalItems += item.cantidad;

            const itemHTML = `
                <div class="item-carrito">
                    <h4>${item.nombre}</h4>
                    <div class="item-info">
                        <span>Cantidad: ${item.cantidad}</span>
                        <span>${subtotal.toFixed(2)}€</span>
                    </div>
                    <button class="btn-eliminar" data-index="${index}">Eliminar</button>
                </div>
            `;
            carritoItems.append(itemHTML);
        });

        contadorCarrito.text(totalItems);
        totalPrecio.text(total.toFixed(2) + '€');

        // Añadir efecto de fade in a los nuevos items
        $('.item-carrito').hide().fadeIn(300);
    }

    // Añadir producto al carrito
    $('.btn-agregar').click(function() {
        const productoDiv = $(this).closest('.producto-item');
        const id = productoDiv.data('id');
        const nombre = productoDiv.data('nombre');
        const precio = parseFloat(productoDiv.data('precio'));
        const cantidad = parseInt(productoDiv.find('.cantidad-input').val());

        // Buscar si el producto ya está en el carrito
        const productoExistente = carrito.find(item => item.id === id);

        if (productoExistente) {
            productoExistente.cantidad += cantidad;
        } else {
            carrito.push({
                id: id,
                nombre: nombre,
                precio: precio,
                cantidad: cantidad
            });
        }

        // Efecto visual en el botón
        $(this).text('✓ Añadido').css('background-color', '#27ae60');
        
        setTimeout(() => {
            $(this).text('Añadir al Carrito').css('background-color', '');
        }, 1000);

        actualizarCarrito();
    });

    // Eliminar producto del carrito
    $(document).on('click', '.btn-eliminar', function() {
        const index = $(this).data('index');
        
        // Efecto de fade out antes de eliminar
        $(this).closest('.item-carrito').fadeOut(300, function() {
            carrito.splice(index, 1);
            actualizarCarrito();
        });
    });

    // Finalizar compra
    $('#btn-finalizar').click(function() {
        if (carrito.length === 0) {
            alert('El carrito está vacío');
            return;
        }

        const total = carrito.reduce((sum, item) => sum + (item.precio * item.cantidad), 0);
        const mensaje = `¡Compra finalizada!\n\nTotal: ${total.toFixed(2)}€\n\nGracias por tu compra.`;
        
        alert(mensaje);
        carrito = [];
        actualizarCarrito();
    });

    // Validar cantidad mínima
    $('.cantidad-input').on('input', function() {
        if ($(this).val() < 1) {
            $(this).val(1);
        }
        if ($(this).val() > 10) {
            $(this).val(10);
        }
    });
});
