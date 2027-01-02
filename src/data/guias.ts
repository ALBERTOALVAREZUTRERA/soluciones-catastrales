import { GUIAS_NOTIFICACIONES } from "./guias-notificaciones";

export interface GuiaPaso {
  titulo: string;
  detalle: string;
}

export interface GuiaHerramientaLink {
  nombre: string;
  href: string;
  descripcion: string;
}

export interface Guia {
  slug: string;
  nombreCorto: string;
  title: string;
  description: string;
  publishedAt: string;
  updatedAt: string;
  tiempoLectura: string;
  resumen: string;
  sintomas: string[];
  pasos: GuiaPaso[];
  documentacion: string[];
  herramientas: GuiaHerramientaLink[];
  serviciosRelacionados: string[];
  guiasRelacionadas: string[];
  faqs: { question: string; answer: string }[];
  /** Tabla resumen, situada tras la introducción. */
  tabla?: { titulo: string; cabeceras: string[]; filas: string[][] };
  /** Apartados de desarrollo, situados tras el procedimiento. */
  secciones?: { titulo: string; parrafos?: string[]; lista?: string[] }[];
  /** Normativa oficial consultada. */
  fuentes?: { nombre: string; href: string }[];
}

export const GUIAS: readonly Guia[] = [
  ...GUIAS_NOTIFICACIONES,
  {
    slug: "catastro-mas-metros-reales-bajar-ibi",
    nombreCorto: "Catastro me atribuye más metros",
    title: "Catastro me atribuye más metros de los reales: cómo corregirlo y bajar el IBI",
    description:
      "Qué hacer cuando Catastro computa más superficie de suelo o construcción de la real, cómo acreditarlo mediante medición técnica y cómo reducir el recibo del IBI.",
    publishedAt: "2026-12-03",
    updatedAt: "2026-12-03",
    tiempoLectura: "5 min",
    resumen:
      "Cuando la ficha catastral refleja más metros cuadrados de parcela o de construcción de los que existen físicamente sobre el terreno, el valor catastral se incrementa y el propietario abona cada año una cuota de IBI superior a la procedente. La Ley del Catastro Inmobiliario permite rectificar estos errores aportando prueba técnica georreferenciada.",
    sintomas: [
      "La superficie de la parcela en la Sede Electrónica del Catastro supera la cabida real medida entre linderos.",
      "Aparecen computados al 100 % porches abiertos, cobertizos ligeros o construcciones agrarias derruidas.",
      "Una finca de secano figura en Catastro con cultivo de regadío o mayor intensidad productiva.",
      "Tras una revisión o regularización catastral de oficio se han duplicado almacenes, anexos o plantas.",
    ],
    pasos: [
      {
        titulo: "1. Contrastar la ficha descriptiva y gráfica con la realidad física.",
        detalle:
          "Se descarga la consulta descriptiva y gráfica del inmueble y se comprueba qué subparcelas, usos, tipologías constructivas y superficies está aplicando exactamente la Gerencia del Catastro.",
      },
      {
        titulo: "2. Medición topográfica con coordenadas UTM ETRS89.",
        detalle:
          "Un técnico competente mide en campo el perímetro real de la parcela o las plantas construidas con instrumental GNSS centimétrico o estación total para determinar la superficie exacta.",
      },
      {
        titulo: "3. Generación de GML INSPIRE e Informe de Validación Gráfica (IVGA).",
        detalle:
          "Si el error afecta al contorno de la parcela o a la huella de las edificaciones, se elabora la Representación Gráfica Alternativa en formato GML oficial y se obtiene el informe de validación en la Sede Electrónica.",
      },
      {
        titulo: "4. Presentación de subsanación de discrepancias (art. 18.1 TRLCI).",
        detalle:
          "Con el informe técnico, los planos acotados y el archivo GML se solicita formalmente la subsanación de discrepancias ante Catastro y, una vez resuelta, el ajuste liquidatorio del IBI ante el ayuntamiento o servicio provincial de recaudación.",
      },
    ],
    documentacion: [
      "Título de propiedad (escritura pública o nota simple actualizada).",
      "Último recibo del Impuesto sobre Bienes Inmuebles (IBI).",
      "Informe técnico y certificado de superficie firmado por técnico competente.",
      "Archivo GML de parcela o de edificio e Informe de Validación Gráfica cuando exista alteración geométrica.",
    ],
    herramientas: [
      {
        nombre: "Calculadora de valor catastral e IBI urbano",
        href: "/herramientas/calculadora",
        descripcion: "Simule cuánto varía el valor catastral al corregir los metros construidos o de suelo.",
      },
      {
        nombre: "Calculadora de valor catastral rústico",
        href: "/herramientas/calculadora-rustica",
        descripcion: "Compruebe la valoración orientativa de parcelas de olivar, tierra calma o construcciones agrarias.",
      },
    ],
    serviciosRelacionados: [
      "subsanacion-discrepancias-catastrales",
      "revision-valor-catastral-ibi",
      "reduccion-ibi",
      "certificado-de-superficie",
      "medicion-de-fincas",
    ],
    guiasRelacionadas: [
      "revisar-valor-catastral-recibo-ibi-jaen",
      "diferencia-metros-escritura-catastro-registro",
    ],
    faqs: [
      {
        question: "¿Se puede recuperar el IBI pagado de más en años anteriores?",
        answer:
          "Depende del origen del error y de la fecha de efectos que fije la resolución catastral. Cuando se acredita un error material o de hecho imputable al dato catastral, puede solicitarse la devolución de ingresos indebidos de los ejercicios no prescritos (hasta cuatro años) ante el órgano recaudador.",
      },
      {
        question: "¿Basta con presentar un escrito sin plano técnico?",
        answer:
          "Salvo errores aritméticos evidentes en documentos públicos, la Gerencia del Catastro exige prueba gráfica y técnica suficiente (levantamiento georreferenciado, fotografías fechadas, planos por planta y archivo GML) para desvirtuar la cartografía vigente.",
      },
    ],
  },
  {
    slug: "diferencia-metros-escritura-catastro-registro",
    nombreCorto: "Diferencia entre escritura y Catastro",
    title: "Diferencia de metros entre escritura, Catastro y realidad: cómo coordinar su finca",
    description:
      "Por qué no coinciden los metros de la escritura, la nota simple y el Catastro en compraventas o herencias, y cuándo tramitar rectificación de cabida o subsanación.",
    publishedAt: "2026-12-03",
    updatedAt: "2026-12-03",
    tiempoLectura: "6 min",
    resumen:
      "En compraventas, herencias, hipotecas y segregaciones es habitual descubrir tres superficies distintas: la que figura en la escritura antigua, la inscrita en el Registro de la Propiedad y la que muestra el Catastro. Desde la reforma de la Ley Hipotecaria por la Ley 13/2015, la vía para unificarlas depende de cuál de las tres fuentes refleja fielmente la realidad del terreno.",
    sintomas: [
      "La notaría o el banco advierten de una diferencia superior al 10 % entre la cabida registral y la certificación catastral.",
      "La escritura expresa la superficie en medidas agrarias tradicionales (fanegas, cuerdas, celemines) o con linderos personales ya desaparecidos.",
      "El Registrador suspende la inscripción por dudas fundadas sobre la identidad de la finca o posible invasión de colindantes o dominio público.",
      "Los herederos necesitan conocer la cabida real antes de adjudicar o dividir lotes.",
    ],
    pasos: [
      {
        titulo: "1. Identificar qué documento es erróneo mediante medición real.",
        detalle:
          "Nunca debe darse por buena la superficie de Catastro sin medir antes la finca. Si Catastro está bien y la escritura es antigua, basta con rectificar cabida apoyándose en la certificación catastral; si Catastro también está desplazado o mal medido, hay que elaborar una Representación Gráfica Alternativa (RGA).",
      },
      {
        titulo: "2. Analizar el porcentaje de diferencia respecto al Registro.",
        detalle:
          "Hasta el 5 % suele rectificarse de forma directa; entre el 5 % y el 10 % puede acreditarse con certificación catastral descriptiva y gráfica; por encima del 10 % exige expediente hipotecario específico (artículos 199 o 201.1 de la Ley Hipotecaria) con georreferenciación técnica.",
      },
      {
        titulo: "3. Preparar plano georreferenciado, GML e IVGA.",
        detalle:
          "Cuando la cartografía catastral no coincide con los linderos reales, el técnico genera el GML de la parcela y de las parcelas colindantes afectadas para obtener el Informe de Validación Gráfica Alternativa positivo.",
      },
      {
        titulo: "4. Tramitación ante notaría, Registro o Catastro.",
        detalle:
          "Con la documentación técnica firmada se otorga la escritura de rectificación o se tramita el expediente del artículo 199 LH con notificación a colindantes hasta alcanzar la coordinación gráfica Catastro-Registro.",
      },
    ],
    documentacion: [
      "Nota simple informativa o certificación registral literal de la finca.",
      "Copia de la escritura de propiedad o título hereditario.",
      "Certificación catastral descriptiva y gráfica vigente.",
      "Levantamiento topográfico georreferenciado, archivo GML e informe técnico de identidad de finca.",
    ],
    herramientas: [
      {
        nombre: "Conversor de cuerdas, fanegas y celemines a m²",
        href: "/herramientas/conversor-medidas-agrarias",
        descripcion: "Traduzca medidas antiguas de su escritura a metros cuadrados y compárelas con Catastro.",
      },
      {
        nombre: "Visor cartográfico catastral",
        href: "/herramientas/visor-catastral",
        descripcion: "Localice su parcela sobre ortofoto oficial y consulte su referencia catastral.",
      },
      {
        nombre: "Generador GML de parcela",
        href: "/herramientas/conversor-gml",
        descripcion: "Convierta y compruebe archivos geométricos en formato GML INSPIRE de Catastro.",
      },
    ],
    serviciosRelacionados: [
      "medicion-de-fincas",
      "representacion-grafica-alternativa",
      "plano-georreferenciado",
      "nota-simple-registro-propiedad",
    ],
    guiasRelacionadas: [
      "vecino-mueve-linde-catastro-olivar-finca",
      "errores-validacion-gml-catastro-ivga",
    ],
    faqs: [
      {
        question: "¿Qué prevalece cuando no coinciden la escritura y el Catastro?",
        answer:
          "El Catastro es un registro administrativo y fiscal, mientras que el Registro de la Propiedad acredita la titularidad jurídica y la fe pública registral. En cuanto a la superficie física real, ninguna cifra documental prevalece por sí sola si no coincide con el terreno medido dentro de sus linderos legítimos.",
      },
      {
        question: "¿Cuándo es obligatorio georreferenciar una finca con archivo GML?",
        answer:
          "Conforme al artículo 9 de la Ley Hipotecaria, es obligatorio siempre que se inmatricule una finca o se realicen operaciones de parcelación, segregación, división, agrupación, agregación o deslinde que determinen una reordenación de los terrenos, y potestativo cuando se solicita coordinar o rectificar la cabida.",
      },
    ],
  },
  {
    slug: "vecino-mueve-linde-catastro-olivar-finca",
    nombreCorto: "Problema de lindes en Catastro",
    title: "Mi vecino aparece dentro de mi finca u olivar en Catastro: pasos técnicos y legales",
    description:
      "Cómo actuar cuando la línea del Catastro invade su parcela, olivar o patio, diferencia entre desplazamiento cartográfico e invasión física y cómo corregirlo.",
    publishedAt: "2026-12-03",
    updatedAt: "2026-12-03",
    tiempoLectura: "6 min",
    resumen:
      "En fincas rústicas de olivar, monte y regadío —así como en patios y medianeras urbanas— es muy frecuente comprobar que la línea amarilla del visor de Catastro corta hileras de olivos propias, ribazos históricos o muros consolidados. Antes de iniciar un conflicto vecinal es imprescindible distinguir si se trata de un simple desplazamiento de la cartografía catastral o de una alteración real sobre el terreno.",
    sintomas: [
      "Al superponer la cartografía del Catastro con la ortofoto PNOA, varias camadas de olivos o parte de su patio quedan dentro de la referencia catastral colindante.",
      "Ha recibido una notificación de Catastro o del Registro por un expediente iniciado por un propietario vecino.",
      "Han desaparecido mojones, ribazos o hitos tradicionales entre dos parcelas rústicas.",
      "Quiere vallar la parcela o instalar riego y necesita replantear el lindero exacto sin invadir propiedad ajena.",
    ],
    pasos: [
      {
        titulo: "1. Estudio de antecedentes: escrituras, catastro histórico y vuelos fotogramétricos.",
        detalle:
          "Se recopilan los títulos de ambas fincas, los planos parcelarios antiguos (Catastro de Rústica de los años 50, vuelos históricos de 1956, 1977, 1984 y serie PNOA) para verificar por dónde ha discurrido históricamente el lindero.",
      },
      {
        titulo: "2. Levantamiento topográfico de signos externos y linderos reales.",
        detalle:
          "Se miden en campo con GNSS de precisión los signos materiales existentes: ribazos, hormas de piedra, acequias, marcos de plantación de olivar, cercados antiguos y mojones conservados.",
      },
      {
        titulo: "3. Verificar si existe desplazamiento cartográfico o discrepancia de geometría.",
        detalle:
          "A menudo toda la manzana o polígono catastral sufre un desplazamiento uniforme respecto a la ortofoto oficial. El informe técnico determina si basta corregir el giro/traslación cartográfica o rectificar el lindero entre ambas referencias.",
      },
      {
        titulo: "4. Subsanación amistosa, oposición fundamentada o informe pericial.",
        detalle:
          "Si hay acuerdo con el vecino, se firma acta de conformidad con los GML resultantes ante Catastro o notaría. Si no hay acuerdo o usted ha recibido notificación de un expediente ajeno, se redacta informe técnico de alegaciones o dictamen pericial de deslinde.",
      },
    ],
    documentacion: [
      "Escrituras de propiedad y notas simples donde consten los linderos históricos.",
      "Notificación recibida de Catastro, notaría o Registro (si existe plazo abierto de alegaciones).",
      "Fotografías o croquis antiguos de la finca, si se conservan.",
      "Levantamiento topográfico georreferenciado y estudio multitemporal de ortofotos.",
    ],
    herramientas: [
      {
        nombre: "Visor cartográfico catastral",
        href: "/herramientas/visor-catastral",
        descripcion: "Inspeccione su parcela y las referencias colindantes sobre cartografía oficial.",
      },
      {
        nombre: "Generador GML de parcela",
        href: "/herramientas/conversor-gml",
        descripcion: "Prepare la geometría GML de las parcelas modificadas para su validación.",
      },
    ],
    serviciosRelacionados: [
      "deslinde-y-amojonamiento",
      "subsanacion-discrepancias-catastrales",
      "informe-pericial-topografico",
      "replanteo-topografico",
    ],
    guiasRelacionadas: [
      "diferencia-metros-escritura-catastro-registro",
      "catastro-mas-metros-reales-bajar-ibi",
    ],
    faqs: [
      {
        question: "¿El plano del Catastro le da la propiedad de esa franja a mi vecino?",
        answer:
          "No. La jurisprudencia del Tribunal Supremo establece de forma reiterada que la cartografía catastral no constituye título de propiedad ni prueba por sí sola el dominio sobre una franja en disputa; prevalecen los títulos civiles, la posesión acreditada y la realidad física probada pericialmente.",
      },
      {
        question: "He recibido una carta de Catastro o del Registro dando 20 días para alegar, ¿qué hago?",
        answer:
          "No deje pasar el plazo, porque la falta de oposición facilita que prospere la geometría propuesta por el colindante. Un técnico debe revisar de inmediato el GML presentado por la otra parte, medir el lindero real y redactar alegaciones técnicas fundamentadas.",
      },
    ],
  },
  {
    slug: "errores-validacion-gml-catastro-ivga",
    nombreCorto: "Errores al validar GML en Catastro",
    title: "Errores frecuentes al validar un archivo GML en Catastro (IVGA) y cómo resolverlos",
    description:
      "Guía técnica para solucionar rechazos habituales al generar el Informe de Validación Gráfica Alternativa (IVGA) en la Sede Electrónica del Catastro.",
    publishedAt: "2026-12-03",
    updatedAt: "2026-12-03",
    tiempoLectura: "5 min",
    resumen:
      "Al tramitar una segregación, agrupación, inmatriculación o subsanación de discrepancias es imprescindible obtener un Informe de Validación Gráfica Alternativa (IVGA) en la Sede Electrónica del Catastro. Pequeños defectos topológicos en el dibujo CAD o en la estructura XML del fichero GML INSPIRE v4 provocan errores de validación o informes negativos evitables.",
    sintomas: [
      "La Sede Electrónica rechaza la carga del archivo GML indicando error de esquema XML, namespace o sistema de referencia EPSG.",
      "El asistente de validación devuelve solapes o huecos milimétricos entre las parcelas aportadas y la cartografía catastral circundante.",
      "La parcela tiene un patio interior, enclavado o isla y el conversor pierde el anillo interior.",
      "Aparece aviso de invasión de dominio público hidráulico, viario o vías pecuarias por falta de encaje con el perímetro exterior.",
    ],
    pasos: [
      {
        titulo: "1. Verificar el sistema de coordenadas oficial ETRS89.",
        detalle:
          "En la Península debe emplearse el huso UTM correspondiente en ETRS89 (EPSG:25830 en Jaén y la mayor parte de Andalucía oriental y central; EPSG:25829 en el extremo occidental). Trabajar en coordenadas locales o ED50 sin transformación oficial invalida el fichero.",
      },
      {
        titulo: "2. Limpiar topología en CAD/GIS antes de exportar.",
        detalle:
          "Las polilíneas deben estar estrictamente cerradas, sin vértices duplicados, sin lazos ni autosecciones y con orientación coherente entre el contorno exterior y los huecos internos (enclavados).",
      },
      {
        titulo: "3. Respetar la geometría de recorte exterior en actuaciones parciales.",
        detalle:
          "En segregaciones, divisiones o ajustes entre colindantes, los vértices exteriores que lindan con parcelas no modificadas deben encajar exactamente sobre los nodos de la cartografía catastral descargada para no generar microsolapes ni huecos residuales.",
      },
      {
        titulo: "4. Validar y justificar técnicamente cuando el IVGA resulte negativo justificado.",
        detalle:
          "Existen supuestos reales —como desplazamientos globales de la ortofoto o invasiones aparentes de caminos mal trazados en Catastro— donde el IVGA automático sale negativo pero puede tramitarse con informe técnico motivado que acredite la causa.",
      },
    ],
    documentacion: [
      "Cartografía vectorial DXF/GML oficial descargada previamente de la Sede Electrónica del Catastro.",
      "Levantamiento topográfico en sistema ETRS89 con control de cierre y precisión.",
      "Ficheros GML INSPIRE de todas las parcelas resultantes (modificadas, nuevas o matrices).",
      "Informe técnico justificativo si existen desplazamientos en la cartografía oficial.",
    ],
    herramientas: [
      {
        nombre: "Generador GML de parcela",
        href: "/herramientas/conversor-gml",
        descripcion: "Transforme archivos DXF, SHP o KML a GML INSPIRE v4 listo para comprobar en Catastro.",
      },
      {
        nombre: "Conversor GML de edificio",
        href: "/herramientas/conversor-edificio",
        descripcion: "Genere el archivo GML INSPIRE de huella de edificación a partir de su plano CAD.",
      },
    ],
    serviciosRelacionados: [
      "gml-parcela-catastral",
      "representacion-grafica-alternativa",
      "segregacion-de-fincas",
      "agrupacion-de-fincas",
    ],
    guiasRelacionadas: [
      "diferencia-metros-escritura-catastro-registro",
      "declarar-obra-nueva-piscina-nave-catastro-icuc",
    ],
    faqs: [
      {
        question: "¿Qué diferencia hay entre GML de parcela y GML de edificio?",
        answer:
          "El GML de parcela (esquema INSPIRE CadastralParcels) define el perímetro del suelo y modifica o valida la cartografía parcelaria. El GML de edificio (esquema INSPIRE Buildings) define únicamente la huella en planta de las construcciones sobre la parcela para escrituras de obra nueva e informes ICUC, sin alterar los linderos del suelo.",
      },
      {
        question: "¿Se puede inscribir una escritura si el IVGA sale negativo?",
        answer:
          "Cuando la geometría real invade aparentemente parcelas colindantes o dominio público debido a un desplazamiento de la cartografía catastral, el informe negativo impide la validación automática, pero puede acompañarse de una Representación Gráfica Alternativa y un informe técnico de desplazamiento para su tramitación conforme a los artículos 199 LH o 18.1 TRLCI.",
      },
    ],
  },
  {
    slug: "declarar-obra-nueva-piscina-nave-catastro-icuc",
    nombreCorto: "Declarar obra nueva, piscina o nave",
    title: "Cómo dar de alta o inscribir una construcción, piscina o nave agrícola en Catastro y Registro",
    description:
      "Documentación técnica necesaria para declarar una obra nueva, ampliación, piscina o caseta de aperos: modelo 900D, coordenadas de edificación e informe ICUC.",
    publishedAt: "2026-12-03",
    updatedAt: "2026-12-03",
    tiempoLectura: "5 min",
    resumen:
      "Al terminar una vivienda, construir una piscina, ampliar una planta o regularizar una caseta de aperos o nave agrícola por antigüedad, la construcción debe incorporarse tanto al Catastro (declaración catastral 900D) como, cuando se requiere escritura pública o financiación hipotecaria, al Registro de la Propiedad mediante coordenadas georreferenciadas de la edificación (artículo 202 de la Ley Hipotecaria).",
    sintomas: [
      "La notaría le solicita las coordenadas georreferenciadas de la porción de suelo ocupada y el archivo GML de edificio para firmar la escritura de declaración de obra nueva.",
      "Va a vender una vivienda o finca rústica cuya ampliación, garaje, nave o piscina consta o no consta en Catastro, pero no figura en la nota simple del Registro.",
      "Ha recibido un requerimiento o procedimiento de incorporación catastral tras detectarse construcciones por ortofoto aérea.",
      "Necesita tramitar en Andalucía el reconocimiento de Asimilado a Fuera de Ordenación (AFO) o proyecto técnico de nave agraria.",
    ],
    pasos: [
      {
        titulo: "1. Comprobar que la edificación cabe íntegramente dentro de la parcela registral y catastral.",
        detalle:
          "El Registrador verifica que las coordenadas de la construcción queden completamente dentro del perímetro de la finca sin invadir colindantes, caminos ni servidumbres. Si la parcela catastral está desplazada, primero debe corregirse o coordinarse la parcela.",
      },
      {
        titulo: "2. Medición de la huella de edificación y superficies por planta.",
        detalle:
          "Se obtienen las coordenadas UTM ETRS89 de todos los vértices exteriores de cada volumen construido (vivienda, porche, almacén, piscina) y se levantan los planos acotados de superficie útil y construida.",
      },
      {
        titulo: "3. Elaboración del GML de edificio e Informe ICUC.",
        detalle:
          "Se genera el fichero GML INSPIRE de edificación y, a través de la Sede Electrónica del Catastro, el Informe Catastral de Ubicación de las Construcciones (ICUC) exigido habitualmente en notaría.",
      },
      {
        titulo: "4. Declaración catastral 900D y escritura de obra nueva.",
        detalle:
          "Con el certificado de superficie/antigüedad, el GML de edificio y el ICUC se formaliza el alta o alteración catastral y la inscripción registral de la edificación.",
      },
    ],
    documentacion: [
      "Escritura o nota simple de la parcela sobre la que se asienta la edificación.",
      "Proyecto final de obra y licencia municipal (en obras recientes) o acreditación técnica de antigüedad (en obras consolidadas).",
      "Archivo GML INSPIRE de edificio e Informe Catastral de Ubicación de las Construcciones (ICUC).",
      "Certificado técnico de superficies por planta y fotografías de la construcción.",
    ],
    herramientas: [
      {
        nombre: "Conversor GML de edificio",
        href: "/herramientas/conversor-edificio",
        descripcion: "Obtenga el archivo GML INSPIRE de sus construcciones desde un plano DXF.",
      },
      {
        nombre: "Visor cartográfico catastral",
        href: "/herramientas/visor-catastral",
        descripcion: "Compruebe si la huella de su construcción encaja dentro de los límites catastrales.",
      },
    ],
    serviciosRelacionados: [
      "informe-catastral-ubicacion-construcciones",
      "certificado-de-superficie",
      "declaracion-catastral",
      "proyecto-caseta-aperos-nave-agraria",
    ],
    guiasRelacionadas: [
      "errores-validacion-gml-catastro-ivga",
      "diferencia-metros-escritura-catastro-registro",
    ],
    faqs: [
      {
        question: "¿Qué ocurre si mi casa o nave pisa la línea de la parcela en Catastro por un desplazamiento del mapa?",
        answer:
          "Si la construcción está físicamente dentro de su finca pero en el mapa de Catastro sobresale porque la cartografía está desplazada, el ICUC saldrá negativo o el Registrador suspenderá la inscripción de la obra nueva hasta que se tramite previamente o de forma simultánea la rectificación georreferenciada de la parcela.",
      },
      {
        question: "¿Dar de alta una construcción en Catastro la legaliza urbanísticamente ante el Ayuntamiento?",
        answer:
          "No. La incorporación al Catastro cumple una obligación tributaria y descriptiva, pero es independiente de la licencia urbanística municipal o, en su caso, de la resolución administrativa de Asimilado a Fuera de Ordenación (AFO).",
      },
    ],
  },
  {
    slug: "revisar-valor-catastral-recibo-ibi-jaen",
    nombreCorto: "Cómo revisar el valor catastral y el IBI",
    title: "Cómo comprobar si el valor catastral de su recibo de IBI está bien calculado",
    description:
      "Qué parámetros determinan el valor catastral urbano y rústico, diferencia con el valor de referencia de Hacienda y cómo detectar cobros excesivos en el IBI.",
    publishedAt: "2026-12-03",
    updatedAt: "2026-12-03",
    tiempoLectura: "6 min",
    resumen:
      "La mayoría de propietarios mira únicamente el importe final del recibo del IBI, sin advertir que esa cuota es el resultado directo de multiplicar la base liquidable (derivada del valor catastral) por el tipo de gravamen municipal. Mientras que el tipo impositivo lo aprueba cada ayuntamiento por ordenanza fiscal, los errores que encarecen injustificadamente un recibo suelen estar escondidos en los parámetros técnicos de valoración del inmueble.",
    sintomas: [
      "Su vivienda, local, cochera o nave tiene un valor catastral desproporcionado respecto a inmuebles similares de la misma calle o polígono.",
      "Ha recibido una notificación individual de nuevo valor catastral y dispone de un mes para interponer recurso o reclamación.",
      "En una compraventa o herencia le aplican un Valor de Referencia superior al estado real del inmueble porque está sin reformar o deteriorado.",
      "Su solar urbano sin edificar o en zona sin desarrollo consolidado soporta una repercusión de suelo excesiva.",
    ],
    pasos: [
      {
        titulo: "1. Separar valor de suelo, valor de construcción y coeficientes.",
        detalle:
          "En inmuebles urbanos (RD 1020/1993) se audita la zona de valor de la Ponencia municipal, el método de repercusión o unitario del suelo, el módulo básico (MBC), la tipología y categoría constructiva, la antigüedad, el estado de conservación y los coeficientes correctores.",
      },
      {
        titulo: "2. Verificar el tipo de gravamen del municipio.",
        detalle:
          "En la provincia de Jaén los tipos generales urbanos y rústicos varían notablemente de un ayuntamiento a otro, por lo que dos inmuebles idénticos pagan cuotas muy distintas según el término municipal y el año de su última ponencia.",
      },
      {
        titulo: "3. Distinguir entre Valor Catastral (IBI) y Valor de Referencia (ITP/ISD).",
        detalle:
          "El Valor Catastral sirve de base al IBI y a la plusvalía municipal; el Valor de Referencia de Catastro sirve de base mínima a los impuestos de Transmisiones Patrimoniales y Sucesiones. Ambos admiten revisión técnica, pero por procedimientos y plazos diferentes.",
      },
      {
        titulo: "4. Solicitar rectificación catastral o tasación pericial.",
        detalle:
          "Si existen discrepancias físicas o de parámetros aplicables, se promueve expediente catastral documentado; si se impugna una comprobación de valores autonómica en una compra o herencia, se fundamenta rectificación de autoliquidación o tasación pericial contradictoria.",
      },
    ],
    documentacion: [
      "Último recibo del IBI donde figuren valor de suelo, valor de construcción y base liquidable.",
      "Notificación del acuerdo de valoración catastral o liquidación tributaria (si existe plazo de recurso).",
      "Consulta descriptiva y gráfica de Catastro y escritura del inmueble.",
      "Reportaje fotográfico y medición real si el estado de conservación, uso o superficie no coinciden.",
    ],
    herramientas: [
      {
        nombre: "Calculadora de valor catastral e IBI urbano",
        href: "/herramientas/calculadora",
        descripcion: "Reconstruya de forma orientativa el suelo, la construcción y la cuota de su inmueble.",
      },
      {
        nombre: "Tipos de IBI en los 97 municipios de Jaén",
        href: "/ibi",
        descripcion: "Consulte el tipo urbano y rústico vigente en Andújar, Jaén, Linares, Úbeda, Martos y resto de municipios.",
      },
    ],
    serviciosRelacionados: [
      "revision-valor-catastral-ibi",
      "reduccion-ibi",
      "tasacion-pericial-contradictoria",
      "subsanacion-discrepancias-catastrales",
      "valoracion-agraria",
    ],
    guiasRelacionadas: [
      "catastro-mas-metros-reales-bajar-ibi",
      "diferencia-metros-escritura-catastro-registro",
    ],
    faqs: [
      {
        question: "¿Puede el valor catastral superar al valor de mercado?",
        answer:
          "No debe superarlo: el artículo 23.2 del Texto Refundido de la Ley del Catastro Inmobiliario establece expresamente que el valor catastral no podrá superar el valor de mercado, aplicándose con carácter general el coeficiente de referencia al mercado (RM = 0,50).",
      },
      {
        question: "¿Qué diferencia hay entre recurrir el valor catastral y corregir datos erróneos?",
        answer:
          "Cuando se notifica por primera vez un valor catastral existe un plazo perentorio de un mes para interponer recurso de reposición o reclamación económico-administrativa. Fuera de ese plazo, si el inmueble tiene errores de superficie, uso, categoría o estado respecto a la realidad, puede instarse en cualquier momento la subsanación de discrepancias para corregir el valor hacia adelante.",
      },
    ],
  },
  {
    slug: "cambio-titularidad-catastro-herencia",
    nombreCorto: "Cambio de titular por herencia",
    title: "Cambio de titularidad en Catastro por herencia: documentos, plazo y pasos",
    description:
      "Cómo poner a nombre de los herederos un inmueble que sigue en Catastro a nombre del fallecido: quién lo declara, qué documentos hacen falta, el modelo 900D y el plazo de dos meses.",
    publishedAt: "2026-12-22",
    updatedAt: "2026-12-22",
    tiempoLectura: "4 min",
    resumen:
      "Es habitual que el recibo del IBI siga llegando a nombre de un familiar fallecido años después de repartir la herencia. El cambio en Catastro necesita un documento que acredite quién ha adquirido cada bien y en qué porcentaje. Si la escritura de herencia incluía la referencia catastral, el notario debió comunicarlo. Si no, lo declaran los herederos.",
    sintomas: [
      "El recibo del IBI sigue llegando a nombre del padre, la madre o un abuelo fallecido.",
      "La herencia se repartió en un documento privado y nunca llegó a Catastro.",
      "La escritura de herencia no recogía la referencia catastral de alguna finca.",
      "Los porcentajes de los herederos en Catastro no coinciden con los de la partición.",
      "Hay que vender o segregar la finca y el titular catastral no es el actual propietario.",
    ],
    pasos: [
      {
        titulo: "1. Localizar todos los inmuebles y su referencia catastral.",
        detalle:
          "Se parte de los recibos del IBI y del título de la herencia. En fincas rústicas conviene comprobar en el mapa que la parcela de Catastro es la descrita en la escritura, porque los nombres y las superficies antiguas suelen cambiar.",
      },
      {
        titulo: "2. Revisar el documento que acredita la adquisición.",
        detalle:
          "Debe indicar qué bien recibe cada heredero, con qué derecho (propiedad, nuda propiedad o usufructo) y en qué porcentaje. Lo habitual es la escritura de aceptación y partición de herencia o la nota simple, si ya está inscrita.",
      },
      {
        titulo: "3. Presentar el modelo 900D.",
        detalle:
          "Se puede presentar en la Sede Electrónica del Catastro, en la Gerencia o en el ayuntamiento. Un único modelo sirve para varios inmuebles adquiridos en el mismo acto y basta con que lo presente uno de los herederos obligados.",
      },
      {
        titulo: "4. Atender requerimientos y comprobar el resultado.",
        detalle:
          "Catastro puede pedir documentación adicional. Cuando notifique la resolución, hay que revisar que figuran todos los titulares con su NIF, su derecho y su porcentaje.",
      },
    ],
    documentacion: [
      "Escritura de aceptación y partición de herencia, nota simple u otro documento que acredite la adquisición.",
      "Referencia catastral de cada inmueble o último recibo del IBI.",
      "Nombre, NIF y domicilio fiscal de los herederos y porcentaje de cada uno.",
      "Documento de representación, si el trámite lo presenta otra persona.",
    ],
    herramientas: [
      {
        nombre: "Visor cartográfico catastral",
        href: "/herramientas/visor-catastral",
        descripcion: "Localice la finca heredada en el mapa y obtenga su referencia catastral.",
      },
      {
        nombre: "Conversor de cuerdas, fanegas y celemines a m²",
        href: "/herramientas/conversor-medidas-agrarias",
        descripcion: "Compare la superficie de la escritura antigua con la que figura en Catastro.",
      },
    ],
    serviciosRelacionados: [
      "cambio-titularidad-catastral",
      "nota-simple-registro-propiedad",
      "segregacion-de-fincas",
      "medicion-de-fincas",
    ],
    guiasRelacionadas: [
      "cambio-titularidad-catastro-compraventa",
      "diferencia-metros-escritura-catastro-registro",
    ],
    faqs: [
      {
        question: "¿Qué plazo hay para cambiar el titular en Catastro tras una herencia?",
        answer:
          "Dos meses desde el día siguiente a la fecha de la escritura o del documento en que se formaliza la adquisición. Si el plazo ya pasó, la declaración debe presentarse igualmente, aunque puede haber sanción.",
      },
      {
        question: "¿Se puede cambiar el titular sin haber hecho la escritura de herencia?",
        answer:
          "Depende de los documentos disponibles. La norma admite otros medios de prueba además de la escritura, pero deben acreditar quién adquiere y en qué porcentaje. Si la herencia no está aceptada ni repartida, lo primero suele ser resolverla con un notario.",
      },
      {
        question: "¿El cambio en Catastro me convierte en propietario?",
        answer:
          "No. Catastro no acredita la propiedad. Para vender, hipotecar o proteger su derecho necesita el título de herencia y conviene inscribirlo en el Registro de la Propiedad.",
      },
    ],
  },
  {
    slug: "cambio-titularidad-catastro-compraventa",
    nombreCorto: "Cambio de titular por compraventa",
    title: "Cambio de titularidad en Catastro por compraventa: quién lo comunica y qué hacer si no consta",
    description:
      "Quién comunica a Catastro la compra de una vivienda o finca, qué hacer si el IBI sigue a nombre del vendedor y cómo declararlo con un contrato privado mediante el modelo 900D.",
    publishedAt: "2026-12-22",
    updatedAt: "2026-12-22",
    tiempoLectura: "4 min",
    resumen:
      "En una compraventa con escritura y referencia catastral, el notario comunica el cambio a Catastro y el comprador no tiene que presentar nada. El problema aparece con contratos privados, compras antiguas o escrituras sin referencia: el vendedor sigue figurando como titular y recibiendo el IBI hasta que alguien lo declara.",
    sintomas: [
      "Compró hace tiempo y el IBI sigue llegando a nombre del vendedor.",
      "Vendió un inmueble y continúa recibiendo el recibo.",
      "La compra se hizo en contrato privado y no se elevó a escritura pública.",
      "La escritura no recogía la referencia catastral o recogía la de otra finca.",
    ],
    pasos: [
      {
        titulo: "1. Comprobar qué consta en Catastro.",
        detalle:
          "El titular puede consultar sus datos en la Sede Electrónica. Si la escritura es reciente, conviene confirmar primero si el notario ya envió la comunicación.",
      },
      {
        titulo: "2. Comprobar que la referencia catastral corresponde a la finca comprada.",
        detalle:
          "Es un error frecuente en fincas rústicas y en edificios con varios inmuebles. Si la referencia es de otra finca, hay que aclararlo antes de pedir el cambio.",
      },
      {
        titulo: "3. Declarar la adquisición con el modelo 900D.",
        detalle:
          "Se presenta con la escritura, la nota simple o el contrato privado. Si compraron varias personas, debe constar el porcentaje de cada una.",
      },
      {
        titulo: "4. Revisar el siguiente recibo del IBI.",
        detalle:
          "El IBI se devenga el 1 de enero. El nuevo titular figura a partir del primer devengo posterior a la compra, por lo que el recibo del año en curso sigue a nombre de quien era titular ese día.",
      },
    ],
    documentacion: [
      "Escritura de compraventa, nota simple o contrato privado.",
      "Referencia catastral del inmueble o último recibo del IBI.",
      "Nombre, NIF y domicilio fiscal de los compradores y porcentaje de cada uno.",
      "Justificantes de pago u otros antecedentes, si solo existe contrato privado.",
    ],
    herramientas: [
      {
        nombre: "Visor cartográfico catastral",
        href: "/herramientas/visor-catastral",
        descripcion: "Compruebe en el mapa que la referencia catastral es la de la finca comprada.",
      },
      {
        nombre: "Tipos de IBI en los 97 municipios de Jaén",
        href: "/ibi",
        descripcion: "Consulte el tipo de IBI del municipio donde está el inmueble.",
      },
    ],
    serviciosRelacionados: [
      "cambio-titularidad-catastral",
      "nota-simple-registro-propiedad",
      "subsanacion-discrepancias-catastrales",
      "medicion-de-fincas",
    ],
    guiasRelacionadas: [
      "cambio-titularidad-catastro-herencia",
      "diferencia-metros-escritura-catastro-registro",
    ],
    faqs: [
      {
        question: "He vendido y me sigue llegando el IBI, ¿qué hago?",
        answer:
          "Compruebe primero la fecha: el recibo del año de la venta corresponde a quien era titular el 1 de enero. Si llega el de un año posterior, reúna la escritura de venta y solicite que se corrija la titularidad.",
      },
      {
        question: "¿Sirve un contrato privado de compraventa?",
        answer:
          "La norma lo admite como documento acreditativo ante Catastro, que puede pedir pruebas adicionales. No permite inscribir la compra en el Registro de la Propiedad: para eso hace falta, con carácter general, documento público.",
      },
      {
        question: "¿El inmueble responde del IBI que dejó sin pagar el vendedor?",
        answer:
          "Sí, puede responder. El artículo 64 de la Ley Reguladora de las Haciendas Locales deja el inmueble afecto al pago del impuesto, con responsabilidad subsidiaria. Por eso conviene comprobar las deudas de IBI antes de comprar.",
      },
    ],
  },
];

export function getGuia(slug: string): Guia | null {
  return GUIAS.find((item) => item.slug === slug) ?? null;
}
