# Apps conectadas, claves y herramientas

Conecta una sola vez los servicios que usas (tu correo, Notion, GitHub, Stripe, una carpeta de esta computadora…) en **Apps conectadas**, dentro de la página Apps, y todos los agentes y apps podrán trabajar con ellos.

Guarda las claves de API y los inicios de sesión en una bóveda cifrada que los agentes usan sin llegar a verlos, añade servidores de herramientas a Claude Code y Codex, y plugins a Claude Code. Úsalo cuando quieras que los agentes actúen en tus propias cuentas, llamen a un servicio con tu clave o tengan herramientas que no traen de serie.

![Apps → Apps conectadas: los servicios que conectaste, el mercado y tus claves](images/connections.webp)

## Qué son las conexiones, las claves y las herramientas

Los agentes pueden hacer más cuando les das herramientas. Hay tres lugares para hacerlo:

- **Apps conectadas** ([Apps → Apps conectadas](/apps/connected)): servicios de un mercado, conectados una sola vez para todos los agentes: Claude Code, Codex, Custom y los agentes que hablan ACP, y las apps que ejecutan. Cada cuenta conectada da sus herramientas a los agentes.
- **La bóveda** (la pestaña **Claves** de la misma página): claves de API, tokens y contraseñas de inicios de sesión.
  - Una clave de API es una contraseña que te da un servicio para que los programas puedan usar tu cuenta.
  - Los agentes las usan para llamar a un servicio, iniciar sesión en un sitio o ejecutar un programa, pero nunca las ven.
- **Servidores MCP y plugins** ([Configuración → Servidores MCP](/settings?s=mcp) y [Configuración → Plugins](/settings?s=plugins)): servidores de herramientas que configuras tú mismo, para Claude Code, Codex o Custom, y plugins que aportan habilidades y herramientas a todos los agentes (consulta [Plugins](/guide/plugins)).

MCP (el Model Context Protocol) es la forma común en que un servicio ofrece herramientas a los agentes. Una cuenta conectada es un servidor MCP que Hydor configura y en el que inicia sesión para todos los agentes. Los servidores MCP de Configuración → Agentes son los que configuras a mano, con un comando o una dirección.

