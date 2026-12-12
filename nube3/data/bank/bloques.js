// Bloques de preguntas de Computación en la Nube (Parcial 3): de 2 a 4 preguntas SEGUIDAS que comparten las MISMAS 4 opciones,
// cada una con una respuesta distinta (así las arma el profesor). Formato y uso: js/schema.js.
// La frase de cada opción sirve de explicación si es la correcta y de «por qué no» si no lo es.
// Para no perder el progreso guardado, agrega bloques nuevos AL FINAL de este archivo.
const SET = Sim.addSet;
const X = { x: true }; // sale solo de diagramas o fotos de clase

// ───────────────────────── CEN-11 · Modelos de despliegue ─────────────────────────
SET('DE', 'despliegue-4', 'despliegue', 'CEN-11 · lám. 6-9 · Modelos de despliegue', [
  ['Nube privada', 'Exclusiva de una única organización, con múltiples consumidores; no se ofrece al público.'],
  ['Nube pública', 'Operada por un proveedor que ofrece servicios al público en general.'],
  ['Nube híbrida', 'Combinación de dos o más nubes que siguen siendo entidades únicas pero permiten portar datos o aplicaciones.'],
  ['Nube comunitaria', 'Sirve a un propósito común de una comunidad con misión, políticas y seguridad compartidas.']
], [
  ['Modelo de despliegue íntegramente gestionado por una organización y no ofrecido al público:', 0],
  ['Modelo de despliegue que ofrece servicios al público en general:', 1],
  ['Modelo de despliegue que permite portar datos o aplicaciones entre nubes individuales:', 2],
  ['Modelo de despliegue organizado para una comunidad con necesidades comunes de cumplimiento regulatorio:', 3]
]);

SET('DE', 'despliegue-b', 'despliegue', 'CEN-11 · lám. 7, 9, 16 · foto de clase', [
  ['Nube híbrida', 'Muchas organizaciones la eligen: lo menos crítico en la pública y lo más crítico en la privada.'],
  ['Multinube', 'Servicios de más de un proveedor; evita el vendor lock-in.'],
  ['Nube comunitaria', 'La pueden administrar las organizaciones constituyentes o terceras partes; solo la recoge el NIST.'],
  ['Nube pública', 'Existe en la propia infraestructura (on premise) del proveedor.']
], [
  ['Modelo que elige una empresa para dejar sus servicios críticos en la privada y el resto en la pública:', 0],
  ['Modelo que permite optimizar rendimiento y controlar costos evitando la dependencia de un proveedor:', 1],
  ['Modelo que la mayoría de organizaciones no incluye, porque solo dividen en pública, privada e híbrida:', 2],
  ['Modelo que puede ser propiedad de una organización académica, empresa o gobierno y vive en la infraestructura del proveedor:', 3]
]);

SET('DE', 'nistterm', 'nistterm', 'CEN-11 · lám. 5 · Términos NIST', [
  ['Consumidor de la nube', 'Persona u organización que es cliente de una nube.'],
  ['Cliente', 'Máquina o aplicación de software que accede a una nube por una conexión de red.'],
  ['Proveedor de la nube', 'Organización que proporciona servicios de la nube.'],
  ['Auditor de la nube', 'Actor de la arquitectura NIST que evalúa servicios; no es uno de los tres términos de CEN-11.']
], [
  ['Término NIST para una persona u organización que usa una nube:', 0],
  ['Término NIST para una máquina o aplicación de software que accede a una nube:', 1],
  ['Término NIST para la organización que proporciona servicios de la nube:', 2]
]);

// ───────────────────────── CEN-11 · Adopción y seguridad ─────────────────────────
SET('AD', 'consideraciones', 'adoptar', 'CEN-11 · lám. 14 · Adaptar la nube', [
  ['Consideraciones económicas', 'Las oportunidades económicas y los riesgos de usar estos servicios.'],
  ['Características operacionales', 'Las características técnicas de los servicios: rendimiento (performance) y fiabilidad.'],
  ['Acuerdo de nivel de servicios', 'Los términos normales de servicio (SLA).'],
  ['Seguridad', 'Las oportunidades y riesgos de seguridad.']
], [
  ['Al adoptar la nube: las oportunidades económicas y los riesgos de usar los servicios:', 0],
  ['Al adoptar la nube: el rendimiento (performance) y la fiabilidad de los servicios:', 1],
  ['Al adoptar la nube: los términos normales de servicio:', 2],
  ['Al adoptar la nube: la protección de los datos, la privacidad y el cumplimiento (compliance):', 3]
]);

