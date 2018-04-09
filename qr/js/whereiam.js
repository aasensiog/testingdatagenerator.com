/**
 * Created by aasensio on 7/4/18.
 */

var qrcode = new QRCode($('#qrcode'), {
        width : 100,
        height : 100
    });

$(document).ready(function() {

    $('#text').keyup(function() {
        update_text_count();
    });

    $('#text').keydown(function() {
        update_text_count();
    });

    $('#clean_text_btn').click(function() {
        $('#text').val('');
        update_text_count();
    });

    update_text_count();

// #################### COMMON ########################

	new Clipboard('.copy', {
		text: function(trigger) {
			return $(trigger.getAttribute('data-clipboard-target')).val();
		}
	});

	$('.copy').click(function() {
		alerta_copiado();
	});

	reload_tooltips();

});

function update_text_count() {
    qrcode.makeCode($('#text').val());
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
