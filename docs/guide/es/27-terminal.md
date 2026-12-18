# Hydor en una terminal

El comando `hydor` hace en una terminal lo que haces en las páginas de la app. Usa el mismo Hydor que la app, así que una sesión empezada en la terminal aparece en la app, y una empezada en la app continúa en la terminal.

Con él puedes:

- Hablar con un agente y seguir su trabajo mientras ocurre.
- Aprobar lo que pide y responder a sus preguntas.
- Ejecutar una solicitud desde un script y recibir la respuesta.
- Ocuparte de todo lo que guarda la app: tus sesiones, proyectos, agentes, memoria, habilidades, plugins, claves, tareas programadas, uso y cada ajuste.

Cuando algo solo se puede hacer en una página (dibujar una firma, los editores de diapositivas y de diagramas), el comando te da la dirección de esa página. Tu shell la completa mientras escribes.

![El comando hydor: su cuadro de bienvenida y el menú que se abre al escribir una barra](images/terminal.webp)

## Obtener el comando

- **Instalado con el instalador** (`./install.sh`): el instalador enlaza `hydor` en `~/.local/bin` cuando esa carpeta está en tu PATH, y lo indica.
  - Si no, te dice dónde está el comando: `bin/hydor.mjs` en la carpeta de Hydor, que puedes ejecutar tal cual o enlazar donde guardes tus comandos.
- **Con Docker**: la imagen lo incluye. Ejecuta `docker exec -it hydor hydor` para hablar con un agente dentro del contenedor.
- **La app para Mac** lo pone en tu PATH por sí sola, cada vez que se inicia.
  - Enlaza `hydor` en `~/.local/bin`, `~/bin`, `/usr/local/bin` o `/opt/homebrew/bin`, la primera de esas carpetas que esté en tu PATH y en la que puedas escribir.
  - Cuando no hay ninguna, usa `~/.local/bin` y añade una línea, marcada como de Hydor, al archivo de inicio de tu shell (`~/.zprofile` para zsh) para que esa carpeta esté en tu PATH. Después, abre una ventana nueva de Terminal.
  - El comando ejecuta el Node.js propio de la app y, cuando la app está cerrada, `hydor` la abre.
  - No hace nada desde la imagen de disco, ni antes de mover la app a **Aplicaciones**.
  - Dentro de la app, `hydor update`, `hydor service install` y `hydor serve` solo indican que la app se encarga de eso por sí misma.
