# Uso, límites y costos

En **Uso** puedes ver cuánto costarían tus sesiones a precios de la API y cuánto te queda de cada plan. También puedes consultar cuándo se restablece cada límite, hacer que las sesiones se reanuden solas y definir tus propios precios para los modelos.

![Uso con acceso directo a Límites del plan, costo estimado de la API durante siete días y desglose por programa](images/usage.webp)

## Abrir la página de Uso

Abre **Uso** en la barra de iconos (en un teléfono, abre primero la barra lateral). Una barra delgada bajo el icono de Uso muestra de un vistazo cuánto queda en todas tus suscripciones de pago de Claude Code, Codex, Grok Build y Antigravity CLI.

- Cada suscripción se cuenta por el límite al que está más cerca. Si solo tienes suscripciones gratuitas, cuenta esas, y si no tienes ninguna, no se muestra.
- Se pone roja cuando no queda nada.
- Pasa el cursor por encima para ver lo que le queda a cada suscripción. Antigravity CLI cuenta según se leyó por última vez.

La [página de Uso](/usage) se abre en **7 días**, incluido hoy. Si eliges **30 días** también verás una barra por día según tu zona horaria. Con **24 horas** verás una barra por hora, incluida la actual. Si esta opción no está disponible en una computadora con una versión anterior de Hydor, actualiza la app en esa computadora.

- Elige un total encima del gráfico para ver cómo cambia con el tiempo. **Costo de API (est.)** indica cuánto costarían los tokens registrados a precios de la API, en dólares estadounidenses. Excluye las cuotas de suscripción. Tu factura puede ser distinta.
- **Total de tokens** suma la entrada normal, la entrada en caché y la salida. **Tokens de salida** cuenta lo que escribieron los modelos. **Mensajes** incluye los mensajes de las apps y las tareas programadas, además de los tuyos.
- En **Desglose**, elige **Programa**, **Modelo** o **Proyecto**. Los colores de las barras corresponden a las filas. Cada porcentaje indica qué parte del total elegido corresponde a esa fila. Las sesiones que no pertenecen a ningún proyecto aparecen en **Sin proyecto**. En el teléfono, la tabla muestra el costo y una cifra más. Toca un total para cambiar esa cifra. Cuando una conversación cambia de programa, el desglose por programa y Actividad atribuyen cada parte al programa que la ejecutó. Una transcripción de ACP sin información del programa aparece en **Otros agentes**.
- Elige una barra para ver el desglose y el costo estimado de esa hora o ese día. Los totales de arriba siguen cubriendo todo el período. Para borrar la selección, vuelve a tocar la barra, pulsa la **×** junto a la fecha o cambia el período. Con el foco en el gráfico, usa las flechas izquierda y derecha para desplazarte, Intro para seleccionar y Esc para borrar la selección.

Junto a **Uso**, abre **Actividad** (`/stats`) para ver las líneas modificadas, los tokens y las sesiones a lo largo del tiempo, o **Arena** (`/arena`) para comparar modelos en tus propias tareas. Desde cualquiera de las dos pestañas, elige **Límites** para volver al gráfico y a **Límites del plan**.

### Cada cuánto se leen los números

Hydor consulta el uso de los planes cuando abres la página y cada cinco minutos mientras la app está abierta. Pulsa **Actualizar** junto a **Límites del plan** para actualizar los límites y el gráfico. Cada tarjeta muestra también los últimos datos que recibieron del proveedor las sesiones de esa cuenta. Así ves enseguida si una sesión alcanzó un límite.

- **Grok Build**: su uso se lee desde su agente con unos minutos de diferencia, y **Actualizar** también lo lee al instante.
- **Antigravity CLI** es una excepción. Google pide a las apps que eviten las consultas automáticas. Hydor consulta el plan cuando abres **Uso** (reutiliza los datos si tienen menos de dos minutos), cuando pulsas **Actualizar** y justo después de iniciar sesión. La tarjeta indica hace cuánto se consultó el plan. Una vez pasada la hora de restablecimiento de un límite, el consumo correspondiente aparece en cero.
- **Dos o más cuentas de un agente**: la app también las lee al arrancar, y cuando una sesión empieza o recibe un mensaje y los números son antiguos.

## Leer los límites de un plan

En la computadora o el teléfono, elige **Límites del plan** junto a **Uso** en la parte superior de la página para ir directamente a tus cuentas. También puedes desplazarte hacia abajo hasta pasar **Desglose**. La sección ocupa todo el ancho de la página.

En **Buscar cuentas**, filtra por programa, nombre de cuenta, correo electrónico o plan. Si ves **No hay cuentas que coincidan**, borra la búsqueda para volver a ver todas las cuentas.

La lista incluye Claude Code y Codex. Grok Build y Antigravity CLI aparecen cuando inicias sesión en **Cuentas** o los añades en [Configuración → Agentes → Más agentes](/settings?s=agents). Cada cuenta que añadas en [Configuración → Agentes → Cuentas](/settings?s=accounts) tiene su propia fila. Si la cuenta propia del programa tiene la sesión cerrada y añadiste otra, las sesiones usan la cuenta que añadiste y solo se muestra esa cuenta.

![Límites del plan con una fila por cuenta, barras de uso y horas de restablecimiento de Claude Code y Codex](images/usage-limits.webp)

