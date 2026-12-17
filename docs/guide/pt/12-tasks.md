# Tarefas agendadas

A lista de agendamentos aparece primeiro; o calendário semanal ou mensal fica abaixo.

Abra **Tarefas agendadas** abaixo da busca na barra de ícones à esquerda ou abaixo de **Nova sessão** na barra lateral das sessões. No celular, abra primeiro o menu. O atalho mantém a janela atual e continua selecionado na lista de tarefas e no calendário.

Uma tarefa agendada é um trabalho de agente que começa sozinho. Ela pode começar:

- em um horário do dia, a cada alguns minutos ou horas, ou uma única vez;
- quando outro serviço chama o webhook dela;
- quando algo que você acompanha muda;
- quando chega um novo e-mail ou um novo registro em um app conectado;
- um tempo definido antes de cada evento da sua agenda.

Use uma tarefa agendada para um resumo da manhã, um lembrete, um preço ou uma página para ficar de olho, um relatório semanal, cada nova fatura que chega por e-mail, uma primeira resposta a cada novo lead, um resumo antes de cada call com cliente, uma revisão de cada novo pull request ou uma análise de cada execução de CI que falhou, e o resultado chega até você sem que precise começar uma sessão.

![Configurações → Tarefas agendadas: trabalho que começa sozinho](images/tasks.webp)

## O que é uma tarefa agendada

Uma tarefa agendada é um prompt com um gatilho. Cada vez que o gatilho dispara, o app começa uma execução: uma nova sessão com o agente, o modelo e a pasta da tarefa, cuja primeira mensagem é o prompt da tarefa (ou, se você preferir, o prompt vai para uma sessão que você já tem).

O agente trabalha como em qualquer sessão. No final, ele diz como foi em uma linha, e o histórico da tarefa guarda essa linha, o custo e um link para a sessão.

```mermaid
flowchart TD
  A[O gatilho dispara] --> B[O app começa uma execução]
  B --> C[Nova sessão com o agente, o modelo e a pasta da tarefa]
  C --> D[O agente trabalha no prompt]
  D --> E[O agente diz como foi em uma linha]
  E --> F[O histórico guarda a linha, o custo e a sessão]
  E --> G{Como foi?}
  G -- Concluído com algo a contar --> H[Notificação com a linha]
  G -- Nada novo --> I[Fica em silêncio]
  G -- Falhou ou bloqueado --> J[Sempre chega um aviso]
```

Uma tarefa pode começar:

- **Em um horário**: um horário do dia nos dias da semana que você escolher, ou por uma expressão cron.
- **Repetindo**: a cada tantos minutos (no mínimo 5) ou horas.
- **Uma vez**: em uma data e hora.
- **Acompanhar**: quando um observador vê uma mudança. Um observador olha sem usar um modelo, então suas verificações não gastam tokens; o agente só acorda quando algo mudou. Ele pode olhar:
  - um feed, uma página da web, um valor em JSON, uma pasta ou a saída de um comando;
  - um novo e-mail em uma das suas contas de e-mail;
  - algo novo em um app conectado (um negócio, um arquivo, um ticket, um pagamento);
  - um tempo definido antes de cada evento de uma agenda conectada.
- **Webhook**: quando outro serviço (GitHub, Gitea, um formulário, um script seu) chama o endereço próprio da tarefa.

