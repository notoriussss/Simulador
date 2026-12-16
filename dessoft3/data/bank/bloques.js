/* Bloques de preguntas con las MISMAS 4 opciones, seguidas, cada una con una respuesta distinta (de 2 a 4 preguntas).
   Formato en js/schema.js. Van al final para no cambiar el número de las preguntas anteriores. */
const SET = Sim.addSet;
const X = { x: true }; // sale solo de diagramas o tablas

// ---------- Arquitectura
SET('ARQ', 'definiciones-arq', 'arq', SRC_A(2, '¿Qué es la arquitectura?'), [
  ['Jerrold Grochow', 'Marco general que describe forma y estructura: componentes y cómo se ajustan.'],
  ['ISO/IEC/IEEE 42010 (2022)', 'Conceptos o propiedades fundamentales y principios de diseño y evolución.'],
  ['Bass, Clements y Kazman (2021)', 'Estructuras para razonar sobre el sistema: elementos, relaciones y propiedades.'],
  ['Kruchten (1995)', 'Propuso el modelo de vistas 4+1, no una de estas definiciones.'],
], [
  ['La arquitectura es «un marco general que describe su forma y estructura: sus componentes y la manera en la que ajustan entre sí»:', 0],
  ['La arquitectura son los conceptos o propiedades fundamentales de un sistema en su entorno y los principios que guían su diseño y evolución:', 1],
  ['La arquitectura es el conjunto de estructuras necesarias para razonar sobre el sistema: elementos, relaciones y propiedades de ambos:', 2],
]);

SET('ARQ', 'atributos', 'arq', SRC_A(4, 'Atributos de calidad'), [
  ['Rendimiento', 'Concentrar operaciones críticas en pocos componentes y reducir la comunicación.'],
  ['Seguridad', 'Capas, con los recursos más críticos en las internas.'],
  ['Disponibilidad', 'Componentes redundantes sustituibles sin detener el sistema.'],
  ['Mantenibilidad', 'Componentes pequeños, autocontenidos y fáciles de modificar.'],
], [
  ['Decisión de diseño: concentrar las operaciones críticas en pocos componentes y reducir la comunicación entre ellos.', 0],
  ['Decisión de diseño: estructura en capas, con los recursos más críticos protegidos en las capas internas.', 1],
  ['Decisión de diseño: incluir componentes redundantes que puedan sustituirse sin detener el sistema.', 2],
  ['Decisión de diseño: usar componentes pequeños y autocontenidos, fáciles de modificar.', 3],
]);

SET('ARQ', 'vistas-4', 'vistas', SRC_A(5, 'Modelo 4+1'), [
  ['Vista lógica', 'Abstracciones clave, como objetos o clases.'],
  ['Vista de procesos', 'Procesos en tiempo de ejecución y su interacción.'],
  ['Vista de desarrollo', 'Descomposición del software para su construcción.'],
  ['Vista física', 'Hardware y distribución de los componentes.'],
], [
  ['En el modelo 4+1: abstracciones clave del sistema, como objetos o clases.', 0],
  ['En el modelo 4+1: procesos en tiempo de ejecución y su interacción.', 1],
  ['En el modelo 4+1: descomposición del software para su construcción.', 2],
  ['En el modelo 4+1: hardware y distribución de los componentes en él.', 3],
]);

// ---------- Estilos arquitectónicos
SET('EST', 'cuando-usar', 'estilos', 'Diseño de la Arquitectura · lám. 7-10 · Cuándo usarlo', [
  ['Repositorio', 'Grandes volúmenes de datos compartidos y duraderos (un IDE).'],
  ['Tubería y filtro', 'Procesamiento por lotes o por transacciones (compiladores, Unix).'],
  ['En capas', 'Construir sobre sistemas existentes o repartir el desarrollo entre equipos.'],
  ['Cliente-servidor', 'Datos compartidos a los que se accede desde muchos lugares.'],
], [
  ['Cuándo usarlo: grandes volúmenes de datos compartidos y duraderos.', 0],
  ['Cuándo usarlo: procesamiento de datos por lotes o por transacciones.', 1],
  ['Cuándo usarlo: al construir sobre sistemas existentes, o cuando varios equipos se reparten el desarrollo.', 2],
  ['Cuándo usarlo: datos compartidos a los que se accede desde muchos lugares.', 3],
]);

