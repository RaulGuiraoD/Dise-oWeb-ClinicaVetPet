$(document).ready(function() {
    // Datepicker para la fecha de cita
    $('#fecha-cita').datepicker({
        dateFormat: 'dd/mm/yy',
        minDate: 0, // No permitir fechas pasadas
        maxDate: '+3M', // Máximo 3 meses adelante
        firstDay: 1, // Lunes como primer día
        dayNamesMin: ['Do', 'Lu', 'Ma', 'Mi', 'Ju', 'Vi', 'Sa'],
        monthNames: ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
                    'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'],
        monthNamesShort: ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun',
                        'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic']
    });

    // Autocompletar para el campo de hora
    const horasDisponibles = [
        '09:00', '09:30', '10:00', '10:30', '11:00', '11:30',
        '12:00', '12:30', '13:00', '13:30', '16:00', '16:30',
        '17:00', '17:30', '18:00', '18:30', '19:00', '19:30'
    ];

    $('#hora-cita').autocomplete({
        source: horasDisponibles,
        minLength: 0
    }).focus(function() {
        $(this).autocomplete('search', '');
    });

    // Tooltips para ayudar al usuario
    $('input[title], select[title], textarea[title]').tooltip({
        position: {
            my: 'center bottom-10',
            at: 'center top'
        },
        show: {
            effect: 'fadeIn',
            duration: 200
        },
        hide: {
            effect: 'fadeOut',
            duration: 200
        }
    });

    // Validación y envío del formulario
    $('#form-contacto').submit(function(e) {
        e.preventDefault();

        // Validar que los campos requeridos estén llenos
        const nombre = $('#nombre').val().trim();
        const email = $('#email').val().trim();
        const telefono = $('#telefono').val().trim();
        const fechaCita = $('#fecha-cita').val().trim();
        const motivo = $('#motivo').val();
        const privacidad = $('#privacidad').is(':checked');

        if (!nombre || !email || !telefono || !fechaCita || !motivo) {
            alert('Por favor, completa todos los campos obligatorios');
            return;
        }

        if (!privacidad) {
            alert('Debes aceptar la política de privacidad');
            return;
        }

        // Validar formato de teléfono
        const telefonoRegex = /^[0-9]{9}$/;
        if (!telefonoRegex.test(telefono)) {
            alert('El teléfono debe tener 9 dígitos');
            return;
        }

        // Mostrar mensaje de confirmación con efecto
        $('#form-contacto').fadeOut(300, function() {
            $('#mensaje-confirmacion').fadeIn(300);
        });

        // Resetear formulario después de 3 segundos
        setTimeout(function() {
            $('#mensaje-confirmacion').fadeOut(300, function() {
                $('#form-contacto')[0].reset();
                $('#form-contacto').fadeIn(300);
            });
        }, 3000);
    });

    // Efecto de transición en los selects
    $('select').change(function() {
        $(this).css({
            'background-color': '#e0f7f4',
            'transition': 'background-color 0.3s ease'
        });
        setTimeout(() => {
            $(this).css('background-color', '');
        }, 500);
    });
});
