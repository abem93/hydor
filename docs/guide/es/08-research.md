# Investigación profunda, segundas opiniones y varios agentes

Cuando un solo agente trabajando por su cuenta no es suficiente, la app puede poner a varios en la tarea:

- **Investigación profunda** envía investigadores a cada parte de una pregunta y te entrega un informe con citas.
- **Subagentes** se encargan de partes de una tarea para aliviar al agente.
- **Un enjambre** ataca un problema difícil desde varios ángulos a la vez.
- **Una campaña** hace un cambio grande dividido en muchas partes.

También puedes pedir que el modelo de otra empresa revise el trabajo de un turno, enviar un mismo prompt a varios modelos y quedarte con la mejor respuesta, y fijar un límite a lo que puede gastar una sesión para que nada de esto se descontrole con tu dinero.

| | Úsalo para | Cómo funciona | Dónde se activa |
| --- | --- | --- | --- |
| Investigación profunda | Una pregunta que necesita muchas fuentes | Un responsable envía investigadores a cada parte, comprueba las afirmaciones y redacta un informe con citas | Página de inicio → **Opciones** → **Investigación** |
| Subagentes | Una parte clara de un trabajo | Un agente se la encarga a un subagente, que trabaja al mismo tiempo y le informa del resultado | No hay nada que activar: pídelo con tus palabras |
| Enjambre | Un problema difícil con muchos caminos posibles | Los miembros prueban distintos enfoques y comparten un tablero | Página de inicio → **Opciones** → **Enjambre** |
| Campaña | Un cambio grande en todo un código | Los miembros hacen las partes en sus propias ramas y el responsable las fusiona | **Opciones** → **Enjambre** → **Campaña** |
| Segunda opinión | Revisar el trabajo de un turno | El modelo de otra empresa lo revisa | Menú de la sesión (⋯) → **Segunda opinión** |
| Arena | Comparar modelos con un mismo prompt | El mismo prompt se envía a dos o tres modelos | Página de inicio → **Opciones** → **Arena** |
| Límite de gasto | Mantener todo esto asequible | La sesión se detiene en la cantidad que fijes | **Opciones** → **Límite de gasto** |

![Investigación profunda en la página de inicio: investigadores a la vez, rondas, búsquedas en total y el informe](images/research.webp)


Un subagente que está iniciándose cuenta una sola vez para el límite de su sesión principal, incluso mientras se envía su primer mensaje. Un modelo del plan del programa principal sigue usando ese programa cuando se indica su ID del plan o su nombre; el programa recibe su nombre de modelo nativo. Elegir otro programa o Custom sigue requiriendo que lo pidas en la conversación. Las tareas explícitas de la barra lateral siguen bajo su sesión principal; los ayudantes internos quedan en la conversación y la bandeja.

## Ejecutar una investigación profunda

Una investigación profunda sirve para preguntas que necesitan muchas fuentes: comparar opciones, comprobar una afirmación, hacer un panorama de un tema, averiguar qué se sabe sobre algo. El agente que inicias la dirige. Planifica las búsquedas, envía investigadores a cada parte de la pregunta, profundiza en lo que dejan abierto, hace que las afirmaciones clave se comprueben con dos fuentes y entrega un informe con todas las fuentes citadas.

### Activarla

1. En la página de inicio, abre **Opciones** dentro del cuadro de mensaje y elige **Investigación**.
2. Elige **Investigación profunda** («Busca ampliamente, comprueba las fuentes y las cita»). Sus ajustes aparecen debajo.
3. Define los números y el tipo de informe que quieres (mira más abajo).
4. Escribe tu pregunta en el cuadro de mensaje y pulsa **Inicio**.

La fila Investigación ahora dice «Profunda · 60 búsquedas» (tu presupuesto de búsquedas), y el chip Opciones la nombra («Investigación profunda»). Elige **Desactivado** («Un agente responde, buscando según lo necesite») para volver a un solo agente.

En un teléfono, Opciones se abre como una hoja desde la parte inferior de la pantalla, y Investigación se abre encima.

Una investigación profunda y un enjambre (o una campaña) funcionan con un equipo de subagentes de Hydor, así que solo puedes tener uno u otro: activar uno desactiva el otro.

La primera vez que eliges **Investigación profunda**, aparece un cuadro de diálogo llamado «Antes de usar Investigación profunda» que explica qué hace, para qué vale la pena, para qué no y cuánto cuesta. Pulsa **Usar Investigación profunda** para continuar, o **Cancelar** para dejar todo como estaba.

Se muestra una sola vez para ti, en todos los dispositivos, dondequiera que la elijas (la página de inicio, las opciones de una tarea programada o el cuadro de diálogo de una sesión) y tengas los consejos activados o no; si le pides a un agente que vuelva a mostrar los consejos, también reaparece.

No tienes que decidirlo en la página de inicio. En una sesión que ya está en marcha, abre su menú (⋯) → **Configuración de la sesión** → **Investigación profunda**; su indicación dice «Desactivado», o el número de búsquedas («60 búsquedas»).

- El cuadro de diálogo tiene **Desactivado** e **Investigación profunda** con los mismos ajustes de arriba (**Investigadores a la vez**, **Rondas**, **Búsquedas en total**, **El informe**); pulsa **Guardar** cuando termines, o **Cancelar**.
- El cambio surte efecto desde tu siguiente mensaje: el agente de la sesión (Claude Code o Codex) se reinicia con las nuevas instrucciones y herramientas antes de ese mensaje, y la conversación continúa donde estaba.
- Activar una investigación profunda desactiva un enjambre, y al revés.
- El chip del cuadro de mensaje junto al **+** (sus **Opciones**) tiene la misma fila **Investigación profunda**, debajo de **Permisos**.

La entrada no aparece en una sesión confidencial, ni en una sesión empezada por otra sesión (un miembro del enjambre, un investigador, un subagente).

Una tarea programada puede ejecutar una investigación profunda cada vez que se ejecuta: su editor tiene el mismo ajuste de **Investigación** ([Tareas programadas](/guide/tasks)).

### Sus ajustes

