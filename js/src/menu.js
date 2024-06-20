/**
 * Created by aasensio on 19/4/18.
 */
var unlimited_access = false;

var _titles = {
    'home': 'Bienvenido a Generador de DNI!',
    'blog': 'Blog',


    'dni': 'NIF, NIE, CIF',
    'iban': 'IBAN, CCC, Tarjetas de crédito',
    'qr': 'Códigos de barras y QR',
    'lorem': 'Textos',
    'profiles': 'Perfiles de usuario y empresas',
    'password': 'Contraseñas',
    'otrosdc': 'Pasaporte, Código LEI, IMEI, Seguridad social, CUPS, Catastro',
    'crono': 'Cronómetro online',
    'europeo': 'NIFs europeos',
    'vehicle': 'Vehículos',
    'allin1': 'Todo en 1! (para los que buscan velocidad)',
    'masivo': 'Generador de datos en masa',
    'count': 'Contar caracteres'
};

var dependencies = {
    home: {
        run: ['js/build/home/app.min.js']
    },
    blog: {
        run: ['js/build/blog/app.min.js']
    },
    dni: {
        link: 'https://testingdatagenerator.com/doi.html',
        deps: ['js/build/dni/dni.min.js'],
        run: ['js/build/dni/app.min.js']
    },
    iban: {
        deps: [
            'js/build/iban/iban.min.js',
            'js/build/iban/gen_iban.min.js',
            'js/build/iban/bancos.min.js'
        ],
        run: ['js/build/iban/app.min.js']
    },
    qr: {
        run: ['js/build/qr/app.min.js']
    },
    lorem: {
        deps: ['js/build/lorem/lorem.min.js'],
        run: ['js/build/lorem/app.min.js']
    },
    profiles: {
        deps: [
            'js/build/dni/dni.min.js',
            'js/build/iban/iban.min.js',
            'js/build/iban/gen_iban.min.js',
            'js/build/iban/bancos.min.js',
            'js/build/profiles/municipios.min.js',
            'js/build/profiles/provincias.min.js',
            'js/build/email/app.min.js',
            'js/build/password/app.min.js',
            'js/build/profiles/cnae.min.js',
            'js/build/profiles/nombres_empresa.min.js',
            'js/build/otrosdc/otrosdc.min.js'
        ],
        run: ['js/build/profiles/app.min.js']
    },
    password: {
        run: ['js/build/password/app.min.js']
    },
    otrosdc: {
        deps: [
            'js/build/profiles/provincias.min.js',
            'js/build/profiles/municipios.min.js',
            // 'js/build/lib/iso-7064.js',
            'js/build/otrosdc/lei.min.js',
            'js/build/otrosdc/otrosdc.min.js'
        ],
        run: ['js/build/otrosdc/app.min.js']
    },
    crono: {
        deps: [
            'js/build/crono/webfont.min.js',
            'js/build/crono/load_font.min.js'
        ],
        run: ['js/build/crono/app.min.js']
    },
    europeo: {
        deps: ['js/build/europeo/europeo.min.js'],
        styles: ['https://cdnjs.cloudflare.com/ajax/libs/flag-icon-css/3.3.0/css/flag-icon.css'],
        run: ['js/build/europeo/app.min.js']
    },
    vehicle: {
        deps: [
            'js/build/vehicle/prefixes.min.js',
            'js/build/vehicle/vin-generator.min.js',
            'js/build/vehicle/vehicle.min.js'
        ],
        run: ['js/build/vehicle/app.min.js']
    },
    allin1: {
        deps: [
            'js/build/dni/dni.min.js',
            'js/build/iban/iban.min.js',
            'js/build/iban/gen_iban.min.js',
            'js/build/iban/bancos.min.js'
        ],
        run: ['js/build/allin1/app.min.js']
    },
    masivo: {
        deps: [
            'js/build/dni/dni.min.js',

            'js/build/vehicle/prefixes.min.js',
            'js/build/vehicle/vin-generator.min.js',
            'js/build/vehicle/vehicle.min.js',

            'js/build/iban/iban.min.js',
            'js/build/iban/gen_iban.min.js',
            'js/build/iban/bancos.min.js'
        ],
        run: ['js/build/masivo/app.min.js']
    },
    count: {
        run: ['js/build/count/app.min.js']
    }
};

