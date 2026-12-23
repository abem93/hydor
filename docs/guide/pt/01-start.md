# Primeiros passos

Este tópico apresenta o Hydor: o que ele é, o que há na tela, como começar sua primeira sessão, como encontrar qualquer coisa com a caixa de pesquisa e como usar o app no celular. No final, reúne todos os atalhos de teclado em uma tabela.

![A janela inteira: a barra de ícones com as ferramentas à esquerda, a barra lateral com suas sessões ao lado dela e a página inicial, onde você diz o que quer que seja feito](images/start.webp)

## O que é o Hydor

O Hydor executa agentes de IA no seu próprio computador, e você os usa de qualquer navegador, na sua mesa ou no celular. Um agente é um programa que trabalha em uma tarefa para você: lê e escreve arquivos, executa comandos, pesquisa na web e conta o que fez.

Você pode usar:

- **Claude Code** e **Codex**, com suas próprias assinaturas.
- **Custom**, o agente do próprio app, que funciona com qualquer modelo, inclusive modelos abertos no seu próprio computador.
- Outros agentes, como Gemini CLI ou OpenCode.

Cada conversa com um agente é uma **sessão**. As sessões continuam em execução quando você fecha a página, então você pode começar uma na sua mesa e responder a ela pelo celular. Muita gente usa para programar, mas ele ajuda em qualquer coisa: pesquisa, redação, documentos, planejamento e tarefas do dia a dia.

## Conheça a tela

No computador, **Sessões** e [**Arquivos**](/files) ficam no alto da barra de ícones à esquerda.

Com uma conta de administrador, você tem dois atalhos.

- Clique no logotipo do Hydor acima de **Sessões** para iniciar uma nova sessão.
- A lupa à direita da barra de ferramentas de cada página (**Buscar no Hydor**) abre a mesma caixa de pesquisa que Ctrl+K (⌘K no Mac).

Para ver as próximas execuções, abra **Agentes** → [**Agendamentos**](/agents/schedules). Para mudar o tema, escolha **Alternar entre claro e escuro** na caixa de pesquisa.

O restante da tela se divide em três partes.

- A **barra de ícones**, uma faixa estreita de ferramentas na extrema esquerda.
- Em algumas páginas, uma **coluna de navegação** ao lado da barra de ícones, como a **barra lateral** com suas sessões ou a coluna **Locais** em **Arquivos**.
- A página em que você está (a página inicial, uma sessão, Configurações…).

