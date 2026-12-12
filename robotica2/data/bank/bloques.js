/* Bloques de preguntas con las MISMAS 4 opciones, seguidas, cada una con una respuesta distinta (de 2 a 4 preguntas).
   Formato en js/schema.js. Van al final para no cambiar el número de las preguntas anteriores.
   Cada descripción de opción sirve de explicación si es la correcta y de «por qué no» si no lo es. */
const SET = Sim.addSet;
const X = { x: true }; // sale solo de tablas o diagramas de las láminas

// ---------- ROB-05 · Navegación
SET('NV', 'cuatro-preguntas', 'nav', 'ROB-05 · lám. 8-12 · Funciones de navegación', [
  ['¿A dónde debo ir?', 'Lo determina un humano o un planificador de misión; en general no entra en el problema de navegación.'],
  ['¿Cuál es la mejor forma de llegar?', 'Planificación de trayectorias (path planning): topológica o métrica.'],
  ['¿Dónde he estado?', 'Construcción de mapas: cartografiar el entorno y observar sus cambios.'],
  ['¿Dónde estoy?', 'Localización: relativa al entorno, topológica o absoluta.'],
], [
  ['Pregunta de la navegación que determina un humano o un planificador de misión:', 0],
  ['Pregunta de la navegación que corresponde a la planificación de trayectorias (path planning):', 1],
  ['Pregunta de la navegación que corresponde a la construcción de mapas:', 2],
  ['Pregunta de la navegación que corresponde a la localización:', 3],
]);

SET('NV', 'bloques-nav', 'nav', 'ROB-05 · lám. 19 · Bloques de la navegación', [
  ['Percepción', 'Interpretar información de los sensores de forma eficaz.'],
  ['Localización', 'Conocer la ubicación dentro del entorno.'],
  ['Procesos cognitivos', 'Decidir cómo conseguir el objetivo (planificación-navegación).'],
  ['Control del movimiento', 'Modular el movimiento de los motores para conseguir el objetivo.'],
], [
  ['Bloque de la navegación que consiste en interpretar información de los sensores de forma eficaz:', 0],
  ['Bloque de la navegación que consiste en conocer la ubicación dentro del entorno:', 1],
  ['Bloque de la navegación que consiste en decidir cómo conseguir el objetivo:', 2],
  ['Bloque de la navegación que consiste en modular el movimiento de los motores para conseguir el objetivo:', 3],
]);

// ---------- ROB-05 · Memoria espacial
SET('ME', 'funciones-memoria', 'memoria', 'ROB-05 · lám. 22 · Memoria espacial', [
  ['Atención', '¿Qué características o marcas (landmarks) debo encontrar a continuación?'],
  ['Razonamiento', '¿Puede esa superficie soportar mi peso?'],
  ['Planificación de trayectorias', '¿Cuál es la mejor forma de atravesar este espacio?'],
  ['Recolección de información', '¿Cómo luce este lugar? ¿Lo he visto antes? ¿Algo ha cambiado?'],
], [
  ['Función de la memoria espacial: «¿qué marcas debo encontrar a continuación?»:', 0],
  ['Función de la memoria espacial: «¿puede esa superficie soportar mi peso?»:', 1],
  ['Función de la memoria espacial: «¿cuál es la mejor forma de atravesar este espacio?»:', 2],
  ['Función de la memoria espacial: «¿lo he visto antes? ¿algo ha cambiado desde la última vez?»:', 3],
]);

SET('ME', 'marcas', 'memoria', 'ROB-05 · lám. 29-31 · Landmarks y gateways', [
  ['Landmark', 'Características de interés perceptualmente distintivas sobre un objeto o lugar.'],
  ['Gateway', 'Oportunidad donde el robot puede cambiar su dirección.'],
  ['Marca artificial', 'Características agregadas a un objeto para soportar su reconocimiento.'],
  ['Marca natural', 'Características existentes, no diseñadas expresamente para la actividad sensorial.'],
], [
  ['Si se encuentra en el mundo y en el mapa, el robot se localiza en él (p. ej., una puerta roja):', 0],
  ['Oportunidad donde el robot puede cambiar su dirección:', 1],
  ['Conjunto de características agregadas a un objeto para soportar su reconocimiento:', 2],
  ['Configuración de características existentes seleccionadas para el reconocimiento, pero no diseñadas para ello:', 3],
]);

