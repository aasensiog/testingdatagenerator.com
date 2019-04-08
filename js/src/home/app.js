var random_classes = ['bg-primary', 'bg-secondary', 'bg-info', 'bg-warning', 'bg-danger', 'bg-success', 'bg-dark'];

$(document).ready(function() {

	$("[data-role='menu_home']").click(function() {
		$('[data-menu-id="'+$(this).data('menu-home-id')+'"]').click();
    });

	$('.card_home').each(function() {
		var $this = $(this);
		$.each(random_classes, function(i, item) {
			$this.removeClass(item);
		});
		$(this).addClass(random_value_from_array(random_classes));
	});
});
