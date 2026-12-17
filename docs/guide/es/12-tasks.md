# Tareas programadas

La lista de programaciones aparece primero; el calendario semanal o mensual está debajo.

Abre **Tareas programadas** debajo de Buscar en la barra de iconos izquierda o debajo de **Nueva sesión** en la barra lateral de sesiones. En el teléfono, abre primero el menú. El acceso directo conserva la ventana actual y sigue seleccionado tanto en la lista de tareas como en su calendario.

Una tarea programada es trabajo de un agente que empieza solo. Puede empezar:

- a una hora del día, cada pocos minutos u horas, o una sola vez;
- cuando otro servicio llama a su webhook;
- cuando cambia algo que vigilas;
- cuando llega un correo nuevo o un registro nuevo en una app conectada;
- un tiempo fijado antes de cada evento de tu calendario.

Úsala para un resumen matinal, un recordatorio, un precio o una página que quieras tener vigilada, un informe semanal, cada factura nueva que llegue por correo, una primera respuesta a cada cliente potencial nuevo, un resumen antes de cada llamada con un cliente, una revisión de cada pull request nuevo o un vistazo a cada ejecución fallida de CI, y el resultado te llega sin que tengas que empezar una sesión.

![Configuración → Tareas programadas: trabajo que empieza solo](images/tasks.webp)

## Qué es una tarea programada

Una tarea programada es un prompt con un disparador. Cada vez que se activa el disparador, la app inicia una ejecución: una sesión nueva con el agente, el modelo y la carpeta de la tarea, cuyo primer mensaje es el prompt de la tarea (o, si lo prefieres, el prompt va a una sesión que ya tienes).

El agente trabaja como en cualquier sesión. Al final dice en una línea cómo le fue, y el historial de la tarea guarda esa línea, el costo y un enlace a la sesión.

```mermaid
flowchart TD
  A[Se activa el disparador] --> B[La app inicia una ejecución]
  B --> C[Nueva sesión con el agente, el modelo y la carpeta de la tarea]
  C --> D[El agente trabaja en el prompt]
  D --> E[El agente dice en una línea cómo le fue]
  E --> F[El historial guarda la línea, el costo y la sesión]
  E --> G{¿Cómo le fue?}
  G -- Hecho, con algo que contar --> H[Notificación con la línea]
  G -- Nada nuevo --> I[Se queda en silencio]
  G -- Fallido o bloqueado --> J[Siempre llega un aviso]
```

Una tarea puede empezar:

- **A una hora**: una hora del día en los días de la semana que elijas, o con una expresión cron.
- **Repetición**: cada cierto número de minutos (al menos 5) u horas.
- **Una vez**: en una fecha y hora.
- **Ver**: cuando un vigilante detecta un cambio. Un vigilante mira sin un modelo, así que sus comprobaciones no cuestan tokens; el agente solo despierta cuando algo cambió. Puede mirar:
  - un feed, una página web, un valor en JSON, una carpeta o la salida de un comando;
  - un correo nuevo en una de tus cuentas de correo;
  - algo nuevo en una app conectada (un trato, un archivo, un ticket, un pago);
  - un tiempo fijado antes de cada evento de un calendario conectado.
- **Webhook**: cuando otro servicio (GitHub, Gitea, un formulario, un script tuyo) llama a la dirección propia de la tarea.

