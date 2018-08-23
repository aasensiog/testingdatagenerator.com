/**
 * Created by aasensio on 7/4/18.
 */


$(document).ready(function() {

    $('#text').keyup(function() {
        render_qr();
    });

    $('#text').keydown(function() {
        render_qr();
    });

    $('#clean_text_btn').click(function() {
        $('#text').val('');
        render_qr();
    });
    
    $('#sizeqr').change(function() {
        render_qr();
    });

    $('#download_qr').click(function() {
       downloadCanvas('qrcode')
    });

    render_qr();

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

function render_qr() {
    $('#qrcode').html('');
    var size = $('#sizeqr').val();
    $('#size_label').html(size);
    $('#qrcode').qrcode({
        width: size,
        height: size,
		text: $('#text').val()
	});
    ga('send', {
        hitType: 'event',
        eventCategory: 'QR' + '_SIZE_' + size.toString(),
        eventAction: 'GENERATE',
        eventLabel: 'QR'
    });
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

function downloadCanvas(canvasId) {
    var element = $('#' + canvasId)[0].firstElementChild;
    html2canvas(element).then(function(canvas) {
        // Export the canvas to its data URI representation
        var base64image = canvas.toDataURL("image/png");

        // Open the image in a new window
        window.open(base64image , "_blank");
    });
}
