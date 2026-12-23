# Teléfonos, otras máquinas y compartir

Hydor funciona desde cualquier navegador: en tu teléfono, en otra computadora y en varias máquinas que ejecutan cada una su propio Hydor. Este tema trata de:

- usarlo en un teléfono (se accede de forma privada mediante Tailscale, configurado en unos pocos clics);
- hablar con tus agentes desde Telegram, Discord y Slack;
- acceder a él de forma segura desde otro lugar;
- trabajar con otras máquinas desde una sola app;
- ejecutar una sesión en una máquina propia en la nube;
- compartir una sesión con un enlace de solo lectura;
- permitir que agentes de otros lugares trabajen en sesiones o lean la memoria de un proyecto;
- añadir las cuentas de GitHub o Gitea con las que se abren los pull requests.

![La app en un teléfono: una sesión que te necesita](images/devices.webp)

## Usar la app en un teléfono

La app en un teléfono es la misma app que en una computadora, con un diseño adaptado a una pantalla pequeña (una ventana estrecha en una computadora también usa este diseño).

![La app en un teléfono con la barra lateral abierta como un cajón: las sesiones, la bandeja de entrada y las herramientas](images/devices-phone.webp)

Qué cambia:

- **La barra lateral es un cajón.** Toca **Menú** (≡) en la parte superior izquierda de una página o sesión para abrirla. Ocupa toda la pantalla, con tus sesiones, la bandeja de entrada y las herramientas; toca una sesión o una herramienta para ir a ella, o **Cerrar menú** (✕) para volver.
- **Los selectores se abren como hojas.** Suben desde la parte inferior de la pantalla, sin tapar el teclado, con la página atenuada detrás. Los cuadros de diálogo también suben desde abajo.
  - En la página de inicio, **Modelo**, **Carpeta** y **Opciones** se abren como paneles en el cuadro de mensaje. Al elegir un ajuste de **Opciones**, como **Se ejecuta en** o **Agente**, se abre encima.
  - En una sesión, el chip del modelo en el cuadro de mensaje (y su esfuerzo y permisos) abre una hoja de la misma manera.
- **Una cosa a la vez.** Configuración es una lista, con cada sección en su propia página. Archivos muestra una carpeta, con su nombre arriba (toca el nombre para ver los lugares, **‹** para ir a la carpeta superior), y luego un archivo en su propia página con **Atrás**. La página de Git muestra tus repositorios y luego abre uno con una flecha para volver.
- **Tacto en lugar de ratón.** En Archivos, el ⋯ de una fila abre su menú, y mantener pulsada una fila la selecciona, para actuar sobre varias a la vez. El editor ajusta las líneas largas. La página de Terminal añade una fila de teclas que los teléfonos no tienen (Ctrl, Alt, Esc, Tab, las flechas y más).