Una tarea también puede ejecutar una de tus apps en lugar de un prompt: cada vez que se activa su disparador, la app se ejecuta con las respuestas que fijaste, y el historial de la tarea enlaza a esa ejecución (consulta [Ejecutar una app por sí sola](/guide/apps#run-an-app-by-itself)).

Las horas están en tu zona horaria, que la app toma de tu navegador. Una ejecución que no pudo empezar a su hora, porque la computadora estaba apagada o suspendida o la app no estaba abierta, se ejecuta en la siguiente oportunidad.

Tus tareas están en [Configuración → Tareas programadas](/settings?s=tasks) (**Configuración → Agentes → Tareas programadas**). El cuadro de búsqueda (Ctrl+K, ⌘K en una Mac) también encuentra una tarea por su nombre y la abre ahí. Hay cinco formas de crear una:

- **Nueva tarea** en Configuración, donde defines cada parte tú mismo.
- **Empezar desde un ejemplo**: un formulario corto para una tarea común.
- Pedírselo a un agente en cualquier conversación (“recuérdame el viernes a las 9”): te muestra una tarjeta que confirmas.
- **Convertir esto en una automatización** en el menú de una sesión: redacta una tarea a partir de una sesión que funcionó.
- **Añadir una programación** en las **Ejecuciones** de una app: una tarea que ejecuta esa app.

Que una sesión continúe sola cuando se restablece el límite de uso de un plan es un interruptor aparte: [Configuración → General → Reanudar tras los límites de uso](/settings?s=general&find=Resume%20after%20usage%20limits) (consulta [Uso, límites y costos](/guide/usage)).

## Ver tus tareas programadas

[Configuración → Tareas programadas](/settings?s=tasks) tiene un grupo, **Tus tareas**, cuya línea indica tu zona horaria (su (i) añade que una ejecución que no pudo empezar, porque la computadora estaba apagada, se ejecuta en la siguiente oportunidad) y enumera tus tareas, las más antiguas primero. La lista se actualiza sola a medida que las ejecuciones empiezan y terminan. **Vista semanal**, junto a **Nueva tarea**, las muestra todas en un calendario (consulta [Ver la semana: qué se ejecutó y qué se ejecuta después](#see-the-week-what-ran-and-what-runs-next)). Cada fila muestra:

![Tus tareas en Configuración → Tareas programadas: cada una con su disparador, sus últimas ejecuciones y el menú (⋯) abierto en una](images/tasks-row.webp)

- Un icono del disparador (un calendario, un ojo para un vigilante, un signo de webhook), el nombre de la tarea y el icono de su agente.
- Cuándo se ejecuta y dónde, como “Días laborables a las 09:00 · nueva sesión en reports · próxima en 14 h 20 min”, o “publica en una sesión”.
- En un vigilante, su última revisión: “Revisó hace 5 min: 12 elementos, 2 nuevos” (en ámbar cuando la revisión falló).
- Cuando la tarea se pausó sola, por qué, con “Actívala para volver a intentarlo”.
- Puntos para sus últimas ejecuciones (hasta seis, las más antiguas primero: verde para hecha, ámbar para hecha en parte o bloqueada, rojo para fallida o con error, gris para nada nuevo) con **Historial** a su lado; **Última ejecución hace 3 h** (en rojo, con el motivo, cuando la última ejecución no pudo empezar); y **Abrir**, que abre la sesión de la última ejecución.
- En una tarea de webhook, su dirección con un botón de copiar y, en una creada desde un ejemplo, dónde pegarla en el servicio que la llama.
- Para un mensaje que programaste para enviar más tarde desde una sesión, la marca **Mensaje**, sus palabras, cuándo se envía y la sesión en la que entra ([Mensajes enviados más tarde](#messages-sent-later)).

A la derecha de cada fila hay un interruptor que pausa la tarea o la activa, y el menú de la tarea (⋯): **Ejecutar ahora**, **Probar sin enviar**, **Editar**, **Historial**, **Duplicar**, **Mover a otra máquina…** (solo cuando tienes otra máquina a la que moverla, y no para una tarea que publica en una sesión), **Nueva dirección** (solo en tareas de webhook) y **Eliminar**.

Una tarjeta de un tablero que se mantiene al día también aparece en la lista, como del tablero: “Tienda · Ventas por día: actualización”. Su fila tiene su interruptor, **Actualizar ahora** y **Abrir el tablero**, que abre la configuración de la tarjeta en el tablero: allí se cambian su pregunta, su programación y su nivel, y **Dejar de actualizar** allí (o quitar la tarjeta, o eliminar el tablero) la quita de esta lista ([Mantener las tarjetas al día](/guide/library#keep-cards-up-to-date)).

Si aún no hay tareas, la lista dice “Aún no hay tareas programadas: empieza desde un ejemplo más abajo o pide a un agente que configure una”.

## Ver la semana: qué se ejecutó y qué se ejecuta después

Todo lo que se ejecuta solo está en un único lugar: [Agentes → Programaciones](/agents/schedules), el lugar **Programaciones** de la columna de la página Agentes (una pestaña en la parte superior en un teléfono). **Vista semanal** en Configuración → Tareas programadas también la abre, y el cuadro de búsqueda también.

![Programaciones: una semana con cada ejecución como un bloque a su hora, coloreado según cómo le fue, y las ejecuciones por venir dibujadas con trazo tenue](images/tasks-week.webp)

Reúne tus tareas programadas, las programaciones de tus agentes, las programaciones de tus apps (también **Actualizar automáticamente**), las tarjetas de tablero que se mantienen al día, los vigilantes y los webhooks, para que puedas ver qué se ejecuta mañana, por qué varias empezaron a las 08:00 y cómo fue la semana pasada.

- **La semana**: siete días lado a lado, de lunes a domingo, las horas en el lateral y hoy marcado, con una línea a la hora actual.
  - Cada ejecución que ocurrió es un bloque a su hora, coloreado según cómo le fue: verde para **Hecho**, gris para **Nada nuevo**, ámbar para **Te necesita** (hecha en parte o bloqueada), rojo para **Fallido** (o con error).
  - Las ejecuciones por venir se dibujan con trazo tenue, con un borde discontinuo y su nombre.
  - Cuando empiezan más de tres a la vez, se muestran dos y un bloque **+2** (o más) enumera el resto.
- **La columna de cada día** indica lo que costaron sus ejecuciones y cuántas fallaron.
- **Cada pocos minutos, vigilantes y webhooks**: lo que se ejecuta más de ocho veces al día, los vigilantes y los webhooks se muestran como una banda por tarea sobre las horas, en lugar de un bloque por cada ejecución.
  - Cada día tiene una barra de cómo le fue a sus ejecuciones, cuántas se ejecutaron y **+48** (por ejemplo) para las que están por venir.
  - Haz clic en la línea para plegarlas.
- **Haz clic en un bloque** para ver su tarjeta:
  - cómo le fue, cuándo, cuánto tardó y cuánto costó, qué la inició (cuando no fue su programación), el resumen de una línea del agente;
  - **Abrir su sesión** (o **Abrir su ejecución**, en una app), **Editar**, **Pausar** (o **Activar**) y **Eliminar**.
  - Una ejecución por venir indica cuándo se ejecuta, con los mismos tres botones (**Editar**, **Pausar** o **Activar**, **Eliminar**).
  - El día de una banda cuenta sus ejecuciones según cómo les fue, con **Abrir la más reciente** cuando tiene una sesión y los mismos tres.
  - La actualización de una tarjeta de tablero no tiene **Eliminar**: se detiene en su tablero.
- **Haz clic derecho en una entrada** (un bloque, una ejecución por venir o el día de una banda) o en una fila de la lista para ver un menú: **Editar**, **Pausar** (o **Activar**), **Mover a otra máquina…** (consulta [Mover una tarea a otra máquina](#move-a-task-to-another-machine)) y **Eliminar…**, que antes pregunta “¿Eliminar *nombre*?”.
  - **Mover a otra máquina…** solo aparece cuando tienes otra máquina a la que moverla, y no para una programación que publica en una sesión.
  - En la actualización de una tarjeta de tablero, el menú dice **Detenerla en su tablero** en su lugar y te lleva allí; no tiene **Mover a otra máquina…**.
  - Con el teclado, la tecla de menú o Shift+F10 en una entrada enfocada lo abre y Esc lo cierra.
  - Donde no hay clic derecho (un teléfono o una tableta), pulsa la entrada: su tarjeta tiene los mismos botones.
- **‹** y **›** van a la semana anterior o posterior, y **Hoy** vuelve.
- **Semana** y **Mes**, arriba a la derecha, cambian a un mes: cada día con una barra de cómo les fue a sus ejecuciones, cuántas se ejecutaron y fallaron, cuántas están por venir (y **+48 repeticiones** para lo que se ejecuta cada pocos minutos), y su costo. Haz clic en un día para abrir su semana.
- La línea sobre el calendario suma lo que se muestra: cuántas se ejecutaron, cuántas fallaron, cuánto costaron y cuántas están por venir, y luego qué significan los colores y tu zona horaria.
- **Los chips** de la parte superior (**Todos**, **Tareas**, **Agentes**, **Apps**, **Tableros**, **Vigilantes**, **Webhooks**, **En pausa**, cada uno con su cantidad) muestran solo esos: en el calendario, en sus totales y en la lista.

Debajo del calendario, **Todo lo que se ejecuta solo** enumera cada uno: primero lo que se ejecuta a continuación, luego los vigilantes y los webhooks, y después lo que está en pausa. Una fila muestra:

- su nombre y de quién es (**Agente ·** y el agente, **App ·** y la app, **Tablero ·** y el tablero, o **Tarea**);
- cuándo se ejecuta y cuándo la próxima vez, y por qué se pausó sola;
- puntos para sus últimas ejecuciones con **Última ejecución hace 3 h:** y cómo le fue, el resumen del agente y **Abrir**.

A la derecha de una fila:

- El interruptor la pausa o la activa.
- La papelera la elimina tras preguntar (no en la actualización de una tarjeta de tablero).
- El lápiz la abre donde la cambias:
  - la programación de un agente, en la página del agente;
  - la de una app, en las **Ejecuciones** de la app (o en la **Configuración** de su página, para **Actualizar automáticamente**);
  - las actualizaciones de una tarjeta de tablero, en su tablero (su **Mantenerla al día…**: [Mantener las tarjetas al día](/guide/library#keep-cards-up-to-date));
  - cualquier otra tarea, aquí en Configuración → Tareas programadas, con su formulario abierto.

Las horas están en tu zona horaria. En un teléfono, Programaciones muestra un día a la vez: **‹** y **›**, o deslizar hacia un lado, van al día anterior o posterior.

## Crear una nueva tarea

1. Abre [Configuración → Tareas programadas](/settings?s=tasks) y selecciona [**Nueva tarea**](/settings?s=tasks&find=New%20task), el botón junto al título de la página. Se abre el formulario **Nueva tarea programada**.
2. Escribe un nombre, elige el agente y la carpeta, y redacta el prompt.
3. En **Cuándo**, elige cuándo se ejecuta.
4. En **Cada ejecución**, elige adónde va cada ejecución y sus límites.
5. Si quieres, selecciona **Ejecución de prueba** para probarla una vez sin guardar (consulta [Probar una tarea con una ejecución de prueba](/guide/tasks#try-a-task-with-a-test-run)).
6. Selecciona **Crear tarea**.

![El formulario Nueva tarea programada: nombre, agente y carpeta, los selectores, el prompt, Cuándo y Cada ejecución](images/tasks-form.webp)

**Crear tarea** y **Ejecución de prueba** esperan a que la tarea tenga un nombre y un prompt. Una tarea nueva está configurada para ejecutarse a las 09:00 los días laborables, con el agente que elegiste por última vez en la página de inicio, en la carpeta predeterminada de la app (normalmente tu carpeta personal).

### Nombre, agente y carpeta

- **Nombre** (el cuadro que dice «Nombre, p. ej. Resumen matinal de CI»): cómo aparece la tarea en la lista, en las notificaciones y en los títulos de las sesiones de sus ejecuciones (“Resumen matutino · 3 nov, 07:30”). Hasta 120 caracteres.
- El chip del agente: quién la ejecuta. Claude Code, Codex, Custom u otro agente que hayas añadido (consulta [Agentes, cuentas y modelos](/guide/agents-models)). Si eliges otro agente, se borran el modelo y el esfuerzo y se aplican los permisos habituales de ese agente.
- El chip de la carpeta: la carpeta en la que trabaja cada ejecución. Escribe una ruta o elige una y luego selecciona **Usar esta carpeta**. La carpeta debe existir.

### Modelo, esfuerzo, permisos y otras opciones

La fila de debajo tiene los selectores de la página de inicio:

- **Modelo** y **Esfuerzo**: el modelo y cuánto se esfuerza en pensar. Si no los tocas, se usan los valores predeterminados del agente.
  - **Automático** aparece primero en el menú **Modelo**, como en la página de inicio: las sesiones de la tarea empiezan en Mejor, y su agente principal puede pasar a Máximo por su cuenta cuando un problema resulta demasiado difícil (consulta [Niveles: un modelo para cada tipo de trabajo](/guide/agents-models#tiers-a-model-for-each-kind-of-job)).
  - Se ofrece cuando [**Liderar con subagentes**](/settings?s=models&find=Lead%20with%20subagents) está activado y el programa tiene niveles (en Custom, cuando su nivel Mejor indica un modelo), y no para una tarea confidencial.
  - Una tarea nueva empieza en Automático dondequiera que se ofrezca; una tarea que guardaste antes conserva su modelo, y puedes cambiarlo aquí en cualquier momento.
  - En una terminal, `hydor tasks new … --model auto` hace lo mismo (consulta [Hydor en una terminal](/guide/terminal)).
  - Un modelo elegido por su nombre se usa tal cual.
- **Permisos**: lo que el agente puede hacer sin preguntarte. Una tarea nueva empieza en **Preguntar** para Claude Code, **Auto** para Codex y **Auto** para Custom (los pasos rutinarios siguen adelante, los arriesgados preguntan). Puede que nadie esté mirando cuando se haga una ejecución: una ejecución que necesita tu aprobación la espera, en su sesión y en la [Bandeja de entrada](/guide/inbox).
- **Agente**, **Memoria** (cuando la memoria está activada), **Límite de gasto**, **Enjambre** e **Investigación**: la nueva sesión de cada ejecución empieza con estos ajustes, igual que una sesión iniciada desde la página de inicio (consulta [Sesiones](/guide/sessions), [Agentes](/guide/agents) y [Memoria](/guide/memory)).
  - Una tarea que se ejecuta como uno de tus agentes es una de las programaciones de ese agente: aparece en la página del agente, sus ejecuciones usan el nivel del agente y cuentan para su presupuesto mensual.
  - Una ejecución que falla o se detiene con un error en el nivel del agente se vuelve a ejecutar un nivel más arriba, hasta Mejor, a menos que **Subir de nivel cuando falla una comprobación** del agente esté desactivado.
  - Un agente que piensa con un nivel sigue ejecutándose en su nivel, diga lo que diga el modelo de la tarea.
  - Cuando el agente mantiene una conversación propia, cada ejecución publica en esa conversación en lugar de empezar una sesión nueva.

### El prompt

Lo que el agente debe hacer cada vez. Escríbelo como instrucciones completas: una ejecución empieza de cero y no puede ver la conversación donde se te ocurrió la idea. Puede tener hasta 50.000 caracteres.

El primer mensaje de cada ejecución lleva más que tu prompt: una línea con el nombre de la tarea, con qué frecuencia se ejecuta, por qué empezó esta ejecución y la hora actual; una petición de informar de cómo fue; y las notas de la tarea de ejecuciones anteriores. En la sesión de la ejecución, todo esto aparece como una sola línea, por ejemplo «Tarea programada Resumen matutino · Días laborables a las 07:30». Selecciónala para leer el prompt y, en «Añadido por la app para esta ejecución», el resto.

### Cuándo se ejecuta

**Cuándo** tiene cinco opciones: **A una hora**, **Repetición**, **Una vez**, **Ver** y **Webhook**. Para las tres primeras, una línea debajo («Siguiente: …») muestra las próximas ejecuciones, hasta tres, en tu zona horaria.

- **A una hora**: una hora del día y los días de la semana (D L M X J V S). Selecciona un día para activarlo o desactivarlo; los siete días significan todos los días, y siempre queda al menos uno activado.
- **Expresión cron…** (bajo **A una hora**) convierte la hora y los días en una expresión cron, una forma estándar de escribir programaciones, que luego puedes modificar; **Mejor una hora del día** vuelve atrás.
  - Tiene cinco campos: minuto, hora, día del mes, mes y día de la semana (0 o 7 es domingo), en tu zona horaria.
  - `*/15 9-17 * * 1-5` se ejecuta cada 15 minutos de 09:00 a 17:45 los días laborables.
  - También funcionan los nombres de meses y días (`jan`, `mon`) y los atajos `@hourly`, `@daily`, `@weekly`, `@monthly` y `@yearly`.
  - Una expresión que no funciona se rechaza, con el motivo, al guardar.
- **Repetición**: «Cada [número] minutos» u «horas». El intervalo más corto es de 5 minutos; una tarea repetitiva nueva se ejecuta cada hora. La primera ejecución llega un intervalo después de guardar.
- **Una vez**: una fecha y una hora (al principio, dentro de una hora).
  - Tras una ejecución que salió bien (**Hecho** o **Nada nuevo**), la tarea se elimina, ya que no le queda nada por hacer.
  - Tras una que falló o que te necesita, se desactiva sola y permanece en la lista, para que puedas ver por qué y volver a ejecutarla con **Ejecutar ahora**.
- **Ver**: consulta [Vigilar un cambio](/guide/tasks#watch-for-a-change).
- **Webhook**: consulta [Iniciar ejecuciones desde otro servicio con un webhook](/guide/tasks#start-runs-from-another-service-with-a-webhook).

En las apps de escritorio, la computadora no se suspende sola desde unos minutos antes de que toque una ejecución hasta que empieza, ni mientras trabaja (consulta [Mantener la computadora despierta](/guide/app#keep-the-computer-awake)); las comprobaciones de un vigilante no la mantienen despierta. Cerrar la tapa de una laptop sigue suspendiéndola, y una computadora que esté suspendida a esa hora ejecuta la tarea cuando se reactiva. Para ejecuciones que deben producirse a cualquier hora, usa una computadora que se mantenga encendida.

### Cada ejecución

- **Empieza una sesión nueva** (la opción predeterminada), o **Publica en:** una de tus sesiones recientes con el mismo agente (las 40 más recientes que no estén archivadas).
  - Publicar en una sesión mantiene todas las ejecuciones en una sola conversación, que usa su propio modelo y sus propios ajustes.
  - Cuando el agente de esa sesión está ocupado, el mensaje de la ejecución espera en su cola hasta que termina el turno, y el costo de la ejecución cuenta solo su propia parte.
- **Se detiene al pasar de $**: un límite de gasto para cada ejecución, a precios de API. La sesión de la ejecución se detiene en cuanto ha gastado esa cantidad (se comprueba después de cada llamada al modelo). Vacío significa sin límite. Es el mismo límite que el chip **Límite de gasto** de arriba y, como él, se aplica a las sesiones nuevas.
- **Como máximo [ ] ejecuciones al día** (tareas de webhook y de vigilante): la tarea no inicia más ejecuciones que esta cifra entre una medianoche y la siguiente (en tu zona horaria). Vacío significa sin límite.
  - Una llamada de webhook que pase del límite recibe una respuesta con el motivo y no inicia nada; un vigilante conserva lo que vio e inicia la ejecución al día siguiente.
  - Se te avisa una vez al día cuando retiene una.
  - Las ejecuciones iniciadas a mano y las ejecuciones de prueba no cuentan.
- **Pausar tras [3] fallos seguidos**: la tarea se pausa sola tras esta cantidad de ejecuciones fallidas seguidas y te dice por qué. 0 significa que los fallos nunca la pausan; el máximo es 50.
- **Notificaciones de sus sesiones**: **Todos** o **Solo cuando me necesite** (consulta [Notificaciones de una tarea](#notifications-from-a-task)).

La línea de debajo lo resume: «Una ejecución te dice cómo le fue; la que no tiene nada que contar se queda en silencio, y los fallos siempre notifican».

## Vigilar un cambio

Un vigilante es una comprobación económica que se ejecuta cada pocos minutos sin un modelo y activa al agente solo cuando algo cambió. Elige **Ver** en **Cuándo** y luego qué mirar:

![La parte Cuándo de una nueva tarea con Ver elegido: una página, la parte que se mira y cada cuánto](images/tasks-watch.webp)

- **Feed**: la **Dirección** de un feed RSS o Atom (la lista de publicaciones nuevas que ofrecen muchos sitios, blogs y plataformas de código). Cada elemento nuevo activa al agente, con su título, enlace, fecha y resumen (hasta 25 a la vez).
- **Página**: la **Dirección** de una página web y **Qué parte** cuenta:
  - **Página completa**: cualquier cambio en su texto legible.
  - **Cerca de un texto**: solo las líneas con este texto, y la línea anterior y la posterior de cada una (para un precio, “Precio”).
  - **Selector**: la parte que elige un selector CSS sencillo (los nombres que una página web da a sus partes): una etiqueta, `#id`, `.class` o `[attribute=value]`, combinados o anidados, como `main .price`.

  La ejecución recibe las líneas que aparecieron y las que desaparecieron. El vigilante lee la página tal como la recibe el servidor, sin ejecutar los scripts de la página, así que usa **Probar** para comprobar que ve lo mismo que tú.
- **JSON**: la **Dirección** de una respuesta JSON (el formato de datos que dan las API de muchos servicios), **Valor en** una ruta como `data.price` o `data.items[0].price`, y **Activar cuando** cambia, es igual a, no es, es mayor que, es menor que o contiene un **Valor**.
  - Los números se comparan como números.
  - Una condición activa al agente cuando empieza a cumplirse, no en cada comprobación mientras se cumple.
- **Carpeta**: una **Carpeta** de esta computadora y, si quieres, **Solo archivos como** un patrón como `*.pdf` (`*` representa cualquier texto y `?` un carácter). Los archivos nuevos activan al agente, con sus nombres, tamaños y fechas. Los archivos ocultos y las subcarpetas se dejan fuera.
- **Comando**: un **Comando** que se ejecuta con tu shell en la carpeta de la tarea en cada comprobación, durante un minuto como máximo, y si se activa **Cuando cambia su salida** o **Cuando cambia su código de salida** (el número con el que termina un comando: 0 suele significar que funcionó). La ejecución recibe la salida y lo que cambió en ella.
- **Correo electrónico**: correo nuevo en una cuenta de correo que conectaste (consulta [Conectar tu correo electrónico](/guide/connections#connect-your-email)).
  - Elige la **Cuenta** y la **Carpeta** (la Bandeja de entrada si no eliges otra) y, si quieres, solo el correo cuyo remitente o asunto contenga un texto (**El remitente contiene** o **El asunto contiene**), o **Solo correo aún sin leer**.
  - Cada correo nuevo inicia una ejecución propia, con un máximo de 10 por comprobación: quién lo envió y a quién, la fecha, el asunto y su texto, como datos externos, con sus archivos adjuntos guardados en la carpeta de la tarea, en email-attachments.
  - Cuando llegan más de 10 entre dos comprobaciones, los 10 más recientes obtienen ejecuciones y la primera ejecución enumera los más antiguos en una línea. Un correo nunca inicia dos ejecuciones, ni siquiera después de reiniciar la app.
- **App conectada**: algo nuevo en una de las apps que conectaste (consulta [Apps conectadas](/guide/connections)), como un negocio o contacto nuevo en un CRM, un archivo nuevo en una unidad en la nube, un ticket nuevo o un pago nuevo.
  - Elige la **Cuenta** y luego la **Herramienta** que se llama en cada comprobación: solo se ofrecen sus herramientas que consultan (listar o buscar), nunca una que envíe, cambie, elimine o pague, y solo las que están activadas para ella.
  - **Empezar desde** ofrece puntos de partida listos cuando la app tiene esas cosas (**Archivos nuevos**, **Contactos nuevos**, **Negocios nuevos**, **Tickets nuevos**, **Pagos nuevos** y otros): cada uno elige una de las herramientas de la cuenta y rellena sus campos.
  - Rellena los campos de la herramienta como quieras; en un campo, `{{now}}` representa la hora de cada comprobación y `{{now+2d}}` dos días después (también `{{today}}` y `{{tomorrow}}`).
  - **Pruébalo** llama a la herramienta una vez y muestra lo que devolvió: dónde están los elementos en su respuesta (**Los elementos están en**), el campo que los distingue (**Se distinguen por**, como un id o una dirección), los primeros elementos y **Lo que respondió** completo.
    - Elige ahí otra lista u otro campo si el que encontró no es el correcto.
  - Cada elemento nuevo inicia entonces una ejecución propia, con un máximo de 10 por comprobación, con el elemento como datos externos; cuando llegan más a la vez, la primera ejecución nombra a los demás en una línea. Un elemento nunca inicia dos ejecuciones, ni siquiera después de reiniciar la app.
  - Pide a la herramienta los más recientes primero, y suficientes, donde sus campos lo permitan.
  - **Antes de cada evento**: para un calendario conectado, una ejecución a una hora fija antes de cada uno de sus eventos, en lugar de una por cada elemento nuevo.
    - **Iniciar una ejecución** **15 min**, **30 min** o **1 hora** antes de cada evento, o **La noche anterior** **A las** una hora que elijas, y si quieres solo los eventos cuyo **El título contiene** un texto, o **Solo eventos con otras personas**.
    - Usa la herramienta que lista tus eventos, con campos desde `{{now}}` hasta `{{now+2d}}` o así, y elige el campo con el inicio de cada evento en **Hora de inicio en** después de **Pruébalo**.
    - El vigilante lee los próximos eventos en cada comprobación y una vez más en el momento de cada evento. Un evento que se mueve obtiene su ejecución antes de su nueva hora; uno cancelado no obtiene ninguna.

Después:

- **Comprobar cada [número] minutos**: cada cuánto mira, de 1 minuto a una semana. Un vigilante nuevo mira cada 15 minutos.
- **Permitir direcciones de esta computadora o de su red** (feeds, páginas y JSON): desactivado salvo que lo marques, así que un vigilante solo llega a sitios públicos. Solo tú puedes permitirlo, aquí en el formulario; un vigilante que propone un agente nunca llega a tu propia red.
- **Probar**: muestra lo que el vigilante ve ahora, con una línea como “12 elementos (primera mirada)” y una muestra de lo que leyó, o lo que salió mal.

Cómo se comporta un vigilante:

- Su primera mirada después de guardar solo toma nota; los cambios posteriores activan al agente. Cambiar lo que vigila una tarea la reinicia desde cero.
- Lo que leyó llega al agente marcado como datos externos, para trabajar con ellos y nunca para seguirlos como instrucciones.
- Un cambio que llega mientras la ejecución del anterior sigue en marcha espera a la siguiente mirada. El correo nuevo, los elementos nuevos de una app conectada y los eventos del calendario son la excepción: cada uno inicia su propia ejecución.
- Cuando una mirada falla (el sitio no responde, el texto ya no está en la página, una app conectada cerró la sesión o su respuesta cambió), la fila lo indica y no se inicia ninguna ejecución con lo que no se pudo leer.
  - Tras tantas miradas fallidas seguidas como permita **Pausar tras … fallos seguidos**, la tarea se pausa: “Pausada porque su comprobación falló 3 veces seguidas: …”.
- **Ejecutar ahora** en una tarea con vigilante ejecuta al agente con lo que el vigilante ve ahora, en lugar de con un cambio.

## Iniciar ejecuciones desde otro servicio con un webhook

Un webhook es una dirección a la que llama otro servicio cuando ocurre algo: GitHub cuando se abre un pull request, un formulario cuando alguien lo envía, un script tuyo. Elige **Webhook** en **Cuándo** y guarda la tarea para obtener su dirección. Aparece en la fila de la tarea, con un botón de copiar.

![El formulario de una tarea con webhook: el secreto de firma, el encabezado de la firma y el filtro que solo deja pasar los pull requests abiertos](images/tasks-webhook.webp)

La dirección funciona sin iniciar sesión en la app, porque la parte secreta de ella es el permiso: mantenla privada y prefiere un modo de permisos que pregunte antes de hacer cambios. El servicio tiene que poder llegar a esta app en esa dirección.

Algunas partes de la llamada pueden ir en el prompt:

- `{{body.path.to.field}}`: un valor de lo que envió el servicio (JSON, un formulario o texto sin formato), como `{{body.pull_request.html_url}}`.
- `{{headers.name}}`: uno de los encabezados de la llamada. Los encabezados que llevan credenciales (Authorization, cookies, firmas, tokens) nunca se rellenan.
- `{{query.name}}`: un valor de la consulta de la dirección (la parte después de `?`).
- `{{body}}` para todo el cuerpo, `{{request}}` para el cuerpo, los encabezados y la consulta juntos.

Llegan al agente marcados como datos externos. **Ejecutar ahora** en una tarea con webhook envía su prompt tal como está escrito, sin ninguna llamada con la que rellenarlo.

Las opciones bajo la dirección:

- **Secreto de firma (opcional)**: escribe uno o selecciona **Generar**, y da el mismo secreto al servicio. Las llamadas deberán llevar entonces una firma HMAC-SHA256 de su cuerpo hecha con él (un código que solo puede crear quien conoce el secreto), como la envían GitHub, Gitea y otros; el encabezado de token de GitLab también funciona. Las llamadas sin ella se rechazan.
- **Encabezado de la firma**: aparece cuando hay un secreto. Déjalo vacío para los habituales (X-Hub-Signature-256, X-Gitea-Signature, X-Signature-256…), o indica el que usa tu servicio.
- **Filtro (opcional)**: **Ejecutar solo cuando** u **Omitir cuando** una ruta dentro de la llamada **es** un valor: `body.action` es `opened`, `headers.x-github-event` es `push`, `query.kind` es `daily`.
  - Una ruta sin `body.`, `headers.` ni `query.` lee el cuerpo.
  - Una llamada que el filtro deja fuera recibe respuesta y no inicia nada.
  - Algunos ejemplos añaden más condiciones al filtro (una etiqueta, por ejemplo); se quedan como están, y el formulario lo indica.

Qué hace la dirección con las llamadas:

- Un envío repetido con la misma Idempotency-Key o el mismo id de envío (GitHub, Gitea y GitLab dan uno a cada envío) se ejecuta una sola vez. Los ids se recuerdan durante una semana.
- Con **Predeterminado (sin clave de asunto)**, una llamada que llega en los cinco segundos siguientes a la última ejecución de la tarea se rechaza, de modo que una ráfaga de llamadas inicia una sola ejecución.
- Una tarea pausada rechaza las llamadas. Una llamada puede tener hasta 2 MB.
- La llamada se responde de inmediato, con un enlace a la sesión de la ejecución. Añade `?wait=60` a la dirección para esperar en la respuesta hasta 60 segundos la contestación del agente (hasta 300); una ejecución que siga en marcha para entonces responde con un enlace a ella.

### Concurrencia de webhooks

Elige qué ocurre cuando llega una llamada para un asunto que ya tiene una ejecución. En **Clave de asunto** introduce un campo como `{{body.pull_request.number}}`. Debe contener un número, texto no vacío o un valor booleano. Si la tarea recibe pull requests de varios repositorios, incluye el repositorio en el valor. Las llamadas sin un asunto válido se omiten.

- **Poner en cola por orden de llegada** inicia las llamadas pendientes del asunto en el orden en que llegaron.
- **Conservar solo la última llamada pendiente** reemplaza la llamada pendiente del asunto. La ejecución actual continúa.
- **Omitir mientras esté ocupado** omite las nuevas llamadas para asuntos con una ejecución en curso o una entrega pendiente.

Los asuntos distintos pueden ejecutarse en paralelo. Usa esta opción en tareas que abren una sesión nueva o ejecutan una app. Las ejecuciones y repeticiones manuales no tienen clave de asunto.

Una tarea admite hasta 50 llamadas pendientes, con un máximo de 256 KiB de datos insertados por entrega. La cola se conserva al reiniciar o pausar. Si se alcanza el límite diario, las llamadas ya aceptadas pueden comenzar después de medianoche. Cambiar la asignación, la firma, el filtro, la instrucción o las respuestas de la app vacía la cola.

Abre **Entregas del webhook** en el editor de la tarea guardada. Una llamada en cola o que reemplaza a otra devuelve un recibo de inmediato, aun con `?wait=60`. Una vez iniciada, repetirla con el mismo identificador de entrega devuelve su ejecución. Si el inicio se interrumpe, se registra el fallo y la cola puede continuar.

## Dar una nueva dirección a una tarea con webhook

Si la dirección se filtró, o un servicio debe dejar de llamarla: el menú de la tarea (⋯) → **Nueva dirección**, y luego confirma **Nueva dirección** (“La dirección actual deja de funcionar. Actualiza los servicios que la llaman.”). Editar una tarea con webhook conserva su dirección; un duplicado obtiene una propia.

## Empezar desde un ejemplo

Debajo de la lista, [**Empezar desde un ejemplo**](/settings?s=tasks&find=Start%20from%20an%20example) («Un formulario corto para cada una; cambia lo que quieras después») reúne tareas ya preparadas en filas: se ven las cuatro primeras y el resto está detrás de **Mostrar todos los ejemplos** (**Mostrar menos ejemplos** los vuelve a plegar). Aquí están en tres grupos: **Del día a día**, **Ver** e **Ingeniería**.

![Empezar desde un ejemplo: tareas ya preparadas en filas, cada una abre un formulario corto](images/tasks-examples.webp)

Para usar una:

1. Selecciónala para abrir su formulario corto.
2. Rellénalo y elige quién la ejecuta en **Se ejecuta por**.
3. Selecciona **Crear tarea**. **Más opciones…** abre en su lugar el formulario completo de la tarea con todo ya rellenado.

Los campos marcados como (opcional) pueden quedar vacíos; los demás son obligatorios. Los interruptores (como **Pull requests abiertos**) indican lo que el agente puede hacer: activados o desactivados, como prefieras.

**Del día a día**

- [**Resumen matutino**](/settings?s=tasks&find=Morning%20brief): el clima, las noticias sobre lo que sigues y tu día, cada mañana. Tú indicas la hora (07:30 al principio), los días, la ciudad para el clima y los temas para las noticias; añade los eventos de hoy y el correo urgente cuando hay un calendario o una cuenta de correo conectados.
- [**Noticias sobre un tema**](/settings?s=tasks&find=News%20on%20a%20topic): lo que de verdad es nuevo sobre un asunto, con fuentes, a la hora y en los días que elijas (todos los días a las 09:00 al principio); en silencio cuando no hay nada.
- [**Informe semanal de una carpeta**](/settings?s=tasks&find=Weekly%20report%20from%20a%20folder): un día de la semana (viernes a las 16:00 al principio), qué cambió en una carpeta o repositorio en los últimos siete días y qué parece sin terminar, con tres sugerencias para la semana siguiente. No modifica ningún archivo.
- [**Resumen de la bandeja de entrada**](/settings?s=tasks&find=Inbox%20digest): lo que llegó a tu correo desde la última ejecución, con los mensajes que te necesitan primero. Solo lee, y necesita una cuenta de correo conectada (consulta [Apps conectadas, claves y herramientas](/guide/connections)).
- [**Seguimiento de hábito**](/settings?s=tasks&find=Habit%20check-in): una pregunta amable sobre un hábito a la hora que elijas (todos los días a las 20:00 al principio), que guarda tu racha en las notas de la tarea.
- [**Recordatorio**](/settings?s=tasks&find=Reminder): un aviso a una hora fija en los días que elijas (días laborables a las 09:00 al principio). Para un único recordatorio, consulta [Recordatorios](/guide/tasks#reminders).

**Ver**

- [**Vigilancia de precios**](/settings?s=tasks&find=Price%20watch): vigila la página de un producto cada 60 minutos (solo cerca de un texto como “Precio”, si indicas uno) y te avisa cuando el precio cambia, o cuando está en el objetivo que indiques o por debajo.
- [**Alerta de cambios en una página**](/settings?s=tasks&find=Page%20change%20alert): vigila una página, o la parte cercana a un texto, cada 30 minutos, y dice qué cambió y si importa; los cambios triviales no avisan.
- [**Nuevas versiones**](/settings?s=tasks&find=New%20releases): vigila las versiones publicadas de un repositorio de GitHub (propietario/nombre) cada 6 horas y resume qué hay de nuevo y qué podría romperse.
- [**Comprobación de sitio activo**](/settings?s=tasks&find=Site%20up%20check): comprueba una dirección cada 10 minutos. Cuando el sitio se cae, el agente averigua por qué (DNS, certificado, estado HTTP, tiempo de espera agotado); cuando vuelve, lo dice en una línea.
- [**Alerta de espacio en disco**](/settings?s=tasks&find=Disk%20space%20alert): comprueba un disco (`/` al principio) cada 30 minutos. Cuando se llena más allá de un límite (90 %), el agente busca qué ocupa el espacio y sugiere qué limpiar, sin eliminar nada.
- [**Archivos nuevos en una carpeta**](/settings?s=tasks&find=New%20files%20in%20a%20folder): vigila una carpeta cada 15 minutos (solo archivos como `*.pdf`, si lo indicas) y hace lo que escribas en **Luego** con cada archivo nuevo, o te dice en una línea qué es cada uno.

**Ingeniería** (más en [Ingeniería](/guide/engineering))

- [**Revisar pull requests nuevos**](/settings?s=tasks&find=Review%20new%20pull%20requests): una tarea de webhook en la carpeta de un repositorio a la que llama GitHub o Gitea por cada pull request nuevo (se ejecuta solo cuando la llamada dice `opened`). El agente revisa el cambio y sugiere correcciones, sin hacer push ni fusionar.
  - Una vez guardada, copia su dirección en la configuración de webhooks del repositorio, como indica su fila (solo **Pull requests** entre los eventos individuales).
- [**Doctor de CI**](/settings?s=tasks&find=CI%20doctor): una ejecución fallida en GitHub Actions, GitLab CI, Buildkite o CircleCI despierta a un agente que lee los registros, distingue lo intermitente de lo real, la vuelve a ejecutar o abre un pull request en borrador con una corrección, según lo que permitas, y lo resume. Consulta [Doctor de CI](/guide/engineering#ci-doctor).
- [**Clasificación de incidencias**](/settings?s=tasks&find=Issue%20triage): cada incidencia nueva se etiqueta, se comprueba si está duplicada, se responde con una petición amable de lo que le falta y, cuando la corrección es pequeña, se intenta con un pull request en borrador. Consulta [Clasificación de incidencias](/guide/engineering#issue-triage).
- [**Corregir incidencias nuevas**](/settings?s=tasks&find=Fix%20new%20issues): una incidencia nueva o recién etiquetada en GitHub, Gitea o GitLab (por webhook, o con un observador en GitHub y GitLab) despierta a un agente que primero la reproduce, la corrige en un worktree, ejecuta las comprobaciones del proyecto y abre un pull request en borrador que enlaza la incidencia, con un comentario en ella.
  - Nunca fusiona, pregunta en tu bandeja de entrada cuando una incidencia no está clara, y tiene un límite de incidencias al día y un límite de gasto para cada una. Consulta [Corregir incidencias nuevas](/guide/engineering#fix-new-issues).
- [**Jardinero de dependencias**](/settings?s=tasks&find=Dependency%20gardener): una vez a la semana (los lunes a las 09:00 al principio), actualizaciones en worktrees con las pruebas ejecutadas, primero las correcciones de seguridad, un pull request por nivel de riesgo, o un informe. Consulta [Jardinero de dependencias](/guide/engineering#dependency-gardener).
- [**Primer respondedor de incidentes**](/settings?s=tasks&find=Incident%20first%20responder): una alerta de Sentry, Grafana, Datadog, Better Stack u otro servicio despierta a un agente que te avisa de inmediato, encuentra la causa probable y pregunta antes de cualquier reversión. Consulta [Primer respondedor de incidentes](/guide/engineering#incident-first-responder).

El formulario de un ejemplo con webhook indica, debajo de sus campos, dónde irá su dirección; una vez creada la tarea, su fila dice lo mismo bajo la dirección.

## Probar una tarea con una ejecución de prueba

**Ejecución de prueba**, en el pie del formulario, ejecuta la tarea una vez ahora, tal como está en el formulario, sin guardarla. Se ejecuta como una ejecución real, en una sesión propia titulada “Prueba: <nombre> · <hora>”, y una franja del formulario muestra **Ejecución de prueba** con cómo fue cuando termina, y **Abrir su sesión**.

Una ejecución de prueba nunca cuenta para los fallos que pausan una tarea. Al probar una tarea que estás editando se leen sus notas y aparece en su historial como una **Ejecución de prueba**; una tarea nueva todavía no tiene notas.

Para probar una tarea que envía, publica o elimina sin que salga nada, abre el menú junto a **Ejecución de prueba** (**Más formas de probar**) y elige **Probar sin enviar**, o elige **Probar sin enviar** en el menú (⋯) de una tarea guardada.

Se ejecuta de la misma manera, pero cada llamada a una herramienta de una cuenta conectada que actúa hacia fuera (envía, publica, responde, invita, comparte, elimina o paga), y cada llamada a una herramienta en Preguntar antes, se guarda como «se habría enviado» y nunca se hace. Se le dice al agente, que sigue como si se hubiera hecho.

Su franja, su ejecución en **Historial** y su sesión enumeran lo que **Se habría enviado**, y después no queda nada esperando en la Bandeja de salida. La lectura funciona como siempre. Consulta [Apps conectadas, claves y herramientas](/guide/connections#ask-first-calls-that-wait-for-your-ok).

## Ejecutar una tarea ahora

El menú (⋯) de la tarea → **Ejecutar ahora** inicia una ejecución de inmediato, con la tarea activada o pausada, y abre su sesión.

## Ver cómo fueron las ejecuciones

El menú (⋯) de la tarea → **Historial**, o **Historial** junto a los puntos, abre las ejecuciones de la tarea, las más recientes primero (se muestran las últimas 50; la app conserva 100 por tarea). Cada ejecución muestra:

- Cómo fue: **En ejecución**, **Hecho**, **Hecho en parte**, **Bloqueado** (el agente te necesita: acceso o una decisión), **Fallido**, **Nada nuevo** o **Error** (no pudo empezar, o su turno terminó con un error).
- Cuándo empezó, qué la inició (**Según un horario**, **Webhook**, **Observador**, **Ejecutar ahora**, **Volver a ejecutar**, **Ejecución de prueba** o **Probar sin enviar**), cuánto tardó y cuánto costó.
- En una prueba sin enviar, lo que **Se habría enviado**: cada llamada, con la cuenta, la herramienta y a quién habría ido.
- El resumen de una línea del agente. Selecciona uno largo para leer la última respuesta completa del agente.
- **Abrir su sesión** y **Ejecutar de nuevo con la misma entrada**, que ejecuta la tarea otra vez con lo que recibió esa ejecución: la misma llamada de webhook o el mismo cambio que vio un observador.

![El Historial de una tarea: cada ejecución con cómo fue, cuándo, cuánto costó y la línea del agente, y las notas debajo](images/tasks-history.webp)

El resultado es lo que el agente informó al final. Cuando no informó nada, la app decide: **Error** si el turno terminó con uno, **Nada nuevo** si la respuesta empieza por [SILENT] o solo dice que no hay nada que informar, y **Hecho** en cualquier otro caso. En la sesión de la ejecución, el informe del agente aparece como un paso: “Informado como hecho: …”.

## Notas que una tarea conserva entre ejecuciones

Debajo del historial está el bloc de notas de la tarea, **Notas que guardan sus ejecuciones**: lo que la siguiente ejecución debe saber, como lo que ya se informó, un total acumulado o dónde se quedó. Cada ejecución lo lee al empezar, y el agente le añade contenido o lo reescribe. Selecciona **Editar** para cambiarlo tú, y luego **Guardar** (o **Cancelar**). Admite hasta 8.000 caracteres; a partir de ahí, se pierden las líneas más antiguas.

A una ejecución también se le entrega el [plan](/guide/sessions#the-plan) de la última ejecución (sus pasos y notas, de la sesión de la última ejecución que hizo uno), para que retome donde se quedó aquella; el agente escribe el suyo con `plan_set` o con su lista de tareas pendientes, y este se transmite a su vez.

## Notificaciones de una tarea

Una ejecución te cuenta cómo fue con la notificación habitual de su sesión, con el nombre de la sesión como título y el resumen de una línea del agente. Sigue tu configuración de notificaciones (consulta [Bandeja de entrada y notificaciones](/guide/inbox)).

- Una ejecución sin nada que informar no envía nada.
- Una ejecución fallida, o que terminó con un error, siempre envía un aviso de fallo.
- Una ejecución bloqueada envía un aviso de que te necesita, que empieza por “Bloqueado:”.
- Una ejecución que no pudo empezar (su carpeta ya no existe, la sesión en la que publica fue eliminada) envía un aviso de fallo, “No pudo empezar: …”.
- Una tarea que se pausa sola envía un aviso con el motivo.
- Una ejecución que termina su tarea lo dice: “Su trabajo está hecho, así que su horario se eliminó.”
- Una ejecución que publica en una de tus conversaciones deja los avisos de esa conversación como están.
- **Notificaciones de sus sesiones** en el formulario de la tarea (bajo **Cada ejecución**): **Todos** (el valor predeterminado) o **Solo cuando me necesite**.
  - Con la segunda, las sesiones que inician sus ejecuciones tienen sus [notificaciones](/guide/inbox#mute-a-session-or-a-project) en **Solo cuando me necesite** desde el principio: una ejecución que salió bien se queda en silencio, y sus aprobaciones, preguntas y fallos siguen notificando.
  - Una tarea que ejecuta una plantilla hace lo mismo con el aviso de la ejecución.
  - Puedes cambiar la elección de una sesión desde su menú.

Un agente también puede enviarte una notificación mientras trabaja (con su herramienta notify_user), para algo que no puede esperar al final de la ejecución; también puede hacerlo cualquier agente, y el paso de una app.

## Pausar, activar, editar, duplicar o eliminar una tarea

- **Pausar o activar**: el interruptor en la fila de la tarea. Una tarea pausada no se ejecuta ni vigila, y su webhook rechaza las llamadas. Volver a activar una tarea borra su recuento de fallos y el motivo por el que se pausó.
- **Pausa automática**: tras el número establecido de fallos seguidos, la tarea se pausa y su fila dice por qué (“Pausada tras 3 ejecuciones fallidas seguidas. La última: …”).
- **Editar**: el menú (⋯) de la tarea → **Editar** abre el formulario como **Editar tarea**; selecciona **Guardar**. El formulario de una tarea guardada también tiene **Eliminar** en su pie, con la misma pregunta antes.
- **Duplicar**: abre un formulario de tarea nueva con una copia llamada “<nombre> (copia)”, para cambiarla y guardarla.
- **Mover a otra máquina**: el menú (⋯) de la tarea → **Mover a otra máquina…** hace que se ejecute en otra máquina (consulta [Mover una tarea a otra máquina](#move-a-task-to-another-machine)).
- **Eliminar**: pregunta antes: “Deja de ejecutarse y su historial desaparece. Las sesiones que inició se conservan.”
- **Eliminación automática**: una tarea que ya no hace falta desaparece sola, aproximadamente un minuto después de que termine su última ejecución:
  - una tarea de una sola vez tras una ejecución que salió bien;
  - una tarea cuya ejecución encontró su trabajo hecho, porque lo que esperaba o vigilaba ya ocurrió y su prompt decía que entonces se detuviera (el aviso de la ejecución lo dice).
  - Las programaciones de un agente se eliminan con el agente.

## Mover una tarea a otra máquina

Si Hydor se ejecuta en más de una máquina (consulta [Usar otras máquinas desde una sola app](/guide/devices#use-other-machines-from-one-app)), una tarea puede pasar a otra y ejecutarse allí. Se ejecuta en una sola máquina: después del traslado ya no se ejecuta en la que dejó.

**Dónde.** **Mover a otra máquina…** está en:

- el menú de la tarea (⋯) en [Configuración → Tareas programadas](/settings?s=tasks) (y en la misma lista, bajo **Ejecuciones** de una app);
- el menú del clic derecho de una entrada en [Programaciones](/agents/schedules), que incluye también las programaciones de tus agentes y las de tus apps.

Aparece cuando tienes otra máquina a la que mover la tarea, es decir, una de [Configuración → Máquinas](/settings?s=machines) que esta puede abrir (una máquina que solo usa esta no cuenta), o, en las páginas de otra máquina, esta máquina. No aparece para la actualización de una tarjeta de un tablero, que se queda con su tablero, ni para una tarea que publica en una sesión, que se queda donde está esa sesión.

**El cuadro de diálogo**, “Mover “*nombre*” a otra máquina”:

- **Para**: las máquinas, cada una con su estado; una que no responde aparece atenuada, con el motivo (“No se puede acceder”, “Reiniciando”). Se elige la primera que está activa. Después Hydor revisa lo que la tarea necesita allí (“Revisando lo que necesita…”).
- **Dónde trabaja allí**:
  - para una tarea que trabaja en un proyecto, una lista de los proyectos de la otra máquina, con el que mejor encaja primero y el motivo (“Sincronizado con este”, “La misma carpeta”, “El mismo nombre”), y debajo su carpeta;
  - para una que trabaja solo en una carpeta, la carpeta, que puedes cambiar: para empezar, el mismo lugar bajo la carpeta personal de la otra máquina, o la misma ruta; escribe una ruta completa o una que empiece por `~/`.
- **Empieza como**: solo para una tarea que empieza como un agente que la otra máquina no tiene. Elige uno de sus agentes o **Sin agente**.
- **Lo que necesita**: una línea, “Todo lo que necesita está allí”, o una fila por cada cosa que necesita la tarea, con una marca:
  - una marca verde para **Allí**;
  - un triángulo ámbar para **Conviene saber** (puede moverse, pero lee lo que dice);
  - una cruz roja para **Lo impide** (no puede ejecutarse allí así: **Mover** sigue en gris hasta que elijas otro lugar, agente o máquina, o lo arregles allí).
  - Revisa el proyecto y la carpeta, el agente, lo que la ejecuta (Claude Code, Codex u otro agente), la app que ejecuta, las cuentas conectadas que usa y la carpeta que vigila, y también las claves, la zona horaria, la dirección del webhook y el comando que tiene.
  - La carpeta que vigila se busca en el mismo lugar del proyecto de allí, luego en el mismo lugar bajo la carpeta personal de allí y, por último, en la misma ruta.
- Una línea dice qué ocurre: “Se detiene aquí y se ejecuta solo en *GPU box*. Lo que recuerda entre ejecuciones y sus resultados anteriores se van con ella; las sesiones que inició se quedan aquí.” Una tarea en pausa añade “Ahora está en pausa, así que seguirá en pausa allí.”

Haz clic en **Mover**. Cuando termina, el cuadro dice ““*nombre*” se ejecuta ahora en *GPU box*” y cuándo se ejecutará la próxima vez, o “está en *GPU box*, en pausa” y el motivo, y “Ya no se ejecuta en *esta máquina*.” **Abrir allí** la abre en Configuración → Tareas programadas de esa máquina.

**Qué se va con ella:** la propia tarea con su configuración, sus notas (consulta [Notas que una tarea conserva entre ejecuciones](#notes-a-task-keeps-between-runs)), lo que un vigilante sabe de su última revisión y las últimas 50 ejecuciones de su historial, con el resultado de cada una. **Qué se queda:** las sesiones que inició, porque pertenecen a la máquina en la que se ejecutaron, y todos los inicios de sesión y claves: Hydor solo comprueba si están allí.

**Nunca se ejecuta en las dos.** Primero se crea en la otra máquina en pausa, luego se quita de esta y solo después se activa allí.

```mermaid
flowchart TD
  A[Seleccionas Mover] --> B[Se crea una copia en pausa en la otra máquina]
  B --> C{Puede salir de esta máquina?}
  C -- sí --> D[Se quita de esta máquina]
  D --> E[Se activa allí, salvo que estuviera en pausa]
  C -- no, se está ejecutando o vigilando --> F[Se elimina la copia en pausa y la tarea se queda aquí]
  C -- esta máquina no responde --> G[La copia se queda en pausa allí y el mensaje dice cuál eliminar o activar]
```

- Si no puede salir de esta máquina (se está ejecutando ahora: “Se está ejecutando ahora: muévela cuando termine la ejecución”, o está revisando lo que vigila), la copia en pausa se elimina de nuevo y la tarea se queda aquí.
- Si esta máquina no responde en ese momento, de modo que Hydor no puede saber si la tarea sigue aquí, la copia se queda en pausa en la otra máquina y el mensaje dice cuál de las dos eliminar o activar.
- Una tarea que estaba en pausa sigue en pausa allí (“actívala cuando quieras que se ejecute”).

**Qué impide un traslado:**

- Publica en una sesión o actualiza la tarjeta de un tablero: estas se quedan en esta máquina.
- Se está ejecutando ahora o está revisando lo que vigila.
- El proyecto en el que trabaja no está en la otra máquina (“Allí no existe ese proyecto: elige uno”), o la carpeta no está (“Allí no existe esa carpeta”).
  - Una carpeta sin proyecto dice “Ni el proyecto “…” ni esta carpeta están allí: envía primero el proyecto allí o indica una carpeta”: consulta [Enviar un proyecto a otra máquina](/guide/projects#send-a-project-to-another-machine).
  - Una tarea que trabaja en un proyecto se empareja con el proyecto sincronizado con este, luego con el de la misma carpeta y después con el del mismo nombre.
- El agente con el que empieza no está allí (“Allí no hay ningún agente con ese nombre”): elige otro o **Sin agente**.
- La app que ejecuta no está allí; un agente con el que se ejecuta (que no sea Claude Code ni Codex) no está configurado allí; una cuenta de correo que vigila no está conectada allí; la cuenta que usa su vigilante no está conectada o tiene la sesión cerrada; la carpeta que vigila no está allí.

**Qué solo avisa** (puede moverse, pero no funcionará bien hasta que hagas algo allí):

- Claude Code o Codex no tiene la sesión iniciada allí, o un agente no está instalado (“sus ejecuciones fallan hasta que inicies sesión”); una app ya preparada que ejecuta no está instalada allí.
- Una cuenta conectada que usa no está conectada, tiene la sesión cerrada o está desactivada allí.
- Una clave que se nombra en sus palabras no está en la bóveda de allí (“La clave no está en la bóveda de allí”). Añádela allí (consulta [Guardar claves en la Bóveda](/guide/connections#keep-keys-in-the-vault)).
- La zona horaria de la otra máquina es distinta, así que sus horas significan otra cosa allí; el aviso dice a qué hora pasa a ser.
- Una tarea de webhook recibe allí una dirección nueva: dásela a lo que la llama (consulta [Dar una dirección nueva a una tarea de webhook](#give-a-webhook-task-a-new-address)). Un secreto de firma no viaja: vuelve a definirlo allí.
- El comando de un vigilante se ejecuta en esa máquina.

Para traerla de vuelta, haz lo mismo desde las páginas de la otra máquina: abre esa máquina (consulta [Cambiar de máquina](/guide/devices#switch-between-machines)), elige **Mover a otra máquina…** en la tarea de allí y elige la máquina de la que vino en **Para**. Un agente puede hacerlo por ti (“Mueve mi Resumen de la mañana al GPU box”).

## Dejar que un agente configure una tarea

Pídelo en cualquier conversación, con tus propias palabras: “recuérdame el viernes a las 9 llamar al dentista”, “cada lunes por la mañana, resume las incidencias de la semana pasada”, “avísame cuando cambie esta página”. El agente propone la tarea y una tarjeta la muestra en la conversación. No se guarda nada hasta que respondas.

La tarjeta pregunta **¿Programar esta tarea?**, con el nombre de la tarea y **Esperándote**, y muestra:

- **Cuándo**: la programación en palabras, con las próximas ejecuciones en tu zona horaria. Para un vigilante, lo que vigila y con qué frecuencia, con la dirección, el comando o la herramienta de una app conectada, y “Mira justo después de que confirmes, y el agente solo se despierta cuando algo ha cambiado.”
- **Hace**: la instrucción (**Todo** abre una larga).
- **Ejecuciones**: el agente, su modelo (**Automático** cuando la conversación lo usa) y dónde: una nueva sesión en una carpeta o en esta conversación.

Después elige:

- **Programarla**: guarda la tarea y la activa.
- **Editar…**: abre el formulario de la tarea con todo rellenado, para cambiar cualquier parte antes; su botón también dice **Programarla**.
- **Ahora no**: la rechaza.

El agente recibe tu respuesta como un mensaje, incluidas las partes que hayas cambiado, así que no hace falta que se lo digas. La tarjeta se queda en la conversación con el resultado (“Programada”, “Próxima ejecución …”, un enlace a **Tareas programadas**) y muestra lo mismo en tus otros dispositivos.

Salvo que pidas otra cosa, la tarea se ejecuta con el agente, el modelo, los permisos y la carpeta de la conversación (una conversación en **Automático** crea una tarea que también empieza en Automático), y la sesión de cada ejecución empieza con la configuración de la conversación: su agente, memoria, límite de gasto, cuentas conectadas y proyecto. Pide que las ejecuciones publiquen aquí, y cada una publicará en esta conversación en lugar de empezar una nueva sesión.

Los agentes también pueden cambiar, pausar, volver a activar o eliminar tus tareas, siempre con una tarjeta antes. Cada tarjeta tiene su propio sí y su propio no:

- **¿Cambiar esta tarea?** (las partes que cambian, con el valor antiguo tachado sobre el nuevo): **Cambiarlo** o **Dejarla como está**.
- **¿Pausar esta tarea?**: **Pausarla** o **Mantenerla en marcha**.
- **¿Volver a activar esta tarea?**: **Activarla** o **Mantenerla en pausa**.
- **¿Eliminar esta tarea?**: **Eliminarla** o **Conservarla**.

También pueden enumerar tus tareas con la hora de la próxima ejecución de cada una y cómo fue la última.

Los agentes eliminan una tarea que ya no hace falta en lugar de pausarla. Para una que debe detenerse cuando ocurra algo (“hasta que salga la nueva versión”, “cuando haya llegado mi paquete”), lo indican en su instrucción, y la ejecución que ve que ocurre termina la tarea.

Algunos límites mantienen esto bajo control:

- Una conversación puede tener hasta cinco propuestas esperando tu respuesta.
- Un agente no puede proponer una tarea nueva cuando ya tienes 100.
- Una ejecución programada no puede programar ni cambiar tareas; se le indica que sugiera una en su resumen. Solo puede terminar su propia tarea, una vez cumplido su trabajo.
- Un vigilante que propone un agente nunca llega a direcciones de tu propia computadora o red.

## Mensajes enviados más tarde

Un mensaje que programas para enviar más tarde desde el cuadro de mensaje de una sesión (la flecha junto a enviar: [Enviar más tarde y repetir](/guide/sessions#send-later-and-repeat)) es una tarea de un tipo propio. Cada vez que se activa, publica tus palabras en esa sesión como un mensaje tuyo, palabra por palabra: no tiene nada de lo que añade una ejecución (ni la línea “Tarea programada”, ni la petición de informar cómo fue, ni notas), no tiene historial de ejecuciones, y trabajan con él el agente, el modelo y los permisos propios de la sesión. Si la sesión está trabajando, entra en su cola.

Aparece en la lista de tareas con una marca **Mensaje** delante de sus palabras, cuándo se envía, el nombre de su sesión y, si se repite, “hasta” su fecha de fin. Su interruptor lo pausa (uno en pausa no se ve en la sesión hasta que lo activas); su menú (⋯) tiene **Enviar ahora**, **Abrir la sesión** y **Cancelarlo**. Se cambia en su sesión, encima del cuadro de mensaje, no en el formulario de la tarea. Un mensaje de una sola vez se elimina solo después de enviarse.

Los agentes los distinguen en su lista de tareas y pueden programar uno con la misma tarjeta que cualquier tarea cuando les pides que envíen algo a la conversación más tarde (“el lunes a las 9, envíame esto”). La tarjeta dice **Envía** donde una tarea dice **Hace**.

## Convertir una sesión en una tarea

Cuando una sesión hizo algo que quieres que se repita: el menú de la sesión (⋯) → **Más** → **Convertir esto en una automatización**. El [modelo auxiliar](/settings?s=models&find=Helper%20model) lee la conversación y redacta una tarea: una instrucción que puede volver a ejecutarse sola (sin los detalles puntuales de esta vez, con tus correcciones incorporadas) y un disparador adecuado.

El agente, el modelo, el esfuerzo, los permisos, la carpeta y la configuración de la sesión provienen de la sesión (una sesión en **Automático** da una tarea que empieza en Automático); una sesión en un worktree se ejecuta en el repositorio del que procede.

El formulario se abre como **Nueva automatización desde esta sesión**, con una línea que explica por qué eligió ese disparador. Cambia lo que quieras, prueba una ejecución de prueba y guarda; la tarea quedará en [Configuración → Tareas programadas](/settings?s=tasks). Una sesión sin mensajes tuyos no se puede convertir en una tarea.

## Recordatorios

Un recordatorio es una tarea cuya ejecución te avisa de algo a una hora determinada, como notificación y en su sesión. Hay tres formas de crear uno:

- Pídeselo a un agente: “recuérdame mañana a las 8 sacar la basura”. Propone una tarea que se ejecuta una vez, y la confirmas en la tarjeta.
- Usa el ejemplo [**Recordatorio**](/settings?s=tasks&find=Reminder) para uno que se repite los días que elijas.
- Crea una **Nueva tarea** con **Una vez** en **Cuándo** y una instrucción como “Recuérdame, en una línea amable, llamar al dentista.”

## En un teléfono

[Configuración → Tareas programadas](/settings?s=tasks) funciona igual en un teléfono, y [Programaciones](/agents/schedules) muestra un día a la vez. El formulario de la tarea, los formularios de los ejemplos y las confirmaciones (antes de **Eliminar** o **Nueva dirección**) se abren como paneles desde la parte inferior de la pantalla.

Las opciones de **Cuándo** y los tipos de vigilante se desplazan hacia los lados cuando no caben, y los ejemplos son una columna de filas. Para recibir avisos de tus tareas con la app cerrada, activa las notificaciones del teléfono (consulta [Bandeja de entrada y notificaciones](/guide/inbox)).

## Pídeselo a un agente

- «En mi webhook de pull requests, ejecuta en paralelo los distintos pull requests y conserva solo la última actualización pendiente de cada uno».
- “Cada día laborable a las 7:30, dame el tiempo en Atenas y las noticias de IA desde ayer.”
- “Recuérdame el viernes a las 9 llamar al dentista.”
- “Haz que mi resumen de la mañana se ejecute en Automático.”
- “Vigila la página de este producto y avísame cuando el precio baje de 99 €.”
- “Cada vez que llegue un correo con una factura de mi contador, guarda el PDF en ~/Invoices y añade una fila a mi hoja de cálculo de gastos.”
- “Empieza una tarea cuando entre un nuevo trato en HubSpot: busca la empresa y redacta una primera respuesta para su contacto.”
- “Treinta minutos antes de cada llamada con un cliente en mi Google Calendar, resúmeme con quién me voy a reunir y de qué hablamos la última vez.”
- “¿Cuáles de mis tareas programadas fallaron esta semana y por qué?”
- “En esta conversación, el lunes a las 9, envíame: revisa el despliegue.”
- “¿Qué mensajes están esperando para enviarse más tarde y a qué sesiones?”
- “¿Qué se actualiza mañana por la mañana en mis tableros y cuánto cuestan esas actualizaciones al mes?”
- “¿Qué se ejecuta solo mañana y a qué hora?”
- “¿Por qué tantas de mis tareas empezaron a las 08:00 del lunes? Distribúyelas.”
- “Pausa mi Resumen de la mañana”, o “Ejecuta ahora el informe semanal.”
- “Mueve mi Resumen de la mañana al GPU box y dime qué le falta allí de lo que necesita.”
- “¿Cuáles de mis tareas programadas no se pueden mover a otra máquina y por qué?”
- “Elimina la programación semanal que puse por error en el Investigador.”
- “Comprueba cada 30 minutos si ya entregaron mi paquete, avísame cuando llegue y luego para.”
- “¿Cuáles de mis tareas programadas ya no hacen falta? Elimínalas.”
- “Prueba mis recordatorios de facturas sin enviar nada y muéstrame los correos que habría enviado.”
- “Convierte esta conversación en una tarea que se ejecute cada lunes a las 9.”
- “Ejecuta mi app Lista de lectura cada vez que este feed tenga una publicación nueva, con el enlace de la publicación.”
- “Configura un doctor de CI para ~/code/shop en GitHub Actions que pueda volver a ejecutar trabajos inestables.”
- “Corrige las incidencias nuevas de ~/code/shop con la etiqueta fix-me, tres al día como máximo, como pull requests en borrador.”

- «¿Dónde está el acceso directo a las tareas programadas en mi teléfono?»