SET('AD', 'seg-claves', 'cia', 'CEN-11 · lám. 29, 33 · Seguridad', [
  ['El cliente', 'Respuesta clara de los grandes proveedores a «¿quién es responsable de los datos?».'],
  ['Los datos y las aplicaciones', 'Los dos grandes bloques en que se agrupan los activos de despliegue en la nube.'],
  ['Un enfoque basado en riesgos', 'Lo que se debe adoptar para migrar y elegir la seguridad, porque ninguna lista de controles cubre todas las circunstancias.'],
  ['El proveedor', 'Diseña el servicio específico según las preferencias del cliente, pero no es el responsable de los datos.']
], [
  ['Para los grandes proveedores, quién es el responsable de los datos llevados a la nube:', 0],
  ['Los dos grandes bloques en que se agrupan los activos de despliegue en la nube:', 1],
  ['Como ninguna lista de controles de seguridad cubre todas las circunstancias, qué se debe adoptar para migrar a la nube:', 2]
]);

SET('AD', 'organizaciones', 'secaas', 'CEN-11 · lám. 5, 26, 29, 35', [
  ['Cloud Security Alliance', 'En 2011 anunció el grupo «Consejo de Seguridad como Servicio» y clasificó los servicios de seguridad (SecaaS).'],
  ['IBM', 'Llama «Secure by design» (seguridad personalizada) a la seguridad que parte del cliente.'],
  ['NIST', 'Recomienda usar los términos consumidor de la nube, cliente y proveedor de la nube.'],
  ['Apple', 'Su plataforma iCloud revolucionó la sincronización en la nube móvil.']
], [
  ['Organización que publicó en 2011 un informe con las categorías de la Seguridad como Servicio:', 0],
  ['Empresa que llama «Secure by design» a la seguridad personalizada:', 1],
  ['Institución que recomienda los términos consumidor de la nube, cliente y proveedor:', 2],
  ['Empresa cuyo servicio de sincronización llevó la nube móvil al gran público:', 3]
]);

SET('AD', 'movil', 'movil', 'CEN-11 · lám. 24-26 · Nube móvil', [
  ['Nube móvil', 'Los datos están en la nube y el dispositivo móvil actúa como terminal de presentación.'],
  ['Sincronización', 'El asunto clave actual: usar mensajes, llamadas y contenidos desde múltiples dispositivos.'],
  ['iCloud', 'Plataforma de Apple que revolucionó la sincronización, llevando el consumo al gran público.'],
  ['HSDPA, HSUPA o HSPA+', 'Protocolos de teléfonos 3G, el mínimo de conexión que pide la nube móvil.']
], [
  ['Modelo en el que el smartphone o la tableta actúan como pantalla de datos guardados en la nube:', 0],
  ['Según la lámina, el asunto clave actual de la nube móvil:', 1],
  ['Servicio que sube un dato desde un dispositivo y lo pone al alcance de toda la familia de dispositivos Apple:', 2],
  ['Protocolos de tercera generación que menciona la lámina como requisito mínimo de conexión:', 3]
]);

// ───────────────────────── CEN-12 · La nube en organizaciones ─────────────────────────
SET('GO', 'beneficios', 'org', 'CEN-12 · lám. 4-5 · Beneficios', [
  ['Flexibilidad', 'Escalar los servicios, personalizar las aplicaciones y acceder desde cualquier lugar con Internet.'],
  ['Eficiencia', 'Lanzar las aplicaciones al mercado rápidamente, sin preocuparse por los costos de infraestructura o mantenimiento.'],
  ['Valor estratégico', 'Ventaja competitiva a través de la tecnología más innovadora disponible.'],
  ['Trabajo simplificado', 'Los CSP gestionan la infraestructura subyacente y la organización se centra en desarrollar aplicaciones.']
], [
  ['Beneficio por el que los usuarios pueden escalar los servicios, personalizar las aplicaciones y acceder desde cualquier lugar con conexión a Internet:', 0],
  ['Beneficio por el que los usuarios empresariales lanzan sus aplicaciones al mercado rápidamente, sin preocuparse por costos de infraestructura o mantenimiento:', 1],
  ['Beneficio por el que los servicios de nube dan a los negocios una ventaja competitiva con la tecnología más innovadora:', 2],
  ['Beneficio por el que los proveedores de servicios en la nube (CSP) gestionan la infraestructura subyacente:', 3]
]);

