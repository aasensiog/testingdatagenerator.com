/**
 * Created by aasensio on 06/02/2019.
 */

var letras = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
var letras = 'BCDFGHJK';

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

function genera_bastidor() {
    return generateVin();
}