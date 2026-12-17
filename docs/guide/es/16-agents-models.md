# Agentes, cuentas y modelos

Hydor ejecuta varios agentes de IA: Claude Code, Codex, Custom (el agente propio de la app, para cualquier modelo) y otros agentes que hablan ACP, como Gemini CLI, OpenCode, Qwen Code, Goose, Grok Build o Antigravity CLI (el agente de Google para tu plan de Google AI).

Este tema explica:

- en qué se diferencian los agentes;
- cómo se instalan sus programas y se mantienen actualizados;
- cómo iniciar sesión en ellos, también con más de una cuenta;
- de dónde vienen los modelos de Custom: OpenRouter, Ollama, modelos de Hugging Face que se ejecutan en esta computadora, o cualquier endpoint compatible con OpenAI.

![Elegir el agente en la página de inicio: Claude Code, Codex o Custom](images/agents-models.webp)

## ¿Qué agente debo usar?

Un agente es el programa que hace el trabajo en una sesión: lee tu mensaje, usa herramientas (archivos, comandos, la web) y responde. El modelo es la IA que hay detrás. Todos los agentes de aquí reciben la misma ayuda de la app (búsqueda web, el navegador, la memoria, las habilidades, tus conexiones), pero se diferencian en de dónde vienen sus modelos.

- **Claude Code** (Anthropic). Funciona con tu plan de Claude, o cobra a una cuenta de la API de Anthropic. Sus modelos son los de Anthropic (Opus, Sonnet, Haiku). Tiene sus propios límites de uso, que muestra la [página de Uso](/usage).
- **Codex** (OpenAI). Funciona con tu plan de ChatGPT. Sus modelos son los de OpenAI. También tiene límites de uso, que se muestran en la página de Uso. Codex viene incluido con la app.
- **Custom**, el agente propio de la app. Ejecuta los modelos de tus planes de Claude, ChatGPT y Grok (mediante el inicio de sesión de Claude Code, Codex y Grok Build), y cualquier modelo que añadas en [Configuración → Agentes → Modelos](/settings?s=models):
  - modelos a través de OpenRouter;
  - modelos en esta computadora (con Ollama o vLLM);
  - cualquier endpoint compatible con OpenAI.

  Úsalo para modelos abiertos, modelos más baratos o modelos que nunca salen de tu computadora. Consulta [Custom, el agente propio de la app](/guide/custom).
