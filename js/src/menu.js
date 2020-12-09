// #################### COMMON ########################

var pad = function(str, max) {
	str = str.toString();
  	return str.length < max ? pad("0" + str, max) : str;
};

var reload_tooltips = function() {
	$('[data-toggle="tooltip"]').tooltip();
};

var alerta_copiado = function () {
	$(".snackbar").addClass("show");
    setTimeout(function(){
		$(".snackbar").removeClass("show");
	}, 1000);
};

var download = function(filename, text) {
	var element = document.createElement('a');
	element.setAttribute('href', 'data:text/plain;charset=utf-8,' + encodeURIComponent(text));
	element.setAttribute('download', filename);
	element.style.display = 'none';
	document.body.appendChild(element);
	element.click();
	document.body.removeChild(element);
    ga('send', {
        hitType: 'event',
        eventCategory: 'click',
        eventAction: 'DOWNLOAD',
        eventLabel: 'DOWNLOAD_FILE',
		eventValue: 1
    });
};

var numeroAleatorio = function(min, max) {
    return Math.round(Math.random() * (max - min) + min);
};

var random_value_from_array = function(array) {
    return array[Math.floor(Math.random() * array.length)];
};

var numero_aleatorio_digitos = function(digitos) {
    return pad(Math.floor((Math.random() * Math.pow(10, digitos))).toString(), digitos)
};

var letra_aleatoria = function() {
    var letras = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    return random_value_from_array(letras.split(''));
};

var download_complex = function(filename, text, extension) {
	if ((extension == 'text/csv' ) && navigator.msSaveBlob) {
		var blob = new Blob([text], { type: extension + ";charset=utf-8;" });
			navigator.msSaveBlob(blob, filename);
	} else {
		var element = document.createElement('a');
		var universalBOM = "\uFEFF";
		element.setAttribute('href', 'data:' + extension + ';charset=utf-8,' + encodeURIComponent(text));
		element.setAttribute('download', filename);
		element.style.display = 'none';
		document.body.appendChild(element);
		element.click();
		document.body.removeChild(element);
	}
	ga('send', {
        hitType: 'event',
        eventCategory: 'click',
        eventAction: 'DOWNLOAD',
        eventLabel: 'DOWNLOAD_FILE'
    });
};

var draw_historic = function (list_id, array) {
        $(list_id).html('');
        var copy_array = array.slice();
        var array_reversed = copy_array.reverse();
        $.each(array_reversed, function (i, elem) {
            var val = elem,
                number = pad(array_reversed.length - i, 2),
                val_id = val.replace(/\s+/g, '-').toLowerCase();
            $(list_id).append(
                '<li class="albert_mini copy_html hand col-md-10" title="Copiar" data-clipboard-target="#li_' + val_id + '" data-toggle="tooltip">' + number + ': <span id="li_' + val_id + '">' + val + '</span></li>'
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

$(document).ready(function() {
    reload_tooltips();

    $('.toast').toast({
        delay: 10000
    });
    $('.toast').toast('show');
});