/**
 * Created by aasensio on 27/12/2018.
 */

var abc = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

var cups_letters = Array('T','R','W','A','G','M','Y','F','P','D','X','B','N','J','Z','S','Q','V','H','L','C','K','E');

var distribuidora_luz = [
    '0023', '0024', '0029', '0288', '0363', '0396', '0031', '0021', '0022', '0390', '0397', '0026', '3140', '3110', '0033', '0032', '0177', '0122', '0113'
];
var distribuidora_gas = [
    '0230' , '0203' , '0218', '0220', '0221', '0222', '0223', '0224', '0226', '0227', '0208', '0225', '0205', '0206', '0229', '0201', '0229', '0211', '0234', '0228'
];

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
    var L = '';

    L += abc.charAt(Math.floor(Math.random() * 26));
    L += abc.charAt(Math.floor(Math.random() * 26));
    L += abc.charAt(Math.floor(Math.random() * 26));

    var N = Math.floor((Math.random() * 1000000));

    var pasaporte = L + pad(N.toString(), 6) + abc.charAt(Math.floor(Math.random() * 26));
    return pasaporte;
};

var genera_cups_luz = function() {
    var cups = 'ES' + random_value_from_array(distribuidora_luz) + numero_aleatorio_digitos(12);
    return cups + calcula_dc_cups(cups.substring(2,16))/* + numero_aleatorio_digitos(1) + random_value_from_array(abc)*/;
};


var genera_cups_gas = function() {
    var cups = 'ES' + random_value_from_array(distribuidora_gas) + numero_aleatorio_digitos(12);
    return cups + calcula_dc_cups(cups.substring(2,16));
};


var calcula_dc_cups = function(cups_2_16) {
	var R0 = cups_2_16 % 529;
	var cont_C = Math.floor(R0/23);
	var cont_R = R0 % 23;
	var dc1 = cups_letters[cont_C];
	var dc2 = cups_letters[cont_R];
    return dc1+dc2;
};

function valida_cups(CUPS){

	var RegExPattern =/^ES[0-9]{16}[a-zA-Z]{2}[0-9]{0,1}[a-zA-Z]{0,1}$/;

	if (CUPS.length>22) {
		return {success: false, code: 1, msg:'Demasiado largo' }; //Demasiado largo
	}

	if (CUPS.length<20) {
		return {success: false, code: 2, msg:'Demasiado corto' }; //Demasiado corto
	}

	if (!CUPS.match(RegExPattern)) {
		return {success: false, code: 3, msg:'Estructura no válida' }; //Estructura no válida
	}

	var CUPS_16 = parseInt(CUPS.substr(2,16));
	var control = CUPS.substr(18,2).toUpperCase();

	var status = (control === calcula_dc_cups(CUPS_16));

	if (!status){
		return {success: false, code: 4, msg:'Dígitos de control no válidos, se esperaba '+dc1+dc2 }; //Los dígitos de control no son válidos
	}

	return {success: true};
}
