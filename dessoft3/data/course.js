/* Datos del curso: Parcial 3 de Desarrollo de Software (definiciones básicas + casos). */
window.Sim = window.Sim || {};

(function (S) {
  S.course = {
    key: 'ds3',
    title: 'Simulacro Desarrollo de Software',
    docTitle: 'Simulacro Desarrollo de Software · Parcial 3',
    eyebrow: 'Desarrollo de Software · Prof. Jannelly Bello · Parcial 3',
    sub: 'Diseño de la arquitectura, gestión de proyectos (riesgo, personal, planeación, estimación y COCOMO II) y pruebas de sistemas (tipos, automatización y TDD). Una definición por concepto y casos para razonar; cada error explica por qué, con la lámina de donde sale.',
    uni: 'Universidad Católica Andrés Bello',
    sheetCourse: 'Desarrollo de Software · Examen Parcial 3',
    simIntro: '10 preguntas de selección múltiple (4 opciones), con algún verdadero/falso suelto, 2 pts cada una. No sabemos si hay factor de corrección: elige el factor y marca si estás seguro o dudas.',
    /* Preguntas quitadas al dejar solo definiciones básicas y casos (ids del banco publicado de 230, commit 4e3b322). */
    dropped: [0, 1, 2, 3, 6, 7, 9, 10, 11, 12, 13, 17, 18, 19, 21, 22, 24, 26, 28, 29, 30, 32, 34, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54, 56, 59, 60, 61, 62, 63, 64, 65, 67, 68, 70, 71, 75, 76, 77, 78, 79, 80, 81, 82, 83, 84, 85, 86, 87, 89, 90, 91, 92, 93, 94, 95, 96, 97, 98, 99, 100, 101, 102, 103, 104, 105, 110, 111, 112, 113, 115, 116, 117, 118, 119, 135, 140, 141, 142, 143, 144, 145, 146, 148, 149, 151, 152, 153, 154, 155, 156, 158, 159, 160, 161, 162, 175, 176, 177, 178, 179, 180, 181, 182, 197, 198, 199, 218, 219, 220, 221],
    pens: [0, 1, 2],
    defaultPen: 0,
    penNote: 'Sin dato de la profesora. Si confirma que resta, elige el factor real.',
    extraLabel: null,
    extraDefault: true,
    methodLead: 'En este parcial lo que más falla son las listas vecinas (estilos arquitectónicos, tipos de riesgo, técnicas de estimación, tipos de prueba) y los casos que describen una situación sin nombrar el concepto. Recuperar de memoria y leer por qué fallaste rinde más que releer las láminas.',
    howTitle: 'Qué esperar de este parcial',
    howAsk: [
      ['Casos para identificar el tipo de prueba.', 'Las láminas de Pruebas terminan con siete casos de la aerolínea («Identificar el tipo de prueba a aplicar») y casos del banco. Es casi seguro que salgan: lee el caso y busca la palabra clave (función suelta → unidad, módulos juntos → integración, verificación rápida → humo, no romper lo que funcionaba → regresión, carga → rendimiento, cliente y negocio → aceptación).'],
      ['Estilos arquitectónicos.', 'Reconocer el estilo cuando te describen un sistema (lotes → tubería y filtro, base central → repositorio, servicios por red → cliente-servidor…), y saber su ventaja o desventaja por lo que pasa en el caso.'],
      ['Listas completas.', 'Las 5 actividades de la administración de proyectos, los 3 tipos de riesgo, los 4 factores de gestión del personal, las 4 etapas del proceso de riesgo, las 3 áreas de COCOMO II y los tipos de prueba.'],
      ['Casos para razonar, no teoría literal.', 'La profesora no pregunta autores ni años: plantea una situación y hay que reconocer el concepto (qué atributo de calidad prioriza una decisión, qué estilo describe un sistema, qué tipo de riesgo ocurrió, qué técnica de estimación conviene, qué fase de TDD es). Las definiciones están para estudiarlas; los casos, para practicar cómo pregunta.'],
    ],
  };

  S.topics = [
    { k: 'ARQ', n: 'Arquitectura: conceptos y decisiones' },
    { k: 'EST', n: 'Estilos arquitectónicos y MVC' },
    { k: 'GP', n: 'Gestión de proyectos, riesgo y personal' },
    { k: 'EC', n: 'Estimación de costos y COCOMO II' },
    { k: 'PR', n: 'Validación, verificación y tipos de prueba' },
    { k: 'AT', n: 'Automatización de pruebas y TDD' },
  ];

  S.styles = {
    def: 'Definición → término',
    inv: 'Término → definición',
    casi: 'Casi sinónimos',
    neg: '¿Cuál NO?',
    app: 'Aplicación / caso',
    vf: 'Verdadero / falso',
  };
})(window.Sim);
