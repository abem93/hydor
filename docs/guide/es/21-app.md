# Aspecto, idioma y actualizaciones

Al salir de Tauri normalmente, la app guarda tus pestañas normales y las estadísticas pendientes del bloqueador de anuncios, y cierra sus navegadores. Si hay que detener un navegador por la fuerza, primero se guardan los recuentos pendientes. Cerrar la ventana mantiene el backend en ejecución.

La vista previa de Tauri para macOS tiene un icono en la barra de menús con **Open Hydor**, **Quick Ask**, **Open in Browser**, **Settings…**, **Check for Updates…** y **Quit Hydor**. **Stop** se activa mientras un agente controla el ordenador. Cerrar la ventana mantiene el backend en ejecución; salir detiene el backend de la aplicación. En esta vista previa, la opción de actualización abre General; las actualizaciones automáticas de Tauri aún no están disponibles. Puedes activar el inicio al iniciar sesión en General; usa una entrada propia de Tauri y no se activa automáticamente en las versiones de vista previa.

El fork de Tauri recibe cambios mediante actualizaciones de código revisadas y sus propias compilaciones. Las actualizaciones del Electron original no deben reemplazarlo. Los cambios del servidor y la interfaz compartidos requieren revisión; las correcciones exclusivas de Electron necesitan comprobarse por separado para Tauri. Esta vista previa no tiene un actualizador automático del fork.

En **Configuración → General**, la vista previa de Tauri muestra **Las actualizaciones vienen de compilaciones revisadas del fork**. Las actualizaciones automáticas del original permanecen desactivadas tanto en la ventana como en el servidor sin interfaz.

![Tauri](images/app-tauri-updates.webp)

Al iniciar Tauri normalmente, su servidor privado carga la configuración de tu shell de inicio y los archivos de entorno de Hydor. Conserva las rutas de agentes, los perfiles, las variables de conexión y los proxies personalizados. Las pruebas aisladas ignoran estos ajustes. La carpeta de datos aprobada, el servidor local y la interfaz incluida permanecen fijados; una carpeta de datos distinta impide el inicio.

Cómo se ve y se comporta la app para ti, y cómo se mantiene actualizada. Este tema cubre:

- el modo oscuro o claro, los temas incluidos y los tuyos;
- el idioma, cuánto se mueve la app y el tamaño del texto;
- qué hace Intro mientras un agente trabaja, el inicio con la computadora y cómo mantenerla activa mientras los agentes trabajan;
- preguntar a un agente desde cualquier app con Quick ask;
- las actualizaciones y las notas de versión;
- la contraseña para navegadores y teléfonos, cerrar sesión, las cuentas para otras personas y dónde guarda la app sus datos.

![Configuración → General: los temas](images/app.webp)

## Elegir el modo oscuro, el claro o el de tu dispositivo

En **Configuración**, busca una sección u opción por su nombre. Debajo del buscador, **Apariencia**, **Idioma**, **Movimiento** y **Tamaño del texto** muestran los valores actuales en este dispositivo. Elige uno para ir directamente a sus controles.

Abre [Configuración → App → General](/settings?s=general&find=Appearance). El grupo **Apariencia** tiene un interruptor junto a su título:

- **Oscuro**: siempre un tema oscuro.
- **Claro**: siempre un tema claro.
- **Sistema**: sigue a tu dispositivo, con un tema oscuro cuando está en modo oscuro (por la noche, por ejemplo) y uno claro en caso contrario.

El modo se guarda en este navegador, así que tu teléfono y tu computadora pueden ser distintos. El cuadro de búsqueda (Ctrl+K, ⌘K en Mac) tiene **Cambiar entre claro y oscuro**, que pasa el modo a claro u oscuro al instante.

## Elegir un tema

Las vistas previas **Oscuro** y **Claro** muestran el tema elegido para cada modo. Selecciona una vista previa para cambiar de modo. Debajo de cada vista previa, una marca indica el tema seleccionado. Cada tema tiene su propio menú (⋯).

![Las imágenes de los temas, con el menú de uno abierto: Hacer una copia para editar y Copiar para compartir](images/app-theme-menu.webp)

La app incluye cuatro temas:

- **Hydor Oscuro**: negro puro detrás de tus sesiones, paneles azul negruzco frío y un acento color pervinca. Es el tema oscuro al principio.
- **Medianoche**: negro puro detrás de tus sesiones, paneles casi negros cálidos y un acento dorado.
- **Hydor Claro**: blanco roto cálido con un acento dorado intenso. Es el tema claro al principio.
- **Salvia**: un papel gris verdoso frío con un acento verde azulado intenso.

Haz clic en un tema para usarlo. Pasa a ser el tema de su modo, y el modo cambia a él (salvo que el modo sea **Sistema**: entonces se muestra siempre que tu dispositivo esté en ese modo).

- Cada modo conserva su propia elección, así que puedes tener Medianoche por la noche y Salvia de día.
- Con **Sistema** activado, la vista previa activa indica qué tema se muestra ahora.
- Para cambiar de tema por nombre, pulsa Ctrl+K (⌘K en Mac), escribe el nombre y elige el tema.

Abre ⋯ junto a un tema para ver estas opciones.

- **Hacer una copia para editar**: abre el editor de temas con una copia del tema.
- **Copiar para compartir**: copia el tema como texto, para importarlo en otro sitio.
- **Editar** y **Eliminar**: solo para los temas que hayas creado. Al eliminar se pide confirmación, y los dispositivos que lo usaban vuelven al tema Hydor.

El tema que se muestra se elige en cada navegador. Los temas que creas los guarda la app y se ofrecen en todos tus dispositivos.

## Crear tu propio tema

El editor de temas es un panel a la derecha en una computadora y una hoja desde abajo en un teléfono. Mientras editas, toda la app muestra tus cambios, así que ves cada color donde se usa.

![El editor de temas abierto junto a la página de configuración, con el acento en un verde y la app ya con ese color](images/app-editor.webp)

1. Haz clic en [**Nuevo tema**](/settings?s=general&find=New%20theme) bajo las imágenes. El editor se abre con una copia del tema que se muestra ahora, llamada “Mi tema” (o usa **Hacer una copia para editar** en cualquier tema).
2. Ponle un nombre y elige **Oscuro** o **Claro** como base. La base define los colores del código y los colores que los programas imprimen en la terminal, y rellena cualquier color que el tema omita.
3. Cambia cualquier color: haz clic en su muestra para elegir uno, o escribe un código hexadecimal como `#1e3a2f`.
4. Haz clic en **Guardar tema**. La app lo usa de inmediato.

No se guarda nada hasta que guardes: **Cancelar**, ✕ (**Cerrar sin guardar**) o Esc devuelven el tema que tenías. **Copiar** copia el tema como texto, igual que **Copiar para compartir**.

Puedes tener hasta 40 temas propios; **Nuevo tema** e **Importar** se ponen en gris al llegar a ese número.

### Los colores que puedes definir

- **Fondos**: Página (detrás de todo), Barra lateral, Tarjetas (el cuadro de mensajes, las tarjetas de configuración, los paneles), Menús y diálogos, Campos (entradas y rellenos discretos), Pasar el puntero (filas bajo el puntero, etiquetas), Seleccionado (la fila abierta, los botones secundarios).
- **Texto**: Texto, Texto secundario, Texto atenuado (pistas, horas, etiquetas).
- **Bordes**: Bordes, Bordes marcados (entradas y botones con contorno).
- **Acento**: Acento (botones principales, enlaces, foco, selección), Texto sobre el acento.
- **Estado**: Trabajando; Te necesita, avisos; Hecho, líneas añadidas; Fallido, líneas eliminadas; Información.
- **Agentes**: Claude, Codex.
- **Código y terminal**: Bloques de código, Fondo de la terminal, Texto de la terminal.

Un color de texto que se vuelve difícil de leer sobre los fondos en los que está muestra un aviso, “difícil de leer”, con su contraste (por ejemplo 2,8:1). 4,5:1 se lee bien, o 3:1 para el texto atenuado.

## Compartir un tema o importar uno

Para dar un tema a otra persona, o a otro Hydor tuyo:

1. En el menú del tema (⋯), elige **Copiar para compartir** (o **Copiar** en el editor). El tema se copia como un texto corto.
2. Envía ese texto.

Para añadir un tema que te hayan dado:

1. Haz clic en [**Importar**](/settings?s=general&find=Import) bajo las imágenes de los temas.
2. Pega el texto en **Importar un tema** y haz clic en **Añadir tema**.

El tema se añade a los tuyos y se usa al instante. Si el texto no es un tema, la app dice “Eso no es un tema” y pide lo que te dio **Copiar para compartir**.

## Cambiar el idioma

[Configuración → App → General → Preferencias → Idioma](/settings?s=general&find=Language) es un menú con los idiomas en que se muestra la app.

![El menú Idioma abierto, con los ocho idiomas en que se muestra la app](images/app-language.webp)