No computador, a barra de ícones está sempre presente. No celular não há barra de ícones: a barra lateral é uma gaveta que desliza para dentro e também guarda as ferramentas (veja [Use o app no celular](#use-the-app-on-a-phone)).

No computador, arraste a borda direita de qualquer coluna de navegação à esquerda para ajustar a largura. Para usar o teclado, pressione Tab até que a borda receba o foco e depois pressione ← ou →.

No computador, uma linha destacada indica a seleção atual em cada barra lateral. Todas as colunas de navegação à esquerda usam a última largura que você definiu neste navegador (de 180 a 560 pixels). Se faltar espaço, a coluna fica temporariamente mais estreita. Quando você amplia a janela, a coluna volta à largura escolhida assim que há espaço suficiente.

### A barra de ícones

A barra de ícones é uma coluna de ícones; aponte para um deles, ou vá até ele com Tab, e uma dica ao lado mostra o nome e, quando houver, o atalho. O ícone da página em que você está fica aceso, com uma barra na cor de destaque na borda da tela ao lado dele.

![A barra de ícones na borda esquerda, com a dica do bloco Jobs e os números em Jobs e Caixa de entrada](images/start-rail.webp)

**Sessões** e **Arquivos** ficam sempre no alto da barra de ícones, logo abaixo do logotipo do Hydor para administradores.

- **Sessões**: mostra suas sessões na barra lateral.
  - Enquanto você está na página inicial ou em uma sessão, oculta ou mostra a barra lateral (o mesmo que Ctrl+B).
  - Em qualquer outra página, mostra a barra lateral e leva você de volta à sessão que você abriu por último nesta janela, ou à página inicial quando não havia nenhuma.
  - Enquanto a barra lateral está oculta, um pequeno ponto neste bloco indica que algo aconteceu em outra máquina (veja [Alterne entre máquinas](/guide/devices#switch-between-machines)).
- **Arquivos** fica logo abaixo de **Sessões**. A página abre onde você parou.

Você pode mudar a ordem das seções abaixo desses dois ícones. **Navegador** só aparece no app para computador.

- **Navegador**: um navegador próprio, só no app de desktop, com abas, abas privadas, uma barra de endereço inteligente, tradução de páginas, modo de leitura, favoritos, histórico, um bloqueador de anúncios e extensões do Chrome, a partir do qual você pode passar uma página a um agente. Veja [Seu próprio navegador](/guide/web#your-own-browser).
- **Projetos**: cada projeto como um cartão, com o que ele contém e quando esteve em atividade pela última vez; um clique no cartão abre os detalhes do projeto. Veja [Encontre todos os seus projetos](/guide/projects#find-all-your-projects).
  - No celular, **Arquivos** fica logo depois de **Projetos** na gaveta por padrão. Veja [Abrir a página Arquivos](/guide/files-git#open-the-files-page).
- **Agentes**: seus agentes, cada um com o que faz, onde e quando trabalha, com o que pensa e a quem pergunta, além dos que vêm com o app. Veja [Agentes](/guide/agents).
- **Apps**: tarefas que você executa repetidamente: preencha um formulário e um agente faz o trabalho. Veja [Apps](/guide/apps).
- **Git**: seus repositórios, suas alterações, branches e histórico, com um breve tour na primeira vez que você o abre. Veja [Veja seus repositórios na página Git](/guide/files-git#see-your-repositories-on-the-git-page).
- **Experimentos**: trabalhos de treinamento e avaliação que esperam uma GPU livre, são executados por conta própria e ficam guardados como registros, com um breve tour na primeira vez que você os abre. Veja [Experimentos](/guide/experiments).
- **Jobs**: o trabalho longo que suas sessões executam em segundo plano, com quanto tempo falta e o que espera o quê. Um número nele indica quantos jobs estão em execução. Veja [Jobs](/guide/jobs).

Logo abaixo deles, sempre neste lugar:

- **Caixa de entrada**: tudo o que espera por você, como aprovações, perguntas e formulários, de todas as sessões, tarefas agendadas e máquinas. Um número no canto indica quantas coisas esperam por você agora. Veja [Caixa de entrada e notificações](/guide/inbox).

Depois, após um espaço, as ferramentas:

- **Uso** mostra a estimativa de custos com base nos preços da API, quanto você já usou de cada plano e quando os limites são renovados. Também inclui as abas **Atividade** e **Arena**. Veja [Uso, limites e custos](/guide/usage).
  - Uma barra fina sob o ícone mostra quanto resta nas suas assinaturas pagas, ou nas gratuitas quando você não tem nenhuma paga, e fica vermelha quando não resta nada.
- **Sistema**: este computador, com uma aba para cada uma de suas ferramentas. Veja [Arquivos, Git, Terminal e Prévia](/guide/files-git).
  - **Visão geral**: como ele está e o que suas ferramentas guardam agora.
  - **Terminal** abre uma aba para cada shell. Os shells continuam em execução quando você sai da página.
  - **Prévia**: o servidor de desenvolvimento de um app web em execução aqui; só nas páginas desta própria máquina.
  - **Monitor**: processadores, placas de vídeo, memória, discos e os programas mais ocupados, ao vivo.
- **Configurações**: tudo o que o app permite ajustar. Um ponto nele indica que há uma versão mais nova. Veja [Todas as configurações](/guide/settings).
- **Ajuda**: abre este guia, onde você também pode perguntar a um agente sobre o app. O tour de boas-vindas também começa a partir daí.

### Mude a ordem da barra de ícones

Por padrão, as seções aparecem na ordem Navegador, Projetos, Agentes, Apps, Git, Experimentos, Jobs e depois Caixa de entrada. Abaixo delas ficam as ferramentas Uso, Sistema, Configurações e Ajuda, nessa ordem. Você pode mudar essa ordem.

- Arraste um bloco para outro lugar dentro do seu próprio grupo (as seções, ou as ferramentas na parte de baixo). A caixa de entrada fica logo abaixo das seções.
- Depois de movê-los, clique com o botão direito em um bloco e escolha **Voltar à ordem padrão** para colocar todos de volta.
- Quando uma nova versão adiciona um bloco, ele ocupa a posição habitual na ordem que você definiu, em vez de ir para o fim da lista. Por exemplo, Jobs fica logo depois de Experimentos.
- A ordem que você escolhe vale para todos os dispositivos, seja qual for a máquina que você estiver usando. No celular, você também pode mover **Arquivos** e **Pesquisa** na gaveta.

Em uma janela baixa demais para todos os blocos, a barra de ícones rola.

### Quais páginas têm uma coluna

No computador, **Ctrl+B** (⌘B no Mac) mostra ou oculta as seguintes colunas. A barra de ícones continua visível.

- A barra lateral com suas sessões aparece só na página inicial, em uma sessão e na revisão dela.
- **Apps**, **Agentes**, **Ajuda** e **Configurações** têm uma coluna com sua própria lista e o botão **Ocultar barra lateral**. Os administradores veem o nome da página no alto da coluna.
- A página **Navegador** mostra suas abas em uma coluna própria.
- Em uma janela larga, **Agentes** → **Agendamentos** tem uma coluna com o calendário e os filtros.

Em uma janela larga, a coluna **Locais** em **Arquivos** e as colunas de navegação de **Projetos**, **Caixa de entrada**, **Git**, **Experimentos** e **Jobs** usam a mesma largura salva. Essas colunas continuam visíveis quando você pressiona **Ctrl+B**. Para ocultar ou mostrar **Locais**, use o botão da barra lateral em **Arquivos**.

Páginas como **Uso** e **Sistema** ocupam toda a largura.

Uma coluna que contém mais do que cabe mostra sua barra de rolagem, e o pé dela esmaece enquanto há mais conteúdo abaixo.

Enquanto a página se reconecta, um ícone de Wi-Fi riscado aparece no alto da coluna. Se nenhuma coluna estiver visível, ele aparece no alto da barra de ícones.

### A barra lateral

A barra lateral é a coluna ao lado da barra de ícones. Ela guarda suas sessões, em grupos, abaixo de **Nova sessão**.

![A barra lateral ao lado da barra de ícones: Nova sessão, os grupos Ativas, Fixados, Pastas e Projetos, e as sessões do dia](images/start-sidebar.webp)

De cima para baixo, ela tem:

- **Sessões** para administradores ou o logotipo **HYDΩR** para as demais contas. Ao lado ficam **Filtrar e agrupar sessões** e **Ocultar barra lateral** (Ctrl+B).
  - Enquanto a barra lateral está oculta, o botão no canto superior esquerdo da página a mostra de novo, e a barra de ícones continua lá.
  - No celular, a gaveta tem aqui, em vez disso, o logo, a caixa de entrada, o botão de filtro e **Fechar menu**.
- Um seletor de máquinas, só depois que você adicionar outras máquinas em [Configurações → Máquinas](/settings?s=machines).
  - Ele indica a máquina que você está vendo e diz o que aconteceu nas outras: um número em uma pílula na cor de destaque para sessões de lá que terminaram desde a última vez que você olhou, e um ponto laranja quando sessões de lá precisam de você.
  - Veja [Celulares, outras máquinas e compartilhamento](/guide/devices).
- **Nova sessão**, que abre a [página inicial](#the-start-page).
- A lista de sessões (veja [A lista de sessões](#the-session-list)).

Para encontrar uma sessão, pressione Ctrl+K (⌘K no Mac) ou, no celular, toque em **Pesquisa** na gaveta. A caixa de pesquisa encontra sessões por:

- o título e a pasta delas;
- o agente com o qual foram iniciadas (digite Tutor para encontrar as sessões iniciadas como Tutor; Geral fica de fora);
- as palavras ditas nelas, inclusive em sessões arquivadas, marcadas como **Arquivada** e listadas depois das outras.

Veja [Pesquise tudo com Ctrl+K](#search-everything-with-ctrlk).

### Filtrar e agrupar sessões

O botão de filtro no cabeçalho (**Filtrar e agrupar sessões**) restringe a lista. No celular, o menu dele abre como uma folha a partir da parte de baixo da tela.

![O menu de filtro: chips para Agente, Executa em e Projeto, cada um com quantas sessões mostraria, e a chave Agrupar por pasta ou projeto](images/start-filter.webp)

As seções dele são fileiras de chips:

- **Agente**: **Todos**, depois os agentes com os quais suas sessões foram iniciadas, os mais usados primeiro. Aparece quando alguma sessão já foi iniciada como um agente.
- **Executa em**: **Todos**, depois cada programa em que suas sessões são executadas: Claude Code, Codex, Custom, Antigravity CLI, Grok Build ou outro agente que você adicionou.
- **Projeto**: **Todos**, depois seus projetos que têm sessões, os mais ocupados primeiro. Aparece quando você tem projetos.

Como os chips funcionam:

- Cada chip diz quantas das sessões da lista ele mostraria junto com suas outras escolhas, e um que não mostraria nenhuma fica acinzentado.
- Uma seção com mais de dez opções mostra nove e **+N mais** para o restante.
- Uma escolha vale na hora e o menu continua aberto, então os filtros funcionam juntos, como as sessões de um agente no Antigravity CLI em um projeto.
- Enquanto um filtro está ativo, a linha de cima do menu diz quantas sessões correspondem (“12 sessões correspondem”), com **Limpar tudo**. No celular, o botão na parte de baixo (**Mostrar 12 sessões**) o fecha.

Abaixo dos chips:

- A chave **Agrupar por pasta ou projeto** liga ou desliga os grupos para seus projetos e pastas (veja [A lista de sessões](#the-session-list)).
- **Novo projeto…** cria um projeto, e **Nova pasta…** (exibida enquanto a lista está agrupada) cria uma pasta para sessões (veja [Organize sessões em pastas](#sort-sessions-into-folders)).

Enquanto um filtro está ativo:

- O botão assume a cor de destaque, e um chip para cada filtro ativo aparece abaixo de **Nova sessão**, com seu ícone e nome: o × dele mostra de novo todas as sessões para esse filtro.
- Uma lista filtrada sem nada nela diz “Nenhuma sessão corresponde ao filtro.” e oferece **Mostrar todas as sessões**.

Veja [Encontre as sessões de um agente](/guide/agents#find-an-agents-sessions) e [Projetos e conhecimento](/guide/projects).

### A lista de sessões

Abaixo de **Nova sessão** está cada sessão, em grupos:

- **Fixados**: as sessões que você fixou, na ordem em que você as arrasta.
  - Arraste uma sessão dos grupos abaixo para cá para fixá-la. As linhas em **Fixados** também podem ser arrastadas para uma pasta do projeto delas ou para o título de outro projeto, e continuam fixadas.
- **Ativas**: todas as sessões com atividade nos últimos cinco minutos, aqui ou no VS Code ou em um terminal, inclusive as que já terminaram. Veja [O que permanece em Ativas](#what-stays-in-active).
  - Clique no título para recolhê-lo; enquanto ele está recolhido, ao arrastar uma sessão aparece uma caixa **Solte aqui para fixar** abaixo do título para soltá-la.
- **Pastas**: as pastas que você mesmo criou para sessões que não estão em nenhum projeto, se você criou alguma (veja [Organize sessões em pastas](#sort-sessions-into-folders)). Fica acima de **Projetos**.
- **Projetos**: um grupo para cada um dos seus projetos que tem sessões, e para cada pasta sua em que duas ou mais sessões trabalham, sob o nome dela.
  - O usado por último vem primeiro, até você colocá-los em uma ordem própria: arraste um grupo pelo título para outro lugar entre eles (no celular, segure o título por um instante antes).
  - Essa ordem é a mesma em todos os dispositivos, e um grupo que você nunca moveu (um projeto criado depois) vem primeiro.
  - Cada um mostra suas cinco sessões mais recentes; **Mostrar mais 12** (ou quantas houver) lista o restante, e **Mostrar menos** volta.
  - As pastas do próprio projeto (veja [Organize sessões em pastas](#sort-sessions-into-folders)) vêm primeiro sob o título dele.
- **Hoje**, **Ontem**, **Esta semana**, depois nomes de meses e anos: o restante, de acordo com a última atividade.
- **Adiadas**: no fim, até chegar a hora delas.

![A barra lateral com uma pasta sua e um projeto abertos: as sessões deles ficam ao longo de uma linha fina sob o título](images/start-list.webp)

Quando uma sessão deixa de estar em atividade, é para cá que ela vai:

```mermaid
flowchart TD
  A[Uma sessão] --> B{Adiada?}
  B -- Sim --> C[Adiadas, até chegar a hora]
  B -- Não --> D{Fixada?}
  D -- Sim --> E[Fixados]
  D -- Não --> F{Em uma das suas pastas fora de qualquer projeto?}
  F -- Sim --> G[Pastas]
  F -- Não --> H{Em um projeto, ou em uma pasta em que duas ou mais sessões trabalham?}
  H -- Sim --> I[Projetos, nesse grupo]
  H -- Não --> J[Hoje, Ontem, Esta semana, depois meses]
```

Enquanto uma sessão está ativa, ela também aparece em **Ativas**.

### O que fica em Ativas

- As sessões ficam em **Ativas** por cinco minutos após a última atividade. Depois de cinco minutos sem atividade, elas voltam ao grupo de costume, mesmo que o agente ainda esteja aberto.
- As sessões paradas por um limite de uso ficam aqui enquanto estiverem agendadas para retomar automaticamente; cancelar essa retomada restaura a regra dos cinco minutos.
- As sessões cujos agentes em segundo plano, comandos ou monitores ainda estão em execução também ficam aqui, por mais quietas que estejam, até que eles terminem.

Como uma sessão ativa aparece em outros lugares:

- Uma sessão que está em um projeto, em uma pasta que você criou ou no grupo de uma pasta em **Projetos** aparece lá também enquanto está ativa, além de aparecer aqui: são duas linhas para a mesma sessão, e as duas a abrem e mostram como ela está. Quando ela deixa de estar ativa, só a linha daqui some.
- Uma sessão fixada aparece também em **Fixados** enquanto está ativa, em vez de aparecer em seu projeto ou pasta.
- Uma sessão sem projeto e sem pasta aparece só aqui (ela não é colocada também em **Hoje** e nos grupos semelhantes).
- Uma sessão adiada aparece só em **Adiadas**.

As linhas mantêm seus lugares enquanto estão na lista. Arraste uma para movê-la, ou até uma pasta do projeto dela ou o título de outro projeto para colocá-la lá (veja [Mover uma sessão para outro projeto](#move-a-session-to-another-project)); ela continua também em **Ativas**.

### Quais pastas ganham um grupo

Somente as pastas que você escolheu ganham um grupo.

- A pasta pessoal, a pasta padrão, as pastas de novas tarefas, as pastas em que os apps são executados e as pastas temporárias não ganham nenhum, então as sessões delas são organizadas por dia.
- Uma sessão em um worktree entra no grupo da pasta a partir da qual o worktree foi criado.
- Qualquer sessão que trabalhe na pasta de um projeto, ou em uma pasta dentro dela, entra no grupo do projeto, não importa onde tenha sido iniciada: no Hydor, no Claude Code ou no Codex.
- Uma pasta de um projeto do Codex aparece com o nome do projeto.
- As pastas que o app do Codex cria para os seus projetos do ChatGPT são identificadas apenas por um id, então, a menos que o Codex conheça o nome do projeto, elas também não ganham grupo, e suas sessões mostram **Projeto do ChatGPT** como pasta. Dê um nome a uma delas com **Renomear pasta** no menu de uma de suas sessões, e ela ganha um grupo com esse nome.
- Duas pastas com o mesmo nome aparecem com tantas das pastas acima delas quantas forem necessárias para distingui-las (“client/app”, “server/app”).

### Recolher um grupo e usar o menu dele

Em **Pastas** e **Projetos**, a lista é uma árvore: cada título tem sua seta no início (clique nela para recolher), as sessões de um projeto ou de uma pasta ficam recuadas sob o título, ao longo de uma linha fina, e um título recolhido mostra quantas sessões ele contém na extremidade direita.

- Os títulos **Ativas**, **Fixados**, **Pastas** e **Projetos** podem ser recolhidos: clique em um para ocultar tudo o que está sob ele, e clique de novo para mostrar. Quando recolhidos, **Ativas** e **Fixados** mostram quantas sessões contêm, e um ponto quando alguma delas terminou desde a última vez que você olhou.
- A sessão que você abriu continua à vista sob o título dela, mesmo quando a seção está recolhida.
- Eles ficam como você os deixou neste computador, exceto o recolhimento de cada projeto ou pasta dentro de **Projetos**.
- O **+** no fim do título **Projetos** está sempre à vista: **Novo projeto…**, **Novo grupo de projetos…** (veja [Criar um projeto](/guide/projects#make-a-project)) e **Nova pasta…**.

Dentro de **Projetos** e **Pastas**:

- Clique no título de uma pasta para recolhê-la em uma linha, com quantas sessões ela contém e um ponto quando alguma terminou desde a última vez que você olhou; clique de novo para abri-la.
- O título de um projeto funciona de outro jeito: clique no nome dele para abrir seus detalhes em uma janela (veja [Abrir os detalhes de um projeto](/guide/projects#open-a-projects-details)), e use a seta antes do nome para recolher suas sessões.
- Cada grupo começa recolhido, como seu título com quantas sessões ele contém; abra os que quiser e eles ficam como você os deixou. A sessão aberta continua à vista em seu grupo, recolhido ou não. O modo como você recolhe os grupos é mantido neste navegador.

Os botões no fim de um título (no computador, sobre o fim do título quando você aponta para ele; em uma tela sensível ao toque, sempre visíveis) são:

- A caneta, que começa uma nova sessão naquela pasta ou projeto.
- O **⋯**, que abre o menu dele (um clique com o botão direito no título também o abre):
  - para um projeto: **Detalhes do projeto**, **Renomear** e **Nova pasta**;
  - para uma pasta no seu computador: **Renomear**, **Usar o nome da própria pasta** (depois de renomeá-la), **Transformar em projeto** e **Abrir em Arquivos**.

Para renomear:

- Uma pasta: clique duas vezes no nome, digite o novo e pressione Enter (Esc deixa como estava). Apague o nome para devolver à pasta o nome dela.
- Um projeto: **⋯** → **Renomear** (ou clique com o botão direito no título dele).
- O novo nome de um projeto é o nome dele em todo lugar; o novo nome de uma pasta é como o app a chama, na barra lateral, sob cada sessão e nos menus de pastas, em todos os dispositivos (a pasta em si mantém o nome no disco).

### Sessões do Claude Code e do Codex fora do Hydor

As sessões que você teve no Claude Code ou no Codex fora do Hydor (no VS Code, em um terminal, no app de desktop do Claude ou no app do Codex) também são listadas. Execuções avulsas de `claude -p` e `codex exec`, como traduções rápidas ou verificações, ficam fora da lista.

- As pastas em que você trabalha com eles viram projetos por conta própria (veja [Projetos encontrados no Claude Code e no Codex](/guide/projects#projects-found-in-claude-code-and-codex)), então o grupo delas é o do projeto, com a marca do Claude Code ou do Codex depois do nome (ou as duas).
- Uma pasta cujas sessões vieram de fora, mas que não é um projeto (ela tem uma sessão de fora, ou o Hydor a deixou de fora), mantém seu grupo de pasta, como qualquer outra pasta.
- Uma pasta cuja primeira sessão foi iniciada fora do Hydor mostra de onde vieram suas sessões: a marca do Claude Code ou do Codex depois do nome, ou as duas quando ela tem sessões de cada um.
- Aponte para o nome, ou abra o **⋯** do título, para ver os apps em que elas foram iniciadas, como **From Codex: VS Code, Terminal**, com o nome da conta quando estiverem em uma que você adicionou em [Configurações → Agentes → Contas](/settings?s=accounts&find=Accounts).
- A marca permanece quando você continua trabalhando ali a partir do Hydor: ela diz onde o trabalho da pasta começou.

### Agrupar por dia

Para listar as sessões apenas por dia, como antes, desmarque **Agrupar por pasta ou projeto** no menu do botão de filtro, ou procure **Agrupar sessões por pasta ou projeto** na caixa de busca; ele volta da mesma forma. Enquanto a lista mostra um projeto, as sessões dele são organizadas por dia.

As sessões arquivadas não são listadas, mas a caixa de busca (Ctrl+K) ainda as encontra, marcadas como **Arquivada**. “Nenhuma sessão ainda.” aparece antes da sua primeira.

### O que uma linha mostra

Cada linha mostra o ícone do agente com um ponto de status, o título da sessão e uma segunda linha.

- Enquanto o agente está em execução, a segunda linha diz o que ele está fazendo: um pequeno ícone, o tipo de trabalho em negrito, algumas palavras do próprio agente sobre isso e há quanto tempo o turno está em execução: “Testando · 2m 10s · npm run check”, “Editando · 40 s · 3 arquivos”, “Buscando na web · 12 s · bm25 variants”. Depois de turnos anteriores, acrescenta há quanto tempo a sessão trabalhou no total, “Testando · 2m 10s (47m) · npm run check”.
  - Os tipos são **Pensando**, **Escrevendo**, **Lendo**, **Pesquisando no código**, **Editando**, **Executando**, **Testando**, **Verificando** (verificações de tipos e linters), **Compilando**, **Instalando**, **Publicando** (um push, um deploy, uma reinicialização, um lançamento), **Buscando na web**, **Lendo páginas**, **Lendo artigos**, **Usando o navegador**, **Delegando** (um subagente) e **Aguardando**; uma ferramenta de outro app conectado aparece como “Usando · generate image”. O Hydor descobre o tipo a partir da etapa que está em execução agora, então não custa nada e nunca fica desatualizado. Um tipo permanece visível por um instante antes que o próximo o substitua, para que a linha não pisque, e edições em vários arquivos próximas umas das outras aparecem como uma só (“Editando · 3 arquivos”).
  - As palavras depois do tipo são do próprio agente: a descrição que ele deu de um comando, se houver, senão o próprio comando, o arquivo, a busca ou o site da página. Em uma [sessão confidencial](/guide/sessions#keep-a-session-confidential), a linha mostra só o tipo.
  - Execuções de Experimentos e jobs que ele iniciou aparecem depois do tempo (“· 2 execuções”, “· 1 job”), e o mesmo vale para seus subagentes (“· 2 subagentes”).
  - Aponte para a linha para ver a etapa do plano em que ele está (“Passo 3 de 5 · Wire the sidebar”) e tudo o que ele faz, sem abreviação.
- Quando a sessão espera por você, a linha diz o quê: “Precisa de você · aprovar git push origin main”, “Precisa de você · resposta: Squash the 4 commits…?”, “Precisa de você · entrar em github.com”, “Precisa de você · preencher Server details”, “Precisa de você · verificação de gastos”, “Precisa de você · aprovar o plano” ou “Precisa de você · pergunta da memória”.
- Quando um comando pode estar travado, a linha fica âmbar e seu ponto também fica âmbar, mas continua pulsando, pois a sessão ainda está trabalhando, não esperando por você: “Sem saída há 7 min · npm run build” (um comando que mostra a saída conforme avança e ficou em silêncio por cinco minutos; nunca um comando que apenas espera, como `waitfor`, `job wait` ou `sleep`) ou “Falhando de novo · npm test · 3ª tentativa” (o mesmo comando falhou três vezes seguidas neste turno). A conversa então mostra um pequeno [aviso](/guide/sessions#when-a-turn-may-be-stuck).
- Entre turnos, quando só restam execuções ou jobs, a linha diz o que está sendo aguardado: “Aguardando 3 execuções · nDCG@10 0.412 ↑ · faltam 38 min” ou “Aguardando 1 job · etapa 1200/5000 · faltam 6 min”, com uma barra fina embaixo mostrando o progresso do último deles. O número de uma execução é a métrica da avaliação quando seu experimento indica uma, senão uma métrica semelhante à de validação, senão a perda (loss); a seta indica se subiu ou desceu desde a última leitura.
- Caso contrário, mostra “Pronto”, “Trabalhando · 1 em segundo plano” (um comando ou subagente ainda em execução) ou “Abrir em VS Code”.
- Caso contrário, ela mostra a pasta (“Pasta pessoal” para a sua), há quanto tempo a sessão esteve ativa e quantas linhas foram adicionadas e removidas.
- Uma sessão iniciada com um agente diferente do usual (o agente próprio do projeto, para uma sessão em um projeto que tenha um, e Geral para todas as outras sessões) começa a segunda linha com o ícone e o nome desse agente: “Planejador · web-agent · 5d” quando está parada, “Pesquisador · Trabalhando · 2m 10s” enquanto trabalha.
  - O agente usual, as sessões iniciadas fora do Hydor e um agente que você já excluiu não são nomeados, então a maioria das linhas fica como antes.
  - Em um projeto cujo agente próprio é o Programador, as sessões do Programador não são nomeadas, mas uma sessão do Pesquisador é, e uma do Geral também.
- Em **Projetos**, onde o grupo já nomeia a pasta, uma linha ocupa uma só linha: o título e depois há quanto tempo a sessão esteve ativa (após o branch de um worktree).
  - Enquanto o agente trabalha, precisa de você ou está parando, o que ele está fazendo vai em uma segunda linha sob o título, como em todo lugar.
  - Uma sessão iniciada com um agente diferente do usual também mantém ali uma segunda linha, que o nomeia (“Planejador · 5d”).

Pequenas marcas podem vir depois do título:

- um ponto na cor de destaque: terminou desde a última vez que você olhou; ao abri-la, ela é marcada como lida em todos os dispositivos. A segunda linha diz “Concluído” e o que o último turno deixou, cada parte somente quando é conhecida: o resultado das verificações e em que pé estão as alterações no git, ou os arquivos alterados quando um desses não é conhecido (“Concluído · verificações aprovadas · sem commit”, “Concluído · verificações não executadas de novo · 2 commits · não enviados”, “Concluído · 3 arquivos · verificações aprovadas”, “2 testes com falha” na cor de aviso). Quando não há nada a informar, diz “Concluído · há 5m”, e, havendo partes, o tempo decorrido aparece ao passar o mouse;
- um selo de pull request com o estado dele;
- um alvo: a sessão tem um objetivo;
- um alfinete: ela está fixada (no grupo **Fixados**, que já diz isso, ele não aparece).

Enquanto o Custom trabalha ou inicia, o indicador de trabalho dele usa a animação de carregamento do Hydor (um fluxo de água brilhante correndo pelo seu Ω) em vez de um ícone de agente girando. As marcas de carregamento ficam centralizadas na vertical ao lado do texto.

### O que significa o ponto de status

O ponto de status diz como uma sessão está:

| Ponto | O que significa |
| --- | --- |
| Azul, pulsando | Trabalhando: um turno está em execução, ou tarefas ou jobs em segundo plano que ele iniciou estão |
| Âmbar | Precisa de você: uma aprovação, uma pergunta ou um formulário está esperando |
| Âmbar, pulsando | Em andamento, mas um comando pode estar travado (ficou em silêncio ou continua falhando) |
| Verde | Pronta: o agente está em execução e espera sua próxima mensagem |
| Cinza | Aberta no VS Code ou em um terminal, e parada lá |
| Sem ponto | Parada: o agente não está em execução; sua próxima mensagem o inicia de novo |

```mermaid
flowchart LR
  A[Você envia uma mensagem] --> B[Trabalhando]
  B -- uma aprovação, pergunta ou formulário --> C[Precisa de você]
  C -- você responde --> B
  B -- o turno termina --> D[Pronta]
  D -- você envia uma mensagem --> B
  D -- o agente para --> E[Parada]
  E -- sua próxima mensagem --> B
```

A aba do navegador mostra quantas sessões esperam por você, como em “(2) Hydor”.

### Subagentes na lista

Subagentes são as sessões que um agente iniciou para partes do trabalho dele (subagentes do Hydor) e as que o programa dele executou dentro da sessão (os próprios do Claude Code e do Codex).

- Eles ficam recolhidos sob a sessão enquanto estão trabalhando ou esperando por você, com uma linha como “3 subagentes · 1 precisa de você”; clique nela para vê-los.
- Quando um termina, ele sai da barra lateral, a menos que você o tenha aberto: ele continua no cartão de subagentes na conversa e na linha acima da caixa de mensagem. Veja [Subagentes](/guide/sessions#subagents).
- Arquivar, excluir ou mover uma sessão para outro projeto leva junto as sessões de subagentes do Hydor dela (veja [Renomear, fixar, adiar, encerrar, arquivar ou excluir](/guide/sessions#rename-pin-snooze-settle-archive-or-delete)).

### O menu de uma sessão

Cada sessão tem um menu na lista: aponte para a linha dela e clique em **⋯** no fim, ou clique com o botão direito na linha (no celular, toque no **⋯** dela). Ele contém:

- **Selecionar** (veja [Selecionar várias sessões](#select-several-sessions)), **Renomear** e **Renomear pasta** (para uma sessão que não está em um projeto).
- **Fixar** (ou **Desafixar**).
- **Mover para pasta** (veja [Organizar sessões em pastas](#sort-sessions-into-folders)) e **Mover para o projeto** (depois que você tiver projetos; veja [Mover uma sessão para outro projeto](#move-a-session-to-another-project)).
- **Adiar**, **Encerrar**, **Arquivar** e **Excluir**.

**Excluir** pergunta antes e diz quantas sessões de subagentes da sessão são excluídas junto com ela (“As 3 sessões de subagentes dela são excluídas junto.”). Clique duas vezes em um título, ou pressione F2 em uma linha selecionada, para renomear. Tudo isso é explicado em [Renomear, fixar, adiar, encerrar, arquivar ou excluir](/guide/sessions#rename-pin-snooze-settle-archive-or-delete).

### Mover uma sessão para outro projeto

Uma sessão pertence ao projeto em que trabalha, mas você pode colocá-la em outro sem mudar onde ela trabalha.

1. Abra o menu dela (**⋯** ou clique com o botão direito) → **Mover para o projeto**.
2. Escolha o projeto: seus projetos são listados com o da própria sessão marcado (uma caixa de busca aparece a partir de oito), e **Nenhum projeto** a tira do projeto. Uma linha abaixo diz “Ela continua trabalhando na pasta dela: só o projeto muda.”

Ou arraste a linha até o título de um projeto na lista; o título fica destacado quando a linha passa sobre ele (no celular, segure a linha por um instante para pegá-la primeiro).

Só o projeto muda:

- A partir da próxima mensagem, a sessão recebe as diretrizes, a memória e os documentos do novo projeto, e continua trabalhando na pasta em que estava.
- Ela sai da pasta da barra lateral em que estava (uma pasta pertence ao projeto dela), e as sessões de subagentes do Hydor dela se movem junto.
- Uma mensagem diz para onde ela foi, com **Desfazer**.

Veja [Projetos e conhecimento](/guide/projects#move-a-session-to-another-project).

### Selecionar várias sessões

Para fazer uma mesma coisa com muitas sessões de uma vez, selecione-as primeiro:

- **Ctrl+clique** (⌘+clique no Mac) em uma linha a seleciona sem abri-la; clique nela de novo com Ctrl ou ⌘ para desmarcá-la.
- **Shift+clique** seleciona todas as linhas da última que você escolheu (ou da sessão aberta) até aquela; **Ctrl+Shift+clique** (⌘+Shift+clique) adiciona esse intervalo ao que já está selecionado.
- Passe o mouse sobre o ícone de uma linha e ele vira uma caixa de seleção: clique nela para escolher só essa linha. Enquanto houver qualquer linha selecionada, todas as linhas mostram a caixa de seleção.
- Um clique simples em uma linha limpa a seleção e abre a sessão. **Esc** também limpa a seleção, e **Espaço** em uma linha com foco seleciona ou desmarca essa linha.
- No celular, abra o **⋯** de uma linha → **Selecionar** e toque nas linhas para adicioná-las ou tirá-las. O menu da linha também tem **Selecionar** nos computadores.

Sessões que ainda estão começando e as linhas de subagente sob uma sessão não podem ser selecionadas.

Enquanto houver sessões selecionadas, uma barra ocupa o lugar de **Nova sessão** e dos chips de filtro: “3 sessões selecionadas”, com **Limpar seleção** (o ✕) e um botão para cada ação.

![Duas sessões selecionadas: a barra com Limpar seleção e os botões Arquivar, Adiar, Mover para pasta, Mover para o projeto, Encerrar e Excluir](images/start-select.webp)

- **Arquivar**: arquiva as sessões, junto com as sessões de subagentes do Hydor.
- **Adiar**: os horários do menu, ou **Escolher data e hora** à sua escolha.
- **Mover para pasta**: as pastas do projeto delas quando todas estão em um mesmo projeto, ou todas em nenhum, com um visto quando todas estão nessa pasta.
  - **Tirar das pastas** as tira das pastas.
  - **Nova pasta…** cria uma pasta e move todas para dentro dela.
  - Quando estão em projetos diferentes, o menu avisa isso: uma pasta aceita apenas as sessões do seu próprio projeto.
- **Mover para o projeto**: como para uma única sessão; as sessões de subagentes do Hydor vão junto.
- **Encerrar**: para as sessões que já terminaram.
- **Excluir**: pergunta antes (“Excluir 3 sessões?”), informa quantas sessões de subagentes vão junto e que a ação não pode ser desfeita.

Depois de uma ação, uma mensagem diz o que foi feito, com as sessões de subagentes que foram junto, e tem **Desfazer** para arquivar, adiar e as movimentações. Uma sessão que a ação não conseguiu atender é citada com o motivo, na própria mensagem quando são uma ou duas, ou, caso contrário, em uma janela, **Deixadas como estão**: uma sessão em andamento não pode ser encerrada, e uma pasta aceita apenas as sessões do seu próprio projeto, por exemplo.

### Organizar sessões em pastas

As pastas são suas, para organizar as sessões do jeito que você pensa nelas: “Viagens”, “Impostos”, “Para ler”. Elas existem só na barra lateral: nada muda no seu computador, e todos os dispositivos mostram as mesmas. Não confunda com as pastas em que suas sessões trabalham no computador, que ganham um grupo próprio em **Projetos**.

Uma pasta é de um de dois tipos:

- **Fora de qualquer projeto**: aparece na seção **Pastas**, acima de **Projetos**, e aceita sessões que não estão em nenhum projeto.
- **Dentro de um projeto**: aparece sob o título desse projeto, antes das outras sessões do projeto, e aceita as sessões desse projeto.

Para criar uma:

- Clique no **+** do título **Pastas**, ou no **+** do título **Projetos** → **Nova pasta…**. Isso cria uma pasta fora de qualquer projeto.
- Para uma pasta dentro de um projeto, abra o menu **⋯** do projeto na barra lateral → **Nova pasta**.
- Abra o menu de uma sessão (⋯ ou clique com o botão direito) → **Mover para pasta** → **Nova pasta…**: a pasta é criada e a sessão vai para dentro dela (o botão diz **Criar e mover**). Sob um projeto, a pasta é criada dentro desse projeto.
- O menu do botão de filtro (**Filtrar e agrupar sessões**) também tem **Nova pasta…**, enquanto a lista está agrupada.

Dê um nome (até 60 caracteres; duas pastas no mesmo lugar não podem ter o mesmo nome) e pressione **Criar**.

Para colocar uma sessão em uma pasta:

- Abra o menu dela → **Mover para pasta** e escolha a pasta; a pasta em que a sessão está tem um visto, e **Tirar da pasta** a tira de lá.
- Ou arraste a sessão até o título da pasta (no celular, segure a sessão por um instante para pegá-la primeiro). Isso funciona também a partir de **Ativas** e **Fixados**, então uma sessão em andamento pode ser colocada em uma pasta na hora.
- Para colocar várias em uma pasta, veja [Selecionar várias sessões](#select-several-sessions).
- Uma sessão fica em no máximo uma pasta, e uma sessão de um projeto só pode ir para as pastas desse projeto.

Pastas na lista:

- O título de uma pasta a recolhe, como em todos os outros títulos; as pastas começam recolhidas e mostram quantas sessões contêm. As pastas ficam em ordem alfabética.
- Para renomear uma pasta, clique duas vezes no nome ou abra o **⋯** dela → **Renomear**.
- **⋯** → **Excluir pasta** a exclui: as sessões dela não são excluídas, continuam na lista onde estavam (o app pergunta antes quando a pasta tem sessões). Excluir um projeto remove as pastas dele do mesmo jeito; as sessões ficam.

Para começar uma sessão em uma pasta, clique na caneta no fim do título dela (**Nova sessão em** e o nome da pasta), ou abra o menu **⋯** dela, que começa com **Nova sessão**.

- A página inicial abre no projeto da pasta (para uma pasta fora de qualquer projeto, em um lugar fora de qualquer projeto), com um chip “Na pasta” e o nome dela: a sessão começa nessa pasta, e o × do chip a descarta.
- Se você escolher o lugar de outro projeto na página inicial, a pasta não pode valer e o chip some.

Uma sessão em andamento continua aparecendo em **Ativas** além de sua pasta, e uma sessão fixada aparece em **Fixados** enquanto estiver fixada (veja [A lista de sessões](#the-session-list)). As pastas só aparecem enquanto **Agrupar por pasta ou projeto** estiver ativado no menu do botão de filtro.

### A página inicial

**Nova sessão** abre diretamente a caixa de mensagem.

![A página inicial com modelo, pasta e opções dentro da caixa de mensagem e as sessões recentes abaixo](images/start-page.webp)

As sessões recentes mostram as conversas principais. Abra uma delas para acessar suas tarefas filhas acompanhadas. Os auxiliares internos ficam na conversa principal e na bandeja de trabalho.

As opções ficam dentro da caixa de mensagem.

- Em **Opções → Executa em**, escolha o programa (Claude Code, Codex, Custom ou outro agente que você adicionou) e onde ele roda, inclusive na nuvem. No computador, um atalho para essa escolha fica logo antes de **Modelo**.
- **Modelo**: o modelo desse agente.
- Em **Pasta**, escolha um projeto, uma pasta existente ou uma nova pasta para a tarefa.
- Em **Opções → Agente**, escolha quem assume a sessão (Geral, Pesquisador, Redator, Programador, Tutor, Planejador, Analista, Criador de apps ou um dos seus agentes, veja [Agentes](/guide/agents)).
- Em **Opções**, você também pode ajustar **Esforço**, **Permissões**, memória, limite de gastos e mais. O botão mostra as configurações que você alterou.

Quando o plano de um agente atinge o limite de uso, aparece um aviso acima da caixa com o horário da renovação.

**Sessões recentes** mostra até três sessões abaixo da caixa de mensagem no computador e no celular, com as ativas primeiro. Se houve atividade desde a última visita, **Enquanto você estava fora** aparece no mesmo cabeçalho (veja [Enquanto você estava fora](#while-you-were-away)).

- **Hoje**, abaixo das sessões recentes, resume o dia em uma linha, como “Hoje · 7 sessões · 12 edições de arquivos · US$ 0,84”. As partes com valor zero são omitidas.
  - O valor é quanto os tokens do dia custariam pelos preços da API, a mesma estimativa do **Custo da API (est.)** na página Atividade: em um plano (Claude Code, Codex) você paga a mensalidade do plano.
  - Passe o mouse sobre a linha para ver as linhas alteradas, os tokens e os prompts; clique nela para abrir a página Atividade.

Com a caixa vazia, **Ideias para começar** oferece três pedidos de exemplo, dois dos seus apps e uma automação.

- Clique em um exemplo para colocá-lo na caixa. Altere como quiser e depois envie: nada é enviado até você fazer isso. Onde aparece “…”, entram as suas próprias palavras. Os exemplos mudam a cada dia e, em uma pasta com código, tratam de código.
- Clique em um app para abrir o formulário dele: os dois apps que você mais executa, ou **Relatório de pesquisa aprofundada** e **Planejador de viagens** até você ter executado alguns (veja [Apps](/guide/apps)).
- Clique na automação (“Toda segunda às 8:00, me envie …”) para colocá-la na caixa: complete e envie, e o agente a configura como uma [tarefa agendada](/guide/tasks).

A seção **Ideias para começar** começa recolhida quando há sessões recentes e aberta quando não há. As ideias se recolhem assim que você começa a digitar. **Ocultar** as guarda de vez, em todos os dispositivos; ative [Ideias para começar](/settings?s=general&find=Starter%20ideas) em Configurações → App → Geral para trazê-las de volta. No celular, elas formam uma fileira que você rola para o lado.

No canto superior direito, **Explorar** abre uma revista feita para você: artigos e notícias recentes sobre o que você trabalha e o que lhe interessa, escolhidos a partir do seu perfil e das suas últimas sessões (veja [Explorar](/guide/apps#explore)). Um ponto nele significa que há uma nova edição pronta que você ainda não abriu.

A página inicial guarda as escolhas separadamente para cada projeto, cada pasta e **Nova pasta de tarefa**, de modo que um projeto pode abrir com seu próprio programa, modelo e agente (veja [O que a página inicial lembra](/guide/sessions#what-the-start-page-remembers)). Tudo na página inicial é explicado em [Começar uma sessão](/guide/sessions#start-a-session).

### Enquanto você estava fora

**Enquanto você estava fora** resume em uma linha o que aconteceu desde a última visita, como “1 precisa de você · 1 falhou · 3 concluídas”. Os valores zero são omitidos.

![Enquanto você estava fora, aberto no que falhou: cada linha traz o início da última resposta ou o que deu errado, como terminou e quando](images/start-away.webp)

Para abri-lo:

- Clique na linha para abri-la, ou clique em uma de suas partes: **precisa de você**, **falhou** ou **concluídas** a abre apenas com esses itens (**Mostrar tudo** traz de volta o resto).
- Se a linha mostrar sua próxima tarefa, selecione o nome dela para abri-la.
- No celular, toque no resumo para abri-lo. O painel aberto indica desde quando a atividade é mostrada.

Aberto, ele mostra até seis linhas, as mais importantes primeiro (**Mostrar mais …** lista o resto):

- **Precisa de você**: aprovações, perguntas, formulários, chamadas retidas na Caixa de saída e qualquer outra coisa que esteja esperando por você, como na [caixa de entrada](/guide/inbox). Uma aprovação, uma pergunta, um formulário ou uma chamada retida tem **Responder aqui**, que abre o próprio cartão da caixa de entrada sob a linha; clique em qualquer outra linha para ir até onde ela espera.
- **Concluído** e **Falhou**: sessões que terminaram desde a sua última visita e que você não abriu depois, cada uma com o início da última resposta (ou o que deu errado) e os arquivos que ela criou.
  - Clique em um arquivo para abri-lo em Arquivos, ou na linha para abrir a sessão.
  - Uma sessão cujo turno terminou enquanto subagentes, tarefas em segundo plano ou trabalhos que ela iniciou ainda estão em execução não terminou: ela aparece aqui quando eles terminarem.
- **Executado sozinho**: execuções das suas [tarefas agendadas](/guide/tasks), das programações dos seus agentes e dos seus apps (iniciadas pela página Apps, por um link, pela API ou por um app de chat), cada uma com o resultado (**Concluído**, **Falhou** ou **Nada novo**) e quanto custou. Clique em uma para abrir a sessão em que ela foi executada, ou a execução do app.
- **Próximas hoje**: as tarefas agendadas previstas para mais tarde hoje, sob as linhas.

Ele fica recolhido até você abri-lo, mesmo quando algo precisa de você. Aberto ou recolhido, ele permanece como você o deixou neste dispositivo. **Marcar tudo como visto** o limpa: o que ele lista passa a contar como visto, e as sessões nele como abertas, em todos os dispositivos (os pontos delas na barra lateral também somem). O que acontecer depois disso aparece de novo. Execuções que não encontraram nada novo, e o que será executado a seguir, nunca o fazem aparecer por conta própria.

O que conta como a sua última visita:

- É o fim da última vez em que o app ficou aberto, em primeiro plano e em uso por mais de um minuto, em qualquer um dos seus dispositivos: uma visita no celular conta também no computador.
- Recarregar a página, ou uma olhada de menos de um minuto, não a move, e uma janela deixada aberta enquanto você está longe do computador não conta.
- Abrir uma sessão a marca como vista, como antes.
- Até a sua primeira visita, ele olha um dia para trás.
- A página inicial de outra máquina (Configurações → Máquinas) mostra a dessa máquina; uma com uma versão mais antiga do Hydor não mostra nada.

Em um terminal, `hydor away` lista o mesmo e `hydor away seen` o limpa (veja [Hydor em um terminal](/guide/terminal)).

## Comece sua primeira sessão

Os passos abaixo levam você do login até a sua primeira mensagem. O único que exige uma escolha é a pasta: ela diz onde o agente trabalha.

![O menu Pasta na página inicial: seus projetos, as pastas que você usou recentemente e Nova pasta de tarefa](images/start-folder.webp)

1. Confirme que o agente pode trabalhar. O tour de boas-vindas faz isso com você na primeira vez. Veja [Agentes, contas e modelos](/guide/agents-models).
   - Claude Code, Codex, Grok Build e Antigravity CLI funcionam depois que você entra neles: abra [Configurações → Agentes → Contas](/settings?s=accounts&find=Accounts), encontre o grupo **Contas**, toque em **Entrar** ao lado do agente e siga os passos (você abre um link, aprova e cola ou digita um código).
   - O Custom precisa de um modelo: adicione um em [Configurações → Agentes → Modelos](/settings?s=models).
2. Toque em **Nova sessão** no alto da barra lateral. O app também abre na página inicial.
3. Na caixa de mensagem, abra **Opções → Executa em** e escolha o programa. Em **Modelo**, na mesma caixa, escolha o modelo. O marcado como padrão serve para começar.
4. Toque em **Pasta** e escolha onde o agente trabalha:
   - um projeto, em **Projetos**, para trabalhar na pasta desse projeto, com os documentos e as diretrizes dele;
   - uma das pastas que você usou por último, em **Pastas**, ou outra: use **Procurar** para navegar pelas suas pastas, ou digite o nome ou o caminho de uma pasta em **Procure um projeto ou pasta, ou digite um caminho**;
   - **Nova pasta de tarefa**, para uma pasta nova com o nome da sua tarefa (em `~/Hydor`, a menos que você mude isso em [Configurações → Recursos → Seus agentes](/settings?s=assistants&find=Task%20folders)).

   A maioria dos agentes começa em uma nova pasta de tarefa se você não escolher uma pasta; o Programador trabalha na pasta que você escolher.
5. Digite na caixa de mensagem o que você quer que seja feito: descreva uma tarefa ou faça uma pergunta.
   - Abra o menu **+** para anexar arquivos ou uma captura de tela onde houver suporte. No celular sem captura, **Anexar arquivos** abre diretamente o seletor de arquivos. Você também pode arrastar arquivos para a caixa.
   - Arquivos que já estão neste computador vêm da página Arquivos: **Começar uma sessão com ele** no menu de um arquivo (veja [Comece uma sessão com arquivos](/guide/files-git#start-a-session-with-files)).
6. Pressione Enter ou **Início**. No celular, toque na seta redonda.

A sessão abre. Você vê os passos do agente enquanto ele trabalha, em palavras simples, e a resposta dele no final. Quando ele quiser executar um comando ou alterar um arquivo que as permissões dele não permitem por conta própria, um cartão pede que você escolha **Permitir** ou **Recusar**. Digite na caixa de mensagem, na parte de baixo, para continuar a conversa. Suas escolhas na página inicial valem para a próxima sessão, em todos os dispositivos.

Próximo: [Sessões](/guide/sessions) explica tudo o que você pode fazer em uma sessão.

## Pesquise tudo com Ctrl+K

A caixa de pesquisa encontra qualquer coisa no app enquanto você digita, como o Spotlight no Mac. Abra-a com Ctrl+K (⌘K no Mac) em qualquer página, exceto enquanto você digita em um editor de código ou em um terminal. No computador, administradores também podem clicar em **Buscar no Hydor** à direita da barra de ferramentas da página. Com outra conta, escolha **Pesquisa** na barra de ícones. No celular, toque em **Pesquisa** entre as ferramentas na parte de baixo da gaveta. Use o mesmo atalho ou pressione Esc para fechar a caixa de pesquisa.

![A caixa de pesquisa com “bonde” digitado: grupos de resultados à esquerda e uma prévia da imagem escolhida à direita](images/start-search.webp)

### O que ela encontra

- **Ir para**: as páginas do Hydor, como Nova sessão, Caixa de entrada, Arquivos, Buscar em arquivos, Git, Experimentos, Jobs, Terminal, Apps, Novo app, Projetos, Conhecimento compartilhado, Publicados, Prévia, Uso e limites, Arena de modelos, Atividade, Sistema e Configurações.
- **Ações**: Fazer o tour, O que o Hydor pode fazer, Conversar com mãos livres, Notas de versão, Alternar entre claro e escuro, Mostrar ou ocultar a barra lateral, Agrupar sessões por pasta ou projeto, Mostrar ou ocultar o painel do terminal.
- **Configurações**: todas as seções das Configurações e as opções delas. Abrir uma abre a seção e aponta para a opção.
- **Temas**: os temas incluídos e os seus. Abrir um muda para ele.
- **Sessões**: por título, pasta, branch, primeira mensagem e o agente com que começaram (o Geral fica de fora, já que a maioria das sessões é dele), inclusive as arquivadas, marcadas como **Arquivada** e depois das outras. Abrir uma abre a sessão. A prévia dela lista o **Agente**.
- **Nas mensagens**: mensagens que contêm as palavras que você digitou. Abrir uma abre a sessão nessas palavras, com a barra de busca pronta.
- **Memória**: suas notas de memória. Abrir uma abre Configurações → Memória nessa nota.
- **Projetos**: seus projetos, por nome e descrição. Abrir um abre os detalhes do projeto: na seção **Projetos**, a página dele; em qualquer outro lugar, uma janela sobre a página em que você está.
- **Apps**, **Tarefas agendadas**, **Agentes**, **Habilidades**, **Páginas**, **Imagens, vídeos e áudio** e **Conexões**: os seus e os prontos. Cada um abre onde ele fica.
- **Arquivos**: até cinco arquivos cujos nomes correspondem, na pasta que a página Arquivos mostra (ou na pasta padrão do app).
- **Histórico**, **Favoritos**, **Downloads** e **Conversas de IA**: no app para desktop, as páginas que você visitou no seu [navegador](/guide/web#your-own-browser), seus favoritos, os arquivos que ele baixou e as conversas que ele guarda dos [sites de chat de IA](/guide/web#ai-chat-sites).
  - Eles são encontrados pelas palavras e, com a [Busca por significado](/settings?s=memory&find=Search%20by%20meaning) ativada, pelo assunto, mesmo quando as palavras são diferentes.
  - Abrir uma página a abre em uma nova aba da página **Navegador**; abrir um download mostra o arquivo na pasta dele; abrir uma conversa a mostra ao lado da página.
  - Eles ficam neste computador, a caixa não lembra o que você digitou para encontrá-los, e os agentes nunca recebem seu histórico, favoritos ou downloads (as conversas de IA que você guarda, eles podem pesquisar).

### Escolha onde buscar

**Buscar em**, no fim do campo, diz onde a caixa procura: **Em todos os lugares** até você escolher locais. Clique para ver a lista: **Sessões**, **Mensagens** (as palavras ditas nas sessões), **Projetos**, **Arquivos mantidos** (as páginas, imagens, vídeos e sons que os agentes fizeram e você manteve), **Apps**, **Arquivos**, **Memória**, **Tarefas agendadas**, **Agentes**, **Habilidades**, **Conexões**, **Configurações** (com os temas), **Ir para e ações** (as páginas e ações do próprio app), **Guia** e, só no app para desktop, **Navegador** (seu histórico, favoritos, downloads e conversas de IA).

![A lista Buscar em: Em todos os lugares e depois cada local em que a caixa pode procurar, com os locais para marcar](images/start-search-in.webp)

- Marque um ou mais, e a caixa procura só neles. O botão os nomeia (“Sessões, Arquivos mantidos” ou “3 locais”) na cor de destaque. Clique de novo em um local para tirá-lo, ou em **Em todos os lugares** para voltar a procurar em todos.
- Sem nada digitado, ela lista o que os locais escolhidos contêm, com os que você mais usa primeiro: suas sessões, projetos e páginas recentes, as seções das Configurações, os tópicos do guia. Mensagens, notas de memória e arquivos esperam suas palavras.
- O que você escolhe fica guardado em todos os dispositivos até você mudar. Quando nada é encontrado, **Buscar em tudo**, abaixo da mensagem, procura de novo em todos os locais.
- No celular, **Buscar em** é o ícone de filtro ao lado de **Cancelar** (ele nomeia os locais depois que você escolhe alguns), e a lista dele abre na parte de baixo da tela.

### Como os resultados aparecem

- A **Melhor correspondência** vem primeiro. Depois, cada tipo tem seu próprio grupo de até quatro linhas; “3 a mais em Sessões” mostra o resto.
- Imagens, vídeos, sons, páginas mantidas e arquivos aparecem com uma miniatura e seus detalhes: o que cada um é (uma imagem, um vídeo, um documento, slides, uma planilha, uma imagem PNG…), o tamanho ou a duração, onde está (algo mantido diz “Arquivos › nome do projeto”, nos arquivos do projeto) e quando mudou pela última vez. A descrição de uma página vem em seguida.
- Em uma tela larga, uma prévia ao lado da lista diz mais sobre o resultado em que você está e para onde abri-lo leva. Uma imagem ou uma página aparece maior ali (clique nela para abrir), e um vídeo ou um som toca ali mesmo.
- No celular, os resultados ocupam a tela, sem a prévia: cada linha diz o bastante para distinguir os resultados e é grande o suficiente para tocar.
- ↑ e ↓ movem, Enter abre. Esc limpa o que você digitou, e um segundo Esc fecha a caixa (com a lista **Buscar em** aberta, Esc fecha primeiro a lista).
- Sem nada digitado, ela lista **Sessões recentes** e **Sugestões**: os locais que você mais usa (alguns úteis até ela conhecer seus hábitos). Com locais escolhidos em **Buscar em**, ela lista o que eles contêm.
- A linha de baixo diz **Palavras** ou **Palavras e significado**. Com a [Busca por significado](/settings?s=memory&find=Search%20by%20meaning) ativada (ela fica ativada, a menos que você a desligue em Configurações → Recursos → Memória), os resultados também correspondem ao que você quer dizer com outras palavras e em outros idiomas.

### Ela aprende o que você usa

- O que você escolhe, com o que você digitou. Digite as mesmas palavras de novo e esse resultado vem primeiro, na hora.
- Os lugares que você visita, seja qual for o caminho: páginas, seções das Configurações, sessões, apps, arquivos. Entre os resultados que correspondem, os que você usa sobem, mais quanto melhor correspondem ao que você digitou, e menos com o passar do tempo.
- O app guarda isso para você, então seu celular e seu computador aprendem juntos.

## Use o app no celular

Para acessar o app pelo celular, ele precisa de um endereço HTTPS. [Configurações → App → Usar no celular](/settings?s=phone) dá um em poucos cliques, de forma privada com o Tailscale: só os seus próprios dispositivos o acessam, e um QR code o abre no celular. Um túnel da Cloudflare ou o seu próprio proxy também funciona. Veja [Celulares, outras máquinas e compartilhamento](/guide/devices).

![O app no celular: a barra lateral como uma gaveta, com as sessões em cima e as ferramentas em uma grade embaixo](images/start-phone.webp)

### Adicione à tela inicial

O app se instala como um app e abre em tela cheia:

- **iPhone ou iPad**: abra no Safari e depois use Compartilhar → **Adicionar à Tela de Início**.
- **Android**: abra no Chrome e depois ⋮ → **Adicionar à Tela de Início** (ou **Instalar app**).

Instalado no Android, ou com Chrome ou Edge em um computador, o Hydor também aparece na folha de compartilhamento: compartilhe uma foto, um arquivo ou um link de outro app com ele, e a página inicial abre com isso na caixa de mensagem. Veja [Compartilhe com o Hydor a partir de outros apps](/guide/devices#share-to-hydor-from-other-apps).

No iPhone ou iPad, as notificações funcionam só no app adicionado à tela inicial: abra-o por lá e depois ative [Notificar este dispositivo](/settings?s=notifications&find=Notify%20this%20device) em Configurações → App → Notificações. Veja [Caixa de entrada e notificações](/guide/inbox).

### A barra lateral é uma gaveta

- O botão **Menu**, no canto superior esquerdo de cada página, a abre. Ela ocupa a tela toda.
- As ferramentas, entre elas **Projetos**, ficam em uma grade na parte de baixo da gaveta.
- Tocar em uma sessão ou em uma ferramenta leva você até ela e fecha a gaveta. **Fechar menu** (o ×) também a fecha.
- Segure uma sessão por um instante para pegá-la e depois arraste: para reordenar as sessões ativas ou fixadas, para fixar uma, ou sobre o título de uma pasta ou de um projeto para colocá-la ali.
- Segure uma ferramenta na parte de baixo por um instante para pegá-la e depois arraste para outro lugar entre elas.
- O **⋯** no fim de cada linha abre o menu da sessão: **Selecionar**, **Renomear**, **Renomear pasta**, **Fixar**, **Mover para pasta**, **Mover para o projeto**, **Adiar**, **Encerrar**, **Arquivar** e **Excluir**, que pergunta antes.
- Para escolher várias sessões, abra o **⋯** de uma linha → **Selecionar** e depois toque nas linhas para adicioná-las ou tirá-las; a barra com **Arquivar**, **Adiar**, as movimentações, **Encerrar** e **Excluir** aparece no alto da gaveta. Um toque em uma linha volta a abri-la quando nenhuma está escolhida (veja [Selecionar várias sessões](#select-several-sessions)).

### Os menus abrem como folhas

No celular, **Modelo**, **Pasta** e **Opções** abrem em painéis a partir da parte de baixo da tela. Uma configuração em **Opções** abre por cima do painel. O campo de busca de pastas só é ativado quando você toca nele, para que o teclado não cubra a lista.

### Digitar e enviar

- Toque em uma sessão recente para reabri-la ou no cabeçalho **Sessões recentes** para abrir a gaveta.
- Enter começa uma nova linha. Toque na seta redonda para começar uma sessão ou enviar uma mensagem (com um teclado conectado, Ctrl+Enter ou ⌘Enter também envia).
- Em uma sessão, a caixa de mensagem mostra um chip com o modelo (e o esforço e as permissões quando não são os habituais). Ele abre uma folha com **Modelo**, **Esforço**, **Permissões** e quanto do espaço da conversa já foi usado, com **Compactar**.
- Para citar parte de uma resposta ou de uma mensagem sua, selecione-a: **Orçamento** aparece logo abaixo da seleção.
- **Detalhes** abre sobre a conversa, só quando você pede.
- A caixa de pesquisa ocupa a tela; **Cancelar** a fecha.
- Sem captura de tela, **Anexar arquivos** abre diretamente o seletor de arquivos.

## Atalhos de teclado

Em um Mac, use ⌘ onde a tabela diz Ctrl, exceto em Ctrl+` e Ctrl+Space, que continuam Ctrl.

| Teclas | O que faz | Onde |
| --- | --- | --- |
| Ctrl+K | Abre ou fecha a caixa de busca | Em qualquer lugar, exceto ao digitar em um editor de código ou terminal |
| Ctrl+B | Mostra ou oculta a coluna de navegação. A barra de ícones continua visível | No computador, em Sessões, Apps, Agentes, Ajuda, Configurações, Navegador ou Agendamentos, fora dos editores de código |
| ← / → | Diminui ou aumenta a largura da coluna de navegação à esquerda em todas as páginas | No computador, com o foco na borda direita da coluna |
| Ctrl+` | Mostra ou oculta o painel do terminal na parte de baixo | Em um computador |
| Ctrl+P | Abertura rápida: vai até um arquivo por parte do nome, na pasta que a página Arquivos mostra | Em qualquer lugar |
| Ctrl+Z | Desfaz fixar, desafixar, arquivar, desarquivar ou adiar uma sessão, em até 8 segundos | Fora dos campos de texto |
| Enter | Começa a sessão ou envia a mensagem | A página inicial e a caixa de mensagem (no celular: uma nova linha) |
| Shift+Enter | Uma nova linha | A caixa de mensagem |
| Ctrl+Enter | Enquanto o agente trabalha: o oposto de Enter (colocar na fila em vez de entrar na vez, ou o contrário). No celular: envia | A caixa de mensagem |
| Shift+Tab | Passa para o próximo modo de permissão | A caixa de mensagem, na página inicial ou em uma sessão |
| ↑ em uma caixa vazia | Traz de volta suas mensagens anteriores desta sessão, uma por uma (↓ avança de novo) | A caixa de mensagem em uma sessão |
| Ctrl+S | Guarda o rascunho de lado; em uma caixa vazia, traz o rascunho de volta | A caixa de mensagem em uma sessão |
| @ | Lista os arquivos da pasta da sessão para você apontar um | A caixa de mensagem |
| / no início | Lista os comandos e as habilidades do agente (Claude Code) | A caixa de mensagem |
| ↑ ↓, Enter ou Tab, Esc | Percorrem, inserem ou fecham as listas de @ e / | A caixa de mensagem |
| Ctrl+F | Procura texto nas mensagens desta sessão | Em uma sessão |
| Enter, Shift+Enter | Resultado mais antigo, resultado mais recente | A barra de busca |
| 1 a 9 | Escolhe uma opção da pergunta feita pelo agente | Um cartão de pergunta, enquanto nenhum campo de texto está com o teclado |
| F2 | Renomeia a sessão selecionada | A lista de sessões da barra lateral |
| Ctrl+clique | Seleciona ou desmarca uma sessão sem abri-la | A lista de sessões da barra lateral |
| Shift+clique, Ctrl+Shift+clique | Seleciona as linhas da última selecionada até esta; adiciona esse intervalo ao que está selecionado | A lista de sessões da barra lateral |
| Espaço | Seleciona ou desmarca a linha em foco | A lista de sessões da barra lateral |
| Esc | Limpa a seleção de sessões | A lista de sessões da barra lateral |
| ↑ ↓, Enter, Esc | Mover, abrir, limpar e depois fechar | A caixa de busca |
| ↑ ↓, Enter, Tab | Mover, escolher, listar as pastas dentro | O menu de pastas na página inicial |
| Ctrl+S | Salva o arquivo | O editor de arquivos |
| Ctrl+Space, → | Lista sugestões de comandos; aceita a sugestão em cinza | Um terminal |


## Obter ajuda

Abra **Ajuda** na barra de ícones ou no menu lateral do celular. A primeira página mostra os **Atalhos de teclado**. Escolha uma linha para ler a seção que explica o atalho. Abaixo você encontra guias relacionados, perguntas frequentes e **O que o Hydor pode fazer**.

![Ajuda com os tópicos à esquerda, a pesquisa no guia na barra de ferramentas e os atalhos de teclado ao lado dos tópicos](images/start-help.webp)

Como o guia está organizado:

- **Em uma janela larga**, escolha um tópico na coluna esquerda. Ele fica destacado na lista e se abre ao lado dela. Escolha **Atalhos de teclado** para voltar à primeira página.
- **No celular ou com a coluna oculta**, abra **Assuntos** ao lado do campo de pesquisa do guia para ver a mesma lista. A seta de voltar leva à primeira página.

Digite uma pergunta ou algumas palavras no campo de pesquisa no alto de qualquer página do guia. Você também pode escolher uma pergunta frequente na primeira página para preencher o campo.

- **As seções correspondentes** aparecem enquanto você digita. Clique em uma delas ou selecione com ↓ e ↑ e pressione Enter. Esc limpa o campo. Ctrl+K também encontra as seções.
- Para enviar a pergunta, escolha **Perguntar a um agente** ou pressione Enter com essa linha selecionada. O agente responde em um painel com links para as seções relevantes. Ele também pode alterar uma configuração ou preparar algo para você depois que você confirmar a mudança em um cartão.
  - A resposta é uma sessão comum, com o agente e o modelo que você escolheu por último na página inicial: faça mais perguntas no painel ou abra a sessão em sua própria página com a seta no alto do painel.

### O que o Hydor pode fazer

Abaixo das perguntas frequentes, a primeira página mostra **O que o Hydor pode fazer**, um cartão para cada coisa que as pessoas costumam deixar passar: **Trazer do ChatGPT ou do Claude**, **Apps**, **Crie seu próprio app**, **Cartões de resposta**, **Sugestões de palavras**, **Documentos, slides e planilhas**, **Pesquisa aprofundada**, **Trabalho que roda sozinho**, **Objetivos**, **Experimentos**, **No seu celular** e, nos apps para computador, **Um navegador próprio**.

Cada cartão tem uma linha sobre o que faz e o que fazer primeiro:

- Um pedido como "Planeje 4 dias em Lisboa em maio" que vai para a caixa de mensagem da página inicial (nunca é enviado por você, então dá para alterá-lo antes).
- Ou um botão que abre o lugar (**Abrir Trazer conteúdo**, **Criar um app**, **Abrir a configuração**, **Abrir Experimentos**, **Usar no celular**, **Abrir o navegador**).
- **Como funciona** abre a seção do guia sobre o assunto.

A seção tem um endereço próprio, [Ajuda → O que o Hydor pode fazer](/guide#what-hydor-can-do), que a última página do tour e "O que o Hydor pode fazer" na caixa de busca abrem.

### Perguntar a partir de um tópico

Com o campo de pesquisa vazio, **Perguntar a um agente** no alto do guia abre o painel de perguntas. Você também pode abri-lo com “Perguntar a um agente sobre o app” na pesquisa do Hydor.

Abra uma seção ou escolha **Abrir tudo**. Cada tópico termina com perguntas para um agente. Escolha uma para colocá-la no painel, edite se quiser e envie.

### O tour de boas-vindas

O tour de boas-vindas mostra o app e configura os agentes que você quer usar. Comece com **Fazer o tour** no alto da Ajuda, em [Fazer o tour](/settings?s=general&find=Take%20the%20tour) em Configurações → App → Geral, ou digitando "tour" na caixa de busca. Os dados de contas, modelos e agentes carregam em segundo plano; se falharem, **Tentar novamente** os carrega no mesmo lugar e mantém suas escolhas de agentes.

Em toda instalação nova, abre a tela **Boas-vindas ao Hydor**, logo depois de você definir uma senha na web. Ela mostra um Ω de vidro cheio de água em movimento. Toque no Ω para pausar ou retomar a animação. A água começa parada se **Reduzir movimento** estiver ativado no dispositivo ou se a opção **Movimento** estiver em **Desativada** no Hydor.

**Começar** abre **Escolha seus agentes**, com **Claude**, **ChatGPT**, **Google AI (Gemini)** e **Grok** em uma só lista. **Mais opções** mostra **Pague conforme o uso**, **Grátis, neste computador** e **Outros agentes**. As opções extras já selecionadas continuam visíveis.

As páginas de configuração ocupam a tela inteira e os pontos de progresso se ajustam às suas etapas. **Pular o tour** nas primeiras telas pede confirmação e desativa as dicas. Esc fecha o tour sem mudar a configuração das dicas.

O que você verá no tour:

- **Sobre o que outros assistentes sabem sobre você.** Todo mundo recebe um passo sobre isso.
  - **Vindo do ChatGPT ou do Claude?** oferece a opção de importar uma exportação do ChatGPT ou do Claude. **Traga o que eles sabem** abre [Trazer conteúdo](/guide/memory#bring-in-from-other-assistants) sobre o tour para você revisar as notas e escolher o que guardar.
  - Para solicitar o arquivo .zip por e-mail, acesse Configurações → Controles de dados → Exportar dados no ChatGPT ou Configurações → Privacidade → Exportar dados no Claude.
  - Se o Hydor encontrar outro agente neste computador, como Claude Code ou Codex, a página se chama **Vindo de outro agente?**. Ela lista os agentes encontrados e também oferece a opção de importar a memória e as habilidades deles.
  - Escolha **Próxima** para continuar sem importar.
- **Conheça o aplicativo** apresenta **Projetos**, **Arquivos**, **Caixa de entrada** e **Pesquisa** em um só passo, além de **Navegador** no app para computador.
- O passo seguinte destaca **Apps** e traz três pedidos para experimentar. A última página tem **Veja o que o Hydor pode fazer**, que encerra o tour e abre [O que o Hydor pode fazer](/guide#what-hydor-can-do) na Ajuda.
- **No app para computador**, você também pode ver estes passos:
  - Quando o Hydor encontra outros navegadores neste computador, **Trazer seus favoritos e seu histórico?** lista cada navegador com quantos favoritos e páginas de histórico ele tem, e **Importar** ao lado de um traz o que está ativado, **Favoritos** e **Histórico** (veja [Trazer favoritos](/guide/web#bring-in-bookmarks) e [Histórico](/guide/web#history)); **Próxima** segue sem importar.
  - Em um Mac, enquanto o macOS impede o Hydor de ler o Safari, a linha dele tem **Abrir Ajustes do Sistema** no lugar de **Importar**; se o Hydor precisar ser reaberto depois que você permitir lá, o tour volta a este passo.
  - Enquanto outro navegador for o seu padrão, **Tornar o Hydor o seu navegador padrão?** tem **Tornar padrão** e **Pular** (veja [Tornar o Hydor o seu navegador padrão](/guide/web#make-hydor-your-default-browser)).
  - **Usar também no celular?**: **Configurar** encerra o tour em [Usar no celular](/settings?s=phone), e **Agora não** segue em frente.

Depois do tour, dicas mostram o resto do app, uma parte de cada vez, na primeira vez que você chega a cada uma (veja [Fazer o tour](/guide/app#take-the-tour)).

### Notas da versão e agentes

- As **Notas da versão** (em Configurações → App → Geral, ou pela caixa de busca) dizem o que mudou em cada versão. Depois de uma atualização, uma nota "Novidades" aparece uma vez.
- Os agentes do app também leem este guia: pergunte "como eu faço…" em qualquer sessão e ela pode responder ou fazer por você (veja [Deixe os agentes operarem o app por você](/guide/ask-agents)).

## Perguntar a um agente

- “O que faço se os dados dos agentes não carregarem no tour de boas-vindas?”
- “Como configuro o Claude e o ChatGPT no mesmo tour de boas-vindas?”
- "Quais das minhas sessões estão esperando por mim agora, e o que cada uma precisa?"
- “Em que etapa está meu relatório e de quem falta uma resposta para continuar?”
- “O que cada uma das minhas sessões em execução está fazendo agora?”
- "Comece uma sessão do Codex em ~/code/shop que faça os testes do checkout passarem."
- "Encontre a sessão em que planejamos a viagem a Lisboa e fixe-a."
- "Por que uma sessão que espera a renovação do uso continua em Ativas?"
- "Liste minhas sessões na barra lateral por dia, sem os grupos de pastas."
- “Como faço para alargar a coluna **Locais** em **Arquivos** com o teclado? A barra lateral com minhas sessões também vai ficar mais larga?”
- "Crie uma pasta chamada Viagens e coloque nela minhas sessões de Lisboa."
- "Crie uma pasta chamada Revisões dentro do meu projeto Tese e coloque esta sessão nela."
- "Mova minhas sessões de Lisboa para o projeto Viagens."
- "Arquive todas as minhas sessões da semana passada que já terminaram, com seus subagentes."
- "Como eu seleciono várias sessões na barra lateral e as adio juntas?"
- “Onde escolho Claude Code e o Pesquisador para uma nova sessão?”
- “Oculte **Ideias para começar** na página inicial.”
- "O que aconteceu enquanto eu estava fora? Algo falhou?"
- "Marque tudo em Enquanto você estava fora como visto."
- "Quanto minhas sessões de hoje custaram pelos preços da API?"
- “Onde encontro a pesquisa no celular?”
- “Quais atalhos de teclado da Ajuda posso usar para encontrar um arquivo ou pesquisar em uma sessão?”
- "Faça minha caixa de busca procurar só nas minhas sessões e páginas."
- "A caixa de busca consegue encontrar a página sobre hotéis em Lisboa que visitei no mês passado?" (no app para computador: seu histórico, favoritos e downloads, pelas palavras ou pelo assunto; os agentes não podem vê-los, apenas os chats de IA que você guarda)
- "Coloque Configurações em primeiro lugar entre as ferramentas na parte de baixo da minha barra de ícones."
- "Coloque Projetos como a primeira seção abaixo de Arquivos no meu computador."
- "Coloque meu projeto Tese em primeiro lugar entre os grupos da minha barra lateral."
- "Quais dos meus projetos o Hydor criou a partir das minhas sessões do Claude Code e do Codex?"
- "O que há na minha caixa de entrada?"
- "Configure o app para eu poder usá-lo no celular."
- "Quais execuções do Codex feitas pelo terminal aparecem na barra lateral?"
