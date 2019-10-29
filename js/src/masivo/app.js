// var messages=["COPIADO!","LO TIENES!","PÉGAME!","LO PETARÉ","LO LLEVAS!", "A POR ELLO!", "ME VOY CONTIGO!", "DONDE VAMOS?"];
var messages=["COPIADO!"];
var result = [];

var mapa = {
	'nif': genera_nif,
	'nie': genera_nie,
	'cif': genera_cif,
	'matricula': genera_matricula,
	'bastidor': genera_bastidor,
	'ccc': genera_ccc,
	'iban': genera_iban,
	'tarjeta': genera_tarjeta
	// 'perfil_usuario': genera_perfil_usuario,
	// 'perfil_empresa': genera_perfil_empresa
};

var max_quantity = 100;

$(document).ready(function() {

	$('#result_div').hide();
	$('#genera_masivo').click(function() {
		var doc = $('#masivo_doc').val(),
			quantity = $('#masivo_quantity').val(),
			i = 0;
		result = [];

		draw_result(null);

		if (doc && quantity) {
			if (mapa[doc]) {
				for (i = 0; i < Math.min(quantity, max_quantity); i++) {
					result.push(mapa[doc]());
				}
			} else {
				return null;
			}
			draw_result(result);
			ga('send', {
				hitType: 'event',
				eventCategory: 'click',
				eventAction: 'GENERATE',
				eventLabel: 'MASIVO_'+doc.toUpperCase(),
				eventValue: quantity
			});
		}
	});

	$('#masivo_download').click(function() {
		var format = $('#masivo_format').val(),
			nombre = $('#masivo_filename').val()||$('#masivo_doc').val()||'mifichero',
			extension = '';

		switch (format) {
			case 'txt':
				extension = 'text/plain';
				break;
			case 'csv':
				extension = 'text/csv';
				break;
			case 'json':
				extension = 'text/json';
				break;
			default:
				extension = 'text';
				break;
		}
		var finalVal = '';
		var content = [];

		if (format == 'txt' || format == 'csv') {
			// Preparar el array a la forma correcta para la la transformación a csv en la descarga
			for (var i = 0; i < result.length; i++) {
				content.push([result[i]]);
			}

			for (var i = 0; i < content.length; i++) {
				var value = content[i];

				for (var j = 0; j < value.length; j++) {
					var innerValue =  value[j]===null?'':value[j].toString();
					var result2 = innerValue.replace(/"/g, '""');
					if (result2.search(/("|,|\n)/g) >= 0)
						result2 = '"' + result2 + '"';
					if (j > 0)
						finalVal += ',';
					finalVal += result2;
				}

				finalVal += '\n';
			}
		} else if (format == 'json') {
			finalVal = JSON.stringify(result);
		}

		download_complex(nombre + '.' + format, finalVal, extension);
	});

	$('#modal_masivo').on('shown.bs.modal', function (e) {
	  	(adsbygoogle = window.adsbygoogle || []).push({});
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

var draw_result = function(res) {
	var $result = $('#masivo_result'),
		format = $('#masivo_format').val();

	if (!res) {
		$result.html('');
	} else {
		$('#result_div').show();
		var joiner = (format=='txt' ? '\n' : ',');
		$result.html(res.join(joiner))
	}
};

var download_complex = function(filename, text, extension) {
	var element = document.createElement('a');
	element.setAttribute('href', 'data:' + extension + ';charset=utf-8,' + encodeURIComponent(text));
	element.setAttribute('download', filename);
	element.style.display = 'none';
	document.body.appendChild(element);
	element.click();
	document.body.removeChild(element);
    ga('send', {
        hitType: 'event',
        eventCategory: 'click',
        eventAction: 'DOWNLOAD',
        eventLabel: 'DOWNLOAD_FILE'
    });
};