- **English** (inglés)
- **Deutsch** (alemán)
- **Español**
- **Français** (francés)
- **Português (Brasil)** (portugués de Brasil)
- **Ελληνικά** (griego)
- **日本語** (japonés)
- **中文（简体）** (chino simplificado)

Al elegir uno, la página se recarga en ese idioma. La elección se guarda en este navegador; al principio la app sigue el idioma de tu navegador si lo tiene, y si no, el inglés.

### Qué cambia

Solo cambian las palabras propias de la app, y las fechas y horas se escriben como las escribe ese idioma. Lo que escribieron las personas y los agentes se queda como estaba: conversaciones, notas de memoria, los nombres y descripciones que diste a las cosas, archivos, código y terminales.

### Qué hacen los agentes

Los agentes te escriben en el idioma que elijas: se les pide que lo hagan, salvo que les escribas en otro idioma o les pidas uno, y el código, los comandos y los nombres de archivo se quedan como están.

- Esto llega a cada agente cuando empieza o se reanuda.
- Las notificaciones también llegan en ese idioma, también en tu teléfono.
- La app le dice su idioma a los agentes cada vez que se abre, así que si tus dispositivos tienen idiomas distintos, los agentes y las notificaciones siguen el del último que se abrió.

## Elegir cuánto se mueve

[Configuración → App → General → Preferencias → Movimiento](/settings?s=general&find=Motion) decide cuánto se mueve la app en este dispositivo.

![Las filas Idioma, Movimiento y Tamaño del texto del grupo Preferencias](images/app-motion.webp)

Algunos ejemplos de lo que se mueve:

- Cuando ordenas una tabla en una respuesta, las filas se deslizan a su nuevo orden en **Completo** y **Tranquilo**.
- En una computadora con movimiento **Completo**, una chincheta viaja hasta la confirmación que nombra el tablero que elegiste.
- Al abrir o cerrar el resultado de una herramienta o un proyecto en la lista de sesiones, su contenido se despliega o se pliega bajo su encabezado.

| Opción | Qué se mueve |
| --- | --- |
| **Completo** (al principio) | Todo, como se enumera abajo |
| **Tranquilo** | Todo eso salvo las cinco cosas que se mueven al abrir algo (abajo): nada se desliza ni se desvanece al abrir una página o una ventana |
| **Desactivado** | Nada de eso. Solo el trabajo en curso sigue moviéndose: el chorro de agua que recorre la Ω mientras algo carga, y los puntos de las sesiones que trabajan |

### Qué se mueve en Completo

- **Pequeños detalles**: un botón se hunde un poco mientras lo pulsas y vuelve a su sitio, una copia se convierte en una marca que se dibuja sola, y un interruptor rebota.
- **Dónde estás**: la barra de la barra de iconos se desliza hasta la página que abriste, y el punto de una sesión cambia con su estado (se extiende un anillo cuando el trabajo termina, dos pulsos cuando te necesita).
- **Listas y números**: las listas se deslizan a sus nuevos lugares y se cierran donde falta algo, los números cuentan hasta sus nuevos valores, y la insignia de la Bandeja de entrada salta.
- **Espera y final**: el agua del logotipo sube una vez cuando termina una sesión, las imágenes brillan hasta que llegan, y un paso que termina dibuja su marca.

### Las cinco que se mueven al abrir algo

**Tranquilo** omite estas:

- La barra lateral se desliza al ocultarla o mostrarla.
- La columna junto a una página (la columna derecha del Navegador, el panel **Preguntar a un agente** de la página Archivos) entra y sale deslizándose.
- Las páginas se funden de una a otra al pasar de una a otra (no hacia o desde el Navegador).
- Los aspectos claro y oscuro se mezclan al cambiar de tema.
- Las ventanas entran al abrirse, sobre una página que se atenúa detrás.

Un diálogo o una ventana (los detalles de un proyecto, la ventana de un archivo, una página abierta sobre la app, el editor de agentes) sube un poco mientras crece hasta su tamaño. En un teléfono, donde esas ventanas están en la parte inferior de la pantalla, sube desde el borde inferior como una hoja.

Un panel lateral (los detalles de una sesión en una pantalla estrecha, el panel de una tarea en segundo plano) entra deslizándose desde la derecha. El cuadro de búsqueda (Ctrl+K) y el visor de imágenes y vídeo aparecen con un fundido rápido. Se cierran al instante.

### Reglas que siempre se cumplen

- Cada una de estas interacciones dura menos de medio segundo, nunca retrasa lo que abres y nunca se repite, salvo el trabajo en curso.
- El ajuste **Reducir movimiento** de tu dispositivo siempre gana: con él activado, la app actúa como si se hubiera elegido **Desactivado**, diga lo que diga aquí.
- La elección se guarda en este navegador.
- En un teléfono no se reproducen los deslizamientos de la barra lateral y las columnas ni los fundidos entre páginas, pero las ventanas siguen subiendo desde abajo.

## Hacer el texto más grande

Si el texto es pequeño para leer, por ejemplo en un teléfono, [Configuración → App → General → Preferencias → Tamaño del texto](/settings?s=general&find=Text%20size) lo agranda en este dispositivo:

| Opción | Tamaño |
| --- | --- |
| **Predeterminado** | Como viene la app |
| **Grande** | Un 15 % más grande, aproximadamente |
| **Más grande** | Un 30 % más grande, aproximadamente |

Agranda lo que lees y escribes: los mensajes de una conversación (las respuestas del agente y los tuyos), las páginas de Ayuda y el cuadro donde escribes. Los menús, la barra lateral, los editores y las tarjetas que muestra un agente mantienen su tamaño. La elección se guarda en este navegador, así que tu teléfono y tu computadora pueden ser distintos.

## Decidir qué hace Intro mientras un agente trabaja

En el grupo **Sesiones**, [**Enviar mientras un agente trabaja**](/settings?s=general&find=Sending%20while%20an%20agent%20works) decide qué ocurre cuando envías un mensaje mientras el agente está en medio de un turno.

![El grupo Sesiones de Configuración → General: Enviar mientras un agente trabaja, Reanudar tras los límites de uso y Reglas de títulos](images/app-sessions.webp)

| Opción | Intro | Ctrl+Intro (⌘Intro en Mac) |
| --- | --- | --- |
| **Unirse al turno** (al principio) | Añade tu mensaje al turno en curso, de modo que el agente lo tiene en cuenta de inmediato | Espera a que termine el turno |
| **Esperar** | Pone tu mensaje en la cola, y se envía cuando termina el turno | Lo añade al turno en curso |

La elección se guarda en este navegador. Más sobre la cola en [Sesiones](/guide/sessions).

## Activar o desactivar las sugerencias en la terminal

