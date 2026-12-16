/* Datos del curso: Parcial 3 de Desarrollo de Software (selección múltiple + verdadero/falso). */
window.Sim = window.Sim || {};

(function (S) {
  S.course = {
    key: 'ds3',
    title: 'Simulacro Desarrollo de Software',
    docTitle: 'Simulacro Desarrollo de Software · Parcial 3',
    eyebrow: 'Desarrollo de Software · Prof. Jannelly Bello · Parcial 3',
    sub: 'Diseño de la arquitectura, gestión de proyectos (riesgo, personal, planeación, estimación y COCOMO II) y pruebas de sistemas (tipos, automatización y TDD). Mezcla selección múltiple y verdadero/falso; cada error explica por qué, con la lámina de donde sale.',
    uni: 'Universidad Católica Andrés Bello',
    sheetCourse: 'Desarrollo de Software · Examen Parcial 3',
    simIntro: '10 preguntas: selección múltiple (4 opciones) y verdadero/falso, 2 pts cada una. No sabemos si hay factor de corrección: elige el factor y marca si estás seguro o dudas. En verdadero/falso adivinar vale 50 %, así que el factor importa más.',
    pens: [0, 1, 2],
    defaultPen: 0,
    penNote: 'Sin dato de la profesora. Si confirma que resta, elige el factor real.',
    extraLabel: 'Incluir lo que sale solo de diagramas y tablas (robot empacador, procesos de riesgo, planeación y calendarización, tablas de COCOMO II, proceso TDD)',
    extraDefault: true,
    methodLead: 'En este parcial lo que más falla son las listas vecinas (estilos arquitectónicos, tipos de riesgo, técnicas de estimación, tipos de prueba) y los verdadero/falso con una palabra cambiada. Recuperar de memoria y leer por qué fallaste rinde más que releer las láminas.',
    howTitle: 'Qué esperar de este parcial',
    howAsk: [
      ['Casos para identificar el tipo de prueba.', 'Las láminas de Pruebas terminan con siete casos de la aerolínea («Identificar el tipo de prueba a aplicar») y casos del banco. Es casi seguro que salgan: lee el caso y busca la palabra clave (función suelta → unidad, módulos juntos → integración, verificación rápida → humo, no romper lo que funcionaba → regresión, carga → rendimiento, cliente y negocio → aceptación).'],
      ['Verdadero/falso con una palabra cambiada.', 'Validación vs verificación invertidas, «riesgos del producto» por «del proyecto», SLOC por puntos de función. Lee con lupa.'],
      ['Estilos arquitectónicos.', 'Cada estilo con su «cuándo usarlo», su ventaja y su desventaja. En bloques de opciones compartidas hay que saber a cuál corresponde cada frase.'],
      ['Listas completas.', 'Las 5 actividades de la administración de proyectos, los 3 tipos de riesgo, los 4 factores de gestión del personal, las 4 etapas del proceso de riesgo, las 3 áreas de COCOMO II y los tipos de prueba.'],
      ['Autores y cifras.', 'Grochow, ISO/IEC/IEEE 42010, Bass, Clements y Kazman, Kruchten (4+1), Pressman, Hall y Ould, Barry Boehm. Las tablas de COCOMO II (pesos 1-2-3, 2-5-8, 10) salen con el interruptor de diagramas.'],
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
    alias: 'Siglas y nombres',
    casi: 'Casi sinónimos',
    neg: '¿Cuál NO?',
    app: 'Aplicación / caso',
    dato: 'Dato o cifra',
    vf: 'Verdadero / falso',
  };
})(window.Sim);
