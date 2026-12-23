# Bandeja de entrada y notificaciones

Los agentes trabajan por su cuenta, pero de vez en cuando te necesitan: una aprobación, una respuesta, un formulario, una clave o tu visto bueno antes de que algo salga. Este tema trata de:

- la bandeja de entrada, que reúne todo lo que está esperando algo de ti desde todas las sesiones y máquinas para que lo respondas en un solo lugar;
- su Bandeja de salida, con las llamadas en espera de tu visto bueno;
- las notificaciones que te avisan cuándo una sesión termina, falla o te necesita, en la app, en tu computadora o en un teléfono con la app cerrada.

La bandeja de entrada también puede mostrar al día unas pocas **Sugerencias** opcionales sobre qué hacer a continuación, calculadas a partir de tu propio trabajo.

![La bandeja de entrada: lo que espera algo de ti, de todas las sesiones](images/inbox.webp)

En la versión candidata de Tauri, las notificaciones usan el Centro de notificaciones de macOS mediante el backend propio de la app. Consultar el estado no solicita permiso. Usa **Configuración → App → Notificaciones → Enviar una prueba** para pedir permiso a macOS y confirmar la entrega. Un aviso nuevo de una sesión reemplaza al anterior; al pulsarlo se abre esa sesión, incluso tras reiniciar la app. Una sesión ya visible no avisa, y un aviso rechazado por el sistema aparece dentro de la app. Los servidores sin ventana usan las notificaciones del cliente web. Las pruebas automáticas simulan la entrega y los ajustes; los avisos de permisos, los modos de concentración y la entrega real aún requieren pruebas físicas antes de instalar.

## Abrir la bandeja de entrada

En la computadora, busca **Bandeja de entrada** en la barra de iconos. El icono de la bandeja se queda justo debajo de las secciones aunque cambies su orden. Un número en su esquina indica cuántas cosas esperan algo de ti. [Abrir la bandeja de entrada](/inbox).

- **En un teléfono**, abre primero la barra lateral con **Menú** (≡): el botón está en la parte superior del panel.
- **Desde el cuadro de búsqueda**: escribe "bandeja de entrada" (Ctrl+K, ⌘K en Mac).

En **Te necesita** puedes ver cuántas solicitudes quedan pendientes. La lista se actualiza cada pocos segundos. Elige un proyecto en **Proyectos** y luego un tipo, como **Preguntas**. Selecciona una solicitud para leerla junto a la lista y responder ahí mismo si la tarjeta te da esa opción. En el teléfono, elige un proyecto en **Filtros** y pulsa **Atrás** para volver a la lista. El **Historial** solo muestra las llamadas que enviaste o descartaste desde la **Bandeja de salida**.

