// var messages=["COPIADO!","LO TIENES!","PÉGAME!","LO PETARÉ","LO LLEVAS!", "A POR ELLO!", "ME VOY CONTIGO!", "DONDE VAMOS?"];
var messages=["COPIADO!"];

var nombres_chico = [
	'ANTONIO',
	'JOSE',
	'MANUEL',
	'FRANCISCO',
	'DAVID',
	'JUAN',
	'JOSE ANTONIO',
	'JAVIER',
	'JOSE LUIS',
	'DANIEL',
	'FRANCISCO JAVIER',
	'JESUS',
	'CARLOS',
	'ALEJANDRO',
	'MIGUEL',
	'JOSE MANUEL',
	'RAFAEL',
	'PEDRO',
	'MIGUEL ANGEL',
	'ANGEL',
	'JOSE MARIA',
	'PABLO',
	'FERNANDO',
	'SERGIO',
	'LUIS',
	'JORGE',
	'ALBERTO',
	'JUAN CARLOS',
	'JUAN JOSE',
	'ALVARO',
	'DIEGO',
	'ADRIAN',
	'RAUL',
	'JUAN ANTONIO',
	'ENRIQUE',
	'IVAN',
	'RAMON',
	'RUBEN',
	'VICENTE',
	'OSCAR',
	'ANDRES',
	'JOAQUIN',
	'JUAN MANUEL',
	'SANTIAGO',
	'EDUARDO',
	'VICTOR',
	'ROBERTO',
	'MARIO',
	'JAIME',
	'FRANCISCO JOSE',
	'IGNACIO',
	'MARCOS',
	'ALFONSO',
	'SALVADOR',
	'RICARDO',
	'JORDI',
	'EMILIO',
	'GUILLERMO',
	'JULIAN',
	'GABRIEL',
	'JULIO',
	'HUGO',
	'TOMAS',
	'MARC',
	'JOSE MIGUEL',
	'AGUSTIN',
	'GONZALO',
	'MOHAMED',
	'JOSE RAMON',
	'FELIX',
	'JOAN',
	'NICOLAS',
	'ISMAEL',
	'CRISTIAN',
	'MARTIN',
	'SAMUEL',
	'AITOR',
	'JOSEP',
	'JUAN FRANCISCO',
	'MARIANO',
	'DOMINGO',
	'HECTOR',
	'JOSE CARLOS',
	'ALFREDO',
	'SEBASTIAN',
	'CESAR',
	'IKER',
	'FELIPE',
	'JOSE ANGEL',
	'JOSE IGNACIO',
	'ALEX',
	'VICTOR MANUEL',
	'LUCAS',
	'LUIS MIGUEL',
	'RODRIGO',
	'GREGORIO',
	'JOSE FRANCISCO',
	'JUAN LUIS',
	'XAVIER',
	'ALBERT',
	'LORENZO',
	'ESTEBAN',
	'CRISTOBAL',
	'ANTONIO JOSE',
	'ARTURO',
	'BORJA',
	'EUGENIO',
	'PAU',
	'JOSE JAVIER',
	'JUAN MIGUEL',
	'AARON',
	'JESUS MARIA',
	'ANTONIO JESUS',
	'JAUME',
	'MATEO',
	'FRANCISCO MANUEL',
	'ISAAC',
	'GERMAN',
	'VALENTIN',
	'ERIC',
	'JONATHAN',
	'PEDRO JOSE',
	'ASIER',
	'JOEL',
	'MOHAMMED',
	'JOSE VICENTE',
	'ABEL',
	'MOISES',
	'MIKEL',
	'ADOLFO',
	'SERGI',
	'JUAN RAMON',
	'CHRISTIAN',
	'IZAN',
	'JUAN PEDRO',
	'AHMED',
	'UNAI',
	'IÑIGO',
	'MANUEL JESUS',
	'BENITO',
	'DARIO',
	'ISIDRO',
	'ERNESTO',
	'BERNARDO',
	'GERARD',
	'GERARDO',
	'JON',
	'MIQUEL',
	'CARMELO',
	'ISRAEL',
	'ANTONIO MANUEL',
	'POL',
	'OMAR',
	'ORIOL',
	'PASCUAL',
	'BRUNO',
	'FEDERICO',
	'FRANCESC',
	'ARNAU',
	'ELOY',
	'JONATAN',
	'JESUS MANUEL',
	'JOSE ALBERTO',
	'BARTOLOME',
	'JUAN JESUS',
	'JOSEP MARIA',
	'MARCELINO',
	'MARCO',
	'LUIS ALBERTO',
	'FERMIN',
	'IÑAKI',
	'PERE',
	'ADRIA',
	'BENJAMIN',
	'ROGER',
	'ELIAS',
	'LLUIS',
	'CARLES',
	'ANTONI',
	'AURELIO',
	'KEVIN',
	'PEDRO ANTONIO',
	'ALONSO',
	'MATIAS',
	'JOSE ENRIQUE',
	'ADAM',
	'JUAN PABLO',
	'MARCO ANTONIO',
	'ANGEL LUIS',
	'GUILLEM',
	'EUSEBIO',
	'JUAN IGNACIO',
	'JACINTO',
	'CARLOS ALBERTO',
	'ANDER',
	'FRANCISCO JESUS',
	'JERONIMO',
	'MARTI',
	'VICTORIANO',
	'ALEXANDER',
	'SAUL',
	'ROMAN',
	'XABIER',
	'JOSE JUAN',
	'GORKA',
	'MANUEL ANGEL',
	'ABRAHAM',
	'GUSTAVO',
	'ISIDORO',
	'FERRAN',
	'SAID',
	'TEODORO',
	'DAMIAN',
	'DIONISIO',
	'LUIS FERNANDO',
	'LUIS MANUEL',
	'ERIK',
	'BLAS',
	'JUAN BAUTISTA',
	'CANDIDO',
	'CARLOS JAVIER',
	'ENRIC',
	'ARMANDO',
	'OLIVER',
	'JUSTO',
	'FLORENCIO',
	'SANTOS',
	'YOUSSEF',
	'PEDRO LUIS',
	'ALEIX',
	'LEO',
	'GINES',
	'LEONARDO',
	'RACHID',
	'JOSE DAVID',
	'JOSE JOAQUIN',
	'YERAY',
	'JUAN MARIA',
	'EDUARD',
	'EMILIANO',
	'JULEN',
	'SERAFIN',
	'FAUSTINO',
	'FRANCISCO ANTONIO',
	'MAXIMO',
	'JAIRO',
	'JAN',
	'EMILIO JOSE',
	'FIDEL',
	'ENEKO',
	'JOSE ANDRES',
	'LUIS ANTONIO',
	'JESUS ANGEL',
	'ALI',
	'LUIS MARIA',
	'EDGAR',
	'RAMIRO',
	'AMADOR',
	'JULIO CESAR',
	'CLAUDIO',
	'LUIS ANGEL',
	'MUSTAPHA',
	'SIMON',
	'ROGELIO',
	'ION',
	'IGOR',
	'LUCIANO',
	'MANUEL ANTONIO',
	'JACOBO',
	'FRANCISCO MIGUEL',
	'ALEXIS',
	'PEDRO MANUEL',
	'EZEQUIEL',
	'ALEXANDRE',
	'MODESTO',
	'FLORENTINO',
	'JOAQUIM',
	'ILDEFONSO',
	'JUAN DIOS',
	'JOSE FERNANDO',
	'ANDREU',
	'PAULINO',
	'JUAN VICENTE',
	'BIEL',
	'HASSAN',
	'MANUEL JOSE',
	'JUAN DIEGO',
	'CELESTINO',
	'JOSE DANIEL',
	'CONSTANTINO',
	'AVELINO',
	'LEANDRO',
	'ELADIO',
	'GHEORGHE',
	'CARLOS MANUEL',
	'ANTONIO JAVIER',
	'VASILE',
	'SATURNINO',
	'IAN',
	'ANTONIO MIGUEL'
],
	nombres_chica = [
		'MARIA CARMEN',
		'MARIA',
		'CARMEN',
		'JOSEFA',
		'ANA MARIA',
		'ISABEL',
		'MARIA PILAR',
		'MARIA DOLORES',
		'MARIA TERESA',
		'LAURA',
		'ANA',
		'CRISTINA',
		'MARIA ANGELES',
		'FRANCISCA',
		'MARTA',
		'ANTONIA',
		'DOLORES',
		'MARIA ISABEL',
		'MARIA JOSE',
		'LUCIA',
		'MARIA LUISA',
		'SARA',
		'PAULA',
		'ELENA',
		'PILAR',
		'CONCEPCION',
		'RAQUEL',
		'ROSA MARIA',
		'MANUELA',
		'MERCEDES',
		'MARIA JESUS',
		'ROSARIO',
		'JUANA',
		'TERESA',
		'BEATRIZ',
		'ENCARNACION',
		'NURIA',
		'JULIA',
		'SILVIA',
		'IRENE',
		'MONTSERRAT',
		'PATRICIA',
		'ALBA',
		'ROSA',
		'ANDREA',
		'ROCIO',
		'MONICA',
		'MARIA MAR',
		'ANGELA',
		'ALICIA',
		'SONIA',
		'SANDRA',
		'MARINA',
		'SUSANA',
		'MARGARITA',
		'YOLANDA',
		'NATALIA',
		'MARIA JOSEFA',
		'MARIA ROSARIO',
		'INMACULADA',
		'EVA',
		'MARIA MERCEDES',
		'CLAUDIA',
		'ANA ISABEL',
		'ESTHER',
		'NOELIA',
		'ANGELES',
		'VERONICA',
		'CARLA',
		'SOFIA',
		'CAROLINA',
		'NEREA',
		'MARIA ROSA',
		'MARIA VICTORIA',
		'AMPARO',
		'EVA MARIA',
		'MARIA CONCEPCION',
		'LORENA',
		'MIRIAM',
		'INES',
		'ANA BELEN',
		'VICTORIA',
		'MARIA ELENA',
		'MARIA ANTONIA',
		'CATALINA',
		'CONSUELO',
		'LIDIA',
		'MARIA NIEVES',
		'DANIELA',
		'CELIA',
		'EMILIA',
		'LUISA',
		'GLORIA',
		'OLGA',
		'ALEJANDRA',
		'AURORA',
		'MARIA SOLEDAD',
		'ESPERANZA',
		'AINHOA',
		'MARIA CRISTINA',
		'FATIMA',
		'MILAGROS',
		'JOSEFINA',
		'CLARA',
		'VIRGINIA',
		'MARIA LUZ',
		'VANESA',
		'ANNA',
		'PURIFICACION',
		'MARTINA',
		'LOURDES',
		'BEGOÑA',
		'ADRIANA',
		'BLANCA',
		'MARIA BELEN',
		'ISABEL MARIA',
		'ESTEFANIA',
		'ELISA',
		'MAGDALENA',
		'MARIA BEGOÑA',
		'MARIA ASUNCION',
		'GEMA',
		'ARACELI',
		'ASUNCION',
		'MATILDE',
		'MARIA PAZ',
		'VICENTA',
		'REMEDIOS',
		'BELEN',
		'MARIA LOURDES',
		'MARIA ESTHER',
		'TRINIDAD',
		'ELVIRA',
		'TAMARA',
		'SOLEDAD',
		'NATIVIDAD',
		'PALOMA',
		'GEMMA',
		'LAIA',
		'REBECA',
		'VANESSA',
		'ALMUDENA',
		'MARIA CRUZ',
		'ASCENSION',
		'MIREIA',
		'MARIA INMACULADA',
		'FELISA',
		'NOEMI',
		'NIEVES',
		'RAFAELA',
		'MARIA AMPARO',
		'ADELA',
		'TANIA',
		'EMMA',
		'ARIADNA',
		'MARIA EUGENIA',
		'VALERIA',
		'JESSICA',
		'AMALIA',
		'AMELIA',
		'CARLOTA',
		'DIANA',
		'AITANA',
		'JUANA MARIA',
		'MARIA ROCIO',
		'CARMEN MARIA',
		'RAMONA',
		'NOA',
		'LEIRE',
		'JOAQUINA',
		'LEONOR',
		'VALENTINA',
		'AINARA',
		'BARBARA',
		'ELISABET',
		'LETICIA',
		'GUADALUPE',
		'MARIANA',
		'PETRA',
		'JULIANA',
		'CECILIA',
		'LARA',
		'JUDITH',
		'MARIA MAGDALENA',
		'AGUSTINA',
		'ESTER',
		'ROSALIA',
		'MARIA ENCARNACION',
		'AROA',
		'SHEILA',
		'JENNIFER',
		'JUDIT',
		'ESTRELLA',
		'GABRIELA',
		'BERTA',
		'MARIA FRANCISCA',
		'ADORACION',
		'CANDELA',
		'ALEXANDRA',
		'SORAYA',
		'RUTH',
		'MARIA MONTSERRAT',
		'HELENA',
		'MARIA YOLANDA',
		'MARIA GLORIA',
		'MARIA MILAGROS',
		'MARIA CONSUELO',
		'NADIA',
		'ERIKA',
		'EUGENIA',
		'AIDA',
		'NAIARA',
		'NORA',
		'EULALIA',
		'HERMINIA',
		'ELSA',
		'PAOLA',
		'MARIA REMEDIOS',
		'ELISABETH',
		'ENRIQUETA',
		'ESTELA',
		'MARIA REYES',
		'MACARENA',
		'LOLA',
		'MAR',
		'JIMENA',
		'AINA',
		'TATIANA',
		'YAIZA',
		'MARIA ARANZAZU',
		'AMAIA',
		'SARAY',
		'PIEDAD',
		'AFRICA',
		'MARIA TRINIDAD',
		'FLORENTINA',
		'GREGORIA',
		'ARANZAZU',
		'MARIA ESPERANZA',
		'ITZIAR',
		'LEYRE',
		'AMANDA',
		'AURELIA',
		'JOANA',
		'MIRIAN',
		'MAITE',
		'CANDIDA',
		'ANA ROSA',
		'IRIA',
		'IRIS',
		'OLIVIA',
		'SAGRARIO',
		'MERCE',
		'ANE',
		'ANTONIA MARIA',
		'CARIDAD',
		'MERITXELL',
		'KHADIJA',
		'DESIREE',
		'RITA',
		'MARIA SOL',
		'NEUS',
		'MARIA JULIA',
		'AGUEDA',
		'MARIA MANUELA',
		'MARIA INES',
		'MARIA FERNANDA',
		'ROSER',
		'LYDIA',
		'TOMASA',
		'ELIZABETH',
		'ADELINA',
		'CONSOLACION',
		'VIOLETA',
		'FELICIDAD',
		'TEODORA',
		'ALBA MARIA',
		'ESMERALDA',
		'MARIA GRACIA',
		'MARIA ASCENSION',
		'MARIA CANDELARIA',
		'BENITA',
		'AMAYA',
		'CARME',
		'HORTENSIA',
		'ANA CRISTINA',
		'FILOMENA',
		'MARIA DOLORS',
		'CANDELARIA',
		'ELOISA',
		'MARIA PURIFICACION',
		'ADELAIDA',
		'MARIA CARME',
		'ELIA',
		'GISELA',
		'MARIA SAGRARIO',
		'ANNA MARIA',
		'ABRIL',
		'NAYARA',
		'IRINA'
	],
	apellidos = [
		'GARCIA',
		'GONZALEZ',
		'RODRIGUEZ',
		'FERNANDEZ',
		'LOPEZ',
		'MARTINEZ',
		'SANCHEZ',
		'PEREZ',
		'GOMEZ',
		'MARTIN',
		'JIMENEZ',
		'RUIZ',
		'HERNANDEZ',
		'DIAZ',
		'MORENO',
		'MUÑOZ',
		'ALVAREZ',
		'ROMERO',
		'ALONSO',
		'GUTIERREZ',
		'NAVARRO',
		'TORRES',
		'DOMINGUEZ',
		'VAZQUEZ',
		'RAMOS',
		'GIL',
		'RAMIREZ',
		'SERRANO',
		'BLANCO',
		'MOLINA',
		'MORALES',
		'SUAREZ',
		'ORTEGA',
		'DELGADO',
		'CASTRO',
		'ORTIZ',
		'RUBIO',
		'MARIN',
		'SANZ',
		'NUÑEZ',
		'IGLESIAS',
		'MEDINA',
		'GARRIDO',
		'CORTES',
		'CASTILLO',
		'SANTOS',
		'LOZANO',
		'GUERRERO',
		'CANO',
		'PRIETO',
		'MENDEZ',
		'CRUZ',
		'CALVO',
		'GALLEGO',
		'VIDAL',
		'LEON',
		'MARQUEZ',
		'HERRERA',
		'PEÑA',
		'FLORES',
		'CABRERA',
		'CAMPOS',
		'VEGA',
		'FUENTES',
		'CARRASCO',
		'DIEZ',
		'CABALLERO',
		'REYES',
		'NIETO',
		'AGUILAR',
		'PASCUAL',
		'SANTANA',
		'HERRERO',
		'LORENZO',
		'MONTERO',
		'HIDALGO',
		'GIMENEZ',
		'IBAÑEZ',
		'FERRER',
		'DURAN',
		'SANTIAGO',
		'BENITEZ',
		'MORA',
		'VICENTE',
		'VARGAS',
		'ARIAS',
		'CARMONA',
		'CRESPO',
		'ROMAN',
		'PASTOR',
		'SOTO',
		'SAEZ',
		'VELASCO',
		'MOYA',
		'SOLER',
		'PARRA',
		'ESTEBAN',
		'BRAVO',
		'GALLARDO',
		'ROJAS',
		'PARDO',
		'MERINO',
		'FRANCO',
		'LARA',
		'ESPINOSA',
		'RIVAS',
		'IZQUIERDO',
		'RIVERA',
		'CASADO',
		'CAMACHO',
		'ARROYO',
		'REDONDO',
		'SILVA',
		'VERA',
		'REY',
		'GALAN',
		'LUQUE',
		'OTERO',
		'MONTES',
		'RIOS',
		'SIERRA',
		'SEGURA',
		'CARRILLO',
		'MARCOS',
		'MENDOZA',
		'SORIANO',
		'MARTI',
		'BERNAL',
		'ROBLES',
		'VILA',
		'VALERO',
		'HEREDIA',
		'EXPOSITO',
		'PALACIOS',
		'MACIAS',
		'BENITO',
		'VARELA',
		'GUERRA',
		'ANDRES',
		'ROLDAN',
		'BUENO',
		'MATEO',
		'CONTRERAS',
		'VILLAR',
		'PEREIRA',
		'MIRANDA',
		'GUILLEN',
		'MATEOS',
		'ESCUDERO',
		'AGUILERA',
		'CASAS',
		'APARICIO',
		'MENENDEZ',
		'RIVERO',
		'ESTEVEZ',
		'PADILLA',
		'BELTRAN',
		'GALVEZ',
		'CALDERON',
		'RICO',
		'GRACIA',
		'JURADO',
		'CONDE',
		'ABAD',
		'SALAS',
		'ACOSTA',
		'ARANDA',
		'QUINTANA',
		'PLAZA',
		'BERMUDEZ',
		'BLAZQUEZ',
		'SALAZAR',
		'GUZMAN',
		'ROCA',
		'SANTAMARIA',
		'MANZANO',
		'MIGUEL',
		'COSTA',
		'VILLANUEVA',
		'SERRA',
		'CUESTA',
		'TRUJILLO',
		'HURTADO',
		'RUEDA',
		'AVILA',
		'TOMAS',
		'PACHECO',
		'DE LA FUENTE',
		'SIMON',
		'MESA',
		'LAZARO',
		'PONS',
		'DEL RIO',
		'SANCHO',
		'ESCOBAR',
		'LUNA',
		'MILLAN',
		'ALARCON',
		'ZAMORA',
		'BLASCO',
		'CASTAÑO',
		'SALVADOR',
		'BERMEJO',
		'BALLESTEROS',
		'PAREDES',
		'MALDONADO',
		'VALVERDE',
		'ANTON',
		'BAUTISTA',
		'VALLE',
		'PONCE',
		'DE LA CRUZ',
		'OLIVA',
		'CORDERO',
		'LORENTE',
		'RODRIGO',
		'MONTOYA',
		'JUAN',
		'COLLADO',
		'MAS',
		'CUEVAS',
		'MURILLO',
		'POZO',
		'CUENCA',
		'MARTOS',
		'CHEN',
		'QUESADA',
		'BARROSO',
		'BARRERA',
		'DE LA TORRE',
		'MARCO',
		'ROS',
		'ORDOÑEZ',
		'ALBA',
		'CABELLO',
		'PULIDO',
		'GIMENO',
		'CORRAL',
		'NAVAS',
		'AMADOR',
		'ARENAS',
		'ROJO',
		'AGUADO',
		'PUIG',
		'SORIA',
		'SAIZ',
		'GALINDO',
		'DOMINGO',
		'ESCRIBANO',
		'MENA',
		'VALLEJO',
		'ASENSIO',
		'CARO',
		'VALENCIA',
		'LUCAS',
		'RAMON',
		'POLO',
		'NARANJO',
		'MATA',
		'REINA',
		'VILLALBA',
		'AGUIRRE',
		'LINARES',
		'PAZ',
		'MORAN',
		'OJEDA',
		'LEAL',
		'BURGOS',
		'CARRETERO',
		'BONILLA',
		'OLIVER',
		'SOSA',
		'MOHAMED',
		'ARAGON',
		'ROIG',
		'CARRION',
		'CLEMENTE',
		'CASTELLANO',
		'CORDOBA',
		'VILLA',
		'CACERES',
		'ROSA',
		'ANDREU',
		'CALERO',
		'CARRERA',
		'HERNANDO',
		'CHACON',
		'CARDENAS',
		'COBO',
		'JUAREZ',
		'VELAZQUEZ',
		'ALCARAZ',
		'CORREA',
		'SAAVEDRA',
		'TOLEDO',
		'SOLA',
		'ZAPATA',
		'DOMENECH',
		'RIERA',
		'LLORENTE',
		'MORAL',
		'VELA',
		'SALGADO',
		'CARBONELL',
		'VILLEGAS',
		'REQUENA',
		'ALFONSO',
		'ARRIBAS',
		'SEVILLA',
		'AYALA',
		'BARRIOS',
		'PELAEZ',
		'OLIVARES',
		'PRADO',
		'CARBALLO',
		'FONT',
		'PIÑEIRO',
		'LUIS',
		'PINEDA',
		'SOLIS',
		'QUINTERO',
		'ESTEVE',
		'CAMARA',
		'GRAU',
		'SALINAS',
		'PEREA',
		'FERREIRA',
		'BOSCH',
		'DE LA ROSA',
		'SINGH',
		'CASTILLA',
		'CANTERO',
		'CID',
		'MARRERO',
		'PINTO',
		'BALLESTER',
		'MARQUES',
		'SANCHIS',
		'PALOMO',
		'BAENA',
		'AREVALO',
		'CASANOVA',
		'NICOLAS',
		'RINCON',
		'PORRAS',
		'MIRALLES',
		'BELMONTE',
		'PALMA',
		'RECIO',
		'LAGO',
		'SALA',
		'PINO',
		'BARBA',
		'HERRANZ',
		'VENTURA',
		'MUÑIZ',
		'ARRANZ',
		'CARDONA',
		'COBOS',
		'COLL',
		'CABEZAS',
		'CUADRADO',
		'BARREIRO',
		'MADRID',
		'ANGULO',
		'CERVERA',
		'VAQUERO',
		'VELEZ',
		'OCAÑA',
		'PUENTE',
		'NAVARRETE',
		'BECERRA',
		'GRANADOS',
		'ALFARO',
		'OCHOA',
		'BELLO',
		'PERALTA',
		'TAPIA',
		'PUJOL',
		'VERGARA',
		'GAMEZ',
		'ALCANTARA',
		'VALLS',
		'LATORRE',
		'CASTELLANOS',
		'MEJIAS',
		'LOSADA',
		'CORRALES',
		'EGEA',
		'ROVIRA',
		'DA SILVA',
		'CAMPO',
		'SASTRE',
		'BARRAGAN',
		'FALCON',
		'ESTRADA',
		'GODOY',
		'HUERTAS',
		'CEBRIAN',
		'FRAILE',
		'CEREZO',
		'RUANO',
		'SEGOVIA',
		'CATALAN',
		'BORREGO',
		'VALENZUELA',
		'MORCILLO',
		'BARBERO',
		'PAVON',
		'ARJONA',
		'FAJARDO',
		'AZNAR',
		'GUIJARRO',
		'DEL VALLE',
		'DUARTE',
		'CARVAJAL',
		'FERREIRO',
		'TORO',
		'LIN',
		'ARIZA',
		'PEINADO',
		'WANG',
		'SOLE',
		'ROMERA',
		'MORILLO',
		'CANOVAS',
		'ALCAIDE',
		'MELERO',
		'JORGE',
		'ROSALES',
		'SAINZ',
		'AGUDO',
		'GALVAN',
		'GORDILLO',
		'VALDES',
		'LOBATO',
		'LLAMAS',
		'PORTILLO',
		'TEJERO',
		'ESPEJO',
		'REAL',
		'TIRADO',
		'DAVILA',
		'ROYO',
		'BARRIO',
		'CRIADO',
		'GONZALO',
		'DUQUE',
		'DORADO',
		'GRANDE',
		'CHAMORRO',
		'FIGUEROA',
		'FRIAS',
		'FREIRE',
		'MOYANO',
		'PIZARRO',
		'SOLANO',
		'ROSADO',
		'DE MIGUEL',
		'CALLEJA',
		'AMAYA',
		'ZAMBRANO',
		'OLMEDO',
		'HUERTA',
		'PLA',
		'ALCAZAR',
		'AVILES',
		'MOSQUERA',
		'TENA',
		'ALCALA',
		'ALCALDE',
		'FERRERO',
		'PANIAGUA',
		'DEL POZO',
		'SAENZ',
		'SALGUERO',
		'PENA',
		'REBOLLO',
		'NOGUERA',
		'LLORENS',
		'LAFUENTE',
		'PAZOS',
		'GARZON',
		'VIVES',
		'HERAS',
		'CHAVES',
		'BONET',
		'SALCEDO',
		'AHMED',
		'PAEZ',
		'SERNA',
		'ARAUJO',
		'PIÑERO',
		'BARTOLOME',
		'POVEDA',
		'MATEU',
		'BRITO',
		'HERVAS',
		'OLMO',
		'ARCE'
	],
	avatar_chico = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11'],
	avatar_chica = ['_1', '_2', '_3', '_4', '_5'],
	anyos = [
		'1920',
		'1921',
		'1922',
		'1923',
		'1924',
		'1925',
		'1926',
		'1927',
		'1928',
		'1929',
		'1930',
		'1931',
		'1932',
		'1933',
		'1934',
		'1935',
		'1936',
		'1937',
		'1938',
		'1939',
		'1940',
		'1941',
		'1942',
		'1943',
		'1944',
		'1945',
		'1946',
		'1947',
		'1948',
		'1949',
		'1950',
		'1951',
		'1952',
		'1953',
		'1954',
		'1955',
		'1956',
		'1957',
		'1958',
		'1959',
		'1960',
		'1961',
		'1962',
		'1963',
		'1964',
		'1965',
		'1966',
		'1967',
		'1968',
		'1969',
		'1970',
		'1971',
		'1972',
		'1973',
		'1974',
		'1975',
		'1976',
		'1977',
		'1978',
		'1979',
		'1980',
		'1981',
		'1982',
		'1983',
		'1984',
		'1985',
		'1986',
		'1987',
		'1988',
		'1989',
		'1990',
		'1991',
		'1992',
		'1993',
		'1994',
		'1995',
		'1996',
		'1997',
		'1998',
		'1999',
		'2000'
	],
	anyos_tarjeta = ['18','19','20','21','22','23'],
	dias = [
		'1',
		'2',
		'3',
		'4',
		'5',
		'6',
		'7',
		'8',
		'9',
		'10',
		'11',
		'12',
		'13',
		'14',
		'15',
		'16',
		'17',
		'18',
		'19',
		'20',
		'21',
		'22',
		'23',
		'24',
		'25',
		'26',
		'27',
		'28',
		'29',
		'30',
		'31'
	],
	meses = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '11', '12'],
	tipos_via = [
		'Calle',
		'Camino',
		'Avenida',
		'Carrera',
		'Corredera',
		'Cuesta',
		'Vereda',
		'Rambla',
		'Ronda',
		'Paseo',
		'Vía',
		'Gran vía',
		'Travesía',
		'Pasaje',
		'Callejón'
	],
	calles = [
		'Mayor',
		'Madrid',
		'Nueva',
		'Catalunya',
		'Pedralbes',
		'Iglesia',
		'Real',
		'Iglesia',
		'Horno',
		'de España'
	],
	logo_empresa = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '10'];

