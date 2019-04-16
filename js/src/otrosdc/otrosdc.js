/**
 * Created by aasensio on 27/12/2018.
 */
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

