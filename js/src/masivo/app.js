// var messages=["COPIADO!","LO TIENES!","PÉGAME!","LO PETARÉ","LO LLEVAS!", "A POR ELLO!", "ME VOY CONTIGO!", "DONDE VAMOS?"];
var messages=["COPIADO!"];
var result = [];

$(document).ready(function() {

	$('#result_div').hide();
	$('#genera_masivo').click(function() {
		var doc = $('#masivo_doc').val(),
			quantity = $('#masivo_quantity').val(),
			format = $('#masivo_format').val(),
			i = 0;
		result = [];

		draw_result(null);

		if (doc && quantity && format) {
			if (doc == 'nif') {
				for (i = 0; i < Math.min(quantity, 25); i++) {
					result.push(genera_nif());
				}
			} else if (doc == 'nie') {
				for (i = 0; i < Math.min(quantity, 25); i++) {
					result.push(genera_nie());
				}
			} else if (doc == 'cif') {
				for (i = 0; i < Math.min(quantity, 25); i++) {
					result.push(genera_cif());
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
		var format = $('#masivo_format').val();
		var extension = (format == 'txt' ? 'text/plain' : 'text/csv');

		var finalVal = '';
		var content = [];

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

		download('generacion.' + $('#masivo_format').val(), finalVal, extension);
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

// #################### COMMON ########################

function pad (str, max) {
	str = str.toString();
  	return str.length < max ? pad("0" + str, max) : str;
}

function reload_tooltips() {
	$('[data-toggle="tooltip"]').tooltip();
}

var alerta_copiado = function () {
	$(".snackbar").addClass("show");
    setTimeout(function(){
		$(".snackbar").removeClass("show");
	}, 1000);
};

var download = function(filename, text, extension) {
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
