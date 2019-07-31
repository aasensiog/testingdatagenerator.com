/**
 * Created by aasensio on 15/07/2019.
 */

var movements = [
    '1 2 1 2',
    '1 2 3 2',
    '1 2 1 4',
    '1 2 1B 2B',
    '1 2B 3 6',
    '4B 6 2 3',
    '1 1 2',
    '1 2 3 6',
    '1 2 1 4 5',
    '1 2 1 6 5 6'
];

var warning = 'rgb(100, 100, 0, 0.5)',
    danger = 'rgb(100, 0, 0, 0.5)',
    primary = 'rgb(0, 0, 100, 0.5)',
    secondary = 'rgb(100, 100, 100, 0.5)';

var grid = {
    '1': {
        pos: '11',
        badge: primary
    },
    '2': {
        pos: '12',
        badge: primary
    },
    '3': {
        pos: '10',
        badge: danger
    },
    '4': {
        pos: '13',
        badge: danger
    },
    '5': {
        pos: '21',
        badge: warning
    },
    '6': {
        pos: '22',
        badge: warning
    },
    '7': {
        pos: '01',
        badge: 'badge-secondary'
    },
    '8': {
        pos: '02',
        badge: 'badge-secondary'
    },
    '1B': {
        pos: '41',
        badge: primary
    },
    '2B': {
        pos: '42',
        badge: primary
    },
    '3B': {
        pos: '40',
        badge: danger
    },
    '4B': {
        pos: '43',
        badge: danger
    },
    '5B': {
        pos: '51',
        badge: warning
    },
    '6B': {
        pos: '52',
        badge: warning
    }
};

var timeleft = 0,
    rest_timeleft = 0,
    reststart_timeleft = 0;

