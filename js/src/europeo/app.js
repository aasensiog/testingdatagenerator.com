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

	// ITALIA
	$('#nif_it').click(function () {
		$('#clean_historic_nif_it').show();
		$('#download_nif_it').show();
		var nif_it = genera_nif_it();
		$('#result_nif_it').html(nif_it);
		nif_it_historic.push(nif_it);
		draw_historic('#historial_nif_it', nif_it_historic);
		ga('send', {
			hitType: 'event',
			eventCategory: 'click',
			eventAction: 'GENERATE',
			eventLabel: 'NIF_IT',
			eventValue: 1
		});
	});
	var nif_it_historic = [];
	$('#nif_it').click();
	$('#clean_historic_nif_it').click(function() {
		nif_it_historic = [];
		draw_historic('#historial_nif_it', nif_it_historic);
		$(this).hide();
		$('#download_nif_it').hide();
	});
	$('#download_nif_it').click(function() {
		var texto = nif_it_historic.join("\r\n");
		download('lista_nifs.txt', texto);
	});

	//BELGICA
	$('#nif_be').click(function () {
		$('#clean_historic_nif_be').show();
		$('#download_nif_be').show();
		var nif_be = genera_nif_be();
		$('#result_nif_be').html(nif_be);
		nif_be_historic.push(nif_be);
		draw_historic('#historial_nif_be', nif_be_historic);
		ga('send', {
			hitType: 'event',
			eventCategory: 'click',
			eventAction: 'GENERATE',
			eventLabel: 'NIF_BE',
			eventValue: 1
		});
	});
	var nif_be_historic = [];
	$('#nif_be').click();
	$('#clean_historic_nif_be').click(function() {
		nif_be_historic = [];
		draw_historic('#historial_nif_be', nif_be_historic);
		$(this).hide();
		$('#download_nif_be').hide();
	});
	$('#download_nif_be').click(function() {
		var texto = nif_be_historic.join("\r\n");
		download('lista_nifs.txt', texto);
	});

	// AUSTRIA
	$('#nif_at').click(function () {
		$('#clean_historic_nif_at').show();
		$('#download_nif_at').show();
		var nif_at = genera_nif_at();
		$('#result_nif_at').html(nif_at);
		nif_at_historic.push(nif_at);
		draw_historic('#historial_nif_at', nif_at_historic);
		ga('send', {
			hitType: 'event',
			eventCategory: 'click',
			eventAction: 'GENERATE',
			eventLabel: 'NIF_AT',
			eventValue: 1
		});
	});
	var nif_at_historic = [];
	$('#nif_at').click();
	$('#clean_historic_nif_at').click(function() {
		nif_at_historic = [];
		draw_historic('#historial_nif_at', nif_at_historic);
		$(this).hide();
		$('#download_nif_at').hide();
	});
	$('#download_nif_at').click(function() {
		var texto = nif_at_historic.join("\r\n");
		download('lista_nifs.txt', texto);
	});

	// AUSTRIA
	$('#nif_al').click(function () {
		$('#clean_historic_nif_al').show();
		$('#download_nif_al').show();
		var nif_al = genera_nif_al();
		$('#result_nif_al').html(nif_al);
		nif_al_historic.push(nif_al);
		draw_historic('#historial_nif_al', nif_al_historic);
		ga('send', {
			hitType: 'event',
			eventCategory: 'click',
			eventAction: 'GENERATE',
			eventLabel: 'NIF_AL',
			eventValue: 1
		});
	});
	var nif_al_historic = [];
	$('#nif_al').click();
	$('#clean_historic_nif_al').click(function() {
		nif_al_historic = [];
		draw_historic('#historial_nif_al', nif_al_historic);
		$(this).hide();
		$('#download_nif_al').hide();
	});
	$('#download_nif_al').click(function() {
		var texto = nif_al_historic.join("\r\n");
		download('lista_nifs.txt', texto);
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

	reload_tooltips();
});
