/* Datos del curso: textos de la interfaz, temas y estilos de pregunta. */
window.Sim = window.Sim || {};

(function (S) {
  S.course = {
    key: 'cn3',
    title: 'Simulacro de Computación en la Nube',
    docTitle: 'Simulacro Nube · Parcial 3',
    eyebrow: 'UCAB · Computación en la Nube · Parcial 3',
    sub: 'Preguntas al estilo del profesor sobre CEN-11 a CEN-14: modelos de despliegue y seguridad, gestión y operaciones, datos en la nube, patrones de diseño y DevOps. Cada error te muestra por qué la opción elegida no era, con la lámina de donde sale.',
    uni: 'Universidad Católica Andrés Bello',
    sheetCourse: 'Computación en la Nube · Examen Parcial 3',
    simIntro: 'Igual que el parcial real: selección simple, 4 opciones, 2 pts cada una y factor de corrección por respuesta incorrecta. Marcá también si estás seguro o dudás: al final te digo si te conviene arriesgar o dejar en blanco.',
    pens: [2, 1],
    defaultPen: 2,
    penNote: 'En los parciales de IA usó ambos; −2 es el más reciente.',
    extraLabel: 'Incluir lo que sale solo en diagramas y fotos de clase (multinube, edge/fog/cloud, las 3 V, pirámide DevOps, Jenkins)',
    extraDefault: true,
    xTopics: [],
    xChip: {},
    xChipDefault: 'Diagrama / foto de clase',
    methodLead: 'Este parcial premia distinguir términos vecinos y castiga adivinar. Leer las láminas otra vez no entrena eso. Lo que funciona es recuperar de memoria, equivocarte y entender por qué.',
    howTitle: 'Cómo pregunta este profesor',
    howAsk: [
      ['Definición → nombre.', 'Copia una frase casi textual de la lámina y pregunta el término: «Ayuda a limitar el número de solicitudes…», «Datos que no tienen formatos fijos, pero contienen etiquetas…». Leé las definiciones de CEN-11 a CEN-14 como si fueran enunciados.'],
      ['Distractores inventados que suenan reales.', 'En IA puso "Receptor Over Curve", "Redes feed-backward". Aquí esperá cosas como "Patrón de compensación de carga" o "Escalabilidad diagonal". Si nunca lo viste en clase, sospechá.'],
      ['Vecinos de la misma lista.', 'Las 4 opciones salen de una misma lista: los 4 modelos de despliegue, las 5 V de Big Data, los patrones de mensajería, los principios y las prácticas de DevOps, los tres estados del interruptor de circuito. Hay que saberse la lista completa.'],
      ['Bloques con las mismas opciones.', 'Pone de 2 a 4 preguntas seguidas que comparten las mismas 4 opciones, cada una con respuesta distinta (en IA: Precisión / Tasa de error / Especificidad / Sensibilidad dos veces seguidas). Se practican con «Solo bloques de opciones compartidas».'],
      ['Pares que se confunden.', 'Elasticidad vs escalabilidad, infraestructura mutable vs inmutable, edge vs fog, data lake vs data warehouse, implementación continua vs entrega continua, Terraform vs Ansible.'],
      ['Datos y nombres.', '2011 CSA, 2014 Cisco (fog), 30 000 sensores y menos del 1 %, 2,5 petabytes de Walmart, 12 terabytes de Twitter, 80 % de datos no estructurados, HCL y YAML, Hudson y Java. Son preguntas fáciles de poner y de equivocarse.']
    ]
  };

  S.topics = [
    { k: 'DE', n: 'Modelos de despliegue' },
    { k: 'AD', n: 'Adopción, SLA y seguridad' },
    { k: 'GO', n: 'La nube en organizaciones' },
    { k: 'EE', n: 'Escalabilidad y elasticidad' },
    { k: 'IC', n: 'Infraestructura como código' },
    { k: 'ED', n: 'Edge y fog computing' },
    { k: 'DL', n: 'Data lake y Cloud IoT' },
    { k: 'BD', n: 'Big Data y ciencia de datos' },
    { k: 'PD', n: 'Patrones de diseño' },
    { k: 'DO', n: 'DevOps' }
  ];

  S.styles = {
    def: 'Definición → nombre',
    alias: 'Alias / mejor conocido como',
    casi: 'Casi sinónimos',
    neg: '¿Cuál NO?',
    app: 'Aplicación',
    dato: 'Dato o cifra'
  };
})(window.Sim);