- **Agentes que hablan ACP**: Gemini CLI, OpenCode, Qwen Code, Goose, Kimi CLI, Auggie, Grok Build (el agente de programación de xAI, con sus modelos Grok), Antigravity CLI (el agente de programación de Google, con tu plan de Google AI) y otros, o un comando propio.
  - ACP (Agent Client Protocol) es una forma común de que una app hable con un programa de agente.
  - Cada uno inicia sesión una sola vez y usa sus propios modelos. La mayoría inicia sesión en su propio programa. Grok Build y Antigravity CLI inician sesión en [Configuración → Agentes → Cuentas](/settings?s=accounts), donde aparecen desde el principio: **Iniciar sesión** los configura.
  - Desde el 18 de junio de 2026, Gemini CLI ya no atiende a Google AI Pro y Ultra (ni a Gemini Code Assist para particulares): para esos planes, el agente de terminal de Google es Antigravity CLI (consulta [Antigravity CLI](#antigravity-cli)). Gemini CLI sigue disponible para una clave de la API de Gemini o una licencia de Gemini Code Assist Standard o Enterprise.

Qué puede hacer cada uno en la app:

| Qué | Qué agentes |
| --- | --- |
| Objetivos (la app mantiene al agente trabajando, ronda tras ronda, hasta que se cumplen las comprobaciones que acordaste; consulta [Objetivos](/guide/goals)) | Todos los agentes: Claude Code, Codex, Custom y los demás agentes ACP |
| Forks (una copia de la sesión a partir de una respuesta anterior) | Claude Code, Codex y Custom. Los demás agentes ACP no |
| **Continuar en…** (pasar la conversación a otro agente), directamente desde el selector de **Modelo** de la sesión o desde su menú (⋯) | De cualquier agente a cualquier otro: Claude Code, Codex, Custom, Antigravity CLI, Grok Build u otro agente añadido |
| Esfuerzo (cuánto piensa el modelo) | Claude Code, Codex, Grok Build y Antigravity CLI, y cualquier otro agente ACP cuyos modelos lo ofrezcan |
| Más de una cuenta, y cambio de cuenta al llegar a un límite | Claude Code, Codex y Grok Build |
| Límites de uso del plan que se muestran en la página de Uso | Esos tres, y Antigravity CLI, cuyos límites se leen cuando miras |
| Niveles, **Automático** y un agente principal que dirige subagentes en niveles más económicos (consulta [Niveles: un modelo para cada tipo de trabajo](#tiers-a-model-for-each-kind-of-job)) | Claude Code, Codex, Custom, Grok Build y Antigravity CLI. Una sesión de otro agente ACP conserva su propio modelo |
| Restablecimiento de límites y crédito de la API al llegar a un límite | Solo Claude Code y Codex |

Dos puntos más:

- Un `/goal` escrito en un chat de Claude Code o Codex es el objetivo propio de ese programa, más sencillo.
- Antigravity CLI tiene un solo inicio de sesión, y se ejecuta solo en sesiones que tú empiezas y como subagente: consulta [Antigravity CLI](#antigravity-cli).

## Elegir el agente y el modelo de una nueva sesión

En la página de inicio (`/`), eliges el programa en **Opciones** y el modelo directamente en el cuadro de mensaje.

1. Abre **Opciones → Se ejecuta en**. La lista muestra:
   - **Claude Code** («Anthropic · plan de Claude o clave de API»);
   - **Codex** («OpenAI · plan de ChatGPT o clave de API»);
   - **Custom** («Cualquier modelo: OpenRouter, Ollama, vLLM»);
   - cada agente que añadiste en Configuración → Más agentes («Agente ACP · » y su comando; Grok Build dice «xAI · plan de Grok o clave de API» y Antigravity CLI «Google · plan de AI (Gemini)»).

   Al final, **Vincular una suscripción** abre Configuración → Cuentas, **Modelos para Custom** abre Configuración → Modelos y **Añadir o administrar agentes** abre Configuración → Más agentes.

![El menú Se ejecuta en de la página de inicio: Claude Code, Codex y Custom, dónde se ejecuta, y Vincular una suscripción, Modelos para Custom y Añadir o administrar agentes al final](images/agents-models-runs-on.webp)

2. Haz clic en **Modelo** y elige uno.
   - **Automático**, arriba y seleccionado al empezar, deja que los niveles elijan: Mejor, y Máximo si el problema resulta demasiado difícil (consulta [Niveles: un modelo para cada tipo de trabajo](#tiers-a-model-for-each-kind-of-job)).
   - Debajo, la lista muestra solo los modelos propios de ese agente. El predeterminado del agente aparece marcado como «predeterminado».
   - Las versiones anteriores de un modelo quedan tras una línea como «2 modelos anteriores»; haz clic en ella para verlas.
   - Cuando hay más de ocho modelos, arriba aparece un cuadro **Buscar modelos**: escribe unas letras y pulsa Intro para elegir la primera coincidencia.
   - Cuando el agente no arrancó como la app lo pidió para sus modelos, el menú lo indica, con las propias palabras del agente sobre el motivo, y **Reintentar** vuelve a pedirlos.
3. En **Opciones** encontrarás **Esfuerzo** (para los agentes y modelos que lo tienen: Predeterminado, Bajo, Medio, Alto, etc.; para Grok Build, consulta [Esfuerzo en Grok Build](#effort-for-grok-build)) y **Permisos** (lo que el agente puede hacer sin preguntarte). Mayús+Tab en el cuadro de mensaje también cambia los permisos.

La página de inicio recuerda lo que elegiste para cada lugar en el que trabajas (cada proyecto, cada carpeta y **Nueva carpeta de tarea**), en todos tus dispositivos: el modelo, el esfuerzo y los permisos de cada programa vuelven tal como los dejaste (consulta [Lo que recuerda la página de inicio](/guide/sessions#what-the-start-page-remembers)).

Un agente ACP distinto de Custom muestra sus opciones de **Modelo** y **Permisos** solo después de su primera sesión: listan lo que el agente ofreció la última vez que se ejecutó. Grok Build y Antigravity CLI son la excepción: sus modelos (con los esfuerzos que admite cada uno) y sus modos de permisos aparecen en cuanto se configuran, porque la app pide los modelos a sus programas y conoce los modos.

Con **Opciones** → **Confidencial** activado, **Se ejecuta en** es **Custom** y **Modelo** lista solo los modelos de esta computadora o de tu red privada, con el mejor de ellos elegido primero: consulta [Mantener confidencial una sesión](/guide/sessions#keep-a-session-confidential).

En un teléfono, cada uno de estos menús se abre como una hoja desde la parte inferior de la pantalla.

## Cambiar de modelo en medio de una sesión

En una sesión, el modelo, el esfuerzo y los permisos están bajo el cuadro de mensaje. Forman un solo chip que se lee como «Opus 5.5 · Alto · Planificar»: haz clic en él para ver **Modelo**, **Esfuerzo** y **Permisos**.

Elige otro modelo y la sesión continúa con él:

- Claude Code cambia al instante.
- Codex usa el nuevo modelo a partir de su siguiente turno.
- Custom lo usa a partir de su siguiente paso, incluso en medio de un turno.
- Otro agente ACP cambia si ofrece varios modelos para elegir.

El **Esfuerzo** de la sesión funciona igual. Elige uno y el agente en ejecución lo usa a partir de su siguiente turno. Si el modelo al que cambias no admite el esfuerzo que tenías, el selector muestra el predeterminado de ese modelo, y el modelo se ejecuta con él.

El menú de modelos empieza con los modelos del agente de la propia sesión, los de todas sus cuentas con sesión iniciada juntos, ya que un plan puede tener un modelo que otro no tiene. El de una sesión confidencial lista solo los que están en esta computadora o en tu red privada.

En cualquier otra sesión (excepto una solo de navegador), las pestañas en la parte superior del menú **Modelo**, y su cuadro **Buscar modelos**, te permiten elegir también un modelo de otro programa:

- Las pestañas son **Claude Code**, **Codex**, **Custom**, **Antigravity CLI**, **Grok Build** o cualquier otro agente añadido, igual que el menú (⋯) de la sesión → **Continuar en**.
- Claude Code y Codex aparecen solo cuando has iniciado sesión en ellos.
- Elegir un modelo de otro programa prepara un traspaso: tu siguiente mensaje continúa en ese programa en la misma sesión, con la conversación aún visible.

Una sesión detenida se retoma con el último modelo que usó, a menos que elijas otro antes de enviar.

## Esfuerzo en Grok Build

Los modelos de Grok admiten un esfuerzo de razonamiento, la misma opción que te dan Claude Code y Codex:

- Grok 4.6 (y los modelos más nuevos que ofrezcan lo mismo): **xhigh**, **alto**, **medio** o **bajo**. **Alto** es el predeterminado.
- Grok 4.5: **alto**, **medio** o **bajo**.

En la página de inicio, elige **Grok Build** en **Opciones → Se ejecuta en**, luego **Opciones** → **Esfuerzo**: lista los esfuerzos del modelo que elegiste, con **Predeterminado**. Aparecen en cuanto se añade Grok Build, incluso antes de su primera sesión.

Una sesión de Grok Build en ejecución cambia su esfuerzo en su propio selector de **Esfuerzo** (el chip bajo el cuadro de mensaje), y una ejecución de una [app](/guide/apps) también admite uno. Cuando cambias una sesión a un modelo que no admite el esfuerzo que tenías (xhigh en Grok 4.5), el selector muestra el predeterminado de ese modelo, y con ese se ejecuta el modelo.

No es solo para Grok: cualquier otro agente que hable ACP y cuyos modelos ofrezcan esfuerzos recibe la misma opción de **Esfuerzo**.

## Niveles: un modelo para cada tipo de trabajo

Los agentes eligen los modelos por nivel en lugar de por nombre:

- **Rápido**: trabajos pequeños y muy claros cuyo resultado se puede comprobar.
- **Estándar**: tareas claras de tamaño medio.
- **Mejor**: el agente principal de una sesión, que planifica, dirige a los subagentes y revisa su trabajo.
- **Máximo**: los problemas más difíciles.

La mayor parte de un trabajo son partes claras que un modelo más económico hace bien, así que una sesión cuesta menos de esta manera sin que el resultado empeore: el modelo más potente sigue planificando el trabajo y revisándolo.

En la página de inicio, **Modelo** se abre en **Automático**: la sesión empieza en Mejor (el mismo **Automático** inicia las sesiones de una [tarea programada](/guide/tasks#model-effort-permissions-and-other-options), y una [app](/guide/apps) puede pensar con un nivel en lugar de con un modelo por nombre).

- Su agente principal reparte las partes claras entre subagentes en Estándar y Rápido.
- Puede pasar a Máximo por sí mismo cuando un problema resulta más difícil de lo que Mejor puede manejar (una corrección que ha fallado dos veces, una causa que no encuentra, una demostración). Una línea en la conversación lo indica, con el motivo.
- Una solicitud no se envía a Máximo solo por cómo está redactada: Mejor resuelve la mayoría de lo que parece difícil, y por menos.

Si eliges un modelo por nombre, la sesión piensa con ese; sus subagentes siguen usando niveles. Un agente tuyo puede pensar con un solo nivel (consulta [Con qué piensa un agente: niveles](/guide/agents#what-an-agent-thinks-with-tiers)).

[Configuración → Agentes → Modelos → Niveles](/settings?s=models&find=Tiers) indica qué significa cada nivel para cada programa:

- Una fila por cada nivel, y un interruptor junto al título del grupo para elegir el programa: **Claude Code**, **Codex** o **Custom**, y **Grok Build** y **Antigravity CLI** cuando estén entre tus agentes. Con más de tres, el interruptor ocupa solo la primera línea del grupo.
- En cada fila, un modelo y, en todos los programas salvo Custom, un esfuerzo. El (i) de un nivel da más información.
- Un Claude Code o un Codex en el que no has iniciado sesión aparece atenuado en el interruptor, con una fila que indica que está **Sin configurar** y un botón **Configuración**.
  - La sección se abre en el primer programa que puedes usar.
  - Los niveles guardados para el programa en el que no has iniciado sesión se mantienen tal cual, para cuando inicies sesión.
- Un nivel que no tocas sigue el modelo más reciente de ese tipo de su programa.
- **Volver a los valores predeterminados**, en el menú **⋯** junto al título, los restablece, incluidas las elecciones de Custom.

![Configuración, Modelos, Niveles: una fila por cada nivel con su modelo y esfuerzo, un interruptor para elegir el programa y los dos interruptores de Niveles en las sesiones](images/agents-models-tiers.webp)

Al principio, los niveles de cada programa son:

| Programa | Rápido | Estándar | Mejor | Máximo |
| --- | --- | --- | --- | --- |
| Claude Code | Haiku | Sonnet | Opus | El Fable más reciente |
| Codex | Luna | Terra | Sol | Astra |
| Grok Build | El Grok más reciente, esfuerzo bajo | El Grok más reciente, esfuerzo medio | El Grok más reciente, esfuerzo alto | El Grok más reciente, esfuerzo xhigh |
| Antigravity CLI | Gemini 4 Hydrogen, bajo | Gemini 4 Neon, medio | Gemini 4 Neon, alto | Gemini 4 Carbon, alto |

Lo que la tabla no recoge:

- **Codex**: en un plan que no incluye alguno de ellos, el más cercano que ofrezca, con más esfuerzo para el nivel superior cuando dos comparten un modelo.
- **Grok Build**: los esfuerzos llegan hasta donde los admite el modelo. Un modelo mini, si el plan lo tiene, es Rápido. Uno llamado Fast nunca se elige, ya que es el mismo modelo al doble de precio.
- **Antigravity CLI**: en un plan que no incluye alguno de ellos, el más cercano que ofrezca, con más esfuerzo para el nivel superior cuando dos comparten un modelo, y con Hydrogen solo, los cuatro con más esfuerzo cada uno.
- **Custom**: sus niveles se rellenan solos, como explica el siguiente apartado.

### Niveles de Custom

Un nivel de Custom que no tocas toma el modelo más reciente de su tipo entre los modelos que tiene Custom. Busca en este orden y se detiene en el primero que tenga alguno:

1. Tu plan de Claude: Haiku para Rápido, Sonnet para Estándar, Opus para Mejor y el Fable más reciente para Máximo.
2. Tu plan de ChatGPT: Luna, Terra, Sol y Astra.
3. Los modelos de tu plan de Grok: su Grok más reciente y uno mini para Rápido cuando lo hay.
4. Los modelos que añadiste que no están en esta computadora (OpenRouter, un endpoint) cuyos nombres indican una de esas familias.

```mermaid
flowchart TD
  A[Un nivel de Custom que no tocaste] --> B{¿Sesión iniciada en el plan de Claude?}
  B -- Sí --> B1[Haiku, Sonnet, Opus y el Fable más reciente]
  B -- No --> C{¿Sesión iniciada en el plan de ChatGPT?}
  C -- Sí --> C1[Luna, Terra, Sol y Astra]
  C -- No --> D{¿Plan de Grok vinculado?}
  D -- Sí --> D1[Su Grok más reciente y uno mini para Rápido]
  D -- No --> E{¿Un modelo añadido en la nube cuyo nombre indica una familia?}
  E -- Sí --> E1[El más reciente de ese tipo]
  E -- No --> F[El nivel queda vacío hasta que elijas]
```

- Un modelo de esta computadora nunca se elige por ti, porque su nombre no indica lo potente que es.
- Un modelo pequeño (Haiku, Luna) nunca pasa a ser Mejor.
- Con solo modelos pequeños o locales, los niveles quedan vacíos hasta que elijas, y una sesión de Custom conserva entonces el modelo que eligió.
- Cuando Mejor nombra un modelo, la página de inicio ofrece **Automático** para Custom, y sus sesiones lideran con subagentes (subagentes de Hydor, como en todas las sesiones).
- En la pestaña **Custom** puedes nombrar cualquiera de sus modelos para un nivel (consulta [De dónde salen los modelos de Custom](#where-customs-models-come-from)).

### Niveles en las sesiones

Dos interruptores del grupo **Niveles en las sesiones**, bajo los niveles, indican cómo los usan las sesiones:

- **Liderar con subagentes** (activado al principio): al agente principal de una sesión se le indica que planifique, reparta las partes claras entre subagentes de niveles más económicos y revise su trabajo, y un subagente solicitado sin nivel recibe Estándar. Desactivado, los agentes trabajan solos salvo que decidan otra cosa, y la página de inicio y el formulario de tareas no tienen Automático.
- **Máximo para problemas difíciles** (activado al principio): un agente principal en Automático puede pasar a Máximo por sí mismo cuando un problema resulta demasiado difícil para Mejor. Desactivado, las sesiones en Automático se quedan en Mejor.

## Los programas de agentes se instalan y se actualizan solos

Claude Code, Codex, Gemini CLI, Grok Build y los demás son programas de esta computadora. No tienes que instalarlos a mano. Antigravity CLI viene del instalador propio de Google, que se ejecuta al iniciar sesión en él (consulta [Antigravity CLI](#antigravity-cli)). Se actualiza solo.

Abre [Configuración → Agentes → Cuentas](/settings?s=accounts&find=Agent%20programs) y mira el grupo **Programas de agentes**. Enumera Claude Code, Codex, Gemini CLI, OpenCode, Qwen Code, Auggie, Grok Build y los agentes que necesitan un adaptador ACP, cada uno con la versión que ejecutan las sesiones y su procedencia:

- **instalación propia**: lo instalaste tú (en el caso de Grok Build, también con el instalador propio de xAI, que lo coloca en `~/.grok/bin`).
- **instalado por la app**: la app lo instaló en su propia carpeta.
- **viene con la app**: Codex se incluye con la app.
- **No está aquí: se instala solo la primera vez que se usa**: falta. Haz clic en **Instalar** para obtenerlo ahora.

![Configuración, Cuentas, Programas de agentes: cada programa con su versión y su procedencia, y debajo Actualizar automáticamente con Comprobar ahora](images/agents-models-programs.webp)

Una fila también indica «… is out» cuando hay una versión más reciente. La fila de Codex añade «yours in the terminal: …» cuando tienes además un Codex propio: las sesiones ejecutan el de la app y una terminal ejecuta el tuyo.

Un programa que falta también se instala solo la primera vez que hace falta:

- Claude Code, cuando inicias sesión en él o empiezas una sesión de Claude Code.
- Un agente ACP, cuando lo añades en Configuración → Agentes → Más agentes o empiezas una sesión con él.
- Grok Build, cuando pulsas **Iniciar sesión** para él.

La app los instala con npm en su propia carpeta, así que no necesitas derechos de administrador.

Goose, Kimi CLI y algunos otros agentes no están en esta lista: instálalos tú (Configuración → Agentes → Más agentes muestra dónde conseguirlos). Antigravity CLI tampoco está: **Iniciar sesión** en Cuentas lo instala. Un agente que necesita un adaptador ACP se instala en dos partes, el adaptador y el agente en sí; la lista muestra una sola fila para ambos.

## Mantén al día los programas de agentes

Con [**Actualizar automáticamente**](/settings?s=accounts&find=Update%20automatically) activado, la última fila de **Programas de agentes** (está activado a menos que lo desactives), la app lleva cada programa de agentes a su versión más reciente una vez al día. La primera vez ocurre unos diez minutos después de que la app arranque.

Cómo se actualiza cada programa:

- Las copias que instaló la app se actualizan con npm, en su propia carpeta. Codex cambia a una copia más reciente que la que venía con la app.
- Tus propias instalaciones se actualizan con su propio actualizador:
  - `claude update` para Claude Code;
  - `codex update` para Codex (el que ejecuta tu terminal);
  - `opencode upgrade` para OpenCode;
  - `grok update` para Grok Build.
- Gemini CLI, Qwen Code, Auggie, Grok Build o un agente con adaptador ACP que instalaste con `npm install -g` se actualizan con npm, cuando tu usuario puede escribir en esa carpeta. Todo lo que se instaló de otra manera queda para que lo actualices del mismo modo en que lo instalaste.
- Claude Code sigue su propia línea de versiones: la estable cuando su configuración dice `"autoUpdatesChannel": "stable"`, y si no, la más reciente.
- Si desactivaste las actualizaciones propias de Claude Code con `DISABLE_AUTOUPDATER=1` (la imagen de Docker lo hace), la app tampoco actualiza por sí sola tu Claude Code. **Actualizar ahora** sí lo hace.

La app conserva una versión nueva solo cuando funciona como la usan las sesiones:

- Claude Code debe responder cuando empieza una sesión y enumerar sus modelos.
- Hydor comprueba la versión del ejecutable de Codex que realmente va a ejecutar y verifica que inicia su servidor de la app y enumera sus modelos.
- Los demás deben arrancar e indicar su versión.

Nada de esto requiere iniciar sesión ni consume tu plan. Cada uno dispone de un minuto para responder, y solo cuenta el tiempo en que la computadora está activa, así que una Mac que se suspende en mitad de la comprobación no gasta el minuto.

Uno que tarda en responder la primera vez (una Mac examina un programa nuevo antes de ejecutarlo por primera vez) se vuelve a iniciar con dos minutos más, y falla solo si tampoco responde entonces.

Una versión que falla se deshace:

- Una copia que instaló la app, o una tuya que actualizó con npm, vuelve a la versión anterior.
- En tu propio Claude Code, las sesiones siguen ejecutando la versión anterior, que el instalador de Claude Code conserva junto a la nueva. El comando `claude` en una terminal se queda en la nueva. La fila indica «… did not work here».
- Una versión que falló no se vuelve a probar sola, pero sí la siguiente, y **Actualizar ahora** la prueba de nuevo.

Bajo esa fila se indica cuándo miró la app por última vez, como «Up to date · checked 2h ago», con **Comprobar ahora** para volver a mirar. Cuando hay versiones más recientes, lo indica, con **Actualizar ahora** para instalarlas todas a la vez (no hay un botón por programa); mientras trabaja, muestra qué programa está actualizando. Las líneas de abajo indican qué cambió la última actualización, como «Claude Code 2.1.308 → 2.1.316», o por qué no se pudo instalar una versión.

Las sesiones que están en marcha siguen con la versión con la que empezaron; las sesiones nuevas usan la nueva. Con **Actualizar automáticamente** desactivado, la app sigue mirando una vez al día y muestra lo que hay disponible, pero no instala nada hasta que hagas clic en **Actualizar ahora**.

## Iniciar sesión en Claude Code, Codex y Grok Build

Claude Code y Codex necesitan que inicies sesión antes de poder funcionar, y también Grok Build y Antigravity CLI: aparecen aquí desde el principio, así que no hace falta añadirlos antes en More agents (consulta [Añadir Gemini CLI, OpenCode y otros agentes ACP](#add-gemini-cli-opencode-and-other-acp-agents)).

Abre [Configuración → Agentes → Cuentas](/settings?s=accounts). En un teléfono, Configuración es una lista de secciones: toca **Cuentas** en Agentes; el título de la parte superior te lleva de vuelta.

![Configuración, Cuentas: Claude Code, Codex, Grok Build y Antigravity CLI, cada uno con sus cuentas con sesión iniciada, su plan y un botón Iniciar sesión o Cambiar de cuenta](images/agents-models-accounts.webp)

El grupo **Cuentas** muestra Claude Code, Codex, Grok Build y Antigravity CLI, en ese orden, cada uno con todas sus cuentas: la propia (aquella en la que ha iniciado sesión el programa en una terminal) y las que has añadido.

- Su (i) explica que cada fila es el inicio de sesión de un agente, que usan sus sesiones; que iniciar sesión en uno lo añade a los agentes con los que puedes empezar una sesión; y que puedes añadir otra suscripción, por ejemplo una de trabajo y otra personal: cada sesión empieza en una cuenta con uso disponible, o en la que elijas.
- Todas las cuentas son iguales; las que tienen la sesión iniciada aparecen primero.
- Cada una muestra su correo, su plan y su método de inicio de sesión, o en rojo “Sin sesión iniciada” o lo que salió mal.
- Un Grok Build o Antigravity CLI que aún no está vinculado dice “xAI · plan Grok o clave de API” o “Google · plan de IA (Gemini)”, con un botón **Iniciar sesión**.
- La cuenta propia de un programa que tiene la sesión cerrada mientras otra de sus cuentas tiene la sesión iniciada dice discretamente “Sin sesión iniciada, y no hace falta: las sesiones usan tus otras cuentas”.

Para iniciar sesión:

1. Haz clic en **Iniciar sesión** junto al agente.
2. Elige cómo:
   - Claude Code: **Suscripción de Claude** (tu plan de Claude) o **Consola (facturación de API)** (una cuenta de la API de Anthropic).
   - Codex: **Código del dispositivo** o **Redirección del navegador**.
   - Grok Build: no hay nada que elegir, siempre inicia sesión con un código.
3. Haz clic en **Obtener enlace de inicio de sesión**.
4. Sigue los pasos que muestra el diálogo:
   - Claude Code: abre el enlace (**Abrir la página de inicio de sesión**), aprueba el acceso en tu navegador, pega el código que muestra la página en **Pega el código de la página** y haz clic en **Terminar el inicio de sesión**.
   - Codex, Código del dispositivo: abre el enlace en cualquier dispositivo, inicia sesión en ChatGPT e introduce el código de un solo uso que muestra el diálogo. El diálogo detecta por sí solo cuándo has terminado.
   - Codex, Redirección del navegador: después de iniciar sesión, tu navegador intenta abrir una página “localhost” y falla. Copia la dirección de esa página, pégala en **Pega la dirección localhost de tu navegador** y haz clic en **Terminar el inicio de sesión**.
   - Grok Build: recibes un enlace y un código de un solo uso. Abre el enlace en cualquier dispositivo, inicia sesión con tu cuenta de Grok y confirma el código (**2. Confirma este código**). No hay nada que pegar de vuelta: el diálogo detecta por sí solo cuándo has terminado.
     - Cuando Grok Build no está en esta computadora, el diálogo dice primero “Instalando Grok Build primero: esto tarda uno o dos minutos”.

Cuando funciona, ves “Claude Code tiene la sesión iniciada” (o Codex, o Grok Build). Si falla, el diálogo explica por qué; haz clic en **Reintentar**. Si ya habías iniciado sesión en Grok Build o Antigravity CLI desde una terminal, **Iniciar sesión** solo lo vincula (“Sesión ya iniciada”). Un inicio de sesión terminado añade el agente a los que puedes usar para empezar una sesión.

Antigravity CLI, el agente de Google para tu plan de IA de Google, tiene su propia fila **Antigravity CLI** en el mismo grupo. Su inicio de sesión funciona igual, con un código que se pega de vuelta, e instala primero el programa de Google si no está aquí: consulta [Antigravity CLI](#antigravity-cli).

Una vez iniciada la sesión, el botón dice **Cambiar de cuenta**: empieza el mismo inicio de sesión para otra cuenta (en Grok Build, con un código nuevo). **Cerrar sesión** está en el menú **⋯** de la fila: cierra la sesión del programa en esta computadora, para todas las terminales y editores que lo usan, después de que lo confirmes.

Si empiezas una sesión de Grok Build mientras no has iniciado sesión, la página de la nueva sesión dice “Grok Build no tiene la sesión iniciada. Inicia sesión y la sesión empezará.” y abre el inicio de sesión; cuando lo terminas, la sesión empieza.

Cuando Grok Build pierde la sesión en medio de una sesión, un aviso sobre su cuadro de mensajes te pide iniciar sesión, y la sesión continúa cuando lo hayas hecho (consulta [Cuando una cuenta ha cerrado la sesión](#when-an-account-is-signed-out)). Una clave de API de xAI en `XAI_API_KEY`, en el entorno de los agentes, sirve para Grok Build en lugar de una suscripción.

El recorrido de bienvenida (desde **Ayuda** en la barra de iconos) te pregunta qué agentes y modelos quieres usar (Claude, ChatGPT, Grok y Google AI (Gemini), entre otros) y también te guía por estos inicios de sesión, en un solo paso.

## Añadir una segunda cuenta (de trabajo y personal)

Puedes iniciar sesión en más de una cuenta de Claude Code, Codex o Grok Build, por ejemplo un plan de trabajo y uno personal. Hydor empieza cada sesión en la que tenga más uso disponible, o en la que elijas.

1. Abre [Configuración → Agentes → Cuentas](/settings?s=accounts&find=Accounts).
2. Haz clic en **Añadir una cuenta**, junto al título del grupo **Cuentas**.
3. Elige **Claude Code**, **Codex** o **Grok Build** (Antigravity CLI nunca se ofrece: tiene un solo inicio de sesión, consulta [Antigravity CLI](#antigravity-cli)), escribe un nombre (hasta 40 caracteres, como “Trabajo” o “Personal”) y haz clic en **Añadir e iniciar sesión**.
4. Se abre el diálogo de inicio de sesión para la cuenta nueva. Inicia sesión como se describió antes.

Qué comparte y qué mantiene aparte una cuenta añadida:

- Cada cuenta añadida inicia sesión por separado y conserva su propio historial de sesiones.
- Tu configuración, instrucciones, habilidades y plugins se comparten con la cuenta propia del programa, así que los cambios se aplican a ambas.
- En Claude Code, una carpeta en la que confiaste con su propia cuenta también es de confianza con una cuenta añadida, así que las reglas de permisos de la carpeta se aplican en sus sesiones.
- Sus sesiones también reciben los servidores MCP que añadiste a Claude Code, para todo tu trabajo y para la carpeta. Un servidor en el que inicias sesión en el navegador sigue necesitando ese inicio de sesión para cada cuenta.
- Dos cuentas del mismo agente no pueden tener el mismo nombre.
- Una cuenta añadida de Grok Build tiene una carpeta propia con su inicio de sesión y el historial de sesiones propio de Grok. Comparte la configuración propia de Grok Build: su config, reglas (`AGENTS.md`), habilidades, plugins e inicios de sesión de MCP.

Cada cuenta añadida tiene su propia fila, con **Iniciar sesión** o **Cambiar de cuenta**; su menú **⋯** tiene **Cerrar sesión**, **Cambiar nombre** y **Quitar**:

- **Cambiar nombre** pide un nombre nuevo.
- **Cerrar sesión** cierra la sesión de la cuenta. Una sesión que se ejecuta con ella pasa a otra cuenta con tu siguiente mensaje (con **Cambiar de cuenta en un límite** activado), o no puede funcionar hasta que la cuenta vuelva a iniciar sesión.
- **Quitar** saca la cuenta de la app. Sus sesiones desaparecen de la lista, pero su historial se queda en el disco, salvo que marques también **Eliminar también su inicio de sesión y el historial de sus sesiones**. No puedes quitar una cuenta mientras haya sesiones ejecutándose con ella: detenlas primero.

La [página de Uso](/usage) muestra una tarjeta por cada cuenta añadida de Claude Code, Codex o Grok Build, con sus propios límites.

## Elegir la cuenta con la que se ejecuta una sesión

Cuando el agente que elegiste tiene dos o más cuentas entre las que escoger, **Opciones** en la página de inicio muestra una fila **Cuenta** (la cuenta propia de un programa que tiene la sesión cerrada se omite una vez que has añadido otra). Haz clic en ella:

![La fila Cuenta en la página de inicio: Automático, luego cada cuenta con cuánto de su uso se ha consumido, y Administrar cuentas](images/agents-models-account-pick.webp)

- **Automático** (“La que tenga más uso disponible”) es la primera fila y el valor predeterminado. Hydor empieza cada sesión en una cuenta con sesión iniciada y con uso disponible para su modelo, la menos usada primero.
  - Las sesiones en curso cuentan un poco, así que las sesiones que empiezas a la vez se reparten entre tus cuentas.
  - Primero van las cuentas con un plan, luego los planes gratuitos, y después las cuentas sin límites de plan (facturadas por uso).
  - Nunca se usa una cuenta con la sesión cerrada, ni una cuyo plan rechazó el modelo.
  - Cuando todas las cuentas están en su límite, la sesión empieza en la que se restablece antes (una sesión de Claude Code puede continuar con crédito de API, consulta más abajo).
- Cada cuenta tiene una línea bajo su nombre: cuánto de su uso se ha consumido (“49 % usado”), “En su límite · se restablece en 2 días”, “Sin límites de plan” o “Sin sesión iniciada” (esa no se puede elegir).
  - La cuenta propia de un programa se nombra con su correo, o “Cuenta propia de Claude Code” mientras no se conoce su correo.
  - Las demás tienen los nombres que les diste.
- **Administrar cuentas** abre Configuración → Agentes → Cuentas.

Elige una cuenta y las sesiones nuevas de ese agente empiezan en ella, mientras pueda aceptarlas; la página de inicio lo recuerda, igual en todos los lugares. Cuando tiene la sesión cerrada o ha agotado su uso, otra toma el relevo (con **Cambiar de cuenta en un límite** activado, más abajo). Con ese ajuste desactivado no hay **Automático**: una sesión empieza en la cuenta que elegiste, o si no en la primera que tenga la sesión iniciada, y se queda ahí.

Los subagentes de Hydor también usan Automático, y también el trabajo que empieza por sí solo, como las tareas programadas. Cuando elegiste una cuenta para una sesión, los subagentes de Hydor que ella inicia por su cuenta en su mismo programa se ejecutan con esa.

Cuando su agente tiene dos o más cuentas, una sesión muestra el nombre de su cuenta, con un icono de persona, en la parte superior de la sesión. Si esa cuenta alcanza un límite de uso, el aviso de límite sobre el cuadro de mensajes trata de esa cuenta. En la página de inicio, el aviso aparece en Automático solo cuando todas las cuentas con sesión iniciada están en su límite, y trata de la que vuelve antes; las cuentas con la sesión cerrada no cuentan.

Para pasar una sesión a otra cuenta tú mismo, haz clic en el chip **Cuenta** de la propia sesión y elige una (muestra las cuentas, sin Automático). Esto funciona para sesiones de Claude Code, Codex y Grok Build, y surte efecto desde tu siguiente mensaje. El historial de Grok de una sesión de Grok Build se mueve con ella; si Grok no puede reabrirla con la otra cuenta, empieza de nuevo allí, con una nota.

## Dar variables de entorno a una cuenta (un proxy)

Un programa de agente se inicia con el entorno de tu shell de inicio de sesión, que Hydor lee una sola vez con `bash -lic`. Algunas configuraciones necesitan más: Codex detrás de un proxy local necesita tener definidas `https_proxy`, `http_proxy` y `all_proxy`, tal como las pondrías con `export` en una terminal antes de ejecutar `codex`. Dale esas variables a la cuenta:

1. Abre [Configuración → Agentes → Cuentas](/settings?s=accounts&find=Accounts).
2. Debajo de la fila de la cuenta, haz clic en **Variables de entorno**. Todas las cuentas tienen una: el inicio de sesión propio del programa y cada cuenta añadida. El cuadro está ahí en cuanto se abre la página, mientras las filas aún muestran un indicador de carga por su comprobación del inicio de sesión, así que puedes configurar un proxy antes de que termine esa comprobación (detrás de un proxy puede tardar hasta un minuto).
3. Escribe un `NAME=value` por línea, como `https_proxy=http://localhost:7890`. Las líneas en blanco y las que empiezan con `#` se ignoran, y puedes poner `export ` delante de una línea o comillas alrededor de un valor.
4. Haz clic en **Guardar**. Una línea que no sea `NAME=value`, o un nombre que Hydor rechaza, muestra su mensaje debajo del cuadro.

Qué debes saber:

- **Se aplican a las sesiones que empiezan después de guardar.** Una sesión en ejecución conserva el entorno con el que empezó. El programa inactivo de la cuenta (el que lee sus modelos y su uso) se inicia de nuevo con ellas, y el inicio de sesión de la fila se comprueba de nuevo enseguida (mientras tanto, la fila muestra un indicador de carga).
- **Un error de red abre el cuadro por ti.** Cuando la comprobación del inicio de sesión de una fila falla como lo haría sin un proxy (un tiempo de espera agotado, una conexión rechazada, un nombre que no se puede resolver), la fila dice «No se puede acceder a la red. ¿Detrás de un proxy? Configúralo abajo, en Variables de entorno.» y su cuadro aparece abierto. El mensaje de Claude Code «No se pudo leer el estado de inicio de sesión de Claude Code» no dice por qué falló, así que ahí la línea solo pregunta «¿Detrás de un proxy?».
- **Antes del primer inicio de sesión**, el mismo cuadro está en el diálogo de inicio de sesión (**Iniciar sesión** o **Añadir una cuenta**): una sección plegada **¿Detrás de un proxy?** que guarda las mismas variables para esa cuenta, antes de que pidas el enlace de inicio de sesión.
- **Van después del entorno de tu shell de inicio de sesión**, así que una variable de aquí prevalece sobre la misma de allá. Las variables de carpeta propias de la cuenta (`CLAUDE_CONFIG_DIR`, `CODEX_HOME`, `GROK_HOME`) nunca se modifican.
- **Límites.** Como máximo 50 variables por cuenta, con nombres de letras, dígitos y `_` (sin empezar por un dígito), y valores de hasta 4.096 caracteres sin salto de línea. Los nombres que Hydor define por sí mismo se rechazan: `PATH`, `HOME`, `USER`, `SHELL`, `CODEX_HOME`, `CLAUDE_CONFIG_DIR`, `GROK_HOME`, `ANTHROPIC_API_KEY` (Hydor la usa para el crédito de la API) y todo lo que empiece por `HYDOR_`.
- **Un proxy deja fuera esta computadora.** Cuando `http_proxy`, `https_proxy` o `all_proxy` (en minúsculas o mayúsculas) queda definida para una cuenta, Hydor añade `localhost`, `127.0.0.1` y `::1` a `no_proxy` y `NO_PROXY` (después de lo que escribiste, sin repetir ninguno), para que el agente siga llegando a las herramientas propias de Hydor.
- **Las solicitudes propias de Hydor para la cuenta también usan el proxy**: las solicitudes de Custom a los modelos de tu plan de ChatGPT, la comprobación de una clave de API de Anthropic y la lectura de los reinicios de límite de Claude Code. Pasan por un proxy `http://` o `https://` (con usuario y contraseña si la dirección los tiene) y omiten los hosts que `no_proxy` nombra. Un proxy `socks5://` funciona para el programa del agente, que recibe la variable tal como la escribiste, pero no para estas solicitudes, que entonces salen directamente.
- **Un proxy para todo lo que Hydor solicita por sí mismo** (listas de modelos, OpenRouter, búsqueda web, lectura de páginas…) va en `~/.config/hydor.env` (`%USERPROFILE%\.config\hydor.env` en Windows), el archivo que leen el servicio y las apps de escritorio: `https_proxy=http://localhost:7890`, `http_proxy=…` y, para los hosts que deben ir directos, `no_proxy=…`, uno por línea. Después reinicia Hydor (cierra y vuelve a abrir la app de escritorio). También funciona iniciar Hydor desde una shell que las exporte. `localhost`, `127.0.0.1` y `::1` siempre van directos, el proxy de una cuenta o de un endpoint tiene prioridad para sus solicitudes, y un proxy `socks5://` no se usa para estas solicitudes. Los programas de los agentes no reciben estas variables: usan las de la cuenta, descritas arriba.
- **Tu shell de inicio de sesión se lee con bash.** Lo que pongas con `export` en `.zshrc` o en la configuración de fish no se ve, así que ponlo aquí, o en `~/.bashrc` o `~/.profile`.
- **Los valores se muestran en el cuadro** a cualquiera que pueda abrir Configuración, así que la contraseña de un proxy también.

## Usa todas tus cuentas: cambiar de cuenta en un límite

Con dos o más cuentas para el mismo agente, la app las usa todas: las sesiones nuevas empiezan en una que aún tenga uso disponible y, cuando una cuenta se agota, tu trabajo continúa con otra.

Abre [Configuración → Agentes → Cuentas](/settings?s=accounts&find=Switch%20accounts%20at%20a%20limit) y busca **Cambiar de cuenta en un límite**, en el grupo **En un límite de uso** dentro de **Cuentas**.

![El grupo En un límite de uso en Configuración, Cuentas: los interruptores Cambiar de cuenta en un límite y Usar crédito de API en un límite](images/agents-models-limit.webp)

- Aparece en cuanto añades cualquier cuenta, incluida la de Grok Build.
- Su (i) explica que las sesiones nuevas empiezan en la cuenta con más uso disponible y que, cuando la cuenta de una sesión se queda sin uso o cierra sesión, la sesión pasa a otra cuenta de ese agente con uso disponible y continúa.
- Viene activada desde el principio y funciona aunque no haya ningún navegador abierto.
- Desactívala ahí si prefieres elegir tú la cuenta: entonces no hay **Automático** y ninguna sesión cambia de cuenta por sí sola.

Esto es lo que ocurre cuando la cuenta de una sesión llega a un límite:

```mermaid
flowchart TD
  A[Un turno se detiene porque la cuenta de la sesión llegó a su límite de uso] --> B{¿Está activado Cambiar de cuenta en un límite?}
  B -- No --> Z[La sesión se queda en su cuenta]
  B -- Sí --> C{¿Otra cuenta de ese agente con la sesión iniciada tiene uso disponible para el modelo?}
  C -- Sí --> D[La sesión pasa a la menos usada, con todo su historial, y continúa]
  C -- No --> E{¿Es Claude Code, con Usar crédito de API en un límite activado?}
  E -- Sí --> F[La sesión continúa facturada a una clave de API]
  E -- No --> G{¿Está activado Reanudar tras los límites de uso?}
  G -- Sí --> H[Continúa en la cuenta que se restablece primero]
  G -- No --> I[Espera hasta que la reanudes]
```

### Qué ocurre cuando una cuenta se agota

- Cuando un turno se detiene porque la cuenta de la sesión llegó a su límite de uso, la app elige otra cuenta con la sesión iniciada del mismo agente que aún tenga uso (la menos usada) y traslada allí la sesión con todo su historial.
  - Envía «… reached its usage limit, so this session now runs on …. Continue where you left off.»
  - Una nota breve en la parte inferior de la pantalla indica a qué cuenta se trasladó.
- Cuentan todas las cuentas de un programa, las propias y las que añadiste. Las cuentas de Claude Code relevan a las de Claude Code, las de Codex a las de Codex, las de Grok Build a las de Grok Build. Antigravity CLI no tiene otras cuentas a las que pasar, así que esto nunca se aplica a él (consulta [Antigravity CLI](#antigravity-cli)).
- Un objetivo que dirige la app es de la app, así que sigue adelante en la nueva cuenta. Un objetivo escrito como `/goal` en Codex se traslada con la sesión y sigue adelante.
- Las sesiones abiertas en VS Code o en una terminal se quedan en su cuenta.
- Los restablecimientos de límites (créditos de restablecimiento de Codex, concesiones de restablecimiento de Claude) y el crédito de API siguen siendo solo para Claude Code y Codex.

Subagentes:

- Los subagentes que una sesión de Claude Code ejecuta en segundo plano también continúan. Los que aún trabajan cuando llega el límite se detienen en su siguiente paso con su trabajo conservado, y la app los espera (dos minutos como máximo) antes de trasladar la sesión. Entonces el mensaje los nombra y el agente continúa cada uno donde se quedó.
- Si solo los subagentes llegan a un límite (uno solo de su modelo), la sesión se traslada cuando su turno ha terminado y ninguno sigue trabajando.
- Los subagentes de Hydor (las sesiones que un agente inicia para hacer parte de su trabajo) son sesiones propias, así que cada uno se traslada por sí mismo cuando un límite detiene su turno. El agente que lo inició recibe el aviso de que continúa, no de que falló, y recibe su respuesta cuando termina.

### Qué cuenta como límite

- Lo que cuenta es el uso disponible para el modelo que ejecuta la sesión. Un límite de un solo modelo, como un límite semanal para Fable, solo frena a las sesiones con ese modelo: una sesión con Sonnet u Opus aún pasa a una cuenta que solo haya agotado su parte de Fable.
- Una cuenta cuyo plan no incluye el modelo de la sesión se omite para ella (Claude Code dice que el modelo «requires usage credits», como ocurre con Fable en un plan Pro). La sesión pasa a una cuenta cuyo plan incluya el modelo, o espera a que se restablezca la primera de ellas, y la nota dice «…'s plan does not include …».
- Una cuenta de Grok Build está en su límite cuando se agota el uso de su plan para el periodo (una semana, por lo general) y no le quedan ni créditos prepagados ni pago por uso.
  - Entonces la sesión pasa a otra cuenta de Grok con la sesión iniciada y con uso disponible (la menos usada) y continúa con «… reached its usage limit, so this session now runs on …».
  - Un límite de frecuencia breve (una ráfaga de solicitudes) no traslada nada: se pasa solo.
  - El aviso de límite sobre el cuadro de mensaje también aparece en las sesiones de Grok.

### Un problema de facturación de la suscripción

Si Claude Code detiene tu solicitud por un problema de facturación de la suscripción (no puede usar la suscripción de la cuenta, normalmente porque un pago está vencido), el turno se marca como fallido y esa cuenta se omite a partir de entonces, también tras un reinicio: ninguna sesión se traslada a ella ni empieza en ella.

- Se vuelve a usar cuando su uso muestra de nuevo los límites de su plan (tras pagar o renovar), cuando un turno en ella se completa, o cuando inicias sesión de nuevo en ella o la eliges para una sesión. Si no, se vuelve a probar después de un día como máximo.
- Con **Cambiar de cuenta en un límite** activado, Hydor continúa tu última solicitud en otra suscripción de Claude con la sesión iniciada cuyo uso muestre margen para el modelo.
- Cuando ninguna tiene margen, la sesión continúa por sí sola en la primera cuenta que vuelva, con **Reanudar tras los límites de uso** activado, y su aviso dice cuándo. El agente que inició un subagente de Hydor recibe el aviso de que continúa, no de que falló.
- Si Hydor no puede cambiar de cuenta, el error de facturación sigue visible en la sesión.

### Cuando todas las cuentas están en su límite

No se traslada nada (salvo que **Usar crédito de API en un límite** esté activado, más abajo, para Claude Code). Con **Reanudar tras los límites de uso** activado, la sesión continúa cuando se restablece la primera cuenta, en esa cuenta. El aviso de límite en la página de inicio nombra entonces esa cuenta y cuándo se restablece («Work resets first, in 3 h 36 min»). Esto vale también para las sesiones de Grok Build. Más información en [Uso, límites y costos](/guide/usage#continue-sessions-automatically-after-a-limit).

### Cuando varias sesiones esperan

- Justo después de que se restablece el límite de una cuenta, la app vuelve a leer su uso antes de decidir adónde va una sesión en espera, de modo que la sesión se traslada allí de inmediato en lugar de enviarse a la cuenta de la que aún está en el límite.
- Las sesiones que se trasladan por sí solas van de una en una: cuando una cuenta vuelve a tener uso mientras varias sesiones esperan, cada una se traslada solo cuando lo que costó la anterior se refleja en el uso de esa cuenta.
- Cuando las sesiones trasladadas allí han usado aproximadamente la mitad del margen que tenía la cuenta cuando llegó la primera, la cuenta no acepta más mientras trabajan, para que tengan margen para seguir.
  - Las demás esperan a la siguiente cuenta que vuelva, y su aviso explica por qué («Work 3 still has usage left, kept for the 4 sessions that moved there.»).
- Esto nunca retiene un mensaje que envíes a una sesión en espera ni una sesión nueva que empieces.

### Cuando una sesión no puede trasladarse y los mensajes nuevos

- Si una sesión no puede trasladarse, una nota breve en la parte inferior de la pantalla dice por qué y la sesión se queda en su cuenta: con **Reanudar tras los límites de uso** activado, continúa cuando esa cuenta se restablece.
- Una copia del historial de la sesión que un traslado anterior dejó en la otra cuenta no impide el traslado: el historial reemplaza esa copia, y lo que difiera en la copia va a la **Papelera** en la página de Archivos.
- Una sesión nueva en una cuenta que elegiste y que está en su límite o con la sesión cerrada empieza en una con uso disponible (cuando ninguna tiene, en la que se restablece primero, así que su aviso dice cuándo continúa allí).
- Un mensaje que envías a una sesión cuya cuenta está en su límite o con la sesión cerrada traslada primero la sesión, para que el mensaje no sea rechazado; lo mismo ocurre con una bifurcación.
  - Con tu mensaje, el agente se entera de que ahora funciona en una cuenta con uso disponible, así que no espera al restablecimiento de la cuenta anterior.
  - También se entera de cuáles de sus subagentes pueden continuar.

### Preguntas rápidas

Las preguntas rápidas de la propia app a Claude Code o Codex (el modelo auxiliar en **Automático**, los pasos rápidos de modelo de una app, los mensajes de commit, las descripciones de pull request, las sugerencias de comandos) consultan primero tus cuentas con la sesión iniciada que tengan uso disponible, y pasan a la siguiente cuando una no puede responder. Cuando ni Claude Code ni Codex pueden responder, interviene uno de tus modelos Custom (consulta [Cuando una cuenta tiene la sesión cerrada](#when-an-account-is-signed-out)).

## Cuando se cierra la sesión de una cuenta

Una cuenta de Claude Code, Codex o Grok Build puede quedarse sin sesión iniciada: su inicio de sesión terminó o fue revocado, y el programa dice "Not logged in · Please run /login" o "401 Unauthorized". Hydor lo lee del propio programa (su estado y su uso), así que lo sabe antes de que se rechace un mensaje.

- Una cuenta sin sesión iniciada se omite hasta que vuelvas a iniciar sesión, aquí o en una terminal (la app lo detecta en pocos minutos mientras está abierta).
- Un inicio de sesión revocado todavía puede parecer válido para el programa: cuando se rechaza, la cuenta se omite durante 15 minutos y luego se vuelve a probar.
- La app lo resuelve por su cuenta cuando puede, y te pide que inicies sesión de nuevo solo cuando nada más podría hacer el trabajo.
- Si nunca iniciaste sesión aquí en un Claude Code o un Codex, te pide que inicies sesión, sin "de nuevo", y Hydor no empieza sus sesiones ni sus subagentes de Hydor: en su lugar, explica por qué.

### Sesiones de Grok Build y Antigravity CLI

Cuando una de ellas es rechazada por su inicio de sesión en mitad de un turno, la sesión se detiene, y un aviso sobre su cuadro de mensaje dice "<cuenta> no tiene la sesión iniciada" con un botón **Iniciar sesión**; cuando inicias sesión, continúa por sí sola.

- Una sesión de Antigravity CLI lo hace solo si terminaste tú mismo el inicio de sesión, en el diálogo del aviso o en Configuración. Cuando Hydor solo detecta un inicio de sesión, el aviso desaparece y la sesión dice "Antigravity CLI vuelve a funcionar. Envía un mensaje para continuar.", ya que Hydor no envía a Antigravity CLI ningún mensaje que tú no hayas enviado.
- Antigravity CLI no tiene otra cuenta a la que pasar, y su fila en **Cuentas** aparece sin sesión iniciada. Una sesión de Grok Build también puede pasar a otra cuenta con sesión iniciada con tu siguiente mensaje, si **Cambiar de cuenta en un límite** está activado.
- Si empiezas una sesión mientras su cuenta no tiene la sesión iniciada, la página de la nueva sesión dice "Antigravity CLI no tiene la sesión iniciada. Inicia sesión y la sesión empieza." (o Grok Build) y abre ese mismo inicio de sesión; cuando lo terminas, la sesión empieza. Si cierras el inicio de sesión, tu mensaje queda esperando en el cuadro de la página de inicio.

### Qué pasa con tus sesiones y el trabajo en segundo plano

- **Tus sesiones.** Cuando una cuenta de una sesión se queda sin sesión iniciada y [Cambiar de cuenta en un límite](/settings?s=accounts&find=Switch%20accounts%20at%20a%20limit) está activado (lo está desde el principio), la sesión pasa, con todo su historial, a otra cuenta con sesión iniciada del mismo agente que aún tenga uso disponible.
  - Un mensaje que envías, o una bifurcación, la mueve primero, para que no sea rechazada. Después de un turno de Claude Code o Codex que fue rechazado, la sesión se mueve y sigue allí.
  - Una breve nota al pie de la pantalla dice "<sesión>: <cuenta> no tiene la sesión iniciada, así que continúa en <otra cuenta>", y al agente se le dice "… no tiene la sesión iniciada, así que esta sesión ahora se ejecuta en …. Continúa donde lo dejaste."
- **Cuando una sesión no puede moverse.** Con **Cambiar de cuenta en un límite** desactivado, o cuando ninguna otra cuenta de ese agente tiene uso disponible, la sesión se detiene.
  - Un aviso sobre su cuadro de mensaje dice "<cuenta> no tiene la sesión iniciada" y "Esta sesión continúa cuando vuelvas a iniciar sesión.", con un botón **Iniciar sesión**.
  - Cuando vuelves a iniciar sesión, aquí o en una terminal, la sesión continúa por sí sola, y al agente se le dice "Has vuelto a iniciar sesión. Continúa donde lo dejaste."
- **Trabajo en segundo plano.** Las tareas pequeñas del [modelo auxiliar](/settings?s=models&find=Helper%20model) en **Automático** (títulos de sesiones, notas de memoria, acortar [tu perfil](/guide/memory#your-profile), los pasos rápidos de modelo de una app, mensajes de commit, descripciones de pull request…) omiten una cuenta sin sesión iniciada.
  - Primero se consulta a las cuentas con sesión iniciada de Claude Code, las que tienen uso disponible antes que las que están en un límite, y después a las de Codex del mismo modo. Un programa en el que no has iniciado sesión no se arranca en absoluto.
  - Cuando ni Claude Code ni Codex pueden responder (sin sesión iniciada, en un límite o no instalados), lo hace uno de tus modelos **Custom**.
  - Es el que el nivel **Rápido** de Custom indica en [Configuración → Agentes → Modelos → Niveles](/settings?s=models&find=Tiers) (luego **Estándar**, y para los trabajos más grandes, poco frecuentes, **Mejor**, después **Máximo**), o si no, el modelo más barato que añadiste (un modelo en esta computadora cuenta como gratuito).
  - Los modelos de un plan de Grok vinculado también cuentan, ya que responden a través de Grok Build, un programa distinto de esos dos, así que si solo hay un plan de Grok vinculado, este trabajo se ejecuta en él.
  - Se prueban como máximo dos. Lo que cuesta cuenta como el uso de cualquier modelo Custom.

### El aviso para iniciar sesión

Solo cuando nada pudo hacer el trabajo y una cuenta no tenía la sesión iniciada, aparece una tarjeta en todas las páginas, abajo a la derecha (sobre el cuadro de mensaje en un teléfono).

- Su título es "Inicia sesión de nuevo en Claude Code" (o Codex, Grok Build o Antigravity CLI; "Inicia sesión en Claude Code" cuando nunca iniciaste sesión aquí).
- Debajo está "<cuenta> no tiene la sesión iniciada." (el nombre o el correo de la cuenta, o "la cuenta propia de Claude Code"), y el motivo por el que lo pide: "El trabajo en segundo plano lo necesita (acortar tu perfil), y ninguna otra cuenta ni modelo Custom pudo hacerlo." o, para una sesión que detuvo, "… continúa cuando inicies sesión."
- **Iniciar sesión** abre el mismo diálogo de inicio de sesión que [Configuración → Agentes → Cuentas](/settings?s=accounts).
- **Ahora no** oculta la tarjeta durante una hora; una sesión que se detiene por esto vuelve a mostrar la tarjeta, y el aviso de esa sesión se mantiene. Mientras hay en pantalla una sesión que detuvo, el aviso sobre su cuadro de mensaje lo pide en su lugar, y la tarjeta se aparta.
- Se muestran como máximo dos tarjetas a la vez; después, "+N más" te lleva a Configuración → Agentes → Cuentas.
- Una tarjeta desaparece cuando la cuenta vuelve a tener la sesión iniciada, desde la tarjeta, desde Configuración o en una terminal (la app lo detecta en pocos minutos mientras está abierta).
  - Un inicio de sesión de Antigravity CLI hecho en una terminal no se detecta así: usa **Iniciar sesión** en la tarjeta.
  - También desaparece cuando el trabajo en segundo plano vuelve a hacerse de otra manera (otra cuenta o un modelo Custom responde).
- Cuando Claude Code y Codex no tienen la sesión iniciada, solo se pregunta por Claude Code, que responde primero.

Tu perfil también lo muestra: cuando acortarlo falló porque una cuenta no tiene la sesión iniciada, el motivo que aparece debajo lo dice ("Tu cuenta “Work” de Claude Code no tiene la sesión iniciada, y ninguna otra cuenta ni modelo Custom pudo hacerlo: inicia sesión de nuevo (Configuración → Agentes → Cuentas).", o "Claude Code no tiene la sesión iniciada, y ninguna otra cuenta ni modelo Custom pudo hacerlo: …" para la cuenta propia del programa mientras no se conoce su correo) y aparece la tarjeta.

### Cuando Google te pide verificar la cuenta

Google puede pedirlo antes de que Antigravity CLI vuelva a funcionar. Sus sesiones se siguen abriendo, pero un mensaje solo recibe "Verification Required" como respuesta. Entonces Hydor lee una vez el uso de tu plan con Antigravity CLI, que es de donde viene la página de Google, y te lo pregunta en la sesión.

- Un aviso sobre su cuadro de mensaje dice "Google te pide verificar esta cuenta antes de que Antigravity CLI vuelva a funcionar." y "Esta sesión continúa cuando lo hayas hecho.", con **Verifica tu cuenta**, que abre la página de Google, y **Comprobar de nuevo**.
- En otras páginas, una tarjeta dice lo mismo, también con **Ahora no**.

- Cuando hayas verificado la cuenta, pulsa **Comprobar de nuevo** en el aviso: cuando Antigravity CLI vuelve a funcionar, el aviso desaparece y la sesión continúa de inmediato, y al agente se le dice "Cuenta verificada. Continúa donde lo dejaste."
- Una comprobación en otro lugar (abrir la [página de Uso](/usage), su botón **Actualizar** o **Comprobar de nuevo** en su tarjeta) solo quita el aviso, y la sesión dice "Antigravity CLI vuelve a funcionar. Envía un mensaje para continuar."
- Mientras Google sigue pidiéndolo, una nota dice "Google todavía te pide verificar esta cuenta".
- Iniciar sesión de nuevo, por ejemplo con otra cuenta, también quita el aviso, y la sesión continúa.

## Usar crédito de API cuando todas las cuentas están en su límite

Si tienes una clave de API de Anthropic (de [console.anthropic.com](https://console.anthropic.com) → API keys), tus sesiones de Claude Code pueden continuar con ella cuando todas las cuentas de Claude Code están en su límite de uso, en lugar de detenerse. Cuesta dinero: Anthropic factura la sesión a precios de API mientras se ejecuta de este modo, y no la cubre tu suscripción.

1. Abre [Configuración → Agentes → Cuentas](/settings?s=accounts&find=Use%20API%20credit%20at%20a%20limit). En la fila de una cuenta de Claude Code en **Cuentas** (la cuenta propia del programa, o una que añadiste), haz clic en **⋯** y después en **Añadir clave de API…**.
2. Pega la clave en **Clave de API de Anthropic** y haz clic en **Guardar clave**. La app la comprueba con Anthropic y la guarda cifrada en esta computadora. Entonces la fila muestra una etiqueta **Crédito de la API**. **Cambiar clave de API…** la reemplaza y **Quitar clave de API** la elimina.
3. Activa **Usar crédito de API en un límite**, en el grupo **En un límite de uso**. Aparece cuando Claude Code tiene la sesión iniciada o has añadido una cuenta de Claude Code.
   - Su (i) dice que, cuando todas las cuentas de Claude Code están en su límite de uso, las sesiones continúan facturadas a la clave de API de Anthropic de una cuenta en lugar de detenerse.
   - También dice que el ajuste está desactivado hasta que lo actives.

Qué ocurre entonces:

- Cuando la cuenta de una sesión de Claude Code llega a su límite de uso, la app primero intenta lo que hace **Cambiar de cuenta en un límite**: otra cuenta con uso disponible. Solo cuando ninguna tiene uso disponible, y el ajuste está activado, la sesión continúa facturada a la clave de API.
- La sesión permanece en su propia cuenta, así que su historial no se mueve. Si esa cuenta no tiene clave, se usa la clave de otra cuenta de Claude Code.
- La sesión muestra una etiqueta **Crédito de la API** junto a su cuenta, en la parte superior. Pasa el cursor por encima para ver el motivo.
- Cuando un plan vuelve a tener uso, la sesión regresa a él después de que termine su siguiente turno: a su propia cuenta, o a otra con uso disponible. No tienes que hacer nada.
- Si la app no puede leer el uso de una cuenta, nunca pasa tu trabajo a la facturación de la API.
- Codex no se ve afectado: no tiene crédito de API.

## Añadir Gemini CLI, OpenCode y otros agentes ACP

Abre [Configuración → Agentes → Más agentes](/settings?s=agents&find=Agents%20that%20speak%20ACP).

![Configuración, Más agentes: Tus agentes (Custom y los que añadiste) y los Agentes que hablan ACP que puedes añadir](images/agents-models-more-agents.webp)

- **Tus agentes** (aparecen junto a Claude Code y Codex cuando empiezas una sesión) muestra primero Custom y después los agentes que añadiste. Cada uno muestra una marca de verificación cuando su programa está instalado aquí, o una cruz y “no instalado”.
- **Agentes que hablan ACP** (instala uno, inicia sesión una vez en su propia CLI y luego añádelo aquí) muestra los conocidos que aún no has añadido: Gemini CLI, OpenCode, Qwen Code, Goose, Kimi CLI, Auggie, Grok Build, Antigravity CLI y otros.
  - Los instalados aparecen primero.
  - Una fila que dice “No instalado” indica cómo conseguirlo.
  - La lista muestra los primeros que no están instalados; **Mostrar todo** muestra el resto.

Para añadir uno:

1. Haz clic en **Añadir** al final de su fila. El botón destaca cuando el programa ya está instalado.
2. Si la app sabe cómo instalarlo (Gemini CLI, OpenCode, Qwen Code, Auggie, Grok Build y los agentes que necesitan un adaptador ACP), lo instala en ese momento, en segundo plano. Goose, Kimi CLI y los demás los instalas tú, con el comando o la dirección que aparece en su fila. Antigravity CLI se instala cuando inicias sesión en él.
3. Inicia sesión una vez en el programa propio del agente: abre la [Terminal](/terminal), ejecuta su comando (por ejemplo `gemini`) y sigue su inicio de sesión. Si te lo saltas, una sesión te lo dirá: “Gemini CLI no ha iniciado sesión. Ejecuta gemini una vez en una terminal e inicia sesión allí, y vuelve a intentarlo.”
   - Grok Build y Antigravity CLI son las excepciones: inician sesión en [Configuración → Agentes → Cuentas](/settings?s=accounts).
   - Después de **Añadir** cualquiera de los dos, la nota al pie de la pantalla tiene un botón **Iniciar sesión** que te lleva allí.

Gemini CLI sirve para una clave de la API de Gemini o una licencia Standard o Enterprise de Gemini Code Assist; su preajuste aquí lo inicia con `--acp`. Desde el 18 de junio de 2026 ya no atiende a Google AI Pro y Ultra (ni a Gemini Code Assist for individuals): usa Antigravity CLI para esos planes.

El agente aparece ahora en la lista **Opciones → Se ejecuta en** de la página de inicio.

Para cambiar un agente añadido, haz clic en **Editar**. Para quitarlo, abre su menú **⋯**, elige **Quitar** y confirma: sus sesiones siguen en la lista, pero para continuarlas habrá que volver a configurar el agente. Custom viene integrado: su fila dice “Integrado: modelos de OpenRouter, Ollama y vLLM, en Configuración → Modelos” y tiene un botón **Modelos** en lugar de Editar y Quitar.

### Grok Build

**Grok Build** es el agente de programación de xAI (el programa `grok`). Pulsa **Iniciar sesión** en su fila **Grok Build** en [Configuración → Agentes → Cuentas](/settings?s=accounts) y listo (**Añadir** en su fila aquí también funciona).

- La app lo instala desde npm (`@xai-official/grok`) la primera vez que hace falta, o usa uno que ya esté aquí, incluido uno del instalador propio de xAI en `~/.grok/bin`.
- Después aparece en **Programas de agentes** y se mantiene actualizado junto con los demás.
- Hydor lo ejecuta mediante ACP, con las herramientas propias de la app, las tarjetas de aprobación y los modelos de Grok.

**Permisos.** Una sesión tiene **Preguntar**, **Aceptar ediciones** y **Omitir** en **Opciones**, igual que la de Claude Code (consulta [Qué significa cada modo de permisos](/guide/sessions#what-each-permissions-mode-means)).

Inicia sesión de forma distinta a los demás agentes ACP: no en la Terminal, sino en [Configuración → Agentes → Cuentas](/settings?s=accounts), donde su fila **Grok Build** está desde el principio (consulta [Iniciar sesión en Claude Code, Codex y Grok Build](#sign-claude-code-codex-and-grok-build-in)). Allí también puedes añadir más cuentas de Grok.

### Antigravity CLI

**Antigravity CLI** es el agente de programación de Google para la terminal (el programa `agy`), y el que funciona con tu plan de Google AI. Desde el 18 de junio de 2026 Gemini CLI ya no atiende a Google AI Pro y Ultra (ni a Gemini Code Assist for individuals). Gemini CLI se mantiene para una clave de la API de Gemini o una licencia Standard o Enterprise de Gemini Code Assist.

**Instalación.**

Google pide que otras apps no incluyan ni modifiquen el programa, y que se instale con el instalador de Google. Por eso la app viene sin él, y cuando `agy` no está en esta computadora, **Obtener enlace de inicio de sesión** en la fila **Antigravity CLI** de [Configuración → Agentes → Cuentas](/settings?s=accounts) ejecuta primero el instalador de Google, tal cual, en segundo plano: “Instalando primero Antigravity CLI, con el instalador de Google: tarda un minuto o dos.”

- No hay nada que abrir ni escribir. Coloca `agy` en `~/.local/bin` (en Windows, en `%LOCALAPPDATA%\agy\bin`), y si cierras el diálogo, la instalación termina igualmente.
- Cuando no puede, el diálogo explica por qué y muestra el comando para que lo ejecutes tú; **Página de Google**, en el diálogo, da más información. Su fila en [Configuración → Agentes → Más agentes](/settings?s=agents&find=Agents%20that%20speak%20ACP) también muestra el comando.

En macOS y Linux, el comando es:

```
curl -fsSL https://antigravity.google/cli/install.sh | bash
```

En Windows, en PowerShell:

```
irm https://antigravity.google/cli/install.ps1 | iex
```

Se actualiza solo, así que no está entre los **Programas de agentes** que la app mantiene actualizados.

**Iniciar sesión.**

[Configuración → Agentes → Cuentas](/settings?s=accounts) muestra desde el principio una fila **Antigravity CLI**, con un inicio de sesión propio (cuando ya iniciaste sesión en `agy` en una terminal, **Iniciar sesión** solo lo vincula, y un inicio de sesión completado lo añade a los agentes con los que puedes empezar una sesión):

1. Haz clic en **Iniciar sesión** y luego en **Obtener enlace de inicio de sesión**. Si Antigravity CLI aún no está instalado, antes tarda un minuto o dos.
2. Haz clic en **1. Abre este enlace**: es la página de inicio de sesión de Google. Inicia sesión con tu cuenta de Google, una personal con Google AI Pro, Ultra, Plus o el plan gratuito de Antigravity. La página muestra entonces un código.
3. Pega el código en **2. Pega el código de la página** (o la dirección completa de la página a la que llegues) y haz clic en **Terminar el inicio de sesión**.

La fila muestra entonces el correo electrónico y el plan (Google AI Pro, por ejemplo) una vez que se haya abierto una sesión.

- **Cerrar sesión**, en el menú **⋯** de la fila, cierra la sesión de Antigravity CLI en esta computadora, para todos los programas que lo usan.
- En la app de terminal, `hydor accounts sign-in antigravity` hace el mismo inicio de sesión.
- Si empiezas una sesión mientras tienes la sesión cerrada, la página de la nueva sesión ofrece iniciar sesión y la empieza cuando lo terminas; si se cierra en medio de una sesión, te pide iniciar sesión allí.
- Google también puede pedirte que verifiques la cuenta antes de que el programa vuelva a funcionar (consulta [Cuando se cierra la sesión de una cuenta](#when-an-account-is-signed-out)).

**Modelos y esfuerzo.**

En la página de inicio y en una sesión, **Modelo** muestra los modelos propios de Antigravity CLI (modelos Gemini 4, modelos Claude y otros que ofrezca tu plan) y **Esfuerzo** (en **Opciones** en la página de inicio) los niveles de razonamiento del que elegiste, como low, medium, high y xhigh.

- Los Orchestrators de Google (un modelo que planifica, emparejado con Hydrogen, que hace el trabajo) no aparecen en el menú: de eso se encargan los [niveles](#tiers-a-model-for-each-kind-of-job) con subagentes que puedes ver, abrir y detener. Una sesión que se ejecuta con uno lo conserva.
- **Permisos** tiene **Preguntar**, **Aceptar ediciones**, **Auto**, **Plan** y **Omitir**, igual que el de Claude Code: en **Omitir** nunca pregunta (consulta [Qué significa cada modo de permisos](/guide/sessions#what-each-permissions-mode-means)).
- Sus tarjetas de aprobación funcionan como las de otros agentes ACP, y las herramientas propias de la app (búsqueda, páginas, subagentes) se ejecutan sin preguntar, como en Claude Code y Codex.
- Antigravity CLI muestra a su modelo solo una parte de una larga lista de herramientas, así que Hydor le da directamente las principales (entre ellas subagentes, búsqueda web, el navegador y el uso del equipo) y una más, `call_tool`, que llega a todas las demás.

**Automático y subagentes.**

**Modelo** se abre en **Automático**, como en Claude Code y Codex: una sesión que empiezas piensa con Mejor (Gemini 4 Neon en high para empezar), delega las partes claras a subagentes de Hydor en Estándar (Gemini 4 Neon en medium) y Rápido (Gemini 4 Hydrogen en low), y puede pasarse a Máximo (Gemini 4 Carbon en high).

Sus subagentes también se ejecutan en Antigravity CLI, con tu plan y en el modo de permisos de la propia sesión: te preguntan antes de ejecutar comandos cuando la sesión lo hace, y nunca en **Omitir**. Sus respuestas le llegan solas. Cuando el límite del plan lo ha detenido, esperan en la cola sobre el cuadro de mensaje hasta que pulses **Reanudar**.

**Qué significan aquí los términos de Google.**

Desde el 30 de noviembre de 2026, los [términos de Google](https://antigravity.google/terms) (punto 6) permiten ejecutar Antigravity CLI sin modificar dentro de la interfaz de otra app (mediante ACP, como hace Hydor), como subagente de otro agente y sin interfaz. No permiten su inicio de sesión en otro software, el programa como modelo en bruto detrás de otro agente, ni compartir o agrupar un plan entre personas: Google puede entonces suspender el acceso a Antigravity (puedes apelar, y la cuenta de Google no se ve afectada).

Una vez configurado, la app dice bajo su fila: “Google permite Antigravity CLI en las sesiones de otras apps y como subagente. Hydor lo limita a las sesiones que tú empiezas y sus subagentes, con un solo inicio de sesión: sin programaciones ni nada más que empiece por sí solo.” En Hydor eso significa:

- **Un solo inicio de sesión.** Google no admite cambiar entre cuentas, así que no puedes añadir más cuentas de Antigravity CLI: **Añadir una cuenta** no lo ofrece, y **Cambiar de cuenta en un límite** nunca se aplica a él.
- **Sesiones que tú empiezas, y sus subagentes.**
  - La página de inicio, la app de terminal, una app de chat (Telegram y similares) y la voz en manos libres pueden empezar una, y puede ser otro modelo de un duelo de la [arena](/guide/research#compare-models-in-the-arena) que empieces.
  - Una sesión de Antigravity CLI dirige subagentes propios; una sesión en otro programa le delega una parte solo cuando se lo pides por su nombre (“que Antigravity CLI revise esto”).
  - Una programación, una ejecución de una [app](/guide/apps) o cualquier otra cosa que empiece por sí sola se rechaza: “Antigravity CLI se ejecuta en sesiones que tú empiezas y como subagente en ellas, no en trabajo que empieza por sí solo (programaciones, apps): Hydor limita tu plan de Google AI a lo que nombran los términos de Google. Elige otro agente para esto.”
- **Sin mensajes propios de la app, salvo por el trabajo de sus subagentes.** Lo que el agente de una sesión pidió allí se envía solo: el encargo y los mensajes que reciben sus subagentes, las respuestas que devuelven y el aviso de que las ejecuciones que empezó en Experimentos han terminado, para que continúe con lo que esperaba.
  - Los términos de Google nombran como permitidos tanto las apps mediante ACP como los subagentes; antes de reescribirse, el personal de Google había calificado esas respuestas como fuera de los límites en un plan personal ([su respuesta en GitHub](https://github.com/google-antigravity/antigravity-cli/issues/1993), 30 de noviembre de 2026).
  - Si prefieres no tenerlas, desactiva **Liderar con subagentes** en [Configuración → Modelos → Niveles](/settings?s=models&find=Lead%20with%20subagents): sus sesiones trabajarán entonces solas a menos que pidas subagentes.
  - Lo demás que la app enviaría (la respuesta de una app, un recordatorio) aparece en la sesión como una nota seguida del texto.
  - La nota dice “No enviado: Hydor no inicia turnos propios en tu plan de Google AI, así que Antigravity CLI solo recibe los mensajes que envías, las respuestas de sus subagentes y el final de sus ejecuciones en Experimentos. Para pasárselo, envíaselo tú:”
  - Lo que haces tú mismo (responder una tarjeta, guardar una clave, tu voz) sigue llegándole.
- **Continuar tras un límite.** El único turno que toma por sí solo: una sesión que empezaste, detenida por el límite de su plan, continúa tras el restablecimiento como la de cualquier agente cuando **Reanudar tras los límites de uso** está activado (un subagente en ella también), o a la hora que fijes con **Reanudar al restablecer**. Consulta [Uso, límites y costes](/guide/usage#what-happens-when-you-hit-a-limit).
- **No se presta a otros modelos.** Sus modelos no se ofrecen en Custom ni al modelo auxiliar, porque los términos no permiten que su programa sirva como modelo en bruto detrás de otro agente.

Para el trabajo desatendido, como programaciones y apps, lo adecuado es una clave de la API de Gemini con Gemini CLI.

Su uso aparece como una tarjeta en la [página de Uso](/usage), con el correo electrónico, el plan y un medidor para cada límite, leído cuando lo miras: consulta [Leer los límites de un plan](/guide/usage#read-a-plans-limits).

### Añadir un agente propio

Cualquier programa que hable ACP puede ejecutarse aquí.

1. Haz clic en **Añadir uno propio**, junto al título de **Tus agentes**.
2. Rellena:
   - **Nombre**: cómo aparece en las listas, por ejemplo “Gemini CLI”.
   - **Comando**: el programa que se inicia, por ejemplo `gemini`, o una ruta completa.
   - **Argumentos**: lo que lo inicia en modo ACP, por ejemplo `--acp`.
   - **Entorno (opcional, NOMBRE=valor por línea)**: ajustes que necesita el programa, como una variable con una clave de API.
3. Haz clic en **Guardar**.

El comando debe iniciar el agente en modo ACP, comunicándose por su entrada y salida estándar.

### Agentes que configuras en su propio programa

Algunos agentes de la lista son programas que configuras tú, y varias cosas difieren de los que la app instala por ti:

- Su fila en **Más agentes** muestra el comando o la dirección para instalarlos. La app no ejecuta por ti un script de la web (solo el instalador de Google, cuando inicias sesión en Antigravity CLI): instálalo tú, en la [Terminal](/terminal) o como indique la fila.
- Inicia sesión una vez en el programa propio del agente, también en la Terminal (por ejemplo, ejecuta su comando y sigue su inicio de sesión, o elige allí su modelo). A partir de entonces la app lo inicia. Guarda sus propias sesiones y su memoria en su propia carpeta, y sus tarjetas de aprobación son las que él ofrece.
- Uno de ellos se conecta a una pasarela propia: configúrala primero, con el comando de configuración del propio agente, y mantén la pasarela en funcionamiento.
- Cuando un agente no habla ACP por sí mismo, necesita un adaptador ACP. La app instala el adaptador junto con el agente, ambos con npm en su propia carpeta, sin ejecutar sus scripts de instalación. Un agente que instalaste tú se usa cuando está en el PATH.
- Un agente que no admite servidores MCP funciona solo con sus propias herramientas: las herramientas de la app (páginas, búsqueda…) no le llegan, y la sesión lo dice al empezar. Aun así recibe con el primer mensaje las pautas de la app, las notas de memoria y las habilidades.

### Qué pueden y qué no pueden hacer aquí los agentes ACP

La app abre una sesión en la carpeta que eliges, muestra los mensajes y pasos del agente, y te pregunta siempre que el agente pide permiso. Algunas cosas funcionan de forma distinta a Claude Code y Codex:

- Los mensajes que envías mientras trabaja, y **Enviar ahora** en un mensaje en cola, se unen al turno en curso. Custom, Antigravity CLI, Grok Build y Hermes dirigen el turno sobre la marcha sin cancelarlo, y los agentes que solo admiten una instrucción a la vez detienen el paso actual y continúan de inmediato con tu mensaje.
- Un agente que no puede reabrir sesiones anteriores empieza de cero cuando continúas una antigua, sin la conversación previa. La sesión lo indica. Lo mismo ocurre cuando un agente podía reabrir una sesión antes pero ya no puede: continúa de cero, con una nota, en lugar de fallar.
- Las imágenes que adjuntas le llegan solo si acepta imágenes.
- Las bifurcaciones y los traspasos no están disponibles (Custom tiene bifurcaciones). Los objetivos sí: el bucle propio de la app los dirige para todos los agentes.
- Antigravity CLI se ejecuta solo en sesiones que tú empiezas y como subagente, con un solo inicio de sesión (consulta [Antigravity CLI](#antigravity-cli)).
- Las herramientas de la app (páginas, búsqueda, memoria…) llegan a un agente como un servidor MCP: por dirección cuando el agente lo acepta, y si no, mediante un pequeño programa que la app inicia para él.
  - Un agente que las nombra como las conoce la app (Grok Build y Antigravity CLI lo hacen) las usa sin preguntar.
  - Un agente que no acepta ninguna funciona solo con sus propias herramientas, pero aun así recibe las pautas, las notas de memoria y las habilidades.

## Comprueba que tus agentes funcionan como Hydor espera

Los programas de los agentes se actualizan con frecuencia, y una actualización puede quitar algo en lo que Hydor se apoya (preguntar antes de escribir un archivo, leer una imagen, retomar una sesión) o añadir algo que Hydor todavía no usa. [Configuración → Agentes → Comprobar agentes](/settings?s=agentchecks) prueba cada programa de agente instalado aquí con las mismas comprobaciones breves y marca cada lugar donde uno difiere de lo que Hydor espera de él.

![Configuración, Comprobar agentes: lo que cuesta una ejecución antes de que empiece, los programas que se van a probar, el botón Ejecutar las comprobaciones y la comprobación semanal](images/agents-models-checks.webp)

Cada programa pasa por estas comprobaciones en una copia de prueba de Hydor propia, donde no hay ninguna de tus sesiones, proyectos ni memoria, con su modelo más económico y con el menor esfuerzo. Custom se ejecuta con el modelo que elegiste para su nivel Rápido cuando ese modelo viene de tu plan de Claude o de Codex. Sus modelos que necesitan una clave no se prueban, porque las comprobaciones nunca copian tus claves; la fila lo indica.

Las comprobaciones:

- **Inicia y responde**: inicia una sesión y responde un mensaje breve.
- **Herramienta de Hydor**: usa una de las herramientas propias de Hydor e informa de lo que devolvió.
- **Pide aprobación**: pregunta antes de escribir un archivo, y lo escribe una vez que lo permites.
  - Primero se pone la sesión en el modo que pregunta, y la comprobación espera hasta que la sesión lo confirma; si ese modo no se puede establecer, la comprobación no se prueba y no cuenta como un fallo.
  - El mensaje le dice que pida aprobación cuando la necesite; un programa cuyo modelo ni pregunta ni escribe (se rindió) tampoco se prueba, y eso no es una diferencia con lo que Hydor espera.
- **Respeta un rechazo**: deja el archivo sin escribir cuando le dices que no, y continúa. Se ejecuta en el mismo modo.
- **Lee una imagen**: mira una imagen pequeña y nombra su color.
- **Se detiene a mitad de un turno**: detiene una respuesta larga cuando se lo pides, y acepta el siguiente mensaje.
- **Se reanuda tras un reinicio**: después de que Hydor y el programa se reinicien, todavía sabe lo que se le dijo. La comprobación primero espera hasta que la sesión vuelve a mostrar su conversación anterior, y lee solo la respuesta a su propio mensaje.
- **Forks**: una copia de la conversación sabe lo que había antes. Si la copia no nombra la palabra clave al principio, se le pregunta una vez más.
- **Informa del uso**: dice lo que usaron sus turnos.
- **Cambia de modelo** y **Cambia de esfuerzo**: pasa a otro modelo, o a otro esfuerzo, en medio de una sesión y sigue respondiendo.

Cada una se juzga por lo que ocurrió, nunca por lo que el programa dice de sí mismo: el archivo existe o no existe, la respuesta nombra el color, la herramienta aparece en la conversación.

### Ve lo que cuesta una ejecución y luego ejecútala

1. Abre [Configuración → Agentes → Comprobar agentes](/settings?s=agentchecks). **Lo que cuesta esta ejecución, antes de que empiece** muestra cuántas llamadas al modelo hace la ejecución, los tokens que lee y escribe, a cuánto equivale aproximadamente a precios de API y lo máximo que puede tardar (una ejecución tarda unos minutos).
   - Los tokens leídos incluyen los que están en caché: cada llamada vuelve a leer las instrucciones propias del programa y las herramientas de Hydor, así que la cifra es grande.
   - Cuando un programa ya se ha comprobado antes, las cifras son lo que realmente usó su última ejecución.
   - Claude Code, Codex, Grok Build y Antigravity CLI usan sus planes, así que para ellos los dólares son lo que costarían los mismos tokens a precios de API.
2. Desmarca un programa para dejarlo fuera de la ejecución; las cifras se ajustan.
3. Haz clic en **Ejecutar las comprobaciones**. La página indica en qué programa y en qué comprobación va. **Detener** termina la ejecución y todos los programas que inició.

Nada de la ejecución permanece en tus sesiones ni en los historiales propios de los programas:

- Hydor deja las sesiones de una comprobación fuera de tu lista mientras se ejecuta, y las elimina cuando termina o se detiene (a menos que conserves la carpeta de prueba con `--keep`).
- Primero espera hasta que todos los programas de la ejecución hayan terminado de verdad, ya que un programa puede escribir su historial una vez más sobre la marcha, y la ejecución indica cuántos archivos y carpetas eliminó.
- Lo que dejó una ejecución que fue interrumpida a la fuerza se elimina cuando empieza la siguiente ejecución, y un poco después de que arranque la app.

### Lee el resultado

**Resultado** es una tabla con una fila por programa y una columna por comprobación:

- ✓ funciona;
- ✗ no funciona;
- – el programa no puede hacerlo (o Hydor no lo ofrece para ese programa);
- · no se probó (una comprobación anterior que necesita no se superó).

Una celda con un círculo alrededor difiere de lo que el código de Hydor dice que hace ese programa. Haz clic en una celda para ver qué ocurrió y qué dice Hydor. Las diferencias se enumeran debajo de la tabla, cada una de uno de tres tipos:

- **No funciona**: Hydor lo espera, y no funcionó.
- **No está**: Hydor lo espera, y el programa dice que no puede.
- **Funciona más allá de lo que Hydor ofrece**: funciona, aunque Hydor no lo ofrece para ese programa (un fork de Gemini CLI, por ejemplo).

Un programa que no está instalado, no tiene la sesión iniciada o no está configurado lo indica en su fila. Después de la tabla, la página indica lo que usó la ejecución. **Ejecuciones anteriores** conserva las últimas doce, cada una abierta como su tabla.

### Ejecútalo cada semana

Activa **Comprobar cada semana** para que las comprobaciones se ejecuten solas en el **Día y hora** que elijas.

- Con **Solo después de que se actualice un programa** activado, se omite una semana en la que ni Hydor ni ningún programa tienen una versión nueva.
- Cuando una ejecución semanal encuentra una diferencia que la ejecución anterior no tenía, o una que ha desaparecido, o un programa que se actualizó, pone una nota en tu [Bandeja de entrada](/inbox) que las enumera, y **Descartar** aparta la nota.
- **Dejar fuera** omite los programas que no quieres que se prueben.
- La ejecución semanal usa tus planes, así que está desactivada hasta que la actives.

## De dónde vienen los modelos de Custom

Custom ejecuta los modelos de tus planes de Claude, ChatGPT y Grok, modelos en esta computadora y modelos en la nube, con las mismas herramientas, habilidades y servidores MCP que los demás agentes. Elige Custom en la página de inicio y luego el modelo. Vienen de tres lugares:

- **Tus suscripciones**: los modelos de tus planes de Claude, ChatGPT y Grok, a través de los inicios de sesión de Claude Code, Codex y Grok Build en esta computadora.
  - No hay nada que configurar salvo el inicio de sesión. El menú **Modelo** de Custom ofrece entonces:
    - Claude Opus, Fable, Sonnet y Haiku (siempre el más nuevo de cada uno), cuando Claude Code tiene la sesión iniciada;
    - los modelos que lista tu plan de ChatGPT (por ejemplo GPT-6 Luna), cuando Codex tiene la sesión iniciada con ChatGPT;
    - los modelos que Grok lista para él, cuando Grok Build tiene la sesión iniciada en un plan de Grok.
  - Un programa sin ninguna cuenta con la sesión iniciada pierde sus modelos en el menú hasta que inicies una. Codex con la sesión iniciada con una clave de API en lugar de ChatGPT no presta ninguno, y tampoco Grok Build con una clave de API de xAI.
  - Usan el uso de tu plan, no una clave de API ni dinero por token, así que una sesión de Custom con uno de ellos muestra $0 en esos pasos (Grok Build también hace una pequeña llamada para un título con cada paso, con cargo a tu plan).
  - Los modelos de Grok no aceptan imágenes: se les describen. Google no permite esto para los planes de Google AI: usa Antigravity CLI en una sesión.
  - El menú **Esfuerzo** ofrece a cada uno los esfuerzos que su programa lista para él; mientras está elegido **Predeterminado**, se usa el propio del programa.
  - Primero se consulta a las cuentas con la sesión iniciada del programa que aún tienen uso disponible, como con otros trabajos puntuales: una cuenta que alcanzó su límite de uso o que cerró sesión pasa el paso a tu siguiente cuenta (con **Cambiar de cuenta en un límite** activado). Los modelos de Claude Code y de Codex son los de todas sus cuentas con la sesión iniciada en conjunto.
  - Una [sesión confidencial](/guide/sessions#keep-a-session-confidential) nunca los usa, porque se ejecutan en los servidores de Anthropic, OpenAI o xAI.
  - Consulta [Custom](/guide/custom#what-custom-is-and-when-to-use-it) para ver cómo responden.
- **En esta computadora**: modelos instalados aquí (Ollama, vLLM) y endpoints de tu red.
- **En la nube**: OpenRouter, endpoints en otros lugares y los modelos en la nube de Ollama.

Puedes elegirlos en cualquier lugar donde se puedan elegir los modelos de Custom: la página de inicio, el menú de modelos de una sesión, los niveles de Custom, el modelo auxiliar y el modelo de un agente o de una app.

[Configuración → Agentes → Modelos](/settings?s=models) tiene todo lo que necesitan los modelos de Custom. La página tiene siete partes, de arriba abajo:

- **Modelo auxiliar**: el modelo para los trabajos pequeños de la app.
- **Niveles**: un modelo para cada tipo de trabajo (consulta [Niveles: un modelo para cada tipo de trabajo](#tiers-a-model-for-each-kind-of-job)).
- **Tus suscripciones**: una fila para cada uno de Claude Code, Codex y Grok Build, con los modelos que presta a Custom. Una fila puede decir:
  - «Sesión cerrada: inicia sesión de nuevo para usar estos modelos», con un enlace a **Cuentas**;
  - «No instalado en esta computadora»;
  - para un Grok Build que aún no está vinculado, «Aún no vinculado: inicia sesión para usar sus modelos», con un botón **Cuentas**.
- **En esta máquina**: lo que tiene esta computadora y los modelos instalados aquí.
- **Añadir un modelo de Hugging Face**: busca, comprueba e instala modelos abiertos.
- **OpenRouter**: cientos de modelos con una sola clave, en tres grupos: tu clave, los modelos que añadiste y una búsqueda para añadir más.
- **Entornos de ejecución y endpoints**: Ollama, vLLM, otros servidores compatibles con OpenAI y un token de Hugging Face.

En el menú **Modelo** de Custom, los modelos se agrupan bajo **Tus suscripciones**, **En esta computadora** y **En la nube**, y cada fila indica por dónde llega: «Claude Code», «Codex», «Grok Build», «OpenRouter», «Ollama», «vLLM» o el nombre de un endpoint. Pasa el cursor sobre un modelo para ver dónde se ejecuta y cuánto lee de una vez, por ejemplo «OpenRouter · 128K context» o «vLLM, on this machine · 32K context · starts when used». Las listas se actualizan solas cada minuto.

## Elige el modelo auxiliar

El modelo auxiliar hace pequeños trabajos junto a tus sesiones, fuera de cualquier conversación:

- poner nombre a cada sesión nueva a partir de tu petición (su título en la barra lateral);
- revisar los pasos en el modo Auto de Custom y juzgar las comprobaciones de un objetivo que un revisor debe encontrar verdaderas (un revisor es un modelo que no hizo nada del trabajo, y en una sesión confidencial es un modelo en esta computadora);
- ordenar la memoria una vez al día más o menos, aprender de las conversaciones desde entonces y poner título a las notas del índice con el que empiezan los agentes;
- responder una pregunta sobre una página web que tiene abierta el navegador;
- leer los filtros (sitios, fechas, tipos de páginas, idiomas) que indican las palabras de una búsqueda web, antes de que Naget Search busque (consulta [Cómo buscan los agentes en la web](/guide/web#how-agents-search-the-web));
- describir imágenes para un modelo de Custom que no puede verlas;
- escribir un mensaje de commit, la descripción de un pull request y su guía de lectura, un comando de terminal a partir de tus palabras y el código de dibujos y gráficos;
- resumir una respuesta larga de un subagente de Hydor;
- redactar una app o una tarea programada a partir de una sesión;
- el modo de voz de manos libres.

Abre [Configuración → Agentes → Modelos](/settings?s=models&find=Helper%20model) y haz clic en el menú **Modelo** del grupo **Modelo auxiliar** (su (i) enumera los trabajos pequeños).

![Configuración, Modelos, Modelo auxiliar: el menú Modelo, establecido en Automático](images/agents-models-helper.webp)

- **Automático** (el valor predeterminado): Claude Haiku a través de Claude Code, o Codex cuando Claude Code no puede responder. El diagrama de abajo muestra el orden.
- Cualquiera de los modelos de Custom, agrupados como en el menú **Modelo** de Custom (**Tus suscripciones**, **En esta computadora** y **En la nube**), con lo que lo ofrece (Claude Code, Codex, OpenRouter, Ollama, vLLM o el nombre de un endpoint) y «sees images» para los que pueden ver.
  - Un modelo de tu plan de Claude, ChatGPT o Grok también puede ser el auxiliar: responde a través de Claude Code, Codex o Grok Build con el uso de tu plan.

En **Automático**, un trabajo sigue este camino:

```mermaid
flowchart TD
  A[Un trabajo pequeño para el modelo auxiliar] --> B[Cuentas de Claude Code: con la sesión iniciada y con uso disponible primero]
  B -- no puede responder --> C[Cuentas de Codex, de la misma manera]
  C -- no puede responder --> D[Uno de tus modelos de Custom]
  D --> E[El nivel Rápido de Custom, luego Estándar, si no el más barato que añadiste]
  D -- ninguno pudo --> F[Una tarjeta te pide iniciar sesión de nuevo, o un error explica el motivo de cada uno]
```

Cómo funciona:

- Solo se consulta a los programas en los que tienes la sesión iniciada: uno en el que no la tienes nunca se inicia.
- Primero se consulta a las cuentas con la sesión iniciada que aún tienen uso disponible; una cuenta que alcanzó su límite de uso pasa la pregunta a la siguiente (con **Cambiar de cuenta en un límite** activado), y una cuenta con la sesión cerrada se omite.
- Cuando ninguno de los dos programas puede responder, o no tienes la sesión iniciada en ninguno, uno de tus modelos de Custom hace el trabajo (el que nombra el nivel **Rápido** de Custom, luego **Estándar**, si no el más barato que añadiste).
  - Los modelos de tus planes de Claude y ChatGPT se omiten aquí, ya que pasan por esos mismos dos programas.
  - Los modelos de un plan de Grok vinculado sí cuentan, ya que Grok Build es otro programa.
- Una pregunta larga va primero a un modelo que pueda leerla entera.
- Solo cuando nada pudo hacerlo, una tarjeta te pide iniciar sesión de nuevo en un programa que usaste aquí (consulta [Cuando se cierra la sesión de una cuenta](#when-an-account-is-signed-out)). Si nunca configuraste ninguno de los dos y no has añadido ningún modelo, el error indica que añadas uno en [Configuración → Modelos](/settings?s=models) o que configures Claude Code o Codex.
- Cuando nada responde, el error explica el motivo de cada uno: «You've hit your weekly limit», un modelo que tu plan de Codex no ofrece…

A través de Claude Code o Codex, Automático no puede mirar imágenes; cuando no tienes la sesión iniciada en ninguno de los dos, consulta a uno de tus modelos de Custom que vea imágenes. Si usas Custom con un modelo que no ve imágenes, elige un modelo auxiliar que vea imágenes, o Custom no podrá hacer describir tus imágenes.

## Ver qué puede ejecutar esta computadora

La sección **En esta máquina** de [Configuración → Agentes → Modelos](/settings?s=models&find=On%20this%20machine) empieza con un resumen de esta computadora:

- **Gráficos**: las tarjetas gráficas (GPU) y su memoria; en una Mac con Apple silicon, su chip («Apple M3 Max», cuyos gráficos comparten la memoria de la computadora); o «Sin GPU» (los modelos se ejecutan entonces en el procesador).
- **Memoria y disco**: la memoria de la computadora, total y libre, y el espacio libre del disco con lo que ocupan los modelos instalados.
- **Se ejecuta con**: si **Ollama** y **vLLM** están instalados, con sus versiones, o un enlace para instalarlos.
- Con una tarjeta gráfica, qué tamaño de modelo cabe: «Caben unos 30B de parámetros a 4 bits en una GPU» (en una Mac: «Caben unos 40B de parámetros a 4 bits»). Los parámetros son una medida del tamaño de un modelo; 4 bits es una forma comprimida habitual que necesita aproximadamente una cuarta parte de la memoria.

Debajo:

- **Descargas en curso**, cada una con una barra de progreso, cuánto se ha completado y si es para Ollama o vLLM. **Cancelar** detiene una. Una descarga fallida o cancelada muestra el motivo, con **Descartar**.
- **Modelos instalados** (los primeros, y luego **Mostrar todo**), cada uno con su entorno de ejecución (Ollama o vLLM), tamaño, detalles (como su tamaño y compresión en los modelos de Ollama), «ve imágenes» cuando es el caso, y si está en ejecución.
  - Un modelo de vLLM tiene **Inicio** y **Detener**. Se inicia solo cuando una sesión lo usa por primera vez (el primer inicio tarda un minuto o dos):
    - en la tarjeta gráfica con más memoria libre (a 8 bits cuando no cabría tal como está);
    - o repartido entre 2, 4 u 8 tarjetas cuando ninguna tiene espacio suficiente para él («ejecutándose en las GPU 1, 2»);
    - en una Mac, en su Apple silicon.
  - Sigue ejecutándose, incluso si la app se reinicia, hasta que hagas clic en **Detener**. Si no puede iniciarse, el motivo aparece debajo.
  - **Quitar**, en el menú **⋯** del modelo, elimina los archivos del modelo de esta computadora, después de que confirmes. Puedes volver a instalarlo más tarde.

Cuando aún no hay ninguno: «Aún no hay modelos aquí: añade uno desde Hugging Face más abajo».

## Añadir un modelo de Hugging Face

Hugging Face es el sitio principal de modelos abiertos. El grupo [Añadir un modelo de Hugging Face](/settings?s=models&find=Add%20a%20model%20from%20Hugging%20Face) (sugeridos para esta computadora, o búsqueda en todo el sitio) sugiere algunos, busca en él y te dice, antes de descargar nada, cómo se ejecutaría cada modelo en esta computadora.

![Configuración, Modelos, Añadir un modelo de Hugging Face: los modelos sugeridos para esta computadora, cada uno con cómo se ejecutaría y un botón Instalar, y el cuadro de búsqueda](images/agents-models-huggingface.webp)

### Sugeridos para esta computadora

Antes de buscar, el grupo muestra los modelos que la app recomienda y que se ejecutan en esta computadora, según lo que tenga:

- **LFM3-VL 2B** (Liquid AI): pequeño y rápido, y lee imágenes. Se ejecuta en casi cualquier computadora.
- **Gemma 4 12B** (Google): un modelo versátil y capaz que lee imágenes, para una computadora con una buena tarjeta gráfica.
- **Flint** (Recursive): pensado para agentes de programación, para una Mac con Apple silicon y 32 GB o más.
- **GLM-5.3 Flash** (Z.ai): entre los modelos abiertos más potentes, para un servidor con varias tarjetas gráficas grandes.

Cada uno muestra si se ejecuta bien o lento aquí, cómo se ejecutaría («vLLM a 8 bits, en la GPU 0», «vLLM, repartido entre 2 GPU», «vLLM, en Apple silicon»), su tamaño de descarga y **Instalar**. **Lo mejor aquí** marca el más potente de los que se ejecutan bien.

- Se ejecutan con vLLM de forma predeterminada; una computadora que no tiene ni una tarjeta gráfica NVIDIA ni Apple silicon recibe en su lugar la versión para Ollama del modelo pequeño.
- Aparece un aviso cuando lo que los ejecuta aún no está configurado («vLLM no está configurado», «Ollama no se está ejecutando»): consulta [Conectar Ollama, vLLM u otro endpoint](#connect-ollama-vllm-or-another-endpoint).
- La fila **2 más para computadoras más grandes** (o el número que sea) muestra los demás, con lo que necesita cada uno.
- El recorrido de bienvenida sugiere los mismos.

### Buscar y filtrar

1. Escribe en **Busca en Hugging Face o pega org/nombre**: un nombre como `qwen3`, o el nombre completo de un modelo (`org/name`) o su dirección de huggingface.co. Antes de escribir, sugiere algunos nombres, o **ver los más descargados**.
2. Reduce la lista con los filtros (puedes combinarlos):
   - **Se ejecuta bien aquí**: solo los modelos que se ejecutarían bien en esta computadora.
   - **GGUF · Ollama**: modelos en formato GGUF, que ejecuta Ollama.
   - **vLLM**: modelos en formato safetensors, que vLLM ejecuta en una tarjeta gráfica.
   - **Ve imágenes**: modelos que también leen imágenes.
3. Cambia el orden con el menú de la derecha: **Más descargados**, **Tendencias**, **Más gustados** o **Más reciente**.

Obtienes hasta 40 modelos, los primeros ocho al principio y **Mostrar todo** para el resto. Un modelo que escribiste con su nombre completo aparece primero, aunque la búsqueda no lo incluya, y al pulsar Intro se comprueba de inmediato.

Cada fila muestra el autor y el nombre, su formato (**GGUF** o **vLLM**), **Imágenes** si ve imágenes, **Restringido** si su autor te pide aceptar antes unos términos, su tamaño en parámetros, las descargas de los últimos 30 días, los «me gusta» y cuándo cambió por última vez.

### El primer veredicto

Debajo de cada modelo, una etiqueta de color da una primera estimación basada solo en su tamaño:

- **Se ejecuta bien con vLLM** o **Se ejecuta bien con Ollama**, con una velocidad aproximada («unos 40 tokens/s»; un token es un fragmento de una palabra): cabe en la memoria de tu tarjeta gráfica.
- **En el procesador, lento** o **En el procesador, muy lento**: solo cabe en la memoria de la computadora, así que se ejecuta en el procesador. Solo Ollama puede hacerlo.
- **Demasiado grande para esta computadora**: no cabe, o la descarga no cabe en el disco.
- **A 4 bits con Ollama: se ejecuta bien…**: el modelo tal como está almacenado es demasiado grande, pero su versión comprimida a 4 bits se ejecutaría bien con Ollama.

Pasa el cursor sobre la etiqueta para ver las cifras en que se basa.

### Comprobar antes de descargar

Haz clic en **Comprobar** en un modelo para ver exactamente cómo se ejecutaría aquí. El panel muestra su tamaño, cuánto lee de una vez (su contexto), si ve imágenes y, después:

- Para un modelo GGUF: «Se ejecuta con Ollama», y cada tamaño disponible (los archivos más pequeños sacrifican un poco de calidad a cambio de velocidad y memoria), del más pequeño al más grande.
  - Cada línea indica su veredicto, la memoria que necesita, aproximadamente qué tan rápido se ejecutaría y el tamaño de descarga, con un botón **Instalar**.
  - Instalar aparece en gris mientras Ollama no se esté ejecutando aquí, o en un tamaño demasiado grande.
- Para un modelo de vLLM: «Se ejecuta con vLLM, que lo inicia en una GPU cuando una sesión lo usa», las mismas cifras, notas sobre qué tarjeta gráfica usaría y un botón **Descargar**.
  - Si vLLM no está instalado, o tu vLLM aún no puede ejecutar este tipo de modelo, lo indica.
  - Cuando existe una versión GGUF, ofrece **comprobar** para esa en su lugar.
- Para cualquier otro caso: «No hay pesos que esta app pueda ejecutar (safetensors para vLLM, GGUF para Ollama)».

Las cifras suponen una conversación de hasta unos 32.000 tokens, la longitud que se da a un modelo en esta computadora. **Cerrar** pliega el panel.

### Instalar y qué ocurre después

Haz clic en **Instalar** (Ollama) o **Descargar** (vLLM). La descarga aparece en **En esta máquina** con su progreso. Cuando termina, el modelo aparece en el menú **Modelo** de Custom.

- Una descarga de vLLM que se interrumpió continúa donde se quedó cuando lo intentas de nuevo.
- Un modelo de vLLM demasiado grande para cualquier tarjeta gráfica se almacena a 8 bits (FP8) al iniciarse, lo que reduce a la mitad la memoria que ocupan sus pesos con poca pérdida (tarjetas de la serie RTX 30 de NVIDIA y A100 en adelante).
- Si aun así no cabe, se reparte entre varias tarjetas, si entre todas tienen espacio.

### Modelos restringidos y privados

Algunos autores piden que aceptes primero sus términos; sus modelos muestran **Restringido**. Acepta los términos en la página del modelo en huggingface.co y luego añade un token de Hugging Face (consulta [Token de Hugging Face](#hugging-face-token)). Los modelos privados también necesitan el token.

## Usar modelos a través de OpenRouter

OpenRouter (openrouter.ai) te da cientos de modelos de muchos autores con una sola clave, que se paga por uso.

![Configuración, Modelos, OpenRouter: tu clave, los modelos que añadiste y los modelos sugeridos para añadir](images/agents-models-openrouter.webp)

### Añadir tu clave

1. Obtén una clave en openrouter.ai (el enlace de la sección te lleva allí).
2. En [Configuración → Agentes → Modelos](/settings?s=models&find=OpenRouter), haz clic en **Añadir clave** en la fila **Tu clave de OpenRouter**, pégala en **Tu clave de OpenRouter: sk-or-…** en el diálogo y haz clic en **Guardar**.

La fila muestra entonces **Conectado a OpenRouter** con el principio y el final de tu clave. **Quitar clave**, en su menú **⋯**, olvida la clave. La clave se queda en el servidor y no se vuelve a mostrar.

También puedes añadirla cuando se necesite por primera vez: un agente que va a crear una imagen, un dibujo, un video o un sonido sin ella te la pide en una tarjeta de la conversación ([Cuando un agente necesita la clave de OpenRouter](/guide/documents-voice#when-an-agent-needs-the-openrouter-key)), y las herramientas de IA de los editores la piden en su diálogo. En ambos casos se guarda aquí.

### Modelos sugeridos

Antes de buscar, **Sugeridos**, en el grupo **Añadir modelos de OpenRouter**, muestra cuatro modelos para Custom, cada uno con su motivo:

- **GPT-6 Luna** (Rápido y barato)
- **Grok 4.7** (Bueno, con menos rechazos)
- **GPT-6.1 Sol** (Mejor)
- **Claude Opus 5.5** (El mejor en general)

**Añadir** pone uno en los selectores. Para imágenes, música, voces y videos, las opciones de la app son Seedream 5.0 Pro (y Flash, más rápido y barato), Lyria 3 Pro, Seed Audio 1.0 y Seedance 2.5: consulta [Configuración → Capacidades → Imágenes, video y audio](/settings?s=images).

### Buscar en el catálogo

En el mismo grupo, escribe en **Buscar en OpenRouter: deepseek, qwen, claude…**, o haz clic en uno de los nombres sugeridos, o en **ver los más nuevos**. Filtros:

- **Llamadas a herramientas**: modelos que llaman a herramientas de forma nativa, la manera en que Custom las usa mejor (**Mejor coincidencia** los pone primero).
- **Ve imágenes**
- **Razonamiento**: modelos que piensan antes de responder.
- **Libre**

El menú de la derecha ordena los resultados: **Mejor coincidencia** (mientras buscas por nombre), **Más reciente**, **Más barato** o **Contexto más largo**. Obtienes hasta 50 modelos, los primeros ocho al principio y **Mostrar todo** para el resto.

Cada modelo muestra su autor, su nombre y sus etiquetas:

- **Último** (siempre la versión más reciente del autor);
- **Nueva** (publicado en las últimas tres semanas);
- **Libre**;
- **Razonamiento**;
- **Imágenes**;
- **Sin herramientas nativas** (Custom entonces describe sus herramientas en las instrucciones y lee sus llamadas en su texto).

Debajo: cuánto lee de una vez («128K de contexto»), su respuesta más larga («16K de salida»), su precio por millón de tokens de entrada y de salida, el mes en que se publicó, una descripción breve y su nombre en OpenRouter.

### Añadir modelos a los selectores

Haz clic en **Añadir** en un modelo. Su fila dirá entonces **Añadido**, y el modelo aparecerá en el grupo **Tus modelos de OpenRouter** («En los selectores de modelos») encima de la búsqueda y en el menú **Modelo** de Custom. Haz clic en la × de uno de ellos para quitarlo de los menús. Hasta que añadas al menos uno, OpenRouter no ofrece modelos («Añade al menos un modelo para usar OpenRouter»).

### Esfuerzo para los modelos de OpenRouter

Un modelo que razona ofrece, en el menú **Esfuerzo**, los esfuerzos que OpenRouter indica para él, entre **Ninguno** (sin razonamiento), **Minimalista**, **Bajo**, **Media**, **Alto**, **Xhigh** y **Máximo**.

- Custom pide un esfuerzo medio mientras esté elegido **Predeterminado**, y el esfuerzo que elijas en los demás casos.
- Un modelo cuyos esfuerzos no incluyen el medio conserva su propio valor predeterminado.
- Un modelo que no indica ninguno no tiene ajuste de **Esfuerzo** y se le pide un esfuerzo medio.

## Conectar Ollama, vLLM u otro endpoint

El grupo **Entornos de ejecución y endpoints** conecta los programas que ejecutan modelos. Ábrelo en [Configuración → Agentes → Modelos](/settings?s=models&find=Runtimes%20and%20endpoints).

![Configuración, Modelos, Entornos de ejecución y endpoints: Ollama y vLLM con sus versiones y direcciones, el botón Añadir endpoint y la fila del token de Hugging Face](images/agents-models-endpoints.webp)

### Ollama

Ollama es un programa gratuito que ejecuta modelos en tu computadora, en la tarjeta gráfica o en el procesador. Su fila dice "running" con su versión, o "not running at this address" con un enlace **Instalar Ollama**. Su dirección es `http://127.0.0.1:11434` a menos que la cambies: escribe otra en el campo y junto a él aparece **Guardar**. Todos los modelos de ese Ollama aparecen en la lista de modelos de Custom, incluso los que descargaste fuera de la app.

### vLLM

vLLM es un servidor rápido para modelos en tarjetas gráficas NVIDIA, y es la forma en que se ejecutan aquí por defecto los modelos de Hugging Face. Un modelo demasiado grande para una sola tarjeta se ejecuta en él a 8 bits, o repartido entre 2, 4 u 8 tarjetas. En un Mac, vLLM funciona con Apple silicon mediante su complemento Metal (vllm-metal).

La app lo encuentra por sí sola en el PATH o en un entorno conda o venv, y muestra su versión y dónde está. Si dice "not found (pip install vllm), or give its command", instálalo, o escribe en el campo la ruta completa de su comando `vllm` y haz clic en **Guardar** (aparece cuando escribes). Deja el campo vacío para que la app lo busque por sí sola.

### Otros endpoints compatibles con OpenAI

Muchos programas y servicios responden igual que la API de OpenAI: LM Studio, el servidor de llama.cpp u otros proveedores. Para añadir uno:

1. Haz clic en **Añadir endpoint**, junto al título del grupo.
2. En el cuadro de diálogo, escribe un **Nombre**, su dirección (como `http://localhost:1234/v1`), una **Clave (opcional)** y, cuando al endpoint solo se pueda llegar a través de un proxy, un **Proxy (opcional)** como `http://localhost:7890`.
3. Haz clic en **Añadir**.

El endpoint aparece como una fila con su dirección y cuántos modelos ofrece, y "mediante un proxy" cuando tiene uno. Sus modelos aparecen en la lista de Custom como "modelo (nombre)". El lápiz lo modifica (deja **Clave** vacía para conservar la clave guardada); la × lo quita. Si añades otro endpoint con el mismo nombre, reemplaza al primero.

El proxy es una dirección `http://` o `https://`, con usuario y contraseña si los necesita (`http://user:password@host:3128`). Hydor lista los modelos del endpoint y le envía las solicitudes de Custom a través de ese proxy siempre, diga lo que diga `no_proxy`. La contraseña no se vuelve a mostrar una vez guardada. Aquí no se admite un proxy `socks5://`.

Haz clic en **Definir lo que puede hacer cada modelo** bajo la fila para ver sus modelos, cada uno con dos opciones: **Ve imágenes** y **Esfuerzo de razonamiento**. Cada una puede ser **Automático**, **Sí** o **No**. Un modelo que razona tiene una tercera, **Niveles de esfuerzo**.

- Un modelo que ve imágenes recibe las capturas de pantalla y las imágenes como imágenes, mientras que uno que no las ve recibe una descripción de ellas (consulta [Imágenes para modelos que no ven](/guide/custom#images-for-models-that-dont-see)).
- Un modelo que razona ofrece sus niveles en el menú **Esfuerzo** (Low, Medium y High, a menos que definas otros), y Custom envía el que elijas como `reasoning_effort`, el ajuste que aceptan los servidores compatibles con OpenAI (no se envía nada mientras esté elegido **Predeterminado**).
- **Automático** sigue lo que el endpoint dice del modelo, y el menú muestra de qué se trata: los servidores que describen sus modelos (al estilo de OpenRouter, el de Mistral y otros) lo indican en su lista de modelos, y para una pasarela LiteLLM Hydor también consulta su información de modelos, con la misma clave.
- Un endpoint que no dice nada cuenta como no: define **Sí** para los modelos que sabes que ven imágenes o razonan. Lo que definas se conserva cuando vuelvas a añadir el endpoint.

Para cambiar los niveles de un modelo, haz clic en **Niveles de esfuerzo** junto a él:

- Marca los que acepta entre `none`, `minimal`, `low`, `medium`, `high`, `xhigh` y `max`, o escribe en **Otro nivel** otro que acepte el endpoint y haz clic en **Añadir** (una sola palabra; siempre queda al menos un nivel marcado).
- **Usar low, medium y high** restablece los tres habituales.
- Qué niveles acepta un modelo lo decide su servidor: si rechaza uno, Custom vuelve a enviar la solicitud sin él, y el modelo se ejecuta con su propio valor predeterminado.

Una [sesión confidencial](/guide/sessions#keep-a-session-confidential) puede usar un endpoint cuya dirección sea esta computadora o tu red privada: `localhost`, `127.0.0.1`, `::1`, `10.…`, `192.168.…`, `172.16.…` a `172.31.…`, o un nombre que termine en `.local`. Cualquier otra dirección cuenta como en línea, incluso una que lleve a tu propio servidor: usa en su lugar su dirección privada. Lo mismo vale para la dirección de Ollama, y los modelos en la nube de Ollama (sus nombres terminan en "cloud") siempre cuentan como en línea.

### Token de Hugging Face

Un [token de Hugging Face](/settings?s=models&find=Hugging%20Face%20token) permite a la app descargar modelos restringidos o privados (la fila dice "Only for gated or private models"). Crea uno en la configuración de tu cuenta de Hugging Face, haz clic en **Añadir token**, pégalo en el cuadro de diálogo (empieza por `hf_`) y haz clic en **Guardar**. Después la fila muestra su inicio y su final, con **Quitar token** en su menú **⋯**.

## Pregunta a un agente

- "¿Qué programas de agentes están instalados aquí? Instala Gemini CLI."
- "¿Claude Code y Codex están actualizados? Actualízalos ahora."
- "Añade OpenCode a mis agentes."
- "¿Dónde vinculo mi suscripción de Grok a Hydor?"
- "Muéstrame cómo vincular mi plan Google AI Pro mediante Antigravity CLI."
- "¿Antigravity CLI está instalado aquí y tengo la sesión iniciada en él?"
- "¿Por qué una tarea programada no puede usar Antigravity CLI?"
- "Deja que Antigravity CLI revise este cambio."
- "¿Qué modelos significan Rápido, Estándar, Mejor y Máximo para Antigravity CLI y Grok Build?"
- "Añade una segunda cuenta de Grok para el trabajo y empieza mi próxima sesión con ella."
- "Codex solo llega a la red a través de mi proxy en http://localhost:7890: configúralo para mi cuenta de Codex."
- "¿Qué variables de entorno tiene mi cuenta de Claude Code del trabajo?"
- "Envía las solicitudes del endpoint de mi gateway a través del proxy en http://localhost:7890."
- "¿Cuál de mis cuentas de Claude tiene más uso disponible?"
- "Haz que Hydor vuelva a elegir la cuenta para mis nuevas sesiones de Claude Code."
- "Empieza mi próxima sesión de Grok con esfuerzo xhigh."
- "Ofrece los niveles de esfuerzo low, high y xhigh para el modelo gpt de mi endpoint de pasarela."
- "¿Cuánto me queda de mi plan de Grok esta semana?"
- "Usa todas mis cuentas de Grok: cuando una llegue a su límite, sigue con otra."
- "Añade Gemini CLI y Goose a mis agentes y dime qué me falta por instalar."
- "Busca en Hugging Face un modelo que funcione bien en esta computadora y que vea imágenes, compruébalo e instala el mejor tamaño."
- "Añade a mis modelos el modelo más reciente de DeepSeek desde OpenRouter." (una vez configurada tu clave de OpenRouter)
- "Haz que el modelo auxiliar sea uno que vea imágenes."
- "Usa Sonnet de mi plan de Claude en una sesión de Custom y muéstrame cuánto cuesta."
- "¿Cuáles de mis planes prestan sus modelos a Custom? Haz que el modelo más reciente de mi plan de Grok sea el modelo auxiliar."
- "Detén el modelo de vLLM que se está ejecutando para liberar la tarjeta gráfica."
- "Usa todas mis cuentas de Claude: cuando una llegue a su límite, sigue con otra."
- "Cuando se agoten todas mis cuentas de Claude, sigue con mi crédito de API."
- "¿Qué modelo usa cada nivel para Claude Code y Codex? Haz que Máximo signifique Opus para Claude Code."
- "¿Qué modelos usan los niveles de Custom y por qué Mejor está vacío?"
- "¿Por qué Hydor me pide iniciar sesión de nuevo en Claude Code?"
- "Mi cuenta de Claude Code tiene la sesión cerrada: ¿cuáles de mis sesiones la están esperando y pueden seguir con otra cuenta?"
- "Claude Code se detuvo con un error de facturación. ¿Puede esta sesión continuar con otra de mis suscripciones de Claude?"
- "Pon mi sesión de Antigravity CLI en Bypass."
- "Comprueba que cada agente que tengo instalado sigue funcionando como Hydor espera y dime primero cuánto cuesta."
- "¿Cuál de mis programas de agentes difiere de lo que Hydor espera, según la última comprobación?"
- "Ejecuta las comprobaciones de los agentes todos los lunes a las 3 de la madrugada, solo cuando algo se haya actualizado."
- "Deja a Goose fuera de las comprobaciones de los agentes."
