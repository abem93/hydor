# Proyectos y conocimiento

Un proyecto mantiene unidas las piezas de un trabajo: sus sesiones, una carpeta para sus archivos (y otras carpetas tuyas con las que trabaja), lo que los agentes recuerdan sobre él (notas, una wiki y documentos propios), las pautas que sigue cada agente del proyecto, habilidades propias, el agente con el que empiezan sus sesiones y agentes propios.

El Conocimiento compartido reúne los documentos y las carpetas que añades una sola vez para que todas las sesiones puedan buscar en ellos y citar el archivo y la página que leyeron.

Este tema trata de la página Proyectos, los detalles de un proyecto, cómo crear y usar proyectos y grupos, sus habilidades propias, cómo compartir un proyecto con otras personas, cómo enviarlo a otra máquina y los documentos en los que buscan los agentes.

![La página de un proyecto: sus sesiones, sus archivos más recientes y lo que recibe cada sesión, bajo sus pestañas](images/projects.webp)

Las listas de sesiones del proyecto agrupan las tareas secundarias debajo de su sesión principal, con un contador que puedes desplegar. Las revisiones internas, las ayudas de comandos y los subagentes del programa permanecen en la conversación principal y la bandeja. El límite de sesiones recientes se aplica a las principales; las ejecuciones programadas siguen en el historial del proyecto.

## Qué es un proyecto

Un proyecto es un trabajo con todo lo que le pertenece, como los Proyectos de ChatGPT o de Claude. Una declaración de impuestos, una tesis, un jardín, un sitio web: cada uno puede ser un proyecto. En la página de inicio eliges un proyecto por su nombre en lugar de una carpeta, y cada sesión que empiezas en él:

- **trabaja en la carpeta del proyecto**. Se le indica al agente que esa carpeta contiene los archivos del proyecto y que guarde allí lo que cree para él, y con tu primer mensaje recibe lo que hay en ella ahora (primero lo que cambió más recientemente).
  - También trabaja con las otras carpetas con las que trabaja el proyecto, donde estén: Claude Code trabaja en ellas como en su propia carpeta, y a los demás agentes se les dice dónde están;
