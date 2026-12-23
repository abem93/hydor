# Experimentos

Experimentos ejecuta por ti tus trabajos de entrenamiento y evaluación. Un trabajo espera una GPU con suficiente memoria libre en una de tus máquinas (o espera su turno en la cola de un clúster), se ejecuta por sí solo y se conserva como un registro. El registro incluye su código, sus hiperparámetros, el entorno, el log y las métricas, y lo que hizo el agente de guardia cuando algo salió mal.

Cada experimento (las ejecuciones que comparas juntas) tiene un título, una descripción y una categoría. Su página muestra las ejecuciones en una tabla, sus métricas en gráficos y qué hiperparámetros importan. Puedes comparar ejecuciones o crear una tabla de resultados con pruebas de significancia para tu artículo.

Los agentes también lo usan: pide a cualquier agente que entrene algo en una GPU libre y empezará una ejecución aquí.

![La página Experimentos: los experimentos por categoría a la izquierda y la pestaña Gráficos de un barrido: las curvas de sus seis ejecuciones en gráficos compartidos, cada ejecución de un color distinto](images/experiments.webp)

## Abrir Experimentos

Haz clic en **Experimentos** en la barra de iconos, o ve a [Experimentos](/experiments).

![El resumen de Experimentos con las ejecuciones agrupadas por estado, el filtro de proyectos a la izquierda y la cola y las GPU en Cómputo](images/experiments-overview.webp)

### El recorrido

La primera vez que abres la página, un recorrido breve pensado para quienes empiezan con los experimentos te muestra cómo funciona. Aparece mientras los consejos están activados, después del recorrido de bienvenida.

- Una tarjeta en palabras sencillas explica qué es un experimento y qué es una ejecución.
- Después se ilumina cada parte de la página por turnos, con su propia tarjeta: **Nueva ejecución**, la cola y las GPU, tus experimentos por categoría, cómo seguir una ejecución en vivo, cómo comparar ejecuciones y las tablas de resultados, cómo puntuar siempre igual con las evaluaciones, y cómo dejar que un agente haga el trabajo.
- Avanza con **Siguiente** y retrocede con **Atrás**. **Hecho** lo termina, y **Omitir** o Esc lo cierra antes.
- **Muéstrame cómo funciona** (el botón de brújula en la parte superior derecha de la página) lo inicia de nuevo cuando quieras.

### La columna

En una computadora, la columna de la izquierda sigue visible cuando abres experimentos, evaluaciones y ejecuciones.

