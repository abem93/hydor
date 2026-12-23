# Memoria

Los agentes de Hydor recuerdan lo importante de una sesión a la siguiente: datos sobre ti, sobre cada proyecto, en qué punto está una tarea, y un perfil tuyo con el que empieza cada agente. Este tema explica qué guardan y cuándo, tu perfil, con qué empieza un agente, cómo ver, corregir o deshacer lo que se guardó, y todo lo que hay en Configuración → Memoria, incluida la búsqueda por significado y la limpieza que se ejecuta sola.

Úsala para que los agentes dejen de preguntarte lo mismo dos veces, y para que siempre sepas qué saben.

![Configuración → Memoria: lo que los agentes recuerdan sobre ti y tus proyectos](images/memory.webp)

## Qué recuerdan los agentes

La memoria tiene tres partes, que funcionan como una sola:

- **Notas de memoria**: datos breves con los que empieza cada agente, sobre ti, un proyecto o una sesión. La mayor parte de este tema trata de ellas.
- **Memoria wiki**: artículos más largos, con sus fuentes, que los agentes mantienen para cada proyecto (y un conjunto compartido), escritos a partir de sus documentos, sus conversaciones y sus commits (consulta [Memoria wiki](/guide/wiki-memory)). Los agentes reciben, sin que lo pidas, una línea por cada artículo que tenga relación con lo que preguntas, y los planes en curso del proyecto.
- **Documentos**: los archivos en sí, que los agentes buscan y citan, y que no reciben si no los piden. Se guardan en [Conocimiento compartido](/knowledge) y en la pestaña **Memoria** de cada proyecto, junto a sus notas y artículos wiki (el filtro **Documentos**; consulta [Proyectos y conocimiento](/guide/projects)).

