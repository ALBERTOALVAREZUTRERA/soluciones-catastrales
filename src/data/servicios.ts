export interface Servicio {
  slug: string;
  /** Nombre corto, tal como lo busca el cliente. */
  nombre: string;
  title: string;
  description: string;
  intro: string;
  cuando: string[];
  incluye: string[];
  /** Apartados propios del servicio, con párrafos o lista. */
  secciones?: { titulo: string; parrafos?: string[]; lista?: string[] }[];
  /** Guías prácticas que desarrollan el servicio. */
  guias?: string[];
  /** Fecha de la última revisión del contenido (AAAA-MM-DD). */
  updatedAt?: string;
  /** Normativa oficial consultada. */
  fuentes?: { nombre: string; href: string }[];
  faqs: { question: string; answer: string }[];
  relacionados: string[];
}

export const SERVICIOS: readonly Servicio[] = [
  {
    slug: "levantamiento-topografico",
    nombre: "Levantamiento topográfico",
    title: "Levantamiento topográfico en Jaén y Andalucía",
    description:
      "Levantamientos topográficos en Jaén y provincia: fincas rústicas, solares y construcciones con GNSS y estación total. Plano georreferenciado, superficie y curvas de nivel. Pida presupuesto.",
    intro:
      "Un levantamiento topográfico es la medición precisa de un terreno y de lo que hay sobre él. El resultado es un plano fiel de la realidad, con coordenadas oficiales, que sirve de base para cualquier actuación posterior: una escritura, un proyecto, una licencia o una reclamación.",
    cuando: [
      "Antes de comprar, vender o heredar una finca cuya superficie no está clara.",
      "Para redactar un proyecto de obra, una nave o una vivienda.",
      "Cuando Catastro o el Registro no coinciden con la realidad.",
      "Para conocer desniveles, movimientos de tierra o cubicaciones.",
    ],
    incluye: [
      "Toma de datos en campo con GNSS de precisión y estación total.",
      "Plano planimétrico y, si se necesita, altimétrico con curvas de nivel.",
      "Coordenadas UTM ETRS89 y cálculo de superficies.",
      "Entrega en PDF firmado y en DXF.",
    ],
    secciones: [
      {
        titulo: "Levantamientos topográficos en la provincia de Jaén",
        parrafos: [
          "Tenemos el despacho en Andújar y trabajamos en toda la provincia de Jaén: olivares, fincas de sierra, solares y parcelas en núcleos urbanos. También nos desplazamos al resto de Andalucía, según el trabajo.",
          "Le atiende directamente el técnico que mide la finca y firma el plano. Si el trabajo termina en Catastro, en la notaría o en el Registro, preparamos también esa documentación.",
        ],
      },
      {
        titulo: "Cómo trabajamos",
        lista: [
          "Nos indica la referencia catastral y para qué necesita el plano.",
          "Revisamos la finca y le damos un presupuesto antes de desplazarnos.",
          "Medimos en campo, mejor con usted o con alguien que conozca los linderos.",
          "Calculamos la superficie y la comparamos con Catastro y con la escritura, si la aporta.",
          "Entregamos el plano firmado y le explicamos el resultado.",
        ],
      },
      {
        titulo: "De qué depende el precio",
        lista: [
          "Superficie y número de linderos.",
          "Relieve, vegetación y accesos.",
          "Nivel de detalle: solo linderos o también cotas y construcciones.",
          "Documentación posterior: GML, informe pericial o expediente.",
        ],
      },
    ],
    updatedAt: "2026-12-22",
    faqs: [
      {
        question: "¿Cuánto cuesta un levantamiento topográfico?",
        answer:
          "Depende de la superficie, del relieve, de la vegetación y del uso que se le vaya a dar. Con la referencia catastral podemos darle presupuesto cerrado antes de desplazarnos.",
      },
      {
        question: "¿Qué diferencia hay entre levantamiento planimétrico y altimétrico?",
        answer:
          "El planimétrico representa linderos y elementos en planta. El altimétrico añade las cotas y las curvas de nivel, necesarias para proyectos de obra y movimientos de tierra.",
      },
    ],
    relacionados: ["medicion-de-fincas", "plano-georreferenciado", "replanteo-topografico", "rectificacion-de-cabida"],
  },
  {
    slug: "medicion-de-fincas",
    nombre: "Medición de fincas",
    title: "Medición de fincas rústicas y urbanas",
    description:
      "Medimos su finca sobre el terreno y le entregamos la superficie real y el plano con coordenadas. Para compraventas, herencias, arrendamientos y comprobación de Catastro y escrituras.",
    intro:
      "Medir una finca es comprobar, sobre el terreno, cuánto mide realmente y por dónde van sus linderos. Es habitual que la superficie de la escritura, la del Catastro y la real sean tres cifras distintas; la medición es la única forma de saber cuál es la correcta.",
    cuando: [
      "Va a comprar o vender y quiere saber qué superficie se transmite.",
      "La escritura expresa la cabida en fanegas, cuerdas u otras medidas antiguas.",
      "Sospecha que Catastro le atribuye más o menos terreno del real.",
      "Hay que repartir una finca entre herederos.",
    ],
    incluye: [
      "Visita a la finca e identificación de los linderos.",
      "Medición con equipo GNSS de precisión centimétrica.",
      "Plano de la finca con superficie y coordenadas.",
      "Comparación con la superficie catastral y la del título.",
    ],
    faqs: [
      {
        question: "¿Sirve medir la finca con una aplicación del móvil o con el visor de Catastro?",
        answer:
          "Sirve como aproximación. No tiene validez ante notaría, Registro o Catastro, que exigen una medición realizada y firmada por técnico competente.",
      },
      {
        question: "¿Tiene que estar presente el vecino?",
        answer:
          "No es obligatorio, pero ayuda cuando el lindero no está materializado. Si luego se tramita una rectificación, los colindantes serán notificados por el Registro o la notaría.",
      },
    ],
    relacionados: ["certificado-de-superficie", "levantamiento-topografico", "deslinde-y-amojonamiento"],
  },
  {
    slug: "certificado-de-superficie",
    nombre: "Certificado de superficie",
    title: "Certificado de superficie de parcela o construcción",
    description:
      "Certificado técnico de la superficie real de una parcela, vivienda, nave o local, firmado por técnico. Para escrituras, herencias, arrendamientos, Catastro y entidades bancarias.",
    intro:
      "El certificado de superficie es el documento en el que un técnico acredita, tras medirlo, cuánto mide un terreno o una construcción. Se adjunta a escrituras y expedientes cuando la superficie que consta en los documentos no es fiable o no existe.",
    cuando: [
      "El notario pide acreditar la superficie real para una escritura.",
      "Se va a declarar una obra nueva o una ampliación.",
      "Hay discrepancia entre la superficie construida real y la catastral.",
      "Un contrato de arrendamiento o una tasación necesitan la superficie exacta.",
    ],
    incluye: [
      "Medición de la parcela o de la construcción, planta por planta.",
      "Plano acotado con las superficies útil y construida, según el caso.",
      "Certificado firmado con identificación catastral y registral del inmueble.",
      "Coordenadas georreferenciadas cuando el destino es Catastro o el Registro.",
    ],
    faqs: [
      {
        question: "¿Qué diferencia hay entre superficie útil y construida?",
        answer:
          "La construida incluye muros y elementos de la edificación; la útil es la que se puede pisar. Catastro y el Registro trabajan normalmente con la superficie construida.",
      },
      {
        question: "¿El certificado cambia por sí solo los metros de Catastro?",
        answer:
          "No. Es la prueba técnica que acompaña a la solicitud. La modificación la acuerda Catastro o la inscribe el Registro tras el procedimiento que corresponda.",
      },
    ],
    relacionados: ["medicion-de-fincas", "subsanacion-discrepancias-catastrales", "plano-georreferenciado"],
  },
  {
    slug: "plano-georreferenciado",
    nombre: "Plano georreferenciado",
    title: "Plano georreferenciado de finca o construcción",
    description:
      "Plano georreferenciado con coordenadas UTM ETRS89, firmado por técnico, para notaría, Registro de la Propiedad, ayuntamiento y Catastro. Entrega en PDF, DXF y GML.",
    intro:
      "Un plano georreferenciado sitúa la finca sobre el territorio mediante las coordenadas de cada uno de sus vértices. A diferencia de un croquis, permite ubicarla de forma inequívoca y compararla con la cartografía catastral, las fincas vecinas y el dominio público.",
    cuando: [
      "El notario o el registrador piden la representación gráfica de la finca.",
      "El ayuntamiento exige plano de situación y emplazamiento para una licencia.",
      "Se va a segregar, agrupar o dividir una finca.",
      "Hay que corregir superficie o linderos en Catastro o en el Registro.",
    ],
    incluye: [
      "Medición en campo enlazada con la red geodésica oficial.",
      "Plano a escala con listado de coordenadas de los vértices.",
      "Superposición con la cartografía catastral y la ortofotografía.",
      "Archivo GML cuando el plano se destina a una escritura.",
    ],
    faqs: [
      {
        question: "¿Qué sistema de coordenadas lleva el plano?",
        answer:
          "El oficial en la Península: ETRS89 en proyección UTM. La provincia de Jaén se encuentra en el huso 30.",
      },
      {
        question: "¿Es lo mismo un plano georreferenciado que un GML?",
        answer:
          "No. El plano es el documento gráfico y el GML es el archivo informático con esas mismas coordenadas en el formato que exige Catastro.",
      },
    ],
    relacionados: ["gml-parcela-catastral", "representacion-grafica-alternativa", "levantamiento-topografico"],
  },
  {
    slug: "representacion-grafica-alternativa",
    nombre: "Representación gráfica alternativa",
    title: "Representación gráfica alternativa a la catastral (RGA)",
    description:
      "Elaboramos la representación gráfica alternativa georreferenciada cuando Catastro no refleja la realidad de la finca: medición, GML, informe de validación e informe técnico para notaría y Registro.",
    intro:
      "La representación gráfica alternativa es la delimitación georreferenciada de una finca que se aporta al Registro de la Propiedad cuando la cartografía catastral no coincide con la realidad. La Ley 13/2015 la prevé para poder inscribir la finca con su geometría correcta.",
    cuando: [
      "La parcela catastral no coincide con los linderos reales de la finca.",
      "Segregaciones, agrupaciones, divisiones y agregaciones.",
      "Rectificaciones de superficie e inmatriculaciones.",
      "El registrador rechaza la certificación catastral por no corresponder con la finca.",
    ],
    incluye: [
      "Levantamiento topográfico de los linderos reales.",
      "Archivo GML de parcela en sistema ETRS89.",
      "Informe de Validación Gráfica Alternativa de la Sede del Catastro.",
      "Informe técnico que justifica la delimitación.",
    ],
    secciones: [
      {
        titulo: "Cuándo la admite la ley",
        parrafos: [
          "La base gráfica del Registro es la cartografía catastral. Por eso la regla general es aportar la certificación catastral descriptiva y gráfica. El artículo 10 de la Ley Hipotecaria solo permite una representación distinta en dos grupos de casos.",
        ],
        lista: [
          "Procedimientos para concordar el Registro con la realidad que la admiten expresamente, como el del artículo 199, cuando el titular manifiesta que Catastro no refleja su finca.",
          "Segregaciones, divisiones, agrupaciones, agregaciones, parcelaciones y deslindes judiciales que reordenan los terrenos.",
        ],
      },
      {
        titulo: "Qué requisitos debe cumplir",
        lista: [
          "Respetar el perímetro de la finca matriz o del conjunto de fincas que resulte de Catastro, salvo que se tramite la rectificación de ese perímetro.",
          "Precisar qué parte de cada parcela catastral queda afectada y cuál no.",
          "Estar georreferenciada en ETRS89 y entregarse en formato GML.",
          "Si procede de una medición, indicar la fecha, el método y las coordenadas, e ir suscrita por técnico competente.",
          "Cumplir los requisitos técnicos para incorporarse a Catastro, lo que se acredita con el informe de validación.",
        ],
      },
      {
        titulo: "Cómo se tramita en el Registro",
        parrafos: [
          "Cuando la finca no coincide con Catastro, se sigue el procedimiento del artículo 199.2. El registrador notifica a los titulares registrales y catastrales de las fincas colindantes afectadas, que disponen de veinte días para alegar.",
          "Después decide de forma motivada. Debe denegar la inscripción si la representación coincide, en todo o en parte, con otra base gráfica inscrita o con dominio público. La negativa puede recurrirse.",
          "Desde la inscripción, la superficie registral de la finca es la que resulta de la representación. El Registro la comunica a Catastro para que, en su caso, modifique su cartografía.",
        ],
      },
      {
        titulo: "El margen de tolerancia",
        parrafos: [
          "Desde 2020 existe un margen de tolerancia gráfica. Si la diferencia entre su medición y Catastro queda dentro de ese margen, se considera que hay identidad gráfica. Usted puede elegir entre aceptar la delimitación catastral, que simplifica el trámite, o pedir que se inscriba la suya, más precisa.",
          "Le indicamos en qué situación está antes de decidir, porque a veces no compensa iniciar un procedimiento por una diferencia mínima.",
        ],
      },
      {
        titulo: "Documentos necesarios",
        lista: [
          "Escritura y nota simple de la finca.",
          "Referencia catastral.",
          "Nota de calificación del registrador, si ya hubo una suspensión.",
          "Planos o mediciones anteriores.",
          "Datos de contacto de los colindantes y acuerdos sobre linderos, si existen.",
        ],
      },
      {
        titulo: "Errores habituales",
        lista: [
          "Usar la representación para incorporar terreno que pertenece a otra finca. El registrador puede rechazarla por encubrir una transmisión.",
          "Medir solo lo que indica el propietario, sin contrastar títulos, mojones ni ocupación.",
          "No explicar en el informe por qué Catastro está equivocado.",
          "No hablar antes con los vecinos. Una oposición documentada complica el expediente.",
        ],
      },
      {
        titulo: "Cómo trabajamos",
        lista: [
          "Estudiamos la escritura, la nota simple y la parcela catastral.",
          "Medimos los linderos en campo y recogemos mojones, muros y otros indicios.",
          "Dibujamos la finca y la comparamos con las parcelas vecinas.",
          "Generamos el GML, solicitamos el informe de validación y redactamos el informe técnico.",
        ],
      },
      {
        titulo: "De qué depende el precio",
        lista: [
          "Superficie, relieve y vegetación de la finca.",
          "Número de parcelas colindantes afectadas.",
          "Claridad de los linderos y de los títulos.",
          "Desplazamiento y documentos que pida la notaría o el Registro.",
        ],
      },
    ],
    guias: ["diferencia-metros-escritura-catastro-registro", "errores-validacion-gml-catastro-ivga"],
    updatedAt: "2027-01-02",
    fuentes: [
      { nombre: "Ley Hipotecaria, artículos 9, 10 y 199", href: "https://www.boe.es/buscar/act.php?id=BOE-A-1946-2453" },
      { nombre: "Resolución conjunta de 26 de octubre de 2015, requisitos de la representación gráfica alternativa", href: "https://www.boe.es/buscar/doc.php?id=BOE-A-2015-11655" },
      { nombre: "Resolución conjunta de 23 de septiembre de 2020, margen de tolerancia gráfica", href: "https://www.boe.es/buscar/act.php?id=BOE-A-2020-12111" },
    ],
    faqs: [
      {
        question: "¿Cuándo es obligatoria la representación gráfica alternativa?",
        answer:
          "Cuando la operación exige aportar la representación gráfica de la finca y la certificación catastral no refleja su realidad física.",
      },
      {
        question: "¿Qué ocurre si el informe de validación es negativo?",
        answer:
          "Suele indicar que la delimitación afecta a parcelas colindantes o a dominio público, aunque también puede deberse a un desplazamiento de la cartografía catastral. Hay que averiguar la causa y corregir la medición, justificar el desplazamiento o tramitar la rectificación que proceda. El resultado negativo impide la coordinación con Catastro, pero no supone por sí solo que se deniegue la inscripción.",
      },
      {
        question: "¿Necesito el consentimiento de los vecinos?",
        answer:
          "No es un requisito previo, pero se les notifica y pueden oponerse. La oposición de quien no acredite ser titular registral no obliga a denegar la inscripción. La de un colindante con finca inscrita pesa más y puede llevar a la denegación si genera dudas fundadas sobre el lindero. El registrador decide de forma motivada.",
      },
      {
        question: "¿Qué gano si la finca queda coordinada con Catastro?",
        answer:
          "La ley presume que la finca tiene la ubicación y la delimitación que figuran en la representación inscrita. Da más seguridad en una venta, en una herencia o frente a un conflicto de lindes.",
      },
      {
        question: "¿Cuánto tarda el procedimiento?",
        answer:
          "La medición y el informe de validación son la parte previa. En el Registro, los colindantes notificados tienen veinte días para alegar, y después resuelve el registrador. El tiempo total depende de las notificaciones y de si hay oposición.",
      },
    ],
    relacionados: ["gml-parcela-catastral", "plano-georreferenciado", "segregacion-de-fincas"],
  },
  {
    slug: "gml-parcela-catastral",
    nombre: "GML de parcela catastral",
    title: "Archivo GML de parcela catastral con informe de validación",
    description:
      "Generamos el archivo GML de parcela catastral a partir de una medición real y obtenemos el Informe de Validación Gráfica Alternativa (IVGA) que se aporta a la notaría y al Registro cuando la finca no coincide con Catastro o se divide.",
    intro:
      "El GML de parcela catastral es el archivo que contiene las coordenadas del perímetro de una finca en el formato oficial de Catastro. Es el soporte técnico de la representación gráfica que se incorpora a la escritura y al Registro.",
    cuando: [
      "Para inscribir una segregación, agrupación o división.",
      "En rectificaciones de cabida e inmatriculaciones.",
      "Cuando el notario solicita el informe de validación gráfica.",
      "Para coordinar la finca con Catastro.",
    ],
    incluye: [
      "Medición de la finca o comprobación de las coordenadas existentes.",
      "Archivo GML conforme al formato de la Sede Electrónica del Catastro.",
      "Informe de Validación Gráfica Alternativa con su código de verificación.",
      "Plano de la finca y listado de coordenadas.",
    ],
    secciones: [
      {
        titulo: "Qué contiene el archivo",
        parrafos: [
          "Un GML de parcela no es un plano ni un dibujo. Es un archivo de texto con las coordenadas de cada vértice del perímetro, la superficie y la identificación de la parcela. Catastro y Registro lo leen de forma automática, y por eso un error pequeño en la geometría basta para que lo rechacen.",
          "Las coordenadas deben estar en el sistema oficial ETRS89 con proyección UTM. En la provincia de Jaén corresponde el huso 30. Un archivo en otro sistema coloca la finca en un lugar equivocado.",
        ],
      },
      {
        titulo: "De dónde pueden salir las coordenadas",
        parrafos: [
          "La norma técnica de 2015 admite dos orígenes principales, con exigencias distintas.",
        ],
        lista: [
          "Levantamiento topográfico suscrito por técnico competente: el error máximo debe ser inferior a 25 cm, y el 85 % de los puntos no puede superar los 20 cm.",
          "Digitalización sobre la cartografía catastral: la precisión es de 20 cm en urbana y de 40 cm en rústica. Sirve cuando se respeta lo que ya dibuja Catastro, por ejemplo al dividir una parcela bien representada.",
        ],
      },
      {
        titulo: "Cómo trabajamos",
        lista: [
          "Revisamos la escritura, la nota simple y la parcela catastral.",
          "Medimos los linderos en campo, salvo que la operación permita partir de la cartografía catastral.",
          "Dibujamos la finca y comprobamos que no queden huecos ni solapes con las parcelas vecinas.",
          "Generamos el GML y solicitamos el informe de validación en la Sede del Catastro.",
          "Le entregamos el archivo, el informe, el plano y el listado de coordenadas, listos para la notaría.",
        ],
      },
      {
        titulo: "Qué significa el resultado del informe",
        parrafos: [
          "El Informe de Validación Gráfica Alternativa comprueba si la delimitación reúne los requisitos técnicos para incorporarse a Catastro. Si es positivo, la representación puede llegar a coordinarse con la cartografía catastral. Si es negativo o no se aporta, esa coordinación no es posible. El resultado negativo no impide por sí solo la inscripción, que decide el registrador.",
          "El informe no resuelve cuestiones de propiedad. Tampoco obliga al registrador a inscribir: este debe comprobar, además, que la representación corresponde a la finca inscrita y que no invade fincas vecinas ni dominio público.",
        ],
      },
      {
        titulo: "Documentos necesarios",
        lista: [
          "Referencia catastral de la finca.",
          "Escritura o nota simple.",
          "Plano o archivo DXF de una medición anterior, si existe.",
          "Licencia o declaración de innecesariedad, si va a segregar o dividir.",
          "Indicaciones de la notaría o nota de calificación del Registro, si las ha recibido.",
        ],
      },
      {
        titulo: "Errores habituales",
        lista: [
          "Polígonos sin cerrar, vértices repetidos o líneas que se cruzan.",
          "Huecos o solapes de pocos centímetros con las parcelas colindantes.",
          "Presentar solo la parte segregada y olvidar el resto de la finca matriz.",
          "Confundir el GML de parcela, que define el suelo, con el GML de edificio, que define la construcción.",
          "Ajustar el dibujo a la superficie de la escritura en lugar de a los linderos reales.",
        ],
      },
      {
        titulo: "De qué depende el precio",
        lista: [
          "Necesidad de medir en campo o posibilidad de usar la cartografía catastral.",
          "Superficie, relieve y vegetación.",
          "Número de fincas resultantes y de parcelas colindantes.",
          "Desplazamiento e informes que haya que añadir.",
        ],
      },
    ],
    guias: ["errores-validacion-gml-catastro-ivga", "diferencia-metros-escritura-catastro-registro"],
    updatedAt: "2027-01-02",
    fuentes: [
      { nombre: "Ley Hipotecaria, artículos 9, 10 y 199", href: "https://www.boe.es/buscar/act.php?id=BOE-A-1946-2453" },
      { nombre: "Resolución conjunta de 26 de octubre de 2015, requisitos de la representación gráfica alternativa", href: "https://www.boe.es/buscar/doc.php?id=BOE-A-2015-11655" },
      { nombre: "Resolución conjunta de 23 de septiembre de 2020, especificaciones técnicas complementarias", href: "https://www.boe.es/buscar/act.php?id=BOE-A-2020-12111" },
    ],
    faqs: [
      {
        question: "¿Puedo hacer yo el GML con una herramienta gratuita?",
        answer:
          "Puede prepararlo con nuestro conversor si dispone de coordenadas fiables. Si la finca no coincide con Catastro, la representación debe apoyarse en un trabajo topográfico suscrito por técnico competente.",
      },
      {
        question: "¿Cuánto tarda el informe de validación?",
        answer:
          "La norma prevé que la Sede del Catastro lo remita en 24 horas. El plazo real lo marca la medición previa de la finca.",
      },
      {
        question: "¿Sirve el GML que se descarga de Catastro?",
        answer:
          "Sirve si la parcela catastral coincide con su finca. En ese caso suele bastar la certificación catastral descriptiva y gráfica, sin elaborar un archivo nuevo.",
      },
      {
        question: "Ya tengo un GML y lo han rechazado. ¿Pueden revisarlo?",
        answer:
          "Sí. Envíenos el archivo y el informe o los errores que muestra la Sede. Comprobamos si es un defecto del dibujo, que se corrige pronto, o una diferencia real con las parcelas vecinas.",
      },
      {
        question: "¿Cuándo es obligatorio el GML?",
        answer:
          "Cuando hay que inscribir una operación que cambia el terreno, como una segregación, una división o una agrupación, y la certificación catastral no sirve por sí sola. Para inscribir una finca por primera vez se exige, como regla general, que la certificación catastral coincida con ella. En una compraventa o una herencia sin cambios en la finca no suele ser obligatorio.",
      },
    ],
    relacionados: ["representacion-grafica-alternativa", "informe-catastral-ubicacion-construcciones", "plano-georreferenciado"],
  },
  {
    slug: "informe-catastral-ubicacion-construcciones",
    nombre: "ICUC y GML de edificio",
    title: "Informe Catastral de Ubicación de las Construcciones (ICUC) y GML de edificio",
    description:
      "Obtenemos el Informe Catastral de Ubicación de las Construcciones y el GML de edificio con las coordenadas de la edificación, necesarios para inscribir una obra nueva.",
    intro:
      "El Informe Catastral de Ubicación de las Construcciones acredita, mediante coordenadas, la posición de una edificación dentro de su parcela. La Ley Hipotecaria exige identificar la porción de suelo ocupada por la construcción para inscribir una obra nueva.",
    cuando: [
      "Declaración de obra nueva terminada o en construcción.",
      "Obra nueva por antigüedad de edificaciones sin escriturar.",
      "Ampliaciones, piscinas, garajes o naves añadidas.",
      "Divisiones horizontales que requieren ubicar el edificio.",
    ],
    incluye: [
      "Medición de la huella de cada construcción.",
      "Archivo GML de edificio.",
      "Informe Catastral de Ubicación de las Construcciones de la Sede del Catastro.",
      "Comprobación de que la edificación queda dentro de la finca.",
    ],
    secciones: [
      {
        titulo: "Qué exige la ley",
        parrafos: [
          "El artículo 202 de la Ley Hipotecaria ordena que la porción de suelo ocupada por cualquier edificación, instalación o plantación quede identificada con sus coordenadas. Sin ellas, el Registro no puede inscribir la obra nueva.",
          "El Informe Catastral de Ubicación de las Construcciones es el servicio de la Sede del Catastro que da soporte a esa exigencia. Sitúa la huella de cada construcción sobre la parcela catastral y genera un documento con código de verificación.",
        ],
      },
      {
        titulo: "Qué construcciones hay que incluir",
        parrafos: [
          "Las coordenadas deben corresponder a lo que describe la escritura. Si el título declara una vivienda y una piscina, las dos deben estar situadas.",
        ],
        lista: [
          "Vivienda y sus ampliaciones.",
          "Garajes, almacenes, naves y casetas.",
          "Piscinas y otras instalaciones fijas que se declaren en la escritura.",
          "Porches y volúmenes cubiertos, según la descripción de la obra.",
        ],
      },
      {
        titulo: "Cómo trabajamos",
        lista: [
          "Revisamos la nota simple, la descripción de la obra y la parcela catastral.",
          "Medimos en campo la huella de cada construcción y, si hace falta, los linderos.",
          "Generamos un archivo GML para cada edificación.",
          "Obtenemos el informe en la Sede del Catastro y revisamos que cada elemento quede dentro de la parcela.",
          "Entregamos el informe, los archivos y el plano, para incorporarlos a la escritura.",
        ],
      },
      {
        titulo: "Si la obra es antigua y no tiene licencia",
        parrafos: [
          "La Ley del Suelo permite inscribir construcciones sobre las que ya no caben medidas que impliquen su demolición, por haber transcurrido los plazos. Hay que acreditar la fecha de terminación y la descripción de la obra, por ejemplo con un certificado de técnico competente o con la certificación catastral.",
          "Las coordenadas de la huella también hacen falta en estos casos. La inscripción no legaliza la construcción ni modifica su situación urbanística, que debe estudiarse aparte.",
        ],
      },
      {
        titulo: "Cuando la construcción queda cerca del lindero",
        parrafos: [
          "Es el caso que más problemas da. La cartografía catastral puede estar desplazada y situar un muro propio en la parcela del vecino sin que exista una invasión real. Si ocurre, medimos también los linderos para distinguir un desplazamiento del mapa de un problema de verdad.",
          "Según el resultado, puede ser necesario aportar una representación gráfica de la finca o corregir antes la parcela en Catastro.",
        ],
      },
      {
        titulo: "Documentos necesarios",
        lista: [
          "Referencia catastral.",
          "Nota simple o escritura del terreno.",
          "Licencia, proyecto o certificado final de obra, si existen.",
          "Borrador de la escritura de obra nueva, si la notaría ya lo ha preparado.",
          "Planos en formato DXF, si los conserva.",
        ],
      },
      {
        titulo: "Errores habituales",
        lista: [
          "Medir el edificio sin comprobar su posición dentro de la finca.",
          "Dejar fuera la piscina o el almacén que sí aparecen en la escritura.",
          "Utilizar las medidas del proyecto cuando la obra se ejecutó de otra forma.",
          "Creer que el informe da de alta la construcción en Catastro. La declaración catastral es un trámite distinto.",
        ],
      },
      {
        titulo: "De qué depende el precio",
        lista: [
          "Número y forma de las construcciones.",
          "Necesidad de medir también los linderos.",
          "Desplazamiento y accesos.",
          "Certificados que pida la notaría, como el de antigüedad.",
        ],
      },
    ],
    guias: ["declarar-obra-nueva-piscina-nave-catastro-icuc"],
    updatedAt: "2027-01-02",
    fuentes: [
      { nombre: "Ley Hipotecaria, artículo 202", href: "https://www.boe.es/buscar/act.php?id=BOE-A-1946-2453" },
      { nombre: "Texto refundido de la Ley de Suelo y Rehabilitación Urbana, artículo 28", href: "https://www.boe.es/buscar/act.php?id=BOE-A-2015-11723" },
      { nombre: "Resolución conjunta de 23 de septiembre de 2020, apartado undécimo", href: "https://www.boe.es/buscar/act.php?id=BOE-A-2020-12111" },
    ],
    faqs: [
      {
        question: "¿Es obligatorio para escriturar una obra nueva?",
        answer:
          "Sí es obligatorio aportar las coordenadas de la superficie ocupada por la edificación. El ICUC es la forma habitual de acreditarlas.",
      },
      {
        question: "¿Qué pasa si la construcción invade la parcela vecina?",
        answer:
          "El informe lo pondrá de manifiesto y la inscripción puede quedar suspendida. Habrá que estudiar si el error está en Catastro, en la medición o en la propia obra.",
      },
      {
        question: "¿En qué se diferencia del informe de validación gráfica?",
        answer:
          "El informe de validación gráfica se refiere al terreno: comprueba el perímetro de la parcela. El de ubicación de construcciones se refiere a lo edificado: comprueba dónde está la huella dentro de ella.",
      },
      {
        question: "¿Hace falta ir a la finca?",
        answer:
          "Sí, salvo que exista una medición fiable y reciente. La posición de la construcción respecto a los linderos no puede deducirse con seguridad de una fotografía aérea.",
      },
      {
        question: "¿Cuánto tarda el informe?",
        answer:
          "El informe se obtiene en la Sede del Catastro una vez preparado el archivo. Lo que marca el plazo es la medición previa y, si aparece una diferencia en el lindero, el estudio de su causa.",
      },
    ],
    relacionados: ["gml-parcela-catastral", "certificado-de-superficie", "declaracion-catastral"],
  },
  {
    slug: "subsanacion-discrepancias-catastrales",
    nombre: "Subsanación de discrepancias catastrales",
    title: "Subsanación de discrepancias catastrales",
    description:
      "Corregimos los errores de Catastro en superficie, linderos, uso, antigüedad o construcciones. Preparamos el expediente técnico y lo tramitamos ante la Gerencia del Catastro.",
    intro:
      "La subsanación de discrepancias es el procedimiento para que Catastro corrija la descripción de un inmueble cuando no coincide con la realidad. Un dato erróneo puede afectar al valor catastral y, con él, al IBI y a otros impuestos.",
    cuando: [
      "La superficie de suelo o construida es mayor o menor que la real.",
      "Una nave o almacén figura como vivienda, o al revés.",
      "Constan construcciones que no existen o faltan otras, sin que se deba a una obra o demolición pendiente de declarar.",
      "La parcela está mal dibujada o invade la del vecino.",
    ],
    incluye: [
      "Análisis de la descripción catastral y de la valoración.",
      "Medición y reportaje fotográfico de la realidad.",
      "Informe técnico y documentación gráfica.",
      "Presentación y seguimiento del expediente.",
    ],
    secciones: [
      {
        titulo: "Subsanar no es lo mismo que declarar",
        parrafos: [
          "Son dos procedimientos distintos y conviene no confundirlos. La subsanación corrige un error de Catastro que no viene de una declaración que usted debía presentar: una superficie mal calculada, un lindero mal dibujado o un uso equivocado.",
          "En cambio, si construyó una piscina, amplió la vivienda, dividió la finca o cambió el cultivo y no lo comunicó, lo que procede es una declaración catastral. Presentar una cosa por otra retrasa el expediente. Por eso revisamos primero el origen de la diferencia.",
        ],
      },
      {
        titulo: "Cómo se tramita el expediente",
        parrafos: [
          "El procedimiento está en el artículo 18 de la Ley del Catastro Inmobiliario. Formalmente lo inicia la propia Administración cuando conoce la discrepancia. En la práctica, el propietario la comunica y aporta las pruebas.",
        ],
        lista: [
          "Se presenta el escrito con la documentación técnica que acredita el error.",
          "Catastro comunica el inicio a los interesados, también a los colindantes si la corrección les afecta, y da quince días para alegar.",
          "Si no hay terceros afectados, puede notificar directamente una propuesta de resolución. Sin alegaciones en quince días, la propuesta pasa a ser definitiva.",
          "La resolución debe notificarse en un máximo de seis meses desde la notificación del inicio. Si se supera ese plazo, el expediente caduca y se archiva.",
        ],
      },
      {
        titulo: "Desde cuándo tiene efecto la corrección",
        parrafos: [
          "En Catastro, la resolución surte efecto desde el día siguiente a la fecha en que tuvo constancia documentada de la discrepancia. Por eso conviene presentar pruebas completas cuanto antes. La devolución del IBI de ejercicios anteriores no prescritos se estudia aparte y depende de cada caso.",
          "El IBI se devenga el 1 de enero de cada año. El derecho a solicitar la devolución de ingresos indebidos prescribe a los cuatro años. Si procede devolución, se pide aparte, ante el ayuntamiento o el organismo que gestiona el impuesto.",
        ],
      },
      {
        titulo: "También puede corregirse en la notaría",
        parrafos: [
          "Si va a firmar una escritura, el notario puede subsanar en ese momento la configuración o la superficie de la parcela. Hay que acreditar la diferencia. El notario avisa a los colindantes que puedan resultar afectados, que tienen veinte días para alegar. Si alguno se opone, no se rectifica por esa vía y el notario informa a Catastro.",
        ],
      },
      {
        titulo: "Documentos necesarios",
        lista: [
          "Referencia catastral o recibo del IBI.",
          "Escritura, nota simple u otro título de propiedad.",
          "Planos, licencias o certificados de obra, si los conserva.",
          "Fotografías actuales y, si existen, antiguas.",
          "Notificaciones recibidas de Catastro, con su fecha de recepción.",
        ],
      },
      {
        titulo: "Errores habituales",
        lista: [
          "Enviar solo un escrito de queja, sin medición ni plano que demuestre la diferencia.",
          "Pedir que Catastro copie los metros de la escritura sin comprobar cuáles son los reales.",
          "Corregir los linderos sin contar con el vecino al que también le cambia la parcela.",
          "Dejar pasar los quince días de alegaciones por no revisar la notificación.",
          "Dar por hecho que el Registro de la Propiedad se actualiza a la vez. Es un trámite distinto.",
        ],
      },
      {
        titulo: "Cómo trabajamos",
        lista: [
          "Comparamos la ficha catastral con los títulos y con el recibo.",
          "Medimos el inmueble y hacemos las fotografías.",
          "Redactamos el informe, con planos y, si cambia la parcela, el archivo GML.",
          "Presentamos el expediente y revisamos las notificaciones hasta la resolución.",
        ],
      },
      {
        titulo: "De qué depende el precio",
        lista: [
          "Tipo de error: un dato de la ficha o la forma de la parcela.",
          "Superficie y número de construcciones que haya que medir.",
          "Número de colindantes afectados.",
          "Desplazamiento y necesidad de validación gráfica.",
        ],
      },
    ],
    guias: ["catastro-mas-metros-reales-bajar-ibi", "vecino-mueve-linde-catastro-olivar-finca"],
    updatedAt: "2027-01-02",
    fuentes: [
      { nombre: "Texto refundido de la Ley del Catastro Inmobiliario, artículos 13, 16 y 18", href: "https://www.boe.es/buscar/act.php?id=BOE-A-2004-4163" },
      { nombre: "Ley General Tributaria, artículo 66", href: "https://www.boe.es/buscar/act.php?id=BOE-A-2003-23186" },
      { nombre: "Texto refundido de la Ley Reguladora de las Haciendas Locales, artículo 75", href: "https://www.boe.es/buscar/act.php?id=BOE-A-2004-4214" },
    ],
    faqs: [
      {
        question: "¿Cuánto tarda Catastro en resolver?",
        answer:
          "El plazo máximo es de seis meses desde que notifica el inicio del procedimiento. A ese tiempo hay que sumar el que transcurre entre la presentación de las pruebas y ese inicio, que depende de cada Gerencia.",
      },
      {
        question: "¿Se puede recuperar el IBI pagado de más?",
        answer:
          "Corregido el valor, puede estudiarse la devolución de ingresos indebidos de los ejercicios no prescritos. Es un expediente posterior y su resultado depende de cada caso.",
      },
      {
        question: "¿Y si la corrección me perjudica?",
        answer:
          "Puede ocurrir. Si la superficie real es mayor que la catastral, el valor puede subir. Por eso comparamos los datos antes de presentar nada y le explicamos las consecuencias previsibles.",
      },
      {
        question: "¿Qué hago si no estoy de acuerdo con la resolución?",
        answer:
          "La notificación indica los recursos disponibles y su plazo. Conviene enviárnosla en cuanto la reciba, porque los plazos se cuentan desde esa fecha.",
      },
      {
        question: "¿Es obligatorio corregir un error de Catastro?",
        answer:
          "Los titulares deben declarar las alteraciones de sus inmuebles y colaborar con Catastro. Si el error no procede de un cambio suyo, corregirlo evita que siga afectando al IBI y a trámites posteriores.",
      },
    ],
    relacionados: ["revision-valor-catastral-ibi", "declaracion-catastral", "certificado-de-superficie"],
  },
  {
    slug: "declaracion-catastral",
    nombre: "Declaración catastral",
    title: "Declaración catastral de obra nueva, reforma, segregación o cambio de cultivo",
    description:
      "Preparamos y presentamos la declaración catastral de nuevas construcciones, ampliaciones, demoliciones, segregaciones, agrupaciones y cambios de uso o cultivo, con la documentación técnica.",
    intro:
      "Los titulares están obligados a declarar ante Catastro las alteraciones de sus inmuebles: una construcción nueva, una ampliación, una demolición, una división o un cambio de uso. Hacerlo bien desde el principio evita valoraciones erróneas y regularizaciones posteriores.",
    cuando: [
      "Ha construido, ampliado o reformado un inmueble.",
      "Ha demolido una edificación que sigue tributando.",
      "Ha segregado, agrupado o dividido una finca.",
      "Ha cambiado el cultivo o el aprovechamiento de una parcela rústica.",
    ],
    incluye: [
      "Revisión de la situación catastral actual.",
      "Planos, superficies y fotografías de la alteración.",
      "Cumplimentación y presentación de la declaración.",
      "Comprobación del resultado y del nuevo valor catastral.",
    ],
    faqs: [
      {
        question: "¿Hay plazo para declarar?",
        answer:
          "Sí. La normativa catastral establece un plazo desde que se produce el hecho, y su incumplimiento puede dar lugar a sanción. Conviene declarar cuanto antes.",
      },
      {
        question: "¿Declarar una obra sube el IBI?",
        answer:
          "Si la construcción no constaba, el valor catastral aumentará. Una declaración bien documentada asegura que se valore con la tipología y la categoría correctas.",
      },
    ],
    relacionados: ["cambio-titularidad-catastral", "subsanacion-discrepancias-catastrales", "informe-catastral-ubicacion-construcciones"],
  },
  {
    slug: "cambio-titularidad-catastral",
    nombre: "Cambio de titularidad catastral",
    title: "Cambio de titularidad en Catastro por herencia o compra.",
    description: "¿Sigue figurando el vendedor o un familiar fallecido? Revisamos su escritura, las cuotas y la comunicación a Catastro. Pida presupuesto para el cambio de titular.",
    intro: "Si el inmueble sigue a nombre del vendedor o de un familiar fallecido, compare la escritura con los datos actuales del Catastro. Un recibo antiguo del IBI no basta para saber si falta el cambio. Comprobamos la referencia de cada finca, los derechos y los porcentajes antes de presentar una nueva declaración.",
    cuando: [
      "Herencias en las que el inmueble sigue a nombre del fallecido.",
      "Compraventas en documento privado o antiguas.",
      "Donaciones, permutas y disoluciones de comunidad.",
      "Cambios en el usufructo o en el porcentaje de cada propietario.",
      "Errores en el nombre, el NIF o la cuota de propiedad.",
    ],
    incluye: [
      "Revisión del título que acredita la propiedad.",
      "Comprobación de que la finca del título es la que figura en Catastro.",
      "Preparación del modelo 900D y de la documentación.",
      "Presentación ante Catastro con su autorización.",
      "Atención a los requerimientos y comprobación del nuevo titular.",
    ],
    secciones: [
      {
        titulo: "Precio del cambio de titularidad catastral.",
        parrafos: [
          "Para preparar el presupuesto, indique cuántas fincas hay, si se trata de una compra, una herencia o una donación y si dispone de escritura. Para esta primera consulta basta con describir el caso, sin enviar datos bancarios ni documentos de identidad.",
          "Los honorarios dependen del número de referencias, los titulares y la documentación que debamos contrastar. Si la escritura incluye una vivienda y una plaza de garaje, comprobamos por separado si cada referencia se ha actualizado."
        ]
      },
      {
        titulo: "Cuándo tiene que declararlo usted",
        parrafos: [
          "Compruebe si la escritura indica que el cambio se comunica al Catastro y a qué fincas afecta. Si la operación cumple los requisitos de comunicación notarial o registral, no tiene que duplicar el trámite con el modelo 900D.",
          "Debe declararla el nuevo titular cuando no existe esa comunicación: documentos privados, escrituras sin referencia catastral o títulos antiguos que nunca llegaron a Catastro. Si hay varios obligados, basta con que la presente uno.",
        ],
      },
      {
        titulo: "Documentos necesarios",
        lista: [
          "Nombre, NIF y domicilio fiscal del declarante.",
          "Referencia catastral, que aparece en el recibo del IBI.",
          "Documento que acredite el cambio: escritura, nota simple o certificación del Registro, sentencia, contrato privado u otro.",
          "Porcentaje que corresponde a cada propietario, si son varios, o a cada cónyuge.",
          "Documento de representación, si lo presenta otra persona en su nombre.",
        ],
      },
      {
        titulo: "Modelo y plazo",
        parrafos: [
          "La declaración se presenta con el modelo 900D, que sustituyó a los modelos anteriores en 2018. Un mismo impreso sirve para varios inmuebles si se transmitieron en el mismo acto.",
          "El plazo es de dos meses desde el día siguiente a la fecha de la escritura o del documento que formaliza el cambio. Fuera de plazo también debe presentarse, aunque puede haber sanción. Conviene hacerlo antes de recibir un requerimiento.",
        ],
      },
      {
        titulo: "Desde cuándo cambia el recibo del IBI",
        parrafos: [
          "El IBI se devenga el 1 de enero. El cambio se aplica en el primer devengo posterior a la transmisión: si compra en junio, el nuevo titular figura en el IBI del año siguiente.",
        ],
      },
    ],
    updatedAt: "2027-01-01",
    guias: ["cambio-titularidad-catastro-herencia", "cambio-titularidad-catastro-compraventa"],
    fuentes: [
      { nombre: "Orden HAC/1293/2018, modelo 900D", href: "https://www.boe.es/buscar/act.php?id=BOE-A-2018-16616" },
      { nombre: "Texto refundido de la Ley del Catastro Inmobiliario, artículos 13, 14 y 16", href: "https://www.boe.es/buscar/act.php?id=BOE-A-2004-4163" },
      { nombre: "Real Decreto 417/2006, artículo 28", href: "https://www.boe.es/buscar/act.php?id=BOE-A-2006-7264" },
    ],
    faqs: [
      {
        question: "¿No lo comunica el notario?",
        answer:
          "Sí, cuando hay escritura pública y se aportó la referencia catastral. En documentos privados, títulos antiguos o escrituras sin referencia catastral, debe declararlo el interesado.",
      },
      {
        question: "¿Puedo hacer el cambio de titularidad yo mismo?",
        answer:
          "Sí. Puede presentar el modelo 900D en la Sede Electrónica del Catastro, en la Gerencia o en el ayuntamiento. Nuestra ayuda tiene sentido cuando el título es antiguo o privado, hay varios herederos o la finca no coincide con la de Catastro.",
      },
      {
        question: "¿Se puede cambiar el titular con un contrato privado?",
        answer:
          "La norma admite el contrato privado como documento acreditativo. Catastro puede pedir más pruebas si lo considera insuficiente, así que conviene acompañarlo de recibos, justificantes de pago y cualquier otro antecedente.",
      },
      {
        question: "¿Cuánto tarda Catastro en resolver?",
        answer:
          "El plazo máximo para resolver y notificar es de seis meses. La duración real depende de la Gerencia y de que la documentación esté completa.",
      },
      {
        question: "¿Estar en Catastro acredita la propiedad?",
        answer:
          "No. La propiedad se acredita con el título y su inscripción en el Registro de la Propiedad. Cambiar el titular en Catastro no sustituye a la escritura ni a la inscripción.",
      },
    ],
    relacionados: ["reduccion-ibi", "nota-simple-registro-propiedad", "declaracion-catastral", "subsanacion-discrepancias-catastrales", "segregacion-de-fincas"],
  },
  {
    slug: "nota-simple-registro-propiedad",
    nombre: "Nota simple del Registro",
    title: "Nota simple del Registro de la Propiedad",
    description:
      "Solicitamos por usted la nota simple de su finca: titular, descripción, superficie y cargas. Se la enviamos por correo electrónico y, si lo necesita, la comparamos con Catastro.",
    intro:
      "La nota simple es el documento informativo del Registro de la Propiedad que resume la situación de una finca: quién es el titular, cómo se describe, qué superficie tiene y qué cargas pesan sobre ella. Es el punto de partida de cualquier compraventa, herencia o trámite técnico.",
    cuando: [
      "Antes de comprar un inmueble, para comprobar titular y cargas.",
      "Para iniciar una rectificación de superficie o una segregación.",
      "En herencias, para saber qué fincas constan inscritas.",
      "Cuando se desconoce el número de finca registral.",
    ],
    incluye: [
      "Solicitud al Registro de la Propiedad competente.",
      "Localización por datos registrales, titular o referencia catastral.",
      "Envío de la nota por correo electrónico.",
      "Comparación con los datos catastrales, a petición.",
    ],
    faqs: [
      {
        question: "¿Qué validez tiene una nota simple?",
        answer:
          "Tiene valor informativo y refleja la situación en la fecha de emisión. Para acreditar el contenido del Registro con fe pública existe la certificación registral.",
      },
      {
        question: "¿Qué necesito para pedirla?",
        answer:
          "Cualquier dato que identifique la finca: número registral, titular, dirección o referencia catastral.",
      },
    ],
    relacionados: ["cambio-titularidad-catastral", "medicion-de-fincas", "representacion-grafica-alternativa"],
  },
  {
    slug: "rectificacion-de-cabida",
    nombre: "Exceso y rectificación de cabida",
    title: "Exceso de cabida: rectificar la superficie en el Registro",
    description:
      "Su finca mide más o menos que en la escritura: rectificamos el exceso o defecto de cabida con medición, representación gráfica, GML y expediente registral o notarial. Jaén y Andalucía.",
    intro:
      "La cabida es la superficie que consta en la escritura y en el Registro. Si la finca mide más de lo inscrito, hay un exceso de cabida; si mide menos, un defecto. Suele deberse a medidas antiguas. Medimos la finca, la comparamos con el Registro y con Catastro y preparamos la documentación técnica para inscribir la superficie correcta.",
    cuando: [
      "La finca mide más o menos de lo que dice la escritura.",
      "Va a vender, y el comprador o el banco piden que las superficies coincidan.",
      "Quiere segregar, agrupar o repartir una herencia y la superficie inscrita no es fiable.",
      "El Registro ha suspendido una inscripción por diferencias de superficie.",
      "Catastro y Registro dan superficies distintas y no sabe cuál es la buena.",
    ],
    incluye: [
      "Estudio de la nota simple, la escritura y los datos de Catastro.",
      "Medición de la finca con GNSS y plano con coordenadas.",
      "Cálculo de la diferencia y elección de la vía adecuada.",
      "Representación gráfica alternativa, GML e informe de validación, si Catastro no coincide.",
      "Informe técnico para el Registro o la notaría y respuesta a las dudas técnicas.",
    ],
    secciones: [
      {
        titulo: "Qué vía corresponde a cada caso",
        lista: [
          "Diferencia de hasta el 5 % de la superficie inscrita: puede rectificarse sin tramitar un expediente.",
          "Diferencia de hasta el 10 %: tampoco exige expediente si se acredita con la certificación catastral descriptiva y gráfica, y la parcela catastral coincide plenamente con la finca inscrita.",
          "Cualquier diferencia, con la representación gráfica de la finca: procedimiento del artículo 199 de la Ley Hipotecaria, que tramita el registrador y en el que se notifica a los colindantes.",
          "Cualquier diferencia, ante notario: expediente del artículo 201.1 de la Ley Hipotecaria, también con intervención de los colindantes.",
        ],
        parrafos: [
          "La ley prevé varias formas de corregir la superficie. En todas, el registrador debe quedar convencido de que se trata de la misma finca. La elección depende de la diferencia, de lo que diga Catastro y de la relación con los colindantes.",
        ],
      },
      {
        titulo: "Cuándo no es una rectificación de cabida",
        parrafos: [
          "Rectificar la cabida es corregir un dato mal descrito de una finca cuyos límites no han cambiado. No sirve para incorporar terreno comprado al vecino, un trozo de camino o una parcela sin escriturar. En esos casos hacen falta otros documentos, como una compraventa, una agrupación o una inmatriculación.",
          "Por eso medimos primero y revisamos el origen de la finca. Si la diferencia no se explica por un error de medida, se lo decimos antes de iniciar el trámite.",
        ],
      },
      {
        titulo: "Documentos necesarios",
        lista: [
          "Escritura o título de propiedad.",
          "Nota simple del Registro, que podemos solicitar por usted.",
          "Referencia catastral o recibo del IBI.",
          "Planos, mediciones o escrituras anteriores, si los conserva.",
          "Datos de los colindantes que conozca.",
        ],
      },
      {
        titulo: "Si un colindante se opone",
        parrafos: [
          "En el procedimiento del artículo 199, los notificados tienen veinte días para alegar. La oposición de quien no acredite ser titular registral no obliga a denegar la inscripción. La de un colindante con finca inscrita puede llevar a la denegación si genera dudas fundadas. El registrador decide de forma motivada. La denegará si la finca coincide en todo o en parte con otra base gráfica inscrita o con dominio público.",
          "Si la inscripción se deniega por posible invasión de una finca colindante, la ley permite acudir al deslinde o aportar el consentimiento del colindante afectado.",
        ],
      },
    ],
    guias: ["diferencia-metros-escritura-catastro-registro", "errores-validacion-gml-catastro-ivga"],
    updatedAt: "2026-12-22",
    fuentes: [
      { nombre: "Ley Hipotecaria, artículos 9, 199, 201 y 203", href: "https://www.boe.es/buscar/act.php?id=BOE-A-1946-2453" },
    ],
    faqs: [
      {
        question: "¿Qué hago si los metros de Catastro no coinciden con la escritura?",
        answer:
          "Primero hay que medir la finca para saber cuál de los dos datos es correcto, si alguno lo es. Si falla la escritura, se rectifica la cabida en el Registro. Si falla Catastro, se corrige también allí.",
      },
      {
        question: "¿Hay un límite de diferencia para rectificar un exceso de cabida?",
        answer:
          "Los límites del 5 % y del 10 % solo sirven para evitar el expediente. Las vías de los artículos 199 y 201.1 de la Ley Hipotecaria no fijan un porcentaje máximo, pero cuanto mayor es la diferencia, más importa justificar que la finca es la misma.",
      },
      {
        question: "¿Es obligatorio ir al notario?",
        answer:
          "No siempre. El procedimiento del artículo 199 se tramita ante el Registro, junto con una escritura o como operación independiente. El expediente del artículo 201.1 sí se tramita ante notario.",
      },
      {
        question: "¿Se puede rectificar la superficie de un piso por esta vía?",
        answer:
          "El expediente del artículo 201.1 no se admite para edificaciones ni para elementos de una división horizontal, como un piso o un local. En esos casos hay que rectificar el título original.",
      },
      {
        question: "¿Basta con que Catastro tenga la superficie correcta?",
        answer:
          "Ayuda, porque la certificación catastral puede servir de base para la rectificación. Pero el Registro no se actualiza solo: hay que solicitar la inscripción y el registrador debe comprobar que la parcela y la finca son la misma.",
      },
      {
        question: "¿Garantizan que se inscriba?",
        answer:
          "No, porque la decisión corresponde al registrador. Nuestro trabajo es que la medición, el GML y el informe estén bien hechos, y advertirle de los problemas que veamos antes de empezar.",
      },
    ],
    relacionados: ["medicion-de-fincas", "representacion-grafica-alternativa", "gml-parcela-catastral", "nota-simple-registro-propiedad", "deslinde-y-amojonamiento"],
  },
  {
    slug: "inmatriculacion-expediente-de-dominio",
    nombre: "Inmatriculación y expediente de dominio",
    title: "Inmatriculación de fincas y expediente de dominio",
    description:
      "Preparamos la documentación técnica para inscribir por primera vez una finca en el Registro: medición, corrección de Catastro y apoyo en el expediente de dominio o el doble título. Jaén y Andalucía.",
    intro:
      "Inmatricular es inscribir una finca en el Registro de la Propiedad por primera vez. Es habitual en fincas rústicas heredadas o compradas en documento privado. Comprobamos si ya consta inscrita, la medimos, corregimos Catastro si hace falta y preparamos la parte técnica que piden la notaría y el Registro.",
    cuando: [
      "Ha heredado una finca que nunca se inscribió.",
      "La compró con un contrato privado y no figura en el Registro.",
      "Quiere vender o hipotecar y le piden que la finca esté inscrita.",
      "Tiene escritura, pero el Registro no encuentra la finca.",
      "La finca está inscrita a nombre de un propietario muy antiguo.",
    ],
    incluye: [
      "Búsqueda de la finca en el Registro y en Catastro.",
      "Medición y plano con coordenadas.",
      "Comprobación de que Catastro coincide con el título y con el terreno.",
      "Corrección previa de Catastro, si no coincide.",
      "Informe técnico y coordinación con la notaría.",
    ],
    secciones: [
      {
        titulo: "Dos formas de inscribir una finca por primera vez",
        lista: [
          "Expediente de dominio ante notario (artículo 203 de la Ley Hipotecaria): se aporta el título de propiedad y la certificación catastral, y se notifica a colindantes, ayuntamiento y demás interesados.",
          "Doble título público (artículo 205): hace falta una escritura a su favor y que quien transmite acredite, también con título público, que adquirió la finca al menos un año antes.",
        ],
        parrafos: [
          "La vía depende sobre todo de los documentos que conserve. En las dos, la descripción de la finca debe coincidir con la certificación catastral.",
        ],
      },
      {
        titulo: "Para qué sirve hoy el expediente de dominio",
        parrafos: [
          "Desde 2015 se tramita ante notario. Se utiliza para inmatricular una finca, para reanudar el tracto cuando la inscripción está a nombre de un propietario anterior y falta algún paso intermedio, y para rectificar la superficie o los linderos de una finca ya inscrita.",
          "Si compró o heredó directamente del titular que figura en el Registro, no hace falta este expediente. Basta con presentar el documento de la transmisión.",
        ],
      },
      {
        titulo: "Documentos para empezar",
        lista: [
          "Título de propiedad: escritura, cuaderno particional o contrato, según el caso.",
          "Referencia catastral o recibo del IBI.",
          "Nota simple o certificación de que la finca no consta inscrita, que podemos solicitar.",
          "Nombre y domicilio de los colindantes que conozca.",
          "Documentos antiguos de la finca: escrituras anteriores, planos o recibos.",
        ],
      },
      {
        titulo: "Por qué se atascan estos expedientes",
        parrafos: [
          "Los problemas más comunes son que Catastro no coincide con el título, que la finca ya consta inscrita con otra descripción o que puede invadir dominio público, como un camino o un cauce. Conviene comprobarlo antes de ir a la notaría.",
          "Si un interesado se opone con causa durante el expediente de dominio, el notario lo cierra y la discusión pasa al juzgado. Por eso es útil hablar antes con los colindantes y tener los linderos bien medidos.",
        ],
      },
    ],
    updatedAt: "2026-12-22",
    guias: ["diferencia-metros-escritura-catastro-registro"],
    fuentes: [
      { nombre: "Ley Hipotecaria, artículos 201, 203, 205 y 208", href: "https://www.boe.es/buscar/act.php?id=BOE-A-1946-2453" },
    ],
    faqs: [
      {
        question: "¿Se puede inmatricular una finca sin escritura?",
        answer:
          "El expediente de dominio exige aportar un título de propiedad. Si solo tiene un contrato privado o ningún documento, la notaría debe valorar si basta o si antes hay que formalizar la herencia, la compraventa u otro título.",
      },
      {
        question: "¿Cómo sé si mi finca está inscrita?",
        answer:
          "Con una búsqueda en el Registro por titular, por datos antiguos o por referencia catastral. A veces la finca está inscrita con otro nombre de paraje o a nombre de un antepasado.",
      },
      {
        question: "¿Estar en Catastro equivale a estar inscrita?",
        answer:
          "No. Catastro es un registro administrativo con fines fiscales. Una finca puede pagar IBI desde hace años y no constar en el Registro de la Propiedad.",
      },
      {
        question: "¿Cuánto tarda?",
        answer:
          "Depende de la notaría, del Registro y de si hay que corregir Catastro antes. En el expediente de dominio, los interesados disponen de un mes para presentar alegaciones.",
      },
      {
        question: "¿Ustedes sustituyen al notario o al abogado?",
        answer:
          "No. Hacemos la parte técnica: medición, Catastro, planos e informes. El expediente lo tramita el notario y, si hay conflicto sobre la propiedad, conviene contar con un abogado.",
      },
    ],
    relacionados: ["nota-simple-registro-propiedad", "medicion-de-fincas", "subsanacion-discrepancias-catastrales", "rectificacion-de-cabida", "cambio-titularidad-catastral"],
  },
  {
    slug: "obra-nueva-antigua-certificado-antiguedad",
    nombre: "Obra nueva antigua y certificado de antigüedad",
    title: "Declaración de obra nueva antigua y certificado de antigüedad",
    description:
      "Documentación técnica para inscribir naves, casetas, almacenes y ampliaciones terminadas hace años: certificado de antigüedad, superficies, coordenadas e informe ICUC. Jaén y Andalucía.",
    intro:
      "Muchas construcciones se terminaron hace años y nunca se llevaron al Registro. La ley permite inscribirlas acreditando su antigüedad cuando ya ha pasado el plazo para ordenar su demolición. Estudiamos la fecha y la situación de la construcción y preparamos la documentación técnica para la escritura.",
    cuando: [
      "La nave, la caseta o el almacén no aparece en la escritura.",
      "Va a vender o a hipotecar y la construcción no consta en el Registro.",
      "Hizo una ampliación o una piscina que nunca declaró.",
      "En una herencia hay construcciones sin escriturar.",
      "La notaría le pide un certificado técnico de antigüedad.",
    ],
    incluye: [
      "Estudio de la fecha con ortofotos históricas y documentos.",
      "Medición de la construcción y superficies por planta.",
      "Certificado de antigüedad y descripción, cuando proceda.",
      "Coordenadas del suelo ocupado e informe ICUC.",
      "Alta o corrección de la construcción en Catastro.",
    ],
    secciones: [
      {
        titulo: "Qué se necesita para inscribirla",
        parrafos: [
          "Hace falta una escritura de declaración de obra nueva y una prueba de que la obra se terminó en una fecha determinada, con una descripción que coincida con la escritura. La ley admite cualquiera de estos documentos:",
        ],
        lista: [
          "Certificación del ayuntamiento.",
          "Certificación de técnico competente.",
          "Acta notarial descriptiva de la finca.",
          "Certificación catastral descriptiva y gráfica.",
        ],
      },
      {
        titulo: "Cuántos años deben haber pasado",
        parrafos: [
          "Debe haber vencido el plazo del ayuntamiento para restablecer la legalidad. En Andalucía es, con carácter general, de seis años desde la terminación completa de la obra.",
          "Hay casos en los que ese plazo no se aplica, como el dominio público y sus servidumbres de protección, el suelo con riesgo cierto de inundación o los bienes catalogados. Las obras anteriores a la ley actual pueden exigir revisar la norma de su época.",
        ],
      },
      {
        titulo: "Inscribir no es legalizar",
        parrafos: [
          "La inscripción refleja que la construcción existe, pero no la convierte en legal. El Registro comunica la inscripción al ayuntamiento, que debe hacer constar la situación urbanística y las limitaciones.",
          "Si la construcción es irregular y ya no puede ordenarse su demolición, puede quedar en situación de asimilado a fuera de ordenación (AFO). La reconoce el ayuntamiento y es necesaria, por ejemplo, para acceder a los servicios básicos o hacer determinadas obras.",
        ],
      },
      {
        titulo: "Cómo se demuestra la antigüedad",
        parrafos: [
          "Comparamos ortofotos de distintos años para acotar cuándo aparece la construcción y si se amplió después. Lo completamos con la fecha que consta en Catastro, licencias, facturas, recibos y la inspección de la obra. Si las pruebas no permiten fijar una fecha, no la certificamos.",
        ],
      },
    ],
    updatedAt: "2026-12-22",
    guias: ["declarar-obra-nueva-piscina-nave-catastro-icuc"],
    fuentes: [
      { nombre: "Texto refundido de la Ley de Suelo y Rehabilitación Urbana, artículo 28", href: "https://www.boe.es/buscar/act.php?id=BOE-A-2015-11723" },
      { nombre: "Ley Hipotecaria, artículo 202", href: "https://www.boe.es/buscar/act.php?id=BOE-A-1946-2453" },
      { nombre: "Ley 7/2021 (LISTA), artículos 153, 173 y 174", href: "https://www.boe.es/buscar/act.php?id=BOE-A-2021-20916" },
    ],
    faqs: [
      {
        question: "¿Se puede inscribir una construcción sin licencia?",
        answer:
          "Sí, si se acredita que se terminó hace el tiempo suficiente para que ya no pueda ordenarse su demolición, y se cumplen los demás requisitos. El registrador comprueba, entre otras cosas, que no conste un expediente de disciplina urbanística.",
      },
      {
        question: "¿Quién puede firmar el certificado de antigüedad?",
        answer:
          "Un técnico competente según el tipo de construcción. Trabajamos sobre todo con construcciones agrarias y rurales. Si se trata de una vivienda, comprobamos antes si debe firmarlo un arquitecto o un arquitecto técnico y se lo indicamos.",
      },
      {
        question: "¿Basta con que la construcción esté en Catastro?",
        answer:
          "Puede servir como prueba si la certificación catastral recoge la fecha de terminación y la descripción coincide con la escritura. Si la fecha o la superficie son incorrectas, conviene corregirlas antes.",
      },
      {
        question: "¿Hacen falta coordenadas?",
        answer:
          "Sí. La Ley Hipotecaria exige identificar con coordenadas la porción de suelo que ocupa la construcción. También hay que comprobar que queda dentro de la finca.",
      },
      {
        question: "¿Necesito el AFO para inscribirla?",
        answer:
          "Son trámites distintos. El artículo 28.4 de la Ley de Suelo no lo incluye entre los documentos para acreditar la antigüedad, pero puede necesitarlo para los suministros o para hacer obras. Conviene consultarlo con la notaría y el ayuntamiento en cada caso.",
      },
    ],
    relacionados: ["informe-catastral-ubicacion-construcciones", "declaracion-catastral", "proyecto-caseta-aperos-nave-agraria", "certificado-de-superficie"],
  },
  {
    slug: "segregacion-de-fincas",
    nombre: "Segregación y división de fincas",
    title: "Segregación, división y parcelación de fincas",
    description:
      "Documentación técnica para segregar, dividir o parcelar una finca rústica o urbana: medición, plano de las fincas resultantes, licencia o innecesariedad y GML para la escritura.",
    intro:
      "Segregar es separar una porción de una finca para formar otra independiente; dividir es repartirla por completo en varias. En ambos casos hay que respetar la superficie mínima que fija la normativa y obtener el control del ayuntamiento antes de escriturar.",
    cuando: [
      "Quiere vender solo una parte del terreno.",
      "Los herederos van a repartir una finca en lotes.",
      "Necesita separar la parte edificada del resto.",
      "Un camino o una carretera dividen físicamente la propiedad.",
    ],
    incluye: [
      "Estudio de viabilidad: unidad mínima de cultivo o parcela mínima.",
      "Levantamiento topográfico y propuesta de división.",
      "Documentación para la licencia o la declaración de innecesariedad.",
      "GML de las fincas resultantes e informe de validación.",
    ],
    faqs: [
      {
        question: "¿Cuál es la superficie mínima para segregar una finca rústica?",
        answer:
          "La unidad mínima de cultivo, que en Andalucía depende del municipio y de si la finca es de secano o de regadío. Existen excepciones tasadas en la ley. En parcelas de monte rigen límites propios: la Ley 3/2026 fija, con carácter general, un mínimo de 10 hectáreas por parcela resultante.",
      },
      {
        question: "¿Se necesita licencia?",
        answer:
          "Sí, licencia de segregación o declaración municipal de su innecesariedad. Sin ella, notarías y registros no autorizan ni inscriben la operación.",
      },
    ],
    relacionados: ["agrupacion-de-fincas", "gml-parcela-catastral", "representacion-grafica-alternativa"],
  },
  {
    slug: "agrupacion-de-fincas",
    nombre: "Agrupación de fincas",
    title: "Agrupación y agregación de fincas",
    description:
      "Documentación técnica para unir dos o más fincas colindantes en una sola: medición, plano de la finca resultante, GML e informe de validación para la escritura de agrupación.",
    intro:
      "Agrupar es unir varias fincas colindantes para formar una nueva. Agregar es incorporar a una finca mayor una porción o una finca menor. Son operaciones frecuentes para ordenar una explotación, alcanzar la superficie mínima edificable o simplificar la titularidad.",
    cuando: [
      "Ha comprado la finca colindante y quiere una sola escritura.",
      "Necesita alcanzar una superficie mínima para construir.",
      "Quiere simplificar una explotación formada por muchas parcelas.",
      "Una herencia ha dejado fincas contiguas con el mismo titular.",
    ],
    incluye: [
      "Comprobación de la colindancia y de la titularidad.",
      "Medición del conjunto.",
      "Plano y GML de la finca resultante.",
      "Informe de validación para notaría y Registro.",
    ],
    faqs: [
      {
        question: "¿Deben ser del mismo propietario las fincas?",
        answer:
          "Lo habitual es que sí. Si pertenecen a distintos titulares, la finca resultante queda en proindiviso en la proporción que acuerden.",
      },
      {
        question: "¿Se actualiza Catastro al agrupar?",
        answer:
          "La notaría o el Registro comunican la operación. Conviene comprobar después que Catastro ha unificado las parcelas correctamente.",
      },
    ],
    relacionados: ["segregacion-de-fincas", "gml-parcela-catastral", "nota-simple-registro-propiedad"],
  },
  {
    slug: "deslinde-y-amojonamiento",
    nombre: "Deslinde y amojonamiento",
    title: "Deslinde y amojonamiento de fincas",
    description:
      "Determinamos y señalamos sobre el terreno los linderos de su finca: estudio de títulos y cartografía, medición, plano de deslinde y colocación de mojones con acta firmada.",
    intro:
      "El deslinde fija por dónde discurre el límite entre dos fincas; el amojonamiento lo señala físicamente con hitos o mojones. Es la forma de terminar con la incertidumbre sobre una linde y prevenir conflictos antes de vallar, plantar o construir.",
    cuando: [
      "No hay señales claras del lindero o han desaparecido.",
      "Va a vallar, plantar o construir junto al límite.",
      "Existe desacuerdo con un vecino sobre la linde.",
      "Tras una compra, para conocer exactamente lo adquirido.",
    ],
    incluye: [
      "Estudio de escrituras, Catastro y ortofotografías históricas.",
      "Medición de la situación actual.",
      "Replanteo de la linde y colocación de mojones.",
      "Plano y acta de deslinde para firma de los colindantes.",
    ],
    faqs: [
      {
        question: "¿Qué ocurre si el vecino no está de acuerdo?",
        answer:
          "El deslinde amistoso requiere conformidad. Sin ella, cabe el deslinde ante notario para fincas inscritas o la vía judicial, donde el informe técnico es la prueba principal.",
      },
      {
        question: "¿El deslinde se puede inscribir?",
        answer:
          "Sí. El acuerdo puede formalizarse y llevarse al Registro de la Propiedad y a Catastro con la representación gráfica resultante.",
      },
    ],
    relacionados: ["informe-pericial-topografico", "medicion-de-fincas", "replanteo-topografico"],
  },
  {
    slug: "replanteo-topografico",
    nombre: "Replanteo topográfico",
    title: "Replanteo topográfico de linderos y obras",
    description:
      "Marcamos sobre el terreno los puntos de un plano o proyecto: linderos, cimentaciones, ejes, viales, plantaciones y naves. Replanteo con GNSS y estación total, con acta.",
    intro:
      "Replantear es trasladar al terreno lo que está dibujado en un plano. Se marcan con estacas o clavos los puntos exactos donde va una linde, una zapata, un eje o una alineación, de modo que la obra se ejecute donde debe.",
    cuando: [
      "Antes de iniciar una obra, para situar la cimentación.",
      "Para marcar los linderos de una finca segregada.",
      "En plantaciones, para trazar marcos y alineaciones.",
      "Para comprobar retranqueos a linderos y caminos.",
    ],
    incluye: [
      "Estudio del plano o proyecto a replantear.",
      "Marcado de los puntos sobre el terreno.",
      "Comprobación de distancias y alineaciones.",
      "Plano y acta de replanteo.",
    ],
    faqs: [
      {
        question: "¿Qué necesito para un replanteo?",
        answer:
          "El plano o proyecto en formato digital con coordenadas. Si no existe, se realiza antes un levantamiento topográfico.",
      },
      {
        question: "¿Qué es el acta de replanteo?",
        answer:
          "El documento que deja constancia de los puntos marcados y de su conformidad con el proyecto. En obra, marca el inicio de los trabajos.",
      },
    ],
    relacionados: ["levantamiento-topografico", "deslinde-y-amojonamiento", "proyecto-caseta-aperos-nave-agraria"],
  },
  {
    slug: "informe-pericial-topografico",
    nombre: "Informe pericial topográfico",
    title: "Informe pericial topográfico para juicios y reclamaciones",
    description:
      "Dictamen pericial sobre linderos, superficies, invasiones, servidumbres y discrepancias entre título, Catastro y realidad. Con ratificación en sede judicial.",
    intro:
      "El informe pericial topográfico es el dictamen técnico que se aporta a un procedimiento judicial o a una reclamación para acreditar hechos medibles: dónde está una linde, cuánto mide una finca, si una construcción invade terreno ajeno o por dónde discurre un camino.",
    cuando: [
      "Conflictos de linderos e invasiones de finca.",
      "Reclamaciones por defecto o exceso de cabida en una compraventa.",
      "Litigios sobre servidumbres de paso y caminos.",
      "Recursos frente a Catastro o frente a una expropiación.",
    ],
    incluye: [
      "Estudio de la documentación del procedimiento.",
      "Medición y análisis de cartografía actual e histórica.",
      "Dictamen con planos y conclusiones.",
      "Ratificación y aclaraciones ante el juzgado.",
    ],
    faqs: [
      {
        question: "¿Quién puede firmar un informe pericial topográfico?",
        answer:
          "Un técnico con titulación en la materia objeto del dictamen. El perito debe actuar con objetividad, con independencia de la parte que lo proponga.",
      },
      {
        question: "¿Sirven las fotos aéreas antiguas como prueba?",
        answer:
          "Sí. Las ortofotografías históricas permiten comprobar dónde estaban los linderos, caminos y construcciones en cada fecha.",
      },
    ],
    relacionados: ["deslinde-y-amojonamiento", "tasacion-pericial-contradictoria", "servidumbres-y-caminos"],
  },
  {
    slug: "tasacion-pericial-contradictoria",
    nombre: "Tasación pericial contradictoria",
    title: "Tasación pericial contradictoria frente a la comprobación de valores",
    description:
      "Actuamos como perito del contribuyente en la tasación pericial contradictoria cuando Hacienda o la Junta comprueban al alza el valor de un inmueble en una compraventa, herencia o donación.",
    intro:
      "La tasación pericial contradictoria es el procedimiento que permite al contribuyente rebatir, con el informe de su propio perito, el valor que la Administración tributaria asigna a un inmueble. Se utiliza cuando una comprobación de valores eleva la base de un impuesto.",
    cuando: [
      "Recibe una liquidación complementaria tras una compraventa.",
      "La Administración valora al alza los bienes de una herencia o donación.",
      "El valor comprobado no tiene en cuenta el estado real del inmueble.",
      "La finca rústica se ha valorado sin atender a su cultivo o sus limitaciones.",
    ],
    incluye: [
      "Análisis de la valoración de la Administración.",
      "Visita y medición del inmueble.",
      "Informe de valoración motivado.",
      "Actuación como perito designado por el contribuyente.",
    ],
    faqs: [
      {
        question: "¿Cuándo se puede solicitar?",
        answer:
          "Dentro del plazo del primer recurso o reclamación contra la liquidación basada en el valor comprobado, o reservándose ese derecho al recurrir. El plazo es breve y conviene actuar en cuanto se recibe la notificación.",
      },
      {
        question: "¿Suspende el pago de la liquidación?",
        answer:
          "La solicitud suspende la ejecución de la liquidación y el plazo para recurrirla, conforme a la Ley General Tributaria.",
      },
    ],
    relacionados: ["valoracion-agraria", "informe-pericial-topografico", "revision-valor-catastral-ibi"],
  },
  {
    slug: "valoracion-agraria",
    nombre: "Valoración agraria",
    title: "Valoración agraria de fincas rústicas",
    description:
      "Valoración de fincas rústicas, olivares, plantaciones, instalaciones de riego y construcciones agrarias para herencias, compraventas, expropiaciones, daños e indemnizaciones.",
    intro:
      "La valoración agraria determina el valor de una finca rústica y de sus elementos a una fecha y para una finalidad concretas. No vale lo mismo una finca para repartir una herencia que para una expropiación o para reclamar unos daños: el método cambia con el propósito.",
    cuando: [
      "Particiones de herencia y liquidaciones de gananciales.",
      "Compraventas y arrendamientos rústicos.",
      "Expropiaciones forzosas y ocupaciones temporales.",
      "Daños en cultivos, plantaciones o instalaciones.",
    ],
    incluye: [
      "Visita, medición e inventario de la explotación.",
      "Valoración del suelo según cultivo, riego y situación.",
      "Valoración de plantaciones, construcciones e instalaciones.",
      "Informe motivado con el método empleado.",
    ],
    faqs: [
      {
        question: "¿Cómo se valora un olivar?",
        answer:
          "Se atiende a la superficie, al marco y la edad de la plantación, a si es de secano o regadío, a su producción y a los valores de mercado de la zona.",
      },
      {
        question: "¿Sirve el valor catastral como valor de la finca?",
        answer:
          "No. El valor catastral rústico tiene finalidad fiscal y suele estar muy alejado del valor de mercado.",
      },
    ],
    relacionados: ["tasacion-pericial-contradictoria", "medicion-de-fincas", "segregacion-de-fincas"],
  },
  {
    slug: "servidumbres-y-caminos",
    nombre: "Servidumbres y caminos",
    title: "Servidumbres de paso, caminos y accesos a fincas",
    description:
      "Medición, plano e informe técnico de servidumbres de paso, caminos públicos y privados, vías pecuarias y accesos a fincas enclavadas, para escritura, acuerdo o juicio.",
    intro:
      "Muchas fincas rústicas dependen de un paso por terreno ajeno o de un camino cuya titularidad no está clara. Documentar con precisión por dónde discurre, qué anchura tiene y desde cuándo existe es la base para constituir una servidumbre, defenderla o discutirla.",
    cuando: [
      "Una finca no tiene salida a camino público.",
      "Un vecino cierra o estrecha un paso que se venía usando.",
      "Hay que escriturar una servidumbre de paso o de acueducto.",
      "Se discute si un camino es público o privado.",
    ],
    incluye: [
      "Levantamiento del trazado y de su anchura.",
      "Estudio de títulos, Catastro y cartografía histórica.",
      "Plano georreferenciado de la servidumbre.",
      "Informe técnico o pericial.",
    ],
    faqs: [
      {
        question: "¿Tengo derecho de paso si mi finca está enclavada?",
        answer:
          "El Código Civil reconoce al propietario de una finca sin salida a camino público el derecho a exigir paso por las vecinas, mediante la indemnización que corresponda.",
      },
      {
        question: "¿Cómo se sabe si un camino es público?",
        answer:
          "Se estudian el inventario municipal de caminos, el Catastro, los títulos y la cartografía histórica. Que Catastro lo dibuje como camino es un indicio, no una prueba definitiva.",
      },
    ],
    relacionados: ["informe-pericial-topografico", "deslinde-y-amojonamiento", "plano-georreferenciado"],
  },
  {
    slug: "proyecto-caseta-aperos-nave-agraria",
    nombre: "Proyecto de caseta de aperos o nave agraria",
    title: "Proyecto de caseta de aperos y nave agrícola en suelo rústico",
    description:
      "Redactamos el proyecto de casetas de aperos, almacenes y naves agrícolas o ganaderas en suelo rústico: viabilidad urbanística, planos, memoria y documentación para la licencia. Jaén y Andalucía.",
    intro:
      "Construir una caseta de aperos o una nave en suelo rústico exige justificar su vinculación con la explotación agraria y cumplir las condiciones del planeamiento municipal. El proyecto técnico es el documento con el que se solicita la licencia.",
    cuando: [
      "Necesita guardar maquinaria, aperos o cosecha en la finca.",
      "Quiere construir una nave agrícola, un establo o un almacén para la explotación.",
      "El ayuntamiento le exige proyecto para conceder la licencia.",
      "Quiere legalizar una construcción agraria existente.",
    ],
    incluye: [
      "Estudio previo de viabilidad urbanística de la parcela.",
      "Levantamiento topográfico y plano de emplazamiento.",
      "Justificación de la necesidad y del tamaño para la explotación.",
      "Memoria, planos, mediciones y presupuesto.",
      "Alta de la construcción en Catastro al terminar la obra.",
    ],
    secciones: [
      {
        titulo: "Qué exige la normativa andaluza",
        parrafos: [
          "El reglamento de la LISTA considera necesarias para la explotación las casetas de aperos, las naves para maquinaria y productos fitosanitarios y las construcciones ganaderas. Son actuaciones ordinarias del suelo rústico y, con carácter general, necesitan licencia municipal.",
        ],
        lista: [
          "La construcción debe estar vinculada a la explotación y ser proporcionada a ella.",
          "Como referencia, la superficie de las edificaciones no debe superar el 2 % de la parcela donde se desarrolla la explotación.",
          "Debe ser compatible con el planeamiento municipal, que puede fijar parcela mínima, altura y distancias a linderos y caminos.",
          "Si hay afecciones de cauces, vías pecuarias, carreteras, montes o espacios protegidos, hacen falta las autorizaciones correspondientes.",
        ],
      },
      {
        titulo: "Pasos hasta tener la nave construida",
        lista: [
          "Consulta del planeamiento y de las afecciones de la parcela.",
          "Medición del terreno y elección del emplazamiento.",
          "Redacción del proyecto y solicitud de la licencia.",
          "Replanteo sobre el terreno antes de empezar la obra.",
          "Alta en Catastro y, si le interesa, inscripción en el Registro.",
        ],
      },
      {
        titulo: "Documentación para empezar",
        lista: [
          "Referencia catastral o polígono y parcela.",
          "Escritura, nota simple o contrato de arrendamiento.",
          "Datos de la explotación: cultivos, ganado, maquinaria y superficie.",
          "Uso previsto y medidas aproximadas de la construcción.",
        ],
      },
      {
        titulo: "Si la nave o la caseta ya está construida",
        parrafos: [
          "Lo primero es saber si cumple la normativa actual. Si la cumple, se puede estudiar su legalización con proyecto y licencia. Si no la cumple, hay que ver cuándo se terminó y qué protección tiene el suelo.",
          "En Andalucía, el ayuntamiento dispone, con carácter general, de seis años desde la terminación completa para ordenar el restablecimiento de la legalidad. Hay casos sin plazo, como las obras en dominio público o en suelo con riesgo de inundación. Que pase el plazo no convierte la obra en legal.",
        ],
      },
    ],
    updatedAt: "2026-12-22",
    guias: ["declarar-obra-nueva-piscina-nave-catastro-icuc"],
    fuentes: [
      { nombre: "Ley 7/2021, de impulso para la sostenibilidad del territorio de Andalucía (LISTA), artículos 20, 21, 137, 138 y 153", href: "https://www.boe.es/buscar/act.php?id=BOE-A-2021-20916" },
      { nombre: "Decreto 550/2022, Reglamento General de la LISTA, artículos 22, 24 y 28", href: "https://www.juntadeandalucia.es/sites/default/files/inline-files/2022/12/Decreto%20550_2022_REGLAMENTO%20LISTA.pdf" },
    ],
    faqs: [
      {
        question: "¿Se puede construir una caseta de aperos en cualquier finca?",
        answer:
          "No. Depende del planeamiento del municipio, de la superficie de la parcela, de las distancias a linderos y caminos y de las protecciones que afecten al suelo.",
      },
      {
        question: "¿Qué superficie puede tener?",
        answer:
          "La necesaria para la explotación. El reglamento andaluz toma como referencia el 2 % de la parcela para las actuaciones ordinarias, y el planeamiento municipal puede añadir otras condiciones. En una finca de una hectárea, ese 2 % son 200 metros cuadrados.",
      },
      {
        question: "¿Y si necesito una nave mayor?",
        answer:
          "Si se supera esa superficie, puede estudiarse como actuación extraordinaria. Exige una autorización previa a la licencia y más justificación.",
      },
      {
        question: "¿Hace falta licencia para una caseta pequeña?",
        answer:
          "Por regla general, sí. La declaración responsable se reserva a obras de escasa entidad y sencillez técnica que no requieren proyecto. Conviene confirmarlo con el ayuntamiento antes de empezar.",
      },
      {
        question: "¿Puedo usar la caseta como vivienda?",
        answer:
          "No. La construcción queda vinculada al uso agrario que justificó la licencia. La vivienda en suelo rústico tiene sus propios requisitos y autorizaciones.",
      },
    ],
    relacionados: ["replanteo-topografico", "declaracion-catastral", "levantamiento-topografico", "informe-catastral-ubicacion-construcciones"],
  },
  {
    slug: "segregar-vivienda-unir-pisos",
    nombre: "Segregar una vivienda o unir dos pisos",
    title: "Segregar una vivienda en dos o unir dos pisos",
    description:
      "Documentación técnica para dividir una vivienda o un local en dos, o para unir dos pisos o locales contiguos: planos, superficies, licencia, escritura y actualización de Catastro.",
    intro:
      "Dividir una vivienda grande en dos, separar un local o unir dos pisos contiguos son operaciones que modifican la finca registral y la descripción catastral. Requieren planos del estado actual y del resultante, y el control urbanístico del ayuntamiento.",
    cuando: [
      "Quiere dividir una vivienda para vender o alquilar una parte.",
      "Ha comprado el piso contiguo y quiere unirlos.",
      "Va a separar un local en dos con accesos independientes.",
      "Una herencia obliga a repartir un inmueble.",
    ],
    incluye: [
      "Medición y planos del estado actual.",
      "Planos y superficies de las fincas resultantes.",
      "Documentación técnica para la licencia municipal.",
      "Declaración de la alteración en Catastro.",
    ],
    faqs: [
      {
        question: "¿Hace falta permiso de la comunidad de propietarios?",
        answer:
          "En edificios en régimen de propiedad horizontal, la división o agregación de pisos y locales requiere la autorización de la junta en los términos de la Ley de Propiedad Horizontal, salvo que los estatutos lo permitan.",
      },
      {
        question: "¿Se necesita licencia?",
        answer:
          "Sí, con carácter general. Además, cada vivienda resultante debe cumplir las condiciones mínimas de habitabilidad del municipio.",
      },
    ],
    relacionados: ["certificado-de-superficie", "declaracion-catastral", "segregacion-de-fincas"],
  },
  {
    slug: "revision-valor-catastral-ibi",
    nombre: "Modificación del valor catastral",
    title: "Modificación del valor catastral por errores en el inmueble.",
    description: "Revisamos la superficie, el uso, la antigüedad y la categoría de su inmueble. Preparamos la justificación técnica para corregir el valor catastral cuando proceda.",
    intro: "Para solicitar la modificación del valor catastral hay que identificar qué dato puede estar mal y cómo influye en la valoración. Contrastamos la ficha del Catastro con los planos, el estado del inmueble y la ponencia de valores del municipio.",
    cuando: [
      "Un almacén figura como vivienda.",
      "Consta una ampliación que no existe o una construcción ya demolida.",
      "La fecha de construcción o reforma no coincide con los antecedentes.",
      "Ha recibido una notificación con una nueva valoración."
    ],
    incluye: [
      "Desglose de superficies y usos por planta y construcción.",
      "Comprobación de la antigüedad, categoría y coeficientes aplicados.",
      "Medición y documentación gráfica cuando resulten necesarias.",
      "Informe de las diferencias y preparación de la solicitud que corresponda."
    ],
    secciones: [
      {
        titulo: "Qué documentos necesitamos para revisar el valor.",
        parrafos: [
          "Localice la referencia catastral, el último recibo del IBI y, si la tiene, la notificación de valoración completa. Si acaba de recibirla, indique la fecha de recepción y consulte el plazo que figura en el documento.",
          "Para acreditar una diferencia de superficie sirven de punto de partida los planos acotados. Para una reforma, interesa la documentación que precise su fecha y alcance."
        ]
      },
      {
        titulo: "Ejemplo de una diferencia de superficie.",
        parrafos: [
          "Si su vivienda tiene 90 m² útiles y el Catastro indica 115 m² construidos, la diferencia de 25 m² no demuestra un error. Primero separamos los muros y la parte atribuida de elementos comunes. Después comprobamos si el plano incluye dos veces un anexo o una terraza que se cerró solo en parte."
        ]
      },
      {
        titulo: "Qué ocurre después de la comprobación.",
        parrafos: [
          "Si detectamos un error, identificamos el dato concreto, proponemos la corrección y aportamos las pruebas. Si hubo una obra sin declarar, estudiamos la declaración de la alteración. Cuando los datos coinciden, explicamos el cálculo antes de recomendar una reclamación."
        ]
      }
    ],
    guias: [
      "catastro-mas-metros-reales-bajar-ibi",
      "revisar-valor-catastral-recibo-ibi-jaen"
    ],
    updatedAt: "2027-01-01",
    fuentes: [
      {
        nombre: "Ley del Catastro Inmobiliario, artículos 18 y 22 a 24.",
        href: "https://www.boe.es/buscar/act.php?id=BOE-A-2004-4163#a22"
      }
    ],
    faqs: [
      {
        question: "¿Basta con que la calculadora dé una cifra inferior?",
        answer: "La calculadora ofrece una estimación. Para justificar el cambio hace falta comprobar la valoración individual y documentar la discrepancia."
      },
      {
        question: "¿Es lo mismo el valor catastral que el valor de referencia?",
        answer: "Son valores distintos. Para revisar el IBI utilizamos el valor catastral del inmueble. Si su consulta se refiere a una liquidación por herencia o compra, indique qué valor consta en ella."
      }
    ],
    relacionados: [
      "reduccion-ibi",
      "subsanacion-discrepancias-catastrales",
      "declaracion-catastral"
    ],
  },
  {
    slug: "reduccion-ibi",
    nombre: "Reducción del IBI",
    title: "Reducción del IBI y revisión del recibo municipal.",
    description: "¿Paga más IBI que el año pasado? Comparamos los dos recibos, el tipo municipal y las bonificaciones para identificar si procede solicitar una corrección.",
    intro: "Para saber si puede reducir el IBI, compare el último recibo con el del año anterior de la misma referencia catastral. Revisamos qué ha variado y si corresponde actuar ante el Ayuntamiento, el organismo de recaudación o el Catastro.",
    cuando: [
      "La cuota ha subido y desconoce el motivo.",
      "Ha desaparecido una bonificación del recibo.",
      "Catastro ha corregido el inmueble y quiere comprobar los ejercicios afectados."
    ],
    incluye: [
      "Comparación de las bases y cuotas de ambos ejercicios.",
      "Consulta de la ordenanza fiscal aplicable al municipio y al año del recibo.",
      "Identificación del dato que explica la diferencia y del organismo competente.",
      "Estudio de la rectificación o devolución que proceda según el expediente."
    ],
    secciones: [
      {
        titulo: "Cómo comprobar el cálculo del IBI.",
        parrafos: [
          "Busque en el recibo la base liquidable, el tipo de gravamen y las bonificaciones. Multiplique la base liquidable por el tipo expresado en porcentaje y reste las bonificaciones aplicables. La base liquidable puede diferir del valor catastral.",
          "Ejemplo sin bonificaciones ni recargos. Sobre una base liquidable de 80.000 €, un tipo del 0,50 % da una cuota de 400 €. Si el tipo pasa al 0,55 %, la cuota sube a 440 €. En este supuesto los 40 € de diferencia se explican por el tipo municipal."
        ]
      },
      {
        titulo: "Dónde solicitar la revisión.",
        parrafos: [
          "Si falta una bonificación, compruebe en la ordenanza los requisitos, el plazo y si exige solicitud previa. Si el recibo aplica un tipo distinto al aprobado, consulte al órgano que gestiona el impuesto.",
          "Si el origen está en los metros, el uso o la antigüedad de la construcción, revisamos la descripción catastral. Conserve la notificación y la fecha de recepción para comprobar los plazos del procedimiento."
        ]
      },
      {
        titulo: "Qué indicar para pedir presupuesto.",
        parrafos: [
          "Indique el municipio, el ejercicio, la cuota anterior y la actual. Si tiene una resolución catastral, señale desde qué fecha produce efectos. Con estos datos podemos delimitar el trabajo antes de pedirle más documentación."
        ]
      }
    ],
    guias: [
      "revisar-valor-catastral-recibo-ibi-jaen",
      "catastro-mas-metros-reales-bajar-ibi"
    ],
    updatedAt: "2027-01-01",
    fuentes: [
      {
        nombre: "Ley Reguladora de las Haciendas Locales, artículos 65 a 77.",
        href: "https://www.boe.es/buscar/act.php?id=BOE-A-2004-4214#a65"
      }
    ],
    faqs: [
      {
        question: "¿Una revisión garantiza que pagaré menos IBI?",
        answer: "El resultado depende de los datos comprobados y de la ordenanza. Si la cuota es correcta, la revisión puede concluir sin reducción."
      },
      {
        question: "¿Me devolverán el IBI de años anteriores?",
        answer: "Hay que comprobar la fecha de efectos de la resolución, los recibos y los plazos aplicables a cada ejercicio. La devolución no es automática."
      }
    ],
    relacionados: [
      "revision-valor-catastral-ibi",
      "cambio-titularidad-catastral",
      "subsanacion-discrepancias-catastrales"
    ],
  },
  {
    slug: "ordenacion-de-montes",
    nombre: "Ordenación de montes y planes técnicos",
    title: "Ordenación de montes y planes técnicos en Jaén y Andalucía",
    description:
      "Redactamos planes técnicos y proyectos de ordenación de montes para fincas forestales y dehesas: inventario, aprovechamientos, prevención de incendios y tramitación ante la Junta de Andalucía.",
    intro:
      "Un instrumento de ordenación forestal planifica qué se hace en el monte, cuándo y dónde: cortas, corcho, pastos, mejoras y prevención de incendios. Una vez aprobado por la Junta de Andalucía, los aprovechamientos de madera, leña, corcho y piña previstos en él se comunican, sin pedir autorización para cada uno.",
    cuando: [
      "Quiere aprovechar madera, leña, corcho o piña de forma regular.",
      "Va a solicitar ayudas forestales cuyas bases exigen un instrumento de ordenación.",
      "Tiene un plan técnico caducado o próximo a vencer.",
      "Ha comprado o heredado un monte que ya estaba ordenado.",
      "El monte es público o está declarado protector.",
    ],
    incluye: [
      "Estudio de la finca, su titularidad y sus límites.",
      "Inventario forestal adaptado al tipo de monte.",
      "Plan de aprovechamientos y mejoras.",
      "Medidas de prevención de incendios.",
      "Cartografía y tramitación ante la Junta de Andalucía.",
    ],
    secciones: [
      {
        titulo: "Qué documento corresponde a su monte",
        lista: [
          "Proyecto de ordenación de montes: obligatorio en montes públicos de 400 hectáreas o más.",
          "Plan técnico de ordenación de montes: para montes privados y para públicos de menor superficie.",
          "Plan técnico de ordenación simplificado: formulario normalizado para montes de hasta 400 hectáreas.",
          "Adhesión a un modelo tipo de gestión: para los casos con modelo aprobado, como eucaliptales y choperas.",
        ],
      },
      {
        titulo: "¿Es obligatorio en un monte privado?",
        parrafos: [
          "Con carácter general, no. La Ley 3/2026, de Montes de Andalucía, lo exige en los montes públicos y en los protectores, y permite que un reglamento añada otros supuestos.",
          "Sin instrumento aprobado, los aprovechamientos de madera, leña y corcho requieren autorización previa, salvo excepciones como los de turno corto o los domésticos de menor cuantía, que se tramitan con declaración responsable.",
        ],
      },
      {
        titulo: "Quién puede redactarlo y cuánto tarda",
        parrafos: [
          "La ley exige que lo dirija, supervise y suscriba un profesional con titulación forestal universitaria. En nuestro caso, lo redacta y firma un ingeniero técnico forestal.",
          "El procedimiento de aprobación tiene un plazo máximo de seis meses. A ese tiempo hay que sumar el inventario y la redacción, que dependen de la superficie y del tipo de monte.",
        ],
      },
      {
        titulo: "Ventajas fiscales",
        parrafos: [
          "La superficie en la que se realicen repoblaciones o regeneración de masas arboladas, sujeta a un proyecto de ordenación o plan técnico aprobado, puede quedar exenta de IBI durante 15 años. Hay que solicitarlo: no se aplica de oficio ni alcanza a toda la finca por el hecho de tener un plan.",
        ],
      },
    ],
    updatedAt: "2026-12-22",
    fuentes: [
      { nombre: "Ley 3/2026, de Montes de Andalucía, artículos 55, 62 y 100", href: "https://www.boe.es/buscar/act.php?id=BOE-A-2026-7559" },
      { nombre: "Orden de 13 de mayo de 2022, Instrucciones Generales para la Ordenación de Montes", href: "https://www.juntadeandalucia.es/eboja/2022/95/BOJA22-095-00333-8181-01_00261458.pdf" },
      { nombre: "Ley Reguladora de las Haciendas Locales, artículo 62.2.c", href: "https://www.boe.es/buscar/act.php?id=BOE-A-2004-4214" },
    ],
    faqs: [
      {
        question: "¿Qué ocurre con el plan técnico si compro o heredo la finca?",
        answer:
          "El nuevo titular puede subrogarse en el instrumento vigente. Si renuncia a hacerlo, el plan pierde eficacia para esa superficie. Conviene comunicar el cambio de titularidad antes de iniciar aprovechamientos.",
      },
      {
        question: "¿Puedo dividir una finca de monte?",
        answer:
          "Con límites. La Ley 3/2026 declara indivisibles las parcelas de monte de menos de 20 hectáreas. En las demás, cada parcela resultante debe tener al menos 10 hectáreas, salvo que lo segregado se una a un monte colindante que alcance esa superficie.",
      },
      {
        question: "¿El plan sirve también para la prevención de incendios?",
        answer:
          "Sí. La aprobación del instrumento de ordenación incluye la de las medidas de prevención de incendios del monte. Si no hay instrumento, se necesita un plan de prevención de incendios aparte.",
      },
      {
        question: "¿Puedo cortar leña para mi casa sin plan técnico?",
        answer:
          "Los aprovechamientos domésticos de menor cuantía no requieren autorización, pero sí una declaración responsable previa ante la Administración forestal.",
      },
    ],
    relacionados: ["plan-prevencion-incendios-autoproteccion", "plan-tecnico-de-caza", "valoracion-forestal-arbolado", "medicion-de-fincas", "segregacion-de-fincas"],
  },
  {
    slug: "plan-prevencion-incendios-autoproteccion",
    nombre: "Prevención de incendios y autoprotección",
    title: "Plan de prevención de incendios forestales y autoprotección",
    description:
      "Redactamos planes de prevención de incendios para fincas forestales y planes de autoprotección para urbanizaciones, campings e instalaciones junto al monte. Jaén y Andalucía.",
    intro:
      "Son dos documentos distintos. El plan de prevención organiza los trabajos que reducen el riesgo de incendio en una finca forestal. El plan de autoprotección indica cómo actuar y evacuar si el fuego amenaza una urbanización, un camping o una instalación. Le decimos cuál necesita y lo preparamos.",
    cuando: [
      "Tiene una finca forestal o una dehesa sin plan técnico de ordenación.",
      "Su plan de prevención está caducado o hay que revisarlo.",
      "Debe acreditar los trabajos de prevención realizados.",
      "Gestiona una urbanización, un camping o un alojamiento junto al monte.",
      "El ayuntamiento o la Junta le han pedido un plan de autoprotección.",
    ],
    incluye: [
      "Visita y estudio de la vegetación, los accesos y las construcciones.",
      "Valoración del riesgo de incendio.",
      "Fajas, desbroces, cortafuegos, caminos y puntos de agua necesarios.",
      "Cartografía y calendario de trabajos.",
      "Medios, avisos y evacuación, en los planes de autoprotección.",
      "Presentación ante la Junta de Andalucía o el ayuntamiento.",
    ],
    secciones: [
      {
        titulo: "Plan de prevención: para fincas forestales",
        parrafos: [
          "La Ley 3/2026, de Montes de Andalucía, lo exige cuando el monte no tiene un instrumento de ordenación aprobado. Si ya tiene un plan técnico o un proyecto de ordenación, las medidas contra incendios van incluidas en él.",
          "En montes de más de 400 hectáreas debe redactarlo un profesional con titulación forestal universitaria. Hasta esa superficie puede hacerlo el propietario con el formulario oficial, y nosotros podemos prepararlo por usted.",
          "Lo aprueba la Consejería competente en materia forestal. Los propietarios de fincas colindantes pueden presentar un plan conjunto.",
        ],
      },
      {
        titulo: "Plan de autoprotección: para personas e instalaciones",
        parrafos: [
          "Es obligatorio en las Zonas de Peligro para los núcleos de población aislada, las urbanizaciones, los campings, las empresas y las instalaciones o actividades. También para las empresas y asociaciones que realizan explotación forestal en esas zonas.",
          "Se presenta en el ayuntamiento, que lo aprueba y lo incorpora a su plan local de emergencia. En actividades nuevas, el plazo es de seis meses desde la autorización de emplazamiento o funcionamiento.",
        ],
      },
      {
        titulo: "Medidas básicas junto al monte",
        lista: [
          "Faja de seguridad de al menos 15 metros, sin residuos, matorral ni hierba seca. Los árboles pueden mantenerse aclarados.",
          "Caminos privados y cunetas limpios de vegetación seca.",
          "Tomas de agua accesibles y señalizadas para los vehículos de extinción, cuando el plan las exija.",
          "En los campings, extintores de agua y una reserva mínima de 7.000 litros.",
        ],
      },
      {
        titulo: "Revisión y certificado de los trabajos",
        parrafos: [
          "La Ley 3/2026 obliga a acreditar cada cinco años los trabajos de prevención con un certificado de un profesional con titulación forestal universitaria. También prevé revisar los planes cada diez años.",
          "El reglamento anterior, que se sigue aplicando en lo que no contradiga a la ley, fijaba una vigencia de unos cinco años. Por eso conviene comprobar la fecha y la resolución de cada plan.",
        ],
      },
    ],
    updatedAt: "2026-12-23",
    fuentes: [
      { nombre: "Ley 3/2026, de Montes de Andalucía, artículos 98, 100 y 102", href: "https://www.boe.es/buscar/act.php?id=BOE-A-2026-7559" },
      { nombre: "Ley 5/1999, de Prevención y Lucha contra los Incendios Forestales, artículos 3 y 42 a 44", href: "https://www.boe.es/buscar/act.php?id=BOE-A-1999-17140" },
      { nombre: "Decreto 247/2001, Reglamento de Prevención y Lucha contra los Incendios Forestales, artículos 9, 24, 25 y 33", href: "https://noticias.juridicas.com/base_datos/CCAA/an-d247-2001.html" },
    ],
    faqs: [
      {
        question: "¿Necesito un plan si mi finca es pequeña?",
        answer:
          "La ley permite que un reglamento fije una superficie mínima por debajo de la cual no haga falta. Mientras tanto, conviene comprobar si el terreno es forestal y si tiene ya un plan. Con la referencia catastral podemos orientarle.",
      },
      {
        question: "¿Un cortijo o una casa aislada necesita plan de autoprotección?",
        answer:
          "Depende de su ubicación y de su uso. La obligación se refiere a núcleos de población aislada, urbanizaciones e instalaciones o actividades en Zona de Peligro. La faja de seguridad de 15 metros sí se exige a las edificaciones en general. Lo comprobamos en cada caso.",
      },
      {
        question: "¿Cuál es la época de más riesgo?",
        answer:
          "En Andalucía, la época de peligro alto va del 1 de junio al 15 de octubre. Es mejor preparar el plan y hacer los trabajos en otoño e invierno.",
      },
      {
        question: "¿Me conviene más un plan de prevención o un plan técnico de ordenación?",
        answer:
          "Si quiere aprovechar madera, leña o corcho de forma regular, suele interesar el plan técnico, porque ya incluye la prevención de incendios. Si solo necesita cumplir con la prevención, basta con el plan de prevención.",
      },
      {
        question: "¿Qué pasa si no tengo el plan?",
        answer:
          "No elaborar un plan obligatorio está tipificado como infracción. La sanción depende de cada caso.",
      },
    ],
    relacionados: ["ordenacion-de-montes", "plan-tecnico-de-caza", "valoracion-forestal-arbolado", "medicion-de-fincas"],
  },
  {
    slug: "plan-tecnico-de-caza",
    nombre: "Plan técnico de caza",
    title: "Plan técnico de caza para cotos en Jaén y Andalucía",
    description:
      "Redactamos y tramitamos planes técnicos de caza para cotos de caza mayor y menor: censos, capturas, cartografía, renovación y modificaciones ante la Junta de Andalucía.",
    intro:
      "El plan técnico de caza es el documento que permite cazar en un coto. Recoge qué especies hay, cuántas piezas se pueden abatir, con qué modalidades y qué zonas quedan en reserva. Es obligatorio en todos los terrenos cinegéticos de Andalucía y sin un plan en vigor no se puede cazar.",
    cuando: [
      "Va a constituir un coto de caza.",
      "Su plan termina esta temporada y hay que renovarlo.",
      "Ha incorporado o retirado fincas del coto.",
      "Quiere cambiar especies, cupos o modalidades.",
      "Varios cotos colindantes quieren gestionar la caza en común.",
    ],
    incluye: [
      "Estudio del coto, sus límites y su documentación.",
      "Censos de las especies cinegéticas y datos del resto de la fauna.",
      "Propuesta de capturas, modalidades y medidas de gestión.",
      "Cartografía con zona de reserva, manchas, itinerarios de censo y zonas de seguridad.",
      "Firma y presentación electrónica ante la Junta de Andalucía.",
    ],
    secciones: [
      {
        titulo: "Cuánto dura y cuándo hay que renovarlo",
        parrafos: [
          "La vigencia es de cinco años y se cuenta por temporadas completas, del 1 de junio al 31 de mayo. En los cotos acogidos a evaluación continua es indefinida, mientras cumplan sus requisitos.",
          "Presente el nuevo plan al menos tres meses antes de que termine el actual. Si lo hace y la Junta no ha resuelto a tiempo, el plan se prorroga hasta que haya resolución. Si se presenta más tarde, no podrá cazar hasta que se apruebe el nuevo.",
        ],
      },
      {
        titulo: "Cuándo basta una modificación y cuándo hace falta otro plan",
        lista: [
          "Modificación: si cambia hasta el 25 por ciento de la superficie del coto o quiere una gestión no prevista en el plan.",
          "Plan nuevo: si cambia más del 25 por ciento de la superficie, si instala cercados no previstos que superen ese porcentaje o si implanta un sistema de calidad cinegética.",
        ],
      },
      {
        titulo: "Superficie mínima de un coto",
        parrafos: [
          "Con carácter general, 250 hectáreas si el aprovechamiento principal es la caza menor y 500 si es la caza mayor. En los cotos deportivos son 500 y 1.000 hectáreas, respectivamente.",
          "Antes de solicitar el coto comprobamos la superficie, los límites y los derechos de caza sobre cada parcela. Es donde aparecen más problemas.",
        ],
      },
      {
        titulo: "La memoria anual es aparte",
        parrafos: [
          "El titular del coto debe presentar cada año, antes del 15 de junio, la memoria de actividades de la temporada anterior. Recoge las capturas, las cacerías celebradas y las repoblaciones. Podemos ayudarle a prepararla.",
        ],
      },
    ],
    updatedAt: "2026-12-23",
    fuentes: [
      { nombre: "Decreto 126/2017, Reglamento de Ordenación de la Caza en Andalucía, artículos 12 a 16 y 37", href: "https://www.juntadeandalucia.es/boja/2017/149/5" },
      { nombre: "Junta de Andalucía, trámite de aprobación de planes técnicos de caza", href: "https://www.juntadeandalucia.es/servicios/sede/tramites/procedimientos/detalle/747.html" },
    ],
    faqs: [
      {
        question: "¿Quién firma el plan técnico de caza?",
        answer:
          "Un técnico competente, junto con la persona o entidad titular del aprovechamiento. En nuestro caso lo redacta y firma un ingeniero técnico forestal.",
      },
      {
        question: "¿Cuánto tarda la Junta en aprobarlo?",
        answer:
          "El plazo general es de tres meses. Si no hay respuesta en ese tiempo, el plan se entiende desestimado. En los planes integrados de varios cotos, el plazo es de seis meses.",
      },
      {
        question: "¿Puedo cazar mientras se tramita la renovación?",
        answer:
          "Solo si presentó el nuevo plan con al menos tres meses de antelación. En ese caso se prorroga la última temporada del plan anterior hasta que la Junta resuelva.",
      },
      {
        question: "¿Cuándo conviene empezar?",
        answer:
          "Con tiempo suficiente para hacer los censos en la época adecuada. Si el plan termina el 31 de mayo, lo prudente es empezar el otoño anterior y presentarlo antes de finales de febrero.",
      },
    ],
    relacionados: ["ordenacion-de-montes", "plan-prevencion-incendios-autoproteccion", "medicion-de-fincas", "valoracion-forestal-arbolado"],
  },
  {
    slug: "valoracion-forestal-arbolado",
    nombre: "Valoración forestal y de arbolado",
    title: "Valoración forestal y de arbolado: montes, dehesas y árboles ornamentales",
    description:
      "Valoramos montes, dehesas, madera, corcho y árboles ornamentales para herencias, compraventas, expropiaciones, daños e incendios. Informe firmado por ingeniero técnico forestal.",
    intro:
      "El valor de un monte no es solo el del suelo: cuentan la madera, el corcho, la leña, los pastos, la caza y la edad del arbolado. Un árbol de jardín, en cambio, se valora por su función ornamental y no por su madera. Elegimos el método según el bien y la finalidad, y lo justificamos en el informe.",
    cuando: [
      "Herencias, divorcios y compraventas de fincas forestales.",
      "Daños por incendio, corta no autorizada u obras.",
      "Reclamaciones a un seguro o a un vecino por un árbol dañado.",
      "Expropiaciones y servidumbres que afectan al arbolado.",
      "Venta de madera, leña o corcho en pie.",
    ],
    incluye: [
      "Visita, identificación de especies y mediciones.",
      "Inventario y estado del arbolado.",
      "Elección y justificación del método de valoración.",
      "Informe con fotografías, planos y cálculo detallado.",
      "Ratificación en juicio, si se solicita.",
    ],
    secciones: [
      {
        titulo: "Qué método se aplica",
        lista: [
          "Madera, leña y corcho: por las existencias medidas y el precio de mercado, descontando los costes del aprovechamiento.",
          "Masas jóvenes: por los costes de implantación o por el valor esperado al final del turno.",
          "Fincas forestales completas: por comparación con ventas similares o por la renta que producen.",
          "Árboles, palmeras y arbustos ornamentales: con la Norma Granada, método publicado por la Asociación Española de Parques y Jardines Públicos.",
        ],
      },
      {
        titulo: "Si el arbolado ha sufrido daños",
        parrafos: [
          "Haga fotografías con fecha y no retire los restos hasta que se hayan medido, salvo que exista peligro. Los tocones, las trozas y la madera quemada permiten calcular lo que había. Cuanto antes se visite la finca, más sólida es la valoración.",
        ],
      },
      {
        titulo: "Qué necesitamos para empezar",
        lista: [
          "Referencia catastral o localización de la finca.",
          "Finalidad del informe y fecha a la que debe referirse el valor.",
          "Fotografías, si hay daños.",
          "Plan técnico, facturas de aprovechamientos u otros antecedentes, si existen.",
        ],
      },
    ],
    updatedAt: "2026-12-22",
    faqs: [
      {
        question: "¿Cuánto vale un árbol?",
        answer:
          "Depende de la especie, el tamaño, el estado, la ubicación y la finalidad del informe. No hay un precio por árbol válido para todos los casos.",
      },
      {
        question: "¿La Norma Granada es obligatoria?",
        answer:
          "No con carácter general. Es un método técnico muy usado para arbolado ornamental, y algunas ordenanzas municipales remiten a él. No está pensado para valorar la madera de un monte.",
      },
      {
        question: "¿El informe sirve para un juicio?",
        answer:
          "Sí, si se encarga como informe pericial. Debe indicarse desde el principio para darle la estructura adecuada y prever la ratificación.",
      },
    ],
    relacionados: ["valoracion-agraria", "ordenacion-de-montes", "tasacion-pericial-contradictoria", "informe-pericial-topografico"],
  },
  {
    slug: "estudio-hidrologico-inundabilidad",
    nombre: "Estudios hidrológicos y de inundabilidad",
    title: "Estudio hidrológico y de inundabilidad para fincas y construcciones",
    description:
      "Estudios hidrológicos e hidráulicos para obras y construcciones junto a ríos y arroyos: caudales de avenida, zona inundable y documentación para el organismo de cuenca. Jaén y Andalucía.",
    intro:
      "Construir, vallar o mover tierras cerca de un arroyo exige saber hasta dónde llega el agua en una crecida. El estudio hidrológico calcula el caudal; el hidráulico, la superficie que se inunda, la profundidad y la velocidad. Con esos datos el organismo de cuenca puede resolver y usted sabe si la obra es viable.",
    cuando: [
      "Quiere construir o ampliar a menos de 100 metros de un cauce.",
      "Su parcela aparece como inundable en la cartografía oficial.",
      "El ayuntamiento o la Confederación Hidrográfica le ha pedido el estudio.",
      "Proyecta un paso, un badén o un vallado junto a un arroyo.",
      "Va a comprar una finca con un cauce dentro o en el lindero.",
    ],
    incluye: [
      "Consulta de la cartografía oficial de zonas inundables.",
      "Delimitación de la cuenca y cálculo de caudales.",
      "Topografía del cauce y sus márgenes.",
      "Modelo hidráulico con calados y velocidades.",
      "Memoria, planos y conclusiones sobre la viabilidad.",
    ],
    secciones: [
      {
        titulo: "Las distancias que debe conocer",
        lista: [
          "Zona de servidumbre: cinco metros a cada lado del cauce, para uso público.",
          "Zona de policía: 100 metros a cada lado. Las construcciones, los movimientos de tierra importantes y otros usos están condicionados.",
          "Zona de flujo preferente: donde se concentra la corriente o la crecida de 100 años puede causar daños graves. Tiene las limitaciones más estrictas.",
          "Zona inundable: puede extenderse más allá de los 100 metros.",
        ],
      },
      {
        titulo: "Qué trámite hace falta",
        parrafos: [
          "En zona de policía y en zona inundable hay que presentar una declaración responsable u obtener autorización previa del organismo de cuenca, según la actuación. Es un trámite distinto de la licencia municipal: tener una no exime de la otra.",
          "En la mayor parte de Jaén el organismo competente es la Confederación Hidrográfica del Guadalquivir. Antes de encargar el estudio completo comprobamos si es necesario, porque algunas actuaciones pueden resolverse con documentación más sencilla.",
        ],
      },
      {
        titulo: "Cuándo no se puede construir",
        parrafos: [
          "En suelo rural situado en zona de flujo preferente no se permiten, con carácter general, nuevas edificaciones ni obras que aumenten la ocupación o el volumen de las existentes. El estudio puede precisar los límites de esa zona, pero no sustituye a la prohibición.",
        ],
      },
    ],
    updatedAt: "2026-12-22",
    fuentes: [
      { nombre: "Reglamento del Dominio Público Hidráulico, artículos 6, 9, 9 bis, 14 bis y 78", href: "https://www.boe.es/buscar/act.php?id=BOE-A-1986-10638" },
    ],
    faqs: [
      {
        question: "¿Un arroyo seco también tiene zona de policía?",
        answer:
          "Puede tenerla. Un cauce público no deja de serlo por estar seco parte del año. Hay que comprobar en cada caso si es un cauce público o una vaguada privada.",
      },
      {
        question: "¿El estudio garantiza la autorización?",
        answer:
          "No. Aporta los datos para que el organismo de cuenca resuelva. Si el resultado es desfavorable, permite buscar otra ubicación antes de gastar en el proyecto.",
      },
      {
        question: "¿Mi finca sale inundable y nunca se ha inundado, puedo corregirlo?",
        answer:
          "La cartografía oficial considera crecidas poco frecuentes, así que no haberla visto inundada no basta. Un estudio de detalle puede aportar datos más precisos, que debe valorar la Administración.",
      },
    ],
    relacionados: ["levantamiento-topografico", "proyecto-caseta-aperos-nave-agraria", "deslinde-y-amojonamiento", "servidumbres-y-caminos"],
  },
];

export function getServicio(slug: string) {
  return SERVICIOS.find((servicio) => servicio.slug === slug) ?? null;
}
