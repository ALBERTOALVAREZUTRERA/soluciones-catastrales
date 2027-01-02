import type { Guia } from "./guias";

/** Guías sobre notificaciones de Catastro y requerimientos de notaría y Registro. */
export const GUIAS_NOTIFICACIONES: readonly Guia[] = [
  {
    slug: "carta-regularizacion-catastral-tasa-60-euros",
    nombreCorto: "Carta de regularización catastral",
    title: "Carta de regularización catastral y tasa de 60 euros: qué significa y cómo reclamar",
    description:
      "Qué significa la carta de regularización catastral con tasa de 60 euros, si el procedimiento sigue aplicándose, cómo comprobar los metros y usos imputados y qué puede hacer si los datos son erróneos.",
    publishedAt: "2027-01-02",
    updatedAt: "2027-01-02",
    tiempoLectura: "6 min",
    resumen:
      "La regularización catastral sirvió para incorporar a Catastro construcciones, ampliaciones y cambios de uso que no se habían declarado. Llevaba una tasa de 60 euros por inmueble. La norma sigue en vigor, pero solo se aplica en los municipios y durante el período que fije una resolución publicada en el BOE. La última que hemos localizado amplió el plazo hasta el 31 de diciembre de 2018. Si ha recibido una carta hace poco, es probable que responda a otro procedimiento.",
    sintomas: [
      "Conserva una carta antigua con una propuesta de regularización y una tasa de 60 euros.",
      "Catastro le atribuye una piscina, un almacén o una ampliación que no existe o mide menos.",
      "Ha recibido una notificación reciente y no sabe qué procedimiento se ha iniciado.",
      "El IBI subió después de una regularización que nadie revisó.",
    ],
    pasos: [
      {
        titulo: "1. Identificar el procedimiento y la fecha.",
        detalle:
          "Busque en la carta el nombre del procedimiento, el artículo citado y el día en que la recibió. La regularización cita la disposición adicional tercera de la Ley del Catastro Inmobiliario. La subsanación cita el artículo 18 y la inspección, los artículos 19 y 20.",
      },
      {
        titulo: "2. Comprobar los datos imputados.",
        detalle:
          "Compare la ficha anterior y la propuesta: superficie de cada planta, uso, año y croquis. Los fallos pueden estar en un porche contado como vivienda, un almacén con uso residencial, una construcción derruida o una superficie duplicada.",
      },
      {
        titulo: "3. Medir y reunir pruebas.",
        detalle:
          "Mida lo que existe y haga fotografías. Si discute la fecha de una obra, las ortofotos históricas, la licencia o el certificado final ayudan a situarla. Quien alega un dato distinto debe probarlo.",
      },
      {
        titulo: "4. Presentar alegaciones o recurso.",
        detalle:
          "Si el plazo sigue abierto, presente alegaciones con plano, medición y fotografías. Si ya hay acuerdo, puede interponer recurso de reposición o reclamación económico-administrativa en el plazo de un mes desde el día siguiente a la notificación.",
      },
      {
        titulo: "5. Revisar el IBI.",
        detalle:
          "Si Catastro corrige el dato, la posible devolución del IBI se pide aparte, al ayuntamiento o al organismo que lo gestiona. El derecho a solicitarla prescribe a los cuatro años.",
      },
    ],
    tabla: {
      titulo: "Qué procedimiento puede haber detrás de la carta.",
      cabeceras: ["Procedimiento.", "Cuándo se usa.", "Plazo para usted.", "Tasa de 60 euros."],
      filas: [
        [
          "Regularización (disposición adicional tercera).",
          "Falta de declaración, solo en municipios y períodos fijados en el BOE.",
          "15 días para alegar.",
          "Sí, por inmueble.",
        ],
        [
          "Declaración (artículo 13).",
          "Usted comunica una obra, un cambio de uso o una división.",
          "Dos meses desde el hecho.",
          "No.",
        ],
        [
          "Subsanación (artículo 18).",
          "Error que no procede de una declaración omitida.",
          "15 días para alegar.",
          "No.",
        ],
        [
          "Inspección (artículos 19 y 20).",
          "Comprobación de hechos no declarados o mal declarados.",
          "15 días para alegar frente al acta.",
          "No.",
        ],
      ],
    },
    secciones: [
      {
        titulo: "Qué sigue vigente de la regularización.",
        parrafos: [
          "La Ley 16/2012 creó el procedimiento y exigía publicar las resoluciones antes del 31 de diciembre de 2016. La Ley 6/2018 suprimió esa fecha límite. Por eso la disposición adicional tercera continúa en la ley, con su tasa y sus 15 días de alegaciones.",
          "Para usarla hace falta una resolución de la Dirección General del Catastro en el BOE. La de 9 de junio de 2014 incluyó Andújar y Baeza; la de 20 de diciembre de 2016, Linares y Úbeda. En el buscador del BOE no hemos encontrado ninguna posterior a la de 26 de junio de 2018.",
          "Si hoy le reclaman esos 60 euros, pida que le indiquen la resolución aplicable y confirme la autenticidad de la carta en la Gerencia antes de pagar.",
        ],
      },
      {
        titulo: "Qué puede estar tramitando Catastro ahora.",
        parrafos: [
          "Si usted presentó una declaración, la carta puede pedir un documento o comunicar el resultado. También puede proceder de datos remitidos por el notario, el Registro o el ayuntamiento, que la ley trata como comunicaciones.",
          "La subsanación corrige errores que no vienen de una obra sin declarar. La inspección comprueba si faltó una declaración o si fue inexacta. Sus efectos pueden remontarse a la fecha del hecho y puede abrirse después un procedimiento sancionador. Por eso importa saber cuál de las dos ha recibido.",
        ],
      },
      {
        titulo: "Si conserva una carta antigua.",
        parrafos: [
          "Cuando la carta era una propuesta y nadie alegó en 15 días, pasó a ser definitiva y se entendió notificada sin otra carta. Aun así, conviene revisar la ficha actual.",
        ],
        lista: [
          "Si hay un error material o de hecho, puede pedir su rectificación mientras no haya prescrito.",
          "Si la descripción no coincide con la realidad, puede comunicar la discrepancia con pruebas. La corrección surte efecto desde el día siguiente a la fecha en que Catastro tuvo constancia documentada.",
          "Si la resolución se notificó pasados seis meses desde la notificación del inicio o de la propuesta, el expediente pudo caducar. Conviene que lo valore un abogado.",
        ],
      },
      {
        titulo: "Cómo comprobar los metros y los usos.",
        parrafos: [
          "Trabaje construcción por construcción. La cifra total no permite saber dónde está el error.",
        ],
        lista: [
          "Haga una lista de lo que aparece en la ficha y localice cada elemento en el croquis.",
          "Mida el perímetro exterior de cada planta y anote las partes abiertas o sin cerrar.",
          "Compruebe si el uso anotado corresponde al real: vivienda, almacén, aparcamiento, deportivo o agrario.",
          "Revise el año de construcción y si una reforma se ha anotado como edificio nuevo.",
          "Confirme que no se han sumado construcciones de la parcela vecina.",
        ],
      },
      {
        titulo: "Lo que conviene saber antes de reclamar.",
        parrafos: [
          "Si la construcción existe y está bien medida, reclamar no evita el impuesto que corresponde. La regularización tenía efectos, en general, desde la fecha de la obra, con una regla distinta para las construcciones indispensables de fincas rústicas. Excluía las sanciones por no haber declarado.",
          "Una medición también puede descubrir metros que no constan. En ese caso el valor catastral puede subir y quizá deba presentar una declaración.",
          "En el escrito, señale el elemento erróneo, la cifra de Catastro, la que usted ha medido y el documento que lo acredita. Si hay varios errores, sepárelos. Así, aunque uno se rechace, los demás pueden estudiarse por su cuenta.",
        ],
      },
    ],
    documentacion: [
      "Carta completa, con el sobre o el justificante que acredite la fecha de recepción.",
      "Consulta descriptiva y gráfica actual y, si la conserva, la anterior.",
      "Escritura, licencia, certificado final de obra o planos.",
      "Medición, croquis acotado y fotografías de cada construcción.",
      "Recibos del IBI de los últimos cuatro años.",
    ],
    herramientas: [
      {
        nombre: "Detector de errores catastrales",
        href: "/herramientas/detector-errores-catastrales",
        descripcion: "Repase los datos de su inmueble antes de preparar las alegaciones.",
      },
      {
        nombre: "Ortofotos históricas",
        href: "/herramientas/ortofotos-historicas",
        descripcion: "Compare imágenes de distintos años para situar la fecha de una construcción.",
      },
    ],
    serviciosRelacionados: [
      "subsanacion-discrepancias-catastrales",
      "declaracion-catastral",
      "revision-valor-catastral-ibi",
    ],
    guiasRelacionadas: [
      "requerimiento-tramite-audiencia-catastro-15-dias",
      "catastro-mas-metros-reales-bajar-ibi",
      "declarar-obra-nueva-piscina-nave-catastro-icuc",
    ],
    faqs: [
      {
        question: "¿La tasa de 60 euros es una multa?",
        answer:
          "No. Es una tasa estatal ligada a ese procedimiento y se paga por inmueble. Las sanciones por no declarar son distintas.",
      },
      {
        question: "¿Siguen llegando estas cartas?",
        answer:
          "No nos consta ninguna resolución del BOE que mantenga abierto un período. La ley permite que se publique otra, así que conviene comprobarlo en cada caso.",
      },
      {
        question: "¿Pagar la tasa impide reclamar?",
        answer:
          "La disposición que regula la tasa no lo establece. Lo que limita la reclamación es el plazo de recurso, que consta en la notificación.",
      },
      {
        question: "¿La regularización legaliza la obra?",
        answer:
          "No. Catastro describe lo que existe a efectos fiscales. La situación urbanística se consulta en el ayuntamiento.",
      },
      {
        question: "¿Qué hago si tengo una obra sin declarar?",
        answer:
          "Preséntela mediante declaración catastral. El plazo es de dos meses desde que terminó, y declararla fuera de plazo puede dar lugar a sanción.",
      },
    ],
    fuentes: [
      {
        nombre: "Ley del Catastro Inmobiliario, disposición adicional tercera",
        href: "https://www.boe.es/buscar/act.php?id=BOE-A-2004-4163#datercera",
      },
      {
        nombre: "Resolución de 26 de junio de 2018, ampliación hasta el 31 de diciembre de 2018",
        href: "https://www.boe.es/diario_boe/txt.php?id=BOE-A-2018-8909",
      },
      {
        nombre: "Resolución de 9 de junio de 2014, municipios y período",
        href: "https://www.boe.es/diario_boe/txt.php?id=BOE-A-2014-6383",
      },
      {
        nombre: "Resolución de 20 de diciembre de 2016, municipios y período",
        href: "https://www.boe.es/diario_boe/txt.php?id=BOE-A-2016-12570",
      },
      {
        nombre: "Ley General Tributaria, artículos 66, 220, 223 y 235",
        href: "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23186",
      },
      {
        nombre: "Real Decreto 417/2006, artículos 24 y 28",
        href: "https://www.boe.es/buscar/act.php?id=BOE-A-2006-7264",
      },
    ],
  },
  {
    slug: "requerimiento-tramite-audiencia-catastro-15-dias",
    nombreCorto: "Requerimiento o audiencia de Catastro",
    title: "Requerimiento o trámite de audiencia de Catastro: plazos y alegaciones",
    description:
      "Cómo distinguir un requerimiento, un inicio de subsanación, una propuesta y una resolución de Catastro, qué plazo tiene en cada caso, cómo se cuentan los días y cómo preparar alegaciones técnicas.",
    publishedAt: "2027-01-02",
    updatedAt: "2027-01-02",
    tiempoLectura: "6 min",
    resumen:
      "No todas las cartas de Catastro piden lo mismo ni dan el mismo plazo. Un requerimiento solicita documentos. Una propuesta le dice qué dato se va a cambiar y le permite alegar, normalmente en 15 días. Una resolución ya decide y abre el plazo de recurso, que es de un mes. Antes de contestar hay que saber cuál tiene en la mano y qué día la recibió.",
    sintomas: [
      "La carta concede 10 o 15 días y no explica con claridad qué debe aportar.",
      "Catastro propone más metros, otro uso o un lindero distinto.",
      "Le avisan de un expediente iniciado por un vecino o por otra Administración.",
      "Ha recibido un acuerdo y no sabe si aún puede alegar o debe recurrir.",
    ],
    pasos: [
      {
        titulo: "1. Anotar la fecha de recepción.",
        detalle:
          "El plazo empieza al día siguiente de la notificación. Guarde el sobre, el aviso de Correos o el justificante electrónico. Rechazar la carta no detiene el plazo: la notificación se tiene por hecha.",
      },
      {
        titulo: "2. Identificar el trámite.",
        detalle:
          "Lea el encabezamiento y el último párrafo. Ahí suele constar si es requerimiento, inicio, propuesta, acta o resolución, y el plazo para contestar.",
      },
      {
        titulo: "3. Pedir el expediente.",
        detalle:
          "Durante la audiencia o las alegaciones puede ver el expediente y obtener copia. Revise el croquis, las fotografías y el documento que originó la actuación.",
      },
      {
        titulo: "4. Contrastar el dato sobre el terreno.",
        detalle:
          "Según lo que se discuta, habrá que medir la parcela, la construcción o ambas. El informe debe explicar el método, la fecha y la diferencia con la propuesta.",
      },
      {
        titulo: "5. Presentar y conservar el justificante.",
        detalle:
          "Cite el número de expediente y la referencia catastral. Aporte las pruebas en ese momento, porque después del trámite solo se admiten documentos que no pudieron presentarse antes.",
      },
    ],
    tabla: {
      titulo: "Plazos según la notificación.",
      cabeceras: ["Notificación.", "Qué pide o decide.", "Plazo.", "Si no responde."],
      filas: [
        [
          "Requerimiento de información.",
          "Datos o documentos.",
          "El que indique la carta, no inferior a 10 días.",
          "Puede haber sanción. Si se le pide corregir una declaración o solicitud suya, puede archivarse.",
        ],
        [
          "Inicio de subsanación.",
          "Avisa de una posible discrepancia.",
          "15 días para alegar.",
          "El expediente sigue hasta la resolución.",
        ],
        [
          "Propuesta de subsanación sin terceros afectados.",
          "Anticipa el cambio.",
          "15 días para alegar.",
          "Pasa a ser definitiva.",
        ],
        [
          "Propuesta derivada de una comunicación, sin terceros afectados.",
          "Anticipa el cambio a partir de datos del notario, el Registro u otra Administración.",
          "15 días para alegar.",
          "Pasa a ser definitiva.",
        ],
        [
          "Audiencia en declaraciones, comunicaciones, solicitudes o recursos.",
          "Muestra hechos o pruebas distintos de los presentados.",
          "10 días.",
          "Se resuelve con lo que conste.",
        ],
        [
          "Acta de inspección.",
          "Propone regularizar la descripción.",
          "15 días para alegar.",
          "Se incorpora la propuesta.",
        ],
        [
          "Resolución o acuerdo.",
          "Decide el expediente.",
          "Un mes para recurrir.",
          "El acuerdo queda firme.",
        ],
      ],
    },
    secciones: [
      {
        titulo: "En qué se diferencian los trámites.",
        parrafos: [
          "El requerimiento busca información. Conteste a lo que pide y, si no tiene un documento, explíquelo por escrito. No hace falta volver a entregar lo que ya presentó y está en poder de la Administración, pero conviene indicar cuándo lo aportó.",
          "El inicio de subsanación abre el expediente porque Catastro cree que la ficha no coincide con la realidad. Cuando no hay terceros afectados, puede empezar directamente con la propuesta de resolución. Es la carta que más atención exige: sin alegaciones en 15 días, se convierte en definitiva. No espere otra notificación. En las comunicaciones y en las actas de inspección, el acuerdo se entiende notificado al día siguiente de acabar los 15 días, y desde entonces corre el mes para recurrir. En la subsanación, actúe con la misma cautela.",
          "El trámite de audiencia permite revisar lo reunido antes de decidir. En una declaración o un recurso dura 10 días. Si recibe una propuesta derivada de una comunicación, son 15 y, si no alega, se convierte en definitiva. Debe atender al plazo impreso en su notificación y no al de un expediente ajeno.",
        ],
      },
      {
        titulo: "Cómo se cuentan los días.",
        parrafos: [
          "Cuando el plazo está en días y no se indica otra cosa, son hábiles. No cuentan sábados, domingos ni festivos. Si recibe la carta el lunes 11 de enero de 2027, los 15 días empiezan el martes 12 y terminan el lunes 1 de febrero, salvo que haya un festivo intermedio.",
          "El mes de recurso se cuenta de fecha a fecha. Con la misma notificación, termina el 11 de febrero. Si el último día es inhábil, pasa al siguiente hábil.",
        ],
      },
      {
        titulo: "Si necesita más tiempo.",
        parrafos: [
          "El reglamento tributario, que se aplica de forma supletoria, permite pedir una ampliación de hasta la mitad del plazo. Hay que solicitarla antes de los tres últimos días, justificar el motivo y no perjudicar a terceros. Solo se concede una vez. Sirve para contestar o alegar: no cuente con ella para el mes de recurso.",
          "Si presenta la solicitud a tiempo y no le notifican la denegación antes de que acabe el plazo, la ampliación se entiende concedida. Aun así, conviene adelantar las alegaciones que ya tenga preparadas y anunciar el informe pendiente.",
        ],
      },
      {
        titulo: "Qué debe contener una alegación técnica.",
        lista: [
          "El dato que se discute, con la cifra de Catastro y la que usted sostiene.",
          "La prueba de cada diferencia: medición, plano acotado, fotografía fechada o documento.",
          "La explicación del origen del error, si se conoce.",
          "Una petición concreta, por ejemplo, que el almacén deje de figurar como vivienda.",
        ],
        parrafos: [
          "Decir que el recibo es caro no corrige la ficha. Lo que se discute aquí es la descripción del inmueble. Si los datos de Catastro son correctos, el aumento del IBI puede ser procedente. Si la medición muestra más superficie, el valor puede subir.",
          "Si el cambio afecta a un lindero, tenga en cuenta que el vecino también puede ser parte en el expediente. Aporte los títulos de ambas fincas, si los tiene, y señale los mojones, muros o vallas que sirven de referencia. Si existe un acuerdo sobre el lindero, acompáñelo por escrito y con un plano.",
        ],
      },
      {
        titulo: "Si ya hay resolución.",
        parrafos: [
          "Puede presentar recurso de reposición ante el mismo órgano o acudir directamente al tribunal económico-administrativo. No se pueden tramitar los dos a la vez. La reclamación no suspende por sí sola la ejecución del acuerdo.",
          "El recurso de reposición se presenta primero, si se elige esa opción. Si pasa un mes sin respuesta, puede considerarlo desestimado y reclamar ante el tribunal.",
          "En la subsanación, la resolución debe notificarse en seis meses desde que le notificaron el inicio. Si se supera el plazo, el expediente caduca, aunque Catastro puede iniciar otro.",
        ],
      },
    ],
    documentacion: [
      "Notificación completa y justificante de la fecha de recepción.",
      "Escritura o nota simple del inmueble.",
      "Certificación catastral y copia del expediente.",
      "Informe técnico, medición y fotografías.",
      "Autorización de representación, si presenta el escrito otra persona.",
    ],
    herramientas: [
      {
        nombre: "Visor cartográfico catastral",
        href: "/herramientas/visor-catastral",
        descripcion: "Localice la parcela y compare el dibujo de Catastro con la ortofoto.",
      },
      {
        nombre: "Detector de errores catastrales",
        href: "/herramientas/detector-errores-catastrales",
        descripcion: "Ordene las diferencias que debe comprobar antes de alegar.",
      },
    ],
    serviciosRelacionados: [
      "subsanacion-discrepancias-catastrales",
      "certificado-de-superficie",
      "revision-valor-catastral-ibi",
    ],
    guiasRelacionadas: [
      "carta-regularizacion-catastral-tasa-60-euros",
      "vecino-mueve-linde-catastro-olivar-finca",
      "revisar-valor-catastral-recibo-ibi-jaen",
    ],
    faqs: [
      {
        question: "¿Los 15 días son hábiles o naturales?",
        answer:
          "Son hábiles, salvo que la notificación indique expresamente que son naturales por disponerlo una ley.",
      },
      {
        question: "¿Qué ocurre si no recogí la carta?",
        answer:
          "Tras los intentos de entrega, Catastro puede citarle mediante un anuncio en el BOE. Si no comparece en 15 días naturales, la notificación se entiende hecha.",
      },
      {
        question: "¿Puedo alegar sin técnico?",
        answer:
          "Sí. Puede presentar usted el escrito. Si se discuten superficies o linderos, una medición suele explicar mejor la diferencia.",
      },
      {
        question: "¿Me pueden sancionar por no contestar?",
        answer:
          "La ley considera infracción la resistencia o negativa a las actuaciones de Catastro, con multa general de 60 a 6.000 euros. No contestar a una propuesta es distinto: puede convertirse en definitiva sin otra carta y abrir el plazo de un mes para recurrir.",
      },
      {
        question: "¿Alegar paraliza el recibo del IBI?",
        answer:
          "No de forma automática. Si después se corrige el dato, puede pedir la devolución que proceda al organismo que gestiona el impuesto.",
      },
    ],
    fuentes: [
      {
        nombre: "Ley del Catastro Inmobiliario, artículos 12, 18, 20, 70 y 71",
        href: "https://www.boe.es/buscar/act.php?id=BOE-A-2004-4163",
      },
      {
        nombre: "Real Decreto 417/2006, artículos 26 y 57",
        href: "https://www.boe.es/buscar/act.php?id=BOE-A-2006-7264",
      },
      {
        nombre: "Ley General Tributaria, artículos 99, 111, 112, 222, 223 y 235",
        href: "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23186",
      },
      {
        nombre: "Real Decreto 1065/2007, artículos 55, 91 y 96",
        href: "https://www.boe.es/buscar/act.php?id=BOE-A-2007-15984",
      },
      {
        nombre: "Ley 39/2015, artículo 30, cómputo de plazos",
        href: "https://www.boe.es/buscar/act.php?id=BOE-A-2015-10565#a30",
      },
    ],
  },
  {
    slug: "notario-registro-piden-gml-ivga-herencia-compraventa",
    nombreCorto: "Me piden GML e IVGA en la notaría",
    title: "El notario o el Registro me pide un GML con IVGA: cuándo es obligatorio",
    description:
      "Cuándo es obligatorio aportar un archivo GML y un informe de validación gráfica en una herencia o compraventa, cuándo basta la certificación catastral y cómo organizarlo sin retrasar la firma.",
    publishedAt: "2027-01-02",
    updatedAt: "2027-01-02",
    tiempoLectura: "6 min",
    resumen:
      "Vender o heredar una finca ya inscrita, sin modificarla, no obliga en general a presentar un GML. La representación gráfica georreferenciada es obligatoria cuando la finca se inscribe por primera vez o cuando la operación cambia su forma, como al dividirla o agruparla. En esos casos puede bastar la certificación catastral si coincide con la finca. El GML propio hace falta cuando Catastro no refleja el resultado.",
    sintomas: [
      "La notaría ha pedido un GML o un IVGA y la firma está próxima.",
      "Los herederos quieren repartir una finca en varias partes.",
      "El Registro ha suspendido la inscripción por falta de representación gráfica.",
      "El comprador o el banco quieren que la finca quede coordinada con Catastro.",
      "El informe de validación ha salido negativo.",
    ],
    pasos: [
      {
        titulo: "1. Preguntar qué operación motiva la petición.",
        detalle:
          "Pida a la notaría o al Registro que indiquen el acto y el artículo. No es igual una simple transmisión que una segregación, una agrupación o una primera inscripción. Si hay nota de calificación, envíela completa.",
      },
      {
        titulo: "2. Comparar finca, escritura y Catastro.",
        detalle:
          "Revise la nota simple, la certificación catastral y los linderos reales. Si la parcela coincide con la finca, la propia certificación puede aportar la representación gráfica.",
      },
      {
        titulo: "3. Medir si Catastro no coincide.",
        detalle:
          "El técnico levanta los linderos, dibuja el resultado y prepara el GML en coordenadas oficiales. El archivo debe encajar con las parcelas colindantes.",
      },
      {
        titulo: "4. Solicitar el informe de validación.",
        detalle:
          "El IVGA se obtiene en la Sede Electrónica del Catastro. La norma prevé su envío en 24 horas. Si es negativo, hay que leer la causa antes de repetir el archivo.",
      },
      {
        titulo: "5. Remitir la documentación antes de la firma.",
        detalle:
          "Envíe a la notaría el GML, el informe con su código de verificación, el plano y las coordenadas. Conviene que confirme la descripción de la finca con el borrador de escritura delante.",
      },
    ],
    tabla: {
      titulo: "Cuándo se exige la representación gráfica.",
      cabeceras: ["Operación.", "¿Es obligatoria?", "Qué se aporta."],
      filas: [
        [
          "Compraventa o herencia de una finca inscrita, sin cambios.",
          "En general, no.",
          "Certificación catastral. La representación puede añadirse de forma voluntaria.",
        ],
        [
          "Herencia con división o segregación de la finca.",
          "Sí.",
          "Representación de las fincas resultantes y GML si Catastro aún no las recoge.",
        ],
        [
          "Agrupación o agregación.",
          "Sí.",
          "Certificación catastral si ya coincide. En otro caso, GML.",
        ],
        [
          "Inmatriculación de una finca no inscrita.",
          "Sí.",
          "Certificación catastral que coincida con el título.",
        ],
        [
          "Rectificación de superficie con representación alternativa.",
          "Sí, en esa vía.",
          "Certificación catastral, GML y motivo de la diferencia.",
        ],
      ],
    },
    secciones: [
      {
        titulo: "Lo que sí se incorpora en una transmisión corriente.",
        parrafos: [
          "La Ley del Catastro Inmobiliario prevé incorporar a la escritura la certificación catastral descriptiva y gráfica. El notario pregunta a los otorgantes si esa descripción corresponde a la realidad.",
          "Si declaran que hay una diferencia y la acreditan, el notario puede avisar a los colindantes afectados, que tienen 20 días para alegar. La nueva descripción puede recogerse en la misma escritura o en otra posterior. Esta posibilidad permite, si la notaría lo ve adecuado, firmar la transmisión y completar después la corrección.",
        ],
      },
      {
        titulo: "Herencia: depende de cómo se reparta.",
        parrafos: [
          "Si los herederos reciben la finca completa, aunque sea por cuotas, la finca no cambia de forma. En general no hay una operación que obligue a georreferenciarla.",
          "Si cada heredero se queda con un trozo, hay una división o una segregación. Entonces cada porción necesita su representación gráfica, y el conjunto debe respetar el perímetro de la finca de origen que figura en Catastro, salvo que también se tramite su rectificación.",
          "Si la finca nunca se inscribió, la descripción del título debe coincidir con la certificación catastral. Cuando Catastro está mal, suele ser necesario corregirlo antes de firmar. Conviene detectarlo al empezar la herencia, no en la última revisión del borrador.",
          "En una compraventa ocurre lo mismo: vender la finca entera no es igual que vender una parte. Para vender una parte hay que segregarla antes o en la misma escritura.",
        ],
      },
      {
        titulo: "El IVGA positivo no siempre es imprescindible.",
        parrafos: [
          "Un informe positivo indica que la delimitación cumple los requisitos técnicos para incorporarse a Catastro. No acredita la propiedad ni obliga a inscribir.",
          "Un informe negativo tampoco impide por sí solo la inscripción. La resolución conjunta de 2015 contempla que el registrador inscriba y haga constar que la representación no está validada por Catastro. La decisión corresponde al registrador, que debe comprobar la identidad de la finca y una posible invasión de fincas vecinas o dominio público.",
          "La diferencia práctica está en la coordinación. Con un informe negativo, la finca inscrita no queda coordinada con Catastro mientras no se resuelva el problema. Si el comprador o el banco han pedido esa coordinación, debe saberlo antes de firmar.",
        ],
      },
      {
        titulo: "Qué hacer si el informe es negativo.",
        parrafos: [
          "Lo primero es ver qué parcelas señala el informe. Puede haber un defecto de dibujo, un solape con el vecino, un camino afectado o un desplazamiento de la cartografía catastral.",
          "Un defecto de dibujo se corrige en el archivo. Un desplazamiento se justifica con un informe técnico. Si el lindero real difiere del catastral, habrá que valorar el procedimiento del artículo 199 de la Ley Hipotecaria, con notificación a los colindantes. Ese trámite lleva su propio plazo y debe contarse al fijar la fecha de la firma.",
        ],
      },
      {
        titulo: "Cómo evitar retrasos.",
        lista: [
          "Revise Catastro cuando acuerde la venta o empiece a preparar la herencia.",
          "Antes de dividir una finca rústica, consulte el título municipal que necesita y la superficie mínima.",
          "Hable con los colindantes si el lindero real difiere del catastral.",
          "No fije la fecha de firma hasta conocer el resultado de la medición.",
          "Si la fecha no puede moverse, pregunte al notario qué parte puede tramitarse después.",
        ],
      },
    ],
    documentacion: [
      "Nota simple actualizada y escritura anterior.",
      "Referencia catastral de todas las parcelas afectadas.",
      "Petición de la notaría o nota de calificación del Registro.",
      "Borrador de la escritura o del reparto entre herederos.",
      "Plano, DXF o GML anterior, si existe.",
    ],
    herramientas: [
      {
        nombre: "Generador GML de parcela",
        href: "/herramientas/conversor-gml",
        descripcion: "Convierta un archivo de coordenadas fiables al formato GML de Catastro.",
      },
      {
        nombre: "Visor cartográfico catastral",
        href: "/herramientas/visor-catastral",
        descripcion: "Compruebe si la parcela catastral se parece a la finca que va a transmitir.",
      },
    ],
    serviciosRelacionados: [
      "gml-parcela-catastral",
      "representacion-grafica-alternativa",
      "segregacion-de-fincas",
      "inmatriculacion-expediente-de-dominio",
    ],
    guiasRelacionadas: [
      "errores-validacion-gml-catastro-ivga",
      "diferencia-superficie-mayor-10-por-ciento-rectificar-cabida",
      "cambio-titularidad-catastro-herencia",
      "cambio-titularidad-catastro-compraventa",
    ],
    faqs: [
      {
        question: "¿Necesito un GML para vender mi casa o mi finca?",
        answer:
          "En general, no, si ya está inscrita y no cambia. Comprador y vendedor pueden acordar aportarlo para aclarar los linderos.",
      },
      {
        question: "¿Puede el Registro rechazar la herencia por no llevar GML?",
        answer:
          "Si la escritura divide o segrega la finca, puede suspender esa operación hasta que se aporte la representación. Si solo cambia el titular, pida que se concrete el motivo.",
      },
      {
        question: "¿Sirve la certificación catastral en lugar del GML?",
        answer:
          "Sí, cuando la parcela catastral se corresponde con la finca. Es la regla general de la Ley Hipotecaria.",
      },
      {
        question: "¿Quién firma el GML?",
        answer:
          "Si procede de una medición, el trabajo topográfico debe suscribirlo un técnico competente.",
      },
      {
        question: "¿Qué hago si me deniegan la inscripción?",
        answer:
          "La nota debe explicar los motivos y los recursos disponibles. A veces basta con aportar un documento. Otras veces hay que corregir la medición o recurrir.",
      },
    ],
    fuentes: [
      {
        nombre: "Ley Hipotecaria, artículos 9, 10, 19 bis, 199 y 205",
        href: "https://www.boe.es/buscar/act.php?id=BOE-A-1946-2453",
      },
      {
        nombre: "Ley del Catastro Inmobiliario, artículos 3 y 18",
        href: "https://www.boe.es/buscar/act.php?id=BOE-A-2004-4163",
      },
      {
        nombre: "Resolución conjunta de 26 de octubre de 2015, informe de validación",
        href: "https://www.boe.es/buscar/doc.php?id=BOE-A-2015-11655",
      },
    ],
  },
  {
    slug: "diferencia-superficie-mayor-10-por-ciento-rectificar-cabida",
    nombreCorto: "Diferencia de superficie mayor del 10 %",
    title: "Diferencia de superficie mayor del 10 %: cómo rectificar la cabida",
    description:
      "Qué procedimientos permiten rectificar la cabida cuando la diferencia supera el 10 % de la superficie inscrita: artículo 199 ante el Registro, artículo 201.1 ante notario, pruebas, colindantes y límites.",
    publishedAt: "2027-01-02",
    updatedAt: "2027-01-02",
    tiempoLectura: "6 min",
    resumen:
      "Cuando la finca mide más de un 10 % por encima o por debajo de lo inscrito, no puede usarse la rectificación sencilla del artículo 201.3 de la Ley Hipotecaria. Quedan dos procedimientos principales: el del artículo 199, ante el Registro, y el del artículo 201.1, ante notario. En ambos intervienen los colindantes y hay que demostrar que la finca es la misma. Ninguno sirve para añadir terreno ajeno.",
    sintomas: [
      "La medición supera en más de un 10 % la cabida que consta en la nota simple.",
      "La finca inscrita mide bastante menos que la parcela catastral.",
      "El Registro ha rechazado una rectificación por superar los límites del artículo 201.3.",
      "La escritura usa fanegas, cuerdas o una superficie aproximada.",
    ],
    pasos: [
      {
        titulo: "1. Calcular la diferencia sobre la cabida inscrita.",
        detalle:
          "El porcentaje se calcula sobre la superficie del Registro, no sobre la de Catastro. Por ejemplo, si constan 10.000 m² y la medición da 11.500 m², la diferencia es del 15 %.",
      },
      {
        titulo: "2. Estudiar el historial de la finca.",
        detalle:
          "Hay que revisar segregaciones, agrupaciones y rectificaciones anteriores. Si una segregación fijó la superficie con exactitud, será más difícil sostener que aquel dato era erróneo.",
      },
      {
        titulo: "3. Medir los linderos originales.",
        detalle:
          "La medición debe seguir los límites que describe el título. Mojones, muros, caminos y fotografías antiguas ayudan a comprobar que no se han desplazado.",
      },
      {
        titulo: "4. Comparar el resultado con Catastro.",
        detalle:
          "Si la parcela catastral coincide, se usa su certificación. Si no coincide, se acompaña una representación gráfica alternativa en GML.",
      },
      {
        titulo: "5. Elegir la vía y avisar a los vecinos.",
        detalle:
          "La elección depende de la documentación, de Catastro y de la relación con los colindantes. Hablar con ellos antes permite resolver dudas que después pueden convertirse en oposición.",
      },
    ],
    tabla: {
      titulo: "Qué vía corresponde según la diferencia.",
      cabeceras: ["Vía.", "Diferencia.", "Ante quién.", "Condición principal."],
      filas: [
        [
          "Artículo 201.3 b).",
          "Hasta el 5 %.",
          "Registro, sin expediente.",
          "Que el registrador no tenga dudas sobre la modificación.",
        ],
        [
          "Artículo 201.3 a).",
          "Hasta el 10 %.",
          "Registro, sin expediente.",
          "Certificación catastral y plena coincidencia entre parcela y finca.",
        ],
        [
          "Artículo 199.",
          "Sin porcentaje máximo.",
          "Registro.",
          "Representación gráfica y notificación a colindantes.",
        ],
        [
          "Artículo 201.1.",
          "Sin porcentaje máximo.",
          "Notario y, después, Registro.",
          "Que la diferencia se deba solo a errores descriptivos.",
        ],
      ],
    },
    secciones: [
      {
        titulo: "Artículo 199: procedimiento ante el Registro.",
        parrafos: [
          "Lo solicita el titular registral. Si Catastro describe bien la finca, aporta la certificación catastral. Si no, añade la representación alternativa.",
          "El registrador notifica a los titulares de las fincas colindantes afectadas, que tienen 20 días para alegar. Después decide de forma motivada. Debe denegar la inscripción si la representación coincide, en todo o en parte, con otra base gráfica inscrita o con dominio público.",
          "Si se inscribe, la cabida pasa a ser la de la representación gráfica. Esta vía permite dejar inscritos a la vez la superficie y el contorno.",
        ],
      },
      {
        titulo: "Artículo 201.1: expediente ante notario.",
        parrafos: [
          "Puede promoverlo el titular de toda la finca, de una cuota o de otro derecho real. Debe aportar la descripción registral, la actualizada, la certificación catastral y los datos de los colindantes que conozca.",
          "También asegura, bajo su responsabilidad, que la diferencia se debe a errores descriptivos y no a una compra, una cesión u otro cambio sin inscribir. No se admite para pisos ni edificaciones, ni para fincas resultantes de ciertos expedientes administrativos, como una expropiación.",
        ],
      },
      {
        titulo: "Cómo elegir entre las dos vías.",
        parrafos: [
          "El artículo 199 suele encajar cuando se quiere inscribir la representación gráfica y los linderos están claros. Puede pedirse junto con una escritura o como operación independiente.",
          "El artículo 201.1 se tramita en la notaría y termina también con la calificación del registrador. Los interesados disponen de un mes para presentar alegaciones y pruebas. Puede convenir cuando, además de la superficie, hay que actualizar linderos y reunir documentos de varios interesados. La notaría debe confirmar si es competente por la situación de la finca.",
          "En los dos casos la medición y el informe son parecidos. Cambian el procedimiento y quién dirige la tramitación. Si el Registro ya ha expresado dudas en una nota, hay que responder a ellas con datos antes de repetir la solicitud por cualquiera de las dos vías.",
        ],
      },
      {
        titulo: "Cuándo no hay un exceso de cabida.",
        parrafos: [
          "La rectificación corrige una medida mal descrita dentro de los mismos linderos. No incorpora una franja comprada al vecino, un camino ni una parcela sin inscribir. La Dirección General de Seguridad Jurídica y Fe Pública lo recuerda en su resolución de 17 de marzo de 2026: para una superficie colindante adicional, el cauce es su inmatriculación y posterior agrupación.",
          "Por eso el informe no debe limitarse a dar una cifra. Tiene que explicar de dónde salió la medida antigua, qué linderos se han seguido y por qué la diferencia no procede de una ocupación posterior. Si una parte del terreno tiene otro origen, se trata aparte.",
          "Los artículos 199 y 201.1 no fijan un porcentaje máximo. Aun así, esa resolución confirmó la denegación y advierte de que una diferencia grande puede ser indicio de una operación no documentada. Lo que debe quedar clara es la identidad de la finca.",
        ],
      },
      {
        titulo: "Efectos en Catastro y en los impuestos.",
        parrafos: [
          "Rectificar el Registro y corregir Catastro son trámites distintos, aunque se comuniquen. Si Catastro tiene menos superficie que la real, su corrección puede aumentar el valor catastral y el IBI. Conviene conocerlo antes de empezar.",
          "Si se inscribe una representación alternativa, el Registro la comunica a Catastro para que incorpore la rectificación que corresponda. La finca queda coordinada cuando Catastro practica la alteración y el registrador lo hace constar. Hasta entonces pueden convivir dos superficies distintas.",
        ],
      },
    ],
    documentacion: [
      "Nota simple y, si hay segregaciones antiguas, certificación del historial registral.",
      "Escritura actual y títulos anteriores.",
      "Certificación catastral de la finca y datos de los colindantes.",
      "Plano topográfico, listado de coordenadas y archivo GML.",
      "Informe que explique el origen de la diferencia y la identidad de la finca.",
    ],
    herramientas: [
      {
        nombre: "Conversor de cuerdas, fanegas y celemines a m²",
        href: "/herramientas/conversor-medidas-agrarias",
        descripcion: "Convierta la cabida antigua y calcule la diferencia con la superficie medida.",
      },
      {
        nombre: "Ortofotos históricas",
        href: "/herramientas/ortofotos-historicas",
        descripcion: "Observe si los linderos visibles han cambiado con los años.",
      },
      {
        nombre: "Generador GML de parcela",
        href: "/herramientas/conversor-gml",
        descripcion: "Prepare el archivo de la parcela a partir de coordenadas fiables.",
      },
    ],
    serviciosRelacionados: [
      "rectificacion-de-cabida",
      "medicion-de-fincas",
      "representacion-grafica-alternativa",
      "deslinde-y-amojonamiento",
    ],
    guiasRelacionadas: [
      "diferencia-metros-escritura-catastro-registro",
      "notario-registro-piden-gml-ivga-herencia-compraventa",
      "vecino-mueve-linde-catastro-olivar-finca",
    ],
    faqs: [
      {
        question: "¿Existe un porcentaje máximo para rectificar?",
        answer:
          "En los artículos 199 y 201.1 no se fija. Una diferencia grande exige explicar mejor por qué los linderos son los mismos.",
      },
      {
        question: "¿También se aplica si la finca mide menos?",
        answer:
          "Sí. La ley habla de diferencias de cabida, y el defecto también puede rectificarse. Hay que comprobar que no se deba a una venta, una expropiación o una ocupación.",
      },
      {
        question: "¿Qué ocurre si un vecino se opone?",
        answer:
          "En el artículo 199, la mera oposición de quien no acredite ser titular registral no obliga a denegar. El registrador valora las alegaciones. Si aprecia una posible invasión de una finca inscrita, puede ser necesario un deslinde o el consentimiento del afectado.",
      },
      {
        question: "¿Basta con una certificación de Catastro?",
        answer:
          "Puede servir en el artículo 199 si la parcela coincide con la finca. Por encima del 10 % no permite usar la vía directa del artículo 201.3.",
      },
      {
        question: "¿Me aseguran la inscripción si presento una medición?",
        answer:
          "No. La medición acredita dimensiones y posición. El registrador debe comprobar además la identidad de la finca y los derechos de terceros.",
      },
    ],
    fuentes: [
      {
        nombre: "Ley Hipotecaria, artículo 199",
        href: "https://www.boe.es/buscar/act.php?id=BOE-A-1946-2453#a199",
      },
      {
        nombre: "Ley Hipotecaria, artículos 201 y 203",
        href: "https://www.boe.es/buscar/act.php?id=BOE-A-1946-2453#a201",
      },
      {
        nombre: "Resolución de 17 de marzo de 2026 de la Dirección General de Seguridad Jurídica y Fe Pública",
        href: "https://www.boe.es/diario_boe/txt.php?id=BOE-A-2026-14294",
      },
    ],
  },
];
