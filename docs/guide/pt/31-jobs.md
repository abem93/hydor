# Jobs

Os Jobs mostram o trabalho longo que suas sessões executam em segundo plano, tudo em uma lista pesquisável: execuções de treinamento, indexação, downloads e subagentes. Para cada um, você vê há quanto tempo está em execução, até onde chegou e mais ou menos quanto tempo falta, o que está esperando para começar e pelo que espera, e como terminaram os que já acabaram.

Você pode ler a saída de um job e pará-lo por lá, e pode pedir a um agente que execute uma coisa depois da outra.

![A página Jobs com busca, filtros de status e grupos de projetos expansíveis](images/jobs.webp)

## O que os Jobs mostram

Clique em **Jobs** na barra de ícones ou vá para [Jobs](/jobs). No celular, ele fica entre as ferramentas na parte de baixo da gaveta. Um número no ícone indica quantos jobs estão em execução.

Um job é qualquer um destes:

- uma tarefa em segundo plano de uma de suas sessões: um comando, um monitor (um acompanhamento de um log ou de um programa) ou um subagente do próprio programa do agente, como o do Claude Code. As sessões que você executa fora do Hydor, no VS Code ou em um terminal, também mostram as suas;
- um trabalho que um agente iniciou como job ou deixou em execução por conta própria (veja [Como os agentes colocam trabalho aqui](#how-agents-put-work-here));
- um [job do SLURM](#slurm-jobs) que um agente enviou, neste computador ou em um cluster acessado por ssh;
- uma execução de [Experimentos](/guide/experiments) que está em andamento ou esperando na fila;
- um subagente do Hydor, uma sessão que outra sessão iniciou para uma parte do seu trabalho, enquanto ele trabalha (veja [Subagentes](/guide/sessions#subagents)).

Digite em **Buscar trabalhos** para encontrar trabalhos por nome, sessão, projeto, etiqueta, comando, ID do job ou cluster. Você também pode buscar por status, motivo de espera na fila, progresso ou a última linha de saída.

Cada palavra pode vir de uma parte diferente do job. Por exemplo, `unity evaluation` pode encontrar uma avaliação pelo cluster em que ela é executada.

O menu de status escolhe quais jobs a página lista:

- **Ativas** é a visualização inicial. Mostra os jobs em execução, os jobs na fila e os servidores.
- Escolha **Executando**, **Na fila** ou **Servidores** para ver cada um deles separadamente.
- Escolha **Concluídas** ou **Falhou** para ver jobs passados, ou **Todos**.
- Se você começar uma busca antes de escolher um status, ela procura em **Todos**.

Use **Todos os projetos** e **Todas as etiquetas** para restringir qualquer visualização. A página é atualizada sozinha.

## Em andamento

Os jobs são agrupados por projeto. O título de cada projeto mostra quanto trabalho está em execução ou na fila ali. Clique no título para recolher ou expandir o projeto. Os jobs sem projeto aparecem em **Nenhum projeto**. O número na barra de ícones conta os jobs em execução, exceto os servidores.

Uma linha de job mostra o nome e o estado e, quando disponível, a sessão. Para um job sem título de sessão, uma prévia do comando pode dizer o que ele executa. Clique na linha para abrir [o painel do job](#a-jobs-panel-and-stop), onde você pode ler o título completo da sessão, o comando e a saída.

O menu **⋯** de uma linha tem:

- **Detalhes e saída**;
- **Abrir sessão** (**Abrir execução** para uma execução de Experimentos);
- **Editar etiquetas…**;
- **Mover para Servidores** ou **Mover para Em execução** (veja [Servidores](#servers));
- **Parar**, quando você pode parar o job.

## Em execução

Um job em execução informa há quanto tempo está rodando (“em execução há 12 min 05 s”). Quando o job informa até onde chegou, há uma barra de progresso com uma porcentagem. Aponte para a barra para ver a contagem do próprio job, como “passo 120/500”. Quando não há tempo restante para mostrar, essa contagem fica embaixo da barra.

![Jobs em execução: cada linha mostra o estado, há quanto tempo está em execução, uma barra de progresso com a porcentagem e o tempo restante](images/jobs-running.webp)

### Tempo restante

Quando há algo em que se basear, a linha diz “faltam cerca de 1 h 12 min”. O app usa o primeiro destes que tiver:

1. o tempo restante que o próprio job imprimiu, como fazem muitas barras de progresso;
2. a velocidade com que o progresso avançou até agora;
3. a estimativa que o agente deu ao iniciar o job;
4. quanto tempo o mesmo comando levou antes na mesma pasta, quando terminou bem na última semana.

Aponte para o tempo para ver qual deles é; o painel do job também informa.

- **(um palpite)** ao lado do tempo significa que ele é aproximado: uma única leitura de progresso, a estimativa do agente ou uma execução anterior.
- **passou da estimativa** substitui o tempo quando um job está rodando por mais tempo que o esperado.
- Sem nada em que se basear, nenhum tempo é mostrado.

## Na fila

Um job na fila ainda não começou. A linha dele diz por quê:

![Jobs na fila: um espera outro job terminar, dois se revezam na fila gpu, cada um com o horário previsto para começar](images/jobs-queued.webp)

- **Espera por** e os nomes de outros jobs: ele começa quando todos eles terminarem bem. Clique em um nome para abrir esse job. O painel de um job pelo qual outros esperam mostra **Depois** e quem vem em seguida.
- **Próximo na fila** e o nome da fila, ou a posição dele, como “3º na fila gpu”: uma fila executa um job de cada vez, na ordem de chegada, entre todas as suas sessões. O primeiro da fila ainda pode estar esperando outro job, e os que vêm atrás também esperam.
- **Esperando uma GPU livre** ou **Aguardando uma vaga livre**: uma execução de Experimentos espera por espaço (veja [Como a fila escolhe](/guide/experiments#how-the-queue-chooses)).
- Um [job do SLURM](#slurm-jobs) diz por que o cluster o mantém parado, como “Na fila do cluster: outros jobs vêm primeiro (Priority)”.

Quando os jobs à frente dele têm estimativas, a linha também diz quando ele deve começar, como “começa em cerca de 40 min”.

**Parar** em um job na fila significa que ele nunca começa, e os jobs que esperam por ele também não. Se um job pelo qual outro espera falhar ou for interrompido, o que está esperando também nunca começa.

A vida de um job, desde que é adicionado até o modo como termina:

```mermaid
flowchart TD
  A[Job adicionado] --> B{Espera por outros jobs ou por uma fila?}
  B -- não --> D[Em execução]
  B -- sim --> C[Na fila]
  C -- os jobs pelos quais espera terminaram bem e chegou a vez dele --> D
  C -- um job pelo qual espera falhou ou foi interrompido --> F[Nunca começou]
  C -- você o interrompe --> F
  D -- código de saída 0 --> G[Concluído]
  D -- qualquer outro código de saída --> H[Falhou]
  D -- você ou um agente o interrompe --> I[Interrompida]
  D -- ninguém viu como terminou --> J[Terminou]
```

## Servidores

Alguns comandos nunca terminam sozinhos: um servidor de desenvolvimento, um servidor web ou de API, um notebook ou um servidor de modelo que uma sessão deixou em execução em segundo plano. Os Jobs os distinguem pelo comando e os mostram com o projeto deles.

- Escolha **Servidores** no menu de status para ver apenas os servidores.
- Eles ficam em execução até você pará-los, com **Parar**, como em qualquer outro comando.
- Eles não são contados entre os jobs em execução, e a visualização **Linha do tempo** os deixa de fora.
- Quando um termina, vai para **Concluídas**.

O trabalho que um agente [deixou em execução por conta própria](#how-agents-put-work-here) também vem para cá quando o comando parece um servidor ou um worker: um servidor de desenvolvimento, `http.server`, um comando com `--port`, ou um com a palavra serve, server, worker ou daemon. Um job assim não mantém a sessão trabalhando: a sessão pode terminar enquanto o servidor continua em execução.

No Linux, o Hydor também detecta servidores pelo que eles escutam. Um processo que sobrevive ao processo pai e aceita conexões TCP apenas neste computador (loopback), como um proxy de visualização, aparece em **Servidores**.

### Mover um job para Servidores ou de volta

Você mesmo pode mover um job entre os jobs em execução e os servidores. Isso funciona para um job que está em execução: um que o Hydor encontrou, um que um agente adicionou com `job adopt`, um iniciado com `job` ou um job do SLURM.

- **Mover para Servidores**, no menu **⋯** dele ou no painel: ele continua listado aqui, mas deixa de manter a sessão trabalhando.
- **Mover para Em execução** o coloca de volta entre os jobs em execução, e ele volta a ser contado.

Nada pergunta antes, pois você pode desfazer com um clique.

## Concluídas

**Concluídas** mostra até 500 jobs que terminaram nos últimos 7 dias, agrupados por projeto e ordenados do mais novo para o mais antigo dentro de cada projeto, em **Hoje**, **Ontem** ou na data. **Mostrar mais trabalhos** mostra mais do histórico desse projeto. Cada um diz como terminou e quando. Abra o job para ver quanto tempo ele levou.

![Jobs concluídos por projeto e dia: Concluído, Terminou, Falhou com o código de saída e o motivo, e Nunca começou porque o job pelo qual esperava falhou](images/jobs-finished.webp)

| Rótulo | O que aconteceu |
| --- | --- |
| **Concluído** | Terminou bem. |
| **Falhou** | Falhou, com o código de saída quando houver (o número com que um programa termina; qualquer um diferente de 0 significa que algo deu errado). |
| **Interrompida** | Você ou um agente a interrompeu. |
| **Nunca começou** | Nunca foi executado, e o motivo diz por quê, como um job pelo qual esperava ter falhado. |
| **Terminou** | Um trabalho que já estava em execução quando foi adicionado aos Jobs, ou que o Hydor encontrou em execução por conta própria, terminou, e ninguém viu se deu certo. |

Escolha **Falhou** para ver apenas as falhas. **Remover desta lista**, no menu **⋯** de uma linha, tira um job da lista. **Limpar histórico** pergunta antes de remover todos os jobs concluídos, inclusive os que seus filtros escondem. Suas sessões e execuções de Experimentos permanecem.

## Etiquetas

Uma etiqueta diz que tipo de trabalho é um trabalho, como `experiments` ou `data-collection`, para que você veja de relance o que está em execução e olhe um tipo de trabalho de cada vez. As etiquetas nunca nomeiam um projeto ou um assunto; suas sessões e projetos já aparecem ao lado de cada job.

Um job tem até 3 etiquetas, em letras minúsculas com hifens entre as palavras: “Data collection” é guardado como `data-collection`. O menu **Todas as etiquetas** filtra pela primeira.

Há nove tipos amplos de trabalho, e quase tudo se encaixa em um deles:

| Etiqueta | O trabalho |
| --- | --- |
| `experiments` | treinamento, avaliação, varreduras de parâmetros e benchmarks |
| `data-collection` | rastreamento, scraping, downloads, consultas a serviços, rotulagem ou geração de dados |
| `data-processing` | limpeza, conversão, indexação e embedding de dados |
| `development` | escrever ou alterar código, documentos ou traduções, e revisá-los |
| `builds` | compilação, build e empacotamento |
| `tests` | suítes de testes, verificações de tipos e linting |
| `deployment` | entrega, lançamento e execução de servidores |
| `analysis` | pesquisa, relatórios, gráficos e estatísticas |
| `maintenance` | backups, limpeza e atualizações |

Cada trabalho é etiquetado por conta própria: ele nunca herda a etiqueta da sessão, então o build, os testes e o download de uma mesma sessão ficam cada um sob o seu tipo. As etiquetas amplas têm cores próprias, as mesmas onde quer que apareçam.

Você não precisa etiquetar nada por conta própria:

- **O agente que inicia um job** o etiqueta e usa uma etiqueta que já esteja em uso sempre que o trabalho se encaixar nela, para que o mesmo tipo de trabalho fique sob um só nome. Diga qual etiqueta você quer e o agente a usa.
- **Uma execução de [Experimentos](/guide/experiments)** é sempre etiquetada como `experiments`.
- **Qualquer outro trabalho sem etiqueta** (os comandos em segundo plano de uma sessão, seus subagentes e servidores, um job iniciado sem etiqueta) é etiquetado pelo [modelo auxiliar](/settings?s=models&find=Helper%20model).
  - Ele olha o nome, o tipo e o comando desse trabalho e escolhe entre as mesmas etiquetas.
  - Faz isso em segundo plano, então uma etiqueta assim pode aparecer um instante depois do trabalho.
  - Ele nunca é consultado sobre uma [sessão confidencial](/guide/sessions#keep-a-session-confidential), e a variável de ambiente `HYDOR_JOBS_TAGGER=0` o desativa.

### Alterar etiquetas

Você pode alterar as etiquetas de qualquer job, seja quem for que o etiquetou. Escolha **Editar etiquetas…** no menu **⋯** do job ou clique no lápis ao lado das etiquetas no painel dele.

![A caixa de diálogo Editar etiquetas: o nome do job, o campo com as etiquetas dele, as etiquetas para escolher e quem o etiquetou](images/jobs-tags.webp)

Digite as etiquetas separadas por vírgulas, ou clique em algumas em **Etiquetas para escolher** (as etiquetas em uso, depois as amplas) e então em **Salvar**. A caixa de diálogo diz quem etiquetou o job até agora:

- “O agente que o iniciou o etiquetou.”
- “Você o etiquetou.”
- “O modelo auxiliar o etiquetou. Altere se estiver errado.”
- Para uma execução de Experimentos, “Execuções de Experimentos são etiquetadas como experiments.”

Salve com o campo vazio para remover o que você definiu. O job fica então sem etiqueta própria, e o modelo auxiliar pode etiquetá-lo de novo, como descrito acima.

### Ver uma etiqueta

Abra **Todas as etiquetas** e escolha uma etiqueta para filtrar a lista e a linha do tempo. **Sem etiqueta** mostra [o trabalho sem etiqueta](/jobs?untagged=1). Escolha **Todas as etiquetas** para remover o filtro de etiqueta.

A etiqueta que você escolhe faz parte do endereço da página, então você pode salvá-lo nos favoritos ou enviá-lo para o celular. Para encontrar um job por qualquer uma das etiquetas dele, digite a etiqueta em **Buscar trabalhos**.

## Ver os jobs de um projeto

Abra **Todos os projetos** para ver os projetos com jobs e quantos dos jobs deles estão em execução ou esperando. Escolha um projeto ou escolha **Nenhum projeto** para ver os jobs fora de qualquer projeto. Escolher um projeto redefine o filtro de etiqueta. Você pode então escolher uma etiqueta que esse projeto usa. Expanda ou recolha um projeto clicando no título dele.

O projeto que você escolhe também faz parte do endereço da página (`?project=` e o id dele, ou `?project=none`), então você pode salvá-lo nos favoritos. Os jobs de um [grupo](/guide/projects#bring-projects-together-in-a-group) incluem os dos projetos que ele reúne. Enquanto um projeto tem jobs em execução ou esperando, ou servidores deixados em execução, a própria página dele os mostra em [Visão geral](/guide/projects#overview).

Um job pertence ao projeto da sessão dele. Quando não há nenhum, ele pertence ao projeto em cuja pasta é executado. Isso acontece quando a sessão dele não está em nenhum projeto, ou ele não tem sessão, como um job que você iniciou do seu próprio terminal ou uma execução que você iniciou na página Experimentos.

- Quando a pasta de um projeto está dentro da de outro, o projeto interno fica com o job.
- Um grupo, e um projeto cuja pasta é a sua pasta pessoal ou um disco inteiro, nunca recebem jobs desse modo.
- O painel de um job mostra o **Projeto** dele.

## A visão Linha do tempo

Alterne entre **Lista** e **Linha do tempo** no canto superior direito; o app lembra a sua escolha neste navegador. A linha do tempo desenha uma barra para cada trabalho que está em execução ou esperando, ao longo do relógio, com um ponto da cor da etiqueta antes do nome. **Todas as etiquetas**, **Todos os projetos** e **Buscar trabalhos** filtram a visão como fazem na lista.

![A visão Linha do tempo: uma barra para cada trabalho ao longo do relógio, sólida para o que já foi executado, listrada para a estimativa, tracejada para os trabalhos que esperam, com a linha do momento atual](images/jobs-timeline.webp)

- **Executado até agora** aparece em traço sólido, e **Estimado** é a parte listrada além dele.
- Os trabalhos **Na fila** aparecem tracejados, no ponto em que deveriam começar.
- Uma barra **Sem estimativa** vai desaparecendo no final.
- A linha marcada como **Agora** é o momento presente, e linhas finas ligam um trabalho aos que esperam por ele.

Um trabalho que passa da estimativa fica âmbar. Aponte para uma barra para ver o estado e os horários e clique nela para abrir o painel do trabalho. Em uma tela estreita, o gráfico rola para os lados e os nomes ficam no lugar. Os trabalhos concluídos aparecem listados abaixo dele.

## O painel de um trabalho e Parar

O painel abre sobre o lado direito da página (a tela inteira no celular). No topo ficam o nome do trabalho, o estado, as etiquetas, **Abrir sessão** (ou **Abrir execução**) e **Parar**.

![O painel de um trabalho: o estado, o progresso e o tempo restante com o motivo, as etiquetas, Abrir sessão e Parar, depois a sessão, o projeto, a pasta, o comando e o fim da saída](images/jobs-panel.webp)

Abaixo está o que se sabe sobre ele, como a sessão, o projeto e a pasta, quando começou, quanto tempo ainda falta e por que essa estimativa, pelo que está esperando e como terminou. Em **Comando**, você pode copiar o comando que ele executa.

**Saída** mostra o final do que o trabalho imprimiu, atualizado a cada poucos segundos enquanto ele é executado; as linhas mais novas permanecem à vista, a menos que você role para cima.

- Para um subagente, lista as etapas dele.
- Para um [trabalho SLURM](#slurm-jobs), é o final do arquivo de saída, lido do cluster dele.
- Alguns trabalhos, como os subagentes do Hydor, as tarefas em segundo plano do Codex e os trabalhos em array do SLURM, não têm saída aqui: use **Abrir sessão**.

Um trabalho em execução também tem **Mover para Servidores** ali (**Mover para Em execução** quando está em **Servidores**; veja [Servidores](#servers)). Para um trabalho que o Hydor encontrou em execução por conta própria, o painel diz "Encontrado em execução por conta própria: o agente da sessão o deixou em execução".

**Parar** pergunta antes e depois encerra o trabalho:

- um trabalho ou um comando é interrompido;
- um trabalho SLURM é cancelado no cluster dele;
- uma execução de Experimentos é interrompida como na própria página;
- a sessão de um subagente do Hydor é interrompida;
- um trabalho encontrado em execução por conta própria encerra todo o grupo de processos quando lidera um (como acontece com trabalhos iniciados com `setsid`) e, caso contrário, apenas aquele processo. Se ele não tiver terminado após 10 segundos, é encerrado à força.

O que o trabalho já fez permanece. Trabalhos executados em uma sessão fora do Hydor e as tarefas em segundo plano do Codex não podem ser interrompidos daqui, por isso não têm **Parar**.

## Como os agentes colocam trabalho aqui

Você não precisa configurar nada. Uma tarefa em segundo plano iniciada por uma sessão aparece aqui sozinha.

Toda sessão iniciada pelo app também tem um comando chamado `job`, e os agentes são orientados a usá-lo para trabalhos longos (qualquer coisa acima de uns dez minutos), para que apareçam aqui com um nome, uma etiqueta para o tipo de trabalho, o progresso e o tempo restante (veja [Quatro comandos que todo agente tem](/guide/agents#four-commands-every-agent-has)).

Diga o que você quer em linguagem simples, e o agente faz o resto:

- **Um depois do outro**: "execute a avaliação depois que a construção do índice terminar". O segundo trabalho espera pelo primeiro e nunca começa se o primeiro falhar.
- **Um de cada vez**: "coloque estes testes de parâmetros em uma fila". Trabalhos com o mesmo nome de fila se revezam.
- **Quanto tempo deve levar**: um agente pode dar a própria estimativa, que é usada até o progresso do trabalho dizer mais.
- **Que tipo de trabalho é**: "etiquete a coleta como coleta-de-dados". Os agentes também podem listar as etiquetas em uso e as mais amplas ainda não usadas, e mudar as etiquetas de qualquer trabalho depois.
- **Trabalho que já está em execução**: "mostre em Trabalhos o treinamento que você iniciou antes". O agente o adiciona sem reiniciá-lo (`job adopt`); isso não está disponível no Windows. Quando termina, aparece como **Terminou**, já que ninguém consegue saber como foi.

No macOS e no Linux, uma tarefa do Claude Code em segundo plano adicionada aos trabalhos aparece uma só vez, sem uma tarefa duplicada. A saída continua mostrando o progresso, e o trabalho permanece disponível depois que a tarefa termina.

### Trabalho que um agente deixa em execução por conta própria

Um trabalho que um agente deixa em execução por conta própria não exige nada de você nem do agente, porque o Hydor o encontra. Os agentes são avisados disso, então sabem que esse trabalho aparece aqui sozinho.

- Todo processo que um agente inicia é marcado como da sessão dele.
- Quando um deles sobrevive ao comando do agente e sai da árvore de processos dele (iniciado com `setsid`, `nohup` ou um `&` no final, também em comandos que usam suas chaves salvas), o Hydor adiciona o de nível mais alto a Trabalhos como um trabalho dessa sessão.
- Ele recebe o nome do seu comando, com a pasta e, quando grava em um arquivo comum, a saída.
- Quando termina, aparece como **Terminou**, já que ninguém consegue saber como foi, e um que termina até um minuto depois de ser encontrado não deixa linha em **Concluídas**.
- Um servidor ou um worker encontrado dessa forma vai para [Servidores](#servers).

Isso funciona no Linux e no macOS. Não são encontrados:

- trabalhos iniciados em outro computador por ssh (os trabalhos SLURM são encontrados de outra forma, abaixo);
- trabalhos em um contêiner ou como serviço do systemd;
- trabalhos iniciados antes de este recurso ser adicionado;
- programas auxiliares que ficam para trás por design, como gpg-agent, ssh-agent, a manutenção em segundo plano do próprio git e as conexões compartilhadas do ssh.

### Sessões que esperam pelos seus trabalhos

Enquanto um trabalho iniciado por uma sessão ainda espera ou está em execução, essa sessão não está concluída. Isso vale para um trabalho executado com `job`, um trabalho que ela deixou em execução por conta própria, um trabalho SLURM que ela enviou ou uma execução de Experimentos que ela iniciou.

- O ponto dela continua pulsando em azul e o status diz "Trabalhando · 1 em segundo plano", mesmo depois de o agente ter parado.
- O aviso de **Concluídas** só chega quando o trabalho termina.
- Os servidores em **Servidores** não a mantêm trabalhando.
- Um subagente do Hydor cujo trabalho está em execução conta como um subagente em execução para o agente principal.
- O botão Parar ao lado da caixa de mensagem deixa esses trabalhos em execução: pare-os aqui.

Se o app não puder ser alcançado quando um agente inicia um trabalho, o comando é executado mesmo assim; ele só não aparece aqui.

### Trabalhos SLURM

SLURM é o programa que muitos clusters de computadores usam para organizar o trabalho em fila, e `sbatch` é o comando que envia um trabalho a ele. Quando um agente envia um trabalho com `sbatch`, neste computador ou em um cluster que ele alcança por ssh, o Hydor o encontra no que o agente executou e o acompanha como um trabalho dessa sessão. Você e o agente não precisam fazer nada.

- Ele pega o número do trabalho no que o comando imprimiu e o verifica no cluster.
  - Quando o comando não imprimiu nenhum número, ele pega os seus trabalhos que chegaram à fila daquele cluster enquanto o comando era executado; assim, um trabalho que você mesmo enviou para lá nesses mesmos minutos também seria listado.
  - Um script que o agente escreve no mesmo comando e depois executa, aqui ou depois de copiá-lo para o cluster, também é lido: os trabalhos que ele envia são encontrados.
  - Uma execução de teste (`sbatch --test-only`) ou um comando que apenas lê um arquivo cujo nome termina em `.sbatch` não é um trabalho.
- Ele é listado com o nome que o SLURM tem para ele. A linha dele, e **Onde** no painel, mostram o número e o cluster, como "SLURM 4815162 em hpc".
  - Enquanto espera, diz por quê e, se o SLURM informar, quando espera começar.
  - Um trabalho só tem tempo restante quando o agente deu uma estimativa.
- O Hydor consulta o cluster cerca de uma vez por minuto, por ssh com as chaves deste computador e o `~/.ssh/config`, e nunca pede senha.
  - Portanto, o cluster precisa ser um que o ssh alcance a partir deste computador sem digitar nada.
  - Das opções do comando ssh do agente, só a porta e o nome de usuário são mantidos.
- Ele termina como **Concluído**, **Falhou** ou **Interrompida**, com o motivo, como o limite de tempo do cluster ou pouca memória. Quando o cluster não informa mais como foi, termina como **Terminou**.
- Quando o cluster não pode ser alcançado, o trabalho fica como foi visto pela última vez, e a linha e o painel dizem isso e o motivo ("Não foi possível alcançar hpc para verificá-lo:").
  - O Hydor tenta de novo, com intervalos de até cinco minutos, e desiste após 3 dias: o trabalho então aparece como **Terminou**.
- Um trabalho em array (`--array`) é um só trabalho: é executado enquanto qualquer uma de suas tarefas estiver em execução e falha quando qualquer uma delas falha, dizendo quantas.
- **Parar** o cancela no cluster, como faz o `scancel`.
- As execuções que os [Experimentos](/guide/experiments) enviam a um cluster são acompanhadas lá e não são listadas duas vezes.

Alguns trabalhos são enviados fora da vista do Hydor, por exemplo por um script que não imprime números depois de retornar, ou do seu próprio terminal. Um agente adiciona esses com `job slurm` e os números deles, depois de verificar que estão no cluster: diga "adicione o trabalho 4815162 do cluster hpc a Trabalhos".

## Pergunte a um agente

- "Execute a avaliação como um trabalho depois que a construção do índice terminar."
- "Etiquete a coleta como coleta-de-dados."
- "Mostre só os experimentos que estão em execução."
- "O que está em execução no meu projeto Tese?"
- "Encontre a avaliação no unity e diga o que ela está esperando."
- "Envie o treinamento ao cluster e avise quando terminar."
- "Adicione os trabalhos 4815162 e 4815163 do cluster hpc a Trabalhos."
- "Execute estes três testes de parâmetros um de cada vez em uma fila."
- "O que ainda está em execução e quando vai terminar?"
- "Pare o download e execute os testes como um trabalho."
- "Por que a última construção falhou? Veja a saída do trabalho dela."
- "Quais das minhas sessões deixaram algo em execução?"
- "Por que esta sessão ainda diz Trabalhando depois que o agente respondeu?"
- "Mostre esta tarefa do Claude Code em execução uma única vez como trabalho e acompanhe a saída."
