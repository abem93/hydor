# Páginas, documentos e imágenes

Los agentes pueden responder con una página en lugar de texto sin formato: un informe, un gráfico, una tabla para comparar opciones o una pequeña herramienta, como un seguimiento o una lista de verificación. También crean diapositivas, documentos, hojas de cálculo, documentos LaTeX, cuadernos y diagramas que puedes editar como en PowerPoint, Word, Excel, Overleaf, Jupyter o draw.io.

Lo que conservas se guarda en los archivos de su proyecto (los detalles del proyecto → **Archivos**), junto con tus imágenes, videos, sonidos y páginas web guardados. Este tema explica cómo ver una página mientras se escribe, cambiarla y conservarla, las imágenes, los videos y los sonidos, cómo crear los tuyos, los diseños, los diagramas, los tableros, las diapositivas, la exportación, cómo pedirle cambios a un agente y la publicación.

![La pestaña Archivos de un proyecto en su página: sus documentos, presentaciones e imágenes como mosaicos entre los archivos de la carpeta](images/library.webp)

## Páginas en la conversación

Cuando una imagen dice más que las palabras, un agente muestra una página: un informe, un gráfico, una tabla, un diagrama, una maqueta u opciones para elegir. Cualquier agente de la app puede hacerlo; pídelo con palabras sencillas («muéstrame esto como un gráfico», «compara las tres laptops en una tabla»). Un solo gráfico, diagrama o imagen suele venir dentro de la propia respuesta (consulta [Matemáticas, diagramas, figuras e imágenes en las respuestas](/guide/sessions#maths-diagrams-figures-and-pictures-in-replies)).

En una pantalla ancha, la página se abre al lado de la conversación en cuanto el agente empieza a escribirla (consulta [Ver una página mientras se escribe](#watch-a-page-as-it-is-written)), y la conversación guarda una pequeña tarjeta para ella: su título, qué es («Una página · 24 KB», «En los archivos de Tesis · versión 2») y **Abrir**, o **Al lado** en la que se muestra allí. Haz clic en una tarjeta para mostrar su página al lado de la conversación.

Cuando un turno crea o cambia varias páginas o documentos, ninguno se abre solo: cada uno espera tras su tarjeta.

En una ventana más estrecha, en un teléfono o con el panel junto a la conversación cerrado, la página aparece dentro de la respuesta, tan ancha como la conversación, y crece para ajustarse a su contenido. Una página alta se detiene a la mitad de la altura de la ventana, de modo que la conversación que la rodea siga a la vista, y muestra **Ver la página completa** en su borde inferior (las diapositivas siempre se muestran completas). La barra sobre la página tiene:

- el título de la página.
- **Conservar**: conserva la página en los archivos de un proyecto (consulta [Conservar una página](#keep-a-page)).
- **Editar** (el lápiz): la abre para cambiarla (consulta [Cambiar una página tú mismo](#change-a-page-yourself)).
- **Guardar como archivo** (el icono de descarga): guarda la página como un archivo `.html` que puedes abrir en cualquier navegador, con su aspecto ya preparado.
- **Pantalla completa** (el icono de expandir): abre la página sobre la app. Pulsa Escape, toca el botón de cerrar (✕) o haz clic fuera de ella para cerrarla.

Una página se ejecuta en un marco propio, separado de la app: no puede acceder a la app, a tus archivos ni a tu inicio de sesión. Puede cargar desde la web bibliotecas de gráficos y de otro tipo.

Las imágenes que un agente crea para una página (una imagen, un dibujo, una gráfica, una foto gratuita) van dentro de la propia página, reducidas cuando esta computadora puede hacerlo (una página puede pesar hasta 2 MB en total), de modo que se vean dondequiera que se abra la página.

Un video de tu dispositivo, uno que hayas conservado o uno creado con IA lo guarda la app y se reproduce en la página dondequiera que se abra (en su propia dirección y también publicado); una página también muestra videos de YouTube y Vimeo a partir de su dirección.

Las páginas parecen parte de la app: los agentes las crean con su tema, claro u oscuro según esté la app, con los colores de tu tema (también los tuyos propios) y la fuente de la app, y una página abierta cambia con ellos cuando cambias de tema. Una página escrita con aspectos propios para claro y oscuro muestra el que corresponde al tema de la app, sea cual sea la configuración de tu dispositivo.

Pide otro aspecto cuando quieras uno: «con los colores de nuestra marca», «una página oscura con acentos de neón».

Las diapositivas que crea un agente se muestran en la conversación como una presentación: haz clic en la diapositiva o en sus flechas para recorrerla, en el botón de cuadrícula para ver todas las diapositivas y en el botón de pantalla completa para presentarla ([Diapositivas](#slides)).

Si compartes la sesión con un enlace de solo lectura, la persona también ve sus páginas, pero no puede conservarlas ni cambiarlas, y lo que elija en ellas no va a ninguna parte ([Compartir un enlace de solo lectura](/guide/sessions#share-a-read-only-link)).

## Ver una página mientras se escribe

Mientras un agente escribe una página, la ves crecer: los títulos, luego el texto, las tablas y las tarjetas, a medida que llegan. Hasta que tiene algo que mostrar (los estilos de una página suelen llegar primero), la marca de la app y «Escribiendo la página…» ocupan su lugar. En una pantalla ancha (1.100 píxeles o más) se abre sola en un panel junto a la conversación, para la sesión que está en pantalla.

La línea superior del panel dice **Escritura** con cuánto ha llegado hasta ahora; el botón de código a su lado muestra en su lugar el HTML de la página a medida que llega, y el botón del ojo vuelve a la página. En una ventana más estrecha, o en un teléfono, la página crece en su tarjeta dentro de la conversación. Sus scripts esperan hasta que la página está completa y entonces se ejecuta.

El panel también se abre para un archivo HTML que un agente escribe entero (el `index.html` de un sitio estático, por ejemplo), con sus imágenes y estilos de la carpeta del archivo.

Un documento, unas diapositivas, una hoja de cálculo o un documento LaTeX crece del mismo modo mientras un agente lo escribe, en el panel (en su propio editor) y, si lo tienes abierto en su propia página, también allí; en un teléfono, o en una ventana estrecha, **Abrir** en su línea de la conversación lo muestra sobre todo lo demás.

Bajo su título, «Un agente está escribiendo una nueva versión» y un punto indican que está ocurriendo; mientras tanto es de solo lectura (su barra de herramientas atenuada) y el cursor del agente, con una pequeña bandera **Agente**, muestra dónde están llegando sus palabras, y se mantiene a la vista salvo que te desplaces a otro sitio.

Un documento largo que se vuelve a escribir se queda como estaba y solo se mueve lo que cambia: las palabras nuevas sustituyen a las antiguas a medida que llegan.

En las diapositivas, se ve la diapositiva que se está escribiendo, con un recuadro alrededor de la parte que se escribe; en una hoja de cálculo, la celda que se está escribiendo aparece enmarcada y sus fórmulas se calculan a medida que llegan; el código fuente de un documento LaTeX crece y sus páginas se componen una vez guardado.

Cuando termina el guardado del agente, su versión ocupa el lugar de lo que veías; si falla o lo detienes, la página se queda como estaba. Los cambios tuyos que aún no hayas guardado se dejan tal cual: una nota indica que un agente está escribiendo una nueva versión, y siguen siendo tuyos hasta que los guardes.

Si estás escribiendo cuando empieza (las palabras de una diapositiva, una celda, un comentario), la versión del agente espera a que termines, y lo que escribiste cuenta como un cambio tuyo. Un agente que trabaja por pasos (una sección, unas cuantas diapositivas o unas celdas cada vez) muestra aquí cada paso a medida que llega.

Un documento que el agente crea como archivo también se abre en el panel: un archivo Markdown, un archivo de Word, Excel o PowerPoint, un PDF, un archivo LaTeX, una tabla CSV o TSV, un cuaderno o un libro electrónico, tanto si lo escribió el agente, como si lo creó uno de sus comandos o te lo entregó.

Un archivo Markdown, LaTeX, CSV o TSV que el agente escribe de una sola vez se muestra a medida que llega su texto (el Markdown con el aspecto que tendrá), bajo **Escritura** y cuánto ha llegado hasta ahora; cualquier otro archivo se muestra cuando ya está listo.

A partir de ahí, el panel muestra el archivo como lo hace la ventana de archivos, para leerlo, cambiarlo y guardarlo ([Vista previa de un documento en el visor de archivos](/guide/documents-voice#preview-a-document-in-the-file-viewer)), y incorpora cada cambio que el agente le hace a medida que llega. Un documento en varias formas cuenta como uno solo: el `report.md` que escribió un agente y el `report.pdf` que creó a partir de él, o un documento que guarda la app y el PDF exportado a partir de él.

El panel conserva lo que viste; solo un archivo cede su lugar a otra forma del mismo que el agente entrega.

Pide al agente que cambie una página o un documento que está abierto, junto a la conversación o en pantalla completa, y verás cómo se hace el cambio allí, en ese turno o en cualquier turno posterior, ya sea que los documentos se abran solos o no:

- Un documento, unas diapositivas, una hoja de cálculo, un documento LaTeX o un diagrama que guarda la app muestra su nueva versión a medida que llega, como se explicó antes.
- Una página mostrada o guardada de nuevo muestra su nueva versión a medida que se escribe, en lugar de la anterior.
- En un archivo Markdown, cada edición se muestra en su sitio a medida que el agente la escribe: la parte que se cambia se ilumina con el color del agente y su bandera **Agente** (primero un recuadro de línea discontinua alrededor de las palabras que está a punto de cambiar), se mantiene a la vista salvo que te desplaces a otro sitio, y la luz se desvanece una vez que el cambio está en el archivo.
  - La línea superior del archivo dice **Cambiando** mientras tanto. Un cambio que llega de golpe (de un agente que entrega sus ediciones completas, o de un comando) se ilumina un momento donde aterrizó, sin la bandera.
- En un archivo LaTeX, el código fuente muestra cada edición a medida que se escribe, con el cursor del agente; en un archivo HTML, la página la muestra.
- Un archivo de Word o Excel, o una tabla CSV, que el agente cambia con sus comandos, muestra cada cambio una vez hecho, donde estabas leyendo.

Los cambios tuyos que aún no hayas guardado se dejan tal cual. Un archivo abierto en la ventana sobre la conversación (**Abrir** en su tarjeta) muestra las ediciones del agente del mismo modo.

El panel se abre solo para una página o documento a la vez: el primero que un turno crea o cambia, ya lo hayas pedido tú o lo haya creado el agente por su cuenta.

Si el agente sigue y crea o cambia un segundo elemento en el mismo turno, el panel vuelve a lo que mostraba antes (o se cierra), y nada más se abre solo en ese turno: cada página y documento tiene su tarjeta en la conversación, que lo abre al lado.

Una página con el mismo título que una que el turno ya creó es esa misma página otra vez, no una segunda: un agente que escribe una maqueta en un archivo HTML para comprobarla y luego te la muestra creó una sola página, y el panel pasa a la que muestra.

Un panel que cierras permanece cerrado durante el resto del turno, y lo que mostraba no se abre solo de nuevo, en este turno ni en uno posterior, hasta que el agente empiece a escribirlo o editarlo otra vez. Uno que contiene cambios tuyos sin guardar se deja tal cual.

```mermaid
flowchart TD
  A[Un agente empieza a escribir una página o un documento] --> B{¿Ventana de 1.100 píxeles de ancho o más y el panel no está cerrado?}
  B -- no --> C[Crece en su tarjeta dentro de la conversación]
  B -- sí --> D{¿Es el primero de este turno?}
  D -- sí --> E[Se abre al lado de la conversación mientras se escribe]
  D -- no --> F[Su tarjeta espera a que lo abras al lado]
  E --> G[Un segundo en el mismo turno: el panel vuelve a lo que mostraba antes]
  G --> F
```

- Arrastra el borde izquierdo del panel para hacerlo más ancho o más estrecho; la app recuerda el ancho en este dispositivo.
- Cuando una conversación tiene varias páginas, haz clic en el título de la página en el panel para cambiar a otra.
- **Pantalla completa** (el icono de flechas, a la izquierda de **Más**) muestra la página o el documento sobre toda la app; **Mostrar junto a la conversación**, en su lugar allí, lo devuelve. Se abre de nuevo en su destino, así que los cambios tuyos sin guardar se guardan primero cuando lo indicas (en el caso de un archivo, se te pregunta antes de descartarlos).
- **Más** (⋯) en el panel tiene **Abrir en su propia página** (una página guardada), **Mostrar en Archivos** (un archivo HTML), **Mostrar en Finder**, **Mostrar en el Explorador de archivos** o **Mostrar en la carpeta** (en la app de escritorio; consulta [Trabajar con archivos y carpetas](/guide/files-git#work-with-files-and-folders))
  - **Guardar como archivo** (o, para una página guardada o unas diapositivas, **Descargar como** PDF, documento de Word, archivo de PowerPoint o página web)
  - **Abrir los documentos aquí mientras se escriben**: desactívalo, y las páginas y los documentos esperarán a que los abras desde sus tarjetas.
  - Para un archivo, **Más** tiene **Abrir en Archivos**, el mismo interruptor, **Empezar una sesión con él**, añadirlo a un proyecto, **Guardar una copia** y **Copiar ruta**.
- Las diapositivas se abren en el panel en el editor de diapositivas ([Editar diapositivas](#edit-slides)).
- ✕ cierra el panel. **Detalles** en el encabezado de la sesión abre en su lugar los detalles de la sesión.

## Cambiar una página tú mismo

Cualquier página que un agente muestra o guarda, cualquier página que hayas conservado y cualquier archivo HTML que escriba un agente se puede cambiar, de tres maneras. Elige una con los botones de la parte superior de la página (en el panel junto a la conversación son iconos: el ojo, el lápiz y el signo de código):

![Una página abierta en Editar: una tabla seleccionada, con su barra encima y la pestaña Parte a la derecha](images/library-edit.webp)

- **Usar**: la página tal cual, funcionando: escribe en sus campos, marca sus casillas, elige sus opciones.
- **Editar**: cámbiala haciendo clic en ella. Sus scripts se mantienen en pausa mientras lo haces, de modo que la página se queda quieta.
- **Código**: su HTML, con la página al lado (debajo en un panel estrecho) mostrando tus cambios un momento después de que los escribas.

Junto a ellos, los botones de pantalla muestran la página como en una **Computadora**, una **Tablet** o un **Teléfono** (en el panel y en una ventana estrecha, un solo botón con un menú), y el campo **Ancho** le da el ancho que escribas, de 240 a 3000 píxeles.

El botón de zoom (**Ajustar**, o de **50%** a **200%**) hace la página más grande o más pequeña para verla: **Ajustar** muestra todo lo que permite el espacio, y con un zoom mayor que el espacio disponible la página se desplaza hacia los lados. En **Editar**, Ctrl+rueda sobre la página, Ctrl+= y Ctrl+- acercan y alejan, y Ctrl+0 vuelve a **Ajustar**.

Una página se abre con todo el ancho que permite el espacio; el ancho de una tablet o un teléfono, un ancho propio y el zoom duran mientras la página está abierta. En **Editar**, lo que cambias con una tablet o un teléfono seleccionados es para ese tamaño de pantalla ([Cambiarla para teléfonos y tablets](#change-it-for-phones-and-tablets)).

### Editar haciendo clic

1. Haz clic en una parte de la página: un título, un párrafo, una imagen, una tarjeta, una tabla. Aparece con un marco con su nombre (“Título 2”, “Imagen”, “Tarjeta”) y una barra pequeña a su lado.
2. Haz clic de nuevo (o doble clic) para escribir en ella: el cursor se coloca donde hiciste clic. Mientras escribes, un clic en otras palabras sigue escribiendo allí.
   - Selecciona unas palabras y una barra sobre ellas muestra el tipo de bloque en el que están (**Texto**, **Título 1**, **Lista con viñetas**…, para convertirlo en otro), **Negrita**, **Cursiva**, **Subrayado**, **Tachado**, **Código** (Ctrl+E), **Color y resaltado** (un color para las palabras, o uno detrás de ellas), **Convertir en enlace** (Ctrl+K), **No es un enlace**, **Palabras sencillas** y **Hecho**.
   - En un teléfono la barra aparece en cuanto escribes. Esc deja de escribir y elige el bloque.
   - Un enlace que escribes como `example.com` lleva a ese sitio (se le pone delante `https://`), una dirección de correo se convierte en un enlace de correo y un número de teléfono en un enlace de llamada; una dirección que ejecutaría código (`javascript:`) o mostraría un archivo (`data:`) se rechaza, y el campo lo indica.
3. La barra junto a una parte elegida:
   - **Arrastra su asa** (⠿) para mover la parte a otro lugar del flujo de la página. Una línea muestra dónde caerá: a lo ancho cuando las partes están una debajo de otra, a lo largo del lado de la parte junto a la que cae cuando están en una fila o una cuadrícula. Mantén pulsada Ctrl, o ⌥ en una Mac, para soltar una copia.
   - **Haz clic en ella** para abrir el menú de la parte (el mismo que abre un clic derecho, y el ⋮⋮ junto a un bloque, más abajo). Tiene:
     - **Elegir la parte que lo rodea** (Esc hace lo mismo), **Cambiar las palabras**, **Subir** y **Bajar**, **Duplicar** (Ctrl+D) y **Eliminar** (la tecla Supr).
     - **Editar imagen** para una imagen (**Editar video** para un video de tu dispositivo, uno que guardaste o uno hecho con IA: [Editar imágenes y videos](#edit-pictures-and-videos)).
   - **Arrastra las asas pequeñas** de cualquier lado o esquina para hacerla más ancha o más alta. Shift mantiene su forma. Lo que arrastras es el borde que ves: el relleno y el borde quedan dentro del tamaño, y una parte en una fila de hermanas conserva el tamaño que le des.
   - **Sus bordes se ajustan** a los bordes y tamaños de las partes que la rodean, con guías rosas y su tamaño en una pequeña etiqueta. Mantén pulsada Alt (⌘ en una Mac) para cambiar su tamaño sin ajuste.

Las teclas funcionan como en otros editores: Ctrl+C, Ctrl+X y Ctrl+V copian, cortan y pegan la parte elegida (también en otra página, mientras la app está abierta); Ctrl+G la envuelve en un bloque y Ctrl+Shift+G saca lo que hay dentro; las teclas de flecha eligen la parte de arriba, de abajo, la que la rodea o la que está dentro; Alt+↑ y Alt+↓ la mueven.

Ctrl+C, Ctrl+X y Ctrl+V también llegan al portapapeles del sistema (la parte va allí como HTML y como texto, así que se pega en otras apps, y de vuelta en una página como la misma parte), Ctrl+A elige todas las partes de la página (Supr las quita todas, en un solo paso) y las teclas de flecha mueven una parte colocada en lugar de elegir a su vecina (más abajo).

El botón del teclado al final de la barra sobre la página (o Ctrl+Shift+/) muestra todas las teclas, con un campo para buscar una.

Haz **Clic derecho** en una parte para elegirla y abrir su menú (Shift+clic derecho deja el menú propio del navegador, para la ortografía; la tecla de menú o Shift+F10 lo abre en la parte elegida; en un teléfono, mantén pulsada la parte, o toca su asa).

Es el menú del bloque con lo que hay bajo el puntero arriba: para un enlace **Abrir el enlace**, **Cambiar el enlace** y **Quitar el enlace**; para una imagen **Reemplazar la imagen**, **Editar imagen** y **Descripción**.

Para cualquier parte **Colocar libremente** (o, una vez colocada, **De vuelta en el flujo**, **Traer adelante** y **Enviar atrás**); luego **Convertir en**, **Color**, **Duplicar**, **Subir**, **Bajar**, **Cortar**, **Copiar**, **Pegar**, **Eliminar**, **Comentar** y **Preguntar al agente**. Mientras escribes, empieza con las opciones propias de las palabras: **Cortar**, **Copiar**, **Pegar**, **Pegar sin formato**, **Seleccionar todo**, **Enlace**, **Negrita** y **Cursiva**.

En la página misma, no en una parte, ofrece **Pegar** y **Seleccionar todas las partes**.

**Colocar libremente**, en ese menú o en **Posición** de la pestaña **Parte** (**Colocar libremente y luego arrastrar**), hace que una parte se mueva desde donde la página la pone, sin saltos; arrástrala por su asa, o presionándola, y va adonde va el puntero.

Ajusta sus bordes y su centro a los de las partes que la rodean, de la caja en que está y de la página, con finas líneas rosas entre ellos y las distancias en pequeñas etiquetas, y toma el mismo espacio que hay entre las partes que tiene al lado.

Shift mantiene el movimiento recto, Alt (⌘ en una Mac) desactiva el ajuste, y Ctrl (⌥ en una Mac) arrastra una copia y deja la parte donde estaba. Las teclas de flecha mueven una parte colocada un píxel, con Shift diez, y una serie de pulsaciones es un solo paso para deshacer.

Lo que escribe son los números que **Posición** ya tiene (**Desde arriba**, **Desde la izquierda**…), que aún puedes escribir; **De vuelta en el flujo** los quita.

Una parte que **Se fija al desplazar** se arrastra de la misma manera hasta donde debe fijarse en la pantalla: lo que cambia es su **Desde arriba** (o su **Desde abajo**, cuando es el que tiene), y se ajusta a la parte superior, al centro y a la parte inferior de la pantalla y justo debajo de una parte que se queda en la pantalla, como un encabezado.

Hasta que te desplazas, se queda donde cae en la página, y un contorno rosa discontinuo muestra dónde se fijará. ↑ y ↓ mueven el lugar donde se fija (← y → solo en una caja que se desplaza hacia los lados), y **De vuelta en el flujo** hace que deje de fijarse.

**Buscar y reemplazar**: Ctrl+F abre una barra sobre la página para buscar palabras (Enter para la siguiente coincidencia, Shift+Enter para la anterior; **Coincidir mayúsculas y minúsculas**, **Palabras completas** y **Expresión regular**); Ctrl+H añade **Reemplazar con**, **Reemplazar** y **Reemplazar todo**. Cada coincidencia se tiñe y la que está a la vista, con más fuerza. Solo cambian las palabras: las etiquetas, clases y direcciones de una parte nunca cambian, y **Reemplazar todo** es un solo paso para deshacer.

En un teléfono, toca una parte para elegirla y tócala de nuevo para escribir en ella. Las pestañas debajo de la página (**Parte**, **Capas**, **Página**) abren un cajón con lo que puedes cambiar; la flecha lo pliega, y se pliega solo mientras escribes.

**Añadir** pone una parte nueva después de la elegida, dentro de ella o al final de la página (elige dónde con **Colocar**: **Después**, **Dentro** o **Al final**). Enumera:

- **Básicos**: un título, texto, un botón, un enlace, una imagen, una lista, una lista de tareas, un recuadro destacado, una cita, un divisor, algo de espacio vacío.
- **Disposición**: una sección, dos o tres columnas, una tarjeta, tarjetas, una tabla, números, un desplegable, una tabla de contenidos, un campo.
- **Secciones**, ya hechas: una introducción, características, precios, pasos, preguntas, elogios, una llamada a la acción, un formulario de contacto, un pie de página.


Sus palabras están listas para escribir donde corresponde. **Añadir un bloque hecho con IA**, debajo de ellas, hace que un agente cree uno de los tipos de bloque que conoce (una tabla de precios, preguntas y respuestas, un equipo) donde **Colocar** indica ([Hecho con IA a partir de un tipo](#made-with-ai-from-a-kind)).

**Deshacer** (Ctrl+Z) y **Rehacer** (Ctrl+Shift+Z) recorren tus cambios. Mientras escribes, Ctrl+Z deshace primero las últimas palabras que escribiste, luego cada cambio anterior, un bloque a la vez, y el cursor vuelve donde estaba.

### Escribir como en Notion

Cuando escribes en un párrafo, un título o una lista, las palabras fluyen de un bloque a otro como en Notion o en un procesador de texto:

- **Enter** al final de un bloque crea el siguiente y pone el cursor en él: un párrafo después de un título, el siguiente elemento en una lista. Enter en medio divide el bloque en dos; Enter en un elemento vacío sale de la lista. **Shift+Enter** es un salto de línea en el mismo bloque.
- **Retroceso** al principio de un bloque lo une al bloque anterior (un bloque vacío desaparece).
  - Al principio de un elemento de una lista, primero lo sube un nivel, o lo saca de la lista.
  - Al principio de una cita, un recuadro destacado, un desplegable o código lo convierte en un párrafo.
  - Al principio de un bloque después de una imagen o de una línea horizontal, elige esa parte, así que otro Retroceso la elimina.
- **↑** y **↓** en la primera o la última línea siguen hacia el bloque de arriba o de abajo; **Tab** y **Shift+Tab** anidan un elemento de una lista bajo el anterior y lo sacan de nuevo. Tab en un párrafo (o cualquier bloque) justo después de una lista lo pone bajo el último elemento de la lista, como en Notion; Shift+Tab lo saca de nuevo.
- Un bloque vacío muestra una pista discreta (“Pulsa ‘espacio’ para la IA, ‘/’ para comandos”, “Título 1”, “Tarea”, “Lista”) que nunca forma parte de la página. Espacio en una línea vacía pide a la IA que escriba allí ([Escribir con IA](#write-with-ai)).
- Haz clic debajo del último bloque para empezar un párrafo nuevo al final; el **+** bajo el último bloque hace lo mismo y enumera los bloques que se pueden añadir.
- Las tareas se marcan también en **Editar** (un clic en la casilla), y la página conserva la marca; el triángulo de un desplegable lo abre o lo pliega. En **Usar**, las tareas se marcan y los desplegables se abren y se pliegan como en cualquier parte.

Markdown funciona mientras escribes: “# ”, “## ” y “### ” al principio de un párrafo crean títulos, “- ” o “* ” una lista con viñetas, “1. ” una lista numerada, “[] ” una tarea, “> ” una cita, “```” un bloque de código y “---” una línea horizontal. \*\*negrita\*\*, \*cursiva\*, \`código\` y \~\~tachado\~\~ cambian al escribir la marca de cierre. Ctrl+Z justo después devuelve el cambio a lo que escribiste.

Al pegar varias líneas se crea un bloque de cada una. Las palabras copiadas de una página web, un archivo de Word o Google Docs conservan su **Negrita**, **Cursiva**, subrayado, tachado, código, enlaces, títulos y listas cuando las pegas mientras escribes; los scripts, estilos, colores, tamaños y controladores nunca se incluyen.

Ctrl+Shift+V (o **Pegar sin formato** en el menú del clic derecho) pega solo las palabras, y una dirección web pegada sobre palabras seleccionadas las convierte en un enlace.

### Escribir con IA

Como hace Notion AI, el modelo auxiliar (el que se elige en [Configuración → Modelos](/settings?s=models)) escribe en tu página contigo. Ábrelo de cualquiera de estas maneras:

- **Espacio** en una línea vacía, o **/ai** (**Preguntar a la IA** de la lista de **/**): para escribir algo nuevo allí.
- **Ctrl+J** (⌘J en una Mac): sobre las palabras que elegiste, el bloque en el que escribes o los bloques elegidos, o, sin nada elegido, la página.
- **Preguntar a la IA** en el menú de un bloque (⋮⋮), o al principio de la barra sobre las palabras elegidas.

Se abre una barra bajo aquello de lo que trata, con un campo para pedir lo que quieras (“una lista de equipaje para una semana de senderismo”, “que suene como una carta a un amigo”) y una lista de lo que hace, que se reduce a medida que escribes:

- Sobre palabras o bloques que elegiste: **Mejorar la redacción**, **Corregir ortografía y gramática**, **Acortar**, **Alargar**, **Cambiar el tono** (**Profesional**, **Informal**, **Directo**, **Seguro**, **Amigable**), **Simplificar el lenguaje**, **Traducir** (un idioma de la lista, u **Otro idioma**), **Explicar esto**, **Resumir**, **Buscar acciones pendientes** (una lista de tareas de quién hace qué, y para cuándo), **Haz una tabla con ello** y **Seguir escribiendo**.
- En una línea vacía o sin nada elegido: **Seguir escribiendo** (a partir de la página hasta ahora), **Escribe sobre…**, **Lluvia de ideas sobre…**, **Hacer una lista de…** y **Hacer una tabla de…** (di qué, después de las palabras que aparecen en el campo), y sobre la página misma **Resumir la página**, **Buscar las acciones pendientes**, **Explicar la página** y **Traducir la página**.

Mientras escribe, la barra lo indica, con **Detener**. Su respuesta se muestra en su lugar, como bloques (títulos, listas, tareas, tablas, código), marcados como de la IA, y todavía no ha cambiado nada de la página.

Debajo: **Reemplazar las palabras seleccionadas** (o **Reemplazar lo seleccionado**) e **Insertarlo debajo**, o **Hecho** en una línea vacía e **Insertarlo al final** para la página; **Seguir escribiendo** y **Alargar** continúan desde la respuesta; **Reintentar** vuelve a preguntar; **Descartar** la tira. Escribe en el campo para que se cambie la respuesta (“más corta, y en francés”).

Conservarla es un solo paso: **Deshacer** (Ctrl+Z) lo revierte todo. Hasta que la conserves o la descartes, la página no cambia: un clic en otro lugar te lo recuerda, y **Esc** dos veces la descarta.

El pie de la barra indica qué modelo la escribió, y cuánto costó cuando el modelo se paga por solicitud (con **Automático**, Claude mediante Claude Code, no cuesta nada más). Una página que guardó una [sesión confidencial](/guide/sessions) solo la escribe un modelo auxiliar que se ejecuta en esta computadora.

### Añadir bloques

Escribe **/** en un bloque vacío, o después de un espacio, y se abre una lista de bloques bajo el cursor. Sigue escribiendo para filtrarla (“/to” encuentra **Lista de tareas**), elige con las flechas y Intro (o con un clic), y Esc la cierra. Lo que escribiste después de la / desaparece. En un bloque vacío, el bloque se convierte en el que elegiste; después de unas palabras, el bloque nuevo queda debajo de ellas.

![La lista de bloques que se abre bajo el cursor al escribir una barra en un bloque vacío](images/library-add.webp)

- **Texto**, **Título 1** a **Título 3**, **Lista con viñetas**, **Lista numerada**, **Lista de tareas**, **Lista desplegable** (un título que se abre para mostrar lo que hay debajo), **Presupuesto**, **Recuadro** (un emoji y palabras en una caja con color: haz clic en el emoji para cambiarlo), **Separador** y **Código**.
- **Tabla**, **Botón**, **Dos columnas**, **Tres columnas**, **Tarjeta**, **Tabla de contenido** (enlaces a los títulos de la página, siempre al día mientras los cambias) y **Base de datos** (consulta [Bases de datos](#databases)).
- **Imagen**: **Una imagen de este dispositivo**, **Crear con IA**, **Un dibujo (SVG)**, **Fotos libres**, o la dirección web de una imagen (consulta [Crear imágenes, dibujos, gráficos y videos con IA](#make-pictures-drawings-plots-and-videos-with-ai)).
- **Video**: una dirección de YouTube o Vimeo (la página muestra su fotograma y un clic lo reproduce), o **Desde este dispositivo**, **De tus videos guardados** o **Crear con IA** (el video se reproduce en la página, con sus controles).
- **Matemáticas** (LaTeX, dibujado mientras lo escribes; cámbialo después en la pestaña **Parte**) y **Emoji** (se elige por nombre, con los que usaste hace poco primero).
- **Incrustar**: un mapa de Google Maps u OpenStreetMap, un documento, una hoja de cálculo o unas diapositivas de Google, un archivo de Figma, Spotify, CodePen, Loom, Miro, Airtable… o cualquier página que permita mostrarse dentro de otras. Pega su dirección; una dirección de YouTube o Vimeo entra como video.
- **Marcador**: un enlace mostrado como una tarjeta con su título, su descripción y su imagen, que la app lee de su página.
- **Archivo** (para descargar, hasta 50 MB) y **Sonido** (un sonido de este dispositivo, con su reproductor).
- **PDF**: se muestra en la página, una página a la vez mientras te desplazas, con **Abrir**.
- **Diagrama (Mermaid)**: escrito en Mermaid, dibujado al lado mientras escribes, claro u oscuro según la página.
- **Gráfico**: barras, una línea, un área o un círculo, a partir de una [base de datos](#databases) de la página (sus filas agrupadas por una columna y sus números sumados, promediados o contados, dibujado de nuevo cuando cambian sus filas) o de una tabla pequeña que escribas.
- **Ruta de navegación** (dónde se guarda la página: su proyecto, a un clic) y **Pestañas** (bloques en paneles, con una pestaña visible a la vez).
  - Haz clic en una pestaña para mostrarla, y otra vez para cambiarle el nombre; **Añadir una pestaña** y **Quitar la pestaña mostrada** están en su menú, ⋮⋮.
- **Enlace a una página**, o **@** mientras escribes (al principio de un bloque o después de un espacio): las páginas que guardaste, las más nuevas primero.
  - Escribe unas letras del nombre de una página para encontrarla y pulsa Intro: se inserta un enlace a ella, con el icono y el nombre de la página, y se mantiene al día si le cambias el nombre. En **Usar**, un clic en él abre esa página.

Una imagen o un video creado o encontrado ahí ocupa su lugar cuando está listo, reducido para que quepa en la página; el crédito de una foto libre va debajo cuando su licencia lo pide. Cada uno de estos abre junto al cursor lo que necesita; su menú (⋮⋮) lo cambia después (**Cambiar la dirección**, **Editar el diagrama**, **Configuración del gráfico**, **Otro archivo**). **Añadir** también los tiene, en **Medios**.

Suelta archivos de tu computadora sobre la página, o pega una imagen, y quedan donde los soltaste (una línea muestra dónde; o después del bloque en el que estás escribiendo): una imagen reducida para que quepa en la página, un PDF como **PDF**, un video guardado por la app y mostrado con sus controles, un sonido con su reproductor, y cualquier otro archivo como un **Archivo** para descargar (hasta 50 MB cada uno, 200 MB un video).

Varios archivos conservan el orden en que los soltaste.

**Añadir → Importar a la página…** trae bloques desde un archivo, donde **Colocar** lo indica: Markdown o texto (.md, .txt), una página web (.html, sin sus scripts), un archivo de Word (.docx), un archivo CSV (como una [base de datos](#databases)), o una exportación de Notion (un .zip de **Markdown & CSV**: su página, sus imágenes, sus bases de datos con todas sus filas y las páginas propias de las filas, y sus subpáginas como secciones a continuación).

Un bloque de **Código** colorea su código mientras lo escribes (palabras clave, cadenas, números, comentarios, nombres), con el aspecto claro u oscuro de la página, también en **Usar**.

Su lenguaje aparece arriba a la derecha cuando lo señalas o lo seleccionas: **Auto** deduce el lenguaje a partir del código; haz clic para elegir otro (Bash, C, C++, C#, CSS, Diff, Go, HTML, Java, JavaScript, JSON, Kotlin, Lua, Markdown, PHP, Python, Ruby, Rust, SQL, Swift, TypeScript, YAML, o **Texto sin formato** para ninguno). El menú del bloque (⋮⋮) también tiene **Idioma**, y también la pestaña **Parte**.

La página guarda el código como texto sin formato, con su lenguaje, y lo colorea dondequiera que se abra, incluida una página guardada como archivo.

El código que un agente escribió en una página a su manera también se colorea, con el aspecto propio de la página: en el lenguaje que el agente indicó o, si no indicó ninguno, solo cuando es claramente código (la salida de un comando se queda sin formato), y se conserva tal como lo escribió el agente.

### Bases de datos

**Base de datos**, desde **/** o **Añadir**, pone en la página una tabla propia, como las de Notion: un título, columnas que contienen cada una un tipo de valor, y filas. Una nueva tiene una columna **Nombre**, una **Estado** (Por hacer, En curso, Hecho) y una **Fecha**, y tres filas vacías.

- Escribe en una celda directamente.
  - Una celda **Seleccionar** o **Selección múltiple** abre sus opciones al hacer clic (escribe una nueva y pulsa Intro para añadirla), una **Casilla de verificación** se marca, y una **URL**, un **Correo electrónico** o un **Teléfono** se abre con la flecha que tiene al lado.
  - **Nueva** bajo la tabla añade una fila; la × al final de una fila la quita.
- Haz clic en el nombre de una columna para ver su menú: cámbiale el nombre, cambia su **Tipo**, cambia las **Opciones** de una selección y sus colores, **Orden ascendente**, **Orden descendente**, **Filtrar por esto**, **Mover a la izquierda**, **Mover a la derecha** o **Eliminar la columna**. El + al final del encabezado añade una columna.
  - Los tipos: **Texto**, **Número**, **Seleccionar**, **Selección múltiple**, **Fecha**, **Casilla de verificación**, **URL**, **Correo electrónico**, **Teléfono**, **Archivos e imágenes** (suelta archivos en la celda o haz clic en su +; las imágenes se ven pequeñas y un clic las muestra grandes), **Fórmula**, **Hora de creación** y **Hora de última edición** (cuándo se creó una fila y cuándo se cambió por última vez, guardado automáticamente) y **Columna con IA** (más abajo).
  - Los valores de una columna se conservan donde encajan con su nuevo tipo.
- Una **Fórmula** calcula su valor a partir de las otras columnas de la fila, tal como la escribes en el menú de su columna (**Fórmula**), con el valor de la primera fila debajo mientras escribes: `prop("Price") * prop("Count")`, `if(prop("Done"), "✓", "to do")`, `dateBetween(prop("Due"), today(), "days")`, `concat(prop("First"), " ", prop("Last"))`, `round(prop("Cost") / 3, 2)`.
  - Tiene + − × ÷, comparaciones, and, or, not, y funciones para números (round, floor, ceil, abs, min, max, sum, average, median), palabras (concat, lower, upper, length, contains, replace, slice, format) y fechas (now, today, dateAdd, dateSubtract, dateBetween, formatDate, year, month, day, week).
  - Una fórmula que no se puede calcular muestra ⚠, con su motivo al pasar el cursor.
- **Ordenar** y **Filtrar** sobre la tabla ordenan sus filas por una columna y muestran solo las filas que coinciden (contiene, es, es anterior a, está marcada…).
  - **Grupo**, también ahí, agrupa las filas de la tabla por una columna (las opciones de una selección, marcado o no, una fecha, las mismas palabras), cada grupo con su cuenta, un pliegue y su propio **+**. La base de datos los conserva para la próxima vez.
- Bajo cada columna, **Calcular** (aparece cuando señalas el pie) resume sus filas. Cuenta las filas mostradas.
  - Cualquier columna: **Contar todo**, **Contar valores**, **Contar vacías**, **Contar valores únicos**, **Porcentaje vacío** y **Porcentaje no vacío**.
  - Números y fórmulas: **Suma**, **Promedio**, **Mediana**, **Mín.**, **Máximo** y **Rango**.
  - Casillas de verificación: **Comprobada**, **Sin marcar** y **Porcentaje marcado**.
  - Fechas: **Fecha más temprana**, **Fecha más reciente** y **Rango de fechas**.
- Cada fila se abre como una página propia: señala su primera celda y haz clic en **Abrir como página** (en otras vistas, haz clic en su tarjeta o línea).
  - Se abre junto a la base de datos con su título, todas sus columnas y espacio para escribir bloques propios (Markdown mientras escribes: "# ", "- ", "1. ", "[] ", "> "). ↑ y ↓ van a la fila anterior o siguiente; Esc la cierra.
- Las pestañas de arriba muestran sus filas de otra manera, y la base de datos conserva la vista en la que la dejes:

| Vista | Qué muestra |
| --- | --- |
| **Tabla** | Las filas como una tabla. |
| **Vista de tablero** | Tarjetas en carriles, un carril por cada opción de una columna de selección (**Agrupar por** elige cuál). Arrastra una tarjeta a otro carril para cambiar su opción (en un teléfono, hacia un lado). Haz clic en una tarjeta para verla y cambiarla entera, o **Abrir como página**. **Nueva** en un carril añade una tarjeta ahí. |
| **Galería** | Una tarjeta por cada fila, con una imagen de una columna **Archivos e imágenes** o **URL** cuando **Imagen de la tarjeta** indica una. |
| **Lista** | Una línea por cada fila, con su título y algunos de sus valores. |
| **Calendario** | Las filas en los días de una columna de fecha (**Por** elige cuál), un mes a la vez con **Hoy**. Arrastra una fila a otro día, o haz clic en el **+** de un día para añadir una ahí. |
| **Cronología** | Cada fila es una barra **De** una columna de fecha **Para** otra. Arrastra una barra para moverla, y su borde derecho para alargarla; hoy es la línea roja. |
- **Más** (⋯) tiene **Importar un CSV** (sus filas se añaden, sus columnas se emparejan con las de la base de datos por nombre, las demás se crean, del tipo que corresponde a sus valores: en las filas vacías de una base de datos nueva, las columnas del archivo ocupan su lugar) y **Exportar como CSV** (las filas mostradas, con las fórmulas calculadas, como un archivo para una hoja de cálculo).
- Una **Columna con IA** la rellena el modelo auxiliar a partir de las otras columnas de cada fila ([Configuración → Modelos](/settings?s=models)).
  - En su menú, **Lo que rellena** elige **Un resumen de la fila**, **Algo extraído de la fila** (indica qué: “el nombre de la empresa”), **Una de unas pocas opciones** (dalas, separadas por comas), **Una traducción** (y el idioma) o **Lo que pides** (con tus propias palabras). Después, **Rellenar todas las filas** o **Rellenar las filas vacías**.
  - El ✦ de una celda rellena solo esa fila (o la rellena de nuevo). Rellena únicamente cuando lo pides, nunca por sí sola, una solicitud por fila; también puedes escribir en sus celdas.
  - Mientras trabaja, la base de datos indica cuánto ha avanzado, con **Detener**, y luego lo que costó cuando el modelo se paga por solicitud. Las columnas con IA se rellenan en **Editar**.

Sus filas se guardan con los datos de la página (consulta [Los datos que guarda una página](#the-data-a-page-keeps)), no en la página misma: todo lo que cambies, en **Usar** o en **Editar**, se guarda al instante, sin **Guardar**, aparece en todos los dispositivos y se mantiene en las versiones de la página. **Duplicar** crea una base de datos propia, con las filas tal como están ahora.

Donde nada puede guardar un cambio (una página guardada como archivo, un PDF, una imagen de la página, una copia publicada), una base de datos muestra sus filas tal como están, para leer e imprimir. Los agentes ven las columnas de cada base de datos (las fórmulas y las columnas con IA con lo que hacen), sus filas y sus páginas propias, y añaden, cambian o quitan filas, cambian su vista y rellenan una columna con IA cuando se lo pides.

### Mover, convertir y colorear bloques

Señala un bloque y aparecen dos botones en el margen de su izquierda:

- **+** añade un bloque debajo y abre la lista de bloques (Alt+clic lo añade encima).
- **⋮⋮** lo mueve: arrástralo hacia arriba o hacia abajo, y una línea muestra dónde queda, entre bloques o dentro de una columna vacía.
  - Haz clic en él para ver el menú del bloque:
    - **Convertir en**: cualquier tipo de bloque, conservando sus palabras. Un elemento de una lista anidada convertido en texto, un título, una cita o una tarea se queda donde estaba, bajo su elemento superior, y los elementos que tiene debajo siguen bajo él.
    - **Color**: un color para sus palabras, o uno detrás de todo el bloque, de una paleta que sirve tanto para páginas claras como oscuras.
    - **Agregar un bloque debajo**, **Duplicar**, **Subir**, **Bajar**, **Copiar** y **Eliminar**.
    - **Preguntar al agente**, en una conversación: pone una nota en tu cuadro de mensaje que indica a qué bloque te refieres.

En un teléfono, toca un bloque para elegirlo y luego toca su asa (⠿) en la barra de al lado para ver el mismo menú.

Atajos para bloques: Ctrl+/ abre **Convertir en**; Ctrl+Alt+0 convierte un bloque en texto, Ctrl+Alt+1 a 3 en un título, Ctrl+Shift+7 en una lista numerada, Ctrl+Shift+8 en una lista con viñetas y Ctrl+Shift+9 en una lista de tareas (las mismas teclas otra vez devuelven una lista a texto); Ctrl+Shift+↑ y Ctrl+Shift+↓ mueven el bloque; Ctrl+D lo duplica; Ctrl+Intro marca una tarea, abre o pliega una lista desplegable, y sale de un bloque de código.

Para elegir varios bloques, Shift+clic en ellos (desde el elegido hasta el que pulsas, cuando están juntos), o arrastra sobre ellos como en Notion: pulsa en el margen a cualquiera de los dos lados, entre ellos, junto a las palabras de un bloque (o sobre el **+**) y arrastra; un recuadro muestra lo que eliges, los elementos de una lista uno por uno, y la página se desplaza cuando llegas a su parte superior o inferior.

Un arrastre que empieza sobre las palabras de un bloque elige cuando sale de ese bloque, así que un clic sigue siendo un clic. Eliminar, Duplicar, Mover, Copiar, **Convertir en** y **Color** actúan entonces sobre todos ellos, y también los cambios de la pestaña **Parte**.

### Comentarios en los bloques

Como en Notion, una página que conservaste puede tener comentarios en sus bloques: una nota para más tarde, o un cambio que quieres pedirle a un agente. Elige un bloque (o selecciona algunas palabras dentro de él) y luego **Comentar** en su menú ⋮⋮ o en la barra sobre las palabras, o pulsa Ctrl+Alt+M.

La pestaña **Comentarios** junto a la página se abre con un cuadro para escribirlo, y encima las palabras del bloque (o las que elegiste); Ctrl+Enter o **Comentar** lo guarda. Un bloque con comentarios muestra a su derecha una marca con su número: haz clic en ella para verlos.

Cada comentario tiene **Respuesta** y **Resolver** (✓), y en su menú ⋯ **Editar** y **Eliminar**; los resueltos esperan bajo "… resueltos", donde **Reabrir** trae uno de vuelta. Haz clic en un comentario para resaltar su bloque en la página.

Los comentarios se guardan con la página, no dentro de ella: no cambian su aspecto ni su funcionamiento, solo se ven aquí en **Editar** (nunca en la dirección propia de la página ni donde está publicada), y añadir uno no crea una versión nueva. Se quedan en sus bloques mientras cambias la página: un bloque que mueves, en el que escribes o que conviertes en otro tipo conserva sus comentarios.

Un agente al que preguntas por la página los lee, los responde o los resuelve, y puede dejar los suyos: **Resolver con IA** en un comentario, o arriba en la pestaña **Comentarios** para todos, hace que un agente haga los cambios que piden y los resuelva ([Resolver comentarios con IA](#resolve-comments-with-ai)).

### Un icono y una portada

Como en Notion, una página puede tener un icono (un emoji sobre su título) y una portada (una banda de color o una imagen en su parte superior). Pasa el puntero sobre el primer título de la página y encima aparecen **Añadir un icono** y **Agregar una portada**; la pestaña **Página** también los tiene, en **Icono y portada**. Un icono se elige por su nombre, como un emoji.

Una portada puede ser uno de unos pocos degradados, **Una imagen de este dispositivo**, una imagen hecha para ella (**Crear con IA**, tan ancha como una portada) o la dirección web de una imagen. Haz clic en el icono para cambiarlo o **Quitar el icono**; pasa el puntero sobre la portada para ver **Cambiar portada** y **Quitar**.

### Parte, Capas y Página

Junto a la página (debajo de ella en un panel estrecho o en un teléfono), tres pestañas muestran lo que puedes cambiar (y, en una página que conservaste, una cuarta con sus [comentarios](#comments-on-blocks)).

**Parte** es la parte elegida, con las partes que la rodean arriba (haz clic en una para elegirla).

Arriba: **Preguntar al agente** (en una conversación: pone una nota en tu cuadro de mensaje que indica a qué parte te refieres, así que solo dices qué cambiar; los cambios aún sin guardar se guardan antes, para que el agente los vea), **Copiar**, **Pegar** y **Más** (⋯) con **Cortar**, **Pegar dentro**, **Envolver en un bloque**, **Sacar lo que contiene**, **Duplicar**, **Mostrarlo en la página** y **Eliminar**.

Si eliges varios bloques, una nota lo indica y lo que cambies se aplica a todos. Después vienen sus grupos, que se pliegan; los que más se usan están abiertos (**Contenido**, **Texto**, **Relleno y borde**), los demás esperan a que los abras, y cada uno recuerda si lo dejaste abierto:

- **Contenido**: lo que contiene la parte, según su tipo.
  - Un bloque de palabras: sus palabras y su **Tipo** (texto, un título, una lista, una lista de tareas, una lista desplegable, una cita, un destacado o código: elige otro para convertirlo en ese, conservando sus palabras).
  - Un enlace: a dónde **Va a** y si se abre en una **Nueva pestaña**.
  - Una imagen: su dirección o **Una imagen de este dispositivo** (reducida lo bastante para vivir en la página), la varita (**Una imagen creada con IA**, una nueva en su lugar) y su **Descripción**.
    - **Editar** (**Editar imagen**: recortarla, girarla, cambiar su luz y sus colores, un filtro, palabras y marcas encima: [Editar imágenes y videos](#edit-pictures-and-videos)).
    - **Con IA** (**Cambiarla con IA**: cambiarla con palabras, quitarle el fondo o borrar una parte).
  - Matemáticas: su LaTeX.
  - Un video de tu dispositivo, de tus videos guardados o creado con IA: **Editar video** y cómo **Se reproduce** (**Con controles**, o **En movimiento, sin sonido**: se repite solo, como un fondo en movimiento).
- **Aspecto de la imagen** (una imagen): un aspecto (**Vivo**, **Cálido**, **Frío**, **Blanco y negro**, **Sepia**, **Desvanecido**, **Noir**, **Vintage**, **Dramático**), su **Brillo**, **Contraste**, **Saturación** y **Desenfoque**, una **Forma** a la que recortarla (un círculo, un arco, una mancha, una estrella, un corazón…) y **Dentro de su cuadro**: **Completa**, o **Recortada para llenarlo**, con qué parte de ella se muestra (**En horizontal**, **Arriba y abajo**).
- Para qué partes son los cambios de abajo: **Esta parte**, cada parte de su tipo ("Todos los Título 2") o cada parte con una de sus clases ("Todas las .card"); y **Normal** o **Al pasar el puntero**, el aspecto mientras el puntero está encima (la página muestra ese aspecto mientras lo cambias).
- **Texto**: **Color**, tamaño y grosor, **Estilo** (cursiva, subrayado, tachado, mayúsculas), **Alinear**, **Fuente** y **Espaciado** (la altura de sus líneas, el espacio entre sus letras).
- **Relleno y borde**: **Rellenar**, **Esquinas**, **Borde**, **Sombra**, una **Imagen** detrás y **Transparente**.
- **Espacio**: el espacio **Fuera** de su borde y **Dentro** de él, lado por lado como lo tiene la parte. Escribe un número o arrastra uno hacia arriba o hacia abajo.
- **Tamaño**: su **Ancho** y cuánto puede medir como máximo, su **Alto** y cuánto como mínimo, y cómo una imagen se adapta a su tamaño (**Ajustar**).
- **Disposición**: cómo se muestran (**Mostrar**) las partes que contiene (una debajo de otra, en una fila, en una columna, en una cuadrícula u ocultas), cómo se alinean y se reparten, el espacio entre ellas y su **Posición**: dónde queda, movida desde ahí, sobre su bloque, sobre la pantalla, o fija mientras la página se desplaza.
- **Clase, nombre y CSS**: sus clases, su id y lo que se establece para ella como CSS.

El nombre de un ajuste se vuelve dorado cuando hay algo establecido ahí; la ✕ junto a él lo borra. Arrastra la letra de un número hacia los lados para cambiarlo, o usa las teclas de flecha (con Shift, de diez en diez). Las muestras son los colores propios de la página; la del arcoíris elige cualquier otro.

**Capas** muestra las partes de la página como un árbol, tal como están unas dentro de otras. Pasa el puntero sobre una para verla en la página; haz clic para elegirla, incluso una parte demasiado pequeña o demasiado tapada para hacer clic en la página.

**Página** es la página entera:

- **La página**: su **Título** (el nombre en la pestaña de un navegador), **Fondo**, **Ancho** (hasta dónde llega su contenido en una pantalla grande, en el centro: **Completo**, **Panorámico**, **Media** o **Estrecho**), **Espacio interior** e **Idioma**.
- **Icono y portada**: el icono de la página (un emoji sobre su título) y su portada (un degradado, o una imagen de este dispositivo o de la web), como en [Un icono y una portada](#an-icon-and-a-cover).
- **Colores**: los colores que nombra la página (sus variables CSS; en una página hecha con el aspecto prediseñado de la app, su **Fondo**, **Tarjetas**, **Texto**, **Acento** y los demás). Empiezan siendo los colores de tu tema. Cambia uno y todo lo que lo usa cambia con él, y se queda así en cualquier tema.
- **Fuentes**: la fuente de su **Texto** y de sus **Títulos**: la propia del dispositivo, o una de Google, que la página entonces carga.
- **Estilos de texto**: cómo se ven **Texto**, **Título 1** a **Título 3**, **Enlaces** y **Botones** en toda la página. Una parte que cambiaste por separado conserva su cambio.
- **Tu CSS**: reglas tuyas para toda la página, guardadas en ella tal como están.

### Cámbiala para teléfonos y tablets

Elige **Tablet** o **Teléfono** arriba y la página se muestra con ese ancho, con **Para tablets** o **Para teléfonos** en la barra sobre ella.

Lo que cambies entonces es para pantallas de ese ancho o más estrechas (900 píxeles para tablets, 600 para teléfonos), y la página se queda como estaba en una computadora: un título más pequeño en teléfonos, dos columnas que quedan una debajo de otra, una parte oculta en teléfonos (**Disposición** → **Mostrar** → **Oculto**). Elige **Computadora** de nuevo para cambiarla para todas las pantallas.

Los cambios al pasar el puntero, para un tamaño de pantalla y para cada parte de un tipo van en una hoja de estilos que el editor guarda en la página; un cambio a una sola parte tal como está va en el estilo propio de esa parte. De cualquier modo, forma parte de la página que guardas, y un agente que cambie la página después lo ve.

### Guardar o descartar

Cuando cambias algo, una barra en la parte inferior dice **Aún sin guardar**, con **Descartar** y **Guardar** (Ctrl+S, también desde dentro de la página). Cambiar entre **Usar**, **Editar** y **Código** conserva tus cambios.

- Una página conservada recibe una versión nueva: las versiones del agente se quedan y puedes volver a cualquiera de ellas ([Volver a una versión anterior](#go-back-to-an-earlier-version)). Si la página se guardó de nuevo mientras la cambiabas (por un agente, por ejemplo), la app pregunta antes de poner la tuya encima; la otra queda entre las versiones.
- Una página mostrada en la conversación y aún no conservada dice **Conservar con cambios**: se conserva, la página del agente como versión 1 y la tuya como versión 2.
- Un archivo HTML se guarda en su sitio. Si cambió en el disco desde que lo abriste, la app lo avisa en lugar de sobrescribirlo.

### El agente se entera de tus cambios

Cuando guardas cambios en el editor, el agente que mostró la página (y, en una página guardada, el agente de la sesión que la creó) se entera de lo que cambió con tu siguiente mensaje. La conversación muestra una nota, “Plan de viaje” (versión 3) · el agente la verá con tu siguiente mensaje. Cuando el mensaje se envía, la nota dice “el agente la vio”. Haz clic en la nota para abrir la página de nuevo.

## Elegir una opción o rellenar un formulario en una página

Algunas páginas te preguntan algo: cuál de tres planes prefieres, las fechas de un viaje, qué elementos conservar. Tu respuesta va al cuadro de mensaje, nunca directamente al agente:

- **Haz clic en una opción** y aparece en el cuadro de mensaje una línea como `Chose: B` o `Color: Blue`. Cuando la página permite elegir varias, entran juntas (`Color: Blue, Green`). Elige otra opción del mismo grupo y su línea ocupa el lugar de la primera; nada se acumula.
- **Rellena un formulario y envíalo**, y sus respuestas entran como una lista corta bajo el nombre del formulario, una línea por campo.

Añade lo que quieras al mensaje y envíalo como de costumbre. El agente lee tus elecciones como parte de tu mensaje.

Mientras una página está en pantalla completa, tus elecciones esperan y pasan al cuadro de mensaje cuando la cierras (el cuadro de mensaje está debajo de la página).

## Conservar una página

Una página mostrada en la conversación dura lo que dura la conversación. Para volver a ella más tarde, conservarla:

1. Haz clic en **Conservar** en la barra sobre la página. Cuando tienes proyectos, un menú corto pregunta dónde guardarla (**Guardarla en**): primero el proyecto propio de la sesión, marcado **De esta sesión**, luego tus otros proyectos y **Sin proyecto**.
   - Un proyecto cuya carpeta tiene carpetas también te permite elegir una dentro de él (**Elegir una carpeta dentro**: consulta [Añadir archivos a un proyecto](/guide/files-git#add-files-to-a-project)).
2. "Conservada en los archivos de Tesis" lo confirma (solo "Conservada" si no hay proyecto, o "Conservada en borradores" para una carpeta que elegiste). El botón ahora dice **Conservada**; haz clic en él para abrir la página.
   - En un proyecto, aparece en los **Archivos** del proyecto (consulta [Encontrar tus páginas](#find-your-pages)), como un archivo propio en la carpeta del proyecto (consulta [Lo conservado también son archivos](/guide/files-git#kept-things-are-files-too)).

Cambiar una página mostrada y guardarla también la conserva (**Conservar con cambios**, consulta [Guardar o descartar](#save-or-discard)).

```mermaid
flowchart TD
  A[Un agente muestra una página] --> B[Dura lo que dura la conversación]
  B --> C[Haces clic en Conservar]
  C --> D{¿Hay un proyecto donde guardarla?}
  D -- sí --> E[Un archivo en los Archivos del proyecto]
  D -- no --> F[Conservada sin proyecto]
  E --> G[Ábrela más tarde desde Archivos]
  F --> G
  G --> H[Cada guardado es una versión nueva a la que puedes volver]
```

Lo que escribiste en la página mientras estaba en la conversación va con ella. Antes de conservarla, una página recuerda lo que escribes solo mientras está en pantalla; una vez conservada, guarda sus datos para siempre (consulta [Los datos que guarda una página](#the-data-a-page-keeps)).

También puedes pedirle a un agente algo para conservar desde el principio: "hazme un registro de hábitos que pueda usar en el teléfono", "una lista de comprobación para la mudanza". El agente lo conserva él mismo (en el proyecto de la sesión, cuando la sesión está en uno: aparece en los **Archivos** del proyecto), y en la conversación aparece una tarjeta con:

- el título de la página y **En los archivos de Tesis · versión 2** (o **Guardada · versión 2** cuando la sesión no tiene proyecto; la versión que guardó esta respuesta: cuando el agente guarda la página varias veces en una respuesta, la respuesta tiene una tarjeta, para la última versión, y los guardados anteriores se enumeran entre sus pasos).
- **Abrir**, que la abre en su propia página, **Editar** (el lápiz) y **Pantalla completa**.
- para una hoja de cálculo que cambió la respuesta, **Ver qué cambió**: lo que cambió esa respuesta, marcado en la hoja ([Ver qué cambió en una hoja de cálculo](#see-what-changed-in-a-spreadsheet)).
- la página misma, funcionando, con sus datos, dentro de la tarjeta.

En una pantalla ancha, mientras las páginas se muestran junto a la conversación, la tarjeta se queda pequeña y su página se abre a su lado.

Cuando más tarde se guarda una versión más nueva (en una respuesta posterior, o por ti), la tarjeta anterior se queda en su línea de título y dice **hay una más nueva**: **Abrir** muestra la más reciente. Mientras el agente vuelve a guardar la página en la misma respuesta, su tarjeta sigue mostrando la versión anterior, con **guardando una versión nueva…**. Si la página se eliminó, la tarjeta lo dice.

Los agentes también pueden cambiar una página que conservaste: pide "añade una columna de notas a mi registro de hábitos" y el agente guarda una versión nueva. Tus datos se quedan y las versiones anteriores siguen como estaban.

## Encuentra tus páginas

Lo que conservas pertenece a un proyecto, o a ninguno (consulta [Ordénalo por proyecto](#sort-it-by-project)).

**En un proyecto**, abre sus detalles desde la barra lateral (haz clic en el nombre del proyecto en la barra lateral) y elige **Archivos** (consulta [Abrir los detalles de un proyecto](/guide/projects#open-a-projects-details)). Lo que se conservó en el proyecto aparece allí como archivos de la carpeta del proyecto, cada uno en la carpeta donde está su archivo; los tableros aparecen al principio de la carpeta del propio proyecto, después de las carpetas y antes de los archivos.

La pestaña **Resumen** muestra lo más reciente en su tarjeta **Archivos**, con **Todos los archivos** para seguir (consulta [La pestaña Archivos de un proyecto](/guide/projects#files)).

**Fuera de un proyecto**, lo que una conversación creó o lo que conservaste allí se queda con esa conversación: su tarjeta la abre. También puedes encontrar una página, una imagen o un video por su título o su descripción en el cuadro de búsqueda (Ctrl+K, ⌘K en una Mac): los resultados de cosas conservadas dicen “Archivos › Tesis”, y la lista **Buscar en** tiene **Archivos guardados** para verlos por separado.

Ábrela, y su propia página tiene **Mover a un proyecto** cuando quieras meterla en uno.

En **Archivos**, el archivo de una cosa conservada tiene una insignia que dice qué es (**Página**, **Diapositivas**, **Documento**, **Página web**, **Hoja de cálculo**, **LaTeX**, **Cuaderno**, **Diagrama**, **Imagen**, **Video** o **Audio**), el nombre del archivo y cuándo cambió. Haz clic para abrir la cosa; su menú ⋯ es el menú de un archivo (consulta [Las cosas conservadas también son archivos](/guide/files-git#kept-things-are-files-too)).

En la tarjeta **Archivos** del **Resumen**, y para un tablero en **Archivos**, cada cosa aparece como un mosaico con una imagen suya: una página tal como se abre, con sus datos; las diapositivas, por su primera diapositiva; un documento, una hoja de cálculo o LaTeX, por la parte superior de su primera página u hoja; una imagen o un video, por un fotograma.

El mosaico muestra su título y cuándo cambió por última vez (una página web: **Guardada hace …**; consulta [Páginas web desde tu navegador](#web-pages-from-your-browser)), con personas cuando se comparte con personas, un globo terráqueo cuando está publicada y un cilindro cuando guarda datos.

Mantén el puntero sobre su nombre para leer su descripción.

Su menú **Más** (⋯) tiene **Editar** (**Presentar** para las diapositivas), **Cambiar nombre**, **Abrir la página original** (una página web guardada), **Compartir con otras personas** (consulta [Compartir con otras personas](#share-with-people)), **Mover a otro proyecto**, **Duplicar** (una copia sin sus datos), **Convertir en** (diapositivas, un documento o una página creada a partir de ella por un agente: consulta [Hecho con IA a partir de un tipo](#made-with-ai-from-a-kind)), **Descargar como** (consulta [Exportar a un archivo](#export-to-a-file)) y **Eliminar**.

El de una imagen, un video o un sonido tiene **Empezar una sesión con él**, **Compartir con otras personas**, **Mover a otro proyecto**, **Descargar**, **Mostrar en Finder**, **Mostrar en el Explorador de archivos** o **Mostrar en la carpeta** (en la app de escritorio), **Volver a escribir su título y descripción** y **Eliminar**.

En la barra sobre los archivos, **Buscar en “Tesis”** reduce lo que se muestra a los nombres que coinciden con tus palabras, tableros y archivos por igual (una cosa conservada, por el nombre de su archivo); Enter busca también dentro de los archivos. Todo lo demás de la pestaña Archivos (el interruptor **Como lista** y **Como mosaicos, con imágenes**, **Nueva**, **Subir**, las carpetas) se describe en [Trabajar con archivos y carpetas](/guide/files-git#work-with-files-and-folders).

Los sitios que publicaste tienen una página propia, [Publicados](/published), a la que se llega desde el cuadro de búsqueda y desde el menú **Compartir** de una página (consulta [Ver y dejar de publicar lo que publicaste](#see-and-unpublish-what-you-published)).

## Páginas web desde tu navegador

En la app de escritorio, **Guardar** en [tu propio navegador](/guide/web#your-own-browser) conserva la página que estás viendo en los archivos de un proyecto como una copia de lectura, como la muestra la vista de lectura de un navegador: el título del artículo, una línea con quién lo escribió, el sitio y el día en que salió (cuando la página lo indica), una línea con la dirección desde la que se guardó y la fecha, y lo que tenías seleccionado (cuando habías seleccionado algo) citado encima del artículo.

Después viene el artículo en sí, dispuesto en una columna de unos 720 píxeles de ancho, con una tipografía fácil de leer durante mucho rato: sus títulos, texto, listas, tablas, citas y código, sus imágenes centradas con sus pies de foto, y sus videos.

Los menús, anuncios, comentarios, scripts y el aspecto del sitio no se conservan; la dirección sí, de modo que el original se pueda seguir abriendo.

Sus imágenes se descargan y se conservan con la página, hasta 40 de ellas, 8 MB cada una y 60 MB en total, para que la copia dure cuando las imágenes del sitio ya no estén; una que no se pudo obtener (un sitio que lo rechaza, un archivo demasiado grande, una que excede esos límites) se muestra desde la web mientras siga allí.

Un video de YouTube o Vimeo aparece como su imagen, que se reproduce sobre la página al hacer clic; un video de otro sitio conocido (Loom, Dailymotion…) es un reproductor en la página, con un enlace debajo para abrir el video en su sitio; un archivo de video se reproduce en la página. El modo claro y oscuro sigue a la app, como en todas las páginas.

Cuando la página no tiene un artículo que la vista de lectura pueda encontrar (una app, una lista, un panel), la copia es el texto de la página, como un documento. Un mensaje en la parte inferior dice que se guardó (“Guardada en los archivos de Tesis”), con **Abrir** para ir a ella.

El **▾** junto a **Guardar** (**Elige un proyecto donde guardar**) indica adónde va: cada uno de tus proyectos (o una carpeta dentro de uno), o **Sin proyecto**; lo que elegiste aparece marcado en el menú, y **Guardar** usa el que elegiste por última vez en esta computadora.

Sin ningún proyecto elegido, un mensaje dice “Guardada. Elige un proyecto junto a Guardar para conservar copias en sus archivos.” Un clic derecho sobre una imagen de una página tiene **Guardar imagen en Tesis** (o **Guardar imagen**, sin proyecto elegido).

Una página web guardada es una cosa conservada como las demás. Aparece en los **Archivos** de su proyecto como un archivo .html con una insignia **Página web**, y no se cuenta entre las páginas ni los documentos. Si se guarda con **Sin proyecto**, se queda sin proyecto: el cuadro de búsqueda (Ctrl+K) la encuentra, y **Mover a un proyecto** en su propia página la mete en uno.

Ábrela para leerla, o para cambiarla como cualquier página (consulta [Cambiar una página tú mismo](#change-a-page-yourself)). **Abrir la página original** en el menú **Más** (⋯) de la página abierta abre la dirección desde la que se guardó, en tu propio navegador en la app de escritorio y en una pestaña nueva en otros casos (la línea de la copia con la dirección también enlaza allí). **Duplicar** conserva la dirección con la copia.

### Listas de lo que conserva tu navegador

Lo que tu propio navegador conserva para ti tiene paneles en la página **Navegador** de la app de escritorio, bajo su **Menú** (⋯): **Historial**, **Descargas**, **Marcadores**, **Leer más tarde** y **Destacados**. Cada uno se abre también por su dirección (`/browser?panel=bookmarks`, `later`, `downloads`, `history` o `highlights`). Cada uno tiene su propia sección en [Búsqueda y navegador](/guide/web):

- **Marcadores**: tus marcadores y sus carpetas, para abrir, organizar y quitar (consulta [Marcadores](/guide/web#bookmarks)).
- **Leer más tarde**: las páginas que apartaste, las más nuevas primero, cada una con su sitio y cuándo la añadiste.
  - Haz clic en una para abrirla en tu propio navegador; **Marcar como leída** la quita de la lista y **Quitar** la olvida, y **Mostrar leídas** trae de vuelta las páginas que has leído, donde **Marcar como no leída** vuelve a dejar una en espera (consulta [Leer más tarde](/guide/web#read-later)).
- **Historial**: las páginas que visitaste, las más nuevas primero, agrupadas por día (**Hoy**, **Ayer**, luego la fecha), con **Quitar del historial** y **Mostrar anteriores** (consulta [Historial](/guide/web#history)).
- **Destacados**: las palabras que marcaste en las páginas con **Resaltar** en el menú de clic derecho del navegador, agrupadas por página, cada una con tu nota y **Copiar**, **Añadir una nota** (o **Editar la nota**) y **Eliminar**.
  - **Crear tarjetas**, en una página, crea tarjetas de estudio a partir de sus resaltados y notas para la página [Estudio](/guide/web#study) (consulta [Hazme un cuestionario sobre esta página](/guide/web#quiz-me-on-this-page)); **Preguntar a un agente sobre esto**, en una página, empieza una sesión con la dirección de la página y sus resaltados citados (consulta [Destacados](/guide/web#highlights)).
- **Descargas**: los archivos que descargó tu navegador, los más nuevos primero, agrupados por día, cada uno con la carpeta donde se guardó (**Guardado en** …) o **Fallido**; **Abrir la dirección de origen** abre la página desde la que se descargó; **Quitar de la lista** lo quita solo de esta lista, el archivo se queda donde está (consulta [Descargas](/guide/web#downloads)).

### Quién puede verlos

Tus marcadores, tu lista de Leer más tarde, tus descargas, tu historial y tus resaltados solo se muestran a ti. Nunca se copian entre las cosas que conservas, no se cuentan en un proyecto y a los agentes se les niegan. Una página web guardada es distinta: es una cosa conservada como cualquier otra, así que los agentes pueden leerla como leen el resto de lo que conservas, y encontrarla por su título y descripción.

Guarda una página solo cuando no te importe que un agente lea su texto. La dirección de la que vino se conserva con ella, sin ningún inicio de sesión en la dirección.

## Descripciones

Además de su título, cada cosa que conservas tiene una descripción: dos o tres frases, de 100 palabras como máximo, sobre qué es y para qué sirve. El cuadro de búsqueda y los agentes encuentran las cosas por sus descripciones además de por sus títulos, así que puedes buscar de qué trata algo en lugar de cómo se llama.

- **Los agentes escriben una** con todo lo que guardan para ti, y una nueva cuando cambia lo que es.
- **Las páginas que conservas** desde una conversación, y los documentos, hojas de cálculo, diapositivas y similares que haces a partir de un archivo tuyo (consulta [Añadir archivos tuyos](#add-files-of-yours)), reciben una del modelo auxiliar (consulta [Configuración → Modelos](/settings?s=models)), que lee el inicio de cada uno en segundo plano, de uno en uno.
  - Lo que guardó una sesión confidencial lo lee solo un modelo auxiliar que se ejecuta en esta computadora. Una página que dejas vacía con **Nueva** no recibe ninguna hasta que escribas una.
- **Las imágenes, los videos y los sonidos** reciben la suya con su título (consulta [Títulos y descripciones](#titles-and-descriptions)).
- **Escríbela o cámbiala tú mismo**: **Cambiar nombre** en el menú **Más** (⋯) de un mosaico en el **Resumen** del proyecto, **Editar el título y la descripción** en el menú **Más** (⋯) de una página que tengas abierta, o haz clic en el título de lo que tengas abierto.
  - Un mosaico muestra su descripción cuando mantienes el puntero sobre su nombre. El cuadro de búsqueda también busca en las descripciones; el campo **Buscar en “…”** de Archivos busca en los nombres.

## Ordénalo por proyecto

Todo lo que conservas pertenece a un proyecto, o a ninguno (consulta [Proyectos y conocimiento](/guide/projects)):

- Lo que guarda un agente (una página, diapositivas, un documento, una hoja de cálculo, un documento LaTeX) va al proyecto de su sesión, cuando la sesión está en uno. En una sesión sin proyecto se queda con la conversación.
- Lo que conservas tú mismo (**Conservar** en una página, **Conservar** bajo una imagen, un video o un sonido) pregunta adónde va cuando tienes proyectos, con el proyecto de la propia sesión primero; si no tienes proyectos, se conserva de inmediato.
- **Nueva** en los **Archivos** de un proyecto lo crea en ese proyecto; **En un proyecto** en la ventana Nueva elige otro, o **Sin proyecto** (consulta [Crear una página](#make-a-page)).
- Los archivos que sueltas en los **Archivos** de un proyecto van a su carpeta como archivos (consulta [Añadir archivos tuyos](#add-files-of-yours)).
- Para mover algo, abre su página y **Más** (⋯) → **Mover a un proyecto** (**Mover a otro proyecto** en un mosaico), y elige un proyecto, una carpeta dentro de uno o **Sin proyecto**. “Movida a Tesis” lo confirma.
  - Su archivo en la carpeta del proyecto se mueve con ella (a la Papelera con **Sin proyecto**); sus versiones, sus datos y sus direcciones se quedan. Mover el propio archivo en **Archivos** también mueve la cosa (consulta [Las cosas conservadas también son archivos](/guide/files-git#kept-things-are-files-too)).

Los detalles de un proyecto muestran lo que contiene en sus pestañas **Resumen** y **Archivos** (consulta [Los detalles de un proyecto](/guide/projects#a-projects-details)). Eliminar un proyecto conserva lo que contenía, sin proyecto: el cuadro de búsqueda lo encuentra, y su propia página puede moverlo a otro proyecto. Los archivos que tenían se quedan en la carpeta como archivos normales.

Para mantener tu propio orden, crea carpetas reales en los **Archivos** del proyecto (**Nueva** → **Nueva carpeta**) y arrastra archivos a ellas: son carpetas normales de la carpeta del proyecto, como en todo [Trabajar con archivos y carpetas](/guide/files-git#work-with-files-and-folders). Para traer una carpeta entera de esta computadora, súbela (**Subir** → **Subir una carpeta**) o suéltala en la pestaña **Archivos**.

## Imágenes, videos y sonidos que conservas

Las imágenes, los videos y los sonidos que los agentes hacen para ti se quedan en la carpeta de la sesión (consulta [Pedir una imagen, o que se cambie una](/guide/documents-voice#ask-for-a-picture-or-have-one-changed), [Pedir un video](/guide/documents-voice#ask-for-a-video) y [Pedir música, una voz o un sonido](/guide/documents-voice#ask-for-music-a-voice-or-a-sound)).

Para conservar uno, haz clic en **Conservar** debajo de él en la conversación (con proyectos, elige aquel al que va): se conserva una copia, que sigue ahí después de que se limpie la carpeta de la sesión, y un modelo escribe su título y su descripción (consulta [Títulos y descripciones](#titles-and-descriptions)).

En un proyecto también recibe un archivo en la carpeta del proyecto, o en una carpeta que elijas dentro de él; cuando la imagen ya era un archivo en esa carpeta, se usa ese archivo, sin copia (consulta [Las cosas conservadas también son archivos](/guide/files-git#kept-things-are-files-too)).

“Guardado; se están escribiendo un título y una descripción” lo confirma (“Guardado en borradores; …” si se eligió una carpeta), y el botón pasa a decir **Conservada** y la abre.

Las imágenes, los videos y los sonidos tuyos entran de la misma manera: súbelos a los **Archivos** de un proyecto, donde son archivos como los demás, o usa **Subir archivos** en la ventana Nueva para que se conserven con un título y una descripción escritos para ellos (consulta [Añadir archivos tuyos](#add-files-of-yours)).

Lo que conservaste en un proyecto aparece en sus **Archivos** como su archivo, con una insignia **Imagen**, **Video** o **Audio**; haz clic para abrirlo (consulta [Abrir una imagen, un video o un sonido](#open-an-image-a-video-or-a-sound)).

En el **Resumen** del proyecto aparece como un mosaico con un fotograma suyo y su nombre (mientras se escribe, “Escribiendo su título…”); el mosaico de un video muestra su duración sobre el fotograma, y el de un sonido muestra su forma.

El menú **Más** (⋯) del mosaico tiene:

- **Empezar una sesión con él**, **Compartir con otras personas** (consulta [Compartir con otras personas](#share-with-people)), **Mover a otro proyecto** y **Descargar**.
- **Mostrar en Finder**, **Mostrar en el Explorador de archivos** o **Mostrar en la carpeta** (en la app de escritorio).
- **Volver a escribir su título y descripción** y **Eliminar**, que lo quita de lo que conservaste (el archivo desde el que se guardó, si sigue ahí, se queda) y pone su archivo de la carpeta del proyecto en la Papelera (nunca un archivo que ya era tuyo).

La app conserva de esta manera imágenes (PNG, JPEG, WebP, GIF, AVIF), videos (MP4, WebM, MOV) y sonidos (MP3, WAV, M4A, AAC, OGG, OPUS, FLAC), hasta 1 GB cada uno y 5.000 en total, en la carpeta de datos de la app. Los agentes pueden trabajar a partir de lo que conservaste: pide “usa la imagen del barco que conservé para una tarjeta de cumpleaños”, y el agente la encuentra.

## Títulos y descripciones

A cada imagen o video que conservas se le asigna un título y una descripción escritos por un modelo que ve imágenes: mira la imagen, o diez fotogramas del video repartidos desde su inicio hasta su final y reunidos en una sola imagen, con las palabras a partir de las cuales se creó como pista.

Un sonido que no puede oír: su título y su descripción se escriben a partir de lo que se usó para crearlo (sus palabras, su letra o guion, el modelo que lo creó), y al modelo no se le envía nada del sonido en sí. Se escriben en el idioma de la app.

Elige el modelo en **[Configuración → Capacidades → Imágenes, video y audio → Títulos para lo que conservas](/settings?s=images&find=Captions%20for%20what%20you%20keep)**:

- **Dónde se ejecuta**:
  - **Automático** (un modelo económico a través de OpenRouter cuando tienes una clave de OpenRouter, primero Gemini Flash Lite de Google; si no, Claude Haiku a través de tu inicio de sesión de Claude Code cuando has iniciado sesión en él; si no, uno de tus modelos Custom que ve imágenes)
  - **OpenRouter** (cualquier modelo de su catálogo que vea imágenes: **Elige un modelo** abre la lista para buscar), **Claude** (**Claude Haiku**, **Claude Sonnet** o **Claude Opus**, a través de tu inicio de sesión de Claude Code), **Ollama** o **vLLM** (un modelo de esta computadora que ve imágenes, desde [Configuración → Modelos](/settings?s=models))
  - **Tus endpoints** (el modelo de un endpoint compatible con OpenAI; no se sabe si ve imágenes, así que indica “puede que no vea imágenes”).
- **Modelo**: para Claude, Ollama, vLLM y tus endpoints, el modelo que se usará.
- Debajo, “Escrito por” y el modelo en uso, o el motivo por el que ahora no hay ningún modelo que pueda escribirlos.

Escribirlos cuesta una fracción de centavo a través de OpenRouter, y nada con un modelo de esta computadora. Los fotogramas de un video necesitan ffmpeg en la computadora donde se ejecuta la app; sin él, la sección lo indica, y los videos reciben su título y su descripción a partir de las palabras con las que se crearon, y se muestran sin imagen fija. ffmpeg también da a un sonido su longitud y su forma; sin él, la tarjeta de un sonido muestra un icono en su lugar.

Cuando ningún modelo ha podido escribirlos, provienen de las palabras con las que se creó la imagen, el video o el sonido (o del nombre de su archivo), y su página lo indica, con **Reintentar** y **Elegir el modelo**. También puedes escribir los tuyos: **Editar el título y la descripción** en su página. Lo que escribas se conserva hasta que elijas **Escribirlos de nuevo**.

## Abrir una imagen, un video o un sonido

Una imagen, un video o un sonido se abre en una página propia.

![Una imagen conservada en su propia página: la imagen, su título y descripción, los comentarios y a partir de qué se creó](images/library-media.webp)

La barra superior tiene:

- la flecha para volver (**Tus imágenes guardadas**, **Tus videos guardados** o **Tus sonidos guardados**), que lleva a los Archivos de su proyecto, o a la página de inicio cuando no está en ninguno.
- su título, con “Una imagen”, “Un video” o “Audio” y su duración debajo.
- **Empezar una sesión con él**: la página de inicio se abre con él en el cuadro de mensaje, de modo que la nueva sesión lo recibe con tu primer mensaje. Escribe lo que quieres que se haga con él, por ejemplo “haz un póster con esto”, y envía.
- **Editar**: una imagen, un video o un sonido, en su editor (consulta [Editar imágenes y videos](#edit-pictures-and-videos)).
- **Compartir**: con personas, a cada una mediante un enlace propio, con cuántas hay al lado (consulta [Compartir con personas](#share-with-people)).
- **Descargar** y **Más** (⋯), que incluye:
  - **Editar su sonido** (el de un video, en el [editor de sonido](#the-sound-editor), guardado como un sonido nuevo), **Editar el título y la descripción** y **Escribirlos de nuevo**.
  - **Versiones anteriores** (cuando se guardó encima: consulta [Volver a una versión anterior](#go-back-to-an-earlier-version)) y **Abrir su sesión** (la conversación desde la que se guardó).
  - **Mostrar en Finder**, **Mostrar en el Explorador de archivos** o **Mostrar en la carpeta** (en la app de escritorio), **Mover a un proyecto** (el proyecto en el que está se muestra a su lado) y **Eliminar**.

Debajo, la imagen (haz clic en ella para verla a tamaño completo), o el video o el sonido, para reproducirlo (un sonido en un reproductor grande, con su forma para desplazarte, con el tiempo y la velocidad), y a su lado (debajo en un teléfono):

- su título y su descripción, con el lápiz para cambiarlos, y el modelo que los escribió.
- **Comentarios**: en un punto de la imagen (una chincheta numerada sobre ella), en un momento del video o del sonido (una marca a lo largo de su tiempo), o sobre su totalidad.
  - **Añadir un comentario**, y luego haz clic en la imagen donde debe ir (o déjalo en toda la imagen); el comentario de un video o de un sonido va en el momento en que está (**En todo el video, mejor**, o **Ahora mismo está en**).
  - Haz clic en el momento de un comentario para ir allí, o en una chincheta para elegir su comentario; responde, resuelve, cambia o elimina como en un documento. Los comentarios de las personas con las que lo compartiste aparecen bajo sus nombres, y los agentes los leen y los responden;
- **Hecho con** (el modelo que lo creó), **A partir de las palabras** (a partir de qué se creó), su **Tamaño**, su **Longitud** (un video, un sonido), el tamaño de su **Archivo**, cuándo fue **Conservada** y **Guardado por** cuando alguien con quien lo compartiste guardó esta versión (con **Versiones anteriores**).
- para un video, **Los fotogramas con los que se escribió su descripción**: los diez fotogramas que vio el modelo (haz clic para verlos a tamaño completo).
- para un sonido, **Cantado o hablado**: la letra de una canción, o las palabras leídas en voz alta.

## Crear una página

En los detalles de un proyecto, **Archivos** → **Nueva**, y luego **Documento**, **Diapositivas**, **Hoja de cálculo**, **Página**, **Diseño**, **LaTeX**, **Diagrama**, **Tablero** o **Imagen**, crea una propia en ese proyecto. Las acciones **Nueva página**, **Nuevo documento**, **Nuevas diapositivas**… del cuadro de búsqueda (Ctrl+K) abren la misma ventana en la página de inicio ([Nueva página](/?new=1)).

![La ventana Nueva en su primer tipo, Página: un cuadro para describirla a un agente y los puntos de partida ya preparados debajo](images/library-new.webp)

Lo que se abre enumera los tipos en su lado izquierdo (en la parte superior en un teléfono), de modo que aún puedes cambiar lo que vas a crear:

- **Página**.
- **Diseño**: un póster, un folleto, una publicación para redes sociales o una tarjeta (consulta [Diseños: pósteres, folletos y publicaciones para redes sociales](#designs-posters-flyers-and-social-posts)).
- **Diapositivas** (consulta [Crear diapositivas](#make-slides)).
- **Documento**, **Hoja de cálculo**, **LaTeX**, **Cuaderno** y **Diagrama** (consulta [Documentos](#documents), [Hojas de cálculo](#spreadsheets), [Documentos LaTeX](#latex-documents), [Cuadernos](#notebooks) y [Diagramas](#diagrams)).
- **Tablero**: un tablero vacío, para fijar en él tarjetas de respuesta (consulta [Tableros](#boards)).
- **Imagen**: una imagen en blanco. Elige su tamaño y su fondo, y el editor de imágenes se abre sobre ella.

Una línea en la parte superior dice qué es cada tipo, y luego hay dos maneras de crearlo: descríbelo en el cuadro bajo esa línea, para que un agente lo cree, o elige de qué parte bajo **O empieza desde**, cada opción representada tal como se verá. Para una página:

1. Bajo **O empieza desde**, elige el punto de partida:
   - **Página en blanco**: un encabezado y algunas palabras, para construir sobre ellos.
   - **Notas**: una página para escribir, que se guarda mientras escribes.
   - **Lista de tareas**: cosas por hacer, que se marcan a medida que avanzas.
   - **Seguimiento**: un número al día, con los últimos 30 días representados.
   - Páginas hechas con los bloques y las bases de datos del editor, para cambiarlas como cualquier cosa que crees:
     - **Notas de reunión**: la agenda, las decisiones y los puntos de acción.
     - **Plan del proyecto**: objetivos, hitos y tareas en un tablero y en una cronología.
     - **Wiki**: una tabla de contenidos, personas, preguntas y respuestas.
     - **Diario**: una entrada al día en un calendario, cada una en su propia página.
     - **Lista de lectura**: una galería de libros con su estado y su valoración.
     - **Plan de viaje**: días en un calendario, qué empacar, un presupuesto que suma.
     - **Registro de hábitos**: una fila al día, una casilla para cada hábito, una puntuación calculada.
   - **Importar una página**, la última tarjeta: una página creada a partir de Markdown, una exportación de Notion (.zip de **Markdown & CSV**, con sus bases de datos), un archivo de Word o una página web, que se abre en **Editar**.
2. Cambia su **Nombre**, abajo, si quieres.
   - Con proyectos, **En un proyecto**, bajo la lista de la izquierda (bajo las tarjetas en un teléfono), indica dónde va (el proyecto de los Archivos en los que estabas, y la carpeta abierta allí, o el proyecto elegido en la página de inicio, o **Sin proyecto**): haz clic para elegir otro, o una carpeta dentro de uno.
   - Haz clic en **Crearla**, o haz doble clic en una tarjeta para crearla de inmediato. Una página en blanco se abre en **Editar**; las demás se abren listas para usar.

Las diapositivas empiezan desde el aspecto que elijas, o desde un archivo tuyo con **Abrir un archivo de PowerPoint**, la última tarjeta (.pptx; consulta [Crear diapositivas](#make-slides)).

Un documento, una hoja de cálculo o un documento LaTeX empieza vacío salvo por su nombre (un documento LaTeX, desde la plantilla que elijas, un artículo si no eliges otra), o desde un archivo tuyo: **Abrir un archivo de Word, PDF o texto** (.docx, .pdf, .md, .txt o .html), **Abrir un archivo de Excel o CSV** (.xlsx, .ods, .csv o .tsv) o **Abrir un archivo .tex o .zip** (un archivo LaTeX, o un proyecto entero en un .zip).

Un cuaderno empieza con su nombre como encabezado y una celda de código vacía, o desde **Abrir un cuaderno (.ipynb)**. Un diagrama empieza como una página en blanco, o desde **Abrir un archivo de draw.io o Mermaid** (consulta [Crear un diagrama](#make-a-diagram)). El archivo se convierte en una página de su tipo; el archivo en sí queda como estaba.

Para cambiar el archivo en sí, ábrelo en Archivos: se abre en el mismo editor y se guarda de nuevo en el archivo (consulta [Editar archivos de Word, Excel, CSV y LaTeX](/guide/files-git#edit-word-excel-csv-and-latex-files)).

O describe lo que quieres en el cuadro de la parte superior, **Descríbelo y un agente lo crea** (“una lista de equipaje para una semana de senderismo”, “un presupuesto mensual para dos”), y haz clic en **Crearlo con IA** (o pulsa Intro): una sesión empieza de inmediato, y su agente lo crea y lo conserva con el nombre que le diste, en el proyecto elegido bajo **En un proyecto**.

El agente y el modelo son los que elegiste por última vez en la página de inicio.

Para una página, un diseño, unas diapositivas, un documento, una hoja de cálculo o un diagrama, el cuadro tiene debajo los tipos que más se piden a los agentes (una lista de equipaje, una presentación para inversores, una carta de presentación, un presupuesto, un diagrama de flujo…), y **Más tipos** para todos los tipos que un agente sabe crear bien ([Creado con IA a partir de un tipo](#made-with-ai-from-a-kind)).

El tipo que eliges queda marcado (haz clic de nuevo para quitarlo), y el cuadro muestra qué decir al respecto: di de qué trata si quieres, y luego **Crearlo con IA**. Mientras el cuadro tiene palabras o un tipo, **Hazlo tú mismo**, junto a **Crearlo con IA**, crea lo que está elegido bajo **O empieza desde**.

**Subir archivos**, abajo a la izquierda (el botón de subir, abajo en un teléfono), añade en su lugar archivos tuyos, tantos como elijas, cada uno convertido en lo que es, en el proyecto indicado bajo **En un proyecto** (consulta [Añadir archivos tuyos](#add-files-of-yours)).

## Añade archivos tuyos

Suelta archivos de tu computadora en cualquier parte de los **Archivos** de un proyecto para añadirlos: tantos como quieras, o carpetas enteras (con sus archivos y sus carpetas vacías). Mientras están sobre la pestaña, una línea indica adónde irán: “Suelta para añadir a “Tesis””.

Sin ratón, usa **Subir** en la barra que está encima de los archivos: añade archivos, y su ▾ (**Más formas de subir**) tiene **Subir archivos** y **Subir una carpeta**, que también están en **Nueva**. En un teléfono, el **+** redondo de la parte inferior (**Añadir a esta carpeta**) ofrece lo mismo.

Se suben como describe [Sube archivos y carpetas](/guide/files-git#upload-files-and-folders): el panel **Subidas** de la esquina inferior derecha muestra cada archivo mientras se sube, y si un nombre ya existe, te pregunta si quieres **Reemplazar**, **Omitir los existentes** o **Cancelar**.

- Los archivos entran en la carpeta que ves tal como son, sin convertirse en documentos: un PDF sigue siendo un PDF, y un archivo de Word sigue siendo un archivo de Word. Una carpeta llega con sus archivos. Aparecen como mosaicos entre los demás archivos del proyecto, cada uno con su primera página o con la propia imagen.
- Un archivo de Word, de Excel, CSV o LaTeX en **Archivos** se abre en los editores propios de la app y se guarda de nuevo en el archivo (consulta [Edita archivos de Word, Excel, CSV y LaTeX](/guide/files-git#edit-word-excel-csv-and-latex-files)).
- Para mantener tu propio orden, crea carpetas en los **Archivos** del proyecto (**Nueva** → **Nueva carpeta**) y arrastra los archivos a ellas.

Para que un archivo tuyo se convierta en una página de la app, usa **Subir archivos** en la ventana Nueva (consulta [Crea una página](#make-a-page)). Cada archivo se convierte en lo que es, dentro del proyecto, en **En un proyecto**:

- Los documentos y similares se convierten en páginas de su tipo, como las crea **Nueva** a partir de un archivo (consulta [Crea una página](#make-a-page)), hasta 30 MB:
  - Un archivo de Word (.docx), Markdown, texto o una página web (.html) se convierte en un documento.
  - Un archivo de Excel, OpenDocument o CSV se convierte en una hoja de cálculo, y un archivo de PowerPoint (.pptx) en diapositivas.
  - Un archivo .tex o el .zip de un proyecto LaTeX se convierte en un documento LaTeX, y un cuaderno de Jupyter (.ipynb) en un cuaderno.
  - Un archivo de draw.io (.drawio, .drawio.svg o .drawio.png) o de Mermaid (.mmd) se convierte en un diagrama.
- Una imagen, un video o un sonido se conserva con un título y una descripción escritos para él (consulta [Títulos y descripciones](#titles-and-descriptions)): hasta 1 GB. Si la app ya tiene uno, el mismo archivo con cualquier nombre no se guarda dos veces: aparece “Ya conservado”.
- Cualquier otro archivo (un PDF, un .zip que no es un proyecto LaTeX, un archivo demasiado grande para convertirse en documento) no se conserva de esta forma: la bandeja lo indica, y para conservarlo, suéltalo en los **Archivos** de un proyecto, donde se guarda en la carpeta del proyecto.

Una pequeña bandeja en la esquina inferior derecha muestra cada uno de estos archivos mientras se sube: cuánto lleva, luego en qué se convirtió y en qué proyecto, o por qué no se pudo añadir, con palabras sencillas. Haz clic en un archivo de ahí para abrir en lo que se convirtió. **Cancelar** detiene los archivos que aún no se han añadido, y ✕ junto a uno detiene solo ese.

Se suben unos pocos archivos a la vez, los demás esperan su turno, y uno grande se sube en partes, de modo que una conexión lenta o inestable no lo pierde.

En la app de escritorio, en esta computadora, un archivo elegido de este modo se mueve en lugar de copiarse: el original de un documento creado a partir de él va a la Papelera de la app, donde **Devolver** lo recupera (consulta [Eliminar y devolver](/guide/files-git#delete-and-put-back)).

La excepción es una página que no pudo conservar todo el archivo (las notas al pie de un archivo de Word, los gráficos de un archivo de Excel, un archivo LaTeX que lee otros de su carpeta): entonces el archivo se queda donde estaba, y la bandeja dice qué le falta a la página.

Un archivo que está en la carpeta de un proyecto, en las carpetas propias de la app o en las del sistema se copia, y su original se queda. En un navegador, y en la app de escritorio con las páginas de otra máquina (consulta [Usa otras máquinas desde una sola app](/guide/devices#use-other-machines-from-one-app)), los archivos se suben y los originales se quedan donde estaban.

## Abre una página

Una página se abre a pantalla completa dentro de la app, en una vista propia. La barra superior tiene:

- la flecha de regreso (**Volver a los archivos de Tesis** para una página de un proyecto, que abre los detalles del proyecto en **Archivos**; **Atrás** para una que no está en ningún proyecto, que va a la página de inicio).
- el título de la página y, debajo, su versión, cuándo cambió por última vez y cuántos datos guarda. Haz clic en el título para cambiar su título y su descripción.
- **Usar**, **Editar** y **Código**, y los tamaños **Computadora**, **Tablet** y **Teléfono** (consulta [Cambia una página tú mismo](#change-a-page-yourself)).
- **Versiones** (el reloj): sus versiones anteriores (consulta [Vuelve a una versión anterior](#go-back-to-an-earlier-version)).
- **Exportar**: la página como un PDF, un documento de Word o una página web (consulta [Exporta a un archivo](#export-to-a-file)).
- **Compartir**: **Compartir con otras personas** (cada una con un enlace propio, para comentar o editar), su propia dirección para tu teléfono y publicarla en un enlace (consulta [Comparte con otras personas](#share-with-people), [Usa una página en tu teléfono](#use-a-page-on-your-phone) y [Publica una página](#publish-a-page)).
- **Preguntar**: un agente cambia la página mientras tú miras (consulta [Cámbiala pidiéndoselo a un agente](#change-it-by-asking-an-agent)).
- **Más** (⋯):
  - **Lo que guarda** (consulta [Los datos que guarda una página](#the-data-a-page-keeps)), **Bloquear la página** y **Enlazada desde…** (consulta [Bloquea una página y las páginas que enlazan a ella](#lock-a-page-and-the-pages-that-link-to-it)), **Editar el título y la descripción**, **Duplicar**, **Convertir en**
  - **Mover a un proyecto** (con proyectos; el proyecto en el que está aparece al lado), **Abrir la página original** (una página web guardada), **Abrir en una pestaña nueva** (abre la página en su propia dirección) y **Eliminar**.
  - Al final, cuántas palabras tiene la página, sus caracteres y cuánto tarda aproximadamente en leerse.

En un teléfono, **Usar**, **Editar** y **Código** son iconos, **Compartir** es el icono de compartir, **Preguntar** es el icono de destellos, **Exportar** está en **Más** (⋯) como **Descargar como**, y los tamaños no aparecen (el teléfono ya es el tamaño).

Las presentaciones, los documentos, las hojas de cálculo, los documentos LaTeX, los cuadernos, los diagramas y los tableros se abren en sus propios editores, con la misma barra (consulta [Edita diapositivas](#edit-slides), [Documentos](#documents), [Hojas de cálculo](#spreadsheets), [Documentos LaTeX](#latex-documents), [Cuadernos](#notebooks) y [Diagramas](#diagrams)).

Las páginas creadas con el aspecto predefinido de la app siguen el tema claro u oscuro de la app.

## Exporta a un archivo

**Exportar**, en la parte superior de una página, unas diapositivas, un documento, una hoja de cálculo, un documento LaTeX, un cuaderno o un diagrama abiertos (en un teléfono, **Más** (⋯) → **Descargar como**), o **Descargar como** en el **Más** (⋯) de su mosaico en el **Resumen** del proyecto, lo guarda como un archivo en tus descargas:

![El menú Exportar de una presentación, con PowerPoint, PDF, imágenes de las diapositivas y una página web](images/library-export.webp)


| Qué exportas | Los archivos que se crean |
| --- | --- |
| Un diseño | **Imagen (.png)**, **Imagen (.jpg)**, **PDF para imprimir**, **Página web (.html)** |
| Una página | **PDF**, **Documento de Word (.docx)**, **Página web (.html)** |
| Diapositivas | **PowerPoint (.pptx)**, **PDF**, **Imágenes de las diapositivas (.png)**, **Página web (.html)** |
| Un documento | **Documento de Word (.docx)**, **OpenDocument (.odt)**, **PDF**, **Markdown (.md)**, **EPUB (.epub)**, **Texto sin formato (.txt)**, **Página web (.html)** |
| Una hoja de cálculo | **Excel (.xlsx)**, **CSV (.csv)**, **PDF** |
| Un documento LaTeX | **PDF**, **Código fuente LaTeX (.tex)**, **Proyecto LaTeX (.zip)**, **Paquete de arXiv (.zip)** |
| Un cuaderno | **Cuaderno de Jupyter (.ipynb)**, **Script de Python (.py)**, **PDF**, **Página web (.html)** |
| Un diagrama | **Imagen (.png)**, **Imagen SVG (.svg)**, **PDF**, **Archivo de draw.io (.drawio)**, **Página web (.html)** |
| Un tablero | **PDF**, **Markdown (.md)**, **Página web (.html)** |

### Qué contiene cada archivo

**Un diseño**:

- **Imagen (.png)** o **Imagen (.jpg)**: exactamente su tamaño, al doble de sus píxeles. Un diseño de varias páginas da una imagen de cada una, en un .zip.
- **PDF para imprimir**: cada página con su propio tamaño en papel. **Página web (.html)**.
- **Descargar**, en su editor, también ofrece 1× y 3× y un fondo transparente ([Cambia el tamaño y Descargar](#resize-and-download)).

**Una página**:

- **PDF**: tal como se ve, en papel A4, o Carta donde ese es el tamaño habitual, con sus datos y sus fondos.
- **Documento de Word (.docx)**: sus encabezados, párrafos, listas, tablas y enlaces como propios de Word, sus gráficos e imágenes como imágenes, los valores de sus campos como texto.
- **Página web (.html)**: un archivo que abre cualquier navegador, con su aspecto predefinido.

**Diapositivas**:

- **PowerPoint (.pptx)**, para PowerPoint, Keynote o Google Slides. Incluye:
  - cada diapositiva con sus cuadros de texto, formas, imágenes (recortadas, con sus colores cambiados), tablas (también con celdas combinadas), gráficos y grupos, todavía editables
  - iconos como imágenes que se mantienen nítidas, y ecuaciones como imágenes
  - videos de tu dispositivo como los propios de PowerPoint (los de YouTube y Vimeo como su imagen enlazada a ellos)
  - los números de diapositiva y el pie de página, los colores y las fuentes del tema, y las notas del orador
  - comentarios (los propios de PowerPoint, los abiertos), transiciones (Morph como el propio de PowerPoint) y animaciones.
- En PowerPoint se ve como aquí:
  - Las fuentes que usan tus diapositivas van dentro del archivo (comprimidas, como PowerPoint guarda las fuentes), de modo que una computadora que no tenga ninguna de ellas las muestra igualmente. Las palabras se ajustan, se espacian y encajan como aquí.
  - Los gráficos se disponen como aquí, con sus números en un libro de cálculo a su lado para **Edit Data** de PowerPoint.
  - Cada diseño del editor es uno de los de PowerPoint, así que **New Slide** los ofrece y **Reset Slide** devuelve las partes de una diapositiva a su sitio.
  - El pie de página está en los cuadros de pie de página propios de PowerPoint (**Insert → Header & Footer** los activa y desactiva), y tus guías son las guías de PowerPoint.
  - Las partes interactivas y los efectos de una presentación web se convierten en imágenes o en lo más parecido de PowerPoint, y una nota tras la descarga indica qué cambió (consulta [Diapositivas para la web o para PowerPoint](#slides-for-the-web-or-for-powerpoint)).
- **PDF**: una diapositiva por página.
- **Imágenes de las diapositivas (.png)**: un zip con una imagen por diapositiva, al doble del tamaño de la diapositiva. **Diapositiva → Guardar esta diapositiva como imagen** en el editor guarda aquella en la que estás.
- **Página web (.html)**: la presentación en un solo archivo pequeño, para presentar desde cualquier navegador, con sus fuentes, imágenes, modelos 3D y videos de tu dispositivo dentro (videos de hasta 40 MB cada uno), y sus cuestionarios, código y efectos funcionando.

**Un documento**:

- **Documento de Word (.docx)**, para Word, Google Docs o LibreOffice: maquetado como lo maqueta el editor, de modo que las páginas de Word se cortan donde se cortan las tuyas.
  - Sus fuentes van dentro del archivo, como Word las guarda, así que Word en Windows o en un Mac las muestra incluso donde no están instaladas (Word en la web muestra la fuente de Office más cercana a cada una, Arial para Inter).
  - Sus estilos, listas, listas de tareas, citas, código, llamadas, tablas, imágenes y pies de imagen, ecuaciones, tabla de contenido, encabezado y pie de página, enlaces, comentarios y sugerencias llegan como los propios de Word.
- **OpenDocument (.odt)**: el archivo propio de LibreOffice, con su papel, estilos, listas, tablas, imágenes, notas al pie, encabezado y pie de página, y una tabla de contenido que **Actualizar**, en LibreOffice, rellena con los números de página. Las ecuaciones llegan como su LaTeX.
- **PDF**: con su propio tamaño de papel y márgenes, y con sus saltos de página.
- **Markdown (.md)**: sus palabras, encabezados, listas, tablas y enlaces como texto sin formato.
- **EPUB (.epub)**: un libro electrónico para Apple Books, Kobo o cualquier lector electrónico, con un capítulo en cada Encabezado 1, su índice a partir de los encabezados, y sus imágenes, ecuaciones y notas al pie dentro.
- **Texto sin formato (.txt)**: solo sus palabras, con las listas con sus marcas, las celdas de una tabla separadas por tabuladores y las notas al pie al final. **Página web (.html)**.
- Los cambios sugeridos llegan ya aplicados, y los comentarios se quedan en la app.

**Una hoja de cálculo**:

- **Excel (.xlsx)**, para Excel, Google Sheets o LibreOffice: todas las hojas, con sus fórmulas, formatos, anchos de columna y alturas de fila como están aquí, filas inmovilizadas, filtros, celdas combinadas, notas, comentarios y gráficos.
  - Sus reglas sobre cómo se ven las celdas y qué admiten también llegan (las opciones de color de una lista, en sus colores).
  - La impresión es como la imprime la app: su nombre arriba, su fila de encabezado en cada página, a lo ancho de la página cuando es ancha.
  - Excel no puede llevar fuentes, así que sus celdas están en Arial, la fuente de Office más cercana a la de la app.
- **CSV (.csv)**: los valores de la primera hoja tal como se ven. **PDF**: cada hoja como una tabla.

**Un documento LaTeX**:

- **PDF**: compuesto por LaTeX, como lo muestra la vista previa.
- **Código fuente LaTeX (.tex)**: el archivo principal. **Proyecto LaTeX (.zip)**: todos los archivos e imágenes, para compilar en otro sitio, por ejemplo en Overleaf.
- **Paquete de arXiv (.zip)**: preparado antes para arXiv (consulta [El paquete de arXiv](/guide/researchers#the-arxiv-package)).

**Un cuaderno**:

- **Cuaderno de Jupyter (.ipynb)**: sus celdas con sus resultados, para Jupyter, VS Code o Colab.
- **Script de Python (.py)**: su código, su texto como comentarios, cada celda marcada con `# %%`.
- **PDF**: sus celdas y resultados tal como se ven. **Página web (.html)**.

**Un diagrama**:

- **Imagen (.png)**: al doble de su tamaño, sobre blanco. **Imagen SVG (.svg)**: nítida a cualquier tamaño, para diapositivas, documentos y sitios web, con sus imágenes dentro. Un diagrama de varias páginas da una imagen o un SVG de cada una, en un .zip.
- **PDF**: cada página en papel de su propio tamaño.
- **Archivo de draw.io (.drawio)**: todas las páginas, sus formas, conectores y aspectos, para abrir en draw.io o diagrams.net.
- **Página web (.html)**: el diagrama para desplazar y ampliar, en cualquier navegador.

**Un tablero**:

- **PDF**, **Markdown (.md)** o **Página web (.html)**, con cada tarjeta bajo su título y sus datos como texto y tablas. Las tarjetas en sí solo se dibujan en la app; el botón de imagen de la parte superior del tablero lo guarda tal como se ve (consulta [Tableros](#boards)).

Una versión anterior que se está viendo se exporta tal como está. Los PDF y los archivos de Word de las páginas, los PDF de las diapositivas, los documentos y las hojas de cálculo, y las imágenes de las diapositivas los crea el navegador con el que la app toma imágenes; si no hay ninguno, la app lo dice y **Configuración → Navegador** puede descargar uno ([Configuración del navegador](/settings?s=browser)).

Entonces, las diapositivas todavía se pueden imprimir como PDF desde tu propio navegador: elige **Guardar como PDF** en su ventana de impresión. El PDF de un documento LaTeX lo crea LaTeX en la computadora en la que se ejecuta la app (consulta [Documentos LaTeX](#latex-documents)).

Los agentes también pueden exportar: pide “mándame la presentación como un archivo de PowerPoint”, “haz un PDF de la página del informe” o “dame el presupuesto como un archivo de Excel”, y el agente entrega el archivo en la conversación.

## Diseños: pósteres, volantes y publicaciones para redes sociales

Un diseño es una página formada por una o más mesas de trabajo de un tamaño fijo, como en Canva o Adobe Express: un póster, un volante, una publicación o historia de Instagram, una miniatura de YouTube, un banner, una invitación, una tarjeta de presentación, un certificado, un menú, una postal o un logotipo.

Colocas palabras, formas, imágenes, iconos y videos en cualquier lugar de la página, y lo descargas como imagen o como PDF para imprimir. Sigue siendo una página que conservas: se abre, se guarda, mantiene sus versiones, se exporta y se publica igual que las demás páginas, y su propia dirección lo muestra ajustado a la pantalla.

### Crear un diseño

**Nueva** en los **Archivos** de un proyecto, y luego **Diseño** ([o Nuevo diseño desde el cuadro de búsqueda](/?new=design)):

![La ventana Nueva de un diseño: sus tamaños (Publicación de Instagram al principio) y los diseños prediseñados desde los que empezar](images/library-design-new.webp)

1. Elige su tamaño:
   - el botón bajo **O empieza desde** lo muestra (**Publicación de Instagram** al principio), y al hacer clic se abren los tamaños: **Redes sociales** (**Publicación de Instagram**, 1080 × 1080, y **Publicación de Instagram (vertical)**, 1080 × 1350; **Historia, Reel o TikTok**, 1080 × 1920; **Publicación de Facebook** y **Portada de Facebook**; **Publicación de X**; **Banner de LinkedIn**; **Miniatura de YouTube**, 1280 × 720, y **Banner de YouTube**)
   - **Imprimir** (**Póster** en A4, A3, US Letter o 18 × 24 pulgadas; **Volante (A5)**; **Invitación (5 × 7 pulgadas)**; **Tarjeta de presentación**; **Certificado**; **Menú**; **Postal (6 × 4 pulgadas)**) u **Otros** (**Logotipo**).
   - **Tamaño personalizado** pide un ancho y un alto en píxeles, milímetros o pulgadas.
2. Elige un diseño prediseñado para ese tamaño (cada uno se muestra tal como quedará, con palabras y lugares para imágenes que puedes reemplazar), o **Empezar en blanco**. Los colores junto al tamaño lo inician con los colores **Propio**, los de **Tu tema**, los de **Tu marca** (si tienes un [kit de marca](#your-brand-kit)) o los de una paleta (**Atardecer**, **Océano**, **Bosque**…).
3. Cambia su **Nombre** si quieres y pulsa **Crearla** (o haz doble clic en el diseño): se abre en **Editar**.

O descríbelo en el cuadro de la parte superior, **Descríbelo y un agente lo crea** («un póster para nuestra fiesta de barrio el 14 de junio»), o elige un tipo debajo o en **Más tipos** (un póster de evento, un volante de rebajas, una publicación con una cita, una miniatura de YouTube, una invitación de fiesta o de boda, una tarjeta de presentación, un certificado, un menú, un logotipo…: [Creado con IA a partir de un tipo](#made-with-ai-from-a-kind)).

El agente lo crea en el tamaño que elegiste, con los colores y las fuentes de tu kit de marca si tienes uno.

### Editar un diseño

**Editar** muestra las páginas del diseño sobre un lienzo gris, el panel **Añadir** a la izquierda, lo seleccionado a la derecha y una barra superior con **Deshacer**, **Rehacer**, **Cambiar tamaño**, **Descargar**, **Atajos de teclado** y el zoom (**Ajustar**, **Zoom a lo seleccionado**, o del 25 % al 400 %; Ctrl+rueda o un gesto de pellizco hace zoom donde está el puntero, Ctrl+0 vuelve a ajustarlo, Shift+2 hace zoom a lo seleccionado; arrastra el lienzo con Espacio pulsado o con el botón central para desplazarte).

![Un diseño abierto en Editar: el panel Añadir a la izquierda, la mesa de trabajo en el centro, y sus colores y fuentes a la derecha](images/library-design.webp)

- **Seleccionar y mover**: haz clic en cualquier elemento para seleccionarlo y arrástralo adonde quieras. Mientras se mueve, unas guías rosas finas muestran cómo se alinea con los bordes y el centro de la página y con cada una de las demás partes de la página (también las que están dentro de grupos), y se ajusta a ellas.
  - Entre otras dos en una fila, o a una distancia igual a la que las separa, los espacios se muestran con su anchura; y unas pequeñas etiquetas rosas indican a qué distancia está la parte más cercana de cada lado.
  - Mantén pulsada Alt (⌘ en Mac) para moverlo sin ajuste, Shift para mantenerlo en línea recta, y Ctrl (⌥ en Mac) para arrastrar una copia y dejar la primera donde estaba.
  - Si entre lo seleccionado hay una parte bloqueada, las demás se mueven y las bloqueadas se quedan (una nota lo indica). Las teclas de flecha lo desplazan un píxel (con Shift, diez).
- **Tamaño y giro**: arrastra una esquina o un borde; las esquinas conservan la forma de una imagen, un icono, un grupo y unas palabras (Shift conserva la de cualquier parte: el borde que más mueves manda y el otro lado lo sigue).
  - Los bordes que mueves se ajustan a los bordes y centros de las demás partes y a los de la página, o lo igualan en ancho o en alto a otra parte (aparece un **=** en las dos), y una etiqueta muestra su ancho y su alto; Alt (⌘ en Mac) cambia el tamaño sin ajuste.
  - Las palabras cambiadas de tamaño por una esquina crecen con ella; por un lado, se reacomodan al nuevo ancho. El tirador redondo de debajo lo gira (Shift: de 15° en 15°; se detiene en los pasos de 0° y 45°).
- **Elegir varios**: Shift+clic en ellos, o arrastra un recuadro por la página desde un punto vacío. Muévelos juntos, o cambia el tamaño de todos por una esquina del recuadro que los rodea.
- **Capas**: la última pestaña de **Añadir** (o **Capas** en el menú del clic derecho) enumera lo que hay en la página, con lo de delante primero, y los grupos con lo que contienen.
  - Haz clic en una para seleccionarla (Shift+clic o Ctrl+clic selecciona más), señala una para verla resaltada en la página, y arrastra una hacia arriba o hacia abajo para ponerla delante o detrás de las que tiene al lado (en un teléfono, por el asa de su izquierda).
  - El ojo la oculta: sigue en el diseño, pero no se ve, un clic en la página no la selecciona y las descargas la dejan fuera (Ctrl+Shift+H oculta o muestra lo seleccionado). El candado la mantiene en su sitio.
  - Haz doble clic en un nombre (o en el lápiz de la que está seleccionada) para darle un nombre propio; un nombre vacío le devuelve el de su tipo.
- **La barra sobre lo seleccionado**:
  - **Editar imagen** y **Recortar** para una imagen, **Editar video** para un video, **Grupo** para varios, **Desagrupar** para un grupo, **Duplicar**, **Eliminar**
  - **Bloquearlo en su lugar** (una parte bloqueada se puede seleccionar pero no mover ni cambiar hasta **Desbloquear**) y **Más** (⋯, o clic derecho, o la tecla de menú, o Shift+F10): **Cortar**, **Copiar**, **Pegar**, **Duplicar**, **Eliminar**, **Orden** (**Traer adelante**, **Traer al frente**, **Enviar atrás**, **Enviar al fondo**)
  - **Alinear a la página** y **Alinear entre sí** (bordes izquierdos, centros, bordes derechos, partes superiores, medios, partes inferiores; con tres o más, **Distribuir en horizontal** y **Distribuir en vertical**), **Bloquear** o **Desbloquear**, **Ocultar**, **Grupo** y **Desagrupar**
  - **Copiar el aspecto** y **Pegar el aspecto** (sus colores, fuente y efectos sobre otra parte), **Seleccionar todo**, **Capas** y, en una conversación, **Preguntar al agente**.
  - Un clic derecho en la propia página ofrece **Pegar**, **Seleccionar todo**, **Capas** y **Agregar una página**.
- **Palabras**: haz doble clic en ellas (o pulsa Enter) para escribir en ellas; Enter empieza una línea nueva, Esc termina. Si están seleccionadas, sus palabras también se cambian en el cuadro del inspector.
- **Grupos**: Ctrl+G agrupa lo seleccionado, Ctrl+Shift+G lo desagrupa; haz doble clic en un grupo para seleccionar lo que contiene (Esc vuelve a salir).
- **Páginas**: la línea sobre cada página tiene **Mover esta página hacia arriba**, **Mover esta página hacia abajo**, **Duplicar esta página** y **Eliminar esta página**, y **Agregar una página** está debajo de la última.

Las palabras que copias en otro lugar y pegas aquí (Ctrl+V) se convierten en un cuadro de texto con la fuente del cuerpo del diseño.

Teclas:

| Teclas | Qué hacen |
| --- | --- |
| Ctrl+Z, Ctrl+Shift+Z | Deshacer y rehacer |
| Ctrl+D | Duplica |
| Ctrl+C, Ctrl+X, Ctrl+V | Copiar, cortar y pegar (también en otro diseño, mientras la app esté abierta) |
| Ctrl+Alt+C, Ctrl+Alt+V | Copiar y pegar el aspecto |
| Ctrl+], Ctrl+[ | Traer adelante y enviar atrás (con Shift, al frente y al fondo) |
| Alt+Shift+L | Bloquea |
| Ctrl+Shift+H | Oculta |
| Ctrl+A | Selecciona todo lo que hay en la página |
| Delete | Elimina |
| Ctrl+S | Guarda |
| Shift+2 | Hace zoom a lo seleccionado |
| Espacio con arrastre | Desplaza |
| Ctrl+/ | Enumera todas las teclas (o **Atajos de teclado** en la barra) |

### Qué añadir

**Añadir** (a la izquierda; en una ventana estrecha, el botón **Añadir**):

- **Texto**: **Agregar un encabezado**, **Agregar un subtítulo**, **Agregar un poco de texto de cuerpo**, **Agregar un poco de texto**, y **Combinaciones de fuentes** (un encabezado con una línea debajo, en dos fuentes que combinan: **Atrevida y moderna**, **Clásica**, **Amigable**…). Vienen con las fuentes de tu marca o las propias del diseño.
- **Elementos**:
  - **Formas** (rectángulos, redondeados, círculos, triángulos, estrellas, un destello, una explosión, corazones, flechas, bocadillos de diálogo, un arco, manchas, ondas, una cinta, un sello…), **Líneas** (lisas, discontinuas, punteadas, una flecha)
  - **Marcos para imágenes** (un rectángulo, redondeado, un círculo, un arco, manchas, una flor, una estrella, un corazón, un hexágono…: suelta una imagen en uno para rellenarlo), **Stickers** (una explosión de oferta, un sello de «nuevo», una cinta, un bocadillo de diálogo, destellos, una flecha)
  - **Iconos** y **Emoji**, y un **Código QR** (un enlace o cualquier texto, en los colores que elijas).
- **Imágenes**: **Desde este dispositivo** (o suéltalas en la página: sobre un marco o una imagen, entran en ella), **De tus imágenes guardadas**, **Fotos libres**, **Crear con IA**, **Un dibujo (SVG)** y **Collages** (dos, tres, cuatro o seis lugares para imágenes, uno junto a otro).
  - **Videos**: **Desde este dispositivo**, **De tus videos guardados** o **Crear con IA**: un video se reproduce en el diseño, en movimiento y sin sonido o con sus controles.
- **Fondo**: un color, un degradado, un patrón (puntos, cuadrícula, rayas, cuadros, líneas, ondas), una imagen **Desde este dispositivo**, o una que **Crear con IA** dibuja con la forma de la página.
- **Marca**: los colores, las fuentes y los logotipos de tu kit de marca, **Aplicar mi marca a este diseño** y **Editar el kit de marca**.
- **Capas**: lo que hay en la página, con lo de delante primero, para seleccionar, reordenar, ocultar, bloquear y nombrar ([Editar un diseño](#edit-a-design)).

Lo que añades se coloca en el centro de la parte visible de la página, ya seleccionado.

### Cambiar lo seleccionado

El inspector de la derecha muestra lo seleccionado (si no hay nada seleccionado, muestra la página: su tamaño, su fondo, **Colores de este diseño**, donde un clic en un color lo cambia en todos los lugares donde se usa, **Colores nuevos** para todo el diseño (una paleta lista, una leída **A partir de una imagen** en esta computadora, o una que **Sugerir** encuentra para un estado de ánimo con el modelo auxiliar), **Fuentes** para todo el diseño y **Aplicar mi marca**).

- **Palabras**: su texto (y **Reescribir** o **Escribir por mí**, que escribe palabras nuevas con el [modelo auxiliar](/settings?s=models&find=Helper%20model)), **Fuente** (las fuentes de Google, primero las de tu marca), tamaño y grosor, **Negrita**, **Cursiva**, **Subrayado**, **Tachado**, **Mayúsculas**, **Color**, **Alinear**, **Interlineado** y **Espaciado entre letras**.
  - **Efectos**: **Sombra**, **Elevado**, **Hueco**, **Contorno**, **Resplandor**, **Neón**, **Eco**, **Unir** o **Degradado**, en un color que elijas; **Resaltar**, un color detrás de las palabras; y **Curva**, que las dobla hacia arriba o hacia abajo siguiendo un arco.
- **Imágenes**:
  - **Editar imagen** (el [editor de imágenes](#edit-pictures-and-videos), en una pestaña: **Guardar** pone la imagen nueva en su marco, con un paso para deshacer), **Recortar** (o un doble clic: arrastra la imagen dentro de su marco y sus esquinas para cambiar el tamaño; Enter al terminar)
  - **Reemplazar** (desde este dispositivo, tus imágenes guardadas, fotos libres o creada con IA), **Cambiar con IA**, **Quitar el fondo** y **Borrar una parte**
  - su **Fotograma** (una forma a la que se recorta), **Esquinas**, **Borde** y **Sombra**; su **Estilo** (**Vivo**, **Cálido**, **Frío**, **Blanco y negro**, **Sepia**, **Desvanecido**, **Noir**, **Vintage**, **Dramático**) y su **Brillo**, **Contraste**, **Saturación** y **Desenfoque**; y su **Descripción**.
- **Videos**: **Editar video** (el [editor de video](#the-video-editor): **Guardar** pone el video nuevo y su fotograma fijo en su lugar), uno nuevo desde este dispositivo o tus videos guardados, y cómo **Se reproduce**: **En movimiento, sin sonido** (se repite solo, como fondo en movimiento) o **Con controles**. Una imagen o un PDF del diseño muestra su fotograma fijo.
- **Formas y recuadros**: su relleno, contorno o borde, esquinas y sombra, y **Otra forma**. **Iconos**: su color, **Grosor de línea** y **Otro icono**. **Líneas**: color, grosor, lisa, discontinua o punteada, y una flecha en su extremo. **Códigos QR**: su enlace o texto y sus colores.
- **Posición**: su lugar (X e Y), tamaño (An y Al) y giro, dónde se alinea **En la página** (izquierda, el centro en horizontal, derecha, arriba, el centro en vertical, abajo), su **Orden**, **Lanzar** (imágenes, formas e iconos) y qué tan **Transparente** es.
  - Con varios seleccionados: **Alinear** (entre sí), **En la página** (cada uno alineado con la página), **Espaciado** (espacios iguales entre tres o más), **Orden** y **Agruparlos**.

### Cambiar tamaño y Descargar

**Cambiar tamaño** crea una copia del diseño en otro tamaño (como el Magic resize de Canva): elige un tamaño y luego **Hacer una copia** (se abre al lado, con el diseño original sin cambios) o **Cambiar el tamaño de este**. Sus partes se escalan para encajar y se colocan donde estaban: lo que recorría la página recorre la nueva, lo que tocaba un borde lo sigue tocando, lo que estaba en el margen de un borde lo conserva. Revisa la copia: puede que las palabras largas necesiten un pequeño ajuste.

**Descargar** guarda el diseño tal como lo ves (incluidos los cambios aún no guardados): **PNG** (cada píxel, y un **Fondo transparente** si quieres), **JPG** (archivos más pequeños) a 1×, 2× o 3× su tamaño, o **PDF para imprimir** (cada página con su propio tamaño en papel: un póster A4 se imprime en A4, una tarjeta de presentación a 3,5 × 2 pulgadas).

Un diseño de varias páginas da una imagen de cada una en un .zip, o **Página** *n* sola. **Exportar** en la parte superior de un diseño guardado ofrece los mismos archivos ([Exportar a un archivo](#export-to-a-file)). Los crea el navegador con el que la app toma imágenes: si no hay ninguno, la app lo indica y en [Configuración → Navegador](/settings?s=browser) se puede descargar uno.

### Tu kit de marca

**Marca** en el panel **Añadir**, **Editar el kit de marca** (o **Configura tu kit de marca**): el nombre de tu marca, sus colores (elegidos, o **A partir de una imagen**, leída en esta computadora, o sugeridos a partir de un estado de ánimo con **Sugerir**, por el modelo auxiliar), una **Fuente de los encabezados** y una **Fuente del cuerpo**, y tus logotipos. La app lo conserva para todos los diseños, en todos los dispositivos:

- los campos de color y la lista de fuentes los ofrecen primero, y **Marca** en **Añadir** pone tus logotipos, fuentes y colores en la página con un clic.
- **Aplicar mi marca** (en **Marca**, o en el inspector de la página) pone tus colores en lugar de los principales del diseño y tus fuentes en sus palabras, con un paso para deshacer.
- Nueva → Diseño ofrece los colores de **Tu marca** para las plantillas, y a los agentes que te crean un diseño se les indica tu kit de marca.

## Diapositivas

Las diapositivas se guardan como las páginas, con versiones, una imagen entre los archivos del proyecto y una dirección propia. Las editas como en PowerPoint, Google Slides, Keynote o Canva, con cuestionarios, 3D, código que se ejecuta y los efectos de la web (o solo lo que tiene PowerPoint), imágenes creadas y modificadas con IA, ideas de diseño y narración.

![El editor de diapositivas: las diapositivas a la izquierda, la diapositiva en el centro con un título elegido y su panel Formato a la derecha](images/library-slides.webp)

Preséntalas a pantalla completa o con la vista del presentador, usando tu teléfono como control remoto; guárdalas como una página web pequeña, un archivo de PowerPoint o un PDF; y abre tus archivos de PowerPoint como diapositivas.

### Crear diapositivas

- **Preguntar a un agente**: “hazme 8 diapositivas sobre nuestro primer año, con un gráfico de las ventas”, “convierte este informe en una charla corta con notas del orador”. El agente crea la presentación y la guarda (en los **Archivos** del proyecto), y aparece en la conversación como una presentación de diapositivas; a su lado ves cómo se va creando, diapositiva por diapositiva.
- **Nueva** en los **Archivos** de un proyecto, luego **Diapositivas** ([o Nuevas diapositivas desde el cuadro de búsqueda](/?new=slides)): elige un aspecto (**Luz del día**, **Medianoche**, **Brasa**, **Bosque**, **Océano**, **Noir**, **Flor** o **Pizarra**, y después los temas que guardaste: consulta [Mis temas y un logotipo](#charts-from-a-spreadsheet-slides-from-another-deck-and-my-themes)), **Panorámico (16:9)** o **Estándar (4:3)**, un nombre, y **Crearla**.
  - Describe la charla en el cuadro de arriba, **Descríbelo y un agente lo crea**, o elige un tipo debajo o en **Más tipos** (una presentación para inversores, una clase, una defensa de tesis…: [Hecha con IA a partir de un tipo](#made-with-ai-from-a-kind)).
  - Una presentación nueva se crea para la web ([Diapositivas para la web o para PowerPoint](#slides-for-the-web-or-for-powerpoint)).
- **A partir de un archivo de PowerPoint**: **Nueva** → **Diapositivas** → **Abrir un archivo de PowerPoint** (un .pptx, también .ppsx, .potx o .pptm), o **Guardar una copia** en el menú ⋯ de un archivo así que un agente entregó en una conversación (las diapositivas se guardan en el proyecto de la sesión).
  - Sus diapositivas pasan a ser diapositivas que editas aquí:
    - Cada parte en su lugar: cuadros de texto y formas con sus palabras tal como se ven (fuentes, tamaños, colores, viñetas, numeración y espaciado, según los hacen su diseño y su patrón), imágenes (recortadas, con los colores cambiados) y tablas.
    - Gráficos (a partir de los números guardados en ellos), grupos, conectores, videos dentro del archivo y las ecuaciones de PowerPoint (como LaTeX).
    - Fondos, notas del orador, comentarios con sus respuestas, el pie de página, transiciones y animaciones sencillas.
  - Los colores y las fuentes del archivo pasan a ser el tema de las diapositivas.
  - Lo que no pudo venir se indica al abrir: las formas que el editor no tiene entran como cuadros, los dibujos libres como imágenes de ellos, SmartArt y los objetos incrustados se omiten, y las fuentes que lleva el archivo solo se ven donde tu computadora las tiene.
  - Los archivos creados aquí vuelven como las diapositivas que eran (los de una presentación web, tal como los tiene su archivo de PowerPoint). Los archivos de PowerPoint 97–2003 (.ppt) no se pueden abrir: guárdalos antes como .pptx en PowerPoint o LibreOffice. Una presentación abierta desde un archivo de PowerPoint se crea para PowerPoint.

### Editar diapositivas

El editor de diapositivas tiene las diapositivas a la izquierda (en fila bajo la diapositiva en un teléfono o en una ventana estrecha), la diapositiva que se edita en el centro, los menús y una barra de herramientas encima, el panel lateral a la derecha (un cajón bajo la diapositiva en un teléfono) y las **Notas del orador** bajo la diapositiva.

- **Los menús**: **Editar**, **Ver**, **Insertar**, **Formato**, **Ordenar**, **Diapositiva** y **Herramientas**, junto al nombre de la presentación (en un teléfono o en una ventana estrecha, un solo botón **Menús** los reúne). Cada acción lleva sus teclas al lado, y lo que no corresponde a lo que elegiste aparece en gris.
  - **Buscar en los menús** (la lupa al final de ellos, o Alt+/) encuentra cualquier acción por sus palabras: escribe “recortar” o “pie de página” y pulsa Intro.
- **Las diapositivas**: haz clic en una para editarla; arrastra una para moverla en el orden.
  - Su menú **Más** (⋯, un clic derecho o la tecla de menú) tiene **Nueva diapositiva** (un diseño después de ella), **Diapositiva hecha con IA** ([Hecha con IA a partir de un tipo](#made-with-ai-from-a-kind)), **Duplicar diapositiva**, **Cortar**, **Copiar**, **Pegar después**, **Eliminar diapositiva**, **Omitir esta diapositiva** (una diapositiva omitida se ve atenuada, con un ojo tachado), **Subir**, **Bajar**, **Fondo…** y **Transición…**.
  - **Una diapositiva** bajo la lista añade una al final. Haz Ctrl+clic o Shift+clic en las diapositivas de la lista para elegir varias, y luego arrástralas, duplícalas, cópialas, córtalas, elimínalas, omítelas o muévelas juntas.
- **La barra de herramientas**: **Deshacer** y **Rehacer**.
  - **Nueva diapositiva** (**Diapositiva hecha con IA** arriba, luego un diseño: **Título**, **Título y texto**, **Dos columnas**, **Sección**, **Texto e imagen**, **Imagen**, **Números grandes**, **Tarjetas**, **Pasos**, **Presupuesto**, **Gráfico**, **Tabla**, **Solo título**, **Cierre** o **En blanco**, y abajo **Diapositivas de otra presentación**);
  - después **Cuadro de texto**, **Forma** (veinte, desde rectángulos hasta flechas, estrellas y globos de diálogo), **Imagen** (**Desde este dispositivo**, **Desde una dirección web**, **Fotos libres**, **Crear con IA**, **Dibujo (SVG)** o **Código QR**), **Línea o flecha** (y conectores), **Tabla** y **Gráfico**, **Copiar formato**, e **Ideas de diseño** (la bombilla: [Ideas de diseño y otras ayudas para las diapositivas](#design-ideas-and-other-helpers-for-slides)).
  - Con palabras elegidas, también tiene **Reescribir**, su fuente, tamaño, **Negrita**, **Cursiva**, **Subrayado**, **Tachado**, color, alineación, **Lista con viñetas**, **Lista numerada**, sangría y **Enlace**. **Formato → Texto** tiene el resto: **Superíndice**, **Subíndice**, **Texto más grande** y **Texto más pequeño** (Ctrl+Shift+. y Ctrl+Shift+,), **Borrar el formato**.
- **Elegir** una parte haciendo clic en ella; Shift+clic añade otra, y arrastrar por la diapositiva elige todo lo que toca.
  - Arrastra una parte para moverla: se ajusta al centro y a los bordes de la diapositiva, a otras partes y a las guías, con líneas rosas que muestran con qué se alinea ([Alinear elementos](#line-things-up); mantén pulsada Alt para moverla libremente, Shift para mantenerla recta, Ctrl para arrastrar una copia).
  - Arrastra sus tiradores para cambiar su tamaño (una imagen, un icono, una ecuación o un grupo conserva su forma; Shift hace lo contrario) y el tirador redondo de arriba para girarla (Shift: de 15° en 15°). Una línea tiene un tirador en cada extremo.
  - Con varias partes elegidas, un marco las rodea: arrastra sus tiradores para cambiar su tamaño juntas (una esquina conserva la forma que llenan; Shift la libera) y el tirador redondo de arriba para girarlas juntas.
  - **Cuadro de texto**, **Forma** y **Línea o flecha** (Insertar, o la barra de herramientas) convierten el puntero en una cruz: arrastra por la diapositiva para dibujar la parte con ese tamaño (se ajusta como una parte que se mueve), o haz clic para ponerla ahí con su tamaño predeterminado; Esc lo detiene.
- **Grupos**: elige dos partes o más y pulsa Ctrl+G (**Ordenar → Agruparlos**, lo mismo en el panel lateral, o un clic derecho); se eligen, mueven, redimensionan, giran, copian y animan como una sola.
  - Haz doble clic en un grupo para elegir una de sus partes (para cambiar sus palabras o su color por separado); Esc, o un clic fuera de él, sale del grupo. Ctrl+Shift+G (**Ordenar → Desagrupar**) vuelve a hacerlas partes independientes.
- **Cambiar las palabras** haciendo doble clic en ellas (o elige la parte y pulsa Intro). Tab y Shift+Tab suben o bajan un nivel una viñeta; Esc o un clic en otro lugar termina.
  - Haz doble clic en una imagen para recortarla, en la celda de una tabla para escribir en ella (Intro baja, Tab pasa a la celda siguiente), en un gráfico para cambiar sus números, en una ecuación para cambiar su LaTeX, en un icono para elegir otro.
- **Buscar y reemplazar**: Ctrl+F busca palabras en todas las diapositivas (cuadros de texto, formas, grupos, tablas, títulos, etiquetas y nombres de series de los gráficos, LaTeX de las ecuaciones, cuestionarios, puntuaciones de los cuestionarios y código) y en las notas del orador, marcando cada coincidencia e yendo a su diapositiva (un gráfico o una ecuación se elige, con sus números o su LaTeX en el panel lateral).
  - Intro y Shift+Intro van a la siguiente y a la anterior. **Coincidir mayúsculas y minúsculas**, **Palabras completas** y **Expresión regular** están junto a las palabras.
  - Ctrl+H (**Editar → Buscar y reemplazar**) añade **Reemplazar** y **Reemplazar todo**; un reemplazo toma el aspecto de las palabras que reemplaza, y **Deshacer** revierte de una vez todo un **Reemplazar todo**.
- **Copiar formato** (el pincel de la barra de herramientas, o **Formato → Copiar formato**) copia el aspecto de la parte elegida (su relleno, borde, esquinas, sombra y el aspecto de sus palabras) a la siguiente parte en la que hagas clic; haz doble clic en el pincel para dárselo a varias, y pulsa Esc al terminar.
  - **Editar → Copiar el aspecto** (Ctrl+Shift+C) y **Pegar el aspecto** (Ctrl+Shift+V) hacen lo mismo con el teclado.
- **Zoom**: **Ver → Zoom** (**Ajustar la diapositiva**, o del 50 % al 400 %), Ctrl+Alt+= y Ctrl+Alt+-, Ctrl+desplazamiento (o el gesto de pellizco de un trackpad) donde esté el puntero, o dos dedos en una pantalla táctil. Una diapositiva más grande que su espacio se desplaza; el porcentaje de abajo a la derecha vuelve a ajustar la diapositiva.
- **Claves**: Ctrl+C, Ctrl+X, Ctrl+V y Ctrl+D copian, cortan, pegan y duplican partes (también en otra presentación mientras la app esté abierta; una copia también pone las palabras de las partes en el portapapeles del sistema, y Ctrl+V pega las partes solo mientras esa copia sea lo que contiene el portapapeles; si no, pega lo que haya ahora: una imagen, o palabras como un cuadro de texto nuevo).
  - Supr las elimina; las teclas de flecha las desplazan (con Shift, de diez en diez); Ctrl+↑ y Ctrl+↓ las traen adelante o las envían atrás (con Shift, al frente o al fondo); Ctrl+A las elige todas; Ctrl+M añade una diapositiva;
  - sin nada elegido, las teclas de flecha van a la diapositiva siguiente o a la anterior. Una imagen pegada o soltada en la diapositiva pasa a ser una parte de ella, igual que un archivo de video soltado en ella, y una dirección de YouTube o Vimeo pegada pasa a ser un video.
  - Un clic derecho (o la tecla de menú, Shift+F10, sobre lo elegido) abre un menú hecho con las mismas acciones que los menús de arriba: en una parte, **Cortar**, **Copiar**, **Pegar**, **Duplicar**, **Eliminar**, **Orden**, **En la diapositiva** (**Alinearlos** para varias), **Agruparlos**, **Bloquear en su lugar**
    - **Enlace…**, **Descripción (texto alternativo)…**, **Copiar el aspecto**, lo que ofrece la parte (las herramientas de una imagen, **Comentar**, **Preguntar al agente sobre esto**)
  - en la diapositiva vacía, **Pegar**, **Seleccionar todo**, **Nueva diapositiva**, **Fondo…**, las reglas, la cuadrícula y el ajuste, **Comentar** y **Presentar desde esta diapositiva**; en la celda de una tabla, sus filas, columnas, combinación y relleno. Ctrl+/ (**Herramientas → Atajos de teclado**) enumera todas las teclas.
- **Todas las diapositivas** (el botón de cuadrícula junto a **Presentar**) muestra todas las diapositivas a la vez, para arrastrarlas y ordenarlas; haz clic en una para editarla.

Se guarda sola mientras editas, y una línea al pie dice **Guardado** o **Guardando…** (consulta [Editar juntos, en directo](#edit-together-live)); **Guardar** (Ctrl+S) conserva una versión ahora.

### Alinear elementos

- **Guías inteligentes**: mientras arrastras una parte, unas líneas rosas muestran con qué se alinea: sus bordes o su centro con los de otra parte (una línea entre las dos, con pequeñas marcas donde se encuentran), o con el centro y los bordes de la diapositiva y tus guías (una línea que cruza toda la diapositiva), y se ajusta ahí cuando está a pocos píxeles.
  - La línea se muestra siempre que esté alineada, también cuando caes exactamente en ella. También se muestran las **distancias**: el espacio, en píxeles de la diapositiva, hasta la parte contigua en cada lado, y hasta el borde de la diapositiva donde no hay nada en medio.
  - Una pequeña etiqueta junto al puntero indica dónde está la parte (x, y) mientras la mueves, su ancho × alto mientras cambias su tamaño y su ángulo mientras la giras.
  - El cambio de tamaño también se ajusta, desde cualquier tirador: la esquina de una imagen (que conserva su forma) ajusta el borde que más se mueve, una parte girada se ajusta por el cuadro que muestra, y un ancho o un alto igual al de otra parte recibe un **=** en ambas.
  - Mantén pulsada **Alt** (**⌘** en un Mac) para mover o cambiar el tamaño sin ajuste, **Shift** para mantener recto un movimiento, un tamaño en proporción (o libre, en una imagen) y un giro en pasos de 15°, y **Ctrl** (**⌥** en un Mac) para arrastrar una copia y dejar el original donde estaba.
  - **Ver → Ajustar a las partes y las guías** activa o desactiva todo esto (activado al principio, se recuerda en este dispositivo).
- **Guías**: **Ver → Reglas y guías** muestra reglas a lo largo de la parte superior e izquierda de la diapositiva (con zoom, se quedan arriba y a la izquierda de la vista mientras te desplazas).
  - Arrastra una guía fuera de una regla (hacia abajo desde la de arriba, hacia un lado desde la de la izquierda); las partes se ajustan a ella al moverse.
  - Arrastra una guía para moverla, o de vuelta a su regla para quitarla; **Ver → Guías** añade una a lo ancho por el centro o a lo largo por el centro, o las quita todas. Las guías se guardan con la presentación.
- **Conectores**: **Insertar → Línea o flecha → Conector recto** o **Conector en ángulo** (también bajo el botón de línea de la barra de herramientas): con dos partes elegidas las une; si no, aparece suelto en el centro de la diapositiva.
  - Arrastra un extremo cerca de una parte para ver los puntos medios de sus lados, y suéltalo en uno para fijarlo ahí; un extremo fijado sigue a su parte cuando se mueve, cambia de tamaño o gira, y un conector en ángulo conserva sus ángulos rectos.
  - Arrastra un extremo hacia afuera para soltarlo (Alt: sin fijarse); un conector movido por sí solo se suelta de las partes que se quedan. La **Trayectoria** del panel lateral hace que cualquier línea sea **Recto** o **Codo**. En PowerPoint son sus propios conectores, aún unidos a sus formas.
- **La cuadrícula**: **Ver → Mostrar cuadrícula** la dibuja, **Ajustar a la cuadrícula** hace que las partes se ajusten a sus líneas, y **Tamaño de la cuadrícula** define la distancia entre ellas (de 10 a 80 píxeles).
- **Espacios iguales**: mientras arrastras una parte junto a otras en una fila (o una columna), se ajusta donde el espacio es igual de ancho que el espacio entre las demás, o a medio camino entre dos, y unas marcas rosas muestran los espacios con su ancho.
- **Ordenar**: **Agruparlos** y **Desagrupar**; **Orden** (**Traer al frente**, **Traer adelante**, **Enviar atrás**, **Enviar al fondo**).
  - **En la diapositiva** (a un borde o al centro; en un grupo, dentro del grupo) o, con varias elegidas, **Alinearlos** entre sí (o con la diapositiva cuando marcas **Alinear con la diapositiva**, aquí y en el panel lateral) y distribuirlos de forma uniforme;
  - una parte girada se alinea por el cuadro que muestra; **Girar** a la derecha o a la izquierda 90°, y voltear una imagen; **Bloquear en su lugar** (para cada parte elegida).

### Imágenes, iconos, ecuaciones y videos

- **Recortar una imagen**: haz doble clic en ella (o **Recortar** en el panel lateral, **Formato → Recortar la imagen**, o un clic derecho).
  - Se ve la imagen entera, atenuada fuera del marco: arrastra los bordes y las esquinas del marco, o arrastra la imagen bajo el marco; Intro conserva el recorte, Esc deja la imagen como estaba. **Quitar recorte** en el panel lateral vuelve a mostrar la imagen entera.
- **Los colores de una imagen**: en **Colores** del panel lateral están **Brillo**, **Contraste**, **Saturación**, **Desenfoque**, **Transparente** y **Blanco y negro**; **Restablecer** los devuelve a como estaban.
- **Editar imagen** (en el menú **Formato**, con un clic derecho o en el panel lateral) abre la imagen en el editor de imágenes, y lo que guardes allí ocupa su lugar ([Editar imágenes y videos](#edit-pictures-and-videos)); **Cambiarla con IA** la cambia con palabras, le quita el fondo o borra una parte ([Crear imágenes, dibujos, gráficos y videos con IA](#make-pictures-drawings-plots-and-videos-with-ai)).
- **La forma y el marco de una imagen**: en **Imagen** del panel lateral, **Forma** la pone dentro de una forma (**Rectángulo**, **Esquinas redondeadas**, **Círculo**, **Elipse**, **Arco**, **Mancha**, **Flor**, **Hexágono**, **Estrella**, **Corazón**, **Triángulo**, **Rombo**, **Pentágono** u **Octágono**), y **Fotograma** en un marco (**Foto instantánea**, **Teléfono**, **Portátil** o **Ventana del navegador**, para una captura de pantalla mostrada en un dispositivo), con la imagen ajustada por dentro.
  - PowerPoint conserva la forma como el contorno de la imagen y el marco como formas a su alrededor.
- **Insertar → Imagen → Fotos libres**: fotos con licencia abierta (Openverse: Flickr, Wikimedia Commons, museos y más), libres de usar y de modificar.
  - Busca (solo las **Panorámico**, **Alta** o **Cuadrada (1:1)** si quieres), elige una y pulsa **Usarlo** (o haz doble clic en ella): se coloca en la diapositiva con su título como descripción y su crédito en las notas del orador y, donde su licencia pide atribución, un pequeño pie junto a ella (**Crédito de la foto**, una parte que puedes mover).
  - Los documentos y las páginas también las tienen.
- **Insertar → Imagen → Código QR**: un enlace (o cualquier texto) como código QR que la cámara de un teléfono lee, en los colores que elijas (**Sus cuadros**, **Su fondo**, que puede ser transparente); su panel lateral los cambia después. En PowerPoint es una imagen del código.
- **Insertar → Icono o emoji**: unos dos mil iconos, que se encuentran por su nombre (“flecha”, “gráfico”, “usuario”, “cohete”), y en su otra pestaña emoji, que se ponen en la diapositiva como texto.
  - Un icono se ve nítido a cualquier tamaño; el panel lateral le da un color (también el del tema, así que cambia con el tema) y un **Grosor de línea**, y **Otro icono** pone uno distinto en su lugar.
- **Insertar → Ecuación**: una ecuación escrita en LaTeX (`\frac{a}{b}`, `x^{2}`, `\sum_{i=1}^{n}`), dibujada tan grande como lo permite su cuadro, en el color de texto del tema. Cámbiala en el campo **Ecuación** del panel lateral (los botones de debajo insertan una fracción, una raíz, una suma, una integral, una matriz o un símbolo), con su color y su alineación.
- **Insertar → Video**:
  - **Desde YouTube o Vimeo** (la dirección del video; su imagen se ve en la diapositiva, conservada con la presentación)
  - **Desde este dispositivo** (un archivo MP4, MOV o WebM de hasta 200 MB, conservado con la presentación, con su primer fotograma en la diapositiva; también puedes soltar el archivo sobre la diapositiva) o **Crear con IA** ([Crear imágenes, dibujos, gráficos y videos con IA](#make-pictures-drawings-plots-and-videos-with-ai)).
  - Se reproduce al hacer clic en él en la presentación, en la vista del presentador y en la ventana del público; el panel lateral fija dónde **Empieza en** y **Termina en** (el reproductor de Vimeo sigue hasta el final), y si **Se reproduce al mostrarse la diapositiva**, se reproduce **Sin sonido** o **Se reproduce de nuevo desde el principio**.
  - **Editar video** (el menú **Formato**, un clic derecho o el panel lateral) abre un video de tu dispositivo en el editor de video ([Editar imágenes y videos](#edit-pictures-and-videos)).
  - En la página propia de una presentación, en su dirección o publicada, un video de tu dispositivo también se reproduce allí, y uno de YouTube o Vimeo se abre en su sitio.
- **Tablas**: haz doble clic en una celda y luego Mayús+clic en otra para elegir las celdas intermedias.
  - el panel lateral tiene entonces **Combinar celdas** (sus palabras se juntan en la primera), **Separar celdas** y **Relleno de la celda**, y botones para poner una fila o una columna junto a la celda elegida (**Insertar fila arriba**, **Insertar fila abajo**, **Insertar columna a la izquierda**, **Insertar columna a la derecha**) o quitar su fila o su columna (**Eliminar fila**, **Eliminar columna**);
  - un clic derecho en una celda también los tiene. **Una fila más** y **Una columna más** añaden al final.
- **Diapositiva → Números de diapositiva y pie de página** (o **Pie de página** en la pestaña **Diapositiva**): el **Número de diapositiva**, la **Fecha** (**El día que se muestra**, o **Escrita como** tú la escribas) y las palabras del **Pie de página** al pie de cada diapositiva, **No en la diapositiva de título** si quieres; **No ponerlo en esta diapositiva** (también en la pestaña **Diapositiva**) para una sola diapositiva.

### Gráficos desde una hoja de cálculo, diapositivas de otra presentación y Mis temas

- **Insertar → Gráfico → Desde una hoja de cálculo**: elige una hoja de cálculo que hayas guardado (**Buscar por nombre**), su **Hoja**, una de **Sus tablas** o las **Celdas** (“A1:D7”), la **Serie** (**Por columnas** o **Por filas**) y el **Tipo** (columnas, barras, líneas, área, circular o anillo), y **Insertar el gráfico**.
  - El gráfico recuerda de dónde viene: cuando la hoja de cálculo cambia, **Actualizar desde la hoja de cálculo**, en su panel lateral, lo dibuja de nuevo (cada serie conserva su color). Hasta 80 etiquetas y 12 series.
- **Diapositivas de otra presentación** (**Insertar → Nueva diapositiva**, o la parte inferior de **Nueva diapositiva** en la barra de herramientas): elige una presentación que hayas guardado, marca sus diapositivas (**Elegirlas todas** o **No elegir ninguna**) y pulsa **Insertar diapositivas**: se colocan después de la diapositiva que estás viendo, con sus imágenes, videos y notas del orador (sus comentarios se quedan en su presentación), ajustadas a la forma de esta presentación.
  - Donde las dos presentaciones se ven distintas, elige **Mantener su aspecto** o **Usar el tema de esta presentación**; una diapositiva que conservó su aspecto lo indica en la parte superior de la pestaña **Tema**, con **Usar el tema de esta presentación**.
- **Mis temas** (la pestaña **Tema**): **Guardar como mi tema** guarda los colores y las fuentes de esta presentación (y su logotipo) con un nombre. Aparecen en **Mis temas** en la pestaña **Tema** de todas las presentaciones (haz clic en uno para usarlo; su menú **Más** tiene **Cambiar nombre** y **Eliminar**) y entre los aspectos de **Nueva → Diapositivas**. Hasta 60.
- **Un logo en cada diapositiva** (**Logotipo** de la pestaña **Tema**): una imagen de tu dispositivo en una **Esquina** de cada diapositiva, con el **Tamaño** que fijes, **No en la diapositiva de título** si quieres; también en la presentación y en el archivo de PowerPoint.

### Comentarios en las diapositivas

Elige una parte de una diapositiva (o nada, para toda la diapositiva), luego **Insertar → Comentar** (Ctrl+Alt+M, o **Comentar** en un clic derecho), escríbelo y pulsa **Comentar** (o Ctrl+Intro). Aparece una pequeña marca en la esquina superior derecha de la parte (solo en el editor: nunca en la presentación, en la página propia de la presentación ni en sus archivos); haz clic en ella para leer el comentario.

**Comentarios** en el panel lateral (la burbuja de diálogo después de **Tema**, con cuántos hay abiertos) enumera los comentarios de todas las diapositivas en orden, cada uno bajo la parte a la que pertenece: haz clic en uno para ir a su diapositiva y elegir su parte. Cada uno tiene **Respuesta**, **Resolver** (la marca de verificación) y, en su menú **Más** (⋯), **Editar** y **Eliminar**; **Mostrar comentarios resueltos** devuelve los resueltos, con **Reabrir**.

Los comentarios se guardan con las diapositivas (**Guardar**); si se elimina una parte, sus comentarios se quedan en su diapositiva.

Los agentes también leen los comentarios y la parte a la que pertenece cada uno. **Resolver con IA**, en un comentario o en la parte superior de los comentarios para todos ellos, hace que un agente haga los cambios que piden, responda a cada uno y lo resuelva ([Resolver comentarios con IA](#resolve-comments-with-ai)); sus respuestas aparecen como **Agente**. En el archivo de PowerPoint los comentarios abiertos son los propios de PowerPoint, con sus respuestas y todo.

### Formato, Animar, Diapositiva y Tema

Las cuatro pestañas del panel lateral:

- **Formato**: la parte elegida. Su nombre, **Bloquearlo en su lugar**, **Eliminar** y **Preguntar al agente sobre esto**.
  - para el texto, su **Fuente**, **Tamaño**, color, dónde se coloca **Arriba y abajo**, su **Interlineado** (y el espacio después de un párrafo), el espacio **Dentro**, y **Texto más pequeño cuando no cabe**; su **Rellenar** (un color, ninguno, o un degradado hacia otro), **Borde** (color, grosor, guiones, esquinas) y **Sombra**; el tipo de una forma;
  - el **Ajustar** de una imagen (**Rellenar**, **Completa** o **Estirar**), **Recortar**, **Forma**, **Fotograma**, esquinas, volteos, borde, descripción y **Colores**, con **Editar imagen** y **Cambiarla con IA**;
  - el color, el grosor y el estilo de una línea y lo que **Empieza con** y **Termina con** (una flecha o un punto); las filas, columnas, fila de encabezado, filas sombreadas, colores y celdas combinadas de una tabla;
  - el **Tipo** de un gráfico (columnas, barras, líneas, área, circular o anillo), título, leyenda, valores, apilado, cuadrícula y sus **Datos**, una fila por etiqueta y una columna por serie, con **Crear un gráfico con esto** (cualquier tipo de gráfico con sus números, dibujado con código que escribe un agente, en su lugar) y, para un gráfico de una hoja de cálculo, **Actualizar desde la hoja de cálculo**;
  - el color y el grosor de línea de un icono; el LaTeX de una ecuación; la dirección de un video y cómo se reproduce; el texto y los colores de un código QR; los ajustes propios de una parte interactiva ([Partes interactivas](#interactive-parts)); el **Desagrupar** de un grupo.
  - En una presentación web, el texto también tiene un **Efecto de texto**, los rellenos **Vidrio esmerilado**, y cada parte **Cuando el puntero está sobre él** ([Efectos para la web](#effects-for-the-web)). Cada selector de color tiene los colores del tema, **Otro color** y, donde el navegador lo tiene (Chrome y Edge), **Tomar un color de la pantalla**.
  - Luego **Posición y tamaño** (en píxeles de la diapositiva, 1280 de ancho; una parte dentro de un grupo muestra dónde está en la diapositiva, y una posición o un giro que escribas allí la mueve en la diapositiva), el giro y lo transparente que es
    - **En la diapositiva** (a un borde o al centro) y el orden de delante hacia atrás, y un **Enlace** (una dirección, o #3 para la diapositiva 3).
  - Con varias partes elegidas: **Agruparlos**, alinearlas, distribuirlas de forma uniforme o eliminarlas.
- **Animar**: **Animar todas las diapositivas**, en la parte superior, anima toda la presentación de una vez ([Ideas de diseño y otras ayudas para diapositivas](#design-ideas-and-other-helpers-for-slides)).
  - Elige una parte y luego un efecto en **Entra** (**Aparecer**, **Desvanecer**, **Volar**, **Flotar**, **Zoom**, **Barrido**, **Rebotar**), **Destaca** (**Pulso**, **Girar**, **Expandir**, **Sacudir**) o **Sale**; una presentación web tiene más, y animaciones que empiezan al hacer clic en una parte ([Efectos para la web](#effects-for-the-web)).
  - **En orden** enumera las animaciones de la diapositiva con el clic en que empieza cada una;
  - abre una para cambiar su efecto, el lado **De** el que entra o **Para** el que sale, cuándo **Empieza** (**Al hacer clic**, **Con la anterior** o **Después de la anterior**), cuánto dura y cuánto espera antes, y para el texto **Un párrafo a la vez**.
  - Las flechas la mueven antes o después; **Reproducir** muestra la diapositiva tal como se reproducirá. Un grupo se anima como una sola parte.
- **Diapositiva**: su **Fondo** (el del tema, un color, un color que se degrada en otro, o **Una imagen**, oscurecida detrás del texto, o una hecha para ella con **Crear con IA**; en una presentación web también un **Fondo animado** o **Un video de fondo**), y **Usar en todas las diapositivas**.
  - su **Transición** al entrar (**Desvanecer**, **Entrar empujando**, **Barrido**, **Portada**, **Zoom**, **Dividir** o **Transformar**, y en una presentación web **Cubo**, **Voltear**, **Disolver**, **Círculo**, **Persianas** y **Glitch**; desde qué lado, cuánto dura), si **Sigue** **Al hacer clic** o **Por sí solo** tras unos segundos, y **Usar en todas las diapositivas**;
  - su **Narración** ([Narrar, ensayar y grabar una presentación](#narrate-rehearse-and-record-a-slideshow)); **Omitir esta diapositiva**; y el **Pie de página**.
  - **Transformar** desliza lo que esta diapositiva comparte con la anterior desde donde estaba hasta donde está, creciendo, girando y cambiando de color por el camino, mientras el resto se desvanece: duplica una diapositiva, mueve, cambia de tamaño, gira o cambia de color sus partes, y dale a la copia **Transformar**.
  - Las partes coinciden cuando una se copió de la otra, o por su nombre, su texto o su imagen.
- **Tema**: un aspecto **Lista para usar**, uno de **Mis temas**, o los **Colores** propios de la presentación (fondo, texto, títulos, texto discreto, acento, sobre el acento, relleno suave y seis para gráficos) y **Fuentes** para los títulos y el cuerpo; un **Logotipo**; la **Forma de la diapositiva**.
  - y **Hecho para** (**La web** o **PowerPoint**: [Diapositivas para la web o para PowerPoint](#slides-for-the-web-or-for-powerpoint)), con, en una presentación web, **Barra de progreso en la presentación**. Las partes coloreadas con los colores del tema cambian con él.

### Presentar

**Presentar** inicia la presentación desde la diapositiva en la que estás, a pantalla completa; su flecha tiene **Desde el principio**, **Desde esta diapositiva** y **Vista del presentador, con notas** (también en el menú **Diapositiva**), y **Reproducir la narración**, **Ensayar con el entrenador** y **Grabar un video** (también en **Diapositiva → Más formas de presentar**: consulta [Narrar, ensayar y grabar una presentación](#narrate-rehearse-and-record-a-slideshow)). En la presentación:

- un clic, →, ↓, Espacio, N o Page Down avanza (la siguiente animación y luego la siguiente diapositiva); ←, ↑, Retroceso o Page Up retrocede; en una pantalla táctil, desliza o toca.
- el número de una diapositiva y Enter te llevan a ella; Inicio y Fin van a la primera y a la última.
- **B** (o .) pone la pantalla en negro y **W** (o ,) en blanco (otra vez para volver); **G** muestra todas las diapositivas, para saltar a una.
- **L** convierte el puntero en un puntero láser; **P** es un lápiz para dibujar sobre la diapositiva, en uno de varios colores, y **E** borra lo que dibujó (los dibujos desaparecen al cambiar de diapositiva); **C** muestra subtítulos en vivo de lo que dices en la parte inferior de la diapositiva, donde el navegador convierte la voz en palabras (Chrome y Edge lo hacen).
- **V** te muestra, desde tu cámara, en una burbuja redonda sobre las diapositivas: arrástrala donde quieras, hazla **Más pequeño** o **Más grande**, hazle efecto espejo o no, y V otra vez la oculta (este navegador recuerda dónde estaba); **K** pausa y reproduce una narración ([Narrar, ensayar y grabar una presentación](#narrate-rehearse-and-record-a-slideshow)).
- un video se reproduce al hacer clic en él; el código personalizado, las páginas web y el 3D se ejecutan, y los cuestionarios reciben tus respuestas ([Partes interactivas](#interactive-parts)).
- los controles de la parte inferior izquierda aparecen al mover el puntero, con botones para el láser, el lápiz y los subtítulos, **Tu cámara (V)**, **Control remoto desde el teléfono** (tu teléfono como control remoto: [Narrar, ensayar y grabar una presentación](#narrate-rehearse-and-record-a-slideshow)) y, en una presentación narrada, **Pausar la narración (K)**; Esc la termina (o antes guarda el láser o el lápiz).

La **Vista del presentador** muestra la diapositiva, la siguiente (o que viene más en esta), las notas del orador (más grandes o más pequeñas con − y +), un cronómetro que puedes pausar y reiniciar, la hora, y **Atrás** y **Siguiente**; su diapositiva también tiene los controles de la presentación, tu cámara y el control remoto desde el teléfono.

**Abrir la ventana del público** abre la presentación en una ventana propia: arrástrala a la otra pantalla o al proyector y haz doble clic para ponerla a pantalla completa. Sigue a la vista del presentador, y la vista del presentador la sigue a ella; el láser, el lápiz, los subtítulos y una pantalla negra o blanca se ven también en ella, y muestra tu cámara si la activas allí.

Las diapositivas también se presentan desde su propia dirección en un teléfono o desde un enlace publicado, y la exportación como **Página web** las reproduce en cualquier navegador ([Diapositivas para la web o para PowerPoint](#slides-for-the-web-or-for-powerpoint)); sus ecuaciones se dibujan en todas partes, incluso sin internet.

## Diapositivas para la web o para PowerPoint

Una presentación se hace para la web o para PowerPoint. Hecha para la web, tiene todo lo que tiene PowerPoint y además lo que solo hace un navegador: [partes interactivas](#interactive-parts) (código que se ejecuta, páginas web, cuestionarios y 3D) y [efectos](#effects-for-the-web) (animaciones que inicia un clic en una parte, palabras que llegan una a una, transiciones de cubo y glitch, fondos animados).

Hecha para PowerPoint, se limita a lo que tiene PowerPoint, así que su archivo de PowerPoint se abre igual en PowerPoint, Keynote y Presentaciones de Google. Una presentación nueva se hace para la web; una presentación abierta desde un archivo de PowerPoint se hace para PowerPoint.

- **Tema → Hecho para**: **La web** (todo: código personalizado, cuestionarios, 3D, los efectos de la web) o **PowerPoint** (solo lo que tiene PowerPoint). **Herramientas → Compatible con PowerPoint**, con una marca, hace lo mismo.
- Hacer una presentación compatible con PowerPoint pregunta primero
  - **¿Hacerla compatible con PowerPoint?**, con lo que PowerPoint no puede conservar y en qué se convierte, diapositiva por diapositiva (“El código personalizado se convierte en su imagen”, “Un cuestionario se convierte en cuadros de texto, con su respuesta en las notas del orador”, “Un efecto se convierte en el más parecido de los de PowerPoint”, “El fondo animado se omite”…), o “No cambia nada.” **Hacerla compatible** lo hace, y Deshacer los devuelve
  - **Hecho para → La web** más tarde vuelve a dar el formato web, sin ellos.
  - Mientras una presentación es compatible con PowerPoint, no se ofrecen las partes ni los efectos del formato web, salvo en **Insertar → Interactivo**, que pregunta primero, **¿Usar el formato web?**: la presentación deja de ser compatible con PowerPoint en cuanto se inserta la parte. **Insertar → Código** funciona en ambos.
- **Una presentación web guardada como PowerPoint** (**Exportar → PowerPoint (.pptx)**): solo cambia el archivo.
  - Una parte en vivo se convierte en una imagen de ella en ejecución (tomada por el navegador de la app: [Configuración → Navegador](/settings?s=browser)) o, si no, en su propia imagen.
  - Un cuestionario se convierte en cuadros de texto con su respuesta en las notas del orador, y una puntuación del cuestionario en palabras. El código se convierte en palabras de colores, y un video detrás de una diapositiva en un video al fondo.
  - Cada efecto y transición se convierte en el más parecido de los propios de PowerPoint (un cubo se vuelve Empujar, una máquina de escribir se vuelve Aparecer).
  - Los fondos animados, los efectos de texto, el vidrio esmerilado, los efectos del puntero y la barra de progreso se omiten. Una nota después de la descarga dice qué cambió (“Hecha para PowerPoint: …”). Una parte en vivo sin ninguna imagen se omite del archivo.
- **La presentación como página web** (**Exportar → Página web (.html)**): un archivo pequeño que se presenta solo en cualquier navegador, con sus fuentes, imágenes, modelos 3D y videos de tu dispositivo dentro (hasta 40 MB cada uno; uno más grande muestra su imagen fija).
  - Funciona sin internet salvo el 3D (que carga su código desde la web), las páginas web en las diapositivas, los videos de YouTube y Vimeo, y lo que cargue el código personalizado.
  - No reproduce la narración. Los agentes también la entregan (“envíame la presentación como una página web”).

## Partes interactivas

Una presentación web puede contener partes que hacen algo, desde **Insertar → Interactivo** (**Código personalizado**, **Página web**, **Cuestionario**, **Puntuación del cuestionario** y **3D**) y **Insertar → Código**. Cada una tiene su configuración en la pestaña **Formato** del panel lateral:

- **Código** (también en una presentación para PowerPoint): código mostrado con colores, como en un editor: su **Idioma** (Python, JavaScript, SQL y muchos más, o **Texto sin formato**), **Colores** (**Oscuro**, **Claro** o **El de la presentación**), **Tamaño**, **Números de línea** y **Líneas resaltadas** (“2-4,7”: destacan, el resto se atenúa). En PowerPoint, palabras de colores.
- **Código personalizado**: una pequeña página web propia (HTML, con su CSS y JavaScript), que se ejecuta en un marco que no accede a nada más; los colores y las fuentes de la presentación son sus variables CSS.
  - Empieza con una **Lista para usar** (**Un botón que cuenta**, **Una cuenta regresiva**, **Pelotas que rebotan**, **Barras que crecen**), escríbela en el panel, o **Pedir a un agente que lo escriba**.
  - **Recibe clics en la presentación** le da los clics y las teclas allí (si no, un clic sobre él pasa a lo que sigue); **Su imagen** se muestra donde no puede ejecutarse (en PowerPoint, en papel) y hasta que arranca. Puede cargar bibliotecas desde jsDelivr, unpkg o cdnjs.
  - Un gráfico hecho en una presentación web también llega como uno de estos, en movimiento y respondiendo al puntero ([Crear imágenes, dibujos, gráficos y videos con IA](#make-pictures-drawings-plots-and-videos-with-ai)).
- **Página web** (**Una página web**: una dirección, o el código para insertar que da un sitio, y luego **Añadirlo**): un sitio en la diapositiva, que recibe clics en la presentación; los de YouTube y Vimeo se convierten en sus reproductores.
  - Solo aparecen los sitios que permiten que otros los muestren en un marco (algunos que requieren que hayas iniciado sesión en ellos pueden no funcionar), y se rechazan las direcciones de esta computadora o de tu red. Tiene **Esquinas** y **Su imagen**.
- **Cuestionario**: una **Pregunta** y sus opciones (hasta 8; **Una opción** añade una), cada una con lo que **Se dice al elegirla**.
  - Marca la correcta, o con **Varias son correctas** las correctas (las personas entonces pulsan **Comprobar las respuestas**), o ninguna para una encuesta (se muestra lo que la gente elige y nada se puntúa); **Se dice después de responder** se muestra una vez respondida.
  - Su aspecto: **Opciones** en una columna o de dos en dos, la fuente, el tamaño y los colores. En la presentación, una elección se muestra como correcta o incorrecta al instante.
- **Puntuación del cuestionario**: palabras con la puntuación hasta el momento, de los cuestionarios de la presentación respondidos en ella: {right}, {total} y {percent} se convierten en los números (“Acertaste {right} de {total}”).
- **3D**:
  - una forma (**Cubo**, **Bola**, **Anillo**, **Nudo**, **Cono**, **Cilindro**, **Gema** o **Palabras** tuyas) o un modelo tuyo (un archivo .glb, o un .gltf elegido con sus archivos, de hasta 12 MB, de una app 3D o de un sitio de modelos gratuitos), su **Material** (**Propio** para un modelo, **Mate**, **Brillante**, **Metal**, **Vidrio**, **Estructura alámbrica** o **Dibujo animado**)
  - **Color**, **Iluminación** (**Luces de estudio**, **Luz suave**, **Luz dramática** o **Luces de neón**) y lo que hay **Detrás**
  - en **Giro**, **Por sí solo** (grados por segundo), **Quien lo vea puede girarlo y hacer zoom**, **Visto desde** y **Qué tan cerca**.

El código personalizado, las páginas web y el 3D se ejecutan en la presentación, la vista del presentador, la ventana del público y la propia página web de la presentación. En el editor muestran su imagen: elige una y pulsa **Ejecutar** debajo de ella (o **Formato → Ejecutarlo aquí**) para probarla ahí, y **Detener**.

En PowerPoint, en papel y en las imágenes de las diapositivas también muestran su imagen. El 3D carga su código desde jsDelivr, así que necesita internet; la presentación de una sesión confidencial no carga nada de la web, así que allí el código personalizado que no necesita nada más se ejecuta, pero las páginas web y el 3D no.

## Efectos para la web

Una presentación web tiene más efectos que los de PowerPoint (una presentación hecha para PowerPoint no los ofrece):

- Pestaña **Animar**: más efectos, después de los de PowerPoint: de entrada, **Desenfoque**, **Elevar**, **Caer**, **Voltear**, **Balancear**, **Entrar rodando**, **Aparecer de golpe**, **Máquina de escribir** y **Contar hacia arriba** (para palabras), y **Dibujar las líneas** (líneas, formas e iconos).
  - de énfasis, **Resplandor**, **Menear**, **Latido**, **Vaivén de gelatina**, **Destello**, **Subir y bajar** y **Explosión de confeti**; de salida, **Desenfoque**, **Caer**, **Voltear**, **Entrar rodando** y **Aparecer de golpe**. Una animación también tiene:
  - **Empieza** → **Al hacer clic en una parte**: elige **La parte** en la lista, o **Elígela en la diapositiva** (Esc lo detiene). En la presentación, cada clic en esa parte la reproduce de nuevo, aparte de los clics propios de la diapositiva, y una parte que entra de este modo permanece oculta hasta entonces.
  - **Se mueve**: **Con suavidad**, **Con efecto resorte**, **Con rebote**, **De forma constante** o **Con viveza**.
  - **Palabras** (cuadros de texto y formas): **Todo a la vez**, **Palabra por palabra** o **Letra por letra**.
  - **Seguir** (un efecto de énfasis): continúa sin parar (∞ en la lista).
- Pestaña **Diapositiva**: las transiciones **Cubo**, **Voltear**, **Disolver**, **Círculo**, **Persianas** y **Glitch**.
  - un **Fondo animado** (**Aurora boreal**, **Partículas a la deriva**, **Cielo estrellado**, **Ondas**, **Malla de colores**, **Cuadrícula animada** o **Luces suaves**, en los colores del tema, en movimiento en la presentación y fijo aquí, más lento donde tu dispositivo pide menos movimiento);
  - y **Un video de fondo** (**Desde este dispositivo** o **Una de esta presentación**), reproducido sin sonido, una y otra vez, detrás de la diapositiva (**Más oscuro** lo atenúa).
- Pestaña **Formato**: un **Efecto de texto** para palabras (**Degradado de color**, **Resplandor**, **Letras con contorno**, **Neón** o **Sombra larga**), **Vidrio esmerilado** para un relleno (lo que hay debajo de la parte se ve a través, desenfocado), y **Cuando el puntero está sobre él** para cualquier parte (**Sube**, **Crece**, **Brilla** o **Se inclina hacia él**, en la presentación en una computadora).
- Pestaña **Tema**: **Barra de progreso en la presentación**, una línea fina en la parte superior con el color de acento.

Un archivo de PowerPoint recibe en su lugar el más parecido de los suyos ([Diapositivas para la web o para PowerPoint](#slides-for-the-web-or-for-powerpoint)).

## Ideas de diseño y otras ayudas para las diapositivas

- **Ideas de diseño** (la bombilla de la barra de herramientas, o **Diapositiva → Ideas de diseño**): tres formas de organizar la diapositiva en la que estás, hechas con sus propias palabras, imágenes y números (nada inventado, nada omitido), en lugar del panel lateral.
  - Son las que se ajustan a lo que contiene: **Imagen de fondo**, **Número grande**, **Mitad y mitad**, **Tarjetas**, **Pasos**, **Una sola afirmación**, **Banda lateral**, **En columnas**, **Cuadrícula de imágenes**, **Primero el gráfico**, **Presupuesto**, **Página de revista** o **Centrado**.
  - Haz clic en una para ponerla en la diapositiva (“En la diapositiva” la marca, y Deshacer la quita); **Más ideas** dibuja otras. El [modelo auxiliar](/settings?s=models&find=Helper%20model) las dibuja (“Por Claude” cuando la app lo elige).
- **Reescribir** (primero en la barra de herramientas de texto, con un cuadro de texto o una forma seleccionados): las palabras elegidas (o todas) **Más corto**, **Más largo**, **Más sencillo**, **Más formal**, **Más amistoso**, con **Corregir ortografía y gramática**, **Traducir a** (doce idiomas, u **Otro idioma**) o **Indica cómo reescribirlo**, por el modelo auxiliar, con el mismo aspecto.
  - Deshacer lo revierte. Los documentos también lo tienen.
- **Animar todas las diapositivas** (en la parte superior de la pestaña **Animar**):
  - **Sutil** (las cosas aparecen con un fundido, tranquilo y rápido)
  - **Animado** (las cosas suben y se deslizan, las líneas se dibujan, los números cuentan hacia arriba) o **Llamativo** (las cosas caen, aparecen de golpe y se voltean, y las diapositivas giran como un cubo; en una presentación hecha para PowerPoint, hacen zoom), en lugar de las animaciones que tienen las diapositivas, con el título de cada diapositiva primero
  - una pequeña vista previa la reproduce (**Reproducir de nuevo**). **Quitar todas las animaciones** elimina las animaciones y las transiciones. Deshacer devuelve cualquiera de las dos.
- **Revisar la accesibilidad** (**Herramientas**):
  - el panel **Revisión de accesibilidad** enumera lo que puede impedir que alguien vea, lea o siga las diapositivas, diapositiva por diapositiva, y se mantiene al día mientras las cambias: una diapositiva sin título (**Convertirlo en el título**, cuando una de sus líneas podría serlo)
  - un título que se lee después de otras palabras (**Leer el título primero**)
  - una imagen sin descripción (**Describir con IA**: el modelo que describe las imágenes que conservas escribe una, en el idioma de la diapositiva)
  - palabras que destacan muy poco sobre lo que hay detrás (**Usar un color que destaque**, o sobre la imagen de fondo de la diapositiva, **Oscurecer la imagen y aclarar las palabras**)
  - palabras de menos de 18 px (**Ponerlas a 18 px**)
  - un video que empieza solo con su sonido (**Reproducirlo sin sonido**) y una tabla sin fila de encabezado (**Añadir una fila de encabezado**).
  - **Ir a** elige la parte; cuando se pueden corregir varias, un botón corrige todo lo que puede (**Corregir las 3 posibles**). Las diapositivas omitidas no se revisan.
- **Traducir las diapositivas** (**Herramientas**): elige un idioma, u **Otro idioma** (escríbelo y luego **Preguntar al agente**), y se abre el panel **Preguntar** con la petición escrita para todas las diapositivas (sus palabras, gráficos, cuestionarios y notas del orador, con el diseño conservado). Envíala, y el agente las traduce mientras lo ves.

## Narrar, ensayar y grabar una presentación

- **Narración** (en la pestaña **Diapositiva**): una voz para la diapositiva. **Grabar** lee tus notas del orador mientras hablas (un medidor muestra que te escucha; después, **Otra vez** o **Conservar**).
  - **Crear con IA** hace que un modelo de voz lea las notas (o el texto de la diapositiva, si no hay notas) a través de OpenRouter, con una voz que eliges o describes, y muestra el precio antes; **Narrar todas las diapositivas con IA** lo hace con todas a la vez.
  - La narración se reproduce ahí mismo, y la papelera la quita. El modelo de voz es el de [Configuración → Imágenes, video y audio](/settings?s=images&find=Voice%20and%20sound%20model); si no tienes una clave de OpenRouter, el cuadro de diálogo te pide una.
- **Reproducir la narración** (la flecha de **Presentar**, o **Diapositiva → Más formas de presentar**): la presentación desde el principio, con la narración de cada diapositiva sonando al llegar a ella, sus animaciones repartidas a lo largo de ella, y la siguiente diapositiva apareciendo cuando termina (una diapositiva sin narración espera a que tú avances).
  - **K** la pausa y la reanuda. Un archivo de PowerPoint conserva la narración de cada diapositiva, que suena al llegar a ella.
- **Ensayar con el entrenador**: da la charla como lo harías normalmente, con **El tiempo al que apuntar** si quieres.
  - El entrenador mide el tiempo de cada diapositiva y, donde el navegador convierte la voz en texto (Chrome, Edge y Safari lo hacen), muestra tu ritmo en palabras por minuto con un aviso discreto cuando vas rápido o lento, cuenta tus muletillas (conoce las del inglés, chino, griego, español, francés y alemán) y avisa cuando estás leyendo la diapositiva en voz alta.
  - Después, **Cómo fue el ensayo**: tu tiempo frente al objetivo, tu ritmo, tus muletillas, las diapositivas que leíste en voz alta, en las que fuiste demasiado rápido o te detuviste de más, y el tiempo de cada diapositiva. **Usar estos tiempos** hace que cada diapositiva avance sola después del tiempo ensayado.
- **Grabar un video** (en una computadora): la presentación a pantalla completa, grabada mientras la presentas, con tu voz, tu cámara en una burbuja redonda y, si quieres, la narración.
  - El navegador pregunta qué compartir (elige esta pestaña), una cuenta regresiva lo inicia, y **Pausar** y **Detener** están en la parte superior. Después, **Guardar el video** o **Descargar** (MP4 si el navegador puede; si no, WebM).
- **Tu cámara** (**V**, o **Tu cámara (V)** en los controles): tú, en una burbuja redonda sobre las diapositivas, en la presentación, en la vista del presentador o en la ventana del público ([Presentar](#present)).
- **Control remoto desde el teléfono** (en los controles de la presentación y del presentador): un código QR para tu teléfono, que abre el control remoto cuando ya tiene la sesión iniciada en la app: **Atrás** y **Siguiente** (con la imagen de la siguiente diapositiva), **Ir a una diapositiva**, **Pantalla negra**, tus notas (**Notas más pequeñas**, **Notas más grandes**) y un cronómetro.
  - El teléfono debe poder llegar a la dirección de la app: una que él pueda abrir, no la de esta computadora (localhost).

Las narraciones se guardan con la presentación (hasta 40 MB cada una). La página web propia de la presentación no las reproduce, y la narración de un archivo de PowerPoint no se importa al abrirlo.

## Documentos

Los documentos se guardan como las páginas, con versiones, una imagen entre los archivos del proyecto y una dirección propia. Los escribes y los editas como en Word o Google Docs, en una página del tamaño de su papel, y los guardas como archivos de Word, OpenDocument, PDF, Markdown, EPUB, texto sin formato o página web.

![Un documento en el editor: el contorno a la izquierda, la página en el centro y la barra de herramientas encima](images/library-doc.webp)

- **Crear uno**:
  - pídeselo a un agente («escríbeme una carta de presentación para este anuncio de empleo», «convierte mis notas en un informe de dos páginas»)
  - **Nueva** en los **Archivos** de un proyecto, luego **Documento** ([o Nuevo documento desde el cuadro de búsqueda](/?new=doc)), para empezar:
    - en blanco.
    - Desde un archivo tuyo con **Abrir un archivo de Word, PDF o texto** (un PDF entra como sus palabras: su título, encabezados, párrafos y listas, sin sus imágenes; un PDF escaneado no tiene palabras que traer). Los títulos grandes conservan su estilo aunque coincidan en una línea con texto más pequeño de la columna contigua.
    - Desde uno de los tipos que un agente hace bien (un currículum, un acta de reunión, una propuesta de subvención: [Creado con IA a partir de un tipo](#made-with-ai-from-a-kind)).
- **Los menús**, sobre la página:
  - **Editar** (**Deshacer**, **Rehacer**, **Cortar**, **Copiar**, **Pegar**, **Pegar sin formato**, **Seleccionar todo**, **Buscar** y **Buscar y reemplazar**)
  - **Ver** (**Contorno**, **Comentarios**, **Mostrar comentarios resueltos**, **Editar o sugerir**, **Zoom** del 50 % al 200 % o **Ajustar al ancho**, **Revisar ortografía**, **Sugerir mientras escribo**, **Preguntar sobre este documento** y **Mostrar el conteo de palabras al escribir**), **Insertar**
  - **Formato** y **Herramientas** (**Conteo de palabras**, **Atajos de teclado**, **Dictado por voz**, **Leer en voz alta**, **Revisar**, **Cambiar el tono**, **Traducir el documento**, **Preguntar sobre este documento**, **Aceptar todas las sugerencias**, **Rechazar todas las sugerencias**, **Comparar con una versión**, **Copiar formato** e **Imprimir**).
  - La lupa al final de los menús, o Alt+/, es **Buscar en los menús**: escribe lo que quieres («conteo de palabras», «combinar») y pulsa Enter. En un teléfono, y en una ventana estrecha, los menús están detrás de un solo botón.
- **La barra de herramientas** tiene lo que más usas: **Deshacer** y **Rehacer**; el estilo del párrafo (**Texto normal**, **Título**, **Subtítulo**, **Título 1** a **Título 4**, **Presupuesto**, **Código** o **Recuadro**); la fuente y su tamaño; **Negrita**, **Cursiva** y **Subrayado**; **Color del texto** y **Resaltar**.
  - **Enlace** (Ctrl+K); **Comentar**; **Escribir con IA** (la chispa); **Reescribir**; **Copiar formato**; **Alineación**; **Viñetas**, **Números** y **Lista de tareas**; y **Tabla**, mientras estás en una. En un teléfono se desplaza hacia los lados.
- **Reescribir** (con algunas palabras seleccionadas) hace que el [modelo auxiliar](/settings?s=models&find=Helper%20model) las reescriba: **Más corto**, **Más largo**, **Más sencillo**, **Más formal**, **Más amistoso**, **Corregir ortografía y gramática**, **Traducir a** (doce idiomas, u **Otro idioma**) o **Indica cómo reescribirlo** («hazlo más emocionante»).
  - Las palabras nuevas conservan el aspecto de las anteriores, y Deshacer las devuelve; mientras sugieres cambios, es una sugerencia. A su lado, la chispa (**Escribir con IA**) explica las palabras seleccionadas, las resume o las convierte en una tabla (consulta [Escribir con IA](#write-with-ai)).
- **Insertar**:
  - **Sección creada con IA** (un agente escribe uno de los tipos de sección que conoce, como un resumen ejecutivo: [Creado con IA a partir de un tipo](#made-with-ai-from-a-kind)), **Escribir con IA** (el modelo auxiliar escribe donde está el cursor: [Escribir con IA](#write-with-ai))
  - **Imagen** (**Una imagen de este dispositivo**, **Una imagen de la web**, **Fotos libres**, **Una imagen creada con IA**, **Un dibujo (SVG)** o **Un gráfico**: consulta [Crea imágenes, dibujos, gráficos y videos con IA](#make-pictures-drawings-plots-and-videos-with-ai))
  - **Firma** (una de tus firmas guardadas, o una que dibujas allí mismo: consulta [Firmas](#signatures)), **Tabla** (elige su tamaño), **Enlace**, **Comentar**, **Ecuación** (en su propia línea, o **Matemáticas dentro del texto**), **Caracteres especiales** (emoji y símbolos, que se buscan por nombre)
  - **Recuadro** (un cuadro con color y un emoji: haz clic en el emoji para cambiarlo, y elige su color en **Formato → Recuadro**)
  - **Referencias** (**Nota al pie**: [Notas al pie](#footnotes); **Cita** y **Bibliografía**: [Citas y bibliografía](#citations-and-a-bibliography); **Leyenda**, **Referencia cruzada** y **Marcador**: [Leyendas, referencias cruzadas y marcadores](#captions-cross-references-and-bookmarks); y **Tabla de contenido**, hecha a partir de los encabezados y siempre actualizada: haz clic en una línea para ir a su encabezado)
  - **Una línea o un salto de página** (**Una línea horizontal** o **Un salto de página**), **Fecha de hoy**, **Encabezado y pie de página** y **Números de página**.
  - Con el cursor en una celda de una tabla, una imagen, una tabla o una línea va justo después de la tabla.
- **Escribe «/»** al inicio de una línea, o después de un espacio, para ver una lista corta de lo que puedes poner ahí:
  - **Escribir con IA**, encabezados, listas, una lista de tareas, una cita, código, un recuadro, una tabla, una imagen, una **Imagen creada con IA**, un **Dibujo (SVG)**, un **Gráfico**, una firma, una ecuación, una línea horizontal, un salto de página, una tabla de contenido o la fecha de hoy.
  - Sigue escribiendo para acotarla («/tab»), luego Enter (las teclas de flecha se mueven por ella, ← y → entre sus dos columnas); Esc o un espacio la cierra.
- **Formato**:
  - **Texto** (también **Tachado**, **Superíndice**, **Subíndice**, **Código**, y **MAYÚSCULAS**, **minúsculas**, **Tipo Título** o **Tipo oración**), **Estilos de párrafo**, **Alineación y sangría**, **Espaciado de líneas y párrafos** (**Simple**, **1,15**, **1,5** o **Doble**, con la opción de añadir o quitar el espacio antes y después de un párrafo, y **Espaciado personalizado**), **Viñetas y numeración**
  - **Tabla** mientras estás en una, **Estilo de cita** (**APA (7.ª edición)**, **MLA (9.ª edición)**, **Chicago (autor-fecha)** o **IEEE**), **Copiar formato**, **Borrar el formato** y **Configurar página**.
  - **Estilos de párrafo** también tiene **Actualizar “Título 1” para que coincida** (con el estilo del párrafo donde está el cursor), **Cambiar los estilos** y **Restablecer los estilos** ([Estilos de párrafo](#paragraph-styles)).
- **Buscar y reemplazar** (Ctrl+F, o Ctrl+H para reemplazar): cada coincidencia se marca en la página y aquella en la que estás destaca; **Coincidir mayúsculas y minúsculas**, **Palabras completas** y **Expresión regular** acotan la búsqueda. **Reemplazar** cambia la coincidencia en la que estás, **Reemplazar todo** cambia todas, también en las tablas, y Ctrl+Z lo deshace de una vez.
- **Copiar formato** (el rodillo de pintura): haz clic en él, luego selecciona algunas palabras, y toman el aspecto de las palabras donde estaba el cursor, y el estilo de su párrafo. Haz doble clic para mantenerlo activo para más palabras, hasta que pulses Esc.
- **Clic derecho** en cualquier parte de la página para ver un menú con lo que puedes hacer donde apuntas (la tecla de menú o Shift+F10 lo abre en el cursor; en un teléfono, mantén el dedo sobre una palabra: se selecciona y se abre el menú).
  - Sobre palabras tiene **Cortar**, **Copiar**, **Pegar**, **Pegar sin formato**, **Seleccionar todo**, **Enlace**, **Comentar**, **Escribir con IA**, **Estilos de párrafo** y **Borrar el formato**, y con palabras seleccionadas también **Negrita**, **Cursiva**, **Subrayado**, **Cambiar mayúsculas y minúsculas**, **Copiar formato**, **Reescribir con IA** y **Preguntar al agente sobre esto**.
  - Sobre un enlace: **Abrir enlace**, **Copiar enlace**, **Editar enlace** y **Quitar enlace**. En una tabla: sus filas, columnas y celdas, contando las que seleccionaste («Insertar 2 filas arriba», «Eliminar 3 columnas»), con las demás acciones en **Texto**.
  - Sobre una imagen: **Cortar**, **Copiar**, **Eliminar**, su alineación, **Leyenda**, **Descripción (texto alternativo)**, **Editar imagen**, **Reemplazar imagen**, **Cambiar con IA** y **Preguntar al agente sobre esto**.
  - Sobre palabras que tienen un comentario: **Respuesta**, **Resolver**, **Editar el comentario**, **Resolver con IA** y **Eliminar el comentario**; sobre una sugerencia: **Aceptar la sugerencia** y **Rechazar la sugerencia**; sobre una nota al pie, una cita, una referencia cruzada o una ecuación: **Editar** y **Eliminar**. Una versión anterior tiene **Copiar**, **Seleccionar todo** y **Buscar**.
  - El cursor va donde haces clic, salvo que hagas clic dentro de las palabras ya seleccionadas, que entonces siguen seleccionadas. Shift+clic derecho muestra en cambio el menú propio del navegador, con sus sugerencias de ortografía (la última fila del nuestro lo indica mientras **Ver → Revisar ortografía** está activado).
  - Todo esto también está en los menús de arriba.
- **Al escribir**, el documento ordena lo que escribes, como hace Google Docs:
  - Una dirección web seguida de un espacio o Enter se convierte en un enlace.
  - " y ' se convierten en comillas tipográficas; -- en un guion corto y --- en un guion largo; (c), (r) y (tm) en sus símbolos; -> y <- en flechas; ... en puntos suspensivos; y 1/2, 1/4 y 3/4 en sus fracciones cuando termina la palabra.
  - Ctrl+Z justo después de uno deshace solo ese cambio. No toca el código, los enlaces ni las ecuaciones, y no hace nada mientras sugieres cambios.
  - **Herramientas → Enlaces automáticos** y **Herramientas → Comillas y símbolos tipográficos** los desactivan (se guardan en esta computadora o teléfono).
  - Una dirección web pegada sobre palabras que seleccionaste las convierte en un enlace a ella.
- **Arrastrar palabras**: selecciona algunas palabras y arrástralas para moverlas; mantén pulsada Ctrl (⌥ en un Mac) para copiarlas en cambio. Si las sueltas sobre sí mismas, no cambia nada, y Ctrl+Z deshace un movimiento en un solo paso.
  - **Editar → Pegar** trae una imagen que copiaste, igual que Ctrl+V; un archivo que no es una imagen soltado en la página indica qué tipos acepta un documento.
- **El asa junto a un bloque** (⋮⋮, aparece al apuntarla): arrástrala para mover el bloque, o haz clic en ella para ver **Convertir en**, **Duplicar**, **Eliminar**, **Subir**, **Bajar**, **Comentar** y, en un encabezado, **Copiar enlace a este encabezado** (pegado sobre palabras que seleccionaste en el mismo documento, las convierte en un enlace a ese encabezado).
  - En un teléfono, **Editar → Duplicar el párrafo**, **Mover el párrafo hacia arriba** y **Mover el párrafo hacia abajo** hacen lo mismo con el párrafo donde estás.
- **Más teclas**: Ctrl+Shift+> y Ctrl+Shift+< (o Ctrl+Shift+. y Ctrl+Shift+,) hacen las palabras más grandes o más pequeñas, un paso cada vez (**Formato → Texto → Texto más grande** y **Texto más pequeño**).
  - Ctrl+] y Ctrl+[ aumentan o reducen la sangría.
  - Ctrl+Alt+C copia el aspecto de las palabras donde está el cursor y Ctrl+Alt+V lo aplica a las palabras que seleccionaste (**Formato → Copiar el formato** y **Pegar el formato**).
  - Con varias filas o columnas de una tabla seleccionadas, insertar o quitar filas o columnas actúa sobre todas, en un solo paso.
  - **Herramientas → Idioma** indica en qué idioma están las palabras: el navegador revisa la ortografía según él, y el archivo de Word también lo indica.
- **Listas numeradas**:
  - con el cursor en un elemento numerado
  - **Formato → Viñetas y numeración** (y un clic derecho sobre él) tiene **Formato de números** (**Números: 1. 2. 3.**, **Letras minúsculas: a. b. c.**, **Números romanos en minúsculas: i. ii. iii.**, **Letras mayúsculas: A. B. C.** o **Números romanos en mayúsculas: I. II. III.**, para toda la lista)
  - **Reiniciar la numeración** (este elemento empieza de nuevo en 1), **Continuar la numeración** (después de otros párrafos, la lista sigue desde la lista anterior) y **Empezar en** (un número que tú indicas).
  - Las páginas, el PDF, la impresión y el archivo de Word cuentan igual, y los formatos propios de las listas de los archivos de Word y sus números iniciales se conservan al abrirlos.
- **Ecuaciones**: haz clic en una para cambiarla. La escribes en LaTeX (`\frac{a}{b}`, `x^2`, `\sqrt{x}`), con botones para las piezas habituales, y la ves dibujada mientras escribes.
- **Tablas**: arrastra el borde entre dos columnas para cambiar su tamaño.
  - En **Formato → Tabla** (o **Tabla** en la barra de herramientas): insertar y quitar filas y columnas, **Combinar celdas** (arrastra primero sobre las celdas), **Separar celdas**, **Color de celda**, **Alineación vertical**, **Fila de encabezado** y **Hacer un gráfico de esta tabla** (un gráfico con sus números, colocado después de ella).
  - Tab va a la celda siguiente, con una fila nueva después de la última.
- **Páginas**: el documento se organiza en páginas de su papel, como en Word: cuando una página se llena, lo que sigue pasa a la siguiente.
  - Un párrafo largo continúa en la parte superior de la página siguiente (con al menos dos líneas en cada una), una tabla larga también, con su fila de encabezado repetida; un encabezado va junto con el párrafo que le sigue, y **Un salto de página** (Ctrl+Enter) empieza una página nueva.
  - Las notas al pie de una página van al pie de ella, y las palabras terminan sobre ellas; en dos o tres columnas, cada párrafo se mantiene entero en su columna. Las páginas salen como las del PDF y las del archivo de Word.
  - En un teléfono, y en una ventana demasiado estrecha para el papel, las palabras llenan la pantalla en cambio, sin páginas.
- **Encabezado y pie de página**: palabras en la parte superior e inferior de cada página, a la izquierda, al centro o a la derecha, con **Número de página** y **Número de páginas** («Página 3 de 9»), y **Primera página distinta** para una portada.
  - **Insertar → Números de página** los pone por ti. Cada página los muestra en sus márgenes, con su propio número; también el PDF, el archivo de Word y las páginas impresas. Haz clic en uno para cambiarlos.
- **Imágenes**: haz clic en una para seleccionarla y arrastra una esquina para cambiar su tamaño.
  - Su barra la coloca **A la izquierda**, **Al centro** o **A la derecha**, y le da una **Leyenda** y una **Descripción** (para quienes no pueden verla).
  - También la abre en el editor de imágenes (**Editar imagen**: [Editar imágenes y videos](#edit-pictures-and-videos)), pone **Otra imagen** en su lugar, la cambia con IA (la varita, **Cambiarla con IA**: **Cambiar con IA**, **Quitar el fondo** o **Borrar una parte**), o la elimina.
  - Una imagen pegada o soltada en la página va donde la sueltas. El crédito de una foto libre se convierte en su leyenda cuando su licencia lo exige.
- **Teclas**: Ctrl+B, Ctrl+I y Ctrl+U; Ctrl+Alt+1 a 4 para un encabezado y Ctrl+Alt+0 para texto normal; Ctrl+Shift+7, 8 y 9 para números, viñetas y una lista de tareas; Tab y Shift+Tab para aplicar sangría a una lista; Ctrl+Enter para un salto de página.
  - Ctrl+Alt+M para comentar; Ctrl+Alt+F para una nota al pie; Ctrl+J (o Espacio en una línea vacía) para escribir con IA; Ctrl+Shift+S para el dictado por voz; Ctrl+Alt+Shift+X para sugerir cambios; Ctrl+Shift+C para el conteo de palabras; Ctrl+P para imprimir.
  - Al inicio de una línea, `# `, `- `, `1. `, `[] ` y `> ` crean un encabezado, una lista, una lista de tareas o una cita. **Herramientas → Atajos de teclado** (Ctrl+/) los enumera todos.
- **Pegar** desde Word, Google Docs o una página web: los encabezados, la negrita, la cursiva, los enlaces, las listas, las tablas y las ecuaciones se conservan, y el resto se omite.
- Arriba del todo:
  - **Contorno** (los encabezados, para ir a uno; junto a la página en una pantalla ancha) y **Configurar página**: **Tamaño del papel** (**A4**, **Carta de EE. UU.**, **Legal de EE. UU.**, **A3** o **A5**, en una lista)
  - **Márgenes** (**Estrecho**, **Media**, **Panorámico**, o en milímetros, para cada lado; **Cada lado** da a cada uno los suyos: **Margen superior**, **Margen inferior**, **Margen izquierdo** y **Margen derecho**), la **Fuente** y el **Tamaño** del documento, **Orientación** (**Vertical** u **Horizontal**), **Columnas** (1, 2 o 3 en cada página)
  - **Color de la página**, una **Marca de agua** (palabras como BORRADOR en cada página, o una **Imagen**, tenue; **Ninguno** la quita) y **Encabezado y pie de página**.
  - El PDF y el archivo de Word se configuran igual, y un archivo de Word que abres conserva su papel y el margen de cada lado.
  - El número de palabras aparece abajo a la derecha; haz clic en él para ver el **Conteo de palabras**: palabras, caracteres, párrafos, páginas y tiempo de lectura, de las palabras que seleccionaste si seleccionaste algunas (sus páginas, aquellas por las que se extienden).
- **Imprimir** (Ctrl+P, o **Herramientas → Imprimir**) imprime el documento tal como se ve su PDF, con tus cambios, su encabezado y pie de página y los números de página, las notas al pie de cada página al pie de ella, sus columnas, su color y su marca de agua.
- **Herramientas → Comparar con una versión**: elige una de las versiones del documento y muestra lo que cambió desde entonces: las palabras añadidas en verde y subrayadas, las palabras eliminadas en rojo y tachadas, los párrafos añadidos o eliminados, con cada cambio enumerado a su lado (haz clic en uno para ir a él).
  - **Restaurar esta versión** recupera esa versión, igual que **Recuperar** en **Versiones**; **Volver al documento** la deja. Una versión anterior abierta desde **Versiones** (el reloj) muestra de la misma manera lo que cambió desde ella; **Esta versión tal como estaba** la muestra limpia.

Selecciona algunas palabras y **Comentar** y **Preguntar al agente sobre esto** aparecen encima de ellas. Se guarda solo mientras editas, y una línea al pie dice **Guardado** o **Guardando…** (consulta [Edita en conjunto, en vivo](#edit-together-live)); **Guardar** (Ctrl+S) conserva una versión ahora.

### Comentarios

Selecciona unas palabras y luego pulsa **Comentar** (encima de las palabras, en la barra de herramientas, **Insertar → Comentar**, o Ctrl+Alt+M), escribe el comentario y pulsa **Comentar** (o Ctrl+Enter). Las palabras quedan con una marca amarilla; lo que escribas justo después de ellas (o antes) queda fuera del comentario, como en Google Docs.

En una pantalla ancha, los comentarios aparecen junto a la página, cada uno a la altura de sus palabras; en una más estrecha, y en un teléfono, el botón con el número de comentarios abiertos, en la parte de arriba, abre un panel con todos ellos.

Cada comentario tiene **Respuesta**, **Resolver** (la marca de verificación) y, en su menú **Más** (⋯), **Editar** y **Eliminar**. La marca de un comentario resuelto desaparece; **Ver → Mostrar comentarios resueltos** los muestra de nuevo, con **Reabrir**. Haz clic en un comentario para ver sus palabras, o haz clic en las palabras para elegir su comentario.

Los agentes también leen los comentarios y las palabras a las que se refiere cada uno. **Resolver con IA**, en un comentario o en la parte de arriba de los comentarios para resolverlos todos, hace que un agente haga los cambios que piden, responda a cada uno y lo resuelva, como sugerencias mientras estás sugiriendo ([Resolver comentarios con IA](#resolve-comments-with-ai)); sus respuestas aparecen como **Agente**.

Los comentarios pasan al archivo de Word como comentarios propios de Word, con sus respuestas y todo, y regresan desde los archivos de Word con el nombre de quien escribió cada uno: los comentarios de un colega muestran su nombre e iniciales («Maria Lopez»), los tuyos aparecen como **Tú** y los de un agente como **Agente**.

### Sugerir cambios

**Ver → Editar o sugerir → Sugerir cambios** (o el lápiz al final de la barra de herramientas, o Ctrl+Alt+Shift+X) hace que tus cambios sean sugerencias, como el modo Sugerencias de Google Docs y el Control de cambios de Word: las palabras que escribes se subrayan con tu color, las palabras que eliminas permanecen tachadas hasta que se acepta el cambio, un nuevo aspecto (negrita, un color) se marca con una línea punteada debajo, y un párrafo dividido en dos o unido al anterior recibe una barra a su lado.

Las palabras pegadas, una tabla o una imagen que insertas, y una que eliminas también son sugerencias; el estilo, la alineación y el espaciado de un párrafo cambian como al editar. Eliminar palabras que tú mismo sugeriste las quita de inmediato. **Editar directamente** (el mismo menú, o la misma tecla de nuevo) vuelve a cambiar el documento.

Cada sugerencia aparece junto a la página con los comentarios (en el panel en una pantalla estrecha y en un teléfono): quién la hizo, cuándo y qué hace («Eliminar: “10%”, Agregar: “12%”», «Formato: Negrita», «Un párrafo nuevo»), con **Aceptar** (la marca de verificación) y **Rechazar** (la cruz), y **Respuesta**. **Herramientas → Aceptar todas las sugerencias** y **Rechazar todas las sugerencias** las procesan todas a la vez; Ctrl+Z deshace cualquiera de estas acciones.

Buscar omite las palabras marcadas para eliminar, **Reemplazar** mientras sugieres propone el cambio, el recuento de palabras las omite, y **Copiar** copia las palabras como quedarían con las sugerencias.

Los agentes ven las sugerencias y las aceptan, las rechazan o las responden, y pueden sugerir sus cambios en lugar de hacerlos («sugiere tus ediciones a mi informe»). Los archivos de Word las conservan como cambios con control, en ambos sentidos, con quién hizo cada uno y cuándo; el PDF y la página propia del documento las muestran como se ven aquí, y un archivo Markdown tiene las palabras como quedarían con todas las sugerencias aceptadas.

### Escribir con IA

**Insertar → Escribir con IA**, la chispa en la barra de herramientas, **Escribir con IA** en la lista de “/”, Ctrl+J, o la barra espaciadora en una línea vacía abre un cuadro en el cursor: di qué escribir («un párrafo sobre los riesgos de la mudanza», «tres preguntas para la entrevista») y pulsa Enter, o elige **Seguir escribiendo**, **Resumir el documento de arriba**, **Redactar una conclusión**, **Hacer una lista de…** o **Hacer una tabla de…**.

El [modelo auxiliar](/settings?s=models&find=Helper%20model) lo escribe a partir del documento que rodea al cursor, en su idioma y tono, y no inventa datos (donde hace falta uno, deja un hueco como [fecha]). Lo que escribe se inserta de inmediato después del párrafo del cursor, con un tono de color, con **Conservar**, **Reintentar** y **Descartar**; mientras sugieres cambios, se inserta como sugerencia tuya.

Con palabras seleccionadas, el cuadro ofrece **Explicar** (se muestra en el cuadro, para **Agregar como comentario** o **Copiar**), **Resumir** y **Hacer una tabla con estas palabras** (ambos se colocan después de las palabras). El cuadro indica qué modelo lo escribió y cuánto costó cuando el modelo auxiliar es uno que se paga por palabra.

**Ver → Sugerir mientras escribo** (desactivado salvo que lo actives) muestra, tras una pausa al final de lo que estás escribiendo, cómo podría continuar la frase, en gris: Tab la acepta, Esc o cualquier otra tecla la descarta. Cada intento es una consulta al modelo auxiliar, así que llega tan rápido como ese modelo responda.

Para el resto de la palabra que estás escribiendo, consulta [Sugerencias de palabras mientras escribes](/guide/documents-voice#word-suggestions-as-you-type); mientras se muestra una de esas, esta espera.

### Revisar, cambiar el tono o traducir

**Herramientas → Revisar** hace que el modelo auxiliar lea todo el documento, parte por parte (una barra indica cuánto lleva; **Detener** conserva lo que hizo), en busca de errores de ortografía, gramática, puntuación y claridad. Cada corrección se inserta como una sugerencia de **IA**, junto a la página con una respuesta que indica qué corrigió (Ortografía, Gramática…): acepta o rechaza cada una, o usa **Herramientas → Aceptar todas las sugerencias**. Los párrafos con sugerencias pendientes se omiten.

**Herramientas → Cambiar el tono** reescribe cada párrafo **Más formal**, **Más amistoso**, **Más seguro**, **Más sencillo**, **Más persuasivo**, **Más académico** o **Más conciso**, **Como sugerencias** o directamente (**Cambiarlo directamente**). **Herramientas → Traducir el documento** lo traduce a uno de doce idiomas (u **Otro idioma**): **Una copia como documento nuevo** (el documento queda como está; se abre la copia), o **Sugerencias aquí**.

### Preguntar sobre este documento

**Ver → Preguntar sobre este documento** (o **Herramientas**) abre un panel junto a la página: pregunta sobre lo que dice el documento («¿Qué decide sobre el presupuesto?», «¿Quién se encarga de las pruebas?») y el modelo auxiliar responde solo a partir del documento, con cada afirmación seguida de enlaces (¶3) a los pasajes en que se basa; al hacer clic se va al pasaje y se marca. Vuelve a preguntar para continuar; no se guarda nada cuando se cierra el documento.

### Notas al pie

**Insertar → Referencias → Nota al pie** (Ctrl+Alt+F) coloca una marca numerada en el cursor y abre un cuadro para su texto (**Hecho**, o Enter; Ctrl+B y Ctrl+I funcionan en él). Las notas al pie se numeran según llegan sus marcas, y quedan al pie de la página donde está su marca, bajo una línea corta; sin páginas (un teléfono, una ventana estrecha) se enumeran al final.

Haz clic en una marca o en una nota al pie para cambiar su texto, o **Eliminar la nota al pie**. El PDF y las páginas impresas las tienen al pie de sus páginas, el archivo de Word como notas al pie propias de Word (y las notas al pie y notas finales de un archivo de Word que abres entran como notas al pie), y Markdown como [^1].

### Citas y bibliografía

**Insertar → Referencias → Cita** abre un cuadro: **Buscarlo** por un DOI, un id de arXiv o palabras de su título o de sus autores (se busca en Crossref, arXiv y doi.org; solo se envía lo que escribes), elige una fuente **En este documento**, o **Escribirlo** (un libro, una página web…).

**Citar** coloca la cita en el cursor con el estilo del documento: **APA (7.ª edición)** «(Vaswani et al., 2017)», **MLA (9.ª edición)** «(Vaswani et al.)», **Chicago (autor-fecha)** «(Vaswani, Shazeer, and Parmar 2017)» o **IEEE** «[1]». Haz clic en una cita para indicar qué parte de una fuente cita («p. 4»), quitarle una fuente, agregar **Otra fuente** o eliminarla.

**Insertar → Referencias → Bibliografía** coloca un encabezado y la lista de las fuentes que cita el documento, en el orden y con el aspecto del estilo, y se mantiene al día a medida que citas. **Formato → Estilo de cita** cambia todas las citas y la bibliografía a la vez. El archivo de Word las conserva como citas y bibliografía propias de Word (su pestaña Referencias puede cambiarlas), y las citas de un archivo de Word entran como las del documento.

### Leyendas, referencias cruzadas y marcadores

La leyenda de una imagen se numera cuando activas **Numerada** en su cuadro **Leyenda** («Figura 1: …»); **Insertar → Referencias → Leyenda** hace lo mismo con la imagen seleccionada, y da a una tabla (con el cursor en ella) una leyenda encima, numerada «Tabla 1», o a una ecuación un número a su derecha, «(1)». Cada tipo se numera por separado, en el orden en que aparecen, y se vuelve a numerar al moverlos.

**Insertar → Referencias → Referencia cruzada** enumera a qué puedes apuntar: imágenes, tablas y ecuaciones numeradas, encabezados y marcadores. La referencia cruzada muestra cómo se llama aquello a lo que apunta («véase la Figura 2», las palabras de un encabezado) y se mantiene al día cuando se vuelve a numerar o se cambia de nombre; haz clic en ella para apuntarla a otro lugar.

**Insertar → Referencias → Marcador** da nombre al párrafo donde está el cursor (una cinta en el margen lo muestra), y **Enlace** (Ctrl+K) puede llevar a un encabezado o a un marcador del documento en lugar de a una dirección (Ctrl+clic va allí). Los archivos de Word los conservan como leyendas numeradas, referencias cruzadas y marcadores.

### Estilos de párrafo

**Formato → Estilos de párrafo → Cambiar los estilos** cambia el aspecto de un estilo en este documento: Texto normal, el título, el subtítulo, los encabezados, las citas, el código y los destacados, cada uno con su **Fuente**, **Tamaño**, **Color**, **Negrita**, **Cursiva**, **Interlineado**, **Espacio antes**, **Espacio después** y **Alineación**, para todos sus párrafos a la vez.

**Update “Heading 1” to match** toma el aspecto del párrafo donde está el cursor para su estilo; **Restablecer este estilo** y **Restablecer los estilos** devuelven el aspecto de la app. Se conservan en el documento, en su PDF y en su archivo de Word (como estilos de Word).

### Dictado por voz y lectura en voz alta

**Herramientas → Dictado por voz** (Ctrl+Shift+S) escucha con el dictado propio de la app (el reconocimiento de voz del navegador o el del servidor: [Configuración → Voz](/settings?s=voice)); una barra sobre la página muestra lo que oye, y las palabras se insertan en el cursor cuando pulsas **Hecho**. **Herramientas → Leer en voz alta** lee el documento desde el cursor (o las palabras seleccionadas) con la voz de tu navegador (la voz y la velocidad de Configuración → Voz), marcando la frase que se está leyendo; **Pausar** y **Detener** están en su barra.

## Firmas

Dibuja tu firma (y tus iniciales) una sola vez y colócala en lo que firmes: tus documentos aquí, y los archivos de Word, PDF, imágenes y documentos que un agente firme por ti, cada vez solo cuando lo permitas. Una firma aquí es una imagen de tu firma, como la tinta sobre el papel: muestra que firmaste, pero no es una firma digital criptográfica, que demuestra quién firmó un archivo y que nada en él cambió desde entonces.

- **Crear una**: **Configuración → App → Firmas → Nueva firma** (junto al título de **Tus firmas**; la (i) de ahí explica qué es una firma aquí, y qué no es).
  - Elige **Firma** o **Iniciales**, y luego **Dibujarlo** con un ratón, un dedo o un lápiz (la línea sigue la presión de un lápiz, o la rapidez con que te mueves; tinta negra, azul o azul oscuro; **Deshacer** y **Borrar**, o Ctrl+Z)
    - **Escribe tu nombre** y elige uno de tres estilos de escritura a mano, o **Subir una imagen**: una foto o un escaneo de tu firma en papel liso, con el papel vuelto transparente.
  - Ponle un nombre y **Guardar**. Se guarda como una imagen recortada a su tinta, transparente a su alrededor, y cifrada en la computadora donde se ejecuta la app.
- **Cambiarlas** también ahí: el menú **⋯** de cada una tiene **Cambiar nombre**, **Dibujarla de nuevo** y **Eliminar** (y **Guardarla para después**, para una que se dio a un agente solo por un día). Los documentos y archivos en los que ya está la conservan.
- **Firmar un documento**: coloca el cursor donde va, y luego **Insertar → Firma** (o escribe «/signature», o búscala con Buscar en los menús). Elige una de las tuyas, o **Dibujar una nueva** ahí, marcando **Guardarla para después** para conservarla también.
  - Se inserta como una imagen a la izquierda, con el tamaño de una línea de firma (las iniciales, más pequeñas); haz clic en ella para cambiar su tamaño o moverla como cualquier imagen. El archivo de Word, el PDF y las demás exportaciones la conservan.
- **Cuando un agente la pide**: una tarjeta en la conversación, **Tu firma, por favor**, tiene el mismo panel. Dibújala, escríbela o súbela, revisa su nombre (**Guardar como**) y **Guardar**; desmarca **Guardarla para después** para conservarla solo por un día. El agente se entera de que se guardó y de su nombre: nunca ve la imagen.
- **Cuando un agente firma algo por ti** (un archivo de Word, un PDF, una imagen PNG o un documento que conservaste): una tarjeta te pregunta primero: **¿Colocar tu firma “…”?**
  - Muestra el archivo, dónde va («Justo después de “Firma:”», «En lugar de “{{signature}}”», «Página 3 de 4 · Encima de “Firmado por el inquilino”») y la página como quedará, o las palabras alrededor del lugar.
  - **Permitir** la coloca una vez; **Permitir en esta sesión** deja que el agente de esa sesión vuelva a colocar esa firma sin preguntar; **Rechazar** deja todo como está.
  - Un archivo recibe una copia firmada a su lado («Contrato (firmado).docx») a menos que hayas pedido que se firme en el mismo archivo; en un archivo de Word, una firma justo después de unas palabras flota delante del texto, como si se firmara sobre la línea, y no mueve nada.
  - Un documento que conservaste recibe una nueva versión.

## Hojas de cálculo

Las hojas de cálculo se guardan como las páginas, con versiones, una imagen entre los archivos del proyecto y una dirección propia. Trabajas en ellas como en Excel, Google Sheets o Airtable, con fórmulas, filtros, reglas para el aspecto de las celdas y lo que admiten, casillas de verificación, listas desplegables, gráficos, tablas dinámicas, celdas combinadas, notas y comentarios, y un tablero Kanban, con IA que escribe fórmulas, rellena columnas y responde preguntas sobre tus datos, y las guardas como archivos de Excel, CSV o PDF.

![Una hoja de cálculo con un presupuesto, sus totales calculados con fórmulas y un gráfico de los meses a su lado](images/library-sheet.webp)

- **Crear uno**: pídeselo a un agente («hazme un presupuesto mensual para dos, con totales», «pon estos números en una hoja de cálculo y añade una columna con el porcentaje de cada uno»), o bien:
  - **Nueva** en los **Archivos** de un proyecto, y luego **Hoja de cálculo** ([o Nueva hoja de cálculo desde el cuadro de búsqueda](/?new=sheet)): vacía, o a partir de un archivo tuyo con **Abrir un archivo de Excel o CSV** (.xlsx, .ods, .csv o .tsv).
  - Un agente tuyo también puede añadir una fila a una hoja cada vez que se ejecuta, de modo que sus números se acumulen con el tiempo ([Una fila en una hoja de cálculo](/guide/agents#a-row-in-a-spreadsheet)).
- **Celdas**: haz clic en una, o arrastra por varias (Mayús+clic amplía el rango; Ctrl+clic o Ctrl+arrastrar elige otro rango al lado, para un gráfico de varios rangos; haz clic en la letra de una columna o en el número de una fila para elegirla entera).
  - Escribe para reemplazar lo que contiene una celda, o haz doble clic en ella (o F2) para modificarlo; Intro baja, Tab va a la derecha, Alt+Intro empieza una línea nueva en la celda y Esc cancela.
  - Un valor que empieza por = es una fórmula: `=SUM(B2:B9)`, `=B2*C2`, `=IF(C2>100,"high","ok")`.
  - Están las funciones de Excel, casi trescientas (290):
    - Desde SUM, AVERAGE e IF hasta VLOOKUP, XLOOKUP, SUMIFS, TEXT, SUBTOTAL, las fechas y los préstamos, la depreciación y la distribución normal.
    - Las más nuevas: LET y LAMBDA, MAP, REDUCE y SCAN, VSTACK, TAKE, CHOOSECOLS y las demás que dan forma a matrices, TEXTSPLIT, TEXTBEFORE y TEXTAFTER, expresiones regulares con REGEXMATCH, REGEXEXTRACT y REGEXREPLACE, TREND, LINEST, FORECAST y el resto de las funciones estadísticas.
    - SPLIT, JOIN, ARRAYFORMULA, COUNTUNIQUE, FLATTEN y SORTN de Google Sheets, que un archivo de Excel conserva como los valores que dan.
  - HYPERLINK crea un enlace, IMAGE pone una imagen en la celda y SPARKLINE un minigráfico: `=SPARKLINE(B2:M2, {"charttype","column"})`.
  - Mientras escribes una, haz clic en celdas para añadirlas; debajo aparecen los nombres de las funciones que coinciden, y la función en la que estás muestra sus argumentos, con el que estás escribiendo en negrita, y una línea sobre lo que devuelve.
  - F4 recorre la referencia bajo el cursor por sus signos $ ($A$1, A$1, $A1).
  - FILTER, SORT, UNIQUE, SEQUENCE y las demás funciones que devuelven matrices vuelcan sus resultados en las celdas de abajo y de al lado (`=SORT(A2:C20,3,-1)`, `=UNIQUE(B2:B50)`, `=ARRAYFORMULA(LEFT(A2:A20, 3))`), que deben estar vacías: al elegir una de esas celdas se enmarca la matriz y se muestra su fórmula, atenuada, en la barra.
- **Todas las funciones**: **Insertar → Función** muestra unas cuantas comunes; **Todas las funciones…**, al final, abre una lista de todas las funciones, cada una con su sintaxis y lo que devuelve, con un campo para buscar una por su nombre o por sus palabras; al elegir una, se empieza a escribir en la celda.
- **El cuadro de nombres**, arriba a la izquierda, muestra la celda elegida (o su nombre, si es un [rango con nombre](#named-ranges-protected-cells-and-groups)); escribe una celda, un rango (C12, B2:D9) o un nombre y pulsa Intro para ir allí.
  - A su lado, la fórmula o el valor de la celda, para modificarlo también desde ahí, y al final el destello que [escribe una fórmula](#ai-in-spreadsheets) por ti. A un lector de pantalla se le indica la celda a la que te mueves: su nombre, lo que muestra y su fórmula.
- **Los menús**: **Editar**, **Ver**, **Insertar**, **Formato**, **Datos** y **Herramientas** contienen todo lo que hace el editor, cada acción con sus teclas; donde no hay espacio para ellos (una ventana estrecha, un teléfono) los reúne un solo botón, **Menús**. **Buscar en los menús** (la lupa a su lado, o Alt+/) encuentra una acción por sus palabras y la ejecuta.
- **La barra de herramientas** tiene lo más usado: **Deshacer** y **Rehacer**; **Cómo se muestran los números**, con **Format as currency** ($), **Format as percent** (%), **Menos decimales** y **Más decimales**; **Tamaño de letra**; **Negrita**, **Cursiva**, **Tachado** y **Color del texto**.
  - **Color de relleno**, **Bordes** (dónde van las líneas: todas, interiores, exteriores, un lado o ninguna; y el tipo y el color de la línea) y **Combinar celdas**; **Alineación** (izquierda, centro o derecha; arriba, en medio o abajo) y **Ajustar texto en la celda**;
  - el **Copiar formato** (la brocha: haz clic en él y luego elige las celdas que quieres pintar con el aspecto de la celda que estaba elegida; haz doble clic para pintar varios lugares y pulsa Esc para terminar; también **Formato → Copiar formato**);
  - **AutoSum** (Σ: **Suma**, **Promedio**, **Contar números**, **Máximo** o **Mín.** de los números que hay encima de la celda o a su izquierda, o debajo de cada columna elegida); y **Crear un filtro**.
- **Columnas y filas**: arrastra el borde de la letra de una columna o del número de una fila para cambiar su tamaño; haz doble clic en él para ajustarlo a lo que contiene.
  - Haz clic derecho en una letra o en un número para insertar, eliminar, ocultar u ordenar; una fila o columna oculta se pliega en una pequeña marca entre las contiguas, en la que haces clic para mostrarla de nuevo (también **Ver → Mostrar todas las filas ocultas** y **Mostrar todas las columnas ocultas**, o **Formato → Filas y columnas**).
  - **Ver → Inmovilizar** mantiene a la vista las primeras filas o columnas mientras te desplazas (**Rows up to 12** y **Columns up to D** inmovilizan las que quieras; la ventana siempre deja espacio para desplazarse, así que una inmovilización larga solo muestra las que caben).
  - Un clic derecho en una letra o en un número (las columnas o filas elegidas cuentan juntas) también tiene **Cambiar el tamaño de la columna…** y **Cambiar el tamaño de la fila…** (un tamaño exacto en píxeles), **Ajustar a los datos**, **Freeze up to here**, **Agrupar filas** (o **Agrupar columnas**) y **Desagrupar filas** (o **Desagrupar columnas**), y **Mover a la izquierda**, **Mover a la derecha**, **Subir** y **Bajar** (lo mismo que arrastrarlas).
  - Para mover filas o columnas, elígelas (haz clic en el número o en la letra) y arrastra el número o la letra al lugar al que deben ir: una línea muestra dónde caerán, y las fórmulas que las usaban las siguen.
- **Hojas**: las pestañas de abajo, con **Añadir una hoja** (+). El menú de una pestaña tiene **Cambiar nombre**, **Duplicar**, **Color de la pestaña** (una barra de color bajo su nombre), **Ocultar esta hoja**, **Mover a la izquierda**, **Mover a la derecha**, **Añadir una hoja desde un archivo CSV** y **Eliminar esta hoja**.
  - Haz doble clic en una pestaña para cambiarle el nombre, y arrástrala para moverla (en un teléfono, **Mover a la izquierda** y **Mover a la derecha** hacen lo mismo).
  - Una hoja oculta sigue en el libro, con sus fórmulas funcionando: el menú de la pestaña muestra las hojas ocultas (**Show “Sheet 2”**), y también **Ver → Mostrar hojas ocultas**. Los colores de las pestañas y las hojas ocultas se conservan en los archivos de Excel, en ambos sentidos.
  - Suelta un archivo .xlsx, .ods, .csv o .tsv en el editor para añadir sus hojas después de la que estás viendo (un solo paso para deshacer).

### IA en las hojas de cálculo

La IA de aquí es el [modelo auxiliar](/settings?s=models&find=Helper%20model) que eliges en **Configuración → Modelos**. Cada herramienta indica bajo su campo lo que cuesta: con **Automático**, Claude a través de Claude Code responde como parte de tu plan, un modelo de esta computadora responde gratis, y otro modelo cuesta lo que cobre su proveedor por una pregunta corta.

- **La función AI**: `=AI("Which country is this city in?", A2)` pone en la celda la respuesta del modelo auxiliar, como la función de IA de Google Sheets: una instrucción y luego las celdas a las que se refiere.
  - La respuesta se calcula una vez y se guarda con la hoja; solo se vuelve a preguntar cuando cambian la instrucción o esas celdas, o cuando lo pides con **Datos → Actualizar celdas de IA** (o clic derecho → **Actualizar la respuesta de la IA**).
  - Si la rellenas hacia abajo en una columna, las celdas se preguntan juntas, en una sola pregunta en lugar de una por fila. Una celda de IA tiene un pequeño destello en la esquina y muestra **Preguntando a la IA…** mientras llega su respuesta.
  - Abrir una hoja nunca pregunta nada: las celdas de IA que esperan una respuesta (las escribió un agente, o vinieron en un archivo) dicen **Aún no se ha preguntado**, y **Preguntar ahora**, al pie de la hoja, las pregunta.
- **Escribir una fórmula**: el destello al final de la barra de fórmulas (o **Insertar → Fórmula con IA**). Di lo que quieres, por ejemplo «total de la columna C donde B es Pagado», y pulsa **Escríbelo**: la fórmula llega con una línea sobre lo que hace, y **Insert** la pone en la celda elegida.
- **Explicar esta fórmula**: el signo de interrogación al final de la barra de fórmulas, en una celda con fórmula (o clic derecho → **Explicar esta fórmula**, o **Herramientas → Explicar esta fórmula**), dice con palabras sencillas lo que hace.
- **Rellenar con IA** (Ctrl+E, o **Datos → Rellenar con IA**): escribe lo que quieres en las primeras celdas de una columna junto a tus datos, por ejemplo «J. Smith» junto a «John Smith», y luego pulsa Ctrl+E en la columna.
  - El resto se rellena del mismo modo. Un patrón encontrado en tus ejemplos lo hace gratis (una palabra o una parte extraída, palabras unidas, cambio de mayúsculas y minúsculas, iniciales, dígitos); el modelo auxiliar hace lo que ningún patrón explica.
- **Analizar los datos** (**Datos → Analizar los datos**, o **Herramientas**): un panel sobre la tabla en la que estás, con lo que contiene cada columna e ideas que se añaden con un clic (gráficos y tablas dinámicas hechas con fórmulas).
  - Hazle una pregunta en **Preguntar sobre los datos**, como «¿Qué mes vendió más?», o pulsa **Qué destaca, y más ideas con IA**: la respuesta llega con más ideas.
- **Limpiar los datos** (**Datos → Limpiar los datos**): un panel que encuentra lo desordenado de la tabla: espacios al final de las palabras, números y fechas guardados como texto, distintas grafías de lo mismo en una columna («pagado», «Pagado», «Recibdo»), filas duplicadas y filas vacías dentro de la tabla.
  - **Corregir** arregla una, **Corregir todo** todas, en un solo paso que puedes deshacer; **Mostrar** elige las celdas. Funciona en tu computadora, gratis.
- **Tabla creada con IA** (**Insertar → Tabla creada con IA**): di para qué sirve, por ejemplo «una lista de equipaje para una semana en Islandia, con cantidades y casillas de verificación», y pulsa **Crear la tabla**.
  - La ves antes de que entre: **Insertar aquí** la pone en la celda elegida y **En una hoja nueva** en una hoja propia, con sus casillas de verificación, listas desplegables, estrellas, fechas e importes listos.

Con varios números elegidos, la barra de abajo muestra su **Suma**, **Promedio** y **Recuento** (de cada rango elegido, y también de lo que las fórmulas volcaron en ellos). En un teléfono, toca una celda para elegirla y tócala otra vez para escribir; una pulsación larga abre el menú, el tirador redondo amplía lo elegido, los menús están bajo un solo botón y los paneles suben desde abajo.

Se guarda sola mientras editas, y una línea de abajo dice **Guardado** o **Guardando…** (consulta [Editar juntos, en directo](#edit-together-live)); **Guardar** (Ctrl+S) conserva una versión ahora.

### Copiar, rellenar y buscar

- **Copiar y pegar**: Ctrl+C, Ctrl+X y Ctrl+V copian, cortan y pegan, también desde y hacia Excel y Google Sheets (las fórmulas pegadas se mueven con sus celdas, y un valor pegado en varias celdas las rellena todas).
  - **Pegado especial** (clic derecho, o **Editar → Pegado especial**) pega **Solo valores** (Ctrl+Shift+V), **Solo formatos**, **Solo fórmulas** o **Transpuesto** (las filas como columnas).
  - Las celdas que cortas se mueven de verdad, como en Excel y Google Sheets: con sus formatos, notas y comentarios, y toda fórmula, rango con nombre, gráfico, regla y lista desplegable que las usaba las sigue hasta donde caen (incluso en otra hoja), de modo que nada se convierte en un cero ni en una referencia rota.
  - Para mover celdas con el ratón, arrastra el borde de las celdas elegidas (el puntero se convierte en un cursor de movimiento) hasta donde deben ir; mantén pulsada Ctrl (⌥ en un Mac) para soltar una copia. Mover funciona como cortar y pegar: lo que apuntaba a las celdas las sigue.
  - Una tabla copiada de Excel, Google Sheets, LibreOffice o una página web conserva su aspecto al pegarla: negrita, cursiva, subrayado, tachado, colores del texto y de relleno, alineación y formatos de número (porcentaje, moneda, fechas, los códigos propios de Excel) vienen con los valores.
  - Si lo que copiaste es una imagen, el editor avisa de que no se puede pegar en celdas en lugar de no hacer nada.
- **Rellenar con IA** (Ctrl+E): una columna rellenada como empezaste a hacerlo (consulta [IA en las hojas de cálculo](#ai-in-spreadsheets)).
- **El controlador de relleno**: el cuadradito en la esquina de lo elegido.
  - Arrástralo hacia abajo o hacia los lados para continuar una serie (1, 2, 3; 5, 10, 15; fechas por día, o por mes o año cuando las celdas avanzan así; lunes, martes; enero, febrero; Elemento 1, Elemento 2) o para copiar las celdas (un número se copia; mantén pulsada Ctrl para seguir contando a partir de él);
  - las fórmulas se desplazan como cuando se copian, y el aspecto de cada celda también viene. Haz doble clic en él para rellenar hacia abajo hasta donde haya datos en la columna de al lado. Ctrl+D y Ctrl+R rellenan hacia abajo y hacia la derecha desde la primera fila o columna elegida.
- **Buscar y reemplazar** (Ctrl+F, Ctrl+H, o **Editar → Buscar y reemplazar**) busca palabras en lo que muestran las celdas, o en sus fórmulas con **En fórmulas**.
  - **Coincidir mayúsculas y minúsculas**, **Palabras completas**, **Expresión regular** (un patrón como `^\d{4}-` o `colou?r`, con `$1` en el reemplazo para un grupo), **Celda completa**
    - **Todas las hojas** y **Solo en las celdas seleccionadas** (elige primero las celdas y luego marca la opción: la búsqueda y **Reemplazar todo** se quedan dentro de ellas) acotan o amplían la búsqueda, y las flechas (o Intro) van de una celda encontrada a la siguiente.
  - **Reemplazar** cambia la celda que se ve, **Reemplazar todo** todas, en un solo paso que puedes deshacer.
- **Claves**: Ctrl+P abre la configuración de impresión; Ctrl+B, Ctrl+I y Ctrl+U; Alt+Shift+5 tacha; Supr borra; Ctrl+Z deshace y Ctrl+Shift+Z (o Ctrl+Y) rehace; Ctrl y una flecha van al borde de los datos; Ctrl+Espacio elige la columna, Shift+Espacio la fila.
  - Ctrl+; inserta la fecha de hoy y Ctrl+Shift+; la hora; Ctrl+\ borra el formato;
  - Ctrl+` muestra las fórmulas en las celdas; Ctrl+Alt+M comenta; Ctrl+K inserta un enlace; Ctrl+E rellena con IA; Alt+Shift+→ agrupa filas y Alt+Shift+← las desagrupa; Ctrl+/ muestra todas las teclas.
  - Un clic derecho en celdas tiene **Cortar**, **Copiar**, **Pegar**, **Pegado especial**, insertar, eliminar y ocultar filas y columnas, ordenar, **Insertar nota**, **Comentar**, **Expandir fila**, **Borrar** y **Preguntar al agente sobre esto**. En el número de una fila o la letra de una columna se refiere a esa fila o columna.
  - Formatos de número rápidos como en Excel: Ctrl+Shift+1 número, 2 hora, 3 fecha, 4 moneda, 5 porcentaje y 6 científico. Alt+= es AutoSum (también **Insertar → AutoSum**).

### Ordenar, filtrar y ordenar los datos

- **Filtros**: **Datos → Crear un filtro** (el botón de filtro de la barra de herramientas, o Ctrl+Shift+L) pone un botón en cada columna de la fila de encabezado de la tabla.
  - El botón de una columna tiene **Ordenar de A a Z** y **Ordenar de Z a A**, **Filtrar por condición** (está vacía, el texto contiene, empieza por, es exactamente, mayor que, entre, una fecha anterior o posterior, o una fórmula personalizada) y **Filtrar por valores** (cada valor con el número de filas que lo tienen, un campo para buscar uno, **Seleccionar todo** y **Borrar**).
  - Las filas que oculta quedan ocultas, no eliminadas, y las fórmulas las siguen contando; los números de las filas que abarca se muestran en color, y una fila que escribas justo debajo de la tabla se une a ella. **Datos → Quitar el filtro** lo elimina.
- **Ordenación**: **Datos → Ordenar rango** ordena las celdas seleccionadas (o la tabla que rodea a la celda seleccionada) por varias columnas sucesivas, cada una de A a Z o de Z a A, con **Los datos tienen una fila de encabezado** o sin ella; **Datos → Sort sheet by column** ordena toda la tabla por la columna de la celda activa.
- **Datos → Quitar duplicados** elimina las filas cuyos valores en las columnas que elijas coinciden con los de una fila anterior, e indica cuántas se fueron.
  - **Dividir texto en columnas** separa las palabras de cada celda en una coma, un punto y coma, un espacio, un tabulador o lo que escribas (encuentra el separador por sí solo) en las columnas de su derecha; **Recortar espacios** quita los espacios alrededor de las palabras y reduce las series de espacios a uno solo.
- **Datos → Resumir por** resume una tabla como lo hace una tabla dinámica, en una hoja nueva: una fila por cada valor de la columna que elijas (y una columna por cada valor de una segunda, si quieres), con cada columna de valores sumada, contada, promediada, o con su valor más bajo o más alto, y los totales.
  - Está hecha de fórmulas, así que se mantiene al día cuando cambian las celdas de la tabla.
- **Datos → Tabla dinámica** abre un panel para crear una más completa:
  - **Filas** por una columna (o dos), **Columnas** por otra.
  - **Valores** (cada uno **Suma**, **Recuento**, **Promedio**, **Más bajo** o **Más alto** de una columna; añade todos los que quieras) y **Filtros** (desmarca los valores de una columna para excluirlos), y luego **Crearla**: una hoja propia, de fórmulas que se mantienen al día con la tabla.
  - En esa hoja, **Datos → Editar la tabla dinámica** abre el panel de nuevo para cambiarla, y **Actualizar** la crea otra vez (un valor nuevo en la tabla obtiene su fila).
- **Datos → Limpiar los datos** encuentra y corrige lo que está desordenado en una tabla (consulta [IA en las hojas de cálculo](#ai-in-spreadsheets)).

### Formato condicional, casillas de verificación y listas desplegables

- **Formato condicional** (**Formato → Formato condicional**) abre un panel con las reglas de la hoja, en orden: la primera cuya condición se cumple para una celda le da su aspecto.
  - Una regla se aplica a un rango, como **Un solo color**: una condición y el aspecto que da.
    - La condición: mayor que, entre, el texto contiene, está vacía, una fecha anterior, posterior u hoy, valores duplicados o únicos, el 10 o el 10 % superior o inferior, por encima o por debajo del promedio, o una fórmula como `=$C2>100`.
    - El aspecto: negrita, cursiva, subrayado, tachado, un color de texto o un relleno.
    - **Escala de color** (dos o tres colores desde el valor más bajo hasta el más alto) o **Barras de datos** (una barra tan larga como cada valor).
  - Las reglas suben y bajan en la lista.
- **Casillas de verificación**: **Insertar → Casilla de verificación** pone una casilla en cada celda seleccionada; un clic o la barra espaciadora la marca, y contiene TRUE o FALSE para las fórmulas (`=COUNTIF(E2:E20,TRUE)`).
- **Listas desplegables**: **Insertar → Lista desplegable** abre el panel **Validación de datos** con los valores de las propias celdas como opciones, cada una con el color de su etiqueta. Entonces la celda muestra su opción como una etiqueta de color; un clic en su flecha (o Alt+↓) abre la lista, y al escribir unas letras se elige la opción que empieza por ellas.
- **Valoraciones**: **Insertar → Valoración** da a las celdas cinco estrellas; haz clic en una para valorar.
- **Fechas**: haz doble clic en una fecha (o pulsa Alt+↓ sobre ella, o **Insertar → Fecha**) para elegir un día en un calendario.
- **Datos → Validación de datos** enumera todas las reglas de la hoja: una lista desplegable de opciones o de los valores de un rango, una casilla de verificación, una valoración, un número o una fecha dentro de un rango (entre, mayor que…), palabras de una longitud determinada, o una fórmula personalizada.
  - **Si los datos no están permitidos**: **Mostrar una advertencia** conserva lo que escribes y marca la celda con una esquina roja, **Rechazar la entrada** la rechaza e indica qué admite la celda.

### Aspecto, combinaciones, notas y comentarios

- **Formato → Número**:
  - **Automático**, **Texto sin formato**, **Número**, **Porcentaje**, **Científico**, **Contabilidad**, **Moneda** (dólares, euros o libras), **Fecha** (2026-11-05, 05/11/2026, 11/05/2026, 5 nov 2026 o jueves, 5 de noviembre de 2026), **Tiempo**, **Fecha y hora**
  - **Duración** (horas que superan un día, 26:30:00) y **Formato de número personalizado**: un código de Excel como `#,##0.00;[Red]-#,##0.00`, `0.0%` o `d mmm yyyy`, con lo que mostraría la celda y códigos de partida.
  - **Formato** también tiene **Fuente**, **Tamaño de letra**, **Alineación**, **Rotación** (inclinado o girado hacia arriba o hacia abajo), **Bordes** y **Borrar formato**.
- **Celdas combinadas**: **Formato → Combinar celdas** (o el botón de la barra de herramientas) tiene **Combinar todo**, **Combinar horizontalmente**, **Combinar verticalmente** y **Separar celdas**. Una celda combinada se muestra como una sola, al seleccionar cualquier parte se selecciona toda, y lo que escribes va a su primera celda (al combinar celdas solo se conserva el valor de esa).
- **Notas**: haz clic derecho en una celda y elige **Insertar nota** (Shift+F2) para dejarle una nota: una pequeña esquina naranja marca la celda, y al apuntar a ella (o seleccionarla) se muestra la nota. **Editar nota** la cambia o la elimina.
- **Comentarios**, junto a las notas, ya que Hojas de cálculo de Google tiene ambos, son hilos para hablar de una celda: haz clic derecho en ella y elige **Comentar** (o **Insertar → Comentar**, o Ctrl+Alt+M), escribe el comentario y pulsa **Comentar** (o Ctrl+Enter).
  - Una esquina morada marca la celda mientras el comentario está abierto; al apuntar a ella (o seleccionarla) se muestra el comentario en resumen; haz clic en él para abrir **Comentarios**, el panel con todos los hilos de la hoja (**Ver → Comentarios** también lo abre), con la celda seleccionada arriba y los abiertos primero.
  - Cada uno tiene **Respuesta**, **Resolver** (la marca) o **Reabrir**, y en su menú (⋯) **Editar** y **Eliminar**, con quién escribió cada parte (**Tú** o **Agente**) y cuándo; haz clic en la celda de un hilo para ir allí.
  - Los comentarios permanecen con sus celdas cuando se añaden o quitan filas y columnas, cuando se ordenan las filas y cuando se cortan y pegan celdas.
  - Los agentes los leen, responden, los resuelven y añaden los suyos: **Resolver con IA**, en un hilo o en la parte superior de **Comentarios** para los de la hoja, hace que un agente realice los cambios que piden ([Resolver comentarios con IA](#resolve-comments-with-ai)).
- **Zoom**: **Ver → Zoom**, del 50 % al 200 %, o Ctrl+rueda del ratón (el gesto de pellizco del trackpad) sobre la cuadrícula; se guarda en este dispositivo.

### Rangos con nombre, celdas protegidas y grupos

- **Datos → Rangos con nombre** enumera los nombres del libro, cada uno para un rango, un valor o una LAMBDA: **Añadir un nombre** con su rango (al principio, las celdas seleccionadas), para **Todo el libro** o **Esta hoja**.
  - Las fórmulas los usan por su nombre (`=SUM(Sales)`, `=B2*TaxRate`, `=Net(B2)` para una LAMBDA con nombre), la barra de fórmulas los ofrece mientras escribes, y el cuadro de nombres va a ellos. Un nombre sigue a sus celdas cuando cambian las filas, las columnas y las hojas; al cambiarle el nombre, cambian las fórmulas que lo usan.
- **Datos → Proteger hojas y rangos**: protege **Un rango** o **Toda la hoja** (con celdas dejadas abiertas), para **Rechazar cambios** (esperan hasta que quites la protección, en el mismo panel) o **Mostrar una advertencia** (se te pregunta antes de que cambien; después no se vuelve a preguntar durante cinco minutos).
- **Datos → Agrupar filas** (o **Agrupar columnas**, con columnas completas seleccionadas; Alt+Shift+→) pone las filas seleccionadas bajo un corchete junto a sus números, con − al final para plegarlas y + para mostrarlas de nuevo; los grupos pueden anidarse. **Desagrupar filas** (Alt+Shift+←) quita un grupo.
- **Insertar → Enlace** (Ctrl+K) da un enlace a una celda: una dirección web o un lugar del libro (`Sheet2!A1`, un rango con nombre). El texto de un enlace se muestra con el color de los enlaces; selecciona la celda y su tarjeta tiene **Abrir** (o **Ir allí**).
- **Ver → Líneas de cuadrícula** muestra u oculta las líneas de la cuadrícula.

### Buscar objetivo y rastreo de fórmulas

- **Herramientas → Buscar objetivo**: el valor de una celda que hace que una fórmula dé el resultado que quieres. **Celda objetivo** (la de la fórmula), **Al valor**, **Cambiando la celda** (un número que usa), y luego **Buscar**: indica lo que encontró, y **Ponerlo en** lo pone en la celda.
- **Herramientas → Rastrear precedentes** marca en azul las celdas que usa la fórmula seleccionada; **Rastrear dependientes** marca en verde las celdas cuyas fórmulas usan la celda seleccionada (las de otras hojas se nombran en una nota). **Quitar rastros** elimina los contornos.

### Configuración de impresión y PDF

**Herramientas → Configuración de impresión y PDF** indica cómo se imprime la hoja y cómo pasa a PDF: **Orientación** (**Por su ancho**, **Vertical** o **En horizontal**), **Tamaño** (**Ajustar al ancho de la página**, **Ajustar a una página** o **Tamaño real**), un **Área de impresión** (**Las celdas seleccionadas**, o toda la hoja), las **Filas de encabezado repetidas en cada página** (sus filas inmovilizadas, o una primera fila de texto, cuando lo dejas vacío) y **Líneas de cuadrícula**. Su archivo de Excel las conserva como la configuración de página de Excel.

### Gráficos

**Insertar → Gráfico** dibuja las celdas seleccionadas (o la tabla que rodea a la celda seleccionada) como un gráfico a su lado: un gráfico de columnas, barras, líneas, áreas, circular, de anillo, de dispersión, combinado (columnas y una línea), histograma, de burbujas o de radar.

Para representar rangos separados entre sí, selecciona el primero y haz Ctrl+clic o Ctrl+arrastrar en los demás antes de **Insertar → Gráfico**: las etiquetas salen del primero, los valores de los otros (A1:A7 y F1:F7 dibujan la columna F frente a los nombres de la columna A, dejando fuera de B a E).

Haz clic en un gráfico para seleccionarlo, arrástralo para moverlo, arrastra sus controladores para cambiar su tamaño y pulsa Supr para eliminarlo. Haz doble clic en él para abrir su panel:

- Su **Tipo**, su **Rango de datos** (un rango, o varios separados por comas: `A1:A7,F1:F7`), las series **En columnas** o **En filas**, y la primera fila y columna como nombres y etiquetas.
- **Apilado** o **Apilado al 100 %**, **Etiquetas de datos** (los valores en el gráfico) y los **Intervalos** de un histograma.
- **Cada serie**: dibujada como **Columnas** o una **Línea**, en el **Eje izquierdo** o en un segundo **Eje derecho**, con una **Línea de tendencia lineal** o una **Línea de tendencia exponencial**.
- El **Mínimo y máximo del eje**, su **Título**, los **Títulos de los ejes**, la **Leyenda** y los **Colores**.

Un gráfico se asienta sobre las celdas que tiene debajo, como los gráficos de Excel que se mueven y cambian de tamaño con las celdas: las filas o columnas que se insertan encima o antes lo mueven, las que se insertan debajo lo estiran, y también lo hace una fila más alta o una columna más ancha; ocultar las filas o columnas que tiene debajo lo pliega con ellas, y su rango también sigue a las celdas.

Sigue a las celdas cuando cambian, deja fuera las filas que oculta un filtro, y se muestra en la página del libro, en su PDF y en su archivo de Excel como un gráfico propio de Excel. Un rango del que no puede dibujar (rangos de distinta longitud, en dos hojas, o palabras que no son un rango) explica por qué, en el gráfico y bajo su **Rango de datos**, en lugar de desaparecer el gráfico.

### Filas como tarjetas y un tablero kanban

El botón en el número de una fila (o la barra espaciadora en una fila seleccionada con Shift+Espacio, o clic derecho → **Expandir fila**, o **Herramientas → Expandir fila**) abre la fila como una tarjeta, como Airtable abre un registro: sus celdas bajo los encabezados de su columna, para leer y cambiar, con casillas de verificación, listas desplegables y estrellas como las tiene la cuadrícula; las flechas de su parte superior van a la fila anterior y a la siguiente.

**Ver → Tablero kanban** muestra una tabla con una columna de lista desplegable como un tablero: una columna de tarjetas para cada una de sus opciones (y una para las filas sin ninguna), cada tarjeta una fila, con su primera celda como título y los campos que elijas debajo.

Arrastra una tarjeta a otra columna para cambiar la opción de su fila, haz clic en ella para abrir la fila como una tarjeta, y **Añadir una fila** para poner una nueva bajo la tabla. **Agrupar por** elige otra columna de lista desplegable, **Campos de la tarjeta** qué columnas muestran las tarjetas, y arrastrar una columna de tarjetas por su nombre pone las columnas en otro orden; la × vuelve a la cuadrícula.

El tablero se guarda con su hoja tal como lo configuraste, y **Ver → Abrir la hoja en su tablero** hace que la hoja se abra en él.

Un archivo de Excel que abres o guardas conserva todo esto:

- Sus filtros, formato condicional, listas desplegables (con los colores de sus etiquetas, y las opciones con comas o comillas, o más de las que Excel admite en una regla, en una hoja oculta de listas), casillas de verificación y otras reglas.
- Celdas combinadas, filas y columnas ocultas, grupos, bordes y formatos de número.
- Notas, comentarios (como comentarios en hilo de Excel), rangos con nombre, enlaces y la protección de toda una hoja.
- La configuración de impresión y los gráficos sobre sus celdas (un histograma como gráfico de columnas de sus intervalos).

Las funciones más nuevas se conservan como las escribe Excel (las propias de Hojas de cálculo de Google como las de Excel: JOIN como TEXTJOIN, REGEXMATCH como REGEXTEST); las celdas de IA y SPARKLINE, que Excel no puede calcular, pasan como los valores que muestran. Un archivo OpenDocument (.ods) trae sus celdas combinadas, notas, listas de validación y reglas, y el formato condicional que le da LibreOffice. La página propia del libro y su PDF también los muestran.

### Ver qué cambió en una hoja de cálculo

Cuando le entregas una hoja de cálculo a un agente («añade las cifras del mes pasado», «actualiza el presupuesto»), puedes ver exactamente qué cambió y restaurar lo que no quieras.

- **Desde la conversación**: la tarjeta de una hoja de cálculo que un agente cambió en esa respuesta tiene **Ver qué cambió** (en un teléfono, su icono; junto a la conversación, una línea bajo la tarjeta). Abre la hoja de cálculo con lo que cambió esa respuesta, comparada con la versión anterior.
- **En la hoja de cálculo**: **Herramientas → Comparar con la versión anterior** compara la hoja de cálculo con su versión anterior; **Herramientas → Comparar con una versión** te permite elegir cualquiera de sus versiones. Una versión anterior abierta desde **Versiones** (el reloj) se compara del mismo modo, con la versión previa a ella.

La hoja muestra entonces los cambios en su lugar:

- las celdas cuyo valor o fórmula cambió aparecen en ámbar; un formato de número o un aspecto por sí solo (negrita, un color) aparece en azul; las fórmulas que solo dan otro resultado porque cambió lo que usan aparecen en un ámbar tenue.
- las filas y columnas añadidas aparecen en verde, y las quitadas se muestran donde estaban, en rojo y tachadas.
- las pestañas bajo la hoja indican cuáles son **nueva**, **quitada** o renombradas (**antes Notas**), y cuántos cambios tiene cada una.

Junto a la hoja, los cambios se enumeran pestaña por pestaña: cada celda con lo que era y lo que es ahora (en una fórmula, la fórmula y lo que muestra), cada fila o columna añadida o quitada con sus primeras celdas, las filas movidas (por una ordenación) y las demás partes de la pestaña que cambiaron (gráficos, el filtro, celdas combinadas y similares).

Haz clic en un cambio para ir a su celda, o en una celda coloreada para encontrar su cambio en la lista; **Cambió el resultado de una fórmula** enumera las fórmulas cuyos resultados cambiaron. En la parte superior se indica cuándo se guardó esa versión y se cuentan los cambios: «10 celdas cambiadas en 1 pestaña · 1 fila añadida · 1 pestaña quitada».

Para alinear las dos versiones, las filas se emparejan por una columna clave cuando la tabla la tiene (una columna de nombres, ids o fechas, toda rellena y sin repeticiones), o si no, por lo que contiene cada fila, y las fórmulas se comparan siguiendo sus referencias a través de las filas y columnas insertadas o eliminadas. Así, una fila insertada marca solo esa fila, no todas las que quedan debajo.

Bajo los cambios de cada pestaña, una línea indica cómo se alinearon sus filas.

- **Restaurar la versión 2**, en la parte superior, recupera esa versión completa, como una versión nueva: la que tenías se conserva entre las versiones, así que no se pierde nada. Si tienes cambios sin guardar, primero te pregunta, porque se descartan.
- **Restaurar esto** (la flecha de un cambio) deshace solo ese cambio: una celda como estaba (con su fórmula escrita para el lugar donde está ahora), una fila o columna añadida se quita, una quitada se devuelve a donde estaba, una pestaña añadida se quita, una quitada se devuelve y una renombrada recupera su nombre.
  - Es un cambio como cualquier otro: **Deshacer** lo revierte y **Guardar**, en la barra de la parte inferior, lo conserva.
- **Otra versión** compara con otra versión; **Volver a la hoja de cálculo** (o Esc) sale de la comparación.

Un agente también puede decírtelo: pregunta «¿qué cambiaste en mi presupuesto?» y te enumera los cambios como lo hace la comparación, celda por celda.

## Documentos LaTeX

Un documento LaTeX está formado por su código fuente (el archivo principal, main.tex, y los demás que lee, como un .bib de referencias) y sus imágenes, que LaTeX compone en páginas en la computadora donde se ejecuta la app. Editas el código fuente junto a sus páginas compuestas, como en Overleaf, como código o mostrado como un documento, y guardas el PDF, el archivo .tex o el proyecto completo.

![Un documento LaTeX: su código fuente a la izquierda y la página compuesta a la derecha](images/library-tex.webp)

- **Crear uno**:
  - pídeselo a un agente (“redacta estos resultados como un artículo corto en LaTeX, con las ecuaciones numeradas”) y mira cómo escribe el código fuente
  - **Nueva** en los **Archivos** de un proyecto, luego **LaTeX** ([o Nuevo documento LaTeX desde el cuadro de búsqueda](/?new=tex)), y elige con qué empezar: **Artículo**, **Informe**, **Libro o tesis**, **Carta**, **Presentación Beamer**, **CV o currículum**, **Tarea escolar**
  - **Ponencia de congreso** o **Póster** (los que el TeX de la computadora puede componer; una línea debajo nombra los demás y qué instalar para ellos).
  - Una ponencia de congreso tiene su **Estilo de artículo** bajo las tarjetas: **Dos columnas**, o, si pides **IEEE**, **ACM** o **Springer LNCS**, cada uno con su propia clase, su bloque de título, su estilo de bibliografía y un refs.bib para empezar.
  - Abre uno tuyo con **Abrir un archivo .tex o .zip** (un solo archivo, o la carpeta de un proyecto en un .zip; las imágenes PDF que contenga pasan a ser PNG).
- **El código fuente**: un documento de un solo archivo tiene una pestaña para él y otra para **Imágenes** (para añadirlas, cambiarles el nombre, ponerlas en una figura o quitarlas), y **+** junto a ellas tiene **Nuevo archivo**, **Nueva carpeta**, **Añadir imágenes** y **Añadir un archivo desde este dispositivo**.
  - Un documento de más de un archivo (un capítulo, una bibliografía, una imagen) muestra sus archivos como un árbol a la izquierda, y las pestañas son los archivos que tienes abiertos (consulta [El árbol de archivos](#the-files-tree)).
- **Código o Visual**, el interruptor sobre el código fuente: **Visual** muestra el código fuente como un documento mientras escribes, con títulos, palabras en negrita y cursiva, matemáticas dibujadas, viñetas y números en las listas, imágenes, figuras y tablas enmarcadas con sus pies, citas, referencias y etiquetas como pequeños chips, notas al pie plegadas en una marca (apunta a ella para leerla) y comentarios discretos.
  - Lo que contiene el cursor se muestra de nuevo como código fuente, para que lo cambies tal como es: el texto es el mismo de ambas maneras. El editor recuerda tu elección en este dispositivo.
- **Al escribir**, el editor ofrece lo que encaja: una barra invertida ofrece comandos de LaTeX, cada uno con lo que hace (con los `\newcommand` del propio documento y los de los paquetes que carga); `\begin{` ofrece entornos y pone el `\end{…}` correspondiente.
  - `\usepackage{` ofrece paquetes comunes e indica cuáles faltan en esta computadora;
  - `\cite{`, `\ref{` y `\includegraphics{` ofrecen las referencias, etiquetas e imágenes del documento: la clave de una cita muestra quién la escribió y qué es (“Knuth 1984 — The TeXbook”), y una etiqueta, de qué es título o pie (“Figura: El modelo”, “Sección: Introducción”).
  - En un teléfono la lista también se abre mientras escribes estos, en filas lo bastante grandes para tocarlas, cada una con lo que hace; toca una para elegirla (Return sigue empezando una línea nueva). Tab va al siguiente lugar por rellenar.
  - Los corchetes y `$` se cierran solos, y Enter después de un `\begin{…}` que hayas escrito pone su `\end{…}` debajo. Con el cursor en una fórmula (`$…$`, `\[…\]`, una ecuación, ecuaciones alineadas…), una tarjeta encima la muestra dibujada, con tus propios `\newcommand`.
- **Los menús**:
  - **Editar** (deshacer, **Buscar y reemplazar** con Ctrl+F, **Buscar en todos los archivos**, **Ir a la línea**, **Ir a la definición**, **Comentar o descomentar** con Ctrl+/, **Ordenar el código fuente** y **Reescribir con IA**)
  - **Insertar** (títulos, listas, una tabla, una figura con una imagen, ecuaciones, un símbolo, una referencia, una cita, una referencia cruzada, una nota al pie, un comentario, **Escribir con IA**, **LaTeX desde una imagen**, **Buscar una cita para esto**, y en **Más** un enlace, una cita textual, una demostración, un índice o un salto de página)
  - **Formato** (**Negrita** con Ctrl+B y **Cursiva** con Ctrl+I, que también devuelven las palabras a texto normal, subrayado, máquina de escribir, versalitas, superíndice y subíndice, **Tamaño del texto**, **Alineación**, **Color del texto** y **Borrar formato**), **Ver** y **Herramientas**, como palabras en la barra superior.
  - **Buscar en los menús** (la lupa, o Alt+/) encuentra cualquiera de ellos por sus palabras.
  - La barra de herramientas conserva **Negrita**, **Cursiva**, **Símbolos**, **Ecuación**, **Figura con una imagen**, **Contorno**, **Buscar y reemplazar**, **Mostrar esta línea en el PDF**, **Preguntar al agente** y, mientras hay palabras seleccionadas, **Reescribir**; en una ventana estrecha lo que no cabe se pliega en los menús, primero lo menos usado, y **Preguntar al agente** también está en **Herramientas**.
  - En un teléfono los menús están tras un solo botón. **Herramientas → Atajos de teclado** enumera las teclas.
- **Claves**: **Ver → Claves** tiene **Normal**, **Vim** y **Emacs**; el editor recuerda tu elección en este dispositivo. En Vim, `:w` guarda; en Emacs, C-x C-s; Ctrl+Enter compone en los tres.
- **Menús del clic derecho**: haz clic derecho en el código fuente (o pulsa la tecla de menú, o Shift+F10, para el menú en el cursor) para **Cortar**, **Copiar**, **Pegar**, **Comentar o descomentar**, **Negrita**, **Cursiva**, **Énfasis**, **Reescribir con IA**, **Ir a la definición**, **Mostrar esta línea en el PDF** e **Insertar** (una figura, una tabla, una ecuación, una cita o una referencia cruzada).
  - Haz clic derecho en una página de las páginas compuestas para **Ir a este lugar en el código fuente** y **Copiar las palabras** (las palabras seleccionadas, o la que está bajo el puntero). En un teléfono las mismas acciones están en los menús.
- **Ir a la definición**: Ctrl+clic (⌘+clic en una Mac) en el nombre dentro de un `\ref`, `\eqref`, `\cref` o `\autoref` (su `\label`), un `\cite` (su entrada en la bibliografía, o su `\bibitem`), un `\input` o `\include` (el archivo) o un `\includegraphics` (la imagen), o pon el cursor en él y pulsa F12, o elige **Editar → Ir a la definición** (también en el menú del clic derecho).
  - El archivo se abre con el nombre seleccionado; una imagen se abre en el lugar del código fuente. Con Ctrl pulsada, un nombre al que se puede ir muestra el puntero como una mano.
- **Buscar en todos los archivos** (**Editar → Buscar en todos los archivos**, o Ctrl+Shift+F): una pestaña **Búsqueda** junto a **Archivos** y **Contorno** (una hoja en una pantalla estrecha), que empieza con las palabras seleccionadas.
  - Enumera cada lugar de cada archivo del documento como su archivo y línea con las palabras, y un clic te lleva allí.
  - **Aa**, **ab** y **.\*** activan **Coincidir mayúsculas y minúsculas**, **Palabras completas** y **Expresión regular** (con `$1` para un grupo en lo que reemplaza); las opciones se recuerdan en este dispositivo. **Reemplazar todo** pone lo que escribiste en todos los lugares a la vez; desmarca un archivo para dejarlo fuera.
  - El editor de cada archivo recibe sus cambios como un solo paso, así que Deshacer en ese archivo los revierte.
- **Configuración del editor** (**Ver → Configuración del editor**): el **Tamaño del texto** del código fuente, **Ajustar líneas largas** y **Números de línea**, que se recuerdan en este dispositivo.
- **Ordenar el código fuente** (**Editar**): las líneas seleccionadas, o el archivo completo, con sangría según los entornos, elementos de lista y grupos `{ }` en que están (como hace latexindent), y las celdas de las filas de una tabla alineadas en sus `&` y `\\`.
  - Solo cambian los espacios, nunca las palabras de una línea, y el texto verbatim queda como está; Deshacer lo revierte.
- **Reescribir con IA**: selecciona palabras y elige **Más corto**, **Más claro**, **Más académico**, **Corregir gramática**, **Traducir a** un idioma, o **Explica cómo** (el botón **Reescribir** de la barra de herramientas, o **Editar → Reescribir con IA**).
  - El modelo auxiliar reescribe solo las palabras: todos los comandos, las matemáticas, las claves de `\cite`, `\ref` y `\label`, las direcciones y los comentarios quedan exactamente como están.
  - La reescritura se comprueba, y si omitió, cambió o inventó alguno de ellos (una cita que nadie citó, una fórmula que no es la misma), una tarjeta sobre el código fuente dice qué y no inserta nada.
  - Si no, la tarjeta muestra las palabras nuevas sobre las antiguas, palabra por palabra: **Aceptar** las inserta (un paso para deshacer; mientras el Control de cambios está activado, como cambios de la IA para aceptar o rechazar), **Reintentar** vuelve a pedirlo.
- **Escribir con IA** (Ctrl+K en el cursor, o **Insertar → Escribir con IA**): describe lo que va allí, como una ecuación, una tabla de resultados, un algoritmo, una figura TikZ o un párrafo, y el modelo auxiliar escribe el LaTeX para ese lugar, con el estilo y los paquetes del propio documento.
  - La tarjeta lo muestra antes de insertarlo, dibujado si es una ecuación, y dice primero qué líneas `\usepackage` añade al preámbulo; **Insertar** pone ambas cosas.
- **LaTeX desde una imagen**: pega una imagen en el código fuente (una captura de una ecuación, una foto de una tabla o de escritura a mano), suelta una sobre él, o usa **Insertar → LaTeX desde una imagen**, y elige **Su LaTeX** (o **Una figura**: la imagen pasa al proyecto en `figures/` con una figura donde está el cursor).
  - Un modelo que lee imágenes lo escribe como LaTeX, y lo muestra antes de insertarlo: el modelo auxiliar si ve imágenes; si no, uno a través de OpenRouter (la tarjeta indica cuál, y cuánto cuesta aproximadamente una imagen: una fracción de centavo); si no, Claude a través de Claude Code cuando has iniciado sesión en él; si no, uno de tus modelos Custom que vea imágenes.
- **Buscar una cita para esto** (**Insertar**): selecciona una afirmación, y se buscan en OpenAlex y arXiv artículos que la respalden, con búsquedas que escribe el modelo auxiliar, y luego se juzgan según sus resúmenes.
  - Cada uno muestra cuánto respalda la afirmación y por qué, con su resumen; **Citar** añade su BibTeX a la bibliografía (la entrada de doi.org o la propia de arXiv) y el `\cite` después de la afirmación, **Añadir** solo lo añade.
- **Revisar con IA** (**Herramientas**): las palabras seleccionadas, o el archivo completo, se leen en busca de errores de ortografía, gramática, puntuación y palabras equivocadas, nunca sus comandos, matemáticas, claves ni comentarios.
  - Las correcciones llegan en un panel junto al código fuente a medida que se encuentran, cada una con su motivo: haz clic en una para verla en el código fuente, **Aceptar** o descártala, **Aceptar todo**, o **Como cambios controlados** para ponerlas todas como cambios de la IA que revisar en **Comentarios**.
- **Símbolos** (Ω en la barra de herramientas, o **Insertar → Símbolo**): símbolos matemáticos por grupos (letras griegas, operadores, relaciones, flechas, paréntesis, acentos, operadores grandes y más), con un campo para encontrar uno por su nombre; los usados recientemente van primero. Un clic inserta su comando, entre `$…$` cuando el cursor no está en matemáticas, y carga el paquete que necesita.
- **Tablas**: **Insertar → Tabla** abre una cuadrícula para escribir las celdas: añade y quita filas y columnas, define la alineación de cada columna, una fila de encabezado, las líneas entre filas (**Booktabs**, **Con líneas**, **Todas las filas** o **Sin líneas**), líneas entre columnas, y un pie y una etiqueta para una tabla que LaTeX coloca.
  - Las filas copiadas de una hoja de cálculo se pueden pegar. Con el cursor en una tabla, **Insertar → Editar esta tabla** la vuelve a leer en la cuadrícula (tablas sin celdas combinadas).
- **Referencias**: **Insertar → Referencia de la web**, o **Buscar una referencia por DOI, id de arXiv o título** en la pestaña de una bibliografía: pega un DOI, un id de arXiv o su dirección, o escribe palabras del título o de los autores.
  - La app obtiene el BibTeX de doi.org, arXiv y Crossref (solo se envía lo que escribes) y enumera lo que encontró, cada uno con su BibTeX para revisarlo.
  - **Citar** lo añade a la bibliografía con una clave que ninguna otra entrada tiene y lo cita donde está el cursor; **Añadir** solo lo añade. Un documento sin bibliografía recibe un refs.bib, leído al final.
- **Ordenar la bibliografía** (**Ordenar** en la pestaña de una bibliografía, o en **Herramientas**):
  - marca lo que hacer, **Ordenar las entradas por clave**, **Combinar duplicados** (el mismo DOI, o el mismo título y año: se conserva una, con los campos que le faltaban, y las citas de las otras apuntan a ella)
  - **Corregir claves** (caracteres con los que BibTeX tropieza, una clave que comparten dos entradas, una cita cuya clave difiere de la de su entrada en las mayúsculas), **Completar los campos que faltan a partir de los DOI** (se consulta doi.org por cada entrada que carece de un lugar de publicación, un año, páginas…)
  - **Quitar las entradas que nadie cita** y **Escribir todas las entradas del mismo modo**, y luego **Estilo** enumera lo que cambiaría
  - **Postularse** lo hace como un solo cambio que se puede deshacer, y las citas del documento siguen las claves que cambiaron.
- **Ver**:
  - **Código** o **Visual**, **Contorno**, **Buscar en todos los archivos**, **Revisar ortografía** (el corrector ortográfico del navegador sobre las palabras, sin comandos ni matemáticas), **Claves**, **Configuración del editor**
  - **Plegar todo** y **Desplegar todo** (los entornos, secciones, el preámbulo y los grupos largos también se pliegan con las flechas junto a los números de línea), **Mostrar esta línea en el PDF**
  - **Páginas oscuras** (las páginas se muestran claras sobre fondo oscuro, en el tema oscuro) y **Presentar las páginas** (una a una sobre toda la pantalla: las flechas avanzan y retroceden, Esc sale; una charla en beamer se muestra como diapositivas).
- **Herramientas**:
  - **Recompilar ahora**, **Recompilar mientras escribes**, **Borrador: imágenes como recuadros**, **Detener en el primer error**, **Borrar los archivos en caché**, **Componer con** (el motor), **Revisar con IA**, **Ordenar la bibliografía**
  - **Conteo de palabras** (las palabras del texto, los títulos, y los pies y notas al pie, con los títulos, figuras, tablas y fórmulas, contadas como lo hace texcount, para **Todo el documento** o un solo archivo), **Comparar versiones**, **Poner nombre a esta versión**, **Control de cambios**, **Aceptar todos los cambios**, **Rechazar todos los cambios**
  - **Mostrar el registro**, **Abrir el PDF**, **Pedir al agente que los corrija** (cuando hay errores) y **Atajos de teclado**.
- **Comentarios**: selecciona palabras en el código fuente y **Comentar** (se muestra sobre las palabras), **Insertar → Comentar** o Ctrl+Alt+M para escribir uno.
  - aparece en **Comentarios** junto al código fuente (**Ver → Comentarios**, o el botón de comentarios de la barra de herramientas con cuántos hay abiertos; una hoja en un teléfono), con sus palabras marcadas en el código fuente, y se mantiene sobre ellas aunque el texto cambie.
  - Cada uno tiene **Respuesta**, **Resolver** y, en su menú, **Editar** y **Eliminar**; los resueltos están a un clic.
  - Los comentarios se guardan con el documento, y un agente al que le preguntes sobre él los lee, los responde y los resuelve, o añade los suyos: **Resolver con IA**, en un comentario o en la parte superior de **Comentarios** para los de todos los archivos, hace que uno haga los cambios que piden ([Resolver comentarios con IA](#resolve-comments-with-ai)).
  - Un archivo .tex que abres desde [Archivos](/guide/files-git#edit-word-excel-csv-and-latex-files) también tiene comentarios, que la app guarda junto al archivo.
- **Control de cambios** (**Herramientas → Control de cambios**), como en Overleaf: mientras está activado, lo que escribes se marca como insertado (subrayado en verde) y lo que eliminas se queda donde estaba, tachado en rojo, como quitado; apunta a uno para ver quién lo hizo y cuándo.
  - Los cambios esperan en **Comentarios** junto al código fuente, encima de los comentarios, cada uno con quién y cuándo: haz clic en uno para ir a él, **Aceptar** lo conserva, **Rechazar** devuelve el texto como estaba, y **Aceptar todo** y **Rechazar todo** (también **Herramientas → Aceptar todos los cambios** y **Rechazar todos los cambios**) deciden todos;
  - Deshacer revierte cualquiera de estos. Las páginas se componen como si todos los cambios estuvieran aceptados.
  - Los cambios se guardan con el documento, y mientras el Control de cambios está activado, lo que un agente cambia al guardar se marca como del agente, y lo que aceptas de la IA en el editor (una reescritura, una corrección, LaTeX que escribió, una revisión) como de la IA, para que lo aceptes o lo rechaces;
  - un agente al que se lo pidas también puede aceptarlos o rechazarlos. Es para documentos que conservas como propios de la app: un archivo abierto desde Archivos conserva solo su texto.
- **Comparar versiones** (**Herramientas → Comparar versiones**): elige una versión anterior para ver las líneas añadidas y quitadas de cada archivo desde entonces, **Lado a lado** o **Uno debajo del otro**, frente a lo que hay ahora en el editor. **Recuperar** devuelve un archivo a como estaba en esa versión (queda sin guardar hasta que guardes, y Deshacer lo revierte).
- **Poner nombre a esta versión** (**Herramientas**): dale un nombre a la última versión, como “Enviada a ICML” (tus cambios se guardan antes). El lápiz junto a una versión en **Comparar versiones** nombra cualquiera de ellas, o cambia o borra su nombre.
  - Los nombres se muestran en **Comparar versiones** y en **Versiones**, y una versión con nombre se conserva más allá de las 40 más recientes (consulta [Volver a una versión anterior](#go-back-to-an-earlier-version)).
- **Composición**: las páginas siguen lo que escribes, un momento después de que te detengas. Donde el código fuente y las páginas están lado a lado, **Recompilar** (Ctrl+Enter) y su flecha están en la parte superior de las páginas, junto al zoom.
  - **Recompilar** compone de inmediato, y su flecha tiene:
    - **Componer con** (abajo) y **Recompilar mientras escribes** (para desactivarlo)
    - **Borrador: imágenes como recuadros** (más rápido: cada imagen se dibuja como un recuadro con su nombre), **Detener en el primer error** (TeX se detiene allí en lugar de seguir más allá de lo que puede recuperar)
    - **Borrar los archivos en caché** (lo que se conservó de composiciones anteriores, como las referencias cruzadas y la bibliografía, se descarta y se compone desde cero), **Mostrar el registro** y **Abrir el PDF**
  - debajo, cuánto tardó la última composición y lo máximo que puede tardar una (45 segundos). Borrador y Detener en el primer error se recuerdan en este dispositivo.
  - **Componer con** es el motor: **pdfLaTeX** (el habitual), **XeLaTeX** (cualquier idioma, y las fuentes de esta computadora) o **LuaLaTeX**; también está en **Herramientas → Componer con**.
  - A medida que el lado de las páginas se estrecha, el recuento de páginas, **Presentar las páginas**, **Abrir el PDF** y **Buscar en las páginas** ceden primero (cada uno está también en los menús, o a una tecla de distancia), y luego la palabra de Recompilar (su ▷ se queda).
  - Las páginas se acercan y se alejan y **Ajustar al ancho**; el cuadro de página sobre ellas indica qué página está a la vista y va a la que escribas; **Presentar las páginas** está junto a él. Haz doble clic en un lugar de una página para ir a su línea en el código fuente.
- **Las palabras de las páginas compuestas**: **Buscar en las páginas** (la lupa sobre ellas, o Ctrl+F después de hacer clic en ellas) marca cada coincidencia en las páginas; Enter va a la siguiente (Shift+Enter a la anterior), y el código fuente muestra su línea. Las palabras seleccionadas en una página con el mouse van a su lugar en el código fuente, también seleccionadas allí.
- **Errores y advertencias** se muestran bajo el código fuente y junto a sus líneas: haz clic en uno para ir a él, o **Pedir al agente que los corrija**.
  - Junto a cada uno, **Explicar** dice con palabras sencillas qué significa y por qué ocurrió allí, y **Corregir** (para un error) hace que el modelo auxiliar cambie las líneas de las que proviene, mostrado como un cambio para aceptar, sin empezar una sesión. **Log** muestra todo lo que dijo TeX.
- **Comprobado mientras escribes**: antes de que TeX se ejecute, lo que seguro va a fallar se marca donde está: un `\begin` sin su `\end`, una llave o un `$` que quedó abierto, un `\ref` a una etiqueta que ningún archivo del documento define y, cuando todas las bibliografías son del propio documento, un `\cite` de una clave que ninguna tiene.
- **Comprobar antes de enviar** (**Herramientas**): elige el congreso o la revista, y comprueba el artículo como lo harían la secretaría y los revisores:
  - sus referencias (contra su bibliografía, y en línea: si existen, si sus autores, años y lugares de publicación son correctos, si un preprint se ha publicado desde entonces)
  - si te delata, sus páginas y fuentes, las partes que exige el congreso o la revista, y los números de sus tablas.
  - Cada hallazgo muestra su línea, con **Corregir** donde un cambio es seguro o **Preguntar al agente**, y **Añadir como comentarios** los pone sobre sus palabras. Consulta [Comprobar un artículo antes de enviarlo](/guide/researchers#check-a-paper-before-you-submit).
- **Herramientas → Tu artículo**: **Prepararlo para la versión final** y **Pasar a otra plantilla** se lo piden al agente junto al editor, con una petición escrita a partir de las reglas del congreso o la revista; **Revisarlo como lo harían los revisores**, **Responder a las revisiones** y **Crear una charla, un póster y un hilo** abren esas apps con el artículo ya rellenado. Consulta [Versión final, otra plantilla y tu artículo en las apps](/guide/researchers#camera-ready-another-template-and-your-paper-in-the-apps).
- **Demostraciones**:
  - **Herramientas → Comprobar una demostración…** le pide al agente junto al editor que compruebe la demostración que está en el cursor (o las líneas que seleccionaste) paso a paso, **Herramientas → Formalizar en Lean…** para enunciar ese teorema en Lean y acordarlo contigo antes de demostrarlo
  - **Herramientas → Explorar una conjetura…** para averiguar si la afirmación que está allí es falsa, conocida o abierta.
  - Las tres solo rellenan el cuadro para que lo envíes. Consulta [Demostraciones: comprobarlas con Lean](/guide/researchers#proofs-checking-them-with-lean).
- **El paquete de arXiv**: **Exportar → Paquete de arXiv (.zip)** crea un .zip para subir a arXiv, sin los comentarios, solo con los archivos que usa el artículo y el .bbl, compuesto antes para ver que se genera bien. Consulta [El paquete de arXiv](/guide/researchers#the-arxiv-package).

En un teléfono, o donde la ventana es demasiado estrecha para ver ambos lado a lado, **Código fuente LaTeX** y **Vista previa** son dos pestañas al principio de la barra de herramientas, junto a **Recompilar**, y el motor está en la flecha de **Recompilar** y en **Herramientas**. Se guarda solo mientras editas, y una línea en la parte inferior dice **Guardado** o **Guardando…** (consulta [Editar juntos, en directo](#edit-together-live)); **Guardar** (Ctrl+S) conserva una versión ahora.

LaTeX tiene que estar instalado en la computadora donde se ejecuta la app (TeX Live o MiKTeX). Sin un motor TeX, un documento LaTeX se conserva y se edita igualmente, pero no se compone, y el editor indica qué instalar. Cuando la composición informa de que falta una clase o un paquete de TeX, Hydor intenta instalarlo y luego lo reintenta en el mismo entorno aislado.

En Debian o Ubuntu usa paquetes de TeX conocidos y, cuando está disponible, el índice de archivos de TeX; en Fedora usa DNF. Estas instalaciones del sistema necesitan un permiso de instalación no interactiva que ya exista. Con TeX Live nativo en macOS y Linux, incluido BasicTeX, usa `tlmgr` en modo de usuario. MiKTeX usa su instalador automático configurado.

Los artículos IEEE, ACM y Springer LNCS necesitan las clases de las editoriales (en Debian o Ubuntu, `texlive-publishers`; el artículo ACM también necesita `texlive-fonts-extra`); MacTeX las incluye. Si falta un archivo del proyecto o una instalación no puede terminar, igualmente se muestra un diagnóstico.

TeX trabaja en una carpeta propia: un documento no puede leer ni cambiar otros archivos ni ejecutar programas, y donde bubblewrap está instalado, TeX también se ejecuta en su entorno aislado (LuaLaTeX solo se ejecuta allí).

### El árbol de archivos

Un documento de LaTeX de más de un archivo (capítulos, una bibliografía, imágenes) muestra sus archivos como un árbol a la izquierda del código fuente, en una pantalla ancha. **Ver → Archivos** lo muestra y lo oculta, y la app lo recuerda en este dispositivo. El panel tiene tres pestañas, **Archivos**, **Contorno** y **Búsqueda** (**Ver → Contorno** lo abre en el contorno, **Editar → Buscar en todos los archivos** en la búsqueda).

En un teléfono, o en una ventana estrecha, **Archivos**, al principio de la fila de pestañas sobre el código fuente, abre el árbol en una hoja desde la parte inferior.

- **Qué muestra**: primero el archivo principal, marcado como **principal**, y después las carpetas y los archivos que usa el documento, en un orden con sentido: en cada carpeta, primero sus carpetas, luego sus fuentes (los capítulos en el orden en que los lee el documento), su bibliografía, sus estilos y clases, sus imágenes, sus datos y el resto.
  - Lee el documento como lo hace TeX: lo que incluyen `\input`, `\include`, `\subfile` y `\import`, las bibliografías de `\bibliography` y `\addbibresource`, las imágenes de `\includegraphics` (que se encuentran con `\graphicspath` y las extensiones que prueba TeX), los estilos y las clases propios del documento que cargan `\usepackage` y `\documentclass`, los listados y los datos de las gráficas.
  - Lo que está comentado no cuenta.
- **Sin usar**: los archivos que el documento conserva pero no lee aparecen en gris bajo **Sin usar**, después de los demás. Siguen en el documento (y en su .zip), y solo se componen cuando algo los lee.
- **Abrir un archivo**: haz clic en él.
  - Una fuente o una bibliografía se abre en su editor, como una pestaña; una imagen se muestra en lugar del código fuente, con su tamaño, el lugar donde la usa el documento (haz clic para ir a esa línea), **Insertar como figura**, **Copiar su nombre**, **Cambiar nombre** y **Quitar**.
  - El archivo que estás viendo aparece marcado en el árbol. Las pestañas sobre el código fuente son los archivos que tienes abiertos, cada una con × para cerrarla.
- **Cambiarlas**: el **+** del árbol tiene **Nuevo archivo**, **Nueva carpeta**, **Añadir imágenes** y **Añadir un archivo desde este dispositivo**.
  - El **⋯** de una carpeta tiene lo mismo, dentro de esa carpeta, y además **Cambiar nombre** y **Eliminar** (con los archivos que contiene); el **⋯** de un archivo, o un clic derecho sobre él, tiene **Cambiar nombre** y **Eliminar**. Un nombre con una barra pone el archivo en una carpeta (`chapters/intro.tex`).
  - Al cambiar el nombre de un archivo o una carpeta, o al moverlos, también cambia el lugar donde el documento los nombra (`\input`, `\includegraphics`, `\bibliography`…), tal como los nombraba (desde la carpeta de `\graphicspath`, sin la extensión).
  - En una computadora, arrastra archivos y carpetas sobre una carpeta para moverlos a ella (sobre **main.tex**, para llevarlos al nivel superior), y suelta archivos de tu computadora sobre una carpeta para añadirlos a ella. Una carpeta nueva se conserva cuando tiene algo dentro.

Un archivo .tex abierto desde Archivos muestra los archivos de su documento de la misma manera, con lo que TeX toma de su carpeta tal cual (imágenes, estilos, clases, datos) en gris, para consultarlo (consulta [Editar archivos de Word, Excel, CSV y LaTeX](/guide/files-git#edit-word-excel-csv-and-latex-files)).

## Comentar un PDF de LaTeX

En **Vista previa**, selecciona texto y elige **Añadir un comentario al PDF**, o elige **Añadir un comentario al PDF** en la barra de herramientas de la vista previa y luego haz clic o toca un punto de la página. En una computadora de escritorio, el menú del clic derecho del PDF añade un comentario en la posición del puntero o sobre el texto seleccionado. Escríbelo en **Comentarios** y después elige **Resolver con IA** para pedir una revisión.

El agente ve la página del PDF, la posición y las palabras citadas, y la ubicación en el código fuente cuando SyncTeX puede asignarla; al guardar el LaTeX revisado, la vista previa se vuelve a compilar. Un marcador sigue al texto seleccionado cuando hay exactamente una coincidencia en el PDF revisado. Todos los hilos permanecen en **Comentarios**. Los comentarios se conservan con el proyecto de LaTeX (un archivo .tex local usa el almacenamiento de comentarios que ya tiene); los marcadores no afectan al PDF exportado.

## Cuadernos

Un cuaderno conservado es un cuaderno de Jupyter que la app guarda por ti: celdas de texto y celdas de código, cada celda de código con lo que mostró su última ejecución (texto, tablas, gráficos, imágenes, errores). Se abre en la misma vista que un cuaderno en Archivos (consulta [Ejecutar un cuaderno de Jupyter](/guide/files-git#run-a-jupyter-notebook)), con versiones, una imagen suya entre los archivos del proyecto y una dirección propia, y se guarda como un archivo .ipynb, un script de Python, un PDF o una página web.

![Un cuaderno con una celda de texto, una celda de código con su salida y una celda de código que aún no se ha ejecutado](images/library-notebook.webp)

- **Crear uno**: pídeselo a un agente («hazme un cuaderno que muestre en un gráfico mis gastos mensuales a partir de este CSV»), o elige **Nueva** en los **Archivos** de un proyecto y luego **Nuevo cuaderno** ([o Nuevo cuaderno desde el cuadro de búsqueda](/?new=notebook)): su nombre como encabezado y una celda de código vacía, o el tuyo con **Abrir un cuaderno (.ipynb)**.
  - Un cuaderno que un agente escribió y ejecutó como archivo se conserva con sus salidas.
- **Ejecutar**: el botón del kernel en la parte superior (**Sin kernel** hasta que se ejecuta uno) elige el entorno de Python en el que se ejecuta su código, entre los de esta computadora, con **Ejecutar todas las celdas**, **Interrumpir**, **Reiniciar el kernel** y **Borrar todas las salidas** a su lado (en un teléfono, en una fila bajo la barra).
  - Un cuaderno conservado se ejecuta en una carpeta propia dentro de la carpeta de datos de la app: lo que su código escribe allí (datos que descarga, modelos que guarda) se queda con él, y desaparece cuando lo eliminas.
- **Celdas**: como en Archivos, haz clic en una celda de código para editarla, haz doble clic en una celda de texto, ejecuta una con Shift+Enter o Ctrl+Enter, y mueve, añade o elimina celdas con sus herramientas.
  - Las herramientas de una celda también tienen **Preguntar a un agente sobre esta celda** y **Más para esta celda** (⋯), que abre el menú de la celda, igual que un clic derecho: ejecutar la celda, las de arriba o las de abajo, copiar, cortar, pegar, duplicar, dividir, combinar, cambiar su tipo, borrar o plegar su salida ([el menú de la celda](/guide/files-git#write-and-run-cells)).
  - **Más** (⋯) en la barra tiene **Ejecutar todas las de arriba**, **Ejecutar esta y las de abajo**, **Ejecutar todas las de abajo**, **Contorno** (los encabezados de Markdown, para ir a ellos) y **Atajos de teclado**.

Lo que muestra una ejecución aparece al instante, pero queda sin guardar hasta que eliges **Guardar** (Ctrl+S) en la barra inferior; **Descartar** vuelve a la versión conservada. Cada vez que guardas se crea una versión, con sus salidas incluidas. Una versión anterior que estés viendo se muestra tal como era, sin nada que editar ni ejecutar.

## Diagramas

Un diagrama es un diagrama de flujo, un organigrama, un mapa mental, un proceso con carriles, una arquitectura de red o de nube, un diagrama UML o de base de datos (ER), un diagrama de secuencia, una línea de tiempo o una pizarra de notas adhesivas, dibujado como en draw.io, Lucidchart o Visio: formas que colocas donde quieras, y conectores que las unen y las siguen cuando se mueven.

![Un diagrama abierto en su editor: las formas para elegir a la izquierda, el diagrama de flujo en el centro y su aspecto y disposición a la derecha](images/library-diagram.webp)

Puede tener varias páginas, cada una en una pestaña en la parte inferior. Los agentes los dibujan por ti (dicen qué se une con qué, y la app lo ordena), y tú los cambias como quieras.

### Crear un diagrama

**Nueva** en los **Archivos** de un proyecto, luego **Diagrama** ([o Nuevo diagrama desde el cuadro de búsqueda](/?new=diagram)): cambia su **Nombre** si quieres y pulsa **Crearla**, para tener una página en blanco donde dibujar. O **Abrir un archivo de draw.io o Mermaid**: un archivo .drawio (o un .svg o .png guardado por draw.io con su diagrama dentro), o texto de Mermaid (.mmd).

O descríbelo en el cuadro de arriba, **Descríbelo y un agente lo crea** («un diagrama de flujo de cómo gestionamos un reembolso»), o elige un tipo debajo o en **Más tipos** (un diagrama de flujo, un proceso con carriles, un árbol de decisiones, un organigrama, un mapa mental, una arquitectura de sistema, un esquema de base de datos, un diagrama de secuencia, una máquina de estados, una línea de tiempo…: [Creado con IA a partir de un tipo](#made-with-ai-from-a-kind)).

El agente dice qué contiene y qué se une con qué; la app ajusta el tamaño de cada forma a sus palabras y las ordena, y tú ves cómo crece mientras el agente lo escribe.

### Dibujar y conectar

El editor del diagrama tiene las formas a la izquierda, la página en el centro y el panel de formato a la derecha (**Panel de formas** y **Panel de formato**, en los extremos de la barra de herramientas, los muestran y los ocultan; junto a una conversación y en un teléfono se abren sobre la página).

- **Añadir formas**: haz clic en una del panel de formas para ponerla en el centro de lo que se ve (junto a la forma seleccionada, si hay una), o arrástrala adonde quieras; si la sueltas en un contenedor (un cuadro de grupo o un carril), queda dentro.
  - Los grupos del panel: **General**, **Conectores**, **Diagrama de flujo**, **Contenedores**, **UML**, **Entidad-relación**, **BPMN**, **Red y nube** (iconos de servidores, bases de datos, teléfonos, routers, usuarios…) y **Notas adhesivas**. **Buscar formas e iconos** encuentra cualquiera de ellos, y también todos los iconos de la biblioteca de iconos de la app.
  - Un doble clic en un espacio vacío muestra algunas formas para añadir allí; la barra de herramientas añade **Texto**, una **Nota adhesiva**, un **Icono** y una **Imagen** de este dispositivo.
- **Conectar**: apunta a una forma y aparecerán cuatro flechas azules a su alrededor.
  - Haz clic en una para añadir una forma igual en esa dirección, unida a la primera y lista para escribir; arrastra una sobre otra forma para unir las dos (sobre uno de sus pequeños círculos, para fijar el conector a ese punto), o hacia un espacio vacío para crear allí una forma nueva.
  - Un conector unido a formas las sigue cuando se mueven.
- **Seleccionar y mover**: haz clic para seleccionar (Mayús+clic selecciona más; un arrastre sobre un espacio vacío selecciona lo que abarca), y arrastra para mover.
  - Al moverla, unas guías rosadas finas la alinean con las otras formas, y se ajusta a ellas, a huecos tan anchos como los que hay entre ellas o a la cuadrícula; unas etiquetas rosadas pequeñas indican a qué distancia está la forma más cercana en cada lado.
  - Ctrl+arrastrar (⌥ en Mac) arrastra una copia; Alt+arrastrar (⌘ en Mac) la mueve sin ajustarla a nada; Mayús la mantiene en línea recta; las teclas de flecha la mueven un píxel (con Mayús, un paso de la cuadrícula). Lo que contiene un contenedor se mueve con él.
- **Cambiar el tamaño y girar**: arrastra un tirador: sus bordes se alinean con los de las otras formas (sus bordes y sus centros), o la hacen tan ancha o tan alta como otra forma (aparece un **=** en las dos); si no, van a la cuadrícula, con las mismas guías rosadas, y una etiqueta muestra su ancho y su alto.
  - Alt (⌘ en Mac) cambia el tamaño sin ajustar, y Mayús mantiene las proporciones de la forma (manda el borde que más muevas). El tirador redondo de arriba la gira (se detiene en pasos de 15°; con Mayús gira libremente).
  - Con varias seleccionadas, un marco discontinuo las rodea a todas: arrastra sus tiradores para cambiarles el tamaño juntas (con las mismas guías, y Mayús para mantener sus proporciones), y su tirador redondo para girarlas juntas alrededor de su centro (una etiqueta muestra el ángulo).
- **Una forma tras otra**: con una forma seleccionada, **Tab** añade una copia a su derecha, unida a ella, seleccionada y lista para escribir; **Mayús+Tab** la añade debajo. Sigue pulsando Tab para construir una cadena.
- **Imágenes desde el escritorio**: suelta archivos de imagen en la página y entrarán donde los sueltes (varios a la vez, con un solo paso para deshacer).
- **Palabras**: haz doble clic en una forma o en un conector (o pulsa Intro) para escribir en él; o simplemente empieza a escribir con una forma seleccionada. Esc o un clic en otro sitio lo termina. En una clase, una entidad o una tabla, un doble clic en sus filas las edita, una fila por línea (`---` dibuja una línea entre las partes).
- **Conectores**: selecciona uno para ver sus extremos (arrastra uno hacia otra forma o punto), el centro de cada tramo (arrástralo de lado para mover ese tramo; conserva los quiebres que hagas) y el tirador de sus palabras (arrástralo a lo largo del conector). Los conectores rectos y curvos muestran en su lugar sus puntos: arrastra uno, o el punto entre dos para añadir otro.

### Estilo, texto y orden

El panel de formato muestra lo que está seleccionado:

- **Estilo**: un aspecto ya preparado (un relleno y una línea que combinan, en dieciséis colores), **Rellenar** (con un **Degradado**), **Línea** (su color, grosor y guiones), **Esquinas**, **Opacidad**, **Sombra** y **Dibujado a mano** (como en una pizarra).
- **Conector**: su línea, **Curso** (**Ángulos rectos**, **Recto** o **Curvo**), sus **Termina** (una flecha, un triángulo hueco, rombos, puntos, barras y las patas de gallo de los diagramas ER), **Intercambiar los extremos**, **Curvas redondeadas**, **Fluido** (guiones que corren por él), **Quitarle los quiebres**, y palabras **Cerca de los extremos** («1», «0..*»).
- **Texto**: **Fuente** (sans serif, serif, monoespaciada o manuscrita), su tamaño, **Negrita**, **Cursiva**, **Subrayado**, su color, **Alinear** en horizontal y en vertical, y dónde van las **Palabras** (dentro, o debajo, encima o al lado de la forma).
- **Forma**: su **Tipo** (un cuadro se convierte en un rombo, un cilindro, una nube… conservando sus palabras y su aspecto), **Cambiar el icono**, **Reemplazar la imagen**, las filas de una clase o de una tabla, un **Enlace** que abre y una **Nota** que se muestra al apuntar a ella.
- **Ordenar**:
  - su lugar y tamaño, **Girar**, **Voltear en horizontal** y **Voltear hacia abajo**, **Traer al frente**, **Traer adelante**, **Enviar atrás**, **Enviar al fondo**, **Grupo** y **Desagrupar**, **Bloquear**
  - **Copiar estilo** y **Pegar estilo** (el aspecto de la forma o del conector seleccionado, aplicado a otros: el relleno y la sombra de una forma solo pasan a formas, los extremos y el flujo de un conector solo pasan a conectores, y el color, el grosor y los guiones de la línea y el aspecto de las palabras pasan a ambos)
  - con varias seleccionadas, alinear (**Alinear a la izquierda**, **Alinear al centro**… **Alinear abajo**), **Distribuir en horizontal** y **Distribuir en vertical**, y **Mismo tamaño**.

Sin nada seleccionado, muestra la página: su **Nombre** y **Fondo**, **Mostrar la cuadrícula**, **Ajustar a la cuadrícula y a las guías**, **Dibujarlo todo a mano**, el tamaño de la cuadrícula, la **Fuente** de todas las palabras, **Todas las formas** (un aspecto ya preparado para todas ellas) y **Disposición**.

### Ordenar el diagrama

**Disposición** (en el panel de formato sin nada seleccionado, o **Ordenar → Disposición**) coloca de nuevo todas las formas según lo que se une con qué, y sus conectores se trazan otra vez: **Flujo hacia abajo** y **Flujo hacia la derecha** (un diagrama de flujo, en capas, con pocos cruces), **Árbol** y **Árbol horizontal** (un organigrama), **Mapa mental** (la primera forma en el centro y sus ramas alrededor), **Anillos**, **Círculo** o **Cuadrícula**. Los carriles siguen siendo carriles, con el flujo cruzándolos, y un contenedor crece alrededor de lo que contiene. **Deshacer** lo deja como estaba.

### Páginas, menús y teclas

Las pestañas de la parte inferior son las páginas del diagrama: **+** añade una, un doble clic cambia su nombre, y un clic derecho muestra **Cambiar nombre**, **Duplicar**, **Mover a la izquierda**, **Mover a la derecha** y **Eliminar**.

Los menús junto al título lo contienen todo: **Editar** (deshacer, cortar, copiar, pegar, duplicar, eliminar, **Copiar estilo**, **Pegar estilo**, seleccionar, **Buscar y reemplazar**), **Ver** (zoom, **Ajustar a la página**, la cuadrícula, los paneles), **Insertar** (texto, una nota adhesiva, un icono, una imagen, un cuadro de grupo, una tabla, **Desde Mermaid…**, **Desde un archivo de draw.io…**, una página), **Ordenar** (orden, alinear, distribuir, agrupar, bloquear, **Conector**, **Disposición**) y **Archivo** (**Descargar como imagen…**, **Copiar como imagen**, **Atajos de teclado**).

Un clic derecho (o la tecla de menú, o Mayús+F10; en un teléfono, una pulsación larga) sobre una forma o un conector muestra las mismas acciones para lo seleccionado: **Cortar**, **Copiar**, **Pegar**, **Duplicar**, **Eliminar**, **Orden**, **Alinear** y **Distribuir** con varias seleccionadas, **Grupo**, **Desagrupar**, **Bloquear**, **Copiar estilo**, **Pegar estilo**, y para un conector **Conector** (**Ángulos rectos**, **Recto**, **Curvo**, **Intercambiar los extremos**), **Añadir una forma unida a esta** y **Preguntar al agente sobre esto**.

En la página misma muestra **Pegar**, **Añadir una forma aquí**, **Seleccionar todo**, **Ajustar a la página** y **Ordenar**.

Haz zoom con Ctrl+rueda o pellizcando, desplázate con la rueda, con un arrastre con Espacio pulsado o con el botón central, o con dos dedos. Copiar y pegar funcionan entre diagramas y ventanas, y al pegar formas de draw.io, texto de Mermaid, una imagen o palabras se crea lo que corresponda.

Teclas:

| Teclas | Qué hacen |
| --- | --- |
| Ctrl+Z, Ctrl+Shift+Z | Deshacer y rehacer |
| Ctrl+C, Ctrl+X, Ctrl+V, Ctrl+D | Copiar, cortar, pegar y duplicar |
| Ctrl+G, Ctrl+Shift+G | Agrupar y desagrupar |
| Ctrl+], Ctrl+[ | Adelante y atrás (con Mayús, al frente y al fondo) |
| Ctrl+Shift+L | Bloquea |
| Ctrl+Alt+C, Ctrl+Alt+V | Copiar y pegar un estilo |
| Tab, Shift+Tab | Añadir una forma conectada |
| Ctrl+A | Selecciona todo |
| Ctrl+F | Busca |
| Ctrl+0 | El tamaño real |
| Ctrl+Shift+H | Ajusta a la página |
| Ctrl+S | Guarda |
| Ctrl+/ | Los muestra todos |

Los cambios quedan sin guardar hasta que pulses **Guardar**; **Descartar** vuelve a la versión conservada.

### Traer draw.io y Mermaid

**Insertar → Desde un archivo de draw.io…** trae las páginas de un archivo de draw.io como páginas nuevas (sus formas, conectores, contenedores, grupos, tablas y aspectos; los stencils de draw.io, como los iconos de AWS, entran como cuadros con sus nombres, y una nota lo indica). **Insertar → Desde Mermaid…** convierte un diagrama de flujo, un mapa mental, o un diagrama de clases, ER, de estados o de secuencia de Mermaid en formas y conectores que puedes cambiar, ya ordenados. **Exportar** lo devuelve como un **Archivo de draw.io (.drawio)** ([Exportar a un archivo](#export-to-a-file)).

### Descargar

**Archivo → Descargar como imagen…** guarda la página (o **Solo la selección**) como **PNG** (de 1× a 4× su tamaño) o **SVG**, con un **Fondo transparente** u **Oscuro** si quieres; **Copiar como imagen** la pone en el portapapeles, para pegarla en un mensaje o en un documento.

**Exportar**, arriba, guarda todo el diagrama como una imagen, un SVG, un PDF, un archivo de draw.io o una página web ([Exportar a un archivo](#export-to-a-file)), y su propia dirección lo muestra para desplazarlo y hacer zoom.

## Tableros

Un tablero reúne tarjetas de respuesta: los gráficos, las cifras clave, las previsiones, las tablas, las listas de comprobación y otras tarjetas con las que responden los agentes, fijadas desde sus respuestas y colocadas en una cuadrícula que tú organizas. Mantén las ventas de esta semana junto a tu racha de lectura y el clima, y vuelve a ellas en lugar de preguntar otra vez.

![Un tablero de tarjetas fijadas: cifras clave, un gráfico de ventas y una previsión del clima](images/library-board.webp)

### Fijar una tarjeta en un tablero

Apunta con el cursor a una tarjeta de respuesta en una respuesta (en un teléfono, tócala), abre su menú **Más** (…) en la esquina superior derecha y elige **Fijar en un tablero**:

1. **Su título en el tablero** es el título propio de la tarjeta: cámbialo si quieres.
2. En **Fijar en**, haz clic en uno de tus tableros (el último que modificaste aparece primero), o en **Nuevo tablero…**, escribe su nombre y haz clic en **Fijar** (o pulsa Enter).

Una nota te dice adónde fue, con **Abrir**. El tablero guarda una copia de la tarjeta tal como está ahora: sus datos, su título, y la conversación y la respuesta de las que viene. Fijar funciona dondequiera que se muestren tarjetas de respuesta: en una conversación, en los seguimientos de una ejecución de una app, en el **Historial** de una tarea programada y en la galería de tarjetas de respuesta. Un tablero admite hasta 100 tarjetas.

### Organizar un tablero

Un tablero se abre en su propia página, como cualquier otra cosa que guardas, con sus tarjetas dibujadas tal como estaban en la respuesta, en el tema claro u oscuro que uses. En una computadora se colocan en una cuadrícula de doce columnas; en una ventana más estrecha, en dos; en un teléfono, una debajo de otra.

Sobre cada tarjeta están su título y una línea como “Fijada hace 2 días · desde Informe semanal de ventas”: haz clic en el nombre de la conversación para abrirla en esa respuesta. Cuando la tarjeta muestra el mismo título como encabezado propio, la línea de arriba omite el título, para que lo leas una sola vez.

Una tarjeta que se mantiene al día por sí sola indica en su lugar cuándo se actualizó por última vez ([Mantener las tarjetas al día](#keep-cards-up-to-date)).

Apunta con el cursor a una tarjeta (en un teléfono, sus botones siempre están visibles) para ver:

- **Tamaño**: **S** (un cuarto del ancho), **M** (un tercio), **L** (la mitad) o **Panorámico** (todo el ancho).
- **Pantalla completa**: la tarjeta sola, lo más ancha que quepa.
- **Más** (…): **Actualizar ahora** y **Mantenerla al día…** ([Mantener las tarjetas al día](#keep-cards-up-to-date)), **Cambiar nombre** (o haz doble clic en su título), **Subir** y **Bajar**, **Guardar como imagen**, **Abrir la conversación** (o la ejecución de la app, o la tarea programada, de la que viene) y **Quitar** (una nota incluye **Deshacer**).

En una computadora, arrastra una tarjeta por el asa a la izquierda de su título para moverla. Cada cambio se guarda al instante, como una versión nueva: **Versiones**, en la parte superior, las muestra todas y recupera una anterior ([Volver a una versión anterior](#go-back-to-an-earlier-version)).

**Guardar el tablero como imagen**, el botón de imagen en la parte superior, guarda todo el tablero como un PNG, tal como se ve (no mientras una tarjeta contenga un mapa, una figura o un reproductor).

Un tablero que aún no tiene tarjetas explica cómo llenarlo.

### Crear un tablero o pedirle uno a un agente

**Nueva** en los **Archivos** de un proyecto y luego **Tablero** ([o Nuevo tablero desde el cuadro de búsqueda](/?new=board)) crea un tablero vacío al que fijar tarjetas; o fija una tarjeta en **Nuevo tablero…**. O pídeselo a un agente: “hazme un tablero con el uso de mi GPU, mis experimentos y el clima”, o “fija esto en mi tablero Tienda”.

El agente crea las tarjetas y las coloca en el tablero, con los tamaños que mejor les convengan; las tarjetas que añade indican que vienen de su conversación. Los agentes también pueden cambiar las tarjetas de un tablero por ti: “pon al día mi tablero Tienda”, “haz panorámica la tarjeta del clima”.

Un tablero se comparte, se exporta y se mueve como cualquier otra cosa que guardas: **Compartir** da a otras personas un enlace para verlo (ven sus tarjetas como tú y no pueden cambiar nada: [Compartir con otras personas](#share-with-people)); **Exportar** guarda los títulos y los datos de sus tarjetas como texto y tablas, en **PDF**, **Markdown (.md)** o **Página web (.html)**; **Más** (⋯) incluye **Duplicar**, **Mover a un proyecto** y **Eliminar**.

En un enlace compartido, una tarjeta que lee sus cifras de una de tus hojas de cálculo o archivos de datos también las muestra: la app lee esa fuente para la persona, y nada más de lo tuyo. Las tarjetas que se mantienen al día muestran allí sus datos más recientes, con la fecha de actualización; solo tú puedes actualizarlas.

### Mantener las tarjetas al día

Una tarjeta guarda una copia de lo que mostraba cuando la fijaste. Para que se actualice por ti, un agente puede repetir su pregunta, de forma programada o cuando tú lo pidas, y volver a dibujar la tarjeta con lo que encuentre. (Una tarjeta que lee sus cifras de una hoja de cálculo o de un archivo de datos no necesita nada de esto: las lee cada vez que se abre el tablero.)

1. Abre el menú **Más** (…) de la tarjeta y elige **Mantenerla al día…**.
2. **La pregunta** es lo que el agente averigua cada vez. En una tarjeta que fijaste, empieza siendo la solicitud de la que viene: cámbiala como quieras (“¿Cómo van las ventas de esta semana, por día?”).
3. **Con qué frecuencia**: **Cuando yo lo pida** (solo con **Actualizar ahora**), **Cada hora**, **Todos los días**, **Días laborables** o **Cada semana**, a una hora (y, en el caso de cada semana, un día) de tu zona horaria.
4. **El agente piensa con**: **Rápido** (el más barato, y suficiente para la mayoría de las tarjetas), **Estándar**, **Mejor** o **Máximo**.
5. Antes de guardar, el recuadro que hay debajo indica aproximadamente cuánto cuesta una actualización y cuánto suma al mes, según lo que costaron antes las actualizaciones de esta tarjeta o, si no hay datos, lo que cuestan las actualizaciones en ese nivel. Haz clic en **Guardar** o en **Guardar y actualizar ahora**.

Cada actualización ejecuta un agente en una conversación propia que no aparece en tu lista, y no envía nada: todo lo que enviaría, publicaría o pagaría queda retenido, como en una prueba que no envía nada. Su respuesta debe ser una tarjeta del mismo tipo, con datos que le correspondan; entonces se sustituyen los datos de la tarjeta, como una versión nueva del tablero, y nada más del tablero cambia.

En el tablero, una tarjeta que se actualiza lo indica en la línea de arriba: “Actualizada 07:00 · ≈$0,04 · todos los días a las 07:00” (cuándo se actualizó por última vez, cuánto cuesta aproximadamente una actualización y con qué frecuencia). Mientras se ejecuta una actualización, la línea dice **Actualizando…**. **Actualizar ahora**, en su menú **Más** (…), ejecuta una de inmediato; **Actualizar todo**, en la parte superior del tablero, actualiza todas las tarjetas que se mantienen al día por sí solas.

**Dejar de actualizar** (en **Más** o en su configuración) la desactiva; la tarjeta conserva lo que muestra.

Cuando una actualización falla (el agente no pudo encontrar lo que la tarjeta necesita, o respondió con otro tipo de tarjeta), la tarjeta conserva sus últimos datos correctos y una línea encima dice “No se pudo actualizar:” y el motivo, con **Reintentar**. Tras tres actualizaciones fallidas seguidas, la programación de la tarjeta se pausa y lo indica, y recibes un aviso; si **Reintentar** funciona, se vuelve a activar.

**Una copia empieza en pausa**: un tablero hecho a partir de tarjetas que se actualizan (**Duplicar**, o un tablero que un agente crea con las tarjetas de otro) conserva su configuración, pero las tarjetas no se actualizan solas: una copia nunca empieza a gastar por su cuenta.

El tablero lo indica en la parte superior: “Las actualizaciones están en pausa en esta copia: actívalas tarjeta por tarjeta, o todas a la vez.” **Activar todo** primero las enumera con lo que suman al mes y luego las activa; o abre el **Mantenerla al día…** de una tarjeta, donde **Guardar** activa solo esa.

**Cuánto cuesta y un tope**: cada tablero tiene un tope mensual para sus actualizaciones, de 5 $ salvo que lo cambies. El botón de moneda en la parte superior del tablero muestra lo que gastaron sus actualizaciones este mes sobre ese tope (“1,20 $ de 5 $”): haz clic en él para cambiar el tope o elige **Sin tope**.

Cuando se alcanza el tope, las actualizaciones se detienen hasta que termine el mes, el tablero lo indica en la parte superior (con **Subir el límite**) y recibes un aviso. La conversación de cada actualización también está limitada a lo que queda.

Las actualizaciones aparecen en [Agentes → Programaciones](/agents/schedules) junto con todo lo que se ejecuta por sí solo, como las del tablero ([Ver la semana](/guide/tasks#see-the-week-what-ran-and-what-runs-next)): cada ejecución, cómo fue y cuánto costó. Su interruptor allí también pausa la programación de una tarjeta. En un teléfono, los mismos botones están en la tarjeta y en la parte superior del tablero.

## Crear imágenes, dibujos, gráficos y videos con IA

Las **Diapositivas**, los **Documentos** y las **Páginas** crean imágenes con IA justo donde las insertas: una imagen, un dibujo (SVG), un gráfico y, en las diapositivas, un video. Cada uno tiene un diálogo (una hoja que sube desde abajo en un teléfono) que indica cuánto costará antes de gastar nada y muestra lo que ha creado antes de que lo uses. Dónde están:

- **Diapositivas**: **Insertar → Imagen → Crear con IA** o **Dibujo (SVG)**, **Insertar → Gráfico**, **Insertar → Video → Crear con IA**, el **Fondo** de la pestaña **Diapositiva** (**Crear con IA**) y, para un gráfico elegido, **Crear un gráfico con esto** (en el menú **Formato** y en el panel lateral).
  - **Cambiar con IA**, **Quitar el fondo** y **Borrar una parte** de una imagen elegida están en el menú **Formato**, y bajo **Cambiarla con IA** en un clic derecho y en el panel lateral.
- **Documentos**: **Insertar → Imagen → Una imagen creada con IA**, **Un dibujo (SVG)** o **Un gráfico**, o "/" (**Imagen creada con IA**, **Dibujo (SVG)**, **Gráfico**).
  - Con el cursor en una tabla, **Formato → Tabla → Hacer un gráfico de esta tabla** (también en el menú **Tabla** de la barra de herramientas) dibuja la tabla, y el gráfico va después de ella.
  - La varita de una imagen elegida (**Cambiarla con IA**) ofrece **Cambiar con IA**, **Quitar el fondo** y **Borrar una parte**.
- **Páginas** (en **Editar**): **Crear con IA** o **Un dibujo (SVG)** donde añades una imagen, **Crear con IA** para la portada y, donde añades un video, **Crear con IA**; y en la pestaña **Parte** de una imagen elegida, la varita (**Una imagen creada con IA**, una nueva en su lugar) y **Cambiarla con IA**.
- **Diseños**: **Añadir → Imágenes** (**Crear con IA**, **Un dibujo (SVG)**, un video **Crear con IA**), **Añadir → Fondo** (**Crear con IA**), y **Reemplazar**, **Cambiar con IA**, **Quitar el fondo** y **Borrar una parte** de una imagen elegida ([Diseños: pósters, folletos y publicaciones para redes sociales](#designs-posters-flyers-and-social-posts)).

**Una imagen** (**Crear una imagen con IA**): descríbela (o parte de un ejemplo) y elige:

- **Para**: **Imagen**, **Foto**, **Ilustración**, **Fondo**, **Icono**, **Diagrama**, **Textura** o **Logotipo**: cada uno se pide según lo que ese uso necesita (un fondo tranquilo y vacío en los bordes, un icono con una sola cosa sencilla en el centro, una textura que se repite).
- **Estilo**: **Cualquier estilo**, **Fotografía**, **Acuarela**, **Plano**, **Render 3D**, **Dibujo de líneas**, **Boceto a lápiz** o **Pintura al óleo**.
- **Forma**: **Cuadrada (1:1)**, **Horizontal**, **Panorámico**, **Vertical** o **Alta**, o la forma del lugar donde va.
- **Calidad**: **Auto** (Rápido o Mejor, según lo que pidas), **Rápido** (más barato y veloz: iconos, fondos, texturas) o **Mejor** (escenas, fotos, palabras dentro de una imagen, diagramas), los dos modelos de [Configuración → Imágenes, video y audio](/settings?s=images&find=For%20most%20pictures%20%28Best%29).
- **Cuántas** (de 1 a 4), **Fondo transparente** para un icono o un logotipo, en las diapositivas **Con estos colores** (los colores del tema de la presentación) y, en un documento, **Siguiendo la imagen elegida**, para crear una a continuación de ella.

La línea que hay debajo indica el modelo y cuánto costará ("Unos 0,04 $ con …"), y el botón también. Después aparecen las imágenes (haz clic en una para elegirla), con "Creada con" el modelo y lo que costó: **Cambiar las palabras**, **Crear de nuevo** o **Usar esta**.

**Un cambio en una imagen** (**Cambiar una imagen**) tiene tres pestañas:

- **Cambiar con IA**: di qué quieres cambiar ("haz que el cielo sea un atardecer", "quita la taza"), en toda la imagen, o con **Solo donde pinto** únicamente donde pintes. Lo hace el modelo Mejor, con su precio en el botón.
- **Quitar el fondo**: en esta computadora y gratis, una vez configuradas las [herramientas de imagen](#the-picture-tools-on-this-computer) (**Quitar el fondo (gratis)**; la primera vez descarga su modelo). Sin ellas, aparece la tarjeta que las configura, o **Usar OpenRouter en su lugar**, con su precio.
- **Borrar una parte**: pinta sobre lo que quieres quitar (**Pincel**, **Deshacer el último trazo**, **Borrar lo pintado**) y luego **Borrarlo (gratis)** en esta computadora, o a través de OpenRouter como arriba.

Después, un control deslizante la muestra **Antes** y **Después** (arrástralo, o pulsa ← y →), con cómo se hizo. **Conservar** la inserta; **Reintentar**; **Cambiar con IA** continúa a partir de ella; y tras un resultado hecho en esta computadora, **Hacerlo con IA en su lugar** hace que el modelo de imágenes lo repita (con precio).

**Un dibujo** (**Un dibujo (SVG)**): formas en lugar de píxeles, nítido a cualquier tamaño y ligero.

Descríbelo y elige **Qué es** (**Icono**, **Ilustración**, **Diagrama**, **Patrón**, **Logotipo** o **Forma**), su **Forma**, sus **Colores** (en las diapositivas, los de la presentación; haz clic en uno para cambiarlo, + añade otro, hasta 6) y **Rápido** o **Mejor**: en Rápido lo escribe el [modelo auxiliar](/settings?s=models&find=Helper%20model) (en Automático, Claude cuando has iniciado sesión en Claude Code), sin modelo de imágenes que pagar, en hasta un minuto;

- en Mejor, un modelo vectorial (el de Recraft) lo dibuja a través de OpenRouter, con precio. **Dibujarlo**, y luego **Sacar de nuevo** o **Usarlo**.

**Un gráfico** (**Un gráfico**): una gráfica dibujada con código, para lo que el gráfico de una diapositiva no puede dibujar (un diagrama de dispersión, un histograma, barras de error, una función). Di qué quieres representar ("ventas mensuales en barras, 2025 frente a 2026"). Sus datos provienen del lugar donde va (la tabla de un documento, el gráfico de una diapositiva: **Mostrar los datos** los muestra), de **Un archivo** (CSV, TSV, JSON o texto, hasta 200 KB) o pegados.

En las diapositivas, **También una versión animada, para la presentación** añade un gráfico que responde al puntero, como código personalizado con la imagen como póster ([Partes interactivas](#interactive-parts)). El modelo auxiliar escribe su Python y se ejecuta en esta computadora: sin precio ni clave, pero necesita Python con matplotlib, que traen las herramientas de imagen.

**Crear el gráfico**; luego indica un cambio (**Cambiarlo**), o abre **El código (Python)**, modifica el código y **Ejecutar de nuevo** (Ctrl+Enter); **Usarlo**.

**Un video** (**Un video**, en las diapositivas): di qué sucede en él y cómo se mueve la cámara, su **Longitud**, **Forma**, **Con sonido** (donde el modelo genera sonido) y **Partir de la imagen elegida** (donde el modelo puede). La línea indica lo que puede costar ("Unos 0,40 $ a 0,80 $ por 5 segundos con …. Los videos cuestan mucho más que las imágenes."), y el botón también.

Tarda unos minutos: **Cerrar: sigue en marcha** te permite seguir con la presentación, y una nota, "El video está listo", con **Insertar**, lo inserta cuando termina. Después, **Crear otro** o **Usarlo**. El modelo de video es el de [Configuración → Imágenes, video y audio](/settings?s=images&find=Video%20model).

**Sin una clave de OpenRouter**, un diálogo la pide ahí mismo: "Esto usa un modelo a través de OpenRouter, que necesita tu clave de OpenRouter", con un campo, **Guardar la clave** (va a [Configuración → Modelos](/settings?s=models&find=OpenRouter)) y **Omitir** (no se crea ni se gasta nada) y, donde encaja, una vía sin clave: **Dibujarla en su lugar (SVG)** para una imagen, **Dibujarlo en modo Rápido** para un dibujo.

Los gráficos no necesitan clave, ni tampoco quitar un fondo y borrar una parte una vez configuradas las herramientas de imagen.

Las diapositivas y los documentos conservan las imágenes tal como se crean (hasta 12 MB cada una); una página las conserva dentro de sí misma, reducidas (como máximo 1.600 píxeles en su lado más largo y unos 450 KB). Los videos van a las diapositivas, las páginas y los diseños, y la app los conserva. Para recortar una imagen, cambiar sus colores o poner palabras encima tú mismo, consulta [Editar imágenes y videos](#edit-pictures-and-videos).

## Las herramientas de imagen en esta computadora

Quitar el fondo de una imagen, borrar una parte y ampliarla pueden ejecutarse en la computadora donde corre la app, en lugar de pasar por un modelo de imágenes: gratis, en privado (tus imágenes no salen de esta computadora) y con exactitud (un recorte conserva los píxeles propios del sujeto).

Configúralas una vez con **Configuración** en **[Configuración → Capacidades → Imágenes, video y audio → Herramientas de imagen en esta computadora](/settings?s=images&find=Picture%20tools%20on%20this%20computer)**, o desde la tarjeta que muestra una herramienta donde serían útiles (**Configuración (unos 145 MB, una sola vez)**, o unos 2,1 GB en una computadora con tarjeta gráfica NVIDIA).

- **Qué descargan**: un Python privado propio, en la carpeta de datos de la app, con ONNX Runtime, NumPy, Pillow, Matplotlib, pandas y ffmpeg (unos 145 MB, una sola vez) y, después, el modelo de cada herramienta la primera vez que se usa: el removedor de fondos (BiRefNet-lite, 192 MB), el borrador (LaMa, 208 MB) y el ampliador (Real-ESRGAN, 5 MB).
  - Con las tres, ocupan unos 1,3 GB de disco.
  - En una computadora con tarjeta gráfica NVIDIA, ONNX Runtime llega en su versión para esa tarjeta, con las bibliotecas CUDA y cuDNN de NVIDIA (unos 2,1 GB, una sola vez, y unos 4 GB de disco en total); donde esa versión no se pueda instalar, se usa la habitual.
  - Mientras se configuran o descargan, la línea que hay debajo indica lo que están haciendo ("Descargando el removedor de fondos (192 MB, una sola vez): 40 %"); después indica que están listas, qué modelos están descargados, cuáles están en memoria y dónde se ejecutan.
- **Dónde se ejecutan**: en la tarjeta gráfica cuando esta computadora tiene una que puedan usar: una NVIDIA (mediante CUDA) o la de un Mac con Apple silicon (mediante Core ML); si no, en el procesador, de unos segundos a medio minuto por imagen.
  - La línea que hay debajo indica cuál (**Dónde se ejecutan: la GPU de NVIDIA (CUDA).**). Un modelo que la tarjeta gráfica no logra ejecutar (por un error o por falta de espacio en ella) se vuelve a ejecutar de inmediato en el procesador y se queda ahí hasta que la app se inicie de nuevo o las configures otra vez;
  - la línea lo indica (**El removedor de fondos se ejecuta por ahora en la CPU: la GPU le falló.**), con el motivo debajo.
- **Memoria**: cada modelo se carga solo cuando se usa su herramienta y sale de la memoria tras unos tres minutos de inactividad, y el programa que los ejecuta se detiene poco después.
  - Mientras trabaja en una imagen, el removedor de fondos necesita hasta unos 2 GB de memoria, el borrador unos 1 GB y el ampliador unos cientos de MB (trabaja sobre la imagen un cuadrado cada vez) y unos 10 MB por cada millón de píxeles de lo que crea;
  - cuando no hay tanta memoria libre, la herramienta indica cuánta necesita y ofrece usar OpenRouter. Piden esa cantidad dondequiera que se ejecuten, ya que un modelo que falla en la tarjeta gráfica continúa de inmediato en el procesador (y los gráficos de un Mac comparten su memoria).
  - En el procesador, ampliar una imagen grande tarda hasta uno o dos minutos.
- **Cuando se quedan cortas**: un recorte que se ve mal lo repite un modelo de imágenes, y una zona que borrar que sea grande (más de un octavo de la imagen aproximadamente, o que abarque más de dos quintos de ella) o que esté entre cosas detalladas, como palabras, pasa a un modelo de imágenes, que vuelve a dibujar la imagen a su alrededor.
  - Un resultado indica de qué manera se hizo y, bajo uno hecho en esta computadora, **Hacerlo con IA en su lugar** se lo pide al modelo de imágenes (con su precio a la vista antes).
- **Ampliar una imagen**: dos o cuatro veces más grande por lado, con el detalle dibujado con nitidez en lugar de difuminado (**IA → Ampliarla** en el editor de imágenes, y upscale_image de los agentes), hasta 8.192 píxeles por lado y 40 millones en total. Necesita las herramientas de imagen: no hay vía a través de OpenRouter.
- **Leer texto en imágenes**: las [herramientas de imagen](/guide/web#image-tools) del Navegador también leen con ellas las palabras de una imagen.
  - La primera vez añaden OpenCV y pyclipper al mismo Python (unos 64 MB) y descargan el lector de texto PP-OCR de PaddlePaddle (unos 31 MB; otros alfabetos, de 8 a 14 MB cada uno).
  - Leer una imagen necesita unos cientos de MB de memoria, hasta cerca de 1 GB para una muy grande, y se ejecuta en el procesador.
- **Gráficos y videos**: los gráficos se ejecutan en el mismo Python ([Crear imágenes, dibujos, gráficos y videos con IA](#make-pictures-drawings-plots-and-videos-with-ai)), y el editor de video usa su ffmpeg en una computadora que no tenga uno propio ([Editar imágenes y videos](#edit-pictures-and-videos)).
- **Quitar**, una vez configuradas, elimina su Python y sus modelos de esta computadora, tras preguntar ("¿Quitar las herramientas de imagen?"); entonces los fondos y el borrado pasan por OpenRouter, con precio, y las imágenes ya no se amplían aquí. Puedes configurarlas de nuevo.

Necesitan Python 3.10 o posterior en esta computadora, o uv; sin ninguno de los dos, la sección indica por qué no se pueden configurar. Los agentes también las usan ([Recortar, borrar y editar](/guide/documents-voice#cut-out-erase-and-edit)); un agente al que le pidas que las configure te pregunta primero, cada vez.

## Editar imágenes y videos

Las imágenes, los videos y los sonidos se abren en editores propios, dentro de la app: trabaja una imagen por capas como en Photoshop (seleccionar, pintar y retocar, ajustar, recortar y cambiar el tamaño, ponerle texto y formas), o quítale el fondo, borra elementos, cámbiala o hazla más grande con IA.

Edita un video como en DaVinci Resolve o Premiere (clips e imágenes en una línea de tiempo con transiciones, superposiciones y croma, texto y subtítulos, color, sonido y exportación con la tarjeta gráfica); corta, limpia, mezcla y graba sonido. Se abren desde:

- **Una imagen mostrada en grande** (en una conversación, una respuesta o el resultado de una app): **Editar** en la parte superior. Lo que guardes se conserva como una imagen nueva.
- **Una imagen, un video o un sonido guardado**: **Editar** en la parte superior de su página, la de una imagen, un video o un sonido, y **Editar su sonido** en **Más** (⋯) de un video.
  - **Guardar** deja la versión editada en su lugar (su título, descripción, proyecto, carpeta y comentarios se mantienen; la anterior se conserva, consulta [Volver a una versión anterior](#go-back-to-an-earlier-version)); **Guardar una copia** conserva una nueva al lado, “… (editada)”.
- **Archivos**: **Editar** en la parte superior de una imagen, un video o un sonido abierto, o **Editar la imagen**, **Editar el video**, **Editar el sonido** (o **Editar su sonido** en un video) en **Más** (⋯) de un archivo.
  - **Guardar** sobrescribe el archivo y su versión anterior va a la Papelera; **Guardar una copia** coloca “nombre (editada)” al lado.
  - Una imagen que no es PNG, JPEG ni WebP, o una guardada como otro tipo de archivo, se guarda como copia; también un sonido que no es MP3, WAV, M4A, OGG ni FLAC, y el sonido de un video.
- **Diapositivas**: **Editar imagen**, y **Editar video** para un video de tu dispositivo, en el menú **Formato**, con clic derecho y en el panel lateral. **Un documento**: **Editar imagen** en la barra de una imagen seleccionada.
  - **Una página** (en **Editar**): **Editar imagen** en la barra de una imagen seleccionada y en su pestaña **Parte**, y **Editar video** para un video de tu dispositivo, de tus videos guardados o hecho con IA.
  - **Un diseño**: **Editar imagen** y **Editar video** en la barra sobre lo seleccionado y en el inspector. Allí, **Guardar** lo devuelve a su lugar, como un solo paso que Deshacer puede revertir, y **Guardar una copia** lo conserva como una imagen nueva.
- **Un video que hizo o editó un agente**: **Editar** sobre él. Lo que guardes se conserva.
- **Un sonido que hizo o editó un agente**: **Editar** junto a su nombre, en su reproductor. Lo que guardes se conserva.

En el editor de imágenes, la flecha junto a **Guardar**, **Cómo se guarda**, indica dónde va cada una; en el editor de video, lo hace el espacio de trabajo **Exportar**.

### Editores en pestañas

Un editor se abre en su propia pestaña: una franja en la parte superior muestra primero la página de la que vienes (la presentación, el documento, la sesión, los Archivos de un proyecto…), y después una pestaña por cada editor, “Imagen · su nombre”, “Video · su nombre” o “Sonido · su nombre”.

Haz clic en una para ir a ella: la página conserva su posición y sus cambios, y **Editar** en la misma imagen te lleva de nuevo a su pestaña. Un punto en lugar de la × de una pestaña significa que tiene cambios sin guardar; al cerrarla se pregunta “¿Cerrar “…” sin guardar?” (**Cerrar sin guardar** o **Cancelar**), y al salir de la app también recibes un aviso.

En un teléfono, un editor ocupa toda la pantalla, con una flecha para volver a la página y, con dos editores o más, **Editores abiertos** para pasar de uno a otro.

### El editor de imágenes

Está organizado como Photoshop. Arriba están los menús (**Archivo**, **Editar**, **Imagen**, **Capa**, **Seleccionar**, **Filtrar**, **Ver** y **IA**, cada acción con sus teclas al lado; **Buscar en los menús**, Alt+/, encuentra cualquiera de ellas), y después **Deshacer**, **Rehacer**, **Mantén pulsado para comparar con el original**, **Guardar una copia** y **Guardar**. Debajo, las opciones de la herramienta en uso; a la izquierda, las herramientas, con los colores al pie.

![El editor de imágenes: menús y opciones arriba, herramientas a la izquierda, la imagen en el centro, y ajustes y capas a la derecha](images/library-image-editor.webp)

A la derecha están los paneles (**Histograma** y **Color**; **Ajustes**, **Propiedades** e **IA**; **Capas** e **Historial**: pliega un grupo con su flecha, arrastra la línea entre dos grupos o el borde de los paneles para hacerlos más grandes); al pie, el zoom, el tamaño de la imagen, dónde está el puntero y el color que hay bajo él, y cómo se guardará.

Haz clic en el zoom del pie para elegir **Ajustar a la pantalla**, 25 %, 50 %, 100 %, 200 %, 400 % o un tamaño que escribas. Ctrl con la rueda (o un gesto de pellizco) hace zoom, la rueda mueve la imagen, y también lo hace arrastrar con Espacio pulsado; Ctrl+0 la ajusta a la pantalla y Ctrl+1 muestra su tamaño real.

En un teléfono el editor ocupa toda la pantalla: los menús, bajo un botón; las herramientas, a lo largo del borde inferior junto a los colores y a **Paneles**, que abre los paneles en una hoja.

**Las herramientas**, cada una con su tecla (una pequeña marca en la esquina de una herramienta significa que hay más detrás: haz clic derecho sobre ella, o mantenla pulsada):

- **Mover** (V): arrastra la capa elegida; un clic sobre un texto o una forma la elige, y con **Selección automática** cualquier capa que haya bajo el puntero; las teclas de flecha la mueven un píxel (con Shift, diez).
  - Mientras arrastras, se **ajusta** a los bordes y al centro del lienzo, a las guías y a las otras capas, lo que se muestra con finas líneas rosas y las distancias en pequeñas píldoras rosas.
    - Shift mantiene el movimiento recto; Ctrl, o ⌥ en un Mac, arrastra una copia de la capa; Alt, o ⌘ en un Mac, mueve sin ajuste.
    - **Ver → Ajuste** desactiva el ajuste, y se recuerda en este dispositivo.
  - **Capa → Alinear con el lienzo**, los botones junto a **Alinear** en las opciones y el menú de clic derecho de la capa la ponen a la **Izquierda**, en el **Centro**, a la **Correcto**, **Arriba**, en el **Medio** o **Abajo** del lienzo.
  - **Transformación libre** (Ctrl+T, o **Editar → Transformación libre**) pone tiradores alrededor de ella: arrastra por dentro para moverla, una esquina para cambiar su tamaño (manteniendo su forma; con Shift, libremente), un lado para estirarla, fuera de una esquina para girarla (con Shift, de 15° en 15°); Intro la aplica, Esc la cancela.
  - En un navegador, Ctrl+T puede abrir una pestaña nueva: usa allí el menú.
- **Selección rectangular** y **Selección elíptica** (M), **Lazo** y **Lazo poligonal** (L: haz clic en cada esquina y luego otra vez en la primera, o haz doble clic, o pulsa Intro), y **Varita mágica** (W):
  - Un clic con la varita selecciona un color y lo que hay cerca, según su **Tolerancia**, solo lo que está **Contiguo** o en cualquier parte, en la capa elegida o en **Todas las capas**. **Seleccionar el sujeto** está a su lado.
  - Shift añade a la selección, Alt quita, y ambos mantienen solo donde se **cruzan** (o elige **Nueva**, **Añadir**, **Quitar** o **Cruz**); **Difuminar** suaviza el borde de una selección nueva. Lo seleccionado se muestra con sus hormigas marchantes.
  - Arrastra dentro de una selección para moverla (Shift la mantiene recta; se ajusta como lo hace una capa); **Seleccionar → Transformar selección** pone los tiradores de una transformación libre alrededor de su contorno para cambiar su tamaño, moverla y girarla.
- **Recortar** (C): arrastra el recuadro, sus lados o sus esquinas, elige su **Forma** (**Cualquier forma**, **Original**, **Cuadrada (1:1)**, 4:3, 3:2, 16:9, 9:16 o 4:5), **Enderezar** la imagen (hasta 45° a cada lado), o gírala y refléjala; luego **Aplicar el recorte** (Intro) o **Cancelar** (Esc).
- **Cuentagotas** (I): un clic toma el color que hay bajo él como color de primer plano (Alt+clic: el color de fondo).
- **Pincel corrector puntual** (J): pinta sobre una mota, una imperfección o un objeto pequeño que quieras quitar, y se rellena con lo que lo rodea; una zona más grande pasa al borrador de esta computadora cuando las [herramientas de imagen](#the-picture-tools-on-this-computer) están configuradas.
- **Pincel** (B), **Tampón de clonar** (S: Alt+clic donde quieras copiar, y luego pinta donde irá) y **Borrador** (E), con su **Tamaño** ([ y ] lo hacen más pequeño y más grande), **Dureza** ({ y } lo hacen más suave y más duro), **Opacidad** (las teclas numéricas la fijan: 1 es 10 %, 0 es 100 %) y **Flujo**.
  - Shift+clic dibuja una línea recta desde donde terminó el último trazo; Alt+clic con el pincel toma el color que hay bajo él; y un lápiz pulsado con suavidad pinta más pequeño y más tenue (**Presión del lápiz**, activada por defecto).
- **Degradado** y **Bote de pintura** (G): arrastra un degradado **Lineal** o **Radial**, del color de primer plano al color de fondo o **A transparente**; un clic del bote rellena una zona de un solo color con el color de primer plano (según su **Tolerancia**).
- **Sobreexponer** y **Subexponer** (O): pinta sobre una parte para aclararla u oscurecerla, según su **Exposición**.
- **Texto** (T): haz clic y escribe, con una **Fuente**, un **Tamaño**, **Negrita**, **Cursiva**, líneas contra la izquierda, el centro o la derecha, un color y con lo que hay **Detrás** de las palabras (**Nada**, **Oscuro** o **Claro**); un doble clic sobre las palabras permite escribirlas de nuevo.
  - La lista de **Fuente** está por tipos (**Sans serif**, **Serif**, **Decorativas**, **Manuscrita**, **Monoespaciada**), cada fuente escrita en sí misma: las que trae la app y las de Google, que se cargan a medida que las miras, y bajo **Esta computadora** tus propias fuentes donde el navegador lo permite (te lo pregunta antes).
  - **Propiedades** las tiene todas para el texto elegido, y además **Interlineado**, un **Contorno** y una **Sombra** (su color, su ancho o suavidad, y a qué distancia cae). Un agente puede pedir lo mismo cuando edita una imagen.
- **Formas** (U): **Rectángulo**, **Óvalo**, **Línea recta**, **Flecha**, **Línea a mano alzada**, **Resaltador** y **Emoji**, en el color de primer plano, con su **Grosor** (un rectángulo u óvalo **Relleno** con el color de fondo); y **Desenfocar una zona** y **Pixelar una zona**, para ocultar una cara, una matrícula o un nombre.
- **Mano** (H) y **Zoom** (Z: un clic acerca, Alt+clic aleja).

Los colores de primer plano y de fondo están al pie de la barra de iconos: haz clic en cualquiera para elegir un color (un cuadrado de tonos, una franja de matices, su código y el cuentagotas de la pantalla donde el navegador lo tenga); X los intercambia, D los vuelve a poner en blanco y negro.

**Capas** (el panel **Capas**): la imagen se abre como la capa **Fondo**. Encima van capas de píxeles (**Capa → Nueva capa**, Ctrl+Shift+N; una imagen desde **Archivo → Abrir una imagen como capa…**, desde tus imágenes conservadas, desde el portapapeles, o soltada sobre el editor; pintura), textos y formas (cada uno una capa propia, que puedes mover y cambiar en **Propiedades** hasta que guardes) y capas de ajuste.

Cada capa tiene su ojo (para mostrarla u ocultarla), su imagen y su nombre (haz doble clic para cambiarlo), un candado, un **Modo de fusión** (**Normal**, **Oscurecer**, **Multiplicar**, **Subexponer color**, **Aclarar**, **Trama**, **Sobreexponer color**, **Superposición**, **Luz suave**, **Luz fuerte**, **Diferencia**, **Exclusión**, **Tono**, **Saturación**, **Color** o **Luminosidad**) y una **Opacidad**; arrástrala hacia arriba o hacia abajo para cambiar el orden.

**Duplicar capa** (Ctrl+J; con una selección, **Capa por copia**), **Capa por corte** (Ctrl+Shift+J), **Combinar hacia abajo** (Ctrl+E), **Combinar visibles** (Ctrl+Shift+E), **Acoplar**, **Eliminar capa** y **Ordenar** (Ctrl+] y Ctrl+[ mueven una capa hacia arriba y hacia abajo) están en el menú **Capa**, y los más usados, al pie del panel.

Haz clic derecho en una capa (o mantén un dedo sobre ella, o pulsa **Más para esta capa** al pie del panel) para ver su menú: **Duplicar capa**, **Combinar hacia abajo**, **Cambiar nombre…**, **Bloquear la capa**, **Ocultar la capa**, una lista de **Modo de fusión**, **Seleccionar los píxeles de la capa**, **Alinear con el lienzo** y **Eliminar capa**. Una capa oculta no se combina: muestra primero ambas capas.

**Haz clic derecho en la imagen** para ver un menú de lo que puedes hacer allí: **Cortar** y **Copiar**, **Pegar** (en el puntero) y **Pegar en su lugar**, **Seleccionar todo**, **Deseleccionar**, **Invertir selección**, **Transformación libre**, **Recortar a la selección** (cuando hay algo seleccionado), **Ajustar a la pantalla**, y para la capa elegida **Duplicar capa**, **Combinar hacia abajo** y una lista **Esta capa**.

Un clic derecho que no se mueve lo abre; un arrastre con el botón derecho, un arrastre con Espacio pulsado o con el botón central sigue moviendo la imagen. En una pantalla táctil, mantén un dedo quieto sobre la imagen (con la herramienta Mover, Mano o una de selección); desde el teclado, la tecla de menú o Shift+F10.

**Las selecciones** limitan lo que haces: pintar, el borrador, el bote y el degradado se quedan dentro de ellas;

- **Editar → Borrar** (Supr) hace transparente lo seleccionado, **Rellenar** lo rellena y **Contornear la selección…** dibuja alrededor.
- **Cortar**, **Copiar** y **Copiar lo que se ve** (Ctrl+X, Ctrl+C, Ctrl+Shift+C) y **Pegar** (Ctrl+V: una capa nueva, donde se copió, también cuando Copiar la puso en el portapapeles; una imagen copiada en otro sitio entra en el centro) y **Pegar en su lugar** (Ctrl+Shift+V).
- **Imagen → Recortar a la selección**.
- Un ajuste hecho con una selección cambia solo esa parte.
- **Borrar** y **Cambiar con IA**, de las herramientas de IA, toman la selección en lugar de la pintura. El menú **Seleccionar** tiene **Todos** (Ctrl+A), **Deseleccionar** (Ctrl+D), **Volver a seleccionar**, **Invertir** (Ctrl+Shift+I), **Asunto** (de qué trata la imagen, encontrado por IA), **Los píxeles de la capa**, **Suavizar bordes…**, **Expandir…** y **Reducir…**.

**Ajustes** (el panel **Ajustes**, e **Imagen → Ajustes**): mover cualquier cosa allí crea una capa de ajuste sobre la capa elegida, que cambia todo lo que hay debajo (con **Solo la capa inferior**, solo esa capa), dentro de la selección que había cuando se creó; ocúltala, baja su **Opacidad** o cámbiala cuando quieras.

Sus partes:

- **Luz y sombra** (**Exposición**, **Brillo**, **Contraste**, **Destacados**, **Sombras**), **Color** (**Saturación**, **Intensidad**, **Calidez**, **Matiz**)
- **Curvas** (para RGB o cada canal, sobre el histograma de la imagen: arrastra un punto; un clic en la línea añade uno, un doble clic lo quita)
- **Niveles** (el negro, el gris y el blanco bajo el histograma, el **Más oscuro** y el **Más claro** de la salida, y **Auto**)
- **Tono, saturación y luminosidad** (de **Todos** o de un color: rojos, naranjas, amarillos, verdes, aguamarinas, azules, púrpuras o magentas)
- **Balance de color** (**Sombras**, **Tonos medios** y **Destacados**, cada uno con **Cian – Rojo**, **Magenta – Verde** y **Amarillo – Azul**, con **Mantener la luminosidad**)
- **Detalle** (**Claridad**, **Quitar neblina**, **Nitidez**, **Reducción de ruido**, **Desenfoque**), **Efectos** (**Viñeta**, **Grano**, **Invertir**, **Posterizar**, **Umbral**) y **Looks** (cada filtro mostrado sobre tu imagen, y su **Intensidad**).

**Mejora automática** (Ctrl+Shift+B) lo hace con un clic, y **Restablecerlos todos** los deshace. El menú **Filtrar** abre las mismas partes, e **Imagen → Ajustes** tiene **Blanco y negro** e **Invertir**, y **Posterizar…** y **Umbral…**, que abren **Efectos** con ese ajuste.

El panel **Histograma** muestra los colores de la imagen a medida que cambian; **Propiedades** muestra qué es la capa elegida (su lugar y tamaño; el color, la línea, el texto o el emoji de una marca; cuán oculta está una zona; la máscara de un ajuste); **Historial** enumera cada paso por su nombre, y un clic vuelve a él.

**Una nueva imagen**: **Archivo → Nueva…** en el editor de imágenes (Ctrl+Alt+N), o **Nueva → Imagen** en los **Archivos** de un proyecto ([o Nueva imagen desde el cuadro de búsqueda](/?new=picture)), crea una imagen en blanco en una pestaña propia.

Elige **Publicación cuadrada** (1080 × 1080), **Historia de Instagram** (1080 × 1920), **HD** (1920 × 1080), **A4 a 300 ppp** (2480 × 3508) o **Tamaño personalizado** con cualquier ancho y alto, y un fondo (**Blanco**, **Transparente** o un **Color**); **Guardar** la conserva, en el proyecto donde la creaste.

**La imagen**: **Imagen → Tamaño de imagen…** la hace más grande o más pequeña (en píxeles o en porcentaje, manteniendo su forma o no); **Tamaño del lienzo…** añade espacio alrededor, o lo quita, en los lados que elijas (transparente, o de un color); **Girar a la izquierda**, **Girar a la derecha**, **Espejo** y **Boca abajo** giran todas las capas.

En **Ver**: **Reglas** (Ctrl+R: arrastra una guía desde ellas, y devuélvela a ellas para quitarla), **Cuadrícula**, **Guías** y **Ajuste** (una guía que arrastras se alinea también con los bordes y el centro del lienzo y con los bordes de las capas; con Alt pulsado, no).

**IA** (el panel **IA**, y el menú **IA**): **Quitar el fondo** y **Borrar** actúan sobre la capa de píxeles elegida;

- **Cambiar con IA** cambia lo que se ve como indiques, en todas partes, dentro de la selección o donde pintes, y pone lo que creó en una capa nueva.
- **Ampliar la imagen** (a 16:9, 4:3, **Cuadrada (1:1)**, 4:5, 9:16 o **Alrededor**) agranda el lienzo y dibuja la parte nueva bajo tus capas.
- **Hacerla más grande** hace que toda la imagen sea dos o cuatro veces mayor, con su detalle dibujado con nitidez.
- **Seleccionar el sujeto** selecciona de qué trata la imagen.

Quitar el fondo, borrar, agrandar y seleccionar el sujeto son gratis en esta computadora una vez configuradas las [herramientas de imagen](#the-picture-tools-on-this-computer) (**Quitar el fondo (gratis)**, **Borrarlo (gratis)**, **Hacerla 2× más grande (gratis)**, **Seleccionar el sujeto (gratis)**); sin ellas, una tarjeta ofrece configurarlas, o **Usar OpenRouter en su lugar**, con precio (agrandar no tiene otra vía).

Cambiar y ampliar van al modelo de imágenes Mejor a través de OpenRouter, con el precio en el botón. Cada resultado dice cómo se hizo («Hecho en esta computadora, gratis», o «Hecho con» el modelo y lo que costó), y **Deshacer** lo revierte; tras uno gratuito, **Hacerlo con IA en su lugar** hace que lo haga el modelo de imágenes.

Sin una clave de OpenRouter, la pide allí mismo, como hacen los diálogos ([Crea imágenes, dibujos, gráficos y vídeos con IA](#make-pictures-drawings-plots-and-videos-with-ai)).

**Cómo se guarda** (la flecha junto a **Guardar**, o el final de la barra de estado): **Tamaño, en píxeles** (**Tamaño completo**, 75 %, 50 %, 25 % o cualquier tamaño, hasta 8.192 por lado), **Tipo de archivo** (**PNG** conserva cada píxel y las partes transparentes; **JPEG** es adecuado para fotos y crea archivos pequeños, con sus partes transparentes en blanco; **WebP** crea archivos pequeños y conserva las partes transparentes) y **Calidad** para JPEG y WebP.

Las capas se unen en una sola imagen al guardar; el editor las conserva hasta que lo cierras. **Archivo → Exportar como** la descarga en este dispositivo como un archivo PNG, JPEG o WebP. Ctrl+S guarda; Ctrl+Z y Ctrl+Shift+Z deshacen y rehacen (hasta 60 pasos, menos con una imagen muy grande); **Editar → Atajos de teclado** (Ctrl+/) enumera todas las teclas.

Una imagen de más de 8.192 píxeles por lado o de 40 millones en total (16 millones en una pantalla táctil) se edita en un tamaño menor, y el editor lo indica.

### El editor de video

El editor de video está organizado como el de DaVinci Resolve o Premiere: una barra de menús (**Archivo**, **Editar**, **Clip**, **Cronología**, **Ver**, **Ayuda**, cada comando con sus teclas, y **Buscar en los menús**), los espacios de trabajo **Editar**, **Color**, **Audio** y **Exportar** (Alt+1 a Alt+4), y después **Deshacer**, **Rehacer**, **Guardar una copia** y **Guardar**; una línea de estado en la parte inferior indica el tamaño del video, los fotogramas por segundo, la duración y los clips.

![El editor de video: los medios a la izquierda, el reproductor en el centro, el inspector a la derecha y la línea de tiempo con sus pistas debajo](images/library-video-editor.webp)

Arrastra las líneas entre los paneles para cambiar su tamaño: el editor recuerda esos tamaños para la próxima vez. Todo se muestra tal como se va a generar: el color exactamente, y el resto lo más cercano que puede un navegador.

**Editar** tiene cuatro paneles:

- **Medios** (arriba a la izquierda): los videos, las imágenes y los sonidos de esta edición, cada uno con su duración. **Añadir** incorpora más **Desde este dispositivo…**, **Desde lo que guardaste…** o **Desde Archivos…**; **Grabar** graba una voz en off con el micrófono (va a la pista A3 en el cursor de reproducción).
  - Arrastra uno a una pista de la línea de tiempo, o haz doble clic para ponerlo al final de los clips (un sonido: debajo del video, como música).
  - Los archivos de tu escritorio se pueden soltar en el panel (se añaden a él) o en una pista de la línea de tiempo (se añaden y se colocan donde los soltaste: un video o una imagen en V1 entre los clips, en V2 o V3 como superposición, un sonido en A2 o A3);
  - un archivo de subtítulos (.srt o .vtt) que sueltes ahí se convierte en subtítulos.
- **El visor**: el video en el cursor de reproducción.
  - Debajo: reproducir y pausar (Espacio), un fotograma atrás o adelante (← y →, con Shift un segundo), el inicio y el final (Home, End), el código de tiempo, **Marcar entrada** y **Marcar salida** (I y O), **Áreas seguras**, **Cuadrícula de tercios**, y **Ajustar** o **100%**.
  - J, K y L reproducen hacia atrás, detienen y reproducen hacia adelante, más rápido con cada pulsación. Se pueden arrastrar en el visor las palabras seleccionadas o una superposición, y cambiar su tamaño con el tirador redondo de su esquina (respecto a su centro).
  - Mientras arrastras, unas líneas rosas muestran dónde un borde o el centro se alinea con los del fotograma, del área segura o de otro elemento (el elemento se ajusta ahí), la distancia a los elementos vecinos, y una etiqueta indica el tamaño mientras lo cambias;
  - mantén **Shift** para mover en línea recta, **Alt** (⌘ en una Mac) para no ajustar a nada, y **Ctrl** (⌥ en una Mac) para arrastrar una copia.
- **Inspector** (derecha): lo que se puede configurar de lo que seleccionaste, en secciones que se pliegan (se describen más abajo); sin nada seleccionado, el video completo: su **Forma** (**Del primer clip**, 16:9, 9:16, 1:1 o 4:5), sus fundidos desde y hacia negro, **Añadir texto en el cursor de reproducción** y **Crear subtítulos a partir de lo que se dice**.
- **La línea de tiempo**, en la parte inferior: una regla de código de tiempo (Entrada y Salida sombreadas, marcadores señalados; arrastra por ella para mover el cursor de reproducción), y luego las pistas: **T1** textos y subtítulos, **V3** y **V2** superposiciones (V3 se ve sobre V2), **V1** los clips uno tras otro, **A1** su propio sonido con su forma, **A2** música y **A3** voz en off.
  - El encabezado de cada pista la muestra u oculta (o la silencia, **M**, y la reproduce sola, **S**, en el caso del sonido), la bloquea (nada en una pista bloqueada se mueve, se corta, se elimina, ni se pega o suelta en ella) y la hace más alta.
  - La pista principal (V1) no tiene huecos: al eliminar o recortar un clip, los siguientes se desplazan hacia adelante.

Las herramientas, sobre la línea de tiempo: **Seleccionar** (A, o V) selecciona, mueve (un clip a otro lugar de V1, cualquier otra cosa en el tiempo; una parte que se mueve se alinea por su inicio o por su final, el que esté más cerca de algo) y recorta por los extremos;

- **Cuchilla** (B) corta lo que pulsas en el punto donde pulsas.
- **Recortar** (T) desplaza el corte entre dos clips (uno se alarga mientras el otro se acorta).
- **Mano** (H) mueve la vista. **Ajuste magnético** (N) atrae hacia el cursor de reproducción, los extremos de los elementos, los marcadores, Entrada y Salida. Haz zoom con el control deslizante, + y −, Ctrl y la rueda, o **Ajustar el zoom** (Shift+Z).

S divide lo seleccionado en el cursor de reproducción (si no hay nada seleccionado, el clip que está debajo); **Q** y **W** (**Recortar el inicio hasta el cursor**, **Recortar el final hasta el cursor**) eliminan lo que está antes o después del cursor de reproducción de lo seleccionado, y en V1 los clips siguientes se cierran; **↑** y **↓** llevan el cursor de reproducción al corte anterior o siguiente (el inicio, cada corte entre clips, el final).

Delete lo quita, y Shift+Delete lo quita y desplaza hacia adelante lo que sigue (**Eliminar y cerrar el hueco**). M añade un marcador (haz clic en uno para ir allí; haz clic derecho en él para **Ir al marcador**, **Marcar entrada aquí**, **Marcar salida aquí** y **Eliminar el marcador**).

**Selecciona varios elementos** con Shift o Ctrl (⌘ en una Mac) y un clic (en un sonido, Ctrl y un clic: Shift y arrastrar selecciona una parte), o arrastra un recuadro por un espacio vacío de la línea de tiempo para seleccionar lo que cruza (con Shift o Ctrl, para añadir a lo ya seleccionado);

- **Seleccionar todo** (Ctrl+A) selecciona todos los clips, superposiciones, textos y sonidos, y Esc no selecciona nada. Luego arrastra uno de ellos y se mueven juntos (los clips como un bloque en V1, las superposiciones, los textos y los sonidos juntos en el tiempo, alineados como uno), S corta los que tienen el cursor de reproducción encima, Delete los elimina todos, Shift+Delete cierra los huecos, y cada acción es un paso de **Deshacer**.

**Cortar**, **Copiar**, **Pegar** y **Duplicar** (menú **Editar**, o clic derecho; Ctrl+X, Ctrl+C, Ctrl+V y Ctrl+D) actúan sobre lo seleccionado. **Pegar** coloca los clips en el corte más cercano al cursor de reproducción, y las superposiciones, los textos y los sonidos desde el cursor de reproducción, en la pista de la superposición o del sonido seleccionado o, si no, en la pista de la que vinieron; **Duplicar** coloca la copia justo después de lo seleccionado.

**Pegar atributos** (Ctrl+Alt+V) aplica a los clips seleccionados el aspecto de un clip copiado (ajustado o relleno, girado, reflejado, estabilizado), su velocidad, color, volumen, canales y correcciones de sonido, y los fundidos; lo mismo para la posición, el tamaño, la transparencia y los fundidos de una superposición, el tamaño y el estilo de los textos, y el nivel y los fundidos de un sonido. Se conservan su propia parte, su posición en el tiempo y sus palabras.

Un clic derecho en un clip muestra los comandos del portapapeles, **Dividir en el cursor de reproducción**, **Recortar el inicio hasta el cursor**, **Recortar el final hasta el cursor**, **Eliminar**, **Eliminar y cerrar el hueco**, su velocidad, **Reproducirlo hacia atrás**, **Mantener este fotograma**, **Estabilizarlo**, **Desvincular el sonido**, **Editar el sonido…**, **Rellenar el encuadre** y **Color…**; la tecla de menú o Shift+F10 lo abre para lo seleccionado. **Ayuda → Atajos de teclado** (Ctrl+/ o ?) muestra todas las teclas.

### Clips, transiciones, superposiciones y textos

Al exportar cortes y transiciones juntos, cada transición usa la frecuencia de fotogramas de la exportación, incluso después de cortes o transiciones anteriores. Esto evita que las transiciones posteriores detengan la exportación.

Un clip seleccionado se muestra en el inspector:

- su parte (**En** y **Salida**, en su propio video; o arrastra sus extremos), su **Velocidad** (de 0,25× a 4×), si **Su sonido mantiene el tono**, **Reproducirlo hacia atrás** (se guarda completo en la memoria: como máximo unos 13 segundos a 1080p), **Estabilizarlo** y **Mantener este fotograma 2 segundos** (el clip se divide en el cursor de reproducción con el fotograma mantenido entre las dos partes).
  - una imagen tiene su **Longitud** y **Zoom y desplazamiento** (**Imagen fija**, **Acercar**, **Alejar**, **Desplazar a la izquierda**, **Desplazar a la derecha**, **Desplazar hacia arriba**, **Desplazar hacia abajo** y **Hasta dónde**);
- **Fotograma**: **Ajustado** (se ve completo, con barras donde su forma difiere de la del video) o **Relleno** (se cortan sus bordes), **Recortar** a una forma (**Cualquiera**, 16:9, 9:16, 1:1, 4:5), **Recortar en el visor** para arrastrar el recuadro, girado y reflejado, **Fotograma completo**.
- **Color**: **Exposición**, **Contraste**, **Saturación** y **Temperatura**, y la **Página de color** para el resto.
- **Sonido**:
  - **Sin su sonido**, sus **Canales** (**Estéreo**, **Solo izquierdo**, **Solo derecho**, **Izquierdo en ambos lados**, **Derecho en ambos lados**, **Mezclar a mono**, **Intercambiar izquierda y derecha**: un micrófono de solapa grabado en un solo canal se oye en ambos lados con **Izquierdo en ambos lados**), su **Volumen** en dB (hasta +12)
  - **Fundido de entrada** y **Fundido de salida**, su línea de volumen (**Aplanarlo**), las partes silenciadas (**Escucharlo otra vez**), **Limpiar la voz**, **Igualar el volumen** y **Normalizar** (su momento más fuerte llevado a -1 dB)
  - **Su sonido** (el suyo propio, o uno de los sonidos de la edición en su lugar, con la misma sincronización)
  - **Editar el sonido…** (se abre en el [editor de sonido](#the-sound-editor), para efectos, una vista espectral y cortes por palabras; se conserva su duración, y lo que guardes allí se reproduce en su lugar) y **Desvincular el sonido** (a A3, para moverlo, recortarlo y cortarlo por separado, para un corte en J o en L; **Vincularlo de nuevo a su clip** lo devuelve)
- **Hacia el siguiente clip**: un corte, o una transición (**Disolución cruzada**, **Fundido a negro**, **Fundido a blanco**, cortinillas y deslizamientos a izquierda, derecha, arriba y abajo, **Apertura en círculo**, **Cierre en círculo**, **Acercar**) y su **Longitud**.
  - Una transición superpone los clips que une (el video se acorta por su duración), como máximo la mitad de lo que dura el más corto. Un + en un corte de V1 (o Ctrl+T, en el corte más cercano al cursor de reproducción) añade una disolución cruzada; haz clic en una transición para cambiarla.

Cada sonido muestra su forma en la línea de tiempo: el propio de un clip en A1, la música en A2, una voz en off o un sonido desvinculado en A3. Arrastra sus extremos para recortarlo, córtalo con **Cuchilla** (el sonido de un clip, junto con su clip: desvincúlalo para cortarlo por separado), y **Eliminar** o **Eliminar y cerrar el hueco** (en A1, Delete quita el sonido del clip y conserva su imagen).

Los pequeños tiradores de sus esquinas superiores arrastran sus fundidos de entrada y de salida, dibujados como rampas sobre su forma; dos sonidos que se superponen en una pista se funden entre sí en la parte superpuesta. La línea que lo cruza es su volumen: haz clic en ella para añadir un punto, arrastra una parte hacia arriba o hacia abajo (o un punto en cualquier dirección), y haz doble clic en un punto para quitarlo.

Shift y arrastrar sobre un sonido selecciona una parte de él, que Delete silencia, conservando su imagen; **Silenciar de Entrada a Salida** en su menú de clic derecho hace lo mismo entre Entrada y Salida (en el menú **Cronología**, para el sonido de todos los clips). Una insignia muestra sus canales (“L”, “R”, “LL”…).

Su menú de clic derecho también tiene los canales, **Limpiar la voz**, **Igualar el volumen**, **Normalizar**, **Aplanar la línea de volumen**, **Desvincular el sonido** o **Vincularlo de nuevo a su clip**, y **Editar el sonido…**. Los canales, los fundidos, la línea de volumen y las partes silenciadas se oyen mientras reproduces; la limpieza y la igualación, en el video guardado.

Una superposición (una imagen o un video en V2 o V3: un logotipo, una marca de agua, un video en una esquina) tiene **X**, **Y** y **Ancho**, **Opacidad**, cuándo **Empieza** y su **Longitud**, su pista, posiciones (**Arriba a la izquierda**, **Arriba a la derecha**, **Medio**, **Abajo a la izquierda**, **Abajo a la derecha**, **Fotograma completo**), **Pantalla verde** (**Quitar un color**: el color, **Qué tan cerca llega un color** y **Bordes suaves**) y **Fundidos**.

Los textos tienen lo que dicen, su **Estilo** (tamaño, color, **Nada detrás**, **Cuadro oscuro** o **Cuadro claro**, **Un borde alrededor de las letras**, **Negrita**) y **Dónde y cuándo**.

**Crear subtítulos a partir de lo que se dice** (en el inspector sin nada seleccionado, o en el menú **Clip**) escucha el sonido de los clips y la voz en off con el reconocimiento de voz de [Configuración → Voz](/settings?s=voice) en esta computadora (whisper.cpp), y pone cada línea en T1 como un subtítulo que puedes cambiar, mover y ajustar en el tiempo.

Un subtítulo seleccionado tiene **Subtítulos**: un estilo para todos (**Clásica**, **Amarillo en negrita**, **Contorno blanco**, **Grande, en el centro**, **Oscuro sobre claro**), **Guardar como .srt**, **Guardar como .vtt**, **Importar desde un archivo…** y **Eliminarlos**.

**Importar subtítulos (.srt, .vtt)…** (el menú **Archivo**, el inspector sin nada seleccionado, o un archivo de subtítulos soltado en el panel de medios o en la línea de tiempo) pone las líneas de un archivo de subtítulos en T1 como subtítulos, con el estilo de los que ya están. Volver a crear subtítulos, o importarlos, reemplaza los subtítulos de T1, incluidos los que hayas cambiado, así que el editor pregunta antes (**Deshacer** los recupera).

### Color, sonido y exportación

**Color** funciona como la página Color de Resolve, pero más simple. Elige el clip en la tira de arriba (o en la línea de tiempo). **Antes y después** divide el visor con una línea que puedes arrastrar; **Usar en todos los clips** copia el color del clip a todos; **Restablecer el color** lo quita. Debajo del visor:

- **Ruedas**: **Elevación (sombras)**, **Gamma (tonos medios)**, **Ganancia (luces altas)** y **Desplazamiento (todo)**: arrastra el punto hacia un color (con Shift, más fino; doble clic para centrarlo) y ajusta su **Nivel**.
- **Primarios**: **Exposición**, **Temperatura**, **Matiz**, **Contraste**, **Brillo**, **Destacados**, **Sombras**, **Saturación** e **Intensidad**.
- **Curvas**: **Todos**, **Rojo**, **Verde** y **Azul**: haz clic para añadir un punto, arrástralo y haz doble clic para quitarlo.
- **Looks**, cada uno mostrado en el propio fotograma del clip (**Cinematográfico (verde azulado y naranja)**, **Cálido**, **Frío**, **Blanco y negro**, **Vintage**, **Bleach bypass**, **Película desgastada**, **Vivo**, **Noir**, **Hora dorada**, **Mate**, **Noche americana**), con su **Intensidad**.
- **Efectos**: **Viñeta**, **Enfocar**, **Reducir ruido** y **Grano de película**.

Los **Osciloscopios** de la derecha leen la imagen del visor: **Forma de onda** (el brillo a lo ancho de la imagen), **Vectorscopio** (sus colores, con la línea donde caen los tonos de piel) e **Histograma**.

**Audio** tiene un mezclador: para **A1** (el sonido de los clips), **A2** (música) y **A3** (voz en off), un medidor de nivel mientras se reproduce, un fader, su balance, **M** (silenciar) y **S** (solo), y el medidor del conjunto (**Mezcla**).

**Arreglos rápidos** para todo el video: **Limpiar las voces** (se quitan el ruido y los zumbidos graves del sonido de los clips y de la voz en off), **Igualar el volumen** (**Web**, para YouTube y teléfonos, o **Emisión**), **Bajar la música cuando hay voz** y **Aparecer y desvanecer la música**. Los arreglos se oyen en el video guardado. **Editar el sonido…** abre el sonido del clip o del sonido elegido en el editor de sonido.

**Exportar** tiene:

- Ajustes ya preparados: **YouTube 1080p**, **YouTube 4K**, **Reels, TikTok y Shorts**, **Publicación cuadrada** y **Publicación vertical (4:5)**. Cada uno define la forma y el tamaño.
- El **Tipo de archivo** (MP4, MOV, WebM o GIF) y el **Códec** (H.264 se reproduce en todas partes; H.265 y AV1, cuando el ffmpeg de esta computadora los tiene, crean archivos más pequeños que no todos los reproductores pueden abrir).
- **Creado en**: **La tarjeta gráfica cuando sea posible**, indicando cuál se encontró, o **El procesador**.
- El **Tamaño** (mayor que el de los clips si así lo eliges), **Fotogramas por segundo**, **Calidad** (**Archivo más pequeño**, **Estándar**, **Alto**) y **Qué se crea** (**Todo**, o **De entrada a salida**).

**Guardar** y **Guardar una copia** envían el resultado adonde el editor indica debajo; mientras se crea, una barra muestra cuánto ha avanzado y el tiempo restante, con **Detener** (no se guarda nada). Después indica cómo se creó (“Creado en la tarjeta gráfica (NVIDIA NVENC)” o “en el procesador”).

Si una tarjeta gráfica falla, el procesador lo crea de nuevo de inmediato, y la tarjeta no se vuelve a usar hasta que la app se inicie otra vez. Si se usa la tarjeta gráfica o no se decide en [Configuración → Imágenes, video y audio → Usar la tarjeta gráfica para los videos](/settings?s=images&find=Use%20the%20graphics%20card%20for%20videos).

**Archivo** también tiene **Tomar este fotograma como imagen**, **Guardar como GIF** (hasta 60 segundos, sin sonido), **Usar este fotograma como su imagen fija** (el video de una diapositiva), **Importar subtítulos (.srt, .vtt)…**, **Guardar los subtítulos como .srt** y **Guardar los subtítulos como .vtt**; **Editar** tiene **Volver al original**. Un fotograma o un GIF se guarda junto al archivo, o se conserva. Un video editado puede durar hasta una hora.

En un teléfono, el editor muestra el visor y la pista principal, y **Añadir**, **Editar**, **Color**, **Audio** y **Exportar** abren cada uno una hoja desde la parte de abajo; los menús son un solo botón en la parte de arriba, y **Dividir**, **Eliminar** (**Más** tiene **Eliminar y cerrar el hueco**), **Palabras**, **Transición** y **Más** (**Cortar**, **Copiar**, **Pegar**, **Pegar atributos**, **Duplicar**, los recortes y más) de la hoja **Editar** hacen lo que hacen las teclas.

El editor de video necesita ffmpeg en la computadora donde se ejecuta la app: el propio, o el que traen las [herramientas de imágenes](#the-picture-tools-on-this-computer). Sin uno, dice “Video editing needs ffmpeg”, con **Abre Configuración → Imágenes, video y audio**. Abre videos MP4, MOV, M4V y WebM, y acepta imágenes PNG, JPEG, WebP y GIF y sonidos MP3, WAV, M4A, OGG, OPUS y FLAC.

### El editor de sonido

El editor de sonido está organizado como editores de sonido como Audition y Audacity. Arriba están los menús (**Archivo**, **Editar**, **Efectos**, **Generar**, **Ver**, **Ayuda**, cada comando con su atajo), y después **Deshacer**, **Rehacer**, **Guardar una copia** y **Guardar** (su flecha es **Cómo se guarda**).

Debajo está el transporte: **Al principio**, reproducir y pausar (Espacio; Shift+Espacio reproduce la parte elegida), **Detener** (vuelve al punto donde empezó la reproducción), **Grabar** (R), **Repetir** (Q), **Al final**, el tiempo en el que está el cursor de reproducción, la parte elegida (**Inicio**, **Fin** y **Longitud**: escribe un tiempo, o arrastra la palabra para cambiarlo), **Ajuste** (a clips, marcadores, el cursor de reproducción y la cuadrícula de tiempo), el zoom y el medidor (el pico de cada lado, mantenido un instante, y la sonoridad en LUFS).

En la parte inferior, una línea indica la frecuencia de muestreo, mono o estéreo, la duración y cómo se guardará.

**Las pistas.** Cada pista es un carril con un encabezado: su nombre (haz doble clic para cambiarlo), **M** (silenciar), **S** (solo: únicamente se oyen las pistas en solo), el botón redondo **Grabar en esta pista**, el interruptor entre forma de onda y espectrograma, su volumen y su balance (arrastra la palabra, o escribe), y su menú (**Espectrograma**, **Cambiar nombre**, **Eliminar la pista**). Una pista contiene clips, partes de sonidos colocadas una tras otra; se muestran los dos canales de un sonido estéreo. En un carril:

- arrastra sobre la forma de onda para elegir una parte (arrastra por varios carriles para elegirla en varias pistas; Shift+clic la amplía; haz doble clic en un clip para elegirlo entero; Ctrl+A elige todo); los bordes de lo que eliges se ajustan al cruce por cero más cercano.
- haz clic para mover allí el cursor de reproducción (o haz clic o arrastra en la regla).
- arrastra la barra del nombre de un clip para moverlo, o para pasarlo a otra pista; arrastra sus extremos para recortarlo; arrastra los pequeños controles de sus esquinas superiores para hacer un fundido de entrada y de salida; mantén Ctrl (⌥ en Mac) mientras arrastras un clip para arrastrar una copia, y Alt (⌘ en Mac) para arrastrar sin ajuste.
- haz clic derecho en un clip, la parte elegida, un lugar vacío, la regla o un marcador para ver su menú (una pulsación larga en un teléfono).
- haz clic en la línea fina sobre el clip elegido para añadir un punto a su línea de volumen, y arrastra un punto para cambiarlo.
- Ctrl y la rueda hacen zoom alrededor del puntero, la rueda hacia los lados (o con Shift) desplaza la vista, y el borde inferior de un carril cambia su tamaño.
  - **Ver** tiene **Acercar** (+), **Alejar** (-), **Zoom a la parte elegida** (Ctrl+E), **Ajustar el zoom** (Ctrl+F), **Formas de onda más altas** (Alt+=) y **Formas de onda más bajas** (Alt+-), **Pistas más altas** y **Pistas más bajas**, **Espectrograma**, **Mostrar las palabras**, **Ajuste**, **Ajustar a los cruces por cero**
    - **Cuadrícula** (**Desactivado**, **Segundos** o **Pulsos con un tempo**: sus líneas se ven en los carriles y las cosas se ajustan a ellas), **Mantener las pistas sincronizadas** y **Repetir** (Q)
- **M** pone un marcador en el cursor de reproducción, en la regla: haz clic en él para ir allí, arrástralo, haz doble clic para cambiarle el nombre.

**Editar**:

- **Cortar** (Ctrl+X), **Copiar** (Ctrl+C), **Pegar** (Ctrl+V: en el cursor de reproducción, o en lugar de la parte elegida; también pega lo que copiaste en el editor de otro sonido)
- **Eliminar** (Supr: lo que sigue retrocede para cerrar el hueco; sin nada elegido, elimina el clip elegido)
- **Eliminar y cerrar el hueco** (Shift+Supr: el tiempo se quita de todas las pistas y los marcadores retroceden con él)
- **Silencio** (Ctrl+L: queda en silencio, nada se mueve), **Duplicar** (Ctrl+D), **Dividir en el cursor de reproducción** (S o Ctrl+I)
- **Recortar a la parte elegida** (Ctrl+T), **Insertar silencio…**, **Seleccionar todo**
- **No seleccionar nada** (Escape), **Añadir un marcador**, **Marcador o borde de clip anterior** ([) y **Siguiente marcador o borde de clip** (])
- **Eliminar los marcadores** y **Añadir una pista**.

Una edición se hace en las pistas de la parte elegida; si no hay, en la pista elegida; y si tampoco, en todas. **Efectos → Cambiar la velocidad…** reproduce una parte más rápido o más lento manteniendo su tono, y **Efectos → Acortar pausas…** busca en la pista elegida cada pausa más larga de lo que indiques y conserva solo un poco de cada una.

**Menús del clic derecho.** Haz clic derecho (en un teléfono, mantén pulsado; con un teclado, la tecla de menú o Shift+F10) en: un clip, para **Cortar**, **Copiar**, **Pegar después**, **Dividir en el cursor de reproducción**, **Duplicar**, **Eliminar**, **Eliminar y cerrar el hueco**, **Fundido de entrada** y **Fundido de salida** (cada uno con varias duraciones), **Fundidos suaves**, **Restablecer la línea de volumen** y **Propiedades…**.

La parte elegida, para **Cortar**, **Copiar**, **Pegar**, **Eliminar**, **Eliminar y cerrar el hueco**, **Silencio**, **Recortar a la parte elegida**, **Efectos aplicados** (la lista del menú **Efectos**), **Zoom a la parte elegida** y **Repetirlo en bucle**; un lugar vacío de un carril, para **Pegar aquí**, **Añadir un marcador aquí** y **Añadir una pista**; la regla, para **Añadir un marcador** y **Reproducir desde aquí**; un marcador, para **Cambiar nombre** y **Eliminar**.

Un punto de una línea de volumen, para **Quitar el punto**. Usan las mismas palabras y muestran las mismas teclas que los menús de arriba.

**Mantener las pistas sincronizadas.** Con **Ver → Mantener las pistas sincronizadas** activado (lo está al principio), eliminar, cortar o pegar en algunas pistas cierra o abre el mismo tiempo en todas las pistas y mueve los marcadores con él, de modo que lo que alineaste sigue alineado, como el bloqueo de sincronización de Audacity. **Eliminar y cerrar el hueco** hace eso esté la marca como esté; con la marca desactivada, **Eliminar** cierra el hueco solo en las pistas elegidas.

**La línea de volumen.** Elige un clip y aparece una línea fina sobre él. Haz clic en la línea para añadir un punto, arrastra un punto hacia arriba y hacia abajo (silencio abajo, tal cual en el medio, el doble de fuerte arriba; se acerca por imán a tal cual y a silencio) y a lo largo del clip, y haz doble clic en un punto (o **Quitar el punto** en su menú) para quitarlo.

El clip suena más fuerte y más bajo a lo largo de la línea, tal como lo oyes y como se guarda; los puntos se quedan con el sonido cuando divides, recortas o cambias la velocidad del clip. Los fundidos de un clip son **Recto** o **Suave** (**Forma del fundido** en **Propiedades**, o **Fundidos suaves** en el menú del clip).

**Ajuste y cuadrícula.** Mientras **Ajuste** está activado, lo que arrastras se coloca en los bordes de los clips, el cursor de reproducción, los marcadores, la parte elegida y las líneas de la cuadrícula; mantén Alt (⌘ en Mac) para arrastrar sin ajuste.

Mientras **Ajustar a los cruces por cero** está activado (lo está al principio), los bordes de una parte que eliges y **Dividir en el cursor de reproducción** van al lugar más cercano donde la onda pasa por cero, de modo que un corte no produce un chasquido.

**Ver → Cuadrícula** dibuja líneas cada cierto número de segundos, o cada pulso con un tempo (una línea más gruesa por cada compás de cuatro; **Pulsos con un tempo** pide el tempo, **Tempo de la cuadrícula**).

**Claves.** J reproduce hacia atrás, L hacia delante (cada nueva pulsación duplica la velocidad, hasta cuatro veces, como en el editor de video) y K detiene; Repetir pasó a Q. [ y ] saltan al marcador o borde de clip anterior y siguiente. **Ayuda → Atajos de teclado** (Ctrl+/ o ?) muestra todas las teclas, incluidas las que no están en ningún menú.

**Traer sonidos**: **Archivo → Añadir un sonido guardado…** o **Añadir un sonido desde este dispositivo…** lo coloca en una pista propia en el cursor de reproducción, con su propio volumen, balance y fundidos: música bajo una voz, un efecto de sonido en un momento.

También puedes soltar sonidos, o videos por su sonido, desde tu computadora sobre el editor: si los sueltas sobre una pista, el sonido va en ese momento de esa pista (después del clip que haya allí, si no cabe); si los sueltas en cualquier otro sitio, obtiene una pista nueva en el cursor de reproducción.

**Grabar** (R) graba desde el micrófono en el cursor de reproducción mientras suena el resto: en la pista cuyo botón redondo está activado (sobre lo que haya), o en una pista nueva; crece en su pista mientras hablas, y Grabar de nuevo (o Detener) lo termina.

**Efectos**: el panel **Efectos** es un rack. **Añadir** (o el menú **Efectos**) pone un efecto en lo que está elegido: en la parte elegida de sus pistas, si no, en la pista elegida, y si no, en todo el sonido (todas las pistas mezcladas); la línea de la parte superior del panel indica cuál.

Cada efecto es una tarjeta con sus ajustes (cada uno con su valor para escribir, y un doble clic para volver al original), sus ajustes predefinidos, aquello en lo que está aplicado (**Todo**, o la parte elegida: haz clic para cambiarlo), un interruptor para desactivarlo y activarlo, y **Más** (⋯: **Subir**, **Bajar**, **Quitarlo**); arrastra su asa para moverlo.

Los efectos de una pista van antes que los de todo el sonido. Los efectos:

- **Volumen**, **Fundido de entrada** y **Fundido de salida** (sobre la parte elegida, o los primeros o últimos segundos; **Recto** o **Suave**), **Normalizar** (su pico más alto a un nivel) y **Sonoridad** (**Podcast (−16 LUFS)**, **Streaming (−14 LUFS)** o **Emisión (−23 LUFS)**, con sus picos por debajo de −1 dB).
- **Reducción de ruido** (**Suave**, **Media** o **Fuerte**: siseo, zumbido, un ventilador).
- **Ecualizador** (**Graves**, **Medio**, **Agudos**, **Corte de graves**, **Corte de agudos**; ajustes predefinidos **Voz más clara**, **Teléfono**, **Radio**, **Más cálido**, **Más brillante**, **Menos retumbo**, **Más graves**), **Paso alto** y **Paso bajo**.
- **Compresor** (**Suave**, **Voz**, **Fuerte**, **Música**, o su umbral, ratio, ataque, liberación y ganancia de compensación) y **Limitador**.
- **Tono** (más agudo o más grave a la misma velocidad), **Invertir**, **Eco**, **Reverberación** (**Habitación pequeña**, **Habitación**, **Auditorio** o **Catedral**) y **A mono**.

Los oyes mientras editas, tal como serán, salvo la reducción de ruido, que se oye una vez guardado; normalizar, la sonoridad y el compresor se acercan a lo que se guarda.

**Propiedades** muestra el clip elegido (dónde empieza, la parte de su sonido que reproduce, su **Velocidad (manteniendo su tono)**, **Ganancia**, **Fundido de entrada** y **Fundido de salida**, **Forma del fundido**, su **línea de volumen** con **Restablecer**, **Eliminar el clip**) o la pista elegida (**Volumen**, **Balance**, **Silenciar**, **Solo**). **Historial** enumera cada paso: haz clic en uno para volver a él (y avanzar de nuevo, hasta que cambies algo).

**IA**: **Crearlo con IA** crea **Música**, **Una voz** (las palabras que decir, cómo suena, su voz) o **Un efecto de sonido**, con los modelos de [Configuración → Imágenes, video y audio](/settings?s=images), y lo coloca en una pista nueva en el cursor de reproducción.

El modelo y su precio se muestran antes de crear nada («Lyria 3 Pro, unos $0,08»), y también el botón; sin una clave de OpenRouter, la pide en el mismo lugar, como hacen los demás editores.

**Leer lo que se dice** hace que el reconocimiento de voz de esta computadora ([Reconocimiento de voz en el servidor](/guide/documents-voice#speech-recognition-on-the-server), con whisper.cpp) lea las palabras de la pista elegida, sin costo: se muestran bajo su forma de onda (haz clic en una palabra para elegirla, Shift+clic para elegir más, y Supr las quita), y **Quitar muletillas** elimina de una vez todos los “eh” y “mmm”.

**Guardar** crea el sonido con ffmpeg, con una línea que indica cuánto lleva, y **Detener**. **Cómo se guarda**: el **Tipo de archivo** (**MP3** suena en todas partes; **M4A** es pequeño y bueno para dispositivos Apple y video; **OGG** (Opus) es el más pequeño; **WAV** y **FLAC** conservan cada muestra), su **Calidad** (kilobits por segundo) o **Bits por muestra**, **Canales** (**Tal cual**, **Mono** o **Estéreo**) y **Frecuencia de muestreo**.

Si se guarda sobre un archivo, conserva su tipo. El editor abre sonidos MP3, WAV, M4A, AAC, OGG, Opus, FLAC y WebM, y el sonido de un video MP4, MOV, M4V, WebM o MKV; un sonido largo se reproduce con menos calidad mientras editas (el guardado se crea a partir del propio archivo), y un sonido editado puede durar hasta 4 horas.

Necesita ffmpeg en la computadora donde se ejecuta la app, igual que el editor de video.

El sonido de un video, abierto desde el editor de video, conserva la duración del video: al eliminar queda silencio donde estaba, al pegar se pone encima de lo que hay, y nada cambia de velocidad; **Guardar** lo devuelve al video.

En un teléfono, las pistas llenan la pantalla sin sus encabezados, el transporte está abajo con **Efectos**, **Clip**, **Historial** e **IA** debajo (cada uno se abre como una hoja), y los menús están bajo un solo botón; una pulsación larga hace lo que hace un clic derecho.

## Hecho con IA a partir de un tipo

La app sabe hacer bien 254 tipos de cosas:

- Diapositivas (un análisis FODA, una línea de tiempo, una pregunta de cuestionario) y presentaciones (una presentación para inversionistas, una clase, una defensa de tesis).
- Documentos (una carta de presentación, un acta de reunión, una propuesta de subvención) y secciones de un documento (un resumen ejecutivo, una tabla de riesgos).
- Páginas (un seguimiento de hábitos, una página de aterrizaje, una calculadora de préstamos) y bloques de una página (una tabla de precios, preguntas y respuestas).
- Hojas de cálculo (un presupuesto, un calendario de pagos de un préstamo).
- Diseños (un cartel de un evento, un folleto de rebajas, una miniatura de YouTube, una tarjeta de presentación).
- Diagramas (un diagrama de flujo, un proceso por carriles, un organigrama, un mapa mental, una arquitectura de sistema, un esquema de base de datos).

Elige uno, di de qué trata si quieres, y un agente lo crea a partir de lo que hay, con su mismo aspecto:

- **Diapositivas**: **Insertar → Diapositiva hecha con IA**, la parte superior del menú **Nueva diapositiva** de la barra de herramientas, o **Una diapositiva hecha con IA después de esta** en **Más** (⋯) de una diapositiva en la lista de diapositivas. Se coloca después de la diapositiva que estás viendo (o de esa diapositiva).
- **Un documento**: **Insertar → Sección creada con IA**, donde está el cursor.
- **Una página** (en **Editar**): **Añadir → Añadir un bloque hecho con IA**, donde indique **Colocar** (**Después**, **Dentro** o **Al final**).
- **Algo nuevo**: en **Nueva**, los tipos que hay bajo **Descríbelo y un agente lo crea**, o **Más tipos** para verlos todos (para una página, un diseño, diapositivas, un documento, una hoja de cálculo o un diagrama: consulta [Crear una página](#make-a-page)).
- **A partir de lo que tienes**: **Convertir en** en **Más** (⋯) de la página abierta, y luego **Diapositivas**, **Un documento**, **Una página** o **Un diagrama** (los tipos que aún no es): se crea uno nuevo a partir de ella, y la original queda como estaba.

La galería muestra los tipos como tarjetas, con **Buscar por nombre** y una etiqueta para cada grupo (las diapositivas, por ejemplo, bajo **Aperturas**, **Contenido**, **Números**, **Pasos y tiempo**, **Negocios**, **Enseñanza**, **Imágenes** y **Cierres**). Elige uno y verás su descripción; escribe de qué trata en **¿De qué trata? (opcional)** y haz clic en **Crearla**.

En una presentación hecha para PowerPoint, los tipos que necesitan el formato web (una pregunta de cuestionario, una encuesta, tarjetas de estudio, un modelo 3D, una parte interactiva) están marcados con **Formato web** y se crean lo más parecido que permite PowerPoint ([Diapositivas para la web o para PowerPoint](#slides-for-the-web-or-for-powerpoint)).

Después:

- **En un editor**, se abre su panel **Preguntar** y el agente empieza de inmediato (tus cambios se guardan antes), con el agente y el modelo que elegiste por última vez en la página de inicio.
  - Ves tu petición en una línea («Añade una diapositiva después de la diapositiva 3: análisis FODA — el primer año de nuestra panadería»), y el agente primero lee cómo hace la app ese tipo («Leyendo cómo se hace “análisis FODA”»), luego lo crea, mientras tú lo ves ([Cambiarlo pidiéndoselo a un agente](#change-it-by-asking-an-agent)).
- **Desde Nueva con un tipo, y desde Convertir en**, empieza una sesión de inmediato («Crea diapositivas: presentación para inversionistas — …», «Convierte “Plan de la panadería” en diapositivas»), con el agente y el modelo que elegiste por última vez, en el proyecto en el que estás (su carpeta y su agente) o en una carpeta de tarea nueva, y lo que crea se conserva en ese proyecto.
- **Junto a una conversación**, en el panel donde se abren las páginas y las diapositivas, la petición va al cuadro de mensaje de esa conversación, para que tú la envíes.

## Cambiarlo pidiéndoselo a un agente

**Preguntar**, en la parte superior de una página, unas diapositivas, un documento, una hoja de cálculo, un documento LaTeX, un cuaderno o un diagrama abiertos, abre un panel a su lado (encima en un teléfono) donde un agente lo cambia por ti:

![Un documento con Preguntar abierto: un cuadro para decir qué debe cambiar y ejemplos para empezar](images/library-ask.webp)

1. Elige de qué se trata: para diapositivas, **Esta diapositiva**, **Todas las diapositivas** o **Lo seleccionado** (las partes seleccionadas de la diapositiva); para un documento, **Todo el documento**, **Esta sección** (en la que estás), **Las palabras seleccionadas** o **La imagen seleccionada**;
   - para una hoja de cálculo, **Todo el libro**, **Esta hoja** o las celdas seleccionadas; para un documento LaTeX, **Todo el documento**, **Este archivo**, **Esta sección** o las líneas seleccionadas; para un cuaderno, **Todo el cuaderno** o la celda seleccionada (**Celda 3**);
   - para un diagrama, **Todo el diagrama**, **Esta página** o las formas y conectores seleccionados; para una página, **La página completa** o **La parte elegida** (después de **Preguntar al agente** sobre una parte en **Editar**).
2. Di qué debe cambiar («acorta los títulos», «añade una diapositiva con un gráfico de estos números», «haz esta sección más amigable», «añade una fila de total debajo de los números», «corrige los errores para que se pueda compilar») y envíalo. Los cambios que aún no están guardados se guardan antes, para que el agente trabaje sobre ellos.
3. El agente empieza con el agente y el modelo que elegiste por última vez en la página de inicio; el panel muestra su trabajo y su respuesta, y lo que tienes abierto muestra sus cambios a medida que los escribe, con el cursor del agente donde llegan sus palabras ([Ver una página mientras se escribe](#watch-a-page-as-it-is-written)).
   - Un cambio grande puede llegar por partes, una sección o unas pocas diapositivas cada vez, y cada una se ve al guardarse. Cada cambio es una versión, así que puedes volver atrás ([Volver a una versión anterior](#go-back-to-an-earlier-version)).

Di más en el cuadro de mensaje del panel; los botones que hay encima indican en tu mensaje a qué diapositiva o parte te refieres. **Una nueva petición** empieza de cero, y **Abrir como sesión** abre la conversación en su propia página (se queda entre tus sesiones). En un teléfono, **Ver la página** pliega el panel mientras el agente trabaja; el botón de la parte inferior lo vuelve a mostrar.

**Preguntar al agente sobre esto** abre el panel con lo que seleccionaste: una parte de una diapositiva, una parte de una página en **Editar**, palabras o una imagen de un documento, celdas de una hoja de cálculo (en su menú contextual), líneas de un documento LaTeX (**Preguntar al agente** en su barra de herramientas), la celda de un cuaderno (**Preguntar a un agente sobre esta celda** en sus herramientas) o las formas de un diagrama (**Preguntar al agente sobre esto** en su menú contextual, o las chispas de su barra de herramientas).

El agente de un cuaderno también puede limitarse a responder: «¿qué hace la celda 4?». **Pedir al agente que los corrija**, bajo los errores de un documento LaTeX, pide que se corrijan todos.

El agente que está junto a la página sabe exactamente lo que seleccionaste (una diapositiva por su número y título, una parte y su imagen, las celdas, las líneas, la celda de un cuaderno) y lo que puede hacer el editor.

Además de cambiar palabras, partes y celdas, un agente hace en toda la página lo que el editor hace con un clic, cada cosa como una versión propia que se muestra de inmediato:

- Anima todas las diapositivas, corrige lo que encuentra la comprobación de accesibilidad, hace una presentación compatible con PowerPoint o le aplica un tema, y actualiza los gráficos hechos a partir de una hoja de cálculo.
- Acepta o rechaza los cambios sugeridos, ordena una hoja o elimina sus filas duplicadas, y resume una tabla en una hoja nueva.
- Mueve los archivos de un documento LaTeX, borra las salidas de un cuaderno, o vuelve a distribuir un diagrama y da a sus formas un mismo aspecto ([Pedir a un agente que haga lo que hace un editor](/guide/ask-agents#have-an-agent-do-what-an-editor-does)).

Crea, cambia y edita la imagen seleccionada con sus propias herramientas de imágenes, y pone el resultado en su lugar.

## Resolver comentarios con IA

Los comentarios son una forma de pedir cambios justo donde hacen falta. Selecciona unas palabras y coméntalas mientras lees (en un documento, un documento LaTeX, unas diapositivas, una hoja de cálculo o una página), y luego deja que un agente los resuelva, sin escribir nada:

- **Resolver con IA**, la chispa de un comentario, envía ese comentario a un agente.
- **Resolver 3 comentarios con IA**, en la parte superior de los comentarios, envía todos los abiertos: en un documento LaTeX los de todos los archivos, en una hoja de cálculo los de la hoja.
- **Preguntar a la IA**, junto a **Comentar** mientras escribes un comentario nuevo (o Ctrl+Shift+Enter), lo guarda y lo envía de inmediato.

El agente hace el cambio que pide cada comentario y, al guardar, responde al comentario con una frase que dice qué cambió y lo resuelve; su respuesta aparece como **Agente** entre los comentarios resueltos. Un comentario que solo hace una pregunta recibe una respuesta y se queda abierto para que lo leas, y lo mismo ocurre con uno que no puede hacer, con el motivo.

Mientras trabaja, cada comentario en el que está dice «La IA está trabajando en esto», la parte superior de los comentarios indica cuántos son, y ves llegar sus cambios ([Ver una página mientras se escribe](#watch-a-page-as-it-is-written)).

Pasa por el panel **Preguntar** ([Cambiarlo pidiéndoselo a un agente](#change-it-by-asking-an-agent)), con el agente y el modelo que elegiste por última vez en la página de inicio, y tus cambios aún no guardados se guardan antes.

Cuando hay una conversación abierta en el panel, la petición continúa en ella (después de su turno, si el agente está trabajando), así que puedes enviar los comentarios uno a uno a medida que los escribes; donde el panel taparía la página, se pliega en el botón de la parte inferior.

Junto a una conversación, la petición va a esa conversación; para un archivo LaTeX abierto desde [Archivos](/guide/files-git#edit-word-excel-csv-and-latex-files), va al panel **Preguntar** de allí.

Para revisar cada cambio antes de que entre, haz que un documento sugiera primero los cambios ([Sugerir cambios](#suggest-changes)): los cambios del agente llegan entonces como sugerencias que puedes aceptar o rechazar. En un documento LaTeX, activa **Control de cambios**. Cada guardado es una versión, así que siempre puedes volver atrás ([Volver a una versión anterior](#go-back-to-an-earlier-version)).

## Cambiar el nombre de una página

Haz clic en el título de la página en la parte superior, o usa **Más** (⋯) → **Editar el título y la descripción** en la página abierta, o **Cambiar nombre** en **Más** (⋯) de su mosaico en el **Resumen** del proyecto. Escribe el nombre nuevo (hasta 120 caracteres), cambia su descripción si quieres (consulta [Descripciones](#descriptions)) y haz clic en **Guardar**. El nombre de la página es también el que recibe cuando la añades a la pantalla de inicio de un teléfono.

## Bloquear una página y las páginas que enlazan con ella

**Más** (⋯) → **Bloquear la página** evita que cambie por accidente: se abre solo para usarla (sin **Editar** ni **Código**), una banda indica que está bloqueada y nadie crea una versión nueva de ella, tampoco un agente, hasta que hagas clic en **Desbloquear** ahí (o en **Más** → **Desbloquear la página**). Sus bases de datos siguen aceptando filas, y lo que guarda se queda como estaba.

**Más** → **Enlazada desde…** muestra las páginas que enlazan con esta (con **@**, o **Enlace a una página**): haz clic en una para abrirla.

## Volver a una versión anterior

Cada guardado de una página es una versión propia: la primera (guardada o hecha por ti, o guardada por un agente), cada cambio que guarda un agente, cada cambio que guardas en el editor, cada cambio guardado mediante la API o la CLI, cada cambio hecho en su archivo en la carpeta de un proyecto y cada versión anterior que recuperas. No se pierde nada cuando una página cambia.

1. Abre la página y haz clic en **Versiones**.
2. La lista muestra cada versión (`v3`), su título (**El último** para la actual), cuándo se hizo, de dónde vino (**por el agente**, **guardado por ti**, **Editado**, **Guardado mediante la API**, **hecha por ti**, **cambiado en su archivo** o **recuperada**) y su tamaño.
3. Haz clic en una versión para verla.
   - Una banda sobre la página dice «Una versión anterior, tal como estaba hace 2 días. Lo que cambies aquí no se conserva». La versión anterior funciona con los datos de la página, pero todo lo que cambies en ella se descarta.
   - Un documento se abre con lo que cambió desde esa versión marcado en sus palabras y enumerado a un lado ([Comparar con una versión](#documents)); en una hoja de cálculo, **Herramientas → Comparar con la versión anterior** muestra lo que cambió esa versión ([Ver qué cambió en una hoja de cálculo](#see-what-changed-in-a-spreadsheet)).
4. Haz clic en **Recuperar** para hacerla la actual, o en **Volver a la más reciente** para salir.

Recuperar una versión la añade como una versión nueva encima («La versión 3 ha vuelto, como versión 6»), así que las versiones posteriores también se conservan. Los datos de la página no se tocan.

Un agente que guarda una página varias veces seguidas mientras responde a un mensaje (un documento escrito sección a sección, por ejemplo) deja una sola versión: la última, con una línea que dice cuántos guardados contiene (**4 guardados**). Una versión que guardaste o recuperaste nunca se sustituye así, y el siguiente mensaje que envíes empieza una nueva.

Los guardados de un mismo periodo de edición en directo (un documento, una hoja de cálculo, unas diapositivas, un diagrama o un documento LaTeX que varias personas editan como se explica en [Editar juntos, en directo](#edit-together-live)) se funden en una versión del mismo modo, con una línea que dice cuántos guardados contiene, hasta 10 minutos. **Guardar** (o Ctrl+S) conserva la versión ahora, y lo que venga después empieza una nueva; una versión a la que pusiste nombre nunca se funde con otra.

Una página conserva sus 40 versiones más recientes. Las más antiguas se van primero, también cuando las versiones juntas superan los 24 MB; la versión actual siempre se queda. Una versión a la que pusiste nombre (en un documento LaTeX, **Herramientas → Poner nombre a esta versión**) se conserva más allá de las 40 más recientes y muestra su nombre en la lista.

Una imagen, un vídeo o un sonido guardados conservan la versión que eran cada vez que se sobrescriben: por ti en su editor, por un agente, a través de su archivo en la carpeta de un proyecto, o por alguien con quien lo [compartiste](#share-with-people).

En su página, **Más** (⋯) → **Versiones anteriores** las enumera, de la más reciente a la más antigua, cada una con cuándo se sobrescribió, su tamaño y su duración, y quién la hizo cuando fue alguien con quien la compartiste.

Haz clic en la de una imagen para verla a tamaño completo, en el botón de descarga para guardar su archivo, o en **Recuperar** para mostrarla de nuevo: la que se muestra ahora se conserva a su vez entre las versiones anteriores. Cada una conserva las últimas cinco, hasta un máximo de 2 GB; las más antiguas se van primero. Sus comentarios se mantienen a lo largo de sus versiones.

## Los datos que guarda una página

Una herramienta pequeña necesita recordar cosas: los entrenamientos que registraste, las casillas que marcaste, las entradas de tu presupuesto. Una página guardada almacena esos datos con la app, en la computadora donde se ejecuta, no en un solo navegador. Así muestra los mismos datos dondequiera que la abras: en su propia página, en su tarjeta de la conversación y en su propia dirección en tu teléfono.

- La barra superior de la página muestra cuánto guarda (`keeps 14 KB`), y su mosaico en el **Resumen** del proyecto indica que guarda datos.
- Una página puede guardar unos 2 MB en total, hasta 512 KB en una entrada y hasta 1.000 entradas. Pasado ese límite, no puede guardar más.
- Las versiones nuevas y las versiones recuperadas conservan los mismos datos.
- Los agentes pueden leer los datos de una página, para responder preguntas sobre ella («¿cuántas carreras registré este mes?») o para cambiar la página y adaptarla a esos datos.
- Las filas de una [base de datos](#databases) también se guardan aquí, bajo su nombre (`n-db:` y el nombre).
- Una copia publicada de una página no guarda datos (consulta [Publicar una página](#publish-a-page)).

Para ver lo que guarda una página, ábrela y usa **Más** (⋯) → **Lo que guarda**. Cada valor aparece con su nombre, su tamaño y cuándo cambió; haz clic en uno para leerlo. Su papelera quita ese único valor; **Descargar** los guarda todos en un archivo `.json`, y **Olvidar todo** vacía los datos de la página (la página en sí se queda). Ambas acciones piden confirmación antes y no se pueden deshacer.

## Editar juntos, en vivo

Un documento, una hoja de cálculo, unas diapositivas, un diagrama o un documento LaTeX lo edita en vivo, al mismo tiempo, todo el que lo tenga abierto: tú, las personas con una cuenta en tu Hydor ([Dar a otras personas cuentas propias](/guide/app#give-other-people-accounts-of-their-own)) y las personas que abrieron un enlace de **Editar** (consulta [Compartir con otras personas](#share-with-people)). No hay nada que activar.

- **Quién está aquí**: una barra en la barra superior del editor muestra una marca de color por cada persona que tiene abierto lo mismo, con su nombre al pasar el puntero, e indica si la conexión en vivo está activa (**Sincronización en vivo conectada**, o **Reconectando…** mientras se restablece). Si hay más personas de las que caben, la última marca cuenta el resto.
- **Un documento LaTeX** es un texto en el que todos escriben a la vez, como en Overleaf: el cursor y las palabras seleccionadas de cada persona se muestran en su color, con su nombre, y lo que una persona escribe aparece en el código fuente de las demás mientras lo escribe.
  - Las páginas de cada persona se componen para ella como antes. Se guarda solo de la misma manera (ver más abajo), y **Guardar** crea una versión como antes.
- **Un documento, una hoja de cálculo, unas diapositivas o un diagrama** se edita cambio a cambio, no se guarda como un todo: cada cambio aparece en los editores de las demás personas en cuanto se hace, y nada espera a que alguien guarde.
  - Dos personas pueden escribir en el mismo párrafo o en el mismo cuadro de texto a la vez y ambas conservan lo que escribieron; cuando dos personas escriben en la misma celda de una hoja de cálculo, queda lo último que se escribió.
  - El cursor y las palabras seleccionadas de cada persona (documentos), las celdas seleccionadas (hojas de cálculo: su nombre en el recuadro, y un punto en la pestaña de la hoja cuando está en otra hoja), las partes seleccionadas (diapositivas: con un contorno y su nombre) y las formas seleccionadas (diagramas: con un contorno y su nombre) se muestran en su color.
- **Deshacer y Rehacer** (Ctrl+Z, Ctrl+Shift+Z) revierten solo tus propios cambios, nunca los de otra persona.
- **Se guarda solo.** Una línea en la parte inferior del editor dice **Guardado**, **Guardando…**, **Sin conexión — los cambios se conservan aquí** o **Solo lectura**. Unos 2 segundos después de dejar de escribir se guarda (como máximo cada 10 segundos mientras se sigue escribiendo).
  - Sin conexión, tus cambios esperan en el editor y se envían cuando vuelve la conexión. **Solo lectura** corresponde a una cuenta que solo puede ver: el editor sigue a las demás personas en vivo pero no puede cambiar nada.
  - **Guardar** (o Ctrl+S) guarda la página ahora, como una versión propia (consulta [Volver a una versión anterior](#go-back-to-an-earlier-version)).
- **El guardado de un agente** (o uno hecho a través de la API) mientras las personas escriben se combina con lo que escribieron: no se pierde nada de lo suyo, y los cambios del agente aparecen en vivo en sus editores.
- **Los archivos de texto** en [Archivos](/guide/files-git#open-and-edit-a-file) funcionan como LaTeX, con cursores, y los cambios de un agente en un archivo también aparecen en vivo. Un archivo en el disco cambia solo cuando alguien pulsa **Guardar**: no hay guardado automático en el disco, y las demás personas lo ven entonces guardado, sin aviso de «cambiado en el disco».

## Compartir con otras personas

Puedes compartir una cosa que guardas tú solo (un documento, unas diapositivas, una hoja de cálculo, un documento LaTeX, un cuaderno, un tablero, una página, un diseño, una imagen, un video o un sonido) con las personas que elijas, cada una con su propio enlace, o con un único enlace para cualquiera que lo tenga, y con una contraseña si quieres (solo tú y las cuentas de administrador pueden crear enlaces para compartir).

![El menú Compartir de una presentación: compartir con otras personas, su propia dirección para un teléfono y la publicación](images/library-share.webp)

Sin tu contraseña, abren solo esa cosa y, con **Solo lectura**, simplemente la miran; con **Ver y comentar**, la comentan con su propio nombre; y con **Editar**, la cambian. Nunca acceden a tus agentes, tus archivos, tu configuración ni a nada más de la app.

```mermaid
flowchart TD
  A[Quieres que otras personas lo abran] --> B{¿Quiénes?}
  B -- personas que eliges --> C[Compartir con otras personas: un enlace propio para ver, comentar o editar]
  B -- cualquiera con un enlace --> D[Publicar en un enlace que otras personas puedan abrir]
  B -- tú, en tu teléfono --> E[Su propia dirección, añadida a la pantalla de inicio]
```

Para compartir en cambio un proyecto entero, consulta [Compartir un proyecto con otras personas](/guide/projects#share-a-project-with-people); para compartir un archivo o una carpeta, consulta [Compartir un archivo o una carpeta](/guide/files-git#share-a-file-or-a-folder). Para dar acceso a una cuenta de tu Hydor en lugar de un enlace, consulta [Dar acceso a una cuenta de Hydor](#give-a-hydor-account-access).

### Invitar a alguien

1. Abre **Compartir con otras personas**: en una página, un documento, unas diapositivas, una hoja de cálculo, un documento LaTeX o un diseño, haz clic en **Compartir** en la parte superior y luego en **Compartir con otras personas**; en una imagen, un video o un sonido, haz clic en **Compartir** en la parte superior; o elígelo en **Más** (⋯) de su mosaico en el **Resumen** del proyecto.
2. En **Crear enlace**, elige **Persona concreta** o **Cualquiera con el enlace**. Para una persona concreta, escribe **Su nombre**: sus comentarios y cambios aparecen con ese nombre. Un enlace para cualquiera que lo tenga no necesita nombre: quien lo abra puede escribir un nombre para mostrar propio (**Tu nombre para mostrar**), y quien no lo haga aparece como **Anónimo**.
3. Elige lo que pueden hacer: **Solo lectura**, **Ver y comentar** o **Editar**. Una línea debajo explica qué significa eso para este tipo de elemento.
4. Elige cuánto tiempo funciona el enlace: **Una semana**, **Un mes** o **Hasta que lo detengas**.
5. Para pedir una contraseña al abrir el enlace, escríbela en **Contraseña (opcional)**.
6. Haz clic en **Crear su enlace** (**Crear enlace** para cualquiera que lo tenga). Cópialo con el botón de copiar y envíalo, o haz clic en el botón del código QR para mostrarlo como un código QR para la cámara de un teléfono.
   - El enlace se muestra solo ahora: la app guarda únicamente una huella de él, así que no puede volver a mostrarlo. Siempre puedes crear uno nuevo.

Una cosa compartida muestra en su mosaico con cuántas personas se comparte y cuándo cambió por última vez, y el número de personas aparece junto a **Compartir con otras personas**. Un agente también puede compartirla, con tu visto bueno cada vez: «Comparte el capítulo 3 con María para que pueda comentar, durante un mes».

### Lo que pueden hacer

Su enlace abre la cosa por sí sola, con el aspecto de la app: su nombre arriba, **Descargar** (sus archivos: un PDF, un documento de Word, la imagen, el video…) y, a la derecha, su propio nombre, cuyo menú indica qué pueden hacer, hasta cuándo y quién lo compartió con ellos, con **Idioma** y **Tema** para su navegador.

- **Solo lectura**: la abren y la leen, y la descargan, y nada más: sin comentarios, sin edición, y un documento LaTeX no se compone para ellos. La ven tal como estaba guardada cuando la abrieron; si la abren de nuevo, ven la más reciente.
- **Comentarios**, con **Ver y comentar** o **Editar**, sobre:
  - las palabras de un documento, de un documento LaTeX o de una página (pegan las palabras a las que se refieren, o las omiten para referirse a todo)
  - una diapositiva (la eligen) y una celda de una hoja de cálculo (su hoja, y la celda como B4)
  - un punto de una imagen (hacen clic en él: un marcador numerado), o un momento de un video o un sonido (donde se está reproduciendo: una marca a lo largo de su duración).
  - Responden a cualquier comentario y resuelven o reabren alguno, pero solo cambian o eliminan los suyos. Un cuaderno se comparte para leer: nunca se ejecuta a través de un enlace y no admite comentarios.
  - Un tablero también se comparte para leer: sus tarjetas se muestran como las ves tú, sin nada que cambiar. Los comentarios aparecen en vivo en los editores de las demás personas a medida que se hacen.
- **Editar**: los documentos, las hojas de cálculo, las diapositivas, los diagramas y los documentos LaTeX se abren en los editores propios de la app (LaTeX solo donde esta computadora los compone en un entorno aislado, en Linux), como con los [documentos editables de un proyecto](/guide/projects#changes-under-their-name), y todas las personas que tengan uno abierto, tú también, lo editan juntas, en vivo, con una marca para cada persona (consulta [Editar juntos, en vivo](#edit-together-live)).
  - Una página o un diseño también se abre en su editor: pueden cambiar sus palabras, imágenes y disposición, pero nunca su código (sus scripts y lo que se ejecuta al hacer clic en algo), y una imagen proviene de su dispositivo, no de una dirección web.
  - Una imagen, un video o un sonido tiene **Editar** en la parte superior, que abre el [editor de imágenes](#the-picture-editor), el [editor de video](#the-video-editor) o el [editor de sonido](#the-sound-editor); su **Guardar** pone la nueva versión en lugar de la anterior.
  - A través de un enlace, estos editores no tienen herramientas de IA ni nada tuyo que añadir (solo lo que traen desde su dispositivo), y un video se procesa con el procesador de esta computadora, nunca con su tarjeta gráfica.

Lo que cambian se guarda como una versión nueva con su nombre, y tú conservas la anterior: la de una página entre sus **Versiones**, la de una imagen, un video o un sonido entre sus **Versiones anteriores** (consulta [Volver a una versión anterior](#go-back-to-an-earlier-version)). Un documento, una hoja de cálculo, unas diapositivas, un diagrama o un documento LaTeX se guarda solo mientras lo editan en vivo, y un tramo de edición es una versión.

Si una página o un diseño cambió mientras lo tenían abierto, se les pregunta antes de guardar su versión encima.

### Lo que ves tú

Cuando alguien comenta o responde, recibes un aviso («María comentó: …») y una línea en tu [Bandeja de entrada](/inbox), que permanece hasta que tú o un agente la respondan o se resuelva. Sus comentarios aparecen con su nombre dondequiera que aparezcan los tuyos: en el editor de un documento, de una presentación o de una hoja de cálculo, en los bloques de una página, junto a una imagen, un video o un sonido en su página.

Los agentes los leen y los responden como responden los tuyos («Responde a los comentarios de María sobre la imagen del barco»), y se les indica que los tomen como peticiones sobre esa cosa únicamente, nunca para hacer nada más de lo que alguien pida.

### Dar acceso a una cuenta de Hydor

Si has creado [cuentas para otras personas](/guide/app#give-other-people-accounts-of-their-own), puedes darle a una de ellas esta página, documento, diapositivas, hoja de cálculo, documento LaTeX o diseño sin un enlace: en **Compartir con otras personas**, haz clic en **Cuentas de Hydor** (junto a **Enlaces compartidos**; solo tú, como administrador, lo ves), elige una cuenta en **Elige una cuenta…**, escoge **Ver**, **Comentar**, **Editar** o **Administrar**, y haz clic en **Dar acceso**.

**Cuentas con acceso** las enumera, para cambiarlas o quitarlas con **Revocar acceso**. Inician sesión con su propio nombre de usuario y contraseña, y lo encuentran en su Biblioteca. Una imagen, un video o un sonido solo se puede compartir con enlaces.

### Cambiar o dejar de compartir

**Compartir con otras personas** enumera con quién se comparte, qué pueden hacer, hasta cuándo y lo último que hicieron. Un enlace para cualquiera que lo tenga muestra **Cualquiera con el enlace**, y uno con contraseña, **Protegido con contraseña**.

El menú **Más** (⋯) de cada persona tiene **Solo lectura**, **Ver y comentar** o **Editar**, **Establecer contraseña** (o **Cambiar contraseña** y **Quitar contraseña**), cuánto tiempo funciona su enlace (**Durante una semana desde ahora**, **Durante un mes desde ahora** o **Hasta que lo detengas**), **Crear un enlace nuevo** (el anterior deja de funcionar de inmediato) y **Dejar de compartir** (su enlace deja de funcionar de inmediato; lo que escribieron se queda, con su nombre).

En la parte inferior, **Ven tus comentarios como** indica el nombre con el que aparecen tus comentarios («Owner» hasta que lo cambies; es el mismo para todos los enlaces).

Abrir un enlace que tiene contraseña la pide primero (**Se requiere contraseña**). Eliminar la cosa también detiene sus enlaces. Un enlace que caducó, se detuvo o se volvió a crear lo indica al abrirlo, y pueden pedirte uno nuevo.

Cada enlace es un código largo y aleatorio que abre una sola cosa para una sola persona; un código que no abre nada cuenta como una contraseña incorrecta desde el lugar de donde vino (consulta [Acceder a la app desde otro dispositivo](/guide/devices#reach-the-app-from-another-device)).

## Usar una página en tu teléfono

Cada página guardada tiene una dirección propia. Abre solo la página, con sus datos, en cualquier dispositivo, sin iniciar sesión en Hydor: práctico para un seguimiento que rellenas en tu teléfono.

1. Abre la página y haz clic en **Compartir**.
2. **En tu teléfono** muestra la dirección. Haz clic en el botón de copiar, o en el botón de abrir que está a su lado para probarla.
3. Abre la dirección en tu teléfono. Para añadirla a la pantalla de inicio:
    - **iPhone**: ábrela en Safari y luego **Compartir** → **Añadir a pantalla de inicio**.
    - **Android**: ábrela en Chrome y luego **⋮** → **Añadir a pantalla de inicio**.

Desde la pantalla de inicio la página se abre a pantalla completa, como una app, con su propio nombre. En su propia dirección sigue el ajuste claro u oscuro del teléfono.

Cualquiera que tenga la dirección puede abrir la página y cambiar lo que guarda, así que compártela solo con personas en las que confíes para eso. Tu teléfono también tiene que poder llegar a la dirección de la app ([Acceder a la app desde otro dispositivo](/guide/devices#reach-the-app-from-another-device)).

### Dar una nueva dirección a una página

Si una dirección llegó adonde no debía, reemplázala:

1. Abre la página, haz clic en **Compartir** y luego en **Darle una nueva dirección (la anterior deja de funcionar)**.
2. Confirma **Nueva dirección**. La dirección anterior deja de funcionar de inmediato, también en las pantallas de inicio donde se había añadido. «La página tiene una nueva dirección» lo confirma.

Vuelve a añadir la nueva dirección a tu pantalla de inicio donde quieras tenerla.

## Eliminar una página

Usa **Más** (⋯) → **Eliminar** en su mosaico o en la página abierta, y confirma. La página se va con todas sus versiones, los datos que guarda y cualquier copia publicada. Su dirección deja de funcionar y su archivo en la carpeta del proyecto va a la Papelera. Si eliminas ese archivo en **Archivos**, en cambio, la página solo se quita de su proyecto.

La app conserva hasta 1.000 páginas y presentaciones. El HTML de una página puede ocupar hasta 2 MB; el texto de las diapositivas, hasta 3 MB, y sus imágenes aparte (hasta 12 MB cada una).

## Publicar una página

Publicar pone una página en un enlace que otras personas pueden abrir sin la contraseña de la app. Úsalo para mostrarle a alguien un informe o una pequeña herramienta que hiciste.

1. Abre la página, haz clic en **Compartir** y luego en **Publicar en un enlace que otros puedan abrir**.
2. Revisa el **Nombre** (hasta 60 caracteres).
3. Revisa su **Descripción, donde se comparte su enlace** (al principio, la descripción propia de la página) y su **Imagen para redes sociales**: **La página tal como se ve** (su imagen), **Una imagen tuya** (desde este dispositivo) o **Ninguno**. Se muestran cuando el enlace se pega en un chat o en una publicación (su og:image).
4. Elige el tipo de enlace:
    - **Enlace privado**: un enlace imposible de adivinar, de modo que solo pueden abrirlo las personas a las que se lo des.
    - **Enlace público**: un enlace legible formado a partir del nombre (como `/site/trip-plan/`), así que cualquiera puede encontrarlo y abrirlo.
5. Haz clic en **Publicar**. El cuadro muestra el enlace con botones para copiarlo y abrirlo. Haz clic en **Hecho**.

Una copia publicada muestra la página tal como está ahora, y las versiones posteriores también se reflejan en ella. No conserva datos: lo que alguien introduzca se pierde al recargarla. Para usar una página tú mismo en tu teléfono, con sus datos, ábrela en su propia dirección ([Usar una página en el teléfono](#use-a-page-on-your-phone)).

El enlace empieza con la dirección desde la que accedes a la app, así que las personas solo pueden abrirlo si pueden llegar a esa dirección. Si solo tus propios dispositivos pueden acceder a la app (con Tailscale, por ejemplo), solo ellos podrán abrir el enlace ([Acceder a la app desde otro dispositivo](/guide/devices#reach-the-app-from-another-device)).

## Publicar un sitio web desde una carpeta

También puedes publicar un sitio web que construye un proyecto, como una app hecha con Vite o un generador de sitios estáticos: la carpeta que escribe su compilación, con un `index.html` dentro.

1. Abre [Publicado](/published) (desde el cuadro de búsqueda, o con **Ver todos los sitios publicados** en el menú **Compartir** de una página) y haz clic en **Publicar una carpeta**.
2. Elige **La carpeta**: un sitio compilado con un `index.html` (`dist/`, `build/` u `out/` después de la compilación).
3. El **Nombre** se rellena a partir del nombre de la carpeta; cámbialo si quieres.
4. Elige **Enlace privado** o **Enlace público** y haz clic en **Publicar**.

El sitio se sirve desde la carpeta tal como está en el disco, así que una nueva compilación se ve de inmediato, sin publicar otra vez. Qué se puede publicar:

- la carpeta debe contener un `index.html`.
- no tu carpeta personal, la carpeta que la contiene, la raíz del disco, los datos propios de la app, ni una carpeta dentro de una carpeta oculta (una cuyo nombre empieza con un punto).
- como máximo 5.000 archivos y 300 MB.
- los archivos y carpetas cuyos nombres empiezan con un punto (`.env`, `.git`) nunca se sirven.

Una dirección dentro del sitio sin ningún archivo detrás y sin extensión de archivo (`/site/…/about`) recibe el `index.html` del sitio, de modo que las apps que cambian de página por sí mismas siguen funcionando. Si la carpeta se mueve o se elimina, el enlace indica que ya no existe: publícala de nuevo.

### Qué puede hacer un sitio publicado

Un sitio publicado se ejecuta en un entorno propio y aislado, separado de la app: sin cookies, sin nada del inicio de sesión ni de los datos de la app, y lo que guarda en el navegador se olvida al recargar. No tiene código de servidor propio. Puede cargar scripts desde sus propios archivos y desde tres servidores públicos de scripts (jsDelivr, unpkg y cdnjs), y llamar a servicios externos mediante HTTPS. Los enlaces privados se mantienen fuera de los buscadores.

Los sitios compilados que cargan sus archivos desde la raíz de la dirección (`/assets/…`) no los encuentran bajo el enlace del sitio. Compílalos con rutas relativas (en Vite, `base: './'`). Si un agente pide publicar una carpeta así, se le advierte que primero debe volver a compilarla.

## Cuando un agente pide publicar

Los agentes también pueden publicar, pero solo con tu visto bueno. Pide “publica mi sitio” o “pon el plan del viaje en línea”, y el agente muestra una tarjeta en la conversación:

- **¿Publicar “Trip plan”?**, con lo que publicaría: la página guardada, o la carpeta con su número de archivos y su tamaño.
- **Enlace privado** o **Enlace público** para elegir, con lo que significa cada uno: “Se abre en un entorno aislado, separado de esta app; deja de publicarlo cuando quieras en Publicado.”.
- **Publicar** y **Ahora no**.

No se publica nada hasta que hagas clic en **Publicar**. Entonces el agente recibe un mensaje con el resultado y el enlace. La tarjeta cambia a **Publicado “Trip plan”** con el enlace para copiar o abrir, a **No publicado: “Trip plan”** cuando hiciste clic en **Ahora no**, o a **“Trip plan” no se publicó** con el motivo cuando falló.

Un agente puede tener hasta cinco solicitudes de publicación en espera en una sesión.

## Ver y dejar de publicar lo que publicaste

[Publicado](/published) enumera todo lo publicado, lo más nuevo primero. Cada elemento muestra su nombre, **Enlace privado** o **Enlace público**, lo que sirve (el título de una página o la ruta de una carpeta) y cuándo se publicó, con el enlace para copiar o abrir.

Para retirar uno:

1. Haz clic en **Dejar de publicar** junto a él.
2. Confirma con **Dejar de publicar**. “Su enlace deja de funcionar de inmediato.” “Publicación retirada” lo confirma.

Puedes volver a publicarlo más tarde; un enlace privado será entonces uno nuevo. Eliminar una página conservada también deja de publicarla. Se pueden tener publicados hasta 200 sitios a la vez.

Si no hay nada publicado, aparece “Nada publicado”, con **Publicar una carpeta**, que también está arriba a la derecha mientras **Publicado** está abierto.

## Pídeselo a un agente

Los agentes pueden leer y cambiar lo que guardas por ti, con tu visto bueno en una tarjeta. Algunas cosas que puedes probar:

- “Hazme un registro de entrenamientos que pueda usar en el teléfono y guárdalo en mi proyecto Viaje.”
- “Redacta los resultados y guarda el informe en la carpeta de informes de mi proyecto Tesis.”
- “Mueve mi lista de equipaje al proyecto Viaje.”
- “Guardé nuevos encabezados en la página del viaje. Usa esa versión y añade un mapa debajo.”
- “Comparte mi documento ‘Tesis, capítulo 3’ con cualquiera que tenga el enlace, solo para ver, durante una semana.”
- “Dale a la cuenta de María acceso de edición a mi documento ‘Propuesta de subvención’, para escribirlo juntos.”
- “Mi control de presupuesto se veía mejor ayer: recupera la versión anterior a tu último cambio.”
- “¿Qué cambiaste exactamente en mi hoja de cálculo ‘Presupuesto del hogar’ hace un momento? Enumera las celdas y luego deja el supermercado de octubre como estaba.”
- “¿Qué registré esta semana en mi control de hábitos? Hazme un resumen.”
- “Cambia el nombre de la página ‘Lista sin título’ a ‘Mudanza’.”
- “Encuentra la hoja de cálculo donde calculé lo que cuesta el viaje a Lisboa.”
- “Ponle a mi página ‘Plan del huerto’ una descripción que diga que trata de los bancales y los días de riego.”
- “Envié el enlace de mi lista de equipaje a la persona equivocada: dale un enlace nuevo.”
- “Publica el plan del viaje en un enlace privado”, o “deja de publicar el sitio que hicimos la semana pasada.”
- “Haz más pequeños los encabezados de mi página de aterrizaje en los teléfonos y más redondeados sus botones.”
- “En mi página del viaje, convierte la lista de equipaje en una lista de tareas, pon los consejos en una llamada destacada y añade un índice al principio.”
- “Ponle a mi página de lecturas una portada y un libro como icono.”
- “Responde a los comentarios de mi página del viaje, haz los cambios que piden y resuélvelos.”
- “Resuelve los comentarios de mi informe del tercer trimestre como sugerencias que pueda aceptar o rechazar.”
- “Comparte mi documento ‘Capítulo 3’ con María para que pueda comentar, durante un mes.”
- “Responde a los comentarios de María sobre la imagen del barco y recupera la versión anterior a cuando ella guardó encima.”
- “En mi página de notas, enlaza la palabra ‘presupuesto’ con mi página Presupuesto y pon sus bloques de código en Python.”
- “Añade a mi página de libros una base de datos de lecturas, con un estado y una valoración, y mete en ella los cinco libros que mencioné.”
- “Marca como En curso todo lo que vence esta semana en la base de datos de tareas de mi página del viaje.”
- “Añade a la base de datos de mi página de presupuesto una columna de fórmula Total, Precio por Cantidad, con una suma debajo, y muéstrala como galería.”
- “Rellena la columna de IA ‘País’ en la base de datos de mi página ‘Clientes’.”
- “Bloquea mi página ‘Plan de la boda’ para que nada la cambie por accidente.”
- “Añade un calendario con los días de mi página del viaje y un gráfico de barras del presupuesto por concepto.”
- “Hazme 10 diapositivas para una charla sobre nuestro primer año, con un gráfico de ventas y notas del orador.”
- “En mi presentación ‘Plan de lanzamiento’, acorta todos los títulos y añade una diapositiva de cierre.”
- “En mi presentación ‘Plan de lanzamiento’, cambia solo las diapositivas 3 y 5, y añade dos diapositivas después de la 7.”
- “Envíame la presentación ‘Plan de lanzamiento’ como archivo de PowerPoint y la página del informe como PDF.”
- “Abre quarterly-review.pptx de mi carpeta Descargas como presentación en mi proyecto Trabajo y luego acorta sus títulos.”
- “En mi presentación ‘Plan de lanzamiento’, numera todas las diapositivas menos la del título y pon ‘Acme · Confidencial’ al pie de cada una.”
- “Pon un icono junto a cada paso de la diapositiva 3 y la fórmula del interés compuesto en la 5.”
- “Haz que la diapositiva 4 sea una copia de la 3 en la que el gráfico se mueve a la derecha y crece, con Morph entre ambas.”
- “Responde a los comentarios de mi presentación ‘Plan de lanzamiento’, haz los cambios que piden y resuélvelos.”
- “En mi documento de tesis, cita estos tres DOI en formato APA donde encajen y añade una bibliografía al final.”
- “Añade una nota al pie a cada figura de mi informe que diga de dónde salen sus cifras.”
- “Numera las imágenes y las tablas de mi informe y convierte cada ‘véase el gráfico de abajo’ en una referencia cruzada.”
- “Pon mi propuesta en páginas horizontales a dos columnas, con BORRADOR en todas las páginas.”
- “Pon los encabezados de mi informe en Georgia azul oscuro y dale al texto normal un interlineado de 1,5.”
- “En la diapositiva 4 de mi ‘Plan de lanzamiento’, une los pasos con conectores en ángulo y pon mi demo.mp4 en la diapositiva 6.”
- “Añade un cuestionario sobre los planetas después de la diapositiva 5 de mi presentación ‘Espacio’ y una diapositiva con la puntuación al final.”
- “Haz mi presentación ‘Plan de lanzamiento’ compatible con PowerPoint y luego envíame el archivo de PowerPoint.”
- “Envíame mi presentación ‘Plan de lanzamiento’ como una sola página web que pueda abrir en cualquier lugar.”
- “Pon una imagen de un faro al amanecer en mi diapositiva de título y quita el fondo del logo de la diapositiva 2.”
- “Representa los totales mensuales de mi hoja de cálculo ‘Ventas’ en la diapositiva 5 de mi presentación ‘Revisión’, como un gráfico que se mueva en la presentación.”
- “Narra cada diapositiva de mi ‘Plan de lanzamiento’ a partir de sus notas del orador, con una voz tranquila.”
- “Añade una diapositiva de análisis DAFO después de la diapositiva 3 de mi presentación ‘Plan de la panadería’.”
- “Convierte mi documento ‘Plan de la panadería’ en una presentación.”
- “Recorta la foto de la diapositiva 2 de mi presentación ‘Viaje’ en formato cuadrado y hazla más cálida.”
- “Limpia entrevista.m4a: menos ruido de fondo, una voz más clara, las pausas largas más cortas y volumen de pódcast.”
- “Pon mi música ‘Mañana’ que guardé debajo de voz.mp3, en voz baja y con un fundido de salida al final.”
- “Haz el doble de grande la foto antigua del puerto que guardé, luego oscurece su cielo con curvas y atenúa los verdes.”
- “Une tranvia.mp4, la foto del puerto y barco.mp4 en un solo video vertical para Reels, con fundidos encadenados, un aspecto cálido y subtítulos de lo que se dice.”
- “Pon mi logo en la esquina superior derecha del video del barco, baja la música mientras hablo y iguala el volumen para YouTube.”
- “Encuentra una foto gratuita de un lago de montaña para la portada de mi página del viaje, con su crédito debajo.”
- “Escríbeme una carta de presentación para este anuncio de empleo y guárdala: la cambiaré yo mismo.”
- “Escríbeme un informe de 20 páginas sobre nuestro primer año, una sección a la vez, para que pueda verlo llegar.”
- “En mi documento ‘Informe de campo’, reescribe solo la sección ‘Resultados’ y añade un resumen al final.”
- “Responde a mis comentarios en el documento ‘Informe de campo’ y resuelve los que hayas atendido.”
- “Sugiere tus ediciones a mi documento ‘Informe de campo’ en vez de hacerlas, para que pueda aceptar o rechazar cada una.”
- “En el documento ‘Presupuesto’, acepta las sugerencias de María y rechaza las del agente.”
- “Añade un índice y números de página a mi documento ‘Apuntes de tesis’ y pon las fórmulas como ecuaciones.”
- “Firma mi carta de presentación con mi firma, debajo de ‘Atentamente’.”
- “Firma el contrato de alquiler de mi carpeta Descargas en la línea después de ‘Firma del inquilino’ y pon mis iniciales junto a ‘Iniciales:’ en la página 2 del PDF.”
- “En mi hoja de cálculo ‘Presupuesto del hogar’, añade una columna con la parte que representa cada concepto del total.”
- “Rellena marzo en mi hoja de cálculo ‘Presupuesto del hogar’: solo esas celdas, deja el resto como está.”
- “Convierte estas notas en un artículo corto en LaTeX, con las ecuaciones numeradas.”
- “Empiézame una tesis en LaTeX con la plantilla de libro, con capítulos para mis tres estudios.”
- “Convierte mis notas en LaTeX en un artículo de congreso del IEEE, con el trabajo relacionado como sección propia.”
- “¿Cuántas palabras tiene mi artículo en LaTeX, sin contar los pies de figura?”
- “Mi artículo en LaTeX no compiló. Comprueba si falta un archivo del proyecto o si no se pudo instalar un paquete de TeX, y dime qué debo arreglar.”
- “Responde a los comentarios de la vista previa del PDF de mi artículo en LaTeX, haz los cambios que piden y resuélvelos.”
- “Activa el control de cambios en mi artículo en LaTeX y condensa la introducción, para que pueda aceptar o rechazar cada edición.”
- “Vuelve a escribir la sección del método de mi artículo en LaTeX y añade una conclusión antes de la bibliografía.”
- “En mi tesis en LaTeX, pon cada capítulo en una carpeta chapters y mantén correctas las líneas \include.”
- “Ordena la bibliografía de mi artículo en LaTeX: clasifícala, une los duplicados, rellena lo que sepan los DOI y quita lo que nadie cita.”
- “Ordena el código fuente de mi artículo en LaTeX y alinea las columnas de las tablas.”
- “Crea una carpeta Capítulos en mi proyecto Tesis y mete en ella mis borradores de capítulos.”
- “Guarda esta revisión de la literatura en mi proyecto Tesis.”
- “¿Qué guardé en mi proyecto Tesis esta semana? Enumera los títulos.”
- “Abre mi artículo en LaTeX de ~/papers/thesis como documento de LaTeX en mi proyecto Tesis.”
- “Envíame la hoja de cálculo ‘Presupuesto del hogar’ como archivo de Excel.”
- “Responde a los comentarios de mi hoja de cálculo ‘Presupuesto del hogar’, corrige lo que señalan y resuélvelos.”
- “En mi hoja de cálculo ‘Ventas’, haz un gráfico de la columna F frente a los meses de la columna A, junto a la tabla.”
- “En mi hoja de cálculo ‘Contactos’, añade una columna con el país en el que está cada ciudad, usando la función de IA.”
- “Haz una tabla dinámica de mi hoja de cálculo ‘Ventas’: ventas por región y mes, sin la región Oeste.”
- “En mi hoja de cálculo ‘Préstamo’, ¿qué tasa de interés hace que la cuota mensual sea de 500? Aplícala.”
- “En mi hoja de cálculo ‘Presupuesto’, llama TasaImpuesto a la celda de la tasa de impuestos, protege la fila de totales y haz que se imprima a lo ancho de la página.”
- “Hazme un cuaderno que grafique mi gasto mensual a partir de este CSV, ejecútalo y guárdalo en mi proyecto Trabajo.”
- “En mi cuaderno ‘Clasificador de imágenes’, explica qué hace la celda de entrenamiento y luego haz que entrene durante 20 épocas.”
- “¿Qué imágenes guardé este mes? Enumera sus títulos.”
- “Cambia el nombre del video del barco que guardé a ‘Prueba del lago’ y vuelve a escribir su descripción.”
- “Haz una tarjeta de cumpleaños con la imagen del tranvía que guardé.”
- “Hazme un póster A3 para nuestra fiesta de barrio del 14 de junio, con los colores de mi marca.”
- “Haz una publicación y una historia de Instagram anunciando nuestro nuevo horario y envíame las dos como archivos PNG.”
- “Convierte también mi publicación ‘Oferta de fin de semana’ en una miniatura de YouTube.”
- “Pon mi video de producto en mi página ‘Nueva colección’, reproduciéndose en silencio detrás del encabezado.”
- “¿Qué sonidos guardé? Enumera sus títulos y duraciones.”
- “Guarda las fotos de ~/Downloads/Lisbon en mi proyecto Viaje.”
- “Dibuja un diagrama de flujo de cómo gestionamos un reembolso, con las decisiones como rombos, y guárdalo en mi proyecto Trabajo.”
- “Haz un organigrama de mi equipo a partir de esta lista de nombres y cargos.”
- “Dibuja la arquitectura de nuestra app: la app del teléfono, la API, los workers, Postgres y Redis, dentro de un recuadro de nube.”
- “En mi diagrama ‘Reembolsos’, añade un paso para comprobar el recibo después de ‘¿Dentro de 30 días?’ y colorea los pasos por equipo.”
- “Convierte mi documento ‘Incorporación’ en un diagrama de carriles, con un carril para cada rol.”
- “Organiza mi diagrama ‘Proceso de pago’ de izquierda a derecha y envíamelo como SVG y como archivo de draw.io.”
- “Abre checkout.drawio de mi carpeta Descargas como diagrama en mi proyecto Trabajo.”
- “Hazme un tablero con el uso de mi GPU, mis experimentos y el tiempo en Amherst.”
- “Fija este gráfico en mi tablero Tienda, en formato ancho.”
- “Actualiza todas las tarjetas de mi tablero Tienda y pon primero el gráfico de ventas.”
- “Mantén actualizada la tarjeta del tiempo de mi tablero Tienda todas las mañanas a las 7.”
- “¿Qué se actualiza en mi tablero Tienda, cuándo y cuánto cuesta al mes?”
- “Deja de actualizar la tarjeta de visitantes y haz que el gráfico de ventas se actualice los días laborables con Estándar.”
- "Exporta estos clips con cortes y fundidos a 30 fotogramas por segundo."

- "Abre este PDF de dos columnas como documento y conserva el estilo del título."