$(document).ready(function() {

	// ################### GENERADOR PERFIL ####################
	var nuevo_perfil = function () {

		var chico = (Math.floor((Math.random() * 100)) % 2 == 0);
		var nif = genera_nif(),
			nombre = genera_nombre(chico),
			apellido1 = genera_apellido(),
			apellido2 = genera_apellido(),
			avatar_url = genera_avatar_url(chico),
			fecha_nacimiento = genera_fecha_nacimiento(),
			telefono = genera_telefono(true),
			email = genera_email(8, 10, false),
			username = genera_username(nombre, fecha_nacimiento),
			password = genera_password(8, true, true, true, false),
			municipio = genera_municipio(),
			provincia = genera_provincia(municipio[0]),
			direccion = genera_direccion(),
			numero_via = genera_numero_via(),
			codigo_postal = genera_codigo_postal(municipio[0]),
			iban = genera_iban(),
			tarjeta = genera_tarjeta(),
			tarjeta_fecha = genera_tarjeta_fecha(),
			tarjeta_cvc = genera_tarjeta_cvc(),

			cif = genera_cif(),
			razon_social = genera_razon_social(),
			logo_empresa_url = genera_logo_empresa_url(),
			fecha_constitucion= genera_fecha_nacimiento(),
			telefono_empresa = genera_telefono(false),
			fax_empresa = (parseInt(telefono_empresa) + 1).toString(),
			email_empresa = genera_email(8, 10, false),
			municipio_empresa = genera_municipio(),
			provincia_empresa = genera_provincia(municipio_empresa[0]),
			direccion_empresa = genera_direccion(),
			numero_via_empresa = genera_numero_via(),
			codigo_postal_empresa = genera_codigo_postal(municipio_empresa[0]);

		$('#result_nif').html(nif);
		$('#result_nombre').html(nombre);
		$('#result_apellido1').html(apellido1);
		$('#result_apellido2').html(apellido2);
		$('#result_iban').html(iban);
		$('#result_avatar').attr('src', avatar_url);
        $('#result_avatar').attr('data-toggle', 'tooltip');
        $('#result_avatar').attr('title', nombre + ' ' + apellido1 + ' ' + apellido2);
		$('#result_nombre_completo').html(nombre + ' ' + apellido1 + ' ' + apellido2);
		$('#result_fecha_nacimiento').html(fecha_nacimiento);
		$('#result_telefono').html(telefono);
		$('#result_email').html(email);
		$('#result_username').html(username);
		$('#result_password').html(password);
		$('#result_municipio').html(municipio[1]);
		$('#result_provincia').html(provincia);
		$('#result_direccion').html(direccion + ', ' + numero_via);
		$('#result_codigo_postal').html(codigo_postal);
		$('#result_tarjeta').html(tarjeta);
		$('#result_tarjeta_fecha').html(tarjeta_fecha);
		$('#result_tarjeta_cvc').html(tarjeta_cvc);

		$('#result_cif').html(cif);
		$('#result_razon_social').html(razon_social);
		$('#result_logo_empresa').attr('src', logo_empresa_url);
        $('#result_logo_empresa').attr('data-toggle', 'tooltip');
        $('#result_logo_empresa').attr('title', razon_social);
		$('#result_fecha_constitucion').html(fecha_constitucion);
		$('#result_telefono_empresa').html(telefono_empresa);
		$('#result_fax_empresa').html(fax_empresa);
		$('#result_email_empresa').html(email_empresa);
		$('#result_municipio_empresa').html(municipio_empresa[1]);
		$('#result_provincia_empresa').html(provincia_empresa);
		$('#result_direccion_empresa').html(direccion_empresa + ', ' + numero_via_empresa);
		$('#result_codigo_postal_empresa').html(codigo_postal_empresa);



        reload_tooltips();
	};

    // #################### GO ########################

    nuevo_perfil();

    // #################### COMMON ########################

	new Clipboard('.copy_html', {
		text: function(trigger) {
			return $(trigger.getAttribute('data-clipboard-target')).html();
		}
	});

    $('#nuevo_perfil').click(function() {
        nuevo_perfil();
		ga('send', {
            hitType: 'event',
            eventCategory: 'PROFILE',
            eventAction: 'GENERATE',
            eventLabel: 'PROFILE'
        });
    });

	reload_tooltips();


});

