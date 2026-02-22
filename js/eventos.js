$(document).ready(function() {
    let eventosInscritos = [];

    // Login
    $('#login-form').submit(function(e) {
        e.preventDefault();
        
        const username = $('#username').val();
        
        // Simular login (acepta cualquier usuario/contraseña)
        if (username) {
            $('#nombre-usuario').text(username);
            
            // Transición suave entre secciones
            $('#login-section').fadeOut(300, function() {
                $('#eventos-section').fadeIn(300);
            });
        }
    });

    // Logout
    $('#btn-logout').click(function() {
        $('#eventos-section').fadeOut(300, function() {
            $('#login-section').fadeIn(300);
            $('#login-form')[0].reset();
            eventosInscritos = [];
            actualizarListaEventos();
        });
    });

    // Función para actualizar la lista de eventos inscritos
    function actualizarListaEventos() {
        const lista = $('#lista-mis-eventos');
        lista.empty();

        if (eventosInscritos.length === 0) {
            lista.html('<li class="evento-vacio">No estás inscrito en ningún evento</li>');
            return;
        }

        eventosInscritos.forEach((evento, index) => {
            const eventoHTML = `
                <li class="evento-inscrito" data-index="${index}">
                    <span class="evento-inscrito-nombre">${evento.nombre}</span>
                    <button class="btn-eliminar-evento" data-index="${index}">✕</button>
                </li>
            `;
            lista.append(eventoHTML);
        });

        // Hacer la lista ordenable con jQuery UI
        lista.sortable({
            placeholder: 'ui-state-highlight',
            start: function(event, ui) {
                ui.item.css({
                    'opacity': '0.7',
                    'transform': 'scale(1.05)'
                });
            },
            stop: function(event, ui) {
                ui.item.css({
                    'opacity': '1',
                    'transform': 'scale(1)'
                });
                
                // Actualizar el array según el nuevo orden
                const nuevosEventos = [];
                lista.find('.evento-inscrito').each(function() {
                    const index = $(this).data('index');
                    nuevosEventos.push(eventosInscritos[index]);
                });
                eventosInscritos = nuevosEventos;
                
                // Refrescar la lista para actualizar los índices
                actualizarListaEventos();
            },
            update: function(event, ui) {
                // Efecto visual al reordenar
                ui.item.effect('highlight', {color: '#b8e6df'}, 500);
            }
        });

        lista.disableSelection();
    }

    // Apuntarse a un evento
    $(document).on('click', '.btn-apuntarse', function() {
        const eventoCard = $(this).closest('.evento-card');
        const eventoId = eventoCard.data('evento-id');
        const eventoNombre = eventoCard.data('evento-nombre');

        // Verificar si ya está inscrito
        const yaInscrito = eventosInscritos.some(e => e.id === eventoId);
        
        if (yaInscrito) {
            alert('Ya estás inscrito en este evento');
            return;
        }

        // Añadir evento a la lista
        eventosInscritos.push({
            id: eventoId,
            nombre: eventoNombre
        });

        // Efecto visual en el botón
        $(this).text('✓ Inscrito').css('background-color', '#27ae60');
        $(this).prop('disabled', true);

        // Efecto en la tarjeta del evento
        eventoCard.effect('highlight', {color: '#d4edda'}, 1000);

        actualizarListaEventos();
    });

    // Eliminar evento de la lista
    $(document).on('click', '.btn-eliminar-evento', function() {
        const index = $(this).data('index');
        const eventoId = eventosInscritos[index].id;

        // Efecto de fade out
        $(this).closest('.evento-inscrito').fadeOut(300, function() {
            eventosInscritos.splice(index, 1);
            actualizarListaEventos();

            // Rehabilitar el botón de apuntarse
            $(`.evento-card[data-evento-id="${eventoId}"] .btn-apuntarse`)
                .text('Apuntarse')
                .css('background-color', '')
                .prop('disabled', false);
        });
    });

    // Efecto hover en las tarjetas de eventos
    $('.evento-card').hover(
        function() {
            $(this).css({
                'transform': 'translateY(-5px)',
                'transition': 'all 0.3s ease'
            });
        },
        function() {
            $(this).css({
                'transform': 'translateY(0)',
                'transition': 'all 0.3s ease'
            });
        }
    );
});