SET('GO', 'caract-org', 'org', 'CEN-12 · lám. 5-6 · La nube en organizaciones', [
  ['Autoservicio bajo demanda', 'Los proveedores ofrecen API para aprovisionar recursos nuevos o escalar los existentes cuando sea necesario.'],
  ['Amplio acceso a la red', 'Hardware físico distribuido a nivel global para aprovisionar hardware orientado a la ubicación.'],
  ['Medición del servicio', 'Métricas de uso detalladas que se usan para informar sobre los costes de uso.'],
  ['Opciones de control', 'Elegir el nivel de control con SaaS, PaaS o IaaS.']
], [
  ['Los proveedores ofrecen API a las que los usuarios acceden para aprovisionar nuevos recursos o escalar los existentes:', 0],
  ['La nube ofrece hardware físico distribuido a nivel global, que permite aprovisionar hardware orientado a la ubicación:', 1],
  ['Los proveedores de infraestructura proporcionan métricas de uso detalladas para informar sobre los costes de uso:', 2]
]);

// ───────────────────────── CEN-12 · Escalabilidad y elasticidad ─────────────────────────
SET('EE', 'elast-escal', 'elastic', 'CEN-12 · lám. 12, 17-19 · Elasticidad vs escalabilidad', [
  ['Elasticidad', 'Adaptarse a demandas cambiantes aumentando o disminuyendo los recursos de manera automática.'],
  ['Escalabilidad', 'Manejar una mayor cantidad de carga de trabajo a medida que el sistema se expande.'],
  ['Escalabilidad horizontal', 'Se logra mediante la adición de más servidores.'],
  ['Escalabilidad vertical', 'Se logra aumentando la capacidad de los servidores existentes.']
], [
  ['Capacidad de un sistema para adaptarse a las demandas cambiantes al aumentar o disminuir sus recursos de manera automática:', 0],
  ['Capacidad de un sistema para manejar una mayor cantidad de carga de trabajo a medida que se expande:', 1],
  ['Se logra mediante la adición de más servidores:', 2],
  ['Se logra aumentando la capacidad de los servidores existentes:', 3]
]);

// ───────────────────────── CEN-12 · Infraestructura como código ─────────────────────────
SET('IC', 'infra', 'iac', 'CEN-12 · lám. 23-24 · IaC', [
  ['Infraestructura mutable', 'Se puede modificar o actualizar después de suministrarse inicialmente.'],
  ['Infraestructura inmutable', 'No se puede modificar una vez suministrada; si hay que cambiarla, se reemplaza por una nueva.'],
  ['Infraestructura versionada', 'Completamente documentada mediante la ejecución de un script, gracias a la IaC.'],
  ['Infraestructura virtualizada', 'Su suministro todavía distrae a los desarrolladores de la codificación y no permite rastrear fácilmente los cambios.']
], [
  ['Infraestructura que se puede modificar o actualizar después de suministrarse inicialmente:', 0],
  ['Infraestructura que no se puede modificar una vez suministrada; si es necesario cambiarla, se reemplaza por una nueva:', 1],
  ['Lo que la IaC permite a los desarrolladores: una infraestructura completamente documentada mediante la ejecución de un script:', 2],
  ['Su suministro todavía distrae a los desarrolladores de la codificación y no ofrece una manera fácil de rastrear los cambios del entorno:', 3]
]);

SET('IC', 'iac-tools', 'iac', 'CEN-12 · lám. 25-26 · Herramientas IaC', [
  ['Terraform', 'Herramienta de IaC de código abierto creada por HashiCorp; declarativa, usa HCL.'],
  ['Ansible', 'Proyecto comunitario de código abierto patrocinado por Red Hat; libros de tácticas en YAML.'],
  ['Jenkins', 'Servidor de automatización para integración y entrega continua (CEN-14).'],
  ['Kubernetes', 'Ansible sirve para automatizar sus implementaciones; no es una herramienta de IaC.']
], [
  ['Herramienta de IaC de código abierto creada por HashiCorp, de codificación declarativa:', 0],
  ['Proyecto comunitario de código abierto patrocinado por Red Hat para automatizar el suministro, la configuración y la implementación de aplicaciones:', 1]
]);