// #################### GENERADOR DNI ########################

function genera_nombre(chico) {
	var nombres = (chico) ? nombres_chico : nombres_chica;
	return nombres[Math.floor(Math.random() * nombres.length)]
}

function genera_apellido() {
	return apellidos[Math.floor(Math.random() * apellidos.length)]
}

function genera_avatar_url(chico) {
	var avatar = (chico) ? avatar_chico : avatar_chica;
	return  '../profiles/img/avatar/' + avatar[Math.floor(Math.random() * avatar.length)] + '.png';
}

function genera_logo_empresa_url() {
	return  '../profiles/img/logo_empresa/' + logo_empresa[Math.floor(Math.random() * logo_empresa.length)] + '.' + 'svg';
}

function genera_fecha_nacimiento() {
	return '' + dias[Math.floor(Math.random() * dias.length)] + '/' + meses[Math.floor(Math.random() * meses.length)] + '/' + anyos[Math.floor(Math.random() * anyos.length)]
}

function genera_telefono(mobile) {
	var prefijo = '9';
	if (mobile) {
		prefijo = (Math.floor((Math.random() * 100)) % 2 == 0)? '6' : '7';
	}
	return prefijo + pad(Math.floor((Math.random() * 100000000)).toString(), 8);

}

function genera_username(nombre, fecha_nacimiento) {
	return nombre.replace(/ /g,'').toLowerCase() + '_' + fecha_nacimiento.substring(fecha_nacimiento.length - 2, fecha_nacimiento.length);
}

