var ALPHABET_PERMITTED = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ';

$(document).ready(function() {
    
    var ssn_historic = [],
        pasaporte_historic = [],
		lei_historic = [];

	var clean_lei = function() {
		$('#valida_lei_error').text('');
		$('#valida_lei_res').text('');
		$('#valida_lei_res').removeClass('text-success');
		$('#valida_lei_res').removeClass('text-danger');
	};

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

	$('#cifra_control_ssn_btn').click(function() {
		$('#cifra_control_ssn_error').text('');
		var escape = function(msg) {
			$('#cifra_control_ssn_error').text(msg||'* Formato inválido');
		};
		var string = $('#cifra_control_ssn').val(),
			numero = parseInt(string, 10);
		if (isNaN(numero)) {
			return escape('Valor no numérico');
		}
		if (string.length != 10) {
			return escape('Longitud incorrecta');
		} else {
			try {
				$('#cifra_control_ssn').val(string + calcula_dc_seguridad_social(string));
			} catch(e) {
				return escape();
			}
		}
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

    $('#lei').click(function() {
		$('#clean_historic_lei').show();
		$('#download_lei').show();
		var generado_aleatorio = '';
		for (i=0; i<12; i++) {
			generado_aleatorio+=random_value_from_array(ALPHABET_PERMITTED);
		}
		var lei = generate_lei('959800'+generado_aleatorio);
		$('#result_lei').html(lei);
		lei_historic.push(lei);
		draw_historic('#historial_lei', lei_historic);
		ga('send', {
			hitType: 'event',
			eventCategory: 'click',
			eventAction: 'GENERATE',
			eventLabel: 'lei',
			eventValue: 1
		});

	});

    $('#lei').click();

    $('#clean_historic_lei').click(function() {
		lei_historic = [];
		draw_historic('#historial_lei', lei_historic);
		$(this).hide();
		$('#download_lei').hide();
	});

	$('#download_lei').click(function() {
		var texto = lei_historic.join("\r\n");
		download('lista_leis.txt', texto);
	});

	
	$('#valida_lei_btn').click(function() {
		var escape = function(msg) {
			$('#valida_lei_error').text(msg || '* Formato inválido');
		};

		clean_lei();
		var string = $('#valida_lei').val();
		if (string.length == 20) {
			var res = validate_lei(string);
			if (res) {
					$('#valida_lei_res').text('Válido!');
					$('#valida_lei_res').addClass('text-success');
			} else {
					$('#valida_lei_res').text('No válido');
					$('#valida_lei_res').addClass('text-danger');
			}
		} else {
			escape(null);
		}
	});

	$('#valida_lei').change(function () {
		clean_lei();
	});

	$('#valida_lei').keypress(function(e) {
		if (e.which === 13) { // 13 is enter
		  $('#valida_lei_btn').click();
		}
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
