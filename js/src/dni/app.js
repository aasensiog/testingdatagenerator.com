// var messages=["COPIADO!","LO TIENES!","PÉGAME!","LO PETARÉ","LO LLEVAS!", "A POR ELLO!", "ME VOY CONTIGO!", "DONDE VAMOS?"];
var messages=["COPIADO!"];


// var CIF_ORGANISMOS = {
//     'A': 'Sociedad Anónima',
//     'B': 'Sociedad de responsabilidad limitada',
//     'C': 'Sociedad colectiva',
//     'D': 'Sociedad comanditaria',
//     'E': 'Comunidad de bienes y herencias yacentes',
//     'F': 'Sociedad cooperativa',
//     'G': 'Asociaciones',
//     'H': 'Comunidad de propietarios en régimen de propiedad horizontal',
//     'J': 'Sociedades Civiles, con o sin personalidad jurídica',
//     'K': 'Formato antiguo, en desuso',
//     'L': 'Formato antiguo, en desuso',
//     'M': 'Formato antiguo, en desuso',
//     'N': 'Entidades extranjeras',
//     'P': 'Corporación local',
//     'Q': 'Organismo públicos',
//     'R': 'Congregaciones e Instituciones Religiosas',
//     'S': 'Organos de la Administración del Estado y Comunidades Autónomas',
//     'U': 'Uniones temporales de Empresas',
//     'V': 'Otros tipos no definidos en el resto de claves',
//     'W': 'Establecimientos permanentes de entidades no residentes en España'
// };



$(document).ready(function() {

	var clean = function() {
		$('#valida_error').text('');
		$('#valida_res').text('');
		$('#valida_res').removeClass('text-success');
		$('#valida_res').removeClass('text-danger');
	};

	var nif_historic = [],
		nie_historic = [],
		cif_historic = [];

	var draw_historic = function(list_id, array) {
		$(list_id).html('');
		var copy_array = array.slice();
		var array_reversed = copy_array.reverse();
		$.each(array_reversed, function(i, elem) {
			var val = elem,
				number = ("0" + (array_reversed.length - i)).slice(-2);
			$(list_id).append(
				'<li class="albert_mini copy_html hand col-md-10" title="Copiar" data-clipboard-target="#li_'+val+'" data-toggle="tooltip">'+number+': <span id="li_'+val+'">'+val+'</span></li>'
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
	// #################### GENERADOR DNI ########################
	$('#nif').click(function() {
		$('#clean_historic_nif').show();
		$('#download_nif').show();
		var nif = genera_nif();
		$('#result_nif').html(nif);
		nif_historic.push(nif);
		draw_historic('#historial_nif', nif_historic);
		ga('send', {
			hitType: 'event',
			eventCategory: 'click',
			eventAction: 'GENERATE',
			eventLabel: 'NIF',
			eventValue: 1
		});

	});
	$('#nie').click(function() {
		$('#clean_historic_nie').show();
		$('#download_nie').show();
		var nie = genera_nie();
		$('#result_nie').html(nie);
		nie_historic.push(nie);
		draw_historic('#historial_nie', nie_historic);
		ga('send', {
			hitType: 'event',
			eventCategory: 'click',
			eventAction: 'GENERATE',
			eventLabel: 'NIE',
			eventValue: 1
		});
	});
	$('#cif').click(function() {
		$('#clean_historic_cif').show();
		$('#download_cif').show();
		var cif = genera_cif();
		$('#result_cif').html(cif);
		cif_historic.push(cif);
		draw_historic('#historial_cif', cif_historic);
		ga('send', {
			hitType: 'event',
			eventCategory: 'click',
			eventAction: 'GENERATE',
			eventLabel: 'CIF',
			eventValue: 1
		});
	});
	$('#custom_cif').click(function() {
		var organismo = $('#cif_organismo').val();
		var custom_cif = genera_custom_cif(organismo);
		$('#result_custom_cif').html(custom_cif);
		ga('send', {
			hitType: 'event',
			eventCategory: 'click',
			eventAction: 'GENERATE',
			eventLabel: 'CUSTOM CIF',
			eventValue: 1
		});
	});

	$('#nif').click();
	$('#nie').click();
	$('#cif').click();
	$('#custom_cif').click();
	
	$('#cif_organismo').change(function(){
		$('#custom_cif').click();
	});


	$('#clean_historic_nif').click(function() {
		nif_historic = [];
		draw_historic('#historial_nif', nif_historic);
		$(this).hide();
		$('#download_nif').hide();
	});

	$('#clean_historic_nie').click(function() {
		nie_historic = [];
		draw_historic('#historial_nie', nie_historic);
		$(this).hide();
		$('#download_nie').hide();
	});

	$('#clean_historic_cif').click(function() {
		cif_historic = [];
		draw_historic('#historial_cif', cif_historic);
		$(this).hide();
		$('#download_cif').hide();
	});

	$('#download_nif').click(function() {
		var texto = nif_historic.join("\r\n");
		download('lista_nifs.txt', texto);
	});

	$('#download_nie').click(function() {
		var texto = nie_historic.join("\r\n");
		download('lista_nies.txt', texto);
	});

	$('#download_cif').click(function() {
		var texto = cif_historic.join("\r\n");
		download('lista_cifs.txt', texto);
	});


	$('#cifra_control_btn').click(function() {

		$('#cifra_control_error').text('');
		var escape = function() {
			$('#cifra_control_error').text('* Formato inválido');
		};
		var string = $('#cifra_control').val();
		if (string.length == 8) {
			try {
				var control = calcula_control_nifnie(string);
				if (!control) {
					escape()
				} else {
					$('#cifra_control').val(string + control);
				}
			} catch (e) {
				escape();
			}
		} else {
			escape();
		}
	});

	$('#cifra_control_cif_btn').click(function() {

		$('#cifra_control_cif_error').text('');
		var escape = function() {
			$('#cifra_control_cif_error').text('* Formato inválido');
		};
		var string = $('#cifra_control_cif').val();
		if (string.length == 8) {
			try {
				$('#cifra_control_cif').val(string + calcula_control_cif(string));
			} catch (e) {
				escape();
			}

		} else {
			escape();
		}
	});

	$('#cifra_control').keypress(function(e) {
		if (e.which === 13) { // 13 is enter
		  $('#cifra_control_btn').click();
		}
	});

	$('#cifra_control_cif').keypress(function(e) {
		if (e.which === 13) { // 13 is enter
		  $('#cifra_control_cif_btn').click();
		}
	});

	$('#valida_btn').click(function() {
		var escape = function(msg) {
			$('#valida_error').text(msg || '* Formato inválido');
		};

		clean();
		var string = $('#valida').val();
		if (string.length == 9) {
			var control_previo = string.substr(string.length - 1, string.length);
			var control_nifnie = calcula_control_nifnie(string);
			var control_cif = calcula_control_cif(string.substr(0, string.length - 1));
			var control = control_nifnie || control_cif;
				if (control) {
					if (control.toString().toUpperCase() === control_previo.toString().toUpperCase()) {
						$('#valida_res').text('Válido!');
						$('#valida_res').addClass('text-success');
					} else {
						$('#valida_res').text('No válido');
						$('#valida_res').addClass('text-danger');
					}
				} else {
					escape('No se ha podido calcular');
				}
		} else {
			escape(null);
		}
	});

	$('#valida').change(function () {
		clean();
	});

	$('#valida').keypress(function(e) {
		if (e.which === 13) { // 13 is enter
		  $('#valida_btn').click();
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

	$('[data-toggle="tooltip"]').tooltip();


});