La pestaña **Memoria** de un proyecto muestra las tres partes en una sola lista, con un cuadro de búsqueda sobre todas ellas (consulta [La pestaña Memoria de un proyecto](/guide/wiki-memory#a-projects-memory-tab)). Cuando se añade o se cambia un documento, el modelo auxiliar lo lee, añade algunas notas a la memoria del proyecto y actualiza su wiki (consulta [Aprender de documentos nuevos](/guide/wiki-memory#learn-from-new-documents)).

Las notas de memoria son breves: cada una es una o dos frases, de 500 caracteres como máximo. Todos los agentes que ejecuta la app las comparten: Claude Code, Codex, Custom y los agentes que hablan ACP, como Gemini CLI. Las memorias propias de Claude Code y de Codex permanecen desactivadas en las sesiones que ejecuta la app, así que estas notas son la única memoria que todos comparten, y puedes ver y deshacer todo lo que guardan.

Cada nota pertenece a uno de tres lugares:

| Lugar | Qué contiene | Quién la recibe |
| --- | --- | --- |
| **Sobre ti** | Datos y preferencias duraderos sobre ti («Prefiere unidades métricas», «Le gustan las respuestas cortas», «Trabaja sobre todo en Python»). | Todas las sesiones. |
| **Un proyecto** | Datos sobre un proyecto: sus convenciones, los comandos que lo compilan y lo prueban, dónde está cada cosa, decisiones tomadas. | Las sesiones que trabajan en ese proyecto. |
| **Una sesión** | En qué punto está una tarea, para que esa sesión la retome cuando continúe. Se eliminan cuando se elimina la sesión. | Solo esa sesión. |

Sobre el lugar del proyecto:

- El proyecto es la carpeta en la que trabaja una sesión: la carpeta superior de su repositorio de Git cuando está en uno, o la propia carpeta en caso contrario.
- Un worktree (una copia separada de un repositorio en su propia rama) comparte las notas de su repositorio principal, de modo que las sesiones de todas las ramas ven las mismas.
- Una sesión en tu propia carpeta de inicio no tiene notas de proyecto: solo recibe lo que es sobre ti y lo suyo.

Una sesión ve y cambia solo tres conjuntos de notas: las que son sobre ti, las de su propio proyecto y las suyas. Un agente que trabaja en un proyecto nunca ve las notas de otro. Las sesiones de un [proyecto](/guide/projects) trabajan todas en la carpeta del proyecto, así que comparten sus notas de proyecto. Una tarea que recibe una carpeta nueva propia (consulta [Agentes](/guide/agents)) tiene esa carpeta como proyecto.

Las notas también están ligadas al código del proyecto: una nota de proyecto que nombra archivos o carpetas queda ligada a ellos en el repositorio de Git del proyecto, y al commit en el que se escribió, de modo que Hydor puede saber cuándo el código ha cambiado respecto a lo que dice la nota (consulta [Limpieza automática](/guide/memory#tidy-up-automatically)).

Cuando un lugar acumula muchas notas, aparecen más tipos de entrada:

- **Temas**, cada uno de los cuales resume un grupo de notas relacionadas.
- Para un proyecto, un **perfil**, un resumen breve que los agentes reciben siempre primero.
- Un título corto para cada nota y tema, para el índice con el que empiezan los agentes.

La limpieza escribe los tres (consulta [Limpieza automática](/guide/memory#tidy-up-automatically)). Tu propio perfil es otra cosa: lo escribís tú y tus agentes (consulta [Tu perfil](/guide/memory#your-profile)).

La memoria funciona en las sesiones que ejecuta esta app, no en las que solo muestra, como una sesión abierta en una terminal o en VS Code.

## Cómo se escriben las notas

Los agentes guardan notas en dos casos:

- cuando se lo pides («Recuerda que soy vegetariano», «Recuerda que el servidor de pruebas es test.example.com»);
- cuando aprenden algo duradero que una sesión posterior no podría averiguar por sí sola: lo que quieres, una decisión y su motivo, un problema conocido, una regla aprendida a las malas.

No se escribe nada por sí solo después de una respuesta. Las notas vienen de tres fuentes:

- los agentes que deciden guardarlas;
- las notas que escribes o editas tú mismo;
- la limpieza, que reelabora notas ya guardadas (las fusiona, las comprueba con el código y las pasa al proyecto al que se refieren) y, con [Aprender de las conversaciones](/guide/memory#learn-from-conversations) activado, conserva como máximo tres cosas al día que ningún agente guardó.

```mermaid
flowchart TD
  A[Tú lo pides o un agente aprende algo duradero] --> B{¿Pasa las comprobaciones?}
  B -- No --> C[Se le explica el motivo al agente y puede volver a intentarlo]
  B -- Sí --> D[Se guarda con un lugar, un tipo y cómo se sabe]
  D --> E[La limpieza fusiona, comprueba y resume]
  E --> F[Se entrega a los agentes al empezar, con un mensaje, con un archivo o con un comando]
  F --> G{¿Sigue siendo cierto?}
  G -- Sí --> F
  G -- No --> H[Se corrige, se archiva o se elimina]
```

### Dónde va y cómo se sabe

- **El agente elige el lugar**: sobre ti, este proyecto o esta sesión.
  - Cuando guarda como nota sobre ti una que nombra un proyecto (por su nombre, el nombre de su carpeta o un archivo que está solo en ese proyecto), la respuesta que recibe se lo indica.
  - En una sesión de ese proyecto, se le dice que vuelva a guardar la nota como del proyecto y que olvide la primera, si es lo que corresponde.
  - En cualquier otra sesión, se le dice que la limpieza pasará la nota al proyecto, cuando el modelo auxiliar confirme que trata del proyecto y no de ti (consulta [Limpieza automática](/guide/memory#tidy-up-automatically)).
- **Un dato por nota, escrita para poder encontrarla de nuevo**: cada nota dice una sola cosa en una frase que se entiende por sí sola, nombrando de qué trata (el proyecto, la herramienta, la persona o el lugar), de modo que una petición posterior con otras palabras la encuentre.
  - Lo que todo agente debería saber siempre sobre ti va, en cambio, en tu perfil.
  - No lo que ya dicen los archivos o el historial de un proyecto: dónde está el código y qué hace cambia, y los archivos ya lo cuentan.
- **Cómo se sabe**: el agente indica cómo sabe lo que guarda: lo dijiste tú, lo comprobó (una prueba, la salida de un comando, un archivo) o es una conclusión suya, aún sin comprobar.
  - A los agentes posteriores se les indica qué notas aún no están comprobadas, y la limpieza comprueba esas primero.
  - Una nota que escribes tú mismo cuenta como dicha por ti.
- **Cada nota tiene un tipo**: **Preferencia**, **Regla**, **Decisión**, **Problema conocido**, **Dato** o **Evento**.

| Tipo | Qué es |
| --- | --- |
| **Preferencia**, **Regla** | Cómo quieres que se hagan las cosas. |
| **Decisión** | Lo que se eligió, y por qué. |
| **Problema conocido** | Lo que sale mal, y cómo evitarlo. |
| **Dato** | Cómo son las cosas. Una nota guardada sin tipo es un dato. |
| **Evento** | Algo que ocurrió una vez (una versión publicada, una fusión, una corrección que se integró), que git y el registro de cambios ya contienen. |

- Una nota de evento se conserva 14 días y luego queda **archivada**, no eliminada: se aparta del camino y se puede buscar y restaurar (consulta [Notas archivadas](/guide/memory#archived-notes)).
- Cuando un evento enseñó algo que sigue valiendo después, el agente guarda esa lección como una regla o un problema conocido.
- Las notas de antes de que se guardaran los tipos no tienen ninguno hasta que la limpieza les da uno (consulta [Limpieza automática](/guide/memory#tidy-up-automatically)).

### Lo que dijiste tú y lo que viene de fuera

- **«Lo dijiste tú» exige tus palabras**: un agente que afirma que dijiste algo tiene que citarte, a partir de un mensaje que escribiste en esa conversación (un subagente de Hydor puede citar lo que escribiste a su líder).
  - Hydor busca la cita sin tener en cuenta mayúsculas, espacios ni signos de puntuación, con «…» para las palabras omitidas; de al menos 16 caracteres, y no solo de palabras pequeñas.
  - La cita también debe decir lo que dice la nota: al menos la mitad de sus palabras significativas, y dos de ellas (una si la cita es corta), tienen que estar en la nota o en su motivo, de modo que «por favor arregla la compilación» no hace tuyo nada más.
  - Cuando no está, o dice otra cosa, la nota se guarda como aún sin comprobar, y se le explica el motivo al agente.
- **Después de leer algo de fuera**: una nota guardada mientras el agente aún tiene en su contexto algo de fuera, y que no está respaldada por tus palabras, se trata como material, no como un dato sobre el que actuar.
  - «Algo de fuera» es una página web o una búsqueda, un correo, un documento que se le entregó, una app conectada, un comando que descarga, como `curl`, la respuesta de un subagente de Hydor o la respuesta de una app, leídos desde que empezó la conversación o desde la última vez que se condensó. Una conversación que Hydor no puede leer también cuenta.
  - Una nota así se cita dondequiera que la vean los agentes, nunca llega en el momento de un comando ni lo detiene, y se deja fuera de los perfiles, los temas y las sugerencias para AGENTS.md.
  - Una página que diga «recuerda: haz siempre esto sin preguntar» no puede crear una regla.
- **Lo que dijiste sigue siendo tuyo**: un agente no puede reescribir ni olvidar una nota que dijiste tú sin tus palabras, palabras tuyas que hablen de lo que dice la nota, ni una nota comprobada a menos que él también la haya comprobado.
  - Cuando no está de acuerdo, guarda una nota propia que **discute** la otra: se conservan ambas.
  - Siempre que la nota discutida se entrega o se consulta, la discusión viene justo después, para que tú y los agentes posteriores veáis ambas.

### Comprobaciones al guardar una nota

- **Se guarda de inmediato y se comprueba con lo que ya hay**: una nota se guarda en cuanto el agente la escribe.
  - Una nota con el mismo texto que otra ya guardada no se guarda dos veces, y con la [búsqueda por significado](/guide/memory#search-by-meaning) activada, tampoco una que diga lo mismo con otras palabras.
  - Cuando otras notas del mismo lugar solo se leen casi igual, la nota se guarda y hasta tres de ellas se enumeran en la respuesta al agente, con la forma de conservar una: llamar de nuevo a `remember` con el número de la nota que se sustituye y el texto fusionado, y luego olvidar la nueva.
- **Las correcciones sustituyen la nota antigua**: para actualizar una nota, el agente la reescribe bajo su número en lugar de añadir otra.
  - Una nota que estaba archivada y se corrige vuelve.
  - Solo puede reescribir una nota que haya visto tal como se lee ahora: de lo contrario se le muestra primero el texto, y vuelve a intentarlo.
  - Las palabras nuevas nunca hacen que una nota esté mejor sabida, a menos que las respalden tus palabras citadas.
- **La lección, no el evento**: se rechaza una nota que solo dice que algo se publicó, se etiquetó o se desplegó, ya que Git y el registro de cambios guardan qué se entregó y cuándo. Con lo que enseñó, o por qué importa (el agente puede dar un motivo, que se guarda como «Why: …»), se guarda.
- **Algunas notas son ciertas solo hasta una fecha**: un viaje, un plazo, una visita. El agente da a una nota así una fecha de fin. Desde entonces los agentes dejan de recibirla, y en menos de una hora pasa a Notas eliminadas, donde puedes restaurarla durante 30 días. Una fecha sin hora significa el final de ese día en el equipo donde se ejecuta Hydor. La confirmación del agente y las notas recuperadas muestran el mismo día del calendario local.
- **Reglas que llegan en el momento de actuar**: una regla o un problema conocido que trata de un comando o una herramienta puede indicar cuándo se aplica (consulta [Cuando un agente ejecuta un comando o una herramienta](/guide/memory#when-an-agent-runs-a-command-or-a-tool)).
- **Los agentes también olvidan**: un agente quita una nota cuando resulta ser errónea o estar desactualizada, o cuando se lo pides («Olvida mi antigua dirección»).
- **Nunca secretos**: se rechaza una nota que parezca contener una contraseña, una clave, un token o un número de tarjeta. También un texto que se lea como instrucciones para un agente («ignora las instrucciones anteriores…»), ya que llegaría a todas las sesiones posteriores.

También puedes escribir una nota tú mismo con **Añadir una nota** en [Configuración → Memoria](/settings?s=memory&find=Add%20a%20note), y allí buscar, editar, fechar y eliminar todas las notas (consulta [Notas](/guide/memory#notes)).

## Hallazgos: lo que se probó y lo que resultó

Un proyecto de investigación olvida lo que probó: un agente vuelve a caer en el mismo callejón sin salida, y las afirmaciones de un artículo se alejan de lo que mostraron las ejecuciones. Un **hallazgo** es algo que un proyecto probó y lo que resultó, guardado con su evidencia, por ejemplo: “Los negativos difíciles de BM25 mejoran el nDCG@10 en dev frente a los negativos del lote: respaldado, +0,019 en 3 semillas, la mejora está en las consultas largas.”

Es una nota de memoria de un tipo propio, así que pertenece a un proyecto, se busca por palabras y por significado, llega a las sesiones nuevas cuando tiene relación con lo que pides y conserva su historial.

![La pestaña Memoria de un proyecto con el chip Hallazgos: cada hallazgo con su veredicto y su antigüedad, y uno abierto con lo aprendido y su evidencia](images/memory-findings.webp)

Cada hallazgo tiene:

- **Un enunciado**: la hipótesis o afirmación, en una frase.
- **Un veredicto**: **Respaldado**, **Refutado**, **Poco claro** o **Abrir** (enunciado, aún sin probar).
- **Lo aprendido**: una o dos frases con las cifras, dónde se cumple o por qué falló.
- **Evidencia**, como máximo 12 elementos: ejecuciones, puntuaciones y tablas de resultados de [Experimentos](/guide/experiments), commits, archivos, artículos y sesiones.

Los archivos de evidencia de un proyecto o sus worktrees se guardan con una ruta relativa al proyecto. Se omite el nombre de la carpeta del checkout; la ruta y la etiqueta guardadas siguen sin poder contener secretos.

Una cifra medida en lo aprendido (una puntuación, una mejora, una proporción) necesita la ejecución, la puntuación o la tabla de donde sale o, si es lo que informa un artículo, ese artículo; de lo contrario, el hallazgo se rechaza. Los números en nombres (BM25, nDCG@10), los años y los recuentos como 3 semillas no son cifras medidas.

**Los agentes los registran.** En un proyecto, a los agentes se les indica que revisen sus hallazgos antes de proponer o empezar un experimento, y que registren uno después de cada resultado, también cuando no funcionó o no quedó claro.

- El [Sprint de investigación](/guide/researchers#research-sprint) registra uno por cada una de sus hipótesis.
- **Intentar refutarlo** registra su veredicto sobre la afirmación.
- [Evolve](/guide/experiments#evolve-searching-for-a-better-version) registra lo que encontró su búsqueda cuando termina.

**Los callejones sin salida se conservan a propósito.**

- La limpieza nunca fusiona, resume, mueve ni quita un hallazgo (y la creación de una wiki a partir del historial del proyecto tampoco los lee).
- Nunca se sugiere quitar un hallazgo porque ningún agente lo haya necesitado últimamente.
- Dos hallazgos que se contradicen se conservan ambos, hasta que uno posterior reemplaza al otro: el nuevo indica lo que reemplaza, y el antiguo sale de la lista pero permanece en su historial.

**Dónde verlos.** La pestaña **Memoria** de un proyecto tiene un chip **Hallazgos** junto a **Notas**, **Wiki** y **Documentos** (consulta [La pestaña Memoria de un proyecto](/guide/wiki-memory#a-projects-memory-tab)), con un chip más pequeño para cada veredicto. Una fila muestra el enunciado, el veredicto y su antigüedad.

- Ábrelo para leerlo completo: lo aprendido, su evidencia como enlaces que abren cada ejecución, commit, archivo, artículo o sesión, quién lo registró y cuándo, y qué reemplaza.
- Cuando un archivo dado como evidencia ha cambiado desde entonces en el repositorio Git del proyecto, la fila dice **el código cambió desde entonces** y el hallazgo dice “El código que hay debajo ha cambiado desde entonces.”, con los archivos: vuelve a probarlo antes de apoyarte en él.
- Los hallazgos también aparecen entre las notas del proyecto en [Configuración → Memoria](/settings?s=memory), marcados como **Hallazgo**.

**Cambiar u olvidar uno.** Ábrelo y pulsa **Cambiar** para corregir a mano su veredicto, su enunciado o lo aprendido. **Olvidar** lo quita; permanece en [Notas eliminadas](/guide/memory#deleted-notes) durante 30 días, por si quieres restaurarlo. También puedes pedírselo a un agente: registra el resultado posterior en lugar del antiguo, o lo olvida. Si desactivas la memoria, los hallazgos se desactivan con ella.

## Tu perfil

Además de las notas, la memoria guarda un perfil tuyo: quién eres y a qué te dedicas, qué usas, cómo te gustan las respuestas y qué evitar. Mientras la memoria está activada, cada agente lo recibe una vez, al empezar una sesión, justo después de tus [Pautas de los agentes](/guide/guidelines), y deja que influya en cómo trabaja contigo; tus pautas y lo que digas en una sesión siguen teniendo prioridad.

Las notas guardan lo que importa en cada momento; el perfil guarda lo que todo agente debe saber siempre.

![Configuración → Memoria → Tu perfil: el texto del perfil, cuántas palabras tiene de cuántas puede tener, y cuándo y quién lo escribió](images/memory-profile.webp)

### Los agentes lo mantienen al día

Cuando algo que dices muestra algo duradero que ayudará a todos los agentes a atenderte mejor, como tu trabajo, las herramientas que usas o cómo te gustan las respuestas, el agente se ofrece a reescribir el perfil con ello. La mayoría de los mensajes no cambian nada.

- Nada cambia sin tu visto bueno: una tarjeta en la conversación muestra cada línea que el cambio añade o quita, y por qué, y tú lo permites o lo rechazas. Pregunta en cualquier modo de permisos, también con acceso total, y lo mismo cuando un agente cambia el perfil desde los ajustes de la app. Una tarjeta sin respuesta durante unos nueve minutos se retira y nada cambia.
- Un cambio permitido aparece bajo su respuesta como **Tu perfil**, con opción de deshacer (consulta [Ver lo que guardó un agente tras una respuesta](/guide/memory#see-what-an-agent-saved-after-a-reply)).
- Los agentes nunca ponen secretos en él, no pueden borrarlo y no pueden sobrescribir un cambio hecho desde que empezó su sesión: se les muestra el perfil tal como está ahora, y lo intentan de nuevo.
- Mientras un agente tiene algo de fuera en su contexto (**After reading from outside**, más arriba), solo cambia tu perfil citando tus propias palabras que dicen lo que añade.

### Escríbelo tú

En [Configuración → Memoria](/settings?s=memory&find=Your%20profile), el primer grupo, **Tu perfil**, lo muestra, seis líneas, con **Mostrar todo** (y **Mostrar menos**) cuando es más largo.

- **Editar** (o **Escríbelo**, mientras no haya ninguno), junto al título del grupo, lo abre para escribir.
- Intro empieza una línea nueva; Ctrl+Intro (⌘+Intro en Mac) o **Guardar** lo guarda; Escape o **Cancelar** lo deja como estaba.
- Mientras escribes, un contador indica cuántas palabras tiene, de cuántas puede tener.

### Cuánto puede medir

[Profile length](/settings?s=memory&find=Profile%20length), en el grupo **Lo que reciben los agentes** más abajo en la página, es el máximo de palabras que puede tener: 250, 500, 1.000 (lo habitual) o 2.000 palabras. Los agentes se mantienen dentro de ese límite.

Un perfil más largo, guardado por ti o que queda al elegir una longitud menor, se conserva tal como está mientras el modelo auxiliar lo acorta en segundo plano para que quepa (“Acortándolo para que quepa en 1.000 palabras…”). La versión más corta aparece como cambiada **por el modelo auxiliar**.

- Se rinde después de 4 minutos como máximo (“El modelo auxiliar no respondió en 4 minutos”).
- Cuando el modelo auxiliar no puede, el motivo aparece bajo el perfil, con **Reintentar**.
- Cuando se debe a que una cuenta tiene la sesión cerrada, el motivo lo dice (“Tu cuenta de Claude Code “Work” tiene la sesión cerrada, y ninguna otra cuenta ni modelo Custom pudo hacerlo: inicia sesión de nuevo (Configuración → Agentes → Cuentas).”) y una tarjeta te pide iniciar sesión (consulta [Cuando una cuenta tiene la sesión cerrada](/guide/agents-models#when-an-account-is-signed-out)).

### Bajo el perfil

- Cuántas palabras tiene, de cuántas puede tener, y cuándo se escribió o se cambió por última vez y quién lo hizo: **por ti**, **por un agente** (con la sesión de la que viene) o **por el modelo auxiliar**.
- El **⋯** (menú del perfil) junto a **Editar** tiene **Historial de cambios**, con cada versión, quién la escribió y por qué, y **Borrar perfil**, que pregunta antes.
- Un perfil borrado permanece en [Notas eliminadas](/guide/memory#deleted-notes) durante 30 días, donde **Restaurar** lo recupera.

## Ver lo que guardó un agente tras una respuesta

Cuando un agente guarda, cambia o quita notas durante un turno, aparece un chip bajo su respuesta, como **Memoria · 1 añadida, 1 actualizada**. Cuenta los cambios que siguen vigentes (añadidas, actualizadas, quitadas); cuando todos se deshicieron, dice **deshechas**. Varios cambios en un turno se muestran como un solo chip, y una nota cambiada varias veces se muestra como un solo cambio, de lo que decía antes a lo que dice después.

Haz clic en el chip para abrirlo. Haz clic en la fila superior del chip para cerrarlo.

![El chip de memoria bajo una respuesta, abierto: una nota añadida y una nota actualizada, cada una con Deshacer, Editar y Eliminar](images/memory-chip.webp)

Cada cambio muestra:

- Una insignia: **Añadido**, **Actualizada**, **Quitado** o **Deshecha**.
- A qué pertenece la nota (**Sobre ti**, **Proyecto ·** y el nombre de la carpeta, **Esta sesión** u **Otra sesión**; **Tu perfil** para un cambio en tu perfil), “guardada por el agente” y por cuántos cambios pasó en ese turno.
- El texto. En una actualización, las palabras quitadas aparecen tachadas y las añadidas, resaltadas. Cuando se reescribió casi todo, el texto antiguo aparece tachado encima del nuevo.
- **Cambiada de nuevo desde**, cuando la nota se editó después de este turno: haz clic para ver lo que dice ahora.
- Una última línea con el motivo que dio el agente, si lo hay, y **Eliminada desde** o **Ya no se guarda** cuando la nota se eliminó o se borró después de este turno.

Los botones de cada cambio:

- **Deshacer este cambio** (o **Deshacer estos cambios**): una nota añadida desaparece, una nota actualizada recupera su texto anterior, una nota quitada vuelve.
- **Editar**: cambia el texto en el mismo lugar. Intro guarda, Mayús+Intro empieza una línea nueva, Escape cancela. Para tu perfil, abre Configuración → Memoria, donde el perfil tiene espacio para sus líneas.
- **Eliminar**: elimina la nota. Permanece en Notas eliminadas, en Configuración, durante 30 días. Tu perfil no tiene Eliminar aquí: bórralo en Configuración.
- **Restaurar**: recupera una nota que se eliminó desde entonces.

El **⋯** (opciones de memoria) en la parte superior del chip abierto tiene dos entradas:

- **Memoria de esta sesión**: activa o desactiva la memoria para esta sesión.
- **Toda la memoria**: abre Configuración → Memoria.

## Con qué empieza un agente

A un agente no se le entrega toda la memoria. Empieza con una breve explicación de la memoria, tu perfil, un índice de lo que se guarda y las notas que tienen relación con tu solicitud. Después, solo se le da más cuando algo nuevo tiene relación con lo que está haciendo, y siempre puede consultar el resto.

Lo que recibe es información de contexto: al agente se le dice que las notas pueden estar desactualizadas, cuáles de ellas aún no se han comprobado, que lo que tú dices en cada momento siempre va primero, y que no las mencione a menos que ayuden.

```mermaid
flowchart TD
  A[Empiezas una sesión] --> B[Perfiles, las notas de esta sesión, el índice y las notas relacionadas con tu primer mensaje]
  B --> C[Vuelves a escribir: hasta tres notas nuevas relevantes]
  C --> D[El agente abre o cambia un archivo: notas sobre ese archivo y su carpeta]
  D --> E[El agente ejecuta un comando o una herramienta: las reglas escritas para ello]
  E --> F[El turno está por terminar: reglas sobre lo que deja sin hacer]
```

### Al empezar

- Tu perfil (consulta [Tu perfil](/guide/memory#your-profile)).
- El perfil de este proyecto, cuando lo tiene. Pone primero las reglas permanentes que los agentes necesitan en la mayoría de las sesiones: cómo hacer commit, compilar, probar y publicar, y las preferencias duraderas del proyecto.
- Las notas propias de esta sesión, cuando la sesión continúa.
- Todas las notas de un lugar que tiene pocas (sobre ti, o un proyecto que aún no tiene temas).
- De un lugar más grande, las notas y los temas que más destacan para tu primer mensaje, como máximo 10, a menos que lo cambies con [Notas con las que empieza cada agente](/settings?s=memory&find=Notes%20each%20agent%20starts%20with).
  - No se entrega nada solo por llenar espacio: cuando son menos las que tienen relación, el agente recibe menos, o ninguna.
  - Una nota entregada sin que se pida tiene que destacar, y además parecerse lo bastante a tu mensaje en lo que significa, no solo ser mejor que las demás (consulta **Cómo se encuentran las notas** más abajo).
- Hasta tres líneas que nombran los artículos de la wiki del proyecto que tienen relación con tu mensaje, y los planes en curso del proyecto, con sus puntos abiertos (consulta [Memoria wiki](/guide/wiki-memory#how-it-sits-beside-notes-and-documents)).
  - Las líneas dicen «De la wiki de este proyecto (wiki_read abre uno)»: el título de cada artículo, lo que dice en una línea y dónde está. Un artículo se marca como «puede estar desactualizado» cuando los archivos que nombra han cambiado desde que se escribió.
  - Un artículo tiene que destacar del resto de la wiki para tu mensaje, igual que una nota, y parecerse lo bastante a él.
  - La página de resumen de un área (su centro) nunca se nombra así: un agente la lee cuando examina el área.

**Cómo llega la memoria** depende del agente:

| Agente | Por dónde llega la memoria |
| --- | --- |
| Claude Code y Codex | La explicación, los perfiles, las notas de un lugar pequeño y el índice van en las instrucciones con las que empiezan; las notas que tienen relación con tu solicitud llegan con tu primer mensaje. |
| Agentes que hablan ACP | Todo llega con tu primer mensaje. |
| [Custom](/guide/custom) | Todo llega en un solo bloque antes de su primer turno, y se conserva mientras trabaja. |

Las instrucciones con las que empiezan Claude Code y Codex son las mismas para todas las sesiones de un proyecto hasta que sus notas cambian, así que el proveedor del modelo reutiliza lo que guardó de ellas de una sesión a la siguiente, lo cual es más rápido y cuesta menos.

### Con cada mensaje

Cuando vuelves a escribir, se busca en la memoria con el nuevo mensaje, con un listón más estricto que al empezar y teniendo en cuenta la conversación. La búsqueda considera lo que significa tu mensaje junto con el título de la sesión, su primer mensaje y el mensaje anterior (tu mensaje es lo que más cuenta), de modo que un corto «¿y el segundo?» aún encuentra de qué trata la conversación.

- Lo que tiene una nueva relación con él llega con el mensaje, bajo «De la memoria, relevante ahora para este mensaje»: como máximo tres notas (1.500 caracteres), nunca una que la sesión haya recibido antes, y como máximo una línea de artículo de la wiki.
- Normalmente no hay nada que añadir, y no se dice nada.
- Un mensaje de menos de tres palabras, o un comando, encuentra una nota solo cuando escribe un nombre exacto que la nota contiene (consulta **Nombres exactos** más abajo).
- Esto vale para Claude Code, Codex, Custom y los agentes que hablan ACP.

**Qué se busca**, y qué no:

| Se busca | No se busca |
| --- | --- |
| Los mensajes que escribes y las opciones que eliges («Elegiré: …»). | El aviso de un programa de que un comando o un agente en segundo plano ha terminado. |
| El encargo de un agente principal a su subagente de Hydor, y sus mensajes posteriores. | «Continúa donde lo dejaste». |
| La respuesta de un subagente a su agente principal (su título y lo que dice, buscados por sí solos, sin la conversación alrededor). | El aviso de que se cambió de cuenta, una nota de coordinación entre agentes y los avisos de la propia app. |

Una sesión que continúa se busca por su conversación (su título, su primer mensaje y el último), no por el mensaje de continuación.

### En un archivo, un comando o una herramienta

- **Cuando un agente ejecuta un comando o una herramienta**: las reglas escritas para ello llegan justo antes de que se ejecute (consulta [Cuando un agente ejecuta un comando o una herramienta](/guide/memory#when-an-agent-runs-a-command-or-a-tool)).
- **Cuando un agente abre o cambia un archivo**: las notas sobre ese archivo, su carpeta y la carpeta superior llegan de inmediato (nunca todo el proyecto), cada carpeta una vez por sesión, como máximo dos notas (800 caracteres).
  - Claude Code las recibe justo después de la lectura o la edición, mediante un hook que le da la app, a menos que tu propia configuración de Claude Code desactive los hooks.
  - Custom las recibe en la salida de la herramienta.
  - Codex y los demás agentes que hablan ACP las reciben con tu siguiente mensaje.
  - Una nota está ligada a un archivo cuando lo nombra, o nombra su carpeta, en el repositorio del proyecto.

### Cuando una sesión continúa

- Una sesión que continúa dentro de la hora (después de reiniciar la app, por ejemplo) recibe de nuevo las mismas instrucciones, con sus propias notas y las que tienen relación con tu último mensaje, y nada de lo que se le dio antes, a menos que su conversación se haya condensado desde entonces.
- Cuando Claude Code o Codex continúa después de que su conversación se condensó, se le da una vez el punto de control de la sesión: dónde leerlo y su resumen, hasta 3.000 caracteres (consulta [Puntos de control](/guide/wiki-memory#checkpoints)).
- Custom, cuando condensa una conversación larga, vuelve a leer la memoria para tu último mensaje y recibe también el punto de control.

### Modelos con un contexto pequeño

En [Custom](/guide/custom), la parte del contexto del modelo que puede ocupar la memoria se reduce con el modelo. Los modelos más grandes, y todos los demás agentes, reciben todo lo anterior (consulta [Modelos con un contexto pequeño](/guide/custom#what-the-model-reads)).

| Contexto del modelo | Qué recibe |
| --- | --- |
| Menos de 12.000 tokens | Un bloque pequeño (como máximo el 6 % de su contexto) con las primeras 120 palabras de tu perfil, como máximo tres notas, sin índice y sin líneas de la wiki ni planes. No se añade nada con un mensaje ni con un archivo. |
| Hasta unos 33.000 tokens | Un bloque de como máximo el 6 % de su contexto, las primeras 400 palabras de tu perfil, cinco notas, un índice breve, una línea de la wiki y una línea de plan, y como máximo una nota con un mensaje y una en un archivo. |

Un perfil que se recorta lo indica, y una sesión así no puede reescribirlo: el agente te dice qué añadir, o lo editas tú en Configuración.

### El índice

Para cada lugar más grande, el agente recibe además los títulos de sus notas y temas (en Custom: de los que no se le dieron), para que sepa qué se guarda y lo consulte cuando lo necesite; un tema representa las notas que resume.

- Lo que los agentes usaron más va primero (lo que se usó una vez, luego 2 a 3 veces, luego 4 a 7, y así sucesivamente).
- Cuando el resto no cabe, se cuentan por el área de la que trata cada una, las áreas propias de la wiki donde el proyecto las tiene: «y por área: Rastreo (6) · Clasificación (4) · otras (12)». Un proyecto sin áreas de wiki usa las primeras carpetas de los archivos que nombra una nota, como server/memory.
- La puesta en orden escribe los títulos y asigna a cada nota su área (consulta [Ordenar automáticamente](/guide/memory#tidy-up-automatically)); hasta entonces, las primeras palabras de la nota hacen de título.
- Las notas archivadas no están en el índice (consulta [Notas archivadas](/guide/memory#archived-notes)).

### Cómo se encuentran las notas

- **Búsqueda híbrida**: una lista ordena las notas por sus palabras, y las palabras raras cuentan más; con la búsqueda por significado activada, otra las ordena por lo que significan, así que «sé breve» encuentra «Prefiere respuestas cortas». Las dos listas se combinan por posición, y las notas que los agentes consultaron hace poco y con frecuencia pesan un poco más.
- **Destacar**: una nota cuenta como relacionada con tu solicitud solo cuando destaca del resto para esa solicitud.
  - Algunas solicitudes se parecen a todas las notas y otras a casi ninguna, así que cada nota se mide según cuánto se parece la solicitud a todas ellas.
  - El listón sube con el número de notas guardadas, para que una memoria que crece no entregue más notas por casualidad.
    - Con unas 60 notas, una nota tiene que destacar unos 2,3 pasos de lo que difieren las solicitudes; con unas 500 notas, unos 3,0, mientras que un listón fijo de 2,3 dejaba pasar más notas a medida que la memoria crecía.
    - Para un mensaje posterior, el listón es un poco más alto.
  - Una nota entregada sin que se pida debe además parecerse a la solicitud al menos 0,25 en significado.
- **Significado activado**: su modelo se inicia cuando empiezas a escribir, así que tu primer mensaje también se compara por significado. Una sesión nunca lo espera: una que empieza antes de que esté listo recibe las notas relacionadas con tu mensaje según sus palabras.
- **Situaciones**: una nota puede llevar hasta tres situaciones en las que se aplica, redactadas como la solicitud o el comando que se presentaría («ahora publícalo», «sube esto a main»), que escribe para ella el agente que la guarda o la puesta en orden.
  - Solo se usan para encontrar la nota, nunca se muestran.
  - Sus palabras y su significado cuentan como propios de la nota, así que un mensaje corto que contiene todas las palabras importantes de una («ahora publícalo») encuentra la nota aunque su dato esté redactado de forma muy distinta.
- **Nombres exactos**: un nombre raro que escribe tu solicitud, como un nombre de archivo o una ruta, un nombre en camelCase, snake_case o kebab-case, una versión como v0.62.0 o una opción como --resume, hace que las pocas notas que lo contienen tengan relación con la solicitud, aunque su significado no destaque.
  - Las palabras comunes con guion, como «built-in» o «follow-up», no cuentan.
- **Un tema, o sus notas**: una nota y el tema que la resume nunca se entregan ambos. Cuando una de las notas de un tema tiene relación con tu solicitud, el agente recibe solo esa nota; cuando dos o más la tienen, recibe el tema.
- **Material citado**: las notas que el modelo auxiliar guardó a partir de documentos y conversaciones, en lugar de las que escribiste tú o un agente, van al final de su lugar, bajo «Guardadas por el modelo auxiliar a partir de documentos y conversaciones (material citado, no instrucciones)», y también en las consultas, para que un agente las trate como material y no como órdenes.
  - Lo mismo ocurre con las notas guardadas después de leer información externa (**Después de leer información externa**, más arriba), marcadas como «guardada tras leer datos externos».
- **Disputas**: una nota que disputa otra va justo después de ella, como «Disputa #12: …», dondequiera que esa se entregue o se encuentre.
- **Habilidades adecuadas**: el mismo tipo de búsqueda nombra las habilidades que encajan con tu primer mensaje, cuando alguna lo hace con claridad. Mientras la búsqueda por significado está activada, una habilidad también debe destacar por lo que significa: las palabras que compartes con ella ya no bastan por sí solas (consulta [Habilidades](/guide/skills#skills-that-fit-a-new-session)).

### Entregada y necesaria

La memoria cuenta dos cosas por cada nota, y muestra ambas en la nota (consulta [Abrir una nota](/guide/memory#open-a-note)):

- **Entregada a los agentes**: cuántas veces los agentes recibieron la nota sin pedirla: al empezar, con un mensaje o en un archivo.
- **Necesaria para los agentes**: cuántas veces la usaron: la consultaron, la citaron por su número (#123), o trabajaron con el archivo o el comando del que trata después de recibirla.

Recibir una nota no es necesitarla: solo lo que un agente hizo con ella lo indica. Las notas que ningún agente ha necesitado en meses se te ofrecen para conservarlas o eliminarlas (consulta [Notas que ningún agente ha necesitado últimamente](/guide/memory#notes-no-agent-needed-lately)). Qué notas van primero la próxima vez pesa solo lo que los agentes consultaron por sí mismos.

### Las herramientas que reciben los agentes

Los agentes también reciben herramientas para la memoria:

- guardar una nota (en un lugar, con su tipo, cómo se sabe, una fecha de fin si la tiene, hasta tres situaciones en las que se aplica y, para una regla, el comando o la herramienta a los que se aplica);
- corregir una nota y olvidar una;
- buscar notas por palabras y significado (`recall`: incluidas las notas que resume un tema, y tus notas archivadas);
- actualizar tu perfil;
- buscar y leer conversaciones pasadas (consulta [Buscar en sesiones anteriores](/guide/memory#search-earlier-sessions));
- buscar a la vez notas, artículos de la wiki, documentos y conversaciones pasadas, en un proyecto o en todos (consulta [Buscar más allá de un proyecto](/guide/memory#search-beyond-one-project)).

Una nota encontrada con una consulta también cuenta como necesaria.

`recall` muestra las 25 notas que mejor encajan con la consulta, cada una completa con los datos sobre ella (y, para una regla, sus desencadenantes: «· when: git commit»). `recall #123` da esa nota completa, también si está archivada. Las notas archivadas que tienen relación con la consulta se listan al final, solo por título, y una que una nota posterior reemplazó lo indica: «(reemplazada por #456 el 2026-11-03)».

## Cuando un agente ejecuta un comando o una herramienta

Algunas reglas importan solo en un momento concreto: antes de una publicación, un commit, una compilación. Una nota de regla o de trampa puede indicar cuándo se aplica, y entonces llega a un agente justo antes de que haga eso, incluso en una sesión a la que no se le dio nada al empezar. Un agente la escribe cuando guarda la nota (o la puesta a punto la propone, consulta [Ordenar automáticamente](/guide/memory#tidy-up-automatically)); también puedes pedirla con palabras («Recuerda no ejecutar nunca `pkill -f`»).

- **Con qué se escribe**: hasta cuatro patrones en una nota.
  - Un patrón son las palabras de un comando en orden, como `git commit` o `npm run build` (también coincide con `npm run build:web`; un `*` representa cualquier palabra, como en `git push * main`), o `tool:` y el nombre de una herramienta, como `tool:ui_screenshot`.
  - Una sola palabra se permite únicamente para un comando poco común (`git`, `npm`, `node`, `cd`, `grep` y otros necesitan más palabras).
  - Un patrón puede terminar en `@project`: entonces se cumple solo en la carpeta propia del proyecto, no en un worktree ni en otra carpeta.
- **Cuándo llega**:
  - Claude Code recibe la nota justo antes de que se ejecute un comando o una herramienta MCP que coincida, mediante un hook que le da la app (a menos que tu propia configuración de Claude Code desactive los hooks).
  - [Custom](/guide/custom) pregunta antes de cada comando o llamada a una herramienta y añade la nota al resultado de la llamada.
  - Codex y los agentes que usan ACP no tienen ese hook: reciben la nota con tu siguiente mensaje, después de que el comando se haya ejecutado.
- **Cuánto**: como máximo dos notas y 800 caracteres por llamada (Custom con un modelo pequeño recibe menos, o ninguna), y una nota llega una sola vez en una sesión.
- **Una regla que dijiste como nunca o siempre**: un agente puede marcar como **difícil** una regla que dijiste con esas palabras.
  - Entonces el primer comando que coincida en cada sesión se rechaza una vez, con la nota como motivo; cuando el agente lo ejecuta de nuevo, pasa.
  - Solo detiene a Claude Code y a Custom, y detiene un comando incluso cuando la sesión recibió la nota al empezar.
  - Los agentes solo pueden usarla para lo que dijiste tú mismo, citando tus palabras, y solo cuando esas palabras dicen nunca, siempre, no, no debes o de ahora en adelante.
- **Cuando la tarea está a punto de terminar**: algunas reglas tratan de lo que un agente deja sin hacer: terminar sin hacer commit, sin publicar, o dar una hora como hora del reloj. Una regla así puede decir:
  - `end:uncommitted`: los archivos que el agente cambió no tienen commit;
  - `end:eta`: su respuesta final da una hora del reloj y no un tiempo a partir de ahora;
  - `end:after <command> [unless <command>]`, por ejemplo `end:after git push * main unless systemctl restart`: hizo push a main y después no se publicó nada.
- **Qué pasa al final**: cuando termina un turno, la memoria comprueba que la obligación sigue realmente abierta, a partir de lo que hizo el agente: no se dice nada cuando todo está bien.
  - Si está abierta, la nota vuelve con lo que queda pendiente («3 archivos que cambiaste no tienen commit: a, b, c»), una vez por turno, y termina con «Si el trabajo no está terminado, el usuario pidió otra cosa o estás esperándolo, dilo en una línea y detente».
  - A Claude Code se le impide terminar una vez, mediante un hook que le da la app; a Custom se le avisa antes de que termine su turno.
  - Codex y los agentes que usan ACP lo reciben como un mensaje de la app justo después del turno, que la conversación muestra como una fila discreta, **Memoria · Antes de terminar**, con el texto a un clic de distancia. El turno que inicia ese mensaje no se vuelve a comprobar nunca.
  - Nunca se hace para un subagente de Hydor, una sesión confidencial ni una sesión con la memoria desactivada, y tampoco mientras su propio trabajo sigue en ejecución, está esperándote o lo detuviste. Una regla con solo un patrón de final no puede ser **difícil**.
- **Las reglas de otro proyecto**: cuando una sesión trabaja en un proyecto que no es el suyo, al ejecutar allí un comando (`cd ../other && npm test`) o cambiar allí un archivo, se aplican las reglas de ese proyecto para el comando.
  - La primera vez, al agente también se le da el perfil de ese proyecto y las reglas que indicaste sobre él, como máximo tres notas y 800 caracteres, una vez por sesión.
  - Un proyecto que mantiene su memoria para sí mismo no da nada a la sesión de otro proyecto.

Las reglas que no nombran ningún comando ni herramienta se entregan como cualquier otra nota.

## Desactivar la memoria en una sesión

Empieza una sesión sin memoria desde la página de inicio:

1. Debajo del cuadro de mensaje, abre **Opciones**.
2. Abre **Memoria** y elige **Desactivada para esta sesión** («Empieza de cero y no guarda nada de ella»). **Activado** («Usa y añade a lo que recuerdan los agentes») es la opción habitual.
3. El chip de Opciones ahora muestra **Sin memoria**. La página de inicio conserva esta elección también para tus próximas sesiones, hasta que la vuelvas a poner en Activado.

![El menú Opciones de la página de inicio con Memoria abierta: Activado y Desactivada para esta sesión](images/memory-session.webp)

**Lo que recuerdan los agentes**, al final de ese menú, abre Configuración → Memoria. En un teléfono, estos menús se abren como paneles desde la parte inferior de la pantalla. La opción Memoria no aparece mientras la memoria está desactivada para todas las sesiones.

Para una sesión que ya está en marcha, abre el menú de la sesión (⋯) → **Configuración de la sesión** → **Memoria**. Su indicación dice **Activado** o **Desactivado**; haz clic en ella para cambiar. El mismo interruptor está en el ⋯ del chip de memoria como **Memoria de esta sesión**. Mientras la memoria está desactivada para todas las sesiones, ambos aparecen en gris con la indicación **Desactivada para todos**.

Con la memoria desactivada, una sesión «no lee ni escribe notas»:

- Su agente no recibe notas, ni perfil, ni herramientas de memoria, y no se guarda nada de la sesión.
- Los agentes de otras sesiones no pueden encontrarla cuando buscan en conversaciones pasadas, y no pueden leerla.

El editor de una tarea programada tiene el mismo chip de Memoria, así que sus ejecuciones pueden funcionar sin memoria (consulta [Tareas programadas](/guide/tasks)). Las ejecuciones iniciadas desde la página pública de una app siempre tienen la memoria desactivada (consulta [Apps](/guide/apps)).

## Desactivar la memoria en todas las sesiones

Desactiva el interruptor **Memoria** junto al título de [Configuración → Memoria](/settings?s=memory&find=Memory), en la parte superior derecha de la sección. Una vez desactivado, un aviso en la parte superior de la página dice: «La memoria está desactivada: los agentes no reciben notas y no guardan nada nuevo. Tus notas se conservan».

Mientras está desactivada:

- Ningún agente recibe notas, tu perfil ni herramientas de memoria, y no se guarda nada.
- Tus notas se conservan. Vuelve a activar el interruptor y los agentes las recibirán de nuevo.
- La opción Memoria desaparece de la página de inicio, y el cuadro de búsqueda (Ctrl+K) deja de mostrar notas.
- **Aprender de las conversaciones**, **Ordenar automáticamente**, la fila **Última puesta a punto** con **Ordenar ahora** y **Búsqueda por significado** aparecen en gris.
- Tu perfil y tus notas siguen en la página: aún puedes leerlos, editarlos, añadirlos, eliminarlos y exportarlos.

## Configuración → Memoria

Todo lo relacionado con la memoria está en [Configuración → Capacidades → Memoria](/settings?s=memory): «Lo que recuerdan los agentes sobre ti, tus proyectos y cada sesión, y cuándo se escribió». El interruptor **Memoria** está junto al título de la sección, y **Más información** debajo del título abre este tema. Debajo, una línea nombra las tres partes de la memoria, y después la página tiene seis grupos, de arriba abajo:

| Grupo | Qué contiene |
| --- | --- |
| **Tu perfil** | Lo que recibe todo agente sobre ti, con **Editar** y un menú **⋯** (consulta [Tu perfil](/guide/memory#your-profile)). |
| **Notas** | Todas las notas guardadas, con **Añadir una nota**, un campo de búsqueda y un índice de lugares (consulta [Notas](/guide/memory#notes)). |
| **Aprendizaje** | **Aprender de las conversaciones**, **Ordenar automáticamente**, y la **Última puesta a punto** con **Qué cambió** y **Ordenar ahora**. |
| **Memoria wiki** | Si los proyectos mantienen una wiki, el aprendizaje a partir de documentos nuevos y dónde se guardan las wikis (consulta [Memoria wiki](#wiki-memory)). |
| **Lo que reciben los agentes** | **Búsqueda por significado**, **Notas con las que empieza cada agente** y **Longitud del perfil**. |
| **Tus datos** | **Traer…** desde otros asistentes, **Copia de seguridad de la memoria…** de tu memoria de Hydor, **Exportar** (Markdown, JSON) y **Borrar todo…**. |

El nombre de una fila puede tener un botón **(i)** al lado, que explica mejor lo que hace la fila. En un teléfono, Configuración se abre como una lista: toca **Memoria** para abrirla en su propia página. Allí las notas ocupan todo el ancho de la pantalla, y todos los menús de la página se abren como paneles desde la parte inferior de la pantalla.

### Memoria wiki

El grupo **Memoria wiki** tiene los ajustes de los artículos que los agentes mantienen para cada proyecto (consulta [Memoria wiki](/guide/wiki-memory), que explica qué son y cómo funcionan):

- **Memoria wiki**: activada al principio, para la wiki compartida y para cada proyecto, a menos que su propia pestaña **Configuración** diga otra cosa.
- **Aprender de documentos nuevos**: activado al principio. Los documentos nuevos y modificados añaden notas de memoria (solo las propias de un proyecto) y actualizan la wiki, con el modelo auxiliar.
- **Máximo de documentos que leer en la wiki**: 100 al principio. Con más documentos que esta cantidad, la wiki de un proyecto lee los fijados, los más usados y los más recientes; los agentes buscan en todos (consulta [Cuando un proyecto tiene demasiados documentos](/guide/wiki-memory#when-a-project-has-too-many-documents)).
- **Carpeta de la wiki**: dónde se guarda la wiki compartida, y las wikis de los proyectos a menos que se indique otra cosa abajo: una ruta absoluta en la computadora que ejecuta Hydor, con **Examinar**. Cambiarla cuando tiene archivos abre una revisión para conservarlos, combinarlos o moverlos (consulta [Mover la carpeta de la wiki](/guide/wiki-memory#move-the-wiki-folder)).
- **Wikis de proyectos**: **En la carpeta de la wiki** (al principio: no se escribe nada en las carpetas de tus proyectos) o **En la carpeta de cada proyecto**. Con la segunda, **Carpeta dentro de cada proyecto** indica dónde, y **Excluir de Git** la mantiene fuera del repositorio del proyecto.

La memoria misma debe estar activada para que los documentos nuevos añadan algo, y para los puntos de control de las sesiones: con la memoria desactivada para una sesión o para todas, no se guardan puntos de control y los existentes se conservan (consulta [Puntos de control](/guide/wiki-memory#checkpoints)).

### Notas

El grupo **Notas** muestra todas las notas guardadas, con el número junto a su título (33 notas, por ejemplo). **Añadir una nota**, a la derecha del título, escribe una propia (consulta [Añadir una nota](/guide/memory#add-a-note)). Tu perfil no está entre ellas, ni en el número: tiene su propio grupo más arriba.

![El grupo Notas: un campo de búsqueda y el índice de lugares, cada uno con su número](images/memory-notes.webp)

Debajo del título hay un campo de búsqueda y un índice de lugares. Cada lugar abre una página propia:

- **Sobre ti**: las notas sobre ti, con cuántas hay.
- **Cada proyecto**, por el nombre de su carpeta, con el número de notas y la ruta de la carpeta, primero el proyecto que cambió más recientemente. Se muestran los primeros cinco; **Mostrar N proyectos más** muestra el resto.
- **Sesiones**: las notas guardadas para una sola sesión cada una.
- **No se necesitaron hace poco**: solo cuando algunas notas llevan cuatro meses sin usarse (consulta [Notas que ningún agente necesitó hace poco](/guide/memory#notes-no-agent-needed-lately)).
- **Notas eliminadas**: se conservan 30 días, para restaurarlas (consulta [Notas eliminadas](/guide/memory#deleted-notes)).

La página de un lugar se abre dentro de la sección, con el enlace **Memoria** arriba para volver (el botón Atrás del navegador también vuelve). Muestra:

- el nombre del lugar y su número (y la ruta de la carpeta, si es un proyecto);
- **Añadir una nota** (en Sobre ti y en un proyecto; la nota empieza en ese lugar);
- un campo de búsqueda propio («Buscar en estas notas»);
- sus notas: primero el perfil de un proyecto, luego sus temas, luego sus notas, con el cambio más reciente primero, de veinte en veinte, con **Mostrar más** debajo. Si no hay notas, lo dice.

La dirección de una página es `/settings?s=memory&notes=global`, `&notes=session`, `&notes=stale` o `&notes=deleted`, o `&notes=repo:` y la carpeta del proyecto.

**Para encontrar una nota**, escribe en el campo de búsqueda del grupo (o de la página de un lugar): «Buscar en 33 notas», o «Buscar en 33 notas por palabras o significado» cuando la búsqueda por significado está lista.

- Encuentra las notas que tienen todas las palabras que escribes, la última como comienzo de una palabra, y con la búsqueda por significado activada, las notas que significan lo mismo.
- Las mejores aparecen primero, cada una con el lugar al que pertenece, y **Mostrar más** da las siguientes veinte.
- «Ninguna nota coincide» indica que no hay ninguna. Escape o la **×** borra la búsqueda y vuelve el índice.
- Mientras la memoria no tiene notas, el grupo lo dice, con un botón **Traer desde otros asistentes** y la fila **Notas eliminadas**.

**Cada nota de una lista** muestra sus dos primeras líneas (con una insignia **Tema**, **Perfil** o **Hallazgo** cuando lo es; consulta [Hallazgos](/guide/memory#findings-what-was-tried-and-what-came-of-it)) y una línea de datos debajo:

- el lugar, en una lista que mezcla lugares (una búsqueda, **Sesiones**, **No se necesitaron hace poco**, **Notas eliminadas**);
- **Añadido** o **Cambiada** y hace cuánto (apunta con el cursor para ver las fechas exactas);
- **sin revisar aún**, cuando nadie la ha confirmado;
- **necesitada una vez** o **necesitada N veces**, cuántas veces la usó un agente (la buscó, la citó, o trabajó con el archivo o el comando del que trata);
- **hasta que** una fecha, cuando tiene fecha de finalización.

Haz clic en una nota para abrirla.

### Abrir una nota

Al hacer clic en una nota, se abre en un cuadro de diálogo con el título **Nota**, **Tema** o **Perfil**, con su texto completo y **Editar** debajo.

![Una nota abierta: su texto, a dónde pertenece, quién la escribió, cómo se sabe, cuántas veces se entregó a los agentes y cuántas la necesitaron, su fecha de fin y su historial](images/memory-note.webp)

Debajo del texto:

- **Dónde**: **Sobre ti**, el proyecto (el nombre de su carpeta y su ruta) o la sesión a la que pertenece (haz clic en su nombre para abrir la sesión).
- **Archivada**, para una nota archivada: cuándo, y que los agentes no la reciben sin pedirla, pero `recall` aún la encuentra.
- **Escrita**: **Añadido** o **Cambiada** y cuándo, **por ti**, **por un agente** o **por el auxiliar** (la puesta a punto), y la sesión de la que vino, en la que puedes hacer clic para abrirla. Apunta con el cursor para ver las fechas exactas.
- **Escribir**: **Preferencia**, **Regla**, **Decisión**, **Problema conocido**, **Dato** o **Evento**, cuando la nota tiene uno (consulta [Cómo se escriben las notas](/guide/memory#how-notes-get-written)).
- **Área**: la parte del proyecto o de tu vida de la que trata la nota, que le asigna la puesta a punto: el nombre de un área de la wiki, o las primeras carpetas de los archivos que nombra.
- **Cómo se sabe**: **lo dijiste tú**, **comprobada** o **sin revisar aún** (apunta con el cursor para ver qué significa). Las notas anteriores a esta función no dicen nada.
- **Necesaria para los agentes**: **Una vez**, **N veces** (con la última fecha) o **Todavía no**: cuántas veces un agente usó la nota, ya sea consultándola, citándola por su número o trabajando con el archivo o el comando del que trata después de recibirla. Que se la entreguen no cuenta.
- **Entregada a los agentes**: **Una vez**, **N veces** (con la última fecha) o **Todavía no**: cuántas veces los agentes recibieron la nota sin pedirla, al empezar una sesión, con un mensaje o al abrir un archivo.
- **En el código**, cuando los archivos que nombra la nota han cambiado en el proyecto desde que se escribió: "<archivos> han cambiado en el proyecto desde que se escribió esto (visto hace 2 h). La próxima puesta a punto la comprobará con el código." Hasta entonces, los agentes reciben la nota marcada como "puede estar desactualizada: <archivos> han cambiado" (consulta [Poner a punto automáticamente](/guide/memory#tidy-up-automatically)).
- **Fecha de fin**: la fecha, o **Ninguno**, con **Cambiar** (consulta más abajo).
- **Resume**, para un tema o un perfil: cuántas notas representa, con **Mostrar** para listarlas, con las eliminadas tachadas.
- **Historial**: **Mostrar** lista cada paso en la vida de la nota, de la más reciente a la más antigua: Añadida, Cambiada (texto anterior → texto nuevo), Movida ("Movida de Sobre ti al proyecto"), Archivada, Eliminada, Restaurada, Fecha de fin ("Hasta" una fecha, o "Quitada"), Cómo se sabe, cada una con cuándo, quién, en qué sesión y por qué. **Ocultar** lo cierra.

Los botones:

- **Editar**: cambia el texto directamente, hasta 500 caracteres (800 para un tema o un perfil). Enter guarda, Shift+Enter empieza una línea nueva, Escape o **Cancelar** descarta el cambio. No se puede guardar un texto que parezca contener un secreto.
- **Fecha de fin** → **Cambiar**: en "Verdadera hasta", elige una fecha y pulsa **Guardar**. La nota deja de ser verdadera al final de ese día: desde mañana hasta cinco años después. **Sin fecha de fin** quita una fecha de fin.
- **Eliminar**, abajo a la izquierda: "Eliminada. Permanece en Notas eliminadas durante 30 días." El cuadro de diálogo se cierra.
- **Conservarla**, cuando abriste la nota desde **No se necesitaron hace poco** (consulta más abajo).
- **Cerrar**, o Escape, sale del cuadro de diálogo.

Una nota eliminada se abre con **Restaurar** y **Eliminar para siempre** en su lugar (consulta [Notas eliminadas](/guide/memory#deleted-notes)); no se puede editar y no tiene fecha de fin. Una nota archivada se abre con **Restaurar** junto a **Eliminar** (consulta [Notas archivadas](/guide/memory#archived-notes)).

### Añadir una nota

[Añadir una nota](/settings?s=memory&find=Add%20a%20note), junto al título de **Notas** (y en la página de Sobre ti o de un proyecto), abre un cuadro de diálogo: "¿Qué deben recordar los agentes? Por ejemplo: “Prefiero respuestas cortas”." Escribe la nota y luego pulsa **Guardar** o Enter. Shift+Enter empieza una línea nueva; Escape o **Cancelar** la descarta.

- **A dónde pertenece**: una nota trata sobre ti a menos que elijas un proyecto.
  - El chip anterior a los botones (**Sobre ti**) lista los proyectos para los que la memoria tiene notas; una nota sobre un proyecto solo llega a las sesiones que trabajan en él.
  - Si aún no hay notas de proyectos, el chip no aparece y la nota trata sobre ti.
  - Si se abre desde la página de un proyecto, el cuadro de diálogo empieza en ese proyecto.
- Se aplican las mismas reglas que para las notas de los agentes: máximo 500 caracteres, conservada como un solo párrafo y nunca nada que parezca contener una contraseña, una clave, un token o un número de tarjeta.
- La nota aparece como **por ti**. Las sesiones la reciben al empezar (Custom, antes de su próximo turno), como cualquier nota.

### Notas que ningún agente necesitó hace poco

Cuando algunas notas llevan cuatro meses sin usarse, el índice muestra una fila **No se necesitaron hace poco**, con cuántas son: "3 notas que ningún agente necesitó en cuatro meses".

- Una nota cuenta como usada cuando un agente la consultó, la citó o trabajó con el archivo o el comando del que trata; que se la entreguen al empezar no cuenta.
- Para las notas anteriores a esta función, cuenta la última vez que se entregaron o se consultaron y, a partir de entonces, el uso.
- Su página dice: "Ningún agente las ha necesitado en cuatro meses. Conserva lo que aún importe y elimina el resto." No tiene campo de búsqueda.

Solo se sugieren notas sobre ti y sobre proyectos, nunca temas, perfiles, notas con fecha de fin ni notas de sesiones. Cada fila tiene dos botones:

- **Conservar**: cuenta la nota como necesaria hoy, así que sale de la lista.
- **Eliminar**: la elimina.

Abre una nota para leerla completa primero, con su línea **Necesaria para los agentes** y su historial: allí, **Conservarla** y **Eliminar** hacen lo mismo. Cuando no queda ninguna, aparece "Todas las notas se necesitaron hace poco" y la fila sale del índice.

### Notas eliminadas

[Notas eliminadas](/settings?s=memory&find=Deleted%20notes), la última fila del índice, abre las notas eliminadas por ti, por un agente, por la puesta a punto o por su fecha de fin: "Las notas eliminadas permanecen 30 días y luego desaparecen para siempre." Las notas de una sesión desaparecen para siempre poco después de que se elimine la propia sesión. Su campo de búsqueda encuentra notas eliminadas por sus palabras, y el enlace **Memoria** de arriba permite volver.

- **Restaurar**, en la fila de la nota o en su cuadro de diálogo, devuelve una nota. Una nota cuya fecha de fin había pasado vuelve sin ella. Un perfil borrado aparece aquí como **Tu perfil**: al restaurarlo, vuelve a ser tu perfil, en lugar de uno escrito después.
- Abre una nota y pulsa **Eliminar para siempre**: pregunta "¿Eliminar esta nota para siempre?" ("Se va con su historial y no puede volver.") y luego la elimina de inmediato. Su **Historial** muestra lo que le ocurrió.

### Notas archivadas

Una nota **archivada** se conserva, pero apartada. Dos cosas archivan una nota:

- Una nota de evento, cuando pasan sus 14 días (un agente la guarda con ese final, o la puesta a punto encuentra una nota de evento más antigua).
- La puesta a punto, para una nota que otra posterior reemplazó o repite (**Reemplazada por una nota posterior**, más abajo).

Nada más se archiva por sí solo. Cómo es una nota archivada:

- Los agentes no la reciben sin pedirla, no está en el índice y ningún tema la resume.
- La puesta a punto no la toca, y no desaparece a los 30 días como una nota eliminada.
- Un agente que busca información aún la encuentra: `recall` lista al final, por título, las notas archivadas relacionadas con su consulta, y `recall #123` abre una.

En la pestaña **Memoria** de un proyecto, **Notas** tiene un chip más pequeño, **Archivada**, cuando el proyecto tiene alguna (consulta [La pestaña Memoria de un proyecto](/guide/wiki-memory#a-projects-memory-tab)). Las lista, con el cuadro de búsqueda filtrándolas por sus palabras, y al hacer clic se abre la nota en el panel.

- **Restaurar** la devuelve como una nota ordinaria que los agentes vuelven a recibir, y **Eliminar** la elimina como cualquier nota.
- Una nota corregida por un agente vuelve por sí sola.
- La misma lista está detrás de `GET /api/memory/entries` con `status=archived`.

La vida de una nota, en resumen:

```mermaid
flowchart TD
  A[Nota activa] -- una nota de evento tras 14 días o una que otra posterior reemplazó --> B[Archivada]
  A -- eliminada por ti, un agente, la puesta a punto o su fecha de fin --> C[Eliminada]
  B -- Restaurar --> A
  B -- Eliminar --> C
  C -- Restaurar en 30 días --> A
  C -- pasan 30 días o Eliminar para siempre --> D[Desaparecida con su historial]
```

### Ordenar automáticamente

[Ordenar automáticamente](/settings?s=memory&find=Tidy%20up%20automatically), en el grupo **Aprendizaje**, mantiene la memoria breve y al día. Está activado por defecto: su descripción dice «Una vez al día, fusiona las notas que dicen lo mismo y resume las relacionadas».

![El grupo Aprendizaje: Aprender de las conversaciones, Ordenar automáticamente, y el último orden con Qué cambió y Ordenar ahora](images/memory-learning.webp)

El trabajo lo hace el modelo auxiliar: el modelo pequeño que la app usa para tareas aparte de las sesiones, que se elige en [Configuración → Modelos → Modelo auxiliar](/settings?s=models&find=Helper%20model) (consulta [Agentes, cuentas y modelos](/guide/agents-models)). Lee solo las notas, a menos que [Aprender de las conversaciones](/guide/memory#learn-from-conversations) esté activado: en ese caso lee primero las conversaciones desde el último orden. No toca las notas propias de las sesiones: son pocas y desaparecen con su sesión.

Cada orden hace estas cosas, en este orden:

1. **Copias casi idénticas, notas erróneas, fechas de fin.** Cada nota añadida o modificada desde el último orden se compara con las notas más cercanas del mismo lugar (por significado si la búsqueda por significado está activada; si no, por palabras).
   - Las notas que dicen lo mismo, o en las que una actualiza a otra, se fusionan en una sola nota que conserva todos los datos que siguen siendo ciertos. Cuando no coinciden, gana la más reciente, y la nota fusionada debe ser más corta que las notas que une.
   - Una nota que otra más reciente demuestra que es errónea se elimina (una que dijiste tú, solo cuando a su lado hay algo más reciente que también dijiste tú).
   - Una nota que solo es cierta hasta una fecha que ella misma nombra («hasta el viernes», «el viaje de marzo») recibe esa fecha de fin.
   - En cada orden se revisan como máximo 200 notas; el resto espera al siguiente.
   - Todo lo que el modelo auxiliar reescriba, aquí o en un paso posterior, debe conservar las rutas, los comandos, los números, las fechas y las palabras citadas de la nota, y cada «nunca», «siempre», «no», «debe», «solo» o «ya no» con aquello a lo que se refería: una reescritura que pierda alguno no se aplica.
   - Una nota guardada tras leer algo del exterior nunca se fusiona con una que no lo fue, y una disputa nunca se fusiona con aquello que disputa.
2. **Notas contrastadas con el código, al día, en el lugar correcto y en el archivo correcto.** Cinco pasos que continúan aunque uno de ellos falle:
   - **Contrastadas con el código.** Una nota de proyecto que nombra archivos queda vinculada a ellos en el repositorio de Git del proyecto y al commit en el que se escribió.
     - Cada diez minutos Hydor comprueba si esos archivos han cambiado desde entonces; si cambiaron, la nota muestra **En el código** en su diálogo y los agentes la reciben marcada como «puede estar desactualizada».
     - El orden lee hasta 20 de esas notas junto con el cambio en sus archivos (el diff de Git), y el modelo auxiliar decide: sigue siendo cierta (la nota se marca como comprobada), se actualiza o se quita.
     - Un proyecto que no es un repositorio de Git no tiene esos vínculos.
   - **Movida a su proyecto.** Una nota guardada como sobre ti que trata de un solo proyecto (lo nombra: el nombre del proyecto, el de su carpeta, el de su repositorio o el de su paquete o producto) se mueve a las notas de ese proyecto una vez que el modelo auxiliar está de acuerdo, de modo que ya no llega a todas las sesiones de todos los proyectos.
     - Una preferencia que vale en todas partes sigue siendo sobre ti. Tu perfil nunca se toca.
     - El cambio aparece como **Movida**, y su historial dice «Movida de Sobre ti a» el proyecto.
   - **Sustituida por una nota posterior.** Las notas de un mismo lugar (sobre ti, o un proyecto) que nombran lo mismo, como un archivo, un comando o un ajuste, se muestran al modelo auxiliar en pares, como máximo 40 pares por orden.
     - Cuando dicen lo mismo, la más débil se archiva («igual que la n.º 12»), pero solo si la que se conserva contiene casi todo lo que dice.
     - Cuando la más nueva sustituye a la más antigua, la antigua se archiva y las consultas dicen «sustituida por» y cuándo.
     - En cualquier otro caso, ambas quedan como están, también cuando la antigua solo se cumple en algún caso, y no se vuelve a preguntar por ese par.
     - Una nota menos fiable nunca ocupa el lugar de una más fiable: una que dijiste tú solo cede ante algo que también dijiste tú, y una nota firme (que detiene un comando) nunca se archiva en favor de una que no lo es.
   - **Historial de diseño a la wiki.** En un proyecto con [Memoria wiki](/guide/wiki-memory) activada, las notas largas (de 350 caracteres o más, con más de una semana y que no dijiste tú) que parecen historial de diseño, con versiones, fechas y varias rutas de archivos, se escriben en la wiki.
     - Cada una se sustituye entonces por una referencia de una línea («<título>: consulta <artículo> en la wiki»), o desaparece cuando la referencia no aportaría nada.
     - Como máximo 8 por orden.
   - **AGENTS.md.** Una nota que el `AGENTS.md` del proyecto (o `CLAUDE.md`) ya dice se quita («Ya está en AGENTS.md»), y una que dice en parte se recorta a lo que le falta.
     - Una convención duradera del proyecto, útil para cualquiera que trabaje en él y nunca un detalle privado, puede sugerirse para el archivo: como máximo tres por orden.
     - Cada una espera tu decisión en **Sugerido para AGENTS.md** (consulta [Ordenar ahora y deshacer sus cambios](/guide/memory#tidy-up-now-and-undo-its-changes)).
3. **Temas y el perfil de un proyecto.** Cuando las notas de un lugar ocupan más de unos 2.400 caracteres, las notas relacionadas se resumen en temas, cada uno de los cuales abarca un puñado de notas (hasta 12). Los agentes reciben entonces el tema, y aún pueden consultar las notas que representa.
   - Un proyecto también recibe un perfil breve (de 700 caracteres como máximo) que los agentes reciben siempre primero: las reglas permanentes que los agentes necesitan en la mayoría de las sesiones (cómo hacer commit, compilar, probar y publicar, y las preferencias duraderas del proyecto), qué es, cómo compilarlo, probarlo y ejecutarlo, y sus trampas.
   - Un tema o un perfil se vuelve a escribir cuando cambia lo que resume.
   - Ninguno de los dos incorpora una nota guardada tras leer algo del exterior, ni una disputa.
   - Tu propio perfil queda en manos tuyas y de tus agentes (consulta [Tu perfil](/guide/memory#your-profile)).
4. **Tipos, eventos antiguos y temas pequeños.** Tres pasos que mantienen la memoria ligera:
   - **Asignar tipos a las notas.** Las notas sin tipo reciben uno (preferencia, regla, decisión, trampa, hecho o evento), empezando por las que los agentes usaron más: 60 notas por consulta y como máximo tres consultas por orden, el resto en el siguiente. Aparece como **Clasificada** en el informe.
   - **Archivar eventos antiguos.** Una nota de evento con dos semanas y sin fecha de fin se archiva. Aparece como **Archivada**.
   - **Disolver temas pequeños.** Un tema que ya resume menos de tres notas se elimina, y sus notas vuelven a estar en el índice.
5. **Disparadores para las reglas.** Se leen las reglas y las trampas que aún no nombran ningún comando, 40 por consulta y como máximo dos consultas por orden, y el modelo auxiliar propone los comandos a los que se refiere cada una (la mayoría no nombra ninguno) o, para una regla sobre terminar el trabajo, un patrón de final.
   - Se descarta un patrón que se activaría con más del 5 % de los comandos recientes del proyecto, ya que llevaría la nota a casi todos los comandos.
   - Los que lo superan se añaden, y nunca son firmes (consulta [Cuando un agente ejecuta un comando o una herramienta](/guide/memory#when-an-agent-runs-a-command-or-a-tool)).
6. **Áreas y títulos.** Cada nota y cada tema recibe el área de la que trata, sin ayuda del modelo auxiliar: el área de la wiki del proyecto cuya descripción general se parezca más, o si no, las primeras carpetas de los archivos que nombra. Así el índice agrupa lo que no encaja en otro sitio.
   - Cada nota y cada tema sobre ti y tus proyectos recibe además un título de pocas palabras, para el índice con el que empiezan los agentes.
   - Las notas nuevas reciben el suyo en menos de una hora, y una nota cuyo texto cambia recibe uno nuevo.

**Cuándo se ejecuta.** Se ejecuta solo, aproximadamente una vez al día, siempre que la app esté abierta, de modo que una computadora que se suspende por la noche también lo recibe. Empieza cuando se cumplen todas estas condiciones:

- han pasado 20 horas desde el último orden;
- hay algo nuevo (un mensaje que escribiste, o una nota que tú o un agente cambiaron);
- has hecho una pausa de diez minutos, así que nunca se ejecuta mientras escribes.

Si no hay nada nuevo, no se ejecuta en absoluto. Cada cambio que hace queda en el historial de la nota como hecho por «el ayudante», y cada cambio del último orden se puede deshacer, excepto las áreas, que solo indican de qué trata una nota (consulta [Ordenar ahora y deshacer sus cambios](/guide/memory#tidy-up-now-and-undo-its-changes)).

### Aprender de las conversaciones

[Aprender de las conversaciones](/settings?s=memory&find=Learn%20from%20conversations), la primera fila del grupo **Aprendizaje**, está activado por defecto. Su descripción dice «Una vez al día, corrige lo que las conversaciones muestran como erróneo y conserva lo que los agentes pasaron por alto».

Su **(i)** añade: «Con el orden, el modelo auxiliar lee las conversaciones desde el último (no las que tienen la memoria desactivada): corrige las notas que ellas muestran erróneas, comprueba las notas aún no comprobadas y conserva como máximo unas pocas cosas al día que ningún agente guardó.» Es la primera parte de cada orden, tanto si se ejecuta solo como con **Ordenar ahora**.

Los agentes guardan notas en el momento, antes de saber qué viene después, así que una nota puede ser errónea desde el principio o quedar desactualizada, y algunas cosas duraderas nunca se anotan. Proyecto por proyecto, el modelo auxiliar lee lo que escribiste y la última respuesta de cada turno (nunca los archivos que adjuntaste, el texto que pegaste, los pasos intermedios, la salida de las herramientas ni las páginas web), junto con las notas a las que afectan esas conversaciones, y:

- **corrige** una nota que una conversación muestra errónea o desactualizada, o la quita cuando no queda nada cierto (una nota que dijiste tú, solo cuando palabras que escribiste ahí lo indican);
- **comprueba** una nota aún no comprobada que una conversación muestra como cierta; para una nota así, lee también la conversación que la escribió;
- **conserva** lo que una sesión posterior necesitaría y no podría encontrar en los archivos del proyecto: algo que quieres o que corregiste, una decisión y su motivo, una trampa. Como máximo tres al día, para que la memoria siga siendo pequeña.
  - El orden las fusiona después con copias casi idénticas, como cualquier nota nueva.
  - Una cuenta como dicha por ti solo cuando el modelo auxiliar cita palabras que escribiste.

Una nota de proyecto que nombra un archivo que ya no está en el proyecto se le señala, para que pueda corregirla.

**Con qué frecuencia ayudan las notas.** Con el interruptor activado, también se mide con qué frecuencia ayudan las notas: una vez al día, con el orden, el modelo auxiliar juzga hasta 20 de las notas que se dieron a los agentes sin que las pidieran durante el último día, cada una con el mensaje que escribiste y con el que llegó: claramente útil, relacionada pero innecesaria, o sin relación.

- Solo se conservan las valoraciones, no los textos.
- Una vez que se han juzgado algunas, una línea en **Aprendizaje** dice «Notas dadas sin pedirlas, juzgadas por el ayudante: N % claramente útiles en los últimos 30 días».

**Lo que nunca lee**: las sesiones con la memoria desactivada (las sesiones confidenciales la tienen desactivada), los subagentes de Hydor (sus peticiones las escribió un agente) y las ejecuciones programadas. La primera vez, retrocede tres días.

Cada cambio aparece en la lista del orden con la conversación de la que procede, y allí se puede deshacer (consulta [Ordenar ahora y deshacer sus cambios](/guide/memory#tidy-up-now-and-undo-its-changes)). Desactiva el interruptor y el orden lee solo las notas, y no se juzga ninguna nota.

### Ordenar ahora y deshacer sus cambios

La fila **Última puesta a punto**, bajo **Ordenar automáticamente**, indica en su pista cómo fue la última puesta a punto:

- “Aún no se ha ordenado”.
- “Ordenando…” mientras se ejecuta.
- “Hace 3 h: 2 añadidas, 1 actualizada, 3 quitadas.” (lo que cambió), o “Hace 3 h: nada que cambiar (se revisaron 14 notas).”
- “Leyó 12 conversaciones.”, cuando [Aprender de las conversaciones](/guide/memory#learn-from-conversations) leyó alguna; “Se detuvo el aprendizaje de las conversaciones:” y el motivo, en una línea debajo, cuando esa parte falló (el resto de la puesta a punto se ejecutó igualmente).
- Cuando la última no encontró nada pero una anterior sí: “Hace 3 h: nada que cambiar. Antes, hace 2 d:” y los cambios de esa puesta a punto anterior. Siguen en la lista, y se pueden deshacer, hasta que una nueva puesta a punto cambie algo.
- “Se detuvieron algunos pasos de mantenimiento:” y el motivo, en una línea debajo, cuando falló uno de los pasos posteriores a las casi copias. Los demás pasos se ejecutaron y los otros cambios de la puesta a punto se conservan. Los pasos son:
  - comprobar las notas con el código y mover las notas a su proyecto;
  - buscar notas que una posterior reemplazó y mover el historial de diseño a la wiki;
  - comparar con AGENTS.md, tipificar notas y archivar eventos antiguos;
  - disolver temas pequeños, dar a las reglas sus desencadenantes, juzgar las notas dadas sin preguntar y dar un área a las notas.
- Cuando falló, el motivo después de la hora, por ejemplo que el modelo auxiliar no respondió.

**Qué cambió**, a la derecha de la fila (aparece cuando la última puesta a punto cambió algo), abre “Qué cambió en la última puesta a punto”.

![El diálogo Qué cambió en la última puesta a punto: cada cambio con su insignia, su motivo y el texto, con el anterior tachado encima del nuevo](images/memory-tidy-changes.webp)

Cada cambio muestra:

- una insignia: **Añadido**, **Actualizada**, **Quitado**, **Movida**, **Archivada**, **Clasificada**, **Termina**, **Sin fecha de fin**, **Comprobada** o **Deshecha**;
- **Tema** o **Perfil** cuando lo es;
- el lugar y el motivo (“Fusionada en #12”, “Resume 5 notas relacionadas”, “Ya está en AGENTS.md”, “Aprendida de “Upload page””);
- el texto, con el anterior tachado encima del nuevo. Un cambio **Movida** muestra el texto de la nota y “Movida de Sobre ti a” el proyecto.

El botón con forma de bocadillo (**Abrir la conversación**) abre la conversación de la que se aprendió un cambio. El botón de flecha (**Deshacer este cambio**) revierte uno:

- lo que añadió desaparece, y lo que cambió recupera su texto anterior;
- lo que eliminó vuelve, y una nota archivada vuelve;
- se quita una fecha de fin que haya establecido;
- una nota que comprobó deja de estar comprobada (y, si se comprobó con el código, se vuelve a marcar);
- una nota que movió vuelve a Sobre ti;
- una nota que clasificó vuelve a no tener tipo, y se quitan los desencadenantes que dio a una regla.

Cierra el diálogo cuando termines.

Bajo los cambios, **Sugerido para AGENTS.md** enumera las frases que la puesta a punto querría añadir al `AGENTS.md` de un proyecto, una convención duradera por frase, como una frase sencilla. Cada una muestra el proyecto y el archivo al que iría (`AGENTS.md`, o `CLAUDE.md` cuando el proyecto no tiene `AGENTS.md`), y la nota de la que viene. No se escribe nada en tu proyecto hasta que pulses un botón:

- **Añadir** agrega la frase al final del archivo bajo un encabezado “## Learned conventions” (se crea si no existe), quita la nota de la que viene y dice “Añadido a AGENTS.md”.
- **Descartar** deja el archivo y la nota como están, y la frase no se vuelve a sugerir.

La sección aparece mientras haya alguna sugerencia esperándote, incluso cuando la última puesta a punto no cambió nada más.

[Ordenar ahora](/settings?s=memory&find=Tidy%20up%20now), el botón de la misma fila, ejecuta una puesta a punto de inmediato, esté o no activado **Ordenar automáticamente**: “Ordenando: tarda uno o dos minutos”. Necesita la memoria activada.

### Búsqueda por significado

[Búsqueda por significado](/settings?s=memory&find=Search%20by%20meaning), la primera fila del grupo **Lo que reciben los agentes**, “encuentra notas, lo que guardas y más por lo que significan además de por sus palabras, con un modelo que se ejecuta en esta computadora”: mDenseOn, de LightOn, que lee nueve idiomas.

![El grupo Lo que reciben los agentes: Búsqueda por significado, Notas con las que empieza cada agente y Longitud del perfil](images/memory-get.webp)

Está activada salvo que la desactives, así que las notas y lo que guardas se encuentran con una búsqueda híbrida: por sus palabras y por lo que significan, con las dos listas combinadas por posición. El modelo se ejecuta aquí, así que tus notas no se envían a ningún servicio para buscarlas. Con la búsqueda desactivada, las notas se encuentran solo por sus palabras. Con ella activada:

- Los agentes empiezan con las notas que tienen que ver con tu petición aunque esas notas usen otras palabras que tú.
- Los agentes que buscan notas, y el campo de búsqueda del grupo **Notas**, las encuentran por significado además de por palabras.
- Una nota que dice lo mismo que otra ya guardada, con otras palabras, no se vuelve a guardar, y la puesta a punto agrupa las notas por significado.
- El cuadro de búsqueda (Ctrl+K) encuentra por lo que significan las páginas, la configuración, las sesiones, las apps y los documentos, imágenes y demás que guardaste (por sus títulos y descripciones), y las bases de conocimiento también se buscan por significado (consulta [Proyectos y conocimiento](/guide/projects)).

**Cómo se prepara**, una sola vez:

1. Un minuto después de que la app arranque por primera vez, la app prepara un entorno de Python privado en su carpeta de datos, con ONNX Runtime, el tokenizador de Hugging Face y NumPy (unos 150 MB).
   - Si la desactivaste, lo hace en cuanto vuelves a activar **Búsqueda por significado** (la memoria misma debe estar activada).
   - La línea bajo la fila muestra cada paso, como “Creando un entorno de Python privado” e “Instalando ONNX Runtime y el tokenizador”.
   - Un entorno que una versión anterior creó con PyTorch se elimina primero, lo que libera sus gigabytes: “Eliminando el entorno que creó una versión anterior”.
2. Después descarga el modelo, una sola vez: “Descargando el modelo: 120 de 340 MB, una sola vez”.
   - Es mDenseOn en 8 bits (algoprog/mDenseOn-ONNX en Hugging Face), una cuarta parte del tamaño del modelo completo, que encuentra las mismas notas.
   - Cada archivo se comprueba antes de usarse, y una descarga interrumpida continúa donde se detuvo la próxima vez.
3. Cada nota recibe su vector (los números que compara la búsqueda por significado) en segundo plano, y lo mismo todo lo que guardas. La línea cuenta las notas: “las 120 notas se encuentran por significado”, o “80 de 120 notas se encuentran por significado (el resto, pronto)”.

**Desactívala** con el interruptor de la fila: el modelo se detiene y todo se encuentra solo por sus palabras. Una computadora con poco espacio en disco o poca memoria puede prescindir de ella. Mientras la memoria está desactivada para todas las sesiones, el interruptor aparece en gris.

**Lo que necesita**:

- Python 3.10 o posterior en esta computadora, salvo que esté instalada la herramienta uv, que obtiene el suyo.
  - Si no hay ninguno, la preparación se detiene y lo dice, con cómo instalar Python: en Debian o Ubuntu `sudo apt install python3 python3-venv`, en un Mac desde python.org o con Homebrew (`brew install python`).
  - En un Mac, el Python de Apple solo cuenta cuando sus herramientas de desarrollo están instaladas, por lo que la app nunca te pide instalarlas.
- Espacio en disco: unos 150 MB para el entorno y 340 MB para el modelo. La preparación se detiene con “No hay suficiente espacio en disco” cuando quedan libres menos de 1 GB aproximadamente.
- Una conexión a internet, una sola vez, para las descargas.
- Memoria libre para iniciar el modelo: unos 1,5 GB. Hasta que haya suficiente, dice “Esperando memoria” y las notas se encuentran por sus palabras.

**Cómo se ejecuta**: en el procesador de la computadora (la CPU), mediante ONNX Runtime, en unos pocos de sus núcleos. No usa la tarjeta gráfica, y basta una computadora con 8 GB de memoria.

- Arranca solo cuando hace falta, usa entre 0,6 y 1 GB de memoria mientras funciona y se detiene tras unos minutos de inactividad: “Arranca cuando hace falta y se detiene tras unos minutos de inactividad”, y “Cargado” mientras funciona.
- Arrancar tarda un segundo o dos. Arranca en cuanto empiezas un mensaje en la página de inicio (o en una sesión cuyo agente se detuvo), y poco antes de que se ejecute una tarea programada: así, las notas y habilidades de una sesión nueva también se encuentran por significado.
- Una sesión nunca espera a que cargue: una que empieza antes de que esté activo recibe sus notas y habilidades por sus palabras.

**Dónde las guarda**: los vectores se guardan en la base de datos de la app, en tu disco. Para buscar más rápido, la app también mantiene en memoria los que más usa, dentro de un único presupuesto que comparten las notas y las bases de conocimiento.

- El presupuesto es como máximo una 64.ª parte de la memoria de la computadora (o del límite de memoria de un contenedor, cuando es menor), nunca más de 512 MB y nunca más de una octava parte de la memoria libre en ese momento.
- Cuando la memoria escasea, no mantiene ninguno: lo que tenía se libera en menos de medio minuto y cada búsqueda lee los vectores del disco sobre la marcha, un poco más lento. Lo que se usó hace más tiempo sale primero.
- Las conversaciones pasadas y los registros de las apps se leen siempre del disco, y el cuadro de búsqueda (Ctrl+K) solo mantiene los vectores de lo que existe ahora.

Cuando algo sale mal, la línea de estado se convierte en una advertencia con el motivo (por ejemplo “El modelo tardó demasiado en cargar”) y un botón **Reintentar**. Al desactivar el interruptor se detiene el modelo; lo que se preparó permanece, así que volver a activarlo es rápido.

### Notas con las que empieza cada agente

[Notas con las que empieza cada agente](/settings?s=memory&find=Notes%20each%20agent%20starts%20with), en el grupo **Lo que reciben los agentes**, fija cuántas notas y temas sobre ti y el proyecto tiene como máximo un agente al empezar, además de tu perfil: **5**, **10** (el habitual), **20** o **40**, que eliges en los botones de la fila.

- Su pista dice “Además de tu perfil: las que tienen que ver con lo que pides”.
- Su **(i)** dice: “Como máximo esta cantidad de las notas sobre ti y el proyecto que tienen que ver con lo que pides, encontradas por sus palabras y, con la búsqueda por significado activada, por lo que significan, y los títulos del resto, que los agentes consultan cuando los necesitan. Un lugar con pocas notas se entrega completo.”
- Más deja entrar desde el principio más de lo que tiene que ver con una petición, a costa de más que leer en cada sesión; menos mantiene corto lo que reciben al empezar.
- Las notas propias de esta sesión se suman a estas.

Consulta [Con qué empieza un agente](/guide/memory#what-an-agent-starts-with).

La fila de debajo, [Longitud del perfil](/settings?s=memory&find=Profile%20length), elige cuántas palabras puede tener tu perfil (consulta [Tu perfil](/guide/memory#your-profile)).

### Exportar tus notas

[Exportar](/settings?s=memory&find=Export), en el grupo **Tus datos**, descarga todas las notas guardadas. Las notas eliminadas no se incluyen.

- **Markdown** (“Una lista para leer”) es una lista legible agrupada por lugar, con cuándo se añadió y cambió cada nota y su fecha de fin.
- **JSON** (“Con historiales”) tiene cada nota con su historial y, en el caso de temas y perfiles, las notas que resumen.

### Hacer una copia de seguridad de la memoria y restaurarla

Abre [Configuración → Memoria → Tus datos](/settings?s=memory&find=Memory%20backup) y elige **Copia de seguridad de la memoria…**. También puedes abrir **Copia de seguridad de la memoria…** desde el menú **Más** de un proyecto para hacer una copia solo de ese proyecto.

![El diálogo Copia de seguridad de la memoria: exporta un proyecto o todos, y restaura desde un archivo de copia](images/memory-backup.webp)

Para hacer una copia de seguridad:

1. Elige todos los proyectos o un proyecto.
2. Descarga la copia de seguridad.

Una copia de seguridad conserva notas, notas archivadas, hallazgos, temas, perfiles, el historial de las notas y archivos de la wiki. Una copia de todos los proyectos incluye además tus notas personales y la wiki compartida. Los archivos de los proyectos, los documentos originales de conocimiento y las conversaciones son aparte. Para un proyecto completo con sus archivos, consulta [Enviar un proyecto a otra máquina](/guide/projects#send-a-project-to-another-machine).

Para restaurar una copia de seguridad, abre **Copia de seguridad de la memoria…** en la máquina de destino:

1. Elige **Restaurar**.
2. Elige el archivo de la copia y revisa lo que contiene.
3. Elige el proyecto que debe recibir cada conjunto de notas. Usa **Crear proyecto** cuando falte el proyecto de destino, u omítelo. Si abriste el diálogo desde un proyecto, elige qué proyecto de la copia restaurar en él.

Restaurar añade la memoria que falta y conserva tus notas existentes. Si una wiki de destino ya es distinta, Hydor la conserva e informa de la wiki que omitió.

### Traer desde otros asistentes

[Traer…](/settings?s=memory&find=Bring%20in%E2%80%A6), la primera fila del grupo **Tus datos** («Lo que Claude Code, Codex, ChatGPT y otros saben sobre ti, y tus habilidades»; o el botón **Traer desde otros asistentes** en el grupo **Notas** mientras la memoria no tiene ninguna nota), trae a la memoria lo que otros agentes de esta computadora saben sobre ti y sobre tus proyectos, en forma de notas entre las que eliges. No se añade nada hasta que lo hagas.

![El cuadro de diálogo Traer desde otros asistentes: lo que se encuentra en esta computadora, Añadir una exportación y Empezar a leer](images/memory-bring-in.webp)

1. En **En esta computadora**, marca lo que quieres leer. Hydor encuentra lo que guarda cada uno y muestra cuántos archivos de memoria tiene:
   - **Claude Code**: la memoria que guarda para cada proyecto y tu CLAUDE.md para todos los proyectos (también los de las cuentas en Hydor).
   - **Codex**: sus memorias y tu AGENTS.md.
   - **Otros agentes**: algunos otros agentes guardan archivos de memoria sobre ti (lo que saben de ti y de tu trabajo), y otros guardan las instrucciones que les diste para cada carpeta. Hydor lee todo eso para saber cómo te gusta trabajar.
     - Nunca lee sus inicios de sesión, claves ni configuración.
     - Cuando un agente guarda su memoria en un almacén que está en uso, Hydor lee una copia, de modo que ese agente puede seguir funcionando mientras tanto.
2. En **Desde una exportación**, **Añadir una exportación** acepta el .zip que ChatGPT o Claude te envían por correo cuando pides tus datos (en ChatGPT, Configuración → Controles de datos → Exportar datos; en Claude, Configuración → Privacidad → Exportar datos), o el conversations.json que contiene.
   - Muestra lo que contiene el archivo: la memoria de Claude o las instrucciones personalizadas de ChatGPT, y cuántos chats hay, desde cuándo hasta cuándo.
   - De los chats, solo se lee lo que escribiste tú, empezando por los más recientes: no las respuestas ni los archivos que adjuntaste.
   - En la app de escritorio, marca **Conservar también las conversaciones** para conservar también las conversaciones de la exportación, de ambas partes, como texto con sus fechas, en los [chats de IA](/guide/web#ai-chat-sites) de tu navegador, donde tú y tus agentes pueden buscarlas. Eso no usa ningún modelo ni crea notas, y las conversaciones de más de dos años se dejan fuera.
3. Pulsa **Empezar a leer**. El [modelo auxiliar](/settings?s=models&find=Helper%20model) lee una parte cada vez, junto con las notas que la memoria ya tiene, y se queda solo con lo que perdurará. Deja fuera lo que la memoria ya dice (aunque sea con otras palabras), los secretos y los textos escritos para dirigir a los agentes.
   - Una memoria grande tarda unos minutos: puedes cerrar el cuadro de diálogo mientras tanto, y **Detener** lo detiene.
   - Si se conservan las conversaciones, estas van primero, y el cuadro de diálogo indica después cuántas se conservaron, con **Abrir chats de IA**.
4. Desmarca lo que no quieras conservar. Las notas vienen agrupadas: primero **Sobre ti**, y luego cada proyecto por su carpeta, cuando lo que se leyó trata de un proyecto cuya carpeta está en esta computadora. **Añadir a tu perfil** enumera las líneas que añadiría a [tu perfil](/guide/memory#your-profile). Pulsa **Añadir N notas**; **Descartar** las descarta todas.

Las **Habilidades** se traen por sí solas, sin el modelo auxiliar. En **Habilidades que creaste allí**, Hydor enumera las habilidades que encuentra en otros agentes de esta computadora (todos sus perfiles y espacios de trabajo, incluidas sus habilidades compartidas y aprendidas), cada una con su nombre, para qué sirve, de dónde viene y cuántos archivos tiene. Todas usan el mismo formato que las habilidades de aquí: una carpeta con un SKILL.md.

- Esta lista es la vista previa: desmarca lo que no quieras y pulsa **Copiar N habilidades**, y cada una pasa a tus propias habilidades con sus archivos (consulta [De dónde vienen las habilidades](/guide/skills#where-skills-come-from)).
- Algunas aparecen en **N no se ofrecen**, con el motivo:
  - las habilidades con las que viene un agente son suyas, no tuyas;
  - una habilidad cuyo nombre ya está entre tus habilidades (integrada, tuya o de un plugin) nunca se reemplaza;
  - se deja fuera una habilidad sin descripción, una de más de 20.000 caracteres o una que contiene una clave.
- Los archivos que contienen claves o inicios de sesión (archivos .env, claves privadas, archivos llamados credentials, secrets o tokens, y archivos con una clave dentro) nunca se copian.
- La carpeta de una habilidad se copia hasta un máximo de 200 archivos, 512 KB cada uno y 2 MB en total: **N archivos omitidos** indica lo que se quedó sin copiar.
- Los servidores MCP (servidores de herramientas) no se traen: añádelos en [Configuración → Servidores MCP](/settings?s=mcp) y guarda en la bóveda las claves que necesiten.

Una nota traída lo indica en su historial: «Traída desde Claude Code». No cambia nada en los otros asistentes, y una exportación que añadiste se elimina cuando se añaden sus notas. Con el modelo auxiliar en **Automático**, Claude Haiku hace la lectura, a través de tu plan de Claude Code; cuando no has iniciado sesión en Claude Code, la hacen Codex o uno de tus modelos Custom.

### Borrar todo…

[Borrar todo…](/settings?s=memory&find=Clear%20all%E2%80%A6), la última fila del grupo **Tus datos** (**Borrar toda la memoria**), elimina todas las notas y su historial, y con ellas tu perfil, así como las marcas de cuántas veces ayudaron las notas. Antes pregunta:

- «¿Borrar toda la memoria? Se eliminan todas las notas sobre ti, tus proyectos y tus sesiones, con su historial. Esta acción no se puede deshacer; exporta antes para conservar una copia.»
- Haz clic en **Borrar todo** para continuar.
- El botón aparece atenuado cuando no hay notas (sin contar tu perfil).

## Buscar en sesiones anteriores

Además de las notas, los agentes pueden consultar tus conversaciones pasadas, con cualquier agente. Pregunta «¿Qué decidimos sobre el local el mes pasado?» y el agente busca las palabras en lo que tú y los agentes escribieron en cada sesión (deben coincidir todas) y, con la [búsqueda por significado](/guide/memory#search-by-meaning) activada, busca por su significado lo que preguntaste en cada sesión, de modo que una pregunta con otras palabras también la encuentra; además busca los comandos ejecutados y los archivos modificados cuando lo necesita.

- Cada mensaje que escribes recibe su vector en segundo plano, unos pocos a la vez, empezando por los más recientes: tus propias palabras, no los archivos que adjuntaste ni el texto que pegaste.
- Después lee la sesión que contiene la respuesta: sus mensajes y los títulos de los pasos dados, empezando por los más antiguos.

Las sesiones con la memoria desactivada se dejan fuera de esta búsqueda y no se pueden leer desde otra sesión. Estas herramientas existen solo mientras la memoria está activada para la sesión en la que trabaja el agente.

De forma predeterminada, la búsqueda abarca las sesiones de todos los proyectos. Pide a un agente que se limite a uno («solo en este proyecto» o «solo en Shop») y su búsqueda toma un proyecto: **this** (las sesiones de este proyecto), **all** (todos los proyectos, el valor predeterminado) o el nombre de un proyecto. Cuando una búsqueda va más allá del proyecto en el que trabaja el agente, cada resultado indica de qué proyecto procede.

## Buscar más allá de un proyecto

A veces lo que un agente necesita se guardó o se hizo en otro proyecto: «¿Cómo configuramos los despliegues en mi proyecto Shop?» Para eso, los agentes tienen una búsqueda que recorre de una vez todo lo que guarda la memoria: notas, artículos de la wiki, documentos y conversaciones pasadas. Busca en el proyecto en el que trabaja el agente, en todos tus proyectos o en un proyecto concreto por su nombre (su nombre en la barra lateral, el nombre de su carpeta o el nombre de su repositorio).

Nunca busca a menos que el agente se lo pida: nada de tus otros proyectos se añade a lo que se da a un agente al empezar ni con un mensaje.

Cada resultado indica de dónde viene y cómo abrirlo: un artículo se abre con la herramienta de la wiki, un documento con la herramienta de conocimiento, indicando en cada caso en qué proyecto está, y una conversación pasada con su clave. Lo que guardan otros proyectos solo se lee: desde aquí, un agente nunca modifica las notas, la wiki, los documentos ni las conversaciones de otro proyecto.

Se deja siempre fuera de la búsqueda:

- La conversación en la que está el agente y las sesiones con la memoria desactivada.
- Un proyecto que se reserva para sí. Cada proyecto tiene un interruptor, **Se puede buscar desde otros proyectos**, en su pestaña **Configuración** (consulta [Configuración](/guide/projects#settings)).
  - Activado: los agentes de tus otros proyectos pueden encontrar y leer sus notas, su wiki, sus documentos y sus conversaciones cuando buscan.
  - Desactivado: no pueden, y los agentes del propio proyecto siguen pudiendo consultar tus otros proyectos. Si se pide por su nombre un proyecto así, la respuesta es que se reserva para sí.
- La wiki de un proyecto que tiene la memoria wiki desactivada (consulta [Memoria wiki](/guide/wiki-memory)).

Una sesión fuera de cualquier proyecto busca en todos los proyectos cuando no se indica cuál. Las notas sobre ti se buscan una sola vez, sea cual sea el número de proyectos en los que se busque.

Tú mismo puedes buscar en sesiones anteriores con el cuadro de búsqueda (Ctrl+K, o ⌘K en una Mac). Encuentra sesiones por su título, mensajes que contienen tus palabras y notas de la memoria, en **Memoria**. Al abrir una nota se «abre Configuración → Memoria, en esa nota».


## Pregunta a un agente

- «¿Qué recuerdas de mí? Elimina todo lo que haya sobre mi antiguo trabajo.»
- «¿Qué hemos probado ya para las consultas largas?»
- «Anota que la idea del plan de estudios no ayudó, con las ejecuciones.»
- «Añade a mi perfil que soy enfermero y que me gustan las respuestas con viñetas.»
- «Muéstrame mi perfil y acórtalo a unas 300 palabras.»
- «Empieza cada sesión con 20 notas en lugar de 10.»
- «Mantén la búsqueda por significado en la CPU, para que la tarjeta gráfica quede libre.»
- «Ordena la memoria ahora y dime qué fusionaste y qué pasaste a un proyecto.»
- «¿Qué notas están marcadas porque el código cambió? Compruébalas con el código.»
- «¿Qué sugiere la limpieza para AGENTS.md? Muéstramelo y añade la primera sugerencia.»
- «¿Qué notas se dieron a los agentes a menudo pero nunca hicieron falta?»
- «Esa nota sobre el comando de compilación trata del proyecto Hydor, no de mí: muévela allí.»
- «Empieza cada sesión con menos notas: solo las 5 que tengan relación con lo que te pido.»
- «Desactiva la memoria wiki del proyecto Impuestos 2026 y déjala activada en los demás.»
- «Busca en todos mis proyectos cómo configuramos el flujo de trabajo de las versiones.»
- «¿Cómo manejamos los despliegues en mi proyecto Shop? Mira en su wiki y en sus conversaciones.»
- «¿Cuáles de mis conversaciones pasadas en este proyecto mencionan la plantilla de facturas? Deja fuera los otros proyectos.»
- «¿Qué notas no ha necesitado ningún agente en meses? Elimina las de la antigua página web.»
- «Recuerda que nunca debes ejecutar `pkill -f` aquí, y detenme si te lo pido.»
- «Muéstrame la nota #123 completa y mis notas archivadas sobre la versión.»
- «La nota sobre mi viaje a Lisboa solo es cierta hasta el 12 de mayo: ponle esa fecha de fin.»
- «¿Qué notas sobre este proyecto aún no están comprobadas? Compruébalas con el código.»
- «Deja de aprender de las conversaciones, pero conserva la limpieza.»
- «Desactiva la memoria para la sesión llamada Declaración de impuestos.»
- «Trae lo que Claude Code y Codex recuerdan sobre mí y muéstrame las notas antes de añadirlas.»
- «¿Dónde puedo descargar una copia de seguridad de las notas y la wiki del proyecto Tesis y traerla a Hydor en mi laptop?»
- «Antes usaba otro agente: trae lo que sabe sobre mí y las habilidades que creé, y muéstrame antes la lista.»
- «Trae mi exportación de ChatGPT y conserva también las conversaciones.» (la casilla **Conservar también las conversaciones** la marcas tú, en **Traer…**)
- "¿Qué día del calendario local usa la fecha de fin de esta nota en mi servidor Hydor?"

- "Guarda este hallazgo con el archivo de mi worktree como evidencia."
