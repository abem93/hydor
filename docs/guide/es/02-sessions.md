# Sesiones

Codex mantiene activo el turno actual cuando llega un estado inactivo o una finalización anterior. Una respuesta de inicio que llega después de una finalización rápida no reabre el turno terminado. Así se evita indicar inactividad antes de que termine el turno actual.

Si el registro de un turno terminado llega tarde, la respuesta y su estado de finalización siguen apareciendo juntos. Al iniciar otro turno, ese estado se restablece para el nuevo trabajo.

Una sesión es una conversación con un agente, en una carpeta: tú dices lo que quieres, el agente trabaja y tú lo sigues, apruebas lo que quiere hacer y lo guías. Este tema cubre todo lo relacionado con las sesiones: la página de inicio y sus opciones, lo que ves mientras un agente trabaja, cómo enviarle mensajes a mitad de un turno y todo lo que hay en el menú de una sesión, desde bifurcar y los objetivos hasta los worktrees y compartir.

Hydor mantiene accesibles las sesiones en curso aunque tu carpeta de datos tenga una ruta larga. El historial de tu conversación permanece en esa carpeta. Con estas rutas largas en macOS y Linux, iniciar una sesión requiere una conexión temporal privada; si Hydor no puede crearla, la sesión muestra un error antes de empezar a trabajar.

![Una sesión en marcha: los pasos y respuestas del agente, y una tarjeta que pide ejecutar un comando](images/sessions.webp)

## Empezar una sesión

**Nueva sesión**, al principio de la barra lateral, abre la página de inicio. Escribe lo que quieres que se haga en el cuadro de mensaje, revisa las opciones dentro del cuadro y pulsa Enter (o **Inicio**; en un teléfono, la flecha redonda). La página de la sesión se abre de inmediato, con tu mensaje y el agente trabajando en él (**Funcionando**).

![La página de inicio con el modelo, la carpeta y las opciones dentro del cuadro de mensaje](images/sessions-start.webp)

Si la sesión no puede empezar, su página explica por qué, y **Volver a la página de inicio** vuelve a poner tu mensaje (y lo que adjuntaste) en el cuadro.

Si la conexión se interrumpe antes de que la app responda (tu teléfono se quedó en reposo o cambió la red), la página muestra **Reconectando…** y, en cuanto puede, pregunta a la app qué pasó con tu mensaje: la sesión se abre si llegó a empezar, y una sesión nunca empieza dos veces. Si la app sigue sin responder después de un minuto aproximadamente, la página dice **No se pudo acceder a la app**; **Reintentar** vuelve a preguntar una vez más.

Poco después de empezar, la sesión recibe su título: unas pocas palabras sobre lo que pediste (“Viaje de fin de semana a Lisboa”, “Arreglar las pruebas del pago”). El modelo auxiliar ([Configuración → Agentes → Modelos](/settings?s=models&find=Helper%20model)) lo escribe en segundo plano, sin que aparezca nada en la conversación.

- **Dónde se ve**: la barra lateral, el encabezado de la sesión y el cuadro de búsqueda (en la barra lateral, sus palabras van apareciendo una tras otra en lugar de las de tu mensaje). Claude Code y Codex también lo reciben, para sus propias listas.
- **Hasta que llega**, y cuando el modelo auxiliar no puede responder, el comienzo de tu mensaje ocupa su lugar.
- **Tu propio título**: un título que le das tú a la sesión con **Cambiar nombre** nunca se reemplaza.
- **Un primer mensaje vago** (un enlace y nada más, “hola”, “continúa”, un error pegado sin palabras tuyas, o menos de cuatro palabras) recibe un segundo nombre, una sola vez, después de la primera respuesta del agente, a partir de tu mensaje y de esa respuesta.
  - Es una pregunta corta más al modelo auxiliar, y no hay un segundo intento.
  - Un título que tú o el agente hayan puesto entretanto se mantiene.
