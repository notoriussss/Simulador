/* Datos del curso: textos de la interfaz, temas y estilos de pregunta. */
window.Sim = window.Sim || {};

(function (S) {
  S.course = {
    key: 'robotica-p2', // prefijo del progreso guardado en el navegador
    title: 'Simulacro de Robótica',
    docTitle: 'Simulacro Robótica · Parcial 2',
    eyebrow: 'UCAB · Robótica · Parcial 2',
    sub: 'Preguntas al estilo del profesor sobre ROB-05, ROB-06 y ROB-07: navegación, localización y mapeo, robótica industrial y programación. Cada error te muestra por qué la opción que elegiste no era, con la lámina de donde sale.',
    uni: 'Universidad Católica Andrés Bello',
    sheetCourse: 'Robótica · Examen Parcial 2',
    simIntro: 'Igual que el parcial real: selección simple, 4 opciones, 2 pts cada una y factor de corrección por respuesta incorrecta. Marca también si estás seguro o dudas: al final te digo si te convenía arriesgar o dejar en blanco.',
    pens: [2, 1],
    defaultPen: 2,
    penNote: 'Este profesor ha usado −2 y −1 en sus parciales; −2 es el más frecuente.',
    extraLabel: 'Incluir lo que sale solo en tablas y diagramas de las láminas (subproblemas de navegación, resumen de actuadores, ciclo del robot, niveles de programación)',
    extraDefault: true,
    methodLead: 'Este parcial premia distinguir términos vecinos y castiga adivinar. Releer las láminas no entrena eso. Lo que funciona es recordar de memoria, equivocarte y entender por qué.',
    howTitle: 'Cómo pregunta este profesor',
    howAsk: [
      ['Definición → nombre.', 'Copia una frase casi textual de la lámina y pide el término («Incremento más pequeño de movimiento en que el robot puede dividir su volumen de trabajo»). Lee las definiciones de las láminas como si fueran enunciados.'],
      ['Distractores del mismo tema.', 'Las cuatro opciones suelen salir de la misma lista. Aquí: las configuraciones (cartesiano, cilíndrico, esférico, angular, SCARA), los métodos del espacio de configuración, los descriptores de sensores, los tipos de automatización. Tienes que saber la lista completa y qué distingue a cada uno.'],
      ['Bloques con las mismas opciones.', 'Pone entre 2 y 4 preguntas seguidas que comparten las mismas 4 opciones y cada una tiene una respuesta distinta. Se entrenan con «Solo bloques de opciones compartidas» en Práctica.'],
      ['Distractores que suenan reales.', 'Mezcla términos inventados o que no vimos con los reales. Si un término no lo viste nunca en clase, sospecha.'],
      ['Siglas y combinaciones.', 'PPP, RPP, RRP, RRR; SCARA, AS/RS, LVDT, SLAM, VFH. Se estudian con las tablas de Contrastes.'],
      ['Cifras y nombres propios.', 'Años de la cronología (1948, 1954, 1959…), 45 %, 400 Hz, 120°, 1 a 2°, 5-10 bar, 50-100 bar y las normas ISO 10218, ANSI/RIA R15.06 y EN 775 aparecen como opción única.'],
    ],
  };

  S.topics = [
    { k: 'NV', n: 'Navegación y sus problemas' },
    { k: 'ME', n: 'Memoria espacial y navegación topológica' },
    { k: 'PM', n: 'Planificación métrica' },
    { k: 'LO', n: 'Localización, SLAM y evitación de obstáculos' },
    { k: 'RI', n: 'Robot industrial: historia y clasificación' },
    { k: 'EM', n: 'Estructura mecánica y configuraciones' },
    { k: 'AC', n: 'Actuadores' },
    { k: 'TR', n: 'Transmisiones, reductores y elementos terminales' },
    { k: 'SN', n: 'Sensores' },
    { k: 'IM', n: 'Implantación, seguridad y tendencias' },
    { k: 'CP', n: 'Control y programación' },
  ];

  S.styles = {
    def: 'Definición → nombre',
    alias: 'Alias / mejor conocido como',
    casi: 'Casi sinónimos',
    neg: '¿Cuál NO?',
    app: 'Aplicación / ejemplo',
    dato: 'Dato o cifra',
  };
})(window.Sim);
