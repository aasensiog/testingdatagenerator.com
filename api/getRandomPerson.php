<?php header('Content-Type: text/html; charset=UTF-8');

$name   = array('pepe', 'juan', 'alberto');
$family = array('asensio', 'montes', 'garcía');

$rand   = rand(0, count($name)-1);

$result = array('name'   => $name[$rand],
                'family' => $family[$rand]
                );

echo json_encode($result);

?>