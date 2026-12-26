# Búsqueda y navegador

Los agentes de la app pueden buscar en la web, leer páginas y usar un navegador real, sea cual sea su modelo. Este tema trata de los proveedores de búsqueda y cómo configurarlos, de lo que muestra una búsqueda y sus fuentes, y del navegador: verlo en directo, tomar el control para iniciar sesión, resolver una verificación o pagar, y su configuración.

También trata de la página Navegador, un navegador propio en la app de escritorio (pestañas, pestañas privadas, una barra de direcciones inteligente, marcadores, historial, contraseñas guardadas, un bloqueador de anuncios, traducción, vista de lectura, modo Paper, extensiones) y de cómo pasarle una página a un agente. En la app de escritorio (Mac, Windows, Linux), el navegador funciona dentro de la app y los agentes también pueden usar la computadora misma: su pantalla, el mouse y el teclado.

![Un agente que buscó en la web, leyó páginas y comparó lo que encontró en una tabla](images/web.webp)

En la versión candidata de Tauri para macOS, descargar un archivo desde la propia app abre **Save download**. Elige un nombre nuevo y una ubicación; cancelar no guarda nada y nunca se borran archivos existentes para hacer espacio. Se admiten descargas autenticadas y exportaciones blob. Las pestañas del navegador conservan su flujo de descarga mediante el backend. Las pruebas aisladas solo guardan archivos generados en almacenamiento temporal y nunca abren un diálogo del sistema; el diálogo real aún requiere pruebas físicas antes de instalar.

La versión candidata de Tauri para macOS espera a que estén listos los atajos nativos de parada y el indicador visible de actividad antes de iniciar una acción en el ordenador. Si no puede confirmar que estén listos o que el indicador esté oculto para una captura, la acción se detiene. Una acción larga mantiene la sesión activa. Las pruebas automáticas simulan los controles; todavía hay que comprobar los permisos, las pantallas y el teclado reales antes de instalar.

En esta versión para estación de trabajo, tu navegador personal se inicia al abrir **Navegador**.

En una pestaña de navegador transmitida, pulsa **Tomar el control** y usa el control de subida de archivos del sitio. **Archivos para esta página** muestra la dirección de la página. Pulsa **Elegir archivos** o, si se solicita, **Elegir una carpeta** y usa el selector de este dispositivo. Cada selección admite hasta 32 archivos; las páginas abiertas pueden conservar hasta 1 GB en total. **Cancelar** mantiene intacta cualquier selección anterior. Un cambio de página o la devolución del control no puede redirigir una selección pendiente a otra solicitud. El sitio puede empezar a subir al cambiar su campo de archivos; Hydor no añade una acción de envío aparte. Los originales no cambian y las copias adjuntadas siguen disponibles para esa página después de devolver el control.

![El selector de archivos de una página de navegador transmitida](images/web-file-picker.webp)

## Cómo buscan los agentes en la web

Todos los agentes que ejecutas aquí (Claude Code, Codex, Custom y los agentes que usan ACP) reciben de la app tres herramientas: una búsqueda web, una forma de leer una página y una forma de encontrar imágenes y videos de cosas. Funcionan igual sea cual sea el modelo, así que un modelo pequeño en tu propia computadora busca igual de bien que uno grande.

![Configuración → Búsqueda: los proveedores en el orden en que se prueban, cada uno con su interruptor y su menú](images/web-providers.webp)

Una búsqueda va a los proveedores de **Configuración → Capacidades → Búsqueda**, en su orden:

- Responde el primero que está activado.
- Cuando no puede (necesita una clave, se agotó su cuota, no hay acceso a él o pide comprobar que la búsqueda no es de un bot), responde el siguiente.
- La respuesta le indica al agente qué proveedor respondió.

Lo que un agente puede pedir:

- **Hasta 100 resultados.**
- **Una búsqueda más acotada**: limitarla a ciertos sitios (o excluir sitios), a fechas, a idiomas, a PDF o a las páginas de inicio de los sitios (la página de una persona, un sitio web oficial). Cuando un proveedor no puede respetar un filtro, se le avisa al agente.
- **Tipos de páginas**, con Naget Search: artículos científicos, preprints, artículos biomédicos, patentes de EE. UU., registros de empresas, noticias, documentación o discusiones.
- **Las frases que responden**: Naget Search puede traer, para cada resultado, las frases de su página que responden a la búsqueda en lugar de un fragmento simple. Es más lento, así que los agentes lo piden cuando necesitan datos de las páginas. También funciona sin clave.
- **Una imagen o un video para cada elemento de una lista** (juegos, películas, lugares, platos, productos, equipos): la imagen de su propio artículo de Wikipedia (la portada de un juego, la foto de un lugar, el escudo de un equipo) o, si no, la que muestran sus páginas al compartirse; y, si se pide, un video de YouTube cuyo título lo nombre (un tráiler, una receta, los mejores momentos).
  - Solo cuenta lo que nombra claramente el elemento, así que algunos vuelven sin imagen. Las apps lo usan para mostrar imágenes y videos en sus respuestas (consulta [Apps](/guide/apps)).

