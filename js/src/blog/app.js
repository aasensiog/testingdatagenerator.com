var articles = [
    {
        title: 'Entendiendo el Dígito de Control del DNI Español',
        description: 'El Documento Nacional de Identidad (DNI) en España incluye un dígito de control que juega un papel crucial en la verificación de la validez del número de DNI. Este dígito, una letra, se calcula a partir de los ocho dígitos numéricos del DNI mediante un algoritmo específico. El proceso consiste en dividir el número de DNI entre 23 y usar el resto de esa división para determinar la letra correspondiente de una tabla predefinida. Este mecanismo asegura que los números de DNI sean únicos y válidos, previniendo errores y fraudes. Comprender el dígito de control es fundamental para la correcta identificación y autenticación en diversas actividades administrativas y legales en España.',
        link: {
            href: '/#doi',
            name: 'Genera NIF'
        }
    },
    {
        title: 'El Dígito de Control en el Código Bancario IBAN: Clave para la Seguridad Financiera',
        description: 'El código bancario IBAN (International Bank Account Number) incluye un dígito de control esencial para garantizar la validez y seguridad de las transacciones bancarias internacionales. Este dígito de control se calcula a partir de una fórmula matemática que verifica la integridad del número IBAN completo. Al reordenar el IBAN, moviendo los cuatro primeros caracteres al final, y convirtiendo las letras en números, se realiza una operación de módulo 97. El resultado debe ser 1 si el IBAN es válido. Este proceso ayuda a prevenir errores y fraudes en transferencias bancarias, asegurando que los fondos lleguen a la cuenta correcta. Conocer el dígito de control del IBAN es fundamental para la fiabilidad y seguridad en el ámbito financiero global.',
        link: {
            href: '/#iban',
            name: 'Genera IBAN'
        }
    },
    {
        title: 'Tipos de CIF en España: Identificando Entidades con Precisión',
        description: 'El Código de Identificación Fiscal (CIF) es un elemento clave para la identificación de entidades jurídicas en España. Cada CIF consta de una letra inicial seguida de ocho caracteres que distinguen el tipo de entidad. Las letras iniciales más comunes son "A" para Sociedades Anónimas, "B" para Sociedades de Responsabilidad Limitada, y "C" para Sociedades Colectivas. Otros tipos incluyen "D" para Sociedades Comanditarias, "E" para Comunidades de Bienes, y "G" para Asociaciones. Este sistema de codificación facilita la correcta identificación y regulación de las actividades económicas y fiscales de diversas entidades, asegurando transparencia y cumplimiento de la normativa. Conocer los tipos de CIF y su estructura es esencial para la gestión empresarial y administrativa en España.',
        link: {
            href: '/#doi',
            name: 'Genera CIF'
        }
    },
    {
        title: 'Comprendiendo el Número de una Tarjeta de Crédito: Seguridad y Validación',
        description: 'El número de una tarjeta de crédito es una secuencia de 16 dígitos que desempeña un papel fundamental en la seguridad y validación de las transacciones. Estos dígitos no son aleatorios; los primeros seis identifican la entidad emisora (como Visa o Mastercard), mientras que los siguientes dígitos identifican la cuenta del titular. El último dígito es el dígito de control, calculado mediante el algoritmo de Luhn, que permite verificar la validez del número completo. Este algoritmo ayuda a detectar errores comunes en la introducción de los números y previene fraudes. Entender la estructura y función del número de una tarjeta de crédito es crucial para realizar transacciones seguras y confiables en el ámbito financiero global',
        link: {
            href: '/#iban',
            name: 'Genera tarjeta de crédito'
        }
    },
    {
        title: 'Tipos de CIF en España: Identificando Entidades con Precisión',
        description: 'El Código de Identificación Fiscal (CIF) es un elemento clave para la identificación de entidades jurídicas en España. Cada CIF consta de una letra inicial seguida de ocho caracteres que distinguen el tipo de entidad. Las letras iniciales más comunes son "A" para Sociedades Anónimas, "B" para Sociedades de Responsabilidad Limitada, y "C" para Sociedades Colectivas. Otros tipos incluyen "D" para Sociedades Comanditarias, "E" para Comunidades de Bienes, y "G" para Asociaciones. Este sistema de codificación facilita la correcta identificación y regulación de las actividades económicas y fiscales de diversas entidades, asegurando transparencia y cumplimiento de la normativa. Conocer los tipos de CIF y su estructura es esencial para la gestión empresarial y administrativa en España.',
        link: {
            href: 'doi',
            name: 'Genera CIF'
        }
    }



];

$(document).ready(function() {
	var articlesContainer = $('#articles');
	articlesContainer.html('');

	// Crear una tarjeta Bootstrap para cada artículo
	articles.forEach(function(article) {
	    var articleCard = '<div class="col-md-4"><div class="card mb-4"><div class="card-body"><h5 class="card-title">'+article.title+'</h5><p class="card-text">'+article.description+'</p></div></div>';
	    //var articleCard = '<div class="col-md-4"><div class="card mb-4"><div class="card-body"><h5 class="card-title">'+article.title+'</h5><p class="card-text">'+article.description+'</p><a data-role="menu" data-menu-id="'+article.link.href+'" class="btn btn-primary">'+article.link.name+'</a></div></div>';
	    articlesContainer.append(articleCard);
	});
});