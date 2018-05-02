/**
 * Created by aasensio on 7/4/18.
 */

$(document).ready(function() {

    // ############### QR ############## //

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

    $('#qr_container').click(function() {
        downloadCanvas('qrcode');
    });

    render_qr();


    // ########## BARCODES ############ //
    $("#barcode_input").keyup(function() {
        render_barcode();
    });
    $("#barcode_input").keydown(function() {
        render_barcode();
    });

    $("#barcodeType").change(function(){
        render_barcode();
    });

    $("[data-role=redraw]").change(function() {
        render_barcode();
    });

    $(".text-align").click(function(){
        $(".text-align").removeClass("btn-info");
        $(this).addClass("btn-info");

        render_barcode();
    });

    $(".font-option").click(function(){
        if($(this).hasClass("btn-info")){
            $(this).removeClass("btn-info");
        }
        else{
            $(this).addClass("btn-info");
        }

        render_barcode();
    });

    $(".display-text").click(function(){
        $(".display-text").removeClass("btn-info");
        $(this).addClass("btn-info");

        if($(this).val() == "true"){
            $("#font-options").show();
        }
        else{
            $("#font-options").hide();
        }

        render_barcode();
    });

    $("#font").change(function(){
        $(this).css({"font-family": $(this).val()});
        render_barcode();
    });

    $('#barcode_output').click(function() {
        downloadCanvas('barcode_container');
    });

    $('#download_barcode').click(function() {
        downloadCanvas('barcode_container');
    });



    // $('.color').colorPicker({renderCallback: render_barcode});
    render_barcode();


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

var render_barcode = function() {
    //Convert to boolean
    $("#barcode_output").JsBarcode(
        $("#barcode_input").val(),
        {
            "format": $("#barcodeType").val(),
            "background": $("#background-color").val(),
            "lineColor": $("#line-color").val(),
            "fontSize": parseInt($("#bar-fontSize").val()),
            "height": parseInt($("#bar-height").val()),
            "width": $("#bar-width").val(),
            "margin": parseInt($("#bar-margin").val()),
            "textMargin": parseInt($("#bar-text-margin").val()),
            "displayValue": $(".display-text.btn-info").val() == "true",
            "font": $("#font").val(),
            "fontOptions": $(".font-option.btn-info").map(function(){return this.value;}).get().join(" "),
            "textAlign": $(".text-align.btn-info").val(),
            "valid":
                function(valid){
                    if(valid){
                        $("#barcode_output").show();
                        $("#invalid").hide();
                    }
                    else{
                        $("#barcode_output").hide();
                        $("#invalid").show();
                    }
                }
        });

    $("#bar-width-display").text($("#bar-width").val());
    $("#bar-height-display").text($("#bar-height").val());
    $("#bar-fontSize-display").text($("#bar-fontSize").val());
    $("#bar-margin-display").text($("#bar-margin").val());
    $("#bar-text-margin-display").text($("#bar-text-margin").val());
};