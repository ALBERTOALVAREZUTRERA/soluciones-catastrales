import type { Localidad } from "./localidades-tipos";

export const LOCALIDADES_B: readonly Localidad[] = [
  {
    slug: "ubeda",
    nombre: "Úbeda",
    title: "Topografía y Catastro en Úbeda: olivar, casco y naves",
    description:
      "Medición de olivares en La Loma, casas del casco histórico de Úbeda y naves. Preparamos planos, GML e informes técnicos para Catastro, notaría y Registro.",
    intro: [
      "En Úbeda el trabajo cambia mucho según dónde esté el inmueble. Un olivar de La Loma se mide por sus lindes y caminos. Una casa del casco histórico se mide por sus muros, patios y medianeras. En una nave importa, además, lo que se ha construido después de la primera escritura.",
      "Somos un gabinete técnico con oficina en Andújar y nos desplazamos a Úbeda para tomar los datos de campo. Antes de ir, revisamos la nota simple, la escritura y la ficha catastral. Así sabemos qué hay que medir y para qué trámite va a servir.",
    ],
    secciones: [
      {
        titulo: "Olivar tradicional y olivar intensivo: qué se mide en cada uno.",
        parrafos: [
          "En el olivar tradicional el lindero suele deducirse de las hileras, de un ribazo o de un mojón que solo conocen los dueños. Conviene recorrerlo con alguien que sepa dónde está. Medimos esos puntos con receptor GNSS y los comparamos con la parcela catastral y con los títulos.",
          "En una plantación intensiva el límite de la plantación no siempre es el límite de la finca. Puede haber calles de servicio, cabeceras para girar la maquinaria o varias parcelas explotadas como una sola. Separamos lo que se cultiva de lo que es propiedad.",
          "También miramos el cultivo que figura en Catastro. Si el olivar pasó de secano a regadío y nadie lo comunicó, corresponde presentar una declaración. Si Catastro asignó mal el cultivo desde el principio, se pide una subsanación.",
        ],
      },
      {
        titulo: "Casas del casco histórico.",
        parrafos: [
          "El conjunto monumental renacentista de Úbeda está inscrito en la Lista del Patrimonio Mundial junto con el de Baeza. Esa protección no impide medir una casa ni corregir su descripción. Sí obliga a comprobar el planeamiento y las autorizaciones necesarias antes de proyectar cualquier obra.",
          "Las casas antiguas tienen muros gruesos, plantas que no coinciden entre sí y patios compartidos o cerrados con el tiempo. Medimos cada planta por separado y dibujamos la parcela aparte. De ese modo se ve si el error está en el suelo, en la superficie construida o en ambos. Si la casa linda con otra por un muro común, anotamos su grosor y el criterio seguido para repartirlo.",
        ],
      },
      {
        titulo: "Naves y parcelas de uso industrial.",
        parrafos: [
          "Una nave se amplía con un muelle, una entreplanta o un cobertizo, y los papeles se quedan como estaban. Cuando llega la venta o la financiación, la descripción ya no encaja. Comprobamos estos puntos.",
        ],
        lista: [
          "Huella real de la nave y de sus anexos.",
          "Superficie construida de las entreplantas.",
          "Patio de maniobra y límites con la calle y las parcelas vecinas.",
          "Uso que consta en Catastro para cada parte del edificio.",
        ],
      },
      {
        titulo: "El archivo GML que pide la notaría.",
        parrafos: [
          "Si la parcela catastral coincide con su finca, suele bastar la certificación catastral descriptiva y gráfica. El archivo GML propio hace falta cuando el dibujo de Catastro no refleja los linderos o cuando la finca se divide o se agrupa.",
          "Con ese archivo se solicita el Informe de Validación Gráfica Alternativa. Un resultado positivo indica que la delimitación cumple los requisitos técnicos para llegar a Catastro. La inscripción la decide después el registrador.",
          "Si lo que va a inscribir es una edificación, el documento es otro. Se aportan las coordenadas de la huella construida, normalmente con el Informe Catastral de Ubicación de las Construcciones.",
        ],
      },
      {
        titulo: "Revisar el IBI de un inmueble en Úbeda.",
        parrafos: [
          "El tipo general de 2026 en Úbeda es del 0,79 % para urbana y del 1,16 % para rústica. El tipo lo fija el ayuntamiento y no se discute con una medición. Lo que sí puede revisarse es la descripción del inmueble: metros, uso, antigüedad, categoría o cultivo.",
          "Le decimos si la diferencia encontrada le favorece o le perjudica. Una medición también puede mostrar que Catastro tiene menos metros de los que existen. En ese caso conviene conocer las consecuencias antes de presentar un escrito.",
        ],
      },
      {
        titulo: "Qué necesitamos para empezar.",
        lista: [
          "Referencia catastral o recibo del IBI.",
          "Escritura o nota simple, aunque sea antigua.",
          "Carta de Catastro, de la notaría o del Registro, si ha recibido alguna.",
          "Una explicación breve de lo que quiere hacer con el inmueble.",
        ],
      },
    ],
    faqs: [
      {
        question: "¿Tienen oficina en Úbeda?",
        answer:
          "No. La oficina está en Andújar. Nos desplazamos a Úbeda para medir y el resto de la documentación puede enviarse por correo electrónico o WhatsApp.",
      },
      {
        question: "¿Pueden medir un olivar sin que esté el vecino?",
        answer:
          "Sí, podemos medir su finca. Si hay dudas sobre la linde, es mejor que el colindante acuda y señale los mojones que reconoce. La medición por sí sola no le obliga a aceptar el lindero.",
      },
      {
        question: "Mi casa del casco tiene menos metros que en Catastro. ¿Qué hago?",
        answer:
          "Lo primero es medirla y ver si Catastro cuenta bien las plantas, los patios y las zonas comunes. Si el error es suyo, se presenta la subsanación con planos y fotografías.",
      },
      {
        question: "¿Debo declarar la ampliación de una nave?",
        answer:
          "Sí, las ampliaciones se declaran en Catastro. Es un trámite separado de la licencia municipal y de la inscripción de la obra en el Registro.",
      },
      {
        question: "¿El informe de validación resuelve un conflicto de lindes?",
        answer:
          "No. Comprueba la geometría frente a la cartografía catastral. La propiedad de la franja discutida se resuelve por acuerdo, por deslinde o ante el juzgado.",
      },
    ],
    servicios: [
      "medicion-de-fincas",
      "levantamiento-topografico",
      "gml-parcela-catastral",
      "informe-catastral-ubicacion-construcciones",
      "declaracion-catastral",
      "revision-valor-catastral-ibi",
    ],
    guias: [
      "errores-validacion-gml-catastro-ivga",
      "declarar-obra-nueva-piscina-nave-catastro-icuc",
      "revisar-valor-catastral-recibo-ibi-jaen",
    ],
  },
  {
    slug: "baeza",
    nombre: "Baeza",
    title: "Técnico catastral en Baeza para herencias y divisiones",
    description:
      "Ayuda técnica en Baeza para repartir una herencia, dividir una casa o un cortijo y poner de acuerdo escritura, Catastro y Registro. Medición, planos y GML.",
    intro: [
      "Muchas dudas sobre una finca aparecen al repartirla. Los herederos reúnen escrituras de distintas épocas, recibos a nombre de un abuelo y una casa que ya no se parece a la descrita. En Baeza puede tratarse de una vivienda del centro, de un cortijo con tierra o de varias parcelas de olivar.",
      "Nuestra parte es la técnica: identificar cada bien, medirlo y preparar los planos que necesitan la notaría, Catastro y el Registro. El reparto lo deciden los herederos con su abogado o su notario. Viajamos a Baeza desde nuestro despacho de Andújar.",
    ],
    secciones: [
      {
        titulo: "Antes de firmar la partición.",
        parrafos: [
          "Conviene hacer una lista de bienes y cruzarla con dos fuentes. El Registro dice qué fincas están inscritas y a nombre de quién. Catastro dice qué parcelas existen y dónde están. Una finca registral puede ocupar varias parcelas catastrales, y también sucede lo contrario.",
        ],
        lista: [
          "Comprobamos qué parcela corresponde a cada finca de la escritura.",
          "Señalamos las que no aparecen inscritas o figuran a nombre de otra persona.",
          "Calculamos la diferencia entre la superficie del título y la medida.",
          "Indicamos qué correcciones conviene resolver antes de adjudicar y cuáles pueden esperar.",
        ],
      },
      {
        titulo: "Dividir una casa entre hermanos.",
        parrafos: [
          "Partir una casa en dos viviendas no es trazar una línea en el plano. Hay que estudiar los accesos, la escalera, las instalaciones y las zonas que seguirán siendo comunes. Después se comprueba si el planeamiento municipal permite el número de viviendas que se busca.",
          "Baeza comparte con Úbeda la declaración de Patrimonio Mundial de sus conjuntos renacentistas. Si la casa está en un ámbito protegido, pueden exigirse condiciones o permisos añadidos. Lo consultamos antes de dibujar una solución que luego no se pueda autorizar.",
          "Cuando la división no es viable, queda la opción de adjudicar la casa a un heredero y compensar a los demás. Para ese acuerdo también sirve un plano con superficies fiables. El plano recoge cada planta, los patios y los anexos, con la superficie útil y la construida por separado.",
        ],
      },
      {
        titulo: "Cortijos con vivienda, patio y tierra.",
        parrafos: [
          "La escritura de un cortijo suele hablar de casa, cuadras, era y corrales sin decir dónde está cada cosa. Parte de esas piezas puede estar en ruina y otras pueden haberse levantado más tarde. Medimos lo que queda en pie y lo situamos dentro de la finca.",
          "Un edificio derruido que Catastro mantiene como construido puede corregirse con fotografías y un informe. Si hubo una demolición que debía comunicarse, el trámite es la declaración.",
          "Las construcciones sin inscribir se estudian una a una. La antigüedad puede permitir su entrada en el Registro, pero no cambia su situación urbanística.",
        ],
      },
      {
        titulo: "Repartir el olivar en lotes.",
        parrafos: [
          "Dos lotes con los mismos metros pueden valer distinto por el acceso, el agua, la pendiente o la edad de los olivos. Por eso medimos primero el perímetro completo y después proponemos líneas que se puedan reconocer sobre el terreno.",
          "Segregar suelo rústico exige comprobar la unidad mínima de cultivo y obtener la licencia municipal o la declaración de innecesariedad. Si no se puede segregar, los herederos pueden repartirse fincas enteras o mantener una en común.",
          "Cada porción resultante lleva su propia representación gráfica, incluido el resto de la finca matriz. Los archivos GML se validan en la Sede del Catastro antes de ir a la firma.",
        ],
      },
      {
        titulo: "Si la escritura y la medición no coinciden.",
        parrafos: [
          "Las diferencias pequeñas pueden corregirse sin expediente, dentro de los límites de la Ley Hipotecaria. Para las demás existen el procedimiento registral del artículo 199 y el expediente notarial del artículo 201.1. En ambos se avisa a los colindantes.",
          "Ninguna de estas vías sirve para sumar a la herencia un terreno que nunca formó parte de la finca. Ese terreno necesita su propio título. Si aparece una situación así, la dejamos indicada en el informe para que la valore quien lleve la herencia.",
        ],
      },
      {
        titulo: "Recibos del IBI a nombre del fallecido.",
        parrafos: [
          "El recibo sigue llegando al titular que consta en Catastro hasta que se comunica el cambio. Al revisarlo, comprobamos también metros, usos y construcciones. La última valoración colectiva de Baeza es del año 2000, así que merece la pena mirar si la ficha recoge las reformas y derribos posteriores. Cambiar el titular no corrige esos datos. Son dos gestiones que pueden prepararse a la vez, pero cada una lleva su documentación.",
        ],
      },
    ],
    faqs: [
      {
        question: "¿Hay que medir todas las fincas de una herencia?",
        answer:
          "No siempre. Revisamos primero los documentos. Si la parcela catastral coincide con la finca y nadie discute sus lindes, puede bastar con la certificación catastral.",
      },
      {
        question: "¿Puede encargar la medición un solo heredero?",
        answer:
          "Puede hacerlo, aunque recomendamos informar a los demás. Firmar la partición o dividir una finca común requiere la intervención de quienes tengan derechos sobre ella.",
      },
      {
        question: "¿Ustedes redactan el cuaderno particional?",
        answer:
          "No. Aportamos la medición, los planos, los archivos y el informe técnico. El cuaderno corresponde al abogado o a la notaría que lleve la herencia.",
      },
      {
        question: "¿Qué ocurre si una finca heredada no está inscrita?",
        answer:
          "Habrá que estudiar la inmatriculación, que es la primera inscripción en el Registro. Los títulos disponibles y la situación catastral determinan la vía.",
      },
    ],
    servicios: [
      "cambio-titularidad-catastral",
      "segregar-vivienda-unir-pisos",
      "segregacion-de-fincas",
      "representacion-grafica-alternativa",
      "inmatriculacion-expediente-de-dominio",
      "obra-nueva-antigua-certificado-antiguedad",
    ],
    guias: [
      "cambio-titularidad-catastro-herencia",
      "diferencia-metros-escritura-catastro-registro",
    ],
  },
  {
    slug: "martos",
    nombre: "Martos",
    title: "Medición de fincas y deslindes en Martos",
    description:
      "Medimos olivares en pendiente, lindes y parcelas industriales en Martos. Deslindes, certificados de superficie, GML y corrección de errores en Catastro.",
    intro: [
      "Una linde de olivar en ladera puede moverse sin que nadie lo pretenda. Cae un ribazo, se pierde un mojón, se labra un poco más arriba. En una parcela pequeña, una franja estrecha ya supone una parte apreciable de la superficie.",
      "En Martos atendemos ese tipo de problemas y también los de suelo industrial, que se rigen por otros documentos. El despacho está en Andújar. Acudimos a la finca con el equipo de medición y con la información catastral y registral ya estudiada.",
    ],
    secciones: [
      {
        titulo: "Por qué una finca en cuesta parece tener más metros.",
        parrafos: [
          "La superficie de Catastro y del Registro se expresa en proyección horizontal, como si el terreno se viera desde arriba. Si alguien midió con cinta siguiendo la ladera, obtuvo una cifra mayor. Cuanto más inclinado es el terreno, más se nota.",
          "Esa diferencia no significa que falte tierra. Antes de reclamar al vecino hay que repetir la comprobación con coordenadas. Nuestro certificado recoge la superficie proyectada, el método empleado y los vértices.",
        ],
      },
      {
        titulo: "Cómo se aborda un deslinde.",
        parrafos: [
          "Empezamos por buscar la linde, no por defender una cifra. Estos son los elementos que contrastamos.",
        ],
        lista: [
          "Descripción de linderos en las escrituras de ambas fincas, si se dispone de ellas.",
          "Mojones, muros, ribazos, cunetas y alineaciones de olivos antiguos.",
          "Ortofotos de distintos años, que ayudan a ver si el cultivo avanzó.",
          "Cartografía catastral actual, sabiendo que puede estar desplazada.",
        ],
      },
      {
        titulo: "Con acuerdo y sin acuerdo entre vecinos.",
        parrafos: [
          "Si los dos propietarios aceptan la línea, se colocan los hitos, se levanta un plano con coordenadas y ambos lo firman. Ese acuerdo puede llevarse después a la notaría para que tenga acceso al Registro.",
          "Cuando no hay acuerdo, puede intentarse el deslinde ante notario si las fincas están inscritas. El notario convoca a las partes, pero no decide la linde: si no se ponen de acuerdo, cierra el expediente y queda la vía judicial. En ese escenario preparamos un informe pericial que explica los indicios a favor y en contra de cada trazado.",
          "Si la linde da a un camino público o a un cauce, el vecino es una administración. El límite del dominio público no se pacta entre particulares. Pedimos la información disponible sobre ese camino o ese arroyo antes de dar por buena una línea.",
        ],
      },
      {
        titulo: "Parcelas pequeñas de olivar.",
        parrafos: [
          "Hay propietarios con varios trozos separados y otros que compraron parcelas contiguas a lo largo de los años. Los segundos pueden plantearse una agrupación, para tener una sola finca registral en lugar de varias.",
          "Dividir es más difícil. Una parcela rústica reducida puede no admitir segregación, y eso debe consultarse antes de firmar un contrato privado. La unidad mínima aplicable depende del municipio y del tipo de cultivo.",
          "Para vender una de estas parcelas, el comprador querrá saber por dónde entra. Comprobamos si el acceso es por camino público, por una servidumbre inscrita o por simple costumbre. Lo reflejamos en el plano, con la anchura medida del paso.",
        ],
      },
      {
        titulo: "Suelo industrial.",
        parrafos: [
          "Martos cuenta con el polígono industrial Cañada de la Fuente. En un polígono la parcela suele proceder de un proyecto urbanístico, con medidas y alineaciones aprobadas. Hay que partir de ese documento, no de la valla que se encuentre en la calle.",
          "Si la finca nació de una reparcelación, el expediente notarial del artículo 201.1 no permite cambiar su superficie. Habrá que rectificar el título de origen o acudir al procedimiento administrativo que corresponda.",
          "Para una ampliación, hacemos el levantamiento del estado actual y el replanteo de la obra. Terminada la construcción, medimos su huella para la escritura y preparamos la declaración en Catastro.",
        ],
      },
      {
        titulo: "Errores de Catastro que afectan al IBI.",
        parrafos: [
          "Una linde mal dibujada puede atribuirle metros y olivos del colindante. La subsanación debe presentarse con medición y plano, porque la corrección modifica a la vez la parcela de al lado. Catastro dará audiencia a ese vecino.",
          "En naves revisamos la superficie de cada uso. Una oficina, un almacén y un patio cubierto no se describen igual, y una ficha simplificada puede alterar el valor. La última valoración colectiva del municipio es de 1996, por lo que conviene comparar la ficha con el edificio actual. Si la nave se amplió sin comunicarlo, no hay error que subsanar: debe declararse la obra.",
        ],
      },
    ],
    faqs: [
      {
        question: "¿Puede Catastro decidir por dónde va mi linde?",
        answer:
          "No. Catastro describe los inmuebles con fines principalmente fiscales. Su plano es un indicio útil, pero no sustituye a los títulos ni al acuerdo o la sentencia que fije el límite.",
      },
      {
        question: "¿Qué hago si el vecino ha arrancado un mojón?",
        answer:
          "Haga fotografías y no lo recoloque por su cuenta. Podemos medir los restos y las referencias cercanas para proponer la posición anterior. Si prevé un pleito, consulte también a un abogado.",
      },
      {
        question: "¿Sirve un plano hecho con el móvil?",
        answer:
          "Sirve para orientarse. Para discutir una franja estrecha no tiene precisión suficiente, y menos entre árboles o en una ladera. Hace falta un levantamiento con equipo topográfico.",
      },
      {
        question: "¿Pueden replantear una parcela del polígono antes de vallarla?",
        answer:
          "Sí. Necesitamos las coordenadas o los planos aprobados de la parcela. Marcamos los vértices y avisamos si lo existente no cuadra con el proyecto.",
      },
    ],
    servicios: [
      "deslinde-y-amojonamiento",
      "certificado-de-superficie",
      "informe-pericial-topografico",
      "replanteo-topografico",
      "agrupacion-de-fincas",
      "subsanacion-discrepancias-catastrales",
    ],
    guias: [
      "vecino-mueve-linde-catastro-olivar-finca",
      "catastro-mas-metros-reales-bajar-ibi",
    ],
  },
  {
    slug: "alcala-la-real",
    nombre: "Alcalá la Real",
    title: "Fincas, aldeas y Catastro en Alcalá la Real",
    description:
      "Topografía y Catastro en Alcalá la Real y sus aldeas: fincas descritas en fanegas, caseríos, construcciones agrarias antiguas y exceso de cabida.",
    intro: [
      "Alcalá la Real tiene una ciudad y un buen número de aldeas, entre ellas Santa Ana, Mures, Charilla y La Rábita. A eso se suman los caseríos repartidos por el campo. Una misma propiedad puede reunir vivienda, corral, huerto y olivar, con una escritura que lo cuenta todo en tres líneas.",
      "Ayudamos a traducir esa descripción a un plano actual. Salimos de Andújar con la documentación revisada y medimos sobre el terreno, tanto en la ciudad como en las aldeas y en las fincas más apartadas de la Sierra Sur.",
    ],
    secciones: [
      {
        titulo: "Escrituras en fanegas, celemines y cuerdas.",
        parrafos: [
          "Las medidas agrarias tradicionales no valían lo mismo en todos los pueblos. Aplicar una equivalencia encontrada en internet puede dar un resultado equivocado. Buscamos la conversión que usó el propio título o la que corresponde al lugar, y la tratamos como un dato aproximado.",
          "Muchas de aquellas superficies se declaraban a ojo o por la siembra. Cuando la medición actual da otra cifra, hay que averiguar si los linderos son los mismos. Nombres de parajes, caminos y colindantes antiguos ayudan a reconocer la finca.",
        ],
      },
      {
        titulo: "Del exceso de cabida a la inscripción.",
        parrafos: [
          "Si los límites no han cambiado y el error está en los metros, puede rectificarse la cabida. El camino depende del tamaño de la diferencia y de si la parcela catastral coincide con la finca.",
        ],
        lista: [
          "Hasta el 5 % de la superficie inscrita, la corrección puede hacerse sin expediente.",
          "Hasta el 10 %, también, si la certificación catastral coincide plenamente con la finca.",
          "Por encima de esos márgenes, se acude al artículo 199 o al 201.1 de la Ley Hipotecaria.",
          "En todos los supuestos, el registrador valora si se trata de la misma finca.",
        ],
      },
      {
        titulo: "Casas de aldea y caseríos.",
        parrafos: [
          "En una aldea las casas han crecido pegadas unas a otras. Una cámara puede estar sobre la cuadra del vecino y un callejón puede ser público, privado o de varios dueños. El plano de Catastro, visto desde arriba, no siempre explica esas situaciones.",
          "Medimos la casa por dentro y por fuera y preguntamos quién usa cada espacio. Lo que no se pueda demostrar se anota como duda en el informe. Así el notario sabe qué falta por aclarar.",
          "En los caseríos del campo revisamos además el acceso, el pozo y las servidumbres de paso. Son cuestiones que conviene tener escritas antes de comprar o de repartir.",
        ],
      },
      {
        titulo: "Cuadras, almacenes y casetas de otra época.",
        parrafos: [
          "Una construcción agraria antigua puede estar en Catastro y no en la escritura, o no figurar en ningún sitio. Para inscribirla hay que acreditar cuándo se terminó, describirla y situar su huella con coordenadas.",
          "Las ortofotos históricas ayudan a estudiar la fecha, junto con documentos y el examen de los materiales. Si las pruebas no permiten afirmar una antigüedad, no la certificamos.",
          "Rehabilitar, ampliar o cambiar de uso es otro asunto. Una cuadra inscrita no se convierte por ello en vivienda legal, y el régimen del suelo rústico debe consultarse en el ayuntamiento antes de gastar en obras.",
        ],
      },
      {
        titulo: "Fincas que nunca llegaron al Registro.",
        parrafos: [
          "Hay tierras transmitidas con documentos privados o de palabra. En ese caso no cabe rectificar nada, porque falta la primera inscripción. Estudiamos los títulos, medimos la finca y preparamos la parte gráfica de la inmatriculación.",
          "La ley exige para inmatricular una correspondencia estricta con Catastro. Si la parcela está mal dibujada, lo prudente es corregirla antes de ir a la notaría.",
        ],
      },
      {
        titulo: "Qué mirar en la ficha catastral y en el recibo.",
        parrafos: [
          "En una finca con construcciones, la ficha desglosa el suelo, los cultivos y cada edificio. Revise si un almacén aparece como vivienda, si cuenta una cuadra hundida o si el cultivo asignado ya no existe.",
          "La última valoración colectiva de Alcalá la Real es de 2009. Un cambio suyo posterior sin comunicar se regulariza con una declaración. Un fallo de la Administración al recoger los datos se corrige por subsanación, y son expedientes distintos.",
        ],
      },
    ],
    faqs: [
      {
        question: "¿Se desplazan a las aldeas?",
        answer:
          "Sí. Nos interesa conocer antes el acceso y la ubicación exacta. Puede enviarnos la posición desde el móvil o la referencia catastral.",
      },
      {
        question: "¿Cuántos metros tiene una fanega en Alcalá la Real?",
        answer:
          "Depende de la medida que se usara en el documento. No aplicamos una cifra general sin comprobar el título. La superficie que vale para el trámite actual es la medida sobre el terreno.",
      },
      {
        question: "¿Puedo inscribir un cortijo antiguo sin licencia?",
        answer:
          "Puede ser posible si se acredita que pasaron los plazos para ordenar su demolición y se aportan las coordenadas. La inscripción no lo legaliza, y hay suelos protegidos en los que esos plazos no operan igual.",
      },
      {
        question: "Mi casa está en dos parcelas catastrales. ¿Es un problema?",
        answer:
          "No tiene por qué serlo. Comprobamos si la escritura describe una finca o dos y quién es el titular de cada parte. Según el resultado, se corrige Catastro, se agrupan las fincas o se deja como está.",
      },
      {
        question: "¿Qué documentos antiguos conviene buscar?",
        answer:
          "Escrituras de padres y abuelos, particiones, contratos privados, recibos de contribución y planos a mano. También son útiles las fotografías familiares en las que se vea la casa o la linde. No hace falta que nos lo envíe ordenado.",
      },
    ],
    servicios: [
      "rectificacion-de-cabida",
      "obra-nueva-antigua-certificado-antiguedad",
      "inmatriculacion-expediente-de-dominio",
      "informe-catastral-ubicacion-construcciones",
      "servidumbres-y-caminos",
      "subsanacion-discrepancias-catastrales",
    ],
    guias: [
      "diferencia-metros-escritura-catastro-registro",
      "declarar-obra-nueva-piscina-nave-catastro-icuc",
      "cambio-titularidad-catastro-herencia",
    ],
  },
];
