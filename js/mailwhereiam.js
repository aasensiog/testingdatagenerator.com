$(document).ready(function () {

    var $name = $('input#name'),
        $email = $('input#email'),
        $comment = $('textarea#comment'),

        clearForm = function () {
            $name.val('');
            $email.val('');
            $comment.val('');
        };

    $('.error').hide();

    $('#send_mail').click(function () {
        //$('#contact').checkValidity();
        if (!$name.val() || !$email.val() || !$comment.val()) {
            $('div#msg_ko').html('Error de validación de datos');
            $('div#msg_ko').fadeIn();
        } else {
            $.post("lib/bin/send_mail.php", $("#contact").serialize(), function (res) {
                if (res) {
                    $('div#msg_ok').fadeIn();
                    clearForm();
                } else {
                    $('div#msg_ko').html("Error al enviar el formulario");
                    $('div#msg_ko').fadeIn();
                }
            });
        }
    });

    // $('div#msg_ok').hide();
    // $('#msg_ok_x').click(function () {
    //     $('div#msg_ok').hide();
    // });
    // $('div#msg_ko').hide();
    // $('#msg_ko_x').click(function () {
    //     $('div#msg_ko').html('');
    //     $('div#msg_ko').hide();
    // });

});