// ---------- ROB-05 · Planificación métrica
SET('PM', 'cspace', 'metrica', 'ROB-05 · lám. 43-47 · Espacio de configuración', [
  ['Grafos de visibilidad', 'Segmentos entre vértices visibles; se elige el camino de longitud menor.'],
  ['Meadow maps', 'El espacio libre se transforma en polígonos convexos.'],
  ['Grafos de Voronoi', 'Líneas equidistantes de todos los puntos.'],
  ['Quadtrees', 'Celdas grandes que se parten en cuatro si contienen un objeto.'],
], [
  ['Se trazan segmentos desde los vértices de los obstáculos hasta los vértices visibles y se elige el camino más corto:', 0],
  ['Se transforma el espacio libre en polígonos convexos:', 1],
  ['Se genera una línea equidistante de todos los puntos:', 2],
  ['Se parte una celda en cuatro si se encuentra un objeto dentro, hasta un tamaño mínimo:', 3],
]);

SET('PM', 'cspace-2', 'metrica', 'ROB-05 · lám. 46-50 · Espacio de configuración', [
  ['Rejillas regulares', 'Celdas iguales; las ocupadas se marcan y el centro es un nodo con 4 u 8 conexiones.'],
  ['Quadtrees', 'Evitan el desperdicio de espacio de las rejillas regulares.'],
  ['Descomposición en celdas exactas', 'Regiones conectadas (celdas) y un grafo de conectividad.'],
  ['Meadow maps', 'Primer paso: incrementar los objetos por el tamaño del robot.'],
], [
  ['El centro de cada celda se transforma en un nodo y se consideran 4 u 8 conexiones:', 0],
  ['Se usan para evitar el desperdicio de espacio y mantener la memoria y el cómputo manejables:', 1],
  ['Se determina qué celdas son adyacentes y se construye un grafo de conectividad:', 2],
  ['Su primer paso es incrementar el tamaño de todos los objetos por el tamaño del robot:', 3],
]);

// ---------- ROB-05 · Localización y evitación
SET('LO', 'tecnicas-loc', 'loc', 'ROB-05 · lám. 54-64 · Técnicas de localización', [
  ['Odometría', 'Acumulación de desplazamientos medidos con el giro de las ruedas.'],
  ['Basada en balizas', 'Posiciones conocidas de balizas y triangulación.'],
  ['Basada en marcas', 'Propiedades geométricas de una marca para corregir la posición.'],
  ['Basada en el camino', 'La ruta está marcada explícitamente sobre el entorno.'],
], [
  ['La posición más la postura actual es la acumulación de desplazamientos (integración de camino):', 0],
  ['Usa las posiciones conocidas de diferentes elementos del entorno y el algoritmo de triangulación:', 1],
  ['Entre una y otra solo se usa la fase de actualización; al detectarla, se corrige la posición:', 2],
  ['Usa rieles enterrados, pintura que refleja en el ultravioleta o marcas magnéticas:', 3],
]);

SET('LO', 'bug', 'loc', 'ROB-05 · lám. 71-73 · Evitación de obstáculos', [
  ['Bug1', 'Circunnavegación completa; abandona en el leave point, el más cercano al objetivo.'],
  ['Bug2', 'Sigue el contorno a izquierda o a derecha y abandona al cortar la M-line.'],
  ['VFH', 'Histograma de Campo de Vectores.'],
  ['Camino de burbujas', 'Bubble band, otro algoritmo de la lista.'],
], [
  ['Sigue el contorno de cada obstáculo desde el hit point con circunnavegación completa:', 0],
  ['Abandona el seguimiento del obstáculo cuando corta la M-line (start → goal):', 1],
]);

