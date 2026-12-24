# Archivos, Git, Terminal y Vista previa

Con **Archivos**, **Git** y **Sistema** en la barra de iconos, puedes explorar, buscar, abrir y editar los archivos de esta computadora, agregarlos a proyectos y sesiones nuevas y buscar en su contenido. También puedes ejecutar cuadernos de Jupyter, hacer commit y push con Git, abrir pull requests y revisar los cambios de una rama.

También encontrarás aquí terminales, vistas previas de las apps web que se ejecutan en esta computadora, capturas de pantalla de antes y después de los cambios que un agente hizo en una de ellas, y una vista en vivo de cómo va la computadora (Monitor), para que puedas comprobar y terminar el trabajo de un agente sin salir de la app.

![La página de Git: los cambios de un repositorio junto al diff de un archivo, el cuadro del commit y Sync](images/files-git.webp)

En Tauri, arrastrar archivos a una zona de subida los copia. Los originales se quedan donde están.

Al soltar archivos se conserva su contenido, incluidos los creados en memoria. Al soltar carpetas se conservan las rutas anidadas y las carpetas vacías.

## Abrir Sistema

Haz clic en **Sistema** en la barra de iconos, o ve a [Sistema](/system). Una fila de pestañas bajo su título te lleva a cada parte, y cada una tiene su propia dirección:

- **Resumen** ([ábrelo](/system)) muestra el uso de recursos, las sesiones activas, las terminales y las vistas previas. Consulta [El resumen](#the-overview).
- **Terminal** ([ábrela](/terminal)): shells en esta computadora (consulta [Usar la terminal](#use-the-terminal)).
- **Vista previa** ([ábrela](/preview)): las apps web que se ejecutan aquí (consulta [Ver un servidor de desarrollo con Vista previa](#look-at-a-dev-server-with-preview)). Solo aparece en las páginas de esta misma máquina, no mientras miras otra máquina.
- **Monitor** ([ábrelo](/system/monitor)) muestra gráficos detallados y qué sesiones y procesos usan los recursos de la computadora. Consulta [Vigilar esta computadora en Monitor](#watch-this-computer-in-monitor).

En un teléfono, el título indica la parte en la que estás (**Sistema / Monitor**): tócalo para ver todas las partes de Sistema, de cuatro en cuatro por fila, y toca una para ir a ella. Los botones propios de una pestaña (como el de actualizar de Vista previa) quedan a la derecha del título.

Abre **Archivos** o **Git** desde la barra de iconos. En el teléfono, ambos están en el panel lateral. También puedes ir a [Archivos](/files) (consulta [Abrir la página Archivos](#open-the-files-page)) o a [Git](/git) (consulta [Ver tus repositorios en la página de Git](#see-your-repositories-on-the-git-page)). Experimentos también tiene su propio icono (consulta [Experimentos](/guide/experiments)).

## El resumen

En **Resumen** puedes ver el nombre de la computadora, su sistema operativo y cuánto tiempo lleva encendida.

Consulta el uso del **Procesador** (CPU) y de la **Memoria**, el tráfico de entrada y salida de la **Red** y, cuando esté disponible, el uso de la tarjeta gráfica en **Gráficos**. Los gráficos pequeños muestran los cambios recientes. El indicador de **Disco** muestra el espacio ocupado y libre del disco principal. Haz clic en un valor para abrir la sección correspondiente de **Monitor**.

![Resumen del sistema con las tendencias recientes de uso de recursos, el consumo de CPU y memoria por sesión, las terminales abiertas y las vistas previas de las apps web](images/files-git-overview.webp)

Puedes filtrar las listas de sesiones, terminales y vistas previas por nombre, carpeta o puerto. Haz clic en el título de una lista para abrir la vista completa.

- Cuando hay datos disponibles, **Sesiones** muestra en tiempo real cuánta CPU y memoria usa cada sesión activa. Haz clic en una sesión para abrirla.
- Haz clic en una terminal para volver a su shell o elige **Nueva terminal** para abrir otra.
- **Vista previa** muestra las apps web que se ejecutan aquí y sus puertos. Haz clic en una app para verla. Si cambias a una computadora remota, **Vista previa** se oculta.

## Abrir la página Archivos

En la computadora, abre [Archivos](/files) en la barra de iconos de la izquierda, justo debajo de **Sesiones**. En el teléfono, abre la página desde el panel lateral. La página se abre donde la dejaste. En la computadora puedes mantener varias carpetas y archivos abiertos a la vez.

- A la izquierda, en **Lugares**, tienes los archivos recientes, las carpetas y la papelera (consulta [Lugares](/guide/files-git#places)).
- La carpeta actual y su contenido (consulta [Explorar una carpeta](/guide/files-git#browse-a-folder)). Pulsa **+** para abrir otra pestaña en el mismo lugar. Mientras la app esté abierta, cada pestaña de carpeta conserva su historial, filtro, selección y posición en la lista.

![La página Archivos con los lugares junto a la carpeta abierta](images/files-git-files.webp)

Los botones de los extremos de la barra de pestañas muestran u ocultan **Lugares** a la izquierda y el inspector a la derecha. En ventanas estrechas se abren sobre la carpeta.

En un teléfono, la carpeta ocupa toda la pantalla. Su nombre, arriba a la derecha, abre los lugares desde la parte inferior de la pantalla; **‹**, con el nombre de la carpeta superior, bajo el título, sube una carpeta, y el botón Atrás de tu teléfono vuelve a la carpeta en la que estabas antes. Un archivo se abre en una página propia, con **Atrás**.

Otras formas de llegar:

- Haz clic en la carpeta bajo el título de una sesión, o usa el menú de la sesión (⋯) → **Carpeta y código** → **Explorar la carpeta**: Archivos se abre en esa carpeta.
- Un archivo que un agente cambió o te entregó, o un enlace a un archivo en su respuesta, se abre en una ventana sobre la conversación, para que no pierdas tu lugar.
  - **Abrir en Archivos** lo lleva a la página Archivos.
  - **Pantalla completa** (el icono de las flechas) hace que la ventana ocupe toda la app, y **Salir de pantalla completa** la devuelve a su tamaño (el siguiente archivo se abre como dejaste el anterior, en este navegador).
  - ✕ o Esc la cierra (si lo cambiaste sin guardar, antes te pregunta "¿Descartar tus cambios?").
  - La ruta del archivo aparece encima de él, como en la página Archivos. Una carpeta dentro de ella se abre en la misma ventana, con el archivo seleccionado allí (antes te pregunta por los cambios sin guardar), y **‹**, arriba en la ventana, vuelve al archivo.
  - Consulta [Documentos que creó o cambió](/guide/documents-voice#documents-it-made-or-changed-and-file-names-in-its-reply).
- La pestaña **Archivos** de un proyecto muestra las carpetas propias del proyecto (consulta [Proyectos y conocimiento](/guide/projects)).

## Lugares

- **Ir a una carpeta**: busca una carpeta por su nombre, o escribe su ruta (`~/code/shop`); los proyectos y las carpetas fijadas aparecen primero. Tab, o la flecha al final de una fila, muestra las carpetas que hay dentro.
- **Archivos recientes**: los archivos que abriste hace poco en este navegador, el último primero, cada uno con su carpeta. Los que ya no están lo indican; **Limpiar los que ya no están** los quita de la lista.
- **Carpeta personal**: tu propia carpeta, donde están tus archivos. La carpeta en la que empiezan las nuevas sesiones aparece debajo cuando no es tu carpeta personal.
- **Fijadas**: las carpetas que fijaste, las mismas en todos los dispositivos. Para fijar una, usa su menú o el ⋯ de la carpeta → **Fijar en Lugares**; para dejar de fijarla, señálala y haz clic en ✕, o usa **Dejar de fijar en Lugares**.
- **Proyectos**: la carpeta propia de cada proyecto.
- **Sesiones con trabajo en**: las carpetas donde trabajaron las sesiones hace poco.
- **Papelera**: lo que eliminaste (consulta [Eliminar y recuperar](/guide/files-git#delete-and-put-back)).

En **Lugares**, haz clic en la flecha de una carpeta para desplegarla. Usa Ctrl+clic (⌘+clic en un Mac) o el botón central para abrirla en otra pestaña. Puedes soltar archivos sobre una carpeta de esta lista o sobre su pestaña.

## Explorar una carpeta

Usa **Atrás** y **Adelante** para recorrer el historial de la pestaña actual. La barra de la carpeta también ofrece estos controles.

- **La carpeta superior** (la flecha hacia arriba).
- La ruta de la carpeta, por pasos: una casa para tu carpeta personal, luego **code › shop**; una carpeta fuera de tu carpeta personal empieza desde **Computadora** (`/`).
  - Haz clic en un paso para ir allí, o suelta filas sobre él para moverlas allí.
  - Una ruta larga pliega su parte central en **…**, que muestra las carpetas intermedias.
  - Haz clic en la última carpeta o en el lápiz, escribe una ruta como `~/code` o `../notes` y pulsa Enter. La flecha pequeña abre **Ir a una carpeta**.
- **Filtrar** reduce la lista por nombre mientras escribes. Pulsa Enter para buscar nombres y contenido también en las subcarpetas (consulta [Buscar archivos](/guide/files-git#search-files)).
- **Subir archivos** añade archivos a esta carpeta (consulta [Subir archivos y carpetas](#upload-files-and-folders)). La flecha junto a **Nueva carpeta** abre **Nueva**.
- **Nueva**: **Nueva carpeta**, **Nuevo archivo**, **Nuevo cuaderno**, **Subir archivos** y **Subir una carpeta**. En la pestaña **Archivos** de un proyecto también crea lo que crea la app, dentro del proyecto (consulta [Archivos](/guide/projects#files)).
- Alterna entre **Como lista** y **Como mosaicos, con imágenes**. En una computadora, la página **Archivos** empieza en modo de lista. El navegador recuerda tu elección.
- **Más** (⋯): **Ordenar por** (**Nombre**, **Fecha de modificación**, **Tamaño** o **Tipo**, y **Al revés**), **Mostrar archivos ocultos**, **Fijar en Lugares**, **Nueva sesión en esta carpeta**, **Abrir una terminal aquí**, **Copiar ruta**, **Mostrar en Finder**, **Mostrar en el Explorador de archivos** o **Mostrar en la carpeta** (en la app de escritorio; consulta [Trabajar con archivos y carpetas](/guide/files-git#work-with-files-and-folders)), **Descargar como .zip** y **Actualizar**.

![Una carpeta como lista, con la barra encima, dos carpetas abiertas en su lugar y las letras que git pone junto a los archivos: U para un archivo nuevo, M para uno modificado](images/files-git-folder.webp)

Los **mosaicos** muestran el nombre, una imagen y, en algunos casos, una etiqueta como PDF o CSV. Apunta a un mosaico para ver el menú ⋯. La imagen depende del tipo de archivo.

- para imágenes, la imagen misma; para videos, un fotograma;
- para PDF, la primera página; para archivos de Word, PowerPoint, Excel y OpenDocument, su primera página, diapositiva o celdas (o la imagen que lleva el archivo);
- para archivos HTML y cuadernos de Jupyter, su aspecto al abrirlos;
- para archivos de texto, Markdown, código, CSV y JSON, sus primeras líneas en un mosaico parecido a una hoja de papel;
- para todo lo demás, el icono de su tipo.

La app dibuja estas imágenes en esta computadora con lo que tiene: ffmpeg para videos e imágenes, poppler para PDF, su propio navegador para documentos y páginas, y Quick Look en una Mac.

Un archivo que no puede dibujar (un tipo que no conoce, sin herramienta para él aquí, un archivo demasiado grande o uno que falló) muestra el icono de su tipo, o sus primeras líneas. Las imágenes se conservan 30 días en la carpeta de datos de la app, así que una carpeta a la que vuelves las muestra de inmediato; un archivo que cambió recibe una nueva.

**La lista** pone primero las carpetas. En ella, las imágenes muestran una pequeña miniatura en lugar de su icono. De cada elemento muestra su nombre, cuándo cambió ("ahora mismo", "hace 5 min", la hora si es de hoy, "Ayer", o la fecha) y su tamaño. Haz clic en el título de una columna para ordenar por ella, y otra vez para invertir el orden.

En la página **Archivos**, haz un clic para seleccionar un archivo o una carpeta. El inspector muestra una vista previa. Si es una página guardada, incluye un enlace a la sesión que la creó cuando está disponible.

- Haz doble clic o pulsa Enter para abrir el elemento. En una pantalla táctil basta con un toque, y en la pestaña **Archivos** de un proyecto, con un clic. La flecha de una carpeta la despliega en el mismo sitio.
- Pulsa Espacio para abrir la **Vista rápida** de solo lectura. Usa las flechas para recorrer los elementos, Enter para abrir uno y Esc para cerrar la vista. Muestra hasta 400 elementos de una carpeta y archivos de texto o código de menos de 1 MB. También reproduce audio y video. Para otros archivos puede que solo veas una miniatura o un icono.
- La barra inferior muestra el número de elementos y el tamaño de los archivos seleccionados.
- La lista se actualiza cada 5 segundos mientras la miras, así que los archivos que crean los agentes aparecen solos.

En un teléfono, cada fila muestra el tamaño y la fecha bajo el nombre; el botón de búsqueda abre el campo, **Más** contiene también **Como lista**, **Como mosaicos, con imágenes** y **Elegir varios**, y el botón **+** de abajo a la derecha agrega una carpeta o un archivo, o sube archivos.

Cada carpeta tiene una dirección propia, así que el botón Atrás del navegador vuelve a la carpeta en la que estabas. La carpeta que se muestra es también la que otras partes de la app entienden como "la carpeta abierta en Archivos". Se guarda en este navegador, por separado para cada máquina que uses (consulta [Otras máquinas](/guide/devices#use-other-machines-from-one-app)).

### Qué significan las letras junto a los archivos

Dentro de un repositorio git (una carpeta cuyo historial guarda git), los archivos con cambios desde el último commit llevan una letra y un color:

- **M**: modificado.
- **A**: nuevo, y ya agregado a git.
- **U**: nuevo, y todavía no está en git.
- **D**: eliminado.
- **R**: renombrado.
- **C**: un conflicto por resolver.
- **•** en una carpeta: algo dentro de ella cambió.

## Trabajar con archivos y carpetas

Cada fila tiene un menú. Apunta a la fila y haz clic en **Más** (⋯) al final de ella, o haz clic derecho; en un teléfono, toca su ⋯. Contiene:

- **Abrir**. En una computadora, para una carpeta también puedes elegir **Abrir en una pestaña nueva**.
- **Editar la imagen** o **Editar el video** (una imagen o un video): se abre en el editor de imágenes o de video, donde **Guardar** sobrescribe el archivo (su versión anterior va a la Papelera) y **Guardar una copia** pone “nombre (edited)” a su lado (consulta [Editar imágenes y videos](/guide/library#edit-pictures-and-videos)).
- **Empezar una sesión con él** (un archivo; consulta [Empezar una sesión con archivos](/guide/files-git#start-a-session-with-files)), o **Nueva sesión en esta carpeta** (una carpeta: la página de inicio, con esa carpeta elegida).
- **Añadir a un proyecto** (consulta [Añadir archivos a un proyecto](/guide/files-git#add-files-to-a-project)).
- **Fijar en Lugares** o **Dejar de fijar en Lugares** (una carpeta).
- **Cambiar nombre** (F2), **Duplicar**, **Mover a** y **Copiar en**.
- **Abrir una terminal aquí** (una carpeta): una nueva shell en esa carpeta, en el panel inferior en una computadora o en la página Terminal en un teléfono.
- **Copiar ruta**: la ruta completa, para pegarla donde quieras.
- **Mostrar en Finder** (Mac), **Mostrar en el Explorador de archivos** (Windows) o **Mostrar en la carpeta** (Linux): en la app de escritorio, para un archivo o carpeta de esta computadora, abre el administrador de archivos del propio sistema con el elemento seleccionado. Su nombre indica cuál tiene tu sistema. No está en la app web, ni para los archivos de otra máquina.
- **Descargar**, o **Descargar como .zip** para una carpeta.
- **Eliminar** (la tecla Supr).

### Elegir varios

Para actuar sobre varios elementos a la vez, elígelos:

- En una computadora, haz clic en la casilla al inicio de una fila (aparece al apuntar a la fila), Ctrl+clic (⌘+clic en un Mac) para añadir uno, Mayús+clic para elegir todo desde el último elegido, o pulsa Ctrl+A para elegirlo todo.
- En un teléfono, mantén pulsada una fila y luego toca las demás; o **Más** → **Elegir varios**.

La barra indica cuántos elementos seleccionaste. Usa ⋯ para moverlos, copiarlos o eliminarlos juntos. En el teléfono las acciones están encima de la lista. ✕ borra la selección.

### Usar el teclado

Primero haz clic dentro de una carpeta en la página **Archivos**. En un Mac, usa ⌘ en lugar de Ctrl y Opción en lugar de Alt.

| Teclas | Qué hacen |
| --- | --- |
| ↑ ↓ | Pasar a la fila de arriba o de abajo (con Mayús se elige sobre la marcha) |
| → ← | Abrir o cerrar una carpeta en su lugar; en mosaicos, el mosaico contiguo |
| Enter | Abrir |
| Espacio | **Vista rápida** |
| Alt+← / Alt+→ | **Atrás** / **Adelante** |
| Ctrl+F / Ctrl+L | **Filtrar** / Editar la ruta de la carpeta |
| Ctrl+Mayús+N | **Nueva carpeta** |
| Ctrl+X / Ctrl+C / Ctrl+V | **Cortar** / **Copiar** / **Pegar** |
| Mayús+F10 | Abrir el menú del elemento |
| Retroceso / Alt+↑ | Subir una carpeta |
| Supr | Eliminar |
| F2 | Cambiar nombre |
| Ctrl+A | Elegir todo |
| Esc | Vaciar el portapapeles de archivos, luego quitar la selección y después borrar el filtro |

Escribe una letra para empezar a filtrar. Si tu navegador usa Ctrl+L, haz clic en el lápiz junto a la ruta.

### Crear un archivo o una carpeta

1. Haz clic en **Nueva** → **Nueva carpeta**, **Nuevo archivo** o **Nuevo cuaderno** (en un teléfono, el botón **+**).
2. Escribe el nombre en el campo que aparece en la lista y pulsa Enter. Esc cancela.

Un archivo nuevo está vacío y se abre en el editor de inmediato. Un cuaderno nuevo se llama `Untitled.ipynb` (`Untitled 2.ipynb` si ese ya existe) hasta que escribas otro nombre; empieza con una celda de código vacía y se abre como cuaderno. Un archivo nuevo cuyo nombre termina en `.ipynb` también empieza como un cuaderno vacío. Si el nombre ya existe, la app lo indica y no crea nada.

### Cambiar el nombre o mover

- **Cambiar nombre** convierte el nombre en un campo. Enter conserva el nuevo nombre, Esc lo deja como estaba.
- **Mover a** muestra primero tus proyectos y carpetas fijadas, luego las carpetas usadas hace poco, con un campo para buscar cualquier carpeta por nombre o escribir su ruta. Elige una y el archivo o la carpeta se mueve allí. Un mensaje indica adónde fue, con **Deshacer**.
- En una computadora, arrastra filas a una carpeta (en la lista, a un paso de la ruta o entre los lugares) para moverlas allí; los archivos elegidos juntos se mueven juntos. Mantén pulsada Alt (Option en un Mac) al soltar para copiar en lugar de mover.

Una carpeta no puede entrar en sí misma, y mover no reemplaza nada: si el destino ya tiene algo con ese nombre, el movimiento se detiene.

### Duplicar y copiar

- **Duplicar** crea una copia a su lado, con “copy” después del nombre (`report copy.pdf`, luego `report copy 2.pdf`).
- **Copiar en** copia en otra carpeta, elegida como en **Mover a**. Si el nombre ya existe allí, la copia se nombra de la misma manera. **Mostrar** en el mensaje abre esa carpeta.

En la página **Archivos**, elige **Cortar** o **Copiar**, abre la carpeta de destino y elige **Pegar**. Funciona entre pestañas de la misma ventana de Hydor y deja intacto el portapapeles del sistema. Guarda los cambios antes de mover un archivo. Al cortar, el archivo solo se mueve cuando lo pegas.

### Eliminar y devolver

**Eliminar** mueve de inmediato el archivo, o la carpeta con todo lo que contiene, a la papelera, y un mensaje lo indica con **Deshacer**. No se pierde nada hasta que vacíes la papelera.

**Papelera**, entre los lugares, muestra lo que eliminaste, lo último primero: cada elemento con el lugar donde estaba, cuándo se eliminó y su tamaño.

- **Devolver** lo regresa adonde estaba. Si algo más ocupó su lugar desde entonces, vuelve a su lado con “copy” después del nombre. Lo eliminado antes de que la app guardara su origen pide una carpeta en su lugar.
- Su **Más** (⋯) tiene **Ponerlo en otra carpeta** y **Eliminar para siempre**.
- **Vaciar la papelera** elimina todo lo que contiene para siempre, una vez que lo confirmes.

La papelera es una carpeta dentro de la carpeta de datos de la app (por ejemplo `~/.hydor/trash`); su página indica dónde está. Tu carpeta personal y la carpeta superior (`/`) no se pueden eliminar. Lo que esté en un disco distinto al de la carpeta de datos de la app no puede ir a la papelera: la app pregunta primero “¿Eliminar … para siempre?”.

### Descargar

Un archivo se descarga tal cual. Una carpeta, o varios elementos elegidos juntos, se descargan como un solo archivo .zip, que se crea durante la descarga. Un .zip omite las carpetas `.git` y `node_modules`, y admite hasta 4 GB y 65.000 archivos.

## Añadir archivos a un proyecto

Un proyecto guarda sus archivos en su carpeta, y puede trabajar con otras carpetas tuyas donde están (consulta [Proyectos y conocimiento](/guide/projects)). Para añadir a uno:

1. Abre el menú de un archivo o carpeta (o elige varios) y haz clic en **Añadir a un proyecto**.
2. Elige el proyecto, o **Nuevo proyecto** para crear primero uno para ellos.

Un archivo se copia en la parte superior de la carpeta del proyecto, o en una carpeta que elijas dentro de ella. Una carpeta no se copia: se une a las carpetas con las que trabaja el proyecto, donde está. Un mensaje indica qué se añadió, con **Mostrar**, que abre la pestaña **Archivos** del proyecto. Lo que ya está en el proyecto se queda como está.

**Añadir a un proyecto** también está en **Más** (⋯) de un archivo en el editor, en la ventana en que se abre un archivo sobre una sesión, en las tarjetas de archivos que un agente te entregó y en las imágenes que creó un agente.

Las sesiones que empieces en el proyecto encontrarán allí los archivos: a cada una se le indica qué contiene la carpeta del proyecto y con qué otras carpetas trabaja.

**Elegir una carpeta dentro del proyecto.** Al hacer clic en un proyecto, el elemento se coloca en la parte superior de su carpeta.

Un proyecto cuya carpeta contiene carpetas también muestra un botón de carpeta al final de su fila (**Elegir una carpeta dentro**). Muestra esas carpetas:

- Haz clic en una para poner allí el elemento, o en su › (**Mostrar las carpetas que contiene**) para entrar.
- La primera fila, **Parte superior de** *el proyecto* (**Esta carpeta** cuando ya estás dentro de una), elige la carpeta en la que estás, y la fila de arriba vuelve un nivel.

Encuentras la misma opción en **Conservar** (su menú **Guardarla en**), **Guardar una copia**, **Mover a un proyecto** y **Mover a otro proyecto**, el menú **Guardar** (▾) del Navegador y el proyecto de la ventana **Nueva**. Si eliges una carpeta del proyecto en el que ya está un elemento, su archivo se mueve allí. El mensaje nombra entonces la carpeta (“Se añadió notes.pdf a drafts”, “Movido a drafts”).

## Lo que conservas también son archivos

Lo que tú o un agente conservan en un proyecto (consulta [Conservar una página](/guide/library#keep-a-page)) también tiene un archivo propio en la carpeta del proyecto, con el nombre de su título. Así aparece en **Archivos**, en Finder o el Explorador de archivos, y para los agentes que trabajan en esa carpeta. Hydor vuelve a escribir el archivo después de cada guardado, tuyo o de un agente.

- Un documento es un archivo de Word (.docx), una hoja de cálculo un archivo de Excel (.xlsx), un cuaderno un archivo .ipynb y un diagrama un archivo de draw.io (.drawio).
- Las diapositivas hechas para la web, el tipo habitual, son una página web (.html); las diapositivas compatibles con PowerPoint son un archivo de PowerPoint (.pptx).
- Una página, un diseño o una página web guardada es un archivo .html.
- Un documento LaTeX es un archivo .tex, o una carpeta con su nombre cuando tiene imágenes u otros archivos.
- Una imagen, un video o un sonido es un archivo de su propio tipo.

Esto abarca también lo que los agentes guardan en las sesiones de un proyecto. Los tableros no tienen archivo, porque sus tarjetas son dinámicas, y nada de lo que una sesión marcada como **Confidencial** conservó va a la carpeta.

Lo que conservaste en un proyecto antes de que Hydor hiciera esto obtiene sus archivos poco después de que Hydor se inicie. Un agente puede indicar la carpeta dentro del proyecto en la que va un archivo, y uno que trabaje en una carpeta así guarda allí. A los agentes se les indica que cambien algo conservado con las herramientas que lo guardan, en lugar de editar su archivo.

**Abrir uno.** En **Archivos** y en la pestaña **Archivos** de un proyecto, el archivo tiene una insignia que indica qué es (**Documento**, **Diapositivas**, **Imagen**…).

- Abre el archivo en el editor de Hydor o en la página de la imagen, el video o el audio para ver las versiones, los comentarios y las opciones para compartir.
- Su menú ⋯ es el menú de un archivo (consulta [Trabajar con archivos y carpetas](/guide/files-git#work-with-files-and-folders)); lo que pertenece al elemento mismo, como compartirlo, exportarlo o moverlo a **Sin proyecto**, está en la página que se abre.
- Si la carpeta lleva la etiqueta **LaTeX**, abre la carpeta y luego main.tex para editar el documento.

**Cambios hechos fuera de Hydor.** Cuando tú, otro programa (como Word) o el script de un agente modifican el archivo, el cambio vuelve como una versión nueva, que las versiones del elemento muestran como **cambiado en su archivo**. Una imagen, un video o un sonido conserva la que era entre sus **Versiones anteriores**.

- Si mientras tanto también lo cambiaste en Hydor, ambos se conservan como versiones, y la de Hydor sigue siendo la actual.
- Antes de que Hydor sobrescriba un archivo que se cambió fuera, una copia de este va a la Papelera.
- Un archivo que Hydor no puede volver a leer (el .html de las diapositivas hechas para la web, o un archivo dañado), o el archivo de una página bloqueada, se conserva a su lado como “*nombre* (changed outside Hydor)”, y se escribe un archivo nuevo.
- Un archivo eliminado fuera de Hydor se escribe de nuevo en el siguiente cambio del elemento. Cambiarle el nombre o moverlo fuera de Hydor cuenta como eliminarlo: el archivo que moviste queda como un archivo normal.

**Cambiar nombre, mover y eliminar.** El vínculo sigue al archivo:

- Cambia el nombre o mueve el archivo en **Archivos** de Hydor y sigue vinculado. Cuando cambia el título del elemento, Hydor también cambia el nombre del archivo, salvo que tú mismo se lo hayas cambiado. Una extensión nueva (de .docx a .txt, por ejemplo) lo convierte en un archivo normal, y el elemento obtiene uno nuevo en su siguiente cambio.
- Mueve el archivo a la carpeta de otro proyecto y el elemento pasa a ese proyecto. Muévelo fuera de las carpetas de todos los proyectos y el elemento deja su proyecto.
- Elimina el archivo en **Archivos** y el elemento deja su proyecto. El elemento sigue existiendo, y el cuadro de búsqueda lo encuentra.
- Elimina el elemento en Hydor, o muévelo a **Sin proyecto**, y su archivo va a la Papelera. Muévelo a otro proyecto y su archivo pasa a la carpeta de ese proyecto.
- Elimina el proyecto y los archivos se quedan donde están, como archivos normales.

**Una imagen que ya tenías.** Cuando conservas una imagen, un video o un sonido desde un archivo que ya está en la carpeta del proyecto, ese archivo se usa como propio, sin copia. Hydor nunca lo mueve ni lo envía a la Papelera. Lo que editas en Hydor se guarda en él, y sus versiones anteriores se conservan como las de cualquier imagen.

## Empezar una sesión con archivos

Para que una sesión nueva empiece con algunos archivos:

1. En una computadora, selecciona hasta 20 archivos o carpetas y elige **Nueva sesión** en el inspector o la barra inferior. El menú de un archivo también ofrece **Empezar una sesión con él**. En el teléfono, selecciona los archivos y toca **Empezar una sesión**.
2. Se abre la página de inicio con los archivos en el cuadro de mensaje, marcados como «en esta computadora». Quita un archivo con su ✕ o usa **Adjuntar archivos** para añadir uno de tu dispositivo. Elige la carpeta en el cuadro y el agente en **Opciones → Agente**.
3. Escribe qué hacer con ellos y pulsa **Inicio**.

El mensaje le da al agente las rutas en esta computadora. No hace falta subir nada. Las imágenes (PNG, JPEG, GIF y WebP de hasta 5 MB) también se envían al modelo.

Para trabajar en la carpeta actual, quita la selección y elige **Usar carpeta**. También puedes elegir **Nueva sesión en esta carpeta** en el menú de una carpeta.

**Empezar una sesión con él** también está en **Más** (⋯) de un archivo en el editor, en la ventana en que se abre un archivo sobre una sesión, en las tarjetas de archivos que un agente te entregó y en las imágenes que creó un agente.

## Subir archivos y carpetas

- Elige **Subir archivos** o **Nueva** → **Subir una carpeta**. En el teléfono, toca **+** → **Subir archivos** para elegir archivos o fotos.
- En una computadora, arrastra archivos o carpetas enteras desde tu escritorio a la carpeta, a una carpeta dentro de ella o a un lugar (“Suelta los archivos aquí para subirlos”). Las carpetas vacías también se incluyen.

Las subidas aparecen en el panel **Subidas**, abajo a la derecha: cuánto se ha enviado, archivo por archivo. **Cancelar** detiene una, y ✕ quita del panel una ya terminada. Los archivos grandes se suben en fragmentos de 32 MB.

Antes de enviar nada, la app comprueba si hay archivos con los mismos nombres en esa carpeta. Si existen, el panel los lista (“3 ya existen”) con tres opciones:

- **Reemplazar**: los sube sobre los existentes.
- **Omitir los existentes**: sube solo los nuevos.
- **Cancelar**: no sube nada.

## Abrir y editar un archivo

En una computadora, cada archivo se abre en su propia pestaña. Elige la pestaña de una carpeta para seguir explorando. Los últimos 12 archivos se quedan en pestañas. Cierra una con ✕ o con el botón central del ratón. **Archivos recientes** muestra los archivos que abriste hace poco.

![Un archivo abierto en el editor: su ruta y las herramientas encima del texto, y el cursor, el lenguaje, la sangría y los finales de línea debajo](images/files-git-editor.webp)

Encima del archivo se muestra su ruta: una casa para tu carpeta personal (o **Computadora**, para un archivo fuera de ella), después las carpetas y por último el nombre del archivo.

- Cada carpeta lleva a esa carpeta en la página Archivos, con el siguiente paso de la ruta seleccionado.
- "…" muestra las carpetas intermedias cuando la ruta es larga (**Las carpetas intermedias**).
- El nombre del archivo lo muestra en su carpeta, seleccionado (**Mostrar en su carpeta**).
- En un teléfono, la línea de la carpeta bajo el nombre del archivo abre **Ir a una carpeta**: todas las carpetas de la ruta y después **Mostrar en su carpeta**.

La misma ruta aparece encima de los archivos de los editores de [archivos de Word, Excel, CSV y LaTeX](#edit-word-excel-csv-and-latex-files).

El editor numera las líneas, colorea el texto según el lenguaje del archivo, empareja los corchetes y, en una computadora, pliega bloques y sugiere autocompletados mientras escribes. La tecla Tab sangra.

Para guardar, haz clic en **Guardar** (se ilumina cuando cambias algo) o pulsa Ctrl+S (⌘S en Mac). Un punto junto al nombre del archivo significa que hay cambios sin guardar.

- La app los conserva mientras está abierta: ve a la pestaña de otro archivo y vuelve, y el archivo estará como lo dejaste, con su historial de deshacer, el cursor y la posición.
- Un punto en la pestaña del archivo indica que tiene cambios sin guardar. Al cerrar una pestaña así (con su ✕ o con un clic con el botón central), o al salir del archivo con **Atrás** en un teléfono, aparece **¿Guardar los cambios?**: **Guardar**, **No guardar** o **Cancelar**.
- Si recargas o cierras la página, pierdes lo que no está guardado, y el navegador te avisa antes.
- Un archivo cuyas líneas terminan al estilo de Windows (CRLF) se guarda igual, sin convertirlo al otro estilo.

### Las herramientas del editor

En una computadora, la barra encima del archivo muestra su ruta y estos botones:

- **Vista previa** (archivos Markdown): el archivo tal como se lee, con títulos, tablas, sus propias imágenes (desde junto al archivo) y enlaces a otros archivos. Haz clic de nuevo para editar. Los archivos Markdown se abren primero en vista previa.
- **Mostrar como página** (archivos HTML): ejecuta la página en un marco aislado de la app, que puede cargar los archivos que tiene al lado. Los archivos HTML se abren primero como página. El enlace de la página dura una hora; pasado ese tiempo, abre el archivo de nuevo.
- **Cambios desde el último commit**: las diferencias del archivo con su último commit, las líneas añadidas en verde y las quitadas en rojo. Dice "No changes" cuando el archivo coincide con su último commit o no está en un repositorio git. Ir a **Vista previa** o a **Cambios** y volver deja el texto como estaba, con su historial de deshacer, el cursor y la posición.
- **Ajuste de línea**: ajusta las líneas largas en lugar de desplazarse hacia los lados. La elección se recuerda.
- **Preguntar**: pide a un agente que cambie el archivo, o pregunta sobre él ([más abajo](#ask-an-agent-about-the-file)).
- **Terminal en esta carpeta**: una nueva shell en la carpeta del archivo.
- **Descargar**.
- **Más** (⋯): **Buscar**, **Reemplazar**, **Ir a la línea**, **Preguntar sobre la selección** y **Atajos de teclado**, después **Empezar una sesión con él**, **Añadir a un proyecto**, **Mostrar en su carpeta**, **Mostrar en Finder**, **Mostrar en el Explorador de archivos** o **Mostrar en la carpeta** (en la app de escritorio) y **Copiar ruta**.
- **Guardar**.

Para buscar texto en el archivo, pulsa Ctrl+F (⌘F en Mac) con el cursor en él: se abre una barra de búsqueda en la parte superior, con reemplazo (Ctrl+H, o ⌘⌥F en Mac). Ctrl+G (⌘⌥G en Mac) va a una línea.

Haz clic derecho en el texto (o pulsa la tecla de menú o Mayús+F10 para abrir el menú en el cursor) para ver **Cortar**, **Copiar**, **Pegar**, **Seleccionar todo**, **Buscar**, **Reemplazar**, **Ir a la línea** y **Preguntar sobre la selección**, que abre [Preguntar](#ask-an-agent-about-the-file) con las líneas que seleccionaste citadas. **Más** → **Atajos de teclado** muestra todas las teclas.

La franja bajo el texto muestra dónde está el cursor (**Ln 12, Col 5**, con cuántos caracteres hay seleccionados; haz clic para ir a una línea), el lenguaje del archivo, su sangría (**Spaces: 2**, **Spaces: 4**, **Tabs**: se lee del archivo; haz clic para elegir otra para lo que escribas a continuación), **LF** o **CRLF** (cómo terminan las líneas del archivo; haz clic para guardarlo con el otro) y **Ajustar** o **Sin ajuste** (haz clic para cambiar).

En un teléfono, la barra muestra **Atrás**, el nombre del archivo sobre su carpeta, **Vista previa** o **Mostrar como página**, **Preguntar a un agente** (✨), **Guardar** (cuando cambias algo) y **Más** (⋯).

**Más** contiene **Buscar**, **Ir a la línea**, **Preguntar sobre la selección**, **Ajuste de línea**, **Cambios desde el último commit**, **Terminal en esta carpeta**, **Descargar**, **Empezar una sesión con él**, **Añadir a un proyecto**, **Mostrar en su carpeta**, **Mostrar en Finder**, **Mostrar en el Explorador de archivos** o **Mostrar en la carpeta** (en la app de escritorio) y **Copiar ruta**.

Los teléfonos ajustan las líneas largas a menos que desactives **Ajuste de línea**.

### Preguntar a un agente sobre el archivo

Haz clic en **Preguntar** en la barra del editor (✨ en un teléfono) y di qué debe cambiar ("Encuentra y corrige los errores", "Añade un resumen al principio"), o haz una pregunta sobre el archivo. El panel se abre junto al archivo (encima de él en una pantalla estrecha), con ejemplos para empezar, y muestra el agente y el modelo que elegiste la última vez en la página de inicio.

- Los cambios sin guardar se guardan primero, para que el agente trabaje sobre ellos.
- El agente empieza en la carpeta del archivo, sabe a qué archivo te refieres y cambia ese archivo él mismo. Ves cómo llega cada cambio al editor en cuanto se escribe, con las líneas modificadas resaltadas un momento, y se conserva tu posición en el archivo.
- La conversación continúa en el panel: escribe de nuevo para pedir más. **Una nueva petición** empieza de cero, y **Abrir como sesión** la abre completa; también está en tus sesiones. En un teléfono, **Ver el archivo** pliega el panel para ver el archivo, y la barra de abajo lo vuelve a mostrar.
- El panel sigue abierto mientras cambias entre las pestañas de los archivos, cada una con su propia conversación.
  - Funciona igual en los editores de Word, Excel, CSV y LaTeX, y en los cuadernos, donde el agente cambia las celdas y conserva las salidas de las demás.
  - En un PDF, el agente lo lee y responde, y puedes preguntar por un pasaje, una ecuación o una figura que hayas seleccionado en él ([Preguntar sobre una parte de un PDF](#ask-about-a-part-of-a-pdf)).
  - Igual que al [preguntar desde un editor](/guide/library#change-it-by-asking-an-agent), el modelo y los permisos recordados del agente se quedan como estaban.

### Editar un archivo en conjunto, en vivo

Un archivo de texto lo editan en vivo todas las personas que lo tienen abierto al mismo tiempo:

- tú;
- las personas con una cuenta en tu Hydor (consulta [Dar a otras personas cuentas propias](/guide/app#give-other-people-accounts-of-their-own));
- las personas que abrieron un enlace de edición del archivo o de su carpeta (consulta [Compartir un archivo o una carpeta](#share-a-file-or-a-folder)).

El cursor y las palabras seleccionadas de cada persona se muestran en su color con su nombre, y lo que una escribe aparece en los editores de las demás mientras lo escribe. Una barra en la barra superior muestra quién está, con **Sincronización en vivo conectada** mientras la conexión está activa y **Reconectando…** mientras se restablece. Lo que un agente escribe en el archivo también se ve en vivo.

El archivo en el disco cambia solo cuando alguien pulsa **Guardar** (no hay guardado automático en el disco), y las demás personas lo ven entonces guardado, sin aviso de "changed on disk". [LaTeX](/guide/library#edit-together-live), los documentos, las hojas de cálculo, las diapositivas y los diagramas de la Biblioteca se editan en vivo del mismo modo, pero se guardan solos.

### Compartir un archivo o una carpeta

Para dejar que alguien lea, o edite, un archivo o una carpeta tuyos, sin darle nada más: en el editor de un archivo, haz clic en **Compartir con otras personas** (el botón de compartir en la barra superior, o en su menú **Más**), o elige **Compartir…** en el menú del archivo o de la carpeta dentro de la carpeta.

El cuadro de diálogo de compartir es el mismo que el de [un proyecto](/guide/projects#share-a-project-with-people): crea un enlace para **Persona concreta** (su nombre) o **Cualquiera con el enlace**, elige cuánto tiempo funciona y, si quieres, una **Contraseña (opcional)**.

- **Solo lectura**: pueden explorar (una carpeta), ver y descargar lo que compartiste. No pueden cambiar ni subir nada.
- **Editar**: también editan los archivos de texto que contiene (los archivos de texto de una carpeta, o el único archivo), en vivo con cualquier otra persona que lo tenga abierto.

Solo tú y las cuentas de administrador pueden compartir archivos y carpetas. No hay un rol de comentarista para los archivos.

Lo que obtiene un visitante:

- Un visitante ve solo lo que compartiste, nunca su carpeta superior ni tus otros archivos.
- Los archivos y carpetas ocultos (los que empiezan por un punto, como `.git`) quedan fuera del enlace de una carpeta.
- Un archivo de más de 10 MB no se abre para editar.
- Si se elimina el archivo o la carpeta, sus enlaces dejan de funcionar.

Además del rol del enlace, **Cuentas de Hydor** en el cuadro de diálogo da acceso a una cuenta de tu Hydor, como en un proyecto.

### Cuando el archivo cambia mientras lo tienes abierto

Los agentes y las terminales cambian archivos todo el tiempo. Cada pocos segundos (cada segundo mientras un agente trabaja) el editor comprueba el archivo:

- Si no hay nada sin guardar, incorpora la nueva versión por sí mismo, donde estás leyendo: solo cambian las líneas modificadas, resaltadas un momento.
- Si tienes cambios sin guardar, una barra dice "The file changed on disk since you opened it." Elige **Recargar (descartar lo mío)** para tomar la nueva versión, o **Sobrescribir con lo mío** para guardar la tuya encima.

```mermaid
flowchart TD
  A[El editor comprueba el archivo cada pocos segundos] --> B{¿Hay cambios tuyos sin guardar?}
  B -- No --> C[La nueva versión se incorpora sola, con las líneas modificadas resaltadas]
  B -- Sí --> D[Una barra dice que el archivo cambió en el disco]
  D --> E[Recargar y tomar la nueva versión]
  D --> F[Sobrescribir y guardar la tuya encima]
```

Guardar nunca escribe sobre una versión más nueva sin esta pregunta.

### Archivos que el editor no edita

- Archivos de más de 10 MB: "File is too large to edit here". Descárgalo, o ábrelo en una terminal. (Los cuadernos pueden llegar a 40 MB.)
- Archivos binarios (todo lo que no es texto): "Binary file". Descárgalo para abrirlo en tu dispositivo.
- Otros tipos se abren en un visor propio:
  - Los archivos de Word, Excel, CSV y LaTeX se abren en editores propios (la siguiente sección).
  - Los archivos Parquet, Arrow, Feather y JSON Lines, y los archivos CSV y TSV de más de 1 MB, se abren como tablas ([Ver archivos de datos como tablas](#look-at-data-files-as-tables)).
  - Las imágenes, los PDF, el video, el audio y otros documentos de Office se muestran como vistas previas ([Ver imágenes, PDF, documentos y páginas web](#see-images-pdfs-documents-and-web-pages)).

## Editar archivos de Word, Excel, CSV y LaTeX

Estos archivos se abren en los editores propios de la app (el [editor de documentos](/guide/library#documents) y sus parientes), y al guardar se escribe de nuevo el mismo archivo, en su propio formato:

- Los **documentos de Word** (.docx) se abren en el editor de documentos, como en Word o Google Docs, sobre una hoja de su tamaño de papel.
- Los **archivos de Excel** (.xlsx) y los archivos **CSV** y **TSV** se abren en el editor de hojas de cálculo, con sus hojas y fórmulas que funcionan (y, en un archivo de Excel, sus filtros, formato condicional, listas desplegables y casillas de verificación, celdas combinadas, notas y gráficos). Un archivo CSV o TSV de más de 1 MB se abre como una [tabla](#look-at-data-files-as-tables).
- Los **archivos LaTeX** (.tex) se abren en el editor de LaTeX: el código fuente junto a sus páginas compuestas.
  - Los archivos que lee el documento (los capítulos que incluye con `\input`, su bibliografía) se abren con él, y se compone junto con el resto de su carpeta (sus imágenes, estilos y datos), que TeX lee pero nunca modifica.
  - Un capítulo abre el documento al que pertenece (el que nombra con `% !TEX root = …` o como parte de un subfile; si no, el que está en su carpeta, o una o dos carpetas más arriba, y lo lee).
  - Con el capítulo abierto, los archivos del documento aparecen en el [árbol de archivos](/guide/library#the-files-tree): los archivos que lee, en sus carpetas y, en gris, lo que TeX toma de la carpeta tal como está (sus imágenes, estilos y clases, datos), para consultarlos; cámbialos en **Archivos**.
  - En una pantalla estrecha, **Archivos** sobre el código fuente abre el árbol.
  - Los comentarios funcionan como en los [documentos LaTeX](/guide/library#latex-documents): un archivo solo guarda su texto, así que la app guarda sus comentarios junto a él, según la ruta del archivo, y se guardan con **Guardar**.
  - Se conservan cuando cambias el nombre o mueves el archivo (o su carpeta) aquí, y un agente al que [le preguntas sobre el archivo](#ask-an-agent-about-the-file) los lee, responde y resuelve, y sus respuestas se ven a medida que llegan.
  - **Resolver con IA**, en un comentario o en la parte superior de **Comentarios**, los envía de inmediato a ese agente ([Resolver comentarios con IA](/guide/library#resolve-comments-with-ai)).
  - **Comparar versiones** es para los documentos LaTeX que conserva la app (creados con **Nueva** → **LaTeX**, o por un agente), no para un archivo .tex en una carpeta.

Cámbialo como en [el editor de documentos](/guide/library#documents) y haz clic en **Guardar** en la barra de abajo, o pulsa Ctrl+S (⌘S en Mac); **Descartar** vuelve al archivo tal como estaba.

La barra de arriba tiene la ruta del archivo, **Preguntar** ([preguntar a un agente](#ask-an-agent-about-the-file)), **Descargar** y **Más** (⋯):

- **Editar como texto** (archivos CSV, TSV y LaTeX), **Mostrar como tabla** (archivos CSV y TSV) o **Mostrar como vista previa** (archivos de Word y Excel) muestra el archivo de esa forma, con un botón en la barra para volver al editor.
- Las opciones de la página Archivos: **Empezar una sesión con él**, **Añadir a un proyecto**, **Mostrar en su carpeta**, **Mostrar en Finder**, **Mostrar en el Explorador de archivos** o **Mostrar en la carpeta** (en la app de escritorio) y **Copiar ruta**.

Un archivo que se abre en una línea concreta, desde una búsqueda, se abre como texto.

Lo que conserva el archivo al guardar:

- **CSV y TSV**: las filas y celdas que no cambiaste conservan su texto exactamente como estaba, y el archivo conserva su separador, sus comillas y sus finales de línea. Un archivo CSV guarda los valores de una sola hoja: si añadiste fórmulas, hojas o formato, el primer guardado te pregunta antes, y las fórmulas se guardan como los valores que dan.
- **LaTeX**: solo se escriben los archivos que cambiaste, cada uno con sus propios finales de línea. Un archivo que añades en el editor va a la carpeta; uno que eliminas va a la [Papelera](#delete-and-put-back).
- Los archivos de **Word y Excel** se escriben de nuevo a partir de lo que contiene el editor.
  - Los comentarios, los cambios con control de cambios, las ecuaciones, la tabla de contenido, el encabezado y el pie de página de un archivo de Word se conservan, igual que los filtros, el formato condicional, las listas desplegables y casillas de verificación, las celdas combinadas, las notas, los comentarios y los gráficos de un archivo de Excel.
  - Cuando un archivo tiene algo que el editor no conserva (las notas al pie, los gráficos o un encabezado con una imagen o una tabla en un archivo de Word; las imágenes, formas, tablas dinámicas, tablas con formato, hipervínculos, rangos con nombre, macros o filas agrupadas en un archivo de Excel), una barra superior lo avisa: “Saving replaces the file without what this editor does not keep”, e indica qué.
  - El primer guardado pregunta antes de reemplazar el archivo, y **Guardar como copia**, en esa barra, escribe tus cambios en un archivo nuevo a su lado (“report (edited).docx”).
  - La primera vez que guardas un archivo de Word o Excel, el archivo tal como estaba va a la [Papelera](#delete-and-put-back), donde **Devolver** lo trae de vuelta junto al nuevo.
- Un archivo demasiado largo para el editor muestra su comienzo, solo para leer: **Editar como texto** o **Mostrar como vista previa** muestra todo el archivo.

Cuando un agente o una terminal cambia el archivo mientras está abierto, el editor toma la nueva versión si no cambiaste nada, o te pregunta, como hace el editor de texto: **Recargar (descartar lo mío)** o **Sobrescribir con lo mío**.

Los archivos de PowerPoint, los archivos antiguos de Office (.doc, .xls, .ppt), los archivos de OpenDocument, RTF y EPUB se muestran como vista previa, como explica la sección siguiente.

## Ver los archivos de datos como tablas

Los archivos Parquet, Arrow y Feather, JSON Lines, CSV y TSV se abren como una tabla en el visor de archivos, en la página Archivos y en la ventana en la que se abre un archivo desde una sesión: los archivos que terminan en .parquet, .arrow, .arrows, .feather, .jsonl, .ndjson, .csv o .tsv. Los archivos de datos de los conjuntos de datos de Hugging Face se abren igual.

![Un archivo JSON Lines como tabla: su tipo, filas y tamaño encima, el cuadro de búsqueda y Filtrar, y los controles de página debajo](images/files-git-table.webp)

Un archivo CSV o TSV de hasta 1 MB se abre primero en el [editor de hojas de cálculo](#edit-word-excel-csv-and-latex-files), con **Mostrar como tabla** en **Más** (⋯). Uno más grande se abre como tabla, con **Editar como hoja de cálculo** y **Editar como texto** en **Más** (⋯).

- **Un archivo grande se abre al instante.** Hydor lee una página de filas a la vez, y solo las columnas visibles, nunca el archivo entero: un archivo Parquet de 1 GB muestra sus primeras filas en una fracción de segundo.
  - Un archivo JSON Lines, CSV o TSV también muestra sus primeras filas al instante, y se cuenta en segundo plano (“about 5.000.000 rows · counting…”).
  - La línea sobre la tabla dice qué es el archivo: su tipo, cómo está comprimido, sus filas y columnas y su tamaño.
  - Elige 50, 100 o 250 filas por página; las flechas de abajo van a la primera página, la anterior, la siguiente y la última, y **Ir a la fila** salta a una fila.
- **Ordenar**: haz clic en el nombre de una columna: ascendente, luego descendente y luego sin orden otra vez. El ⋯ del encabezado de una columna tiene lo mismo, y **Ocultar esta columna**.
- **Filtrar** con el cuadro de búsqueda, que conserva las filas en las que cualquier columna contiene tus palabras, y con **Filtrar**: elige una columna, lo que quieres pedirle (para números “≥”, para fechas “is on or after”, para texto “contains”) y un valor.
  - Cada filtro aparece como una etiqueta encima de la tabla, con una ✕ para quitarlo, y una fila tiene que cumplirlos todos.
  - Ordenar y filtrar leen el archivo completo en segundo plano: una barra fina sobre la tabla y “Reading the file… 42%” indican cuánto lleva, y un filtro muestra sus filas a medida que las encuentra (“≥ 1.203 rows match” hasta que termina).
  - Una tabla de más de un millón de filas muestra solo sus primeras 10.000 filas en el orden elegido, y lo indica.
- **Columnas** abre un panel con el tipo de cada columna, cuántos de sus valores están vacíos, cuántos son distintos, y un pequeño histograma de sus números o fechas, o de sus valores más frecuentes cuando contiene palabras.
  - Abre una columna para ver su mínimo, máximo y media.
  - Un archivo de más de 3.000.000 de filas se lee en parte (repartida por un archivo Parquet o Arrow, las primeras filas en un archivo de texto), y la columna lo indica.
  - **Columnas visibles** elige las columnas que tiene la tabla; una con más de 40 empieza con las primeras 40.
- Los **valores anidados**, las listas y registros de los archivos Parquet, Arrow y JSON Lines, se muestran plegados en una línea: `{3}` o `[5]` para indicar cuántas partes, y luego las primeras.
  - Haz clic en una celda para leerla completa: un valor anidado se abre como un árbol que puedes plegar y desplegar, **Copiar** lo copia, y **Mostrar solo este valor** u **Ocultar este valor** añade un filtro.
  - El texto de más de 1.000 caracteres se corta en la tabla.
- **Preguntar sobre estos datos** (sobre la tabla) empieza una sesión con el archivo adjunto. Su cuadro de mensaje comienza con las filas y columnas del archivo, y los filtros que tenías activados, para que continúes desde ahí.

La tabla sigue al archivo: cuando un agente o un programa lo escribe, se vuelve a leer.

Las columnas de un archivo JSON Lines salen de líneas tomadas al principio y a lo largo del archivo (una clave que aparece por primera vez más tarde no es una columna), y los nombres de un CSV salen de su primera línea y sus tipos de sus primeras 500 filas.

Los archivos Feather versión 1, un archivo Arrow guardado como un solo lote de registros de más de 768 MB, los archivos de texto comprimidos (.gz, .zst) y un archivo .json que es un solo arreglo no se abren como tablas: el archivo se abre como antes, o la tabla explica por qué no puede.

## Ver imágenes, PDF, documentos y páginas web

El visor de archivos muestra los archivos tal como se ven:

- **Imágenes** (PNG, JPEG, GIF, WebP, SVG, ICO, BMP, AVIF): se muestran completas, sobre un fondo de cuadros donde son transparentes. **Editar** en la parte superior abre una en el editor de imágenes ([Editar imágenes y videos](/guide/library#edit-pictures-and-videos)).
- **PDF**: los PDF locales se abren en el lector de Hydor en todos los dispositivos, incluso en el panel junto a la conversación de una sesión.
  - De forma predeterminada, las páginas se abren al 50 % del ancho de lectura disponible y se desplazan de forma continua.
  - Escribe un número de página para ir a ella, o usa **Página anterior** y **Página siguiente** para recorrer el PDF.
  - Selecciona el porcentaje de zoom para abrir **Ver**, con **Desplazamiento continuo**, **Página única**, **Ajustar a la página** y **Ajustar al ancho**. En un teléfono o una tableta, también puedes pellizcar o tocar dos veces para hacer zoom.
  - Usa **Resaltar** para marcar pasajes y guardar notas (consulta [Leer y resaltar un PDF](#read-and-highlight-a-pdf)) o **Rellenar y firmar** para rellenar y firmar el PDF (consulta [Rellenar y firmar un PDF](#fill-in-and-sign-a-pdf)).
  - Usa **Abrir el PDF** en la barra de lectura para abrir el original en una pestaña nueva, donde puedes seguir los enlaces del PDF o imprimirlo.
- **Video** (MP4, WebM, MOV y M4V; MKV y OGV donde tu navegador los reproduce): en el reproductor propio de la app (consulta [Ver un video](#watch-a-video) más abajo); **Editar** en la parte superior abre uno MP4, MOV, M4V o WebM en el editor de video. El **Audio** (MP3, WAV, OGG) se reproduce directamente.
- **Documentos de Office**: PowerPoint (.pptx, .ppt), archivos antiguos de Word y Excel (.doc, .xls y similares), OpenDocument (.odt, .ods, .odp), RTF y EPUB; y los archivos de Word (.docx) y Excel (.xlsx) desde **Más** (⋯) → **Mostrar como vista previa** en sus editores. Un selector en la parte superior elige la vista:
  - **Diapositivas** (archivos de PowerPoint: .pptx y sus variantes con macros, de presentación y de plantilla): cada diapositiva tal como se ve, dibujada como las dibuja el editor de diapositivas, con sus imágenes, formas, tablas, gráficos y fondo en su lugar, su número encima y sus notas del orador debajo.
    - Cuando esta computadora no tiene una fuente que usa la presentación, las palabras de un cuadro que necesitan más espacio del que tiene se hacen un poco más pequeñas, para que no se corte ninguna.
  - **Páginas**: el documento tal como lo distribuye LibreOffice, página por página (“Laying out the pages…” la primera vez). Esta vista solo está disponible cuando LibreOffice está instalado en esta computadora, y no para los libros EPUB.
  - **Texto**: su texto, hojas y diapositivas tal como los lee la app.

  Un archivo de PowerPoint se abre en **Diapositivas**, también en un teléfono. Los demás documentos se abren en **Páginas** cuando LibreOffice está instalado, pero los teléfonos empiezan en **Texto**, que se desplaza y se amplía mejor allí.

  Si no se pueden dibujar las diapositivas de una presentación, se abre en **Texto** y dice por qué. Si no se puede leer un documento, dice “No preview for this file”: descárgalo en su lugar.
- **Markdown** y **HTML**: consulta **Vista previa** y **Mostrar como página** más arriba.

**Descargar** siempre está en la barra.

### Ver un video

Un video se abre en el reproductor propio de la app, que llena el visor:

- **Reproducir y pausar**: el botón redondo del centro, el botón de abajo a la izquierda, un clic en la imagen, o la barra espaciadora (K también funciona). Un doble clic en la imagen llena la pantalla.
- **Moverte por el video**: arrastra a lo largo de la barra de abajo, o haz clic en un punto de ella; al dejar el puntero sobre la barra se muestra el tiempo en ese punto, y su parte más clara es lo que ya se cargó.
  - ← y → avanzan 5 segundos, J y L 10 segundos, Inicio y Fin van al comienzo y al final.
  - 0 a 9 saltan a esa décima parte del video, y , y . avanzan un fotograma mientras está en pausa.
- **Sonido**: el altavoz lo silencia y lo reactiva (M). En una computadora, deja el puntero sobre el altavoz para ver un control de volumen; ↑ y ↓ también cambian el volumen.
- **Velocidad**: el botón **1×** permite elegir de 0,5× a 2× (**Normal** es 1×).
- **Repetir** lo reproduce de nuevo desde el principio cada vez que termina, **Imagen en imagen** lo mantiene reproduciéndose en una ventana pequeña sobre todo lo demás (donde tu navegador lo admite), **Descargar** guarda el archivo, y **Pantalla completa** (F) llena la pantalla; el mismo botón, o Esc, vuelve atrás.
- Los controles se desvanecen mientras se reproduce y reaparecen cuando mueves el puntero. El reproductor recuerda tu volumen y velocidad para el siguiente video.
- **En un teléfono**: toca la imagen para mostrar u ocultar los controles, y toca dos veces su lado izquierdo o derecho para retroceder o avanzar 10 segundos. En un iPhone, la pantalla completa usa el reproductor de video del propio teléfono.
- Un video que tu navegador no puede reproducir (los archivos MKV y AVI a menudo usan códecs que los navegadores no admiten) dice “This video can’t play here”, con **Descargar** para verlo en una app de video.

## Rellenar y firmar un PDF

Abre un PDF y pulsa **Rellenar y firmar** en la parte superior (en un teléfono, el lápiz junto a su nombre). Sus páginas se muestran como papel, con los campos de su formulario encima en azul claro:

- **Campos**: escribe en un cuadro de texto, marca una casilla, elige un botón de opción, la opción de una lista desplegable o las opciones de una lista. Un campo que el formulario bloquea (de solo lectura, o bloqueado por una firma digital que ya está en el archivo) no se puede cambiar.
- **Un clic en una página** coloca ahí lo que tenga seleccionado la barra de herramientas: **Texto** (un cuadro para escribir, lo habitual), **Marca de verificación**, **Cruz** o **Fecha** (la fecha de hoy, que puedes cambiar). Haz clic en un espacio en blanco tras otro: cada clic empieza el siguiente. Así se rellena un formulario que son solo líneas y cuadros impresos, o uno escaneado.
- **Firma** coloca en la página una de tus firmas guardadas con un solo toque, o una que dibujes, escribas o subas allí mismo (marca **Guardarla para después** para guardarla; consulta [Firmas](/guide/library#signatures)). El campo de firma propio de un formulario dice **Firma aquí**: tócalo y la firma se coloca en su cuadro.
- **Mover y cambiar el tamaño**: arrastra una marca de verificación, una cruz o una firma para moverla, y su esquina azul para cambiarle el tamaño. Un cuadro de texto se mueve con el asa de su izquierda, y **A−** y **A+** sobre él hacen sus palabras más pequeñas o más grandes. La papelera sobre cada elemento, o Supr, lo quita.
- **Zoom**: pellizca en un teléfono o una tableta; en una computadora, Ctrl con la rueda del ratón, o Ctrl+= y Ctrl+−. **Ajustar al ancho** (o Ctrl+0) vuelve al tamaño inicial.

**Guardar** escribe una copia junto al archivo, “nombre (filled).pdf”, y la abre. La flecha junto a él tiene **Guardar una copia al lado** y **Reemplazar el archivo**, cuya versión anterior va a la [Papelera](#delete-and-put-back). **Cerrar** sale sin guardar, y pregunta antes si cambiaste algo.

Los campos guardan tus valores como campos propios del formulario, así que cualquier visor de PDF los muestra y todavía se pueden cambiar allí, con tipografías que contienen tus palabras (también griego y chino). Lo que colocaste se dibuja sobre las páginas. Los bytes originales del archivo se conservan tal como estaban, con los cambios añadidos después, de modo que:

- un PDF **firmado digitalmente** sigue siendo válido si solo rellenas sus campos. El texto, las marcas o una firma colocados sobre sus páginas se muestran en otros visores como un cambio hecho después de firmar;
- un PDF **protegido** por su propietario (se abre sin contraseña pero limita los cambios) se rellena solo hasta donde lo permite. Uno que necesita contraseña para abrirse no se puede rellenar aquí.

Lo que no puede hacer:

- **Formularios XFA** (creados con Adobe LiveCycle Designer, a menudo por gobiernos): sus campos solo se rellenan en Adobe Acrobat o Reader. Aun así, puedes escribir y firmar sobre sus páginas.
- Los **formularios escaneados** no tienen campos ni palabras que buscar: tu texto y tus marcas van donde haces clic.
- Una firma dibujada es una imagen de tu firma, no una firma digital que demuestre quién firmó.
- Nada de lo que hay aquí elimina palabras de un PDF de forma definitiva. Los recuadros blancos que los agentes pueden poner sobre las palabras solo las ocultan a la vista: las palabras siguen en el archivo.

Los agentes también rellenan, escriben y modifican PDF con sus propias herramientas: consulta [Documentos, imágenes, videos y voz](/guide/documents-voice#pdfs).

## Leer y resaltar un PDF

En el lector de PDF, pulsa **Resaltar** en la parte superior (el icono del marcador en un teléfono). Puedes seleccionar palabras directamente en la página. Un PDF que ya resaltaste en Hydor se abre con **Resaltar** activado, así tus notas están ahí cuando vuelves. **Cerrar Resaltar** te devuelve a la lectura.

- **Resaltar palabras**: selecciónalas con el ratón, o en un teléfono mantén pulsada una palabra y arrastra los controladores. Aparece una barra pequeña:
  - Uno de sus cuatro colores (amarillo, verde, azul o rosa) las resalta.
  - **Nota** las resalta y abre una nota para escribir.
  - **Preguntar** pregunta a un agente sobre ellas ([más abajo](#ask-about-a-part-of-a-pdf)).
  - **Copiar** las copia, y vuelve a unir las palabras partidas al final de una línea.
  - Una selección pasa de una columna de un artículo a la siguiente, en el orden en que lo lees.
- **Resaltar una figura o una ecuación**: pulsa **Seleccionar un área** y arrastra un recuadro a su alrededor; en una computadora, mantén pulsada la tecla Alt y arrastra, sin pulsar el botón. Aparece la misma barra para esa parte de la página, que se guarda como una imagen de ella.
  - **Copiar** copia la imagen, o sus palabras cuando el navegador no permite copiar imágenes de una página.
- **Cambiar un resaltado**: haz clic en él para ver su barra, y elegir otro color, **Editar nota**, **Preguntar**, **Copiar** o eliminarlo (la papelera, o Supr; **Deshacer** en el mensaje que aparece después lo recupera). Al dejar el puntero sobre un resaltado se muestra su nota, y un punto pequeño marca los que tienen una. Si resaltas otra vez las mismas palabras, cambia su color.
- **Zoom**: pellizca en un teléfono o una tableta; en una computadora, Ctrl con la rueda del ratón, o Ctrl+= y Ctrl+−. Abre **Ver** desde el porcentaje de zoom para elegir **Ajustar a la página** o **Ajustar al ancho**. Ctrl+0 también ajusta al ancho.
  - Los resaltados se mantienen sobre sus palabras con cualquier tamaño.
  - En un teléfono o una tableta, un doble toque acerca donde tocas y vuelve a alejar con otro doble toque.

Una página que es solo una imagen (un escaneo) no tiene palabras que seleccionar: resalta sus partes con **Seleccionar un área**. Tampoco se pueden seleccionar las palabras que van de arriba abajo o de abajo arriba en una página (una página girada de lado). Los resaltados que otras apps guardaron en un PDF se muestran en sus páginas, pero no en **Notas**.

### Tus notas

**Notas** enumera tus resaltados junto a las páginas (como una hoja desde la parte inferior en un teléfono), página por página: las palabras de cada uno o la imagen de su área, su nota, que escribes o cambias ahí mismo, y su color. Haz clic en uno para ir a él en su página; la papelera lo elimina, y ✨ pregunta a un agente sobre él.

La app guarda tus resaltados y notas junto al archivo, según su ruta: el PDF en sí no cambia. Te acompañan cuando cambias el nombre o mueves el archivo (o su carpeta) aquí, y un archivo movido de otra forma (en una terminal, por un agente) vuelve a encontrar sus notas por su contenido cuando lo abres.

Cuando el archivo mismo cambia (un artículo que maquetaste de nuevo), cada resaltado se vuelve a encontrar por sus palabras, también en otra página; uno cuyas palabras ya no están en él se queda donde estaba, marcado con “El archivo cambió y estas palabras ya no están en él”.

**Más** (⋯) en Notas tiene:

- **Guardar en un proyecto**: tus resaltados y notas pasan al [conocimiento](/guide/projects#memory) de un proyecto como un documento con el nombre del artículo (“Sparse Retrieval with Learned Term Weights (notes).md”, por ejemplo): el título del artículo, y luego las palabras de cada resaltado (una línea para un área) y tu nota, página por página, para que las sesiones del proyecto los encuentren cuando busquen en sus documentos.
  - Primero va el proyecto cuya carpeta contiene el PDF.
  - El documento sigue cada cambio que haces en las notas; **Abrir el conocimiento del proyecto** lo muestra ahí, y **Dejar de guardarlas ahí** lo quita.
- **Guardar en el PDF**: escribe los resaltados en el archivo como propios, cada nota como comentario de su resaltado, para que otras apps de PDF los muestren.
  - **Guardar una copia al lado** escribe “nombre (highlighted).pdf”, que conserva también tus notas; **Reemplazar el archivo** escribe sobre él, y su versión anterior va a la [Papelera](#delete-and-put-back).
  - Si vuelves a guardar, se incluyen tal como están en ese momento, en lugar de los guardados antes.
  - Un archivo cuyo propietario prohíbe los comentarios, o uno certificado contra ellos, no puede aceptarlos: se quedan junto a él.
- **Copiar todo**: las notas como texto, para pegarlas en otro lugar.

### Preguntar sobre una parte de un PDF

**Preguntar** en la barra abre [Preguntar a un agente](#ask-an-agent-about-the-file) junto al PDF (encima de él en una pantalla estrecha) con lo que elegiste: las palabras, o una imagen del área, y su página.

Elige un ejemplo (“Explica este pasaje”, “¿Qué dice esta ecuación?”, “¿Cómo se compara esto con mi enfoque?”, “Resume esta sección”) o escribe tu propia pregunta; el agente también puede leer todo el PDF. Mientras hay una conversación en curso sobre el archivo, **Preguntar** coloca la parte en su cuadro de mensaje, para que preguntes sobre ella a continuación.

Los agentes también leen tus resaltados y notas de un PDF cuando se lo pides (“resume mis resaltados de este artículo”).

## Buscar un archivo por nombre

Pulsa Ctrl+P (⌘P en un Mac) en cualquier página. “Ir al archivo en …” busca por nombre en la carpeta abierta en Archivos: escribe unas letras del nombre en orden (`invq3` encuentra `invoices/q3-report.xlsx`). Primero van los archivos cuyo propio nombre contiene lo que escribiste. Muévete con ↑ y ↓, y abre con Intro o con un clic. Muestra hasta 60 archivos, incluidos los ocultos.

El cuadro de búsqueda (Ctrl+K, ⌘K en un Mac) también encuentra archivos por nombre, en la misma carpeta, cuando escribes dos letras.

## Buscar en los archivos

Para buscar nombres y contenido en toda una carpeta, escribe en **Filtrar** y pulsa Enter o ve a [Buscar en archivos](/search).

![Una búsqueda de “discount” en una carpeta: primero el archivo con ese nombre y luego las líneas coincidentes de cada archivo con la palabra marcada](images/files-git-search.webp)

1. Escribe lo que quieres buscar en “Buscar nombres y el texto dentro de los archivos”. Los resultados aparecen mientras escribes.
2. Bajo el campo, **En** indica dónde busca: al principio, la carpeta de la que vienes. Haz clic para buscar en otro lugar: la carpeta de un proyecto, una carpeta fijada, una en la que trabajaron las sesiones, tu **Carpeta personal**, o cualquier carpeta que encuentres por nombre o cuya ruta escribas.
3. Si quieres, acota la búsqueda:
   - **Todo tipo de archivos** elige el tipo: **Texto y notas**, **Código**, **Datos y configuración**, **Páginas web** o **Cuadernos**. O escribe nombres como estos en el mismo menú, separados por comas (`*.md, *.py`); un `!` delante deja fuera esos (`!dist/**`).
   - **También archivos ocultos** busca en archivos y carpetas cuyos nombres empiezan por un punto.
   - En el campo, **Coincidir mayúsculas y minúsculas** hace coincidir las mayúsculas exactamente (sin esta opción, una búsqueda en minúsculas ignora la diferencia, y una con una mayúscula sí la tiene en cuenta), y **Expresión regular** interpreta lo que escribes como un patrón (`colou?r`) en lugar de texto sin más.

Los resultados vienen en dos partes:

- **Archivos con ese nombre**: hasta 30 archivos cuyos nombres contienen lo que escribiste, cada uno con su carpeta.
- **Dentro de los archivos**: las líneas coincidentes, agrupadas por archivo, cada archivo con su número de coincidencias. Haz clic en una línea para abrir el archivo en esa línea, o en el nombre de un archivo para abrirlo.

El menú **Más** (⋯) de cada resultado tiene **Mostrar en su carpeta**, **Mostrar en Finder**, **Mostrar en el Explorador de archivos** o **Mostrar en la carpeta** (en la app de escritorio), **Empezar una sesión con él**, **Añadir a un proyecto** y el resto del menú de un archivo.

La búsqueda queda en la dirección de la página, así que Atrás y recargar la conservan. Omite los archivos que el `.gitignore` de la carpeta deja fuera y los archivos de más de 4 MB. Se detiene en 50 coincidencias por archivo y 1.000 en total, o pasados 15 segundos, y muestra las primeras 30 líneas coincidentes de cada archivo. Los PDF, los documentos de Word y otros se encuentran por su nombre, no por el texto que contienen; para que los agentes busquen dentro de ellos, añádelos al [conocimiento](/guide/projects#shared-knowledge-documents-every-session-can-search).

## Ejecutar un cuaderno de Jupyter

Un cuaderno (`.ipynb`) se abre como cuaderno: sus celdas, cada una con su salida. La barra de arriba incluye el botón del kernel, **Ejecutar todas las celdas**, **Interrumpir (I, I)**, **Reiniciar el kernel (0, 0)**, **Borrar todas las salidas**, **Ver el archivo del cuaderno (JSON)**, **Descargar**, **Preguntar** (consulta [Pregunta a un agente sobre el archivo](#ask-an-agent-about-the-file)) y **Guardar**. En un teléfono, los menos usados están en **Más**: **Reiniciar el kernel**, **Reiniciar y ejecutar todo**, **Borrar todas las salidas**, **Ver el archivo (JSON)** y **Descargar**.

![Un cuaderno: sus celdas con sus salidas, y la barra superior con el botón del kernel, los botones de ejecución y Guardar](images/files-git-notebook.webp)

Crea uno con **Nueva** → **Nuevo cuaderno** en una carpeta (consulta [Crear un archivo o una carpeta](/guide/files-git#make-a-file-or-folder)), o pídeselo a un agente: escribe el cuaderno, lo ejecuta desde el principio para que las salidas ya estén ahí, prepara un entorno donde ejecutarlo si ninguno sirve, y te lo entrega como una tarjeta que lo abre aquí.

### Elegir dónde se ejecuta el código

El botón del kernel (un punto y un nombre, o “No kernel”) abre **Ejecutar este cuaderno con**: los entornos de Python de esta computadora. Muestra:

- los entornos virtuales llamados `.venv`, `venv` o `env` en la carpeta del cuaderno o en las carpetas superiores;
- los entornos de conda;
- el Python del sistema;
- los kernels de Jupyter registrados aquí (también de otros lenguajes).

Cada uno muestra su versión, y el que pide el cuaderno (o un entorno virtual a su lado) aparece marcado como **sugerido**.

- Un entorno marcado como “needs ipykernel” tiene un botón **Instalar**: ejecuta `pip install ipykernel` en ese entorno, después de que lo confirmes, y no cambia nada más en él.
- Si ejecutas una celda sin kernel, se inicia uno en el entorno sugerido. Si falla, se abre la lista para que elijas otro.
- Con un kernel en marcha, el menú del botón muestra su estado (Starting, Idle, Running, Restarting o Stopped), cuándo se inició, y **Interrumpir**, **Reiniciar** y **Apagar**. Si eliges otro entorno, antes te pregunta, porque se pierden las variables del kernel en marcha.

Los kernels siguen en marcha después de cerrar el cuaderno y también si reinicias la app: vuelve a abrirlo y encontrarás las salidas de lo que se ejecutó mientras tanto. Apaga uno desde su menú, o desde la página de [Sistema](/system), donde aparecen los kernels en ejecución.

### Escribir y ejecutar celdas

Una celda es de tipo **Código**, **Texto** (Markdown) o **Sin formato**. Haz clic en una celda de código para editarla, o doble clic en una celda de texto. Mientras se ejecuta, una celda muestra `[*]` y un temporizador; después, su número de ejecución, `[3]`.

- Si pasas el puntero sobre una celda de código, un botón de ejecución ocupa el lugar de su número (“Run (Shift+Enter)”: ejecuta la celda y pasa a la siguiente; mientras la celda se ejecuta, interrumpe el kernel).
  - Sus herramientas aparecen en la esquina: **Editar** (celdas de texto), el tipo de celda, **Subir**, **Bajar**, **Agregar una celda abajo**, **Eliminar la celda** y **Más para esta celda** (⋯, el menú de la celda, más abajo).
  - En un teléfono, toca una celda: sus herramientas aparecen encima, incluido **Ejecutar**.
- En una computadora, si pasas el puntero entre dos celdas aparecen **+ Code** y **+ Text**. Los mismos dos botones están debajo de la última celda.
- **El menú de la celda**: haz clic derecho en una celda (o en su ⋯ de la esquina, que es como se abre en un teléfono). Incluye:
  - **Ejecutar esta celda**, **Ejecutar todas las de arriba**, **Ejecutar esta y las de abajo** y **Ejecutar todas las de abajo** (solo se ejecutan las celdas de código);
  - **Cortar**, **Copiar**, **Pegar abajo**, **Pegar arriba**, **Duplicar**, **Dividir en el cursor** (mientras editas la celda, con el cursor donde debe dividirse) y **Combinar con la celda siguiente**;
  - **Agregar una celda arriba** y **debajo**, **Subir** y **abajo**, **Tipo de celda**, **Borrar la salida**, **Plegar la salida** o **Mostrar la salida**, y **Eliminar la celda**;
  - cada una con su tecla.
  - Las celdas cortadas, copiadas y duplicadas conservan sus salidas; se puede pegar en otro cuaderno mientras la app esté abierta. Dividir o combinar borra las salidas de las celdas que resultan.
- **Varias celdas a la vez**: Shift+↑ / Shift+↓ (o Shift+clic) selecciona las celdas entre donde empezaste y donde estás, y se muestran sombreadas; el menú, **Copiar**, **Cortar**, **Duplicar**, **Fusionar** y D, D funcionan entonces con todas ellas. Esc las suelta.
- **Plegar una salida**: las flechas pequeñas junto al número de una celda (o **Plegar la salida** en su menú) ocultan su salida detrás de “Output hidden”; haz clic ahí para mostrarla de nuevo. Se guarda en el archivo del cuaderno (como hace Jupyter), así que sigue plegada cuando lo abras otra vez.
- Cuando el código pide una entrada (el `input()` de Python), aparece un campo debajo de la celda: “Type, then Enter”. Las contraseñas permanecen ocultas.
- Mientras editas código, Tab después de un nombre pide sugerencias de autocompletado al kernel en marcha.

Las salidas muestran texto, errores en color, imágenes y gráficos, tablas, HTML (en un marco aislado), Markdown y fórmulas. “Interactive widgets do not run here”, y la salida de JavaScript tampoco. Las barras de progreso se muestran tal como quedaron por última vez, y el texto que una celda imprime poco a poco se muestra como un solo bloque, como en Jupyter.

### Teclas

Mientras editas una celda:

- Shift+Enter: ejecutarla e ir a la siguiente celda (una nueva después de la última).
- Ctrl+Enter (⌘Enter en una Mac): ejecutarla y quedarte en ella.
- Alt+Enter: ejecutarla y agregar una celda debajo.
- Ctrl+Shift+Enter: ejecutarla junto con las celdas de abajo.
- Ctrl+Shift+- (⌘⇧-): dividir la celda en el cursor.
- Esc: dejar de editar.

Cuando no estás editando ninguna celda:

- Enter: editar la celda seleccionada. ↑ / ↓ (o K / J): moverte entre celdas. Shift+↑ / ↓: seleccionar varias.
- A / B: agregar una celda arriba / abajo. D, D: eliminar la celda (o las celdas seleccionadas). Z: recuperar las últimas celdas eliminadas; púlsala otra vez para recuperar las anteriores.
- C / X: copiar / cortar la celda (o las celdas seleccionadas). V / Shift+V: pegar abajo / arriba. Shift+M: combinar la celda con la siguiente (o las celdas seleccionadas juntas). Ctrl+Shift+Enter: ejecutar esta celda y las de abajo.
- M, Y, R: convertir la celda en Texto, Código o Sin formato.
- I, I: interrumpir el kernel. 0, 0: reiniciarlo.

**Más** (⋯) en la barra de arriba del cuaderno incluye **Ejecutar todas las celdas**, **Ejecutar todas las de arriba**, **Ejecutar esta y las de abajo** y **Ejecutar todas las de abajo** (estas tres últimas para la celda seleccionada), **Reiniciar el kernel**, **Reiniciar y ejecutar todo**, **Borrar todas las salidas**, **Contorno** y **Atajos de teclado**.

**Contorno** muestra los encabezados de las celdas de texto (las líneas que empiezan con #) en una lista junto a las celdas (una hoja en un teléfono): haz clic en uno para ir a su celda. **Atajos de teclado** muestra todas las teclas.

Una celda que se ejecuta mientras el kernel aún está iniciando espera a que esté listo y se ejecuta entonces.

Ctrl+S (⌘S en una Mac) guarda. Como con otros archivos, si el cuaderno cambia en el disco mientras tienes cambios sin guardar, aparece una barra que ofrece **Recargar (descartar lo mío)** o **Sobrescribir con lo mío**. **Ver el archivo del cuaderno (JSON)** muestra el archivo como texto en el editor; **Abrir como cuaderno** vuelve atrás.

## Ver tus repositorios en la página de Git

Abre **Git** en la barra de iconos o ve a [Git](/git). Pulsa el nombre del repositorio en la barra lateral para ver tus repositorios, empezando por los que usaste más recientemente.

- aquellos en los que trabajaron tus sesiones (la carpeta de una sesión, o un archivo que editó una sesión; los lugares temporales como `/tmp` se dejan fuera);
- los que añadiste tú.

Escribe un nombre o una carpeta en el campo de búsqueda para filtrar la lista.

![La lista de repositorios, cada uno con su rama y marcas de cambios y de commits por enviar, y el nombre, la rama y las pestañas del repositorio abierto](images/files-git-repos.webp)

La primera vez que abres la página de Git, un recorrido breve, pensado para quienes empiezan con Git, te muestra cómo funciona. Aparece mientras los consejos estén activados, después del recorrido de bienvenida.

Una tarjeta explica con palabras sencillas qué es Git (puntos de guardado para una carpeta: commits, en un repositorio); después se ilumina cada parte de la página, una por una, con su propia tarjeta: tus repositorios, **Cambios**, **Commit**, mantener una copia en línea (**Push** y **Pull**), **Historial**, **Ramas**, y que puedes simplemente pedírselo a un agente.

Avanza con **Siguiente** y **Atrás**; **Hecho** lo termina, y **Omitir** o Esc lo cierran antes. **Muéstrame cómo funciona** (el botón de la brújula, junto al botón de actualizar) lo inicia de nuevo cuando quieras.

Cada repositorio muestra su nombre y su rama, y pequeñas marcas cuando hay algo por hacer:

- **● 3**: tres archivos cambiados que todavía no tienen commit.
- **↑ 2**: dos commits por enviar. **↓ 1**: un commit por traer.
- **Haciendo merge** o **Haciendo rebase**: un merge se detuvo en archivos que entran en conflicto (consulta [Cuando un merge se detiene por conflictos](/guide/files-git#when-a-merge-stops-on-conflicts)).
- A la derecha, hace cuánto se hizo el último commit.

En la parte superior de la página, **Traer los datos del remoto de cada repositorio** (la nube) pregunta a cada remoto qué hay de nuevo, y **Actualizar** vuelve a leer la lista.

Elige un repositorio. El botón bajo su nombre te permite cambiar de rama. La barra lateral muestra el estado de tu rama respecto al remoto, **Sincronizar**, el menú ⋯, los archivos modificados y el mensaje del commit. Todo sigue ahí al pasar de **Cambios** a **Historial**, **Ramas** o **Stashes**.

- En una computadora, se abre el repositorio que usaste por última vez cuando entras a la página.
- En una ventana pequeña o en el teléfono, pulsa la barra con los nombres del repositorio y de la rama para abrir la barra lateral. Elige un archivo para ver sus cambios o cierra la barra lateral para volver.
- En el teléfono, primero elige un repositorio de la lista. La flecha de la barra lateral te devuelve a la lista.

### Añadir un repositorio

**Añadir** en la parte superior de la página ofrece dos maneras:

- **Agregar una carpeta de esta computadora**: escribe o elige la carpeta de un proyecto y haz clic en **Añadir**. Una carpeta dentro de un repositorio añade ese repositorio. Una carpeta que git todavía no controla puede iniciar un repositorio propio: **Iniciar un repositorio aquí** (el `git init` de git).
- **Clonar desde un enlace**: pega la dirección de un repositorio en GitHub, GitLab u otro servidor git (`https://…`, `ssh://…` o `git@host:owner/project`).
  - **Dónde se guarda** sugiere una carpeta propia (en `~/code` si tienes una); no debe existir todavía, o debe estar vacía.
  - **Clonar** muestra cuánto lleva; puedes cerrar el diálogo y sigue. El repositorio se abre cuando termina.

Lo que añades se queda en la lista hasta que lo quites: ⋯ → **Quitar de la lista**. Su carpeta se queda tal como está.

## Sincronizar con el remoto

El remoto es el lugar donde se comparte el repositorio, como GitHub. La línea debajo de la rama indica cómo está la tuya: “2 to push · 1 to pull · fetched 5m ago”, **Al día**, **Aún no está en el remoto** o **Sin remoto**.

![Sincronizar con su flecha para el commit por enviar, y el menú del botón ⋯: Fetch, Pull, Push, Abrir una terminal aquí, Remotos y Enviar etiquetas](images/files-git-sync.webp)

**Sincronizar** hace lo necesario con un clic: pregunta al remoto qué hay de nuevo, trae esos commits y luego envía los tuyos. Sus flechas muestran cuántos van en cada dirección (**Sincronizar ↑2 ↓1**). Una rama que el remoto todavía no tiene muestra **Publicar rama** en su lugar: la sube allí y mantiene ambas en sincronía desde entonces.

Cuando tu rama y la del remoto han avanzado las dos, Sincronizar todavía no cambia nada y te pregunta cómo juntarlas:

- **Poner mis commits encima**: tus commits van después de los del remoto, como si los hubieras hecho más tarde, así que el historial queda en una sola línea recta (git lo llama rebase).
- **Fusionar**: un commit de merge une las dos líneas; cada commit queda como estaba.

Después Sincronizar envía los tuyos. Si ambos lados cambiaron las mismas líneas, se detiene para que las resuelvas (consulta [Cuando un merge se detiene por conflictos](/guide/files-git#when-a-merge-stops-on-conflicts)). Si tus cambios sin commit afectan a archivos que cambiaron en el remoto, te lo dice: haz commit de ellos o ponlos aparte en un stash primero.

```mermaid
flowchart TD
  A[Hacer clic en Sincronizar] --> B[Preguntar al remoto qué hay de nuevo]
  B --> C{¿Avanzaron los dos lados?}
  C -- No --> D[Traer los commits nuevos]
  C -- Sí --> E[Preguntar cómo juntarlos]
  E --> F[Poner mis commits encima o Fusionar]
  D --> G{¿Se cambiaron las mismas líneas en ambos lados?}
  F --> G
  G -- Sí --> H[Detenerse para que resuelvas los archivos]
  G -- No --> I[Enviar tus commits]
```

El menú ⋯ tiene los pasos uno a uno, y el resto:

- **Fetch** pregunta al remoto qué hay de nuevo sin cambiar nada aquí. **Pull** lo trae (cuando ambos lados avanzaron, hace la misma pregunta). **Push** envía tus commits.
- **Abrir una terminal aquí**, **Mostrar en Archivos**, **Mostrar en Finder**, **Mostrar en el Explorador de archivos** o **Mostrar en la carpeta** (en la app de escritorio) y **Copiar ruta**.
- **Remotos**: los remotos del repositorio y sus direcciones. Un repositorio sin ninguno dice **Sin remoto · Añade uno**: pega una dirección y haz clic en **Añadir remoto** (se llama origin), luego **Publicar rama**.
- **Enviar etiquetas**, cuando el repositorio tiene etiquetas.

Cuando algo no sale bien, un cuadro rojo explica qué pasó, en palabras sencillas cuando puede, con **Lo que dijo git** para el mensaje del propio git.

El git de la app nunca pide una contraseña: enviar y traer usan las claves SSH de esta computadora o las credenciales de git guardadas, y avisa cuando estas no funcionan sin un aviso de contraseña.

## Hacer commit de los cambios

**Cambios** muestra todos los archivos modificados desde el último commit, con las letras que usa la página Archivos (consulta [Qué significan las letras junto a los archivos](/guide/files-git#what-the-letters-beside-files-mean)), su nombre en negrita seguido de su carpeta, y las líneas añadidas y eliminadas.

![La pestaña Cambios: cada archivo modificado con su letra y las líneas añadidas y eliminadas, la casilla que lo incluye en el commit, y debajo el resumen, la descripción, Escribir mensaje, Commit y Commit y push](images/files-git-commit.webp)

Las flechas bajo las diferencias te permiten pasar de un archivo a otro. Haz clic en un archivo para ver sus cambios junto a la lista (en un teléfono, en una página aparte). Donde hay espacio, **Unificada** y **Lado a lado** muestran las líneas antiguas y nuevas una debajo de otra o una junto a otra.

Al principio se seleccionan todos los archivos modificados. Los dos grupos muestran qué archivos entrarán en el próximo commit y cuáles quedarán fuera. Marca o desmarca la casilla de un archivo, usa el botón sobre sus diferencias o cambia la selección de todo el grupo. Hasta que hagas el commit, la selección no modifica el índice de Git.

- **Descartar esta parte**, en la parte superior de cada parte de los cambios de un archivo, devuelve solo esas líneas a como estaban en el último commit (después de una pregunta).
- El menú ⋯ de un archivo:
  - **Abrir el archivo**, **Mostrar en Archivos**, **Mostrar en Finder**, **Mostrar en el Explorador de archivos** o **Mostrar en la carpeta** (en la app de escritorio).
  - **Descartar los cambios** (para un archivo nuevo, **Eliminar el archivo nuevo**; ambos preguntan antes y no se pueden deshacer).
  - **Ignorarlo** (un archivo nuevo) o **Dejar de rastrear e ignorar** (un archivo que git conserva: el próximo commit lo saca del repositorio, y sigue en esta computadora). Ambos lo añaden a `.gitignore`.
- El icono de caja junto al mensaje del commit aparta todos los cambios en un stash (consulta [Apartar cambios con un stash](/guide/files-git#put-changes-aside-with-a-stash)).

Para hacer un commit, en la parte inferior de la lista:

1. Escribe un resumen del cambio y, si hace falta, una descripción. O haz clic en **Escribir mensaje**: el [modelo auxiliar](/settings?s=models&find=Helper%20model) lee los cambios que marcaste y redacta ambos, con el estilo de los últimos commits del repositorio.
2. Haz clic en **Commit**, o en **Commit y push** para enviarlo al remoto de inmediato (eso publica la rama si el remoto aún no la tiene). Ctrl+Enter también hace el commit.

Solo entran los archivos marcados, aunque otros estuvieran preparados en otro lugar.

**Enmendar el último commit** aparece mientras ningún remoto tenga todavía el último commit: márcalo para modificar ese commit en lugar de crear uno nuevo. Su mensaje se rellena para que lo edites, los archivos que marques se unen a él, y los botones pasan a ser **Enmendar** y **Enmendar y hacer push**.

Cuando todo está confirmado, Cambios dice **Nada que confirmar** y muestra el último commit: haz clic en él para abrirlo en Historial.

## Cuando un merge se detiene por conflictos

Cuando ambos lados cambiaron las mismas líneas (una sincronización que trae commits, fusionar una rama, revertir un commit), git se detiene a medias, y el repositorio lo indica debajo de sus pestañas: “Merging origin/main into main stopped: 1 file clashes”. Los archivos en conflicto aparecen ahí y están marcados con **C** en Cambios; haz clic en uno para verlo.

En cada uno de esos archivos, git ha puesto ambas versiones entre marcadores: `<<<<<<<` y la tuya, `=======`, y luego la otra hasta `>>>>>>>`. Abre el archivo, deja lo que deba quedarse y elimina los marcadores. Un archivo aparece como resuelto, con una marca de verificación, cuando ya no quedan marcadores. Después:

- **Pedir a un agente que los resuelva** abre la página de inicio con un prompt para este repositorio: un agente resuelve los archivos, comprueba que siguen funcionando y te cuenta qué eligió. No empieza nada hasta que lo envíes.
- **Continuar**, cuando todos los archivos estén resueltos, termina lo que se había detenido (el commit del merge, o el resto de tus commits puestos encima).
- **Detener el merge** (o **Dejar de ponerlos encima**, **Detener la reversión**) lo deja todo como estaba antes de empezar, después de una pregunta. Lo que cambiaste para resolver los archivos se pierde.

Hasta entonces, la sincronización y el cuadro de commit esperan: Continuar hace el commit.

## Explorar el historial

**Historial** muestra los commits, del más reciente al más antiguo, con un grafo a la izquierda de cómo se dividen y se unen las ramas: cada línea es una rama y cada punto un commit; un anillo es un commit que el remoto todavía no tiene. Las etiquetas muestran las ramas (las tuyas con contorno), las ramas del remoto (con una nube) y las etiquetas de cada commit, y luego su mensaje, quién lo hizo y cuándo.

![La pestaña Historial con todas las ramas: el grafo a la izquierda, etiquetas de ramas y tags, y un commit abierto al lado con su mensaje, autor, hash y los archivos que cambió](images/files-git-history.webp)

- **Esta rama** muestra el historial que llevó a la rama en la que estás; **Todas las ramas** muestra el de todas, también el del remoto.
- **Buscar un commit** encuentra commits por palabras de su mensaje, el nombre o la dirección de su autor, o su hash.
- **Encontrar qué lo rompió**, el botón que está al lado, hace que un agente encuentre el commit que rompió algo (consulta [Encontrar qué lo rompió](#find-what-broke-it)).
- **Cargar más**, al final, muestra commits más antiguos.

Haz clic en un commit para abrirlo junto a la lista (en un teléfono, en una página aparte): su mensaje completo, autor, fecha y hash (haz clic en el hash para copiarlo), las ramas y etiquetas que tiene, y los archivos que cambió, cada uno con su diff. Un merge indica qué commits unió.

- **Explicar** abre la página de inicio con un prompt que pide a un agente que explique el commit con palabras sencillas.
- **Deshacer este commit** aparece en el último commit mientras ningún remoto lo tenga: el commit desaparece, y lo que cambió vuelve a Cambios, listo para hacer commit otra vez.
- El menú ⋯ también tiene:
  - **Copiar hash**.
  - **Encontrar qué lo rompió** (desde este commit, como el último en que funcionaba).
  - **Nueva rama desde aquí** (una rama que empieza en este commit; cambias a ella).
  - **Etiquetar este commit** (un nombre como `v1.2.0` y, si quieres, un mensaje; **Enviar etiquetas** en el menú ⋯ del repositorio envía las etiquetas al remoto).
  - **Revertir este commit**: un commit nuevo que deshace lo que cambió este, después de una pregunta. El commit en sí permanece en el historial.

### Encontrar qué lo rompió

Cuando algo funcionaba en una versión anterior y ahora está roto, abre el commit en el que funcionaba por última vez y elige **Encontrar qué lo rompió** en su menú ⋯, o selecciona el botón **Encontrar qué lo rompió** junto a **Buscar un commit**. Su formulario pregunta:

- **Funcionaba en**: ese commit (por su etiqueta si la tiene), o si no la última etiqueta; sirve cualquier etiqueta, rama o commit, y el commit que representa aparece debajo.
- **Roto en**: `HEAD` para empezar.
- **Qué está roto**, con tus palabras, y **Cómo comprobarlo (opcional)**: un comando que falla mientras esté roto.
- **Se ejecuta por**: el agente que lo hace.

**Inicio** abre una nueva sesión en un worktree del repositorio, para que tu propia copia quede como está. Su agente escribe una comprobación, la prueba en ambos extremos, ejecuta git bisect para encontrar el primer commit en el que se rompió, y explica qué de ese commit lo rompió y por qué, con una corrección que sugerir. Consulta [Encontrar qué lo rompió](/guide/engineering#find-what-broke-it).

## Trabajar con ramas

Haz clic en el nombre de la rama, bajo el del repositorio, para cambiar: primero van las ramas de aquí, de la más reciente a la más antigua, con ↑↓ respecto a su rama en el remoto, y luego las que están **Solo en el remoto**. Escribe para buscar una; un nombre que aún no es una rama ofrece **Nueva rama “…” desde aquí**.

Si hay cambios sin confirmar, la app pregunta antes: los cambios te acompañan, y si chocan con esa rama, git se niega y no cambia nada. Una rama que solo está en el remoto se convierte en una rama local que la sigue.

![La pestaña Ramas: la rama en la que estás, las otras ramas con sus marcas y un botón Cambiar, y las ramas del remoto en Solo en el remoto](images/files-git-branches.webp)

**Ramas** muestra primero la rama en la que estás y luego las demás, cada una con su último commit y marcas: **fusionada** (su trabajo ya está en tu rama), **solo aquí** (no está en el remoto), **ya no está en el remoto**, y ↑↓ respecto a su rama en el remoto. **Nueva rama** crea una desde donde estás y cambia a ella. Cada rama tiene **Cambiar** y un menú ⋯:

- **Merge into** *tu rama*: su trabajo se une al tuyo. Si ambas cambiaron las mismas líneas, el merge se detiene para que las resuelvas.
- **Comparar con** *tu rama*: los commits que cada una tiene y la otra no. Haz clic en uno para abrirlo.
- **Publicar** pone en el remoto una rama que solo está aquí.
- **Cambiar nombre**: su rama en el remoto conserva su nombre.
- **Eliminar**: una rama fusionada se elimina de inmediato, porque no se pierde nada. Si no está fusionada, la pregunta enumera los commits que ninguna otra rama tiene, y **Eliminar de todos modos** la elimina junto con ellos.

Plegadas bajo **Solo en el remoto** están las ramas del remoto que no existen aquí: **Cambiar a** crea una aquí que la sigue, y cambia a ella.

## Apartar cambios con un stash

Un stash aparta tus cambios sin confirmar, para que puedas trabajar en otra cosa y recuperarlos más tarde. **Hacer stash de los cambios** (en la pestaña **Stashes**, o con el icono de caja en la parte superior de Cambios) pregunta qué son los cambios y si quieres **Incluir también los archivos nuevos**; después los archivos vuelven a como estaban en el último commit.

![La pestaña Stashes: un stash con su mensaje, rama y hora, y lo que contiene, con Aplicar y quitar, Postularse y la papelera](images/files-git-stash.webp)

**Stashes** los muestra con su mensaje, la rama en la que se hicieron, cuándo y cuántos archivos tienen. Haz clic en uno para ver lo que contiene, archivo por archivo:

- **Aplicar y quitar** recupera los cambios y quita el stash de la lista.
- **Postularse** los recupera y conserva el stash.
- La papelera lo descarta, después de una pregunta. No se puede deshacer.

Si los cambios chocan con lo que contienen ahora los archivos, los archivos en conflicto se marcan con **C** en Cambios: resuélvelos como después de un merge y haz commit.

## Abrir un pull request desde una sesión

Un pull request pide a las personas que se encargan de un repositorio que incorporen los cambios de una rama. Puedes abrir uno en GitHub o Gitea directamente desde la sesión que hizo los cambios.

Qué necesita:

- Una cuenta de GitHub o Gitea en [Configuración → App → Source control](/settings?s=scm) para el servidor donde está el repositorio (consulta [Añadir una cuenta de GitHub o Gitea](/guide/devices#add-a-github-or-gitea-account)).
- Que la carpeta de la sesión esté en un repositorio git con un remoto, en una rama propia. Una sesión que trabaja en la propia rama principal no puede abrir uno: empieza la sesión en un worktree (una copia separada del repositorio en una rama nueva), o cambia antes a una rama nueva.

Para abrir uno:

1. En el menú de la sesión (⋯), elige **Carpeta y código** → **Abrir un pull request**.
2. El diálogo muestra la rama y adónde va (`my-branch → main on owner/repo`), cuántos commits y archivos contiene, y si la rama está enviada (“the branch is pushed when you open it” si no).
3. Si hay cambios sin confirmar, marca **Commit the … uncommitted changes first, with the title as the message** para incluirlos. Si no, quedan fuera. (Viene marcada cuando la rama aún no tiene commits.)
4. Escribe un título y una descripción (Markdown), o haz clic en **Escríbelo por mí**: el [modelo auxiliar](/settings?s=models&find=Helper%20model) lee los commits, los cambios y la tarea que se dio a la sesión, y escribe ambos. Necesita al menos un commit.
5. Marca **Borrador** para abrirlo como borrador. (Gitea marca un borrador con “WIP:” antes del título.)
6. Haz clic en **Abrir pull request**. La app envía la rama, abre el pull request, lo vincula a la sesión y lo abre en una pestaña nueva.

Si la rama ya tiene un pull request abierto, el diálogo lo indica y ofrece **Vincularlo a esta sesión**. Para vincular cualquier otro, haz clic en **Vincular un pull request que ya existe…**, pega su dirección y haz clic en **Enlace**.

### Seguir un pull request

Una vez vinculado, el número del pull request aparece junto a la sesión en la barra lateral y en el encabezado de la sesión, con un icono de su estado (abierto, borrador, fusionado o cerrado) y un punto para sus comprobaciones (las pruebas que el servidor ejecuta sobre él: en curso, superadas o fallidas). La app lo revisa cada pocos minutos y te avisa cuando se fusiona o terminan sus comprobaciones.

Haz clic en el número del encabezado (o en **Pull request #12** en el menú de la sesión → **Carpeta y código**) para abrir su diálogo:

- **Open on GitHub** (o Gitea).
- **Revisar los cambios**: la página de revisión, más abajo.
- **Comprobar ahora**: pide de inmediato su estado y sus comprobaciones.
- **Desvincular**: lo quita de la sesión (el pull request en sí permanece).

## Revisar lo que cambia una rama

La página de revisión muestra todo lo que cambia la rama de una sesión desde que salió de su rama base, confirmado o no, incluidos los archivos nuevos. Ábrela desde el menú de la sesión (⋯) → **Carpeta y código** → **Revisar los cambios**, desde el diálogo de un pull request, o desde el diálogo de un worktree (**Revisar sus cambios**).

En la parte superior: “Review:” y el título de la sesión, la rama y su base, cuántos archivos y cuántos están “not committed”, un enlace al pull request si lo hay, y **Sesión** para volver.

Cada archivo modificado muestra su letra de estado (A añadido, M modificado, D eliminado, R renombrado), su ruta, una etiqueta “not committed” cuando corresponde, las líneas añadidas y eliminadas, y sus cambios debajo.

- Marca **Visto** en un archivo que ya leíste: se pliega y cuenta para “… of … viewed”. La marca dura hasta que el archivo vuelve a cambiar, y se conserva en este navegador.
- En una pantalla ancha, una lista de los archivos queda a la izquierda con una barra de progreso: haz clic en un archivo para saltar a él.
- **Guíame**: el [modelo auxiliar](/settings?s=models&find=Helper%20model) lee los cambios y escribe un breve resumen, un orden fácil de seguir (primero la idea central, luego lo que la usa, y por último las pruebas y la documentación) y una nota sobre cada archivo con lo que cambió y en qué fijarse con atención.
  - Después, **Orden guiado** y **Por ruta** alternan entre ese orden y los archivos por nombre.
  - La guía se conserva para exactamente estos cambios, así que está ahí la próxima vez hasta que la rama cambie.
- **Volver a cargar** vuelve a leer los cambios.

Los archivos nuevos que git aún no rastrea se muestran cuando son archivos de texto pequeños. Los archivos binarios dicen “A binary file: no text changes to show.”

## Usar la terminal

Haz clic en **Sistema** y luego en **Terminal**, o ve a [Terminal](/terminal): shells reales en esta computadora. Si no hay ninguna abierta, se inicia una en tu carpeta de inicio.

![La página Terminal con dos pestañas de shell y la salida de comandos de Git en la pestaña seleccionada](images/files-git-terminal.webp)

Las pestañas de terminal y sus nombres siguen disponibles aunque tu equipo no use una configuración regional UTF-8.

- Cada terminal es una pestaña, con el nombre de su carpeta y del programa que se ejecuta en ella. **Nueva terminal** (+) abre otra, también en tu carpeta de inicio.
- Cuando vuelves a una pestaña, el shell conserva su carpeta de trabajo, el historial de comandos, la salida y el comando que dejaste a medio escribir. Si tienes muchas pestañas abiertas, desplázate por la barra de pestañas. **Nueva terminal** siempre queda a la vista.
- Para cambiar el nombre de una pestaña, haz doble clic en ella o pon el foco en la pestaña y presiona F2. Presiona Enter para guardar el nombre o Escape para cancelar.
- Con el foco en una pestaña, usa las flechas izquierda y derecha para cambiar de pestaña, Inicio (Home) o Fin (End) para ir a la primera o la última y Supr (Delete) para cerrarla.
- ✕ cierra una terminal. Si aún hay un programa en ejecución, la app te pregunta antes, porque cerrarla termina el shell y todo lo que ejecuta.
- Los enlaces de la salida se abren en una pestaña nueva. Un enlace largo que un programa partió en varias filas, como un enlace para iniciar sesión, se abre completo desde cualquiera de sus filas, y se copia completo cuando lo seleccionas entero.

Las terminales se ejecutan en el servidor tmux privado de la app, así que siguen funcionando cuando sales de la página, la recargas o cierras el navegador, y también al reiniciar la app: vuelve y las encontrarás como las dejaste.

Las rutas largas de la carpeta de datos también conservan una dirección privada del terminal, para volver a conectar las shells tras reiniciar el servidor. Una copia de la carpeta de datos tiene su propio servidor de terminales.

Para abrir una en otra carpeta, empieza desde ahí: en la página Archivos, el menú de una carpeta o **Más** (⋯) para la carpeta en la que estás (**Abrir una terminal aquí**), el editor (**Terminal en esta carpeta**), un repositorio en la página Git (**Abrir una terminal aquí**) y el menú de la sesión → **Carpeta y código** → **Abrir una terminal aquí**.

### El panel de la terminal

En una computadora, `` Ctrl+` `` (también en Mac) muestra u oculta un panel de terminal en la parte inferior de cualquier página, con las mismas terminales que la página Terminal. Arrastra su borde superior para hacerlo más alto o más bajo, y haz clic en **Ocultar panel** para cerrarlo. La opción **Mostrar u ocultar el panel de la terminal** del cuadro de búsqueda hace lo mismo.

Las terminales abiertas desde otras páginas aparecen en este panel. Una que la app abre para que inicies sesión en algo (un servidor MCP, por ejemplo) hace el panel más alto hasta que lo arrastres u ocultes.

### Sugerencias en gris

Mientras un shell espera un comando, lo más probable del resto de lo que escribes aparece en gris después del cursor:

- → o Fin toma todo; Ctrl+→ (o Alt+→) toma la palabra siguiente.
- Las sugerencias vienen de comandos que escribiste antes (primero los ejecutados en la misma carpeta, y los recientes y frecuentes antes que los antiguos), del historial de tu propio shell y de comandos que los agentes ejecutaron hace poco.

Ctrl+Espacio (también en Mac), o **Sugerencias** en la barra de pestañas, abre una lista con más opciones:

- comandos anteriores que empiezan con lo que escribiste;
- lo que encaja con la palabra que estás escribiendo: comandos y ramas de git, los scripts del proyecto (`npm run …`), objetivos de make, hosts SSH, carpetas y archivos;
- cuando has escrito unas pocas letras, **Escribir un comando para "…"**, al final.

↑ y ↓ eligen, Intro o un clic pone el comando en la línea, y Esc cierra la lista. Nada se ejecuta nunca por sí solo: tú sigues pulsando Intro en el shell.

Las sugerencias funcionan solo en el prompt de un shell, no dentro de un programa como un editor o Python. Los comandos que empiezan con un espacio, y los que parecen contener una contraseña o una clave, no se recuerdan. Desactiva el texto en gris en [Configuración → App → General → Sugerencias de la terminal](/settings?s=general&find=Terminal%20suggestions); la lista de Ctrl+Espacio funciona de las dos maneras.

### Pedir un comando con palabras

Escribe lo que quieres con palabras sencillas en el prompt, como `buscar los archivos más grandes aquí`, pulsa Ctrl+Espacio y elige **Escribir un comando para "buscar los archivos más grandes aquí"**. El [modelo auxiliar](/settings?s=models&find=Helper%20model) escribe hasta tres comandos que encajan con tu shell y tu carpeta, cada uno con una breve nota sobre lo que hace. Elige uno para ponerlo en la línea, léelo y pulsa Intro tú mismo para ejecutarlo.

### En un teléfono

La página Terminal añade una fila de teclas que los teléfonos no tienen: **Ctrl** y **Alt** (se aplican a la siguiente tecla que escribas), **Sugerencias**, ^C, ^D, ^Z, ^L, ^R, Esc, Tab, las flechas, `|`, `/`, `-`, `~`, Inicio y Fin. En un teléfono no hay panel inferior: las terminales abiertas desde otras páginas se abren en la página Terminal.

## Ver un servidor de desarrollo con Vista previa

Cuando tú o un agente ejecutan aquí el servidor de desarrollo de una app web (`npm run dev`, un servidor de Python), Vista previa lo muestra, en esta computadora o en cualquier otro dispositivo que llegue a la app. Haz clic en **Sistema** y luego en **Vista previa**, o ve a [Vista previa](/preview).

![Vista previa: las apps web que se ejecutan en esta computadora a la izquierda, y una de ellas mostrada en vivo a la derecha, con la barra de direcciones, los tamaños de pantalla y el botón de marcar encima](images/files-git-preview.webp)

A la izquierda, **Apps web** enumera los servidores de esta computadora que responden con una página web: cada uno con el nombre de su proyecto (el de su paquete o, si no, el de su carpeta), su puerto, el título de la página, lo que lo sirve cuando la app puede saberlo (Vite, Next.js, Python…) y su carpeta.

**Otros servidores**, plegado, enumera el resto: APIs, bases de datos y similares. **Otro puerto** abre uno que no aparece en la lista. La lista se actualiza cada 5 segundos; el botón de actualizar la lee al instante.

Haz clic en una app web para mostrarla a la derecha. En una computadora, la primera se muestra de inmediato; en un teléfono ocupa toda la pantalla, con **Todos los servidores** para volver. Encima:

- **Atrás**, **Adelante** y **Volver a cargar**, y la barra de direcciones con el puerto y la ruta de la página. Sigue los enlaces en los que haces clic dentro de la app; escribe otra ruta y pulsa Intro para ir a ella.
- **Computadora**, **Tablet** y **Teléfono**: la app con el ancho de esa pantalla (el de un teléfono es de 390 píxeles), reducida para que quepa.
- **Marcar** (el botón del lápiz): elige partes de la página, dibuja recuadros, flechas y líneas a mano alzada, y escribe una nota junto a cada una.
  - **Enviar al agente** empieza una sesión en la carpeta de la app con una imagen de la página con tus marcas, y el selector, las palabras y el HTML de cada parte elegida, y el archivo y la línea de donde viene cuando los source maps del servidor de desarrollo lo indican.
  - Es para una página mostrada en vivo, no como imagen (consulta [Marcar una página](/guide/web#mark-up-a-page)).
- **Más** (⋯): **Abrir en una pestaña propia**, **Preguntar a un agente sobre esta pantalla** (la página de inicio se abre con una imagen de la pantalla adjunta, preparada para trabajar en la carpeta de la app, y "Sobre esta pantalla de …" para que lo completes), **Guardar una imagen**, y **Mostrar como imagen** o **Mostrar en vivo**.

### En vivo o como imágenes

Vista previa muestra un servidor de desarrollo en vivo a través del puerto de vista previa de la app (8791, salvo que tu instalación haya fijado otro), que mantiene el servidor de desarrollo separado de la app: tu inicio de sesión nunca llega a él, y la recarga en caliente funciona. Un navegador previsualiza un servidor a la vez: al mostrar otro, el puerto de vista previa pasa a ese.

Cuando tu navegador no puede llegar al puerto de vista previa (por ejemplo, si accedes a la app a través de un túnel o un proxy con un solo nombre de host), la página se abre en cambio en un navegador de esta computadora, con el tamaño que elegiste, y se transmite en vivo a Vista previa: haz clic, escribe, desplázate y pega en ella como en cualquier página, y la recarga en caliente también se ve ahí.

- En un teléfono, toca y arrastra; **Escribir** bajo la página abre el teclado, junto a teclas que los teléfonos no tienen (Tab, Intro, Esc, las flechas).
- La página llega solo a ese servidor de desarrollo, no a los otros servidores de esta computadora.
- Al volver a Vista previa la encuentras donde la dejaste; tras 15 minutos sin que nadie la mire se cierra, y se abre de nuevo cuando vuelves.
- **Guardar una imagen** y **Preguntar a un agente sobre esta pantalla** toman la página tal como está en pantalla.

```mermaid
flowchart TD
  A[Elige una app web en Vista previa] --> B{¿Tu navegador llega al puerto de vista previa?}
  B -- Sí --> C[El servidor de desarrollo se muestra en vivo y la recarga en caliente funciona]
  B -- No --> D[Un navegador de esta computadora te transmite la página en vivo]
```

Para tener la página misma en tu navegador en lugar de transmitida:

- detrás de Cloudflare (un Cloudflare Tunnel, o un nombre que Cloudflare enruta a Hydor por https), no hace falta configurar nada: Vista previa muestra la página misma en tu nombre de Hydor en el puerto 8443, que Cloudflare también lleva a Hydor.
  - `PREVIEW_CF_PORT` elige otro de los puertos que Cloudflare lleva (2053, 2083, 2087 y 2096), y `0` lo desactiva.
- en la misma red, o por una VPN como Tailscale o WireGuard, abre la app en la dirección propia de esta computadora: el puerto funciona directamente;
- detrás de un túnel o un proxy, dale al puerto de vista previa un nombre de host propio (preview.example.com → localhost:8791) e inicia la app con `PREVIEW_ORIGIN` definido con él.

**Mostrar como imagen** en **Más** (⋯) muestra en cambio imágenes fijas tomadas en esta computadora; **Volver a cargar** toma entonces una nueva.

La transmisión y las imágenes necesitan un Chromium en esta computadora: el que usa el navegador ([Configuración → Capacidades → Navegador](/settings?s=browser) puede descargar uno). "Las vistas previas están desactivadas" significa que la app se inició con `PREVIEW_PORT=0`. Vista previa existe solo para la máquina en la que abriste la app, no para otras máquinas a las que cambies.

## Revisar los cambios de un agente en una app web

Cuando un agente cambia el aspecto o el funcionamiento de una app web (un sitio o una app con servidor de desarrollo, o archivos HTML), te muestra capturas de pantalla para revisar: antes de su primer cambio, una imagen de cada pantalla que va a cambiar, y cuando termina, las mismas pantallas otra vez. Primero inicia el servidor de desarrollo de la app si no se está ejecutando.

Un agente que tiene capturas de pantalla como archivos (las tomó con un script, en otro navegador, o se las dieron) las muestra del mismo modo, en una sola tarjeta en lugar de imágenes pegadas en su respuesta. Eso no necesita Chromium en esta computadora, y también funciona en una [sesión confidencial](/guide/sessions#keep-a-session-confidential).

- Las capturas de una respuesta se muestran juntas, en una tarjeta de imágenes pequeñas, una por cada pantalla.
  - El agente puede agrupar las pantallas bajo títulos propios ("Añadir un servidor", "Configuración").
  - Una tarjeta **Antes** muestra las pantallas como eran; en una tarjeta **Antes y después**, el par de una pantalla se marca **Antes → después**, con su antes y su después divididos por la mitad.
- Las otras versiones de una pantalla son parte de su imagen, no imágenes aparte:
  - Un signo de teléfono marca una pantalla que el agente tomó también con el tamaño de un teléfono, y un signo de sol y luna una que tomó también en los temas oscuro y claro (cuando solo algunas pantallas tienen ambos).
  - Cuando una respuesta tiene más pantallas de las que caben en una fila, la tarjeta muestra la primera fila con **Mostrar todo** debajo (**Mostrar menos** las pliega de nuevo).
- Haz clic en una imagen para revisarla: en una pantalla ancha se abre junto a la conversación, como las páginas; en una ventana más estrecha o en un teléfono, sobre la app. Las flechas de su parte superior van a las otras pantallas de la respuesta. Si el agente escribió una nota sobre la pantalla, aparece arriba.
- Los botones de computadora y teléfono cambian entre los tamaños, y los botones de luna y sol entre los temas oscuro y claro, cuando el agente tomó ambos. **Verlas en grande** abre las imágenes sobre la app.
- Cuando el agente dio una imagen anterior de una pantalla, su antes y su después se muestran uno sobre otro: arrastra el control deslizante (o pulsa ← y →) para pasar de uno a otro, o elige **Lado a lado**.
- Elige **Marcar** para dibujar sobre la imagen **Después** con el tamaño y el tema seleccionados, o sobre la única imagen disponible. Para marcar la imagen **Antes**, ábrela primero con **Verlas en grande**.
  - Dibuja a mano alzada, añade flechas o recuadros o deshaz una marca. En el teléfono, pellizca para cambiar el zoom y arrastra con dos dedos para desplazarte.
  - Toca un número para editar su nota o **General** para comentar toda la imagen. **Añadir al mensaje** coloca una copia marcada y tus comentarios en el borrador. Revísalo antes de enviarlo. El original no cambia.
- **Todo bien** y **Cambiar algo** ponen una línea sobre la pantalla en el cuadro de mensaje, para que la termines y la envíes.
- En una pantalla ancha, el después de una pantalla se abre por sí solo junto a la conversación cuando llega.
- Una imagen posterior sin una anterior se muestra sola, con "No hay imagen anterior con la que comparar"; al agente se le indica que tome primero la anterior la próxima vez.

También puedes pedir una captura de pantalla en cualquier momento: "muéstrame la página de configuración en un teléfono", o "en el tema oscuro" (un sitio que sigue el modo claro u oscuro de tu computadora se muestra en el que indiques, y en el claro en caso contrario).

Una página que un agente creó para la conversación o guardó en un proyecto (una maqueta, un informe) se captura tal como la app la muestra, en el tema oscuro salvo que se pida el claro, para que el agente vea lo que no se leería bien antes que tú.

Las imágenes que la app toma de una app web las toma en esta computadora un Chromium ([Configuración → Capacidades → Navegador](/settings?s=browser)); las que un agente muestra a partir de archivos se copian en la app. De cualquier modo se conservan con su sesión, así que permanecen después de que el agente ordene sus propios archivos: desaparecen cuando se elimina la sesión, y las más antiguas se van primero al pasar de 500 MB en total.

## Vigilar esta computadora en Monitor

Haz clic en **Sistema** y luego en **Monitor**, o ve a [Monitor](/system/monitor). Arriba verás el nombre de la computadora y cuánto tiempo lleva encendida. Si la ventana es ancha, también verás el sistema operativo.

![Monitor con lecturas en tiempo real, seis secciones y gráficos de CPU, memoria, red y almacenamiento](images/files-git-monitor.webp)

Los gráficos pequeños muestran los últimos dos minutos. Haz clic en un valor para ver los detalles.

- **CPU** muestra el uso del procesador y los promedios de carga. **Memoria** indica la cantidad de RAM en uso y la capacidad total.
- **GPU × n** muestra el uso promedio y la memoria gráfica en uso cuando hay GPU de NVIDIA.
- **Red** muestra cuántos datos se reciben y envían por segundo. **Almacenamiento** indica cuántos se leen y escriben por segundo.

Usa la barra debajo de las lecturas para cambiar entre las seis secciones. La barra sigue visible al desplazarte.

- **Gráficos** se abre primero. Muestra la actividad de la CPU, la memoria, la red y el almacenamiento. Puedes consultar la carga de cada núcleo, la temperatura de la CPU cuando esté disponible, la RAM en uso y disponible, la caché, los búferes y el espacio de intercambio. Elige **Detalles** en el gráfico de red o almacenamiento para ver más información.
- **Sesiones** muestra en Linux y Mac cuántos programas ejecuta cada sesión activa y cuánta CPU y memoria usan. Las sesiones que más memoria usan aparecen primero. Haz clic en el nombre de una sesión para abrirla.
  - Haz clic en los límites de la parte superior para cambiarlos, aunque no haya sesiones activas ([Limitar cada sesión](/guide/app#limit-each-session)).
- En **Procesos**, elige **CPU** o **Memoria** para ver los 12 programas que más consumen ese recurso. Si **GPU** está disponible, elige esa opción para ordenar por uso de memoria gráfica (VRAM).
  - Busca por nombre del proceso, comando, usuario o ID del proceso (PID). La búsqueda abarca todas estas listas a la vez y ordena los resultados según el recurso elegido.
  - Haz clic en el nombre de un proceso para ver el comando, el PID y el usuario. Vuelve a hacer clic para ocultar los detalles. También puedes pasar el puntero por una fila para ver el comando.
- **Red** muestra la evolución de las velocidades de descarga y subida y las velocidades actuales de cada interfaz de red.
- **Almacenamiento** muestra cómo cambian las velocidades de lectura y escritura y, para cada disco, el sistema de archivos, la capacidad y el espacio ocupado y libre.
- **Hardware** muestra el modelo del procesador, el número de hilos, el sistema operativo, el kernel y la memoria gráfica cuando está disponible.
  - **Sensores** muestra las temperaturas, incluidas las de las GPU. Los valores de 85 °C o más aparecen en rojo.
  - Cada **GPU** tiene un gráfico de uso, datos de memoria y consumo eléctrico con sus respectivos límites, temperatura, velocidad del ventilador, estado de rendimiento y frecuencia de reloj.

En **Gráficos** y **Sesiones** también verás los **Kernels de cuadernos** en ejecución, con su entorno, estado y uso de memoria. Haz clic en el nombre de un cuaderno para abrirlo. En la app de escritorio, usa **Mostrar en Finder**, **Mostrar en el Explorador de archivos** o **Mostrar en la carpeta** para localizarlo. Elige **Apagar** para detener un kernel.

Mientras la página esté abierta, los gráficos se actualizan cada 2 segundos y muestran hasta 10 minutos de historial.

## Pregunta a un agente

- “Compara los dos archivos que adjunté y enumera los cambios sin modificar ninguno de los dos.”
- "En el archivo que tengo abierto, añade sobre cada función un comentario que explique lo que hace."
- "Comparte mi carpeta ~/Documents/Thesis con cualquiera que tenga el enlace, solo para ver, durante una semana."
- "¿Quién tiene acceso al archivo notes.md que tengo abierto?"
- "Copia los PDF de ~/Downloads de esta semana en mi proyecto Impuestos 2026."
- "Mueve el seguimiento de lecturas de mi proyecto Tesis a su carpeta de notas."
- "¿Cómo leo un PDF página por página?"
- "Rellena ~/Downloads/rental-application.pdf con mis datos y pídeme lo que no sepas."
- "Resume mis resaltados y notas de ~/Papers/sparse-retrieval.pdf, con el número de página del PDF para cada punto."
- "¿Cuáles de mis notas sobre el artículo que tengo abierto contradicen lo que dice el artículo?"
- "Guarda mis notas sobre ~/Papers/attention.pdf en mi proyecto Tesis."
- "Resalta en verde cada oración de ~/Papers/sparse-retrieval.pdf que presente un resultado, con una nota que indique de qué experimento proviene."
- "Une los PDF de ~/Documents/Scans en un solo archivo, con la portada primero, y endereza las páginas que están de lado."
- "¿Qué archivos de ~/code/shop mencionan el proceso de pago y qué hace cada uno con él?"
- "Añade una columna a ~/Documents/people.csv con la proporción de cada persona sobre el total."
- "¿Cuántos pedidos de ~/data/orders.parquet no tienen descuento y qué tienen en común?"
- "Revisa ~/data/events.jsonl y dime por qué subieron los errores el viernes."
- "Crea un cuaderno en ~/code/ml que entrene un clasificador de imágenes pequeño, ejecútalo y prepara un entorno en el que yo pueda ejecutarlo."
- "Abre un pull request para la rama de esta sesión, con un título y una descripción escritos a partir de los commits."
- "Vincula https://github.com/acme/site/pull/42 a esta sesión."
- "¿Ya pasaron las comprobaciones del pull request de esta sesión?"
- "Escribe una guía de lectura de lo que cambia esta rama."
- "Resuelve los conflictos de fusión en ~/code/shop-api: conserva lo que quiso decir cada lado y luego dime qué elegiste."
- "¿Cómo reviso cada cambio de ~/code/shop-api y dejo los archivos de prueba fuera del próximo commit?"
- "La búsqueda se volvió lenta después de v2.3 en ~/code/shop-api: encuentra el commit que la hizo lenta."
- "¿Qué servidores de desarrollo se están ejecutando ahora mismo en esta computadora?"
- "Haz más grande el botón de la página de pago y muéstrame el antes y el después en un teléfono, con el tema oscuro."
- "Ejecuta las pruebas de Playwright que toman capturas de pantalla de cada página y luego muéstramelas bajo un encabezado para cada parte de la app, con las del teléfono junto a las de la computadora."
- "¿Cómo veo qué sesión usa más memoria? ¿Cómo busco un proceso por su PID en Monitor?"
- “¿Cómo dibujo en esta captura y te envío los cambios?”

Los paneles de Navegador y Archivos se abren sin deslizarse cuando la app está oculta, para estar listos cuando vuelvas. Tu opción de movimiento sigue aplicándose en primer plano.

- ¿Por qué el panel Preguntar aparece sin animación cuando vuelvo a la app?