function genera_municipio() {
	var municipio = municipios[Math.floor(Math.random() * municipios.length)];
	return [municipio.id.substring(0,2), municipio.nm];
}

function genera_provincia(ine_municipio) {
	return provincias[ine_municipio];
}

function genera_direccion() {
	return tipos_via[Math.floor(Math.random() * tipos_via.length)] + ' ' + calles[Math.floor(Math.random() * calles.length)];
}

function genera_codigo_postal(ine_municipio) {
	return ine_municipio + pad(Math.floor((Math.random() * 1000)).toString(), 3);
}

function genera_numero_via() {
	var numero = Math.floor((Math.random() * 100)).toString();
	if (!numero) {
		return genera_numero_via();
	}
	return numero;
}

function genera_tarjeta_fecha() {
	return '' + meses[Math.floor(Math.random() * meses.length)] + '/' + anyos_tarjeta[Math.floor(Math.random() * anyos_tarjeta.length)]
}

function genera_tarjeta_cvc() {
	return pad(Math.floor((Math.random() * 1000)).toString(), 3);
}

function genera_razon_social() {
	return 'Aidalai SL';
}




///////////////////////////////////////////////////////////







function genera_nif() {
	var numero = Math.floor((Math.random() * 100000000));
	return pad(numero.toString(), 8) + calcula_letra(numero);
}

