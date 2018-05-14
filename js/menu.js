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
var dependencies = {
    'dni': [
        'js/app.min.js'
    ],
    'iban': [
        'iban/js/iban.min.js',
        'iban/js/bancos.min.js',
        'iban/js/app.min.js'
    ],
    'qr': [
        'qr/js/jquery.qrcode.min.js',
        'qr/js/qrcode.min.js',
        'qr/js/html2canvas.min.js',
        'qr/js/JsBarcode.all.min.js',
        'qr/js/app2.min.js'
    ],
    'lorem': [
        'lorem/js/lorem.min.js',
        'lorem/js/app.min.js'
    ],
    'profiles': [
        'js/app.min.js',
        'iban/js/iban.min.js',
        'iban/js/bancos.min.js',
        'iban/js/app.min.js',
        'profiles/js/municipios.min.js',
        'profiles/js/provincias.min.js',
        'email/js/app.min.js',
        'password/js/app.min.js',
        'profiles/js/cnae.min.js',
        'profiles/js/nombres_empresa.min.js',
        'profiles/js/app2.min.js'
    ],
    'password': [
        'password/js/app2.min.js'
    ]
};

var loaded = {};

var storage_available = (typeof(Storage) !== "undefined");

$(document).ready(function() {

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

    $('#spinner').show();

    var menu_items = [];
    $('[data-role=menu]').each(function() {
        menu_items.push($(this).data('menu-id'));
    });

    if (!loaded[item]) {
        //TODO: Probarlo
        $("#container-" + item).load("templates/" + item + ".html", function () {
            $.each(dependencies[item], function (i, item) {
                $.getScript(item);
            });
        });
        loaded[item] = true;
    }

    $.each(menu_items, function(i, item) {
        $('#container-' + item).attr('hidden', 'hidden');
        $('#menu-' + item).removeClass('bg-info');
    });

    $(location).attr('hash', '#' + item);
    $('#container-' + item).removeAttr('hidden');
    $('#menu-' + item).addClass('bg-info');
    $('#title').html(_titles[item]);

    $('#spinner').hide();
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