// ───────────────────────── CEN-13 · Edge y fog ─────────────────────────
SET('ED', 'piramide', 'edge', 'CEN-13 · lám. 14 · Diagrama cloud, fog y edge', [
  ['Cloud', 'Data centers; del orden de miles (thousands).'],
  ['Fog', 'Nodos; del orden de millones (millions).'],
  ['Edge', 'Dispositivos; del orden de miles de millones (billions).'],
  ['Mist', 'Capa inventada: no aparece en el diagrama.']
], [
  ['En la pirámide de la lámina, la capa de data centers, del orden de miles:', 0],
  ['En la pirámide de la lámina, la capa de nodos, del orden de millones:', 1],
  ['En la pirámide de la lámina, la capa de dispositivos, del orden de miles de millones:', 2]
], X);

// ───────────────────────── CEN-13 · Big Data ─────────────────────────
SET('BD', 'autores', 'bd', 'CEN-13 · lám. 23-24, 30', [
  ['Adrian Merv', '«Big Data excede el alcance de los entornos de hardware de uso común y herramientas de software…».'],
  ['McKinsey Global Institute', '«Big Data se refiere a los conjuntos de datos cuyo tamaño está más allá de las capacidades de las herramientas típicas de software de bases de datos…».'],
  ['IBM', 'Además de las 3 V, considera una cuarta característica: la veracidad.'],
  ['Cisco', 'Acuñó el término fog computing en 2014; no aparece en las definiciones de Big Data.']
], [
  ['Autor de la definición: «Big Data excede el alcance de los entornos de hardware de uso común y herramientas de software para capturar, gestionar y procesar los datos dentro de un tiempo transcurrido tolerable»:', 0],
  ['Autor de la definición: «Big Data se refiere a los conjuntos de datos cuyo tamaño está más allá de las capacidades de las herramientas típicas de software de bases de datos para capturar, almacenar, gestionar y analizar»:', 1],
  ['Además del modelo de las tres V, considera una cuarta característica, la veracidad:', 2]
]);

SET('BD', 'tipos', 'tipos', 'CEN-13 · lám. 26-28 · Tipos de datos', [
  ['Datos estructurados', 'Formato o esquema fijo con campos fijos: bases relacionales, hojas de cálculo y archivos.'],
  ['Datos semiestructurados', 'Sin formato fijo, pero con etiquetas y marcadores que separan los elementos dato (XML, HTML).'],
  ['Datos no estructurados', 'Sin tipos predefinidos; se guardan como «documentos» u «objetos» sin estructura uniforme.'],
  ['Datos preestructurados', 'Categoría inventada: no aparece en la lámina.']
], [
  ['Datos con formato o esquema fijo que poseen campos fijos; son los de bases de datos relacionales, hojas de cálculo y archivos:', 0],
  ['Datos que no tienen formatos fijos, pero contienen etiquetas y otros marcadores que permiten separar los elementos dato:', 1],
  ['Datos sin tipos predefinidos que se almacenan como «documentos» u «objetos» sin estructura uniforme:', 2]
]);

SET('BD', 'cinco-v', 'vs', 'CEN-13 · lám. 32-33 · Características de Big Data', [
  ['Volumen', 'Las empresas amasan grandes volúmenes de datos, desde terabytes hasta petabytes.'],
  ['Velocidad', 'Flujos crecientes y actualizaciones frecuentes: el análisis ha de hacerse en tiempo.'],
  ['Variedad', 'Fuentes de cualquier tipo, estructuradas y no estructuradas.'],
  ['Veracidad', 'El establecimiento de la fiabilidad es un gran reto a medida que crecen la variedad y las fuentes.']
], [
  ['Las empresas amasan grandes volúmenes de datos, desde terabytes hasta petabytes:', 0],
  ['El procesamiento y análisis ha de hacerse en tiempo: cinco minutos puede ser demasiado tarde en la toma de decisiones:', 1],
  ['Los datos pueden ser estructurados y no estructurados (texto, sensores, audio, video, clics) y al analizarlos juntos se requieren nuevas técnicas:', 2],
  ['El establecimiento de la fiabilidad supone un gran reto a medida que la variedad y las fuentes de datos crecen:', 3]
]);

SET('BD', 'tres-v-diag', 'vs', 'CEN-13 · lám. 31 · Diagrama de las 3 V', [
  ['Volumen', 'En el diagrama: terabytes, registros, transacciones, tablas y archivos.'],
  ['Velocidad', 'En el diagrama: por lotes, tiempo próximo, tiempo real y flujos.'],
  ['Variedad', 'En el diagrama: estructurados, no estructurados, semiestructurados y todos los anteriores.'],
  ['Valor', 'Es la quinta característica; no está en el diagrama de las 3 V.']
], [
  ['En el diagrama de las 3 V: terabytes, registros, transacciones, tablas y archivos:', 0],
  ['En el diagrama de las 3 V: por lotes, tiempo próximo, tiempo real y flujos:', 1],
  ['En el diagrama de las 3 V: estructurados, no estructurados, semiestructurados y todos los anteriores:', 2]
], X);