function genera_nie() {
	var primer_digito = Math.floor((Math.random() * 3));
	var numero = Math.floor((Math.random() * 10000000));
    var letra = calcula_letra(pad(parseInt(primer_digito.toString() + pad(numero.toString(), 7), 10), 8));
    return "XYZ".charAt(primer_digito) + pad(numero.toString(), 7) + letra;
}

function genera_cif() {
	//http://www.jagar.es/Economia/Ccif.htm
	// O P P N N N N N C
	var O = "ABCDEFGHJNPQRSUVW"; //17 //KLM formato antiguo
	O = O.charAt(Math.floor(Math.random() * 17));
	var P = Math.floor((Math.random() * 100));
	var N = Math.floor((Math.random() * 100000));
	var cif = O + pad(P.toString(), 2) + pad(N.toString(), 5);
	return cif + calcula_control_cif(cif);
}

function calcula_letra(dni_int) {
    var lockup = 'TRWAGMYFPDXBNJZSQVHLCKE';
    return lockup.charAt(dni_int % 23);
}

function calcula_control_cif(cif) {
	var valueCif = cif.substr(1, cif.length - 1);
	var suma = 0,
		i = 0;
	for (i = 1; i < valueCif.length; i = i + 2) {
		suma = suma + parseInt(valueCif.substr(i, 1));
	}
	var suma2 = 0;
	for (i = 0; i < valueCif.length; i = i + 2) {
		result = parseInt(valueCif.substr(i, 1)) * 2;
		if (String(result).length == 1) {
			suma2 = suma2 + parseInt(result);
		} else {
			suma2 = suma2 + parseInt(String(result).substr(0, 1)) + parseInt(String(result).substr(1, 1));
		}
	}
	suma = suma + suma2;
	var unidad;
	if (suma > 10 ) {
		unidad = String(suma).substr(1, 1);
	} else {
		unidad = suma;
	}
	unidad = 10 - parseInt(unidad);
	var primerCaracter = cif.substr(0, 1).toUpperCase();
	if (primerCaracter.match(/^[FJKNPQRSUVW]$/)) {
		return String.fromCharCode(64 + unidad).toUpperCase();
	} else if (primerCaracter.match(/^[XYZ]$/)) {
		var newcif;
		if (primerCaracter == "X") {
			newcif = cif.substr(1);
		}
		else if (primerCaracter == "Y") {
			newcif = "1" + cif.substr(1);
		}
		else if (primerCaracter == "Z") {
			newcif="2" + cif.substr(1);
		}
		return calcula_letra(newcif);
	} else if (primerCaracter.match(/^[ABCDEFGHLM]$/)) {
		if (unidad == 10) {
			unidad=0;
		}
		return unidad;
	} else {
		return calcula_letra(cif);
	}
}

