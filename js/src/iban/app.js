$(document).ready(function () {

    var ccc_historic = [],
        iban_historic = [],
        iban_personalizado_historic = [],
        tarjeta_historic = [];

    var draw_historic = function (list_id, array) {
        $(list_id).html('');
        var copy_array = array.slice();
        var array_reversed = copy_array.reverse();
        $.each(array_reversed, function (i, elem) {
            var val = elem,
                number = ("0" + (array_reversed.length - i)).slice(-2),
                val_id = val.replace(/\s+/g, '-').toLowerCase();
            $(list_id).append(
                '<li class="albert_mini copy_html hand col-md-10" title="Copiar" data-clipboard-target="#li_' + val_id + '" data-toggle="tooltip">' + number + ': <span id="li_' + val_id + '">' + val + '</span></li>'
            );
            reload_tooltips();

            $('.copy_html').click(function () {
                alerta_copiado();
            });

            $('.copy').click(function () {
                alerta_copiado();
            });
        });
    };

    $('#ccc').click(function () {
        $('#clean_historic_ccc').show();
        var primer_ccc = genera_ccc();
        $('#result_ccc').html(IBAN.formatear(primer_ccc));
        $('#result_ccc_2').html(primer_ccc.split('-').join(''));

        ccc_historic.push(IBAN.formatear(primer_ccc));
        draw_historic('#historial_ccc', ccc_historic);
        ga('send', {
            hitType: 'event',
            eventCategory: 'click',
            eventAction: 'GENERATE',
            eventLabel: 'CCC',
			eventValue: 1
        });
    });

    $('#iban').click(function () {
        $('#clean_historic_iban').show();
        var primer_iban = genera_iban();
        $('#result_iban').html(IBAN.formatear(primer_iban));
        $('#result_iban_2').html(primer_iban);

        iban_historic.push(IBAN.formatear(primer_iban));
        draw_historic('#historial_iban', iban_historic);
        ga('send', {
            hitType: 'event',
            eventCategory: 'click',
            eventAction: 'GENERATE',
            eventLabel: 'IBAN',
			eventValue: 1
        });
    });

    $('#tarjeta').click(function () {
        $('#clean_historic_tarjeta').show();
        var tipo_tarjeta = $('#tipo_tarjeta').val();
        var tarjeta = genera_tarjeta(tipo_tarjeta);
        $('#result_tarjeta').html(IBAN.formatear(tarjeta));
        $('#result_tarjeta_2').html(tarjeta);
        $('#result_tarjeta_fecha').html(genera_tarjeta_fecha());
        $('#result_tarjeta_cvc').html(genera_tarjeta_cvc());
        tarjeta_historic.push(IBAN.formatear(tarjeta));
        draw_historic('#historial_tarjeta', tarjeta_historic);
        ga('send', {
            hitType: 'event',
            eventCategory: 'click',
            eventAction: 'GENERATE',
            eventLabel: 'TARJETA',
			eventValue: 1
        });
    });

    $('#iban_personalizado').click(function () {
        $('#iban_personalizado_error').text('');
        var escape = function () {
            $('#iban_personalizado_error').text('* Formato inválido');
            $('#result_iban_personalizado_container').hide();
        };

        var entidad = $('#codigo_entidad').val();
        if (!entidad || entidad.toString().length != 4) {
            return escape();
        }

        $('#clean_historic_iban_personalizado').show();
        var primer_iban_personalizado = genera_iban_personalizado(entidad);
        $('#result_iban_personalizado').html(IBAN.formatear(primer_iban_personalizado));
        $('#result_iban_personalizado_2').html(primer_iban_personalizado);
        
        iban_personalizado_historic.push(IBAN.formatear(primer_iban_personalizado));
        draw_historic('#historial_iban_personalizado', iban_personalizado_historic);
        $('#result_iban_personalizado_container').show();
        ga('send', {
            hitType: 'event',
            eventCategory: 'click',
            eventAction: 'GENERATE',
            eventLabel: 'CUSTOM IBAN',
			eventValue: 1
        });
    });

    $('#mas_bancos').click(function() {
        var list_id = '#codigos_bancarios_espanya';
        $(list_id).html('');
        $(list_id).append(
            '<tr><th>Entidad</th><th>CCC</th><th>CCC separador</th><th>IBAN</th><th>IBAN separador</th><th>SWIFT/BIC <i class="fas fa-certificate text-warning"></i></th></tr>'
        );
        $.each(principales_espanya.sort(), function (i, elem) {
            var val = elem.codigo,
                ccc = genera_ccc_personalizado(elem.codigo),
                ccc_sep = IBAN.formatear(ccc, '-'),
                iban = IBAN.convertir(ccc).split(' ').join(''),
                iban_sep = IBAN.convertir(ccc),
                bic = calcula_bic_from_entity_code(iban.substring(4,8));
            $(list_id).append(
                '<tr>' +
                '<td>' + elem.nombre + '</td>' +
                '<td>' +
                '<span class="albert_mini copy_html hand" title="Copiar" data-clipboard-target="#li_' + val + '" data-toggle="tooltip">' +
                '<span id="li_' + val + '">' + ccc + '</span>' +
                '</span>' +
                '</td>' +
                '<td>' +
                '<span class="albert_mini copy_html hand" title="Copiar" data-clipboard-target="#li_' + val + '_con" data-toggle="tooltip">' +
                '<span id="li_' + val + '_con">' + ccc_sep + '</span>' +
                '</span>' +
                '</td>' +
                '<td>' +
                '<span class="albert_mini copy_html hand" title="Copiar" data-clipboard-target="#li_' + val + '_iban" data-toggle="tooltip">' +
                '<span id="li_' + val + '_iban">' + iban + '</span>' +
                '</span>' +
                '</td>' +
                '<td>' +
                '<span class="albert_mini copy_html hand" title="Copiar" data-clipboard-target="#li_' + val + '_iban_con" data-toggle="tooltip">' +
                '<span id="li_' + val + '_iban_con">' + iban_sep + '</span>' +
                '</span>' +
                '</td>' +
                '<td>' +
                '<span class="albert_mini copy_html hand" title="Copiar" data-clipboard-target="#li_' + val + '_bic" data-toggle="tooltip">' +
                '<span id="li_' + val + '_bic">' + bic + '</span>' +
                '</span>' +
                '</td>' +
                '</tr>'
            );
            reload_tooltips();
            $('.copy_html').click(function() {
                alerta_copiado();
            });

            $('.copy').click(function() {
                alerta_copiado();
            });
        });
    });


    $('#ccc').click();
    $('#iban').click();
    $('#tarjeta').click();
    $('#mix_ccc').click();
    $('#mas_bancos').click();
    $('#result_iban_personalizado_container').hide();

    $('#tipo_tarjeta').change(function () {
        $('#tarjeta').click();
    });

    $('#clean_historic_ccc').click(function () {
        ccc_historic = [];
        draw_historic('#historial_ccc', ccc_historic);
        $(this).hide();
    });

    $('#clean_historic_iban').click(function () {
        iban_historic = [];
        draw_historic('#historial_iban', iban_historic);
        $(this).hide();
    });

    $('#clean_historic_iban_personalizado').click(function () {
        iban_personalizado_historic = [];
        draw_historic('#historial_iban_personalizado', iban_personalizado_historic);
        $(this).hide();
    });

    $('#clean_historic_tarjeta').click(function () {
        tarjeta_historic = [];
        draw_historic('#historial_tarjeta', tarjeta_historic);
        $(this).hide();
    });

    $('#iban_btn').click(function () {
        $('#iban_error').text('');
        var escape = function () {
            $('#iban_error').text('* Formato inválido');
        };
        var string = $('#calcula_iban').val();
        if (string.split('-').join('').split(' ').join('').length == 20) {
            try {
                var iban = IBAN.calcular(string);
                $('#calcula_iban').val(IBAN.formatear(iban));
                $('#calcula_iban_2').val(iban);
                ga('send', {
                    hitType: 'event',
                    eventCategory: 'click',
                    eventAction: 'CALCULATE',
                    eventLabel: 'IBAN',
                    eventValue: 1
                });
            } catch (e) {
                escape();
            }
        } else {
            escape();
        }
    });

    $('#calc_dc_btn').click(function () {
        $('#calc_dc_error').text('');
        var escape = function () {
            $('#calc_dc_error').text('* Formato inválido');
        };
        var ccc = $('#cod_banco').val();
        if (ccc.length == 21) {
            var res = ccc.substr(0, 4) + ccc.substr(5, 4) + calcula_dc(ccc.replace('-', '')) + ccc.substr(11, 10);
            $('#calcula_dc_con').val(IBAN.formatear(res));
            $('#calcula_dc_sin').val(res);
            $('#cod_banco').val(IBAN.formatear(res));
            ga('send', {
                hitType: 'event',
                eventCategory: 'click',
                eventAction: 'CALCULATE',
                eventLabel: 'CCC',
                eventValue: 1
            });
        } else {
            escape();
        }
    });

// #################### COMMON ########################

    new Clipboard('.copy', {
        text: function (trigger) {
            return $(trigger.getAttribute('data-clipboard-target')).val();
        }
    });

    new Clipboard('.copy_html', {
        text: function (trigger) {
            return $(trigger.getAttribute('data-clipboard-target')).html();
        }
    });

    $('.copy_html').click(function () {
        alerta_copiado();
    });

    $('.copy').click(function () {
        alerta_copiado();
    });

    $('[data-toggle="tooltip"]').tooltip();

    $('#cod_banco').formatter({
        'pattern': '{{9999}}-{{9999}}--{{9999999999}}'
    });

});