- **Las apps de escritorio para Linux y Windows** hacen lo mismo en cada inicio, sin contraseña y sin preguntas.
  - En **Linux** (el AppImage o el .deb) el comando es un pequeño archivo `hydor` en `~/.local/bin`, `~/bin` o `/usr/local/bin`, la primera de esas carpetas que esté en tu PATH y en la que puedas escribir.
    - Cuando no hay ninguna, usa `~/.local/bin` y añade una línea, marcada como de Hydor, al archivo de inicio de tu shell.
    - El `/usr/bin/hydor` propio del .deb abre la ventana de la app, así que el comando debe ir antes que él en tu PATH.
  - En **Windows** pone `hydor.cmd` en tu carpeta WindowsApps, que Windows ya consulta; si no, en `%LOCALAPPDATA%\Hydor\bin`, que añade a tu PATH. Después, abre una terminal nueva (Windows Terminal, PowerShell o Símbolo del sistema).
  - Como en Mac, el comando ejecuta el Node.js propio de la app, cuando la app está cerrada `hydor` la abre, y `hydor update`, `hydor service install` y `hydor serve` solo indican que la app se encarga de eso por sí misma.
  - Si ya hay otro `hydor` en tu PATH (el enlace que crea el instalador a una copia de git), la app no toca nada. Desde una copia de Hydor en otra computadora, aún puedes usar el Hydor de esa: consulta [Usar el Hydor de otra computadora](#use-another-computers-hydor).

### Ayuda

- `hydor help` enumera todo lo que hace, en grupos y con una línea para cada comando.
- `hydor help <command>` muestra el uso de un comando, sus opciones y ejemplos, y `hydor help <command> <verb>` los de un verbo.
- `hydor help options` enumera todas las opciones.
- Los comandos de mantenimiento funcionan con el mismo nombre: `hydor service status`, `hydor setup-token`, `hydor update` y los demás (`node dist/server/cli.js …` también sigue funcionando).
- Si escribes mal un comando, una opción o un verbo, te responde “¿Quisiste decir …?”. Los errores aparecen en rojo.

Un mensaje que empieza con el nombre de un comando va entre comillas (`hydor "find the bug in login"`), o después de `hydor chat`, para que no se confunda con el comando.

### Iniciar Hydor

No hace falta iniciar Hydor antes. Cuando nada responde en esta computadora, el comando lo inicia en segundo plano, muestra **Starting Hydor…** y lo deja funcionando al terminar, para que tus sesiones continúen.

```mermaid
flowchart TD
  A[Ejecutas hydor] --> B{¿Responde algún Hydor en esta computadora?}
  B -->|Sí| C[El comando lo usa]
  B -->|No| D{¿Está instalada la app de escritorio?}
  D -->|Sí| E[Se abre la app cerrada]
  D -->|No| F[Hydor se inicia en segundo plano]
  E --> C
  F --> C
```

`hydor status` indica qué Hydor usa, su versión, si funciona como servicio y qué está en marcha. En una computadora con la app de escritorio, se abre la app cerrada: el comando no inicia un servidor propio.

## Autocompletado con Tab en tu shell

Actívalo una sola vez:

```bash
hydor completion install
```

Lo configura para el shell que uses (bash, zsh o fish):

- Escribe el script donde el shell lo busca.
- Para zsh, y para bash sin bash-completion, añade una línea a tu `.zshrc` o `.bashrc`.
- Después, abre una terminal nueva. Si lo ejecutas de nuevo, no cambia nada dos veces.
- `hydor completion bash` (o `zsh`, `fish`) imprime el script en su lugar, para que lo pongas donde quieras: `source <(hydor completion bash)`.

Entonces Tab completa lo que escribes: los comandos, sus verbos y opciones, y lo que reciben. La función de completar con Tab también funciona con Bash incluido en macOS. Ejecuta de nuevo `hydor completion install` tras actualizar para renovar un script instalado.

- Después de `hydor show ` o `hydor send `, muestra las claves de tus sesiones, cada una con su título.
- Después de `--model` muestra los modelos, después de `--as` tus agentes y después de `--cwd` las carpetas.
- De la misma forma completa proyectos, habilidades, plugins, ajustes, temas de la guía y más, tal como están en este Hydor.

Si Hydor no responde con rapidez, el autocompletado ofrece lo que puede sin él y nunca deja tu shell en espera.

## Hablar con un agente

En una carpeta, ejecuta `hydor`, o `hydor` seguido de tu mensaje (`hydor fix the failing test`). El primer mensaje empieza una sesión en esa carpeta.

![Una conversación impresa en una terminal por hydor show: tu mensaje después de un ›, el trabajo plegado en una línea, la respuesta del agente y el final del turno](images/terminal-chat.webp)

El chat se abre con un panel de bienvenida, un cuadro con **HYDΩR** y su versión en el borde superior. Dentro, una línea para cada cosa:

- La carpeta "on" su rama de git (no se muestra ninguna rama cuando git no tiene una que nombrar).
- El programa que te responderá (**Claude Code**, **Codex** o **Custom**), el modelo (**Automático** cuando el modelo depende del trabajo, en un Hydor con niveles) y el modo de permisos, con un · entre ellos. El modo se muestra en rojo cuando el agente actúa sin preguntar, y en el color de acento para planificar.
- Una línea de pistas: `/ commands · @ files · ! shell · ↑ history · Ctrl+R search · /help`.

El cuadro mantiene el mismo ancho sea cual sea el nombre de la carpeta.

Lo que ves se queda en el historial propio de la terminal, así que puedes desplazarte hacia atrás y copiar de él, también por SSH y en tmux:

- **Tus mensajes**, después de un `›`.
- **El texto del agente** a medida que llega, con sus encabezados, listas, citas, tablas, enlaces (la dirección después de las palabras) y código (nunca se reajusta, así que lo que copias funciona).
- **Cada paso** en una línea: lo que leyó, buscó, editó (con las líneas añadidas y eliminadas), ejecutó (con el tiempo que tardó y su código de salida cuando falló, con la primera línea del error debajo).
- **Pensamientos** como una línea tenue, por ejemplo "Thought for 8 s". Empieza con `--thinking` para verlos completos, y con `-v` para ver las primeras líneas de la salida de cada paso.
- **Subagentes**: "Subagent started" cuando el agente pasa parte de su trabajo a un [subagente de Hydor](/guide/research#let-an-agent-hand-work-to-subagents), y "Subagent finished" (o "Subagent failed") cuando vuelve su respuesta.
  - "Subagent carries on after a usage limit" y "Subagent runs again on Best" (su respuesta se quedó corta) indican que su respuesta llegará más tarde.
  - Claude Code también puede ejecutar sus propios subagentes en segundo plano y terminar su turno mientras trabajan: las líneas de abajo indican cuáles trabajan en segundo plano, "Finished in the background" aparece cuando termina cada uno, y el agente continúa por sí mismo.
  - Un comando que deja ejecutándose en segundo plano, como un servidor de desarrollo, no retiene nada.
  - `/subagents` los lista todos con lo que hace cada uno (y lo que costó un subagente).
- **El final de cada turno**: cuánto tardó, cuánto costó, el modelo y cuántos subagentes trabajaron ("1 subagent", "3 subagents").

Abajo, unas pocas líneas cambian mientras el agente trabaja: el texto que aún se está escribiendo, el paso en curso, los subagentes que trabajan, un indicador de progreso de color con el tiempo transcurrido (un destello recorre "Working") y tu línea de entrada. Pulsa Esc o Ctrl+C para detener el turno.

### La línea de entrada

Tu entrada queda entre dos líneas finas, con una línea de estado debajo: la carpeta en su rama, el modelo y el modo, y el costo hasta ahora, con `/help` a la derecha.

- **Una sugerencia en gris** basada en tus mensajes anteriores aparece después de lo que escribes. **→** la acepta, **Alt+→** acepta una palabra. **Configuración → App → General → Sugerencias en la terminal** la desactiva y la activa ([Configuración](/settings?s=general&find=Terminal%20suggestions)).
- **Ctrl+R** busca en tus mensajes anteriores: escribe algunas de sus palabras, muévete a una coincidencia con **↑** y **↓**, y **Enter** la pone en la línea sin enviarla, para que puedas cambiarla antes. **Esc** cancela.
- Un mensaje puede tener varias líneas, y lo que pegas entra completo.

### El menú de autocompletado

Se abre un menú bajo la línea mientras escribes, y sigue cada tecla:

| Escribe | El menú muestra |
| --- | --- |
| `/` | Los comandos, cada uno con lo que hace: primero los del propio chat, luego los del propio programa (los comandos y habilidades de Claude Code, por ejemplo). |
| `/model `, `/mode `, `/effort `, `/agent `, `/subagents `, `/open ` | Los valores de ese comando: los modelos, modos, esfuerzos, tus agentes, los subagentes, dónde abrir. |
| `@` y unas letras | Los archivos de la carpeta de la sesión, encontrados de forma flexible: `@clits` encuentra `src/cli.ts`. Termina con `/` para explorar esa carpeta. |

- **↑** y **↓** se mueven, **Tab** completa la fila resaltada, y **Enter** la completa y la ejecuta (un comando que necesita un valor abre en su lugar los valores de ese comando).
- **Esc** cierra el menú.
- La coincidencia es flexible, y las letras de un comando no tienen que estar juntas: `mdl` encuentra `/model`.

### Selectores

`/sessions`, `/resume`, `/model`, `/effort`, `/mode` y `/agent`, escritos sin un valor, abren un selector: una lista con una fila resaltada.

- **↑** y **↓** se mueven, escribir reduce la lista, **Enter** elige, **Esc** sale.
- Un dígito sigue eligiendo cuando la lista tiene nueve filas o menos.
- `hydor resume` sin clave abre el mismo selector de tus sesiones.

### Comandos de shell con `!`

Empieza una línea con `!` y el resto se ejecuta como un comando de shell en la carpeta de la sesión: `!git status`, `!npm test`.

- El chat cede la terminal mientras se ejecuta, así que los programas interactivos funcionan (`!vim notes.md`, `!htop`), y la recupera cuando termina.
- El prompt se vuelve amarillo mientras la línea empieza con `!`.
- El agente no ve el comando ni lo que imprimió; para mostrarle algo, dilo en un mensaje.
- Solo funciona con el Hydor de esta computadora.

### Responder lo que pregunta el agente

Cuando el agente necesita tu aprobación, la solicitud se muestra con lo que trata (el comando, el cambio en un archivo, el plan), y sus opciones debajo:

- Pulsa **y** para la primera opción que lo permite, **n** para rechazarlo, o el **número** de cualquier opción (como "Always allow").
- Para rechazarlo y decirle al agente qué hacer en su lugar, escríbelo y pulsa Enter.

Una pregunta muestra sus opciones numeradas:

- Pulsa un número para elegir una (varias, en una pregunta que admite varias, y luego Enter), o escribe tu propia respuesta y pulsa Enter. Esc la omite.
- Un formulario pregunta sus campos uno por uno: escribe cada respuesta y pulsa Enter, o pulsa Enter para conservar lo que muestra.
- Un archivo se pide por su ruta en esta computadora.

Algunas solicitudes necesitan la app: una sobre una firma, o una clave para una de tus apps. La terminal lo indica y da la dirección de la sesión en la app.

### Cuando el navegador del agente te espera

Lo que espera el navegador de un agente se muestra como una tarjeta en el chat, después de cualquier aprobación que esté antes, con las palabras que usa la app (consulta [El navegador que usan los agentes](/guide/web#the-browser-agents-use)):

- "Needs you in the browser: …", para un inicio de sesión, una verificación o cualquier cosa de la que el agente no esté seguro, con la dirección de la página debajo.
- "Stopped before paying or ordering: …. That is yours to do".
- "Wants to open localhost:3000, on this machine or its network".
- "Wants to press “Send” on mail.example.com", para un botón que envía, publica, elimina o transfiere en un sitio donde el navegador ha iniciado sesión (consulta [Botones que envían, publican o eliminan](/guide/web#buttons-that-send-post-or-delete)); la tarjeta añade que solo lo pulsa si tú lo permites.
- Una pregunta emergente de una página: lo que dice el sitio (o si preguntas si salir), con su mensaje.

La tarjeta muestra sus teclas, y una pulsación la responde:

| La tarjeta es para | Pulsa |
| --- | --- |
| Una dirección o un botón | **y** lo permite (una dirección, durante esta sesión), **n** no. |
| Un inicio de sesión, una verificación o un pago, que solo tú puedes hacer en la página | **o** abre la página de la sesión en la app en tu navegador, para que tomes el control allí. **d** indica que has terminado, **n** indica que no puedes (o que no ahora, en un pago). |
| Una pregunta emergente | **y** es Aceptar (Salir, para "Leave this page?"), **n** es Cancelar (Quedarse). Una alerta solo tiene Aceptar. Para un mensaje de texto, escribe tu respuesta y pulsa Enter, o pulsa **y** para conservar lo que muestra, o **n** para cancelar. |

La terminal no puede mostrar la página en sí, así que usa **o** para tomar el control. Cuando se responde, la tarjeta se reduce a una línea: "Done in the browser", "Skipped", "Allowed" o "Not allowed".

### Mientras trabaja

Tu línea de entrada sigue siendo tuya. Lo que hace Enter con un mensaje que envías mientras el agente trabaja lo define **Enviar mientras un agente trabaja** en [Configuración → App → General](/settings?s=general&find=Sending%20while%20an%20agent%20works):

- **Unirse al turno** (el valor predeterminado, como en la app) lo incorpora al turno en curso.
- **Esperar** lo pone en cola, para que salga cuando termine el turno (se muestra como **en cola**).

Sea cual sea el ajuste, dos comandos deciden por un mensaje:

- `/queue <message>` siempre espera a que termine el turno.
- `/now <message>` siempre se une al turno en curso.

Los dos ajustes del dispositivo, **Enviar mientras un agente trabaja** y **Sugerencias en la terminal**, son propios del chat: configúralos aquí, con `hydor settings set general.sending-while-an-agent-works wait`, o pide al agente que cambie uno (consulta [Configuración](#settings)), y el chat lo sigue de inmediato.

### Teclas

- **Enter** envía. **Alt+Enter**, **Ctrl+J**, o una `\` al final de la línea antes de Enter, añade una línea. Lo que pegas entra completo, con sus saltos de línea.
- **↑** y **↓** recorren tus mensajes anteriores (se conservan los últimos 500); en un mensaje de varias líneas se mueven primero entre sus líneas. Con el menú abierto se mueven en él.
- **←**, **→**, **Inicio**, **Fin**, **Ctrl+A** y **Ctrl+E** mueven el cursor; **Alt+←** y **Alt+→** lo mueven de palabra en palabra.
- **Ctrl+W** elimina la palabra antes del cursor, **Ctrl+U** y **Ctrl+K** el resto de la línea antes y después de él.
- **Tab** abre el menú y acepta la fila resaltada. **Ctrl+R** busca en mensajes anteriores.
- **Esc** cierra el menú o detiene el turno.
- **Ctrl+C** detiene el turno cuando hay uno en curso, borra la línea cuando hay texto, y en otro caso sale cuando lo pulsas dos veces.
- **Ctrl+D** en una línea vacía sale. **Ctrl+L** limpia la pantalla. **Ctrl+Z** suspende el chat (`fg` lo devuelve).

`/keys` las lista en el chat. Cuando sales, la sesión continúa: la terminal te dice cómo volver a ella.

### Comandos

Escríbelos en la línea de entrada (`/` los lista):

| Comando | Qué hace |
| --- | --- |
| `/help` | Los comandos, las teclas y algunas cosas más (`@`, `!`), en secciones: **Comandos**, **Claves**, **Además**. |
| `/keys` | Solo las teclas. |
| `/new` (y un mensaje) | Una nueva sesión en la misma carpeta. |
| `/sessions` (o `/resume`) | Elige otra sesión para continuarla. |
| `/model`, `/effort`, `/mode` | Cambian el modelo, cuánto piensa y lo que puede hacer sin preguntar. Sin un nombre, cada uno abre un selector. |
| `/agent` | Trabaja como uno de [tus agentes](/guide/agents), a partir del siguiente mensaje. |
| `/subagents` | Los subagentes, también los de segundo plano, lo que hace cada uno (y lo que costó un subagente); `/subagents 2` muestra la conversación del segundo subagente. |
| `/tiers`, `/usage`, `/cost` | Qué modelo significa cada nivel, el uso y los límites de tus planes, y lo que cuestan esta sesión y sus subagentes. |
| `/copy`, `/clear` | Copian la última respuesta del agente al portapapeles (también por SSH y en tmux) y limpian la pantalla. |
| `/queue`, `/now` | Envían un mensaje para que espere o para que se una, según lo que esté configurado ([Mientras trabaja](#while-it-works)). |
| `/stop` | Detiene el turno y los subagentes en segundo plano. |
| `/rename`, `/open`, `/quit` | Cambiar el nombre de la sesión, mostrar su dirección en la app, salir. |
| `/hydor <command>` | Ejecuta cualquier comando de las siguientes secciones en el chat ([Dentro del chat](#inside-the-chat)). |

Cualquier otro `/command` va al agente tal cual, para los comandos y habilidades del propio programa.

Los colores son de color real donde la terminal lo admite. `NO_COLOR` y `--no-color` los desactivan, y también lo hace una tubería.

## Continuar una sesión

- `hydor -c` continúa la última sesión de la carpeta en la que estás.
- `hydor resume` abre un selector de tus últimas sesiones; `hydor resume 6f1e2a3b` continúa esa.

![El selector que abre hydor resume: una lista numerada de tus últimas sesiones, cada una con su carpeta, y una línea para escribir y reducir la lista](images/terminal-resume.webp)

Primero se muestran los últimos turnos, cada uno con su trabajo plegado en una línea ("Ran 3 commands, read 4 files"); `hydor show` imprime todo.

## Elegir cómo empieza una sesión

Estas opciones van con `hydor`, `hydor run` y `hydor resume`:

| Opción | Qué define |
| --- | --- |
| `--agent claude`, `codex`, `custom`, o el nombre de [otro programa de agente](/guide/agents-models) | Qué programa responde. |
| `--model` | El nombre de un modelo, o `auto` para Automático. |
| `--effort` | Cuánto piensa el modelo. |
| `--mode ask`, `edits`, `plan` o `full` | Lo que el agente puede hacer sin preguntar (o el nombre propio del programa para un modo). |
| `--as Researcher` | Empezar como uno de [tus agentes](/guide/agents). |
| `--cwd` | Una carpeta; la carpeta en la que estás si lo omites. |
| `--worktree` | Una rama y una carpeta propias. |
| `--cap 2` | Gastar como máximo $2. |
| `--no-memory`, `--title` | Empezar sin memoria; dar un título a la sesión. |

Lo que omitas viene de lo que eligió por última vez la página de inicio de la app, y luego de los valores predeterminados de la app.

## Una solicitud desde un script

`hydor run "…"` (o `hydor -p "…"`) empieza una sesión con tu mensaje, la sigue hasta que el trabajo termina, imprime la última respuesta del agente y finaliza. Si no se escribe nada después, lee el mensaje de lo que se le pasa por una canalización: `git diff | hydor run "revisa este cambio"`.

Terminado significa:

- El turno terminó.
- Ningún subagente sigue trabajando ni debe todavía su respuesta (incluidos los subagentes de Claude Code en segundo plano, ya sean del agente o de un subagente).
- No queda nada esperando en la cola.

Un agente que termina su turno para esperar a sus subagentes se reactiva con sus respuestas o cuando terminan, y la ejecución espera también ese turno. Un comando que queda ejecutándose en segundo plano, como un servidor de desarrollo, no la retiene. Con `--timeout` o Ctrl+C, los subagentes en segundo plano se detienen junto con el turno.

Cuando la ejecuta un agente en una sesión de Hydor, `hydor run` convierte la nueva sesión en subagente de Hydor de esa sesión:

- Aparece debajo de ella en la **Barra lateral**, y se archiva y se elimina con ella.
- Trabaja con sus permisos y dentro de su límite de gasto.
- Su primera respuesta es la que imprime el comando, así que el agente no la recibe una segunda vez como mensaje.

```mermaid
flowchart TD
  A[hydor run con tu mensaje] --> B[La sesión empieza y el comando la sigue]
  B --> C{¿Qué la termina?}
  C -->|El trabajo está terminado| D[Salida 0 y se imprime la última respuesta]
  C -->|Una aprobación o una pregunta| E[Salida 3 y la sesión te espera]
  C -->|Un error o un límite de uso| F[Salida 1]
  C -->|Más de --timeout| G[Salida 124]
  C -->|Ctrl+C| H[Primero se detiene el turno, luego salida 130]
```

- En una terminal, unas líneas cortas al margen dicen qué ocurre (cada paso, los subagentes que empiezan y terminan); `-q` las desactiva.
- Como no hay nadie para responder, una aprobación o una pregunta detiene la ejecución, indica lo que se preguntó, y la sesión te espera en la app o con `hydor resume`.
- Lo que espera el navegador del agente hace lo mismo (un inicio de sesión, un pago, una dirección o un botón que permitir, una pregunta emergente), y la ejecución lo indica: “El navegador del agente: Quiere pulsar “Eliminar” en mail.example.com”.
- Con `--mode full` (o `-y`) el agente no pregunta nada.
- `--timeout 300` detiene el turno después de 300 segundos.
- `--json` imprime un objeto al final: `key`, `url`, `status`, `reply`, `model`, `costUsd` (con el de sus subagentes), `tokens`, `durationMs`, `turns`, `children` y `error` cuando falló. Cada elemento de children es un subagente de Hydor, con su `title`, `label`, `tier`, `costUsd` y `status`.
- `--stream-json` imprime una línea por cada cambio a medida que ocurre (`item`, `live`, `note`) y después ese objeto como última línea.

Termina con un código de salida que un script puede comprobar:

| Código | Qué ocurrió |
| --- | --- |
| 0 | Terminado |
| 1 | La sesión falló (un error, o el límite de uso del plan, que se indica por su nombre), o Hydor la rechazó |
| 2 | El comando no se usó correctamente |
| 3 | Necesita una respuesta tuya |
| 124 | Tardó más que `--timeout` |
| 130 | Pulsaste Ctrl+C (primero se detuvo el turno) |

## Todo lo que hace la app, desde la terminal

Cada parte de la app tiene su propio comando, con verbos para lo que hace su página. Si omites el verbo, muestra la lista: `hydor projects` es `hydor projects list`. `hydor help` los muestra agrupados como abajo, y Tab completa los verbos, las opciones y lo que reciben.

Cómo funcionan todos:

| | |
| --- | --- |
| **Nombrar cosas** | Siempre que un comando recibe un elemento (una sesión, un proyecto, un agente, una habilidad…), indica su id o el comienzo de este, o su nombre o título (en mayúsculas o minúsculas, cuando solo coincide uno). Si hay dos o más coincidencias, muestra hasta cinco. En una terminal, si omites el nombre, el comando ofrece una lista para elegir. |
| **Cambiar cosas** | Los campos son opciones (`--description`, `--name`). Un texto largo puede venir de `--file <path>`, de lo que envíes por una canalización con `-` o, en una terminal sin ninguna de las dos, de tu editor (`$VISUAL`, `$EDITOR`) abierto con el texto actual: si lo guardas sin cambios, no cambia nada. |
| **Quitar cosas** | Pregunta `Remove “name”? [y/N]`. `-y` (o `--yes`) responde que sí. Sin terminal y sin `-y` se niega, en lugar de adivinar. |
| **`--json`** | Imprime lo que da la API de la app, tal como lo dio, para scripts. |
| **Códigos de salida** | 0 cuando termina, 1 cuando Hydor se negó o falló (dice por qué), 2 cuando el comando no se usó bien (dice qué escribir). |
| **Hydor de otra computadora** | Todos los comandos funcionan con `--server` y `--token`. |
| **Solo una página puede hacerlo** | El comando lo dice y da la dirección de la página. `hydor open … --browser` la abre. |

### Sesiones

| Comando | Qué hace |
| --- | --- |
| `hydor sessions` | Tus últimas sesiones, cada una con una marca: ● trabajando, ● te necesita, ✓ terminada, ✗ error. Sus verbos hacen lo que el menú de una sesión (abajo). |
| `hydor inbox` | Lo que espera algo de ti (aprobaciones, preguntas, una clave que pidió un agente, una habilidad por revisar): `list`, y `show` para un elemento, con el lugar donde responderlo. |
| `hydor outbox` | Llamadas retenidas a la espera de tu visto bueno (las herramientas de una cuenta conectada en Preguntar primero): `list`, `show` para una con su entrada, `send` (tal cual, o con `--set NAME=value` para cambiar un campo) y `drop`. |
| `hydor away` | Lo que pasó desde tu última visita, como lo muestra **Mientras estabas fuera** en la página de inicio: lo que espera algo de ti, las sesiones que terminaron o fallaron, lo que se ejecutó solo con su costo y lo que se ejecuta a continuación hoy. `hydor away seen` lo marca todo como visto. |

![La lista que imprime hydor sessions: cada sesión con su clave, título, programa y modelo, carpeta y antigüedad](images/terminal-sessions.webp)

`hydor show 6f1e2a3b` es lo mismo que `hydor sessions show 6f1e2a3b`, y también lo son `send` y `stop`: las formas cortas se mantienen.

Los verbos de `hydor sessions`:

| Verbo | Qué hace |
| --- | --- |
| `search` | Encuentra sesiones por sus palabras. |
| `rename` | Le da un título nuevo a una sesión. |
| `archive`, `unarchive` | Guardan una sesión y la recuperan. Las sesiones de subagentes de Hydor de una sesión se van con ella y vuelven con ella. |
| `pin`, `unpin` | Fijan una sesión arriba de la barra lateral, o la dejan de fijar. |
| `read`, `snooze` | Marcan una sesión como leída, o la posponen. |
| `move` | La mueve a un proyecto (`hydor sessions move 6f1e thesis`), o a `none`. Solo cambia su proyecto: sigue trabajando en su carpeta y sale de su carpeta de la barra lateral, y sus sesiones de subagentes se mueven con ella. |
| `fork` | Ramifica una sesión en una nueva. |
| `goal` | Muestra o dirige el objetivo de una sesión (las opciones están abajo). |
| `share` | Un enlace de solo lectura. |
| `changes` | Los archivos que cambió. |
| `commands` | Los comandos que ejecutó. |
| `queue` | Los mensajes en espera, y `queue clear` y `queue remove`. |
| `show`, `send`, `stop` | Imprimen la conversación, envían un mensaje, detienen el turno. |
| `export` | La conversación como archivo Markdown, `-o -` para imprimirla, o `--library` para un documento en el proyecto de la sesión. |
| `delete` | Pregunta primero, y nombra las sesiones de subagentes que se eliminan junto con la sesión, si tiene alguna. No se pueden recuperar. |

`hydor sessions goal` sin palabras muestra el objetivo: su estado, la ronda, cada comprobación, lo que ha gastado y cualquier pregunta. Con palabras establece uno, y el agente propone las comprobaciones. No empieza nada hasta que pulsas **Inicio**, aquí o en la app, y cada llamada hace una acción:

| Opción | Qué hace |
| --- | --- |
| `--start` | Pulsa **Inicio** en las comprobaciones. |
| `--answer 1,3` | Responde su pregunta por los números mostrados (`--other "a way of your own"` y `--note` la acompañan). |
| `--wait` | Mantiene la pregunta. |
| `--more rounds=8,usd=5,minutes=60` | Le da más. |
| `--rule "…"` | Añade una regla. |
| `--pause`, `--resume`, `--clear` | Lo dirigen. |

```bash
hydor sessions search login          # sessions about login
hydor sessions rename 6f1e "Fix the login bug"
hydor sessions move 6f1e thesis        # put it in the Thesis project (none: out of its project)
hydor sessions fork 6f1e "try it with a cache instead"
hydor sessions export 6f1e -o notes.md  # the conversation as Markdown
hydor sessions goal 6f1e "all tests pass and the PR is open"  # set a goal: the agent proposes the checks
hydor sessions goal 6f1e                  # look: state, round, checks, spending, its question
hydor sessions goal 6f1e --start          # press Start: the rounds begin
hydor sessions goal 6f1e --answer 1,3    # answer its question: ways 1 and 3, in that order
hydor sessions goal 6f1e --more rounds=20,usd=10  # give it more, also at a limit
hydor inbox
hydor away                           # what happened while you were away
```

### Tu trabajo

| Comando | Qué hace |
| --- | --- |
| `hydor projects` | Tus proyectos (verbos abajo). |
| `hydor tasks` | Tus [tareas programadas](/guide/tasks) y el otro trabajo que empieza solo (verbos y formas de empezar abajo). |
| `hydor apps` | Tus [apps](/guide/apps) y las ya preparadas: `list`, `show`, `run`, `runs`, `run-show` (una ejecución) y `remove`. `run` recibe las respuestas del formulario como `field=value`, o JSON con `--input`, e imprime la respuesta y lo que costó. |
| `hydor app` (sin la s) | Crea apps como archivos: `new`, `folder`, `dev`, `try`, `export`, `import`. |
| `hydor files` (también `hydor library`) | Lo que los agentes hicieron para ti y lo que conservaste, como lo muestran los **Archivos** de los proyectos ([páginas, imágenes, videos y sitios](/guide/library)). |
| `hydor experiments` | Ejecuciones de entrenamiento y evaluación: `list` (sin las archivadas, salvo con `--archived`), `show` y `stop`. Iniciar una ejecución es cosa de los agentes y de la página. |

Verbos de `hydor projects`:

| Verbo | Qué hace |
| --- | --- |
| `list`, `show`, `new`, `rename`, `remove` | Ver, crear, renombrar y quitar un proyecto. |
| `edit` | Cambia su descripción, sus pautas, el agente con el que empieza y sus carpetas. |
| `sessions` | Sus sesiones. |
| `files` | Los documentos que lee: `files add` y `files remove`. |

Verbos de `hydor tasks`: `list`, `show`, `new`, `edit`, `pause`, `resume`, `run` (ahora, incluso en pausa), `runs` (las últimas ejecuciones, `--reply` para la última respuesta) y `remove`. `new` indica cuándo se ejecuta:

| Opción | Cuándo empieza la tarea |
| --- | --- |
| `--every 2h` | De forma repetida. |
| `--at 09:00 --days weekdays` | A una hora, los días que indiques. |
| `--cron`, `--once` | Con una línea cron, o una sola vez. |
| `--webhook` | Cuando algo llama a su dirección. |
| `--watch-feed`, `--watch-page`, `--watch-folder` | Cuando cambia un feed, una página o una carpeta. |
| `--watch-account` con `--tool` | Con elementos nuevos en una app conectada. |
| `--before 30m` | Un tiempo antes de cada evento de un calendario. |

Vigilar un comando o una dirección JSON se hace en la página. Las actualizaciones de una tarjeta de un tablero aparecen como las del tablero (“Shop · Sales by day: refresh”): `pause`, `resume` y `run` funcionan con ellas, y `show` dice dónde cambiarlas, en el tablero.

Verbos de `hydor files`:

| Verbo | Qué hace |
| --- | --- |
| `list` | Lo que hay (`--kind`, `--project`). |
| `search`, `show` | Encuentran un elemento; muestran el texto de un documento, las tarjetas de un tablero, o qué es el elemento. |
| `export` | Lo guarda como `--to pdf`, `docx`, `pptx`…, con `-o file`. |
| `open` | La dirección de su editor. |
| `remove` | Lo quita. |
| `refreshes` | Qué se actualiza en tus tableros, cuándo y cuánto cuesta. |
| `refresh` | Actualiza ahora una tarjeta de un tablero, o todas. |

```bash
hydor projects new Thesis
hydor projects edit thesis --file guidelines.md
hydor tasks new --at 09:00 --days weekdays "Summarise my unread email"
hydor apps run trip-planner destination=Lisbon days=5
hydor files export "Q3 report" --to pdf -o q3.pdf
```

### Agentes y modelos

| Comando | Qué hace |
| --- | --- |
| `hydor models` | Los modelos que ofrece cada programa (los de Grok Build y Antigravity CLI una vez configurados). |
| `hydor tiers` | Qué modelo significa cada [nivel](/guide/agents-models#tiers-a-model-for-each-kind-of-job) (abajo). |
| `hydor usage` | El uso y los límites de cada cuenta, y cuándo se restablecen. El de Antigravity CLI se lee cuando lo ejecutas en una terminal; un script recibe la última lectura. |
| `hydor agents` | [Tus agentes](/guide/agents): `list`, `show`, `new`, `edit`, `results`, `export`, `install` y `remove` (los integrados se pueden copiar, no cambiar). |
| `hydor accounts` | Las cuentas de Claude Code, Codex y Grok Build (y la de Antigravity CLI), la propia del programa y las que añadiste, todas iguales (abajo). |

`hydor tiers set claude best opus --effort high` establece el modelo de un nivel, y `hydor tiers reset` los restablece. `hydor tiers team off` y `hydor tiers hard off` desactivan **Liderar con subagentes** y **Máximo para problemas difíciles**, y `on` los vuelve a activar.

**Agentes**: el destino de los resultados de un agente es `--results-to` en `new` y `edit`, una vez por cada lugar:

| Valor | Adónde van los resultados |
| --- | --- |
| `library` | La misma página, actualizada. |
| `library:new` | Una página nueva cada vez. |
| `sheet` | Una fila en una hoja de cálculo propia. |
| `sheet:<spreadsheet>#<tab>` | Una fila en esa hoja de cálculo y pestaña. |
| `email:<addresses>` | Un correo. |
| `notify` | Una notificación. |
| `file:<path>` | Un archivo. |
| `webhook:<url>` | Una dirección web. |
| `none` | A ninguna parte. |

- Sus campos de salida se establecen en su página (`hydor open agents`). `results` lista lo que devolvió, una fila por cada resultado.
- `export` guarda uno como archivo `.hydor-agent` (`-o` para ponerle nombre) y dice qué se dejó fuera.
- `install <file>` dice lo que trae y necesita un archivo, luego pregunta, y lo instala junto al tuyo del mismo nombre salvo que uses `--replace`. `--schedules` añade las programaciones que sugiere, en pausa. Consulta [Compartir un agente como archivo](/guide/agents#share-an-agent-as-a-file).

**Cuentas**:

| Verbo | Qué hace |
| --- | --- |
| `list` | Las cuentas. |
| `show` | Una cuenta: quién ha iniciado sesión y el plan, si las sesiones nuevas empiezan con ella, su uso y límites, si hay una clave de API guardada (nunca la clave) y si una sesión cambia al llegar a un límite. |
| `add <program> <name>` | Otra cuenta, con la sesión iniciada de inmediato. |
| `sign-in`, `sign-out`, `remove` | Inician o cierran sesión en una cuenta, o la quitan. |
| `use <account>` | Elige aquella con la que empiezan las sesiones nuevas. `use claude` elige la propia de Claude Code, y `use automatic [program]` deja que Hydor elija de nuevo, la que tenga más uso disponible. Las sesiones que empieces en la terminal siguen la elección. |

La clave de API para el crédito de API y los cambios al llegar a un límite de uso son opciones de configuración (`accounts.*`).

```bash
hydor agents new Bookkeeper --tools read,edit --tier standard
hydor agents edit bookkeeper --results-to sheet --results-to email:sam@example.com
hydor agents export bookkeeper -o ~/Desktop/bookkeeper.hydor-agent
hydor agents install bookkeeper.hydor-agent --schedules
hydor tiers set claude best opus --effort high
hydor accounts add claude Work
hydor accounts use work
hydor accounts use automatic
```

### Lo que los agentes saben y usan

| Comando | Qué hace |
| --- | --- |
| `hydor memory` | Lo que los agentes recuerdan sobre ti: `list`, `search`, `show`, `add`, `edit`, `forget` (recuperable durante 30 días) y `restore`, y `profile` y `profile edit` para lo que todo agente lee primero. `--scope`, `--project` y `--session` indican de quién son las notas. |
| `hydor guidelines` | `show` y `edit` lo que siguen todos los agentes: para todas las sesiones, para un proyecto (`--project`) o para una sesión (`--session`). |
| `hydor skills` | Las habilidades que usan los agentes: `list`, `show`, `on`, `off`, `add` (desde un `SKILL.md` o una carpeta) y `remove`. `--agent claude` o `--agent codex` es para las habilidades propias de esos programas. |
| `hydor plugins` | Complementos con habilidades y herramientas: `list`, `show`, `on`, `off`, `add` (integrado, una dirección de Git, un .zip o una carpeta) y `remove`. Crear un plugin propio se explica en su página (`hydor open plugins`). |
| `hydor mcp` | Servidores de herramientas (MCP) para Claude Code y Codex: `list`, `show`, `status` (inicia cada uno y dice cuáles funcionan), `add`, `edit` y `remove`. `show` da el programa, el alcance, el comando o la dirección de un servidor, los nombres de sus variables de entorno y encabezados con sus valores ocultos, si está activado o desactivado y, con `--tools`, cuántas herramientas tiene. |
| `hydor connections` | Las [apps conectadas](/guide/connections) (Notion, GitHub, Gmail…): `list`, `show`, `services` (lo que se puede conectar), `connect <service>` y `disconnect`. `connect` recibe una clave escrita de forma oculta, o un inicio de sesión en tu navegador que el comando espera. Qué herramientas de una conexión están activadas se ve en su página. |
| `hydor keys` | La [bóveda](/guide/connections): `list` los nombres de tus claves y adónde puede ir cada una, `set <NAME>` y `remove <NAME>`. |

El valor de una clave se pide con lo que escribes oculto, o se lee de lo que envíes por una canalización; nunca se escribe como opción (tu shell lo guardaría) y nunca se imprime.

```bash
hydor memory add I prefer short answers
hydor memory forget 42
hydor skills off research
hydor mcp add github --env GITHUB_TOKEN -- npx -y gh-mcp
hydor keys set GITHUB_TOKEN --domain github.com
hydor guidelines edit --project thesis
hydor connections connect notion --browser
```

### Configuración

`hydor settings` llega a todas las opciones de [Configuración](/settings), en sus tres grupos (**App**, **Agentes**, **Capacidades**) y sus secciones. Cada opción tiene un id, como `general.resume-after-usage-limits`: su sección y luego sus palabras. Puedes nombrar una por ese id, por su sección y el comienzo de sus palabras (`general.resume`), o solo por sus palabras cuando solo coincide una; Tab las completa.

En una terminal, `hydor settings` solo abre un explorador: elige una sección y luego una opción.

![El explorador de configuración que abre hydor settings, en la sección App → General: cada opción con su valor, y las teclas al final](images/terminal-settings.webp)

- **↑** y **↓** y escribir las encuentran.
- **Enter** abre una sección o cambia una opción: un interruptor se activa o desactiva, una opción de elección ofrece sus valores, un número o un texto se escribe, un botón pregunta primero.
- **Esc** vuelve atrás.

Con canalización, lista todas las opciones. Para scripts y cambios rápidos:

| Comando | Qué hace |
| --- | --- |
| `hydor settings list [section]` | Todas las opciones con su valor, o las de una sección. |
| `hydor settings get <option>` | El valor de una opción y lo que admite. |
| `hydor settings set <option> <value>` | La cambia: un interruptor admite `on` u `off`, una elección uno de sus valores, un número un entero, una lista sus elementos separados por comas (`none` la vacía). Una clave o un token se piden de forma oculta, o se leen de lo que envíes por una canalización. Un texto largo viene de `--file` o de tu editor. |
| `hydor settings run <option>` | Pulsa un botón de la página (**Enviar una prueba**, **Comprobar ahora**…), después de preguntar cuando quita o descarga algo. |
| `hydor settings open [section]` | La dirección de una sección o una opción en la app. |

```bash
hydor settings list memory
hydor settings get general.resume-after-usage-limits
hydor settings set general.resume-after-usage-limits on
hydor settings set search.providers duckduckgo,naget
hydor settings run notifications.send-a-test
```

Lo que la app guarda en cada navegador (el tema, el idioma, el sonido de las notificaciones) no se puede cambiar desde aquí: una opción así lo dice y da la dirección de la página. Una opción que solo la página puede cambiar hace lo mismo. Las dos opciones del dispositivo que pertenecen a una terminal, **Enviar mientras un agente trabaja** y **Sugerencias en la terminal**, son propias del chat, y `hydor settings set` las cambia.

### Encontrar, guiar, abrir y api

| Comando | Qué hace |
| --- | --- |
| `hydor find rate limit` | Busca todo lo que busca el cuadro de búsqueda (**Ctrl+K**): páginas, configuración y sus opciones, sesiones, memoria, habilidades… `--in settings` busca solo ahí, `--urls` muestra debajo de cada resultado su dirección, y `--open 2` abre el segundo en tu navegador. |
| `hydor guide` | Lista los temas de la guía. `hydor guide projects` lee uno en la terminal, y `hydor guide projects "what a project is"` una sección de él. `--sections` lista las secciones de un tema. |
| `hydor open` | Imprime la dirección de la app. `hydor open published`, `hydor open settings memory`, `hydor open project thesis`, `hydor open guide projects` o `hydor open 6f1e2a3b` (una sesión) imprimen la de esa página. `--browser` la abre también en tu navegador. |
| `hydor api GET /api/projects` | Llama a cualquier endpoint de la API de la app e imprime su JSON (`hydor api POST /api/projects -d '{"name":"Thesis"}'`; el cuerpo puede venir de `@file` o de `-`). Los endpoints están en el [tema de la API](/guide/api). |

`hydor open` es la forma de llegar a lo que solo hace una página: los editores de diapositivas, hojas de cálculo, imágenes y diagramas, una firma, los colores de un tema, el inicio de sesión en un servicio.

### Dentro del chat

`/hydor <command>` ejecuta cualquiera de los comandos anteriores sin salir de la conversación: `/hydor sessions`, `/hydor memory search docker`, `/hydor settings get general.resume-after-usage-limits`. Está en el menú `/` y en la parte **Also** de `/help`.

- Después de `/hydor `, su menú lista las áreas, luego sus verbos, luego lo que recibe cada uno (tus proyectos, sesiones, opciones de configuración, carpetas… como los completa Tab en un shell) y sus opciones cuando escribes un `-`.
- Lo que imprime el comando aparece sobre la línea de entrada, y un uso incorrecto o una respuesta que Hydor rechaza se muestra en rojo; el chat sigue.
- El comando pregunta como lo hace en un shell, pero en el chat:
  - Una pregunta (una eliminación) abre un selector cuya primera fila es **No**.
  - Una clave o un token se escribe en la línea de entrada, se muestra como puntos y nunca se guarda en tu historial.
  - A un editor que necesite se le entrega la terminal, como hace `!`.
- En el chat no hay entrada canalizada, así que da un texto largo con `--file <path>` (u omítelo para escribirlo en el editor).
- Un comando que tiene su propio comando con barra (`models` tiene `/model`, `tiers` tiene `/tiers`, `usage` tiene `/usage`) o que es para un shell (`run`, `serve`) lo dice, y también cuál usar.

## Cuidar de este Hydor

- `hydor status` indica si Hydor está en ejecución, su versión y dirección, dónde están sus datos, si funciona como servicio y qué sesiones están trabajando o te necesitan (con las mismas marcas que `hydor sessions`).
- `hydor serve` ejecuta Hydor aquí, en primer plano, hasta que pulses Ctrl+C.
- `hydor service install` lo mantiene en ejecución como servicio en segundo plano, `hydor update` descarga el código más reciente, lo compila y lo reinicia, y `hydor set-password`, `hydor setup-token` y `hydor access-token` hacen lo que indican sus nombres. En la app para Mac, `hydor update`, `hydor service install` y `hydor serve` avisan de que la app se encarga de eso por sí misma.
- `hydor open` muestra la dirección de la app; con `--browser` la abre.
- `hydor machines phone` indica si Tailscale está instalado y con la sesión iniciada aquí, y la dirección en la que se sirve la app en tu tailnet, con un código QR para la cámara de tu teléfono.
  - `hydor machines phone serve` publica la app para tus propios dispositivos (usa `--port 8443` cuando haya otra cosa en la dirección habitual) y `hydor machines phone stop` la deja de publicar, igual que [Configuración → App → Usar en tu teléfono](/settings?s=phone).

## Usar el Hydor de otra computadora

Crea un token de acceso en esa computadora (en su [Configuración → App → Máquinas](/settings?s=machines&find=Access%20from%20other%20machines) → **Nuevo token**, o con `hydor access-token "my laptop"` allí) y luego indícalo junto con su dirección:

```bash
hydor --server https://hydor.example.com --token acm_… sessions
```

o define `HYDOR_URL` y `HYDOR_TOKEN` una sola vez.

- Las carpetas son las de esa computadora: una sesión empieza en su carpeta predeterminada, a menos que indiques `--cwd` con una carpeta de allí (una dirección de esta misma computadora, como `http://localhost:8790`, conserva la carpeta en la que estás).
- Los comandos con `!` solo funcionan con el Hydor de esta computadora.
- En esta computadora, el comando crea un token propio la primera vez, que [Configuración → App → Máquinas](/settings?s=machines&find=Access%20from%20other%20machines) muestra como “This computer's command line”.

Para que este Hydor muestre las sesiones y las páginas de otra computadora, agrégala como máquina:

- `hydor machines` muestra las máquinas que usa este Hydor y si responden.
- `hydor machines add Lab --url https://lab.example.com` agrega una. Indica `--ssh <host>` en lugar de `--url` para conectarte mediante SSH; su token de acceso se escribe oculto, o se toma de `--file -`.
- `hydor machines remove lab` deja de usarla.

## Colores y canalizaciones

Los colores están activados en una terminal (color real donde está disponible) y desactivados cuando la salida va a un archivo o a otro programa, y también con `NO_COLOR` definido o con `--no-color`; `FORCE_COLOR` los activa.

- Cuando lo que escribes llega por una canalización (`echo "…" | hydor`), funciona como `hydor run`.
- Cuando solo la salida va por una canalización, la conversación se imprime sin colores ni líneas cambiantes, y cada línea que escribes se envía.
- Las listas como `hydor sessions` imprimen entonces las mismas columnas, sin colores y sin recortar lo que es largo, para que los scripts puedan leerlas.
- En una terminal estrecha, una lista omite columnas enteras (primero una descripción, luego otras como una dirección o una antigüedad) en lugar de recortar los nombres y los títulos.

Donde no se pueden mostrar los símbolos (la consola de Linux, una configuración regional que no es UTF-8 y la antigua consola de Windows), el comando dibuja con caracteres simples: `+-|` para el recuadro, `>` para el indicador, `*`, `+` y `x` para las marcas, y HYDOR para el logotipo.

Las rutas largas se acortan en el cuadro de bienvenida y la rama de Git sigue visible; el cuadro también cabe al usar símbolos ASCII simples.

- `HYDOR_ASCII=1` lo activa en cualquier lugar y `HYDOR_ASCII=0` lo desactiva.
- Lo que va a un archivo o a otro programa conserva sus símbolos, salvo que se defina `HYDOR_ASCII=1`.

Los comandos de agentes y terminal no heredan `DATA_DIR`, `HYDOR_APPS_DIR`, `HOST` ni `PORT` del servidor. Así, los comandos del proyecto no reciben su carpeta de datos ni su dirección de escucha. Las ubicaciones de tus perfiles siguen disponibles; `HYDOR_DATA_DIR` y `HYDOR_SERVER_PORT` siguen dirigiendo `hydor` al backend de tu sesión.

## Pregunta a un agente

- "¿Por qué mi comando del proyecto no hereda PORT o DATA_DIR del servidor?"

- “¿Cómo hablo con un agente desde mi terminal?”
- “Activa el autocompletado con Tab del comando hydor en mi shell.”
- “Dame un script que ejecute una revisión de mis cambios preparados con hydor run y que haga fallar el commit si encuentra un error.”
- “¿Qué significa el código de salida 3 de hydor run?”
- “El navegador del agente quiere pulsar Enviar en un sitio: ¿qué pulso en la terminal?”
- “Mi hydor run se detuvo porque el navegador del agente espera un inicio de sesión: ¿cómo continúo?”
- “Configura el comando hydor de mi laptop para que use el Hydor de esta computadora.”
- “¿Qué comando de hydor muestra mis tareas programadas y cómo desactivo una desde la terminal?”
- “¿Qué comando de hydor guarda la conversación de una sesión como un archivo Markdown?”
- “Haz que la terminal espere a que termine un turno antes de enviar mi mensaje.”
- “Desactiva las sugerencias en gris de la terminal.”