function calcula_control_otros_nif(nif) {
	var valueNIF = nif.substr(1, nif.length - 1);
	var suma = 0,
		i = 0;
	for (i = 1; i < valueNIF.length; i = i + 2) {
		suma = suma + parseInt(valueNIF.substr(i, 1));
	}
	var suma2 = 0;
	for (i = 0; i < valueNIF.length; i = i + 2) {
		result = parseInt(valueNIF.substr(i, 1)) * 2;
		if (String(result).length == 1) {
			suma2 = suma2 + parseInt(result);
		} else {
			suma2 = suma2 + parseInt(String(result).substr(0, 1)) + parseInt(String(result).substr(1, 1));
		}
	}
	suma = suma + suma2;
	var unidad;
	if (suma > 10 ) {
		unidad = String(suma).substr(1, 1);
	} else {
		unidad = suma;
	}
	unidad = 10 - parseInt(unidad);

    var tabla = ['J', 'A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I'];
    return tabla[unidad];

}

// #################### GENERADOR IBAN ########################

function calcula_dc(numeroCuenta) {
	var valores = new Array(1, 2, 4, 8, 5, 10, 9, 7, 3, 6),
		controlCS = 0,
		controlCC = 0,
		i = 0;

    for (; i <= 7; i++)
    {
		controlCS += parseInt(numeroCuenta.charAt(i)) * valores[i + 2];
    }
    controlCS = 11 - (controlCS % 11);
    if (controlCS == 11) {
		controlCS = 0;
	}
    else if (controlCS == 10) {
		controlCS = 1;
	}

    for (i = 10; i <= 19; i++)
    controlCC += parseInt(numeroCuenta.charAt(i)) * valores[i - 10];
    controlCC = 11 - (controlCC % 11);
    if (controlCC == 11) {
		controlCC = 0;
	}
    else if (controlCC == 10) {
		controlCC = 1;
	}

	return controlCS.toString() + controlCC.toString();
}

