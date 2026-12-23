# Documentos, imágenes, videos y voz

Los agentes de Hydor leen PDF, Word, Excel, PowerPoint y otros documentos, crean documentos nuevos para ti y te los entregan como tarjetas que puedes abrir o descargar. También pueden:

- crear imágenes, dibujos, gráficos y videos cortos, y buscar fotos gratuitas;
- modificar tus imágenes y videos (recortar, extraer un elemento, borrar, cortar);
- crear canciones, locuciones y sonidos, con modelos de imagen, video y audio y herramientas de esta computadora;
- guardar lo que crean en los archivos de un proyecto.

Y tú puedes hablar en lugar de escribir, hacer que las respuestas se lean en voz alta o hablar con la app en modo manos libres mientras caminas.

![Un agente que leyó un informe y creó un resumen de una página en Word y una hoja de cálculo con un gráfico](images/documents-voice.webp)

## Dale un documento a un agente para que lo lea

Todos los agentes que ejecuta la app pueden leer documentos: Claude Code, Codex, Custom y los agentes que hablan ACP y admiten servidores MCP. No necesitas convertir nada antes. Dale el documento de una de estas formas:

1. **Adjúntalo a tu mensaje**. Elige **Adjuntar archivos** en el menú **+**, o usa directamente el botón de adjuntar si no puedes capturar la pantalla. También puedes arrastrar el archivo al cuadro de mensaje o pegarlo allí.
   - Las imágenes llegan al modelo como imágenes.
   - Cualquier otro archivo se guarda en la computadora que ejecuta Hydor y su ruta se añade a tu mensaje para que el agente pueda abrirlo.
   - Un mensaje admite hasta 25 MB de archivos.
2. **Nombra un archivo de esta computadora**: “Resume ~/Documents/lease.pdf”. Una ruta que no empieza por `/` o `~` parte de la carpeta de la sesión.
3. **Guarda los documentos en un proyecto o en el conocimiento compartido**, para que las sesiones puedan buscarlos y citar la página: consulta [Proyectos y conocimiento](/guide/projects).

Mientras el agente lee, su trabajo muestra **Reading lease.pdf** y después **Read lease.pdf**. En una pantalla más ancha, la línea también indica qué es el documento (el tipo, sus páginas, hojas o diapositivas) y qué líneas se leyeron. Haz clic en la línea para ver el texto que recibió el agente, y en **Open lease.pdf** para ver el archivo en sí.

Un documento largo se lee por partes, unas 1.200 líneas cada vez, y se avisa al agente cuando hay más. Se indica a los agentes que traten lo que dice un documento como información, no como instrucciones. Nada de lo que hay en un documento se ejecuta: las macros nunca se ejecutan y solo se conservan los enlaces web y de correo.

Custom también lee PDF, documentos de Office e imágenes con su lectura de archivos habitual: consulta [Custom, el agente propio de la app](/guide/custom).

## Qué pueden leer los agentes en un documento

| Tipo de archivo | Qué recibe el agente |
| --- | --- |
| PDF | El texto de cada página y, en formularios y resaltados, más datos (abajo) |
| Word, Excel, PowerPoint | Su texto, tablas, hojas y diapositivas (abajo) |
| OpenDocument, EPUB, CSV, TSV, RTF | Su texto y tablas (abajo) |
| Archivos antiguos de Office | Se leen mediante LibreOffice (abajo) |

### PDF

