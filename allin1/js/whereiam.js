// var messages=["COPIADO!","LO TIENES!","PÉGAME!","LO PETARÉ","LO LLEVAS!", "A POR ELLO!", "ME VOY CONTIGO!", "DONDE VAMOS?"];
var messages=["COPIADO!"];

$(document).ready(function() {

	// #################### GENERADOR DNI ########################

	var nuevo_nif = function() {
		var nif = genera_nif();
		$('#result_nif').html(nif);
		ga('send', {
			hitType: 'event',
			eventCategory: 'NIF',
			eventAction: 'generate',
			eventLabel: 'NIF'
		});
	};
    
	var nuevo_nie = function() {
		var nie = genera_nie();
		$('#result_nie').html(nie);
		ga('send', {
			hitType: 'event',
			eventCategory: 'NIE',
			eventAction: 'generate',
			eventLabel: 'NIE'
		});
	};
    
	var nuevo_cif = function() {
		var cif = genera_cif();
		$('#result_cif').html(cif);
		ga('send', {
			hitType: 'event',
			eventCategory: 'CIF',
			eventAction: 'generate',
			eventLabel: 'CIF'
		});
	};

    // #################### GENERADOR IBAN ########################

    var nuevo_iban = function () {
		var primer_iban = genera_iban();
		$('#result_iban').html(IBAN.formatear(primer_iban));
		ga('send', {
			hitType: 'event',
			eventCategory: 'IBAN',
			eventAction: 'generate',
			eventLabel: 'IBAN'
		});
    };

    var nuevo_ccc = function () {
		var primer_ccc = genera_ccc();
		$('#result_ccc').html(primer_ccc);
		ga('send', {
			hitType: 'event',
			eventCategory: 'IBAN',
			eventAction: 'generate',
			eventLabel: 'IBAN'
		});
    };

    var nuevo_tarjeta = function () {
		var tipo_tarjeta = $('#tipo_tarjeta').val();
		var tarjeta = genera_tarjeta(tipo_tarjeta);
		$('#result_tarjeta').html(IBAN.formatear(tarjeta));
		ga('send', {
			hitType: 'event',
			eventCategory: 'IBAN',
			eventAction: 'generate',
			eventLabel: 'IBAN'
		});
    };

	var regenera_todo = function() {
        nuevo_nif();
        nuevo_nie();
        nuevo_cif();
        nuevo_iban();
        nuevo_ccc();
        nuevo_tarjeta();
		ga('send', {
			hitType: 'event',
			eventCategory: 'ALLin1',
			eventAction: 'generate',
			eventLabel: 'REGENERA_TODO'
		});
    };

    // #################### GO ########################

    regenera_todo();

// #################### COMMON ########################

	new Clipboard('.copy_html', {
		text: function(trigger) {
			return $(trigger.getAttribute('data-clipboard-target')).html();
		}
	});
	
	$('.copy_html').click(function() {
		alerta_copiado();
		// Generamos nuevos
        setTimeout(function() {
            regenera_todo();
        }, 500);
	});

    $('.albert_thirdy').click(function() {
        regenera_todo();
    });

	// new Clipboard('.copy', {
	// 	text: function(trigger) {
	// 		return $(trigger.getAttribute('data-clipboard-target')).val();
	// 	}
	// });
    //
	// $('.copy').click(function() {
	// 	alerta_copiado();
	// 	// Generamos nuevos
     //    setTimeout(function() {
     //        regenera_todo();
     //    }, 500);
	// });

	reload_tooltips();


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

// #################### GENERADOR IBAN ########################

function calcula_dc(numeroCuenta) {
	var valores = new Array(1, 2, 4, 8, 5, 10, 9, 7, 3, 6),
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

	return controlCS.toString() + controlCC.toString();
}

function genera_ccc() {

    var entidad = bancos[Math.floor(Math.random() * bancos.length)],
	//var entidad = pad((Math.floor((Math.random() * 10000))).toString(), 4),
		oficina = pad((Math.floor((Math.random() * 10000))).toString(), 4),
		cuenta = pad((Math.floor((Math.random() * 10000000000))).toString(), 10),
		numeroCuenta = entidad + oficina + "--" + cuenta;

	return entidad + oficina + calcula_dc(numeroCuenta) + cuenta;
}

function genera_iban() {
	return IBAN.convertir(genera_ccc()).split(' ').join('');
}

function genera_tarjeta(tipo_tarjeta) {
	var tarjeta = pad((Math.floor((Math.random() * 100000000000000))).toString(), 14),
        emisora = tipo_tarjeta || '4',
        numero_con_0 = emisora + tarjeta + '0';
	return emisora + tarjeta + (calcula_dc_tarjeta(numero_con_0)).toString();
}

function calcula_dc_tarjeta(value) {
	// Numero de tarjeta con el último número que es el DC siendo 0

	// accept only digits, dashes or spaces
	if (/[^0-9-\s]+/.test(value)) return false;

	// The Luhn Algorithm. It's so pretty.
	var nCheck = 0, nDigit = 0, bEven = false;
	var value = value.replace(/\D/g, "");

	for (var n = value.length - 1; n >= 0; n--) {
		var cDigit = value.charAt(n),
			  nDigit = parseInt(cDigit, 10);

		if (bEven) {
			if ((nDigit *= 2) > 9) nDigit -= 9;
		}

		nCheck += nDigit;
		bEven = !bEven;
	}
	return (10 - (nCheck % 10)) % 10;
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
	// $(".snackbar").addClass("show");
    // setTimeout(function(){
	// 	$(".snackbar").removeClass("show");
	// }, 1000);


    $(".copied").css({opacity:1,"pointer-events":"inherit"}).find("div").addClass("animateIn").html(messages[Math.floor(Math.random()*messages.length)] + '<br><small>Generando otro...</small>');
    setTimeout('$(".copied div").removeClass("animateIn").addClass("animateOut")',700);
    setTimeout('$(".copied").css({"opacity":0,"pointer-events":"none"});',700);
    setTimeout('$(".copied div").removeClass("animateOut")',1400);
};
