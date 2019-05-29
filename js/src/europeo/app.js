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
	var nif_historic = {};
	var list_countries = {
		be: 'Bélgica',
		at: 'Austria',
		de: 'Alemania',
		se: 'Suecia',
		dk: 'Dinamarca',
		bg: 'Bulgaria',
		fi: 'Finlandia',
		gr: 'Grecia',
		ie: 'Irlanda',
		it: 'Italia',
		lu: 'Luxemburgo',
		mt: 'Malta',
		nl: 'Holanda',
		pl: 'Polonia',
		pt: 'Portugal',
		si: 'Eslovenia'
		//sk: 'Eslovaquia'
	};
	$.get('templates/europeo_country.mst', function(template) {
		var node = null;
		var i = 0;
		$.each(list_countries, function (key, item) {
			// if (i % 5 == 0) {
			// 	node = $('<div class="card-deck">');
			// 	$('#res').append(node);
			// 	$('#res').append($('<br>'));
			// }
			var node = $('#res');
			var id = key;
			console.info(id);
			if (!nif_historic[id]) {
				nif_historic[id] = [];
			}

			var rendered = Mustache.render(template, {prefix: id, name: item});
			node.append(rendered);

			$('#nif_' + id).click(function () {
				$('#clean_historic_nif_' + id).show();
				$('#download_nif_' + id).show();
				var nif_id = eval('genera_nif_' + id + '()');
				console.info(nif_id);
				console.info('#result_nif_' + id);
				$('#result_nif_' + id).html(nif_id);
				nif_historic[id].push(nif_id);
				draw_historic('#historial_nif_' + id, nif_historic[id]);
				ga('send', {
					hitType: 'event',
					eventCategory: 'click',
					eventAction: 'GENERATE',
					eventLabel: 'NIF_' + id.toUpperCase(),
					eventValue: 1
				});
			});

			$('#nif_' + id).click();
			$('#clean_historic_nif_' + id).click(function () {
				nif_historic[id] = [];
				draw_historic('#historial_nif_' + id, nif_historic[id]);
				$(this).hide();
				$('#download_nif_' + id).hide();
			});
			$('#download_nif_' + id).click(function () {
				var texto = nif_historic[id].join("\r\n");
				download('lista_nifs.txt', texto);
			});
			i++;
		});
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


    $('.card-footer > .collapsador').click(function(){
        $(this).parent().parent().toggleClass('collapsed');
        $(this).parent().parent().find('.list-group').slideToggle();
    });
	$('.card-footer > .collapsador').click();
});