SET('BD', 'arquitectura', 'bd', 'CEN-13 · lám. 34 · Arquitectura de Big Data', [
  ['Recolección (ingesta) de datos', 'Primera capa: captura los datos de las diferentes fuentes.'],
  ['Almacenamiento', 'Segunda capa de la lista de la lámina.'],
  ['Análisis de datos', 'Cuarta capa, después del procesamiento.'],
  ['Visualización de datos (resultados)', 'Etapa final: la visualización de los resultados obtenidos.']
], [
  ['Primera capa o etapa de la arquitectura de Big Data, que captura los datos de las diferentes fuentes:', 0],
  ['Etapa final de la arquitectura de Big Data:', 3]
]);

SET('BD', 'empresas', 'ciencia', 'CEN-13 · lám. 37-38 · Ciencia de los datos', [
  ['Amazon', 'Recomendación de productos y experiencias de usuario.'],
  ['Facebook', 'Recomendación de personas que podrías conocer.'],
  ['Netflix', 'Analiza qué tipo de consumidor es un usuario para convertirlo en otro a largo plazo o mantenerlo.'],
  ['Zynga', 'Analiza cómo interactúan los usuarios con sus juegos para que jueguen el máximo tiempo.']
], [
  ['Usa la ciencia de los datos para la recomendación de productos y experiencias de usuario:', 0],
  ['Uno de los ejemplos más famosos: la recomendación de personas que podrías conocer:', 1],
  ['Analiza el tipo de consumidor que es un usuario para convertirlo en un tipo distinto a largo plazo o mantenerlo como tal:', 2],
  ['Analiza cómo interactúan los usuarios con sus juegos y los modifica para que estén el máximo tiempo jugando:', 3]
]);

SET('BD', 'empresas-2', 'ciencia', 'CEN-13 · lám. 35, 37', [
  ['Google', 'Usó los enlaces, datos con mucha información, para clasificar y ordenar (rankear) las páginas.'],
  ['Walmart', 'Análisis y mejora de sus procesos de distribución.'],
  ['LinkedIn', 'Otro ejemplo de sistemas de recomendaciones y conocimientos personales.'],
  ['Twitter', 'Aparece con el volumen (12 terabytes diarios), no en la lista de ciencia de los datos.']
], [
  ['Su intuición fue apreciar que los enlaces son datos con mucha información, y los usó para clasificar y ordenar (rankear) páginas:', 0],
  ['Usa la ciencia de los datos para el análisis y la mejora de sus procesos de distribución:', 1],
  ['Otro ejemplo de sistemas de recomendaciones y conocimientos personales:', 2]
]);

// ───────────────────────── CEN-14 · Patrones de diseño ─────────────────────────
SET('PD', 'mensajeria-4', 'mensajeria', 'CEN-14 · lám. 7-9, 11 · Patrones', [
  ['Consumidores en competencia', 'Varios consumidores listos para procesar el mensaje entrante compiten por él: escalabilidad y alta disponibilidad.'],
  ['Cola de prioridad', 'Para aplicaciones con distintos SLA según planes y suscripciones: algunos mensajes se procesan antes.'],
  ['Nivelación de carga basada en cola', 'La cola guarda las solicitudes como mensajes y las envía al servicio a una velocidad controlada.'],
  ['Patrón de limitación', 'Limita el número de solicitudes que se permite ejecutar cuando la carga llega al máximo.']
], [
  ['Varios consumidores están listos para procesar el mensaje entrante y compiten por ello:', 0],
  ['Importante para aplicaciones que ofrecen diferentes SLA según planes y suscripciones; permite el procesamiento acelerado de algunos mensajes:', 1],
  ['Las solicitudes se almacenan como mensajes en una cola que actúa como almacenamiento temporal y los envía al servicio a una velocidad controlada:', 2],
  ['Ayuda a limitar el número de solicitudes que se permite ejecutar cuando la carga alcanza su nivel máximo:', 3]
]);

