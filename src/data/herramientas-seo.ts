export type ToolSeoKey =
  | "gml-parcela"
  | "gml-edificio"
  | "calculadora"
  | "calculadora-rustica"
  | "detector"
  | "visor"
  | "medidas-agrarias";

export interface ToolSeoFaq {
  question: string;
  answer: string;
}

export interface ToolSeoLink {
  label: string;
  href: string;
}

export interface ToolSeoContent {
  key: ToolSeoKey;
  breadcrumbName: string;
  heading: string;
  resumenTecnico: string;
  pasosTitulo: string;
  pasos: string[];
  casosTitulo: string;
  casos: string[];
  enlacesServicios: ToolSeoLink[];
  enlacesGuias: ToolSeoLink[];
  enlacesLocales?: ToolSeoLink[];
  faqs: ToolSeoFaq[];
}

export const HERRAMIENTAS_SEO: Record<ToolSeoKey, ToolSeoContent> = {
  detector: {
    key: "detector",
    breadcrumbName: "Detector de errores catastrales",
    heading: "Cómo comprobar una diferencia en el Catastro.",
    resumenTecnico: "La comparación es orientativa. Identifique primero la finca y compruebe que los documentos describen el mismo inmueble y la misma fecha.",
    pasosTitulo: "Documentos y comprobaciones.",
    pasos: [
      "Busque la referencia en el recibo del IBI y compruebe la parcela en el visor.",
      "Consulte la descripción catastral o copie los datos de su ficha.",
      "Compare las superficies con planos acotados que utilicen el mismo criterio de medición.",
      "Guarde el resultado y reúna las pruebas de cada diferencia antes de solicitar una corrección.",
    ],
    casosTitulo: "Diferencias que conviene estudiar.",
    casos: [
      "Una terraza aparece cerrada en el plano y permanece abierta.",
      "La superficie de la escritura incluye una parcela colindante con otra referencia.",
      "Un garaje tiene referencia propia y ya se ha sumado en el total de la vivienda.",
      "Una reforma posterior puede explicar que la antigüedad no coincida con la fecha original.",
    ],
    enlacesServicios: [
      { label: "Subsanación de discrepancias.", href: "/servicios/subsanacion-discrepancias-catastrales" },
      { label: "Medición de fincas.", href: "/servicios/medicion-de-fincas" },
    ],
    enlacesGuias: [
      { label: "Superficies en escritura, Registro y Catastro.", href: "/guias/diferencia-metros-escritura-catastro-registro" },
      { label: "Metros construidos e IBI.", href: "/guias/catastro-mas-metros-reales-bajar-ibi" },
    ],
    faqs: [
      { question: "¿Qué ocurre si Catastro no devuelve una superficie?", answer: "El campo queda vacío. Puede copiar el dato de la ficha o dejar esa comparación pendiente." },
      { question: "¿Puedo usar los metros útiles de un anuncio?", answer: "Para comparar la superficie construida necesita una medición equivalente que contemple muros y los elementos comunes que procedan." },
      { question: "¿Se comprueban automáticamente las piscinas y los garajes?", answer: "La respuesta sobre anexos la aporta usted tras revisar la ficha. La herramienta no analiza ortofotos ni detecta obras automáticamente." },
      { question: "¿Se comunica el resultado a Catastro?", answer: "La comparación no presenta ninguna solicitud ni modifica el Catastro. Puede imprimirla y consultarla con un técnico." },
    ],
  },
  "gml-parcela": {
    key: "gml-parcela",
    breadcrumbName: "Generador GML de Parcela",
    heading: "Cómo generar y validar un archivo GML de parcela catastral (INSPIRE v4)",
    resumenTecnico:
      "La Sede Electrónica del Catastro y los Registros de la Propiedad exigen que las Representaciones Gráficas Alternativas (RGA) se presenten en formato GML conforme a la directiva europea INSPIRE de parcelas catastrales (CadastralParcel v4) y georreferenciadas en coordenadas UTM ETRS89 (husos EPSG:25829, EPSG:25830 o EPSG:25831 en la Península). Este conversor transforma contornos procedentes de DXF, Shapefile (SHP), KML o listados de coordenadas para facilitar su comprobación geométrica previa antes de obtener el Informe de Validación Gráfica Alternativa (IVGA).",
    pasosTitulo: "Pasos para preparar el fichero sin errores de validación",
    pasos: [
      "Compruebe que el dibujo de partida esté en el huso UTM ETRS89 oficial de su provincia (EPSG:25830 en Jaén y la mayor parte de Andalucía) y expresado en metros.",
      "Asegúrese de que cada recinto de parcela sea una polilínea cerrada, sin tramos duplicados, lazos ni vértices superpuestos; si existen enclavados o patios interiores, inclúyalos como anillos internos.",
      "En segregaciones, agrupaciones o rectificaciones parciales, encaje los vértices periféricos que no cambian exactamente sobre los nodos de la cartografía vectorial descargada de Catastro para evitar microsolapes.",
      "Descargue el archivo GML generado y súbalo al validador gráfico de la Sede Electrónica del Catastro para comprobar la coherencia topológica con las parcelas colindantes.",
    ],
    casosTitulo: "Trámites en los que se exige el GML de parcela",
    casos: [
      "Subsanación de discrepancias catastrales (art. 18.1 TRLCI) cuando la superficie o los linderos del Catastro no coinciden con la realidad física.",
      "Escrituras de segregación, división, agrupación o agregación de fincas rústicas y solares urbanos (art. 9.b de la Ley Hipotecaria).",
      "Inmatriculación de fincas o expedientes de rectificación de cabida superior al 10 % (arts. 199 y 201 de la Ley Hipotecaria).",
      "Deslindes entre propietarios colindantes y regularización de solapes o desplazamientos de la cartografía catastral.",
    ],
    enlacesServicios: [
      { label: "Archivo GML de parcela catastral", href: "/servicios/gml-parcela-catastral" },
      { label: "Representación Gráfica Alternativa (RGA)", href: "/servicios/representacion-grafica-alternativa" },
      { label: "Subsanación de discrepancias catastrales", href: "/servicios/subsanacion-discrepancias-catastrales" },
      { label: "Segregación de fincas", href: "/servicios/segregacion-de-fincas" },
    ],
    enlacesGuias: [
      { label: "Errores frecuentes al validar un GML en Catastro (IVGA)", href: "/guias/errores-validacion-gml-catastro-ivga" },
      { label: "Diferencia de metros entre escritura, Catastro y realidad", href: "/guias/diferencia-metros-escritura-catastro-registro" },
    ],
    faqs: [
      {
        question: "¿Qué sistema de coordenadas exige Catastro para un archivo GML en España?",
        answer:
          "En la Península y Baleares es obligatorio emplear el sistema de referencia oficial ETRS89 proyectado en coordenadas UTM según el huso correspondiente: EPSG:25829 (huso 29), EPSG:25830 (huso 30, aplicable en Jaén y centro peninsular) o EPSG:25831 (huso 31). En Canarias se utiliza REGCAN95 (EPSG:4083 / 32628).",
      },
      {
        question: "¿Por qué la Sede Electrónica del Catastro rechaza mi GML por solapes o huecos?",
        answer:
          "El validador catastral exige que el conjunto de parcelas nuevas o modificadas encaje de forma exacta en el hueco dejado por las parcelas originales afectadas. Si los vértices exteriores se han movido unos centímetros respecto a la cartografía catastral circundante, aparecen solapes o huecos residuales que impiden obtener un IVGA positivo.",
      },
      {
        question: "¿Sirve convertir un KML de Google Earth para inscribir en notaría o Registro?",
        answer:
          "Un KML dibujado sobre imagen aérea solo ofrece una aproximación orientativa con errores métricos. Para trámites ante notaría, Registro de la Propiedad o Catastro se requiere un levantamiento georreferenciado con precisión técnica suficiente y responsabilidad profesional firmada por técnico competente.",
      },
      {
        question: "¿Cómo se representan las parcelas con huecos interiores o enclavados en GML?",
        answer:
          "El estándar INSPIRE CadastralParcel define la parcela mediante un anillo exterior (exterior) y tantos anillos interiores (interior) como enclavados o islas existan dentro de ella, además de generar el GML independiente de la parcela enclavada si también resulta modificada.",
      },
    ],
  },
  "gml-edificio": {
    key: "gml-edificio",
    breadcrumbName: "Conversor GML de Edificio",
    heading: "Archivo GML INSPIRE de edificio para obra nueva e informe ICUC",
    resumenTecnico:
      "Desde la entrada en vigor de la Ley 13/2015, el artículo 202 de la Ley Hipotecaria exige que toda declaración de obra nueva —terminada o en construcción—, ampliación o legalización aporte las coordenadas georreferenciadas de la porción de suelo ocupada por la edificación. Este conversor genera el fichero GML INSPIRE de construcciones (esquema Buildings) a partir de planos DXF para tramitar escrituras de obra nueva y obtener el Informe Catastral de Ubicación de las Construcciones (ICUC).",
    pasosTitulo: "Requisitos técnicos de la huella de edificación",
    pasos: [
      "Dibuje en una polilínea cerrada únicamente la proyección exterior en planta sobre rasante (porción de suelo ocupada por cada volumen edificado o piscina).",
      "Verifique en el sistema oficial ETRS89 que todos los vértices de la construcción quedan estrictamente dentro del perímetro de la parcela catastral y registral, sin pisar linderos ni caminos.",
      "Seleccione el sistema de referencia EPSG correspondiente, cargue el archivo DXF y compruebe la superficie ocupada resultante antes de descargar el fichero GML.",
      "Valide el GML de edificio en la Sede Electrónica del Catastro para generar el Informe Catastral de Ubicación de las Construcciones (ICUC) con código seguro de verificación (CSV).",
    ],
    casosTitulo: "Cuándo necesita un GML de edificio",
    casos: [
      "Escritura pública de declaración de obra nueva de vivienda unifamiliar, nave industrial o almacén.",
      "Inscripción registral de ampliaciones, garajes, porches cerrados o piscinas por antigüedad.",
      "Regularización de casetas de aperos, naves agrícolas e inmuebles en régimen de Asimilado a Fuera de Ordenación (AFO) en Andalucía.",
      "Declaraciones catastrales de nueva construcción o alteración física (modelo 900D).",
    ],
    enlacesServicios: [
      { label: "Informe Catastral de Ubicación de las Construcciones (ICUC)", href: "/servicios/informe-catastral-ubicacion-construcciones" },
      { label: "Certificado de superficie construida y útil", href: "/servicios/certificado-de-superficie" },
      { label: "Proyectos de casetas de aperos y naves agrarias", href: "/servicios/proyecto-caseta-aperos-nave-agraria" },
      { label: "Declaración catastral (modelo 900D)", href: "/servicios/declaracion-catastral" },
    ],
    enlacesGuias: [
      { label: "Cómo declarar o inscribir una construcción, piscina o nave (ICUC)", href: "/guias/declarar-obra-nueva-piscina-nave-catastro-icuc" },
      { label: "Errores frecuentes al validar un GML en Catastro", href: "/guias/errores-validacion-gml-catastro-ivga" },
    ],
    faqs: [
      {
        question: "¿En qué se diferencia el GML de edificio del GML de parcela?",
        answer:
          "El GML de parcela representa los linderos del terreno bajo el esquema INSPIRE CadastralParcels y sirve para modificar o coordinar la finca. El GML de edificio utiliza el esquema INSPIRE Buildings y representa exclusivamente el contorno exterior de la planta ocupada por las construcciones dentro de una parcela existente.",
      },
      {
        question: "¿Qué pasa si la construcción se sale de la parcela en el mapa de Catastro?",
        answer:
          "Si la edificación está físicamente dentro de su finca pero el mapa de Catastro está desplazado, la huella en coordenadas reales pisará la parcela vecina en la cartografía oficial y el ICUC resultará negativo. En ese caso es necesario corregir primero o simultáneamente la geometría de la parcela mediante un GML de parcela.",
      },
      {
        question: "¿Una piscina o un almacén anexo deben incluirse en el GML de edificio?",
        answer:
          "Sí, cuando forman parte de la declaración de obra nueva o ampliación que se pretende inscribir en el Registro de la Propiedad, cada cuerpo constructivo independiente sobre el terreno se georreferencia mediante su correspondiente huella poligonal.",
      },
      {
        question: "¿Qué es el informe ICUC que pide la notaría?",
        answer:
          "El Informe Catastral de Ubicación de las Construcciones (ICUC) es el documento oficial emitido por la Sede Electrónica del Catastro a partir del archivo GML de edificio que certifica si las coordenadas de la construcción se ubican íntegramente dentro de la parcela catastral.",
      },
    ],
  },
  calculadora: {
    key: "calculadora",
    breadcrumbName: "Calculadora de Valor Catastral e IBI Urbano",
    heading: "Cómo se calcula el valor catastral urbano y el recibo del IBI",
    resumenTecnico:
      "El valor catastral de un inmueble urbano se obtiene sumando el valor del suelo (calculado por repercusión o por unitario según la zona de valor de la Ponencia municipal) y el valor de la construcción (determinado por tipología, uso, categoría constructiva, antigüedad y estado de conservación conforme a las normas técnicas del Real Decreto 1020/1993), aplicando después el coeficiente de referencia al mercado (RM) y los coeficientes de actualización vigentes. Sobre la base liquidable resultante, cada ayuntamiento aplica su tipo de gravamen para obtener la cuota anual del IBI.",
    pasosTitulo: "Cómo comprobar su inmueble paso a paso",
    pasos: [
      "Introduzca la referencia catastral de 14 o 20 caracteres o seleccione su municipio para precargar los datos descriptivos disponibles y el tipo municipal orientativo.",
      "Revise la superficie de suelo y la superficie construida total (incluyendo la parte proporcional de elementos comunes si se trata de un piso o local en división horizontal).",
      "Ajuste la tipología del RD 1020/1993, la categoría constructiva, el año de construcción y el estado de conservación para contrastar si el valor estimado guarda coherencia con su recibo.",
      "Si detecta diferencias relevantes en metros, uso, antigüedad o coeficientes, solicite una auditoría técnica con la Ponencia de Valores oficial de su municipio.",
    ],
    casosTitulo: "Errores habituales que encarecen el IBI urbano",
    casos: [
      "Superficie construida superior a la real o cómputo al 100 % de terrazas, balcones o porches abiertos que solo deben computar al 50 %.",
      "Aplicación de categorías constructivas o usos comerciales a locales sin actividad, almacenes, sótanos o cocheras.",
      "Falta de aplicación del coeficiente por estado de conservación deficiente o ruinoso, o no computar la antigüedad real del edificio.",
      "Valoración por repercusión de edificabilidad máxima teórica en solares con cargas urbanísticas o sin desarrollo urbanístico ejecutado.",
    ],
    enlacesServicios: [
      { label: "Modificar el valor catastral por errores de superficie o uso.", href: "/servicios/revision-valor-catastral-ibi" },
      { label: "Revisar el recibo para reducir el IBI.", href: "/servicios/reduccion-ibi" },
      { label: "Subsanación de discrepancias catastrales", href: "/servicios/subsanacion-discrepancias-catastrales" },
      { label: "Tasación pericial contradictoria", href: "/servicios/tasacion-pericial-contradictoria" },
      { label: "Certificado técnico de superficie", href: "/servicios/certificado-de-superficie" },
    ],
    enlacesGuias: [
      { label: "Cómo comprobar si el valor catastral del IBI está bien calculado", href: "/guias/revisar-valor-catastral-recibo-ibi-jaen" },
      { label: "Catastro me atribuye más metros de los reales: cómo bajar el IBI", href: "/guias/catastro-mas-metros-reales-bajar-ibi" },
    ],
    enlacesLocales: [
      { label: "Tipos de IBI en los 97 municipios de Jaén", href: "/ibi" },
      { label: "IBI en Andújar", href: "/ibi/andujar" },
      { label: "IBI en Jaén capital", href: "/ibi/jaen" },
      { label: "IBI en Linares", href: "/ibi/linares" },
      { label: "IBI en Úbeda", href: "/ibi/ubeda" },
      { label: "IBI en Martos", href: "/ibi/martos" },
      { label: "IBI en Alcalá la Real", href: "/ibi/alcala-la-real" },
      { label: "IBI en Bailén", href: "/ibi/bailen" },
      { label: "IBI en Baeza", href: "/ibi/baeza" },
    ],
    faqs: [
      {
        question: "¿Es lo mismo el valor catastral que el valor de referencia de Catastro?",
        answer:
          "No. El valor catastral se calcula mediante la Ponencia de Valores de cada municipio y sirve de base para liquidar el IBI anual y la plusvalía municipal. El valor de referencia lo publica anualmente la Dirección General del Catastro a partir de precios de compraventas ante notario y actúa como base mínima del Impuesto de Transmisiones Patrimoniales (ITP) y del Impuesto de Sucesiones y Donaciones.",
      },
      {
        question: "¿Cómo sé si estoy pagando IBI de más por un error catastral?",
        answer:
          "El indicio más directo es comparar los metros cuadrados construidos, el uso de cada local (vivienda, almacén, aparcamiento, porche), el año de construcción y la superficie de parcela que figuran en la Sede Electrónica del Catastro con la realidad física del inmueble. Cualquier exceso de metros o categoría infla automáticamente cada recibo anual.",
      },
      {
        question: "¿Por qué cambia tanto la cuota de IBI entre dos municipios parecidos?",
        answer:
          "Porque intervienen dos factores municipales distintos: la antigüedad de la Ponencia de Valores de cada localidad (que determina la cuantía del valor catastral) y el tipo de gravamen aprobado en la ordenanza fiscal de cada ayuntamiento, que dentro de la ley estatal oscila ampliamente de un municipio a otro.",
      },
      {
        question: "¿Esta simulación sustituye a la hoja de valoración oficial de Catastro?",
        answer:
          "Es una estimación técnica orientativa basada en la formulación del RD 1020/1993. Para interponer una reclamación o solicitud de rectificación ante la Gerencia del Catastro es necesario contrastar los módulos, polígonos y coeficientes exactos en la Ponencia de Valores oficial vigente del municipio.",
      },
    ],
  },
  "calculadora-rustica": {
    key: "calculadora-rustica",
    breadcrumbName: "Calculadora de Valor Catastral e IBI Rústico",
    heading: "Valoración catastral de fincas rústicas, olivar y construcciones agrarias",
    resumenTecnico:
      "En suelo rústico, el valor catastral de la tierra se obtiene capitalizando la renta potencial asignada a cada subparcela según su calificación de cultivo (olivar de secano o regadío, tierra calma, frutales, pastos, monte bajo, improductivo) y su intensidad productiva o clase catastral, actualizada por los coeficientes legales de las Leyes de Presupuestos. Cuando la parcela cuenta con naves agrícolas, casetas de riego, balsas o viviendas rurales, se suma además la valoración específica de las construcciones rústicas.",
    pasosTitulo: "Claves para revisar el IBI rústico de su explotación",
    pasos: [
      "Compruebe la división en subparcelas que figura en la consulta descriptiva y gráfica de Catastro: una misma parcela puede combinar olivar, pastos, monte e improductivo con tipos evaluatorios muy diferentes.",
      "Verifique si figura dado de alta regadío en parcelas que en realidad son de secano o carecen de concesión de agua.",
      "Revise las construcciones agrarias imputadas: es frecuente encontrar casetas en estado ruinoso, cobertizos desaparecidos o superficies duplicadas tras procesos de regularización por ortofoto.",
      "Compare la superficie catastral en hectáreas con la cabida real medida con GPS/GNSS sobre los linderos físicos de la finca.",
    ],
    casosTitulo: "Discrepancias frecuentes en fincas rústicas de Jaén y Andalucía",
    casos: [
      "Fincas de olivar tradicional o de pendiente que tributan con una clase productiva o régimen de riego superior al real.",
      "Exceso de cabida catastral por desplazamiento de polígonos o inclusión indebida de caminos públicos, arroyos y eriales.",
      "Construcciones agrarias antiguas o derruidas que siguen generando valor catastral de construcción cada año.",
      "Repartos hereditarios, compraventas o arrendamientos rústicos donde escritura, Registro y Catastro arrojan hectáreas distintas.",
    ],
    enlacesServicios: [
      { label: "Medición de fincas rústicas con GNSS", href: "/servicios/medicion-de-fincas" },
      { label: "Modificar el valor catastral por errores de superficie o uso.", href: "/servicios/revision-valor-catastral-ibi" },
      { label: "Revisar el recibo para reducir el IBI.", href: "/servicios/reduccion-ibi" },
      { label: "Valoraciones agrarias y de olivar", href: "/servicios/valoracion-agraria" },
      { label: "Proyectos de casetas de aperos y naves agrarias", href: "/servicios/proyecto-caseta-aperos-nave-agraria" },
    ],
    enlacesGuias: [
      { label: "Mi vecino aparece dentro de mi finca u olivar en Catastro", href: "/guias/vecino-mueve-linde-catastro-olivar-finca" },
      { label: "Catastro me atribuye más metros de los reales: cómo corregirlo", href: "/guias/catastro-mas-metros-reales-bajar-ibi" },
    ],
    enlacesLocales: [
      { label: "Tipos de IBI rústico por municipio en Jaén", href: "/ibi" },
      { label: "IBI rústico en Andújar", href: "/ibi/andujar" },
      { label: "IBI rústico en Úbeda", href: "/ibi/ubeda" },
      { label: "IBI rústico en Martos", href: "/ibi/martos" },
      { label: "IBI rústico en Alcalá la Real", href: "/ibi/alcala-la-real" },
      { label: "IBI rústico en Villacarrillo", href: "/ibi/villacarrillo" },
    ],
    faqs: [
      {
        question: "¿Cómo se actualiza el cambio de cultivo de regadío a secano o a monte en Catastro?",
        answer:
          "Cuando cambia el aprovechamiento real de una parcela rústica —por arranque de cultivo, pérdida de riego o paso a pastos— debe presentarse declaración catastral (modelo 900D) o solicitud de subsanación acompañada de documentación acreditativa e informe técnico agronómico o topográfico.",
      },
      {
        question: "¿Tributan en el IBI rústico las casetas de aperos y naves agrícolas?",
        answer:
          "Sí. Las construcciones ubicadas en suelo rústico tienen asignado un valor catastral de construcción conforme a su tipología y superficie, aunque muchas ordenanzas municipales contemplan tipos específicos o bonificaciones para construcciones indispensables de explotaciones agrarias en activo.",
      },
      {
        question: "¿Qué son el polígono y la parcela en una finca rústica?",
        answer:
          "La cartografía catastral rústica de cada municipio se divide en polígonos numerados (delimitados por caminos, ríos, carreteras o términos municipales) y, dentro de cada polígono, en parcelas numeradas. Ambos códigos quedan integrados dentro de los 14 primeros caracteres de la referencia catastral.",
      },
      {
        question: "¿Este cálculo rústico equivale al valor de mercado de un olivar?",
        answer:
          "No. El valor catastral rústico es una magnitud estrictamente fiscal basada en tipos evaluatorios históricos actualizados por coeficientes legales y suele ser muy inferior al valor real de mercado de una explotación de olivar o tierra de labor.",
      },
    ],
  },
  visor: {
    key: "visor",
    breadcrumbName: "Visor Cartográfico Catastral",
    heading: "Cómo consultar referencias catastrales y comprobar linderos sobre ortofoto oficial",
    resumenTecnico:
      "Este visor conecta directamente con los servicios web cartográficos oficiales (WMS) de la Dirección General del Catastro y la ortofotografía aérea de máxima actualidad del Plan Nacional de Ortofotografía Aérea (PNOA). Permite localizar cualquier parcela urbana o rústica de España, obtener su referencia catastral de 14 caracteres y superponer los linderos catastrales con la realidad física visible desde el aire.",
    pasosTitulo: "Cómo inspeccionar una parcela en el mapa",
    pasos: [
      "Desplace el mapa hasta el municipio o paraje deseado y acerque el nivel de zoom hasta visualizar con nitidez las líneas de parcela y los números de policía o de parcela rústica.",
      "Haga clic directamente sobre el interior de la finca o solar para consultar al instante su referencia catastral oficial.",
      "Compare el trazado de los linderos catastrales con los elementos físicos visibles en la ortofoto (muros, tejados, caminos, arroyos o hileras de olivar) para detectar posibles desplazamientos.",
      "Copie la referencia catastral obtenida para analizar su valoración en nuestras calculadoras o solicitar un estudio técnico de discrepancias.",
    ],
    casosTitulo: "Qué puede detectar con esta consulta cartográfica",
    casos: [
      "Desplazamientos de la cartografía catastral en los que la línea de su parcela invade visualmente la finca vecina o un camino público.",
      "Construcciones, ampliaciones, piscinas o naves que aún no figuran dibujadas en Catastro o que constan dadas de alta pese a haberse demolido.",
      "Diferencias entre las parcelas catastrales actuales y la agrupación o división física real existente sobre el terreno.",
      "Identificación rápida de las referencias catastrales de todos los colindantes afectados antes de una segregación o expediente registral.",
    ],
    enlacesServicios: [
      { label: "Deslinde y amojonamiento de fincas", href: "/servicios/deslinde-y-amojonamiento" },
      { label: "Medición de fincas rústicas y urbanas", href: "/servicios/medicion-de-fincas" },
      { label: "Subsanación de discrepancias catastrales", href: "/servicios/subsanacion-discrepancias-catastrales" },
      { label: "Solicitud de nota simple del Registro", href: "/servicios/nota-simple-registro-propiedad" },
    ],
    enlacesGuias: [
      { label: "Mi vecino aparece dentro de mi finca u olivar en Catastro", href: "/guias/vecino-mueve-linde-catastro-olivar-finca" },
      { label: "Diferencia de metros entre escritura, Catastro y realidad", href: "/guias/diferencia-metros-escritura-catastro-registro" },
    ],
    faqs: [
      {
        question: "¿Cuántos caracteres tiene una referencia catastral?",
        answer:
          "La referencia catastral de la parcela física tiene 14 caracteres alfanuméricos. Cuando se identifica un bien inmueble concreto con su cargo y dígitos de control (por ejemplo, un piso específico dentro de un edificio o una parcela completa a efectos del recibo de IBI), alcanza los 20 caracteres.",
      },
      {
        question: "¿Por qué la línea del mapa de Catastro no coincide exactamente con las paredes o los olivos de la foto aérea?",
        answer:
          "Gran parte de la cartografía catastral procede de digitalizaciones antiguas a distintas escalas y proyecciones que arrastran desplazamientos métricos o giros respecto a las ortofotos PNOA actuales. Para corregirla con validez jurídica se requiere un levantamiento topográfico en campo y un archivo GML.",
      },
      {
        question: "¿El mapa del Catastro sirve para demostrar de quién es un lindero discutido?",
        answer:
          "Por sí solo no: el Catastro es un registro administrativo tributario y sus planos no otorgan ni quitan derechos de propiedad civil. Cuando existe controversia sobre un lindero hay que acudir a los títulos de propiedad, signos físicos antiguos, ortofotos históricas y medición pericial.",
      },
      {
        question: "¿Funciona este visor para parcelas rústicas y urbanas de cualquier provincia?",
        answer:
          "Sí. La conexión WMS consulta en tiempo real la base cartográfica continua de la Dirección General del Catastro en todo el territorio de régimen común.",
      },
    ],
  },
  "medidas-agrarias": {
    key: "medidas-agrarias",
    breadcrumbName: "Conversor de Cuerdas, Fanegas y Celemines a m²",
    heading: "Equivalencia oficial de cuerdas, fanegas, celemines, aranzadas y marjales en metros cuadrados",
    resumenTecnico:
      "En escrituras antiguas, particiones de herencia y notas simples de fincas rústicas de Jaén, Córdoba, Granada, Sevilla y el resto de España es muy habitual que la cabida figure expresada en medidas tradicionales anteriores a la implantación del Sistema Métrico Decimal (Ley de 19 de julio de 1849). Esta calculadora aplica las tablas oficiales aprobadas por la Real Orden de 9 de diciembre de 1852 (Gaceta de Madrid) para transformar medidas simples o compuestas (cuerdas o fanegas, celemines y cuartillos) a metros cuadrados, hectáreas, áreas y centiáreas, y compararlas con la superficie actual del Catastro.",
    pasosTitulo: "Cómo traducir la cabida de una escritura antigua",
    pasos: [
      "Seleccione la unidad tradicional que menciona literalmente su título o nota simple: por ejemplo, cuerda o fanega de Jaén (6.262,78 m²), fanega de Marco Real (6.439,56 m²), aranzada o marjal.",
      "Introduzca el número de unidades principales y, si la escritura detalla fracciones tradicionales, añada los celemines (de 0 a 11) y cuartillos (de 0 a 3).",
      "Si conoce los metros cuadrados que le atribuye hoy la Sede Electrónica del Catastro, escríbalos en el comparador opcional para calcular la desviación porcentual y ver qué procedimiento hipotecario corresponde.",
      "Descargue la hoja resumen en PDF o compártala por WhatsApp; antes de firmar en notaría o inscribir en el Registro, recuerde que solo una medición topográfica en campo acredita la cabida real.",
    ],
    casosTitulo: "Cuándo necesita pasar de medidas antiguas a medición georreferenciada",
    casos: [
      "Adjudicaciones de herencia y divisiones de olivares o tierras de labor cuyas escrituras datan del siglo XIX o mediados del siglo XX.",
      "Compraventas rústicas en las que el comprador, el banco o la notaría exigen expresar la superficie real en metros cuadrados y coordinarla con Catastro.",
      "Rectificaciones de cabida en el Registro de la Propiedad cuando la conversión teórica difiere más de un 5 % o de un 10 % respecto a la parcela real.",
      "Segregaciones, agrupaciones o deslindes donde es obligatorio aportar archivo GML INSPIRE georreferenciado en ETRS89.",
    ],
    enlacesServicios: [
      { label: "Medición de fincas rústicas y olivar con GNSS", href: "/servicios/medicion-de-fincas" },
      { label: "Certificado técnico de superficie", href: "/servicios/certificado-de-superficie" },
      { label: "Representación Gráfica Alternativa y GML", href: "/servicios/representacion-grafica-alternativa" },
      { label: "Segregación y división de fincas", href: "/servicios/segregacion-de-fincas" },
    ],
    enlacesGuias: [
      { label: "Diferencia de metros entre escritura, Catastro y realidad", href: "/guias/diferencia-metros-escritura-catastro-registro" },
      { label: "Mi vecino aparece dentro de mi finca u olivar en Catastro", href: "/guias/vecino-mueve-linde-catastro-olivar-finca" },
    ],
    enlacesLocales: [
      { label: "IBI rústico en Andújar", href: "/ibi/andujar" },
      { label: "IBI rústico en Jaén", href: "/ibi/jaen" },
      { label: "IBI rústico en Úbeda", href: "/ibi/ubeda" },
      { label: "IBI rústico en Linares", href: "/ibi/linares" },
      { label: "IBI rústico en Martos", href: "/ibi/martos" },
      { label: "IBI rústico en Alcalá la Real", href: "/ibi/alcala-la-real" },
    ],
    faqs: [
      {
        question: "¿Cuántos metros cuadrados tiene una cuerda de tierra en Jaén?",
        answer:
          "Según la tabla oficial de equivalencias de la Real Orden de 9 de diciembre de 1852 para la provincia de Jaén, una fanega o cuerda superficial equivale a 6.262,78 m² (0,6263 hectáreas), dividida en 12 celemines de 521,90 m² cada uno. En algunas comarcas de campiña o protocolos redactados bajo patrón castellano también se empleó la fanega de Marco Real de 6.439,56 m², por lo que siempre conviene comprobar la realidad física sobre el terreno.",
      },
      {
        question: "¿Cuántos celemines y cuartillos tiene una fanega o cuerda?",
        answer:
          "En el sistema agrario tradicional castellano y andaluz, 1 fanega (o cuerda) se divide en 12 celemines, y cada celemín se divide a su vez en 4 cuartillos; por tanto, una fanega completa comprende 48 cuartillos.",
      },
      {
        question: "¿Por qué al convertir las cuerdas de la escritura no coinciden los metros con Catastro?",
        answer:
          "Las mediciones antiguas se realizaban con cuerdas o pasos sobre terreno quebrado, redondeando linderos o aplicando marcos locales propios de cada término municipal. Por eso la conversión matemática solo orienta sobre la magnitud histórica: la superficie verdadera únicamente se determina midiendo los linderos reales con equipos topográficos GNSS.",
      },
      {
        question: "¿Basta esta conversión matemática para actualizar los metros en el Registro de la Propiedad?",
        answer:
          "Cuando se solicita inscribir la superficie actual o rectificar excesos y defectos de cabida relevantes (especialmente por encima del 10 %), el Registro exige certificación catastral coincidente o Representación Gráfica Alternativa en formato GML firmada por técnico competente conforme a los artículos 9, 199 y 201 de la Ley Hipotecaria.",
      },
    ],
  },
};
