/**
 * Created by aasensio on 19/4/18.
 */

var default_item = '#dni';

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

    //Reset keydown listener
    $(document).off("keydown");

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
                    getScripts(dependencies[item].run, function () {
                    });
                });
            } else {
                getScripts(dependencies[item].run, function () {});
            }
        });
        loaded[item] = true;
    } else {
        getScripts(dependencies[item].run, function () {});
    }

    $.each(menu_items, function(i, item) {
        $('#container-' + item).attr('hidden', 'hidden');
        $('#menu-' + item).removeClass('bg-info');
    });

    $(location).attr('hash', '#' + item);
    $('#container-' + item).removeAttr('hidden');
    $('#menu-' + item).addClass('bg-info');
    $('[data-role=titulo]').html(_titles[item]);
    $('#title').html(_titles[item]);

    ga('send', 'pageview', item);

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

var random_value_from_array = function(array) {
    return array[Math.floor(Math.random() * array.length)];
};