// ---------- ROB-06 · Historia y definiciones
SET('RI', 'cronologia', 'historia', 'ROB-06 · lám. 8 · Cronología', [
  ['1948', 'Goertz desarrolla un manipulador maestro-esclavo: teleoperación.'],
  ['1952', 'El M.I.T. desarrolla una máquina prototipo de control numérico.'],
  ['1959', 'Se instala un robot Unimate en General Motors.'],
  ['1976', 'Se introduce el robot PUMA en tareas de montaje.'],
], [
  ['Aparece el concepto de teleoperación con el manipulador maestro-esclavo de Goertz:', 0],
  ['El M.I.T. desarrolla una máquina prototipo de control numérico:', 1],
  ['Se instala un robot Unimate en una fábrica de General Motors:', 2],
  ['Se introduce el robot PUMA (Máquina Programable para el Ensamblaje):', 3],
]);

SET('RI', 'fuentes-def', 'defs', 'ROB-06 · lám. 10, 13 · Definiciones de robot', [
  ['Enciclopedia Británica', 'Sustituye el esfuerzo humano sin necesitar apariencia humana.'],
  ['Diccionario Merriam-Webster', 'Se asemeja a los humanos y anda y habla; mecanismo guiado por control automático.'],
  ['Real Academia Española', 'Máquina o ingenio electrónico programable, capaz de manipular objetos.'],
  ['ISO 8373', 'Manipulador de 3 o más ejes, con control automático, multiaplicación, móvil o no.'],
], [
  ['Máquina operada automáticamente que sustituye el esfuerzo de los humanos, aunque no tenga apariencia humana:', 0],
  ['Máquina que se asemeja a los humanos y desarrolla tareas complejas como andar y hablar:', 1],
  ['Máquina o ingenio electrónico programable, capaz de manipular objetos y realizar operaciones antes reservadas a personas:', 2],
  ['Manipulador de 3 o más ejes, con control automático, multiaplicación, destinado a la automatización industrial:', 3],
]);

SET('RI', 'otros-robots', 'defs', 'ROB-06 · lám. 14-15 · Otros tipos de robot', [
  ['Robot de servicio', 'Servicios útiles a humanos y equipos, excluida la manufactura (IFR).'],
  ['Robot doméstico o personal', 'Lo usan humanos sin formación técnica como ayudante o colaborador.'],
  ['Telerobot', 'Su tarea se monitoriza y reprograma a distancia.'],
  ['Cobot', 'Manipula objetos en colaboración física con el humano.'],
], [
  ['Opera de manera semi o totalmente autónoma para realizar servicios útiles, excluidas las operaciones de manufactura:', 0],
  ['Destinado a humanos sin formación técnica específica, como ayudante en sus quehaceres diarios:', 1],
  ['Su tarea puede ser monitorizada y reprogramada a distancia por un humano:', 2],
  ['Dispositivo robótico que manipula objetos en colaboración física con él:', 3],
]);

SET('RI', 'tipo-control', 'clasif', 'ROB-06 · lám. 19 · Según el tipo de control', [
  ['Secuencia controlada', 'Los movimientos se realizan en un orden determinado.'],
  ['Trayectoria operada/continua', 'Opera según las especificaciones de trayectoria requeridas.'],
  ['Adaptativo', 'Control sensorial, adaptativo o por aprendizaje.'],
  ['Teleoperado', 'Operado en modo remoto por un operador humano.'],
], [
  ['Los movimientos se realizan en un orden determinado:', 0],
  ['Opera de acuerdo a las especificaciones de trayectoria requeridas para alcanzar la posición:', 1],
  ['Sus parámetros de control se ajustan a partir de condiciones detectadas durante el proceso:', 2],
  ['El robot es operado en modo remoto por un operador humano:', 3],
]);

// ---------- ROB-06 · Estructura mecánica
SET('EM', 'config-letras', 'config', 'ROB-06 · lám. 39-45 · Configuraciones', [
  ['Cartesiano', 'PPP: 3 prismáticas; volumen cúbico.'],
  ['Cilíndrico', 'RPP: 1 rotación y 2 prismáticas.'],
  ['Esférico o polar', 'RRP: 2 rotaciones y 1 prismática.'],
  ['Angular o antropomorfo', 'RRR: 3 rotaciones.'],
], [
  ['Configuración de 3 articulaciones prismáticas (PPP):', 0],
  ['Configuración de 1 articulación de rotación y 2 prismáticas (RPP):', 1],
  ['Configuración de 2 articulaciones de rotación y 1 prismática (RRP):', 2],
  ['Configuración de 3 articulaciones de rotación (RRR):', 3],
]);