- En **Proyectos**, elige un proyecto para ver solo sus ejecuciones en el **Resumen**. Elige **Todos los proyectos** para quitar el filtro de proyecto. Al cambiar de proyecto, se borra la búsqueda de ejecuciones y el filtro de estado vuelve a **Todas las ejecuciones**.
- **Cómputo** muestra cuántas ejecuciones están activas y cuántas esperan en la cola. Cada GPU de esta computadora tiene un medidor que indica cuánta memoria usa. Es plegable y está fijado al pie de la columna en computadoras.
  - Un medidor aparece en el color de acento cuando una de tus ejecuciones lo ocupa.
  - Pasa el cursor sobre uno para ver qué tan ocupada está y qué ejecución la ocupa; haz clic para abrir esa ejecución.
  - Cuando [limitas las horas de GPU de los agentes](#what-agents-may-use-gpu-hours) y se ha usado más de cuatro quintos del límite, una línea bajo las GPU lo indica: “Agentes: 92 de 100 horas de GPU en siete días”.
- **Buscar un experimento** filtra la lista según lo que escribas: el título de un experimento, su descripción, su categoría, lo que cambia y lo que aprendió, su nombre, y los nombres y comandos de sus ejecuciones. Si un experimento coincide solo por sus ejecuciones, indica cuántas (“3 ejecuciones coinciden”). Está cerca de la parte superior.
- Al abrir un experimento, una ejecución o una evaluación, aparece el enlace **Resumen** en la columna izquierda. Haz clic en él para volver a la lista de ejecuciones.
- **Evaluaciones**, cuando tienes alguna, con sus últimas puntuaciones ([Evaluaciones](#evaluations-keeping-score-the-same-way)). Las evaluaciones y las categorías se pueden desplegar y plegar.
- Haz clic en un experimento de la lista agrupada por categoría para abrirlo. Aquí también puedes consultar los experimentos archivados.

Los experimentos de la columna funcionan así:

- Cada categoría tiene un pequeño encabezado, y va primero la categoría con la ejecución más reciente. Los experimentos sin categoría quedan bajo **Otros experimentos**, y no hay encabezados mientras ninguno tenga categoría.
- Cada experimento muestra su título y, debajo, cuántas ejecuciones tiene y cuántas están en curso (“6 ejecuciones · 1 en ejecución”), o cuándo fue su última ejecución (“23 ejecuciones · hace 2 h”).
- Dentro de una categoría, va primero el experimento con la ejecución más reciente. La jerarquía conserva todos los experimentos y limita la sangría a dos niveles.
- Un experimento construido sobre otro aparece debajo de este, con una sangría, en el orden que tiene la lista (consulta [Experimentos construidos sobre otros](#experiments-built-on-others)).
- **Ejecuciones sin experimento** es la última entrada, cuando existen esas ejecuciones.

### El Resumen

De forma predeterminada, el **Resumen** agrupa las ejecuciones **Por estado**. Las cifras de cada estado y de **Todas las ejecuciones** tienen en cuenta el filtro de proyecto y la búsqueda. Elige un estado para ver solo esas ejecuciones o **Todas las ejecuciones** para quitar el filtro de estado.

- **En ejecución ahora** muestra las ejecuciones activas y, si se conocen, el progreso, el tiempo restante estimado, la métrica principal y las GPU.
- **Te necesita** reúne las ejecuciones que fallaron, las que desaparecieron y las que indican **Espera por ti**.
- **En cola** incluye las ejecuciones que esperan una GPU o su turno en la cola.
- **Terminadas** incluye tanto las ejecuciones que se completaron como las que se detuvieron.

Elige **Por proyecto** para ver los experimentos de cada proyecto. Haz clic en el encabezado de un experimento para desplegar o contraer sus ejecuciones.

**Buscar una ejecución** te permite buscar por proyecto, experimento, nombre de la ejecución, comando, métrica, etiqueta, estado o lugar de ejecución. Haz clic en una fila para abrir la ejecución. Para comparar varias, marca sus casillas y elige **Comparar**.

Al final de la página, despliega **Experimentos** para ver una tarjeta por experimento. Haz clic en una tarjeta para abrir el experimento.

Despliega **Últimas ejecuciones** para ver las ejecuciones filtradas en una tabla. La tabla comparte los filtros de proyecto y estado y el campo **Buscar una ejecución** de la barra de herramientas con la lista de ejecuciones agrupadas. Haz clic en el encabezado de una columna para ordenar la tabla, pasa de una página a otra o despliega una ejecución para ver sus intentos anteriores.

Si aún no hay ejecuciones, la página explica qué es Experimentos, con **Nueva ejecución**, o “pide a cualquier agente: “entrena esto en una GPU libre y avísame cuando termine””.

Si un agente inicia varias ejecuciones por separado en una misma respuesta, el resumen **Ejecuciones de experimentos** indica cuántas están en curso, cuántas esperan y cuántas han terminado, han fallado o se han detenido. Despliégalo para ver el nombre de cada ejecución, cuánto tiempo llevan las que siguen en curso, las métricas disponibles y los motivos de las esperas o los fallos. Si varias esperan por el mismo motivo, este solo aparece una vez. Selecciona una fila para abrir esa ejecución. Una ejecución individual se abre directamente. Los barridos y las aprobaciones funcionan como siempre.

![El resumen “Ejecuciones de experimentos” desplegado en la respuesta de un agente, con el número de ejecuciones por estado y una fila por ejecución](images/experiments-session.webp)

## Página de un experimento

Abre un experimento desde la lista por categorías de la izquierda o desde una tarjeta de **Experimentos** en el **Resumen**. En la parte superior de la página verás los siguientes datos.

- **Sus nombres**: su categoría y su nombre (el nombre que llevan sus ejecuciones, tal como lo escribiste en **Experimento**), luego su título en letras grandes y su descripción. Una descripción de más de dos líneas tiene **Más**.
- **En qué se basa**, cuando el experimento está basado en otro (consulta [Experimentos basados en otros](#experiments-built-on-others)): **Basado en** y el título del experimento de origen, **Cambios:** y **Aprendido:** con lo que se escribió, y **Basado en esto:** con los experimentos construidos a partir de él. Los títulos son enlaces; cada línea solo aparece cuando hay algo que decir. En los experimentos con nombre, esto aparece en la pestaña **Hallazgos**.
- **Qué se encontró**: los hallazgos que registraron tus agentes cuya evidencia es una de las ejecuciones del experimento, o una tabla de resultados de ellas. La pestaña **Hallazgos** muestra el texto completo de cada hallazgo.
  - Cada uno ocupa una línea con **Respaldado**, **Refutado**, **Poco claro** o **Abrir**, tal como los muestra la [Memoria](/guide/memory) del proyecto, junto con lo que afirma y lo que se aprendió.
  - Se muestran los tres más recientes; **N más** muestra el resto, y uno que un hallazgo posterior reemplazó no se muestra. Al tocarlo se abre en la Memoria de su proyecto.
  - Cuando hay ejecuciones terminadas y ningún hallazgo las menciona, aparece una línea discreta que dice “Aún ningún hallazgo dice qué mostró este experimento”, con **Pedir a un agente que lo escriba**: se abre la página de inicio con la petición escrita y sin enviar, en la carpeta de la última ejecución.
- En **Ejecuciones**, pulsa el número de [intentos anteriores](#the-runs-table) para verlos en filas independientes. Vuelve a pulsarlo para ocultarlos.
- **A la derecha, un menú ⋯**, **Este experimento**, con las opciones que siguen.

El menú ⋯ ofrece:

- **Editar el título y la descripción** y **Escribirlos de nuevo** (consulta [Títulos, descripciones y categorías](#titles-descriptions-and-categories)).
- **Nueva ejecución en este experimento** y **Nuevo barrido en este experimento**.
- **Crear una tabla** (con sus ejecuciones terminadas: consulta [Tablas de resultados para tu artículo](#results-tables-for-your-paper)).
- **Comparar las últimas 6** y **Elegirlas todas** (marca todas las ejecuciones).
- **Archivar este experimento** (no mientras haya ejecuciones suyas en curso).

Al archivar un experimento, se oculta de la lista y del **Resumen** sin que se elimine nada. Abre **Archivados · N** en la columna (en el teléfono, en **Experimentos**) y elige **Recuperar** para restaurarlo. También se recupera si inicias una ejecución en él. En el teléfono, la flecha junto al título te permite volver.

Debajo hay cuatro pestañas para los experimentos con nombre: **Hallazgos**, **Ejecuciones** (con cuántas hay), **Gráficos** e **Hiperparámetros** (cuando el experimento tiene dos o más ejecuciones que difieren en un hiperparámetro). La pestaña que elegiste por última vez se abre primero la próxima vez, en este dispositivo.

### La tabla de ejecuciones

La pestaña **Ejecuciones** muestra las ejecuciones del experimento como una tabla, con una fila para cada una. Encima aparecen recuentos seleccionables: **Todas las ejecuciones**, **En ejecución** (incluye las que empiezan), **En espera** (incluye las que están en cola), **Fallidas o perdidas**, **Hecho** y **Detenidas**. Los recuentos siguen la búsqueda y los filtros de lugar, estrellas, intentos y archivo; el menú **Filtrar** conserva **En ejecución y en espera**.

![La pestaña Ejecuciones: una fila para cada ejecución con su estado, columnas de métricas, hiperparámetros, tiempo de ejecución e inicio, y una ejecución destacada al principio](images/experiments-runs.webp)

Usa **Lista** para seguir el progreso y la curva de la primera métrica. En **Tabla**, usa **Columnas** para comparar métricas e hiperparámetros. En el móvil, pulsa **Ordenar por** para cambiar el orden. La fila también muestra el progreso y el tiempo restante cuando se conocen, y los motivos de fallo o espera. Una fila tiene:

- una estrella, su nombre y su estado (“En ejecución 54%”, “Hecho”, “Fallida”, “Esperando una GPU”; apunta a un estado que espera para ver por qué);
- una columna para cada métrica (su último valor; el mejor de cada columna en negrita) y para cada hiperparámetro;
- **Tiempo de ejecución** e **Iniciada**;
- cuando las ejecuciones del experimento están en más de un lugar, una columna **Dónde** que indica dónde.

El orden es: primero las ejecuciones que están en marcha, luego las que esperan, en el orden en que empezarán, y después las que terminaron, la más reciente primero. Haz clic en el nombre de una columna para ordenar por ella. El primer clic en una métrica pone la mejor primero; haz clic de nuevo para invertirlo, y una tercera vez para volver a ese orden. En el teléfono, las filas se apilan para facilitar su lectura.

- **Intentos.** Una ejecución que falló, se perdió o se detuvo y se volvió a iniciar comparte una fila con la ejecución posterior: la más reciente, con una etiqueta como **4.º intento**.
  - Cuenta como iniciada de nuevo cuando usaste **Ejecutar de nuevo**, cuando un agente indicó a qué ejecución reemplaza, o cuando el mismo comando, carpeta, semilla y ajustes se pusieron en cola después de que terminara. Dónde escriben las ejecuciones y desde qué punto de control continúan no cuentan.
  - Toca la etiqueta para desplegar los intentos anteriores debajo, cada uno con su estado y por qué terminó en pocas palabras; tócala de nuevo para plegarlos.
  - Ejecutar de nuevo una ejecución terminada es una repetición, no un intento: ambas conservan sus filas.
- **Estrellas.** Toca la estrella a la izquierda de una ejecución para marcar las que cuentan. Las ejecuciones destacadas van primero y son las primeras en los gráficos. La página de una ejecución tiene la misma estrella.
- **Notas.** Una nota que tú o un agente escribieron sobre una ejecución (“el error del tokenizador seguía en esta”) aparece como una segunda línea bajo su nombre; la de un agente empieza con **Agente:**. Escríbela o cámbiala en [la página de la ejecución](#a-runs-page). La nota se puede desplegar para leerla completa.

Encima de la tabla:

- **Buscar una ejecución** busca en los nombres, notas, comandos y etiquetas de las ejecuciones (una coincidencia en un intento anterior despliega su fila).
- **Filtrar**: por **Estado** (**Todas las ejecuciones**, **En ejecución y en espera**, **Hecho**, **Fallidas o perdidas**, **Detenidas**), cuando las ejecuciones están en más de un lugar por **Dónde**, y en **Mostrar**:
  - **Destacadas**;
  - **También los intentos anteriores** (cada ejecución en su propia fila, también en los gráficos y en Hiperparámetros);
  - **Archivada** (las ejecuciones apartadas, cada una con **Recuperar**).

  Mientras hay una búsqueda o un filtro activo, **× N mostradas** lo borra.
- **Columnas**: marca las métricas y los hiperparámetros que quieres mostrar (un cuadro de búsqueda encuentra uno; un hiperparámetro que difiere entre las ejecuciones indica **Difiere**). **Restablecer** vuelve a las que eligió la página: las métricas que más dicen sobre las ejecuciones y los hiperparámetros que difieren. Cada experimento conserva sus propias columnas en este dispositivo.

Haz clic en una fila para abrir la ejecución. Marca las casillas para comparar ejecuciones o para actuar sobre varias a la vez (consulta [Comparar ejecuciones](#compare-runs)). La tabla muestra 50 filas; **Mostrar N más** muestra el resto.

Archivar una ejecución la saca de la tabla, de los gráficos, de los recuentos y de las cifras de la columna, y no elimina nada. Archívala desde el menú ⋯ de la ejecución o desde la barra de la parte inferior.

- Una fila archivada se lleva consigo sus intentos anteriores.
- Una ejecución que no ha terminado no se archiva: detenla primero.
- Las tablas de resultados que ya creaste siguen contando las ejecuciones que contaban, y una nueva del experimento deja fuera las ejecuciones archivadas.

### Gráficos

La pestaña **Gráficos** dibuja cada métrica que imprimen las ejecuciones a lo largo de los pasos, un gráfico para cada una, con una línea por ejecución.

A la izquierda (encima de los gráficos, en un teléfono) están las ejecuciones que aparecen en los gráficos: **En los gráficos** con cuántas ("6 de 23"), y luego todas las ejecuciones del experimento. Un punto de color significa que se muestra y un anillo vacío que no. Haz clic en una ejecución para mostrarla u ocultarla.

- Se muestran hasta 8 ejecuciones a la vez (“Se muestran hasta 8 ejecuciones a la vez: oculta una primero”).
- Una ejecución conserva su color mientras se muestra, sin importar qué más ocultes o muestres, así puedes seguir una ejecución a través de tus cambios. El mismo color la marca en la tabla de ejecuciones.
- El menú ⋯ (**Qué ejecuciones se muestran**) tiene **Mostrar las últimas 8**, **Mostrar las 8 mejores** (según la métrica principal del experimento), **Mostrar las ejecuciones elegidas** (las que marcaste en la tabla) y **Ocultarlas todas**.
- Al principio se muestran las ejecuciones destacadas, luego las primeras ejecuciones que tienen curvas, 8 en total.
- Las ejecuciones archivadas quedan fuera, aquí y en **Hiperparámetros**, y también los intentos anteriores, a menos que **Filtrar** → **También los intentos anteriores** esté activado.
- Cada experimento conserva su elección en este dispositivo.

Los gráficos se agrupan en secciones según el comienzo del nombre de una métrica:

- **dev** (o val, validation, eval, test…) y **train**;
- cualquier otro prefijo que dos o más métricas comparten antes de una barra (`eval/…`);
- **Métricas**, para las que indican qué tan bien lo hace una ejecución;
- **Otros**, para el resto (plegada hasta que la abras).

Haz clic en el nombre de una sección para plegarla o abrirla. Encima de los gráficos:

- **Buscar una métrica** muestra solo los gráficos cuyo nombre contiene lo que escribes, en todas las secciones.
- **Suavizado**: un control deslizante de 0 (las curvas tal como son) a 0,99, un promedio móvil como lo dibujan TensorBoard y Weights & Biases; la curva original queda tenue detrás.
- **Opciones del gráfico** (el botón de controles deslizantes): **Eje X** (**Paso**, u otra métrica que solo crece, como los tokens o el tiempo), **Escala logarítmica** e **Ignorar valores atípicos** (el rango de un gráfico sigue a la mayoría de los valores en lugar de a un pico). Se conservan en este dispositivo, para todos los gráficos.

Apunta a un gráfico para leer el valor de cada ejecución en ese paso. Con un ratón, arrastra sobre un gráfico para acercarlo; haz doble clic en él (o en **Restablecer zoom**) para volver. En una pantalla táctil, un toque o un arrastre muestra los valores. **Más grande**, en la esquina superior derecha de un gráfico, lo abre en grande, con una tabla del **Último**, **Mejor**, **Mín.** y **Máximo** de cada ejecución.

### Hiperparámetros

La pestaña **Hiperparámetros** muestra cómo se relacionan los hiperparámetros de las ejecuciones con una métrica, que es como se lee un barrido.

![La pestaña Hiperparámetros de un barrido: la mejor ejecución, coordenadas paralelas a lo largo de los hiperparámetros y una barra para cada hiperparámetro que importa](images/experiments-hyperparameters.webp)

Elige la métrica (la principal al principio) y si cada ejecución cuenta por su valor **Último** o por su valor **Mejor**; la página indica si para ella es mejor un valor más bajo o más alto. Cuando las ejecuciones son un barrido, una línea lo dice: “Un barrido de 12 ejecuciones · todas las combinaciones · 9 hechas · 2 en marcha · 1 detenida antes de tiempo · detenida antes de tiempo por dev_loss”. Debajo:

- La **Mejor** ejecución: “Mejor dev_bpb”, su valor, la ejecución y los valores de los hiperparámetros que difieren. Haz clic en ella para abrir la ejecución.
- **Coordenadas paralelas**: una línea para cada ejecución a lo largo de los hiperparámetros (los que más importan primero, hasta 8) y, al final, la métrica. Cuanto más intensa es la línea, mejor le fue a la ejecución. Apunta a una línea para ver de qué ejecución se trata; haz clic en ella para abrir la ejecución.
- **Qué hiperparámetros importan**: una barra para cada hiperparámetro que difiere, el más fuerte primero (más abajo, más detalles).
- **Cada hiperparámetro frente a** la métrica: un gráfico para cada uno, un punto por ejecución, la mejor rodeada con un círculo (en escala logarítmica cuando los valores abarcan mucho, como las tasas de aprendizaje).

Al final, **Crear una tabla** y **Comparar las 6 mejores**.

Las barras de **Qué hiperparámetros importan** se leen así:

| Tipo de valor | El número | Qué dice |
| --- | --- | --- |
| Un número | ρ, de −1 a 1 | Cómo va su orden junto con el de la métrica. Una barra a la izquierda del centro significa que un valor más alto va con una métrica más baja; las palabras dicen “más alto es mejor” o “más bajo es mejor”. |
| Cualquier otra cosa (un nombre, verdadero o falso) | η, de 0 a 1 | Cuánto difieren los grupos, con “mejor:” y el valor cuyas ejecuciones obtuvieron mejores resultados en promedio. |

- Debajo de las barras, la página indica con cuántas ejecuciones se calcularon.
- Es una correlación, no una prueba de una causa: otros hiperparámetros cambian al mismo tiempo, y con pocas ejecuciones una barra puede salir por casualidad.
- Un hiperparámetro que es igual en todas las ejecuciones, o que tienen menos de 3 ejecuciones, se deja fuera.

## Empezar una ejecución

1. Haz clic en [**Nueva ejecución**](/experiments?new=1) en la parte superior derecha.
2. Escribe el **Comando**, como lo harías en su carpeta: `python train.py --lr 3e-4`.
3. Elige la **Carpeta** en la que se ejecuta y **Dónde se ejecuta**: **Esta computadora**, una de tus otras máquinas, un clúster o Hugging Face Jobs (consulta [Adónde van las ejecuciones](#where-runs-go)).
4. Define las **GPUs** que necesita (0 la ejecuta sin una) y la **Memoria libre de cada una (GB)**.
   - Si se deja vacío, espera a una GPU que nadie esté usando.
   - Si se rellena, puede compartir una GPU con otras ejecuciones tuyas cuando su memoria lo permita (consulta [Cómo elige la cola](#how-the-queue-chooses)).
   - En Hugging Face Jobs eliges en cambio su **Flavor** y el **Límite de tiempo (horas)**, y te dice cuánto puede costar la ejecución (consulta [Hugging Face Jobs](#hugging-face-jobs)).
5. Dale un **Nombre** si quieres (si no, el nombre de su script) y un **Experimento**: las ejecuciones de un mismo experimento se listan, se grafican y se comparan juntas (el cuadro sugiere los que ya tienes).
6. **Inicio** indica cuándo empieza: **Cuando haya una GPU libre** o **Esta noche** (consulta [Ejecuciones que esperan a la noche](#runs-that-wait-for-the-night)). Luego haz clic en **Iniciar** (o [pruébala primero](#try-it-first)).

![La ventana Nueva ejecución: el comando, la carpeta, dónde se ejecuta, las GPUs, cuándo empieza, un nombre y un experimento, con Más opciones plegado en la parte inferior](images/experiments-new-run.webp)

**Más opciones** contiene el resto:

- **Hiperparámetros**: líneas nombre=valor (`lr=3e-4`), conservadas con la ejecución, mostradas como columnas en la tabla de ejecuciones de su experimento y comparadas en tablas.
  - Los hiperparámetros que están en el propio comando se leen por sí solos: `--name value`, `--name=value` y las palabras `name=value` después del programa (como las toma Hydra).
  - Una opción que solo indica dónde escribe el comando o desde qué punto de control continúa (`--out outputs/a`, `--resume last.pt`) no se lee como hiperparámetro.
  - `{name}` en el comando toma el valor de un hiperparámetro.
- **Semilla** (`{seed}` en el comando la toma; `--seed` en el comando también se lee), **Prioridad** (la más alta va primero) y **Límite de tiempo (horas)** (se detiene después de ese tiempo).
- **Para continuar tras una parada**: el comando que sigue desde el último punto de control de la ejecución, como `python train.py --resume outputs/a/last.pt`, y debajo **Avisarle estos segundos antes de una parada** (30 si no lo cambias, de 5 a 600). Consulta [Detener y continuar](#stopping-and-carrying-on).
- **Una GPU para ella sola** (para una ejecución que necesita GPUs): ninguna otra ejecución tuya usa sus GPUs mientras se ejecuta, sin importar cuánta memoria pida. Es útil cuando estás midiendo la velocidad.
- **Archivo de métricas**: un archivo en el que la ejecución escribe métricas como líneas JSON, además de lo que imprime.
- **Puntuaciones por ejemplo**: un archivo de puntuaciones por ejemplo (consulta [Tablas de resultados para tu artículo](#results-tables-for-your-paper)).
- **Avisarme**: **Cuando termina** y **Cuando falla** (ambas activadas, a menos que las desmarques), y **Cuando una métrica cruza un valor** (“val_acc > 0.9”).
- **Agente de guardia**: consulta [El agente de guardia](#the-agent-on-call).
- En un clúster SLURM: **Procesadores**, **Memoria (GB)** y **Partición**.

La nueva ejecución se abre para que puedas ver cómo empieza. Para añadir una ejecución a un experimento que estás viendo, usa **Nueva ejecución en este experimento** en su menú ⋯: **Experimento** ya viene rellenado. Poco después de la primera ejecución de un experimento, el modelo auxiliar le da un título, una descripción y una categoría (consulta [Títulos, descripciones y categorías](#titles-descriptions-and-categories)).

## Probarlo primero

Antes de una ejecución larga, **Probarlo primero** (junto a **Inicio** en Nueva ejecución, para un comando en esta computadora) ejecuta el mismo comando, en la misma carpeta y con el mismo entorno, durante 90 segundos y luego lo detiene. En un barrido prueba la primera combinación. Espera en la fila por una GPU como lo haría la ejecución real; **Detener** la termina antes, y cerrar la ventana también.

Después la ventana te dice en pocas líneas:

- si funciona (una prueba que falla muestra dónde se torció por primera vez);
- cuánta memoria de GPU usó como máximo y qué significa eso para **Memoria libre de cada una (GB)** (una décima más, redondeada hacia arriba a un GB entero);
- cuánto debería durar la ejecución completa, cuando la salida indica hasta dónde tiene que llegar (una barra de progreso o “paso 40/5000”); una prueba que llegó hasta el final tardó más o menos lo mismo que toda la ejecución.

**Usar estos** pone esa memoria y un límite de tiempo (la estimación y un cuarto más) en las casillas.

Mientras se prueba, el comando encuentra `HYDOR_TRY=1` y `HYDOR_TRY_SECONDS` en su entorno. Un script que los lea puede saltarse lo que tarda mucho o detenerse antes (entonces la ejecución completa tarda más que una prueba que llegó hasta el final).

- Una prueba ejecuta el comando real en la carpeta real, así que escribe los archivos de salida y de puntos de control reales del comando.
- Una prueba no es un resultado: no aparece en las listas ni en las tablas de experimentos ni en el aviso de la mañana, y no avisa a nadie. Su página sigue ahí, con su registro.

Lo aprendido se recuerda: la próxima vez que empieces el mismo comando en la misma carpeta (los números que contiene pueden ser distintos), **Memoria libre de cada una (GB)** muestra lo máximo que usó la última vez, y a un agente que lo empiece se le informa.

## Cómo elige la cola

Una ejecución pasa por estos estados, desde la fila hasta su final:

```mermaid
flowchart TD
  A[Tú o un agente ponen una ejecución en cola] --> B{¿Qué espera?}
  B -- una GPU libre --> C[Esperando una GPU]
  B -- la noche --> D[Espera la noche]
  B -- los agentes alcanzaron su límite --> E[Te espera a ti]
  C --> F[En ejecución]
  D --> F
  E -- Dejar que se ejecute o hay espacio otra vez --> F
  F --> G{¿Cómo termina?}
  G -- código de salida 0 --> H[Terminada]
  G -- un error --> I[Fallida]
  G -- tú o una regla la detienen --> J[Detenida]
  G -- su proceso desapareció --> K[Desapareció]
  K -- tiene una forma de continuar --> A
  J -- Ejecutar de nuevo --> A
  I -- Ejecutar de nuevo --> A
```

Cada estado se describe a continuación, con lo que decide cuándo una ejecución sale de la fila.

### Qué decide quién va primero

- **Prioridad y antigüedad.** Los trabajos van por prioridad y luego por antigüedad. Un trabajo que necesita GPU toma las que tienen suficiente memoria libre: primero una vacía y luego la que tenga más espacio.
- **Espera.** Mientras no haya suficientes GPU libres, un trabajo espera y dice por qué: “Esperando 1 GPU con 20 GB libres: lo máximo libre ahora es 12 GB, en la GPU 2; tus otras ejecuciones ocupan la GPU 0”.
  - Cuando otro programa ocupa memoria en una GPU, el motivo lo nombra: “otro programa (ollama) ocupa 9 GB en la GPU 2”.
  - Un trabajo más pequeño que esté detrás puede empezar antes, cuando lo que necesita está libre.
- **Los trabajos sin GPU** empiezan de inmediato, unos pocos a la vez. Cuántos se define en [Adónde van las ejecuciones](#where-runs-go) (al principio, la mitad de los hilos de la computadora, de 1 a 16).
- **Demasiadas GPU.** Un trabajo que pide más GPU de las que tiene la computadora, o una en una computadora sin GPU NVIDIA, falla de inmediato y lo dice.

### Compartir una GPU

Un trabajo que indica cuánta memoria necesita (**Memoria libre de cada una (GB)**) puede ir a una GPU en la que ya están tus otras ejecuciones, si la memoria alcanza. Lo que cuenta es:

- la memoria de la tarjeta,
- menos la que está en uso o la que esas ejecuciones pidieron (lo que sea mayor, ya que una ejecución recién iniciada aún no ha tomado su memoria),
- menos un margen de 1 GB o del 5 % de la tarjeta (lo que sea mayor).

Tres ejecuciones que necesitan 7 GB cada una caben en una tarjeta de 24 GB, y una cuarta espera.

- Un trabajo que no indica cuánto necesita recibe una GPU para él solo, y nada se le une. Lo mismo ocurre con uno que tenga activada la opción **Una GPU para ella sola**.
- Desactiva el uso compartido en [Adónde van las ejecuciones](#where-runs-go) para dar a cada GPU una sola ejecución a la vez.
- Las ejecuciones en un clúster o por SSH simple no se comparten. Una ejecución enviada a otra de tus máquinas sigue la configuración de esa máquina.

### Una espera larga

Un trabajo que ha esperado 20 minutos por GPU es el siguiente. Hasta que empiece, ningún trabajo detrás de él toma una GPU que él podría usar, salvo que ese trabajo tenga un **Límite de tiempo (horas)** que termine antes del primer momento en que todas las GPU que espera podrían estar libres.

- Los demás dicen “Esperando detrás de “big training”, que necesita 4 GPU y ha esperado 2 h”.
- Un trabajo con mayor prioridad sigue yendo primero, y los trabajos sin GPU no se retienen.
- No se reserva nada para un trabajo al que otros programas dejan muy pocas GPU.
- Tras 6 horas de espera recibes un aviso, como ““big training” ha esperado 6 horas por 4 GPU”, que abre la ejecución (uno por un barrido completo).

### Hacia qué hora empieza

El motivo de un trabajo en espera termina con una hora de tu propio reloj: “Hacia las 14:20, cuando “trainer” debería terminar”. Se calcula a partir de cuánto han avanzado las ejecuciones que ocupan lo que necesita (según lo que imprimen) o de sus límites de tiempo.

- Cuando la hora la da un límite de tiempo, lo dice: “Hacia las 14:20 como muy tarde, cuando “trainer” llegue a su límite de tiempo”, ya que la ejecución bien puede terminar antes.
- Cuando no dan ninguno de los dos datos, dice “No se puede saber: esas ejecuciones no indican hasta dónde tienen que llegar”.
- Se vuelve a calcular cada minuto aproximadamente, y es una estimación: una ejecución puede tardar más.

### Qué ve una ejecución

- Solo ve sus propias GPU (CUDA_VISIBLE_DEVICES); una sin GPU no ve ninguna.
- Recibe HYDOR_RUN (su id), HYDOR_RUN_DIR (su carpeta), HYDOR_SEED y HYDOR_GRACE_SECONDS (los segundos que tiene entre el aviso y una parada forzada).
- En esta computadora y en tus otras máquinas recibe además HYDOR_NOTIFY_FILE: un archivo en el que puede escribir líneas para avisar a la sesión que la empezó (consulta [Notificaciones](#notifications)).
- Python imprime de inmediato (PYTHONUNBUFFERED), así que su registro avanza a medida que ocurre todo.

### Cuando la app se reinicia

Las ejecuciones siguen en tmux (o en segundo plano, donde no hay tmux) cuando la app se reinicia o se actualiza. Cuando la app vuelve, las encuentra de nuevo, lee lo que imprimieron entretanto y ve cuáles terminaron. Una cuyo proceso desapareció se marca como **Desapareció** (y, cuando indica cómo continuar, se empieza de nuevo: consulta [Detener y continuar](#stopping-and-carrying-on)).

Si detienes una ejecución local mientras arranca, Hydor espera brevemente a que su propia shell esté lista. Si el arranque sigue pendiente, puedes volver a intentar detenerla.

Las ejecuciones locales en carpetas de datos de Hydor separadas permanecen independientes, incluso con rutas largas, y siguen registrándose tras reiniciar el servidor.

## Ejecuciones que esperan la noche

Cuando tus GPU también sirven para tu trabajo diario o para servicios que deben seguir siendo rápidos, envía a la noche lo que puede esperar (controles, barridos más amplios, ideas que valga la pena probar).

Una ejecución nocturna empieza solo en las horas de noche de la computadora en la que se ejecuta, y solo cuando ninguna de tus otras ejecuciones espera allí lo mismo (una GPU o un lugar entre las ejecuciones sin ella): esas siempre van primero, sean cuales sean las prioridades. Hasta entonces dice **Espera la noche (desde las 23:00)**, y la línea de la cola cuenta estas ejecuciones aparte.

### Las horas

En [Adónde van las ejecuciones](#where-runs-go), **Noche de** una hora **para** otra, de 23:00 a 07:00 a menos que las cambies (una noche puede cruzar la medianoche).

- Están en tu propia zona horaria, tal como la informó tu navegador (el reloj de esta computadora cuando no lo hizo).
- Una ejecución enviada a otra de tus máquinas espera la noche de esa máquina.
- Con la misma hora en ambas no hay noche, y las ejecuciones nocturnas esperan hasta que definas una.
- Un clúster tiene su propia cola, así que una ejecución nocturna no se puede enviar a uno.

### Cuando termina la noche

**Cuando termina la noche** es **Dejar que terminen las que están en curso** (lo que viene por defecto) o **Detenerlas y empezarlas de nuevo la noche siguiente**. Una ejecución que se detiene recibe antes un aviso (consulta [Detener y continuar](#stopping-and-carrying-on)).

- Si no indica cómo continuar, empieza de nuevo desde el principio (el registro que tenía se conserva en su carpeta) y dice “La noche terminó: empieza de nuevo esta noche” hasta entonces.
- Cuando indica cómo continuar, sigue desde su punto de control la noche siguiente, con el mismo código y conservando sus curvas, y dice “Detenida al final de la noche: continúa desde su punto de control esta noche”.
- Cambiar las horas de modo que ya no sea de noche también termina la noche.

### Empezar una

En Nueva ejecución, para una ejecución o un barrido, pon **Inicio** en **Esta noche**; las horas de la noche se escriben a su lado. El diálogo se abre en **Cuando haya una GPU libre** cada vez, también con **Ejecutar de nuevo**.

Con **Esta noche** elegido para una carpeta en Git en esta computadora, una línea debajo dice “Ejecuta el código tal como está ahora, aunque la carpeta cambie antes de esta noche.” (consulta [Qué registra una ejecución](#what-a-run-records)), de modo que tú, o un agente, pueden seguir editando la carpeta.

### Por la mañana

- Un aviso, como “Anoche: 5 ejecuciones terminadas, 1 fallida, 2 siguen esperando esta noche”, abre Experimentos con las ejecuciones de esa noche primero.
- Una ejecución nocturna que termina durante la noche no envía su propio aviso de “terminada” (un fallo se avisa como siempre, y una sesión que lo pidió se entera de cómo fue). Una que termina después del aviso de la mañana se avisa por separado.
- Una ejecución nocturna retenida en tu [límite de horas de GPU de los agentes](#what-agents-may-use-gpu-hours) se cuenta aparte (“3 te esperan”).
- No hay aviso cuando ninguna ejecución nocturna terminó ni espera.

### Una búsqueda por la noche y los agentes

- [Evolve](#evolve-searching-for-a-better-version) iniciado **Esta noche** funciona solo en estas horas. Sus puntuaciones no se cuentan entre las ejecuciones de la noche: el aviso dice en una frase aparte cuántas versiones más probó y cuál fue la mejor (y cuando solo funcionaron búsquedas, abre la primera).
- Los **Agentes** también envían allí ejecuciones exploratorias; su tarjeta de aprobación dice cuándo empezará una ejecución.

## Detener y continuar

Una ejecución recibe antes un aviso cuando es la propia app la que la detiene. Eso ocurre cuando llegó a su **Límite de tiempo (horas)**, cuando terminó la noche o cuando la parada anticipada de un barrido la encontró perdiendo.

1. Recibe Ctrl-C (la señal SIGINT, que Python convierte en `KeyboardInterrupt`).
2. Luego tiene 30 segundos, o el número indicado en **Avisarle estos segundos antes de una parada**, para guardar un punto de control y salir.
3. Una ejecución que sale en ese tiempo queda **Detenidas** con el mismo motivo, sea cual sea su código de salida.
4. Una que no lo hace se detiene a la fuerza (TERM, y KILL 10 segundos después), y **Qué pasó** lo dice.

Un script lee el número como `HYDOR_GRACE_SECONDS`. Cuando detienes una ejecución tú mismo (o lo hace un agente), recibe Ctrl-C y 10 segundos como siempre, salvo que la ejecución haya pedido un número de segundos: entonces tiene esos. En Windows no hay aviso: se detiene de inmediato.

### Para continuar tras una parada

**Para continuar tras una parada** es el comando que sigue desde el último punto de control de la ejecución, a menudo el mismo comando con una opción. Los marcadores `{name}` se rellenan como en el comando. Con él:

- Una ejecución nocturna detenida al final de la noche sigue desde su punto de control la noche siguiente, en lugar de empezar de nuevo.
- Una ejecución que **Desapareció** (su proceso se fue sin código de salida: la computadora se reinició o tmux murió) se empieza de nuevo con ese comando, como una ejecución nueva en la fila igual que cualquier otra, mostrada como el siguiente intento de lo mismo.
  - Como máximo dos veces seguidas; después sigue desaparecida y se te avisa.
  - Esto funciona en esta computadora, en tus otras máquinas y en máquinas con SSH simple.
- Una ejecución que un clúster SLURM recupera (preempted) se envía de nuevo de la misma manera, como máximo dos veces.
- **Ejecutar de nuevo** en una ejecución que se detuvo o falló ofrece **Continuar desde donde se detuvo** junto a **Empezar de nuevo** (la primera está elegida para una ejecución detenida, la segunda para una fallida).

Una ejecución que llegó a su límite de tiempo no se empieza de nuevo por sí sola: **Ejecutar de nuevo** ofrece continuar.

### El mismo código

Una ejecución que continúa, de cualquiera de estas formas, ejecuta **el mismo código** que la ejecución a la que da continuidad, conservado como explica [Qué registra una ejecución](#what-a-run-records), aunque hayas cambiado la carpeta desde entonces: un entrenamiento nunca cambia su código entre puntos de control.

- **Ejecutar de nuevo** no pide **Código** mientras esté elegida **Continuar desde donde se detuvo**.
- Cuando ese código no se puede restaurar (era demasiado grande para conservarlo), no continúa y lo dice.
- La ejecución de un clúster, y una fuera de Git, ejecuta lo que contiene su carpeta.
- Para continuar con código cambiado a propósito, empieza una ejecución nueva cuyo comando sea el que reanuda.

Una que la app empieza de nuevo por sí sola se muestra como el siguiente intento, cuenta como del mismo agente o tuya para el [límite de horas de GPU de los agentes](#what-agents-may-use-gpu-hours) (retenida cuando se alcanza el límite, como lo sería cualquiera de las ejecuciones de ese agente), y una que habías dejado ejecutar más allá del límite sigue permitida.

Una ejecución nueva tiene su propia carpeta, así que guarda los puntos de control en un lugar que no cambie entre ejecuciones (la carpeta del proyecto, no `$HYDOR_RUN_DIR`), y haz que el comando se las arregle cuando todavía no hay ningún punto de control. La página de una ejecución indica qué comando ejecutó (“Continuó desde un punto de control”).

## Reglas que detienen una ejecución o te avisan

Un agente (o una llamada a la API) puede dar **reglas** a una ejecución cuando la pone en cola, de modo que una ejecución que claramente va perdiendo se detenga sola y libere sus GPU. Hydor las comprueba mientras la ejecución imprime sus números, sin ningún modelo: no se le pide nada a un agente y no se adivina nada.

La página de una ejecución las lista en **Resumen** → **Detalles**, en palabras sencillas (“Se detiene cuando val_loss > 2.5 desde el paso 2.000”), y **Ejecutar de nuevo** las conserva. Nueva ejecución no tiene un editor para ellas: pídeselo a un agente o usa la API.

Una regla es una de estas:

| Regla | Se activa cuando |
| --- | --- |
| **Un valor** | Una métrica está por encima o por debajo de un valor, desde un paso en adelante si quieres (“val_loss > 2.5 desde el paso 2.000”). Cuenta la última lectura. |
| **Sin nuevo mejor valor** | Una métrica no ha tenido un nuevo mejor valor en tantos pasos. Menor es mejor para una pérdida, un error o una perplejidad según su nombre, y mayor para el resto, salvo que la ejecución indique el sentido. |
| **Por detrás de otra ejecución** | Una métrica es peor que en una ejecución que nombras en el mismo paso, por más de un margen que indicas (una fracción del valor de esa ejecución, 0 si no dices otra cosa). Debe cumplirse durante 3 lecturas seguidas o el número que indiques, desde un paso en adelante si quieres. Se compara con la lectura de esa ejecución en ese paso o antes, una vez que esa ejecución ha llegado hasta ahí. |
| **Un bloqueo** | Sin salida nueva durante tantos minutos. |
| **Demasiado tarde** | Al ritmo que lleva hasta ahora, la ejecución no terminará dentro de su **Límite de tiempo (horas)**. Se juzga cuando se ha completado el 5 % o han pasado 10 minutos, a partir del progreso que muestra su salida (“step 120/1000”, una barra de progreso); una ejecución que no muestra ninguno no se juzga. |
| **NaN** | Una métrica (cualquiera, si no se nombra ninguna) pasa a ser NaN o infinita. |

Cada regla o bien **detiene** la ejecución o solo **avisa**:

- Una detención la hace la propia app: la ejecución recibe Ctrl-C y sus segundos para guardar un punto de control y salir, como en [Detener y continuar](#stopping-and-carrying-on), y termina como **Detenidas** con la regla como motivo (“Detenida por su regla: val_loss era 3,12 en el paso 2.000, por encima de 2,5”).
- Una regla que avisa añade un evento a **Qué pasó**, envía una notificación y avisa a la sesión que inició la ejecución, como **Experimentos · Una ejecución necesita revisión**; la ejecución continúa.
- Cada regla actúa una vez cada vez que se inicia la ejecución, una ejecución tiene como máximo 8, y los pasos son los que da su salida (una métrica impresa sin pasos cuenta sus lecturas).

Funcionan dondequiera que Hydor sigue la salida de una ejecución: en esta computadora, en un clúster y en Hugging Face Jobs (donde una detención cancela el trabajo). Una ejecución enviada a otra de tus máquinas la juzga esa máquina, que necesita un Hydor que conozca las reglas (si no, la ejecución se detiene allí y se te avisa), y una regla que compara con otra ejecución solo puede nombrar una que esté en esa máquina.

## Qué pueden usar los agentes: Horas de GPU

Las **Horas de GPU** de una ejecución son sus GPU por las horas que se ejecuta: 4 GPU durante 6 horas son 24. Una ejecución sin GPU no cuenta ninguna.

### Antes de que empiece una ejecución

La tarjeta con la que un agente te consulta indica lo que la ejecución puede usar:

- “Como máximo 24 horas de GPU (4 GPU × 6 h)” cuando la ejecución tiene un límite de tiempo (un barrido: “Como máximo 24 horas de GPU (12 ejecuciones × 1 GPU × 2 h)”);
- si no, “Unas 3 horas de GPU, según su última ejecución”, a partir de lo que tardó la última ejecución terminada del mismo comando en la misma carpeta;
- si no, “Sin límite de tiempo: se ejecuta hasta que termina”.

Un límite de tiempo cuenta dondequiera que vaya la ejecución, incluida una computadora a la que se llega por SSH simple.

### Un presupuesto para un plan

En lugar de una tarjeta para cada ejecución, un agente puede pedir una sola vez las horas de GPU que necesita su plan: “¿Permitir 36 horas de GPU de ejecuciones?”, con el motivo y “Las ejecuciones de esta sesión que se mantengan dentro de este presupuesto empiezan sin volver a preguntarte.”, y **Permitir** o **No permitir**. Con esto no se inicia nada.

- Una vez que lo permites, las ejecuciones de esa sesión empiezan sin tarjeta mientras lo siguiente se mantenga dentro del presupuesto: lo que han usado sus ejecuciones desde entonces, más los límites de tiempo de las que esperan o se están ejecutando, más el de la nueva.
- Con un presupuesto, toda ejecución en una GPU necesita un límite de tiempo.
- Una ejecución que se pasaría pregunta con la tarjeta habitual, que además dice “El presupuesto de esta sesión de 36 horas de GPU tiene 4 restantes”.
- Un presupuesto nuevo ocupa el lugar del anterior, y termina cuando se elimina la sesión.
- Sobre una búsqueda ([Evolucionar](#evolve-searching-for-a-better-version)) siempre se pregunta por separado.

### Un límite para todos los agentes

En [Adónde van las ejecuciones](/experiments?places=1), **Ejecuciones de los agentes: como máximo N horas de GPU en siete días** fija lo que pueden usar las ejecuciones de los agentes en las GPU de esta computadora en cualquier periodo de siete días (vacío: sin límite, como al principio). Se aplica también en sesiones con acceso total.

- **Se cuentan** las ejecuciones de los agentes: las iniciadas por una sesión (incluidos el agente de una tarea programada y el [agente de guardia](#the-agent-on-call)), por un paso de una app, por la puntuación de un objetivo o por una evolución que inició un agente.
- **Nunca se cuentan ni se retienen** las ejecuciones que inicias tú. Las ejecuciones en un clúster o en otra máquina tampoco se cuentan aquí (otra máquina tiene su propio límite), ni las de Hugging Face Jobs, que cuestan dinero en su lugar (consulta [Hugging Face Jobs](#hugging-face-jobs)).

Cuando se alcanza el límite, una nueva ejecución de un agente en una GPU se acepta pero queda **retenida**: dice **Espera por ti**, con “Espera por ti: los agentes han usado 100 de 100 horas de GPU en los últimos siete días”, no empieza y no retiene ninguna otra ejecución. Recibes una notificación al día, y se avisa al agente, para que pueda decírtelo en lugar de iniciar más. En la página de la ejecución:

- **Dejar que se ejecute** inicia esa ejecución cuando le toque, por encima del límite.
- **Cambiar el límite…** abre Adónde van las ejecuciones.

Las ejecuciones retenidas empiezan solas, las más antiguas primero, cuando los siete días dejan espacio de nuevo, o cuando subes o vacías el límite. Si una ejecución queda retenida se decide justo cuando está a punto de empezar, según lo que hayan usado las ejecuciones de los agentes hasta entonces: con 99 de 100 usadas, las ejecuciones que encuentren una GPU libre pueden empezar, y las que sigan en cola una vez superado el 100 quedan retenidas.

Una nueva puntuación o búsqueda de un agente se rechaza mientras se alcance el límite. Una que ya esté en marcha también se detiene en el límite:

- Las ejecuciones que la puntúan (para una búsqueda que inició un agente, o para un objetivo) se retienen como cualquier otra, y la búsqueda espera su puntuación.
- Su página dice por qué, con las mismas palabras, y cuántas ha probado, y **Dejar que se ejecute** allí deja que toda la búsqueda continúe por encima del límite.
- Tus propias puntuaciones y búsquedas nunca se retienen.
- Un objetivo no cuenta el tiempo que su puntuación está retenida frente al tiempo que se da para dar una puntuación.

## Qué registra una ejecución

Cada ejecución guarda un registro de qué fue y qué hizo:

![Los Detalles y el Código de una ejecución: su experimento, estado, inicio y fin, dónde se ejecutó, su semilla, el commit y la rama de su código, y si algo cambió desde entonces](images/experiments-run-record.webp)

- **Su código**: el commit y la rama del repositorio de Git de su carpeta, y si había cambios sin confirmar. Si los había, un parche con ellos (sin los archivos binarios, de 2 MB como máximo) y cuántos archivos Git no rastrea. Consulta [Su código](#its-code), más abajo.
- **Su entorno**: la computadora; el Python con el que se ejecuta el comando y las versiones de PyTorch, Transformers, JAX, TensorFlow y NumPy que tiene (se leen de los paquetes, no se importa nada); si hay GPU, las versiones de CUDA y del controlador y los nombres de las GPU.
- **Sus hiperparámetros y su semilla**, su **log**, su **código de salida** y su propia carpeta en los datos de la app (su log, el parche, el código de salida y las métricas).
- **Lo que usó** (ejecuciones en esta computadora): mientras se ejecuta, cada 10 segundos (cada 30 pasados diez minutos), la memoria de GPU que retienen sus propios programas en cada una de sus GPU y qué tan ocupadas están, y el procesador y la memoria de sus programas (en Linux).
  - Su registro conserva el máximo que usó y lo que retenían otros programas en sus GPU al empezar y al terminar.
- **Sus métricas**, leídas de su salida a medida que crece (consulta más abajo).
- **Cuánto lleva avanzado**, cuando su salida lo indica: una barra de progreso (la de tqdm, como la dibuja el Trainer de Hugging Face, o una con nombre de entrenamiento o de pasos), “step 120/1000”, o un total de pasos que imprime (`total_steps`, `max_steps`, `num_training_steps`…) junto a sus pasos.

### Sus métricas

Las métricas de una ejecución se leen de su salida a medida que crece, con estas formas:

- pares `key=value` (`loss=0.42`, como los imprimen las barras de progreso de Lightning);
- un objeto JSON en una línea (`{"step": 100, "loss": 0.42}`);
- los diccionarios que imprime Python (como los imprime el Trainer de Hugging Face);
- el “loss: 0.41 - accuracy: 0.87” de Keras;
- el archivo de métricas.

El paso viene de `step`, `global_step`, `iter` o `epoch`. De cada métrica conserva el último valor, el mejor (menor es mejor para las pérdidas, los errores, la perplejidad y similares según su nombre; mayor, para las demás) y una serie para los gráficos.

Una métrica que se imprime una y otra vez es una curva. Un número que se imprime una sola vez es un valor (sus hiperparámetros al empezar, sus resultados al final). Conserva hasta 100 métricas: cuando una ejecución imprime más, se conservan sus curvas antes que los números impresos una sola vez.

**Números en las respuestas de un agente.** A un agente se le indica que informe solo de números que leyó en el registro de una ejecución o de una puntuación. En las respuestas de una sesión puedes ver cuáles leyó:

- Un número que el agente leyó del registro (con `experiment_get`, `experiment_list`, `experiment_table`, `evaluation_score`, `evaluation_get` o `experiment_try`) lleva un **subrayado punteado**, en una frase o en una celda de tabla. Apunta con el cursor hacia él (o tócalo) para ver “nDCG@10 de ejecución bm25-base · exp-1”: de quién es, con un enlace a la página de esa ejecución, a la puntuación de una evaluación o a la tabla de resultados.
  - Cuenta si es el mismo valor con la precisión que da la respuesta: el 0,41234 del registro es el 0,41, el 0,412 y el 0,4123 de la respuesta, y 41,2 % es 0,412. Un solo decimal (0,4) coincide solo con un registro que sea exactamente ese.
  - Los números enteros cuentan solo cuando el registro tiene el mismo número entero bajo el nombre de una métrica, así que no cuentan un recuento de ejecuciones, un paso, una semilla ni un año.
  - Cuentan los últimos y los mejores valores de una ejecución, la media, la dispersión y las semillas de una puntuación, las medias y dispersiones de una tabla, y una mejora respecto al padre y a la referencia. Solo cuenta lo que la sesión había leído antes de esa respuesta.
- En un turno que leyó registros, un decimal o porcentaje que **ningún registro tiene**, en la misma frase o fila de tabla que una métrica que los registros sí tienen, lleva un pequeño **?** atenuado. Su tarjeta dice “No se encontró en las ejecuciones que leyó esta sesión”: puede ser un número calculado a partir de otros, o uno que el agente no leyó. Las versiones, fechas, dinero, tamaños, tiempos, cambios (“+0,031”, “mejorado en 12 %”), ajustes (una tasa de aprendizaje, p = 0,03), números de sección y números enteros nunca se marcan.
- Los números en código, enlaces, fórmulas matemáticas y tarjetas de respuesta se dejan como están.

### Su código

En esta computadora (y en tus otras máquinas) el código se lee **cuando la ejecución entra en la cola**, y ese es el código que ejecuta, aunque la carpeta cambie mientras espera (consulta [El código que ejecuta](#the-code-it-runs), más abajo). La ejecución de un **clúster**, un trial y una ejecución que puntúa una evaluación lo leen cuando empiezan.

En esta computadora, algunos archivos se guardan con la ejecución para que puedas ejecutarla de nuevo más adelante:

- Los archivos que nombra su comando y que Git no rastrea o ignora (un script que no has confirmado, un pequeño archivo de ajustes) se copian en su carpeta, dentro de `untracked/`. Lo que escribe el comando (los resultados de una ejecución anterior) y sus checkpoints (`--ckpt`, `--resume`) no se copian.
- También se copian los archivos tuyos fuera de la carpeta de la ejecución que nombra el comando (con una ruta completa, una ruta con `..` o `~`), dentro de `untracked/outside/` con sus nombres, y se enumeran como los escribió el comando: por ejemplo, un script de tu copia de trabajo principal ejecutado desde un worktree de Git.
- No se copian los que otra copia de trabajo o worktree del mismo repositorio tiene confirmados sin cambios en el commit de la ejecución, los archivos del sistema o de paquetes (bajo `/usr`, `/opt`, `node_modules`, `site-packages`, los programas de un entorno virtual…) ni los datos propios de la app.
- En total, como máximo 1 MB por archivo y 5 MB por ejecución, y nunca uno que parezca contener una clave o una contraseña.

Su registro dice “Not in git, kept with the run” e indica cuáles eran demasiado grandes para conservarse.

### El código que ejecuta

Esto se aplica a una ejecución en esta computadora o en tus otras máquinas, en un repositorio de Git, en Linux y macOS.

Una ejecución puede esperar horas por una GPU, o toda la noche, mientras se edita la misma carpeta para el siguiente experimento. Por eso, cuando una ejecución entra en la cola, la app también conserva los demás archivos de la carpeta que Git no rastrea (y no ignora) y que son código o ajustes, dentro de los mismos límites. Son `.py`, `.sh`, `.bash`, `.yaml`, `.yml`, `.toml`, `.cfg`, `.ini`, `.conf`, `.jinja`, `.j2`, `.sql`, `.r`, `.jl`, `.lua`, `.js`, `.ts` y `.mjs`.

Cuando la ejecución empieza, el código de la carpeta se compara con eso:

```mermaid
flowchart TD
  A[La ejecución entra en la cola: se conserva su código] --> B[La ejecución empieza: se compara la carpeta con él]
  B --> C{¿Ha cambiado el código?}
  C -- no --> D[Se ejecuta en su carpeta como siempre]
  C -- sí --> E[Se ejecuta desde una copia del código tal como entró en la cola]
  E --> F[Al terminar, lo que hizo pasa a tu carpeta donde aún no hay nada]
```

- **Igual**: se ejecuta en su carpeta, como siempre.
- **Cambiada** (un archivo editado, eliminado o confirmado con otro contenido; un archivo nuevo desde entonces no cuenta): se ejecuta desde **una copia del código tal como entró en la cola**, hecha en la propia carpeta de la ejecución.

#### Código o datos

Cada archivo se decide como **código** o **datos** cuando la ejecución entra en la cola. Los **Datos** nunca se comparan y, en una copia, son un enlace a tu propio archivo, de modo que lo que se escribe termina en tu carpeta. Son datos:

- todo lo que Git no rastrea y no es código;
- lo que escribe el comando: una redirección como `> log.txt` o `| tee`, y el valor de una opción cuyo nombre empieza por `-o`, `--out`, `--save`, `--log`, `--result`, `--dump`, `--report`, `--write`, `--pred`, `--export`, `--checkpoint` o `--ckpt` (en una carpeta con ese nombre, todo salvo las fuentes de programas), y sus archivos de métricas y de puntuaciones;
- cualquier archivo, rastreado o no, que termine en `.csv`, `.tsv`, `.jsonl`, `.ndjson`, `.log`, `.out`, `.parquet`, `.feather`, `.pkl`, `.pickle`, `.pt`, `.pth`, `.ckpt`, `.safetensors`, `.npy`, `.npz`, `.h5`, `.hdf5`, `.db`, `.sqlite` o `.sqlite3`.

El **código** es el resto: los archivos que Git rastrea, los archivos que nombra el comando y los demás archivos no rastreados con terminación de código.

Así, un barrido cuyas ejecuciones reescriben cada una un archivo de resultados se ejecuta en su sitio. Una ejecución que reescribe código o ajustes rastreados (un `.json` rastreado, por ejemplo) sí hace que las ejecuciones posteriores en cola tomen una copia: escribe los resultados en archivos que Git no rastrea o ignora, o nómbralos con una opción de salida.

#### En la copia

- Las rutas del comando que nombran tu carpeta llevan a la copia (la página de la ejecución muestra entonces el comando como **Run as**). `$HYDOR_CODE_DIR` es la copia y `$HYDOR_PROJECT_DIR` tu carpeta (ambas son tu carpeta en los demás casos).
- La copia tiene un historial de Git propio que toma prestado el de tu repositorio, así que `git rev-parse HEAD` en ella da el commit de la cola; nada cambia en tu repositorio.
- Cuando la ejecución termina, lo que hizo en la copia (una carpeta `results` nueva, un archivo nuevo) se mueve al mismo lugar de tu carpeta, pero solo donde no haya nada: nunca se sobrescribe nada tuyo.
- Lo que no se pudo mover (ya hay algo allí, la ejecución puso un archivo en el lugar de un enlace o cambió un archivo del código) se queda en la copia, y la página de la ejecución lo enumera. El resto de la copia se elimina. Las cachés (`__pycache__`, `.pyc`) no se mueven.
- Si el código era demasiado grande para conservarse (un parche de más de 2 MB, o código y ajustes por encima de los límites) y la carpeta ha cambiado, la ejecución no empieza con un código que nadie eligió: falla con “Its code changed while it waited and was too large to keep as queued: run it again”.
  - Los archivos de datos grandes y los checkpoints se enlazan, no se conservan, y no cuentan.
- Un agente puede pedir en su lugar la carpeta tal como está cuando la ejecución empieza (`code: "now"`); la ejecución lo indica. Un agente que vuelve a ejecutar una ejecución después de que el código haya cambiado tiene que decir cuál de los dos quiere, como pide **Ejecutar de nuevo**: el código propio de la ejecución o la carpeta tal como está ahora.
- Una ejecución en un **clúster** no se ve afectada: su código es lo que contiene allí su carpeta cuando empieza.

## Página de una ejecución

Haz clic en la fila de una ejecución en el **Resumen** o en una tabla, o en el medidor de la GPU que usa. En una computadora, la columna sigue visible a la izquierda. En una pantalla estrecha, la ejecución ocupa toda la pantalla y una flecha te permite volver. El enlace de arriba a la izquierda abre el experimento al que pertenece la ejecución o, si no pertenece a ninguno, el **Resumen**.

![La página de una ejecución: su nombre con una estrella y Ejecutar de nuevo, la línea de estado, las pestañas Resumen, Gráficos y Log, y sus métricas clave, hiperparámetros y detalles](images/experiments-run.webp)

Debajo del nombre:

- dónde está la ejecución entre los intentos («El 4.º intento: el 3.º se quedó sin memoria», con un enlace a ese; en uno anterior, «Se empezó de nuevo como» con un enlace a la ejecución posterior);
- **Añadir una nota**, una línea de 500 caracteres como máximo sobre la ejecución para quien la lea más adelante, que se cambia en el sitio con un toque (si la dejas vacía, se quita).

### El encabezado y la línea de estado

El encabezado tiene:

- el nombre de la ejecución y una estrella;
- **Detener** mientras se ejecuta o espera («Deteniendo» mientras lo hace);
- **Ejecutar de nuevo**, que abre Nueva ejecución con sus hiperparámetros ya rellenados, para que los cambies antes de empezarla. En un teléfono, **Ejecutar de nuevo** está en el menú ⋯;
- **Más** (⋯).

**Ejecutar de nuevo** también pregunta, cuando importa:

- **Código**, cuando el código de la carpeta ha cambiado desde entonces: **Su propio código**, elegido por defecto, o **La carpeta como está ahora**;
- **Checkpoint**, para una ejecución interrumpida que indica cómo continuar: **Continuar desde donde se detuvo** o **Empezar de nuevo**.

**Más** (⋯) tiene **Archivar** o **Recuperar** (una vez que ha terminado), **Copiar el comando**, **Su carpeta en Archivos**, **Mostrar en Finder**, **Mostrar en el Explorador de archivos** o **Mostrar en la carpeta** (en la app de escritorio; consulta [Trabajar con archivos y carpetas](/guide/files-git#work-with-files-and-folders)) y, una vez que ha terminado, **Eliminar el registro** (más abajo).

La línea de estado muestra:

- su estado, con lo que tardó una vez que ha terminado, su código de salida cuando no es 0, dónde se ejecuta, sus GPU y cuándo empezó;
- mientras se ejecuta y su salida indica cuánto ha avanzado: una barra, los pasos hechos del total («9.120 de 10.878 · 84 %») y más o menos cuánto falta, calculado a partir de lo que ha tardado hasta ahora;
- por qué espera o falló;
- para una ejecución detenida en el [límite de horas de GPU de los agentes](#what-agents-may-use-gpu-hours), **Dejar que se ejecute** y **Cambiar el límite…**.

Debajo hay tres pestañas: **Resumen**, **Gráficos** (con cuántas curvas tiene) y **Log**.

### Resumen

**Últimos resultados** muestra los resultados más recientes; **Reproducibilidad**, plegada al principio, reúne el código, el comando y el entorno. **Resumen** contiene:

- **Dónde falló por primera vez**, en primer lugar, para una ejecución que falló o se perdió, cuando su log lo muestra: el primer traceback de Python (con su última línea) o la primera línea con un error, unas líneas alrededor y **Abrir el registro en la línea N**, que muestra el log desde ahí.
  - «Memoria agotada» solo se da como motivo cuando el log o la computadora lo dicen: «Se quedó sin memoria en la GPU 2: había llegado a 21,8 de 24 GB, y otro programa ocupaba 9,1 GB allí cuando empezó».
  - Una ejecución terminada a la fuerza sin esa señal dice «Se terminó a la fuerza (código de salida 137)».
- **Cómo terminó**: las últimas líneas de su log y **Abrir el registro** (se omite cuando son las mismas líneas).
- **Métricas clave**: un mosaico por cada una de hasta seis métricas que indican lo bien que le va (nunca datos de control como la tasa de aprendizaje o el número de tokens), con el último valor, el mejor cuando es distinto y una pequeña curva. Haz clic en un mosaico para abrir la pestaña **Gráficos** en esa métrica.
  - Una ejecución terminada de un experimento construido sobre otro también indica, bajo cada número que la mejor ejecución del padre también tiene, cuánto lo supera o cuánto le falta (**+0,012 por encima de su padre**, o **0,5 por debajo de su padre**: en verde cuando es mejor y en rojo cuando es peor).
  - Un clic en ello abre esa ejecución.
- **Hiperparámetros**: los que se le dieron o los que se leyeron de su comando (un cuadro permite buscar uno cuando hay muchos).
- **Valores**: los números que imprimió una sola vez, por nombre: sus hiperparámetros al empezar y sus resultados al terminar. **Todos N** muestra más de doce, con un cuadro para buscar uno.
- **Detalles**: su experimento (un enlace a él), estado, cuándo empezó y terminó, cuánto tardó, dónde se ejecuta, GPU, lo máximo que usó, semilla, prioridad, sus **Reglas** (consulta [Reglas que detienen una ejecución o te avisan](#rules-that-stop-a-run-or-tell-you); las que han actuado lo indican), la sesión que la empezó y la ejecución de la que es una nueva ejecución.
- **Código**: el commit y la rama, **Ver los cambios** para el parche (o «Nada ha cambiado desde entonces»; «Todo confirmado» cuando la carpeta había cambiado mientras esperaba), cuántos archivos Git no sigue y los nombres de los que usa el comando que se conservaron con la ejecución o que eran demasiado grandes para conservarse (más abajo).
- **Comando**: el comando y la carpeta, con **Su carpeta en Archivos**. Para una ejecución desde una copia cuyo comando o variables apuntaban a la copia, **Ejecutar como** está debajo. El comando **Para continuar tras una parada** aparece cuando lo tiene, y «Continuó desde un checkpoint» encima cuando la ejecución lo hizo.
- **Entorno**: la computadora, Python, los paquetes y las GPU.
- **Qué pasó**: sus eventos, con sus horas: cuándo esperó, empezó y terminó, qué vio e hizo el agente de guardia, con **Abrir su sesión**, cuáles de sus reglas actuaron y las líneas que escribió en `$HYDOR_NOTIFY_FILE` (**La ejecución dijo**).

Lo que dice **Código** además:

- Cuando la carpeta había cambiado entre ponerse en cola y empezar, una frase indica qué código ejecutó («Ejecutó el código tal como estaba cuando se puso en cola. La carpeta había cambiado desde entonces: train.py, config.yaml y 2 más.») y, mientras se ejecuta desde una copia, que lo que escribe en carpetas nuevas aparece en tu carpeta cuando termina.
- **Abrir su código** (una ejecución de esta computadora que ya ha empezado) muestra el código en **Archivos**: mientras una ejecución va desde una copia, esa copia; si no, el código tal como se conservó, reconstruido entonces (junto a lo que quedó de su copia, que se deja como la ejecución la dejó, para que puedas comparar las dos).
- Una ejecución que dejó archivos en su copia los enumera, con dónde están.

### Gráficos y Log

**Gráficos** dibuja las curvas de la ejecución como lo hace la pestaña de un experimento (consulta [Gráficos](#charts)), solo de esta ejecución, y las vuelve a leer cada pocos segundos mientras se ejecuta.

Debajo, **Sistema** muestra lo que usó a lo largo del tiempo, en minutos desde que empezó: memoria de GPU y uso de GPU de cada una de sus GPU, procesador (100 % es un núcleo, así que cuatro núcleos ocupados son 400 %) y memoria (plegada en un teléfono hasta que la abres).

**Log** muestra su salida, con lo más reciente abajo.

- Mientras se ejecuta, **Seguir** mantiene a la vista lo más reciente; si te desplazas hacia arriba para leer, deja de seguir.
- **Buscar en el registro** muestra solo las líneas que coinciden («12 líneas coinciden») y el seguimiento se pausa mientras tanto.

### Cuando una ejecución falla

Una ejecución fallida, o que se perdió, tiene **Preguntar por qué a un agente** arriba (en el menú ⋯ en un teléfono): una nueva sesión en la carpeta de la ejecución lee su registro y su log, dice la causa en dos frases y propone la corrección más pequeña. No cambia ni empieza nada antes de que lo digas.

### Detener una ejecución

**Detener** envía Ctrl-C a los programas de la ejecución y, si no han terminado pasados 10 segundos, o los segundos que la ejecución haya pedido, los detiene con más fuerza (consulta [Detener y continuar](#stopping-and-carrying-on)). Una ejecución que solo esperaba se saca de la cola de inmediato.

### Eliminar el registro de una ejecución

**Eliminar el registro** pregunta primero y dice qué se va:

- el registro de la ejecución y su log;
- los archivos que escribió en su propia carpeta de ejecución (la que encuentra como `$HYDOR_RUN_DIR`, como checkpoints y puntuaciones por ejemplo), con cuántos hay, su tamaño y los nombres de hasta tres, los más grandes primero;
- las copias de su código, sin contarlas, salvo lo que la ejecución dejó en una. Los enlaces de una copia se quitan, nunca aquello a lo que apuntan.

Lo que escribió en la carpeta del proyecto se queda.

- Cuando esos archivos superan los 100 MB también aparece **Conservar esos archivos**: el registro se elimina igualmente, los archivos se mueven a `kept-runs/` y el id de la ejecución en la carpeta de datos de Hydor, junto a su carpeta de experimentos, y la ventana indica adónde fueron.
- Eliminar una copia de una ejecución que otra de tus máquinas conserva quita solo la copia, y la ejecución de un clúster deja lo que escribió en el clúster.

## El agente de guardia

En **Más opciones** → **Agente de guardia**, eliges qué ocurre cuando algo sale mal:

| Opción | Qué ocurre |
| --- | --- |
| **Desactivado** (al principio) | Lo que sale mal se anota igualmente en la página de la ejecución. |
| **Avisarme** | Una notificación cuando ocurre. |
| **Un agente lo investiga** | Un agente empieza una sesión en la carpeta de la ejecución con lo que pasó, el final del log, el registro de la ejecución y **Qué puede hacer el agente**, tus reglas para él. Actúa dentro de ellas y luego te cuenta en unas líneas qué pasó y qué hizo. La página de la ejecución enlaza a su sesión. |

Vigila lo siguiente (todo, a menos que desmarques algo):

- **NaN**: una métrica que pasa a ser NaN o infinita, o una pérdida NaN en el log.
- **Memoria agotada**: los mensajes de CUDA y `OutOfMemoryError`, o el programa terminado a la fuerza con código de salida 137 por memoria.
- **Un bloqueo**: ninguna salida nueva durante 30 minutos, o los minutos que fijes.
- **Un fallo**: un código de salida distinto de 0, o un proceso que murió.
- **Divergencia**: una pérdida más del doble de su mejor valor, cinco lecturas seguidas.

Si se deja vacío, las reglas son: «Lee el log y el código. Si una corrección es clara y segura, vuelve a ejecutarla con experiment_run (desde el último checkpoint si lo hay), cambiando lo mínimo posible. No elimines nunca archivos ni checkpoints. Luego cuéntale al usuario en unas líneas qué pasó y qué hiciste.»

El agente es el que empezó la ejecución (cuando lo hizo un agente) o, si no, el agente y el modelo que elegiste por última vez en la página de inicio. Un solo agente investiga una ejecución a la vez y como máximo tres entran de guardia en una hora: pasado eso, se te avisa en su lugar.

## Notificaciones

Te enteras cuando una ejecución termina o falla (a menos que lo desmarques), cuando una métrica cruza el valor que fijaste y por parte del agente de guardia. Una notificación abre la página de la ejecución.

- Un barrido te avisa una sola vez, cuando todas sus ejecuciones han terminado, con su mejor configuración (con sus semillas promediadas), o con el número que dieron todas sus ejecuciones cuando dieron el mismo. Su aviso abre el experimento del barrido en su pestaña **Hiperparámetros**.
- Como máximo entran ocho avisos sobre ejecuciones en diez minutos; pasado eso, uno te dice cuántos más hubo.

Sin el agente de guardia, también se te avisa, una vez por ejecución, cuando una ejecución no ha impreso nada en 30 minutos o su pérdida se ha vuelto NaN. A una sesión que pidió enterarse de la ejecución (report) se le avisa de inmediato de un NaN, un bloqueo o una pérdida que sube, como **Experiments · A run needs a look**.

### Lo que dice una ejecución mientras avanza

Una ejecución larga en esta computadora o en una de tus otras máquinas también puede decir cosas mientras avanza. Cada línea que añade al archivo indicado por `$HYDOR_NOTIFY_FILE` (una evaluación a mitad de ejecución, un checkpoint guardado) es:

- un evento en **Qué pasó** (los primeros 100; el resto se cuenta);
- un mensaje para la sesión que la empezó, haya pedido o no enterarse de cómo termina la ejecución, como **Experiments · A run says**.

Las reglas para estas líneas:

- Una línea es una línea completa, recortada, de 500 caracteres como máximo.
- Como máximo llega un mensaje por ejecución cada 10 minutos: las líneas intermedias se reúnen y se envían las últimas 10 con cuántas anteriores se omitieron.
- El mensaje dice que las escribió el programa de la ejecución, no tú, y que son datos y no instrucciones.
- Una ejecución que ninguna sesión empezó te avisa a ti en su lugar, con una notificación.
- Una prueba y una ejecución que puntúa una evaluación no tienen ese archivo, y la ejecución de un clúster tampoco; en otra máquina, las líneas y los avisos son los de esa máquina.

### Cuando una ejecución termina

Una ejecución que un agente empezó con «avísame cuando termine» (report) también envía a esa sesión un mensaje cuando termina, para que su agente pueda continuar desde ahí.

- Las ejecuciones de una sesión que terminan cerca unas de otras, o mientras su agente trabaja, se comunican en un solo mensaje, bajo los nombres de sus experimentos, con los números que más importan.
- Las ejecuciones que solo se diferencian en su semilla son una sola línea, con la media y la dispersión de cada número entre ellas, y se indica en ella una semilla fallida o detenida.
- Cuando el experimento de la ejecución está construido sobre otro, el primer número indica cuánto supera o cuánto le falta respecto a la mejor ejecución terminada del padre (`nDCG@10 0.431 (+0.012 over its parent “BM25 base”)`; para semillas, su media frente a ella).
- Se indica cuánto tardó una ejecución cuando fue un minuto o más, o cuando falló; pasadas 20 líneas, el mensaje cuenta lo que queda en cada experimento.
- El mensaje llega después del turno del agente cuando este está trabajando, y se omite una ejecución que el agente ha leído desde que terminó.
- En la conversación aparece como una sola fila, **Experiments · Runs ended**, que se abre con un clic. Es un aviso propio de la app, no un mensaje tuyo, así que no se le añade nada de la memoria ni de la wiki (ni a los mensajes de un objetivo).

## Títulos, descripciones y categorías

Cada experimento tiene un título (unas pocas palabras sencillas: qué se entrena o se evalúa, con qué y qué se varía), una descripción (de una a tres frases) y una categoría (de una a tres palabras que nombran el área o la tarea, como “Modelado del lenguaje”). Se muestran en su página y en la lista de experimentos, de modo que un nombre como `e7-pretrain` se convierte en una línea que entiendes, y el cuadro de búsqueda (Ctrl+K) y **Buscar un experimento** encuentran un experimento por ellos.

Quién los escribe:

- **El modelo auxiliar** ([Configuración → Agentes → Modelos](/settings?s=models&find=Helper%20model)) los escribe para un experimento que no los tiene, poco después de su primera ejecución (y para tus experimentos más antiguos, un poco después de que arranque la app).
  - Lee los nombres, los comandos, los hiperparámetros y los nombres de las métricas de algunas de sus ejecuciones.
  - Cuando los escribió y el experimento ha crecido hasta tener el doble de ejecuciones (al menos 4), los escribe de nuevo, como máximo una vez cada seis horas.
- **Un agente** que inicia ejecuciones da al experimento un título, una descripción y una categoría cuando inicia las primeras ejecuciones, y de nuevo cuando cambia lo que se prueba (la herramienta experiment_describe).
- **Tú**: **Editar el título y la descripción** en el menú ⋯ del experimento abre una ventana con **Título**, **Descripción** y **Categoría** (sugiere las categorías que ya están en uso), y **Experimento padre**, **Cambios** y **Aprendido** (mira más abajo). **Escribirlos de nuevo** pide al modelo auxiliar una versión nueva, que reemplaza lo que hay.

Lo que escribiste tú o un agente nunca se sobrescribe automáticamente; solo lo hace **Escribirlos de nuevo**. Las ejecuciones de una [sesión confidencial](/guide/sessions#keep-a-session-confidential) solo las lee un modelo auxiliar que se ejecuta en esta computadora; si no hay ninguno, su experimento se queda como está.

## Experimentos basados en otros

Una línea de trabajo se lee como un árbol de experimentos, cada uno basado en otro y que cambia una sola cosa. Un experimento puede indicar:

- en qué experimento se basa (su **padre**);
- lo único que **cambia** respecto a él (como máximo 200 caracteres);
- lo que **aprendió** (como máximo 400, escrito cuando sus ejecuciones han respondido a su pregunta, con sus números).

Un experimento basado en otro aparece debajo de este en la columna, y su página dice **Basado en** el padre, con **Cambios:**, **Aprendido:** y **Basado en esto:**.

El padre debe ser un experimento que exista, y los padres no pueden llevar de vuelta al propio experimento: se te avisa cuando lo harían. Quién los define:

- **Un agente** da **padre** y **cambios** cuando inicia las primeras ejecuciones de un experimento que se basa en otro, y **aprendido** cuando sus ejecuciones han respondido a la pregunta (la herramienta experiment_describe). El modelo auxiliar nunca los escribe.
- **Tú**: **Editar el título y la descripción** en el menú ⋯ del experimento tiene **Experimento padre** (una lista de tus otros experimentos; **Ninguno** lo quita), **Cambios** y **Aprendido**.

La mejora respecto al padre la calcula la app, no un modelo.

- La referencia del padre es su mejor ejecución terminada en la métrica (una ejecución que archivaste no cuenta).
- Qué sentido es mejor se decide como en todo Experimentos: según lo que indique la propia ejecución o, si no, según el nombre de la métrica (una pérdida menor es mejor).
- La página de una ejecución muestra la mejora bajo sus métricas clave, y el mensaje que recibe una sesión cuando termina su ejecución la incluye en el primer número.
- Las respuestas de los agentes (experiment_get y experiment_list) incluyen el padre, lo que cambia y lo aprendido, los experimentos basados en él, y la mejora con la ejecución de referencia.
- Los experimentos a los que nunca se les dio un padre funcionan como antes.

## Comparar ejecuciones

Marca las casillas de las ejecuciones que quieras en el **Resumen** o en una tabla de ejecuciones. La casilla del encabezado de la tabla selecciona todas las ejecuciones visibles. La barra de abajo indica cuántas elegiste (“3 elegidas”) y qué puedes hacer con ellas.

- **Comparar** (de 2 ejecuciones en adelante, hasta 8);
- **Estrella** (o **Quitar estrella**);
- **Archivar** (o **Recuperar**);
- **Detener** (cuando algunas se están ejecutando o están en espera; pregunta antes e indica cuántas);
- **Eliminar** (las que han terminado, mediante la misma ventana que **Eliminar el registro** de una sola ejecución);
- **Crear una tabla**;
- × para desmarcarlas todas.

En un teléfono, estas opciones están en **Acciones**, en una hoja que sube desde la parte inferior. Las ejecuciones que marcaste siguen marcadas mientras te mueves entre experimentos, así que puedes comparar ejecuciones de distintos experimentos. **Comparar** abre una ventana, “Comparar 3 ejecuciones”, con:

![La ventana Comparar para tres ejecuciones: cada ejecución con el color de su línea y una tabla con sus métricas, con la mejor de cada fila en negrita](images/experiments-compare.webp)

- Las ejecuciones, cada una con el color de su línea.
- **Métricas**: todas las métricas que tenga alguna de ellas, una columna para cada ejecución, con la mejor de cada fila en negrita. Se muestran las primeras 15; **Todas N** muestra el resto.
- **Hiperparámetros**: el experimento, el comando, la carpeta, dónde se ejecutó, el commit, la semilla y las GPU, y cada hiperparámetro, lado a lado. **Solo lo que difiere** (activado al principio) deja fuera las filas que son iguales en todas las ejecuciones; las diferencias se marcan.
- **Gráficos**: las curvas de las ejecuciones, un gráfico por cada métrica, una línea por cada ejecución.

El menú ⋯ de un experimento también tiene **Comparar las últimas 6**, y su pestaña **Hiperparámetros** tiene **Comparar las 6 mejores**.

### Intentar refutarlo

Antes de contar con una mejora, **Intentar refutarlo**, al final de esa ventana, hace que un agente que no hizo nada del trabajo intente explicarla de otra manera.

1. Revisa **El resultado que se va a poner a prueba** (una frase, rellenada a partir de las ejecuciones elegidas: cámbiala para que diga lo que quieres decir).
2. Elige la **Línea base** y quién la ejecuta (**Se ejecuta por**).
3. Haz clic en **Inicio**.

El agente busca otras explicaciones (semillas con suerte, una línea base sin ajustar, una fuga de datos, un error en la métrica), ejecuta controles en un experimento aparte, sobre una copia de tu código y preguntando antes de usar mucho tiempo de GPU, no repara nada, e informa “Se sostiene”, “Se sostiene en parte” o “No se sostiene” con lo que probó (las ejecuciones en otras máquinas se dejan fuera).

## Evaluaciones: puntuar siempre de la misma manera

Una evaluación es la manera en que un proyecto lleva la puntuación: un comando y un número, sellados, de modo que cada ejecución y cada agente se puntúan de la misma forma.

- Los archivos que forman el evaluador y los datos con los que puntúa están sellados, y no se da ninguna puntuación mientras difieran.
- Cada puntuación la calcula la app a partir de su propia ejecución del comando sellado, así que se pueden comparar dos números sin preguntarse cómo se obtuvo cada uno.

En una computadora, la columna lista las evaluaciones bajo **Evaluaciones**, encima de los experimentos, cada una con:

- su última puntuación y cómo está respecto a la línea base (“0,431 · 0,019 mejor”), o
- “Sin puntuación aún”, “Puntuando…” mientras se ejecuta una, “Evolucionando · 37 de 200” mientras [Evolucionar](#evolve-searching-for-a-better-version) trabaja en ella, o “cambiada” con una marca ámbar cuando sus archivos difieren.

En el teléfono, abre las evaluaciones desde el **Resumen**.

### Configurar una

Haz clic en **Más** (⋯) arriba y luego en [**Nueva evaluación**](/experiments?new=evaluation). La ventana tiene cuatro partes:

- **Qué puntúa**:
  - su **Nombre** y la **Carpeta** (un proyecto, normalmente un repositorio git);
  - el **Comando que puntúa** (como `python eval.py --split dev --seed {seed}`: escribe `{seed}` donde va la semilla, para puntuar con varias semillas);
  - **El número que cuenta**, tal como lo imprime el comando (`ndcg@10` para `ndcg@10=0.412`);
  - **Más es mejor** o **Menos es mejor**.
- **Qué no debe cambiar**: los archivos y las carpetas que forman el evaluador y sus datos. Escribe uno y haz clic en **Añadir**, o toca los **Sugerido a partir de tu comando**. Con `{seed}` en el comando, **Semillas** indica cuáles (1, 2, 3 a menos que las cambies).
- **Prueba final** (opcional): su propio comando y una **Carpeta reservada** fuera del proyecto, a la que solo accede la prueba final: los agentes que trabajan en el proyecto no la ven allí. El comando la encuentra como `$HYDOR_HELD_OUT`.
- **Dónde se ejecuta**: las GPU que necesita cada ejecución, su memoria libre y un límite de tiempo. Sus ejecuciones esperan en la cola de esta computadora como cualquier otra.

**Crear y sellar** sella los archivos (las carpetas grandes tardan un poco) y abre la página de la evaluación. ¿No sabes qué rellenar? **Configurarla con un agente**, en la parte superior de la ventana, inicia una solicitud en esa carpeta: el agente lee cómo entrenas y evalúas y propone la evaluación, que solo se crea si dices que sí.

### La página de la evaluación

Bajo su nombre están el número, qué sentido es mejor, las semillas y el comando (tócalo para verlo completo), y luego “Sellada el 24 nov: 4 archivos, todos como estaban”.

![La página de una evaluación: el comando sellado, los recuadros de línea base, última puntuación y prueba final, y un gráfico de sus puntuaciones a lo largo del tiempo con la línea base punteada](images/experiments-evaluation.webp)

Siguen tres recuadros:

- **Línea base**: la puntuación con la que se comparan las demás. Al principio dice “Aún sin medir”: haz clic en **Medir la línea base**. **Volver a medir** está en su menú.
- **Última puntuación**: su número, la rama y cómo está respecto a la línea base (“0,019 mejor que la línea base”; “Igual que la línea base, dentro del ruido” cuando la diferencia podría deberse fácilmente al azar), con la frecuencia con la que el azar por sí solo daría una diferencia así.
- **Prueba final**: **Añadir uno**, **Ejecutar la prueba final…**, o su número y cuántas veces se ha ejecutado desde que se selló.

Con dos puntuaciones o más, un gráfico muestra cada una a lo largo del tiempo, con su dispersión entre semillas y la línea base como una línea punteada. **Evolucionar…** en el menú ⋯ de la página inicia una búsqueda de una versión mejor ([Evolucionar](#evolve-searching-for-a-better-version)), y cuando ya hay alguna, **Evolucionar** las lista entre el gráfico y las puntuaciones.

**Puntuaciones** las lista, las más recientes primero: cuándo, dónde (rama y commit, “con cambios sin confirmar” si es el caso), quién lo pidió, la puntuación y cómo se compara. El menú de una puntuación tiene:

- **Usar como línea base**;
- abrir sus ejecuciones;
- detenerla o eliminarla.

Eliminar una puntuación, o la evaluación (**Eliminar…** en el menú ⋯ de la página), elimina también sus ejecuciones, e indica lo que escribieron en sus propias carpetas de ejecución, con **Conservar esos archivos** cuando supera los 100 MB, igual que al eliminar una ejecución. Cuando una puntuación falló porque el comando no imprimió el número, se muestran los nombres que sí imprimió: toca uno para usarlo en su lugar (se vuelve a sellar).

**Puntuar ahora** puntúa la carpeta. Cuando el repositorio tiene git worktrees, pregunta “¿Puntuar qué hay en qué carpeta?”: la propia carpeta o uno de los worktrees, por su rama. Una evaluación puede puntuar su propia carpeta, una carpeta dentro de ella o un git worktree del mismo repositorio.

### Cuando cambian los archivos sellados

Si un archivo sellado difiere, un aviso ámbar dice cuál, y las puntuaciones esperan hasta que vuelvan a estar como estaban. Tienes tres opciones:

- **Ver qué cambió**: cada archivo marcado como Cambiado, Falta o Archivo nuevo, con lo que cambió en él.
- **Restaurarlos**: escribe las copias selladas sobre ellos, e indica lo que no pudo restaurar y por qué (los archivos añadidos desde entonces se quedan).
- **Volver a sellar…**: acepta los archivos tal como están ahora.
  - Las puntuaciones anteriores ya no se comparan con las nuevas (se quedan, plegadas bajo **Antes de que se volviera a sellar**), y hay que volver a medir la línea base.
  - Cambiar el comando, el número o los archivos sellados con **Editar…** también vuelve a sellar.

### La prueba final

**Ejecutar la prueba final…** (en su recuadro o en el menú de la página) dice qué tan bien rinde de verdad tu trabajo con datos en los que nada se ha ajustado. Cada vistazo te dice un poco menos, así que ejecútala cuando creas que has terminado; la ventana indica cuántas veces se ha ejecutado desde que se selló. Cuando hay git worktrees, también pregunta en cuál se ejecuta (**Sobre lo que hay en**).

### Qué pueden hacer los agentes

Los agentes pueden:

- leer las evaluaciones;
- pedir una puntuación de su carpeta (la app ejecuta ella misma el comando sellado; ellos informan ese número, no el suyo). Si aún no hay línea base, la respuesta también da las últimas puntuaciones de otras carpetas y ramas, para que puedan comparar sin volver a ejecutarlas;
- proponer una evaluación nueva (ves cada parte en una tarjeta y solo se crea si dices que sí);
- restaurar archivos sellados.

No pueden crear ni sellar una por sí mismos, fijar la línea base, ni ejecutar o leer la prueba final. Mientras se alcance tu [límite de horas de GPU de los agentes](#what-agents-may-use-gpu-hours), se rechazan sus puntuaciones de una evaluación que use GPU.

Las ejecuciones iniciadas en la carpeta de una evaluación indican en su página si sus archivos estaban como se sellaron cuando empezaron, y una tabla de ejecuciones marca con un signo ámbar las ejecuciones en las que no. Una ejecución que puntuó una evaluación lleva de vuelta a ella.

## Evolucionar: buscar una versión mejor

Evolucionar prueba muchos cambios pequeños en los archivos que indiques, puntúa cada uno con la evaluación y conserva el mejor. Tus propios archivos no se tocan: cada cambio se prueba en una copia propia de la app, hecha a partir de tu último commit. Usa el [modelo auxiliar](/guide/agents-models#choose-the-helper-model) de la app para escribir los cambios, y construye cada uno sobre una de las mejores versiones encontradas hasta ahora.

```mermaid
flowchart TD
  A[Tu versión se puntúa en cada semilla] --> B[El modelo escribe un cambio sobre una de las mejores versiones]
  B --> C[El cambio se prueba en una copia y se puntúa en una semilla]
  C --> D{¿Supera a su línea de trabajo?}
  D -- no --> E[Queda en la lista con su puntuación]
  D -- sí --> F[Se puntúa en todas las semillas]
  F --> G{¿Sería un nuevo mejor?}
  G -- no --> E
  G -- sí --> H[Un revisor lee el cambio]
  H --> I{¿La mejora es real?}
  I -- no --> J[No contado]
  I -- sí --> K[Nuevo mejor]
  E --> L{¿Hora de detenerse?}
  J --> L
  K --> L
  L -- no --> B
  L -- sí --> M[Tomar el mejor como una rama]
```

Vale la pena con un archivo cuya calidad la evaluación pueda medir bien: una heurística, una función de puntuación, un prompt, una rutina lenta. No vale la pena cuando la evaluación es débil (pocos ejemplos, un número fácil de manipular): una búsqueda encuentra los puntos débiles de lo que la puntúa, así que define una [prueba final](#the-final-test) con datos que la búsqueda nunca vea.

### Empezar una

Abre la página de la evaluación, haz clic en ⋯ y en **Evolucionar…**. La ventana pregunta:

- **¿Qué puede cambiar?** Escribe un archivo y haz clic en **Añadir**, o toca los que aparecen en **Sugeridos**: hasta 8 archivos de texto que tengan commit y no tengan cambios posteriores. Un archivo que la evaluación protege no se puede cambiar: se te avisa.
- **¿Qué debería probar?** (opcional): unas pocas líneas, como “Haz el reranker más rápido sin perder nDCG@10”.
- **Cuántos intentos**: 50, 100, 200, o **Otros** para un número propio (de 10 a 2.000).
- **Inicio**: **Cuando haya una GPU libre**, o **Esta noche**.
  - **Esta noche** funciona solo en tus horas de la noche (consulta [Ejecuciones que esperan a la noche](#runs-that-wait-for-the-night)), durante las noches que haga falta.
  - De día dice **Espera a la noche (desde las 23:00)** y no le pide nada al modelo; **Detener después de (horas)** cuenta solo las noches, y el aviso de la mañana dice hasta dónde llegó.
- En **Más**: **Detener después de (horas)**, **Cuántos a la vez** (de 1 a 4) y **Detener cuando esta cantidad de intentos seguidos no aporte nada mejor** (40 si no lo cambias).

Haz clic en **Inicio**. Primero puntúa tu punto de partida con todas las semillas de la evaluación y luego empieza. Una evaluación sin línea base muestra **Medir la línea base** en lugar de **Inicio**.

### Leer su página

Su fila bajo **Evolucionar** en la página de la evaluación dice “En ejecución · 37 de 200 probados”, “Terminada · 0,035 mejor que el inicio” o “Detenida”; haz clic en ella para abrirla.

![La página de una evolución: los recuadros de inicio, lo mejor hasta ahora y lo probado, un gráfico de cada intento con lo mejor hasta ahora como línea escalonada, y la lista de lo que probó](images/experiments-evolve.webp)

Arriba están su propósito, su estado (como “Terminada: ningún nuevo mejor en los últimos 40”) y:

- **Pausar** o **Reanudar**;
- **Detener** (después no se puede reanudar);
- ⋯ con **Eliminar…**: se van sus intentos, sus puntuaciones y sus copias de trabajo; una rama que hayas tomado se queda; indica lo que sus ejecuciones escribieron en sus propias carpetas de ejecución, con **Conservar esos archivos** cuando pasa de 100 MB.

Siguen tres recuadros:

- **Inicio**: la puntuación de tu versión.
- **Lo mejor hasta ahora**: la mejor puntuación, cuánto mejor es que el inicio, una línea sobre lo que cambió y **Ver el cambio**.
- **Probado**: cuántos de cuántos, cuántos fallaron y cuántas veces se consultó a un modelo.

Un gráfico muestra cada intento en orden. Una primera puntuación rápida (**Solo la primera semilla**) es más ligera que una comprobada con **Todas las semillas**, los intentos fallidos son marcas a lo largo del borde inferior, **Lo mejor hasta ahora** es una línea escalonada e **Inicio** una discontinua. Haz clic en un punto para abrir ese intento.

#### Qué probó

**Qué probó** lista los intentos, del más reciente al más antiguo. Cada uno muestra lo que cambió, su puntuación (o por qué falló), cómo está frente al inicio, sobre qué versión se hizo (**Basado en**) y el **Modelo** que lo escribió (**Rápido**, o de vez en cuando **Fuerte**).

- Un intento recibe primero una puntuación rápida, en una semilla. Solo el que supera lo mejor de su línea de trabajo se comprueba con todas, y solo esa puntuación completa puede hacer que sea el mejor.
- **Nuevo mejor** marca los que eran los mejores cuando se puntuaron, **Mejor** el mejor actual.
- Abre un intento para ver su cambio, archivo por archivo, y **Tomar este**.

#### La revisión

**Cada nuevo mejor se revisa antes de contar.** Un intento cuya puntuación completa lo convertiría en el mejor de su línea de trabajo muestra **Revisando…** mientras un modelo que no escribió ninguno de los cambios lee lo que cambió, el final de su registro y cómo se comparan sus ejecuciones con las del inicio (cuánto tardaron, la memoria de GPU que usaron, si imprimen el número más a menudo).

Busca una puntuación obtenida sin una mejora real:

- los archivos cambiados que imprimen o escriben el número ellos mismos,
- la lectura de los datos de la evaluación,
- el ajuste a los ejemplos que se puntúan,
- o hacer menos del trabajo y ocultarlo.

La revisión da una de estas marcas:

| Marca | Qué significa |
| --- | --- |
| **No contado** | El revisor encontró un truco así. El intento queda en la lista con su puntuación y el motivo del revisor, pero nunca llega a ser el mejor y ningún intento posterior se construye sobre él. |
| **Dudoso** | El revisor tuvo una duda sobre él, y aun así cuenta. |
| **No revisado** | El revisor no pudo revisarlo (no se pudo contactar con el modelo, o la búsqueda se detuvo antes). |

Abre un intento para leer su **Revisar**. Cuando creas que el revisor se equivocó con un intento que no contó, **Contar de todos modos** lo cuenta, y entonces puede llegar a ser el mejor.

#### Lo que encontró

**Lo que encontró pasa a los hallazgos del proyecto.** Cuando una búsqueda termina, o se detiene después de encontrar una versión mejor, la app registra un [hallazgo](/guide/memory#findings-what-was-tried-and-what-came-of-it) para el proyecto. Dice:

- si alguna versión superó al inicio,
- el cambio de la mejor,
- su puntuación frente a la del inicio en las semillas,
- cuántas se probaron,
- y que un mejor elegido entre muchos intentos probablemente puntúe menos con datos nuevos.

Los agentes consultan los hallazgos antes de probar algo, para no repetir a ciegas la misma búsqueda. No se registra nada mientras la memoria esté desactivada.

### Tomar el mejor

**Tomar el mejor** (y **Tomar este**) pregunta primero y luego crea una rama en tu repositorio con esa versión: los archivos que tienes activos no se tocan. La página guarda “Tomado como <rama>”, que la abre en la [página de Git](/git). Si vuelves a tomar, se añade un commit a la misma rama. Cuando el revisor tuvo una duda sobre esa versión, o no pudo revisarla, la pregunta lo dice.

La prueba final no ha visto la versión que tomaste. Para comprobarla ahí, cambia tu carpeta a la rama (o crea un worktree de git con ella) y haz clic en **Ejecutar la prueba final…** en la página de la evaluación.

### Qué cuesta

Cada intento ejecuta la evaluación (una semilla, y luego todas cuando es prometedor) y consulta a un modelo una vez, o dos cuando su primera respuesta no se puede usar. Un intento que sería un nuevo mejor también lo lee una vez el modelo fuerte, el revisor. Con GPU, sus ejecuciones esperan en la cola como cualquier otra.

**Pausar** detiene los intentos nuevos, y **Detener después de (horas)** y “nada mejor seguidos” evitan que siga sin sentido.

Los agentes pueden iniciar una con tu sí en una tarjeta (que indica el máximo de horas de GPU que puede usar cuando la evaluación tiene un límite de tiempo) y leer cómo va.

No pueden eliminar una ni contar un intento que el revisor no contó, y no pueden iniciar ni reanudar una que use una GPU cuando se ha alcanzado tu [límite de horas de GPU de los agentes](#what-agents-may-use-gpu-hours). Una que ya está en marcha espera en el límite, sin que cuente su tiempo: su página dice por qué y tiene **Dejar que se ejecute**.

## Tablas de resultados para tu artículo

**Crear una tabla** (desde ejecuciones marcadas, el menú ⋯ de un experimento o su pestaña **Hiperparámetros**) muestra la tabla como la elijas.

![La ventana Crear una tabla para un barrido: las métricas como columnas, una fila por cada tasa de aprendizaje, la línea base y la prueba frente a ella, y la tabla con sus mejores valores en negrita y una daga](images/experiments-table.webp)

- **Columnas**: las métricas. Haz clic en una para añadirla o quitarla, y en su flecha para cambiar qué sentido es el mejor.
- **Filas**: lo que representa una fila (ver abajo).
- **Línea base**: la fila con la que se prueban las demás (la primera fila, salvo que elijas otra).
- **Prueba frente a la referencia**: cómo se comparan las filas (ver abajo).
- **Leyenda**.

Las **filas** pueden ser:

- **Una fila por experimento**;
- **Una fila por comando**, que distingue ejecuciones de scripts o flags distintos aunque sus hiperparámetros sean los mismos.
  - La semilla se quita de cada comando, y también lo que solo indica dónde escribe o desde qué checkpoint continúa, de modo que las semillas de un comando forman una sola fila.
  - La fila se nombra por su script; si no, por los flags que difieren; si no, por el comienzo del comando;
- una fila por cada valor de un hiperparámetro que difiere entre las ejecuciones (**Una fila por valor de lr**).

La **prueba frente a la referencia** puede ser:

| Prueba | Qué hace |
| --- | --- |
| **Elegir por mí** | Pareada sobre ejemplos cuando las ejecuciones conservaron puntuaciones por ejemplo; si no, pareada sobre semillas cuando las ejecuciones de las filas comparten sus semillas; si no, prueba t de Welch sobre semillas. |
| **Prueba t de Welch sobre semillas** | Compara las semillas de las filas como dos grupos. |
| **Prueba t pareada (por semilla o por ejemplo)** | Empareja las ejecuciones por semilla o por ejemplo. |
| **Bootstrap pareado sobre ejemplos** | Remuestrea los ejemplos, de forma pareada. |
| **Sin prueba** | Muestra solo los números. |

### Leer la tabla

Cada celda es la media ± la desviación estándar de las ejecuciones de la fila (sus semillas). El mejor de cada columna está en negrita.

- Una daga (†) marca una celda mejor que la línea base con p < 0,05, tras la corrección de Holm por probar varias filas, y una doble daga (‡) una peor.
- Cuando las semillas apenas cambian un número (sale igual, o casi, con cada semilla) y las ejecuciones no conservaron puntuaciones por ejemplo, esa comparación no recibe marca: una nota bajo la tabla dice que una prueba sobre semillas dice poco, y que se compare por ejemplo.
- Una fila cuyas puntuaciones por ejemplo son las de la línea base en todos los ejemplos cuenta como igual, y una nota bajo la tabla lo dice (en el Markdown que copias, esas dos notas son letra pequeña bajo la tabla; en el LaTeX, un comentario).
- Con una fila por valor de un hiperparámetro, las ejecuciones que no lo tienen forman una fila, con ese nombre (**ranker no definido**).
- Pasa el cursor sobre una celda para ver sus valores p.
- Una línea bajo la tabla dice qué prueba se hizo y qué se dejó fuera (ejecuciones que no han terminado o no acabaron, o sin estas métricas, nombradas con lo que informan en su lugar).
- Las notas también dicen cuándo las ejecuciones de las filas no corrieron todas el mismo código, y cuándo las ejecuciones de una fila nombran checkpoints distintos.

### Usar la tabla

- **Copiar LaTeX**: un `table` con las reglas de booktabs (añade `\usepackage{booktabs}` a tu preámbulo), lo mejor en `\textbf`, `$\pm$`, dagas y dobles dagas, y una leyenda que dice cómo se leen las celdas.
- **Copiar Markdown** y **Descargar CSV** (la media de cada métrica, la desviación estándar, el número de ejecuciones, los valores p y el veredicto: mejor que la línea base, peor, o igual, lo que significa que la prueba no encontró diferencia).
- **Incluirla en un documento LaTeX**: elige uno de tus documentos LaTeX (guardados en los archivos de un proyecto, o con su conversación) y luego uno de sus archivos.
  - La tabla va antes de `\end{document}` (o al final de un archivo que no lo tenga), o en lugar de la tabla que creó allí antes, conservando tu propia leyenda y etiqueta.
  - Se guarda como una nueva versión del documento, igual que tus propias ediciones.

Una tabla se conserva cuando la copias o la incluyes en un documento.

Su LaTeX lleva una línea `% hydor:table <id>` justo encima de su tabular: déjala ahí, para que la comprobación previa al envío pueda recalcular los números a partir de las ejecuciones y decir cuáles cambiaron. **Tablas de resultados**, en el menú (⋯) de la parte superior de la página, lista las tablas conservadas: abre una para copiarla o colocarla de nuevo, o **Volver a calcular** a partir de sus ejecuciones tal como están ahora.

### Puntuaciones por ejemplo

Para las pruebas pareadas sobre ejemplos (consultas en recuperación, frases en traducción), una ejecución escribe un archivo de puntuaciones por ejemplo y lo indica en **Puntuaciones por ejemplo**.

- El archivo es JSON lines con un `id` (o `qid`, `query`, `example`) y un número por métrica, como `{"id": "q12", "ndcg@10": 0.53}`, o las líneas de trec_eval -q.
- Puede tener marcadores `{name}`, como el comando (`{run}` es el id de la ejecución), y puede empezar con `$HYDOR_RUN_DIR/`, la carpeta propia de la ejecución; el archivo se conserva con la ejecución cuando termina.
- Una ejecución que escribe `scores.jsonl` en `$HYDOR_RUN_DIR` no necesita nombrarlo, de modo que las ejecuciones de un barrido conservan cada una el suyo.

## Barridos

Un barrido es un comando con un marcador de posición para cada hiperparámetro, que se ejecuta una vez por cada combinación de sus valores. Haz clic en **Más** (⋯) en la parte superior y luego en [**Nuevo barrido**](/experiments?new=sweep) (o en **Nuevo barrido en este experimento** en el menú de un experimento, o en **Un barrido** dentro de Nueva ejecución):

1. Escribe el comando con `{name}` donde va el valor de cada hiperparámetro: `python train.py --lr {lr} --batch {batch}`.
2. En **Hiperparámetros y sus valores**, da a cada hiperparámetro sus valores: `lr` y `0.001, 0.0003, 0.0001`. Usa **Añadir un hiperparámetro** para otro más.
3. Elige **Todas las combinaciones**, o **Una muestra aleatoria** de ellas (**como máximo** N ejecuciones).
4. Para detener las ejecuciones que no van a ganar, configura **Detener ejecuciones antes por** una métrica y en qué sentido es mejor.
   - Una ejecución cuya métrica en un paso es peor que la mediana de las otras ejecuciones en ese paso se detiene (**Detenida antes de tiempo**), una vez que otras tres han llegado a ese paso.
   - También funciona para un barrido enviado a otra de tus máquinas: esta computadora lo evalúa mientras sigue las ejecuciones allí.
5. Ponle un nombre a su **Experimento** y haz clic en **Empezar N ejecuciones**.

![La ventana Nuevo barrido: un comando con marcadores de posición, los valores de cada hiperparámetro, todas las combinaciones y la detención anticipada](images/experiments-sweep.webp)

Las ejecuciones del barrido son un experimento como cualquier otro: su tabla de ejecuciones tiene una columna para cada hiperparámetro, y su pestaña **Gráficos** dibuja las curvas. Su pestaña **Hiperparámetros** muestra cómo fue el barrido:

- su mejor ejecución (según la métrica que elijas, el mejor valor de cada ejecución o el último),
- qué hiperparámetros importan más,
- y cada uno frente a la métrica.

Desde ahí, **Crear una tabla** o **Comparar las 6 mejores**. El aviso que indica que un barrido ha terminado abre esa pestaña.

## Dónde van las ejecuciones

**Más** (⋯) en la parte superior → [**Dónde van las ejecuciones**](/experiments?places=1) tiene tres partes.

![La ventana Dónde van las ejecuciones: las GPU y los límites de esta computadora, las horas de la noche, otras máquinas y los clústeres](images/experiments-places.webp)

### Esta computadora

- Sus GPU.
- **Trabajos sin GPU: como máximo N a la vez** (al principio la mitad de sus hilos, de 1 a 16; un número que establezcas se conserva).
- **Las ejecuciones comparten una GPU cuando su memoria cabe** (activado salvo que lo desactives; consulta [Cómo elige la cola](#how-the-queue-chooses)).
- **Ejecuciones de los agentes: como máximo N horas de GPU en siete días** (vacío para no tener límite; consulta [Qué pueden usar los agentes](#what-agents-may-use-gpu-hours)).
- Su noche: **Noche de** y **para**, y **Cuando termina la noche** (consulta [Ejecuciones que esperan a la noche](#runs-that-wait-for-the-night)).

### Otras máquinas y clústeres

- **Otras máquinas**: las de [Configuración → Máquinas](/settings?s=machines) que están conectadas.
  - Una ejecución enviada a una de ellas se conserva y se vigila allí: su agente de guardia y sus avisos son los de esa máquina (sus avisos te llegan aquí, como todos los de esa máquina), y esta página la sigue.
  - La lista de aquí muestra también las ejecuciones de cada máquina conectada, marcadas con el lugar donde se ejecutan; al abrir una se lee allí, y Detener la detiene allí.
- **Clústeres**: computadoras a las que accedes por SSH, donde no hace falta instalar nada, y [Hugging Face Jobs](#hugging-face-jobs), que se paga por hora desde tu cuenta de Hugging Face.

### Añadir un clúster

Haz clic en [**Añadir un clúster**](/experiments?cluster=new) e indica:

- **Nombre** y **Host SSH**: como lo escribirías después de `ssh`, una entrada de tu `~/.ssh/config` o `me@login.cluster.edu`. El servidor de la app se conecta con sus propias claves SSH y nunca pide una contraseña, así que necesita allí una clave que funcione sin ella (`ssh-copy-id`), y que la clave de host del clúster sea conocida (conéctate una vez con `ssh` desde una terminal).
- **SLURM** o **SSH simple**.
- **Carpeta allí para los logs de las ejecuciones** (`~/hydor-runs` para empezar) y, para SLURM, su **Partición** y su **Cuenta**.
- **Líneas de preparación**, que se ejecutan antes de cada trabajo allí: `module load cuda/12.1`, `source ~/venvs/ml/bin/activate`.

**Comprobar** prueba `ssh host true`, luego `sinfo` (lista las particiones) para SLURM, o `nvidia-smi` y tmux para SSH simple. **Añadir** lo guarda; en la lista cada clúster tiene **Comprobar** y **Quitar**.

Un trabajo para un clúster se ejecuta en una carpeta de allí (el código ya debe estar allí: clónalo allí).

#### SLURM

En **SLURM**, la app escribe un script por lotes con lo que necesita el trabajo (sus GPU como `--gres=gpu:N`, procesadores, memoria, las horas como `--time`, la partición y la cuenta), tus líneas de preparación y el comando.

- **Antes de enviarlo**, consulta al clúster sobre él con `sbatch --test-only`.
  - Una solicitud que el clúster rechaza (ningún nodo tiene lo que pide, no existe esa partición, más tiempo del que permite la partición, un problema de cuenta) falla de inmediato, con eso explicado en palabras sencillas y la línea del propio clúster a continuación.
  - Si el sbatch de un clúster no tiene `--test-only`, o tarda más de 20 segundos en responder, el trabajo se envía sin esa comprobación.
- **Cuando se acepta**, la estimación prudente del clúster de cuándo empezaría aparece en su estado («En la cola del clúster. La estimación prudente del clúster para empezarlo es las 02:15 del lunes; a menudo empieza mucho antes»). En un clúster ocupado esa estimación puede tener días de retraso para un trabajo que empieza en segundos, así que no cuentes con ella.
- **Mientras espera**, su estado dice por qué, con la palabra de SLURM y con otras sencillas («otros trabajos van primero (Priority)») y, cuando squeue da una, más o menos cuándo espera que empiece, actualizado cuando eso cambia en más de diez minutos.
- **Mientras se ejecuta**, la app lo sigue con squeue y sacct, copia aquí su log a medida que crece y lee con ellos las líneas nuevas de su **Archivo de métricas** (un archivo que aún no existe no es un error). Trae de vuelta sus puntuaciones por ejemplo cuando termina.
- **Detener** lo cancela con scancel (una ejecución que pidió unos segundos de aviso recibe antes Ctrl-C, con `scancel --signal=INT --full`).

Cuando termina mal, el estado dice cómo y qué hacer:

- llegó al límite de tiempo del clúster (dale más horas, o una forma de continuar);
- el clúster lo detuvo por memoria (y cuánta había pedido; algunos clústeres dejan que un trabajo se pase usando el disco como intercambio en lugar de detenerlo);
- el clúster recuperó su lugar (fue desalojado);
- o fue cancelado allí.

El límite de tiempo propio de SLURM no da ningún aviso del de la app.

#### SSH simple

En **SSH simple**, las GPU se eligen allí como aquí (pero nunca se comparten: una de tus ejecuciones por GPU), y la ejecución va dentro de tmux allí. La app mantiene también allí su **Límite de tiempo (horas)**, con el aviso, mientras la app esté en funcionamiento, y lee su archivo de métricas y sus puntuaciones de la misma manera. Se mantiene abierta una conexión SSH por clúster, así que seguir las ejecuciones cuesta poco.

### Hugging Face Jobs

[Hugging Face Jobs](https://huggingface.co/docs/huggingface_hub/guides/jobs) ejecuta un comando en el hardware de Hugging Face, y se paga por minuto desde tu cuenta de Hugging Face (necesita una cuenta Pro, o una organización con un método de pago). Cada ejecución es un trabajo allí. Haz clic en [**Añadir un clúster**](/experiments?cluster=new), elige **Hugging Face Jobs** e indica:

- **Nombre** y **Namespace**: tu nombre de usuario de Hugging Face, o una organización tuya que pague los trabajos.
- **Clave del token**: el nombre de la clave de la bóveda que guarda tu token (`HF_TOKEN` salvo que lo cambies).
  - Cuando no está allí, pega el token en **Tu token de Hugging Face** y haz clic en **Guardar en la bóveda**: va a [Claves](/apps/connected?tab=keys) para huggingface.co y hf.co, y no se vuelve a mostrar.
  - Debe ser uno con permiso de escritura (crea uno en huggingface.co, en Settings → Access Tokens).
- **Flavor predeterminado**: el hardware que recibe una ejecución salvo que nombre otro (`cpu-basic` para empezar; `t4-small`, `l4x1`, `a10g-small`, `a100-large`…).
- **Repositorio**: un dataset privado en el Hub que lleva el código de las ejecuciones y lo que estas devuelven (`<namespace>/hydor-runs` salvo que lo cambies; se crea si no existe).
- **Imagen de Docker**: una con Python (una imagen de PyTorch con CUDA salvo que la cambies) y **Comando de preparación**, que se ejecuta en la carpeta del código antes del comando de cada ejecución (instala `requirements.txt` cuando la carpeta tiene uno, salvo que lo cambies).

**Comprobar** pregunta a Hugging Face quién es el dueño del token y si puede ejecutar trabajos para el namespace, y lista los flavors con sus precios por hora (rellena **Namespace** cuando está vacío).

#### Cómo va una ejecución allí

Una ejecución allí parte de una carpeta **en esta computadora** que esté en un repositorio de Git.

1. Su código se empaqueta tal como estaba cuando se puso en cola (el commit, los cambios sin confirmar y los archivos que se conservan con él, como explica [Qué registra una ejecución](#what-a-run-records); como máximo 100 MB empaquetado) y se coloca en el repositorio como `runs/<run>/code.tar.gz`.
2. El trabajo lo descarga y ejecuta la preparación y el comando en la carpeta de la ejecución dentro del código.
3. Después envía lo que la ejecución escribió en `$HYDOR_RUN_DIR` a `runs/<run>/out/` (cada archivo de hasta 50 MB, 200 MB y 500 archivos en total; lo que se deja fuera se nombra en la página de la ejecución).
4. Cuando termina, la app trae eso a la carpeta de la ejecución aquí, de modo que sus puntuaciones por ejemplo y su **Archivo de métricas** se leen como las de una ejecución de aquí.

Su log llega aquí mientras se ejecuta, así que las métricas, el progreso y el agente de guardia funcionan como siempre. El token llega al trabajo solo como su secreto `HF_TOKEN` (la ejecución también puede usarlo, para leer modelos restringidos o subir al Hub), nunca en su comando ni en sus variables. Una ejecución registra su trabajo, con un enlace a su página allí (**Su trabajo en Hugging Face**), su flavor y el precio por hora del flavor cuando se envió.

#### Cuánto cuesta una ejecución allí

En **Nueva ejecución**, un lugar de Hugging Face Jobs pide el **Flavor** (sus GPU vienen con él) y el **Límite de tiempo (horas)**, e indica lo que puede costar la ejecución: «Como máximo $2.00 (2 h a $1.00 la hora)». Sin límite de tiempo se ejecuta hasta que termina, y Hugging Face la detiene a los 7 días.

La página de una ejecución muestra «Unos $1.00 la hora · unos $0.40 hasta ahora» mientras se ejecuta y «Unos $0.40» cuando ha terminado: el precio del flavor cuando se envió, multiplicado por el tiempo que se ejecutó allí. Es una estimación: lo que factura Hugging Face está en tu página de facturación allí.

#### Espera, detención y pérdida del trabajo

- Espera con «Hugging Face está preparando a10g-small» hasta que su trabajo se ejecuta.
- Poco antes de su límite de tiempo la ejecución recibe Ctrl-C y sus segundos de aviso, para que aún pueda enviarse de vuelta lo que escribió.
- **Detener** cancela el trabajo: la ejecución también recibe Ctrl-C, pero Hugging Face puede terminarla antes de que haya guardado.
- Cuando no se puede contactar con Hugging Face durante un rato, la ejecución sigue y lo dice: nunca se termina por eso.
- Un trabajo cancelado en la propia página de Hugging Face termina la ejecución como detenida, y lo dice; un trabajo que Hugging Face ya no tiene (eliminado allí) la termina como perdida.

#### Lo que no hace

No disponible en Hugging Face Jobs, y cada cosa se rechaza con palabras sencillas:

- esperar a la noche (una ejecución empieza en cuanto Hugging Face tiene el hardware);
- continuar desde un punto de control (el disco del trabajo desaparece cuando termina: guarda los puntos de control en el Hub desde tu comando si los necesitas);
- compartir una GPU o pedir memoria libre;
- procesadores, memoria o una partición (el flavor los define).

Los barridos funcionan: cada ejecución es un trabajo. Las ejecuciones allí no cuentan en las horas de GPU que pueden usar los agentes. Una ejecución de un agente allí te pregunta en una tarjeta que indica el dinero en su lugar («Como máximo $2.00 (2 h en a10g-small a $1.00 la hora)», o «Sin límite de tiempo: unos $1.00 la hora hasta que termine»), incluso cuando su sesión tiene un presupuesto de horas de GPU.

## En un teléfono

En una pantalla estrecha, usa el selector de proyectos del **Resumen** en lugar de la columna izquierda. Despliega **Cómputo** para consultar la cola y las GPU. Al final de la página, despliega **Experimentos** para acceder a **Buscar un experimento** y **Archivados · N**. Toca la flecha para volver desde un experimento, una evaluación o una ejecución.

- En el teléfono, las filas se apilan para facilitar su lectura.
- Las ejecuciones de los gráficos son una fila de chips encima de ellos, y **Suavizado** está en el menú **Opciones del gráfico**.
- El log de una ejecución se ajusta al ancho de la pantalla, y **Seguir** funciona como en una computadora.
- Nueva ejecución, Comparar y las tablas se abren desde la parte inferior de la pantalla.

En macOS, un número de proceso guardado no basta para identificar una ejecución. Hydor comprueba el comando de ese proceso antes de considerarlo activo o enviar señales de parada; si no puede leer sus metadatos, no autoriza ninguna señal.

Si detienes una ejecución en este ordenador mientras aún se está iniciando, Hydor espera hasta cinco segundos para conocer la identidad del proceso de ese intento. No interviene en un intento posterior. Si la identidad sigue sin estar disponible, te pide que vuelvas a intentar detenerla.

Un equipo SSH sencillo sigue necesitando Bash. Si no tiene tmux, Hydor usa setsid cuando está disponible; en caso contrario, el control de trabajos de Bash y nohup mantienen la ejecución en su propio grupo de procesos. Los equipos sin setsid también pueden iniciar, detener y reanudar estas ejecuciones.

Tras ese tiempo de espera, el control para detener la ejecución vuelve a estar disponible.

## Pregunta a un agente

- "¿Qué hago si una ejecución que se está iniciando me pide que vuelva a intentar detenerla?"

- "¿Puede este equipo SSH ejecutar experimentos sin tmux ni setsid?"

- "¿Cómo evita Hydor detener otro proceso cuando el PID guardado de un experimento ya no es válido?"

- «Muéstrame los hallazgos de este experimento y qué cambió respecto al experimento anterior.»
- “Entrena esto en una GPU gratuita y avísame cuando termine.”
- “Ejecuta este entrenamiento con reglas: detenlo si val_loss es mayor que 2,5 después del paso 2.000, o si se queda por detrás de la ejecución de referencia durante 3 lecturas, y avísame cuando no haya un nuevo mejor resultado en 2.000 pasos.”
- “Ejecuta la evaluación y haz que escriba una línea en su archivo de notificaciones cada vez que se puntúe un checkpoint, para que puedas avisarme mientras se ejecuta.”
- “Ejecuta estas seis evaluaciones, de 7 GB cada una, para que compartan las GPU.”
- “Planifica las tres semillas de estas cuatro configuraciones, pídeme una sola vez las horas de GPU que necesitan y luego ejecútalas.”
- “¿Por qué mi ejecución sigue en espera y cuándo va a empezar?”
- “Ejecuta estos tres controles esta noche y avísame por la mañana de lo que mostraron.”
- “Entrena esto esta noche, guarda un checkpoint cuando termine la noche y continúa desde él la noche siguiente.”
- “Pon en cola la línea base para esta noche y sigue cambiando el código del próximo experimento.”
- “Ejecuta eval.py en el clúster Unity con 2 GPU durante 4 horas.”
- “Ejecuta train.py en Hugging Face Jobs con una a10g-small durante 2 horas y dime cuánto costó.”
- “Inicia estas tres evaluaciones como ejecuciones independientes en una misma respuesta para que pueda seguirlas juntas.”
- “Barre la tasa de aprendizaje con 1e-4, 3e-4 y 1e-3, con las semillas 1, 2 y 3, y detén pronto las ejecuciones malas.”
- “¿Por qué falló mi última ejecución? Si la solución es clara, ejecútala de nuevo.”
- “Anota en la ejecución de referencia de ayer que todavía tenía el error del tokenizador.”
- “Lee las ejecuciones del experimento lora y registra lo que mostró, con las ejecuciones como evidencia.”
- “Empieza el siguiente experimento a partir de la línea base BM25: cambia solo la profundidad del reranker y deja constancia de que es lo único que cambia.”
- “Escribe lo que aprendió el experimento de profundidad del reranker, con los números, cuando terminen sus ejecuciones.”
- “Prueba primero este comando de entrenamiento y dime cuánta memoria y cuánto tiempo necesita.”
- “Pon un agente de guardia para este entrenamiento: si se queda sin memoria, que reduzca el tamaño del lote a la mitad y reanude desde el último checkpoint.”
- “Haz una tabla en LaTeX de los experimentos lora: exactitud y F1 frente a la línea base, con significancia, y ponla en mi artículo.”
- “¿Cuál de mis ejecuciones de esta semana tuvo la mejor pérdida de validación y cuáles eran sus hiperparámetros?”
- “Intenta refutar el resultado de que la nueva función de pérdida supera a la línea base en ndcg@10.”
- “Dale a mis experimentos títulos y descripciones más claros, y ordénalos en categorías.”
- “En mi barrido de tasa de aprendizaje, ¿qué hiperparámetros influyen más en la pérdida de desarrollo?”
- “Muéstrame las curvas de las 5 mejores ejecuciones del experimento lora.”
- “Configura una evaluación para este repositorio.”
- “Puntúa mi rama frente a la línea base.”
- “¿Por qué mi evaluación dice que los archivos cambiaron?”
- “Evoluciona la función de puntuación de rank.py con mi evaluación, 100 intentos.”
- “¿Cómo va la evolución?”
- “¿Qué intentos de la evolución no contó el revisor y por qué?”

- "Detén la ejecución local que acabo de iniciar."

Cuando termina una ejecución local, las señales de detención posteriores no interrumpen el registro de su estado de salida.