Las cuentas conectadas y los servidores MCP también pueden mantenerse iguales en otra máquina, y el inicio de sesión y las claves de cada cuenta se quedan en cada máquina (consulta [Mantén sincronizadas las habilidades, los plugins y las conexiones](/guide/devices#keep-skills-plugins-and-connections-in-step)).

## Abrir Apps conectadas

Abre **Apps** en la barra de iconos y elige **Apps conectadas** en su columna (en un teléfono, su pestaña **Apps conectadas**), o ve a [Apps → Apps conectadas](/apps/connected). (Antes estaban en Configuración, como Conexiones: un enlace antiguo a ellas te trae aquí.) Bajo una línea que explica para qué sirven, con **Conectar un servicio**, hay tres pestañas:

- **Conectada**: las cuentas que conectaste y cómo está cada una. El número de la pestaña las cuenta; **Apps conectadas** en la columna (o su pestaña en un teléfono) también las cuenta.
- **Mercado**: todos los servicios que puedes conectar.
- **Claves**: la bóveda. El número de la pestaña cuenta tus claves.

La página se abre en **Conectada** cuando has conectado algo, y en **Mercado** cuando no. Cada pestaña tiene su propia dirección (`/apps/connected?tab=market`, `?tab=keys`). En un teléfono las pestañas se desplazan hacia los lados, y los cuadros de diálogo suben desde la parte inferior de la pantalla.

## Encontrar un servicio en el mercado

Abre [la pestaña Mercado](/apps/connected?tab=market).

- El cuadro de búsqueda («Buscar … servicios: correo, Notion, facturas…») busca en nombres, descripciones, palabras clave y categorías. Cada palabra que escribas debe coincidir.
- Las categorías se muestran de una en una, cada una con el número de servicios que tiene: **Todos los servicios** (**Todos** como chip) y los tipos siguientes. En una computadora son una lista junto a los servicios; en una pantalla más estrecha, chips bajo el cuadro de búsqueda que se desplazan hacia los lados.
  - **Notas y documentos**, **Tareas y proyectos**, **Correo, chat y reuniones**, **Calendario y agenda**, **Archivos y almacenamiento**, **Diseño y multimedia**.
  - **Herramientas para desarrolladores**, **Nube y alojamiento**, **Bases de datos y datos**, **Analítica y monitoreo**, **Ventas, marketing y soporte**.
  - **Pagos y finanzas**, **Sitios web y tiendas**, **Búsqueda y la web**, **IA y automatización**, **Viajes y vida diaria** y **En esta computadora**.
- **Destacados**: una fila de tarjetas más grandes para servicios conocidos (Notion, Linear, GitHub, Figma, Stripe, Zapier…).
  - Se muestra mientras no hayas buscado ni elegido una categoría; en una computadora sus flechas la desplazan.
  - Los servicios van después, bajo **Todos los servicios** (o la categoría elegida, o **Encontrados** cuando buscas), con el número que hay. En un teléfono son las filas de una sola lista.

Cada tarjeta muestra el nombre del servicio, lo que un agente puede hacer con él y cómo se conecta:

| La tarjeta dice | Qué significa |
| --- | --- |
| **Inicio de sesión en el navegador** | Inicias sesión en tu cuenta en el navegador. |
| **Clave de API** | Pegas una clave que te da el servicio. |
| **Sin inicio de sesión** | No hay nada que introducir. |
| **Se ejecuta en esta computadora** | Un programa que Hydor inicia aquí cuando un agente lo necesita. |
| **Se ejecuta aquí, con una clave** | Lo mismo, con una clave que le das. |
| **Dirección y contraseña de app** | Tu dirección de correo y una contraseña creada para programas de correo (Email). |

Una marca de verificación junto al nombre significa que alguien comprobó que el servidor del servicio responde como indica su entrada. **sin comprobar** significa que nadie lo ha hecho todavía. Los servicios que conectaste muestran **Conectada** (o **Iniciar sesión de nuevo**) donde los demás muestran **Conectar**.

Algunos de los que hay:

- **Notas, tareas y proyectos**: Notion, Craft, Linear, Asana, Atlassian (Jira y Confluence), ClickUp, monday.com, Todoist.
- **Correo, chat y calendarios**: Email (cualquier cuenta de correo, con una contraseña de app), Gmail, Slack, Fireflies, Granola, Google Calendar, Calendly.
- **Archivos y diseño**: Google Drive, Dropbox, Box, Figma, Canva, Miro, Gamma, Cloudinary.
- **Herramientas para desarrolladores y alojamiento**: GitHub, GitLab, Sentry, CircleCI, Postman, Cloudflare, Vercel, Netlify, Railway, Context7, DeepWiki.
- **Datos y analítica**: Airtable, Supabase, Neon, PostgreSQL, MongoDB, SQLite, PostHog, Mixpanel, Amplitude, Datadog.
- **Negocios**: Stripe, PayPal, Plaid, Square, HubSpot, Intercom, Attio, Klaviyo, Webflow, Wix, WordPress.com.
- **Búsqueda y la web**: Exa, Perplexity, Tavily, Brave Search, Firecrawl, Wolfram, un navegador Playwright.
- **IA y vida diaria**: Hugging Face, Zapier, AllTrails, Kiwi.com, trivago, Strava.
- **En esta computadora**: Archivos de esta computadora (las carpetas que elijas), Git, Hora y un grafo de memoria.

Para desarrollar juegos, conecta cada editor con su propio puente. Con Godot puedes inspeccionar los nodos de una escena, con Unity leer la consola, con Unreal Engine listar los actores de un nivel y con Blender inspeccionar un modelo. Meshy genera modelos 3D y PixelLab genera gráficos de píxeles y animaciones. Activa las herramientas de generación que necesites. Generar recursos puede consumir créditos.

Cuando ningún servicio coincide, la página dice **Ningún servicio coincide**. Puedes añadir el servicio tú mismo: consulta [Añadir un servicio al mercado](/guide/connections#add-a-service-to-the-marketplace). Los servicios nuevos llegan con las actualizaciones de la app.

## Conectar un servicio

Cada servicio se conecta desde su tarjeta en el mercado, en un único cuadro de diálogo. Lo que pide el cuadro depende del servicio.

![El cuadro de diálogo de un servicio que usa una clave, Firecrawl: qué hace, cómo se conecta, dónde se ejecuta, el campo Clave y Conectar](images/connections-connect.webp)

1. Haz clic en la tarjeta del servicio. El cuadro muestra:
   - qué hace, su categoría, cómo se conecta y **Comprobada** con una fecha (o **Dirección sin comprobar todavía**);
   - **Sitio web** y **Documentación**, que enlazan con el servicio;
   - un recuadro con el lugar donde se ejecuta: la dirección del servidor o el comando que se ejecuta aquí. También indica que cada agente recibe las herramientas del servicio con su nombre corto (las de Notion, con «notion») y que puedes desactivarlo por sesión.
2. Lee la nota del recuadro amarillo, si hay alguna. Dice qué debes saber antes, como «Necesita uv (uvx) en esta computadora.» o que un servicio necesita tu propio cliente de inicio de sesión.
3. Rellena lo que pide el cuadro y haz clic en **Conectar**, o en **Iniciar sesión en** y el nombre del servicio.

Una vez conectado, el servicio pasa a la pestaña **Conectada** y se prueba en segundo plano.

### Servicios sin nada que introducir

Haz clic en **Conectar**. Algunos piden antes un ajuste:

- GitLab pide su dirección (gitlab.com, a menos que uses la tuya).
- Archivos de esta computadora pide las carpetas que puede usar, como rutas completas, una por línea. Solo puede leer y modificar archivos dentro de ellas.
- SQLite pide el archivo de la base de datos.

Los campos marcados como **opcional** pueden quedar vacíos. **Obtener una** junto a un campo enlaza con el lugar donde obtienes ese valor.

### Servicios que usan una clave

Un servicio de internet tiene un campo **Clave**, con **Obtener una clave** que enlaza con la página donde se crea. Uno que se ejecuta aquí pide su clave en uno o más campos propios (un token, una cadena de conexión). Pega la clave y haz clic en **Conectar**.

La clave va a la bóveda, cifrada. A partir de entonces solo ves sus últimos caracteres. GitHub, por ejemplo, usa un token de acceso personal de permisos específicos: una clave que puedes limitar a los repositorios y permisos que quieras que tengan los agentes.

### Servicios en los que inicias sesión en el navegador

1. Haz clic en **Iniciar sesión en** y el nombre del servicio.
2. En una computadora se abre una ventana pequeña. En un teléfono, la página de inicio de sesión del servicio se abre en la misma pestaña.
3. Inicia sesión y permite el acceso. Mientras lo haces, el cuadro dice «Esperando a que termines de iniciar sesión…».
4. Cuando termines, un aviso dice que la cuenta está conectada. En un teléfono vuelves a Apps → Apps conectadas.

En Hydor Tauri, el inicio de sesión se abre en tu navegador predeterminado y la app sigue esperando el resultado. Cuando el navegador te indique que vuelvas, regresa a Hydor; esa pestaña no necesita una contraseña de Hydor. Esto también se aplica al iniciar sesión en un servidor MCP HTTP.

Los tokens se quedan cifrados en esta computadora y se renuevan solos; los agentes nunca los ven. Un inicio de sesión debe terminarse en 15 minutos; después, empieza de nuevo. Si rechazas el acceso, se te avisa con «No permitiste el acceso».

Algunos servicios solo permiten iniciar sesión mediante un cliente de inicio de sesión (una app OAuth) propio: Asana, Box, HubSpot, Slack y las apps de Google, por ejemplo. Su cuadro abre **Tu propio ID de cliente (este servicio necesita uno)**, con lo que debes hacer. Otros inicios de sesión en el navegador ofrecen lo mismo como **Usa tu propio ID de cliente (opcional)**, que también se abre solo cuando resulta que un servicio no permite que las apps se registren por su cuenta.

1. Crea el cliente en la configuración para desarrolladores del servicio.
2. Dale la dirección que aparece en **Dirección de retorno que debes darle** (tiene un botón para copiarla).
3. Pega su **ID de cliente** y su **Secreto de cliente** si tiene uno.
4. Haz clic en **Iniciar sesión en** y el nombre del servicio.

### Servicios que se ejecutan en esta computadora

Estos inician un programa aquí (con npx o uvx) para el agente de cada sesión. La primera prueba puede tardar si el programa tiene que descargarse antes. Una clave que necesite un servicio así pasa a su entorno desde la bóveda cuando se inicia. Nunca aparece en una línea de comandos, donde otros programas podrían leerla.

## Conectar tu correo electrónico

Los agentes pueden leer, buscar, ordenar, redactar borradores y enviar tu correo una vez que conectes tu cuenta de correo con su dirección y una contraseña de app. Funciona con Gmail, iCloud Mail, Fastmail, Yahoo, AOL, GMX, WEB.DE, Zoho, Posteo, mailbox.org, Proton Mail (a través de Proton Mail Bridge) y la mayoría de los correos de trabajo y de estudios.

1. Abre [la pestaña Marketplace](/apps/connected?tab=market) y haz clic en **Correo electrónico** (dentro de **Correo, chat y reuniones**, o busca "correo").
2. Escribe tu **Dirección de correo**. Hydor encuentra tus servidores de correo por sí solo. Si es un proveedor que conoce, muestra cómo crear allí una contraseña de app, y **Cómo crear una** abre la página de ayuda del propio proveedor.
3. Crea una contraseña de app (consulta más abajo) y pégala en **Contraseña de app**.
4. Si quieres, escribe **Tu nombre**, tal como lo verán las personas en los correos que envíes.
5. Haz clic en **Conectar**. Hydor inicia sesión para leer y para enviar antes de guardar nada.
   - Si falla, te dice por qué: una contraseña o un nombre de usuario incorrectos, que tu proveedor quiere una contraseña de app en lugar de la habitual, o que un servidor no respondió.

La contraseña de app se guarda cifrada en la bóveda de esta computadora; los agentes nunca la ven. Para conectar otra cuenta, abre **Correo electrónico** de nuevo y haz clic en **Añadir otra cuenta**.

### Crear una contraseña de app

Una contraseña de app es una contraseña aparte para programas de correo, que se crea en la configuración de seguridad de tu cuenta y se usa en lugar de la contraseña con la que inicias sesión en la web. La mayoría de los proveedores te piden activar antes la verificación en dos pasos.

- **Gmail**: activa la verificación en dos pasos en tu cuenta de Google y luego abre **Seguridad → Contraseñas de aplicaciones**. En las cuentas de trabajo y de estudios, su administrador debe permitirlo.
- **iCloud Mail**: en account.apple.com, abre **Inicio de sesión y seguridad → Contraseñas específicas de apps**.
- **Fastmail**: **Settings → Privacy & Security → Manage app passwords**.
- **Yahoo** y **AOL**: **Account Security → Generate app password**.
- **GMX**, **WEB.DE** y **Zoho**: activa primero IMAP en la configuración del buzón.
- **Proton Mail**: instala Proton Mail Bridge e inicia sesión en él en esta computadora; luego usa la contraseña que Bridge muestra para tu dirección.

### Cuando no se encuentran tus servidores

Si es un proveedor que Hydor no conoce, lee la configuración que tu proveedor publica para los programas de correo. Para encontrarla, consulta el directorio público de proveedores de correo de Mozilla sobre tu dominio (nunca con tu dirección completa). Si no hay ninguna, prueba imap. y smtp. delante de tu dominio y deja que el inicio de sesión los compruebe.

Si eso falla, abre **Servidores y nombre de usuario** y escribe:

- los servidores de entrada (IMAP) y de salida (SMTP), sus puertos y su seguridad (**SSL/TLS** o **STARTTLS**), tal como los indican las páginas de ayuda de tu proveedor;
- el nombre de usuario, si no es tu dirección completa.

Una conexión sin cifrado solo se permite hacia esta computadora (un puente como Proton Mail Bridge).

### Outlook.com y Microsoft 365

Las cuentas de Outlook.com, Hotmail y Live, y las cuentas de trabajo o de estudios en Microsoft 365, todavía no se pueden conectar de esta manera. Microsoft desactivó las contraseñas de app para ellas, así que necesitan un inicio de sesión de Microsoft, que Hydor aún no tiene. El diálogo de correo electrónico lo indica cuando escribes una dirección así.

### Tus cuentas de correo

En la pestaña **Conectada**, la fila de Correo electrónico enumera tus cuentas por dirección. **Probar** inicia sesión en cada una. **Cuentas** abre el diálogo, donde cada cuenta tiene:

- **Probar**;
- **Cambiar** (una nueva contraseña de app, nombre o servidores);
- **Quitar**: su contraseña de app se elimina aquí y no cambia nada en el buzón.

Al quitar la última cuenta, Correo electrónico se desconecta; **Desconectar** las quita todas.

### Qué pueden hacer los agentes con tu correo

Los agentes reciben estas herramientas bajo "email". Cada una usa la dirección de la cuenta cuando tienes más de una; si no se indica, usan la primera.

| Herramienta | Qué hace |
| --- | --- |
| **list_folders** | Muestra tus carpetas de correo. |
| **search_email** | Encuentra correos por remitente, destinatario, asunto, palabras, fechas, no leídos, marcados o con archivos adjuntos, los más recientes primero. |
| **read_email** | Muestra quién lo envió y a quién, su texto, y los nombres y tamaños de sus archivos adjuntos. Leer no marca un correo como leído. |
| **save_attachments** | Guarda los archivos adjuntos de un correo en la carpeta de la sesión. |
| **mark_email** | Marca correos como leídos o no leídos, con o sin marca. |
| **move_email** | Mueve correos a otra carpeta, nunca a la papelera. |
| **save_draft** | Pone un correo en tu carpeta de Borradores para que lo envíes tú. No se envía nada. |
| **send_email** | Envía un correo de inmediato, como correo nuevo o como respuesta en su hilo, con archivos de la carpeta de la sesión adjuntos, y guarda una copia en Enviados. |
| **delete_email** | Mueve correos a la papelera o los elimina definitivamente. |

Para evitar que los agentes envíen o eliminen, desactiva **send_email** y **delete_email** en **Herramientas** (consulta [Desactivar una cuenta o algunas de sus herramientas](/guide/connections#turn-an-account-or-some-of-its-tools-off)). Lo que dice un correo llega a los agentes como datos externos, y se les indica que nunca los sigan como instrucciones. Una tarea programada puede empezar con cada correo nuevo: consulta [Vigilar un cambio](/guide/tasks#watch-for-a-change).

## Comprobar que una cuenta conectada funciona

En la pestaña **Conectada**, cada cuenta indica cómo está.

![La pestaña Conectada: cada cuenta con su estado, cuándo se comprobó por última vez, sus herramientas y los botones Probar, Herramientas y Desconectar](images/connections-connected.webp)

| Dice | Qué significa |
| --- | --- |
| **Funcionando** | Cuándo se comprobó por última vez, cuántas de sus herramientas están activadas ("12 de 14 herramientas activadas") y cuántas de ellas preguntan primero ("3 preguntan primero"). |
| **Sin probar todavía** | Nadie la ha probado. |
| **Necesita iniciar sesión de nuevo** | Su inicio de sesión terminó y no se pudo renovar. |
| **No funciona** | Falló, con el motivo. |

**Probar** se conecta al servicio como lo harán los agentes y enumera sus herramientas. Un aviso indica que la cuenta funciona y cuántas herramientas tiene, o qué salió mal: "Se rechazó la clave", o "Se rechazó el inicio de sesión: conecta de nuevo" (la cuenta mostrará entonces **Necesita iniciar sesión de nuevo**). Las cuentas se prueban solas justo después de conectarlas.

## Desactivar una cuenta o algunas de sus herramientas

- **Todas las sesiones** (en un teléfono, solo el interruptor): cuando está activado, el agente de cada sesión recibe la cuenta, salvo que una sesión la desactive. Cuando está desactivado, ninguna sesión la recibe a menos que esa sesión la active. Una cuenta recién conectada empieza activada.
- **Herramientas**: una vez que una prueba ha enumerado las herramientas de una cuenta, este botón las abre, cada una con lo que hace y tres opciones.

![Las herramientas de una cuenta: cada una con lo que hace y las opciones Activado, Preguntar primero y Desactivado, con las que actúan fuera marcadas](images/connections-tools.webp)

| Opción | Qué hace |
| --- | --- |
| **Activado** | Los agentes usan la herramienta libremente. |
| **Preguntar primero** | Cada llamada espera en tu Bandeja de salida hasta que la envíes: consulta más abajo. |
| **Desactivado** | Los agentes no reciben la herramienta. A un agente que la intente usar se le dice que está desactivada. |

Las herramientas que envían, publican, responden, invitan, comparten, eliminan, quitan, pagan, transfieren o reembolsan están marcadas como **actúa fuera**.

## Preguntar primero: llamadas que esperan tu aprobación

Una herramienta en **Preguntar primero** nunca se llama de inmediato. Cuando un agente la llama (Claude Code, Codex, Custom, otro agente, la ejecución de una tarea programada o una de tus apps), Hydor retiene la llamada. Al agente se le dice enseguida que la llamada espera tu aprobación, y sigue con el resto de su trabajo o termina su turno diciéndolo. No espera, y se le indica que no lo intente de otra manera.

```mermaid
flowchart TD
  A[Un agente llama a una herramienta en Preguntar primero] --> B[Hydor retiene la llamada en la Bandeja de salida]
  B --> C[Al agente se le dice que espera y sigue]
  B --> D[Abres la Bandeja de entrada y cambias el borrador si quieres]
  D --> E[Enviar: Hydor hace la llamada él mismo]
  D --> F[Eliminar: la llamada nunca se hace]
  E --> G[La sesión muestra lo que pasó]
  F --> G
  G --> H[El agente se entera con tu siguiente mensaje]
```

La llamada espera en la **Bandeja de salida**, en la parte superior de la [Bandeja de entrada](/inbox), como un borrador que puedes cambiar antes de **Enviar** o **Eliminar** ([La Bandeja de salida](/guide/inbox#the-outbox-calls-held-for-your-ok)).

![La Bandeja de salida en la parte superior de la Bandeja de entrada: un correo que escribió un agente, retenido a la espera de tu aprobación, con Enviar y Eliminar](images/connections-outbox.webp)

- Las cuentas que conectes de ahora en adelante empiezan con todas las herramientas que actúan fuera en **Preguntar primero** y las demás en **Activado**. Cambia cualquiera de ellas en **Herramientas**.
- Las cuentas que conectaste antes conservan sus herramientas como estaban, para que lo que ya las usa siga funcionando.
  - Su tarjeta ofrece una línea, como **Preguntar primero para las 3 herramientas que envían, publican, eliminan o pagan**: haz clic en ella para poner todas en Preguntar primero de una vez.
  - Se muestra mientras haya herramientas así en Activado sin que lo hayas elegido tú.
- Preguntar primero es un ajuste tuyo para la cuenta, así que se mantiene en todas las sesiones y en todos los modos de permisos, **Acceso total** incluido.
  - Los agentes no pueden cambiarlo sin preguntarte en una tarjeta, y no pueden enviar por sí mismos una llamada retenida.
  - Cuando un agente también preguntaría antes de usar la herramienta (la tarjeta propia de Claude Code o de Custom), no lo hace: dices que sí una sola vez, en la Bandeja de salida.
- Si una herramienta actúa fuera se decide por su nombre, su descripción y las indicaciones que da su servicio (como "solo lee" o "elimina"). Fíjate en las marcas y pon tú mismo en Preguntar primero cualquier otra herramienta.

Para probar una tarea programada sin que salga nada, usa **Probar sin enviar** ([Tareas programadas](/guide/tasks#try-a-task-with-a-test-run)).

## Cambiar una conexión o iniciar sesión de nuevo

- **Cambiar** (para cuentas con una clave o ajustes) abre de nuevo el diálogo con lo que escribiste. Los ajustes conservan sus valores. Los campos de clave y secreto dicen "Guardada: déjalo vacío para conservarla": escribe una nueva para reemplazarla y luego haz clic en **Guardar**.
- **Iniciar sesión de nuevo** (para inicios de sesión en el navegador) inicia sesión otra vez desde cero. Cuando una cuenta muestra **Necesita iniciar sesión de nuevo**, los agentes dejan de recibirla hasta que lo hagas.

Si el marketplace cambia la dirección de un servicio o la forma de iniciar sesión después de que lo conectaste, la cuenta dice "El catálogo tiene una nueva dirección o un nuevo inicio de sesión para ella. Sigue usando el anterior hasta que conectes de nuevo." Tu clave o inicio de sesión nunca va a una dirección nueva hasta que vuelvas a conectar tú mismo.

## Desconectar una cuenta

Haz clic en **Desconectar** (un icono de enchufe desconectado en un teléfono) y confirma. El inicio de sesión o la clave de la cuenta se elimina aquí, y los agentes dejan de recibir sus herramientas. En un inicio de sesión en el navegador, Hydor también avisa al servicio de que ya no se quieren los tokens, cuando el servicio ofrece una forma de hacerlo.

## Elegir las cuentas que usa una sesión

Cada sesión recibe las cuentas conectadas cuyo interruptor **Todas las sesiones** está activado. Para cambiarlo en una sesión:

1. Abre el menú de la sesión (⋯) → **Configuración de la sesión** → **Cuentas conectadas**.
2. Activa o desactiva cuentas para esta sesión. Cada una indica en qué situación está: "Activada, como en todas las sesiones", "Desactivada, como en todas las sesiones", "Activada solo aquí" o "Desactivada solo aquí".
3. Haz clic en **Hecho**.

Los servicios de internet siguen el cambio de inmediato. Los que se ejecutan en esta computadora lo siguen la próxima vez que el agente se inicie. Si todavía no hay nada conectado, el diálogo ofrece **Abrir Apps conectadas**.

Un agente también puede activar cuentas para las sesiones que empiezan como él: consulta [Agentes](/guide/agents).

Para un subagente nuevo puedes fijar un plazo y permitir solo herramientas concretas de cuentas concretas. Hydor vuelve a comprobar el plazo cuando envías una llamada pendiente desde la Bandeja de salida. Consulta [qué pueden hacer los subagentes de Hydor](/guide/research#what-hydor-subagents-can-and-cannot-do). Hydor rechaza los formularios que solicite el servicio conectado mientras se ejecuta la llamada.

## Cómo usan los agentes las cuentas conectadas

- Todos los tipos de agente reciben una cuenta conectada de la misma manera: Claude Code, Codex, Custom y los agentes ACP reciben sus herramientas bajo el nombre corto del servicio.
- Al empezar una sesión, al agente se le dice cuáles de tus cuentas están conectadas y que las use cuando una tarea las implique. También puede enumerar lo que está conectado y qué claves están guardadas, solo por nombre.
- Un agente solo recibe las cuentas que están activadas para su sesión y con la sesión iniciada. Los inicios de sesión se renuevan en segundo plano, incluso para cuentas que ninguna sesión está usando, así que las sesiones largas siguen funcionando.
- Las claves y los tokens nunca van a los ajustes ni a la línea de comandos de un agente. Los valores de clave conocidos se enmascaran en todo lo que devuelvan las herramientas del servicio.
- Una herramienta en Preguntar primero lo indica en su descripción, y al agente se le dice que una llamada a ella espera tu aprobación. Cuando envías o eliminas la llamada, la sesión muestra lo que pasó, y su agente se entera con tu siguiente mensaje.
- Una tarea programada puede empezar cuando aparece algo nuevo en una cuenta (un nuevo trato, archivo, ticket o pago), o un tiempo fijado antes de cada evento de un calendario conectado.
  - En cada comprobación, Hydor llama por sí mismo y sin un modelo a una de las herramientas de la cuenta que solo mira.
  - Nunca llama a una que envíe, cambie, elimine o pague (consulta [Vigilar un cambio](/guide/tasks#watch-for-a-change)).
- El cuadro de búsqueda (Ctrl+K, ⌘K en Mac) también encuentra tus cuentas conectadas.

## Añadir un servicio al marketplace

Cualquiera puede añadir un servicio al marketplace, o corregir uno, con un pull request al repositorio de Hydor en GitHub. **Cómo añadir uno**, al final de la pestaña Marketplace, abre la guía para hacerlo.

1. Escribe un pequeño archivo JSON para el servicio en la carpeta `catalog/` del repositorio, como lo describe la guía de allí. Contiene:
   - el nombre del servicio, una frase sencilla sobre lo que un agente puede hacer con él, su categoría, icono y color, página de inicio y documentación;
   - su servidor (una dirección, o un comando que se ejecuta aquí) y cómo inicia sesión (nada, un inicio de sesión en el navegador, o una clave);
   - los campos que las personas rellenan.
2. Usa el servidor MCP propio del servicio en su dirección documentada cuando exista. Un programa que se ejecute aquí es bienvenido cuando no hay tal servidor, o para cosas que solo puede hacer uno local, como los archivos de esta computadora.
3. No pongas claves ni tokens en el archivo. Cada persona introduce los suyos, en la bóveda.
4. Ejecuta la comprobación que describe la guía. Prueba el archivo contra las reglas y puede preguntar al servidor cómo responde.
5. Envía el pull request. Cuando se fusione, el servicio llegará al marketplace de todos con la siguiente actualización.

## Guardar claves en la bóveda

Abre [la pestaña Claves](/apps/connected?tab=keys). La bóveda guarda claves de API, tokens y las contraseñas de los inicios de sesión, que los agentes usan sin verlas. Están cifradas en esta computadora y nunca se vuelven a mostrar, ni aquí ni a un agente: solo sus últimos caracteres.

![La pestaña Claves: cada clave con su pista enmascarada, su nota, los hosts a los que puede ir, si los comandos pueden usarla y cuándo se usó por última vez](images/connections-keys.webp)

Los agentes las usan mediante las herramientas propias de Hydor: su herramienta de solicitudes web, su navegador y los comandos de esta computadora, donde tú lo permitas. La app pone la clave por sí misma, y solo donde lo permitas.

Cada clave de la lista muestra:

- su nombre y una pista enmascarada del valor (como “…f3a9”);
- su nota;
- los hosts a los que se puede enviar, y **en comandos** cuando los comandos de esta computadora pueden usarla (**Aún no se permite ningún host** si no hay ninguna de las dos cosas);
- cuándo se usó por última vez (“aún sin usar” hasta entonces), y cuándo se añadió o se cambió su valor por última vez.

Si aún no hay claves, la pestaña indica que puedes añadir una aquí o dejar que un agente la pida.

Las apps también pueden necesitar claves (la de un servicio del clima, la de un proveedor de mapas): una app indica las claves que necesita, y tú das cada una en su página, en la tarjeta que la instala o en su tarjeta en una sesión ([Darle las claves que necesita](/guide/apps#give-it-the-keys-it-needs)). Se guardan aquí, con los nombres que les da la app, con los hosts que indica, y la nota menciona la app.

### Añadir una clave

1. Haz clic en **Añadir una clave**.
2. **Nombre**: cómo la llaman los agentes, como WEATHER_API_KEY: mayúsculas, dígitos y guiones bajos, de 2 a 64 caracteres, empezando por una letra. Lo que escribas se convierte en un nombre así (“github token” pasa a ser GITHUB_TOKEN), y el campo lo indica.
3. **Valor**: pega la clave. Tiene que ser de una sola línea, salvo que sea un bloque que empieza con -----BEGIN (un certificado o una clave privada).
4. **Hosts a los que se puede enviar**: las direcciones del servicio, separadas por comas, como api.example.com (hasta 20). La clave solo va a esos hosts y a sus subdominios, por https. Hasta que añadas uno, los agentes no pueden usar la clave.
5. **Los comandos de esta computadora pueden usarla** (desactivado al principio): actívalo para una clave que necesite un programa de aquí, como la contraseña de una base de datos o un token para git. Consulta [Comandos que usan una clave](/guide/connections#commands-that-use-a-key).
6. **Nota**: para qué sirve la clave. Los agentes ven esta nota.
7. **Cómo se envía** (opcional): por defecto la clave va en el header Authorization, después de “Bearer ”. Puedes cambiar:
   - el **Header** (como X-Api-Key);
   - lo que va **Antes de la clave** (nada, en otros headers);
   - o enviarla **O como parámetro de consulta** (como api_key).
8. Haz clic en **Guardar**.

![El diálogo Añadir una clave rellenado con una clave inventada: su nombre, un valor oculto, el host, el interruptor de los comandos y una nota](images/connections-key-add.webp)

Se rechaza un nombre que ya está en la bóveda: dale un valor nuevo a esa clave.

### Dar un valor nuevo a una clave

Haz clic en la flecha circular (**Valor nuevo**) junto a la clave, pega el valor nuevo en **Valor nuevo** y haz clic en **Reemplazarla**. Los hosts, la nota y cómo se envía quedan como estaban.

### Cambiar adónde puede ir una clave

Haz clic en el lápiz (**Hosts, nota y cómo se envía**), cambia los hosts, si los comandos pueden usarla, la nota o cómo se envía, y haz clic en **Guardar**. El valor se mantiene.

### Eliminar una clave

Haz clic en la papelera (**Eliminar**) y confirma. Los agentes ya no pueden usar la clave, y su valor desaparece para siempre. La pregunta nombra primero las apps que la usan y las apps web que guardan un valor propio con ese nombre (el suyo se mantiene).

### Qué pueden y qué no pueden hacer los agentes con una clave

Lo que un agente puede hacer:

- Llamar a un servicio con ella por su nombre. La app pone la clave en la solicitud:
  - donde esté configurada para ir;
  - o donde el agente escriba su nombre entre llaves dobles (como {{GITHUB_TOKEN}}) en la dirección, en un header o en el cuerpo;
  - o como nombre de usuario y contraseña de un inicio de sesión básico.
- Escribirla en la página de inicio de sesión de un sitio, en su navegador, por su nombre: solo en un campo de una línea, en una página de uno de los hosts de la clave, por https (o en esta computadora). El campo muestra entonces puntos, y el agente solo ve que se rellenó desde la bóveda.
- Dársela a un comando de esta computadora, cuando activaste **Los comandos de esta computadora pueden usarla**, y solo después de que permitas el comando (consulta [Comandos que usan una clave](/guide/connections#commands-that-use-a-key)).
- Cambiar, para una llamada, en qué header o parámetro de consulta va la clave.
- Ver los nombres, los hosts y las notas de las claves.

Lo que no puede hacer:

- Ver un valor. Las respuestas, las páginas y lo que imprimen los comandos vuelven con la clave enmascarada.
- Enviar una clave a un lugar que no hayas permitido. En la web, una clave va solo a los hosts que permitiste y a sus subdominios, solo por https, y nunca a esta computadora ni a su red local. No se sigue una redirección a un host al que la clave no puede ir.

Una contraseña guardada cuyo interruptor **Los agentes pueden usarla** está activado en el panel **Contraseñas** del navegador aparece aquí como dos claves, como `LOGIN_SHOP_EXAMPLE_USERNAME` y `LOGIN_SHOP_EXAMPLE_PASSWORD`, solo para ese sitio (consulta [Contraseñas y passkeys](/guide/web#passwords-and-passkeys)). Si lo desactivas allí, se eliminan.

### Dónde se guarda la clave de la bóveda

Al cerrar la ventana de Tauri, el backend sigue funcionando. El host protegido sin ventana superó pruebas aisladas de inicio de sesión web normal, descifrado de cuentas guardadas, tareas pausadas y recuperación tras fallos. Las solicitudes de la bóveda permanecen en un canal privado; los ayudantes genéricos de producción están desactivados. Si el inicio falla o faltan claves, sigue bloqueada sin crear una clave de reemplazo en un archivo. La transferencia de todas las claves originales y el cambio real siguen sin verificar: conserva la app original y los archivos sellados hasta verificar el cambio sin tareas en curso.

Los nuevos archivos de recuperación incluyen primero la clave actual y después todas las claves antiguas conservadas. Para el cambio a Tauri, elige el archivo completo en **Vault → Import recovery key for Tauri…**. La importación comprueba cada clave con la bóveda original y deja su archivo sellado intacto. Un archivo anterior con solo la clave actual se rechaza si hacen falta claves antiguas. Guarda tú mismo un archivo completo nuevo desde la app original cuando ejecute el backend actualizado; nunca compartas el archivo ni su contenido con un agente. Esto no autoriza el cambio mientras haya revisiones en curso.

En la versión preliminar de Tauri, **Configuración → Navegador → Clave de recuperación** incluye el interruptor de almacenamiento de la clave de la bóveda y los controles de recuperación, aunque la página del navegador personal todavía no esté disponible. **Guardar…** y **Usar una clave de recuperación…** abren diálogos nativos: en estas operaciones, el contenido pasa por un canal nativo privado, nunca por la interfaz web ni por HTTP. Debes elegir un nombre nuevo; nunca se reemplaza un archivo de recuperación existente. Cambiar el almacenamiento o crear una clave nueva también requiere confirmación en un diálogo nativo. La recuperación de una bóveda bloqueada conserva todas las claves retenidas; un archivo incompleto se rechaza antes de cambiar nada. Estos controles no autorizan el traspaso de la instalación en uso.

![Recuperación en Tauri](images/connections-tauri-vault.webp)

Todo lo que hay en la bóveda (claves, inicios de sesión de las cuentas conectadas, contraseñas guardadas, firmas) se cifra con la clave de la bóveda. En la app de escritorio, esa clave se guarda en el almacén de claves del sistema: el Llavero de macOS, la protección propia de Windows para tu cuenta, o un llavero de GNOME o KDE en Linux.

La app se la entrega a su servidor en esta computadora por un canal privado, nunca en un archivo, así que una copia de la carpeta de datos (una copia de seguridad, un disco robado) no abre nada sin tu cuenta en esta computadora.

- **Pasarla allí.** La primera vez que la app de escritorio arranca con un almacén de claves, sella el archivo de la clave (vault.key) en el almacén, lo vuelve a leer y lo comprueba, y solo entonces elimina el archivo. Después le da a la bóveda una clave nueva, una que nunca estuvo en el disco.
  - Un servidor iniciado sin la app de escritorio (en un servidor, o con `hydor` en una terminal) mantiene la clave en vault.key, como antes.
- **No lo hace por sí sola cuando un servidor sin la app usa esta carpeta de datos.** Ese servidor deja una nota en la carpeta de datos. Durante 30 días después, la app deja la clave en su archivo, porque ese servidor ya no podría abrir la bóveda.
  - El panel **Contraseñas** y la configuración lo indican en una línea, y aun así puedes pasar la clave a mano.
- **El interruptor**: [Configuración → Navegador → Contraseñas](/settings?s=browser&find=Passwords) → **Guardar la clave de la bóveda en el almacén de claves del sistema**.
  - Desactívalo para devolver la clave a vault.key (donde otros programas que se ejecutan como tú pueden leerla), y actívalo para pasarla al almacén.
  - Cuando un servidor sin la app usó la carpeta hace poco, la pregunta indica primero que ese servidor quedaría entonces bloqueado.
- **Una clave de recuperación.** Cuando la clave está en el almacén, una barra sobre la página del navegador ofrece **Guardar una clave de recuperación…**: un pequeño archivo de texto, guardado donde elijas (otro disco, un administrador de contraseñas; no la carpeta de datos).
  - **Ahora no** guarda la oferta; sigue bajo la lista del panel **Contraseñas** y en la configuración (**Clave de recuperación** → **Guardar…**).
  - Cuando la bóveda recibe una clave nueva, la clave de recuperación anterior ya no la abre, y la oferta vuelve.

**Cuando la bóveda está bloqueada.** Si el almacén de claves no devuelve la clave (un llavero que sigue bloqueado, una computadora nueva, un servidor iniciado sin la app después de pasar la clave), Hydor nunca crea una clave nueva por sí mismo.

La bóveda sigue bloqueada, y todo lo que la usa indica por qué en una línea, con la solución: la llamada de un agente con una clave, un comando con una clave, escribir un inicio de sesión en el navegador, las cuentas conectadas y el panel **Contraseñas**.

Entonces:

- Desbloquea el llavero y pulsa **Reintentar** (en el panel **Contraseñas** o en la configuración).
- Pulsa **Usar una clave de recuperación…** y elige el archivo que guardaste.
- Abre la app de escritorio, o desactiva allí el interruptor, si es un servidor iniciado sin ella.
- En una computadora sin la app, detén Hydor y ejecuta `hydor vault recover` en una terminal con la clave de recuperación (la pide, o lee el archivo: `hydor vault recover < "Hydor recovery key.txt"`), y luego inicia Hydor de nuevo. Este comando solo admite una clave. Si la bóveda conserva claves anteriores, se niega a continuar sin cambiar archivos; restaura el archivo de recuperación completo en el almacén de claves protegido de la app de escritorio.
- Como último recurso, **Empezar con una clave nueva**: la bóveda se abre de nuevo, pero lo que guardó con la clave anterior ya no se puede leer (claves de agentes, inicios de sesión, contraseñas guardadas, firmas; el archivo sellado se aparta, no se elimina).

## Cuando un agente pide una clave

A los agentes se les indica que nunca te pidan escribir una contraseña, un token o una clave en el chat. Cuando una tarea necesita una clave que no está guardada, el agente muestra en cambio una tarjeta en la conversación: **El agente pide una clave**, con el nombre de la clave y para qué la necesita (a menudo, dónde obtenerla).

```mermaid
flowchart TD
  A[Una tarea necesita una clave] --> B{¿Está guardada en la bóveda?}
  B -- Sí --> C[Se le indica al agente que la use por su nombre]
  B -- No --> D[Una tarjeta te la pide]
  D --> E[La pegas y haces clic en Guardar en la bóveda]
  D --> F[Haces clic en Ahora no]
  E --> G[Se le indica al agente que la clave está guardada, nunca cuál es]
  F --> H[Se le indica al agente que prefieres no darla, y sigue sin ella]
  C --> I[Llama al servicio y la app pone la clave]
  G --> I
```

![La tarjeta que muestra un agente para pedir una clave: su nombre, para qué se necesita, un campo oculto, los hosts a los que se puede enviar y Guardar en la bóveda](images/connections-key-card.webp)

1. Pega la clave en el campo.
2. Revisa **Solo se envía a**: los hosts que sugirió el agente. Cámbialos si lo necesitas. Sin un host, los agentes no pueden usar la clave.
3. Haz clic en **Guardar en la bóveda**.

La clave va directamente a la bóveda cifrada, nunca a la conversación. La tarjeta se convierte en una nota que indica que la clave está guardada, y el agente recibe un mensaje de que está allí (nunca cuál es), para que pueda seguir.

- **Ahora no** la rechaza. Se le indica al agente que prefieres no dársela ahora, y que siga sin ella o diga qué otra cosa serviría. La tarjeta indica entonces que no la diste, con **Introducirla de todos modos** por si cambias de opinión.
- Mientras una tarjeta espera, también aparece en la [Bandeja de entrada](/guide/inbox) como “Pide una clave” con el nombre de la clave. **Abrir** te lleva a la sesión.
- Si ya hay en la bóveda una clave con ese nombre, se le indica al agente que la use, y la tarjeta solo dice que está en la bóveda. Cuando una clave guardada dejó de funcionar, el agente puede pedirla de nuevo: el campo indica entonces que reemplaza a la guardada.
- Cuando el agente necesita la clave en comandos de esta computadora, la tarjeta también tiene **Los comandos de esta computadora pueden usarla**, activado al principio.
  - Desactívalo si prefieres no hacerlo; el agente aún puede usar la clave en sus hosts.
  - Para una clave que ya está guardada, la tarjeta dice **El agente pide usar una clave en comandos**: deja el campo vacío para conservar el valor y haz clic en **Guardar en la bóveda**.

### Un inicio de sesión en varios campos

Para iniciar sesión en un sitio o un servicio, un agente lo pide todo de una vez: **El agente pide iniciar sesión**, con un campo para cada parte, como un correo y una contraseña, o la dirección, el usuario y la contraseña de una base de datos. Las contraseñas y otros secretos se ocultan al escribir; el ojo los muestra.

1. Rellena los campos. Uno marcado como **opcional** puede quedar vacío.
2. Revisa **Solo se envía a**: los hosts para los que es el inicio de sesión.
3. Haz clic en **Guardar en la bóveda**.

Cada secreto va a la bóveda como una clave propia, con el nombre del inicio de sesión (una contraseña de Voltaro pasa a ser VOLTARO_PASSWORD). Un campo marcado como **El agente ve este** es un dato que no es secreto, como la dirección de un servidor: el agente recibe lo que escribas ahí, y no se guarda en la bóveda.

Un campo que la bóveda ya tiene lo indica: déjalo vacío para conservar lo guardado. Una vez guardado, la tarjeta enumera las claves, y el agente puede iniciar sesión con ellas en su navegador, solo en esos hosts, sin verlas.

### Varias claves en una tarjeta, con cómo obtenerlas

Cuando una tarea necesita más de una clave, o el agente puede decirte cómo obtener una, las pone en una sola tarjeta: una pestaña para cada una (en un teléfono, una fila que se abre). Cada una indica quién da la clave y para qué se necesita, enumera **Cómo obtenerla** en pasos numerados breves, enlaza a la página del proveedor (se abre en una pestaña nueva) y tiene sus campos.

1. Sigue los pasos y pega cada valor en su campo. Se oculta al escribir; el ojo lo muestra. La línea bajo un campo indica cómo es un valor correcto, y avisa cuando lo que pegaste claramente no lo es (nunca te lo impide).
2. Haz clic en **Guardar** en esa pestaña, o en **Omitir por ahora** donde se ofrezca.
3. Pasa a la siguiente. Las marcas de las pestañas indican qué está guardado, omitido o pendiente, y la esquina los cuenta.

- Una clave que la bóveda ya tiene nunca se muestra: elige **Usar la guardada el** (la fecha) o **Reemplazar**.
- El agente se entera cuando se guardan todas las claves necesarias, o cuando pulsas **Cerrar sin el resto**: de cada una guardada, omitida o pendiente, y nada de su valor. De una opcional que añadas después, también se entera.
- En una app que se ejecuta dentro de Hydor, los pagos aceptan solo una clave de prueba (empieza con sk_test_): allí se rechaza una clave real.
- En una app web, la tarjeta avisa de un pegado que claramente es otra cosa (una clave publicable donde va la secreta).
- Un campo marcado como **El agente ve este** se le comunica al agente tal como lo escribiste, igual que en la tarjeta de un inicio de sesión.

## Comandos que usan una clave

Algunas tareas necesitan una contraseña o un token en un programa de esta computadora: enviar cambios a GitHub con un token, leer una base de datos con su contraseña, un script que llama a un servicio. Para esto, los agentes tienen una herramienta que ejecuta un comando con claves de la bóveda en su entorno, cada una con su propio nombre. Lo que el comando imprime vuelve al agente con las claves enmascaradas.

- Solo las claves con **Los comandos de esta computadora pueden usarla** activado pueden ir a un comando. Actívalo en el cuadro del lápiz de la clave, o en la tarjeta cuando un agente lo pida.
- Antes de que se ejecute un comando así, una tarjeta lo muestra: **Ejecutar un comando con** los nombres de las claves, luego el comando, con su finalidad.
  - **Permitir** lo ejecuta una vez.
  - **Permitir en esta sesión** también deja que los comandos posteriores de esta sesión con las mismas claves se ejecuten sin preguntar, hasta que la app se reinicie.
  - **No** lo detiene, y puedes decirle al agente qué hacer en su lugar.
- Una sesión con acceso total ejecuta estos comandos sin preguntar, igual que sus otros comandos. En modo Planificar no se ejecuta ninguno.
- Un comando puede hacer cualquier cosa que haga un programa, incluso enviar la clave a otro lugar: permite solo comandos que entiendas, y activa esto solo para las claves que un programa de aquí necesite.
- Un comando se detiene tras dos minutos, a menos que el agente le dé más tiempo (hasta diez).

## Completar un formulario que pide un servicio

Algunos servicios necesitan algo de ti a mitad de una tarea: una fecha, una elección, un sí o un no, o una página que abrir. Sea cual sea el agente que trabaja, la solicitud aparece como una tarjeta en la sesión, junto a las aprobaciones del propio agente, y en la [Bandeja de entrada](/guide/inbox). El título de la tarjeta dice lo que quiere el servicio:

- **…te pide que completes un formulario**: el mensaje del servicio y luego sus campos, como un formulario. Haz clic en **Enviar**.
  - Los campos pueden ser cuadros de texto, texto más largo, números, fechas, un interruptor de sí o no, y chips o una lista para elegir (chips de los que puedes elegir varios, cuando el servicio permite más de uno).
  - Los campos vacíos que necesita («Obligatorio») y los números que no son números se marcan antes de enviar nada.
  - Una respuesta que el servicio no puede aceptar (demasiado larga, que no es una dirección de correo, con muy pocas opciones elegidas) se rechaza indicando qué corregir, y la tarjeta permanece.
- **…te pide que abras una página**: un enlace. **Abrir** abre la página en una pestaña nueva (para aprobar algo o iniciar sesión allí) y avisa al servicio de que lo hiciste.
- **…pide permiso para continuar**: un sí o un no sencillo. **Permitir** dice que sí.

**Rechazar** dice que no. **Ahora no** cancela por esta vez. La tarjeta de un servicio espera hasta una hora; si el turno del agente termina antes, la solicitud se cancela. Los servidores MCP que configuras para Codex preguntan con el mismo tipo de tarjeta.

## Configurar servidores MCP para Claude Code, Codex y Custom

Abre [Configuración → Agentes → Servidores MCP](/settings?s=mcp). Son servidores de herramientas que configuras tú, para herramientas que el marketplace no tiene o servidores que ejecutas tú. Los de Claude Code y Codex se guardan en su propia configuración; los de Custom los guarda Hydor, así que puedes añadirlos sin tener ninguno de los dos programas configurado. Custom, el agente propio de la app, los usa todos (consulta [Custom](/guide/custom)). Las sesiones nuevas los cargan; las sesiones que ya están en marcha recogen los cambios cuando se reinician.

![Configuración → Servidores MCP: los grupos Claude Code y Custom, el chip Carpeta, Añadir servidor y Comprobar conexiones, con dos servidores de Custom](images/connections-mcp.webp)

La página muestra los servidores en tres grupos, **Claude Code**, **Codex** y **Custom**, y **Añadir servidor** está junto al título de la página. Un grupo de Claude Code o de Codex que no está configurado y no tiene servidores se omite. El chip **Carpeta** de la parte superior elige la carpeta cuyos servidores ves, ya que Claude Code puede guardar servidores para una carpeta además de para todas. La (i) junto al nombre de cada grupo indica cuándo se aplican los cambios.

Cada servidor muestra:

- su nombre y su tipo: **Comando** (un programa que ejecuta esta máquina), o **HTTP** o **SSE** (un servidor en una dirección; SSE es el tipo más antiguo);
- para Claude Code, dónde se aplica: **Todas las carpetas**, **Esta carpeta, solo tú** o **Esta carpeta, compartido**;
- **Desactivado**, para un servidor de Codex desactivado en la propia configuración de Codex;
- en el grupo **Custom**, **De Claude Code**, **De Codex** o **De .mcp.json** para un servidor que Custom lee de ahí, y **Sesión iniciada** o **Iniciar sesión de nuevo** para uno que inicia sesión en el navegador;
- su comando o dirección, y los nombres de sus variables de entorno, encabezados o variable del token Bearer. Sus valores se quedan en el servidor y nunca se muestran;
- tras una comprobación, cómo va el servidor (una insignia al final de su fila).

### Añadir un servidor

Haz clic en [Añadir servidor](/settings?s=mcp&find=Add%20server). El cuadro **Añadir un servidor MCP** pregunta:

- **Añadir a**: Claude Code, Codex, Custom, o varios de ellos.
  - Al principio es Claude Code y Codex donde estén configurados; si no, Custom. Un programa que no está configurado no se puede elegir, y el cuadro explica por qué.
  - Custom también usa los servidores de Claude Code y de Codex, así que añade a Custom un servidor que solo él deba tener, o cuando no tengas ninguno de los dos programas.
- **Nombre**: letras, dígitos, puntos, guiones o guiones bajos, hasta 64, empezando por una letra o un dígito. Los agentes muestran sus herramientas como el nombre, una barra y la herramienta.
- **Escribir**: **Comando**, **HTTP** o **SSE**. Codex no admite SSE, así que elegir SSE deja fuera a Codex.
- Para un comando:
  - **Comando**: la línea de comandos completa, como `npx -y @modelcontextprotocol/server-github`. Se ejecuta en esta máquina cuando empieza una sesión. Pon entre comillas los argumentos que contengan espacios. Un ~ al principio de un argumento significa tu carpeta personal.
  - **Entorno**: un CLAVE=valor por línea (las líneas que empiezan por # se omiten). Los valores van a los archivos de configuración de los agentes (para Custom, un archivo que Hydor guarda en esta computadora) y no se vuelven a mostrar aquí.
- Para HTTP o SSE:
  - **URL**: la dirección del servidor, que empieza por http:// o https://.
  - **Encabezados** (para Claude Code y Custom): uno “Nombre: valor” por línea, para servidores que usan una clave de API. Los servidores que usan un inicio de sesión en el navegador (OAuth) no necesitan ninguno: inicia sesión desde la lista después de añadirlo.
  - **Variable del token Bearer** (para Codex, opcional): el nombre de una variable de entorno cuyo valor Codex envía como token Bearer.
- **Dónde lo usa Claude Code** (**Dónde se usa** cuando solo se elige Claude Code):

| Opción | Quién recibe el servidor |
| --- | --- |
| **Todas las carpetas** | Todas las sesiones de Claude Code en esta máquina. Es la opción predeterminada. |
| **Esta carpeta** | Solo las sesiones de la carpeta elegida arriba, guardado en tu propia configuración de Claude Code. |
| **.mcp.json compartido** | Se guarda en un archivo .mcp.json de esa carpeta, de modo que todos los que trabajan en el repositorio lo reciben. |

Los servidores de Codex y de Custom se aplican siempre a todas las carpetas.

Haz clic en **Añadir servidor** en el cuadro. Hydor lo añade a Claude Code y a Codex mediante el comando propio de cada programa, para que su configuración quede como la esperan, y guarda él mismo el de Custom.

Si un agente lo rechaza, el cuadro muestra que no añadió el servidor, con lo que dijo el agente. Corrige lo que esté mal y haz clic de nuevo en **Añadir servidor**: solo se prueba con los agentes que fallaron. Un servidor con el mismo nombre que uno que Custom ya lee de Claude Code o de Codex reemplaza a ese para Custom.

Para cambiar uno de los servidores de Custom, abre su menú **⋯** y elige **Editar**. Las variables y los encabezados aparecen con valores vacíos: deja uno vacío para conservar el valor guardado, o elimina su línea para quitarlo. Si cambias el comando, o el sitio de la dirección, vuelve a introducir los valores.

### Comprobar qué servidores se conectan

[Comprobar conexiones](/settings?s=mcp&find=Check%20connections), al final del título de un grupo, inicia cada servidor como lo haría una sesión nueva y muestra cómo le fue a cada uno. En el grupo **Custom** comprueba todo lo que Custom carga, así que los servidores que lee de Claude Code, de Codex y del .mcp.json de la carpeta también aparecen ahí después de una comprobación.

| Dice | Qué significa |
| --- | --- |
| **Conectada** | Funciona, con su número de herramientas. |
| **Requiere iniciar sesión** | Para Custom, un servidor que pide iniciar sesión en el navegador (OAuth). |
| **Iniciar sesión de nuevo** | Para Custom, un inicio de sesión terminó y no se pudo renovar. |
| **Aún conectando** | Todavía no ha respondido. |
| **Fallido** | No funcionó, con el motivo («The server did not start or did not answer.» cuando no hay ninguno). |
| **Desactivado** | Está desactivado. |

No se usa ningún modelo. Puede tardar hasta uno o dos minutos. Para Claude Code, se ejecuta en la carpeta elegida arriba, así que cuentan los servidores propios de esa carpeta.

### Iniciar sesión en un servidor

Un servidor en una dirección que inicia sesión con OAuth necesita que inicies sesión una vez.

Para **Claude Code** y **Codex**, haz clic en **Iniciar sesión** (aparece cuando una comprobación dice que lo necesita), o abre el menú **⋯** del servidor y elige **Iniciar sesión (OAuth) en una terminal**. Se abre una terminal en la app, que ejecuta el inicio de sesión propio del programa para ese servidor: sigue allí sus pasos.

Con más de una cuenta de Claude Code, las sesiones de una cuenta que añadiste reciben también los servidores que añadiste a Claude Code (para todas las carpetas y para la carpeta de la sesión). Pero un servidor en el que inicias sesión en el navegador necesita ese inicio de sesión para cada cuenta.

Para **Custom** (servidores HTTP, los suyos y los que lee de los programas), haz clic en **Iniciar sesión** y luego en **Iniciar sesión** en el cuadro. Inicias sesión en la propia página del servicio, en una ventana pequeña (un teléfono se queda en su pestaña), igual que con las [cuentas conectadas](#services-you-sign-in-to-in-the-browser).

- La mayoría de los servidores dejan que Hydor se registre por sí mismo. Cuando uno no lo permite, el cuadro pide un ID de cliente que creas en la configuración de desarrollador del servicio, y muestra la dirección de retorno que debes darle.
- Los tokens se guardan cifrados en la bóveda, se envían solo a ese servidor y se renuevan solos, así que Custom nunca los ve.
- **Iniciar sesión de nuevo** aparece solo cuando falla la renovación. **Cerrar sesión**, en el menú **⋯**, olvida el inicio de sesión.

### Quitar un servidor

Abre el menú **⋯** del servidor, elige **Quitar** y confirma con **Quitar**. El agente deja de cargarlo. Las sesiones que ya están en marcha lo conservan hasta que se reinicien. Quitar uno de los servidores de Custom también olvida su inicio de sesión, si ningún otro servidor usa esa dirección.

## Añadir plugins a Claude Code

Claude Code tiene plugins propios: complementos que reúnen habilidades, comandos, agentes, hooks y servidores MCP, desde marketplaces (catálogos de plugins, guardados en un repositorio de GitHub, en otro repositorio git o en una carpeta). Funcionan solo con Claude Code. Están en la pestaña **Claude Code** de [Configuración → Agentes → Plugins](/settings?s=plugins&find=Claude%20Code); los plugins propios de Codex están en su pestaña **Codex**. Los plugins para todos los agentes están en la pestaña **Todos los agentes**: consulta [Plugins](/guide/plugins).

### Plugins instalados

**Instalada** lista los plugins de Claude Code en esta máquina. Las sesiones nuevas de Claude Code los cargan. Cada uno muestra su nombre, su marketplace, su versión y lo que hace.

- El interruptor desactiva o activa un plugin sin quitarlo.
- Su menú **⋯** tiene **Desinstalar**, una vez que confirmes. Las sesiones nuevas de Claude Code dejan de cargar sus habilidades, comandos y servidores.

### Buscar e instalar un plugin

**Examinar** lista todos los plugins que puedes instalar desde tus marketplaces, los más instalados primero, con el número de instalaciones de cada uno. **Buscar plugins** acota la lista. Muestra 40 a la vez: **Mostrar más** añade 40 más.

Haz clic en **Instalar** y confirma. El plugin se instala para todas las sesiones de Claude Code. Los plugins pueden añadir hooks y servidores que ejecutan comandos en esta máquina, así que instala solo plugins en los que confíes.

Hydor pide a Claude Code la lista de plugins como máximo cada 10 minutos, y de nuevo después de cada cambio. La primera vez puede tardar un poco.

### Marketplaces de plugins

**Marketplaces** lista los catálogos desde los que Claude Code instala plugins.

- Para añadir uno, haz clic en **Añadir** en el título del grupo, escribe un propietario/repositorio de GitHub, una URL de git o una carpeta en el cuadro, y haz clic en **Añadir**.
- Para quitar uno, haz clic en la papelera de su fila y confirma. Los plugins instalados desde él también se desinstalan.

## Pídeselo a un agente

Los agentes pueden hacer esto por ti, con tu visto bueno en una tarjeta. Nunca escriben el valor de una clave en la app: para una clave o un inicio de sesión, muestran la tarjeta donde lo introduces tú.

- “Prueba mi conexión con Unity y lee los errores más recientes de la consola.”
- “¿Qué cuentas están conectadas? Prueba Notion y dime si funciona.”
- “Busca los correos sin leer de esta semana de mi casero y resúmelos.”
- “Redacta una respuesta al último correo de Anna diciendo que puedo reunirme el jueves, y guárdala en mis Borradores.”
- “Guarda en esta carpeta los archivos adjuntos de las facturas que recibí este mes.”
- “Conecta Context7 para que los agentes puedan consultar la documentación de bibliotecas.”
- “Desactiva Gmail para todas las sesiones, pero déjalo activado en esta.”
- “Muéstrame las herramientas de Notion y desactiva las que eliminan páginas.”
- “Pon las herramientas de Gmail que envían o eliminan en Preguntar primero, y deja el resto activadas.”
- «Deja que un subagente use solo la búsqueda de correo durante 15 minutos y retírale el acceso después.»
- “Añade un servidor MCP para Claude Code y Codex que ejecute npx -y @modelcontextprotocol/server-memory, y luego comprueba que se conecta.”
- “Añade a Custom el servidor MCP HTTP de https://mcp.example.com/mcp, y avísame cuando tenga que pulsar Iniciar sesión.”
- “Muéstrame los plugins de Claude Code más instalados y luego instala el que yo elija.”
- “Inicia sesión en mi cuenta de Voltaro y descarga las facturas de este año en esta carpeta.” (La primera vez, pide el inicio de sesión en una tarjeta.)
- “Envía esta rama a GitHub con el token de la bóveda.”
- “Pídeme las claves que necesita mi tienda, todas en una tarjeta, y dime cómo conseguir cada una.”
- “Mi bóveda dice que está bloqueada. ¿Qué puedo hacer?” (te lee la línea y las salidas; pulsarlas te toca a ti, en **Configuración → Navegador → Contraseñas**)
- “Usa mi inicio de sesión guardado del sitio de la biblioteca para renovar mis libros.” (solo cuando actives **Los agentes pueden usarla** para él en el panel **Contraseñas**)
- "Ayúdame a terminar el inicio de sesión de una conexión en Tauri; yo permitiré el acceso en mi navegador."

- "¿Puede el backend mantener mis cuentas conectadas desbloqueadas sin una ventana de Tauri?" (comprueba el ayudante nativo y la preparación de todas las claves; nunca leas ni exportes claves de recuperación)
- “¿Dónde están los controles de recuperación de Tauri? Explícame los pasos que debo hacer yo, sin leer ni exportar mi clave de recuperación.”
