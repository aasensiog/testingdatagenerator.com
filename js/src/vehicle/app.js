/**
 * Created by aasensio on 17/8/18.
 */

$(document).ready(function() {

	var draw_historic = function (list_id, array) {
		$(list_id).html('');
		var copy_array = array.slice();
		var array_reversed = copy_array.reverse();
		$.each(array_reversed, function (i, elem) {
			var val = elem,
				number = ("0" + (array_reversed.length - i)).slice(-2);
			$(list_id).append(
				'<li class="albert_mini copy_html hand" title="Copiar" data-clipboard-target="#li_' + val + '" data-toggle="tooltip">' + number + ': <span id="li_' + val + '">' + val + '</span></li>'
			);
			reload_tooltips();

			$('.copy_html').click(function () {
				alerta_copiado();
			});

			$('.copy').click(function () {
				alerta_copiado();
			});
		});
	};
	// #################### GENERADOR DNI ########################

	// MATRICULA
	$('#matricula').click(function () {
		$('#clean_historic_matricula').show();
		$('#download_matricula').show();
		var matricula = genera_matricula();
		$('#result_matricula').html(matricula);
		matricula_historic.push(matricula);
		draw_historic('#historial_matricula', matricula_historic);
		ga('send', {
			hitType: 'event',
			eventCategory: 'click',
			eventAction: 'GENERATE',
			eventLabel: 'matricula',
			eventValue: 1
		});
	});
	var matricula_historic = [];
	$('#matricula').click();
	$('#clean_historic_matricula').click(function() {
		matricula_historic = [];
		draw_historic('#historial_matricula', matricula_historic);
		$(this).hide();
		$('#download_matricula').hide();
	});
	$('#download_matricula').click(function() {
		var texto = matricula_historic.join("\r\n");
		download('lista_matriculas.txt', texto);
	});

	// matricula_ciclo
	$('#matricula_ciclo').click(function () {
		$('#clean_historic_matricula_ciclo').show();
		$('#download_matricula_ciclo').show();
		var matricula_ciclo = genera_matricula_ciclo();
		$('#result_matricula_ciclo').html(matricula_ciclo);
		matricula_ciclo_historic.push(matricula_ciclo);
		draw_historic('#historial_matricula_ciclo', matricula_ciclo_historic);
		ga('send', {
			hitType: 'event',
			eventCategory: 'click',
			eventAction: 'GENERATE',
			eventLabel: 'matricula_ciclo',
			eventValue: 1
		});
	});
	var matricula_ciclo_historic = [];
	$('#matricula_ciclo').click();
	$('#clean_historic_matricula_ciclo').click(function() {
		matricula_ciclo_historic = [];
		draw_historic('#historial_matricula_ciclo', matricula_ciclo_historic);
		$(this).hide();
		$('#download_matricula_ciclo').hide();
	});
	$('#download_matricula_ciclo').click(function() {
		var texto = matricula_ciclo_historic.join("\r\n");
		download('lista_matricula_ciclos.txt', texto);
	});

	//BASTIDOR
	$('#bastidor').click(function () {
		$('#clean_historic_bastidor').show();
		$('#download_bastidor').show();
		var bastidor = genera_bastidor();
		$('#result_bastidor').html(bastidor);
		bastidor_historic.push(bastidor);
		draw_historic('#historial_bastidor', bastidor_historic);
		ga('send', {
			hitType: 'event',
			eventCategory: 'click',
			eventAction: 'GENERATE',
			eventLabel: 'bastidor',
			eventValue: 1
		});
	});
	var bastidor_historic = [];
	$('#bastidor').click();
	$('#clean_historic_bastidor').click(function() {
		bastidor_historic = [];
		draw_historic('#historial_bastidor', bastidor_historic);
		$(this).hide();
		$('#download_bastidor').hide();
	});
	$('#download_bastidor').click(function() {
		var texto = bastidor_historic.join("\r\n");
		download('lista_bastidor.txt', texto);
	});


	// #################### COMMON ########################

	new Clipboard('.copy', {
		text: function(trigger) {
			return $(trigger.getAttribute('data-clipboard-target')).val();
		}
	});

	new Clipboard('.copy_html', {
		text: function(trigger) {
			return $(trigger.getAttribute('data-clipboard-target')).html();
		}
	});

	$('.copy_html').click(function() {
		alerta_copiado();
	});

	$('.copy').click(function() {
		alerta_copiado();
	});

	$('[data-toggle="tooltip"]').tooltip();
});