En la página de inicio, **Mientras estabas fuera** aparece en la cabecera de **Sesiones recientes** y muestra qué espera tu respuesta, qué terminó y qué se ejecutó solo desde tu última visita (consulta [Mientras estabas fuera](/guide/start#while-you-were-away)).

## Qué aparece en la bandeja de entrada

Todo aquello para lo que un agente espera algo de ti, de todas las sesiones de esta máquina, incluidas las sesiones que inician las tareas programadas y las apps, y de tus otras máquinas. Cada elemento muestra en qué sesión espera (con el icono del agente) y cuánto tiempo lleva esperando.

### Te piden que decidas

- **Aprobaciones**: un comando que el agente quiere ejecutar, un archivo que quiere cambiar, una herramienta que quiere usar.
- **Puntos de control de gasto**: «Gastado: $3.00 de $5.00 en …», de una sesión que se detuvo en uno de los puntos de control de su límite, y una tarjeta para tu presupuesto diario o mensual («Gastado: $10.00 del presupuesto diario de $20.00», «El presupuesto diario de $20.00 se ha agotado»). Consulta [Uso, límites y costos](/guide/usage#ask-me-at-checkpoints).
- **Preguntas** que te hace el agente y **planes** a la espera de tu aprobación.
- **Formularios** que un servicio te pide rellenar a mitad de camino ("Notion te pide que rellenes un formulario"), o una página que te pide abrir.
- **Llamadas en espera en la Bandeja de salida**: un agente llamó a una herramienta de una cuenta conectada que configuraste en Preguntar primero, como una que envía un correo. Aparecen primero, bajo **Bandeja de salida**.

### Te necesitan en otro lugar

- **Un navegador que te necesita**: "Te necesita en el navegador: …" (para iniciar sesión o superar una verificación), "Se detuvo antes de pagar o pedir: …" o "Quiere abrir …, en esta máquina o en su red".
- **Una clave que pidió un agente**: "Pide una clave: OPENWEATHER_KEY", con el motivo por el que la necesita.
- **Una habilidad que sugiere un agente**: "Sugiere una nueva habilidad: …" o "Sugiere un cambio en la habilidad …", con su motivo.
- **Una sesión que te espera en otro lugar**: "Te espera en VS Code" (o en una terminal), para las sesiones que se ejecutan fuera de la app.
- **Una pregunta de una app**: una ejecución de una de tus apps que espera en un paso **Preguntar a una persona**.

### Novedades

- **La comprobación semanal de agentes**: "Agent checks: a new difference", con lo que cambió respecto a la ejecución anterior y los programas que se actualizaron. Se queda hasta que la retiras con **Descartar**. Consulta [Comprobar que tus agentes funcionan como Hydor espera](/guide/agents-models#check-that-your-agents-work-as-hydor-expects).
- **Un comentario de alguien con quien compartiste un proyecto o algo**: "María comentó en “Tesis, capítulo 3”", con lo que escribió, hasta que tú o un agente respondan o se resuelva. **Abrir** abre el documento, la imagen, el video o el sonido.
- **Una vigilancia de tu propia navegación que se activó**: una página sobre la que pediste [que te avisaran](/guide/web#tell-me-when) cambió de la forma que indicaste ("Price went from €329 to €289"). **Abrir** muestra la vigilancia; **Descartar** quita la línea. A los agentes que leen tu bandeja de entrada no se les muestran estas líneas.

## Responder aprobaciones, preguntas y formularios directamente en la bandeja de entrada

Las aprobaciones, las preguntas y los formularios aparecen como la misma tarjeta que ves en la sesión, así que puedes responderlos sin abrirla. Encima de cada tarjeta está el nombre de la sesión; haz clic en él para abrirla. La línea superior de la tarjeta indica qué se pregunta y cuánto tiempo lleva esperando.

![Una aprobación para ejecutar npm test y una pregunta sobre dónde alojarse, cada una como la tarjeta que muestra la sesión, con sus botones](images/inbox-answer.webp)

| Tarjeta | Qué muestra | Cómo respondes |
| --- | --- | --- |
| **Una aprobación** | Lo que el agente quiere hacer: el comando, el cambio en un archivo (como diff) o la entrada de la herramienta. | Haz clic en **Permitir**, en una opción de "siempre" cuando el agente la ofrezca (como **Permitir todas las ediciones en esta sesión** o **Permitir en esta sesión**), o en **Rechazar**. |
| **Un punto de control de gasto** | Lo que se gastó y cuatro botones. | **Seguir**, **Subir el límite a …**, **Cambiar a … (el siguiente modelo más económico)** o **Detener**. |
| **Un plan** (de Claude Code) | El plan. | **Aprobar, aceptar ediciones automáticamente**, **Aprobar, preguntar antes de editar** o **Seguir planificando**. |
| **Una pregunta** | Sus opciones. | Elige una (o varias, si se permite), o escribe la tuya en **Otra — escribe tu propia respuesta**; puedes adjuntar un archivo a una respuesta. Luego haz clic en **Enviar respuestas** o en **Omitir**. |
| **Un formulario de un servicio** | El mensaje del servicio y sus campos. | Rellénalos y haz clic en **Enviar**, o en **Rechazar**, o en **Ahora no**. |

- **Rechazar…** abre primero un cuadro, "Opcional: dile al agente qué hacer en su lugar"; escribe unas palabras al agente si quieres y luego haz clic en **Rechazar**.
- **La tarjeta de un presupuesto diario o mensual** tiene los mismos cuatro botones que un punto de control, con el texto adaptado al presupuesto (**Subir el presupuesto de hoy a …**, **Pasar las sesiones a modelos Rápido**, **Detener los turnos nuevos**).
- **Un formulario sin nada que rellenar** pide **Permitir** en lugar de **Enviar**. Cuando el servicio te pide abrir una página, **Abrir** la abre en una pestaña nueva.

Una vez respondido, el elemento sale de la bandeja de entrada y el agente continúa. Lo que significa cada opción se explica en [Aprobar o rechazar lo que el agente quiere hacer](/guide/sessions#approve-or-deny-what-the-agent-wants-to-do) y [Responder preguntas y aprobar planes](/guide/sessions#answer-questions-and-approve-plans).

## La Bandeja de salida: llamadas en espera de tu visto bueno

Cuando un agente llama a una herramienta de una cuenta conectada que configuraste en **Preguntar primero** ([Apps conectadas, claves y herramientas](/guide/connections#ask-first-calls-that-wait-for-your-ok)), la llamada no se realiza. Espera en la parte superior de la bandeja de entrada, bajo **Bandeja de salida**, una tarjeta por llamada, hasta que la envíes o la elimines. El agente no te esperó: se le avisó de inmediato de que la llamada espera tu visto bueno.

![Una llamada en espera en la Bandeja de salida: un correo de Gmail con Para, Cc, Asunto y Cuerpo como campos que puedes cambiar, y Enviar y Eliminar](images/inbox-outbox.webp)

Cada tarjeta muestra:

- la cuenta y la herramienta ("Gmail · send_email") y cuánto tiempo lleva esperando;
- **En espera de tu visto bueno**, el icono del agente y la sesión de la que viene (haz clic en el nombre de la sesión para abrirla), y la tarea programada, cuando la llamada la hizo la ejecución de una tarea;
- lo que hace la herramienta, con las palabras del servicio;
- la llamada como un formulario que puedes cambiar:
  - un correo muestra **Para**, **Cc**, **Asunto** y **Cuerpo**;
  - un mensaje de chat muestra adónde va y su **Texto**; una publicación muestra su **Texto**;
  - otras herramientas muestran sus propios campos, con un * rojo en los que la herramienta necesita;
  - varias direcciones van en un solo campo, separadas por comas.

Después:

- **Enviar** realiza la llamada con lo que contiene ahora el formulario. Hydor la realiza por sí mismo, aunque el agente haya terminado hace mucho. La tarjeta sale de la bandeja de entrada y un aviso indica que se envió.
- **Eliminar** descarta la llamada: nunca se realiza.
- **Enviar todo**, encima de las tarjetas de una sesión cuando tiene más de una, las envía todas tal como están, en el orden en que quedaron en espera.

Si el servicio responde con un error, la tarjeta se queda, con **No se envió:** y el motivo, y **Enviar de nuevo**. Las llamadas en espera se conservan tras los reinicios y se guardan durante 30 días.

### En la sesión

En la sesión, una línea marca dónde quedó en espera la llamada: **Espera tu visto bueno en la Bandeja de salida**, con **Abrir la Bandeja de salida**. Cuando decides, dice **Enviado con tu visto bueno**, con el comienzo de la respuesta del servicio, o **Descartado: no enviado**. Cuando vuelves a escribir en la sesión, su agente se entera de lo que pasó con sus llamadas.

Una llamada en espera te notifica igual que una aprobación, en la app, en tu computadora y en tu teléfono: "Espera tu visto bueno en la Bandeja de salida: …". Tócala para abrir la bandeja de entrada, donde puedes leer el borrador, modificarlo y enviarlo desde el teléfono.

## Abrir el resto donde espera

Los demás elementos se responden donde esperan. Cada uno tiene un icono, lo que se pide, una línea de detalle, la sesión y la hora, y **Abrir**, que te lleva allí.

![Dos filas que se abren donde esperan: un navegador que necesita que inicies sesión y una habilidad por revisar, cada una con Abrir](images/inbox-rest.webp)

- **Un navegador que te necesita** abre la sesión, donde su navegador aparece encima del cuadro de mensajes para que tomes el control ([Búsqueda y navegador](/guide/web)).
- **Una clave** o **un inicio de sesión** abre la sesión con la tarjeta donde la introduces ([Apps conectadas, claves y herramientas](/guide/connections)).
- **Una sugerencia de habilidad** abre la sesión con su tarjeta para aprobarla o rechazarla, o **Configuración → Biblioteca de habilidades** cuando esa sesión ya no existe ([Habilidades](/guide/skills)).
- **Una sesión que espera en VS Code o en una terminal** la abre aquí para que veas qué espera; respóndela en el programa en el que se ejecuta.
- **Una pregunta de una app** abre su ejecución, donde una tarjeta la plantea: **Sí** o **No**, o su formulario y **Enviar la respuesta** ([Apps](/guide/apps#apps-with-steps)).

## Cosas que esperan en tus otras máquinas

Si añadiste otras máquinas que ejecutan Hydor ([Usar otras máquinas desde una sola app](/guide/devices#use-other-machines-from-one-app)), la bandeja de entrada consulta a cada una que esté en línea y también muestra lo que espera allí.

- La lista se agrupa entonces por máquina, bajo el nombre de cada una; **se muestra ahora** marca la máquina que la app está mostrando en ese momento.
- Respondes las aprobaciones, preguntas y formularios de otra máquina aquí mismo, igual que con esta.
- Una máquina que no puede enviar su lista (por ejemplo, una que ejecuta una versión anterior) aparece como una sola línea, "2 sesiones esperan algo de ti allí", con **Abrir** para ir a esa máquina.

## Sugerencias: qué hacer a continuación

Además de lo que espera una respuesta tuya, la bandeja de entrada puede mostrar unas cuantas **Sugerencias** al día: tarjetas sobre lo que quizá quieras hacer a continuación, elaboradas a partir de tu propio trabajo. No esperan a nadie, así que nunca cuentan en el número del botón de la bandeja de entrada, en las notificaciones ni en lo que los agentes leen de la bandeja de entrada.

Están desactivadas hasta que las actives: la bandeja de entrada las ofrece una sola vez, con **Activar** y **Ahora no**, y en [Configuración → Capacidades → Bandeja de entrada](/settings?s=inbox) está el interruptor.

![Cuatro tarjetas de sugerencia, una de cada tipo: Retomar, Aviso, Relacionado y Recordatorio, cada una con Hazlo, Abrir, Posponer y No es útil](images/inbox-suggestions.webp)

### Las tarjetas

Cada tarjeta es de uno de cuatro tipos:

| Tipo | De qué trata |
| --- | --- |
| **Retomar** | Trabajo sin terminar, como una sesión que terminó con una pregunta o falló, una tarea pendiente sin hacer, o una rama con cambios y sin pull request. |
| **Aviso** | Algo cambió en un trabajo en curso: una ejecución en Experimentos o un trabajo falló o terminó, una tarea programada falló dos veces, las comprobaciones de un pull request fallan, se restablece un límite de uso. |
| **Relacionado** | Algo nuevo que afecta a un proyecto, encontrado con la búsqueda de la propia app, con el enlace y una línea sobre por qué importa. |
| **Recordatorio** | Lo que dijiste que harías (“recuérdamelo el viernes”, “lo reviso después de la fecha límite”) y los planes con fecha en tus notas de memoria. |

Abre una sugerencia en **Por hacer** para ver por qué apareció, su fuente y cuándo ocurrió. **Abrir** te lleva al original. **Posponer** la oculta hasta mañana por la mañana o el próximo lunes. **No es útil** la descarta y puedes indicar un motivo. Una tarjeta intacta se desvanece al cabo de una semana.

1. Responde las preguntas que quieras de la tarjeta (hasta tres) y elige **Revisar y delegar**. Tus respuestas se incluyen en un mensaje que puedes editar. Al abrirlo, la tarjeta permanece en **Por hacer**.
2. En **Marcar como completada**, elige cómo terminar. De forma predeterminada, tú revisas el resultado. También puedes elegir el primer correo enviado mediante la bandeja de salida, el pull request fusionado, el experimento completado correctamente o el trabajo en segundo plano completado correctamente en la sesión que empieces. Elige la finalización automática solo si ese evento basta para terminar la tarea. Las sesiones confidenciales y en la nube siguen separadas.
3. Envía el mensaje. La tarea pasa a **En curso**. Ábrela para leer los mensajes recientes. **Necesita atención** significa que el agente te necesita, se detuvo o aún no hay confirmación. Aunque el agente diga que terminó, la tarea queda abierta.
4. **Marcar como completada** confirma que la terminaste tú. **Completadas** muestra las 50 finalizaciones más recientes con sus pruebas. **Volver a abrir** devuelve una tarea a **Por hacer** para empezar de nuevo.

### Cómo funciona una pasada

Una pasada se ejecuta por las mañanas de los días laborables a la hora que indiques (las 08:00 al principio), y también cuando vuelves tras más de un día fuera.

1. Casi todo es código de programa corriente que lee lo que la app ya guarda: tus sesiones recientes, ejecuciones, trabajos, tareas programadas, pull requests y notas de memoria.
2. Después se envía una sola pregunta al modelo auxiliar, o a otro modelo que elijas, que crea como máximo cinco tarjetas a partir de ella. Para **Relacionado** puede hacer hasta tres búsquedas.
3. Un día sin nada que decir no consulta ningún modelo.

Lo que deja fuera y lo que aprende:

- Las [sesiones confidenciales](/guide/sessions#keep-a-session-confidential) nunca se leen, el navegador no se lee en absoluto, y lo que ya se sugirió no se vuelve a sugerir.
- Lo que terminas y lo que marcas como **No es útil** (con tu motivo) se muestra al modelo en la siguiente pasada, así que las tarjetas se ajustan mejor a ti con el tiempo.

Una pasada tiene un tope de coste, de 0,25 $ al principio. Recorta lo que envía para quedar por debajo y omite la pregunta cuando ni una corta cabría. Junto al interruptor, la sección dice cuánto cuesta una pasada con tu modelo: nada con un modelo de este computador, y el uso de tu plan con un modelo que funciona con un plan.

### Configuración de las sugerencias

[Configuración → Capacidades → Bandeja de entrada](/settings?s=inbox) tiene:

![Configuración → Capacidades → Bandeja de entrada: el interruptor de Sugerencias, la pasada de la mañana, el modelo y el límite de coste, Ejecutar ahora, un interruptor para cada tipo y con qué frecuencia usaste cada uno](images/inbox-settings.webp)

- [**Sugerencias**](/settings?s=inbox&find=Suggestions): activadas o no.
- [**Pasada de la mañana**](/settings?s=inbox&find=Morning%20pass): la hora del día.
- [**Buscar actividad nueva**](/settings?s=inbox&find=Check%20for%20new%20activity) añade una pasada para buscar trabajo nuevo cada tres horas, también los fines de semana. Cada pasada tiene su propio límite de gasto.
- [**Correo, calendario y notas de reuniones**](/settings?s=inbox&find=Mail%2C%20calendar%20and%20meeting%20notes) permite que las sugerencias de **Recordatorio** usen extractos de esas fuentes. El modelo que elijas podría recibirlos. Ambos interruptores vienen desactivados.
- [**Modelo de sugerencias**](/settings?s=inbox&find=Suggestion%20model): el modelo auxiliar o uno de los modelos de Custom ([Elegir el modelo auxiliar](/guide/agents-models#choose-the-helper-model)).
- [**Máximo por pasada**](/settings?s=inbox&find=Most%20a%20pass%20may%20cost): el tope.
- [**Ejecutar ahora**](/settings?s=inbox&find=Run%20now): hace las tarjetas ahora y dice qué encontró y cuánto costó la última pasada.
- **Tipos**: un interruptor para cada uno de los cuatro tipos.
- [**Completadas**](/settings?s=inbox&find=Acted%20on): con qué frecuencia completaste una tarea de cada tipo, del total mostrado, y cuántas marcaste como no útiles.

## El número en el botón de la bandeja de entrada

Un pequeño número en la esquina del botón de la bandeja de entrada cuenta las sesiones que esperan tu aprobación o respuesta: en esta máquina y en tus otras máquinas que estén en línea. Pasado 99 muestra **99+**. Apunta al botón para leer "Bandeja de entrada: 3 esperan tu respuesta".

El número cuenta sesiones, no elementos, así que una sesión con dos aprobaciones cuenta una vez. Las llamadas en espera en la Bandeja de salida suman una cada una. Algunas cosas de la bandeja de entrada no suman: una clave pedida, un navegador que te necesita, una habilidad por revisar.

## El contador en la pestaña del navegador

Mientras haya sesiones de la máquina que muestra la app esperando tu aprobación o respuesta, el título de la pestaña del navegador empieza con su número: "(2) Hydor". Lo ves desde otras pestañas, sin volver a esta. Una sesión con las notificaciones en **Ninguno** no se cuenta (consulta [Silenciar una sesión o un proyecto](#mute-a-session-or-a-project)).

## Silenciar una sesión o un proyecto

Una sesión que trabaja durante horas no tiene por qué avisarte cada vez. El menú de una sesión (⋯, o el menú de su fila en la barra lateral) y el menú de un proyecto (⋯ en su encabezado, o en su título en la barra lateral) tienen **Notificaciones**, con tres opciones:

![El menú de una sesión en Notificaciones: Todos, Solo cuando me necesite y Ninguno, con Todos marcado](images/inbox-mute.webp)

- **Todos**: todas las notificaciones, como hasta ahora.
- **Solo cuando me necesite**: las aprobaciones, las preguntas y los fallos llegan; «Terminada», no.
- **Ninguno**: no se envía nada. Lo que te necesita sigue esperando en la bandeja de entrada.

**Solo cuando me necesite** y **Ninguno** preguntan por cuánto tiempo: **Durante una hora**, **Hasta mañana** (las próximas 9 de la mañana, al menos una hora más tarde) o **Hasta que yo lo cambie**. Cuando se acaba el tiempo, la sesión o el proyecto vuelve a **Todos** por sí solo.

La opción de un proyecto abarca todas sus sesiones, y la opción propia de una sesión prevalece sobre la de su proyecto: **Todos** en una sesión la mantiene en Todos junto a un proyecto silenciado. La opción de un proyecto también está en su pestaña **Configuración**.

```mermaid
flowchart TD
  A[Una sesión tiene algo que decirte] --> B{¿La sesión tiene una opción propia?}
  B -- sí --> D[Se usa la opción de la sesión]
  B -- no --> C{¿Su proyecto tiene una opción?}
  C -- sí --> E[Se usa la opción del proyecto]
  C -- no --> F[Todos]
  D --> G{¿Qué opción?}
  E --> G
  F --> G
  G -- Todos --> H[Todas las notificaciones]
  G -- Solo cuando me necesite --> I[Aprobaciones, preguntas y fallos]
  G -- Ninguno --> J[No se envía nada, y la bandeja de entrada sigue mostrando lo que espera]
```

Una sesión que no está en Todos muestra una campana pequeña tachada junto a su título en la barra lateral (y otra junto al nombre de un proyecto), y su menú marca la elección.

### Lo que una sesión silenciada sigue mostrando

- **La bandeja de entrada**: lo que espera algo de ti (aprobaciones, preguntas, formularios) sigue en la lista, y el número del botón de la bandeja de entrada lo sigue contando. Eso es lo que te deja **Ninguno**: nada te avisa, y la bandeja de entrada no olvida nada.
- **La fila de la sesión**: su punto de estado y su marca de espera, y la sesión misma, como antes.
- **Sus fallos, con Solo cuando me necesite**, y sus preguntas y aprobaciones.

### Lo que deja de mostrar o enviar

- **El punto de no leído** junto al título, en el encabezado del proyecto y en la página de Proyectos.
- **El número en la pestaña del navegador** («(2) Hydor») y en el icono de la app de escritorio: una sesión en **Ninguno** no se cuenta (una en **Solo cuando me necesite** sí, mientras te espera).
- **Los números del selector de máquinas** para las sesiones que terminaron y para las que esperan en **Ninguno**.
- **Toda forma de avisarte**: la tarjeta en la app, el sonido, la notificación de tu sistema, un aviso push a tu teléfono, la notificación de la app de escritorio y los mensajes en [Telegram, Discord y Slack](/guide/devices#talk-to-your-agents-from-telegram-discord-slack-and-matrix). El chat que lleva una sesión, cuando hablas con ella allí, sigue recibiendo lo que la sesión pregunta (una aprobación), porque eso es la propia conversación.
- **Una notificación que un agente envía con su herramienta notify_user** desde una sesión en **Ninguno**; con **Solo cuando me necesite** también se omite, porque no es un fallo ni una pregunta.

Una tarea programada puede iniciar sus sesiones en **Solo cuando me necesite**: el formulario de la tarea tiene **Notificaciones de sus sesiones** (consulta [Notificaciones de una tarea](/guide/tasks#notifications-from-a-task)). Los avisos de otra máquina siguen las elecciones de esa máquina.

## Cómo te avisa la app

Cuando una sesión termina, falla o te necesita, la app te avisa de la forma que mejor encaje con el lugar donde estás:

```mermaid
flowchart TD
  A[Una sesión termina, falla o te necesita] --> B{¿Estás mirando esa sesión?}
  B -- sí --> C[Ningún aviso]
  B -- no --> D{¿Dónde está la app?}
  D -- a la vista --> E[Aparece una pequeña tarjeta]
  D -- abierta en una pestaña que no estás mirando --> F[Una notificación de tu sistema]
  D -- cerrada o el teléfono en tu bolsillo --> G[Una notificación push]
  D -- una app de escritorio --> H[La notificación propia de tu computadora]
```

- **La app está a la vista**: aparece una pequeña tarjeta en la parte inferior de la pantalla (abajo a la derecha en una computadora).
  - Muestra el icono del agente con un punto de color (verde si terminó, ámbar si te necesita, rojo si falló), el nombre de la sesión y el estado con el comienzo de la respuesta.
  - Haz clic para abrir la sesión, o en ✕ para cerrarla.
  - Se va tras unos segundos, pero se queda mientras el puntero está sobre ella. Un aviso más reciente sobre la misma sesión ocupa el lugar de la tarjeta anterior.
- **La app está abierta en una pestaña que no estás mirando**: una notificación de tu sistema, una vez que activaste **Notificar a este dispositivo**.
- **La app está cerrada**, o el teléfono está en tu bolsillo: una notificación push, una vez que activaste **Notificar a este dispositivo** en ese dispositivo.
- **Una app de escritorio (Mac, Windows, Linux)**: la notificación propia de tu computadora (en Mac, en el Centro de notificaciones), tanto si la ventana de la app está delante, detrás de otras ventanas o cerrada (la app permanece en la barra de menús, el área de notificaciones o la bandeja del sistema), y también cuando la app se inició al arrancar la sesión sin abrir su ventana.
  - Haz clic en ella para abrir esa sesión en la ventana de la app. Una más reciente sobre la misma sesión ocupa el lugar de la anterior.
  - Las pequeñas tarjetas dentro de la ventana solo aparecen cuando tu sistema no está mostrando las notificaciones de la app.

### El número en el icono de una app de escritorio

Mientras la ventana no está a la vista (cerrada, oculta, minimizada o detrás de otra app), el icono de la app también cuenta las sesiones con avisos nuevos, cada una una vez:

- un número en el icono del Dock en Mac;
- un número en el botón de la barra de tareas en Windows (mientras la ventana está abierta: si está cerrada en el área de notificaciones, no hay botón en la barra de tareas);
- un número en el lanzador en los escritorios Linux que muestran recuentos (como el dock de Ubuntu y KDE).

Se muestra incluso con No molestar o un Foco activados, y desaparece en cuanto traes la ventana al frente. En Mac se muestra mientras Hydor pueda poner una insignia en su icono: **Configuración del Sistema → Notificaciones → Hydor → Insignia en el icono de la app** (activada por defecto una vez que permites las notificaciones de Hydor).

### Cuándo no recibes ningún aviso

No recibes ningún aviso sobre la sesión que estás mirando ahora mismo. Una sesión ha terminado solo cuando nada de lo que inició sigue en marcha: mientras sus tareas en segundo plano (un comando como un servidor de desarrollo, un monitor), sus subagentes o los trabajos que inició (con el comando `job`, o una ejecución de Experimentos) siguen activos, el aviso espera, y llega cuando terminan.

- Una sesión que pospusiste y que te necesita vuelve de su pausa de inmediato.
- En modo manos libres, la app también dice en voz alta cuándo la sesión que sigue termina o te necesita ([Documentos, imágenes, videos y voz](/guide/documents-voice)).

## Qué dice cada notificación

El título de una notificación es el nombre de la sesión (se acorta si es largo). El texto dice lo que pasó:

- **Terminadas**, y luego el comienzo de la última respuesta del agente. Llega después de un turno que duró al menos diez segundos, así que un intercambio rápido no genera avisos.
- Cuando la sesión te necesita, lo que necesita:
  - para una aprobación simple de sí o no, lo que el agente quiere hacer, con su primera línea (“Ejecutar un comando: npm test”);
  - en otro caso, “Necesita tu aprobación” o “Tiene una pregunta para ti”;
  - para su navegador, lo que el navegador necesita: “Te necesita en el navegador: …”, “Se detuvo antes de pagar: …”, “Pide abrir …” o “La página pregunta: …”;
  - para una sesión en VS Code o en una terminal, “Te espera en VS Code”, que se envía solo si sigue esperando un minuto después (es probable que estés justo ahí);
  - para una llamada retenida en la Bandeja de salida, “Espera tu visto bueno en la Bandeja de salida:”, la cuenta y la herramienta, y a quién va dirigida. Al tocarla se abre la bandeja de entrada.
- **Fallido**, y luego el error.

### Avisos de un objetivo

Una sesión que trabaja en un objetivo envía un aviso por cada cosa que te necesita o que le pone fin, en lugar de un “Terminadas” después de cada ronda ([Objetivos](/guide/goals)). Los avisos de “Terminadas” se retienen solo mientras el objetivo está en marcha, no mientras espera por ti.

- “Las comprobaciones del objetivo están listas para ti”, cuando el agente ha propuesto las comprobaciones y espera que pulses **Inicio**, y “Una comprobación no se pudo ejecutar: …”, con cuál y por qué, cuando al pulsar **Inicio** se encontró una comprobación que no puede ejecutarse.
- La pregunta del agente, cuando pregunta por qué camino seguir; “El objetivo te necesita: …”, cuando está bloqueado por algo que solo tú puedes dar; y “El objetivo te necesita: ¿se cumple “…”?”, para una comprobación que solo tú puedes confirmar.
- “El objetivo espera: La cola de la sesión está en pausa: pulsa «Reanudar» allí”, cuando hay mensajes esperando en una cola detenida.
- “Objetivo detenido en su límite: …”, con el límite (“Ejecutó sus 12 rondas”, “Gastó $10,00 de sus $10,00”).
- “Objetivo alcanzado: …”, con el objetivo.
- “No se estableció el objetivo: …”, cuando una sesión que empezaste con **Objetivo** no pudo tenerlo (un subagente de Hydor, el modo Planificar, ningún mensaje que tomar como objetivo).
- “Objetivo en pausa: …” con el motivo. Estas situaciones pausan con un aviso:
  - no se pudo enviar su mensaje;
  - no se pudieron guardar los archivos (antes de medir, antes de las comprobaciones de una ronda o antes de restituirlos: “…así que la ronda 4 no se deshizo. «Reanudar» para comprobarla de nuevo.”);
  - no terminó de restituirse los archivos de una ronda (“No terminó de restituirse los archivos de la ronda 4, así que puede que estén restituidos solo en parte. Todo lo que había en la carpeta está guardado: «Conservar de todos modos…» en la ronda 4 lo recupera. «Reanudar» continúa desde los archivos tal como están.”);
  - no se pudo comprobar una ronda porque la sesión siguió trabajando en la carpeta mientras se ejecutaban sus comprobaciones, tres veces seguidas (“La ronda 4 no se pudo comprobar: … «Reanudar» para comprobarla de nuevo.”);
  - una comprobación que se cumplía ya no se puede ejecutar (“No se pudo ejecutar “Las pruebas pasan”: …”);
  - no se pudo ejecutar la comprobación final (“No se pudo contactar con el revisor, así que la comprobación final no se ejecutó. «Reanudar» para intentarlo de nuevo.”);
  - el agente se detuvo en el límite de uso de su plan y la app no lo continuará por sí sola;
  - un reinicio de la app cortó el turno del agente por segunda vez;
  - la app se reinició justo cuando salía un mensaje del bucle y volver a enviarlo no sirvió (“El mensaje del bucle no llegó al agente…”).
- Una pausa que pulsas tú mismo, una tras detener al agente (“Detuviste al agente.”) y otra tras un turno fallido, aparecen en la barra sin aviso.

### Otros avisos

Una [vigilancia de tu propia navegación](/guide/web#tell-me-when) dice en una frase qué cambió en la página, bajo el título de la página; al pulsarla se abren tus vigilancias.

La ejecución de una tarea programada dice cómo salió, en una línea que escribió el agente. Una ejecución sin nada nuevo que contar no avisa, una ejecución fallida siempre te avisa, una ejecución bloqueada dice “Bloqueada: …”, y una tarea pausada tras varios fallos seguidos lo indica ([Tareas programadas](/guide/tasks)).

Los avisos de tus otras máquinas llegan a través de esta, de modo que un solo dispositivo recibe los de todas: el texto de la notificación empieza con el nombre de la máquina, y la tarjeta en la app dice “en” esa máquina.

## Activar las notificaciones en este dispositivo

[Configuración → App → Notificaciones](/settings?s=notifications) tiene, en su grupo **Este dispositivo**, dos interruptores, que se ajustan en cada dispositivo (cada navegador) por separado, y una prueba.

![Configuración → App → Notificaciones: Notificar a este dispositivo y Sonido, en el grupo Este dispositivo](images/inbox-notifications.webp)

### Los dos interruptores y la prueba

- [**Notificar a este dispositivo**](/settings?s=notifications&find=Notify%20this%20device): una notificación cuando una sesión termina, falla o necesita tu respuesta, incluso con la app cerrada.
  - Al activarlo, el navegador te pide permiso para mostrar notificaciones. Cada dispositivo lo activa por su cuenta: tu teléfono y tu computadora por separado.
  - En una app de escritorio (Mac, Windows, Linux) siempre está activado: las notificaciones llegan como notificaciones de Mac, de Windows o de tu escritorio mientras la app se ejecuta, incluso con su ventana cerrada.
  - En un Mac, macOS pregunta una vez si Hydor puede enviar notificaciones: permítelo y usa **Ajustes del Sistema → Notificaciones → Hydor** para elegir cómo se muestran.
  - Cuando el sistema no las está mostrando, la fila lo indica y, mientras tanto, se muestran dentro de la app. Su **(i)** dice dónde permitirlas (en Windows, **Configuración → Sistema → Notificaciones**).
  - Activa el interruptor para permitirlas: se abre Ajustes del Sistema en las notificaciones de Hydor (en Windows, Configuración → Sistema → Notificaciones) y, cuando vuelves a la app, una notificación de prueba muestra que funcionan.
- [**Sonido**](/settings?s=notifications&find=Sound): un breve timbre con cada aviso mientras la app está abierta, ascendente cuando una sesión termina y descendente cuando te necesita o falla. Está desactivado al principio; al activarlo suena el timbre una vez. En una app de escritorio el timbre suena solo con los avisos que la app muestra dentro de su ventana; las notificaciones del sistema hacen su propio sonido.
- [**Enviar una prueba**](/settings?s=notifications&find=Send%20a%20test) (la fila **Pruébalo**, que aparece cuando **Notificar a este dispositivo** está activado): envía una notificación a todos los dispositivos que activaron las notificaciones.
  - Dice “Las notificaciones funcionan en este dispositivo.” y se muestra cuando la app no está a la vista, así que cambia a otra ventana para verla.
  - Un mensaje te indica a cuántos dispositivos se envió, o “Ningún dispositivo la recibió.”
  - En una app de escritorio, **Pruébalo** aparece desde el principio: **Enviar una prueba** muestra una notificación en esta computadora al instante, incluso con la app al frente. Si el sistema no la muestra, un mensaje dice “No se mostró. Permite las notificaciones de Hydor en la configuración del sistema.”

### En un teléfono

Para configurarlo en un teléfono:

1. Abre la app en el teléfono. Para esto tiene que servirse por HTTPS: [Configuración → App → Usar en tu teléfono](/settings?s=phone) lo hace de forma privada con Tailscale, y su código QR abre la app en el teléfono en los pasos siguientes ([Úsala en tu teléfono con Tailscale](/guide/devices#use-it-on-your-phone-with-tailscale)).
2. En un iPhone o iPad, primero añade la app a tu pantalla de inicio (**Compartir** → **Añadir a pantalla de inicio**) y ábrela desde ahí. Hasta entonces la configuración lo indica y no se puede activar.
3. Abre **Configuración → App → Notificaciones** y activa **Notificar a este dispositivo**. Permite las notificaciones cuando el teléfono te lo pida.
4. Toca **Enviar una prueba** y luego sal de la app para ver cómo llega.

Si la configuración dice que las notificaciones están “Bloqueadas para este sitio en la configuración del navegador”, primero permítelas para la dirección de la app en la configuración del navegador y luego actívalas. Si dice “Este navegador no puede recibir notificaciones aquí”, el navegador no puede recibirlas en esta dirección, a menudo porque la app se abre por HTTP simple en lugar de HTTPS.

Si un día el interruptor aparece desactivado de nuevo, el servicio push del navegador descartó este dispositivo: vuelve a activarlo. Cuando un teléfono está apagado o sin conexión, una notificación lo espera hasta un día. Una notificación más reciente sobre la misma sesión sustituye a una anterior en el dispositivo.

Para dejar de recibirlas, desactiva **Notificar a este dispositivo** en ese dispositivo.

## Aprobar o rechazar desde la notificación

Cuando una sesión espera una aprobación simple de sí o no (un comando, un cambio de archivo o una herramienta; no una pregunta, un formulario o un plan), su notificación lleva dos botones con las palabras de la propia tarjeta, como **Permitir** y **Rechazar**, en los navegadores que muestran botones en las notificaciones.

- La notificación de un punto de control de gasto lleva **Seguir** y **Detener**; en una app de chat que hayas vinculado muestra los cuatro botones.
- Toca uno para responder sin abrir la app. Una notificación discreta lo confirma, por ejemplo “Permitir: Ejecutar un comando”.
- Si la respuesta no puede enviarse (el navegador cerró la sesión o ya respondiste en otro lugar), se abre la sesión para que respondas ahí.
- Toca la notificación misma para abrir la sesión, en una ventana de la app que ya esté abierta cuando la haya.
- Las notificaciones de una app de escritorio no tienen botones: haz clic en una para abrir la sesión y responde ahí.
- Una llamada retenida en la Bandeja de salida tampoco tiene botones, para que leas primero lo que saldría: toca la notificación y envíala desde la bandeja de entrada.

Las aprobaciones de tus otras máquinas pueden responderse de la misma manera: la respuesta llega a esa máquina a través de esta.

## Pregunta a un agente

Los agentes pueden leer lo que está esperándote y enviar una notificación de prueba. No pueden responder por ti a las aprobaciones de otras sesiones. Algunas ideas para probar:

- “¿Qué preguntas y solicitudes de aprobación tengo pendientes en mi proyecto Tesis?”
- “¿Qué sesiones me piden una clave, y para qué?”
- “¿Qué hay esperando en mi Bandeja de salida? Léeme los correos antes de que los envíe.”
- “Resume lo que necesita de mí cada sesión que espera, en una línea cada una.”
- “Envía una notificación de prueba para comprobar que mi teléfono las recibe.”
- «Silencia esta sesión durante una hora, pero avísame cuando me necesite.» o «Desactiva las notificaciones de mi proyecto Tesis hasta mañana.»
- «¿Cuáles de mis sesiones y proyectos tienen las notificaciones reducidas?»
- “Activa las sugerencias en mi bandeja de entrada y haz una pasada ahora.”
- “¿Qué tareas sugeridas completé esta semana y cuáles aún necesitan mi atención?”
- “¿Hay alguna sesión en pausa en un punto de control de gasto?”

- "Comprueba el estado de las notificaciones de Tauri sin pedir permiso y explica cómo puedo enviar yo una prueba."

Un iPad en modo de sitio web de escritorio recibe las mismas instrucciones para añadir la app a la pantalla de inicio. La app instalada se reconoce por el modo de visualización independiente o por el indicador de pantalla de inicio de Safari.

- ¿Por qué mi iPad necesita la app de la pantalla de inicio para recibir notificaciones?
