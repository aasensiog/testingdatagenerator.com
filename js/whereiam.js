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
			eventCategory: 'NIF',
			eventAction: 'generate',
			eventLabel: 'NIF'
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
			eventCategory: 'NIE',
			eventAction: 'generate',
			eventLabel: 'NIE'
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
			eventCategory: 'CIF',
			eventAction: 'generate',
			eventLabel: 'CIF'
		});
	});
	$('#custom_cif').click(function() {
		var organismo = $('#cif_organismo').val();
		var custom_cif = genera_custom_cif(organismo);
		$('#result_custom_cif').val(custom_cif);
		ga('send', {
			hitType: 'event',
			eventCategory: 'CUSTOM CIF',
			eventAction: 'generate',
			eventLabel: 'CUSTOM CIF'
		});
	});

	$('#nif').click();
	$('#nie').click();
	$('#cif').click();
	$('#custom_cif').click();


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
		var string = $('#cifra_control').val(),
			numero = null;
		if (string.length == 8) {
			try {
				var primer_digito = string.substr(0, 1);
				if ("XYZ".indexOf(primer_digito) !== -1) {
					//NIE
					var index = "XYZ".indexOf(primer_digito);
					numero = pad(parseInt(index.toString() + string.substr(1, string.length - 1), 10), 8);
					if (!isNaN(numero)) {
						$('#cifra_control').val(string + calcula_letra(numero));
					} else {
						escape();
					}
				} else if("KLM".indexOf(primer_digito) !== -1) {
					//Otros NIF
					// $('#cifra_control').val(string + calcula_control_otros_nif(string));

					//Otros NIF
					var numero = pad(parseInt(0 + string.substr(1, string.length - 1), 10), 8);
					$('#cifra_control').val(string + calcula_letra(numero));
				} else {
					//NIF
					numero = parseInt(string, 10);
					if (!isNaN(numero)) {
						$('#cifra_control').val(string + calcula_letra(numero));
					} else {
						escape();
					}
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

// #################### GENERADOR DNI ########################

function genera_nif() {
	var numero = Math.floor((Math.random() * 100000000));
	return pad(numero.toString(), 8) + calcula_letra(numero);
}

function genera_nie() {
	var primer_digito = Math.floor((Math.random() * 3));
	var numero = Math.floor((Math.random() * 10000000));
    var letra = calcula_letra(pad(parseInt(primer_digito.toString() + pad(numero.toString(), 7), 10), 8));
    return "XYZ".charAt(primer_digito) + pad(numero.toString(), 7) + letra;
}

function genera_cif() {
	//http://www.jagar.es/Economia/Ccif.htm
	// O P P N N N N N C
	var O = "ABCDEFGHJNPQRSUVW"; //17 //KLM formato antiguo
	O = O.charAt(Math.floor(Math.random() * 17));
	var P = Math.floor((Math.random() * 100));
	var N = Math.floor((Math.random() * 100000));
	var cif = O + pad(P.toString(), 2) + pad(N.toString(), 5);
	return cif + calcula_control_cif(cif);
}

function genera_custom_cif(O) {
	var P = Math.floor((Math.random() * 100));
	var N = Math.floor((Math.random() * 100000));
	var cif = O + pad(P.toString(), 2) + pad(N.toString(), 5);
	return cif + calcula_control_cif(cif);
}

function calcula_letra(dni_int) {
    var lockup = 'TRWAGMYFPDXBNJZSQVHLCKE';
    return lockup.charAt(dni_int % 23);
}

function calcula_control_cif(cif) {
	var valueCif = cif.substr(1, cif.length - 1);
	var suma = 0,
		i = 0;
	for (i = 1; i < valueCif.length; i = i + 2) {
		suma = suma + parseInt(valueCif.substr(i, 1));
	}
	var suma2 = 0;
	for (i = 0; i < valueCif.length; i = i + 2) {
		result = parseInt(valueCif.substr(i, 1)) * 2;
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
	var primerCaracter = cif.substr(0, 1).toUpperCase();
	if (primerCaracter.match(/^[FJKNPQRSUVW]$/)) {
		return String.fromCharCode(64 + unidad).toUpperCase();
	} else if (primerCaracter.match(/^[XYZ]$/)) {
		var newcif;
		if (primerCaracter == "X") {
			newcif = cif.substr(1);
		}
		else if (primerCaracter == "Y") {
			newcif = "1" + cif.substr(1);
		}
		else if (primerCaracter == "Z") {
			newcif="2" + cif.substr(1);
		}
		return calcula_letra(newcif);
	} else if (primerCaracter.match(/^[ABCDEFGHLM]$/)) {
		if (unidad == 10) {
			unidad=0;
		}
		return unidad;
	} else {
		return calcula_letra(cif);
	}
}

function calcula_control_otros_nif(nif) {
	var valueNIF = nif.substr(1, nif.length - 1);
	var suma = 0,
		i = 0;
	for (i = 1; i < valueNIF.length; i = i + 2) {
		suma = suma + parseInt(valueNIF.substr(i, 1));
	}
	var suma2 = 0;
	for (i = 0; i < valueNIF.length; i = i + 2) {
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

    var tabla = ['J', 'A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I'];
    return tabla[unidad];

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


    //$(".copied").css({opacity:1,"pointer-events":"inherit"}).find("div").addClass("animateIn").html(messages[Math.floor(Math.random()*messages.length)]);
    //setTimeout('$(".copied div").removeClass("animateIn").addClass("animateOut")',700);
    //setTimeout('$(".copied").css({"opacity":0,"pointer-events":"none"});',700);
    //setTimeout('$(".copied div").removeClass("animateOut")',1400);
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
        eventCategory: 'DOWNLOAD_FILE',
        eventAction: 'DOWNLOAD',
        eventLabel: 'DOWNLOAD_FILE'
    });
};
