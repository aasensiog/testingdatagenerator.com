/**
 * Created by aasensio on 19/4/18.
 */
$(document).ready(function() {

    $('#spinner').hide();
    reload_page('dni');

    $('[data-role=menu]').click(function() {
        var item = $(this).data('menu-id');
        reload_page(item)
    })
});

var reload_page = function(item) {
    $('#container-dni').attr('hidden', 'hidden');
    $('#container-iban').attr('hidden', 'hidden');
    $('#container-qr').attr('hidden', 'hidden');

    $('#menu-dni').removeClass('bg-info');
    $('#menu-iban').removeClass('bg-info');
    $('#menu-qr').removeClass('bg-info');

    $('#container-' + item).removeAttr('hidden');
    $('#menu-' + item).addClass('bg-info');
};
