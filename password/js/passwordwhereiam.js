/**
 * Created by aasensio on 19/1/18.
 */

$(document).ready(function() {

    var password_historic = [];

	var draw_historic = function(list_id, array) {
		$(list_id).html('');
		var copy_array = array.slice();
		var array_reversed = copy_array.reverse();
		$.each(array_reversed, function(i, elem) {
			var val = elem,
				number = ("0" + (array_reversed.length - i)).slice(-2),
				val_id = val.replace(/\s+/g, '-').toLowerCase(),
                score = checkPassword(val);
			$(list_id).append(
				'<li class="albert copy_html hand" title="Copiar" data-clipboard-target="#li_'+number+'" data-toggle="tooltip">' + number + ': <span id="li_'+number+'">'+val+'</span> <span class="text-muted">Longitud: '+ val.length +'</span>'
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
		$('#clean_historic_password').show();
		var password = genera_password(6);
		password_historic.push(password);
		draw_historic('#historial_password', password_historic);
	});

	$('#password_8_btn').click(function() {
		$('#clean_historic_password').show();
		var password = genera_password(8);
		password_historic.push(password);
		draw_historic('#historial_password', password_historic);
	});

	$('#password_custom_btn').click(function() {
		$('#clean_historic_password').show();
        var length = $('#custom_length').val();
		var password = genera_password(length);
		password_historic.push(password);
		draw_historic('#historial_password', password_historic);
	});




	for(var i=0; i<10; i++) {
		$('#password_6_btn').click();
	}


	$('#clean_historic_password').click(function() {
		password_historic = [];
		draw_historic('#historial_password', password_historic);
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


function genera_password( len ) {
    var length = (len)?(len):(10);
    var string = "abcdefghijklmnopqrstuvwxyz"; //to upper
    var numeric = '0123456789';
    var punctuation = '!@#$%^&*()_+~`|}{[]\:;?><,./-=';
    var password = "";
    var character = "";
    // var crunch = true;
    while(password.length < length){
        var entity1 = Math.ceil(string.length * Math.random() * Math.random());
        var entity2 = Math.ceil(numeric.length * Math.random() * Math.random());
        var entity3 = Math.ceil(punctuation.length * Math.random() * Math.random());
        var hold = string.charAt( entity1 );
        hold = (entity1 % 2 == 0) ? (hold.toUpperCase()) : (hold);
        character += hold;
        character += numeric.charAt( entity2 );
        character += punctuation.charAt( entity3 );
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
    // Reset combination count
    var nScore = 0;

    // Password length
    // -- Less than 4 characters
    if (strPassword.length < 5) {
        nScore += 5;
    }
    // -- 5 to 7 characters
    else if (strPassword.length > 4 && strPassword.length < 8) {
        nScore += 10;
    }
    // -- 8 or more
    else if (strPassword.length > 7) {
        nScore += 25;
    }

    // Letters
    var nUpperCount = countContain(strPassword, m_strUpperCase);
    var nLowerCount = countContain(strPassword, m_strLowerCase);
    var nLowerUpperCount = nUpperCount + nLowerCount;
    // -- Letters are all lower case
    if (nUpperCount == 0 && nLowerCount != 0) {
        nScore += 10;
    }
    // -- Letters are upper case and lower case
    else if (nUpperCount != 0 && nLowerCount != 0) {
        nScore += 20;
    }

    // Numbers
    var nNumberCount = countContain(strPassword, m_strNumber);
    // -- 1 number
    if (nNumberCount == 1) {
        nScore += 10;
    }
    // -- 3 or more numbers
    if (nNumberCount >= 3) {
        nScore += 20;
    }

    // Characters
    var nCharacterCount = countContain(strPassword, m_strCharacters);
    // -- 1 character
    if (nCharacterCount == 1) {
        nScore += 10;
    }
    // -- More than 1 character
    if (nCharacterCount > 1) {
        nScore += 25;
    }

    // Bonus
    // -- Letters and numbers
    if (nNumberCount != 0 && nLowerUpperCount != 0) {
        nScore += 2;
    }
    // -- Letters, numbers, and characters
    if (nNumberCount != 0 && nLowerUpperCount != 0 && nCharacterCount != 0) {
        nScore += 3;
    }
    // -- Mixed case letters, numbers, and characters
    if (nNumberCount != 0 && nUpperCount != 0 && nLowerCount != 0 && nCharacterCount != 0) {
        nScore += 5;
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
    if (score >= 90) return "progress-bar-success";
    else if (score >= 80) return "progress-bar-success";
    else if (score >= 70) return "progress-bar-info";
    else if (score >= 60) return "progress-bar-info";
    else if (score >= 50) return "progress-bar-warning";
    else if (score >= 25) return "progress-bar-danger";
    else if (score >= 0) return "progress-bar-danger";
}