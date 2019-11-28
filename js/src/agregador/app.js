$(document).ready(function() {
    $(".form-control").each(function() {
       $('#' + $(this).data('dest')).attr('src', $(this).val());
    });

    $(".form-control").change(function() {
       $('#' + $(this).data('dest')).attr('src', $(this).val());
    });
});