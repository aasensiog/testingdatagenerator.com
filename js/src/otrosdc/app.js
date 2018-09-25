$(document).ready(function() {
    
    var ssn_historic = [],
        pasaporte_historic = [];

	var draw_historic = function(list_id, array) {
		$(list_id).html('');
		var copy_array = array.slice();
		var array_reversed = copy_array.reverse();
		$.each(array_reversed, function(i, elem) {
			var val = elem,
				number = ("0" + (array_reversed.length - i)).slice(-2);
			$(list_id).append(
				'<li class="albert_mini copy_html hand" title="Copiar" data-clipboard-target="#li_'+val+'" data-toggle="tooltip">'+number+': <span id="li_'+val+'">'+val+'</span></li>'
			);
			reload_tooltips();

            $('.copy_html').click(function() {
                alerta_copiado();
            });

            $('.copy').click(function() {
                alerta_copiado();
            });
		});
	};
    
    $('#ssn').click(function() {
		$('#clean_historic_ssn').show();
		$('#download_ssn').show();
		var ssn = genera_numero_seguridad_social();
		$('#result_ssn').html(ssn);
		ssn_historic.push(ssn);
		draw_historic('#historial_ssn', ssn_historic);
		ga('send', {
			hitType: 'event',
			eventCategory: 'click',
			eventAction: 'GENERATE',
			eventLabel: 'SSN',
			eventValue: 1
		});

	});
    
    $('#ssn').click();
    
    $('#clean_historic_ssn').click(function() {
		ssn_historic = [];
		draw_historic('#historial_ssn', ssn_historic);
		$(this).hide();
		$('#download_ssn').hide();
	});

	$('#download_ssn').click(function() {
		var texto = ssn_historic.join("\r\n");
		download('lista_ssns.txt', texto);
	});

    // PASAPORTE
    $('#pasaporte').click(function() {
		$('#clean_historic_pasaporte').show();
		$('#download_pasaporte').show();
		var pasaporte = genera_numero_pasaporte();
		$('#result_pasaporte').html(pasaporte);
		pasaporte_historic.push(pasaporte);
		draw_historic('#historial_pasaporte', pasaporte_historic);
		ga('send', {
			hitType: 'event',
			eventCategory: 'click',
			eventAction: 'GENERATE',
			eventLabel: 'PASAPORTE',
			eventValue: 1
		});

	});

    $('#pasaporte').click();

    $('#clean_historic_pasaporte').click(function() {
		pasaporte_historic = [];
		draw_historic('#historial_pasaporte', pasaporte_historic);
		$(this).hide();
		$('#download_pasaporte').hide();
	});

	$('#download_pasaporte').click(function() {
		var texto = pasaporte_historic.join("\r\n");
		download('lista_pasaportes.txt', texto);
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

	reload_tooltips();
    
});

var calcula_dc_seguridad_social = function(numero) {

    if ((numero.length == 9) || (numero.length == 10)) {
        if (numero.substr(2, 1) == 0) {
            numero = numero.substr(0, 2) + numero.substr(3, numero.length - 3)
        }
        var dc = parseInt(numero) % 97;
        if (dc <= 9) {
            return "0" + dc;
        }
        if (dc > 9) {
            return dc;
        }
    }
    else {
        return None;
    }
};

var genera_numero_seguridad_social = function() {
    //2 (provincia) + 8(secuencial) + 2(dc)
	var pkeys = Object.keys(provincias),
		P = pkeys[Math.floor(Math.random() * pkeys.length)],
		N = Math.floor((Math.random() * 100000000));

	return P + pad(N.toString(), 8) + calcula_dc_seguridad_social(P + pad(N.toString(), 8));
};

var genera_numero_pasaporte = function () {
    // letras + 6 digitos + 1 dígito control autoridades
    var abc = "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
        L = '';

    L += abc.charAt(Math.floor(Math.random() * 26));
    L += abc.charAt(Math.floor(Math.random() * 26));
    L += abc.charAt(Math.floor(Math.random() * 26));

    var N = Math.floor((Math.random() * 1000000));

    var pasaporte = L + pad(N.toString(), 6) + abc.charAt(Math.floor(Math.random() * 26));
    return pasaporte;
};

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