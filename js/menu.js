/**
 * Created by aasensio on 19/4/18.
 */
$(document).ready(function() {

    $('#spinner').hide();

    var hash = ($(location).attr('hash') || '#dni').substr(1);
    reload_page(hash);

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

    $(location).attr('hash', '#' + item);
    $('#container-' + item).removeAttr('hidden');
    $('#menu-' + item).addClass('bg-info');
};