Uma tarefa também pode executar um dos seus apps no lugar de um prompt: cada vez que o gatilho dispara, o app é executado com as respostas que você definiu, e o histórico da tarefa tem um link para essa execução (veja [Executar um app sozinho](/guide/apps#run-an-app-by-itself)).

Os horários seguem o seu fuso horário, que o app pega do seu navegador. Uma execução que não pôde começar no horário, porque o computador estava desligado ou em repouso ou o app não estava aberto, é executada na próxima oportunidade.

Suas tarefas ficam em [Configurações → Tarefas agendadas](/settings?s=tasks) (**Configurações → Agentes → Tarefas agendadas**). A caixa de busca (Ctrl+K, ⌘K no Mac) também encontra uma tarefa pelo nome e a abre ali. Há cinco maneiras de criar uma:

- **Nova tarefa** nas Configurações, onde você define cada parte por conta própria.
- **Começar de um exemplo**: um formulário curto para uma tarefa comum.
- Pedir a um agente em qualquer conversa (“me lembre na sexta às 9”): ele mostra um cartão que você confirma.
- **Transformar em automação** no menu de uma sessão: cria o rascunho de uma tarefa a partir de uma sessão que funcionou.
- **Adicionar um agendamento** nas **Execuções** de um app: uma tarefa que executa esse app.

Continuar uma sessão sozinho quando o limite de uso de um plano é renovado é uma opção separada: [Configurações → Geral → Retomar após os limites de uso](/settings?s=general&find=Resume%20after%20usage%20limits) (veja [Uso, limites e custos](/guide/usage)).

## Veja suas tarefas agendadas

[Configurações → Tarefas agendadas](/settings?s=tasks) tem um grupo, **Suas tarefas**, cuja linha informa o seu fuso horário (o (i) dela acrescenta que uma execução que não pôde começar, porque o computador estava desligado, é executada na próxima oportunidade) e lista suas tarefas, das mais antigas para as mais recentes. A lista é atualizada sozinha conforme as execuções começam e terminam. **Visão semanal**, ao lado de **Nova tarefa**, mostra todas elas em um calendário (veja [Veja a semana: o que rodou e o que roda em seguida](#see-the-week-what-ran-and-what-runs-next)). Cada linha mostra:

![Suas tarefas em Configurações → Tarefas agendadas: cada uma com seu gatilho, suas últimas execuções e o menu (⋯) aberto em uma delas](images/tasks-row.webp)

- Um ícone do gatilho (um calendário, um olho para um observador, um sinal de webhook), o nome da tarefa e o ícone do agente dela.
- Quando e onde ela roda, como “Dias úteis às 09:00 · nova sessão em reports · próxima em 14 h 20 min”, ou “publica em uma sessão”.
- Para um observador, a última olhada: “Olhou há 5 min: 12 itens, 2 novos” (em âmbar quando a olhada falhou).
- Quando a tarefa se pausou sozinha, o motivo, com “Ative para tentar de novo.”
- Pontos para as últimas execuções (até seis, da mais antiga para a mais recente: verde para concluída, âmbar para parcialmente concluída ou bloqueada, vermelho para falha ou erro, cinza para nada novo) com **Histórico** ao lado; **Última execução há 3 h** (em vermelho, com o motivo, quando a última execução não pôde começar); e **Abrir**, que abre a sessão da última execução.
- Para uma tarefa de webhook, o endereço dela com um botão de copiar e, para uma criada a partir de um exemplo, onde colá-lo no serviço que a chama.
- Para uma mensagem que você programou para enviar depois a partir de uma sessão, a marca **Mensagem**, as palavras dela, quando ela vai e a sessão em que ela entra ([Mensagens enviadas depois](#messages-sent-later)).

Na direita de cada linha ficam uma chave que pausa a tarefa ou a ativa e o menu da tarefa (⋯): **Executar agora**, **Testar sem enviar**, **Editar**, **Histórico**, **Duplicar**, **Mover para outra máquina…** (só quando você tem outra máquina para onde movê-la, e não para uma tarefa que publica em uma sessão), **Novo endereço** (só para tarefas de webhook) e **Excluir**.

Um cartão de painel que se mantém atualizado também aparece na lista, como do painel: “Loja · Vendas por dia: atualização”. A linha dele tem sua chave, **Atualizar agora** e **Abrir o painel**, que abre as configurações do cartão no painel: a pergunta, o agendamento e o nível são alterados lá, e **Parar de atualizar** ali (ou tirar o cartão, ou excluir o painel) o remove desta lista ([Mantenha os cartões atualizados](/guide/library#keep-cards-up-to-date)).

Sem nenhuma tarefa ainda, a lista diz “Nenhuma tarefa agendada ainda: comece de um exemplo abaixo ou peça a um agente para configurar uma”.

## Veja a semana: o que rodou e o que roda em seguida

Tudo o que roda sozinho fica em um só lugar: [Agentes → Agendamentos](/agents/schedules), o lugar **Agendamentos** na coluna da página Agentes (uma aba no topo no celular). **Visão semanal** em Configurações → Tarefas agendadas também abre esse lugar, e a caixa de busca também.

![Agendamentos: uma semana com cada execução como um bloco no seu horário, colorido conforme o resultado, e as próximas execuções desenhadas de forma suave](images/tasks-week.webp)

Ele reúne suas tarefas agendadas, os agendamentos dos seus agentes, os agendamentos dos seus apps (**Atualizar automaticamente** também), os cartões de painel que se mantêm atualizados, observadores e webhooks, para você ver o que roda amanhã, por que várias começaram às 08:00 e como foi a semana passada.

- **A semana**: sete dias lado a lado, de segunda a domingo, as horas na lateral e hoje marcado, com uma linha no horário atual.
  - Cada execução que aconteceu é um bloco no seu horário, colorido conforme o resultado: verde para **Concluído**, cinza para **Nada novo**, âmbar para **Precisa de você** (parcialmente concluída ou bloqueada), vermelho para **Falhou** (ou um erro).
  - As execuções que ainda virão são desenhadas de forma suave, com borda tracejada e o nome.
  - Quando mais de três começam ao mesmo tempo, duas aparecem e um bloco **+2** (ou mais) lista as demais.
- **A coluna de cada dia** informa quanto as execuções custaram e quantas falharam.
- **A cada poucos minutos, observadores e webhooks**: o que roda mais de oito vezes por dia, observadores e webhooks aparecem como uma faixa por tarefa acima das horas, em vez de um bloco para cada execução.
  - Cada dia tem uma barra de como as execuções foram, quantas rodaram e **+48** (por exemplo) para as que ainda virão.
  - Clique na linha para recolhê-las.
- **Clique em um bloco** para ver o cartão dele:
  - como foi, quando, quanto tempo levou e quanto custou, o que o iniciou (quando não foi o agendamento), o resumo de uma linha do agente;
  - **Abrir a sessão** (ou **Abrir a execução**, no caso de um app), **Editar**, **Pausar** (ou **Ativar**) e **Excluir**.
  - Uma execução futura informa quando vai rodar, com os mesmos três botões (**Editar**, **Pausar** ou **Ativar**, **Excluir**).
  - O dia de uma faixa conta suas execuções por resultado, com **Abrir a mais recente** quando há uma sessão e os mesmos três.
  - A atualização de um cartão de painel não tem **Excluir**: pare-a no painel.
- **Clique com o botão direito em uma entrada** (um bloco, uma execução futura ou o dia de uma faixa) ou em uma linha da lista para abrir um menu: **Editar**, **Pausar** (ou **Ativar**), **Mover para outra máquina…** (veja [Mover uma tarefa para outra máquina](#move-a-task-to-another-machine)) e **Excluir…**, que antes pergunta “Excluir *nome*?”.
  - **Mover para outra máquina…** só aparece quando você tem outra máquina para onde movê-la, e não para um agendamento que publica em uma sessão.
  - Para a atualização de um cartão de painel, o menu mostra **Parar no painel** e leva você até lá; ele não tem **Mover para outra máquina…**.
  - Com o teclado, a tecla de menu ou Shift+F10 em uma entrada com foco o abre, e Esc o fecha.
  - Onde não há clique direito (um celular ou um tablet), toque na entrada: o cartão dela tem os mesmos botões.
- **‹** e **›** vão para a semana anterior ou seguinte, e **Hoje** volta.
- **Semana** e **Mês**, no canto superior direito, alternam para um mês: cada dia com uma barra de como as execuções foram, quantas rodaram e falharam, quantas ainda virão (e **+48 repetições** para o que roda a cada poucos minutos) e o custo. Clique em um dia para abrir a semana dele.
- A linha acima do calendário soma o que está sendo mostrado: quantas rodaram, quantas falharam, quanto custaram e quantas ainda virão, depois o que significam as cores e o seu fuso horário.
- **Os filtros** no topo (**Todos**, **Tarefas**, **Agentes**, **Apps**, **Painéis**, **Observadores**, **Webhooks**, **Pausado**, cada um com a quantidade) mostram apenas esses itens: no calendário, nos totais e na lista.

Abaixo do calendário, **Tudo o que roda sozinho** lista cada um: o que roda em seguida primeiro, depois observadores e webhooks, depois o que está pausado. Uma linha mostra:

- o nome e de quem é (**Agente ·** e o agente, **App ·** e o app, **Painel ·** e o painel, ou **Tarefa**);
- quando roda e quando é a próxima, e por que se pausou sozinha;
- pontos das últimas execuções com **Última execução há 3 h:** e como foi, o resumo do agente e **Abrir**.

Na direita de uma linha:

- A chave a pausa ou a ativa.
- A lixeira a exclui depois de perguntar (não para a atualização de um cartão de painel).
- O lápis a abre onde você a altera:
  - o agendamento de um agente na página do agente;
  - o de um app nas **Execuções** do app (ou nas **Configurações** da página dele, para **Atualizar automaticamente**);
  - as atualizações de um cartão de painel no painel dele (o **Manter atualizado…** dele: [Mantenha os cartões atualizados](/guide/library#keep-cards-up-to-date));
  - qualquer outra tarefa aqui em Configurações → Tarefas agendadas, com o formulário aberto.

Os horários seguem o seu fuso horário. No celular, Agendamentos mostra um dia por vez: **‹** e **›**, ou um deslize para o lado, vão para o dia anterior ou seguinte.

## Criar uma nova tarefa

1. Abra [Configurações → Tarefas agendadas](/settings?s=tasks) e selecione [**Nova tarefa**](/settings?s=tasks&find=New%20task), o botão ao lado do título da página. O formulário **Nova tarefa agendada** é aberto.
2. Digite um nome, escolha o agente e a pasta, e escreva o prompt.
3. Em **Quando**, escolha quando a tarefa é executada.
4. Em **A cada execução**, escolha para onde vai cada execução e quais são os limites dela.
5. Se quiser, selecione **Execução de teste** para testá-la uma vez sem salvar (veja [Teste uma tarefa com uma execução de teste](/guide/tasks#try-a-task-with-a-test-run)).
6. Selecione **Criar tarefa**.

![O formulário Nova tarefa agendada: nome, agente e pasta, os seletores, o prompt, Quando e A cada execução](images/tasks-form.webp)

**Criar tarefa** e **Execução de teste** só ficam disponíveis depois que a tarefa tem um nome e um prompt. Uma nova tarefa é configurada para ser executada às 09:00 nos dias úteis, com o agente que você escolheu por último na página inicial, na pasta padrão do app (em geral, sua pasta pessoal).

### Nome, agente e pasta

- **Nome** (o campo que diz "Nome, p. ex. Resumo matinal do CI"): como a tarefa aparece na lista, nas notificações e nos títulos das sessões de suas execuções (“Resumo da manhã · 3 nov, 07:30”). Até 120 caracteres.
- O chip do agente: quem executa a tarefa. Claude Code, Codex, Custom ou outro agente que você adicionou (veja [Agentes, contas e modelos](/guide/agents-models)). Escolher outro agente limpa o modelo e o esforço e define as permissões habituais desse agente.
- O chip da pasta: a pasta em que cada execução trabalha. Digite um caminho ou escolha uma pasta e selecione **Usar esta pasta**. A pasta precisa existir.

### Modelo, esforço, permissões e outras opções

A linha logo abaixo tem os seletores da página inicial:

- **Modelo** e **Esforço**: o modelo e o quanto ele pensa. Se você não mexer, valem os padrões do agente.
  - **Automático** vem primeiro no menu **Modelo**, como na página inicial: as sessões da tarefa começam em Melhor, e o agente principal delas pode subir sozinho para Máximo quando um problema se mostra difícil demais (veja [Níveis: um modelo para cada tipo de trabalho](/guide/agents-models#tiers-a-model-for-each-kind-of-job)).
  - Ele é oferecido quando [**Liderar com subagentes**](/settings?s=models&find=Lead%20with%20subagents) está ativado e o programa tem níveis (no Custom, quando o nível Melhor indica um modelo), e não para uma tarefa confidencial.
  - Uma nova tarefa começa em Automático onde ele for oferecido; uma tarefa que você salvou antes mantém o modelo dela, e você pode mudá-lo aqui a qualquer momento.
  - Em um terminal, `hydor tasks new … --model auto` faz o mesmo (veja [O Hydor em um terminal](/guide/terminal)).
  - Um modelo escolhido pelo nome é usado exatamente como indicado.
- **Permissões**: o que o agente pode fazer sem perguntar a você. Uma nova tarefa começa em **Perguntar** para o Claude Code, **Automático** para o Codex e **Automático** para o Custom (os passos de rotina seguem em frente, os arriscados pedem confirmação). Pode ser que ninguém esteja olhando quando uma execução acontece: uma execução que precisa da sua aprovação espera por ela, na sessão e na [Caixa de entrada](/guide/inbox).
- **Agente**, **Memória** (quando a memória está ativada), **Limite de gastos**, **Enxame** e **Pesquisa**: a nova sessão de cada execução começa com esses itens, como uma sessão iniciada pela página inicial (veja [Sessões](/guide/sessions), [Agentes](/guide/agents) e [Memória](/guide/memory)).
  - Uma tarefa executada por um dos seus agentes é uma das agendas desse agente: ela aparece na página do agente, e as execuções dela recebem o nível do agente e contam para o orçamento mensal dele.
  - Uma execução que falha ou para com um erro no nível do agente é executada de novo um nível acima, até Melhor, a menos que **Subir de nível quando uma verificação falhar** esteja desativado no agente.
  - Um agente que pensa com um nível continua sendo executado no nível dele, seja qual for o modelo da tarefa.
  - Quando o agente mantém uma conversa própria, cada execução publica nessa conversa em vez de iniciar uma nova sessão.

### O prompt

O que o agente deve fazer a cada vez. Escreva como instruções completas: uma execução começa do zero e não enxerga a conversa em que você teve a ideia. Pode ter até 50.000 caracteres.

A primeira mensagem de cada execução traz mais do que o seu prompt: uma linha com o nome da tarefa, a frequência dela, o motivo de esta execução ter começado e a hora atual; um pedido para relatar como foi; e as notas da tarefa de execuções anteriores. Na sessão da execução, tudo isso aparece como uma única linha, como “Tarefa agendada Resumo da manhã · Dias úteis às 07:30”. Selecione-a para ler o prompt e, em “Adicionado pelo app para esta execução”, o restante.

### Quando é executada

**Quando** tem cinco opções: **Em um horário**, **Repetindo**, **Uma vez**, **Acompanhar** e **Webhook**. Para as três primeiras, uma linha abaixo delas (“Próxima: …”) lista as próximas execuções, até três, no seu fuso horário.

- **Em um horário**: um horário do dia e os dias da semana (D S T Q Q S S). Selecione um dia para ativá-lo ou desativá-lo; os sete dias significam todos os dias, e pelo menos um sempre fica ativado.
- **Expressão cron…** (em **Em um horário**) transforma o horário e os dias em uma expressão cron, uma forma padrão de escrever agendas, que você pode alterar em seguida; **Um horário do dia** volta ao modo anterior.
  - Ela tem cinco campos: minuto, hora, dia do mês, mês e dia da semana (0 ou 7 é domingo), no seu fuso horário.
  - `*/15 9-17 * * 1-5` executa a cada 15 minutos, das 09:00 às 17:45, nos dias úteis.
  - Nomes de meses e dias (`jan`, `mon`) e os atalhos `@hourly`, `@daily`, `@weekly`, `@monthly` e `@yearly` também funcionam.
  - Uma expressão que não funciona é recusada, com o motivo, quando você salva.
- **Repetindo**: “A cada [número] minutos” ou “horas”. O intervalo mais curto é de 5 minutos; uma nova tarefa repetida é executada a cada hora. A primeira execução acontece um intervalo depois de você salvar.
- **Uma vez**: uma data e um horário (inicialmente, uma hora a partir de agora).
  - Depois de uma execução bem-sucedida (**Concluído** ou **Nada novo**), a tarefa é excluída, já que não tem mais nada a fazer.
  - Depois de uma que falhou ou que precisa de você, ela se desativa sozinha e fica na lista, para você ver o motivo e executá-la de novo com **Executar agora**.
- **Acompanhar**: veja [Acompanhar uma mudança](/guide/tasks#watch-for-a-change).
- **Webhook**: veja [Inicie execuções a partir de outro serviço com um webhook](/guide/tasks#start-runs-from-another-service-with-a-webhook).

Nos apps para computador, o computador não entra em repouso sozinho desde alguns minutos antes de uma execução prevista até ela começar, nem enquanto ela trabalha (veja [Manter o computador ativo](/guide/app#keep-the-computer-awake)); as verificações de um observador não o mantêm ativo. Fechar a tampa de um notebook ainda o coloca em repouso, e um computador que está em repouso na hora executa a tarefa quando acorda. Para execuções que precisam acontecer a qualquer hora, use um computador que fique sempre ligado.

### A cada execução

- **Inicia uma nova sessão** (o padrão), ou **Publica em:** uma das suas sessões recentes com o mesmo agente (as 40 mais recentes que não estão arquivadas).
  - Publicar em uma sessão mantém todas as execuções em uma única conversa, que usa o próprio modelo e as próprias configurações.
  - Quando o agente dessa sessão está ocupado, a mensagem da execução espera na fila dele até o turno terminar, e o custo da execução conta apenas a parte dela.
- **Para acima de US$**: um limite de gastos para cada execução, a preços de API. A sessão da execução para assim que gastar esse valor (verificado após cada chamada ao modelo). Vazio significa sem limite. É o mesmo limite do chip **Limite de gastos** acima e, como ele, vale para novas sessões.
- **No máximo [ ] execuções por dia** (tarefas de webhook e de observador): a tarefa não inicia mais execuções do que isso entre uma meia-noite e outra (no seu fuso horário). Vazio significa sem limite.
  - Uma chamada de webhook acima desse número recebe uma resposta com o motivo e não inicia nada; um observador guarda o que viu e inicia a execução no dia seguinte.
  - Você é avisado uma vez por dia quando o limite segura uma execução.
  - Execuções iniciadas manualmente e execuções de teste não contam.
- **Pausar após [3] falhas seguidas**: a tarefa se pausa depois desse número de execuções com falha em sequência e avisa você do motivo. 0 significa que falhas nunca a pausam; o máximo é 50.
- **Notificações das sessões da tarefa**: **Todos** ou **Só quando precisar de mim** (veja [Notificações de uma tarefa](#notifications-from-a-task)).

A linha abaixo resume: “Uma execução avisa como foi; uma sem nada a relatar fica em silêncio, e as falhas sempre notificam.”

## Acompanhar uma mudança

Um observador é uma verificação barata que roda a cada poucos minutos sem um modelo e só acorda o agente quando algo mudou. Escolha **Acompanhar** em **Quando** e depois o que observar:

![A parte Quando de uma nova tarefa com Acompanhar escolhido: uma página, a parte a observar e a frequência](images/tasks-watch.webp)

- **Feed**: o **Endereço** de um feed RSS ou Atom (a lista de novas publicações que muitos sites, blogs e hospedagens de código oferecem). Cada item novo acorda o agente, com título, link, data e resumo (até 25 por vez).
- **Página**: o **Endereço** de uma página da web e **Qual parte** conta:
  - **Página inteira**: qualquer mudança no texto legível dela.
  - **Perto de um texto**: somente as linhas com esse texto, mais a linha anterior e a seguinte a cada uma (para um preço, "Preço").
  - **Seletor**: a parte que um seletor CSS simples escolhe (os nomes que uma página da web dá às suas partes): uma tag, `#id`, `.class` ou `[attribute=value]`, combinados ou aninhados, como `main .price`.

  A execução recebe as linhas que apareceram e as que saíram. O observador lê a página como o servidor a recebe, sem executar os scripts da página; por isso, use **Testar** para conferir se ele vê o que você vê.
- **JSON**: o **Endereço** de uma resposta JSON (o formato de dados que as APIs de muitos serviços entregam), **Valor em** um caminho como `data.price` ou `data.items[0].price`, e **Acordar quando ele** mudar, for igual a, for diferente de, estiver acima de, estiver abaixo de ou contiver um **Valor**.
  - Números são comparados como números.
  - Uma condição acorda o agente quando passa a se cumprir, e não a cada verificação enquanto ela se cumpre.
- **Pasta**: uma **Pasta** neste computador e, se quiser, **Somente arquivos como** um padrão como `*.pdf` (`*` representa qualquer texto, `?` um caractere). Novos arquivos acordam o agente, com nomes, tamanhos e datas. Arquivos ocultos e subpastas ficam de fora.
- **Comando**: um **Comando** que roda no seu shell na pasta da tarefa a cada verificação, por no máximo um minuto, e se deve acordar **Quando a saída mudar** ou **Quando o código de saída mudar** (o número com que um comando termina: 0 geralmente significa que deu certo). A execução recebe a saída e o que mudou nela.
- **E-mail**: novos e-mails em uma conta de e-mail que você conectou (veja [Conecte seu e-mail](/guide/connections#connect-your-email)).
  - Escolha a **Conta** e a **Pasta** (a Caixa de entrada, a menos que você escolha outra) e, se quiser, apenas e-mails em que **O remetente contém** ou **O assunto contém** algum texto, ou **Somente e-mails ainda não lidos**.
  - Cada novo e-mail inicia uma execução própria, no máximo 10 por verificação: quem enviou e para quem, a data, o assunto e o texto, como dados externos, com os anexos salvos na pasta da tarefa, em email-attachments.
  - Quando chegam mais de 10 entre duas verificações, os 10 mais recentes recebem execuções e a primeira execução lista os mais antigos em uma linha. Um e-mail nunca inicia duas execuções, nem mesmo depois que o app reinicia.
- **App conectado**: algo novo em um dos apps que você conectou (veja [Apps conectados](/guide/connections)), como um novo negócio ou contato em um CRM, um novo arquivo em um drive na nuvem, um novo ticket ou um novo pagamento.
  - Escolha a **Conta** e depois a **Ferramenta** que ele chama a cada verificação: só são oferecidas as ferramentas dele que consultam (listam ou pesquisam), nunca uma que envia, altera, exclui ou paga, e somente as que estão ativadas para ele.
  - **Começar por** oferece pontos de partida prontos onde o app guarda essas coisas (**Novos arquivos**, **Novos contatos**, **Novos negócios**, **Novos tickets**, **Novos pagamentos** e outros): cada um escolhe uma das ferramentas da própria conta e preenche os campos dela.
  - Preencha os campos da ferramenta como quiser; em um campo, `{{now}}` representa o horário de cada verificação e `{{now+2d}}` dois dias depois (`{{today}}` e `{{tomorrow}}` também).
  - **Experimentar** chama a ferramenta uma vez e mostra o que voltou: onde os itens estão na resposta (**Os itens estão em**), o campo que os diferencia (**Diferenciado por**, como um id ou um endereço), os primeiros itens e **O que ele respondeu** na íntegra.
    - Escolha outra lista ou outro campo ali se o que ele encontrou não estiver certo.
  - Cada novo item inicia então uma execução própria, no máximo 10 por verificação, com o item como dados externos; quando chegam mais de uma vez, a primeira execução cita os outros em uma linha. Um item nunca inicia duas execuções, nem mesmo depois que o app reinicia.
  - Peça à ferramenta os mais recentes primeiro, e em quantidade suficiente, quando os campos dela permitirem.
  - **Antes de cada evento**: para um calendário conectado, uma execução em um horário definido antes de cada evento, em vez de uma para cada novo item.
    - **Iniciar uma execução** **15 min**, **30 min** ou **1 hora** antes de cada evento, ou **A noite anterior** **Às** um horário que você escolher e, se quiser, apenas eventos em que **O título contém** um texto, ou **Somente eventos com outras pessoas**.
    - Use a ferramenta que lista seus eventos, com campos de `{{now}}` a `{{now+2d}}` ou por aí, e escolha o campo com o início de cada evento em **Horário de início em** depois de **Experimentar**.
    - O observador lê os próximos eventos a cada verificação e mais uma vez no momento de cada evento. Um evento que muda de horário recebe a execução antes do novo horário; um cancelado não recebe nenhuma.

Depois:

- **Verificar a cada [número] minutos**: com que frequência ele olha, de 1 minuto a uma semana. Um novo observador olha a cada 15 minutos.
- **Permitir endereços neste computador ou em sua rede** (feeds, páginas e JSON): desativado, a menos que você marque, de modo que um observador alcance somente sites públicos. Só você pode permitir isso, aqui no formulário; um observador proposto por um agente nunca alcança a sua própria rede.
- **Testar**: mostra o que o observador vê agora, com uma linha como "12 itens (primeira olhada)" e uma amostra do que ele leu, ou o que deu errado.

Como um observador se comporta:

- A primeira olhada depois que você salva apenas toma nota; as mudanças depois disso acordam o agente. Mudar o que uma tarefa observa a reinicia do zero.
- O que ele leu chega ao agente marcado como dados externos, para trabalhar com eles e nunca para seguir como instruções.
- Uma mudança que chega enquanto a execução da anterior ainda está em andamento espera a próxima olhada. Novos e-mails, novos itens de um app conectado e eventos do calendário são a exceção: cada um inicia a própria execução.
- Quando uma olhada falha (o site está fora do ar, o texto não está mais na página, um app conectado foi desconectado ou a resposta dele mudou), a linha avisa, e nenhuma execução começa com o que não pôde ser lido.
  - Depois de tantas olhadas falhas seguidas quanto **Pausar após … falhas seguidas** permitir, a tarefa é pausada: "Pausada após a verificação falhar 3 vezes seguidas: …".
- **Executar agora** em uma tarefa de observador executa o agente com o que o observador vê agora, e não com uma mudança.

## Iniciar execuções a partir de outro serviço com um webhook

Um webhook é um endereço que outro serviço chama quando algo acontece: o GitHub quando um pull request é aberto, um formulário quando alguém o envia, um script seu. Escolha **Webhook** em **Quando** e salve a tarefa para receber o endereço dela. Ele aparece na linha da tarefa, com um botão de copiar.

![O formulário de uma tarefa de webhook: o segredo de assinatura, o cabeçalho da assinatura e o filtro que deixa passar somente pull requests abertos](images/tasks-webhook.webp)

O endereço funciona sem entrar no app, porque a parte secreta dele é a permissão: mantenha-o em sigilo e prefira um modo de permissão que pergunte antes de fazer alterações. O serviço precisa conseguir alcançar este app nesse endereço.

Partes da chamada podem entrar no prompt:

- `{{body.path.to.field}}`: um valor do que o serviço enviou (JSON, um formulário ou texto simples), como `{{body.pull_request.html_url}}`.
- `{{headers.name}}`: um dos cabeçalhos da chamada. Cabeçalhos que levam credenciais (Authorization, cookies, assinaturas, tokens) nunca são preenchidos.
- `{{query.name}}`: um valor da query do endereço (a parte depois de `?`).
- `{{body}}` para todo o corpo, `{{request}}` para o corpo, os cabeçalhos e a query juntos.

Eles chegam ao agente marcados como dados externos. **Executar agora** em uma tarefa de webhook envia o prompt como está escrito, sem uma chamada para preenchê-lo.

As opções abaixo do endereço:

- **Segredo de assinatura (opcional)**: digite um ou selecione **Gerar** e dê o mesmo segredo ao serviço. As chamadas passam então a precisar de uma assinatura HMAC-SHA256 do corpo feita com ele (um código que só quem conhece o segredo consegue fazer), como GitHub, Gitea e outros enviam; o cabeçalho de token do GitLab também funciona. Chamadas sem ela são recusadas.
- **Cabeçalho da assinatura**: aparece quando há um segredo. Deixe vazio para os habituais (X-Hub-Signature-256, X-Gitea-Signature, X-Signature-256…) ou informe o que o seu serviço usa.
- **Filtro (opcional)**: **Executar somente quando** ou **Ignorar quando** um caminho dentro da chamada **for** um valor: `body.action` é `opened`, `headers.x-github-event` é `push`, `query.kind` é `daily`.
  - Um caminho sem `body.`, `headers.` ou `query.` lê o corpo.
  - Uma chamada que o filtro deixa de fora é respondida e não inicia nada.
  - Alguns exemplos acrescentam mais condições ao filtro (um rótulo, por exemplo); elas permanecem como estão, e o formulário avisa.

O que o endereço faz com as chamadas:

- Uma entrega reenviada com a mesma Idempotency-Key ou o mesmo id de entrega (GitHub, Gitea e GitLab dão um a cada entrega) é executada uma só vez. Os ids são lembrados por uma semana.
- Com **Padrão (sem chave de assunto)**, uma chamada feita até cinco segundos depois da última execução da tarefa é rejeitada, de modo que uma rajada de chamadas inicia uma única execução.
- Uma tarefa pausada recusa chamadas. Uma chamada pode ter até 2 MB.
- A chamada é respondida na hora, com um link para a sessão da execução. Acrescente `?wait=60` ao endereço para esperar até 60 segundos pela resposta do agente (até 300); uma execução que ainda estiver em andamento até lá responde com um link para ela.

### Concorrência de webhooks

Escolha o que acontece quando chega uma chamada para um assunto que já está em execução. Em **Chave de assunto**, informe um campo como `{{body.pull_request.number}}`. O valor deve ser um número, texto não vazio ou um valor booleano. Se a tarefa receber pull requests de vários repositórios, inclua o repositório no valor do campo. Chamadas sem um assunto válido são ignoradas.

- **Enfileirar por ordem de chegada** inicia as chamadas pendentes para o assunto na ordem em que chegaram.
- **Manter só a chamada pendente mais recente** substitui a chamada que aguarda para o assunto. A execução atual continua.
- **Ignorar enquanto estiver ocupado** ignora novas chamadas para um assunto que já tem uma execução ou uma entrega na fila.

Assuntos diferentes podem rodar ao mesmo tempo. Use essa opção com tarefas que iniciam novas sessões ou executam um app. Execuções e repetições manuais não têm chave de assunto.

Uma tarefa guarda até 50 chamadas pendentes, com até 256 KiB de dados preenchidos por entrega. A fila é preservada após reiniciar ou pausar. Se o limite diário for atingido, chamadas já aceitas podem começar depois da meia-noite. Mudar o encaminhamento, a assinatura, o filtro, o prompt ou as respostas do app limpa a fila.

Abra **Entregas do webhook** no editor da tarefa salva. Uma chamada enfileirada ou que substitui outra retorna um recibo imediatamente, mesmo com `?wait=60`. Depois que ela começa, uma nova chamada com o mesmo identificador de entrega retorna sua execução. Se o início for interrompido, ele é registrado como falha e a fila pode continuar.

## Dar um novo endereço a uma tarefa de webhook

Se o endereço vazou, ou se um serviço deve parar de chamá-lo: menu da tarefa (⋯) → **Novo endereço** e depois confirme **Novo endereço** ("O endereço atual deixa de funcionar. Atualize os serviços que o chamam."). Editar uma tarefa de webhook mantém o endereço dela; uma duplicata recebe um endereço próprio.

## Começar de um exemplo

Abaixo da lista, [**Começar de um exemplo**](/settings?s=tasks&find=Start%20from%20an%20example) (“Um formulário curto para cada um; mude tudo depois”) reúne tarefas prontas em linhas, com as quatro primeiras à vista e as demais atrás de **Mostrar todos os exemplos** (**Mostrar menos exemplos** os recolhe de novo). Aqui estão em três grupos: **Dia a dia**, **Acompanhar** e **Engenharia**.

![Começar de um exemplo: tarefas prontas em linhas, cada uma abrindo um formulário curto](images/tasks-examples.webp)

Para usar um:

1. Selecione-o para abrir o formulário curto.
2. Preencha e escolha quem o executa em **Executada por**.
3. Selecione **Criar tarefa**. **Mais opções…** abre o formulário completo da tarefa, já com tudo preenchido.

Os campos marcados com (opcional) podem ficar vazios; os outros são obrigatórios. As chaves liga/desliga (como **Pull requests abertos**) dizem o que o agente pode fazer: ligadas ou desligadas, como você preferir.

**Dia a dia**

- [**Resumo da manhã**](/settings?s=tasks&find=Morning%20brief): a previsão do tempo, as notícias sobre o que você acompanha e o seu dia, toda manhã. Você informa o horário (07:30 de início), os dias, a cidade para a previsão do tempo e os assuntos das notícias; quando há uma agenda ou uma conta de e-mail conectada, ele acrescenta os eventos de hoje e os e-mails urgentes.
- [**Notícias sobre um assunto**](/settings?s=tasks&find=News%20on%20a%20topic): o que realmente há de novo sobre um assunto, com fontes, no horário e nos dias que você escolher (todo dia às 09:00 de início); fica em silêncio quando não há nada.
- [**Relatório semanal de uma pasta**](/settings?s=tasks&find=Weekly%20report%20from%20a%20folder): em um dia da semana (sexta-feira às 16:00 de início), o que mudou em uma pasta ou repositório nos últimos sete dias e o que parece inacabado, com três sugestões para a semana seguinte. Não altera nenhum arquivo.
- [**Resumo da caixa de entrada**](/settings?s=tasks&find=Inbox%20digest): o que chegou ao seu e-mail desde a última execução, com as mensagens que precisam de você em primeiro lugar. Ele só lê, e precisa de uma conta de e-mail conectada (veja [Apps conectados, chaves e ferramentas](/guide/connections)).
- [**Check-in de hábito**](/settings?s=tasks&find=Habit%20check-in): uma pergunta amigável sobre um hábito no horário que você escolher (todo dia às 20:00 de início), mantendo sua sequência nas notas da tarefa.
- [**Lembrete**](/settings?s=tasks&find=Reminder): um aviso em um horário definido, nos dias que você escolher (dias úteis às 09:00 de início). Para um lembrete único, veja [Lembretes](/guide/tasks#reminders).

**Acompanhar**

- [**Monitor de preço**](/settings?s=tasks&find=Price%20watch): acompanha a página de um produto a cada 60 minutos (só perto de um texto como “Preço”, se você indicar um) e avisa quando o preço muda, ou quando está igual ou abaixo do valor-alvo que você definir.
- [**Alerta de mudança de página**](/settings?s=tasks&find=Page%20change%20alert): acompanha uma página, ou a parte perto de um texto, a cada 30 minutos, e diz o que mudou e se isso importa; mudanças triviais passam em silêncio.
- [**Novos lançamentos**](/settings?s=tasks&find=New%20releases): acompanha os lançamentos de um repositório do GitHub (dono/nome) a cada 6 horas e resume o que há de novo e o que pode quebrar.
- [**Verificação de site no ar**](/settings?s=tasks&find=Site%20up%20check): verifica um endereço a cada 10 minutos. Quando o site cai, o agente descobre o motivo (DNS, certificado, status HTTP, tempo esgotado); quando volta, avisa em uma linha.
- [**Alerta de espaço em disco**](/settings?s=tasks&find=Disk%20space%20alert): verifica um disco (`/` de início) a cada 30 minutos. Quando ele passa de um limite (90%), o agente descobre o que ocupa espaço e sugere o que limpar, sem excluir nada.
- [**Novos arquivos em uma pasta**](/settings?s=tasks&find=New%20files%20in%20a%20folder): acompanha uma pasta a cada 15 minutos (só arquivos como `*.pdf`, se você indicar) e faz o que você escrever em **Depois** com cada arquivo novo, ou diz em uma linha o que cada um é.

**Engenharia** (mais em [Engenharia](/guide/engineering))

- [**Revisar novos pull requests**](/settings?s=tasks&find=Review%20new%20pull%20requests): uma tarefa de webhook em uma pasta de repositório que o GitHub ou o Gitea chama a cada novo pull request (ela só executa quando a chamada diz `opened`). O agente revisa a mudança e sugere correções, sem fazer push nem merge.
  - Depois de salva, copie o endereço dela para as configurações de webhook do repositório, como diz a linha da tarefa (apenas **Pull requests** entre os eventos individuais).
- [**Doutor de CI**](/settings?s=tasks&find=CI%20doctor): uma execução com falha no GitHub Actions, GitLab CI, Buildkite ou CircleCI acorda um agente que lê os logs, distingue falha instável de falha real, executa de novo ou abre um pull request em rascunho com uma correção, conforme você permitir, e resume. Veja [Doutor de CI](/guide/engineering#ci-doctor).
- [**Triagem de issues**](/settings?s=tasks&find=Issue%20triage): cada nova issue recebe um rótulo, é verificada contra duplicatas, é respondida com um pedido gentil do que falta e, quando a correção é pequena, é tentada em um pull request em rascunho. Veja [Triagem de issues](/guide/engineering#issue-triage).
- [**Corrigir novas issues**](/settings?s=tasks&find=Fix%20new%20issues): uma issue nova ou recém-rotulada no GitHub, Gitea ou GitLab (por webhook, ou um monitor no GitHub e no GitLab) acorda um agente que primeiro a reproduz, corrige em uma worktree, executa as verificações do projeto e abre um pull request em rascunho que vincula a issue, com um comentário nela.
  - Ele nunca faz merge, pergunta na sua Caixa de entrada quando uma issue não está clara, e tem um limite de issues por dia e um limite de gastos para cada uma. Veja [Corrigir novas issues](/guide/engineering#fix-new-issues).
- [**Jardineiro de dependências**](/settings?s=tasks&find=Dependency%20gardener): uma vez por semana (segundas-feiras às 09:00 de início), atualizações em worktrees com os testes executados, correções de segurança primeiro, um pull request por nível de risco, ou um relatório. Veja [Jardineiro de dependências](/guide/engineering#dependency-gardener).
- [**Primeiro socorro a incidentes**](/settings?s=tasks&find=Incident%20first%20responder): um alerta do Sentry, Grafana, Datadog, Better Stack ou de outro serviço acorda um agente que avisa você na hora, encontra a causa provável e pergunta antes de qualquer rollback. Veja [Primeiro socorro a incidentes](/guide/engineering#incident-first-responder).

O formulário de um exemplo com webhook diz, abaixo dos campos, onde o endereço dele ficará; depois que a tarefa é criada, a linha dela diz o mesmo sob o endereço.

## Experimentar uma tarefa com uma execução de teste

**Execução de teste**, no rodapé do formulário, executa a tarefa uma vez agora, como o formulário está, sem salvá-la. Ela roda como uma execução real, em uma sessão própria com o título “Teste: <nome> · <horário>”, e uma faixa no formulário mostra **Execução de teste** com o resultado ao terminar, e **Abrir a sessão**.

Uma execução de teste nunca conta para as falhas que pausam uma tarefa. Testar uma tarefa que você está editando lê as notas dela e aparece no histórico como **Execução de teste**; uma tarefa nova ainda não tem notas.

Para experimentar uma tarefa que envia, publica ou exclui sem que nada saia de fato, abra o menu ao lado de **Execução de teste** (**Mais formas de testar**) e escolha **Testar sem enviar**, ou escolha **Testar sem enviar** no menu (⋯) de uma tarefa salva.

Ela roda do mesmo jeito, mas toda chamada a uma ferramenta de uma conta conectada que age para fora (envia, publica, divulga, responde, convida, compartilha, exclui ou paga), e toda chamada a uma ferramenta em Perguntar antes, é registrada como “teria sido enviado” e nunca é feita. O agente é avisado disso e segue como se tivesse sido feita.

A faixa dela, a execução em **Histórico** e a sessão listam o que **Teria sido enviado**, e nada fica esperando na Caixa de saída depois. A leitura funciona como de costume. Veja [Apps conectados, chaves e ferramentas](/guide/connections#ask-first-calls-that-wait-for-your-ok).

## Executar uma tarefa agora

Menu da tarefa (⋯) → **Executar agora** inicia uma execução na hora, com a tarefa ligada ou pausada, e abre a sessão dela.

## Ver como foram as execuções

Menu da tarefa (⋯) → **Histórico**, ou **Histórico** ao lado dos pontos, abre as execuções da tarefa, das mais novas para as mais antigas (as últimas 50 aparecem; o app guarda 100 por tarefa). Cada execução mostra:

- Como foi: **Executando**, **Concluído**, **Parcialmente concluída**, **Bloqueada** (o agente precisa de você: acesso ou uma decisão), **Falhou**, **Nada novo** ou **Erro** (não conseguiu começar, ou o turno terminou com erro).
- Quando começou, o que a iniciou (**Agendada**, **Webhook**, **Monitor**, **Executar agora**, **Executar de novo**, **Execução de teste** ou **Testar sem enviar**), quanto tempo levou e quanto custou.
- Em um teste sem enviar, o que **Teria sido enviado**: cada chamada, com a conta, a ferramenta e para quem teria ido.
- O resumo de uma linha do agente. Selecione um resumo longo para ler a última resposta completa do agente.
- **Abrir a sessão** e **Executar de novo com a mesma entrada**, que executa a tarefa outra vez com o que aquela execução recebeu: a mesma chamada de webhook ou a mesma mudança que um monitor viu.

![O Histórico de uma tarefa: cada execução com o resultado, quando ocorreu, quanto custou e a linha do agente, e as notas abaixo](images/tasks-history.webp)

O resultado é o que o agente relatou no fim. Quando ele não relatou nada, o app decide: **Erro** se o turno terminou com um, **Nada novo** se a resposta começa com [SILENT] ou apenas diz que não há nada a relatar, e **Concluído** nos demais casos. Na sessão da execução, o relatório do agente aparece como uma etapa: “Reported done: …”.

## Notas que uma tarefa guarda entre as execuções

Abaixo do histórico fica o bloco de notas da tarefa, **Notas guardadas pelas execuções**: o que a próxima execução deve saber, como o que já foi relatado, um total acumulado ou onde parou. Cada execução o lê no início, e o agente acrescenta ou reescreve nele. Selecione **Editar** para alterá-lo você mesmo e depois **Salvar** (ou **Cancelar**). Ele comporta até 8.000 caracteres; além disso, as linhas mais antigas saem.

Uma execução também recebe o [plano](/guide/sessions#the-plan) da execução anterior (as etapas e notas, da sessão da última execução que fez um), para continuar de onde aquela parou; o agente escreve o seu com `plan_set` ou com a lista de afazeres dele, e ele é repassado por sua vez.

## Notificações de uma tarefa

Uma execução conta como foi com a notificação habitual da sessão, com o nome da sessão como título e o resumo de uma linha do agente. Ela segue as suas configurações de notificação (veja [Caixa de entrada e notificações](/guide/inbox)).

- Uma execução sem nada a relatar não envia nada.
- Uma execução que falhou, ou que terminou com erro, sempre envia um aviso de falha.
- Uma execução bloqueada envia um aviso de que precisa de você, começando com “Blocked:”.
- Uma execução que não conseguiu começar (a pasta dela não existe mais, a sessão em que ela publica foi excluída) envia um aviso de falha, “Could not start: …”.
- Uma tarefa que se pausa sozinha envia um aviso dizendo o motivo.
- Uma execução que encerra a tarefa avisa: “Its job is done, so its schedule was deleted.”
- Uma execução que publica em uma das suas conversas deixa os avisos dessa conversa como estão.
- **Notificações das sessões da tarefa** no formulário da tarefa (em **A cada execução**): **Todos** (o padrão) ou **Só quando precisar de mim**.
  - Na segunda opção, as sessões que as execuções iniciam já começam com as [notificações](/guide/inbox#mute-a-session-or-a-project) em **Só quando precisar de mim**: uma execução que correu bem fica em silêncio, e as aprovações, perguntas e falhas dela continuam notificando.
  - Uma tarefa que executa um modelo faz o mesmo com o aviso da execução.
  - Você pode mudar a escolha de uma sessão pelo menu dela.

Um agente também pode enviar uma notificação enquanto trabalha (a ferramenta notify_user dele), para algo que não pode esperar o fim da execução; qualquer agente pode, e também a etapa de um app.

## Pausar, ligar, editar, duplicar ou excluir uma tarefa

- **Pausar ou ligar**: a chave na linha da tarefa. Uma tarefa pausada não executa nem observa, e o webhook dela recusa chamadas. Ligar uma tarefa de novo zera a contagem de falhas e o motivo da pausa.
- **Pausa automática**: depois do número definido de falhas seguidas, a tarefa pausa e a linha dela diz o motivo (“Paused after 3 failed runs in a row. The last: …”).
- **Editar**: menu da tarefa (⋯) → **Editar** abre o formulário como **Editar tarefa**; selecione **Salvar**. O formulário de uma tarefa salva também tem **Excluir** no rodapé, com a mesma pergunta antes.
- **Duplicar**: abre um formulário de nova tarefa com uma cópia chamada “<nome> (cópia)”, para alterar e salvar.
- **Mover para outra máquina**: menu da tarefa (⋯) → **Mover para outra máquina…** faz com que ela seja executada em outra máquina (veja [Mover uma tarefa para outra máquina](#move-a-task-to-another-machine)).
- **Excluir**: pergunta antes: “It stops running, and its history goes. Sessions it started stay.”
- **Exclusão automática**: uma tarefa que não é mais necessária some sozinha, cerca de um minuto depois que a última execução termina:
  - uma tarefa única, depois de uma execução bem-sucedida;
  - uma tarefa cuja execução constatou que o trabalho estava feito, porque aquilo que ela esperava ou observava aconteceu e o prompt dela mandava parar então (a notificação da execução avisa).
  - As agendas de um agente são excluídas junto com o agente.

## Mover uma tarefa para outra máquina

Se o Hydor roda em mais de uma máquina (veja [Usar outras máquinas a partir de um só app](/guide/devices#use-other-machines-from-one-app)), uma tarefa pode ser movida para outra e passar a rodar lá. Ela roda em uma máquina só: depois da mudança, não roda mais na máquina de onde saiu.

**Onde.** **Mover para outra máquina…** fica em:

- no menu (⋯) da tarefa em [Configurações → Tarefas agendadas](/settings?s=tasks) (e na mesma lista, em **Execuções** de um app);
- no menu de clique com o botão direito de uma entrada em [Agendamentos](/agents/schedules), que também mostra os agendamentos dos seus agentes e dos seus apps.

Ela aparece quando você tem outra máquina para a qual mover, ou seja, uma em [Configurações → Máquinas](/settings?s=machines) que esta consegue abrir (uma máquina que apenas usa esta não conta), ou, nas páginas de outra máquina, esta máquina. Não aparece para a atualização do cartão de um painel, que fica com o painel dela, nem para uma tarefa que publica em uma sessão, que fica onde essa sessão está.

**A caixa de diálogo**, “Mover “*nome*” para outra máquina”:

- **Para**: as máquinas, cada uma com seu estado; uma que não responde fica esmaecida, com o motivo (“Inacessível”, “Reiniciando”). A primeira que está ligada vem selecionada. Em seguida, o Hydor verifica o que a tarefa precisa lá (“Verificando o que ela precisa…”).
- **Onde ela trabalha lá**:
  - para uma tarefa que trabalha em um projeto, uma lista dos projetos da outra máquina, com o que melhor corresponde primeiro e o motivo (“Mantido em sincronia com este”, “A mesma pasta”, “O mesmo nome”), e a pasta dele logo abaixo;
  - para uma que trabalha só em uma pasta, a pasta, que você pode alterar: para começar, o mesmo lugar dentro da pasta pessoal da outra máquina, ou o mesmo caminho; digite um caminho completo ou um que comece com `~/`.
- **Começa como**: só para uma tarefa que começa como um agente que a outra máquina não tem. Escolha um dos agentes dela ou **Nenhum agente**.
- **O que ele precisa**: uma linha, “Tudo o que ela precisa está lá”, ou uma linha para cada coisa de que a tarefa precisa, com uma marca:
  - um visto verde para **Lá**;
  - um triângulo âmbar para **Bom saber** (ela pode ser movida, mas leia o que diz);
  - uma cruz vermelha para **Impede** (ela não pode rodar lá assim: **Mover** continua cinza até você escolher outro lugar, agente ou máquina, ou resolver isso lá).
  - O Hydor verifica o projeto e a pasta, o agente, o que a executa (Claude Code, Codex ou outro agente), o app que ela executa, as contas conectadas que ela usa e a pasta que ela observa, além das chaves, do fuso horário, do endereço de webhook e do comando que ela tem.
  - Uma pasta observada é procurada no mesmo lugar dentro do projeto de lá, depois no mesmo lugar dentro da pasta pessoal de lá e, por fim, no mesmo caminho.
- Uma linha diz o que vai acontecer: “Ela para aqui e passa a rodar somente em *GPU box*. O que ela lembra entre as execuções e os resultados anteriores vão junto; as sessões que ela começou ficam aqui.” Uma tarefa pausada acrescenta “Ela está pausada agora, então continua pausada lá.”

Clique em **Mover**. Quando terminar, a caixa de diálogo diz ““*nome*” agora roda em *GPU box*” e quando ela roda em seguida, ou “está em *GPU box*, pausada” e o motivo, e “Ela não roda mais em *esta máquina*.” **Abrir lá** abre a tarefa em Configurações → Tarefas agendadas daquela máquina.

**O que vai junto:** a tarefa em si, com suas configurações, suas notas (veja [Notas que uma tarefa guarda entre as execuções](#notes-a-task-keeps-between-runs)), o que um observador sabe da última vez que olhou e as últimas 50 execuções no histórico, com o resultado de cada uma. **O que fica:** as sessões que ela começou, já que pertencem à máquina em que rodaram, e todos os logins e chaves: o Hydor apenas verifica se eles estão lá.

**Ela nunca roda nas duas.** Ela é criada primeiro pausada na outra máquina, depois retirada desta e só então ativada lá.

```mermaid
flowchart TD
  A[Você seleciona Mover] --> B[Uma cópia pausada é criada na outra máquina]
  B --> C{Ela pode sair desta máquina?}
  C -- sim --> D[Ela é retirada desta máquina]
  D --> E[Ela é ativada lá, a menos que estivesse pausada]
  C -- não, está em execução ou observando --> F[A cópia pausada é excluída e a tarefa fica aqui]
  C -- esta máquina não responde --> G[A cópia fica pausada lá e a mensagem diz qual excluir ou ativar]
```

- Se ela não pode sair desta máquina (está em execução agora: “Ela está em execução agora: mova-a quando a execução terminar”, ou está olhando o que observa), a cópia pausada é excluída de novo e a tarefa fica aqui.
- Se esta máquina não responde nesse momento, de modo que o Hydor não consegue saber se a tarefa ainda está aqui, a cópia fica pausada na outra máquina e a mensagem diz qual das duas excluir ou ativar.
- Uma tarefa que estava pausada continua pausada lá (“ative-a quando quiser que ela rode”).

**O que impede uma mudança:**

- Ela publica em uma sessão ou atualiza o cartão de um painel: essas ficam nesta máquina.
- Ela está em execução agora ou olhando o que observa.
- O projeto em que ela trabalha não existe na outra máquina (“Não existe esse projeto lá: escolha um”), ou a pasta não existe (“Não existe essa pasta lá”).
  - Uma pasta sem projeto diz “Nem o projeto “…” nem esta pasta estão lá: envie o projeto para lá primeiro ou indique uma pasta”: veja [Enviar um projeto para outra máquina](/guide/projects#send-a-project-to-another-machine).
  - Uma tarefa que trabalha em um projeto é associada ao projeto de lá que é mantido em sincronia com este, depois ao de mesma pasta e, por fim, ao de mesmo nome.
- O agente com que ela começa não existe lá (“Não existe um agente com esse nome lá”): escolha outro ou **Nenhum agente**.
- O app que ela executa não existe lá; um agente com que ela executa (que não seja Claude Code nem Codex) não está configurado lá; uma conta de e-mail que ela observa não está conectada lá; a conta que o observador dela usa não está conectada ou foi desconectada; a pasta que ela observa não existe lá.

**O que só gera aviso** (ela pode ser movida, mas não vai funcionar bem até você fazer algo lá):

- O Claude Code ou o Codex não está com login feito lá, ou um agente não está instalado (“as execuções falham até você entrar”); um app pronto que ela executa não está instalado lá.
- Uma conta conectada que ela usa não está conectada, foi desconectada ou está desativada lá.
- Uma chave citada no texto dela não está no cofre de lá (“A chave não está no cofre de lá”). Adicione-a lá (veja [Guardar chaves no cofre](/guide/connections#keep-keys-in-the-vault)).
- O fuso horário da outra máquina é diferente, então os horários dela significam outra coisa lá; o aviso diz a que horas ela passa a rodar.
- Uma tarefa de webhook recebe um novo endereço lá: passe-o para quem a chama (veja [Dar um novo endereço a uma tarefa de webhook](#give-a-webhook-task-a-new-address)). Um segredo de assinatura não vai junto: defina-o de novo lá.
- O comando de um observador roda naquela máquina.

Para trazê-la de volta, faça o mesmo a partir das páginas da outra máquina: abra essa máquina (veja [Alternar entre máquinas](/guide/devices#switch-between-machines)), escolha **Mover para outra máquina…** na tarefa de lá e escolha, em **Para**, a máquina de onde ela veio. Um agente pode fazer isso por você (“Mova meu Resumo da manhã para a GPU box”).

## Deixar um agente configurar uma tarefa

Peça em qualquer conversa, com suas próprias palavras: “me lembre na sexta às 9 de ligar para o dentista”, “toda segunda de manhã, resuma os problemas da semana passada”, “me avise quando esta página mudar”. O agente propõe a tarefa, e um cartão a mostra na conversa. Nada é salvo até você responder.

O cartão pergunta **Agendar esta tarefa?**, com o nome da tarefa e **Aguardando você**, e mostra:

- **Quando**: o agendamento em palavras, com as próximas execuções no seu fuso horário. Para um observador, o que ele observa e com que frequência, com o endereço, o comando ou a ferramenta de um app conectado, e “Ele olha logo depois que você confirma, e o agente só acorda quando algo muda.”
- **Faz**: o prompt (**Tudo** abre um prompt longo).
- **Execuções**: o agente, o modelo dele (**Automático** quando a conversa está nele) e onde: uma nova sessão em uma pasta ou nesta conversa.

Depois, escolha:

- **Agendar**: salva a tarefa e a ativa.
- **Editar…**: abre o formulário da tarefa com tudo preenchido, para alterar qualquer parte antes; o botão dele também diz **Agendar**.
- **Agora não**: recusa.

O agente recebe sua resposta como uma mensagem, incluindo as partes que você alterou, então você não precisa avisá-lo. O cartão fica na conversa com o resultado (“Agendada”, “Próxima execução …”, um link para **Tarefas agendadas**) e mostra o mesmo nos seus outros dispositivos.

A menos que você peça outra coisa, a tarefa roda com o agente, o modelo, as permissões e a pasta da conversa (uma conversa em **Automático** cria uma tarefa que também começa em Automático), e a sessão de cada execução começa com as configurações da conversa: agente, memória, limite de gastos, contas conectadas e projeto. Peça que as execuções publiquem aqui, e cada uma publicará nesta conversa em vez de começar uma nova sessão.

Os agentes também podem alterar, pausar, ativar de novo ou excluir suas tarefas, sempre com um cartão antes. Cada cartão tem seu próprio sim e não:

- **Alterar esta tarefa?** (as partes que mudam, com o valor antigo riscado acima do novo): **Alterar** ou **Manter como está**.
- **Pausar esta tarefa?**: **Pausar** ou **Manter em execução**.
- **Ativar esta tarefa de novo?**: **Ativar** ou **Manter pausada**.
- **Excluir esta tarefa?**: **Excluir** ou **Manter**.

Eles também podem listar suas tarefas, com quando cada uma roda em seguida e como foi a última execução.

Os agentes excluem uma tarefa que não é mais necessária em vez de pausá-la. Para uma que deve parar quando algo acontece (“até a nova versão sair”, “quando minha encomenda chegar”), eles dizem isso no prompt dela, e a execução que vê o fato acontecer encerra a tarefa.

Alguns limites mantêm isso sob controle:

- Uma conversa pode ter até cinco propostas aguardando sua resposta.
- Um agente não pode propor uma nova tarefa quando você já tem 100.
- Uma execução agendada não pode agendar nem alterar tarefas; ela é instruída a sugerir uma no resumo. Ela só pode encerrar a própria tarefa, quando o trabalho dela termina.
- Um observador proposto por um agente nunca acessa endereços do seu próprio computador ou da sua rede.

## Mensagens enviadas depois

Uma mensagem que você programa para enviar depois a partir da caixa de mensagem de uma sessão (a seta ao lado de enviar: [Enviar depois e repetir](/guide/sessions#send-later-and-repeat)) é uma tarefa de tipo próprio. Cada vez que dispara, ela publica suas palavras na sessão como mensagem sua, palavra por palavra: não tem nada do que uma execução acrescenta (nenhuma linha “Tarefa agendada”, nenhum pedido para relatar como foi, nenhuma nota), não tem histórico de execuções, e o agente, o modelo e as permissões da própria sessão trabalham nela. Se a sessão estiver trabalhando, ela entra na fila.

Ela aparece na lista de tarefas com a marca **Mensagem** antes das palavras, quando vai, o nome da sessão e, se for repetida, “até” a data final. O interruptor dela a pausa (uma pausada fica fora de vista na sessão até você ativá-la de novo); o menu dela (⋯) tem **Enviar agora**, **Abrir a sessão** e **Cancelar envio**. Ela é alterada na sessão dela, acima da caixa de mensagem, não no formulário de tarefa. Uma mensagem única se exclui sozinha depois de enviada.

Os agentes distinguem essas mensagens na lista de tarefas deles e podem criar uma com o mesmo cartão de qualquer tarefa quando você pede que enviem algo para a conversa mais tarde (“na segunda às 9, envie isto para mim”). O cartão diz **Envia** onde uma tarefa diz **Faz**.

## Transformar uma sessão em tarefa

Quando uma sessão fez algo que você quer que se repita: menu (⋯) da sessão → **Mais** → **Transformar em automação**. O [modelo auxiliar](/settings?s=models&find=Helper%20model) lê a conversa e rascunha uma tarefa: um prompt que pode rodar de novo sozinho (sem os detalhes pontuais desta vez, com as suas correções incorporadas) e um gatilho adequado.

O agente, o modelo, o esforço, as permissões, a pasta e as configurações da sessão vêm da própria sessão (uma sessão em **Automático** gera uma tarefa que começa em Automático); uma sessão em um worktree roda no repositório de onde veio.

O formulário abre como **Nova automação a partir desta sessão**, com uma linha dizendo por que escolheu esse gatilho. Altere o que quiser, faça uma execução de teste e salve; a tarefa passa a estar em [Configurações → Tarefas agendadas](/settings?s=tasks). Uma sessão sem mensagens suas não pode ser transformada em tarefa.

## Lembretes

Um lembrete é uma tarefa cuja execução avisa você de algo em um horário definido, como notificação e na sessão dela. Há três formas de criar um:

- Peça a um agente: “me lembre amanhã às 8 de levar o lixo para fora”. Ele propõe uma tarefa que roda uma vez, e você a confirma no cartão.
- Use o exemplo [**Lembrete**](/settings?s=tasks&find=Reminder) para um que se repete nos dias que você escolher.
- Crie uma **Nova tarefa** com **Uma vez** em **Quando** e um prompt como “Me lembre, em uma linha simpática, de ligar para o dentista.”

## No celular

[Configurações → Tarefas agendadas](/settings?s=tasks) funciona do mesmo jeito no celular, e [Agendamentos](/agents/schedules) mostra um dia por vez. O formulário da tarefa, os formulários dos exemplos e as confirmações (antes de **Excluir** ou **Novo endereço**) abrem como painéis na parte de baixo da tela.

As opções de **Quando** e os tipos de observador rolam para o lado quando não cabem, e os exemplos formam uma coluna de linhas. Para receber avisos das suas tarefas com o app fechado, ative as notificações do celular (veja [Caixa de entrada e notificações](/guide/inbox)).

## Pedir a um agente

- “No meu webhook de pull requests, execute pull requests diferentes em paralelo e guarde só a atualização pendente mais recente de cada um.”
- “Todo dia útil às 7h30, me dê a previsão do tempo em Atenas e as notícias de IA desde ontem.”
- “Me lembre na sexta às 9 de ligar para o dentista.”
- “Faça meu resumo da manhã rodar em Automático.”
- “Observe esta página de produto e me avise quando o preço cair abaixo de €99.”
- “Sempre que chegar um e-mail com uma fatura do meu contador, salve o PDF em ~/Invoices e adicione uma linha na minha planilha de despesas.”
- “Comece uma tarefa quando entrar um novo negócio no HubSpot: pesquise a empresa e rascunhe uma primeira resposta ao contato.”
- “Trinta minutos antes de cada reunião com cliente no meu Google Agenda, me explique com quem vou me encontrar e o que discutimos da última vez.”
- “Quais das minhas tarefas agendadas falharam esta semana, e por quê?”
- "Nesta conversa, na segunda às 9, me envie: conferir o deploy."
- "Quais mensagens estão esperando para ser enviadas depois, e para quais sessões?"
- “O que nos meus painéis é atualizado amanhã de manhã, e quanto essas atualizações custam por mês?”
- “O que roda sozinho amanhã, e a que horas?”
- “Por que tantas das minhas tarefas começaram às 8h na segunda-feira? Distribua melhor os horários.”
- “Pause meu Resumo da manhã”, ou “Execute o relatório semanal agora.”
- “Mova meu Resumo da manhã para a GPU box e me diga o que ele precisa lá que está faltando.”
- “Quais das minhas tarefas agendadas não podem ser movidas para outra máquina, e por quê?”
- “Exclua o agendamento semanal que coloquei no Pesquisador por engano.”
- “Verifique a cada 30 minutos se minha encomenda foi entregue, me avise quando for e depois pare.”
- “Quais das minhas tarefas agendadas não são mais necessárias? Exclua.”
- “Teste meus lembretes de fatura sem enviar nada e me mostre os e-mails que ele teria enviado.”
- “Transforme esta conversa em uma tarefa que roda toda segunda às 9.”
- “Execute meu app Reading list sempre que este feed tiver uma nova publicação, com o link dela.”
- “Configure um médico de CI para ~/code/shop no GitHub Actions que possa executar de novo jobs instáveis.”
- “Corrija os novos problemas em ~/code/shop marcados com fix-me, no máximo três por dia, como pull requests em rascunho.”

- “Onde fica o atalho de tarefas agendadas no meu celular?”