function genera_ccc() {

    var entidad = bancos[Math.floor(Math.random() * bancos.length)],
	//var entidad = pad((Math.floor((Math.random() * 10000))).toString(), 4),
		oficina = pad((Math.floor((Math.random() * 10000))).toString(), 4),
		cuenta = pad((Math.floor((Math.random() * 10000000000))).toString(), 10),
		numeroCuenta = entidad + oficina + "--" + cuenta;

	return entidad + oficina + calcula_dc(numeroCuenta) + cuenta;
}

function genera_iban() {
	return IBAN.convertir(genera_ccc()).split(' ').join('');
}

function genera_tarjeta(tipo_tarjeta) {
	var tarjeta = pad((Math.floor((Math.random() * 100000000000000))).toString(), 14),
        emisora = tipo_tarjeta || '4',
        numero_con_0 = emisora + tarjeta + '0';
	return emisora + tarjeta + (calcula_dc_tarjeta(numero_con_0)).toString();
}

function calcula_dc_tarjeta(value) {
	// Numero de tarjeta con el último número que es el DC siendo 0

	// accept only digits, dashes or spaces
	if (/[^0-9-\s]+/.test(value)) return false;

	// The Luhn Algorithm. It's so pretty.
	var nCheck = 0, nDigit = 0, bEven = false;
	var value = value.replace(/\D/g, "");

	for (var n = value.length - 1; n >= 0; n--) {
		var cDigit = value.charAt(n),
			  nDigit = parseInt(cDigit, 10);

		if (bEven) {
			if ((nDigit *= 2) > 9) nDigit -= 9;
		}

		nCheck += nDigit;
		bEven = !bEven;
	}
	return (10 - (nCheck % 10)) % 10;
}


// #################### COMMON ########################

function pad (str, max) {
	str = str.toString();
  	return str.length < max ? pad("0" + str, max) : str;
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
