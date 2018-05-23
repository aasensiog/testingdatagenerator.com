/**
 * Created by aasensio on 19/1/18.
 */

var password_scores = [];

$(document).ready(function() {

    var password_historic = [];

	var draw_historic = function(list_id, array) {
		$(list_id).html('');
		var copy_array = array.slice();
		var array_reversed = copy_array.reverse();
		$.each(array_reversed, function(i, elem) {
			var val = elem,
				number = ("0" + (array_reversed.length - i)).slice(-2),
                score = checkPassword(val);
			$(list_id).append(
				'<li class="albert copy hand" title="Copiar" data-clipboard-target="#li_'+number+'" data-toggle="tooltip" value="'+val+'"><small><i>' + number + ':</i></small> <span class="lead" id="li_'+number+'">'+val+'</span> <small class="text-muted pull-right "><i>Longitud: '+ val.length +'</i></small>'
                +
                '<div class="progress" title="'+ title_from_score(score) +'" data-toggle="tooltip"><div class="progress-bar progress-bar-striped '+ color_from_score(score) +'" role="progressbar" aria-valuenow="'+score+'" aria-valuemin="0" aria-valuemax="100" style="width: ' + score + '%">'+score+' puntos</div></div>'
                +
                '</li>'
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

	$('#password_6_btn').click(function() {
        var lower = !!$('#lowercase').is(':checked'),
            upper = !!$('#uppercase').is(':checked'),
            numbers = !!$('#numbers').is(':checked'),
            special = !!$('#special').is(':checked');
		$('#clean_historic_password').show();
		var password = genera_password(6, lower, upper, numbers, special);
        if (password) {
            $('#generation_error').hide();
            password_historic.push(password);
            draw_historic('#historial_password', password_historic);
        } else {
            $('#generation_error').show();
        }

        ga('send', {
            hitType: 'event',
            eventCategory: 'PASSWORD 6',
            eventAction: 'GENERATE',
            eventLabel: 'PASSWORD'
        });
	});
	$('#password_8_btn').click(function() {
        var lower = !!$('#lowercase').is(':checked'),
            upper = !!$('#uppercase').is(':checked'),
            numbers = !!$('#numbers').is(':checked'),
            special = !!$('#special').is(':checked');
		$('#clean_historic_password').show();
		var password = genera_password(8, lower, upper, numbers, special);
        if (password) {
            $('#generation_error').hide();
            password_historic.push(password);
            draw_historic('#historial_password', password_historic);
        } else {
            $('#generation_error').show();
        }

        ga('send', {
            hitType: 'event',
            eventCategory: 'PASSWORD 8',
            eventAction: 'GENERATE',
            eventLabel: 'PASSWORD'
        });
	});
	$('#password_custom_btn').click(function() {
        var lower = !!$('#lowercase').is(':checked'),
            upper = !!$('#uppercase').is(':checked'),
            numbers = !!$('#numbers').is(':checked'),
            special = !!$('#special').is(':checked');
		$('#clean_historic_password').show();
        var length = $('#custom_length').val();
		var password = genera_password(length, lower, upper, numbers, special);
        if (password) {
            $('#generation_error').hide();
            password_historic.push(password);
            draw_historic('#historial_password', password_historic);
        } else {
            $('#generation_error').show();
        }

        ga('send', {
            hitType: 'event',
            eventCategory: 'PASSWORD CUSTOM',
            eventAction: 'GENERATE',
            eventLabel: 'PASSWORD'
        });
	});


    // INIT
    $('#password_6_btn').click();
    $('#password_8_btn').click();
    $('#password_custom_btn').click();

	$('#clean_historic_password').click(function() {
		password_historic = [];
		draw_historic('#historial_password', password_historic);
		$(this).hide();
	});

    $('#password_input').keyup(function() {
        var password = $(this).val(),
            $password_result = $('#password_result'),
            $score_details = $('#score_details');
        if (!password) {
            $password_result.html('<p>Sin resultados</p>');
            $score_details.html('');
        } else {


            ga('send', {
                hitType: 'event',
                eventCategory: 'PASSWORD CALCULATE',
                eventAction: 'CALCULATE',
                eventLabel: 'PASSWORD'
            });
            var score = checkPassword(password);
            $password_result.html(
                '<div class="progress" title="'+ title_from_score(score) +'" data-toggle="tooltip"><div class="progress-bar progress-bar-striped '+ color_from_score(score) +'" role="progressbar" aria-valuenow="'+score+'" aria-valuemin="0" aria-valuemax="100" style="width: ' + score + '%">'+score+' puntos</div></div>'
            );
            var scores = '';
            $score_details.html('');
            $.each(password_scores, function(i, val) {
                scores += '<li class="list-group-item">'+val+'</li>';
            });
            $score_details.html(scores);
        }
        $('[data-toggle="tooltip"]').tooltip();
    });

    $('#lowercase_span').click(function() {
        $('#lowercase').prop('checked', !$('#lowercase').is(':checked'));
    });

    $('#uppercase_span').click(function() {
        $('#uppercase').prop('checked', !$('#uppercase').is(':checked'));
    });

    $('#numbers_span').click(function() {
        $('#numbers').prop('checked', !$('#numbers').is(':checked'));
    });

    $('#special_span').click(function() {
        $('#special').prop('checked', !$('#special').is(':checked'));
    });

    $('#generation_error').hide();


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


function genera_password( len ,lowercase, uppercase, numbers, special) {
    var length = (len)?(len):(10);
    var lower = "abcdefghijklmnopqrstuvwxyz";
    var upper = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    var numeric = '0123456789';
    var punctuation = '!@#$%^&*()_+~`|}{[]\:;?><,./-=';
    var password = "";
    var character = "";

    if (len == 0 || len > 1000 || (!lowercase && !uppercase && !numbers && !special)) {
        return null;
    }
    // var crunch = true;
    while(password.length < length){
        var entityLower = Math.ceil(lower.length * Math.random() * Math.random());
        var entityUpper = Math.ceil(upper.length * Math.random() * Math.random());
        var entityNumber = Math.ceil(numeric.length * Math.random() * Math.random());
        var entitySpecial = Math.ceil(punctuation.length * Math.random() * Math.random());
        // var hold = string.charAt( entity1 );
        // hold = (entity1 % 2 == 0) ? (hold.toUpperCase()) : (hold);
        if (lowercase) {
            character += lower.charAt(entityLower);
        }
        if (uppercase) {
            character += upper.charAt(entityUpper);
        }
        if (numbers) {
            character += numeric.charAt(entityNumber);
        }
        if (special) {
            character += punctuation.charAt(entitySpecial);
        }
        password = character;
    }
    if (password.length > len) {
        password = password.slice(0, len);
    }
    return password;
}

var m_strUpperCase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
var m_strLowerCase = "abcdefghijklmnopqrstuvwxyz";
var m_strNumber = "0123456789";
var m_strCharacters = "!@#$%^&*()_+~`|}{[]\:;?><,./-=";

// Checks a string for a list of characters
function countContain(strPassword, strCheck)
{
    // Declare variables
    var nCount = 0;

    for (i = 0; i < strPassword.length; i++) {
        if (strCheck.indexOf(strPassword.charAt(i)) > -1) {
                nCount++;
        }
    }

    return nCount;
}

function checkPassword(strPassword)
{
    password_scores = [];
    // Reset combination count
    var nScore = 0;

    // Password length
    // -- Less than 4 characters
    if (strPassword.length < 5) {
        nScore += 5;
        password_scores.push('+5: Longitud menor a 5 caracteres');
    }
    // -- 5 to 7 characters
    else if (strPassword.length > 4 && strPassword.length < 8) {
        nScore += 10;
        password_scores.push('+10: Longitud entre 5 y 7 caracteres');
    }
    // -- 8 or more
    else if (strPassword.length > 7) {
        nScore += 25;
        password_scores.push('+25: Longitud mayor a 7 caracteres');
    }

    // Letters
    var nUpperCount = countContain(strPassword, m_strUpperCase);
    var nLowerCount = countContain(strPassword, m_strLowerCase);
    var nLowerUpperCount = nUpperCount + nLowerCount;
    // -- Letters are all lower case
    if (nUpperCount == 0 && nLowerCount != 0) {
        nScore += 10;
        password_scores.push('+10: Solo minúsculas');
    }
    // -- Letters are upper case and lower case
    else if (nUpperCount != 0 && nLowerCount != 0) {
        nScore += 20;
        password_scores.push('+20: Combinación de mayúsculas y minúsculas');
    }

    // Numbers
    var nNumberCount = countContain(strPassword, m_strNumber);
    // -- 1 number
    if (nNumberCount == 1) {
        nScore += 10;
        password_scores.push('+10: Contiene 1 número');
    }
    // -- 3 or more numbers
    if (nNumberCount >= 3) {
        nScore += 20;
        password_scores.push('+20: Contiene más de 2 números');
    }

    // Characters
    var nCharacterCount = countContain(strPassword, m_strCharacters);
    // -- 1 character
    if (nCharacterCount == 1) {
        nScore += 10;
        password_scores.push('+10: Contiene 1 caracter especial');
    }
    // -- More than 1 character
    if (nCharacterCount > 1) {
        nScore += 25;
        password_scores.push('+25: Contiene más de 1 caracter especial');
    }

    // Bonus
    // -- Letters and numbers
    if (nNumberCount != 0 && nLowerUpperCount != 0) {
        nScore += 2;
        password_scores.push('+2: Combina letras y números');
    }
    // -- Letters, numbers, and characters
    if (nNumberCount != 0 && nLowerUpperCount != 0 && nCharacterCount != 0) {
        nScore += 3;
        password_scores.push('+3: Combina letras, números y caracteres especiales');
    }
    // -- Mixed case letters, numbers, and characters
    if (nNumberCount != 0 && nUpperCount != 0 && nLowerCount != 0 && nCharacterCount != 0) {
        nScore += 5;
        password_scores.push('+5: Combina letras mayúsculas y minúsculas, números y caracteres especiales');
    }


    return nScore;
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

function title_from_score(score) {
    if (score >= 90) return "Muy segura";
    else if (score >= 80) return "Segura";
    else if (score >= 70) return "Muy fuerte";
    else if (score >= 60) return "Fuerte";
    else if (score >= 50) return "Media";
    else if (score >= 25) return "Débil";
    else if (score >= 0) return "Muy débil";
}



function color_from_score(score) {
    if (score >= 90) return "bg-success";
    else if (score >= 80) return "bg-success";
    else if (score >= 70) return "bg-primary";
    else if (score >= 60) return "bg-primary";
    else if (score >= 50) return "bg-warning";
    else if (score >= 25) return "bg-danger";
    else if (score >= 0) return "bg-danger";
}