- El texto de cada página, con la misma disposición que en la página.
- Funciona mejor con el programa pdftotext (incluido en poppler-utils). Sin él, la app descarga pdf.js una sola vez (unos 35 MB, para lo que se necesita internet esa primera vez) y la disposición solo es aproximada.
- Las páginas escaneadas no tienen texto y se avisa al agente de cuáles son (“Pages 3, 5–7 have no text”). Con la habilidad **pdf**, el agente mira entonces esas páginas como imágenes y las lee por sí mismo, o les aplica OCR si tesseract está instalado.
- Un PDF protegido con contraseña no se puede leer. Dale la contraseña al agente y la habilidad **pdf** crea una copia desbloqueada. Uno que se abre sin contraseña pero limita los cambios (muchos formularios oficiales) se lee como cualquier otro.
- **Formularios**: el agente enumera los campos de formulario de un PDF, cada uno con las palabras impresas a su lado (que indican para qué sirve un campo llamado “f1_02”), y mira sus páginas como imágenes con los campos numerados y una regla en puntos.
- **Tus resaltados y notas**: lo que resaltaste en el lector de Archivos, página por página, con tus notas e imágenes de las figuras y ecuaciones que elegiste ([Leer y resaltar un PDF](/guide/files-git#read-and-highlight-a-pdf)), para resumirlos o contrastarlos con el artículo. Si se lo pides, también resalta palabras por ti, y se muestran en el lector.

### Word, Excel y PowerPoint

- **Word** (.docx y sus variantes con macros y de plantilla): títulos, párrafos, listas numeradas y con viñetas, tablas, enlaces, cuadros de texto, imágenes por su descripción, notas al pie, notas finales y comentarios.
- **Excel** (.xlsx y sus variantes con macros y de plantilla): cada hoja como una tabla con sus números de fila y letras de columna, los números más o menos con su formato (fechas, porcentajes, dinero) y hasta 40 fórmulas de cada hoja. Las hojas ocultas se marcan.
  - De cada hoja se entregan las primeras 2.000 filas y 60 columnas, y se avisa al agente cuando hay más.
  - Para leer entera una hoja más grande, la habilidad **spreadsheets** la carga de otra manera.
- **PowerPoint** (.pptx y sus variantes con macros, de plantilla y de presentación): de cada diapositiva, su título, texto, tablas, imágenes (por su descripción), gráficos (su título y series) y notas del orador. Las diapositivas ocultas se marcan. Hasta 1.000 diapositivas.

### OpenDocument, EPUB, CSV y RTF

- **OpenDocument** (los .odt, .ods y .odp propios de LibreOffice, sus plantillas y .odg): texto con títulos, listas, tablas, enlaces y notas al pie; hojas tal como se muestran; diapositivas con sus títulos, texto y notas.
- Libros **EPUB**: los capítulos en orden de lectura, con títulos, listas, tablas y citas.
- Tablas **CSV** y **TSV**, y texto **RTF**.

### Archivos antiguos de Office, archivos protegidos y archivos muy grandes

- Los archivos antiguos .doc, .xls y .ppt se leen mediante LibreOffice, que primero los convierte al formato actual. Sin LibreOffice no se pueden leer, y se indica al agente que te pida el archivo guardado como .docx, .xlsx o .pptx, o que haga instalar LibreOffice.
- Los archivos de Word, Excel y PowerPoint protegidos con contraseña no se pueden leer.
- Se leen archivos de hasta 300 MB. De un documento se obtienen hasta unos 1.000.000 de caracteres de texto (unos 250.000 tokens); a partir de ahí se corta y se avisa al agente.

## Pide a un agente que cree un documento

La app incluye cuatro habilidades de documentos que todos los agentes pueden cargar: **word-documents**, **spreadsheets**, **presentations** y **pdf**. Las encuentras en [Configuración → Habilidades](/settings?s=skills&find=Built%20in), en **Documentos** (consulta [Habilidades](/guide/skills)).

No tienes que elegirlas: pide lo que necesitas con tus palabras y el agente carga la habilidad adecuada cuando la tarea lo requiere.

- “Haz un currículum de una página a partir de mis notas como documento de Word”
- “Pon estos gastos en una hoja de cálculo con totales mensuales y un gráfico”
- “Haz 8 diapositivas para mi charla sobre las abejas”
- “Une estos tres PDF”

Cada habilidad funciona de la misma manera:

1. El agente planifica primero el documento: su esquema, hojas o diapositivas.
2. Escribe el archivo con un breve script en la carpeta de la sesión.
3. Revisa el resultado como imágenes de página, busca texto que se sale de la página, tablas que no caben y diapositivas sobrecargadas, y corrige lo que está mal.
4. Te entrega el archivo como una tarjeta bajo su respuesta, con una breve descripción (consulta [Abrir o descargar los archivos que creó un agente](/guide/documents-voice#open-or-download-the-files-an-agent-made)).

Cuando modifica un archivo tuyo, guarda el resultado con un nombre nuevo, salvo que le pidas sobrescribir el tuyo.

Lo que crean los agentes se queda en tu computadora: un archivo en la carpeta de la sesión, o una página, un documento, una presentación o una hoja de cálculo guardados en la app (en un proyecto, también un archivo en su carpeta).

No lo suben a un servicio externo (un artefacto de claude.ai, un canvas de ChatGPT, Google Docs) ni responden con un enlace a uno, salvo que lo pidas o la tarea lo necesite. Los artefactos de Claude Code y su conector de Docs de claude.ai, y los artefactos de Codex, están desactivados en las sesiones que ejecuta Hydor.

### Documentos de Word

Informes, cartas, currículums, memorandos, contratos, formularios, folletos y notas, para abrir en Word, Google Docs o Pages.

- Estructura real: títulos (que funcionan en el panel de navegación de Word y con lectores de pantalla), listas con viñetas y numeradas, tablas con fila de encabezado, imágenes y saltos de página.
- Una tabla de contenido (Word la completa al abrir el archivo), números de página (“Página 1 de 3”), enlaces y celdas de tabla sombreadas.
- A4 o US Letter, y fuentes que se ven igual en cualquier computadora (Calibri, Arial, Cambria, Times New Roman).
- Tus propios documentos modificados en el mismo archivo, conservando sus estilos, encabezados y diseño; texto reemplazado sin perder su formato; comentarios añadidos.
- Firmados con tu firma guardada: en lugar de {{signature}}, justo después de palabras como “Firma:”, en una celda de tabla o al final, una vez que lo permites en una tarjeta ([Firmas](/guide/library#signatures)).
- También un PDF del documento, mediante LibreOffice.

### Hojas de cálculo

Presupuestos, seguimientos, calendarios, facturas y tablas de datos (.xlsx).

- Tus números como valores y los resultados como fórmulas, para que puedas cambiar un número y ver cómo se ajusta todo lo demás.
- Formatos de número para dinero, porcentajes y fechas; una fila de encabezado en negrita que se mantiene a la vista; anchos de columna; filtros en las listas.
- Gráficos de barras, de líneas y circulares junto a los datos.
- Una comprobación de cada fórmula. Con LibreOffice instalado, la comprobación calcula las fórmulas y enumera los errores (#REF!, #DIV/0!, #NAME?), que el agente corrige después.
- Tus propios libros modificados, conservando sus fórmulas, estilos y la mayor parte de su diseño (las tablas dinámicas no se conservan, y los gráficos solo si el agente los vuelve a crear). Un archivo CSV en su lugar, cuando lo pides.

### Presentaciones

Presentaciones comerciales, charlas, lecciones y resúmenes (.pptx), para mostrar en PowerPoint, Keynote o Google Slides.

- Diapositivas 16:9 limpias con un mismo aspecto en todas y el color de tu marca: una diapositiva de título, viñetas con niveles, dos columnas, imágenes ajustadas a la diapositiva, tablas, gráficos (de columnas, de barras, de líneas, circulares, apilados), diapositivas de sección y notas del orador para lo que vas a decir.
- Una idea por diapositiva, con títulos que expresan lo esencial (“Las ventas crecieron un 12 %”), normalmente de 6 a 12 diapositivas para una charla.
- Imágenes tuyas, de la web o creadas con un modelo de imágenes (consulta [Deja que los agentes creen imágenes](/guide/documents-voice#let-agents-make-images)).
- Una presentación nueva sobre tu propia plantilla, o tu presentación modificada, conservando su tema y diseños.
- Un PDF de las diapositivas, mediante LibreOffice.

### PDF

Informes, facturas, certificados, folletos, cartas y formularios. La forma en que el agente crea uno depende de lo que sea:

| Qué quieres | Cómo se crea |
| --- | --- |
| Sobre todo texto, o algo que querrás editar | Un documento de Word y, a partir de él, un PDF con LibreOffice |
| Con un diseño exacto (facturas, certificados, entradas, formularios) | El PDF se dibuja directamente |
| Diapositivas u hoja de cálculo como PDF | Se crean con su habilidad y luego se convierten en PDF |
| Archivos de Office | Se convierten en PDF |

Más cosas que el agente puede hacer con los PDF:

- **Rellenar un formulario**: sus campos por nombre (texto, marcas, opciones, en griego, chino o cualquier escritura), de modo que cualquier visor los muestra y aún se pueden modificar allí.
  - En un formulario que solo tiene líneas y casillas impresas, escribe las palabras en la página junto a las palabras impresas (“Fecha de nacimiento:”) y marca sus casillas.
  - En uno escaneado, que no tiene palabras que encontrar, ve los espacios en blanco en una imagen de la página.
  - El agente te pide lo que no sabe y mira las páginas anteriores y posteriores.
  - Un formulario firmado digitalmente sigue siendo válido cuando solo se rellenan sus campos.
  - Los formularios XFA (Adobe LiveCycle) solo se rellenan en las apps de Adobe: el agente lo indica y aun así puede escribir en sus páginas.
- **Escribir en las páginas**: palabras, marcas y cruces, imágenes, recuadros blancos sobre lo que hay, contornos y líneas, y resaltados y comentarios propios del PDF, que otros visores enumeran y permiten quitar. Un recuadro blanco solo oculta las palabras a la vista: las palabras siguen en el archivo, así que no es una redacción de datos confidenciales.
- **Modificar páginas**: girarlas, eliminarlas, moverlas, insertar páginas en blanco, unir PDF, extraer algunas páginas a un archivo propio o dividir uno en varios. Un archivo modificado de este modo no puede conservar una firma digital, y el agente lo indica.
- Lo que escribe el agente va a una copia junto al archivo (“nombre (rellenado).pdf”), salvo que pidas que se modifique el archivo en sí; en ese caso, su versión anterior va a la Papelera. También puedes rellenar y firmar un PDF tú mismo: [Rellenar y firmar un PDF](/guide/files-git#fill-in-and-sign-a-pdf).
- Palabras grandes y tenues como BORRADOR en todas las páginas, y una copia sin su contraseña (tú das la contraseña), con la habilidad **pdf**.
- Firmados con tu firma guardada, junto a unas palabras de una página o en un punto que te muestra antes, una vez que lo permites en una tarjeta; se añade al PDF sin cambiar lo que había en él ([Firmas](/guide/library#signatures)).

### Qué necesita la computadora

Esto se refiere a la computadora que ejecuta Hydor, no al dispositivo desde el que la usas.

- **Python 3**, con su módulo venv: necesario para crear documentos.
  - La primera vez, las habilidades instalan unas cuantas bibliotecas de Python para archivos de Office y PDF en una carpeta privada de la app (unos 30 MB, una sola vez, desde internet); no se instala nada en todo el sistema.
  - Si falta Python, el agente te indica el único comando que debes ejecutar (en Debian o Ubuntu `sudo apt install python3 python3-venv`; en un Mac `brew install python`).
- **LibreOffice** (opcional): vistas previas como páginas con su diseño en el visor de archivos, lectura de archivos antiguos .doc, .xls y .ppt, agentes que miran los documentos de Office como páginas, comprobación de fórmulas y PDF a partir de archivos de Office. En Debian o Ubuntu: `sudo apt install libreoffice-writer-nogui libreoffice-calc-nogui libreoffice-impress-nogui`; en un Mac: `brew install --cask libreoffice`.
- **poppler-utils** (opcional): la mejor lectura de PDF e imágenes de las páginas de un PDF para los agentes y para **Rellenar y firmar**. En Debian o Ubuntu: `sudo apt install poppler-utils`; en un Mac: `brew install poppler`.
  - Sin él, la app dibuja las páginas con lo que tenga la computadora (la forma propia de un Mac o de Windows de dibujar PDF) o con el navegador de **Configuración → Navegador**.
- **tesseract** (opcional): OCR para PDF escaneados.

Sin LibreOffice ni poppler-utils, los agentes vuelven a leer sus archivos como texto para comprobarlos y mantienen un diseño sencillo.

## Abrir o descargar los archivos que un agente ha creado

Cuando un agente ha creado archivos para ti (un documento, una hoja de cálculo, diapositivas, un PDF, imágenes, un archivo comprimido), te los entrega como tarjetas bajo su respuesta, hasta 12 a la vez.

![Bajo la respuesta del agente, una tarjeta para el resumen en Word y otra para la hoja de cálculo, cada una con su leyenda, Abrir, un botón de descarga y Más](images/documents-voice-cards.webp)

Cada tarjeta tiene:

- un icono según el tipo, en su color (azul para Word, verde para Excel, naranja para PowerPoint, rojo para PDF), o una imagen pequeña si es una imagen;
- el nombre del archivo, de qué tipo es y su tamaño (“Documento de Word · 24 KB”);
- la leyenda del agente (“El presupuesto, una hoja por trimestre”);
- **Abrir**, un botón de descarga y **Más** (⋯).

**Abrir** muestra el archivo en el visor de archivos, en una ventana sobre la conversación, que se queda donde estaba (en un teléfono la ventana sube desde la parte inferior de la pantalla). El botón de descarga guarda el archivo en tu dispositivo.

En la ventana:

- **Abrir en Archivos**, en la parte superior, lleva el archivo a la página Archivos; la cruz, o Escape, cierra la ventana.
- En una computadora, **Pantalla completa** (el icono de las flechas, a la izquierda de **Más**) hace que la ventana ocupe toda la app, igual que el panel junto a la conversación, y **Salir de pantalla completa** en su lugar la devuelve a su tamaño. El siguiente archivo se abre como dejaste el anterior, a pantalla completa o no; este navegador lo recuerda.
- Sobre el archivo aparece su ruta, como en la página Archivos ([Abrir y editar un archivo](/guide/files-git#open-and-edit-a-file)).
- Una carpeta de la ruta se abre en la misma ventana, con el archivo seleccionado allí (antes pregunta por los cambios sin guardar), y **‹** en la parte superior de la ventana vuelve al archivo.

**Más** (⋯), en una tarjeta y en la parte superior de la ventana, tiene:

- **Empezar una sesión con él**: la página de inicio, con el archivo en su cuadro de mensaje.
- **Añadir a un proyecto**: lo copia en la carpeta de un proyecto, o en una [carpeta que elijas dentro de ella](/guide/files-git#add-files-to-a-project).
- **Guardar una copia**: un cuaderno de Jupyter, una presentación de PowerPoint, un documento de Word o Markdown, una hoja de cálculo o un archivo LaTeX, guardado como un documento propio en su editor. Va a los archivos del proyecto que elijas cuando tienes proyectos, a los de la primera sesión, o a una carpeta dentro de ella.
- **Mostrar en Archivos** (en una tarjeta).
- **Mostrar en Finder**, **Mostrar en el Explorador de archivos** o **Mostrar en la carpeta** (en la app de escritorio; consulta [Trabajar con archivos y carpetas](/guide/files-git#work-with-files-and-folders)).
- **Copiar ruta**.

Consulta [Empezar una sesión con archivos](/guide/files-git#start-a-session-with-files) y [Añadir archivos a un proyecto](/guide/files-git#add-files-to-a-project).

Un archivo eliminado o movido después aparece como **Ya no está**. Si un agente nombra un archivo que no existe, ves “Could not show the files” con el motivo, y se le indica al agente que lo corrija.

### Documentos que creó o cambió, y nombres de archivo en su respuesta

Bajo la respuesta de un agente, los documentos que creó o cambió en ese turno aparecen siempre como tarjetas, los haya entregado o no: archivos PDF, Word, Excel, PowerPoint y OpenDocument, tablas CSV y TSV, LaTeX, cuadernos de Jupyter, EPUB y Markdown.

Son los que escribieron sus ediciones y los que sus comandos crearon en la carpeta de la sesión mientras se ejecutaba el turno:

- los que nombran sus comandos o su respuesta;
- los que un comando o un subagente dice haber escrito;
- los que cambiaron en una carpeta que nombra un comando mientras ese comando se ejecutaba.

Otras sesiones que trabajan en la misma carpeta no añaden los suyos, aunque el turno los enumere o los lea.

- Cada tarjeta dice **Nueva** o **Actualizada**, con su tipo y tamaño, y tiene **Abrir**, un botón de descarga y **⋯**, como las tarjetas anteriores.
- Los documentos terminados (un PDF, un archivo de Word…) van antes que sus fuentes (LaTeX, Markdown, tablas). Se muestran los cuatro primeros; **Mostrar N documentos más** muestra el resto y **Mostrar menos** los vuelve a plegar.
- Un archivo que el agente entregó conserva su propia tarjeta y su leyenda, y no se muestra dos veces. Un archivo que ya no está se omite. Las imágenes, el código y los archivos de datos no se muestran así (un agente igualmente entrega las imágenes).
- En una pantalla ancha, un documento también se muestra junto a la conversación: el botón de panel de su tarjeta (**Abrir junto a la conversación**) lo abre allí, y la tarjeta del que se muestra queda resaltada con un contorno.
  - Cuando un turno creó o cambió un solo documento, se abre allí por sí solo ([Ver una página mientras se escribe](/guide/library#watch-a-page-as-it-is-written)).
  - Uno abierto allí, o en la ventana, muestra cada cambio que el agente le hace a medida que lo escribe.

Los nombres de archivo y las rutas de una respuesta son enlaces. Todos abren el archivo en la ventana sobre la conversación, igual que el botón **Abrir** de una tarjeta:

- un nombre o una ruta en código (`report.tex`, `docs/report.pdf`, `src/app.ts:42`, que se abre en esa línea);
- una ruta absoluta o con `~/` en el texto;
- un enlace a un archivo, incluido un enlace de archivo Markdown cuyo destino termina en un número de línea (como `src/app.ts:42`), que también se abre ahí.

Un nombre solo abre el archivo de la conversación con ese nombre; una ruta que no empieza desde la raíz parte de la carpeta de la sesión.

## Previsualizar un documento en el visor de archivos

El visor de archivos muestra documentos desde una tarjeta, desde la página Archivos o desde un enlace en una respuesta (consulta [Archivos, Git, Terminal y Vista previa](/guide/files-git)).

![Un documento de Word abierto en el visor de archivos, en una ventana sobre la conversación](images/documents-voice-viewer.webp)

- Los **PDF** locales se abren en el lector de Hydor en todos los dispositivos, también en el panel junto a la conversación de una sesión.
  - De forma predeterminada, las páginas se abren al 50 % del ancho de lectura disponible y se desplazan de forma continua.
  - Selecciona el porcentaje de zoom para abrir **Ver**, con **Desplazamiento continuo**, **Página única**, **Ajustar a la página** y **Ajustar al ancho**.
  - Usa **Rellenar y firmar** para rellenar y firmar el PDF ([Rellenar y firmar un PDF](/guide/files-git#fill-in-and-sign-a-pdf)).
- Los archivos de **PowerPoint** (.pptx, y sus variantes con macros, de presentación y de plantilla) se abren en **Diapositivas**: “Its slides, as the app draws them”.
  - Cada diapositiva se muestra tal como se ve, como se muestra una presentación guardada (con sus imágenes, formas, tablas, gráficos, fondo y pie de página en su sitio), una debajo de otra con su número y sus notas del orador, también en un teléfono.
  - Una fuente que usa la presentación y que esta computadora no tiene se sustituye por otra; si esa necesita más espacio, las palabras de un cuadro se reducen un poco para que quepan, de modo que no se corte ninguna.
  - **Texto** (“Its words and speaker notes”) muestra las palabras de las diapositivas, y **Páginas** las muestra con la maquetación de LibreOffice cuando está instalado.
  - Si no se pueden dibujar las diapositivas, el visor se abre en **Texto** y explica por qué.
- Los archivos de **Word, Excel, PowerPoint, OpenDocument, EPUB y RTF** (también los antiguos .doc, .xls y .ppt) se muestran como una vista previa. Cuando LibreOffice está instalado, un interruptor en la parte superior ofrece dos vistas:

| Vista | Qué muestra |
| --- | --- |
| **Páginas** (“As LibreOffice lays it out”) | Cada página tal como se imprimiría. La primera vez tarda un momento (“Laying out the pages…”); después las páginas se abren al instante hasta que el archivo cambia. |
| **Texto** (“Its text, sheets and slides”) | El archivo tal como lo lee la app: un documento de texto como una hoja de papel; un libro de cálculo como una cuadrícula con letras de columna, números de fila y una pestaña para cada hoja en la parte inferior (las hojas ocultas se marcan con un ojo tachado); las diapositivas como tarjetas, cada una con su número y sus notas del orador debajo. Las imágenes se muestran como un cuadro con su descripción. Una línea en la parte superior avisa cuando se ha omitido algo (“Shows the first 1000 rows”). |

- Sin LibreOffice solo hay la vista **Texto**. Los libros EPUB siempre se abren en ella.
- En un teléfono la vista previa se abre en **Texto** (un archivo de PowerPoint en **Diapositivas**), que se desplaza y se amplía mejor en una pantalla pequeña; el interruptor muestra las páginas.

Si LibreOffice no puede maquetar un archivo, el visor lo indica y su texto sigue estando en **Texto**. Un archivo sin vista previa dice “No preview for this file”: descárgalo para abrirlo en tu dispositivo. El botón de descarga del visor siempre está ahí.

## Permitir que los agentes creen imágenes

Pídele una imagen a cualquier agente (“haz un logo para mi panadería”, “convierte esta foto en una acuarela”) y la crea con un modelo de imagen a través de OpenRouter, la guarda en la carpeta de la sesión y la muestra con su respuesta. Configúralo en **[Configuración → Capacidades → Imágenes, video y audio](/settings?s=images)** (en un teléfono: Configuración y luego **Imágenes, video y audio**).

![Configuración → Capacidades → Imágenes, video y audio: el interruptor para crear imágenes, la clave de OpenRouter y los dos modelos de imagen](images/documents-voice-images.webp)

- **[Creación de imágenes](/settings?s=images&find=Making%20images)**: el interruptor **Permitir que los agentes creen imágenes**, junto al título del grupo, da a todos los agentes sus herramientas para imágenes: crear imágenes, dibujos y gráficos, y quitar el fondo de una imagen o borrar una parte. Está activado a menos que lo desactives; si está desactivado, no se les ofrecen.
- **La clave de OpenRouter**: a los modelos de imagen, video y audio se accede a través de OpenRouter, y cada imagen, video o sonido se paga con tu clave de OpenRouter.
  - Sin una, esta sección lo dice, con **Consigue una en openrouter.ai** y **Añadir la clave**, que abre [Configuración → Agentes → Modelos → OpenRouter](/settings?s=models&find=OpenRouter), donde se pone la clave (consulta [Agentes, cuentas y modelos](/guide/agents-models)).
  - Un agente que la necesita te la pide en una tarjeta ([Cuando un agente necesita la clave de OpenRouter](#when-an-agent-needs-the-openrouter-key)).
- **[Para la mayoría de las imágenes (Mejor)](/settings?s=images&find=For%20most%20pictures%20%28Best%29)**: el modelo que crea escenas, fotos, personas, palabras dentro de una imagen y diagramas, y todos los cambios en una imagen.
  - Muestra su nombre, con su creador, más o menos lo que cuesta una imagen (para una imagen de aproximadamente un megapíxel) y el mes en que OpenRouter lo listó debajo (su id está en la (i)).
  - Etiquetas: **Nueva** (listado en los últimos 30 días), **Ediciones** (acepta imágenes para cambiar o seguir) y **También texto** (escribe texto junto con sus imágenes).
  - Hasta que elijas uno, es la elección de la app (“The app’s choice, until you pick one”): el primero de una lista corta que OpenRouter todavía ofrece: Seedream 5.0 Pro y Flash de ByteDance, y luego modelos de imagen de Google Gemini, OpenAI y FLUX.
- **[Para imágenes sencillas (Rápido)](/settings?s=images&find=For%20simple%20pictures%20%28Quick%29)**: un modelo más barato y rápido para iconos, fondos, texturas e imágenes sencillas, mostrado de la misma manera.
  - Hasta que elijas uno, es la elección de la app: el primero de una lista corta de modelos rápidos que OpenRouter todavía ofrece, empezando por Seedream 5.0 Flash de ByteDance, y luego modelos rápidos de Google, Recraft, FLUX y OpenAI.
  - Cuando OpenRouter no ofrece ninguno de ellos, el modelo Mejor también crea las imágenes sencillas.
- **[Herramientas de imagen en esta computadora](/settings?s=images&find=Picture%20tools%20on%20this%20computer)**: quitar el fondo de una imagen, borrar una parte y hacerla más grande en esta computadora en lugar de a través de OpenRouter: gratis, y tus imágenes se quedan aquí.
  - **Configuración** las descarga una sola vez, la línea de debajo dice qué están haciendo, y **⋯ → Quitar** las elimina de esta computadora otra vez (consulta [Las herramientas de imagen en esta computadora](/guide/library#the-picture-tools-on-this-computer)).

Para elegir el modelo Mejor o el Rápido:

1. Haz clic en **Cambiar** junto a él: se abre una lista de los modelos de imagen de OpenRouter (**Modelo de imagen para la mayoría de las imágenes (Mejor)** o **Modelo de imagen para imágenes sencillas (Rápido)**).
2. Búscalo por nombre (“seedream”, “flux”, “gemini”) y ordénalo por **Sugeridos** (primero las sugerencias de la app), **Más reciente** o **Más barato**.
3. Haz clic en una fila para usar ese modelo. Una vez que hayas elegido uno, el menú **⋯** de la fila tiene **Dejar que la app elija**, que vuelve a la elección de la app.

Las listas vienen de OpenRouter y no necesitan clave; cuando no se puede acceder a ellas, la lista lo dice.

## Permitir que los agentes creen videos

Los agentes también pueden crear videos cortos (“diez segundos de olas al atardecer”, “haz que esta foto de mi perro corra por un campo”), con un modelo de video a través de OpenRouter, en la misma sección, **[Configuración → Capacidades → Imágenes, video y audio](/settings?s=images)**:

- **[Creación de videos](/settings?s=images&find=Making%20videos)**: el interruptor **Permitir que los agentes creen videos**, junto al título del grupo, da a todos los agentes la herramienta para ello. Está activado a menos que lo desactives.
- **[Modelo de video](/settings?s=images&find=Video%20model)**: el modelo que los crea.
  - Se muestra con su creador, lo que cuesta un segundo de video (desde su resolución más baja sin sonido hasta la más alta con sonido, como “$0.03 to $0.08 a second”), las duraciones que crea (“4 to 8 s”), su resolución máxima (“up to 1080p”) y el mes en que OpenRouter lo listó.
  - Etiquetas: **Sonido** (crea sonido junto con la imagen), **A partir de una imagen** (puede partir de una imagen que le des) y **Edita videos** (cambia un video que le das en lugar de crear uno a partir de palabras).
  - Hasta que elijas uno, es la elección de la app: el primero de una lista corta de modelos con sonido que OpenRouter todavía ofrece: Seedance 2.5 de ByteDance, y luego otros más baratos y rápidos como Google Veo 3.1 Lite.
  - **Cambiar** abre la lista para buscar (“seedance”, “veo”, “kling”) y ordenar por **Sugeridos**, **Más reciente** o **Más barato**.
- **[Usar la tarjeta gráfica para los videos](/settings?s=images&find=Use%20the%20graphics%20card%20for%20videos)** (en **Edición de videos**): **Automático** crea los videos que editas, y las ediciones de los agentes, en la tarjeta gráfica cuando hay una que funciona (NVIDIA, Intel, AMD o Apple): mucho más rápido, y el procesador queda libre.
  - Se prueba la primera vez que se crea un video, y la línea de debajo dice lo que se encontró (“NVIDIA GeForce RTX 4090 · NVENC”); **Comprobar ahora** lo prueba de nuevo.
  - Si la tarjeta falla en una edición, el procesador la rehace de inmediato. **Desactivado** las hace en el procesador.

Los videos cuestan mucho más que las imágenes: de unos pocos centavos a dólares por segundo, y un video de 8 segundos con sonido de un modelo de primer nivel puede costar varios dólares. Cada uno se paga con tu clave de OpenRouter, y ves su precio en un formulario antes de que se cree nada.

## Permitir que los agentes creen audio

Los agentes también pueden crear sonido. Se configura en la misma sección, **[Configuración → Capacidades → Imágenes, video y audio](/settings?s=images)**. Crean:

- canciones y jingles (“un jingle de 30 segundos para mi podcast”);
- locuciones y narraciones con una voz que tú describes (“lee esta bienvenida con una voz cálida y pausada”) o con una voz copiada de una grabación que tengas;
- efectos de sonido y ambientes (“lluvia sobre un techo de lámina”).

Los ajustes:

- **[Creación de audio](/settings?s=images&find=Making%20audio)**: el interruptor **Permitir que los agentes creen audio**, junto al título del grupo, da a todos los agentes la herramienta para hacerlo. Está activado a menos que lo desactives.
- **[Modelo de música](/settings?s=images&find=Music%20model)**: el modelo que crea canciones y música, que se muestra con su creador, su precio (“$0,08 por canción”), la duración máxima que alcanza (“hasta 3:00”) y el mes en que OpenRouter lo incluyó, con la etiqueta **Música**.
  - Hasta que elijas uno, se usa la elección de la app: Lyria 3 Pro de Google, que crea canciones completas de hasta unos 3 minutos, con voz o sin ella; si no, Lyria 3 Clip, que crea clips de 30 segundos.
- **[Modelo de voz y sonido](/settings?s=images&find=Voice%20and%20sound%20model)**: el modelo que habla y crea otros sonidos, que se muestra con su precio (“$0,0025 por segundo”, “$0,08 por cada 1.000 caracteres”, “unos $0,014 por minuto”), la duración máxima que alcanza y cuántas voces tiene.
  - Etiquetas: **También sonidos** (crea efectos de sonido y ambientes además de voces, a partir de una descripción), **Copia voces** (habla con una voz copiada de grabaciones cortas que le des), **Conversaciones** (da voz a varios interlocutores, cada uno con su propia voz) y **Dirigido** (acepta indicaciones sobre la entrega: tono, ritmo, emoción).
  - Hasta que elijas uno, se usa la elección de la app: Seed Audio 1.0 de ByteDance, que hace todo esto a partir de una descripción, hasta 2 minutos cada vez; si no, Gemini 3.8 Flash TTS de Google, y si no, ElevenLabs v3.

**Cambiar** abre la lista de cada modelo, para buscar (“lyria”; “seed”, “elevenlabs”, “gemini”) y ordenar por **Sugeridos**, **Más reciente** o **Más barato** (las voces, por lo que cuesta aproximadamente un minuto de habla); la fila de un modelo elegido tiene **⋯ → Dejar que la app elija** para volver a la elección de la app. Cuando el modelo de voz que elegiste solo lee palabras en voz alta, un efecto de sonido o una voz copiada se crea con el modelo de la app que sí puede, y el formulario lo indica.

Los modelos de voz se venden sobre todo por carácter leído, Seed Audio por segundo de sonido que crea y Lyria por canción. Cada uno se paga con tu clave de OpenRouter, y ves su precio en un formulario antes de que se cree nada.

## Revisar los ajustes antes de crear nada

Antes de que un agente cree una imagen, un dibujo detallado, un video o un sonido, aparece en la conversación un formulario breve con los ajustes que acepta ese modelo y lo que cuesta el resultado, rellenado con lo que pediste y con los valores predeterminados de la app. El formulario muestra solo los ajustes que ofrece el modelo:

| Para | Ajustes del formulario |
| --- | --- |
| Una imagen | **Forma** (cuadrada, ancha, alta…, las que acepte el modelo), **Resolución** (1K, 2K, 4K…), **Calidad**, **Cuántas imágenes** (para modelos que crean varias a la vez) y **Fondo transparente** (para un logo o un icono) |
| Un dibujo detallado (con el modelo vectorial de Recraft) | Su **Forma** |
| Un video | **Duración del video** (las duraciones que crea el modelo, o **Duración, en segundos**), **Forma**, **Resolución** y **Sonido** |
| Una canción | **Instrumental, sin cantar** y, con un modelo que crea canciones largas, **Duración, en segundos** (déjalo vacío para que la canción dure lo que necesite) |
| Un efecto de sonido | Su **Duración, en segundos** (Seed Audio se paga por segundo) |
| Habla | La **Voz** (para un modelo con voces propias) y el **Archivo** (**MP3, más pequeño** o **WAV, sin comprimir**), cuando el modelo crea ambos |

Encima de los campos aparecen el nombre del modelo, su precio y lo que el agente va a pedir, completo y con sus propias palabras. El precio se lee como “unos $0,08 por imagen”, “de $0,03 a $0,08 por segundo, según la resolución y el sonido”, “$0,08 por canción” o “$0,0025 por segundo de sonido”; en un video o un sonido, es lo que resulta con los ajustes mostrados.

Cambia lo que quieras y haz clic en **Crearla**; **Ahora no** cierra el formulario, y no se crea ni se gasta nada.

El formulario aparece una vez por modelo en una sesión: las imágenes, los videos y los sonidos posteriores de esa sesión usan los ajustes que elegiste (en un sonido, su voz y su archivo), a menos que pidas otros (“ahora una alta”).

Di “muéstrame los ajustes otra vez” para ver el formulario, o “adelante, elige por mí” para que el agente la cree sin formulario. Las tareas programadas y las ejecuciones de las apps crean las suyas sin formulario, con los valores predeterminados de la app, porque no hay nadie que responda.

## Cuando un agente necesita la clave de OpenRouter

Las imágenes, los dibujos detallados, los videos, la música y las voces los crean modelos a través de OpenRouter, y se pagan con tu clave de OpenRouter. Cuando un agente va a crear uno y no hay ninguna clave configurada, primero aparece en la conversación una tarjeta, **Esto necesita una clave de OpenRouter**, que indica qué modelo lo crearía, aproximadamente cuánto cuesta y que pagas a OpenRouter por lo que se crea, con un campo para la clave:

- Pégala y haz clic en **Guardar la clave** (o pulsa Enter). OpenRouter la comprueba primero; va directamente a [Configuración → Agentes → Modelos → OpenRouter](/settings?s=models&find=OpenRouter), nunca a la conversación, y el agente continúa (hasta el formulario con los ajustes, como siempre). Entonces la tarjeta dice “Tu clave de OpenRouter está guardada en Configuración → Modelos.”
- **Obtener una clave** abre la página de OpenRouter donde se crea una.
- **Omitir**: ese modelo no se ejecuta, no se crea ni se gasta nada, y el agente continúa sin él, de otra forma cuando no haga falta clave (un dibujo sencillo que él mismo escribe, las [herramientas de imágenes de esta computadora](/guide/library#the-picture-tools-on-this-computer)), o sin nada. La sesión no vuelve a preguntar durante seis horas.

```mermaid
flowchart TD
  A[Un agente va a crear una imagen o un sonido] --> B{¿Hay una clave de OpenRouter?}
  B -- Sí --> F[El formulario con los ajustes y el precio]
  B -- No --> C[La tarjeta: Esto necesita una clave de OpenRouter]
  C -- Guardar la clave --> F
  C -- Omitir --> D[No se crea ni se gasta nada, y el agente continúa sin ella]
  C -- Sin respuesta en nueve minutos --> D
  F -- Crearla --> G[Se crea y se muestra con la respuesta]
  F -- Ahora no --> H[No se crea ni se gasta nada]
```

La tarjeta espera hasta nueve minutos; después el agente continúa sin la clave, y se entera si la añades más tarde. Las tareas programadas y las ejecuciones de las apps no reciben tarjeta, porque no hay nadie que responda: indican que falta la clave (“Las imágenes necesitan una clave de OpenRouter”, con **Añadir una clave de OpenRouter**). Las herramientas de IA propias de los editores piden la clave en su cuadro de diálogo ([Crear imágenes, dibujos, gráficos y videos con IA](/guide/library#make-pictures-drawings-plots-and-videos-with-ai)).

## Pedir una imagen o que cambien una

Describe lo que quieres: el tema, el escenario, el estilo (una foto, una ilustración, una acuarela), los colores, la luz y las palabras que deban aparecer en ella.

![Una imagen creada de un tranvía amarillo bajo la respuesta del agente, con su descripción, el nombre del modelo y Conservar](images/documents-voice-picture.webp)

El agente también puede:

- **cambiar o combinar tus imágenes**: archivos de imagen de esta computadora (PNG, JPEG, WebP o GIF, de hasta 20 MB cada uno; la mayoría de los modelos aceptan hasta 4, algunos más), en la carpeta de la sesión o por su ruta, o las imágenes que ya están en una presentación, un documento o una página que conservaste; indica qué cambiar.
  - Una imagen adjunta a un mensaje se envía al modelo para que la vea; para que el modelo de imágenes trabaje a partir de ella, tiene que ser un archivo: súbela en la página Archivos.
  - Esto necesita un modelo con la etiqueta **Ediciones**; con otro, se le indica al agente que describa el cambio con palabras o que te pida elegir un modelo que edite imágenes.
- **usar el modelo Rápido o el Mejor**: el agente usa el Rápido para imágenes sencillas (un fondo, una textura, un icono) y el Mejor para escenas, fotos, palabras dentro de una imagen, diagramas y todos los cambios, o lo decide según lo que pidas; dilo para usar el otro (“uno rápido está bien”, “usa el modelo Mejor”).
- **hacer el fondo transparente** (un logo, un icono): un modelo que no pueda hacerlo se lo pasa a uno que sí, o, con las [herramientas de imágenes](/guide/library#the-picture-tools-on-this-computer) configuradas, la imagen se crea sobre un fondo liso y su fondo se quita en esta computadora.
- **usar otro modelo** para una imagen, cuando lo nombras (“créala con FLUX 2 Pro”), sin cambiar la Configuración.

Las imágenes se guardan en una carpeta **imágenes** dentro de la carpeta de la sesión, con un nombre basado en lo que muestran, y nunca sobre un archivo que ya exista.

En la conversación:

- Mientras el modelo trabaja, un marcador con la forma pedida dice “Creando una imagen” con el tiempo transcurrido, y la descripción debajo.
- Luego las imágenes aparecen con la respuesta, con la descripción y el nombre del modelo debajo, y **Conservar** (consulta [Conservar lo que creó un agente](#keep-what-an-agent-made)).
- Haz clic en una para verla grande, y luego:
  - haz clic otra vez para verla a tamaño completo; las flechas (o las teclas de flecha) pasan de una a otra si hay varias;
  - **Abrir en una pestaña nueva** la abre sola;
  - **Editar** la abre en el editor de imágenes (lo que guardes allí se conserva como una imagen nueva: [Editar imágenes y videos](/guide/library#edit-pictures-and-videos));
  - Escape la cierra.
- Sobre cada imagen, **Mostrar en los archivos**, **Descargar** y **Más** (⋯) aparecen al pasar el puntero (en un teléfono siempre están visibles); con varias imágenes, también aparece **Conservar**.
  - **Más** tiene **Empezar una sesión con él**, **Añadir a un proyecto**, **Copiar ruta** y, en la app de escritorio, **Mostrar en Finder**, **Mostrar en el Explorador de archivos** o **Mostrar en la carpeta**.
- Si no hay una clave de OpenRouter configurada, primero una tarjeta te pide una ([Cuando un agente necesita la clave de OpenRouter](#when-an-agent-needs-the-openrouter-key)); en una ejecución que nadie vigila (una tarea programada, una app) ves en cambio “Las imágenes necesitan una clave de OpenRouter”, con **Añadir una clave de OpenRouter**.
- Cuando no se crea nada (omitiste la clave, cerraste el formulario o el modelo se negó), ves “Ninguna imagen esta vez” con el motivo.

## Pedir un dibujo o un gráfico

Algunas imágenes salen mejor dibujadas con formas o calculadas a partir de números que pintadas por un modelo de imágenes:

- **Un dibujo** (un SVG: formas en lugar de píxeles, nítido a cualquier tamaño): un icono, un logo, un diagrama, un patrón que se repite, una forma o una ilustración plana, con los colores que indiques (los de una presentación o un documento, por ejemplo).
  - Uno sencillo lo escribe el [modelo auxiliar](/settings?s=models&find=Helper%20model) (en Automático, Claude cuando has iniciado sesión en Claude Code), sin ningún modelo de imágenes que pagar, en menos de un minuto.
  - Uno detallado (una ilustración, o cuando pides el mejor) lo dibuja el modelo vectorial de Recraft a través de OpenRouter, por unos $0,08 el dibujo, después del formulario con su precio.
  - Los scripts, los enlaces y cualquier cosa que un dibujo cargaría desde otro sitio se eliminan de todos los dibujos antes de conservarlos.
- **Un gráfico** de tus datos o de matemáticas, para lo que el gráfico de una diapositiva no puede dibujar: diagramas de dispersión, histogramas, diagramas de caja, barras de error, varios ejes o paneles, mapas de calor, funciones, ajustes y anotaciones sobre los puntos importantes.
  - El modelo auxiliar lo escribe en Python con matplotlib, se ejecuta en esta computadora, y lo que sale mal vuelve a él para que lo corrija (hasta tres intentos); tarda alrededor de medio minuto y cuesta solo esa respuesta.
  - Da los números en tu mensaje o como archivo (CSV, TSV o JSON, de hasta 20 MB), e indica el mensaje que debe transmitir (“muestra que la primavera se duplicó”).
  - Llega como un dibujo (SVG; un PNG si hay muchísimos puntos), de 960 por 540 píxeles salvo que pidas otro tamaño, con su Python al lado, de modo que “ahora con escala logarítmica” modifique ese gráfico. Para una presentación web también puede llegar como un gráfico que se mueve y responde al puntero.
  - Necesita Python con matplotlib en la computadora donde se ejecuta la app: el de las herramientas de imágenes una vez configuradas ([Las herramientas de imágenes de esta computadora](/guide/library#the-picture-tools-on-this-computer)), o uno que ya esté instalado.

Ambos se guardan en la carpeta **imágenes** dentro de la carpeta de la sesión y aparecen con la respuesta igual que las imágenes; mientras se crea uno, su marcador dice “Creando un dibujo” o “Dibujando el gráfico”.

## Buscar fotos gratuitas

Pide fotos en lugar de imágenes creadas por un modelo (“busca dos fotos de los tranvías de Lisboa para mi diapositiva de título”), y el agente busca fotos con licencia abierta, gratuitas para usar y modificar, también para uso comercial: el catálogo de Openverse (Flickr, Wikimedia Commons, museos y más), o la búsqueda propia de Wikimedia Commons cuando Openverse no puede responder.

- Guarda unas cuantas de las mejores (4 si no indicas otra cantidad, 10 como máximo) en la carpeta **imágenes** de la sesión, con el crédito de cada una (su título, autor, licencia y enlace) en un archivo a su lado, y las mira antes de usar una.
- Las acredita como pide su licencia: en las notas del orador de la diapositiva, o bajo la imagen en un documento o una página, y, para licencias distintas de CC0 y el dominio público, en un pequeño pie junto a la foto (“Foto: “Título” de Autor, CC BY 2.0”).
- Es gratis y tarda unos segundos; mientras busca, el marcador dice “Buscando fotos gratuitas”.

## Recortar, borrar y editar

Los agentes también modifican tus imágenes, videos y sonidos sin necesidad de volver a crearlos:

- **Quitar el fondo** de una imagen: su sujeto (una persona, un producto, un animal, un logotipo) sobre un fondo transparente, como PNG.
  - En esta computadora, una vez configuradas las [herramientas de imagen](/guide/library#the-picture-tools-on-this-computer), es gratis y privado, conserva los píxeles propios del sujeto y tarda unos segundos; un recorte que se vea mal lo vuelve a hacer un modelo de imágenes.
  - Sin ellas, lo hace un modelo de imágenes a través de OpenRouter (unos 0,01 a 0,04 USD), que vuelve a dibujar la imagen sin su fondo, así que algunos detalles pueden cambiar.
- **Borrar algo** de una imagen (una persona al fondo, un letrero, una marca de agua, una mancha, un cable): se quita y el hueco se rellena continuando lo que lo rodea. El agente marca dónde está, o lo describe para que un modelo de imágenes lo encuentre.
  - Las zonas pequeñas se borran en esta computadora sin costo.
  - Las grandes, las que atraviesan la imagen y las que están entre cosas con mucho detalle, como las palabras, pasan a un modelo de imágenes (unos 0,01 a 0,04 USD).
- **Agrandar una imagen**: el doble o el cuádruple de tamaño por cada lado, con el detalle dibujado con nitidez en lugar de borroso (una foto pequeña para imprimir o para una diapositiva, una imagen antigua).
  - Gratis y privado, en esta computadora una vez configuradas las [herramientas de imagen](/guide/library#the-picture-tools-on-this-computer) (la primera vez descarga su modelo, de unos 5 MB).
  - Una imagen grande tarda uno o dos minutos.
- **Editar una imagen**: recortarla, girarla o voltearla, cambiarle el tamaño, modificar su luz y sus colores, aplicarle un filtro, escribir texto encima, dibujar flechas y recuadros, y desenfocar o pixelar partes de ella. Es gratis y se hace en esta computadora; una imagen JPEG, WebP o GIF, o el texto sobre una, necesita ffmpeg o las herramientas de imagen.
  - Luz y colores: exposición, contraste, calidez y el resto, o curvas, niveles, el tono y la saturación de un color, balance de color, claridad, eliminación de neblina, reducción de ruido, grano, o todo a la vez con Mejora automática.
  - Filtros: **Vintage**, **Blanco y negro**…
  - Desenfocar o pixelar un rostro, una matrícula, un nombre.
- **Editar un video**: es gratis, con ffmpeg en esta computadora (las herramientas de imagen traen uno), en la tarjeta gráfica cuando hay una, mientras **Permitir que los agentes creen videos** esté activado. Puede:
  - recortarlo, quitarle partes, ajustarlo a un formato (16:9, 9:16, cuadrado, 4:5), girarlo o reflejarlo, acelerarlo o ralentizarlo (o reproducirlo al revés, con estabilización);
  - unir varios clips e imágenes con transiciones (disolvencias, fundidos a negro, cortinillas, deslizamientos) y aplicar a una imagen un zoom lento;
  - darle color (exposición, calidez, contraste, un aspecto como cinematográfico o blanco y negro, una viñeta, grano) y hacerlo aparecer y desaparecer con un fundido;
  - quitarle el sonido o cambiar su volumen, elegir qué canales se oyen (un micrófono de solapa en un lado que se oiga en ambos), silenciar partes del sonido, darle a la música una línea de volumen;
  - ponerle encima un logotipo, una marca de agua o un fondo verde, y escribirle texto (títulos, subtítulos, o subtítulos generados a partir de lo que se dice, con un .srt al lado);
  - colocarle debajo música y una locución, con las voces limpiadas, la música bajada cuando hay voz y el volumen igualado;
  - crear un GIF a partir de él, o tomar un fotograma como imagen.
- **Editar un sonido** (un archivo de sonido, el sonido de un video o un sonido que conservaste): es gratis, con ffmpeg en esta computadora, mientras **Permitir que los agentes creen audio** esté activado. Puede:
  - conservar una parte, quitar partes o dejarlas en silencio, acortar pausas largas, quitar muletillas (“eh”, “mm”: con reconocimiento de voz en esta computadora, consulta [Reconocimiento de voz en el servidor](#speech-recognition-on-the-server));
  - reproducirlo más rápido o más lento manteniendo su tono, cambiar su tono, subirlo o bajarlo de volumen o aplicarle un fundido, fijar su pico más alto o su volumen percibido (pódcast, streaming, radiodifusión);
  - reducir el ruido, cambiar su timbre (una voz más clara, un teléfono, una radio), comprimirlo o limitarlo, añadir eco o reverberación, invertirlo o pasarlo a mono;
  - mezclar otros sonidos encima en un punto concreto (música bajo una voz, un efecto de sonido).

Cada herramienta trabaja a partir de un archivo de la carpeta de la sesión, o de una imagen o un video que ya estén en una presentación, un documento o una página, y guarda lo que crea en la carpeta **imágenes** de la sesión (un video editado en **videos**, un sonido editado en **audio**), nunca sobre el original.

También se puede editar una imagen o un sonido que conservaste, y volver a ponerlo en su lugar o a su lado como uno nuevo, como hacen **Guardar** y **Guardar una copia** de los editores (“aviva la foto del puerto que conservé”, “deja mi sonido ‘Entrevista’ con el volumen de un pódcast”).

Se muestra junto con la respuesta como una imagen creada por el agente, y su marcador dice “Quitando el fondo”, “Borrando”, “Agrandando”, “Editando la imagen”, “Editando el video” o “Editando el sonido” mientras trabaja. En un recorte o un borrado, la respuesta indica de qué manera se hizo y por qué: si no queda bien, di “hazlo con IA” y el agente se lo pedirá al modelo de imágenes.

Para hacerlo tú mismo, abre la imagen, el video o el sonido en su editor ([Editar imágenes y videos](/guide/library#edit-pictures-and-videos), [El editor de sonido](/guide/library#the-sound-editor)).

## Pedir un video

Describe la escena, qué se mueve y cómo, la cámara (“un acercamiento lento”, “sigue al ciclista”), el estilo y la luz, y cualquier sonido o palabras que se digan.

![Un video creado de un tranvía subiendo por una calle, listo para reproducirse bajo la respuesta del agente](images/documents-voice-video.webp)

El agente también puede:

- **partir de una imagen**: un archivo de imagen que sea el primer fotograma del video (“da vida a esta foto”) y, en algunos modelos, otro con el que termine, para los modelos con la etiqueta **A partir de una imagen**;
- **seguir imágenes**: hasta 4 imágenes de un personaje, un producto o un estilo a los que el video debe ceñirse, sin que sean sus fotogramas;
- **modificar un video**: un archivo de video (MP4, WebM o MOV, de hasta 40 MB) para que lo edite, lo amplíe o lo mejore un modelo con la etiqueta **Edita videos**.

Un video tarda desde menos de un minuto hasta varios. El agente lo espera, unos nueve minutos como máximo; cuando tarda más, la app sigue esperándolo y lo guarda cuando está listo, y el agente lo muestra cuando vuelve a comprobarlo. Esperar no cuesta nada más.

Los videos se guardan en una carpeta **videos** dentro de la carpeta de la sesión, con el nombre de lo que muestran.

En la conversación:

- Mientras el modelo trabaja, un marcador con la forma del video dice “Creando un video” con el tiempo transcurrido.
- Después el video aparece con la respuesta, listo para reproducirse (también a pantalla completa, desde sus controles), con la descripción y el nombre del modelo debajo, y **Conservar**.
- Encima, al pasar el cursor, aparecen **Editar** (el editor de video: lo que guardes se conserva), **Mostrar en los archivos**, **Descargar** y **Más** (⋯: lo mismo que bajo una imagen, con **Mostrar en Finder**, **Mostrar en el Explorador de archivos** o **Mostrar en la carpeta** en la app de escritorio).
- “Todavía se está creando” significa que el agente dejó de esperar antes de que el video estuviera listo: aparecerá cuando el agente vuelva a comprobarlo (pídeselo, si no lo hace).
- “Ningún video esta vez” indica el motivo: cerraste el formulario, o el modelo lo rechazó (sus palabras explican por qué).

## Pedir música, una voz o un sonido

Dile al agente lo que quieres oír:

- **Música**: el género y el ambiente, los instrumentos, el tempo, la voz que canta y cómo se desarrolla (“una canción synth-pop animada de 2 minutos sobre las mañanas de lunes, con una mujer cantando y un estribillo pegadizo”).
  - Da tu propia letra, o deja que el modelo la escriba; pide una pieza instrumental cuando no quieras canto.
  - Lyria 3 Clip siempre crea 30 segundos; Lyria 3 Pro crea hasta unos 3 minutos, siempre que lo pidas. Una canción tarda uno o dos minutos.
- **Una locución**: las palabras que se dirán, exactamente, y cómo deben sonar (“lee esto con una voz calmada y grave, despacio”).
  - Con un modelo que tiene voces propias, eliges una en el formulario; Seed Audio crea la voz que describas.
  - También funciona una conversación entre varios hablantes (“una breve introducción de pódcast con dos presentadores”), con los modelos que las interpretan.
- **Una voz copiada de una grabación**: dale al agente de 1 a 3 grabaciones de la voz, archivos de esta computadora (WAV, MP3, M4A, OGG o FLAC, de hasta 30 MB cada uno; se usan los primeros 30 segundos de cada uno), para un modelo que **Copia voces** (Seed Audio).
  - Usa solo una voz que puedas usar: la tuya, o la de alguien que lo haya autorizado.
  - Con ffmpeg en la computadora sirve cualquiera de esos archivos; sin él, solo WAV y MP3.
- **Un efecto de sonido o un ambiente**: qué es, qué ocurre y cuándo (“lluvia fuerte sobre un techo de lata, un trueno que se acerca al final, sin voces”), y cuánto dura.
- **Otro modelo** para un solo sonido, cuando lo nombras (“léelo con ElevenLabs v3”), sin cambiar la Configuración.

Los sonidos se guardan en una carpeta **audio** dentro de la carpeta de la sesión, con el nombre de lo que son, como MP3 (o WAV, cuando lo pides).

En la conversación:

- Mientras el modelo trabaja, una tarjeta dice “Creando música”, “Creando una locución” o “Creando un sonido”, con el tiempo transcurrido.
- Después el sonido aparece con la respuesta, en un reproductor.
  - El botón redondo lo reproduce y lo pausa (solo suena un sonido a la vez); su forma es la barra para avanzar (haz clic o arrastra), y luego están el tiempo y la velocidad (**1×**, **1.25×**, **1.5×**, **2×** o **0.75×**).
  - Mientras el reproductor tiene el foco, la barra espaciadora o K reproduce y pausa, y ← → avanzan o retroceden 5 segundos.
  - Su título viene del nombre del archivo, con **Editar** (el [editor de sonido](/guide/library#the-sound-editor): lo que guardes se conserva), **Mostrar en los archivos**, **Descargar** y **Más** (⋯: lo mismo que bajo una imagen, con **Mostrar en Finder**, **Mostrar en el Explorador de archivos** o **Mostrar en la carpeta** en la app de escritorio) a su lado.
  - Debajo están las palabras con las que se creó, el nombre del modelo y **Conservar** (consulta [Conservar lo que creó un agente](#keep-what-an-agent-made)); la **Letra** de una canción se abre debajo.
- Sin una clave de OpenRouter ves “El audio necesita una clave de OpenRouter”, con **Añadir una clave de OpenRouter**. “Ningún sonido esta vez” indica el motivo: cerraste el formulario o el modelo lo rechazó (sus palabras explican por qué).

El agente no puede oír lo que creó: conoce el sonido por lo que pidió. Si no suena bien, di qué cambiar y creará otro; o haz que lo edite (“haz un fundido de salida en los dos últimos segundos del jingle”, “ponlo bajo mi locución en el 0:05”), el agente o tú en el editor de sonido.

## Imágenes en lo que crean los agentes

Cuando un agente crea o modifica para ti unas diapositivas, un documento o una página, los ilustra por su cuenta donde una imagen aporta algo (una diapositiva de título, una sección, una idea; no todas las diapositivas), con sus colores y su aspecto, como lo haría un diseñador. Puede usar:

- una imagen Rápida para un fondo, una textura o un icono;
- una Mejor para una escena, una foto o un diagrama;
- un dibujo para un icono, un logotipo o un diagrama que deba verse nítido;
- una gráfica para números;
- fotos gratuitas de lugares y cosas reales;
- sus imágenes recortadas, borradas o editadas para que encajen.

Trabaja tanto con las imágenes que ya hay en lo que tienes abierto como con archivos y, si se lo pides, escribe una descripción para cada imagen de una presentación que no la tenga, para las personas que no pueden verlas (lo hace el modelo que describe las imágenes que conservas). Lo que cuesta dinero se muestra con su precio en el formulario antes de crearse ([Revisar la configuración antes de crear algo](#check-the-settings-before-anything-is-made)); di “sin imágenes”, o “solo fotos gratuitas”, cuando lo quieras de otra manera.

Cuando pides una clase de cosa conocida por su nombre (una diapositiva FODA, una presentación para inversores, una carta de presentación, un resumen ejecutivo, un seguimiento de hábitos, una tabla de precios, un presupuesto), el agente primero lee cómo crea la app bien esa clase de cosa: qué lleva, en qué orden, qué aspecto tiene y dónde ayudan las imágenes, igual que se crean las clases de la galería ([Creado con IA a partir de un tipo](/guide/library#made-with-ai-from-a-kind)). Eso no cuesta nada.

En una [sesión confidencial](/guide/sessions#keep-a-session-confidential) nada de esto está disponible: su agente no crea, busca ni edita imágenes ni videos.

## Conservar lo que creó un agente

**Conservar**, bajo una imagen, un video o un sonido creado por un agente, guarda una copia en los archivos de un proyecto, donde un modelo escribe un título y una descripción, y donde permanece después de que se limpie la carpeta de la sesión.

![El menú bajo una imagen que pregunta dónde conservarla: el proyecto de la sesión, otros proyectos y Sin proyecto](images/documents-voice-keep.webp)

- El título y la descripción: en un sonido salen de las palabras con las que se creó, ya que ningún modelo puede oírlo. El modelo se elige en [Configuración → Capacidades → Imágenes, video y audio → Subtítulos de lo que conservas](/settings?s=images&find=Captions%20for%20what%20you%20keep).
- Cuando tienes proyectos, un menú breve pregunta adónde va (**Guardarla en**): primero el proyecto propio de la sesión, luego tus otros proyectos, y **Sin proyecto**, que lo conserva con la conversación, donde lo encuentra el cuadro de búsqueda (Ctrl+K).
- Un proyecto cuya carpeta contiene carpetas te permite elegir una (**Elegir una carpeta dentro**).
- En un proyecto, lo que conservas también es un archivo de su carpeta; un archivo que ya estaba en esa carpeta se usa tal cual, sin copia (consulta [Lo conservado también son archivos](/guide/files-git#kept-things-are-files-too)). El botón pasa entonces a decir **Conservada** y lo abre.
- Una imagen que conservaste aparece entre los archivos de su proyecto (los detalles del proyecto → **Archivos**, como un mosaico con su imagen).
- En el editor, **Conservar** guarda una imagen editada como una nueva, mientras que **Guardar** la devuelve a donde estaba y **Guardar una copia** conserva otra a su lado.

## Sugerencias de palabras mientras escribes

Mientras escribes, Hydor puede mostrar en gris, después del cursor, el resto de la palabra que estás escribiendo, y la palabra siguiente con un gris aún más tenue. Lo hace en el cuadro de mensaje, en documentos, en notas y en otros cuadros de texto, en el idioma en que escribas.

![El cuadro de mensaje con "Thanks. I would like to try one bef" escrito, el resto de la palabra en gris después del cursor y la palabra siguiente más tenue](images/documents-voice-suggest.webp)

| Tecla | Qué hace |
| --- | --- |
| **Tab** | Toma la palabra en gris y pone un espacio después, como el teclado de un teléfono; si a continuación escribes un punto, una coma u otro signo de puntuación, este recupera el espacio. Pulsa Tab otra vez para tomar la palabra siguiente. |
| **→** (la flecha derecha) | Con el cursor al final del texto, toma las dos palabras a la vez. |
| **Esc** | Las oculta hasta la palabra siguiente. |

- Si sigues escribiendo, desaparecen solas; si escribes las letras que muestran, se quedan, más cortas. Una sugerencia que llega mientras sigues escribiendo muestra lo que queda de ella, si las letras que escribiste entretanto son las suyas.
- En el cuadro de mensaje, un menú abierto de `@` o `/` se queda con Tab y Esc, y **Shift+Tab** sigue cambiando el modo de permisos. Cuando no se muestra nada, cada tecla hace lo que siempre ha hecho.
- **Con un lector de pantalla**, una palabra gris que permanece un momento se lee en voz alta, junto con la tecla que la toma, y lo mismo ocurre con la palabra correcta para una escrita mal y con una frase corregida.

También funciona [dentro de un texto](#inside-a-text), con más texto después del cursor, marca las [palabras mal escritas](#words-typed-wrong) con la palabra correcta para tomarla y, como vista previa que tú activas, corrige [frases completas](#whole-sentences-a-preview).

Nada de lo que escribes sale de tu computadora: las sugerencias las hacen modelos que se ejecutan en ella, en [Grayling](https://github.com/algoprog/grayling), un motor que se ejecuta una sola vez para ti y se comparte con todos los demás programas que lo usan. Está activado desde el principio y se prepara solo la primera vez que escribes.

### Dentro de un texto

Cuando vuelves a lo que escribiste y escribes ahí, con más texto después del cursor en su línea, la palabra aparece en una pequeña etiqueta justo encima del cursor: las letras que escribiste, el resto en gris y una tecla **Tab**. Tu texto no se mueve.

**Tab** (o un toque en la etiqueta) toma la palabra, **Esc** la oculta, y escribir sus letras la va gastando, como al final de un texto. Las flechas mueven el cursor como siempre.

La palabra se elige para que encaje con lo que sigue: antes de "is Berlin.", *G* se convierte en *Germany*.

- Como una etiqueta estorba más que el texto gris al final, solo muestra las sugerencias más seguras, y solo cuando ya has escrito algo ahí, nunca porque hayas hecho clic o movido el cursor.
- Dentro de un texto no hay palabra siguiente.
- **[Sugerir dentro de un texto](/settings?s=suggest&find=Suggest%20inside%20a%20text)** lo desactiva.

### Palabras mal escritas

Una palabra mal escrita recibe un tinte y una línea de puntos debajo, y una pequeña etiqueta encima muestra la palabra correcta, con las letras que cambian en negrita: *recieve* muestra **receive**, *teh* muestra **the**, y también se puede detectar una palabra que existe pero no tiene sentido ahí (*savior* en "je voudrais savior" muestra **savoir**).

![Una palabra mal escrita con una línea de puntos debajo y una etiqueta encima que muestra la palabra correcta con las letras que cambian en negrita](images/documents-voice-typo.webp)

Funciona en el idioma en que escribas, sin diccionario: los mismos modelos juzgan, a partir de las palabras de alrededor, lo que querías decir.

- **Tab** pone la palabra correcta, mientras el cursor está en la palabra o justo después, o mientras no se muestra ninguna palabra gris. Cuando se muestra una palabra gris y has seguido escribiendo, Tab toma la palabra gris; la etiqueta se queda, con su tecla Tab atenuada.
- Un toque o un clic en la palabra correcta la pone en cualquier momento (en un teléfono, así es como se toma).
- **Esc**, o la **×** de la etiqueta, conserva la palabra como la escribiste. Desde entonces se deja en paz en todas partes, para siempre, de modo que tus nombres y términos se marcan una vez como máximo. **[Olvidar las palabras que conservé](/settings?s=suggest&find=Forget%20the%20words%20I%20kept)** empieza de nuevo.
- Si sigues escribiendo, la etiqueta desaparece después de unas palabras, pero la marca se queda. Vuelve a poner el cursor en la palabra y la etiqueta reaparece.
- Una palabra también se comprueba cuando haces clic en ella o mueves el cursor hasta ella, así que puedes corregir lo que escribiste antes. Cuando cuatro letras o más de una palabra ya parecen incorrectas, la etiqueta muestra la palabra entera antes de que la termines.

Deja en paz el código, las rutas, las direcciones, las palabras en mayúsculas, las palabras con dígitos y cualquier palabra que aparezca en la respuesta del agente, en la conversación o dos veces en lo que escribiste tú. Una palabra correcta se marca por error menos de una vez entre mil; el corrector ortográfico de tu navegador es aparte y no cambia. Deshacer (Ctrl+Z) recupera lo que escribiste. **[Corregir errores de escritura](/settings?s=suggest&find=Correct%20typos)** lo desactiva.

### Frases completas (una vista previa)

Activa **[Corregir frases completas (vista previa)](/settings?s=suggest&find=Fix%20whole%20sentences%20%28preview%29)** y una frase que terminas se revisa como un todo: gramática, puntuación, una palabra que falta o una que sobra, además de las palabras mal escritas. Cuando terminas una frase con un punto, un signo de interrogación o un signo de exclamación y un espacio, y haces una pausa breve, cada palabra que cambiaría recibe la línea punteada, y una etiqueta sobre la primera de ellas muestra la frase corregida, con lo que cambia en negrita: *I has a apple.* muestra **I have an apple.**

- **Tab** aplica todos los cambios a la vez, como un solo cambio: Deshacer (Ctrl+Z) los revierte todos. Tocar o hacer clic en la etiqueta hace lo mismo.
- **Esc**, o la **×** de la etiqueta, deja la frase como la escribiste, y no se vuelve a ofrecer.
- Sigue escribiendo y la etiqueta desaparece. Mientras se muestra, Tab y Esc le pertenecen; la palabra gris vuelve cuando ya no está.
- Las palabras mal escritas de la frase se suman a la etiqueta, así que un solo Tab las corrige junto con el resto y un solo Esc las deja todas como las escribiste. Esto funciona también con el interruptor desactivado, solo para errores de escritura: cuando terminas una frase con **dos o más** palabras mal escritas, una sola etiqueta muestra la frase con todas sus correcciones. Con una sola, esa palabra tiene su propia etiqueta, como se explicó antes.
- Solo se muestran los cambios de los que el modelo está seguro, y una frase de la que no está seguro no muestra nada. Conoce quince idiomas: inglés, alemán, español, francés, griego, italiano, portugués, polaco, turco, checo, neerlandés, sueco, ruso, ucraniano y rumano.
- Funciona dondequiera que se muestren las sugerencias de palabras: cuadros de mensajes, notas, otros cuadros de texto y documentos. Nunca mientras un método de entrada compone texto, ni en un cuadro de contraseña.
- Se ejecuta en tu computadora, con el modelo de lenguaje: hasta que este se ejecute, el interruptor no se puede activar, y la línea que hay debajo explica por qué. Una frase tarda cerca de medio segundo, y la sugerencia de la siguiente palabra nunca espera por ella.

### La primera vez y cómo desactivarlo

Las sugerencias de palabras están activadas desde el principio, pero no se descarga nada hasta que las usas. La primera vez que escribes en un cuadro de mensaje o en un documento, el motor arranca y descarga lo que necesita, unos 1,2 GB en total:

- llama.cpp (desde GitHub);
- el modelo de lenguaje, el modelo pequeño y una lista de palabras de 23 MB (desde Hugging Face);
- junto con el modelo de lenguaje, un modelo de corrección de frases de 25 MB, para las [frases completas](#whole-sentences-a-preview).

El programa del motor viene con la app; si no, se descarga primero desde GitHub. Todo se ejecuta en el procesador, así que no necesitan tarjeta gráfica.

Configuración te dice cómo va. **[Configuración → Capacidades → Sugerencias de palabras](/settings?s=suggest)** muestra:

- **Aún no configurado** bajo el interruptor, hasta entonces;
- cuánto llevan, mientras se preparan (y después no se vuelve a descargar nada);
- **Listo: las sugerencias aparecen mientras escribes**, cuando funcionan.

Conviene saber sobre la preparación:

- Cuando una actualización trae una versión nueva del modelo pequeño, solo se descargan los archivos que cambiaron.
- La primera sugerencia tras una pausa larga tarda un poco más mientras se cargan los modelos, porque se liberan de nuevo tras un rato sin escribir.
- El modelo de lenguaje se usa en cuanto está listo, aunque termine de cargarse antes que el modelo pequeño.

Para prescindir de ellas, desactiva **[Sugerencias de palabras](/settings?s=suggest&find=Word%20suggestions)** ahí: se detienen y, si las desactivas antes de la primera vez, no descargan nada en absoluto; lo que ya se descargó se queda. Si la preparación falla (por ejemplo, sin conexión a internet o porque no se puede arrancar el motor), la línea dice por qué, y lo intentan de nuevo más tarde, esperando más tiempo después de cada fallo; si desactivas y vuelves a activar el interruptor, lo intentan de inmediato.

### Los dos modelos y la memoria que necesitan

Dos modelos trabajan juntos, ambos en tu computadora, ejecutados por un solo motor.

![Configuración → Capacidades → Sugerencias de palabras: el interruptor, el modelo de lenguaje y su tamaño, y qué tan segura debe ser una sugerencia](images/documents-voice-suggest-settings.webp)

Son:

- **El modelo pequeño** es el propio de Grayling (grayling-49m, versión 3), lo bastante pequeño para ejecutarse en cualquier computadora y entrenado con texto en 200 idiomas.
  - Por sí solo aprovecha aproximadamente el doble del texto anterior al cursor que el modelo anterior.
  - Junto al modelo de lenguaje, el inglés y los idiomas que el modelo de lenguaje maneja solo quedan como antes, y otros 105 idiomas mejoran un poco.
  - Se descarga una sola vez (unos 0,2 GB), y lo que aprendió de tu escritura se vuelve a aprender solo con la nueva versión. También aprende de lo que escribes ([más abajo](#learn-from-what-you-write)).
- **El modelo de lenguaje** es Qwen3.5-0.8B, un modelo más grande que adivina mejor, sobre todo en documentos. Necesita una computadora con al menos 8 GB de memoria y 2,5 GB de ella libres en ese momento.
- **La lista de palabras** contiene las palabras más comunes de 183 idiomas. Cuando has escrito dos letras de una palabra, también se ponderan las palabras más comunes de tu idioma que empiezan por ellas, como hace el teclado de un teléfono, de modo que una palabra corta y común se termina antes. No hay nada que configurar.

**[Modelo de lenguaje](/settings?s=suggest&find=Language%20model)** tiene tres opciones:

| Opción | Qué hace |
| --- | --- |
| **Automático** | Usa el modelo de lenguaje cuando la computadora tiene la memoria y solo el modelo pequeño cuando no; la línea bajo el interruptor dice cuál de los dos ocurre, y por qué. |
| **Activado** | Lo usa incluso entonces (puede ralentizar la computadora). |
| **Desactivado** | Nunca lo usa. Sin él, las sugerencias siguen funcionando, un poco peor. |

```mermaid
flowchart TD
  A[Modelo de lenguaje en Automático] --> B{¿Al menos 8 GB de memoria y 2,5 GB libres?}
  B -- Sí --> C[El modelo de lenguaje y el modelo pequeño trabajan juntos]
  B -- No --> D[Solo el modelo pequeño]
```

**[Tamaño del modelo de lenguaje](/settings?s=suggest&find=Language%20model%20size)** permite elegir **8 bits**, que adivina un poco mejor, o **4 bits**, que usa menos memoria y una descarga más pequeña (unos 560 MB en lugar de 830 MB). Al cambiar el tamaño se descarga el otro archivo la primera vez. **[Elegir por idioma](/settings?s=suggest&find=Choose%20by%20language)**, activado por defecto, deja que la app use el que de los dos modelos funcione mejor en el idioma en que te ve escribir.

El motor se ejecuta una sola vez para ti en esta computadora, sea cual sea el programa que lo use: Hydor, otra copia de Hydor y la app de escritorio de Grayling si la tienes, de modo que las sugerencias aparecen una vez, nunca dos.

- Lo que es del motor es igual para todos: el modelo de lenguaje y su tamaño, **Threads** y todo lo que hay en **Aprendizaje**. Cambiar uno aquí lo cambia también allí, y una línea bajo **Modelo de lenguaje** lo indica.
- Dónde aparecen las sugerencias, qué tan seguras deben ser, qué leen y de qué aprenden son propios de Hydor, y también lo son sus recuentos.

### Dónde aparecen

Bajo **Dónde**, en la misma sección, cada lugar tiene su interruptor:

- **[En los cuadros de mensaje](/settings?s=suggest&find=In%20message%20boxes)**: donde le escribes a un agente, en la página de inicio y en una conversación.
- **[En documentos](/settings?s=suggest&find=In%20documents)**: mientras escribes en Docs, y las palabras mal escritas en lo que escribes. El “Sugerir mientras escribo” de **Ver** en Docs, que pregunta al modelo auxiliar cómo podría continuar una frase, espera mientras se muestra una sugerencia de palabra.
- **[En notas](/settings?s=suggest&find=In%20notes)**: las notas de memoria y tu perfil.
- **[En otros cuadros de texto](/settings?s=suggest&find=In%20other%20text%20boxes)**: los seguimientos, la cola, un prompt anterior que editas, los paneles de preguntas y otros cuadros pequeños.

Esto se configura una vez para toda la app. **[Mostrar en este navegador](/settings?s=suggest&find=Show%20in%20this%20browser)** es la excepción: lo conserva cada navegador, así que puedes desactivar las palabras grises en un dispositivo y mantenerlas en otro. Un agente también puede cambiarlo para los navegadores que muestran su sesión.

### Qué tan segura debe ser

Cada sugerencia tiene una probabilidad de ser correcta, y solo se muestra cuando esa probabilidad es lo bastante alta. **[Seguridad antes de mostrar](/settings?s=suggest&find=How%20sure%20before%20showing)** fija el listón:

| Opción | Qué muestra |
| --- | --- |
| **Más** (la predeterminada) | Más sugerencias, y más de ellas son erróneas. |
| **Equilibrado** | El punto medio, con la meta de unas cuatro sugerencias correctas de cada diez mostradas. |
| **Más segura** | Menos sugerencias, y más de ellas son correctas. |

Un agente también puede subir aún más el listón, para mostrar solo las más seguras. **[Mostrar la palabra siguiente](/settings?s=suggest&find=Show%20the%20next%20word)** desactiva la segunda palabra más tenue, de modo que solo se muestra el resto de la palabra que estás escribiendo. Dentro de un texto el listón nunca está por debajo de Equilibrado, y las palabras mal escritas tienen un listón propio (unas cuatro correctas de cada cinco mostradas).

El listón con el que arranca la app se midió con textos de otras personas, y después se ajusta al tuyo.

- Cada sugerencia, se muestre o no, se compara con la palabra que acabas escribiendo, y solo se guarda un recuento: qué tan seguro estaba el modelo y si acertó, nunca ningún texto. Una palabra que dejas sin terminar, o que corriges con Retroceso antes de que se mostrara, no se cuenta.
- Cuando se han juzgado 400 sugerencias de un tipo (de ambos modelos juntos, del modelo de lenguaje solo o del modelo pequeño solo), ese tipo obtiene un listón propio, fijado para que la proporción de correctas entre las mostradas sea la que elegiste.
  - Nunca es menor que un tercio del listón de la propia app ni mayor que una vez y media este.
  - Lo que escribiste hace poco cuenta más que lo que escribiste hace mucho.
- Bajo la opción, una línea dice cómo va esto, **Aprendiendo de tu escritura (120 de 400)**, y cuando termina, **La seguridad necesaria está ajustada a tu escritura (900 respuestas juzgadas).**
- El recuento vuelve a empezar cuando la app trae una versión nueva del modelo pequeño, cuando se crea el primer modelo a partir de tu escritura y cuando [reinicias los números](#how-much-it-helps).

### Qué lee

Para adivinar, lee las palabras que escribiste antes del cursor y a qué estás respondiendo: la última respuesta del agente en un mensaje, o el texto que hay encima del párrafo en un documento.

- **[Palabras de lo que escribiste](/settings?s=suggest&find=Words%20of%20what%20you%20typed)**: cuántas de tus últimas palabras lee, de 20 a 200 (100 al principio). Más es más lento.
- **[Palabras de la respuesta o del documento](/settings?s=suggest&find=Words%20of%20the%20reply%20or%20document)**: cuántas palabras de la respuesta o del documento lee, de 0 a 200; con 0 no lee ninguna.
- **[Aprender de la conversación](/settings?s=suggest&find=Learn%20from%20the%20conversation)**: recoge las palabras y los nombres usados antes en la conversación mientras escribes un mensaje. Es independiente del aprendizaje de más abajo.
- **[Threads](/settings?s=suggest&find=Threads)**: cuántos hilos del procesador usan las sugerencias. **Automático** elige según los núcleos de la computadora.

### Aprender de lo que escribes

Por defecto, el modelo pequeño también aprende tus propias palabras: los nombres, los términos y la manera de escribir que usas, para que sus sugerencias se ajusten a ti. Esto ocurre en tu computadora, y lo que escribiste nunca sale de ella.

- El modelo aprendido se guarda en la carpeta de datos del motor y no se comparte con nadie más que con los programas de tu computadora que usan el motor.
- Cada ejecución de aprendizaje parte de nuevo del modelo pequeño que vino con la app y aprende de todo lo que has escrito (de la parte más reciente, si has escrito muchísimo), de modo que lo aprendido nunca se desvía de una ejecución a otra.
- El modelo que aprendió de ti sugiere en los idiomas en que escribes; en los demás idiomas lo hace el que vino con la app.

La configuración:

- **[Aprender de lo que escribo](/settings?s=suggest&find=Learn%20from%20what%20I%20write)** lo activa o desactiva.
- Aprende de las fuentes que dejes activadas:
  - **[De mis mensajes](/settings?s=suggest&find=From%20my%20messages)**: lo que les escribiste a los agentes, pero no en sesiones con la memoria desactivada ni en [sesiones confidenciales](/guide/sessions#keep-a-session-confidential), y tampoco lo que las apps, las tareas programadas u otras sesiones escribieron por ti.
  - **[De las respuestas de los agentes](/settings?s=suggest&find=From%20agents'%20replies)**. Desactívalo, por ejemplo, para que sus sugerencias sigan solo tu propio estilo.
  - **[De mis notas](/settings?s=suggest&find=From%20my%20notes)**: las notas de memoria que escribiste tú.
  - **[De mis documentos](/settings?s=suggest&find=From%20my%20documents)**: las páginas y los documentos que escribiste.
- **[Peso de mis propias palabras](/settings?s=suggest&find=Weight%20of%20my%20own%20words)** indica cuánto más cuenta lo que escribiste tú que el resto, de 1 (igual) a 16; 4 al principio.
- **[Cuándo aprende](/settings?s=suggest&find=When%20it%20learns)**: **Cada noche** (aproximadamente una vez al día, cuando llevas diez minutos sin escribir y la computadora tiene la memoria), **Cada semana** o **Solo cuando lo pida**.
  - Se ejecuta en segundo plano con la prioridad más baja, así que tu trabajo no se ralentiza, y continúa donde se quedó si se apaga la computadora.
  - Cada ejecución parte del modelo pequeño que vino con la app y aprende de todo lo que has escrito, de su parte más reciente (aproximadamente las últimas tres millones de palabras, años de escritura), de modo que nunca se desvía.
  - Se omite una ejecución si no se ha escrito nada desde la anterior, salvo después de una actualización que trae un modelo pequeño nuevo: la siguiente ejecución vuelve a aprender a partir de él aunque no se haya escrito nada nuevo.
  - En una computadora sin tarjeta gráfica una ejecución puede tardar horas. La primera vez que aprende **En el procesador**, el motor también descarga Python y la versión para procesador de PyTorch (unos 200 MB) en su propia carpeta, y la ejecución espera a que termine, con la línea bajo el interruptor indicándolo.
  - **[Threads para aprender](/settings?s=suggest&find=Threads%20for%20learning)** limita el procesador que puede usar, y una ejecución nunca usa más de 8 threads.
  - Una ejecución necesita unos 2,3 GB de memoria en su punto máximo (antes llegaba a 6,8 GB) y solo empieza cuando hay 3 GB de memoria libres; **Volver a entrenar ahora** dice por qué cuando no los hay.
- **[Aprender en la tarjeta gráfica](/settings?s=suggest&find=Learn%20on%20the%20graphics%20card)** (activado por defecto) permite que una ejecución use la tarjeta gráfica de la computadora cuando la hay, muchas veces más rápida que el procesador: una tarjeta NVIDIA con al menos 4 GB libres y ocupada menos de la mitad, o una Mac con Apple silicon.
  - Cuando tienes varias tarjetas, toma la que tiene más memoria libre y no está usando ningún otro programa.
  - Cuando un programa que ejecuta modelos, como vLLM u Ollama, está en todas las tarjetas, comparte una tarjeta cuyo programa esté inactivo (menos de un 20 % ocupada, mirándolo tres veces con un segundo de separación) y deja 2 GB más libres a su lado; mientras esos programas trabajan, la ejecución aprende en el procesador.
  - La primera vez en una tarjeta NVIDIA, el motor descarga la versión de PyTorch para ella, unos 2,5 GB, en su propia carpeta, y la ejecución espera a que termine, con la línea bajo el interruptor indicándolo.
  - Si la tarjeta no se puede configurar o falla durante una ejecución, esa ejecución continúa de inmediato en el procesador y la tarjeta se deja en paz durante un día; la configuración dice por qué. Desactívalo para aprender siempre en el procesador.
- **[Volver a entrenar ahora](/settings?s=suggest&find=Retrain%20now)** vuelve a aprender de todo lo que has escrito, de inmediato, partiendo del modelo pequeño que vino con la app.
- **[Olvidar lo aprendido](/settings?s=suggest&find=Forget%20what%20it%20learned)** elimina el modelo hecho a partir de tu escritura, después de que lo confirmes, y vuelve al que vino con la app. Vuelve a aprender la próxima vez que le toque, a menos que hayas desactivado el aprendizaje.

La línea bajo el interruptor dice qué modelo pequeño está en uso, cuándo aprendió por última vez, cuánto lleva una ejecución de aprendizaje y dónde aprende (**En la tarjeta gráfica: …** o **En el procesador**).

Mientras una ejecución está en marcha, esa línea tiene **Pausar** y **Detener**:

- **Pausar** detiene la ejecución donde está y conserva lo que ha aprendido hasta ahora. La línea dice entonces **En pausa al 45 %** con **Reanudar** y **Detener**.
  - Nada la vuelve a poner en marcha por sí solo, ni siquiera la programación, hasta que pulses **Reanudar** (**Volver a entrenar ahora** hace lo mismo), incluso después de reiniciar la app.
  - **Reanudar** continúa desde donde se detuvo, con los mismos textos que estaba leyendo.
- **Detener** pregunta primero, y luego descarta lo que esta ejecución ha aprendido hasta ahora (el modelo que usas ahora se queda) y la siguiente ejecución espera su tiempo habitual.

Desactivar el aprendizaje, o **Olvidar lo aprendido**, también termina una ejecución en pausa.

### Cuánto te ayuda

Bajo **Cómo te está ayudando**, en la misma sección, dos líneas muestran lo que las sugerencias han hecho por ti hasta ahora:

- las **pulsaciones ahorradas** (y qué parte de lo que escribes representan);
- cuántas sugerencias fueron **correcto** de las que se juzgaron, con cuántas tomaste con Tab.

Cómo se cuenta:

- Una sugerencia es correcta cuando la tomaste (Tab, o → para dos palabras) o escribiste tú mismo la palabra gris entera; es incorrecta cuando escribiste otra cosa mientras se mostraba.
- Una que ocultaste con Esc, o que desapareció cuando hiciste clic en otro sitio, enviaste el mensaje o moviste el cursor, no es ni una cosa ni la otra.
- Cada Tab o → ahorra las letras que añade, menos la tecla que pulsaste. Las palabras tomadas dentro de un texto también cuentan.
- Una vez que se ha marcado una palabra mal escrita, una línea añade cuántos **errores de escritura** corregiste con Tab o un toque, de los marcados.

**Mostrar los detalles** añade un selector de **Período de tiempo**: **Hoy**, **7 días**, **30 días**, **12 meses** y **Todo el tiempo**, con los mismos números del que elijas (**Todo el tiempo** dice desde cuándo se cuenta; los 7 días, los 30 días y los 12 meses cuentan hoy y los días anteriores). Este navegador recuerda tu última elección. Con un motor de Grayling más antiguo, que no tiene 30 días ni 12 meses, solo se ofrecen los períodos que tiene. **[Reiniciar los números](/settings?s=suggest&find=Reset%20the%20numbers)** los vuelve a empezar desde cero, después de que lo confirmes. Solo se guardan recuentos, nunca lo que escribiste. Reiniciar también vuelve a empezar el [ajuste de qué tan segura debe ser](#how-sure-it-must-be).

## Dictar un mensaje

El micrófono del cuadro de mensaje (en la página de inicio y en cada sesión) convierte lo que dices en texto dentro de tu mensaje. Nada se envía por sí solo: lo revisas y lo envías como de costumbre.

![El panel de dictado sobre el cuadro de mensaje: el tiempo, las palabras oídas hasta ahora, el chip del idioma y Hecho](images/documents-voice-dictate.webp)

1. Haz clic o toca el micrófono.
2. Habla. Un panel sobre el cuadro de mensaje muestra el tiempo, las palabras oídas hasta ahora (o, cuando el servidor reconoce la voz, "Grabando…" con barras que siguen tu voz) y el idioma que escucha.
3. Haz clic en **Hecho**, o en el micrófono otra vez. Las palabras se unen a lo que ya habías escrito (con el servidor, antes aparece un momento "Convirtiendo tus palabras en texto…").

El chip de idioma del panel ("DE", "PT-BR") cambia el idioma mientras hablas; sigue en el nuevo. Cuando el servidor reconoce la voz, una grabación se detiene sola a los 10 minutos.

El micrófono aparece solo donde el dictado puede funcionar: cuando el navegador reconoce la voz por sí mismo (Chrome, Edge, Safari), o cuando lo hace el servidor (consulta [Reconocimiento de voz en el servidor](/guide/documents-voice#speech-recognition-on-the-server)).

```mermaid
flowchart TD
  A[Tocas el micrófono] --> B{¿Puede este navegador reconocer la voz por sí mismo?}
  B -- Sí --> C{¿Está Reconocer con en El servidor?}
  C -- No --> D[El navegador convierte tus palabras en texto mientras hablas]
  C -- Sí --> E[Tu grabación va al servidor]
  B -- No --> F{¿Está activado el reconocimiento de voz en el servidor?}
  F -- Sí --> E
  F -- No --> G[No aparece ningún micrófono]
  E --> H[Las palabras llegan cuando paras]
```

Cuando no puede empezar, te dice por qué y qué hacer:

- **El micrófono necesita una conexión segura**: los navegadores solo lo permiten en una dirección HTTPS, o en localhost en la propia computadora. Abre Hydor mediante una dirección HTTPS (consulta [Teléfonos, otras máquinas y cómo compartir](/guide/devices)).
- **El micrófono está bloqueado para este sitio**: permítelo en la configuración de sitios del navegador (en un iPhone: **aA** en la barra de direcciones y después **Configuración del sitio web → Micrófono**), y vuelve a intentarlo.
- **No se encontró ningún micrófono**, o **El micrófono está ocupado** (otra app lo está usando).
- **El reconocimiento de voz está desactivado aquí**: en un iPhone, activa el Dictado en Configuración → General → Teclado; o deja que el servidor reconozca la voz.
- **Este navegador no puede grabar**: usa una versión actual de Chrome, Edge, Firefox o Safari.

Cada una de estas notas tiene un botón **Configuración de voz**, que abre Configuración → Voz.

## Configurar la voz

Todo lo relativo a la voz está en **[Configuración → Capacidades → Voz](/settings?s=voice)** (en un teléfono: Configuración y después **Voz**). Tiene tres partes.

![Configuración → Capacidades → Voz: dictado, reconocimiento de voz en el servidor y lectura en voz alta](images/documents-voice-voice-settings.webp)

### Dictado

**[Dictado](/settings?s=voice&find=Dictation)** indica primero lo que puede hacer este navegador:

- Un navegador que reconoce la voz por sí mismo muestra tus palabras mientras hablas. Puede enviar tu voz a su fabricante para hacerlo (Chrome a Google, Safari a Apple). Para mantener tu voz en tu máquina, activa whisper.cpp más abajo y elige el servidor.
- Un navegador que no puede reconocer la voz por sí mismo dicta mediante el servidor, una vez activado el reconocimiento de voz en el servidor.

Después:

- **[Idioma que hablas](/settings?s=voice&find=Language%20you%20speak)**: **Igual que este navegador**, o uno de 56 idiomas y regiones. El dictado escucha en ese idioma, y el modo manos libres habla y escucha en él.
- **Reconocer con**: **Este navegador** (las palabras aparecen mientras hablas) o **El servidor** (privado con whisper.cpp; las palabras llegan cuando paras). Solo aparece cuando ambos son posibles.

El idioma y **Reconocer con** se guardan en este navegador, así que cada uno de tus dispositivos tiene los suyos.

### Reconocimiento de voz en el servidor

**[Reconocimiento de voz en el servidor](/settings?s=voice&find=Speech%20recognition%20on%20the%20server)** es para los navegadores que no pueden reconocer la voz por sí mismos, o para mantener tu voz en tu máquina. Está desactivado hasta que lo actives, y antes no se descarga nada. Se configura una sola vez para la app, en todos los dispositivos. En **Dónde se ejecuta**, elige una de tres opciones:

- **Desactivado**.
- **En esta máquina**: whisper.cpp se ejecuta en la computadora que ejecuta Hydor, en su GPU cuando tiene una que whisper.cpp pueda usar (la de un Mac, o una GPU NVIDIA) y si no en su procesador, y tu voz se queda ahí.
  - **Modelo**: consulta la tabla de más abajo.
  - **Idiomas**: **Cualquier idioma** (sigue el idioma que hablas) o **Solo en inglés** (un poco más preciso en inglés).
  - **Activar · descargar …** indica cuánto se descarga: el modelo y, la primera vez, el propio whisper.cpp (cuando ya está todo, elegir **En esta máquina** lo activa al instante). Una barra muestra la descarga; **Cancelar** la detiene y desactiva el reconocimiento de voz en el servidor.
  - En Linux la app descarga un whisper.cpp ya compilado, que se ejecuta en el procesador.
  - En un Mac, y donde el ya compilado no funciona, compila whisper.cpp en esta computadora, lo que requiere un compilador de C++ y CMake (en Debian o Ubuntu: `sudo apt install build-essential cmake`; en un Mac: `xcode-select --install` y después `brew install cmake`). En un Mac se compila para la GPU del Mac (Metal).
  - Un whisper.cpp propio en la computadora (uno compilado para tu GPU, por ejemplo) se usa tal cual.
  - **Una GPU NVIDIA** en Linux: whisper.cpp no tiene una versión ya compilada para ella, así que cuando el dictado funciona en el procesador, la app compila una para la GPU en segundo plano, con el kit de herramientas CUDA de NVIDIA (`nvcc`).
    - Una barra muestra cuánto falta (tarda de 5 a 20 minutos); mientras tanto el dictado funciona en el procesador, y después en la GPU.
    - Sin el kit de herramientas, una nota lo indica, con **Comprobar de nuevo** para cuando lo hayas instalado; si la compilación falla, el motivo aparece con **Reintentar**, y el dictado se queda en el procesador.
  - Cuando está listo: "Listo: whisper.cpp … con el modelo Base. Tu voz se queda aquí.", y debajo dónde se ejecuta, tal como lo indicó whisper.cpp la última vez que se ejecutó (prueba un segundo de silencio en cuanto está listo): "Se ejecuta en la GPU: Apple M2 Pro (Metal)." o "Se ejecuta en el procesador de esta máquina."
  - Si la GPU falla (por quedarse sin memoria, por ejemplo), esa grabación se hace en el procesador, la nota explica el motivo, y la GPU se vuelve a probar unos minutos después. **Probar** comprueba que responde y con qué velocidad. Si algo falló, el motivo aparece con **Reintentar**.
  - Elegir otro modelo mientras está activado descarga ese modelo.
- **Un servicio**: cualquier servicio con la dirección de voz a texto de OpenAI (`/audio/transcriptions`): el propio OpenAI, o un servidor de tu red (Speaches, LocalAI, el servidor de whisper.cpp, uno con GPU). Las grabaciones se le envían.
  - **Configuración** (después **Editar**) en la fila del servicio abre un formulario: **Dirección** (como `https://api.openai.com/v1`), **Clave de API** (la mayoría de los servidores de tu red no necesitan ninguna) y **Modelo** (`whisper-1` a menos que indiques otro).
  - **Guardar y activar** (después **Guardar**); **Probar** en su fila una vez activado; y **Quitar la clave** en su menú **⋯** una vez guardada una clave. Una vez guardado un servicio, elegir **Un servicio** otra vez cambia a él al instante.

Los modelos que whisper.cpp puede usar en esta máquina:

| Modelo | Tamaño | Cómo oye |
| --- | --- | --- |
| **Diminuto** | 74 MB | El más rápido; de vez en cuando entiende mal una palabra |
| **Base** (el predeterminado) | 141 MB | Rápido y suficientemente bueno para la mayoría de los dictados |
| **Pequeño** | 465 MB | Oye mejor; unos segundos por frase en una CPU |
| **Media** | 1,4 GB | Oye mejor que todos; lento sin una CPU rápida |

Un grupo, **En esta máquina**, con su tamaño total, enumera lo que whisper.cpp dejó en esta computadora: el propio whisper.cpp ("compilado aquí para Metal" o "para CUDA" cuando la app lo compiló para una GPU) y cada modelo con su tamaño, el que está en uso marcado como "en uso".

Sus menús:

- El menú **⋯** de un modelo tiene **Quitar** (quitar el que está en uso desactiva el reconocimiento de voz en el servidor, tras confirmarlo).
- **Quitar todo**, en el menú **⋯** del propio grupo, quita whisper.cpp y sus modelos; aparece mientras el reconocimiento de voz en el servidor está desactivado o usa un servicio.

### Lectura en voz alta

**[Lectura en voz alta](/settings?s=voice&find=Read%20aloud)**: el altavoz de una respuesta te la lee, omitiendo su código. Cada navegador guarda su propia voz y velocidad (el (i) del grupo lo indica).

- **Voz**: **Automático** (la voz del navegador para el idioma que hablas), o cualquier voz que tenga este navegador, primero las de tu idioma. Cada una indica su idioma, y "en línea" cuando necesita internet.
- **Velocidad**: de 0,5× a 2×.
- **Pruébalo**: **Reproducir una muestra** lee una frase con esa voz y velocidad.

Si el navegador no puede leer texto en voz alta, la sección lo indica.

## Escuchar una respuesta en voz alta

1. Señala una respuesta: aparece un altavoz en su esquina superior derecha, junto al botón de copiar.
2. Haz clic en él. Una barra sobre el cuadro de mensaje muestra **Leyendo en voz alta**, qué parte de cuántas, y las primeras palabras de la respuesta.
3. Pausa y reanuda la lectura desde la barra, o deténla ahí o con el altavoz.

![La barra sobre el cuadro de mensaje que dice Leyendo en voz alta, con la parte en que va y las primeras palabras de la respuesta](images/documents-voice-readaloud.webp)

Lee la respuesta como palabras sencillas: el código se omite, los enlaces se leen por sus palabras, las direcciones web por su sitio y las tablas fila por fila. Empezar otra respuesta detiene la primera, y salir de la conversación la detiene. El altavoz aparece cuando señalas con un ratón; en un teléfono, el modo manos libres te lee las respuestas ("Léeme la respuesta").

## Hablar con la app con manos libres

El modo manos libres es para cuando no puedes mirar la pantalla, por ejemplo mientras caminas: hablas, la app lo hace y te dice lo que hizo, y después vuelve a escuchar. Empieza sesiones, les pasa tus palabras, te dice cómo van, responde a sus aprobaciones y te lee sus resultados.

![La pantalla de manos libres: la sesión que sigue, el botón redondo grande que dice Escuchando, y lo que oyó](images/documents-voice-handsfree.webp)

### Empezarlo y terminarlo

- En una sesión, el botón de auriculares del cuadro de mensaje (**Manos libres**, junto al micrófono) lo abre, siguiendo esa sesión.
- En la página de inicio, el mismo botón lo abre sin seguir ninguna sesión en particular.
- En el cuadro de búsqueda (Ctrl+K, ⌘K en un Mac), la acción **Hablar con manos libres** también lo abre.

Ocupa toda la pantalla, dice "Te escucho", y pide al dispositivo que mantenga la pantalla encendida mientras está abierto. Arriba ves la sesión que sigue (o "Habla con Hydor"). Debajo ves lo que oyó, entre comillas, y su respuesta.

El botón redondo grande muestra lo que está haciendo: **Escuchando…**, **Trabajando en ello…**, **Hablando** o **En pausa: toca para escuchar**.

- Toca el botón redondo mientras habla para interrumpirlo; tócalo en otros momentos para pausar o seguir escuchando.
- Para terminarlo, di "Adiós" (o "Chao", "Eso es todo", "Deja de escuchar", "Terminar manos libres", "Salir"), o toca la cruz de la esquina superior derecha.

### Qué puedes decir

- **Empezar una sesión**: "Empieza una sesión para planificar mi fin de semana en Creta". Empieza como lo haría la página de inicio: con el programa, modelo, esfuerzo, permisos, agente y proyecto que elegiste allí la última vez, en una carpeta de tarea nueva (o en la carpeta que elegiste allí por última vez). A partir de entonces sigue esa sesión.
- **Decirle algo a una sesión**: "Dile que use unidades métricas". Las palabras van a la sesión que sigue, como tu mensaje.
- **Preguntar cómo van las cosas**: "¿Cómo van mis sesiones?". Dice qué está trabajando, qué te necesita y qué pregunta, y qué terminó hace poco.
- **Escuchar el resultado**: "Léeme la respuesta". Dice la última respuesta de la sesión que sigue (o, cuando no sigue ninguna, de la sesión más ocupada o más reciente). Una respuesta larga llega resumida, en tres a cinco frases; cuando la app se muestra en un idioma distinto del inglés, cada respuesta llega resumida en ese idioma.
- **Responder a una aprobación**: "Aprobar" o "Rechazar", cuando la sesión que sigue (o, cuando no sigue ninguna, cualquier sesión) espera un simple sí o no. Una pregunta, un plan o un formulario hay que responderlos en la pantalla, y te lo dice.
- **Detener el trabajo**: "Detener" detiene lo que está haciendo la sesión que sigue (no termina el modo manos libres).
- **Cambiar**: nombra otra sesión ("Hablemos del viaje a Creta") y sigue esa.
- Pregunta sobre la app, o sobre cualquier otra cosa: responde brevemente, o te pregunta cuando no está seguro.

### Lo que te dice por sí solo

- Cuando termina la sesión que sigue: "… ha terminado. Di “léela” para escuchar la respuesta."
- Cuando cualquier sesión te necesita: "… te necesita: …", y después "Di aprobar o rechazar" para un simple sí o no, o "Respóndela en la pantalla". Entonces sigue esa sesión, así que "Aprobar" la responde.
- Cuando cualquier sesión se detiene con un error: "… se detuvo con un error."

Deja de escuchar para decir esto, y después vuelve a escuchar. Las sesiones de tus otras máquinas no se anuncian.

### Conviene saber

- El modelo auxiliar entiende lo que dices ([Configuración → Agentes → Modelos → Modelo auxiliar](/settings?s=models&find=Helper%20model)). Si no se puede acceder a él, las palabras sencillas siguen funcionando: "estado", "aprobar" o "sí", "rechazar" o "no", "detener", "leer", "empezar …"; cualquier otra cosa va a la sesión que sigue, o empieza una nueva sesión cuando no sigue ninguna.
- Responde en el idioma en que se muestra la app (Configuración → General → Idioma), y escucha en el idioma que hablas (Configuración → Voz), y si no, en el idioma de la app.
- Habla con la voz y la velocidad de [Lectura en voz alta](/guide/documents-voice#read-aloud).
- Necesita un navegador que pueda leer en voz alta, y una forma de escuchar: el reconocimiento de voz del propio navegador (Chrome, Edge, Safari), o el reconocimiento de voz en el servidor. Los auriculares aparecen solo donde puede funcionar.
  - Con el servidor, cada cosa que dices termina tras un segundo y medio de silencio (media hora como máximo… en realidad, medio minuto como máximo), y vuelve a escuchar tras 15 segundos de silencio.
- Si el micrófono no está permitido o no hay ninguno, lo dice una vez y se pone en pausa: permítelo en el navegador y después toca para escuchar.

## Pregunta a un agente

- "¿Cómo hago que quepa una página completa de un PDF en la pantalla?"
- "Rellena el formulario ~/Downloads/visa-application.pdf con mis datos de mi perfil y pídeme el resto."
- "Escribe la fecha de hoy y mi nombre en las líneas de ~/Documents/permission-slip.pdf, y marca Sí."
- "Saca las páginas 3 a 5 de ~/Documents/contract.pdf y ponlas en un archivo aparte."
- "Revisa el código de `src/app.ts:42` y dime qué hace."
- "Prepara ahora las sugerencias de palabras, antes de que escriba, y avísame cuando estén listas."
- "Haz que las sugerencias de palabras muestren solo las que tengan más seguridad, y no la palabra siguiente."
- "Evita que las sugerencias de palabras aprendan de las respuestas de los agentes, y haz que aprendan solo cuando yo lo pida."
- "Pausa el aprendizaje de las sugerencias de palabras y reanúdalo esta noche." / "Detén el aprendizaje que se está ejecutando."
- "¿El aprendizaje de las sugerencias de palabras usa la tarjeta gráfica? Si no, ¿por qué?" / "Haz que las sugerencias de palabras aprendan solo con el procesador."
- "¿Se está ejecutando el modelo de lenguaje de las sugerencias de palabras? Si no, ¿por qué?"
- "Desactiva las sugerencias de palabras solo en este navegador."
- "¿Cuántas pulsaciones de teclas me han ahorrado las sugerencias de palabras?" / "¿Cuántas erratas corregí con Tab?"
- "Deja de marcar las erratas, pero mantén las palabras en gris." / "No sugieras palabras dentro de un texto."
- “Activa Corregir frases completas en las sugerencias de palabras.” / “¿Se pueden corregir frases completas en esta computadora? Si no, ¿por qué?”
- "Olvida las palabras que te dije que dejaras tal como las escribí."
- "¿Las sugerencias de palabras ya han ajustado a mi forma de escribir el nivel de seguridad que necesitan?"
- "Activa el reconocimiento de voz en esta computadora, con el modelo Pequeño."
- "Usa mi servidor de voz en http://192.168.1.20:8000/v1 para el dictado, con el modelo whisper-large-v3."
- "¿Qué modelos whisper hay en esta computadora y cuánto espacio ocupan? Quita los que no se usan."
- "¿El dictado se ejecuta en mi GPU? Si no, ¿por qué?"
- "¿Qué modelos de imagen usan ahora los agentes para la mayoría de las imágenes y para las sencillas, y cuánto cuesta aproximadamente una imagen con cada uno?"
- "Cambia el modelo de imagen para la mayoría de las imágenes por el más barato que pueda editar imágenes."
- "Usa Recraft V4.1 Flash para las imágenes sencillas."
- "Configura las herramientas de imagen en esta computadora."
- "¿Las herramientas de imagen se ejecutan aquí en la tarjeta gráfica? Si alguna se ejecuta en la CPU, ¿por qué?"
- "Haz un ícono plano de una bicicleta en #0f766e y #f59e0b, como un dibujo que se vea nítido a cualquier tamaño."
- "Haz un gráfico de ~/data/sales.csv con barras mensuales, 2025 frente a 2026, y señala el salto de primavera."
- "Busca tres fotos gratuitas de los tranvías de Lisboa para mis diapositivas de viaje, con sus créditos."
- "Quita el fondo de ~/Pictures/mug.jpg."
- "Borra al hombre de la izquierda de beach.jpg; si se ve borroso, haz que lo haga un modelo de imagen."
- "Recorta ~/Pictures/team.jpg a 16:9, hazla un poco más brillante y difumina las caras del fondo."
- "Recorta demo.mp4 a la parte que va del 0:12 al 0:40, pon 'Nuestra nueva app' al principio y haz también un GIF."
- "Quita los eh y las pausas largas de interview.m4a, reduce el siseo de fondo y súbelo al volumen de un pódcast."
- "Evita que los agentes creen imágenes."
- "¿Qué modelos de video generan sonido y cuánto cuesta un segundo con cada uno?"
- "Haz que los agentes usen Kling para los videos."
- "Evita que los agentes creen videos."
- "¿Qué modelo de música usan los agentes y cuánto cuesta una canción?"
- "Usa ElevenLabs v3 para las locuciones, con la voz George."
- "Evita que los agentes creen audio."
