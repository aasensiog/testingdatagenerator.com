/**
 * Created by aasensio on 15/07/2019.
 */

var movements = [
    '1 2 1 2',
    '1 2 3 2',
    '1 2 1 4',
    '1 2 1B 2B',
    '1 2B 3 6'
];

var grid = {
    '1': {
        pos: '11',
        badge: 'badge-primary'
    },
    '2': {
        pos: '12',
        badge: 'badge-primary'
    },
    '3': {
        pos: '10',
        badge: 'badge-danger'
    },
    '4': {
        pos: '13',
        badge: 'badge-danger'
    },
    '5': {
        pos: '21',
        badge: 'badge-warning'
    },
    '6': {
        pos: '22',
        badge: 'badge-warning'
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
        pos: '61',
        badge: 'badge-primary'
    },
    '2B': {
        pos: '62',
        badge: 'badge-primary'
    },
    '3B': {
        pos: '60',
        badge: 'badge-danger'
    },
    '4B': {
        pos: '63',
        badge: 'badge-danger'
    },
    '5B': {
        pos: '71',
        badge: 'badge-warning'
    },
    '6B': {
        pos: '72',
        badge: 'badge-warning'
    }
};

var minutes = 3,
    timeleft = 0;

$(document).ready(function() {
    var clean_matrix = function() {
        for (var i=0; i<8; i++){
            for( var x=0; x<4; x++){
                $('#' + i.toString() + x.toString()).html('-')
            }
        }
    };


    /*
    TODO: Do it with canvas
    var c = document.getElementById("myCanvas");
  var ctx = c.getContext("2d");
  var img = document.getElementById("scream");
  ctx.drawImage(img, 10, 10);

  var centerX = c.width / 2;
      var centerY = c.height / 2;
      var radius = 70;
      ctx.beginPath();
      ctx.arc(centerX, centerY, radius, 0, 2 * Math.PI, false);
      ctx.fillStyle = 'green';
      ctx.fill();
      ctx.lineWidth = 5;
      ctx.strokeStyle = '#003300';
      ctx.stroke();

     */
    var start_round = function(minutes_round) {

        if (!!minutes_round) {
            minutes_round = minutes;
        }
        var timeTotal = minutes_round * 60;

        $('#progressBar').attr('max', timeTotal);

        timeleft = timeTotal;
        var downloadTimer = setInterval(function () {
            $('#progressBar').attr('value', timeTotal - timeleft);
            timeleft -= 1;
            if (timeleft <= 0) {
                clearInterval(downloadTimer);
            }
        }, 1000);

        movement_loop(random_value_from_array(movements));
    };

    var movement_loop = function(movement) {
        clean_matrix();
        $('#movement').html(movement);
        var promise = draw_movement(movement);
        promise.done(function() {
            clean_matrix();
            if (timeleft > 0){
                var movement = random_value_from_array(movements);
                $('#movement').html('Next movement...');
                setTimeout(function() {
                    $('#movement').html(movement);
                }, 750);
                setTimeout(function() {
                    movement_loop(movement);
                }, 3500);
            } else {
                $('#movement').html('Well done!');
                return;
            }
        });
    };

    var draw_punch = function(punch) {
        $('#' + grid[punch].pos).html('<h4><span class="badge '+grid[punch].badge+'">' + punch + '</span></h4>');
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

    start_round(3);

});