var caracteres = {
	local: {
		especiales: ['!', '#', '$', '%', '&', "'", '*', '+', '-', '/', '=', '?', '^', '_', '`', '{', '|', '}', '~'],
	},
	dominio: {
		comunes: ['hotmail.com', 'hotmail.co.uk', 'msn.com', 'msn.co.uk', 'yahoo.com', 'yahoo.es', 'talk21.com', 'btinternet.com', 'Lycos.co.uk', 'netscape.com', 'netscape.net',
			'Lycos.it', 'Lycos.es', 'Lycos.de', 'Lycos.at', 'Lycos.nl', 'Caramail.com', 'Mail.com', 'Email.com', 'Journalism.com', 'Iname.com', 'scientist.com', 'earthling.net', 'techie.com',
			'usa.com', 'post.com', 'witty.com', 'whoever.com', 'writeme.com', 'unforgettable.com', 'teacher.com', 'gmail.com', 'libero.it', 'blu.it', 'aol.com', 'aim.com']
	}
},
	// todos_caracteres = "abcdefghijklmnopqrstuvwxyz0123456789" + caracteres.local.especiales.join('');
	todos_caracteres = "abcdefghijklmnopqrstuvwxyz0123456789";

$(document).ready(function() {

	var email_historic = [];

	var draw_historic = function(list_id, array) {
		$(list_id).html('');
		var copy_array = array.slice();
		var array_reversed = copy_array.reverse();
		$.each(array_reversed, function(i, elem) {
			var val = elem,
				number = ("0" + (array_reversed.length - i)).slice(-2),
				val_id = val.replace(/\s+/g, '-').toLowerCase();
			$(list_id).append(
				'<li class="albert copy_html hand" title="Copiar" data-clipboard-target="#li_'+number+'" data-toggle="tooltip">'+number+': <span id="li_'+number+'">'+val+'</span></li>'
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

	$('#email_btn').click(function() {
		$('#clean_historic_email').show();
		var email = genera_email(1, 10, false);
		email_historic.push(email);
		draw_historic('#historial_email', email_historic);
        ga('send', {
            hitType: 'event',
            eventCategory: 'click',
            eventAction: 'GENERATE',
            eventLabel: 'EMAIL SHORT',
			eventValue: 1
        });
	});

	$('#email_lg_btn').click(function() {
		$('#clean_historic_email').show();
		var email = genera_email(32, 64, false);
		email_historic.push(email);
		draw_historic('#historial_email', email_historic);
        ga('send', {
            hitType: 'event',
            eventCategory: 'click',
            eventAction: 'GENERATE',
            eventLabel: 'EMAIL LONG',
			eventValue: 1
        });
	});

	for(var i=0; i<10; i++) {
		$('#email_btn').click();
	}


	$('#clean_historic_email').click(function() {
		email_historic = [];
		draw_historic('#historial_email', email_historic);
		$(this).hide();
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

var genera_email = function(minimo, maximo, caracteres_raros) {
	var test = (rand_code(todos_caracteres, numeroAleatorio(minimo, maximo)) + '@' + caracteres.dominio.comunes[Math.floor(Math.random()*caracteres.dominio.comunes.length)]).toLowerCase();
	if (!valida_test(test)) {
		genera_email();
	}
	return test;
};

function valida_test( email ) {
    expr = /^([a-zA-Z0-9_\.\-])+\@(([a-zA-Z0-9\-])+\.)+([a-zA-Z0-9]{2,4})+$/;
    return !!expr.test(email);
}

function rand_code(chars, lon){
	var code = "";
	for (var x=0; x < lon; x++) {
		rand = Math.floor(Math.random() * chars.length);
		code += chars.substr(rand, 1);
	}
	return code;
}


// #################### COMMON ########################

function numeroAleatorio(min, max) {
  return Math.round(Math.random() * (max - min) + min);
}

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
