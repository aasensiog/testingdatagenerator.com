$(document).ready(function() {

	var nif_historic = [],
		nie_historic = [],
		cif_historic = [];

	var draw_historic = function(list_id, array) {
		$(list_id).html('');
		var array_reversed = array.reverse();
		$.each(array_reversed, function(i, elem) {
			var val = elem,
				number = ("0" + (array_reversed.length - i)).slice(-2);
			$(list_id).append(
				'<li>'+number+': <span id="li_'+val+'">'+val+'</span> <i class="copy glyphicon glyphicon-copy hand" title="Copiar" data-clipboard-target="#li_'+val+'" data-toggle="tooltip"></i></li>'
			);
			reload_tooltips();
		});
	};
	// #################### GENERADOR DNI ########################
	$('#nif').click(function() {
		$('#clean_historic_nif').show();
		var nif = genera_nif();
		$('#result_nif').val(nif);
		nif_historic.push(nif);
		draw_historic('#historial_nif', nif_historic);
		// $('#historial_nif').append('<li><span id="li_'+nif+'">'+nif+'</span> <i class="copy glyphicon glyphicon-copy hand" title="Copiar" data-clipboard-target="#li_'+nif+'" data-toggle="tooltip"></i></li>');
		// reload_tooltips();
	});
	$('#nie').click(function() {
		$('#clean_historic_nie').show();
		var nie = genera_nie();
		$('#result_nie').val(nie);
		nie_historic.push(nie);
		draw_historic('#historial_nie', nie_historic);
		// $('#historial_nie').append('<li><span id="li_'+nie+'">'+nie+'</span> <i class="copy glyphicon glyphicon-copy hand" title="Copiar" data-clipboard-target="#li_'+nie+'" data-toggle="tooltip"></i></li>');
		// reload_tooltips();
	});
	$('#cif').click(function() {
		$('#clean_historic_cif').show();
		var cif = genera_cif();
		$('#result_cif').val(cif);
		cif_historic.push(cif);
		draw_historic('#historial_cif', cif_historic);
		// $('#historial_cif').append('<li><span id="li_'+cif+'">'+cif+'</span> <i class="copy glyphicon glyphicon-copy hand" title="Copiar" data-clipboard-target="#li_'+cif+'" data-toggle="tooltip"></i></li>');
		// reload_tooltips();
	});

	$('#nif').click();
	$('#nie').click();
	$('#cif').click();

	$('#clean_historic_nif').click(function() {
		nif_historic = [];
		draw_historic('#historial_nif', nif_historic);
		$(this).hide();
	});

	$('#clean_historic_nie').click(function() {
		nie_historic = [];
		draw_historic('#historial_nie', nie_historic);
		$(this).hide();
	});

	$('#clean_historic_cif').click(function() {
		cif_historic = [];
		draw_historic('#historial_cif', cif_historic);
		$(this).hide();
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
				var index = "XYZ".indexOf(string.substr(0, 1));
				if (index !== -1) { //NIE
					numero = pad(parseInt(index.toString() + string.substr(1, string.length - 1), 10), 8);
				} else { //DNI
					numero = parseInt(string, 10);
				}
				if (!isNaN(numero)) {
					$('#cifra_control').val(string + calcula_letra(numero));
				} else {
					escape();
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


	// #################### GENERADOR IBAN ########################

	$('#ccc').click(function() {
		var primer_ccc = genera_ccc();
		$('#result_ccc').val(IBAN.formatear(primer_ccc));
		$('#result_ccc_2').val(primer_ccc.split('-').join(''));
	});
	$('#iban').click(function() {
		var primer_iban = genera_iban();
		$('#result_iban').val(IBAN.formatear(primer_iban));
		$('#result_iban_2').val(primer_iban);
	});

	$('#ccc').click();
	$('#iban').click();


	// #################### COMMON ########################

	new Clipboard('.copy', {
		text: function(trigger) {
			return $(trigger.getAttribute('data-clipboard-target')).val();
		}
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
	var P = Math.floor((Math.random() * 100) + 1);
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


// #################### GENERADOR IBAN ########################

function genera_ccc() {
	// Habría que comprobar que sólo se han escrito números.
    var entidad = pad((Math.floor((Math.random() * 10000))).toString(), 4),
		oficina = pad((Math.floor((Math.random() * 10000))).toString(), 4),
		cuenta = pad((Math.floor((Math.random() * 10000000000))).toString(), 10),
		numeroCuenta = entidad + oficina + "--" + cuenta,
		valores = new Array(1, 2, 4, 8, 5, 10, 9, 7, 3, 6),
		controlCS = 0,
		controlCC = 0,
		i = 0;
    for (; i <= 7; i++)
    {
		controlCS += parseInt(numeroCuenta.charAt(i)) * valores[i + 2];
    }
    controlCS = 11 - (controlCS % 11);
    if (controlCS == 11) {
		controlCS = 0;
	}
    else if (controlCS == 10) {
		controlCS = 1;
	}

    for (i = 10; i <= 19; i++)
    controlCC += parseInt(numeroCuenta.charAt(i)) * valores[i - 10];
    controlCC = 11 - (controlCC % 11);
    if (controlCC == 11) {
		controlCC = 0;
	}
    else if (controlCC == 10) {
		controlCC = 1;
	}

	return entidad + oficina + controlCS + controlCC + cuenta;
}

function genera_iban() {
	return IBAN.convertir(genera_ccc()).split(' ').join('');
}

// #################### COMMON ########################

function pad (str, max) {
	str = str.toString();
  	return str.length < max ? pad("0" + str, max) : str;
}

function reload_tooltips() {
	$('[data-toggle="tooltip"]').tooltip();
}