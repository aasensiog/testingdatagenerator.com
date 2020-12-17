var random_classes = ['border-info'/*, 'border-primary', 'border-secondary', 'border-warning', 'border-danger', 'border-success', 'border-dark'*/];

$(document).ready(function() {

	$("[data-role='menu_home']").click(function() {
	    if ($(this).data('menu-home-url')) {
	        location.href = $(this).data('menu-home-url');
	    } else {
	        run($(this).data('menu-home-id'));
	    }
    });

	$('.card_home').each(function() {
		var $this = $(this);
		$.each(random_classes, function(i, item) {
			$this.removeClass(item);
		});
		$(this).addClass(random_value_from_array(random_classes));
	});

	$('.card_home').hover(
		function() {
			$(this).addClass('bg-info').addClass('text-white').removeClass('text-black-50');
		}, function() {
			$(this).removeClass('bg-info').removeClass('text-white').addClass('text-black-50');
		});
});