- **Reglas para los títulos**: puedes decirle al modelo auxiliar con palabras cómo nombrar las sesiones (una fecha al principio, un número de ticket, un idioma) en [**Reglas de títulos**](/settings?s=general&find=Title%20rules), y un proyecto puede añadir sus propias reglas (consulta [Configuración](/guide/projects#settings)). Se aplican tanto a la primera pregunta como a la segunda.
- **Sesiones confidenciales**: una [sesión confidencial](#keep-a-session-confidential) se nombra solo a partir de sus primeras palabras o con un modelo auxiliar de esta computadora, y nunca una segunda vez.
- **En la barra lateral**, la sesión aparece en la lista desde el momento en que la envías, al principio de **Activas** (**Iniciando**).

Mientras arranca la sesión, puedes preparar el siguiente mensaje y enviarlo cuando lo tengas listo.

En el cuadro de mensaje eliges **Modelo** y **Carpeta** o **Proyecto**. En el ordenador, el selector de programa **Se ejecuta en** está justo antes de **Modelo**. La misma opción también está en **Opciones → Se ejecuta en** en todos los dispositivos. En el móvil estos menús se abren desde la parte inferior de la pantalla. Abre **Opciones** para ver **Agente**, **Esfuerzo**, **Permisos** y los demás ajustes.

### Elegir el agente y su modelo

En **Opciones → Se ejecuta en** se muestran los programas disponibles y eliges dónde se ejecutan.

- **Claude Code**: el agente de Anthropic, con un plan de Claude o una clave de API.
- **Codex**: el agente de OpenAI, con un plan de ChatGPT o una clave de API.
- **Custom**: el agente propio de la app, para cualquier modelo: de OpenRouter, Ollama o vLLM. Consulta [Custom, el agente propio de la app](/guide/custom).
- Cualquier otro agente que hayas añadido y que hable ACP (Gemini CLI, OpenCode, Qwen Code, Goose…), con su comando debajo de su nombre.

Un Claude Code o un Codex en el que no has iniciado sesión se trata así:

- Aparece en gris, con **Sin configurar**: no se puede elegir, y **Configuración** a su lado abre [Configuración → Agentes → Cuentas](/settings?s=accounts), donde inicias sesión.
- Si algún lugar ya lo tenía elegido, la elección se mantiene: **Se ejecuta en** lo muestra con un punto ámbar (**Sin configurar** cuando lo señalas), una línea debajo del cuadro explica por qué, y no empieza nada hasta que inicies sesión o elijas otro. Hydor nunca pone otro programa en su lugar sin que lo pidas.
- La primera vez, antes de que hayas elegido nada, **Se ejecuta en** es Claude Code si has iniciado sesión en él; si no, Codex; y si no, Custom.

Cuando **Se ejecuta en** es Custom y Custom aún no tiene ningún modelo (ninguno agregado, y ningún plan de Claude, ChatGPT o Grok con sesión iniciada), una línea debajo del cuadro lo indica y el mensaje no se puede enviar: **Agregar un modelo** abre [Configuración → Agentes → Modelos](/settings?s=models), y **Configurar Claude Code o Codex** abre [Configuración → Agentes → Cuentas](/settings?s=accounts).

Abajo, **Modelos para Custom** abre [Configuración → Modelos](/settings?s=models) y **Añadir o administrar agentes** abre [Configuración → Más agentes](/settings?s=agents). Consulta [Agentes, cuentas y modelos](/guide/agents-models).

**Modelo** se abre en **Automático**: la sesión empieza con el modelo del nivel Mejor, su agente principal entrega partes bien definidas a subagentes de niveles más económicos, y puede pasar por sí mismo al de Máximo cuando un problema resulta demasiado difícil (consulta [Niveles: un modelo para cada tipo de trabajo](/guide/agents-models#tiers-a-model-for-each-kind-of-job)). Debajo, el menú muestra solo los modelos propios del agente elegido, los de todas sus cuentas con sesión iniciada juntos:

- El modelo predeterminado del agente aparece marcado como “predeterminado”.
- Las versiones anteriores de un modelo esperan detrás de “2 modelos anteriores”.
- Una lista larga tiene un campo **Buscar modelos** (Enter elige la primera coincidencia).
- Custom muestra los modelos que agregaste en Configuración → Modelos. Otro agente ACP muestra los modelos que ofreció la última vez que se ejecutó, y el chip aparece una vez que se ha ejecutado.

### Elegir una carpeta, un proyecto o una nueva carpeta de tarea

El chip **Carpeta** indica dónde trabaja el agente. Su menú (“Proyecto o carpeta donde trabajar”) tiene un campo, **Busca un proyecto o una carpeta, o escribe una ruta**, sobre dos listas cortas, cada fila con su ubicación:

- **Proyectos**: tus proyectos por nombre, los cinco en los que se trabajó más recientemente (y el elegido), cada uno con su carpeta.
  - Al elegir uno, la carpeta pasa a ser la propia del proyecto, junto con su agente y sus pautas para la sesión; entonces el chip dice **Proyecto** y muestra el nombre del proyecto.
  - Un grupo de proyectos funciona igual, con todos sus proyectos.
  - **Nueva**, al final del encabezado, crea un proyecto (sesiones, archivos y memoria juntos) y lo elige. Consulta [Proyectos y conocimiento](/guide/projects) y [Pautas de los agentes](/guide/guidelines).
- **Carpetas**: la carpeta en uso y las tres últimas carpetas que elegiste, cada una con la carpeta en la que está. **Examinar**, al final del encabezado, muestra las carpetas de tu carpeta personal.
- **Nueva carpeta de tarea** (“una nueva en ~/Hydor”): una carpeta nueva para esta tarea, con el nombre del día y unas palabras de tu mensaje (como `2026-11-01-plan-trip-lisbon`), en `~/Hydor` a menos que indiques otro lugar en [Carpetas de tarea](/settings?s=assistants&find=Task%20folders) (Configuración → Capacidades → Tus agentes).

La carpeta propia de un proyecto es el proyecto: el menú la muestra solo como el proyecto, y una sesión iniciada en ella trabaja en el proyecto, incluso si en la página de inicio se eligió la carpeta y no el proyecto.

El menú se abre encima o debajo del chip, donde haya más espacio, y cabe sin necesidad de desplazarse: en una ventana pequeña muestra menos carpetas, luego menos proyectos, y una línea como “2 más” bajo los proyectos recupera el resto.

Escribe en el campo para encontrar más:

- Un nombre encuentra proyectos que coincidan, y carpetas entre las que usaste hace poco, en la carpeta en uso y en tu carpeta personal. La carpeta de un proyecto, encontrada por su nombre, se muestra como el proyecto.
- Una ruta (`~/code/`, o `code/` desde tu carpeta personal) muestra las carpetas que hay allí, igual que **Examinar**. La flecha al final del campo sube una carpeta; la cruz, o Escape, vuelve a las listas.
- ↑ ↓ y Enter eligen. Tab, o la flecha al final de una fila, muestra las carpetas que contiene.

Cuando la carpeta está en un repositorio de git (y no has elegido una nueva carpeta de tarea), el menú termina con un interruptor: **Nuevo worktree desde main** (o la rama que esté activa), “Una rama nueva, en una copia del” repositorio. Con él activado, la sesión trabaja en una copia propia en una rama nueva; el chip dice “· nuevo worktree”. Consulta [Trabajar en un worktree](#work-in-a-worktree).

Que una sesión reciba por defecto una nueva carpeta de tarea depende del agente: la mayoría empieza en una a menos que elijas una carpeta; Programador trabaja en la carpeta que elijas, y un agente de un proyecto, en ese proyecto.

### Elegir un agente

En **Opciones → Agente** eliges quién lleva la sesión.

- **General** (hasta que elijas otro; en un proyecto que tiene un agente propio, ese agente).
- **Investigador**, **Redactor**, **Programador**, **Tutor**, **Planificador**, **Analista** o **Creador de apps**.
- Uno tuyo, en **Tuyos** (los que funcionan en todas partes y los del proyecto elegido).

Señala uno para leer qué hace y qué programa y modelo usa. Al elegirlo también se pueden establecer el programa, el modelo y los permisos que sugiere (el modelo de su nivel, cuando piensa con uno), y activar sus cuentas conectadas. **Crear o cambiar agentes** abre la [página de Agentes](/agents). Consulta [Agentes](/guide/agents).

### Opciones: esfuerzo, permisos y más

**Opciones** reúne el resto. Su chip dice “Opciones”, o nombra lo que cambiaste respecto a lo habitual, por ejemplo “Esfuerzo alto · Plan · Tope de $5,00”. En una computadora, su menú termina con un recordatorio: Shift+Tab en el cuadro de mensaje cambia los permisos.

![El menú Opciones de la página de inicio con Se ejecuta en, Agente, Esfuerzo, Permisos y otros ajustes](images/sessions-options.webp)

- **Esfuerzo**: cuánto piensa el modelo.
  - **Predeterminado** usa el propio del modelo; después vienen los niveles que ofrece el modelo: **Bajo** (rápido, razonamiento ligero), **Media** (equilibrado), **Alto** (razonamiento más profundo), **Xhigh** (razonamiento extraprofundo), **Máximo** (razonamiento máximo) y, en algunos modelos, **Minimalista**, **Ninguno** o **Ultra**.
  - Custom lo ofrece para un modelo de tu plan de Claude, ChatGPT o Grok (los esfuerzos que su programa indica para él), para un [modelo de OpenRouter](/guide/agents-models#effort-for-openrouter-models) que razona (donde **Predeterminado** es medio) y para un [modelo de un endpoint](/guide/agents-models#other-openai-compatible-endpoints) que razona (Bajo, Medio y Alto, o los niveles que definas para él).
  - Otros agentes ACP lo ofrecen cuando indican niveles, y los modelos sin niveles no lo tienen.
- **Permisos**: lo que el agente puede hacer sin preguntarte antes. Cada agente tiene sus propios modos; consulta [Qué significa cada modo de permisos](#what-each-permissions-mode-means).
  - Shift+Tab en el cuadro de mensaje pasa al siguiente.
  - El cambio se aplica al instante (deja continuar las tarjetas de aprobación abiertas cuando el nuevo modo las permite) y actualiza también los subagentes de Hydor actuales y futuros de la sesión.
- **Cuenta**: solo cuando el agente tiene dos o más cuentas entre las que elegir (Claude Code, Codex o Grok Build, con otra añadida en [Configuración → Agentes → Cuentas](/settings?s=accounts&find=Accounts)).
  - **Automático** (“La que tenga más uso disponible”), la primera fila y la opción predeterminada, empieza la sesión con una cuenta con sesión iniciada que tenga uso disponible, la menos usada primero.
  - Si eliges una cuenta, las nuevas sesiones empiezan con ella mientras pueda recibirlas; cada una tiene una línea que indica cuánto se ha usado.
  - **Administrar cuentas** abre Configuración.
- **Confidencial**, un interruptor con un candado (“Solo modelos en esta computadora. Nada sale de ella.”): para un artículo que revisas, datos de pacientes o el código de un cliente. **Se ejecuta en** pasa a **Custom** y **Modelo** al mejor modelo instalado aquí. Consulta [Mantener una sesión confidencial](#keep-a-session-confidential).
- **Memoria**: solo mientras la memoria está activada en Configuración. **Activado** usa y amplía lo que los agentes recuerdan; **Desactivada para esta sesión** empieza de cero y no conserva nada de ella. Consulta [Memoria](/guide/memory).
- **Límite de gasto**: lo máximo que puede gastar esta sesión, a precios de la API.
  - Escribe una cantidad y pulsa **Fijar**, o elige $1, $5, $10 o $25; **Sin tope** lo quita.
  - La sesión se detiene en el límite hasta que lo subas, y te pregunta por el camino, al 50 % y al 80 % de este, salvo que lo cambies. Consulta [Uso, límites y costos](/guide/usage#cap-what-a-session-spends).
- **Reglas**: cuántas reglas llegan a la sesión (“2 reglas”, o **Ninguno**), y si este agente no puede aplicar algunas de ellas aquí. Abre las reglas de la sesión, donde añades las tuyas y pruebas un paso. Consulta [Reglas: lo que pueden hacer los agentes](#rules-what-agents-may-do).
- **Enjambre**: **Desactivado**, **Enjambre** o **Campaña**.
  - **Enjambre**: un agente líder divide la tarea en líneas de ataque e inicia un miembro para cada una, con tantos trabajando a la vez como permita **Tamaño del enjambre** ([Configuración → Capacidades → Subagentes](/settings?s=children&find=Swarm%20size)). Los miembros comparten lo que encuentran en un tablero y se envían mensajes entre sí. Es para problemas difíciles; cuesta varias veces lo que un solo agente.
  - **Campaña** (“Un gran cambio en partes, cada una en un worktree”): el líder divide un gran cambio en partes, cada miembro hace una en su propia rama con sus pruebas, y el líder las fusiona. La carpeta debe ser un repositorio git (consulta [Campañas](/guide/engineering#campaigns-a-big-change-in-many-parts)).
- **Investigación**: **Desactivado**, o **Investigación profunda**: el agente planifica las búsquedas, envía investigadores a cada parte, contrasta las afirmaciones clave con dos fuentes y entrega un informe con citas.
  - Define **Investigadores a la vez** (de 1 a 8), **Rondas** (de 1 a 5), **Búsquedas en total** (de 10 a 500) y **El informe** (**Página** o **Word**).
- **Objetivo**: **Desactivado** (“El agente trabaja hasta que cree que ha terminado”), o **Hasta terminar** (“Trabaja ronda tras ronda hasta que se cumplen las comprobaciones que aceptaste”); el chip de Opciones pasa entonces a decir “Modo objetivo”.
  - Tu primer mensaje es el objetivo, el agente primero averigua cómo comprobarlo y te lo muestra, y no empieza nada antes de que aceptes.
  - En **Cuánto te pregunta** elige con qué frecuencia te pregunta qué camino seguir.
  - Funciona con todos los agentes, consume muchos turnos y se detiene en los límites que aceptes (rondas, dinero, tiempo). Consulta [Objetivos](/guide/goals).
- **Arena**: **Desactivado**, o **Comparar modelos**: el mismo mensaje se envía también a uno o dos modelos más que marques (un campo **Buscar un modelo** ayuda en una lista larga), cada uno en una sesión propia en la misma carpeta.
  - Comparas las respuestas y conservas la mejor; las demás se archivan.
  - En un repositorio git, activa **Nuevo worktree** en el menú de la carpeta para que cada modelo trabaje en su propia copia.

Algunas opciones se excluyen entre sí:

- Un enjambre (o una campaña) y la investigación profunda dirigen subagentes de Hydor, así que activar una desactiva la otra.
- **Objetivo** va con un enjambre (su líder tiene el objetivo: [Un objetivo para un enjambre](/guide/goals#a-goal-for-a-swarm)), pero no con una campaña, la investigación profunda ni la arena. Activar **Objetivo** desactiva esas, activar una de ellas desactiva el objetivo, y una sesión que dirige una de ellas no puede tener un objetivo (su menú no tiene **Establecer un objetivo**).
- **Confidencial** desactiva el enjambre, la investigación profunda y la arena, y activar una de ellas desactiva Confidencial (un objetivo sí puede ejecutarse en una sesión confidencial).

El enjambre, la investigación profunda, la arena y un objetivo no se conservan para la siguiente sesión, porque cuestan más; los números de la investigación y los modelos de la arena que elegiste se conservan en este navegador para cuando los actives de nuevo. Consulta [Investigación profunda, segundas opiniones y varios agentes](/guide/research).

### Qué significa cada modo de permisos

Cada programa tiene sus propios modos. Elige uno en **Opciones → Permisos**, o pasa al siguiente con Shift+Tab.

**Claude Code**

| Modo | Qué puede hacer el agente |
| --- | --- |
| Preguntar (el predeterminado) | Pregunta antes de editar y de ejecutar comandos que no estén permitidos en su configuración |
| Aceptar ediciones | Edita archivos libremente y pregunta antes de ejecutar otros comandos |
| Auto | Una comprobación de seguridad aprueba las acciones rutinarias y te pregunta por las arriesgadas |
| Plan | Solo lee y planifica, y luego propone un plan para que lo apruebes |
| Omitir | Nunca pregunta (acceso total) |

**Codex**

| Modo | Qué puede hacer el agente |
| --- | --- |
| Plan | Primero conversa y planifica; puede hacerte preguntas aclaratorias |
| Solo lectura | Lee archivos y responde; pregunta antes de cambiar cualquier cosa |
| Auto (el predeterminado) | Edita archivos y ejecuta comandos en su carpeta; pregunta para ir más allá |
| Revisión automática | Como Auto, pero un agente revisor responde a sus solicitudes de aprobación |
| Acceso total | Sin sandbox y sin aprobaciones |

Dentro de Docker, el sandbox propio de Codex no puede iniciarse, así que **Acceso total** es allí el modo predeterminado y el menú explica por qué.

**Custom**

| Modo | Qué puede hacer el agente |
| --- | --- |
| Preguntar (el predeterminado) | Pregunta antes de editar archivos y antes de ejecutar comandos; mirar alrededor se hace libremente |
| Aceptar ediciones | Edita libremente los archivos de la carpeta y pregunta antes de ejecutar comandos |
| Auto | Los pasos rutinarios siguen adelante; una comprobación rápida te pregunta por los arriesgados |
| Acceso total | Ejecuta herramientas y comandos sin solicitudes de aprobación ni el sandbox de comandos, con los permisos de la cuenta de tu computadora |
| Plan | Solo lee y planifica: sin ediciones ni comandos |

Fuera de Acceso total, Custom te pregunta antes de ejecutar comandos arriesgados. En Preguntar, Aceptar ediciones y Plan también pregunta antes de leer o cambiar archivos fuera de la carpeta, o archivos que contienen claves o contraseñas; en Auto, la comprobación rápida los juzga primero. Consulta [Custom, el agente propio de la app](/guide/custom).

**Antigravity CLI**

| Modo | Qué puede hacer el agente |
| --- | --- |
| Preguntar (el predeterminado) | Pregunta antes de editar y de ejecutar comandos, y antes de leer fuera de la carpeta, según indica su propia configuración |
| Aceptar ediciones | Edita libremente los archivos de la carpeta y pregunta antes de ejecutar comandos |
| Auto | Los pasos rutinarios siguen adelante; una comprobación rápida te pregunta por los arriesgados |
| Plan | Primero planifica y espera tu visto bueno |
| Omitir | Nunca pregunta (acceso total) |

**Grok Build** tiene los mismos modos **Preguntar**, **Aceptar ediciones** y **Omitir**. Planifica por sí mismo cuando ve que lo necesita, así que no hay **Plan** que elegir, y no tiene **Auto**.

**Otros agentes ACP** ofrecen sus propios modos, que aparecen una vez que el agente se ha ejecutado.

Algunas cosas valen para todos los programas:

- **Cambiar de modo**: puedes cambiar en cualquier momento, incluso en mitad de un turno. **Omitir** deja continuar un paso que espera en una tarjeta, y con cualquier otro modo el siguiente vuelve a preguntar.
- **Omitir en Antigravity CLI y Grok Build**: ninguno de los dos programas ofrece a otras apps un modo que nunca pregunte, así que en **Omitir** Hydor responde él mismo a sus solicitudes, todas con un sí. Una pregunta dirigida a ti sí se muestra.
- **Auto fuera de Custom**: es el propio de Antigravity CLI cuando ofrece uno (para eso necesita que su sandbox de terminal pueda ejecutarse en esta computadora). En los demás casos es el de Hydor: se rige por [las reglas y la comprobación rápida del Auto de Custom](/guide/custom#auto-mode), y lo que eso detendría por completo se convierte en una tarjeta para ti.

### Mantener una sesión confidencial

Algunos trabajos no deben salir de tu computadora: un artículo que te enviaron a revisar (la mayoría de las conferencias y revistas prohíben entregar un envío a una IA en línea), registros de pacientes o clientes, o el código de una empresa en el que trabajas bajo acuerdo. Una sesión confidencial se ejecuta en un modelo de esta computadora, y nada de ella se envía a ningún sitio.

1. En la página de inicio, abre **Opciones** y activa **Confidencial** (“Solo modelos en esta computadora. Nada sale de ella.”). Su chip pasa entonces a decir “Confidencial”.
2. **Se ejecuta en** pasa a **Custom** y **Modelo** al mejor modelo instalado aquí; mientras está activado, sus menús ofrecen solo esos. Si todavía no hay ninguno, lo indica: [Configuración → Agentes → Modelos](/settings?s=models) instala con un clic los sugeridos para esta computadora.
3. Escribe lo que quieras, adjunta el artículo o elige su carpeta, y pulsa Enter. Por ejemplo: “Revisa el envío adjunto como revisor de NeurIPS: resumen, puntos fuertes, puntos débiles, preguntas para los autores y una puntuación.”

Los modelos de esta computadora son los de Ollama y vLLM instalados aquí, y los endpoints cuya dirección es esta computadora o tu red privada: `localhost`, `127.0.0.1`, `::1`, `10.…`, `192.168.…`, de `172.16.…` a `172.31.…`, o un nombre que termine en `.local` (consulta [Conectar Ollama, vLLM u otro endpoint](/guide/agents-models#connect-ollama-vllm-or-another-endpoint)). Los modelos en la nube de Ollama, cuyos nombres terminan en “cloud”, se ejecutan en ollama.com y no cuentan. La página de inicio mantiene el interruptor activado para tus próximas sesiones hasta que lo desactives.

Una sesión confidencial tiene un candado junto a su título, en su encabezado y en la barra lateral, y su cuadro de mensaje tiene un borde verde tranquilo; una línea sobre el cuadro explica qué significa eso hasta que la cierres. Haz clic en el candado para ver qué está activado y qué no.

- **Desactivado**:
  - la búsqueda web y las páginas web, el navegador y tu pantalla;
  - las apps conectadas y tus claves, apps, publicación y tareas programadas;
  - crear, buscar o editar imágenes, dibujos, gráficos, videos o sonido;
  - los modelos de otros lugares (la investigación profunda, el enjambre y la arena; una [segunda opinión](/guide/research) solo puede venir de un modelo de otro fabricante que esté en esta computadora);
  - pasar la conversación a otro agente y guardar cualquier cosa en la memoria;
  - exportar una página como archivo (expórtala tú mismo desde la página).
- **Comandos sin red**: los comandos del agente se ejecutan aislados de la red, en todos los modos de permisos, de modo que no se puede descargar, instalar desde internet, enviar ni subir nada.
  - Cuando el sistema rechaza la creación de una conexión de red, el resultado del comando también recuerda al agente que esta sesión no tiene acceso a la red.
  - Donde eso no se puede hacer (Windows, algunos contenedores), cada comando te pregunta antes, sea cual sea el modo, y la nota del candado lo indica.
  - En Linux, los comandos aislados de la red tampoco pueden conectarse a sockets Unix locales que podrían reenviar solicitudes mediante otro programa. Las tuberías privadas entre el comando y sus procesos secundarios siguen funcionando. Los permisos de archivos del modo elegido siguen vigentes: cortar la red no impide que otro programa reaccione a archivos que el comando puede escribir.
- **Sigue activado**:
  - los archivos de la carpeta y los documentos (se leen en esta computadora);
  - las páginas, imágenes y archivos que guardaste, y la búsqueda en los [chats de IA que conservas](/guide/web#ai-chat-sites);
  - las capturas de pantalla que te muestra a partir de archivos, y el conocimiento compartido;
  - tus notas de memoria y tu perfil (se leen, nunca se amplían);
  - los subagentes de Hydor, que también son confidenciales;
  - las UI de respuesta (sin imágenes ni mapas de la web).
- **No se envía nada al exterior sobre ella**:
  - su título lo genera el modelo auxiliar cuando se ejecuta en esta computadora; si no, se toma de las primeras palabras de tu mensaje;
  - las notificaciones solo dicen “Una sesión confidencial” y si terminó, te necesita o falló;
  - no hay enlace de solo lectura, ni pull request desde su menú, ni automatización o app creada a partir de ella;
  - los agentes de otras sesiones y los agentes de otros lugares no pueden leerla;
  - sus respuestas no muestran imágenes de la web, y las páginas que muestra no cargan nada de ningún sitio (así que un gráfico que necesite una biblioteca de la web no se dibujará);
  - el dictado funciona solo con el reconocimiento de voz de esta computadora ([Configuración → Capacidades → Voz](/settings?s=voice)), y las respuestas solo se leen en voz alta con una voz de tu dispositivo.
- **Sigue siendo confidencial**: las bifurcaciones y **Editar desde aquí** también son confidenciales, y no se puede desactivar, para que lo que se dijo se quede donde está. Para un trabajo que pueda salir de la computadora, empieza una nueva sesión.

Lo que no puede prometer: Hydor comprueba dónde está el servidor de un modelo, no lo que ese servidor hace, así que un endpoint que configures en tu red y que reenvíe las solicitudes a un servicio en línea está igualmente en línea.

Lo que copias fuera de la sesión, o abres o envías tú mismo desde otro lugar (un enlace en una respuesta, una página que creó abierta desde los archivos del proyecto, un push desde la página de Git), es cosa tuya vigilarlo. Y lo mismo vale para lo que leas de ella en otro dispositivo: las páginas de la app viajan hasta él como siempre (por tu túnel, si usas uno).

### Adjuntar archivos, señalar archivos y usar comandos

- Elige **Adjuntar archivos** en el menú **+** a la izquierda del cuadro de mensaje. Si no se puede capturar la pantalla, el botón de adjuntar abre directamente el selector de archivos. También puedes arrastrar o pegar archivos en el cuadro.
  - Un mensaje puede llevar hasta 25 MB de archivos.
  - Las imágenes (PNG, JPEG, GIF, WebP) llegan al modelo como imágenes, hasta 8 por mensaje; los demás archivos (hasta 20) se guardan en esta computadora y se enumeran al final de tu mensaje, para que el agente los abra.
  - Quita uno con su × antes de enviar.
  - Los archivos que has adjuntado esperan en el cuadro hasta que los envíes, incluso si vas a otra página (al recargar la página se borran).
- **Adjuntar una captura de pantalla** está en el menú **+** si puedes capturar la pantalla. Elige una pantalla, ventana o pestaña cuando te lo pida el navegador.
- **@**: escribe @ y parte del nombre de un archivo para ver una lista de los archivos de la carpeta que coinciden; ↑ ↓ para moverte, Enter o Tab para insertarlo, Esc para cerrar.
- **/**: al comienzo del mensaje, / muestra los comandos y las habilidades del agente (los de Claude Code), con lo que hace cada uno.
- **&**: escribe & y parte del título de una sesión para dirigir el mensaje también a otras sesiones; consulta [Dirige a otras sesiones con &](#address-other-sessions-with-).
- El micrófono (dictar tu mensaje) y los auriculares (modo de voz de manos libres) aparecen junto al botón de enviar cuando tu navegador o esta computadora pueden reconocer la voz. Consulta [Documentos, imágenes, videos y voz](/guide/documents-voice).

### Lo que recuerda la página de inicio

La página de inicio guarda tus elecciones para cada lugar en el que trabajas: cada proyecto, cada carpeta y **Nueva carpeta de tarea**, en todos tus dispositivos.

- Un lugar guarda su **Se ejecuta en** (el programa) y el **Modelo** de cada programa.
- En **Opciones**, guarda su **Esfuerzo** y **Permisos**, **Memoria**, el **Límite de gasto**, **Confidencial** y el interruptor **Nuevo worktree**. También guarda el **Agente**.
- La cuenta (**Opciones → Cuenta**) no se guarda por lugar: sigue en **Automático**, o en la que elegiste, en todas partes.
- Al elegir un programa en un lugar, vuelve lo que usaste por última vez con él allí.

Cuándo se guardan y se usan las elecciones de un lugar:

- Un lugar guarda sus elecciones cuando cambias una de ellas allí o empiezas una sesión allí; solo mirar un lugar no guarda nada.
- Elige un lugar en el chip **Carpeta** (un proyecto, una carpeta o **Nueva carpeta de tarea**) y el cuadro se abre con las elecciones de ese lugar, mientras que lo que has escrito y adjuntado se queda en él.
- Si empiezas desde un proyecto (**Nueva sesión** en su tarjeta o página, o el proyecto en la barra lateral), se abre la página de inicio con las elecciones de ese proyecto, y **Nueva sesión en esta carpeta** sobre una carpeta (en Archivos o en la barra lateral) la abre con las elecciones de esa carpeta.
- La página se abre en el último lugar que elegiste.

Un lugar donde aún no has elegido ni empezado nada se abre con los valores predeterminados:

- El agente es **General**, o el propio agente del proyecto cuando el proyecto tiene uno (y se aplica lo que ese agente sugiere, como cuando lo eliges: su programa, el modelo de su nivel y sus permisos).
- El **Modelo** es **Automático** donde se ofrece; si no, el predeterminado del programa.
- **Esfuerzo** y **Permisos** son los habituales del programa.
- La memoria está activada, no hay límite de gasto, y **Confidencial** y **Nuevo worktree** están desactivados.
- **Se ejecuta en** sigue siendo el programa que usaste por última vez (la primera vez: Claude Code si has iniciado sesión en él; si no, Codex; si no, Custom).

El lugar que habías elegido por última vez antes de añadir esto conserva las elecciones que tenías.

Un enlace a la página de inicio puede rellenarla, por ejemplo `/?prompt=Summarize%20my%20notes&agent=codex`. Solo rellena el cuadro y las opciones; nunca empieza nada por sí mismo. Los caracteres invisibles se eliminan de un mensaje enlazado, con un aviso. Puedes añadir:

- `model=`
- `cwd=` (la ruta de una carpeta)
- `assistant=` (el id de un agente, como `app-builder`, que también elige el programa, el modelo y los permisos que sugiere, a menos que el enlace indique un programa o un modelo)
- `confidential=1` (**Confidencial** activado)

Lo que escribes en el cuadro se queda allí mientras vas a otras páginas:

- el mensaje y los archivos que adjuntas;
- las opciones solo para esta tarea (**Enjambre**, **Investigación profunda**, **Arena**, **Pautas** para esta sesión);
- la carpeta en la que lo abrió un enlace o **New agent session here**.

El cuadro se vacía cuando empieza la sesión: mientras el agente se pone en marcha, la flecha de **Inicio** sigue subiendo; luego la página de inicio se convierte en la sesión, el cuadro baja a su lugar en la parte inferior y lo que escribiste sube como tu primer mensaje. El mensaje y esas opciones se guardan en este navegador, así que siguen ahí después de recargar; los archivos adjuntos no.

## Sigue el trabajo en una sesión

Elige una sesión en la barra lateral para abrir su conversación. En el teléfono, abre primero **Menú**. Puedes cambiar de sesión mientras un agente trabaja. Cada conversación conserva su propio borrador.

Para encontrar una sesión, despliega su proyecto en la barra lateral o elige **Filtrar y agrupar sesiones**. Para responder a solicitudes de distintas sesiones, abre la **Bandeja de entrada**.

### El encabezado

El encabezado muestra el icono, el título, el estado y la carpeta de la sesión. También indica en qué programa se ejecuta, por ejemplo, Claude Code o Codex.

![El encabezado de una sesión terminada: su estado con los archivos que cambió, la carpeta, la rama y el modelo, Reanudar, Detalles con sus líneas añadidas y eliminadas, y el menú](images/sessions-header.webp)

- **El icono del agente y el título** (haz doble clic para renombrarlo), y un candado para una [sesión confidencial](#keep-a-session-confidential).
- **Un estado**: **Funcionando**, **Te necesita**, **Listo**, **Iniciando**, **Creando memoria**, **Deteniendo**, o "Open in VS Code" para una sesión que se ejecuta en otro lugar. Apunta con el cursor para ver qué hacer a continuación.
  - **Listo** aparece cuando el agente termina su trabajo, incluidos los comandos y las tareas en segundo plano. La sesión sigue activa mientras Hydor entrega las respuestas de los subagentes o el agente procesa los mensajes en cola. Los mensajes retenidos y las tareas de **Servidores** no cuentan.
  - Cuando su agente ya no está en ejecución, el estado indica cómo terminó el trabajo.
  - **Hecho**: su último turno terminó (con "· 2 files made" o "· 3 files changed" cuando creó o cambió archivos).
  - **Detenidas**: la detuviste o se cortó antes de terminar.
  - **Fallido**: terminó con un error.
- **La carpeta** (haz clic para explorarla en Archivos), una insignia de pull request, la cuenta cuando se ejecuta con una añadida, y en pantallas más anchas la rama de git y el modelo.
- **Un botón para lo que puedes hacer ahora**:
  - **Detener** mientras se ejecuta un turno.
  - **Reanudar** cuando el agente no está en ejecución (después de **Detenidas** o **Fallido**; más discreto después de **Hecho**, ya que un mensaje en el cuadro continúa la sesión de todos modos).
  - **Continuar aquí** para una sesión de Claude Code abierta en VS Code o en una terminal.
- **Detalles** (que muestra las líneas añadidas y eliminadas una vez que cambiaron archivos), que abre [el panel de detalles](#the-details-panel-changes-commands-and-info).
- **Zoom**: mientras la conversación tiene [zoom](#zoom-in-and-full-screen), **− 125% +** con el nivel en que está.
- **El menú de la sesión** (⋯): consulta [Todo lo que hay en el menú de la sesión](#everything-in-the-sessions-menu).

### Turnos, pasos y respuestas

La conversación se lee como un chat. Cada turno consta de tu mensaje, el trabajo del agente y la respuesta con la que termina.

![Un turno terminado: tu mensaje, el esquema del trabajo del agente en cuatro partes, su respuesta y el chip de Archivos modificados abierto con los dos archivos](images/sessions-turn.webp)

- **Tu mensaje** aparece a la derecha, con sus imágenes y archivos adjuntos, en el momento en que lo envías, antes de que el agente lo reciba: debajo se ve al agente trabajando y el cuadro de mensaje queda libre para el siguiente.
  - Si no se envía (sin conexión, o porque se alcanzó un límite de gasto), desaparece y vuelve al cuadro de mensaje, con un aviso que explica el motivo.
  - Uno largo se pliega a sus primeras líneas; **Mostrar más** lo abre.
- **El trabajo** va debajo de una línea que lo resume: “Trabajó 2m 10s · 3 comandos”, “Pensó”, “Detenido tras 40s” o “Falló tras 5s”, con lo que costó el turno a la derecha (“≈ $0,12”).
  - Haz clic en el costo para ver el [tiempo y costo](/guide/sessions#a-turns-time-and-cost) del turno.
  - En un plan (Claude Code, Codex) es lo que costarían sus tokens a precios de API, no lo que pagas; si no se conoce el precio del modelo, se muestran allí los tokens.
  - Mientras el turno se ejecuta, la línea dice “Trabajando · 1m 2s” (o “Esperándote”) y el esquema del trabajo crece a medida que avanza. Después de turnos anteriores añade cuánto ha trabajado la sesión en total, con todos sus turnos juntos: “Trabajando · 1m 2s (47m)”.
  - Un turno terminado pliega su trabajo; haz clic en la línea para abrirlo.
- **El esquema del trabajo**: cada nota breve que el agente escribe entre sus pasos (lo que encontró, lo que hará a continuación) inicia una parte, y los pasos que da después van dentro de ella.
  - Una parte terminada es una sola línea con una marca de verificación: la nota en pocas palabras (“Ejecutar primero las pruebas del pago para ver qué falla”, “Aplicar primero el descuento y redondear una sola vez”), cuántos pasos dio y las líneas que cambió. Haz clic para ver la nota completa y cada paso.
  - La parte en curso muestra la nota del agente completa y, debajo, el paso que se está dando ahora, como “Editando total.ts · 4 s”; haz clic en esa línea para ver los pasos de la parte hasta ahora.
  - Los pasos dados antes de la primera nota del agente forman una parte con un nombre según lo que hicieron (“Ejecutó 3 comandos, leyó 2 archivos”).
  - Un turno largo muestra sus últimas partes; **Mostrar 12 partes anteriores** muestra el resto.
- Los **Pasos** se nombran con palabras sencillas: “Ejecutar las pruebas”, “Leer index.ts”, “Buscó en la web”, con el comando en sí en una letra más discreta. Haz clic en uno para ver lo que hizo.
  - Un comando que comprueba el trabajo dice cómo le fue en su propia línea, leída de lo que imprimió, sin costo en tokens: «214 superadas» o «2 fallaron · 212 pasaron» para pruebas, «Sin errores» o «3 errores» para una revisión de tipos o un linter, «Compilado» o «Falló la compilación» para una compilación. Lee la salida del test runner de node, de `npm test` y `npm run check` propios de Hydor, vitest, jest, pytest, cargo, go, tsc, eslint, ruff, mypy, pyright, clippy, vite y webpack, y cualquier otra comprobación por su código de salida. En un teléfono solo se muestra el primer recuento.
  - Claude Code ejecuta por su cuenta un comando u otro paso que cambie cosas. Los pasos propios de Hydor que el agente pidió después, en el mismo mensaje (búsquedas en la web, lectura de páginas…), esperan hasta que este termina.
  - Un paso así muestra **Esperando** en lugar de su reloj, de forma discreta, hasta que realmente empieza; entonces su reloj cuenta desde ese momento, y un paso terminado muestra el tiempo que realmente tardó.
  - La línea del esquema para el paso en curso nombra el paso que realmente se está ejecutando.
- Los **Pensamientos** se muestran como “Pensó durante 12s” con su primer encabezado; haz clic para leerlos.
- **La respuesta** es lo que el agente escribió después de su último paso. Las páginas que el agente mostró van con ella.
  - Mientras el agente trabaja, una nota breve que escribe después de su último paso aparece en el esquema, como la parte en curso; si el turno termina ahí, se convierte en la respuesta.
- **Lo que no funcionó**: cuando un agente intenta mostrarte algo (capturas de pantalla, archivos, una página, un documento que guarda) y no funciona, lee el motivo y casi siempre vuelve a intentarlo.
  - El intento es uno de sus pasos, marcado en rojo, como “No se pudieron mostrar las capturas”; haz clic para ver lo que pidió y lo que recibió. Solo cuando el turno termina sin que funcione, esa línea se muestra con la respuesta.
  - Si un agente le pide algo a Hydor con palabras algo distintas de las que Hydor espera, se le entiende igualmente, así que la mayoría de estos casos nunca fallan.
- **Respuestas entre pasos**: lo que el agente escribe entre sus pasos y se lee como una respuesta (su contestación a un mensaje que enviaste mientras trabajaba, o lo que encontró antes de seguir, en varios párrafos, una lista o una tabla) también se muestra como respuesta, en su lugar, sin plegarse dentro del trabajo.
  - El trabajo anterior y el posterior quedan cada uno bajo su propia línea, como “Trabajó 20s · 2 comandos”.
- **Archivos modificados**: debajo de la respuesta, un chip indica cuántos archivos cambió el turno, con las líneas añadidas y eliminadas.
  - Haz clic para ver la lista y luego en un archivo para ver su diff (con un solo archivo, su diff se abre de inmediato); **Abrir archivo** lo abre.
  - Si son más de cinco, el resto se pliega tras “Mostrar 3 archivos más”.
  - Los chips del commit y de la memoria del turno están en la misma línea, a su lado, y cada uno se abre debajo de esa línea.
- **Comprobaciones y git**: junto a él, un chip indica en qué quedaron las comprobaciones del turno (pruebas, revisión de tipos, lint, compilación), contando solo las que se ejecutaron después de su última edición: **Las comprobaciones pasan**, «2 pruebas fallando», «3 errores de tipos», o **No se volvió a ejecutar tras la última edición** cuando cambió archivos después de su última comprobación.
  - Haz clic en él para ir a ese comando: se abre el trabajo, y el paso con él, en el que falló primero.
  - En el último turno de la sesión, un segundo chip indica cómo están los cambios en git, consultado a git al terminar el turno y solo sobre los archivos que cambió el turno (otra sesión puede trabajar en el mismo repositorio): **Sin commit**, «2 commits · sin enviar», **Commit hecho** o **Enviado**. Aparece cuando la sesión está en un repositorio git y el turno cambió archivos o hizo un commit.
- **Pull requests, issues y sesiones en las palabras**: un enlace a un pull request o a un issue de GitHub o Gitea en una respuesta o en tu propio mensaje se muestra como una pequeña etiqueta: el icono y el color del estado (abierto, borrador, fusionado o cerrado), el título, el número y un punto para sus comprobaciones (verde, rojo o en curso). Abre la página en su servidor. Un `#123` (o `owner/repo#123` para el mismo repositorio) en una respuesta o en tu mensaje se muestra igual cuando la carpeta de la sesión es un repositorio git cuyo remoto está en una de tus cuentas. Un enlace a otra sesión de la app (`/s/…`) se muestra como una etiqueta con el título de esa sesión y un punto que parpadea mientras está trabajando; la abre aquí.
  - Necesita una cuenta para ese servidor en [Configuración → Control de código fuente](/settings?s=scm) (o la CLI de GitHub con la sesión iniciada). La app consulta al servidor por su cuenta y conserva la respuesta unos minutos; tu token nunca llega al navegador.
  - Los enlaces a los que el autor puso texto (`[the dark mode change](…)`) conservan su texto, con el icono del estado delante.
  - Sin cuenta, con un servidor desconocido o sin respuesta, el enlace o el `#123` queda exactamente como se escribió. En una [sesión confidencial](#keep-a-session-confidential) no se consulta a ningún servidor.
- **Documentos creados**: debajo de la respuesta, los documentos que el agente creó o cambió en el turno (PDF, Word, Excel, PowerPoint, LaTeX, cuadernos, Markdown y más) se muestran como tarjetas marcadas como **Nueva** o **Actualizada**, tanto si los entregó como si no.
  - Los nombres de archivo y las rutas de la respuesta son enlaces que abren el archivo en una ventana sobre la conversación ([Documentos que creó o cambió](/guide/documents-voice#documents-it-made-or-changed-and-file-names-in-its-reply)).
  - En una pantalla ancha, cuando el turno creó o cambió solo uno, también se abre junto a la conversación.
- **Commits**: cuando el agente hizo commits en el turno, un chip debajo de la respuesta lo indica: **Commit hecho** · el título del commit, o “3 commits” con las ramas, y las líneas añadidas y eliminadas.
  - Haz clic en él (si son varios, luego en un commit) para leer el mensaje completo, quién lo hizo y cuándo, su hash (haz clic para copiarlo) y cada archivo que cambió con su diff.
  - **Abrir en Git** lo abre en el repositorio de la sesión en la [página de Git](/git).
  - Un commit que el agente modificó con amend o eliminó con rebase en el mismo turno no aparece.

Otras cosas que puedes ver en una conversación:

- El agente también puede llevar una lista de tareas (**Plan** o **Pendientes**, con cuántas están hechas), que se va marcando a medida que trabaja.
- Las notas de la app siguen al turno al que se refieren: lo que guardó la memoria, una segunda opinión, un límite de gasto alcanzado o un punto de control superado, un cambio a un modelo más barato, la tarjeta de los subagentes que inició un turno.
- Los mensajes de otras sesiones se muestran como “De …”, y la respuesta de un subagente (de Hydor, de Claude Code o de Codex) como “Respuesta de …” (haz clic para leerla).
- La ejecución de una tarea programada empieza con una línea que nombra la tarea.

Moverse por la conversación:

- Unas líneas de día (“Ayer”, “Hoy”) separan los días; una conversación toda de hoy no tiene ninguna.
- Los mensajes más antiguos se cargan al desplazarte hacia arriba, o con **Mostrar mensajes anteriores**.
- Los mensajes y respuestas nuevos entran al final de la conversación, sin dejar espacio vacío debajo.
- Cuando una respuesta es lo bastante larga para llenar la pantalla, la vista se detiene en su primera línea y se queda allí mientras crece, de modo que lees una respuesta larga desde el principio; una corta simplemente queda debajo de lo anterior.
- Si te desplazas hacia arriba mientras el agente trabaja, la vista se queda donde estás. **Último** te lleva de vuelta al final, y también aparece mientras una respuesta sigue escribiéndose por debajo de la pantalla.

Debajo de cada mensaje:

- Debajo de cada respuesta terminada están **Copiar mensaje**, **Bifurcar desde esta respuesta** y **Leer en voz alta**. **Bifurcar desde esta respuesta** funciona en cualquier respuesta de Claude Code, y en la última respuesta de un turno terminado en Codex y Custom, ya que estos bifurcan un turno completo.
- Debajo de la última respuesta de un turno en el que el agente usó una herramienta o mostró una tarjeta, **Hacer esto de nuevo…** (las flechas circulares) hace que ese trabajo se repita sin tener que pedirlo otra vez (no en una sesión confidencial):
  - **Convertir en app** redacta una app a partir del turno, con tus correcciones por el camino conservadas en su tarea y sus tarjetas como respuesta ([A partir de una sesión que salió bien](/guide/apps#make-your-own-app)).
  - **Ejecutar cada…** abre una nueva [tarea programada](/guide/tasks) con lo que pediste.
- Debajo de cada uno de tus mensajes, **Copiar mensaje**, **Editar desde aquí** y la hora de envío se muestran siempre, no solo al pasar el cursor.

### Tiempo y costo de un turno

El costo a la derecha de la línea de un turno terminado (“≈ $0,12”, o los tokens cuando no se conoce el precio del modelo) abre **Tiempo y costo**, para ver por qué un turno tardó mucho o costó mucho.

![El panel de Tiempo y costo de un turno: una barra con adónde fue el tiempo, los tokens leídos, en caché y escritos, y el costo con lo que ahorró la caché](images/sessions-cost.webp)

- **Duración**: una barra con adónde fue el tiempo del turno, cada parte con su proporción y su duración:
  - **El modelo** (leer lo que se le dio, pensar y escribir);
  - **Comandos**;
  - **Lectura y edición de archivos**;
  - **La web**;
  - **Otros pasos** (subagentes, herramientas de las apps conectadas);
  - **Esperándote** (aprobaciones, preguntas y formularios, desde que llegó cada tarjeta hasta que la respondiste);
  - **El resto** (el arranque y el tiempo entre pasos).
  - Los pasos que se ejecutaron en paralelo cuentan una sola vez.
  - Debajo de la barra, “Primera respuesta o paso tras 3 s” indica cuánto tardó el agente en empezar.
- **Tokens**:
  - **Leído de nuevo**;
  - **Escrito en la caché** (leído de nuevo y conservado por el proveedor del modelo, de modo que la siguiente solicitud lo lee por menos);
  - **Leído de la caché**, con su proporción respecto a todo lo leído;
  - **Escrito** (respuestas, pensamientos y pasos).
- **Costo**: el costo del turno y, cuando se conoce el precio del modelo, el de cada tipo, con “La caché ahorró unos $0,80.”
  - En un plan (Claude Code y Codex, salvo que una sesión use crédito de API) dice “A precios de API: en un plan pagas la cuota de tu plan”.
  - Si no se conoce el precio del modelo, dice que su costo no se cuenta.

Los turnos de Claude Code indican el tiempo del propio modelo y la primera respuesta; en los demás agentes, la parte del modelo es su razonamiento. El costo y este panel se muestran en pantallas más anchas.

### Matemáticas, diagramas, figuras e imágenes en las respuestas

Los agentes escriben sus respuestas para esta app, no para una terminal, así que una respuesta puede contener más que texto. Todos los agentes saben hacerlo y lo usan por sí solos cuando aclara una respuesta:

- **Formato**: encabezados, listas, tablas, negritas y código, dispuestos para que se lean bien.
  - Un bloque de código tiene **Ajustar líneas** en su barra (junto a **Pantalla completa** y **Copiar**): activado, sus líneas largas se parten en el borde en lugar de salirse hacia un lado. Es por bloque y vuelve a su estado inicial al recargar.
- **Matemáticas**: ecuaciones dibujadas como en un libro de texto, dentro de una frase o aparte en una línea propia, y ecuaciones químicas (2H₂ + O₂ → 2H₂O).
  - Los números entre pares de signos de dólar (`$1$`, `$0$`) también son matemáticas; los precios normales como $4,70 siguen siendo dinero.
- **Diagramas**: diagramas de flujo, de secuencia y de estados, líneas de tiempo, mapas mentales, diagramas de Gantt y gráficos circulares, dibujados con los colores de la app, claros u oscuros.
  - La barra sobre uno tiene **Mostrar el código** (lo que escribió el agente; el mismo botón vuelve a mostrar el diagrama), **Guardar como imagen (SVG)**, **Pantalla completa** y un botón que copia su código.
  - Un diagrama que no se puede dibujar muestra su código, con el motivo.
- **Figuras y herramientas pequeñas**: un gráfico, una figura anotada, una calculadora, una simulación con controles deslizantes o un cuestionario corto se ejecutan dentro de la respuesta, aislados de la app y de tus archivos, como las páginas que muestran los agentes.
  - Toma el aspecto de la app y crece para ajustarse (**Ver todo** abre uno alto).
  - Su barra tiene **Mostrar el código** (**Mostrar** vuelve atrás), **Guardar como archivo** y **Pantalla completa**.
  - Las opciones que eliges en ella van a tu cuadro de mensaje.
  - Mientras la respuesta aún se está escribiendo, se va construyendo en su lugar (“Escribiendo…” hasta que tiene algo que mostrar), y cobra vida cuando está completa.
- **Imágenes**: fotos de la web (un lugar, un producto, una planta, una obra de arte) e imágenes de esta computadora, ajustadas a la respuesta.
  - Haz clic en una para verla en grande, donde **Editar** la abre en el editor de imágenes ([Editar imágenes y videos](/guide/library#edit-pictures-and-videos)).
  - En una sesión, elige **Marcar** para dibujar en la imagen. **Añadir al mensaje** pone una copia marcada y las notas en el borrador. Revísalo antes de enviarlo. El original no cambia.
  - Varias imágenes seguidas se muestran como una cuadrícula, cada una con su descripción debajo: dos lado a lado, cuatro en dos por dos, más de cuatro de tres en tres por fila (dos en un teléfono). Haz clic en cualquiera de las imágenes de una respuesta y el visor las contiene todas, con flechas para pasar de una a otra.
  - Las capturas de pantalla de una app o de una página llegan en cambio como una sola tarjeta, que revisas junto a la conversación ([Revisar los cambios de un agente en una app web](/guide/files-git#review-an-agents-changes-to-a-web-app)).
  - Las imágenes de la web pasan por el servidor de esta app, de modo que el sitio que las tiene nunca ve tu navegador. Una que no se puede cargar se muestra como un enlace a ella.

Para obtener texto sin formato, dilo en tus [Pautas de los agentes](/guide/guidelines) (“Responde en texto sin formato, sin diagramas ni imágenes”) o en tu mensaje. También puedes pedir cualquiera de estas cosas con palabras sencillas: “dibuja los pasos como un diagrama de flujo”, “muéstrame una imagen de eso”, “dame un control deslizante para probar otros valores”.

### UI de respuesta: tarjetas, gráficos y mapas en las respuestas

Cuando una parte de una respuesta es algo para mirar, comparar, elegir, seguir, probar o practicar en lugar de leer, el agente la muestra en una de las UI de respuesta de la app: más de 230 tarjetas, tablas, gráficos, mapas, galerías, líneas de tiempo y pequeñas herramientas ya preparadas, rellenadas con el contenido de la propia respuesta. La mayoría de las respuestas de más de unas pocas líneas tienen una parte así, por lo que las verás en casi todas.

Algunos ejemplos de lo que se convierte en una tarjeta:

- Unas opciones para comparar se convierten en una tabla con el mejor valor de cada fila marcado.
- Una receta se convierte en una tarjeta cuyas porciones ajustan sus cantidades.
- Un pronóstico se convierte en las próximas horas y días.
- Unos lugares se convierten en un mapa con marcadores numerados.
- Un cuestionario o unos problemas de práctica se convierten en preguntas que respondes en el mismo lugar.

Cada una se va construyendo a medida que llega la respuesta, con el aspecto de la app, claro u oscuro. En un teléfono, cada una se adapta a la pantalla estrecha:

- Los nombres y las etiquetas pasan a más líneas en lugar de cortarse.
- Una tabla que es sobre todo texto muestra cada fila como un bloque propio (**Ordenar por** las ordena).
- Una tabla ancha de números se desplaza hacia los lados con su primera columna siempre a la vista.
- Al tocar un gráfico se muestran los valores que se ven al apuntarlo con el cursor en una computadora.

Qué puedes hacer con ellas y cómo funcionan:

- **Qué puedes hacer en una**: ordenar y filtrar una tabla, cambiar un gráfico a sus números, marcar una lista de comprobación, iniciar los temporizadores de una receta, voltear tarjetas de estudio, unir pares o completar espacios en blanco, responder las preguntas de una guía de solución de problemas, girar una ruleta para que elija por ti, mover los controles deslizantes de una calculadora o de la gráfica de una función, reproducir un video.
  - Lo que marcas o respondes sigue ahí cuando vuelves a la conversación en este dispositivo (también las respuestas de práctica).
  - Un botón que dice **Enviar** (**Enviar mi elección**, **Enviar mi puntuación**, **Enviar mi resultado**, **Enviar** y similares) envía de inmediato lo que nombra como tu siguiente mensaje, como si lo hubieras escrito y pulsado Intro: la opción que elegiste, tu puntuación en un cuestionario, dónde se detuvo la ruleta. **Enviado** a su lado indica que se envió.
  - Lo que estés escribiendo se queda en el cuadro de mensaje; cuando la sesión no puede recibir un mensaje en ese momento (otro todavía está en camino), las palabras pasan al cuadro para que las envíes tú.
  - Algunas van más allá:
    - Los **Problemas de práctica** que respondes con tus propias palabras o números se comprueban al instante (un número dentro de una tolerancia, palabras sin tener en cuenta las mayúsculas; una respuesta correcta cuyo único error es una tilde lo indica).
      - **Mostrar una pista** da las pistas de una en una; la solución resuelta se muestra después de un intento, o cuando ya se han mostrado todas las pistas.
      - Obtienes una puntuación, y **Enviar mis resultados** se la envía al agente.
      - Tu respuesta a una pregunta abierta se envía con **Enviar para revisar**, para que el agente la revise.
    - **Código que puedes ejecutar y modificar**: un espacio de pruebas ejecuta JavaScript, Python o una pequeña página web en el mismo lugar, aislado de la app, con su salida (y los gráficos de Python) debajo.
      - Tiene **Ejecutar**, **Restablecer**, **Copiar** y **Enviar mi código** (llega al agente para que lo revise), y puede proponer tareas para probar.
      - Python se descarga de la web la primera vez, por lo que no se ejecuta en una [sesión confidencial](/guide/sessions#keep-a-session-confidential).
    - **Un recorrido por el código** explica el código como una visita guiada: pasos numerados junto al código, cada uno resalta las líneas que explica mientras el resto se atenúa.
      - Avanza por ellos con las flechas (o las teclas **←** y **→**), o toca una línea para abrir el paso que la explica.
      - **Preguntar sobre este paso** pone una pregunta sobre él en tu cuadro de mensaje.
    - **Un programa ejecutado paso a paso** muestra en qué punto está un programa en cada paso: la línea en la que se encuentra, sus variables (lo que acaba de cambiar aparece marcado), las llamadas en curso y lo que ha impreso hasta ahora.
      - Avanza y retrocede, arrastra el control deslizante o pulsa reproducir.
      - Cuando te pide que predigas primero la salida, escribe tu intento y pulsa **Comprobar**.
      - **Preguntar sobre este paso** también funciona aquí.
    - **Un grafo de red** muestra cómo se conectan las cosas (un mapa conceptual, los personajes de una novela, qué depende de qué): toca un nodo para resaltar sus conexiones y leer su nota, arrastra los nodos, consulta la leyenda o cambia a la vista **Lista**.
    - **Un texto anotado** marca pasajes de un texto: toca uno para leer su nota (una corrección, un comentario, un significado) y el cambio que sugiere, o **Preguntar sobre esto**. Filtra las notas por tipo, cambia entre **Original** y **Corregido** y usa **Copiar texto corregido**, o escucha el texto.
    - **Una verificación de datos** repasa las afirmaciones una por una, cada una con su veredicto, el porqué, qué tan seguro está el agente y las pruebas a favor y en contra, con fuentes. El recuento de veredictos de arriba filtra las afirmaciones al tocarlo.
    - **Seguimientos** son de dos a cinco botones con las siguientes preguntas o pasos al final de una respuesta: toca uno para enviarlo como tu siguiente mensaje cuando tu cuadro de mensaje está vacío, o para añadirlo a lo que estás escribiendo. Un botón que ya usaste lleva una marca de verificación.
    - **Listas que reorganizas y envías de vuelta**: mueve elementos entre niveles en una lista por niveles, elige uno de dos cada vez hasta encontrar tu favorito, cambia el impacto o el esfuerzo de una idea y observa cómo las prioridades se reordenan, o marca con una estrella las ideas de un tablero de lluvia de ideas.
      - **Enviar mi lista por niveles**, **Enviar mi clasificación**, **Enviar mis prioridades** y **Desarrollar estas** envían el resultado al agente.
    - **Tarjetas que sigues usando**: marca los medicamentos de hoy, una lista de equipaje o una lista de compras sobre la marcha, lleva la puntuación ronda por ronda, o marca una tarea de mantenimiento como **Hecho hoy**. Lo que marcas o añades se queda en este dispositivo cuando vuelves.
    - **Números que calcula la tarjeta**: el pago de una deuda, un plan de jubilación, ofertas de trabajo, un sueldo, un ritmo de carrera, horas de sueño, el tamaño de una muestra, los aumentos de un telescopio, una relación de contraste o una tabla de verdad se calculan en la propia tarjeta a partir de lo que cambias, de modo que las cifras siguen siendo correctas sea lo que sea lo que haya escrito el agente.
- **Imágenes**: una entrada sin imagen, o cuya imagen no se puede cargar, se muestra sin ella, y su texto ocupa el espacio, de modo que no queda ningún recuadro vacío.
- **Enlaces**: todo lo que una respuesta nombra y que puedas querer abrir (un lugar, un producto, un artículo, un libro, una película, un evento, una página) enlaza a su propia página, tanto en las palabras del agente como en sus tarjetas, para que nunca tengas que buscarlo de nuevo.
  - En una tarjeta, un nombre con enlace aparece subrayado con una pequeña ↗ después, para que se note que es un enlace también en un teléfono: tócalo o haz clic para abrir la página en una pestaña nueva (en una tarjeta de la que eliges, abre la página sin elegir la opción).
  - La dirección de un lugar lo abre en Google Maps, y una tabla puede convertir una columna de nombres en enlaces.
- **Números de una hoja de cálculo o de un archivo**: una tabla, un gráfico, unas cifras clave, una clasificación, un histograma o los valores de un mapa pueden leer sus números de una de tus hojas de cálculo (consulta [Hojas de cálculo](/guide/library#spreadsheets)), o de un archivo CSV, TSV, JSON o JSONL de la carpeta de la conversación o de la de su proyecto, en lugar de contenerlos.
  - Los agentes lo hacen cuando los números están ahí, cuando hay más de unas pocas decenas de filas, o para una tarjeta que quizá quieras conservar: la tarjeta suma, cuenta, agrupa, filtra y ordena por sí misma, de modo que no hay que escribir nada de nuevo.
  - Muestra los números más recientes cada vez que se muestra (también las filas que añadas después, salvo que nombre un rango fijo de celdas).
  - Una línea debajo indica de dónde vienen (**Datos de** *Shop numbers · Sales*, un enlace que abre la hoja de cálculo o el archivo), cuándo se leyeron y, cuando muestra solo una parte, cuánto ("se muestran 1.000 de 12.400"). **Volver a leer** los lee una vez más, y cuando guardas la hoja de cálculo la tarjeta se redibuja sola.
  - Si la hoja de cálculo, su pestaña, una columna o el archivo ya no existen, la tarjeta lo dice con palabras sencillas, con **Reintentar**.
  - Una tarjeta solo lee archivos de las carpetas de su conversación, no de otros lugares de tu computadora, de hasta 50 MB (un archivo JSON, 20 MB) y sus primeras 1.000.000 de filas.
  - Una hoja de cálculo creada en una [sesión confidencial](/guide/sessions#keep-a-session-confidential) solo la leen las tarjetas de esa sesión.
- **Datos escritos de otra manera**: a veces un agente escribe los datos de una tarjeta en una forma distinta de la que la tarjeta admite, por ejemplo las filas de una tabla como listas simples, o los puntos buenos y malos de cada opción debajo de la opción en lugar de en filas.
  - La tarjeta lo muestra todo igualmente: la app coloca cada cosa donde la tarjeta tiene un lugar para ella, y muestra como simples etiquetas y valores los datos con los que no puede hacer ninguna tarjeta, de modo que no se pierde nada de la respuesta.
  - El agente se entera con tu siguiente mensaje, para que la próxima tarjeta salga bien desde el principio.
- **Al pasar el cursor** (o al llegar a ella con el teclado), aparece una pequeña barra en su esquina superior derecha:
  - **Mostrar los datos** muestra lo que escribió el agente (para una tarjeta que lee una hoja de cálculo o un archivo, de dónde lee y qué muestra de él; **Mostrar** vuelve atrás).
  - **Copiar como texto** lo copia como texto sin formato.
  - **Pantalla completa** muestra la tarjeta sola sobre la página, tan ancha como tu ventana (en un teléfono, la pantalla entera), con desplazamiento cuando es alta; **Esc**, **Cerrar** o un clic a un lado te devuelve.
  - En **Más** (…): **Fijar en un tablero** conserva una copia de la tarjeta en uno de tus tableros, uno que elijas o un **Nuevo tablero…** al que le pongas nombre ahí mismo, para volver a ella junto a otras tarjetas (consulta [Tableros](/guide/library#boards)).
  - También en **Más**: **Guardar como imagen** guarda un PNG de la tarjeta tal como se ve, en el tema en que la ves y al doble de su tamaño para que se vea nítida, con el nombre de su título.
  - **Copiar como imagen** pone la misma imagen en el portapapeles, para pegarla en un mensaje o un documento (donde tu navegador permita que las páginas lo hagan). La pantalla completa tiene los dos mismos botones en la parte superior.
  - Una tarjeta con un mapa, un gráfico dibujado por una biblioteca de gráficos, un reproductor de video o la salida de un espacio de pruebas de código en su interior no tiene botones de imagen (aun así se puede fijar): esas partes no se pueden dibujar en una imagen.
- **Cuándo las usan los agentes**: a los agentes se les indica que usen una para cada parte de una respuesta que sea algo para mirar, comparar, elegir, seguir, probar, practicar o conservar, lo que ocurre casi siempre en una respuesta de más de unas pocas líneas.
  - Esas partes son: opciones para sopesar, cosas con imágenes y detalles (lugares, productos, películas, libros, personas, artículos, noticias), números, tiempo y planes, cosas por hacer, cosas por aprender, escritos por revisar, afirmaciones por verificar y próximos pasos que quizá quieras dar. Rellenan las imágenes y reproducen un video donde ver ayuda más que una foto.
  - Lo que una tarjeta no puede decir (el razonamiento, los consejos, las salvedades) se queda en las palabras del agente. La conversación sencilla, una respuesta corta a una pregunta corta y los cambios de código se quedan como texto.
  - Cada respuesta, la primera y cada una de las siguientes, puede contener varias, una por cada una de sus partes (el itinerario de un viaje, el clima y una lista de equipaje), de modo que una conversación reúne tantas como necesiten sus respuestas; una respuesta posterior puede mostrar una de nuevo con sus datos actualizados.
  - El agente encuentra las que encajan con una sola búsqueda: por nombre las que ya conoce, y con unas pocas palabras sobre lo que muestra cada otra parte (por palabras y, cuando **Búsqueda por significado** está activada en [Configuración → Memoria](/settings?s=memory), también por significado), de modo que nunca se le entregan todas.
  - Los [agentes integrados](/guide/agents#the-built-in-agents) se apoyan cada uno en las que se adaptan a su trabajo.
- **En tus apps**: la respuesta de una app también puede ser una tarjeta así, rellenada por el agente de la app en cada ejecución (consulta [La respuesta](/guide/apps#the-answer)), y **Hacer esto de nuevo…** debajo de una respuesta que mostró tarjetas crea una app cuya respuesta son esas tarjetas.
- **Verlas todas**: [UI de respuesta](/answers) muestra cada una con un ejemplo, por grupos: resúmenes, comparaciones, compras, lugares y viajes, comida, planes, trabajo y negocios, números y gráficos, dinero, aprendizaje, ciencia, medios, personas y deportes, escritura y código. **Reproducir mientras llega** muestra una apareciendo como lo haría en una respuesta.

También puedes pedir una con palabras sencillas: “compáralos en una tabla”, “ponlos en un mapa”, “hazme un cuestionario sobre esto”, “dame problemas de práctica sobre esto”, “marca mi ensayo con lo que hay que corregir”. Tus [Pautas de los agentes](/guide/guidelines) (“Responde en texto sin formato, sin tarjetas ni gráficos”) o tu mensaje pueden pedir texto sin formato en su lugar.

### Zoom y pantalla completa

Una conversación se puede mostrar más grande o más pequeña por sí sola, mientras la barra lateral, el encabezado y el cuadro de mensaje se quedan como están. Todo lo que hay en ella crece o se reduce (texto, código, tarjetas e imágenes) y las líneas se ajustan de nuevo para caber. Los niveles son 67, 80, 90, 100, 110, 125, 150, 175 y 200 %; cada dispositivo guarda el suyo, para todas sus sesiones.

- **Claves**: **Ctrl** (**⌘** en una Mac) con **+** o **=** acerca, con **−** aleja, y con **0** vuelve al 100 %.
  - En la app de escritorio, estas opciones también están en **Ver → Acercar**, **Alejar** y **Tamaño real**; fuera de una sesión, cambian el zoom de toda la ventana.
  - Si la conversación ya está al 100 %, **0** restablece el zoom propio del navegador o de la ventana.
- **Ratón y trackpad**: mantén pulsada **Ctrl** y desplázate, o haz el gesto de pellizco en el trackpad. En Safari, el pellizco también funciona.
- **El encabezado**: mientras el nivel no sea 100 %, **− 125 % +** aparece junto a **Detalles**; haz clic en el porcentaje para volver al 100 %.
- **El menú**: el menú ⋯ de la sesión siempre tiene una fila **Zoom**, también en un teléfono.

Lo que estabas leyendo en la parte superior de la pantalla se queda ahí al cambiar el nivel. Una terminal o un editor de código se reserva estas teclas para sí.

El zoom no es lo mismo que [Configuración → App → General → Apariencia → Tamaño del texto](/settings?s=general&find=Text%20size). **Tamaño del texto** agranda el texto de lectura en toda la app (mensajes, páginas de Ayuda y el cuadro donde escribes) y deja las tarjetas y las imágenes como están; el zoom agranda toda la conversación de una sesión, y nada fuera de ella.

**Tablas, código y diagramas en pantalla completa**: una tabla tiene un botón pequeño en su esquina superior derecha, un bloque de código tiene uno junto a **Copiar** (con **Ajustar líneas** a su lado, para partir sus líneas largas en lugar de desplazarse hacia los lados; la vista de pantalla completa mantiene ese ajuste), y un diagrama tiene **Pantalla completa** en su barra. Cada uno se abre sobre la página, donde:

- **− 100 % +** en la parte superior acerca o aleja lo que muestra, y al hacer clic en el porcentaje vuelve al 100 %;
- **Ctrl** o **⌘** con **+**, **−** y **0** hacen lo mismo, y **Ctrl** con el desplazamiento, o un pellizco, hacen zoom alrededor del puntero;
- una vez ampliado, arrastra con el ratón para moverte (el desplazamiento también funciona);
- **Esc**, **Cerrar** o un clic al lado te devuelve a la sesión.

Las imágenes ya se abren en grande al hacer clic en ellas.

### Abrir un paso para ver su salida

Haz clic en cualquier paso para abrirlo. Lo que ves depende del paso:

- **Un comando**: el comando, la carpeta donde se ejecutó, su código de salida y cuánto tardó, un botón de copiar y su salida (**Cargar toda la salida** cuando se cortó).
  - Una comprobación que falló lista primero lo que falló, hasta ocho y luego «3 más» (las pruebas por nombre, los errores de tipos y de lint por archivo y línea). Haz clic en uno para desplazar la salida hasta su línea y marcarla un momento.
- **Una edición de archivo**: el diff (**Cargar el diff completo** cuando se cortó).
- **Una lectura de archivo**: un enlace al archivo y lo que se leyó. Al abrir un paso de lectura de una imagen, ves el archivo tal como está ahora. Haz clic en la imagen para ampliarla.
- **Una página web**: su dirección y lo que se leyó de ella.
- **Una tarea dada a un subagente**: **Tarea asignada**, y lo que devolvió.
- **Cualquier otra cosa**: lo que envió el agente y lo que devolvió.

Un paso puede aparecer marcado como **en segundo plano** (sigue ejecutándose), como **Auto** (decidió el modo Auto de Custom, con el motivo al pasar el puntero) o mostrar un código de salida en rojo.

Parte del trabajo se ejecuta junto a la conversación y aparece sobre el cuadro de mensaje junto con los subagentes de la sesión:

- **Tareas en segundo plano** (un comando que se dejó en ejecución, un monitor, un flujo de trabajo): abre una tarea para ver su salida (Claude Code) y **Detener**la, lo cual pide confirmación antes.
- **Subagentes**: un subagente se abre como una sesión propia. Consulta [Subagentes](/guide/sessions#subagents).
- **Los trabajos que inició la sesión** que están esperando o en ejecución (el comando `job`, trabajos SLURM enviados, ejecuciones de Experimentos) también aparecen ahí, antes del trabajo terminado, porque cuentan en su “N en segundo plano”. Abre un trabajo para ver su panel y su salida.

### El plan

Una sesión puede tener un **Plan**: los pasos del trabajo, cada uno con un estado (**Por hacer**, **Funcionando**, **Hecho**, **Te necesita** o **Fallido**), una nota donde ayude y las versiones anteriores del plan. Se muestra sobre la conversación, plegado en una línea (“Plan · 3 de 7 hechos”, con el paso en que está el agente), y al hacer clic se abre y muestra sus pasos. Ábrelo desde el menú de la sesión (⋯) → **Añadir un plan** o **Mostrar el plan**.

Abre **Plan** para ver qué está en curso, qué pasos requieren tu atención y qué viene después. En **Completado** verás todos los pasos en su orden original. En **Notas** verás las notas del plan, empezando por las más recientes. Al principio, ambas secciones están plegadas para dejar espacio para la conversación.

![El plan abierto con el paso actual resaltado, los próximos pasos y el número de pasos completados](images/sessions-plan.webp)

El agente no tiene que hacer nada nuevo para que exista. La lista de tareas de Claude Code y las actualizaciones del plan de Codex y Antigravity CLI se copian en él a medida que el agente las escribe, y todos los agentes también pueden leerlo y escribirlo con sus propias herramientas (`plan_get`, `plan_set`, `plan_step` y `plan_note`).

La app guarda el plan en su propia base de datos, fuera de la conversación, así que sobrevive a una compactación, a un reinicio y a un cambio a otra cuenta, y una [bifurcación](#fork-a-session) tiene una copia de él.

Tú también puedes cambiarlo:

- **Editar los pasos**: escribe un paso en **Añadir un paso** y pulsa Intro.
  - Haz clic en el texto de un paso para cambiarlo o en su marca redonda para elegir otro estado.
  - Abre **Más acciones** (⋯) junto al paso para añadir o editar una nota, mover el paso o quitarlo. Al mover un paso, se muestra el plan completo para que veas su nueva posición.
- **Versiones anteriores**: el botón del reloj muestra qué cambió, quién lo cambió y cuándo, con **Volver a ella** para recuperar una (como una versión nueva). Cada cambio tuyo o del agente crea una, y se conservan las últimas 60. El botón de la papelera vacía el plan.
- **Cómo le llega al agente**: lo que cambias le llega al agente con tu siguiente mensaje, como una nota breve que dice qué cambió y qué dice ahora el plan; hasta entonces, el plan muestra “Tus cambios llegan al agente con tu siguiente mensaje”.
  - Si el agente escribe su lista de tareas con datos anteriores a tu cambio, tus cambios prevalecen, y `plan_set` le muestra primero tu versión en lugar de sobrescribirla.

Cuando el plan vuelve al agente:

- Después de compactar la conversación, el plan vuelve al agente en una nota breve, con tu siguiente mensaje o con su siguiente llamada a las herramientas propias de la app.
- Una sesión que empieza de nuevo lo recibe con su primer mensaje mientras quede algún paso.
- Los mensajes que [fijaste](#pin-messages) vuelven con él, también cuando no queda ningún paso.
- La siguiente ejecución de una [tarea programada](/guide/tasks) recibe el plan y las notas de la última ejecución, para retomar donde se quedó, y las rondas de un [objetivo](/guide/goals#rounds-kept-or-undone) aparecen entre los pasos (el objetivo las conserva: no puedes editarlas).
- El agente de una [sesión confidencial](#keep-a-session-confidential) no tiene herramientas de plan y su propia lista de tareas no se copia en el plan; los pasos que añadas sí le llegan.

## Crear la memoria de un proyecto antes de que el agente empiece

Cuando empiezas una sesión en la página de inicio dentro de un proyecto cuya [memoria wiki](/guide/wiki-memory) aún es nueva (menos de 10 artículos y ninguna creación a partir del historial ejecutada), y el proyecto tiene material con el que crearla (conversaciones, mensajes de commit, documentos, notas, un README o una carpeta docs/), la sesión te pregunta primero.

Una tarjeta bajo tu mensaje dice **¿Crear primero la memoria de <proyecto>?**, con lo que leería y cuánto tarda aproximadamente antes de que el agente empiece. La sesión muestra **Te necesita** (y recibes la notificación) hasta que elijas:

- **Crear memoria y empezar**: la memoria empieza a crearse, la tarjeta se convierte en su progreso y la sesión muestra **Creando memoria**.
  - Tu mensaje espera (“Se envía al agente cuando la memoria esté lista”) y llega al agente en cuanto se escribe la parte más importante: una visión general del proyecto a partir de sus archivos, sus notas y las conversaciones con más contenido.
  - El resto se sigue creando en segundo plano, y los agentes lo encuentran a medida que se va incorporando.
  - **Empezar ahora** envía tu mensaje de inmediato y deja que la creación continúe; **Detener la creación** la detiene (lo que se escribió se conserva) y arranca el agente.
  - Puedes cerrar la app: el agente arranca por sí solo.
  - Si la creación falla antes de ese punto, la tarjeta lo indica, con **Reintentar** y **Empezar de todos modos**.
  - Si el agente terminó antes de recibir tu mensaje (se bloqueó, o la computadora se reinició durante la espera) y no se puede volver a arrancar, la tarjeta ofrece **Empezar en una nueva sesión**: una nueva sesión con la misma configuración recibe tu mensaje, asume lo que enviaste entretanto y la vacía se archiva.
- **Empezar sin memoria**: el agente arranca ahora, y este proyecto no vuelve a preguntar durante una semana.
- **No preguntar por este proyecto**: nunca vuelve a preguntar por este proyecto. **Crear la wiki a partir del historial…** permanece en el menú **⋯** de la pestaña **Memoria** de los detalles del proyecto.

Todo lo que envíes mientras espera llega al agente después de tu primer mensaje. Solo pregunta cuando empiezas tú mismo una sesión en la página de inicio, nunca para ejecuciones programadas, apps, subagentes ni sesiones que inicia un agente, y tampoco para un proyecto que ya tuvo una creación.

## Aprobar o rechazar lo que el agente quiere hacer

Cuando el agente quiere hacer algo que sus permisos no le dejan hacer por sí solo, espera y pregunta con una tarjeta al final de la conversación: lo que quiere ejecutar, un cambio de archivo con su diff, u otra herramienta y sus detalles, con el tiempo que lleva esperando.

![Una tarjeta de aprobación: el comando que el agente quiere ejecutar, con los botones Permitir, Permitir siempre Bash npm test y Rechazar](images/sessions-approval.webp)

El punto de la sesión se vuelve ámbar, la bandeja de entrada la cuenta y recibes una notificación si las activaste. Puedes responder desde la tarjeta, desde la [bandeja de entrada](/guide/inbox) o, para un simple sí o no, desde la propia notificación donde el navegador muestre botones.

Los botones dependen del agente:

- **Claude Code**: **Permitir**, **Rechazar** y, a menudo, una regla como “Permitir siempre Bash npm test” o “Permitir todas las ediciones en esta sesión”.
- **Codex**:
  - **Permitir**, **Permitir en esta sesión**, **Permitir siempre este comando**, **Rechazar**, **Rechazar y detener**.
  - Para cambios de archivos: **Permitir ediciones en esta sesión**.
  - Para permisos más amplios: **Permitir en este turno** y **Permitir en esta sesión**.
- **Custom**: **Permitir**, **Permitir siempre** seguido de exactamente lo que cubre (solo el comando que aprobaste, para que nada pueda colarse detrás) y **Rechazar**.
- Otros agentes: las opciones que ofrezcan.

**Rechazar** primero abre un cuadro, “Opcional: dile al agente qué hacer en su lugar”; pulsa **Rechazar** de nuevo para enviar, con nota o sin ella. (**Rechazar** de Custom y **Rechazar y detener** de Codex responden de inmediato.)

Una herramienta de una cuenta conectada que configuraste en **Preguntar primero** no pregunta en la sesión: la llamada se retiene en la Bandeja de salida y el agente continúa. Una línea en la conversación dice **Espera tu visto bueno en la Bandeja de salida** y, más tarde, si se envió o se descartó ([La Bandeja de salida](/guide/inbox#the-outbox-calls-held-for-your-ok)).

En el modo **Auto** de Claude Code, la comprobación de seguridad puede rechazar un comando de plano en lugar de preguntar. Entonces aparece sobre el cuadro de mensaje una tarjeta que dice “Claude bloqueó un comando” y por qué. **Aprobar y reintentar** cambia la sesión a Preguntar y hace que el agente vuelva a ejecutarlo, de modo que te llega como una aprobación normal; **Descartar** lo deja como está.

## Reglas: qué pueden hacer los agentes

Las reglas dicen qué pueden hacer los agentes, sea cual sea su modo de permisos: **Permitir** (sigue adelante sin preguntar), **Preguntar** (espera tu visto bueno en una tarjeta) o **Bloque** (nunca se hace). Escribes una regla con tus propias palabras, como “nunca hagas push a main en algoprog/hydor”, “pregunta antes de enviar cualquier correo” o “Drive: solo cambia archivos que haya creado el agente”.

![Configuración → Capacidades → Reglas: tres reglas, cada una con Bloque o Preguntar, lo que cubre y un interruptor, y el cuadro de texto bajo Nueva regla](images/sessions-rules.webp)

Hydor comprueba cada paso con tus reglas antes de que se ejecute, igual para Claude Code, Codex, Custom y los agentes que hablan ACP.

Una regla cubre una o más de estas cosas:

- **Comandos**: un programa y lo que hace, leído como lo lee la shell, de modo que las comillas, las tuberías, `&&`, `sudo` o `env` delante no lo ocultan: `git push` a una rama o a un repositorio, o con `--force`; `rm` sobre archivos fuera de la carpeta de la sesión; `curl` a un sitio.
- **Archivos**: leer, cambiar o eliminar archivos, por ruta (`~/.ssh/**`, `*.env`), o dentro o fuera de la carpeta de la sesión. Los enlaces se siguen hasta donde está realmente el archivo.
- **Herramientas de las apps conectadas**: una herramienta de una [app conectada](/guide/connections), con condiciones sobre lo que recibe: las herramientas de Gmail que envían pero no las que crean borradores, GitHub solo en los repositorios que nombres, Drive solo en los archivos que haya creado esta sesión.
- **La web**: los sitios de los que los agentes descargan páginas o a los que envían cosas.

### Escribir una regla

1. Abre [Configuración → Capacidades → Reglas](/settings?s=rules&find=New%20rule).
2. Escribe la regla bajo **Nueva regla** y pulsa **Crear la regla**.
3. El modelo auxiliar lee tus palabras y Hydor te muestra la regla: qué ocurre (**Permitir**, **Preguntar** o **Bloque**, que puedes cambiar ahí), cada parte de lo que cubre y algunos pasos que **Coincidiría** y que **No coincidiría**.
   - Hydor comprueba esos ejemplos por sí mismo, así que muestran lo que la regla hace de verdad.
   - Si tus palabras no eran lo bastante claras, una línea indica qué no se pudo incluir en la regla.
4. Pulsa **Guardar regla** cuando te parezca bien, o **Cambiar las palabras** para intentarlo de nuevo.

Una regla cuenta al instante, también en las sesiones en curso. Su interruptor la desactiva sin eliminarla.

### Todas las sesiones, un agente, un proyecto o una sesión

Las reglas se guardan en cuatro niveles, y cuenta cada nivel que alcanza a una sesión:

- **Todas las sesiones**: en [Configuración → Capacidades → Reglas](/settings?s=rules).
- **Un agente**: la sección **Reglas** de la configuración del agente ([Agentes](/guide/agents#change-an-agent)). Sus sesiones las respetan.
- **Un proyecto**: la pestaña **Reglas** del proyecto ([Proyectos](/guide/projects#rules)). Todas las sesiones del proyecto las respetan.
- **Una sesión**: **Opciones** → **Reglas** bajo el cuadro de mensaje, o el menú de la sesión → **Configuración de la sesión** → **Reglas**. El diálogo también enumera todas las reglas que alcanzan a la sesión.

Cuando se aplican varias reglas a un paso, gana la más estricta: **Bloque** sobre **Preguntar** y sobre **Permitir**, sea cual sea su nivel.

- Una regla **Permitir** deja pasar un paso solo cuando todo él está cubierto: `npm test && rm -rf build` necesita una regla para ambas partes.
- Un paso que Hydor no puede leer con certeza (un comando guardado en una variable, código ejecutado en línea, una rama que no puede deducir) nunca lo deja pasar una regla, y donde podría aplicarse una regla **Bloque**, te pregunta a ti.

### Probar una regla

Bajo **Probar una regla**, escribe un paso tal como lo daría un agente y pulsa **Probar**: un comando (`git push origin main`), `read ~/.ssh/config` o `write ~/notes.txt`, una llamada a una herramienta (`gmail: send_email {"to": "someone@example.com"}`) o una dirección web. Verás qué harían tus reglas con él (**Bloqueado**, **Pregunta antes**, **Permitido sin preguntar**, o que ninguna regla se aplica) y la regla responsable. En las **Reglas** de una sesión, la prueba usa todas las reglas que alcanzan a esa sesión.

### Cuando una regla bloquea o pregunta

- Un paso que una regla bloquea no se hace: se le dice al agente qué regla lo detuvo, y una línea discreta bajo el turno indica **Bloqueado por tu regla** y la nombra.
- Un paso sobre el que una regla pregunta espera en una tarjeta como cualquier otra aprobación, con la regla nombrada, y la línea indica **Pregunta antes por tu regla**. Las tarjetas que una regla pide esperan por ti en todos los modos de permisos, también en **Omitir** y **Acceso total**.

Después de que permitas tres veces el mismo tipo de paso, su tarjeta te ofrece crear una regla: elige dónde cuenta (todas las sesiones, el agente, el proyecto o esta sesión) y pulsa **Permitir y crear una regla**, o **No volver a ofrecer**.

### No se aplica aquí

La mayoría de los agentes permiten que Hydor compruebe cada paso antes. Algunos no pueden en ciertas configuraciones, y entonces la regla indica **No se aplica aquí**, con el motivo:

- **Claude Code** con los hooks desactivados en su propia configuración: Hydor comprueba solo los pasos sobre los que Claude Code te pregunta (en **Omitir**, ninguno).
- **Codex** cuya versión no permite que Hydor compruebe cada paso antes, o con los hooks desactivados: solo los pasos sobre los que pregunta, los que salen de su sandbox (en **Acceso total**, ninguno).
- **Antigravity CLI**, **Grok Build** y otros agentes que hablan ACP: solo los pasos sobre los que te preguntan antes.

Las reglas sobre las [herramientas de las apps conectadas](/guide/connections) y sobre las herramientas propias de Hydor cuentan en todas partes, ya que esas llamadas pasan por Hydor. **Custom** comprueba cada paso.

## Responder preguntas y aprobar planes

Cuando el agente te pregunta algo, una tarjeta con el borde ámbar muestra las preguntas y sus opciones.

![Una tarjeta de pregunta: la pregunta ¿Dónde te gustaría alojarte? con tres opciones y Otra, Adjuntar archivos, Enviar respuestas y Omitir](images/sessions-question.webp)

- Elige una opción, o varias donde dice “Elige las que quieras”. **Otra — escribe tu propia respuesta** acepta tus propias palabras.
- **Adjuntar archivos** añade archivos a una respuesta.
- Las teclas 1 a 9 eligen una opción de la primera pregunta que aún no has respondido.
- **Enviar respuesta** la envía como tu siguiente mensaje.
  - Si la sesión se detuvo mientras preguntaba, **Reanudar y responder** la inicia de nuevo con tu respuesta.
  - Para una sesión de Claude Code que espera en VS Code o en una terminal, **Responder aquí** la termina allí y la continúa aquí con tu respuesta; una sesión de Codex que está allí hay que responderla allí.

Cuando Antigravity CLI hace una sola pregunta con opciones numeradas, elige una en la tarjeta para enviar su número y ver tu elección en el historial. También puedes responder en el cuadro de mensaje.

Cuando la pregunta llega como una tarjeta de aprobación, sus botones son **Enviar respuestas** y, para Claude Code, **Omitir**.

**Planes.** El plan del agente se aprueba en una tarjeta, y cómo depende del agente:

- **Claude Code**: en el modo **Plan** el agente lee y planifica, y luego muestra su plan en una tarjeta.
  - **Aprobar, aceptar ediciones automáticamente**: sigue adelante y edita sin preguntar.
  - **Aprobar, preguntar antes de editar**.
  - **Seguir planificando**: se queda en Plan; dile qué debe cambiar.
- **Codex**: en su modo Plan, Codex conversa y planifica primero, y puede hacerte preguntas aclaratorias.
- **Custom**: su modo Plan termina con un plan numerado; cambia los permisos (Shift+Tab) y responde para que lo lleve a cabo.

## Rellenar los formularios que pide un servicio

Cuando un servicio que conectaste necesita algo de ti a mitad de una tarea (una fecha, una elección, una página que aprobar), su formulario aparece como una tarjeta, sea cual sea el agente que esté trabajando: “Linear te pide que rellenes un formulario”, “… te pide que abras una página” o “… pide permiso para continuar”.

- Rellena los campos y pulsa **Enviar** (o **Abrir**, que abre la página, o **Permitir**).
- O pulsa **Rechazar** o **Ahora no**.

Los servidores de herramientas propios de Codex preguntan de la misma manera. Consulta [Apps conectadas, claves y herramientas](/guide/connections).

## Cuando un turno puede estar atascado

La barra lateral indica qué hace cada sesión en ejecución (consulta [Qué muestra una fila](/guide/start#what-a-row-shows)): «Probando · 2m 10s · npm run check». Dos cosas ponen la línea en ámbar y añaden un pequeño aviso al final del turno en ejecución en la conversación:

- **Sin salida**: un comando que muestra su salida mientras se ejecuta (los comandos de Codex lo hacen) no ha dicho nada nuevo en cinco minutos: «Sin salida de npm run build durante 7 min». Los comandos que solo esperan (`waitfor`, `job wait`, `sleep`) nunca cuentan, ni tampoco un programa que no muestra salida hasta terminar.
- **Fallando otra vez**: el mismo comando terminó con error tres veces seguidas en este turno: «npm test falló 3 veces seguidas». La advertencia permanece mientras se ejecuta de nuevo o mientras su última ejecución sea la que falló.

El aviso no es una detención. La sesión sigue trabajando, no esperándote, su punto sigue respirando (en ámbar) y no se envía nada a tu teléfono ni a tu escritorio. Tiene tres botones:

- **Enviar una pista** pone el cursor en el cuadro de mensaje: un mensaje que envíes dirige el turno en curso (consulta [Escribir al agente mientras trabaja](#message-the-agent-while-it-works)).
- **Detener** detiene el turno, igual que Detener en el encabezado.
- **Seguir** quita el aviso para ese comando en este turno. Vuelve con otro comando y en el siguiente turno.

El aviso desaparece solo cuando el comando termina bien o termina el turno.

## Escribir al agente mientras trabaja

Puedes escribir mientras un turno está en marcha. Lo que hace Enter entonces lo define **Enviar mientras un agente trabaja** en [Configuración → App → General](/settings?s=general&find=Sending%20while%20an%20agent%20works), para cada navegador:

- **Unirse al turno** (el valor por defecto): Enter añade tu mensaje al turno en curso, de modo que el agente lo tiene en cuenta enseguida. Ctrl+Enter (⌘Enter en Mac) lo pone en la cola.
- **Esperar**: Enter pone tu mensaje en la cola, para que salga cuando termine el turno. Ctrl+Enter lo añade al turno.

El cuadro de mensaje muestra “Enviar un mensaje ahora” o “Poner un mensaje en cola”. En una pantalla táctil, el botón de enviar hace lo que haría Enter.

Todos los agentes admiten unirse a un turno en curso, tanto con los seguimientos enviados mientras trabaja como con **Enviar ahora** en un mensaje de la cola:

- Claude Code, Codex, Custom, Antigravity CLI, Grok Build y Hermes toman tu mensaje en el turno en curso sin cancelarlo.
  - Custom lo recoge en el siguiente paso del modelo, cuando terminan las herramientas en ejecución.
  - Si una sesión antigua de Custom conservada tras una actualización de la app todavía no puede recibir seguimientos en vivo, o Antigravity CLI está esperando en una tarjeta de permiso, el mensaje se queda en la cola hasta que esté listo.
- Otros agentes ACP que solo aceptan una petición a la vez detienen su paso actual y continúan enseguida con tu mensaje.

Un mensaje que entró mientras el agente trabajaba muestra “enviado mientras trabajaba” debajo. La respuesta del agente a ese mensaje aparece como una respuesta bajo tu mensaje, incluso cuando después el agente sigue con su trabajo.

## Gestionar la cola

La **Cola de mensajes** aparece plegada por defecto sobre el cuadro de mensaje. El encabezado muestra cuántos mensajes esperan, cuándo se enviarán y una vista previa del siguiente. Tócalo para ver todos los mensajes. Al abrir la cola se pliega **Trabajo en segundo plano** y viceversa.

Cuando llega un mensaje de otra sesión, ves quién lo envió y una vista previa. Selecciona la vista previa para leer el mensaje completo. Puedes enviar un mensaje de otro agente o quitarlo de la cola. Solo puedes editar tus propios mensajes.

![La cola de mensajes sobre el cuadro de mensaje muestra cuántos mensajes esperan y cuál es el siguiente](images/sessions-queue.webp)

- Si la cola no está en pausa, el siguiente mensaje se envía automáticamente al terminar el turno. Si hay varios, los números indican el orden. Arrastra un mensaje por el asa para cambiarlo.
- **Enviar ahora** envía solo ese mensaje. Si el agente está trabajando, lo recibe en el turno en curso. Si la cola está en pausa, los demás mensajes siguen en pausa.
- En la fila de tu mensaje, elige **⋯ → Editar** para cambiar el texto o quitar archivos adjuntos. Para añadir más, usa **Adjuntar**, pega los archivos o arrástralos y suéltalos. Enter guarda los cambios y Esc los cancela.
- **⋯ → Quitar** saca el mensaje de la cola y elimina sus archivos adjuntos.
- La respuesta de un subagente de Hydor no espera a que termine el turno cuando el agente puede incorporarla mientras trabaja ([Cómo vuelven las respuestas](/guide/research#how-replies-come-back)).
  - Aparece con “entra en el siguiente paso” hasta que el agente la tiene, y **Quitar** la recupera (Codex no la devuelve).
  - Las respuestas que sí esperan al final del turno salen juntas, en un solo mensaje.
- Si detienes al agente o la app se reinicia, el encabezado indica **En pausa**. Elige **Reanudar cola** para que los mensajes se envíen en orden a medida que el agente quede libre.
  - Los mensajes que se envían los agentes entre sí (los mensajes de una sesión a sus subagentes de Hydor y las respuestas de estos) no se pausan con un reinicio: si el agente que esperan sigue trabajando, una respuesta entra en su turno y los demás salen cuando termina el turno.
  - Un límite de gasto alcanzado también retiene la cola; al subir el límite, continúa.

## Enviar más tarde y repetir

Ahora no, pero más tarde: la flecha junto al botón de enviar (**Enviar más tarde**; en un teléfono, también se abre con una pulsación larga en el botón de enviar) guarda lo que escribiste y lo envía a la hora que elijas. Las palabras se quedan en el cuadro hasta que elijas una hora.

- **En una hora**, **Esta tarde** (18:00), **Mañana por la mañana** (09:00) y **El próximo lunes por la mañana** (09:00). No se ofrece una hora que ya pasó (**Esta tarde** a las 20:00).
- **Elegir una hora…**: una fecha y una hora, en tu zona horaria.
- **Repetir…**: todos los días, todos los días laborables, cada semana en un día que elijas, o cada mes en una fecha, a la hora que fijes, con una fecha opcional de **Termina el**. El diálogo indica cuándo se envía el primero («Primer envío: lun 09:00»). Un mes que no tiene esa fecha (el día 31) se omite.

![Dos mensajes esperando para enviarse más tarde bajo la cola, encima del cuadro de mensaje: uno para mañana por la mañana y otro que se repite todos los días laborables, cada uno con Enviar ahora, Editar y Cancelar](images/sessions-later.webp)

Cada mensaje espera bajo la cola, encima del cuadro de mensaje, en todos los dispositivos que usas:

- Sus palabras (dos líneas y luego **más**) y cuándo se envía: «Se envía lun 09:00», o, si se repite, «Todos los días laborables a las 09:00 · próximo lun 09:00 · hasta el 21 ene 2027».
- **Enviar ahora** lo envía de inmediato. Un mensaje que se repite sigue como antes, y uno de una sola vez queda terminado.
- **Editar** cambia sus palabras y su hora, o convierte un mensaje de una sola vez en uno que se repite.
- **Cancelar** lo quita.

Cuando llega la hora, el mensaje entra en la sesión como un mensaje tuyo, palabra por palabra: no se le añade nada, y el agente trabaja con el modelo y los permisos propios de la sesión, como con cualquier mensaje que envías. Si el agente está trabajando en ese momento, entra en la cola como un mensaje que pusiste en cola. Un mensaje de una sola vez desaparece una vez enviado, y uno que se repite, después de su fecha de fin. Mientras tanto, la sesión puede estar detenida: el mensaje la despierta.

Unos pocos límites lo mantienen sencillo:

- Los archivos adjuntos solo van con **Enviar ahora**: si hay archivos en el cuadro, el menú lo indica.
- Una sesión admite hasta 20 mensajes en espera.
- Un mensaje para una sesión que eliminas se descarta, con un aviso. Uno que no se puede enviar tres veces seguidas se detiene y muestra el motivo; **Editar** lo envía de nuevo.

Estos mensajes también aparecen en [Configuración → Tareas programadas](/settings?s=tasks) con una marca de **Mensaje** y el nombre de su sesión, donde cada uno se puede enviar ahora, pausar o cancelar ([Mensajes enviados más tarde](/guide/tasks#messages-sent-later)). Pide a un agente que prepare uno en la conversación («envíame esto el lunes a las 9»): muestra una tarjeta para confirmar, como cualquier tarea programada.

## Cambiar el agente, el modelo, el esfuerzo o los permisos

El cuadro de mensaje de una sesión tiene el **Agente** de la página de inicio y sus tres opciones **Modelo**, **Esfuerzo** y **Permisos**, en un solo chip junto al **+** (que abre **Opciones**, una hoja que sube desde abajo en un teléfono). El chip nombra el agente y el modelo, y el esfuerzo y los permisos cuando no son los habituales; se vuelve ámbar mientras el agente puede hacerlo todo sin preguntar (**Omitir**, o **Acceso total** de Codex).

El menú también incluye estos ajustes de la sesión.

- **Cuenta**: otra cuenta se hace cargo de la sesión desde tu siguiente mensaje; se muestra cuando el agente tiene dos o más cuentas.
- **Confidencial** y **Arena**: se muestran tal como están. Ambas se eligen al empezar una sesión, y un clic indica cómo conseguir la otra.
- **Memoria** y **Límite de gasto**.
- **Enjambre**, **Investigación** y **Pautas**: las mismas opciones y diálogos que en **Configuración de la sesión** del menú de la sesión ([Configuración de la sesión](/guide/research#turn-it-on)). Enjambre e Investigación cambian desde tu siguiente mensaje.

Qué hace cada cambio:

- Otro agente se aplica desde tu siguiente mensaje (consulta [Cambiar de agente en una sesión](/guide/agents#switch-agents-in-a-session)).
- Un cambio de modelo, esfuerzo o permisos se aplica al agente en marcha al instante y se queda con la sesión. Shift+Tab pasa al siguiente modo de permisos.
- El menú **Modelo** también te permite elegir un modelo de otro programa — Claude Code, Codex, Antigravity CLI, Grok Build, Custom u otro agente añadido — usando las pestañas de arriba o buscando entre todos ellos. Al elegir uno, la conversación continúa en ese programa desde tu siguiente mensaje (consulta [Continuar en otro agente](#continue-in-another-agent)).

## Citar parte de una respuesta

Selecciona texto en una respuesta del agente, o en uno de tus propios mensajes: aparece un botón **Presupuesto** encima (debajo en una pantalla táctil). Pone el texto en el cuadro de mensaje como una cita, con el cursor después, para que puedas responder a esa parte o recuperar algo que dijiste antes.

## Fijar mensajes

Fija un mensaje que importa (una regla que diste, una decisión, el encargo) para que el agente lo conserve aunque la conversación se compacte.

1. Pulsa **Fijar** debajo de cualquier mensaje: uno tuyo o una respuesta del agente. Está junto a **Copiar mensaje** y pasa a ser **Dejar de fijar** cuando el mensaje está fijado.
2. Una línea **Fijado · 2** aparece sobre la conversación, debajo del plan (también en un teléfono, bajo el título). Está plegada como el plan; al pulsarla se abren las primeras líneas de cada mensaje fijado.
3. **Ir al mensaje** se desplaza hasta el mensaje y lo resalta, y carga partes anteriores de la conversación si está muy atrás. **Dejar de fijar** lo quita.

La app guarda una copia del texto del mensaje (hasta 4.000 caracteres) con su lugar en la conversación, de modo que un mensaje fijado se mantiene aunque la conversación cambie por debajo: tras una compactación o cuando [continúas en otro agente](#continue-in-another-agent). En una sesión se pueden fijar hasta 20 mensajes. Una [sesión confidencial](#keep-a-session-confidential) no guarda nada, así que no tiene mensajes fijados.

Lo que oye el agente:

- **Cuando fijas mientras trabaja**, se le avisa con tu siguiente mensaje («The user pinned a message in this session, so it matters to them: …»), para que sepa que el mensaje importa.
- **Tras una compactación**, y cuando una sesión vuelve a empezar, los mensajes fijados vuelven a él junto con el plan, bajo «Messages the user pinned in this session:». Los largos se recortan ahí; `plan_get` los lista enteros.
- **Una [bifurcación](#fork-a-session)** recibe una copia de los mensajes fijados, igual que recibe una copia del plan.
- Los agentes no pueden fijar ni dejar de fijar: fijar es cosa tuya. Vaciar el plan no quita los mensajes fijados.

## Buscar texto en una sesión

Pulsa Ctrl+F (⌘F) en una sesión. **Buscar en esta sesión** recorre tus mensajes y los del agente, incluidas las partes que aún no se han cargado (no la salida de los comandos). Escribe dos letras o más; salta a la coincidencia más reciente, resalta las palabras y dice “3 de 12”.

- Enter va a la coincidencia más antigua, Shift+Enter a la más reciente (o usa las flechas), y Esc lo cierra.
- Un mensaje largo plegado se abre en lo que se encontró.
- Un mensaje elegido en el cuadro de búsqueda (Ctrl+K) abre su sesión con esta barra ya rellenada.

## Más sobre el cuadro de mensaje

- ↑ en un cuadro vacío trae de vuelta tus mensajes anteriores de esta sesión, del más reciente al más antiguo; ↓ avanza de nuevo.
- Lo que escribes se guarda como borrador para cada sesión en este navegador, así que sigue ahí cuando vuelves.
- Ctrl+S (⌘S) aparta el borrador y vacía el cuadro; Ctrl+S en un cuadro vacío lo recupera.
- Un pegado muy largo (32.000 caracteres o más) se adjunta como un archivo de texto en lugar de llenar el cuadro.
- El texto de ejemplo te dice qué hará el envío: “Escribe a Claude…”, o “Escribe para continuar…” cuando el agente no está en marcha: al enviar, se inicia de nuevo con toda la conversación.

## El panel de detalles: cambios, comandos e información

**Detalles** en el encabezado abre un panel con cinco pestañas. En una pantalla ancha se coloca junto a la conversación y se mantiene abierto cuando pasas de una sesión a otra. En una pantalla más estrecha se desliza sobre la página. En el teléfono solo se abre cuando lo pides.

![La pestaña Información del panel de detalles: el agente, el estado, la carpeta, la rama y el modelo, cuándo empezó, su actividad, los tokens, la velocidad de salida y dónde se inició](images/sessions-details.webp)

- En **Salida** puedes abrir archivos y páginas de la sesión.
- **Actividad** muestra los mensajes y las acciones recientes, con lo más reciente primero.
- **Cambios**: todos los archivos que la sesión modificó, primero los que más cambiaron, con las líneas añadidas y eliminadas. Haz clic en un archivo para ver el diff de cada edición; **Abrir** abre el archivo.
- **Comandos**: todos los comandos de shell que ejecutó el agente, los más recientes primero, con los filtros **Todos**, **Fallido** y **Fondo**. Haz clic en uno para ver su salida.
- **Información**: los datos de la sesión.
  - El agente, el estado (como en el encabezado: **Hecho**, **Detenidas**, **Fallido** o lo que está haciendo ahora), la carpeta, la rama, el modelo y el esfuerzo, y cuánto del contexto está en uso.
  - Cuándo empezó y cuándo tuvo su última actividad, su actividad (instrucciones, turnos, llamadas a herramientas, comandos), los tokens (de entrada, en caché, de salida), el costo de la API (lo que costaría el mismo trabajo a precios de la API) y la velocidad de salida.
  - Dónde se inició (Hydor, VS Code, una terminal, la app de escritorio de Claude…).
  - Mientras su agente se ejecuta, **Sus programas**: lo que usan ahora (CPU, memoria y cuántos hay), con los [límites](/guide/app#limit-each-session) bajo los que funciona.
  - Más abajo: sus tareas en segundo plano (abre una para ver lo que hizo, o **Detener** la), y **Continuar en una terminal**: el comando que reanuda la sesión en una terminal y el id de la sesión, cada uno con un botón para copiar (Claude Code y Codex).

## Interpretar los indicadores: contexto, caché y velocidad

En cuadros de mensaje estrechos, **Opciones** puede mostrar solo el icono de controles deslizantes. El indicador de contexto permanece separado.

Un pequeño anillo con un porcentaje junto al micrófono se va llenando a medida que la conversación consume la ventana de contexto del modelo; el resto está al pie del menú del chip Opciones:

- **Contexto**: el anillo y la fila **Contexto** en Opciones («42 % en uso»). Apunta al anillo para ver el número exacto de tokens. Se vuelve ámbar por encima del 85 %.
  - Haz clic en el anillo, o en **Compactar** en Opciones, para compactar la conversación (no mientras se ejecuta un turno).
  - En una sesión Custom, apunta al anillo para ver los tokens y un desglose de en qué se usan, y el desglose está bajo la flecha de la fila **Contexto**. Custom condensa por sí mismo, así que no hay **Compactar** y hacer clic en el anillo no hace nada (consulta [Conversaciones largas y salidas largas](/guide/custom#long-conversations-and-long-output)).
- **caché 4m** (Claude Code): la caché del prompt mantiene la conversación lista durante un tiempo (5 minutos o una hora), de modo que el siguiente mensaje es más barato y rápido.
  - La cuenta atrás avanza mientras no envías nada; un mensaje antes de que termine la reutiliza y reinicia la cuenta.
  - **caché fría** significa que el siguiente mensaje la reconstruirá.
- **85 tok/s**: la rapidez con que se escribió la última respuesta, en tokens por segundo.

## Detener un turno, detener el agente o reanudar

El botón **Detener** junto al cuadro de mensaje tiene un anillo giratorio mientras el agente arranca o trabaja. El anillo se pausa cuando te necesita, y se queda quieto si tu dispositivo pide reducir el movimiento.

Cómo pasa una sesión de un estado a otro de los que muestra su encabezado:

```mermaid
flowchart TD
  A[Envías un mensaje] --> B[Funcionando]
  B <-- una aprobación o una pregunta, luego tu respuesta --> C[Te necesita]
  B --> D{¿Cómo termina el turno?}
  D -- finaliza --> E[Hecho]
  D -- pulsas Detener --> F[Detenidas]
  D -- termina con un error --> G[Fallido]
  E & F & G --> H[Un mensaje o Reanudar lo vuelve a iniciar]
  H --> B
```

Cuando el turno termina, el botón Detener permanece, con su anillo, mientras sigan ejecutándose tareas en segundo plano o subagentes que el agente inició, como un subagente de Hydor, un subagente de Claude Code, un comando que se dejó ejecutando o un monitor. El botón de enviar está a su lado, y el cuadro acepta tus mensajes como siempre.

Apunta a Detener para ver qué detiene: «Detiene este turno, 2 subagentes y 1 tarea en segundo plano», o «Detiene 2 subagentes». Detiene todo eso a la vez: el turno, cada subagente que se ejecuta y cada tarea en segundo plano que se ejecuta, y las que estas iniciaron a su vez.

- Un subagente de Hydor detenido de esta forma no envía un informe al agente principal. Si el informe ya estaba en camino, espera en la cola en pausa del agente principal sin reactivarlo. Pulsa **Reanudar cola** para que se entregue.
- Los jobs que la sesión inició (con el comando `job`, o ejecuciones de Experimentos) y el trabajo que su agente dejó ejecutándose por su cuenta (Hydor lo detecta por sí mismo) la mantienen en marcha hasta que terminan: su fila en la barra lateral dice «Esperando 2 jobs · paso 1200/5000 · Faltan 6 min» (o «Esperando 3 ejecuciones · nDCG@10 0.412 ↑ · Faltan 38 min»), y «Trabajando · 1 en segundo plano» cuando también se ejecuta un comando propio. Detener no los detiene, así que no aparece solo por ellos: deténlos en **Jobs**.

Lo que puedes hacer:

- **Detener un turno**: pulsa **Detener** en el encabezado, o el botón de cuadrado redondeado junto al cuadro de mensaje, que también detiene lo que la sesión inició (arriba). (Esc no lo detiene: solo cierra lo que está abierto, como la barra de búsqueda o una lista.)
  - El agente detiene lo que está haciendo; el turno muestra «Detenido después de…».
  - La sesión se muestra detenida en el momento en que pulsas **Detener**, incluso cuando el agente tarda unos segundos en terminar (por ejemplo, para finalizar un comando que estaba ejecutando); si 20 segundos después el agente sigue trabajando, la sesión lo muestra de nuevo trabajando.
  - El agente queda listo para tu siguiente mensaje, y la cola se pausa hasta que la reanudes.
- **Detener el proceso del agente**: el menú de la sesión (⋯) → **Más** → **Detener el proceso del agente**, cuando no se está ejecutando ningún turno. El programa del agente termina; la sesión y su historial se conservan, y muestra cómo terminó su último turno (**Hecho**, **Detenidas** o **Fallido**).
- **Reanudar**: el botón **Reanudar** del encabezado inicia de nuevo el agente con toda la conversación, o simplemente envía un mensaje («Mensaje para continuar…»): eso también lo inicia de nuevo, tanto para Claude Code como para Codex y Custom.
  - Después de **Hecho**, **Reanudar** es un botón más discreto, ya que basta con tu siguiente mensaje.
  - Si se escribió en la sesión hace unos segundos, quizá desde VS Code o una terminal, la app pregunta primero, ya que dos programas que escriben en una misma sesión pueden dañar su historial.
- Un agente inactivo se detiene por sí solo después de tres horas (cuando nada te espera y no se ejecuta ninguna tarea en segundo plano); tu siguiente mensaje lo inicia de nuevo.

## Dar un objetivo a la sesión

Un objetivo mantiene al agente trabajando, ronda tras ronda, hasta que se cumplen las comprobaciones que has acordado. Establécelo desde el menú de la sesión (⋯) → **Establecer un objetivo**, o empieza una sesión con uno desde **Opciones** en la página de inicio. Cómo funcionan los objetivos, desde acordar las comprobaciones hasta dirigir uno mientras se ejecuta, está en [Objetivos](/guide/goals).

## Bifurcar una sesión

Una bifurcación es una nueva sesión que empieza con esta conversación y luego prueba otra cosa; esta sesión se queda como está.

1. Abre el menú de la sesión (⋯) → **Bifurcar**, o pulsa **Bifurcar desde esta respuesta** bajo una respuesta (cualquier respuesta de Claude Code; la última respuesta de un turno terminado en Codex y Custom) para conservar la conversación solo hasta ese punto.
2. Escribe lo que debe hacer la bifurcación («¿Qué debería probar la bifurcación en su lugar?»).
3. Pulsa **Bifurcar** (o Ctrl+Enter).

La bifurcación se abre con el título «… · fork», con el mismo agente, modelo, esfuerzo, permisos y cuenta (cuando esa cuenta tiene la sesión cerrada o está en su límite, la sesión que bifurcas pasa primero a otra cuenta). Una línea en la parte superior dice «Bifurcada de …» con **Abrir** (una bifurcación de Codex muestra solo lo que vino después; la conversación anterior está en el original).

- Las bifurcaciones funcionan para Claude Code, Codex y Custom, y no para una sesión abierta en otra app.
- También se puede bifurcar una respuesta de Claude Code anterior a la compactación de la conversación: la bifurcación empieza con toda la conversación hasta esa respuesta, tal como era antes de compactarse.
- La bifurcación también tiene una copia del [plan](#the-plan) de esta sesión, y se entera de él con su primer mensaje.

## Editar desde aquí

Vuelve a uno de tus mensajes y di otra cosa en su lugar:

1. Pulsa **Editar desde aquí** bajo tu mensaje.
2. Cambia el texto.
3. Marca **Restaurar los archivos como estaban antes de este mensaje** si también deben deshacerse los cambios que el agente hizo desde entonces.
4. Pulsa **Enviar desde aquí** (Enter), o **Cancelar** (Esc).

La conversación continúa en una copia hasta justo antes de ese mensaje, que toma el título de esta sesión; esta sesión se archiva. Detén primero el agente si se está ejecutando un turno. Editar desde aquí funciona para Claude Code, Codex y Custom.

Restaurar los archivos:

- Funciona para Claude Code (a partir de sus propios puntos de control de los mensajes enviados desde esta app), para Custom (los archivos que cambiaron sus propias ediciones; lo que cambiaron los comandos se queda) y para cualquier sesión en un worktree (se toma una instantánea cada vez que envías un mensaje).
- Las sesiones de Codex solo pueden restaurar archivos en un worktree.
- Se rechaza mientras el [objetivo](/guide/goals) de la sesión está comprobando sus archivos o restaurándolos («El objetivo de esta sesión está comprobando sus archivos ahora mismo: espera a que termine o pausa primero el objetivo»); el objetivo en sí se detiene cuando se reemplaza la sesión.

## Continuar en otro agente

Pasa la conversación a otro agente y sigue allí:

1. Abre **Opciones** → **Modelo** bajo el cuadro de mensaje, elige la pestaña de otro programa (o busca entre todos) y escoge un modelo; o abre el menú de la sesión (⋯) → **Continuar en** y elige **Claude Code**, **Codex**, **Custom**, **Antigravity CLI**, **Grok Build** u otro agente añadido.
2. Una nota sobre el cuadro de mensaje indica que tu siguiente mensaje irá allí; las opciones de modelo, esfuerzo y permisos ahora se aplican al nuevo agente. Pulsa × («Quedarse aquí») o elige uno de los modelos de esta sesión para cancelar.
3. Escribe un mensaje, o simplemente envía para continuar. Al enviar una petición, aparece de inmediato en la misma conversación. Si falla el cambio, tu borrador vuelve al cuadro de mensaje.

- El agente empieza con el modo que se muestra en **Opciones → Permisos** antes de enviar, incluido el modo predeterminado que muestra el nuevo programa cuando no has elegido ninguno. Una elección explícita tiene prioridad; por ejemplo, Codex conserva **Acceso total** cuando eso es lo que muestra la opción.
- La conversación se queda en la misma sesión y en la misma URL, con el chat anterior visible. La carpeta, el proyecto, el worktree, los archivos, las páginas guardadas y otros artefactos se quedan con ella.
- El nuevo agente recibe la compactación nativa del agente anterior cuando está disponible; si no, el contexto reciente, y una referencia a la transcripción completa.
- Esto funciona entre cualquiera de tus agentes (excepto sesiones confidenciales y sesiones solo de navegador). Una bifurcación sigue creando una sesión aparte.

## Compactar la conversación

Compactar reemplaza el historial hasta ahora por un resumen, lo que libera espacio en el contexto del modelo para lo que viene después. Usa el menú de la sesión (⋯) → **Más** → **Compactar la conversación**, o haz clic en el indicador de contexto en el cuadro de mensaje, y confirma con **Compactar**. Funciona para Claude Code y Codex, entre turnos. Custom condensa por sí mismo una conversación larga. El [plan](#the-plan) de la sesión se conserva: al agente se le entrega de nuevo en una nota breve.

## Cambiar nombre, fijar, posponer, dar por terminada, archivar o eliminar

La mayoría de estas opciones están en el menú de la sesión (⋯) y en el menú de su fila en la barra lateral: apunta a la fila y haz clic en **⋯** al final, o haz clic derecho sobre ella (en un teléfono, toca su **⋯**).

- **Cambiar nombre**: escribe un título nuevo (hasta 200 caracteres); Intro lo guarda y Esc cancela. Hacer doble clic en el título del encabezado o de la barra lateral, o pulsar F2 con una fila seleccionada, hace lo mismo.
- **Cambiar nombre de la carpeta** (en la barra lateral, para una sesión que no está en un proyecto): un nombre tuyo para la carpeta en la que trabaja, que la barra lateral, las filas de las sesiones y los menús de carpetas muestran en todos tus dispositivos; la carpeta conserva su propio nombre en el disco. Déjalo vacío para usar el de la carpeta.
- **Seleccionar** (en la barra lateral): marca la fila, para archivar, posponer, mover, dar por terminadas o eliminar varias sesiones a la vez. Consulta [Seleccionar varias sesiones](/guide/start#select-several-sessions).
- **Mover a carpeta** (en la barra lateral): coloca la sesión en una de tus carpetas de sesiones, la saca de ella o crea una carpeta nueva para ella. También puedes arrastrar la sesión sobre el encabezado de una carpeta. Consulta [Organizar las sesiones en carpetas](/guide/start#sort-sessions-into-folders).
- **Mover al proyecto** (en la barra lateral, cuando ya tienes proyectos): coloca la sesión en otro proyecto, o en ninguno. También puedes arrastrar la fila sobre el encabezado de un proyecto. Consulta [Mover una sesión a otro proyecto](/guide/start#move-a-session-to-another-project).
  - Solo cambia su proyecto, así que a partir de su siguiente mensaje recibe las pautas, la memoria y los documentos de ese proyecto.
  - Sigue trabajando en su carpeta, sale de su carpeta de la barra lateral, y sus sesiones de subagentes de Hydor se mueven con ella.
  - Un mensaje indica adónde fue, con **Deshacer**.
- **Fijar arriba** / **Dejar de fijar**: las sesiones fijadas permanecen en el grupo **Fijadas**, en el orden en que las arrastres. También puedes arrastrar una sesión desde los grupos de abajo (los de un proyecto o una carpeta, Hoy, Ayer…) hasta Fijadas, o hasta “Suelta aquí para fijar” cuando todavía no hay ninguna fijada.
- **Posponer**: oculta la sesión en el grupo **Pospuestas**, al final, hasta **Durante una hora**, **Durante 3 horas**, **Esta tarde** (mientras sean antes de las 5 p. m.), **Mañana por la mañana**, **Semana siguiente** (el lunes por la mañana) o **Elegir fecha y hora**. Vuelve sola, con un aviso, o antes si te necesita. **Dejar de posponer** la devuelve ahora mismo.
- **Notificaciones**: qué notificaciones envía esta sesión: **Todos**, **Solo cuando me necesite** (aprobaciones, preguntas y fallos) o **Ninguno**, cada opción durante una hora, hasta mañana por la mañana (9) o hasta que la cambies. Su elección prevalece sobre la de su proyecto. Consulta [Silenciar una sesión o un proyecto](/guide/inbox#mute-a-session-or-a-project).
- **Dar por terminada: lista por ahora**: para el trabajo terminado. El agente se detiene (no se ofrece mientras se ejecuta un turno) y la sesión se cuenta como leída; su historial y cualquier worktree se conservan. Para una sesión en un worktree, se abre el diálogo del worktree para que puedas quitarlo.
- **Archivar** / **Desarchivar**: saca la sesión de la lista; no se elimina nada.
  - Sus sesiones de subagentes de Hydor, a cualquier profundidad, que aún no estén archivadas se archivan con ella.
  - Las sesiones archivadas se encuentran con el cuadro de búsqueda (Ctrl+K), marcadas como **Archivada**; abre una y elige **Desarchivar** en su menú.
  - Las sesiones de subagentes que se archivaron con ella también vuelven, mientras que una que archivaste por separado sigue archivada.
- **Eliminar sesión**: tras confirmar, el historial de la sesión se elimina del disco, así que desaparece también de la línea de comandos del propio agente y de VS Code. **Eliminar** en el menú de su fila en la barra lateral hace lo mismo.
  - Sus sesiones de subagentes de Hydor se eliminan con ella, incluidas las archivadas, y la pregunta indica cuántas son (“Sus 3 sesiones de subagentes se eliminan con ella.”).
  - Esto no se puede deshacer.

Hasta que la elimines, la app conserva todas las sesiones, incluso cuando el programa del propio agente elimina su conversación (Claude Code lo hace a los 30 días, salvo que se le indique otra cosa): vuelve a aparecer, en la lista y se puede abrir. Las sesiones que nadie ha usado durante un año se eliminan solas, a menos que las fijes o lo cambies en Configuración → General (consulta [Eliminar sesiones inactivas](/guide/app#delete-inactive-sessions)).

Fijar, dejar de fijar, archivar, desarchivar y posponer muestran un aviso con **Deshacer**, y Ctrl+Z los deshace en un plazo de 8 segundos. Para hacer cualquiera de estas acciones con varias sesiones a la vez, selecciónalas en la barra lateral (consulta [Seleccionar varias sesiones](/guide/start#select-several-sessions)).

## Compartir un enlace de solo lectura

El menú de la sesión (⋯) → **Compartir un enlace de solo lectura** crea un enlace que cualquiera puede abrir sin tu contraseña (no disponible para una [sesión confidencial](#keep-a-session-confidential)). Ven la conversación a medida que avanza (mensajes, los pasos por su nombre, cambios en archivos y páginas que el agente mostró), pero no la salida de los comandos ni el razonamiento del agente, y no pueden escribir ni cambiar nada.

1. Elige cuánto tiempo funcionará (**Un día**, **Una semana**, **Un mes**, **Hasta que lo desactives**).
2. Pulsa **Crear un enlace**; el enlace se muestra una sola vez.

El mismo diálogo muestra los enlaces que funcionan ahora, cuántas veces se abrió cada uno, y permite desactivar uno. Consulta [Teléfonos, otras máquinas y cómo compartir](/guide/devices).

## Exportar una conversación

El menú de la sesión (⋯) → **Exportar** saca la conversación del chat:

- **Exportar como Markdown** la descarga como un archivo Markdown con el título de la sesión como nombre, para guardarla, enviarla o abrirla en cualquier app de notas.
- **Copiar como Markdown** pone el mismo texto en el portapapeles, para pegarlo en unas notas, un correo u otra app.
- **Guardar como documento** crea un documento con ella, guardado en el proyecto de la sesión (aparece en los **Archivos** del proyecto; sin proyecto se queda con esta conversación), para leerlo, editarlo, comentarlo, imprimirlo y exportarlo como Word o PDF allí. Un mensaje avisa cuando está listo; **Abrir** te lleva a él.

Qué se incluye:

- El título y la fecha, y luego cada uno de tus mensajes y cada una de las respuestas del agente, en orden, con sus horas.
- Los pasos de un turno se omiten, y en su lugar aparece una línea como “Trabajó 2 min · 5 pasos”. Los archivos que el agente entregó se enumeran por su nombre.
- Las tarjetas de respuesta se convierten en texto legible, con las tablas como tablas (una comparación, una tabla de datos, los números de un gráfico).
- Los diagramas se conservan como su código Mermaid y las fórmulas matemáticas como LaTeX, tal como las escribió el agente.
- En el documento también se incluyen las imágenes que adjuntaste a tus mensajes y las imágenes que el agente entregó.

Una [sesión confidencial](#keep-a-session-confidential) también se exporta, y su documento se queda en esta computadora como el resto de su trabajo: las imágenes de la web se dejan como enlaces en lugar de descargarse. Desde una terminal, `hydor sessions export` hace lo mismo ([Hydor en una terminal](/guide/terminal)).

## Trabajar en un worktree

Un worktree es una copia independiente de los archivos de un repositorio en una rama nueva, de modo que un agente pueda cambiar cosas sin tocar tu propia copia, y varios agentes puedan trabajar a la vez en un mismo repositorio.

- **Crear uno**: en la página de inicio, abre **Carpeta** y activa **Nuevo worktree desde …** (la carpeta debe estar en un repositorio git). La app crea una rama llamada `agent/` más unas palabras de tu tarea, a partir de la rama activa, y una carpeta para ella en la carpeta de datos de la app. El ajuste se conserva para la próxima vez.
- **Instantáneas**: en un worktree, la app guarda una instantánea de los archivos cada vez que envías un mensaje, para que [Editar desde aquí](#edit-from-here) pueda restaurarlos.
- **Verlo**: el menú de la sesión (⋯) → **Carpeta y código** → **Worktree: agent/…** muestra la rama y aquella de la que salió, su carpeta, cuántos commits lleva de adelanto o de retraso y los cambios sin confirmar, con **Revisar sus cambios** y **Abrir en Git**.
- **Quitarlo** cuando el trabajo esté terminado: en el mismo diálogo, **Quitar worktree**. La carpeta desaparece; la sesión conserva su historial.
  - La rama permanece, así que nada de lo confirmado se pierde, a menos que marques **Eliminar también la rama …** (una rama sin nada nuevo se elimina de todos modos).
  - Si hay cambios sin confirmar, marca primero **Descartar los … cambios sin confirmar**.
  - El agente se detiene si estaba en ejecución, y las bifurcaciones o ediciones que comparten el worktree también lo pierden.

## Abrir un pull request

Desde la rama de una sesión, el menú de la sesión (⋯) → **Carpeta y código** → **Abrir un pull request** abre un pull request en GitHub o Gitea. Necesitas una cuenta en [Configuración → Control de código fuente](/settings?s=scm).

- **Escríbelo por mí** redacta el título y la descripción a partir de los commits y del diff.
- Una casilla puede hacer commit de los cambios sin confirmar antes.
- **Borrador** lo marca como borrador.
- La rama se sube cuando pulsas **Abrir pull request**.
- **Vincular un pull request que ya existe…** vincula uno abierto en otro lugar.

Los enlaces a pull requests e issues de los servidores de tus cuentas también se muestran como etiquetas en [respuestas y mensajes](#turns-steps-and-replies).

Una vez vinculado, su estado y sus comprobaciones aparecen como una insignia en la barra lateral y en el encabezado, y se actualizan cada pocos minutos, con un aviso cuando se fusiona o terminan sus comprobaciones. La misma opción del menú, que ahora se llama **Pull request #12**, tiene **Abrir en GitHub** (o Gitea), **Revisar los cambios**, **Comprobar ahora** y **Desvincular**. **Revisar los cambios** en el submenú recorre, archivo por archivo, lo que cambia la rama. Consulta [Archivos, Git, Terminal y vista previa](/guide/files-git).

## Cuando un límite de uso detiene una sesión

Cuando un plan de Claude Code o de Codex se queda sin uso, un aviso sobre el cuadro de mensaje indica de quién es el límite alcanzado, qué límite es y cuándo se restablece. Lo que haga la sesión después depende de tus otras cuentas y de tu configuración:

```mermaid
flowchart TD
  A[Un plan se queda sin uso] --> B{¿Otra cuenta de ese agente tiene uso disponible?}
  B -- Sí --> C{¿Está activado Cambiar de cuenta en un límite?}
  C -- Sí --> D[La sesión pasa a esa cuenta y sigue]
  C -- No --> E[El aviso indica esa cuenta y ofrece Activar]
  B -- No --> F{¿Está activado Reanudar tras los límites de uso, o pulsaste Reanudar al reinicio?}
  F -- Sí --> G[La sesión continúa sola un minuto después del reinicio]
  F -- No --> H[El aviso indica cuándo se reinicia el límite]
```

El aviso indica de quién es el límite de una de estas maneras:

- “Has alcanzado el límite de uso de Claude Code” con una sola cuenta de ese agente con la sesión iniciada.
- “Todas tus cuentas de Claude Code han alcanzado su límite de uso” cuando tienes varias y ninguna tiene uso disponible.
- La cuenta por su nombre o correo (“Work ha alcanzado su límite de uso”) cuando otra todavía tiene.

Las cuentas con la sesión cerrada no cuentan. Cuando ninguna tiene uso disponible y **Cambiar de cuenta en un límite** está activado, el aviso nombra la cuenta que se restablece primero, donde la sesión continuará entonces (“Work se restablece primero, en 3 h 36 min”).

Cuando otra cuenta de ese agente todavía tiene uso disponible, no ves ningún aviso mientras **Cambiar de cuenta en un límite** esté activado: la sesión pasa a esa cuenta y continúa (las sesiones nuevas también empiezan en una que tenga uso disponible).

- Si esa cuenta está reservada para las sesiones que se movieron allí justo antes, la sesión espera, y su aviso lo indica (“Work 3 todavía tiene uso disponible, reservado para las 4 sesiones que se movieron allí.”).
- Con la opción desactivada, el aviso nombra esa cuenta y ofrece **Activar**.

- **Reanudar al restablecer** continúa la sesión por sí sola un minuto después de que se restablezca el límite, con el mensaje “Continúa donde lo dejaste.” Entonces el aviso indica cuándo, con **Cancelar**.
- **Usar un restablecimiento**: cuando tu cuenta dispone de restablecimientos de límite, el aviso indica cuántos, y esta opción usa uno ahora.
- [Reanudar tras los límites de uso](/settings?s=general&find=Resume%20after%20usage%20limits) en Configuración → App → General hace esto con todas las sesiones que detiene un límite.
  - Con la opción activada, no ves ninguna advertencia en la sesión. Una línea sobre el cuadro de mensaje indica de quién es el límite alcanzado (como hace el aviso), qué límite es y cuándo continúa (“Todas tus cuentas de Claude Code han alcanzado su límite de uso”, y luego “Sesión actual (5 h) · Continúa sola en 3 h 15 min.”).
  - La línea incluye **Usar un restablecimiento** cuando tienes uno, y **Cancelar**.
  - Una sesión que detuviste tú mismo con **Detener** no continúa sola.

La hora sigue al límite: si el restablecimiento cambia, o el uso vuelve antes, la sesión continúa entonces. Consulta [Uso, límites y costos](/guide/usage).

## Sesiones que se ejecutan en VS Code o en una terminal

Las sesiones interactivas de Claude Code y Codex en esta computadora aparecen en la lista, incluidas las que ejecutas en VS Code, en una terminal o en la app de escritorio de Claude. Mientras se ejecutan allí, la lista muestra “Trabajando en VS Code”, “Te necesita en la terminal” o “Abrir en VS Code” (un punto gris), y puedes seguirlas a medida que trabajan. Si una te espera allí, la app te avisa solo si un minuto después sigue esperando.

- **Tomar el control de una sesión de Claude Code**: pulsa **Continuar aquí** en su encabezado, o simplemente envía un mensaje (“Abrir en VS Code — al enviar se mueve aquí”).
  - La app pregunta primero: finaliza la sesión en esa app, deteniendo lo que esté haciendo, y la reanuda aquí con todo su historial.
  - Esa app la muestra como finalizada; puedes volver a abrirla allí más tarde.
- **Las sesiones de Codex** abiertas en otro lugar son de solo lectura aquí, porque un único proceso de Codex allí atiende todos sus hilos. Continúala allí, o ciérrala allí y luego reanúdala aquí.
- No se puede bifurcar mientras una sesión está abierta en otra app.

## Subagentes

Un agente puede encargar partes de un trabajo a subagentes y recibir sus resultados. Hay dos tipos, y la app indica cuál es cuál.

![Tres subagentes de Hydor: uno trabajando, uno esperando una dependencia y uno terminado](images/sessions-subagents.webp)

### Los dos tipos

- Un **subagente de Hydor** es una sesión propia que Hydor inicia, con el mismo programa que su sesión principal (otro distinto solo cuando lo pides por su nombre).
  - Puedes abrirlo desde la conversación o bandeja principal y hablar con él.
  - Tiene su propio costo y su propia parte del límite de gasto de la sesión principal, y su respuesta vuelve a la sesión principal como un mensaje.
- Un **subagente de Claude Code** (con Codex, un “subagente de Codex”: el nombre del programa de la propia sesión) es uno que ese programa ejecuta dentro de la sesión durante una parte breve de su trabajo.
  - Hydor los desactiva en las sesiones que ejecuta, así que solo los ves en sesiones que se ejecutan en VS Code o en una terminal, y en sesiones anteriores.
  - Se abre desde la conversación o bandeja principal, con toda su conversación en una página propia, sin una fila separada en la barra lateral.
  - Pero no puedes hablar con él (su responsable sí), lo que gasta cuenta como gasto del propio responsable, y no tiene parte de ningún límite de gasto.

### En la barra lateral y en la conversación

Solo las tareas que pides seguir por separado aparecen bajo su sesión principal (`sidebar_role: task`). El trabajo interno, incluidas las revisiones adversariales y los subagentes del programa, permanece en la conversación y bandeja principal. Los nuevos hijos son internos por defecto; los antiguos sin clasificar conservan su agrupación.

- Haz clic en el grupo de tareas para ver sus tareas secundarias.
- Las tareas secundarias siguen agrupadas al terminar; el grupo permanece abierto mientras ves una.
- Los miembros de un enjambre se muestran como “miembros del enjambre”, y los de una campaña como “miembros de la campaña”.

En la conversación de la sesión principal, los subagentes que inició un turno se muestran juntos en una tarjeta bajo ese turno: los subagentes de Hydor en una tarjeta, y los del propio programa (de Claude Code o de Codex) en otra.

- Su línea superior indica cuántos hay y de qué tipo, con lo que comparten todos (“6 subagentes de Claude Code · Sonnet 5.5”, “3 subagentes de Hydor · Claude Code · Sonnet 5.5”, “4 investigadores” en una investigación profunda), y cómo van (“5 trabajando · 1 terminado”, también “1 te necesita”, “1 detenido”, “1 fallido”).
- Haz clic en esa línea para plegar o desplegar la tarjeta: está abierta mientras alguno trabaja o te necesita, y se pliega a esa única línea cuando todos han terminado.

Debajo, cada subagente tiene una línea:

- **Un punto** del color de su estado: azul mientras trabaja, con un suave pulso; ámbar cuando te necesita; verde cuando ha terminado; gris cuando está detenido; rojo cuando ha fallado.
- **Su título**, y en una pantalla ancha lo que tiene y los demás no (su tipo o modelo, el agente tuyo con el que trabaja, su nivel).
- **Cómo va**: cuánto tiempo lleva trabajando, “Te necesita”, cuándo terminó (“hace 3 min”), “Detenido” o “Fallido”.
- La línea de un subagente de Hydor muestra también lo que costó, y al apuntar a uno que subió de nivel aparece “Subió de nivel desde” su primer nivel y por qué.
- Haz clic en una línea para abrir el subagente.

Mientras otros siguen trabajando, los que han terminado se pliegan en una sola línea, como “4 terminados: ” y sus títulos: haz clic en ella para verlos. Los que han fallado se quedan como líneas propias. Con más de seis trabajando, se muestran cinco, con **Mostrar 3 más**.

Un turno que inició un solo subagente lo muestra como una tarjeta de una línea: su icono con un punto de estado, su título, qué es (“Subagente de Claude Code · Explore · Sonnet 5.5”, o “Subagente de Hydor · Claude Code · Sonnet 5.5”, con el agente con el que trabaja y su nivel cuando los tiene), y cómo va.

### Reproducir el trabajo del equipo

Abre **⋯ → Reproducción de la ejecución** en la sesión principal para ver el trabajo de sus subagentes de Hydor, incluidos los de enjambres y campañas, y el de los subagentes propios del programa que tienen historial guardado.

![Reproducción de la ejecución con cuatro pistas de agentes y un archivo editado durante turnos superpuestos](images/sessions-replay.webp)

Cada agente tiene una pista. Las barras muestran los turnos registrados y las flechas conectan las delegaciones y los mensajes. Usa **Reproducir**, **Pausa**, el control deslizante o la lista de eventos para recorrer la reproducción. Selecciona una lectura o una edición para ver la ruta del archivo. Un indicador de archivo compartido señala que dos agentes accedieron a la misma ruta durante turnos que se solaparon y que al menos uno la editó.

Selecciona **Ir a la fuente** para abrir el paso en la conversación o la publicación del tablero del equipo, si está disponible. Los tokens y el coste aparecen si se registraron en el historial. La reproducción muestra la actividad reciente con fecha de las sesiones que puedes leer.

### Detener un subagente

Para detener uno, apunta a su línea (o llega a ella con Tab) y **Detener** aparece en lugar de su tiempo; en una pantalla táctil siempre hay un pequeño botón de detener.

- Un subagente de Claude Code pregunta primero (“¿Detener este subagente?”).
- Un subagente de Hydor se detiene de inmediato.
- Un subagente de Codex no se puede detener uno por uno desde aquí.
- El menú **⋯** de la tarjeta tiene **Detener 5 subagentes** (con cuántos se pueden detener), que los detiene todos sin preguntar.

La llamada que inició un subagente queda como un paso en el trabajo plegado del turno.

### Cuando un subagente responde

Cuando vuelve un subagente que trabajó en segundo plano, la conversación de la sesión principal muestra una línea: “Respuesta de” y su título, o “… fue detenido”, o “… se detuvo con un error”, con el comienzo de lo que escribió.

- Haz clic en ella para leer la respuesta, y en **Abrir su sesión** para ir a ella.
- La respuesta de un subagente de Codex se obtiene de su propia conversación cuando abres la línea.
- Una respuesta que llegó mientras la sesión principal aún trabajaba se muestra en su lugar, entre los pasos anteriores y posteriores.

### Dentro de la sesión de un subagente

Dentro de un subagente de Hydor, una barra sobre el cuadro de mensajes dice “Subagente de” y el título de la sesión principal (“sus respuestas vuelven allí”), con **Abrir la sesión principal**.

Un subagente de Claude Code o de Codex también se abre como una sesión, de solo lectura:

- Muestra la tarea que se le encargó, sus pasos y su respuesta, en directo mientras trabaja, sin cuadro de mensajes y sin **Reanudar** ni menú de la sesión.
- En lugar del cuadro de mensajes, una barra dice “Subagente de Claude Code de” y el título de la sesión principal (“sus respuestas vuelven allí”), con **Abrir la sesión principal**.
- Mientras un subagente de Claude Code trabaja, **Detener** en su encabezado lo detiene, preguntando primero.
- Enviarle un mensaje, reanudarlo, bifurcarlo, traspasarlo o eliminarlo se rechaza: su programa lo ejecuta dentro de la sesión de su sesión principal, así que habla con la sesión principal.

### Una sesión principal cuyos subagentes siguen en ejecución

Una sesión principal cuyo propio turno terminó mientras sus subagentes siguen en ejecución no ha terminado: su punto sigue “respirando” en azul, el anillo del botón Detener del cuadro de mensajes sigue girando, su estado dice “Trabajando · 2 subagentes en ejecución”, no muestra la marca “Listo” y se queda en Activas, y aún puedes enviarle un mensaje. Esto vale para una sesión de Claude Code y para una de Codex.

Un subagente de Hydor también cuenta como en ejecución mientras los subagentes o las tareas en segundo plano que inició (un comando, un monitor), o los trabajos que inició o el trabajo que dejó en marcha por su cuenta, siguen en ejecución después de terminar su propio turno, de modo que su sesión principal aparece como trabajando, no como terminada. Un límite de gasto en la sesión principal cubre a sus subagentes de Hydor, y lo que gasta un subagente de Claude Code o de Codex ya es gasto de la propia sesión principal. Consulta [Investigación profunda, segundas opiniones y varios agentes](/guide/research).

Un subagente de Hydor es una sesión propia, pero acompaña a su responsable cuando lo archivas, eliminas o mueves:

- Al archivar al responsable se archivan también las sesiones de sus subagentes, a cualquier profundidad, y al desarchivarlo se recuperan las que se archivaron con él.
- Al eliminarlo se eliminan también ellas, las archivadas incluidas, después de una pregunta que indica cuántas son.
- Al moverlo a otro proyecto, ellas también se mueven a ese proyecto.

Consulta [Cambiar nombre, fijar, posponer, dar por terminada, archivar o eliminar](#rename-pin-snooze-settle-archive-or-delete).

### La bandeja de trabajo

Sobre el cuadro de mensaje, **Trabajo en segundo plano** muestra cuántos elementos están en ejecución, cuántos esperan y cuántos han fallado. La cifra de elementos en espera incluye los trabajos en cola y los subagentes que esperan a que termine otra sesión o un trabajo, o a que llegue una respuesta.

- Toca el encabezado para ver las filas agrupadas por estado. Primero ves lo que requiere tu atención y lo que ha fallado. Toca un grupo para abrirlo o plegarlo. Una sesión de Hydor muestra **Inactivo** si no se ha registrado ningún resultado y no queda nada pendiente. **Hecho** indica que el turno acabó y todas las dependencias se resolvieron.
- Toca un subagente para abrir su sesión, o toca una tarea o un trabajo para ver su salida.
- Abre un motivo enlazado para ver qué sesión necesita tu respuesta, qué trabajo sigue ejecutándose o de qué sesión se espera respuesta. Una dependencia ausente no tiene un registro disponible. Una dependencia obsoleta carece de un resultado utilizable y no hay una forma conocida de que avance, por ejemplo cuando otra sesión termina su turno sin responder. En un ciclo, la espera vuelve a una sesión que ya estaba esperando en la cadena.
- Si una fila ofrece **Detener**, úsalo para detener ese subagente o tarea. Para detener una tarea se pide confirmación. Para detener un trabajo, usa su propio menú.
- Junto a **Trabajo en segundo plano**, elige **⋯ → Detener todo** y confirma. Se detienen el turno actual, los subagentes y las tareas que Hydor puede detener. Los mensajes en cola se pausan. Los trabajos siguen en ejecución.
- Mientras haya trabajo activo, los elementos inactivos, terminados o detenidos aparecen plegados por defecto. Si ya no hay trabajo activo, al abrir la bandeja ves sus filas directamente.
- Una sesión abierta en VS Code o en una terminal muestra sus tareas en la bandeja, pero no puede detenerlas.
- Los miembros de un enjambre o de una campaña se muestran en su tablero, no aquí.

Los agentes pueden consultar el estado de su equipo con `session_dependencies` e indicar que esperan a una sesión de su equipo de Hydor, a un trabajo propio o a la respuesta a un mensaje que enviaron a otra sesión. Al empezar otro turno se borra esa indicación. Hydor sigue los registros de subagentes, trabajos, aprobaciones y mensajes.

### Cuántos se ejecutan a la vez

Cuántos subagentes de Hydor ejecuta una sesión a la vez se define en [Configuración → Capacidades → Subagentes](/settings?s=children): esos ajustes son para los subagentes de Hydor, porque los subagentes propios de Claude Code y de Codex se ejecutan dentro de su sesión. Con [Liderar con subagentes](/settings?s=models&find=Lead%20with%20subagents) activado en Configuración → Modelos → Niveles, el agente principal de una sesión planifica, encarga partes claras a subagentes de niveles más baratos y revisa su trabajo.

## Sesiones que se escriben entre sí

Un agente puede escribir a otra de tus sesiones, sea cual sea el agente que se ejecuta allí (Claude Code, Codex, Custom u otro agente): para avisarle de un cambio en su trabajo, o para preguntarle algo. Solo pídelo: "Avisa a la sesión que ejecuta los trabajos de entrenamiento de que sus scripts ahora están en una carpeta nueva."

- **Tú permites cada mensaje** en una tarjeta que muestra adónde va y qué dice. En una sesión con **Acceso total**, el agente no pregunta.
- **Una sesión en curso** recibe el mensaje cuando termina su turno actual.
- **El mensaje aparece allí como enviado por la sesión que lo envía**, no por ti: una línea "De …" que se abre al mensaje, con **Abrir** para ir a esa sesión. Su agente sabe que el mensaje no es tuyo, y tus propias instrucciones van primero.
- **El otro agente puede responder**, y su respuesta llega a la primera sesión como un mensaje.
- **Ves cómo va**: el mensaje aparece en la conversación que lo envía como **Mensaje a…**, y una pequeña marca debajo lo sigue en vivo (más abajo).
- **No a subagentes**: un agente escribe directamente a sus propios subagentes de Hydor. Los subagentes de otra sesión, las sesiones archivadas y las sesiones abiertas en VS Code o en una terminal no aceptan mensajes, y un proyecto con **Se puede buscar desde otros proyectos** desactivado no acepta ninguno de sesiones de otros proyectos. Una sesión de Antigravity CLI muestra el mensaje para que lo envíes tú.
- **Como máximo seis seguidos**: entre dos sesiones cualesquiera pueden ir y venir seis mensajes, en cualquier dirección, hasta que escribas en una de ellas; tu propio mensaje en cualquiera de las dos sesiones reinicia la cuenta. Pasado eso, se le indica al agente que diga lo que queda en tus manos. Detrás hay un tope de 60 mensajes por hora desde una sesión. Los mensajes que un agente envía a sus propios subagentes de Hydor no cuentan.

### Cómo va un mensaje a otra sesión

El paso muestra debajo una marca que se actualiza sola:

- **✓ En cola**: espera a que termine el turno actual de la otra sesión.
- **✓✓ Entregado**: entró en el turno del otro agente.
- **Trabajando en ello: …**: ese turno está en marcha, con lo que la sesión está haciendo ahora (las mismas palabras que usan **sessions_at_work** y la barra lateral).
- **Respondida**: la otra sesión respondió con `message_session`, durante ese turno o justo después. Haz clic para ir a la respuesta en la conversación.
- **Listo, sin respuesta**: el turno terminó y la otra sesión no escribió nada de vuelta.
- **Detenida:** (en rojo): el turno terminó con un error, con la primera línea del error (sin enlaces, claves, direcciones ni rutas).
- **Límite de uso, vuelve ~21:00** (en ámbar): un límite de uso la detuvo, y con **Reanudar tras los límites de uso** activado continúa entonces. Sin una hora, Hydor no la continuará por sí mismo.

Haz clic en el nombre de la sesión para abrirla.

Al agente que envía no se le informa de cada paso: solo cuando el mensaje **se detuvo con un error** o **alcanzó un límite de uso**, recibe una nota breve de la app, mostrada en su conversación como una fila discreta, y puede responder entonces. No se envía nada por **Listo, sin respuesta**. Un agente puede consultar el estado por sí mismo: `message_session` devuelve el id del mensaje, y con `status` (un id, o la clave o el enlace de una sesión) indica cómo van los mensajes que envió.

## Dirige a otras sesiones con &

Escribe **&** en el cuadro de mensaje para enviar el mismo mensaje también a otras sesiones tuyas: "¿Es seguro este cambio del esquema para &Data-cleanup?" El agente de aquí recibe tu mensaje como siempre; las sesiones que nombras reciben una copia.

1. Escribe **&**. Se abre una lista de tus otras sesiones y de tus [agentes que mantienen una conversación](/guide/agents#an-agent-with-a-conversation-of-its-own); escribe parte de un título para acotarla. Primero van las sesiones del mismo checkout que esta, luego las que están en curso y después el resto, según lo recientemente que estuvieron activas.
2. Elige una con ↑ ↓ y Enter o Tab (o con un clic). Su título corto se escribe en el mensaje como **&Titulo-corto**, y el cuadro la muestra bajo **También va a**, donde su × la quita de nuevo. En un mensaje puedes nombrar hasta 5 sesiones.
3. Envía. Cada sesión nombrada recibe tu mensaje **como tuyo**: allí aparece como **De ti, en "…"** con **Volver allí** para regresar aquí, y su agente lo trata como una petición tuya, no como la nota de un colega. Un agente que mantiene una conversación lo recibe en su **Bandeja de entrada**.

Qué ocurre después:

- **Cada copia tiene su marca**: bajo tu mensaje, una fila por cada sesión nombrada sigue su copia en vivo, con los mismos estados que [un mensaje a otra sesión](#how-a-message-to-another-session-is-going): **En cola**, **Entregado**, **Trabajando en ello: …**, **Respondida**, **Listo, sin respuesta**, **Detenida:** con el error, o **Límite de uso, vuelve ~21:00**. Haz clic en el nombre de la sesión para abrirla.
- **Las respuestas vuelven**: cuando termina el turno de la sesión nombrada que tomó tu copia, su última respuesta llega aquí como un mensaje **De esa sesión**, como los mensajes entre sesiones, y el agente de esta sesión la oye como cualquier otra. **Respondida** bajo tu mensaje va hasta ella. De un turno que se detuvo con un error o que detuviste tú no vuelve nada.
- **El agente de aquí sabe quién más lo recibió**: tu mensaje lleva una línea, que la página omite, con las sesiones que recibieron una copia.
- **Sin límite de cadena**: el mensaje lo escribiste tú, así que no cuenta en ningún límite de [seis mensajes seguidos](#sessions-that-write-to-each-other), y una copia y su respuesta tampoco cuentan.
- **A quién puedes nombrar**: las mismas sesiones a las que puede escribir un agente. Las sesiones archivadas, los subagentes, las sesiones abiertas en VS Code o en una terminal, los proyectos con **Se puede buscar desde otros proyectos** desactivado y las [sesiones confidenciales](#keep-a-session-confidential) no están en la lista. Una sesión en curso toma la copia cuando termina su turno.
- **& en código es texto normal**: dentro de `` `comillas invertidas` `` o de un bloque de código, & no nombra a nadie, y en medio de una palabra ("R&D") no hace nada.

El mensaje propio de un agente a otra sesión es distinto: va **de ese agente** y cuenta en el límite. Consulta [Sesiones que se escriben entre sí](#sessions-that-write-to-each-other).

## Sesiones que saben unas de otras

Cuando una sesión empieza, y con cada mensaje posterior, Hydor informa a su agente de tus **otras** sesiones que tienen que ver con su trabajo, para que dos de ellas no editen los mismos archivos ni hagan dos veces la misma tarea. Nunca enumera todas las sesiones: mira las recientes (las que están en curso, con trabajos en ejecución o activas en las últimas 3 horas) y las ordena según:

- **Dónde trabajan**: primero el mismo checkout, luego el mismo repositorio en otro worktree, luego el mismo proyecto.
- **Lo que puede chocar**: archivos que cambiaron y no han confirmado (commit), sobre todo archivos que esta sesión también cambió.
- **Si están en curso ahora**, o tienen trabajos o ejecuciones en marcha.
- **Cuánto se parece su tarea**, por significado (con los vectores de sesión del cuadro de búsqueda, cuando **Búsqueda por significado** está activada en [Configuración → Memoria](/settings?s=memory)) y por palabras.

Solo se informa de las pocas que quedan más arriba, cinco como máximo. Cada una viene con lo que está haciendo ahora, su paso del plan, sus trabajos y sus archivos sin confirmar, y se aconseja al agente que se coordine con `message_session` y deje en paz los cambios de la otra sesión. Un mensaje posterior solo menciona lo que es nuevo. Una sesión de otro proyecto cuenta solo cuando su tarea se parece mucho a la de esta (trabajo repetido).

Al empezar una sesión en un proyecto Git, el agente recibe, aparte de la clasificación, una lista breve de tus otras sesiones del mismo repositorio que cumplen los requisitos, incluidas las que trabajan en otros worktrees. Para cada sesión, muestra la rama que tiene en uso, su clave y su tarea. Pueden aparecer sesiones que estén trabajando ahora o que hayan estado activas en las últimas 3 horas (el plazo predeterminado), aunque sus tareas no estén relacionadas. El agente puede coordinarse con `message_session` y consultar las ramas cuando lo necesite con `sessions_at_work` y `branches: true`.

- **Pídelo cuando quieras**: los agentes también tienen una herramienta `sessions_at_work` que da la misma clasificación a petición. Admite unas palabras que buscar, todos los proyectos en lugar de solo este, cuántas horas atrás mirar (de 1 a 48, 3 por defecto), cuántas sesiones mostrar (10 por defecto, 25 como máximo) o una sesión en detalle: su plan, sus peticiones y los archivos que cambió en las últimas 24 horas.
- **Un aviso antes de un choque**: cuando un agente cambia un archivo que otra sesión en curso cambió y no ha confirmado, recibe un aviso. Claude Code lo oye justo antes de la edición, Custom con la respuesta de la edición, y Codex y otros agentes con su siguiente paso que llame a Hydor, o con el siguiente mensaje. Se avisa una sola vez por archivo y por otra sesión, y la edición nunca se bloquea.
- **Quién se deja fuera**: de una [sesión confidencial](#keep-a-session-confidential) nunca se informa, ni tampoco de las sesiones de otra persona. Los subagentes de Hydor propios de una sesión y su responsable se dejan fuera (de sus subagentes se ocupan la bandeja **Trabajo en segundo plano** y `child_sessions`), pero se incluyen otros subagentes del mismo responsable, porque comparten un checkout.
- **Siempre activo**: no hay ningún ajuste para ello.

## Todo lo que hay en el menú de la sesión

El botón ⋯ en la esquina superior derecha de una sesión abre su menú. Algunos elementos solo aparecen cuando corresponden; el menú de una [sesión confidencial](#keep-a-session-confidential) no tiene **Compartir un enlace de solo lectura**, **Abrir un pull request**, **Abrir un navegador**, **Cuentas conectadas**, **Convertir esto en una automatización** ni **Guardar como app**, y su memoria permanece desactivada.

![El menú de la sesión: Cambiar nombre, Fijar, Posponer, Notificaciones, Dar por terminada, Bifurcar, Establecer un objetivo, Segunda opinión, Añadir un plan, Compartir un enlace de solo lectura, Exportar, Carpeta y código, Configuración de la sesión, Más, Zoom, Archivar y Eliminar](images/sessions-menu.webp)

**Mantener la sesión en orden**

- **Cambiar nombre**: edita el título en el mismo lugar.
- **Zoom**: **−**, el nivel y **+**, para [la conversación](#zoom-in-and-full-screen) en este dispositivo; haz clic en el nivel para volver al 100%.
- **Fijar arriba** / **Dejar de fijar**.
- **Posponer** (un submenú de horas), o **Dejar de posponer (de vuelta a las …)** mientras está pospuesta.
- **Notificaciones** (un submenú): **Todos**, **Solo cuando me necesite** o **Ninguno**, y luego por cuánto tiempo (consulta [Silenciar una sesión o un proyecto](/guide/inbox#mute-a-session-or-a-project)).
- **Dar por terminada: lista por ahora**: detiene el agente y marca la sesión como leída (no mientras se ejecuta un turno).
- **Archivar** / **Desarchivar**: junto con las sesiones de sus subagentes de Hydor.
- **Eliminar sesión**: borra su historial del disco, y el de las sesiones de sus subagentes de Hydor también, después de que lo confirmes.

**Trabajar con la conversación**

- **Bifurcar**: una nueva sesión a partir de esta conversación (Claude Code, Codex, Custom).
- **Continuar en** (o **Continuar en Codex**, **Continuar en Claude Code**, …): lleva la conversación a otro agente (Claude Code, Codex, Custom, Antigravity CLI, Grok Build u otro agente añadido).
- **Establecer un objetivo**: el agente y tú acuerdan las comprobaciones, y trabaja ronda tras ronda hasta que se cumplen; todos los agentes; mientras no haya un objetivo establecido. Consulta [Objetivos](/guide/goals).
- **Añadir un plan**, o **Mostrar el plan** / **Contraer el plan** cuando la sesión ya tiene uno: el [plan](#the-plan) sobre la conversación.
- **Segunda opinión**: el modelo de otra empresa revisa el trabajo de un turno según lo que pediste, y sus hallazgos aparecen bajo ese turno. Consulta [Investigación profunda, segundas opiniones y varios agentes](/guide/research).
- **Compartir un enlace de solo lectura**.
- **Exportar** (un submenú): **Exportar como Markdown**, **Copiar como Markdown** y **Guardar como documento**. Consulta [Exportar una conversación](#export-a-conversation).

**Carpeta y código** (un submenú, para sesiones con una carpeta):

- **Revisar los cambios**: lo que cambia la rama, archivo por archivo.
- **Abrir un pull request**, o **Pull request #12** cuando ya hay uno.
- **Worktree: agent/…**: el diálogo del worktree (sesiones en un worktree).
- **Explorar la carpeta**: abre Archivos en la carpeta de la sesión.
- **Mostrar en Finder**, **Mostrar en el Explorador de archivos** o **Mostrar en la carpeta**: en la app de escritorio, la carpeta de la sesión seleccionada en el administrador de archivos del sistema (consulta [Trabajar con archivos y carpetas](/guide/files-git#work-with-files-and-folders)).
- **Abrir una terminal aquí**: Un terminal nuevo empieza en el worktree de la sesión, si tiene uno; si no, en su carpeta de trabajo. Se abre en el panel inferior en una computadora o en la página Terminal en un teléfono.

**Configuración de la sesión** (un submenú):

- **Memoria**, con **Activado** o **Desactivado** al lado: activa o desactiva la memoria para esta sesión (“Desactivada para todos” cuando la memoria está desactivada en Configuración). Consulta [Memoria](/guide/memory).
- **Límite de gasto**, con el límite al lado: establécelo, cámbialo o auméntalo, y elige en qué momento te pregunta por el camino (**Preguntarme en**). Consulta [Uso, límites y costos](/guide/usage).
- **Reglas**: todas las reglas que alcanzan a la sesión, sus propias reglas para añadir, y **Probar una regla**. Consulta [Reglas: lo que pueden hacer los agentes](#rules-what-agents-may-do).
- **Cuentas conectadas**: activa o desactiva cada cuenta conectada solo para esta sesión. Consulta [Apps conectadas, claves y herramientas](/guide/connections).
- **Enjambre**, con **Desactivado**, **Activado** o **Campaña** al lado: abre un diálogo para activar o desactivar un enjambre o una campaña a partir de tu próximo mensaje. Consulta [Investigación profunda, segundas opiniones y varios agentes](/guide/research#set-a-swarm-on-a-hard-problem).
- **Investigación profunda**, con **Desactivada** o el número de búsquedas al lado: abre un diálogo para activar, desactivar o cambiar una investigación profunda a partir de tu próximo mensaje. Consulta [Investigación profunda, segundas opiniones y varios agentes](/guide/research#turn-it-on). (Enjambre e Investigación profunda no se muestran en una sesión confidencial, ni en una sesión iniciada por otra sesión.)
- **Agente**, con su nombre al lado: abre la página del agente (sesiones con un agente). El cuadro de mensajes lo cambia.

**Más** (un submenú):

- **Abrir un navegador** / **Mostrar el navegador**: el navegador de los agentes para esta sesión, que puedes ver y tomar el control. Consulta [Búsqueda y navegador](/guide/web).
- **Convertir esto en una automatización**: el modelo auxiliar lee la sesión y redacta una tarea programada a partir de ella; cambia lo que quieras, pruébala con una ejecución de prueba y luego guarda. Consulta [Tareas programadas](/guide/tasks).
- **Guardar como app**: inicia una nueva app a partir de esta sesión. Consulta [Apps](/guide/apps).
- **Compactar la conversación** (Claude Code y Codex).
- **Copiar el comando para reanudar en la CLI**: el comando para continuar esta sesión en una terminal.
- **Detener el proceso del agente** (mientras el agente se ejecuta y no hay un turno en curso).

## Usa el espacio de trabajo de la sesión

Abre el **Terminal** o el **Navegador** de esta sesión para trabajar junto a su conversación. Ajusta el **Ancho del espacio de trabajo** en ventanas amplias o la **Altura del espacio de trabajo** en ventanas estrechas; la herramienta y ambos tamaños se guardan para esta sesión en este dispositivo. El terminal se inicia en el worktree, si existe, o en la carpeta de trabajo, y se reconecta al recargar. Las pestañas del navegador permanecen en su sesión.

![QA](images/session-workspace-compact.webp)

## Pregunta a un agente

- «¿Cómo adjunto una captura de pantalla a una sesión nueva?»
- «¿Cómo puedo ver la imagen que leyó Antigravity CLI?»
- “¿Qué queda por hacer en este plan y en qué pasos se necesita mi ayuda?”
- “¿Cómo abro la conversación desde una solicitud en mi bandeja de entrada?”
- “Empieza una sesión de Claude Code en ~/code/blog en un nuevo worktree que añada un feed RSS, con un límite de gasto de 5 $.”
- “Pregúntame cuando esta sesión haya gastado 2 $, y otra vez a los 4 $.”
- “¿Qué sesiones terminaron desde esta mañana? Da por cerradas las que ya están listas y archiva las de la semana pasada.”
- “¿Por qué esta sesión dice Failed, y qué debo enviar para intentarlo de nuevo?”
- “Amplía la conversación al 125 % en este dispositivo.”
- “El texto de mis sesiones se ve pequeño en mi laptop: haz la conversación más grande.”
- “¿Cuánto costó el último turno de esta sesión y cuánto de eso fue la caché?”
- “Pospón la sesión de los formularios de impuestos hasta el lunes a las 9.”
- “Silencia esta sesión durante una hora, pero avísame si necesita una aprobación.”
- “Nombra mis nuevas sesiones con la fecha al principio.”
- “Mueve esta sesión a mi proyecto Tesis y archiva las sesiones que empezó cuando terminen.”
- “Pon el gráfico de ventas y las cifras clave que me acabas de mostrar en mi tablero Tienda.”
- “Haz una bifurcación de la sesión release-notes y prueba una versión más corta.”
- «¿Qué está haciendo ahora cada una de mis sesiones en ejecución y cuál de ellas parece atascada?»
- “Haz un plan para esta refactorización y marca cada paso cuando lo termines.”
- “¿Qué queda del plan de esta sesión y qué paso necesita de mí?”
- “Muéstrame las versiones anteriores del plan de esta sesión y vuelve a la que había antes de mi último cambio.”
- “¿Qué mensajes he fijado en esta sesión y qué dicen?”
- “Fija mi primer mensaje de esta sesión.” (Los agentes no pueden fijar: te dicen que pulses **Fijar** debajo del mensaje.)
- “Cambia la sesión ‘Limpieza de datos’ a Accept edits y envía: continúa con el siguiente archivo.”
- “Continúa esta conversación en Codex y mantenla en la misma sesión.”
- “¿Qué permisos usará Codex si continúo la conversación allí?”
- “Envía esta corrección a mi sesión de Custom en ejecución; si es anterior a la actualización, ponla en cola hasta que termine el turno.”
- «Envía “revisar el despliegue” a esta sesión mañana a las 9».
- «Todos los días laborables a las 9, pídele a esta sesión el estado de la compilación, hasta fin de mes».
- «¿Qué mensajes están esperando para enviarse más tarde en esta sesión? Cancela el del lunes».
- “¿Qué significa el anillo giratorio en Detener?”
- “Después de elegir Detener todo, ¿cómo envío un solo mensaje de la cola y dejo los demás en pausa?”
- «¿Qué subagente me necesita y cuáles esperan a otra sesión o a un trabajo?»
- “¿Cuáles de estos subagentes empezó Hydor y cuáles Claude Code?”
- “Abre el subagente que escribió las pruebas.”
- "Reproduce el trabajo de este equipo y muéstrame dónde dos agentes accedieron al mismo archivo."
- "Cuéntale a la sesión que los scripts de evaluación movieron el retriever, y avísame si se detiene o llega a su límite."
- "¿Respondió la sesión a la que escribí antes a mi mensaje?"
- "Vincula el pull request que abriste en tu respuesta, para que pueda ver si se fusionó y si sus comprobaciones pasan."
- "¿A qué sesiones puedo dirigirme con & desde esta, y cuáles de ellas están en curso?"
- "Envié mi pregunta a la sesión de datos con &: ¿qué respondió?"
- “¿Hay alguna otra sesión trabajando ahora en este repo, y alguna está cambiando archivos que estoy a punto de editar?”
- “¿Cuál de mis sesiones de las últimas 24 horas tocó los archivos de `server/`? Muéstrame la que más se parece a esta tarea.”
- “¿Qué ramas usan mis sesiones activas o recientes en este repositorio, incluidas las de otros worktrees? Muéstrame la clave y la tarea de cada sesión.”
- “Explícame cómo funciona una bomba de calor, con un diagrama del ciclo y una imagen de una.”
- “Compara los tres lectores de libros electrónicos en una tabla y elige uno por mí.”
- “Guarda nuestra conversación sobre bicicletas eléctricas como un documento en mi proyecto Tesis.”
- “Muéstrame en un mapa los mejores sitios de ramen cerca de la estación de Shibuya.”
- “Hazme un cuestionario sobre la Revolución francesa: cinco preguntas.”
- “Dame problemas de práctica sobre cómo resolver ecuaciones cuadráticas, con pistas.”
- “Marca en mi ensayo lo que hay que corregir y dame la versión corregida.”
- “Verifica estas cinco afirmaciones del artículo.”
- “Déjame probar este fragmento de Python y modificarlo.”
- “¿Cuáles de mis modelos pueden ejecutar una sesión confidencial y cuál usaría?”
- “Empieza una sesión confidencial en ~/reviews/4711 que revise allí el artículo para ICLR.”
- “¿Por qué mi sesión confidencial no puede buscar en la web y qué sí funciona en ella?”
- “Muestra por qué los pesos de atención suman 1, con las ecuaciones y un ejemplo numérico.”
- “Haz un gráfico de la pestaña Ventas de mi hoja de cálculo de cifras de la tienda por mes, una línea por región, y mantenlo actualizado.”
- “¿Por qué mi nueva sesión preguntó si construir primero la memoria del proyecto y qué pasa si elijo Start now?”
- “¿Por qué mi sesión sigue funcionando después de que el agente haya respondido?”
- “¿Puedo seguir la lectura en Hydor mientras una sesión de Codex se ejecuta en VS Code?”
- “Dile a mi sesión de Codex que sus scripts de entrenamiento están ahora en una carpeta nueva, y pregúntale si sus trabajos siguen ejecutándose.”
- “Crea una regla para todas las sesiones: nunca hacer push a main en algoprog/hydor.”
- “¿Cuáles de mis reglas detendrían `git push --force origin main` en esta sesión?”
- “¿Por qué mi regla sobre enviar correos dice Not enforced here para Grok Build?”

- "Explica en qué carpeta se abre el terminal del menú de la sesión cuando esta usa un worktree."

- «¿Por qué una respuesta terminada sigue apareciendo como en curso?»

- "¿Por qué Codex sigue trabajando después de un evento inactivo anterior?"

- "¿Cómo cambio el tamaño del terminal o navegador de la sesión en una pantalla estrecha?"

- "¿Por qué Opciones se convierte en un icono en un panel de sesión estrecho?"

Una sesión sigue trabajando mientras su programa tenga comandos sin terminar, incluso entre respuestas. Esos comandos cuentan como trabajo en segundo plano, también en sesiones secundarias. Los comandos completados dejan de contar; los recuentos antiguos no mantienen activo un programa que ha terminado o fallado.

- ¿Por qué mi sesión sigue trabajando después de que el agente haya respondido?

- "¿Por qué esta sesión no pudo crear una conexión privada?"

- "¿Por qué el comando de esta sesión confidencial indicó que no tiene acceso a la red?"

- “¿Cómo dibujo en esta captura y te envío los cambios?”
