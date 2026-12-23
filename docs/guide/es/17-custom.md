# Custom, el agente propio de la app

Custom es el agente propio de Hydor: ejecuta los modelos de tus planes de Claude, ChatGPT y Grok, y cualquier modelo que añadas, de OpenRouter, Ollama, vLLM u otro servidor compatible con OpenAI, con las mismas herramientas, habilidades y conexiones que Claude Code y Codex. Este tema explica qué puede hacer, sus modos de permisos y cómo comprueba los comandos, el modo automático, el entorno aislado para comandos, los objetivos, cómo maneja el trabajo largo y los modelos más débiles, y su configuración.

![Configuración → Modelos: el modelo auxiliar y los modelos de esta computadora](images/custom.webp)

## Qué es Custom y cuándo usarlo

Claude Code solo ejecuta los modelos de Anthropic, y Codex solo los de OpenAI. Custom ejecuta también los modelos de tus planes de Claude, ChatGPT y Grok, mediante los inicios de sesión de Claude Code, Codex y Grok Build en esta computadora. Además ejecuta cualquier modelo que configures en [Configuración → Agentes → Modelos](/settings?s=models): modelos abiertos en tu propia computadora, modelos baratos o gratuitos a través de OpenRouter, o un servidor propio.

No hay nada que configurar para los modelos de tus planes. En cuanto un programa tiene la sesión iniciada, el menú **Modelo** de Custom ofrece sus modelos en **Tus suscripciones**:

| Sesión iniciada en esta computadora | El menú **Modelo** de Custom ofrece |
| --- | --- |
| Claude Code | Claude Opus, Fable, Sonnet y Haiku |
| Codex, con ChatGPT | los modelos que enumera tu plan de ChatGPT |
| Grok Build, con un plan de Grok | los modelos que Grok enumera para él |