SET('EM', 'config-apps', 'config', 'ROB-06 · lám. 39-49 · Configuraciones', [
  ['Cartesiano', 'Aplicaciones: paletizado y alimentación de máquinas; geometría sencilla.'],
  ['Cilíndrico', 'Para trabajo con varias máquinas alimentadas por el robot en posición central.'],
  ['SCARA', 'Para ensamblaje y pick-and-place.'],
  ['Paralelo', 'Volumen de casquete esférico, gran rigidez y grandes aceleraciones.'],
], [
  ['Configuración con volumen de trabajo cúbico y geometría sencilla para el sistema de control:', 0],
  ['Configuración para trabajar con varias máquinas alimentadas por el robot en posición central:', 1],
  ['Configuración de ejes paralelos para ensamblaje y «pick-and-place»:', 2],
  ['Estructura con volumen de trabajo de tipo casquete esférico y grandes aceleraciones:', 3],
]);

SET('EM', 'precision', 'precision', 'ROB-06 · lám. 53 · Resolución, precisión y repetibilidad', [
  ['Resolución espacial', 'Incremento más pequeño de movimiento en que el robot divide su volumen de trabajo.'],
  ['Precisión', 'Distancia entre la posición especificada y la real del actuador terminal.'],
  ['Repetibilidad', 'Capacidad de regresar al punto programado las veces necesarias.'],
  ['Capacidad de carga', 'Es otra prestación, no definida en la lámina 53.'],
], [
  ['Se define como el incremento más pequeño de movimiento en que el robot puede dividir su volumen de trabajo:', 0],
  ['Mide la distancia entre la posición especificada y la posición real del actuador terminal:', 1],
  ['Capacidad del robot de regresar al punto programado las veces que sean necesarias:', 2],
]);

SET('EM', 'anatomia-4', 'anatomia', 'ROB-06 · lám. 21 · Analogía con el brazo humano', [
  ['Accionadores', 'Equivalen a los músculos.'],
  ['Sensores', 'Equivalen a los sentidos.'],
  ['Control', 'Equivale al cerebro.'],
  ['Transmisiones', 'Equivalen a los tendones.'],
], [
  ['En la analogía con el brazo humano, equivalen a los músculos:', 0],
  ['En la analogía con el brazo humano, equivalen a los sentidos:', 1],
  ['En la analogía con el brazo humano, equivale al cerebro:', 2],
  ['En la analogía con el brazo humano, equivalen a los tendones:', 3],
]);

// ---------- ROB-06 · Actuadores
SET('AC', 'tabla-act', 'actuadores', 'ROB-06 · lám. 82 · Tabla resumen de actuadores', [
  ['Neumático', 'Aire a presión (5-10 bar); baratos, sencillos, robustos; ruidosos y de mala precisión.'],
  ['Hidráulico', 'Aceite mineral (50-100 bar); alta relación potencia-peso; difícil mantenimiento y fugas.'],
  ['Eléctrico', 'Corriente eléctrica; precisos, fiables, silenciosos; potencia limitada.'],
  ['Músculo McKibben', 'Es un músculo artificial; no es una columna de la tabla.'],
], [
  ['En la tabla resumen, desventajas: dificultad de control continuo, instalación especial, ruidoso y mala precisión:', 0],
  ['En la tabla resumen, ventajas: alta relación potencia-peso, autolubricantes, alta capacidad de carga y estabilidad frente a cargas:', 1],
  ['En la tabla resumen, ventajas: precisos, rápidos, fiables, baratos, fácil control, sencilla instalación y silenciosos:', 2],
], X);

SET('AC', 'motores', 'electrico', 'ROB-06 · lám. 72-76 · Actuadores eléctricos', [
  ['Motor de CC con escobillas', 'Inductor en el estator, inducido en el rotor; escobillas de grafito sobre el colector.'],
  ['Motor sin escobillas', 'La corriente circula por el estator; imán permanente en el rotor.'],
  ['Motor síncrono', 'Velocidad dependiente de la frecuencia de la tensión en el inducido.'],
  ['Motor paso a paso', 'Giro discreto según el tren de pulsos.'],
], [
  ['El inducido recibe la corriente a través del colector, en el que se apoyan unas escobillas de grafito:', 0],
  ['La corriente circula por el estator y hay un imán permanente en el rotor:', 1],
  ['Su velocidad de giro depende de la frecuencia de la tensión en el inducido:', 2],
  ['El giro se produce de forma discreta, según el tren de pulsos con que se alimenta:', 3],
]);