La tarjeta de cada cuenta ocupa una fila compacta. Muestra el correo electrónico, el plan y el tiempo transcurrido desde la última actualización. Si hay espacio, los límites aparecen juntos al lado de los datos de la cuenta.

Cada límite fija un máximo de uso para un periodo. Una barra muestra el consumo, junto con el porcentaje usado, el porcentaje restante y el tiempo que falta para que se restablezca el límite (“se restablece en 2 h 15 min”). Pasa el cursor sobre el tiempo restante para ver la hora exacta. A partir del 90 % aparece una advertencia.

Los límites varían según el agente.

- **Claude Code**: **Sesión actual (5 h)**, **Semanal · todos los modelos**, y límites semanales de un solo modelo, como **Semanal · solo Sonnet**.
- **Codex**: **Ventana de 5 horas**, **Semanal**, o ventanas de otras duraciones. Si Codex indica varios límites, cada barra lleva el nombre del límite correspondiente. Después de cambiar de plan, selecciona **Actualizar** para ver el nombre del plan que Codex indica junto con tus límites.
- **Grok Build**: cuánto del uso del plan ha gastado el periodo, **Semanal** por regla general (o **Mensual** o **Diario**, según el periodo de tu plan), con cuándo se restablece.
  - Los números son los propios de Grok. La tarjeta también nombra el plan (SuperGrok Heavy, por ejemplo).
  - La cuenta propia de Grok Build tiene su tarjeta, y cada cuenta de Grok que añadiste tiene una.
- **Antigravity CLI**: **5 horas · modelos Gemini** y **Semanal · modelos Gemini**, y los mismos dos para **modelos Claude y GPT**, que tienen límites propios en los planes de Google.
  - Sus planes Google AI Pro y Ultra se actualizan cada cinco horas hasta un límite semanal; Free y Plus tienen un límite semanal.
  - Los números son los propios de Google, del comando `/usage` de Antigravity CLI, que no ejecuta ningún turno y no consume nada del plan.
  - La tarjeta también nombra el plan (Google AI Pro, por ejemplo) una vez que se ha abierto una sesión.

### Más en una tarjeta

Según el plan, la tarjeta también muestra:

- **Uso adicional** (Claude): si el uso de pago más allá de los límites del plan está activado, y cuánto de su límite mensual se ha gastado.
- **Créditos** (Codex, Grok Build, Antigravity CLI): tu saldo de créditos, o «Ilimitado».
  - En Grok Build es su saldo prepagado en dólares; en Antigravity CLI, los créditos de Google AI que quedan.
