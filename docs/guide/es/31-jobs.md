# Jobs

Jobs muestra el trabajo largo que tus sesiones ejecutan en segundo plano, todo en una única lista con búsqueda: entrenamientos, indexaciones, descargas y subagentes. De cada uno ves cuánto tiempo lleva en ejecución, cuánto avanzó y más o menos cuánto le falta, qué está esperando para empezar y a qué espera, y cómo terminaron los que ya acabaron.

Desde ahí puedes leer la salida de un trabajo y detenerlo, y puedes pedirle a un agente que ejecute una cosa tras otra.

![Jobs con los filtros de estado y sus recuentos junto a los grupos de trabajos en ejecución, trabajos en cola y servidores](images/jobs.webp)

## Qué muestra Jobs

Haz clic en **Jobs** en la barra de iconos, o ve a [Jobs](/jobs). En un teléfono está entre las herramientas de la parte inferior del panel. El número del icono indica cuántos trabajos están en ejecución, sin contar los servidores.

Un trabajo es cualquiera de estos:

- una tarea en segundo plano de una de tus sesiones: un comando, un monitor (una vigilancia de un registro o de un programa) o un subagente del propio programa del agente, como el de Claude Code. Las sesiones que ejecutas fuera de Hydor, en VS Code o en una terminal, también muestran las suyas;
- trabajo que un agente inició como un trabajo, o que dejó en ejecución por su cuenta (consulta [Cómo los agentes ponen trabajo aquí](#how-agents-put-work-here));
- un [trabajo de SLURM](#slurm-jobs) que un agente envió, en esta computadora o en un clúster al que llega por ssh;
- una ejecución de [Experimentos](/guide/experiments) que está en curso o esperando en su cola;
- un subagente de Hydor, una sesión que otra sesión inició para una parte de su tarea, mientras trabaja (consulta [Subagentes](/guide/sessions#subagents)).

Escribe en **Buscar trabajos** para encontrar trabajo por nombre, sesión, proyecto, etiqueta, comando, ID de trabajo o clúster. También puedes buscar un estado, un motivo de espera, el progreso o la última línea de salida.

Cada palabra puede venir de una parte distinta del trabajo. Por ejemplo, `unity evaluation` puede encontrar una evaluación por el clúster donde se ejecuta.

Los filtros de estado y el número de trabajos de cada filtro permanecen visibles a la izquierda. En pantallas más pequeñas, desplázate horizontalmente por los filtros que hay encima de la lista.

- **Activas** es el filtro predeterminado. Muestra los trabajos en ejecución, los trabajos en cola y los servidores.
- Elige **En ejecución**, **En cola** o **Servidores** para ver solo uno de ellos.
- Elige **Terminados** para ver el historial reciente, **Fallido** para ver solo los fallos o **Todos los trabajos** para ver tanto los trabajos activos como los anteriores.
- Si empiezas una búsqueda antes de elegir un estado, se aplica el filtro **Todos los trabajos**.

Usa **Todos los proyectos** y **Todas las etiquetas** para acotar cualquier vista. La página se actualiza sola.

## En marcha

**Por estado** es la vista predeterminada. Muestra **En ejecución**, **En cola** y **Servidores** en grupos separados y agrupa los trabajos terminados por día.

Elige **Por proyecto** para agrupar los mismos trabajos por proyecto. Cada encabezado indica cuántos trabajos están en ejecución o en cola. Haz clic en él para contraer o expandir el grupo. Los trabajos que no pertenecen a ningún proyecto aparecen en **Sin proyecto**.

La fila de un trabajo muestra su nombre y estado y, cuando está disponible, su sesión. Si un trabajo no tiene título de sesión, una vista previa del comando puede decirte qué ejecuta. Haz clic en la fila para abrir [el panel del trabajo](#a-jobs-panel-and-stop), donde puedes leer el título completo de la sesión, el comando y la salida.

El menú **⋯** de una fila tiene:

- **Detalles y salida**;
- **Abrir sesión** (**Abrir ejecución** para una ejecución de Experimentos);
- **Editar etiquetas…**;
- **Mover a Servidores** o **Mover a En ejecución** (consulta [Servidores](#servers));
- **Detener**, cuando puedes detener el trabajo.

## En ejecución

Un trabajo en ejecución indica cuánto tiempo lleva así («running for 12 min 05 s»). Cuando el trabajo informa de su avance, hay una barra de progreso con un porcentaje. Pasa el puntero sobre la barra para ver el recuento propio del trabajo, como «step 120/500». Cuando no hay tiempo restante que mostrar, ese recuento aparece debajo de la barra.

![Trabajos en ejecución con el tiempo transcurrido, barras de progreso, porcentajes y tiempo restante estimado](images/jobs-running.webp)

### Tiempo restante

Cuando hay algo en qué basarse, la fila dice «about 1 h 12 min left». La app toma el primero de estos que tenga:

1. el tiempo restante que el propio trabajo imprimió, como hacen muchas barras de progreso;
2. la rapidez con la que ha avanzado su progreso hasta ahora;
3. la estimación que dio el agente al iniciar el trabajo;
4. cuánto tardó antes el mismo comando en la misma carpeta, si terminó bien en la última semana.

Pasa el puntero sobre el tiempo para ver cuál es; el panel del trabajo también lo indica.

- **(una suposición)** junto al tiempo significa que es aproximado: una sola lectura de progreso, la estimación del agente o una ejecución anterior.
- **supera su estimación** reemplaza el tiempo cuando un trabajo ha durado más de lo esperado.
- Si no hay nada en qué basarse, no se muestra ningún tiempo.

## En cola

Un trabajo en cola todavía no ha empezado. Su fila dice por qué:

![Trabajos en cola con los trabajos de los que dependen, su posición en la cola y la hora de inicio prevista](images/jobs-queued.webp)

- **Espera a** y los nombres de otros trabajos: empieza cuando todos hayan terminado bien. Haz clic en un nombre para abrir ese trabajo. El panel de un trabajo por el que otros esperan dice **Luego** y quién sigue.
- **Next in queue** y el nombre de la cola, o su lugar, como «3rd in queue gpu»: una cola ejecuta un trabajo a la vez, en el orden en que llegaron, entre todas tus sesiones. El primero de la fila puede seguir esperando a otro trabajo, y los que van detrás esperan también.
- **Esperando una GPU libre** o **Esperando un espacio libre**: una ejecución de Experimentos espera a que haya sitio (consulta [Cómo elige la cola](/guide/experiments#how-the-queue-chooses)).
- Un [trabajo de SLURM](#slurm-jobs) dice por qué su clúster lo retiene, como «In the cluster’s queue: other jobs come first (Priority)».

Cuando los trabajos que van delante tienen estimaciones, la fila también indica cuándo debería empezar, como «starts in about 40 min».

**Detener** un trabajo en cola significa que nunca empieza, y tampoco los trabajos que esperan por él. Si un trabajo por el que otro espera falla o se detiene, el que espera tampoco empieza nunca.

La vida de un trabajo, desde que se añade hasta cómo termina:

```mermaid
flowchart TD
  A[Trabajo añadido] --> B{¿Espera a otros trabajos o a una cola?}
  B -- no --> D[En ejecución]
  B -- sí --> C[En cola]
  C -- los trabajos que espera terminaron bien y le llegó el turno --> D
  C -- un trabajo que espera falló o se detuvo --> F[No llegó a empezar]
  C -- lo detienes --> F
  D -- código de salida 0 --> G[Hecho]
  D -- cualquier otro código de salida --> H[Fallido]
  D -- tú o un agente lo detienen --> I[Detenidas]
  D -- nadie vio cómo le fue --> J[Terminó]
```

## Servidores

Algunos comandos nunca terminan por sí solos: un servidor de desarrollo, un servidor web o de API, un cuaderno o un servidor de modelos que una sesión dejó en ejecución en segundo plano. Jobs los distingue por su comando y los muestra con su proyecto.

- Elige **Servidores** para ver solo los servidores.
- Se ejecutan hasta que los detengas, con **Detener** como en cualquier otro comando.
- Los servidores no se cuentan entre los trabajos en ejecución ni aparecen en el gráfico de **Cronología**.
- Cuando uno termina, pasa a **Terminados**.

El trabajo que un agente [dejó en ejecución por su cuenta](#how-agents-put-work-here) también aparece aquí cuando su comando parece un servidor o un worker: un servidor de desarrollo, `http.server`, un comando con `--port`, o uno que contenga la palabra serve, server, worker o daemon. Un trabajo así no mantiene activa su sesión: la sesión puede terminar mientras el servidor sigue en ejecución.

En Linux, Hydor también detecta servidores por lo que escuchan. Un proceso que sobrevive a su proceso padre y acepta conexiones TCP solo en esta computadora (loopback), como un proxy de vista previa, aparece en **Servidores**.

### Mover un trabajo a Servidores o de vuelta

Puedes mover tú mismo un trabajo entre los trabajos en ejecución y los servidores. Funciona con un trabajo que se está ejecutando: uno que Hydor encontró, uno que un agente añadió con `job adopt`, uno iniciado con `job`, o un trabajo de SLURM.

- **Mover a Servidores**, en su menú **⋯** o en su panel: sigue apareciendo aquí, pero ya no mantiene activa su sesión.
- **Mover a En ejecución** lo devuelve a los trabajos en ejecución, y vuelve a contarse.

Nadie te pregunta antes, ya que puedes deshacerlo con un clic.

## Terminadas

**Terminados** muestra hasta 500 trabajos que terminaron en los últimos 7 días, del más reciente al más antiguo, bajo **Hoy**, **Ayer** o la fecha correspondiente. En la vista **Por proyecto**, cada proyecto tiene su propio historial. Elige **Mostrar más trabajos** para ver entradas anteriores. Cada fila indica cuándo y cómo terminó el trabajo. Ábrelo para ver cuánto tardó.

![Trabajos terminados agrupados por día, con el código de salida y la causa de un fallo y el motivo por el que otro trabajo no llegó a empezar](images/jobs-finished.webp)

| Etiqueta | Qué pasó |
| --- | --- |
| **Hecho** | Terminó bien. |
| **Fallido** | Falló, con su código de salida cuando lo hay (el número con el que termina un programa; cualquiera distinto de 0 significa que algo salió mal). |
| **Detenidas** | Tú o un agente lo detuvieron. |
| **No llegó a empezar** | Nunca se ejecutó, y el motivo dice por qué, por ejemplo que un trabajo al que esperaba falló. |
| **Terminó** | Un trabajo que ya estaba en ejecución cuando se añadió a Jobs, o que Hydor encontró en ejecución por su cuenta, ha terminado, y nadie vio si salió bien. |

Elige **Fallido** para ver solo los fallos. **Quitar de esta lista**, en el menú **⋯** de una fila, saca un trabajo. **Borrar historial** pregunta antes de quitar todos los trabajos terminados, incluidos los que tus filtros ocultan. Tus sesiones y las ejecuciones de Experimentos se conservan.

## Etiquetas

Una etiqueta indica de qué tipo es un trabajo, como `experiments` o `data-collection`, para que veas de un vistazo qué se está ejecutando y puedas mirar un tipo de trabajo a la vez. Las etiquetas nunca nombran un proyecto ni un tema; tus sesiones y proyectos ya se muestran junto a cada trabajo.

Un trabajo tiene hasta 3 etiquetas, en minúsculas y con guiones entre palabras: «Data collection» se guarda como `data-collection`. El menú **Todas las etiquetas** filtra por la primera.

Hay nueve tipos generales de trabajo, y casi todo encaja en uno de ellos:

| Etiqueta | El trabajo |
| --- | --- |
| `experiments` | entrenamiento, evaluación, barridos de parámetros y benchmarks |
| `data-collection` | rastreo, scraping, descarga, consulta de servicios, etiquetado o generación de datos |
| `data-processing` | limpieza, conversión, indexación y generación de embeddings de datos |
| `development` | escribir o cambiar código, documentos o traducciones, y revisarlos |
| `builds` | construcción, compilación y empaquetado |
| `tests` | conjuntos de pruebas, comprobaciones de tipos y linting |
| `deployment` | publicación, lanzamiento y ejecución de servidores |
| `analysis` | investigación, informes, gráficos y estadísticas |
| `maintenance` | copias de seguridad, limpieza y actualizaciones |

Cada trabajo se etiqueta por separado: nunca toma la etiqueta de su sesión, así que la compilación, las pruebas y la descarga de una misma sesión quedan cada una bajo su propio tipo. Las etiquetas generales tienen colores propios, los mismos dondequiera que se muestren.

No tienes que etiquetar nada tú mismo:

- **El agente que inicia un trabajo** lo etiqueta, y usa una etiqueta que ya esté en uso siempre que el trabajo encaje, para que el mismo tipo de trabajo quede bajo un solo nombre. Dile qué etiqueta quieres y el agente la usará.
- **Una ejecución de [Experimentos](/guide/experiments)** siempre se etiqueta `experiments`.
- **Cualquier otro trabajo sin etiqueta** (los comandos en segundo plano de una sesión, sus subagentes y servidores, un trabajo iniciado sin etiqueta) lo etiqueta el [modelo auxiliar](/settings?s=models&find=Helper%20model).
  - Mira el nombre, el tipo y el comando de ese trabajo y elige entre las mismas etiquetas.
  - Lo hace en segundo plano, así que esa etiqueta puede aparecer un momento después del trabajo.
  - Nunca se le consulta sobre una [sesión confidencial](/guide/sessions#keep-a-session-confidential), y la variable de entorno `HYDOR_JOBS_TAGGER=0` lo desactiva.

### Cambiar etiquetas

Puedes cambiar las etiquetas de cualquier trabajo, sin importar quién lo etiquetó. Elige **Editar etiquetas…** en el menú **⋯** del trabajo, o haz clic en el lápiz junto a las etiquetas en su panel.

![El cuadro Editar etiquetas: el nombre del trabajo, el campo con sus etiquetas, las etiquetas para elegir y quién lo etiquetó](images/jobs-tags.webp)

Escribe las etiquetas separadas por comas, o haz clic en las de **Etiquetas para elegir** (las que están en uso y luego las generales), y después en **Guardar**. El cuadro indica quién ha etiquetado el trabajo hasta ahora:

- «The agent that started it tagged it.»
- «You tagged it.»
- «The helper model tagged it. Change it if it is wrong.»
- Para una ejecución de Experimentos, «Runs of Experiments are tagged experiments.»

Guarda el campo vacío para quitar lo que hayas definido. Entonces el trabajo no tiene etiqueta propia, y el modelo auxiliar puede volver a etiquetarlo, como se explicó antes.

### Ver una etiqueta

Abre **Todas las etiquetas** y elige una etiqueta para filtrar la lista y la cronología. **Sin etiqueta** muestra [el trabajo sin etiqueta](/jobs?untagged=1). Elige **Todas las etiquetas** para quitar el filtro de etiqueta.

La etiqueta que eliges forma parte de la dirección de la página, así que puedes guardarla como marcador o enviarla a tu teléfono. Para encontrar un trabajo por cualquiera de sus etiquetas, escribe la etiqueta en **Buscar trabajos**.

## Ver los trabajos de un proyecto

En pantallas anchas, elige un proyecto en **Proyectos**, a la izquierda. En pantallas más pequeñas, abre **Todos los proyectos** para elegir uno. Elige **Sin proyecto** para ver los trabajos que no pertenecen a ningún proyecto. Al elegir un proyecto se reinicia el filtro de etiqueta. Después puedes elegir una etiqueta que ese proyecto use.

El proyecto que eliges también forma parte de la dirección de la página (`?project=` y su id, o `?project=none`), así que puedes guardarla como marcador. Los trabajos de un [grupo](/guide/projects#bring-projects-together-in-a-group) incluyen los de los proyectos que reúne. Mientras un proyecto tiene trabajos en ejecución o esperando, o servidores que quedaron en ejecución, su propia página los muestra en [Resumen](/guide/projects#overview).

Un trabajo pertenece al proyecto de su sesión. Cuando no hay ninguno, pertenece al proyecto en cuya carpeta se ejecuta. Eso ocurre cuando su sesión no está en ningún proyecto, o no tiene sesión, como un trabajo que iniciaste desde tu propia terminal o una ejecución que iniciaste en la página de Experimentos.

- Cuando la carpeta de un proyecto está dentro de la de otro, el proyecto interior se queda con el trabajo.
- Un grupo, y un proyecto cuya carpeta es tu carpeta personal o un disco entero, nunca reciben trabajos de esta manera.
- El panel de un trabajo indica su **Proyecto**.

## La vista Cronología

Elige **Cronología** para ver cuándo se ejecutan los trabajos y cuándo está previsto que empiecen los que están en cola. Cada trabajo tiene una barra y, junto a su nombre, un punto del color de su etiqueta. Usa **Buscar trabajos**, **Todos los proyectos** y **Todas las etiquetas** igual que en la lista. Para volver a la lista, elige **Por estado** o **Por proyecto**. El navegador recuerda tu elección.

![Cronología con barras sólidas para el tiempo transcurrido, franjas para las estimaciones, contornos discontinuos para los trabajos en cola y una línea que marca la hora actual](images/jobs-timeline.webp)

- **Ejecutado hasta ahora** es sólido, y **Estimado** es la parte rayada que va después.
- Los trabajos **En cola** son discontinuos, en el punto donde deberían empezar.
- Una barra **Sin estimación** se desvanece.
- La línea marcada **Ahora** es el presente, y unas líneas finas unen un trabajo con los que esperan por él.

Un trabajo que supera su estimación se vuelve ámbar. Apunta a una barra para ver su estado y sus tiempos, y haz clic en ella para abrir el panel del trabajo. En una pantalla estrecha el gráfico se desplaza hacia los lados y los nombres se quedan fijos. Debajo del gráfico aparecen los servidores y los trabajos terminados que coinciden con tus filtros.

## El panel de un trabajo y Detener

Haz clic en un trabajo o sigue un enlace al trabajo para ver sus detalles. En pantallas anchas, el panel se abre junto a la lista. En pantallas más estrechas, se superpone a ella. Elige **Cerrar** o pulsa **Esc** para cerrarlo.

El panel muestra el nombre, el estado y las etiquetas del trabajo, así como su progreso si está disponible. Usa **Abrir sesión** o **Abrir ejecución** para ver la sesión o la ejecución del experimento. Haz clic en el nombre del proyecto para abrirlo. **Detener** aparece cuando puedes detener el trabajo.

![Detalles del trabajo con el progreso, el tiempo restante estimado, enlaces a la sesión y al proyecto, controles, el comando y las últimas líneas de la salida](images/jobs-panel.webp)

Más abajo está lo que se sabe de él, como su sesión, proyecto y carpeta, cuándo empezó, cuánto tiempo le queda y por qué se estima así, qué espera y cómo terminó. En **Comando** puedes copiar el comando que ejecuta.

**Salida** muestra el final de lo que el trabajo ha impreso, actualizado cada pocos segundos mientras se ejecuta; las líneas más recientes se mantienen a la vista a menos que te desplaces hacia arriba.

- En un subagente, muestra sus pasos.
- En un [trabajo de SLURM](#slurm-jobs), es el final de su archivo de salida, leído desde su clúster.
- Algunos trabajos, como los subagentes de Hydor, las tareas en segundo plano de Codex y los trabajos en array de SLURM, no tienen salida aquí: usa **Abrir sesión**.

Un trabajo que se está ejecutando también tiene ahí **Mover a Servidores** (**Mover a En ejecución** cuando está en **Servidores**; consulta [Servidores](#servers)). Para el trabajo que Hydor encontró ejecutándose por su cuenta, el panel dice «Encontrado en ejecución por su cuenta: el agente de su sesión lo dejó ejecutándose».

**Detener** pregunta primero y luego termina el trabajo:

- un trabajo o un comando se detiene;
- un trabajo de SLURM se cancela en su clúster;
- una ejecución de Experimentos se detiene igual que en su propia página;
- se detiene la sesión de un subagente de Hydor;
- el trabajo que se encontró ejecutándose por su cuenta termina todo su grupo de procesos cuando encabeza uno (como el trabajo iniciado con `setsid`), y si no, solo ese proceso. Si no ha terminado pasados 10 segundos, se termina por la fuerza.

Lo que el trabajo ha hecho hasta ese momento se conserva. El trabajo que se ejecuta en una sesión fuera de Hydor y las tareas en segundo plano de Codex no se pueden detener desde aquí, así que no tienen **Detener**.

## Cómo ponen trabajo aquí los agentes

No necesitas configurar nada. Una tarea en segundo plano que inicia una sesión aparece aquí por sí sola.

Cada sesión que inicia la app tiene además un comando llamado `job`, y a los agentes se les indica que lo usen para el trabajo largo (cualquiera de más de unos diez minutos), de modo que aparezca aquí con un nombre, una etiqueta para su tipo de trabajo, su progreso y su tiempo restante (consulta [Cuatro comandos que tiene todo agente](/guide/agents#four-commands-every-agent-has)).

Di lo que quieres con palabras sencillas y el agente hace el resto:

- **Uno tras otro**: «ejecuta la evaluación cuando termine la construcción del índice». El segundo trabajo espera al primero y nunca empieza si el primero falla.
- **Uno a la vez**: «pon estos barridos en una cola». Los trabajos con el mismo nombre de cola se turnan.
- **Cuánto debería tardar**: un agente puede dar su propia estimación, que se usa hasta que el progreso del trabajo indique algo más.
- **Qué tipo de trabajo es**: «etiqueta el rastreo como data-collection». Los agentes también pueden listar las etiquetas en uso y las generales que aún no se usan, y cambiar después las etiquetas de cualquier trabajo.
- **Trabajo que ya se está ejecutando**: «muestra en Trabajos el entrenamiento que iniciaste antes». El agente lo añade sin reiniciarlo (`job adopt`); esto no está disponible en Windows. Cuando termina, dice **Terminó**, porque nadie puede saber cómo le fue.

En macOS y Linux, al incorporar una tarea en segundo plano de Claude Code se muestra un solo trabajo, sin duplicarla como otra tarea. Su salida sigue indicando el progreso y el trabajo continúa disponible cuando la tarea termina.

### Trabajo que un agente deja ejecutándose por su cuenta

El trabajo que un agente deja ejecutándose por su cuenta no requiere nada de ti ni del agente, porque Hydor lo encuentra. A los agentes se les informa de esto, así que saben que ese trabajo aparece aquí por sí solo.

- Cada proceso que inicia un agente se marca como de su sesión.
- Cuando uno sobrevive al comando del agente y sale de su árbol de procesos (iniciado con `setsid`, `nohup` o un `&` final, también en comandos que usan tus claves guardadas), Hydor añade el de más arriba a Trabajos como un trabajo de esa sesión.
- Se nombra por su comando, con su carpeta y, cuando escribe en un archivo normal, su salida.
- Cuando termina, dice **Terminó**, porque nadie puede saber cómo le fue, y el que termina en el minuto siguiente a ser encontrado no deja ninguna fila en **Terminadas**.
- Un servidor o un worker encontrado de esta forma va en [Servidores](#servers).

Esto funciona en Linux y macOS. No encuentra:

- trabajo iniciado en otra computadora por ssh (los trabajos de SLURM se encuentran de otra manera, más abajo);
- trabajo en un contenedor o como servicio de systemd;
- trabajo iniciado antes de que se añadiera esto;
- programas auxiliares que se quedan por diseño, como gpg-agent, ssh-agent, el mantenimiento en segundo plano propio de git y las conexiones compartidas de ssh.

### Sesiones que esperan a sus trabajos

Mientras un trabajo que inició una sesión sigue esperando o ejecutándose, esa sesión no ha terminado. Esto vale para un trabajo que ejecutó con `job`, el trabajo que dejó ejecutándose por su cuenta, un trabajo de SLURM que envió o una ejecución de Experimentos que inició.

- Su punto sigue «respirando» en azul y su estado dice «Trabajando · 1 en segundo plano», también después de que su agente se haya detenido.
- Su aviso de **Terminadas** llega solo cuando el trabajo termina.
- Los servidores en **Servidores** no la mantienen trabajando.
- Un subagente de Hydor cuyo trabajo se está ejecutando cuenta como subagente en ejecución para su líder.
- El botón Detener junto a su cuadro de mensaje deja estos trabajos ejecutándose: deténlos aquí.

Si no se puede acceder a la app cuando un agente inicia un trabajo, el comando se ejecuta de todos modos; simplemente no aparece aquí.

### Trabajos de SLURM

SLURM es el programa que usan muchos clústeres de computadoras para poner el trabajo en fila, y `sbatch` es el comando que le envía un trabajo. Cuando un agente envía un trabajo con `sbatch`, en esta computadora o en un clúster al que llega por ssh, Hydor lo encuentra en lo que ejecutó el agente y lo sigue como un trabajo de esa sesión. Ni tú ni el agente tenéis que hacer nada.

- Toma el número del trabajo de lo que imprimió el comando y lo comprueba en el clúster.
  - Cuando el comando no imprimió ningún número, toma tus trabajos que llegaron a la cola de ese clúster mientras se ejecutaba el comando, así que un trabajo que tú mismo enviaste allí en esos mismos minutos también aparecería en la lista.
  - También se lee un script que el agente escribe en el mismo comando y luego ejecuta, aquí o tras copiarlo al clúster: se encuentran los trabajos que envía.
  - Una ejecución de prueba (`sbatch --test-only`), o un comando que solo lee un archivo cuyo nombre termina en `.sbatch`, no es un trabajo.
- Aparece con el nombre que SLURM tiene para él. Su fila, y **Dónde** en su panel, indican su número y clúster, como «SLURM 4815162 en hpc».
  - Mientras espera, dice por qué y cuándo espera SLURM empezarlo, si SLURM lo indica.
  - Un trabajo tiene tiempo restante solo cuando el agente dio una estimación.
- Hydor consulta al clúster cada minuto más o menos, por ssh con las claves propias de esta computadora y `~/.ssh/config`, y nunca pide una contraseña.
  - Por eso el clúster debe ser uno al que ssh llegue desde esta computadora sin escribir nada.
  - De las opciones del comando ssh del agente, solo se conservan el puerto y el nombre de usuario.
- Termina como **Hecho**, **Fallido** o **Detenidas**, con el motivo, como el límite de tiempo del clúster o muy poca memoria. Cuando el clúster ya no dice cómo le fue, termina como **Terminó**.
- Cuando no se puede acceder al clúster, el trabajo se queda como se vio por última vez, y su fila y su panel lo dicen y explican por qué («No se puede acceder a hpc para comprobarlo:»).
  - Hydor lo intenta de nuevo, con hasta cinco minutos de diferencia, y se rinde tras 3 días: entonces el trabajo dice **Terminó**.
- Un trabajo en array (`--array`) es un solo trabajo: se ejecuta mientras alguna de sus tareas lo haga, y falla cuando cualquiera de ellas falla, indicando cuántas.
- **Detener** lo cancela en el clúster, como hace `scancel`.
- Las ejecuciones que [Experimentos](/guide/experiments) envía a un clúster se siguen allí y no aparecen dos veces.

Algunos trabajos se envían fuera de la vista de Hydor, por ejemplo con un script que no imprime números después de haber terminado, o desde tu propia terminal. Un agente los añade con `job slurm` y sus números, una vez que ha comprobado que están en el clúster: di «añade el trabajo 4815162 del clúster hpc a Trabajos».

## Pregunta a un agente

- «Ejecuta la evaluación como un trabajo cuando termine la construcción del índice».
- «Etiqueta el rastreo como data-collection».
- «Muéstrame solo los experimentos que se están ejecutando».
- “Agrupa mis trabajos activos por proyecto y dime cuáles están en cola.”
- «Encuentra la evaluación en unity y dime qué está esperando».
- «Envía el entrenamiento al clúster y avísame cuando termine».
- «Añade los trabajos del clúster 4815162 y 4815163 en hpc a Trabajos».
- «Ejecuta estos tres barridos uno a la vez en una cola».
- «¿Qué sigue ejecutándose y cuándo terminará?».
- «Detén la descarga y ejecuta las pruebas como un trabajo».
- «¿Por qué falló la última compilación? Revisa la salida de su trabajo».
- «¿Cuál de mis sesiones dejó algo ejecutándose?».
- «¿Por qué esta sesión sigue diciendo Trabajando después de que el agente respondió?».
- "Muestra esta tarea de Claude Code en ejecución una sola vez como trabajo y sigue su salida."
