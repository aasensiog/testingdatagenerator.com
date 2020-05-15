/**
 * Created by aasensio on 06/02/2019.
 */

var letras = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
var letras = 'BCDFGHJKLMN';

function genera_matricula() {

	var l1 = random_value_from_array(letras);
	var l2 = random_value_from_array(letras);
	var l3 = random_value_from_array(letras);
	var numero = Math.floor((Math.random() * 10000));
	return pad(numero.toString(), 4) + l1 + l2 + l3;

}

function genera_matricula_ciclo() {
	return 'C' + genera_matricula();
}

function genera_matricula_remo() {
	return 'R' + genera_matricula();
}

function genera_matricula_espe() {
	return 'E' + genera_matricula();
}

function genera_matricula_turi() {
	return 'T' + genera_matricula();
}

function genera_matricula_hist() {
	return 'H' + genera_matricula();
}

function genera_bastidor() {
    return generateVin();
}