En el grupo **Terminales**, [**Sugerencias en la terminal**](/settings?s=general&find=Terminal%20suggestions) (activadas al principio) muestra texto gris tras el cursor en las terminales de la app con el resto más probable del comando; → lo acepta. Al desactivarlas solo se oculta el texto gris: Ctrl+Espacio sigue listando sugerencias. Se guarda en este navegador. Consulta [Sugerencias en gris](/guide/files-git#grey-suggestions).

## Reanudar las sesiones tras un límite de uso

[**Reanudar tras los límites de uso**](/settings?s=general&find=Resume%20after%20usage%20limits) (desactivado al principio): cuando un turno se detiene porque se agotó el uso de un plan, la sesión continúa sola un minuto después de que se restablezca el límite. La guarda la app, así que funciona sin ningún navegador abierto. Más en [Uso, límites y costos](/guide/usage).

## Poner nombre a las sesiones nuevas a tu manera

[**Reglas de títulos**](/settings?s=general&find=Title%20rules) son reglas escritas con palabras sobre cómo se nombran las sesiones nuevas: “Empieza con la fecha de hoy, como 2026-12-08.”, “Escribe los títulos en griego.”, “Pon primero el número del ticket.”

- Van al modelo auxiliar junto con su prompt y la fecha de hoy, cada vez que nombra una sesión.
- Un proyecto puede añadir reglas propias en su pestaña **Configuración**, y el modelo recibe ambas.
- La respuesta sigue siendo un título corto en una sola línea.
- La app guarda las reglas, así que funcionan sin ningún navegador abierto, y caben hasta 600 caracteres.

Una sesión cuyo primer mensaje es demasiado vago para nombrarla (un enlace y nada más, “hola”, “continúa”, un error pegado sin palabras tuyas, menos de cuatro palabras) vuelve a nombrarse una vez, tras la primera respuesta del agente: una pregunta corta más al modelo auxiliar, con las mismas reglas. Un título que hayas puesto tú o el agente nunca se reemplaza. Las sesiones confidenciales nunca se nombran por segunda vez. Consulta [El título de una sesión nueva](/guide/sessions#start-a-session).

## Eliminar sesiones inactivas

La app conserva todas las sesiones, haga lo que haga el programa propio del agente (consulta [Cada sesión se conserva](/guide/usage#every-session-is-kept)), hasta que nadie las ha usado durante mucho tiempo. [**Eliminar sesiones inactivas**](/settings?s=general&find=Delete%20inactive%20sessions) (activado al principio) elimina las sesiones inactivas durante **1 año**, unas pocas centenas al día como máximo.

- Elige cuánto tiempo puede estar inactiva una sesión en el menú junto al interruptor de su fila: **Tras 3 meses**, **Tras 6 meses**, **Tras 1 año**, **Tras 2 años** o **Tras 5 años**.
- Desactiva el interruptor para conservar todas las sesiones para siempre.
- Una sesión cuenta como inactiva desde la última vez que ocurrió algo en ella.
- Algunas sesiones se quedan siempre: las fijadas, y las que están trabajando, esperándote, tienen mensajes en cola, están pospuestas, deben reanudarse tras un límite, se ejecutan en VS Code o en una terminal, o tienen un pull request abierto.
- Una sesión eliminada sale de la lista y su conversación desaparece, pero sus cifras se quedan en [Actividad](/stats).

La guarda la app, así que funciona sin ningún navegador abierto.

## Limitar cada sesión

[**Limitar cada sesión**](/settings?s=general&find=Limit%20each%20session) establece un tope a lo que puede usar una sesión: el programa de su agente y todo lo que ejecuta (comandos, los servidores que inicia). Elige la memoria (de **2 GB de memoria** a **16 GB de memoria**, o **Sin límite de memoria**) y los procesadores (de **1 procesador** a **8 procesadores**, o **Sin límite de procesador**).

- Los límites se aplican desde la próxima vez que se inicia el agente de una sesión; las sesiones que ya están en marcha conservan los límites con los que empezaron.
- Si se supera la memoria, se detiene el programa que pidió más, no la app ni otra sesión: el agente ve que su comando termina y puede continuar. La información de la sesión y Sistema → Monitor lo indican: "one stopped at its memory limit".
- Al llegar al límite de procesadores, los programas de la sesión se ejecutan más lento, y el resto de la computadora queda libre.
- Los límites funcionan en Linux, mediante el systemd de tu usuario: cada sesión se ejecuta en un scope propio.
- En otros sistemas, o si no hay un systemd de usuario en ejecución, los menús están desactivados y el (i) de la fila explica el motivo. Lo que usa cada sesión sigue apareciendo en [Monitor](/system/monitor).

## Iniciar la app cuando arranque la computadora

En el grupo **Inicio y actualizaciones**, [**Iniciar cuando arranque esta computadora**](/settings?s=general&find=Start%20when%20this%20computer%20starts) vuelve a abrir la app después de reiniciar la computadora y después de un fallo. Está activado al principio: el instalador configura la app como un servicio, y una copia iniciada a mano desde un clon de git configura uno la primera vez que se ejecuta.

Lo que puede hacer el interruptor depende de cómo se ejecuta la app, y la línea que aparece debajo (y su (i)) lo indica:

| Cómo se ejecuta la app | Qué hace el interruptor |
| --- | --- |
| **Como servicio de tu usuario** (la instalación habitual) | Lo activa o lo desactiva. Se inicia al arrancar, incluso antes de que alguien inicie sesión; si la línea dice que se inicia solo cuando inicias sesión, ejecuta una vez `sudo loginctl enable-linger $USER` en la computadora para cambiarlo |
| **Como servicio del sistema** | Cambiarlo requiere derechos de administrador en la computadora |
| **En Docker** | Su política de reinicio la vuelve a abrir (`restart: unless-stopped`), y el interruptor no puede cambiarla |
| **En una app de escritorio** | Se abre en segundo plano cuando inicias sesión, con su icono en la barra de menús (en Windows, en el área de notificaciones de la barra de tareas; en Linux, en la bandeja del sistema) y con su ventana cerrada. Está activado desde la primera vez que la abres (la app de Mac, desde la carpeta Aplicaciones) |
| **Iniciada de otra forma** | Al activarlo, se configura como servicio de tu usuario. Donde eso no es posible (no hay systemd para tu usuario), la línea lo indica |

Cuando cierras la ventana en tu Mac, Hydor sigue funcionando y su icono permanece en el Dock y en la barra de menús. Haz clic en el icono del Dock para volver a abrir la ventana. Para cerrar Hydor por completo, haz clic derecho en el icono y elige **Salir**. Si Hydor se abre en segundo plano al iniciar sesión, la ventana permanece oculta.

Mientras la app se carga, en un navegador o mientras se inicia una app de escritorio, aparece su logotipo con una corriente de agua brillante que recorre la Ω. En cuanto la app está lista, aparece bajo el logotipo, que se desvanece mientras la Ω se ilumina por completo y la pantalla a su alrededor se aclara. Puedes hacer clic y escribir de inmediato. Si tu dispositivo pide reducir el movimiento, el logotipo simplemente desaparece.

## Mantener la computadora activa

En las apps de escritorio (Mac, Windows y Linux), [**Mantener la computadora activa**](/settings?s=general&find=Keep%20the%20computer%20awake), debajo de **Iniciar cuando arranque esta computadora**, evita que la computadora se suspenda sola mientras hay trabajo pendiente: una ejecución larga no se corta a la mitad, y una tarea programada para las 7:00 se ejecuta a las 7:00 en lugar de cuando vuelvas a abrir la tapa. Tiene tres opciones:

- **Mientras los agentes trabajan y antes de las tareas programadas** (la opción predeterminada): mientras cualquier agente trabaja en esta computadora, y desde unos minutos antes de que venza una tarea programada hasta que su ejecución haya empezado.
  - Las ejecuciones programadas, las ejecuciones de apps, los subagentes y los experimentos en curso cuentan como agentes que trabajan.
  - La tarea puede ser una de tus tareas programadas, una de las programaciones de tus agentes o la programación de una app.
- **Mientras los agentes trabajan**: solo mientras los agentes trabajan. Una tarea programada se ejecuta cuando la computadora está activa.
- **Nunca**: la computadora se suspende según su propia configuración.

### Qué cuenta como trabajo

- Una sesión que espera tu respuesta no cuenta como trabajando.
- Los vigilantes que revisan cada pocos minutos (consulta [Vigilar un cambio](/guide/tasks#watch-for-a-change)) no mantienen la computadora activa por sí solos: solo lo hace la ejecución que inicia un cambio, mientras trabaja.
- Solo cuenta lo que se ejecuta en esta computadora, no lo que se ejecuta en tus otras máquinas.
- La línea debajo de la opción indica cuándo se mantiene activa la computadora en este momento y por qué ("Awake now: agents are working"). Unos segundos después de que termine el trabajo, puede volver a suspenderse.

### Lo que no puede hacer

Solo se mantiene en marcha la computadora: la pantalla todavía puede apagarse como de costumbre. Cerrar la tapa de una laptop sigue suspendiéndola, y también elegir Suspender tú mismo: eso lo decide el sistema operativo, no la app.

Una computadora que ya está suspendida no se despierta para una tarea; la ejecución empieza en cuanto vuelve a estar activa. Para el trabajo que debe ejecutarse a cualquier hora, usa una computadora que permanezca encendida, como una de escritorio o un servidor, y accede a ella desde tu laptop o tu teléfono (consulta [Usar otras máquinas desde una sola app](/guide/devices#use-other-machines-from-one-app) y [Acceder a la app desde otro dispositivo](/guide/devices#reach-the-app-from-another-device)).

La opción solo aparece en las apps de escritorio. La app instalada como servicio (o en Docker) no interviene en la suspensión de la computadora.

## Preguntar desde cualquier lugar con Pregunta rápida

La versión candidata de Tauri para macOS usa esta página de Quick ask en una ventana flotante independiente con permisos nativos restringidos y restaura el atajo guardado en un perfil nuevo de WebKit. Solo esa ventana puede leer su copia del portapapeles, los archivos seleccionados o las opciones de captura. Los adjuntos de pantallas y ventanas ya usan un proveedor nativo. Quick ask se oculta antes de capturar; al cerrarlo se descartan los resultados pendientes. Las pruebas automáticas usan imágenes generadas y respuestas simuladas. Aún hay que verificar físicamente los permisos, los píxeles reales, las versiones anteriores de macOS y varias pantallas. Si una sesión no puede iniciarse, Quick ask vuelve y envía un aviso de error sin solicitar permiso de notificaciones. Si no puede entregarlo, Hydor lo muestra dentro de la aplicación. Un atajo ocupado genera un aviso al iniciar una sola vez para ese atajo y motivo. Elige otro en **Ajustes → General → Quick ask**. Aún hay que verificar físicamente los conflictos reales y la entrega del sistema. Quick ask puede renovar su propia sesión local cuando caduca, sin contraseña ni ayuda de la ventana principal.

La versión candidata de Tauri explica por qué necesita el micrófono y la cámara. Las nuevas solicitudes de sus ventanas de la aplicación y de pregunta rápida usan el aviso de permisos de WebKit; las demás ventanas y las pruebas aisladas las rechazan. Se mantienen las restricciones de cámara existentes. Aún hay que verificar físicamente la grabación y los avisos de permisos de macOS.

En las apps de escritorio (Mac, Windows y Linux), un atajo que funciona en cualquier app abre una ventana pequeña sobre lo que tengas al frente, para que puedas preguntarle a un agente sin abrir Hydor. Funciona con la ventana principal cerrada, siempre que la app esté en ejecución en la barra de menús (en Windows, el área de notificaciones; en Linux, la bandeja del sistema).

- El atajo es **⇧⌘Space** en Mac y **Ctrl+Shift+Space** en los demás sistemas.
- [Configuración → App → General → Pregunta rápida](/settings?s=general&find=Quick%20ask%20shortcut) lo cambia.
- El menú del icono de Hydor también tiene **Pregunta rápida**.

Cuando el dictado esté disponible, pulsa el micrófono, habla, púlsalo de nuevo y revisa el texto antes de enviarlo. Al ocultar o cerrar la ventana se descarta el dictado sin terminar, incluidos los resultados que lleguen más tarde. El dictado nunca envía una solicitud por sí solo.

La ventana tiene un cuadro de mensaje, el agente y el proyecto que se van a usar (los que usaste la última vez; cámbialos en la ventana) y chips para lo que puede acompañar a tu pregunta. No se adjunta nada a menos que actives su chip:

- **Portapapeles**: el texto o la imagen que copiaste; solo aparece cuando el portapapeles tiene algo. Un texto largo se adjunta como archivo.
- **Captura de pantalla**: una lista de imágenes pequeñas de tus pantallas y ventanas para elegir. La ventana de Hydor se aparta para tomar la imagen. En Mac, macOS pide una vez permiso para que Hydor grabe la pantalla.
- **Archivo seleccionado**: los archivos seleccionados en el Finder o en el Explorador de archivos (en Mac, macOS pide una vez permiso para que Hydor controle el Finder).
  - Los administradores de archivos de Linux no pueden decir qué hay seleccionado, así que allí se toman los archivos que copiaste con Ctrl+C.
  - Si no hay nada seleccionado, el chip abre un cuadro de diálogo para elegir un archivo.

Qué hace cada tecla:

- **Enter** empieza una sesión en segundo plano y la ventana se cierra.
  - Una notificación te avisa cuando termina, incluso si la ejecución fue corta, y al hacer clic en ella se abre la sesión.
  - Si la sesión no puede empezar (por ejemplo, porque el agente tiene la sesión cerrada), la ventana vuelve con lo que escribiste y explica el motivo.
- **Alt+Enter** (⌥Enter en Mac), o **Preguntar**, da una respuesta rápida en la ventana con el [modelo auxiliar](/settings?s=models&find=Helper%20model): una sola llamada a un modelo pequeño, sin sesión, sin herramientas y sin archivos propios, así que no puede leer tus archivos ni ejecutar nada.
  - Pueden acompañar el texto del portapapeles, los archivos de texto y las imágenes (una imagen solo si el modelo auxiliar ve imágenes).
  - **Abrir como sesión** empieza entonces una sesión con tu pregunta y la respuesta hasta ese momento, y la abre.
- **Shift+Enter** es un salto de línea.
- **Esc** cierra la ventana, y también lo hacen volver a pulsar el atajo o hacer clic en otra app.

### Elegir el atajo

En el grupo **Pregunta rápida** de [Configuración → App → General](/settings?s=general&find=Quick%20ask%20shortcut):

- **Cambiar atajo** espera las teclas que pulses (Esc cancela).
- **Desactivar** quita el atajo.
- **Usar ⇧⌘Space** (o **Ctrl+Shift+Space**) vuelve al primero.
- **Pruébalo ahora** abre la ventana.

Un atajo necesita una tecla además de Shift, como Ctrl o Alt, para que nunca quite una tecla simple a tus otras apps. Cada computadora conserva su propio atajo.

Si otra app ya usa el atajo, la fila dice "… is used by another app" y ofrece uno que está libre ("Use Ctrl+Alt+Space"). Cuando la app no puede obtener su atajo al iniciarse, una notificación te lo avisa una sola vez.

- En Linux con X11, el atajo funciona en todas las apps.
- En Wayland, el escritorio puede rechazar los atajos de todo el sistema (o dejarlos funcionar solo mientras una ventana de Hydor tiene el teclado). La fila lo indica entonces, y Pregunta rápida sigue a un clic en el menú del icono de Hydor en la bandeja del sistema.

## Mantener la app actualizada

Una copia instalada desde git (la del instalador o la de Docker) busca una versión más reciente unos minutos después de iniciarse y luego una vez al día. Las apps de escritorio la buscan un minuto después de abrirse y luego cada 4 horas. La fila de la versión, la última fila de **Inicio y actualizaciones** en [Configuración → App → General](/settings?s=general&find=Check%20now), lleva el nombre de la versión que usas (**Hydor…**) y muestra cómo van las cosas.

![El grupo Inicio y actualizaciones: arrancar con la computadora y la fila de la versión, con Comprobar ahora y Notas de la versión](images/app-updates.webp)

```mermaid
flowchart TD
  A[La app busca una versión más reciente] --> B{¿Hay una disponible?}
  B -- No --> C[Al día y comprobado hace un rato]
  B -- Sí --> D[Un punto en Configuración y Actualizar ahora en la fila de la versión]
  D --> E[Obtención de la nueva versión]
  E --> F[Instalación de paquetes solo si la nueva versión los cambió]
  F --> G[Compilación]
  G --> H[Reinicio mientras los agentes en ejecución continúan]
  H --> I[Esta pestaña se vuelve a cargar sola con la nueva versión]
```

La fila muestra:

- «Al día · comprobado hace …», con **Comprobar ahora** para volver a buscar de inmediato.
- Cuando hay una versión más reciente: «… actualizaciones disponibles», el título del último cambio y **Actualizar ahora**.
  - Obtiene la nueva versión, la compila y reinicia la app; los agentes en ejecución continúan durante el reinicio, y esta pestaña se vuelve a cargar sola con la nueva versión.
  - Si la app no puede reiniciarse por sí misma, obtiene y compila la nueva versión, y tú reinicias la app para usarla.
- Mientras se actualiza una copia instalada desde git: el paso en el que está, con un porcentaje, una barra que se llena de agua y una pequeña línea debajo (más abajo se explica).
- Durante una semana después, cómo fue la última actualización: cuándo se actualizó (y de qué versión a cuál), o por qué falló.

Cuando hay una versión más reciente, aparece un punto en **Configuración** en la barra de iconos. Una copia que no está instalada desde git no puede comprobarlo: **Comprobar ahora** lo indica. El (i) de la fila dice dónde se ejecutan las sesiones y de dónde viene su historial.

### Cómo va avanzando una actualización

Mientras se actualiza una copia instalada desde git, la fila muestra el paso en el que está («Obteniendo la nueva versión», «Instalando paquetes», «Compilando») con un porcentaje, y una línea como «Paso 2 de 3 · quedan unos 2 min» (o «queda menos de un minuto»). Después aparece «Reiniciando, esta página se vuelve a conectar sola…», que conserva sus palabras. Una actualización iniciada con **Actualizar ahora** también aparece en una nota en la esquina de todas las demás páginas.

- Instalar paquetes es un paso solo cuando la nueva versión los cambió.
- El porcentaje es el avance real de cada paso: el porcentaje de descarga del propio Git, los paquetes ya obtenidos frente a cuántos tuvo la última instalación, y los archivos compilados frente a la cuenta de la última compilación.
- Un paso que no muestra nada se mide con el reloj, con una curva que sigue avanzando y nunca dice que terminó antes de tiempo.
- Los pasos se ponderan según lo que tardaron la última vez en esta computadora (la primera vez, según estimaciones razonables), y el porcentaje nunca retrocede.
- Cuando uno de esos pasos lleva una vez y media el tiempo esperado, la línea dice «está tardando más de lo habitual» en lugar del tiempo restante.

### Actualizar automáticamente

[**Actualizar automáticamente**](/settings?s=general&find=Update%20automatically) (activado al principio, la fila que está encima de la versión) instala una versión más reciente por sí solo:

- **Una copia instalada desde git**: tras 5 horas sin un mensaje tuyo, como máximo una vez al día.
- **Las apps de escritorio**: en cuanto hay una disponible, con un minuto de aviso (el .deb de Linux te pide antes tu contraseña).

Los agentes en ejecución continúan. Necesita una app que pueda reiniciarse por sí misma (el servicio del instalador, Docker, o una app de escritorio que pueda reemplazarse a sí misma, como la app de Mac en la carpeta Aplicaciones); de lo contrario, el interruptor está desactivado y explica por qué.

### Cuando una página está desactualizada

Otras páginas abiertas en tus dispositivos detectan cuándo la app tiene una versión más reciente que la que ellas ejecutan, y ofrecen **Volver a cargar** («Hydor se actualizó»). Una página que no logra dibujarse muestra «Esta página dejó de funcionar», lo que salió mal y **Volver a cargar**, en lugar de una ventana vacía; la barra lateral permanece, y al pasar a otra página se vuelve a intentar.

### Actualizar una copia antigua a mano

El historial de Hydor en GitHub se reescribió en la versión 0.78.0, y una copia instalada desde git o Docker antes de esa versión no puede actualizarse sola más allá de ella. **Actualizar ahora** se detiene con «Not possible to fast-forward, aborting.», y lo mismo ocurre al actualizar esa máquina desde la app de otra máquina (consulta [Usar otras máquinas desde una sola app](/guide/devices#use-other-machines-from-one-app)), cuya página entonces indica qué hacer. Actualízala una vez en esa misma máquina, de la manera en que se instaló; a partir de entonces se actualizará sola de nuevo.

- **Con el instalador**: ejecútalo de nuevo allí. Mueve la copia al nuevo historial (los archivos que cambiaste se conservan), la compila y reinicia el servicio, y los agentes en ejecución continúan: `curl -fsSL https://raw.githubusercontent.com/algoprog/hydor/main/install.sh | bash`.
  - Si lo instalaste en una carpeta que elegiste tú, indica esa carpeta: `curl -fsSL https://raw.githubusercontent.com/algoprog/hydor/main/install.sh | HYDOR_DIR=/that/folder bash`.
- **En Docker**: obtén la nueva imagen y vuelve a iniciar el contenedor a partir de ella, en la carpeta donde está tu `compose.yaml`: `docker compose pull && docker compose up -d` (o `docker pull algoprog/hydor` y ejecútala como antes).
  - Lo que la app guarda está en su volumen, así que no se pierde nada.
  - Si construyes la imagen tú mismo, primero actualiza tu clon como se indica en el siguiente punto y luego ejecuta `docker compose up -d --build`.
- **Desde un clon de git propio**: en su carpeta, `git fetch && git reset --keep @{u} && npm ci && npm run build`, y luego inicia la app de nuevo.
  - `git reset --keep` conserva los archivos que cambiaste y se detiene antes de sobrescribir alguno.
  - Si hiciste commits propios, muévelos al nuevo historial con `git rebase --onto` en su lugar.

Las copias más nuevas gestionan solas un historial reescrito: cuando la copia no tiene commits propios, **Actualizar ahora** la mueve al nuevo historial conservando los archivos que cambiaste; cuando los tiene, lo indica y los deja como están.

### Actualizaciones en las apps de escritorio

Las apps de escritorio (Mac, Windows y Linux) se rigen por versiones publicadas.

```mermaid
flowchart TD
  A[Se publica una nueva versión] --> B{¿Está activada la actualización automática?}
  B -- Sí --> C[La descarga y comprueba que es la compilación que indica la versión publicada]
  C --> D[Una notificación y una nota en la esquina cuentan un minuto atrás]
  D --> E{¿Pulsas Más tarde?}
  E -- Sí --> F[Ambas vuelven después de 4 horas]
  F --> D
  E -- No --> G[La app se reinicia con la nueva versión y su ventana vuelve]
  B -- No --> H[La fila de la versión dice que hay una versión disponible]
  H --> I[Pulsas Actualizar ahora]
  I --> J[La descarga y la comprueba]
  J --> G
```

Con [**Actualizar automáticamente**](/settings?s=general&find=Update%20automatically) activado, descarga una nueva versión en cuanto está disponible y comprueba que es la compilación que indica la versión publicada, sin esperar a que no estés. Después te avisa en dos lugares:

- Una notificación: «Hydor … está lista», que se reiniciará en un minuto para instalarla. Al hacer clic se abre la app; su botón **Reiniciar ahora** instala la nueva versión de inmediato.
- Una nota en la esquina de cada página abierta de la app que cuenta los segundos hacia atrás («Reiniciando en 42 s para instalarla»), con **Reiniciar ahora** y **Más tarde**.

Cuando pasa el minuto, la app se reinicia con la nueva versión: los agentes en ejecución continúan y su ventana vuelve sola.

Mientras se instala, la ventana no muestra nada más que el logotipo de Hydor, un chorro de agua que atraviesa su Ω y «Actualizando a Hydor …», hasta que se cierra y se abre de nuevo con la nueva versión, sobre el mismo logotipo (mientras tanto, el .deb de Linux te pide la contraseña). Si la nueva versión no se puede instalar, el logotipo deja paso a la app tal como estaba, con una nota que explica por qué.

**Más tarde** lo pospone 4 horas, cuando la notificación y la nota vuelven. Hasta entonces, **Reiniciar para actualizar a …** la instala cuando quieras. Lo encuentras en el menú del icono de la app (en la barra de menús, el área de notificaciones o la bandeja del sistema, y en el menú propio de la app), y **Reiniciar ahora** en la fila de la versión hace lo mismo: la fila dice «La versión … está lista para instalarse» y cuándo volverá a preguntar.

### Apps de escritorio con Actualizar automáticamente desactivado

No se descarga nada por sí solo: la fila de la versión dice «La versión … está disponible», y **Actualizar ahora** la descarga, la comprueba y la abre en lugar de la que usas.

- Mientras se descarga, la fila de la versión muestra cuánto lleva («Descargando Hydor … 40 %», una barra que se llena de agua y «38 de 94 MB»), y luego «Comprobando la nueva versión…».
- En otras páginas, una nota en la esquina muestra lo mismo, ya que la app se reinicia con la nueva versión en cuanto está instalada.
- Una descarga que la app inició por sí sola muestra su progreso solo en la fila de la versión.

### Descargas de escritorio que se interrumpen

Una descarga que se interrumpe continúa desde donde se detuvo: cuando la computadora se suspende, o la conexión se corta o queda en silencio durante un minuto, se reanuda en cuanto puede. Si pasados un par de minutos sigue sin avanzar, conserva lo que tiene, la línea bajo la fila de la versión dice hasta dónde llegó, y lo intenta de nuevo una hora después, continuando desde ahí; **Actualizar ahora** hace lo mismo.

### Actualizaciones de escritorio en cada sistema

- **Windows**: el instalador de la nueva versión se ejecuta sin su ventana, se instala sobre la app y la abre de nuevo.
- **Linux .deb**: pide tu contraseña para instalar. Una versión que se descargó sola espera, y **Reiniciar para actualizar** (o **Reiniciar ahora**) pide la contraseña y abre la nueva versión.
- **App de Mac y AppImage**: si la nueva versión no se inicia, vuelve sola la versión anterior y la línea bajo la fila de la versión dice por qué; esa versión solo se instala cuando pulsas **Actualizar ahora**.
  - La app de Mac solo puede actualizarse a sí misma desde la carpeta Aplicaciones (u otra carpeta en la que puedas escribir): si se abre desde la imagen de disco, indica que la muevas allí.
  - Un AppImage también necesita una carpeta en la que puedas escribir, como tu carpeta personal.

Una app de escritorio nunca necesita que hayas iniciado sesión para actualizarse: incluso una que quedó en una página de inicio de sesión se actualiza sola (el servidor descarga e instala con su propio temporizador, o **Reiniciar para actualizar** en el menú del icono de la app), y después de la actualización se abre con la sesión iniciada y con todos sus datos.

## Leer las notas de la versión

Cada versión tiene sus notas: qué cambió para las personas que la usan.

![Las notas de la versión: cada versión con su fecha, de la más reciente a la más antigua, y la que usas marcada como Esta versión](images/app-releases.webp)

- En la fila de la versión, al final de **Inicio y actualizaciones** en [Configuración → App → General](/settings?s=general), haz clic en **Notas de la versión**.
- O escribe «notas de la versión» o «novedades» en el cuadro de búsqueda.

Las notas enumeran todas las versiones, de la más reciente a la más antigua, cada una con su fecha; la que usas está marcada como «Esta versión», y Configuración abre las notas ahí.

Una vez después de que la app se actualiza, una nota en la esquina dice «Actualizada a Hydor …» con **Novedades**, que abre las notas en esa versión. Cada navegador la muestra una vez, y la primera visita de un navegador no la muestra.

## Hacer el recorrido

Cada instalación nueva abre la pantalla **Te damos la bienvenida a Hydor**, en la web justo después de elegir una contraseña. Verás una Ω de cristal llena de agua en movimiento. Toca la Ω para pausar o reanudar el movimiento. El agua empieza quieta si tienes activado **Reducir movimiento** en tu dispositivo o si **Movimiento** está en **Desactivado** en Hydor. También puedes iniciar el recorrido desde Ayuda. Los datos de cuentas, modelos y agentes se cargan en segundo plano; si fallan, **Reintentar** los carga de nuevo sin perder tu selección de agentes.

![Te damos la bienvenida a Hydor, con una Ω de cristal llena de agua](images/app-tour.webp)

En pantallas pequeñas, el recorrido usa espacios más ajustados para mantener visibles las opciones y la navegación.

**Empezar** abre **Elige tus agentes**, con **Claude**, **ChatGPT**, **Google AI (Gemini)** y **Grok** en una sola lista. **Más opciones** muestra **Pago por uso**, **Gratis, en esta computadora** y **Otros agentes**. Las opciones adicionales que ya estén seleccionadas siguen visibles.

### Configurar lo que elegiste

El recorrido configura cada opción que elijas en páginas que ocupan toda la pantalla:

- iniciar sesión;
- añadir tu clave de OpenRouter y elegir los modelos para tu agente, y después los modelos que crean imágenes, música, voces y videos;
- instalar con un clic uno de los modelos sugeridos para esta computadora.

Los puntos de abajo indican dónde estás y se ajustan a tus pasos.

### Traer lo que ya tienes

**¿Vienes de ChatGPT o Claude?** te permite importar una exportación de ChatGPT o Claude. **Trae lo que saben** abre [Traer](/guide/memory#bring-in-from-other-assistants) sobre el recorrido para que revises las notas y elijas qué conservar.

Para pedir el archivo .zip por correo, ve a Configuración → Controles de datos → Exportar datos en ChatGPT, o a Configuración → Privacidad → Exportar datos en Claude.

Si Hydor encuentra otro agente en esta computadora, como Claude Code o Codex, la página se llama **¿Vienes de otro agente?**. Enumera los agentes que encontró y también permite importar su memoria y sus habilidades. Con **Siguiente** puedes continuar sin importar nada.

### Traer tus marcadores y tu historial

En la app de escritorio, cuando Hydor encuentra otros navegadores en esta computadora, la página siguiente es **¿Traer tus marcadores y tu historial?**. Dice: «Hydor tiene su propio navegador. Trae lo que saben los navegadores de esta computadora, para que tus sitios estén a un clic y la barra de direcciones los sugiera. Todo se queda en esta computadora». Si no se encuentra ningún otro navegador, o fuera de la app de escritorio, no aparece esa página.

- Tiene dos interruptores, **Marcadores** e **Historial** (ambos activados), y luego cada navegador (y cada uno de sus perfiles) con cuántos marcadores y páginas de historial tiene, y **Importar** al lado, que trae lo que está activado.
- Los marcadores van a una carpeta nueva al final de la barra de marcadores, “Importado de Chrome”, como en [Traer marcadores](/guide/web#bring-in-bookmarks), y el historial como en [Historial](/guide/web#history).
- Muestra **Importado** cuando termina, y un problema (el permiso de Safari, un archivo bloqueado) en la fila de ese navegador, con **Importar** ahí para intentarlo de nuevo.
- En una Mac, mientras macOS impide que Hydor lea Safari, la fila de Safari tiene **Abrir Configuración del Sistema** en lugar de **Importar**. Abre Configuración del Sistema → Privacidad y seguridad → Acceso total al disco, donde activas Hydor, y cuando vuelves la fila se comprueba de nuevo. Si Hydor tiene que reabrirse primero, el recorrido vuelve a esta página.
- **Siguiente** continúa sin importar.

### Establecer Hydor como tu navegador predeterminado

Mientras otro navegador sea el predeterminado de tu computadora, la página siguiente pregunta **¿Quieres que Hydor sea tu navegador predeterminado?**, con **Establecer como predeterminado** y **Omitir**, que no te vuelve a pedir nada más adelante (consulta [Establecer Hydor como tu navegador predeterminado](/guide/web#make-hydor-your-default-browser)).

- **Mac**: tu Mac te lo pregunta en su propio cuadro de diálogo.
- **Windows**: abre su página de Apps predeterminadas, donde eliges Hydor.
- **Linux**: lo establece al instante.

### Un vistazo a la app

Después, el recorrido te muestra la app parte por parte, con algo que probar por el camino: una primera tarea que puedes poner en el cuadro de mensaje con un clic.

- **El cuadro de mensaje**: escribe una petición o elige un ejemplo. Arrastra archivos o imágenes, pulsa Tab para aceptar una sugerencia y pulsa Intro para enviar.
- **Conoce la aplicación** presenta **Proyectos**, **Archivos**, **Bandeja de entrada** y **Búsqueda** en un solo paso, además de **Navegador** en la app de escritorio.
- **Apps**: el paso siguiente ilumina **Apps** en la barra lateral y propone tres peticiones para probar, como “Planifica 4 días en Lisboa en mayo”.
  - Explica qué es una app: un trabajo que haces una y otra vez, que te hace unas pocas preguntas y responde en una vista propia, que los agentes ejecutan por ti en cualquier chat y que puedes crear describiéndola.
- **Escucha cuando termine**: activa las notificaciones en este dispositivo. En una app de escritorio, **Activar notificaciones** muestra una notificación de prueba o, si tu sistema aún no muestra las notificaciones de Hydor, abre su configuración donde puedes permitirlas (en una Mac, Configuración del Sistema en las notificaciones de Hydor) y vuelve a comprobar cuando regresas.
- **¿Usarlo también en tu teléfono?**: en una app de escritorio, **Configurarlo** termina el recorrido en [Configuración → App → Usar en tu teléfono](/settings?s=phone), para acceder a la app desde tu teléfono de forma privada con Tailscale, y **Ahora no** continúa.
- **Todo listo**: la última página tiene las mismas primeras tareas para empezar y **Ver lo que Hydor puede hacer**, que termina el recorrido y abre [Ayuda → Qué puede hacer Hydor](/guide#what-hydor-can-do).

### Hacerlo de nuevo

Para hacerlo de nuevo: [Configuración → App → General → Ayuda → Recorrido de bienvenida → **Hacer el recorrido**](/settings?s=general&find=Take%20the%20tour), **Hacer el recorrido** en el cuadro de búsqueda, o **Hacer el recorrido** en la parte superior de **Ayuda** en la barra de iconos. Más en [Primeros pasos](/guide/start).

![El grupo Ayuda de Configuración → General: Recorrido de bienvenida con Hacer el recorrido, Consejos e Ideas para empezar](images/app-help.webp)

### Consejos después del recorrido

Después del recorrido, los consejos te muestran el resto de la app a medida que llegas a cada parte. La primera vez que una parte de la app aparece en tu pantalla (la bandeja de entrada, el menú de una sesión, **Configuración → Memoria**…), una pequeña tarjeta a su lado dice para qué sirve, y **Más información** abre esta guía donde lo explica con más detalle. Los consejos aparecen de uno en uno y con algo de tiempo entre ellos, nunca mientras escribes o tienes un menú abierto.

También señalan funciones que solo aparecen al usar la app:

- las **sugerencias de palabras** grises la primera vez que aparece una en un cuadro de mensaje (una suposición hecha en esta computadora; Tab acepta la palabra, → acepta ambas, y seguir escribiendo la ignora);
- una **tarjeta de respuesta** en una respuesta (se abren a pantalla completa, se guardan como imagen y se fijan a un tablero);
- la **tarjeta de una app** en una conversación (pide un cambio ahí mismo o abre la app);
- **Crear una app** en la página Apps;
- el panel **junto a la conversación** donde se abren las páginas y los documentos a medida que un agente los escribe.

Las páginas Git y Experimentos muestran un recorrido breve la primera vez en su lugar, que **Muéstrame cómo funciona**, arriba a la derecha de la página, vuelve a iniciar (consulta [Ver tus repositorios en la página Git](/guide/files-git#see-your-repositories-on-the-git-page) y [Abrir Experimentos](/guide/experiments#open-experiments)).

- **Entendido**, o usar la parte a la que señala, guarda un consejo para siempre, en todos los dispositivos.
- **Omitir consejos** los detiene todos, en todos los dispositivos. **Omitir el recorrido** en las primeras pantallas pide confirmación y también desactiva los consejos. Cerrar el recorrido con ✕ o Esc conserva el ajuste de los consejos.
- Aparte, la primera vez que eliges un modo que cuesta varias veces lo que cuesta un agente (**Enjambre**, **Campaña**, **Investigación profunda** o **Arena**), un cuadro de diálogo explica para qué sirve y cuánto cuesta antes de activarlo.
  - Se muestra una vez por cada modo, en todos los dispositivos, estén o no activados los consejos.
  - Si le pides a un agente que vuelva a mostrar los consejos, también vuelve a aparecer.
- Para activarlos o desactivarlos de nuevo: [Configuración → App → General → Ayuda → **Consejos**](/settings?s=general&find=Tips).

## Cambiar tu contraseña

La contraseña solo sirve para abrir Hydor desde una dirección web: un navegador en esta u otra computadora, o tu teléfono (consulta [Usarlo en tu teléfono con Tailscale](/guide/devices#use-it-on-your-phone-with-tailscale)).

![Configuración → App → Contraseña: Cambiar contraseña y Cerrar sesión en este navegador](images/app-password.webp)

**Las apps de escritorio (Mac, Windows y Linux) nunca la piden.** La app inicia sesión sola en su propia ventana, por un canal privado entre la app y su servidor, así que una instalación de escritorio nueva no tiene paso de contraseña: su ventana se abre directamente en el recorrido de bienvenida, y las contraseñas incorrectas nunca la bloquean. En la app de escritorio no hay contraseña hasta que eliges una.

Las copias instaladas desde git, con el servicio del instalador o con Docker son distintas: su primera página es donde eliges la contraseña, con el enlace de configuración que imprime el instalador.

### En la app de escritorio

Abre [Configuración → App → Contraseña](/settings?s=security&find=Choose%20a%20password). El grupo dice: «Solo para abrir Hydor en un navegador o en otro dispositivo, como tu teléfono. Esta app nunca la pide».

- Si aún no hay contraseña, la fila es **Elige una contraseña**. Haz clic en **Elegir…**: un cuadro de diálogo pide la **Contraseña nueva** (de al menos 10 caracteres) y **Repite la contraseña nueva**, y **Guardar contraseña** la guarda. Hazlo antes de abrir Hydor en tu teléfono: la página del teléfono lo indica cuando no hay ninguna.
- Cuando ya hay una, la fila es [**Cambiar contraseña**](/settings?s=security&find=Change%20password) con **Cambiar…**. El cuadro de diálogo no pide la contraseña actual, solo la nueva dos veces, y su botón es **Cambiar contraseña**.

Guardarla o cambiarla cierra la sesión en todos los navegadores y levanta la pausa tras contraseñas incorrectas; la propia app de escritorio sigue con la sesión iniciada. Esta contraseña es la del propietario. Las cuentas de otras personas tienen la suya, que se establece en [Configuración → App → Usuarios](#give-other-people-accounts-of-their-own).

Si olvidaste la contraseña, la solución es esta: establece una nueva aquí. No se pierde nada más: tus sesiones, tu configuración y tus datos se quedan como están. La app de escritorio no tiene la fila **Cerrar sesión en este navegador**, ya que nunca cierra sesión.

Un navegador que llega al servidor de una app de escritorio antes de que se elija una contraseña ve «Aún no hay contraseña» y «Primero elige una contraseña en la app … Configuración → Contraseña … Luego inicia sesión aquí». Hazlo en la app y después pulsa **Comprobar de nuevo**.

### En un navegador

Abre [Configuración → App → Contraseña](/settings?s=security&find=Change%20password) y haz clic en **Cambiar…** en la fila **Cambiar contraseña**. Se abre un cuadro de diálogo:

1. Escribe tu **Contraseña actual**.
2. Escribe la **Contraseña nueva** (de al menos 10 caracteres) y **Repite la contraseña nueva**.
3. Haz clic en **Cambiar contraseña** (permanece gris hasta que se escribe la contraseña actual y la nueva tiene 10 caracteres).

Cambiarla cierra la sesión en todos los demás navegadores: teléfonos y otras computadoras, en todas partes salvo en esta (la app de escritorio sigue con la sesión iniciada). Si la contraseña actual es incorrecta, o las dos nuevas no coinciden, no cambia nada y la app explica por qué.

### Si la olvidas

```mermaid
flowchart TD
  A[Olvidaste la contraseña] --> B{¿Está la app de escritorio en esa computadora?}
  B -- Sí --> C[Abre Configuración, luego App y luego Contraseña, y elige una nueva]
  B -- No --> D[Ejecuta hydor set-password en una terminal en esa computadora]
  C --> E[Se cierra la sesión en todos los navegadores]
  D --> E
  E --> F[Tus sesiones y tus datos se quedan como están]
```

Si la olvidaste, abre la app de escritorio en esa computadora y elige una nueva como se explicó antes. Una copia sin app de escritorio (un servidor, Docker) se restablece desde una terminal en la computadora donde se ejecuta, en la carpeta de la app:

- `node dist/server/cli.js set-password` (`hydor set-password`)
- Con Docker: `docker compose exec -it hydor node dist/server/cli.js set-password`

Se cierra la sesión en todos los navegadores, y las direcciones en pausa tras contraseñas incorrectas pueden volver a iniciar sesión.

## Cerrar sesión en este navegador

En un navegador, [Configuración → App → Contraseña → Este navegador → Cerrar sesión en este navegador](/settings?s=security&find=Sign%20out%20of%20this%20browser) → **Cerrar sesión** cierra la sesión en este navegador, y solo en este. Necesitas la contraseña para volver a entrar. La app de escritorio no tiene esa fila: nunca pide la contraseña, así que no hay nada de lo que cerrar sesión.

## Dar a otras personas cuentas propias

La contraseña de arriba es tuya, la del propietario. Si quieres que otras personas también usen tu Hydor (un asesor, estudiantes, un colega, tu familia), crea para cada una una cuenta propia en [Configuración → App → Usuarios](/settings?s=users): un nombre de usuario y una contraseña, un rol y lo que puede hacer.

![Configuración → App → Usuarios: dos cuentas, un miembro y un lector, cada una con lo que ha gastado de su presupuesto mensual](images/app-users.webp)

Iniciarán sesión con ellas, verán solo lo que tú les des, y tu configuración, la memoria de tus agentes, tus claves y las cosas de los demás quedarán fuera de su alcance. Para las personas que no necesitan una cuenta, basta con un [enlace para compartir](/guide/projects#share-a-project-with-people). Solo tú y las cuentas de administrador pueden crear enlaces para compartir.

### Agregar a alguien

![El cuadro de diálogo Agregar usuario: nombre de usuario, nombre para mostrar, contraseña, rol y las capacidades que se pueden marcar](images/app-add-user.webp)

1. Abre [Configuración → App → Usuarios](/settings?s=users) y haz clic en **Agregar usuario**.
2. Escribe su **Nombre de usuario** (de 2 a 32 caracteres: a–z, 0–9, `.`, `_`, `-`; no se puede cambiar después), su **Nombre para mostrar** (lo que los demás ven en sus comentarios y mensajes) y una **Contraseña** (de al menos 10 caracteres). Dile tú mismo la contraseña.
3. Elige su **Rol** (más abajo).
4. En **Capacidades**, marca lo que puede hacer. Un rol rellena sus opciones habituales, y puedes cambiarlas:
   - **Crear proyectos**: crear proyectos nuevos en su espacio de trabajo.
   - **Usar agentes en entorno aislado**: empezar sesiones con el agente propio de la app (consulta [Lo que pueden hacer sus agentes](#what-their-agents-can-do)).
   - **Ejecutar comandos en entorno aislado**: permitir que ese agente ejecute comandos de shell, en un entorno cerrado.
5. Define el **Presupuesto mensual de IA (USD)**: lo máximo que sus agentes pueden gastar en un mes; déjalo en blanco para no poner límite. Un miembro empieza con 10 dólares, un lector con ninguno.
6. Haz clic en **Crear usuario**.

| Rol | Qué puede hacer |
| --- | --- |
| **Administrador** | Todo lo que puedes hacer tú, incluida esta página. Dáselo solo a alguien en quien confíes para toda la app |
| **Miembro** | Solo lo que tú le des, y un espacio de trabajo propio |
| **Lector** | Acceso de solo lectura a lo que tú le des; sin proyectos ni agentes |

La fila de cada cuenta muestra su rol, lo que ha gastado este mes de su presupuesto, cuándo inició sesión por última vez y a cuántas cosas tiene acceso. Su menú **Más** (⋯) incluye:

- **Editar rol y capacidades**
- **Gestionar permisos**
- **Restablecer contraseña**: una contraseña nueva para la persona; cierra su sesión en todas partes.
- **Desactivar cuenta** (o **Activar cuenta**): no podrá iniciar sesión mientras esté desactivada.
- **Eliminar usuario**: se eliminan la cuenta, sus inicios de sesión y sus permisos; los proyectos y archivos se conservan.

### Darles algo que abrir

Una cuenta nueva todavía no ve nada. Dale cosas, cada una con un nivel: **Ver** (leerla), **Comentar**, **Editar** o **Administrar** (cambiar también con quién se comparte).

- **Un proyecto, una página, un archivo o una carpeta**: en su cuadro de diálogo **Compartir**, **Cuentas de Hydor** (consulta [Dar acceso a una cuenta de Hydor](/guide/projects#give-a-hydor-account-access) y, para un archivo o una carpeta, [Compartir un archivo o una carpeta](/guide/files-git#share-a-file-or-a-folder)).
  - Con **Editar**, un documento, una hoja de cálculo, unas diapositivas o un diagrama se editan en vivo junto con todas las demás personas que lo tengan abierto (consulta [Editar juntos, en vivo](/guide/library#edit-together-live)).
  - Con **Ver**, sigue sus cambios en vivo pero no puede modificar nada.
- **Una sesión tuya (o de un administrador)**: en el cuadro de diálogo Compartir de la sesión, **Compartir con usuarios de Hydor** permite que una cuenta siga la conversación mientras se ejecuta (**Ver en vivo**).
  - Solo pueden mirar: nadie más que tú escribe en tus sesiones.
  - Solo pueden chatear en una sesión cuando es una sesión Custom de la propia cuenta, o una que esa cuenta compartió con ellos (**Colaborar / chatear**); sus mensajes llevan su nombre.
- **Todo lo que tiene una cuenta**: **Gestionar permisos** en el menú de la cuenta los enumera, y agrega uno según el **Tipo de recurso** (**Proyecto**, **Página**, **Archivo**, **Carpeta** o **Sesión**), el id o la ruta, y el **Nivel de permiso**. Las apps son solo para administradores: una cuenta nunca puede abrir ni ejecutar una.

Un administrador lo ve todo y no necesita ningún permiso.

### Cómo inician sesión

Cuando existe una cuenta, la página de inicio de sesión tiene un campo **Nombre de usuario**. Escriben su nombre de usuario y su contraseña.

- Tú todavía puedes iniciar sesión solo con tu contraseña, dejando el campo en blanco (dice «leave blank for owner»).
- Antes de que exista cualquier cuenta, un enlace **Iniciar sesión con nombre de usuario** bajo la contraseña muestra el campo.
- Tras diez contraseñas incorrectas se bloquea temporalmente una dirección, igual que con la tuya (consulta [Acceder a la app desde otro dispositivo](/guide/devices#reach-the-app-from-another-device)).

### Lo que ven

Quien no es administrador encuentra una app más reducida: los proyectos, páginas, archivos, carpetas y sesiones que se le han dado, y su propio espacio de trabajo. No tiene configuración del host, Terminal, Memoria, claves, Máquinas, tus apps ni las cosas de otras personas.

[Configuración](/settings) es su página **Mi cuenta**:

- su nombre, nombre de usuario y rol, y lo que puede hacer (**Lo que puedes hacer**);
- lo que ha gastado este mes de su presupuesto;
- **Cambiar contraseña** (la suya, con la actual) y **Cerrar sesión**;
- **Apariencia** y **Preferencias** (tema e idioma para su navegador).

Una cuenta de administrador ve todo lo que ves tú.

### Lo que pueden hacer sus agentes

Una cuenta que no es de administrador y tiene **Usar agentes en entorno aislado** puede iniciar solo el agente propio de Hydor, Custom, bien aislado: no el tuyo, ni ningún otro programa.

- Usa solo modelos que funcionan con una clave de API (OpenRouter y similares), que añades en Configuración → Modelos, con precios según el presupuesto mensual de la cuenta. Tus planes de Claude, ChatGPT y Grok y los modelos de esta computadora son solo tuyos; si no hay configurado ningún modelo con clave de API, su agente no puede empezar.
- Trabaja en su propia carpeta de espacio de trabajo, o en la carpeta de un proyecto que puedan editar, y en ningún otro sitio.
- No recibe nada de tu memoria, pautas, herramientas, apps conectadas ni claves.
- Ejecuta comandos solo si la cuenta tiene **Ejecutar comandos en entorno aislado**, y entonces sin acceso a la red y sin ver tus archivos.
- Su gasto cuenta contra el **Presupuesto mensual de IA (USD)** de la cuenta; cuando se agota, su agente se detiene con «Monthly AI budget limit reached» hasta el mes siguiente, o hasta que lo aumentes.

Cuando varias personas usan la misma sesión, cada mensaje muestra quién lo escribió, como «[Nombre]: …», para que el agente sepa quién le pregunta.

## Dónde guarda la app sus datos

La app guarda sus propios datos en una carpeta, su carpeta de datos: `~/.hydor` en tu carpeta personal (`~/.web-agent` en instalaciones anteriores a la versión 0.5, o donde indique la configuración `DATA_DIR`). Los archivos que eliminas en la página Archivos van a la papelera que hay en ella; **Papelera**, entre los lugares de la página Archivos, indica dónde está. Contiene:

- la contraseña para los navegadores, como un hash (la contraseña en sí nunca se guarda), si elegiste una;
- la base de datos con la lista de sesiones, la búsqueda, la configuración y los demás registros de la app;
- registros de los agentes que se están ejecutando ahora;
- archivos adjuntos a la espera de enviarse (las copias de la app se eliminan a los 14 días, y se mantienen por debajo de 2 GB en total);
- la papelera de la página Archivos;
- los kernels de los cuadernos y el servidor privado en el que se ejecutan las terminales;
- una vez activada la búsqueda por significado, su entorno privado de Python;
- una vez activadas las [sugerencias de palabras](/guide/documents-voice#word-suggestions-as-you-type), su entorno privado de Python, llama.cpp y el modelo que aprendió de lo que escribes.

Las conversaciones en sí permanecen donde las escriben los agentes, `~/.claude/projects` para Claude Code y `~/.codex/sessions` para Codex: la app las lee allí (la (i) junto a la versión en Configuración → General lo explica). Con Docker, todo esto está en `/home/node` del contenedor, guardado en su volumen de datos.

### Lo que guarda cada navegador

Algunas opciones pertenecen al navegador en el que las eliges, así que cada dispositivo puede ser distinto:

- el modo (oscuro, claro o del sistema) y qué tema oscuro y claro se muestra;
- el idioma;
- cuánto se mueve (**Movimiento**);
- el tamaño del texto (**Tamaño del texto**);
- lo que hace Intro mientras un agente trabaja;
- el atajo de Quick ask de la app de escritorio;
- las sugerencias de la terminal, las [sugerencias de palabras](/guide/documents-voice#word-suggestions-as-you-type), el sonido de notificación y si este dispositivo recibe notificaciones;
- la carpeta de la página Archivos, los archivos abiertos, los archivos recientes y cómo se muestran las carpetas (lista o mosaicos, y su orden); las carpetas fijadas se guardan en el servidor, iguales en todos los dispositivos;
- los archivos marcados como **Visto** al revisar una rama;
- si se mostró la nota «Novedades».

El resto lo guarda la app y es igual en todos los dispositivos: los temas que creaste, **Reanudar tras los límites de uso**, **Eliminar sesiones inactivas**, **Iniciar cuando arranque esta computadora**, **Actualizar automáticamente**, si se hizo el recorrido y los consejos (activados o desactivados, y cuáles se mostraron).

## Pregunta a un agente

- ¿Al salir de Tauri se guardan mis pestañas y las estadísticas del bloqueador?

- “¿Qué hago si los datos de agentes no se cargan durante el recorrido de bienvenida?”
- «¿Qué pasa con mis consejos si elijo **Omitir el recorrido** o cierro el recorrido de bienvenida con Esc?»
- «Hazme un tema oscuro con un fondo verde intenso y un acento naranja».
- «Elimina mi tema llamado Prueba».
- «¿Hay una versión más reciente de Hydor? ¿Qué cambió en ella?»
- «Instala ahora la nueva versión de Hydor que está esperando».
- «Desactiva las actualizaciones automáticas».
- «Asegúrate de que la app se inicie cuando arranque esta computadora».
- «¿Cómo salgo de Hydor en mi Mac después de cerrar la ventana?»
- «Mantén mi computadora despierta solo mientras trabajan los agentes, no antes de las tareas programadas».
- «Cambia el atajo de Quick ask a Alt+Space». o «Desactiva el atajo de Quick ask».
- «¿Por qué Quick ask no se abre cuando pulso su atajo?»
- «Activa la reanudación de sesiones tras los límites de uso».
- «Empieza siempre los títulos de mis sesiones con la fecha». o «Pon nombre en griego a las sesiones de mi proyecto Tesis».
- «Vuelve a activar los consejos y muéstramelos todos de nuevo desde el principio».
- «Olvidé la contraseña que uso en mi teléfono. ¿Cómo establezco una nueva?»
- «¿Qué cuentas tengo en este Hydor y cuánto ha gastado cada una este mes?»
- «Cambia el presupuesto mensual de IA de María a 20 dólares y deja que ejecute comandos».
- «Da a la cuenta de María acceso de edición a mi proyecto Tesis y acceso de lectura a la carpeta Notas».
- «Desactiva la cuenta de Alex por ahora».
- «¿Cómo inicia sesión alguien con una cuenta y qué pueden hacer sus agentes?»
- «Mantén el movimiento de las filas cuando ordene una tabla, pero abre los resultados de las herramientas al instante». o «Desactiva las animaciones en este dispositivo».
- «Haz el texto más grande en este dispositivo». o «Pon Tamaño del texto en Más grande».
- "¿Qué comprobaciones de Quick ask quedan pendientes en la versión candidata de Tauri?"

- "¿Qué comprobaciones del micrófono y la cámara siguen pendientes en la aplicación Tauri?"

- «¿Cómo vuelvo a abrir Hydor después de cerrar su ventana de Tauri?»

- "¿Qué ajustes conserva el servidor de Tauri al iniciarse?"

- "¿Cómo recibe el fork de Tauri correcciones del proyecto original sin perder nuestros cambios?"

- «¿Cómo voy directamente a Tamaño del texto desde la lista de Configuración del teléfono?»