SET('AC', 'paso', 'electrico', 'ROB-06 · lám. 76-78 · Motores paso a paso', [
  ['De imanes permanentes', 'El rotor tiene una polarización magnética constante.'],
  ['De reluctancia variable', 'Rotor ferromagnético con menos polos que el estator.'],
  ['Híbridos', 'Muchos dientes en rotor y estator, con separación ligeramente distinta.'],
  ['Asíncronos', 'Son motores de corriente alterna, no paso a paso.'],
], [
  ['Motor paso a paso cuyo rotor posee una polarización magnética constante:', 0],
  ['Motor paso a paso con rotor ferromagnético que tiene menos polos que el estator:', 1],
  ['Motor paso a paso que aumenta el número de polos con muchos dientes en el rotor y el estator:', 2],
]);

// ---------- ROB-06 · Transmisiones y reductores
SET('TR', 'transmisiones', 'transmision', 'ROB-06 · lám. 88-91 · Transmisiones', [
  ['Correas', 'Suaves y silenciosas, bajo mantenimiento; potencias moderadas y peligro de deslizamiento.'],
  ['Cadenas', 'Sin peligro de deslizamiento, pero ruidosas.'],
  ['Cables', 'Mayores distancias entre centros; poca potencia y peligro de deslizamiento.'],
  ['Engranajes', 'Transmiten movimiento rotacional, varían la velocidad y cambian la dirección.'],
], [
  ['Funcionamiento suave y silencioso y bajo coste de mantenimiento, pero con peligro de deslizamiento:', 0],
  ['No existe peligro de deslizamiento; su desventaja es el ruido:', 1],
  ['Permiten mayores distancias entre centros, con pequeña capacidad de transmisión de potencia:', 2],
  ['Se clasifican en ejes paralelos, ejes que se interceptan y ejes cruzados:', 3],
]);

SET('TR', 'reductores', 'transmision', 'ROB-06 · lám. 98-103 · Reductores', [
  ['Reductor armónico', 'Ejes alineados; generador elíptico, correa flexible y correa exterior dentada rígida.'],
  ['Ciclo-reductor', 'Disco de curvas excéntrico con huecos donde se insertan pernos.'],
  ['Accionamiento directo', 'El eje del actuador se conecta a la articulación sin reductor.'],
  ['Cremallera y piñón', 'Convierte el movimiento circular en lineal o viceversa.'],
], [
  ['Compuesto por un generador elíptico interior, una correa flexible y una correa exterior dentada rígida:', 0],
  ['Emplea un disco de curvas excéntrico con huecos en los que se insertan pernos solidarios al eje de la articulación:', 1],
  ['Elimina el reductor; generalmente se da en robots de tipo SCARA:', 2],
  ['Tren de engranajes que convierte el movimiento circular en lineal o viceversa:', 3],
]);

// ---------- ROB-06 · Sensores
SET('SN', 'clasif-sensores', 'sensores', 'ROB-06 · lám. 116-119 · Sensores', [
  ['Propioceptivos', 'Informan del estado interno del manipulador; en la propia estructura.'],
  ['Exteroceptivos', 'Informan del estado del entorno; fuera o sobre la estructura.'],
  ['Activos', 'Generan señal sin fuente externa; toman energía del estímulo.'],
  ['Pasivos', 'Requieren fuente externa o excitación; p. ej., impedancia variable.'],
], [
  ['Informan de la posición y velocidad relativas en las articulaciones del manipulador:', 0],
  ['Informan de distancias a los objetos, intensidad de la luz ambiente o temperatura:', 1],
  ['Toman energía del estímulo y suelen producir señales de baja potencia que requieren amplificación:', 2],
  ['Requieren una fuente de energía externa o una señal de excitación para funcionar:', 3],
]);

