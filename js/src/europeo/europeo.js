// Italia
function calcula_cifra_control_it(nif) {
	var valueNIF = nif;
    var parte_iz = parseInt(valueNIF.substr(0,6)),
        parte_de = parseInt(valueNIF.substr(7));

	if (parte_iz <= 0) {
	    return false;
	}

    if (parte_de < 1 || parte_de > 100 && parte_de != 120 && parte_de  != 121) {
        return false;
    }

	var suma = 0,
		i;
	for (i = 0; i < valueNIF.length; i = i + 2) {
		suma = suma + parseInt(valueNIF.substr(i, 1));
	}
	var suma2 = 0;
	for (i = 1; i < valueNIF.length; i = i + 2) {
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
    if (unidad == 10) {
        unidad = 0;
    }
    return unidad.toString();
}

function genera_nif_it() {
	var numero = Math.floor((Math.random() * 10000000));
	var seconda_arte = Math.floor((Math.random() * 100));
	var preparado = pad(numero.toString(), 7) + pad(seconda_arte.toString(), 3);
	var control = calcula_cifra_control_it(preparado);
	if (control) {
		return preparado + control
	} else {
		return genera_nif_it();
	}
}

// Belgica
function calcula_cifra_control_be(nif) {
	//C(1-2)=97-N(1-7)%97
	var numero = pad(nif, 8);
	if (parseInt(numero.substr(1,1)) < 2) {
		return false;
	}
	var N = 97 - parseInt(numero) % 97;
	return pad(N.toString(),2);
}

function genera_nif_be() {
    var numero = Math.floor((Math.random() * 100000000));
	var preparado = pad(numero.toString(),8);
    var control = calcula_cifra_control_be(preparado);
	if (control) {
		return preparado + control
	} else {
		return genera_nif_be();
	}
}

// Austria
function calcula_cifra_control_at(nif) {
    // S=N(1)+2#N(2)+N(3)+2#N(4)+N(5)+2#N(6)+N(7)
    // C(1)=10-(S+4)%10; si C(1)=10, C(1)=0

    var suma = 0,
		i = 0,
        suma2 = 0,
        result = 0;

    for (i = 0; i < nif.length; i = i + 2) {
		suma = suma + parseInt(nif.substr(i, 1));
	}
	for (i = 1; i < nif.length; i = i + 2) {
		result = parseInt(nif.substr(i, 1)) * 2;
		if (String(result).length == 1) {
			suma2 = suma2 + parseInt(result);
		} else {
			suma2 = suma2 + parseInt(String(result).substr(0, 1)) + parseInt(String(result).substr(1, 1));
		}
	}
	var S = suma + suma2,
        C;

    C = 10 - (S + 4) % 10;
    if (C==10) {
		C=0;
	}
    return C.toString();
}

function genera_nif_at() {
    //A(1)+N(1-7)+C(1)
    //A(1)={U}
    var numero = Math.floor((Math.random() * 10000000));
	var preparado = pad(numero.toString(),7);
    var control = calcula_cifra_control_at(preparado);
	if (control) {
		return 'U' + preparado + control
	} else {
		return genera_nif_at();
	}
}


function calcula_cifra_control_de(nif) {
/*
	S=0
	FOR I=1 TO 8
		S=2*((N(I)+S+9)%10+1)%11
		NEXT I

    C(1)=11-S; si C(1)=10, C(1)=0
*/

	var s = 0;
	for (var i=0; i<8; i++) {
		var a = (parseInt(nif.charAt(i)) + s + 9);
		var b = (a % 10 + 1);
		s = 2 * b % 11;
	}
	var c = 11 - s;
	if (c == 10) {
		c = 0;
	}
	return c;

}

function genera_nif_de() {
	/*
	N(1-8)+C(1)
	N(1-8)>0
	 */
	var numero = numero_aleatorio_digitos(8);
	if (numero == 0) return genera_nif_de();
	return numero + calcula_cifra_control_de(numero)
}


function calcula_cifra_control_se(nif) {
/*
	S=2#N(1)+N(2)+2#N(3)+N(4)+2#N(5)+N(6)+2#N(7)+N(8)+2#N(9)
	C(1)=10-S%10; si C(1)=10, C(1)=0
*/

	// s = Math.pow(2, parseInt(nif.charAt(0))) + parseInt(nif.charAt(1)) +
	// 	Math.pow(2, parseInt(nif.charAt(2))) + parseInt(nif.charAt(3)) +
	// 	Math.pow(2, parseInt(nif.charAt(4))) + parseInt(nif.charAt(5)) +
	// 	Math.pow(2, parseInt(nif.charAt(6))) + parseInt(nif.charAt(7)) +
	// 	Math.pow(2, parseInt(nif.charAt(8)));
	// console.info(s);

	var suma = 0,
		i = 0,
        suma2 = 0,
        result = 0;

    for (i = 1; i < nif.length; i = i + 2) {
		suma = suma + parseInt(nif.substr(i, 1));
	}
	for (i = 0; i < nif.length; i = i + 2) {
		result = parseInt(nif.substr(i, 1)) * 2;
		if (String(result).length == 1) {
			suma2 = suma2 + parseInt(result);
		} else {
			suma2 = suma2 + parseInt(String(result).substr(0, 1)) + parseInt(String(result).substr(1, 1));
		}
	}
	var s = suma + suma2;

	var c = 10 - s % 10;
	if (c == 10) {
		c = 0;
	}
	return c;

}

function genera_nif_se() {
	/*
	Ex: 123456789701

	N(1-9)+C(1)+N(10-11)
	N(10-11)>0
	 */
	var numero = numero_aleatorio_digitos(9);

	var sufix = numero_aleatorio_digitos(2);
	if (parseInt(sufix) == 0) return genera_nif_se();
	return numero + calcula_cifra_control_se(numero) + sufix
}


function calcula_cifra_control_dk(nif) {
/*
	S=2*N(1)+7*N(2)+6*N(3)+5*N(4)+4*N(5)+3*N(6)+2*N(7)+N(8)
	si S%11=0, correcto
*/

	var s = 2 * parseInt(nif.charAt(0)) +
		7 * parseInt(nif.charAt(1)) +
		6 * parseInt(nif.charAt(2)) +
		5 * parseInt(nif.charAt(3)) +
		4 * parseInt(nif.charAt(4)) +
		3 * parseInt(nif.charAt(5)) +
		2 * parseInt(nif.charAt(6));

	for (var c = 0; c < 11; c++) {
		if ((c + s) % 11 == 0) {
			return c
		}
	}

}

function genera_nif_dk() {
	/*
	Ex: 12345674

	N(1-8)
	N(1)>0
	 */
	var numero = numero_aleatorio_digitos(7);

	if (numero.charAt(0) == '0') return genera_nif_dk();
	return numero + calcula_cifra_control_dk(numero)
}


function calcula_cifra_control_bg(nif) {
/*
	S=4*N(1)+3*N(2)+2*N(3)+7*N(4)+6*N(5)+5*N(6)+4*N(7)+3*N(8)+2*N(9)
	C(1)=11-S%11; si C(1)=11, C(1)=0; si C(1)=10, incorrecto
*/

	var s = 4 * parseInt(nif.charAt(0)) +
		3 * parseInt(nif.charAt(1)) +
		2 * parseInt(nif.charAt(2)) +
		7 * parseInt(nif.charAt(3)) +
		6 * parseInt(nif.charAt(4)) +
		5 * parseInt(nif.charAt(5)) +
		4 * parseInt(nif.charAt(6)) +
		3 * parseInt(nif.charAt(7)) +
		2 * parseInt(nif.charAt(8));

	var c = 11 - s%11;
	if (c == 11) {
		c = 0;
	}
	else if (c == 10) {
		return null;
	}
	return c;

}

function genera_nif_bg() {
	/*
	Ex: 1234567892

	N(1-9)+C(1)
	si N(1)={2,3}, N(2-3)={22}
	 */

	var numero = numero_aleatorio_digitos(9);
	if (numero.charAt(0) == '2' || numero.charAt(0) == '3') {
		numero = numero.charAt(0) + '22' + numero.slice(3, 9);
	}
	var c = calcula_cifra_control_bg(numero);
	if (c == null) {
		return genera_nif_bg();
	}
	return numero + c;
}


function calcula_cifra_control_fi(nif) {
/*
	S=7*N(1)+9*N(2)+10*N(3)+5*N(4)+8*N(5)+4*N(6)+2*N(7)
	C(1)=11-S%11; si C(1)=11, C(1)=0; si C(1)=10, incorrecto
*/
	var s =
		7 * parseInt(nif.charAt(0)) +
		9 * parseInt(nif.charAt(1)) +
		10 * parseInt(nif.charAt(2)) +
		5 * parseInt(nif.charAt(3)) +
		8 * parseInt(nif.charAt(4)) +
		4 * parseInt(nif.charAt(5)) +
		2 * parseInt(nif.charAt(6));

	var c = 11 - s%11;
	if (c == 11) {
		c = 0;
	}
	else if (c == 10) {
		return null;
	}
	return c;
}

function genera_nif_fi() {
	/*
	Ex: 12345671

	N(1-7)+C(1)
	 */

	var numero = numero_aleatorio_digitos(7);
	var c = calcula_cifra_control_fi(numero);
	if (c == null) {
		return genera_nif_fi();
	}
	return numero + c;
}


function calcula_cifra_control_gr(nif) {
/*
	S=128*N(1)+64*N(2)+32*N(3)+16*N(4)+8*N(5)+4*N(6)+2*N(7)
	C(1)=S%11; si C(1)=10, C(1)=0

	o

	S=256*N(1)+128*N(2)+64*N(3)+32*N(4)+16*N(5)+8*N(6)+4*N(7)+2*N(8)
	C(1)=S%11; si C(1)=10, C(1)=0
*/

	var s = 0;
	if (nif.length == 7) {
		s = 128 * parseInt(nif.charAt(0)) +
			64 * parseInt(nif.charAt(1)) +
			32 * parseInt(nif.charAt(2)) +
			16 * parseInt(nif.charAt(3)) +
			8 * parseInt(nif.charAt(4)) +
			4 * parseInt(nif.charAt(5)) +
			2 * parseInt(nif.charAt(6));
	} else if (nif.length == 8) {
		s = 256 * parseInt(nif.charAt(0)) +
			128 * parseInt(nif.charAt(1)) +
			64 * parseInt(nif.charAt(2)) +
			32 * parseInt(nif.charAt(3)) +
			16 * parseInt(nif.charAt(4)) +
			8 * parseInt(nif.charAt(5)) +
			4 * parseInt(nif.charAt(6)) +
			2 * parseInt(nif.charAt(7));
	}

	var c = s % 11;
	if (c == 10) {
		c = 0;
	}
	return c;
}

function genera_nif_gr() {
	/*
	Ex: 12345670 o 123456783

	N(1-7)+C(1)
	o
	N(1-8)+C(1)
	 */

	var numero = numero_aleatorio_digitos(2) % 2 == 0 ? numero_aleatorio_digitos(7) : numero_aleatorio_digitos(8);
	var c = calcula_cifra_control_gr(numero);
	return numero + c;
}


function calcula_cifra_control_ie(nif) {
/*
	S=8*N(1)+7*N(2)+6*N(3)+5*N(4)+4*N(5)+3*N(6)+2*N(7)
	C(1)=S%23
	C{0-22} → C{W,A-V}
*/

	var s =
		8 * parseInt(nif.charAt(0)) +
		7 * parseInt(nif.charAt(1)) +
		6 * parseInt(nif.charAt(2)) +
		5 * parseInt(nif.charAt(3)) +
		4 * parseInt(nif.charAt(4)) +
		3 * parseInt(nif.charAt(5)) +
		2 * parseInt(nif.charAt(6));

	var c = s % 23;
	var letras = ['w', 'a', 'b', 'c', 'd', 'e', 'f', 'g', 'h', 'i', 'j', 'k', 'l', 'm', 'n', 'o', 'p', 'q', 'r', 's', 't', 'u', 'v'];
	return letras[c].toUpperCase();
}

function genera_nif_ie() {
	/*
	Ex: 1234567T

	N(1-7)+C(1)
	N(1-7)>0
	 */

	var numero = numero_aleatorio_digitos(7);
	if (parseInt(numero) == 0) {
		return genera_nif_ie();
	}
	var c = calcula_cifra_control_ie(numero);
	return numero + c;
}


function calcula_cifra_control_it(nif) {
/*
	S=
	N(1)+
	2#N(2)+
	N(3)+
	2#N(4)+
	N(5)+
	2#N(6)
	+N(7)+
	2#N(8)+
	N(9)+
	2#N(10)
	C(1)=10-S%10; si C(1)=10, C(1)=0
*/

	var suma = 0,
		i = 0,
        suma2 = 0,
        result = 0;

    for (i = 0; i < nif.length; i = i + 2) {
		suma = suma + parseInt(nif.substr(i, 1));
	}
	for (i = 1; i < nif.length; i = i + 2) {
		result = parseInt(nif.substr(i, 1)) * 2;
		if (String(result).length == 1) {
			suma2 = suma2 + parseInt(result);
		} else {
			suma2 = suma2 + parseInt(String(result).substr(0, 1)) + parseInt(String(result).substr(1, 1));
		}
	}
	var s = suma + suma2;

	var c = 10 - s % 10;
	if (c == 10) {
		c = 0;
	}
	return c;
}

function genera_nif_it() {
	/*
	Ex: 12345670017
	N(1-10)+C(1)
	N(1-7)>0
	N(8-10)={1-100,120,121}
	 */

	var numero = numero_aleatorio_digitos(7);
	if (parseInt(numero) == 0) {
		return genera_nif_it();
	}
	var quetoca = numero_aleatorio_digitos(2),
		sufix = '';
	switch (quetoca % 4) {
		case 0:
			sufix = '0' + numero_aleatorio_digitos(2);
			break;
		case 1:
			sufix = '120';
			break;
		case 2:
			sufix = '121';
			break;
		case 3:
			sufix = '100';
			break;
		default:
			return null;
	}
	numero = numero + sufix;
	var c = calcula_cifra_control_it(numero);
	return numero + c;
}


function calcula_cifra_control_lu(nif) {
/*
	C(1-2)=N(1-6)%89
*/
	return (parseInt(nif) % 89).toString();
}

function genera_nif_lu() {
	/*
	Ex: 12345613
	N(1-6)+C(1-2)
	N(1-6)>0
	 */

	var numero = numero_aleatorio_digitos(6);

	var c = calcula_cifra_control_lu(numero);
	return numero + c;
}


function calcula_cifra_control_mt(nif) {
/*
	S=3*N(1)+4*N(2)+6*N(3)+7*N(4)+8*N(5)+9*N(6)
	C(1-2)=37-S%37
*/
	var s =
		3 * parseInt(nif.charAt(0)) +
		4 * parseInt(nif.charAt(1)) +
		6 * parseInt(nif.charAt(2)) +
		7 * parseInt(nif.charAt(3)) +
		8 * parseInt(nif.charAt(4)) +
		9 * parseInt(nif.charAt(5));

	return (37 - s % 37).toString();
}

function genera_nif_mt() {
	/*
	Ex: 12345634
	N(1-6)+C(1-2)
	N(1-6)>100000
	 */

	var numero = numero_aleatorio_digitos(6);
	if (parseInt(numero) < 100000) {
		return genera_nif_mt();
	}
	var c = calcula_cifra_control_mt(numero);
	return numero + c;
}


function calcula_cifra_control_nl(nif) {
/*
	S=9*N(1)+8*N(2)+7*N(3)+6*N(4)+5*N(5)+4*N(6)+3*N(7)+2*N(8)
	C(1)=S%11; si C(1)=10, incorrecto
*/
	var s =
		9 * parseInt(nif.charAt(0)) +
		8 * parseInt(nif.charAt(1)) +
		7 * parseInt(nif.charAt(2)) +
		6 * parseInt(nif.charAt(3)) +
		5 * parseInt(nif.charAt(4)) +
		4 * parseInt(nif.charAt(5)) +
		3 * parseInt(nif.charAt(6)) +
		2 * parseInt(nif.charAt(7));

	var c = s % 11;
	if (c == 10) {
		return null;
	}
	return c.toString();
}

function genera_nif_nl() {
	/*
	Ex: 123456782B90
	N(1-8)+C(1)+A(1)+N(9-10)
	N(1-8)>0
	A(1)={B}
	 */

	var numero = numero_aleatorio_digitos(8);
	var sufix = numero_aleatorio_digitos(2);
	var c = calcula_cifra_control_nl(numero);
	if (c == null) {
		return genera_nif_nl();
	}
	return numero + c + 'B' + sufix;
}


function calcula_cifra_control_pl(nif) {
/*
	S=
	6*N(1)+
	5*N(2)+
	7*N(3)+
	2*N(4)+
	3*N(5)+
	4*N(6)+
	5*N(7)+
	6*N(8)+
	7*N(9)
	C(1)=S%11; si C(1)=10, incorrecto
*/
	var s =
		6 * parseInt(nif.charAt(0)) +
		5 * parseInt(nif.charAt(1)) +
		7 * parseInt(nif.charAt(2)) +
		2 * parseInt(nif.charAt(3)) +
		3 * parseInt(nif.charAt(4)) +
		4 * parseInt(nif.charAt(5)) +
		5 * parseInt(nif.charAt(6)) +
		6 * parseInt(nif.charAt(7)) +
		7 * parseInt(nif.charAt(8));

	var c = s % 11;
	if (c == 10) {
		return null;
	}
	return c.toString();
}

function genera_nif_pl() {
	/*
	Ex: 1234567883
	N(1-9)+C(1)
	 */

	var numero = numero_aleatorio_digitos(9);
	var c = calcula_cifra_control_nl(numero);
	if (c == null) {
		return genera_nif_pl();
	}
	return numero + c;
}


function calcula_cifra_control_pt(nif) {
/*
	S=9*N(1)+8*N(2)+7*N(3)+6*N(4)+5*N(5)+4*N(6)+3*N(7)+2*N(8)
	C(1)=11-S%11; si C(1)=10, C(1)=0; si C(1)=11, C(1)=0
*/
	var s =
		9 * parseInt(nif.charAt(0)) +
		8 * parseInt(nif.charAt(1)) +
		7 * parseInt(nif.charAt(2)) +
		6 * parseInt(nif.charAt(3)) +
		5 * parseInt(nif.charAt(4)) +
		4 * parseInt(nif.charAt(5)) +
		3 * parseInt(nif.charAt(6)) +
		2 * parseInt(nif.charAt(7));

	var c = 11 - s % 11;
	if (c == 10 || c == 11) {
		c = 0;
	}
	return c.toString();
}

function genera_nif_pt() {
	/*
	Ex: 123456789
	N(1-8)+C(1)
	N(1)>0
	 */

	var numero = numero_aleatorio_digitos(8);
	if (parseInt(numero) == 0) {
		return genera_nif_pt()
	}
	var c = calcula_cifra_control_pt(numero);
	return numero + c;
}


function calcula_cifra_control_si(nif) {
/*
	S=8*N(1)+7*N(2)+6*N(3)+5*N(4)+4*N(5)+3*N(6)+2*N(7)
	C(1)=11-S%11; si C(1)=10, C(1)=0; si C(1)=11, C(1)=1
*/
	var s =
		8 * parseInt(nif.charAt(0)) +
		7 * parseInt(nif.charAt(1)) +
		6 * parseInt(nif.charAt(2)) +
		5 * parseInt(nif.charAt(3)) +
		4 * parseInt(nif.charAt(4)) +
		3 * parseInt(nif.charAt(5)) +
		2 * parseInt(nif.charAt(6));

	var c = 11 - s % 11;
	if (c == 10) {
		c = 0;
	} else if (c == 11) {
		c = 1;
	}
	return c.toString();
}

function genera_nif_si() {
	/*
	Ex: 12345679
	N(1-7)+C(1)
	N(1-7)>999999
	 */

	var numero = numero_aleatorio_digitos(7);
	if (parseInt(numero) <= 999999) {
		return genera_nif_si()
	}
	var c = calcula_cifra_control_si(numero);
	return numero + c;
}


function calcula_cifra_control_sk(nif) {
/*
	S=8*N(3)+7*N(4)+6*N(5)+5*N(6)+4*N(7)+3*N(8)+2*N(9)
	C(1)=11-S%11; si C(1)=10, C(1)=0; si C(1)=11, C(1)=1 
*/
	var s =
		8 * parseInt(nif.charAt(2)) +
		7 * parseInt(nif.charAt(3)) +
		6 * parseInt(nif.charAt(4)) +
		5 * parseInt(nif.charAt(5)) +
		4 * parseInt(nif.charAt(6)) +
		3 * parseInt(nif.charAt(7)) +
		2 * parseInt(nif.charAt(8));

	var c = 11 - (s % 11);
	if (c == 10) {
		c = 0;
	} else if (c == 11) {
		c = 1;
	}
	return c.toString();
}

function genera_nif_sk() {
	/*
	Ex: 0012345675
	N(1-9)+C(1)
	N(1-2)={00}
	 */

	var numero = '00' + numero_aleatorio_digitos(7);
	var c = calcula_cifra_control_sk(numero);
	return numero + c;
}


function calcula_cifra_control_cy(nif) {
/*
N(1,3,5,7){0,1,2,3,4,5,6,7,8,9} → N(1,3,5,7){1,0,5,7,9,13,15,17,19,21}
S=N(1)+N(2)+N(3)+N(4)+N(5)+N(6)+N(7)+N(8)
C(1)=S%26
C{0-25} → C{A-Z}
*/

	var trans = [1,0,5,7,9,13,15,17,19,21],
		letras = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
	var s =
		trans[parseInt(nif.charAt(0))] +
		parseInt(nif.charAt(1)) +
		trans[parseInt(nif.charAt(2))] +
		parseInt(nif.charAt(3)) +
		trans[parseInt(nif.charAt(4))] +
		parseInt(nif.charAt(5)) +
		trans[parseInt(nif.charAt(6))] +
		parseInt(nif.charAt(7));

	var c = s % 26;
	c = letras[c];
	return c.toString();
}

function genera_nif_cy() {
	/*
	N(1-8)+C(1)
	N(1)={0,1,3,4,5,9}
	 */
	var primer_digito = [0,1,3,4,5,9];
	var numero = random_value_from_array(primer_digito) + numero_aleatorio_digitos(7);
	var c = calcula_cifra_control_cy(numero);
	return numero + c;
}


function calcula_cifra_control_ee(nif) {
/*
S=3*N(1)+7*N(2)+1*N(3)+3*N(4)+7*N(5)+1*N(6)+3*N(7)+7*N(8)
C(1)=10-S%10; si C(1)=10, C(1)=0
*/

	var s =
		3 * parseInt(nif.charAt(0)) +
		7 * parseInt(nif.charAt(1)) +
		parseInt(nif.charAt(2)) +
		3 * parseInt(nif.charAt(3)) +
		7 * parseInt(nif.charAt(4)) +
		parseInt(nif.charAt(5)) +
		3 * parseInt(nif.charAt(6)) +
		7 * parseInt(nif.charAt(7));

	var c = 10 - (s % 10);
	if (c == 10) {
		return c = 0;
	}
	return c.toString();
}

function genera_nif_ee() {
	/*
	N(1-8)+C(1)
	 */
	var numero = numero_aleatorio_digitos(8);
	var c = calcula_cifra_control_ee(numero);
	return numero + c;
}


function calcula_cifra_control_gb(nif) {
/*
S=8*N(1)+7*N(2)+6*N(3)+5*N(4)+4*N(5)+3*N(6)+2*N(7)+10*N(8)+N(9)
si S%97=0, correcto
*/

	var s =
		8 * parseInt(nif.charAt(0)) +
		7 * parseInt(nif.charAt(1)) +
		6 * parseInt(nif.charAt(2)) +
		5 * parseInt(nif.charAt(3)) +
		4 * parseInt(nif.charAt(4)) +
		3 * parseInt(nif.charAt(5)) +
		2 * parseInt(nif.charAt(6));

	var i, h, maxh;
	for (i = 0; i <= 9; i++) {
		maxh = (i == 9) ? 6 : 9;
		for (h = 0; h <= maxh; h++) {
			if ((s + 10 * i + h) % 97 == 0) {
				return i.toString() + h.toString();
			}
		}
	}
	return null;
}

function genera_nif_gb() {
	/*
	N(1-9)
	N(1-7)={0000001-0019999,1000000-9999999}
	N(8-9)<97
	 */
	var ok = false,
		numero = null;
	while (!ok) {
		numero = parseInt(numero_aleatorio_digitos(7));
		if (numero >= 1 && numero <= 19999) {
			ok = true;
		} else if (numero >= 1000000 && numero <= 9999999) {
			ok = true;
		}
	}
	numero = pad(numero, 7);
	var cc = calcula_cifra_control_gb(numero);
	return numero + cc;
}


function calcula_cifra_control_hu(nif) {
/*
S=9*N(1)+7*N(2)+3*N(3)+1*N(4)+9*N(5)+7*N(6)+3*N(7)
C(1)=10-S%10; si C(1)=10, C(1)=0
*/

	var s =
		9 * parseInt(nif.charAt(0)) +
		7 * parseInt(nif.charAt(1)) +
		3 * parseInt(nif.charAt(2)) +
		parseInt(nif.charAt(3)) +
		9 * parseInt(nif.charAt(4)) +
		7 * parseInt(nif.charAt(5)) +
		3 * parseInt(nif.charAt(6));

	var c = 10 - (s % 10);
	if (c == 10) {
		return c = 0;
	}
	return c.toString();
}

function genera_nif_hu() {
	/*
	N(1-7)+C(1)
	N(1)>0
	 */
	var numero = numero_aleatorio_digitos(7);
	if (numero.charAt(0) == '0') {
		numero = '1' + numero.substring(1,7);
	}
	var c = calcula_cifra_control_hu(numero);
	return numero + c;
}

function calcula_cifra_control_lt(nif) {
/*
S=1*N(1)+2*N(2)+3*N(3)+4*N(4)+5*N(5)+6*N(6)+7*N(7)+8*N(8)+9*N(9)+1*N(10)+2*N(11)
si S%11=10, S=3*N(1)+4*N(2)+5*N(3)+6*N(4)+7*N(5)+8*N(6)+9*N(7)+1*N(8)+2*N(9)+3*N(10)+4*N(11)
C(1)=S%11; si C(1)=10, C(1)=0
*/

	var s =
		1 * parseInt(nif.charAt(0)) +
		2 * parseInt(nif.charAt(1)) +
		3 * parseInt(nif.charAt(2)) +
		4 * parseInt(nif.charAt(3)) +
		5 * parseInt(nif.charAt(4)) +
		6 * parseInt(nif.charAt(5)) +
		7 * parseInt(nif.charAt(6)) +
		8 * parseInt(nif.charAt(7)) +
		9 * parseInt(nif.charAt(8)) +
		1 * parseInt(nif.charAt(9)) +
		2 * parseInt(nif.charAt(10));

	if (s % 11 == 10) {
		s =
		3 * parseInt(nif.charAt(0)) +
		4 * parseInt(nif.charAt(1)) +
		5 * parseInt(nif.charAt(2)) +
		6 * parseInt(nif.charAt(3)) +
		7 * parseInt(nif.charAt(4)) +
		8 * parseInt(nif.charAt(5)) +
		9 * parseInt(nif.charAt(6)) +
		1 * parseInt(nif.charAt(7)) +
		2 * parseInt(nif.charAt(8)) +
		3 * parseInt(nif.charAt(9)) +
		4 * parseInt(nif.charAt(10));
	}

	var c = s % 11;
	if (c == 10) {
		return c = 0;
	}
	return c.toString();
}

function genera_nif_lt() {
	/*
	N(1-11)+C(1)
	N(11)={1}
	 */
	var numero = numero_aleatorio_digitos(10) + '1';

	var c = calcula_cifra_control_lt(numero);
	return numero + c;
}


function calcula_cifra_control_lv(nif) {
/*
S=9*N(1)+1*N(2)+4*N(3)+8*N(4)+3*N(5)+10*N(6)+2*N(7)+5*N(8)+7*N(9)+6*N(10)
si S%11=4 y N(1)=9, S=S-45
si S%11=4, C(1)=4-S%11
si S%11>4, C(1)=14-S%11
si S%11<4, C(1)=3-S%11
*/

	var s =
		9 * parseInt(nif.charAt(0)) +
		1 * parseInt(nif.charAt(1)) +
		4 * parseInt(nif.charAt(2)) +
		8 * parseInt(nif.charAt(3)) +
		3 * parseInt(nif.charAt(4)) +
		10 * parseInt(nif.charAt(5)) +
		2 * parseInt(nif.charAt(6)) +
		5 * parseInt(nif.charAt(7)) +
		7 * parseInt(nif.charAt(8)) +
		6 * parseInt(nif.charAt(9));

	if (s % 11 == 4 && parseInt(nif.charAt(0)) == 9) {
		s = s - 45;
	}
	var smod11 = s % 11,
		c;
	if (smod11 == 4) {
		c = 4 - s % 11;
	} else if (smod11 > 4) {
		c = 14 - s % 11;
	} else {
		c = 3 - s % 11;
	}
	return c.toString();
}

function genera_nif_lv() {
	/*
	N(1-10)+C(1)
	N(1)={4,5,6,7,8,9}
	*/
	var numero = random_value_from_array([4,5,6,7,8,9]) + numero_aleatorio_digitos(9);
	var c = calcula_cifra_control_lv(numero);
	return numero + c;
}


function calcula_cifra_control_ro(nif) {
/*
S=7*N(1)+5*N(2)+3*N(3)+2*N(4)+1*N(5)+7*N(6)+5*N(7)+3*N(8)+2*N(9)
C(1)=S*10%11; si C(1)=10, C(1)=0
*/

	var s =
		7 * parseInt(nif.charAt(0)) +
		5 * parseInt(nif.charAt(1)) +
		3 * parseInt(nif.charAt(2)) +
		2 * parseInt(nif.charAt(3)) +
		1 * parseInt(nif.charAt(4)) +
		7 * parseInt(nif.charAt(5)) +
		5 * parseInt(nif.charAt(6)) +
		3 * parseInt(nif.charAt(7)) +
		2 * parseInt(nif.charAt(8));

	var c = (s * 10) % 11;
	if (c == 10) {
		c = 0;
	}
	return c.toString();
}

function genera_nif_ro() {
	/*
	N(1-9)+C(1)
	*/
	var numero = numero_aleatorio_digitos(9);
	var c = calcula_cifra_control_ro(numero);
	return numero + c;
}