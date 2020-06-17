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
    return cups + calcula_dc_cups(cups.substr(2,16))/* + numero_aleatorio_digitos(1) + random_value_from_array(abc)*/;
};

var genera_cups_gas = function() {
    var cups = 'ES' + random_value_from_array(distribuidora_gas) + numero_aleatorio_digitos(12);
    return cups + calcula_dc_cups(cups.substr(2,16));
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
		return {success: false, code: 1, msg:'No válido: Demasiado largo' }; //Demasiado largo
	}

	if (CUPS.length<20) {
		return {success: false, code: 2, msg:'No válido: Demasiado corto' }; //Demasiado corto
	}

	if (!CUPS.match(RegExPattern)) {
		return {success: false, code: 3, msg:'No válido: Estructura no válida' }; //Estructura no válida
	}

	var CUPS_16 = parseInt(CUPS.substr(2,16));
	var control = CUPS.substr(18,2).toUpperCase();

	var status = (control === calcula_dc_cups(CUPS_16));

	if (!status){
		return {success: false, code: 4, msg:'No válido: Dígitos de control no válidos, se esperaba "'+ calcula_dc_cups(CUPS_16) +'"' }; //Los dígitos de control no son válidos
	}

	return {success: true};
}

var calcula_dc_referencia_catastral = function(referenciaCatastral) {
    //Valor por el que se debe multiplicar cada posición de cada subcadena
    var pesoPosicion=[13,15,12,5,4,17,9,21,3,7,1];
    var letraDc='MQWERTYUIOPASDFGHJKLBZX';

    //Sólo se comprueban las referencias catastrales con 20 carácteres alfanuméricos,
	//los dos últimos corresponden a los dígitos de control.
	if(referenciaCatastral===null || referenciaCatastral.length!==18)
    {
        return -1;
    }
    referenciaCatastral=referenciaCatastral.toUpperCase();

    //Para calcular cada dígito de control se utilizan siguientes subcadenas
	var cadenaPrimerDC=(referenciaCatastral.substring(0,7) + referenciaCatastral.substring(14,18)).toUpperCase();
    var cadenaSegundoDC=(referenciaCatastral.substring(7,14) + referenciaCatastral.substring(14,18)).toUpperCase();

    var cadenasDC=[cadenaPrimerDC, cadenaSegundoDC];
    var dcCalculado='';

	cadenasDC.forEach(function(cadena)
    {
        var sumaDigitos=0;

        /*
            Para el cálculo de cada dígito de control, se deben de sumar cada
            uno de los carácteres de cada cadena.
            Si el carácter no es numérico el valor corresponde de la siguiente
            manera: A = 1, B = 2, ..., Z = 27.
        */
		cadena.split('').forEach(function(caracter, posicion)
        {
            valorCaracter=caracter;

            if(caracter>='A' && caracter<='N')
            {
                valorCaracter=caracter.charCodeAt()-64;
            }
            else if(caracter==='Ñ')
            {
                valorCaracter=15;
            }
            else if(caracter>'N')
            {
                valorCaracter=caracter.charCodeAt()-63;
            }

            sumaDigitos=(sumaDigitos+(valorCaracter*pesoPosicion[posicion]))%23;


        });

        //Valor del dígito de control calculado
        dcCalculado+=letraDc.charAt(sumaDigitos);

    });

    return dcCalculado;
};

var genera_referencia_catastral_urbana = function() {
    var finca = numero_aleatorio_digitos(7),
        hoja = random_value_from_array(abc) + random_value_from_array(abc) + numero_aleatorio_digitos(4) + random_value_from_array(abc),
        local = numero_aleatorio_digitos(4);
    var ref_menos_dc = finca + hoja + local;
    return ref_menos_dc + calcula_dc_referencia_catastral(ref_menos_dc);
};

var genera_referencia_catastral_rustica = function() {
    var municipio = random_value_from_array(municipios).id,
        sector = random_value_from_array(abc),
        poligono = numero_aleatorio_digitos(3),
        parcela = numero_aleatorio_digitos(5),
        construccion = numero_aleatorio_digitos(4);
    var ref_menos_dc = municipio + sector  + poligono + parcela + construccion;
    return ref_menos_dc + calcula_dc_referencia_catastral(ref_menos_dc);
};

var genera_referencia_catastral = function() {
    return genera_referencia_catastral_urbana();
};

