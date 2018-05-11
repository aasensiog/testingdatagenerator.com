/**
 * Created by aasensio on 19/4/18.
 */

var default_item = '#dni';
var _titles = {
    'dni': 'NIF, NIE, CIF',
    'iban': 'IBAN, CCC, Tarjetas de crédito',
    'qr': 'Códigos de barras y QR',
    'lorem': 'Textos Lorem Ipsum',
    'profiles': 'Perfiles de usuario y empresas',
    'password': 'Contraseñas'
};

var storage_available = (typeof(Storage) !== "undefined");

$(document).ready(function() {

    $('#spinner').hide();

    var hash = ($(location).attr('hash') || default_item).substr(1);
    run(hash);

    $('[data-role=menu]').click(function() {
        run($(this).data('menu-id'));
    });

    $('#theme_btn').click(function() {
        change_theme();
    });

    if (storage_available) {
        var theme = sessionStorage.getItem("THEME");
        if (theme) {
            if (theme == 'ON') { //colors activated
                //pass
            } else { //colors desactivated
                change_theme();
            }
        }
    }


});

var run = function(item) {

    var menu_items = [];
    $('[data-role=menu]').each(function() {
        menu_items.push($(this).data('menu-id'));
    });

    $.each(menu_items, function(i, item) {
        $('#container-' + item).attr('hidden', 'hidden');
        $('#menu-' + item).removeClass('bg-info');
    });

    $(location).attr('hash', '#' + item);
    $('#container-' + item).removeAttr('hidden');
    $('#menu-' + item).addClass('bg-info');
    $('#title').html(_titles[item]);

};

var change_theme = function() {
    var classname = 'coloranimation',
        $theme_btn = $('#theme_btn');

    $("[data-role=theme]").each(function() {
        if ($(this).hasClass(classname)) {
            $(this).removeClass(classname);
            $theme_btn.html('Colores desactivados');
            if (storage_available) {
                sessionStorage.setItem("THEME", 'OFF')
            }
        } else {
            $(this).addClass(classname);
            $theme_btn.html('Colores activados');
            if (storage_available) {
                sessionStorage.setItem("THEME", 'ON')
            }
        }
    });
};
