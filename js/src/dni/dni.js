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

function calcula_control_nifnie(string) {
	numero = null;
	try {
		var primer_digito = string.substr(0, 1);
		if ("XYZ".indexOf(primer_digito) !== -1) {
			//NIE
			var index = "XYZ".indexOf(primer_digito);
			numero = pad(parseInt(index.toString() + string.substr(1, string.length - 1), 10), 8);
			if (!isNaN(numero)) {
				return calcula_letra(numero);
			} else {
				return null;
			}
		} else if("KLM".indexOf(primer_digito) !== -1) {
			var numero = pad(parseInt(0 + string.substr(1, string.length - 1), 10), 8);
			return calcula_letra(numero);
		} else {
			//NIF
			numero = parseInt(string, 10);
			if (!isNaN(numero)) {
				return calcula_letra(numero);
			} else {
				return null;
			}
		}
	} catch (e) {
		return null;
	}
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