SET('EST', 'desventajas', 'estilos', 'Diseño de la Arquitectura · lám. 7-13 · Desventajas', [
  ['Repositorio', 'Punto único de falla, cuello de botella, difícil de distribuir.'],
  ['Arquitectura en capas', 'Difícil mantener una separación limpia; cada solicitud atraviesa varias capas.'],
  ['Llamar y regresar', 'Poco adecuada para concurrencia; los cambios altos se propagan hacia abajo.'],
  ['Orientada a objetos', 'Hay que conocer la identidad del objeto; cambiar una interfaz afecta a todos.'],
], [
  ['Desventaja: punto único de falla y posible cuello de botella.', 0],
  ['Desventaja: en la práctica es difícil mantener una separación limpia.', 1],
  ['Desventaja: los cambios en los niveles altos se propagan hacia abajo.', 2],
  ['Desventaja: para invocar a un componente hay que conocer su identidad.', 3],
]);

SET('EST', 'ventajas', 'estilos', 'Diseño de la Arquitectura · lám. 8-14 · Ventajas', [
  ['Tubería y filtro', 'Se agregan etapas sin alterar las demás.'],
  ['Arquitectura en capas', 'Se sustituye una capa completa si se mantiene su interfaz.'],
  ['RPC', 'Reparte la carga con un modelo de programación familiar.'],
  ['MVC', 'Varias vistas del mismo modelo.'],
], [
  ['Ventaja: se agregan etapas sin alterar las demás.', 0],
  ['Ventaja: se puede sustituir una pieza completa si se mantiene su interfaz.', 1],
  ['Ventaja: reparte la carga de trabajo con un modelo de programación familiar para el desarrollador.', 2],
  ['Ventaja: permite varias vistas del mismo modelo.', 3],
]);

SET('EST', 'mvc-3', 'mvc', SRC_A(15, 'Responsabilidades MVC'), [
  ['Modelo', 'Comportamiento y datos del dominio.'],
  ['Vista', 'Presentación de la información al usuario.'],
  ['Controlador', 'Interpreta las acciones del usuario.'],
  ['Repositorio', 'Es otro estilo, no un componente de MVC.'],
], [
  ['Componente de MVC que gestiona la presentación de la información al usuario:', 1],
  ['Componente de MVC que responde a consultas sobre su estado y a instrucciones para cambiarlo:', 0],
  ['Componente de MVC que traduce la acción del usuario (teclado, ratón):', 2],
]);

// ---------- Gestión de proyectos
SET('GP', 'tipos-riesgo', 'riesgo', 'Gestión de Proyectos · lám. 5 · Tipos de riesgo', [
  ['Riesgos del proyecto', 'Alteran el calendario o los recursos.'],
  ['Riesgos del producto', 'Afectan la calidad o el rendimiento del software.'],
  ['Riesgos empresariales', 'Afectan a la organización que desarrolla o adquiere el software.'],
  ['Riesgos de contingencia', 'Inventado: los planes de contingencia son una salida del proceso, no un tipo.'],
], [
  ['Riesgos que alteran el calendario o los recursos del proyecto:', 0],
  ['Riesgos que afectan la calidad o el rendimiento del software a desarrollar:', 1],
  ['Riesgos que afectan a la organización que desarrolla o adquiere el software:', 2],
]);

SET('GP', 'proceso-riesgo', 'riesgo', 'Gestión de Proyectos · lám. 6 · Diagrama del proceso de gestión de riesgo', [
  ['Identificación del riesgo', 'Lista de riesgos potenciales.'],
  ['Análisis del riesgo', 'Lista de riesgos prioritarios.'],
  ['Planeación ante el riesgo', 'Planes para evitar el riesgo y de contingencia.'],
  ['Monitorización del riesgo', 'Valoración del riesgo.'],
], [
  ['Etapa del proceso de gestión de riesgo cuyo resultado es la lista de riesgos potenciales:', 0],
  ['Etapa del proceso de gestión de riesgo cuyo resultado es la lista de riesgos prioritarios:', 1],
  ['Etapa del proceso de gestión de riesgo cuyo resultado son los planes de contingencia:', 2],
  ['Etapa del proceso de gestión de riesgo cuyo resultado es la valoración del riesgo:', 3],
], X);

