/**
 * Created by aasensio on 17/8/18.
 */
$(document).ready(function() {

	var draw_historic = function (list_id, array) {
		$(list_id).html('');
		var copy_array = array.slice();
		var array_reversed = copy_array.reverse();
		$.each(array_reversed, function (i, elem) {
			var val = elem,
				number = ("0" + (array_reversed.length - i)).slice(-2);
			$(list_id).append(
				'<li class="albert_mini copy_html hand" title="Copiar" data-clipboard-target="#li_' + val + '" data-toggle="tooltip">' + number + ': <span id="li_' + val + '">' + val + '</span></li>'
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
	// #################### GENERADOR DNI ########################

	// ITALIA
	$('#nif_it').click(function () {
		$('#clean_historic_nif_it').show();
		$('#download_nif_it').show();
		var nif_it = genera_nif_it();
		$('#result_nif_it').html(nif_it);
		nif_it_historic.push(nif_it);
		draw_historic('#historial_nif_it', nif_it_historic);
		ga('send', {
			hitType: 'event',
			eventCategory: 'click',
			eventAction: 'GENERATE',
			eventLabel: 'NIF_IT',
			eventValue: 1
		});
	});
	var nif_it_historic = [];
	$('#nif_it').click();
	$('#clean_historic_nif_it').click(function() {
		nif_it_historic = [];
		draw_historic('#historial_nif_it', nif_it_historic);
		$(this).hide();
		$('#download_nif_it').hide();
	});
	$('#download_nif_it').click(function() {
		var texto = nif_it_historic.join("\r\n");
		download('lista_nifs.txt', texto);
	});

	//BELGICA
	$('#nif_be').click(function () {
		$('#clean_historic_nif_be').show();
		$('#download_nif_be').show();
		var nif_be = genera_nif_be();
		$('#result_nif_be').html(nif_be);
		nif_be_historic.push(nif_be);
		draw_historic('#historial_nif_be', nif_be_historic);
		ga('send', {
			hitType: 'event',
			eventCategory: 'click',
			eventAction: 'GENERATE',
			eventLabel: 'NIF_BE',
			eventValue: 1
		});
	});
	var nif_be_historic = [];
	$('#nif_be').click();
	$('#clean_historic_nif_be').click(function() {
		nif_be_historic = [];
		draw_historic('#historial_nif_be', nif_be_historic);
		$(this).hide();
		$('#download_nif_be').hide();
	});
	$('#download_nif_be').click(function() {
		var texto = nif_be_historic.join("\r\n");
		download('lista_nifs.txt', texto);
	});


	// #################### COMMON ########################

	new Clipboard('.copy', {
		text: function(trigger) {
			return $(trigger.getAttribute('data-clipboard-target')).val();
		}
	});

	new Clipboard('.copy_html', {
		text: function(trigger) {
			return $(trigger.getAttribute('data-clipboard-target')).html();
		}
	});

	$('.copy_html').click(function() {
		alerta_copiado();
	});

	$('.copy').click(function() {
		alerta_copiado();
	});

	$('[data-toggle="tooltip"]').tooltip();
});


function calcula_cifra_control_it(nif) {
	var valueNIF = nif;
    var parte_iz = parseInt(valueNIF.substr(0,6)),
        parte_de = parseInt(valueNIF.substr(7));

	if (parte_iz <= 0) {
	    return false;
	}

    if (parte_de < 1 || parte_de > 100 && parte_de != 120 && parte_de  != 121) {
        return false;
    }

	var suma = 0,
		i;
	for (i = 0; i < valueNIF.length; i = i + 2) {
		suma = suma + parseInt(valueNIF.substr(i, 1));
	}
	var suma2 = 0;
	for (i = 1; i < valueNIF.length; i = i + 2) {
		result = parseInt(valueNIF.substr(i, 1)) * 2;
		if (String(result).length == 1) {
			suma2 = suma2 + parseInt(result);
		} else {
			suma2 = suma2 + parseInt(String(result).substr(0, 1)) + parseInt(String(result).substr(1, 1));
		}
	}
	suma = suma + suma2;
	var unidad;
	if (suma > 10 ) {
		unidad = String(suma).substr(1, 1);
	} else {
		unidad = suma;
	}

	unidad = 10 - parseInt(unidad);
    if (unidad == 10) {
        unidad = 0;
    }
    return unidad.toString();
}
function genera_nif_it() {
	var numero = Math.floor((Math.random() * 10000000));
	var seconda_arte = Math.floor((Math.random() * 100));
	var preparado = pad(numero.toString(), 7) + pad(seconda_arte.toString(), 3);
	var control = calcula_cifra_control_it(preparado);
	if (control) {
		return preparado + control
	} else {
		return genera_nif_it();
	}
}

function calcula_cifra_control_be(nif) {
	//C(1-2)=97-N(1-7)%97
	var numero = pad(nif, 8);
	if (parseInt(numero.substr(1,1)) < 2) {
		return false;
	}
	var N = 97 - parseInt(numero) % 97;
	return pad(N.toString(),2);
}
function genera_nif_be() {
    var numero = Math.floor((Math.random() * 100000000));
	var preparado = pad(numero.toString(),8);
    var control = calcula_cifra_control_be(preparado);
	if (control) {
		return preparado + control
	} else {
		return genera_nif_be();
	}
}

// #################### COMMON ########################

function pad (str, max) {
	str = str.toString();
  	return str.length < max ? pad("0" + str, max) : str;
}

function reload_tooltips() {
	$('[data-toggle="tooltip"]').tooltip();
}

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
