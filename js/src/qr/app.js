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
        downloadCanvas('#qrcode')
    });

    $('#qr_container').click(function() {
        downloadCanvas('#qrcode');
    });

    render_qr();


    // ########## BARCODES ############ //
    $("#barcode_input").keyup(function() {
        render_barcode();
    });
    $("#barcode_input").keydown(function() {
        render_barcode();
    });
    $("#barcode_textarea").change(function() {
        render_barcode();
    });
    $("#barcode_textarea").keydown(function() {
        render_barcode();
    });
    $("#barcode_textarea").keyup(function() {
        render_barcode();
    });
    // $("#barcode_textarea").keydown(function() {
    //     render_barcode_multiple();
    // });

    $("#barcodeType").change(function(){
        render_barcode();
    });

    $("[data-role=redraw]").change(function() {
        render_barcode();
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

    $('#barcode_container').click(function() {
        downloadCanvas('#barcode_container');
    });

    $('#download_barcode').click(function() {
        downloadCanvas('#barcode_container');
    });

    $('[name=gridRadios]').change(function() {
        var modo = $('[name=gridRadios]:checked').val();
        if (modo === 'simple') {
            $('#barcode_textarea').attr('hidden', 'hidden');
            $('#barcode_input').removeAttr('hidden');
        } else {
            $('#barcode_input').attr('hidden', 'hidden');
            $('#barcode_textarea').removeAttr('hidden');
        }
        render_barcode();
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
        eventCategory: 'click',
        eventAction: 'GENERATE',
        eventLabel: 'QR' + '_SIZE_' + size.toString(),
        eventValue: 1
    });
}


function download(canvas, filename) {
  /// create an "off-screen" anchor tag
  var lnk = document.createElement('a'), e;

  /// the key here is to set the download attribute of the a tag
  lnk.download = filename;

  /// convert canvas content to data-uri for link. When download
  /// attribute is set the content pointed to by link will be
  /// pushed as "download" in HTML5 capable browsers
  lnk.href = canvas.toDataURL("image/png;base64");

  /// create a "fake" click-event to trigger the download
  if (document.createEvent) {
    e = document.createEvent("MouseEvents");
    e.initMouseEvent("click", true, true, window,
                     0, 0, 0, 0, 0, false, false, false,
                     false, 0, null);

    lnk.dispatchEvent(e);
  } else if (lnk.fireEvent) {
    lnk.fireEvent("onclick");
  }
}

function downloadCanvas(canvas_selector) {
    var element = $(canvas_selector)[0].firstElementChild;
    download(element, 'myimage.png');
}




var render_barcode = function() {
    var modo = $('[name=gridRadios]:checked').val();
    if (modo === 'simple') {
        render_barcode_simple();
    } else {
        render_barcode_multiple();
    }
    $("#bar-width-display").text($("#bar-width").val());
    $("#bar-height-display").text($("#bar-height").val());
    $("#bar-fontSize-display").text($("#bar-fontSize").val());
    $("#bar-margin-display").text($("#bar-margin").val());
    $("#bar-text-margin-display").text($("#bar-text-margin").val());
};

var render_barcode_multiple = function () {
    $("#barcode_container").html('');
    var splitted = $('#barcode_textarea').val().split("\n");
    var canvas = $('<canvas></canvas>')
    var row = $('<div class="row"></div>').appendTo("#barcode_container");
    $.each(splitted, function(i, item) {
        var lg_size;
        if (item.length < 30) {
            lg_size = 'col-lg-4';
        } else if (item.length < 50) {
            lg_size = 'col-lg-6';
        } else {
            lg_size = 'col-lg-12';
        }
        var col = $('<div class="'+ lg_size +' col-sm-12"></div>').appendTo(row);
        var canvas = $('<canvas></canvas>');
        canvas.JsBarcode(
            item,
        {
            "format": $("#barcodeType").val(),
            "background": $("#background-color").val(),
            "lineColor": $("#line-color").val(),
            "fontSize": parseInt($("#bar-fontSize").val()),
            "height": parseInt($("#bar-height").val()),
            "width": parseInt($("#bar-width").val()),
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
        canvas.appendTo(col);
    });
    ga('send', {
        hitType: 'event',
        eventCategory: 'click',
        eventAction: 'GENERATE',
        eventLabel: 'BARCODE_MULTIPLE',
        eventValue: 1
    });
};

var render_barcode_simple = function() {
    $("#barcode_container").html('');
    //Convert to boolean
    var canvas = $('<canvas></canvas>');
    canvas.JsBarcode(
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

    canvas.appendTo("#barcode_container");

    ga('send', {
        hitType: 'event',
        eventCategory: 'click',
        eventAction: 'GENERATE',
        eventLabel: 'BARCODE_SIMPLE',
        eventValue: 1
    });
};