$(document).ready(function() {
    var clean_matrix = function() {
        var canvas = document.getElementById('canvas'),
            ctx = canvas.getContext('2d'),
            background = new Image();
        // clean
        canvas.width = canvas.width;
        background.src = "/img/boxer.png";
        ctx.drawImage(background,0,0,400,800);
    };
    
    var start_rounds = function(rounds, current_round, minutes_round, seconds_rest_between_rounds) {
        $('#text_round_right').html('Rounds left: ' + (rounds - current_round).toString());
        $('#text_round_left').html('Round: ' + current_round.toString());
        if (current_round > rounds) {
            $('#work').hide();
            $('#pre').show();
        } else {
            var promise_round = start_round(minutes_round);
            promise_round.done(function() {

                $('#text_movement').html('Rest...');
                $('#progressBar').attr('max', seconds_rest_between_rounds);

                rest_timeleft = seconds_rest_between_rounds;
                var restTimer= setInterval(function () {
                    $('#progressBar').attr('value', seconds_rest_between_rounds - rest_timeleft);
                    var date = new Date(null);
                    date.setSeconds(rest_timeleft);
                    var timeString = date.toISOString().substr(11, 8);
                    $('#text_countdown').html(timeString);
                    rest_timeleft -= 1;
                    if (rest_timeleft <= 0) {
                        clearInterval(restTimer);
                    }
                }, 1000);

                setTimeout(function() {
                    start_rounds(rounds, current_round + 1, minutes_round, seconds_rest_between_rounds);
                }, seconds_rest_between_rounds * 1000);
            })
        }
    };

    var  start_round = function(minutes_round) {
        var deferred = $.Deferred();
        var timeTotal = minutes_round * 60;

        $('#progressBar').attr('max', timeTotal);
        $('#text_movement').html('Fight!');
        timeleft = timeTotal;
        var roundTimer = setInterval(function () {
            $('#progressBar').attr('value', timeTotal - timeleft);
            var date = new Date(null);
            date.setSeconds(timeleft);
            var timeString = date.toISOString().substr(11, 8);
            $('#text_countdown').html(timeString);
            timeleft -= 1;
            if (timeleft <= 0) {
                clearInterval(roundTimer);
            }
        }, 1000);

        movement_loop(random_value_from_array(movements), deferred);
        return deferred.promise();
    };

    var movement_loop = function(movement, deferred) {
        clean_matrix();
        $('#text_movement').html(movement);
        var promise = draw_movement(movement);
        promise.done(function() {
            clean_matrix();
            if (timeleft > 0){
                var movement = random_value_from_array(movements);
                $('#text_movement').html('Prepare for...');
                setTimeout(function() {
                    $('#text_movement').html(movement);
                }, 750);
                setTimeout(function() {
                    movement_loop(movement, deferred);
                }, 3500);
            } else {
                $('#text_movement').html('Well done!');
                deferred.resolve();
                return;
            }
        });
    };

    var draw_punch = function(punch) {
        var pos = grid[punch].pos;
        var color = grid[punch].badge;
        var canvas = document.getElementById('canvas');
        if (canvas.getContext) {
            var ctx = canvas.getContext('2d');
            ctx.fillStyle = color;
            ctx.fillRect(pos[1] * 100, pos[0] * 100, 100, 100);
            ctx.fillStyle = 'rgb(255, 255, 255)';
            ctx.font = '72px Quicksand';
            ctx.fillText(punch, pos[1] * 100 + 20, 10 + pos[0] * 100 + 50);
        }
    };

    var draw_movement = function(movement) {
        var deferred = $.Deferred();
        var punches = movement.split(' ');
        var p = 0;
        var punchesInterval = setInterval(function() {
            if (p == punches.length) {
                clearInterval(punchesInterval);
                deferred.resolve();
            } else {
                clean_matrix();
                draw_punch(punches[p]);
                p++;
            }
        }, 1000);
        return deferred.promise();
    };

    
    var canvas = document.getElementById('canvas'),
        ctx = canvas.getContext('2d'),
        background = new Image();
    background.src = "/img/boxer.png";
    ctx.drawImage(background,0,0,400,800);
    
    $('#work').hide();
    $('#pre').show();

    $(".rounds").click(function(){
        $(".rounds").removeClass("btn-info");
        $(this).addClass("btn-info");
    });

    $(".minutes_round").click(function(){
        $(".minutes_round").removeClass("btn-info");
        $(this).addClass("btn-info");
    });

    $(".seconds_rest_between_rounds").click(function(){
        $(".seconds_rest_between_rounds").removeClass("btn-info");
        $(this).addClass("btn-info");
    });

    $(".seconds_before_start").click(function(){
        $(".seconds_before_start").removeClass("btn-info");
        $(this).addClass("btn-info");
    });

    $('#start_btn').click(function() {
        $('#work').show();
        $('#pre').hide();

        var rounds = $(".rounds.btn-info").val() || 5,
            minutes_round = $(".minutes_round.btn-info").val() || 3,
            rest_between_rounds = $(".seconds_rest_between_rounds.btn-info").val() || 30,
            seconds_before_start = $(".seconds_before_start.btn-info").val() || 30;

        $('#text_round_right').html('Rounds left: ' + rounds);
        $('#text_round_left').html('Round: ' + '0');
        $('#text_movement').html('Prepare for start...');


        $('#progressBar').attr('max', seconds_before_start);

        reststart_timeleft = seconds_before_start;
        var beforeStartTimer= setInterval(function () {
            $('#progressBar').attr('value', seconds_before_start - reststart_timeleft);
            var date = new Date(null);
            date.setSeconds(reststart_timeleft);
            var timeString = date.toISOString().substr(11, 8);
            $('#text_countdown').html(timeString);
            reststart_timeleft -= 1;
            if (reststart_timeleft <= 0) {
                clearInterval(beforeStartTimer);
            }
        }, 1000);

        setTimeout(function() {
            start_rounds(rounds, 1, minutes_round, rest_between_rounds);
        }, seconds_before_start * 1000);
    });

});

var random_value_from_array = function(array) {
    return array[Math.floor(Math.random() * array.length)];
};