SET('PD', 'otros-patrones', 'patrones', 'CEN-14 · lám. 10, 12-13 · Patrones', [
  ['Patrón de reintento', 'Si el servicio va a restablecerse en un corto periodo, tiene sentido seguir intentando: resistencia a fallos transitorios.'],
  ['Patrón de interruptor de circuito', 'Si el servicio no va a restablecerse en breve, no tiene sentido seguir intentando: elimina el despilfarro de recursos.'],
  ['CQRS', 'Implementa las operaciones de lectura y escritura con interfaces diferentes.'],
  ['Consumidores en competencia', 'Es un patrón de mensajería: varios consumidores compiten por el mensaje.']
], [
  ['Si el servicio va a restablecerse en un corto periodo de tiempo, tiene sentido seguir intentando establecer la conexión:', 0],
  ['Si el servicio no va a restablecerse en breve, no tiene sentido seguir intentando la conexión, porque desperdicia recursos:', 1],
  ['Ayuda a implementar las operaciones de lectura y escritura utilizando diferentes interfaces:', 2]
]);

SET('PD', 'estados', 'patrones', 'CEN-14 · lám. 14 · Interruptor de circuito', [
  ['Open', 'Inactivo.'],
  ['Closed', 'Funciona correctamente.'],
  ['Half-Open', 'Se permite un número limitado de solicitudes.'],
  ['Paused', 'Estado inventado: no es uno de los tres de la lámina.']
], [
  ['Estado del interruptor de circuito en el que el servicio está inactivo:', 0],
  ['Estado del interruptor de circuito en el que funciona correctamente:', 1],
  ['Estado del interruptor de circuito en el que se permite un número limitado de solicitudes:', 2]
]);

// ───────────────────────── CEN-14 · DevOps ─────────────────────────
SET('DO', 'practicas', 'cicd', 'CEN-14 · lám. 25-26, 29, 33 · Prácticas', [
  ['Integración continua', 'Compila y valida el código registrado por un desarrollador a través de una serie de pasos de validación.'],
  ['Implementación continua', 'Implementa aplicaciones en preproducción y producción mediante automatización, sin pasos manuales.'],
  ['Entrega continua', 'Genera paquetes de aplicación que se pueden implementar fácilmente en cualquier entorno.'],
  ['Administración de configuración', 'Hace seguimiento de los elementos de configuración y de cómo los cambios en uno afectan a otro.']
], [
  ['Ayuda en la compilación y validación del código registrado por un desarrollador, llevándolo a través de una serie de pasos de validación:', 0],
  ['Capacidad de implementar aplicaciones en entornos de preproducción y producción a través de la automatización:', 1],
  ['Capacidad de generar paquetes de aplicaciones de una manera que se puedan implementar fácilmente en cualquier entorno:', 2],
  ['Proporciona procesos y herramientas para que cada entorno y aplicación tengan su propia configuración:', 3]
]);

SET('DO', 'practicas-2', 'cicd', 'CEN-14 · lám. 27, 31, 35 · Prácticas', [
  ['Integración continua', 'Su resultado final son los paquetes de implementación.'],
  ['Implementación continua', 'Se activa cuando la integración continua termina y comienza la canalización de versiones.'],
  ['Entrega continua', 'Integración continua más la implementación en un entorno para validaciones finales.'],
  ['Administración de configuración', 'Define las relaciones entre los elementos de configuración.']
], [
  ['Su resultado final son los paquetes de implementación que se pueden usar para implementarlos en múltiples entornos:', 0],
  ['Se activa cuando la integración continua genera los paquetes desplegables finales y comienza su propia canalización:', 1],
  ['Comprende la integración continua junto con la implementación en un entorno para validaciones finales:', 2]
]);

SET('DO', 'piramide-devops', 'devops', 'CEN-14 · lám. 23 · Diagrama DevOps', [
  ['Implementación continua', 'Cima de la pirámide: pruebas funcionales, de rendimiento, de carga y esfuerzo y de aceptación.'],
  ['Integración continua', 'Centro: compilación continua y pruebas continuas (unitarias y cobertura de código).'],
  ['Administración de configuración', 'Base: infraestructura como código, configuración de aplicaciones y administración de código fuente.'],
  ['Aprendizaje continuo', 'Lado de la pirámide: bucles de retroalimentación, innovación y mejora.']
], [
  ['En la pirámide DevOps, va con pruebas funcionales, de rendimiento, de carga y esfuerzo y de aceptación:', 0],
  ['En la pirámide DevOps, va con compilación continua y pruebas continuas (unitarias y cobertura de código):', 1],
  ['En la pirámide DevOps, va con infraestructura como código, configuración de aplicaciones y administración de código fuente:', 2],
  ['En la pirámide DevOps, el lado con bucles de retroalimentación, innovación y mejora:', 3]
], X);
