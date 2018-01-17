$(document).ready(function() {

	var ccc_historic = [],
		iban_historic = [],
		tarjeta_historic = [];

	var draw_historic = function(list_id, array) {
		$(list_id).html('');
		var copy_array = array.slice();
		var array_reversed = copy_array.reverse();
		$.each(array_reversed, function(i, elem) {
			var val = elem,
				number = ("0" + (array_reversed.length - i)).slice(-2),
				val_id = val.replace(/\s+/g, '-').toLowerCase();
			$(list_id).append(
				'<li class="albert_mini copy_html hand" title="Copiar" data-clipboard-target="#li_'+val_id+'" data-toggle="tooltip">'+number+': <span id="li_'+val_id+'">'+val+'</span></li>'
			);
			reload_tooltips();

            $('.copy_html').click(function() {
                alerta_copiado();
            });

            $('.copy').click(function() {
                alerta_copiado();
            });
		});
	};

	$('#ccc').click(function() {
		$('#clean_historic_ccc').show();
		var primer_ccc = genera_ccc();
		$('#result_ccc').val(IBAN.formatear(primer_ccc));
		$('#result_ccc_2').val(primer_ccc.split('-').join(''));

		ccc_historic.push(IBAN.formatear(primer_ccc));
		draw_historic('#historial_ccc', ccc_historic);
		ga('send', {
			hitType: 'event',
			eventCategory: 'CCC',
			eventAction: 'generate',
			eventLabel: 'CCC'
		});
	});

	$('#iban').click(function() {
		$('#clean_historic_iban').show();
		var primer_iban = genera_iban();
		$('#result_iban').val(IBAN.formatear(primer_iban));
		$('#result_iban_2').val(primer_iban);

		iban_historic.push(IBAN.formatear(primer_iban));
		draw_historic('#historial_iban', iban_historic);
		ga('send', {
			hitType: 'event',
			eventCategory: 'IBAN',
			eventAction: 'generate',
			eventLabel: 'IBAN'
		});
	});

	$('#tarjeta').click(function() {
		$('#clean_historic_tarjeta').show();
		var tipo_tarjeta = $('#tipo_tarjeta').val();
		var tarjeta = genera_tarjeta(tipo_tarjeta);
		$('#result_tarjeta').val(IBAN.formatear(tarjeta));

		tarjeta_historic.push(IBAN.formatear(tarjeta));
		draw_historic('#historial_tarjeta', tarjeta_historic);
		ga('send', {
			hitType: 'event',
			eventCategory: 'Tarjeta',
			eventAction: 'generate',
			eventLabel: 'Tarjeta'
		});
	});



	$('#ccc').click();
	$('#iban').click();
	$('#tarjeta').click();
	$('#tipo_tarjeta').change(function() {
		$('#tarjeta').click();
	});

	$('#clean_historic_ccc').click(function() {
		ccc_historic = [];
		draw_historic('#historial_ccc', ccc_historic);
		$(this).hide();
	});

	$('#clean_historic_iban').click(function() {
		iban_historic = [];
		draw_historic('#historial_iban', iban_historic);
		$(this).hide();
	});

	$('#clean_historic_tarjeta').click(function() {
		tarjeta_historic = [];
		draw_historic('#historial_tarjeta', tarjeta_historic);
		$(this).hide();
	});

    $('#iban_btn').click(function() {
		$('#iban_error').text('');
		var escape = function() {
			$('#iban_error').text('* Formato inválido');
		};
		var string = $('#calcula_iban').val();
		if (string.split('-').join('').split(' ').join('').length == 20) {
			try {
                var iban = IBAN.calcular(string);
				$('#calcula_iban').val(IBAN.formatear(iban));
                $('#calcula_iban_2').val(iban);
			} catch (e) {
				escape();
			}
		} else {
			escape();
		}
	});

	$('#calc_dc_btn').click(function() {
		$('#calc_dc_error').text('');
		var escape = function() {
			$('#calc_dc_error').text('* Formato inválido');
		};
		var ccc = $('#cod_banco').val();
		if (ccc.length == 21) {
			var res = ccc.substr(0, 4) + ccc.substr(5, 4) + calcula_dc(ccc.replace('-', '')) + ccc.substr(11, 10);
			$('#calcula_dc_con').val(IBAN.formatear(res));
			$('#calcula_dc_sin').val(res);
			$('#cod_banco').val(IBAN.formatear(res));
		} else {
			escape();
		}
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

	$('#cod_banco').formatter({
		'pattern': '{{9999}}-{{9999}}--{{9999999999}}'
	});

});

// #################### GENERADOR IBAN ########################

function calcula_dc(numeroCuenta) {
	var valores = new Array(1, 2, 4, 8, 5, 10, 9, 7, 3, 6),
		controlCS = 0,
		controlCC = 0,
		i = 0;

    for (; i <= 7; i++)
    {
		controlCS += parseInt(numeroCuenta.charAt(i)) * valores[i + 2];
    }
    controlCS = 11 - (controlCS % 11);
    if (controlCS == 11) {
		controlCS = 0;
	}
    else if (controlCS == 10) {
		controlCS = 1;
	}

    for (i = 10; i <= 19; i++)
    controlCC += parseInt(numeroCuenta.charAt(i)) * valores[i - 10];
    controlCC = 11 - (controlCC % 11);
    if (controlCC == 11) {
		controlCC = 0;
	}
    else if (controlCC == 10) {
		controlCC = 1;
	}

	return controlCS.toString() + controlCC.toString();
}

function genera_ccc() {

    var entidad = bancos[Math.floor(Math.random() * bancos.length)],
	//var entidad = pad((Math.floor((Math.random() * 10000))).toString(), 4),
		oficina = pad((Math.floor((Math.random() * 10000))).toString(), 4),
		cuenta = pad((Math.floor((Math.random() * 10000000000))).toString(), 10),
		numeroCuenta = entidad + oficina + "--" + cuenta;

	return entidad + oficina + calcula_dc(numeroCuenta) + cuenta;
}

function genera_iban() {
	return IBAN.convertir(genera_ccc()).split(' ').join('');
}

function genera_tarjeta(tipo_tarjeta) {
	var tarjeta = pad((Math.floor((Math.random() * 100000000000000))).toString(), 14),
        emisora = tipo_tarjeta || '4',
        numero_con_0 = emisora + tarjeta + '0';
	return emisora + tarjeta + (calcula_dc_tarjeta(numero_con_0)).toString();
}

function calcula_dc_tarjeta(value) {
	// Numero de tarjeta con el último número que es el DC siendo 0

	// accept only digits, dashes or spaces
	if (/[^0-9-\s]+/.test(value)) return false;

	// The Luhn Algorithm. It's so pretty.
	var nCheck = 0, nDigit = 0, bEven = false;
	var value = value.replace(/\D/g, "");

	for (var n = value.length - 1; n >= 0; n--) {
		var cDigit = value.charAt(n),
			  nDigit = parseInt(cDigit, 10);

		if (bEven) {
			if ((nDigit *= 2) > 9) nDigit -= 9;
		}

		nCheck += nDigit;
		bEven = !bEven;
	}
	return (10 - (nCheck % 10)) % 10;
}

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


    // $(".snackbar").css({opacity:1,"pointer-events":"inherit"}).find("div").addClass("animateIn").html(messages[Math.floor(Math.random()*messages.length)]);
    // setTimeout('$(".copied div").removeClass("animateIn").addClass("animateOut")',700);
    // setTimeout('$(".copied").css({"opacity":0,"pointer-events":"none"});',700);
    // setTimeout('$(".copied div").removeClass("animateOut")',1400);
};