| Ajuste | Rango | Valor inicial | Qué define |
| --- | --- | --- | --- |
| **Investigadores a la vez** | de 1 a 8 | 4 | Cuántos investigadores buscan a la vez en cada ronda, es decir, qué tan amplia es cada ronda |
| **Rondas** | de 1 a 5 | 2 | Cuántas rondas de investigación se hacen, cada una dirigida a lo que dejó abierto la anterior; después de ellas viene una ronda de comprobación |
| **Búsquedas en total** | de 10 a 500, de 10 en 10 | 60 | Las búsquedas web que puede usar toda la investigación, las del responsable y las de los investigadores juntas |
| **El informe** | **Página** o **Word** | **Página** | En qué formato se entrega el informe (mira [El informe](#the-report)) |

Este navegador recuerda los números para tu próxima investigación profunda. El modo en sí no se conserva: cada sesión nueva empieza con Investigación desactivada, porque una investigación profunda cuesta varias veces lo que cuesta una respuesta.

```mermaid
flowchart TD
  A[Haces una pregunta] --> B[El responsable planifica subpreguntas y búsquedas]
  B --> C[Los investigadores buscan, uno por subpregunta]
  C --> D[El responsable lee los informes]
  D --> E{¿Quedan vacíos o afirmaciones de una sola fuente, y quedan rondas?}
  E -- Sí --> C
  E -- No --> F[Comprobar las afirmaciones clave con dos fuentes]
  F --> G[El informe, con todas las fuentes citadas]
```

### Qué ocurre, paso a paso

1. **Plan.** El responsable averigua qué pregunta realmente la pregunta y qué cubre una respuesta completa.
   - La divide en subpreguntas y escribe unas cuantas búsquedas para cada una, con redacciones variadas, en otros idiomas cuando ayuda, y dirigidas a las fuentes que lo resuelven (datos oficiales, artículos, documentos primarios, prensa de prestigio).
   - Si algo crucial no está claro, te pregunta una sola vez, brevemente; si no, expone sus suposiciones y sigue adelante.
2. **Primera ronda.** Pone en marcha hasta el número de investigadores que fijaste, uno por subpregunta.
   - Cada investigador es un subagente de Hydor con sus propias instrucciones: la pregunta completa, su parte, las búsquedas por las que empezar, más o menos cuántas búsquedas le tocan y qué debe informar.
   - Luego el responsable espera; el informe de cada investigador le llega como un mensaje.
3. **Más rondas.** El responsable lee los informes y envía nuevos investigadores tras los vacíos, las contradicciones y las afirmaciones que se apoyan en una sola fuente. Se salta una ronda cuando no queda nada importante abierto. Después de cada ronda te dice en una línea qué se encontró y qué viene.
4. **Comprobar.** Enumera las afirmaciones en las que se apoya la respuesta. Cada una necesita dos fuentes independientes, o se marca como apoyada en una sola, o como disputada. Un investigador (o el propio responsable) abre las páginas citadas para confirmar que cada afirmación y cifra clave está realmente ahí; lo que falla se corrige o se descarta.
5. **Informe.** Redacta el informe: un título claro, primero la respuesta en pocas frases, luego secciones, una cita numerada tras cada afirmación y las fuentes al final (título, sitio, fecha y enlace). Indica qué es incierto o disputado y por qué, y te da un breve resumen en la conversación.

Los investigadores buscan con la búsqueda web propia de la app y leen las páginas con su lector de páginas ([Búsqueda y navegador](/guide/web)). Para que cada búsqueda cuente contra el presupuesto, la búsqueda web integrada de Claude Code y de Codex se desactiva en una investigación profunda.

Cuando se agota el presupuesto, se rechaza una búsqueda y se le dice al agente que redacte su informe con lo que tiene. Del mismo modo, una vez hechas las rondas que fijaste y la ronda de comprobación, el responsable no puede iniciar más investigadores.

### Seguirla en la sesión

Una barra sobre el cuadro de mensaje de la sesión del responsable muestra qué está haciendo la investigación y cuánto del presupuesto se ha usado («12 de 60 búsquedas»).

![Una investigación profunda en marcha: la tarjeta de los investigadores en la conversación del responsable, y la barra sobre el cuadro de mensaje con Ronda 1 de 2 y 12 búsquedas usadas de 60](images/research-bar.webp)

Empieza con **Investigación profunda** y luego dice:

- «Planificando» al principio.
- «Ronda 1 de 2 · 4 investigadores trabajando» mientras se ejecuta una ronda.
- «Leyendo los informes» entre rondas.
- «Comprobando las fuentes» mientras los investigadores comprueban las afirmaciones clave.
- «Redactando el informe», y al final «Informe listo».

Cuando el informe está listo, **Abrir informe**, a la derecha de la barra, lo abre: la página o el documento de Word. Apunta a la barra para ver los ajustes de la investigación y cómo será el informe.

Cada investigador tiene una línea en la tarjeta única que comparten los investigadores en la conversación del responsable («4 investigadores») y aparece bajo el responsable en la barra lateral, como cualquier [subagente de Hydor](/guide/research#follow-subagents).

- Lo que cada uno informa aparece como una línea, «Respuesta de» y su título, con el comienzo de lo que encontró: haz clic en la línea para leerlo.
- Abre un investigador para verlo trabajar: su barra dice «Investigando para» y el título del responsable, con **Responsable** para volver.

### El informe

- **Página**: el informe se guarda como una página que conservas. Aparece en la conversación y se guarda en los archivos del proyecto de la sesión (sus detalles → **Archivos**), o se queda con la conversación cuando la sesión no tiene proyecto ([Páginas, documentos e imágenes](/guide/library)).
- **Word**: el informe es un documento de Word (.docx) en la carpeta de la sesión, hecho con la habilidad **word-documents** de la app, y aparece como una tarjeta de archivo que puedes abrir o descargar ([Documentos, imágenes, videos y voz](/guide/documents-voice#open-or-download-the-files-an-agent-made)).

Una investigación profunda ejecuta muchos agentes a la vez. Fija un límite de gasto en el mismo menú Opciones antes de empezar: cubre al responsable y a todos sus investigadores ([Fijar un límite de gasto en una sesión](/guide/research#put-a-spending-cap-on-a-session)).

## Dejar que un agente delegue trabajo en subagentes

Cualquier agente puede delegar una parte independiente de su trabajo en un subagente, que la realiza al mismo tiempo y le informa al terminar. En las sesiones que ejecuta Hydor, cada subagente es un **subagente de Hydor**: una sesión propia que Hydor inicia, con el mismo programa que la sesión que lo inició, a menos que pidas otro.

Un subagente de Hydor:

- tiene una línea en la tarjeta de subagentes de la conversación;
- aparece bajo su sesión principal en la barra lateral;
- tiene su propio costo y su propia parte del límite de gasto;
- se puede abrir y hablar con él, como con cualquier sesión;
- envía su respuesta a la sesión principal como un mensaje.

Los programas de los agentes no pueden iniciar subagentes propios en ese entorno: Hydor desactiva la herramienta Agent de Claude Code, sus flujos de trabajo y sus agentes en la nube, así como los subagentes de Codex, de modo que cada parte de un trabajo se muestre, cueste y se detenga de la misma manera, y a los demás agentes se les indica que usen los de Hydor.

Un **subagente de Claude Code** (o un "subagente de Codex") sigue apareciendo cuando lo inició una sesión que se ejecuta en VS Code o en una terminal, o una sesión anterior. Tiene una línea en la tarjeta y una página propia que puedes leer, pero no puedes hablar con él, y lo que gasta cuenta como gasto de la propia sesión ([Subagentes](/guide/sessions#subagents)).

No hay nada que activar: pídelo con tus propias palabras ("haz que tres subagentes investiguen cada uno a un proveedor", "deja que Codex escriba las pruebas mientras tú haces la documentación"), o deja que el agente decida cuándo un trabajo se divide bien.

Al agente principal de una sesión se le indica que trabaje así por sí mismo: se queda con la planificación y la revisión, y delega partes claras en subagentes de niveles más económicos, para que el trabajo cueste menos (consulta [Niveles: un modelo para cada tipo de trabajo](/guide/agents-models#tiers-a-model-for-each-kind-of-job); **Liderar con subagentes** lo desactiva).

Para cada subagente de Hydor, el agente elige:

- **El agente y el modelo**: un subagente de Hydor se ejecuta con el programa que elegiste para la sesión que lo inició, con el modelo de su nivel.
  - Los subagentes de una sesión de Claude Code piensan con los modelos de Claude, los de una sesión de Codex con los de OpenAI, los de una sesión de Custom con los propios de Custom, los de una sesión de Grok Build con Grok y los de una sesión de Antigravity CLI con los modelos de tu plan de Google AI.
  - Empieza con la cuenta de ese programa que tenga más uso disponible; si elegiste una cuenta para la sesión que lo inicia, con esa, salvo que se ejecute en otro programa.
  - Se ejecuta en otro programa (Codex en una sesión de Claude Code, Custom con alguno de sus modelos de [Configuración → Modelos](/settings?s=models), u otro agente que hayas añadido, como Gemini CLI u OpenCode) solo cuando lo pides por su nombre en esa conversación, como en "deja que Codex escriba las pruebas".
  - El agente nunca elige otro programa por sí mismo, ni siquiera cuando un límite de uso detiene el de la propia sesión: un subagente detenido por un límite continúa cuando este se levanta (en Antigravity CLI, cuando su líder le vuelve a dar el trabajo), y el trabajo que no puede esperar es algo que el agente debe consultarte.
  - Solo cuenta lo que escribes tú (en el cuadro de mensaje, en la página de inicio, en un objetivo que fijas, en una app de chat o por voz), nunca las notas de la app ni las palabras de un agente, y solo un nombre usado como tal: "actualiza CLAUDE.md" o "GPT Image" no piden nada. Nombra el programa para los subagentes que quieras ("subagentes de Codex para los tests", "subagentes de Custom con Sol"): en un enjambre, el líder inicia sus miembros en él del mismo modo.
  - A un agente solo se le ofrecen los programas en los que tienes la sesión iniciada. Si se pide un Claude Code o un Codex en el que no has iniciado sesión (por su nombre, o como uno de tus agentes que se ejecuta en él), se le informa de ello, en lugar de darle otro programa sin avisar.
- **Un nivel** para su parte, de [Configuración → Modelos → Niveles](/settings?s=models&find=Tiers), de donde sale el modelo del nivel para ese programa:
  - **Rápido** para un trabajo pequeño y muy claro.
  - **Estándar** para una tarea clara de tamaño medio (lo que recibe un subagente de Hydor cuando no se pide ninguno).
  - **Mejor** para una parte difícil que se sostiene por sí sola.
  - Un subagente de Hydor nunca piensa con un nivel superior al de su sesión principal, y un agente tuyo puede limitar los niveles de sus subagentes a uno más bajo.
- **Uno de tus agentes**, por su nombre, en lugar de un subagente simple: trabaja con sus propias instrucciones, herramientas y nivel (consulta [Agentes que delegan trabajo en otros agentes](/guide/agents#agents-that-hand-work-to-other-agents)).
  - Uno que se ejecuta en un programa distinto al de la sesión acepta el trabajo solo cuando lo nombras a él, o a su programa, en la conversación.
  - Un agente que mantiene una conversación propia recibe el trabajo en su bandeja de entrada, y su respuesta llega cuando le toca.
- **La carpeta**: la de la sesión principal, a menos que indique otra.
- **Un worktree** si lo quiere: una copia separada del repositorio git de la carpeta en una rama nueva, para que los cambios del subagente no se mezclen con los de nadie más.
- **Un título breve**, que es el nombre que ves.

Un subagente de Hydor no ve nada de la conversación de la sesión principal, así que el agente le redacta un encargo con todo lo que necesita. Nadie lo vigila mientras trabaja: decide por sí mismo las preguntas pequeñas, explica lo que decidió y se detiene a preguntar solo cuando no puede continuar.

### Cómo vuelven las respuestas

Cuando termina el turno de un subagente de Hydor, su respuesta vuelve a la sesión principal como un mensaje, que la despierta. Una sesión principal que está trabajando lo recibe sin que su turno termine antes:

- Con Claude Code, Codex, Custom, Antigravity CLI, Grok Build y Hermes, la respuesta entra en el turno en curso, entre dos pasos de la sesión principal, junto con las demás que hayan llegado.
  - Hasta que la sesión principal la recibe, espera encima del cuadro de mensaje con "entra en el siguiente paso" (varias en una línea: "3 respuestas entran en el siguiente paso").
- Con otros agentes ACP que no admiten mensajes a mitad de turno sin cancelarlo, las respuestas que llegan durante un turno pasan juntas a la sesión principal cuando el turno termina.

Una respuesta en camino cuando pulsas **Detener** espera en la cola en pausa.

En la conversación de la sesión principal, la respuesta aparece como una sola línea: "Respuesta de", el título del subagente y el comienzo de lo que escribió. Haz clic en la línea para leer la respuesta (su resumen, cuando era larga) y luego en **Abrir su sesión** o **Leer la respuesta completa** para ir al subagente.

La línea indica cómo terminó el subagente:

- "… se detuvo": se detuvo antes de terminar.
- "… se detuvo con un error": falló.
- "… continúa tras un límite de uso", con la forma en que continúa: alcanzó un límite de uso y continúa.
- "… se ejecuta de nuevo en Mejor", con el motivo: su respuesta no cumplió su encargo.

Una respuesta que llegó mientras la sesión principal seguía trabajando aparece en su lugar, entre los pasos anteriores y posteriores.

Un subagente de Claude Code o de Codex que trabajó en segundo plano vuelve de la misma manera: una línea, "Respuesta de" y su título (o "… se detuvo", "… se detuvo con un error"), con el comienzo de lo que escribió; haz clic en ella para leer la respuesta y luego en **Abrir su sesión** para ir a él. La respuesta de un subagente de Codex se obtiene de su propia conversación cuando abres la línea ("Cargando su respuesta").

- Una respuesta de más de unos 4.000 caracteres llega como un breve resumen escrito por el modelo auxiliar ([Agentes, cuentas y modelos](/guide/agents-models)); la sesión principal aún puede leerla completa.
- Si un subagente de Hydor se detiene con un error, o se detiene antes de terminar, también se le informa a la sesión principal.
- Si un límite de uso detiene el turno de un subagente de Hydor y este continúa (con otra cuenta, con crédito de API, o por sí mismo cuando el límite se restablece), se le informa a la sesión principal de eso en lugar de un error, para que no vuelva a empezar el trabajo.
  - La respuesta del subagente llega cuando termina; solo se informa como error el que sigue detenido.
  - Más información en [Usar todas tus cuentas: cambiar al llegar a un límite](/guide/agents-models#use-all-your-accounts-switch-at-a-limit).
- Un subagente de Hydor iniciado en Rápido o Estándar cuya respuesta no pasa una comprobación rápida (el modelo auxiliar lee su encargo y su respuesta), o que se detiene con un error, se ejecuta de nuevo un nivel más arriba, hasta Mejor y nunca por encima del más alto que permita su líder; se le informa a la sesión principal de que ocurrió y por qué.
  - Solo se comprueba la respuesta a su encargo, no sus respuestas posteriores a mensajes.
  - Un agente tuyo puede desactivarlo (**Subir de nivel cuando falla una comprobación**).
  - La sesión principal también puede subir de nivel a un subagente por sí misma cuando considera que su resultado no es lo bastante bueno.
- La sesión principal puede consultar a sus subagentes de Hydor en cualquier momento (qué hace cada uno, su agente y modelo, lo que ha gastado, el comienzo de su última respuesta) y enviar a uno de ellos más trabajo.
- Las respuestas de turnos que terminaron mientras la app estaba detenida se entregan cuando vuelve a iniciarse.

Puedes abrir un subagente de Hydor y hablar con él como con cualquier otra sesión. Lo que responda al final de un turno también vuelve a la sesión principal.

### Seguir a los subagentes

![Tres subagentes de Hydor: uno trabajando, uno esperando una dependencia y uno terminado](images/research-subagents.webp)

- **En la conversación de la sesión principal**: los subagentes que inició un turno aparecen juntos en una tarjeta bajo ese turno, los de Hydor en una tarjeta y los propios del programa en otra.
  - **Su línea superior** indica cuántos son y de qué tipo, con lo que todos comparten ("3 subagentes de Hydor · Claude Code · Sonnet 5.5", "6 subagentes de Claude Code · Sonnet 5.5", "4 investigadores" en una investigación profunda), y cómo van ("5 trabajando · 1 terminado", también "1 te necesita", "1 detenido", "1 fallido").
    - Haz clic en ella para plegar o desplegar la tarjeta.
    - Está abierta mientras alguno trabaja o te necesita, y se pliega en esa línea cuando todos han terminado.
  - **Cada subagente tiene una línea**: un punto del color de su estado (azul mientras trabaja, ámbar cuando te necesita, verde terminado, gris detenido, rojo fallido), su título y cómo va (cuánto lleva trabajando, "Te necesita", "hace 3 min" cuando terminó, "Detenido", "Fallido").
    - En una pantalla ancha, la línea también muestra lo que tiene de distinto respecto a los demás (su tipo o modelo, el agente tuyo con el que trabaja, su nivel).
    - Haz clic en una línea para abrir el subagente.
  - **Costo y subidas de nivel**: la línea de un subagente de Hydor también muestra lo que ha gastado, y al pasar el cursor sobre uno que subió de nivel aparece "Subió desde" su primer nivel y el motivo. Un subagente de Claude Code o de Codex no tiene un costo propio.
  - **Muchos a la vez**: mientras otros siguen trabajando, los terminados se pliegan en una línea ("4 terminados: " y sus títulos; haz clic para verlos), los fallidos siguen como líneas propias, y con más de seis trabajando se muestran cinco, con **Mostrar 3 más**.
  - **Un subagente** iniciado por un turno aparece como una tarjeta de una línea con su tipo ("Subagente de Claude Code · Explore · Sonnet 5.5").
  - **Deteniendo**: pasa el cursor sobre una línea (o llega a ella con Tab) y aparece **Detener** en lugar de su tiempo (en una pantalla táctil siempre hay un pequeño botón de detener).
    - Un subagente de Hydor se detiene al instante, uno de Claude Code pregunta antes ("¿Detener este subagente?"), y uno de Codex no se puede detener individualmente desde aquí.
    - El menú **⋯** de la tarjeta tiene **Detener 5 subagentes** (con cuántos se pueden detener), que los detiene a todos sin preguntar.
- **En la barra lateral**: los subagentes aparecen bajo su sesión principal, plegados en una sola línea como "3 subagentes · 1 te necesita · 2 trabajando", o "5 subagentes · 1 trabajando" si hay alguno propio de un programa entre ellos.
  - Haz clic en la línea para desplegarlos (la fila de un subagente de un programa no tiene menú ⋯); se mantiene abierta mientras estás en uno de ellos.
  - En un teléfono, donde la barra lateral es un cajón, tocar la línea la despliega sin cerrar el cajón.
- **En el subagente**: una barra encima del cuadro de mensaje dice "Subagente de" y el título de la sesión principal ("sus respuestas vuelven allí"), con **Abrir la sesión principal**.
  - La página de un subagente de Claude Code o de Codex es de solo lectura: muestra la tarea que se le dio, sus pasos y su respuesta, en directo mientras trabaja, con una barra que dice "Subagente de Claude Code de" y el título de la sesión principal en lugar de un cuadro de mensaje, con **Abrir la sesión principal**, y sin **Reanudar** ni menú de sesión.
  - Mientras un subagente de Claude Code trabaja, **Detener** en su encabezado lo detiene, preguntando antes.
  - Enviarle un mensaje, reanudarlo, bifurcarlo, traspasarlo o eliminarlo se rechaza: su programa lo ejecuta dentro de la sesión principal, así que habla con la sesión principal.

Un subagente de Hydor que necesita tu aprobación o una respuesta te espera como cualquier sesión, y aparece en la Bandeja de entrada ([Bandeja de entrada y notificaciones](/guide/inbox)).

Abre un motivo de espera en la barra lateral o en la bandeja de trabajo para ver qué sesión o trabajo está bloqueando a un subagente de Hydor. El agente líder puede consultar el mismo estado con `session_dependencies`.

### Qué pueden y qué no pueden hacer los subagentes de Hydor

- **Un solo nivel.** Un subagente de Hydor no puede iniciar subagentes de Hydor propios: hace la parte él mismo e indica qué más hace falta.
- **Nunca permisos más amplios.** Un subagente de Hydor nunca recibe permisos más amplios que los de la sesión que lo inició.
  - Cuando se ejecuta en otro de Claude Code, Codex y Custom, recibe los permisos más amplios de ese agente que no sean más amplios que los de la sesión principal; los demás agentes (Gemini CLI y similares) empiezan con los suyos por defecto.
  - Cuando cambias los permisos en la sesión principal, sus subagentes de Hydor actuales y futuros cambian con ella de inmediato (sin ser nunca más amplios que los de la sesión principal ni que el modo más estricto propio de un agente con nombre).
- **Una parte del límite.** Si la sesión principal tiene un límite de gasto, cada nuevo subagente de Hydor recibe una parte de lo que queda, y el límite de la sesión principal los cubre a todos ([Límites para subagentes](/guide/research#caps-for-subagents)).
- **La misma cuenta.** Un subagente de Hydor que ejecuta el mismo agente que su sesión principal (Claude Code o Codex) usa la cuenta de la sesión principal.
- **Pocos a la vez.** Solo cierto número de subagentes de Hydor de una sesión trabaja a la vez; el agente espera a que uno termine antes de iniciar otro.
- **Acceso temporal a herramientas conectadas.** Al iniciar un subagente, pide a tu agente principal que permita durante un tiempo determinado solo las herramientas que indiques de cuentas remotas o integradas concretas. Cada herramienta debe estar disponible para el agente principal y para un subagente nuevo. El agente principal puede revocar el acceso antes de tiempo. Si el subagente continúa o vuelve a intentarlo en un nivel superior, se mantienen el plazo original y la revocación.
  - Hydor comprueba el acceso actual del agente principal y las reglas de ambas sesiones en cada llamada. **Preguntar primero** sigue esperando tu aprobación. Cuando el acceso caduca o se revoca, Hydor también rechaza las llamadas pendientes de la Bandeja de salida. Las llamadas ya enviadas pueden terminar. El límite abarca las herramientas de cuentas conectadas de Hydor. Un subagente restringido no puede usar apps conectadas que ejecuten un comando local. La terminal, el navegador, la bóveda y las herramientas configuradas por separado tienen sus propios permisos.

### Ajustar cuántos trabajan a la vez

En [Configuración → Capacidades → Subagentes](/settings?s=children), ajusta **Trabajando a la vez, por sesión** con − y + (en el grupo **Subagentes**; su (i) enumera los límites que se aplican a los subagentes de Hydor) ([ir allí](/settings?s=children&find=Working%20at%20once%2C%20per%20session)): de 1 a 12, con 4 al empezar. Cuenta los subagentes de Hydor de cada sesión por separado, no los de toda la app. Una investigación profunda usa en su lugar sus propios **Investigadores a la vez**, y un enjambre su **Tamaño del enjambre**.

## Poner un enjambre a trabajar en un problema difícil

Un enjambre pone a un equipo de agentes a trabajar en un solo problema. Un agente líder lo divide en enfoques realmente distintos (métodos, supuestos o formas de verlo diferentes) y pone en marcha un miembro para cada uno. Los miembros publican en un tablero compartido lo que prueban y lo que encuentran, leen las publicaciones de los demás y se escriben entre sí; el líder dirige, pone en marcha más miembros a medida que otros terminan, y hace revisar la respuesta antes de dártela.

Está pensado para problemas difíciles con muchos caminos posibles: una demostración, un error persistente, una pregunta para la que nadie tiene una vía clara de entrada. Cuesta varias veces lo que cuesta un solo agente.

### Iniciar un enjambre

1. En la página de inicio, abre **Opciones** y elige **Enjambre**.
2. Elige **Enjambre** («Hasta 5 agentes a la vez, cada uno desde su propio enfoque»; el número es el tamaño de tu enjambre).
3. Escribe la tarea y pulsa **Inicio**.

La fila Enjambre dice «Activado · 5 a la vez», y el chip de Opciones lo nombra.

- **Tamaño del enjambre**, al final de ese menú, te lleva a su ajuste.
- Igual que con una investigación a fondo, el modo no se conserva para tu siguiente sesión, y solo uno de los dos puede estar activado.
- Un límite de gasto definido en el mismo menú Opciones cubre al líder y a todos los miembros.
- El editor de una tarea programada tiene el mismo ajuste **Enjambre**, para tener un enjambre en cada ejecución.

La primera vez que eliges **Enjambre** (o **Campaña**), aparece un cuadro de diálogo llamado «Antes de usar Enjambre» que explica qué hace, para qué vale la pena, para qué no vale la pena y cuánto cuesta. Pulsa **Usar Enjambre** para continuar o **Cancelar** para dejarlo desactivado. Se muestra una vez por cada modo, para ti, en todos los dispositivos, tengas o no activados los consejos; si le pides a un agente que vuelva a mostrar los consejos, también reaparece.

También puedes activar o desactivar un enjambre, o cambiarlo a una campaña, dentro de una sesión: abre su menú (⋯) → **Configuración de la sesión** → **Enjambre** (su indicación dice **Desactivado**, **Activado** o **Campaña**) y elige **Desactivado**, **Enjambre** o **Campaña**.

- El cambio surte efecto desde tu siguiente mensaje: el agente de la sesión (Claude Code o Codex) se reinicia con las nuevas instrucciones y herramientas antes de ese mensaje, y la conversación continúa.
- Activar un enjambre desactiva una investigación a fondo, y a la inversa.
- La entrada no aparece en una sesión confidencial, ni en una sesión que inició otra sesión (un miembro, un investigador, un subagente).
- El chip del cuadro de mensaje junto al **+** (sus **Opciones**) tiene la misma fila **Enjambre**, debajo de **Permisos**.

### Cómo funciona un enjambre

El líder divide el problema en enfoques, los miembros trabajan en ellos en paralelo y comparten lo que encuentran en un tablero, y el líder dirige y hace revisar la respuesta antes de que llegue a ti.

```mermaid
flowchart TD
  A[Tú das la tarea] --> B[El líder elige enfoques distintos]
  B --> C[Miembro para el enfoque 1]
  B --> D[Miembro para el enfoque 2]
  B --> E[Miembro para el enfoque 3]
  C & D & E <--> F[El tablero: progreso, hallazgos, preguntas, notas]
  F --> G[El líder dirige, transmite hallazgos y pone en marcha más miembros]
  G --> H[Una revisión independiente de la respuesta]
  H --> I[La respuesta para ti, con los enfoques que fallaron]
```

1. El líder determina qué pide la tarea y cómo es una respuesta comprobada, y elige hasta el tamaño de tu enjambre en enfoques distintos (para una demostración: un argumento directo, contradicción, inducción, casos pequeños y una búsqueda por computadora, resultados conocidos).
2. Pone en marcha un miembro por enfoque. Cada miembro es un subagente de Hydor con un encargo: el problema completo, su enfoque, qué se considera terminado y cómo comprobarlo, con el enfoque como título. Los miembros usan el mismo modelo y esfuerzo del líder, a menos que el líder elija otros.
3. Los miembros publican en el tablero sobre la marcha: **Progreso** (lo que probaron y en qué punto están), **Hallazgo** (un resultado que los demás pueden usar ya), **Pregunta** (algo que necesitan que se les responda) y **Nota**. Leen el tablero cada pocos pasos, se apoyan en los hallazgos de los demás, omiten lo que alguien ya descartó y responden las preguntas que se les hacen.
4. El líder se entera del tablero por lotes: un hallazgo, una pregunta o un mensaje para el líder le llega en alrededor de un minuto; el progreso solo, cada pocos minutos.
   - Transmite los hallazgos útiles, redirige a un nuevo enfoque a un miembro que está atascado o que repite a otro, pide a un miembro que revise el resultado de otro, y pone en marcha miembros para ideas que nadie ha probado a medida que otros terminan.
   - Cada vez que recibe noticias, primero busca miembros inactivos, atascados o que se repiten entre sí, ejecuciones que claramente van perdiendo (las detiene) y un resultado prometedor en el que nadie está construyendo, y actúa de inmediato en lugar de preguntarte.
   - Responde él mismo las preguntas de los miembros y te transmite solo lo que únicamente tú puedes decidir (el objetivo, los límites, el dinero, las claves, cualquier cosa que se publique).
   - Cuando se ha gastado la mayor parte del tiempo o del presupuesto, no abre nuevos enfoques y hace revisar y terminar el mejor resultado.
5. Antes de concluir, el líder hace revisar la respuesta de forma independiente: por otro miembro, por un cálculo o por su propia comprobación cuidadosa.
6. Cuando el problema está resuelto o los enfoques se agotan, detiene a los miembros que aún trabajan y te da la respuesta: el resultado, cómo se encontró y se comprobó, y qué enfoques fallaron y por qué.

Un miembro que termina su enfoque envía su informe al líder. Un mensaje para un miembro que no está trabajando lo despierta.

**Un enjambre con un objetivo**: una sesión que dirige un enjambre puede tener un objetivo que la app comprueba. Cada ronda es entonces el trabajo de todo el enjambre, y la app, no el líder, decide cuándo termina. Consulta [Un objetivo para un enjambre](/guide/goals#a-goal-for-a-swarm).

### Seguirlo: la barra y el tablero

La sesión del líder tiene una barra encima del cuadro de mensaje: **Enjambre** · «eligiendo sus enfoques» al principio, luego algo como «3 trabajando · 2 terminados · 14 publicaciones», y **Tablero**.

![El tablero del enjambre: sus miembros, cada uno con lo que está haciendo, y las publicaciones que hicieron, las más recientes primero](images/research-swarm.webp)

La sesión de cada miembro también tiene una barra: «En el enjambre de» y el título del líder («sus publicaciones e informe van allí»), con **Tablero** y **Responsable**. En la barra lateral los miembros aparecen bajo el líder, agrupados en una línea como «5 miembros del enjambre · 3 trabajando».

**Tablero** abre el tablero del enjambre (desde la parte inferior de la pantalla en un teléfono):

- **Miembros**: cuántos están trabajando y cuántos pueden trabajar a la vez, y luego cada miembro con lo que está haciendo ahora, o «Terminó su turno», «Detenido» o «Detenido con un error». Haz clic en un miembro para abrir su sesión; **Abrir el líder** va al líder. Antes de que el líder haya elegido sus enfoques, la lista indica que aún no ha empezado ninguno.
- **Publicaciones**: todo lo publicado, lo más reciente primero. Cada publicación muestra quién la escribió (Líder, o el título del miembro), para quién era cuando iba a un miembro o al líder, su tipo (Progreso, Hallazgo, Pregunta, Nota) y hace cuánto. Alterna entre **Todos**, **Hallazgos** y **Preguntas**. Las nuevas publicaciones aparecen a medida que llegan.

### Detener miembros

**Detener todo** en el tablero (aparece mientras hay miembros trabajando) detiene a todos los miembros que aún trabajan. Los miembros detenidos conservan lo que hicieron, y las nuevas publicaciones ya no los despiertan. Al líder se le avisa de que los detuviste, y todavía puede darle más trabajo a alguno. El propio líder detiene a los miembros cuando el problema está resuelto.

### Ajustar el tamaño del enjambre

En [Configuración → Capacidades → Subagentes](/settings?s=children), **Tamaño del enjambre** (en el grupo **Enjambre**; [ir allí](/settings?s=children&find=Swarm%20size)) define cuántos miembros de un mismo enjambre o campaña trabajan a la vez: de 1 a 16, con 5 de inicio. Cada miembro cuesta aproximadamente lo que un agente; el líder pone en marcha más a medida que otros terminan.

## Hacer un gran cambio con una campaña

Una campaña es el otro tipo de enjambre, pensada para un gran cambio en todo un código base y no para un problema difícil: una migración, una actualización de framework, un cambio de nombre en todas partes. Necesita una carpeta que sea un repositorio git.

- **Iníciala** en el mismo lugar: **Opciones** → **Enjambre** → **Campaña** («Un gran cambio en partes, cada una en un worktree»). La fila Enjambre dice entonces «Campaña · 5 a la vez».
- **En una sesión que ya está en marcha**, su menú (⋯) → **Configuración de la sesión** → **Enjambre** → **Campaña** hace lo mismo desde tu siguiente mensaje.

Cómo funciona:

1. El líder divide el cambio en partes (paquetes, módulos, carpetas) y las publica como su plan.
2. Un miembro hace cada parte en una rama propia en un worktree nuevo, como máximo el tamaño de tu enjambre a la vez, ejecuta sus comprobaciones y publica la parte como terminada o fallida; una parte fallida tiene un intento más.
3. El líder fusiona las partes terminadas una por una, con las comprobaciones ejecutadas después de cada una (o abre un pull request para cada una, si lo pediste), e informa de lo que cambió y de lo que falló.

Su barra dice «Campaña · 12 de 40 partes terminadas · 2 fallidas», y su tablero muestra las partes y cómo está cada una junto a las publicaciones. Consulta [Campañas: un gran cambio en muchas partes](/guide/engineering#campaigns-a-big-change-in-many-parts).

## Obtener una segunda opinión sobre un turno

Una segunda opinión hace que el modelo de otra empresa revise lo que hizo un agente en un turno frente a lo que pediste: los archivos que cambió, los comandos que ejecutó y su respuesta. Trata la respuesta del agente como afirmaciones que hay que comprobar, no como evidencia.

El revisor busca lo que:

- **falta**: se pidió pero no se hizo, o se afirmó pero no se hizo;
- es **incorrecto**: errores, datos o números equivocados, una petición mal entendida;
- es **arriesgado**: cambios que podrían romper algo, perder datos o filtrar secretos;
- es **extra**: cambios que nadie pidió y que estorban.

### Pedir una

1. Abre el menú de la sesión (⋯) y elige **Segunda opinión**.
2. En **Quién lo revisa**, elige al revisor. El sugerido aparece primero.
3. En **Qué turno**, elige el turno que se va a revisar. El último turno terminado viene elegido; se listan hasta 12 recientes, cada uno con cuándo fue y cuántos archivos cambió.
4. Pulsa **Preguntar** (el botón nombra al revisor: **Preguntar a Codex**, por ejemplo).

Una tarjeta aparece enseguida bajo ese turno y se completa cuando el revisor responde, normalmente en uno o dos minutos. Un turno que aún se está ejecutando no se puede revisar hasta que termine. En un teléfono, el cuadro de diálogo se abre desde la parte inferior de la pantalla.

### Quién puede revisar el trabajo

Solo un modelo de una empresa distinta a la del modelo que hizo el trabajo, para que nadie revise lo suyo:

| La sesión usa | Puede revisarla |
| --- | --- |
| **Claude Code**, o cualquier sesión con un modelo de Anthropic | **Codex** (mediante el programa Codex), o uno de los modelos de Custom que no sea de Anthropic |
| **Codex**, o cualquier sesión con un modelo de OpenAI | **Claude** (Sonnet, mediante Claude Code), o uno de los modelos de Custom que no sea de OpenAI |
| Cualquier otra sesión (Custom u otro agente con un modelo de otro fabricante) | Claude, Codex, o uno de los modelos de Custom de un fabricante distinto al del modelo de la sesión |

Claude y Codex se ofrecen solo cuando has iniciado sesión en ellos (y también los modelos de sus planes). Sin el otro programa, el revisor sugerido es uno de tus modelos de Custom de otro fabricante: uno que nombre el nivel **Mejor**, **Máximo** o **Estándar** de Custom, cuando lo hay. Si tampoco tienes un modelo de otro fabricante, añade uno en [Configuración → Modelos](/settings?s=models).

Los modelos de Custom son los que añadiste en [Configuración → Modelos](/settings?s=models). El revisor solo lee: Claude y Codex pueden abrir archivos de la carpeta de la sesión para comprobar algo concreto, pero no cambian nada. Además del turno en sí, el revisor ve tu primer mensaje en la sesión y tu mensaje anterior a ese turno, como contexto. Cuando los cambios son demasiado grandes para mostrarlos completos, se deja fuera una parte, y la tarjeta lo indica.

### Qué muestra la tarjeta

El encabezado de la tarjeta dice **Segunda opinión** y el nombre del revisor, y luego:

- Mientras trabaja: «Revisando el trabajo» y cuánto lleva, con una línea que indica qué está leyendo el revisor.
- Cuando termina: los hallazgos por gravedad («1 crítico · 2 importantes»), **Todo bien** (con un recuento de puntos menores, si los hay), o **Sin veredicto claro** cuando la respuesta no se pudo leer como hallazgos.
- Si falló: **Sin respuesta**, con el motivo (el programa del revisor no está instalado aquí, no dio respuesta en 8 minutos, o la app se reinició mientras tanto) y **Reintentar**.


![La tarjeta de una segunda opinión bajo un turno, abierta: el resumen del revisor y su hallazgo más grave, con los menores plegados](images/research-opinion.webp)

Haz clic en el encabezado para abrir o plegar la tarjeta. Dentro están el resumen del revisor y sus hallazgos, los peores primero. Cada hallazgo tiene:

- su gravedad: **Crítico** (incorrecto, roto o inseguro tal como está), **Importante** (corrígelo antes de confiar en el trabajo) o **Menor** (vale la pena echarle un vistazo, no pasa nada si se deja);
- un título breve, y el archivo y la línea a los que se refiere (haz clic para abrir el archivo en ese punto);
- qué está mal, por qué importa y cómo corregirlo.

Cuando hay hallazgos peores, los menores se pliegan bajo **Mostrar N menores** (**Ocultar las menores** los pliega de nuevo). La × descarta la tarjeta.

### Enviar sus puntos al agente

- El botón de enviar junto a un hallazgo (un avión de papel: **Enviar al agente**) lo pone en el cuadro de mensaje, listo para enviar o editar.
- **Enviar todo al agente** pone en el cuadro de mensaje todos los hallazgos mostrados a la vez.
- Mientras el agente trabaja, **Poner todo en cola** (o **Poner en cola**) los añade a la cola de la sesión, para que le lleguen al agente cuando termine su turno.

El mensaje nombra al revisor, enumera cada punto con su gravedad y su archivo, y le pide al agente que compruebe cada uno frente a su trabajo, corrija lo que se sostiene y diga cuáles deja y por qué.

## Comparar modelos en la arena

La arena de modelos envía el mismo prompt a dos o tres modelos a la vez, para que compares sus respuestas lado a lado y te quedes con la mejor. Antes de conservar una, los modelos pueden debatir las respuestas de los demás y uno de ellos puede fusionar las respuestas en una sola.

No se ofrece un Claude Code ni un Codex en los que no hayas iniciado sesión. Cada respuesta que conservas cuenta para una valoración que muestra qué modelos ganan en tus propias tareas.

```mermaid
flowchart TD
  A[Un prompt] --> B[Tu primer modelo]
  B & C & D --> E[Comparar las respuestas lado a lado]
  A --> C[Un segundo modelo]
  A --> D[Un tercer modelo, si elegiste uno]
  E --> F[Opcional: un debate de 1 a 3 rondas]
  F --> G[Opcional: un modelo fusiona las respuestas]
  E --> H[Conservar esta]
  F --> H
  G --> H
  H --> I[Las otras sesiones se archivan y las valoraciones cambian]
```

### Empezar un enfrentamiento

1. En la página de inicio, elige el programa en **Opciones → Se ejecuta en** y su **Modelo** en el cuadro de mensaje. Este es el primer modelo del enfrentamiento.
2. Abre **Opciones** → **Arena** y elige **Comparar modelos** («El mismo prompt a más modelos, lado a lado») o **Debatir** («Leen las respuestas de los demás y las revisan, y después uno las fusiona»).
3. En «Además del modelo que elegiste, pregunta también a (hasta 2)», marca uno o dos modelos más. La lista ofrece algunos modelos de Claude Code, Codex y Custom, y de los otros agentes que añadiste; cuando es larga, un campo **Buscar un modelo** la reduce.
4. Escribe el prompt y pulsa **Inicio**.

La fila de Arena muestra «+1 modelo» o «+2 modelos» («Debatir · +2 modelos» en un debate), y el chip de Opciones la nombra. Este navegador recuerda tus últimas elecciones, pero la arena no queda activada para tu siguiente sesión.

![El menú Opciones en la opción Arena: Comparar modelos elegido, y los modelos que se ejecutarán junto al primero](images/research-arena-start.webp)

Con **Debatir**, **Rondas** permite elegir de una a tres (dos al principio). Cuando todos los modelos han respondido, el enfrentamiento ejecuta las rondas y después la fusión por sí solo, como se describe más abajo; tú sigues eligiendo qué respuesta conservar.

La primera vez que eliges **Comparar modelos** o **Debatir**, un cuadro de diálogo llamado «Antes de usar Arena» explica qué hace, para qué vale la pena, para qué no y cuánto cuesta; pulsa **Usar Arena** para continuar, o **Cancelar**. Se muestra una sola vez para ti, en todos tus dispositivos, estén o no activados los consejos.

A diferencia de una investigación profunda o de un enjambre, la arena se elige solo desde la página de inicio: envía tu primer mensaje a los otros modelos, así que no se puede añadir a una sesión que ya está en marcha.

Cada modelo trabaja en una sesión propia, con el mismo prompt, los mismos adjuntos, la misma carpeta y la misma configuración de sesión (agente, memoria, límite de gasto), y con el esfuerzo y los permisos habituales de su agente. En un repositorio git, activa **Nuevo worktree** en el menú de la carpeta para que cada modelo tenga su propia copia del código en lugar de que todos cambien una sola carpeta. Si un modelo no puede empezar, la app lo avisa y el enfrentamiento continúa sin él.

### Comparar las respuestas y conservar la mejor

Cada sesión de un enfrentamiento tiene una barra encima del cuadro de mensaje: **Arena** · «el mismo prompt se envió a otros modelos», con **Comparar las respuestas**. Eso abre la página de comparación: el prompt arriba y una columna por modelo con su última respuesta, que se va completando a medida que llega. Las columnas se colocan lado a lado en una pantalla ancha y una debajo de otra en un teléfono.

![La página de comparación: el prompt, los controles de Debatir y Fusionar, y una columna con la respuesta de cada modelo con Conservar esta debajo](images/research-arena.webp)

- **Conservar esta** (cuando ese modelo ya ha respondido) conserva su respuesta. Su sesión gana el enfrentamiento y las otras sesiones se archivan: salen de tu lista de sesiones, pero siguen ahí para abrirlas. Las columnas pasan entonces a decir **Conservada** y **Archivada**.
- **Abrir** va a la sesión de un modelo. En la conservada dice **Continuar aquí**, para seguir la conversación con la ganadora.
- **Qué modelos ganan** (**Tablero** en un teléfono) abre Uso → Arena.

### Debatir y fusionar antes de conservar

Cuando todos los modelos han respondido, **Debatir** y **Fusionar** aparecen encima de las columnas. Nada se conserva por sí solo: tú sigues pulsando **Conservar esta**.

**Debatir** hace que los modelos lo discutan durante 1, 2 o 3 rondas (**1 ronda**, **2 rondas**, **3 rondas** a su lado; dos al principio). En cada ronda, cada modelo:

1. lee las últimas respuestas de los demás, que ve como Respuesta A, B y C sin los nombres de los modelos;
2. dice en qué no coincide y por qué;
3. responde de nuevo.

Esto ocurre en la sesión propia de cada modelo, así que los mensajes también están en esas conversaciones. Después de cada ronda, un modelo auxiliar enumera los puntos en los que las respuestas coinciden y los que siguen en disputa. Un debate termina antes si ya no queda ningún punto en disputa o si ninguna respuesta cambia, y un modelo que se detiene con un error queda fuera mientras los demás continúan.

- Las pestañas encima de las columnas, **Primeras respuestas**, **Ronda 1**, **Ronda 2** y así sucesivamente, muestran cada ronda en las columnas. Las partes nuevas o modificadas respecto a la ronda anterior se marcan a un lado. **En qué no coincide**, bajo el nombre de un modelo, abre lo que objetó.
- Una franja encima de las columnas enumera lo **Acordado** y lo **Aún en disputa** de la ronda mostrada, con la postura de cada modelo sobre un punto en disputa. Cuando ningún modelo auxiliar puede responder, la franja lo dice en lugar de enumerar nada.
- Con **Nuevo worktree** activado, una ronda es una revisión de código: cada modelo lee los cambios de los demás como diffs, deja **Comentarios de revisión** por archivo y línea, y puede cambiar sus propios archivos.
- **Detener** termina un debate o una fusión en curso; lo hecho hasta ese momento se conserva. **Debatir de nuevo** inicia uno nuevo después de un debate que se detuvo o falló. Un enfrentamiento se debate una sola vez, y no después de haberse fusionado o de haber conservado una respuesta.

**Fusionar** hace que un modelo escriba una única respuesta con lo mejor de cada una.

- **escrita por**, junto al botón, nombra el modelo, que al principio es el mejor valorado en tu arena, y abre una lista para elegir otro.
- La respuesta fusionada es una sesión propia, que se muestra bajo las columnas como **Combinada**, con cada parte marcada con el modelo del que viene y una lista **Aún en disputa** con lo que las respuestas no resolvieron.
- Después de un debate, parte de donde el debate dejó las respuestas.
- En un enfrentamiento con worktree, trabaja en la carpeta del modelo que la escribe y aplica allí las mejores ideas de los cambios de los demás.
- Se conserva como cualquier otra respuesta. **Combinar de nuevo** archiva la primera fusión y escribe otra con el modelo que elijas.

Un debate cuesta un turno más por cada modelo en cada ronda, además de una breve llamada a un modelo auxiliar para enumerar los puntos. Una fusión cuesta una sesión más.

### Ver qué modelos ganan

[Uso → Arena](/arena) (en el cuadro de búsqueda, Ctrl+K, aparece como «Arena de modelos») muestra **Qué modelos ganan en tus tareas**: cada modelo con su **Valoración**, cuántas veces fue **Conservada** de los enfrentamientos que jugó, y su **Porcentaje de victorias** (no se muestra en un teléfono). La valoración es una puntuación Elo, del tipo que se usa para clasificar a los jugadores de ajedrez, que empieza en 1.000: en cada enfrentamiento que decidiste, la respuesta que conservaste venció a cada una de las otras.

Una respuesta fusionada que se conserva, o que otra vence, cuenta como una sola fila llamada **Combinada**, sea cual sea el modelo que la escribió: muestra si fusionar es mejor que elegir. Debajo, **Enfrentamientos** enumera tus últimos enfrentamientos (hasta 100): el prompt, los modelos y cuándo, marcados con el ganador, o **Abrir** en un enfrentamiento que no has decidido. Haz clic en uno para comparar sus respuestas.

## Poner un límite de gasto a una sesión

Un límite de gasto es lo máximo que puede gastar una sesión, a precios de la API: lo que costarían sus tokens a través de la API, sea cual sea el plan con el que pagas realmente. Cuando lo alcanza, el agente se detiene hasta que subas el límite. Es un buen complemento para todo lo que ejecuta muchos agentes: una investigación profunda, un enjambre, subagentes, un enfrentamiento de la arena.

### Qué cuenta

- Las llamadas al modelo de la propia sesión, incluidos los subagentes de su propio agente (por ejemplo, los subagentes de Claude Code).
- Los subagentes de Hydor que inició: su límite también los cubre.
- Los modelos de esta computadora (mediante Ollama o vLLM) no cuestan nada.
- Los tokens sin precio conocido no se pueden contar. El cuadro del límite lo indica cuando la sesión puede haber gastado más por ese motivo.

Consulta [Uso, límites y costos](/guide/usage) para saber cuánto cuestan las sesiones en conjunto.

### Fijar un límite al empezar

En la página de inicio, abre **Opciones** → **Límite de gasto**. Escribe una cantidad en dólares y pulsa **Fijar** (o Enter), o elige $1.00, $5.00, $10.00 o $25.00. **Sin tope** lo quita. El chip de Opciones nombra entonces el límite («límite de $5.00»).

A diferencia de una investigación profunda, un enjambre o la arena, el límite que eliges se mantiene: tus próximas sesiones empiezan con él, en cualquier dispositivo, hasta que lo cambies.

### Fijar o cambiar el límite de una sesión

Abre el menú de la sesión (⋯) → **Configuración de la sesión** → **Límite de gasto** (el límite actual aparece a su lado).

![La ventana Límite de gasto: lo que ha gastado la sesión hasta ahora, el límite con sus cantidades rápidas y los puntos en los que te pregunta](images/research-cap.webp)

El cuadro muestra **Gastado hasta ahora**, dividido entre esta sesión y sus subagentes de Hydor cuando los tiene («Esta sesión $1.20, sus subagentes de Hydor $0.80»; el cuadro añade «Los subagentes que inicia también cuentan.»), y, en un subagente de Hydor, cuánto del límite de su sesión principal se ha gastado. Escribe una cantidad en **Límite** o elige $1.00, $5.00, $10.00 o $25.00, y luego pulsa **Fijar el límite** (o **Cambiar**). **Quitar el límite** lo elimina.

Un límite puede ir de $0.01 a $100,000. Si no es mayor que lo que la sesión ya ha gastado, el cuadro avisa de que la sesión seguirá detenida. En un teléfono, el cuadro se abre desde la parte inferior de la pantalla.

### La barra encima del cuadro de mensaje

Mientras una sesión tiene un límite, una barra encima de su cuadro de mensaje muestra lo que ha gastado de él («$1.20 de $5.00») con una línea que se va llenando: ámbar a partir del 80 %, roja al llegar al límite, donde dice **Límite alcanzado**. Cuando los subagentes de Hydor han gastado una parte, añade «con subagentes» (en una pantalla más ancha); señala las cantidades para ver el desglose. **Cambiar** (o **Subir**, una vez alcanzado) abre el cuadro del límite.

### Puntos de control: pregúntame por el camino

Una sesión con límite también te pregunta antes de llegar a él: **Preguntarme en**, en el cuadro del límite, enumera los puntos (por defecto, el 50 % y el 80 % del límite).

- **Añadir uno propio** como un porcentaje como «30%», una cantidad como «$2.50», o una parte de la ventana de uso de tu plan como «w30», y después **Guardar puntos de control**.
- **En un punto de control** el turno se pausa, y también sus subagentes de Hydor en ejecución, y una tarjeta dice «Gastado $3.00 de $5.00» con **Seguir**, **Subir el límite a …**, **Cambiar a un modelo más barato** y **Detener**.
- **La barra** encima del cuadro de mensaje muestra los puntos de control como marcas, y «En pausa: preguntando» mientras la tarjeta espera.
- Cada punto de control pregunta una sola vez. Las sesiones que se ejecutan solas (subagentes de Hydor, tareas programadas, apps) no tienen ninguno a menos que los fijes.

[Uso, límites y costos](/guide/usage#ask-me-at-checkpoints) lo explica todo, junto con los presupuestos diarios y mensuales de todas las sesiones.

### Qué ocurre al llegar al límite

El límite se comprueba después de cada llamada al modelo, así que un turno se detiene justo después de la llamada que lo alcanza (el total puede acabar un poco por encima del límite):

- El agente se detiene, y una nota bajo el turno dice «Detenido en el límite de gasto» con lo gastado del límite, y **Subir el límite…**. Un aviso nombra la sesión que se detuvo.
- Sus subagentes de Hydor que se están ejecutando también se detienen. Su nota dice que la sesión que los inició alcanzó su límite de gasto, con **Abrir** para ir allí.
- Los mensajes nuevos esperan. Un mensaje que envías no se envía: un aviso dice que se alcanzó el límite, y tu texto vuelve al cuadro de mensaje. Los mensajes en la cola quedan retenidos («La cola está en espera») hasta que subas o quites el límite.

### Subir o quitar el límite

Haz clic en **Subir** en la barra o en **Subir el límite…** en la nota (o usa el menú de la sesión), y luego fija un límite superior a lo que ha gastado la sesión, o quítalo. Los mensajes retenidos en su cola salen entonces. Un subagente de Hydor detenido por el límite de su sesión principal vuelve a aceptar mensajes cuando se sube el límite de esta.

### Límites para subagentes

Cada nuevo subagente de Hydor recibe un límite propio: una parte igual de lo que queda del límite de la sesión principal, reservada para ella y para todos los subagentes de Hydor que pueden trabajar a la vez. El límite de la sesión principal sigue cubriéndolos a todos, así que cuando se alcanza, todos se detienen. Cuando no queda nada de él, el agente no puede iniciar más subagentes de Hydor y se le indica que termine con lo que tiene.

### Límites en tareas programadas y apps

- **Tareas programadas**: el editor de una tarea ([Configuración → Tareas programadas](/settings?s=tasks), **Nueva tarea**, o el menú de una tarea → **Editar**) tiene el **Límite de gasto** de la página de inicio en su fila de ajustes, y **Se detiene al pasar de $** en **Cada ejecución** fija el mismo límite; déjalo vacío para no tener límite.
  - La sesión de cada ejecución se detiene al alcanzarlo.
  - Se aplica a las ejecuciones que inician una sesión nueva; una ejecución que publica en una sesión existente trabaja dentro del límite propio de esa sesión.
  - Una tarea que un agente configura por ti desde una conversación inicia cada ejecución con la configuración de esa conversación, incluido su límite. Consulta [Tareas programadas](/guide/tasks).
- **Apps**: los **Límites** de una app incluyen **Lo máximo que puede gastar una ejecución (US$)**. Consulta [Apps](/guide/apps).

## Pregunta a un agente

- “Inicia una investigación profunda sobre bombas de calor para una casa de los años 30, con 6 investigadores a la vez, un informe en Word y un límite de 10 $.”
- “¿Cómo va la investigación profunda de mi sesión ‘EV chargers compared’?”
- “En mi sesión ‘EV chargers compared’, activa la investigación profunda con 6 investigadores y un informe en Word, a partir de mi próximo mensaje.”
- “Cambia mi sesión ‘Flaky tests’ a un enjambre, y vuelve a un solo agente cuando yo te lo diga.”
- “Pon un límite de gasto de 5 $ en esta sesión y dime cuánto ha gastado hasta ahora.”
- “Pregúntame al llegar a 2 $ y a 4 $ en esta sesión, con un límite de 5 $.”
- “Permite hasta 6 subagentes trabajando a la vez por sesión, y haz que los enjambres sean de 8 agentes.”
- «Inicia un subagente que solo pueda usar la herramienta de búsqueda de la cuenta de correo conectada durante 15 minutos. Revoca su acceso cuando termine.»
- “¿Cuáles de estos subagentes empezó Hydor y cuáles Claude Code?”
- «Dime qué espera el equipo de investigación y si alguien necesita mi aprobación.»
- “Pide una segunda opinión sobre el último turno de mi sesión ‘Billing refactor’ y dime qué encontró.”
- “¿Qué modelos ganan en mi arena? En el último enfrentamiento, quédate con la respuesta de Claude Code.”
- “Haz que se debatan las respuestas de mi último enfrentamiento de la arena durante dos rondas, y luego únelas con el modelo mejor valorado.”

- “¿Un subagente cuenta dos veces mientras se envía su primer mensaje?” (No: ocupa una sola plaza.)