- **Pago por uso** (Grok Build): cuando el plan lo tiene activado, lo que gastaste este mes frente a su tope («$12.00 de $50.00 este mes»).
- **Restablecimientos de límite**: restablecimientos que puedes usar ahora (consulta [Usar un restablecimiento de límite](#use-a-limit-reset)).

Si la cuenta tiene gráficos, despliega **Detalles** en su fila para verlos.

- **Esta semana por superficie** (Claude): cómo se reparte el uso de esta semana entre los lugares donde usas Claude.
- **Tokens por día** (Codex): un gráfico de los últimos 30 días, con tu total acumulado. Un token es un trozo de palabra; los modelos cuentan su lectura y escritura en tokens.

### Cuando algo va mal

La tarjeta lo indica:

- «Sesión no iniciada.» con **Inicia sesión en Configuración**, cuando la cuenta tiene la sesión cerrada.
- «No se informan límites de uso para este plan».
- Un error con **Revisa el inicio de sesión en Configuración**.
- «Mostrando los últimos números conocidos: …» cuando la última lectura falló.
- Para Antigravity CLI, «Google te pide que verifiques esta cuenta antes de que Antigravity CLI vuelva a funcionar.» con **Verifica tu cuenta**, que abre la página de Google para verificarla, y **Comprobar de nuevo**, que vuelve a leer el plan una vez que lo hayas hecho.

## Qué pasa cuando llegas a un límite

Cuando se agota el uso de un plan, el turno del agente se detiene. Un aviso indica de quién es el límite que se alcanzó, cuál es y cuándo se restablece.

En Grok Build esto significa que se agotó el límite de su plan sin que queden créditos prepagados ni pago por uso (el aviso dice «Límite semanal», o «Límite de gasto» cuando es ese tope el que se agotó). Un límite de frecuencia breve (una ráfaga de solicitudes) no cuenta como tal y pasa solo.

![El aviso en la página de inicio: Has alcanzado el límite de uso de Claude Code, cuál es, cuándo se restablece, y Usar un restablecimiento](images/usage-limit-hit.webp)

Lo que dice el aviso depende de tus cuentas de ese agente (las cuentas con la sesión cerrada no cuentan):

| Tus cuentas | Lo que dice el aviso |
| --- | --- |
| Una cuenta con sesión iniciada | «Has alcanzado el límite de uso de Claude Code» (o de Codex, Grok Build o Antigravity CLI) |
| Varias, ninguna tiene uso disponible | «Todas tus cuentas de Claude Code han alcanzado su límite de uso» |
| Varias, otra aún tiene algo | La cuenta por su nombre o correo: «Work ha alcanzado su límite de uso» |

El aviso se muestra:

- en la página de inicio, encima del cuadro de mensaje, para el agente (y la cuenta) que elegiste; en **Automático**, solo cuando todas las cuentas con sesión iniciada están en su límite, y sobre la que vuelve primero;
- en una sesión, encima del cuadro de mensaje;
- en la tarjeta de ese plan en la página de Uso.

El aviso ofrece lo que puedes hacer:

- **Reanudar al restablecer** (en una sesión, mientras **Reanudar tras los límites de uso** está desactivado): la sesión continúa sola un minuto después de que se restablezca el límite, con el mensaje «Continúa donde lo dejaste.» Entonces el aviso dice «Esta sesión continúa sola cuando se restablezca», con **Cancelar**.
- **Usar un restablecimiento**, cuando la cuenta tiene un restablecimiento de límite que puedes usar ahora («2 restablecimientos disponibles»).

Cuando el uso ya volvió pero una sesión aún debe continuar, el aviso dice «Continúa sola en …», con **Cancelar**.

### Antigravity CLI en su límite

Antigravity CLI indica su límite de la misma manera. Cuando se agota su cuota («Individual quota reached… Resets in 2h39m52s»), el turno se detiene, y el aviso dice que alcanzó su límite de uso y cuándo se restablece.

- Como los demás, continúa solo tras el restablecimiento cuando **Reanudar tras los límites de uso** está activado, o a la hora que fijes con **Reanudar al restablecer**.
- Tiene un único inicio de sesión, así que **Cambiar de cuenta en un límite** nunca lo mueve.
- El aviso también te dice cuando los créditos de Google AI se están agotando («AI credits»).

### Qué intenta la app, en orden

Cuál de estas cosas ocurre depende de los ajustes de la siguiente sección:

```mermaid
flowchart TD
  A[Un plan se queda sin uso] --> B[El turno se detiene y aparece un aviso]
  B --> C{¿Está activado el cambio de cuenta y queda uso en otro plan compatible?}
  C -- sí --> D[La sesión continúa con esa cuenta]
  C -- no --> E{¿Crédito de API activado y una clave guardada para esta sesión de Claude Code o Codex?}
  E -- sí --> F[La sesión continúa, cobrada a tu clave de API]
  E -- no --> G{¿Reanudar tras los límites de uso activado, o se pulsó Reanudar al restablecer?}
  G -- sí --> H[La sesión continúa un minuto después del restablecimiento]
  G -- no --> I[La sesión te espera: Usar un restablecimiento, o envía un mensaje]
```

## Continuar las sesiones automáticamente tras un límite

Para que toda sesión que llegue a un límite continúe sola, abre [Configuración → App → General](/settings?s=general&find=Resume%20after%20usage%20limits) y activa **Reanudar tras los límites de uso** (cuando un turno se detiene porque se agotó el uso de un plan, la sesión continúa sola un minuto después de que se restablezca el límite). Está desactivado hasta que lo actives. Funciona aunque no haya ningún navegador abierto, y se aplica a todos los agentes con un plan: Claude Code, Codex, Grok Build y Antigravity CLI.

Con él activado, una sesión no muestra ninguna advertencia cuando un límite la detiene. Una línea encima del cuadro de mensaje indica de quién es el límite que alcanzó (como hace el aviso), cuál y «Continúa sola en …», con **Usar un restablecimiento** cuando la cuenta tiene uno, y **Cancelar**.

![Una sesión detenida por el límite: de quién es el límite, cuál, y Continúa sola en 1 h 32 min, con Usar un restablecimiento y Cancelar](images/usage-resume.webp)

### Cómo funciona el momento de la reanudación

Esto vale con el ajuste activado o con **Reanudar al restablecer**.

- **Cuándo continúa.** La sesión debe continuar un minuto después de que se restablezca el límite, según lo último que informó el proveedor.
  - La app lee el uso de vez en cuando mientras una sesión espera, con más frecuencia a medida que se acerca el restablecimiento, y cambia la hora si el proveedor mueve el restablecimiento.
- **Si el límite se levanta antes** (usaste un restablecimiento, o iniciaste sesión con otra cuenta), la sesión continúa de inmediato.
  - Si continuó así en los últimos 15 minutos y volvió a llegar al límite, lo intenta de nuevo cuando pasen esos 15 minutos (o en el restablecimiento, si llega antes), y el aviso dice cuándo.
  - Usar un restablecimiento de límite la continúa al instante.
- **Solo se continúa un turno que el límite realmente detuvo**, no uno que terminó justo cuando el uso del plan llegó al 100 %.
- **Una continuación planificada se descarta** cuando la sesión sigue sin ella: envías un mensaje o pulsas **Detener**, o un turno se completa con normalidad.
  - Un turno que el agente inicia por su cuenta mientras espera (cuando una tarea en segundo plano o un subagente propio se detiene en el mismo límite) no la descarta.
  - Una sesión que detuviste con **Detener** nunca continúa sola, incluso si el error del límite llegó primero, hasta que le envíes un mensaje.
- **Cancelar** en el aviso detiene una continuación planificada.

### Continuar con otra cuenta en su lugar

Para Claude Code, Codex y Grok Build, [**Cambiar de cuenta en un límite**](/settings?s=accounts&find=Switch%20accounts%20at%20a%20limit) intenta primero usar otra cuenta compatible con uso disponible (consulta [Agentes, cuentas y modelos](/guide/agents-models#use-all-your-accounts-switch-at-a-limit)).

Si no hay una cuenta compatible disponible o el cambio de cuenta está desactivado, Claude Code y Codex pueden continuar con [**Usar crédito de API en un límite**](/settings?s=accounts&find=Use%20API%20credit%20at%20a%20limit), con cargo a una clave guardada para el mismo programa (consulta [Usar crédito de API cuando todas las cuentas están en su límite](/guide/agents-models#use-api-credit-when-every-account-is-at-its-limit)). La API de OpenAI se factura por separado de tu suscripción y tus créditos de ChatGPT.

## Usar un restablecimiento de límite

Algunos planes te dan restablecimientos de límite: créditos de restablecimiento de Codex y concesiones de restablecimiento de Claude (Grok Build no tiene). Usar uno borra ahora los límites de uso del plan en lugar de esperar a que se restablezcan.

Cada tarjeta los enumera bajo **Restablecimientos de límite**, con cuántos tienes. Cada restablecimiento muestra:

- su nombre (y cuántos usos le quedan);
- «Caduca en …» (en color de advertencia cuando falta menos de un día) o «No caduca»;
- notas como «Funciona cuando alcanzas un límite» o «Aún no se puede usar».

Un restablecimiento que otro límite retiene indica cuál, y cuándo se levanta: «Bloqueado mientras se agota tu límite semanal (utilizable en …)». Algunos restablecimientos de Claude borran solo parte de tu asignación, así que no se pueden usar mientras el límite semanal está agotado; se vuelven utilizables cuando este se restablece. Cuando no hay ninguno: «No hay restablecimientos de límite ahora», con cuándo llega el siguiente, si el plan lo indica.

La app revisa los restablecimientos de una cuenta de Claude cada diez minutos aproximadamente, ya que Anthropic rechaza las comprobaciones más frecuentes, y entre una revisión y otra muestra la última lista leída, incluso después de reiniciar la app. Por eso un restablecimiento puede tardar unos minutos en aparecer como utilizable. Uno que uses sale de la lista al instante.

1. Haz clic en **Usar** junto a un restablecimiento, o en **Usar un restablecimiento** en un aviso de límite (toma el primer restablecimiento de la lista que funcione ahora).
2. Lee la confirmación. Indica qué restablecimiento usa, cuándo caduca y cuántos quedarán. Si no estás en un límite, te lo advierte («Ahora mismo no estás en un límite»).
3. Haz clic en **Usar restablecimiento**.

![La pregunta antes de usar un restablecimiento: ¿Usar un restablecimiento de límite de Claude Code?, qué restablecimiento usa, cuándo caduca y cuántos quedarán](images/usage-reset.webp)

La app dice cómo fue, por ejemplo «Los límites de uso de Codex se han restablecido.», «Claude no está en un límite de uso ahora mismo, así que no se restableció nada.», «Los restablecimientos se están enfriando. Inténtalo de nuevo más tarde.» o «Ese restablecimiento ya se usó.» Cuando funciona, una sesión que espera el límite continúa de inmediato.

Los restablecimientos de Claude requieren Claude Code con sesión iniciada con una suscripción de Claude (no facturación por API).

## Ver lo que hicieron los agentes a lo largo del tiempo

La pestaña **Actividad** (`/stats`) cuenta lo que hicieron los agentes, a partir de las sesiones que la app conoce en esta computadora.

![La pestaña Actividad: los selectores de período y de agente, los recuadros con sus totales y el primer gráfico](images/usage-activity.webp)

### La parte superior de la página

- **Diario**, **Semanal**, **Mensual** o **Anual**: el período que cuentan los números, y una barra por día, semana, mes o año en los gráficos. La página recuerda tu elección.
- **Todos**, o un agente: **Claude**, **Codex**, **Custom** y cualquier otro agente que haya hecho algo aquí (Gemini CLI, OpenCode…).
- La etiqueta de un modelo, cuando elegiste un solo modelo en **Por modelo** más abajo: la página cuenta entonces solo ese modelo. Haz clic en la etiqueta (su **✕**) para ver todos los modelos de nuevo.
- La etiqueta de un proyecto, cuando muestras un solo proyecto (con **Mostrar solo este proyecto** en **Por proyecto** más abajo, o **Verlo en Actividad** en la página de un proyecto): la página cuenta entonces solo las sesiones de ese proyecto. Haz clic en la etiqueta (su **✕**) para ver todos los proyectos de nuevo.
- **Gráficos** o **Tabla**.

La línea junto a ellos indica el rango que cubren los gráficos y la tabla (los últimos 30 días, las últimas 26 semanas, los últimos 12 meses o desde que empieza tu historial, o todos los años) y tu zona horaria. Los días, las semanas y los meses siguen tu zona horaria, y una semana empieza el lunes.

### Los recuadros

Debajo está el período hasta ahora, **Hoy**, **Esta semana**, **Este mes** o **Este año**, con sus fechas. Los recuadros muestran sus totales:

- **Tiempo de agentes**: las horas que trabajaron los agentes en el período, desde el inicio de cada turno hasta su último paso. Los agentes que trabajan al mismo tiempo se suman, y los subagentes de Hydor de una sesión cuentan con ella.
- **Trabajo por prompt**: el tiempo de agente por cada mensaje que escribiste, con el número de mensajes escritos debajo. La tarea de una ejecución programada, la ejecución de una app, un mensaje de otra sesión, la respuesta de un subagente y los avisos propios de la app no son mensajes que escribiste, así que no entran en este conteo, pero el tiempo que los agentes dedicaron a ellos cuenta en **Tiempo de agentes**. El primer mensaje de una sesión que empezó un subagente, una app o una tarea programada también es de ellos.
- **Líneas añadidas** y **Líneas eliminadas**
- **Tokens de entrada** (lo que leyeron los modelos: nuevo y en caché) y **Tokens de salida** (lo que escribieron)
- **Velocidad de salida**: tokens por segundo, mientras se escribían las respuestas
- **Costo de API (est.)**: lo que costarían los mismos tokens a través de la API
- **Mensajes** (con el número de turnos), **Sesiones**, **Comandos** (con el número de llamadas a herramientas) y **Ediciones de archivos**

El **Tiempo de agentes** y los mensajes escritos cuentan desde el día en que la app los leyó por primera vez: las sesiones leídas antes de eso tienen sus mensajes, líneas y tokens, pero no tiempo de agente, y una línea breve bajo los recuadros indica desde cuándo cuenta. No se calcula nada para los días anteriores.

La pequeña flecha de un recuadro compara con el período anterior, hasta el mismo punto: un miércoles a las 15:00, esta semana con la semana pasada desde el lunes hasta el miércoles a las 15:00; hoy con ayer hasta la misma hora. La línea junto al nombre del período lo indica («en comparación con la semana pasada hasta el mismo día y hora»). Es neutral: más no es mejor ni peor.

### Pull requests

Cuando la app conoce pull requests (las que abriste desde una sesión, en **Control de código fuente**), una fila de **Pull requests** sigue a los recuadros para el mismo período: los recuadros **Pull requests abiertos** y **Pull requests fusionados**, la **Tasa de fusión** (la proporción de las cerradas en el período que se fusionaron) y el **Tiempo mediano hasta la fusión** (desde que se abrió hasta que se fusionó, para las fusionadas en el período). Cada una tiene la flecha del período anterior. La fila se omite cuando la app no conoce ninguna. Usa las fechas que da el host (apertura, combinación, cierre), que la app conserva desde que lee por primera vez cada pull request; una más antigua recibe sus fechas la próxima vez que la app la revisa. El agente, el modelo y el proyecto que elijas también se aplican a ella.

### Gráficos y tabla

**Gráficos** muestra las líneas cambiadas (las añadidas hacia arriba, las eliminadas hacia abajo), **Tiempo de agentes**, **Trabajo por prompt**, los tokens de entrada (nuevos y en caché), los tokens de salida, la velocidad de salida, y pequeños gráficos de mensajes, sesiones, comandos y ediciones de archivos, con una barra por día, semana, mes o año a lo largo del rango; la última barra es el período hasta ahora. **Tabla** muestra los mismos números por período, del más reciente al más antiguo, con el total de todo el rango.

### Por agente, por proyecto, por modelo

Más abajo, en ambas vistas, de nuevo el período hasta ahora, tal como lo cuentan los recuadros:

- **Por agente**: cada agente por su nombre (Claude Code, Codex, Custom, Gemini CLI y los demás que hicieron algo), con sesiones, mensajes, tiempo de agente, líneas, entrada y salida.
- **Por proyecto**: las sesiones de cada proyecto, el tiempo de agente, las líneas, la entrada, la salida y el costo de API, primero el más costoso, y **Fuera de un proyecto** al final, para las sesiones que no están en ninguno.
  - Una sesión cuenta para el proyecto en el que está, y un subagente para el de su líder.
  - Haz clic en un proyecto para ver sus modelos debajo, cada uno con sus sesiones, entrada, salida y costo de API. **Mostrar solo este proyecto** debajo de ellos hace que toda la página cuente solo ese proyecto (**Mostrar solo estas sesiones** para las sesiones que no están en ningún proyecto).
  - Con más de doce proyectos, **Mostrar todo** muestra el resto.
- **Por modelo**: las sesiones, los mensajes, la entrada, la entrada en caché, la salida y el costo de API de cada modelo.
  - Incluye los modelos de Custom (OpenRouter, Ollama, vLLM…) tanto como los de Claude y Codex, y los de Grok Build y Antigravity CLI, que indican lo que usó cada turno al terminar.
  - Haz clic en un modelo para ver toda la página solo para él.
  - Salvo en los modelos de OpenRouter, junto a cada modelo sin precio conocido verás **establecer un precio**. Pasa el cursor sobre un modelo para ver su precio por millón de tokens y de dónde viene («tu precio» o «tabla de precios pública»).

En un teléfono los recuadros se colocan de dos en dos por fila, y se omiten algunas columnas de la tabla.

### Hoy en la página de inicio

La página de inicio resume el día de hoy en una línea debajo de las sesiones recientes cuando los agentes ya hicieron algo hoy: «Hoy · 7 sesiones · 12 ediciones de archivos · $0,84», omitiendo la parte que sea cero. El dinero es el **Costo de API (est.)** del día: con un plan (Claude Code, Codex) pagas en cambio la cuota de tu plan, como dice su texto al pasar el cursor.

Pasa el cursor sobre la línea para ver las líneas añadidas y eliminadas, los tokens de entrada y de salida, y los mensajes; haz clic en ella para abrir Actividad.

## Cómo se estiman los costos

Claude y ChatGPT cobran una cuota fija por la suscripción. Para ver cuánto costaría el mismo trabajo a través de la API, despliega **Tarifas de los modelos** debajo del gráfico. Verás las tarifas de **Entrada**, **En caché** y **Salida** de cada modelo en dólares estadounidenses por millón de tokens y el número de tokens de cada tipo durante todo el período.

La misma estimación aparece en varios lugares:

- en la línea de cada turno terminado de una sesión («≈ $0,12», con sus partes bajo **Tiempo y costo**);
- en la línea **Hoy** de la página de inicio (con un plan, ambas lo indican cuando pasas el cursor);
- en cada proyecto: en su tarjeta de la página Proyectos, por sus últimas cuatro semanas, y en la tarjeta **Uso** de su Resumen (consulta [Resumen](/guide/projects#overview)).

Cómo se calculan los precios:

- Los precios vienen de una tabla de precios pública (la de LiteLLM), que la app descarga como máximo una vez al día y conserva para cuando no hay conexión.
- Los precios que fijas tú tienen prioridad sobre la tabla.
- Los tokens de cada sesión se valoran según su modelo; una sesión que cambió de modelo se valora según el último que usó.
- La entrada en caché (texto que el modelo leyó antes, servido desde su caché) se valora al precio de caché, o al precio de entrada cuando no hay ninguno.
- Los tokens de los modelos sin precio conocido se incluyen en el recuento. Una raya en la columna del costo indica que no hay una estimación disponible. Un asterisco indica una estimación parcial. Debajo del gráfico verás cuántos tokens se excluyeron del cálculo del costo. Si el precio conocido es cero, el uso se considera gratuito.

Los modelos de OpenRouter usan precios obtenidos automáticamente de OpenRouter, incluidos los precios de entrada en caché. No necesitas escribirlos. Si OpenRouter no tiene un precio disponible, **Por modelo** muestra un guion en lugar de pedirte que lo establezcas.

Los límites de gasto usan los mismos precios, pero toman la cifra propia de un agente cuando la informa: el costo de Claude Code, o lo que OpenRouter dice que costó cada llamada de Custom. Un modelo en esta computadora no cuesta nada ahí.

## Establecer tu propio precio para un modelo

1. En **Uso**, despliega **Tarifas de los modelos** debajo del gráfico y pulsa **Precios de los modelos** encima de la tabla. También puedes abrir **Actividad** y pulsar **Precios de los modelos** en la parte superior de **Por modelo** o **establecer un precio** junto al modelo.
2. Si abres **Precios de los modelos** desde **Uso**, verás los modelos de los últimos 30 días. Desde **Actividad** verás los de la vista actual. En ambos casos se incluyen los modelos para los que ya definiste precios. Los precios se expresan en dólares estadounidenses por millón de tokens. Deja toda la fila vacía para usar el precio público si está disponible.
3. Completa **Entrada** y **Salida**. Si dejas **En caché** en blanco, se aplicará el precio de entrada a los tokens en caché.
4. Para valorar un modelo que no aparece en la lista, escribe su ID en **Otro ID de modelo** y haz clic en **Añadir**.
5. Haz clic en **Guardar precios**.

![El cuadro de diálogo Precios de los modelos: un modelo con sus precios de Entrada, En caché y Salida en dólares por millón de tokens, Otro ID de modelo y Guardar precios](images/usage-prices.webp)

El icono de papelera de una fila (**Usar el precio de la tabla**) borra tu precio para ese modelo. Para contar un modelo en esta computadora como gratuito, ponle 0 de entrada y de salida.

## Cada sesión se conserva

La app conserva cada sesión y sus números, haga lo que haga el programa propio del agente. Claude Code elimina sus conversaciones después de 30 días a menos que se le indique otra cosa, así que la app le dice que las conserve (en cada cuenta de Claude Code cuya configuración no indique cuánto tiempo).

La app también conserva su propio enlace a cada archivo de conversación de Claude Code y Codex: una conversación que el programa del agente (o cualquier persona) elimina vuelve, aparece en la lista y se puede abrir como antes. El enlace es el mismo archivo con un segundo nombre, así que no ocupa espacio extra en el disco.

Lo que se va es lo que nadie usa: las sesiones inactivas durante un año se eliminan, a menos que lo cambies en [Configuración → General → Eliminar sesiones inactivas](/settings?s=general&find=Delete%20inactive%20sessions) (consulta [Eliminar sesiones inactivas](/guide/app#delete-inactive-sessions)). Sus números siguen en Actividad.

Las conversaciones que Claude Code eliminó antes de esto, cuando la app no las conservaba, no pueden volver; el historial de Actividad empieza donde la app las contó por primera vez.

## Limitar lo que gasta una sesión

Un límite de gasto detiene una sesión cuando ha gastado una cantidad fijada a precios de API, sin importar con qué plan pagues. Los subagentes que inicia también cuentan.

- **Para una nueva sesión**: en la página de inicio, **Opciones** → **Límite de gasto**. Elige $1, $5, $10 o $25, o escribe una cantidad y haz clic en **Fijar**. **Sin tope** lo quita.
- **Para una sesión en ejecución**: el menú de la sesión (⋯) → **Configuración de la sesión** → **Límite de gasto**. El cuadro de diálogo muestra lo que ha gastado hasta ahora. Escribe un límite (desde $0,01) y haz clic en **Fijar el límite** o **Cambiar**; **Quitar el límite** lo elimina.

![El cuadro de diálogo Límite de gasto de una sesión: lo que ha gastado hasta ahora, el límite con atajos de $1,00 a $25,00 y los puntos de control de Preguntarme en](images/usage-cap.webp)

Mientras hay un límite fijado, una barra sobre el cuadro de mensajes muestra «$1,20 de $5,00», con **Cambiar**. Cuando se alcanza el límite, el agente se detiene justo después de la llamada al modelo que lo alcanzó, una nota bajo el turno dice «Detenida en el límite de gasto», y los mensajes nuevos esperan hasta que subas el límite (**Subir el límite…**) o lo quites. Consulta [Sesiones](/guide/sessions) para más información.

### Preguntarme en los puntos de control

Un límite que solo detiene al final es una herramienta tosca, así que una sesión con límite también te pregunta por el camino. El cuadro de diálogo **Límite de gasto** de la sesión tiene **Preguntarme en**: los puntos donde el turno hace una pausa y pregunta, por defecto al 50 % y al 80 % del límite.

- Haz clic en un punto para quitarlo, o añade el tuyo: una proporción («30 %») o una cantidad («$2,50»).
- Puedes tener hasta ocho, o ninguno si no quieres que te pregunten.
- **Guardar puntos de control** los conserva.

Cuando la sesión pasa un punto de control, hace una pausa (sus subagentes de Hydor en ejecución también) y una tarjeta nombra la sesión y dice «Gastado $3,00 de $5,00», con cuatro respuestas:

- **Seguir**: el agente continúa desde donde se detuvo.
- **Subir el límite a $10,00**: duplica el límite y luego continúa.
- **Cambiar a Estándar (…)**: pasa la sesión al siguiente [nivel](/guide/agents-models#tiers-a-model-for-each-kind-of-job) más económico y continúa. Se omite cuando no hay ninguno, o cuando el agente conserva su propio modelo.
- **Detener**: la sesión queda detenida, y los mensajes nuevos esperan hasta que subas el límite o lo quites.

```mermaid
flowchart TD
  A[La sesión pasa un punto de control] --> B[El turno hace una pausa y una tarjeta pregunta]
  B --> C[Seguir]
  B --> D[Subir el límite al doble]
  B --> E[Cambiar al siguiente nivel más económico]
  B --> F[Detener]
  C --> G[El agente continúa]
  D --> G
  E --> G
  F --> H[La sesión queda detenida hasta que subas o quites el límite]
```

Responde en la tarjeta de la conversación, en la [Bandeja de entrada](/guide/inbox), en los botones de la notificación, o en una app de chat que hayas vinculado (Telegram, Discord y Slack muestran los cuatro botones; la notificación push de un teléfono muestra **Seguir** y **Detener**, y el resto espera en la app). Un mensaje que envías a la sesión en su lugar cuenta como **Seguir**, y la tarjeta desaparece.

Cada punto de control pregunta una sola vez. Si un salto pasa dos puntos de control, recibes una sola tarjeta. Si más tarde cambias el límite o los puntos de control, los que ya quedaron por detrás de lo gastado no vuelven a preguntar. La barra sobre el cuadro de mensajes muestra los puntos de control como marcas, y «En pausa: preguntando» mientras espera una tarjeta.

Las sesiones que se ejecutan solas (subagentes de Hydor, tareas programadas, apps) no tienen puntos de control a menos que los fijes, porque no habría nadie para responder; se detienen en el propio límite, como antes.

### Una parte de la ventana de tu plan

Con un plan (Claude, ChatGPT, Grok o Google) un punto de control también puede ser una parte de la ventana de uso del plan: escribe «w30» y la sesión pregunta una vez que haya usado el 30 % de, por ejemplo, tu ventana de 5 horas.

- El cuadro de diálogo indica cuánto de ella ha usado esta sesión, y en cuánto está la ventana completa.
- Hydor cuenta el aumento mientras la sesión trabaja, pero la ventana es un solo número para toda tu cuenta, así que otras sesiones que se ejecutan al mismo tiempo se suman a él.
- Cuando no se puede leer el uso del plan, el punto de control aparece como no medido y nunca pregunta.

## Presupuestos diarios y mensuales

Un presupuesto es un tope para todas tus sesiones: [Configuración → Uso → Presupuestos](/settings?s=usage) tiene un **Presupuesto diario** (vuelve a empezar a medianoche) y un **Presupuesto mensual** (vuelve a empezar el primero de cada mes), ambos en la zona horaria de tu computadora y a precios de la API, contando todas las sesiones y subagentes. Deja uno vacío para no tener presupuesto.

![Configuración → Uso → Presupuestos: el presupuesto diario y el mensual con lo gastado hasta ahora, los puntos de control y lo que ocurre al llegar al límite](images/usage-budgets.webp)

Cada presupuesto tiene:

- **Puntos de control** (**Puntos de control diarios**, **Puntos de control mensuales**): porcentajes o importes del presupuesto, por defecto 50 % y 80 %. Un punto de control pone una tarjeta en la [Bandeja de entrada](/guide/inbox) y envía una notificación; nunca detiene un turno que se esté ejecutando.
  - Las respuestas de la tarjeta son **Seguir**, **Subir el presupuesto de hoy a …** (solo para este periodo: se duplica), **Pasar las sesiones a modelos Rápido** (o el nivel que hayas elegido) y **Detener los turnos nuevos**.
- **Al llegar al límite diario** / **Al llegar al límite mensual**: qué ocurre cuando se agota el presupuesto.
  - **Detener los turnos nuevos**: los turnos que ya se están ejecutando terminan; los mensajes nuevos esperan hasta que acabe el periodo o hasta que subas el presupuesto.
  - **Preguntar**: una tarjeta en la Bandeja de entrada te pregunta qué hacer, y los mensajes nuevos esperan tu respuesta.
  - **Pasar a un modelo más barato**: cada sesión continúa, en su siguiente mensaje, en un nivel más barato. **Modelo más barato para el límite diario** (y **…límite mensual**) elige el nivel: Rápido por defecto.
- La página muestra lo que se ha gastado hasta ahora en el periodo y lo que queda.

**Seguir** deja que todas las sesiones continúen durante el resto del periodo. Cuando empieza un nuevo día o mes, el gasto se cuenta desde cero y el presupuesto vuelve a estar abierto. Cambiar el importe, los puntos de control o la acción de un presupuesto también lo vuelve a abrir para el periodo actual.

## La pestaña Arena

La pestaña **Arena** (`/arena`) muestra qué modelos ganan en tus propias tareas. En la página de inicio, **Opciones** → **Arena** envía tu prompt también a uno o dos modelos más; te quedas con la mejor respuesta.

La pestaña ordena los modelos por una puntuación (una puntuación Elo, que empieza en 1000) según los enfrentamientos que decidiste, con la frecuencia con que se conservó cada uno y su porcentaje de victorias, y enumera los enfrentamientos recientes, decididos o aún abiertos. Consulta [Investigación profunda, segundas opiniones y varios agentes](/guide/research).

## ¿Puedo restablecer los números?

Al borrar la selección de una hora o un día, se conservan todos los datos. No hay un botón para borrar toda la actividad. Si eliminas una sesión desde su menú con **Eliminar sesión**, sus cifras desaparecen de **Uso** y **Actividad**. Las sesiones eliminadas por inactividad conservan sus cifras. El proveedor restablece los límites de tus planes según su calendario. También puedes usar un [restablecimiento de límite](#use-a-limit-reset).

## Pregunta a un agente

- “¿Cómo encuentro mi cuenta de trabajo de Codex y veo cuántos tokens usé cada día?”
- “He cambiado de plan en Codex. ¿Cómo lo actualizo en Hydor?”
- "¿Cuánto me queda de mi plan de Grok esta semana?"
- "¿Cuánto me queda de mi plan de Antigravity CLI y cuándo se restablece?"
- "Activa que las sesiones se reanuden después de los límites de uso."
- "Continúa mi sesión 'Refactor auth' cuando se restablezca el límite de Codex."
- «¿Cubren mis créditos de ChatGPT una sesión de Codex que continúa con una clave de API de OpenAI?»
- “Cambié de Codex a Antigravity CLI. ¿Cuánto consumió hoy cada programa?”
- “¿Cuál de los últimos 7 días fue el más caro a precios de la API? Desglosa el costo por proyecto.”
- “Muéstrame los tokens de entrada en caché por modelo de los últimos 30 días y señala los modelos sin precio conocido.”
- "¿Cuánto habría costado el trabajo del mes pasado a precios de la API, por modelo?"
- "¿Cuánto costó cada uno de mis proyectos a precios de la API este mes y con qué modelos?"
- "¿Cómo va esta semana en comparación con la pasada hasta ahora?"
- "¿Cuántas horas trabajaron los agentes esta semana y cuánto trabajo consiguió cada uno de mis prompts?"
- "¿Qué proyecto consumió más tiempo de agente este mes?"
- "¿Cuántos pull requests se fusionaron este mes y cuánto tardaron?"
- "¿Por qué la línea Hoy de mi página de inicio muestra $3,10 si estoy en un plan?"
- "Cuenta mis modelos de Ollama como gratuitos en las estimaciones de costo."
- "¿Cuánto hizo Custom este mes y con qué modelos?"
- "Elimina las sesiones tras dos años de inactividad en lugar de uno."
- "Muestra mi uso y costos de OpenRouter sin tener que introducir precios de modelos."
- "Pon un límite de gasto de $5 a esta sesión y pregúntame al 30 %, 60 % y 90 %."
- "Pregúntame cuando esta sesión haya usado el 30 % de mi ventana de 5 horas de Claude."
- "Fija un presupuesto diario de $20 para todas mis sesiones y pásalas a Rápido cuando se agote."
- "Fija un presupuesto mensual de $300 que me pregunte al 50 % y al 80 %."
- "¿Cuánto del presupuesto de hoy he gastado?"
