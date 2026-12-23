# Apps

Una app es una tarea que ejecutas una y otra vez: rellenas un formulario corto, pulsas Ejecutar, y un agente hace el trabajo y te devuelve el resultado, en una vista pensada para ello (páginas por las que puedes navegar y actuar, con mapas, gráficos, imágenes y videos) o como una tarjeta y tablas.

Este tema cubre:

- las apps listas para usar y cómo ejecutar una, con las claves que necesita una app;
- cómo hacer que un agente ejecute una app por ti en cualquier sesión;
- cómo crear las tuyas (pasos, una vista, sus propios archivos, datos, memoria, una pantalla);
- cómo compartir una (una clave de API, otros agentes, una página pública, filas de un CSV) y cómo pasarla como archivo;
- las apps web, que tienen sus propias páginas.

Los servicios a los que se conectan los agentes están junto a las apps: consulta [Apps conectadas, claves y herramientas](/guide/connections).

![Apps: las tuyas y las listas para usar, que vienen instaladas](images/apps.webp)

La aplicación completa de Tauri para macOS también ejecuta tus aplicaciones web y vistas previas de desarrollo en este Mac.

## Qué es una app

Una app es una pequeña herramienta para un trabajo concreto que te ayuda a ver y encontrar información: respondes unas pocas preguntas, sus pasos buscan datos y los elaboran, y la respuesta se muestra en una vista pensada para ello (mapas, gráficos, tablas, tarjetas). Las apps son pequeñas a propósito: cada una responde bien a un tipo de pregunta, en lugar de ser un programa grande.

Puedes usar una app de dos maneras:

- Ábrela en la página Apps y rellena su formulario.
- Pide lo que hace en cualquier sesión, y el agente la ejecuta por ti ahí mismo.

Una app contiene todo lo que necesita una tarea, salvo los detalles que cambian cada vez:

- **El formulario**: las preguntas que alguien responde antes de cada ejecución (“¿A dónde?”, “Cuántos días”).
- **La tarea**: lo que se le pide al agente, con las respuestas incorporadas.
- **La respuesta**: los campos del resultado (un resumen, una lista, una tabla) que el agente rellena al terminar. Una app sin campos de respuesta devuelve en su lugar la respuesta del agente.
- **Quién lo hace**: el agente, su modelo o nivel, su modo y las herramientas que puede usar.

Cada vez que envías el formulario, Hydor empieza una **ejecución**. Puede realizar una sola tarea o seguir varios pasos. Algunas ejecuciones se ponen en pausa hasta que respondas o des tu aprobación. Cuando el resultado esté listo, puedes pedir cambios en la misma ejecución.

Abre la página Apps desde el icono **Apps** de la barra de iconos, o ve a [/apps](/apps). En un teléfono la barra lateral es un panel desplegable: ábrelo primero. También puedes encontrar cualquier app, tuya o lista para usar, escribiendo su nombre en el cuadro de búsqueda (Ctrl+K, ⌘K en Mac).

## Cómo orientarte en la página Apps

En la computadora, la columna **Biblioteca** junto a la barra de iconos muestra la sección actual y el número de apps. Arriba, **Nueva app** abre el menú de creación. Usa **Ocultar barra lateral** o **Mostrar barra lateral** (Ctrl+B) para ocultar o recuperar la columna.

![La página Apps: la columna de lugares a la izquierda, el cuadro de búsqueda y tus propias apps a la derecha](images/apps-places.webp)

**Nueva app** tiene un menú:

- **Elegir qué crear**
- **Descríbela a un agente**
- **Empezar desde cero**
- **Instalar desde un archivo**

Los lugares de la columna:

- **Todas las apps**: la página entera, como se describe más abajo.
- **Favoritas** muestra las apps fijadas, **Recientes** las que ejecutaste hace poco y **Tus propias apps** las que creaste o añadiste. Las tres secciones se ven incluso vacías.
- En **Categorías** ves cuántas apps hay en cada categoría. Elige **Investigación**, **Compras** u otra categoría para ver juntas tus apps y las que vienen listas para usar.
- **Apps web**: las apps web que creaste o añadiste ([Una app web en palabras sencillas](#a-web-app-in-plain-words)).
- **Apps conectadas**, tras una línea: los servicios que puede usar cualquier agente, conectados una sola vez, con las claves que usan ([Abrir Apps conectadas](/guide/connections#open-connected-apps)). Su fila las cuenta.

El lugar está en la dirección, así que un enlace lo abre:

- `/apps`, `/apps?place=pinned`, `/apps?place=recent`, `/apps?place=own`
- `/apps?kind=Research`
- `/apps?place=web`
- `/apps/connected`

En el teléfono o en una ventana estrecha, usa el menú debajo de **Apps** para cambiar entre las mismas secciones, incluidas **Apps web** y **Apps conectadas**. **Nueva app** sigue arriba.

**Todas las apps**, de arriba abajo (los demás lugares muestran solo su parte, bajo la misma fila):

- Busca en la sección actual por tarea, nombre, categoría, pregunta, campo del resultado o título de página. Al cambiar de sección se borra la búsqueda. En **Todas las apps**, la búsqueda abarca toda la biblioteca.
  - Cada palabra que escribas debe encajar en algún sitio, y un plural encuentra su singular: “recetas” encuentra una app de recetas.
  - Busca entre las tuyas, las listas para usar, las que desinstalaste y los bloques de construcción, con la mejor coincidencia primero.
  - Enter abre la primera; Esc vacía el cuadro.
- **Favoritas** aparece primero. Pulsa **Usar** para abrir el formulario o la página de una app. La chincheta de la esquina superior derecha de la tarjeta te permite añadirla a tus favoritas o quitarla.
  - **Fijar arriba**, en el menú **Más** (⋯) de la tarjeta de una app o en el menú **Más** de su propia página, la pone aquí, y **Dejar de fijar** ahí mismo la quita.
  - Arrastra un mosaico para moverlo (en un teléfono, mantenlo pulsado primero), o usa el **Más** (⋯) del mosaico: **Dejar de fijar**, **Mover a la izquierda** y **Mover a la derecha**.
  - Hasta 12 apps; la app las conserva, así que todos los dispositivos muestran las mismas.
- **Recientes**: las apps que ejecutaste hace poco, cada una una sola vez, la más reciente primero (hasta 8).
  - Cuenta las ejecuciones desde su formulario, desde su propia página o pantalla, o ejecutadas por ti por un agente en un chat.
  - Cada tarjeta dice qué se le pidió por última vez, cómo va esa ejecución y cuándo.
  - Sus botones: **Abrir el resultado** (una app con vista propia se abre en su página), **Responder** mientras espera por ti, **Seguirla** mientras trabaja, o **Abrir la ejecución** cuando falló o se detuvo; y **Ejecutar de nuevo**, que abre su formulario rellenado con las mismas respuestas.
  - **Últimas ejecuciones**, junto al título, despliega tus últimas ejecuciones (hasta seis) como una lista. Antes de que uses una app, son la parte, con ese nombre.
  - Las ejecuciones desde filas de un CSV y desde páginas públicas no aparecen en esa lista, sino bajo su propia app. Tampoco las de una app que se abre en su propia página (Explore), que muestra allí las últimas.
- **Empezar con** ofrece hasta cuatro apps instaladas antes de la primera ejecución, como **Perspectiva del clima** y **Planificador de viajes**. Las apps fijadas se quedan en **Favoritas**. **Más información** abre [Qué es una app](#what-an-app-is).
- En **Tus propias apps** aparecen las apps que creaste o instalaste desde un archivo. También puedes [elegir qué crear](#choose-what-to-make). Si tienes cuatro apps propias o más, usa el botón junto al título para ordenarlas por **Más usadas**, **De la A a la Z** o **Más reciente**. Este dispositivo recuerda tu elección.
- Las apps listas para usar se agrupan según lo que quieras hacer, por ejemplo, **Planificar un viaje o una excursión**. Usa las categorías de la biblioteca para filtrar la lista. Cada tarjeta muestra una vista previa de las páginas que puedes abrir en el resultado.

Todas las tarjetas, también las tuyas, tienen el mismo tamaño. Muestra:

- su icono, su nombre y lo que hace;
- pequeñas marcas (apunta a una para ver sus palabras): su respuesta se abre en una vista propia, con mapas, gráficos y tablas; funciona en chats, así que puedes pedir lo que hace en cualquier sesión y el agente la ejecuta ahí; necesita una clave que la app aún no tiene; **Pública** cuando su página pública está abierta;
- **No instalada** o **Bloque de construcción** cuando corresponda, y cuándo se ejecutó por última vez.

En **Más** (⋯), abajo a la derecha, tienes las preguntas del formulario y las opciones **Abrir**, **Fijar arriba** o **Dejar de fijar** y **Descargar como archivo**. Si no encuentras nada en **Todas las apps**, **Descríbela a un agente** inicia el Creador de apps con tus palabras.

Debajo de ellas:

- **Apps listas para instalar**: aparece cuando desinstalas una app lista para usar. Cada tarjeta muestra su tipo, lo que hace y lo que obtienes de ella (las páginas de su vista, como las del Planificador de viajes: **Tu viaje**, **Día por día**, **Reservar con antelación** y **Presupuesto**), e **Instalar** (consulta [Instalar o desinstalar una app lista para usar](#install-or-uninstall-a-ready-made-app)).
- **Bloques de construcción** (plegados, con cuántos hay): pequeñas apps hechas para ser pasos de las tuyas (resumir una página, traducir, responder desde la web, clasificar por tipos, extraer los datos), con los bloques que hiciste tú; **Añadir un paso** los ofrece en los pasos de cada app.

El estado de una ejecución se muestra como una insignia: **Esperando** (en cola), **Iniciando**, **Funcionando**, **Te necesita** (espera una aprobación o una respuesta), **Hecho**, **Fallido** o **Detenidas**.

Suelta el archivo de una app (`.hydor-app` o `.json`) en cualquier parte de la página para instalarla: primero se abre la tarjeta que dice de qué se trata (consulta [Compartir una app como archivo](#share-an-app-as-a-file)).

En un teléfono la página es una sola columna, sin los lugares (sus dos pestañas y las fichas de tipos los sustituyen). Las apps fijadas y las usadas recientemente son filas que se desplazan hacia los lados, igual que las fichas de tipos, y las tarjetas se limitan a su nombre y a lo que hacen.

## Usar una app ya hecha

Estas apps vienen con Hydor, ya instaladas: están entre **Tus apps** desde el principio, y los agentes pueden ejecutarlas por ti en tus sesiones (consulta [Pedir a un agente que ejecute una app por ti](#have-an-agent-run-an-app-for-you)).

- Cada una funciona por pasos: su página muestra **Cómo funciona**, y **Como grafo** (o **Hacerla mía**) las abre en el creador.
- Cada una entrega su respuesta en una vista propia, con páginas para sus partes y botones que hacen cosas (consulta [Su vista](#its-view)).
- Sus pasos de agente se ejecutan con el primero de Claude Code, Codex y Custom que tenga la sesión iniciada aquí, a menos que [elijas otro](#pick-the-agent-model-effort-and-mode). Sus pasos rápidos consultan al modelo auxiliar (Configuración → Modelos).
- Las que tienen una pregunta “Déjame…” esperan a que respondas a mitad de camino solo cuando marcas esa opción y hay alguien para responder: al ejecutarlas desde su formulario, o con un agente en una de tus sesiones.

**Las apps de investigación y trabajo**

- **Informe de investigación profunda**: un informe con fuentes sobre cualquier pregunta, con búsqueda en la web, datos contrastados y cada afirmación citada.
  - Tú indicas el tema, en qué centrarse, la profundidad y para quién se escribe. **Profundidad**, **Escrito para** y **Déjame revisar primero las preguntas** parten de tu última respuesta.
  - Planifica las preguntas, las busca de tres en tres, clasifica las fuentes, lee las mejores páginas lado a lado, vuelve a buscar donde a una pregunta le faltan fuentes y escribe el informe con citas numeradas. **Déjame revisar primero las preguntas** hace que espere a que las conserves o las cambies.
  - Su vista tiene **Resumen** (la pregunta, qué tan segura está y los hallazgos clave, cada uno con **Profundizar**, que empieza un informe propio sobre él), **Informe completo** (con **Copiar el informe**) y **Fuentes**, que puedes mostrar por editor.
  - El informe se escribe en tu idioma, con sus títulos y su lista de fuentes también. Busca en el idioma que da las mejores fuentes, y cuenta como fuentes establecidas a los gobiernos, universidades, emisoras públicas y agencias de noticias de otros países, no solo a las de habla inglesa.
- **Planificador de viajes**: un plan día por día comprobado con tus fechas (horarios de apertura, eventos, tiempos de traslado), con un presupuesto y lo que conviene reservar con antelación.
  - Calcula las fechas y luego busca eventos y festivos, el clima (el pronóstico cuando el viaje es dentro de diez días o menos), qué ver y dónde alojarse, y cómo moverse, todo a la vez.
  - Después planifica los días y suma el presupuesto. **Déjame elegir antes de que planifique** hace que te pregunte dónde alojarte y qué no puede faltar.
  - Lo que encuentra sobre el clima, lo que hay y cómo moverse pasa a la respuesta tal como lo encuentra. La zona de cada día se busca (Open-Meteo, luego OpenStreetMap) para el mapa en lugar de adivinarse, así que un viaje por carretera conserva sus paradas.
  - Un presupuesto en otra moneda distinta de la del viaje se convierte al cambio de Frankfurter, y el presupuesto indica de qué día es ese cambio.
  - Escribe en tu idioma: los días de la semana, los números y el total del presupuesto se escriben como los escribe tu idioma, las temperaturas van en tus unidades, y un presupuesto en otra moneda se convierte a la que indicas en [Sobre ti](/settings?s=apps&find=About%20you).
  - **Quiénes van**, **Lo que disfrutas**, **Ritmo** y **Déjame elegir antes de que planifique** parten de tu última respuesta.
  - Su vista tiene estas páginas:
    - **Tu viaje**: el viaje en cifras, el plan, los días de un vistazo y consejos. **Relajado**, **Equilibrado** o **Completo**, y **+ Un día más**, lo planifican de nuevo de ese modo.
    - **Día por día**: una cronología donde marcas cada mañana, tarde y noche, con cada día encabezado por una imagen de su principal atractivo, y un mapa de la zona de cada día.
    - Una página para cada día: su imagen, con **Copiar el día** e **Investigación** de su zona.
    - **Mapa**: la zona de cada día en un mapa, numerada y unida en orden.
    - **Reservar con antelación**: una lista para marcar a medida que reservas.
    - **Conviene saber**: el clima en tus fechas y qué llevar, qué hay con sus fechas, festivos y cierres, cómo llegar y cómo moverse.
    - **Presupuesto**: un gráfico y cada estimación.
- **Comparar productos**: precios actuales, reseñas independientes y problemas conocidos, valorados según lo que te importa, con una elección clara.
  - Cuando describes una necesidad en lugar de nombrar productos, primero encuentra las opciones (**Déjame elegir cuáles comparar**). Luego investiga cada una, de tres en tres, las puntúa y las ordena según lo que te importa.
  - Su vista tiene **La elegida** (el producto con su imagen, su precio y el porqué, y los otros que valoró), **Lado a lado** (la puntuación de cada uno sobre 100 en un gráfico, luego cada uno con su imagen, fortalezas y debilidades, con la elegida marcada), una página para cada producto (con **Investigar qué tan bien se sostiene**) y **Ojo con**.
  - Su respuesta nombra también **La elegida**, tal como la lista la comparación, para los programas.
  - **Dónde comprarás** parte de tu país en [Sobre ti](/settings?s=apps&find=About%20you), y los precios vienen primero de tiendas de ese país.
  - Distingue las tiendas de los probadores independientes de muchos países (Grecia, Japón, España, Italia, los Países Bajos, Polonia, Brasil, Alemania, Francia y más), así que una tienda local nunca se toma por una reseña. Escribe en tu idioma, hasta la tabla de puntuaciones.
- **Preguntas y respuestas sobre un documento**: respuestas a partir de un documento que adjuntas, cada una con el pasaje exacto y dónde está.
  - Lee el documento, encuentra los pasajes para cada pregunta, responde de tres en tres con un resumen al lado, y hace que un agente lo lea entero cuando una pregunta sigue sin respuesta.
  - Su vista tiene **Respuestas** (cada una con su pasaje y dónde está; **Buscar una pregunta** las filtra, y **Preguntar más sobre este documento** la ejecuta de nuevo con preguntas nuevas y el mismo archivo) y **El documento**.
  - Encuentra pasajes en un documento en cualquier escritura, incluidos el japonés y el chino, y responde en el idioma de tu pregunta; una cita se queda como la escribe el documento.
- **De las notas de la reunión a las acciones**: decisiones, tareas con responsables y fechas, preguntas abiertas y un correo de seguimiento, a partir de notas en bruto o de una transcripción.
  - Divide las notas, extrae lo que se decidió, calcula las fechas de entrega a partir de hoy y te pregunta quién asume las acciones que nadie asumió (**Pregúntame quién asume lo que nadie asumió**). **Quién estuvo** y esa pregunta parten de la última vez.
  - Su vista tiene **Resumen** (quién vino, la reunión en cifras, el resumen y lo que se decidió), **Acciones** (marca cada una al terminarla, o muestra las de una sola persona), **Correo de seguimiento** (con **Copiar el correo**) y **Aún abiertas**.
  - Escribe el resumen, las acciones y el correo de seguimiento en el idioma de las notas, y lee cada fecha de entrega en ellas en cualquier idioma (el modelo la calcula a partir del día de la reunión, y el programa lee las palabras en inglés de lo que queda).
- **Carta de presentación**: una carta para un puesto concreto, construida con pruebas reales de tu trayectoria, con los vacíos señalados con honestidad.
  - Lee la oferta, deduce lo que pide el puesto, investiga a la empresa mientras empareja tus pruebas, escribe la carta, y luego la comprueba y la revisa hasta dos veces.
  - Su vista tiene **La carta** (en una página propia, con **Copiar la carta**; **Cálido**, **Seguro** o **Formal**, y **Corto** o **Estándar**, la escriben de nuevo de ese modo), **Por qué encajas** (cada requisito junto a tus pruebas) y **Vacíos para los que prepararse**, para ir marcando.
  - **Tu trayectoria**, **Tono** y **Longitud** parten de tu última respuesta, así que pegas tu CV una sola vez.
  - La carta se escribe en el idioma de la oferta, porque la lee la empresa; cómo encajas y los vacíos están en el tuyo. Una carta en japonés, chino o tailandés tiene sus palabras contadas correctamente, y su empresa puede nombrarse con cualquiera de las dos formas de su nombre.
- **Plan de clase**: una clase con tiempos planificada a partir de sus objetivos, con actividades, comprobaciones de comprensión, apoyo y ampliación.
  - Comprueba los datos que enseña y reparte los minutos para que sumen.
  - Su vista tiene **Resumen** (los objetivos, y los materiales para marcar a medida que los preparas), **Cronología** (la clase como una sola franja, cada actividad tan ancha como sus minutos, y luego cada actividad), **Respaldo y verificaciones** y **Plan completo** (con **Copiar el plan**).
  - **Impartida en** fija el idioma de la clase, sus materiales y los títulos del plan (si se deja vacío, es tu propio idioma). **Estudiantes**, **Duración en minutos**, **Ajuste**, **Con lo que cuentas para trabajar** e **Impartida en** parten de tu última respuesta.
- **Studio de pódcast**: una conversación de pódcast entre dos personas sobre lo que cuentan las fuentes de un proyecto. Dura de 2 a 15 minutos y puedes escucharla en Hydor o descargarla en MP3.
  - Con el plugin incluido **Podcast Studio**, Hydor extrae texto de archivos `.txt`, `.md` y `.html`, además de archivos PDF, Office y OpenDocument, en la carpeta `podcast/` del proyecto seleccionado. Antes de **Ejecutar**, el formulario estima el texto legible sin llamar a una IA. Si las fuentes y las instrucciones caben, el redactor recibe el texto completo. Si no, el modelo auxiliar de Hydor lee el material largo por partes y lo condensa en notas por archivo centradas en el tema, lo que puede requerir más tiempo y uso del modelo. No hay un límite fijo de caracteres totales. Se mantienen los límites de seguridad de archivos y bytes. Solo se omiten los archivos que no se pueden leer o condensar, con el motivo en la aplicación, fuera del audio. Hydor utiliza los demás archivos. Si ninguno es legible, se detiene. El conocimiento indexado sigue usando extractos seleccionados y excluye proyectos compartidos y de miembros.
  - Elige la **Longitud** (2, 3, 5, 10 o 15 minutos), **Para quién es** (desde niños de 6 a 9 años hasta personal de investigación) y la **Expresividad (de 0 a 10)** (0 para una charla tranquila y directa, 3 amistosa y natural, 6 animada con desacuerdos cordiales y 10 muy enérgica). Elige el **nombre** y la **voz** de cada persona y decide si quieres **Generar también el audio**. Gemini TTS ofrece 30 voces con indicación de género. Si dejas un nombre en blanco, se elige al azar uno acorde con la voz.
  - Antes de aprobar el audio, revisas el guion completo. Con tu aprobación o con **Aprobar el guion automáticamente** activado, se envían a Gemini TTS, a través de OpenRouter, las frases exactas, las voces y las indicaciones de interpretación. Esto puede tener un costo. Los documentos fuente nunca se envían a TTS.
  - Los episodios largos se generan en partes de unas 25 intervenciones y se unen en un solo MP3, siempre con las mismas dos voces.
  - La vista incluye **Escuchar** (el audio), **Guion de la conversación** (cada intervención con quién habla, cómo lo dice y de qué fuente procede, más **Copiar el guion**) y **Fuentes utilizadas**.
- **Resumen semanal de noticias**: la última semana sobre los temas que sigues, a partir de reportajes originales, con los duplicados fusionados y por qué importa cada noticia.
  - Busca la semana de cada tema, de tres en tres, fusiona las mismas noticias, lee las mejores y elige cuáles conservar, con sitio para al menos una noticia de cada tema que tenga alguna (doce como máximo). Un tema dice “No hay noticias reales esta semana” solo cuando no tuvo ninguna.
  - Su vista tiene **Noticias** (cada una con la imagen de su propia página; muestra los de un solo tema, marca cada una como leída, o pulsa **Investigación** en una) y **El resumen** (con **Copiar el resumen**).
  - Escribe en tu idioma y, cuando no es el inglés, busca las noticias en él y en inglés.
  - **Región o idioma** parte de tu país en [Sobre ti](/settings?s=apps&find=About%20you); **Temas**, **Dejar fuera** y **Longitud** parten de tu última respuesta. Los sitios de otros países no se toman por agregadores ni por no originales, porque una lista de sitios en inglés no los incluye.
- **Explicar un contrato**: lo que dice un acuerdo en palabras sencillas: términos clave, fechas, lo que es inusual y qué preguntar antes de firmar. Adjunta el archivo o pega el texto.
  - Lo divide en sus cláusulas, lee las partes lado a lado y hace que un agente vuelva a mirar cualquier cosa grave. **Tu parte** parte de tu última respuesta.
  - Su vista tiene **En breve** (lo que dice, las señales de alerta en cifras y las preguntas que hacer, con **Copiar las preguntas**), **Señales de alerta** (por gravedad, para mostrar un solo tipo), **Términos clave** y **Fechas**.
  - Lo explica en tu idioma sea cual sea el idioma en que está escrito el contrato, citando sus palabras exactas.
  - Reconoce cláusulas escritas como “Article 5”, “Artikel 5”, “Artículo 5”, “Άρθρο 5”, “§ 5” o “第5条” además de las numeradas. Cuando el contrato era demasiado largo para leerlo entero, la primera página de su vista indica cuánto se leyó.
- **Crear una app web pequeña**: una app que funciona a partir de una descripción, en HTML, CSS y JavaScript sencillos que se abre desde un archivo, probada antes de entregártela.
  - Planifica la app (**Déjame revisar el plan antes de crearla**), la crea, la prueba y la corrige hasta que pasan las pruebas, dos veces como máximo. **Para quién es**, **Aspecto** y la pregunta sobre el plan parten de tu última respuesta.
  - Su vista tiene **Lo que se creó** (cómo abrirla, sus archivos y **Crearlo de nuevo con un cambio**) y **Próximos pasos**, para ir marcando. Las palabras de la propia app están en tu idioma.

**Las apps para cosas de todos los días**

Son más pequeñas y rápidas. Obtienen datos reales de servicios gratuitos donde los hay (Open-Meteo para el clima, TheSportsDB, TheMealDB para las recetas, TVmaze, CheapShark, Open Library, Wikipedia, Wikidata, OpenStreetMap), un programa calcula lo que debe salir exacto, y un modelo rápido lee, elige y lo dice con palabras sencillas. Ninguna necesita una clave.

Te conocen, y leen y escriben en tu idioma. Una pregunta sobre algo que [Sobre ti](#what-apps-know-about-you) guarda parte de ello:

| Una pregunta sobre | Parte de Sobre ti en |
| --- | --- |
| Tus unidades (**Métrico** o **Imperial**) | **Perspectiva del clima**, **La mejor época para ir** |
| Dónde vives | el lugar en **Perspectiva del clima** y **Qué hay**; **Dónde comprarás** en **Ideas de regalo** |
| Tu moneda | **Plan de ahorro** |
| Lo que comes | **Cocina con lo que tienes**, **Plan de comidas y lista de compras** |
| Las personas en casa | el plan de comidas |
| Tus servicios de streaming y tu país | **Qué ver** |
| Los equipos que sigues | **Seguimiento de equipo** y **Previa del partido** (con varios, se busca el primero, y puedes nombrar otro) |

Lo que no necesitas mirar se pliega en una sola línea bajo el formulario, con **Cambiar**; el lugar se queda en el formulario, ya rellenado.

Lo que Sobre ti no tiene en un campo parte de tu última respuesta:

- con cuánta antelación quieres el clima, el tiempo para cocinar, los gustos y aversiones del plan de comidas;
- película o serie, la plataforma, el presupuesto y los gustos de **Buscador de juegos**;
- la dificultad y el número de preguntas del cuestionario, la ficción o la longitud de **Buscador de libros**;
- lo que te gusta en **Qué hay**, el interés del plan de ahorro, cuánto abarca una línea de tiempo y a qué distancia alrededor de un lugar.

Escriben en el idioma que usas:

- el cielo en palabras, los días y los meses, los años anteriores a la era común;
- el dinero: **Plan de ahorro** lo escribe como lo hace tu idioma, “€20,000” o “20.000 €”;
- Wikipedia se consulta primero en tu idioma, y en inglés cuando no tiene página.

**Cocina con lo que tienes** entiende una lista de la nevera en griego, japonés o cualquier otro idioma y muestra lo que usa cada receta con tus propias palabras.

- **Perspectiva del clima**: los días que vienen en cualquier lugar: máximas, mínimas y probabilidad de lluvia en gráficos, las próximas 48 horas, los mejores días para lo que planeas, qué ponerse y de qué cuidarse.
  - Indica un lugar (una ciudad, o una con su región, como “Paris, Texas”).
  - Su vista tiene **Pronóstico** (el clima ahora, cada día como una casilla que abre sus horas, y los gráficos; **En °F** o **En °C**, y **Mirar 14 días adelante**, lo ejecutan de nuevo de ese modo), **Próximas 48 horas** y **Qué ponerse** (con **Copiar el pronóstico**, **Mejores meses para ir** y un mapa del lugar).
- **La mejor época para ir**: el clima mes a mes en cualquier lugar, con el promedio de los últimos cinco años: temperaturas, días de lluvia y horas de sol en gráficos, cada mes puntuado según lo que quieras hacer allí (turismo por la ciudad, la playa, senderismo, nieve, escapar del calor).
  - Su vista tiene **Mes a mes** (una foto del lugar arriba, los mejores meses, los doce meses coloreados según qué tan bien encajan, los gráficos; **Ideal para** elige otro tipo de viaje), **Cuándo ir** (los mejores meses y por qué, los meses que evitar, consejos) y **Los números**.
- **Seguimiento de equipo**: los próximos partidos de cualquier equipo, los últimos resultados y su forma, en qué puesto está y las noticias de la semana.
  - Su vista tiene **El equipo** (su escudo, su forma como letras de colores, el próximo partido con **Ver vista previa**), **Resultados** (goles a favor y en contra en un gráfico), **Calendario de partidos** (cada uno con **Vista previa**, que empieza una Previa del partido) y **Noticias**.
- **Previa del partido**: dos equipos antes de enfrentarse: su forma, sus últimos encuentros, las noticias del equipo y lo que esperan los expertos, con las probabilidades de cada resultado.
  - Su vista tiene **Vista previa** (ambos escudos, el resultado probable, las probabilidades como una sola barra), **Forma y reuniones** (quién ganó sus últimos encuentros, en un gráfico) y **Noticias del equipo** (con **Copiar la vista previa** y **Seguir** al equipo).
- **Cocina con lo que tienes**: recetas con lo que hay en tu nevera: lo que usa cada una de lo tuyo y lo que necesitarías, con fotos, los pasos con sus tiempos y un video cuando lo hay.
  - Indica tu dieta y cuánto tiempo tienes; la sal, el aceite y las especias cuentan como disponibles salvo que digas lo contrario (y **Pescetariano** está entre las dietas).
  - Su vista tiene **Recetas** (**Algo más rápido** la ejecuta de nuevo), una página para cada receta (sus pasos como una sola franja de minutos, que marcas mientras cocinas, con sus ingredientes marcados cuando los tienes, **Copiar los pasos**) y **Qué comprar**.
- **Plan de comidas y lista de compras**: cenas para una semana (hasta dos) elegidas para tu hogar, tu dieta y tus gustos, cada una con su receta y su foto, y una sola lista de compras para todas.
  - La lista suma las cantidades y las ajusta a las personas (las recetas son para cuatro, y la lista lo dice), por pasillo.
  - Lo que no quieres (“sin champiñones”) también se entiende en tu idioma. Una cena que no encaja con la dieta se cambia por otra de las opciones que sí encaja; solo una que nada pudo reemplazar se nombra bajo la semana.
  - Su vista tiene **La semana** (**Planificar otra semana**), una página para cada cena (sus ingredientes, método y video), **Lista de compras** (muestra un pasillo, marca las cosas mientras compras, **Copiar la lista**) y **Consejos**.
- **Ideas de regalo**: regalos pensados para alguien dentro de tu presupuesto, objetos y experiencias, cada uno con el porqué de que le guste, su precio habitual y uno para comprar ya, con su precio y su tienda.
  - Su vista tiene **Ideas** (cada una con una imagen del que comprar, por tipo; **☆ Conservar** los que te gustan, **Más como este** la ejecuta de nuevo) y **Por precio** (los rangos de precio en un gráfico).
- **Qué ver**: películas y series elegidas según tu estado de ánimo esta noche, con dónde se ve cada una en tu país (primero en tus servicios), su duración, su tráiler y por qué encaja.
  - Su vista tiene **Esta noche** (la elegida para esta noche, luego las demás; un ▶ en una imagen significa que tiene tráiler), una página para cada una (con su tráiler reproduciéndose allí, con **Ya lo vi: elegir de nuevo**) y **Lado a lado**.
- **Buscador de juegos**: juegos elegidos según lo que te gusta y dónde juegas (Nintendo Switch 2 entre las opciones), ya a la venta, próximos (con cuándo sale cada uno) o ambos, cada uno con su imagen y su tráiler, por qué encaja y cuánto se tarda en terminarlo.
  - Para PC, muestra el mejor precio de hoy y su mínimo histórico, solo cuando el título de la tienda es el del propio juego (o igual con una palabra de edición: Deluxe, GOTY, Definitive…), nunca el de otro juego.
  - Las tiendas ponen precio en dólares estadounidenses, que escribe como “US$”. Cuando tu moneda es otra, añade lo que cuesta en ella, al cambio del día.
  - Su vista tiene **Juegos** (un ▶ en una imagen significa que tiene tráiler, y un juego que aún no ha salido dice cuándo sale), una página para cada uno (con su tráiler reproduciéndose allí, con su oferta y **Más como este**), **Precios** (ahora y en su mínimo, en un gráfico) y **Tiempo para terminar**.
- **Cuestionario sobre cualquier tema**: un cuestionario para jugar en su página, con sus datos leídos de Wikipedia: elige una respuesta y te muestra si acertaste y por qué, con tu puntuación arriba; las respuestas se mezclan cada vez.
  - Su vista tiene **Jugar el cuestionario** (**Empezar de nuevo**, **Una más difícil**, **Preguntas nuevas**), **Respuestas** y **Sobre el tema** (con **Copiar el cuestionario**).
- **Buscador de libros**: libros que probablemente te encantarán, a partir de los que ya te gustaron, cada uno comprobado en Open Library para ver su portada, sus páginas y su valoración.
  - Su vista tiene **Tu estante** (una página para cada libro, con **Más como este**) y **Lista de lectura** (**Marcar como leído**).
- **Qué hay**: cosas que hacer en una ciudad en los días que elijas (el próximo fin de semana si no dices otra cosa): conciertos, mercados, exposiciones y salidas en familia encontrados en la web, con el clima de cada día.
  - Su vista tiene **Por día** (cada evento con la imagen de su propia página), **Mapa** (cada lugar numerado) y **Por tipo**; marca a lo que vas a ir (**¿Vas?**), o **Copiar la lista**.
- **Plan de ahorro**: cómo alcanzar una meta de ahorro para una fecha: cuánto apartar cada mes con el interés sumado, el saldo creciendo en un gráfico, y cuándo llegarías ahorrando un 20% más o menos.
  - Indica la moneda como un símbolo o un código (EUR).
  - Su vista tiene **El plan** (**Ahorrar 50 más al mes** o **Ahorrar 50 menos**, cuando indicaste una cantidad), **Mes a mes** (los hitos y cada mes) y **Consejos**.
- **Graficar mis datos** convierte una hoja de cálculo, un CSV o los números que pegues en hasta tres gráficos y explica en pocas frases lo que muestran. Te avisa si el análisis solo incluye las primeras 2.000 filas o si un gráfico solo muestra los primeros 300 puntos.
  - Los números se leen como los escribe su columna (“12,5”, “1.234,56”, “1,234.56”) y las fechas en tu idioma.
  - Su vista tiene **Gráficos**, **Lo que muestran los datos** (cada hallazgo, para copiar) y **Los datos** (sus columnas resumidas, y **Hacer otra pregunta sobre estos datos**).
- **Un tema como línea de tiempo**: cualquier tema como una línea de tiempo, leída de Wikipedia: sus momentos clave con fechas (hasta treinta **A fondo**), sus épocas y la historia en breve.
  - Su vista tiene **La línea de tiempo** (muestra un solo hilo; **Hazme un cuestionario sobre esto** empieza un cuestionario sobre el tema) y **En un gráfico** (los momentos por año, los puntos de inflexión más grandes, y las épocas).
- **Explorar un lugar**: qué hay alrededor de cualquier lugar (una ciudad, un barrio o un monumento), en un mapa.
  - Primero aparecen los tipos de lugares que indiques en **Lo que te gusta** (parques para perros, cafés, parques infantiles…), de OpenStreetMap. Luego vienen los sitios de interés más conocidos de Wikipedia y Wikidata y, por último, los museos, parques y monumentos. Cada lugar tiene una imagen y una breve descripción. Las paradas que elijas se ordenan por la distancia en línea recta de una a otra. Si no indicas nada, la app solo usa los sitios de interés.
  - En **Paradas** ves las paradas numeradas y conectadas en el mapa. Puedes marcar cada una como visitada y consultar **El clima allí**. En **Todo lo que hay alrededor** puedes mostrar un solo tipo de lugar.

**Las apps de investigación y laboratorio**

Estas te mantienen al día en tu campo, leen y comprueban artículos, y se ocupan de tus experimentos e informes. Varias se abren en su propia página y pueden actualizarse solas, como hace Explorar; el tema [Investigación](/guide/researchers) explica cómo encajan entre sí.

- **Radar de artículos**: cada mañana, los artículos nuevos de tu campo, ordenados según tus proyectos, temas y perfil, cada uno con lo que hace en una frase y por qué te importa, escrito en tu idioma.
  - Los artículos vienen de arXiv (en las categorías, sobre los temas y de las personas que sigues) y de OpenAlex sobre tus temas. Sus campos y temas parten de Sobre ti.
  - Se abre en su propia página y puede actualizarse cada día.
  - Su vista tiene **Hoy** (los artículos bajo el proyecto o tema al que encaja cada uno, con **☆ Guardar**, **Citar**, **PDF**, **Profundizar**, **Probarlo en mi código** y **No es para mí**) y **Artículos guardados** (con **Copiar todo como BibTeX**, **Agregar a la lista de lectura** y **Probarlo en mi código**).
  - Guardar un artículo y **No es para mí** orientan la selección de los días siguientes. **Probarlo en mi código** le escribe a un agente una petición para probar la idea del artículo en tu propio código, en la página de inicio, sin enviarla.
  - Consulta [Mantente al día en tu campo](/guide/researchers#keep-up-with-your-field).
- **Alertas de citas**: quién citó tus artículos desde la última vez que miró, con la frase que te cita (la mención de tu artículo marcada) y si se apoya en tu trabajo, lo compara, lo discute o lo menciona.
  - Te encuentra por el nombre, el ORCID o el id de OpenAlex que guardas en Sobre ti; un nombre que le diste antes sigue funcionando.
  - Cuando las frases que citan no se pueden leer (Semantic Scholar limita las peticiones, incluso después de que Hydor volviera a pedirlas), lo dice sobre la lista y las intenta de nuevo en la siguiente actualización.
  - Se abre en su propia página. Su vista tiene **Nueva** (las citas nuevas por artículo tuyo; muestra un solo tipo) y **Tus artículos** (cada uno con sus citas y cuántas son nuevas).
- **Vigilancia de modelos nuevos**: modelos nuevos de un tipo en Hugging Face (rerankers, embedders y más), comprobados con tus licencias, tamaño y descargas, con la ficha de cada uno resumida en tu idioma.
  - Con tu comando de evaluación, cada modelo se ejecuta en Experimentos, que te avisa solo cuando uno supera al mejor tuyo.
  - Se abre en su propia página. Su vista tiene **Modelos** (en qué punto está cada uno, qué dice su ficha, su puntuación) y **Tu evaluación**.
- **Radar de fechas límite**: las fechas límite de tus congresos tomadas de las listas abiertas ccfddl y ai-deadlines, convertidas de AoE (o de la zona que indica su convocatoria) a la tuya.
  - Envía recordatorios en los días que indiques (14, 3 y 1) en una sola notificación, y enlaza el límite de páginas y la plantilla de cada convocatoria.
  - Tus congresos parten de Sobre ti, y sus notas sobre cada convocatoria están en tu idioma. Un congreso que ninguna de las dos listas tiene se busca en su propio sitio web, y su fecha límite se marca como tomada de allí.
  - Se abre en su propia página. Su vista tiene **Cronología** (cada fecha límite con cuánto falta, **Copiar los plazos**, **Mostrar las pasadas**) y **Congresos**.
- **Trabajos relacionados al día**: una página por tema que crece a medida que aparecen artículos (de arXiv y OpenAlex, y los artículos que citan tus artículos semilla), cada artículo resumido y con su relación indicada, agrupados en temas, con los nuevos marcados.
  - Se abre en su propia página. Su vista tiene **Trabajos relacionados** y **Nuevo esta vez**.
  - **Trabajos relacionados** muestra cada tema, subtema por subtema. Tiene **Redactar los trabajos relacionados** (una sección en LaTeX con claves `\cite` escritas por el modelo auxiliar, y se quita cualquier clave que no sea de los artículos del tema), **Exportar BibTeX**, y en un artículo **Probarlo en mi código** y **Sin relación**.
- **Buscador de huecos**: ideas de proyecto a partir de tus artículos cruzados con los de este mes en un área, cada una comprobada contra trabajo previo y dimensionada al cómputo que tienes, con su primer experimento, tres ideas comprobadas a la vez.
  - Cada idea se marca como **nueva**, **hecho en parte**, **ya hecha** o **sin comprobar**, con el artículo más cercano.
  - Tus artículos (por tu nombre, o exactamente por el ORCID o el id de OpenAlex que Sobre ti guarda con él), el área (tus campos; varios, separados por comas, se buscan juntos) y el cómputo parten de Sobre ti, y las ideas se escriben en tu idioma.
  - Su vista tiene **Ideas de investigación** (cada una con **Planificarlo**, que abre con ella la app Sprint de investigación, y **Profundizar**) y **Lo que cruzó**.
- **Lista de lectura**: tus artículos por proyecto, cada uno con su PDF, BibTeX, etiquetas, estado y notas, sincronizada con Zotero.
  - Se abre en tus artículos: **+ Agregar** busca uno por su DOI, id de arXiv, enlace o título y lo rellena (uno que ya tienes se completa, no se añade de nuevo). Búscalos, muestra un solo estado, etiqueta o proyecto, y marca cada uno como **Por leer**, **Leyendo ahora** o **Lectura terminada**.
  - La página propia de un artículo tiene sus enlaces, notas y BibTeX, y **Reproducirlo**; **Por proyecto** cuenta los artículos de cada proyecto.
  - **Más** tiene **Importar un .bib**, **Exportar un .bib** y **Sincronizar con Zotero** (se pide su clave la primera vez), y los artículos marcados forman una **Matriz de literatura**.
  - Consulta [Lee y organiza artículos](/guide/researchers#read-and-organise-papers).
- **Matriz de literatura**: artículos leídos lado a lado en una hoja de cálculo: una fila para cada uno, una columna para cada cosa que comparas, cada celda con la página de la que viene.
  - Las columnas son tarea, datos, método, métricas, resultados y límites hasta que las cambies, y luego las que usaste la última vez.
  - Indica los artículos uno por línea, o “mi lista de lectura” con una etiqueta, un proyecto o un estado. Lee de tres en tres y guarda la matriz como hoja de cálculo en los archivos del proyecto que nombres.
  - Su vista tiene **La matriz** (**Abrir la hoja de cálculo**, **Copiar como tabla**, los artículos que no pudo leer y por qué, y **Otra columna**), **Artículos** y **En todos los artículos**.
- **Reproducir un artículo**: el código de un artículo ejecutado para comprobar sus cifras.
  - Encuentra el código (en el artículo, o en GitHub y la web), crea un entorno limpio, obtiene los datos y los checkpoints, ejecuta primero un fragmento pequeño y luego la ejecución real (una larga, en [Experimentos](/guide/experiments), con espera).
  - Se mantiene dentro de los límites que le das (los últimos hasta que los cambies) y de lo que Sobre ti dice que puedes ejecutar, y compara cada cifra con la del artículo.
  - Su vista tiene **¿Se reprodujo?** (las cifras del artículo junto a las nuestras, **Abrir la carpeta**, **Reintentar**), **Lo que costó** e **Informe**.
- **Simulador de revisores**: tu borrador revisado con el formulario y las puntuaciones propios del congreso (ACL Rolling Review, SIGIR, NeurIPS, ICLR, ICML, KDD, CIKM, WSDM, TheWebConf o una revista), por hasta cinco revisores, cada uno desde su propio ángulo, con una metarrevisión de un presidente de área.
  - El congreso es el último que elegiste. Un artículo que no se puede leer (sin copia abierta, un PDF sin texto) detiene la ejecución de inmediato, indicando cómo dárselo de otra manera.
  - Su vista tiene **Las revisiones**, **Metarrevisión** (con lo que podría hundirlo, lo más peligroso primero), **Líneas base y ablaciones** que pedirán los revisores, y **Antes de enviar** (una lista para marcar, y **Responde estas reseñas**, que inicia la Mesa de trabajo de la respuesta a revisores).
  - Consulta [Revisa, responde y presenta tu artículo](/guide/researchers#review-answer-and-present-your-paper).
- **Mesa de trabajo de la respuesta a revisores**: los puntos de las revisiones agrupados entre revisores y clasificados (malinterpretado, necesita un experimento, necesita palabras, menor), con una respuesta redactada para cada uno dentro del límite del congreso, en el tono que elijas (ambos como los diste la última vez), con marcadores donde hace falta un resultado nuevo.
  - Su vista tiene **Puntos planteados** (cada uno con su borrador, su longitud frente a su parte, y **Copiar**), **Por hacer** (los experimentos y cambios para marcar) y **Réplica completa** (con **Copiar toda la réplica**).
- **Del artículo a la charla, el póster y el hilo**: a partir de tu artículo, lo que elijas entre: diapositivas con tiempos con sus figuras y ecuaciones reales y lo que decir, un póster A0 (un documento LaTeX), un hilo para X y Bluesky y una publicación para LinkedIn, y una página del proyecto, guardados en los archivos del proyecto que nombres.
  - Un artículo que no se puede leer detiene la ejecución de inmediato, indicando cómo dárselo de otra manera.
  - Su vista tiene **Lo que se creó** (cada uno con **Abrir**), **La charla** (sus diapositivas como una sola franja de minutos) e **Hilo** (las publicaciones de cada plataforma para copiar).
- **Médico de figuras**: tus scripts de gráficos adaptados al artículo: el ancho de la columna para la plantilla del congreso, la fuente del artículo, colores que los lectores daltónicos distinguen, PDF vectoriales con sus fuentes incrustadas (ninguna de Type 3), y un archivo de estilo para todos, con los originales conservados al lado.
  - La plantilla, el ancho en pulgadas y la fuente parten de tus últimas respuestas.
  - Su vista tiene **Antes y después**, **Archivo de estilo** (con **Copiarlo**) y **Qué cambió**.
- **Banco de anotación**: tú y un modelo etiquetan la misma muestra de textos.
  - Dale las etiquetas (hasta nueve), tus pautas y los textos: un archivo CSV o JSON lines, un conjunto de datos de Hugging Face por su nombre, o textos pegados. Toma una muestra al azar y hace que el modelo auxiliar la etiquete con tus pautas.
  - Su ejecución es donde etiquetas: **Etiquetado** (un texto cada vez, un botón grande y una tecla del 1 al 9 para cada etiqueta, con la etiqueta del modelo mostrada solo cuando has dado la tuya), **Desacuerdos** lado a lado, **Acuerdo** (con qué frecuencia coinciden, la κ de Cohen y la matriz de confusión) y **Exportar**.
  - **Exportar** es una descarga como CSV o JSON lines, o **Publicar en Hugging Face** con la ficha del conjunto de datos.
  - Consulta [Gestiona el trabajo de tu laboratorio](/guide/researchers#run-your-labs-work).
- **Sprint de investigación**: una pregunta de investigación llevada por un sprint sobre tu propio código, que espera a que conserves las hipótesis y a que inicies las ejecuciones.
  - Genera hipótesis (cada una comprobada contra trabajo previo, con el artículo más cercano), un plan y código en una rama propia (en un worktree que crea), ejecuciones en [Experimentos](/guide/experiments) dentro de tus horas de GPU, un cuaderno de análisis y un informe breve.
  - El repositorio parte del último que indicaste, y lo que Sobre ti dice que puedes ejecutar pasa a su planificación.
  - Su vista tiene **El sprint** (cada hipótesis con su veredicto y evidencia), **Ejecuciones** (con una tabla de resultados frente a la línea base) e **Informe**.
- **Planificador de barridos**: un barrido de hiperparámetros de un script de entrenamiento dentro de un presupuesto de ejecuciones u horas de GPU.
  - Un agente lee los argumentos del script y propone los ajustes y valores solo cuando dejas los ajustes vacíos o das el presupuesto en horas de GPU (de lo contrario, un programa construye el plan a partir de lo que escribiste). Experimentos las ejecuta y detiene pronto las pruebas malas, y un programa calcula cuánto importó cada ajuste.
  - Su carpeta parte de la última que indicaste, y lo que Sobre ti dice que puedes ejecutar pasa al agente que lo planifica.
  - Su vista tiene **Resultados** (la mejor ejecución, lo que encontró, qué probar a continuación), **Por configuración** (un gráfico para cada una) y **Todas las ejecuciones**.
- **Informe semanal de avances**: tu semana como una actualización para tu director, tu equipo o un responsable (lo que se hizo, resultados con sus cifras, problemas y bloqueos, el plan de la semana próxima, preguntas que hacer).
  - Se crea a partir de tus sesiones (también las de VS Code y terminal), commits, ejecuciones y lecturas, en el idioma de tu trabajo, porque va a otras personas.
  - Se abre en su propia página con la de esta semana, con **Copiar como Markdown**, **Copiar como correo** y **Guardar como documento**, y las semanas anteriores debajo. Con **Actualizar automáticamente** activado, llega uno nuevo cada viernes a las 16:00.
  - Consulta [Informes: tu semana y tu cuaderno de laboratorio](/guide/researchers#reports-your-week-and-your-lab-notebook).
- **Cuaderno de laboratorio**: una entrada con fecha para cada día que trabajaste: qué se probó, se encontró y se decidió, y qué sigue abierto, con enlaces a las sesiones, commits, ejecuciones y archivos del día, escrita en tu idioma.
  - Se abre en su propia página con las entradas, la más reciente primero, una búsqueda por palabras y por significado, y el enlace de cada entrada para citarla. Con **Actualizar automáticamente** activado, escribe la entrada del día cada tarde a las 21:00.

No puedes cambiar una app ya hecha. Para ajustar una, ábrela y pulsa **Hacerla mía** (en un teléfono, **Editar**): el creador se abre con una copia que se convierte en tu propia app cuando la creas.

### Explorar

**Explorar** es una revista hecha para ti: artículos y noticias recientes sobre lo que trabajas y lo que te interesa. Ábrela desde **Explorar**, arriba a la derecha de la página de inicio, o desde la página de Apps. No tiene un formulario que rellenar cada vez: se abre en su propia página, en su última edición, y los agentes no la ejecutan en tus sesiones.

- **Cómo elige**: lee tu perfil, las notas que la memoria guarda sobre ti y los títulos de tus últimas sesiones, y hace que el modelo auxiliar elija unos seis temas que te gustarían ahora.
  - Deja fuera las sesiones con la memoria desactivada, las sesiones que los agentes empiezan para partes de su trabajo y las ejecuciones de apps que nadie vio.
  - Más o menos la mitad de los temas sale de tu trabajo y la otra mitad del resto de tu vida, nunca algo privado.
  - Para cada tema, busca en sitios de noticias historias de las últimas dos semanas y busca lecturas largas (explicaciones, análisis, ensayos), lee en paralelo las mejores páginas, resume cada una y encuentra su imagen. Si un sitio no admite programas, lo resume a partir de lo que mostró la búsqueda.
  - Una historia que ya mostró una edición se deja fuera de las siguientes durante tres semanas, para que las ediciones diarias no se repitan.
  - La revista se escribe en tu idioma (las historias conservan el suyo). Una edición tarda un minuto o dos.
- **Una edición**: su fecha y su titular de portada, una nota del editor, los temas (haz clic en uno para ver solo sus historias, **Todo** para verlas todas), la historia de portada y después una sección por cada tema.
  - Cada historia tiene su imagen, **Noticias** o **Lectura larga**, su fuente y fecha, lo que dice y por qué está en tu edición.
  - Haz clic en su imagen o en su titular para leerla en su sitio: quedará marcada como **✓ Leído**, también en ediciones posteriores. **Profundizar** empieza un informe de investigación a fondo sobre ella.
  - Debajo de la edición, **Antes** muestra las anteriores, y cada una se abre tal como era.
- **Actualizar**, arriba, crea una edición nueva ahora. Mientras trabaja, una línea dice lo que está haciendo, con **Seguirla**, y la edición que tienes se queda hasta que la nueva esté lista. Antes de la primera, **Hacer la primera** hace lo mismo.
- **Configuración**, los controles deslizantes junto a **Actualizar**:
  - **Actualizar automáticamente** (desactivado hasta que lo actives) deja lista una edición nueva cada mañana. Debajo, elige los días (**Todos los días**, **Los días laborables** o **Una vez a la semana el** día que prefieras) y la hora (07:00 si no la cambias).
  - Es una [tarea programada](/guide/tasks), así que Configuración → Tareas programadas también la muestra; si la desactivas, se quita.
  - Debajo están **Sesiones recientes que leer** (cuántos títulos de tus últimas sesiones lee: 1.000 si no lo cambias, como máximo 1.000), **Cubrir también** (temas que siempre incluye, uno por línea) y **Dejar fuera** (temas o sitios que omitir, separados por comas). **Guardar** los conserva para todas las actualizaciones, también las diarias.
- **Hacerla mía** y **Desinstalar** están en su menú **Más** (⋯).

Cada edición hace al modelo auxiliar unas veinte preguntas rápidas y busca en la web una docena de veces; con Claude Code con la sesión iniciada, las preguntas salen de tu plan.

### Instalar o desinstalar una app lista para usar

Una app lista para usar que no uses se puede quitar: ábrela y elige **Más** (⋯) → **Desinstalar**, y confirma.

- Sale de **Tus apps**, los agentes dejan de ejecutarla en tus sesiones y queda esperando en **Apps listas para instalar** de la página de Apps.
- Sus ejecuciones se quedan, y también lo que guardó (por ejemplo, los artículos de la Lista de lectura): su página muestra **Aún guardado** con cuántos registros hay, su lista y **Descargar CSV**.

Para recuperarla, haz clic en su tarjeta ahí. Una tarjeta muestra lo que es antes de cambiar nada:

- qué hace, **Lo que te pregunta** (las preguntas opcionales van marcadas), **Lo que obtienes**, **Cómo funciona** en palabras sencillas y **Los agentes pueden usarla**, con un interruptor;
- **Instalar**, que la vuelve a poner entre tus apps y la abre.

Su propia página dice “La desinstalaste”, también con **Instalar**.

## Ejecutar una app

1. Abre una app. Empieza por las preguntas principales. **Más opciones** muestra los demás ajustes y resume lo que elegiste.
2. Responde las preguntas marcadas con un **\*** rojo. Si hay ejemplos, elige uno para completar las respuestas en blanco y luego edítalas. El formulario te avisa si faltan fuentes, si las fechas están invertidas o si hay números fuera del rango permitido.
3. Revisa la línea que hay bajo el formulario: indica quién la ejecuta, por ejemplo "Claude Code · Sonnet · high effort · Auto". En una app ya hecha, **Cambiar** muestra los selectores (ver más abajo); en una propia, se cambia con **Editar**.
4. Pulsa **Ejecutar**. Se abre la página de la ejecución y sigue el trabajo en directo.

![Una app lista para usar con una vista previa de las páginas del resultado, las preguntas principales y Más opciones](images/apps-form.webp)

La página de la app también muestra los siguientes detalles encima o debajo del formulario.

- **Lo que obtienes**: las páginas en las que se abre su respuesta, o sus campos de respuesta.
- **En tus sesiones**: si los agentes pueden ejecutarla por ti (ver [Pide a un agente que ejecute una app por ti](#have-an-agent-run-an-app-for-you)).
- **Últimas ejecuciones**: cada una abre su ejecución.
- **Cómo funciona**, en una app con pasos: sus pasos en orden, cada uno con la forma en que se ejecuta (**para cada uno** de los elementos, varios **a la vez**, **lado a lado**), y **Como grafo**, que los abre en el creador.

Las preguntas sobre ti (tus unidades, tu moneda, dónde vives) empiezan rellenadas a partir de [Sobre ti](#what-apps-know-about-you). Las que no hacen falta se pliegan en una sola línea bajo el formulario, como "Para Tesalónica · métrico · EUR". Un texto libre se muestra junto a su pregunta y su comienzo ("La capacidad de cómputo que tienes: Una laptop y una de 24 GB…"; dos líneas como máximo). **Cambiar** las muestra, rellenadas, para cambiarlas en esta ejecución.

Si falta algo, la página dice "Primero rellena las preguntas marcadas" y nombra el problema bajo cada pregunta ("Obligatorio", "Un número, por favor", "**Elegir un archivo**").

Una app puede necesitar un [plugin](/guide/plugins). Cuando uno que necesita no está agregado o no está activado, su página dice **Necesita el plugin …** sobre el formulario, y su tarjeta en la página Apps también lo dice.

- La página tiene un botón que lo agrega, lo activa o lo configura (**Agregar el plugin**, **Activar el plugin**, **Configurar el plugin**) y **Abrir Plugins**.
- Hasta entonces una ejecución no empieza: desde el formulario, la API, una programación o un agente, se rechaza con el nombre del plugin y lo que hay que hacer.

Una pregunta sobre ti para la que Sobre ti aún no tiene nada muestra **Recordar para todas las apps** debajo, marcada, en cuanto la respondes. Cuando empieza la ejecución, tu respuesta pasa a Sobre ti, y todas las apps que la pregunten partirán de ella. Desmárcala para dejar la respuesta solo en esta ejecución. Algunas preguntas parten, en cambio, de tu última respuesta a ellas en esa app (el creador de la app elige cuáles), en todos los dispositivos.

La ejecución escribe en el idioma en que está la página: una app hecha para responder en tu idioma lo hace (ver [Lo que las apps saben sobre ti](#what-apps-know-about-you)).

Un enlace puede rellenar el formulario por ti: la dirección de una app con `?in.`, el nombre de una pregunta, `=` y la respuesta abre su página con esa respuesta en el formulario, lista para cambiar. No se ejecuta nada hasta que pulses **Ejecutar**.

- [Este](/apps/t/reproduce-paper?in.paper=2104.08663) abre Reproducir un artículo con un artículo ya rellenado; se añaden más respuestas con `&in.` (los archivos nunca).
- Los agentes te dan enlaces así, y también los botones de las vistas (el **Reproducirlo** de un artículo en la Lista de lectura).
- Una app que se abre en una página propia se abre entonces en su formulario.

### Los tipos de preguntas

- **Texto corto** y **Texto largo**: una línea, o un cuadro que crece a medida que escribes.
- **Número**: números simples; "$1,250.50" se lee como 1250,5.
- **Fecha**: un selector de fecha.
- **Opción**: unas pocas opciones cortas se muestran como fichas; si hay más, se muestran como lista.
  - Haz clic otra vez en una ficha elegida para quitarla si es opcional.
  - Una opción que admite varias muestra fichas que marcas, cada una con una marca de verificación; lo que marcas se guarda como una opción por línea.
- **Sí / no**: un interruptor.
- **Archivo**: un archivo para adjuntar.
- **Proyecto**: uno de tus [proyectos](/guide/projects), elegido por nombre. La ejecución trabaja en ese proyecto: en su carpeta, con las sesiones de sus agentes en el proyecto, y sus búsquedas en tus documentos también consultan el conocimiento del proyecto.
  - Solo tú lo eliges: en las páginas de la app, en tus sesiones, en tus programaciones y con tus propios tokens.
  - Una ejecución que inicia otra persona (con la clave de una app, así que también una app web y sus usuarios, o mediante un webhook o un watcher que lo omite o lo rellena) usa el proyecto que la app fija en **Rellenado al principio**, o ninguno. Indicar otro se rechaza.
  - Una página pública no lo pregunta, y sus ejecuciones no trabajan en ningún proyecto.

Una pregunta puede tener debajo una línea de ayuda, un ejemplo de respuesta en el cuadro y un valor rellenado al principio.

### Elegir el agente, el modelo, el esfuerzo y el modo

En una app ya hecha, **Cambiar** junto a la línea bajo el formulario muestra los selectores (y **Hecho** los pliega):

![Los selectores bajo el formulario: el programa, el modelo, el esfuerzo y el modo](images/apps-pickers.webp)

- El programa: Claude Code, Codex, Custom (el agente propio de Hydor para cualquier modelo) u otro agente que hayas agregado.
- **Modelo**: **Rápido**, **Estándar**, **Mejor** y **Máximo** van primero, cada uno con el modelo que significa ahora para ese programa (ver [Niveles: un modelo para cada tipo de trabajo](/guide/agents-models#tiers-a-model-for-each-kind-of-job)); después van los modelos del agente por nombre.
  - Un nivel sigue a [Configuración → Modelos → Niveles](/settings?s=models&find=Tiers) a medida que cambian los modelos.
  - Un modelo elegido por nombre prevalece sobre un nivel. Cambiar el programa conserva un nivel, pero no un modelo por nombre.
- **Esfuerzo**: cuánto piensa el modelo, para los modelos que ofrecen niveles (en Custom, solo un modelo de un endpoint que razona; no en los demás agentes agregados).
- **Modo**: lo que el agente puede hacer sin preguntarte. Empieza en **Auto**, porque nadie vigila una ejecución. Un modo que pregunta antes de cada paso deja la ejecución esperándote.

Lo que eliges es solo para esta ejecución, como dice la línea bajo los selectores (**Solo para esta ejecución**, con **Deshacer**), hasta que pulsas **Conservar para esta app**.

- El programa, el modelo, el esfuerzo y el modo pasan entonces a pertenecer a esa app ya hecha, en todos los dispositivos y para todas sus ejecuciones: desde su página, una [tarea programada](#run-an-app-by-itself), un agente en una sesión o la API.
- Se muestra como **Conservado para esta app**, y **Volver al valor predeterminado** lo olvida.

Una app sin elección conservada se ejecuta con [Configuración → Apps → Las apps listas para usar se ejecutan con](/settings?s=apps&find=Ready-made%20apps%20run%20with): **Automático** (el primero de Claude Code, Codex y Custom con sesión iniciada aquí), **Claude Code**, **Codex** o **Custom**; uno sin sesión iniciada no se puede elegir ahí.

```mermaid
flowchart TD
  A[Empieza una ejecución] --> B{¿Elegiste un programa o modelo para esta ejecución?}
  B -- Sí --> C[Se ejecuta con tu elección]
  B -- No --> D{¿Conservaste una elección para esta app?}
  D -- Sí --> E[Se ejecuta con la elección conservada]
  D -- No --> F[Se ejecuta con Configuración - Las apps listas para usar se ejecutan con]
  C & E & F --> G[Piensa con el nivel propio de la app]
```

El nivel propio de la app es el que [Configuración → Modelos → Niveles](/settings?s=models&find=Tiers) indica para ese programa.

- Una ejecución que necesita un Claude Code o un Codex sin sesión iniciada aquí no empieza: nombra el programa y dice dónde iniciar sesión o cambiarlo, y ningún otro ocupa su lugar.
- Las apps listas para usar cuyos pasos usan un agente vienen con un nivel propio, que se muestra aquí hasta que elijas otro:
  - **Mejor** para Informe de investigación profunda, Reproducir un artículo y Sprint de investigación;
  - **Estándar** para el Planificador de viajes, Explicar un contrato, Pequeña app web, Del artículo a charla, póster e hilo, Figure doctor y Sweep planner;
  - **Rápido** para la búsqueda de Preguntas y respuestas sobre documentos en todo el documento.
- Ningún paso fija un nivel propio, así que lo que eliges aquí es con lo que piensan todos los agentes de una app.

### Adjuntar archivos

Una pregunta de archivo muestra **Elegir un archivo**, o puedes soltar un archivo sobre ella (en una computadora). Cada archivo puede pesar hasta 25 MB. El archivo se guarda en la carpeta de la ejecución y el agente recibe su ruta, así que puede leer PDF, documentos de Word, hojas de cálculo y otros archivos como lee cualquier archivo. La **×** junto a un archivo elegido lo quita.

### Darle las claves que necesita

Algunas apps trabajan con un servicio que pide una clave: una clave de API o un token (un servicio del tiempo, un proveedor de mapas, una cuenta tuya en algún sitio). Una app nombra las claves que necesita, nunca sus valores: das cada una una sola vez, y se guarda en tu bóveda ([Guardar claves en la bóveda](/guide/connections#keep-keys-in-the-vault)), donde los agentes la usan por su nombre sin verla.

- En la página de la app, **Una clave que necesita** (o **Claves que necesita**) bajo el formulario enumera cada una: qué es, su nombre en la bóveda, una línea sobre cómo conseguirla, un cuadro donde pegarla y **Obtener una**, que abre la página donde se consigue.
  - Pulsa **Ejecutar**: la clave va primero a la bóveda y luego empieza la ejecución.
  - Una clave que la bóveda ya tiene se muestra como **Guardado**, con sus últimos caracteres y **Cambiar**; una que la app puede dispensar está marcada como **opcional**.
- Cuando instalas una app desde un archivo, su tarjeta también pide sus claves: dalas entonces, o en su primera ejecución.
- Cuando un agente la ejecuta por ti en una sesión, su tarjeta ahí pide una clave que le falta; la clave va directa a la bóveda, nunca a la conversación.
- Una clave que solo necesita una parte de una app (la clave de Zotero de la Lista de lectura, para **Sincronizar con Zotero**) no se pide en su formulario: su página la pide la primera vez que usas esa parte.

Una ejecución sin una clave que necesita no empieza. En su formulario se te pide ("Necesaria para ejecutarla"). Desde la API, una programación o filas de un CSV, la ejecución se rechaza y dice qué clave agregar (en su página, o en **Apps → Apps conectadas → Claves** con ese nombre). Cuando una clave que guardaste todavía no puede ir a un sitio al que la app la envía, su fila lo indica, con **Permitirla**.

Algunas apps usan un modelo a través de OpenRouter (uno que dibuja imágenes, por ejemplo). Esas piden tu **Clave de API de OpenRouter** del mismo modo, con **Obtener una**.

- Se guarda en [Configuración → Modelos](/settings?s=models) en lugar de en la bóveda, para tus otras apps y también para Custom, y el modelo se agrega solo a tus modelos la primera vez que se ejecuta la app.
- Un modelo que se ejecuta en Ollama, vLLM o un endpoint se configura a mano en Configuración → Modelos: hasta que lo esté, una ejecución se rechaza y dice qué modelo y cómo.

### Dónde trabaja una ejecución

Cada ejecución recibe una carpeta nueva propia, dentro de una carpeta `hydor-apps` en tu carpeta personal, con el nombre de la app y la hora.

- Una app puede indicar una carpeta en su lugar (ver [Quién lo hace](#who-does-it)); entonces todas las ejecuciones trabajan ahí.
- Cuando el formulario pide un **Proyecto** y eliges uno, la ejecución trabaja en la carpeta del proyecto; los archivos que adjuntas se guardan aparte, sin mezclarse con ella.

La sesión de una ejecución que inicias desde el formulario aparece en la lista de sesiones de la barra lateral como cualquier otra, con el nombre de la app y tus primeras respuestas como título. Las ejecuciones desde la API, otros agentes, una página pública o filas de un CSV se archivan, así que no aparecen en la lista y se muestran bajo su app.

## Pide a un agente que ejecute una app por ti

No tienes que abrir una app para usarla: pide lo que hace en cualquier sesión (“Planifica un viaje de 4 días a Lisboa en mayo para los dos”) y el agente la ejecuta ahí.

![Una sesión donde el agente ejecutó el Planificador de viajes: su tarjeta bajo la respuesta, con el estado de la ejecución y su vista](images/apps-agent-card.webp)

```mermaid
flowchart TD
  A[Pides lo que hace una app] --> B[El agente encuentra la app y le pasa lo que dijiste]
  B --> C{¿Está la app en tu lista de apps que se ejecutan sin preguntar?}
  C -- Sí --> E[La app se ejecuta]
  C -- No --> D[Su tarjeta pregunta primero: Ejecutar, Ejecutar siempre o No ejecutar]
  D -- Ejecutar o Ejecutar siempre --> E
  D -- No ejecutar --> G[El agente hace el trabajo de otra manera, o te pregunta]
  E --> F[La tarjeta sigue la ejecución y muestra su respuesta]
  F --> H[El agente dice en una línea qué resultó]
  H --> I[Pides un cambio y la ejecución de la app actualiza su tarjeta]
```

1. **El agente encuentra la app.** Elige la app que hace lo que pediste y le pasa lo que dijiste: el lugar, los días, quiénes van.
   - Cuando tu mensaje pide con claridad lo que hace una de tus apps, al agente se le indica cuál es junto con tu mensaje, así que la ejecuta en lugar de hacer el trabajo por su cuenta.
   - Si tienes muchas apps, las busca por lo que hacen (por palabras, y por significado cuando la búsqueda por significado está activada) y elige entre las veinte que mejor encajan.
2. **Su tarjeta pregunta primero**, a menos que la app esté en tu lista de apps que se ejecutan sin preguntar (más abajo). La tarjeta dice “An agent wants to run this app for you.” y muestra:
   - el icono y el nombre de la app, lo que hace y **Lo que hace** (sus pasos en orden, hasta seis, y luego “y 3 más”);
   - **De tu mensaje:** y lo que tomó de tus palabras;
   - **Última ejecución:** (cuánto tardó la última y cuánto costó) y **Sobre esta app**, que abre la página de la app.
3. **Completa lo que falta.** Cuando la app necesita algo que no dijiste, las preguntas pendientes también aparecen en la tarjeta.
   - Si necesita una clave que aún no has dado, se la pide ahí, y va a tu bóveda, no a la conversación.
   - Completa las marcadas con un **\*** rojo y deja vacías las opcionales si no te importa.
   - Las preguntas sobre ti que tu mensaje no cubrió aparecen rellenadas desde **Sobre ti** (o con tu última respuesta); una app de tu lista las toma tal cual.
   - Si una pregunta no pudo tomar tu respuesta tal como la dijiste (“en mayo” para una fecha), debajo se muestran tus palabras.
4. **Pulsa un botón.** **Ejecutar** ejecuta la app una vez; **Ejecutar siempre** pone la app en tu lista y la ejecuta, de modo que su tarjeta ya no pregunta; **No ejecutar** cierra la tarjeta y no ejecuta nada: el agente hace el trabajo de otra manera, o te pregunta.
   - Mientras la tarjeta espera, la sesión muestra **Te necesita**, y la bandeja de entrada la incluye.
   - Una app de tu lista sigue mostrando su tarjeta cuando necesita detalles que tu mensaje no incluyó; ahí los botones son **Ejecutar** y **Ahora no**.
   - La sesión propia de una tarea programada ejecuta las apps sin preguntar: tú configuraste la tarea y no hay nadie para responder.
5. **La tarjeta sigue la ejecución.** Se queda en la conversación, bajo la respuesta del agente: en qué punto va y los pasos que van pasando, y luego su respuesta tal como la muestra la app (su vista, con sus páginas y botones; **Respuesta simple** muestra la tarjeta y las tablas).
   - Una pregunta que haga uno de sus pasos (una de tipo “Déjame…”) también espera ahí.
   - **Abrir** va a la página de la ejecución, y el nombre de la app, a la app.
6. **El agente te cuenta qué resultó**, en una o dos líneas; la respuesta propia de la ejecución se queda en la página de la ejecución.
   - Cuando la respuesta de la app no encaja con lo que pediste y el agente responde por su cuenta, quita la tarjeta de la app de la conversación para que recibas una sola respuesta, no dos; la ejecución se queda en las ejecuciones de la app.
   - Una ejecución larga continúa después de que el agente deja de esperar: su tarjeta sigue mostrándola y, cuando termina, el agente recibe su respuesta (sin que se muestre ningún mensaje tuyo) y responde, con la tarjeta moviéndose bajo esa respuesta.
   - Una respuesta más alta que la pantalla se muestra desde arriba, con las palabras del agente sobre ella encima; el resto queda a un desplazamiento, y **Último** va al final.
7. **Pide un cambio** en lo que dio la app (“Cambia los días 2 y 3”, “Más corto y más cálido”, “Agrega una columna con el precio”), y el agente se lo pide a la app en lugar de responder junto a la tarjeta.
   - El agente propio de la ejecución hace el cambio (consulta [Pedir cambios al resultado](#ask-for-changes-to-the-result)), la tarjeta se mueve bajo la respuesta del agente con la nueva respuesta, y el agente dice en una línea qué cambió.
   - Una pregunta nueva (otra ciudad, otras fechas) es una nueva ejecución de la app.

Sus ejecuciones muestran **Desde una sesión** en las ejecuciones de la app.

La página de cada app tiene **En tus sesiones** junto a su formulario, con el interruptor **Los agentes pueden usarla** (tus propias apps lo tienen también en **API y uso compartido**).

- Si lo desactivas, los agentes dejan de ejecutar esa app; vuelve a activarlo cuando quieras. Todas las apps empiezan con él activado.
- Los bloques de construcción, y las apps hechas para usarse en su propia página (con una pantalla, o una vista de lo que guardan), lo indican ahí, y los agentes no las ejecutan.
- Cuando una app tuya hace lo mismo que una ya preparada, los agentes prefieren la tuya.

**Ejecutar sin preguntar** en [Configuración → Apps](/settings?s=apps&find=Run%20without%20asking) enumera las apps que los agentes ejecutan sin preguntar antes: la **×** junto a una hace que los agentes vuelvan a preguntar, y **Agregar una app** agrega una antes de que te hayan preguntado.

A cada sesión se le informa de tus apps: las pocas que más ejecutas con lo que hacen, y las demás por nombre, hasta 40 en total. Si tienes más, los agentes encuentran las otras cuando una petición lo requiere.

El agente le dice a la app el idioma en que le escribes, y la app responde en él.

## Lo que las apps saben de ti

Muchas apps preguntan lo mismo cada vez: tus unidades, tu moneda, dónde vives, lo que comes, los servicios de streaming que pagas, tus campos de investigación. Los guardas una sola vez en **Sobre ti**, en [Configuración → Apps](/settings?s=apps&find=About%20you), y las apps rellenan esas preguntas a partir de ahí.

![Configuración → Apps: Sobre ti, qué programa ejecuta las apps ya preparadas y las apps que se ejecutan sin preguntar](images/apps-about-you.webp)

Una app que se abre en una página propia (Paper radar, Citation alerts, Deadline radar…) rellena también su **Configuración** y su primera página con ello: una pregunta necesaria aparece ahí rellenada, y las demás se pliegan en una línea con **Cambiar**. Una respuesta que guardes ahí y que sea igual a la de Sobre ti sigue a Sobre ti cuando la cambies; una que cambies es propia de la app.

- **Tú**: **Dónde vives** (como lo escribirías, “Thessaloniki, Greece”), **País**, **Idioma**, **Unidades** (métricas o imperiales) y **Moneda**.
- **Vida en casa**: **Lo que comes**, **Personas en casa**, **Servicios de streaming** y **Equipos que sigues**.
- **Investigación**: **Tus campos**, **Temas que sigues**, **Congresos y revistas que lees**, **Tú como autor** (tu nombre como aparece en tus artículos, con tu ORCID o tu id de OpenAlex si quieres) y **En qué puedes ejecutar cosas** (“una laptop y una GPU de 24 GB”).

**Vida en casa** e **Investigación** se mantienen plegadas en una línea hasta que las abres. Cada cambio se guarda al hacerlo; separa los elementos de una lista con comas.

Lo que dejas vacío se deduce donde se puede, y aparece en gris con su origen: el país, de tu zona horaria; las unidades y la moneda, del país; el idioma, del que usas en Hydor. Si defines uno tú, ese gana.

Sobre ti es un registro corto que nunca crece solo: solo tú lo cambias, aquí o con **Recordar para todas las apps** en un formulario. Un agente que quiera cambiarlo te pregunta primero, siempre. Las páginas públicas nunca lo ven: las ejecuciones de sus visitantes parten de nada tuyo.

Una ejecución también escribe en un idioma. Es el primero de estos que se aplique:

1. el de su página, cuando la ejecutas desde un formulario o una prueba;
2. el que usas para escribirle a un agente, cuando ejecuta una app por ti;
3. el propio de un visitante, en una página pública;
4. el **Idioma** de Sobre ti, y si no, inglés.

**Ejecutar de nuevo desde aquí** y los botones de su vista mantienen el mismo. Las apps hechas para responder en tu idioma (consulta [Apps con pasos](#apps-with-steps)) lo hacen; las demás responden como fueron escritas.

## Seguir una ejecución y leer su resultado

La página de la ejecución muestra el nombre de la app, las respuestas que recibió en una línea (“Lisboa · 2026-11-20 · 3”), de dónde vino (“Desde el formulario”, “Ejecución de prueba”, “Desde la API”, “Desde otro agente”, “Página pública”, “Fila 3”) y cuándo empezó. Cuando ha terminado, **Ejecutar de nuevo**, en la parte superior, abre el formulario rellenado de la misma manera.

![Una ejecución terminada: de dónde vino, la tarjeta de estado y el resultado en la vista de la app](images/apps-run.webp)

La línea de estado indica cómo avanza la ejecución. Si falla una actualización, el último resultado sigue visible con una advertencia. Vuelve a intentarlo para ver si hay cambios. Si la ejecución debe devolver campos específicos, necesita una respuesta válida para terminar correctamente.

- **Esperando su turno**, **Iniciando…** o **Funcionando** con el tiempo transcurrido. Mientras trabaja, ves sus últimos pasos (“Buscó en la web”, “Leyó una página”, “Actualizó el plan”) y el comienzo de lo último que dijo el agente.
- **Necesita tu aprobación en la sesión** o **Tiene una pregunta para ti en la sesión**: el agente te está esperando. Abre la sesión para responder; las aprobaciones también aparecen en [la bandeja de entrada](/inbox).
- **Terminada en** el tiempo que tardó, con lo que costó.
- **Detenidas**, o **No terminó** con el motivo.

```mermaid
flowchart LR
  A[Esperando su turno] --> B[Iniciando]
  B --> C[Funcionando]
  C <--> D[Te necesita]
  C --> E[Terminada]
  C --> F[Fallida]
  C --> G[Detenidas]
```

Cuando una app con pasos no pudo conseguir algo que buscaba (un sitio que no admite programas, un servicio que limita las solicitudes), una línea discreta debajo lo indica, por ejemplo **No se pudieron conseguir 3 cosas**, plegada: un clic abre la lista (consulta [Cuando la web deja en la estacada a un paso](#when-the-web-lets-a-step-down)).

Al abrir una ejecución terminada, ves el resultado. Si la app tiene [su propia vista](#its-view), elige **Respuesta simple** para leer los campos y las tablas y luego **Vista de la app** para volver. Si la app no tiene vista propia, el resultado se muestra en los siguientes formatos.

- Los campos de respuesta cortos (texto, números, fechas, enlaces, sí o no) van juntos en una sola tarjeta.
- El texto largo, las listas y las tablas tienen cada uno su tarjeta bajo su encabezado. El texto largo tiene un botón **Copiar**; las tablas tienen **Copiar** y **CSV** (una descarga), y una columna de imágenes las muestra pequeñas (un clic abre una en grande).
- Imágenes, videos, sonidos y archivos: las imágenes en una cuadrícula (un clic abre una en grande y las flechas recorren las demás), los videos y sonidos para reproducir, los demás archivos para descargar. Lo que está en otro sitio (un video en YouTube, una página) se abre allí.
- Las tarjetas (una comparación, un itinerario, una receta, un gráfico…) se muestran igual de anchas que el resto, dibujadas como en una conversación, bajo su encabezado salvo que la tarjeta tenga un título propio.
  - Al apuntar a una, aparece lo que tiene una tarjeta en una conversación: **Mostrar los datos**, **Copiar como texto**, **Pantalla completa** y, bajo **…**, **Fijar en un tablero** (la tarjeta del tablero indicará entonces que viene de esta ejecución) y la tarjeta como imagen.
- En un teléfono, una tabla demasiado ancha para la pantalla se muestra como una tarjeta por cada fila.

En una app con pasos, el resultado se va completando mientras la ejecución trabaja: cuando termina cada paso, lo que encontró aparece bajo la tarjeta de estado tal como se verá cuando la ejecución termine (por ejemplo, el clima, los eventos y el mapa de un viaje, mientras su agente aún planifica los días), y la tarjeta de estado se queda arriba con los pasos que van pasando.

- En una vista, una parte cuya respuesta aún no existe no aparece hasta que exista, y una página con partes pendientes dice **Todavía trabajando en esta parte…**.
- La vista se abre en la primera página que tiene algo que mostrar, y las pestañas de las páginas que aún no tienen nada se ven atenuadas (aun así puedes abrirlas).
- Lo que marques o elijas mientras tanto se conserva, pero los botones que la ejecutarían de nuevo, iniciarían otra app, pedirían un cambio o cambiarían lo que conserva esperan, atenuados, hasta que la ejecución termine. Cuando termina, la vista va a su primera página, a menos que hayas elegido una tú.
- Las imágenes de la web se muestran de inmediato; los archivos que los pasos crearon en esta computadora se muestran cuando la ejecución termina.
- Lo mismo vale para la tarjeta de la app en una conversación y para su página pública.

La respuesta propia del agente viene a continuación. Está abierta, bajo **Respuesta**, cuando la app no tiene campos de respuesta; si los tiene, está plegada bajo **La respuesta del agente**. **Lo que se preguntó** (plegado) enumera las respuestas que recibió la ejecución.

Se le recuerda una vez al agente si termina sin entregar los campos de respuesta. Una ejecución que termina sin respuesta ni resultado cuenta como fallida (“El agente terminó sin una respuesta”).

Al final, **Ejecutar de nuevo con estas respuestas** abre el formulario rellenado de la misma manera, listo para cambiar y ejecutar. Los archivos no se conservan: vuelve a elegirlos.

**Abrir la sesión** (en un teléfono, **Sesión**), en la parte superior, abre la conversación completa de la ejecución.

### Su vista

La vista de una app está hecha para su respuesta: páginas que la muestran en elementos propios (tarjetas, líneas de tiempo, gráficos, listas para ir marcando) y botones que hacen cosas con ella.

![La página Día a día del planificador de viajes: una línea de tiempo donde se puede marcar cada mañana, tarde y noche](images/apps-view.webp)

- Abre las **Páginas** desde las pestañas de la parte superior. Usa las flechas del teclado para cambiar de pestaña, Inicio para ir a la primera y Fin para ir a la última. En las páginas de detalles, como la de un día de viaje, puedes volver desde la parte superior.
- **Marcas y elecciones**: lo que marcas (una reserva hecha, una acción realizada) se queda con la ejecución, en todos los dispositivos; los filtros y las selecciones (un tema, un responsable) duran mientras la página está abierta.
- **Botones que la ejecutan de nuevo**: **Relajado** o **+ Un día más** en un viaje, **Formal** en una carta, un cuadro de preguntas nuevas sobre el mismo documento. Cada uno pregunta primero y luego inicia una nueva ejecución con tus otras respuestas tal como estaban (también sus archivos) y la abre.
- **Botones que inician otra app**: **Investigación** en una noticia o en el entorno de un viaje, **Profundizar** en un hallazgo: cada uno pregunta primero, luego inicia la ejecución de esa app y la abre.
- **Copiar**: una parte para pegar en otro sitio (un correo, una carta, las preguntas que hacer).
- **Mapas, gráficos, imágenes y videos**:
  - un mapa de los lugares de su respuesta (arrástralo y haz zoom; un lugar muestra su nombre y un clic en él puede abrir su página);
  - un gráfico o un gráfico 3D (apunta a una barra o a un punto para leerlo, acércate, gira uno 3D);
  - imágenes que se abren en grande (una entrada sin imagen, o cuya imagen no se puede cargar, se muestra sin ella y su texto ocupa el espacio);
  - videos y sonidos para reproducir, desde un archivo o desde YouTube o Vimeo.
- En una app propia, una vista también puede pedir un cambio en el resultado (consulta [Pedir cambios en el resultado](#ask-for-changes-to-the-result)), ejecutar uno de sus otros flujos o guardar un registro en lo que conserva.

Los mapas, los gráficos y los dibujos propios de una vista cargan sus bibliotecas desde la web (y los mapas, el mapa mismo, de OpenFreeMap, claro u oscuro según la app), así que este dispositivo necesita conexión.

Una vista se muestra en la página de la ejecución, en el **Resultado** de su sesión y en la página pública de la app, donde sus páginas y marcas funcionan pero nada llega a la app (ni ejecutar de nuevo, ni nuevas ejecuciones, ni nada que se conserve).

Una vista todavía no puede colocar un campo de tarjeta entre sus propios bloques: **Respuesta simple** muestra las tarjetas. Para una respuesta que una tarjeta dibuja bien, un campo de tarjeta es el camino más sencillo, y una vista sirve para lo que ninguna tarjeta dibuja.

## Pedir cambios en el resultado

Una ejecución no es definitiva. Al pie de la página de la ejecución, un cuadro dice **Pide un cambio en el resultado…** (o **Pide un cambio…** cuando la app no tiene campos de respuesta).

![El cuadro al pie de la página de una ejecución, con un cambio escrito](images/apps-followup.webp)

1. Escribe qué quieres cambiar, por ejemplo, “Deja más tiempo libre el día 2”. En una app lista para usar, también puedes elegir un cambio sugerido y editarlo antes de enviarlo.
2. Pulsa Enter o el botón de flecha. Shift+Enter empieza una línea nueva. En un teléfono, Enter empieza una línea nueva: toca la flecha para enviar.

El seguimiento va a la sesión de la ejecución. El agente hace el trabajo y entrega lo que cambió: las partes que omite se quedan como estaban y el resultado de la página se actualiza.

- Cada seguimiento aparece bajo **Seguimientos** con la respuesta del agente, y con **Resultado actualizado** cuando el resultado cambió.
- La tarjeta de estado dice entonces **Actualizado en …**, o **Respondido en …** cuando el seguimiento solo necesitaba una respuesta (una pregunta, un agradecimiento).
- Si envías un seguimiento mientras el agente aún está trabajando, espera con la nota “esperando su turno” y llega al agente cuando termine el turno actual.
- Un seguimiento puede tener hasta 20.000 caracteres.

Una app con pasos también admite seguimientos, una vez que su ejecución ha terminado. El primero inicia una sesión para la ejecución con el agente propio de la app (su nivel, o **Estándar** si no tiene ninguno), sus herramientas y la carpeta de la ejecución, dentro de lo que queda del máximo que puede gastar una ejecución.

- Al agente se le dice qué hace la app y cuáles son sus pasos en orden, y encuentra en la carpeta de la ejecución las respuestas que recibió el formulario, el resultado tal como está y lo que dio cada paso.
- La mayoría de los cambios solo necesitan eso (otro orden, algo más corto, algo quitado o añadido, un detalle corregido); algunos necesitan una consulta con sus herramientas.
- Cuando lo que pides es en realidad otra pregunta (otra ciudad, otras fechas), el agente lo dice y te indica **Ejecutar de nuevo** con esas respuestas.
- Los seguimientos posteriores van a la misma sesión, y lo que cuestan se suma al costo de la ejecución.

Algunas ejecuciones no admiten seguimientos:

- Las ejecuciones desde una página pública, una ejecución cuya sesión se eliminó y una cuya sesión está abierta en otro programa (continúala allí).
- Una ejecución con pasos no admite ninguno mientras trabaja, cuando no terminó (ejecútala de nuevo) o cuando ejecutó otro de los flujos de la app (el formulario o el botón de una pantalla). Si se eliminó su sesión de cambios, el siguiente seguimiento inicia una nueva.

## Trabajar con la sesión de una ejecución

Una ejecución con pasos tiene una sesión una vez que pides su primer cambio. Abierta desde la barra lateral, la sesión de una ejecución muestra primero el **Resultado**, la misma vista que la página de la ejecución, con un interruptor a **Conversación** en la parte superior. (**Abrir la sesión** en la página de la ejecución va directamente a la conversación.)

El cuadro de mensajes de la sesión dice entonces **Pide un cambio en el resultado…**: todo lo que envíes ahí es un seguimiento, igual que en la página de la ejecución, y un borrador que empieces en un sitio pasa al otro.

- En la vista **Resultado**, las tarjetas de aprobación del agente aparecen bajo el resultado, así que puedes aprobar o rechazar ahí. Cuando tiene una pregunta, una tarjeta dice **Tiene una pregunta para ti.** con **Responder**, que cambia a la conversación.
- En la conversación, el momento en que el agente entrega su resultado aparece como **Resultado entregado**, con **Abrir el resultado**.
- Si lo que entregó no encajaba en los campos de respuesta, aparece **El resultado aún no encajaba en los campos de respuesta** y lo que estaba mal; el agente lo corrige y lo entrega de nuevo.

## Detener una ejecución o quitarla

- **Detener** (arriba mientras una ejecución está en marcha): una ejecución que espera en la cola termina de inmediato; una que está funcionando se interrumpe y muestra **Detenidas**.
- Cuando una ejecución ha terminado, el botón de la papelera (**Quitar de la lista**) pregunta “¿Quitar esta ejecución?” y la saca de la lista de ejecuciones de la app. La sesión se queda: elimínala desde el menú de la sesión si quieres que desaparezca también.

## Ver todas las ejecuciones de una app

La página de una app propia tiene cuatro pestañas: **Ejecutar**, **Ejecuciones**, **Para cada fila** y **API y uso compartido**. **Ejecuciones** muestra cuántas se ejecutaron hoy y enumera todas, las más recientes primero: las respuestas que recibió, de dónde vino, hace cuánto, su costo y su estado. **Mostrar ejecuciones anteriores** carga más, de 50 en 50.

Las apps ya preparadas no tienen pestaña Ejecuciones: encuentra sus ejecuciones en **Últimas ejecuciones** en la página Apps, o como sesiones en la barra lateral.

## Elegir qué crear

**Nueva app** → **Elegir qué crear**, el mosaico **Crear una app**, o [/apps/make](/apps/make) abre **¿Qué quieres crear?**: una única puerta de entrada para una nueva app.

![¿Qué quieres crear?: un cuadro grande, tres frases para empezar y los tipos de app como tarjetas con un dibujo de cada una](images/apps-make.webp)

- **Un cuadro grande.** Cuenta con tus propias palabras quién la usa y qué hace en ella, o toca una de las tres frases que hay debajo, y luego pulsa **Inicio**.
  - Inicio crea la app (una carpeta propia, un proyecto y su tarjeta en la página Apps) y abre una conversación con el Creador de apps.
  - Antes no se pregunta nada más: el agente sugiere un nombre y puedes cambiarlo después.
- **O empieza desde una idea**: tarjetas pequeñas con un dibujo de la primera pantalla de cada tipo (una página de destino con lista de espera, una herramienta interna, un SaaS, una app con agentes trabajando, un sitio de contenido, una app de IA, un portafolio, un directorio, una tienda, reservas, cursos, un marketplace, una comunidad y una app en tiempo real).
  - Al tocar una, se añade al cuadro. Son ideas para empezar, no plantillas.
  - Un portafolio o sitio personal que no guarda nada se crea como páginas publicadas en un enlace propio, sin servidor que alquilar y sin claves que conseguir; solo un formulario de contacto que guarde mensajes lo convertiría en una app web.
- Con **Detalles técnicos** activado, también puedes indicar el nombre, y cada idea dice para quién es y qué **Suele necesitar** una app así.
- **O una herramienta pequeña, sin páginas propias**, debajo de ellas: una app de agentes (un solo trabajo, un formulario de entrada y una respuesta de salida, sin que nadie inicie sesión). **Descríbela a un agente**, **Empezar desde cero** e **Instalar desde un archivo** están ahí; consulta [Crea tu propia app](#make-your-own-app).

**Las etapas.** El agente te guía por ellas. Con **Detalles técnicos** activado, la página de la app muestra en qué punto está:

1. **Resumen**: un esbozo de para qué sirve, quién la usa, qué guarda y quién puede ver qué, antes de crear nada.
2. **Diseño**: dos o tres aspectos, cada uno una pequeña página con la primera pantalla de la app, lado a lado en una tarjeta como imágenes (computadora y teléfono, oscuro y claro). Elige uno y di qué quieres tomar de otro.
3. **Construir**: escribe la app, con un paso por cada cosa que funciona; **Volver a antes de esto** regresa a uno anterior.
4. **Comprobar**: Hydor prueba lo que la app dice que hace y mira sus páginas en un navegador, y el agente la prueba en una pantalla del tamaño de un teléfono.
5. **Lanzamiento** y **Ejecutar**: [Lanza una app web y mantenla en marcha](#launch-a-web-app-and-keep-it-running).

**Por qué desde cero.** Un agente escribe cada app con lo que mejor le conviene ([Una app web creada desde cero](#a-web-app-built-from-scratch)), sin un framework propio de Hydor: Hydor probó uno, y construir con él costó de dos a tres veces más en uso del modelo, con las mismas comprobaciones superadas.

**En una conversación.** Cuando pides una app a un agente y no dices de qué tipo, puede mostrar **¿Qué tipo de app es?** en una tarjeta con las mismas ideas. Elige una y pulsa **Usar este tipo**, o **Tú decides**; un tipo que el agente considera adecuado aparece marcado como **Parece encajar**.

## Crea tu propia app

Hay cuatro formas de empezar:

- **Desde cero**: **Nueva app** → **Empezar desde cero** en la página de Apps, o ve a [/apps/new](/apps/new).
- Para empezar **con una descripción**, elige **Descríbelo** en la página Nueva app. Indica qué le darás a la app y qué quieres recibir, o edita un ejemplo. Pulsa **Empezar una sesión**.
  - Pulsa Enter para empezar la sesión y Shift+Enter para empezar una línea nueva. Al cambiar a **Crear a mano**, la descripción y el borrador manual se conservan por separado.
  - Se empieza una sesión de inmediato con el **Creador de apps** ([Agentes](/guide/agents)) y se abre, con tus palabras como primer mensaje, con el programa y los permisos que elegiste la última vez. El Creador de apps piensa con **Mejor** (consulta [Niveles](/settings?s=models&find=Tiers)).
  - **Ninguna app hace eso todavía**, cuando una búsqueda en la página de Apps no encuentra nada, empieza una sesión del mismo modo con lo que buscaste.
  - **Nueva app** → **Descríbela a un agente** abre directamente **Descríbelo**.
  - Antes de crear nada, el Creador de apps lee las apps ya hechas más parecidas a la tuya y muestra un boceto de la app (consulta [El boceto](#the-sketch)). Cuando le dices que la cree, hace la app, la prueba y te la entrega.
- **Desde una app ya hecha**: ábrela y pulsa **Hacerla mía** (en un teléfono, **Editar**).
- **Desde una sesión que fue bien**: bajo la última respuesta del agente en un turno en el que usó una herramienta o mostró una tarjeta, pulsa **Hacer esto de nuevo…** (las flechas circulares, junto a **Leer en voz alta**) → **Convertir en app**. O bien, en el menú de la sesión (⋯), **Más** → **Guardar como app**, que parte del último turno.
  - La página dice "Drafting an app from the session…" mientras el modelo auxiliar lee tus mensajes hasta esa respuesta, la propia respuesta con sus tarjetas y las herramientas que llamó el agente.
  - Encuentra el mensaje con el que empezó el trabajo. Las partes que cambiarían de un uso a otro se convierten en preguntas, y lo que dijiste después ("en euros", "más corto", "ese no") pasa a la tarea, como lo que quieres cada vez.
  - Las tarjetas de la respuesta se convierten en campos de tarjeta de la respuesta, y sus palabras junto a ellas, cuando son más de una línea o dos, en un **Resumen**. Una respuesta sin tarjetas se convierte en campos de respuesta de los otros tipos.
  - Tus respuestas en la sesión pasan a ser su primer ejemplo, **De la sesión**, con comprobaciones tomadas de la respuesta (cada campo obligatorio rellenado, una tarjeta que cumpla con tantos elementos como la de la respuesta).
  - El borrador conserva el programa, el modelo, el esfuerzo, el modo y el agente de la sesión.
  - Cuando el agente llamó herramientas que un paso puede llamar por sí mismo (leyó una página, buscó en la web), el borrador también tiene pasos: esas llamadas como pasos de herramienta, con las respuestas del formulario donde corresponden, y luego un paso de modelo o de agente para el resto.
  - Los pasos que no cuadran se omiten y se conserva la tarea para un solo agente; revisa los pasos y pruébala antes de guardarla.
  - Si el modelo auxiliar no puede redactar el borrador, recibes la solicitud tal como era, en una sola pregunta **Solicitud**, con una nota que explica el motivo; el modelo auxiliar se define en [Configuración → Agentes → Modelos](/settings?s=models&find=Helper%20model).

  En la parte superior de la página, **¿Qué cambia cada vez?** muestra tu solicitud con las palabras que sustituye cada pregunta resaltadas en color.

  - Haz clic en una para conservar esas palabras tal como están: su pregunta sale del formulario y las palabras vuelven a la tarea.
  - Selecciona otras palabras y **Preguntar esto cada vez** las convierte en una pregunta propia, colocada en la tarea donde estaban.
  - Las pestañas de debajo funcionan como en cualquier app.

  **Hacer esto de nuevo…** → **Ejecutar cada…** abre en cambio el formulario de una nueva [tarea programada](/guide/tasks) con lo que pediste en ese turno, para ejecutarla según un horario tal cual. Ninguna de las dos opciones se ofrece en una sesión confidencial.

También puedes pedirle a un agente, en cualquier sesión, que te haga una app (consulta [Preguntar a un agente](#ask-an-agent)). Los agentes que crean apps hacen que piensen con un nivel, el más bajo que haga bien el trabajo:

| Nivel | Para |
| --- | --- |
| **Rápido** | trabajos breves y claros (un resumen, dar formato, una consulta) |
| **Estándar** | la mayoría de las apps |
| **Mejor** | investigación y razonamiento difícil |
| **Máximo** | rara vez |

Puedes cambiarlo en **Quién lo hace** (consulta [Quién lo hace](#who-does-it)).

En **Crear a mano**, haz clic en el nombre o la descripción para cambiarlos. Elige la sección que quieras editar. En pantallas anchas, cada sección muestra un resumen, como el número de preguntas o el agente elegido.

![El creador en una app guardada: las pestañas Lo que hace, Forma, Respuesta, Diseño, Ejemplos y Configuración, y el formulario con su vista previa](images/apps-builder.webp)

- Las pestañas son **Lo que hace** primero, luego **Forma**, **Respuesta**, **Diseño**, **Ejemplos** y **Configuración**.
- **Configuración** contiene quién lo hace, sus herramientas, sus límites, lo que conserva, si responde en el idioma de la persona, si es un bloque y, una vez guardada, su carpeta y sus versiones, cada cosa plegada en una línea que dice cómo está configurada hasta que la abres.
- Las secciones aparecen a la izquierda en pantallas anchas y encima del editor en ventanas estrechas. Usa los botones debajo de cada sección para retroceder o avanzar.
- En una pantalla ancha, **Forma** y **Respuesta** tienen al lado una **Vista previa** que cambia mientras escribes: el formulario tal como lo pregunta la página de la app, y una respuesta inventada tal como la muestra una ejecución.

Rellénalas, pruébala con **Ejecución de prueba** y pulsa **Crear**. Se abre la página de la app, lista para ejecutarse.

### El boceto

La primera respuesta del Creador de apps para una app nueva es una tarjeta en la conversación, un boceto de la app antes de que se cree nada:

![El boceto de una app nueva del Creador de apps: qué pregunta, lo que hace, lo que obtienes, qué supuso y sus preguntas, con Crearla](images/apps-sketch.webp)

- su icono, nombre y descripción, marcados con "A sketch: nothing is made yet";
- **Qué pregunta**: su formulario, tal como lo preguntará la página de la app;
- **Lo que hace**: sus pasos en orden, con palabras, cada uno con el icono de su tipo (**Usar una herramienta**, **Pedir a un modelo**, **Preguntar a un agente**…), y una línea como "A run takes about 1–3 min and costs about $0.10–0.40", una estimación aproximada a partir de esos pasos (consulta [Lo que cuesta una ejecución](#what-a-run-costs));
- **Lo que obtienes**: una respuesta inventada en la vista que tendrá, o como la tarjeta sencilla;
- **Claves que necesita**, cuando llama a un servicio que necesita una: las das antes de su primera ejecución;
- **Qué supuso**, una línea por cada supuesto, y como máximo tres preguntas cuyas respuestas cambian el diseño, cada una con sus respuestas probables para hacer clic.

**Crearla** envía "Build it." y las respuestas en las que hiciste clic como tu mensaje, y el Creador de apps la crea; lo que dejes sin marcar queda como lo había supuesto. **Cambiarla…** coloca el cursor en el cuadro de mensaje, para que digas qué cambiar: la vuelve a bosquejar. Una vez que respondiste, la tarjeta se queda en la conversación sin sus botones. Cuando le pides que cambie una app que ya tienes, o que simplemente la cree, la crea sin boceto.

### Nombre, descripción e icono

- Haz clic en el icono para elegir su color (11 colores) y su imagen (32 iconos).
- **Nombre** (obligatorio, hasta 60 caracteres), por ejemplo "Planificador de viajes".
- Una descripción: lo que hace, en una frase (hasta 300 caracteres).

La dirección de la app sale de su nombre al crearla ("Trip planner" se convierte en `trip-planner`). Si la renombras después, la dirección se mantiene, de modo que los enlaces, las claves y la herramienta que llaman otros agentes siguen funcionando.

### El formulario

Las preguntas que alguien responde antes de cada ejecución. **Añadir una pregunta** añade una fila con:

- La pregunta, tal como la lee la persona ("¿Adónde?").
- Su tipo: **Texto corto**, **Texto largo**, **Número**, **Fecha**, **Opción**, **Sí / no**, **Archivo** o **Proyecto**.
  - En una pregunta de **Proyecto**, **Rellenado al principio** elige uno de tus proyectos: tu formulario empieza con él, y es el único proyecto que puede usar una ejecución que inicia otra persona. **Recordar la última respuesta** hace que tu formulario empiece con el proyecto que elegiste la última vez.
- **Obligatorio**: la ejecución no puede empezar sin ella.
- En **Opción**: las opciones, una por línea (si se deja vacío, ofrece Sí y No), y **Se pueden elegir varias**, que permite marcar más de una (la respuesta tiene entonces una opción por línea).
- **Texto de ayuda, ejemplo, valor predeterminado…** abre tres cuadros más: **Ayuda bajo la pregunta**, **Una respuesta de ejemplo** (se muestra en gris en el cuadro vacío) y **Rellenado al principio**. También ofrece otras dos formas de que la pregunta empiece rellenada, en lugar de preguntar cada vez:
  - **Rellenado desde**: un campo de [Sobre ti](#what-apps-know-about-you) (**Sobre ti: Unidades**, **Sobre ti: Moneda**…). La pregunta parte de lo que la persona guarda allí. Una opción toma la que coincide (Métrico para métrico).
  - **Recordar la última respuesta**: la pregunta parte de la última respuesta de la persona en esta app, para lo que Sobre ti no tiene un campo (un tono, una fuente favorita). Una u otra; ninguna para un archivo.

Dónde se aplica **Rellenado desde**:

- En la página de la app, la pregunta se pliega en una línea bajo el formulario, a menos que sea **Obligatorio**.
- Las ejecuciones desde la API, las filas de un CSV, las programaciones y los agentes la toman cuando la omiten.
- Plegada, la línea bajo la pregunta dice de dónde viene ("From About you: Units").

El menú **⋯** de una pregunta tiene **Subir**, **Bajar** y **Quitar**. Bajo cada pregunta ves su marcador, como `{{destination}}`: así se refiere la tarea a su respuesta, y es el nombre con el que la conocen los programas. El marcador de una pregunta nueva sigue su redacción hasta que la tarea lo usa. Una app puede tener hasta 30 preguntas.

### La tarea

Lo que se le pide al agente que haga, con las respuestas incorporadas (hasta 30.000 caracteres; obligatoria). Escríbela como se lo pedirías tú mismo al agente, e indica cómo trabajar, no solo qué hacer.

- **Lo que hace** muestra el trabajo de la app como **Una tarea** (este cuadro), una **Lista** de pasos o un **Grafo** de ellos; consulta [Apps con pasos](#apps-with-steps). Una línea discreta indica, de forma aproximada, lo que tarda y cuesta una ejecución (consulta [Lo que cuesta una ejecución](#what-a-run-costs)).
- Los botones **Insertar** colocan el marcador de una pregunta donde está el cursor. Las preguntas que la tarea aún no usa aparecen resaltadas.
  - **hoy**, **ahora** y **día de la semana** insertan la fecha, la fecha y la hora, y el día de la semana donde estás.
  - **Sobre ti…** inserta **El idioma en el que escribir** (`{{language}}`) o un campo de [Sobre ti](#what-apps-know-about-you), como `{{me.units}}` (una lista entra como una sola línea; nada, en una ejecución desde una página pública).
- `{{question}}` se sustituye por su respuesta.
- El texto entre `{{#question}}` y `{{/question}}` solo se queda cuando la pregunta fue respondida (y no con No). El texto entre `{{^question}}` y `{{/question}}` solo se queda cuando se dejó vacía.
- **Vista previa**, al final de la fila de botones **Insertar**, muestra la tarea con el valor predeterminado de cada pregunta, o su nombre entre corchetes, rellenado, **hoy**, **ahora** y **día de la semana** tal como son ahora, y los valores de Sobre ti tal como los guardas. **Editar** vuelve atrás.

Las advertencias bajo el cuadro te avisan cuando un marcador no corresponde a ninguna pregunta (se queda como está escrito; los valores integrados `{{today}}`, `{{now}}`, `{{weekday}}` y `{{timezone}}` se rellenan solos) y cuando una pregunta obligatoria no se usa nunca en la tarea.

### La respuesta

Los campos que el agente rellena cuando termina. Se muestran como una tarjeta o una tabla, y los programas los reciben como JSON. Sin campos de respuesta, la respuesta del agente es la respuesta.

**Añadir un campo de respuesta** añade una fila con:

- Un encabezado ("Recomendación").
- Su tipo: **Texto**, **Texto largo** (texto con formato), **Número**, **Sí / no**, **Fecha**, **Enlace**, **Lista**, **Tabla**, **Imágenes, videos o archivos** o **Una tarjeta…**.
- **Obligatorio**: el agente debe rellenarlo.
- **Qué va aquí, para el agente (opcional)**: una indicación para el agente.
- En una **Tabla**: sus **Columnas**, cada una con un nombre y un tipo (**Texto**, **Número**, **Sí / no**, **Fecha**, **Enlace** o **Imagen**). **Añadir una columna** añade una; una tabla conserva al menos una.

El menú **⋯** de un campo de respuesta tiene **Subir**, **Bajar** y **Quitar**.

**Una tarjeta…** abre **Elegir una tarjeta**: las tarjetas en las que los agentes muestran respuestas durante una conversación (las [UI de respuesta](/answers)), con un cuadro para buscar una ("comparar", "receta", "mapa") y sus grupos, cada una dibujada en pequeño con un ejemplo.

- Elige una, y el campo muestra **Tarjeta:** y su nombre, con **Cambiar** para elegir otra.
- Su agente rellena entonces la tarjeta cuando termina, informado de lo que admite la tarjeta y con un breve ejemplo, y con imágenes solo de direcciones reales (una búsqueda, una página que leyó, un archivo de esta computadora).
- La tarjeta se muestra dondequiera que se muestre la respuesta: la página de la ejecución, el **Resultado** de la sesión, la tarjeta de la app en una conversación, la página pública y una ejecución de prueba (consulta [Sigue una ejecución y lee su resultado](#follow-a-run-and-read-its-result)). La **Vista previa** junto a la pestaña la dibuja con su ejemplo.
- Una app hecha solo con campos cortos y tarjetas se ve tan bien como una respuesta en una conversación, sin una vista propia.
- Las tarjetas que leen sus números de una hoja de cálculo o de un archivo todavía no se ofrecen en las apps.

Un campo **Imágenes, videos o archivos** (y una columna **Imagen**) admite lo que el agente encontró o creó: una dirección de la web o un archivo de esta computadora (una foto en tu carpeta de imágenes, un gráfico que dibujó, una grabación), cada uno con un pie de foto.

Hydor guarda una copia de un archivo de esta computadora y de una imagen de la web (hasta 15 MB), para que se muestre dondequiera que se muestre la respuesta; los videos de la web siguen siendo enlaces. Las ejecuciones de una página pública solo pueden apuntar a la web.

Hydor comprueba lo que entrega el agente: los números deben ser números, las fechas fechas reales, los enlaces direcciones web completas y los datos de una tarjeta lo que admite su tarjeta. Cuando algo no encaja, se le dice al agente qué corregir. Una app puede tener hasta 30 campos de respuesta, y una tabla hasta 16 columnas. Un campo de respuesta nuevo toma su nombre para los programas de su encabezado al guardar; después, el nombre se mantiene, de modo que los programas que lo leen siguen funcionando.

### Ejemplos

Los ejemplos son respuestas con las que probar la app, y comprobaciones de lo que devuelve una ejecución, para que puedas probar un cambio y notar cuándo la app empeora. **Añadir un ejemplo** añade uno: ponle un nombre si quieres, rellena sus respuestas y usa **Añadir una comprobación** por cada cosa que da una buena ejecución.

Una comprobación es una regla sobre los valores de la ejecución, como la regla de un paso: `{{answer.unread}} > 0`, `{{find.count}} = 3`, `{{reply}} contains Lisbon`. El botón **{ }** inserta un valor: las respuestas del formulario, lo que dieron los pasos, **Su respuesta** (`{{answer.field}}`) y **Su respuesta**.

Una app redactada a partir de una sesión empieza con un ejemplo, **De la sesión**: las respuestas de la solicitud de la que viene, con comprobaciones tomadas de la respuesta.

**Probarlos** ejecuta cada ejemplo como una ejecución de prueba, con la app tal como está en pantalla, guardada o no; el botón del matraz junto a uno prueba solo ese. Cada uno muestra cómo fue su última prueba, **Correcto**, cuántas comprobaciones fallaron o **No terminó**, con lo que tardó y lo que costó; un ejemplo abierto indica lo que vio cada comprobación fallida ("answer.unread is 2").

### Quién lo hace

La sección dice: "Runs go ahead without anyone watching, so pick a mode that does not stop to ask (Auto, or one that allows edits)."

- Los selectores de programa, **Modelo**, **Esfuerzo** y **Modo**, como en una app ya hecha. El modo empieza en **Auto**.
  - El menú **Modelo** enumera primero los niveles (**Rápido**, **Estándar**, **Mejor** y **Máximo**, cada uno con el modelo que significa ahora para ese programa), y luego los modelos por nombre.
  - Una app que piensa con un nivel sigue [Configuración → Modelos → Niveles](/settings?s=models&find=Tiers) a medida que cambian los modelos, y funciona con cualquier programa que la ejecute.
  - Elige el nivel más bajo que haga bien el trabajo: **Rápido** para trabajos breves y claros (un resumen, dar formato, una consulta), **Estándar** para la mayoría, **Mejor** para investigación y razonamiento difícil, **Máximo** rara vez.
  - Un modelo elegido por nombre prevalece sobre un nivel, y cambiar el programa conserva el nivel pero borra un modelo por nombre.
  - Una app nueva empieza con el primero de Claude Code, Codex y Custom que tenga la sesión iniciada aquí, y la lista de programas omite el que no la tiene. Una app cuyo programa no tiene la sesión iniciada no se ejecuta: lo dice, y eliges otro aquí.
- **Agente**: **Ninguno**, o un agente con el que trabaja cada ejecución (Investigador, Redactor… o uno propio), con sus instrucciones, nivel y presupuesto. Consulta [Agentes](/guide/agents).
- **Carpeta**: **Una carpeta nueva para cada ejecución** de forma predeterminada. **Elige una** hace que cada ejecución trabaje en una carpeta que elijas (debe existir cuando empieza una ejecución); **Usar una nueva cada vez** vuelve atrás. Con una carpeta elegida, los archivos adjuntos se guardan en una carpeta de subidas aparte en lugar de mezclarse con los tuyos.

### Herramientas

Lo que las ejecuciones pueden usar de las herramientas propias de Hydor: búsqueda web, el navegador, páginas, memoria y el resto. **Todos** está activado al principio. Desactívalo para ver una lista con el nombre de cada herramienta y lo que hace, y marca las que las ejecuciones pueden usar. Las herramientas de archivos y comandos del propio agente siguen su modo, no esta lista.

### Claves que necesita

**Claves que necesita** (en **Configuración**) enumera las claves que usan sus ejecuciones, por sus nombres en tu bóveda. Cada una muestra:

- qué es, **Adónde puede ir (hosts)**, **Dónde conseguir una**, y una línea sobre cómo;
- interruptores para **Puede ejecutarse sin ella** y **Los comandos de esta computadora la usan**.

**Añadir una clave que necesita** añade una. A sus ejecuciones se les dice el nombre de cada clave y cómo usarla; quien instala la app da los valores (consulta [Da las claves que necesita](#give-it-the-keys-it-needs)), que nunca forman parte de la app ni de su archivo.

### Límites

Los pasos de código necesitan actualmente un backend Linux con bubblewrap. Si no hay aislamiento estricto, el paso se detiene. Los pasos Python tienen un límite de espacio de direcciones de 2 GiB, aplicado tanto al límite blando como al duro del proceso.

- **Ejecuciones al día (desde cualquier lugar)**: el máximo de ejecuciones que esta app puede hacer en un día, contando las ejecuciones desde el formulario, la API, otros agentes, filas de un CSV y la página pública, y las conversaciones en su pantalla, desde la medianoche. Superado, se rechaza una ejecución con "This app has run … times today, its limit". Vacío: sin límite.
- **Lo máximo que puede gastar una ejecución (US$)**: el límite de gasto de cada ejecución. La ejecución se detiene cuando lo alcanza. Vacío: sin límite. Consulta [Uso, límites y costos](/guide/usage).

### Prueba antes de guardar

**Ejecución de prueba** (en un teléfono, el botón del matraz) abre un cuadro de diálogo con el formulario tal como está en pantalla, guardado o no. Rellénalo y pulsa **Ejecutar la prueba**: la ejecución se desarrolla en el cuadro de diálogo.

- **Abrir la sesión** muestra su conversación, y **Probar de nuevo** vuelve al formulario.
- Las ejecuciones de prueba de una app guardada aparecen en su pestaña **Ejecuciones** como "Test run".
- **Guardar como ejemplo** guarda las respuestas de una ejecución de prueba terminada como un ejemplo nuevo, para darle comprobaciones en **Ejemplos**.

## Cambiar, copiar o eliminar una app

En la página de tu app:

- **Editar** abre el creador, con el título **Editar** seguido del nombre de la app. Pulsa **Guardar** al terminar; hasta entonces, junto a él aparece **Aún sin guardar**. Los cambios se aplican a las próximas ejecuciones; las que ya están en marcha conservan la versión con la que empezaron.
- **Más** (⋯) → **Duplicar** crea una copia con " copia" al final del nombre, en una dirección propia. Su pantalla se incluye como una página independiente; su página pública empieza cerrada, y sus claves y los registros que guarda no se copian.
- **Más** (⋯) → **Eliminar** pregunta «¿Eliminar …?»: sus ejecuciones, claves y página pública se van con ella, y las ejecuciones que siguen en marcha se detienen. Las sesiones que inició se conservan. Una app que instalaste desde un archivo dice **Desinstalar** en su lugar: se elimina por completo, de la misma manera, y para tenerla de nuevo debes instalar su archivo otra vez.

Una app lista para instalar tiene en **Más** (⋯) la opción **Desinstalar**, que la mantiene en **Apps listas para instalar** (consulta [Instalar o desinstalar una app lista para instalar](#install-or-uninstall-a-ready-made-app)).

### Versiones

Cada guardado que cambia lo que hace una app es una versión: **Versiones**, cerca del final de su **Editar**, las lista de la más reciente a la más antigua. Cada una muestra:

- qué cambió (o qué dijo el agente que hizo);
- quién la guardó (**Tú**, **Un agente**, **Su carpeta** o **Instalada**) y cuándo;
- en las versiones con las que se probaron sus ejemplos tal como se guardaron, cuántos pasaron y cuánto tardó y costó una ejecución, para que veas si un cambio la mejoró.

**Recuperar** muestra en pantalla una versión anterior, y **Guardar** la convierte de nuevo en la versión más reciente. Mover sus pasos en el grafo y sus pantallas (que tienen versiones propias) no crea una versión nueva. Cada ejecución conserva la versión que ejecutó.

### Trabajar en ella como archivos

**Su carpeta**, cerca del final del **Editar** de una app guardada, coloca la app en una carpeta de archivos (**Crear su carpeta**; por defecto en Hydor/Apps dentro de tu carpeta personal), para cambiarla en cualquier editor o con un agente de programación abierto en esa carpeta.

- app.json es la app (lo que pregunta, hace y devuelve).
- instructions/ contiene las instrucciones de cada paso en Markdown, steps/ cada paso de código como la función que ejecuta, screens/ sus pantallas, y graph.json dónde están colocados sus pasos.
- .naget/ tiene un esquema de app.json y los tipos de un paso de código, para que tu editor los complete y los compruebe.

Cada cambio que guardes allí llega aquí como una versión de **Su carpeta**, y la app abierta en su **Editar** cambia con ella (o muestra **Cambió en su carpeta mientras lo cambiabas aquí.**); un error allí se indica aquí y no cambia nada.

Un guardado aquí vuelve a escribir la carpeta, y **Dejar de mantenerla sincronizada** deja los archivos donde están. Sus datos se quedan aquí, no en la carpeta. En la app de escritorio, un botón junto a la ruta de la carpeta la muestra en el administrador de archivos del sistema (**Mostrar en Finder**, **Mostrar en el Explorador de archivos** o **Mostrar en la carpeta**).

En la computadora donde se ejecuta Hydor, la línea de comandos hace lo mismo, dentro de su carpeta: `node dist/server/cli.js app new "Reading list"` crea una app y su carpeta.

- `app folder <app>` crea la carpeta de una app.
- `app dev <app>` prueba sus ejemplos cada vez que guardas un cambio allí, y `app try <app>` la prueba una sola vez (y falla cuando falla una comprobación).
- `app export` y `app import` la llevan a otra computadora como un solo archivo, indicando qué hará allí antes de instalarla.
- `app help` las lista; usan una clave propia, que **Configuración → Máquinas** muestra como “This computer’s command line”.

## Llamar a una app desde tus propios programas

Scripts, atajos y otros programas pueden ejecutar tu app con una clave y recibir su respuesta. Abre tu app → **API y uso compartido** → **API**.

![La pestaña API y uso compartido de una app: la API con su llamada de ejemplo, En tus sesiones, Otros agentes y la Página pública](images/apps-sharing.webp)

1. Pulsa **Nueva clave**, indica qué la usará (para distinguir las claves) y pulsa **Crear la clave**.
2. Copia la clave de inmediato: «Tu nueva clave. Cópiala ahora: no se vuelve a mostrar».

Una clave abre solo esta app, nada más en Hydor. La lista muestra el nombre de cada clave, sus primeros y últimos caracteres, y cuándo se usó por última vez. **Revocar** termina una clave: los programas que la usan dejan de funcionar al instante.

La pestaña muestra una llamada de ejemplo con la dirección de tu app y respuestas de muestra. Para una app tuya llamada Trip planner, se ve más o menos así:

```bash
curl -X POST https://your-address/api/apps/trip-planner/run \
  -H "Authorization: Bearer napp_…" \
  -H "Content-Type: application/json" \
  -d '{"inputs": {"destination": "Lisbon", "start": "2026-11-20", "days": 4}, "wait": 300}'
```

- Envía las respuestas del formulario en `inputs`, con los nombres de sus marcadores. Para una pregunta de archivo, indica la ruta de un archivo de esta computadora, o envía el archivo en `files` con su `name` y su contenido en base64 como `data`.
- `wait` es cuántos segundos esperar la respuesta, como máximo 900. Sin él (o con 0) la llamada responde de inmediato con la ejecución tal como está, y tú vuelves a preguntar por el resto. Una ejecución que sigue en marcha cuando termina la espera se devuelve tal como está.
- Envía `flow` para iniciar otro de los flujos de la app por su nombre (una app con pasos puede tener varios; su formulario es el de ese flujo). Si lo omites, se ejecuta el flujo principal de la app.

La respuesta contiene:

- el `id` de la ejecución, su `flow` y su `status` en las palabras propias de Hydor (`queued`, `starting`, `running`, `waiting`, `done`, `failed` o `stopped`);
- su `state`, el mismo momento en palabras más simples que debe leer un programa nuevo: `waiting` (aún no empezó), `working`, `needs-you` (se detuvo en una pregunta para una persona), `done`, `failed` o `stopped`;
- `result` (los campos de la respuesta; un campo de tarjeta como los datos de la tarjeta, el JSON que contiene un bloque ```ui), `reply` (las últimas palabras del agente), `session` (un enlace a ella), `costUsd`;
- la hora de `createdAt`, `startedAt` y `endedAt` (milisegundos desde 1970);
- para una app con pasos, `steps`: cada paso con su `title` y en qué punto está;
- `error`, en una frase, para una ejecución que falló;
- `question` para una ejecución cuyo `state` es `needs-you`: lo que pregunta, con el formulario que hay que rellenar o un sí o un no.

Más formas de usar la API:

- Se puede consultar una ejecución en marcha en `GET …/run/<run>?wait=60`, y seguirla sin preguntar una y otra vez en `GET …/run/<run>/events`: un flujo de eventos enviados por el servidor que da cada paso cuando cambia y el final, y luego se cierra.
- `GET …/run` lista las ejecuciones iniciadas con una clave, de la más reciente a la más antigua (`limit`, `before` y `person`).
- `POST …/run/<run>/answer` responde la pregunta de una ejecución cuyo `state` es `needs-you` (`values` para un formulario, `yes` para un sí o un no, comprobados igual que en la página de la propia ejecución), y `POST …/run/<run>/stop` detiene una ejecución que no ha terminado. Ambos son para ejecuciones que inició una clave.
- `GET …/flows` describe los flujos de la app para las páginas de una app web que los inician: el nombre y el `id` de cada flujo (lo que es `flow`, "run" para el principal), su formulario (las preguntas con sus tipos, opciones y cuáles son obligatorias) y los campos de su respuesta, para que esas páginas no tengan que repetirlos.
- Una ejecución se puede iniciar con un `ref`, una referencia corta propia (una línea de como máximo 120 caracteres, como el id de la fila de tu app a la que pertenece la ejecución): vuelve junto con la ejecución, y `GET …/run?ref=` lista las ejecuciones que lo tienen.
- Detrás de un proxy que corta las solicitudes largas (el de Cloudflare se detiene a los 100 segundos), espera menos y vuelve a preguntar, o sigue los eventos de la ejecución: un flujo se mantiene activo por sí mismo.

**Ejecutar para una persona.** Se puede pedir a una app vinculada a una app web (una app web que Hydor mantiene en marcha, cuyas páginas inician y siguen el trabajo de los agentes de Hydor) que se ejecute **para una persona**, pero la persona tiene que estar comprobada, no solo indicada.

- La app web envía `personToken`, el encabezado firmado que Hydor puso en la solicitud de la persona que está en su pantalla, exactamente como lo recibió.
- Hydor comprueba que se hizo para esa app web y que no ha caducado, y toma de él a la persona; la ejecución la muestra en su página.
- Solo la clave propia de esa app web puede hacerlo, y se rechaza una persona escrita directamente en la llamada. Un trabajo de la app web sin nadie en la pantalla se inicia sin token, y la ejecución no actúa para nadie.

**Las funciones de una app web como herramientas.** Las funciones de una app web pueden ser herramientas para sus agentes.

- Una app web indica cuáles de sus propias funciones pueden llamar sus agentes en `functions.json`, en su raíz.
- Las herramientas de la app de agentes las permiten una por una (`fn:<name>`, o `fn:*` para las que solo leen). Un enlace nuevo no permite ninguna.
  - `PUT /api/webapps/<id>/flows/functions` las establece, o las escribes en la lista `tools` del `app.json` de la app de agentes.
  - La lista **Herramientas** en la configuración de la app todavía no las muestra, y las conserva tal como están cuando eliges otras herramientas.
- Entonces cada paso de agente, y el propio agente de la ejecución, las tiene como herramientas (`appfn_<name>`), y un paso de herramienta puede llamar a una (`fn:<name>`).
- Una llamada se hace como la persona para la que actúa la ejecución (la comprobada por `personToken`, o la persona que inició sesión en las páginas de Hydor), de modo que las reglas propias de la app deciden qué puede tocar: las filas de otra persona quedan fuera de su alcance.
- Una ejecución que no actúa para nadie no recibe ninguna, y lo indica. Cada llamada aparece como un paso de la ejecución.

Una clave puede hacer hasta 30 llamadas por minuto (listar, responder, detener y seguir también cuentan), y el límite diario de la app se aplica a cada ejecución que inicia, con el máximo que puede gastar una ejecución. Más sobre la API propia de Hydor en [La API de la app](/guide/api).

## Dejar que otros agentes ejecuten una app como herramienta

Claude Code, Cursor u otro agente conectado al servidor MCP propio de Hydor (una forma estándar para que los agentes accedan a herramientas) pueden ejecutar tu app como una herramienta. En **API y uso compartido** → **Otros agentes**, el interruptor **Ofrecer a otros agentes** la ofrece como una herramienta con el nombre de su dirección, como `app_trip_planner`. Está activado en las apps nuevas.

- El agente rellena el formulario como entrada de la herramienta y espera la respuesta (un campo de tarjeta le llega como texto, una tabla como tabla).
- Una ejecución larga vuelve con su id, que el agente consulta con una segunda herramienta, `app_run_status`.
- La dirección y los tokens que necesitan estos agentes están en [Configuración → App → Conectar otros agentes](/settings?s=connect).

## Abrir una página pública que cualquiera pueda usar

Una página pública permite que cualquiera con el enlace rellene el formulario y vea la respuesta, sin iniciar sesión y sin acceso a nada más de aquí. Está en **API y uso compartido** → **Página pública**.

Las ejecuciones públicas siempre usan Custom, así que primero añade un modelo para Custom en [Configuración → Agentes → Modelos](/settings?s=models). Después:

1. Activa el interruptor. El estado cambia de **Cerrada** a **Abierta a cualquiera con el enlace**, y se elige para ella el primer modelo de Custom (cámbialo más abajo).
2. Copia el enlace (la dirección de Hydor seguida de `/a/` y la dirección de la app), o **Abrir** el enlace.
3. Configura el resto:
   - **Modelo (uno de los de Custom)**: el modelo que usan las ejecuciones públicas.
   - **Buscar y leer en la web**: activado al principio. Si lo desactivas, el agente responde con lo que sabe.
   - **Ejecuciones por visitante, por hora** (5 al principio), **Ejecuciones públicas al día** (50) y **Máximo que pueden gastar al día** (2 $). Una línea muestra las ejecuciones públicas y el gasto de hoy.

Lo que reciben los visitantes:

- el nombre, el icono, la descripción y el formulario de la app, su ejecución mientras avanza, y sus propias ejecuciones anteriores (las últimas 10, distinguidas por una cookie en su navegador);
- nunca ven la tarea, la configuración, las ejecuciones de otras personas, la sesión ni el costo, y los errores les llegan con palabras generales;
- los archivos que adjunten pueden pesar hasta 3 MB, y sus respuestas se mantienen más cortas que las tuyas;
- el pie de la página les recuerda que las respuestas pueden ser incorrectas.

Lo que pueden hacer las ejecuciones públicas:

- Usan Custom con el modelo elegido, sin comandos y sin archivos, memoria, plugins ni conexiones, en una carpeta temporal que se elimina cuando termina la ejecución. Una app que necesita un plugin no puede ejecutarse desde una página pública.
- Solo pueden entregar los campos de la respuesta y, cuando lo permites, buscar en la web y leer páginas públicas. Un archivo adjunto llega al agente como su texto.
- El gasto de cada ejecución está limitado por lo que queda del presupuesto del día.

Para mantenerla tranquila:

- Como máximo 3 ejecuciones públicas de una misma app se ejecutan a la vez (8 entre todas las apps), un visitante espera a que termine su última ejecución antes de empezar otra, y una misma dirección obtiene como máximo 60 ejecuciones por hora entre todas las páginas.
- Las ejecuciones públicas cuentan para el límite diario de la app, y no admiten seguimientos.
- Desactiva el interruptor para cerrar la página; los visitantes verán entonces «Esta página no está abierta».

## Ejecutar una app una vez por cada fila de un CSV

Ejecuta tu app con una lista entera a la vez: una ejecución por cada fila de una hoja de cálculo guardada como CSV. Abre tu app → **Para cada fila**. (Una app prediseñada necesita primero **Hacerla mía**).

1. **Elegir un archivo CSV**, o suéltalo en el recuadro. La primera línea da nombre a las columnas. Sirven comas, punto y coma y tabulaciones, hasta 500 filas.
2. En **Qué columna responde cada pregunta**, cada pregunta recibe una columna (la app la adivina por el nombre) o **Lo mismo para todas las filas…** con un solo valor. Las preguntas obligatorias necesitan una columna o un valor.
3. Revisa **Las primeras filas, tal como las recibirá el formulario**.
4. Lee la estimación del costo (consulta [Cuánto cuesta una ejecución](#what-a-run-costs)) y elige cuántas se ejecutan **A la vez**: 1, 2, 3, 4 o 6 (2 al principio).
5. Pulsa **Ejecutar** y el número de filas.

Una pregunta de archivo toma su celda como texto: una ruta en esta computadora, o una dirección web. Una fila cuyos valores no encajan en el formulario falla de inmediato, con el motivo en la tabla, para que sepas qué corregir. Si las filas llevaran a la app más allá de su límite diario, Hydor se niega antes de empezar.

Mientras se ejecutan las filas, se va llenando una tabla: el número de fila, las dos primeras preguntas, el estado, hasta cuatro campos de respuesta (o la respuesta), y un enlace a cada ejecución. Encima: cuántas están terminadas, cuántas no terminaron, el costo hasta ahora y cuántas se ejecutan a la vez, con una barra de progreso.

- **Detener** cancela las filas que aún esperan e interrumpe las que están en ejecución.
- **CSV** descarga los resultados: las respuestas de cada fila, cada campo de respuesta (una tarjeta como su texto, tal como lo da **Copiar como texto**), su estado, el error si lo hay, su costo y un enlace a su sesión. Las celdas que una hoja de cálculo trataría como una fórmula empiezan con un apóstrofo.
- La **×** cierra la tabla.

Las filas siguen si Hydor se reinicia. **Tablas anteriores** muestra tus ejecuciones de filas pasadas (las últimas 30) con su progreso y si están **En ejecución**, **Detenidas** o **Terminadas**; haz clic en una para abrir su tabla de nuevo.

## Ejecutar una app por sí sola

Una app puede ejecutarse por sí sola: a una hora del día, cada cierto tiempo, una vez, cuando otro servicio llama a un webhook, o cuando un observador detecta un cambio (un feed, una página, un valor, una carpeta). Cada vez, se ejecuta con las respuestas que fijaste, como si fuera desde su formulario, y la ejecución se une a las demás en **Ejecuciones**.

- **Para configurarla**: abre la app, luego **Ejecuciones** → **Cuando se ejecuta sola** → **Añadir una programación**. Ponle un nombre, rellena las respuestas que recibe cada ejecución y elige cuándo se ejecuta, como en cualquier [tarea programada](/guide/tasks#when-it-runs). **Ejecución de prueba** la prueba una vez sin guardar.
- **Respuestas desde fuera**: las respuestas de un webhook pueden tomar partes de la llamada (`{{body.title}}`, `{{headers.name}}`, `{{query.name}}`), y las de un observador, `{{change}}`, lo que vio cambiar. La ejecución las toma como datos, nunca como instrucciones.
- Cada ejecución te avisa con lo que devolvió, o con el motivo por el que no terminó, y el aviso abre la ejecución. Su fila en **Cuando se ejecuta sola** la pausa, la ejecuta ahora, muestra su historial o la quita; la tarea también está en [Configuración → Tareas programadas](/settings?s=tasks).
- **Una app que se abre en su propia página** ([Explorar](#explore), el Informe semanal de progreso, el Cuaderno de laboratorio) lo tiene más a mano: en su **Configuración**, los controles deslizantes de la parte superior de su página, **Actualizar automáticamente** la ejecuta con las respuestas guardadas allí.
  - Para una pregunta que dejaste como Sobre ti o tu última respuesta, la ejecución toma lo que contengan ese día.
  - Elige **Todos los días**, **Los días laborables** o **Una vez a la semana el** día que elijas, a la hora que elijas.
  - Una prediseñada puede empezar en días propios: el Informe semanal de progreso los viernes a las 16:00, el Cuaderno de laboratorio cada noche a las 21:00.

## Cuánto cuesta una ejecución

El costo de cada ejecución aparece en su página cuando termina, y en la lista de **Ejecuciones**. Es la cifra que informa el agente, o su uso valorado a precios de la API (para Custom, estimado a partir de lo que leyó y escribió); los modelos que se ejecutan en esta computadora cuestan $0.

Antes de que una app se haya ejecutado, su **Lo que hace** (y el esquema del Creador de apps) indica cuánto debería tardar y costar una ejecución, aproximadamente, según sus pasos:

| Un paso que es | Tarda | Cuesta |
| --- | --- | --- |
| una herramienta, código, un valor calculado o lo que guarda | uno o tres segundos | nada |
| una pregunta rápida a un modelo | unos segundos | casi nada |
| un agente en **Rápido** | entre 30 segundos y un minuto | centavos |
| un agente en **Estándar** | de 1 a 3 minutos | $0,10–0,40 |
| un agente en **Mejor** | de 3 a 6 minutos | $0,50–2 |

- Un **Repetir** da tantas vueltas como sus rondas máximas (5 si no se indica otra cosa), unas cuantas a la vez.
- Los pasos en paralelo tardan lo que el más largo y cuestan todos juntos.
- Un paso que te pregunta también espera tu respuesta.
- Cuando la app ya ha terminado ejecuciones, la línea indica la mediana de esas (hasta las últimas 30); apunta a ella para ver cuál es.

Antes de ejecutar un CSV, Hydor estima el lote completo: “Unos $… por … filas”, a partir del costo mediano de las últimas ejecuciones terminadas de la app (hasta 30). Si hay un tope por ejecución, añade lo máximo que podrían gastar las filas. Cuando la app nunca ha terminado una ejecución, dice “Ejecuta la app una vez para ver cuánto cuesta una ejecución.”

Para controlar los costos, fija **Lo máximo que puede gastar una ejecución (US$)** y **Ejecuciones al día (desde cualquier lugar)** en los **Límites** de la app y, para una página pública, su presupuesto diario. Consulta [Uso, límites y costos](/guide/usage) para ver lo que gastan todas las sesiones.

## Apps con pasos

Una app también puede hacer su trabajo en **pasos**: un agente hace una parte, una pregunta rápida a un modelo resuelve una clasificación, una herramienta obtiene una página, una regla decide por qué camino seguir, los mismos pasos recorren cada elemento de una lista. Cada paso entrega lo que encontró al siguiente, y la ejecución devuelve los campos de respuesta al final.

Los pasos hacen que una app sea más barata, más rápida y más segura que un solo agente que lo hace todo, y le permiten hacer más: guardar datos entre ejecuciones, llamar a tus otras apps, ejecutar partes en paralelo.

![Los pasos de una app como un grafo: el formulario y los valores integrados arriba, los pasos debajo, unidos por cables](images/apps-graph.webp)

Creas una app con pasos en su **Editar**, o pidiéndoselo a un agente. En **Editar**, **Lo que hace** muestra su trabajo como **Una tarea**, una **Lista** de pasos o un **Grafo** de ellos (en una computadora, donde se abre en el grafo hasta que eliges la lista).

- En una app que es una sola tarea, **Lista** o **Grafo** convierte la tarea en un primer paso, un agente que la hace, y **Una tarea** devuelve un agente único a su forma anterior.
- **Añadir un paso** elige un tipo; un paso abre su configuración al hacer clic en él, y su menú **⋯** lo mueve, lo copia o lo quita.
- Los pasos dentro de un **Decidir**, un **Repetir** o **Al mismo tiempo** aparecen debajo de él, cada lista con su propio **Añadir un paso**.
- Lo que hay que corregir aparece bajo su paso a medida que avanzas, y **Ejecución de prueba** prueba lo que hay en pantalla.
- **De dónde viene su respuesta** indica qué valor llena cada campo de respuesta (si se deja vacío: el último paso que dio uno con su nombre).

El botón **{ }** de un cuadro de texto (**Poner un valor**) inserta un valor: una respuesta del formulario, lo que dio un paso anterior (`{{find.records}}`) o uno integrado:

| Valor integrado | Da |
| --- | --- |
| **Hoy** (`{{today}}`) | la fecha, donde estás |
| **Ahora** (`{{now}}`) | la fecha y la hora |
| **El día de la semana** (`{{weekday}}`) | el día de la semana |
| **La zona horaria** (`{{timezone}}`) | la zona horaria |
| **Lo que inició la ejecución** (`{{run.source}}`) | web para su formulario, api, task, screen, batch para una fila… |
| **La ejecución** (`{{run.id}}`) | el id de la ejecución |
| **La carpeta de la ejecución** (`{{run.folder}}`) | dónde van sus archivos |
| **El nombre del proyecto** y **La carpeta del proyecto** (`{{project_name}}`, `{{project_folder}}`) | vacíos si no se responde una pregunta de **Proyecto** |
| **El idioma en el que escribir** (`{{language}}`) | como griego |
| **Su código de idioma** (`{{lang}}`) | como el |

En **Sobre ti** ofrece lo que la persona guarda ahí (`{{me.home}}`, `{{me.units}}`, `{{me.currency}}`, `{{me.services}}`, `{{me.fields}}`, `{{me.author}}`…; las listas siguen siendo listas, y todos están vacíos en una ejecución desde una página pública). Ninguno se traduce: `{{weekday}}` es Monday en todos los idiomas, así que las reglas pueden compararlo.

**Grafo** muestra los pasos como nodos y cables:

- los cables grises son el orden (los caminos de un Decidir y las ramas en paralelo, los pasos de un Repetir en un marco, lo que se ejecuta cuando un paso falla, en rojo);
- los de color indican qué paso usa qué valores.

También puedes construir en el grafo (en una computadora; un teléfono conserva la lista). Muestra toda la ejecución: **El formulario** arriba, con **Integrado** a su lado cuando los pasos usan los valores integrados, los pasos debajo, y **La respuesta** al final.

- Los cables de líneas discontinuas van del formulario y de los valores integrados a los pasos que los usan, y de los pasos que dan la respuesta a esta. Un clic en **El formulario** o en **La respuesta** abre su pestaña.
- Un clic en el nodo de un paso abre su configuración junto al grafo, con **Más** (⋯) para moverlo, copiarlo o quitarlo.
- El **+** de un cable pone ahí un paso nuevo, y **Añadir un paso** empieza un camino vacío.
- Arrastra el punto a la derecha de un nodo hasta otro paso para poner uno de sus valores en ese paso (sus instrucciones, la entrada de una herramienta, una regla…), o suéltalo en un espacio vacío para crear un paso nuevo que lo use.
- Arrastra los nodos para colocarlos (los pasos dentro de un Decidir o un Repetir se mueven con él), y haz doble clic en el cable de un valor para doblarlo ahí (arrastra el doblez, o haz doble clic en él para quitarlo).
- **Ordenar: distribuirlo todo de nuevo** los distribuye automáticamente; con Shift y clic en varios, puedes usar **Agruparlos, con una nota**.
- Arrastra el fondo para desplazarte, Ctrl y la rueda para acercar o alejar, y **Pantalla completa** le da toda la ventana.

**Pruébalo**, entre los botones del grafo, ejecuta la app tal como está en pantalla como una ejecución de prueba, allí mismo en el grafo.

- Cada paso se ilumina al ejecutarse y al terminar, y los cables que llegan a los pasos ejecutados se iluminan con ellos. Apunta al cable de un valor para ver qué llevó, y la configuración de un paso empieza con cómo le fue **En la última prueba**.
- En la configuración de un paso, **Pausar una prueba antes de este paso** detiene una prueba ahí hasta que pulses **Continuar** (o **Un paso**, que vuelve a pausar antes del siguiente).
- El copo de nieve (**Inmovilizar**) hace que una prueba dé lo que dio el paso en la última, de modo que los pasos posteriores a uno costoso se puedan probar una y otra vez sin costo.

**Contraer en un bloque**, entre los botones del grafo cuando hay pasos seleccionados (con Shift y clic en varios que se siguen), los convierte en una app propia, un bloque, que un paso **Llamar a una app** ejecuta en su lugar.

- Lo que usaban del exterior (las respuestas del formulario, los valores de los pasos anteriores) pasa a ser su formulario, que da la llamada, y lo que los pasos posteriores usaban de ellos pasa a ser su respuesta.
- Otras apps también pueden llamar al bloque, y un cambio en él es un cambio para todas.
- Los pasos que guardan datos se quedan en la app, ya que un bloque guarda datos propios, y las listas y tablas llegan a un bloque como texto.

O pídeselo a un agente: “Crea una app que lea cada enlace que le dé, lo resuma con un modelo rápido y lo guarde en una lista de lectura”. El agente escribe los pasos, los comprueba y los prueba, y luego puedes cambiarlos en **Editar**.

Los agentes tienen herramientas propias para esto, en cualquier sesión. Ellos:

- leen tus apps y las ya hechas (las más cercanas a lo que construyen, para construir como ellas);
- te muestran un boceto antes de crear una nueva (consulta [El boceto](#the-sketch));
- guardan una (comprobada antes, con sus errores explicados con palabras; una app entera, unas partes de ella o un solo paso);
- prueban sus ejemplos y esperan a ver cómo les fue, y miran imágenes de su vista (consulta [Diseña su aspecto](#design-how-it-looks));
- le dan una pantalla, leen los registros que guarda o añaden algunos (cambiarlos o quitarlos te corresponde a ti, en su pantalla, o se te pide antes);
- buscan los servicios de datos gratuitos que usan las apps ya hechas (previsiones, lugares, páginas de enciclopedia, tipos de cambio) en lugar de llamar a una dirección de memoria;
- antes de entregar una app, dicen cuánto cuesta una ejecución.

En la conversación, cada app que guarda el agente aparece como una tarjeta, y en una pantalla ancha la app se abre junto a la conversación mientras se construye (**Abrir al lado** en la tarjeta la abre de nuevo, **Abrir su página** su propia página).

- Lo que cambies y guardes allí llega al agente con tu siguiente mensaje, así que construye sobre tu versión: un agente que guarda después de que tú cambiaste algo lee primero tu versión.
- Cuando el agente guarda mientras tienes cambios propios en pantalla, una nota ofrece **Cargarla** o **Conservar lo mío**.
- En el menú **⋯** de los pasos allí, **Preguntar al agente sobre esto** inicia un mensaje sobre ese paso en el cuadro de mensaje de la conversación.

Los tipos de pasos:

- **Preguntar a un agente**: una sesión trabaja en su parte con sus herramientas (y las herramientas y habilidades de los plugins que la app necesita) y entrega lo que encontró.
  - Cada uno tiene una sesión propia, que puedes abrir desde la página de la ejecución.
  - Sus menús **Con qué piensa** (modelo y esfuerzo) ofrecen primero los niveles, como los de la app: un nivel o un modelo elegido ahí reemplaza el de la app solo para este paso, y un paso que ejecuta otro programa conserva el nivel de la app pero no su modelo por nombre.
- **Pedir a un modelo**: una respuesta rápida de un modelo, sin herramientas: clasificar, extraer, resumir. Cuesta poco, y nada con un modelo en esta computadora.
  - Un paso que redacta datos que se le entregaron (un informe a partir de un registro, un consejo a partir de una tabla) puede comprobar sus números para que ninguno sea inventado: es su ajuste `grounded`, que establecen los agentes que crean la app y que usan las apps ya hechas que redactan tus números. Entonces cada número de su respuesta debe estar en lo que se le dio al paso: el mismo valor con la precisión con que está escrito (0.4312 respalda 0.431 y 43.1%), o, para un número con signo, como +0.012, o un múltiplo, como 2x, la diferencia o el cociente de dos números que se le dieron. Los años, las fechas y horas, los recuentos hasta 12 y los nombres como GPT-4 o nDCG@10 no se comprueban. Cuando no se encuentran algunos números, se vuelve a preguntar al modelo una vez, nombrándolos; la ejecución se queda con la mejor respuesta y anota lo que aún no pudo encontrar (consulta [Cuando la web le falla a un paso](#when-the-web-lets-a-step-down)).
- **Usar una herramienta**: una de las herramientas propias de Hydor con entradas fijas.
  - Puede buscar en la web, leer una página, encontrar una imagen (y un video) de cada elemento de una lista, llamar a una dirección con una clave guardada, leer un documento, crear una imagen, enviarte una notificación, leer lo que Hydor sabe de ti u ordenar cosas según lo que te importa.
  - También puede guardar lo que hizo (diapositivas, un documento, una hoja de cálculo, un documento LaTeX o una página, en los archivos del proyecto que nombra, o si no del proyecto de la ejecución).
  - También puede llamar a una herramienta de un plugin que la app necesita, escrita `plugin:`, el nombre del plugin, `/` y el de la herramienta (`plugin:sqlite/sqlite_query`).
  - El servidor de herramientas del plugin se inicia en el primer paso de este tipo, se detiene mientras la ejecución te espera, tras diez minutos sin una llamada y cuando la ejecución termina, y se inicia de nuevo en el siguiente paso que lo necesita, así que no guarda nada en memoria entre ellos.
  - Para artículos: encontrar y leer uno (de una copia abierta, con su registro y BibTeX), mantener una lista de lectura y sincronizarla con Zotero.
  - Las imágenes encontradas así van en la columna de imágenes de una respuesta, y los videos (enlaces de YouTube o Vimeo) se reproducen en el elemento de video de una vista.
- **Decidir**: un camino u otro, por una regla (“el precio es menor que 100”) o por una pregunta en palabras que responde el modelo auxiliar.
- **Repetir**: sus pasos una vez por cada elemento de una lista (de a varios a la vez, si quieres), o de nuevo hasta que algo se cumpla.
- **Al mismo tiempo**: ramas que se ejecutan en paralelo; el flujo continúa cuando todas han terminado.
- **Llamar a una app**: otra de tus apps, como un solo paso.
  - Bajo los tipos, **Añadir un paso** ofrece bloques: apps hechas para ser pasos de otras, las tuyas (las marcadas como **Un bloque**, bajo los campos de respuesta de una app, y las que crea Contraer en un bloque) y las ya hechas (**Resumir una página**, **Traducir**, **Responder desde la web**, **Clasificar por tipos** y **Extraer los datos**, cada una hecha tuya al entrar).
  - Un bloque entra como una llamada con su formulario por rellenar, y las preguntas que el formulario de la app tiene con el mismo nombre ya van dadas; un cambio en un bloque es un cambio para toda app que lo llama.
- **Guardar datos**: añadir, buscar, cambiar o quitar los registros que guarda la app (consulta más abajo).
- **Preguntar a una persona**: la ejecución espera tu respuesta, sí o no o un formulario corto: un aviso abre la ejecución, donde una tarjeta la pide, y la Bandeja de entrada la lista. Espera una semana salvo que fijes otro límite, y luego falla.
  - Las preguntas de **Opción** de su formulario pueden ofrecer lo que encontró la ejecución: escribe solo un valor de un paso anterior como opción, como `{{find.items}}`, y cuando el paso pregunta, la tarjeta ofrece cada elemento de esa lista (o cada línea de un texto) como opción, de modo que una ejecución puede preguntar cuál de las cosas que encontró investigar.
  - Con **Se pueden elegir varias** marcas todas las que quieras, y `{{step.field}}` son las marcadas, una por línea.
  - Otras palabras de la pregunta, su texto de ayuda y sus opciones también se rellenan con valores, y una opción que no tiene nada que ofrecer se convierte en un cuadro de texto simple.
- **Ejecutar código**: un programa tuyo, en JavaScript, TypeScript o Python, recibe los valores que le des y devuelve los valores del paso (**Lo que da** los nombra, para los pasos posteriores). `ctx.locale` le indica el idioma de la ejecución y dónde está la persona (su país, zona horaria, moneda y unidades), para escribir fechas, números y precios a su manera.
  - Se ejecuta en un entorno aislado: sin red, y sin ningún archivo de esta computadora salvo los paquetes que instala la app.
  - Solo se comunica con el exterior a través de `ctx`, cada llamada un paso de la ejecución: `ctx.model` pide a un modelo, `ctx.agent` a un agente, `ctx.tool` usa una de las herramientas de la app, `ctx.ask` espera tu respuesta, `ctx.data` guarda registros y `ctx.app` ejecuta otra app.
  - Así, un flujo entero puede ser un solo programa, con sus propios if y bucles; sus llamadas aparecen en la página de la ejecución como pasos.
  - Cuando la ejecución se reanuda tras un reinicio, el programa se ejecuta de nuevo y las llamadas que hizo antes dan lo que dieron entonces, sin ejecutarse otra vez. Un archivo de app con pasos de código lo indica en su tarjeta de instalación.
- **Calcular un valor**: un valor a partir de otro, al instante y sin costo. Da `{{id.value}}`, y aparece en el grafo como una pequeña píldora.
  - A partir de una lista: el primer o el último elemento, cuántos hay, una suma, un promedio, el menor o el mayor (de un campo de cada uno), un campo de cada uno, los elementos unidos en un texto, sin repeticiones, u ordenados por un campo.
  - En otro caso: un valor como número, o una fecha unos días después.

En **Configuración**, **Respuestas en el idioma de la persona** (activada en cada app nueva) hace que sus pasos **Pedir a un modelo** y **Preguntar a un agente**, y el agente de una app que es una sola tarea, escriban lo que la gente lee en el idioma de la ejecución (consulta [Lo que las apps saben de ti](#what-apps-know-about-you)), conservando tal cual los nombres de los campos, las opciones que se les dieron, los códigos y los números. En inglés nada cambia; si se desactiva, la app escribe como dicen sus instrucciones.

Un paso puede ejecutarse solo cuando se cumple una regla, y decir qué ocurre cuando falla: otros pasos en su lugar, continuar sin él o (para un paso de herramienta, modelo, código, datos o app) **Un agente hace su trabajo**.

Con **Un agente hace su trabajo**, un agente recibe lo que se le dio al paso y por qué falló, entrega los valores que usan los pasos posteriores, y la ejecución continúa. La página de la ejecución indica entonces **Un agente hizo su trabajo** junto al paso, con el motivo del fallo.

Mientras una ejecución trabaja, su página lista los pasos a medida que avanzan. Cuando termina, **Pasos** muestra cada uno con cómo le fue, cuánto tardó y cuánto costó; el botón de sesión abre la conversación de un paso de agente.

- Un paso que falló mientras la ejecución continuó (se omitió, o se ejecutaron otros pasos en su lugar) dice **La ejecución siguió sin ello**, con el motivo en palabras sencillas.
- Una vez terminada, puedes pedir cambios en su resultado (consulta [Pide cambios en el resultado](#ask-for-changes-to-the-result)), o cambiar las respuestas y ejecutarla de nuevo.

Cuando una ejecución con pasos ha terminado, cada uno de sus pasos tiene **Ejecutar de nuevo desde aquí** (↺): una nueva ejecución con las mismas respuestas, en la que los pasos anteriores a ese dan lo que dieron esta vez (marcados como **De la última ejecución**, sin costo) y el resto se ejecuta como está la app ahora. Una **Ejecución de prueba** en **Editar** también lo tiene, con lo que hay en pantalla: cambia un paso posterior y pruébalo de nuevo sin ejecutar los primeros.

### Cuando la web falla a un paso

Los sitios y servicios no siempre responden: algunos limitan la frecuencia con que se les puede consultar, algunos están caídos o lentos un momento, y algunas páginas no dejan entrar a programas. Los pasos de una app (un paso **Usar una herramienta**, y `ctx.tool` en un programa) lo afrontan lo mejor que pueden; los agentes en sus sesiones deciden por sí mismos.

- Hydor **vuelve a intentar la lectura** si falla por un problema que puede ser temporal (un servicio que limita las solicitudes, tarda en responder o deja de funcionar por un momento, o una conexión que se corta). Hace hasta tres intentos en total. Espera el tiempo que indique el servicio o, si no lo indica, alrededor de un segundo antes del segundo intento y tres antes del tercero.
  - Cada llamada espera como máximo 20 segundos. Si un reinicio interrumpe una herramienta que puede hacer cambios, comprueba si se aplicaron antes de volver a ejecutarla. Hydor detiene la ejecución si se desconoce el resultado.
  - Una que no puede funcionar (una página que no existe, una clave que falta, una solicitud que el servicio rechazó) no se reintenta.
- **No demasiado seguido**: las llamadas a un servicio que lo pide se espacian, para todas tus apps y ejecuciones a la vez: Semantic Scholar y Nominatim de OpenStreetMap una vez por segundo, arXiv una vez cada tres segundos. Cuando un servicio dice que hay que esperar, todas las ejecuciones esperan.
- **No dos veces**: una página leída, una búsqueda web o una solicitud que solo obtiene datos se conserva cinco minutos (un día para lugares y artículos de enciclopedia), de modo que los botones de una vista que ejecutan la app de nuevo no piden lo mismo otra vez. Un paso **Usar una herramienta** puede conservar su respuesta más tiempo, o no conservarla.
- **En el navegador**: una página que no deja entrar a programas (una comprobación que pregunta si eres humano, o un rechazo) se abre una vez en el propio navegador de Hydor, fuera de la vista, cuando esta computadora tiene uno (no para los visitantes de una página pública). No se envía nada a otros servicios para que la lean por ti.

Lo que aun así no se pudo obtener aparece en la página de la ejecución como una línea plegada en la tarjeta de estado, como **3 cosas no se pudieron obtener**: un clic abre la lista, cada una con su paso, lo que quería y por qué (“limita las solicitudes”, “no deja entrar a programas”, “sin respuesta a tiempo”, “necesita la clave SEMANTIC_SCHOLAR_API_KEY”).

- Una clave de la que la app puede prescindir dice “haría más con la clave … (opcional)”: dala en la página de la app (consulta [Dale las claves que necesita](#give-it-the-keys-it-needs)).
- Un agente que ejecutó la app por ti recibe lo mismo en una línea, para decírtelo, y la vista de una app también puede mostrarlo.
- Un paso de modelo que comprueba sus números añade algo a la misma línea cuando algunos de sus números seguían sin estar en lo que se le dio, como **2 números no encontrados en lo que leyó: 0.83, 12%**.

### Consolidarla

Sobre los pasos en **Editar**, las últimas ejecuciones de una app te dicen dos cosas.

- Un paso que falló y cuyo trabajo hizo un agente indica en cuántas ejecuciones ocurrió y por qué falló la última vez. **Pedir a un agente que lo arregle** se lo pide al agente que está al lado (cuando la app está abierta junto a una conversación) o inicia de inmediato una sesión con el **Creador de apps**.
- Un paso de agente que hizo lo mismo en cada una de sus últimas ejecuciones (leyó la página que se le dio y luego respondió, por ejemplo) ofrece **Consolidarla**: pasos fijos que podrían hacerlo por menos.
  - Crea un paso de herramienta por cada llamada que hizo el agente, con los valores con que las hizo, y luego un paso de modelo con sus instrucciones y lo que dieron las herramientas.

**Probarlos con sus ejemplos** (o **Probarlos**, con las respuestas de esas ejecuciones, cuando no tiene ejemplos) los ejecuta primero y muestra lo que tarda y cuesta una ejecución con su agente y con los pasos. **Usar estos pasos** los pone en su lugar en pantalla, y **Guardar** los conserva. Los pasos de herramienta que crea hacen que un agente haga su trabajo si fallan, de modo que una ejecución que funcionaba antes sigue funcionando.

Los agentes que construyen una app ven lo mismo, con los pasos para probar.

### Lo que guarda una app

Una app puede guardar datos entre sus ejecuciones: listas de registros, como los enlaces de una lista de lectura o los clientes de un pequeño CRM. Sus pasos los añaden, los buscan y los cambian, y también sus agentes, con una herramienta propia.

Una lista puede indicar qué contiene cada registro (un título, una puntuación, una fecha…), y entonces la app comprueba lo que entra. En **Editar**, **Lo que guarda** las lista: **Añadir una lista**, y luego dale un nombre y, si quieres, los campos que contienen sus registros (sin campos, entra cualquier registro).

Las apps ya hechas también guardan registros: la [Lista de lectura](/guide/researchers#reading-list) guarda tus artículos, que su página muestra y cambia, y que otras apps leen (la Matriz de literatura toma “mi lista de lectura”).

Los pasos y los agentes también pueden buscar en los registros una pregunta, como se buscan tus bases de conocimiento: por sus palabras, y por su significado cuando [Búsqueda por significado](/settings?s=memory&find=Search%20by%20meaning) está activada, los mejores primero. Un paso también puede buscar en tus bases de conocimiento y en tus notas de memoria, con las herramientas knowledge_search y recall.

Lo que guarda una app permanece con ella hasta que eliminas la app. Las ejecuciones desde su página pública nunca llegan a ello. Las apps ya hechas también guardan registros: el Banco de anotación sus conjuntos de textos con tus etiquetas, el Cuaderno de laboratorio sus entradas; los suyos permanecen mientras desinstalas la app y vuelven con ella.

### Una app que recuerda

Una app puede recordar entre sus ejecuciones: sus agentes guardan lo que las ejecuciones posteriores deben saber (una preferencia que mostraste, una fuente que funciona, un error que evitar) en una memoria propia de la app, y cada ejecución empieza con ella. [Configuración → Memoria](/settings?s=memory) la lista como un proyecto, con el nombre de la app. Actívala con **Recuerda entre ejecuciones**, bajo **Lo que guarda** en su **Editar**.

### Lo que una app necesita en esta computadora

Una app puede necesitar [plugins](/guide/plugins): deben estar añadidos y activados (y funcionar con el agente en el que se ejecuta la app) antes de que empiece una ejecución, y sus agentes reciben sus herramientas y habilidades (consulta [Ejecutar una app](#run-an-app)). Instalar una app no los añade; su tarjeta de instalación los lista.

Una app puede necesitar cosas en esta computadora: paquetes de Node o Python que usan sus agentes, y comandos como ffmpeg.

- Los paquetes se instalan en la carpeta propia de la app, nunca para toda la computadora, en cuanto instalas o cambias la app, y su primera ejecución los espera.
- En la página de la app, una línea indica mientras se instalan o cuando no se pudieron instalar, con **Mostrar la salida** e **Instalar de nuevo**.
- Un comando que usa y que esta computadora no tiene también se nombra allí: instala ese tú mismo.

## Diseñar su aspecto

La vista de una app es cómo se ve su respuesta: páginas (pestañas y páginas que se abren con un clic), elementos hechos para su respuesta (una tarjeta de un día, un producto con sus puntos fuertes y débiles) y eventos, que indican qué hace un clic. Sin una vista, su respuesta se muestra como una tarjeta sencilla y tablas.

En **Editar** de una app, la pestaña **Diseño** muestra su vista con la respuesta de su última ejecución; **Respuesta inventada** muestra una con su misma forma, y debajo se enumera lo que hay que corregir en ella. En la vista previa, un clic lleva a las páginas y marca elementos como hechos; lo que llega a la app (preguntar a su agente, ejecutarla de nuevo) funciona en la página de una ejecución.

![La pestaña Diseño: la vista del Planificador de viajes con la respuesta de su última ejecución y un interruptor para pasar a una respuesta inventada](images/apps-design.webp)

- **Pedir a un agente que lo diseñe** (una vez guardada la app): empieza una sesión de inmediato como **Creador de apps** con un mensaje sobre ella o, si la app está abierta junto a una conversación, el mensaje se envía a ese agente.
  - Escribe la vista, la prueba con una ejecución, mira imágenes de la respuesta de esa ejecución en la vista y corrige lo que no encaja o se lee mal.
  - Las imágenes se generan en una computadora en oscuro y en claro, y en un teléfono en oscuro, dibujadas por el Chromium con el que Hydor toma imágenes: en [Configuración → Capacidades → Navegador](/settings?s=browser) se puede descargar uno.
- **Empezar desde su respuesta**: una página con un bloque para cada campo de la respuesta, para cambiarla desde ahí.
- **Pedir a un agente que lo cambie**: como arriba, para una vista que ya tiene.
- **Cambiarlo como código**: la vista como JSON, con sus páginas, elementos (HTML con valores como `{{result.days}}`, y CSS) y eventos, tal como los describe el tema de API de la guía ([Apps: vistas](/guide/api#apps-views)); la vista previa sigue lo que escribes.
- **Quitar su vista**: su respuesta vuelve a mostrarse como una tarjeta sencilla cuando guardes.

Los eventos de una vista pueden:

- ir a una página (con el elemento en el que se hizo clic), marcar algo como hecho o establecer un filtro (conservado con la ejecución cuando así se indica), copiar o abrir una dirección;
- pedir un cambio en el resultado, ejecutar uno de sus otros flujos, ejecutarla de nuevo con algunas respuestas cambiadas o empezar otra app;
- poner una lista de experimentos, o la idea de un artículo para probar en tu código, en una solicitud en la página de inicio para que la leas y la envíes;
- añadir, cambiar o quitar un registro que la app conserva.

Las páginas marcadas como página propia de la app se muestran ahí en lugar de su formulario, con lo que la app conserva y su última ejecución.

- Una página así tiene **Actualizar** en la parte superior, que ejecuta la app ahora, y **Configuración** a su lado: las respuestas de su formulario, conservadas para esas ejecuciones, y **Actualizar automáticamente** (cada día, los días laborables o una vez por semana, a la hora que elijas), como en [Explorar](#explore).
- Una app cuya página es un lugar para trabajar con lo que conserva (la Lista de lectura) no tiene ninguno de los dos: su página muestra sus registros de inmediato y sus botones ejecutan su formulario.

Una vista forma parte de la app: tiene versiones junto con ella, viaja en su archivo y sus elementos son archivos propios en su carpeta (ui/).

Además de sus propios elementos, una vista tiene elementos integrados: texto, listas para marcar, tablas y gráficos de barras, y estos para contenido multimedia:

- **Imágenes**: una, o varias una junto a otra, cada una con su pie de imagen.
- **Videos**: un archivo, que se reproduce en la vista, o un enlace a YouTube o Vimeo, que muestra su imagen fija y se reproduce sobre la página al hacer clic.
- **Sonidos**: una grabación o una canción para reproducir.
- **Mapas**: los lugares de su respuesta, a partir de su latitud y longitud, numerados y unidos en orden cuando la vista lo indica.
- **Gráficas**: de líneas, de barras (también apiladas), de áreas, de dispersión, circulares, histogramas, de cajas y mapas de calor, y en 3D puntos, líneas y superficies, dibujadas con Plotly.

Una vista también puede tener **widgets**: elementos dibujados por un script propio (una escena 3D, un juego, un gráfico de una biblioteca que elijas), que cargan de la web (jsDelivr) las bibliotecas que nombran, cada una en una versión exacta. Todo lo que hay en una vista se dibuja en el mismo entorno aislado que las páginas: no puede acceder a esta computadora, a tu inicio de sesión ni a tus otras apps, solo hacer lo que sus eventos permiten.

**Sus propios archivos**, en la pestaña **Diseño**, contiene imágenes, videos, sonidos y datos que acompañan a la app.

- **Añadir archivos** los añade (hasta 100 MB cada uno y 150 MB en total), una imagen se abre en grande y el botón de copiar da el nombre con el que una vista la muestra (`asset:tram.jpg`, en un bloque de imagen, video o sonido, o en el `src` de una plantilla).
- Viajan en su archivo. La vista previa rellena la vista con su última ejecución, o con una respuesta inventada cuyas imágenes y videos son sus propios archivos.

## Darle una pantalla a una app

Una app puede tener una pantalla propia: una página en lugar de su formulario, que la ejecuta y muestra lo que conserva. Una lista de lectura puede mostrar sus enlaces en una tabla en la que buscas y ordenas, un pequeño CRM a sus clientes con un botón que redacta un seguimiento, un contador un recuento de lo que registró.

La pantalla funciona en vivo: lo que envías en su formulario ejecuta la app, su respuesta aparece cuando está lista y sus tablas cambian a medida que sus pasos y agentes cambian los registros.

- **Para darle una**: abre tu app y luego **Más** (⋯) → **Darle una pantalla**. La pantalla se compone de sus partes: su formulario, su respuesta, una tabla por cada lista que conserva (con una conversación con su agente debajo) y sus ejecuciones anteriores. Después, su página se abre en la pantalla.
- **Para cambiarla**: **Más** (⋯) → **Editar la pantalla** la abre en el editor de páginas, donde la cambias como cualquier página ([Cambiar una página tú mismo](/guide/library#change-a-page-yourself)): mueve y da otro estilo a sus partes, o pídeselo al agente.
  - **Añadir** tiene una pestaña **App** con las partes propias de la app: **Su formulario**, **Su respuesta**, **Sus ejecuciones**, **Una conversación con su agente**, un formulario y un botón por cada uno de sus otros flujos, y una tabla y un recuento por cada lista que conserva.
- **O pídeselo a un agente**: “Dale a mi Lista de lectura una pantalla con los enlaces sin leer arriba y un botón que genere el resumen de esta semana”. Los agentes escriben pantallas con las mismas partes y pueden darle a una app más flujos para que los inicien los botones de una pantalla.

**Hablar con su agente.** La conversación de una pantalla (**Preguntar a su agente**, en una pantalla hecha con sus partes) es un chat con el agente propio de la app, con su modelo y sus herramientas: escribe un mensaje y pulsa **Enviar** (o Intro), y responde ahí.

- Puede encontrar y cambiar lo que conserva la app, y ejecutar los flujos de la app por ti y esperar lo que den, así que “añade Piranesi, ya lo he leído” o “¿cuáles de estos no he leído?” funcionan sin más.
- Cuando vuelves, la última conversación sigue ahí; **Nueva conversación** empieza otra y **Conversaciones anteriores** abre una que tuviste antes. Las conversaciones se conservan con la app, aparte de sus ejecuciones.

Una pantalla es una página propia de la app: no está entre los archivos de ningún proyecto, desaparece cuando eliminas la app y viaja en el archivo de la app. Para ejecutar la app desde su formulario con respuestas anteriores, usa **Ejecutar de nuevo con estas respuestas** en la página de una ejecución.

## Darle a una app una app propia

Una app, tuya o ya hecha, también puede tener **una app propia**: una app web cuyas páginas inician su trabajo, lo siguen y muestran lo que encuentra. Sigue siendo la misma app: sus pasos, su dirección, sus claves y sus programaciones se quedan como están, los agentes de tus sesiones la siguen ejecutando, y su tarjeta en una conversación gana **Abrir la app**.

1. Abre la app y elige **Más** (⋯) → **Darle una app propia**. Una app ya hecha pasa primero a ser tuya.
2. Ponle un nombre, indica quién la usa y pulsa **Inicio**. Se abre una conversación con el Creador de apps, que ya sabe de qué app se trata, cuáles son sus preguntas y los campos de su respuesta.
3. El agente crea la app web, enlaza las dos (antes te lo pregunta una tarjeta) y escribe páginas que inician el trabajo, lo siguen y muestran la respuesta.

Una app web enlazada a una app de agentes tiene una pestaña **Flujos**:

- los flujos de la app, con sus preguntas y respuestas en palabras sencillas;
- las ejecuciones recientes (para quién actuaron, cómo salieron, cuándo) con una forma de abrir cada una en su página de ejecución;
- las funciones propias de la app web que sus agentes pueden usar (todas desactivadas hasta que actives una; una que cambia cosas te pregunta en una tarjeta la primera vez que un agente la usa en una ejecución, a menos que hayas elegido **Sin preguntarte** para ella);
- lo que han gastado sus ejecuciones hoy frente a su límite diario;
- **Desvincular**, que devuelve la app de agentes a tus apps con su definición conservada como archivos.

**Agregar trabajo de agentes**, en el **Resumen** de una app web, hace lo mismo desde el otro lado, con una pequeña receta inicial o con una de tus apps de agentes.

**Funciones en tus sesiones.** Cada función tiene un segundo interruptor, **En las sesiones**, junto al de los agentes propios de la app.

- Si está activado, los agentes de tus sesiones pueden listar las funciones que ofreciste, por app (`webapp_list_functions`), y llamar a una (`webapp_call_function`). No se ofrece nada hasta que lo actives.
- Actúan como tú: la app sabe quién eres igual que cuando haces clic en sus páginas, así que sus propias reglas deciden qué puedes tocar, y nada de lo de otras personas.
- Una función que cambia cosas te pregunta en una tarjeta la primera vez que una sesión la llama (una vez por cada función en esa sesión), a menos que hayas elegido **Sin preguntarte** para ella, y el modo Planificar la rechaza. La llamada aparece en la conversación como un paso.
- A una app que está lanzada dentro de Hydor se la llama en su versión lanzada; a una que solo se está creando, en la versión que se está creando.
- La tarjeta muestra lo que el agente le daría a la función como etiquetas y valores, leídos de la descripción que la propia función da de sus entradas (el nombre de cada entrada hecho legible, y los textos largos plegados en unas pocas líneas con **Mostrar todo**).
  - **Mostrar tal como se envió** muestra la entrada tal como la escribió el agente.
  - Una función de los agentes propios de la app pregunta en una ejecución con el mismo tipo de tarjeta.

**Búsqueda por significado en una app web.** Una app web cuyo hydor.json lista `embed` encuentra cosas por lo que significan además de por sus palabras.

- Dentro de Hydor le pide los vectores a Hydor, con una clave que solo abre eso, y Hydor los crea con el modelo que usan la memoria y el cuadro de búsqueda, en el procesador de esta computadora: la [búsqueda por significado](/guide/memory#search-by-meaning) tiene que estar activada y su modelo configurado (**Configuración → Memoria**).
- Si no, la app busca por palabras y lo dice; una app nunca hace que Hydor descargue el modelo.
- Tu propia búsqueda va primero: los textos de una app van al modelo de pocos en pocos, y esperan mientras Hydor te responde a ti.
- Una app puede enviar 64 textos en una llamada, 30 llamadas por minuto y 20.000 textos al día; el recuento de hoy está en su pestaña **Flujos** y en **Detalles** de su Resumen.

**Los modelos de una app web.** Una app web cuyo hydor.json lista `ai` no lleva ninguna clave propia dentro de Hydor: se la pide a Hydor, que responde con tus propios modelos.

- La app pide un nivel (**Rápido**, **Estándar** o **Mejor**), y Hydor usa el modelo que [Configuración → Agentes → Modelos → Niveles](/settings?s=models&find=Tiers) indica para **Custom** (si no, tu [modelo auxiliar](/settings?s=models&find=Helper%20model) cuando es uno de los de Custom, y si no, Automático: respuestas sencillas, sin herramientas). Una app solo puede pedir los niveles que su archivo lista.
- **No se usa nada hasta que lo permitas.** Su **Resumen** tiene una tarjeta, **Qué puede usar**, que dice «Usaría tus modelos (Estándar), hasta 1 $ al día» y tiene **Permitirla**. Hasta entonces se le dice a la app que no lo has permitido, y la tarjeta indica cuántas veces lo intentó.
- Una vez permitida, la tarjeta tiene un interruptor para cada nivel, **Desactivarlo**, y **Lo máximo que puede gastar al día, en dólares** (un dólar para empezar).
  - También muestra lo que la app gastó hoy frente a ese límite, las respuestas y las personas para las que fueron.
  - Cuando se alcanza el límite del día, muestra **Detenida hasta** la hora en que se levanta (medianoche en esta computadora).
- El límite es uno para toda la app: lo que gasta el trabajo de sus agentes (la pestaña **Flujos**) también cuenta en él.
- Hydor cuenta por cada persona, comprobada con la cabecera que firmó, y guarda solo eso: quién, qué nivel, cuántos tokens, cuánto costó, nunca una palabra de lo que alguien preguntó o se le respondió.
- La app recibe la respuesta de un modelo y nada más de Hydor: ni tus herramientas, ni memoria, ni archivos. Una función que pide el modelo es de la propia app: la app la ejecuta como la persona, y Hydor nunca llama a la app para ello.
- Un modelo que aquí no cuesta dinero (uno de esta computadora, o el de tu plan) cuenta como nada frente al límite, así que un límite diario de cinco millones de tokens lo detiene igualmente.
- Una app puede hacer 60 llamadas por minuto, 20 para una misma persona, y cuatro a la vez.

**Correo desde una app web.** Dentro de Hydor la única persona que ha iniciado sesión en una app eres tú, así que el correo ahí es para lo que una app envía además de las cuentas: el aviso de un formulario para ti y su respuesta a quien lo envió, una bienvenida o un recordatorio a una persona de la que la app tiene la dirección, un boletín.

- Una app web cuyo hydor.json lista `mail` no lleva ninguna cuenta de correo: se la pide a Hydor, que envía desde una cuenta de correo que conectaste en [Apps → Apps conectadas → Email](/apps/connected?tab=market). El correo sale en tu nombre, a quien diga la app, así que **no se envía nada hasta que lo permitas**.
- El **Resumen** de la app tiene una tarjeta, **Correo que puede enviar**: dice lo que pasaría («Enviaría correo desde you@example.com, hasta 100 al día»), te deja elegir la cuenta (**Enviar desde**) y **Máximo de correos al día** (100 para empezar), y tiene **Permitirla**.
- Una vez permitida, la tarjeta muestra el recuento de hoy frente a ese número, cuántos se enviaron, cuántos están en espera o no salieron, y las últimas solicitudes; puedes cambiar la cuenta o el número, o **Desactivarlo**, lo que también descarta lo que aún esté en espera.
- Los **enlaces de ese correo** solo se abren para quien haya abierto la app desde Hydor: nadie de fuera puede, así que no cuentes con que un destinatario siga uno. A menos que `APPS_DOMAIN` dé a las apps una dirección propia, los enlaces apuntan a `<name>.localhost` y solo se abren en esta computadora. La tarjeta lo dice, antes de que lo permitas y después.
- **Solo envía la versión lanzada.** Mientras la app se está creando (la vista previa, y todo hasta que la lances), Hydor guarda su correo en la app y no envía ninguno, así que probarla nunca escribe a una persona real.
  - El segundo interruptor de la tarjeta, **Enviar también mientras se está creando**, desactivado al principio, cambia eso, y se desactiva de nuevo cuando apagas el correo.
  - Cada lado tiene su propio recuento del día.
- A cada persona a la que va un correo se le envía un correo propio, así que nadie ve la dirección de otra, y cada uno cuenta como uno. El día vuelve a empezar a medianoche UTC.
- Una app también puede enviar como máximo 60 correos por minuto, a 50 personas a la vez, con un asunto de 900 caracteres y 200.000 caracteres de texto.
- El remitente es siempre la cuenta que elegiste, con el nombre de la app al lado; la app puede indicar adónde van las respuestas. Hydor transmite el texto de la app y el correo con formato tal como están, sin comprobar sus enlaces ni limpiarlos.
- Durante 30 días guarda cuándo, qué app, cuántas personas, la longitud del asunto y cómo terminó, nunca una dirección ni una palabra del correo. No añade ninguna copia a tu carpeta de enviados, aunque algunos proveedores (Gmail) guardan una por su cuenta.
- Mientras no lo hayas permitido, o Hydor no tenga ninguna cuenta que pueda enviar, la app guarda su correo y dice que no se entregó; lo que guardó no se envía después. El correo que aún espera un nuevo intento se pierde si Hydor se reinicia.

## Una app web en palabras sencillas

Las apps web se muestran en palabras sencillas a menos que actives **Detalles técnicos** ([Configuración → General](/settings?s=general&find=Technical%20details), o **Más** en la página de una app). Cada navegador guarda su propia elección, y el agente habla del mismo modo.

**En la conversación**, cinco pasos sobre el cuadro de mensaje muestran en qué punto está: **Descríbelo**, **Elige un estilo**, **Se construye**, **Pruébalo** y **Ponerla en línea**, con una frase sobre lo que está pasando.

- El trabajo del agente se pliega en una línea discreta, que **Mostrar el trabajo** abre.
- El agente pregunta una cosa a la vez, en una tarjeta, y cada tarjeta tiene **Tú decides**.
- Cuando pide permiso para cualquier otra cosa, dice en una frase para qué, con **Mostrar el comando** detrás; las respuestas **Permitir siempre** aparecen una vez que lo abres.
- Los estilos para elegir aparecen uno al lado del otro; pulsa una imagen para verla a tamaño completo.

**La página de una app** muestra solo lo que tú haces: una línea sobre su estado, **Te necesita** cuando algo lo requiere (una clave que agregar, una elección que hacer, algo que corregir, o lo que encontró la comprobación semanal), y la app misma con **Abrir**. A su lado:

- **Pruébalo**: de tres a cinco cosas para probar, escritas por el agente. Pulsa **Funciona**, o **Algo está mal**, cuenta lo que pasó y **Señalar la parte** si quieres: llega al agente. Cuando todas funcionan, se pliega a cuántas son.
- Un cuadro: di qué debería ser distinto y pulsa **Cambiarlo**.
- **Ponerla en línea** (o **Compartirla**, una vez que lo está) y **Deshacer el último cambio**: antes de deshacer dice qué cambio es. Lo que la gente guardó en la app se queda.
- **Comprobada: todo bien**, o cuántas cosas hay que corregir, con **Corregirlas**. Las comprobaciones se ejecutan solas después de cada cambio.
- **Más**: **Lo que guarda**, **Copias de seguridad**, **Claves y servicios**, **Comprobaciones** y **Versiones anteriores**.

**Ponerla en línea** pide una sola cosa en cada pantalla. Hay dos formas de empezar:

| Opción | Qué es |
| --- | --- |
| **Solo aquí** | Gratis y lista en un momento: solo tú puedes usarla, en esta computadora. |
| **En internet** | Usa un servidor que alquilas. Tú eliges dónde. |

Para **En internet**:

1. Hydor te da un texto para pegar en **Startup scripts** al crear el servidor allí, en tres clics.
2. Después pegas la dirección del servidor: Hydor solo se conecta si la máquina es la creada con tu texto, así que no hay nada que comparar, y el servidor se configura solo.
3. Después eliges una dirección web (la tuya, una nueva o una de prueba de sslip.io), agregas las claves de la app y pulsas **Ponerla en línea**.

El texto es para ese único servidor, y lo que contiene sirve solo para la primera conexión: en cuanto Hydor se conecta, el servidor se crea una nueva prueba de quién es, de modo que lo que la empresa guarda del texto ya no puede hacerse pasar por tu servidor. Si eso no se puede hacer, Hydor no toma el servidor y lo dice. La app en el servidor no puede llegar a la dirección en la que la empresa responde sobre la máquina.

**Ya tengo un servidor**, en la primera pantalla, es la otra forma: pegas una línea en él, comparas un código con el que se muestra allí (**Coinciden** o **No coinciden**) y dejas que Hydor lo configure. Puedes salir en cualquier pantalla y volver.

Una vez que la app está en línea, cada noche se hace una copia de lo que guarda. Cada semana Hydor la comprueba, y si te necesita lo dice en una frase que abre la página de la app.

**Con Detalles técnicos activado**, aparecen las pestañas descritas más abajo, y en el **Resumen** su carpeta en **Archivos**, en el editor y en una terminal, **Descargar el código**, su hydor.json para leerlo y cambiarlo, los nombres con los que se inicia cada lugar, tus servidores y sus claves, y los cambios de cada paso.

## Lanzar una app web y mantenerla en marcha

Lo que sigue es lo que ves con **Detalles técnicos** activado. Con la opción desactivada, **Ponerla en línea** te lleva por las mismas cosas una pantalla a la vez ([Una app web en palabras sencillas](#a-web-app-in-plain-words)).

Una app web tiene dos últimas etapas, cada una en una pestaña de su página: **Lanzamiento** y **Ejecutar** una vez que algo está lanzado.

**Dónde puede ir.** **Lanzamiento** empieza con una tarjeta de lugares, y cada uno dice qué significa, qué te pide y cuánto cuesta cada mes.

- **Dentro de este Hydor** es para ti, en esta computadora: allí solo tú has iniciado sesión en una app.
- **Un servidor propio** la pone en un servidor que alquilas, en una dirección propia, para otras personas.
- Una app que deja que Hydor diga quién ha iniciado sesión no puede ir a un servidor, donde no hay ningún Hydor que lo diga: la tarjeta dice **No sirve para esta app**, y lo que hay que hacer es pedirle al agente que le dé cuentas propias.

**Dentro de este Hydor.** **Lanzar dentro de Hydor** hace estas cosas, y sus pasos se muestran a medida que terminan:

1. Guarda como un paso lo que aún no está guardado y toma la versión confirmada (commit).
2. Ejecuta su compilación y la comprueba. Una línea fallida que importa detiene el lanzamiento, y una tarjeta te permite dejar pasar una, lo cual queda anotado en el registro del lanzamiento con tu nombre.
3. Le da una carpeta de datos propia, hace una copia de lo que escribió la versión anterior, la inicia y la revisa.

A partir de ahí la app tiene dos caras, una junto a la otra: la **versión lanzada**, que usas tú (el commit lanzado, con sus propios datos), y la **versión en cambio**, que es **Vista previa**, con datos propios.

- Editar nunca cambia lo que la gente usa hasta **Volver a lanzar**.
- **Volver al lanzamiento anterior** inicia el anterior con los datos tal como están ahora; la copia de seguridad hecha justo antes se conserva.
- **Historial de lanzamientos** enumera cada lanzamiento.

**Qué detiene un lanzamiento.** Toda línea fallida sobre lo que dice su hydor.json lo detiene. De las páginas, solo lo que podría perjudicar a alguien:

- una clave en una página, un formulario en el que otro sitio puede publicar, una cookie de inicio de sesión sin sus protecciones y una página que responde con un error del servidor.

El resto está en la pestaña **Comprobaciones** y no detiene nada. Un archivo que no se puede leer, una compilación que falla y una app que nunca dice que está lista no se pueden dejar pasar.

**Funciona bajo cualquier ruta** enumera, por archivo y línea, las direcciones propias de la app que empiezan por `/`, que se rompen cuando Hydor la muestra bajo una ruta; es algo que corregir y no detiene un lanzamiento.

### Un servidor propio

Necesitas un servidor con su propia dirección (Debian o Ubuntu es lo más fácil; uno pequeño basta) y un nombre que apunte a él.

1. **Añadir un servidor** (en la pestaña **Lanzamiento**): ponle un nombre e indica dónde está, como `user@address`. **Crear la clave** crea una clave para este servidor, guardada en la carpeta propia de Hydor, nunca tus claves SSH, y muestra la línea que hay que poner en el servidor.
2. **Conectar y mostrarlo**, y luego compara la huella digital con la que muestra tu proveedor para el servidor. Pulsa **Es la misma** solo si coinciden: a partir de ese momento se rechaza una máquina que muestre otra distinta, y no se le envía nada.
3. **Revisar el servidor** dice qué hay y qué falta. **Preparar este servidor** lo instala (Docker desde su propio repositorio, y un firewall que deja pasar SSH, 80 y 443), después de una tarjeta que lo explica.
4. Elige el servidor, escribe la dirección que debe tener la app (`https://app.example.com`) y pulsa **Lanzar en el servidor**. Si la app necesita claves para ese lugar, la [tarjeta de claves](/guide/connections#several-keys-on-one-card-with-how-to-get-them) te las pide primero. Después una tarjeta dice qué se envía, adónde y qué claves van con ello.

El lanzamiento toma la versión guardada, nunca la carpeta que estás editando, la comprueba, la envía al servidor por SSH, la construye allí junto a la versión en ejecución, le consigue un certificado, hace una copia de seguridad de sus datos, cambia a ella, revisa su dirección y hace una copia de seguridad que se lee de vuelta; cada paso se muestra a medida que termina.

Si falla después del cambio, la versión anterior se restablece sola, con sus datos si la nueva los había cambiado. Las claves de la app van al servidor y a ningún otro sitio; Hydor recuerda qué puso dónde y no escribe nada en la carpeta de la app.

Lo que se ejecuta en un servidor aparece en **Tus servidores**, con **Abrir**, **Volver al lanzamiento anterior** (si la base de datos ha cambiado de forma desde entonces, pregunta si también hay que restablecer los datos) y **Retirarla del servidor**, que la detiene y deja allí sus datos, claves y copias de seguridad. Un servidor aloja una sola app. Quitar un servidor aquí, o olvidar la app, deja en marcha lo que se ejecuta allí.

**Ejecutar.** **Ejecutar** dice, para cada lugar al que se ha lanzado la app, si está en marcha, muestra su registro (en un servidor también los de Caddy y los de las copias de seguridad), la reinicia y guarda copias de seguridad: una cada día, **Hacer copia ahora**, restablecer una y **Descargar**.

Una base de datos SQLite que la app nombra se copia mientras se ejecuta; en otro caso la app se detiene mientras se copia su carpeta, y la lista lo indica. Una vez a la semana Hydor comprueba que está en marcha y que tiene una copia de seguridad reciente, y solo te avisa cuando algo requiere tu atención.

**Claves.** Una app nombra las claves que necesita, y Hydor las pide en una sola tarjeta, con cómo obtener cada una ([Varias claves en una tarjeta](/guide/connections#several-keys-on-one-card-with-how-to-get-them)).

- Las claves de una app web son **propias**: otra app tiene las suyas, y los agentes no pueden usarlas.
- La tarjeta aparece cuando el agente llega a un paso que necesita una, y antes de un lanzamiento al que todavía le falta alguna (**Continuar con el lanzamiento** pasa entonces a la pregunta propia del lanzamiento).
- Cuando otra app o tu bóveda tiene un valor con ese nombre, la tarjeta lo ofrece (**Usar la guardada para** …) y conserva una copia; nunca toma una por sí sola, y no ofrece ninguna cuando una clave de prueba y una real podrían diferir (los pagos, entre otros). Dentro de Hydor los pagos solo aceptan una clave de prueba.
- **Vista previa** recibe las mismas claves que la versión lanzada y se reinicia para recoger una nueva.
- Las claves marcadas como generadas (un secreto de firma) las genera Hydor, una para la versión lanzada y otra para Vista previa: nunca se muestran ni se piden. Cada lugar en un servidor propio tiene valores propios, y el servidor genera sus propias claves.
- La pestaña **Claves** enumera cada clave con quién la da y qué está configurado, **Cómo obtenerla**, **Añadirlo**, **Reemplazar** y **Quitar**. **Olvidar esta app** quita sus claves, después de nombrarlas.

**Servicios externos.** Cuando una app necesita un servicio externo (una base de datos, correo, búsqueda web, archivos, un modelo, pagos, inicio de sesión con otra cuenta, mensajes de texto, visitas y errores, un dominio, comprobaciones de bots, mapas), el agente los ofrece del catálogo de Hydor en una tarjeta, o tú eliges uno en el **Resumen** de la app, en **Servicios**.

- La tarjeta muestra como máximo tres uno junto a otro, el primero marcado como **Recomendado**: la frase por la que se elige cada uno, lo que paga una app pequeña (**Libre**, luego el primer escalón de pago, con el día en que se leyeron esos precios; pasados noventa días dice **Consultar el precio actual** en su lugar) y su pega.
- **Por qué no** enumera lo que el catálogo deja fuera y por qué; un servicio que por ahora no se puede conseguir también aparece, con **Ver por qué** que lleva a la página que lo explica.
- Cuando las páginas propias de un proveedor no confirmaron un paso para conseguir una clave, la tarjeta lo dice y señala la página en lugar de explicarlo.
- Cuando solo se ofrece un servicio, no hay tarjeta: el agente dice cuál usa y sigue. Cuando una app puede prescindir de él (SQLite en su disco, su propio registro), eso se dice primero.
- Tras una elección, el agente escribe las líneas para su hydor.json y lo que las usa, y la tarjeta de claves pide las claves de ese servicio. **Cambiar** elige otro.

## Una app web construida desde cero

Cada app web la escribe un agente desde cero, con la tecnología que mejor le convenga. Se ejecuta en Hydor porque tiene un archivo en su raíz, **hydor.json**, que dice:

- cómo construirla (si hace falta construirla) y el único comando que la inicia;
- las variables de entorno de las que lee su puerto, su carpeta de datos, su dirección y su secreto, y la dirección en la que escucha;
- una dirección que responde cuando está lista, quién inicia la sesión de las personas y las claves que necesita;
- cuáles de tus servicios usa (modelos, vectores de búsqueda, correo) y dónde está su archivo de base de datos;
- si quieres, cómo probarla después de un lanzamiento y cómo crear una persona de prueba para las comprobaciones.

El agente que la construye escribe el archivo. Para agregar una app que ya tienes, elige **Nueva app** → **Agregar una app web desde una carpeta** y selecciona su carpeta; si su archivo todavía no se puede usar, Hydor dice qué está mal, con una frase por cada problema.

**Su página** (con **Detalles técnicos** activado):

- **Resumen** dice en qué punto está de las etapas y cómo la ejecuta Hydor.
- **Vista previa** es la versión en cambio, como teléfono o como computadora. Tiene **Punto** (toca una parte y una referencia breve pasa al cuadro de mensaje) y **Marcar**.
  - Con **Marcar** eliges partes, dibujas y escribes notas, y luego envías al agente una imagen con tus marcas y, de cada parte, su selector, sus palabras, su HTML y el archivo y la línea de donde viene; consulta [Marcar una página](/guide/web#mark-up-a-page).
- **Datos** aparece cuando nombra una base de datos SQLite.
- Después **Comprobaciones**, **Claves**, **Lanzamiento** y **Ejecutar** una vez que está lanzada.

**Quién inicia sesión.** O lo hace Hydor, y la usas sin una segunda cuenta (Hydor le dice a la app quién está en cada solicitud, firmado para que la app pueda comprobarlo), o la app tiene cuentas propias. Hoy solo tú has iniciado sesión en una app dentro de Hydor.

A través de un túnel que da a Hydor una sola dirección, una app se muestra en la dirección propia de Hydor bajo una ruta propia, también en su **Vista previa**, separada de Hydor; Hydor guarda para ella sus cookies y lo que almacena en el navegador.

Allí, una dirección que la app escribe y que empieza por `/` se sale de su ruta, así que las apps usan direcciones relativas, y la comprobación **Funciona bajo cualquier ruta** enumera las que no lo son. `APPS_DOMAIN` da en su lugar a cada app una dirección propia.

**Las dos versiones.** La que se está cambiando y la lanzada tienen cada una su propia carpeta de datos. La que se está cambiando ejecuta el comando de desarrollo cuando el archivo nombra uno, y si no el comando de producción (después de **Construir**, cuando hay algo que construir).

La app se ejecuta en esta computadora dentro de un sandbox: solo se conserva y se escribe en su carpeta de datos, nada de lo propio de Hydor está en su entorno, y debe escuchar solo donde se le indica (esta computadora dentro de Hydor, todas las direcciones en un servidor).

**Dónde se ejecuta una compilación.** **Construir**, y la compilación de un lanzamiento, se ejecutan en un sandbox: leen y escriben solo la carpeta de la app y un directorio personal propio para la compilación, sin nada de Hydor en su entorno, y llegan solo al registro de paquetes que la carpeta necesita (npm, PyPI, Go, crates.io o RubyGems).

- Una compilación que descarga desde cualquier otro sitio falla, y la página de la app dice entonces adónde intentó ir y qué puedes hacer al respecto.
- La línea bajo **Construir** dice cómo se ejecuta en esta computadora: donde el sandbox no puede limitar la red, una compilación puede usarla; donde no hay ningún sandbox, se ejecuta con tu propio acceso, y la línea lo dice antes de que construyas.
- En el sandbox el historial de git de la app se puede leer y no cambiar.

### Qué mira la comprobación

**Comprobaciones** → **Ejecutar las comprobaciones** copia la app, la construye, inicia la copia con claves inventadas y un sustituto de los servicios de Hydor, y prueba cada cosa que dice el archivo:

- responde cuando está lista y escucha solo donde se le indica;
- deja entrar solo a las personas que Hydor dice (cuando Hydor las hace iniciar sesión) y mantiene las claves fuera del navegador;
- pide modelos, vectores y correo de la forma en que Hydor los acepta;
- supera su propia prueba de humo y se detiene cuando se le pide;
- conserva sus datos tras un reinicio y escribe solo en su carpeta de datos.

Después mira las páginas de esa copia en un navegador, enviando también sus formularios, ya que nada allí es real:

- en un teléfono (páginas anchas, texto pequeño, botones pequeños, cosas tapadas);
- lectura (contraste, títulos, encabezados, etiquetas, el teclado) y peso;
- seguridad (claves en una página, formularios en los que otro sitio puede publicar, la cookie de inicio de sesión, encabezados);
- cosas rotas (páginas, enlaces, imágenes, errores).

Las líneas llegan primero las fallidas, con las que detienen un lanzamiento marcadas; el resto se agrupa, y **Corregirlo** se lo pide al agente.

Las páginas con sesión iniciada se miran cuando Hydor hace iniciar sesión a las personas, o cuando el archivo dice cómo crear una persona de prueba; de lo contrario la pestaña dice que no se miraron. Al final está lo que ningún script puede juzgar, para que lo mires tú.

La comprobación de lo que dice el archivo también se ejecuta sin Hydor, en la carpeta de la app, con el único script que viene con la habilidad que usan los agentes para construir apps web (`node hydor-check.mjs`).

**Claves y servicios.** La pestaña **Claves** enumera las claves que nombra el archivo, cada una con quién la da, por qué y cómo obtenerla, pedida en la [tarjeta de claves](/guide/connections#several-keys-on-one-card-with-how-to-get-them). Tus modelos, vectores de búsqueda y correo se usan solo una vez que los permites en **Resumen**, dentro de sus límites.

## Compartir una app como archivo

Una app puede viajar como un solo archivo, para guardarla o para instalarla en otro Hydor.

- **Para descargar una**: abre la app y luego **Más** (⋯) → **Descargar como archivo**, o usa **Más** (⋯) en su tarjeta de la página Apps. Las apps ya preparadas se descargan igual.
  - El archivo (`.hydor-app`) contiene todo lo que la app hace y necesita, sus propios archivos (imágenes, videos, datos) y las apps a las que llaman sus pasos. Cuando guarda datos, **Incluir los registros que guarda** los añade también.
  - Su carpeta, sus claves, su página pública y los proyectos desde los que empiezan sus preguntas se quedan aquí: las claves que necesita viajan solo por su nombre, y se piden donde se instala.
- **Para instalar una**: pulsa **Nueva app** en la página Apps, luego **Instalar desde un archivo**, y elige un archivo `.hydor-app`, `.zip` o `.json` (hasta 160 MB); o suelta el archivo en la página Apps.

Antes de crear nada, una tarjeta muestra qué es, con palabras sencillas:

- su nombre y lo que hace, **Lo que te pregunta** (con las preguntas opcionales marcadas), **Lo que obtienes**, **Cómo funciona**, **Los agentes pueden usarla**, con un interruptor para impedir que los agentes la ejecuten, y **Una clave que necesita** (o **Claves que necesita**), para dar ahora o en su primera ejecución;
- **Lo que usa aquí** (plegado, y se abre solo cuando algo merece una revisión):
  - quién hace el trabajo, sus pasos, sus propios archivos, los scripts de su vista y las bibliotecas que cargan, sus pantallas;
  - las herramientas que puede usar, los modelos que usa, las apps que vienen con ella, lo que instala y los comandos que usa;
  - lo que guarda, si tiene memoria y sus límites.

Cada modelo se muestra como está configurado aquí, aquí con otro nombre, a través de OpenRouter (se añade a tus modelos la primera vez que se ejecuta, y su clave se pide junto con las claves de la app), o no configurado aquí: en esos casos, elige uno de tus modelos para sustituirlo, o déjalo en el modelo predeterminado del agente. Pulsa **Instalar**.

Algunas cosas cambian al entrar, y la tarjeta indica cuáles:

- se omite una carpeta en la que trabajaba en otro lugar (cada ejecución recibe una propia);
- un modo que permite cada paso sin preguntar empieza como **Auto**;
- se descarta un agente que esta computadora no tiene;
- una app que viene con ella y es igual a una que ya tienes se vuelve a usar; si no, se instala junto a las tuyas;
- su página pública empieza cerrada y no tiene claves de API.

El archivo de una app ya preparada indica de qué app se trata: donde desinstalaste esa app, instalar el archivo la recupera (**Instalada de nuevo**); donde la tienes, el archivo se instala como una copia tuya, para cambiarla como quieras.

Al descargar el código de una aplicación web en macOS y Linux, se conservan los nombres de archivo con espacios o saltos de línea. Al vincular sus flujos, se impide mover la carpeta de una aplicación de agente dentro de sí misma, incluso si distintas rutas apuntan a la misma carpeta.

Los cambios en **hydor.json** de una aplicación web se aplican al volver a abrir su página o consultar su estado, aunque la fecha del archivo no cambie. Si corriges un archivo no válido, el error desaparece cuando se vuelve a leer.

## Pídeselo a un agente

- ¿Qué backend puede ejecutar pasos de código y qué límite de memoria tiene Python?

Los agentes de Hydor pueden crear y ejecutar apps por ti mediante su API, con tu visto bueno en una tarjeta. Por ejemplo:

- “Busca la app que puede trazar en un mapa un viaje de tres días. Planifica mi fin de semana en Lisboa y agrupa las paradas cercanas para reducir el tiempo de traslado.”
- "Usa Podcast Studio para escribir un guion a partir de mi carpeta podcast/ y dime qué archivos se omitieron. Estima el texto legible antes de ejecutarlo."
- "Crea una app llamada Informe semanal que pida un proyecto y un intervalo de fechas, y responda con un resumen y una tabla de lo que cambió."
- "Hazme una app que me diga los mejores días de playa de esta semana cerca de un pueblo que yo indique." (el Creador de apps muestra primero un boceto y la construye cuando se lo dices)
- "Hazme una app web para mi taller de bicicletas donde los clientes reserven reparaciones y paguen un depósito." (si no dices de qué tipo, el agente puede mostrar los tipos en una tarjeta, y luego un boceto antes de crear nada)
- "Revisa mi app de reservas y corrige lo que encuentren las comprobaciones en sus páginas."
- "Activa Detalles técnicos en este navegador."
- "Añade mi servidor en deploy@203.0.113.7 y lanza ahí mi app del taller de bicicletas como https://bikes.example.com." (pregunta en una tarjeta antes de cada paso que cambie algo, y tú mismo comparas la huella digital)
- "¿Está en marcha mi app del taller de bicicletas en el servidor? Muéstrame sus últimos errores."
- "Convierte esta sesión en una app que pueda ejecutar de nuevo."
- "Deja que el asistente de mi app de atención al cliente use mis modelos, hasta dos dólares al día." (la tarjeta de su página te lo pregunta primero)
- "Deja que mi app del taller de bicicletas envíe su correo desde mi cuenta, hasta 50 al día." (te lo pregunta antes en una tarjeta)
- "Muestra la respuesta de mi app Comparador de precios como una tarjeta de comparación en lugar de una tabla."
- "Fija el Planificador de viajes y mi Informe semanal en la parte superior de la página Apps, con el informe primero."
- "¿Qué apps usé últimamente y cómo salieron sus últimas ejecuciones?"
- "Ejecuta de nuevo mi Comparador de precios con las mismas respuestas de la última vez."
- "Planifica un viaje de 4 días a Lisboa en mayo para los dos." (el Planificador de viajes se ejecuta aquí y pide lo que necesita)
- "Cambia los días 2 y 3, y haz el último día más ligero." (después de que una app se ejecutó aquí: el cambio va a su tarjeta, que se actualiza)
- "¿Qué tiempo hará en Zermatt esta semana? ¿Y qué puedo cocinar con huevos, espinacas y papas?" (Pronóstico del tiempo y Cocina con lo que tienes se ejecutan aquí, y cada una muestra su respuesta en su vista)
- "Hazme un cuestionario sobre el Imperio romano, diez preguntas difíciles."
- "Busca parques para perros y cafés cerca de Alexanderplatz, en Berlín." (la app Explora un lugar se ejecuta aquí, y pregunta primero salvo que esté en tu lista)
- "Ejecuta mi Planificador de viajes sin preguntarme cada vez." (el agente la coloca en **Ejecutar sin preguntar**, igual que **Ejecutar siempre** en su tarjeta)
- "Ejecuta la app Planificador de viajes para Lisboa, cuatro días desde el 20 de noviembre, y muéstrame el resultado cuando termine."
- "Ejecuta mi app de Investigación de empresas con cada una de estas 20 empresas y dame la tabla."
- "Ejecuta mi Planificador de viajes cada viernes a las 18:00 para Lisboa, tres días."
- "Abre una página pública para mi app Carta de presentación, con un máximo de 1 $ al día."
- "Detén todas las ejecuciones de mi app Comparador de precios y revoca sus claves de API."
- "Desinstala la app Resumen de noticias semanal y evita que los agentes ejecuten mi app Comparador de precios en las sesiones."
- "Crea una app con pasos que lea cada enlace que le envíe, lo resuma con un modelo rápido y lo guarde en una lista de lectura."
- "Crea una app que pida uno de mis proyectos, encuentre lo que dicen sus documentos sobre un tema y escriba un informe de dos páginas."
- "Crea una app que necesite el plugin de audio y video y me diga cuánto dura una grabación."
- "Haz que mi app de cuestionarios piense con Rápido."
- "Ejecuta las apps ya preparadas con Custom, pero mantén Codex para el informe de investigación profunda."
- "Configura Sobre ti: vivo en Lyon, soy vegetariano y tenemos Netflix y Canal+." (el agente pide tu visto bueno antes de cambiar Sobre ti)
- "Haz que mi app Ideas de recetas pregunte la dieta solo una vez, desde Sobre ti, y responda en mi idioma."
- "Añade un paso a mi app Vigilancia de la competencia que me avise solo cuando algo haya cambiado."
- "En mi app Explorador de compras, después de encontrar los productos, pregúntame cuáles comparar como opciones que pueda marcar, y compara solo esos."
- "Instala la app de reading-list.hydor-app que está en mi carpeta Descargas."
- "Crea una app que resuma el tiempo de una ciudad con OpenWeather. Necesita mi clave de API de OpenWeather."
- "Añade un mapa de las paradas y un gráfico de lo que cuesta cada día a la vista de mi app Escapada urbana."
- "Añade las fotos de ~/Pictures/Lisbon a mi app Escapada urbana y muéstralas en su primera página."
- "Dale a la vista de mi app Informe semanal un gráfico 3D de las cifras, como un widget con three.js."
- "Dale a mi Lista de lectura una pantalla con los enlaces sin leer arriba y un botón que cree el resumen de esta semana."
- "Diseña una vista para mi app Informe semanal: una página con el resumen y las cifras arriba, y otra página que muestre cada cambio como una tarjeta que pueda marcar."
- "En la vista de mi app Comparador de precios, añade en cada tienda un botón que la ejecute de nuevo solo para esa tienda."
- "Refuerza mi app Resumen de enlaces y pruébala primero con sus ejemplos."
- "Haz que el paso Buscar su título de mi app Resumen de enlaces pase su trabajo a un agente cuando falle."
- "La última ejecución de mis Alertas de citas salió casi vacía: ¿qué pudo faltarle y por qué?"
- "Haz que Explora cree una edición nueva cada mañana a las 6:30, siempre con la Fórmula 1."
- "Dale a mi Planificador de viajes una app propia, con una lista de mis viajes."
- "Deja que los agentes de mis sesiones consulten los hallazgos de mi app Mesa de investigación, pero que no añadan ninguno." (el agente activa **En las sesiones** en la que solo lee, en una tarjeta)
- "Busca lo que dice mi Mesa de investigación sobre el tranvía 28." (un agente en una sesión llama a la búsqueda de la propia app como tú)
- "Lanza mi app del taller de bicicletas dentro de Hydor." (el agente pregunta primero en una tarjeta, y los pasos aparecen según terminan)
- "¿Está en marcha mi app del taller de bicicletas y cuándo fue su última copia de seguridad?"
- "Restaura la copia de seguridad de esta mañana."
- "¿Qué claves necesita aún mi app del taller de bicicletas antes de poder lanzarse? Pídemelas."
- "Añade a Hydor la app de mi carpeta de notas, revisa su hydor.json y corrige lo que falle."
- "¿Qué servicio de correo debería usar mi app del taller de bicicletas? Déjame elegir." (el agente pone la opción en una tarjeta y luego pide sus claves)

- "Abre mi aplicación web y su vista previa de desarrollo en este Mac."
- "Descarga el código de esta aplicación web y comprueba que se conservan los nombres de los archivos fuente."

Las fuentes de una carpeta se comprueban con el archivo abierto y la carpeta seleccionada antes y después de leerlas. Una ruta modificada se omite antes de enviar su contenido al redactor.

El complemento independiente Podcast Studio aplica las mismas comprobaciones a las fuentes de carpetas.