SET('GP', 'factores-personal', 'personal', 'Gestión de Proyectos · lám. 8 · Gestión del personal', [
  ['Consistencia', 'Trato similar para todos.'],
  ['Respeto', 'Respetar las distintas habilidades.'],
  ['Inclusión', 'Considerar todas las visiones, incluso las del personal joven.'],
  ['Honestidad', 'Ser honesto sobre el proyecto y el propio conocimiento técnico.'],
], [
  ['Todas las personas en un equipo de proyecto deben recibir un trato similar:', 0],
  ['Las personas tienen distintas habilidades y los administradores deben respetar esas diferencias:', 1],
  ['Desarrollar un ambiente laboral donde se consideren todas las visiones:', 2],
  ['Ser honesto acerca de lo que está bien y lo que está mal en el proyecto:', 3],
]);

SET('GP', 'calendarizacion', 'gestion', 'Gestión de Proyectos · lám. 12 · Diagrama de calendarización', [
  ['Identificar actividades', 'Primera; recibe requerimientos y diseño.'],
  ['Identificar dependencia entre actividades', 'Segunda.'],
  ['Estimar recursos para actividades', 'Tercera; a ella vuelve el ciclo.'],
  ['Crear gráficas de proyecto', 'Última; produce la gráfica de barras.'],
], [
  ['Actividad de la calendarización que recibe la información de requerimientos y diseño de software:', 0],
  ['Actividad de la calendarización que produce la gráfica de barras del calendario:', 3],
  ['Actividad de la calendarización a la que se regresa desde la última actividad del ciclo:', 2],
], X);

// ---------- Estimación
SET('EC', 'tecnicas', 'estimacion', 'Gestión de Proyectos · lám. 15-19 · Técnicas de estimación', [
  ['Juicio de expertos', 'Conocedores del desarrollo y del negocio; un punto o tres puntos.'],
  ['Estimación por analogía', 'Comparar con proyectos previos similares.'],
  ['Estimación por descomposición', 'Componentes y subcomponentes.'],
  ['Modelos de estimación', 'Modelos paramétricos o algorítmicos, como COCOMO II.'],
], [
  ['Entregar el levantamiento de requisitos a uno o varios conocedores del desarrollo y del negocio:', 0],
  ['Comparar el desarrollo propuesto con proyectos previos similares:', 1],
  ['Dividir el proyecto en componentes y estos en subcomponentes de mayor detalle:', 2],
  ['Usar modelos paramétricos, procedimentales o algorítmicos:', 3],
]);

SET('EC', 'cocomo-areas', 'cocomo', 'Gestión de Proyectos · lám. 20 · COCOMO II', [
  ['Composición de aplicación', 'Primeras etapas: prototipos de interfaz, madurez de la tecnología.'],
  ['Etapa temprana de diseño', 'Requisitos estabilizados y arquitectura básica.'],
  ['Etapa postarquitectónica', 'La más detallada; requisitos y arquitectura completos.'],
  ['Puntos de objeto', 'Es una unidad de tamaño, no un área de COCOMO II.'],
], [
  ['Se usa en las primeras etapas, con prototipos de interfaz y evaluación de la madurez de la tecnología:', 0],
  ['Se usa con requisitos estabilizados y arquitectura básica; considera la experiencia del equipo:', 1],
  ['El submodelo más detallado y preciso; usa estimación paramétrica:', 2],
]);

SET('EC', 'unidades', 'cocomo', 'Gestión de Proyectos · lám. 21 · Unidades de tamaño', [
  ['SLOC', 'Líneas de código fuente: unidad del COCOMO original.'],
  ['Punto de objeto', 'Cuenta pantallas, reportes y componentes adicionales.'],
  ['Punto de función', 'Mide la cantidad de funcionalidades.'],
  ['Persona-mes (PM)', 'Es la unidad del esfuerzo resultante, no del tamaño.'],
], [
  ['Unidad de tamaño del modelo COCOMO original:', 0],
  ['Medida indirecta basada en contar pantallas, reportes y componentes adicionales:', 1],
  ['Mide el tamaño en entradas, salidas, interacciones, interfaces externas y archivos:', 2],
]);

// ---------- Pruebas
SET('PR', 'tipos-prueba', 'tipos', 'Pruebas de Sistemas · lám. 6-18 · Tipos de prueba', [
  ['Pruebas de unidad', 'Métodos o clases de objetos.'],
  ['Pruebas de integración', 'Módulos o servicios trabajando en conjunto.'],
  ['Pruebas de humo', 'Funcionalidad básica tras una nueva versión.'],
  ['Pruebas de regresión', 'Lo que funcionaba sigue funcionando.'],
], [
  ['Se realizan para probar métodos o clases de objetos:', 0],
  ['Verifican que los diferentes módulos y/o servicios funcionen correctamente juntos:', 1],
  ['Verifican la funcionalidad básica y son útiles después de construir una nueva versión:', 2],
  ['Verifican que un conjunto de escenarios mantenga su correcto funcionamiento:', 3],
]);

