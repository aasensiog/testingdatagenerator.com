// #################### GENERADOR IBAN ########################
var anyos_tarjeta = [],
    meses = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'],
    year = new Date().getFullYear();

for (var i=0; i<5; i++) {
    anyos_tarjeta.push((year + i).toString().substr(2,4));
}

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
	var entidad = random_value_from_array(bancos),
	//var entidad = pad((Math.floor((Math.random() * 10000))).toString(), 4),
	oficina = numero_aleatorio_digitos(4),
	cuenta = numero_aleatorio_digitos(10),
	numeroCuenta = entidad + oficina + "--" + cuenta;
	return entidad + oficina + calcula_dc(numeroCuenta) + cuenta;
}

function genera_ccc_personalizado(entidad) {
		var oficina = numero_aleatorio_digitos(4),
		cuenta = numero_aleatorio_digitos(10),
		numeroCuenta = entidad + oficina + "--" + cuenta;

	return entidad + oficina + calcula_dc(numeroCuenta) + cuenta;
}

function genera_iban() {
	return IBAN.convertir(genera_ccc()).split(' ').join('');
}

function genera_iban_personalizado(codigo_entidad) {
	return IBAN.convertir(genera_ccc_personalizado(codigo_entidad)).split(' ').join('');
}

function genera_iban_para_bic(codigo_entidad) {
	if (codigo_entidad) {
		return IBAN.convertir(genera_ccc_personalizado(codigo_entidad).split(' ').join('');	
	}
	return IBAN.convertir(genera_ccc_personalizado(random_value_from_array(Object.keys(principales_espanya_dict)))).split(' ').join('');
}

function genera_iban_para_bic() {
	return IBAN.convertir(genera_ccc_personalizado(random_value_from_array(Object.keys(principales_espanya_dict)))).split(' ').join('');
}

function genera_tarjeta(tipo_tarjeta) {
	var tarjeta = numero_aleatorio_digitos(14),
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

function calcula_bic_from_entity_code(code) {
	return principales_espanya_dict[code].bic + 'ES' + random_value_from_array(['BB', 'MM', 'M1', '2M', '2B']) + numero_aleatorio_digitos(3);
}

function genera_tarjeta_fecha() {
	return '' + random_value_from_array(meses) + '/' + random_value_from_array(anyos_tarjeta)
}

function genera_tarjeta_cvc() {
	return pad(Math.floor((Math.random() * 1000)).toString(), 3);
}