SET('SN', 'descriptores-1', 'descriptores', 'ROB-06 · lám. 120-121 · Descriptores de sensores', [
  ['Rango', 'Valores mínimo y máximo de entrada y salida.'],
  ['Resolución', 'La cantidad más pequeña de incremento que puede ser determinada.'],
  ['Sensibilidad', 'Razón de cambio de la salida frente a cambios de la entrada.'],
  ['Estabilidad', 'Misma salida mientras la entrada permanece constante.'],
], [
  ['Valores mínimos y máximo para las variables de entrada y salida:', 0],
  ['La cantidad más pequeña de incremento que puede ser determinada:', 1],
  ['Razón de cambio de la salida frente a cambios de la entrada:', 2],
  ['Posibilidad de mostrar una misma salida en un rango en que la entrada permanece constante:', 3],
]);

SET('SN', 'descriptores-2', 'descriptores', 'ROB-06 · lám. 120 · Descriptores de sensores', [
  ['Exactitud', 'Mayor desviación respecto a una entrada conocida; en porcentaje.'],
  ['Error', 'Diferencia entre el valor real y el medido.'],
  ['Repetitividad', 'Reproducir una lectura con una precisión dada.'],
  ['Reproducibilidad', 'Lo mismo que la repetitividad, pero bajo condiciones diferentes.'],
], [
  ['Desviación de la lectura respecto a una entrada conocida; se suele representar en porcentaje:', 0],
  ['Diferencia entre el valor real y el medido:', 1],
  ['Capacidad de reproducir una lectura con una precisión dada:', 2],
  ['Mismo significado que repetitividad, pero bajo condiciones diferentes:', 3],
]);

SET('SN', 'angulares', 'desplazamiento', 'ROB-06 · lám. 126-132 · Sensores de desplazamiento', [
  ['Resolver', 'Bobina en el eje con portadora de 400 Hz y dos bobinas fijas; varía con el seno del ángulo.'],
  ['Sincro', 'Tres bobinas fijas en estrella desfasadas 120°.'],
  ['LVTD', 'Transformador diferencial: desplazamientos lineales por inducción entre bobinas.'],
  ['Encoder óptico', 'Disco transparente con marcas opacas, fuente de luz y fotorreceptor.'],
], [
  ['Una bobina solidaria al eje, excitada con una portadora, y dos bobinas fijas a su alrededor:', 0],
  ['Secundario formado por tres bobinas fijas en estrella desfasadas 120°:', 1],
  ['Mide desplazamientos lineales precisos basándose en la inducción entre bobinas:', 2],
  ['Disco transparente acoplado al eje con marcas opacas radiales, una fuente de luz y un fotorreceptor:', 3],
]);

// ---------- ROB-06 · Implantación y seguridad
SET('IM', 'automatizacion-3', 'automatizacion', 'ROB-06 · lám. 141 · Automatización', [
  ['Automatización fija', 'Volumen de producción muy alto; equipos especializados.'],
  ['Automatización programable', 'Volumen bajo y diversidad de productos; por lotes.'],
  ['Automatización flexible', 'Rango medio; varios productos simultáneamente.'],
  ['Automatización adaptativa', 'Inventada: «adaptativo» es un tipo de control del robot.'],
], [
  ['Se usa cuando el volumen de producción es muy alto:', 0],
  ['Se emplea cuando el volumen de producción es relativamente bajo y la producción se obtiene por lotes:', 1],
  ['Es más adecuada para el rango medio de producción y obtiene varios productos simultáneamente:', 2],
]);

SET('IM', 'normas', 'seguridad', 'ROB-06 · lám. 13, 152 · Normativas', [
  ['ISO 10218:1992', 'Normativa internacional de seguridad de robots.'],
  ['ANSI/RIA R15.06-1992', 'Normativa americana de seguridad de robots.'],
  ['EN 775', 'Normativa europea (y UNE-EN 775 la española).'],
  ['ISO 8373', 'Define el robot industrial manipulador.'],
], [
  ['Normativa internacional de seguridad de robots:', 0],
  ['Normativa americana de seguridad de robots:', 1],
  ['Normativa europea de seguridad de robots:', 2],
  ['Norma que define al robot industrial como manipulador de 3 o más ejes:', 3],
]);