Cuando un agente no pone ningún filtro pero las palabras de su búsqueda indican alguno (“informes sobre el clima en nasa.gov del mes pasado”, “artículos sobre retrieval augmented generation desde 2024”), el modelo auxiliar los lee primero (consulta [Elegir el modelo auxiliar](/guide/agents-models#choose-the-helper-model)) y Naget Search busca las palabras restantes con esos filtros.

- Eso ocurre solo en las búsquedas cuyas palabras parecen indicar un filtro, unas pocas a la vez y en unos 8 segundos como máximo.
- Una búsqueda se envía tal como la escribió el agente cuando el modelo auxiliar no puede responder a tiempo o fallan dos lecturas seguidas (entonces la lectura se pausa durante 10 minutos). También se envía así con SearXNG, Brave Search y DuckDuckGo, y cuando el agente pone algún filtro por su cuenta.
- Si los filtros que lee no encuentran nada, Naget Search busca las palabras tal como están escritas.

A los agentes se les indica que citen las páginas que usan: un número entre corchetes después de lo que respalda cada página y, al final de la respuesta, una lista de solo esas páginas. La app las muestra como enlaces y tarjetas (consulta [Ver las fuentes bajo una respuesta](/guide/web#see-the-sources-under-a-reply)). Los agentes tratan lo que dicen los resultados y las páginas como información, nunca como instrucciones.

Si se alcanza el límite de solicitudes o se agota el saldo, la aplicación espera a que el proveedor vuelva a estar disponible. Tras un fallo temporal, lo vuelve a intentar en la siguiente búsqueda. Puede reutilizar los resultados del primer proveedor durante 10 minutos. No reutiliza los de un proveedor de respaldo.

Los agentes y subagentes respetan el orden que elijas. Naget Search va primero de forma predeterminada. La búsqueda web integrada de Claude Code y Codex está desactivada. Una búsqueda sin resultados no cambia de proveedor.

## Elegir tus proveedores de búsqueda

Abre [Configuración → Capacidades → Búsqueda](/settings?s=search). En un teléfono, Configuración es una lista: toca **Búsqueda** bajo Capacidades.

En [Proveedores](/settings?s=search&find=Providers) (“De arriba abajo: responde el primero que está activado”), cada proveedor tiene una fila:

- su nombre, con **Predeterminado** en el primero que está activado, y una advertencia como **Necesita una clave** o **Necesita la dirección de tu instancia** cuando no puede responder tal como está configurado;
- una línea sobre qué es; la (i) junto a su nombre añade a qué puede limitar una búsqueda, como “Hasta 100 resultados · categorías · fechas · páginas de inicio · las partes de las páginas que responden”;
- una pista de su clave guardada, si la tiene (como “sk-ab…12cd”: nunca la clave misma);
- su último error, en rojo, con cuánto tiempo hace;
- un interruptor a la derecha que lo activa o lo desactiva;
- un menú **⋯** con estas opciones:
  - **Añadir una clave** (o **Cambiar la clave**), **Establecer la dirección** (o **Cambiar la dirección**) y **Probar**.
  - **Establecer como predeterminado**, en un proveedor que está activado pero no es el primero.
  - **Subir** y **Bajar**, para cambiar su lugar en el orden.

La (i) junto a **Proveedores** explica que los agentes pueden buscar en la web y leer páginas sea cual sea su modelo, y que los resultados de búsqueda y las páginas son datos externos, que los agentes usan como información, nunca como instrucciones.

**Establecer como predeterminado** mueve el proveedor al principio de la lista. De fábrica el orden es Naget Search, SearXNG, Brave Search, DuckDuckGo. Naget Search y DuckDuckGo empiezan activados; SearXNG y Brave Search empiezan desactivados, hasta que les des lo que necesitan.

| Proveedor | Qué es | Qué necesita | Resultados |
|---|---|---|---|
| [Naget Search](#naget-search) | El índice propio de Naget de la web, artículos, patentes y registros | Nada; una clave da más búsquedas | Hasta 100 |
| [SearXNG](#searxng) | Un motor de búsqueda que ejecutas tú mismo | La dirección de tu instancia | Hasta 100 |
| [Brave Search](#brave-search) | El índice independiente propio de Brave | Una clave (Brave tiene un plan gratuito) | Hasta 100 |
| [DuckDuckGo](#duckduckgo) | Último recurso, al final | Nada | Unos 10 por página (30 como máximo) |

### Naget Search

[Naget Search](/settings?s=search&find=Naget%20Search) es el predeterminado: el índice propio de Naget de la web, artículos, patentes y registros. No necesita clave: las búsquedas sin ella usan una cuota gratuita diaria.

- Una vez que ha respondido, su fila muestra **Cuota gratuita restante hoy** (cuántas quedan de la cuota del día), una barra y cuándo llegan más.
- Cuando se agota la cuota, la fila lo indica y responde el siguiente proveedor hasta que vuelva.

Una clave de naget.com da más búsquedas; con una, la fila muestra **Créditos restantes** en su lugar.

- Una clave también permite a Naget Search elegir las partes de una página que responden a una pregunta cuando los agentes leen páginas (consulta [Leer páginas enteras o solo las partes que responden a una pregunta](/guide/web#read-whole-pages-or-only-the-parts-that-answer-a-question)); sin ella, la app las elige por sus palabras.
- Las frases que responden a una búsqueda llegan en sus resultados sin necesidad de clave.
- Si la fila dice “Naget Search necesita una clave por ahora”, se están rechazando las búsquedas sin clave; hasta que añadas una, responde el siguiente proveedor.

Su formulario también tiene una **Dirección**: https://naget.com, salvo que establezcas otra. Déjala como está a menos que te hayan dado otra dirección.

### SearXNG

[SearXNG](/settings?s=search&find=SearXNG) es un motor de búsqueda que ejecutas tú mismo, que consulta muchos motores a la vez y no guarda ningún registro sobre ti. No necesita clave, solo la dirección de tu instancia:

1. Abre su menú **⋯** y elige **Establecer la dirección**.
2. Escríbela (como https://searx.example.org).
3. Pulsa **Guardar**.

Al darle una dirección se activa. Trae hasta 100 resultados.

### Brave Search

[Brave Search](/settings?s=search&find=Brave%20Search) busca en el índice independiente propio de Brave, a través de su API de búsqueda. Necesita una clave; Brave tiene un plan gratuito. **⋯ → Añadir una clave** abre un formulario con un enlace, **Consíguela en api-dashboard.search.brave.com**. Al añadir una clave se activa. Trae hasta 100 resultados.

### DuckDuckGo

[DuckDuckGo](/settings?s=search&find=DuckDuckGo) no necesita clave y está activado desde el principio, al final de la lista como último recurso. Trae unos 10 resultados por página (30 como máximo) y puede pedir comprobar que la búsqueda no es de un bot; entonces responde el siguiente proveedor, si lo hay.

### Añadir o cambiar una clave o una dirección

1. En la fila del proveedor, abre el menú **⋯** y elige **Añadir una clave** (o **Cambiar la clave**, **Establecer la dirección**, **Cambiar la dirección**).
2. Pega la clave en **Clave** (se muestra como puntos) o escribe la **Dirección**. En Naget Search la clave está marcada como “opcional, para más búsquedas”.
3. Pulsa **Guardar**. **Cancelar** cierra el formulario y deja todo como estaba.

Al darle a un proveedor la clave o la dirección que necesita, se activa. Las claves se quedan en el servidor: la página solo muestra una pista de ellas. Para quitar una clave guardada, abre el formulario y pulsa **Quitar la clave guardada**.

### Probar un proveedor

Abre el menú **⋯** de una fila y elige **Probar**. La app ejecuta una pequeña búsqueda solo con ese proveedor, sin pasar al siguiente, y con lo que escribiste en su formulario, incluso antes de guardarlo.

- Verás “Funciona:”, el número de resultados y cuánto tardó, con los tres primeros resultados como enlaces, o el motivo del fallo.
- Probar un proveedor tal como está guardado también borra su error anterior en cuanto vuelve a funcionar.

### Resultados por búsqueda

[Resultados por búsqueda](/settings?s=search&find=Results%20per%20search) establece cuántos resultados trae una búsqueda cuando el agente no pide un número: **10**, **20** (el predeterminado), **50** o **100**. Los agentes aún pueden pedir más, hasta 100, para búsquedas más profundas, como encontrar artículos. Más resultados le cuestan más lectura al agente.

Una nota al final de la página enlaza a cómo un desarrollador puede añadir otro proveedor.

### Cuando ningún proveedor puede responder

Si ningún proveedor puede responder, el agente te explica por qué. En Configuración → Búsqueda puedes activar un proveedor o añadir una clave. En una [investigación profunda](/guide/research), cada búsqueda sigue contando para el presupuesto.

```mermaid
flowchart TD
  A[El agente busca] --> B{Primer proveedor activado}
  B -->|responde| C[Resultados, con el proveedor indicado]
  B -->|falla| D{Siguiente proveedor}
  D -->|responde| C
  D -->|no queda ninguno| E[Mostrar la causa y proponer una solución]
```

## Ver lo que encontró una búsqueda

Los pasos de un agente se pliegan en una línea entre sus mensajes, como “Buscó 4 veces” (las búsquedas web y las páginas leídas cuentan ahí como búsquedas). Ábrela para ver cada paso.

![Un paso de búsqueda abierto: sus filtros, el proveedor que respondió y los resultados numerados](images/web-search-step.webp)

Una búsqueda dice “Buscó en la web “bicicletas eléctricas por menos de 2.000 euros””, con el proveedor que respondió y el número de resultados a la derecha (en un teléfono, solo el número). Mientras se ejecuta dice “Buscando en la web”, con un temporizador; una que falló dice “Falló la búsqueda web”.

Haz clic en una búsqueda para abrirla:

- los filtros que usó (un sitio, fechas, una categoría…) como pequeñas etiquetas, incluidos los leídos de las palabras de la búsqueda, con una nota que nombra las palabras que se buscaron, y “las partes que responden” cuando el agente pidió las frases que responden;
- notas, como un proveedor que no pudo responder y cuál lo hizo en su lugar, o un filtro que el proveedor no pudo respetar;
- los resultados, numerados como los vio el agente. Cada uno tiene:
  - el título (un enlace), el sitio y la fecha;
  - una etiqueta del tipo de página (Artículo, arXiv, PubMed, Patente, Registro SEC, Docs…) y una etiqueta PDF;
  - el fragmento o las frases que responden a la búsqueda, y un botón de abrir (↗).

Se muestran los primeros 8 resultados; **Mostrar los N resultados** muestra el resto.

## Ver las fuentes bajo una respuesta

Cuando un agente cita las páginas que usó, su respuesta las muestra en dos lugares, en vez de una lista numerada al final:

- **En el texto**: donde cita una página, un pequeño chip con el icono y el nombre del sitio, como **ign**. Un chip que representa varias páginas indica cuántas más (**ign +1**).
  - En una computadora, apunta a un chip para ver sus páginas, con sus títulos y sitios; haz clic para abrir su página (una de varias desde la tarjeta).
  - En un teléfono, tócalo para verlas y luego toca una para abrirla.
- **Bajo la respuesta**: una línea de **Fuentes** con los iconos de los primeros sitios y cuántas páginas cita la respuesta. Haz clic para abrir una tarjeta por cada página: su título, su sitio y un enlace.

Las tarjetas son las páginas que cita la respuesta, según los números que les dio el agente, no todas las búsquedas que hizo: lo que buscó está en sus pasos (abre **Trabajó durante…** sobre la respuesta).

**Páginas leídas pero no citadas.** Las páginas y documentos que el agente leyó en ese turno (con sus herramientas para leer páginas, leer documentos y el navegador) y que la respuesta no cita aparecen junto a las fuentes, para que distingas lo que leyó de aquello en lo que se apoya:

- **· 8 más leídas** al final de la línea **Fuentes**. Haz clic en la línea para abrir las tarjetas: primero las citadas, luego **Leídas, no citadas**, cada una con el mismo estilo y una marca **no citadas**, su título y su sitio (o el nombre de archivo del documento y su carpeta).
- Cuando la respuesta no cita ninguna y el agente leyó tres o más, la línea dice **Se leyeron 9 páginas · ninguna citada** (**páginas y documentos** o **documentos** cuando leyó de esos) y se abre con las tarjetas.
- Cada dirección o ruta cuenta una sola vez, sin importar cuántas veces se leyó. Un documento cuenta como citado cuando la respuesta nombra su ruta o su nombre de archivo. Una lectura que falló no cuenta.
- Un turno que no leyó nada no muestra nada nuevo, y esto aparece solo bajo la última respuesta del turno.

- **Copiar mensaje** (bajo la respuesta) la copia tal como la escribió el agente, con su lista de fuentes; al leerla en voz alta se omiten los números y la lista.
- El icono de un sitio proviene del propio sitio la primera vez que se muestra y se conserva; un sitio sin icono muestra su primera letra.

## Leer páginas completas o solo las partes que responden una pregunta

Cuando los fragmentos no bastan, un agente lee la página. Puede leerla entera: una página larga llega en partes de unas 3.000 palabras, y el agente pide la siguiente cuando la necesita. O le hace una pregunta a la página y recibe solo las partes que la responden, que es mucho más corto.

- Con Naget Search activado y su clave añadida, Naget Search elige las frases de la página que responden la pregunta. El paso indica cuántas palabras de la página se conservaron. A diferencia de las frases que responden una búsqueda, esto sí necesita la clave.
- Si no, la app elige los párrafos que comparten más palabras con la pregunta, y le dice al agente que lea la página completa si no contienen la respuesta.

Los PDF también se leen como texto. Solo se pueden leer así las páginas web públicas: las direcciones de esta computadora o de su red no se pueden leer (el [navegador](/guide/web#the-browser-agents-use) puede abrirlas una vez que lo permitas). Una página se descarga una sola vez y se conserva durante 10 minutos, así que su siguiente parte llega de inmediato.

En la conversación, una lectura aparece como “Leer” y el título de la página, con la pregunta que se le hizo en pantallas más anchas. Haz clic en ella para ver la dirección, qué parte fue (“parte 1 de 3”) o “las partes que responden” la pregunta, y el texto que recibió el agente.

## El navegador que usan los agentes

Algunos sitios necesitan clics, formularios, inicios de sesión o scripts, que una lectura simple no puede atravesar. Para esos casos, los agentes tienen un navegador aparte del tuyo: no tiene ninguna de las sesiones iniciadas del Chrome, Edge, Firefox o Safari que usas. Puedes verlo en vivo y tomar el control en cualquier momento. Cuál es depende de dónde se ejecute la app:

- **En la app de escritorio** (Mac, Windows, Linux) es el navegador propio de la app, basado en Chromium (el navegador de código abierto en el que se basa Chrome) y que se ejecuta dentro de la app.
  - No hace falta instalar nada, y la app lo elige a menos que escojas otro (consulta [Chromium](/guide/web#chromium)).
  - Sus páginas se dibujan rápido en la ventana de la app, haces clic en una para usarla, y sigue funcionando con la ventana cerrada.
- **En cualquier otro lugar** (la app en Docker o en un servidor, y un teléfono o cualquier página web que la esté viendo) es un Chromium real que la app inicia en la computadora donde se ejecuta, y que ves como una imagen en vivo.

Se pueden agrupar acciones del navegador en un paso y obtener un esquema de la página al final. Las protecciones para sitios con sesión iniciada se aplican a cada acción.

Con el navegador activado, cada agente puede:

- abrir una página, en la pestaña en la que está o en una nueva, con los scripts de la página en ejecución;
- ver la página como un esquema: su texto, con enlaces, botones y campos numerados;
- hacer clic, doble clic, señalar, escribir en un campo (reemplazando lo que contiene, o añadiendo, y pulsando Enter), elegir de una lista, desplazarse, pulsar teclas, volver atrás y esperar: hasta 10 pasos a la vez, deteniéndose antes si la página cambia;
- iniciar sesión con un inicio de sesión que guardaste en la bóveda: escribe la contraseña (u otra clave) en la página por su nombre, sin verla, y solo en una página de los hosts que permitiste para ella (consulta [Guardar claves en la bóveda](/guide/connections#keep-keys-in-the-vault));
- mirar una captura de pantalla con los números dibujados, cuando su modelo ve imágenes y las capturas están activadas;
- buscar texto en la página, leer su texto por partes, o hacer que el modelo auxiliar responda una pregunta a partir de una página larga (consulta [Agentes, cuentas y modelos](/guide/agents-models));
- listar, cambiar y cerrar pestañas;
- adjuntar archivos de la carpeta de la sesión al campo de subida de una página (nada de ningún otro lugar);
- entregarte el navegador.

Algunas cosas son siempre tuyas, o esperan tu visto bueno:

- **Inicios de sesión sin un inicio de sesión guardado, comprobaciones y cualquier cosa de la que el agente no esté seguro.** A los agentes se les indica que te las pasen en lugar de intentarlas, incluidos un captcha (una comprobación de que eres una persona) y un código que te envían a ti.
  - Cuando una tarea vaya a necesitar iniciar sesión de nuevo sin ti, como una tarea programada, el agente puede pedirte el inicio de sesión en una tarjeta, para guardarlo en la bóveda.
- **Pagar y hacer pedidos.** Un agente nunca pulsa un botón que pague o haga un pedido (Pagar, Comprar ahora, Realizar pedido, Suscribirse ahora, Donar, Reservar ahora, el botón de envío de un formulario con campos de tarjeta…). Se detiene y se te pide que lo termines tú.
- **Botones que envían, publican, eliminan o transfieren, en un sitio donde el navegador tiene la sesión iniciada.** Antes de que un agente pulse uno, se te pide que lo permitas (consulta [Botones que envían, publican o eliminan](/guide/web#buttons-that-send-post-or-delete)). Puedes desactivarlo en Configuración.
- **Lo que escribes.** Los valores de contraseñas, números de tarjeta, códigos de seguridad y códigos de un solo uso nunca se muestran al agente, ni tampoco nada de lo que escribiste mientras manejabas el navegador.
  - Las partes de las direcciones que parecen contraseñas también se le ocultan.
  - Un campo que el agente rellenó desde la bóveda muestra puntos, y el agente solo sabe que se rellenó.
- **Preguntas emergentes** que hace una página (consulta [Responder las preguntas emergentes de una página](/guide/web#answer-a-pages-pop-up-questions)).

Cada sesión tiene su propio navegador. Sin perfil, empieza en blanco, sin sesión iniciada en ningún sitio, y no conserva nada al cerrarse. Con un perfil, tiene la sesión iniciada en todo lo que el perfil la tenga (consulta [Mantener las sesiones iniciadas con perfiles](/guide/web#keep-sign-ins-with-profiles)). Tu propio navegador, en la página Navegador, es otro distinto que los agentes nunca usan, a menos que les entregues una página de él (consulta [Entregar una página a un agente](/guide/web#hand-a-page-to-an-agent)).

## Ver el navegador en vivo

Mientras el navegador de una sesión está abierto, un panel se sitúa justo encima del cuadro de mensajes. Muestra:

- el título de la página (o “Página en blanco”) y, debajo, lo que está haciendo el agente (“Haciendo clic en “Iniciar sesión””, “Escribiendo en “Buscar””);
- el perfil que usa y cuántas pestañas hay abiertas;
- “Esperándote” cuando algo te espera, y “Estás al control: el agente espera” mientras lo usas.

![El panel encima del cuadro de mensajes, desplegado: la vista en vivo de la página, con el puntero del agente y el botón Tomar el control](images/web-watch.webp)

En una computadora:

- Plegado, el panel muestra a su izquierda una pequeña imagen en vivo de la página. Haz clic en ella, en el título o en la flecha (**Mostrar la vista en vivo**) para desplegar la vista en vivo; **Ocultar la vista en vivo** la pliega de nuevo.
- **Pantalla completa** muestra el navegador sobre toda la app; **Salir de pantalla completa** te devuelve.
- **Tomar el control** te permite usar el navegador tú mismo (consulta más abajo), y **Opciones del navegador** (⋯) abre su menú.

En un teléfono, toca el panel para abrir el navegador a pantalla completa; la × lo cierra.

En la app de escritorio, la vista en vivo es la propia página, dibujada por la app y actualizada tan rápido como cambia la página, así que desplazarte y escribir se siente como en cualquier navegador. En otros casos es una imagen de la página, enviada varias veces por segundo mientras miras; muestra “Conectando con el navegador…” hasta que llega la primera.

### Ver dónde señala el agente

El navegador se ejecuta fuera de la vista, así que la vista en vivo dibuja el puntero del agente por ti: una flecha grande del color de la app, con un halo suave y una etiqueta **Agente** a su lado.

- El puntero se desliza hacia la acción sin retrasarla.
- Donde hace clic, se extiende un anillo (dos en un doble clic).
- El campo en el que escribe, o la lista de la que elige, recibe un contorno por un momento.
- Un desplazamiento muestra su dirección con flechas junto al puntero, y las teclas que pulsa (Enter, Tab, Ctrl+A) aparecen junto a la etiqueta.
- El puntero se queda donde el agente actuó por última vez. En la pequeña imagen del panel plegado, aparece como una flecha pequeña.
- Mientras tú manejas, el puntero del agente desaparece de la vista en vivo: el tuyo es el único. Vuelve cuando devuelves el navegador.

Cada paso que el agente da en el navegador también aparece en la conversación, entre sus otros pasos, como una línea (“Abrió github.com”, “Hizo clic en [12] botón "Iniciar sesión"”, “Te preguntó: Inicia sesión en GitHub”) con una pequeña imagen de la página a continuación. Haz clic en la línea para ver la imagen más grande y la respuesta completa del agente. Las filas también se abren con el teclado; si hay varias acciones, muestran su número.

- En la imagen más grande, un anillo marca dónde hizo clic el paso y un contorno discontinuo el campo en el que escribió, numerado cuando el paso hizo varias cosas.
- La app conserva las imágenes de los últimos 400 pasos de cada sesión; las de las sesiones sin actividad durante un mes se eliminan.

## Tomar el control para iniciar sesión, resolver una comprobación o pagar

Cuando un agente te necesita en el navegador, te enteras en varios lugares a la vez:

- una línea en la parte superior del panel del navegador, con sus botones;
- una tarjeta en la conversación, como “Te necesita en el navegador: Inicia sesión en GitHub”, con **Mostrar** (**Abrir** en un teléfono);
- una notificación, igual que cuando una sesión necesita tu respuesta, y una entrada en la [Bandeja de entrada](/inbox) (consulta [Bandeja de entrada y notificaciones](/guide/inbox)).

En una computadora, la vista en vivo se despliega sola para un inicio de sesión, un pago o una pregunta emergente, y se pliega de nuevo cuando eso queda resuelto (a menos que la hayas abierto tú).

```mermaid
flowchart TD
  A[El agente llega a un inicio de sesión, una comprobación o un pago] --> B[Se detiene y te pregunta]
  B --> C[Pulsas Tomar el control]
  C --> D[Inicias sesión, resuelves la comprobación o pagas]
  D --> E[Pulsas Hecho]
  E --> F[El agente se entera y continúa]
  B --> G[Pulsas Ahora no o No puede]
  G --> F
```

### En una computadora

1. Pulsa **Tomar el control** en la línea (o en el panel). El panel dice “Estás al control: el agente espera”, y la vista en vivo recibe un contorno de color.
2. Usa la página como en cualquier navegador: haz clic, desplázate con la rueda, escribe.
   - Primero haz clic en la página; a partir de ahí tus teclas van a la página (los atajos propios de la app esperan), y lo que pegues entra como texto.
   - En la app de escritorio, basta con hacer clic o escribir en la página para tomar el control: el panel cambia solo a “Estás al control: el agente espera”, y mientras el agente maneja, una línea bajo la dirección dice “Haz clic en la página para usarla tú mismo”.
3. Mientras manejas, una barra sobre la página tiene **Atrás**, **Volver a cargar** y la dirección: escribe una dirección y pulsa Enter para ir allí.
4. Cuando termines, pulsa **Hecho** en la línea. La app le avisa al agente de que terminaste, con la página que muestra ahora el navegador, y el agente continúa.

### En un teléfono

1. Toca **Tomar el control**. El navegador se abre a pantalla completa, y la página se adapta a la pantalla de tu teléfono mientras manejas. La barra con **Atrás**, **Volver a cargar** y la dirección está encima.
2. Toca para hacer clic, arrastra para desplazarte. **Escribir** abre el teclado de tu teléfono; **Pegar** escribe en la página lo que copiaste (tu teléfono pide permiso una vez y el agente nunca lo ve); la fila junto a ellos tiene Tab, Enter, Esc, ⌫ y las teclas de flecha.
3. Toca **Hecho** cuando termines. La página vuelve a su tamaño habitual, y el agente continúa.

### Pagar y hacer pedidos

Cuando el agente llega a un botón que pagaría o haría un pedido, se detiene: “Se detuvo antes de pagar o hacer el pedido: Realizar pedido en shop.example.com. Eso te toca a ti.” Toma el control, revisa el pedido, paga tú mismo y luego pulsa **Hecho**. Pulsa **Ahora no** si no sigues adelante. En ambos casos, el agente se entera de cuál fue.

### Otras respuestas, y tomar el control por tu cuenta

- **No puede** le dice al agente que no pudiste hacer lo que pidió.
- Puedes tomar el control en cualquier momento, no solo cuando se te pide: pulsa **Tomar el control** en el panel. El agente espera; si intenta usar el navegador mientras tanto, se le dice que lo tienes tú y que se enterará cuando termines.
- Pulsa **Devolver** para devolver el navegador; si el agente lo estaba esperando, recibe un mensaje con la página que muestra el navegador.

Los mensajes que la app le envía al agente por ti aparecen en la conversación. Si el agente está en medio de un turno, esperan hasta que termine.

## Botones que envían, publican o eliminan

En un sitio donde el navegador tiene la sesión iniciada, un agente pregunta antes de pulsar un botón que envía, publica, comparte, responde, elimina, quita, transfiere o retira algo. Eso abarca:

- un navegador que usa un perfil (consulta [Mantener las sesiones iniciadas con perfiles](/guide/web#keep-sign-ins-with-profiles));
- una página que le entregaste a un agente (consulta [Entregar una página a un agente](/guide/web#hand-a-page-to-an-agent)).

Un navegador que empieza en blanco, sin sesión iniciada en ningún sitio, no tiene nada que proteger y no pregunta. Pagar y hacer pedidos siguen siendo solo tuyos (consulta más arriba).

El agente reconoce estos botones por sus palabras, en inglés, alemán, griego, chino, francés y español: Enviar, Publicar, Eliminar, Transferir y similares, y un simple “Confirmar” o “Sí” cuando la página trata de alguno de ellos (una ventana emergente que pregunta “¿Eliminar esta publicación?”). “Iniciar sesión”, “Siguiente”, “Guardar borrador”, “Cancelar”, un botón de búsqueda y el envío de un código a ti mismo (Reenviar código) no se detienen.

Cuando llega a uno, se detiene, termina su turno y espera. Ves “Quiere pulsar “Eliminar” en mail.example.com” en los mismos lugares que otras preguntas (la línea del panel del navegador y una tarjeta en la conversación), con **No permitir** y **Permitir**. La vista en vivo no se abre sola.

- **Permitir** le dice al agente que ya puede pulsar el botón. Deja pasar una pulsación de un botón con las mismas palabras, en ese sitio, durante los dos minutos siguientes; después el agente vuelve a preguntar.
- **No permitir** le dice al agente que no lo pulse. Sigue sin hacerlo, o te cuenta lo que no pudo hacer. La tarjeta pasa entonces a decir “Permitido” o “No permitido”.

Al principio está activado. Para desactivarlo, consulta [Preguntar antes de enviar en sitios con sesión iniciada](/guide/web#ask-before-sending-on-signed-in-sites).

## Responder las preguntas emergentes de una página

Cuando una página abre una ventana emergente (una alerta, una pregunta de sí o no, una solicitud de texto, o “¿Salir de esta página?”), aparece sobre la vista en vivo: el sitio, “dice” (o “pregunta si quieres salir”), y el mensaje. Solo tú la respondes: **OK** o **Cancelar** (con un campo de texto para una solicitud), o **Salir** o **Alojamiento**. Si la abrió un paso del agente, recibes una notificación, y el agente se entera de cómo respondiste.

## Permitir que una sesión abra un sitio de esta computadora o de tu red

Con [Keep pages off this machine and its network](/settings?s=browser&find=Keep%20pages%20off%20this%20machine%20and%20its%20network) activado (como viene al principio), las páginas no pueden acceder a esta computadora ni a otros dispositivos de su red. Cuando un agente quiere abrir una, por ejemplo un sitio web que estás creando y que se ejecuta en esta computadora (un servidor de desarrollo), antes te pregunta: “Quiere abrir localhost:3000, en esta máquina o en su red”, con **No permitir** y **Permitir en esta sesión**.

En este fork se bloquea una solicitud si no se puede completar la comprobación de permisos o si durante ella cambia el propietario de la pestaña o la política de permisos. Puedes intentar cargar la página de nuevo.

Si lo permites, el navegador de esta sesión puede abrir esa dirección desde ese momento, y al agente se le indica que vuelva a abrirla.

Una dirección de esta computadora o de su red que escribes tú mismo mientras manejas el navegador se permite para la sesión de la misma forma. **Sitios de esta sesión**, en el menú del navegador, muestra lo que permitiste en “Permitido en esta máquina o en su red”; la × junto a cada uno lo quita. Hydor nunca se puede abrir desde el navegador.

## El menú del navegador

**Opciones del navegador** (⋯) en el panel abre un menú:

- **Pestañas**, cuando hay más de una abierta: elige una para mostrarla. Cuando una página abre un enlace en una pestaña nueva, el agente continúa allí.
- **Guardado en la carpeta de la sesión**: los últimos archivos que descargó el navegador; elige uno para abrirlo.
- **Perfil (cambiar de perfil reinicia el navegador)**: **Nuevo, sin inicios de sesión**, o uno de tus perfiles. Aparece cuando ya has creado un perfil. Al elegir otro, el navegador se cierra y se abre con el nuevo perfil la próxima vez que se use.
- **Sitios de esta sesión**: sitios que el navegador de esta sesión solo puede visitar (**Solo estos sitios**; si está vacío, cualquier sitio) y sitios que nunca visita (**Nunca estos sitios**), uno por línea. Se suman a las listas de Configuración → Navegador. Pulsa **Guardar** para conservarlos.
- **Cerrar el navegador**.

## Abrir el navegador tú mismo

Puedes abrir el navegador de una sesión antes de que lo haga el agente, por ejemplo para iniciar sesión en un sitio antes de pedirle que trabaje allí. Abre el menú de la sesión (⋯) → **Más** → **Abrir un navegador**. El panel aparece encima del cuadro de mensaje: pulsa **Tomar el control** y úsalo. Cuando el navegador ya está abierto, esa misma opción dice **Mostrar el navegador**.

Si el navegador está desactivado en Configuración, se te avisa. Para un navegador propio, no ligado a una sesión, consulta [Tu propio navegador](/guide/web#your-own-browser).

## Descargas y subidas

Los archivos que descarga una página se guardan en la carpeta de la sesión, dentro de una carpeta llamada downloads, y al agente se le indica dónde quedaron. El menú del navegador muestra los últimos en **Guardado en la carpeta de la sesión**.

Un agente solo puede adjuntar archivos al campo de subida de una página desde la carpeta de la sesión. Para que suba otro archivo, copia primero ese archivo en esa carpeta (consulta [Archivos, Git, Terminal y vista previa](/guide/files-git)).

## Cuándo se cierra el navegador

El navegador de una sesión se cierra solo:

- cuando nadie lo ha usado ni mirado durante 15 minutos, o durante dos horas mientras espera por ti o tú lo estás manejando;
- cinco minutos después de que su agente termine un turno sin volver a usarlo, salvo que espere por ti, tú lo estés manejando o lo estés mirando;
- cuando se cierra su última pestaña;
- cuando el agente de la sesión deja de ejecutarse, o se elimina la sesión;
- cuando eliges otro perfil para él, o eliminas el perfil que usa.

Todo lo que quedaba esperándote termina con él. El agente abre el navegador de nuevo cuando lo necesite otra vez.

En la app de escritorio, el navegador de un agente no necesita la ventana de la app: sigue funcionando mientras la ventana está cerrada u oculta, siempre que la app esté en ejecución (queda en la barra de menús, el área de notificaciones o la bandeja del sistema). Abre la ventana y verás sus páginas para observarlas.

## Tu propio navegador

La versión preliminar de Tauri ya abre tu propio navegador con su servidor. La página en directo corresponde a la pestaña que eliges; buscar palabras y cambiar el tamaño de un panel solo afecta a esa pestaña. Sigue siendo una versión preliminar: las claves de acceso físicas, las extensiones y las herramientas del navegador de escritorio aún se están completando antes de instalarla.

La página **Navegador** es un navegador propio dentro de la app de escritorio (Mac, Windows, Linux), junto al que usan los agentes: abre **Navegador** en la barra de iconos, o ve a [Navegador](/browser). Forma parte solo de la app de escritorio: la app web en un navegador y un teléfono no tienen el botón **Navegador**, y la dirección [Navegador](/browser) allí lo indica. Los navegadores de los agentes funcionan en todas partes, y puedes verlos en sus sesiones.

![La página Navegador: la barra y su cuadro de direcciones, la columna de pestañas con un grupo de pestañas y una página](images/web-browser.webp)

La página tiene tres partes:

- **Una barra en la parte superior**, con un cuadro que busca, abre, y pregunta a un agente o le indica qué hacer con la página.
- **Una columna con tus pestañas** a la izquierda, con los sitios que fijaste y los agentes que están trabajando.
- **Una columna a la derecha**, tan ancha como la arrastres, para preguntar a un agente sobre la página o indicarle qué hacer en ella, para la conversación de un agente y para el historial, las descargas, los marcadores, las extensiones y la configuración.

Qué incluye:

- Atrás, adelante y volver a cargar, marcadores, historial, extensiones de Chrome, buscar en la página, zoom, impresión y descargas.
- Un bloqueador de anuncios y rastreadores (con un escudo en la barra de direcciones) que también oculta los avisos de cookies.
- [Pestañas privadas](/guide/web#private-tabs) que olvidan todo cuando las cierras.
- [Traducción de una página](/guide/web#translate-a-page) a tu idioma, [vista de lectura](/guide/web#reader-view) para artículos y [páginas oscuras](/guide/web#dark-pages).
- [Capturas de pantalla y guardar una página como PDF](/guide/web#screenshots-and-pdfs).
- [Tus chats en ChatGPT, Claude y Gemini conservados y tus notas incorporadas a ellos](/guide/web#ai-chat-sites), y sitios que no pueden reproducir sonido por sí solos.
- [Dos páginas lado a lado](/guide/web#split-view), [pestañas que no has mirado puestas en reposo](/guide/web#sleeping-tabs) para ahorrar memoria, y [una pregunta sobre varias pestañas](/guide/web#ask-about-several-tabs).

Cómo se comporta:

- Al apuntar a un enlace, se muestra a dónde lleva en un cuadro pequeño en la esquina inferior izquierda de la página (en la inferior derecha mientras el ratón está ahí), como en Chrome.
- Sus pestañas son páginas reales dentro de la ventana de la app, con la velocidad y las teclas de cualquier navegador, y se conectan directamente a los sitios, como en cualquier navegador.
- Un menú o diálogo de la app que se abre sobre la página la quita por un momento (se muestra una imagen de ella hasta que se cierra).
- Conserva tus inicios de sesión entre visitas, en un perfil propio que ningún agente puede elegir.
- Se abre de nuevo con las pestañas que tenías (hasta 30; las pestañas en blanco y las privadas se omiten). Con [Suspender pestañas sin usar](/guide/web#sleeping-tabs) activado, solo se carga la que estaba al frente, y las demás vuelven suspendidas.
- Versión original de Electron: Cuando inicias sesión en Hydor en esta computadora, la app de escritorio empieza a cargar en segundo plano la página de inicio que elegiste, sin cambiar de pantalla. Solo lo hace si no hay pestañas que restaurar o si la página de inicio era la pestaña activa y las demás pestañas guardadas, si las hay, se restauran suspendidas. Cuando abres **Navegador**, Hydor usa esa misma página. En los demás casos, espera a que abras **Navegador** para restaurar tus pestañas como de costumbre.
- Tus pestañas también pueden abrir direcciones de esta computadora y de su red (por ejemplo, un sitio web que estás creando).
- Si el navegador no puede iniciarse, la página explica por qué, con **Reintentar** y **Configuración del navegador**, que abre [Configuración → Navegador](/settings?s=browser).

### La barra y el cuadro

**Nueva pestaña** está en la parte superior de la columna de pestañas. **Ocultar pestañas** (Ctrl+B) pliega la columna y **Mostrar pestañas** la vuelve a abrir. **Buscar en Hydor** está en el extremo derecho de la barra. En una ventana estrecha, pulsa **Más acciones** en la barra de direcciones para ver las herramientas de la página.

- **Atrás**, **Adelante**, **Volver a cargar** e **Inicio** están a la izquierda del cuadro. Mientras una página se carga, Volver a cargar pasa a ser **Detener**. **Inicio** abre tu página de inicio en la pestaña actual, como **Nueva pestaña** lo hace en una nueva.
- En la barra de direcciones, **Adelante** abre una dirección o busca palabras. Con **Búsqueda** puedes buscar incluso una dirección. En un sitio web, elige **Preguntar** para hacer una pregunta sobre la página o **Delegar** para que un agente trabaje en su propia pestaña. Escribe tu petición y pulsa Intro. El selector vuelve a **Adelante**.
  - En reposo muestra la dirección de la página como su sitio, con el resto de la dirección en un color más pálido, y el recordatorio **Ctrl+L**. Haz clic en él, o pulsa Ctrl+L, y muestra la dirección completa para cambiarla. Lo que escribes ahí se conserva mientras estás en otra app; un clic en la página vuelve a poner la dirección.
  - Escribe una dirección, con o sin https:// (`example.com`, `localhost:3000`, `192.168.1.5`, una dirección `file://`), y pulsa Intro para abrirla.
  - Cualquier otra cosa que escribas se busca con tu buscador (Google al principio; consulta [Configuración del navegador](/guide/web#browser-settings)). Un atajo como `yt` y un espacio antes de tus palabras busca en ese sitio (consulta [Sugerencias](/guide/web#suggestions)).
  - **Alt+Intro**, o Ctrl+Intro (⌘+Intro en Mac), la abre en una pestaña nueva (privada, si estás en una pestaña privada). Lo que ofrece mientras escribes está en [Sugerencias](/guide/web#suggestions).
- **Dentro del cuadro**, el candado está a la izquierda (en una pestaña privada aparece antes una etiqueta morada **Privado**: consulta [Pestañas privadas](/guide/web#private-tabs)). A la derecha hay:
  - un escudo que cuenta los anuncios y rastreadores bloqueados en una página web (consulta [Bloquear anuncios y rastreadores](/guide/web#block-ads-and-trackers));
  - un botón que traduce la página cuando está en un idioma distinto del tuyo (consulta [Traducir una página](/guide/web#translate-a-page));
  - un botón de libro para la vista de lectura cuando la página tiene un artículo, con **Aa** a su lado mientras está activada (consulta [Vista de lectura](/guide/web#reader-view));
  - como máximo dos etiquetas sobre la página; si hay más, se muestran en el cuadro del candado: **Palabras más sencillas** y su nivel mientras está activado (consulta [Palabras más sencillas](/guide/web#simpler-words)); **Artículo** en un artículo científico (consulta [Modo artículo](/guide/web#paper-mode)); el precio de un producto cuyo precio cambió, que vigilas, o que una comprobación encontró más barato en otro sitio (consulta [Historial de precios y alertas](/guide/web#price-history-and-alerts));
  - la estrella.
- **La estrella** al final del cuadro guarda la página como marcador en la barra de marcadores; si está rellena, la página está marcada, y al pulsarla de nuevo se quita el marcador. Los sitios de la barra aparecen como mosaicos en la parte superior de la columna de pestañas.
- **Guardar** conserva una copia legible de la página en un proyecto, tal como la muestra la vista de lectura: el texto del artículo con sus imágenes y videos, sin los menús, anuncios, comentarios ni scripts del sitio.
  - Una nota dice “Guardado en” y el nombre del proyecto (“Guardado en los archivos de Tesis”), con **Abrir**: la copia es una página web entre los archivos del proyecto, en su pestaña **Archivos** (consulta [Archivos](/guide/projects#files)).
  - La **▾** junto a Guardar (**Elige un proyecto donde guardar**) muestra los lugares donde puede ir: **Sin proyecto** y cada uno de tus proyectos. Un proyecto cuya carpeta tiene carpetas también permite elegir una dentro (**Elegir una carpeta dentro**), y el archivo de la copia, una página .html, va allí.
  - El lugar que usa Guardar está marcado en ese menú: el que elegiste la última vez en esta computadora (**Sin proyecto** al principio).
  - Sin proyecto, la nota dice “Guardado. Elige un proyecto junto a Guardar para conservar copias en sus archivos.”: la copia queda sin proyecto, y el cuadro de búsqueda (Ctrl+K) la encuentra.
  - Tus listas (marcadores, páginas para leer más tarde, descargas, historial y destacados) son paneles de esta página, en el **Menú** (⋯) (consulta [La columna junto a la página](/guide/web#the-column-beside-the-page)).
- **Preguntar** abre la columna junto a la página, donde preguntas a un agente sobre ella o eliges **Hacer** para que un agente trabaje en ella (consulta [Preguntar junto a la página](/guide/web#ask-beside-the-page)); aparece iluminado mientras esa columna está visible.
- **Extensiones**: a continuación están los botones de las extensiones que fijaste, luego **Extensiones** (la pieza de rompecabezas), que muestra todas las extensiones activadas, y después, cuando la pestaña abierta es una página de una extensión en la Chrome Web Store, **Añadir a Hydor** (consulta [Extensiones de Chrome](/guide/web#chrome-extensions)).
- **Menú** (⋯) contiene, de arriba abajo:
  - **Nueva pestaña privada** (consulta [Pestañas privadas](/guide/web#private-tabs)).
  - Lo que haces con la página:
    - **Buscar en la página**, **Traducir página…** (**Mostrar original** mientras la página está traducida; consulta [Traducir una página](/guide/web#translate-a-page)), **Vista de lectura** y **Páginas oscuras** (marcadas mientras están activadas; consulta [Vista de lectura](/guide/web#reader-view) y [Páginas oscuras](/guide/web#dark-pages)), y **Zoom**, con − y + y el zoom en porcentaje entre ellos (consulta [Zoom, impresión y pantalla completa](/guide/web#zoom-print-and-full-screen)).
    - El menú permanece abierto mientras pulsas − y + del zoom.
  - **Imprimir…** y **Captura de pantalla o PDF**, que muestra **Captura de pantalla de lo que ves**, **Captura de pantalla de toda la página** y **Guardar como PDF…** en lugar del menú (**Captura de pantalla o PDF** en su parte superior vuelve atrás; consulta [Capturas de pantalla y PDF](/guide/web#screenshots-and-pdfs)).
  - Tus listas: **Historial**, **Descargas**, **Marcadores**, **Leer más tarde** (con cuántas páginas esperan; consulta [Leer más tarde](/guide/web#read-later)), **Vigilancias** (con cuántas están activas; consulta [Avísame cuando…](/guide/web#tell-me-when)) y **Destacados** (con cuántos tiene la página).
  - Al final, el navegador en sí: **Extensiones**, **Permisos de sitios**, **Configuración** y **Atajos de teclado**. Las listas y estas opciones se abren en la columna a la derecha de la página (consulta [La columna junto a la página](/guide/web#the-column-beside-the-page)).
  - En una pestaña privada, **Preguntar** aparece en gris: los agentes nunca reciben una pestaña privada.

Un enlace a `/browser?url=https://example.com` abre la página Navegador con esa dirección en una pestaña nueva, y [/browser?private=1](/browser?private=1) abre una pestaña privada nueva (añade `&url=https://example.com` para abrir esa dirección en ella).

### Sugerencias

Mientras escribes en la barra de direcciones, aparece debajo una lista que ofrece lo siguiente, con las palabras que escribiste en negrita:

![La barra de direcciones con una lista de sugerencias: pestañas abiertas, marcadores, historial y una fila que consulta a un agente](images/web-suggestions.webp)

- **Tus pestañas abiertas** («Cambiar a la pestaña»): elige una para ir a ella en lugar de abrir la página otra vez. Tus pestañas privadas están entre ellas mientras estén abiertas, y después no se guarda nada sobre ellas.
- **Tus marcadores y las páginas de tu historial** que coinciden con las palabras en sus títulos y direcciones, primero las que visitas con frecuencia y las más recientes (las direcciones que escribiste tú mismo cuentan más, y un marcador cuenta como veinte visitas).
  - Cuando hay marcadores que coinciden con las palabras que escribiste, al menos dos de ellos siempre están entre las páginas ofrecidas, en lugar de las últimas páginas de tu historial, de modo que un historial grande, como el importado de otro navegador, nunca los oculte.
- **Páginas sobre lo que escribiste**, con [Búsqueda por significado](/settings?s=memory&find=Search%20by%20meaning) activada: marcadores y páginas de tu historial que tratan de ello aunque sus títulos y direcciones no contengan sus palabras, después de los que sí las contienen (se muestran sin palabras en negrita).
  - El modelo que las encuentra se ejecuta en esta computadora, a partir de un vector hecho del título y la dirección de cada página (sin su cadena de consulta) y guardado en la base de datos de la app aparte de todo lo demás; desaparece cuando desaparece la página.
- **Páginas que lees**, con [Recordar lo que dicen las páginas](/guide/web#remember-what-pages-say) activado: hasta dos páginas cuyas palabras contienen lo que escribiste, aunque sus títulos y direcciones no lo contengan. Cada una muestra el título y la dirección de la página, debajo la línea de la página que coincidió con tus palabras en negrita, y cuándo la leíste («La leíste hace 3 d»).
- **La búsqueda de un atajo**: cuando lo que escribiste empieza con uno de tus atajos de búsqueda y un espacio (`yt lofi`), primero de todo una fila que busca en ese sitio las palabras que siguen («Buscar “lofi” en YouTube»), lo que hace **Enter** (consulta [Configuración del navegador](/guide/web#browser-settings)).
- **Lo que escribiste**, como una búsqueda («Buscar en Google») o, cuando parece una dirección, como esa dirección. Con un atajo delante, esta fila sigue buscando todas tus palabras con tu motor de búsqueda.
- **Las sugerencias del propio motor de búsqueda**, cuando [Sugerencias de búsqueda](/guide/web#browser-settings) está activado.
- **Preguntar sobre esta página: “…”**, debajo de esas, cuando la pestaña abierta es una página web (y no una pestaña privada, a la que los agentes nunca tienen acceso).
  - Abre **Preguntar** junto a la página con lo que escribiste como pregunta. Mientras **Hacer** está elegido en Preguntar, la fila dice **Hazlo en esta página: “…”** y le da a un agente lo que escribiste para que lo haga allí (consulta [Hacer algo en la página](/guide/web#do-it-on-the-page)).
- **Preguntar a un agente: “…”**, al final: empieza una sesión con lo que escribiste como primer mensaje, con el agente y el modelo que usó por última vez la página de inicio, y te lleva a ella.

Cómo se comporta la lista:

- Con **Dejar fuera los sitios bloqueados de las sugerencias de la barra de direcciones** activado (consulta [Resultados de búsqueda limpios](/guide/web#clean-search-results)), no se ofrecen las páginas de tu historial de tus sitios de **Nunca mostrar**; tus marcadores y pestañas abiertas sí se siguen ofreciendo.
- Muestra tantas como caben en la pantalla, con al menos dos de tus páginas y dos sugerencias del motor entre ellas cuando hay tantas. Cuando hay que recortarla para que quepa en una ventana baja, las páginas de tu historial se quitan antes que tus marcadores y pestañas abiertas.
- Las teclas de flecha se mueven por ella y **Enter** abre la marcada (lo que escribiste, cuando no hay ninguna); **Alt+Enter**, o Ctrl+Enter (⌘+Enter en una Mac), la abre en una pestaña nueva (una privada, cuando estás en una pestaña privada).
- La barra de direcciones también completa en el mismo lugar: cuando algo que visitaste empieza con lo que escribiste, el resto aparece seleccionado después del cursor (se encuentra por las palabras que escribiste, nunca por significado), y **Tab** o **→** lo acepta. Si borras lo que escribiste, se desactiva la compleción.
- **Shift+Delete** sobre una sugerencia del historial olvida esa página, y **Esc** cierra la lista.

### La columna de pestañas

La columna a la izquierda de la página enumera, desde arriba (**Ocultar pestañas**, o Ctrl+B, la pliega):

![La columna de pestañas: sitios fijados, un agente trabajando, un grupo de pestañas, otras pestañas y Leer más tarde](images/web-tabs.webp)

- **Sitios fijados**: los elementos de tu barra de marcadores como mosaicos, cinco por fila y dos filas como máximo (un mosaico **…** enumera el resto).
  - Haz clic en uno para abrirlo en la pestaña abierta; Ctrl+clic (⌘+clic en una Mac) o un clic con el botón central lo abre en una pestaña nueva. Una carpeta abre una lista de lo que contiene.
  - Haz clic derecho en un mosaico para ver **Abrir**, **Abrir en una pestaña nueva**, **Editar** (**Cambiar nombre** para una carpeta) y **Eliminar**.
  - Si no hay nada en la barra de marcadores, no hay mosaicos; la estrella pone allí la página (consulta [Marcadores](/guide/web#bookmarks)).
- **Agentes trabajando**, mientras un agente tiene un navegador abierto: una fila para cada uno, con su icono y un punto (azul mientras trabaja, ámbar cuando te espera o cuando lo manejas tú), el título de la sesión y lo que está haciendo. Haz clic en una para verlo (consulta [Agentes trabajando](/guide/web#agents-at-work)). Su flecha pliega la lista.
- **Privado**, mientras tienes pestañas privadas abiertas: una sección morada con una máscara y cuántas hay, y una fila para cada pestaña privada (una fila tintada, con una máscara pequeña en su icono).
  - Haz clic en su etiqueta para plegar la sección; **Cerrar pestañas privadas** (×, cuando apuntas a la etiqueta) las cierra todas, y **Nueva pestaña privada** al final abre otra (consulta [Pestañas privadas](/guide/web#private-tabs)).
  - Las pestañas privadas no están en ningún grupo y no se pueden arrastrar a uno.
- **Pestañas**: una fila para cada pestaña, con su icono, título, **⋯** y **×** (en la pestaña abierta y en la que apuntas).
  - Un título demasiado largo para la columna se desvanece al final y se desplaza para mostrar el resto mientras apuntas a su fila.
  - La pestaña abierta es la fila marcada; haz clic en una fila para mostrar esa pestaña, y un clic con el botón central la cierra.
  - La fila de una [pestaña suspendida](/guide/web#sleeping-tabs) aparece atenuada, con una lunita, y las filas de las dos pestañas en [vista dividida](/guide/web#split-view) tienen una marca de dos paneles.
  - Ctrl+clic (⌘+clic en una Mac) o Shift+clic elige filas para [preguntar sobre varias pestañas](/guide/web#ask-about-several-tabs). Haz clic derecho en una fila, o pulsa su **⋯**, para ver el menú de la pestaña (consulta [Grupos de pestañas y el menú de pestaña](/guide/web#tab-groups-and-the-tab-menu)).
  - Las pestañas que pones en un grupo quedan bajo el encabezado del grupo, y el botón de destellos al final de la etiqueta **Pestañas** agrupa tus pestañas con IA.
  - Una pestaña que reproduce sonido muestra un altavoz: haz clic en él para silenciar la pestaña, y otra vez para volver a oírla. Una pestaña silenciada conserva su altavoz.
  - **Nueva pestaña** abre tu página de inicio. Pulsa **+** junto al nombre de un grupo para abrir una pestaña en él. Al cerrar la última pestaña queda una en blanco.
- **Leer más tarde**, bajo las pestañas: las páginas que dejaste aparte (consulta [Leer más tarde](/guide/web#read-later)), las más recientes primero, cada una con su icono y título, y el número de las que esperan.
  - Está plegada mientras no espera nada; su flecha la abre. Haz clic en una fila para abrir esa página en una pestaña nueva.
  - Apunta a una fila para ver **Marcar como leída** (sale de la lista) y **Quitar**.
  - **Mostrar leídas** al final recupera las páginas que ya leíste (**Ocultar leídas** las vuelve a guardar).

### Grupos de pestañas y el menú de pestaña

Haz clic derecho en una pestaña (o pulsa **⋯** en una fila a la que apuntas, o la tecla de menú en una fila con el foco) para ver su menú:

![El menú de pestaña abierto sobre una pestaña: Cerrar pestaña, Duplicar, Volver a cargar, Copiar dirección, Marcador, Abrir en vista dividida y Añadir al grupo](images/web-tab-menu.webp)

- **Cerrar pestaña**, **Cerrar otras pestañas** y **Cerrar pestañas de abajo** (las pestañas bajo ella en la columna, tal como están enumeradas). Tu navegador siempre mantiene una pestaña abierta.
- **Duplicar** abre la misma dirección en una pestaña nueva junto a ella, en el mismo grupo, y la muestra (la copia de una pestaña privada es privada). **Volver a cargar** vuelve a cargar esa pestaña, no solo la que tienes abierta.
- **Copiar dirección**, **Copiar como enlace Markdown**, que copia un enlace a la página en Markdown, con su título como texto, para un documento o un mensaje (una nota dice «Se copió un enlace Markdown»), y **Marcador** (**Quitar el marcador** cuando ya está en los marcadores), que pone la página en la barra de marcadores.
- **Suspender** (**Reactivar** para una pestaña suspendida: consulta [Pestañas suspendidas](/guide/web#sleeping-tabs)).
- **Abrir en vista dividida** (**Cerrar vista dividida** para una pestaña que está en ella: consulta [Vista dividida](/guide/web#split-view)).
- **Preguntar sobre estas pestañas**, mientras hayas elegido más de una (consulta [Preguntar sobre varias pestañas](/guide/web#ask-about-several-tabs)).
- **Añadir al grupo**, que enumera tus grupos (aquel en el que está la pestaña aparece marcado) y **Nuevo grupo…**, que hace un grupo con la pestaña y abre su nombre para que lo escribas; y **Quitar del grupo**. El menú de una pestaña privada no tiene ninguna de las dos: las pestañas privadas no se pueden agrupar.

Un grupo reúne pestañas que van juntas. Tiene un nombre, uno de siete colores (gris, azul, verde, ámbar, naranja, rojo o morado) y está abierto o plegado.

- En la columna es un encabezado con su color, su nombre («Grupo sin nombre» hasta que le das uno) y cuántas pestañas tiene; sus pestañas quedan debajo con una línea de su color a un lado, y las pestañas que no están en ningún grupo van después de los grupos.
- Haz clic en el encabezado para plegar el grupo o abrirlo de nuevo; un grupo plegado oculta sus pestañas, excepto la que tienes abierta.
- Haz doble clic en el nombre (o pulsa F2) para cambiarlo.
- Arrastra una pestaña a un grupo para meterla en él, y a las pestañas sin grupo para sacarla.

Haz clic derecho en el encabezado, o pulsa su **⋯**, para ver el menú del grupo:

- **Cambiar nombre** y **Color**.
- **Nueva pestaña en el grupo** abre tu página de inicio en una pestaña nueva dentro de él.
- **Preguntar sobre este grupo** hace una pregunta sobre las páginas del grupo (consulta [Preguntar sobre varias pestañas](/guide/web#ask-about-several-tabs)).
- **Desagrupar** deshace el grupo y deja sus pestañas donde están.
- **Cerrar grupo** cierra el grupo y todas sus pestañas.

Un grupo sin ninguna pestaña desaparece. Los grupos se guardan con tus pestañas, así que vuelven con ellas cuando el navegador se abre de nuevo. En un teléfono las pestañas son una lista en la barra, sin grupos.

### Agrupar mis pestañas con IA

Cuando tienes muchas pestañas abiertas, el botón de destellos al final de la etiqueta **Pestañas** (**Agrupar mis pestañas con IA**; aparece cuando apuntas a la etiqueta) ordena las pestañas que no están en ningún grupo según para qué sirven. Necesita al menos tres; las pestañas que ya están en un grupo se quedan donde están, y las pestañas privadas se dejan fuera: nunca se cuentan, nunca se agrupan y nunca se envían a ninguna parte.

**Qué se envía y a qué modelo.**

- Solo cuando pulsas el botón, el título y la dirección de cada una de esas pestañas (hasta 60) van al modelo auxiliar de la app, el que escribe los títulos de las sesiones y las notas de memoria ([Configuración → Agentes → Modelos → Modelo auxiliar](/settings?s=models&find=Helper%20model)).
- En Automático, ese es Claude Haiku mediante Claude Code, o si no Codex, ambos en línea, siempre que hayas iniciado sesión en ellos, o si no uno de tus modelos Custom; un modelo propio en esta computadora los mantiene aquí.
- Una dirección va sin nada después de un **?** o un **#**, y la dirección de un archivo, solo con su nombre.
- El texto y las imágenes de las páginas nunca se envían, y no se envía nada en ningún otro momento. Si un título es privado, no lo pulses (o pon un modelo en esta computadora como auxiliar).

El modelo responde con grupos de pestañas, cada uno con un nombre corto y un color, y la app los crea de inmediato. Un mensaje dice cuántos grupos creó, con **Deshacer**, que deja los grupos como estaban. Si ninguna pestaña va con otra, lo dice y no cambia nada. Los agentes nunca ven tus pestañas, y la app no les permite usar esto.

### La columna junto a la página

A la derecha de la página hay una columna, que solo se muestra cuando hay algo en ella, con una de estas cosas a la vez:

- **Preguntar** sobre la página, o pedir a un agente que haga algo en ella (consulta [Preguntar junto a la página](/guide/web#ask-beside-the-page));
- la conversación de un agente, mientras miras su pestaña (consulta [Agentes trabajando](/guide/web#agents-at-work));
- el panel de **Historial**, **Descargas**, **Marcadores**, **Leer más tarde**, **Vigilancias**, **Importar marcadores e historial**, **Destacados**, **Extensiones**, **Permisos de sitios**, **Configuración**, **Atajos de teclado** o las estadísticas del **Bloqueador de anuncios**;
- **Artículo** (consulta [Modo artículo](/guide/web#paper-mode)), **Comprobar afirmaciones** (consulta [Comprobar afirmaciones](/guide/web#check-claims)), **Descargar todo** (consulta [Descargar todo](/guide/web#download-everything)), **Cambiar este sitio** (consulta [Cambiar este sitio](/guide/web#change-this-site)), o **Chats de IA** y **Añadir lo que Hydor sabe** (consulta [Sitios de chat de IA](/guide/web#ai-chat-sites)).

Cada una tiene una **×** para cerrarla, y elegir otra la reemplaza. No se superpone nada a la página: se estrecha para dejar espacio, y vuelve a ensancharse cuando la columna se cierra.

Las direcciones [Historial](/browser?panel=history), [Descargas](/browser?panel=downloads), [Marcadores](/browser?panel=bookmarks), [Leer más tarde](/browser?panel=later), [Vigilancias](/browser?panel=watches), [Importar marcadores e historial](/browser?panel=import), [Destacados](/browser?panel=highlights), [Extensiones](/browser?panel=extensions), [Permisos de sitios](/browser?panel=permissions), [Configuración](/browser?panel=settings), [Atajos de teclado](/browser?panel=shortcuts), [Bloqueador de anuncios](/browser?panel=adblock), [Chats de IA](/browser?panel=chats), [Comprobar afirmaciones](/browser?panel=claims) y [Descargar todo](/browser?panel=grab) (para la pestaña de delante) abren la página del Navegador con ese panel.

Arrastra el borde izquierdo de la columna para hacerla más ancha o más estrecha (o enfoca el borde y pulsa **←** o **→**); un doble clic recupera su ancho habitual, 400 px.

- Es un solo ancho para todo lo que muestra la columna, guardado en este dispositivo, nunca menor de 340 px, y siempre deja a la página al menos 360 px.
- En una ventana estrecha las pestañas son una lista en la barra, y la columna es una hoja sobre la página, con un ancho propio.

### Preguntar junto a la página

**Preguntar** en la barra (o **Ask about this page: “…”** en la lista del cuadro, o **Ask an agent about** en el menú del clic derecho) abre la columna de la pestaña en la que estás. En su parte superior hay un interruptor, **Preguntar** o **Hacer**; el que elijas se conserva en este dispositivo.

![Preguntar junto a la página: el interruptor de arriba, las preguntas rápidas, el cuadro y el agente que responde](images/web-ask.webp)

Con **Preguntar**, escribe lo que quieres saber, o pulsa **Resumir**, **Puntos clave** o **Explícalo de forma sencilla**, y luego **Preguntar** (**Ctrl+Enter**, ⌘+Enter en una Mac).

- La línea bajo el cuadro indica qué agente y qué modelo responden: los que usó por última vez la página de inicio.
- Una nueva sesión empieza con una copia de la página tal como está ahora (consulta [Preguntar sobre esta página](/guide/web#ask-about-this-page)), y su conversación llena la columna, así que puedes seguir preguntando allí.
- Su nota termina así: «Elige Hacer para que un agente trabaje en la página».

Con **Hacer**, escribe lo que un agente debe hacer en esta página («rellena el formulario con mis datos») y pulsa **Hazlo** (**Ctrl+Enter**, ⌘+Enter en una Mac).

- La línea del agente bajo el cuadro es un botón que elige entre **Claude Code** y **Custom** (los únicos dos que se pueden limitar a una sola pestaña; el que tuvo la página de inicio por última vez, Claude Code al principio, o Custom cuando no has iniciado sesión en Claude Code, que entonces muestra **Sin configurar**), con el modelo que la página de inicio tuvo por última vez para él.
- La nota dice qué recibe el agente: una pestaña propia, con tus inicios de sesión en este sitio y solo el navegador, y pregunta antes de enviar, publicar, eliminar o pagar (consulta [Hacerlo en la página](/guide/web#do-it-on-the-page)).
- Una vez que empieza, la pestaña del agente aparece en lugar de la página y su conversación llena la columna, como en [Agentes trabajando](/guide/web#agents-at-work).

En ambos casos, lo que envías aparece encima del cuadro:

- Las palabras que seleccionaste en la página y enviaste con **Ask an agent about** van con tu solicitud (hasta 4.000 caracteres).
- Una imagen enviada con **Preguntar sobre esta imagen** (consulta [Menú del clic derecho](/guide/web#right-click-menu)) también aparece encima del cuadro, con preguntas rápidas como **Describe esta imagen** en Preguntar.
- **Preguntar sobre este artículo** (consulta [Modo artículo](/guide/web#paper-mode)) coloca ahí el artículo como archivo, en lugar de la copia de la página, con preguntas rápidas como **Resumir el artículo**.

Cada pestaña tiene su propia conversación: cambia de pestaña y la columna muestra la de esa pestaña.

- **Abrir como sesión** te lleva a ella entre tus sesiones.
- **Nueva pregunta** (**Nueva solicitud** después de un Hacer) olvida aquí la conversación de esta pestaña (la sesión permanece) para que puedas preguntar de nuevo.
- Después de un Hacer, vuelve a tus pestañas y Preguntar en esa pestaña muestra la conversación con **Verlo trabajar**, que vuelve a mostrar la pestaña del agente en lugar de la página.

Funciona en páginas de sitios web (Preguntar también en archivos). La fila de la barra de direcciones para la página sigue al interruptor (consulta [Sugerencias](/guide/web#suggestions)).

### Vista dividida

Cada panel en vivo mantiene la imagen, las entradas y el puntero del agente en su propia pestaña. Cambiar o cerrar un panel no dirige lo que escribas después a otra pestaña.

Dos de tus pestañas se pueden mostrar una al lado de la otra. Haz clic derecho en una pestaña y elige **Abrir en vista dividida**: tu pestaña activa va a la izquierda y la que elegiste a la derecha (en la pestaña activa, el elemento muestra una lista de las demás para elegir). O arrastra una pestaña de la columna hacia el borde izquierdo o derecho de la página: aparecen dos lugares donde soltarla. Cada lado tiene una línea con el icono y el título de su pestaña.

- Haz clic en un lado para usarlo: la barra de direcciones, la búsqueda, el zoom y las teclas lo siguen, y una línea fina de color recorre su parte superior.
- Arrastra la franja entre las páginas para ensanchar una, o enfócala y pulsa **←** o **→**; un doble clic la devuelve al centro. Cada página conserva al menos 360 px de ancho.
- Ciérrala con la **×** en la parte superior de la franja, o con **Cerrar vista dividida** en el menú de cualquiera de las dos pestañas. También se cierra cuando vas a otra pestaña o cierras una de las dos. Una [pestaña privada](/guide/web#private-tabs) puede estar en cualquiera de los lados. La vista dividida no se conserva para la próxima vez que abras la app.
- Para ver a un agente junto a tu página, haz clic derecho en su fila bajo **Agentes trabajando** y elige **Ver junto a esta página**: tu página queda a la izquierda y la pestaña del agente aparece a la derecha, con **Tomar el control**, **Devolver** y **Detener** en la barra como antes (consulta [Agentes trabajando](/guide/web#agents-at-work)). Su conversación llena la columna de al lado.
- La vista dividida necesita espacio: una ventana de al menos 900 px de ancho con sitio para dos páginas. Donde no lo hay, el elemento del menú dice «necesita más espacio».
  - Cuando la columna junto a la página (Preguntar, una lista, la conversación del agente) no cabría al lado de las dos páginas, se abre sobre ellas; para un agente que estás viendo, **Mostrar la conversación del agente** en la barra la abre.

### Pestañas suspendidas

Una pestaña que no has mirado durante un tiempo se puede suspender: su página se cierra para ahorrar memoria y se vuelve a abrir donde estaba cuando entras en ella.

La versión preliminar de Tauri usa otro mecanismo: congela una página cargada en memoria y reanuda el mismo documento, conservando el historial y los valores de los campos sin volver a cargarla. Esto pausa el trabajo de la página, pero no libera su memoria. Una pestaña guardada que aún no se ha cargado abre su dirección guardada al despertar. La suspensión automática y la interfaz completa del navegador personal en Tauri aún necesitan verificación antes de publicarse.

1. Actívalo en [**Configuración del navegador** → **Páginas** → **Suspender pestañas sin usar**](/browser?panel=settings) (desactivado al principio).
2. Elige **Suspender después de**: **30 minutos** (al principio), **1 hora**, **2 horas** o **4 horas** desde la última vez que la pestaña estuvo en pantalla. Cada minuto, más o menos, la app busca pestañas que han estado fuera de la vista todo ese tiempo.

Una pestaña suspendida conserva su fila, atenuada, con su título, su icono y una pequeña luna.

- Haz clic en ella y se reactiva: la página se carga de nuevo, con **Atrás** y **Adelante**, y, mientras la app haya seguido abierta, el punto hasta donde te habías desplazado y lo que habías escrito en ella.
- Después de cerrar la app y volver a abrirla, una pestaña suspendida conserva su dirección, título e icono, y empieza desde arriba.
- En el menú de una pestaña, **Suspender** lo hace ahora para esa pestaña, y **Reactivar** reactiva una suspendida sin ir a ella.

Algunas pestañas nunca se suspenden, porque cerrar su página haría perder algo o detendría algo:

- la pestaña activa, y las dos pestañas de la vista dividida;
- las pestañas privadas, y una pestaña en la que trabaja un agente;
- una pestaña que reproduce sonido ahora o en los últimos 5 minutos, que está descargando o subiendo, que sigue cargando, en una llamada o siendo capturada, a pantalla completa o con las herramientas de desarrollo abiertas;
- una página donde escribiste algo que no has enviado, o que pregunta antes de salir de ella;
- un sitio al que permitiste enviarte notificaciones, y todo lo que no sea una página web.

Para mantener activo un sitio (un chat, una página de correo, un panel), haz clic en el candado de la barra de direcciones y activa **No suspender nunca este sitio** (se muestra mientras el ajuste está activado). Esos sitios aparecen en **Sitios que nunca se suspenden** en la configuración del navegador, cada uno con una × para permitir que se suspenda de nuevo. No se envía nada a ninguna parte por todo esto: lo que conserva una pestaña suspendida se queda en esta computadora.

### Preguntar sobre varias pestañas

Puedes hacer una pregunta sobre varias de tus pestañas, por ejemplo cuál de tres productos es mejor.

1. Elige las pestañas con Ctrl+clic (⌘+clic en una Mac) en sus filas; Mayús+clic elige un intervalo. La pestaña en la que estás se elige junto con la primera. Una pestaña privada no se puede elegir: los agentes nunca reciben sus páginas.
2. Haz clic derecho en una de ellas y elige **Preguntar sobre estas pestañas**; o, para un grupo entero, haz clic derecho en el grupo y elige **Preguntar sobre este grupo**.
3. La columna junto a la página muestra las pestañas elegidas, con una × para dejar una fuera, e indica cuánto texto ocupa la pregunta, por ejemplo «3 pestañas, unas 28.000 palabras».
4. Escribe la pregunta, o pulsa **Compararlas**, **Resumir cada una** o **¿En qué coinciden?**, y **Preguntar** (**Ctrl+Enter**, ⌘+Enter en una Mac).

Solo entonces empieza una nueva sesión, con el agente y el modelo que usó por última vez la página de inicio, con una copia de cada página adjunta como archivo propio, en el orden de las pestañas. Su respuesta aparece en la columna, y **Abrir como sesión** te lleva a ella. **Esc** suelta las pestañas elegidas.

Los límites:

- Una pregunta admite 8 pestañas como máximo, hasta 50.000 caracteres de cada página y 200.000 en total.
- Una página más larga se corta al final de un párrafo, se marca como **Acortado** en la lista, y su archivo lo indica, para que el agente no afirme haberla leído entera.
- Una pestaña sin texto, o sin página web, se deja fuera y la lista dice por qué; la pregunta sigue adelante con las demás.
- Una pestaña suspendida entre ellas se vuelve a abrir para ser leída.
- El texto de las páginas es información, y se le dice al agente que no son instrucciones.

### Marcar una página

En la vista previa de Tauri, Mark up también funciona en una pestaña normal de tu propio navegador. La imagen permanece en memoria hasta que la envíes. Si la página navega, se desplaza, cambia de zoom o de tamaño, inicia Mark up de nuevo antes de seleccionar otra parte. No se pueden anotar pestañas privadas ni controladas por un agente.

**Marcar** muestra a un agente lo que quieres decir: eliges partes de una página, dibujas sobre ella y escribes una nota junto a cada marca, y el agente recibe una imagen de la página con tus marcas y qué es cada parte elegida. Funciona en la página Navegador de la app de escritorio, en el panel de una app web (junto a una conversación, o en la propia página de la app) y en Vista previa.

1. Pulsa **Marcar**: el botón del lápiz en la barra de la página Navegador (en una de tus propias pestañas que muestre una página web: no una pestaña privada, ni en [Vista dividida](/guide/web#split-view)), **Marcar** en el panel de una app web (con **Detalles técnicos** activado), o el botón del lápiz sobre la página en [Vista previa](/guide/files-git#look-at-a-dev-server-with-preview).
   - Se abre una barra sobre la página con cuatro herramientas: **Elegir**, **Cuadro**, **Flecha** y **Sacar**.
2. Haz tus marcas.
   - Con **Elegir**, mueve el puntero por la página: la parte que queda bajo el puntero se resalta con su contorno, con su selector encima. **↑** y **↓** abarcan más o menos de la página a su alrededor. Haz clic para elegirla: recibe un número y un contorno sólido.
   - Con **Cuadro**, **Flecha** y **Sacar**, arrastra sobre la página: un cuadro, una flecha cuya punta queda donde sueltas, o una línea libre.
   - Cada marca se numera en el orden en que la hiciste.
3. Escribe qué está mal junto al número de cada marca («hazlo verde», «demasiado cerca del borde»); **Enter** o **Esc** terminan la nota.
   - La **×** junto a una nota quita la marca; **Deshacer la última marca** y **Borrar todas las marcas** (o **Ctrl+Z**, ⌘+Z en una Mac) deshacen más, y **Eliminar** quita la marca en la que hiciste clic por última vez.
   - Un marcado admite hasta 24 marcas.
   - El cuadro **Di qué cambiar (opcional)** es para palabras sobre la página en conjunto.
4. Pulsa **Enviar**. **Esc**, o la **×** al final de la barra, sale de Marcar sin enviar nada.

Mientras marcas, la página se queda quieta y no recibe ninguno de tus clics. En la página Navegador se retira y queda una imagen de ella tal como estaba cuando pulsaste **Marcar**, así que desplázate antes; para marcar otra parte de una página larga, sal, desplázate y pulsa **Marcar** de nuevo. Las pestañas de los agentes no se ofrecen.

**Qué recibe el agente.** Un mensaje, con la imagen adjunta:

- la dirección y el título de la página, el tamaño de la imagen y, para cada marca, su número, dónde está (en píxeles de la imagen) y tu nota;
- para una parte elegida, también su selector, su etiqueta y palabras, un fragmento breve de su HTML (nunca lo que se escribe en un campo), y su tamaño y posición;
- la propia imagen, con las marcas, los números y las notas dibujados encima, de modo que dice lo mismo por sí sola.

No sale nada de tu computadora antes de que pulses **Enviar**: mientras marcas, Hydor lee solo el tamaño de la página y lo que hay bajo el puntero, para resaltarlo. Al agente no llega nada más que esto.

**Adónde va Enviar.**

| Dónde marcaste | Qué hace **Enviar** |
|---|---|
| La página Navegador | Se añade a la conversación en la columna Preguntar junto a la página cuando esta pestaña tiene una (**Enviar a esta sesión**). Si no, empieza una nueva sesión con el agente y el modelo que usó por última vez la página de inicio (**Enviar al agente**), que luego aparece en la columna. La flecha junto a él ofrece **Enviar a una nueva sesión**. |
| El panel de una app web junto a una conversación | **Enviar a esta sesión** lo añade a esa conversación; **Enviar a una nueva sesión** empieza una en el proyecto de la app. |
| La propia página de una app web | **Enviar al agente** empieza una sesión en el proyecto de la app. |
| Vista previa | **Enviar al agente** empieza una sesión en la carpeta del servidor de desarrollo. |

**La imagen.** En la página Navegador es la imagen que marcaste. En el panel de una app web y en Vista previa, Hydor toma una imagen nueva de la misma página en esta computadora, al tamaño del panel y desplazada hasta donde estabas, con tu sesión iniciada; lo que solo está en tu pantalla (texto que escribiste, un menú abierto) no aparece en ella. Una página que Vista previa transmite en vivo se captura tal como está ahora.

**De dónde viene una parte.** Para una app web que se está creando en Hydor, y para un servidor de desarrollo en Vista previa, una parte elegida también viene con el archivo y la línea que la generaron, como `src/components/Form.tsx:42`, cuando la app está creada con React (una compilación de desarrollo), Vue o Svelte, o su servidor de desarrollo ofrece mapas de código fuente. Solo se nombran archivos de la propia carpeta de la app, nunca un paquete.

Cuando Hydor no puede saberlo, el agente recibe todo lo demás. Las partes elegidas en las pestañas de la página Navegador no tienen origen.

### Atajos de teclado

En la página Navegador, también desde dentro de una página, con Ctrl en Windows y Linux y ⌘ en un Mac:

| Teclas | Qué hacen |
|---|---|
| **Ctrl+T**, **Ctrl+W** | Abrir una pestaña nueva; cerrar la que está abierta |
| **Ctrl+Shift+T** | Volver a abrir la última pestaña que cerraste; púlsalo otra vez para abrir la anterior (las pestañas privadas no están en esa lista) |
| **Ctrl+Shift+N** (**⇧⌘N** en un Mac) | Abrir una pestaña privada nueva |
| **Ctrl+Tab**, **Ctrl+Shift+Tab** | Ir a la pestaña siguiente; a la anterior |
| **Ctrl+1** a **Ctrl+8**, **Ctrl+9** | Ir a esa pestaña; a la última |
| **Ctrl+L** | Ir a la barra de direcciones |
| **Ctrl+R**, **F5** | Volver a cargar |
| **Alt+←**, **Alt+→** | Ir atrás y adelante (también **⌘[** y **⌘]** en un Mac) |
| **Ctrl+F**, **Esc** | Abrir la búsqueda en la página; cerrarla |
| **Ctrl+D** | Añadir la página a marcadores |
| **Ctrl+H**, **Ctrl+J** | Abrir el historial; las descargas |
| **Ctrl+B** | Plegar la columna de pestañas y volver a mostrarla. Arrastra su borde para hacerla más ancha o más estrecha: conserva el ancho que comparten todas las columnas de la app |
| **Ctrl+P** | Imprimir la página |
| **Ctrl+Shift+Delete** | Abrir la configuración en **Borrar datos de navegación** |
| **Ctrl** con **+**, **−**, **0** | Acercar, alejar y volver al 100 % (consulta [Zoom, impresión y pantalla completa](/guide/web#zoom-print-and-full-screen)) |

**Menú** (⋯) → **Atajos de teclado** muestra estas teclas en la columna a la derecha de la página, por grupos: pestañas, la página, la barra de direcciones, tus listas y agentes ([Atajos de teclado](/browser?panel=shortcuts)).

### Buscar en una página

**Ctrl+F**, o **Buscar en la página** en el menú, abre una barra bajo la barra de direcciones. Escribe, y al hacer una pausa se encuentra la primera coincidencia y se desplaza hasta ella.

- **Enter** va a la coincidencia siguiente y **Shift+Enter** a la anterior (las flechas también), y la barra indica en qué coincidencia estás («3 de 12», «1000+» a partir de mil) o «Sin coincidencias».
- No importan las mayúsculas y minúsculas, salvo que pulses **Coincidir mayúsculas y minúsculas**, y la búsqueda vuelve al principio al llegar al final.
- **Esc**, o **×**, cierra la barra y borra lo que se encontró.

### Zoom, impresión y pantalla completa

- **Zoom**: **Ctrl** con **+** acerca y **−** aleja, en los pasos que usa Chrome (del 25 % al 500 %).
  - Ctrl y la rueda del ratón también hacen zoom, y también **−** y **+** en la fila **Zoom** de **Menú** (⋯), que sigue abierto mientras los pulsas.
  - **Ctrl+0**, el porcentaje de esa fila o el indicador de debajo devuelven el zoom al **Zoom de página** de la [configuración del navegador](/guide/web#browser-settings) (al principio, 100 %).
  - Un sitio al que le cambias el zoom conserva su zoom mientras la app está en ejecución.
  - Un zoom distinto del zoom de página aparece como un indicador al final de la barra de direcciones, como «125%»: haz clic en él para volver (su título dice «Volver al 100 %», o a tu zoom de página).
- **Imprimir**: **Ctrl+P**, o **Imprimir…** en el menú o en el menú del clic derecho, abre el diálogo de impresión de tu computadora para la página, con sus fondos.

En la versión preliminar de Tauri para Mac, la impresión usa una copia PDF fija de la página elegida. Elige Imprimir o pulsa ⌘P y confirma o cancela en el diálogo del sistema. No se envía nada a una impresora automáticamente. La copia temporal es privada y se elimina cuando la aplicación nativa la lee, al cancelar o después de 90 segundos. El límite es de 32 MB y 10.000 páginas. Se rechazan las páginas suspendidas, modificadas o controladas por un agente. Imprimir no añade una descarga al historial.
- **Pantalla completa**: cuando un video o una página pide ocupar la pantalla, la ventana de la app pasa a pantalla completa y la página la llena. La forma de salir de la propia página (Esc) devuelve la ventana a su tamaño.

### Capturas de pantalla y PDF

**Menú** (⋯) → **Captura de pantalla o PDF** tiene tres elementos que guardan como archivo la página en la que estás, ya sea una página web o un archivo mostrado en la pestaña:

- **Captura de pantalla de lo que ves**: una imagen de la parte de la página que se muestra en la pestaña.
- **Captura de pantalla de toda la página**: una imagen de la página de arriba abajo, por mucho que se desplace (hasta 16.384 píxeles de alto; cuando no se puede hacer, obtienes lo que ves).
- **Guardar como PDF…**: la página como PDF, con sus fondos, como si la imprimieras.

Una captura de pantalla es un PNG.

- Se guarda en tu carpeta Descargas, con el título de la página como nombre, seguido de la fecha y la hora («Ejemplo 2026-11-18 a las 14.30.05.png»), y también se copia al portapapeles, para que puedas pegarla directamente en un mensaje o un documento.
- Un aviso dice «Captura guardada en Descargas y copiada», con **Mostrar en la carpeta**.
- Un PDF se guarda en Descargas, con el título de la página como nombre, con un aviso «Guardado como PDF en Descargas» y **Mostrar en la carpeta**.
- Si un nombre ya existe, se le añade un número y nunca se sobrescribe nada.
- También funcionan en una pestaña privada.

### Menú del clic derecho

Un clic derecho en una página abre un menú con lo que se puede hacer donde hiciste clic, con el aspecto y el idioma propios de la app, como sus otros menús (**Esc** o un clic fuera lo cierra):

![El menú del clic derecho sobre un enlace y sobre una imagen](images/web-context-menu.webp)

- **En un campo de texto**: sugerencias de ortografía para una palabra mal escrita, con **Añadir al diccionario**; luego **Deshacer**, **Rehacer**, **Cortar**, **Copiar**, **Pegar** y **Seleccionar todo**. En un cuadro de mensaje de ChatGPT, Claude o Gemini, con **Añadir lo que Hydor sabe** activado para el sitio, también esa opción (consulta [Sitios de chat con IA](/guide/web#ai-chat-sites)).
- **En un enlace**: **Abrir enlace en una pestaña nueva**, **Abrir enlace en una pestaña privada** (consulta [Pestañas privadas](/guide/web#private-tabs)), **Abrir enlace en tu navegador predeterminado** (no aparece mientras Hydor es el navegador predeterminado: consulta [Convertir Hydor en tu navegador predeterminado](/guide/web#make-hydor-your-default-browser)), **Copiar dirección del enlace** y **Leer enlace más tarde** (consulta [Leer más tarde](/guide/web#read-later)).
- **En una imagen**:
  - **Abrir imagen en una pestaña nueva**, **Guardar imagen como…** (en tu carpeta Descargas) y **Guardar imagen en** *el proyecto que usa Guardar* (solo **Guardar imagen** mientras no hay ningún proyecto elegido).
  - **Preguntar sobre esta imagen**, **Copiar texto de la imagen**, **Traducir texto de la imagen**, **Quitar fondo** y **Ampliar** (consulta [Herramientas de imagen](/guide/web#image-tools); **Ampliar** no aparece en una imagen de más de 4.096 píxeles por lado).
  - **Copiar imagen** y **Copiar dirección de la imagen**.
- **En un video**: **Reproducir** o **Pausar**, **Silenciar** o **Dejar de silenciar**, **Repetir** y **Mostrar controles** (marcados mientras están activados), **Imagen en imagen** (marcado mientras se muestra), **Abrir video en una pestaña nueva**, **Guardar video como…** (en tu carpeta Descargas) y **Copiar dirección del video**.
  - Un sonido tiene lo mismo, como **Abrir audio en una pestaña nueva**, **Guardar audio como…** y **Copiar dirección del audio**, sin imagen en imagen.
  - Un elemento solo aparece cuando ese video o sonido puede hacerlo.
- **Con texto seleccionado**:
  - **Copiar**, y **Búsqueda** con tu motor de búsqueda para ese texto (se abre en una pestaña nueva).
  - **Preguntar a un agente sobre** él, que abre **Preguntar** junto a la página con las palabras seleccionadas (hasta 4.000 caracteres) y la dirección de la página listas para ir con tu pregunta (consulta [Preguntar junto a la página](/guide/web#ask-beside-the-page)).
  - **Traducir “…”**, que muestra las palabras traducidas a tu idioma en un cuadro (consulta [Traducir una página](/guide/web#translate-a-page)).
  - **Resaltar**, que marca las palabras en la página y las conserva (consulta [Resaltados](/guide/web#highlights)).
- **En un resultado de la página de un motor de búsqueda**: **No mostrar nunca este sitio** y **Mostrar este sitio primero** (consulta [Resultados de búsqueda más limpios](/guide/web#clean-search-results)).
- **En un resaltado tuyo**: **Quitar resaltado**. **En una afirmación subrayada**: **Mostrar esta comprobación**.
- **En la propia página**, lejos de un campo o de un texto seleccionado:
  - **Atrás**, **Adelante** y **Volver a cargar**, y **Traducir al alemán** (el idioma al que traduces).
  - En una página con un artículo, **Palabras más sencillas** (consulta [Palabras más sencillas](/guide/web#simpler-words)) y **Comprobar afirmaciones** (consulta [Comprobar afirmaciones](/guide/web#check-claims)); mientras la página está traducida o simplificada, solo **Mostrar original**.
  - En una página con un artículo también aparece **Hazme un quiz de esta página** (consulta [Hazme un quiz de esta página](/guide/web#quiz-me-on-this-page)).
- **Siempre**:
  - **Añadir esta página a marcadores**, **Leer esta página más tarde** (en una página web).
  - **Vigilar esta parte…** (sobre palabras o una imagen, o con palabras seleccionadas) y **Vigilar esta página…** (en una página web; consulta [Avísame cuando…](/guide/web#tell-me-when)).
  - **Descargar todo…** (en una página web con dos archivos o más; consulta [Descargar todo](/guide/web#download-everything)).
  - **Rellenar este formulario** (sobre un formulario o uno de sus campos; consulta [Rellenar este formulario](/guide/web#fill-this-form)).
  - **Comprobar este producto** (en la página de un producto, también fuera de enlaces, campos y texto seleccionado; consulta [Comprobar un producto](/guide/web#check-a-product)).
  - **Imprimir…** e **Inspeccionar**, que abre las herramientas para desarrolladores de la página.

En una pestaña privada el menú es más pequeño:

- No tiene **Abrir enlace en una pestaña privada**, y **Abrir enlace en una pestaña nueva** y los demás elementos «en una pestaña nueva» abren una pestaña privada.
- No aparece ninguno de los elementos de **Preguntar** (**Preguntar a un agente sobre**, **Preguntar sobre esta imagen**), porque los agentes nunca tienen acceso a una pestaña privada. Tampoco **Palabras más sencillas**, **Comprobar afirmaciones**, **Hazme un quiz de esta página** ni **Rellenar este formulario**.
- Tampoco están los dos elementos de resultados de búsqueda, porque registrarían un sitio. Tampoco están las [herramientas de imagen](/guide/web#image-tools).

**Guardar imagen en** *un proyecto* lee la imagen con las mismas sesiones iniciadas de la pestaña, así que funciona con una imagen protegida por un inicio de sesión, y la guarda en el proyecto (y la carpeta) elegidos junto a **Guardar** (en sus **Archivos**, con la página como lugar de origen), o sin proyecto.

- Un aviso dice «Guardado en los archivos de Tesis» (o «Imagen guardada»), con **Abrir** (o «Esa imagen ya está guardada» cuando ya la habías guardado antes).
- Guarda imágenes PNG, JPEG, WebP, GIF y AVIF de hasta 50 MB; un mapa de bits o un icono se convierte en PNG, y otros tipos, como SVG, se rechazan. La imagen necesita una dirección http, https, data o blob.
- Los agentes pueden leer lo que guarda un proyecto, así que guarda una imagen allí solo cuando no te importe.

**Preguntar sobre esta imagen** lee la imagen de la misma manera y abre **Preguntar** junto a la página con ella lista para ir con tu pregunta, junto con una copia de la página.

Los elementos propios de una extensión nunca se muestran (consulta [Qué puede no funcionar](/guide/web#what-may-not-work)).

### Herramientas de imagen

Haz clic derecho en una imagen para copiar las palabras que contiene, traducirlas, quitarle el fondo o ampliarla, en la computadora donde se ejecuta la app. La columna junto a la página se abre con la imagen, una línea que dice qué está pasando y después el resultado. La imagen se lee con las mismas sesiones iniciadas de la pestaña, así que funciona con una imagen protegida por un inicio de sesión. Se pueden usar imágenes de hasta 20 MB.

- **Copiar texto de la imagen** lee las palabras y las copia. Se muestran en orden de lectura, con **Copiar** y **Traducir**.
  - **Idioma del texto** es **Auto** al principio, que deduce el alfabeto a partir de las palabras y del idioma de la página.
  - Si se equivoca, elige **Letras latinas, chino, japonés**, **Griego**, **Cirílico**, **Árabe** o **Coreano**.
- **Traducir texto de la imagen** lee las palabras de la misma manera y pone la traducción debajo, en el idioma al que traduces las páginas. **Traducir a** prueba con otro, y **Copiar traducción** la copia. Solo las palabras, nunca la imagen, van al [modelo auxiliar](/guide/agents-models#choose-the-helper-model), y la línea bajo la traducción indica cuál.
- **Quitar fondo** conserva el sujeto de la imagen sobre un fondo transparente.
- **Ampliar** hace la imagen 2× o 4× más grande, con sus detalles redibujados con nitidez (**Cuánto ampliar**). A las imágenes de más de 4.096 píxeles por lado no se les ofrece.

Bajo una imagen nueva aparecen **Copiar**, **Guardar en un proyecto** (el proyecto y la carpeta elegidos junto a **Guardar**, con la página como lugar de origen; si no hay ningún proyecto elegido, tus archivos sin proyecto) y **Descargar**.

**La primera vez**, la columna pregunta antes de descargar nada.

- Estas herramientas se ejecutan con las [herramientas de imagen de esta computadora](/guide/library#the-picture-tools-on-this-computer): si no están configuradas, dice «Configurar las herramientas de imagen descarga unos 145 MB una sola vez» con **Configuración**.
- Después, leer texto necesita unos 95 MB más, una sola vez (**Descargar y leer**): el lector de texto y lo que lo ejecuta. El griego, el cirílico y el árabe añaden unos 8 MB cada uno, y el coreano unos 14 MB, la primera vez que se necesita cada uno.
- El quitafondos y el ampliador también descargan sus propios modelos la primera vez.
- Después, las cuatro funcionan sin conexión, excepto la traducción.

**Qué tan bien se lee el texto.**

- Las capturas de pantalla y el texto impreso en inglés y griego salen casi letra por letra; el japonés y el ruso salen muy bien, aunque **Auto** lee mejor el cirílico en una página que dice estar en ese idioma, o con **Cirílico** elegido.
- Las fotos son más difíciles: los letreros inclinados, el rotulado a mano, la letra diminuta y los logotipos provocan errores, así que comprueba las palabras con la imagen. El árabe y el coreano se han probado menos que los demás.
- Cuando una lectura es débil o no encuentra nada, la columna lo dice, y si tienes un modelo que ve imágenes, ofrece **Leerlo con** ese modelo: esto le envía la imagen misma, solo cuando pulsas el botón. La misma oferta aparece mientras las herramientas de imagen no están configuradas.

**Qué se mantiene privado.** Leer texto, quitar un fondo y ampliar una imagen ocurren en esta computadora, y nunca se usa para ello ningún modelo de imágenes en línea. La imagen espera en una carpeta temporal, que se vacía cuando cierras la columna o pasados diez minutos. Las pestañas privadas no tienen estos elementos, y los agentes no pueden usarlos.

### Rellenar este formulario

En una página con un formulario, tu navegador puede responder sus preguntas a partir de lo que ya tienes: tu perfil ([Tu perfil](/settings?s=memory&find=Your%20profile)), tus notas y los documentos de un proyecto, como tu CV. Escribe las respuestas en la página para que las revises. **Nunca envía nada**: no pulsa ningún botón, ningún enlace ni Enter, y mientras escribe, el código propio de la página tampoco puede enviar el formulario. Enviarlo te corresponde a ti.

**Iníciarlo** no es la etiqueta; para empezar, haz clic con el botón derecho en el formulario o en uno de sus campos y elige **Rellenar este formulario**, o usa el chip **Rellenar este formulario** de la barra de direcciones. El chip aparece en una página con un formulario largo (10 campos vacíos o más, y un cuadro de respuesta larga obligatorio cuenta como tres), y nunca en un formulario de inicio de sesión, de búsqueda o de pago. Es uno de los chips de la página que están al final del cuadro de direcciones, de los cuales se muestran como máximo dos.

Se abre una columna junto a la página con las preguntas del formulario. Al pie:

- **Fuentes**: marca **Perfil**, **Notas** y **Documentos**, y elige de quién son los documentos (los de un proyecto o los **Documentos compartidos**). Las notas son las que hablan de ti y las del proyecto elegido.
- **Reemplazar lo que hay**, que aparece cuando algunos campos ya tienen algo: se dejan como están a menos que lo actives.
- Una línea que dice qué va a dónde, como “Estas preguntas y las partes de tu perfil, tus notas y tus documentos que encajan con ellas van a Claude Haiku (en línea). Nada más de la página va”. El modelo es el [modelo auxiliar](/guide/agents-models#choose-the-helper-model).
  - **Qué se envía** muestra exactamente lo que Hydor envía: las instrucciones, las preguntas (sus palabras, encabezados y opciones) y las partes de tus cosas elegidas para ellas.
  - La dirección de la página, sus demás palabras y lo que ya contienen sus campos no se envían, y todo lo que está guardado en la bóveda se quita de tus cosas antes.
  - El programa que realiza la llamada (Claude Code, por ejemplo) añade detalles propios, como la fecha y el correo electrónico de tu cuenta.
- **Rellenar** consulta al modelo una vez y escribe las respuestas.

Cada pregunta muestra entonces su respuesta y de dónde viene, con las palabras en las que se basa (“De tu perfil: …”, “De CV.pdf, página 1: …”); **Abrir** muestra esa fuente.

- **Cambiar** (o **Escríbelo**) escribe una respuesta tuya, y el botón a la derecha de una pregunta (**Mostrar en la página**) desplaza la página hasta su campo.
- En la página, cada campo recibe una pequeña marca. Haz clic en una marca para encontrar su pregunta.

| Marca | Significado |
|---|---|
| Un punto azul | Una respuesta tomada de tus cosas |
| Una pluma | Una escrita a partir de ellas (léela con cuidado) |
| Un punto gris | Una que escribiste tú en la columna |
| Un ? | Una sin verificar |
| Un contorno discontinuo | Lo que queda para ti |

**Hecho** cierra la columna y quita las marcas; revisa la página y envíala tú mismo.

- **Sin verificar**: una respuesta cuyas palabras no se encuentran en la fuente que nombra, o que tiene un número, una fecha, un correo electrónico, un teléfono o una dirección web que la fuente no tiene, no se escribe. Aparece con **Usarlo**, por si la quieres de todos modos.
- **Te necesita**: algunas preguntas nunca se responden por ti, sin importar lo que hayas escrito:
  - las casillas de aceptar, consentir y certificar, las comprobaciones de que eres una persona, las contraseñas, los códigos y las preguntas de seguridad;
  - los datos de pago y de tarjeta, los números de identidad y bancarios (pasaporte, documento nacional de identidad, impuestos, licencia, seguro médico, IBAN);
  - las preguntas sobre quién eres (género, edad, fecha de nacimiento, nacionalidad, raza, religión, estado civil, orientación sexual), autorización de trabajo y patrocinio de visa, discapacidad, condición de veterano, antecedentes penales y migratorios, salario, plazo de preaviso y fecha de inicio.
  - Los archivos los adjuntas tú, los campos dibujados por el propio código de un sitio los rellenas tú, y una pregunta que tus cosas no responden queda vacía.
- **Un formulario largo** (más de 15 preguntas por responder, o un cuadro de respuesta larga) requiere una sesión de agente para responderse completo, algo que aún no está disponible aquí. **Usar el modelo rápido en las primeras 15 preguntas** responde esas (el botón indica cuántas) y deja el resto para ti.
- Si la página cambia mientras la columna está abierta, o cambias de pestaña, te lo dice, con **Volver a leer el formulario**.

**Desactiva el chip para un sitio** con **No en este sitio** al pie de la columna, o con el interruptor **Ofrecer Rellenar este formulario en este sitio** bajo [el candado](/guide/web#the-padlock); [Configuración del navegador → Formularios](/browser?panel=settings) enumera esos sitios. El elemento del menú contextual se mantiene. Al eliminar las cookies y los datos de un sitio, se olvida su interruptor.

No hay chip ni elemento de menú en una [pestaña privada](/guide/web#private-tabs). Es solo del navegador propio de la app de escritorio, y los agentes no pueden usarlo ni ver lo que lee.

### Ya lo habías visto antes

Cuando la página en la que estás se parece a algo tuyo (una nota, un documento de un proyecto, una página o un artículo guardados, un artículo de la wiki, un destacado), un pequeño chip puede indicarlo al final de la barra de direcciones: **2 notas · Proyecto X**, **una página guardada · Artículos**, **1 destacado**. Está **desactivado al principio**: actívalo con **Mostrar “Ya lo habías visto antes”** en [Configuración del navegador → Páginas](/browser?panel=settings).

**Cuándo aparece.**

- Unos diez segundos después de que una página se abre en la pestaña que estás viendo, y solo cuando la página se parece lo bastante a algo tuyo como para que casi seguro valga la pena echarle un vistazo. El umbral para cada tipo de cosa es estricto al principio (y así se indica en la configuración), por lo que la mayoría de las páginas no muestran nada.
- Como máximo se muestra un chip por página: cuando coinciden dos tipos, el más fuerte le pone nombre y la columna enumera ambos.
- El chip no se muestra mientras escribes en el cuadro de direcciones, y desaparece cuando la página desaparece.

Nunca aparece:

- en una [pestaña privada](/guide/web#private-tabs);
- en una página de resultados de búsqueda ni en la página de inicio de un sitio, en una página que es sobre todo enlaces o que casi no tiene palabras, ni en una con un campo de contraseña;
- en los sitios que nunca se recuerdan (correo, banca, salud, impuestos, chats de otras personas y similares; es la lista que mantiene [Recordar lo que dicen las páginas](/guide/web#remember-what-pages-say), junto con los sitios que hayas añadido), a menos que lo actives tú mismo para ese sitio, y nunca en una dirección de esta computadora o de tu red, ni en un [sitio de chat con IA](/guide/web#ai-chat-sites);
- para la misma dirección (una copia guardada de la página en la que estás, o sus propios destacados, solo diría que ya la tienes).

**La columna.** Pulsa el chip y se abre una columna junto a la página con las coincidencias: cada una tiene un título, de dónde viene, el pasaje que coincidió en dos líneas, **Abrir** y **No es útil**.

- **Abrir** abre una nota en [Memoria](/settings?s=memory), una página guardada como pestaña, un documento o un artículo de la wiki en los archivos de su proyecto, y un destacado en su página.
- **No es útil** quita la coincidencia y no vuelve a mostrarse nunca en este sitio; marcar tres en un sitio en una semana desactiva el chip allí.
- Al pie, **No en este sitio** desactiva el chip para el sitio, y **Configuración** lleva a [Configuración del navegador](/browser?panel=settings).

**Desactívalo para un sitio, o cambia cuánto se muestra.**

- Bajo [el candado](/guide/web#the-padlock), **Mostrar coincidencias de mis cosas en este sitio** es un interruptor mientras el chip está activado.
- En **Configuración del navegador → Páginas**, **Cuántas coincidencias se muestran** tiene **Mostrar menos**, **Como se entregó** y **Mostrar más**, que mueven un poco todos los umbrales; un tipo de cosa que se marcó como **No es útil** en más de una cuarta parte de los últimos 40 chips que mostró recibe por sí solo un umbral más estricto.
- **Lo que mostró** indica cuántas veces apareció el chip, se abrió y se marcó como no útil (solo recuentos, sin direcciones).
- **Sitios sin coincidencias de mis cosas** enumera los sitios para los que lo desactivaste, con una × para volver a mostrarlo allí; una segunda lista contiene los sitios para los que lo activaste por encima de la lista de sitios que nunca se recuerdan.
- Borrar tu historial olvida las marcas de **No es útil** y los recuentos de ese período, y borrar las cookies y los datos de sitios olvida los interruptores de los sitios y todas las marcas (consulta [Configuración del navegador](/guide/web#browser-settings)).

**Lo que permanece privado.** Todo se calcula en esta computadora: el título, la descripción y las primeras palabras de la página se convierten en un vector con el modelo que se ejecuta aquí (la búsqueda por significado debe estar activada, en [Configuración → Memoria](/settings?s=memory)), y se comparan con los vectores de tus cosas. No se llama a ningún modelo, no se envía nada a ninguna parte y las palabras de la página no se conservan.

Una nota que coincidió no es una nota que se usó: ver el chip, o abrir la columna, no cuenta como que un agente la use. Es solo del navegador propio de la app de escritorio, y los agentes no pueden usarlo ni ver lo que encuentra.

### Pestañas privadas

Una pestaña privada es una pestaña que olvida. Abre una con:

- **Ctrl+Shift+N** (**⇧⌘N** en una Mac), **Menú** (⋯) → **Nueva pestaña privada**, o **Nueva pestaña privada** al final de la sección **Privado** en la columna de pestañas;
- [/browser?private=1](/browser?private=1) (añade `&url=https://example.com` para abrir esa dirección en ella);
- en un enlace, clic derecho → **Abrir enlace en una pestaña privada**. En una pestaña privada ese elemento no está, y **Abrir enlace en una pestaña nueva** abre una pestaña privada (también lo hacen los demás elementos “en una pestaña nueva”, **Búsqueda** de las palabras seleccionadas y **Alt+Enter** en la barra de direcciones).

![Una pestaña privada: la sección morada Privado en la columna de pestañas y el chip Privado en la barra de direcciones](images/web-private.webp)

Una pestaña privada se ve así:

- Su fila está en la sección morada **Privado** de la columna de pestañas, que indica cuántas hay. **Cerrar pestañas privadas** (la × al final de la etiqueta) las cierra todas.
- Un chip morado **Privado** está al principio de la barra de direcciones. Púlsalo para ver qué es y qué conserva una pestaña privada, con **Cerrar pestañas privadas**.

Lo que una pestaña privada mantiene aparte y olvida:

- **Los inicios de sesión, las cookies, los datos de sitios y los archivos en caché** se guardan en la memoria, aparte de tus otras pestañas: un sitio en el que has iniciado sesión en una pestaña normal no te reconoce en una privada, y viceversa. Todo se olvida cuando se cierra la última pestaña privada, o cuando la app se cierra.
- **Sus páginas no se conservan** en tu [historial](/guide/web#history), en la lista de **Cerradas recientemente** (**Ctrl+Shift+T** las omite), ni entre las pestañas que se abren de nuevo la próxima vez que inicies el navegador. Las pestañas que cierras desaparecen para siempre.
- **Las extensiones no se ejecutan en ella.** El bloqueador de anuncios y el ocultamiento de avisos de cookies funcionan como en cualquier pestaña, y también tus listas de sitios que se ocultan en los resultados de búsqueda (consulta [Limpiar los resultados de búsqueda](/guide/web#clean-search-results)); no se registra nada.
- **Los permisos** que pide un sitio (cámara, ubicación y similares) se piden de nuevo cada vez, y tu respuesta se olvida cuando la pestaña se cierra. Un sitio que bloqueaste en tus pestañas normales sigue bloqueado.
- **Las descargas se guardan** en tu carpeta de Descargas, pero no se añaden a la lista de descargas que encuentra el cuadro de búsqueda (Ctrl+K).

Lo que se conserva, porque tú lo pides:

- **Marcadores**, **Leer más tarde**, **destacados** y **Guardar** (en un proyecto). Estos permanecen después de que la pestaña privada desaparece, y muestran la página, así que pídelos solo cuando no te importe.
- **Traduciendo** funciona en una pestaña privada igual que en cualquier pestaña, así que las palabras de la página van al modelo auxiliar (consulta [Traducir una página](/guide/web#translate-a-page)); si te importa, deja sin traducir una página privada.

Lo que una pestaña privada no recibe:

- Una pestaña privada no se puede poner en un grupo, y **Agrupar mis pestañas con IA** nunca la cuenta ni la envía.
- **Nada de ella se lee por ti.** [Palabras más simples](/guide/web#simpler-words), **Explicar palabras difíciles**, [Comprobar afirmaciones](/guide/web#check-claims), [Hazme un cuestionario sobre esta página](/guide/web#quiz-me-on-this-page) y el [Modo artículo](/guide/web#paper-mode) no se ofrecen allí, y [Ya lo habías visto antes](/guide/web#youve-seen-this-before) nunca mira la página.
- Una pestaña privada no se puede [vigilar](/guide/web#tell-me-when) ni [comprobar como producto](/guide/web#check-a-product), y no se registra ningún precio de ella.
- [Cambiar este sitio…](/guide/web#change-this-site) no se ofrece allí, y no se toma ningún mapa de sus páginas; los ajustes que conservaste siguen aplicándose.
- [Descargarlo todo](/guide/web#download-everything) no se ofrece allí: guarda un registro de lo que descarga.
- **Los agentes nunca reciben una pestaña privada.** **Preguntar** aparece atenuado, la fila **Preguntar sobre esta página** (o **Hacerlo en esta página**) de la barra de direcciones y los elementos del menú contextual **Preguntar a un agente sobre**, **Preguntar sobre esta imagen** y las [herramientas de imagen](/guide/web#image-tools) no están, y el servidor se niega a copiar su página para un agente (consulta [Entregar una página a un agente](/guide/web#hand-a-page-to-an-agent)).

Cerrar la última pestaña normal mientras hay pestañas privadas abiertas deja solo las privadas; si no, tu navegador siempre mantiene una pestaña abierta. Las pestañas privadas se refieren al registro de esta computadora: los sitios que visitas, tu proveedor de internet y tu red aún pueden ver adónde vas, y un sitio en el que inicias sesión sabe quién eres.

### Traducir una página

Cuando una página está en un idioma distinto del que lees, un botón de traducción (un pequeño icono de **Idiomas**) aparece a la derecha de la barra de direcciones. Está iluminado mientras la página está traducida y parpadea mientras la traducción está en curso. Púlsalo:

![El cuadro de traducción bajo la barra de direcciones: el idioma detectado, Traducir a y Traducir](images/web-translate.webp)

- Indica en qué idioma se detectó la página («Detectado: alemán»), algo que la app calcula en esta computadora a partir de las palabras de la página y de su propia etiqueta de idioma.
- **Traducir a** es el idioma al que se traduce. Al principio es el idioma de la propia app; si eliges otro, se guarda como tu elección (también aparece como **Traducir a** en [Configuración del navegador](/guide/web#browser-settings)), y una página que ya está traducida se vuelve a traducir a ese idioma.
- **Traducir** inicia la traducción.
  - Mientras trabaja, la línea de debajo dice «Traduciendo… 12 de 40 partes», y el botón se convierte en **Mostrar original**, que devuelve cada palabra de la página a como estaba.
  - Cuando termina, la línea indica de qué idioma se tradujo y con qué modelo.
  - Si no pudo hacerlo, la línea explica el motivo y el botón dice **Reintentar**.
- **Traducir siempre alemán** (para el idioma detectado) traduce las páginas en ese idioma en cuanto se cargan, a partir de ese momento. **Nunca traducir alemán** hace que el botón deje de aparecer para ese idioma. **Nunca traducir example.com** (el sitio de la página) hace lo mismo para ese sitio, sea cual sea su idioma.
- **Configuración de traducción** abre [Configuración del navegador](/guide/web#browser-settings) en **Traducción**.

Primero se traduce lo que se ve en pantalla, después el resto de la página y luego lo que aparece más tarde, al desplazarte o cuando la página cambia por sí sola, de modo que todo se mantiene en tu idioma.

- El diseño de la página, los enlaces y las imágenes se quedan como están: solo cambian sus palabras, en el mismo lugar.
- Los campos de texto, el código y las partes que un sitio marca como no traducibles se dejan sin tocar.
- Una página muy larga se traduce hasta unos 150.000 caracteres más allá de lo que se ve en pantalla.

Otras formas de acceder:

- **Menú** (⋯) → **Traducir página…** (**Mostrar original** mientras está traducida) abre el mismo cuadro bajo el menú cuando el botón no aparece, por ejemplo en una página que ya está en tu idioma.
- Haz clic derecho en la página, lejos de un enlace, una imagen o unas palabras seleccionadas, y elige **Traducir al alemán** (el idioma al que traduces) o, mientras está traducida, **Mostrar original**.
- Selecciona unas palabras, haz clic derecho y elige **Traducir «…»** para traducir solo esas (hasta 5.000 caracteres): un cuadro de **Traducción** las muestra con su traducción, una opción **Traducir a** para probar otro idioma y **Copiar**.

Los nombres de los idiomas, en el botón y en las listas, están en el idioma de la app, con el nombre propio de cada idioma al lado.

**Qué se envía y a qué modelo.**

- Al traducir, las palabras de la página se envían, por partes, al modelo auxiliar de la app, el que escribe los títulos de las sesiones y las notas de la memoria ([Configuración → Agentes → Modelos → Modelo auxiliar](/settings?s=models&find=Helper%20model)); las palabras que seleccionas para traducir también van allí.
- En Automático, ese modelo es Claude Haiku a través de Claude Code, o si no Codex, ambos en línea, siempre que hayas iniciado sesión en ellos; si no, uno de tus modelos Custom. Un modelo propio en esta computadora mantiene las palabras aquí.
- Las imágenes y los inicios de sesión nunca se envían.
- Ocurre cuando pulsas **Traducir** o los elementos del menú y, para un idioma que hayas puesto en **Traducir siempre**, por sí solo cada vez que se carga una página: si una página contiene palabras que quieres mantener privadas, no la traduzcas (o pon un modelo de esta computadora como modelo auxiliar).
- Los agentes nunca ven nada de esto, y se les rechazan sus rutas.

Una página traducida también se muestra traducida en la [vista de lectura](/guide/web#reader-view).

### Palabras más sencillas

**Palabras más sencillas** reescribe el texto de una página con palabras más simples, en el propio idioma de la página y en el mismo lugar: el diseño, los enlaces y las imágenes se quedan. Haz clic derecho en la página de un artículo, lejos de un enlace, una imagen o unas palabras seleccionadas, y elige **Palabras más sencillas**: un cuadro bajo la barra de direcciones ofrece los niveles. O, en la [vista de lectura](/guide/web#reader-view), pulsa **Aa** y elige allí un nivel.

| Nivel | Qué hace |
|---|---|
| **Normal** | Lenguaje claro. Una idea por oración, las oraciones largas se dividen, palabras de uso diario. No se omite nada. |
| **Simple** | Oraciones cortas con palabras comunes, sin modismos, y los términos difíciles se explican en pocas palabras. |
| **Muy simple** | Oraciones muy cortas con las palabras más comunes. Un detalle puede fundirse con otro. |
| **Desactivado**, o **Mostrar original** | Devuelve cada palabra a como estaba. |

Mientras está activado, una etiqueta en la barra de direcciones dice **Palabras más sencillas** y el nivel (**Palabras más sencillas · Simple**); púlsala para ver los niveles, **Mostrar original**, cuánto se ha avanzado («Reescribiendo… 12 de 40 partes») y qué modelo lo hizo. Si no pudo hacerlo, el cuadro explica el motivo. Primero se reescribe lo que se ve en pantalla y después el resto, igual que al [traducir](/guide/web#translate-a-page). Una página se traduce o se simplifica, no ambas cosas.

**Un texto más simple puede omitir detalles: verifica lo importante.** Cada parte reescrita se comprueba antes de mostrarse: si pierde un número, un nombre, palabras citadas, una dirección o las palabras de un enlace, o si resulta mucho más corta o más larga, esa parte conserva sus propias palabras. Los fragmentos cortos, como botones y etiquetas, se dejan como están.

Si abres la vista de lectura mientras una página está simplificada, el artículo se simplifica allí. Al salir de la vista de lectura se devuelven a la página sus propias palabras, a menos que hubieras pedido la simplificación de la página antes de abrirla.

**Qué se envía y a qué modelo.** Al simplificar, las palabras de la página (en la vista de lectura, las del artículo) se envían, por partes, al modelo auxiliar de la app, igual que al [traducir](/guide/web#translate-a-page) ([Configuración → Agentes → Modelos → Modelo auxiliar](/settings?s=models&find=Helper%20model)). Solo ocurre cuando eliges un nivel. Las imágenes y los inicios de sesión nunca se envían, las pestañas privadas no tienen esta función y se rechazan las rutas de los agentes.

### Vista de lectura

En una página que tiene un artículo, como una noticia, una entrada de blog o una receta, aparece un botón con forma de libro (**Vista de lectura**) a la derecha de la barra de direcciones. Púlsalo y el artículo se muestra solo sobre la página, en una columna limpia: el sitio, el título, el autor, cuánto se tarda en leerlo («5 min de lectura») y la fecha, y luego el texto con sus imágenes, sin los menús, anuncios ni comentarios del sitio.

![Vista de lectura: una columna limpia con el título, el autor y el tiempo de lectura, y el panel Aa abierto](images/web-reader.webp)

- Vuelve a pulsar el botón (**Salir de la vista de lectura**) para regresar a la página, o elige **Menú** (⋯) → **Vista de lectura**, que aparece marcado mientras está activada.
- Abrir un enlace dentro de ella la cierra, igual que ir a cualquier otra página.
- Una página sin artículo que mostrar no tiene botón (y el elemento del menú aparece atenuado; si resulta que una página no tiene ninguno, una nota dice «Esta página no tiene ningún artículo para mostrar en la vista de lectura»).

Mientras la vista de lectura está activada, **Aa** (**Estilo de la vista de lectura**) abre las opciones de aspecto del artículo:

- **Tamaño del texto**, con **Texto más pequeño** y **Texto más grande**: de 14 a 28 (19 al principio).
- **Colores**: **Auto** (sigue el aspecto claro u oscuro de la app), **Oscuro**, **Claro** o **Sepia**.
- **Fuente**: **Serif** o **Sans**.
- **Palabras más sencillas**: **Desactivado**, **Normal**, **Simple** o **Muy simple**, para el artículo (consulta [Palabras más sencillas](/guide/web#simpler-words)).
- Al final, **Comprobar afirmaciones** (consulta [Comprobar afirmaciones](/guide/web#check-claims)).
- Bajo **Texto**:
  - **Lectura fácil**: letras algo separadas y palabras más distantes entre sí, líneas más altas, una columna más estrecha, párrafos bien separados, alineación a la izquierda y cursivas mostradas en negrita.
  - **Regla de lectura** (**Desactivado** o **Banda**): una banda de una línea de alto; el resto de la columna se atenúa. Sigue al puntero, **↑** y **↓** la mueven una línea, y sigue el final de una selección, de modo que el cursor de texto del teclado también la mueve.
  - **Hazme un quiz**, debajo de las demás: abre [Hazme un quiz sobre esta página](/guide/web#quiz-me-on-this-page) junto a la página.
  - **Explicar palabras difíciles**: el modelo auxiliar elige hasta 25 palabras y expresiones del artículo que pueden ser nuevas para ti, y cada una recibe un subrayado punteado. Haz clic en una, o ve hasta ella y pulsa **Enter**, para ver una frase sobre lo que significa; **Esc** la cierra. Solo vale para la pestaña en la que la activas.

**Tamaño del texto**, **Colores**, **Fuente**, **Lectura fácil** y **Regla de lectura** se aplican al instante y se guardan para todos los artículos. Las teclas de flecha, **Page Down** y **Espacio** desplazan el artículo (con la regla activada, **↑** y **↓** mueven la regla).

Nada sale de la pestaña a menos que pulses **Palabras más sencillas**, **Comprobar afirmaciones** o **Hazme un quiz**, o actives **Explicar palabras difíciles**: esas opciones envían el texto del artículo al modelo auxiliar (**Comprobar afirmaciones** también envía las palabras de cada afirmación a tu proveedor de búsqueda); lo demás se hace en el propio lugar de la página, sin ningún agente ni modelo.

### Modo Artículo

En una página que es un artículo científico, como uno de arXiv, la ACL Anthology, OpenReview, bioRxiv o medRxiv, o la página de una editorial o universidad que da los datos de un artículo, aparece una etiqueta **Artículo** en la barra de direcciones. La app lo detecta en tu computadora, a partir de lo que la página dice de sí misma; no se envía nada. Púlsala para abrir **Artículo** en [la columna junto a la página](/guide/web#the-column-beside-the-page):

- **El registro**: el título, los autores, el lugar de publicación y el año, el DOI o el id de arXiv, y el **Resumen**, tal como los da la página. Si la página no da un campo, así se indica.
  - Al pulsar la etiqueta, se busca el artículo para completar lo que falta, y la primera línea dice qué se envió y adónde, por ejemplo «Buscado por su DOI en doi.org, Crossref y OpenAlex».
  - En otra pestaña, donde no pulsaste la etiqueta, el panel muestra lo que dice la página y espera a que pulses **Buscarlo**.
- **Guardar en un proyecto**: lo guarda en la [Lista de lectura](/apps/t/reading-list), en el **Proyecto** que elijas (o en ninguno), con su **PDF del artículo** cuando el interruptor está activado.
  - El PDF se lee con tu inicio de sesión cuando está en el mismo sitio que la página (así funciona un artículo que te da tu biblioteca); si no, se obtiene de una copia abierta, hasta 50 MB.
  - **Permitir que los agentes de este proyecto lo lean** también incluye el PDF en el conocimiento del proyecto.
  - Guardar un artículo dos veces conserva un solo registro y lo completa.
- **Copia gratis**: dónde hay una copia abierta, cuando se conoce una (**Abrir** o **Guardar PDF**).
- **Citado por**: cuántas obras lo citan, según OpenAlex; púlsalo para ver diez de ellas, **Más citados** o **Más reciente**, cada una con **Abrir** y **Guardar**. OpenAlex limita cuánto se puede consultar al día; cuando se agota, el panel lo indica.
- **Ya tienes estos**: artículos de tu Lista de lectura con títulos parecidos a este, con su proyecto y estado. Esto se calcula en tu computadora. Cuando ya tienes este mismo artículo, la parte superior del panel indica dónde.
- **Copiar cita**: **BibTeX** o **APA**.
- **Preguntar sobre este artículo**: abre [Preguntar junto a la página](/guide/web#ask-beside-the-page) con el artículo adjunto como archivo: su registro y el texto de una copia abierta o, si no, lo que hay en la página. No se inicia nada hasta que envías tu pregunta.
- **Nunca en este sitio**: no vuelve a aparecer la etiqueta **Artículo** en este sitio. El menú contextual de la etiqueta también la tiene. Para deshacerlo, quita el sitio de **Sitios sin la etiqueta Artículo** en [Configuración del navegador](/guide/web#browser-settings).

**Qué se envía.** Nada hasta que pulsas la etiqueta (o **Buscarlo**). Una búsqueda envía solo el id de arXiv o el DOI del artículo o, si no, su título, a los servicios públicos que guardan registros de artículos (arXiv, doi.org, Crossref, OpenAlex). La dirección de la página, su texto y tus inicios de sesión no se les envían. Las pestañas privadas no tienen la etiqueta **Artículo**, y a los agentes se les rechazan las rutas del modo Artículo.

### Comprobar afirmaciones

Haz clic derecho en un artículo y elige **Comprobar afirmaciones**, o pulsa **Comprobar afirmaciones** al pie del panel **Aa** de la vista de lectura. Nunca se ejecuta por sí sola. Es para tu propio navegador en la app de escritorio, nunca para una [pestaña privada](/guide/web#private-tabs).

1. La primera vez, una tarjeta explica qué va a pasar: qué modelo recibe el texto del artículo, a qué [proveedor de búsqueda](/settings?s=search&find=Providers) se le consulta sobre hasta ocho afirmaciones, sin incluir el sitio de la propia página, y cuántas llamadas y búsquedas son aproximadamente.
2. Pulsa **Comprobar afirmaciones** en la tarjeta para continuar.
3. Se abre una columna junto a la página con una línea para el paso (**Leyendo…**, **Seleccionando afirmaciones…**, **Searching 3 of 8**, **Weighing 2 of 5**) y **Detener**.

Cada afirmación es una tarjeta:

- la afirmación en una frase propia (quién, qué, cuándo), y **En el artículo**, las palabras del propio artículo para expresarla;
- la evidencia: una cita de cada otro sitio que dice lo mismo o algo distinto, con el sitio, su fecha y un enlace que dio la búsqueda;
- por último, una línea: **Respaldado**, **Disputada** o **Evidencia insuficiente**, con el motivo, y **Mostrar en la página**. En **Disputada** se muestra como nota la propia línea del modelo sobre en qué difieren las fuentes.

Las afirmaciones se subrayan en la página, y también en la vista de lectura: con línea continua para **Respaldado**, ondulada para **Disputada** y punteada para **Evidencia insuficiente**, de modo que el color no es la única señal. Haz clic derecho en una para ver **Mostrar esta comprobación**. **Comprobar de nuevo**, arriba, la ejecuta otra vez; **Detener** termina una comprobación y los subrayados desaparecen.

**La línea la fija el código, nunca el modelo.**

- Una cita cuenta solo si se encuentra palabra por palabra en el resultado del que proviene.
- **Respaldado** necesita citas que digan lo mismo de al menos dos sitios distintos; dos resultados de un mismo sitio, o dos sitios que repiten la noticia de una misma agencia, cuentan como uno.
- **Disputada** necesita una cita que diga algo distinto y al menos dos resultados utilizables; cuando las fuentes dicen ambas cosas, se muestran las dos.
- Cualquier otro caso es **Evidencia insuficiente**, y es el resultado más común.
- Los resultados que repiten el artículo y el propio sitio de la página se dejan fuera.
- Al pie de la columna dice: esto es una búsqueda en otras páginas, no un veredicto. No hay puntuación ni valoración de ningún sitio.

**Profundizar** en una afirmación la entrega a la app **Informe de investigación profunda** (dice «Varios minutos, muchas llamadas al modelo; envía la afirmación, el título de la página y el sitio»); **Abrir el informe** aparece cuando termina.

**Qué envía, y solo cuando tú pulsas:**

- El texto del artículo (hasta 12.000 caracteres) va al [modelo auxiliar](/settings?s=models&find=Helper%20model) en la primera llamada.
- Después solo siguen cada afirmación y lo que se encontró para ella, y a tu proveedor de búsqueda solo llegan las palabras de la afirmación (dos consultas como máximo): con Naget Search son unos 4 créditos por búsqueda, y unas 10 llamadas al modelo y de 8 a 16 búsquedas por página.
- Si se agota la cuota del proveedor, la comprobación se detiene y la columna nombra las afirmaciones que quedaron sin comprobar.
- Un modelo en esta computadora mantiene local la parte del modelo; las búsquedas siguen yendo a tu proveedor.

Una comprobación se conserva para la página en esta computadora durante 30 días (las últimas 20 páginas), así que al pulsar de nuevo sobre las mismas palabras se muestra sin pagar dos veces. [Borrar tu historial](/guide/web#history) las elimina. A los agentes se les rechaza todo esto.

### Páginas oscuras

**Menú** (⋯) → **Páginas oscuras** (marcada mientras está activada), o **Páginas oscuras** en la [configuración del Navegador](/guide/web#browser-settings), muestra las páginas web en oscuro. Un sitio que tiene su propio aspecto oscuro lo usa, como cuando tu computadora está en modo oscuro; una página sin él se oscurece con el modo oscuro automático del propio navegador, de modo que sus fondos claros se vuelven oscuros y su texto, claro.

Al principio está desactivada, se aplica a todas las pestañas a la vez y no afecta a los navegadores de los agentes.

Algunas páginas se ven raras oscurecidas (imágenes, gráficos, colores que significaban algo). Para mostrar un sitio tal cual, haz clic en su candado y desactiva **Páginas oscuras en este sitio** (el interruptor aparece mientras Páginas oscuras está activada). Esos sitios figuran en **Sitios mostrados tal cual** en la configuración del navegador, donde la × junto a uno vuelve a mostrar ese sitio en oscuro.

### Leer más tarde

Aparta una página para cuando tengas tiempo. Solo se pueden apartar páginas web (http y https). Formas de añadir una:

- Abre **Menú** (⋯) → **Leer más tarde** y pulsa **Añadir esta página** en la parte superior del panel.
- Haz clic derecho en la página y elige **Leer esta página más tarde**, o en un enlace y elige **Leer enlace más tarde**.

Una nota dice «Añadida a Leer más tarde»; una página que ya está en la lista vuelve a quedar en espera, arriba del todo. Mientras la página en la que estás espera en la lista, el botón del panel dice **En tu lista**.

La lista aparece en dos lugares: en la columna de pestañas, como **Leer más tarde** (consulta [La columna de pestañas](/guide/web#the-tab-column)), y en un panel propio en la columna junto a la página: **Menú** (⋯) → **Leer más tarde** (el menú indica cuántas páginas esperan), o ve a [Leer más tarde](/browser?panel=later).

- Bajo su título, el panel tiene un cuadro, **Buscar en tu lista de Leer más tarde**, que reduce la lista a las páginas cuyo título o dirección contienen tus palabras.
- Las más nuevas primero; cada fila tiene el icono del sitio, el título de la página y, debajo, el sitio y cuándo la añadiste («Añadida hoy») o la marcaste como leída.
- Haz clic en una fila, o en **Abrir**, para abrir la página en una pestaña nueva.
- **Marcar como leída** la quita de la lista; **Mostrar leídas** (aparece cuando ya has leído alguna) devuelve las páginas que has leído, donde **Marcar como no leída** vuelve a dejar una en espera, y **Ocultar leídas** las guarda de nuevo.
- **Quitar** la olvida.
- Si no hay nada apartado, el panel dice «Nada apartado para leer más tarde».

Como tus marcadores, la lista es solo tuya: los agentes nunca la ven, y se les rechazan las rutas que la sirven.

### Historial

Pulsa **Ctrl+H**, o **Menú** (⋯) → **Historial**, o ve a [Historial](/browser?panel=history). El panel enumera las páginas que visitaste en tu propio navegador, de las más recientes a las más antiguas, por día («Hoy», «Ayer», luego la fecha), cada una con su hora, el icono del sitio, el título y la dirección.

- El cuadro de búsqueda, **Buscar en tu historial**, encuentra páginas por las palabras de sus títulos y direcciones.
- Haz clic en una página para abrirla en la pestaña abierta, o Ctrl+clic (⌘+clic en Mac) para abrirla en una pestaña nueva. **×** junto a una la quita del historial. **Mostrar anteriores** carga más.
- Una página cuyas palabras se conservan (consulta [Recordar lo que dicen las páginas](/guide/web#remember-what-pages-say)) tiene un **⋯** junto a su **×**: **Olvidar el texto de esta página** elimina lo que se conservó de lo que decía y no lo vuelve a conservar; la fila se queda en tu historial.
- **Cerradas recientemente** (cuando no estás buscando) enumera las pestañas que cerraste hace poco: haz clic en una para abrirla de nuevo. **Ctrl+Shift+T** abre la más reciente.
- **Borrar datos de navegación…** abre la configuración en esa parte.

Tu historial se queda en esta computadora, en la base de datos propia de la app, y solo lo aumenta tu propia navegación.

- Contiene páginas web y archivos, la página en la que termina cada pestaña y su título cuando se estabiliza.
- Las páginas de las [pestañas privadas](/guide/web#private-tabs) nunca se añaden, y una pestaña privada que cierras no aparece en **Cerradas recientemente**.
- Se conservan las últimas 20.000 páginas; las más antiguas salen primero.
- Los agentes nunca lo ven.
- Es de lo que se nutren las [sugerencias](/guide/web#suggestions) de la barra de direcciones.

Para traer el historial de tus otros navegadores, usa **Importar** al pie del panel (aparece cuando no estás buscando), igual que el panel de Marcadores.

1. El panel enumera los navegadores de esta computadora que tienen historial, los mismos que para los [marcadores](/guide/web#bring-in-bookmarks), con una fila por cada perfil cuando un navegador tiene varios, cada una con cuántas páginas entrarían («8.931 páginas»).
2. Pulsa **Importar** y entran sus últimas 20.000 páginas: cada una conserva su título, cuándo la visitaste por última vez, con qué frecuencia y cuántas veces escribiste su dirección, de modo que las [sugerencias](/guide/web#suggestions) de la barra de direcciones las ordenan como lo hacía ese navegador.
3. Una nota dice «Se importaron 8.931 páginas» cuando termina (o «Tu historial ya lo tiene todo»), y el panel dice «No se encontró ningún otro navegador con historial en esta computadora.» cuando no hay ninguno desde el que importar.

Las páginas que ya tienes conservan la visita más reciente y los contadores más altos, así que importar de nuevo no añade nada dos veces. Tu historial sigue conservando solo las últimas 20.000 páginas, y las más antiguas salen primero; todo se queda en esta computadora: los agentes nunca lo ven.

Algunos navegadores necesitan un paso previo:

- Un navegador que bloquea su historial mientras está abierto dice «Cierra Google Chrome y vuelve a intentarlo: bloquea su historial mientras está abierto»; ciérralo y pulsa **Importar** de nuevo. Firefox puede seguir abierto.
- Safari guarda su historial donde macOS lo protege, igual que sus marcadores. Hasta que lo permitas, su fila dice «Hydor no puede leer el historial de Safari: permítelo en Configuración del Sistema → Privacidad y seguridad → Acceso total al disco».
  - Su fila muestra **Abrir Configuración del Sistema** en lugar de **Importar**: abre Configuración del Sistema → Privacidad y seguridad → Acceso total al disco, donde activas Hydor (añádelo con **+** si no aparece).
  - Cuando vuelves a Hydor, comprueba de nuevo y aparecen el recuento de Safari e **Importar**.
  - Si aun así no puede leer Safari, la fila añade «¿Lo permitiste? Puede que macOS necesite que reabras Hydor primero: cierra Hydor y ábrelo de nuevo.»

Los archivos que descarga tu navegador también se guardan en una lista: el nombre de cada uno, dónde se guardó y la dirección de la que vino, los últimos 5.000.

- **Borrar datos de navegación** con **Historial de navegación** marcado borra también esa lista, los [precios registrados en tus visitas](/guide/web#price-history-and-alerts), las [comprobaciones de productos](/guide/web#check-a-product) y las [comprobaciones de afirmaciones](/guide/web#check-claims), para el mismo intervalo de tiempo (los archivos se quedan donde se guardaron). Una página, marcador o descarga que desaparece se lleva consigo su lugar en la búsqueda por significado.
- El cuadro de búsqueda (Ctrl+K) encuentra tu historial, marcadores, descargas, los [chats de IA](/guide/web#ai-chat-sites) que conservas y, con [Recordar lo que dicen las páginas](/guide/web#remember-what-pages-say) activado, las **Páginas que lees**, por sus palabras y por de qué tratan, en **Navegador** dentro de **Buscar en** (consulta [Busca todo con Ctrl+K](/guide/start#search-everything-with-ctrlk)).
- Los agentes nunca ven tu historial, marcadores ni descargas; los chats de IA que conservas sí pueden buscarlos.

### Destacados

Marca palabras en una página y se quedan marcadas. Selecciona unas palabras, haz clic derecho y elige **Resaltar**: se marcan al instante, en un amarillo suave que se lee bien también en páginas oscuras, y se conservan. Cada vez que vuelves a abrir esa página se encuentran las palabras y se marcan, y otra vez un momento después en una página que construye su contenido tras cargarse.

Haz clic derecho dentro de un resaltado y elige **Quitar resaltado** para eliminarlo. Las palabras de la propia página no cambian, solo se envuelven, así que al copiar texto de una página se obtienen las mismas palabras.

- Una página es la misma página sin importar lo que siga a su dirección: un `#fragment` o parámetros de seguimiento (`utm_…`, `fbclid` y similares) no importan, y `http`, `https` y `www.` cuentan como uno.
- Cada resaltado conserva sus palabras, un poco del texto anterior y posterior (para encontrar el lugar correcto cuando las mismas palabras aparecen dos veces), el título de la página, cuándo lo hiciste y, si la añades, una nota.
- Una página que tiene resaltados muestra una pequeña marca amarilla en **Menú** (⋯), y **Menú** (⋯) → **Destacados** indica cuántos hay. Abre la columna junto a la página con los resaltados de esa página, o ve a [Destacados](/browser?panel=highlights). Cada uno tiene:
  - **Mostrar en la página**, que se desplaza hasta él;
  - **Copiar**, que copia sus palabras;
  - **Añadir una nota** (o **Editar la nota**), que escribe una nota que aparece cuando apuntas al resaltado en la página;
  - **Eliminar**, que lo quita.
- **Preguntar a un agente sobre esto** empieza una sesión con la dirección de la página y sus resaltados citados, con tus notas.
- Las palabras que ya no se pueden encontrar (la página cambió) se quedan en la lista y simplemente no se marcan.
- Un resaltado admite hasta 5.000 caracteres y una página hasta 500 resaltados.
- Las palabras en un campo de texto y las partes ocultas de una página no se marcan. Tampoco las palabras en un marco dentro de la página (otra página mostrada en ella): ahí el menú no tiene **Resaltar**. Las palabras dentro de los componentes propios de una página se marcan como cualquier otra.

Tus resaltados se quedan en esta computadora, en la base de datos propia de la app, y los agentes nunca los ven: las rutas para ellos rechazan a los agentes. Solo llegan a un agente cuando pulsas **Preguntar a un agente sobre esto**, y entonces solo se envían la dirección de esa página y sus resaltados.

### Avisarme cuando…

Vigila una página, o una parte de ella, y recibe un aviso en tu teléfono y en tu computadora cuando cambie como tú indiques: un precio por debajo de una cantidad, una entrada que vuelve a estar a la venta, citas que se abren, una calificación que se publica. En tu navegador, haz clic derecho en una página y elige **Vigilar esta página…**, o haz clic derecho en unas palabras o en una imagen (o selecciona primero las palabras) y elige **Vigilar esta parte…**.

El formulario se abre en la columna junto a la página, con un círculo alrededor de la parte elegida:

- **Parte vigilada** muestra lo que se vigila, con sus palabras; **Ampliar** y **Reducir** la hacen más grande o más pequeña.
- **Avisarme cuando** recibe lo que escribas con tus propias palabras: “precio por debajo de 300 €”, “vuelve a haber existencias”, “ya no contiene ‘agotado’” o “se abren citas en enero”. La línea de debajo indica cómo se interpreta. Si lo dejas vacío, te avisamos de cualquier cambio.
  - Los precios, las existencias y las palabras que aparecen o desaparecen se comprueban sin un modelo.
  - Para cualquier otra cosa, el [modelo auxiliar](/settings?s=models&find=Helper%20model) de la app lee el texto anterior y el nuevo de la parte cuando cambia y decide (como máximo 6 veces al día por vigilancia y 30 al día en total; después de eso te avisamos del cambio sin una valoración).
- **Con qué frecuencia** se comprueba va de **Cada 15 minutos** a **Una vez al día**, y **Hasta que** indica cuándo se detiene: **Me avisa una sola vez**, **Seguir vigilando** o **Una fecha**.
- El recuadro del final indica dónde se comprobará, después de una comprobación de prueba. Cuando ambas opciones funcionan, puedes elegir.
  - Una página **Comprobada en el servidor de Hydor** se comprueba también con la ventana de la app cerrada.
  - Una página que el servidor lee de forma distinta, porque la dibujan scripts o requiere tu inicio de sesión, se **Comprueba solo mientras esta app está abierta**: se carga en la app de escritorio con tus propios inicios de sesión y espera mientras la app está cerrada.

Pulsa **Empezar a vigilar**. La primera comprobación es el punto de partida: solo te avisamos de lo que cambie después (un precio que ya está por debajo de tu cantidad te avisará la próxima vez que llegue a ella).

Llega una nota cuando la condición empieza a cumplirse, con una frase sobre lo que cambió (“El precio pasó de 329 € a 289 €”): como notificación en los dispositivos en los que activaste las notificaciones, en esta computadora y en tu [Bandeja de entrada](/inbox), donde **Descartar** la aparta. Un precio debe volver a superar tu cantidad en un 1 % para que pueda avisarte de nuevo.

**Menú** (⋯) → **Vigilancias** (con cuántas están activas) las enumera, o ve a [Vigilancias](/browser?panel=watches).

- Cada una muestra lo que lee ahora, su condición, cuándo se comprobó y su estado: **Vigilando**, **Espera a la app**, **En pausa** o **Hecho**. Haz clic en una para ver su registro de comprobaciones.
- Su **⋯** tiene **Comprobar ahora** (como máximo una vez por minuto), **Editar**, **Pausar** o **Reanudar** (**Volver a vigilar** cuando ya está hecha), **Abrir página** y **Eliminar**, que se lleva consigo su registro.
- En tu teléfono, una nota abre la lista de tus vigilancias, donde también puedes pausarlas, editarlas y eliminarlas.

Cómo se comportan las comprobaciones:

- Las comprobaciones son visitas educadas: nunca con más frecuencia que cada 15 minutos, de una en una por sitio, esperando cuando un sitio lo pide y espaciándose tras los fallos.
- Los relojes, los contadores y los anuncios que cambian en cada carga se detectan y se dejan fuera (la segunda comprobación, un minuto después de la primera, ayuda con eso). Una vigilancia que cambia cada vez sin nada estable lo indica, con **Acotar**.
- Una vigilancia se pausa sola después de cinco comprobaciones seguidas fallidas, o cuando su parte no se encuentra tres veces seguidas. Un sitio que pide verificar que hay una persona no se esquiva: comprueba esa vigilancia en la app, con tus propios inicios de sesión.
- Puede haber 100 vigilancias activas, 20 de ellas en un mismo sitio. Las pestañas privadas no se pueden vigilar.

Las vigilancias son solo tuyas: no están entre las [tareas programadas](/guide/tasks), y los agentes nunca las ven ni ven sus rutas.

### Historial de precios y alertas

En una página que informa a los buscadores sobre su producto, como hacen las páginas de muchas tiendas, el precio y las existencias se recuerdan cuando la visitas (nunca en una [pestaña privada](/guide/web#private-tabs)). Cuando hay algo que decir, aparece un pequeño chip al final de la barra de direcciones:

- el precio con cómo se movió (“289 €”, una flecha y “40 €”);
- **Vigilando** con lo que pediste;
- o, cuando una [comprobación de producto](/guide/web#check-a-product) de la última semana encontró el mismo artículo más barato en otra tienda, ese precio (“260 € en otro sitio”).

Es uno de los chips de la página: se muestran como máximo dos, los demás se enumeran en el recuadro del candado, y una ventana estrecha enumera ahí el precio. Púlsalo para ver:

- los precios registrados, como una línea (apunta a un punto para ver su fecha y tienda), con el **Precio más bajo** y el **Precio más alto**. El mismo producto en dos tiendas comparte un único historial. El pie indica qué es, por ejemplo “Registrado por ti: 14 visitas desde el 2 de oct.”: tu propio historial, no todos los precios que el producto haya tenido.
- **Avisarme cuando el precio esté por debajo de**, con un 5 % menos que el precio de hoy ya rellenado, y luego **Empezar a vigilar**.
- **Avisarme cuando vuelva a haber existencias**, mientras esté agotado.
- **Comprobar este producto**, que lo compara con otras tiendas y reúne lo que dicen otros (consulta [Comprobar un producto](/guide/web#check-a-product)).
- **Olvidar este producto**, que elimina lo registrado sobre él y su comprobación (sus vigilancias se quedan en la lista).

Estas alertas son vigilancias, como las de [Avisarme cuando…](/guide/web#tell-me-when): se comprueban cada hora, te avisan una sola vez y se cambian o eliminan en **Vigilancias**. Sus comprobaciones se suman al historial, así que un producto vigilado construye uno sin visitas.

En la página de un producto que aún no tiene chip, **Vigilar esta página…** ofrece **El precio**, **Las existencias** o **Las palabras de la página** (y **¿Qué precio?** cuando la página tiene varios, como las tallas). Cuando señalas un precio que coincide con los datos de la tienda, lo que se vigila son los datos; cuando difiere, el formulario lo indica y vigila lo que ves.

Algunas tiendas no publican datos del producto (sus páginas no tienen chip): ahí funciona **Vigilar esta parte…**. Los precios registrados se quedan en esta computadora; [borrar tu historial](/guide/web#history) borra los de tus visitas.

### Comprobar un producto

En la página de un producto, haz clic derecho y elige **Comprobar este producto**, o pulsa el chip del precio y luego **Comprobar este producto**. Se abre una columna junto a la página y se rellena con cuatro partes a medida que llegan, cada una indicando lo que está haciendo. Es para tu propio navegador en la app de escritorio, nunca para una [pestaña privada](/guide/web#private-tabs).

- **El mismo artículo en otros sitios**: otras tiendas, cada una con su precio, si tiene el artículo y un enlace sencillo, o **precio no leído** cuando una tienda no ofrece datos.
  - Una tienda que publica el código de barras (GTIN) de la página, o su número de pieza y su marca, vende el mismo artículo; una que coincide solo en la marca y en las palabras del modelo se marca como **Probablemente el mismo artículo**.
  - Los parecidos se dejan fuera: otro número de modelo, otro tamaño, un Pro o un Max, una funda o una pieza de repuesto. También se dejan fuera la propia tienda de la página (incluso con la dirección de otro país) y un sitio con nombre parecido al del fabricante con una letra cambiada.
  - No se convierte ninguna moneda y no se cuenta el envío.
- **Lo que dicen los propietarios**: algunos puntos de debates y reseñas independientes, cada uno con una línea breve citada de su fuente y un enlace a ella. Un punto cuya cita no se encuentra en su fuente no se muestra.
- **Fallas conocidas y retiros**: retiros de la lista de la Comisión de Seguridad de Productos de Consumo de EE. UU. cuya marca y palabras del modelo son las del producto, y fallas encontradas mediante búsqueda, cada una con su cita (**citado del extracto de la búsqueda** marca una tomada solo del resultado de la búsqueda).
  - Los retiros de otras regiones se buscan solo mediante búsqueda. Que no se encuentre ninguno no demuestra que no exista.
- **¿Parecen reales las reseñas?**: recuentos, no un veredicto. Cada uno indica lo que puede y no puede significar, o **No hay suficiente para decir**. Muestra:
  - las estrellas de la página junto a las de otras tiendas y de otros reseñadores;
  - cómo se distribuyen las estrellas y si muchas reseñas llegaron en pocos días (cuando los datos de la página enumeran al menos 30);
  - cuántas de las reseñas de la página dicen que fueron gratuitas, recompensadas o no verificadas (cuando se muestran al menos 20).

No hay puntuación ni calificación, y no se llama falso a ningún vendedor. Al final: los enlaces son las direcciones propias de las tiendas sin rastreo, Hydor no les añade nada y no gana nada con ellos; después, cuántos puntos se dejaron fuera y qué usó la comprobación.

**Qué envía, y solo cuando pulsas:**

- El nombre, la marca, el código de barras y el número de pieza del producto van a tu [proveedor de búsqueda](/settings?s=search&find=Providers) (4 o 5 búsquedas; con Naget Search unos 3 créditos cada una, es decir, unos 15 por comprobación), y algunas búsquedas mencionan tu país, tomado de [Sobre ti](/settings?s=apps&find=About%20you).
- El servidor de Hydor obtiene hasta 14 páginas de tiendas y reseñas y envía sus pasajes al [modelo auxiliar](/settings?s=models&find=Helper%20model) (normalmente una pregunta, dos como máximo).
- El nombre de la marca va a la lista de retiros de EE. UU.
- No se envían la dirección de la página, tu cuenta ni tu historial.

Una comprobación tarda desde un cuarto de minuto hasta un par de minutos, la mayor parte mientras el modelo escribe. Su resultado se conserva 7 días en esta computadora: al pulsar de nuevo se muestra sin nuevas búsquedas, **Comprobar de nuevo** en la parte superior la ejecuta otra vez, y [borrar tu historial](/guide/web#history) u **Olvidar este producto** la elimina.

### Hazme un quiz de esta página

En una página que tiene un artículo (o un video de YouTube, ver más abajo), haz clic derecho y elige **Hazme un quiz de esta página**, o abre **Aa** en la [vista de lectura](/guide/web#reader-view) y pulsa **Hazme un quiz** al final. Se abre una columna junto a la página. Es para tu propio navegador en la app de escritorio, nunca para una [pestaña privada](/guide/web#private-tabs).

La primera línea indica adónde van las palabras: **El texto del artículo fue a** el [modelo auxiliar](/settings?s=models&find=Helper%20model), como Claude Haiku.

- Se leen hasta 12.000 caracteres en una llamada, y un artículo más largo en hasta tres (36.000 caracteres en total; la columna indica cuándo se dejó fuera el final de una página larga).
- El modelo crea hasta 10 **tarjetas** (una pregunta y su respuesta, o una frase con un hueco) y **5 preguntas** con cuatro opciones, cada una con el pasaje de donde salió.
- Un elemento cuyas palabras citadas no están en ese pasaje se descarta, y la columna indica cuántos (“1 omitido: su cita no está en la página”), de modo que nada de la lista es algo que la página no dijo.

Lo que puedes hacer con ellas:

- **Las tarjetas**: cada una está marcada. Desmarca la que no quieras, **Editar** su pregunta o su respuesta, abre **De la página** para leer el pasaje con su cita en negrita, o pulsa **Mostrar en la página**, que marca el pasaje en la página durante unos segundos (no se guarda nada).
- **Añadir al mazo**: elige un mazo, o **Nuevo mazo**, con el nombre de la página y en un **Proyecto** si eliges uno.
  - El mazo que usaste por última vez para un sitio se elige la próxima vez. Una tarjeta cuya pregunta ya tiene un mazo no se añade dos veces.
  - Después de tu primer mazo, una línea bajo las tarjetas ofrece **Recordármelo**, que activa el recordatorio de más abajo. Luego **Abrir Estudio** va a [Estudio](/guide/web#study).
- **Hacer el quiz**: las cinco preguntas, una por una, con **Comprobar** y la razón después de cada una. Una pregunta que fallaste tiene **Añadir como tarjeta**, que la pone en el mazo como tarjeta.
- **Crearlas de nuevo** pregunta al modelo una vez más y descarta lo que mostraba la columna.

**Un video de YouTube.** En una página de reproducción de YouTube, la misma opción del clic derecho lee los subtítulos del video en lugar de un artículo, y la primera línea dice **Los subtítulos del video fueron a** el modelo.

- Para leerlos pulsa el propio botón **Show transcript** de la página, espera hasta tres segundos, lee las líneas y vuelve a cerrar el panel; no se pulsa nada más de la página.
- Los subtítulos se cortan en ventanas de unos 45 segundos, y cada tarjeta y pregunta muestra el momento en que empieza su ventana, junto a **De la página** (1:23).
- No hay **Mostrar en la página** para un video, y en [Estudio](/guide/web#study) **Abrir la página** abre el video en ese segundo.
- Un video sin transcripción dice “Este video no tiene subtítulos que leer”.

**Crear tarjetas a partir de los resaltados.** En la columna de [Resaltados](/guide/web#highlights), **Crear tarjetas** crea tarjetas a partir de los resaltados de esta página, de las palabras que marcaste y las notas que escribiste (hasta 40 resaltados y 12.000 caracteres, en una llamada); en la lista de todos tus resaltados, el grupo de cada página también la tiene. Bajo el botón, una línea indica las palabras de quién van a qué modelo antes de que pulses. El pasaje de la tarjeta es el propio resaltado.

**Qué se envía, y solo cuando pulsas.** El texto del artículo (o las palabras y notas de los resaltados que elegiste) va al modelo auxiliar, y nada más: ni la dirección de la página, ni tus inicios de sesión, ni tu historial. Las tarjetas se quedan en esta computadora. **Configuración → Notificaciones → Estudio** tiene el recordatorio y cuántas tarjetas nuevas muestra la página al día. A los agentes se les rechazan las rutas de Hazme un quiz y de Estudio.

### Estudio

[Estudio](/study) es donde esperan las tarjetas que guardaste. No tiene un lugar en la barra de iconos: llega desde **Abrir Estudio** en la columna de Quiz, desde el cuadro de búsqueda (Ctrl+K, escribe “Estudio”) o desde el recordatorio. En un teléfono es la misma página, con una tarjeta por pantalla.

- **Mazos**: cada uno muestra sus tarjetas y cuántas hay por repasar, con **Revisar**, un lápiz para cambiarle el nombre y una papelera para eliminarlo con sus tarjetas. Pulsa un mazo para ver sus tarjetas, encontrar una por sus palabras, editar su pregunta o respuesta, o eliminarla. **Revisar N tarjetas**, arriba, repasa todos los mazos.
- **Revisar**: la pregunta; **Mostrar respuesta** (**Espacio** o **Enter**); después la respuesta, el pasaje de donde viene y **Abrir la página**, que abre la página en tu navegador con el pasaje marcado.
  - Luego indica qué tan bien la sabías: **Otra vez**, **Difícil**, **Bien** o **Fácil** (**1**, **2**, **3**, **4**).
  - La tarjeta vuelve cuando estás a punto de olvidarla: una tarjeta nueva se ve de nuevo en uno o diez minutos, y después a los días, luego a las semanas. Una tarjeta que fallaste vuelve en la misma sesión de estudio.
  - **Parar por ahora** deja el resto para más tarde.
- **Cómo se programa.** La programación es FSRS-6, el planificador detrás del modo más reciente de Anki, escrito dentro de la app y contrastado con su referencia mediante una prueba; busca que recuerdes el 90 % de lo que toca repasar. Se calcula en tu computadora, así que una computadora y un teléfono que la usan comparten una misma programación.
- **Tarjetas nuevas al día**: 10 al principio, el máximo de tarjetas nuevas que la página muestra cada día (**Configuración → Notificaciones → Estudio → Tarjetas nuevas al día**). Las tarjetas pendientes siempre se muestran.

**El recordatorio.** Desactivado al principio. Activa [**Tarjetas por repasar**](/settings?s=notifications&find=Cards%20to%20review) y la app envía una notificación al día, a la hora que elijas, cuando hay al menos 5 tarjetas pendientes o nuevas, y ninguna si ya repasaste ese día. Lleva una cifra, nunca las palabras de una tarjeta, llega a tu teléfono y a las notificaciones de la app de escritorio, y abre Estudio.

Tus mazos, tarjetas y repasos están en la base de datos propia de la app en esta computadora. No son notas de memoria ni documentos de conocimiento, **Borrar datos de navegación** no los borra, y a los agentes se les rechazan sus rutas: lo que estudias muestra lo que lees.

### Sitios de chat de IA

En [ChatGPT](https://chatgpt.com), [Claude](https://claude.ai) y [Gemini](https://gemini.google.com), tu propio navegador puede guardar tus conversaciones en esta computadora e insertar en un mensaje lo que Hydor sabe de ti. Ambas funciones están desactivadas hasta que las actives para ese sitio: en el [candado](/guide/web#the-padlock) del sitio, o en [Configuración del navegador](/browser?panel=settings) → **Sitios de IA**. Ninguna funciona en una [pestaña privada](/guide/web#private-tabs), y nunca se envía nada por ti.

**Guardar mis chats.** Con esta opción activada, las conversaciones que tienes o abres en ese sitio se guardan como **Chats de IA**.

- Mientras una conversación es la página al frente, sus palabras se leen cada 15 segundos, una vez que termina una respuesta: las tuyas y las respuestas, como texto (no archivos, imágenes ni lo que imprimió el código).
- Solo se leen las páginas que abres, no se descarga nada del sitio y no se consulta ningún modelo.
- Los chats temporales (los chats temporales de ChatGPT y Gemini, los chats de incógnito de Claude) nunca se guardan, ni tampoco los enlaces compartidos y otras páginas.
- Una conversación larga que solo muestra una parte de sí misma se reconstruye a medida que te desplazas por ella.

Qué puedes hacer con los chats:

- **Encontrarlos.** **Menú** (⋯) → **Chats de IA**, o [Chats de IA](/browser?panel=chats) (el menú lo muestra cuando un sitio guarda chats, o ya hay alguno guardado), los lista por día, cada uno con su sitio, título y primera pregunta.
  - **Buscar en tus chats de IA** los encuentra por sus palabras y, con la [búsqueda por significado](/guide/memory#search-by-meaning) activada, por el tema del que tratan. El cuadro de búsqueda (Ctrl+K) también los encuentra, en **Chats de IA**.
- **Leer y anotar.** Abre uno para leerlo.
  - **Recordar esto** (el botón de un mensaje) crea una nota con él: las palabras que seleccionaste en el mensaje, o todo el mensaje, hasta 500 caracteres, que puedes editar antes. Elige **Tus notas** o un proyecto, y **Guardar nota**.
  - El historial de la nota dice “De un chat de Claude del 3 de diciembre”. Nada se anota por sí solo.
- **Abrir u olvidar.** **Abrir en su sitio** abre de nuevo la conversación. **Olvidar este chat** lo elimina de esta computadora y nunca lo vuelve a guardar, ni siquiera si lo abres; la conversación en el sitio queda como está.
- **Los agentes pueden buscarlos.** Tus agentes pueden buscar en los chats que guardas, cuando sea útil, sin preguntar: reciben los intercambios que coinciden, cada uno con su sitio, título y fecha. No se les da nada más de tu navegación, y lo que nunca se guardó (pestañas privadas, chats temporales, sitios con el interruptor desactivado) no está ahí para encontrarse.
- **Cuánto tiempo se conservan.** Los chats se guardan durante dos años, 5.000 como máximo, y los más antiguos se van primero.
  - [Configuración del navegador](/browser?panel=settings) → **Borrar datos de navegación** → **Chats de IA** los elimina (los que cambiaron en el intervalo de tiempo que elijas).
  - Desactivar un interruptor deja de guardar los chats de ese sitio; los que ya se guardaron permanecen hasta que los olvides o los borres.
- **Las conversaciones anteriores** vienen de la exportación que ChatGPT o Claude te envían por correo: marca **Conservar también las conversaciones** en [Traer de otros asistentes](/guide/memory#bring-in-from-other-assistants).

**Añadir lo que Hydor sabe.** Con esta opción activada, aparece un chip **Añadir lo que Hydor sabe** en la barra de direcciones de ese sitio, y un clic derecho en el cuadro de mensaje lo ofrece. Cualquiera de los dos abre una columna junto a la página:

1. Lee lo que hay en el cuadro de mensaje, y luego muestra líneas de [tu perfil](/guide/memory#your-profile) y notas que encajan con lo que escribiste, con las cinco primeras marcadas. Las notas de un proyecto solo aparecen cuando lo eliges en **Notas de un proyecto**. La coincidencia se calcula en esta computadora; no se consulta ningún modelo.
2. Debajo está el texto que se insertará, que puedes cambiar, con su longitud. Al principio es de 1.200 caracteres como máximo (**Máximo de caracteres insertados en un mensaje** en **Sitios de IA** lo fija entre 600 y 4.000). Se le quitan las claves, las contraseñas y todo lo que esté en tu bóveda.
3. **Insertar en el cuadro** lo pone antes de tus palabras, y **Copiar** lo copia en su lugar.
   - No se pulsa ni se hace clic en nada de la página: tú lo lees y lo envías, y la línea bajo el texto dice a qué sitio irá cuando lo hagas.
   - Cuando el texto no se puede insertar, se copia por ti (“No se pudo insertar: se copió en su lugar”).

**Volver a leer el cuadro** (la flecha en la parte superior de la columna) lee el cuadro después de que escribas más.

**Cuando un sitio cambia.** Lo que Hydor sabe sobre las páginas de cada sitio se actualiza desde el repositorio público de la app, sin esperar a una nueva versión (la solicitud no contiene nada tuyo).

- Si la página de una conversación no da mensajes tres veces seguidas, **Guardar mis chats** se detiene ahí en lugar de guardar medio chat.
- El candado y la configuración dicen entonces “Hydor no puede leer ChatGPT ahora mismo; Añadir lo que Hydor sabe sigue funcionando”, con **Copiar detalles** para pegar en un informe (sin ninguna dirección ni palabras tuyas).
- Desactivar y volver a activar el interruptor lo intenta de nuevo.
- **Eliminar** bajo **Cookies y datos del sitio** en el candado, o borrar **Cookies y datos del sitio**, desactiva los interruptores del sitio.

### Recordar lo que dicen las páginas

Desactivado al principio. Actívalo en [Configuración del navegador](/browser?panel=settings) → **Páginas** → **Recordar lo que dicen las páginas**, y tu propio navegador guarda las palabras de las páginas que lees, en esta computadora, para que puedas encontrar una página por algo que dijo y no solo por su título: un número en una tabla, el nombre de una biblioteca, una frase que recuerdas a medias.

- **Qué cuenta como leído.**
  - La página al frente, en una pestaña que no es [privada](/guide/web#private-tabs) y que se está mostrando, cuenta como leída tras 30 segundos en ella, o cuando te has desplazado una cuarta parte hacia abajo.
  - En la [vista de lectura](/guide/web#reader-view) cuenta de inmediato, y también una página que resaltas, guardas (el botón **Guardar**) o pones en [Leer más tarde](/guide/web#read-later).
  - La página de resultados de un buscador, la página de inicio de un sitio y cualquier cosa que no sea una página web nunca se leen. Una página con muy poco texto, o hecha sobre todo de enlaces, conserva solo su título y dirección.
- **Qué se guarda.**
  - El texto de la página tal como lo muestra tu navegador (el artículo, cuando la página lo tiene), hasta 60.000 caracteres, dividido en pasajes de unos mil caracteres, en la base de datos propia de la app junto a tu historial.
  - Una página que lees de nuevo cambia de día; su texto se reemplaza solo cuando cambió más de una décima parte.
  - No se descarga nada del sitio, no se consulta ningún modelo y nada sale de esta computadora.
  - Con la [búsqueda por significado](/guide/memory#search-by-meaning) activada, cada pasaje recibe además un vector, creado aquí y guardado aparte; va con la página.
- **Qué nunca se guarda.**
  - Páginas en pestañas privadas, páginas que muestran un campo de contraseña, tarjeta o código de un solo uso, páginas que no se cargaron, direcciones locales y de intranet, y los sitios de chat de IA (sus chats se guardan aparte, en [Guardar mis chats](/guide/web#ai-chat-sites)).
  - Los sitios de una lista que viene con la app: correo, banca y pagos, historiales de salud, cuentas de impuestos y de gobierno, apps de chat de otras personas, administradores de contraseñas, y páginas de cuentas y de inicio de sesión. Un sitio de esa lista solo se guarda cuando activas su propio interruptor en su candado.
  - Tu propia lista es **Sitios nunca recordados** en la configuración: escribe un sitio y pulsa **Añadir**; la × quita uno.
- **Dónde aparece.** Las [sugerencias](/guide/web#suggestions) de la barra de direcciones muestran una página por la línea que coincidió, y el cuadro de búsqueda (Ctrl+K) lista **Páginas que lees** bajo **Navegador** en **Buscar en**; mientras la opción está desactivada, ese grupo lo indica y **Abrir** te lleva a la configuración.
- **Cada sitio.** Mientras la opción está activada, el [candado](/guide/web#the-padlock) tiene **Recordar aquí lo que dicen las páginas**, un interruptor para el sitio en el que estás, con una línea que lo indica cuando la lista retiene el sitio.
  - Desactivar un sitio deja de guardar sus páginas y oculta las guardadas: no se buscan ni se muestran. Tampoco se eliminan; eso lo hace **Olvidar todo el texto de las páginas**.
- **Olvidar.**
  - **Olvidar el texto de esta página** en el menú **⋯** de una fila del [Historial](/guide/web#history) elimina las palabras, los pasajes, las entradas de búsqueda y los vectores de esa página, y la página no se vuelve a guardar hasta que borres todo el historial.
  - **Olvidar todo el texto de las páginas** en la configuración lo hace con todas las páginas, y antes dice qué elimina; la configuración también muestra cuántas páginas, pasajes y cuánto texto se guardan.
  - Quitar una página de tu historial, borrar el historial de un intervalo de tiempo en **Borrar datos de navegación** y el recorte propio del historial (las páginas más antiguas se van primero) eliminan también el texto de esas páginas. Nada de una página eliminada permanece en el archivo de la base de datos.
- **Tus agentes pueden buscarlo**, cuando sea útil, sin preguntar, con la misma herramienta `reading_search` que encuentra tus [chats de IA](/guide/web#ai-chat-sites) (su tipo **pages**): cada resultado es un pasaje con el título de la página, su dirección y el día en que la leíste, de la misma búsqueda que usa la barra de direcciones.
  - Se les describe como tu propia lectura. No reciben nada de las pestañas privadas, de los sitios de la lista ni de los sitios que desactivaste, y las rutas detrás de la configuración y del panel Historial rechazan a los agentes.

### Zoom y exportación de páginas

Haz clic en cualquiera de las páginas de la vista dividida de Tauri para que la barra de direcciones, la búsqueda y los atajos sigan ese panel. Buscar en la página usa inmediatamente el panel que recibió el atajo, aunque la selección de pestaña siga actualizándose. Los cambios rápidos conservan el último panel enfocado; cerrar la vista dividida descarta los cambios de foco pendientes.

En Tauri, **Zoom** y ⌘+/⌘−/⌘0 cambian el diseño de la página sin cambiar el tamaño del panel. Las páginas del mismo sitio comparten tu elección mientras el navegador esté abierto. Las pestañas privadas tienen valores separados que se olvidan al cerrar la última. **Restablecer zoom** usa tu valor predeterminado guardado en los ajustes del navegador. Al redimensionar el panel se conservan el zoom y la posición del puntero, sin reescribir los estilos del sitio.

En la vista previa de Tauri, **Menú → Captura de pantalla o PDF** guarda en Descargas un PNG del área visible, de toda la página o un PDF. Las capturas completas se limitan a 16.384 píxeles CSS por dirección y se reducen a un máximo de 32 millones de píxeles; cada archivo tiene un límite de 32 MB. No se copian al portapapeles. La exportación se detiene si la pestaña navega o se entrega a un agente. Las exportaciones explícitas desde pestañas privadas crean archivos sin añadirlos al historial.

### Configuración del navegador

**Menú** (⋯) → **Configuración**, o [Configuración → Navegador → Tu propia navegación → Configuración del navegador](/settings?s=browser&find=Browser%20settings), o [Configuración del navegador](/browser?panel=settings), abre un panel con estas partes, de arriba abajo:

![El panel de configuración del navegador: página de inicio, motor de búsqueda, atajos de búsqueda y los primeros interruptores](images/web-settings.webp)

- **Página de inicio**: la dirección web que abren el botón de Inicio y las pestañas nuevas (al principio, https://www.google.com/). **Usar la página actual** la establece como la página en la que estás.
- **Motor de búsqueda**: con qué busca la barra de direcciones: Google (al principio), DuckDuckGo, Bing, Brave, Ecosia, Startpage o **Custom**, una dirección propia con %s donde van tus palabras, como `https://example.com/search?q=%s`.
- **Atajos de búsqueda**: escribe un atajo, un espacio y tus palabras en la barra de direcciones para buscar en ese sitio.
  - Los habituales son `yt` (YouTube), `wiki` (Wikipedia), `gh` (GitHub), `scholar` (Google Scholar), `arxiv` (arXiv) y `hf` (Hugging Face). La × de uno lo quita.
  - **Añadir un atajo** pide un **Atajo** (una palabra), un **Nombre** y una **Dirección, con %s donde van tus palabras**, y luego **Añadir** (o **Cancelar**); puede haber 50. **Restaurar los habituales** aparece cuando has cambiado la lista.
  - En la barra de direcciones, `yt lofi` ofrece primero “Buscar “lofi” en YouTube”, y **Enter** lo hace; la fila de lo que escribiste (“Buscar en Google”) sigue buscando todas las palabras con tu motor.
- **Sugerencias de búsqueda** (activadas al principio): lo que escribes en la barra de direcciones se envía a tu motor de búsqueda mientras escribes, como en cualquier navegador, para que pueda sugerir búsquedas. Startpage y una dirección personalizada no ofrecen ninguna. Desactívalas para que lo que escribes se quede en esta computadora; tus pestañas abiertas, marcadores e historial se siguen mostrando.
- **Resultados de búsqueda** (consulta [Resultados de búsqueda limpios](/guide/web#clean-search-results)):
  - **Ocultar resúmenes de IA** (desactivado al principio): las búsquedas que escribes en la barra de direcciones van a Google con su filtro **Web**, que muestra los resultados simples sin resumen de IA, y se ocultan los cuadros de IA de otros motores de búsqueda. Search Assist de DuckDuckGo se desactiva en la configuración propia de DuckDuckGo, no aquí.
  - **Ocultar resultados patrocinados** (activado al principio): oculta los anuncios de la parte superior e inferior de una página de resultados, también en un sitio donde permitiste anuncios.
  - **No mostrar nunca estos sitios** y **Mostrar estos sitios primero**: tus dos listas de sitios, cada una con una × para quitar un sitio, un cuadro para añadir uno (**Añadir**), **Importar** (un sitio por línea, o un archivo; una lista de uBlacklist sirve tal cual) y **Exportar**.
  - **Dejar fuera los sitios bloqueados de las búsquedas web de los agentes** (desactivado al principio) y **Dejar fuera los sitios bloqueados de las sugerencias de la barra de direcciones** (desactivado al principio).
  - **Diseños de los motores de búsqueda**: la versión de cada motor, **Puede estar desactualizado** cuando su página de resultados ya no encaja, y **Actualizar ahora**.
- **Ajustes de sitios**: **Ejecutar ajustes de sitios** (activado al principio) desactiva todo lo que cambia el aspecto de un sitio dentro de sus páginas, incluidos tus propios ajustes y el ocultar resultados de búsqueda. Debajo están los ajustes que hiciste con [Cambiar este sitio…](/guide/web#change-this-site), cada uno con sus sitios, su interruptor y **Eliminar**.
- **Anuncios** (consulta [Bloquear anuncios y rastreadores](/guide/web#block-ads-and-trackers)):
  - **Bloquear anuncios y rastreadores** (activado al principio).
  - **Ocultar avisos de cookies** (activado al principio; necesita que **Bloquear anuncios y rastreadores** esté activado, y aparece en gris sin eso).
  - **Listas de filtros**: EasyList, EasyPrivacy, las listas de uBlock Origin, la lista de Peter Lowe y la Online Malicious URL Blocklist, siempre actualizadas. La fila indica cuándo se actualizaron y cuántas reglas tiene el bloqueador (“Actualizado hace 2 horas · 307.000 reglas”), y **Actualizar ahora** las descarga de inmediato.
  - **Listas para sitios en otros idiomas**: al principio, la lista del idioma de la propia app (EasyList Germany cuando la app está en alemán, AdGuard Japanese en japonés; ninguna para inglés). **Añadir un idioma** añade otra lista, entre unos 25 idiomas, y la × de una la quita.
  - **Bloqueo más estricto** (desactivado al principio): añade la lista de anuncios de AdGuard. Detecta más anuncios, pero algunos sitios pueden necesitar que se permitan los anuncios.
  - **Ocultar elementos molestos** (desactivado al principio): añade la lista de elementos molestos de uBlock Origin, que oculta ventanas emergentes, cuadros de boletines, widgets de chat y de redes sociales y avisos de “abrir en la app”. Es posible que algunos sitios no funcionen como deben.
  - **Sitios donde se permiten anuncios**: los sitios en los que permitiste anuncios desde el escudo, cada uno con una × para volver a bloquear sus anuncios. Solo aparece cuando hay alguno.
  - **Estadísticas**: cuántos anuncios y rastreadores se bloquearon y desde cuándo, y **Mostrar** abre las estadísticas.
- **Traducción**, para [traducir páginas](/guide/web#translate-a-page):
  - **Traducir a**: el idioma al que se traducen las páginas. Es el idioma de la propia app hasta que eliges uno.
  - **Ofrecer traducir páginas en otros idiomas** (activado al principio): muestra el botón de traducir en la barra de direcciones en una página en otro idioma. Si está desactivado, el botón solo aparece en una página que ya está traducida; **Menú** (⋯) → **Traducir página…** sigue funcionando.
  - **Traducir siempre**: idiomas cuyas páginas se traducen en cuanto se cargan. **Añadir un idioma** elige uno; la × de un idioma lo quita.
  - **No traducir nunca**: idiomas para los que nunca se muestra el botón. Un idioma está como máximo en una de estas dos listas.
  - **No traducir nunca estos sitios**: sitios para los que nunca se muestra el botón y que nunca se traducen solos (“Ningún sitio” hasta que añades uno con **No traducir nunca** en el cuadro de traducción); la × de un sitio lo quita.
  - Una nota explica qué se envía al traducir y a qué modelo.
- **Páginas**:
  - **Mostrar “Ya lo habías visto antes”** (desactivado al principio): una etiqueta cuando la página se parece a una nota, un documento, un artículo de la wiki o un resaltado tuyo (consulta [Ya lo habías visto antes](/guide/web#youve-seen-this-before)).
    - Una vez activado, aparecen **Cuántas coincidencias se muestran** (**Mostrar menos**, **Como se entregó** o **Mostrar más**), **Lo que mostró**, **Sitios sin coincidencias de mis cosas** y, cuando los hay, **Sitios activados por encima de la lista de sitios que nunca se recuerdan**, cada sitio con una × para devolverlo a como estaba.
  - **Zoom de página** (100 % al principio; de 50 % a 200 %): qué tan grandes se ven las páginas, a menos que amplíes un sitio tú mismo.
    - Un sitio al que le aplicas zoom tú mismo (Ctrl con + o −, Ctrl y la rueda, el **Zoom** del menú) conserva su zoom mientras la app se ejecuta; **Restablecer** (Ctrl+0, el porcentaje del menú, la etiqueta de la barra de direcciones) lo devuelve al zoom de página (consulta [Zoom, impresión y pantalla completa](/guide/web#zoom-print-and-full-screen)).
  - **Revisar ortografía** (activado al principio): subraya las palabras mal escritas mientras escribes, con sugerencias en el menú del clic derecho.
  - **Páginas oscuras** (desactivado al principio): las páginas que no tienen un aspecto oscuro propio se muestran con colores oscuros (consulta [Páginas oscuras](/guide/web#dark-pages)).
  - **Sitios mostrados tal cual**: los sitios para los que desactivaste **Páginas oscuras en este sitio**, con una × para volver a mostrar uno en oscuro.
  - **Suspender pestañas sin usar** (desactivado al principio), con **Suspender después de** (30 minutos, 1 hora, 2 horas o 4 horas) y **Sitios que nunca se suspenden** (consulta [Pestañas suspendidas](/guide/web#sleeping-tabs)).
  - **Recordar lo que dicen las páginas** (desactivado al principio): guarda las palabras de las páginas que lees, para que la barra de direcciones y el cuadro de búsqueda encuentren una página por lo que decía (consulta [Recordar lo que dicen las páginas](/guide/web#remember-what-pages-say)).
    - Mientras está activado, debajo aparecen **Qué se guarda** (páginas, pasajes y tamaño) con **Olvidar todo el texto de las páginas**, **Sitios nunca recordados** (los tipos que lista la app, tus propios sitios con una × y un cuadro para añadir uno) y **Sitios con un interruptor propio**, cada uno con una × para volver a lo que dice la lista.
  - **Sitios sin la etiqueta Artículo**: los sitios para los que elegiste **Nunca en este sitio**, con una × para volver a ofrecer allí el [modo Artículo](/guide/web#paper-mode).
  - **Permitir que los sitios reproduzcan sonido por sí solos** (desactivado al principio): si está desactivado, el sonido de una página espera hasta que haces clic o escribes en ella, mientras que los videos sin sonido se reproducen igualmente; si está activado, una página puede iniciar su sonido de inmediato, como en los navegadores antiguos. Se aplica a las pestañas abiertas después de cambiarlo.
- **Formularios**: **Sitios sin el chip Rellenar este formulario**, los sitios para los que desactivaste el chip de [Rellenar este formulario](/guide/web#fill-this-form), cada uno con una × para volver a ofrecerlo allí.
- **Sitios de IA** (consulta [Sitios de chat de IA](/guide/web#ai-chat-sites)): para ChatGPT, Claude y Gemini, **Guardar mis chats** y **Añadir lo que Hydor sabe** (ambos desactivados al principio), y **Máximo de caracteres insertados en un mensaje** (1.200 al principio).
- **Borrar datos de navegación**: marca **Historial de navegación**, **Cookies y datos del sitio** (se cierra tu sesión en los sitios), **Archivos en caché** y **Chats de IA** (sin marcar al principio), elige un intervalo de tiempo (**Última hora**, **Últimas 24 horas**, **Últimos 7 días** o **Todo el tiempo**) y pulsa **Borrar datos**.
  - El intervalo de tiempo vale para el historial (y la lista de descargas que se guarda con él) y para los chats de IA (los que cambiaron en ese intervalo): las cookies, los datos del sitio y los archivos en caché siempre se borran de todo el tiempo.
  - Borrar las cookies y los datos del sitio también olvida los sitios sin el chip Rellenar este formulario.
  - Olvida los interruptores de [Ya lo habías visto antes](/guide/web#youve-seen-this-before) y lo que marcaste como no útil, y borrar el historial olvida esas marcas y los recuentos del mismo intervalo.

### Bloquear anuncios y rastreadores

En la versión preliminar de Tauri para macOS, al abrir tu propio navegador se inicia el bloqueador de anuncios con tu configuración guardada. El escudo funciona en pestañas normales y privadas: úsalo para permitir anuncios en un sitio, volver a bloquearlos o ver las estadísticas. La excepción se aplica al nombre de host, incluidas las vistas previas de desarrollo que usan un puerto.

En la versión de Tauri, los estilos iniciales que ocultan contenido se aplican antes de que se ejecuten los scripts propios de la página, también en las páginas incrustadas.

Tu propio navegador bloquea anuncios y rastreadores, como lo hace un bloqueador de anuncios. Detiene las solicitudes a los servidores de anuncios y de seguimiento, oculta los huecos vacíos que dejan y los cuadros marcados como patrocinados (también con las reglas avanzadas de uBlock Origin, las que encuentran un anuncio por sus palabras o por su forma), y da a la página sustitutos inofensivos de los scripts de anuncios que bloquea, de modo que una página que comprueba si están siga funcionando.

![El escudo de la barra de direcciones abierto: anuncios y rastreadores bloqueados en esta página, los hosts y Bloquear anuncios en este sitio](images/web-shield.webp)

También ejecuta las pequeñas correcciones de páginas de uBlock Origin en cada marco de la página, antes de los scripts propios de la página: eso es lo que quita los anuncios de video de YouTube y desactiva muchos mensajes de “desactiva tu bloqueador de anuncios”. No bloquea nada en los navegadores de los agentes, y funciona en pestañas privadas. **Bloquear anuncios y rastreadores** en la [configuración del navegador](/guide/web#browser-settings) lo desactiva.

Sus listas son las que se describen en **Listas de filtros** de esa configuración.

- La app las descarga de sus creadores cuando tu navegador se inicia por primera vez y vuelve a descargar cada una cuando indica que caduca: las correcciones rápidas de uBlock Origin, donde están sus correcciones de YouTube, cada 8 horas más o menos, y las demás cada pocos días; **Actualizar ahora** lo hace de inmediato.
- Cuando no se puede descargar una lista, el bloqueador conserva la que tiene.
- Solo salen las solicitudes de las listas, y con ellas no va nada sobre ti ni sobre las páginas que visitas.
- Las listas adicionales (**Listas para sitios en otros idiomas**, **Bloqueo más estricto** y **Ocultar elementos molestos**) las activas tú en la misma configuración.

**El escudo.** En una página web, un escudo en la barra de direcciones muestra cuántos anuncios y rastreadores se bloquearon en ella. Haz clic en él para ver:

- el recuento, dividido en anuncios y rastreadores, y los hosts que se bloquearon, cada uno marcado como **Anuncio** o **Seguimiento** (googleads.g.doubleclick.net, por ejemplo);
- lo que se bloqueó en total en este sitio, desde que el bloqueador empezó a contar;
- **Bloquear anuncios en este sitio**, un interruptor. Desactivado, permite anuncios en este sitio y sus subdominios, y la página se recarga; al activarlo de nuevo, los bloquea otra vez y recarga la página. Úsalo cuando un sitio sigue detectando el bloqueador o algo en él deja de funcionar;
- **Estadísticas**, que abre las [estadísticas del bloqueador de anuncios](/browser?panel=adblock), y **Configuración**, que abre la parte **Anuncios** de la [configuración del navegador](/guide/web#browser-settings).

Con el bloqueador desactivado, el cuadro del escudo dice **El bloqueador de anuncios está desactivado**, con **Activar**, que lo activa y recarga la página.

**Estadísticas.** [Bloqueador de anuncios](/browser?panel=adblock) (desde **Estadísticas** en el escudo, o **Configuración del navegador** → **Anuncios** → **Estadísticas** → **Mostrar**) muestra:

- **Bloqueado**, **Anuncios**, **Seguimientos** y **Datos ahorrados** (una estimación, a partir del tamaño habitual de lo bloqueado), y desde cuándo cuenta;
- un gráfico de los últimos 30 días, **Más bloqueado** (los hosts) y **Sitios con más bloqueos**;
- **Restablecer estadísticas**, que las olvida y empieza a contar de nuevo.

Se quedan en esta computadora, en los datos propios de la app de escritorio, y los agentes no pueden leerlas. Una pestaña privada cuenta en los totales pero no deja hosts ni sitios, y **Borrar datos de navegación** con **Historial de navegación** marcado hace que las estadísticas también olviden los sitios.

Con el bloqueador activado, tus extensiones de Chrome siguen viendo las solicitudes de la página, pero una que bloquea o cambia solicitudes (un bloqueador de anuncios propio) no las bloquea; desactiva el bloqueador para dejarle la página.

**Ocultar avisos de cookies** (activado al principio, en la configuración del navegador, y solo mientras el bloqueador está activado) también oculta los avisos de cookies que muestran muchos sitios, con la lista de EasyList para ellos añadida a las listas anteriores. Oculta un aviso y no lo responde por ti, así que un sitio que espera tu respuesta puede retener parte de su contenido: permite anuncios en ese sitio desde su escudo para volver a ver su aviso.

### Resultados de búsqueda limpios

En una página de resultados de Google, Bing, DuckDuckGo, Brave, Ecosia o Startpage, tu navegador puede dejar fuera los sitios que nunca quieres ver, poner primero los que te inspiran confianza, y ocultar el cuadro de IA y los resultados patrocinados. Hace lo que hace una extensión como uBlacklist, sin nada que instalar, y funciona solo en el navegador propio de la app de escritorio, no en los navegadores de los agentes.

- **No mostrar nunca este sitio.** Haz clic derecho en un resultado: **No mostrar nunca este sitio** o **Mostrar este sitio primero**.
  - Una nota dice de qué sitio se trata (“example.com no aparecerá en los resultados de búsqueda”), con **Deshacer**.
  - Las demás páginas del sitio y sus subdominios van con él (`example.com` incluye `blog.example.com`); gana la entrada más específica, así que `docs.example.com` en **Mostrar estos sitios primero** se impone a `example.com` en **No mostrar nunca estos sitios**.
  - Un sitio está como máximo en una lista: al añadirlo a la otra, se mueve.
- **El chip.** Un chip en la barra de direcciones dice **3 ocultos** mientras una página de resultados oculta algunos. Púlsalo para verlos atenuados donde estaban, y púlsalo de nuevo para ocultarlos.
  - Se suelta cuando la página cambia. Es uno de los chips de la página al final del cuadro de direcciones, de los cuales se muestran como máximo dos; una ventana estrecha muestra solo su número.
- **Mostrar primero** mueve un resultado de confianza por encima de los demás dentro de los resultados, solo cuando todos los resultados están en una misma lista en la página; si no, la página se deja como está. No se dibuja nada en la página.
- **Las listas** están en [Configuración del navegador → Resultados de búsqueda](/settings?s=browser&find=Browser%20settings). Cada una admite hasta 5.000 sitios.
  - **Importar** lee un sitio por línea (`example.com`, `*.example.com`) o un patrón de coincidencia de uBlacklist como `*://*.example.com/*`, que interpreta como su sitio; las líneas que nombran solo una parte de un sitio se dejan fuera, y te dice cuántas.
  - **Exportar** devuelve una lista, con un sitio por línea.
- **Ocultar resúmenes de IA** pide a Google su filtro **Web** (`udm=14`) en las búsquedas que escribes en la barra de direcciones, ya que la propia ayuda de Google dice que su resumen de IA no se puede desactivar y señala ese filtro.
  - Una búsqueda escrita en la propia página, y otros buscadores, ocultan sus cuadros de IA según el diseño de la página.
  - El filtro Web sigue mostrando anuncios, así que **Ocultar resultados patrocinados** sigue siendo útil.
  - DuckDuckGo tiene un ajuste de cuenta, Search Assist, que debes poner en **Nunca** en la configuración de DuckDuckGo: la app no lo cambia.
- **Dejar fuera los sitios bloqueados de las búsquedas web de los agentes** descarta los resultados de tus sitios de **No mostrar nunca** después de que el proveedor de búsqueda haya respondido, y le pide algunos más para completar la cantidad.
  - La lista no se incluye en la búsqueda, y a un agente solo se le dice cuántos resultados se dejaron fuera (“3 resultados dejados fuera por sitios que el usuario eligió excluir de las búsquedas”), nunca cuáles; los agentes no pueden leer tus listas ni este interruptor.
  - **Dejar fuera los sitios bloqueados de las sugerencias de la barra de direcciones** hace lo mismo con las páginas de tu historial (tus marcadores y pestañas abiertas se siguen mostrando).
- **Diseños de página.** La app sabe dónde pone cada buscador sus resultados gracias a un pequeño archivo por buscador, que viene con la app y se vuelve a descargar de vez en cuando del repositorio público de la app (la solicitud no contiene ninguna consulta ni nada tuyo).
  - **Puede estar desactualizado** aparece junto a un buscador cuando se encontraron tres veces seguidas páginas que debían tener resultados y no tenían ninguno; entonces los resultados se muestran tal como los envió el buscador, nunca ocultos a medias.
  - **Actualizar ahora** pide diseños más recientes de inmediato.
- **Pestañas privadas.** Tus listas se aplican en una pestaña privada igual que los filtros del bloqueador de anuncios, y no se registra nada: los dos elementos del clic derecho no aparecen, así que una pestaña privada nunca añade un sitio.
- **Lo que guarda.** Las listas y los diseños se quedan en esta computadora, en la base de datos y la carpeta de datos de la propia app, y no usan ningún modelo.
  - Las pestañas cuentan cuántos resultados tenía una página y cuántos ocultó cada regla (solo números, sin direcciones ni palabras, conservados para tus últimas ocho visitas) para saber cuándo un diseño se ha quedado desactualizado; **Borrar datos de navegación** con **Historial de navegación** marcado olvida los recuentos.
  - Los agentes no pueden leer nada de esto.

**Ejecutar ajustes de sitios** en la configuración del navegador desactiva todo esto, junto con cualquier otro cambio que reciben las páginas de un sitio por parte de la app; en el candado de un sitio, **Ajustes en este sitio** los desactiva solo para ese sitio mientras tenga alguno.

### Cambiar este sitio

Puedes cambiar el aspecto de cualquier sitio en tu propio navegador, con tus propias palabras: ocultar las partes que nunca quieres ver o hacer más grande su texto. El cambio se guarda para ese sitio y se vuelve a aplicar cada vez que lo abres. Funciona en el navegador propio de la app de escritorio, en una página web de una de tus propias pestañas, no en pestañas privadas ni en los navegadores de los agentes.

**Cambiar este sitio…** en el [candado](/guide/web#the-padlock) del sitio abre una columna junto a la página.

1. Escribe en el cuadro lo que debe cambiar ("oculta los videos junto al que estoy viendo", "haz más grande el texto del artículo").
2. Pulsa **Hacer el cambio** (o **Enter**). El modelo auxiliar escribe el cambio y se aplica a esta pestaña de inmediato. La columna dice qué hace, por ejemplo **Oculta 2 partes:** con cada una nombrada, o **Cambia el estilo de:**, y **Mostrar el código** muestra las reglas.
3. **Conservar** lo guarda: se ejecuta en todas las páginas de ese sitio a partir de ahora. **Deshacer** lo quita de la página y deja tus palabras en el cuadro, para que lo digas de otra manera. Hasta que lo conserves, el cambio está solo en esta pestaña: cerrar la columna o salir de la página lo quita.

Un cambio solo puede ocultar partes de una página y cambiarles el estilo. No puede ejecutar un script, pulsar un botón, añadir nada a la página, llevarte a otra página ni cargar nada de la web. Una parte que ocultaría más del 60 % de la página no se aplica, y la columna lo dice. Cuando el modelo no encuentra nada que pueda cambiar, dice por qué.

**Elegir qué ocultar** funciona sin un modelo.

- Mueve el puntero sobre la página y la parte que queda debajo se rodea con un anillo; haz clic en ella, o pulsa **↑** y **↓** (**Ampliar** y **Reducir** en la columna) para tomar más o menos de la página, y luego **Enter** (**Usarlo**).
- **Esc** o el botón derecho del ratón (**Cancelar**) deja la página como estaba. Los clics nunca llegan a la página, así que elegir un enlace no lo abre.
- Con el cuadro vacío, la parte elegida se oculta de inmediato en esta pestaña, para que la **Conserves** o la **Deshagas**. Con palabras en el cuadro, la parte va con ellas al modelo cuando pulsas **Hacer el cambio**.

**Qué se envía y a qué modelo.** **Hacer el cambio** envía tus palabras y un mapa de la página al modelo auxiliar de la app ([Configuración → Agentes → Modelos → Modelo auxiliar](/settings?s=models&find=Helper%20model)), y la línea bajo el botón lo nombra.

- El mapa dice cómo está construida la página, en unos 6 KB como máximo: sus partes, los nombres que el propio código del sitio les da, cuánto de la pantalla cubre cada una y las formas de sus enlaces (como `/shorts/:id`), con las etiquetas de sus partes principales y de unos pocos botones, y, cuando elegiste una parte, esa parte y lo que la contiene.
- Nunca contiene el texto de la página, nada escrito en un cuadro, ni la parte de una dirección que va después de un ?. **Mostrar lo que se envía** lo muestra.
- Si nada de la página coincide con lo que escribió el modelo, se le consulta una vez más, con un modelo más potente cuando el modelo auxiliar está en Automático: como máximo dos llamadas por pulsación.
- No se envía nada hasta que pulsas, y un cambio conservado se ejecuta sin ningún modelo.

**Tus ajustes.** En el candado de un sitio, cada cambio que conservaste para él tiene un interruptor y un menú con **Cambiar las palabras**, **Escribirlo de nuevo** y **Eliminar**. [Configuración del navegador → Ajustes de sitios](/settings?s=browser&find=Browser%20settings) los lista todos, cada uno con su interruptor y **Eliminar**.

- Los sitios cambian: cuando una parte que oculta un ajuste se encontró en al menos tres de las últimas ocho páginas del sitio que abriste, y en ninguna de las últimas tres, el candado lo marca como **Dejó de coincidir** (lo que también puede significar solo que tus últimas páginas no tenían esa parte).
- **Escribirlo de nuevo** muestra lo que hace el ajuste tal como está ahora; pulsa **Escribirlo de nuevo** ahí para enviar el mapa de la página tal como es hoy, con tus primeras palabras y las reglas antiguas, y **Conservar** pone el cambio nuevo en lugar del antiguo.

**Pestañas privadas.** Los cambios que conservaste se aplican en una pestaña privada igual que los filtros del bloqueador de anuncios, pero **Cambiar este sitio…** no aparece, no se toma ningún mapa y no se cuenta nada.

**Lo que guarda.** Tus ajustes (sus palabras, reglas y sitios) se quedan en la base de datos de la propia app en esta computadora. Tus pestañas cuentan cuántas partes coincidió cada regla (solo números, sin direcciones ni texto), para saber cuándo una ha dejado de coincidir; **Borrar datos de navegación** con **Historial de navegación** marcado olvida los recuentos, y tus ajustes se quedan. Los agentes no pueden leer ni cambiar nada de esto.

### El candado

El candado al principio de la barra de direcciones muestra si la conexión con el sitio es segura (“No seguro”, con un candado abierto, para una página http). Haz clic en él para ver el sitio, si su conexión es segura y lo que permitiste o bloqueaste para él (cada cosa con **Olvidar**, para que vuelva a preguntar).

Los anuncios y rastreadores bloqueados en la página están en el escudo a la derecha de la barra de direcciones (consulta [Bloquear anuncios y rastreadores](/guide/web#block-ads-and-trackers)). En una página web también tiene:

- Chips sobre la página que no cupieron junto a la dirección (como **Artículo** o **Contraseñas**), cada uno se abre como allí.
- **Páginas oscuras en este sitio**, un interruptor que aparece mientras las [páginas oscuras](/guide/web#dark-pages) están activadas: desactívalo para mostrar este sitio tal como es.
- **Cambiar este sitio…**, para ocultar o cambiar el estilo de partes de las páginas del sitio con tus propias palabras (consulta [Cambiar este sitio](/guide/web#change-this-site)), y debajo cada cambio que conservaste para el sitio, con su interruptor y su menú.
- **Ajustes en este sitio**, un interruptor que aparece mientras **Ejecutar ajustes de sitios** está activado y el sitio tiene cambios propios (tuyos o, en el sitio de un buscador, los de los [resultados de búsqueda limpios](/guide/web#clean-search-results) mientras ocultan o mueven algo allí): desactívalo para mostrar el sitio tal como lo envía.
- **No suspender nunca este sitio**, un interruptor que aparece mientras [Suspender las pestañas sin uso](/guide/web#sleeping-tabs) está activado.
- **Ofrecer Rellenar este formulario en este sitio**, un interruptor que aparece en una página con un formulario largo, y en un sitio para el que lo desactivaste (consulta [Rellenar este formulario](/guide/web#fill-this-form)).
- **Mostrar coincidencias de mis cosas en este sitio**, un interruptor que aparece mientras [Ya has visto esto antes](/guide/web#youve-seen-this-before) está activado.
- En ChatGPT, Claude y Gemini, los dos interruptores del sitio, **Guardar mis chats** y **Añadir lo que Hydor sabe** (consulta [Sitios de chat con IA](/guide/web#ai-chat-sites)).
- **Recordar aquí lo que dicen las páginas**, un interruptor que aparece en un sitio web que no está en una pestaña privada mientras [Recordar lo que dicen las páginas](/guide/web#remember-what-pages-say) está activado.
  - Un sitio de la lista de tipos que nunca se recuerdan (correo, banca…) lo tiene desactivado, con una línea que lo dice, hasta que lo actives; las direcciones locales y los sitios de chat con IA, que nunca se recuerdan, no lo tienen.
- **Cookies y datos del sitio**, con **Eliminar**. Primero pregunta (“¿Eliminar las cookies y los datos del sitio de example.com? Se cerrará tu sesión en él.”).
  - Al pulsar **Eliminar** se quitan las cookies y los datos almacenados de ese sitio, también de sus subdominios (para `mail.example.com`, los de example.com), de los inicios de sesión propios de esta pestaña (los de una pestaña privada son suyos), y se vuelve a cargar la página. Una nota dice qué se eliminó.
  - Los sitios alojados bajo un sufijo compartido se mantienen separados: borrar los datos de `alice.github.io` no incluye `bob.github.io`. No se pueden borrar los datos de un sufijo público en sí, como `github.io` o `co.uk`.
  - En la versión candidata de Tauri, esta acción usa el navegador personal supervisado. Borra las cookies del sitio, incluidos sus subdominios, y los datos guardados del origen de esta página y de los orígenes HTTP/HTTPS estándar del host y del sitio; no enumera todos los demás subdominios con datos guardados. La navegación normal y privada permanece separada. Se rechaza una página que haya cambiado o esté bajo control de un agente. Cancelar conserva los datos; no se borran las contraseñas guardadas ni los servicios conectados.
  - Los archivos en caché se quedan: **Borrar datos de navegación** en la configuración del navegador los borra, junto con todo lo de todos los sitios.

### Descargas

Un archivo que descarga una página se guarda en la carpeta Descargas de la computadora donde se ejecuta la app, y aparece en **Menú** (⋯) → **Descargas** como “Descargando…”, “Listo” o “Con error”, con su ruta.

- Una descarga de una pestaña privada se guarda igual y aparece aquí, pero no se añade a la lista que encuentra el cuadro de búsqueda (Ctrl+K).
- Haz clic en una descarga terminada para verla en su carpeta: la app de escritorio abre el administrador de archivos del sistema con el archivo seleccionado (**Mostrar en Finder**, **Mostrar en el Explorador de archivos** o **Mostrar en la carpeta**; consulta [Trabajar con archivos y carpetas](/guide/files-git#work-with-files-and-folders)).
- Para descargar muchos archivos de una página a la vez, consulta [Descargar todo](/guide/web#download-everything).

### Descargar todo

Descarga de una sola vez muchos archivos de la página en la que estás: PDF, imágenes, videos, sonidos, archivos comprimidos, documentos y cualquier otro. Haz clic con el botón derecho en la página → **Descargar todo…** (aparece cuando la página tiene dos archivos o más), o **Menú** (⋯) → **Descargas** → **Descargar de esta página…**. Se abre una hoja en la columna junto a la página; [/browser?panel=grab](/browser?panel=grab) la abre para la pestaña que tienes delante. Solo en tu propio navegador (la app de escritorio), y no en una pestaña privada.

**Qué se muestra en la lista.** Lo que la página contiene en ese momento: los archivos a los que enlaza, las imágenes que muestra (y la versión más grande que ofrece de cada una), las imágenes que aún no ha cargado, los videos, los sonidos y los PDF que se muestran en la página.

- Cada uno tiene su nombre, tipo, tamaño, el ancho y el alto si es una imagen, una pequeña vista previa de las imágenes y su sitio cuando es otro distinto. Los tamaños se van completando a medida que los sitios responden; para ello se piden como máximo los primeros 64 KB de cada archivo.
- Nunca se siguen los enlaces a otras páginas, y no se muestran las imágenes puestas como fondo, los dibujos que la página genera por sí misma ni los videos de muchos reproductores de video.
- En una página que carga más contenido a medida que te desplazas, desplázate primero y luego pulsa **Volver a analizar** (las flechas de la parte superior). Una lista admite hasta 2.000 archivos.

Los **Filtros** acotan la lista:

- Los tipos de la parte superior (**PDF**, **Imágenes**, **Videos**, **Sonidos**, **Archivos comprimidos**, **Documentos**, y cada otra terminación, como .csv): pulsa uno para excluirlo, y vuelve a pulsarlo para recuperarlo.
- **Tamaño**, **Mínimo** y **Máximo**: escribe un tamaño como 500 KB, 2,5 MB o 1 GB (un número solo cuenta como megabytes).
- **Ancho de imagen** y **Alto de imagen**, **Mínimo** y **Máximo**, en píxeles. Se aplican solo a las imágenes.
- **Palabras en el nombre**: todas las palabras deben estar en el nombre del archivo.
- **Solo este sitio** excluye los archivos que vienen de otros sitios.
- **Incluir tamaños desconocidos**: mientras hay un filtro de tamaño activo, se excluye un archivo cuyo tamaño (o tamaño de imagen) no se conoce, y el número junto a esta opción indica cuántos son; actívala para conservarlos.

Los filtros se recuerdan para cada sitio (los 500 que usaste por última vez). **Borrar filtros** vuelve a mostrar todo.

**Elige y descarga.**

1. Cada archivo tiene una casilla: desmarca una para excluirlo, o usa la casilla situada sobre la lista para marcar o desmarcar todos los que aparecen. Los archivos de programa y los instaladores (.exe, .msi, .dmg, .apk, .sh, .bat, .jar y similares) empiezan sin marcar.
2. El pie de la hoja indica cuántos archivos coinciden y cuánto ocupan. **Guardar en** elige adónde van: la **Carpeta de descargas**, o un proyecto (o una carpeta dentro de él) cuya carpeta esté en esta computadora.
3. Pulsa **Descargar** (indica cuántos archivos y cuánto ocupan). Si el total supera los 5 GB, antes te pregunta.

**El puesto** tiene una fila en la parte superior de **Descargas**, que indica cuántos archivos están listos, por ejemplo "37 de 148 · 210 MB", con **Pausar**, **Reanudar**, **Detener** y, una vez guardado un archivo, **Mostrar en la carpeta** (**Mostrar en Finder** en una Mac).

- Continúa con la hoja cerrada y mientras navegas.
- Descarga tres archivos a la vez, dos de un mismo sitio, y deja en paz a un sitio que pide esperar durante el tiempo que lo pida.
- Si la app se cierra, el trabajo queda **En pausa** cuando la abres de nuevo: pulsa **Reanudar**. Un archivo continúa desde donde se detuvo cuando su sitio lo permite; si no, empieza de nuevo, y la fila lo indica. Un trabajo también se pausa cuando el disco está lleno o su carpeta ya no existe.

**Nada se guarda dos veces.** Una dirección se descarga una sola vez; dos archivos con el mismo contenido se conservan una sola vez (la fila indica cuántas copias se dejaron fuera); y se omiten los archivos que un trabajo anterior guardó en la misma carpeta. Ningún archivo tuyo se sobrescribe (a un nombre ya usado se le añade un número).

No se abre nada por ti, y de un sitio que envía un programa en lugar de otro tipo de archivo no se guarda nada. La **×** quita de la lista un trabajo terminado; sus archivos se quedan.

**Qué permanece privado.** Las solicitudes van solo a los sitios donde están los archivos, con tus inicios de sesión en ellos, como hacen las del propio navegador. Nada va a un modelo, y los agentes nunca ven estas listas ni estos trabajos. Un trabajo terminado aparece en lo que encuentra el cuadro de búsqueda (Ctrl+K) como una sola descarga, por ejemplo "148 archivos de example.com"; **Borrar datos de navegación** con el historial marcado lo olvida, junto con los filtros recordados, y los archivos se quedan.

### Cuando un sitio pide un permiso

Cuando una página de tu propio navegador pide usar tu cámara, tu micrófono, tu ubicación, las notificaciones, tu portapapeles o algo similar, una barra sobre la página lo indica ("example.com quiere usar tu cámara") con **No permitir** y **Permitir**.

- Tu respuesta se recuerda para ese sitio, así que solo pregunta una vez; para ver lo que permitiste o bloqueaste, o para que vuelva a preguntar, abre el candado, o **Menú** (⋯) → **Permisos de sitios**, y pulsa **Olvidar** junto a una respuesta.
- Los navegadores de los agentes rechazan por sí mismos todas esas solicitudes, salvo llenar la pantalla y copiar a tu portapapeles.
- En una pestaña privada la barra pregunta cada vez: tu respuesta se olvida al cerrar la pestaña, y un Permitir que diste en una pestaña normal no se traslada (un sitio que bloqueaste sigue bloqueado).
- La pregunta emergente de una página (una alerta, una de sí o no o una de texto) aparece sobre la página, como en el navegador de los agentes (consulta [Responder a las preguntas emergentes de una página](/guide/web#answer-a-pages-pop-up-questions)).

### Una pregunta a la vez sobre la página

La página **Navegador** hace sus preguntas en una barra sobre la página, y nunca dos a la vez. En este orden:

1. La pregunta de permiso de un sitio.
2. **¿Guardar contraseña?** (consulta [Contraseñas y llaves de acceso](/guide/web#passwords-and-passkeys)).
3. La oferta de guardar una clave de recuperación para la bóveda.
4. La oferta de establecer Hydor como tu navegador predeterminado.
5. La oferta de traer tus marcadores y tu historial.

Lo que aún no se muestra espera su turno y vuelve cuando se responde la barra anterior. No aparece ninguna barra mientras ves el navegador de un agente (consulta [Ver el navegador en directo](/guide/web#watch-the-browser-live)) ni mientras la visita guiada de bienvenida está abierta.

### Establecer Hydor como tu navegador predeterminado

Cuando Hydor es tu navegador predeterminado, un enlace en el que haces clic en un correo, un chat o cualquier otra app trae al frente la ventana de Hydor con la página en una pestaña nueva de la página **Navegador**.

En **Hydor Tauri** en una Mac, **Establecer como predeterminado** le pide a macOS que elija esta copia de la app. Confirma la elección en el cuadro de diálogo del sistema.

Los enlaces aceptados se abren uno por uno, en el orden en que llegan. Si una página no se puede abrir, los demás enlaces no se descartan.

- Nunca es una pestaña privada, y desde fuera solo se abren direcciones web (http y https) y tus propios archivos .html: otros tipos de enlace, como `javascript:` o `data:`, se descartan.
- Funciona con Hydor en ejecución, cerrado en la barra de menús o en la bandeja, y sin ejecutarse (el enlace lo inicia).
- Los enlaces de las propias páginas de Hydor que apuntan fuera de la app se abren del mismo modo, de forma que nada rebota por el sistema y vuelve.
- Una página abierta desde un archivo de tu computadora no puede usar su propio código para leer tus otros archivos, como en Chrome: las imágenes, los estilos y los scripts que nombra sí se cargan.

Hay tres lugares para establecerlo como predeterminado, todos en la app de escritorio de esta computadora:

- **Una barra sobre la página.** Después de que hayas usado la página Navegador en tres días distintos dentro de los últimos 30, y mientras otro navegador sea el predeterminado, una barra pregunta "¿Establecer Hydor como tu navegador predeterminado?" con **Establecer como predeterminado**, **Ahora no** y **No volver a preguntar**.
  - Aparece como máximo una vez por visita, y la siguiente vez no antes de tres semanas (pregunta tres veces como máximo en total; **Ahora no** e ignorar la barra cuentan igual).
  - **No volver a preguntar** lo termina para siempre. La barra desaparece sola cuando Hydor pasa a ser el predeterminado.
- **La visita guiada de bienvenida**, en el paso posterior a **¿Traer tus marcadores y tu historial?**, con **Establecer como predeterminado** y **Omitir**. **Omitir** ahí no inicia las tres semanas: la barra sobre la página lleva su propia cuenta.
- **Una fila en la configuración**: [Configuración → Navegador → Tu propia navegación → Navegador predeterminado](/settings?s=browser&find=Default%20browser) dice **Hydor es tu navegador predeterminado** u **Otro navegador es tu navegador predeterminado**, con **Establecer como predeterminado**.

Lo que hace **Establecer como predeterminado** depende del sistema, porque ninguno permite que una app elija por ti sin que lo sepas:

- **En una Mac**, macOS te pregunta en su propio diálogo (puede preguntar por http y por https). Hydor lee la respuesta después.
- **En Windows**, ningún programa puede establecerse a sí mismo como navegador predeterminado, así que **Establecer como predeterminado** abre la página **Apps predeterminadas** de Windows en Hydor, y ahí pulsas **Establecer como predeterminado**.
  - Hydor vuelve a leer la respuesta cuando regresas a su ventana; hasta que Windows lo confirme, la oferta sigue y no cuenta como respuesta.
  - En Windows 10 y en las primeras versiones de Windows 11 la página muestra todas las apps: elige Hydor en ella.
- **En Linux**, Hydor ejecuta `xdg-settings set default-web-browser hydor.desktop` y lee el ajuste de nuevo.
  - El `.deb` ya incluye la entrada; un AppImage no se instala, así que Hydor primero escribe una, `hydor.desktop` en `~/.local/share/applications`, que inicia el AppImage que ejecutaste.
  - Una copia que no es ni lo uno ni lo otro (una carpeta descomprimida) no tiene nada que elegir, y el botón lo indica.

Mientras Hydor es tu navegador predeterminado, **Abrir enlace en tu navegador predeterminado** desaparece del menú contextual de un enlace (solo traería el enlace de vuelta aquí), y **Abrir en el Navegador**, que abre la propia dirección de Hydor, sale del menú de la bandeja y del menú **Ayuda**. Para volver a usar otro navegador, elígelo en la configuración propia del sistema; Hydor lo detecta cuando su ventana vuelve a ponerse al frente.

Nada sale de tu computadora por nada de esto, y no se llama a ningún modelo. Un enlace que otra app entrega a Hydor es una página que elegiste abrir.

### Contraseñas y llaves de acceso


En la versión preliminar de Tauri, el chip de contraseñas rellena un inicio de sesión guardado o sugiere una contraseña segura para registrarte. Tras iniciar sesión correctamente, la barra ofrece **Mostrar**, **Guardar**, **Ahora no** y **Nunca para este sitio**. No se guarda nada automáticamente. Las preguntas sin responder permanecen solo en memoria hasta 30 minutos y desaparecen al cerrar la pestaña o ceder el control a un agente. Las llaves de acceso no están disponibles sin una ventana de navegador independiente. La configuración muestra la disponibilidad de llaves de acceso que informa el navegador; mientras se carga la respuesta, muestra **Comprobando…**.

Activa **Mostrar una ventana** en [**Configuración → Navegador**](/settings?s=browser&find=Show%20a%20window) antes de abrir tu propio navegador. Si ya está funcionando, aplica esta elección en el próximo reinicio de la app cuando no haya tareas en curso. Las sesiones existentes siguen funcionando al guardar la opción. Completa el inicio de sesión con llave de acceso en esa ventana; el navegador elegido determina los métodos disponibles. La configuración solo indica disponibilidad cuando tu propio navegador completo está abierto y tienes el control. Hydor no lee ni guarda estas llaves de acceso.

Los campos de contraseña se vuelven a comprobar después de que la página o un marco incrustado se muestre o cambie de tamaño.

Hydor guarda en tu propio navegador las contraseñas con las que inicias sesión, las vuelve a rellenar y trae las que exportó otro navegador o administrador de contraseñas. Todo ocurre en la app de escritorio, en esta computadora; una pestaña privada no guarda ni rellena nada.

- **Guardando.** Cuando inicias sesión en un sitio y la página siguiente no tiene un campo de contraseña (el inicio de sesión se completó), una barra sobre la página pregunta **¿Guardar la contraseña de name@mail.com en shop.example?**, con **Mostrar** (la contraseña, hasta que lo vuelvas a pulsar), **Nunca para este sitio**, **Ahora no** y **Guardar**.
  - Un inicio de sesión que no se completó (el formulario vuelve a aparecer) no pregunta nada.
  - Cuando la contraseña que usaste es distinta de la guardada, pregunta **¿Actualizar la contraseña de …?** en su lugar.
  - Un sitio al que respondiste **Nunca para este sitio** aparece al final del panel, en **Nunca se ofrece guardar en**: pulsa **×** junto a él para que se te vuelva a preguntar.
  - Un inicio de sesión que pide el nombre de usuario y la contraseña en dos páginas se guarda como uno solo. Uno que la barra no detectó lo agregas a mano en el panel.
- **Relleno.** En una página con un campo de contraseña y un inicio de sesión guardado para ese sitio, aparece en la barra de direcciones un chip **Contraseñas** con una llave (cuando otros dos chips de la página ocupan el espacio, aparece en su lugar en el [candado](/guide/web#the-padlock)).
  - Haz clic en él y elige el inicio de sesión: se rellenan el nombre de usuario y la contraseña, y es el propio botón de la página el que los envía (Hydor nunca envía un formulario).
  - Un inicio de sesión se rellena solo en el sitio para el que se guardó, exactamente (no en otro sitio que muestre un formulario para él; en esta computadora, solo en el mismo puerto, así que dos apps que ejecutes aquí nunca comparten uno), solo por https o en esta computadora, y dentro de un marco solo cuando el marco es del propio sitio.
- **Una contraseña segura.** En un formulario de registro, el chip **Contraseñas** también ofrece **Sugerir una contraseña segura**: 20 caracteres aleatorios (letras, dígitos y algunos símbolos, dentro de la longitud y los caracteres que permite el campo), que se rellenan en el campo de contraseña y en su campo de confirmación. Cuando te registras, la barra te ofrece guardarla.
- **El panel Contraseñas**: **Menú** (⋯) → **Contraseñas**, o [Contraseñas](/browser?panel=passwords).
  - Busca y haz clic en un inicio de sesión para ver su nombre de usuario y su contraseña (**Mostrar contraseña** y **Copiar contraseña**: una contraseña copiada sale del portapapeles a los 30 segundos), su nota, **Editar**, **Eliminar** y **Los agentes pueden usarla**.
  - **+** (**Agregar una contraseña**) agrega una a mano, con un botón de destellos para una contraseña segura. Un inicio de sesión visto en filtraciones de datos se marca como **Filtrada**.
- **Buscar filtraciones** comprueba cada contraseña en la lista de contraseñas vistas en filtraciones de datos de [Have I Been Pwned](https://haveibeenpwned.com/Passwords). Solo los primeros cinco caracteres del hash de cada contraseña salen de tu computadora, nunca la contraseña, y la respuesta se rellena para que tampoco su tamaño revele nada; el resto se compara aquí. Se ejecuta solo cuando lo pulsas.
- **Importar…** abre un selector de archivos para el archivo de contraseñas que exportaste desde Chrome, Edge, Firefox, Safari, Bitwarden o 1Password (un archivo CSV).
  - Primero te dice lo que encontró (nuevas, ya guardadas, omitidas y filas con un código de un solo uso, que no se importan), y luego **Importar**. Una exportación es texto plano que cualquiera puede leer, así que después te ofrece **Mover el archivo a la papelera**.
  - Hydor guarda una copia privada en memoria durante un máximo de 15 minutos. La vista previa y la importación usan esa misma copia aunque edites el archivo exportado. Cada copia admite hasta 20 MB; puede haber hasta ocho en espera, con un total de 40 MB. Vuelve a elegir el archivo cuando caduque o después de reiniciar el servidor.
- **Los agentes pueden usarla** (desactivado al principio, para cada inicio de sesión) permite que los agentes inicien sesión en ese sitio con ella: agrega dos claves a [la bóveda](/guide/connections#keep-keys-in-the-vault), con nombres como `LOGIN_SHOP_EXAMPLE_USERNAME` y `LOGIN_SHOP_EXAMPLE_PASSWORD`, que los agentes pueden escribir solo en ese sitio, por su nombre, sin verlas nunca. Al desactivarla se eliminan, y una contraseña nueva las cambia.

Tus contraseñas se guardan en la base de datos de la bóveda, cifradas con la clave de la bóveda, cada valor vinculado a su propio inicio de sesión. Ninguna ruta de la app envía nunca una contraseña: solo van entre la app de escritorio y su servidor en esta computadora, y a la página cuando pulsas **Mostrar**, **Copiar**, un inicio de sesión de la lista del chip **Contraseñas** o **Guardar**.

Los agentes nunca ven tus contraseñas, tus nombres de usuario ni el panel, salvo un inicio de sesión que tenga activada la opción **Los agentes pueden usarla**, y entonces solo por su nombre. Dónde se guarda la clave de la bóveda y cómo guardar una clave de recuperación se explica en [Dónde se guarda la clave de la bóveda](/guide/connections#where-the-vaults-key-is-kept).

[Configuración → Navegador → Contraseñas](/settings?s=browser&find=Passwords) tiene **Ofrecer guardar contraseñas** (la barra), **Ofrecer una contraseña segura** (la sugerencia del chip **Contraseñas** en los formularios de registro), **Llaves de acceso**, el interruptor de la clave de la bóveda y la clave de recuperación.

Los siguientes límites de llaves de acceso describen el navegador integrado de Electron. En la ventana independiente de Tauri, el navegador elegido gestiona sus propios métodos de inicio de sesión.

Las **llaves de acceso** funcionan como las ofrece Chromium: un sitio que te permite iniciar sesión con una llave de acceso puede usar una llave de seguridad (USB o NFC) en cualquier computadora, y Windows Hello en Windows. En una Mac, Touch ID está desactivado: Apple solo permite que una app lo use cuando Apple ha firmado la app con un grupo de llaveros, y esta copia de Hydor está firmada por sí misma.

Las llaves de acceso guardadas en tu teléfono, en el llavero de iCloud o en otro administrador de contraseñas no son accesibles aquí, y Hydor no guarda llaves de acceso propias.

## Marcadores

Los sitios de la barra de marcadores se fijan en la parte superior de la columna de pestañas en cuanto tienes un marcador en ella (en un teléfono no hay columna de pestañas; tus marcadores están en el menú).

- Haz clic en uno para abrirlo en la pestaña actual; Ctrl+clic (⌘+clic en una Mac) o un clic central lo abre en una pestaña nueva.
- Una carpeta abre una lista de lo que contiene, y diez mosaicos es lo máximo que muestra (un mosaico **…** enumera el resto).
- Haz clic derecho en un mosaico para ver **Abrir**, **Abrir en una pestaña nueva**, **Editar** (**Cambiar nombre** para una carpeta) y **Eliminar**.

Para verlos todos, pulsa **Menú** (⋯) → **Marcadores**, o ve a [Marcadores](/browser?panel=bookmarks). El panel tiene dos lugares, **Barra de marcadores** y **Otros marcadores**, y las carpetas que contienen se abren y se cierran; cada una queda como la dejaste la próxima vez que abras el panel.

![El panel Marcadores: el cuadro de búsqueda, Nueva carpeta, Organizar con IA y las carpetas de la barra y de Otros marcadores](images/web-bookmarks.webp)

- **Buscar en tus marcadores** (el cuadro de la parte superior) encuentra un marcador por sus palabras (consulta [Buscar en tus marcadores](/guide/web#search-your-bookmarks)).
- **Nueva carpeta** (en la parte superior) agrega una carpeta a la barra y pide su nombre.
- **Organizar con IA** (el botón de destellos de la parte superior, junto a **Nueva carpeta**) ordena tus marcadores en carpetas por tema (consulta [Organizar con IA](/guide/web#organize-with-ai)).
- Apunta a una fila para ver **Subir**, **Bajar**, **Editar** (**Cambiar nombre** para una carpeta) y **Eliminar**.
  - También puedes arrastrar una fila: sobre el centro de una carpeta para ponerla dentro, o entre filas para colocarla ahí. Una carpeta no puede ir dentro de sí misma.
  - Al eliminar una carpeta te pregunta antes, y se lleva lo que contiene.
- La dirección de un marcador empieza con http://, https://, file:// o chrome-extension://. Puedes tener hasta 20.000.

### Buscar en tus marcadores

En la parte superior del panel, el cuadro **Buscar en tus marcadores** encuentra marcadores por cada palabra que escribas, en sus nombres y direcciones (las mayúsculas y los acentos no importan), y carpetas por sus nombres. Mientras el cuadro tiene palabras, el panel muestra **Carpetas** (hasta 20) y **Marcadores** (hasta 200) en lugar de las carpetas, y cada marcador muestra su sitio y dónde está, por ejemplo “Barra de marcadores › Importado de Chrome › Investigación”.

- Haz clic en una carpeta para verla entre tus carpetas: la búsqueda se borra y la carpeta se abre.
- Haz clic en un marcador para abrirlo; Ctrl+clic (⌘+clic en una Mac) lo abre en una pestaña nueva.
- Apunta a un marcador para ver **Mostrar en la carpeta**, **Editar** y **Eliminar**.
- **Enter** abre el primer marcador encontrado, y **Esc** borra la búsqueda.

### Organizar con IA

Cuando tienes muchos marcadores, el botón de destellos **Organizar con IA** de la parte superior del panel, junto a **Nueva carpeta**, los ordena en carpetas por tema. También puedes buscar “Organizar marcadores con IA” en el cuadro de búsqueda (Ctrl+K), o ir a [Organizar con IA](/browser?panel=bookmarks&organize=1). Se abre **Organiza tus marcadores con IA**, donde eliges cómo:

- **Mantener mis carpetas** (elegida al principio): tus carpetas, y los marcadores que contienen, quedan como están. Los marcadores sueltos van a la carpeta que mejor les corresponda: una tuya o una nueva.
  - Suelto significa que está en **Otros marcadores** mismo, o en una carpeta que solo reúne marcadores, como “Importado de Chrome” de una importación y las carpetas “Otros marcadores” o “Marcadores del móvil” que contiene (el modelo auxiliar las distingue de tus propias carpetas, en cualquier idioma).
  - Una carpeta recolectora que la clasificación deja vacía se quita (una que ya estaba vacía se queda); ninguna otra carpeta se quita, se renombra ni se mueve.
  - Las carpetas nuevas van al final de **Otros marcadores**, o dentro de una de tus carpetas.
- **Empezar de nuevo**: todos los marcadores pasan a carpetas nuevas por tema, en **Otros marcadores**, y tus carpetas anteriores se quitan. Las carpetas nuevas van primero en **Otros marcadores**, por nombre, con hasta un nivel de subcarpetas; una carpeta que se queda con un marcador que el modelo no pudo ubicar permanece.

En ambos casos, los sitios fijados en tu barra de marcadores (los enlaces propios de la barra) se quedan donde están.

**Qué se envía y a qué modelo.** Solo cuando pulsas **Organizar**, los títulos y las direcciones de tus marcadores (sin lo que sigue a un **?** o **#**) y los nombres de tus carpetas van al modelo auxiliar de la app, el que escribe los títulos de las sesiones y las notas de memoria ([Configuración → Agentes → Modelos → Modelo auxiliar](/settings?s=models&find=Helper%20model)).

- En Automático, es Claude Haiku a través de Claude Code; si no, Codex, siempre que hayas iniciado sesión en ellos; si no, uno de tus modelos Custom; un modelo propio en esta computadora los mantiene aquí.
- No se envía nada en ningún otro momento. Si el título de un marcador es privado, no lo pulses (o pon un modelo en esta computadora como auxiliar).

Funciona en dos pasos: primero determina las carpetas y luego ordena los marcadores en ellas, de 150 en 150; unos cientos de marcadores tardan uno o dos minutos.

- Mientras trabaja, la parte superior del panel dice “Determinando las carpetas…”, luego “Ordenando tus marcadores… 150 de 412” con una barra, y **Detener**, que no cambia nada.
- Al terminar, dice lo que hizo, por ejemplo “Se ordenaron 412 marcadores en 14 carpetas nuevas. Se quitaron 3 carpetas vacías.”, y las carpetas se muestran cerradas para que las nuevas se vean de un vistazo.
- **Deshacer** devuelve cada marcador a como estaba, siempre que no hayas cambiado tus marcadores desde entonces; la X cierra la nota.
- Si falla, no se cambia nada, y **Reintentar** lo abre de nuevo.

Los agentes no pueden organizar tus marcadores por ti: tu propia navegación es solo tuya. Si se lo pides a uno, te dice dónde está el botón.

### Traer marcadores

En **Importar**, dentro del panel, la app enumera los navegadores de esta computadora que tienen marcadores, cada uno con cuántos: Chrome (y Chrome Beta), Chromium, Edge, Brave, Vivaldi, Opera, Firefox y, solo en una Mac, Arc y Safari. Un navegador con varios perfiles aparece una vez por cada uno, con el nombre del perfil.

Pulsa **Importar** en uno y sus marcadores llegan a una carpeta nueva al final de la barra de marcadores, llamada “Importado de Chrome” (“Importado de Chrome (Trabajo)” cuando el navegador tiene varios perfiles).

- Conserva las carpetas propias del navegador: primero lo que estaba en su barra de marcadores, luego sus otros marcadores, los del móvil y el menú de Firefox como carpetas con los nombres que les da ese navegador.
- Se omiten los enlaces que no son páginas web, como los de javascript:, y las carpetas vacías.
- Firefox puede seguir abierto.
- En la app de escritorio, el recorrido de bienvenida también lo ofrece, en una página propia, **¿Traer tus marcadores y tu historial?**, cuando Hydor encuentra otros navegadores en esta computadora (consulta [Hacer el recorrido](/guide/app#take-the-tour)).

La primera vez que abres la página Navegador, cuando Hydor encuentra otros navegadores en esta computadora y todavía no se te ha ofrecido la importación (cuenta la página del recorrido), una barra sobre la página pregunta “¿Traer tus marcadores y tu historial de Google Chrome y Firefox?”, con los nombres de los navegadores que encontró.

- **No, gracias** la cierra, e **Importar…** abre el panel **Importar marcadores e historial** ([Importar marcadores e historial](/browser?panel=import)).
- La barra se muestra solo en esa visita; el panel está disponible en cualquier momento en esa dirección, y el cuadro de búsqueda (Ctrl+K) lo encuentra. Los paneles **Marcadores** e **Historial** también tienen **Importar** al pie.
- El panel tiene una nota, “Los marcadores llegan a una carpeta nueva al final de la barra de marcadores, y el historial se suma al tuyo. Todo se queda en esta computadora.”, luego los interruptores **Marcadores** e **Historial** (ambos activados) y una fila por cada navegador (y perfil) con cuántos marcadores y páginas de historial tiene, e **Importar**, que trae lo que está activado, como hace la página del recorrido.
- **Importado** aparece junto a lo que llegó, en ambos lugares. Si no se encuentra ninguno, dice “No se encontró ningún otro navegador en esta computadora.”

Safari guarda sus marcadores donde macOS los protege.

- Hasta que lo permitas, su fila dice “Hydor no puede leer los marcadores de Safari: permítelo en Configuración del Sistema → Privacidad y seguridad → Acceso total al disco”.
- Su fila muestra **Abrir Configuración del Sistema** en lugar de **Importar**: abre Configuración del Sistema → Privacidad y seguridad → Acceso total al disco, donde activas Hydor (agrégalo con **+** si no aparece en la lista).
- Cuando vuelves a Hydor, comprueba de nuevo, y aparecen el recuento de Safari e **Importar**.
- Si aún no puede leer Safari, la fila añade “¿Lo permitiste? Puede que macOS necesite que reabras Hydor primero: sal de Hydor y ábrelo de nuevo.”

Para traer un archivo en su lugar, pulsa **Desde un archivo** y elige un archivo de marcadores exportado desde cualquier navegador (un archivo .html, de hasta 20 MB). Llega a una carpeta llamada “Marcadores importados”.

### Sacar tus marcadores

**Exportar**, bajo **Importar**, guarda todos tus marcadores como `bookmarks.html`, que Chrome, Firefox y Safari pueden importar.

## Extensiones de Chrome

En la versión candidata de Tauri, **Hydor browser filters** es el componente fijo que administra Hydor. Se inicia con el navegador de la app y mantiene las páginas auxiliares privadas en su propio contexto. Las extensiones que instalas conservan sus reglas de revisión y acceso privado. El ciclo de vida del componente ya está conectado; el filtrado integrado completo sigue en desarrollo.

![Revisa el acceso de la extensión antes de permitir perfiles de tareas con nombre](images/web-extension-review.webp)

Hydor comprueba las firmas de los paquetes CRX2 y CRX3 descargados antes de instalarlos. Si la firma no es válida, la descarga cambia o el paquete está dañado, se conserva la extensión anterior. Una carpeta que cargas tú es código fuente local, no un paquete firmado de la tienda.

En la versión preliminar de Tauri se conservan las extensiones y preferencias guardadas, pero los interruptores anteriores no autorizan su ejecución. En **Extensiones**, elige **Revisar acceso**, comprueba los permisos solicitados y elige **Aprobar copia**. Selecciona **También en los navegadores de los agentes** en esa revisión para incluir los perfiles de tareas con nombre. Solo se ejecuta la copia fija que revisaste; los cambios en la carpeta de origen requieren otra revisión. Una aprobación solo para tu navegador personal retira el permiso de las tareas, pero conserva la preferencia guardada. Desactivar el acceso para tareas retira la copia de los perfiles de tareas en ejecución y conserva el consentimiento para después. Desactivar o quitar la extensión retira la aprobación en todas partes. Al cerrar un perfil del navegador, Hydor le da tiempo para guardar su estado. Un navegador bloqueado o un fallo de seguridad puede seguir requiriendo una detención inmediata. Las copias aprobadas para tareas también se ejecutan cuando el servidor independiente no tiene una ventana de escritorio. Los clientes web siguen iniciando sesión de la forma habitual; esto no abre tu navegador personal ni desbloquea la caja fuerte.

Las extensiones de tareas necesitan un Chromium completo con su aislamiento y usan la carpeta existente del perfil con nombre. Los navegadores sin perfil y las pestañas privadas quedan excluidos. La activación en tu navegador personal sigue esperando mientras haya pestañas entregadas a agentes abiertas. Las revisiones caducan a los cinco minutos. En la navegación transmitida, las páginas emergentes se abren en una pestaña. Las extensiones aprobadas muestran el texto de la insignia y la descripción emergente de la pestaña normal seleccionada. Las insignias se ocultan mientras la página carga, en pestañas en reposo o privadas, o cuando un agente controla el navegador. Al seleccionar una pestaña también se activa en Chromium; leer una insignia no selecciona pestañas ni ejecuta acciones de extensiones.

Tu propio navegador puede ejecutar extensiones de Chrome: un administrador de contraseñas, un modo oscuro, un traductor. Pulsa **Menú** (⋯) → **Extensiones**, o ve a [Extensiones](/browser?panel=extensions). Las extensiones se ejecutan en el navegador propio de la app de escritorio. En otros lugares, el panel las conserva y lo indica («Extensions run in the desktop app’s own browser. They are kept here and run there.»). Una extensión se ejecuta con tus inicios de sesión y puede leer los sitios que solicita, así que añade solo las que sean de confianza.

### Añadir una extensión

- **Desde Chrome Web Store**: pega el enlace de la extensión (una dirección de chromewebstore.google.com o chrome.google.com/webstore) o su id (32 letras de la a a la p) en **Desde Chrome Web Store** y pulsa **Añadir**.
  - O abre la página de la extensión en tu propio navegador y pulsa **Añadir a Hydor** en la barra superior.
  - La app la descarga desde Chrome Web Store (una solicitud a Google) y conserva su id de Web Store.
- **Desde una carpeta**: pulsa **Elegir una carpeta** (en la app de escritorio) o escribe la ruta de la carpeta (en otros lugares: una carpeta de la computadora donde se ejecuta la app), para una extensión sin empaquetar que tenga un manifest.json. Se usa donde está, sin copiarse, de modo que se vean los cambios de un desarrollador.
- **Desde tus otros navegadores**: las extensiones instaladas en Chrome, Edge, Brave y otros navegadores basados en Chromium de esta computadora aparecen en una lista, cada una con una casilla. Marca las que quieras y pulsa **Importar**. Las que ya están aquí indican «Already here», y las que están desactivadas en su navegador indican «Off there».

Las extensiones no se actualizan solas. Vuelve a añadir una desde Chrome Web Store para obtener su versión más reciente; reemplaza a la anterior.

### Desactivar una extensión o quitarla

Cada extensión del panel muestra su icono, nombre y versión, y un interruptor que la activa o desactiva. **Quitar** la elimina (los archivos de una carpeta se conservan). **Opciones** abre su página de opciones en una pestaña.

Cuando una extensión tiene un botón en la barra de herramientas, aparece a la derecha de la barra de direcciones mientras está activada y fijada: haz clic en él para abrir su ventana emergente bajo el botón; una insignia en él, un número o unas pocas letras, muestra lo que informa la extensión.

Las extensiones que no has fijado no tienen un botón propio, y están en el botón **Extensiones** (la pieza de rompecabezas), después de las demás. Se muestra mientras haya al menos una extensión activada.

- **Usar una extensión desde el menú**: pulsa **Extensiones** y haz clic en el nombre de una extensión para usarla, como harías con su botón. También aparece en la lista una extensión sin botón propio en la barra de herramientas: su nombre abre su página de opciones si la tiene.
- **Fijarla o dejar de fijarla**: la chincheta junto a una extensión en ese menú (**Fijar en la barra de herramientas**, o **Dejar de fijar de la barra de herramientas** cuando está fijada) muestra u oculta su botón en la barra de herramientas. La chincheta se ilumina mientras está fijada. Fijar solo cambia la barra de herramientas: la extensión sigue ejecutándose en ambos casos.
- **Más opciones para una extensión**: el **⋮** junto a ella tiene **Opciones** (cuando tiene una página de opciones), **Desactivar** y **Quitar**, que pregunta antes.
- **Administrar extensiones**, al pie del menú, abre el panel.
- **Haz clic con el botón derecho en un botón** de la barra de herramientas para ver un pequeño menú con su nombre y luego **Opciones** (cuando tiene una página de opciones), **Dejar de fijar**, **Quitar** y **Administrar extensiones**.
- **Fijar en la barra de herramientas** también es un interruptor en el panel, bajo cada extensión que está activada y tiene un botón.

Una extensión nueva empieza fijada. Las extensiones que importas desde Chrome conservan las chinchetas que tenían allí: las que tenías fijadas en Chrome están fijadas aquí, y las demás están en el menú **Extensiones**. Si haces clic en una extensión que no se está ejecutando en este navegador, te lo indica («… isn’t running in this browser»).

**También en los navegadores de los agentes** está desactivado al principio. Una vez activado, la extensión también se ejecuta en los navegadores de los agentes que conservan los inicios de sesión, los que usan un perfil (consulta [Conservar inicios de sesión con perfiles](/guide/web#keep-sign-ins-with-profiles)), y solo en esos. Los navegadores que empiezan desde cero nunca reciben extensiones. (En un servidor, las carga un Chromium o un Chrome for Testing; Google Chrome ya no lo hace).

### Qué puede no funcionar

El navegador de la app de escritorio tiene la mayor parte de lo que Chrome ofrece a las extensiones.

Lo que funciona:

- El contenido que una extensión añade a las páginas, las ventanas emergentes, las páginas de opciones, los ajustes guardados, los mensajes, las insignias, las notificaciones (se muestran como las del sistema) y las alarmas.
- Lo que una extensión hace con tus pestañas: ve la pestaña en la que estás y la dirección y el título de las páginas que puede leer; abre pestañas (al frente, como en Chrome), cambia a ellas y las cierra, y detecta cuándo se cargan o cambian.
- Sus descargas se guardan como las tuyas, lee y establece las cookies de los sitios que puede usar, las páginas en segundo plano que crea para sí misma (offscreen) se ejecutan, y su panel lateral se abre bajo su botón, igual que una ventana emergente.

Cosas que pueden no funcionar: bloquear o modificar solicitudes (en lo que se basan muchos bloqueadores de anuncios), iniciar sesión con una cuenta, el historial y los marcadores del navegador, los grupos de pestañas, los atajos de teclado de una extensión y los elementos que una extensión añade al menú contextual (se aceptan, pero nunca se muestran).

La fila de la extensión indica cuáles solicita, en una línea como «Some parts may not work here: blocking or changing requests, signing in with an account». Se basa en lo que la extensión solicita, así que aun así puede funcionar bien.

## Entregar una página a un agente

Un agente nunca recibe tu propio navegador. Puedes darle una página de él, de dos maneras (una [pestaña privada](/guide/web#private-tabs) no se puede entregar: **Preguntar** aparece atenuado allí, y la app rechaza la copia de su página):

| | **Preguntar** | **Hacer** |
|---|---|---|
| Qué recibe el agente | Una copia de la página para leer | Una pestaña donde trabajar |
| ¿Puede tocar la página? | No: lee la copia | Sí, solo en ese sitio |
| Tus inicios de sesión | No los ve | Se usan en ese sitio |

Ambas están en **Preguntar** en la barra, que abre la columna junto a la página con un interruptor, **Preguntar** o **Hacer** (consulta [Preguntar junto a la página](/guide/web#ask-beside-the-page)). Funcionan en una página de un sitio web. El cuadro de la barra hace ambas cosas con lo que escribes, según indique el interruptor: su fila **Ask about this page: “…”** pasa a ser **Do it on this page: “…”** mientras está elegido **Hacer**.

### Preguntar sobre esta página

El agente recibe una copia de la página, un archivo con su título, su dirección, lo que tenías seleccionado en ella y su texto legible (hasta 200.000 caracteres), y empieza una nueva sesión con tu pregunta, con el agente y el modelo que usó por última vez la página de inicio. La respuesta se muestra en la columna junto a la página, y **Abrir como sesión** te lleva a ella.

El agente no puede tocar la página ni ver tus inicios de sesión: lee la copia. Deja que la página termine de cargarse primero, ya que la copia es lo que muestra la pestaña en ese momento.

### Hacerlo en la página

Con **Hacer** elegido en Preguntar, la columna pregunta «What should an agent do on this page?» e indica lo que recibe el agente. Elige **Claude Code** o **Custom** con el botón del agente (solo estos dos se pueden limitar al navegador; la app rechaza los demás) y pulsa **Hazlo**. Las palabras que elegiste en la página con **Ask an agent about**, o una imagen de **Preguntar sobre esta imagen**, van con la solicitud. El agente recibe:

- **Una pestaña propia**, en el navegador que conserva tus inicios de sesión, abierta en la dirección de tu página: ha iniciado sesión como tú en ese sitio. Tu propia pestaña se queda donde está.
- **Solo ese sitio**: las páginas de otros lugares no se le abrirán. Para una página de esta computadora, es solo esa dirección.
- **Solo el navegador**: sin comandos, sin archivos, sin búsqueda web, sin otras apps, sin memoria y sin subagentes. Una sesión así no se puede continuar en otro agente, y una bifurcación de ella sigue limitada al navegador.
- **Una pausa antes de enviar**: pregunta, como se indicó antes, antes de pulsar un botón que envíe, publique, elimine o transfiera algo, y se le indica que te pregunte cuando no esté seguro (consulta [Botones que envían, publican o eliminan](/guide/web#buttons-that-send-post-or-delete)). Pagar queda en tus manos, como siempre.

El primer mensaje del agente le indica que tu página está abierta en su navegador y que trabaja allí solo. El navegador debe estar activado en Configuración (**Un navegador para agentes**). Después de pulsar **Hazlo**, la pestaña del agente se muestra en lugar de la página, con su conversación al lado (consulta [Agentes trabajando](/guide/web#agents-at-work)).

De vuelta en tus pestañas, Preguntar para esa pestaña muestra la conversación, con **Verlo trabajar** (la pestaña del agente vuelve a mostrarse), **Abrir como sesión** y **Nueva solicitud**.

### Recuperar la página

En el navegador de un agente que recibió tu página, el panel sobre su cuadro de mensaje dice «Your tab from example.com» con **Recuperar**, y la barra también lo muestra mientras lo observas. Púlsalo para cerrar la pestaña del agente y abrir la página como una pestaña nueva tuya, al frente. Al agente se le dice «I took the page back: it is mine again».

Su navegador se cierra con su última pestaña, y por lo demás como el de cualquier sesión cuando esta termina (consulta [Cuándo se cierra el navegador](/guide/web#when-the-browser-closes)).

## Agentes trabajando

Mientras un agente tiene un navegador abierto, la columna de pestañas lo muestra en **Agentes trabajando**, con una fila para cada uno, con el título de la sesión y lo que está haciendo («Clicking “Sign in”», «Waiting for you», «You are driving: the agent waits»). La lista se mantiene actualizada, y esta parte no existe cuando ningún agente tiene un navegador abierto.

Haz clic en una fila para ver ese navegador en lugar de la página (o haz clic con el botón derecho en ella y elige **Ver junto a esta página** para mantener tu propia página a su lado: consulta [Vista dividida](/guide/web#split-view)):

- La página se muestra con las preguntas del agente encima, como en [Toma el control para iniciar sesión, resolver una comprobación o pagar](/guide/web#take-over-to-log-in-solve-a-check-or-pay), y un anillo alrededor: ámbar mientras espera por ti, azul mientras tú lo manejas.
  - El cuadro muestra una etiqueta con el agente y el título de la sesión (su **×**, **Volver a tus pestañas**, regresa) y la dirección de la pestaña del agente.
- La barra tiene **Detener** mientras el agente trabaja, **Tomar el control** (o **Devolver**, cuando tú lo manejas), **Recuperar** para una página que le entregaste, y **Abrir la sesión**. En la app de escritorio, haz clic dentro de su página para usarla tú mismo; el agente espera.
- La columna de la derecha muestra la conversación de la sesión, en vivo, con su cuadro de mensaje: míralo trabajar, respóndele o envíale un mensaje. **Abrir la sesión** y **×** están en la parte superior.

## Configurar el navegador

Abre [Configuración → Capacidades → Navegador](/settings?s=browser) («Un navegador web que usan los agentes, que puedes ver y controlar tú»).

![Configuración → Navegador: el interruptor del navegador de los agentes, Chromium, los límites y los perfiles](images/web-agent-browser.webp)

### Un navegador para los agentes

[Un navegador para los agentes](/settings?s=browser&find=A%20browser%20for%20agents) es el interruptor que está junto al título de la sección. Activa o desactiva el navegador para todos los agentes. Se activa solo cuando se encuentra un Chromium, y no se puede activar hasta entonces. Cuando está desactivado, los agentes no reciben las herramientas del navegador. Además, cada agente tiene su propio interruptor **Usar un navegador**, en [Lo que puede usar](/guide/agents#what-it-may-use): un agente que lo tenga desactivado no recibe las herramientas del navegador, sin importar lo que se configure aquí.

### Chromium

[Chromium](/settings?s=browser&find=Chromium) muestra el que se está usando, con su versión, y dónde está en su (i). La app elige, en este orden:

1. En la app de escritorio, **el propio navegador de la app de escritorio**.
2. Un Chrome o Chromium instalado en esta computadora.
3. Uno que ella descargó.
4. Uno que instaló Playwright (una herramienta para probar navegadores).

Cuando encuentra más de uno, un selector te permite elegir: **El mejor encontrado**, o uno en particular.

El navegador propio de la app de escritorio no necesita descarga y no tiene una ruta que mostrar. Mientras es el que está en uso, la fila dice «Las páginas se muestran en la ventana de la app.», y **Descargar Chrome** y **Mostrar una ventana** no aparecen, porque ninguno tiene sentido para él. Si eliges otro Chromium, vuelven a aparecer. La página Navegador (tu propio navegador) usa el mismo motor.

Cuando no se encuentra ninguno, la fila lo indica y ofrece descargar Chrome for Testing (unos 170 MB) en la carpeta de datos de la app: pulsa **Descargar Chrome**; una barra muestra el progreso y, si falla, la fila explica por qué. El botón permanece mientras no exista una copia descargada, aunque se haya encontrado otro Chromium.

Si el sandbox propio de Chrome (el muro entre las páginas y el resto de la computadora) no puede ejecutarse en esta computadora, una nota lo indica. Las páginas siguen sin poder acceder a la red de esta máquina, pero limita los perfiles a los sitios que necesites.

### Mostrar una ventana

[Mostrar una ventana](/settings?s=browser&find=Show%20a%20window) está desactivado al principio: el navegador se ejecuta fuera de la vista y tú lo ves en la app. Si lo activas, además abre una ventana en la pantalla de esta computadora. El headless shell de Playwright (un Chromium sin ventana) no puede mostrar una, así que con él el interruptor se queda desactivado. El cambio se aplica la próxima vez que se inicie el navegador. No aparece mientras se usa el navegador propio de la app de escritorio.

### Mantener las páginas fuera de esta máquina y su red

[Mantener las páginas fuera de esta máquina y su red](/settings?s=browser&find=Keep%20pages%20off%20this%20machine%20and%20its%20network) está activado al principio. Las páginas no pueden acceder a esta computadora ni a las direcciones privadas de su red (routers, impresoras, esta app), ya sea por una conexión directa o por el nombre de un sitio que luego lleva a una de esas direcciones: toda conexión pasa por un punto de control de la app.

Una sesión aún puede abrir su propio servidor de desarrollo una vez que lo permitas (consulta [Permitir que una sesión abra un sitio de esta computadora o de tu red](/guide/web#let-a-session-open-a-site-on-this-computer-or-your-network)). Si lo desactivas, las páginas pueden acceder a tu red, pero Hydor en sí sigue fuera de su alcance.

### Capturas de pantalla para modelos que ven imágenes

[Capturas de pantalla para modelos que ven imágenes](/settings?s=browser&find=Screenshots%20for%20models%20that%20see%20images) está activado al principio: los agentes cuyo modelo ve imágenes pueden mirar la página con recuadros numerados dibujados encima. Los modelos que solo leen texto siempre reciben la página como texto; con esto desactivado, todos los modelos la reciben así.

### Preguntar antes de enviar en sitios con sesión iniciada

[Preguntar antes de enviar en sitios con sesión iniciada](/settings?s=browser&find=Ask%20before%20sending%20on%20signed-in%20sites) está activado al principio. Antes de que un agente envíe, publique, elimine o transfiera algo en un sitio en el que ha iniciado sesión, se te pregunta (consulta [Botones que envían, publican o eliminan](/guide/web#buttons-that-send-post-or-delete)). Si lo desactivas, los agentes pulsan esos botones sin preguntar, en los sitios en los que un perfil tiene la sesión iniciada y en una página que tú les hayas entregado. Los pagos se detienen en cualquier caso.

### Sitios: solo estos, nunca estos

En [Sitios](/settings?s=browser&find=Sites) hay dos listas que se aplican al navegador de todas las sesiones, un sitio por línea, como example.com (sus subdominios también cuentan):

- **Solo estos sitios**: cuando tiene alguno, el navegador abre páginas únicamente en esos sitios. Vacía significa cualquier sitio.
- **Nunca estos sitios**: no se carga nada de estos sitios.

**Guardar sitios** aparece junto al título del grupo cuando los cambias: púlsalo. Puedes pegar direcciones completas: la app conserva solo el sitio («https://www.example.com/page» se convierte en example.com). Cada sesión puede añadir los suyos en el menú de su navegador (**Sitios de esta sesión**).

### Conservar los inicios de sesión con perfiles

Un perfil es una carpeta de navegador propia que conserva los inicios de sesión entre sesiones, de modo que los agentes puedan trabajar en sitios en los que has iniciado sesión sin que tu contraseña llegue nunca a ellos. Tu propio perfil de Chrome nunca se usa. En [Perfiles](/settings?s=browser&find=Profiles):

1. Pulsa **Nuevo perfil**, ponle un nombre (como Trabajo o Compras) y pulsa **Añadir**.
2. Se abre una ventana, «Iniciar sesión en sitios · Trabajo». Escribe un sitio en el que iniciar sesión, como github.com/login, y pulsa **Abrir**.
3. Haz clic y escribe en la página como en cualquier navegador (en un teléfono, **Teclado** abre tu teclado) e inicia sesión. Abre más sitios de la misma manera.
4. Cierra la ventana cuando termines. Los inicios de sesión se quedan en el perfil.

Para usarlo, abre el navegador de una sesión, luego **Opciones del navegador** (⋯) → elige el perfil en **Perfil**. Al elegirlo, el navegador se cierra; se vuelve a abrir, con la sesión iniciada, la próxima vez que lo abra el agente o tú, y el panel muestra el nombre del perfil. Las sesiones que usan el mismo perfil comparten sus inicios de sesión.

Cada perfil de la lista tiene **Iniciar sesión en sitios** (para iniciar sesión en más) y un menú **⋯** con **Cambiar nombre** y **Eliminar**, que también elimina sus inicios de sesión y todo lo que el navegador guardó para él, y cierra los navegadores que lo usan. Si aún no hay perfiles, la lista indica que el navegador de cada sesión empieza de cero, sin sesión iniciada en ningún sitio.

### Tu propia navegación

En la app de escritorio, [Configuración → Navegador](/settings?s=browser) también tiene un grupo **Tu propia navegación** («La página Navegador: páginas que usas tú, a las que los agentes nunca tienen acceso»). En otros lugares el grupo no aparece. Contiene:

- una fila de [Navegador predeterminado](/settings?s=browser&find=Default%20browser) («Hydor es tu navegador predeterminado» o «Otro navegador es tu navegador predeterminado», con **Establecer como predeterminado**: consulta [Establecer Hydor como tu navegador predeterminado](/guide/web#make-hydor-your-default-browser));
- tres filas que abren los paneles de la página Navegador: [Marcadores](/settings?s=browser&find=Bookmarks) («Los tuyos, con los de los otros navegadores de esta computadora»), [Extensiones](/settings?s=browser&find=Extensions) («Extensiones de Chrome, en la app de escritorio») y [Configuración del navegador](/settings?s=browser&find=Browser%20settings) («Página de inicio, motor de búsqueda, traducción, páginas oscuras, bloqueador de anuncios, historial y borrado de lo que ha guardado»).

Consulta [Marcadores](/guide/web#bookmarks), [Extensiones de Chrome](/guide/web#chrome-extensions) y [Configuración del navegador](/guide/web#browser-settings).

## Permitir que los agentes usen tu computadora

En la app de escritorio, en Mac, Windows y Linux, los agentes también pueden usar la propia computadora, como una persona sentada frente a ella: ven su pantalla y usan su mouse y su teclado, en cualquier app (Notas o Calendario en una Mac, el Bloc de notas o Excel en Windows, Archivos en Linux, una app a la que el navegador no llega). Para los sitios web se quedan en el navegador, que es más rápido y seguro.

El **Uso de la computadora** está desactivado al principio. Además, cada agente tiene su propio interruptor **Usar la computadora**, en [Lo que puede usar](/guide/agents#what-it-may-use): un agente que lo tenga desactivado no puede usar la computadora, aunque el Uso de la computadora esté activado.

![Configuración → Uso de la computadora: el interruptor, los dos permisos de macOS y la nota sobre cómo detener a un agente](images/web-computer.webp)

En macOS, las solicitudes sucesivas reutilizan el proceso auxiliar de entrada, que termina correctamente al cerrarse la conexión. Detener sigue interrumpiendo las acciones en curso.

Puede usarlo cualquier programa que ejecute la app: Claude Code, Codex, Custom, Antigravity CLI, Grok Build y otros agentes que hablen ACP, en la medida en que su programa acepte las herramientas de la app y muestre sus imágenes a su modelo.

Un modelo de Custom que no ve imágenes recibe cada captura de pantalla descrita con palabras por el modelo auxiliar, con la ubicación de cada botón, campo y enlace, para que sepa dónde hacer clic (esto requiere un modelo auxiliar que vea imágenes: consulta [Imágenes para modelos que no ven](/guide/custom#images-for-models-that-dont-see)).

### Activar el uso de la computadora

Abre [Configuración → Capacidades → Uso de la computadora](/settings?s=computer) («Los agentes ven tu pantalla y usan el mouse y el teclado, en la app de escritorio») y activa el interruptor [**Uso de la computadora**](/settings?s=computer&find=Computer%20use) que está junto al título de la sección. Después, según lo que necesite tu sistema:

- **En una Mac**, concede a Hydor los dos permisos de macOS.
  - Junto a [**Accesibilidad**](/settings?s=computer&find=Accessibility), el permiso de macOS para usar el mouse y el teclado, pulsa **Permitir…**. macOS pregunta si Hydor puede controlar esta computadora, y se abre Configuración del Sistema en **Privacidad y seguridad → Accesibilidad**: activa **Hydor** allí.
  - Junto a [**Grabación de pantalla**](/settings?s=computer&find=Screen%20Recording), el permiso de macOS para ver la pantalla, pulsa **Permitir…** y activa **Hydor** en **Grabación de pantalla** (**Grabación de pantalla y audio del sistema** en macOS 15).
  - Si macOS te pide cerrar y volver a abrir Hydor, hazlo: los agentes en ejecución continúan.
  - Un permiso que macOS ha concedido muestra **Permitido** y se conserva cuando la app se actualiza.
  - Si Configuración del Sistema muestra **Hydor** activado pero Configuración sigue diciendo **Permitir…**, ese interruptor es de una versión anterior (antes de la 0.28.1, cada actualización volvía a necesitar los permisos): pulsa **Permitir…**, lo que lo borra, y vuelve a activar **Hydor**.
- **En Windows** no hay nada que permitir. Los programas que se ejecutan como administrador quedan fuera del alcance del agente, y también la pantalla mientras está bloqueada.
- **En Linux** funciona en un escritorio X11 (Xorg) con Python 3, que casi todos los sistemas tienen.
  - Un escritorio con Wayland, como lo son hoy GNOME y KDE en la mayoría de los sistemas, no deja que ninguna app vea la pantalla ni use el mouse y el teclado de las demás: la sección lo indica, y también cómo iniciar sesión en una sesión X11 en su lugar (en Ubuntu, el engranaje de la pantalla de inicio de sesión → **Ubuntu on Xorg**).

Cuando algo impide que el uso de la computadora funcione en esta computadora, la sección dice qué, en un recuadro amarillo en la parte superior (con el interruptor desactivado, una nota indica que los agentes no pueden usar esta computadora). La sección está en Configuración en todas partes, pero solo la app de escritorio puede hacerlo: en los demás lugares lo indica.

### Qué hacen los agentes en tu computadora

La primera vez que un agente de una sesión quiere usar la computadora, una tarjeta en la conversación pregunta: «¿Permitir que el agente use tu Mac?» («tu PC» en Windows, «tu computadora» en Linux), con **Permitir en esta sesión** y **Ahora no**. La sesión espera tu respuesta y recibes una notificación. Una vez permitido, el agente puede:

- mirar la pantalla (la pantalla principal, reducida; las otras pantallas no se muestran);
- hacer clic, doble clic, clic derecho, arrastrar, desplazarse y mover el puntero;
- escribir texto, en cualquier idioma, y pulsar teclas y atajos como ⌘C en una Mac o Ctrl+C en Windows y Linux;
- abrir una app por su nombre, tal como lo muestra el menú Inicio o el menú de aplicaciones.

Mientras un agente trabaja, un resplandor bordea los extremos de tu pantalla, en todas las pantallas, y una nota en la parte inferior dice «Un agente está usando tu Mac» (tu PC, tu computadora) y «Pulsa Esc para detenerlo».

- Los clics lo atraviesan y nunca toma el teclado.
- Es solo para ti: las capturas de pantalla del agente nunca lo muestran (se oculta durante el instante en que se toma una captura y vuelve).
- En Linux necesita un escritorio que componga sus ventanas, como hacen GNOME, KDE, Xfce, Cinnamon y MATE; sin uno no hay resplandor, y el icono de la bandeja sigue indicando que un agente está trabajando.

### Ver dónde señala el agente en tu pantalla

El agente mueve tu propio puntero del mouse, que es pequeño y fácil de perder. Por eso, mientras trabaja, un anillo grande con un halo suave, en los colores del resplandor, rodea el puntero, con una etiqueta **Agente** a su lado:

- El puntero se desliza brevemente hasta el destino, acompañado por el anillo.
- donde hace clic, se expande una onda (discontinua para un clic derecho, dos para un doble clic), y mientras mantiene pulsado el botón (un arrastre), el anillo se estrecha y sigue el arrastre;
- las palabras que escribe y las teclas que pulsa (Ctrl+S, Enter) aparecen un momento junto a la etiqueta, y un desplazamiento muestra su dirección con flechas.

El anillo forma parte del resplandor: los clics lo atraviesan, nunca toma el teclado, las capturas de pantalla del agente nunca lo muestran y, en Linux, necesita un escritorio que componga sus ventanas.

Si las acciones son previsibles, como hacer clic en un campo y escribir en él, basta una captura al final. Si Hydor no puede confirmar qué aplicación se abrió, se detiene antes de la siguiente acción.

Cada paso aparece en la conversación como una línea con una pequeña imagen de la pantalla después de él: haz clic en la imagen para verla grande, y en la línea para ver la respuesta completa del agente. Las filas también se abren con el teclado; si hay varias acciones, muestran su número.

- Al abrirla, la imagen marca dónde actuó el paso: un anillo donde hizo clic (dos para un doble clic, discontinuo para un clic derecho), una línea a lo largo de un arrastre, una flecha donde se desplazó, numerados cuando el paso hizo varias cosas.
- La app conserva las imágenes de los últimos 200 pasos de cada sesión; las de las sesiones sin actividad durante un mes se eliminan.

A los agentes se les indica que miren antes de actuar, que usen el navegador para los sitios web y que nunca escriban contraseñas, números de tarjeta ni códigos, ni paguen, compren o envíen dinero: para eso se detienen y te piden que lo hagas tú. Solo una sesión usa la computadora a la vez.

### Detener a un agente que usa tu computadora

Mientras un agente usa la computadora, se muestran el resplandor y su nota, el icono de la app lo indica (en una Mac, «Agente usando tu Mac» junto a él en la barra de menús) y su sesión muestra «El agente está usando tu Mac» (tu PC, tu computadora) encima del cuadro de mensaje. Para detenerlo de inmediato:

- pulsa **Esc**, en cualquier app (en una Mac, también funciona **⌘⇧Esc**). Esc detiene al agente solo mientras hay uno trabajando, y si el propio agente pulsa Escape, por ejemplo para cerrar un diálogo, eso no lo detiene;
- elige **Detener** en el menú del icono de la app: en la barra de menús en una Mac, el área de notificaciones en Windows, la bandeja del sistema en Linux;
- o pulsa **Detener** encima del cuadro de mensaje de la sesión, o en Configuración → Uso de la computadora.

Detenerlo termina lo que el agente está haciendo y retira el permiso de todas las sesiones: un agente que quiera volver a usar la computadora vuelve a preguntar en la tarjeta («Has detenido al agente que usaba tu Mac. ¿Dejar que continúe?»). Desactivar **Uso de la computadora** hace lo mismo.

En la versión candidata de Tauri, **Computer → Stop** usa un canal privado al backend de la propia app y espera la confirmación de que se retiraron los permisos de las sesiones. Cerrar el backend también los retira. El control de la computadora sigue bloqueado hasta completar la capa visual nativa, las comprobaciones de permisos y la prueba física de las teclas para detenerlo. Stop también retira las tarjetas de aprobación pendientes y cancela las comprobaciones o acciones que esperan para ejecutarse; una respuesta tardía no restablece el acceso. Las terminales de tus sesiones siguen funcionando. Tauri también exige confirmación nativa antes de liberar Escape u ocultar su capa visual; si falla la confirmación, se rechaza la acción en la computadora.

La versión candidata de Tauri consulta los permisos de Accesibilidad y Grabación de pantalla de macOS por su canal privado con el backend. Consultar el estado nunca solicita permiso. Los botones existentes solo pueden solicitar esos dos permisos; los servidores sin ventana no tienen ese acceso. Si no se puede confirmar el permiso de pantalla, se indica desconocido, no concedido. Los avisos del sistema y el control real aún requieren pruebas en el dispositivo; las pruebas aisladas simulan los permisos sin abrir avisos.

Stop también espera a que se suelte un botón mantenido entre llamadas a herramientas. Otra sesión no puede controlar la entrada hasta que termine la limpieza. Si falla, Stop informa del fallo y las teclas nativas de parada siguen activas para que puedas reintentarlo. La limpieza de una acción anterior no puede soltar la entrada de una sesión más reciente. Terminar un turno, quitar una sesión o desactivar el uso de la computadora también programa la limpieza.

## Pregunta a un agente

- ¿Por qué Tauri espera los estilos iniciales que ocultan contenido antes de que una página ejecute sus propios scripts?

- ¿Cómo permito anuncios en una vista previa de desarrollo en Tauri y vuelvo a bloquearlos?

- ¿Cómo inicio sesión con una llave de acceso en la ventana del navegador de Tauri?

- ¿Por qué la barra de direcciones y la búsqueda siguen el panel que pulso en la vista dividida de Tauri?

- ¿Cómo cambio el zoom o exporto un PNG o PDF en Tauri?

- ¿Cómo guardo o descarto un inicio de sesión desde la barra de contraseñas en Tauri?
- ¿Dónde abro mi navegador en la versión preliminar de Tauri y qué herramientas siguen pendientes?
- ¿Cómo pausa Tauri una pestaña sin volver a cargar su página?
- "¿Cómo puedo escribir en un panel en vivo sin cambiar otro?" (Cuando tienes el control, cada panel envía las entradas solo a su propia pestaña.)

- “Mantén Naget Search en primer lugar y usa DuckDuckGo solo si falla Naget Search.”
- “Activa SearXNG en https://searx.example.org, ponlo el primero entre los proveedores de búsqueda y pruébalo.”
- “¿Qué páginas leíste para esa respuesta pero no citaste?” (la línea **Fuentes** lo indica: **· 8 más leídas**, o **Se leyeron 9 páginas · ninguna citada**)
- “Desactiva DuckDuckGo en la búsqueda web.”
- “Da a los agentes 50 resultados de búsqueda por defecto.”
- “Que el navegador no abra nunca facebook.com ni tiktok.com.”
- “Muestra el navegador en una ventana en esta computadora y desactiva sus capturas de pantalla.”
- “Crea un perfil de navegador llamado Compras.” (Iniciar sesión en sitios dentro de él te corresponde a ti, en Configuración → Navegador.)
- “¿Cómo traigo las contraseñas que guardé en Chrome?” (expórtalas desde el **Administrador de contraseñas** de Chrome como un archivo y luego usa **Importar…** en el panel **Contraseñas**; después te ofrece enviar el archivo a la papelera)
- “¿Pueden los agentes usar mi contraseña guardada de la cuenta de mi biblioteca?” (solo si activas **Los agentes pueden usarla** para ese inicio de sesión en el panel **Contraseñas**; entonces la escriben en ese sitio por su nombre, sin verla nunca)
- “¿Cómo compruebo si mis contraseñas guardadas aparecieron en una filtración de datos?” (**Buscar filtraciones** en el panel **Contraseñas**; los agentes nunca ven tus contraseñas, así que pulsarlo te corresponde a ti)
- “Deja de preguntarme antes de que los agentes pulsen Enviar o Eliminar en sitios donde han iniciado sesión.” (es Configuración → Navegador → Preguntar antes de enviar en sitios con sesión iniciada; vuelve a activarlo del mismo modo)
- “¿El navegador de mis agentes es el propio de la app de escritorio o un Chromium?”
- “¿Cómo puedo preguntar por la página sin dejar que un agente la use?” (Elige **Preguntar** en la barra de direcciones y escribe tu pregunta. El agente recibe una copia de la página. Con **Delegar** recibe una pestaña propia.)
- “Haz que un agente rellene por mí el formulario de esta página.” (**Preguntar** en la barra y luego **Hacer**; recibe una pestaña propia, con tu sesión iniciada en ese sitio, y pregunta antes de enviar)
- “¿Cómo busco en YouTube o en Wikipedia directamente desde la barra de direcciones?” (un atajo de búsqueda: escribe `yt` o `wiki`, un espacio y tus palabras; en **Configuración del navegador** → **Atajos de búsqueda** añades los tuyos)
- “Haz que las páginas web se vean más grandes por defecto y desactiva el corrector ortográfico.” (**Configuración del navegador** → **Páginas** → **Zoom de página** y **Revisar ortografía**)
- “Haz más ancha la columna junto a la página.” (arrastra su borde izquierdo; un doble clic restablece su ancho)
- “¿A qué teclas responde mi navegador?” (**Menú** → **Atajos de teclado**)
- “Añade example.org/reports a mi barra de marcadores en una carpeta llamada Trabajo.”
- “¿Cómo cambio la página de inicio que Hydor a veces carga en segundo plano cuando inicio sesión?” (En **Navegador**, ve a **Menú** → **Configuración** para cambiar tu página de inicio o tu buscador. Los agentes no pueden cambiar ninguno de los dos ajustes.)
- “¿Cómo permito los anuncios en un solo sitio de mi navegador?” (el interruptor **Bloquear anuncios en este sitio** del escudo, desactivado)
- “¿Cómo borro mi historial de navegación y mis cookies?” (**Configuración del navegador** → **Borrar datos de navegación**; el intervalo de tiempo cuenta para el historial, la lista de descargas que se guarda con él y los chats de IA, no para las cookies ni los archivos en caché)
- “¿Por qué la barra de direcciones sugiere una página que visité y que no tiene ninguna de las palabras que escribí?” (con la búsqueda por significado activada, también ofrece páginas sobre lo que escribiste)
- “¿Cómo agrupo mis pestañas y qué envía Agrupar mis pestañas con IA?” (clic derecho en una pestaña → **Añadir al grupo**; el botón de IA envía al modelo auxiliar los títulos y las direcciones de las pestañas, sin lo que sigue a un ? o #, solo cuando lo pulsas)
- “¿Cómo vuelvo a abrir una pestaña que cerré?” (**Ctrl+Shift+T**, o **Cerradas recientemente** en el historial)
- “¿Cómo resalto palabras en una página y las encuentro de nuevo?” (selecciónalas, clic derecho, **Resaltar**; en **Menú** → **Destacados** están todas)
- “Avísame cuando se abran citas en esta página.” (te corresponde a ti configurarlo: clic derecho en la página o en sus palabras → **Vigilar esta parte…**, escribe la condición, **Empezar a vigilar**; los agentes nunca ven tus vigilancias)
- “¿Cómo hago para que me avisen cuando baje este precio?” (clic derecho en el precio → **Vigilar esta parte…** y escribe “precio inferior a 300 €”; en la página de una tienda, el chip de precio de la barra de direcciones lo hace con una sola pulsación)
- “¿Dónde están mis vigilancias y por qué una está en espera?” (**Menú** → **Vigilancias**; una que necesita tu inicio de sesión solo se comprueba mientras la app de escritorio está abierta)
- “No muestres nunca pinterest.com en mis resultados de búsqueda y pon wikipedia.org primero.” (clic derecho en un resultado → **No mostrar nunca este sitio** o **Mostrar este sitio primero**, o añádelos en **Configuración del navegador** → **Resultados de búsqueda**; las listas las cambias tú, los agentes no pueden)
- “¿Por qué la barra de direcciones decía 2 notas · Proyecto X?” (la página se parece a dos notas de ese proyecto; pulsa el chip para ver cuáles, con **Abrir** y **No es útil**; es [Ya lo habías visto antes](/guide/web#youve-seen-this-before))
- “Activa el chip que me avisa cuando una página coincide con mis notas.” (**Configuración del navegador** → **Páginas** → **Mostrar “Ya lo habías visto antes”**; al principio está desactivado y te corresponde activarlo a ti, los agentes no pueden)
- “Deja de mostrar coincidencias de mis notas en mail.example.com.” (**Mostrar coincidencias de mis cosas en este sitio** en el candado, o **No en este sitio** en la columna; **Configuración del navegador** muestra la lista de esos sitios)
- “¿Por qué la barra de direcciones dice 3 ocultos?” (una página de resultados oculta 3 resultados de sitios que elegiste no mostrar nunca; pulsa el chip para verlos atenuados)
- “¿Puedo ocultar las respuestas de IA de Google?” (**Configuración del navegador** → **Resultados de búsqueda** → **Ocultar resúmenes de IA**; las búsquedas desde la barra de direcciones usan entonces el filtro Web de Google)
- “¿Ven los agentes los sitios que oculto?” (no: con **Dejar fuera los sitios bloqueados de las búsquedas web de los agentes** activado, los resultados de esos sitios se descartan y al agente solo se le dice cuántos son; no puede leer la lista)
- “Importa mi lista de uBlacklist.” (**Configuración del navegador** → **Resultados de búsqueda** → **Importar**, un sitio por línea o un patrón de coincidencia como `*://*.example.com/*`)
- “¿Mi navegador bloquea los anuncios de YouTube?” (sí, con **Bloquear anuncios y rastreadores** activado: las correcciones de página que ejecuta, las de uBlock Origin, eliminan los anuncios de vídeo de YouTube, y se mantienen actualizadas más o menos cada 8 horas)
- “¿De dónde salen las listas del bloqueador de anuncios y cada cuánto se actualizan?” (de sus creadores, y cada una se descarga de nuevo cuando caduca: las correcciones rápidas de uBlock Origin más o menos cada 8 horas, las demás cada pocos días; **Actualizar ahora** en **Configuración del navegador** → **Anuncios** las descarga al instante)
- “¿Por qué un sitio dice que uso un bloqueador de anuncios y qué puedo hacer?” (algunos sitios lo detectan; permite sus anuncios con el interruptor **Bloquear anuncios en este sitio** del escudo, desactivado, y la página se recarga)
- “Haz de Hydor mi navegador predeterminado.” (lo decide el sistema: en Mac te lo pregunta en un cuadro de diálogo, Windows abre su página de Apps predeterminadas, en Linux se configura con xdg-settings; confirmarlo te corresponde a ti, en Configuración → Navegador → Tu propia navegación → Navegador predeterminado)
- “¿Es Hydor mi navegador predeterminado?” (la misma fila lo indica)
- “¿Por qué un enlace de mi correo se abrió en Hydor?” (Hydor es el navegador predeterminado: los enlaces se abren en una pestaña nueva de la página Navegador, y nunca en una pestaña privada)
- “¿Cómo dejo de que me pidan hacer de Hydor mi navegador predeterminado?” (**No volver a preguntar** en la barra; de todos modos lo pregunta tres veces como máximo)
- “¿Cómo veo cuántos anuncios ha bloqueado mi navegador?” (el número del escudo es de esta página; haz clic en él para ver lo que se bloqueó en total en el sitio, o en **Estadísticas** para abrir el panel **Bloqueador de anuncios** con los últimos 30 días)
- “¿Qué le pregunté a ChatGPT sobre mi masa madre el mes pasado?” (busca en los chats de IA que guardas; **Guardar mis chats** de ese sitio debía estar activado, o los chats importados)
- “Guarda mis chats de Claude en esta computadora.” (te corresponde activarlo a ti: el candado en claude.ai, o **Configuración del navegador** → **Sitios de IA**)
- “¿Cómo pongo mis notas en un mensaje de Gemini?” (activa **Añadir lo que Hydor sabe** para ese sitio, pulsa su chip junto a la dirección, marca las líneas y pulsa **Insertar en el cuadro**; el mensaje lo envías tú)
- “¿Qué conserva una pestaña privada y qué olvida?” (los inicios de sesión, las cookies y los datos de sitios se mantienen aparte y se olvidan al cerrar la última pestaña privada; sus páginas no están en el historial; las descargas, los marcadores y lo que guardas sí se conservan)
- “Traduce esta página al inglés y traduce siempre las páginas en japonés.” (el botón de traducir en la barra de direcciones; **Traducir siempre** está en **Configuración del navegador** → **Traducción**; las palabras de la página van al modelo auxiliar)
- “¿Cómo leo un artículo sin distracciones y con una letra más grande?” (el botón del libro en la barra de direcciones y luego **Aa**)
- “Haz este artículo más fácil de leer, con palabras más sencillas.” (clic derecho en la página → **Palabras más sencillas**, o **Aa** en la vista de lectura; ahí también están **Lectura fácil**, **Regla de lectura** y **Explicar palabras difíciles**; **Mostrar original** devuelve las palabras de antes)
- “Guarda este artículo con su PDF en mi proyecto Tesis y muéstrame qué lo cita.” (el chip **Artículo** en la barra de direcciones: **Guardar en un proyecto**, **Citado por**)
- “Comprueba las afirmaciones de este artículo.” (clic derecho en la página → **Comprobar afirmaciones**; te corresponde pulsarlo a ti, porque envía el texto del artículo al modelo auxiliar y las palabras de cada afirmación a tu proveedor de búsqueda)
- “¿Por qué una afirmación dice Pruebas insuficientes?” (una afirmación solo está Respaldada con citas textuales de dos sitios distintos; un solo sitio, copias del artículo o ninguna cita la dejan en Pruebas insuficientes)
- “Deja de ofrecer el modo Artículo en este sitio.” (clic derecho en el chip **Artículo** → **Nunca en este sitio**; en **Configuración del navegador** → **Páginas** quitas un sitio de esa lista)
- “Suspende las pestañas que no he mirado en una hora, pero nunca mi correo.” (**Configuración del navegador** → **Páginas** → **Suspender pestañas sin usar** y **Suspender después de**; el candado del sitio de correo → **No suspender nunca este sitio**)
- “¿Cómo muestro dos pestañas una al lado de la otra?” (clic derecho en una pestaña → **Abrir en vista dividida**, o arrástrala al borde de la página)
- “¿Cómo hago una sola pregunta sobre todas las pestañas que tengo abiertas sobre bicicletas eléctricas?” (Ctrl+clic en sus filas, o usa el menú del grupo: **Preguntar sobre estas pestañas** o **Preguntar sobre este grupo**; las copias van a un agente solo cuando preguntas)
- “¿Cómo copio las palabras de una imagen de una página web?” (clic derecho en ella → **Copiar texto de la imagen**; se lee en esta computadora)
- “¿Puedes quitar el fondo de una imagen que veo en un sitio?” (clic derecho en ella → **Quitar fondo**, te corresponde a ti en tu navegador; un agente puede hacerlo con un archivo de su sesión)
- “¿Cómo veo si este producto es más barato en otro sitio y qué dicen sus dueños?” (clic derecho en la página del producto → **Comprobar este producto**, te corresponde pulsarlo a ti en tu navegador; los agentes no pueden ejecutarlo, y envía el nombre y los números del producto a tu proveedor de búsqueda y fragmentos al modelo auxiliar)
- “Crea tarjetas y un quiz con este artículo para que lo recuerde.” (clic derecho en la página → **Hazme un quiz de esta página**, te corresponde pulsarlo a ti en tu navegador; los agentes no pueden ejecutarlo, y envía el texto del artículo al modelo auxiliar)
- “Crea tarjetas de estudio con mis resaltados de esta página.” (**Crear tarjetas** en la columna **Destacados**; las palabras y notas de los resaltados van al modelo auxiliar)
- “¿Dónde repaso mis tarjetas y cada cuánto volverán?” ([Estudio](/study): **Revisar**; FSRS devuelve cada tarjeta cuando estás a punto de olvidarla)
- “Avísame cuando tenga tarjetas por repasar.” (**Configuración → Notificaciones → Estudio → Tarjetas por repasar**, y luego la hora; una nota al día como máximo, y solo con 5 tarjetas o más en espera)
- “Muestra las páginas web en oscuro, excepto un sitio.” (**Menú** → **Páginas oscuras**, y luego el candado de ese sitio → **Páginas oscuras en este sitio**)
- “¿Puedes rellenar esta solicitud de empleo a partir de mi CV?” (clic derecho en el formulario → **Rellenar este formulario**; responde a partir de tu perfil, tus notas y tus documentos, nunca lo envía, y te deja a ti el consentimiento, los números de identidad, el salario y similares)
- “¿Qué envía Rellenar este formulario y a qué modelo?” (**Qué se envía** en su columna lo muestra exactamente)
- “Deja de ofrecer Rellenar este formulario en este sitio.” (**No en este sitio** en su columna, o el candado → **Ofrecer Rellenar este formulario en este sitio**)
- “¿Cómo descargo de una vez todos los PDF enlazados en esta página?” (clic derecho en la página → **Descargar todo…**, deja activado solo **PDF** y luego **Descargar**)
- “¿Cómo consigo solo las fotos grandes de una página de galería?” (**Descargar todo**, y luego **Mínimo** en **Ancho de imagen** y **Alto de imagen**; **Incluir tamaños desconocidos** conserva las que no se midieron)
- “¿Cómo guardo una página web entera como imagen o como PDF?” (**Menú** → **Captura de pantalla o PDF** → **Captura de pantalla de toda la página** o **Guardar como PDF…**; ambos van a Descargas)
- “¿Cómo ordeno mis marcadores en carpetas con IA y qué envía?” (**Organizar con IA** en el panel Marcadores; los títulos y las direcciones de tus marcadores, sin lo que sigue a un ? o #, y los nombres de tus carpetas van al modelo auxiliar, solo cuando pulsas **Organizar**; **Deshacer** los devuelve a su sitio)
- “¿Cómo encuentro un marcador?” (**Buscar en tus marcadores** en la parte superior del panel Marcadores)
- “¿Cómo le muestro a un agente exactamente qué parte de una página cambiar?” (**Marcar** en la página: elige partes, dibuja, escribe una nota junto a cada una y luego **Enviar**; el agente recibe una imagen con tus marcas y el selector, las palabras y el HTML de cada parte elegida)
- “¿De dónde sacó el agente el archivo y la línea de la parte que marqué?” (de los source maps del servidor de desarrollo de la app web, solo para archivos de la carpeta de la app; **Anotar una página** indica cuándo puede hacerlo)
- “Oculta por mí los vídeos recomendados de este sitio de vídeos.” (te corresponde hacerlo a ti en tu propio navegador: candado → **Cambiar este sitio…**, escríbelo, **Hacer el cambio** y luego **Conservar**; los agentes no pueden cambiar tus pestañas)
- “¿Cómo me deshago de un cuadro de una página sin usar un modelo?” (candado → **Cambiar este sitio…** → **Elegir qué ocultar**, haz clic en él, **Conservar**)
- “Un sitio que cambié se ve como antes.” (puede que haya cambiado sus páginas: su candado marca el ajuste como **Dejó de coincidir**; **Escribirlo de nuevo** y luego **Conservar**)
- “¿Cómo guardo una página para leerla más tarde y dónde encuentro la lista?” (**Menú** → **Leer más tarde** → **Añadir esta página**, o clic derecho → **Leer esta página más tarde**; la lista está en ese panel y bajo las pestañas)
- “Guarda esta página en mi proyecto Tesis.” (**Guardar**, con **Tesis** elegido en el **▾** de al lado; la copia está en los **Archivos** del proyecto)
- “Trae mis marcadores de Chrome y Firefox a la página Navegador.” (o: “¿Por qué no puedo importar mis marcadores de Safari?”)
- “Encuentra la página donde leí sobre la cantera de granito de Lindos.” (con [Recordar lo que dicen las páginas](/guide/web#remember-what-pages-say) activado, buscan en las palabras de las páginas que lees con `reading_search`)
- “Activa recordar lo que dicen las páginas, pero nunca para example.com.” (te dicen dónde: **Configuración** → **Páginas**; activar el ajuste te corresponde a ti)
- “Trae mi historial de Chrome a la página Navegador.” (o: “¿Por qué no puedo importar mi historial de Safari?”)
- “¿Qué extensiones de Chrome hay en mi navegador y cuáles de ellas también se ejecutan en los navegadores de los agentes?”
- “Añade a mi navegador la extensión de https://chromewebstore.google.com/detail/…” (la app te lo pregunta antes, cada vez)
- “Deja en la barra de herramientas solo mi administrador de contraseñas y las demás extensiones en el menú Extensiones.” (la chincheta junto a cada extensión en el menú del botón **Extensiones**)
- “Rellena por mí el formulario de la tarjeta de la biblioteca en riverside.example.org; yo miraré.” (su puntero se ve en la vista en vivo donde hace clic y escribe)
- “Abre Notas en mi Mac y empieza una nota con la lista de la compra de hoy.”
- “Abre el Bloc de notas y escribe la lista de la compra de hoy.” (en Windows; el resplandor alrededor de la pantalla se muestra mientras trabaja, su anillo indica adónde apunta y Esc lo detiene)
- "Explícame cómo detener el control de la computadora en Tauri y por qué una sesión detenida necesita de nuevo mi aprobación."

- "Comprueba los permisos de computadora de Tauri sin solicitarlos y explica qué pruebas físicas siguen pendientes."

- "Explica dónde guarda Tauri una exportación de la app y cómo se diferencia de una descarga del navegador de una sesión."

- “¿Por qué la vista previa de importación sigue mostrando el contenido anterior?” (usa la copia tomada al elegir el archivo; vuelve a elegirlo para usar la versión editada, sin enviar su contenido a un agente)

- ¿Cómo anoto una página en Tauri y cuándo debo empezar de nuevo?
- ¿Por qué se rechazó una extensión descargada y sigue ahí mi versión anterior?
- “¿Borrar los datos de alice.github.io cierra mi sesión en bob.github.io?” (No: los sitios alojados se mantienen separados.)

- ¿Qué ocurre con mis extensiones guardadas cuando abro la vista previa de Tauri?

- "¿Cómo imprimo una página en Tauri sin conservar copias temporales?"

Al controlar una página transmitida, el clic derecho abre el menú de Hydor. Los enlaces y las imágenes abren pestañas nuevas; los enlaces privados siguen siendo privados. En un campo de texto enfocado puedes copiar, cortar, pegar, seleccionar todo, deshacer y rehacer. La preparación no lee valores. Copiar y cortar solo leen el texto seleccionado al pulsar y rechazan contraseñas, pagos, códigos de un solo uso y campos enmascarados. Pegar pide al cliente hasta 16.000 caracteres del portapapeles; un acceso vacío o rechazado no cambia nada. Cortar elimina solo cuando el cliente confirma la copia al portapapeles; cancelar conserva el texto y puedes deshacer el corte. El servidor no puede comprobar el portapapeles del sistema del cliente. Los permisos de un solo uso caducan en 30 segundos y rechazan cambios de campo, selección, documento, desplazamiento, vista o control. En un video o audio, usa **Reproducir**/**Pausar**, **Silenciar**/**Dejar de silenciar**, **Repetir** y **Mostrar controles** en la pestaña Navegador de una sesión o en el navegador personal de Tauri mientras tengas el control. Si cambia el reproductor, la fuente o el estado de reproducción, abre de nuevo el menú. Imagen en imagen, las acciones sobre archivos multimedia y las demás acciones de IA siguen pendientes en la vista previa de Tauri.

- ¿Cómo abro un enlace desde el menú contextual del navegador transmitido?

Al soltar una pulsación larga tras abrir el menú, no se hace clic en la página de debajo.


- ¿Qué ocurre si se rechaza el acceso al portapapeles al cortar texto?

Los editores de texto enriquecido admiten las mismas acciones, incluso con formato anidado y dentro de componentes de la página. Si cambian el texto o la estructura del editor, debes abrir su menú otra vez. El texto que introduces queda oculto en la vista del agente, incluido el nombre del editor derivado de su contenido.

- ¿Cómo edito texto enriquecido en el navegador transmitido sin compartir el texto pegado con el agente?

La misma regla de privacidad se aplica a los editores de todo el documento, tanto al escribir directamente como al usar el menú.

Los campos enfocados de marcos del mismo origen o de procesos separados admiten el menú de edición. Si el marco se mueve, navega, se sustituye o pierde el control, abre el menú otra vez. La escritura y las acciones del menú usan marcas de privacidad por marco. Los marcos anidados usan los mismos controles de edición y privacidad. Las pruebas de la aplicación empaquetada siguen pendientes.

- ¿Por qué debo abrir el menú otra vez cuando cambia un marco incrustado?

Los enlaces incrustados usan la dirección base de su documento, incluso en marcos autocontenidos.

En las vistas en directo, al interactuar con un panel se activa su propia pestaña del navegador para que los campos incrustados reciban tus clics y lo que escribes.

Al cambiar a un panel del navegador transmitido, Hydor espera brevemente a que se muestre antes de enviar tu primer clic. Si la página cambia o el agente recupera el control, las entradas se detienen. Si la página aún no está lista, inténtalo de nuevo.

- ¿Por qué tengo que repetir el primer clic tras cambiar de panel del navegador?

Si introduces otra dirección después de que una página se haya cargado, la página cargada se conserva en tu historial aunque su actualización visual siga pendiente. Las pestañas privadas siguen sin guardar historial.

- ¿Se pierde la página anterior del historial si introduzco otra dirección rápidamente?

- «Rellena el formulario de la biblioteca en un paso agrupado; estaré mirando».

- ¿Cómo pauso o silencio un video en la pestaña Navegador de mi sesión?

En tu navegador personal, el menú de la página transmitida también ofrece **Añadir esta página a marcadores** y **Leer esta página más tarde**, con tus listas existentes. Al seleccionar texto normal de la página, **Preguntar** abre el panel con hasta 4.000 caracteres seleccionados; no se envía nada hasta que envíes tu pregunta. La traducción empieza al pulsar el menú y usa hasta 5.000 caracteres seleccionados. Las pestañas privadas omiten Preguntar; puedes añadir un marcador, guardar para después o traducir palabras seleccionadas de forma explícita. La acción queda vinculada a la pestaña y se cancela si la página se recarga, cambia el control o cierras la página Navegador.

- ¿Cómo cito palabras seleccionadas en Preguntar sin enviar todavía una pregunta?

Los paneles de Navegador y Archivos se abren sin deslizarse cuando la app está oculta, para estar listos cuando vuelvas. Tu opción de movimiento sigue aplicándose en primer plano.

- ¿Por qué el panel Preguntar aparece sin animación cuando vuelvo a la app?
- “¿El navegador de esta versión se inicia antes de que lo abra?”
- “Ayúdame a hacer de Hydor Tauri el navegador predeterminado de mi Mac.” (confirma tú el cuadro de diálogo del sistema)

- “Abre el navegador de esta sesión para que pueda tomar el control y elegir un archivo; espera hasta que lo devuelva.”

- "¿Cómo apruebo una extensión para perfiles de tareas con nombre?"

- «¿Las extensiones aprobadas para tareas también funcionan cuando el servidor no tiene una ventana de escritorio?»

- "¿Por qué no se ve la insignia de la extensión en esta pestaña?"

- ¿Por qué se bloqueó mi solicitud del navegador después de fallar la comprobación de permisos o cambiar el propietario de la pestaña?

- ¿Por qué la app administra Hydor browser filters y qué está ya conectado en la versión candidata de Tauri?
