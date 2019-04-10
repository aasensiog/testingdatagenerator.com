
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

function update_text_count() {
    $('#result_count').val($('#text').val().length);
}