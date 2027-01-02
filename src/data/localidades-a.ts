import type { Localidad } from "./localidades-tipos";

export const LOCALIDADES_A: readonly Localidad[] = [
  {
    slug: "andujar",
    nombre: "Andújar",
    title: "Topografía y Catastro en Andújar: fincas, GML e IBI",
    description:
      "Medición de fincas, GML, deslindes y correcciones en Catastro en Andújar. Despacho en la Calle Nueva, para olivar, parcelas de vega y fincas forestales de Sierra Morena.",
    intro: [
      "Nuestro despacho está en Andújar, en la Calle Nueva, n.º 5. Si tiene una finca en el término, puede traernos la escritura y el recibo del IBI y revisarlos con nosotros antes de encargar nada.",
      "El término reúne terrenos muy distintos: las tierras llanas junto al Guadalquivir, el olivar y las fincas de monte de Sierra Morena. Cada uno se mide de una manera y da problemas diferentes en Catastro y en el Registro. Los trabajos los dirige Alberto Álvarez Utrera, ingeniero técnico forestal, colegiado n.º 4468 en el COITF.",
    ],
    secciones: [
      {
        titulo: "Parcelas de vega junto al Guadalquivir.",
        parrafos: [
          "En la vega, los límites suelen apoyarse en acequias, caminos de servicio o en la propia ribera. Son referencias que cambian. Una acequia entubada o un camino desplazado bastan para que la parcela dibujada en Catastro deje de coincidir con la que se cultiva.",
          "Cuando la finca linda con el río o con un arroyo, hay que tener en cuenta el dominio público hidráulico. El Registro no inscribe una delimitación que lo invada. Por eso estudiamos ese lindero antes de preparar el GML, y no después de recibir una calificación negativa. Si la finca está en una zona que pueda inundarse, le indicamos cuándo conviene un estudio hidrológico aparte.",
        ],
      },
      {
        titulo: "Fincas forestales en Sierra Morena.",
        parrafos: [
          "Una finca de sierra no se mide como una parcela de regadío. El arbolado reduce la recepción de la señal GNSS, hay tramos de difícil acceso y los mojones pueden estar ocultos por el matorral. Planificamos el recorrido con la ortofotografía y combinamos métodos de medición donde hace falta.",
          "Parte del término municipal pertenece al Parque Natural Sierra de Andújar. Antes de vallar, abrir un camino o construir conviene consultar qué autorizaciones exige ese espacio protegido. También comprobamos si la finca linda con montes públicos o vías pecuarias, porque su deslinde corresponde a la Administración.",
        ],
        lista: [
          "Medición de perímetros y de superficies arboladas.",
          "Comprobación de los cultivos y aprovechamientos que Catastro asigna a cada subparcela.",
          "Planos para la ordenación del monte o el plan técnico de caza.",
        ],
      },
      {
        titulo: "Lindes entre olivares.",
        parrafos: [
          "En muchos olivares, la linde se reconoce por la última hilada de olivos. Ese criterio falla cuando se arranca y se vuelve a plantar con otro marco, o cuando el vecino labra unos metros de más durante años.",
          "Para saber por dónde va el límite comparamos los títulos de las dos fincas, las fotografías aéreas antiguas y los restos que quedan en el terreno. Si ambos propietarios están conformes, señalamos la linde con mojones y levantamos un acta con su plano. Si no hay acuerdo, el mismo trabajo sirve de base para un informe pericial.",
        ],
      },
      {
        titulo: "La escritura dice unos metros y la finca tiene otros.",
        parrafos: [
          "Es frecuente en escrituras que expresan la superficie en fanegas, celemines o cuerdas. La conversión a hectáreas puede arrastrar un error antiguo, así que medimos la finca en lugar de ajustar las cuentas.",
          "Si los límites siguen siendo los mismos y solo está mal la superficie, puede rectificarse la cabida. Cuando la diferencia supera el 10 % de lo inscrito, o el 5 % si la parcela catastral no coincide plenamente con la finca, hay que acudir al procedimiento del artículo 199 de la Ley Hipotecaria o al expediente notarial del artículo 201.1. Si el terreno de más procede de una compra al vecino que no se escrituró, la solución es otra y se lo diremos al principio.",
        ],
      },
      {
        titulo: "Revisar lo que Catastro dice de su inmueble.",
        parrafos: [
          "La última valoración colectiva de Andújar es de 2011. Un dato equivocado en la ficha del inmueble se mantiene en los recibos posteriores hasta que alguien lo corrige.",
          "En suelo urbano revisamos los metros construidos, el uso y la antigüedad. En rústica miramos el cultivo de cada subparcela: un regadío que ya no existe o un monte clasificado como labor modifican el valor. Si el cambio se debe a una obra o a una nueva plantación que usted no comunicó, lo que toca es declararlo, no pedir una subsanación.",
        ],
      },
      {
        titulo: "Cómo empezar.",
        lista: [
          "Envíenos la referencia catastral y la nota simple, si la tiene.",
          "Cuéntenos para qué necesita el trabajo: una venta, un reparto, una obra o una duda con el vecino.",
          "Revisamos la documentación y le proponemos un alcance por escrito.",
          "Si acepta el presupuesto, acordamos con usted la visita a la finca.",
        ],
      },
    ],
    faqs: [
      {
        question: "¿Puedo llevar la documentación al despacho de Andújar?",
        answer:
          "Sí. Estamos en la Calle Nueva, n.º 5. Llámenos antes para acordar la hora, porque parte del trabajo se hace en campo.",
      },
      {
        question: "¿Miden fincas de sierra con mucha pendiente?",
        answer:
          "Sí. La superficie que se inscribe es la proyectada sobre el plano horizontal, no la que resulta de medir sobre la ladera. Conviene recordarlo cuando se compara la medición con datos antiguos.",
      },
      {
        question: "¿Qué ocurre si un camino público atraviesa mi finca?",
        answer:
          "El camino no forma parte de su propiedad y debe quedar excluido de la representación gráfica. Consultamos la cartografía y los datos municipales disponibles para situarlo.",
      },
      {
        question: "¿Necesito medir si solo quiero cambiar el titular en Catastro?",
        answer:
          "Normalmente no. El cambio de titular se tramita con el documento de adquisición. La medición interesa si, además, la superficie o los linderos están mal.",
      },
    ],
    servicios: [
      "medicion-de-fincas",
      "deslinde-y-amojonamiento",
      "rectificacion-de-cabida",
      "gml-parcela-catastral",
      "ordenacion-de-montes",
      "subsanacion-discrepancias-catastrales",
    ],
    guias: [
      "vecino-mueve-linde-catastro-olivar-finca",
      "diferencia-metros-escritura-catastro-registro",
    ],
  },
  {
    slug: "jaen",
    nombre: "Jaén",
    title: "Técnico catastral en Jaén capital: pisos, naves y parcelas",
    description:
      "Revisión de metros y valor catastral de pisos, locales y naves en Jaén capital. Medición de huertas y olivar periurbano, GML para notaría y documentación técnica para herencias.",
    intro: [
      "En Jaén capital, la consulta puede empezar por un recibo del IBI con más metros de los que tiene el piso, por un local que cambió de uso o por una herencia con varios inmuebles. Atendemos estos encargos desde Andújar y nos desplazamos a la ciudad para medir.",
      "Un piso y una huerta de las afueras no siguen el mismo camino. En el primero se discuten superficies construidas, elementos comunes y antigüedad. En la segunda hay que resolver linderos, accesos y, en ocasiones, construcciones que nunca llegaron al Registro.",
    ],
    secciones: [
      {
        titulo: "Pisos: por qué Catastro refleja más metros que su escritura.",
        parrafos: [
          "Catastro trabaja con superficie construida e incluye la parte de los elementos comunes que corresponde al piso. La escritura puede dar metros útiles, construidos o ambos. Comparar las dos cifras sin más lleva a conclusiones equivocadas.",
          "Primero descomponemos la superficie catastral y luego medimos la vivienda. Así se ve si hay un error, por ejemplo una terraza computada como espacio cerrado o un trastero asignado a quien no es su dueño. Si las cifras son correctas, se lo explicamos y no presentamos nada.",
        ],
      },
      {
        titulo: "Locales comerciales y cambios de uso.",
        parrafos: [
          "Un local puede haberse dividido, unido al contiguo o convertido en vivienda sin que Catastro lo sepa. Esas alteraciones se declaran. Antes hay que comprobar en el Ayuntamiento si la obra y el nuevo uso contaban con el título urbanístico necesario.",
          "También sucede lo contrario: el inmueble sigue igual desde su construcción y es la ficha la que le atribuye un uso que nunca tuvo. Ahí sí cabe pedir la subsanación, con planos, fotografías y documentos que lo acrediten.",
        ],
      },
      {
        titulo: "Herencias con inmuebles en la capital.",
        parrafos: [
          "En una herencia pueden aparecer un piso bien inscrito, una plaza de garaje a nombre del abuelo y una parcela de la que nadie conoce los linderos. Ordenar esa información antes de ir a la notaría evita volver a firmar.",
          "Preparamos una relación de cada bien con sus datos registrales y catastrales y señalamos lo que no concuerda.",
        ],
        lista: [
          "Identificación de la parcela catastral que corresponde a cada finca del título.",
          "Medición de los inmuebles que se van a dividir o adjudicar por partes.",
          "Propuesta de división con superficies, si el planeamiento la permite.",
          "Archivo GML de las fincas resultantes y su informe de validación.",
        ],
      },
      {
        titulo: "Huertas, casas de campo y olivar periurbano.",
        parrafos: [
          "Alrededor de la ciudad hay zonas de huerta y de segunda residencia, como el entorno de Puente de la Sierra o Puente Jontoya, donde puede haber parcelas pequeñas y accesos compartidos. En ellas, un desplazamiento de un metro en el mapa puede dejar una valla o una caseta en la finca de al lado.",
          "Si va a comprar en estas zonas, pida la situación urbanística por escrito. Tener referencia catastral y pagar IBI no acredita que una vivienda sea legal. Nosotros medimos el terreno y situamos lo construido; la posibilidad de regularizarlo depende del planeamiento y del Ayuntamiento.",
          "En el olivar próximo al casco conviene verificar además la clasificación del suelo, porque de ella dependen la valoración y las opciones de segregar.",
        ],
      },
      {
        titulo: "Naves y suelo industrial.",
        parrafos: [
          "En una nave de polígono interesa separar la planta de producción, las oficinas, los altillos y el patio. Cada parte puede tener una tipología distinta en la valoración catastral. Un altillo desmontado o una marquesina contada como superficie cerrada alteran el resultado.",
          "Para inscribir una ampliación hacen falta las coordenadas de la huella edificada. Las obtenemos en campo y tramitamos el informe catastral de ubicación de las construcciones.",
        ],
      },
      {
        titulo: "El valor catastral de la ciudad.",
        parrafos: [
          "La última valoración colectiva de carácter general en Jaén es de 1997. Desde entonces, una vivienda puede haber pasado por reformas, divisiones o cambios de dueño. Revisamos si la ficha recoge el estado actual y qué efecto tendría corregirla, incluido el riesgo de que el valor suba.",
          "Si ha recibido una notificación de Catastro, envíenosla completa y con la fecha de entrega. El plazo para contestar o recurrir depende del tipo de acto y empieza a contar desde ese día.",
        ],
      },
    ],
    faqs: [
      {
        question: "¿Tienen oficina en Jaén capital?",
        answer:
          "No. Nuestra única oficina está en Andújar. Las mediciones se hacen en el inmueble y la documentación puede enviarse por correo electrónico o WhatsApp.",
      },
      {
        question: "¿Se puede corregir la superficie de un piso en el Registro?",
        answer:
          "Sí, aunque no mediante el expediente notarial de rectificación de cabida, que excluye los elementos de una división horizontal. Hay que rectificar el título, y puede ser necesaria la intervención de la comunidad de propietarios.",
      },
      {
        question: "¿Me devolverán el IBI si Catastro tenía metros de más?",
        answer:
          "Depende del caso. Una vez corregido el dato, se estudia si procede pedir la devolución de los ejercicios no prescritos ante el organismo que gestiona el impuesto.",
      },
      {
        question: "¿Necesito un GML para heredar un piso?",
        answer:
          "No para la simple adjudicación de un piso ya inscrito. El GML de parcela se refiere al suelo y se utiliza cuando se divide, agrupa o delimita un terreno.",
      },
      {
        question: "¿Pueden medir una vivienda alquilada?",
        answer:
          "Sí, siempre que el inquilino facilite la entrada. Le pedimos que acuerde con esa persona el día y la hora.",
      },
    ],
    servicios: [
      "revision-valor-catastral-ibi",
      "subsanacion-discrepancias-catastrales",
      "segregar-vivienda-unir-pisos",
      "declaracion-catastral",
      "cambio-titularidad-catastral",
      "informe-catastral-ubicacion-construcciones",
    ],
    guias: [
      "catastro-mas-metros-reales-bajar-ibi",
      "cambio-titularidad-catastro-herencia",
      "revisar-valor-catastral-recibo-ibi-jaen",
    ],
  },
  {
    slug: "linares",
    nombre: "Linares",
    title: "Topografía y Catastro en Linares: casas, naves y fincas",
    description:
      "Servicios de topografía y Catastro en Linares: casas antiguas del casco, naves industriales, terrenos con restos mineros y olivar. Medición, GML, obra nueva y subsanación.",
    intro: [
      "Linares creció con la minería del plomo y después con la industria. Ese pasado se nota en sus inmuebles: casas modificadas por varias generaciones, naves que han cambiado de actividad y fincas rústicas con pozos, escombreras o edificios mineros.",
      "Cuando se vende, se hereda o se reforma uno de estos inmuebles, los documentos pueden no coincidir entre sí. Comparamos la escritura, el Registro y Catastro con lo que existe sobre el terreno y preparamos la documentación técnica que falta. Salimos desde Andújar para cada visita.",
    ],
    secciones: [
      {
        titulo: "Casas antiguas del casco.",
        parrafos: [
          "Una casa entre medianeras puede tener un patio cubierto, una planta añadida o una habitación que se apoya sobre el inmueble contiguo. El plano catastral dibuja cada solar con líneas rectas, pero los muros no siempre las siguen.",
          "Medimos el interior y la fachada, calculamos el grosor de las medianeras y comprobamos a qué solar pertenece cada pieza. Con ese plano puede decidirse si hay que corregir Catastro, declarar una ampliación o escriturar una parte de la casa que no consta.",
        ],
      },
      {
        titulo: "Obra antigua sin escriturar.",
        parrafos: [
          "Hay viviendas cuya inscripción registral solo menciona un solar o una edificación más pequeña. Para inscribir lo construido se necesita describir la obra, acreditar su antigüedad y aportar las coordenadas del suelo que ocupa.",
          "Buscamos la fecha de terminación en Catastro, en la fotografía aérea histórica y en los documentos que conserve la familia. El certificado recoge lo que puede probarse. La inscripción no cambia la situación urbanística del edificio, que debe consultarse aparte.",
        ],
      },
      {
        titulo: "Terrenos con pasado minero.",
        parrafos: [
          "El antiguo distrito minero de Linares y La Carolina conserva casas de máquinas, chimeneas y otras instalaciones. En 2008 la Junta de Andalucía inscribió un conjunto de estos inmuebles en el Catálogo General del Patrimonio Histórico Andaluz. Si su finca contiene alguno, compruebe su protección antes de proyectar obras o demoliciones.",
          "Estas construcciones también pueden figurar en Catastro con un uso o un estado que no corresponde. Al medir la parcela situamos los edificios, los pozos visibles y las escombreras, y los reflejamos en el plano. La estabilidad del terreno y los posibles residuos requieren estudios específicos que no forman parte de una medición.",
          "La propiedad del suelo y los derechos mineros son cosas diferentes. Una concesión que aparezca en un plano viejo no demuestra quién es el dueño de la superficie.",
        ],
      },
      {
        titulo: "Naves y parcelas industriales.",
        parrafos: [
          "En suelo industrial, los cambios de empresa dejan huella: módulos unidos, patios ocupados, oficinas añadidas o parcelas divididas de hecho. Antes de vender o alquilar conviene saber si lo que se entrega coincide con lo inscrito. El trabajo incluye lo siguiente.",
        ],
        lista: [
          "Plano del estado actual con superficies por uso y planta.",
          "Situación de la nave respecto de los límites de la parcela.",
          "GML para agrupar o dividir, previa comprobación de las condiciones del planeamiento.",
          "Revisión de la tipología y la antigüedad que utiliza Catastro para valorarla.",
        ],
      },
      {
        titulo: "Olivar: plantaciones nuevas y repartos familiares.",
        parrafos: [
          "En un olivar tradicional, los pies pueden tener una posición irregular y la linde se deduce de ribazos o piedras. En una plantación intensiva las líneas son regulares y un error de replanteo se repite a lo largo de toda la calle. Si va a transformar la finca, marque primero los linderos y después los olivos.",
          "Cuando varios hermanos quieren repartirse la finca, medimos el conjunto y estudiamos lotes que tengan acceso. La división exige respetar la unidad mínima de cultivo y las normas urbanísticas, que verificamos para esa parcela concreta. Si no puede dividirse, los herederos pueden mantenerla en común o buscar otra forma de adjudicación.",
        ],
      },
      {
        titulo: "Cuando la notaría o el Registro piden un GML.",
        parrafos: [
          "El aviso suele llegar con la firma ya prevista. Lo primero es leer qué pide exactamente la notaría, porque una certificación catastral basta si la parcela coincide con la finca.",
          "Si no coincide, medimos, preparamos la representación alternativa y solicitamos la validación en la Sede del Catastro. Un resultado negativo señala un conflicto con la cartografía vigente. Obliga a buscar la causa, aunque por sí mismo no cierra la puerta del Registro.",
        ],
      },
    ],
    faqs: [
      {
        question: "¿Por qué mi casa aparece en Catastro con parte de la del vecino?",
        answer:
          "Puede deberse a un error de dibujo o a una pieza que se vendió sin reflejarlo en los planos. Hay que medir ambos lados de la medianera y revisar los títulos antes de pedir el cambio.",
      },
      {
        question: "¿Una nave cerrada sigue pagando IBI?",
        answer:
          "Sí. El impuesto grava la titularidad del inmueble, aunque no haya actividad. El estado de conservación puede influir en el valor de la construcción si se acredita un deterioro que Catastro no recoge.",
      },
      {
        question: "¿Se puede inscribir una vivienda antigua sin licencia?",
        answer:
          "La Ley del Suelo lo admite cuando ya no caben medidas que impliquen la demolición. Hay que probar la fecha de la obra y estudiar si el suelo tiene alguna protección.",
      },
      {
        question: "¿Hace falta avisar al vecino para medir mi finca?",
        answer:
          "No es obligatorio para medir desde su propiedad, pero lo recomendamos si va a tratarse la linde. Un colindante que ha visto los mojones entiende mejor el plano que recibirá después.",
      },
    ],
    servicios: [
      "levantamiento-topografico",
      "obra-nueva-antigua-certificado-antiguedad",
      "informe-catastral-ubicacion-construcciones",
      "representacion-grafica-alternativa",
      "segregacion-de-fincas",
      "subsanacion-discrepancias-catastrales",
    ],
    guias: [
      "declarar-obra-nueva-piscina-nave-catastro-icuc",
      "errores-validacion-gml-catastro-ivga",
    ],
  },
  {
    slug: "bailen",
    nombre: "Bailén",
    title: "Topografía y Catastro en Bailén: naves, IBI y fincas",
    description:
      "Revisión catastral de naves y fábricas en Bailén, con una valoración colectiva de 1995. Medición de suelo industrial, olivar y viñedo, GML, segregaciones y correcciones del IBI.",
    intro: [
      "Una fábrica de ladrillos no se parece a una nave de almacén. Tiene hornos, secaderos, cobertizos, patios de acopio y, a veces, terrenos de los que se extrajo arcilla. Catastro debe describir todo eso con tipologías generales, y de ahí pueden salir dudas sobre el recibo.",
      "En Bailén, la primera comprobación es sencilla: si lo que figura en la ficha existe, mide lo que dice y se usa como consta. También medimos olivares, viñas y parcelas urbanas. El despacho está en Andújar y acudimos al municipio para la toma de datos.",
    ],
    secciones: [
      {
        titulo: "Una valoración colectiva de 1995.",
        parrafos: [
          "Según los datos de la Dirección General del Catastro, la última valoración colectiva de carácter general de Bailén es de 1995. Que sea antigua no significa que esté mal ni da derecho a una rebaja. Sí aumenta la posibilidad de que el inmueble haya cambiado desde que se describió.",
          "El valor catastral parte de la ponencia municipal y de los datos de cada inmueble. Sobre la ponencia hay poco que discutir en un recibo ordinario. Los datos propios, en cambio, pueden comprobarse con una visita, un plano y fotografías.",
        ],
      },
      {
        titulo: "Qué revisamos en una instalación cerámica o una nave.",
        lista: [
          "Hornos, secaderos y cobertizos demolidos que siguen dados de alta.",
          "Cubiertas abiertas computadas como edificación cerrada.",
          "Patios y zonas de acopio que aparecen como superficie construida.",
          "Fechas de construcción que corresponden a otro edificio de la misma parcela.",
          "Partes sin actividad y con deterioro grave, cuyo estado deba documentarse.",
        ],
        parrafos: [
          "La revisión se recoge en un cuadro que compara cada construcción real con su registro catastral. Sirve para decidir si merece la pena actuar y en qué orden. Cuando la fábrica ocupa varias referencias catastrales, las estudiamos juntas, porque una misma nave puede estar repartida entre dos parcelas o contarse en ambas.",
        ],
      },
      {
        titulo: "Error de Catastro u obra sin comunicar.",
        parrafos: [
          "La respuesta determina el trámite. Si se derribó un secadero y nadie lo notificó, hay que presentar una declaración de demolición. Si Catastro dibujó desde el principio un edificio que no existía, procede la subsanación.",
          "En una misma fábrica pueden darse las dos situaciones a la vez. Las separamos por construcciones y fechas para que cada solicitud lleve sus pruebas. Revisar también puede sacar a la luz ampliaciones no declaradas, y el titular debe saberlo antes de presentar escritos.",
        ],
      },
      {
        titulo: "Dividir o agrupar suelo industrial.",
        parrafos: [
          "Una parcela grande puede interesar a varios compradores, y una empresa que crece puede necesitar unir la suya con la colindante. Ambas operaciones cambian la finca registral y la parcela catastral.",
          "Empezamos por consultar en el Ayuntamiento la parcela mínima, los accesos y la licencia necesaria. Luego medimos, dibujamos las fincas resultantes y generamos sus archivos GML. Hay que representar también el resto de la finca matriz, un olvido habitual que obliga a repetir el expediente.",
        ],
      },
      {
        titulo: "Olivar y viñedo en la misma explotación.",
        parrafos: [
          "Bailén mantiene viñedo junto al olivar. Si una parcela pasó de viña a olivos, o de secano a riego, Catastro puede conservar el cultivo anterior. El cambio se declara con un plano de las subparcelas y fotografías de la plantación.",
          "Al medir distinguimos la superficie de la parcela y la realmente plantada. La primera interesa al Registro. La segunda se utiliza en la gestión agraria, donde el SIGPAC y el registro vitícola tienen sus propias reglas. Modificar un dato en uno de esos sistemas no lo corrige en los demás.",
        ],
      },
      {
        titulo: "Lindes, caminos y fincas junto a antiguas extracciones.",
        parrafos: [
          "Donde se ha sacado arcilla, el relieve pudo cambiar y con él pudieron perderse mojones, ribazos y caminos. El talud actual no tiene por qué coincidir con el límite de la propiedad.",
          "Reconstruimos la posición de la linde con vuelos fotográficos anteriores, títulos y puntos que se mantienen estables. Después la replanteamos en presencia de los propietarios que quieran asistir. Si aceptan el resultado, queda recogido en un acta con coordenadas; si alguno lo discute, puede buscarse la avenencia en un deslinde ante notario, para fincas inscritas, o acudir al juzgado.",
        ],
      },
    ],
    faqs: [
      {
        question: "¿Pagaré menos IBI porque la valoración sea de 1995?",
        answer:
          "No por ese motivo. Para modificar el valor hay que demostrar que algún dato de su inmueble es incorrecto o declarar un cambio que se haya producido.",
      },
      {
        question: "¿Qué documentos preparo si quiero revisar una nave?",
        answer:
          "El recibo del IBI, los planos o licencias que conserve y las fechas aproximadas de ampliaciones y derribos. Si cambió de dueño, añada la escritura de compra.",
      },
      {
        question: "¿Pueden trabajar sin detener la producción?",
        answer:
          "En general, sí. Acordamos con la empresa el recorrido, las zonas restringidas y las medidas de seguridad. Lo que no pueda medirse ese día queda indicado en el plano.",
      },
      {
        question: "¿El SIGPAC sirve para demostrar dónde está mi linde?",
        answer:
          "No fija la propiedad. Es un sistema para la gestión de ayudas agrarias y puede orientar, pero una linde se estudia con los títulos, la cartografía y las señales del terreno.",
      },
      {
        question: "¿Puedo segregar una parte de mi viña para un hijo?",
        answer:
          "Depende de la superficie resultante, de la unidad mínima de cultivo aplicable y de las normas urbanísticas. Lo comprobamos antes de medir los lotes.",
      },
    ],
    servicios: [
      "revision-valor-catastral-ibi",
      "reduccion-ibi",
      "declaracion-catastral",
      "segregacion-de-fincas",
      "levantamiento-topografico",
      "deslinde-y-amojonamiento",
    ],
    guias: [
      "revisar-valor-catastral-recibo-ibi-jaen",
      "catastro-mas-metros-reales-bajar-ibi",
      "vecino-mueve-linde-catastro-olivar-finca",
    ],
  },
];
