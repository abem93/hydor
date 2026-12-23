# Caixa de entrada e notificações

Os agentes trabalham por conta própria, mas de vez em quando precisam de você: uma aprovação, uma resposta, um formulário, uma chave ou o seu OK antes de algo ser enviado. Este tópico trata de:

- a caixa de entrada, que reúne tudo o que está esperando por você, de todas as sessões e máquinas, para você responder em um só lugar;
- a Caixa de saída, com as chamadas aguardando o seu OK;
- as notificações que avisam quando uma sessão termina, falha ou precisa de você, no app, no computador ou no celular com o app fechado.

A caixa de entrada também pode mostrar algumas **Sugestões** por dia sobre o que fazer em seguida, elaboradas a partir do seu próprio trabalho.

![A caixa de entrada: o que espera por você, de todas as sessões](images/inbox.webp)

Na versão candidata do Tauri, as notificações usam a Central de Notificações do macOS pelo backend do próprio app. Consultar o estado não pede permissão. Use **Configurações → App → Notificações → Enviar um teste** para pedir autorização ao macOS e confirmar a entrega. Um novo aviso de uma sessão substitui o anterior; clicar nele abre a sessão, mesmo após reiniciar o app. Uma sessão já em primeiro plano não avisa, e um aviso recusado pelo sistema aparece dentro do app. Servidores sem janela usam as notificações do cliente web. Testes automáticos simulam entrega e ajustes; os pedidos de permissão, os modos Foco e a entrega real ainda precisam de testes físicos antes da instalação.

## Abrir a caixa de entrada

No computador, procure **Caixa de entrada** na barra de ícones. O ícone de bandeja fica logo abaixo das seções, mesmo quando você muda a ordem delas. Um número no canto indica quantas coisas esperam por você. [Abrir a caixa de entrada](/inbox).

- **No celular**, abra primeiro a barra lateral com **Menu** (≡): o botão fica no topo da gaveta.
- **Pela caixa de pesquisa**: digite "caixa de entrada" (Ctrl+K, ⌘K no Mac).

Em **Precisa de você**, você vê quantas solicitações estão pendentes. A lista é atualizada a cada poucos segundos. Escolha um projeto em **Projetos** e depois um tipo, como **Perguntas**. Selecione uma solicitação para ler o conteúdo ao lado da lista e responder ali mesmo se o cartão oferecer essa opção. No celular, escolha o projeto em **Filtros** e toque em **Voltar** para voltar à lista. O **Histórico** mostra apenas as chamadas que você enviou ou descartou na **Caixa de saída**.

