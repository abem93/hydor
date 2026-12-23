# Plugins

Un plugin aporta a los agentes lo que necesitan para un tipo de trabajo, todo a la vez: habilidades, herramientas, unas pocas líneas de instrucciones, archivos propios y todo lo que necesite tener instalado. Cada agente que inicia la app recibe los plugins que activas: Claude Code, Codex, Custom y los demás por igual.

Este tema trata de los plugins que vienen con la app, de cómo añadir otros desde un enlace, un archivo o una carpeta, de cómo crear y compartir los tuyos, y de los plugins propios de Claude Code y de Codex.

![Configuración → Plugins: tus plugins y los que vienen con la app](images/plugins.webp)

## Qué es un plugin

Un plugin es una carpeta que puede contener:

- **Habilidades**: métodos escritos que los agentes cargan cuando una tarea lo requiere. Se unen a la [biblioteca de habilidades](/guide/skills) mientras el plugin está activado.
- **Herramientas**: servidores de herramientas (servidores MCP) que dan nuevas capacidades a los agentes, como leer texto en imágenes o consultar una base de datos. Un servidor se ejecuta en esta computadora, o es un servicio que está en una dirección.
- **Instrucciones**: unas pocas líneas que se añaden a las instrucciones propias de cada agente mientras el plugin está activado.
- **Archivos propios**: datos, plantillas, imágenes o scripts que usan sus habilidades y herramientas.
- **Lo que necesita**: otros plugins, paquetes de Python o Node, programas en esta computadora, archivos que descargar y claves de tu bóveda.

Los plugins usan el formato abierto Agent Plugins, que otras herramientas (VS Code, Cursor, Codex, OpenHands…) también leen. Aquí también se pueden añadir plugins hechos para Claude Code: sus habilidades y herramientas llegan a todos los agentes.

## Abrir la página de Plugins

Ve a **Configuración → Agentes → Plugins** ([ábrela](/settings?s=plugins)). En un teléfono, abre Configuración y toca **Plugins** en Agentes.

![El menú Añadir de la página de Plugins: Crear un plugin, Crear uno con un agente, Desde un enlace, Desde un archivo .zip y Desde una carpeta](images/plugins-add.webp)

Arriba hay tres pestañas:

- **Todos los agentes**: los plugins de esta app, para todos los agentes.
- **Claude Code** y **Codex**: los plugins propios de cada agente (consulta [los plugins propios de Claude Code y de Codex](#claude-codes-and-codexs-own-plugins)).

En **Todos los agentes** verás:

- Un cuadro de búsqueda y el botón **Añadir** junto al título de la sección, con **Crear un plugin**, **Crear uno con un agente**, **Desde un enlace**, **Desde un archivo .zip** y **Desde una carpeta**.
- Mientras se añade o se configura un plugin, sus pasos, tal como ocurren.
- **Tus plugins**: los que has añadido, cada uno con su interruptor y un menú **⋯** (**Detalles**, y **Cambiarlo** para uno que hiciste tú o que usas desde una carpeta).
  - La (i) junto al título indica que estos funcionan con todos los agentes.
  - Un plugin que hiciste tú muestra **Tuyos**; uno que añadiste desde un enlace, un archivo o la carpeta de otra persona muestra **Agregados por ti**.
- **Vienen con la app**: los plugins integrados que aún no has añadido, cada uno con **Añadir**.

Cada plugin muestra su nombre y versión, para qué sirve, qué aporta («1 habilidad · 1 servidor de herramientas») y todo lo que le impide funcionar por completo: falló su configuración, falta un programa que necesita, no hay una clave guardada. Haz clic en el nombre de un plugin (o en **⋯ → Detalles**) para abrirlo.

También puedes encontrar plugins desde el cuadro de búsqueda (Ctrl+K, ⌘K en Mac): aparecen en **Plugins**.

## Añadir un plugin que viene con la app

1. En **Vienen con la app**, haz clic en **Añadir** en su fila, o ábrelo y haz clic en **Añadir**.
2. Sus pasos aparecen arriba en la página: primero se añade y luego se configura (sus paquetes y descargas). Queda activado en cuanto está listo.

Un plugin que necesita otros plugins los trae consigo: se añaden primero, y la página del plugin indica cuáles antes de que lo añadas.

## Los plugins que vienen con la app

| Plugin | Qué hace | Lo que necesita o configura |
| --- | --- | --- |
| **Audio y video** | Convierte, recorta, une, comprime e inspecciona audio y video, extrae el sonido, iguala el volumen de un pódcast, acorta las pausas largas, corta una grabación a partir de una lista de las partes que se conservan, crea clips verticales, GIF y miniaturas, añade subtítulos y descarga contenido multimedia sobre el que tienes derechos. | ffmpeg en esta computadora (su página explica cómo conseguirlo). Instala yt-dlp en su propio entorno. |
| **Libros electrónicos** | Lee los detalles, el contenido y el texto de un EPUB, crea un EPUB válido con portada e índice a partir de un manuscrito en Markdown o HTML, y lo comprueba o repara antes de enviarlo a Kindle, Apple Books o Kobo. | Instala en su propio entorno los paquetes de Python que necesita. Con EPUBCheck en esta computadora también ejecuta la comprobación que usan las tiendas, y con pandoc admite además archivos de Word. |
| **Game development** | Comprueba, prueba y compila proyectos de juegos locales. Exporta hojas de sprites con Aseprite y mapas con Tiled. | Python 3.9 o posterior. Para ejecutar herramientas nativas, necesitas Linux o macOS y el comando de la herramienta que uses. |
| **Documentación de bibliotecas** | Documentación actualizada y ejemplos de código de bibliotecas y frameworks de programación, del servicio de Context7, para que los agentes escriban código para la versión que usas. | No se instala nada; las consultas van a Context7. |
| **Grabaciones de reuniones** | Convierte la grabación de una reunión, una llamada o una entrevista en notas: un resumen, decisiones, tareas con responsables y fechas, preguntas abiertas y un correo de seguimiento, cada uno con el momento en que se dijo. | Trae consigo **Voz a texto**. |
| **Python para datos** | Un Python propio con pandas, NumPy, SciPy, Matplotlib, openpyxl y PyArrow, para analizar tablas y crear gráficos sin instalar nada en tu propio Python. | Su propio entorno de Python. |
| **Voz a texto** | Convierte grabaciones, notas de voz y videos en texto y subtítulos en esta computadora, con Whisper, en unos 100 idiomas. | Trae consigo **Audio y video**; sus modelos se descargan una sola vez, la primera vez que se usa cada uno. Más abajo se explica lo de la tarjeta gráfica. |
| **Bases de datos SQLite** | Herramientas para mirar dentro de bases de datos SQLite, consultarlas con seguridad, modificarlas de una sola vez y pasar datos de y a archivos CSV. | Solo Python 3. |
| **Texto de imágenes** | Lee el texto de imágenes, fotos de documentos, capturas de pantalla, recibos y PDF escaneados, en esta computadora. | Más abajo se explica lo de la tarjeta gráfica. |

El plugin **Game development** está activado por defecto. Sus habilidades están disponibles automáticamente para los agentes. Al iniciar el agente, Hydor carga las herramientas MCP del plugin si le has pedido que cree un juego o si Hydor reconoce el proyecto actual como un proyecto de juego. Si desactivas o eliminas el plugin en **Plugins**, Hydor recuerda tu elección. Conectar un editor o un servicio de pago es un paso aparte y opcional.

**Voz a texto** y **Texto de imágenes** usan la tarjeta gráfica cuando hay una, y si no, la CPU:

- **Voz a texto**: con una tarjeta gráfica NVIDIA, su configuración añade las bibliotecas CUDA de NVIDIA (unos 1,3 GB). Un Mac transcribe con su CPU: este Whisper no admite la GPU de Apple.
- **Texto de imágenes**: con una tarjeta NVIDIA, su configuración añade la versión para GPU de ONNX Runtime con las bibliotecas CUDA de NVIDIA (unos 2 GB), o usa la tarjeta de un Mac mediante Core ML.
- Ambos también funcionan con la CPU cuando la tarjeta falla, e indican el motivo.

## Abrir un plugin

Haz clic en un plugin. Su ventana muestra:

![La ventana de un plugin: de dónde viene, para qué sirve, lo que ofrece a los agentes y lo que necesita](images/plugins-window.webp)

- de dónde viene (**Viene con la app**, un enlace, un archivo, **Hecho aquí** o una carpeta), su autor, licencia y sitio web;
- su interruptor, una vez añadido: **Activado para todos los agentes** o **Desactivado**;
- para qué sirve;
- **Lo que ofrece a los agentes**: sus habilidades (con cuándo se usa cada una), sus servidores de herramientas (qué ejecuta cada uno, o dónde está) y sus instrucciones; y qué agentes lo reciben;
- **Lo que necesita**, cada cosa con una marca de verificación o una cruz: otros plugins, paquetes de Python y Node, archivos que descargar, programas en esta computadora (con cómo conseguir uno que falte) y claves (con **Añadirlo** para una que aún no está guardada);
- sus propios archivos, los problemas de su carpeta si los hay, y **Acerca de**: su propia descripción;
- para un plugin que añadiste, su carpeta y su carpeta de datos.

Un plugin que añadiste tiene un menú **⋯** al final:

- **Cambiarlo**, para los plugins que hiciste tú o que usas desde una carpeta.
- **Obtener la última versión**, para uno que viene de un enlace.
- **Configurarlo de nuevo**.
- **Empaquetar en un .zip**.
- **Mostrar su carpeta**, **Mostrar en Finder**, **Mostrar en el Explorador de archivos** o **Mostrar en la carpeta** (en la app de escritorio; consulta [Trabajar con archivos y carpetas](/guide/files-git#work-with-files-and-folders)).
- **Quitar**.

## Lo que necesita un plugin y su configuración

Cuando un plugin necesita paquetes o descargas, al añadirlo se configuran en una carpeta de datos propia, nunca para toda la computadora:

- Los **paquetes de Python** van a un entorno de Python propio (creado con uv cuando esta computadora lo tiene, y si no, con las herramientas del propio Python). En una computadora con una GPU NVIDIA, un plugin puede añadir los paquetes que necesita para ejecutarse allí, como las bibliotecas CUDA de NVIDIA; si no se instalan, funciona con la CPU.
- Los **paquetes de Node** van a una carpeta propia, instalados sin ejecutar sus scripts de instalación.
- Los **archivos** se descargan en su carpeta de datos y se comprueban con su huella digital cuando el plugin da una.

A los agentes se les indica dónde están su Python, sus paquetes y sus archivos, y sus servidores de herramientas los encuentran primero. Las herramientas de un plugin llegan a los agentes solo cuando su configuración ha terminado.

```mermaid
flowchart TD
  A[Añades el plugin] --> B[Primero se añaden los plugins que necesita]
  B --> C[Sus paquetes y descargas se configuran en su propia carpeta de datos]
  C -- funcionó --> D[Activado: sus habilidades y herramientas llegan a los agentes]
  C -- falló --> E[La fila lo indica y la ventana tiene Reintentar]
  E --> C
  D -- la app o el plugin cambia lo que necesita --> F[Configurarlo de nuevo]
  F --> C
```

Si falla la configuración, la fila del plugin lo indica. Su ventana muestra el motivo, con **Reintentar**, y **Mostrar lo que imprimió** muestra la salida completa.

Cuando cambia lo que necesita un plugin (por una actualización de la app o del plugin), se vuelve a configurar: los integrados lo hacen solos, los demás cuando haces clic en **Configurarlo de nuevo**.

Los programas que necesita (como ffmpeg) no se instalan por ti: uno que falte aparece con cómo conseguirlo. Una clave que necesita viene de tu bóveda, por su nombre: añádela en [Apps → Apps conectadas → Claves](/apps/connected?tab=keys). Sus servidores de herramientas reciben la clave; los agentes nunca la ven.

## Activar o desactivar un plugin

Usa el interruptor de su fila o de su ventana. Desactivado, los agentes dejan de recibir sus habilidades, herramientas e instrucciones a partir de su siguiente sesión; sigue añadido, con su configuración, para volver a activarlo.

- Desactivar un plugin que otros necesitan desactiva también esos: la app pregunta antes y los nombra.
- Activar un plugin activa los plugins que necesita.

## Añadir un plugin desde un enlace, un archivo o una carpeta

Los plugins de otro origen entran por el menú **Añadir**. Ves lo que un plugin ofrece y necesita antes de que se instale nada.

![El cuadro Añadir un plugin en su pestaña Desde un enlace, con un repositorio escrito y el campo para una rama o una carpeta](images/plugins-link.webp)

1. Haz clic en **Añadir** y luego en **Desde un enlace**, **Desde un archivo .zip** o **Desde una carpeta**.
2. Indica:
   - **Desde un enlace**: un repositorio de Git que contenga un plugin, como owner/repo (para GitHub) o su dirección, o un enlace a la carpeta del plugin en GitHub. **Una rama, o una carpeta dentro del repositorio…** admite una rama o etiqueta, y una carpeta.
   - **Desde un archivo .zip**: un plugin empaquetado en un .zip, aquí o en otro sitio. Elígelo o suéltalo en el cuadro.
   - **Desde una carpeta**: una carpeta de esta computadora. El plugin se usa donde está: los cambios hechos en su carpeta llegan a las nuevas sesiones, lo que conviene a un plugin que estás creando.
3. Haz clic en **Verlo**. Verás lo que el plugin ofrece a los agentes y lo que necesita, qué plugins integrados trae consigo y los que necesita y la app no tiene (en ese caso no se puede añadir hasta que añadas esos).
4. Haz clic en **Añadir** (o en **Reemplazarla**, cuando ya hay aquí un plugin con su nombre; sus datos se conservan).

Sus pasos aparecen mientras se configura. No se puede añadir un plugin con el nombre de uno integrado: cámbiale el nombre en su plugin.json.

## Crear un plugin propio

Un plugin propio se crea en la app, en unas pocas pestañas, sin archivos que escribir a mano.

![El editor de un plugin hecho aquí, en su pestaña Habilidades: una habilidad y los botones Escribir una habilidad y Copiar una tuya](images/plugins-make.webp)

1. Haz clic en **Añadir** y luego en **Crear un plugin**.
2. Ponle un **Nombre** y para qué sirve, y haz clic en **Crearla**. Queda añadido y activado, y se abre su editor.
3. Rellena sus pestañas y luego haz clic en **Guardar**:
   - **Unos**: el nombre que ve la gente, su versión (súbela cuando compartas una nueva), para qué sirve, su grupo y su imagen.
   - **Habilidades**: **Escribir una habilidad** (su nombre, grupo, cuándo usarla y sus instrucciones), o **Copiar una tuya** de tus habilidades. Haz clic en una habilidad para cambiarla.
   - **Herramientas**: **Agregar un servidor de herramientas**, ya sea **Un programa de aquí** o **Una dirección**.
     - **Un programa de aquí**: el programa que se inicia, sus argumentos uno por línea y su entorno como líneas NOMBRE=valor.
     - **Una dirección**: la dirección de un servidor MCP y sus encabezados.
     - Usa `${PLUGIN_ROOT}` para la carpeta del plugin y `${PLUGIN_DATA}` para su carpeta de datos: los argumentos de un servidor pasan a ser `${PLUGIN_ROOT}/files/server.py`, por ejemplo.
   - **Necesita**: paquetes de Python, paquetes de Node, programas, claves, otros plugins y archivos que descargar, uno por línea.
   - **Archivos**: **Añadir archivos** pone archivos en él (cada uno de hasta 50 MB, 200 MB en total); la papelera quita uno. Los archivos se añaden y se quitan al instante, sin **Guardar**.
   - **Instrucciones**: unas pocas líneas que recibe cada agente mientras el plugin está activado.

Al guardar se comprueba todo primero: una habilidad debe indicar cuándo usarla, el programa de un servidor de herramientas es un solo programa (no una línea de shell), y así sucesivamente; la app indica qué corregir. Cuando cambiaron sus paquetes, se vuelve a configurar.

Los plugins que creas se guardan en la carpeta de datos de la app (plugins/mine). Para cambiar uno más tarde, ábrelo y elige **Cambiarlo** en su menú **⋯**.

**Crear uno con un agente** abre una nueva sesión con el comienzo de una petición («Ayúdame a crear un plugin para Hydor que…»): di qué debe hacer, y el agente lo escribe, lo comprueba y lo añade desde su carpeta con tu visto bueno.

## Compartir un plugin

- **Como archivo**: abre el plugin y luego **⋯ → Empaquetar en un .zip** (o **Empaquetar en un .zip** en su editor). Cualquiera lo añade con **Añadir → Desde un archivo .zip**. Su configuración no se empaqueta: se hace de nuevo donde se añade.
- **Como enlace**: pon su carpeta en un repositorio de Git (en GitHub, por ejemplo). Cualquiera lo añade con **Añadir → Desde un enlace** y recibe tus nuevas versiones con **Obtener la última versión**.
- **A tus otras máquinas**: los plugins que elijas se mantienen iguales en otra máquina de [Configuración → Máquinas](/settings?s=machines). Si cada uno está activado y su configuración se quedan en cada máquina (consulta [Mantener sincronizadas las habilidades, los plugins y las conexiones](/guide/devices#keep-skills-plugins-and-connections-in-step)).

Otras herramientas que leen el formato Agent Plugins también pueden usar sus habilidades y servidores de herramientas. Las partes que solo lee esta app (lo que necesita, sus instrucciones) se guardan en su parte `com.naget.agent`, que ellas ignoran.

## Actualizar o quitar un plugin

| Plugin procedente de | Cómo se actualiza |
| --- | --- |
| La app | Los plugins integrados se actualizan con la app. |
| Un enlace | **⋯ → Obtener la última versión** lo descarga de nuevo y lo configura si sus requisitos cambiaron. |
| Un archivo .zip | Añade el archivo más reciente; reemplaza al anterior. |
| Una carpeta | Los cambios de la carpeta llegan solos a las nuevas sesiones. |

Para quitar uno: **⋯ → Quitar** y luego confirma.

- Los plugins que lo necesitan también se quitan (la app los nombra antes).
- Sus paquetes y descargas se eliminan.
- Un plugin que hiciste aquí se elimina junto con su carpeta: empaquétalo antes en un .zip para conservar una copia.
- Un plugin usado desde una carpeta tuya se queda en su carpeta.

## Qué agentes reciben un plugin

Cada sesión que la app empieza recibe los plugins que están activados, configurados y cuyos plugins necesarios también están activados:

- sus **habilidades** a través de la biblioteca de habilidades, como las demás (consulta [Qué agentes reciben qué habilidades](/guide/skills#which-agents-get-which-skills)). Una habilidad con un nombre que la biblioteca ya tiene se deja fuera: la ventana de su plugin indica qué habilidad reciben los agentes en su lugar;
- sus **servidores de herramientas** como servidores MCP, iniciados en la carpeta del plugin con sus propios paquetes;
- sus **instrucciones**, con una línea sobre dónde están sus paquetes y archivos.

Un plugin puede ser solo para algunos agentes; su ventana indica para cuáles. Las sesiones que ya están en marcha reciben los cambios de un plugin desde su siguiente inicio.

Una [app](/guide/apps#what-an-app-needs-on-this-computer) puede necesitar un plugin: se ejecuta solo mientras ese plugin está activado, sus agentes reciben las habilidades y herramientas del plugin, y sus pasos pueden llamar a las herramientas del plugin.

## Los plugins propios de Claude Code y Codex

Claude Code y Codex tienen plugins propios, de sus marketplaces, que solo ellos usan. Cada uno tiene una pestaña en la página Plugins:

- **Claude Code**:
  - **Instalada**: cada una con su interruptor y **Desinstalar**.
  - **Examinar**: busca en los marketplaces, primero los más instalados, **Instalar**.
  - **Marketplaces**: añade uno por propietario/repositorio, una dirección de Git o una carpeta; quita uno.
- **Codex**:
  - **Agregados a Codex**: cada uno con **Quitar**.
  - **Encontrar más**: busca en los marketplaces de Codex, **Añadir**.
  - **Marketplaces**: añade, **Actualizar** o quita uno.

Sus habilidades aparecen en la página Habilidades, bajo las habilidades propias del agente. Para usar un plugin de Claude Code con todos los agentes, añádelo a los plugins de esta app con **Añadir → Desde un enlace**.

## Plugins y seguridad

Los servidores de herramientas de un plugin ejecutan programas en esta computadora como si fueras tú, y todos los agentes reciben sus instrucciones. Añade solo plugins de personas de confianza.

Mira lo que un plugin ofrece y necesita antes de añadirlo: la app lo muestra antes de instalar nada. Los plugins que vienen con la app están hechos y comprobados con ella.

Las claves nunca van en un plugin: un plugin nombra las claves que necesita, y sus servidores las obtienen de tu bóveda mientras se ejecutan.

## Pregunta a un agente

- “Usa Game development para ejecutar la escena principal de mi proyecto de Godot y dime si arranca.”
- "¿Qué plugins tengo y qué ofrece cada uno a los agentes?"
- "Añade el plugin Speech to text y transcribe ~/Recordings/standup.m4a."
- "Desactiva el plugin Library docs."
- "Crea un plugin con las tres habilidades de redacción de nuestro equipo y empaquétalo en un .zip."
- "Añade el plugin que está en github.com/acme/agent-tools/tree/main/plugins/invoices."
- "¿Por qué el plugin Text from pictures dice que su configuración falló?"
