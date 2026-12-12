/* Tablas de contraste. Cada una tiene un g que coincide con el grupo de las preguntas del banco que se refieren a ella. */
Sim.contrasts.push(
  {
    g: 'despliegue',
    title: 'Modelos de despliegue',
    lead: 'El NIST define 4; la mayoría solo acepta 3 (sin la comunitaria). Multinube no es híbrida.',
    cols: ['Modelo', 'Para quién', 'Pista'],
    rows: [
      ['Privada', 'Una única organización con múltiples consumidores', '«exclusiva», «no se ofrece al público»; inconveniente: más costes'],
      ['Pública', 'El público en general', '«on premise del proveedor»; académica, empresa o gobierno'],
      ['Híbrida', 'Combinación de 2+ nubes que siguen siendo entidades únicas', '«portar datos o aplicaciones»; lo crítico en la privada'],
      ['Comunitaria', 'Comunidad con objetivos comunes', '«misión, políticas, seguridad, compliance»; solo la recoge el NIST'],
      ['Multinube', 'Servicios de más de un proveedor', '«vendor lock-in»; Salesforce + Workday; Kubernetes']
    ]
  },
  {
    g: 'nistterm',
    title: 'Términos recomendados por el NIST',
    lead: 'Consumidor es una persona u organización; cliente es una máquina o aplicación.',
    cols: ['Término', 'Qué es'],
    rows: [
      ['Consumidor de la nube', 'Persona u organización cliente de una nube'],
      ['Cliente', 'Máquina o aplicación de software que accede por red'],
      ['Proveedor de la nube', 'Organización que proporciona servicios de la nube']
    ]
  },
  {
    g: 'adoptar',
    title: 'Adoptar la nube',
    lead: 'Las cuatro cosas a considerar y lo que la lámina dice de cada una.',
    cols: ['Consideración', 'Qué incluye'],
    rows: [
      ['Económicas', 'Pública = alquiler externalizado; privada = más costes; híbrida = lo crítico en la privada'],
      ['Características operacionales', 'Rendimiento (performance) y fiabilidad'],
      ['Organizacionales', 'Gran dependencia de la conectividad, dispositivos y ancho de banda'],
      ['SLA', 'Define la relación legal; firmarlo es condición indispensable'],
      ['Seguridad', 'Tríada CIA, privacidad y cumplimiento (compliance)']
    ]
  },
  {
    g: 'cia',
    title: 'Seguridad en la nube',
    lead: 'La tríada son tres; todo lo demás es complementario. El responsable de los datos es el cliente.',
    cols: ['Grupo', 'Elementos'],
    rows: [
      ['Tríada CIA', 'Confidencialidad, integridad, disponibilidad'],
      ['Complementarios', 'Autenticación, autorización, auditoría, responsabilidad (accountability), privacidad'],
      ['Preguntas clave', '¿Dónde estarán los datos? ¿Con qué protección? ¿Quién es responsable? (el cliente)'],
      ['IBM', '«Secure by design»: seguridad personalizada que parte del cliente'],
      ['Activos', 'Los datos y las aplicaciones'],
      ['Cómo migrar', 'Con un enfoque basado en riesgos: ninguna lista de controles cubre todo']
    ]
  },
  {
    g: 'secaas',
    title: 'Quién es quién en CEN-11',
    lead: 'Organizaciones y empresas que nombra la lámina, y las 10 categorías SecaaS de la CSA (solo los nombres: la lámina no las define).',
    cols: ['Nombre', 'Qué dice la lámina'],
    rows: [
      ['Cloud Security Alliance (2011)', 'Consejo de Seguridad como Servicio; clasifica los servicios de seguridad'],
      ['IBM', '«Secure by design»: seguridad personalizada que parte del cliente'],
      ['NIST', 'Recomienda los términos consumidor de la nube, cliente y proveedor'],
      ['Apple', 'iCloud: sincronización en la nube móvil'],
      ['Categorías SecaaS (1-5)', 'Gestión de identidades y acceso · Prevención de pérdida de datos · Seguridad en la Web · Seguridad para el correo electrónico · Evaluación de la seguridad'],
      ['Categorías SecaaS (6-10)', 'Gestión de intrusiones · Seguridad de la información y gestión de eventos · Cifrado · Continuidad del negocio y recuperación de desastres · Red de seguridad']
    ]
  },
  {
    g: 'movil',
    title: 'Nube móvil',
    lead: 'Tres ideas: el móvil es pantalla, hace falta buena conexión y lo clave es sincronizar.',
    cols: ['Idea', 'Detalle'],
    rows: [
      ['Definición', 'Datos en la nube; el móvil actúa como terminal de presentación'],
      ['Conexión', 'Al menos 3G (HSDPA, HSUPA, HSPA+) o 4G'],
      ['Asunto clave', 'Sincronización entre dispositivos'],
      ['Ejemplo', 'iCloud de Apple']
    ]
  },
  {
    g: 'org',
    title: 'La nube en organizaciones',
    lead: 'Tres beneficios y seis rasgos. Fijate en la palabra clave de cada uno.',
    cols: ['Nombre', 'Qué dice la lámina', 'Palabra clave'],
    rows: [
      ['Flexibilidad', 'Escalar, personalizar y acceder desde cualquier lugar', '«desde cualquier lugar»'],
      ['Eficiencia', 'Lanzar apps al mercado rápido sin pensar en infraestructura', '«rápidamente»'],
      ['Valor estratégico', 'Ventaja competitiva con la tecnología más innovadora', '«ventaja competitiva»'],
      ['Opciones de control', 'Elegir el nivel de control: SaaS, PaaS, IaaS', '«como servicio»'],
      ['Opciones de almacenamiento', 'Público, privado o híbrido', '«almacenamiento»'],
      ['Trabajo simplificado', 'Los CSP gestionan la infraestructura subyacente', '«CSP»'],
      ['Autoservicio bajo demanda', 'API para aprovisionar o escalar recursos', '«API»'],
      ['Amplio acceso a la red', 'Hardware distribuido globalmente, orientado a la ubicación', '«ubicación»'],
      ['Medición del servicio', 'Métricas de uso para informar costes', '«métricas»']
    ]
  },
  {
    g: 'elastic',
    title: 'Elasticidad vs escalabilidad',
    lead: 'Elástico sube Y baja solo; escalable aguanta más carga a medida que crece.',
    cols: ['Concepto', 'Qué es', 'Cómo se logra'],
    rows: [
      ['Elasticidad', 'Aumentar o disminuir recursos automáticamente según la demanda', 'Instancias de VM y servicios de almacenamiento'],
      ['Escalabilidad', 'Manejar más usuarios, datos o transacciones sin degradar el rendimiento', 'Más instancias de VM o más servidores; automatización'],
      ['Escalabilidad horizontal', 'Más servidores', '—'],
      ['Escalabilidad vertical', 'Más capacidad en los servidores existentes', '—'],
      ['Técnicas comunes', 'Virtualización, aprovisionamiento automático, orquestación de contenedores', '—']
    ]
  },
  {
    g: 'iac',
    title: 'Infraestructura como código',
    lead: 'Mutable se modifica; inmutable se reemplaza. Terraform es HCL; Ansible es YAML.',
    cols: ['Término', 'Qué es', 'Dato'],
    rows: [
      ['IaC', 'Automatiza el suministro de infraestructura con un lenguaje descriptivo de alto nivel', 'Clave en Agile y DevOps'],
      ['Infraestructura mutable', 'Se puede modificar después de suministrarse', '—'],
      ['Infraestructura inmutable', 'No se modifica: se reemplaza por una nueva', '—'],
      ['Terraform', 'IaC de código abierto de HashiCorp, declarativa', 'Lenguaje HCL; «estado final»'],
      ['Ansible', 'Proyecto comunitario patrocinado por Red Hat', '«Libros de tácticas» en YAML; Docker y Kubernetes']
    ]
  },
  {
    g: 'edge',
    title: 'Edge, fog y cloud',
    lead: 'Edge procesa en la fuente; fog en mini centros de datos entre la fuente y la nube.',
    cols: ['Capa', 'Dónde procesa', 'En el diagrama'],
    rows: [
      ['Edge computing', 'En la ubicación del usuario o de la fuente de datos, o cerca', 'Dispositivos · miles de millones'],
      ['Fog computing (niebla)', 'Mini centros de datos descentralizados; arquitectura horizontal; Cisco, 2014', 'Nodos · millones'],
      ['Cloud', 'Centro de datos centralizado (problemas de ancho de banda y latencia)', 'Data centers · miles'],
      ['Cifras', 'McKinsey: 30 000 sensores, menos del 1 % usado; Intel: 4 000 GB/día por vehículo autónomo', '—']
    ]
  },
  {
    g: 'lake',
    title: 'Data lake vs data warehouse',
    lead: 'El lake no pide esquema y acepta de todo; el warehouse exige esquema y es relacional.',
    cols: ['Concepto', 'Qué guarda', 'Pista'],
    rows: [
      ['Data lake', 'Datos estructurados y no estructurados sin procesar, sin esquema', 'Bajo costo, petabytes; Apache Hadoop'],
      ['Data warehouse', 'Datos estructurados con esquema definido, desde bases transaccionales', 'Sistema relacional'],
      ['Apache Hadoop', 'Procesamiento distribuido de bajo costo; miles de nodos y petabytes', 'Inspirado en MapReduce y GFS de Google'],
      ['Cloud IoT', 'Conecta dispositivos físicos a servicios en la nube', 'La seguridad es fundamental: cifrado, autenticación, amenazas']
    ]
  },
  {
    g: 'bd',
    title: 'Big Data: definiciones y cifras',
    lead: 'Quién dijo qué y los números de las láminas.',
    cols: ['Nombre', 'Qué dice la lámina'],
    rows: [
      ['Big Data', 'Tamaño o tipo más allá de las bases relacionales tradicionales, con baja latencia'],
      ['Adrian Merv', 'Excede el hardware de uso común y las herramientas de software en un tiempo tolerable'],
      ['McKinsey Global Institute', 'Tamaño más allá de las herramientas típicas de bases de datos'],
      ['Walmart', '2,5 petabytes; más de un millón de transacciones por hora'],
      ['Herramientas', 'Apache Hadoop, Apache Spark y el ecosistema de Hadoop'],
      ['Arquitectura', 'Recolección (ingesta) → almacenamiento → procesamiento → análisis → visualización']
    ]
  },
  {
    g: 'tipos',
    title: 'Tipos de datos',
    lead: 'Primero eran dos (estructurados y no estructurados); Big Data separó los semiestructurados.',
    cols: ['Tipo', 'Qué es', 'Ejemplos'],
    rows: [
      ['Estructurados', 'Esquema fijo con campos fijos, formato conocido de antemano', 'Bases relacionales, hojas de cálculo, archivos'],
      ['Semiestructurados', 'Sin formato fijo, con etiquetas y marcadores; requieren reglas complejas', 'XML, HTML'],
      ['No estructurados', 'Sin tipos predefinidos; «documentos» u «objetos»; al menos el 80 % de la información', 'Texto, video, audio, fotos (píxeles)']
    ]
  },
  {
    g: 'vs',
    title: 'Las V de Big Data',
    lead: 'Tres V de IBM y Gartner; IBM suma veracidad; otras fuentes suman valor.',
    cols: ['V', 'Qué es', 'Dato'],
    rows: [
      ['Volumen', 'De terabytes a petabytes', 'Twitter: 12 TB diarios (IBM)'],
      ['Velocidad', 'Análisis en tiempo; flujos crecientes', '5 minutos puede ser tarde'],
      ['Variedad', 'Estructurados y no estructurados de cualquier fuente', 'Texto, sensores, audio, video, clics'],
      ['Veracidad', 'Fiabilidad de los datos', 'La cuarta, de IBM'],
      ['Valor', 'Obtener información de forma rentable y eficiente', 'La quinta, de otras fuentes']
    ]
  },
  {
    g: 'ciencia',
    title: 'Ciencia de los datos en empresas',
    lead: 'Cada empresa con su uso. Google es el ejemplo de los enlaces.',
    cols: ['Empresa', 'Uso'],
    rows: [
      ['Google', 'Enlaces para rankear páginas'],
      ['Amazon', 'Recomendación de productos y experiencias de usuario'],
      ['Facebook', 'Personas que podrías conocer'],
      ['LinkedIn', 'Recomendaciones y conocimientos personales'],
      ['Walmart', 'Mejora de procesos de distribución'],
      ['Netflix', 'Convertir o mantener el tipo de consumidor'],
      ['Zynga', 'Que el usuario juegue el máximo tiempo']
    ]
  },
  {
    g: 'mensajeria',
    title: 'Patrones de mensajería',
    lead: 'Los servicios nunca se hablan directo: usan una cola. Son asincrónicos.',
    cols: ['Patrón', 'Qué resuelve', 'Pista'],
    rows: [
      ['Consumidores en competencia', 'Varios consumidores compiten por el mensaje', 'Escalabilidad y alta disponibilidad'],
      ['Cola de prioridad', 'Distintos SLA según planes y suscripciones', 'Rompe el «primero en entrar, primero en salir»'],
      ['Nivelación de carga basada en cola', 'Picos de carga que tumbarían el servicio', 'Cola como almacenamiento temporal; velocidad controlada']
    ]
  },
  {
    g: 'patrones',
    title: 'Otros patrones',
    lead: 'Reintento si el servicio vuelve pronto; interruptor si no vuelve.',
    cols: ['Patrón', 'Qué hace', 'Familia'],
    rows: [
      ['CQRS', 'Lectura y escritura con interfaces diferentes', 'Rendimiento y escalabilidad'],
      ['Limitación', 'Limita las solicitudes cuando la carga llega al máximo', 'Rendimiento y escalabilidad'],
      ['Reintento', 'Sigue intentando: fallos transitorios', 'Otros patrones'],
      ['Interruptor de circuito', 'Deja de intentar; proxy con máquina de estados', 'Otros patrones'],
      ['Estados del interruptor', 'Open (inactivo) · Closed (funciona) · Half-Open (solicitudes limitadas)', '—']
    ]
  },
  {
    g: 'devops',
    title: 'Principios y prácticas de DevOps',
    lead: 'No confundir las listas: colaboración es principio; integración continua es práctica.',
    cols: ['Lista', 'Elementos'],
    rows: [
      ['Principios (4)', 'Agilidad · Automatización · Colaboración · Comentarios'],
      ['Prácticas (5)', 'Integración continua · Administración de configuración · Implementación continua · Entrega continua · Aprendizaje continuo'],
      ['El consumidor queda satisfecho si…', 'Obtiene lo que desea, cuando lo desea, con actualizaciones más rápidas y alta calidad de entrega'],
      ['Nota de la lámina', '«Implementación» se trató en clase como «implantación»']
    ]
  },
  {
    g: 'cicd',
    title: 'Integración, implementación y entrega continua',
    lead: 'Integración genera paquetes; implementación los lleva a producción; entrega los deja listos para cualquier entorno.',
    cols: ['Práctica', 'Qué hace', 'Pista'],
    rows: [
      ['Administración de configuración', 'Cada entorno y app con su configuración; sigue los elementos de configuración', 'Base de la pirámide: IaC, configuración, código fuente'],
      ['Integración continua', 'Compilación y pruebas automatizadas continuas', 'Primer paso: compilar; resultado: paquetes de implementación'],
      ['Implementación continua', 'Preproducción y producción por automatización, sin pasos manuales', 'Canalización de versiones; IaC'],
      ['Entrega continua', 'Paquetes fácilmente implementables en cualquier entorno', 'Pruebas funcionales, de rendimiento y de aceptación'],
      ['Jenkins', 'Servidor de automatización de código abierto para CI y CD', 'Basado en Hudson; escrito en Java']
    ]
  }
);