SET('PR', 'tipos-prueba-2', 'tipos', 'Pruebas de Sistemas · lám. 10-18 · Tipos de prueba', [
  ['Pruebas de sistema', 'Acciones visibles para el usuario y salidas reconocibles por él.'],
  ['Pruebas de rendimiento', 'Respuesta bajo alta carga; fiabilidad, estabilidad y disponibilidad.'],
  ['Pruebas de aceptación', 'Requerimientos de negocio y criterios de aceptación.'],
  ['Pruebas basadas en hilos', 'Estrategia de integración para un evento del sistema.'],
], [
  ['Se enfoca en las acciones visibles para el usuario y en las salidas reconocibles por él (Pressman, 2010):', 0],
  ['Su objetivo es recolectar métricas y definir objetivos por alcanzar:', 1],
  ['Verifican que el software esté acorde a las especificaciones iniciales y criterios de aceptación:', 2],
  ['Integra un conjunto de clases para responder a un evento del sistema:', 3],
]);

SET('PR', 'aerolinea', 'tipos', 'Pruebas de Sistemas · lám. 26-31 · Identificar el tipo de prueba', [
  ['Prueba de unidad', 'Una función suelta en todos sus casos.'],
  ['Prueba de humo', 'Verificación rápida de lo básico tras una versión.'],
  ['Prueba de regresión', 'Que una corrección no rompa lo que funcionaba.'],
  ['Prueba de integración', 'Módulos que deben comunicarse bien.'],
], [
  ['Aerolínea: verificar calcular_precio_final(vuelo, tasas) para cada caso (adultos, niños, descuento).', 0],
  ['Aerolínea: nueva versión; saber rápido si se puede iniciar la app, iniciar sesión y buscar un vuelo.', 1],
  ['Aerolínea: tras corregir pagos, asegurar que la búsqueda de vuelos, que funcionaba, no se rompió.', 2],
  ['Aerolínea: la interfaz debe comunicarse bien con inventario de asientos y cálculo de tarifas.', 3],
]);

SET('AT', 'tdd-ventajas', 'tdd', 'Pruebas de Sistemas · lám. 24 · Ventajas de TDD', [
  ['Cobertura de código', 'El código se prueba a medida que se escribe.'],
  ['Pruebas de regresión', 'Se acumula un conjunto de pruebas a medida que se desarrolla.'],
  ['Depuración simplificada', 'Cuando falla una prueba, se ve dónde está el problema.'],
  ['Documentación del sistema', 'Las pruebas describen lo que debe hacer el código.'],
], [
  ['Ventaja de TDD: el código se prueba a medida que se escribe, reduciendo la probabilidad de introducir errores.', 0],
  ['Ventaja de TDD: se desarrolla un conjunto de pruebas incrementalmente a medida que se desarrolla el sistema.', 1],
  ['Ventaja de TDD: cuando falla una prueba, se hace evidente dónde está el problema.', 2],
  ['Ventaja de TDD: las pruebas describen lo que debe hacer el código.', 3],
]);

SET('AT', 'tdd-desafios', 'tdd', 'Pruebas de Sistemas · lám. 25 · Desafíos de TDD', [
  ['Curva de aprendizaje inicial', 'Cambio de mentalidad y nuevas habilidades.'],
  ['Cambio cultural', 'De «código primero» a «test-first».'],
  ['Mantenimiento de tests', 'Mantenerlos al día cuando el proyecto crece.'],
  ['Integración con sistemas existentes', 'Sistemas legados no diseñados test-first.'],
], [
  ['Desafío de TDD: escribir tests antes de codificar amerita desarrollar nuevas habilidades y prácticas.', 0],
  ['Desafío de TDD: pasar de «escribir código primero» a una mentalidad «test-first».', 1],
  ['Desafío de TDD: mantener los tests actualizados a medida que el proyecto crece.', 2],
  ['Desafío de TDD: adoptarlo en sistemas legados o proyectos en marcha.', 3],
]);
