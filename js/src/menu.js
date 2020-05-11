/**
 * Created by aasensio on 19/4/18.
 */

var default_item = '#dni';

var loaded = {};

// var storage_available = (typeof(Storage) !== "undefined");

var v = function() {
    return '?' + (Math.random() * 100000).toString();
};

// #################### COMMON ########################

var pad = function(str, max) {
	str = str.toString();
  	return str.length < max ? pad("0" + str, max) : str;
};

var reload_tooltips = function() {
	$('[data-toggle="tooltip"]').tooltip();
};

var alerta_copiado = function () {
	$(".snackbar").addClass("show");
    setTimeout(function(){
		$(".snackbar").removeClass("show");
	}, 1000);
};

var download = function(filename, text) {
	var element = document.createElement('a');
	element.setAttribute('href', 'data:text/plain;charset=utf-8,' + encodeURIComponent(text));
	element.setAttribute('download', filename);
	element.style.display = 'none';
	document.body.appendChild(element);
	element.click();
	document.body.removeChild(element);
    ga('send', {
        hitType: 'event',
        eventCategory: 'click',
        eventAction: 'DOWNLOAD',
        eventLabel: 'DOWNLOAD_FILE',
		eventValue: 1
    });
};

var numeroAleatorio = function(min, max) {
    return Math.round(Math.random() * (max - min) + min);
};

var random_value_from_array = function(array) {
    return array[Math.floor(Math.random() * array.length)];
};

var numero_aleatorio_digitos = function(digitos) {
    return pad(Math.floor((Math.random() * Math.pow(10, digitos))).toString(), digitos)
};

$(document).ready(function() {

    var hash = ($(location).attr('hash') || default_item).substr(1);
    run(hash);

    $('[data-role=menu]').click(function() {
        run($(this).data('menu-id'));
    });

    // $('#theme_btn').click(function() {
    //     change_theme();
    // });

    // if (storage_available) {
    //     var theme = sessionStorage.getItem("THEME");
    //     if (theme) {
    //         if (theme == 'ON') { //colors activated
    //             //pass
    //         } else { //colors desactivated
    //             change_theme();
    //         }
    //     }
    //
    //     // var alert_dismissed = sessionStorage.getItem("ALERT");
    //     // if (alert_dismissed != 'DISMISSED') {
    //     //     $("#container-alert").load("templates/alert.html", function () {
    //     //         $('#alert-text').html(
    //     //             'Hemos detectado un problema con la carga dinámica en Chrome que obligaba a refrescar la página. ' +
    //     //             'Creemos que el problema está resuelto. Perdonad las molestias y muchas gracias a los que nos habéis avisado');
    //     //         $('#alert').alert();
    //     //     });
    //     // }
    // }

    setTimeout(function() {
        if (!loaded[hash]) {
            run(hash);
        }
    }, 500);

    reload_tooltips();

    // $('#alert').on('closed.bs.alert', function () {
    //     if (storage_available) {
    //         sessionStorage.setItem("ALERT", 'DISMISSED');
    //     }
    // })

    // Halloween
    // var bat = function () {
    //     var img = new Image();
    //     img.src = 'https://i.imgur.com/1REy1pJ.gif';
    //     img.style.width = '400px';
    //     img.style.height = '350px';
    //     img.style.transition = '8s all linear';
    //     img.style.position = 'fixed';
    //     img.style.left = '-400px';
    //     // img.style.bottom = 'calc(-50% + 300px)'
    //     img.style.bottom = '200px';
    //     img.style.zIndex = 999999;
    //     document.body.appendChild(img);
    //     window.setTimeout(function () {
    //         img.style.left = 'calc(100% + 500px)'
    //     }, 50);
    //     window.setTimeout(function () {
    //         img.parentNode.removeChild(img)
    //     }, 8000);
    // };
    //
    //
    // var ghost = function() {
    //     var img = new Image();
    //     img.src = 'https://i.imgur.com/PTcNLrx.gif';
    //     img.style.width = '374px';
    //     img.style.height = '375px';
    //     img.style.transition = '6s all';
    //     img.style.position = 'fixed';
    //     img.style.right = '-374px';
    //     img.style.bottom = 'calc(-50% + 450px)';
    //     img.style.zIndex = 999999;
    //     document.body.appendChild(img);
    //     window.setTimeout(function () {
    //         img.style.right = 'calc(50% - 187px)';
    //     }, 50);
    //     window.setTimeout(function () {
    //         img.style.right = 'calc(100% + 375px)';
    //     }, 4300);
    //     window.setTimeout(function () {
    //         img.parentNode.removeChild(img);
    //     }, 7300);
    // };
    //
    // $("[name=halloween]").click(function() {
    //     if (numero_aleatorio_digitos(9) % 2 == 0) {
    //         bat();
    //     } else {
    //         ghost();
    //     }
    // });
    //
    // setTimeout(function() {
    //     bat();
    // }, 10000);
    //
    // setTimeout(function() {
    //     ghost();
    // }, 60000);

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
        
        if ($("#container-" + item).length === 0 ) {
            var id = 'container-'+item;
            $('<div id="'+id+'" hidden></div>').appendTo("#containers");
        }

        $("#container-" + item).load("templates/" + item + ".html", function () {

            if ('styles' in  dependencies[item]) {
                for(var i=0;i<dependencies[item].styles.length;i++){
                    var linkElem = document.createElement('link');
                    document.getElementsByTagName('head')[0].appendChild(linkElem);
                    linkElem.rel = 'stylesheet';
                    linkElem.type = 'text/css';
                    linkElem.href = dependencies[item].styles[i];
                }
            }
            if ('deps' in dependencies[item]) {
                getScripts(dependencies[item].deps, function () {
                    getScripts(dependencies[item].run, function () {});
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
        $('#menu-' + item).parent().removeClass('active')
    });

    $(location).attr('hash', '#' + item);
    $('#container-' + item).removeAttr('hidden');
    $('#menu-' + item).parent().addClass('active');
    $('[data-role=titulo]').html(_titles[item]);
    $('#title').html(_titles[item]);
    $(document).scrollTop(0);
    //TODO: Hacer que se vuwelva a plegar el menu al pinchar en un menu. Vista mobil $('.navbar-toggler').click();
    ga('send', 'pageview', item);

    $('#spinner').hide();
};

// var change_theme = function() {
//     var classname = 'coloranimation',
//         $theme_btn = $('#theme_btn');
//
//     $("[data-role=theme]").each(function() {
//         if ($(this).hasClass(classname)) {
//             $(this).removeClass(classname);
//             $theme_btn.html('Colores desactivados');
//             if (storage_available) {
//                 sessionStorage.setItem("THEME", 'OFF')
//             }
//         } else {
//             $(this).addClass(classname);
//             $theme_btn.html('Colores activados');
//             if (storage_available) {
//                 sessionStorage.setItem("THEME", 'ON')
//             }
//         }
//     });
// };



