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
    'password': 'Contraseñas',
    'otrosdc': 'Pasaporte y Seguridad social',
    'menu': 'Cronómetro online'
};

var dependencies = {
    dni: {
        deps: null,
        run: ['js/app.min.js']
    },
    iban: {
        deps: [
            'iban/js/iban.min.js',
            'iban/js/bancos.min.js'
        ],
        run: ['iban/js/app.min.js']
    },
    qr: {
        deps: [
            'qr/js/jquery.qrcode.min.js',
            'qr/js/qrcode.min.js',
            'qr/js/html2canvas.min.js',
            'qr/js/JsBarcode.all.min.js'
        ],
        run: ['qr/js/app2.min.js']
    },
    lorem: {
        deps: ['lorem/js/lorem.min.js'],
        run: ['lorem/js/app.min.js']
    },
    profiles: {
        deps: [
            'js/app.min.js',
            'iban/js/iban.min.js',
            'iban/js/bancos.min.js',
            'iban/js/app.min.js',
            'profiles/js/municipios.min.js',
            'profiles/js/provincias.min.js',
            'email/js/app.min.js',
            'password/js/app.min.js',
            'profiles/js/cnae.min.js',
            'profiles/js/nombres_empresa.min.js'
        ],
        run: ['profiles/js/app2.min.js']
    },
    password: {
        deps: null,
        run: ['password/js/app2.min.js']
    },
    otrosdc: {
        deps: ['profiles/js/provincias.min.js'],
        run: ['otrosdc/js/app.min.js']
    },
    crono: {
        deps: [
            'crono/js/webfont.min.js',
            'crono/js/load_font.js'
        ],
        run: ['crono/js/app.min.js']
    }
};

var loaded = {};

var storage_available = (typeof(Storage) !== "undefined");

var v = function() {
    return '?' + (Math.random() * 100000).toString();
};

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

        // var alert_dismissed = sessionStorage.getItem("ALERT");
        // if (alert_dismissed != 'DISMISSED') {
        //     $("#container-alert").load("templates/alert.html", function () {
        //         $('#alert-text').html(
        //             'Hemos detectado un problema con la carga dinámica en Chrome que obligaba a refrescar la página. ' +
        //             'Creemos que el problema está resuelto. Perdonad las molestias y muchas gracias a los que nos habéis avisado');
        //         $('#alert').alert();
        //     });
        // }
    }

    setTimeout(function() {
        if (!loaded[hash]) {
            run(hash);
        }
    }, 500);

    // $('#alert').on('closed.bs.alert', function () {
    //     if (storage_available) {
    //         sessionStorage.setItem("ALERT", 'DISMISSED');
    //     }
    // })

});

function getScripts(scripts, callback) {
    var progress = 0;
    scripts.forEach(function(script) {
        $.getScript(script + v(), function () {
            if (++progress == scripts.length) callback();
        });
    });
}

var run = function(item) {

    $("#container").hide();
    $('#spinner').show();

    var menu_items = [];
    $('[data-role=menu]').each(function() {
        menu_items.push($(this).data('menu-id'));
    });

    if (!loaded[item]) {
        $("#container-" + item).load("templates/" + item + ".html", function () {
            if (dependencies[item].deps) {
                getScripts(dependencies[item].deps, function () {
                    getScripts(dependencies[item].run, function() {});
                });
            } else {
                getScripts(dependencies[item].run, function() {});
            }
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