- **sigue las pautas del proyecto**: lo que todo agente del proyecto debe saber, como para quién es el trabajo, cómo trabajar y qué tener en cuenta (consulta [Pautas de los agentes](/guide/guidelines));
- **recibe las habilidades propias del proyecto** junto con tu biblioteca de habilidades: métodos escritos sobre cómo se hace su trabajo, que los agentes cargan cuando una tarea lo requiere (consulta [Dar habilidades propias a un proyecto](#give-a-project-skills-of-its-own));
- **empieza con el agente del proyecto**, cuando el proyecto tiene uno (consulta [Agentes](/guide/agents));
- **recuerda lo que aprendieron las sesiones anteriores del proyecto**: los agentes guardan notas sobre un proyecto según su carpeta, así que las sesiones de un proyecto las comparten (consulta [Memoria](/guide/memory));
- **busca en los documentos propios del proyecto** y también en el conocimiento compartido, a menos que el proyecto lo desactive (consulta [Qué sesiones buscan en qué conocimiento](#which-sessions-search-which-knowledge)).

Las sesiones pertenecen a un proyecto según dónde trabajan. Toda sesión que trabaja en la carpeta del proyecto, o en una carpeta dentro de ella, está en el proyecto, sin importar dónde se empezó: en Hydor, en Claude Code o en Codex.

- Cuando la carpeta de un proyecto está dentro de la de otro, el proyecto interior se queda con ella.
- Una sesión en un worktree cuenta para la carpeta a partir de la cual se creó el worktree.
- Un proyecto cuya carpeta es tu carpeta personal solo recibe las sesiones que están en la propia carpeta personal.

Por eso, al crear un proyecto para una carpeta en la que ya trabajas, sus sesiones anteriores pasan a él de inmediato (la barra lateral las muestra bajo el proyecto, no como un grupo de carpeta).

Una sesión que Hydor empieza en la carpeta de un proyecto (desde la página de inicio, una tarea programada, una app o la API) empieza dentro del proyecto, con sus pautas, habilidades y conocimiento desde el primer turno. También puedes pasar una sesión a otro proyecto tú mismo, sin cambiar dónde trabaja: consulta [Pasar una sesión a otro proyecto](#move-a-session-to-another-project).

Un proyecto también puede reunir otros proyectos. Eso es un **grupo**: consulta [Reunir proyectos en un grupo](#bring-projects-together-in-a-group).

## Abrir los detalles de un proyecto

Dónde se muestran los detalles de un proyecto depende de dónde estés. En la sección **Proyectos** (la página Proyectos o la página de un proyecto) son la página propia del proyecto. Desde cualquier otro sitio (una sesión, Configuración…) se abren en una ventana sobre la página en la que estás, que queda detrás, atenuada. Hay varias formas de llegar:

- **Desde la página Proyectos**: haz clic en la tarjeta de un proyecto (consulta [Encontrar todos tus proyectos](#find-all-your-projects)). Se abre la página del proyecto.
- **Desde la barra lateral**: en la lista de sesiones, haz clic en el nombre del proyecto en su encabezado. Su menú ⋯ también tiene **Detalles del proyecto**, como primer elemento.
  - En un teléfono, abre primero la barra lateral, porque es un panel deslizante, y luego toca el nombre: el panel se cierra y los detalles ocupan la pantalla.
  - La flechita junto al nombre pliega o despliega las sesiones del proyecto.
- **Desde el cuadro de búsqueda**: escribe el nombre del proyecto en el cuadro de búsqueda (Ctrl+K, o ⌘K en una Mac) y elígelo. En la sección Proyectos se abre su página; en otro sitio, la ventana.
  - Un proyecto sin sesiones todavía no tiene encabezado en la barra lateral, así que esta vía y la página Proyectos son las formas de llegar a él (un proyecto que acabas de crear se abre solo).
- **Desde un enlace**: un enlace a un proyecto en una notificación o en la respuesta de un agente, abierto desde otra página, también abre la ventana sobre ella.
- **Por su dirección**: escribir o recargar `/projects/<id>`, con una pestaña después si quieres, abre la página del proyecto.

La página y la ventana muestran lo mismo:

- **El encabezado**, en el color del proyecto: su marca y su nombre, y debajo de ellos de qué trata (su carpeta cuando no tiene descripción; un grupo dice «Reúne» y los nombres de sus proyectos).
  - En la página del proyecto, primero hay una flecha arriba a la izquierda (**Todos los proyectos**).
  - A la derecha, **Nueva sesión** empieza una sesión en el proyecto (en un teléfono, el lápiz) y **Más** (⋯) tiene el menú del proyecto (consulta [El menú del proyecto](#the-projects-menu)).
  - La ventana también tiene ✕, que la cierra.
- **Sus pestañas**: **Resumen**, **Archivos**, **Juego** (en proyectos individuales), **Memoria**, **Habilidades**, **Agentes**, **Reglas** y **Configuración** (consulta [Los detalles de un proyecto](#a-projects-details)).

**En la página del proyecto**, la flecha vuelve a la página Proyectos, y también lo hace el botón Atrás del navegador; no hay ✕. La pestaña en la que estás aparece en la dirección de la página (`/projects/<id>/files`, `/projects/<id>/memory`…), así que al recargar o seguir un enlace se conserva.

Una carpeta que abres en la pestaña **Archivos** también aparece en la dirección, y Atrás sale de ella. Un enlace ahí a otro proyecto (uno que reúne un grupo) abre la página de ese proyecto. Al eliminar el proyecto vuelves a la página Proyectos.

**La ventana** se cierra con ✕, con Esc o con un clic en la página atenuada fuera de ella. Ir a otra página también la cierra: por ejemplo, abrir un documento desde la pestaña **Archivos** o seguir un enlace. En un teléfono la ventana ocupa toda la pantalla. Esc cierra primero un menú o un cuadro de diálogo sobre la ventana, y después la propia ventana.

## Encontrar todos tus proyectos

Abre **Proyectos** desde la barra de iconos o ve a [/projects](/projects). En el teléfono, busca el icono entre las herramientas del panel lateral. En una pantalla ancha la lista sigue visible junto al proyecto abierto. Selecciona su nombre para ver el **Resumen** o **Todos los proyectos** para ver las tarjetas y las **Sesiones recientes**. El número junto a cada nombre indica cuántas sesiones tiene.

![La página Proyectos: una tarjeta por proyecto, con sus sesiones, archivos, trabajo reciente y lo que costaron sus últimas semanas](images/projects-list.webp)

- **Nuevo proyecto** crea uno (consulta [Crear un proyecto](#make-a-project)). Su ▾ tiene **Nuevo proyecto** y **Nuevo grupo de proyectos…**, que necesita dos proyectos para reunir (consulta [Crear un grupo](#make-a-group)).
- **Buscar un proyecto** filtra las tarjetas mientras escribes, por nombre, descripción y carpeta.
- El botón que está a su lado las ordena: **Actividad reciente** (primero el proyecto con trabajo más reciente, el orden habitual), **Nombre** o **Más sesiones**. Este navegador recuerda tu elección.

Cada tarjeta muestra:

- **Grupo** para un grupo, y **De Claude Code** o **De Codex** para un proyecto que Hydor encontró (consulta [Proyectos encontrados en Claude Code y Codex](#projects-found-in-claude-code-and-codex));
- su nombre, de qué trata (un grupo dice «Reúne» y los nombres de sus proyectos) y su carpeta;
- **Sesiones**, **Archivos guardados** y **Documentos** con sus cantidades. Selecciona un número para abrir la lista de sesiones, **Archivos** o **Memoria** filtrada por documentos. La tarjeta también muestra las habilidades propias del proyecto y con cuántas personas lo compartes.
- «2 en curso» mientras sus sesiones están trabajando, y un punto cuando una sesión terminó desde la última vez que miraste;
- cuándo trabajó por última vez, barras pequeñas con los mensajes de sus últimas cuatro semanas y lo que costarían los tokens de esas semanas a precios de la API, como «$12,40» (apunta con el cursor para ver cuántos tokens son; consulta [Cómo se estiman los costos](/guide/usage#how-costs-are-estimated)).

El lápiz inicia una sesión en el proyecto. **Más** (⋯) abre el menú del proyecto.

- **Abrir su carpeta en Archivos** y, en la app de escritorio, **Mostrar en Finder**, **Mostrar en el Explorador de archivos** o **Mostrar en la carpeta**.
- **Solo sus sesiones en la barra lateral**.
- **Compartir con otras personas**.
- **Enviar a otra máquina…**, cuando tienes otra máquina (consulta [Enviar un proyecto a otra máquina](#send-a-project-to-another-machine)).
- **Eliminar el proyecto** (consulta [El menú del proyecto](#the-projects-menu)).

Un proyecto sincronizado con una copia en otra máquina muestra su estado en la tarjeta, en una línea como «Sincronizado con GPU box · hace 2 min».

Haz clic en cualquier otra parte de una tarjeta para abrir la página propia del proyecto, con una flecha de vuelta a todos los proyectos (consulta [Abrir los detalles de un proyecto](#open-a-projects-details)). Suelta archivos de tu computadora sobre una tarjeta para ponerlos en la carpeta del proyecto.

Bajo las tarjetas, **Carpetas en las que trabajas** muestra las carpetas en las que tus sesiones trabajaron últimamente y que todavía no pertenecen a ningún proyecto (consulta [Carpetas en las que trabajas y que aún no están en un proyecto](#folders-you-work-in-not-in-a-project-yet)). **Crear un proyecto** en una de ellas abre la ventana **Nuevo proyecto** con esa carpeta elegida; ✕ (**No es un proyecto: dejar de sugerirlo**) la quita de la lista para siempre. La lista se oculta mientras buscas.

Si todavía no hay proyectos, la página explica qué es un proyecto y ofrece **Nuevo proyecto**. Una búsqueda sin resultados lo indica.

## Crear un proyecto

La ventana **Nuevo proyecto** pide un nombre y el lugar donde van los archivos del proyecto; el resto es opcional.

![La ventana Nuevo proyecto: su nombre y color, dónde van sus archivos y Más opciones](images/projects-new.webp)

1. Abre la ventana desde cualquiera de estos lugares:
   - En la página Proyectos, haz clic en **Nuevo proyecto** (consulta [Encontrar todos tus proyectos](#find-all-your-projects)).
   - En la barra lateral, haz clic en el **+** al final del encabezado **Proyectos** (aparece cuando apuntas al encabezado, y siempre está visible en una pantalla táctil) y elige **Nuevo proyecto…**.
   - El botón de filtro de la barra lateral (**Filtrar y agrupar sesiones**) también tiene **Nuevo proyecto…**, y lo mismo el menú de carpetas de la página de inicio, junto a su encabezado **Proyectos** (consulta [Empezar una sesión en un proyecto](#start-a-session-in-a-project)).
   - El encabezado de una carpeta en la barra lateral tiene **Convertir en proyecto**, y también cada carpeta bajo **Carpetas en las que trabajas** en la página Proyectos (consulta [Carpetas en las que trabajas, aún sin proyecto](#folders-you-work-in-not-in-a-project-yet)).
2. Rellena la ventana:
   - **Nombre**: cómo llamas al proyecto, por ejemplo “Impuestos 2026”, “El jardín” o “Tesis”. Hasta 60 caracteres. Es el único campo obligatorio.
     - El cuadrado que está a su lado es la marca del proyecto, con el color que tendrá: haz clic en él para elegir otro de los ocho colores (ámbar, azul, verde, rosa, violeta, turquesa, naranja, pizarra). Si no eliges ninguno, los proyectos toman los colores por turnos.
   - **Dónde van sus archivos**: elige una de las dos opciones.
     - **En una carpeta nueva** (la opción habitual): la app crea para el proyecto una carpeta propia, con su nombre.
     - **En una carpeta que ya tengo**: un proyecto o una carpeta de documentos de esta computadora, que se queda donde está.
       - Debajo, **Usados hace poco, en ningún proyecto aún** muestra las carpetas en las que trabajaron tus sesiones hace poco, para elegirlas con un toque; o haz clic en **Elegir una carpeta…** y búscala por nombre o escribe su ruta.
       - Si la eliges con el nombre todavía vacío, el nombre de la carpeta pasa a ser el del proyecto. **Cambiar** permite elegir otra.
3. Si quieres, haz clic en **Más opciones** para ver el resto (un punto a su lado indica que hay algo rellenado):
   - **De qué trata**: una línea que se muestra bajo el nombre. Hasta 300 caracteres.
   - **Pautas de los agentes**: lo que debe seguir todo agente del proyecto, como para quién es el trabajo, cómo trabajar y qué tener presente: “Importes en EUR. Soy autónomo en Grecia.” Hasta 20.000 caracteres. Consulta [Pautas de los agentes](/guide/guidelines).
   - **Otras carpetas que usa**: más carpetas tuyas con las que trabajan sus agentes, donde están; no se copia nada. **Añadir una carpeta** añade una, hasta 12; ✕ vuelve a quitar una.
4. Activa **Un agente para él** para que se cree un agente para el proyecto (consulta [Agentes](#agents)); al principio está desactivado.
5. Haz clic en **Crear el proyecto**, o pulsa Enter en el campo del nombre.

Una carpeta nueva va dentro de una carpeta **Proyectos** junto a donde van las carpetas de tareas: “Impuestos 2026” obtiene `~/Hydor/Projects/taxes-2026`, a menos que hayas movido las carpetas de tareas a otro lugar (consulta [Mover las carpetas de tareas](/guide/agents#move-task-folders)). Si ese nombre ya existe, añade `-2`, `-3` y así sucesivamente.

Si lo creas desde la página Proyectos, se abre la página del nuevo proyecto. Si lo creas desde la barra lateral, sus detalles se abren en una ventana sobre la página en la que estás. Si lo creas desde la página de inicio, el nuevo proyecto queda elegido para la sesión que vas a empezar.

Después, otras dos cosas se establecen en la pestaña **Configuración** del proyecto: el agente con el que empiezan sus sesiones y los proyectos que reúne. Sus notas, su wiki y sus documentos están en la pestaña **Memoria**, sus habilidades en la pestaña **Habilidades**, y más carpetas en la pestaña **Archivos** (consulta [Los detalles de un proyecto](#a-projects-details)).

### Un proyecto para una carpeta que ya tienes

En la ventana **Nuevo proyecto**, elige **En una carpeta que ya tengo** bajo **Dónde van sus archivos** y luego la carpeta: el proyecto trabaja en ella y no se crea ninguna carpeta nueva. Un agente también puede hacerlo: “Crea un proyecto llamado Tienda para ~/code/shop”.

- Las sesiones que ya trabajaron en esa carpeta se unen al proyecto de inmediato.
- La carpeta propia de un proyecto no se puede cambiar una vez creado el proyecto, pero sí las carpetas con las que trabaja: consulta [Archivos](#files).
- Si Hydor ya creó un proyecto con esa carpeta (consulta [Proyectos encontrados en Claude Code y Codex](#projects-found-in-claude-code-and-codex)), al crear tú un proyecto para ella ese proyecto pasa a ser tuyo tal como lo creas ahora, con tu nombre, color, descripción y pautas. Es el mismo proyecto con sus sesiones, y ya no indica dónde se encontró.

### Proyectos encontrados en Claude Code y Codex

Hydor muestra las sesiones que tuviste en Claude Code y Codex fuera de Hydor: en una terminal, en VS Code, en la app de escritorio de Claude o en la app de Codex (consulta [La lista de sesiones](/guide/start#the-session-list)). Las carpetas en las que trabajas con ellos ahora se convierten solas en proyectos de Hydor, así que tu trabajo allí te espera como un proyecto, con sus sesiones.

- **Cuándo una carpeta se convierte en proyecto**: cuando al menos dos sesiones que iniciaste tú mismo en Claude Code o Codex trabajaron en ella, en una terminal, en VS Code, en la app de escritorio de Claude o en la app de Codex.
  - No cuentan las sesiones que ejecutó un script u otro programa (como `codex exec` o el Agent SDK), las que un agente inició para una parte de su trabajo (subagentes) ni las sesiones de Hydor.
  - Una sesión en una subcarpeta de un repositorio de Git cuenta para todo el repositorio.
- **Los proyectos propios de Codex**: los proyectos que tienes en la app de Codex, incluidas las carpetas que guarda para tus proyectos de ChatGPT, se convierten en proyectos cuando una sesión trabajó en una de sus carpetas. El proyecto toma el nombre que le da Codex, su primera carpeta como carpeta propia del proyecto y sus otras carpetas como las carpetas con las que trabaja el proyecto.
- **Lo que se deja fuera**: tu carpeta personal; las carpetas ocultas (salvo las de los proyectos propios de Codex); las carpetas temporales; las carpetas que la app crea para sí misma (carpetas de tareas, ejecuciones de apps, worktrees y sus datos); las carpetas que marcaste como **No es un proyecto**; y las carpetas que un proyecto ya tiene: su carpeta propia, una con la que trabaja o una carpeta dentro de ellas.
- **Cuándo**: una vez que Hydor ha leído tus sesiones después de iniciarse, y luego en un minuto aproximadamente tras las nuevas sesiones.
- **Su nombre**: el nombre que le diste a la carpeta en la barra lateral (**Cambiar nombre**), si no el nombre del proyecto de Codex, si no el nombre de la propia carpeta. Si ya existe un proyecto con ese nombre, se antepone el nombre de la carpeta superior (“client/app”), y luego un número.
- **En la barra lateral**: su grupo es el grupo del proyecto, con su marca y su nombre y, después del nombre, las marcas de los programas en los que se encontró.
  - Apunta al nombre, o abre el **⋯** del encabezado, para ver de dónde vienen sus sesiones (**Iniciada fuera de Hydor**), como en el grupo de una carpeta.
  - Sus detalles se abren como los de cualquier proyecto (consulta [Abrir los detalles de un proyecto](#open-a-projects-details)); no indican dónde se encontró el proyecto.
- **Un proyecto como cualquier otro**: su carpeta propia es la carpeta donde se ejecutaron esas sesiones, y no se mueve ni se copia nada.
  - Tiene documentos, habilidades, pautas, un agente, archivos y opciones para compartir como cualquier proyecto, y puedes cambiarle el nombre, describirlo o eliminarlo.
  - Las habilidades propias de Claude Code en el `.claude/skills` de la carpeta aparecen en su pestaña **Habilidades** como antes, y los agentes siguen leyendo como antes el CLAUDE.md o AGENTS.md de la carpeta.
- **Si lo eliminas**, Hydor no lo vuelve a crear, y aun así puedes crear tú mismo un proyecto para esa carpeta (consulta [Eliminar un proyecto](#delete-a-project)).

Para ver qué proyectos llegaron así, busca las marcas de programa después del nombre de un proyecto en la barra lateral, o pregúntaselo a un agente.

### Carpetas en las que trabajas, aún sin proyecto

Una carpeta en la que trabajan dos o más de tus sesiones y que todavía no pertenece a ningún proyecto tiene en la barra lateral un grupo propio, bajo **Proyectos**, con el nombre de la carpeta. Apunta a su encabezado y abre su **⋯** para encontrar **Convertir en proyecto**: se abre la ventana **Nuevo proyecto** con esa carpeta elegida y su nombre ya rellenado. El mismo menú tiene **Cambiar nombre**, **Usar el nombre de la carpeta** (una vez que le hayas cambiado el nombre) y **Abrir en Archivos**.

Cuando creas tú mismo un proyecto para una carpeta (o desde la ventana **Nuevo proyecto**), las carpetas en las que tus sesiones trabajaron hace poco, en los últimos 90 días, o en las que cambiaron archivos mientras trabajaban en otro lugar, y que todavía no pertenecen a ningún proyecto, aparecen bajo **Usados hace poco, en ningún proyecto aún**, para elegir una con un toque (consulta [Crear un proyecto](#make-a-project)).

La página Proyectos muestra esas mismas carpetas bajo sus tarjetas, como **Carpetas en las que trabajas**, cada una con **Crear un proyecto** (consulta [Encontrar todos tus proyectos](#find-all-your-projects)). Las más usadas, y las más recientes, van primero. Una carpeta dentro de un proyecto guardado en Git cuenta como todo el proyecto.

Las carpetas en las que trabajas con Claude Code y Codex se convierten solas en proyectos, así que estas son sobre todo carpetas en las que trabajaste desde Hydor. Tu carpeta personal, las carpetas ocultas, las temporales y las carpetas que la app crea para sí misma (carpetas de tareas, ejecuciones de apps, worktrees) nunca se sugieren.

Cuando un proyecto tiene una carpeta, ya sea como propia o como una de las carpetas con las que trabaja, la carpeta sale de esta lista. Para que Hydor no convierta una carpeta en proyecto por su cuenta, díselo a un agente: guarda una lista de carpetas que no son proyectos, y al eliminar un proyecto su carpeta se añade a ella (consulta [Eliminar un proyecto](#delete-a-project)).

## Empezar una sesión en un proyecto

Empiezas una sesión en un proyecto desde el propio proyecto, o eligiéndolo en la página de inicio.

![El menú de carpetas de la página de inicio: los proyectos con trabajo más reciente, luego las carpetas y una carpeta de tarea nueva](images/projects-start.webp)

Hay dos maneras:

- **Desde el proyecto**: haz clic en el lápiz al final de su encabezado en la barra lateral, o en **Nueva sesión** en la parte superior de sus detalles (en un teléfono, el lápiz). Se abre la página de inicio con el proyecto elegido y con lo que elegiste en él antes; si todavía no has elegido nada ahí, con su agente cuando tiene uno.
- **Desde la página de inicio**, abre **Carpeta** o el proyecto actual en el cuadro de mensaje. El menú tiene dos listas cortas y un último elemento.
  - **Proyectos**: los cinco con trabajo más reciente (y el elegido, si no está entre ellos), cada uno con su marca, su nombre y su carpeta. **Nueva**, junto al encabezado, crea un proyecto y lo elige.
  - **Carpetas**: la carpeta en uso y las que usaste últimamente.
  - **Nueva carpeta de tarea**.
  - Escribe parte de un nombre en el campo de arriba para encontrar cualquier proyecto o cualquier carpeta.
  - La carpeta propia de un proyecto nunca aparece como carpeta: si la encuentras por su nombre o ruta, o la elegiste antes en la página de inicio como carpeta, es el proyecto, y la sesión trabaja en el proyecto.

Cuando eliges un proyecto, el chip muestra su marca y su nombre en lugar de una carpeta, y la sesión trabajará en la carpeta del proyecto.

Si todavía no has elegido nada para un proyecto, **Opciones → Agente** muestra el agente propio del proyecto si tiene uno, o **General**. El agente del proyecto puede sugerir un programa, un modelo y permisos. Si ya habías elegido algo para ese proyecto, se muestra tu selección. Puedes cambiar estos ajustes antes de escribir tu mensaje y pulsar **Inicio**.

Cada proyecto conserva sus propias elecciones en la página de inicio: su programa, modelo, esfuerzo, permisos, agente, memoria, límite de gasto, **Confidencial** y **Nuevo worktree** (consulta [Qué recuerda la página de inicio](/guide/sessions#what-the-start-page-remembers)). La página de inicio recuerda el proyecto para tu próxima sesión, en cualquier dispositivo que uses. Para volver a trabajar fuera de él, elige una carpeta o **Nueva carpeta de tarea** en el mismo menú. Si se elimina un proyecto que habías elegido, la página de inicio conserva su carpeta pero ya no el proyecto.

En un teléfono, el menú se abre como una hoja desde la parte inferior de la pantalla, con el título “Proyecto o carpeta donde trabajar”, y el teclado espera hasta que toques el campo.

Cuando la carpeta del proyecto es un repositorio de Git, el final del menú ofrece **Nuevo worktree**, como para cualquier carpeta de un repositorio: la sesión trabaja entonces en una rama propia, en una copia separada del repositorio (consulta [Sesiones](/guide/sessions)). Las sesiones que empiezas por voz en modo Manos libres empiezan en el lugar elegido por última vez en la página de inicio, con sus elecciones (consulta [Documentos, imágenes, videos y voz](/guide/documents-voice)).

## Mover una sesión a otro proyecto

Una sesión que empezaste en un proyecto, o en ninguno, puede pertenecer a otro. En la barra lateral, abre el menú de la sesión (**⋯** o clic derecho) → **Mover al proyecto** y elige el proyecto (un cuadro de búsqueda aparece a partir de ocho proyectos; el proyecto en el que está tiene una marca de verificación), o **Sin proyecto**. O arrastra su fila hasta el encabezado de un proyecto de la lista. Una línea del menú dice: “Sigue trabajando en su carpeta: solo cambia su proyecto.”

![El menú de una sesión con Mover al proyecto abierto: los proyectos entre los que elegir y Sin proyecto](images/projects-move.webp)

Lo que cambia y lo que no:

- **Su proyecto cambia**, así que desde su siguiente mensaje la sesión sigue las pautas del nuevo proyecto y recibe sus documentos, sus habilidades y lo que aprendieron las sesiones anteriores del proyecto. El historial propio de la sesión se queda como estaba.
- **Su carpeta de trabajo no cambia**: los archivos que crea siguen yendo donde estaba trabajando. Para trabajar en la carpeta del nuevo proyecto, empieza una sesión en ese proyecto.
- **Sale de su carpeta de la barra lateral**, porque una carpeta pertenece al proyecto en el que se creó. Si quieres, colócala después en una de las carpetas del nuevo proyecto (consulta [Ordenar las sesiones en carpetas](/guide/start#sort-sessions-into-folders)).
- **Sus sesiones de subagentes de Hydor se mueven con ella**, a cualquier profundidad.

Un mensaje indica adónde fue, con **Deshacer**. Para mover muchas sesiones a la vez, elígelas primero (consulta [Seleccionar varias sesiones](/guide/start#select-several-sessions)): **Mover al proyecto** en la barra hace lo mismo con todas ellas. Desde una terminal, `hydor sessions move` también lo hace (consulta [La terminal](/guide/terminal)).

## Los detalles de un proyecto

Ábrelos como se describe en [Abrir los detalles de un proyecto](#open-a-projects-details). Sus pestañas son **Resumen**, **Archivos**, **Juego** (en proyectos individuales), **Memoria**, **Investigación** (solo en un proyecto que tiene investigación: consulta más abajo), **Habilidades**, **Agentes**, **Reglas** y **Configuración**. En la página del proyecto, **Sesiones** muestra primero las conversaciones más recientes. **Archivos** cuenta una sola vez cada elemento guardado y cada archivo en el primer nivel de la carpeta del proyecto.

**Memoria** y **Habilidades** muestran un recuento, salvo en un teléfono, donde las pestañas omiten sus recuentos. En un teléfono (o en una ventana estrecha), las pestañas que no caben están bajo **Más** al final de la fila: tócala para ver un menú con ellas. Mientras una de ellas está abierta, su nombre aparece ahí en lugar de **Más**. Cada pestaña se muestra al instante.

### El menú del proyecto

**Más** (⋯) en el encabezado tiene:

- **Abrir su carpeta en Archivos**: la carpeta del proyecto en la página Archivos.
- **Mostrar en Finder**, **Mostrar en el Explorador de archivos** o **Mostrar en la carpeta**: en la app de escritorio, la carpeta del proyecto seleccionada en el administrador de archivos del sistema (consulta [Trabajar con archivos y carpetas](/guide/files-git#work-with-files-and-folders)).
- **Solo sus sesiones en la barra lateral**: la lista de sesiones muestra solo las sesiones del proyecto, igual que el filtro propio de la barra lateral (consulta [Mostrar las sesiones de un proyecto en la barra lateral](#show-one-projects-sessions-in-the-sidebar)). Vuelve a elegirlo para ver todas las sesiones.
- **Notificaciones**: **Todos**, **Solo cuando me necesite** o **Ninguno** para todas las sesiones del proyecto, cada opción durante una hora, hasta mañana por la mañana o hasta que la cambies (consulta [Silenciar una sesión o un proyecto](/guide/inbox#mute-a-session-or-a-project)). El mismo menú está en el encabezado del proyecto en la barra lateral.
- **Compartir con otras personas**: invita a alguien (un asesor, un estudiante) a ver el proyecto y comentar sus documentos en un enlace propio (consulta [Compartir un proyecto con otras personas](#share-a-project-with-people)).
- **Enviar a otra máquina…**: copia el proyecto a otra máquina que ejecute Hydor, muévelo allí, mantenlo sincronizado con una copia de allí, o vincúlalo con el proyecto de la misma carpeta que haya allí cuando ambas máquinas ya tengan esa carpeta (consulta [Enviar un proyecto a otra máquina](#send-a-project-to-another-machine)).
  - Aparece cuando tienes otra máquina en [Configuración → Máquinas](/settings?s=machines) o, en las páginas de esta misma máquina, mientras hay conectada una máquina que usa esta (consulta [Enviar a una máquina que usa esta](#send-to-a-machine-that-uses-this-one)), y no aparece para un grupo.
- **Copia de seguridad de la memoria…** abre el diálogo de copia de seguridad y restauración de este proyecto.
- **Añadir una máquina de sincronización…** añade otra máquina desde el Hydor que mantiene la sincronización. Si hay varias copias, usa el estado de sincronización para gestionar cada máquina.
- **Sincronizar ahora** y **Dejar de sincronizar**: solo para un proyecto que se mantiene sincronizado con una copia, o vinculado mediante una carpeta compartida. **Sincronizar ahora** aparece en la máquina que mantiene el vínculo (**Sincronizar de todos modos** en su lugar cuando se retiene una ronda), y **Dejar de sincronizar** en ambas (consulta [Mantener dos copias sincronizadas](#keep-two-copies-in-sync)).
- **Eliminar el proyecto** (consulta [Eliminar un proyecto](#delete-a-project)).

### Resumen

El proyecto de un vistazo, en tarjetas:

- **Jobs**, arriba, solo mientras el proyecto tiene [trabajos](/guide/jobs) en ejecución o en espera, o servidores que siguen en marcha: hasta seis (tres en un teléfono), con su progreso, el tiempo restante y lo que esperan.
  - Haz clic en uno para abrir su panel, con sus detalles y su salida; su menú ⋯ tiene **Detalles y salida**, **Abrir sesión** (**Abrir ejecución** para una ejecución de Experimentos), **Editar etiquetas…** y, para un trabajo en ejecución, **Mover a Servidores** (o **Mover a En ejecución**) y **Detener**.
  - **Todos los trabajos** (**Todos** y su número, cuando hay más de los que muestra la tarjeta) abre Jobs solo con los trabajos de este proyecto (consulta [Ver los trabajos de un proyecto](/guide/jobs#see-one-projects-jobs)).
  - La tarjeta de un grupo también tiene los trabajos de sus proyectos.
- **Sesiones**: las sesiones del proyecto (empezadas en él, o que trabajan en su carpeta, en Hydor, Claude Code o Codex), con primero la que trabajó más recientemente.
  - Cada una tiene el icono de su agente, su título, lo que hace mientras se ejecuta (**Funcionando**, **Te necesita**, **Listo**; no en un teléfono) y hace cuánto trabajó. Haz clic en una para abrirla.
  - Si hay más de seis, **Todos** muestra el resto.
  - Si aún no hay ninguna, indica que una nueva trabaja en la carpeta del proyecto, con sus pautas, documentos y habilidades, y tiene **Nueva sesión**.
- **Archivos**: los archivos más recientes del proyecto, hasta seis, como mosaicos con sus imágenes: lo que se conservó en el proyecto (páginas, documentos, diapositivas, imágenes…) y los archivos de la parte superior de su carpeta, con el último modificado primero (el archivo propio de algo conservado aparece allí una sola vez, como esa cosa).
  - Haz clic en uno para abrirlo. **Todos los archivos** abre la pestaña **Archivos**.
  - La tarjeta solo aparece mientras el proyecto tiene archivos.
- **Uso** (junto a ellas, arriba; debajo de ellas en un teléfono), cuando el proyecto ya tiene sesiones: lo que costarían los tokens de sus sesiones a precios de API (**Costo de API (est.)**), cuántos tokens leyeron y escribieron, y hasta cinco de sus modelos, el más costoso primero, cada uno con su costo, una barra con su proporción y sus tokens.
  - **30 días** o **Todo el tiempo** elige el período, y este navegador recuerda tu elección.
  - **Verlo en Actividad** abre la página Actividad solo para este proyecto (consulta [Ver lo que hicieron los agentes a lo largo del tiempo](/guide/usage#see-what-the-agents-did-over-time)).
- **Compartido con** (junto a ellas, debajo de ellas en un teléfono), cuando compartes el proyecto con alguien: cada persona, con sus iniciales y lo último que hizo (“Comentó en «Capítulo 3» · hace 2 h”, “Aún no lo ha abierto”). Haz clic en una, o en **Compartir**, para ver y cambiar con quién está compartido (consulta [Compartir un proyecto con otras personas](#share-a-project-with-people)).
- **Todas las sesiones de aquí** (junto a ellas, debajo de ellas en un teléfono): lo que recibe cada sesión del proyecto.
  - **Carpeta**: su carpeta y con cuántas más trabaja (haz clic para ir a la pestaña **Archivos**).
  - **Pautas**: el comienzo de sus pautas (haz clic para ir a **Configuración**).
  - **Memoria**: lo que recuerda, en una línea: “12 notas · 8 artículos · 5 documentos”, con los artículos solo mientras su memoria wiki está activada (haz clic para ir a la pestaña **Memoria**).
  - **Habilidades**: cuántas tiene propias.
  - **Empieza como**: su agente.
- **Los proyectos que reúne**, para un grupo: cada uno de sus proyectos, con cuántas sesiones tiene. Haz clic en uno para abrirlo.
- **De dónde vino**, bajo su carpeta en **Todas las sesiones de aquí**, para un proyecto enviado desde otra máquina: “Copiado de laptop · 27 nov” o “Movido de laptop · 27 nov”. Un proyecto que se mantiene sincronizado, o vinculado mediante una carpeta compartida, lo indica en su lugar bajo su nombre (consulta [Ver y controlar la sincronización](#see-and-control-the-syncing)).

### Archivos

Los archivos del proyecto: lo que se conserva en él, su carpeta y las otras carpetas con las que trabaja. La pestaña muestra una carpeta como lo hace la [página Archivos](/guide/files-git#browse-a-folder): abrir, elegir varios, arrastrar, y el menú de cada mosaico o fila. Un archivo se abre en una ventana sobre la página.

![La pestaña Archivos de un proyecto: las carpetas con las que trabaja, lo que conservó y los archivos de su carpeta como mosaicos con sus imágenes](images/projects-files.webp)

- Sobre la carpeta, un chip para cada una: la carpeta propia del proyecto, con el nombre del proyecto, y cada carpeta con la que trabaja, con su nombre. Haz clic en uno para mostrarla.
- **Adjuntar una carpeta** añade una carpeta tuya para que el proyecto trabaje con ella, donde está: búscala por nombre o escribe su ruta. No se copia nada. Hasta 12.
- ✕ en el chip de una carpeta la deja fuera del proyecto; la carpeta en sí queda como está. El mensaje tiene **Deshacer**.
- **Abrir en Archivos** abre la carpeta en la página Archivos. En la app de escritorio, **Mostrar en Finder**, **Mostrar en el Explorador de archivos** o **Mostrar en la carpeta** (en el menú del proyecto) la muestra en el administrador de archivos del sistema.

**Mosaicos y lista.** Los archivos se muestran como mosaicos con imágenes, a menos que elijas **Como lista** tú mismo (el interruptor al final de la barra recuerda tu elección en este navegador). Cada mosaico tiene una imagen arriba, una pequeña insignia con su tipo para documentos y similares (PDF, Word, Hoja, Diapositivas, Cuaderno…), su nombre y cuándo cambió (“Cambiado hace 2 h”); su ⋯ aparece cuando lo señalas con el cursor.

La imagen del mosaico depende del archivo:

| Archivo | Su imagen |
|---|---|
| Imágenes | la imagen misma |
| Videos | un fotograma |
| PDF | la primera página |
| Archivos de Word, PowerPoint, Excel y OpenDocument | la primera página, diapositiva o celdas |
| Páginas web y cuadernos | cómo se abre |
| Archivos de texto, Markdown, código, CSV y JSON | las primeras líneas |
| Cualquier otra cosa | el icono de su tipo |

La lista muestra las imágenes como pequeñas miniaturas en lugar de iconos (consulta [Explorar una carpeta](/guide/files-git#browse-a-folder)).

**Lo que conserva el proyecto.** Cada cosa conservada en el proyecto es también un archivo propio en la carpeta del proyecto, con el nombre de su título: las páginas, diseños, diapositivas, documentos, hojas de cálculo, documentos LaTeX, cuadernos y diagramas que hicieron los agentes y que conservaste, las páginas web guardadas, y las imágenes, videos y sonidos que conservaste.

Aparece en la cuadrícula entre los demás archivos, en la carpeta donde está su archivo, con una insignia que dice qué es, y un clic lo abre en su propio editor o visor (consulta [Lo conservado también son archivos](/guide/files-git#kept-things-are-files-too)).

Los tableros, cuyas tarjetas están activas, y cualquier otra cosa sin archivo propio aparecen al principio de la carpeta propia del proyecto (no en sus subcarpetas ni en las carpetas con las que trabaja), después de las carpetas y antes de los archivos, con lo más nuevo primero:

- Cada uno muestra su imagen y su tipo encima.
- Su menú ⋯ tiene lo que le corresponde, como **Editar**, **Cambiar nombre**, **Compartir con otras personas**, **Mover a otro proyecto**, **Duplicar** y **Eliminar**.
- El campo **Buscar en** que está encima los filtra junto con los archivos.

Lo que conservas en una sesión sin proyecto se queda con esa conversación (consulta [Conservar una página](/guide/library#keep-a-page)).

**Añadir archivos.**

- **Subir** en la barra sube archivos a la carpeta mostrada, tal como están; su flecha (**Más formas de subir**) tiene **Subir archivos** y **Subir una carpeta**, que trae la carpeta con sus archivos. Un archivo de Word, de hoja de cálculo o de LaTeX se abre en los editores propios de la app, como en la página Archivos.
- Suelta archivos o carpetas de tu computadora en cualquier parte de la pestaña: mientras están encima aparece “Suelta para añadir a «Tesis»”. En un teléfono, el **+** redondo de abajo (**Añadir a esta carpeta**) tiene los mismos elementos.
- **Nueva** tiene **Nueva carpeta**, **Nuevo archivo** y **Nuevo cuaderno**, **Subir archivos** y **Subir una carpeta**.
  - Debajo están las cosas que crea la app: **Documento**, **Diapositivas**, **Hoja de cálculo**, **Página**, **Diseño**, **LaTeX**, **Diagrama**, **Tablero** e **Imagen**. Cada una abre el diálogo Nueva de ese tipo, con este proyecto elegido (consulta [Crear una página](/guide/library#make-a-page)).
  - Si hay abierta una carpeta dentro de la carpeta del proyecto, lo nuevo se crea en esa carpeta.

Para añadir archivos desde otra parte de la app, usa **Añadir a un proyecto** en la página Archivos, en la ventana de un archivo o en las tarjetas de archivo de un agente: un archivo se copia en la carpeta del proyecto (o en una carpeta que elijas dentro de ella), y una carpeta se une a aquellas con las que trabaja (consulta [Añadir archivos a un proyecto](/guide/files-git#add-files-to-a-project)).

### Juego

Abre **Juego** en un proyecto individual. Hydor busca motores de juego y versiones para el navegador en los archivos del proyecto. Puedes conectar un editor en **Herramientas**. Si quieres usar servicios de pago, puedes configurarlos por separado.

El plugin **Game development** está activado por defecto. Sus habilidades están disponibles automáticamente para los agentes. Al iniciar el agente, Hydor carga las herramientas MCP del plugin si le has pedido que cree un juego o si Hydor reconoce el proyecto actual como un proyecto de juego. Si desactivas o eliminas el plugin en **Plugins**, Hydor recuerda tu elección.

- En **Reproducir**, abre una versión para el navegador o crea un juego de ejemplo en HTML con Phaser (2D) o Three.js (3D). Cada ejemplo carga su motor desde la CDN de jsDelivr. Usa **Guardar cambios** para conservar la velocidad y la semilla del ejemplo. Puedes deshacer el cambio mientras la vista previa esté abierta.
- Si el juego comunica su estado, puedes pausarlo y avanzar fotograma a fotograma. Selecciona **Grabar** para registrar tus acciones, juega y luego selecciona **Detener la grabación** y **Guardar prueba**. Al restaurar un punto de control, solo se recupera el estado del juego en ejecución.
- En **Pruebas**, reproduce una prueba guardada con su versión original del juego para ver si los objetos de la escena coinciden con los de la grabación en el último fotograma.
- En **Recursos**, puedes previsualizar modelos glTF o GLB con recursos incrustados, dividir una hoja de sprites en fotogramas y superponer el fotograma anterior como referencia. También puedes probar shaders de fragmentos y reproducir audio o video. En las escenas y prefabs de Godot y Unity guardados como texto, elige un objeto para ver sus propiedades.
- En **Diseño**, crea o abre `GAME.md` para documentar los controles, las referencias visuales y los objetivos de las pruebas de juego.

### Memoria

Lo que recuerda el proyecto, en una sola lista: sus notas, los artículos de su wiki, sus documentos y sus hallazgos. Un cuadro de búsqueda arriba los recorre todos a la vez, **Añadir** incluye una nota, archivos o una carpeta para mantener al día, y los chips **Todos**, **Notas**, **Wiki**, **Documentos** y **Hallazgos** acotan la lista.

Haz clic en una fila para abrirla a la derecha (en un teléfono ocupa el lugar de la lista). Un enlace a un chip abre el proyecto en él, y lo mismo hacen las direcciones de las antiguas pestañas Conocimiento y LLM Wiki.

![La pestaña Memoria de un proyecto: sus notas, artículos de la wiki, documentos y hallazgos en una sola lista](images/projects-memory.webp)

- **Notas**: las notas de memoria que los agentes guardaron sobre el proyecto, tal como las enumera [Configuración → Memoria](/settings?s=memory), con el perfil del proyecto primero. Son los datos breves con los que empieza cada sesión del proyecto (consulta [Memoria](/guide/memory)).
- **Wiki**: los artículos y las fuentes de la memoria wiki del proyecto, para leer. Los agentes la escriben; tú la lees aquí. El menú **⋯** tiene sus trabajos y **Actualizaciones de la wiki…** (consulta [Memoria wiki](/guide/wiki-memory#a-projects-memory-tab)).
- **Documentos**: los documentos propios del proyecto, que solo buscan sus sesiones, y las carpetas que mantiene al día. Consulta [Dar a un proyecto documentos propios](#give-a-project-documents-of-its-own).
  - Los documentos nuevos y modificados también actualizan las notas y la wiki del proyecto mientras la Memoria wiki y **Aprender de documentos nuevos** están activadas (consulta [Aprender de documentos nuevos](/guide/wiki-memory#learn-from-new-documents)).
  - Un proyecto con más documentos de los que lee su wiki (100 al principio) hace que la wiki lea los fijados, los que más usaron los agentes y los más nuevos, hasta ese número, y el chip lo indica: “Su wiki lee 100 de sus 240 documentos: los fijados, los más usados y los más nuevos. Los agentes buscan en todos.”
  - Haz clic en un documento y activa **Leer en la memoria wiki** para fijarlo (consulta [Cuando un proyecto tiene demasiados documentos](/guide/wiki-memory#when-a-project-has-too-many-documents)).
- **Hallazgos**: lo que el proyecto probó y lo que resultó, callejones sin salida incluidos, cada uno con su veredicto y su evidencia (consulta [Hallazgos](/guide/memory#findings-what-was-tried-and-what-came-of-it)).

### Investigación

Un proyecto que tiene investigación muestra esta pestaña, después de **Memoria**, en cuanto hay algo de ella (las pruebas de un comando no cuentan):

- ejecuciones de [Experimentos](/guide/experiments) iniciadas en su carpeta o dentro de ella,
- un [hallazgo](/guide/memory#findings-what-was-tried-and-what-came-of-it) del proyecto, o
- una [evaluación](/guide/experiments#evaluations-keeping-score-the-same-way) en su carpeta (una evolución pertenece a su evaluación).

La pestaña es un resumen matutino de lo que hicieron tus agentes y de lo que te necesita, de arriba abajo. Se actualiza sola mientras miras, cuando cambian las ejecuciones y cada medio minuto.

![La pestaña Investigación de un proyecto: lo que te espera, lo que pasó últimamente y en qué punto está cada evaluación](images/projects-research.webp)

- **Esperándote**: tarjetas, como máximo tres, y luego **N más**; si no hay nada, «Nada te está esperando». Lo que retiene ejecuciones (ejecuciones retenidas en tu límite de horas de GPU de los agentes, y después archivos sellados que difieren) va primero, luego el resto, de más reciente a más antiguo.
  - **Ejecuciones retenidas en tu [límite de horas de GPU de los agentes](/guide/experiments#what-agents-may-use-gpu-hours)**: «3 ejecuciones esperan: los agentes han usado las 100 horas de GPU que permites en siete días», con **Dejar que se ejecuten** (esas ejecuciones, por encima del límite) y **Cambiar el límite…**. Una búsqueda retenida en ese límite tiene su propia tarjeta, con **Dejar que se ejecute** (toda la búsqueda) y **Abrir**.
  - Una pregunta, aprobación o formulario que un agente del proyecto planteó: la pregunta, cuándo se hizo y en qué sesión. Una pregunta con unas pocas opciones únicas las muestra como botones que la responden al instante; **Responder en la sesión** abre la sesión para cualquier otra cosa.
  - Un objetivo que te espera (que se pongan de acuerdo sus comprobaciones, algo que solo tú puedes dar, una pausa, una pregunta): **Responder en la sesión** o **Abrir la sesión**.
  - **Los archivos sellados de una evaluación difieren**: cuántos archivos, con **Ver qué cambió** (la lista de cambios de la propia evaluación, donde puedes restaurarlos o volver a sellar).
  - **Medir la línea base de una evaluación** que no la tiene: **Medir la línea base** pone en cola sus ejecuciones, como en la página de la evaluación; **Abrir** muestra la evaluación.
  - **¿Ejecutar la prueba final?** cuando un objetivo alcanzó su puntuación y la prueba final de la evaluación no se ha ejecutado desde entonces: **Ejecutar la prueba final…** pregunta como lo hace la página de la evaluación antes de que empiece nada; **Todavía no** oculta la tarjeta hasta que la evaluación tenga una nueva mejor puntuación. Los agentes nunca ejecutan la prueba final ni ven sus números.
  - **Una búsqueda que la app pausó** (una evolución, con su motivo): **Reanudar** continúa, **Abrir** muestra la búsqueda.
- **Desde la última vez que miraste**, con la fecha de entonces a la derecha; en una primera visita, **Los últimos siete días**. De más reciente a más antiguo, seis líneas y luego **Mostrar N más**, bajo los nombres de los días cuando abarca más de un día.
  - Hallazgos registrados desde entonces (con su veredicto como en Memoria; haz clic en uno para leerlo allí).
  - Las ejecuciones que terminaron desde entonces: una línea por cada experimento, con su título si lo tiene; y una más, con **Ver las ejecuciones**, cuando varias fallaron por el mismo motivo: «4 ejecuciones se quedaron sin memoria con lotes de 4096, la misma configuración cada vez».
  - Búsquedas que probaron más versiones, rondas que terminó un objetivo y una nueva mejor puntuación.
  - Una ejecución fallida que se volvió a iniciar con un intento que luego terminó no necesita que la mires: la línea de su experimento dice «2 fallaron y se iniciaron de nuevo», y no está entre los fallos.
  - Las ejecuciones archivadas se dejan fuera aquí y en el resto de la pestaña.
  - Lo nuevo sigue marcado durante esta visita; tu próxima visita empieza desde ahora.
- **En qué punto está**, para cada evaluación del proyecto (unos chips permiten cambiar entre ellas, la puntuada más recientemente primero): cómo está su mejor resultado respecto a la línea base, con las palabras de la propia evaluación, y si la prueba final se ejecutó; después, un gráfico de todas las puntuaciones a lo largo del tiempo.
  - El gráfico tiene un punto por cada puntuación, la mejor hasta el momento como una línea escalonada, la línea base discontinua, las puntuaciones fallidas como pequeñas marcas rojas en la parte inferior, y cada escalón con el nombre de lo que se midió (el título del commit, o si no la rama; en un teléfono solo la mejor actual).
  - Haz clic en un punto para ver esa puntuación. Un escalón solo lleva nombre cuando su nombre cabe, y un nombre largo se corta.
  - Debajo: **Mejor**, **Línea base**, **Puntuaciones** y **Hallazgos** (haz clic en él para abrirlos en Memoria).
  - Un proyecto sin evaluación muestra «Este proyecto aún no tiene forma de llevar la puntuación», con **Nueva evaluación…** (el editor de evaluaciones, para esta carpeta) y **Pedir a un agente que prepare una** (una nueva sesión en el proyecto con la petición escrita, sin enviar).
- **En ejecución y en espera**, con un enlace a **Experimentos**: las ejecuciones del proyecto que avanzan (cuánto llevan, y cuánto falta aproximadamente cuando la app lo sabe) y las que esperan (una GPU, un espacio libre, la cola del clúster o la noche; «empieza hacia las 14:20» cuando la app puede saberlo), búsquedas y objetivos en marcha.
  - Si hay más de cuatro líneas, se agrupan en recuentos como «9 ejecuciones esperan una GPU».
- **Esta semana**: horas de GPU de las ejecuciones del proyecto en los últimos siete días (GPU por horas de ejecución), y lo que costarían los modelos de sus sesiones a precios de API, con cuántas sesiones.
  - Cuando [limitas las horas de GPU de los agentes](/guide/experiments#what-agents-may-use-gpu-hours), las horas que se muestran son en cambio las que usaron las ejecuciones de todos los agentes en esta computadora de ese límite («61 de 100 horas de GPU»), con una barra fina.

### Habilidades

Todas las habilidades que reciben las sesiones del proyecto: las propias, las de tu biblioteca de habilidades y las propias de Claude Code y Codex, cada una con un interruptor solo para este proyecto. Consulta [Dar a un proyecto habilidades propias](#give-a-project-skills-of-its-own).

### Agentes

Los agentes que trabajan solo en este proyecto, como un equipo: de cada uno, qué lo pone en marcha (**Tú lo pides**, y sus programaciones con cuándo se ejecutan la próxima vez) y, debajo, los agentes a los que encarga trabajo, unidos por líneas.

- Haz clic en un agente para verlo junto al tablero: dónde trabaja, con qué piensa, qué puede hacer, quién se lo pide y cuánto gastó este mes, con **Empezar una sesión** (en este proyecto) y **Abrir** (su página).
- Bajo el tablero, **También se ofrecen aquí, desde Everywhere** lista los agentes que trabajan en todas partes.
- **Nuevo agente aquí** crea uno que trabaja en este proyecto (consulta [Agentes](/guide/agents)).

Un proyecto puede tener un agente hecho para él, con **Un agente para él** cuando creas el proyecto, o **Crear uno para este proyecto** en esta pestaña mientras no tenga ninguno:

- Cuando el proyecto dice lo suficiente sobre sí mismo (de qué trata y sus pautas, o un README o notas para agentes en su carpeta), el modelo auxiliar redacta un agente adaptado a él, partiendo de la plantilla de su tipo.
- Cuando dice poco, el agente es la plantilla de su tipo, según lo que contiene su carpeta o las palabras con que se describió (la tabla de abajo).
- Si no hay nada en lo que basarse, es el agente de proyecto predeterminado.

| El proyecto trata de | Su agente |
|---|---|
| Software | un ingeniero |
| Un sitio web | un desarrollador web |
| Experimentos de aprendizaje automático | un investigador de ML |
| Datos | un analista |
| Un artículo en LaTeX | un redactor de artículos |
| Artículos e informes para leer | un investigador |
| Documentos | un redactor |
| Imágenes y videos | un diseñador |
| Diapositivas | un presentador |

El agente toma el nombre del proyecto («Ingeniero de la tienda») y trabaja solo en ese proyecto y su carpeta. Las sesiones del proyecto empiezan con él salvo que el proyecto designe a otro. Puedes cambiarlo como a cualquiera de tus agentes. Al crear un proyecto desde la página de inicio, **Opciones → Agente** selecciona el agente del proyecto cuando está listo, salvo que hayas elegido otro entretanto.

### Reglas

Lo que puede hacer cada sesión del proyecto: sus propias reglas, guardadas junto con las reglas de todas las sesiones (gana la más estricta), en **Reglas**. Escribe una nueva en **Nueva regla** y pulsa **Crear la regla**: Hydor te la muestra con pasos que coincidirían y pasos que no antes de guardar. **Probar una regla** muestra qué harían las reglas con un paso de este proyecto. Consulta [Reglas: lo que pueden hacer los agentes](/guide/sessions#rules-what-agents-may-do).

### Configuración

Todo lo relativo al proyecto en sí, en ocho partes, cada una con una línea sobre su finalidad:

![La pestaña Configuración de un proyecto: su nombre y color, pautas, notificaciones, cómo empiezan sus sesiones y memoria wiki](images/projects-settings.webp)

- **El proyecto**: su **Nombre** (junto a su marca, en el color elegido), **De qué trata** y **Su color**.
- **Lo que sigue cada agente del proyecto**: sus **Pautas de los agentes**, como cuando lo creaste.
- **Títulos de sus sesiones**: reglas en palabras sobre cómo se nombran sus sesiones («Empieza con el número del ticket, como PAY-123.», «Escribe los títulos en griego.»), que se suman a las reglas de [Configuración → General → Reglas de títulos](/settings?s=general&find=Title%20rules) cuando el modelo auxiliar nombra una sesión del proyecto (consulta [El título de una nueva sesión](/guide/sessions#start-a-session)). Se guardan con el resto del formulario.
- **Notificaciones**: **Todos**, **Solo cuando me necesite** o **Ninguno** para sus sesiones, y por cuánto tiempo (**Durante una hora**, **Hasta mañana**, **Hasta que yo lo cambie**). Se guarda al instante. La elección propia de una sesión prevalece (consulta [Silenciar una sesión o un proyecto](/guide/inbox#mute-a-session-or-a-project)).
- **Cómo empiezan sus sesiones**: en **Sus sesiones empiezan como**, una opción para tocar:
  - **El agente elegido en la página de inicio** (la predeterminada): la página de inicio conserva el agente que elegiste en el proyecto, General hasta que elijas otro.
  - Uno de tus agentes, integrado o propio. Un proyecto donde aún no has elegido nada se abre entonces en la página de inicio con ese agente.
- **Memoria wiki**: si el proyecto mantiene una wiki de artículos a partir de sus documentos y su trabajo: **Como en Configuración (Activado)** (o **(Desactivado)**, según el valor predeterminado actual), **Activado** o **Desactivado**. Se guarda al instante.
  - [Configuración → Memoria](/settings?s=memory&find=Wiki%20memory) tiene el valor predeterminado para todos los proyectos (consulta [Memoria wiki](/guide/wiki-memory#turn-it-on-or-off)).
  - Debajo, **Más documentos para leer en su wiki** es **Como en Configuración (100)** o **Un número propio**: en un proyecto con más documentos que ese número, su wiki lee solo esa cantidad (los fijados, los más usados y los más recientes), y los agentes buscan en todos (consulta [Cuando un proyecto tiene demasiados documentos](/guide/wiki-memory#when-a-project-has-too-many-documents)).
- **Se puede buscar desde otros proyectos**: un interruptor, activado de forma predeterminada, que se muestra para un proyecto, no para un grupo.
  - Activado, los agentes de tus otros proyectos pueden encontrar y leer las notas, la wiki, los documentos y las conversaciones de este proyecto cuando los buscan (nunca los cambian).
  - Desactivado, el proyecto se queda para sí mismo y no pueden. Sus propias sesiones no se ven afectadas y aún pueden consultar tus otros proyectos.
  - Se guarda al instante (consulta [Buscar más allá de un proyecto](/guide/memory#search-beyond-one-project)).
- **Los proyectos que reúne**: elige aquí proyectos para convertir este proyecto en un grupo (consulta [Reúne proyectos en un grupo](#bring-projects-together-in-a-group)).

En cuanto cambias algo, una barra dice **Cambios sin guardar**, con **Deshacer cambios** y **Guardar**; permanece a la vista mientras te desplazas. Al final, **Eliminar el proyecto** explica qué se conserva, con su botón.

## Dar a un proyecto habilidades propias

Las habilidades son métodos escritos que los agentes cargan cuando una tarea lo requiere (consulta [Habilidades](/guide/skills)). Tu biblioteca de habilidades llega a todas las sesiones; un proyecto también puede tener habilidades propias, que solo reciben sus sesiones: cómo se hace su trabajo, paso a paso. “Citar en APA 7 y comprobar cada DOI” para una tesis, por ejemplo, o “ingredientes en gramos y después pasos numerados” para un recetario familiar.

También puede activar o desactivar cualquier habilidad para sus propias sesiones. Ambas cosas están en la pestaña **Habilidades** del proyecto.

![La pestaña Habilidades de un proyecto: primero las propias, después las de la biblioteca, cada una con un interruptor para este proyecto](images/projects-skills.webp)

La pestaña muestra todas las habilidades que reciben las sesiones del proyecto, en grupos como en [Configuración → Habilidades](/settings?s=skills), con un cuadro de búsqueda, **Nueva habilidad**, el menú **⋯** y filtros: **Todos**, **Propio**, **Integrado**, **Tuyos**, **De plugins**, **Claude Code y Codex** y **Cambiada aquí**. Las habilidades propias del proyecto van primero, en **Propio**; si aún no hay ninguna, ese grupo explica para qué sirven, con **Nueva habilidad**.

**Nueva habilidad** abre una ventana con tres campos y después **Añadir la habilidad**:

- **Nombre**: palabras en minúsculas separadas por guiones, como `citation-style`. Los espacios y las mayúsculas se convierten así al salir del campo. Los agentes conocen la habilidad por este nombre.
- **Cuándo usarla**: una línea, como “Úsala al citar una fuente en la tesis”. Los agentes la ven en cada sesión del proyecto y leen el resto de la habilidad solo cuando una tarea encaja.
- **La habilidad**: los pasos en orden, las comprobaciones y los errores que evitar, en Markdown.

Para cambiar una habilidad de tu biblioteca solo para este proyecto, ábrela en la pestaña y haz clic en **Cambiar para este proyecto**: se copia al proyecto con sus otros archivos (ejemplos, scripts) y se abre la ventana para cambiarla. La de la biblioteca queda como estaba para las demás sesiones.

Una habilidad necesita un nombre de 2 a 64 caracteres, una línea sobre cuándo usarla de al menos 10 caracteres y pasos de más de unas pocas palabras; la habilidad completa puede tener como máximo 20.000 caracteres. Se rechaza una habilidad que parezca contener una contraseña, una clave o un token: indica en su lugar dónde se guarda el secreto.

### Activar o desactivar una habilidad para este proyecto

Cada habilidad de la pestaña tiene un interruptor al final de su fila: las de tu biblioteca (integradas, tuyas y de tus plugins), las propias del proyecto y las propias de Claude Code y Codex. Un interruptor aquí vale solo para las sesiones de este proyecto; los interruptores de [Configuración → Habilidades](/settings?s=skills) valen para todas las demás sesiones.

- Una habilidad con el interruptor al revés que en Configuración muestra **Activada aquí** o **Desactivada aquí**, y el filtro **Cambiada aquí** muestra solo esas. Una habilidad desactivada en Configuración aparece como **Desactivado**: actívala para tenerla solo en este proyecto.
- En su ventana, una habilidad cambiada aquí indica lo que Configuración tiene para las demás sesiones, y **Seguir Configuración** vuelve a eso. Volver a cambiar el interruptor a mano hace lo mismo.
- En el menú **⋯**:
  - **Activar todas las habilidades** y **Desactivar todas las habilidades** activan o desactivan todas las habilidades que la pestaña muestra para este proyecto, tras confirmarlo.
  - **Seguir la configuración predeterminada de todas las habilidades** devuelve todas las habilidades a lo que indica Configuración, tras confirmarlo.
  - **Cambiar la configuración predeterminada de habilidades para todos los proyectos** abre Configuración → Habilidades.
  - Activar o desactivar todas afecta a todas las habilidades de la pestaña, incluidas las que los filtros ocultan; las habilidades añadidas después siguen su ajuste habitual, y las sesiones que ya están en marcha conservan el suyo hasta que empiecen de nuevo.
  - Si no se pudieron leer las habilidades propias de Codex, la confirmación lo indica y se quedan como están.

Una sesión nueva del proyecto recibe los interruptores tal como están al empezar; una que ya está en marcha conserva lo que tenía al empezar, aunque Custom sigue un cambio en las habilidades de la biblioteca y en las propias del proyecto desde su siguiente turno.

Las habilidades propias de Claude Code y Codex se activan o desactivan para las sesiones del proyecto sin cambiar la configuración propia de esos agentes, y Custom también sigue esos interruptores para ellas. En Configuración → Habilidades, una habilidad que un proyecto cambia al revés lo indica en su fila (“Desactivada en Tesis”).

### La lista de habilidades de un proyecto

Cada habilidad propia del proyecto aparece como una fila: su nombre, cuándo usarla y con qué frecuencia la usaron los agentes del proyecto (y de los grupos que lo incluyen). Una habilidad con el nombre de una de tu biblioteca de habilidades lleva la insignia **En lugar de la de la biblioteca**: las sesiones del proyecto reciben esta en vez de la de la biblioteca.

- Haz clic en ella para leerla y ver su **Historial** de cambios. **Cambiar**, al final de esa ventana, edita su nombre, cuándo usarla y su texto: un nombre nuevo conserva sus otros archivos, su historial y su interruptor.
- **Quitar**, en la misma ventana, la quita tras confirmarlo. Las sesiones del proyecto dejan de verla, o vuelven a la habilidad de la biblioteca con ese nombre. Las habilidades quitadas aparecen debajo de la lista, después de **Quitada:**; haz clic en una para recuperarla tal como era.

En un grupo, las habilidades propias de cada proyecto que reúne van a continuación, bajo el nombre de ese proyecto: las sesiones del grupo también las reciben. Cámbialas en los detalles de ese proyecto. Las habilidades propias de Claude Code y Codex se muestran para la carpeta del proyecto: las tuyas y las de esa carpeta (las de Claude Code en su `.claude/skills`).

### Cómo las reciben los agentes

Cada sesión de Claude Code, Codex y Custom que empieza en el proyecto recibe sus habilidades junto con tu biblioteca de habilidades, según los interruptores del proyecto:

- **Claude Code**: en el mismo plugin llamado “hydor” (hydor:citation-style).
- **Codex**: en la misma carpeta extra de habilidades.
- **Custom**: en su lista de habilidades.

También se le indica al agente cuáles son las habilidades propias del proyecto y que use una cuando encaje con la tarea. Custom recibe una habilidad que añades o cambias desde su siguiente turno; Claude Code y Codex, desde su siguiente sesión.

Las habilidades se guardan en la carpeta de datos de la app, no en la carpeta del proyecto, así que tus archivos quedan como están. Las sesiones de un grupo también reciben las habilidades de los proyectos que reúne (consulta [Qué reciben las sesiones de un grupo](#what-sessions-in-a-group-get)).

### Habilidades que los agentes proponen en un proyecto

Después de una tarea que exigió un esfuerzo real, un agente puede proponer conservar su método como una habilidad, o mejorar una que siguió, y tú la apruebas, la editas o la descartas (consulta [Aprobar, editar o descartar una habilidad propuesta](/guide/skills#approve-edit-or-dismiss-a-proposed-skill)). Cuando la sesión está en un proyecto, la tarjeta pregunta dónde conservarla, en **Conservarla para**:

- **Todas las sesiones**: en tu biblioteca de habilidades, como fuera de un proyecto;
- el nombre del proyecto: solo en las habilidades del proyecto. Si es una mejora de una habilidad de la biblioteca, el proyecto recibe su propia versión con el cambio y la de la biblioteca queda como estaba.

El agente sugiere una de las dos; tú eliges antes de aprobar. Una mejora de una habilidad propia del proyecto no tiene opción: sigue siendo del proyecto.

## Cambiar un proyecto

Abre los detalles del proyecto, ve a su pestaña **Configuración**, cambia lo que quieras y haz clic en **Guardar**. Las sesiones que empieces en el proyecto a partir de ese momento reciben el nuevo nombre, descripción y pautas. Un agente nuevo lo aplica la próxima vez que elijas el proyecto en la página de inicio o hagas clic en **Nueva sesión** en sus detalles. La carpeta del proyecto no cambia: no se puede mover a otra carpeta.

## Eliminar un proyecto

1. Abre los detalles del proyecto y haz clic en **Más** (⋯) en la parte superior, o ve a su pestaña **Configuración**.
2. Haz clic en **Eliminar el proyecto**.
3. La app pregunta “¿Eliminar el proyecto *nombre*?”. Haz clic en **Eliminar**. Si es un proyecto que Hydor encontró, añade “Hydor lo encontró en las sesiones de Claude Code y no lo volverá a crear.” (o de Codex, o de Claude Code y Codex).

Eliminar un proyecto conserva todo lo que había en él:

- **Su carpeta** y los archivos que contiene se quedan donde están, y también las carpetas con las que trabajó.
- **Su carpeta pasa a la lista No es un proyecto**: Hydor no volverá a sugerirla ni a convertirla en proyecto por sí solo. Aun así, puedes crear tú mismo un proyecto para ella (**Nuevo proyecto** → **En una carpeta que ya tengo**).
- **Sus sesiones** se conservan y dejan de pertenecer a un proyecto.
- **Lo que guardó** (páginas, diseños, documentos, imágenes…) se conserva, sin proyecto: con la conversación que lo creó, y el cuadro de búsqueda (Ctrl+K) lo sigue encontrando. Su propia página tiene **Mover a un proyecto** para ponerlo en otro. Los archivos que tenían en la carpeta del proyecto se quedan allí como archivos normales.
- **Sus documentos** pasan al conocimiento compartido, así que todas las sesiones pueden buscarlos desde entonces. Para mantenerlos aparte, mueve su base de conocimiento a otro proyecto (consulta [Renombrar, mover, volver a leer o eliminar una base de conocimiento](#rename-move-read-again-or-delete-a-knowledge-base)).
- **Sus habilidades** pasan a tu biblioteca de habilidades, así que todas las sesiones las reciben desde entonces. Una que tenga el nombre de una habilidad que la biblioteca ya tiene toma después el nombre del proyecto: el `research` del proyecto Tesis se convierte en `research-thesis`.
- **Lo que recuerdan los agentes** sobre su carpeta se conserva: las notas pertenecen a la carpeta, no al proyecto.
- Sale de cualquier grupo en el que estuviera. Un grupo que se queda sin ninguno de sus proyectos se convierte en un proyecto normal.

## Reunir proyectos en un grupo

Un grupo es un proyecto que reúne varios proyectos, para trabajos que los abarcan: “Todo para la tesis”, por ejemplo, que reúne “Tesis” y “Notas de lectura”. Tiene todo lo que tiene un proyecto: un nombre, una carpeta propia, pautas, documentos, habilidades y un agente. Sus sesiones también trabajan con cada proyecto que reúne.

![La página de un grupo: los proyectos que reúne, con sus sesiones, bajo las pestañas propias del grupo](images/projects-group.webp)

### Qué reciben las sesiones de un grupo

- **Las carpetas de los proyectos**: Claude Code puede trabajar en cada una como en su propia carpeta; a los demás agentes se les indica dónde está cada una. Lo que crea una sesión va a la carpeta propia del grupo, salvo que indiques otra cosa.
- **Las pautas de los proyectos**: después de las del grupo, el nombre de cada proyecto, de qué trata, su carpeta y sus pautas.
- **Los documentos de los proyectos**: se buscan junto con los documentos del propio grupo y el conocimiento compartido (salvo que el grupo desactive el conocimiento compartido). Al agente se le indica de qué proyecto viene cada base de conocimiento.
- **Las habilidades de los proyectos**, con las del grupo y tu biblioteca de habilidades. Cuando dos tienen el mismo nombre, va primero la propia del grupo y después la del proyecto que se incorporó antes.
- **La Memoria** viene de la carpeta propia del grupo. Las notas que los agentes guardaron en cada proyecto se quedan con ese proyecto.

### Crear un grupo

1. En la página Proyectos, abre el ▾ junto a **Nuevo proyecto** y elige **Nuevo grupo de proyectos…** (hacen falta dos proyectos). O, en la barra lateral, haz clic en el **+** al final del encabezado **Proyectos** y elige **Nuevo grupo de proyectos…**. Necesitas al menos un proyecto que reunir.
2. En **Nuevo grupo de proyectos**, ponle un **Nombre**, como “Trabajo” o “Todo para la tesis”.
3. En **Los proyectos que reúne**, toca cada proyecto que quieras incluir; vuelve a tocarlo para quitarlo. Elige al menos uno.
4. Si quieres, rellena **De qué trata** y las **Pautas de los agentes**, y elige un color.
5. Haz clic en **Crear el grupo**. Como un proyecto, recibe una carpeta propia para lo que se crea en él, y se abren sus detalles.

También puedes convertir un proyecto existente en un grupo: en su pestaña **Configuración**, elige proyectos en **Los proyectos que reúne** y haz clic en **Guardar**. Cambia los proyectos de un grupo de la misma manera. Si quitas todos, vuelve a ser un proyecto normal.

La pestaña **Memoria** de un grupo, bajo su chip **Documentos**, también muestra **También se busca en:** cada uno de los proyectos que reúne, con cuántos documentos tiene. Haz clic en uno para abrir los documentos de ese proyecto. Su pestaña **Habilidades** muestra **También las habilidades de los proyectos que reúne** de la misma manera.

### Límites

- Un grupo reúne proyectos normales, no otros grupos: los grupos tienen un solo nivel. Un proyecto que está en un grupo no puede reunir él mismo otros proyectos; su pestaña Configuración indica en su lugar en qué grupo está.
- Un proyecto puede estar en varios grupos.
- Un grupo reúne como máximo 12 proyectos. Cuando hay 12 elegidos, los demás no se pueden tocar.

## Mostrar en la barra lateral las sesiones de un solo proyecto

La barra lateral da a cada proyecto un grupo propio, bajo su nombre y marca, con sus sesiones más recientes, y una sesión que está trabajando aparece también ahí, además de en **Activas**; el lápiz al final del encabezado del grupo empieza una nueva sesión en el proyecto. Consulta [La lista de sesiones](/guide/start#the-session-list).

Un proyecto puede tener allí carpetas propias para ordenar sus sesiones: su menú **⋯** → **Nueva carpeta**, y se muestran bajo su encabezado antes de sus otras sesiones. Consulta [Ordenar las sesiones en carpetas](/guide/start#sort-sessions-into-folders). Eliminar un proyecto elimina sus carpetas; sus sesiones se conservan.

Para mostrar solo las sesiones de un proyecto:

1. En la parte superior de la barra lateral, haz clic en el botón de filtro (**Filtrar y agrupar sesiones**).
2. En **Proyecto**, el menú tiene un chip por cada uno de tus proyectos que tiene sesiones, con cuántas (encima están **Agente** y **Se ejecuta en**; **Agrupar por carpeta o proyecto** y **Nuevo proyecto…** están debajo). Elige un proyecto.

La lista de sesiones muestra entonces solo las sesiones de ese proyecto, por día, el botón de filtro se colorea mientras hay un filtro activo, y bajo **Nueva sesión** aparece un chip con el nombre del proyecto: haz clic en su × para volver a ver todas las sesiones. También puedes elegir **Todos** en **Proyecto**, o **Borrar todo** en la parte superior del menú.

Los demás filtros funcionan a la vez: elige un agente en **Agente** (o un programa en **Se ejecuta en**) para mostrar solo sus sesiones en el proyecto. Si se elimina el proyecto, la lista vuelve a mostrar todas las sesiones.

En los detalles del proyecto, **Más** (⋯) → **Solo sus sesiones en la barra lateral** hace lo mismo, con una marca mientras está activado; vuelve a elegirlo para ver todas las sesiones.

En un teléfono, abre primero la barra lateral (un panel deslizable).

## Compartir un proyecto con otras personas

Puedes invitar a personas a un proyecto, por ejemplo a un asesor y a los estudiantes que trabajan contigo, cada una con un enlace propio, o crear un solo enlace para cualquiera que lo tenga. Sin tu contraseña, ven:

- los documentos del proyecto y sus sesiones,
- cuando los tiene, sus ejecuciones y su lista de lectura,
- si lo decides, los archivos de su carpeta.

Lo que pueden hacer:

- Con **Solo lectura** solo miran.
- Con **Ver y comentar** comentan sus documentos con su propio nombre.
- Si se lo permites, también cambian sus documentos.

Nunca llegan a tus agentes, tu configuración ni tus otros proyectos, y tampoco a tus archivos, a menos que incluyas los del proyecto. Un enlace puede tener contraseña. Solo tú y las cuentas de administrador pueden crear enlaces para compartir.

Para compartir otra cosa:

- Una sola cosa (un documento, una página, una imagen, un video…): consulta [Compartir con otras personas](/guide/library#share-with-people).
- Un solo archivo o una carpeta: consulta [Compartir un archivo o una carpeta](/guide/files-git#share-a-file-or-a-folder).
- Alguien que tiene una cuenta en tu Hydor, sin enlace: consulta [Dar acceso a una cuenta de Hydor](#give-a-hydor-account-access).

![El diálogo de compartir del proyecto Tesis: las personas con quienes se comparte, qué puede hacer cada una y hasta cuándo](images/projects-share.webp)

### Invitar a alguien

1. Abre los detalles del proyecto y haz clic en **Más** (⋯) en la parte superior, y luego en **Compartir con otras personas**.
2. En **Crear enlace**, elige **Persona concreta** o **Cualquiera con el enlace**. Para una persona concreta, escribe **Su nombre**: sus comentarios y cambios aparecerán con él. Un enlace para cualquiera que lo tenga no necesita nombre: quien lo abra puede escribir un nombre para mostrar propio, y los comentarios de quien no lo haya hecho aparecen como **Anónimo**.
3. Elige qué pueden hacer:
   - **Solo lectura**: leen todo lo que el proyecto comparte, y no pueden comentar, cambiar ni añadir nada.
   - **Ver y comentar**: además comentan sus documentos, documentos LaTeX, diapositivas, hojas de cálculo y páginas.
   - **Editar documentos**: además cambian sus documentos, hojas de cálculo, diapositivas, páginas y diseños, en los editores de la propia app (las palabras, las imágenes y la disposición de una página, nunca su código), y sus documentos LaTeX donde esta computadora los compone en un entorno aislado (consulta [Lo que nunca se comparte](#what-is-never-shared)). Donde varias personas tienen abierto el mismo documento, lo editan juntas, en directo (consulta [Editar juntos, en directo](/guide/library#edit-together-live)).
4. Elige cuánto tiempo funciona el enlace: **Una semana**, **Un mes** o **Hasta que lo detengas**.
5. Para pedir una contraseña al abrir el enlace, escribe una en **Contraseña (opcional)**. Marca **Incluir los archivos de la carpeta del proyecto** para que también puedan explorar y descargar los archivos de la carpeta del proyecto (consulta [Lo que ven](#what-they-see)).
6. Haz clic en **Crear su enlace** (**Crear enlace** para cualquiera que tenga el enlace). Cópialo con el botón de copiar y envíalo, o haz clic en el botón del código QR para mostrarlo como código QR que se lee con la cámara de un teléfono.
   - El enlace se muestra solo ahora: la app guarda únicamente una huella suya, así que no puede mostrarlo de nuevo. Siempre puedes crear uno nuevo.

Un agente también puede crear un enlace, con tu aprobación cada vez: «Comparte mi proyecto Tesis con María para que pueda comentar, durante un mes».

### Lo que ven

Su enlace abre el proyecto por sí solo, con el aspecto de la app, sin nada más tuyo alrededor:

- Arriba, la marca del proyecto, su nombre y de qué trata. A la derecha, su propio nombre: su menú indica qué pueden hacer y hasta cuándo, y quién lo compartió con ellos, y tiene **Idioma** (English, Deutsch, 中文, Ελληνικά) y **Tema** (**Claro**, **Oscuro** o **Como este dispositivo**) para su navegador.
- **Documentos**: las páginas, documentos, diapositivas, hojas de cálculo, documentos LaTeX y cuadernos del proyecto, cada uno con su imagen.
  - Uno se abre para leerlo tal como lo muestra su propia dirección (un documento LaTeX compuesto en páginas, con su código fuente a un clic), con **Descargar** para sus archivos: un PDF, un documento de Word, el proyecto LaTeX, etcétera.
  - Con **Editar documentos**, los documentos, hojas de cálculo, diapositivas, páginas y diseños se abren en su editor.
- **Sesiones**: las sesiones del proyecto, tal como las muestra un [enlace de solo lectura](/guide/devices#share-a-session-with-a-read-only-link): la conversación, los pasos por su nombre, los cambios en archivos y las páginas que mostró el agente, con seguimiento en directo mientras un agente trabaja. Nunca la salida de comandos, el razonamiento del agente ni lo que se le dio a un paso. Una sesión confidencial nunca se muestra.
- **Archivos**, cuando marcaste **Incluir los archivos de la carpeta del proyecto**: la carpeta del proyecto, para explorar y descargar.
  - Los archivos de texto se abren para leerlos, y para editarlos con **Editar documentos**, donde todas las personas que tienen uno abierto ven en directo los cambios y los cursores de las demás.
  - Los archivos y carpetas ocultos (los que empiezan con un punto, como `.git`) y todo lo que esté fuera de la carpeta del proyecto nunca se muestran; un archivo de más de 10 MB no se abre aquí.
- **Ejecuciones**, cuando el proyecto tiene experimentos: el nombre de cada ejecución, cómo fue y cuándo, sus métricas y su configuración. Nunca su comando, su carpeta, su registro ni la máquina donde se ejecutó.
- **Lista de lectura**, cuando tu app Lista de lectura tiene artículos para el proyecto: el título de cada artículo (un enlace a él), sus autores, medio de publicación y año, si está leído y sus etiquetas. Nunca tus notas sobre él ni sus archivos.

Al abrir un enlace con contraseña, esta se pide primero: **Se requiere contraseña**, y luego **Escribe la contraseña del enlace**. Bajo su nombre, quien use un enlace para cualquiera que lo tenga encuentra **Tu nombre para mostrar**, con **Anónimo** hasta que escriba uno; es el nombre con el que aparecen sus comentarios.

La página se actualiza sola, cada minuto mientras está abierta. A los agentes que trabajan en el proyecto se les dice con quién está compartido y que esas personas leen sus sesiones, así que no incluyen en ellas claves, contraseñas ni datos privados.

### Comentarios con su nombre

En un documento, un documento LaTeX, unas diapositivas, una hoja de cálculo o una página, **Comentarios** (al lado, o encima en un teléfono) lista los comentarios y sus respuestas, cada uno con el nombre de quien lo escribió: los suyos como **Tú**, los de un agente como **Agente**, y los tuyos con tu nombre. Al final del diálogo de compartir, **Ven tus comentarios como** indica ese nombre («Owner» hasta que lo cambies); **Cambiar** establece otro.

Para comentar, hacen clic en **Añadir un comentario**, y luego pegan las palabras a las que se refiere, copiadas del documento, o las omiten para comentar todo el documento; en las diapositivas eligen la diapositiva, y en una hoja de cálculo la hoja y la celda (como B4). Pueden responder a cualquier comentario y resolverlo o reabrirlo, pero solo cambian o eliminan los suyos. Con **Editar documentos**, comentan en el propio editor, como tú.

En tu propio editor, sus comentarios aparecen con su nombre, y los agentes los leen y responden igual que los tuyos: «Responde a los comentarios de María en el Capítulo 3». A los agentes se les indica que tomen sus comentarios como peticiones sobre el documento únicamente, y que no hagan nada más de lo que alguien pida (ejecutar un comando, abrir un archivo, escribir a alguien) a menos que tú se lo pidas.

Cuando alguien comenta o responde, recibes un aviso («María comentó: …») y una línea en tu [bandeja de entrada](/inbox) («María comentó en “Tesis, capítulo 3”»), que permanece hasta que tú o un agente respondan, o hasta que el comentario se resuelva.

Cada comentario se guarda como una nueva versión del documento; una serie de ellos seguidos se conserva como una sola versión. Si guardas el documento en su editor mientras llegaron comentarios, se conservan, en las palabras a las que se referían.

### Cambios con su nombre

Con **Editar documentos**, lo que guardan es una nueva versión del documento, con su nombre en la lista de **Versiones**, y a los agentes se les dice quién lo cambió por última vez. No pueden cambiar quién escribió los comentarios de otras personas ni eliminarlos. Si el documento cambió desde que lo abrieron, se les pregunta antes de guardar el suyo encima (la otra versión queda entre sus versiones).

### Cambiar o dejar de compartir

En el diálogo de compartir, **Compartido con** lista a cada persona, con lo que puede hacer, hasta cuándo y lo último que hizo. Su **Más** (⋯) tiene:

- **Solo lectura**, **Ver y comentar** o **Editar documentos**: lo que pueden hacer, desde su siguiente clic.
- **Incluir los archivos de la carpeta del proyecto**: si ven también los archivos del proyecto.
- **Establecer contraseña** (o **Cambiar contraseña** y **Quitar contraseña**, cuando hay una): se les pide a quienes abran el enlace. Una fila muestra **Cualquiera con el enlace**, **Protegido con contraseña** y **Archivos** según lo que tiene cada enlace.
- **Durante una semana desde ahora**, **Durante un mes desde ahora** o **Hasta que lo detengas**.
- **Crear un enlace nuevo**: su enlace deja de funcionar al instante; envíales el nuevo. Siguen siendo la misma persona, y sus comentarios siguen siendo suyos.
- **Dejar de compartir**: su enlace deja de funcionar al instante. Lo que escribieron permanece, con su nombre.

Un enlace que caducó, que se detuvo o que se volvió a crear lo indica al abrirse («Este enlace ha caducado», «Este enlace se desactivó»), y pueden pedirte uno nuevo.

### Dar acceso a una cuenta de Hydor

Si has creado [cuentas para otras personas](/guide/app#give-other-people-accounts-of-their-own), puedes darle a una de ellas el proyecto sin enlace. En el diálogo de compartir, haz clic en **Cuentas de Hydor** (junto a **Enlaces compartidos**; solo tú, como administrador, la ves), elige una cuenta en **Elige una cuenta…**, decide qué puede hacer y haz clic en **Dar acceso**:

- **Ver**: abren el proyecto y sus documentos, solo para leer.
- **Comentar**: además comentan.
- **Editar**: además cambian sus documentos y los archivos de su carpeta y, si su cuenta puede usar agentes, empiezan en él el agente propio de la app.
- **Administrar**: además comparten y cambian el proyecto como tú.

**Cuentas con acceso** lista cada cuenta con su nivel, para cambiarlo al instante, y **Revocar acceso** se lo quita. Inician sesión con su propio nombre de usuario y contraseña y encuentran el proyecto en su barra lateral. Si aún no hay cuentas, la pestaña dice «No user accounts yet» y enlaza a **Configuración → Usuarios**.

### Lo que nunca se comparte

- **Tus agentes**: las personas con un enlace no pueden empezar ni dirigir una sesión, ni pedirle nada a un agente. Leen sesiones y comentan documentos. (Una cuenta de tu Hydor con **Usar agentes en entorno aislado** puede iniciar el agente propio de la app, en un entorno aislado; consulta [Dar a otras personas cuentas propias](/guide/app#give-other-people-accounts-of-their-own).)
- **Tus archivos**: ninguna carpeta tuya, y la carpeta del propio proyecto solo cuando marcaste **Incluir los archivos de la carpeta del proyecto**, y entonces sin sus archivos ocultos. Si no, solo lo que el proyecto conserva (sus páginas, documentos, imágenes y similares), y sus sesiones como enlaces de solo lectura las muestran.
- **Tu configuración, tus otros proyectos** y todo lo demás de la app. El enlace de un grupo muestra lo propio del grupo, no lo de los proyectos que reúne.
- **Ejecutar nada**: una página de HTML (una pequeña app, un seguimiento) se muestra con sus datos tal como están, y lo que cambia no se conserva; un cuaderno muestra sus celdas y resultados y nunca se ejecuta.
  - Con **Editar documentos** cambian las palabras, las imágenes y la disposición de una página, nunca su código (sus scripts y lo que se ejecuta al hacer clic en algo).
  - Los documentos LaTeX solo se cambian mediante un enlace donde TeX se ejecuta en un entorno aislado con bubblewrap (Linux); en otros casos, las personas los leen y comentan.

Cada enlace es un código aleatorio largo que abre un proyecto para una persona. Un código que no abre nada cuenta como una contraseña incorrecta desde donde vino: tras diez en una hora, esa dirección no puede abrir enlaces ni iniciar sesión durante una hora (consulta [Acceder a la app desde otro dispositivo](/guide/devices#reach-the-app-from-another-device)).

## Enviar un proyecto a otra máquina

Si Hydor se ejecuta en más de una máquina (consulta [Usar otras máquinas desde una sola app](/guide/devices#use-other-machines-from-one-app)), un proyecto puede pasar de una a otra. Es un solo diálogo, desde el menú del proyecto, con cuatro formas:

| Forma | Qué ocurre | Archivos |
|---|---|---|
| **Copiar** | Allí se envía una copia; este se queda como está. | Copiados |
| **Mantener sincronizado** | Allí se envía una copia, y un cambio en cualquiera de los dos llega al otro mientras ambas máquinas estén encendidas. | Copiados, y luego mantenidos al día |
| **Mover** | Pasa allí para siempre y sale de esta máquina. | Copiados, y luego quitados de aquí |
| **Usar una carpeta compartida** | Los dos proyectos se enlazan, para un proyecto cuya carpeta ya tienen ambas máquinas, en un NAS o una unidad de red. | Ninguno se copia |

![El diálogo Enviar a otra máquina: la máquina de destino, cómo enviar, qué se envía y adónde va](images/projects-send.webp)

```mermaid
flowchart TD
  A[Un proyecto para poner en otra máquina] --> B{Ambas máquinas ya tienen su carpeta}
  B -- Sí --> C[Usar una carpeta compartida]
  B -- No --> D{Debe quedarse aquí}
  D -- No --> E[Mover]
  D -- Sí --> F{Los cambios deben ir en ambos sentidos}
  F -- Sí --> G[Mantener sincronizado]
  F -- No --> H[Copiar]
```

Una copia, un movimiento o una copia mantenida sincronizada llega completa a la otra máquina: sus archivos con su historial de Git, sus habilidades, lo que los agentes recuerdan de él, su wiki, sus documentos, lo que conservó y sus agentes.

Cada máquina tiene que ejecutar Hydor 0.120.0 o una versión más reciente; enlazar una carpeta compartida requiere 0.129.0 o más reciente en ambas. Una máquina con una versión anterior lo indica («… runs Hydor …: update it there to send projects to it», o «… to link a shared folder with it»); actualízala desde donde estás (consulta [Cuando una máquina tiene un Hydor más antiguo](/guide/devices#when-a-machine-has-an-older-hydor)). Un grupo de proyectos no se puede enviar ni enlazar: hazlo con sus proyectos uno por uno.

### Abrir el diálogo y elegir cómo

1. Abre los detalles del proyecto y haz clic en **Más** (⋯) en la parte superior, o usa el ⋯ de su tarjeta en la página Proyectos. Elige **Enviar a otra máquina…**. La opción aparece cuando hay otra máquina a la que enviar.
2. En **Para**, elige la máquina. Cada una muestra su estado; una que no responde aparece atenuada, con el motivo («No se puede acceder», «Reiniciando»).
   - La máquina en la que abriste la app también cuenta cuando el proyecto está en las páginas de otra máquina: el diálogo envía desde la máquina en cuyas páginas estás.
   - En las páginas propias de esta máquina, también aparecen en la lista las máquinas que usan esta mientras están conectadas (consulta [Enviar a una máquina que usa esta](#send-to-a-machine-that-uses-this-one)).
3. En **Cómo**, elige una opción:
   - **Copiar**: se envía una copia y esta queda como está.
   - **Mantener sincronizado**: se envía una copia, y un cambio en cualquiera de las dos llega a la otra mientras ambas máquinas estén encendidas (consulta [Mantener dos copias sincronizadas](#keep-two-copies-in-sync)).
     - Aparece atenuada («Una de las dos debe ser esta máquina») cuando el proyecto está en una de tus otras máquinas y la de destino también lo es: la máquina en la que abriste la app tiene que ser una de las dos, porque es la que mantiene el vínculo.
   - **Usar una carpeta compartida**: no se copia nada, porque ambas máquinas ya tienen la carpeta del proyecto. Los dos proyectos quedan vinculados y lo que Hydor guarda de un proyecto se mantiene al día (consulta [Usar una carpeta compartida](#use-a-shared-folder)).
     - Aparece atenuada igual que **Mantener sincronizado** («Una de las dos debe ser esta máquina»), y también para una máquina que solo usa esta («Vincúlalo desde Hydor en …»).
   - **Mover**: el proyecto pasa a la otra máquina y deja esta; su carpeta va a la Papelera de aquí (consulta [Mover un proyecto](#move-a-project)). Una línea bajo las opciones lo indica.
4. Para **Copiar**, **Mantener sincronizado** y **Mover**, revisa **Qué se envía** y **Dónde en …** (más abajo), y haz clic en el botón con el nombre de la opción. Para **Usar una carpeta compartida**, **Su carpeta en …** y dos listas breves ocupan su lugar (consulta [Usar una carpeta compartida](#use-a-shared-folder)), y el botón es **Vincular**. **Cancelar** sale sin enviar ni vincular nada.

En una copia, un movimiento y una copia sincronizada, Hydor pregunta a la máquina donde está el proyecto qué llevaría antes de que envíes nada, y pregunta a la otra máquina dónde lo pondría, de modo que el diálogo muestra cifras reales.

### Qué se envía con un proyecto

Esto vale para **Copiar**, **Mantener sincronizado** y **Mover**: **Usar una carpeta compartida** no envía nada. En **Qué se envía**, la primera línea indica cuánto de su carpeta se envía: «1.284 archivos · 2,3 GB, con su historial de Git». Una línea debajo, **También**, enumera qué más se envía, solo de los tipos que tiene el proyecto: «3 habilidades · 42 notas de memoria · su wiki · 5 documentos · 12 elementos conservados · su agente». Se envía todo lo siguiente:

- **Sus detalles**: nombre, color, de qué trata, sus pautas, el agente con el que empiezan sus sesiones (cuando es un agente integrado o uno propio del proyecto; cualquier otro se descarta) y sus ajustes de memoria wiki, conocimiento compartido y de si se puede buscar desde otros proyectos.
- **Su carpeta**, con el historial de Git (la carpeta `.git`), de modo que allí también sea un repositorio de trabajo.
- **Sus otras carpetas**: las carpetas con las que trabaja, solo cuando marcas **Copiar también sus otras carpetas** (aparece cuando tiene alguna dentro de tu carpeta personal, con su tamaño).
  - Van al mismo lugar dentro de la carpeta personal de la otra máquina cuando ese lugar está libre (no existe o está vacío).
  - Si ya contiene archivos, se usa tal como está y no se escribe nada en ella.
  - Una carpeta fuera de tu carpeta personal nunca se copia.
- **Sus habilidades**, y cuáles están activadas o desactivadas para él.
- **Sus notas de memoria**: las notas, hallazgos y temas sobre el proyecto, guardados para su nueva carpeta allí.
- **Su wiki**, cuando la tiene (memoria wiki activada).
- **Sus documentos**: las bases de conocimiento propias, con los archivos que les añadiste. La otra máquina los vuelve a leer. Una carpeta de la que lee una base dentro de la carpeta del proyecto se lee desde la carpeta nueva; una fuera de ella no puede enviarse, y el diálogo lo advierte («Los documentos que leen carpetas fuera de su carpeta conservan solo lo que hay dentro de ella»).
- **Lo que conservó**: sus páginas, documentos, diapositivas, hojas de cálculo, cuadernos, diagramas, tableros, imágenes, videos y sonidos, tal como están ahora, para que cada uno se abra en su propio editor allí. Los archivos que tienen en la carpeta del proyecto llegan con la carpeta.
- **Sus agentes**: los agentes propios, tal como son, sin sus programaciones.

**Omitir lo que se puede volver a crear** está marcado al principio: las carpetas que un comando vuelve a crear (como `node_modules`, los entornos de Python y las cachés) y los archivos que el sistema deja por ahí (`.DS_Store`, `Thumbs.db`) se quedan atrás. Muestra cuánto se ahorra («node_modules, .venv… 1,9 GB»). Desmárcalo para enviarlo todo.

Elijas lo que elijas, algunas cosas nunca se envían: sockets y similares que no son archivos, enlaces que llevan fuera de la carpeta y el archivo puntero de un worktree de Git. El diálogo avisa cuando se quedan enlaces atrás.

Un archivo cuyo nombre el sistema de la otra máquina no admite (una máquina Windows tiene nombres que no permite, y dos nombres que solo se distinguen por las mayúsculas son un mismo nombre en un disco de Mac o Windows) se deja fuera, y al final del envío aparece en **Lo que se dejó fuera**.

### Lo que se queda

El diálogo dice «Se queda aquí: sus conversaciones, ejecuciones de experimentos y enlaces para compartir». Tampoco se envían: las versiones y los comentarios de lo que el proyecto conservó (solo se envía su versión actual), las programaciones de sus agentes, las selecciones de la página de inicio para el proyecto y su lugar en un grupo. La copia empieza sin sesiones; empieza otras nuevas allí, y los agentes de esa máquina leen las notas, la wiki y los documentos que llegaron.

### Adónde va

En **Dónde en** la máquina aparece la carpeta que tendrá allí, que puedes cambiar. Hydor sugiere el mismo lugar dentro de la carpeta personal de esa máquina que el que tiene en esta, o el siguiente libre a su lado («-2», «-3»…); para un proyecto fuera de la carpeta personal, el lugar habitual de los proyectos nuevos allí.

Bajo la carpeta aparece el espacio libre de ese disco: «11,2 GB libres allí», en rojo cuando el proyecto necesita más («Solo hay 1,2 GB libres allí; necesita 2,3 GB»).

La carpeta debe ser nueva o estar vacía: si ya hay archivos, no se envía nada y el diálogo dice «Ya hay archivos en …: elige una carpeta nueva o vacía». Nunca se sobrescriben archivos existentes.

El proyecto llega como un proyecto nuevo y propio (con un id nuevo). Su Resumen indica de dónde vino, bajo su carpeta: «Copiado desde laptop · 27 nov» o «Movido desde laptop · 27 nov»; una copia sincronizada muestra su estado bajo su nombre.

### Ver cómo avanza y abrirlo allí

Cuando haces clic, el diálogo muestra una barra: «Enviando · 45 % · 1,0 de 2,3 GB», con el número de archivos debajo. Continúa en segundo plano: puedes **Cerrar** el diálogo y seguir trabajando, y un aviso te dice cuándo termina («Thesis ya está en GPU box») o por qué falló. **Cancelar envío** lo detiene, y la otra máquina elimina todo lo que había recibido, de modo que nada queda a medias allí.

Cuando termina, el diálogo dice «“Thesis” ya está en GPU box», qué pasó con el original, y **Abrir allí**, que abre el proyecto nuevo en su máquina. Si algo no pudo colocarse (un nombre que la otra máquina no admite, una carpeta externa de un documento), **Lo que se dejó fuera** lo enumera. Si falla, el diálogo dice por qué, con **Reintentar**.

Un archivo que cambia mientras se lee se deja fuera de ese envío en lugar de copiarlo a medio cambiar; envía de nuevo, o mantén las dos copias sincronizadas, para traerlo.

### Enviar a una máquina que usa esta

Algunas máquinas llegan a esta, pero esta no puede llegar a ellas: tu laptop tiene este servidor en su [Configuración → Máquinas](/settings?s=machines), pero un servidor no puede abrir una conexión de vuelta a una laptop detrás de tu router.

En las páginas propias de esta máquina (un servidor abierto en un navegador en su dirección, por ejemplo), las máquinas que usan esta aparecen por eso también en **Para**, **mientras están conectadas**, es decir, mientras Hydor está en ejecución en ellas. Cada una se nombra por el token de acceso que usa aquí (el creado en **Configuración → Máquinas → Acceso desde otras máquinas**, consulta [Permitir que otras máquinas usen esta](/guide/devices#let-other-machines-use-this-one)): «Mi laptop», por ejemplo.

Como esta máquina no puede llegar a ella, la máquina que eliges **hace el envío por sí misma**: lee el proyecto desde aquí y lo escribe allí, exactamente como si lo hubieras enviado desde Hydor en esa máquina.

El diálogo funciona como de costumbre: **Qué se envía**, **Dónde en Mi laptop** (se pregunta a esa máquina), **Copiar**, **Mantener sincronizado** o **Mover**, la barra («Enviando · 45 % · …»), **Cancelar envío** y el aviso final. No hay **Abrir allí**, porque esta máquina no puede abrir las páginas de aquella: el diálogo dice «Ábrelo en Hydor en Mi laptop: está en sus Proyectos», con **Cerrar**.

- **Ambas máquinas necesitan Hydor 0.122.0 o posterior.** Una con un Hydor más antiguo aparece atenuada («Actualiza primero Hydor allí»).
- **La carpeta de destino debe estar en la carpeta personal de esa máquina.** Si no, el diálogo dice «Desde aquí, un proyecto solo puede ir a una carpeta dentro de la carpeta personal de esa máquina: para ponerlo en otro lugar, envíalo desde Hydor en esa máquina».
- **Mantener sincronizado**: esa máquina mantiene el vínculo (consulta [Mantener dos copias sincronizadas](#keep-two-copies-in-sync)), así que las rondas se ejecutan mientras Hydor está en ejecución en ella. En la copia de esta máquina no aparece **Sincronizar ahora**; el estado se muestra como de costumbre, y **Dejar de sincronizar** también funciona aquí.
- **Si no está conectada** cuando envías, el diálogo dice «Esa máquina no está conectada ahora: abre Hydor allí».
  - Si se pierde a mitad del envío (su app se cierra o se suspende) y no vuelve en 3 minutos, el envío termina aquí con «Se perdió el contacto con Mi laptop: abre Hydor allí para ver si llegó».
  - Puede que haya llegado igualmente: mira en sus Proyectos.
- **Solo desde las páginas propias de esta máquina.** Un proyecto que está en las páginas de otra máquina no puede enviarse a una máquina que usa esta.

Cuando esa máquina permite que esta la abra (consulta [Permitir que una máquina que usas abra esta](/guide/devices#let-a-machine-you-use-open-this-one)), ya no aparece en la lista solo mientras está conectada: es una de las máquinas de aquí, en Configuración → Máquinas, como cualquier otra. Entonces los proyectos van en ambos sentidos, también desde sus páginas, y un proyecto mantenido sincronizado sigue sincronizado sea cual sea la máquina que mantenga el vínculo. Las opciones del diálogo son las mismas que para cualquier otra máquina.

### Mantener dos copias sincronizadas

**Mantener sincronizado** crea una copia y después lleva los cambios en ambas direcciones mientras las dos máquinas están encendidas. Una copia que estaba sin conexión se pone al día cuando ella y la máquina que mantiene la sincronización vuelven a estar disponibles.

Para incluir más máquinas, elige **Añadir otra máquina** cuando llegue la copia, o **Añadir una máquina de sincronización…** en el menú **Más** del proyecto, en la máquina que mantiene la sincronización. Elige las máquinas que quieras una por una. La misma máquina conecta todas las copias, así que un cambio puede viajar desde la laptop, pasando por esa máquina, hasta la estación de trabajo.

**Qué se mantiene sincronizado:**

- los **archivos** del proyecto (su carpeta),
- sus **habilidades** y su **wiki** (cuando tiene una),
- sus **detalles**: nombre, color, de qué trata y sus pautas,
- sus **agentes**: los que trabajan en el proyecto y el agente con el que empiezan sus sesiones,
- su **configuración**: memoria wiki y el máximo de documentos que lee su wiki, si sus sesiones también buscan en el conocimiento compartido, si otros proyectos pueden buscar en él y qué habilidades están activadas o desactivadas para él,
- sus **notas de memoria**: las notas y hallazgos que escribieron los agentes. Los temas y los perfiles son resúmenes propios de cada máquina y se quedan como están.

Algo que el proyecto guardó (una página, un documento, una imagen…) es un archivo en su carpeta, así que se sincroniza como archivo, y el proyecto de la otra máquina lee un cambio como una nueva versión de ese elemento.

**Cómo funcionan los agentes.** Un agente que trabaja en el proyecto también se crea en la otra máquina, trabajando en el proyecto de allí. Los agentes de las dos máquinas que tienen el mismo nombre se consideran un solo agente.

- Cuando se cambia uno de ellos, lo que cambió pasa al otro, campo por campo; si ambos cambiaron el mismo campo, gana la máquina que mantiene el enlace.
- Un agente que eliminas en una máquina también se elimina en la otra, salvo que tenga programaciones allí: entonces se queda.
  - Uno que además trabaja en otros proyectos allí solo se quita de este proyecto.
  - Uno que solo salió del proyecto en la otra máquina y sigue existiendo allí, o que trabaja en todos los proyectos, no se elimina.
- Un agente integrado nunca se cambia ni se elimina de esta manera.
- Lo que pertenece a una máquina se queda en ella: las programaciones de un agente, su bandeja de entrada y sus resultados, las páginas a las que van sus resultados, los proyectos en los que trabaja y el lugar desde el que se importó.
- El agente con el que empiezan las sesiones de un proyecto es el mismo agente en ambas máquinas: uno integrado por sí mismo, y uno propio como el agente con el que está emparejado, que se crea primero.

**Qué no se sincroniza:**

- **La carpeta propia de Git** (`.git`): cada máquina conserva su propio historial. Usa Git (push y pull) para compartir commits; lo que está en los archivos de trabajo se sincroniza como cualquier otro cambio.
- **Lo que Git ignora**: en un proyecto cuya carpeta es un repositorio de Git, los archivos que Git ignora se quedan en su máquina; los archivos que rastrea y los nuevos que no ignora se sincronizan. Un proyecto que no es un repositorio sincroniza todos sus archivos.
- **Las carpetas que un comando vuelve a generar**, como `node_modules`, los entornos de Python y las cachés.
- Sus conversaciones, ejecuciones de experimentos, **programaciones** y documentos, igual que en una copia: se quedan en la máquina en la que están. Una programación se puede mover por sí sola a la otra máquina (consulta [Mover una tarea a otra máquina](/guide/tasks#move-a-task-to-another-machine)). Un proyecto con más de 20.000 archivos no se puede mantener sincronizado.

**Cuándo:** se hace una ronda al crear el enlace y después de nuevo:

- cada 30 segundos a 5 minutos (cuanto más rápida fue la última ronda, antes llega la siguiente),
- cuando haces clic en **Sincronizar ahora**, y
- un par de segundos después de un cambio en la carpeta del proyecto en cualquiera de las dos máquinas: la máquina que no mantiene el enlace avisa a la otra de inmediato, mientras ambas están encendidas.

Una ronda lleva los cambios en ambas direcciones: un archivo nuevo o modificado pasa a la otra máquina, y un archivo que eliminas también se elimina allí (va a la Papelera de esa máquina). Las páginas abiertas en cualquiera de las máquinas, como una carpeta en Archivos o un archivo abierto, muestran los archivos que llegan sin necesidad de actualizar.

```mermaid
flowchart TD
  A[Empieza una ronda] --> B{¿Se modificó un archivo en ambas máquinas?}
  B -- Sí --> C[Se conservan ambas versiones, la más reciente con el nombre del archivo]
  B -- No --> D{¿Eliminado en una y modificado en la otra?}
  D -- Sí --> E[Gana el archivo modificado y vuelve]
  D -- No --> F{¿Eliminaría más de 20 archivos y más de la mitad de lo que conocía?}
  F -- Sí --> G[Esas eliminaciones se retienen: Sincronizar de todos modos o Dejar de sincronizar]
  F -- No --> H[Los archivos nuevos y modificados pasan, los eliminados van a la Papelera de allí]
```

Si la otra máquina está apagada o no se puede alcanzar, el proyecto dice «Esperando a GPU box» y no se pierde nada: se sincroniza de nuevo cuando la máquina vuelve.

**Qué máquina mantiene el enlace.** Una máquina hace la sincronización: aquella en la que abriste la app cuando enviaste el proyecto (por eso mantener la sincronización requiere que una de las dos sea esa máquina); en un proyecto enviado a una máquina que usa esta (consulta [Enviar a una máquina que usa esta](#send-to-a-machine-that-uses-this-one)), esa máquina mantiene el enlace. **Sincronizar ahora** está solo allí. Ambos proyectos muestran el estado, y **Dejar de sincronizar** funciona en cualquiera de los dos.

### Cuando ambas copias cambian el mismo archivo

Cuando un archivo cambió en ambas máquinas desde la última ronda, Hydor conserva ambas versiones. La que se cambió más tarde se queda con el nombre del archivo, y la otra se guarda a su lado como:

> report (conflict, laptop, 2026-11-27 14.05).docx

es decir, el nombre del archivo, luego «conflict», el nombre de la máquina de la que vino esa versión y cuándo se modificó por última vez (UTC), y después su extensión. Ambas copias reciben ambos archivos. Revísalos, conserva el que quieras y elimina el otro. Un aviso te lo dice, una vez por ronda, cuando ocurre, y el panel del proyecto los lista en **Modificado en ambas** (consulta más abajo).

Cuando un archivo se eliminó en una máquina y se modificó en la otra, gana el modificado y vuelve a la máquina que lo eliminó. Un detalle (el nombre, por ejemplo), un agente o un ajuste modificado en ambas se decide según la máquina que mantiene el enlace. Una nota de memoria que una máquina olvidó también se olvida en la otra, y una nota nueva en una se añade a la otra.

### Cuando una ronda eliminaría muchos archivos

La sincronización lleva las eliminaciones de una máquina a otra, así que un error podría propagarse: una carpeta vaciada, o un disco que no estaba montado, en una máquina vaciaría la otra. Cuando una ronda eliminaría más de 20 archivos de una parte del proyecto y más de la mitad de lo que conocía allí, Hydor retiene esas eliminaciones.

El proyecto dice «Retenido», y el panel indica lo que haría: «… eliminaría 1.200 archivos en GPU box: Sincronizar de todos modos, o Dejar de sincronizar». Nada más se detiene.

Revisa lo que pasó en esa máquina. Si las eliminaciones son lo que querías, haz clic en **Sincronizar de todos modos** (en el panel o en el menú del proyecto); si no, recupera los archivos o elige **Dejar de sincronizar**. La misma retención se aplica a olvidar muchas notas y a eliminar muchos agentes. Cuando una máquina ha perdido todos sus agentes a la vez, no se elimina ni se crea nada en la otra por ello hasta que hagas clic en **Sincronizar de todos modos**.

### Ver y controlar la sincronización

Un proyecto mantenido sincronizado muestra su estado bajo su nombre en la página del proyecto, y en su tarjeta en la página de Proyectos, con un icono y una línea:

- **Sincronizado con GPU box · hace 2 min**: la última ronda terminó con todo en orden.
- **Sincronizando…**: una ronda está moviendo archivos.
- **Esperando a GPU box**: no se puede alcanzar la otra máquina ahora.
- **Retenido**: hay eliminaciones esperando tu confirmación (consulta más arriba).
- **Sin sincronizar**: algo salió mal; el panel dice qué.

Haz clic en la línea para abrir **Mantenido sincronizado**: el estado, «Su copia: *Thesis* en *GPU box*» («Enlazado con *Thesis* en *GPU box*» para una carpeta compartida), los archivos **Modificados en ambas** con el nombre con el que se conservó cada uno y cuándo, **Qué se mantiene sincronizado** (abre las dos listas de lo que se mantiene sincronizado y lo que se queda en cada máquina, como las muestra el diálogo), y los botones:

- **Sincronizar ahora** inicia una ronda de inmediato (en la máquina que mantiene el enlace). Cuando hay eliminaciones retenidas, dice **Sincronizar de todos modos**.
- **Dejar de sincronizar** lo termina.
  - En la máquina que mantiene el enlace, lo termina para ambos proyectos; ambas copias se quedan como están y no se elimina nada.
  - Si se hace en la otra máquina, ese proyecto deja de sincronizarse, y la máquina que mantiene el enlace lo ve y termina el enlace, con un aviso.
  - Si eliminas el proyecto en una máquina, el enlace también termina.

Con varias máquinas, la línea de estado abre una lista de copias. Cada copia muestra su propio estado y sus conflictos. **Sincronizar ahora** y **Dejar de sincronizar** se aplican a la copia de esa máquina. El menú del proyecto también tiene estas acciones cuando tiene un solo enlace (consulta [El menú del proyecto](#the-projects-menu)). Un agente puede hacer ambas cosas por ti («Mantén este proyecto sincronizado con la laptop»).

### Usar una carpeta compartida

Usa esta opción cuando ambas máquinas ya tienen la carpeta del proyecto, cada una con su propia ruta: una carpeta en un NAS o en otra unidad de red que las dos montan, o una carpeta que un contenedor ve en una ruta distinta a la de la computadora en la que se ejecuta. No se copia nada.

**Usar una carpeta compartida** vincula el proyecto de aquí con el proyecto de esa carpeta en la otra máquina, y mantiene sincronizado lo que Hydor guarda de un proyecto además de sus archivos: sus detalles, sus agentes y su configuración, sus habilidades y sus notas. Los archivos son una sola carpeta que usan las dos máquinas, así que no hay nada que sincronizar en ella.

1. Abre el diálogo como se explica en [Abrir el diálogo y elegir cómo](#open-the-dialog-and-choose-how), elige la máquina en **Para** y **Usar una carpeta compartida** en **Cómo**.
2. En **Su carpeta en** esa máquina, Hydor busca la carpeta allí por sí solo («Buscándola en GPU box…») y la rellena cuando la encuentra.
   - Si no puede, o encontró una equivocada, escribe la ruta tal como la ve Hydor en esa máquina, por ejemplo `/volume2/dev/shop`: en un contenedor, la ruta dentro de él.
   - Hydor la comprueba un momento después de que dejas de escribir, o cuando pulsas Enter o sales del campo.
3. Hydor se asegura de que las dos rutas son una misma carpeta: pone un archivo pequeño en la carpeta por un momento desde la máquina en la que está el proyecto, y lo busca en la otra máquina.
   - Se quita de nuevo enseguida; si algo detiene la comprobación a mitad, la máquina que lo creó lo quita por sí sola al cabo de un minuto.
   - Cuando la máquina propia del proyecto no puede escribir en la carpeta, Hydor lo prueba al revés, con la ruta que escribiste.
   - «La misma carpeta que esta», bajo el campo, significa que lo es.
4. Cuando la otra máquina ya tiene un proyecto de esa carpeta, el diálogo lo dice («Ya hay un proyecto de ella allí, “Shop”: los dos quedan vinculados. Donde difieren, prevalece la configuración de este.»), y es ese proyecto el que se vincula.
   - Cuando no tiene ninguno, Hydor crea uno allí con el nombre, el color, la descripción y las pautas de este proyecto, que es un proyecto como cualquier otro.
5. Mira las dos listas bajo el campo, **Sincronizado** y **En cada máquina** (más abajo), y luego haz clic en **Vincular**. Cuando termina, el diálogo dice «“Shop” está vinculado con GPU box», y «Está vinculado con el proyecto que había allí.» cuando encontró uno. También te lo avisa una notificación.

**Qué se mantiene sincronizado.** Sus detalles (nombre, color, descripción y pautas), sus agentes, el agente con el que empiezan sus sesiones y su configuración, sus habilidades y cuáles de ellas están activadas o desactivadas para él, y sus notas, hallazgos y wiki. Cómo se sincronizan los agentes y la configuración se describe en [Mantener dos copias sincronizadas](#keep-two-copies-in-sync).

**Qué se queda en cada máquina:** sus conversaciones y ejecuciones de experimentos, sus programaciones (puedes moverlas una por una), los documentos añadidos a su **Memoria** y sus enlaces para compartir, las otras carpetas con las que trabaja, y los programas, los inicios de sesión y las claves.

**El vínculo no escribe, renombra ni quita nada en la carpeta**: el archivo pequeño de la comprobación, que desaparece enseguida, es lo único que Hydor pone allí. La carpeta no se lista, no se vigila ni la toca una ronda.

**Quién prevalece.** La primera vez, donde ambos proyectos tienen un valor y son distintos (un nombre, una pauta, un ajuste, un campo de un agente), prevalece el proyecto desde el que vinculaste; lo que solo tiene uno de ellos pasa al otro. Después, un cambio en uno pasa al otro, y lo que cambió en ambos se resuelve según la máquina que conserva el vínculo (consulta [Mantener dos copias sincronizadas](#keep-two-copies-in-sync)).

Las rondas se ejecutan igual que en una copia mantenida sincronizada: al crear el vínculo, cada pocos minutos y cuando haces clic en **Sincronizar ahora**. Una carpeta compartida no se vigila, así que un cambio en ella no inicia una ronda.

**Cuando no se puede vincular,** el diálogo explica por qué, con palabras, y **Vincular** queda en gris:

- «Esa no es la misma carpeta: un archivo puesto en una no apareció en la otra»: las dos rutas son dos carpetas.
- «No hay ninguna carpeta en … en GPU box».
- «“Shop” ya está sincronizado con …: detén eso primero» (o «…ya allí: detén eso allí primero», cuando se trata del proyecto de la otra máquina): un proyecto está vinculado o sincronizado con una sola máquina a la vez.
- «Ninguna de las dos máquinas puede escribir en esa carpeta, así que Hydor no puede saber si es la misma»: una carpeta de solo lectura en ambas.
- «La carpeta de “Shop” no está ahora»: una unidad que no está conectada. Conéctala e inténtalo de nuevo. Un vínculo ya creado espera del mismo modo: mientras la unidad no está, las notas esperan.
- «Ya está en esa máquina: elige otra máquina»: la máquina que elegiste es esta con otro nombre.

Las dos máquinas necesitan una versión de Hydor que vincule carpetas compartidas: si una no la tiene, el diálogo dice «… ejecuta Hydor …: actualízalo allí para vincular una carpeta compartida con él» (consulta [Cuando una máquina tiene una versión antigua de Hydor](/guide/devices#when-a-machine-has-an-older-hydor)).

Una máquina que solo usa esta (consulta [Enviar a una máquina que usa esta](#send-to-a-machine-that-uses-this-one)) nunca se vincula desde aquí, ya que lo que tiene de la carpeta (notas, agentes, habilidades) llegaría aquí sin el permiso de su persona: la opción aparece en gris con «Vincúlala desde Hydor en …».

Vincúlala desde Hydor en esa máquina, donde esta es una máquina como cualquier otra una vez que le permite abrirla (consulta [Permitir que una máquina que usas abra esta](/guide/devices#let-a-machine-you-use-open-this-one)).

**Deteniendo.** **Dejar de sincronizar** termina el vínculo igual que en una copia mantenida sincronizada (consulta [Ver y controlar la sincronización](#see-and-control-the-syncing)): los dos proyectos y la carpeta se quedan como están, y no se elimina nada.

Un proyecto vinculado mediante una carpeta compartida **no se puede mover** («Su carpeta se comparte con …: detén eso primero»), ya que moverlo enviaría los archivos de la otra máquina a la Papelera. Su estado se muestra como el de una copia, y su panel añade «Una carpeta, vista por ambas máquinas: sus archivos no se copian.»

### Mover un proyecto

**Mover** envía el proyecto y, cuando ha llegado completo y comprobado, lo quita de aquí, con lo que contenía, ya que todo eso está ahora en la otra máquina. A diferencia de **Eliminar el proyecto** (consulta [Eliminar un proyecto](#delete-a-project)), no queda nada de él para el resto de tu trabajo en esta máquina:

- Su carpeta, sus habilidades y los archivos soltados en sus documentos van a la Papelera (puedes recuperarlos desde allí).
- Sus documentos, lo que guardó y los agentes propios se eliminan (un agente que también trabaja en otros proyectos se queda para ellos).
- Sus notas de memoria se olvidan, lo que aún puedes ver en el historial de la memoria.
- Sus conversaciones se quedan en esta máquina, sin proyecto; un proyecto movido empieza sin ninguna.
- Si la Papelera está en otro disco y no puede recibir la carpeta, la carpeta se queda donde estaba y el diálogo lo indica.

No se elimina nada hasta que la copia de allí esté completa: si el envío falla o lo cancelas, el proyecto sigue aquí. La página de un proyecto movido se cierra después de que cierras el diálogo, ya que ya no está aquí. Para seguir trabajando en ambas, usa **Copiar** o **Mantener sincronizado**. Un proyecto cuya carpeta se comparte con otra máquina no se puede mover, ya que los archivos de la otra máquina irían a la Papelera: detén primero el vínculo (consulta [Usar una carpeta compartida](#use-a-shared-folder)).

## Conocimiento compartido: documentos en los que busca cada sesión

Los agentes pueden buscar en los documentos que añades una sola vez: contratos, manuales, notas, artículos, una carpeta entera. Encuentran pasajes por sus palabras o por su significado, y citan el archivo y la página que leyeron. Los documentos se guardan en **bases de conocimiento**: colecciones con nombre de archivos que soltaste y de carpetas de esta computadora.

![La página Conocimiento compartido: una base de conocimiento con sus documentos, carpetas y el cuadro para probar una búsqueda](images/projects-knowledge.webp)

- **Conocimiento compartido** ([la página Conocimiento compartido](/knowledge)): todas las sesiones buscan en él, también dentro de un proyecto, a menos que el proyecto lo desactive.
- **El conocimiento propio de un proyecto**, en su pestaña **Memoria** (el chip **Documentos**): solo buscan en él las sesiones de ese proyecto y las de un grupo que incluye el proyecto.

El Conocimiento compartido es una página propia, sin una columna de proyectos al lado. Para abrirla, haz clic en **Conocimiento compartido** en el texto de la parte superior de [Configuración → Memoria](/settings?s=memory), o escribe «conocimiento compartido» en el cuadro de búsqueda (Ctrl+K).

## Agregar documentos

Si aún no hay conocimiento compartido, la página dice «Agrega tus documentos una sola vez» sobre un cuadro grande donde soltarlos. Suelta allí archivos o una carpeta y se crea para ellos una base de conocimiento llamada «Mis documentos». **Mejor empezar con una carpeta de esta computadora** crea una base «Mis documentos» vacía, a la que luego agregas una carpeta.

Cada base de conocimiento tiene su propio cuadro para soltar archivos y su propio botón **Agregar una carpeta de esta computadora**. Para empezar otra base, haz clic en **Nueva base de conocimiento** en la parte superior de la página (**Nueva** en un teléfono). Las bases separadas mantienen las cosas aparte, y un agente puede buscar en una base por su nombre, pero con una basta para empezar.

### Soltar o elegir archivos

Arrastra documentos o una carpeta al cuadro de una base de conocimiento («Suelta aquí documentos o una carpeta»), o haz clic en **elige archivos**, o en **carpeta** para elegir una carpeta entera. Los archivos se copian en la carpeta de datos de la app y se leen en cuanto entran, así que los cambios posteriores en tus originales no llegan a la base. Un panel pequeño muestra la subida.

Si ya hay en la base un archivo con el mismo nombre, el panel pregunta si quieres **Reemplazar**lo, **Omitir los existentes** o **Cancelar**.

Los archivos vienen del dispositivo que estás usando. En un teléfono, **elige archivos** abre el selector de archivos del teléfono; elegir una carpeta entera solo se ofrece en una computadora.

### Agregar una carpeta de esta computadora

1. En una base de conocimiento, haz clic en **Agregar una carpeta de esta computadora**.
2. En el menú que se abre («Una carpeta para leer y mantener al día»), escribe el nombre de una carpeta para encontrarla entre las que usaste hace poco y las de tu carpeta personal, o escribe su ruta, por ejemplo `~/Documents/Manuals`. Elígela.

La carpeta se lee donde está: no se copia nada. Aparece como un chip en la base, y la base se mantiene al día con ella.

- Un minuto después de que la app arranca, y cada hora a partir de entonces, la app lee lo nuevo o cambiado en la carpeta y descarta lo que se eliminó.
- Después de un arranque, también vuelve a intentar los documentos que no se pudieron leer, que una versión más reciente puede leer.
- Para leerla de inmediato, elige **Leer de nuevo ahora** en el menú de la base.

«Esta computadora» es en la que se ejecuta Hydor, que puede no ser el dispositivo que tienes delante.

Para dejar de leer una carpeta, haz clic en la × de su chip. Sus documentos salen de la base; la carpeta y sus archivos no se tocan.

### Qué se puede leer

- **Documentos**: PDF, Word, Excel, PowerPoint, OpenDocument, EPUB, CSV y RTF; también archivos antiguos .doc, .xls y .ppt cuando LibreOffice está instalado en esta computadora.
- **Texto**: texto sin formato y Markdown, páginas web (su texto, sin el marcado), y archivos de código y de datos como JSON, YAML, Python o JavaScript.

Se omiten: las imágenes; los archivos y carpetas cuyos nombres empiezan por un punto (los ocultos); y las carpetas que crean las herramientas, como `node_modules`, `.git`, `dist`, `build`, `target` y `venv`.

Límites:

- Una carpeta se lee hasta 20.000 archivos y 12 niveles de profundidad.
- De un archivo de texto de más de 4 MB, como un registro o un archivo de datos grande, se leen los primeros 4 MB, y su último pasaje indica dónde se cortó.
- Los documentos de más de 300 MB no se leen.
- Un PDF escaneado sin capa de texto no tiene texto en el que buscar.

Cada documento se divide en pasajes de hasta unos 1.400 caracteres, y cada uno conserva la página, diapositiva, hoja o encabezado de donde viene, para que los agentes puedan citarlo.

## Ver qué contiene una base de conocimiento

Cada base de conocimiento es una tarjeta. Bajo su nombre, una línea cuenta lo que contiene: sus documentos y pasajes, qué parte está lista para buscar por significado (cuando está activado: «lista para la búsqueda por significado», o un porcentaje mientras se prepara, que sube a medida que avanza), y hace cuánto se leyó por última vez («leída hace 25 min»). Mientras se está leyendo, la línea empieza con «Leyendo 12 de 40…».

Mientras la búsqueda por significado está activada pero no puede preparar ahora los pasajes, una línea sobre las bases de conocimiento explica por qué, y los agentes encuentran pasajes por sus palabras hasta entonces:

- **La búsqueda por significado se está configurando en esta computadora**, con lo que está haciendo (instalar PyTorch, por ejemplo): una sola vez, la primera vez.
- **La búsqueda por significado se está iniciando**: cargando su modelo (descargándolo, la primera vez).
- **La búsqueda por significado está esperando memoria**, con cuánta hay libre y cuánta necesita. Lo intenta de nuevo cada pocos minutos; cerrar algunos programas ayuda.
- **La búsqueda por significado se detuvo**, con el motivo. Haz clic en **Reintentar** cuando lo hayas resuelto (instalar Python, por ejemplo), o inténtalo de nuevo en [Configuración → Memoria](/settings?s=memory&find=Search%20by%20meaning).

- **Mostrar los documentos** lista todos los documentos: su nombre o ruta, luego cuántos pasajes tiene y su tamaño. Haz clic en un documento para abrirlo. **Ocultar los documentos** pliega la lista.
  - Una chincheta marca un documento que fijaste para la memoria wiki y, mientras la memoria wiki está activada, el menú **Más** de su fila tiene **Leer en la memoria wiki** (fijarlo) o **No leer en la memoria wiki** (consulta [Cuando un proyecto tiene demasiados documentos](/guide/wiki-memory#when-a-project-has-too-many-documents)).
  - **sin texto** marca un documento sin nada que leer, y **no se pudo leer** uno que falló; apunta a él para ver el motivo.
- Cuando algunos documentos no se pudieron leer, una línea roja dice cuántos, con los primeros y el motivo de cada uno.
- Un archivo que soltaste se puede quitar con la × al final de su fila (en una computadora, aparece al apuntar a la fila). Esto elimina la copia de la base. Un documento de una carpeta de esta computadora no tiene ×: quítalo de la propia carpeta, o deja de leer la carpeta.

## Cambiar el nombre, mover, volver a leer o eliminar una base de conocimiento

El botón ⋯ (**Más**) en la parte superior derecha de una base de conocimiento abre su menú:

- **Leer de nuevo ahora**: vuelve a leer de inmediato sus archivos y carpetas, para los archivos recién añadidos o una carpeta que cambió, y reintenta los documentos que no se pudieron leer.
- **Cambiar nombre**: abre **Renombrar la base de conocimiento**. Escribe el nuevo nombre (hasta 60 caracteres) y haz clic en **Guardar**.
- **Mover a**: **Conocimiento compartido**, o uno de tus proyectos; una marca indica dónde está ahora la base. En un proyecto, solo las sesiones de ese proyecto la consultan; en el conocimiento compartido, la consultan todas las sesiones. Este elemento aparece cuando ya tienes proyectos.
- **Eliminar**: pregunta “¿Eliminar *nombre*?”. Se eliminan sus fragmentos y, con ellos, los archivos que se soltaron en ella; las carpetas de esta computadora quedan como están. Haz clic en **Eliminar** para continuar.

## Dar a un proyecto sus propios documentos

Abre los detalles del proyecto, ve a su pestaña **Memoria** y elige el chip **Documentos**.

- Añade documentos con **Añadir** → **Archivos…**, o suelta archivos o una carpeta en cualquier parte de la pestaña: se crea una base de conocimiento con el nombre del proyecto para ellos, y los documentos se suman a la lista.
  - **Añadir** → **Una carpeta para mantener actualizada…** (o **Añadir una carpeta** debajo del chip) lee una carpeta de esta computadora donde está, como se explica en [Añadir una carpeta de esta computadora](#add-a-folder-on-this-computer); una × junto a una carpeta deja de leerla, después de preguntar.
  - Si todavía no hay documentos, el chip es una zona para soltar archivos, con **Añadir una carpeta para mantener actualizada** debajo.
- Cada documento es una fila (“Documento · 12 fragmentos · 2,1 MB · leído ayer”). Haz clic en ella para ver de dónde viene, su formato, tamaño y fragmentos, cuándo se leyó, **Abrir**, **Quitar** y **Leer en la memoria wiki**.
  - **Quitar** es para un archivo que añadiste: esto elimina la copia que Hydor guardó.
  - **Volver a leer los documentos**, en el menú **⋯**, vuelve a leer de inmediato los archivos y carpetas.
- El cuadro de búsqueda encima de la lista busca en los documentos junto con las notas y la wiki del proyecto (consulta [Prueba una búsqueda tú mismo](#try-a-search-yourself)).
- Que las sesiones del proyecto también busquen en el conocimiento compartido es un interruptor en su pestaña **Configuración**, **Buscar también en el conocimiento compartido**, activado a menos que lo desactives.
  - Si está desactivado, solo buscan en los documentos propios del proyecto (y, en un grupo, en los de sus proyectos).
  - La línea de debajo indica cuántos documentos compartidos hay, con un enlace a **Conocimiento compartido**.

Una base de conocimiento se puede mover a un proyecto desde su menú en la página Conocimiento compartido (**Mover a**), y de vuelta. El índice de búsqueda propio de la wiki, una base llamada “Project wiki”, no aparece entre los documentos de un proyecto.

## Cómo buscan los agentes en tus documentos

Cuando hay al menos una base de conocimiento, los agentes reciben herramientas para buscar en los documentos que su sesión puede consultar, para leer más de un documento alrededor de un fragmento y para listar lo que contienen las bases de conocimiento. Claude Code, Codex, Custom y los agentes que usan ACP y admiten servidores MCP (servidores de herramientas) las reciben todos.

Al empezar una sesión, se le indica al agente en qué bases de conocimiento puede buscar y cuántos documentos contiene cada una; en un proyecto, también si cada una es del propio proyecto, compartida o de un proyecto que su grupo incorpora.

Se le indica que busque primero ahí, antes que en la web o en la memoria, cuando una pregunta pueda responderse con ellos; que responda según lo que dicen los fragmentos; que cite cada fragmento que use con su archivo y su página o parte, y su ruta; y que lo diga cuando los documentos no respondan la pregunta.

En la conversación, una búsqueda aparece como un paso: **Se buscó en tus documentos**, lo que buscó y cuántos fragmentos encontró, o “no se encontró nada”. Haz clic en él para ver los fragmentos, cada uno con su archivo, página y base de conocimiento. Haz clic en un fragmento para abrir el archivo.

### Por palabras, por significado o el texto exacto

Los agentes buscan de tres maneras:

- **Por palabras**: fragmentos que contienen las palabras de la pregunta, primero las mejores coincidencias. Siempre disponible.
- **Por significado**: fragmentos que significan lo que pregunta la consulta, aunque estén en otras palabras u otro idioma. Esto requiere **Búsqueda por significado**, que está activada a menos que la desactives en [Configuración → Memoria](/settings?s=memory&find=Search%20by%20meaning).
  - Se ejecuta en esta computadora y, mientras está activada, cada base se prepara para ella en segundo plano (consulta [Memoria](/guide/memory#search-by-meaning)).
  - Mientras está desactivada, la página Conocimiento compartido y la pestaña Conocimiento de cada proyecto indican dónde activarla, y los agentes encuentran fragmentos por sus palabras.
- **El texto exacto**: una frase entre comillas (“plazo de preaviso”) o un patrón entre barras (una expresión regular, como `/INV-\d+/`), encontrado como lo encontraría el comando grep: para nombres, números y códigos. Estos fragmentos llegan en el orden en que aparecen en los documentos.

Un agente busca por palabras y por significado a la vez, a menos que pida solo uno, y una pregunta entre comillas o entre barras se busca de forma exacta. Recibe 8 fragmentos cada vez, a menos que pida más (hasta 25), y puede buscar en una base de conocimiento por su nombre.

### Prueba una búsqueda tú mismo

En la página Conocimiento compartido, encima de las bases de conocimiento, un campo dice “Prueba una búsqueda, como lo hacen los agentes: una pregunta, o “palabras exactas” entre comillas”. Escribe y pulsa Intro. Se devuelven hasta 10 fragmentos, cada uno con su archivo y página, su base de conocimiento y cómo se encontró: **por palabras**, **por significado**, o ambos, o **por texto exacto** para texto exacto. Haz clic en uno para abrir el archivo.

En la página Conocimiento compartido, este campo busca lo que busca una sesión fuera de cualquier proyecto. En un proyecto, el cuadro de búsqueda de su pestaña **Memoria** busca en las notas, la wiki y los documentos del proyecto a la vez, y nunca en el conocimiento compartido.

## Qué sesiones buscan en qué conocimiento

| Una sesión… | busca en |
|---|---|
| fuera de cualquier proyecto | el conocimiento compartido |
| en un proyecto | los documentos propios del proyecto y el conocimiento compartido, a menos que el proyecto lo desactive |
| en un grupo | los documentos propios del grupo, los documentos de cada proyecto que reúne y el conocimiento compartido, a menos que el grupo lo desactive |
| iniciada por otra sesión (un subagente de Hydor) | lo que busca la sesión que la inició |

Las herramientas de conocimiento nunca muestran los documentos de otro proyecto, ni siquiera cuando un agente pide un archivo por su ruta. Una base de conocimiento cuyo proyecto se eliminó pasa a ser compartida.

## Pídeselo a un agente

- “Reproduce mi prueba guardada y dime qué objetos de la escena cambiaron en el último fotograma.”
- “Crea un proyecto llamado Impuestos 2026 para mis recibos y mi declaración de impuestos. Sus sesiones deben empezar como el Investigador, y todos los agentes del proyecto deben saber que los importes están en EUR.”
- “Crea un proyecto llamado Tienda para mi código en ~/code/shop.”
- “¿Qué guarda mi proyecto Tesis en sus archivos? Mueve a él el seguimiento de lecturas.”
- “Guarda este informe en mi proyecto Tesis, en su carpeta de informes.”
- “¿En qué carpetas he estado trabajando que todavía no están en un proyecto? Crea proyectos para las dos que más uso.”
- “¿Cuáles de mis proyectos vienen de Claude Code o Codex?”
- “Mueve mi sesión sobre los formularios de impuestos al proyecto Impuestos 2026.”
- “Saca estas tres sesiones de su proyecto.”
- “Abre Proyectos y muéstrame las sesiones más recientes de mi proyecto Tesis.”
- “¿Cuál de mis proyectos lleva un mes sin ninguna sesión?”
- “Comparte mi proyecto Tesis con cualquiera que tenga el enlace, solo para ver, durante una semana.”
- “Dale a la cuenta de María acceso de edición a mi proyecto Tesis.”
- “¿Qué necesita mi atención en mi proyecto Recuperador denso?”
- “¿Qué ha pasado en mi proyecto Recuperador denso desde la última vez que lo miré?”
- “No crees un proyecto por tu cuenta para ~/code/scratch.”
- “Copia ~/Downloads/contract.pdf en mi proyecto Impuestos 2026 y haz que trabaje también con ~/Documents/Receipts.”
- “Agrupa mis proyectos Tesis y Notas de lectura en uno llamado Todo para la tesis.”
- “Dale a mi proyecto Tesis una habilidad: citar en APA 7 y comprobar que cada DOI funcione antes de entregar un capítulo.”
- “Copia la habilidad de redacción en mi proyecto Jardín y cámbiala ahí para que use palabras sencillas para niños.”
- “En mi proyecto Sitio web de la tienda, activa la habilidad de docker y desactiva la habilidad de deploy de Claude Code, solo para ese proyecto.”
- “Añade la carpeta ~/Documents/Manuals a mi conocimiento compartido.”
- “Haz privado mi proyecto Impuestos 2026: otros proyectos no deben poder buscar en él.”
- “Mueve la base de conocimiento Contratos al proyecto Impuestos 2026 y haz que ese proyecto deje de buscar en el conocimiento compartido.”
- “¿Qué bases de conocimiento tengo y qué documentos no se pudieron leer?”
- “Comparte mi proyecto Tesis con María para que pueda comentar, durante un mes, y con Nikos para que pueda editar los documentos.”
- “¿Con quién está compartido mi proyecto Tesis y qué hizo cada uno por última vez?”
- “Responde a los comentarios de María sobre el Capítulo 3 y luego resuelve los que ya hayas atendido.”
- “Deja de compartir mi proyecto Tesis con Nikos.”
- “Copia mi proyecto Tesis a mi equipo con GPU, sin node_modules, y avísame cuando esté allí.”
- “Mantén este proyecto sincronizado con la laptop y la estación de trabajo.”
- “Mi carpeta del NAS ~/nas/shop es la misma que /volume2/dev/shop en el NAS. Vincula mi proyecto Tienda con el de allí.”
- “¿Cuáles de mis proyectos comparten su carpeta con otra máquina?”
- “Mi laptop permite que este servidor la abra. Envía mi proyecto Tesis de aquí a la laptop y mantenlo sincronizado.”
- “Mueve mi proyecto Impuestos 2026 a la computadora de escritorio de casa.”
- “Envía el proyecto Tesis a mi laptop.”
- “¿Cuáles de mis proyectos se mantienen sincronizados con otra máquina y cuáles están en espera o retenidos?”
- “Sincroniza ahora mi proyecto Tesis con la laptop y dime si algún archivo se cambió en ambas.”
- “Deja de sincronizar mi proyecto Tesis con el equipo con GPU.”
- “¿Cuánto costó el proyecto Tesis a precios de API en los últimos 30 días y qué modelos usó?”