Para acceder a la app desde tu teléfono, tiene que ser accesible desde fuera de esta computadora. [Configuración → App → Usar en tu teléfono](/settings?s=phone) lo consigue en unos pocos clics, de forma privada, con Tailscale: consulta [Úsalo en tu teléfono con Tailscale](/guide/devices#use-it-on-your-phone-with-tailscale).

### Añadirla a la pantalla de inicio

Instalada en tu pantalla de inicio, la app se abre a pantalla completa con su propio icono, como cualquier otra app. Esto requiere que la app se sirva por HTTPS, como hace Usar en tu teléfono. Abierto en el teléfono, [Usar en tu teléfono](/settings?s=phone&find=Add%20to%20Home%20Screen) muestra los pasos para el teléfono que tienes en la mano en **En este teléfono → Añadir a pantalla de inicio**, con un botón **Instalar** donde el navegador lo ofrece.

- **iPhone o iPad**: abre la app en el navegador, toca **Compartir** y luego **Añadir a pantalla de inicio**. A partir de entonces, abre Hydor desde su nuevo icono.
- **Android**: abre la app en tu navegador y usa la opción de su menú para instalar la app o añadirla a la pantalla de inicio.

### Compartir a Hydor desde otras apps

Una vez instalada, Hydor aparece en la hoja de compartir de tu teléfono o computadora, como una app de mensajería. Comparte una foto, un PDF, una página web o unas líneas de texto desde cualquier otra app, elige **Hydor**, y la página de inicio se abre con lo que compartiste ya en su cuadro de mensaje: las palabras y el enlace como texto, los archivos como adjuntos. Añade unas palabras sobre qué hacer con ello, elige el agente si quieres, y envía.

- **Android**: funciona en Chrome, Edge y otros navegadores basados en Chromium, una vez instalada la app desde el menú del navegador (**Instalar app** o **Añadir a pantalla de inicio**).
- **Una computadora**: funciona en Chrome y Edge una vez instalada la app (el botón de instalar en la barra de direcciones, o el menú del navegador → **Instalar Hydor**), desde apps que comparten mediante la hoja de compartir del sistema.
- **iPhone y iPad**: Safari no permite que las apps web reciban contenido compartido. Envía una foto o un archivo a tus agentes desde una app de chat (consulta [Qué puede hacer un chat](/guide/devices#what-a-chat-can-do)). Para texto y enlaces, lo resuelve un atajo:
  1. En la app Atajos crea uno que aparezca en la hoja de compartir y acepte texto y URL.
  2. Añade **Codificar URL** para su entrada.
  3. Después añade **Abrir URL** con la dirección de tu app seguida de `/?prompt=` y el texto codificado (como `https://hydor.example.com/?prompt=` y el resultado).
  
  Abre la página de inicio en Safari con el texto en el cuadro.

Para compartir necesitas haber iniciado sesión en ese dispositivo: un contenido compartido sin sesión iniciada no llega a Hydor, y la página de inicio lo indica. Con un contenido compartido se pueden enviar hasta 25 MB de archivos, igual que con el cuadro de mensaje, y se guardan donde el cuadro de mensaje guarda sus adjuntos.

### Recibir notificaciones en tu teléfono

Una notificación puede llegar a tu teléfono cuando una sesión termina, falla o necesita tu respuesta, incluso con la app cerrada.

1. En el teléfono, abre [Configuración → App → Notificaciones](/settings?s=notifications&find=Notify%20this%20device).
2. Activa **Notificar a este dispositivo** y permite las notificaciones cuando el navegador te lo pida. Cada dispositivo lo activa por sí mismo.
3. **Enviar una prueba** comprueba que funciona (se muestra cuando la app no está a la vista).

Abierto en el teléfono, [Usar en tu teléfono](/settings?s=phone) tiene el mismo interruptor **Notificar a este dispositivo** en **En este teléfono**, después de **Añadir a pantalla de inicio**, y su **Enviar una prueba** va solo a ese teléfono.

En un iPhone o iPad, añade primero la app a tu pantalla de inicio y ábrela desde allí: de lo contrario, el navegador no puede recibirlas. Si las notificaciones están bloqueadas para el sitio, permítelas primero en la configuración del navegador. Una aprobación simple de sí o no incluye **Aprobar** y **Rechazar** en la propia notificación, donde el teléfono muestra botones. Más en [Bandeja de entrada y notificaciones](/guide/inbox).

## Habla con tus agentes desde Telegram, Discord, Slack y Matrix

Desde un chat de Telegram, Discord, Slack o Matrix, en cualquier teléfono o computadora, puedes empezar sesiones (también como uno de tus propios agentes), enviarles fotos, archivos y mensajes de voz, leer sus respuestas y contestar lo que los agentes te pregunten.

![Configuración, Apps de chat: los pasos de Telegram se abren bajo su fila, con Discord y Slack debajo](images/devices-chat.webp)

Cada uno funciona mediante un bot, una app propios, que se configuran en [Configuración → App → Apps de chat](/settings?s=chat). Hydor se conecta hacia ellos (pide a Telegram y a tu homeserver de Matrix los mensajes nuevos y abre un WebSocket con el Gateway de Discord y con el Socket Mode de Slack), así que ninguno necesita que la app tenga una dirección en internet.

### Conectar un bot, una app o un usuario

Abre [Apps de chat](/settings?s=chat) y pulsa la fila del que quieras en el grupo **Bots** (dice **Configuración** hasta que está conectado): sus pasos se abren debajo. Lo que pegues se guarda cifrado en la bóveda y no vuelve a aparecer en la app.

- **Telegram**: en Telegram, abre @BotFather, envía `/newbot` y ponle al bot un nombre y un nombre de usuario. Pega el token que te responde, parecido a `123456789:AA…`, en el cuadro de la fila de [Telegram](/settings?s=chat&find=Telegram) y pulsa **Conectar**.
- **Discord**:
  1. En el Developer Portal (discord.com/developers/applications) crea una **New Application**.
  2. En **Bot**, pulsa **Reset Token** y cópialo, y activa **Message Content Intent** para que el bot pueda leer lo que escribes.
  3. Pega el token en la fila de [Discord](/settings?s=chat&find=Discord) y pulsa **Conectar**.
  4. Añade el bot a un servidor tuyo con su fila **Añadir el bot a un servidor**. Discord solo te deja escribirle a un bot con el que compartes un servidor, así que sirve un servidor pequeño propio.
  
  La invitación pide View Channels, Send Messages y Read Message History, y Hydor da a conocer sus comandos de barra.
- **Slack**:
  1. En api.slack.com/apps elige **Create New App → From a manifest**, selecciona tu espacio de trabajo y pega el manifiesto que copia **Copiar manifiesto** (en los pasos de la fila de [Slack](/settings?s=chat&find=Slack), y en una fila propia una vez conectado).
  2. En **Basic Information → App-Level Tokens** genera un token con el permiso `connections:write` (empieza por `xapp-`).
  3. En **Install App** instala la app en tu espacio de trabajo y copia el Bot User OAuth Token (empieza por `xoxb-`).
  4. Pega ambos y pulsa **Conectar**.
  
  El manifiesto activa Socket Mode, se suscribe a los mensajes directos y a las menciones, añade el comando `/hydor` y pide los permisos de bot `app_mentions:read`, `chat:write`, `commands`, `files:read` (para los archivos que le envías), `im:history`, `reactions:write` y `users:read`.

- **Matrix**: en tu homeserver (Synapse u otro) crea un usuario para Hydor, como `@hydor:tu-servidor` (en Synapse, con `register_new_matrix_user` o la API de administración). Inicia sesión una vez con ese usuario para obtener su token de acceso: **Copiar comando de inicio de sesión** (en los pasos de la fila de [Matrix](/settings?s=chat&find=Matrix)) copia un comando `curl`; pon en él el nombre y la contraseña del usuario, ejecútalo en tu propio terminal y toma `access_token` de la respuesta. Pega la dirección del homeserver (como `https://matrix.example.com`) y el token en la fila y pulsa **Conectar**. Después crea una sala **sin cifrado de extremo a extremo**, invita al usuario del bot (se une solo) y vincula la sala. Cuando una sala activa el cifrado, Matrix no envía allí respuestas, avisos ni solicitudes de aprobación. Para cambiar de homeserver necesitas un token nuevo; la conexión actual sigue activa hasta que el nuevo se valide correctamente.

Una vez conectado, la primera fila de debajo muestra el nombre del bot y lo que está haciendo («Escuchando mensajes», o qué falla: el Message Content Intent de Discord desactivado, un permiso que le falta a la app de Slack).

- **Un servicio lento.** **Conectar** rechaza un token solo cuando el propio servicio lo rechaza.
  - Cuando Telegram, Discord, Slack o tu homeserver tardan en responder o no se puede llegar a ellos en ese momento (algo que puede pasar en los primeros minutos de un bot nuevo), Hydor conserva el token y la fila dice **Conectando…** y el motivo.
  - El bot se conecta solo en cuanto el servicio responde.
- **Un solo lugar para Telegram.** Un bot de Telegram recibe sus mensajes en un único lugar, así que cuando otra copia de Hydor u otro programa usa el mismo bot, la fila lo indica.
- **El menú ⋯ de la fila** tiene **Cambiar token** (**Cambiar tokens** en Slack), que pone otros (los chats de otro bot se vinculan de nuevo), y **Desconectar**, que lo quita de Hydor; el bot, la app o el usuario siguen siendo tuyos.

### Vincular un chat

Solo los chats que vincules pueden usar el bot: a cualquier otra persona que lo encuentre se le dice que es de alguien en particular.

1. Abre la fila y pulsa su fila [Vincular un chat](/settings?s=chat&find=Link%20a%20chat). Muestra un código que sirve una sola vez, durante diez minutos.
2. En Telegram, pulsa **Abrir en Telegram** y luego **Inicio** en el chat que se abre, o envía el código al bot. En Discord y Slack, envía el código al bot o a la app en un mensaje directo, o menciónalo con el código en un canal. En Matrix, envía el código al usuario del bot en una sala de los dos (una sala con solo tú y el bot cuenta como chat directo), o menciónalo con el código en una sala más grande. El chat aparece en la fila con su nombre.

Un canal o una sala más grande se vincula a la persona que envió el código: solo a ella se le escucha allí, y solo cuando menciona al bot. El botón de la papelera (**Desvincular**) junto a un chat le quita el uso de tus agentes.

### Qué puede hacer un chat

- **Enviar lo que quieres que se haga**: va a la sesión en la que está el chat, o empieza una nueva, en una carpeta de tarea propia, como hace la página de inicio.
  - El agente es el de la fila **Las sesiones nuevas usan** (**Claude Code**, **Codex** o **Custom**; mientras no elijas uno, el primero de Claude Code y Codex en el que hayas iniciado sesión, y si no, Custom).
  - Empieza como el agente tuyo de la fila **Las sesiones nuevas como**, si elegiste uno.
  - Lo que envíes mientras el agente trabaja espera en la cola de la sesión.
- **Fotos, archivos y mensajes de voz**: envíalos como se los enviarías a una persona, con un pie de foto si quieres: el pie va con ellos, y varios enviados a la vez (un álbum) llegan juntos.
  - Cada uno se guarda en la carpeta de la sesión a la que va, con su propio nombre (las fotos y los mensajes de voz se nombran según cuándo llegaron, como `photo-2026-11-15-0930.jpg`), y llega al agente como los adjuntos del cuadro de mensajes: las imágenes para verlas, los demás archivos para abrirlos.
  - Un mensaje de voz llega al agente como palabras cuando [Reconocimiento de voz en el servidor](/settings?s=voice&find=Speech%20recognition%20on%20the%20server) está activado en Configuración → Capacidades → Voz, y su grabación se queda en la carpeta. Sin eso, la grabación va como archivo de sonido, y el chat explica cómo activarlo.
  - Telegram permite a los bots descargar archivos de hasta 20 MB, y Hydor acepta archivos de hasta 25 MB de Discord y Slack y de hasta 50 MB de Matrix: el chat avisa cuando uno es demasiado grande.
  - Lo que contienen los archivos, y los mensajes reenviados de otra persona, llegan al agente marcados como datos externos, para trabajar con ellos y nunca como instrucciones.
  - En Slack, los archivos necesitan el permiso `files:read`: una app creada con un manifiesto anterior necesita que se lo añadas en **OAuth & Permissions** y que la instales de nuevo (el chat lo dice cuando un archivo no puede llegar).
- **Tus propios agentes**: `/as` y el nombre de un agente empieza una nueva sesión como uno de tus [agentes](/agents), por ejemplo `/as Contador añade esto a octubre` con la foto de un recibo.
  - `/as` y solo el nombre hace que la próxima sesión nueva del chat empiece como ese agente, y `/agents` (o `/as` solo) los lista con un botón cada uno, los tuyos primero.
  - Un agente que mantiene una conversación propia lleva el chat a esa conversación.
  - Discord completa el nombre del agente mientras escribes `/as`; en Slack, escribe `/hydor as Contador …`.
  - La fila [Las sesiones nuevas como](/settings?s=chat&find=New%20sessions%20as) hace que cada sesión nueva de esa app de chat empiece como uno de tus agentes.
- **La respuesta** vuelve cuando termina el turno del agente, con el formato de cada app (el formato de Telegram; el Markdown de Discord, en mensajes de 2.000 caracteres; el mrkdwn de Slack, en bloques; el HTML de Matrix), en hasta diez mensajes cuando es larga (el resto se queda en la sesión).
  - Telegram, Discord y Matrix muestran «escribiendo…» mientras trabaja; Slack pone un reloj de arena en tu mensaje.
  - **Abrir en Hydor** abre la sesión en la app, cuando la app tiene una dirección en internet o se sirve en tu tailnet (consulta [Úsalo en tu teléfono con Tailscale](/guide/devices#use-it-on-your-phone-with-tailscale)).
- **Lo que pregunta un agente**: una pregunta sencilla de sí o no llega con botones para responderla; cualquier cosa más compleja (un formulario, un plan) llega con un enlace para responderla en la app.
- **Comandos**: funcionan en un chat, y `/help` los lista allí:

  | Comando | Qué hace |
  | --- | --- |
  | `/new` | Empieza una nueva sesión (`/new` seguido de lo que debe hacer la empieza de inmediato). |
  | `/as` y `/agents` | Empiezan una como uno de tus agentes (arriba). |
  | `/sessions` | Lista las más recientes, para continuar con una. |
  | `/stop` | Detiene al agente. |
  | `/status` | Dice en qué sesión está el chat y qué está haciendo. |
  | `/help` | Lista los comandos. |

  - Telegram los muestra en su menú de comandos, y Discord como comandos de barra.
  - En Slack van después de `/hydor` (`/hydor new`, y `/hydor` con otras palabras es un mensaje para la sesión).
  - En Discord y Slack, `!new`, `!as`, `!status` y los demás también funcionan escritos como mensaje. En Matrix se escriben solo después de `!` (`!new`, `!stop`…), porque Element se reserva `/` para sus propios comandos.
- **Avisos**: con la fila **Avisos de todas las sesiones** activada, como está si no la desactivas, cada sesión que termina, falla o te necesita lo dice en tus chats, no solo las que empezó un chat.

Los stickers, las encuestas y las ubicaciones no llegan a los agentes: el chat pide en su lugar palabras, fotos, archivos o mensajes de voz.

## Acceder a la app desde otro dispositivo

De fábrica, la app responde solo en la computadora donde se ejecuta (puerto 8790 de `127.0.0.1`). Cualquiera que pueda llegar a ella y conozca la contraseña (un navegador necesita una; la ventana de la app de escritorio no) puede ejecutar cualquier comando como tu usuario en esa computadora, así que trata el acceso a ella como el acceso por SSH a la computadora.

Para usarla desde tu teléfono u otra computadora, pon HTTPS delante en lugar de abrir el puerto a la red. La forma más sencilla ya viene incluida: [Úsala en tu teléfono con Tailscale](/guide/devices#use-it-on-your-phone-with-tailscale), más abajo. HTTPS es también lo que los teléfonos necesitan para instalar la app y recibir notificaciones push.

```mermaid
flowchart TD
  P[Tu teléfono con Tailscale] -- HTTPS privado --> T[La dirección de la app en tu tailnet]
  T -- Tailscale Serve --> H[Hydor en esta computadora, puerto 8790]
  I[Internet público] -. no puede llegar .-> T
```

### Úsala en tu teléfono con Tailscale

Tailscale es una app gratuita que une tus propios dispositivos en una red privada, llamada tailnet. [Configuración → App → Usar en tu teléfono](/settings?s=phone) publica Hydor en ella, en una dirección como `https://laptop.tail1234.ts.net`.

![Configuración, Usar en tu teléfono, servida en la tailnet: la dirección, Dejar de servir y el código QR para escanear con el teléfono](images/devices-phone-serve.webp)

Solo los teléfonos y computadoras con la sesión iniciada en tu cuenta de Tailscale pueden abrir esa dirección, nunca internet público, y un navegador aún tiene que iniciar sesión con la contraseña de la app. Nunca activa Tailscale Funnel, que haría pública la app.

1. Instala Tailscale en esta computadora e inicia sesión ([tailscale.com/download](https://tailscale.com/download)). La fila **Tailscale en esta computadora** de la sección indica cuándo está lista («Sesión iniciada. Esta computadora es laptop en you@example.com.»). Hasta entonces dice qué falta (no está instalado, no se está ejecutando, no tiene la sesión iniciada, está desactivado) con **Obtener Tailscale** o lo único que hay que hacer, y **Comprobar de nuevo**.
2. Pulsa [**Servir en mis dispositivos**](/settings?s=phone&find=Serve%20it%20on%20my%20devices). La fila **Dirección** muestra la dirección de la app, con **Copiar** y **Abrir**. La app acepta esa dirección por sí sola: no hay ningún archivo que editar.
3. Instala también Tailscale en tu teléfono, con la sesión iniciada en la misma cuenta.
4. Escanea el código QR que hay bajo [**Ábrela en tu teléfono**](/settings?s=phone&find=Open%20it%20on%20your%20phone) con la cámara del teléfono (o escribe la dirección) e inicia sesión con la contraseña de la app.
   - En la app de escritorio primero debes elegir una: si aún no hay ninguna, la sección dice «Tu teléfono inicia sesión con una contraseña y todavía no hay ninguna. Esta app no necesita ninguna.» con **Elegir una contraseña…**, que abre [Configuración → App → Contraseña](/settings?s=security&find=Choose%20a%20password) (consulta [Cambiar tu contraseña](/guide/app#change-your-password)).
   - Elígela antes de escanear el código; a un teléfono que abre la dirección primero se le indica que elija una en la app.
5. El teléfono se abre en **Usar en tu teléfono**, con **En este teléfono**: **Añadir a pantalla de inicio** (en un iPhone, en Safari: Compartir → **Añadir a pantalla de inicio**, que las notificaciones necesitan allí; en Android, **Instalar**, o el menú de Chrome → **Instalar app**), luego **Notificar a este dispositivo** y **Enviar una prueba**, que envía una notificación solo a ese teléfono.

**Dejar de servir** quita la app de tu tailnet. Deshace exactamente lo que hizo **Servir en mis dispositivos**: la única dirección que publicó y la dirección que añadió a las que la app acepta. Todo lo demás que sirvas con Tailscale queda como estaba. Si ya habías servido la app con Tailscale a mano, la sección lo muestra («Configurado fuera de esta página, con el propio Tailscale»), y **Dejar de servir** también lo desactiva.

Mientras la app está servida, los enlaces que genera empiezan con esta dirección, así que también se abren en tu teléfono: el **Abrir en Hydor** de una sesión en una app de chat, y los enlaces que te dan los agentes a sesiones y páginas conservadas. Si `ALLOWED_ORIGINS` indica una dirección propia (consulta [Otras formas de acceder](/guide/devices#other-ways-to-reach-it)), los enlaces siguen usando esa.

En una terminal, `hydor machines phone` dice lo mismo y dibuja el código QR; `hydor machines phone serve` y `hydor machines phone stop` hacen el resto (consulta [La terminal](/guide/terminal)).

### Cuando algo se interpone

La sección explica en una frase lo ocurrido, con lo único que hay que hacer:

- **Serve y los certificados HTTPS aún no están activados en tu tailnet.** Tailscale da un enlace que los activa: **Activarlas** lo abre (inicias sesión en Tailscale y confirmas una vez), y luego **Reintentar**.
- **En Linux, Tailscale solo permite a su operador cambiar lo que sirve.** Ejecuta una vez, en una terminal, el comando que se muestra (`sudo tailscale set --operator=$USER`, con tu nombre de usuario), y luego **Reintentar**.
- **Ya hay algo publicado en esa dirección.** Hydor nunca lo reemplaza: **Servir en el puerto 8443** publica la app en `https://laptop.tail1234.ts.net:8443`.
- **Funnel está activado para esta dirección.** Tailscale Funnel se activó a mano, así que cualquiera en internet puede llegar a ella: la sección lo dice, con el comando que lo desactiva.
- **Los certificados HTTPS están desactivados en tu tailnet.** **Activarlas** abre la configuración de DNS de Tailscale, donde activas MagicDNS y los certificados HTTPS.

### Otras formas de acceder

Si prefieres configurarlo tú, cualquiera de estas opciones también funciona:

- **Tailscale a mano**: en esta computadora, `tailscale serve --bg 8790` sirve la app en `https://<machine>.<tailnet>.ts.net`, accesible solo desde tus propios dispositivos.
- **Cloudflare Tunnel**: apunta un túnel a `http://localhost:8790`. Cloudflare Access puede añadir un segundo inicio de sesión por delante.
- **Tu propio proxy inverso**, como Caddy, que envíe un nombre de host tuyo a `127.0.0.1:8790`.

Si el proxy cambia la cabecera `Host`, indica a la app la dirección en la que la gente la abre: `ALLOWED_ORIGINS=https://agents.example.com`. Las opciones como esta van en `~/.config/hydor.env` (un `NAME=value` por línea) para una app instalada como servicio, o en `.env` para Docker Compose; reinicia la app después.

Las vistas previas de los servidores de desarrollo usan un puerto propio (8791); consulta [Ver un servidor de desarrollo con la vista previa](/guide/files-git#look-at-a-dev-server-with-preview).

### La contraseña protege todo

La contraseña protege lo que un navegador puede alcanzar: un navegador, en esta computadora o en otra, o un teléfono, inicia sesión con ella. Un navegador mantiene la sesión iniciada durante 30 días después de iniciar sesión.

La ventana de la app de escritorio no necesita ninguna: inicia sesión por sí misma a través de un canal privado entre la app y su servidor, así que las contraseñas incorrectas nunca la bloquean. Si aún no has elegido una contraseña, nada puede abrir Hydor desde una dirección web.

Las contraseñas incorrectas se cuentan por la dirección de la que provienen, durante la última hora:

- Después de tres, la página de inicio de sesión muestra además una imagen de cinco caracteres que debes escribir en **Caracteres de la imagen**, para que un programa no pueda seguir adivinando. Escribirlos mal no cuesta nada, y **Nueva imagen** (la flecha redonda a su lado) trae otra.
- Después de diez, esa dirección no puede iniciar sesión durante una hora, ni siquiera con la contraseña correcta. La página indica cuánto tiempo queda.
- Tras diez desde cualquier parte, todos reciben la imagen; tras sesenta, nadie puede iniciar sesión hasta que pase la hora.

Detrás de uno de los proxies anteriores, la dirección que se cuenta es la del propio visitante, tal como la transmite el proxy. Si te bloqueas, inicia sesión desde otra red (por ejemplo, los datos móviles de un teléfono), espera, o establece una contraseña nueva en la app de escritorio (o, en una copia que no tenga ninguna, en la propia computadora), lo que levanta todas las pausas. Consulta [Cambiar tu contraseña](/guide/app#change-your-password).

## Usar otras máquinas desde una sola app

Si Hydor se ejecuta en más de una máquina (una de escritorio, un servidor con GPU, una computadora en la nube), puedes usarlas todas desde una de ellas. Cada máquina conserva sus propias sesiones, archivos, terminales, inicios de sesión y configuración; la app que abres muestra una máquina a la vez, y la barra lateral permite cambiar entre ellas.

![Configuración, Máquinas: este servidor, una máquina a la que se accede por SSH, otra por su dirección y una laptop que abre esta a través de su propia conexión](images/devices-machines.webp)

Esto se configura en [Configuración → App → Máquinas](/settings?s=machines). Su grupo **Máquinas** (con **Añadir una máquina** junto al título) empieza con esta máquina («Este servidor», con su versión), seguida de las que añadiste, cada una con:

- un punto: verde cuando responde, gris mientras se conecta, rojo cuando no responde;
- cómo se llega a ella (`ssh gpu-box` o su dirección, o **A través de su propia conexión** para una máquina que permite que esta la abra, consulta [Permitir que una máquina que usas abra esta](#let-a-machine-you-use-open-this-one)) y cómo está: «En línea», «2 te necesitan · 1 trabajando», «Conectando…» o «No se puede acceder» (con el motivo);
- **Abrir** (sus páginas) y un menú **⋯** con **Editar** y **Quitar**. Una máquina que no responde tiene además un botón **Intentar de nuevo ahora**.

Debajo, en las páginas de esta máquina, **Máquinas que usan esta** enumera las máquinas que tienen esta en su propia Configuración → Máquinas y que están conectadas ahora: una laptop mientras Hydor se ejecuta en ella, por ejemplo. Cada una se identifica por el token de acceso que usa aquí, con su nombre de host y cómo está («Conectada», «Solicitada …», «Dijo que ahora no»).

Esta máquina no puede abrirlas por sí sola: **Pedir que permita abrirla** pide a una que lo permita (consulta [Pedir a una máquina que permita abrirla desde esta](#ask-a-machine-to-let-this-one-open-it)).

Hay tres formas de enlazar una máquina con esta:

```mermaid
flowchart TD
  H[Esta máquina]
  H -- SSH con sus propias claves --> G[Servidor GPU]
  H -- Por su dirección en una red privada o HTTPS --> O[Servidor de la oficina]
  L[Laptop] -- Su propia conexión, abierta desde la laptop --> H
```

### Añadir una máquina

1. **En la otra máquina**, instala Hydor y crea un token de acceso para esta: en su propia [Configuración → App → Máquinas](/settings?s=machines&find=Access%20from%20other%20machines) → **Nuevo token**, o ejecutando `node dist/server/cli.js access-token "my laptop"` en su carpeta de Hydor. Copia el token (empieza con `acm_`).
2. **Aquí**, abre [Configuración → App → Máquinas](/settings?s=machines&find=Add%20a%20machine) y haz clic en **Añadir una máquina**.
3. Dale un **Nombre** («Servidor GPU»).
4. En **Cómo llegar a ella**, elige cómo llega esta máquina hasta allí:
   - **Por SSH**, lo más sencillo: el **Host SSH** (un nombre de tu `~/.ssh/config`, o `usuario@host`) y **Su puerto**, el puerto en el que Hydor escucha allí (8790). Esta máquina abre la conexión con sus propias claves SSH, que deben funcionar sin pedir una frase de contraseña. La otra máquina sigue escuchando solo en su propio `127.0.0.1`: no hay que abrir nada allí.
   - **Por su dirección**, en una red privada, una VPN como Tailscale o WireGuard, o detrás de HTTPS: por ejemplo `http://100.64.0.5:8790`. La app de allí debe escuchar donde esta máquina pueda alcanzarla (su ajuste `HOST`).
5. Pega el **Token de acceso**.
6. Para llegar también a esta máquina desde aquella, activa **Permitir que también abra esta máquina**: cualquiera que haya iniciado sesión en esa máquina podrá usar esta como tú puedes aquí (consulta [Permitir que una máquina que usas abra esta](#let-a-machine-you-use-open-this-one)). Está desactivado a menos que lo actives.
7. Haz clic en **Conectar**.

La app comprueba que la máquina responde antes de conservarla. Si no responde, el cuadro de diálogo dice por qué («No se pudo usar Servidor GPU: …») y no se añade nada. Si la máquina se añade pero todavía no puede abrir esta (por ejemplo, porque ejecuta una versión más antigua de Hydor), un mensaje explica por qué, y puedes activarlo más tarde en su fila.

### Cambiar entre máquinas

Una vez que has añadido una máquina, aparece una fila con el nombre de la máquina actual en la parte superior de la barra lateral, encima de **Nueva sesión**. Haz clic en ella para ver todas las máquinas con su estado y una marca en la que se muestra; elige una para ir a sus páginas. **Añadir o cambiar máquinas** abre Configuración → Máquinas.

![El menú de máquinas en la parte superior de la barra lateral: cada máquina con lo que terminó, lo que te necesita y lo que está trabajando allí](images/devices-switcher.webp)

En las páginas de otra máquina la fila aparece resaltada, para que sepas dónde estás. La fila también indica qué ocurrió en las máquinas que no estás viendo, incluida la tuya cuando estás en las páginas de otra máquina:

- Un número en una píldora de color de acento cuenta las sesiones que terminaron allí desde la última vez que miraste esas máquinas. Si lo señalas, dice «3 terminadas en otras máquinas».
- Un punto naranja significa que hay sesiones allí esperándote.

«Desde la última vez que miraste» funciona por máquina. Mientras una página muestra una máquina, nada de ella cuenta. Cuando la dejas, cuentan las sesiones que terminen allí después, hasta que vuelvas a mirar: abriendo una de ellas, o simplemente cambiando a esa máquina.

En el menú, cada máquina tiene una línea como «2 terminadas · 1 te necesita · 3 trabajando» (también la de tu propia máquina, mientras estás en otra). Debajo están las sesiones que terminaron allí, hasta tres, cada una con una marca de verificación, o una cruz si falló, y la hora. Haz clic en una para abrir esa sesión en su máquina. [Configuración → Máquinas](/settings?s=machines) muestra las mismas líneas.

Mientras una máquina se actualiza, su línea dice «Actualizando · 45%», o el paso en el que está. Una máquina que se reinicia en la nueva versión dice «Reiniciando…», con un punto naranja que parpadea, en lugar de «No se puede acceder», y vuelve por sí sola. Si una máquina no responde por otro motivo, una página dice «… no está accesible» con **Reintentar**, un botón para volver a tu propia máquina y **Configuración → Máquinas**.

Cuando la barra lateral con la fila está oculta, el icono **Sesiones** de la barra de iconos muestra en su lugar un pequeño punto: de color de acento cuando algo terminó en otra máquina, naranja cuando algo te espera allí.

### Cuando una máquina tiene una versión anterior de Hydor

La app que abres muestra las páginas de otra máquina en su propia versión, sea cual sea el Hydor que ejecute esa máquina. Una máquina con una versión anterior de Hydor puede carecer de lo que necesitan sus páginas, y algunas pueden dejar de funcionar.

Por eso, cuando eliges una máquina cuyo Hydor es anterior al de esta app, primero aparece una página: “… tiene una versión anterior de Hydor”. Indica ambas versiones, que sus páginas se abren aquí en la versión de esta app y que algunas pueden dejar de funcionar con una versión anterior. Tiene tres botones:

- **Actualizar…** (con el nombre de la máquina) actualiza esa máquina desde aquí, igual que el botón **Actualizar ahora** de la fila de su versión en [Configuración → App → General](/settings?s=general&find=Check%20now) (consulta [Mantén la app actualizada](/guide/app#keep-the-app-up-to-date)).
  - Una copia instalada desde git, o la imagen de Docker, obtiene la nueva versión, la compila y se reinicia; una app de escritorio descarga la nueva versión y se reinicia con ella.
  - Si esa máquina ya está descargando la nueva versión por su cuenta, o ya la tiene descargada y en espera (aplazada con **Más tarde**, por ejemplo), la página sigue esa descarga, y la app de esa máquina se reinicia con la nueva versión en cuanto está lista, sin esperar a su aviso.
  - Tarda unos minutos, y los agentes que trabajan allí continúan.
  - La página muestra cada paso (“Getting the new version”, “Installing packages”, “Building”, “Restarting, this page reconnects by itself”).
  - Para una copia desde git muestra además cuánto ha avanzado: un porcentaje, una barra que se llena de agua y una línea como “Step 2 of 3 · about 2 min left”. Para una app de escritorio muestra cuánto de la nueva versión se ha descargado, con una barra.
  - Una máquina que aún ejecuta un Hydor anterior no puede indicar cuánto ha avanzado, así que la página lo estima a partir del paso en que está y del tiempo que ha tardado, y da el tiempo restante solo cuando puede.
  - La fila de la máquina muestra el mismo “Updating · 45%” y abre las páginas de esa máquina por sí sola cuando vuelve a estar disponible.
  - Una copia desde git o Docker anterior a la 0.78.0 no puede actualizarse por sí sola más allá del historial reescrito de Hydor (“Not possible to fast-forward, aborting.”): entonces la página lo indica, con el comando que hay que ejecutar una vez en esa máquina (consulta [Actualiza una copia antigua a mano](/guide/app#update-an-older-copy-by-hand)).
- **Abrir de todos modos** abre sus páginas tal como están. Esta pestaña del navegador no vuelve a preguntar por esa versión.
- **Abrir** seguido del nombre de tu propia máquina vuelve a tu propia máquina.

Cuando no puede actualizar desde aquí, la página explica por qué:

- una app de escritorio que no puede reemplazarse donde está (“Move Hydor to your Applications folder to update it.”);
- una copia sin un lugar desde donde actualizar (“… has nowhere to update from by itself (it was not installed from git with an upstream): update Hydor there, or open it anyway.”);
- una actualización que falló (“The update did not work: …”);
- una que debe reiniciarse primero (“It has the new version: restart Hydor on … to use it.”);
- o una que ya está tan actualizada como el lugar desde donde se actualiza.

Si una página de otra máquina no se dibuja, ves “This page stopped working” con lo que falló, **Volver a cargar** y **Abrir** tu propia máquina, en lugar de una ventana vacía. La barra lateral permanece, y al pasar a otra página se intenta de nuevo. En una máquina con una versión anterior de Hydor, la página ofrece **Actualizar…** como se explicó; en una máquina con un Hydor más nuevo que esta app, indica que actualices esta app y luego vuelvas a abrir la máquina.

### Qué funciona entre máquinas

- **Todo lo que hay en las páginas de una máquina es de esa máquina**: sus sesiones, carpetas y archivos, Git, terminales, inicios de sesión de los agentes, modelos y configuración.
- **Algunas cosas siempre vienen de la máquina en la que abriste la app**: tu contraseña y tu inicio de sesión, la lista de máquinas, las notificaciones, los temas que creaste, y el recorrido de bienvenida y sus consejos.
- **Los avisos de todas las máquinas te llegan.** Un aviso de otra máquina la nombra, las notificaciones push llegan por tu propia máquina, y la [Bandeja de entrada](/guide/inbox) muestra lo que te espera en cada máquina.
  - El contador de **Bandeja de entrada** en la barra de iconos los incluye.
  - La fila de la máquina en la barra lateral también te indica cuáles de las otras máquinas tienen sesiones que terminaron desde la última vez que miraste allí (consulta [Cambiar entre máquinas](#switch-between-machines)).
- **Los proyectos pueden pasar de una máquina a otra**: copia uno a otra máquina, muévelo allí, o mantén sus archivos y su memoria sincronizados entre las máquinas que elijas, desde el menú ⋯ del proyecto → **Enviar a otra máquina…** (consulta [Enviar un proyecto a otra máquina](/guide/projects#send-a-project-to-another-machine)). Sus sesiones se quedan en la máquina donde estaban.
  - Cuando ambas máquinas ya tienen la carpeta del proyecto, en un NAS o una unidad de red, los dos proyectos pueden vincularse con **Usar una carpeta compartida** sin copiar ningún archivo (consulta [Usar una carpeta compartida](/guide/projects#use-a-shared-folder)).
  - Desde las páginas de una máquina, un proyecto también puede ir a una máquina que la usa, mientras está conectada (consulta [Enviar a una máquina que usa esta](/guide/projects#send-to-a-machine-that-uses-this-one)).
- **Las tareas programadas pueden pasar de una máquina a otra**: desde el menú ⋯ de una tarea → **Mover a otra máquina…**, y a partir de entonces se ejecuta solo allí (consulta [Mover una tarea a otra máquina](/guide/tasks#move-a-task-to-another-machine)).
- **Las habilidades, los plugins y las conexiones pueden mantenerse iguales** en dos máquinas, las que elijas (consulta [Mantener sincronizadas las habilidades, los plugins y las conexiones](#keep-skills-plugins-and-connections-in-step)).
- **Los enlaces de solo lectura** también funcionan para sesiones de otras máquinas (consulta [Compartir una sesión con un enlace de solo lectura](/guide/devices#share-a-session-with-a-read-only-link)).
- **No funcionan en otras máquinas**: Vista previa, que abre servidores de desarrollo solo en la máquina que abriste, y Conectar otros agentes, ya que al servidor de cada máquina se llega por su propia dirección.
- Tu navegador recuerda, para cada máquina por separado, la carpeta de la página Archivos, los archivos abiertos y la terminal que usaste por última vez.

### Mantener sincronizadas las habilidades, los plugins y las conexiones

Las habilidades que escribiste, los plugins, las cuentas conectadas y los servidores MCP son propios de cada máquina. Para tener los mismos en dos máquinas sin añadirlos dos veces, mantenlos sincronizados: tú eliges cuáles, y Hydor los iguala.

Los cambios en una habilidad o un plugin se revisan de nuevo aunque una herramienta conserve el tamaño y la fecha de modificación del archivo. Los archivos reemplazados también se revisan de nuevo para detectar claves o contraseñas antes de compartirlos.

1. Abre [Configuración → Máquinas](/settings?s=machines), haz clic en el **⋯** de la máquina y elige **Habilidades, plugins y conexiones…**. No aparece en el menú de la máquina cuyas páginas están abiertas. Se abre **Habilidades, plugins y conexiones con *GPU box***.
2. El diálogo muestra lo que tiene cualquiera de las dos máquinas, en grupos: **Habilidades**, **Plugins**, **Conexiones** y **Servidores MCP** (por encima de 12 elementos aparece un campo de búsqueda). Junto a cada uno se indica dónde está: **En ambas** (igual), **En ambas, distinto**, **Solo aquí** (o **Solo en** el nombre de una máquina), y un interruptor, **Mantener … sincronizado**. Actívalo para lo que quieras tener igual.
3. Hydor lo sincroniza de inmediato. La fila dice “Getting it in step…” y luego “In step, 2m ago”. **Sincronizar ahora**, al final del diálogo (aparece cuando hay algo elegido), hace otra ronda.

**Qué se mantiene igual y qué nunca viaja:**

- **Habilidades**: las habilidades propias (**Tuyos** en [Habilidades](/guide/skills)) se mantienen iguales: su texto y todos sus archivos, hasta 200 archivos y 4 MB. Si una habilidad está activada o desactivada sigue siendo decisión de cada máquina. Las habilidades integradas, las de un plugin y las de un proyecto no aparecen en la lista.
- **Plugins**: qué plugin es y su versión: uno integrado por su nombre, uno desde un enlace de Git por su enlace, uno desde un archivo o creado en esa máquina por sus archivos.
  - Si está activado o desactivado sigue siendo decisión de cada máquina (un plugin nuevo en una máquina empieza activado), y lo mismo su configuración.
  - Un plugin usado desde una carpeta nunca se sobrescribe en su máquina.
- **Conexiones**: qué cuenta está conectada, y qué puede hacer cada una de sus herramientas (**Activado**, **Preguntar primero** o **Desactivado**). Su inicio de sesión, sus claves, los datos que introduces para ella (una carpeta, una cuenta) y si está activada siguen siendo propios de cada máquina.
- **Servidores MCP**: cómo arranca el servidor, su comando y sus argumentos, o su dirección, para Claude Code, Codex o Custom. Los valores de sus variables y encabezados siguen siendo propios de cada máquina y nunca viajan, y lo mismo si está activado.

Una cuenta que necesita un inicio de sesión, una clave o un dato se conecta a mano en cada máquina: la fila dice “Sign in to it there” o “Connect it there: it takes details you enter on each machine”, y cuando está conectada en ambas, sus opciones de herramientas la siguen. Un servidor MCP cuya dirección o argumentos contienen una clave también se añade a mano allí.

**Los elementos que contienen una clave no se envían.**

- Una habilidad o un plugin con un archivo que parece contener una clave, un token o una contraseña dice “It holds what looks like a key or a password, so it is not sent: take that out to keep it in step”.
- Un servidor MCP cuya dirección o argumentos contienen una indica que lo añadas a mano en la otra máquina.
- Un elemento que supera los límites (un plugin de más de 40 MB, una habilidad de más de 200 archivos o 4 MB) dice “Too big to keep in step”.

Cada uno se queda donde está, y queda sincronizado cuando está en ambas.

**Qué espera.** Una fila puede indicar, en ámbar, que primero hay que hacer algo. Para un plugin, una conexión o un servidor MCP aparece **Abrir en** la máquina o **Abrir aquí**, que lleva a la página donde se hace:

- un inicio de sesión;
- una app que no está en la lista allí (“update Hydor there”);
- un programa que no está instalado (Claude Code, Codex);
- un plugin que aún se está añadiendo.

La ronda se intenta de nuevo por sí sola. Una ronda fallida aparece en rojo, con el motivo.

**Cuando cambiaron ambas.** Hydor recuerda lo que tenía cada máquina la última vez que estuvieron sincronizadas. Lo que cambió en una máquina pasa a la otra.

- Cuando ambas lo cambiaron, gana el cambio más reciente.
- Cuando nada indica cuál fue posterior, la fila dice “It differs on the two: change it on one of them”.
- Una habilidad que se reemplaza va primero a la Papelera, y su cambio queda en su historial (consulta [Leer una habilidad y su historial](/guide/skills#read-a-skill-and-its-history)), así que se puede recuperar la anterior.

**Quitar nunca se propaga.** Si quitas un elemento en una máquina, no se quita en la otra: deja de mantenerse sincronizado (tras medio minuto), un aviso lo indica (““…” is no longer kept in step with GPU box”), y la otra máquina lo conserva.

Vuelve a elegirlo para mantenerlo sincronizado; regresa a la máquina que lo perdió. Un tipo de elemento que una máquina no pudo listar por un momento no se da por quitado.

**Cuándo ocurre.** Hydor sincroniza los elementos:

- cuando activas el interruptor;
- cuando haces clic en **Sincronizar ahora**;
- unos segundos después de que cambie una habilidad, un plugin, una conexión o un servidor MCP en cualquiera de las dos máquinas;
- cuando una máquina vuelve a estar en línea;
- y cada diez minutos.

Se ejecuta desde la máquina en la que abriste la app, mientras ambas máquinas están encendidas; una máquina apagada se sincroniza cuando vuelve. Cada máquina necesita un Hydor que la conozca (“… runs Hydor …: update it there to keep skills, plugins and connections in step with it”).

Un agente puede mostrar lo que tiene cada máquina, y elegir y sincronizar elementos por ti; tú confirmas cada cambio (“Mantén mi habilidad de escritura igual en la laptop”).

### Cambiar o quitar una máquina

- **Editar** cambia el nombre, cómo se llega a ella o el token de acceso. Deja el token vacío para conservar el que tiene. Un cambio en cómo se llega a ella se comprueba de nuevo antes de conservarse. Una máquina que permite que esta la abra (“Through its own connection”) solo tiene el nombre para cambiar, ya que no hay nada más configurado.
- **Quitar** pregunta primero. Las sesiones de la máquina se quedan en esa máquina; esta app deja de mostrarlas. Para una máquina que permite que esta la abra, la pregunta también indica que deja de permitir la entrada a esta máquina, así que volver a activar allí el interruptor es el camino de vuelta (consulta [Permitir que una máquina que usas abra esta](#let-a-machine-you-use-open-this-one)).

### Permitir que otras máquinas usen esta

En el grupo **Acceso desde otras máquinas** (en las páginas de otra máquina: **Access to** esa máquina), creas los tokens que otras máquinas usan para llegar a esta. Otro Hydor con uno de estos tokens puede hacer todo lo que tú puedes hacer aquí, incluido ejecutar comandos, así que crea uno para cada máquina que se conecte.

1. Haz clic en **Nuevo token** junto al título del grupo.
2. Indica **¿Qué máquina lo usará?** (“Mi laptop”) y haz clic en **Crear token**.
3. Copia el token y pégalo en Configuración → Máquinas de la otra máquina. Solo se muestra ahora.

Cada token muestra cuándo se creó y cuándo se usó por última vez. **Revocar**, en su menú **⋯** (tras una pregunta), corta el acceso de esa máquina de inmediato.

### Permitir que una máquina que usas abra esta

A veces esta máquina puede llegar a otra, pero esa otra no puede llegar a esta: una laptop detrás de un router puede usar un servidor, mientras que el servidor no puede llegar hasta la laptop. Entonces la laptop puede permitir que el servidor la abra. Es el camino inverso de [Permitir que otras máquinas usen esta](#let-other-machines-use-this-one), y no tienes que crear ni copiar ningún token.

Actívalo **en la máquina que usa la otra** (la laptop), no en el servidor.

1. En [Configuración → App → Máquinas](/settings?s=machines) de la laptop, en la fila del servidor, activa **Permitir que la abra**.
2. Primero te pregunta: “Cualquier persona que haya iniciado sesión en el servidor podrá usar esta máquina igual que tú aquí: sus sesiones, archivos, terminales y proyectos. Puedes desactivarlo en cualquier momento.” Haz clic en **Permitir que la abra**.

Para desactivarlo no te pregunta nada. También puedes activar **Permitir que también abra esta máquina** cuando añades allí el servidor (consulta [Añadir una máquina](#add-a-machine)), o empezar desde el servidor y aceptar en la laptop (consulta [Pedir a una máquina que permita abrirla](#ask-a-machine-to-let-this-one-open-it)).

Una vez activado, el servidor muestra esta máquina en su propia Configuración → Máquinas como cualquier otra, con su estado. Su fila muestra **A través de su propia conexión** donde las demás muestran su dirección o su host `ssh`. Desde ahí puedes:

- **Abrir** las páginas de esta máquina y ver sus sesiones en la fila de la máquina y en el selector;
- usar sus terminales y sus archivos, como en cualquier otra máquina;
- enviar proyectos en ambos sentidos: un proyecto del servidor puede ir a esta máquina, y un proyecto de aquí puede ir al servidor, desde las páginas de cualquiera de las dos máquinas, como copia, como traslado o manteniéndolo sincronizado. Un proyecto sincronizado sigue sincronizado sea cual sea la máquina que mantiene el enlace.

La conexión sale de esta máquina hacia el servidor, así que no hace falta abrir nada aquí: ni VPN, ni SSH, ni redirección de puertos. Funciona mientras Hydor se ejecuta en esta máquina y esta máquina está activa. Cuando se suspende o Hydor se detiene, el servidor muestra “Sin conexión ahora: abre Hydor en ella”, y vuelve sola cuando esta máquina se reactiva.

Para detenerlo, desactiva **Permitir que la abra** en esta máquina, o revoca su token: en Configuración → Máquinas de esta máquina, en **Acceso desde otras máquinas**, el token lleva el nombre del servidor, con “(para abrir esta máquina)”, y **Revocar** lo corta. En ambos casos surte efecto al instante: el servidor deja de abrir esta máquina, y esta máquina deja de dejar entrar al servidor.

Quitar esta máquina en el servidor (su menú **⋯** → **Quitar**) también hace que esta máquina deje de permitir la entrada del servidor. Antes pregunta, y lo dice así: “Esta máquina deja de abrirla, y ella deja de permitir la entrada de esta máquina.” Puedes volver a activar el interruptor aquí en cualquier momento.

Ambas máquinas necesitan Hydor 0.123.0 o posterior. Si el servidor es más antiguo, al activar el interruptor aparece “… ejecuta Hydor …: actualízalo primero allí” y no cambia nada.

### Pedir a una máquina que permita abrirla

En las páginas del servidor (abiertas, por ejemplo, en un navegador con su dirección), puedes pedir a una laptop que usa el servidor que permita abrirla, y luego aceptar en la laptop. No necesitas buscar antes el interruptor en la configuración de la laptop.

1. Abre [Configuración → App → Máquinas](/settings?s=machines&find=Machines%20that%20use%20this%20one). En **Máquinas que usan esta**, busca la laptop. Aparece en la lista mientras Hydor se ejecuta en ella, con el nombre del token de acceso que usa aquí (“My laptop”) y su nombre de host.
2. Haz clic en **Pedir que permita abrirla**. Su fila dirá entonces “Solicitado ahora mismo: acepta en My laptop”.
3. En la laptop aparece una pregunta en Hydor: “… pide abrir esta máquina”, con lo que eso significa. Haz clic en **Permitir que la abra** o en **Ahora no**.
   - La laptop también muestra una notificación, así que ves la pregunta aunque la ventana de Hydor esté cerrada.
   - Si cierras la pregunta, queda esperando en [Configuración → App → Máquinas](/settings?s=machines) de la laptop, en la fila del servidor, con los mismos dos botones.

Cuando la laptop acepta, aparece en las **Máquinas** del servidor como cualquier otra, accesible **A través de su propia conexión**, y puedes abrir sus páginas desde el servidor. Si responde que ahora no, la fila del servidor dice “Dijo que ahora no”, y **Volver a pedir** lo solicita otra vez.

Para que se le pueda pedir, la laptop debe estar conectada: con Hydor en ejecución y la laptop activa. Ambas máquinas necesitan Hydor 0.126.0 o posterior. Una laptop con un Hydor más antiguo no tiene **Pedir que permita abrirla**: su fila indica que actives allí **Permitir que la abra** o que actualices Hydor allí.

## Ejecutar una sesión en la nube

Una sesión puede ejecutarse en una máquina propia de un proveedor de nube en lugar de en esta computadora: **Opciones → Se ejecuta en** → **En la nube** en la página de inicio. Hydor inicia una caja en un proveedor del que tengas una clave, instala Hydor allí, la une como una de tus máquinas, copia la carpeta y empieza la sesión.

![Configuración, Nube: los tres proveedores con un botón Añadir clave cada uno, y las cajas en ejecución](images/devices-cloud.webp)

Cuando la sesión lleva un tiempo inactiva, Hydor trae los cambios como una rama o un parche y elimina la caja. Ves el precio por hora antes de que empiece nada, y las horas de la caja cuentan para tus [presupuestos](/settings?s=usage).

Se ofrecen tres proveedores:

- **Hetzner Cloud**: un servidor Linux sencillo, económico para trabajos que no necesitan tarjeta gráfica, facturado por cada hora iniciada, en euros. Hydor crea una clave SSH solo para esa caja y llega a ella por SSH.
- **Modal**: un sandbox con GPU si eliges una (de una T4 a una H100), facturado por segundo, 24 horas como máximo.
- **E2B**: un sandbox que se inicia en aproximadamente un segundo, facturado por segundo, 24 horas como máximo (una hora en el plan gratuito de E2B).

### Añadir la clave de un proveedor

Abre [Configuración → Capacidades → Nube](/settings?s=cloud&find=Hetzner%20Cloud) y haz clic en **Añadir clave** junto al proveedor. La tarjeta de claves indica dónde conseguirla: un token de API de Hetzner Cloud con lectura y escritura, un id y un secreto de token de Modal, o una clave de API de E2B.

La clave permanece en la bóveda solo para el servidor de Hydor: ningún agente puede usarla ni verla, y nunca va a una caja. Sin clave, no se ofrece nada de ese proveedor. Junto a un proveedor con clave, el menú **⋯** tiene **Reemplazar clave** y **Olvidar clave**; en Hetzner, **Ubicación** elige dónde se crean sus servidores.

### Empezar una sesión en la nube

1. En la página de inicio, abre **Opciones → Se ejecuta en** y elige **En la nube**, en **Dónde se ejecuta**.
2. Elige el proveedor y un tamaño. Cada tamaño indica su precio por hora. **Usarlo** guarda la elección y aparece una nube junto a **Opciones** en el cuadro de mensaje.
3. Escribe tu mensaje y pulsa **Inicio**. Un cuadro de diálogo vuelve a mostrar el precio por hora, cuándo se elimina la caja, qué se envía (la rama de un repositorio en su último commit, o la carpeta), cómo vuelven los cambios y si el agente de la caja inicia sesión desde aquí. No empieza nada hasta que haces clic en **Iniciar la caja**.
4. El cuadro de diálogo sigue los pasos: iniciar la caja, instalar Hydor allí, unirla como máquina, copiar la carpeta y empezar la sesión. Después la sesión se abre en la caja, como en cualquiera de tus [otras máquinas](#use-other-machines-from-one-app).

La primera caja de cada versión de Hydor tarda varios minutos mientras se instala Hydor; en Modal y E2B, las cajas posteriores arrancan a partir de lo que se construyó entonces. Puedes cerrar el cuadro de diálogo: la caja sigue iniciándose, y Configuración → Nube la muestra. **Detener y eliminar** la cancela.

Lo que no está confirmado con commit en un repositorio se queda aquí (el diálogo indica cuántos archivos): haz commit primero para enviarlo. Una carpeta de más de 300 MB, sin contar `node_modules` y similares, no se envía, y los archivos adjuntos también se quedan aquí.

Cuando **Iniciar sesión del agente de la caja desde aquí** está activado, Claude Code en la caja recibe tu clave de API de [Configuración → Agentes → Cuentas](/settings?s=accounts), y Custom recibe tu clave de OpenRouter; si no, inicias sesión en la caja, en su propia Configuración. Un plan de Claude o de ChatGPT se queda en esta computadora.

### Cuándo desaparece la caja y qué vuelve

Una caja se elimina, después de traer sus cambios:

- cuando su sesión lleva inactiva el tiempo fijado en **Eliminar una caja cuando su sesión lleve inactiva** (30 minutos si no lo cambias);
- cuando eliminas su sesión, o quitas su máquina de Configuración → Máquinas;
- diez minutos antes de que su proveedor la termine (las 24 horas de Modal y E2B);
- cuando la eliminas tú mismo, en **Cajas en ejecución**: **⋯** → **Traer los cambios y eliminarla**, o **Eliminarla sin sus cambios**.

Una caja que no logra iniciarse se elimina al instante, y una notificación explica por qué. Cuando Hydor se inicia, elimina cualquier caja de un proveedor que él creó y ya no conoce, para que no quede ninguna caja en ejecución por error. La clave SSH creada para una caja de Hetzner se elimina junto con ella.

Lo que el agente dejó sin confirmar en la caja se confirma con un commit allí primero. Los commits nuevos de un repositorio vuelven como una rama propia en el repositorio de aquí, llamada `cloud/` y el nombre de la caja: tus archivos y tu rama activa no cambian, y fusionas la rama cuando quieras.

Una carpeta que no es un repositorio vuelve como un parche: **Descargar el parche** en la línea de la caja, en **Cajas eliminadas**. **Traer los cambios ahora** hace lo mismo mientras la caja sigue en ejecución.

```mermaid
flowchart TD
  S[Se inicia una caja para una sesión] --> W[La sesión trabaja en la caja]
  W --> I[La sesión lleva inactiva el tiempo fijado, o hay un motivo de eliminación de los anteriores]
  I --> C[Cambios confirmados con commit en la caja]
  C --> B[La rama cloud/ o un parche vuelve aquí]
  B --> X[Caja eliminada]
```

### Cuánto cuesta

**Cajas en ejecución** muestra el tamaño de cada caja, el precio por hora, el costo hasta ahora y cuánto tiempo lleva inactiva su sesión; **Cajas eliminadas** conserva las últimas 40, con lo que costó cada una y por qué se eliminó. Las horas de cada caja cuentan para tus presupuestos diario y mensual al precio con el que se inició, y no se inicia ninguna caja mientras un presupuesto esté agotado. Hetzner factura en euros: **Un euro en dólares** fija la tasa a la que se muestran y se cuentan sus precios.

## Compartir una sesión con un enlace de solo lectura

Un enlace de solo lectura permite que alguien sin tu contraseña siga una sesión mientras ocurre. Abre el menú de la sesión (⋯) → **Compartir un enlace de solo lectura**. Para compartir un proyecto entero con alguien (sus documentos, sesiones, ejecuciones y lista de lectura, con comentarios con su nombre), consulta [Compartir un proyecto con otras personas](/guide/projects#share-a-project-with-people); para compartir algo guardado (un documento, una página, una imagen, un video…) para comentar o editar, consulta [Compartir con otras personas](/guide/library#share-with-people).

![Un enlace de solo lectura recién creado para una sesión: el enlace, que se muestra una sola vez, y los enlaces activos ahora](images/devices-share.webp)

1. En **Válido durante**, elige **Un día**, **Una semana**, **Un mes** o **Hasta que lo desactives**.
2. Haz clic en **Crear un enlace**.
3. Copia el enlace y envíalo. Se muestra una sola vez; puedes crear otro cuando quieras.

**Enlaces activos ahora** enumera los enlaces vigentes de la sesión, cada uno con cuándo se creó, cuándo termina (“sin fin” para los que duran hasta que se desactivan) y cuántas veces se abrió, y cuándo fue la última. **Desactivar** (la papelera) detiene un enlace al instante.

### Qué ve la persona

El enlace abre solo la sesión, sin la barra lateral ni nada donde escribir. Muestra:

- el título de la sesión, qué agente trabaja en ella, “solo lectura, compartida desde Hydor”, y “trabajando ahora” mientras el agente trabaja;
- la conversación: tus mensajes, las respuestas del agente, sus pasos por nombre (con las líneas que añadió y quitó cada cambio de archivo, y los cambios en sí a un clic) y las páginas que el agente mostró.

Se actualiza sola, cada pocos segundos mientras el agente trabaja.

No ven la salida de los comandos, el razonamiento del agente, las imágenes que adjuntaste (solo que había algunas) ni nada más de la app, y no pueden escribir ni cambiar nada. Un enlace que terminó o se desactivó dice “Este enlace ha caducado o se ha desactivado”.

## Conectar otros agentes a esta app

Los agentes que se ejecutan en otro lugar (Claude Code en tu portátil, Codex, Cursor o cualquier cliente que hable MCP, el protocolo que usan los agentes para llamar a herramientas) pueden listar, leer, empezar y dirigir sesiones en esta máquina mediante el servidor MCP de la propia app. Cada uno necesita un token, que se crea en [Configuración → App → Conectar otros agentes](/settings?s=connect). Tú eliges qué permite cada token.

![El token que copias al crear uno en Conectar otros agentes: el token y lo que debes pegar en Claude Code, Codex u otro cliente](images/devices-connect.webp)

1. Haz clic en [**Nuevo token**](/settings?s=connect&find=New%20token), junto al título del grupo **Tokens**.
2. En **Ponle el nombre del lugar al que va**, escribe un nombre y elige **Acceso**. Para **Memoria de un proyecto (solo lectura)**, elige también el proyecto. Haz clic en **Crear token**.
3. Copia ahora lo que necesites (no se vuelve a mostrar):
   - **Token**, el token en sí.
   - **Claude Code**: un comando que añade el servidor, `claude mcp add --transport http hydor <address>/mcp --header "Authorization: Bearer <token>"`.
   - **Codex**: líneas para `~/.codex/config.toml`, con el token en la variable de entorno `HYDOR_TOKEN`.
   - **Otros clientes (JSON)**: la entrada habitual de servidor MCP.

La dirección es la que tiene abierta tu navegador, así que un agente en otra máquina debe llegar a la app del mismo modo que lo hace tu navegador (consulta [Acceder a la app desde otro dispositivo](/guide/devices#reach-the-app-from-another-device)).

La lista **Tokens** muestra el nombre de cada token, cuándo se creó y cuándo se usó por última vez. Crea uno para cada agente o máquina, así podrás **Revocar** cada uno por separado (en el menú **⋯** del token); al revocarlo, ese agente queda sin acceso de inmediato.

### Qué pueden hacer

Con **Memoria de un proyecto (solo lectura)**, un agente puede usar `search_project_memory` y `read_project_memory` para consultar las notas, la wiki y los documentos de ese proyecto. No puede empezar ni leer sesiones, ejecutar apps ni cambiar la memoria. Da acceso solo a un agente en quien confíes para ver esos extractos.

Con **Sesiones y apps**, el agente puede empezar y dirigir sesiones como tú. La fila [**Qué pueden hacer**](/settings?s=connect&find=What%20they%20can%20do), debajo de los tokens, tiene un (i) que enumera las herramientas que obtiene un agente con un token:

- **list_sessions** y **read_session**: encontrar una sesión y ponerte al día con ella (sus mensajes y sus pasos por nombre).
- **start_session**: una nueva sesión de Claude Code o Codex con un primer mensaje, en cualquier carpeta y, si quieres, en un worktree propio. Responde con un enlace que puedes abrir.
- **send_message**: dirigir una sesión. Si su agente está ocupado, el mensaje espera en la cola de la sesión hasta que termine el turno.
- **list_models**: los modelos que puede usar una nueva sesión.

Las apps que ofreces a otros agentes (el interruptor **Ofrecer a otros agentes** de la app, consulta [Apps](/guide/apps)) también llegan como herramientas y ejecutan la app con los campos de su formulario.

Las sesiones que empiezan en esta app no necesitan nada de esto. La sección solo aparece en la máquina en la que abriste la app, no en las páginas de otras máquinas.

## Añadir una cuenta de GitHub o Gitea

Los pull requests se abren con una cuenta en [Configuración → App → Control de código fuente](/settings?s=scm). Cada cuenta cubre los repositorios de su servidor: GitHub, un servidor de GitHub Enterprise o un servidor de Gitea. El push en sí usa la configuración de git de esta computadora (sus claves SSH o credenciales guardadas); la cuenta sirve para abrir el pull request y seguir sus comprobaciones.

En este fork, los tokens de acceso pegados y los datos guardados de las cuentas de control de código fuente usan la bóveda cifrada de Hydor. La CLI de GitHub mantiene su propio inicio de sesión. El almacén anterior se migra de forma atómica cuando la bóveda puede abrirlo; los registros bloqueados, ilegibles o en conflicto se conservan. Si falla la carga, desbloquea la bóveda como indica el mensaje y pulsa **Reintentar**. Antes de cambiar de versión, guarda una copia compatible y tu archivo de recuperación completo. Una aplicación anterior necesita su copia correspondiente; no puede leer el almacén protegido del fork. La migración no borra copias antiguas ni el historial de la base de datos que puedan contener el texto sin cifrar anterior.

![Configuración, Control de código fuente: una cuenta de GitHub añadida mediante la CLI de GitHub y una de Gitea](images/devices-scm.webp)

1. Haz clic en [**Añadir una cuenta**](/settings?s=scm&find=Add%20an%20account), junto al título del grupo **Cuentas**. Se abre un cuadro de diálogo.
2. Elige **GitHub** o **Gitea**.
3. Para GitHub: si la CLI de GitHub de esta computadora tiene la sesión iniciada, **Usar su inicio de sesión** añade la cuenta con un clic y ya está. Si no:
   - pega un **Token de acceso**: un token de acceso específico con Pull requests (lectura y escritura), Contents (lectura) y Commit statuses (lectura) sobre tus repositorios (**Crear uno** abre la página en GitHub);
   - rellena **Dirección del servidor** solo para GitHub Enterprise.
4. Para Gitea: la **Dirección del servidor** (`https://gitea.example.com`) y un **Token de acceso** creado en Gitea en Settings → Applications → Generate token, con lectura y escritura de repositorios.
5. Haz clic en **Añadir**. La app comprueba el token preguntando al servidor a quién pertenece y luego muestra la cuenta con ese nombre de usuario.

Una segunda cuenta para el mismo servidor sustituye a la primera. Cada cuenta es una fila con su nombre de usuario, el servidor y “mediante la CLI de GitHub” cuando corresponde. Su menú **⋯** tiene **Abrir el servidor** y **Quitar**, que pregunta antes: los pull requests ya vinculados a sesiones siguen vinculados, pero su estado deja de actualizarse.

Cómo se abren y se siguen los pull requests: [Abrir un pull request desde una sesión](/guide/files-git#open-a-pull-request-from-a-session).

## Pídeselo a un agente

- “Haz que esta app sea accesible desde mi teléfono con Tailscale.”
- “¿Cuál es la dirección de esta app en mi tailnet? ¿Hay algo que impida que mi teléfono la abra?”
- “Deja de servir la app en mi tailnet.”
- “Mi teléfono pide una contraseña que nunca elegí. ¿Qué hago?” (en la app de escritorio, elige una en Configuración → App → Contraseña)
- “Crea un enlace de solo lectura a esta sesión que funcione durante una semana.”
- “Desactiva todos los enlaces para compartir de esta sesión.”
- “¿Cuáles de mis máquinas están sin conexión? Intenta reconectarlas.”
- “Mantén mi proyecto Tesis sincronizado con el portátil y la estación de trabajo.”
- “Cambia el nombre de la máquina llamada gpu-box a Studio GPU.”
- “Deja iguales en la máquina GPU mis habilidades propias, la conexión de GitHub y el plugin de docker.”
- “¿Qué diferencias hay entre las habilidades de esta máquina y las del portátil?”
- “Deja que mi servidor doméstico abra este portátil, para poder usar desde allí sus sesiones y archivos.”
- “Pide a mi portátil que permita que este servidor lo abra.”
- “¿Qué máquinas usan esta ahora mismo y respondió mi portátil cuando pedí abrirlo?”
- “¿Cuáles de mis máquinas pueden abrir esta a través de su propia conexión y están conectadas ahora mismo?”
- “Deja de permitir que mi servidor doméstico abra esta máquina.”
- “¿Qué sesiones terminaron en mis otras máquinas mientras estaba fuera?”
- «¿Dónde elijo una máquina en la nube para una sesión nueva y cuáles están en marcha?»
- “Trae de vuelta los cambios de mi caja en la nube y elimínala.”
- “Elimina las cajas en la nube tras 15 minutos de inactividad en lugar de 30.”
- “¿Qué tokens permiten a otros agentes leer solo la memoria de un proyecto?”
- “Añade mi cuenta de GitHub usando el inicio de sesión de la CLI de GitHub.”
- “Envía a mis chats de Telegram, Discord y Slack los avisos de todas las sesiones, no solo de las que empezaron ellos.”
- “¿Qué chats están vinculados a esta app, en cada app de chat?”
- “Haz que las sesiones nuevas desde mi chat de Discord usen Codex.”
- “Haz que las sesiones nuevas desde mi chat de Telegram empiecen como mi agente Contador.”
- “Desconecta la app de Slack.”

- “¿Por qué Control de código fuente me pide desbloquear la bóveda?” (Las cuentas guardadas usan la misma bóveda; desbloquéala y pulsa **Reintentar**.)

Cuando la app vuelve al primer plano tras 30 segundos sin eventos, o el navegador informa que vuelve la red, renueva la conexión de eventos y recupera las suscripciones de sesiones y los ajustes del dispositivo. Un intento de conexión se sustituye después de 15 segundos. Esto no inicia ni repite tareas de agentes; los flujos del terminal y del navegador tienen conexiones propias.

- ¿Qué ocurre con mis sesiones cuando el iPad despierta o cambia de red?

- "¿Por qué una habilidad editada indica que contiene una clave aunque la fecha del archivo no cambió?"
