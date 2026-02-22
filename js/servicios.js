$(document).ready(function() {
    // Inicializar accordion de jQuery UI
    $('#accordion').accordion({
        collapsible: true,
        active: false,    
        heightStyle: 'content',
        animate: {
            duration: 300,
            easing: 'swing'
        },
        icons: {
            header: 'ui-icon-circle-plus',
            activeHeader: 'ui-icon-circle-minus'
        }
    });

    // Efecto hover en las tarjetas de servicio (si las hay fuera del accordion)
    $('.servicio-card').hover(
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

    // Efecto en los botones
    $('.btn-secondary').hover(
        function() {
            $(this).css({
                'transform': 'translateY(-2px)',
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
