/**
 * Created by aasensio on 16/8/18.
 */
var _titles = {
    'home': 'Generador de DNI',
    'dni': 'NIF, NIE, CIF',
    'iban': 'IBAN, CCC, Tarjetas de crédito',
    'qr': 'Códigos de barras y QR',
    'lorem': 'Textos Lorem Ipsum',
    'profiles': 'Perfiles de usuario y empresas',
    'password': 'Contraseñas',
    'otrosdc': 'Pasaporte, Código LEI y Seguridad social',
    'crono': 'Cronómetro online',
    'europeo': 'NIFs europeo',
    'vehicle': 'Vehículos',
    'allin1': 'Todo en 1! (para los más rápidos)',
    'masivo': 'Generador en masa',
    'count': 'Contar caracteres'
};

var dependencies = {
    home: {
        deps: null,
        run: ['js/build/home/app.min.js']
    },
    dni: {
        deps: ['js/build/dni/dni.min.js'],
        run: ['js/build/dni/app.min.js']
    },
    iban: {
        deps: [
            'js/build/iban/iban.min.js',
            'js/build/iban/gen_iban.min.js',
            'js/build/iban/bancos.min.js'
        ],
        run: ['js/build/iban/app.min.js']
    },
    qr: {
        // deps: [
        //     'js/build/lib/jquery.qrcode.min.js',
        //     'js/build/lib/qrcode.min.js',
        //     'js/build/lib/html2canvas.min.js',
        //     'js/build/lib/JsBarcode.all.min.js'
        // ],
        deps: null,
        run: ['js/build/qr/app.min.js']
    },
    lorem: {
        deps: ['js/build/lorem/lorem.min.js'],
        run: ['js/build/lorem/app.min.js']
    },
    profiles: {
        deps: [
            'js/build/dni/dni.min.js',
            'js/build/iban/iban.min.js',
            'js/build/iban/gen_iban.min.js',
            'js/build/iban/bancos.min.js',
            'js/build/profiles/municipios.min.js',
            'js/build/profiles/provincias.min.js',
            'js/build/email/app.min.js',
            'js/build/password/app.min.js',
            'js/build/profiles/cnae.min.js',
            'js/build/profiles/nombres_empresa.min.js',
            'js/build/otrosdc/otrosdc.min.js'
        ],
        run: ['js/build/profiles/app.min.js']
    },
    password: {
        deps: null,
        run: ['js/build/password/app.min.js']
    },
    otrosdc: {
        deps: [
            'js/build/profiles/provincias.min.js',
            // 'js/build/lib/iso-7064.js',
            'js/build/otrosdc/lei.min.js',
            'js/build/otrosdc/otrosdc.min.js'
        ],
        run: ['js/build/otrosdc/app.min.js']
    },
    crono: {
        deps: [
            'js/build/crono/webfont.min.js',
            'js/build/crono/load_font.min.js'
        ],
        run: ['js/build/crono/app.min.js']
    },
    europeo: {
        deps: ['js/build/europeo/europeo.min.js'],
        run: ['js/build/europeo/app.min.js']
    },
    vehicle: {
        deps: [
            'js/build/vehicle/prefixes.min.js',
            'js/build/vehicle/vin-generator.min.js',
            'js/build/vehicle/vehicle.min.js'
        ],
        run: ['js/build/vehicle/app.min.js']
    },
    allin1: {
        deps: [
            'js/build/dni/dni.min.js',
            'js/build/iban/iban.min.js',
            'js/build/iban/gen_iban.min.js',
            'js/build/iban/bancos.min.js'
        ],
        run: ['js/build/allin1/app.min.js']
    },
    masivo: {
        deps: [
            'js/build/dni/dni.min.js',

            'js/build/vehicle/prefixes.min.js',
            'js/build/vehicle/vin-generator.min.js',
            'js/build/vehicle/vehicle.min.js',

            'js/build/iban/iban.min.js',
            'js/build/iban/gen_iban.min.js',
            'js/build/iban/bancos.min.js'
        ],
        run: ['js/build/masivo/app.min.js']
    },
    count: {
        deps: null,
        run: ['js/build/count/app.min.js']
    }
};