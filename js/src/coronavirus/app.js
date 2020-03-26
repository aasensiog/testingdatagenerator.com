$(document).ready(function() {
    $.get('https://raw.githubusercontent.com/datadista/datasets/master/COVID%2019/nacional_covid19.csv').done(function(data) {
        Highcharts.chart('container', {
          data: {
              //csv: document.getElementById('data').innerHTML,
              csv: data,
              dateFormat: 'mm/dd/YYYY'
          },
          plotOptions: {
              series: {
                  marker: {
                      enabled: false
                  }
              }
          },
            title: {
                text: 'Evolución de coronavirus España'
            }
      });
    });
});