Na página inicial, **Enquanto você estava fora**, no cabeçalho de **Sessões recentes**, mostra o que espera por você, o que terminou e o que rodou sozinho desde a sua última visita (veja [Enquanto você estava fora](/guide/start#while-you-were-away)).

## O que aparece na Caixa de entrada

Tudo o que um agente espera de você, de todas as sessões desta máquina, incluindo as sessões que tarefas agendadas e apps iniciam, e das suas outras máquinas. Cada item mostra em qual sessão ele espera (com o ícone do agente) e há quanto tempo.

### Pedidos de decisão

- **Aprovações**: um comando que o agente quer executar, um arquivo que ele quer alterar, uma ferramenta que ele quer usar.
- **Pontos de controle de gastos**: “Gasto: US$ 3,00 de US$ 5,00 em …”, de uma sessão que parou em um dos pontos de controle do seu limite, e um cartão para o seu orçamento diário ou mensal (“Gasto: US$ 10,00 do orçamento diário de US$ 20,00”, “O orçamento diário de US$ 20,00 acabou”). Veja [Uso, limites e custos](/guide/usage#ask-me-at-checkpoints).
- **Perguntas** que o agente faz a você e **planos** aguardando a sua aprovação.
- **Formulários** que um serviço pede para você preencher no meio do trabalho ("O Notion pede que você preencha um formulário"), ou uma página que ele pede para você abrir.
- **Chamadas retidas na Caixa de saída**: um agente chamou uma ferramenta de uma conta conectada que você definiu como **Perguntar antes**, como uma que envia um e-mail. Elas vêm primeiro, em **Caixa de saída**.

### Pedidos que precisam de você em outro lugar

- **Um navegador que precisa de você**: "Precisa de você no navegador: …" (para fazer login ou passar por uma verificação), "Parou antes de pagar ou fazer um pedido: …" ou "Quer abrir …, nesta máquina ou na rede dela".
- **Uma chave que um agente pediu**: "Pede uma chave: OPENWEATHER_KEY", com o motivo de precisar dela.
- **Uma habilidade que um agente sugere**: "Sugere uma nova habilidade: …" ou "Sugere uma mudança na habilidade …", com o motivo.
- **Uma sessão esperando por você em outro lugar**: "Esperando por você no VS Code" (ou em um terminal), para sessões que rodam fora do app.
- **A pergunta de um app**: uma execução de um dos seus apps esperando em uma etapa **Perguntar a uma pessoa**.

### Novidades

- **A verificação semanal dos agentes**: "Agent checks: a new difference", com o que difere da execução anterior e os programas que se atualizaram. Ela fica até você tirá-la com **Dispensar**. Veja [Verificar se os seus agentes funcionam como o Hydor espera](/guide/agents-models#check-that-your-agents-work-as-hydor-expects).
- **Um comentário de alguém com quem você compartilhou um projeto ou algo**: "Maria comentou em “Tese, capítulo 3”", com o que a pessoa escreveu, até você ou um agente responder ou o comentário ser resolvido. **Abrir** abre o documento, a imagem, o vídeo ou o som.
- **Um monitoramento da sua própria navegação que disparou**: uma página sobre a qual você pediu para [ser avisado](/guide/web#tell-me-when) mudou do jeito que você disse ("Price went from €329 to €289"). **Abrir** mostra o monitoramento; **Dispensar** retira a linha. Os agentes que leem a sua caixa de entrada não veem esses itens.

## Responder a aprovações, perguntas e formulários na própria Caixa de entrada

Aprovações, perguntas e formulários aparecem no mesmo cartão que você vê na sessão, então você pode responder sem abri-la. Acima de cada cartão fica o nome da sessão; clique nele para abrir a sessão. A linha de cima do cartão diz o que está sendo pedido e há quanto tempo espera.

![Uma aprovação para executar npm test e uma pergunta sobre onde se hospedar, cada uma como o cartão que a sessão mostra, com seus botões](images/inbox-answer.webp)

| Cartão | O que mostra | Como você responde |
| --- | --- | --- |
| **Uma aprovação** | O que o agente quer fazer: o comando, a alteração em um arquivo (como diff) ou a entrada da ferramenta. | Clique em **Permitir**, em uma opção "sempre" quando o agente oferecer (como **Permitir todas as edições nesta sessão** ou **Permitir nesta sessão**) ou em **Recusar**. |
| **Um ponto de controle de gastos** | O que foi gasto e quatro botões. | **Continuar**, **Aumentar o limite para …**, **Mudar para … (o próximo modelo mais barato)** ou **Parar**. |
| **Um plano** (do Claude Code) | O plano. | **Aprovar, aceitar edições automaticamente**, **Aprovar, perguntar antes de editar** ou **Continuar planejando**. |
| **Uma pergunta** | As opções dela. | Escolha uma (ou várias, quando permitido) ou digite a sua em **Outro — digite sua própria resposta**; você pode anexar um arquivo a uma resposta. Depois clique em **Enviar respostas** ou em **Pular**. |
| **Um formulário de um serviço** | A mensagem do serviço e seus campos. | Preencha-os e clique em **Enviar**, **Recusar** ou **Agora não**. |

- **Recusar…** primeiro abre uma caixa, "Opcional: diga ao agente o que fazer em vez disso"; escreva uma palavra ao agente se quiser e clique em **Recusar**.
- **O cartão de um orçamento diário ou mensal** tem os mesmos quatro botões de um ponto de controle, com o texto adaptado ao orçamento (**Aumentar o orçamento de hoje para …**, **Mover sessões para modelos Rápidos**, **Parar novas interações**).
- **Um formulário sem nada para preencher** pede **Permitir** em vez de **Enviar**. Quando o serviço pede que você abra uma página, **Abrir** a abre em uma nova aba.

Depois de respondido, o item sai da Caixa de entrada e o agente continua. O significado de cada opção está explicado em [Aprovar ou recusar o que o agente quer fazer](/guide/sessions#approve-or-deny-what-the-agent-wants-to-do) e [Responder a perguntas e aprovar planos](/guide/sessions#answer-questions-and-approve-plans).

## A Caixa de saída: chamadas aguardando o seu OK

Quando um agente chama uma ferramenta de uma conta conectada que você definiu como **Perguntar antes** ([Apps conectados, chaves e ferramentas](/guide/connections#ask-first-calls-that-wait-for-your-ok)), a chamada não é feita. Ela espera no topo da Caixa de entrada, em **Caixa de saída**, um cartão por chamada, até você enviá-la ou descartá-la. O agente não ficou esperando por você: ele foi avisado na hora de que a chamada aguarda o seu OK.

![Uma chamada retida na Caixa de saída: um e-mail do Gmail com Para, Cc, Assunto e Corpo como campos que você pode alterar, e Enviar e Descartar](images/inbox-outbox.webp)

Cada cartão mostra:

- a conta e a ferramenta ("Gmail · send_email") e há quanto tempo espera;
- **Aguardando sua aprovação**, o ícone do agente e a sessão de onde veio (clique no nome da sessão para abri-la), e a tarefa agendada, quando a chamada foi feita pela execução de uma tarefa;
- o que a ferramenta faz, nas palavras do serviço;
- a chamada como um formulário que você pode alterar:
  - um e-mail mostra **Para**, **Cc**, **Assunto** e **Corpo**;
  - uma mensagem de chat mostra para onde vai e o seu **Texto**; uma publicação mostra o seu **Texto**;
  - outras ferramentas mostram seus próprios campos, com um * vermelho nos que a ferramenta exige;
  - vários endereços vão em um só campo, separados por vírgulas.

Depois:

- **Enviar** faz a chamada com o que o formulário contém agora. O Hydor a faz por conta própria, mesmo que o agente já tenha terminado há muito tempo. O cartão sai da Caixa de entrada e um aviso diz que foi enviada.
- **Descartar** joga a chamada fora: ela nunca é feita.
- **Enviar tudo**, acima dos cartões de uma sessão quando ela tem mais de um, envia todos como estão, na ordem em que foram retidos.

Se o serviço responder com um erro, o cartão permanece, com **Não foi enviado:** e o motivo, e **Enviar de novo**. As chamadas retidas esperam mesmo após reinicializações e são mantidas por 30 dias.

### Na sessão

Na sessão, uma linha marca onde a chamada foi retida: **Aguarda sua aprovação na Caixa de saída**, com **Abrir a Caixa de saída**. Depois que você decide, ela diz **Enviado com sua aprovação**, com o início da resposta do serviço, ou **Descartado: não enviado**. Quando você escreve de novo para a sessão, o agente dela fica sabendo o que aconteceu com as chamadas.

Uma chamada retida notifica você como uma aprovação, no app, no computador e no celular: "Aguarda sua aprovação na Caixa de saída: …". Toque nela para abrir a Caixa de entrada, onde você pode ler o rascunho, alterá-lo e enviá-lo pelo celular.

## Abrir o restante onde ele espera

Os outros itens são respondidos onde esperam. Cada um tem um ícone, o que é pedido, uma linha de detalhe, a sessão e a hora, e **Abrir**, que leva você até lá.

![Duas linhas que abrem onde esperam: um navegador que precisa que você entre em uma conta e uma habilidade para revisar, cada uma com Abrir](images/inbox-rest.webp)

- **Um navegador que precisa de você** abre a sessão, onde o navegador aparece acima da caixa de mensagem para você assumir o controle ([Pesquisa e o navegador](/guide/web)).
- **Uma chave** ou **um login** abre a sessão com o cartão onde você a informa ([Apps conectados, chaves e ferramentas](/guide/connections)).
- **Uma sugestão de habilidade** abre a sessão com o cartão para aprovar ou recusar, ou **Configurações → Biblioteca de habilidades** quando essa sessão não existe mais ([Habilidades](/guide/skills)).
- **Uma sessão esperando no VS Code ou em um terminal** abre-a aqui para você ver o que ela espera; responda no programa em que ela roda.
- **A pergunta de um app** abre a execução dele, onde um cartão a faz: **Sim** ou **Não**, ou o formulário dele e **Enviar a resposta** ([Apps](/guide/apps#apps-with-steps)).

## Coisas esperando em suas outras máquinas

Se você adicionou outras máquinas com o Hydor ([Usar outras máquinas a partir de um só app](/guide/devices#use-other-machines-from-one-app)), a caixa de entrada consulta cada uma que estiver online e lista também o que espera nela.

- A lista fica então agrupada por máquina, sob o nome de cada uma; **exibida agora** marca a máquina que o app está mostrando no momento.
- Você responde a aprovações, perguntas e formulários de outra máquina aqui mesmo, como faria para esta.
- Uma máquina que não consegue enviar a lista (uma com versão mais antiga, por exemplo) aparece como uma única linha, "2 sessões esperam por você lá", com **Abrir** para ir até essa máquina.

## Sugestões: o que fazer a seguir

Além do que espera por você, a caixa de entrada pode mostrar algumas **Sugestões** por dia: cartões sobre o que você talvez queira fazer a seguir, elaborados a partir do seu próprio trabalho. Elas não esperam por ninguém, então nunca entram no número do botão da caixa de entrada, nas notificações nem no que os agentes leem da caixa de entrada.

Elas ficam desativadas até você ativá-las: a caixa de entrada as oferece uma vez, com **Ativar** e **Agora não**, e em [Configurações → Recursos → Caixa de entrada](/settings?s=inbox) fica a chave.

![Tarefas da Caixa de entrada com uma fonte, uma pergunta e a opção de revisar a mensagem antes de delegar](images/inbox-suggestions.webp)

### Os cartões

Cada cartão é de um destes quatro tipos:

| Tipo | Do que se trata |
| --- | --- |
| **Retomar** | Trabalho inacabado, como uma sessão que terminou numa pergunta ou falhou, uma tarefa pendente que ficou por fazer, ou um branch com alterações e sem pull request. |
| **Aviso** | Algo mudou em um trabalho em andamento: uma execução em Experimentos ou um job falhou ou terminou, uma tarefa agendada falhou duas vezes, as verificações de um pull request falham, um limite de uso é renovado. |
| **Relacionados** | Algo novo que tem a ver com um projeto, encontrado com a busca do próprio app, com o link e uma linha sobre por que isso importa. |
| **Lembrete** | O que você disse que faria (“me lembre na sexta”, “vou conferir isto depois do prazo”) e planos com data nas suas notas de memória. |

Abra uma sugestão em **A fazer** para ver por que ela apareceu, a fonte e quando aconteceu. **Abrir** leva ao original. **Adiar** oculta até amanhã de manhã ou até a próxima segunda-feira. **Não é útil** dispensa a sugestão, com um motivo opcional. Um cartão sem interação desaparece depois de uma semana.

1. Responda às perguntas do cartão (até três) e escolha **Revisar e delegar**. Suas respostas entram em uma mensagem que você pode editar. Abrir a mensagem mantém o cartão em **A fazer**.
2. Em **Marcar como concluído**, escolha como terminar. Por padrão, você revisa o resultado. Também pode escolher o primeiro e-mail enviado pela Caixa de saída, o pull request integrado, o experimento concluído ou o trabalho em segundo plano concluído na sessão iniciada. Escolha a conclusão automática somente quando esse evento bastar para concluir a tarefa. Sessões confidenciais e na nuvem continuam separadas.
3. Envie a mensagem. A tarefa passa para **Em andamento**. Abra-a para ler as mensagens recentes. **Precisa de atenção** significa que o agente precisa de você, parou ou ainda não confirmou. O agente dizer que terminou não encerra a tarefa.
4. **Marcar como concluído** confirma a conclusão por você. **Concluídas** mostra as 50 conclusões mais recentes com as evidências. **Reabrir** devolve uma tarefa para **A fazer**, para começar de novo.

### Como funciona uma rodada

Uma rodada é executada nas manhãs de dias úteis, no horário que você definir (08:00 no início), e também quando você volta depois de mais de um dia fora.

1. A maior parte é código de programa comum que lê o que o app já guarda: suas sessões recentes, execuções, jobs, tarefas agendadas, pull requests e notas de memória.
2. Depois, uma pergunta vai ao modelo auxiliar, ou a outro modelo que você escolher, que cria no máximo cinco cartões a partir dela. Para **Relacionados**, ele pode fazer até três buscas.
3. Um dia sem nada a dizer não consulta nenhum modelo.

O que ela deixa de fora e o que aprende:

- As [sessões confidenciais](/guide/sessions#keep-a-session-confidential) nunca são lidas, o navegador não é lido de forma alguma, e o que já foi sugerido não é sugerido de novo.
- O que você usa e o que você marca como **Não é útil** (com o seu motivo) é mostrado ao modelo na rodada seguinte, para que os cartões combinem cada vez mais com você.

Uma rodada tem um limite de custo, de US$ 0,25 no início. Ela reduz o que envia para ficar abaixo dele e pula a pergunta quando nem uma curta caberia. Ao lado do interruptor, a seção diz quanto uma rodada custa com o seu modelo: nada para um modelo neste computador e o uso do seu plano para um modelo que funciona por um plano.

### Configurações das sugestões

[Configurações → Recursos → Caixa de entrada](/settings?s=inbox) tem:

![Configurações → Recursos → Caixa de entrada: a chave Sugestões, a rodada da manhã, o modelo e o limite de custo, Executar agora, uma chave para cada tipo e com que frequência você agiu em cada um](images/inbox-settings.webp)

- [**Sugestões**](/settings?s=inbox&find=Suggestions): ligadas ou desligadas.
- [**Rodada da manhã**](/settings?s=inbox&find=Morning%20pass): o horário do dia.
- [**Buscar novas atividades**](/settings?s=inbox&find=Check%20for%20new%20activity) adiciona uma rodada para novos trabalhos a cada três horas, inclusive nos fins de semana. Cada rodada tem seu próprio limite de custo.
- [**E-mail, calendário e notas de reuniões**](/settings?s=inbox&find=Mail%2C%20calendar%20and%20meeting%20notes) permite que as sugestões de **Lembrete** usem trechos dessas fontes. O modelo escolhido poderá recebê-los. As duas opções começam desativadas.
- [**Modelo das sugestões**](/settings?s=inbox&find=Suggestion%20model): o modelo auxiliar ou um dos modelos do Custom ([Escolher o modelo auxiliar](/guide/agents-models#choose-the-helper-model)).
- [**Máximo por rodada**](/settings?s=inbox&find=Most%20a%20pass%20may%20cost): o limite.
- [**Executar agora**](/settings?s=inbox&find=Run%20now): faz os cartões agora e diz o que a última rodada achou e quanto custou.
- **Tipos**: um interruptor para cada um dos quatro tipos.
- [**Com ação**](/settings?s=inbox&find=Acted%20on): com que frequência você concluiu uma tarefa de cada tipo entre todas as exibidas e quantas marcou como não úteis.

## O número no botão da Caixa de entrada

Um pequeno número no canto do botão da Caixa de entrada conta as sessões que esperam a sua aprovação ou resposta: nesta máquina e nas suas outras máquinas que estão online. Acima de 99, mostra **99+**. Aponte para o botão para ler "Caixa de entrada: 3 esperando por você".

O número conta sessões, não itens, então uma sessão com duas aprovações conta uma vez. Cada chamada retida na Caixa de saída soma um. Algumas coisas na Caixa de entrada não entram na contagem: uma chave pedida, um navegador que precisa de você, uma habilidade para revisar.

## A contagem na aba do navegador

Enquanto sessões da máquina que o app mostra esperam a sua aprovação ou resposta, o título da aba do navegador começa com o número delas: "(2) Hydor". Você o vê de outras abas, sem precisar voltar. Uma sessão com as notificações em **Nenhum** não é contada (veja [Silenciar uma sessão ou um projeto](#mute-a-session-or-a-project)).

## Silenciar uma sessão ou um projeto

Uma sessão que fica ocupada por horas não precisa avisar você a cada vez. O menu de uma sessão (⋯, ou o menu da linha dela na barra lateral) e o menu de um projeto (⋯ no cabeçalho dele, ou no título dele na barra lateral) têm **Notificações**, com três opções:

![O menu de uma sessão em Notificações: Todos, Só quando precisar de mim e Nenhum, com Todos marcado](images/inbox-mute.webp)

- **Todos**: todas as notificações, como antes.
- **Só quando precisar de mim**: aprovações, perguntas e falhas passam; “Concluída”, não.
- **Nenhum**: nada é enviado. O que precisa de você continua esperando na caixa de entrada.

**Só quando precisar de mim** e **Nenhum** perguntam por quanto tempo: **Por uma hora**, **Até amanhã** (às próximas 9 da manhã, com pelo menos uma hora de antecedência) ou **Até eu alterar**. Quando o tempo acaba, a sessão ou o projeto volta para **Todos** sozinho.

A escolha de um projeto vale para todas as sessões dele, e a escolha própria de uma sessão vale mais do que a do projeto: **Todos** em uma sessão a mantém em Todos ao lado de um projeto silenciado. A escolha de um projeto também fica na aba **Configurações** dele.

```mermaid
flowchart TD
  A[Uma sessão tem algo a dizer a você] --> B{A sessão tem uma escolha própria?}
  B -- sim --> D[A escolha da sessão é usada]
  B -- não --> C{O projeto dela tem uma escolha?}
  C -- sim --> E[A escolha do projeto é usada]
  C -- não --> F[Todos]
  D --> G{Qual escolha?}
  E --> G
  F --> G
  G -- Todos --> H[Todas as notificações]
  G -- Só quando precisar de mim --> I[Aprovações, perguntas e falhas]
  G -- Nenhum --> J[Nada é enviado, e a caixa de entrada continua listando o que espera]
```

Uma sessão que não está em Todos mostra um pequeno sino riscado ao lado do título dela na barra lateral (e um ao lado do nome de um projeto), e o menu dela marca a escolha.

### O que uma sessão silenciada ainda mostra

- **A caixa de entrada**: o que espera por você (aprovações, perguntas, formulários) continua listado, e o número no botão da caixa de entrada continua contando. É o que **Nenhum** deixa para você: nada avisa, e a caixa de entrada não esquece nada.
- **A linha da sessão**: o ponto de status e a marca de espera, e a própria sessão, como antes.
- **As falhas dela, em Só quando precisar de mim**, e as perguntas e aprovações.

### O que deixa de mostrar ou enviar

- **O ponto de não lida** ao lado do título, no título do projeto e na página Projetos.
- **O número na aba do navegador** (“(2) Hydor”) e no ícone do app de desktop: uma sessão em **Nenhum** não é contada (uma em **Só quando precisar de mim** é, enquanto espera por você).
- **Os números do seletor de máquinas** para sessões que terminaram e para as que esperam em **Nenhum**.
- **Toda forma de avisar você**: o cartão no app, o som, a notificação do seu sistema, um push para o seu celular, a notificação do app de desktop e as mensagens no [Telegram, Discord e Slack](/guide/devices#talk-to-your-agents-from-telegram-discord-slack-and-matrix). O chat que conduz uma sessão, quando você fala com ela por lá, ainda recebe o que a sessão pergunta (uma aprovação), porque isso é a própria conversa.
- **Uma notificação que um agente envia com a ferramenta notify_user** de uma sessão em **Nenhum**; em **Só quando precisar de mim** ela também fica de fora, pois não é uma falha nem uma pergunta.

Uma tarefa agendada pode iniciar as sessões dela em **Só quando precisar de mim**: o formulário da tarefa tem **Notificações das sessões da tarefa** (veja [Notificações de uma tarefa](/guide/tasks#notifications-from-a-task)). Avisos de outra máquina seguem as escolhas dessa máquina.

## Como o app avisa você

Quando uma sessão termina, falha ou precisa de você, o app avisa do modo que combina com o lugar onde você está:

```mermaid
flowchart TD
  A[Uma sessão termina, falha ou precisa de você] --> B{Você está olhando para essa sessão?}
  B -- sim --> C[Nenhum aviso]
  B -- não --> D{Onde está o app?}
  D -- à vista --> E[Um pequeno cartão desliza para dentro]
  D -- aberto em uma aba que você não está olhando --> F[Uma notificação do seu sistema]
  D -- fechado ou o celular no bolso --> G[Uma notificação push]
  D -- um app para computador --> H[A notificação do próprio computador]
```

- **O app está à vista**: um pequeno cartão desliza para dentro na parte de baixo da tela (no canto inferior direito em um computador).
  - Ele mostra o ícone do agente com um ponto colorido (verde quando terminou, âmbar quando precisa de você, vermelho quando falhou), o nome da sessão e o status com o início da resposta.
  - Clique nele para abrir a sessão, ou em ✕ para fechar.
  - Ele some depois de alguns segundos, mas fica enquanto o ponteiro estiver sobre ele. Um aviso mais novo sobre a mesma sessão toma o lugar do cartão mais antigo.
- **O app está aberto em uma aba que você não está olhando**: uma notificação do seu sistema, depois que você ativar **Notificar este dispositivo**.
- **O app está fechado**, ou o celular está no seu bolso: uma notificação push, depois que você ativar **Notificar este dispositivo** nesse dispositivo.
- **Um app para computador (Mac, Windows, Linux)**: a notificação do próprio computador (no Mac, na Central de Notificações), esteja a janela do app na frente, atrás de outras janelas ou fechada (o app fica na barra de menus, na área de notificação ou na bandeja do sistema), e também quando o app começou no login sem abrir a janela.
  - Clique nela para abrir essa sessão na janela do app. Uma mais nova sobre a mesma sessão toma o lugar da mais antiga.
  - Os pequenos cartões dentro da janela só aparecem quando o seu sistema não está mostrando as notificações do app.

### A contagem no ícone de um app para computador

Enquanto a janela está longe (fechada, oculta, minimizada ou atrás de outro app), o ícone do app também conta as sessões com avisos novos, cada uma uma vez:

- um número no ícone do Dock em um Mac;
- um número no botão da barra de tarefas no Windows (enquanto a janela está aberta: se fechada na área de notificação, não há botão na barra de tarefas);
- um número no iniciador em desktops Linux que mostram contagens (como o dock do Ubuntu e o KDE).

Ela aparece mesmo com Não Perturbe ou um Foco ativado, e some assim que você traz a janela para a frente. No Mac, aparece enquanto o Hydor puder colocar um selo no ícone: **Ajustes do Sistema → Notificações → Hydor → Selo no ícone do app** (ativado por padrão depois que você permite as notificações do Hydor).

### Quando você não recebe aviso

Você não recebe aviso sobre a sessão que está olhando agora. Uma sessão só terminou quando nada do que ela iniciou ainda está em execução: enquanto as tarefas em segundo plano dela (um comando como um servidor de desenvolvimento, um monitor), os subagentes ou os jobs que ela iniciou (com o comando `job`, ou uma execução de Experimentos) ainda estão trabalhando, o aviso espera e chega quando terminarem.

- Uma sessão que você adiou e que precisa de você volta do adiamento na mesma hora.
- No modo mãos livres, o app também diz em voz alta quando a sessão que ele acompanha termina ou precisa de você ([Documentos, imagens, vídeos e voz](/guide/documents-voice)).

## O que diz cada notificação

O título de uma notificação é o nome da sessão (abreviado quando é longo). O texto diz o que aconteceu:

- **Concluídas**, seguido do começo da última resposta do agente. Ela vem depois de uma vez que durou pelo menos dez segundos, então uma conversa rápida de ida e volta não gera aviso.
- Quando a sessão precisa de você, o que ela precisa:
  - para uma aprovação simples de sim ou não, o que o agente quer fazer, com a primeira linha (“Executar um comando: npm test”);
  - nos outros casos, “Precisa da sua aprovação” ou “Tem uma pergunta para você”;
  - para o navegador, o que ele precisa: “Precisa de você no navegador: …”, “Parou antes de pagar: …”, “Pede para abrir …” ou “A página pergunta: …”;
  - para uma sessão no VS Code ou em um terminal, “Esperando por você no VS Code”, enviada só se ela ainda estiver esperando um minuto depois (você provavelmente está bem ali);
  - para uma chamada retida na Caixa de saída, “Aguarda seu OK na Caixa de saída:”, a conta e a ferramenta, e para quem vai. Tocar nela abre a caixa de entrada.
- **Falhou**, seguido do erro.

### Avisos de um objetivo

Uma sessão que trabalha em um objetivo envia um aviso para cada coisa que precisa de você ou que a encerra, no lugar de um “Concluídas” após cada rodada ([Objetivos](/guide/goals)). Os avisos de “Concluídas” só ficam retidos enquanto o objetivo está em andamento, não enquanto ele espera por você.

- “As verificações do objetivo estão prontas para você”, quando o agente propôs as verificações e espera o seu **Início**, e “Uma verificação não pôde ser executada: …”, com qual e por quê, quando ao pressionar **Início** foi encontrada uma verificação que não pode ser executada.
- A pergunta do agente, quando ele pergunta qual caminho seguir; “O objetivo precisa de você: …”, quando ele está bloqueado por algo que só você pode dar; e “O objetivo precisa de você: “…” se cumpre?”, para uma verificação que só você pode confirmar.
- “O objetivo espera: A fila da sessão está pausada: pressione “Retomar” lá”, quando há mensagens esperando em uma fila em espera.
- “Objetivo parado no limite: …”, com o limite (“Executou suas 12 rodadas”, “Gastou US$ 10,00 de US$ 10,00”).
- “Objetivo alcançado: …”, com o objetivo.
- “O objetivo não foi definido: …”, quando uma sessão que você começou com **Objetivo** não pôde recebê-lo (um subagente do Hydor, modo Planejar, nenhuma mensagem para usar como objetivo).
- “Objetivo pausado: …” com o motivo. Estas situações pausam com um aviso:
  - a mensagem não pôde ser enviada;
  - os arquivos não puderam ser salvos (antes de medir, antes das verificações de uma rodada ou antes de recolocá-los: “…então a rodada 4 não foi desfeita. Pressione “Retomar” para verificá-la de novo.”);
  - recolocar os arquivos de uma rodada não terminou (“Recolocar os arquivos da rodada 4 não terminou, então os arquivos podem ter sido recolocados só em parte. Tudo o que estava na pasta está salvo: “Manter mesmo assim…” na rodada 4 traz isso de volta. “Retomar” continua a partir dos arquivos como estão.”);
  - uma rodada não pôde ser verificada porque a sessão continuou trabalhando na pasta enquanto as verificações eram executadas, três vezes seguidas (“A rodada 4 não pôde ser verificada: … Pressione “Retomar” para verificá-la de novo.”);
  - uma verificação que se cumpria não pode mais ser executada (““Os testes passam” não pôde ser executada: …”);
  - a verificação final não pôde ser executada (“Não foi possível falar com o revisor, então a verificação final não foi executada. Pressione “Retomar” para tentar de novo.”);
  - o agente parou no limite de uso do seu plano e o app não vai continuá-lo sozinho;
  - uma reinicialização do app interrompeu o turno do agente pela segunda vez;
  - o app reiniciou enquanto uma mensagem do ciclo estava sendo enviada e enviá-la de novo não resolveu (“A mensagem do ciclo não chegou ao agente…”).
- Uma pausa que você mesmo faz, uma depois de parar o agente (“Você parou o agente.”) e outra depois de um turno que falhou, aparecem na barra sem aviso.

### Outros avisos

Um [monitoramento da sua própria navegação](/guide/web#tell-me-when) diz em uma frase o que mudou na página, abaixo do título da página; pressioná-lo abre os seus monitoramentos.

A execução de uma tarefa agendada diz como foi, em uma linha escrita pelo agente. Uma execução sem novidades fica em silêncio, uma execução que falhou sempre avisa você, uma execução bloqueada aparece como “Bloqueada: …”, e uma tarefa pausada após falhas seguidas diz isso ([Tarefas agendadas](/guide/tasks)).

Os avisos das suas outras máquinas chegam por esta, então um só dispositivo recebe o aviso de todas: o texto da notificação começa com o nome da máquina, e o cartão no app diz “em” essa máquina.

## Ativar as notificações neste dispositivo

[Configurações → App → Notificações](/settings?s=notifications) tem, no grupo **Este dispositivo**, dois botões de alternância, definidos em cada dispositivo (cada navegador) para ele mesmo, e um teste.

![Configurações → App → Notificações: Notificar este dispositivo e Som, no grupo Este dispositivo](images/inbox-notifications.webp)

### Os dois botões e o teste

- [**Notificar este dispositivo**](/settings?s=notifications&find=Notify%20this%20device): uma notificação quando uma sessão termina, falha ou precisa da sua resposta, mesmo com o app fechado.
  - Ao ativá-lo, o navegador pede permissão para mostrar notificações. Cada dispositivo ativa por conta própria: o celular e o computador separadamente.
  - Em um app de desktop (Mac, Windows, Linux) ele fica sempre ativado: elas chegam como notificações do Mac, do Windows ou da sua área de trabalho enquanto o app está em execução, mesmo com a janela fechada.
  - No Mac, o macOS pergunta uma vez se o Hydor pode enviar notificações: permita e use **Ajustes do Sistema → Notificações → Hydor** para escolher como elas aparecem.
  - Quando o sistema não as está mostrando, a linha avisa, e enquanto isso elas aparecem dentro do app. O **(i)** dela diz onde permiti-las (no Windows, **Configurações → Sistema → Notificações**).
  - Ative o botão para permiti-las: os Ajustes do Sistema abrem nas notificações do Hydor (no Windows, Configurações → Sistema → Notificações) e, quando você voltar ao app, uma notificação de teste mostra que elas funcionam.
- [**Som**](/settings?s=notifications&find=Sound): um toque curto a cada aviso enquanto o app está aberto, ascendente quando uma sessão termina e descendente quando ela precisa de você ou falhou. Desativado no início; ao ativar, o toque soa uma vez. Em um app de desktop, o toque só soa com os avisos que o app mostra dentro da janela; as notificações do sistema têm seu próprio som.
- [**Enviar um teste**](/settings?s=notifications&find=Send%20a%20test) (a linha **Experimentar**, mostrada quando **Notificar este dispositivo** está ativado): envia uma notificação a todos os dispositivos que ativaram as notificações.
  - Ela diz “As notificações funcionam neste dispositivo.” e aparece quando o app não está à vista, então saia dele para vê-la.
  - Uma mensagem informa para quantos dispositivos ela foi enviada, ou “Nenhum dispositivo a recebeu.”
  - Em um app de desktop, **Experimentar** aparece desde o início: **Enviar um teste** mostra uma notificação neste computador na hora, mesmo com o app na frente. Se o sistema não a mostrar, uma mensagem diz “Não apareceu. Permita as notificações do Hydor nas configurações do sistema.”

### No celular

Para configurar no celular:

1. Abra o app no celular. Para isso, ele precisa ser servido por HTTPS: [Configurações → App → Usar no celular](/settings?s=phone) faz isso de forma privada com o Tailscale, e o QR code dele abre o app no celular nos passos abaixo ([Usar no celular com o Tailscale](/guide/devices#use-it-on-your-phone-with-tailscale)).
2. Em um iPhone ou iPad, primeiro adicione o app à Tela de Início (**Compartilhar** → **Adicionar à Tela de Início**) e abra-o por lá. Até então a configuração avisa isso e não pode ser ativada.
3. Abra **Configurações → App → Notificações** e ative **Notificar este dispositivo**. Permita as notificações quando o celular pedir.
4. Toque em **Enviar um teste** e saia do app para ver a notificação chegar.

Se a configuração disser que as notificações estão “Bloqueadas para este site nas configurações do navegador”, permita-as primeiro para o endereço do app nas configurações do navegador e depois ative. Se disser “Este navegador não pode receber notificações aqui”, o navegador não consegue recebê-las neste endereço, muitas vezes porque o app está aberto por HTTP simples em vez de HTTPS.

Se a chave voltar a ficar desativada um dia, o serviço de push do navegador descartou este dispositivo: ative-a de novo. Quando um celular está desligado ou offline, uma notificação espera por ele por até um dia. Uma notificação mais recente sobre a mesma sessão substitui uma mais antiga no dispositivo.

Para parar de recebê-las, desative **Notificar este dispositivo** nesse dispositivo.

## Aprovar ou recusar pela notificação

Quando uma sessão espera uma aprovação simples de sim ou não (um comando, uma alteração de arquivo ou uma ferramenta; não uma pergunta, um formulário ou um plano), a notificação traz dois botões com as palavras do próprio cartão, como **Permitir** e **Recusar**, nos lugares em que o navegador mostra botões nas notificações.

- A notificação de um ponto de controle de gastos traz **Continuar** e **Parar**; em um app de chat que você vinculou, ela mostra os quatro botões.
- Toque em um deles para responder sem abrir o app. Uma notificação discreta confirma, como “Permitir: Executar um comando”.
- Se a resposta não puder ser enviada (o navegador estava desconectado ou você já respondeu em outro lugar), a sessão abre para você responder lá.
- Toque na própria notificação para abrir a sessão, em uma janela do app que já esteja aberta, quando houver.
- As notificações de um app de desktop não têm botões: clique em uma para abrir a sessão e responda lá.
- Uma chamada retida na Caixa de saída também não tem botões, para que você leia antes o que sairia: toque na notificação e envie pela caixa de entrada.

As aprovações das suas outras máquinas podem ser respondidas do mesmo jeito: a resposta vai para essa máquina por esta.

## Pergunte a um agente

Os agentes podem ler o que está esperando por você e enviar uma notificação de teste. Eles não podem responder por você às aprovações de outras sessões. Algumas coisas para experimentar:

- “Quais perguntas e pedidos de aprovação estão pendentes no meu projeto Tese?”
- “Quais sessões estão me pedindo uma chave, e para quê?”
- “O que está esperando na minha Caixa de saída? Leia os e-mails para mim antes de eu enviar.”
- “Resuma o que cada sessão em espera precisa de mim, em uma linha cada.”
- “Envie uma notificação de teste para eu conferir se meu celular as recebe.”
- “Silencie esta sessão por uma hora, mas me avise quando ela precisar de mim.” ou “Desligue as notificações do meu projeto Tese até amanhã.”
- “Quais das minhas sessões e projetos estão com as notificações reduzidas?”
- “Ative as sugestões na minha Caixa de entrada e faça uma rodada agora.”
- “Que tipos de cartões de sugestão eu realmente uso? Desligue os que eu nunca uso.”
- “Alguma sessão está pausada em um ponto de controle de gastos?”

- "Confira o estado das notificações do Tauri sem pedir permissão e explique como posso enviar um teste por conta própria."

Um iPad no modo de site para computador recebe as mesmas instruções para instalar na Tela de Início. O app instalado é reconhecido pelo modo de exibição independente ou pelo indicador da Tela de Início do Safari.

- Por que meu iPad precisa do app da Tela de Início para receber notificações?