var valida_referencia_catastral = function (referenciaCatastral) {
    if(referenciaCatastral===null || referenciaCatastral.length!==20)
    {
        return false;
    }

    return (referenciaCatastral.substr(18,20) == calcula_dc_referencia_catastral(referenciaCatastral.substr(0,18)));
};

var genera_imei = function() {
    var pos;
    var str = new Array(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
    var sum = 0;
    var final_digit = 0;
    var t = 0;
    var len_offset = 0;
    var len = 15;
    var issuer;

    //
    // Fill in the first two values of the string based with the specified prefix.
    // Reporting Body Identifier list: http://en.wikipedia.org/wiki/Reporting_Body_Identifier
    //

    var rbi = ["01","10","30","33","35","44","45","49","50","51","52","53","54","86","91","98","99"];
    var arr = rbi[Math.floor(Math.random() * rbi.length)].split("");
    str[0] = Number(arr[0]);
    str[1] = Number(arr[1]);
    pos = 2;

    //
    // Fill all the remaining numbers except for the last one with random values.
    //

    while (pos < len - 1) {
        str[pos++] = Math.floor(Math.random() * 10) % 10;
    }

    //
    // Calculate the Luhn checksum of the values thus far.
    //

    len_offset = (len + 1) % 2;
    for (pos = 0; pos < len - 1; pos++) {
        if ((pos + len_offset) % 2) {
            t = str[pos] * 2;
            if (t > 9) {
                t -= 9;
            }
            sum += t;
        }
        else {
            sum += str[pos];
        }
    }

    //
    // Choose the last digit so that it causes the entire string to pass the checksum.
    //

    final_digit = (10 - (sum % 10)) % 10;
    str[len - 1] = final_digit;

    // Output the IMEI value.
    t = str.join('');
    t = t.substr(0, len);

    return t;
};

function calcISINCheck(code) {
    var conv = '';
    var digits = '';
    var sd = 0;
    // convert letters
    for(var i =0; i < code.length; i++) {
        var c = code.charCodeAt(i);
        conv += (c > 57) ? (c - 55).toString() : code[i]
    }
    // group by odd and even, multiply digits from group containing rightmost character by 2
    for (var i = 0 ; i < conv.length; i++) {
        digits += (parseInt(conv[i])*((i % 2)==(conv.length % 2 != 0 ? 0 : 1) ? 2 : 1)).toString();
    }
    // sum all digits
    for (var i = 0; i < digits.length; i++) {
        sd += parseInt(digits[i]);
    }
    // subtract mod 10 of the sum from 10, return mod 10 of result
    return (10 - (sd % 10)) % 10;
}
function isValidISIN(isin){
    // basic pattern
    var regex = /^(BE|BM|FR|BG|VE|DK|HR|DE|JP|HU|HK|JO|BR|XS|FI|GR|IS|RU|LB|PT|NO|TW|UA|TR|LK|LV|LU|TH|NL|PK|PH|RO|EG|PL|AA|CH|CN|CL|EE|CA|IR|IT|ZA|CZ|CY|AR|AU|AT|IN|CS|CR|IE|ID|ES|PE|TN|PA|SG|IL|US|MX|SK|KR|SI|KW|MY|MO|SE|GB|GG|KY|JE|VG|NG|SA|MU)([0-9A-Z]{9})([0-9])$/;
    var match = regex.exec(isin);
    if (match.length != 4) return false;
    // validate the check digit
    return (match[3] == calcISINCheck(match[1] + match[2]));
}

function genera_ISIN() {
    var countries = ['BE','BM','FR','BG','VE','DK','HR','DE','JP','HU','HK','JO','BR','XS','FI','GR','IS','RU','LB','PT','NO','TW','UA','TR','LK','LV','LU','TH','NL','PK','PH','RO','EG','PL','AA','CH','CN','CL','EE','CA','IR','IT','ZA','CZ','CY','AR','AU','AT','IN','CS','CR','IE','ID','ES','PE','TN','PA','SG','IL','US','MX','SK','KR','SI','KW','MY','MO','SE','GB','GG','KY','JE','VG','NG','SA','MU'];
    var code = random_value_from_array(countries);
    for (var i=0; i<9;i++) {
        var digito = Math.floor((Math.random() * 100)) % 2 == 0 ? letra_aleatoria() : numeroAleatorio(0,9);
        code += digito.toString();
    }
    return code + calcISINCheck(code);
}