Usan el uso de tu plan, no una clave de API. Consulta [Agentes, cuentas y modelos](/guide/agents-models#where-customs-models-come-from) para saber de dónde salen los modelos de Custom y cómo añadir más.

Usa Custom cuando quieras:

- un modelo que nunca salga de tu computadora (Ollama o vLLM), o una sesión entera que tampoco salga:
  - una [sesión confidencial](/guide/sessions#keep-a-session-confidential) siempre se ejecuta en Custom;
  - usa solo modelos de esta computadora o de tu propia red, nunca los modelos de tus planes, que se ejecutan en los servidores de Anthropic, OpenAI o xAI;
- un modelo concreto, como DeepSeek, Qwen, GLM o Kimi;
- las herramientas y reglas propias de Custom con un modelo de tu plan de Claude, ChatGPT o Grok, o para reducir costos, o para seguir trabajando cuando se agota uno de tus planes (con un modelo de otro origen).

Sirve para cualquier cosa: investigación, redacción, documentos y tareas cotidianas. En un proyecto de código (una carpeta con un `package.json`, `Cargo.toml`, un repositorio git y similares) trabaja como un ingeniero cuidadoso: lee antes de cambiar, sigue las instrucciones del propio proyecto y ejecuta las pruebas y comprobaciones del proyecto antes de decir que ha terminado.

Custom lee los archivos `AGENTS.md` o `CLAUDE.md` del proyecto y sigue tus [Pautas de los agentes](/guide/guidelines), como los demás agentes.

## Empezar una sesión con Custom

Eliges Custom en el menú **Opciones → Se ejecuta en** de la página de inicio y luego un modelo en **Modelo**.

![El menú Agente de la página de inicio: Claude Code, Codex y Custom («Cualquier modelo: OpenRouter, Ollama, vLLM»), dónde se ejecuta, y Modelos para Custom](images/custom-agent.webp)

1. En la página de inicio, haz clic en **Opciones → Se ejecuta en** y elige **Custom** («Cualquier modelo: OpenRouter, Ollama, vLLM»).
2. Haz clic en **Modelo** y elige uno de tus modelos, o **Automático** cuando el menú lo ofrezca.
   - Los niveles de Custom se rellenan solos con los modelos que tiene: primero los de tu plan de Claude, luego los de tu plan de ChatGPT, luego los de tu plan de Grok y después los que añadiste que no están en esta computadora.
   - Cuando su nivel Mejor nombra un modelo, una sesión en Automático empieza con él y dirige a los subagentes (consulta [Niveles: un modelo para cada tipo de trabajo](/guide/agents-models#tiers-a-model-for-each-kind-of-job)).
   - Si la lista está vacía, añade primero un modelo: **Opciones → Se ejecuta en** → **Modelos para Custom**.
3. En **Opciones**, elige **Permisos** (consulta [Elegir qué puede hacer Custom sin preguntar](#choose-what-custom-may-do-without-asking)). **Esfuerzo** se ofrece para un modelo que razona; para los demás modelos, Custom no tiene ajuste de Esfuerzo. Lo que ofrece depende del modelo:
   - un modelo de tu plan de Claude, ChatGPT o Grok: los esfuerzos que su programa enumera para él (mientras esté elegido **Predeterminado**, los del propio programa);
   - un [modelo de OpenRouter](/guide/agents-models#effort-for-openrouter-models): los esfuerzos que OpenRouter enumera para él (medio mientras esté elegido **Predeterminado**);
   - el modelo de un [endpoint](/guide/agents-models#other-openai-compatible-endpoints): sus **Niveles de esfuerzo**, cuando el endpoint indica que razona o configuras su **Esfuerzo de razonamiento** en **Sí**.
4. Escribe la tarea y pulsa Enter.

Un modelo de esta computadora servido por vLLM se inicia la primera vez que una sesión lo usa; la sesión muestra «Starting … with vLLM (the first time takes a minute or two)…».

Mientras Custom trabaja:

- Un mensaje que envías se une al turno en curso en el siguiente paso del modelo, cuando terminan las herramientas que se estén ejecutando. **Enviar ahora** en un mensaje en cola hace lo mismo.
- También puedes poner mensajes en cola para que esperen hasta que termine el turno.
- Puedes cambiar de modelo desde el menú bajo el cuadro de mensaje. Custom usa el nuevo modelo desde su siguiente paso, incluso a mitad de un turno.

## Qué puede hacer Custom

- **Archivos**: leerlos (texto con números de línea, una parte de un archivo largo cada vez, el contenido de una carpeta), crearlos, reescribirlos y editarlos, listar carpetas y buscar archivos por nombre o por su contenido.
  - Antes de reescribir un archivo completo que no ha leído en esta sesión, se le pide que lo lea primero.
- **Documentos**: los archivos PDF, Word, Excel, PowerPoint, OpenDocument, RTF y EPUB se leen como texto.
- **Imágenes**: imágenes que adjuntas, archivos de imagen que abre e imágenes de páginas web o de herramientas.
  - Un modelo que ve imágenes recibe la imagen (para el modelo de un endpoint, cuando el endpoint lo indica o configuras **Ve imágenes** en **Sí**).
  - Para uno que no las ve, el modelo auxiliar la describe (consulta [Imágenes para modelos que no ven](#images-for-models-that-dont-see)).
- **Comandos**: ejecutar comandos de shell en la carpeta de la sesión, hasta dos minutos por defecto y diez como máximo.
  - Los servidores, los observadores y otros comandos que siguen en ejecución van en segundo plano: Custom lee su salida cuando lo necesita y puede detenerlos.
  - También se detienen cuando Custom se cierra, y a su siguiente turno se le informa de cuáles siguen en ejecución.
- **Páginas web**: obtener una página como texto limpio con sus encabezados, enlaces, listas y tablas; los PDF y archivos de Office en línea se leen como texto.
  - Solo accede a direcciones públicas; para esta computadora o su red usa un comando como `curl`.
- **Un plan**: para trabajos de varios pasos mantiene una lista de comprobación, que se muestra en la sesión, y va marcando los elementos.
- **Habilidades**: carga las habilidades que encajan con la tarea: las del proyecto, las tuyas (las carpetas de habilidades de Claude Code y Codex) y las de la [biblioteca de habilidades](/guide/skills) de la app.
  - Las conoce por grupo y nombre, y también puede buscar una según en qué consiste el trabajo, con unas pocas palabras.
- **Servidores MCP**: los propios de Custom, añadidos en [Configuración → Servidores MCP](/settings?s=mcp) (consulta [Añadir un servidor](/guide/connections#add-a-server)), y los configurados para Claude Code (para todas las carpetas y para esta carpeta), en el `.mcp.json` del proyecto y en Codex.
  - Un nombre reservado para Custom tiene prioridad.
  - A uno que pide iniciar sesión en el navegador se le inicia sesión allí (consulta [Iniciar sesión en un servidor](/guide/connections#sign-in-to-a-server)).
- **Las herramientas propias de la app**: búsqueda web, el navegador, la memoria, páginas, tus [conexiones](/guide/connections) y el resto, como las recibe cualquier agente aquí.

Cada paso aparece en la sesión con un nombre sencillo («Read index.ts», «Edit README.md», «Fetch https://…»), con su diff o su salida a un clic de distancia.

## Elegir qué puede hacer Custom sin preguntar

El ajuste **Permisos** (en **Opciones** en la página de inicio, o en el menú bajo el cuadro de mensaje de una sesión) decide qué hace Custom por su cuenta. Mayús+Tab en el cuadro de mensaje pasa al siguiente modo.

![El menú Permisos: Preguntar, Aceptar ediciones, Auto, Acceso total y Plan](images/custom-permissions.webp)

| Modo | Sigue adelante por su cuenta | Pregunta antes |
| --- | --- | --- |
| **Preguntar** (el predeterminado) | Comandos que solo miran (`ls`, `cat`, `git status` y similares) | Editar archivos y ejecutar comandos |
| **Aceptar ediciones** | Ediciones de archivos en la carpeta de la sesión y comandos que solo miran | Ejecutar comandos y cualquier cosa fuera de la carpeta |
| **Auto** | Pasos rutinarios | Los de riesgo, tras una comprobación rápida: consulta [Modo automático](#auto-mode) |
| **Acceso total** | Todo: sin solicitudes de aprobación y sin [entorno aislado](#the-sandbox-for-commands) para comandos | Nada |
| **Plan** | Solo leer y planificar | Nada: no puede editar archivos ni ejecutar comandos, y solo usa herramientas que leen |

- **Acceso total** incluye comandos de administrador y cambios fuera de la carpeta. Usan los permisos de la cuenta de tu computadora: esto no concede acceso de administrador que tu cuenta no tenga. Las sesiones confidenciales siguen manteniendo sus restricciones de red.
- **Plan** termina con un plan numerado. Para llevarlo a cabo, cambia a otro modo y dile que siga adelante.
- Fuera de Acceso total, algunos comandos siempre preguntan: consulta [Comandos que siempre preguntan](#commands-that-always-ask).

## Aprobar o rechazar lo que Custom quiere hacer

Cuando Custom necesita tu visto bueno, aparece una tarjeta en la sesión (y en la [Bandeja de entrada](/guide/inbox)). Su título dice qué hace el paso y por qué pregunta, por ejemplo «Edit /home/you/notes/plan.md — it changes files outside the session folder». Para un comando, la tarjeta muestra el comando completo.

![Una tarjeta que pide ejecutar un comando, con Permitir, Permitir siempre npm run build y Rechazar](images/custom-approval.webp)

- **Permitir** deja que se ejecute este paso.
- **Permitir siempre …** deja que se ejecute, y también pasos similares a partir de ahora en esta sesión, sin preguntar. El botón indica qué cubre: «Always allow npm run build …», «Allow all edits», «Always allow reading in ~/data», «Always allow changes in ~/site».
- **Rechazar** detiene este paso. A Custom se le dice que lo rechazaste y que no lo vuelva a intentar.

Cómo funciona **Permitir siempre** con los comandos:

- Custom divide un comando en sus partes (en `&&`, `;`, `|` y así sucesivamente) y comprueba cada una.
- Una regla cubre el comando para el que se creó, por sus primeras palabras (`git status`, `npm run build`, `docker compose up`), de modo que nada puede colarse después de `&&`.
- Los comandos que solo miran nunca necesitan una regla.

**Permitir siempre** no se ofrece cuando no puede ser seguro:

- para código dado directamente en el comando (como `python -c "…"`);
- para un archivo cuyo nombre no se puede conocer de antemano;
- para un comando que no se puede leer con seguridad;
- para comandos de riesgo, que preguntan cada vez.

## Comandos que siempre preguntan

Fuera de Acceso total, estos pasos te preguntan siempre, incluido Auto, sea lo que sea que hayas permitido antes:

- ejecutar como administrador (`sudo` y similares);
- eliminar archivos fuera de la carpeta de la sesión, eliminar la propia carpeta de la sesión o eliminar archivos que no puede nombrar de antemano;
- canalizar una descarga directamente a un shell, o ejecutar una descarga de inmediato;
- escribir datos sin procesar en un disco, formatear o reparticionar un disco;
- apagar o reiniciar la computadora;
- cambiar tareas programadas (`crontab`);
- cambiar los permisos o propietarios de un árbol de carpetas completo;
- cambiar claves SSH, o la configuración y los archivos de inicio de tu carpeta personal (como `.bashrc` o `~/.config`), salvo que la sesión trabaje en esa carpeta.

## Archivos fuera de la carpeta y archivos con claves

En Preguntar, Aceptar ediciones y Plan, Custom pregunta antes de leer o cambiar archivos fuera de la carpeta de la sesión (la carpeta temporal no cuenta). **Permitir siempre** cubre entonces esa carpeta, para leer o para cambiar.

Los archivos que contienen claves o contraseñas preguntan antes de leerse o cambiarse, también dentro de la carpeta:

- archivos `.env` (no los de ejemplo), claves privadas SSH y de otros tipos, `.netrc`, `.npmrc` y archivos de credenciales;
- tus carpetas de la nube y de almacenes de contraseñas, los inicios de sesión de los propios agentes y los datos propios de la app;
- cambios en la configuración y los hooks propios de git.

**Permitir siempre** cubre entonces solo ese archivo.

Los archivos que adjuntas a tus mensajes son la excepción: la app los guarda con sus propios datos, pero Custom los lee sin preguntar. Un archivo adjunto en otra conversación sí pregunta.

En el modo automático, deciden sobre estos casos las reglas de Auto y su comprobación rápida. En Acceso total no preguntan.

## Modo automático

El modo automático deja que el trabajo rutinario siga adelante sin detenerte, y pregunta por el resto. Elige **Auto** en **Permisos**.

Cada paso que preguntaría pasa por estas comprobaciones en orden:

```mermaid
flowchart TD
  A[Un paso que preguntaría] --> B[Reglas fijas]
  B -- rutinario --> G[El paso sigue adelante]
  B -- en la lista de preguntar --> Q[Tú decides]
  B -- cualquier otro caso --> C[Comprobación rápida del modelo auxiliar]
  C -- permitir --> G
  C -- preguntar --> Q
  C -- falla o tarda más de 45 segundos --> Q
  C -- rechazar --> D[El paso no se ejecuta y se le dice a Custom por qué]
```

1. **Reglas fijas** que no necesitan ningún modelo:
   - Siguen adelante: ediciones dentro de la carpeta de la sesión; archivos de borrador nuevos en la carpeta temporal; comandos que solo leen dentro de la carpeta; las pruebas, compilaciones, linters y comprobaciones de tipos del propio proyecto.
   - Te preguntan: sobrescribir un archivo fuera de la carpeta; cualquier cosa de la [lista de los que siempre preguntan](#commands-that-always-ask); forzar un push con git; escribir, mover o eliminar archivos fuera de la carpeta; comandos que llaman a un servicio de pago; herramientas de una cuenta conectada o de un servidor MCP que envían o publican algo, o que gastan dinero.
2. **Una comprobación rápida** para todo lo demás, a cargo del [modelo auxiliar](/guide/agents-models#choose-the-helper-model). Responde de una de tres maneras:
   - **permitir**: sirve claramente a lo que pediste, se queda en tu carpeta (o solo lee) y es fácil de deshacer;
   - **preguntar**: podría causar un daño duradero o llega más lejos (eliminar datos, instalar software para todo el sistema, cambiar configuraciones, usar contraseñas o claves, enviar o publicar algo, gastar dinero, o algo que no pediste);
   - **rechazar**: es claramente dañino o contrario a lo que quieres. El paso no se ejecuta; a Custom se le dice por qué y debe buscar otra forma.

Qué ve la comprobación rápida y cómo se comporta:

- Solo ve tus propios mensajes de la sesión (el primero y los diez últimos), el objetivo si pusiste uno, la carpeta y el propio paso (en una edición, el comienzo del texto nuevo).
- Nunca ve lo que Custom leyó, así que una página web o un archivo no pueden convencerla de nada.
- Si la comprobación falla o tarda más de 45 segundos, decides tú. Dentro de un mismo turno, el mismo paso recibe la misma respuesta.
- En una [sesión confidencial](/guide/sessions#keep-a-session-confidential) la comprobación se queda en esta computadora: la hace el modelo auxiliar cuando se ejecuta aquí; si no, el propio modelo de la sesión.

En la sesión, un paso que Auto dejó pasar lleva una pequeña etiqueta **Auto**; pasa el cursor por encima para ver el motivo. Un paso que Auto detuvo muestra la etiqueta en rojo; pasa el cursor por encima para ver «Auto stopped this: …» y el motivo. Una tarjeta que Auto te envía empieza con «Auto:» y el motivo.

[Configuración → Capacidades → Custom](/settings?s=custom&find=Auto%20mode) tiene una fila **Modo automático** cuyo (i) describe el modo automático con las mismas palabras; no hay nada que activar ahí.

Auto en Antigravity CLI (donde no tiene uno propio) se rige por las mismas reglas y la misma comprobación: consulta [Qué significa cada modo de permisos](/guide/sessions#what-each-permissions-mode-means).

## El entorno aislado para comandos

En modo Automático, los comandos de Custom pueden ejecutarse en un entorno aislado: solo pueden cambiar archivos en la carpeta de la sesión y en carpetas temporales, y todo lo demás de la computadora es de solo lectura. Aun así, pueden usar la red.

- Cuando la sesión trabaja en un worktree de git o en una subcarpeta de un repositorio, la carpeta propia del repositorio también permanece con permiso de escritura, para que git pueda hacer commits.
- Las cachés de los gestores de paquetes pasan a una carpeta temporal.

Cómo se crea el entorno aislado depende de tu computadora:

| Computadora | Creado con | Los comandos pueden cambiar archivos en |
| --- | --- | --- |
| **Linux** | bubblewrap | la carpeta de la sesión, la carpeta temporal (`/tmp`) y la carpeta propia del repositorio |
| **Mac** | Seatbelt, el entorno aislado que viene con macOS | la carpeta de la sesión, las carpetas temporales y la carpeta propia del repositorio |
| **Windows** | integridad baja, una protección que tiene Windows | las carpetas marcadas para ello (más abajo) |

En Windows, los comandos se ejecutan con integridad baja: pueden leer todo, pero solo cambian archivos en las carpetas marcadas para ello.

- La primera vez, Hydor marca la carpeta de la sesión (y la carpeta propia del repositorio) y la marca se queda.
- Los comandos reciben una carpeta temporal propia, en `AppData\LocalLow\Hydor`, para archivos temporales y cachés de paquetes.
- Tu carpeta personal, una unidad completa, Windows, Program Files y las carpetas de datos de las apps nunca se marcan: en una carpeta así los comandos se ejecutan sin el entorno aislado.
- El bash de Git no puede compartir su funcionamiento con tus ventanas de bash normales con integridad baja, así que la primera vez Hydor también crea una copia de los programas de Git para los comandos en el entorno aislado, en `AppData\Local\Hydor\sandbox`. Está hecha de enlaces a los mismos archivos, por lo que no ocupa espacio cuando Git está en la misma unidad.

Cuando un comando choca con los límites del entorno aislado, a Custom se le avisa de que se ejecutó en un entorno aislado, y o bien trabaja dentro de él o te dice qué hay que hacer en otro lugar.

### Activar o desactivar el entorno aislado

Abre [Configuración → Capacidades → Custom](/settings?s=custom&find=Sandbox%20for%20commands) y usa el interruptor de **Entorno aislado para comandos**. Está activado de forma predeterminada. Desactívalo si una herramienta debe escribir en otro lugar, por ejemplo para instalar algo para todo el sistema. El cambio se aplica a las sesiones en curso en unos 15 segundos.

Si el entorno aislado no puede ejecutarse, el interruptor aparece en gris y la fila explica el motivo; entonces los comandos se ejecutan sin entorno aislado:

- **Linux**: bubblewrap no está instalado o no puede ejecutarse (como en algunos contenedores).
- **Mac**: Seatbelt no pudo iniciarse.
- **Windows**: la primera vez Hydor crea un pequeño programa auxiliar con el .NET Framework que viene con Windows, y además necesita Git para Windows (que los comandos necesitan de todos modos). La fila lo indica cuando falta alguno de los dos o el programa auxiliar no puede iniciarse.

En Preguntar y Aceptar ediciones, los comandos no usan el entorno aislado: allí, cada comando que hace algo más que mirar espera tu aprobación, o una regla que guardaste con **Permitir siempre**.

### Sesiones confidenciales

En una [sesión confidencial](/guide/sessions#keep-a-session-confidential) todos los comandos se ejecutan sin red, en cualquier modo y sea cual sea el estado de este interruptor, por lo que no pueden llegar a internet, a tus otras computadoras ni a los servidores de esta. Sus archivos quedan como los deja el modo.

- Esto funciona en Linux (bubblewrap) y en Mac (Seatbelt).
- Windows no puede cortar la red de esta manera. Allí, y donde el entorno aislado no pueda ejecutarse, cada comando te pregunta antes, en todos los modos, sin **Permitir siempre**.
- A Custom se le avisa, y un comando que intenta usar la red se entera de por qué falló.

En Linux, los comandos aislados de la red tampoco pueden conectarse a sockets Unix locales que podrían reenviar solicitudes mediante otro programa. Las tuberías privadas entre el comando y sus procesos secundarios siguen funcionando. Los permisos de archivos del modo elegido siguen vigentes: cortar la red no impide que otro programa reaccione a archivos que el comando puede escribir.

## Darle un objetivo a Custom

Custom tiene los mismos objetivos que cualquier otro agente: el propio bucle de la app lo dirige, ronda tras ronda, hasta que se cumplen las comprobaciones que has aceptado. Abre el menú de la sesión (⋯) → **Establecer un objetivo**, o activa **Opciones** → **Objetivo** en la página de inicio, y el agente propone las comprobaciones para que las apruebes.

En cada ronda la app ejecuta las comprobaciones por sí misma, conserva la ronda o la deshace (en un worktree), y te pregunta qué camino seguir en los puntos de inflexión. Se detiene cuando se cumplen todas las comprobaciones, cuando tú lo detienes o cuando se alcanza un límite. La historia completa, con las pantallas, está en [Objetivos](/guide/goals).

Lo que ahora es igual para todos los agentes: la tarjeta de acuerdo, las comprobaciones, la lista de rondas, las preguntas, tus reglas y **Tu decisión**, y el informe. Escribir `/goal` en una sesión de Custom ya no hace nada especial: es texto normal. Dos cosas son propias de Custom:

- Una comprobación de **Revisor**, y la comprobación final, las juzga un modelo que no hizo nada del trabajo. En una [sesión confidencial](/guide/sessions#keep-a-session-confidential) es un modelo de esta computadora; sin uno, la comprobación no puede ejecutarse.
- Los comandos de comprobación se ejecutan como los propios comandos de Custom:
  - en modo Automático con **Entorno aislado para comandos** activado, dentro del entorno aislado, limitados a la carpeta de la sesión;
  - en sus otros modos, como se ejecutan sus propios comandos;
  - en una sesión confidencial, siempre dentro del entorno aislado y sin red.
- Las rondas que recibe un objetivo nuevo salen de **Rondas que puede ejecutar un objetivo** en [Configuración → Capacidades → Objetivos](/settings?s=goals). Vale para los objetivos de todos los agentes, no solo los de Custom.

Los objetivos que Custom tenía en marcha antes de esta versión no se trasladan: establece uno nuevo.

Para cambiar cuántas rondas recibe un objetivo nuevo, abre [Configuración → Capacidades → Objetivos](/settings?s=goals&find=Rounds%20a%20goal%20may%20run) y elige **10**, **30** o **100** en la fila **Rondas que puede ejecutar un objetivo**. Puedes fijar otro número en la tarjeta de acuerdo, y el agente puede proponer uno.

## Conversaciones largas y resultados largos

Cada modelo solo puede leer una cantidad limitada a la vez (su contexto). Custom compacta el contexto por sí mismo y conserva el historial completo de la conversación, por lo que en las sesiones de Custom no hay botón **Compactar**:

```mermaid
flowchart TD
  A[La conversación se acerca al límite del modelo] --> B[Se borra el resultado antiguo de las herramientas]
  B --> C{¿Hay espacio suficiente ahora?}
  C -- sí --> W[El trabajo continúa]
  C -- no --> D[El modelo resume la parte anterior en notas]
  D --> W
  W --> A
```

1. Cuando la conversación se acerca al límite (dejando espacio para la respuesta), Custom primero borra el resultado antiguo de las herramientas. La sesión anota: “Cleared old tool output to keep within the model's context.”
2. Si eso no basta, el modelo resume la parte anterior en notas desde las que continúa el trabajo (“Summarizing the earlier conversation to keep within the model's context…”). La siguiente vez actualiza esas notas en lugar de empezar de nuevo. Tu plan y las habilidades en uso se conservan en ambos casos.

Si el servidor de un modelo dice que la conversación es demasiado larga, Custom descubre el límite real de ese modelo y condensa de inmediato. Con cada solicitud solo van las últimas imágenes.

Lo que la memoria le dio a Custom al principio se mantiene igual mientras trabaja, para que el servidor del modelo pueda reutilizar lo que guardó de la conversación, lo cual es más rápido y cuesta menos. Cada vez que condensa, vuelve a leer la memoria para tu último mensaje (consulta [Con qué empieza un agente](/guide/memory#what-an-agent-starts-with)).

### El medidor de contexto

El anillo junto al cuadro de mensaje muestra qué tan lleno está el contexto del modelo, en porcentaje; apunta con el cursor para ver los tokens y en qué se emplean. Hacer clic en el anillo no hace nada en una sesión de Custom, ya que Custom condensa por sí mismo; las sesiones de Claude Code y Codex conservan su anillo y **Compactar** (consulta [Leer los medidores](/guide/sessions#read-the-meters-context-cache-and-speed)).

En **Opciones** (el botón bajo el cuadro de mensaje) la fila **Contexto** dice “42% en uso”, con una pequeña flecha: haz clic para mostrar (u ocultar) el desglose, que al principio está plegado. Enumera:

- **Instrucciones**, **Instrucciones del proyecto**, **Memoria**, **Funciones de la app**, **Habilidades**, **Herramientas** y **Conversación**, cada una con sus tokens y una barra delgada con su proporción;
- una parte sin contenido se omite.

Las cifras se estiman a partir del texto y se ajustan a lo que contó el servidor del modelo.

### Resultados largos

Los resultados largos tampoco llenan la conversación. Cuando un comando, una página o una herramienta devuelve más de una parte del contexto del modelo, Custom guarda todo en un archivo en la propia carpeta de la sesión.

- El modelo recibe el principio y el final (en un comando, sobre todo el final, donde aparecen los errores) y la ubicación del archivo, y lee el resto por partes o lo busca.
- Estos archivos se eliminan después de una semana.

## Lo que lee el modelo

Antes de tu mensaje, el modelo recibe, en este orden:

- las reglas propias de Custom (cómo trabajar, el modo, la carpeta), las instrucciones del agente y tus Pautas de los agentes: **Instrucciones** en el desglose;
- las instrucciones del proyecto, su `AGENTS.md` o `CLAUDE.md`: **Instrucciones del proyecto**;
- lo que la [memoria](/guide/memory#what-an-agent-starts-with) tiene para tu solicitud: **Memoria**;
- lo que dicen las funciones de la app: cómo se ven las respuestas, mantener las claves y contraseñas fuera del chat, ordenar, y cómo usar a fondo las herramientas que tiene (imágenes, apps, el navegador, documentos, etc.): **Funciones de la app**;
- sus habilidades (**Habilidades**), nombradas por grupo: las propias del proyecto, las tuyas, y luego los grupos de la Biblioteca, como Programación o Documentos;
  - Custom puede cargar una por su nombre, o buscar una según el trabajo;
  - toma hasta 200 habilidades, y como máximo 40 de ellas son las del proyecto y las tuyas;
  - las habilidades que encajan con tu primer mensaje vienen con la descripción de para qué sirve cada una;
- sus herramientas, las que tiene completas y una lista corta del resto: **Herramientas**.

Las instrucciones de una función sobre sus propias herramientas vienen con esas herramientas. Mientras una herramienta espera en la lista corta de Custom, sus instrucciones también esperan; se añaden cuando el modelo busca la herramienta o la usa. Las reglas que valen sin importar qué herramientas se usen se mantienen siempre. Claude Code y Codex reciben todas las instrucciones de la app al principio, como antes.

Así, el primer mensaje a un modelo con un contexto pequeño es más corto que antes, y lo que ocupa cada parte aparece en el desglose bajo **Opciones**: consulta [Conversaciones largas y resultados largos](#long-conversations-and-long-output).

### La memoria se ajusta al contexto del modelo

Un modelo con un contexto pequeño no podría hacer su trabajo si la memoria ocupara una cantidad fija, así que la parte de la memoria se reduce con la ventana (la fila **Memoria** del desglose muestra lo que ocupa):

| Contexto | Bloque de memoria | Tu perfil | Notas e índice | Con tus mensajes y cambios de archivos |
| --- | --- | --- | --- | --- |
| Menos de 12.000 tokens | Como máximo el 6% del contexto | Las primeras 120 palabras (indica que son solo el comienzo) | Como máximo tres notas, sin índice, sin líneas de artículos de la wiki ni planes | No se añade nada; se le dice al modelo que puede buscar notas con la herramienta de memoria |
| Hasta unos 33.000 tokens (no a través de OpenRouter) | Como máximo el 6% del contexto | Las primeras 400 palabras | Como máximo cinco notas, un índice breve, una línea de artículo de la wiki y una línea de plan | Como máximo una nota con un mensaje (600 caracteres) y una cuando se lee o se cambia un archivo (350) |
| Modelos más grandes | Todo lo que [la memoria da a un agente](/guide/memory#what-an-agent-starts-with), una pequeña parte de su contexto | Todo | Todo | Todo |

- Como referencia, el bloque de memoria ronda los 1.700 caracteres para un modelo de 8.000 tokens, 3.800 para 32.000 y 7.300 para 200.000.
- Una sesión a la que solo se le dio el comienzo de tu perfil no puede reescribirlo: el modelo te dice qué añadir, o lo editas en [Configuración → Memoria](/settings?s=memory&find=Your%20profile).
- Las instrucciones de la wiki también se acortan: Custom siempre recibe un párrafo breve sobre la memoria wiki, y cómo conservar fuentes, revisar la wiki y adoptar planes solo llega mientras se ofrecen las herramientas para ello.
- Después de que Custom condensa su conversación, el punto de control de la sesión (consulta [Puntos de control](/guide/wiki-memory#checkpoints)) se recorta al 8% del contexto, como máximo 16.000 caracteres, con indicación de dónde leer el resto.

## Cómo Custom se las arregla con modelos más débiles

No todos los modelos manejan las herramientas con la misma soltura que Claude o GPT. Custom detecta los fallos más comunes y devuelve al modelo al buen camino. Cuando detiene un turno por alguno de estos motivos, la respuesta termina con "(Stopped: …)".

### Fallos que detecta

- **Repeticiones**: el mismo paso, sin que haya cambiado nada desde entonces, no se ejecuta una tercera vez (se le dice al modelo que use el resultado anterior); a la quinta vez, el turno se detiene.
- **Pasos fallidos**: tras cuatro pasos fallidos seguidos, se le dice al modelo que se detenga y reconsidere; tras ocho, el turno se detiene.
- **Círculos**: a los pasos que dan vueltas en un bucle se les añade una nota para que pruebe algo distinto.
- **Trabajo sin terminar**: un modelo que dice "voy a…" sin hacerlo, o que se detiene con elementos de su plan todavía abiertos, vuelve al trabajo, una vez por cada caso. Si cambia código sin ejecutar las comprobaciones del proyecto, se le pide que las ejecute antes de terminar.
- **Longitud**: un turno tiene como máximo 200 pasos; al llegar a 150 se le dice al modelo que termine la parte más importante. Una respuesta cortada por el límite de longitud del modelo se continúa en pasos más cortos.
- **Contratiempos**: cuando la conexión se corta a mitad de una respuesta, o el servidor está ocupado, Custom espera y lo intenta de nuevo varias veces.
  - Cuando la app se reinicia (por una actualización) mientras un paso espera a un modelo de tu plan, el paso se vuelve a pedir una vez que la app regresa.
  - Un turno que terminó por el reinicio lo indica, y un mensaje lo retoma.

### Llamadas a herramientas que salen mal

- **Llamadas a herramientas rotas**: las llamadas escritas como texto se leen y se ejecutan, las llamadas con argumentos casi correctos se reparan, y un nombre de herramienta mal escrito se asocia con el correcto o se responde con la lista de herramientas.
  - Una respuesta que escribe sus llamadas como texto termina donde terminan sus llamadas: lo que un modelo escribe después de ellas (resultados imaginados, más llamadas encima de esas, la misma llamada otra vez) ni se ejecuta ni se conserva.
  - Como máximo se ejecutan seis llamadas de una misma respuesta.
- **Modelos sin llamadas a herramientas**: cuando el servidor de un modelo no admite herramientas, Custom las describe en las instrucciones y lee las llamadas del modelo a partir de lo que escribe.
- **Muchas herramientas**: cuando hay muchas (de servidores MCP y conexiones), el modelo ve una lista corta y consulta la descripción completa de las que necesita; las instrucciones de una función sobre una herramienta llegan con ella, cuando el modelo la consulta o la usa (consulta [Qué lee el modelo](#what-the-model-reads)).
- **Cada familia de modelos** recibe los ajustes recomendados por su fabricante, el formato de edición con el que fue entrenada y un esfuerzo de razonamiento cuando lo tiene. Los pasos que solo leen se ejecutan al mismo tiempo, para ahorrar espera.

### Modelos con contexto pequeño

Un modelo con un contexto corto (unos 32.000 tokens o menos, y que no pase por OpenRouter) recibe un conjunto más reducido:

- sin guía sobre las UI de respuesta;
- una lista de herramientas solo con los nombres, y menos herramientas completas (la que muestra una página de HTML también queda en la lista);
- además se le pide que dé pasos pequeños.

### Claude y Grok a través de sus programas

Los modelos del plan de Claude y Grok responden a través de sus propios programas, un paso a la vez. Los modelos de Codex son distintos: se consultan directamente con tu plan de ChatGPT, con las herramientas de Custom como herramientas reales.

- **Claude a través de Claude Code**: Anthropic permite que solo sus propios programas usen el inicio de sesión de un plan, así que un modelo de Claude de tu plan responde a través del propio Claude Code.
  - Las herramientas de Custom se describen en sus instrucciones y Claude escribe sus llamadas como texto, igual que un modelo sin llamadas a herramientas, y cada paso reutiliza la caché del anterior.
  - Claude Code no puede terminar una respuesta en sus llamadas a herramientas, así que Custom la termina allí por sí mismo y detiene el programa, antes de que Claude pueda escribir resultados imaginados.
- **Grok a través de Grok Build**: xAI documenta el uso de Grok Build desde otras apps, así que un modelo de Grok de tu plan responde a través de él, igual que Claude: las herramientas de Custom se describen en sus instrucciones, Grok escribe sus llamadas como texto, y Custom termina la respuesta donde terminan sus llamadas y detiene el programa.
  - Grok Build hace una pequeña llamada propia para un título en cada paso, y eso también consume tu plan.
  - Las imágenes no se envían: el modelo auxiliar se las describe.
  - Una clave de API de xAI no presta ningún modelo aquí, solo un plan de Grok.
  - Los planes de Google AI nunca se prestan de esta forma: Google no permite que su programa sirva de modelo detrás de otro agente, así que usa Antigravity CLI en una sesión propia.

## Imágenes para modelos que no ven

Un modelo que ve imágenes recibe tus imágenes directamente. Se considera que el modelo de un endpoint no las ve, a menos que el endpoint indique que ve imágenes o que configures **Ve imágenes** en **Sí** en su [fila](/guide/agents-models#other-openai-compatible-endpoints). Antes, las imágenes se reducen de tamaño si esta computadora tiene ffmpeg o ImageMagick.

Para un modelo que no ve imágenes, el modelo auxiliar describe cada imagen con palabras: qué muestra, dónde está cada cosa y cualquier texto que contenga, copiado exactamente. Una captura de tu pantalla, cuando Custom [usa tu computadora](/guide/web#let-agents-use-your-computer), también incluye dónde está cada botón, campo, enlace y menú, para que el modelo sepa dónde hacer clic.

Para configurarlo:

1. Abre [Configuración → Agentes → Modelos](/settings?s=models&find=Helper%20model).
2. En el grupo **Modelo auxiliar**, elige en el menú **Modelo** uno marcado como "ve imágenes". "Automático" no sirve.

Sin uno, Custom le indica al modelo que hay una imagen que no puede ver. En una sesión confidencial solo describe las imágenes un modelo auxiliar de esta computadora (nunca un modelo de tus planes).

## Bifurcar y Editar desde aquí

Las sesiones de Custom se pueden bifurcar como las de Claude Code y Codex: menú de la sesión (⋯) → **Bifurcar**. También puedes cambiar un mensaje anterior tuyo con **Editar desde aquí**: la conversación continúa en una copia desde justo antes de ese mensaje, y esta se archiva.

Marca **Restaurar los archivos como estaban antes de este mensaje** para deshacer los cambios en los archivos desde entonces. En Custom esto abarca los archivos que cambiaron sus propias ediciones; lo que cambiaron los comandos se queda como está.

Custom guarda cada conversación en el disco, así que continúa después de que la app se reinicie.

## Cuánto cuesta Custom

| Modelos | Cuánto cuestan |
| --- | --- |
| A través de OpenRouter | OpenRouter informa de lo que costó cada llamada, y el gasto de la sesión usa ese dato |
| De tu plan de Claude, ChatGPT o Grok (en **Tus suscripciones**) | El uso de tu plan, no dinero por token, así que una sesión muestra $0 en esos pasos |
| En esta computadora (Ollama, vLLM) | Nada |
| Otros endpoints | Los tokens se tarifican como los de los demás agentes (consulta [Uso, límites y costos](/guide/usage)) |

- **OpenRouter**: a los modelos de Claude de ahí se les pide que mantengan la conversación en su caché, como hacen los demás por su cuenta, de modo que cada paso la vuelve a leer por aproximadamente una décima parte del precio.
  - Las herramientas que se ofrecen a Custom cambian como máximo una vez en una sesión (las herramientas para comandos que se ejecutan en segundo plano se quedan una vez que se ha ejecutado alguno), así que esa caché se mantiene.
- **Tus planes**: primero se consultan tus cuentas con sesión iniciada de ese programa que aún tengan uso disponible; una que llega a su límite o resulta tener la sesión cerrada pasa el paso a la siguiente (con **Cambiar de cuenta en un límite** activado).

La sesión muestra el costo de la API y los tokens de entrada, de caché y de salida sobre el cuadro de mensajes, incluso sin un límite de gasto. Los cargos provienen de la respuesta de OpenRouter, o de su registro de generación si falta el cargo transmitido; sus precios de catálogo son la alternativa. No hace falta indicar precios manualmente.

Un [límite de gasto](/guide/usage#cap-what-a-session-spends) también funciona en las sesiones de Custom.

## Configuración → Capacidades → Custom

[Configuración → Capacidades → Custom](/settings?s=custom) («Modo automático y un entorno aislado para comandos») tiene dos filas:

![Configuración → Capacidades → Custom: la fila Modo automático y el interruptor Entorno aislado para comandos](images/custom-settings.webp)

- **Modo automático** (uno de los modos de Custom, junto a Preguntar, Aceptar ediciones, Acceso total y Planificar): su (i) explica qué deja pasar el modo Automático, qué pregunta siempre y que el modelo auxiliar hace la comprobación. No hay nada que activar: eliges Automático en cada sesión en **Permisos**.
- **Entorno aislado para comandos** (en el modo Automático, los comandos solo cambian archivos en la carpeta de la sesión y en /tmp en Linux, en las carpetas temporales en un Mac, o en una carpeta temporal propia en Windows; Acceso total se ejecuta sin este entorno aislado ni avisos de aprobación): un interruptor, activado por defecto.
  - Aparece atenuado cuando el entorno aislado no puede ejecutarse aquí (bubblewrap en Linux, Seatbelt en un Mac, Git for Windows y .NET Framework en Windows), y la fila explica el motivo.

Los modelos de Custom están en [Configuración → Agentes → Modelos](/settings?s=models), y el modelo que hace las comprobaciones es allí el **Modelo auxiliar**.

## Pregunta a un agente

- "Desactiva el entorno aislado para los comandos del modo Automático de Custom."
- "Da a los objetivos nuevos hasta 100 rondas."
- "Pon un objetivo en mi sesión de Custom 'Página de subida': npm test pasa y las subidas de 2 GB funcionan, y pregúntame solo cuando te quedes atascado."
- "¿Qué modelo auxiliar usa el modo Automático, y puede ver imágenes?"
- "¿Puede esta computadora ejecutar los comandos de mis sesiones confidenciales sin red?"
- "Añade Qwen3 Coder de OpenRouter para poder usarlo con Custom." (cuando ya esté configurada tu clave de OpenRouter)
- "Muestra mi uso y mis costos de OpenRouter sin que tenga que introducir precios de modelos."
- "¿Por qué mi primer mensaje a Custom es tan largo para un modelo local?"
- "¿Cuánto se ha llenado el contexto de mi sesión de Custom, y qué ocupa más?"
- "Ejecuta mi sesión de Custom con el Sonnet de mi plan de Claude en lugar de OpenRouter."
- "¿Qué modelo es el Mejor para Custom, y pueden mis sesiones de Custom empezar en Automático?"
