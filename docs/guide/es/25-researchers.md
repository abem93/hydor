# Investigación: artículos, escritura y laboratorio

Hydor te ayuda con el trabajo que rodea a la investigación: mantenerte al día en tu campo, leer y organizar artículos, revisar un artículo antes de enviarlo, responder a las revisiones y presentar tu trabajo, además de los experimentos y los informes de tu laboratorio.

La mayor parte viene en forma de apps listas para usar en **Investigación**, **Escritura**, **Laboratorio** y **Trabajo**, en la página de [Apps](/apps), y los agentes también las ejecutan por ti cuando se lo pides. Las comprobaciones de un artículo están en el [editor de LaTeX](/guide/library), y tus ejecuciones de entrenamiento están en [Experimentos](/guide/experiments). ¿Vas a revisar el envío de otra persona? Usa una [sesión confidencial](/guide/sessions#keep-a-session-confidential).

![Las apps para investigación en la página de Apps](images/researchers.webp)

| Quieres | Ve a |
| --- | --- |
| Seguir nuevos artículos, citas, modelos y plazos | [Mantente al día en tu campo](#keep-up-with-your-field) |
| Guardar los artículos que lees, compararlos y comprobar sus cifras | [Lee y organiza artículos](#read-and-organise-papers) |
| Revisar tu artículo antes de enviarlo | [Revisa un artículo antes de enviarlo](#check-a-paper-before-you-submit) |
| Comprobar una demostración o una conjetura | [Demostraciones: comprobarlas con Lean](#proofs-checking-them-with-lean) |
| Ensayar las revisiones, responderlas y presentar el artículo | [Revisa, responde y presenta tu artículo](#review-answer-and-present-your-paper) |
| Etiquetar datos, probar una idea y ajustar un modelo | [Ejecuta el trabajo de tu laboratorio](#run-your-labs-work) |
| Redactar el resumen de tu semana | [Informes: tu semana y el cuaderno de tu laboratorio](#reports-your-week-and-your-lab-notebook) |

## Mantente al día en tu campo

Seis apps listas para usar te mantienen al día en tu campo: están en la página de Apps, en **Investigación** (abre [Apps](/apps) y elige el filtro **Investigación**).

| App | Qué te trae | Cómo se ejecuta |
| --- | --- | --- |
| [Radar de artículos](#paper-radar) | Los artículos nuevos de tu campo, ordenados para ti | Su propia página, puede actualizarse cada día |
| [Alertas de citas](#citation-alerts) | Quién ha citado tus artículos | Su propia página, puede actualizarse cada día |
| [Vigilancia de modelos nuevos](#new-model-watch) | Modelos nuevos de Hugging Face que superan al tuyo | Su propia página, puede actualizarse cada día |
| [Radar de fechas límite](#deadline-radar) | Las fechas límite de tus sedes en una sola cronología | Su propia página, puede actualizarse cada día |
| [Trabajos relacionados vivos](#living-related-work) | Una página por cada tema que crece a medida que aparecen artículos | Su propia página, puede actualizarse cada día |
| [Buscador de huecos](#gap-finder) | Ideas de proyecto, comprobadas frente a trabajos previos | Se ejecuta cuando lo pides, con un formulario; los agentes pueden ejecutarlo por ti en cualquier sesión |

### Dónde leen y las claves que ayudan

Leen servicios abiertos, con suavidad: arXiv, OpenAlex, Semantic Scholar, Hugging Face y las listas de fechas límite ccfddl y ai-deadlines en GitHub.

- Hydor mantiene separadas las llamadas a cada servicio (los tres segundos de arXiv, el segundo de Semantic Scholar) y vuelve a preguntar, unas cuantas veces, cuando uno está ocupado por un momento.
- Lo que aun así no se puede obtener aparece bajo la ejecución como una línea que puedes abrir (consulta [Cuando la web deja caído un paso](/guide/apps#when-the-web-lets-a-step-down)).

Ninguno necesita una clave, pero dos ayudan:

- **Clave de API de OpenAlex**: gratuita. Sin ella, OpenAlex recibe como máximo dos consultas por actualización, de un presupuesto pequeño que comparte toda tu red.
- **Clave de API de Semantic Scholar**: gratuita bajo petición. Sin ella, Semantic Scholar suele estar ocupado y responde OpenAlex en su lugar, sin las frases que te citan.

Indícalas en la configuración de la app, en los controles deslizantes de la parte superior de su página, en **Claves que necesita**: van a tu bóveda y solo a esos servicios.

### Lo que Sobre ti rellena

Lo que guardas en [Sobre ti](/settings?s=apps&find=About%20you) rellena por ti las preguntas de estas apps, así que lo dices una sola vez:

- **Tus campos**, **Temas que sigues**, **Congresos y revistas que lees**, **Tú como autor** y **En qué puedes ejecutar cosas**.
- En un formulario aparece como una línea discreta con **Cambiar**, y una app que se abre en su propia página parte de ahí para su configuración (consulta [Qué saben las apps sobre ti](/guide/apps#what-apps-know-about-you)).

Lo que ajustas en la página propia de una app se queda ahí. En las demás apps, lo que Sobre ti no contempla parte de tu última respuesta: la sede de un formulario de revisión, el límite y el tono de una respuesta a revisores, las columnas de una matriz de literatura, un repositorio o una carpeta.

Donde las palabras son solo para ti, la app las escribe en tu idioma:

- La línea de **Radar de artículos** sobre cada artículo, el resumen de **Alertas de citas** de cada frase que cita, los resúmenes de **Vigilancia de modelos nuevos** y las notas de **Radar de fechas límite** sobre cada convocatoria.
- Las ideas de **Buscador de huecos**, la revista de [Explorar](/guide/apps#explore) y las entradas del **Cuaderno de laboratorio**.
- Los tipos de cita, los veredictos, los tamaños, las búsquedas y los nombres de artículos y sedes se quedan como están escritos, para que nada de lo que los lee se rompa.

Todo lo que va a otras personas o a un artículo se queda en el idioma del artículo: revisiones, respuestas a revisores, secciones de trabajos relacionados, matrices de literatura, diapositivas, pósteres, hilos, figuras y el informe semanal.

### La página propia de una app

En la página propia de una app, **Actualizar** en la parte superior genera una nueva al momento, y los controles deslizantes contienen su configuración: **Actualizar automáticamente** (desactivado hasta que lo actives), la hora y sus preguntas.

- Bajo la página, **Antes** lista las anteriores, y cada una se abre tal como era.
- Antes de la primera, la página solo pregunta lo que la app no puede hacer sin saber (tu nombre como autor, tus sedes). **Hacer la primera** guarda tus respuestas como su configuración.
- Cuando se actualiza cada día, Configuración → Tareas programadas también la lista (consulta [Tareas programadas](/guide/tasks)).

### Radar de artículos

[Radar de artículos](/apps/t/paper-radar) te trae cada mañana los artículos nuevos de tu campo, ordenados según en qué trabajas, cada uno con una línea sobre lo que hace y por qué te importa.

![Página Hoy del Radar de artículos: los artículos del día bajo el proyecto o tema al que encaja cada uno, con Guardar, Citar, PDF, Profundizar y Probarlo en mi código](images/researchers-radar.webp)

- **Qué lee**: los artículos nuevos de arXiv en las categorías que sigues (unos cientos como máximo, enviados en los últimos tres días, más tras una pausa), los de tus temas de cualquier campo y los de las personas que sigues; también los de OpenAlex sobre tus temas (revistas y actas).
  - Un artículo que una actualización anterior ya mostró no vuelve a aparecer; uno que encontró pero quedó por debajo del corte puede volver otro día.
- **Cómo ordena**: según tus proyectos (sus nombres, descripciones y últimas sesiones), tus temas y tu perfil.
  - Por significado, con el modelo de embeddings de tu computadora, cuando [Búsqueda por significado](/settings?s=memory&find=Search%20by%20meaning) está activada; si no, por sus palabras.
  - Los artículos que guardas atraen el orden hacia ellos; los que descartas lo alejan. Los artículos de las personas que sigues siempre van primero.
- **La página**: **Hoy**, los artículos del día bajo el proyecto o tema al que mejor encaja cada uno (elige uno arriba, o **Todos**).
  - Cada tarjeta muestra dónde y cuándo salió, su título (un enlace), sus autores, qué hace en una frase y por qué es para ti.
  - Sus botones son **☆ Guardar**, **Citar** (copia su BibTeX), **PDF**, **Profundizar** (un [informe de Deep research](/apps/t/deep-research) sobre él, de unos minutos), **Probarlo en mi código** y **No es para mí** (se pliega, con **Deshacer**).
  - **Artículos guardados** lista lo que guardaste, lo más reciente primero, con **Copiar todo como BibTeX** y, para cada uno, **Citar**, **Agregar a la lista de lectura**, **Profundizar**, **Probarlo en mi código** y **Quitarlo**.
- **Probarlo en mi código** encarga a un agente probar la idea del artículo en tu propio código y medir si ayuda.
  - La página de inicio se abre con la petición escrita, sin enviar, en la carpeta que se indicó por última vez al Research sprint o al Sweep planner: revisas la carpeta y el agente, la lees y la envías.
  - El agente lee el artículo (y su código) y mira lo que tu proyecto ya probó.
  - Te muestra su plan y las horas de GPU aproximadas (o que se ejecuta en la CPU) y te pregunta por qué camino seguir antes de cualquier ejecución.
  - Compara con tu código tal como está en la rama de la que parte (y con lo mejor de tu proyecto hasta ahora).
  - Intenta explicar una mejora de otra manera antes de darla por buena, y comprueba que un cambio sin mejora realmente surtió efecto.
  - Registra lo que resultó, también cuando no ayudó.
- **Su configuración**: **Campos a seguir**, **Temas**, **Personas a seguir** y **Cuántos artículos**. Si los dejas vacíos, deduce campos y temas de tu perfil y tus proyectos.
  - **Campos a seguir**: las categorías de arXiv, por nombre o código (Information Retrieval o cs.IR, Computation and Language o cs.CL). Un campo que no es una categoría se toma como un tema. Parten de **Tus campos** en Sobre ti.
  - **Temas**: uno por línea; parten de **Temas que sigues**.
  - **Personas a seguir**: una por línea, tal como sus artículos imprimen sus nombres.
  - **Cuántos artículos**: 15 si no lo cambias, entre 5 y 40.

Una actualización le hace al modelo auxiliar una o dos preguntas rápidas (qué significa cada artículo para ti) y tarda un minuto o dos.

### Alertas de citas

[Alertas de citas](/apps/t/citation-alerts) te dice quién ha citado tus artículos desde la última vez que miró, con la frase que te cita y si se apoya en tu trabajo, lo compara o lo discute.

- **La página**: **Nueva**, las citas nuevas por artículo tuyo. Cada una muestra:
  - cómo te cita: **builds on**, **compares with**, **disputes** o **mentions**, elegido a partir de la frase por el modelo auxiliar (muestra un solo tipo arriba);
  - la frase con la mención a tu artículo marcada y una palabra sobre lo que dice de tu trabajo;
  - el artículo que cita (un enlace), sus autores, dónde y cuándo, con **Copiar la frase**.
- **Tus artículos** lista tus artículos con sus citas y cuántas son nuevas.
- **Cómo las encuentra**: te encuentra en Semantic Scholar (o en OpenAlex cuando no está disponible).
  - Usa el identificador de Sobre ti si lo indicaste (un id de OpenAlex o un ORCID), que te encuentra con exactitud, mientras que un nombre puede dar con un homónimo.
  - Toma tus artículos que tienen citas (los más citados y los más recientes, treinta por actualización) y pregunta quién ha citado a cada uno últimamente.
  - Las citas que ha visto se conservan, así que cada actualización muestra solo lo nuevo; la primera vez, solo cuentan como nuevas las del último mes.
  - Un artículo que cita sin frase es uno que el servicio no ha leído completo.
- **Cuando Semantic Scholar está demasiado ocupado** para dar las frases, OpenAlex dice quién te citó.
  - La página lo dice con claridad sobre la lista: las frases no se pudieron leer esta vez y se intentarán de nuevo en la próxima actualización.
  - Esas citas quedan pendientes de leer: la próxima actualización muestra cada una de nuevo con su frase cuando Semantic Scholar responda.
- **Su configuración**: **Tú, como autor** y **Solo estos artículos**.
  - **Tú, como autor**: tu nombre tal como lo imprimen tus artículos, o tu id de Semantic Scholar (dígitos), id de OpenAlex (A y dígitos) o ORCID. Parte de **Tú como autor** en Sobre ti, y su id se usa mientras el nombre siga siendo tuyo.
  - **Solo estos artículos**: títulos, DOI o ids de arXiv, uno por línea; vacío significa todos los tuyos.

Una vez por semana basta para la mayoría de las personas: activa **Actualizar automáticamente** o pídele a un agente que la haga semanal.

### Vigilancia de modelos nuevos

[Vigilancia de modelos nuevos](/apps/t/new-model-watch) vigila Hugging Face en busca de modelos nuevos de un tipo (rerankers, embedders y otros), los comprueba frente a tus límites y ejecuta tu propia evaluación en cada uno, para que solo te enteres de los que superan al tuyo.

- **Qué mira**: los modelos más recientes del tipo (con las palabras que indiques en sus nombres), una vez que tienen la antigüedad que dijiste (7 días si no lo cambias) y suficientes descargas para entonces; los ocho más descargados por actualización (el resto espera a la siguiente).
  - Las copias de un modelo en otro formato (GGUF, ONNX, cuantizado) se dejan fuera salvo que tus palabras las pidan.
  - Lee la página y la ficha de cada modelo para saber su licencia, su tamaño y qué es, y descarta los que tus licencias o tu tamaño excluyen.
- **Tu evaluación**: indica un comando con `{model}` donde va el nombre del modelo (`python eval.py --model {model}`), su carpeta, la puntuación que imprime (`ndcg@10`), si es mejor más alta o más baja, y tu mejor resultado hasta ahora.
  - Cada modelo nuevo que merece la pena probar se ejecuta entonces en [Experimentos](/experiments) (grupo "New-model watch", una GPU cada uno, en su cola), que te avisa cuando uno supera tu mejor resultado; la siguiente actualización lee la puntuación de cada ejecución.
  - Sin un comando, solo lista los modelos nuevos.
- **La página**: **Modelos**, cada uno con su situación, lo que dice su ficha, su tamaño, licencia, descargas y me gusta, y su puntuación; los que superan tu mejor resultado van primero. **Tu evaluación** dice qué se ejecuta, con **Abrir Experimentos**.

La situación de un modelo es una de estas: **nueva**, **evaluating**, **evaluated**, **beats** tu mejor resultado, **not run**, **omitido** o **too new**.

### Radar de fechas límite

[Radar de fechas límite](/apps/t/deadline-radar) pone las fechas límite de tus sedes en una sola cronología en tu zona horaria, te avisa antes de cada una y enlaza la convocatoria de artículos, su límite de páginas y su plantilla.

- **De dónde salen las fechas**: dos listas abiertas en GitHub, la de ccfddl y la de ai-deadlines, combinadas.
  - Una sede que ninguna lista tiene se busca en la web: busca la próxima fecha límite de la sede, lee la mejor página y hace que el modelo auxiliar anote la fecha, su zona horaria y el nombre y el año del congreso.
  - Esa fecha límite indica que se tomó de su sitio web, con un enlace a la página, para que puedas comprobarla allí.
  - Solo una sede que tampoco da la web aparece en **Congresos** como no encontrada.
  - Cada fecha límite se convierte de la zona horaria que da su convocatoria (la mayoría dice AoE, Anywhere on Earth, que es UTC−12) a la tuya, que la app toma de tu navegador.
- **La página**: **Cronología**, cada fecha límite próxima con:
  - su día y hora donde estás, qué se entrega (según lo indica la convocatoria) y dónde es el congreso;
  - la página de **Convocatoria de artículos** (la que se encontró, conservada de una actualización a otra; si no, el sitio del congreso), los enlaces de **Plantilla** y su límite de páginas;
  - cuánto falta (en el momento en que miras).
  - La próxima fecha límite de resumen o de artículo de cada sede destaca.
  - Muestra una sede arriba; **Copiar los plazos** los copia como líneas; **Mostrar las pasadas** despliega las de los últimos meses.
  - **Congresos** muestra cada sede completa, su clasificación, su próxima fecha límite y su sitio, y los nombres que ninguna lista conoce.
- **Recordatorios**: cada actualización te envía una notificación con las fechas límite en los días que indicaste (14, 3 y 1 si no los cambias), cada recordatorio una sola vez, todos en una sola notificación. Activa **Actualizar automáticamente** para que lleguen a tiempo.
- **Su configuración**: **Tus sedes** y **Recordármelo**.
  - **Tus sedes**: tal como las dices, separadas por comas (SIGIR, ACL, EMNLP, NeurIPS, The Web Conference, KDD…). Parten de **Congresos y revistas que lees** en Sobre ti.
  - **Recordármelo**: días antes, separados por comas; vacío significa sin recordatorios.
  - Para encontrar el límite de páginas y la plantilla de cada convocatoria, la busca una vez por congreso y la lee (el modelo auxiliar los anota).

### Trabajos relacionados vivos

[Trabajos relacionados vivos](/apps/t/living-related-work) mantiene una página por cada uno de tus temas que crece a medida que aparecen artículos: cada artículo resumido, con su relación indicada, agrupado en temas y con los nuevos marcados.

- **Cómo crece**: la primera vez, toma los mejores artículos de arXiv sobre cada tema y los últimos del año pasado, y los más citados de OpenAlex; después, lo que ha salido desde entonces.
  - Los artículos que citan tus artículos semilla entran para todos los temas.
  - El modelo auxiliar conserva los que una sección de trabajos relacionados debería citar, resume cada uno en una frase, dice cómo se relaciona (con el tema y con tus semillas) y lo coloca en un grupo temático.
- **La página**: **Trabajos relacionados**, cada tema con sus artículos grupo por grupo, los más recientes primero, y los que añadió la última actualización marcados como **Nueva** (elige un tema arriba).
  - Cada artículo tiene su clave de cita, **BibTeX** (copia su entrada), **Probarlo en mi código** (como en Radar de artículos) y **Sin relación** (sale del tema para siempre).
  - **Exportar BibTeX** reúne todas las entradas del tema para copiarlas. **Nuevo esta vez** lista lo que añadió la última actualización.
- **Redactar los trabajos relacionados** hace que el modelo auxiliar escriba la sección del tema en LaTeX, un párrafo por grupo temático.
  - Usa hasta unos 60.000 caracteres de tus artículos (los más recientes; dice cuántos dejó fuera), con claves `\cite` de tus artículos (una clave que no es de ninguno se elimina, y la página lo indica).
  - Se muestra con **Copiar el LaTeX** y **Copiar el .bib** cuando termina (unos minutos; sigue si te vas).
- **Su configuración**: **Temas** (uno por línea), **Artículos semilla** (títulos, ids de arXiv o DOI, uno por línea) y **Máximo de artículos por tema** (80 si no lo cambias).

### Buscador de huecos

[Buscador de huecos](/apps/t/gap-finder) cruza tus artículos con los de este mes en una zona para sacar ideas de proyecto, comprueba cada una frente a trabajos previos y la dimensiona según el cómputo que tienes. Se ejecuta desde su formulario, o un agente lo ejecuta por ti en una sesión.

![Formulario del Buscador de huecos: tus artículos, la zona, el cómputo que tienes y cuántas ideas](images/researchers-gap.webp)

- **Lo que indicas**:
  - **Tus artículos**: tu nombre como autor, que trae tus artículos más recientes y más citados, o sus títulos o ids de arXiv, uno por línea. Tu nombre parte de **Tú como autor** en Sobre ti, y el ORCID o el id de OpenAlex guardado con él te encuentra con exactitud mientras el nombre sea ese.
  - **La zona**: en palabras, o una categoría de arXiv (conversational search, cs.IR); varias separadas por comas se buscan juntas. Parte de **Tus campos**.
  - **El cómputo que tienes**: una GPU de 24 GB si no dices otra cosa; parte de **En qué puedes ejecutar cosas**.
  - **Cuántas ideas**: 5.
- **Lo que hace**: lee tus artículos y los del último mes en la zona, ordena los del mes según los tuyos y hace que el modelo auxiliar proponga ideas que los crucen.
  - Después, cada idea, de tres en tres, se comprueba frente a trabajos previos: se ejecutan varias búsquedas que la encontrarían con otros nombres en arXiv, OpenAlex y Semantic Scholar, y se añade el trabajo que cita o está relacionado con los artículos más cercanos.
  - El modelo auxiliar (el más potente) compara los más cercanos con la idea: **nueva**, **hecho en parte** o **ya hecho**, con el artículo más cercano. Una idea que la comprobación no pudo valorar dice **sin comprobar**, nunca nueva.
  - Luego vienen el primer experimento que ejecutar, lo que exige con tu cómputo y si **cabe**, **justa** o **demasiado grande**.
- **La vista**: **Ideas de investigación**, las nuevas primero (muestra un veredicto arriba), cada una con lo que cruza, por qué su veredicto, el trabajo más cercano (un enlace), el primer experimento y su coste.
  - **Planificarlo** abre la app Research sprint con la idea como pregunta; **Profundizar** es un informe de deep research sobre el trabajo cercano; **Copiar** la copia.
  - **Lo que cruzó** lista tus artículos y los del mes que usó.
- **La misma comprobación en cualquier sesión**: los agentes la usan con cualquier idea o resultado antes de seguirla o darla por nueva.
  - Tarda hasta dos minutos y se muestra como una tarjeta, **¿Es algo nuevo?**, que dice **Parece nuevo**, **Se conoce en parte**, **Ya se conoce** o **Sin valorar**, con los artículos más cercanos (cada uno un enlace a su fuente) y qué es igual y qué difiere.
  - La tarjeta contraída muestra la idea evaluada junto al veredicto. Ábrela para ver la idea completa, el resumen y los artículos.
  - No encontrar nada no es prueba de que sea nuevo.
  - Las búsquedas van a esos tres servicios, así que las sesiones confidenciales no la tienen.

## Leer y organizar artículos

Tres apps ya preparadas, en **Investigación** en [la página de Apps](/apps), te ayudan con los artículos que lees:

- La **Lista de lectura** los guarda.
- La **Matriz de literatura** compara varios en una hoja de cálculo.
- **Reproducir un artículo** comprueba que los números de un artículo se cumplen ejecutando su código.

Ábrelas allí, o pide lo que hacen en cualquier sesión (“Agrega 1706.03762 a mi lista de lectura”), y el agente las ejecuta por ti ([Pide a un agente que ejecute una app por ti](/guide/apps#have-an-agent-run-an-app-for-you)).

Encuentran un artículo sea cual sea la forma en que se lo des: un DOI, un id de arXiv, un enlace (de arXiv, de un DOI, de la ACL Anthology, de OpenReview, la página de una editorial o un PDF), su título, o un PDF que esté en esta computadora. Leen los artículos solo desde copias abiertas (arXiv, las copias abiertas que conoce OpenAlex, la propia página del artículo), nunca más allá de un muro de pago: un artículo sin copia abierta se lee a partir de su resumen, y la app lo indica.

### Lista de lectura

[La Lista de lectura](/apps/t/reading-list) se abre directamente con tus artículos y no con un formulario: es un lugar para trabajar.

![La Lista de lectura: cuántos artículos están por leer, en lectura y terminados, el cuadro de búsqueda y los artículos con su estado](images/researchers-reading-list.webp)

- **Agregar un artículo**: **+ Agregar**, luego **El artículo** (un DOI, un id de arXiv, un enlace o su título) y, si quieres, su **Proyecto**, sus **Etiquetas** (separadas por comas) y su **Estado**. **Añadirlo** lo busca y lo guarda con sus autores, año, publicación, resumen, enlaces al artículo y a un PDF abierto, y su entrada de BibTeX.
  - En la página de un artículo, en tu propio navegador, el chip **Artículo** también lo agrega, con su PDF (consulta el [modo Artículo](/guide/web#paper-mode)).
  - Un artículo que ya tienes no se agrega de nuevo (mismo DOI, id de arXiv o título): se completa lo que le faltaba, y tus notas, etiquetas y estado se quedan como estaban.
  - Si no se encuentra nada, se guarda con el título que diste y una entrada hecha a partir de él: revisa ese.
- **Buscar tus artículos**: arriba se indica cuántos tienes por leer, cuántos estás leyendo y cuántos has leído (haz clic en uno para mostrar solo esos), y en cuántos proyectos.
  - **Buscar en tus artículos** los encuentra por cualquiera de sus palabras, y **Todos**, **Por leer**, **Leyendo ahora** y **Lectura terminada** muestran un solo estado.
  - Cada artículo muestra sus autores, publicación y año, su proyecto y etiquetas (haz clic en una para mostrar solo sus artículos; su **✕** vuelve a mostrarlos todos), y **Por leer**, **Leyendo ahora** y **Lectura terminada**, para cambiar en qué punto está: **Lectura terminada** anota el día.
- **La página propia de un artículo**: haz clic en su título.
  - Tiene **Su página** y **El PDF** (o **Abrir el PDF**, para uno que esté en esta computadora), en qué estado está, su resumen, su proyecto y etiquetas (cada uno con **Guardar**), tus **Notas** (**Guardar las notas**), su BibTeX (**Copiar el BibTeX**) y **Quitar de la lista**.
  - **Reproducirlo** abre [Reproducir un artículo](#reproduce-a-paper) con el artículo ya rellenado.
- **Por proyecto**: cada proyecto con cuántos artículos tiene y cuántos has leído; haz clic en uno para mostrar sus artículos. Pon el nombre de uno de tus [proyectos](/guide/projects) y sus artículos van con ese proyecto (lo siguen cuando le cambias el nombre), o usa el nombre que quieras.
- **Más** tiene tres opciones:
  - **Importar un .bib**: pégalo, o indica la ruta de un archivo .bib de esta computadora, con un proyecto y etiquetas para los artículos que agrega. Los que ya tienes se completan, y los tuyos se conservan.
  - **Exportar un .bib**: **Los mostrados**, tal como los muestran tu búsqueda y tus filtros, o **Todas**; un archivo para descargar, o **Copiarlo**.
  - **Sincronizar con Zotero** (más abajo).
- **Hacer una matriz de literatura**: marca artículos (la casilla a su izquierda), y una barra indica cuántos elegiste, con **Hacer una matriz de literatura**, que inicia la [Matriz de literatura](#literature-matrix) con ellos, y **Borrar**.

Cuando un agente agrega un artículo por ti, su tarjeta muestra **El artículo**: el artículo tal como lo tiene ahora la lista, si era nuevo, **Abrir tu lista de lectura** y su BibTeX para copiar.

### Mantenerla al día con Zotero

**Más** → **Sincronizar con Zotero** → **Sincronizar ahora** mantiene la lista y tu biblioteca de Zotero al día.

1. La primera vez, la página te pide tu **Clave de API de Zotero**: **Obtener una** abre la página de claves de Zotero, donde creas una que pueda leer tu biblioteca (y escribir en ella, para que los artículos también vayan allí).
   - Pégala y pulsa **Guardar**: va a tu bóveda, solo para Zotero ([Guardar claves en la bóveda](/guide/connections#keep-keys-in-the-vault)).
   - **ID de usuario de Zotero** puede quedar vacío: se obtiene a partir de la clave (para la biblioteca de un grupo, escribe `groups/` y el número del grupo).
   - Después pulsa **Sincronizar ahora** otra vez.
2. Lo que hay en Zotero entra: se agregan los artículos nuevos y se completan los que ya tienes, emparejados por DOI, id de arXiv o título. Los datos de Zotero prevalecen donde difieren, y tu estado, tus notas y tu proyecto siguen siendo tuyos.
3. Los artículos que solo están aquí van a Zotero, como elementos nuevos.

Cada sincronización después de la primera mueve solo lo que cambió desde la anterior. Un artículo que eliminas en Zotero se queda aquí, sin vínculo, y nunca se vuelve a enviar. Una línea sobre tus artículos indica cuándo se sincronizó por última vez y qué hizo (“12 nuevos desde Zotero, 3 enviados a Zotero”), con **Sincronizar de nuevo**.

### Matriz de literatura

[La Matriz de literatura](/apps/t/literature-matrix) lee varios artículos lado a lado y rellena una hoja de cálculo: una fila por artículo, una columna por cada cosa que comparas, y en cada celda lo que dice el artículo, con el lugar donde lo dice (su página o sección).

- **Los artículos**: uno por línea (treinta como máximo), cada uno un DOI, un id de arXiv, un enlace, un título o un PDF de esta computadora.
  - O de tu lista de lectura: una línea como “mi lista de lectura, etiqueta: dense” (o un proyecto, o un estado: “mi lista de lectura, por leer”).
  - **Hacer una matriz de literatura** en la Lista de lectura la rellena con los artículos que elegiste.
- **Las columnas**: una por línea; **Tarea**, **Datos**, **Método**, **Métricas**, **Resultados** y **Límites** hasta que las cambies, y después las que usaste la última vez.
- **Proyecto**: el proyecto tuyo donde se guarda su hoja de cálculo. Una línea “mi lista de lectura” sin nada más toma entonces los artículos de ese proyecto.

Lee tres artículos a la vez (el artículo completo desde una copia abierta, o su resumen cuando no hay ninguna), hace que un modelo rápido rellene cada fila, escribe lo que dicen los artículos en conjunto, y guarda la matriz como una [hoja de cálculo](/guide/library#spreadsheets) en los archivos del proyecto, con una segunda hoja que enumera los artículos.

Su vista tiene tres páginas:

- **La matriz**: cuántos leyó, **Abrir la hoja de cálculo**, **Copiar como tabla**, la matriz misma, y los artículos que no pudo leer y por qué.
  - **Otra columna**: ponle nombre a una, y **Hacerlo de nuevo con eso** la ejecuta otra vez con esa columna también.
- **Artículos**: cada uno con lo que hace en una frase, y a partir de qué se leyó.
- **En todos los artículos**: dónde coinciden y dónde discrepan y qué sigue abierto, con **Copiarlo**.

### Artículos que respaldan una afirmación

Cuando escribes en el [editor de LaTeX](/guide/library#latex-documents), selecciona una frase que necesite una cita y elige **Insertar → Buscar una cita para esto**. El modelo auxiliar convierte la afirmación en búsquedas en OpenAlex y arXiv y lee los resúmenes de lo que encuentran.

- El cuadro de diálogo enumera los artículos que respaldan la afirmación, con firmeza o en parte, cada uno con el porqué en una línea, sus autores, año y publicación, y su resumen.
- **Citar** agrega el BibTeX del artículo a tu bibliografía (la entrada de doi.org o la propia de arXiv, con una clave que aún no existe) y pone el `\cite` después de la afirmación; un segundo se une al primero.
- **Añadir** solo lo agrega.
- Solo se envían la afirmación y las palabras que la rodean, nunca el resto del artículo.

El mismo editor hace más por tu artículo (consulta [Documentos LaTeX](/guide/library#latex-documents)):

- Revisa tu artículo (**Herramientas → Revisar con IA**).
- Reescribe las palabras que elijas y conserva cada comando, fórmula, `\cite` y `\ref` (**Editar → Reescribir con IA**).
- Escribe una ecuación, una tabla o un algoritmo que describas (Ctrl+K), y lee uno a partir de una imagen.
- Explica y corrige los errores de TeX, y ordena la bibliografía.

### Reproducir un artículo

[Reproducir un artículo](/apps/t/reproduce-paper) ejecuta el propio código de un artículo para ver si sus números se cumplen: encuentra el código, construye su entorno, obtiene sus datos y checkpoints, ejecuta su evaluación, compara los números con la tabla del artículo y dice lo que costó.

**Límites** parte de los que diste la última vez, y lo que guardas en Sobre ti como **En qué puedes ejecutar cosas** también llega al agente, para que elija ejecuciones que se ajusten a tu máquina.

- **El artículo** (u **O súbelo**).
- **Su código**: un enlace o una carpeta de esta computadora; si lo dejas vacío, se busca.
- **Qué reproducir**: tal como lo nombra el artículo (“Tabla 2, la fila BM25 + monoT5 en MS MARCO dev”).
- **Límites**: el tiempo, el disco y las GPU que puede usar (“Como máximo 4 horas, 100 GB de disco y 1 GPU” hasta que lo cambies).
- **Dónde trabajar**: una carpeta; una nueva para cada ejecución cuando está vacío.

Lee el artículo y busca en él su código; cuando el artículo no menciona ninguno, busca en GitHub y en la web a la vez y elige el repositorio más probable.

```mermaid
flowchart TD
  A[Artículo y su código] --> B[Configuración exacta y números a igualar]
  B --> C[Entorno limpio, datos y checkpoints]
  C --> D[Ejecutar en una porción pequeña]
  D --> E[La ejecución real]
  E --> F{¿Necesita una GPU u horas?}
  F -- sí --> G[Experimentos la ejecuta y espera]
  F -- no --> H[Comparar con la tabla del artículo]
  G --> H
  H --> I[Informe: REPRODUCTION.md]
```

1. Un modelo rápido determina la configuración exacta (los datos y la partición, el modelo y el checkpoint, los ajustes) y los números a igualar, tal como están impresos.
2. Después un agente hace el trabajo como indica la habilidad **reproduce-paper**: un entorno limpio como dice el repositorio (venv, conda o Docker), los datos y los checkpoints, una ejecución primero en una porción pequeña y luego la ejecución real.
   - Cada cambio que hace queda anotado, con su motivo, en un informe, `REPRODUCTION.md`, en la carpeta de trabajo.
3. Una ejecución real que necesite una GPU u horas pasa a [Experimentos](/guide/experiments), que espera a que haya GPU libres y guarda el registro y el log de la ejecución. La app espera a que terminen sus ejecuciones sin mantener ocupada una sesión; después un agente lee sus números y termina el informe.
4. Por último, cada número se coloca junto al del artículo: a menos de medio punto en una escala de 0 a 100 (0,005 en una escala de 0 a 1) cuenta como reproducido.

Su vista tiene tres páginas:

- **¿Se reprodujo?**: el veredicto, cuántos números se acercaron, las horas que llevó y las correcciones que hizo, su repositorio, **Abrir la carpeta**, sus ejecuciones en Experimentos y **Reintentar** cuando no se reprodujo.
  - Luego los números del artículo junto a los nuestros con la diferencia, los cercanos en verde, y la configuración tal como la da el artículo.
- **Lo que costó**: cada paso con sus minutos, y cada cambio y corrección.
- **Informe**: con **Copiar el informe**.

Ejecuta código en esta computadora y puede tardar horas: se mantiene dentro de tus límites, y cuando uno fuera a superarse se detiene e informa de lo que tiene. El código que no puede obtener, o los datos que no son públicos, los dice con claridad.

### Resaltar artículos mientras los lees

Abre el PDF de un artículo en Archivos y pulsa **Resaltar**: selecciona un pasaje, o arrastra un recuadro alrededor de una ecuación o una figura, para resaltarlo en uno de cuatro colores y escribir una nota sobre él.

- **Preguntar** le consulta a un agente solo sobre esa parte (“¿Qué dice esta ecuación?”).
- **Notas** enumera todo lo que marcaste, página por página.
- **Guardar en un proyecto** pone tus resaltados y notas en el conocimiento de un proyecto como un documento con el nombre del artículo, siempre actualizado, para que las sesiones del proyecto los encuentren.
- **Guardar en el PDF** los escribe en el archivo para otras apps.

Consulta [Leer y resaltar un PDF](/guide/files-git#read-and-highlight-a-pdf).

## Comprobar un artículo antes de enviarlo

Antes de que un artículo salga, el editor de LaTeX lo revisa como lo harían la secretaría de la sede y sus revisores: sus referencias, si te delata, sus páginas y fuentes, las partes que pide la sede y los números de sus tablas. Abre tu artículo (un documento LaTeX, entre los archivos de su proyecto: los detalles del proyecto → **Archivos**) y elige **Herramientas → Comprobar antes de enviar**.

![La ventana Comprobar antes de enviar: la sede elegida y los hallazgos en grupos, cada uno marcado como Hay que corregir, Comprobar o Para tu información](images/researchers-check.webp)

1. Elige adónde va: **ACL Rolling Review** (un artículo largo o corto; **EMNLP** y **NAACL** reciben artículos a través de él), **SIGIR** (completo o corto), **CIKM**, **WSDM**, **TheWebConf**, **KDD**, **NeurIPS**, **ICLR**, **ICML**, **AAAI**, **Una revista de IEEE**, **Una revista de ACM** u **Otros**, con un límite de páginas y **Revisión anónima** a tu elección.
   - Una línea debajo dice lo que pide la sede: su límite de páginas, lo que no cuenta para él, si revisa de forma anónima y las partes que exige.
   - Las sedes cambian sus reglas cada año, así que la línea también enlaza con la convocatoria.
   - La comprobación recuerda la sede de cada artículo y, la primera vez, elige la que indica el propio estilo del artículo.
2. **Comprobar** compila el artículo, lee su PDF, busca sus referencias en línea y muestra lo que encuentra a medida que llega.
   - Solo se envían los títulos, los DOI y los ids de arXiv de las referencias, a Crossref, arXiv, OpenAlex, Semantic Scholar y DBLP. Lo que dijeron los servicios se conserva unos días, y el que no respondió se nombra debajo de los hallazgos.
   - OpenAlex y Semantic Scholar responden con más facilidad a los programas si tienes una clave gratuita propia: añádela en [Claves](/apps/connected?tab=keys) como OPENALEX_API_KEY (para api.openalex.org) o SEMANTIC_SCHOLAR_API_KEY (para api.semanticscholar.org), y la comprobación la usará.

Lo que encuentra se organiza en cinco grupos, y cada hallazgo se marca como **Hay que corregir**, **Comprobar** o **Para tu información**:

- **Referencias**: claves citadas que no están en ninguna entrada de la bibliografía (o citadas con otras mayúsculas que las de su entrada), entradas que nunca se citan, el mismo artículo con dos claves y entradas sin lo que necesita su tipo (la revista de un artículo, las actas de una ponencia, un año).
  - Cada entrada citada se busca por su DOI, su id de arXiv o, si no, su título, y se compara con lo que figura en los servicios: su título, sus autores, su año y dónde apareció.
  - Se busca una versión publicada de cada preprint, que los revisores esperan que cites.
  - De un artículo que no se encuentra en ninguna parte se dice que quizá no exista: compruébalo tú mismo, porque los servicios también pueden pasar cosas por alto.
- **Anonimato**, cuando la revisión es anónima:
  - tus nombres, cuando la plantilla está en su versión final (las de ACL, NeurIPS, ICML, ICLR y acmart tienen una versión anónima);
  - las notas **\thanks** y una sección de agradecimientos;
  - enlaces que pueden nombrarte a ti o a tu laboratorio (tu propio repositorio, una página personal) y «nuestro trabajo anterior» junto a una cita;
  - los campos Author y Title del propio PDF.
- **Formato**: las páginas que cuentan para el límite (hasta donde empiezan las referencias, o las partes que la sede no cuenta, como las Limitations de ACL), las páginas de las referencias y el total de páginas donde la sede pone tope.
  - Fuentes Type 3 y fuentes no incrustadas.
  - Cambios en los márgenes, las fuentes y el espaciado de la plantilla, y **\vspace** negativos (como indicios: algunos están permitidos).
  - Referencias y citas que aparecen como ??; marcas **TODO**, **XXX** y **\todo**; líneas que se salen mucho del margen y los errores, cuando no se puede compilar.
- **Partes obligatorias**: un resumen y lo que pida la sede: la sección Limitations de ACL, el Paper Checklist de NeurIPS (y sus respuestas que siguen en **\answerTODO**), el Impact Statement de ICML, la declaración de uso de IA de ICLR, la declaración de GenAI de CIKM, los Index Terms de IEEE, los conceptos CCS y las palabras clave de ACM.
- **Números**: consulta [Números que coinciden con tus ejecuciones](#numbers-that-match-your-runs).

El botón con el archivo y la línea de un hallazgo lo muestra en el código fuente. Donde un cambio es seguro, **Corregir** lo hace:

- la entrada tal como la listan los servicios, con la misma clave, para que tus citas sigan igual (**La entrada** la muestra primero);
- la versión publicada de un preprint y la plantilla cambiada a su versión anónima;
- los agradecimientos comentados, el campo Author del PDF vaciado y una nota **\todo** quitada;
- la negrita movida y una tabla actualizada.

Una corrección es un cambio en el editor como cualquier otro: **Deshacer** la revierte y **Guardar** la conserva como una versión nueva. Donde ningún cambio es seguro, **Preguntar al agente** se lo pide al agente que está junto al editor, con el hallazgo en la solicitud; **Pedir al agente que los corrija** se los pide todos a la vez.

**Añadir como comentarios** coloca los hallazgos abiertos sobre sus palabras como comentarios del documento (consulta [Documentos LaTeX](/guide/library#latex-documents)), de modo que tú, las personas con quienes compartes el artículo y los agentes veáis cada uno dónde está. Si vuelves a comprobar, te dice cuántos se han corregido desde la última comprobación, cuántos quedan y cuántos son nuevos; **Añadir como comentarios** entonces resuelve los comentarios de los corregidos.

Los agentes ejecutan la misma comprobación en un artículo que hayas conservado o en un proyecto LaTeX tuyo: “comprueba mi artículo para ACL antes de enviarlo”.

### Números que coinciden con tus ejecuciones

La comprobación lee todas las tablas del artículo, número por número:

- **Negrita en el mejor valor.** En cada columna, la negrita debe marcar el mejor valor.
  - Qué sentido es mejor lo dice el encabezado de la columna: pérdida, error, latencia o perplejidad, cuanto más bajo; exactitud, F1, nDCG o BLEU, cuanto más alto; una flecha (↓ o ↑) lo dice sin rodeos.
  - Donde el encabezado no lo dice, se toma como mejor el valor más alto, y el hallazgo lo indica.
  - La negrita en el mejor de cada bloque de filas (entre dos reglas), los empates y las tablas con sus métricas en filas están bien. **Mover la negrita** la pone en el mejor valor.
- **Tablas creadas por Experimentos.** Una tabla que pones en el artículo desde [Experimentos](/experiments) (**Crear una tabla** y luego **Incluirla en un documento LaTeX**) tiene encima una línea `% hydor:table …`.
  - La comprobación la recalcula a partir de sus ejecuciones tal como están ahora, y señala cada número que ha cambiado desde entonces y las marcas de significancia que han aparecido o desaparecido.
  - **Actualizar la tabla** pone la nueva.
- **Las demás tablas.** Sus números se buscan en las ejecuciones terminadas del proyecto del artículo (o de su carpeta), redondeados como los redondea la tabla y también como porcentajes. Cuántos se encontraron se indica como información, nunca como un problema: un número puede venir de otro artículo o de una ejecución hecha en otro lugar.
**En las respuestas de un agente.** Los números que un agente indica sobre tus ejecuciones se comprueban igual que los lees tú: cada uno que leyó del registro de una ejecución o de una puntuación aparece subrayado y enlaza con esa ejecución, y un decimal que ningún registro tiene, junto a una métrica que sí lo tiene, se marca con un **?** atenuado. El tema Experimentos explica cómo.

### El paquete de arXiv

**Exportar → Paquete de arXiv (.zip)**, en la parte superior de un documento LaTeX abierto (en un teléfono, **Más** (⋯) → **Descargar como**), crea un .zip del artículo guardado para subirlo a arXiv, que publica el código fuente tal como lo envías. Lo que hará aparece marcado:

- **Quitar los comentarios**, de forma segura: `\%` se queda, y también lo que TeX toma tal cual (texto verbatim, listings, **\verb**, las direcciones de **\url** y **\href**). Los bloques `\begin{comment}` se van y, con **Quitar también los bloques \iffalse … \fi**, esos también.
- **Solo los archivos que usa el artículo**: las imágenes que muestra **\includegraphics**, los archivos que lee, sus propios estilos y clases.
- **Añadir el .bbl y dejar fuera el .bib**: la bibliografía tal como se compiló aquí, que es la que usa arXiv. Desmárcalo para enviar el .bib y dejar que arXiv ejecute BibTeX.
- **Incluir los archivos \input y \include en main.tex** y **Poner \pdfoutput=1 al principio** (la forma antigua de arXiv de pedir pdfLaTeX), cuando los marcas.

Los nombres con espacios reciben guiones, y el código fuente los sigue. **Crear el paquete** compila el paquete tal como está, en el mismo entorno aislado que cualquier documento, para ver que se genera bien, y lo descarga.

El diálogo dice qué contiene, qué se dejó fuera o se renombró, cómo se compiló, su tamaño frente al límite de 50 MB de arXiv y qué procesador elegir en arXiv. Recuerda tus elecciones.

### Versión final, otra plantilla y tu artículo en las apps

**Herramientas → Tu artículo** tiene el resto:

- **Prepararlo para la versión final** le pide al agente que está junto al editor la versión final, escrita a partir de las reglas de la sede: la versión final de la plantilla, los autores y sus afiliaciones de vuelta, los agradecimientos de vuelta, el bloque de copyright o de derechos, lo que añade la versión final y su límite de páginas.
  - Dale los autores, sus afiliaciones y los agradecimientos si no están en el código fuente.
- **Pasar a otra plantilla** le pide al agente que pase el artículo a la plantilla de otra sede (o a LNCS de Springer, a la de Elsevier o a un artículo simple), como su versión para revisión o su versión final, conservando sus palabras, figuras, tablas y referencias.
- **Paquete de arXiv (.zip)**, como se ha explicado antes.
- **Revisarlo como lo harían los revisores**, **Responder a las revisiones** y **Crear una charla, un póster y un hilo** abren esas apps con tu artículo ya cargado (su PDF o, para la charla, la carpeta de sus fuentes): consulta [Revisa, responde y presenta tu artículo](#review-answer-and-present-your-paper).

Lo que aún no está guardado se guarda primero, de modo que cada una recibe el artículo tal como lo ves.

## Demostraciones: comprobarlas con Lean

[Lean](https://lean-lang.org) es un verificador de demostraciones: un programa que lee una demostración escrita en su propio lenguaje y solo la acepta si cada paso se sigue del anterior, de modo que una demostración que acepta es correcta. Los agentes escriben demostraciones con palabras que se leen bien y que son erróneas; con Lean pueden comprobarlas.

![Configuración → General → Lean (verificador de demostraciones): qué hace, su tamaño y el botón Configuración](images/researchers-lean.webp)

### Configurarlo

**Configurarlo** una sola vez, en [Configuración → General → Lean (verificador de demostraciones)](/settings?s=general&find=Lean%20%28proof%20checker%29):

| Paso | Descarga | En tu computadora | Notas |
| --- | --- | --- | --- |
| **Configuración** | unos 620 MB | unos 3 GB | Si ya tienes tu propio Lean, se usa el tuyo y nunca se modifica. |
| **Añadir Mathlib** | unos 600 MB | unos 8 GB una vez descomprimido (unos 11 GB con el propio Lean) | Deben estar libres 10 GB; tarda unos minutos y necesita git. |

La mayor parte de las matemáticas reales necesita **Mathlib**, la gran biblioteca de Lean.

- Comprobar un archivo que importa todo Mathlib tarda unos segundos (cerca de medio minuto la primera vez después de encender la computadora), y un veredicto tarda unas tres veces más.
  - Mientras se ejecuta usa de 6 a 8 GB de memoria, la mayor parte para los propios archivos de Mathlib.
  - Un archivo que importa solo las partes que necesita es mucho más ligero.
- **Quitar** en el menú de la fila elimina lo que añadió la app.
- Un proyecto de Lean tuyo que usa Mathlib conserva su propia copia, como de costumbre: la que añade la app es para archivos sueltos y fragmentos.
  - Obtén la copia de un proyecto una sola vez, con `lake exe cache get` en su carpeta (unos 8 GB más por proyecto).
  - Hasta entonces la app no ejecuta nada en él y lo indica, en lugar de descargarla sin que lo pidas o de compilar Mathlib desde el código fuente durante horas.
- Un agente que encuentra que falta Lean te lo pregunta en una tarjeta, con el tamaño, antes de descargar nada.
- Un proyecto que pide otra versión de Lean descarga esa versión la primera vez.

### Qué hacen los agentes con ello

Los agentes comprueban una demostración mientras la escriben, buscan en las bibliotecas de Lean lo que ya está demostrado y dan un veredicto.

- **La búsqueda** pasa por [Loogle](https://loogle.lean-lang.org), para nombres y patrones, y por [LeanSearch](https://leansearch.net), para palabras corrientes. Son dos servicios públicos, así que lo que buscan los agentes sale de tu computadora; una [sesión confidencial](/guide/sessions#keep-a-session-confidential) comprueba demostraciones pero no busca.
- **Cada resultado** enlaza con la página del lema en la documentación de Mathlib.
- **Antes de apoyarse en un lema**, un agente puede comprobar que su nombre existe en el Lean y el Mathlib de tu computadora (esto tarda unos segundos y necesita Mathlib), ya que los servicios conocen un Mathlib reciente.
- **Comprobar un archivo de Lean ejecuta el código escrito en él**, por lo que nunca se hace en modo Planificar.
  - Donde el agente te preguntaría antes de ejecutar un comando, la comprobación se ejecuta en un entorno aislado que la limita a la carpeta de la sesión y sin red.
  - En una computadora que no tenga uno, se te pregunta primero.

### Primero se acuerda el enunciado

Lean solo puede decir que una demostración encaja con el enunciado tal como está escrito, y un enunciado escrito en Lean puede diferir de lo que querías decir (un número entero donde querías un real, “menor que” en lugar de “menor o igual que”, una hipótesis que nunca puede cumplirse).

```mermaid
flowchart TD
  A[Pides una demostración] --> B[El agente escribe el enunciado en Lean]
  B --> C[Lo repite en matemáticas corrientes y enumera las diferencias]
  C --> D{Tu respuesta}
  D -- No exactamente --> B
  D -- Dice lo que quiero decir --> E[El agente anota el pin del enunciado]
  E --> F[Escribe la demostración y Lean la comprueba]
  F --> G{Veredicto}
  G -- Demostrado --> H[Listo: no queda nada sin demostrar]
  G -- Espacios señalados --> F
```

Así que, antes de demostrar, un agente hace cuatro cosas:

1. Escribe el enunciado en Lean.
2. Te lo repite en matemáticas corrientes a partir únicamente del texto de Lean.
3. Enumera en qué se diferencia de lo que pediste.
4. Espera a que respondas **Dice lo que quiero decir** o **No exactamente**.

No cambia un enunciado acordado sin volver a preguntarte.

### El veredicto y su pin

**El veredicto** es uno de dos:

- **Demostrado**: el archivo se compila sin errores, no se ha omitido nada, cada teorema se apoya solo en los tres supuestos estándar de Lean y el verificador del núcleo de Lean acepta cada paso.
- **Demostrado salvo por huecos señalados.** Un **sorry** es la palabra de Lean para “demostración omitida”: un archivo que contiene uno puede compilar, pero todavía no hay nada demostrado en él.

**Qué se demostró y su pin.** El veredicto muestra además lo que enuncia cada teorema tal como Lean lo lee (cada número con su tipo, de modo que un número entero no pueda pasar por un real), y las definiciones propias en las que se apoya el enunciado.

Con él viene un **pin**: doce letras y dígitos calculados a partir del enunciado.

- El pin sigue igual sea cual sea la forma de escribir la demostración, la disposición del archivo y los nombres de las variables.
- Cambia cuando cambia el enunciado (se añade una hipótesis, se relaja una cota, se debilita una conclusión) o cuando una de esas definiciones dice algo distinto.
- Una vez que has acordado un enunciado, el agente anota su pin y comprueba la demostración con él, de modo que un enunciado cambiado después falla, aunque el nuevo esté demostrado.
- El veredicto sigue sin poder decir si el enunciado es el que querías decir: eso es lo que tú acuerdas.
- Un Lean o un Mathlib más reciente puede leer el mismo texto de forma algo distinta y dar otro pin.

### Como comprobación de un objetivo

Toda sesión tiene un comando para el mismo veredicto, **leancheck**. Define un [objetivo](/guide/goals) cuya comprobación por comando sea `leancheck Proofs/Main.lean --theorem main_theorem@3fa2c1d9ab12` (el nombre del teorema, luego **@** y el pin del enunciado que acordaste) y el agente sigue trabajando hasta que ese enunciado quede demostrado.

- Con un nombre solo (`--theorem main_theorem`) se comprueba el teorema de ese nombre sea cual sea su enunciado, y sin `--theorem`, todos los teoremas del archivo.
- Con `--allow-sorry`, que deja pasar una demostración inacabada, un teorema que aún tiene un hueco se muestra como **espacio**, nunca como **ok**.

El comando termina con un código:

| Código | Significado |
| --- | --- |
| 0 | Verificado |
| 1 | No verificado |
| 2 | La pregunta es incorrecta: no existe ese archivo o teorema, o un pin está mal escrito |
| 3 | Un enunciado ya no es el fijado |

### En el editor de LaTeX

Tres entradas en **Herramientas** piden un trabajo al agente que está junto al editor. Las tres solo colocan la petición en el cuadro: tú la lees y la envías.

- **Herramientas → Comprobar una demostración…** le pide que repase la demostración que está en el cursor (o las líneas que hayas seleccionado) y la informe hueco por hueco con números de línea: si se sostiene tal como está escrita, si se sostiene una vez rellenados los huecos, o si falla.
- **Herramientas → Formalizar en Lean…** le pide que enuncie ese teorema en Lean y que acuerde el enunciado contigo antes de demostrarlo.
- **Herramientas → Explorar una conjetura…** le pide que investigue la afirmación que hay allí (véase más abajo).

Comprobar una demostración escrita en palabras no necesita Lean.

### Explorar una conjetura

Cuando tienes una intuición, un patrón o una afirmación en matemáticas y quieres saber si merece tu tiempo, usa **Herramientas → Explorar una conjetura…** o pídelo en cualquier sesión. El agente:

1. Enuncia exactamente la afirmación.
2. Busca un contraejemplo: los casos límite y luego una búsqueda por computadora en un rango indicado, con aritmética exacta.
3. Calcula los casos pequeños, busca los números y comprueba si ya se ha hecho.

Termina con una de tres respuestas: falsa, con un contraejemplo; conocida, con indicación de dónde; o abierta hasta donde puede saber, con el rango en el que se cumple. Los casos pequeños nunca demuestran nada, y lo dice.

Las sucesiones de números enteros las busca en la [OEIS](https://oeis.org), la enciclopedia en línea de sucesiones de enteros, con la herramienta oeis_lookup. Lo que se busca se envía a oeis.org (una sesión confidencial no tiene esa herramienta), y una coincidencia en unos pocos términos es solo una pista. Esto no necesita Lean.

### Un tablero de lemas

Para una cadena de resultados, como los lemas de una sección de un artículo, el agente acuerda primero contigo cada enunciado y fija cada uno, los escribe todos en Lean con las demostraciones omitidas, y mantiene un tablero en el proyecto: cada resultado, su pin, en qué se apoya y en qué punto está.

Después los demuestra empezando por los que no se apoyan en ningún otro o, cuando quieres que se hagan en paralelo, los reparte como una [Campaña](/guide/engineering#campaigns-a-big-change-in-many-parts), un resultado por parte. El conjunto cuenta como demostrado solo cuando lo está cada uno, sin ningún hueco.

## Revisar, responder y presentar tu artículo

Cuatro apps listas para usar, en **Escritura** en [la página de Apps](/apps), te ayudan con tu propio artículo:

- El **Simulador de revisores** revisa tu borrador como lo harían los revisores de una sede.
- La **Mesa de trabajo de la respuesta a revisores** redacta tu respuesta a las reseñas que recibiste.
- **Del artículo a la charla, el póster y el hilo** crea con qué presentarlo.
- El **Médico de figuras** deja sus gráficos listos para imprimir.

Las tres primeras leen tu artículo desde un PDF, un archivo .tex o la carpeta de un proyecto LaTeX de esta computadora, un enlace, o un documento LaTeX que guardaste (pega su dirección); **O súbelo** toma un PDF en su lugar.

### Simulador de revisores

[El Simulador de revisores](/apps/t/reviewer-simulator) revisa tu borrador antes que los revisores reales, con el propio formulario y las puntuaciones de la sede, y enumera lo que probablemente te pedirán, lo más peligroso primero.

![El formulario del Simulador de revisores: tu artículo, la sede, cuántos revisores y en qué centrarse](images/researchers-reviewer.webp)

- **Tu artículo**.
- **La sede**: **ACL Rolling Review**, **SIGIR**, **NeurIPS**, **ICLR**, **ICML**, **KDD**, **CIKM**, **WSDM**, **TheWebConf**, **Una revista** u **Otros**, cada una con su formulario de 2025.
- **Cuántos revisores**: de 1 a 5; 3 si no lo cambias.
- **Algo en lo que centrarse**.

Tu sede, tal como la elegiste por última vez, aparece de nuevo la próxima vez. Un artículo que no se puede leer (sin copia abierta, un PDF sin texto) detiene la ejecución de inmediato y lo indica, con la forma de darlo de otra manera: su PDF con **O súbelo**, la ruta de su archivo .tex o de su carpeta LaTeX, o su id de arXiv o un enlace.

Reúne a los revisores, cada uno con su propio enfoque, y cada uno rellena el formulario de la sede, en paralelo:

1. El experto en el método.
2. El experto en el área.
3. Un empirista escéptico.
4. Un lector cuidadoso de un campo vecino.
5. Un revisor de reproducibilidad.

Después, un presidente de área escribe la metarrevisión con el resultado probable, y las debilidades se ordenan según la probabilidad de que hundan el artículo. Las reseñas vienen de un modelo: encuentran los puntos débiles antes que los revisores reales y no son una predicción de la decisión.

Su vista tiene cuatro páginas:

- **Las revisiones**: la sede, el resultado probable, la puntuación global media y, después, cada reseña con su revisor y enfoque, puntuaciones, resumen, puntos fuertes, debilidades y preguntas.
- **Metarrevisión**: con **Copiarlo** y **Copiar todas las reseñas**; luego **Lo que podría hundirlo, lo más peligroso primero**, cada debilidad con su motivo, su probabilidad y qué la corrige.
- **Líneas base y ablaciones**: lo que pedirán los revisores, por qué y el trabajo que supone.
  - **Ejecutar estos…** bajo la lista abre la página de inicio con una petición para que un agente los ejecute, para que elijas la carpeta del código de tu artículo y el agente, la leas y la envíes.
- **Antes de enviar**: una lista para ir marcando y **Responde estas reseñas**, que inicia la Mesa de trabajo de la respuesta a revisores con ellas, para ensayar tu réplica.

### Mesa de trabajo de la respuesta a revisores

[La Mesa de trabajo de la respuesta a revisores](/apps/t/rebuttal-workbench) redacta tu respuesta a las reseñas que recibiste, punto por punto, dentro del límite de la sede.

- **Las revisiones**: pégalas todas, cada una bajo su revisor (“Reviewer 1”, “R2”, el “Reviewer xYz1” de OpenReview…).
- **Tu artículo** (o **O súbelo**): opcional, para que las respuestas remitan a sus secciones.
- **El límite**: tal como lo fija la sede, en caracteres o palabras, por revisor, por punto o en total (“2.500 caracteres por revisor” hasta que lo cambies).
- **Tono**: **Cortés y firme**, **Cordial y agradecido** o **Breve y directo**.
- El límite y el tono parten de los que indicaste la última vez.

Trabaja por pasos:

1. Divide las reseñas por revisor, extrae los puntos de cada una en paralelo y fusiona el mismo punto planteado por varios revisores.
2. Clasifica los puntos: mal leídos (tu artículo ya los responde), necesitan un experimento, necesitan palabras (una aclaración, una justificación, una cita) o menores.
3. Busca lo que dice tu artículo sobre cada uno, redacta cada respuesta dentro de su parte del límite y reúne la réplica, contada frente al límite.

Una respuesta que necesita un resultado nuevo deja [marcadores] para que los rellenes: nunca se inventa resultados.

Su vista tiene tres páginas:

- **Puntos planteados**: la réplica en una línea; **Todos los puntos**, **Mal leídos**, **Necesitan un experimento**, **Necesitan palabras** y **Menor** muestran un solo tipo. Cada punto tiene quién lo planteó, con sus palabras, su borrador de respuesta, su longitud frente a su parte y **Copiar**.
- **Por hacer**: los experimentos que ejecutar y los cambios que hacer en el artículo, para ir marcándolos. **Ejecutar estos…** bajo los experimentos abre la página de inicio con una petición para que un agente los ejecute, que envías cuando hayas elegido la carpeta del código de tu artículo.
- **Réplica completa**: la respuesta a cada revisor frente al límite, y **Copiar toda la réplica**.

### Del artículo a la charla, el póster y el hilo

[Del artículo a la charla, el póster y el hilo](/apps/t/paper-to-talk) crea con qué presentar tu artículo: diapositivas con sus figuras y ecuaciones reales, con tiempos y con lo que hay que decir; un póster A0; publicaciones para X, Bluesky y LinkedIn; y una página del proyecto.

- **Tu artículo**: lo mejor es la carpeta de su proyecto LaTeX, por sus figuras; si es de arXiv, se descarga su código fuente para obtenerlas.
- **La duración de la charla, en minutos**: 15 si no lo cambias.
- **Público**: **Investigadores del campo**, **Investigadores de otros campos** o **Público general**.
- Qué crear: **Diapositivas**, **Un póster A0**, **Un hilo (X, Bluesky, LinkedIn)** y **Una página del proyecto**.
- **Proyecto**: el proyecto tuyo en el que se guarda lo que crea.

Un artículo que no se puede leer detiene la ejecución de la misma manera, indicando cómo darlo de otra forma. Planifica la charla (más o menos una diapositiva por minuto, una idea cada una, desde el problema hasta la conclusión), y un programa reparte los minutos para que sumen la duración.

Después crea lo que pediste en paralelo:

- Las diapositivas, que editas y presentas desde los archivos del proyecto ([Diapositivas](/guide/library#slides)).
- El póster como documento LaTeX ([Documentos LaTeX](/guide/library#latex-documents)).
- Las publicaciones.
- La página del proyecto, lista para que la publiques ([Publicar una página](/guide/library#publish-a-page)).

Su vista tiene tres páginas:

- **Lo que se creó**: el mensaje de la charla y una frase de apertura, y luego cada cosa creada, con **Abrir**.
- **La charla**: la charla como una sola tira, cada diapositiva tan ancha como sus minutos, y luego cada diapositiva con sus minutos, título, puntos, figura, ecuación y lo que hay que decir.
- **Hilo**: **X**, **Bluesky** y **LinkedIn** muestran las publicaciones de cada uno, numeradas, cada una con **Copiar**, y **Copiar el hilo**; la única publicación de LinkedIn tiene **Copiar la publicación**.

### Médico de figuras

[El Médico de figuras](/apps/t/figure-doctor) deja los gráficos de tu artículo listos para imprimir: tan anchos como la columna, con la fuente del artículo, en colores que los lectores daltónicos pueden distinguir, guardados como PDF vectoriales con sus fuentes incrustadas, todo con un solo archivo de estilo.

- **Tu código de gráficos**: un script, un cuaderno o una carpeta de ellos en esta computadora, hechos con matplotlib o seaborn.
- **La plantilla de la sede**: **ACL, EMNLP, NAACL**, **ACM (SIGIR, KDD, CIKM, WSDM, TheWebConf)**, **IEEE**, **ICML**, **NeurIPS, ICLR**, **Springer LNCS** u **Otro (indica el ancho)**. Esta, **O el ancho en pulgadas** y **La fuente del artículo** parten de tus últimas respuestas.
- **Ancho**: **Una columna** o **Ambas columnas**.
- **O el ancho en pulgadas**: para otra plantilla.
- **La fuente del artículo**: **Como la plantilla**, **Times New Roman**, **Computer Modern**, **Linux Libertine** o **Helvetica**.

Un programa calcula el estilo (el ancho en pulgadas, la fuente y sus tamaños, una paleta para lectores daltónicos), y un agente modifica tus scripts donde están, tras copiar cada uno a su lado (name.orig.py) y conservar una imagen de cada figura tal como era.

Después, cada script usa un solo archivo de estilo, `paper.mplstyle`, a su lado; cada figura se guarda como PDF vectorial y se comprueban sus fuentes: todas incrustadas, ninguna de Type 3, que muchas sedes rechazan. Ejecuta tus scripts, así que necesita lo que ellos necesitan en esta computadora (Python, matplotlib y sus datos).

Su vista tiene tres páginas:

- **Antes y después**: el tamaño, la fuente y los colores que usó, y luego cada figura como era y como es ahora, con **Abrir el PDF** y lo que cambió.
- **Archivo de estilo**: `paper.mplstyle`, con **Copiarlo** y cómo usarlo.
- **Qué cambió**: cada cambio y lo que encontró la comprobación de fuentes.

Los agentes de tus sesiones también conocen estos oficios, gracias a las habilidades que vienen con Hydor (**peer-review**, **reproduce-paper** y **figures-for-papers**: consulta [Habilidades](/guide/skills)): pídele a uno que revise un artículo contigo, que responda a un revisor o que arregle una sola figura, y trabaja de la misma manera.

## Gestiona el trabajo de tu laboratorio

Tres apps listas para usar, en **Laboratorio** dentro de la página [Apps](/apps), ayudan con el trabajo diario de un laboratorio:

- **Banco de anotación**: etiquetar datos y comprobar un modelo con tus etiquetas.
- **Sprint de investigación**: probar una idea en tu propio código, desde las hipótesis hasta un informe.
- **Planificador de barridos**: optimizar los ajustes de un modelo.

El sprint y el barrido ejecutan sus trabajos en [Experimentos](/guide/experiments), así que necesitan que haya una computadora (o un clúster) con GPU. La pestaña **Investigación** de un proyecto es donde ves lo que ellos y tus otros agentes hicieron durante la noche, qué necesita tu atención y cómo cambió la puntuación (consulta [Investigación](/guide/projects#research)).

### Banco de anotación

**Banco de anotación** hace que tú y un modelo etiqueten la misma muestra de textos, para que veas dónde no coinciden y hasta qué punto se puede confiar en el modelo con el resto. Ábrelo desde **Apps** y completa:

- **Las etiquetas**, separadas por comas: hasta nueve, una para cada tecla del 1 al 9.
- **Cómo etiquetar**: tus pautas, con tus propias palabras; el modelo etiqueta con ellas también.
- Los textos, de una de estas tres maneras:
  - **un archivo CSV o de líneas JSON**;
  - **un conjunto de datos de Hugging Face** por su nombre (como stanfordnlp/imdb) o su dirección, con **Su división** cuando tiene varias (y su configuración antes de una barra, como plain_text/test);
  - textos pegados, uno por línea.
- **La columna con el texto** se encuentra sola (una llamada text, review o sentence; si no, la que tenga los textos más largos): indícala cuando la elección sea incorrecta.
- **Cuántos etiquetar**: se toman al azar, 100 si no lo cambias, como máximo 1.000.

Lee los textos (un conjunto de datos, a través del servidor de datasets de Hugging Face, con unas pocas páginas de filas de lugares al azar), toma la muestra en orden aleatorio y hace que el modelo auxiliar los etiquete de veinte en veinte, cada uno con una breve razón. La página de la ejecución es entonces donde trabajas:

- **Etiquetado**: un texto cada vez, con un botón grande para cada etiqueta.
  - Pulsa uno, o su tecla (**1** a **9**): solo entonces aparece la etiqueta del modelo, en una línea sobre el siguiente texto (con su razón cuando no coinciden), de modo que nunca te influye.
  - **Omitir por ahora** (**S**) manda un texto al final, **Cambiar** (**Z**) deshace el último, y una nota (**N** para empezar una) se queda con su texto.
  - La barra muestra cuánto llevas.
- **Desacuerdos**: cada texto que tú y el modelo etiquetaron de forma distinta, con tu etiqueta y tus notas junto a la etiqueta y la razón del modelo. **Etiquetarlo de nuevo** lo devuelve a **Etiquetado**.
- **Acuerdo**: cuántas veces diste la misma etiqueta, la κ de Cohen y lo que daría el azar por sí solo, y la matriz de confusión: tus etiquetas a lo largo del lado, las del modelo en la parte superior.
  - κ es el acuerdo más allá de lo que daría el azar por sí solo: 1 es perfecto, 0 no mejor que el azar, por encima de 0,6 sustancial.
- **Exportar**: **CSV** o **Líneas JSON** descarga los textos que etiquetaste, cada uno con tu etiqueta, la del modelo y su razón, y tus notas. **Quitar sus textos** elimina los textos y las etiquetas de un conjunto.
  - **Publicar en Hugging Face** crea allí un conjunto de datos propio (privado, a menos que elijas **Todos**), con los datos y una ficha que explica cómo se etiquetó, con tus pautas y qué tan bien coincidieron tú y el modelo.
  - Necesita un token de Hugging Face con permiso de escritura: la app funciona sin él en el resto de los casos, así que la primera vez que publicas te lo avisa. Añádelo debajo del formulario de la app (**Token de Hugging Face**, marcado como opcional) o en **Apps → Apps conectadas → Claves** como HF_TOKEN.

Cada conjunto es una ejecución propia, y conserva sus textos y tus etiquetas como los registros de la app: la página de la app lista tus conjuntos entre sus últimas ejecuciones, y cada uno se abre donde lo dejaste.

### Sprint de investigación

**Sprint de investigación** lleva una pregunta de investigación por un sprint corto sobre tu propio código, y tú apruebas cada paso.

![El formulario del Sprint de investigación: la pregunta, el repositorio, lo que debería saber, las horas de GPU y cuántas hipótesis](images/researchers-sprint.webp)

Completa:

- **Tu pregunta de investigación**.
- **El repositorio**: un repositorio de Git en esta computadora; empieza con el último que indicaste.
- **Lo que debería saber**: la métrica que importa, la línea base y sus números, cómo entrenar y evaluar, qué no cambiar.
- **Horas de GPU que puede usar**: 8 si no lo cambias, para todas sus ejecuciones juntas.
- **Cuántas hipótesis**: de una a cinco.

Lo que guardas en Sobre ti como **En qué puedes ejecutar cosas** llega al modelo que propone las hipótesis y al agente que planifica las ejecuciones, para que se ajusten a tu máquina. Después:

1. El modelo auxiliar propone hipótesis a partir de tu pregunta y del README del repositorio, cada una con lo que la respaldaría y lo que iría en su contra, y el experimento que la prueba. A continuación se comprueba cada una frente a trabajos previos, como hace el Buscador de huecos con sus ideas, y el trabajo anterior más cercano la acompaña; si una ya es conocida, lo indica.
2. Con **Quiero aprobar cada paso** marcado (lo está a menos que lo desmarques), la ejecución te espera: conserva las hipótesis, o escribe las que quieras probar en su lugar, una por línea. Bajo cada hipótesis está el trabajo anterior más cercano que se encontró. La pregunta aparece en la página de la ejecución, en tu bandeja de entrada y como aviso.
3. Un agente crea un worktree del repositorio en una rama nueva (sprint/…), junto a tu copia de trabajo, que nunca modifica. Allí escribe el plan (SPRINT.md) y el código que necesitan las ejecuciones, hace commit de ambos y enumera las ejecuciones: una de línea base y una por cada hipótesis, con semillas. Las que superarían tus horas de GPU se dejan fuera, y se nombran.
4. Vuelve a esperarte, antes de gastar nada de tiempo de GPU: inicia las ejecuciones, o di que no, y el sprint se detiene ahí (el plan y el código se quedan en la rama).
5. Experimentos las ejecuta, etiquetadas con el sprint, y el sprint espera a que terminen todas.
6. Una tabla de resultados compara cada condición con la línea base, con su significancia. Un agente analiza las ejecuciones en un cuaderno de Jupyter, guardado en los archivos del proyecto, decide cada hipótesis (respaldada, no respaldada o poco clara, con su evidencia) y escribe un informe breve.
7. Cada hipótesis se guarda como uno de los [hallazgos](/guide/memory#findings-what-was-tried-and-what-came-of-it) del proyecto (respaldada, refutada, poco clara, o abierta cuando no se probó), con sus ejecuciones y la rama del sprint como evidencia, para que las sesiones posteriores sepan qué se probó.

Su vista tiene tres páginas:

- **El sprint**: la pregunta, cómo fue, su rama, y cada hipótesis con su veredicto, su evidencia y el trabajo más cercano.
- **Ejecuciones**: la tabla de resultados, y cada ejecución con su métrica.
- **Informe**: para leer y copiar, con **Abrir el cuaderno** y qué probar a continuación.

Si se ejecuta desde la API o una programación, no hay nadie para aprobar, así que pasa directamente de principio a fin.

### Planificador de barridos

**Planificador de barridos** planifica un barrido de hiperparámetros de un script de entrenamiento dentro de un presupuesto, lo inicia, detiene antes de tiempo las pruebas malas y redacta lo que importó. Completa:

- **El script o comando**.
- **Su carpeta**: empieza con la última que indicaste; lo que guardas en Sobre ti como **En qué puedes ejecutar cosas** llega al agente que planifica el barrido.
- **La métrica**: tal como el script la imprime o la escribe (líneas metric=value, o JSON), y **Qué dirección es mejor**.
- **Ajustes que optimizar**: uno por línea, con los valores que probar, como lr: 1e-4, 3e-4, 1e-3. Déjalo vacío para que se encuentren a partir del script.
- **Presupuesto**: ejecuciones u horas de GPU (“20 ejecuciones”, “10 horas de GPU”).
- **Detener antes de tiempo las pruebas malas**.

Qué ocurre:

- Un agente lee el script, sin ejecutarlo ni modificarlo: sus argumentos, cuánto dura una ejecución y cuándo se nota una mala ejecución. Propone los ajustes y los valores que probar (los tuyos, cuando los diste), y un programa los adapta al presupuesto: todas las combinaciones cuando caben, y si no, tantas selecciones al azar como permita.
- Con **Quiero revisar el plan primero**, la ejecución te espera: inícialo tal como está, o escribe cambios, un ajuste por línea (lr: 3e-4, 1e-3 para otros valores, drop dropout para dejar uno fuera).
- Experimentos ejecuta el barrido como un solo experimento; con **Detener antes de tiempo las pruebas malas**, una ejecución claramente peor que la mejor hasta el momento se detiene, para ahorrar su tiempo de GPU.
- Cuando las ejecuciones terminan, un programa encuentra la mejor ejecución y cuánto importó cada ajuste (la parte de la dispersión de la métrica entre ejecuciones que explican sus valores), y el modelo auxiliar dice qué significa eso y qué probar a continuación.

Su vista tiene tres páginas:

- **Resultados**: los ajustes y la métrica de la mejor ejecución, lo que encontró, qué probar a continuación, y una barra con el peso de cada ajuste.
- **Por configuración**: la métrica para cada uno de los valores de un ajuste, como cajas.
- **Todas las ejecuciones**.

## Informes: tu semana y tu cuaderno de laboratorio

Dos apps listas para usar, en **Trabajo** dentro de la página [Apps](/apps), redactan lo que hiciste a partir de lo que Hydor sabe de tu trabajo:

- Tus sesiones: las de aquí, y las sesiones de Claude Code y Codex en VS Code o en una terminal que Hydor lee.
- Tus commits en los repositorios de Git en los que trabajaron, y tus ejecuciones de Experimentos.
- Lo que creaste o conservaste, y los artículos que marcaste como leídos en tu lista de lectura.

Las sesiones con la memoria desactivada y las sesiones confidenciales se dejan fuera, y también el trabajo de las sesiones que los agentes inician para partes de una tarea (cuenta como el de su sesión de origen). Ambas apps se abren en una página propia, y pueden actualizarse solas.

Los informes consideran una carpeta enlazada y su carpeta real como el mismo proyecto, incluidos los worktrees de ese repositorio. Las rutas originales de las carpetas de trabajo siguen visibles.

### Informe semanal de avances

**Informe semanal de avances** convierte tu semana en una actualización para tu director, tu equipo o un jefe: lo que se hizo, resultados con sus números, problemas y lo que te bloquea, el plan de la semana siguiente y preguntas que hacer.

![La página del Informe semanal de avances: el resumen y los números de la semana, con lo que se hizo, los resultados, los problemas y la semana siguiente](images/researchers-weekly.webp)

Se abre en su propia página con el informe de esta semana (los siete días hasta el día en que se escribe): su título y resumen, la semana en números, y luego **Hecho esta semana**, **Resultados**, **Problemas y bloqueos**, **Semana siguiente** y **Preguntas**.

- **Copiar como Markdown** y **Copiar como correo** (una línea de asunto, y luego una nota breve que abre y cierra como lo harías tú) lo ponen en tu portapapeles; **Guardar como documento** lo conserva como documento, para modificarlo y exportarlo como Word o PDF.
- **Actualizar** escribe ahora el informe de esta semana. **Antes**, debajo, enumera las semanas anteriores, cada una a un clic.
- **Los números se comprueban**: cada número del informe debe estar en lo que la app leyó de tu semana (un resultado de 0,4312 puede escribirse 0,431 o 43,1 %, y una mejora como la diferencia de dos números que leyó).
  - Cuando un número no está, se le pregunta al modelo una vez más, y lo que aún no se encuentra aparece bajo la tarjeta de estado en la línea plegada, como **No se pudo obtener 1 cosa**, con **2 números no encontrados en lo que leyó: 0,83, 12 %**.
  - Compruébalos con tus ejecuciones antes de enviarlo. Los años, las fechas y los recuentos hasta doce no se comprueban.
- **Configuración**, los controles deslizantes de la parte superior:
  - **Actualizar automáticamente** (desactivado hasta que lo actives) escribe uno nuevo cada viernes a las 16:00; debajo del interruptor, elige otros días (**Todos los días**, **Los días laborables**, **Una vez a la semana el** día que quieras) y la hora. Es una [tarea programada](/guide/tasks), así que [Configuración → Tareas programadas](/settings?s=tasks) también la enumera.
  - **Para quién es**: tu director, tu equipo o un jefe; escribe para ellos.
  - **Proyectos**: todos, o algunos, por nombre.
  - **Qué incluir**: “solo investigación, sin costos”.

### Cuaderno de laboratorio

**Cuaderno de laboratorio** guarda una entrada con fecha para cada día que trabajaste: lo que se probó, lo que se encontró y se decidió, y lo que sigue abierto, con enlaces a las sesiones, commits, ejecuciones, archivos y elementos conservados de ese día. Sus entradas son los registros propios de la app, separados de la [memoria](/guide/memory). Se abre en su propia página con ellas, las más recientes primero:

- **Buscar en el cuaderno** encuentra entradas por sus palabras y por su significado (cuando [Búsqueda por significado](/settings?s=memory&find=Search%20by%20meaning) está activada), las mejores primero; **Todas las entradas** las devuelve todas.
- **Copiar su enlace**, debajo de cada entrada, copia la dirección de su propia página, que muestra la entrada tal como se escribió: para citarla en un artículo, un informe o una nota.
- **Actualizar** escribe ahora la entrada de hoy, y **Escribir un día anterior** un día que te saltaste. Un día escrito de nuevo ocupa el lugar de su entrada; un día en que no hiciste nada no tiene ninguna.
- **Configuración**: **Actualizar automáticamente** (desactivado hasta que lo actives) escribe la entrada del día cada tarde a las 21:00, en los días y a la hora que elijas; **Proyectos** la limita a algunos proyectos.
- **Los números se comprueban**, como en el informe semanal: de un número que no está en el registro de ese día se pregunta una vez más, y el que sigue sin encontrarse se anota en la línea plegada bajo la tarjeta de estado de la ejecución que escribió la entrada.
- **Tu idioma**: las entradas son tus propias notas, así que se escriben en el idioma en que usas Hydor. El informe semanal no: va a tu director o a tu equipo, y se queda en el idioma de tu trabajo.

## Pedir a un agente

- “Configura Paper radar para seguir cs.IR y cs.CL, con recuperación densa y predicción del rendimiento de consultas como temas, y que se actualice todos los días a las 7:30.”
- “¿Qué encontró Paper radar para mí hoy? ¿Qué artículos tocan mi proyecto de Hydor?”
- “Prueba la idea de este artículo en mi recuperador y dime si ayuda: 2004.12832.”
- “Activa Citation alerts para mis artículos (publico como Gerard Salton) y dime quién citó “A vector space model for automatic indexing” últimamente.”
- “Añade SIGIR, ACL y EMNLP a Deadline radar y recuérdame 21, 7 y 2 días antes de cada fecha límite.”
- “Vigila Hugging Face por nuevos rerankers de menos de 1B parámetros con licencia Apache o MIT, y ejecuta mi evaluación en cada uno: python eval.py --model {model} en ~/rerank-eval, ndcg@10, mi mejor resultado es 0,512.”
- “Empieza un living related work sobre recuperación dispersa aprendida, con SPLADE y ColBERT como base, y redacta su sección de trabajos relacionados.”
- “Encuentra lagunas entre mis artículos y los trabajos de este mes sobre búsqueda conversacional; tengo una GPU de 24 GB.”
- “¿Es nueva esta idea: entrenar un recuperador denso con un currículo que va de consultas cortas a largas?”
- “Añade 2104.08663 y el artículo de ColBERT a mi lista de lectura, en el proyecto Dense retrieval.”
- “Importa ~/papers/refs.bib a mi lista de lectura, con la etiqueta survey.”
- “Sincroniza mi lista de lectura con Zotero.”
- “¿Qué artículos de mi lista de lectura faltan por leer para el proyecto Dense retrieval?”
- “Haz una matriz de literatura con los artículos de mi lista de lectura que tienen la etiqueta dense, con una columna que indique si su código está publicado.”
- “Reproduce la Tabla 2 del artículo de BEIR, BM25 en SciFact, en una hora como máximo y sin GPU.”
- “Abre Reproduce a paper con los datos de 2104.08663, pero no lo ejecutes todavía.”
- “Revisa mi borrador en ~/papers/draft como lo harían tres revisores de SIGIR y dime qué podría hundirlo.”
- “Aquí están mis reseñas de ARR: redacta una respuesta (rebuttal) de máximo 2.500 caracteres por revisor.”
- “Ejecuta las ablaciones que pidieron los revisores y pon los números en una tabla.”
- “Haz una charla de 12 minutos, un póster A0 y un hilo a partir de mi artículo en ~/papers/colbert, en el proyecto ColBERT.”
- “Arregla los gráficos de ~/papers/colbert/plots para un artículo de ACL, de una columna de ancho, en Times.”
- “Comprueba mi artículo para ACL antes de enviarlo y corrige lo que se pueda con seguridad.”
- “Comprueba la demostración del Lema 2 de mi artículo.”
- “Enuncia este teorema en Lean y demuéstralo.”
- “¿Es cierto esto: todo número de la forma n² + n + 41 es primo? Busca primero un contraejemplo.”
- “Formaliza los tres lemas de la sección 4 como un tablero y demuéstralos en orden.”
- “Fija un objetivo: Proofs/Main.lean pasa leancheck para main_theorem, fijado al enunciado que acordamos.”
- “¿Son reales todas las referencias de mi artículo en LaTeX, con los autores y años correctos? Corrige las que no lo sean.”
- “Fusiona las entradas duplicadas de la bibliografía de mi artículo y completa lo que sepan sus DOI.”
- “¿Se ha publicado desde entonces algún preprint que cita mi artículo? Cita las versiones publicadas.”
- “Haz anónimo mi artículo de NeurIPS para la revisión: nombres, enlaces, agradecimientos, los campos propios del PDF.”
- “¿Está mi artículo dentro del límite de páginas de EMNLP? Si se pasa, ajústalo para que quepa.”
- “¿Siguen coincidiendo los números de mis tablas de resultados con mis ejecuciones?”
- “Aceptaron mi artículo de SIGIR: prepáralo para la versión final.”
- “Pasa mi artículo a la plantilla de ICLR, como versión para revisión.”
- “Carga 200 textos de la parte de sentimiento de tweet_eval en Hugging Face en el Annotation workbench, con las etiquetas positivo, negativo y neutral y estas pautas: …”
- “¿Qué tanto coincido con el modelo en mi último conjunto de anotaciones? ¿Qué etiquetas confundimos más?”
- “Haz un sprint de investigación sobre si un currículo de consultas cortas a largas ayuda al recuperador en ~/code/retriever, con 6 horas de GPU.”
- “Planifica un barrido de la tasa de aprendizaje y el tamaño de lote de ~/code/model/train.py con un máximo de 10 horas de GPU; cuanto menor sea val_loss, mejor.”
- “Activa mi informe semanal de progreso: para mi director, los viernes a las 15:00, solo el proyecto Retriever.”
- “¿Qué decidí sobre los negativos difíciles la semana pasada? Búscalo en mi cuaderno de laboratorio.”
- “Escribe la entrada de mi cuaderno de laboratorio del martes pasado.”
- "Incluye en mi informe semanal el trabajo de la carpeta enlazada de mi proyecto y sus worktrees."

- “¿Dónde veo los artículos detrás de este veredicto?”