SET('IM', 'riesgos', 'seguridad', 'ROB-06 · lám. 151 · Seguridad', [
  ['Riesgo de colisión hombre-máquina', 'Golpes por el movimiento del robot o de la pieza que maneja.'],
  ['Riesgo de proyección', 'Piezas o sustancias que el robot deja caer o proyecta.'],
  ['Riesgo de aplastamiento', 'Quedar atrapado entre el robot y un elemento fijo.'],
  ['Riesgo de vuelco', 'Inventado: no está en la lámina.'],
], [
  ['Golpes debidos al movimiento del robot, del propio brazo o de una pieza que maneja:', 0],
  ['Los operarios pueden ser alcanzados por piezas o sustancias que el robot deje caer:', 1],
  ['Los trabajadores pueden quedar atrapados entre el robot y algún elemento fijo:', 2],
]);

// ---------- ROB-07 · Control y programación
SET('CP', 'lazos', 'control', 'ROB-07 · lám. 8, 12-14 · Control', [
  ['Controlador a lazo abierto', 'Usa solo el estado actual y su modelo; no monitorea la salida.'],
  ['Controlador a lazo cerrado', 'Usa realimentación de la salida medida con sensores.'],
  ['Actuador no-servo', 'Lazo abierto, limitado por paradas predeterminadas.'],
  ['Servocontrolador', 'Controla la posición y velocidad de una articulación.'],
], [
  ['Calcula sus entradas usando solamente el estado actual y su modelo del sistema:', 0],
  ['Las salidas, medidas con sensores y procesadas, se usan como entrada al proceso:', 1],
  ['Su movimiento está limitado por paradas predeterminadas, usualmente mecánicas:', 2],
  ['Asociado a cada articulación, controla su posición y velocidad:', 3],
]);

SET('CP', 'niveles-lenguajes', 'programacion', 'ROB-07 · lám. 18 · Programación textual', [
  ['Nivel de articulación', 'ARMBasic, MAL.'],
  ['Nivel robot', 'AL, VAL, AML.'],
  ['Nivel objeto', 'LAMA, AUTOPASS.'],
  ['Nivel tarea', 'Último nivel de la lista, sin lenguajes de ejemplo.'],
], [
  ['Nivel de programación textual de ARMBasic y MAL:', 0],
  ['Nivel de programación textual de AL, VAL y AML:', 1],
  ['Nivel de programación textual de LAMA y AUTOPASS:', 2],
]);

SET('CP', 'modos-prog', 'programacion', 'ROB-07 · lám. 16, 19 · Programación', [
  ['Programación on-line', 'Usa el propio robot y el entorno real; forma tradicional.'],
  ['Programación off-line', 'Simula los movimientos con un modelo del robot, sin disponer de él.'],
  ['Aprendizaje activo', 'Guiado con un control de aprendizaje o paleta.'],
  ['Aprendizaje pasivo', 'El programador mueve físicamente el robot o una maqueta.'],
], [
  ['Durante el desarrollo del programa se usa el propio robot; es la forma tradicional:', 0],
  ['Permite desarrollar los programas sin disponer del robot, usando herramientas de simulación:', 1],
  ['Programación por guiado en la que se utiliza un control de aprendizaje o paleta:', 2],
  ['Programación por guiado en la que el programador mueve físicamente el robot:', 3],
]);

SET('CP', 'sintaxis', 'programacion', 'ROB-07 · lám. 20-21 · Lenguajes de programación', [
  ['Secuenciadores de instrucciones', 'Secuencias de posicionamiento y acciones diversas.'],
  ['Extensiones de lenguajes tradicionales', 'Librerías que añaden funcionalidades a lenguajes tradicionales.'],
  ['Lenguajes específicos para robots', 'Los proporciona el fabricante para un robot.'],
  ['Orientados a la tarea', 'Se indica la tarea sin especificar cómo.'],
], [
  ['Permiten ejecutar una secuencia de instrucciones de posicionamiento y acciones diversas:', 0],
  ['Añaden funcionalidades a los lenguajes de programación tradicionales:', 1],
  ['Los proporcionan los propios fabricantes para un determinado robot:', 2],
  ['Se le indica al robot la tarea a desarrollar sin especificar cómo:', 3],
]);
