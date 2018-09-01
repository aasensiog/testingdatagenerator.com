var startTime = startTime || 0;
var start = start || 0;
var end = end || 0;
var diff = diff || 0;
var timerID = timerID || 0;
var time = time || null;
var start_string = start_string || '0:00:00:000';
var current_string = current_string || start_string;
var texto_inicio = "Iniciar";var texto_pausa = "Pausar"; var texto_continuar = "Continuar";

$(document).ready(function(){

    $('#chronotime').html(current_string);
	
	$(document).keydown(function(event) {
		switch(event.which) {
			// case 13: //Enter
			case 37: //Left arrow
			// case 32: //Space bar
				$('#startstop').click();
				event.preventDefault();
				break;
			case 39: //Right arrow
			// case 46: //Supr
			case 8:  //Backspace or Del
				$('#reset').click();
				event.preventDefault();
				break;
			default:
				return event;
		}
	});
});

function chrono() {
	end = new Date();
	diff = end - start;
	diff = new Date(diff);
	var msec = diff.getMilliseconds();
	var sec = diff.getSeconds();
	var min = diff.getMinutes();
	var hr = diff.getHours() - 1;
	if (min < 10) {
		min = "0" + min;
	}
	if (sec < 10) {
		sec = "0" + sec;
	}
	if (msec < 10) {
		msec = "00" + msec;
	} else if (msec < 100) {
		msec = "0" + msec;
	}
	current_string = hr + ":" + min + ":" + sec + ":" + msec;
	document.getElementById("chronotime").innerHTML = current_string;
	timerID = setTimeout("chrono()", 10);
}


function chronoStart() {
	document.chronoForm.startstop.innerHTML = "<i class='fa fa-caret-square-left'></i> " + texto_pausa;
	document.chronoForm.startstop.onclick = chronoStop;
	document.chronoForm.reset.onclick = chronoReset;
	start = new Date();
	$('#stopwatch').addClass('fa-spin');
	chrono();

}
function chronoContinue() {
	document.chronoForm.startstop.innerHTML = "<i class='fa fa-caret-square-left'></i> " +  texto_pausa;
	document.chronoForm.startstop.onclick = chronoStop;
	document.chronoForm.reset.onclick = chronoReset;
	start = new Date() - diff;
	start = new Date(start);
	$('#stopwatch').addClass('fa-spin');
	chrono();
}
function chronoReset() {
	document.getElementById("chronotime").innerHTML = start_string;
	current_string = null;
	start = new Date();
}
function chronoStopReset() {
	document.getElementById("chronotime").innerHTML = start_string;
	current_string = null;
	document.chronoForm.startstop.innerHTML = "<i class='fa fa-caret-square-left'></i> " + texto_inicio;
	document.chronoForm.startstop.onclick = chronoStart;
}
function chronoStop() {
	document.chronoForm.startstop.innerHTML = "<i class='fa fa-caret-square-left'></i> " + texto_continuar;
	document.chronoForm.startstop.onclick = chronoContinue;
	document.chronoForm.reset.onclick = chronoStopReset;
	$('#stopwatch').removeClass('fa-spin');
	clearTimeout(timerID);
}