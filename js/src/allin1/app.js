$(document).ready(function() {

	$(document).keydown(function(event) {
		switch(event.which) {
			case 49: //Number 1
				$('#a_result_nif').click();
				event.preventDefault();
				break;
			case 50: //Number 2
				$('#a_result_nie').click();
				event.preventDefault();
				break;
			case 51: //Number 3
				$('#a_result_cif').click();
				event.preventDefault();
				break;
			case 52: //Number 4
				$('#a_result_iban').click();
				event.preventDefault();
				break;
			case 53: //Number 5
				$('#a_result_ccc').click();
				event.preventDefault();
				break;
			case 54: //Number 6
				$('#a_result_tarjeta').click();
				event.preventDefault();
				break;
			case 32: //espacio
				$('.albert_thirdy').click();
				event.preventDefault();
				break;
			default:
				return event;
		}
	});

	// #################### GENERADOR DNI ########################

	var nuevo_nif = function() {
		var nif = genera_nif();
		$('#a_result_nif').html(nif);
		ga('send', {
			hitType: 'event',
			eventCategory: 'click',
			eventAction: 'GENERATE',
			eventLabel: 'NIF',
			eventValue: 1
		});
	};
    
	var nuevo_nie = function() {
		var nie = genera_nie();
		$('#a_result_nie').html(nie);
		ga('send', {
			hitType: 'event',
			eventCategory: 'click',
			eventAction: 'GENERATE',
			eventLabel: 'NIE',
			eventValue: 1
		});
	};
    
	var nuevo_cif = function() {
		var cif = genera_cif();
		$('#a_result_cif').html(cif);
		ga('send', {
			hitType: 'event',
			eventCategory: 'click',
			eventAction: 'GENERATE',
			eventLabel: 'CIF',
			eventValue: 1
		});
	};

    // #################### GENERADOR IBAN ########################

    var nuevo_iban = function () {
		var primer_iban = genera_iban();
		$('#a_result_iban').html(IBAN.formatear(primer_iban));
		ga('send', {
			hitType: 'event',
			eventCategory: 'click',
			eventAction: 'GENERATE',
			eventLabel: 'IBAN',
			eventValue: 1
		});
    };

    var nuevo_ccc = function () {
		var primer_ccc = genera_ccc();
		$('#a_result_ccc').html(primer_ccc);
		ga('send', {
			hitType: 'event',
			eventCategory: 'click',
			eventAction: 'GENERATE',
			eventLabel: 'CCC',
			eventValue: 1
		});
    };

    var nuevo_tarjeta = function () {
		var tipo_tarjeta = $('#tipo_tarjeta').val();
		var tarjeta = genera_tarjeta(tipo_tarjeta);
		$('#a_result_tarjeta').html(IBAN.formatear(tarjeta));
		ga('send', {
			hitType: 'event',
			eventCategory: 'click',
			eventAction: 'GENERATE',
			eventLabel: 'TARJETA',
			eventValue: 1
		});
    };

	var regenera_todo = function() {
        nuevo_nif();
        nuevo_nie();
        nuevo_cif();
        nuevo_iban();
        nuevo_ccc();
        nuevo_tarjeta();
		ga('send', {
			hitType: 'event',
			eventCategory: 'click',
			eventAction: 'GENERATE',
			eventLabel: 'REGENERA_TODO',
			eventValue: 1
		});
    };

    // #################### GO ########################

    regenera_todo();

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
		setTimeout(function() {
            regenera_todo();
        }, 500);
	});

	$('.copy').click(function() {
		alerta_copiado();
		setTimeout(function() {
            regenera_todo();
        }, 500);
	});

	$('[data-toggle="tooltip"]').tooltip();

    $('.albert_thirdy').click(function() {
        regenera_todo();
    });

	reload_tooltips();


});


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