var default_item = '#home';

var loaded = {};

var v = function() {
    return '?' + (Math.random() * 100000).toString();
};

var menu_items = [];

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

var letra_aleatoria = function() {
    var letras = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    return random_value_from_array(letras.split(''));
};

var download_complex = function(filename, text, extension) {
	if ((extension == 'text/csv' ) && navigator.msSaveBlob) {
		var blob = new Blob([text], { type: extension + ";charset=utf-8;" });
			navigator.msSaveBlob(blob, filename);
	} else {
		var element = document.createElement('a');
		var universalBOM = "\uFEFF";
		element.setAttribute('href', 'data:' + extension + ';charset=utf-8,' + encodeURIComponent(text));
		element.setAttribute('download', filename);
		element.style.display = 'none';
		document.body.appendChild(element);
		element.click();
		document.body.removeChild(element);
	}
	ga('send', {
        hitType: 'event',
        eventCategory: 'click',
        eventAction: 'DOWNLOAD',
        eventLabel: 'DOWNLOAD_FILE'
    });
};

function getScripts(scripts, callback) {
    var progress = 0;
    scripts.forEach(function(script) {
        $.getScript(script + v(), function () {
            if (++progress == scripts.length) callback();
        });
    });
}

var run = function(item) {
    var $item = $('[data-menu-id="'+item+'"]');
    if (dependencies[item]['link']) {
        location.href = dependencies[item]['link'];
        return;
    }

    //Reset keydown listener
    //$(document).off("keydown");
    
    $('#spinner').show();
    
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

    // Remove active class aff all navbar items
    $.each(menu_items, function(i, item) {
        $('#container-' + item).attr('hidden', 'hidden');
        $('#menu-' + item).parent().removeClass('active');
    });
    $('#navbarDropdown').removeClass('active');

    $(location).attr('hash', '#' + item);
    $('#container-' + item).removeAttr('hidden');

    // Add active class to navbar item
    if ($item.data('in-dropdown') != 'dropdown' ) {
        $('#menu-' + item).parent().addClass('active');
    } else {
        $('#navbarDropdown').addClass('active');
    }

    $('[data-role=titulo]').html(_titles[item]);
    $('#title').html(_titles[item]);
    $(document).scrollTop(0);
    ga('send', 'pageview', item);
    
    $('#spinner').hide();
};

var draw_historic = function (list_id, array) {
        $(list_id).html('');
        var copy_array = array.slice();
        var array_reversed = copy_array.reverse();
        $.each(array_reversed, function (i, elem) {
            var val = elem,
                number = pad(array_reversed.length - i, 2),
                val_id = val.replace(/\s+/g, '-').toLowerCase();
            $(list_id).append(
                '<li class="albert_mini copy_html hand col-md-10" title="Copiar" data-clipboard-target="#li_' + val_id + '" data-toggle="tooltip">' + number + ': <span id="li_' + val_id + '">' + val + '</span></li>'
            );
            reload_tooltips();

            $('.copy_html').click(function () {
                alerta_copiado();
            });

            $('.copy').click(function () {
                alerta_copiado();
            });
        });
    };

$(document).ready(function() {
    var hash = ($(location).attr('hash') || default_item).substr(1);
    /*
    var customer_id = localStorage.getItem('customer_id') || false;
    if (customer_id) {
        var apigeneradordniurl = 'https://api.generadordni.es/users/active_suscription?customer_id='+customer_id;
        $.get(apigeneradordniurl).done(function(res) {
            unlimited_access = res;
            $('#left_generations').html(unlimited_access ? 'Unlimited' : 'Restricted');
        }).always(function() {
            run(hash);
        });
    } else {
        run(hash);
        $('#left_generations').html(unlimited_access ? 'Unlimited' : 'Restricted');
    }
    */
    run(hash);
    menu_items = [];
    $('[data-role=menu]').each(function() {
        menu_items.push($(this).data('menu-id'));
    });

    $('[data-role=menu]').click(function() {
        run($(this).data('menu-id'));
    });

    setTimeout(function() {
        if (!loaded[hash]) {
            run(hash);
        }
    }, 500);

    reload_tooltips();

    $('.toast').toast({
        delay: 10000
    });
    $('.toast').toast('show');
});