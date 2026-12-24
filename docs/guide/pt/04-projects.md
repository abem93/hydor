# Projetos e conhecimento

Um projeto mantém junto um trabalho: suas sessões, uma pasta para seus arquivos (e outras pastas suas com as quais ele trabalha), o que os agentes lembram sobre ele (notas, uma wiki e documentos próprios), as diretrizes que todos os agentes dele seguem, habilidades próprias, o agente com o qual suas sessões começam e agentes próprios.

O Conhecimento compartilhado reúne os documentos e as pastas que você adiciona uma só vez para que todas as sessões possam pesquisá-los e citar o arquivo e a página que leram.

Este tópico trata da página Projetos, dos detalhes de um projeto, de como criar e usar projetos e grupos, das habilidades próprias deles, de como compartilhar um projeto com pessoas, enviá-lo para outra máquina e dos documentos que os agentes pesquisam.

![A página própria de um projeto: suas sessões, seus arquivos mais novos e o que toda sessão nele recebe, sob suas abas](images/projects.webp)

As listas de sessões do projeto agrupam as tarefas filhas abaixo da sessão principal, com uma contagem que você pode expandir. As revisões internas, os auxiliares de comandos e os subagentes do programa ficam na conversa principal e na bandeja. O limite de sessões recentes se aplica às principais; as execuções agendadas continuam no histórico do projeto.

## O que é um projeto

Um projeto é um trabalho com tudo o que pertence a ele, como os Projetos no ChatGPT ou no Claude. Uma declaração de imposto de renda, uma tese, um jardim, um site: cada um pode ser um projeto. Na página inicial, você escolhe um projeto pelo nome em vez de uma pasta, e toda sessão que você começa nele:

- **trabalha na pasta do projeto**. O agente é informado de que essa pasta guarda os arquivos do projeto e de que deve manter ali o que criar para ele, e, com sua primeira mensagem, recebe o que há nela agora (o alterado mais recentemente primeiro).
  - Ela também trabalha com as outras pastas com as quais o projeto trabalha, onde elas estão: o Claude Code trabalha nelas como na sua própria pasta, e os outros agentes são informados de onde elas ficam;
- **segue as diretrizes do projeto**: o que todo agente do projeto deve saber, como para quem é o trabalho, como trabalhar e o que ter em mente (veja [Diretrizes dos agentes](/guide/guidelines));
- **recebe as habilidades próprias do projeto** junto com sua biblioteca de habilidades: métodos escritos de como o trabalho dele é feito, que os agentes carregam quando uma tarefa pede (veja [Dê habilidades próprias a um projeto](#give-a-project-skills-of-its-own));
- **começa como o agente do projeto**, quando o projeto tem um (veja [Agentes](/guide/agents));
- **lembra o que as sessões anteriores do projeto aprenderam**: os agentes guardam notas sobre um projeto pela pasta dele, então as sessões de um projeto as compartilham (veja [Memória](/guide/memory));
- **pesquisa os documentos próprios do projeto**, e também o conhecimento compartilhado, a menos que o projeto desative isso (veja [Quais sessões pesquisam qual conhecimento](#which-sessions-search-which-knowledge)).

As sessões pertencem a um projeto pelo lugar em que trabalham. Toda sessão que trabalha na pasta do projeto, ou em uma pasta dentro dela, está no projeto, onde quer que tenha sido iniciada: no Hydor, no Claude Code ou no Codex.

- Quando a pasta de um projeto está dentro da de outro, o projeto interno fica com a sessão.
- Uma sessão em um worktree conta para a pasta a partir da qual o worktree foi criado.
- Um projeto cuja pasta é a sua pasta pessoal recebe apenas as sessões da própria pasta pessoal.

Assim, criar um projeto para uma pasta em que você já trabalha traz imediatamente suas sessões anteriores para ele (a barra lateral as mostra sob o projeto, não como um grupo de pasta).

Uma sessão que o Hydor começa na pasta de um projeto (pela página inicial, uma tarefa agendada, um app ou a API) começa no projeto, com as diretrizes, as habilidades e o conhecimento dele desde a primeira vez. Você também pode colocar uma sessão em outro projeto por conta própria, sem mudar onde ela trabalha: veja [Mover uma sessão para outro projeto](#move-a-session-to-another-project).

Um projeto também pode reunir outros projetos. Isso é um **grupo**: veja [Reunir projetos em um grupo](#bring-projects-together-in-a-group).

## Abrir os detalhes de um projeto

Onde os detalhes de um projeto aparecem depende de onde você está. Na seção **Projetos** (a página Projetos ou a página de um projeto), eles são a página própria do projeto. De qualquer outro lugar (uma sessão, Configurações…), eles se abrem em uma janela sobre a página em que você está, que fica atrás, escurecida. Há várias maneiras de chegar a eles:

- **Pela página Projetos**: clique no cartão de um projeto (veja [Encontrar todos os seus projetos](#find-all-your-projects)). A página do projeto se abre.
- **Pela barra lateral**: na lista de sessões, clique no nome do projeto no cabeçalho dele. O menu ⋯ dele também tem **Detalhes do projeto**, como primeiro item.
  - No celular, abra primeiro a barra lateral, pois ela é uma gaveta, e então toque no nome: a gaveta se fecha e os detalhes ocupam a tela.
  - A pequena seta ao lado do nome recolhe ou expande as sessões do projeto.
- **Pela caixa de busca**: digite o nome do projeto na caixa de busca (Ctrl+K, ou ⌘K no Mac) e escolha-o. Na seção Projetos, a página dele se abre; em outros lugares, a janela.
  - Um projeto ainda sem sessões não tem cabeçalho na barra lateral, então esta forma e a página Projetos são os caminhos até ele (um projeto que você acabou de criar se abre sozinho).
- **De um link**: um link para um projeto em uma notificação ou na resposta de um agente, seguido a partir de outra página, também abre a janela sobre ela. (rótulo: **De um link**)
- **Pelo endereço**: digitar ou recarregar `/projects/<id>`, com uma aba depois dele se quiser, abre a página do projeto.

A página e a janela mostram as mesmas coisas:

- **O cabeçalho**, na cor do projeto: sua marca e seu nome e, abaixo deles, do que ele trata (a pasta, quando não tem descrição; um grupo diz “Reúne” e os nomes de seus projetos).
  - Na página do projeto, uma seta no canto superior esquerdo (**Todos os projetos**) vem primeiro.
  - À direita, **Nova sessão** começa uma sessão no projeto (no celular, a caneta) e **Mais** (⋯) tem o menu do projeto (veja [O menu do projeto](#the-projects-menu)).
  - A janela também tem ✕, que a fecha.
- **Suas abas**: **Visão geral**, **Arquivos**, **Jogo** (em projetos individuais), **Memória**, **Habilidades**, **Agentes**, **Regras** e **Configurações** (veja [Os detalhes de um projeto](#a-projects-details)).

**Na página do projeto**, a seta volta para a página Projetos, e o botão Voltar do navegador também; não há ✕. A aba em que você está fica no endereço da página (`/projects/<id>/files`, `/projects/<id>/memory`…), então recarregar ou usar um link a mantém.

Uma pasta que você abre na aba **Arquivos** também fica no endereço, e Voltar sai dela. Um link ali para outro projeto (um que um grupo reúne) abre a página desse projeto. Excluir o projeto leva você de volta à página Projetos.

**A janela** se fecha com ✕, com Esc ou com um clique na página escurecida fora dela. Ir para outra página também a fecha: abrir um documento da aba **Arquivos**, por exemplo, ou seguir um link. No celular, a janela ocupa a tela. Esc fecha primeiro um menu ou uma caixa de diálogo sobre a janela, e depois a janela.

## Encontrar todos os seus projetos

Abra **Projetos** na barra de ícones ou acesse [/projects](/projects). No celular, procure o ícone nas ferramentas da barra lateral. Em uma tela larga, a lista continua ao lado do projeto aberto. Selecione o nome para abrir a **Visão geral** ou **Todos os projetos** para ver os cartões e as **Sessões recentes**. O número ao lado de cada nome indica quantas sessões o projeto tem.

![A página Projetos: um cartão para cada projeto, com suas sessões, arquivos, trabalho recente e o que custaram suas últimas semanas](images/projects-list.webp)

- **Novo projeto** cria um (veja [Criar um projeto](#make-a-project)). O ▾ dele tem **Novo projeto** e **Novo grupo de projetos…**, que precisa de dois projetos para reunir (veja [Criar um grupo](#make-a-group)).
- **Encontrar um projeto** filtra os cartões enquanto você digita, por nome, descrição e pasta.
- O botão ao lado os ordena: **Atividade recente** (o projeto em que se trabalhou mais recentemente primeiro, a ordem usual), **Nome** ou **Mais sessões**. Este navegador guarda sua escolha.

Cada cartão mostra:

- **Grupo** para um grupo, e **Do Claude Code** ou **Do Codex** para um projeto que o Hydor encontrou (veja [Projetos encontrados no Claude Code e no Codex](#projects-found-in-claude-code-and-codex));
- seu nome, do que ele trata (um grupo diz “Reúne” e os nomes de seus projetos) e sua pasta;
- **Sessões**, **Arquivos mantidos** e **Documentos** com suas quantidades. Selecione um número para abrir a lista de sessões, **Arquivos** ou **Memória** com o filtro de documentos. O cartão também mostra as habilidades do projeto e com quantas pessoas você o compartilha.
- “2 em andamento” enquanto suas sessões estão trabalhando, e um ponto quando uma sessão terminou desde a última vez que você olhou;
- quando ele esteve em atividade pela última vez, pequenas barras com as mensagens das últimas quatro semanas e quanto os tokens dessas semanas custariam a preços de API, como “$12,40” (aponte para ver quantos tokens são; veja [Como os custos são estimados](/guide/usage#how-costs-are-estimated)).

O lápis inicia uma sessão no projeto. **Mais** (⋯) abre o menu do projeto.

- **Abrir a pasta em Arquivos** e, no app para computador, **Mostrar no Finder**, **Mostrar no Explorador de Arquivos** ou **Mostrar na pasta**.
- **Só as sessões dele na barra lateral**.
- **Compartilhar com pessoas**.
- **Enviar para outra máquina…**, quando você tiver outra máquina (veja [Enviar um projeto para outra máquina](#send-a-project-to-another-machine)).
- **Excluir o projeto** (veja [O menu do projeto](#the-projects-menu)).

Um projeto mantido em sincronia com uma cópia em outra máquina mostra seu estado no cartão, em uma linha como “Em sincronia com GPU box · há 2 min”.

Clique em qualquer outro lugar de um cartão para abrir a página própria do projeto, com uma seta de volta para todos os projetos (veja [Abrir os detalhes de um projeto](#open-a-projects-details)). Solte arquivos do seu computador em um cartão para colocá-los na pasta do projeto.

Abaixo dos cartões, **Pastas em que você trabalha** lista as pastas em que suas sessões trabalharam recentemente e que ainda não pertencem a nenhum projeto (veja [Pastas em que você trabalha, ainda sem projeto](#folders-you-work-in-not-in-a-project-yet)). **Criar projeto** em uma delas abre a janela **Novo projeto** com essa pasta escolhida; ✕ (**Não é um projeto: parar de sugerir**) a tira da lista para sempre. A lista fica de fora enquanto você busca.

Sem nenhum projeto ainda, a página explica o que é um projeto e oferece **Novo projeto**. Uma busca sem resultados informa isso.

## Criar um projeto

A janela **Novo projeto** pede um nome e o lugar para onde vão os arquivos do projeto; o resto é opcional.

![A janela Novo projeto: nome e cor, para onde vão os arquivos dele e Mais opções](images/projects-new.webp)

1. Abra a janela por qualquer um destes caminhos:
   - Na página Projetos, clique em **Novo projeto** (veja [Encontrar todos os seus projetos](#find-all-your-projects)).
   - Na barra lateral, clique no **+** no fim do título **Projetos** (ele aparece quando você aponta para o título, e fica sempre visível em uma tela de toque) e escolha **Novo projeto…**.
   - O botão de filtro da barra lateral (**Filtrar e agrupar sessões**) também tem **Novo projeto…**, assim como o menu de pastas da tela inicial, ao lado do título **Projetos** (veja [Começar uma sessão em um projeto](#start-a-session-in-a-project)).
   - O título de uma pasta na barra lateral tem **Transformar em projeto**, assim como cada pasta em **Pastas em que você trabalha** na página Projetos (veja [Pastas em que você trabalha, ainda sem projeto](#folders-you-work-in-not-in-a-project-yet)).
2. Preencha a janela:
   - **Nome**: como você chama o projeto, por exemplo “Imposto de renda 2026”, “O jardim” ou “Tese”. Até 60 caracteres. É o único campo obrigatório.
     - O quadrado ao lado é a marca do projeto, na cor que ele terá: clique nele para escolher outra das oito cores (âmbar, azul, verde, rosa, violeta, verde-azulado, laranja, ardósia). Se você não escolher nenhuma, os projetos recebem as cores em sequência.
   - **Para onde vão os arquivos dele**: escolha uma das duas opções.
     - **Em uma pasta nova** (a escolha usual): o app cria para o projeto uma pasta própria, com o nome dele.
     - **Em uma pasta que já tenho**: um projeto ou uma pasta de documentos neste computador, que continua onde está.
       - Abaixo dela, **Usados recentemente, ainda em nenhum projeto** mostra pastas em que suas sessões trabalharam recentemente, como opções de um toque; ou clique em **Escolher uma pasta…** e encontre uma pelo nome ou digite o caminho dela.
       - Se você escolher a pasta com o nome ainda vazio, o nome da pasta passa a ser o do projeto. **Alterar** escolhe outra.
3. Se quiser, clique em **Mais opções** para ver o restante (um ponto ao lado indica que algo ali está preenchido):
   - **Do que se trata**: uma linha exibida sob o nome. Até 300 caracteres.
   - **Diretrizes dos agentes**: o que todo agente do projeto deve seguir, como para quem é o trabalho, como trabalhar e o que ter em mente: “Valores em EUR. Sou autônomo na Grécia.” Até 20.000 caracteres. Veja [Diretrizes dos agentes](/guide/guidelines).
   - **Outras pastas que ele usa**: outras pastas suas com que os agentes dele trabalham, no lugar onde estão; nada é copiado. **Adicionar uma pasta** adiciona uma, até 12; ✕ tira uma de novo.
4. Ative **Um agente para ele** para que seja criado um agente para o projeto (veja [Agentes](#agents)); ele começa desativado.
5. Clique em **Criar o projeto**, ou pressione Enter no campo de nome.

Uma pasta nova vai para uma pasta **Projetos** onde ficam as pastas de tarefa: “Imposto de renda 2026” fica em `~/Hydor/Projects/taxes-2026`, a menos que você tenha movido as pastas de tarefa para outro lugar (veja [Mover as pastas de tarefa](/guide/agents#move-task-folders)). Se esse nome já estiver em uso, o app acrescenta `-2`, `-3` e assim por diante.

Se você criar o projeto pela página Projetos, a página do novo projeto se abre. Se criar pela barra lateral, os detalhes dele se abrem em uma janela sobre a página em que você está. Se criar pela tela inicial, o novo projeto fica escolhido para a sessão que você está prestes a começar.

Duas outras coisas são definidas depois na aba **Configurações** do projeto: o agente com que as sessões dele começam e os projetos que ele reúne. Suas notas, wiki e documentos ficam na aba **Memória**, as habilidades na aba **Habilidades**, e mais pastas na aba **Arquivos** (veja [Detalhes de um projeto](#a-projects-details)).

### Um projeto para uma pasta que você já tem

Na janela **Novo projeto**, escolha **Em uma pasta que já tenho** em **Para onde vão os arquivos dele** e depois a pasta: o projeto trabalha nela, e nenhuma pasta nova é criada. Um agente também pode fazer isso: “Crie um projeto chamado Loja para ~/code/shop”.

- As sessões que já trabalharam nessa pasta entram no projeto imediatamente.
- A pasta própria de um projeto não pode ser mudada depois que o projeto é criado, mas as pastas com que ele trabalha podem: veja [Arquivos](#files).
- Se o Hydor já criou um projeto para essa pasta (veja [Projetos encontrados no Claude Code e no Codex](#projects-found-in-claude-code-and-codex)), criar você mesmo um projeto para ela torna esse projeto seu, do jeito que você o cria agora, com seu nome, cor, descrição e diretrizes. É o mesmo projeto, com as mesmas sessões, e ele deixa de indicar onde foi encontrado.

### Projetos encontrados no Claude Code e no Codex

O Hydor lista as sessões que você teve no Claude Code e no Codex fora do Hydor: em um terminal, no VS Code, no app de desktop do Claude ou no app do Codex (veja [A lista de sessões](/guide/start#the-session-list)). As pastas em que você trabalha com eles agora viram projetos do Hydor sozinhas, e seu trabalho lá fica esperando por você como um projeto, com suas sessões.

- **Quando uma pasta vira projeto**: quando pelo menos duas sessões que você mesmo começou no Claude Code ou no Codex trabalharam nela, em um terminal, no VS Code, no app de desktop do Claude ou no app do Codex.
  - Sessões executadas por um script ou outro programa (como `codex exec` ou o Agent SDK), sessões que um agente começou para uma parte do trabalho (subagentes) e as sessões do próprio Hydor não contam.
  - Uma sessão em uma subpasta de um repositório Git conta para o repositório inteiro.
- **Projetos do próprio Codex**: os projetos que você mantém no app do Codex, incluindo as pastas que ele guarda para seus projetos do ChatGPT, viram projetos assim que uma sessão trabalha em uma das pastas deles. O projeto recebe o nome que o Codex dá a ele, a primeira pasta como pasta própria do projeto e as outras pastas como as pastas com que o projeto trabalha.
- **O que fica de fora**: sua pasta pessoal; pastas ocultas (exceto as pastas dos projetos do próprio Codex); pastas temporárias; as pastas que o app cria para si mesmo (pastas de tarefa, execuções de apps, worktrees e seus dados); pastas que você marcou como **Não é um projeto**; e pastas que um projeto já tem: a própria pasta dele, uma com que ele trabalha ou uma pasta dentro delas.
- **Quando**: depois que o Hydor lê suas sessões ao iniciar, e então cerca de um minuto após novas sessões aparecerem.
- **Seu nome**: o nome que você deu à pasta na barra lateral (**Renomear**), senão o nome do projeto do Codex, senão o nome da própria pasta. Se um projeto já tem esse nome, o nome da pasta acima vem na frente (“client/app”), depois um número.
- **Na barra lateral**: o grupo dele é o grupo do projeto, com sua marca e nome e, depois do nome, as marcas dos programas em que foi encontrado.
  - Aponte para o nome, ou abra o **⋯** do título, para ver de onde vieram as sessões dele (**Iniciada fora do Hydor**), como no grupo de uma pasta.
  - Os detalhes dele se abrem como os de qualquer projeto (veja [Abrir os detalhes de um projeto](#open-a-projects-details)); eles não dizem onde o projeto foi encontrado.
- **Um projeto como qualquer outro**: a pasta própria dele é a pasta onde aquelas sessões rodaram, e nada é movido nem copiado.
  - Ele tem documentos, habilidades, diretrizes, um agente, arquivos e compartilhamento como qualquer projeto, e você pode renomeá-lo, descrevê-lo ou excluí-lo.
  - As habilidades do próprio Claude Code na pasta `.claude/skills` aparecem na aba **Habilidades** como antes, e o CLAUDE.md ou AGENTS.md da própria pasta continua sendo lido pelos agentes como antes.
- **Se você o excluir**, o Hydor não o cria de novo, e você ainda pode criar você mesmo um projeto para essa pasta (veja [Excluir um projeto](#delete-a-project)).

Para ver quais projetos vieram desse jeito, procure as marcas dos programas depois do nome de um projeto na barra lateral, ou pergunte a um agente.

### Pastas em que você trabalha, ainda sem projeto

Uma pasta em que duas ou mais das suas sessões trabalham, e que nenhum projeto tem ainda, tem um grupo próprio na barra lateral, em **Projetos**, com o nome da pasta. Aponte para o título dela e abra o **⋯** para encontrar **Transformar em projeto**: a janela **Novo projeto** se abre com essa pasta escolhida e o nome preenchido. O mesmo menu tem **Renomear**, **Usar o nome da própria pasta** (depois que você a renomeou) e **Abrir em Arquivos**.

Quando você cria um projeto para uma pasta por conta própria (ou pela janela **Novo projeto**), as pastas em que suas sessões trabalharam recentemente, nos últimos 90 dias, ou em que alteraram arquivos enquanto trabalhavam em outro lugar, e que nenhum projeto tem ainda, aparecem em **Usados recentemente, ainda em nenhum projeto**, e um toque escolhe uma (veja [Criar um projeto](#make-a-project)).

A página Projetos lista as mesmas pastas abaixo dos cartões, como **Pastas em que você trabalha**, cada uma com **Criar projeto** (veja [Encontrar todos os seus projetos](#find-all-your-projects)). As mais usadas e mais recentes vêm primeiro. Uma pasta dentro de um projeto mantido no Git conta como o projeto inteiro.

As pastas em que você trabalha com o Claude Code e o Codex viram projetos sozinhas, então estas são, na maioria, pastas em que você trabalhou pelo Hydor. Sua pasta pessoal, pastas ocultas, temporárias e as pastas que o app cria para si mesmo (pastas de tarefa, execuções de apps, worktrees) nunca são sugeridas.

Quando um projeto passa a ter uma pasta, como pasta própria ou como uma das pastas com que trabalha, a pasta sai dessa lista. Para impedir que o Hydor crie sozinho um projeto de uma pasta, peça a um agente: ele mantém uma lista de pastas que não são projetos, e excluir um projeto adiciona a pasta dele a essa lista (veja [Excluir um projeto](#delete-a-project)).

## Começar uma sessão em um projeto

Você começa uma sessão em um projeto a partir do próprio projeto, ou escolhendo-o na tela inicial.

![O menu de pastas da tela inicial: os projetos em uso mais recente, depois as pastas e uma nova pasta de tarefa](images/projects-start.webp)

Há duas maneiras:

- **A partir do projeto**: clique na caneta no fim do título dele na barra lateral, ou em **Nova sessão** no topo dos detalhes dele (em um celular, a caneta). A tela inicial se abre com o projeto escolhido e com o que você escolheu nele antes; se você ainda não escolheu nada ali, com o agente dele, quando houver um.
- **Pela página inicial**, abra **Pasta** ou o projeto atual na caixa de mensagem. O menu tem duas listas curtas e um último item.
  - **Projetos**: os cinco em uso mais recente (e o escolhido, se não estiver entre eles), cada um com sua marca, seu nome e sua pasta. **Nova**, ao lado do título, cria um projeto e o escolhe.
  - **Pastas**: a pasta em uso e as que você usou por último.
  - **Nova pasta de tarefa**.
  - Digite parte de um nome no campo no topo para encontrar qualquer projeto ou qualquer pasta.
  - A pasta própria de um projeto nunca aparece na lista como pasta: se for encontrada pelo nome ou caminho, ou tiver sido escolhida antes na tela inicial como pasta, ela é o projeto, e a sessão trabalha no projeto.

Quando você escolhe um projeto, o chip mostra a marca e o nome dele no lugar de uma pasta, e a sessão trabalha na pasta do projeto.

Se você ainda não fez uma escolha para um projeto, **Opções → Agente** mostra o agente do projeto, quando houver, ou **Geral**. O agente do projeto pode sugerir um programa, um modelo e permissões. Se você já fez uma escolha para esse projeto, ela é exibida. Você pode alterar essas configurações antes de digitar sua mensagem e clicar em **Início**.

Cada projeto guarda suas próprias escolhas na tela inicial: programa, modelo, esforço, permissões, agente, memória, limite de gastos, **Confidencial** e **Novo worktree** (veja [O que a tela inicial lembra](/guide/sessions#what-the-start-page-remembers)). A tela inicial lembra o projeto para a sua próxima sessão, em qualquer dispositivo que você use. Para trabalhar fora dele de novo, escolha uma pasta ou **Nova pasta de tarefa** no mesmo menu. Se um projeto que você tinha escolhido for excluído, a tela inicial mantém a pasta dele, mas não o projeto.

Em um celular, o menu se abre como uma folha na parte de baixo da tela, com o título “Projeto ou pasta para trabalhar”, e o teclado só aparece quando você toca no campo.

Quando a pasta do projeto é um repositório Git, o fim do menu oferece **Novo worktree**, como para qualquer pasta em um repositório: a sessão então trabalha em um branch próprio, em uma cópia separada do repositório (veja [Sessões](/guide/sessions)). As sessões que você começa por voz no modo mãos livres começam no lugar escolhido por último na tela inicial, com as escolhas dele (veja [Documentos, imagens, vídeos e voz](/guide/documents-voice)).

## Mover uma sessão para outro projeto

Uma sessão que você começou em um projeto, ou em nenhum, pode passar a pertencer a outro. Na barra lateral, abra o menu da sessão (**⋯** ou clique com o botão direito) → **Mover para o projeto** e escolha o projeto (uma caixa de busca aparece a partir de oito projetos; aquele em que ela está tem um visto), ou **Nenhum projeto**. Ou arraste a linha dela para o título de um projeto na lista. Uma linha no menu diz: “Ela continua trabalhando na pasta dela: só o projeto muda.”

![O menu de uma sessão com Mover para o projeto aberto: os projetos para escolher e Nenhum projeto](images/projects-move.webp)

O que muda e o que não muda:

- **O projeto dela muda**, então, a partir da próxima mensagem, a sessão segue as diretrizes do novo projeto e recebe os documentos, as habilidades e o que as sessões anteriores do projeto aprenderam. O histórico da própria sessão continua como estava.
- **A pasta de trabalho dela não muda**: os arquivos que ela cria continuam indo para onde ela trabalhava. Para trabalhar na pasta do novo projeto, comece uma sessão nesse projeto.
- **Ela sai da pasta dela na barra lateral**, porque uma pasta pertence ao projeto em que foi criada. Depois, coloque-a em uma das pastas do novo projeto, se quiser (veja [Organizar sessões em pastas](/guide/start#sort-sessions-into-folders)).
- **As sessões de subagentes do Hydor dela se movem com ela**, em qualquer profundidade.

Uma mensagem diz para onde ela foi, com **Desfazer**. Para mover várias sessões de uma vez, escolha-as primeiro (veja [Selecionar várias sessões](/guide/start#select-several-sessions)): o **Mover para o projeto** da barra faz o mesmo para todas elas. Em um terminal, `hydor sessions move` também faz isso (veja [O terminal](/guide/terminal)).

## Detalhes de um projeto

Abra-os como descrito em [Abrir os detalhes de um projeto](#open-a-projects-details). As abas são **Visão geral**, **Arquivos**, **Jogo** (em projetos individuais), **Memória**, **Pesquisa** (só em um projeto que tenha pesquisa: veja abaixo), **Habilidades**, **Agentes**, **Regras** e **Configurações**. Na página do projeto, **Sessões** mostra as conversas mais recentes primeiro. **Arquivos** conta uma única vez cada item mantido e cada arquivo no primeiro nível da pasta do projeto.

**Memória** e **Habilidades** têm uma contagem, exceto em um celular, onde as abas deixam as contagens de fora. Em um celular (ou em uma janela estreita), as abas que não cabem ficam em **Mais**, no fim da linha: toque nele para ver um menu com elas. Enquanto uma delas está aberta, o nome dela aparece ali no lugar de **Mais**. Cada aba aparece de imediato.

### O menu do projeto

**Mais** (⋯) no cabeçalho tem:

- **Abrir a pasta em Arquivos**: a pasta do projeto na página Arquivos.
- **Mostrar no Finder**, **Mostrar no Explorador de Arquivos** ou **Mostrar na pasta**: no app para computador, a pasta do projeto selecionada no gerenciador de arquivos do sistema (veja [Trabalhar com arquivos e pastas](/guide/files-git#work-with-files-and-folders)).
- **Só as sessões dele na barra lateral**: a lista de sessões mostra apenas as sessões do projeto, como faz o filtro da própria barra lateral (veja [Mostrar as sessões de um projeto na barra lateral](#show-one-projects-sessions-in-the-sidebar)). Escolha de novo para ver todas as sessões.
- **Notificações**: **Todos**, **Só quando precisar de mim** ou **Nenhum** para todas as sessões do projeto, cada opção por uma hora, até amanhã de manhã ou até você mudar (veja [Silenciar uma sessão ou um projeto](/guide/inbox#mute-a-session-or-a-project)). O mesmo menu está no título do projeto na barra lateral.
- **Compartilhar com pessoas**: convide alguém (um orientador, um aluno) para ver o projeto e comentar os documentos dele por um link próprio (veja [Compartilhar um projeto com pessoas](#share-a-project-with-people)).
- **Enviar para outra máquina…**: copie o projeto para outra máquina que use o Hydor, mova-o para lá, mantenha-o sincronizado com uma cópia de lá, ou vincule-o ao projeto da mesma pasta de lá quando as duas máquinas já tiverem essa pasta (veja [Enviar um projeto para outra máquina](#send-a-project-to-another-machine)).
  - Aparece quando você tem outra máquina em [Configurações → Máquinas](/settings?s=machines) ou, nas páginas da própria máquina, enquanto uma máquina que usa esta estiver conectada (veja [Enviar para uma máquina que usa esta](#send-to-a-machine-that-uses-this-one)), e não aparece para um grupo.
- **Backup da memória…** abre a caixa de diálogo de backup e restauração deste projeto.
- **Adicionar uma máquina de sincronização…** adiciona outra máquina a partir do Hydor que mantém a sincronização. Para várias cópias, use o status da sincronização para gerenciar cada máquina.
- **Sincronizar agora** e **Parar sincronização**: só para um projeto mantido em sincronia com uma cópia, ou vinculado por uma pasta compartilhada. **Sincronizar agora** aparece na máquina que mantém o vínculo (**Sincronizar mesmo assim** no lugar dele quando uma rodada está retida), e **Parar sincronização** nas duas (veja [Manter duas cópias sincronizadas](#keep-two-copies-in-sync)).
- **Excluir o projeto** (veja [Excluir um projeto](#delete-a-project)).

### Visão geral

O projeto num relance, em cartões:

- **Jobs**, no alto, só enquanto o projeto tem [jobs](/guide/jobs) em execução ou à espera, ou servidores deixados em execução: até seis deles (três no celular), com o progresso, o tempo restante e o que eles esperam.
  - Clique em um para abrir o painel dele, com os detalhes e a saída; o menu ⋯ dele tem **Detalhes e saída**, **Abrir sessão** (**Abrir execução** para uma execução de Experimentos), **Editar etiquetas…**, e, para um job em execução, **Mover para Servidores** (ou **Mover para Em execução**) e **Parar**.
  - **Todos os trabalhos** (**Todos** e o número deles, quando há mais do que o cartão mostra) abre Jobs só com os jobs deste projeto (veja [Ver os jobs de um projeto](/guide/jobs#see-one-projects-jobs)).
  - O cartão de um grupo também tem os jobs dos projetos dele.
- **Sessões**: as sessões do projeto (começadas nele, ou trabalhando na pasta dele, no Hydor, no Claude Code ou no Codex), com a que trabalhou mais recentemente em primeiro lugar.
  - Cada uma tem o ícone do agente, o título, o que está fazendo enquanto executa (**Em andamento**, **Precisa de você**, **Pronto**; não no celular) e há quanto tempo trabalhou. Clique em uma para abri-la.
  - Com mais de seis, **Todos** mostra o resto.
  - Sem nenhuma ainda, o cartão diz que uma nova sessão trabalha na pasta do projeto, com as diretrizes, os documentos e as habilidades dele, e tem **Nova sessão**.
- **Arquivos**: os arquivos mais novos do projeto, até seis, como blocos com as imagens deles: o que foi guardado no projeto (páginas, documentos, slides, imagens…) e os arquivos no topo da pasta dele, com o alterado por último primeiro (o arquivo de uma coisa guardada aparece uma só vez, como a própria coisa).
  - Clique em um para abri-lo. **Todos os arquivos** abre a aba **Arquivos**.
  - O cartão só aparece enquanto o projeto tem arquivos.
- **Uso** (ao lado deles, no alto; embaixo deles no celular), assim que o projeto tem sessões: quanto os tokens das sessões dele custariam a preços de API (**Custo da API (est.)**), quantos tokens elas leram e escreveram, e até cinco dos modelos dele, o mais caro primeiro, cada um com o custo, uma barra com a participação e os tokens.
  - **30 dias** ou **Todo o período** escolhe o intervalo, e este navegador guarda sua escolha.
  - **Ver em Atividade** abre a página Atividade só para este projeto (veja [Ver o que os agentes fizeram ao longo do tempo](/guide/usage#see-what-the-agents-did-over-time)).
- **Compartilhado com** (ao lado deles, embaixo deles no celular), depois que você compartilha o projeto com alguém: cada pessoa, com as iniciais e o que fez por último (“Comentou em “Capítulo 3” · há 2 h”, “Ainda não abriu”). Clique em uma, ou em **Participação**, para ver e mudar com quem ele é compartilhado (veja [Compartilhar um projeto com pessoas](#share-a-project-with-people)).
- **Todas as sessões daqui** (ao lado deles, embaixo deles no celular): o que toda sessão do projeto recebe.
  - **Pasta**: a pasta dele, e com quantas outras ele trabalha (clique para abrir a aba **Arquivos**).
  - **Diretrizes**: o começo das diretrizes dele (clique para abrir **Configurações**).
  - **Memória**: o que ele lembra, em uma linha: “12 notas · 8 artigos · 5 documentos”, com os artigos só enquanto a memória wiki dele está ativada (clique para abrir a aba **Memória**).
  - **Habilidades**: quantas ele tem próprias.
  - **Começa como**: o agente dele.
- **Os projetos que ele reúne**, para um grupo: cada projeto dele, com quantas sessões tem. Clique em um para abri-lo.
- **De onde veio**, embaixo da pasta em **Todas as sessões daqui**, para um projeto enviado de outra máquina: “Copiado de laptop · 27 nov” ou “Movido de laptop · 27 nov”. Um projeto mantido em sincronia, ou vinculado por uma pasta compartilhada, diz isso embaixo do nome dele (veja [Ver e controlar a sincronização](#see-and-control-the-syncing)).

### Arquivos

Os arquivos do projeto: as coisas guardadas nele, a pasta dele e as outras pastas com que ele trabalha. A aba mostra uma pasta como a [página Arquivos](/guide/files-git#browse-a-folder) faz: abrir, selecionar vários, arrastar, e o menu de cada bloco ou linha. Um arquivo abre em uma janela sobre a página.

![A aba Arquivos de um projeto: as pastas com que ele trabalha, o que ele guardou e os arquivos da pasta dele como blocos com as imagens](images/projects-files.webp)

- Sobre a pasta, um chip para cada uma: a pasta do próprio projeto, com o nome do projeto, e cada pasta com que ele trabalha, com o nome dela. Clique em um para mostrá-la.
- **Anexar uma pasta** adiciona uma pasta sua para o projeto trabalhar, onde ela está: encontre-a pelo nome ou digite o caminho. Nada é copiado. Até 12.
- ✕ no chip de uma pasta a deixa fora do projeto; a pasta em si continua como está. A mensagem tem **Desfazer**.
- **Abrir em Arquivos** abre a pasta na página Arquivos. No app para computador, **Mostrar no Finder**, **Mostrar no Explorador de Arquivos** ou **Mostrar na pasta** (no menu do projeto) a mostra no gerenciador de arquivos do sistema.

**Blocos e lista.** Os arquivos aparecem como blocos com imagens, a menos que você mesmo tenha escolhido **Como lista** (a chave no fim da barra guarda sua escolha neste navegador). Cada bloco tem uma imagem no alto, um pequeno selo com o tipo para documentos e semelhantes (PDF, Word, Planilha, Slides, Notebook…), o nome e quando mudou (“Alterado há 2 h”); o ⋯ dele aparece quando você aponta para ele.

A imagem do bloco depende do arquivo:

| Arquivo | A imagem dele |
|---|---|
| Imagens | a própria imagem |
| Vídeos | um quadro |
| PDFs | a primeira página |
| Arquivos Word, PowerPoint, Excel e OpenDocument | a primeira página, slide ou células |
| Páginas da web e notebooks | como ele abre |
| Arquivos de texto, Markdown, código, CSV e JSON | as primeiras linhas |
| Qualquer outra coisa | o ícone do tipo dele |

A lista mostra as imagens como miniaturas no lugar dos ícones (veja [Navegar por uma pasta](/guide/files-git#browse-a-folder)).

**O que o projeto guarda.** Cada coisa guardada no projeto também é um arquivo próprio na pasta do projeto, com o nome do título dela: as páginas, os designs, os slides, os documentos, as planilhas, os documentos LaTeX, os notebooks e os diagramas que os agentes fizeram e você guardou, as páginas da web salvas, e as imagens, os vídeos e os sons que você guardou.

Ela aparece na grade entre os outros arquivos, na pasta em que o arquivo dela está, com um selo dizendo o que é, e um clique a abre no editor ou visualizador próprio dela (veja [Coisas guardadas também são arquivos](/guide/files-git#kept-things-are-files-too)).

Painéis, cujos cartões são ao vivo, e qualquer outra coisa sem arquivo próprio aparecem no topo da pasta do próprio projeto (não nas subpastas dela, nem nas pastas com que ele trabalha), depois das pastas e antes dos arquivos, a mais nova primeiro:

- Cada uma mostra a imagem dela e o tipo sobre ela.
- O menu ⋯ dela tem o que combina com ela, como **Editar**, **Renomear**, **Compartilhar com pessoas**, **Mover para outro projeto**, **Duplicar** e **Excluir**.
- O campo **Find in** acima deles os filtra junto com os arquivos.

O que você guarda em uma sessão sem projeto fica com essa conversa (veja [Guardar uma página](/guide/library#keep-a-page)).

**Adicionar arquivos.**

- **Enviar** na barra envia arquivos para a pasta mostrada, como estão; a seta dele (**Mais formas de enviar**) tem **Enviar arquivos** e **Enviar uma pasta**, que leva a pasta com os arquivos dela. Um arquivo Word, de planilha ou LaTeX abre nos editores do próprio app, como na página Arquivos.
- Solte arquivos ou pastas do seu computador em qualquer lugar da aba: “Solte para adicionar a “Tese”” aparece enquanto eles estão sobre ela. No celular, o **+** redondo embaixo (**Adicionar a esta pasta**) tem os mesmos itens.
- **Nova** tem **Nova pasta**, **Novo arquivo** e **Novo notebook**, **Enviar arquivos** e **Enviar uma pasta**.
  - Abaixo deles estão as coisas que o app faz: **Documento**, **Slides**, **Planilha**, **Página**, **Design**, **LaTeX**, **Diagrama**, **Painel** e **Imagem**. Cada uma abre a caixa de diálogo Nova para esse tipo, com este projeto escolhido (veja [Fazer uma página](/guide/library#make-a-page)).
  - Com uma pasta dentro da pasta do projeto aberta, a coisa nova é feita nessa pasta.

Para adicionar arquivos de outros lugares do app, use **Adicionar a um projeto** na página Arquivos, na janela de um arquivo ou nos cartões de arquivo de um agente: um arquivo é copiado para a pasta do projeto (ou para uma pasta que você escolher dentro dela), e uma pasta passa a fazer parte das que ele usa (veja [Adicionar arquivos a um projeto](/guide/files-git#add-files-to-a-project)).

### Jogo

Abra **Jogo** em um projeto individual. O Hydor procura motores de jogos e versões para navegador nos arquivos do projeto. Você pode conectar um editor em **Ferramentas**. Se quiser usar um serviço pago, pode configurá-lo separadamente.

O plugin **Game development** vem ativado por padrão. Suas habilidades ficam disponíveis automaticamente para os agentes. Ao iniciar o agente, o Hydor carrega as ferramentas MCP do plugin se você pediu ao agente para criar um jogo ou se o Hydor identificou o projeto atual como um projeto de jogo. Se você desativar ou remover o plugin em **Plugins**, o Hydor mantém sua escolha.

- Em **Reproduzir**, abra uma versão para navegador ou crie um jogo de exemplo em HTML com Phaser (2D) ou Three.js (3D). Cada exemplo carrega seu motor pela CDN do jsDelivr. Use **Salvar alterações** para manter a velocidade e a semente do exemplo. Você pode desfazer a alteração enquanto a prévia estiver aberta.
- Quando o jogo informa seu estado, você pode pausar e avançar quadro a quadro. Clique em **Gravar** para gravar seus comandos, jogue e depois clique em **Parar de gravar** e **Salvar teste**. Restaurar um ponto de controle recupera apenas o estado do jogo em execução.
- Em **Testes**, reproduza um teste salvo na versão original do jogo para ver se os objetos da cena correspondem aos da gravação no último quadro.
- Em **Recursos**, visualize modelos glTF ou GLB com recursos incorporados, divida uma folha de sprites em quadros e sobreponha o quadro anterior como referência. Você também pode testar shaders de fragmentos e reproduzir áudio ou vídeo. Nas cenas e nos prefabs do Godot e do Unity em formato de texto, selecione um objeto para ver as propriedades.
- Em **Design**, crie ou abra `GAME.md` para registrar os controles, as referências visuais e os objetivos dos testes de jogo.

### Memória

O que o projeto lembra, em uma só lista: as notas dele, os artigos da wiki dele, os documentos dele e as descobertas dele. Uma caixa de busca no alto procura em tudo de uma vez, **Adicionar** inclui uma nota, arquivos ou uma pasta para manter atualizada, e os chips **Todos**, **Notas**, **Wiki**, **Documentos** e **Descobertas** estreitam a lista.

Clique em uma linha para abri-la à direita (no celular, ela toma o lugar da lista). Um link para um chip abre o projeto nele, e os endereços das antigas abas Knowledge e LLM Wiki também.

![A aba Memória de um projeto: as notas, os artigos da wiki, os documentos e as descobertas dele em uma só lista](images/projects-memory.webp)

- **Notas**: as notas de memória que os agentes guardaram sobre o projeto, como [Configurações → Memória](/settings?s=memory) as lista, com o perfil do projeto primeiro. São os fatos curtos com que toda sessão do projeto começa (veja [Memória](/guide/memory)).
- **Wiki**: os artigos e as fontes da memória wiki do projeto, para ler. Os agentes a escrevem; você a lê aqui. O menu **⋯** tem os jobs dela e **Atualizações da wiki…** (veja [Memória wiki](/guide/wiki-memory#a-projects-memory-tab)).
- **Documentos**: os documentos próprios do projeto, que só as sessões dele pesquisam, e as pastas que ele mantém atualizadas. Veja [Dar documentos próprios a um projeto](#give-a-project-documents-of-its-own).
  - Documentos novos e alterados também atualizam as notas e a wiki do projeto enquanto a Memória wiki e **Aprender com novos documentos** estão ativadas (veja [Aprender com novos documentos](/guide/wiki-memory#learn-from-new-documents)).
  - Um projeto com mais documentos do que a wiki dele lê (100 no início) faz a wiki ler os fixados, os que os agentes mais usaram e os mais novos, até esse número, e o chip diz isso: “A wiki dele lê 100 dos 240 documentos: os fixados, os mais usados e os mais novos. Os agentes pesquisam todos.”
  - Clique em um documento e ative **Ler na memória wiki** para fixá-lo (veja [Quando um projeto tem documentos demais](/guide/wiki-memory#when-a-project-has-too-many-documents)).
- **Descobertas**: o que o projeto tentou e no que deu, becos sem saída incluídos, cada uma com o veredito e as evidências (veja [Descobertas](/guide/memory#findings-what-was-tried-and-what-came-of-it)).

### Pesquisa

Um projeto que tem pesquisa ganha esta aba, depois de **Memória**, assim que houver algo (testes de um comando não contam):

- execuções de [Experimentos](/guide/experiments) iniciadas na pasta do projeto ou dentro dela,
- uma [descoberta](/guide/memory#findings-what-was-tried-and-what-came-of-it) do projeto, ou
- uma [avaliação](/guide/experiments#evaluations-keeping-score-the-same-way) na pasta dele (uma evolução pertence à sua avaliação).

A aba é um resumo da manhã sobre o que seus agentes fizeram e o que precisa de você, de cima para baixo. Ela se atualiza sozinha enquanto você olha, quando as execuções mudam e a cada meio minuto.

![A aba Pesquisa de um projeto: o que aguarda você, o que aconteceu recentemente e em que pé está cada avaliação](images/projects-research.webp)

- **Aguardando você**: cartões, no máximo três, depois **N mais**; sem nada, "Nada está aguardando você." O que segura execuções (execuções retidas no seu limite de horas de GPU dos agentes, depois arquivos selados que diferem) vem primeiro, depois o resto, do mais novo para o mais antigo.
  - **Execuções retidas no seu [limite de horas de GPU dos agentes](/guide/experiments#what-agents-may-use-gpu-hours)**: "3 execuções aguardam: os agentes usaram as 100 horas de GPU que você permite em sete dias", com **Deixar executar** (essas execuções, além do limite) e **Alterar o limite…**. Uma busca retida nesse limite tem um cartão próprio, com **Deixar executar** (a busca inteira) e **Abrir**.
  - Uma pergunta, aprovação ou formulário que um agente do projeto fez: a pergunta, quando foi feita e em qual sessão. Uma pergunta com algumas opções únicas mostra-as como botões que a respondem na hora; **Responder na sessão** abre a sessão para qualquer outra resposta.
  - Um objetivo que aguarda você (suas verificações para concordar, algo que só você pode dar, uma pausa, uma pergunta): **Responder na sessão** ou **Abrir a sessão**.
  - **Os arquivos selados de uma avaliação diferem**: quantos arquivos, com **Ver o que mudou** (a lista de mudanças da própria avaliação, onde você pode restaurá-los ou selar de novo).
  - **Medir a linha de base de uma avaliação** que não tem nenhuma: **Medir a linha de base** coloca as execuções dela na fila, como na página da avaliação; **Abrir** mostra a avaliação.
  - **Executar o teste final?** quando um objetivo atingiu sua pontuação e o teste final da avaliação não foi executado desde então: **Executar o teste final…** pergunta como a página da avaliação faz antes de qualquer coisa começar; **Ainda não** oculta o cartão até a avaliação ter uma nova melhor pontuação. Os agentes nunca executam o teste final nem veem seus números.
  - **Uma busca que o app pausou** (uma evolução, com o motivo): **Retomar** continua, **Abrir** mostra a busca.
- **Desde a última vez que você olhou**, com quando foi isso à direita; na primeira visita, **Os últimos sete dias**. Do mais novo para o mais antigo, seis linhas, depois **Mostrar N mais**, sob os nomes dos dias quando abrange mais de um dia.
  - Descobertas registradas desde então (com o veredito como em Memória; clique em uma para lê-la lá).
  - As execuções que terminaram desde então: uma linha para cada experimento, com o nome do seu título quando tem um; e mais uma, com **Ver as execuções**, quando várias falharam pelo mesmo motivo: "4 execuções ficaram sem memória com lotes de 4096, a mesma configuração todas as vezes".
  - Buscas que tentaram mais versões, rodadas que um objetivo concluiu e uma nova melhor pontuação.
  - Uma execução que falhou e foi iniciada de novo por uma tentativa que depois terminou não precisa de atenção: a linha do experimento dela diz "2 falharam e foram iniciadas de novo", e ela não está entre as falhas.
  - Execuções arquivadas ficam de fora aqui e no resto da aba.
  - O que é novo continua marcado durante esta visita; a próxima visita começa a partir de agora.
- **Em que pé está**, para cada avaliação do projeto (chips alternam entre elas, a pontuada por último primeiro): como a melhor se compara à linha de base, nas palavras da própria avaliação, e se o teste final foi executado, depois um gráfico de todas as pontuações ao longo do tempo.
  - O gráfico tem um ponto para cada pontuação, a melhor até agora como uma linha em degraus, a linha de base tracejada, pontuações com falha como pequenas marcas vermelhas na parte inferior, cada degrau nomeado pelo que foi medido (o título do commit, senão o branch; no celular, só a melhor atual).
  - Clique em um ponto para ver aquela pontuação. Um degrau só recebe nome quando o nome cabe, e um nome longo é cortado.
  - Abaixo dele: **Melhor**, **Linha de base**, **Pontuações** e **Descobertas** (clique nela para abri-las em Memória).
  - Um projeto sem avaliação mostra "Este projeto ainda não tem como acompanhar pontuações", com **Nova avaliação…** (o editor de avaliação, para esta pasta) e **Pedir a um agente para criar uma** (uma nova sessão no projeto com o pedido escrito, não enviado).
- **Em execução e aguardando**, com um link para **Experimentos**: as execuções do projeto que estão em andamento (quanto falta, e cerca de quanto tempo resta onde o app sabe) e que aguardam (por uma GPU, uma vaga livre, a fila do cluster ou a noite; "começa por volta das 14:20" onde o app consegue dizer), buscas e objetivos em andamento.
  - Mais de quatro linhas se reduzem a contagens como "9 execuções aguardam uma GPU".
- **Esta semana**: horas de GPU das execuções do projeto nos últimos sete dias (GPUs vezes horas de execução) e quanto os modelos das sessões dele custam a preços de API, com quantas sessões.
  - Quando você [limita as horas de GPU dos agentes](/guide/experiments#what-agents-may-use-gpu-hours), as horas mostradas passam a ser o que as execuções de todos os agentes neste computador usaram desse limite ("61 de 100 horas de GPU"), com uma barra fina.

### Habilidades

Todas as habilidades que as sessões do projeto recebem: as dele, as da sua biblioteca de habilidades e as do próprio Claude Code e do Codex, cada uma com um interruptor só para este projeto. Veja [Dar habilidades próprias a um projeto](#give-a-project-skills-of-its-own).

### Agentes

Os agentes que trabalham só neste projeto, como uma equipe: para cada um, o que o inicia (**Você pede**, e suas agendas com quando executam em seguida) e, abaixo dele, os agentes a quem ele passa trabalho, ligados por linhas.

- Clique em um agente para vê-lo ao lado do painel: onde ele trabalha, com o que pensa, o que pode fazer, quem o aciona e quanto gastou neste mês, com **Começar uma sessão** (neste projeto) e **Abrir** (a página dele).
- Abaixo do painel, **Também oferecidos aqui, de Em todo lugar** lista os agentes que trabalham em todo lugar.
- **Novo agente aqui** cria um que trabalha neste projeto (veja [Agentes](/guide/agents)).

Um projeto pode ter um agente feito para ele, com **Um agente para ele** ao criar o projeto, ou **Criar um para este projeto** nesta aba enquanto não tiver nenhum:

- Quando o projeto diz o bastante sobre si mesmo (do que se trata e suas diretrizes, ou um README ou notas do agente na pasta), o modelo auxiliar redige um agente adequado a ele, partindo do modelo do seu tipo.
- Quando diz pouco, o agente é o modelo do seu tipo, a partir do que a pasta contém ou das palavras com que foi descrito (a tabela abaixo).
- Sem nada em que se basear, é o agente de projeto padrão.

| O projeto trata de | Seu agente |
|---|---|
| Software | um engenheiro |
| Um site | um desenvolvedor web |
| Experimentos de machine learning | um pesquisador de ML |
| Dados | um analista |
| Um artigo em LaTeX | um redator de artigos |
| Artigos e relatórios para ler | um pesquisador |
| Documentos | um redator |
| Imagens e vídeos | um designer |
| Slides | um apresentador |

O agente recebe o nome do projeto (“Engenheiro da loja”) e trabalha apenas nele e na sua pasta. Novas sessões do projeto começam com ele, a menos que o projeto indique outro. Altere-o como qualquer outro agente seu. Ao criar um projeto pela página inicial, **Opções → Agente** seleciona o agente do projeto assim que ele fica pronto, a menos que você tenha escolhido outro enquanto isso.

### Regras

O que toda sessão do projeto pode fazer: as regras próprias dele, mantidas junto com as regras de todas as sessões (vale a mais rígida), em **Regras**. Escreva uma nova em **Nova regra** e pressione **Criar a regra**: o Hydor mostra de volta a regra com passos que ela pegaria e não pegaria antes de você salvar. **Testar uma regra** mostra o que as regras fariam com um passo neste projeto. Veja [Regras: o que os agentes podem fazer](/guide/sessions#rules-what-agents-may-do).

### Configurações

Tudo sobre o próprio projeto, em oito partes, cada uma com uma linha sobre para que serve:

![A aba Configurações de um projeto: nome e cor, diretrizes, notificações, como as sessões começam e memória wiki](images/projects-settings.webp)

- **O projeto**: seu **Nome** (ao lado da marca, na cor escolhida), **Do que se trata** e **Sua cor**.
- **O que todos os agentes dele seguem**: suas **Diretrizes dos agentes**, como quando você o criou.
- **Títulos das sessões do projeto**: regras em palavras para como as sessões dele são nomeadas ("Comece com o número do ticket, como PAY-123.", "Escreva os títulos em grego."), somadas às regras de [Configurações → Geral → Regras de título](/settings?s=general&find=Title%20rules) quando o modelo auxiliar dá nome a uma sessão do projeto (veja [O título de uma nova sessão](/guide/sessions#start-a-session)). Elas são salvas com o resto do formulário.
- **Notificações**: **Todos**, **Só quando precisar de mim** ou **Nenhum** para as sessões dele, e por quanto tempo (**Por uma hora**, **Até amanhã**, **Até eu alterar**). Salva na hora. A escolha da própria sessão vale mais (veja [Silenciar uma sessão ou um projeto](/guide/inbox#mute-a-session-or-a-project)).
- **Como as sessões começam**: em **Suas sessões começam como**, uma opção para tocar:
  - **O agente escolhido na página inicial** (o padrão): a página inicial mantém o agente que você escolheu no projeto, Geral até você escolher outro.
  - Um dos seus agentes, nativo ou seu. Um projeto em que você ainda não escolheu nada abre então na página inicial com esse agente.
- **Memória wiki**: se o projeto mantém uma wiki de artigos a partir dos seus documentos e do seu trabalho: **Como em Configurações (Ativado)** (ou **(Desativado)**, conforme o padrão atual), **Ativada** ou **Desativada**. Salva na hora.
  - [Configurações → Memória](/settings?s=memory&find=Wiki%20memory) tem o padrão para todos os projetos (veja [Memória wiki](/guide/wiki-memory#turn-it-on-or-off)).
  - Abaixo dela, **Mais documentos para ler na Memória wiki** é **Como em Configurações (100)** ou **Uma numeração própria**: um projeto com mais documentos que isso tem a wiki lendo só essa quantidade (os fixados, os mais usados e os mais novos), e os agentes pesquisam em todos (veja [Quando um projeto tem documentos demais](/guide/wiki-memory#when-a-project-has-too-many-documents)).
- **Pesquisável a partir de outros projetos**: um interruptor, ativado por padrão, mostrado para um projeto, não para um grupo.
  - Ativado, os agentes dos seus outros projetos podem encontrar e ler as notas, a wiki, os documentos e as conversas deste projeto quando os procuram (nunca os alteram).
  - Desativado, o projeto fica só para si, e eles não podem. As sessões dele não são afetadas e ainda podem consultar seus outros projetos.
  - Salva na hora (veja [Busca além de um projeto](/guide/memory#search-beyond-one-project)).
- **Os projetos que ele reúne**: escolha projetos aqui para transformar este projeto em um grupo (veja [Reunir projetos em um grupo](#bring-projects-together-in-a-group)).

Assim que você muda algo, uma barra diz **Alterações não salvas**, com **Desfazer alterações** e **Salvar**; ela fica à vista enquanto você rola a página. No fim, **Excluir o projeto** diz o que permanece, com o botão dele.

## Dar habilidades próprias a um projeto

Habilidades são métodos escritos que os agentes carregam quando uma tarefa pede (veja [Habilidades](/guide/skills)). Sua biblioteca de habilidades chega a todas as sessões; um projeto também pode ter habilidades próprias, que só as sessões dele recebem: como o trabalho dele é feito, passo a passo. “Citar em APA 7 e conferir todos os DOIs” para uma tese, por exemplo, ou “ingredientes em gramas, depois passos numerados” para um livro de receitas da família.

Ele também pode ativar ou desativar qualquer habilidade para as próprias sessões. As duas coisas ficam na aba **Habilidades** do projeto.

![A aba Habilidades de um projeto: primeiro as habilidades próprias dele, depois as da Biblioteca, cada uma com um interruptor para este projeto](images/projects-skills.webp)

A aba lista todas as habilidades que as sessões do projeto recebem, em grupos como em [Configurações → Habilidades](/settings?s=skills), com uma caixa de busca, **Nova habilidade**, o menu **⋯** e filtros: **Todos**, **Próprio**, **Integrado**, **Seus**, **De plugins**, **Claude Code e Codex** e **Alterada aqui**. As habilidades próprias do projeto vêm primeiro, em **Próprio**; se ainda não houver nenhuma, esse grupo diz para que elas servem, com **Nova habilidade**.

**Nova habilidade** abre uma janela com três campos e, depois, **Adicionar a habilidade**:

- **Nome**: palavras em minúsculas com hifens, como `citation-style`. Espaços e maiúsculas viram isso quando você sai do campo. Os agentes conhecem a habilidade por esse nome.
- **Quando usar**: uma linha, como “Use ao citar uma fonte na tese”. Os agentes a veem em toda sessão do projeto e só leem o resto da habilidade quando uma tarefa se encaixa.
- **A habilidade**: os passos em ordem, as verificações e os erros a evitar, em Markdown.

Para alterar uma habilidade da sua Biblioteca só para este projeto, abra-a na aba e clique em **Alterar para este projeto**: ela é copiada para o projeto com seus outros arquivos (exemplos, scripts) e a janela para alterá-la se abre. A da Biblioteca continua como está para todas as outras sessões.

Uma habilidade precisa de um nome de 2 a 64 caracteres, de uma linha sobre quando usar com pelo menos 10 caracteres e de passos com mais do que poucas palavras; a habilidade inteira tem no máximo 20.000 caracteres. Uma habilidade que pareça conter uma senha, uma chave ou um token é recusada: escreva, em vez disso, onde o segredo está guardado.

### Ativar ou desativar uma habilidade para este projeto

Toda habilidade da aba tem um interruptor no fim da linha: as da sua Biblioteca (integradas, suas e de seus plugins), as próprias do projeto e as próprias do Claude Code e do Codex. Um interruptor aqui vale só para as sessões deste projeto; os interruptores de [Configurações → Habilidades](/settings?s=skills) valem para todas as outras sessões.

- Uma habilidade com o interruptor no sentido oposto ao das Configurações mostra **Ativada aqui** ou **Desativada aqui**, e o filtro **Alterada aqui** mostra só essas. Uma habilidade desativada nas Configurações aparece como **Desativada**: ative-a para tê-la só neste projeto.
- Na janela dela, uma habilidade alterada aqui diz o que as Configurações definem para todas as outras sessões, e **Seguir Configurações** volta a isso. Voltar o interruptor à mão faz o mesmo.
- No menu **⋯**:
  - **Ativar todas as habilidades** e **Desativar todas as habilidades** ativam ou desativam todas as habilidades que a aba lista para este projeto, depois que você confirma.
  - **Seguir as configurações padrão para todas as habilidades** devolve cada habilidade ao que as Configurações definem, depois que você confirma.
  - **Alterar as configurações padrão de habilidades para todos os projetos** abre Configurações → Habilidades.
  - Ativar ou desativar todas vale para todas as habilidades da aba, inclusive as que os filtros escondem; as habilidades adicionadas depois seguem a configuração habitual, e as sessões que já estão em andamento mantêm a delas até serem iniciadas de novo.
  - Se as habilidades próprias do Codex não puderam ser lidas, a confirmação avisa, e elas ficam como estão.

Uma nova sessão no projeto recebe os interruptores como estão quando ela começa; uma que já está em andamento mantém o que tinha ao começar, embora o Custom acompanhe uma mudança nas habilidades da Biblioteca e nas próprias do projeto a partir do próximo turno.

As habilidades próprias do Claude Code e do Codex são ativadas ou desativadas para as sessões do projeto sem alterar as configurações desses agentes, e o Custom também segue esses interruptores para elas. Em Configurações → Habilidades, uma habilidade que um projeto muda para o sentido oposto avisa isso na linha dela (“Desativada em Tese”).

### A lista de habilidades de um projeto

Cada habilidade própria do projeto aparece como uma linha: o nome, quando usar e quantas vezes os agentes do projeto (e dos grupos que o reúnem) a usaram. Uma habilidade com o nome de uma da sua Biblioteca de habilidades tem o selo **No lugar da Biblioteca**: as sessões do projeto recebem essa em vez da da Biblioteca.

- Clique nela para ler a habilidade e o **Histórico** de alterações. **Alterar**, na parte de baixo dessa janela, edita o nome, quando usar e o texto: um novo nome mantém os outros arquivos, o histórico e o interruptor.
- **Remover**, na mesma janela, remove a habilidade depois que você confirma. As sessões do projeto deixam de vê-la ou voltam à habilidade da Biblioteca com esse nome. As habilidades removidas ficam listadas abaixo da lista, depois de **Removida:**: clique em uma para trazê-la de volta como era.

Em um grupo, as habilidades próprias de cada projeto que ele reúne vêm em seguida, sob o nome desse projeto: as sessões do grupo as recebem também. Altere-as nos detalhes desse projeto. As habilidades próprias do Claude Code e do Codex são listadas para a pasta do projeto: as suas e as que estão nessa pasta (as do Claude Code em `.claude/skills`).

### Como os agentes as recebem

Toda sessão do Claude Code, do Codex e do Custom iniciada no projeto recebe as habilidades dele junto com a sua Biblioteca de habilidades, como o projeto as ativa:

- **Claude Code**: no mesmo plugin chamado “hydor” (hydor:citation-style).
- **Codex**: na mesma pasta extra de habilidades.
- **Custom**: na lista de habilidades dele.

O agente também é informado de quais habilidades são próprias do projeto e de que deve usar uma quando ela se encaixar na tarefa. O Custom recebe uma habilidade que você adiciona ou altera a partir do próximo turno; o Claude Code e o Codex, a partir da próxima sessão.

As habilidades ficam guardadas na pasta de dados do app, não na pasta do projeto, então seus arquivos continuam como estão. As sessões de um grupo também recebem as habilidades dos projetos que ele reúne (veja [O que as sessões de um grupo recebem](#what-sessions-in-a-group-get)).

### Habilidades que os agentes propõem em um projeto

Depois de uma tarefa que deu trabalho de verdade, um agente pode propor guardar o método dele como habilidade, ou melhorar uma que seguiu, e você aprova, edita ou dispensa a proposta (veja [Aprovar, editar ou dispensar uma habilidade proposta](/guide/skills#approve-edit-or-dismiss-a-proposed-skill)). Quando a sessão está em um projeto, o cartão pergunta onde guardá-la, em **Manter para**:

- **Todas as sessões**: na sua Biblioteca de habilidades, como fora de um projeto;
- o nome do projeto: só nas habilidades do projeto. Para uma melhoria em uma habilidade da Biblioteca, o projeto ganha uma versão própria com a mudança, e a da Biblioteca continua como era.

O agente sugere uma das duas; você escolhe antes de aprovar. Uma melhoria em uma habilidade própria do projeto não tem escolha: ela continua sendo do projeto.

## Alterar um projeto

Abra os detalhes do projeto, vá à aba **Configurações**, mude o que quiser e clique em **Salvar**. As sessões que você começar no projeto a partir daí recebem o novo nome, a nova descrição e as novas diretrizes. Um novo agente aplica a mudança na próxima vez que você escolher o projeto na página inicial ou clicar em **Nova sessão** nos detalhes dele. A pasta do projeto continua a mesma: ela não pode ser movida para outra pasta.

## Excluir um projeto

1. Abra os detalhes do projeto e clique em **Mais** (⋯) no topo, ou vá à aba **Configurações** dele.
2. Clique em **Excluir o projeto**.
3. O app pergunta “Excluir o projeto *nome*?” Clique em **Excluir**. Para um projeto que o Hydor encontrou, ele acrescenta “O Hydor o encontrou nas sessões do Claude Code e não vai criá-lo de novo.” (ou do Codex, ou do Claude Code e do Codex).

Excluir um projeto mantém tudo o que havia nele:

- **Pasta do app** e os arquivos que estão nela continuam onde estão, assim como as pastas com que ele trabalhou.
- **A pasta dele entra na lista Não é um projeto**: o Hydor não vai sugeri-la de novo nem torná-la um projeto por conta própria. Você ainda pode criar um projeto para ela por conta própria (**Novo projeto** → **Em uma pasta que já tenho**).
- **As sessões dele** continuam e deixam de pertencer a um projeto.
- **O que ele guardou** (páginas, designs, documentos, imagens…) continua, sem projeto: com a conversa que o criou, e a caixa de busca (Ctrl+K) ainda o encontra. A página de cada item tem **Mover para um projeto** para colocá-lo em outro. Os arquivos que eles tinham na pasta do projeto continuam lá como arquivos comuns.
- **Os documentos dele** vão para o Conhecimento compartilhado, e assim todas as sessões podem pesquisá-los a partir de então. Para mantê-los separados, mova a base de conhecimento deles para outro projeto (veja [Renomear, mover, reler ou excluir uma base de conhecimento](#rename-move-read-again-or-delete-a-knowledge-base)).
- **As habilidades dele** vão para a sua Biblioteca de habilidades, e assim todas as sessões as recebem a partir de então. Uma com o nome de uma habilidade que a Biblioteca já tem recebe o nome do projeto depois do próprio: o `research` do projeto Tese vira `research-thesis`.
- **O que os agentes lembram** sobre a pasta dele continua: as notas pertencem à pasta, não ao projeto.
- Ele sai de qualquer grupo em que estava. Um grupo que fica sem nenhum dos projetos vira um projeto comum.

## Reunir projetos em um grupo

Um grupo é um projeto que reúne vários projetos, para trabalhos que passam por eles: “Tudo para a tese”, reunindo “Tese” e “Notas de leitura”, por exemplo. Ele tem tudo o que um projeto tem: nome, pasta própria, diretrizes, documentos, habilidades e um agente. As sessões dele também trabalham com todos os projetos que ele reúne.

![A página de um grupo: os projetos que ele reúne, com as sessões deles, sob as abas do próprio grupo](images/projects-group.webp)

### O que as sessões de um grupo recebem

- **As pastas dos projetos**: o Claude Code pode trabalhar em cada uma delas como na própria pasta; os outros agentes são informados de onde cada uma fica. O que uma sessão cria vai para a pasta do próprio grupo, a menos que você diga o contrário.
- **As diretrizes dos projetos**: depois das do próprio grupo, o nome de cada projeto, do que ele trata, a pasta e as diretrizes dele.
- **Os documentos dos projetos**: pesquisados junto com os documentos do próprio grupo e o Conhecimento compartilhado (a menos que o grupo desative o Conhecimento compartilhado). O agente é informado de qual projeto vem cada base de conhecimento.
- **As habilidades dos projetos**, com as do próprio grupo e a sua Biblioteca de habilidades. Quando duas têm o mesmo nome, a do próprio grupo vem primeiro, depois a do projeto que ele reuniu primeiro.
- **A Memória** vem da pasta do próprio grupo. As notas que os agentes guardaram em cada projeto ficam com esse projeto.

### Criar um grupo

1. Na página Projetos, abra o ▾ ao lado de **Novo projeto** e escolha **Novo grupo de projetos…** (é preciso ter dois projetos). Ou, na barra lateral, clique no **+** no fim do título **Projetos** e escolha **Novo grupo de projetos…**. Você precisa de pelo menos um projeto para reunir.
2. Em **Novo grupo de projetos**, dê a ele um **Nome**, como “Trabalho” ou “Tudo para a tese”.
3. Em **Os projetos que ele reúne**, toque em cada projeto a reunir; toque de novo para tirá-lo. Escolha pelo menos um.
4. Se quiser, preencha **Do que se trata** e as **Diretrizes dos agentes**, e escolha uma cor.
5. Clique em **Criar o grupo**. Como um projeto, ele ganha uma pasta própria para o que for criado nele, e os detalhes dele se abrem.

Você também pode transformar um projeto existente em grupo: na aba **Configurações** dele, escolha projetos em **Os projetos que ele reúne** e clique em **Salvar**. Altere os projetos de um grupo do mesmo jeito. Tire todos e ele volta a ser um projeto comum.

A aba **Memória** de um grupo, no chip **Documentos**, também lista **Também pesquisado:** cada um dos projetos que ele reúne, com quantos documentos tem. Clique em um para abrir os documentos desse projeto. A aba **Habilidades** dele mostra **Também as habilidades dos projetos que ele reúne** do mesmo jeito.

### Limites

- Um grupo reúne projetos comuns, não outros grupos: os grupos têm um nível só. Um projeto que está em um grupo não pode reunir outros projetos; a aba Configurações dele diz, em vez disso, em qual grupo ele está.
- Um projeto pode estar em vários grupos.
- Um grupo reúne no máximo 12 projetos. Quando 12 estão escolhidos, os outros não podem ser tocados.

## Mostrar as sessões de um projeto na barra lateral

A barra lateral dá a cada projeto um grupo próprio, sob o nome e a marca dele, com as sessões mais recentes, e uma sessão que está trabalhando aparece ali também, além de em **Ativas**; a caneta no fim do título do grupo começa uma nova sessão no projeto. Veja [A lista de sessões](/guide/start#the-session-list).

Um projeto pode ter pastas próprias ali, para organizar as sessões: o menu **⋯** dele → **Nova pasta**, e elas aparecem sob o título dele antes das outras sessões. Veja [Organizar sessões em pastas](/guide/start#sort-sessions-into-folders). Excluir um projeto remove as pastas dele; as sessões continuam.

Para listar só as sessões de um projeto:

1. No topo da barra lateral, clique no botão de filtro (**Filtrar e agrupar sessões**).
2. Em **Projeto**, o menu tem um chip para cada um dos seus projetos que tem sessões, com a quantidade (acima dele estão **Agente** e **Executa em**; **Agrupar por pasta ou projeto** e **Novo projeto…** estão abaixo). Escolha um projeto.

A lista de sessões então mostra só as sessões desse projeto, por dia, o botão de filtro fica colorido enquanto um filtro está ativo, e um chip com o nome do projeto aparece em **Nova sessão**: clique no × dele para ver todas as sessões de novo. Você também pode escolher **Todos** em **Projeto**, ou **Limpar tudo** no topo do menu.

Os outros filtros funcionam ao mesmo tempo: escolha um agente em **Agente** (ou um programa em **Executa em**) para mostrar só as sessões dele no projeto. Se o projeto for excluído, a lista volta a mostrar todas as sessões.

Nos detalhes do projeto, **Mais** (⋯) → **Só as sessões dele na barra lateral** faz o mesmo, com uma marca de seleção enquanto está ativo; escolha de novo para ver todas as sessões.

No celular, abra primeiro a barra lateral (uma gaveta).

## Compartilhar um projeto com pessoas

Você pode convidar pessoas para um projeto, como um orientador e os alunos que trabalham com você, cada uma com um link próprio, ou gerar um único link para qualquer pessoa que o tenha. Sem a sua senha, elas veem:

- os documentos do projeto e suas sessões,
- quando houver, suas execuções e sua lista de leitura,
- se você escolher, os arquivos da pasta dele.

O que elas podem fazer:

- Com **Somente visualização**, apenas olham.
- Com **Ver e comentar**, comentam os documentos do projeto com o próprio nome.
- Se você permitir, também alteram os documentos.

Elas nunca chegam aos seus agentes, às suas configurações nem aos seus outros projetos, e também não aos seus arquivos, a menos que você inclua os do projeto. Um link pode ter senha. Somente você e as contas de administrador podem gerar links de compartilhamento.

Para compartilhar outra coisa:

- Uma coisa isolada (um documento, uma página, uma imagem, um vídeo…): veja [Compartilhar com pessoas](/guide/library#share-with-people).
- Um único arquivo ou uma pasta: veja [Compartilhar um arquivo ou uma pasta](/guide/files-git#share-a-file-or-a-folder).
- Alguém que tem uma conta no seu Hydor, sem link: veja [Conceder acesso a uma conta do Hydor](#give-a-hydor-account-access).

![A caixa de diálogo de compartilhamento do projeto Tese: as pessoas com quem ele é compartilhado, o que cada uma pode fazer e até quando](images/projects-share.webp)

### Convidar alguém

1. Abra os detalhes do projeto e clique em **Mais** (⋯) no topo, depois em **Compartilhar com pessoas**.
2. Em **Criar link**, escolha **Pessoa específica** ou **Qualquer pessoa com o link**. Para uma pessoa específica, digite o **Nome da pessoa**: os comentários e as alterações dela aparecem com esse nome. Um link para qualquer pessoa com o link não precisa de nome: quem o abrir pode digitar um nome de exibição próprio, e os comentários de quem não digitar aparecem como **Anônimo**.
3. Escolha o que a pessoa pode fazer:
   - **Somente visualização**: ela lê tudo o que o projeto compartilha e não pode comentar, alterar nem adicionar nada.
   - **Ver e comentar**: ela também comenta os documentos, documentos LaTeX, slides, planilhas e páginas do projeto.
   - **Editar documentos**: ela também altera os documentos, planilhas, slides, páginas e designs do projeto, nos editores do próprio app (o texto, as imagens e o layout de uma página, nunca o código dela), e seus documentos LaTeX onde este computador os compila em ambiente isolado (veja [O que nunca é compartilhado](#what-is-never-shared)). Quando várias pessoas têm o mesmo documento aberto, elas o editam juntas, ao vivo (veja [Editar em conjunto, ao vivo](/guide/library#edit-together-live)).
4. Escolha por quanto tempo o link funciona: **Uma semana**, **Um mês** ou **Até você parar**.
5. Para pedir uma senha quando o link for aberto, digite uma em **Senha (opcional)**. Marque **Incluir arquivos da pasta do projeto** para permitir que a pessoa também navegue pelos arquivos da pasta do projeto e os baixe (veja [O que elas veem](#what-they-see)).
6. Clique em **Gerar o link da pessoa** (**Gerar link** para qualquer pessoa com o link). Copie-o com o botão de copiar e envie, ou clique no botão de código QR para exibi-lo como um código QR para a câmera de um celular.
   - O link só é mostrado agora: o app guarda apenas uma impressão digital dele, então não consegue mostrá-lo de novo. Você sempre pode gerar um novo.

Um agente também pode gerar um link, com a sua aprovação a cada vez: "Compartilhe meu projeto Tese com a Maria para ela poder comentar, por um mês."

### O que elas veem

O link abre o projeto isolado, com a aparência do app, sem mais nada seu ao redor:

- No topo, a marca do projeto, o nome e o assunto dele. À direita, o nome da própria pessoa: o menu dela diz o que ela pode fazer e até quando, e quem compartilhou com ela, e tem **Idioma** (English, Deutsch, 中文, Ελληνικά) e **Tema** (**Claro**, **Escuro** ou **Como este dispositivo**) para o navegador dela.
- **Documentos**: as páginas, documentos, slides, planilhas, documentos LaTeX e notebooks do projeto, cada um com sua imagem.
  - Um deles abre para leitura como o seu próprio endereço o mostra (um documento LaTeX compilado em páginas, com o código-fonte a um clique), com **Baixar** para os arquivos dele: um PDF, um documento Word, o projeto LaTeX e assim por diante.
  - Com **Editar documentos**, documentos, planilhas, slides, páginas e designs abrem no editor.
- **Sessões**: as sessões do projeto, como um [link somente leitura](/guide/devices#share-a-session-with-a-read-only-link) mostra uma sessão: a conversa, as etapas pelo nome, as alterações em arquivos e as páginas que o agente mostrou, acompanhando em tempo real enquanto um agente trabalha. Nunca a saída de comandos, o raciocínio do agente nem o que foi dado a uma etapa. Uma sessão confidencial nunca aparece.
- **Arquivos**, quando você marcou **Incluir arquivos da pasta do projeto**: a pasta do projeto, para navegar e baixar.
  - Arquivos de texto abrem para leitura e, com **Editar documentos**, para edição, e todos que têm um aberto veem as alterações e os cursores dos outros ao vivo.
  - Arquivos e pastas ocultos (os que começam com ponto, como `.git`) e qualquer coisa fora da pasta do projeto nunca aparecem; um arquivo com mais de 10 MB não é aberto aqui.
- **Execuções**, quando o projeto tem experimentos: o nome de cada execução, como ela foi e quando, suas métricas e suas configurações. Nunca o comando, a pasta, o log nem a máquina em que ela rodou.
- **Lista de leitura**, quando o seu app Lista de leitura tem artigos para o projeto: o título de cada artigo (um link para ele), os autores, o veículo e o ano, se foi lido e as tags. Nunca as suas notas sobre ele nem os arquivos dele.

Abrir um link que tem senha pede a senha primeiro: **Senha necessária**, depois **Digite a senha do link**. Abaixo do nome, quem usa um link para qualquer pessoa com o link encontra **Seu nome de exibição**, com **Anônimo** até digitar um; é com esse nome que os comentários aparecem.

A página se atualiza sozinha, a cada minuto enquanto estiver aberta. Os agentes que trabalham no projeto são informados de com quem ele é compartilhado e de que essas pessoas leem as sessões dele, então mantêm chaves, senhas e detalhes privados fora delas.

### Comentários com o nome da pessoa

Em um documento, um documento LaTeX, slides, uma planilha ou uma página, **Comentários** (ao lado, ou sobre o conteúdo no celular) lista os comentários e suas respostas, cada um com o nome de quem o escreveu: os dela como **Você**, os de um agente como **Agente**, e os seus com o seu nome. Na parte de baixo da caixa de diálogo de compartilhamento, **Ela vê seus comentários como** mostra esse nome (“Owner” até você mudar); **Alterar** define outro.

Para comentar, a pessoa clica em **Adicionar um comentário**, depois cola as palavras a que ele se refere, copiadas do documento, ou as deixa de fora para comentar o documento inteiro; nos slides ela escolhe o slide, e em uma planilha a aba e a célula (como B4). Ela pode responder a qualquer comentário e resolver ou reabrir um, mas só altera ou exclui os próprios. Com **Editar documentos**, ela comenta no próprio editor, como você.

No seu editor, os comentários dela aparecem com o nome dela, e os agentes os leem e respondem como respondem aos seus: "Responda aos comentários da Maria no Capítulo 3." Os agentes são instruídos a tratar os comentários dela como pedidos sobre o documento apenas, e a não fazer mais nada que ela peça (executar um comando, abrir um arquivo, escrever para alguém) a menos que você peça.

Quando alguém comenta ou responde, você recebe um aviso (“Maria comentou: …”) e uma linha na sua [caixa de entrada](/inbox) (“Maria comentou em ‘Tese, capítulo 3’”), que fica até você ou um agente responder, ou até o comentário ser resolvido.

Cada comentário é salvo como uma nova versão do documento; uma sequência deles é mantida como uma só versão. Se você salvar o documento no editor enquanto chegaram comentários, eles são mantidos, nas palavras a que se referiam.

### Alterações com o nome da pessoa

Com **Editar documentos**, o que a pessoa salva é uma nova versão do documento, com o nome dela na lista de **Versões**, e os agentes são informados de quem o alterou por último. Ela não pode mudar quem escreveu os comentários de outras pessoas, nem excluí-los. Se o documento mudou desde que ela o abriu, ela é consultada antes de salvar a dela por cima (a outra versão continua entre as versões dele).

### Alterar ou parar o compartilhamento

Na caixa de diálogo de compartilhamento, **Compartilhado com** lista cada pessoa, com o que ela pode fazer, até quando e o que fez por último. O **Mais** (⋯) de cada uma tem:

- **Somente visualização**, **Ver e comentar** ou **Editar documentos**: o que ela pode fazer, a partir do próximo clique.
- **Incluir arquivos da pasta do projeto**: se ela também vê os arquivos do projeto.
- **Definir senha** (ou **Alterar senha** e **Remover senha**, quando já há uma): as pessoas que abrem o link a recebem como pedido. Uma linha mostra **Qualquer pessoa com o link**, **Protegido por senha** e **Arquivos** para o que cada link tem.
- **Por uma semana a partir de agora**, **Por um mês a partir de agora** ou **Até você parar**.
- **Gerar um novo link**: o link dela deixa de funcionar na hora; envie a ela o novo. Ela continua sendo a mesma pessoa, e os comentários dela continuam dela.
- **Parar de compartilhar**: o link dela deixa de funcionar na hora. O que ela escreveu permanece, com o nome dela.

Um link que expirou, foi interrompido ou foi gerado de novo avisa isso quando aberto (“This link has expired”, “This link was turned off”), e a pessoa pode pedir um novo a você.

### Conceder acesso a uma conta do Hydor

Se você criou [contas para outras pessoas](/guide/app#give-other-people-accounts-of-their-own), pode dar o projeto a uma delas sem link. Na caixa de diálogo de compartilhamento, clique em **Contas do Hydor** (ao lado de **Compartilhar links**; só você, como administrador, a vê), escolha uma conta em **Escolha uma conta…**, defina o que ela pode fazer e clique em **Conceder acesso**:

- **Exibir**: abre o projeto e seus documentos, somente para leitura.
- **Comentar**: também comenta.
- **Editar**: também altera os documentos e os arquivos da pasta do projeto e, se a conta puder usar agentes, inicia nele o agente do próprio app.
- **Gerenciar**: também compartilha e altera o projeto como você.

**Contas com acesso** lista cada conta com o nível dela, que pode ser alterado na hora, e **Revogar acesso** o retira. A pessoa entra com o próprio nome de usuário e senha e encontra o projeto na barra lateral. Se ainda não houver contas, a aba diz “No user accounts yet” e leva a **Configurações → Usuários**.

### O que nunca é compartilhado

- **Seus agentes**: quem tem um link não pode iniciar nem conduzir uma sessão, nem pedir nada a um agente. Essas pessoas leem sessões e comentam documentos. (Uma conta do seu Hydor com **Usar agentes em ambiente isolado** pode iniciar o agente do próprio app, isolado; veja [Dar contas próprias a outras pessoas](/guide/app#give-other-people-accounts-of-their-own).)
- **Seus arquivos**: nenhuma pasta sua, e a pasta do próprio projeto somente quando você marcou **Incluir arquivos da pasta do projeto**, e então sem os arquivos ocultos. Fora isso, apenas o que o projeto guarda (suas páginas, documentos, imagens e similares), e suas sessões como links somente leitura as mostram.
- **Suas configurações, seus outros projetos** e todo o resto do app. O link de um grupo mostra as coisas do próprio grupo, não as dos projetos que ele reúne.
- **Executar qualquer coisa**: uma página de HTML (um pequeno app, um rastreador) aparece com os dados como estão, e o que ela altera não é mantido; um notebook mostra suas células e saídas e nunca é executado.
  - Com **Editar documentos**, a pessoa altera o texto, as imagens e o layout de uma página, nunca o código dela (seus scripts e o que é executado quando algo é clicado).
  - Documentos LaTeX são alterados por um link somente onde o TeX roda isolado pelo bubblewrap (Linux); nos outros lugares, as pessoas os leem e comentam.

Cada link é um código aleatório longo que abre um projeto para uma pessoa. Um código que não abre nada conta como uma senha errada do lugar de onde veio: após dez em uma hora, esse endereço não pode abrir links nem entrar por uma hora (veja [Acessar o app de outro dispositivo](/guide/devices#reach-the-app-from-another-device)).

## Enviar um projeto para outra máquina

Se o Hydor roda em mais de uma máquina (veja [Usar outras máquinas a partir de um app](/guide/devices#use-other-machines-from-one-app)), um projeto pode ir de uma para outra. É uma única caixa de diálogo, no menu do projeto, com quatro maneiras:

| Maneira | O que acontece | Arquivos |
|---|---|---|
| **Copiar** | Uma cópia vai para lá; este continua como está. | Copiados |
| **Manter em sincronia** | Uma cópia vai para lá, e uma alteração em qualquer um chega ao outro enquanto as duas máquinas estiverem ligadas. | Copiados, depois mantidos em sincronia |
| **Mover** | Ele vai para lá em definitivo e sai desta máquina. | Copiados, depois removidos daqui |
| **Usar uma pasta compartilhada** | Os dois projetos são vinculados, para um projeto cuja pasta as duas máquinas já têm, em um NAS ou uma unidade de rede. | Nenhum copiado |

![A caixa de diálogo Enviar para outra máquina: a máquina de destino, como enviar, o que vai e para onde vai](images/projects-send.webp)

```mermaid
flowchart TD
  A[Um projeto para colocar em outra máquina] --> B{As duas máquinas já têm a pasta dele}
  B -- Sim --> C[Usar uma pasta compartilhada]
  B -- Não --> D{Ele deve continuar aqui}
  D -- Não --> E[Mover]
  D -- Sim --> F{As alterações devem ir nos dois sentidos}
  F -- Sim --> G[Manter em sincronia]
  F -- Não --> H[Copiar]
```

Uma cópia, uma movimentação ou uma cópia mantida em sincronia chega inteira à outra máquina: seus arquivos com o histórico do Git, suas habilidades, o que os agentes lembram dela, sua wiki, seus documentos, o que ela guardou e seus agentes.

Cada máquina precisa executar o Hydor 0.120.0 ou mais recente; vincular uma pasta compartilhada exige a 0.129.0 ou mais recente nas duas. Uma máquina com uma versão mais antiga avisa isso (“… runs Hydor …: update it there to send projects to it” ou “… to link a shared folder with it”); atualize-a de onde você está (veja [Quando uma máquina tem um Hydor mais antigo](/guide/devices#when-a-machine-has-an-older-hydor)). Um grupo de projetos não pode ser enviado nem vinculado: faça isso para os projetos dele, um por um.

### Abrir a caixa de diálogo e escolher como

1. Abra os detalhes do projeto e clique em **Mais** (⋯) no topo, ou use o ⋯ no cartão dele na página Projetos. Escolha **Enviar para outra máquina…**. O item aparece quando há outra máquina para receber o envio.
2. Em **Para**, escolha a máquina. Cada uma mostra seu estado; uma que não responde fica esmaecida, com o motivo (“Inacessível”, “Reiniciando”).
   - A máquina em que você abriu o app também conta quando o projeto está nas páginas de outra máquina: a caixa de diálogo envia a partir da máquina em cujas páginas você está.
   - Nas páginas desta máquina, as máquinas que usam esta também aparecem na lista enquanto estão conectadas (veja [Enviar para uma máquina que usa esta](#send-to-a-machine-that-uses-this-one)).
3. Em **Como**, escolha uma opção:
   - **Copiar**: uma cópia vai para lá, e este projeto continua como está.
   - **Manter em sincronia**: uma cópia vai para lá, e uma alteração em qualquer uma das duas chega à outra enquanto as duas máquinas estiverem ligadas (veja [Manter duas cópias em sincronia](#keep-two-copies-in-sync)).
     - Fica esmaecida (“Uma das duas precisa ser esta máquina”) quando o projeto está em uma das suas outras máquinas e a que recebe o envio também é outra: a máquina em que você abriu o app precisa ser uma das duas, porque é ela que guarda o vínculo.
   - **Usar uma pasta compartilhada**: nada é copiado, porque as duas máquinas já têm a pasta do projeto. Os dois projetos ficam vinculados, e o que o Hydor guarda de um projeto é mantido em sincronia (veja [Usar uma pasta compartilhada](#use-a-shared-folder)).
     - Fica esmaecida do mesmo modo que **Manter em sincronia** (“Uma das duas precisa ser esta máquina”), e também para uma máquina que apenas usa esta (“Vincule pelo Hydor em …”).
   - **Mover**: o projeto vai para lá e sai desta máquina; a pasta dele vai para a Lixeira aqui (veja [Mover um projeto](#move-a-project)). Uma linha abaixo das opções avisa isso.
4. Em **Copiar**, **Manter em sincronia** e **Mover**, veja **O que vai** e **Onde em …** (abaixo) e clique no botão com o nome da opção. Em **Usar uma pasta compartilhada**, **Pasta do app em …** e duas listas curtas ocupam o lugar deles (veja [Usar uma pasta compartilhada](#use-a-shared-folder)), e o botão é **Vincular**. **Cancelar** sai sem enviar nem vincular nada.

Em uma cópia, em uma mudança e em uma cópia mantida em sincronia, o Hydor pergunta à máquina em que o projeto está o que ela levaria antes de você enviar qualquer coisa, e pergunta à outra máquina onde colocaria o projeto, de modo que a caixa de diálogo mostra números reais.

### O que vai com um projeto

Isto vale para **Copiar**, **Manter em sincronia** e **Mover**: **Usar uma pasta compartilhada** não envia nada. Em **O que vai**, a primeira linha diz quanto da pasta vai: “1.284 arquivos · 2,3 GB, com o histórico do Git”. Uma linha abaixo dela, **Também**, lista o que mais vai, apenas os tipos que o projeto tem: “3 habilidades · 42 notas de memória · a wiki · 5 documentos · 12 itens guardados · o agente”. Tudo o que está abaixo vai:

- **Os detalhes**: nome, cor, assunto, diretrizes, o agente com que as sessões dele começam (quando é um agente integrado ou um dos agentes do próprio projeto; qualquer outro é descartado) e as configurações de memória wiki, de conhecimento compartilhado e de poder ser pesquisado por outros projetos.
- **A pasta**, com o histórico do Git (a pasta `.git`), para que seja também um repositório funcional lá.
- **As outras pastas**: as pastas com que ele trabalha, somente quando você marca **Copiar também as outras pastas dele** (a opção aparece quando ele tem alguma dentro da sua pasta pessoal, com o tamanho).
  - Elas vão para o mesmo lugar dentro da pasta pessoal da outra máquina, quando esse lugar está livre (inexistente ou vazio).
  - Quando já há arquivos lá, a pasta é usada como está e nada é escrito nela.
  - Uma pasta fora da sua pasta pessoal nunca é copiada.
- **As habilidades**, e quais delas estão ativadas ou desativadas para ele.
- **As notas de memória**: as notas, descobertas e tópicos sobre ele, guardados para a nova pasta dele lá.
- **A wiki**, quando ele tem uma (memória wiki ativada).
- **Os documentos**: as bases de conhecimento próprias dele, com os arquivos que você adicionou a elas. A outra máquina os lê de novo. Uma pasta que uma base lê dentro da pasta do projeto é lida a partir da nova pasta; uma fora dela não pode ir, e a caixa de diálogo avisa (“Documentos que leem pastas fora da pasta do projeto mantêm apenas o que está dentro dela”).
- **O que ele guardou**: as páginas, documentos, slides, planilhas, notebooks, diagramas, painéis, imagens, vídeos e sons, como estão agora, para que cada um abra no próprio editor lá. Os arquivos que eles têm na pasta do projeto chegam com a pasta.
- **Os agentes dele**: os agentes do próprio projeto, como estão, sem as agendas.

**Deixar de fora o que pode ser refeito** vem marcado no início: pastas que um comando refaz (como `node_modules`, ambientes Python e caches) e arquivos que o sistema deixa por aí (`.DS_Store`, `Thumbs.db`) ficam para trás. A opção mostra quanto isso economiza (“node_modules, .venv… 1,9 GB”). Desmarque para enviar tudo.

Seja qual for a sua escolha, algumas coisas nunca vão: sockets e outros itens que não são arquivos, links que levam para fora da pasta e o arquivo de referência de um worktree do Git. A caixa de diálogo avisa quando links ficam para trás.

Um arquivo cujo nome o sistema da outra máquina não aceita (uma máquina Windows tem nomes não permitidos, e dois nomes que diferem apenas em maiúsculas e minúsculas são um só em um disco de Mac ou Windows) fica de fora, e o fim do envio o lista em **O que ficou de fora**.

### O que fica para trás

A caixa de diálogo diz “Fica aqui: as conversas, as execuções de experimentos e os links de compartilhamento.” Também não são enviados: as versões e os comentários do que o projeto guardou (só a versão atual vai), as agendas dos agentes dele, as escolhas da tela inicial para o projeto e o lugar dele em um grupo. A cópia começa sem sessões; comece novas lá, e os agentes de lá leem as notas, a wiki e os documentos que vieram junto.

### Para onde vai

Em **Onde em** a máquina, a pasta que ele receberá lá, que você pode alterar. O Hydor sugere o mesmo lugar dentro da pasta pessoal daquela máquina que o projeto tem nesta, ou o próximo livre ao lado (“-2”, “-3”…); para um projeto fora da pasta pessoal, o lugar usual de novos projetos lá.

Abaixo da pasta, o espaço livre naquele disco: “11,2 GB livres lá”, em vermelho quando o projeto precisa de mais (“Só 1,2 GB livres lá; ele precisa de 2,3 GB”).

A pasta precisa ser nova ou estar vazia: se já houver arquivos nela, nada é enviado e a caixa de diálogo diz “Já há arquivos em …: escolha uma pasta nova ou vazia”. Nada é jamais escrito por cima de arquivos que já estão lá.

O projeto chega como um projeto novo e independente (com um novo id). A Visão geral dele diz de onde veio, abaixo da pasta: “Copiado de laptop · 27 nov” ou “Movido de laptop · 27 nov”; uma cópia mantida em sincronia mostra o estado dela abaixo do nome.

### Acompanhar o envio e abrir lá

Assim que você clica, a caixa de diálogo mostra uma barra: “Enviando · 45% · 1,0 de 2,3 GB”, com a contagem de arquivos abaixo. O envio continua em segundo plano: você pode **Fechar** a caixa de diálogo e seguir trabalhando, e um aviso diz quando terminou (“Thesis está em GPU box agora”) ou por que falhou. **Cancelar envio** o interrompe, e a outra máquina remove tudo o que havia recebido, de modo que nada fica lá pela metade.

Quando termina, a caixa de diálogo diz ““Thesis” está em GPU box agora”, o que aconteceu com o original e **Abrir lá**, que abre o novo projeto na máquina dele. Se algo não pôde ser colocado (um nome que a outra máquina não aceita, uma pasta externa de um documento), **O que ficou de fora** o lista. Se falhar, a caixa de diálogo diz por quê, com **Tentar de novo**.

Um arquivo que muda enquanto está sendo lido fica de fora desse envio em vez de ser copiado meio alterado; envie de novo, ou mantenha as duas cópias em sincronia, para trazê-lo.

### Enviar para uma máquina que usa esta

Algumas máquinas acessam esta, mas esta não consegue acessá-las: seu laptop tem este servidor em [Configurações → Máquinas](/settings?s=machines), mas um servidor não consegue abrir uma conexão de volta para um laptop atrás do seu roteador.

Nas páginas desta máquina (um servidor aberto em um navegador pelo endereço dele, por exemplo), as máquinas que usam esta aparecem, portanto, também em **Para**, **enquanto estão conectadas**, ou seja, enquanto o Hydor está em execução nelas. Cada uma tem o nome do token de acesso que usa aqui (o criado em **Configurações → Máquinas → Acesso de outras máquinas**, veja [Deixar outras máquinas usarem esta](/guide/devices#let-other-machines-use-this-one)): “Meu laptop”, por exemplo.

Como esta máquina não consegue alcançá-la, a máquina que você escolhe **faz o envio por conta própria**: ela lê o projeto daqui e o grava lá, exatamente como se você o tivesse enviado pelo Hydor naquela máquina.

A caixa de diálogo funciona como de costume: **O que vai**, **Onde em Meu laptop** (perguntado àquela máquina), **Copiar**, **Manter em sincronia** ou **Mover**, a barra (“Enviando · 45% · …”), **Cancelar envio** e o aviso no final. Não há **Abrir lá**, porque esta máquina não consegue abrir as páginas da outra: a caixa de diálogo diz “Abra pelo Hydor em Meu laptop: ele está em Projetos”, com **Fechar**.

- **As duas máquinas precisam do Hydor 0.122.0 ou mais recente.** Uma com um Hydor mais antigo fica esmaecida (“Atualize o Hydor lá primeiro”).
- **A pasta lá precisa estar na pasta pessoal daquela máquina.** Caso contrário, a caixa de diálogo diz “Daqui, um projeto só pode ir para uma pasta na pasta pessoal daquela máquina: para colocá-lo em outro lugar, envie pelo Hydor naquela máquina”.
- **Manter em sincronia**: aquela máquina guarda o vínculo (veja [Manter duas cópias em sincronia](#keep-two-copies-in-sync)), então as rodadas acontecem enquanto o Hydor está em execução nela. Na cópia desta máquina, **Sincronizar agora** não aparece; o estado aparece como de costume, e **Parar sincronização** também funciona aqui.
- **Se ela não estiver conectada** quando você enviar, a caixa de diálogo diz “Aquela máquina não está conectada agora: abra o Hydor lá”.
  - Se ela sumir no meio do caminho (o app fecha ou ela entra em repouso) e não voltar em 3 minutos, o envio aqui termina com “Perdi o contato com Meu laptop: abra o Hydor lá para ver se chegou”.
  - Ele ainda pode ter chegado lá: veja em Projetos dela.
- **Somente a partir das páginas desta máquina.** Um projeto nas páginas de outra máquina não pode ser enviado a uma máquina que usa esta.

Quando aquela máquina deixa esta abri-la (veja [Deixar uma máquina que você usa abrir esta](/guide/devices#let-a-machine-you-use-open-this-one)), ela deixa de aparecer na lista apenas enquanto está conectada: passa a ser uma das máquinas daqui, em Configurações → Máquinas, como qualquer outra. Os projetos passam então a ir nos dois sentidos, inclusive a partir das páginas dela, e um projeto mantido em sincronia continua em sincronia, qualquer que seja a máquina que guarda o vínculo. As opções da caixa de diálogo são as mesmas de qualquer outra máquina.

### Manter duas cópias em sincronia

**Manter em sincronia** faz uma cópia e depois leva as alterações nos dois sentidos enquanto as duas máquinas estiverem ligadas. Uma cópia que ficou offline se atualiza quando ela e a máquina que mantém a sincronia voltam a ficar disponíveis.

Para incluir mais máquinas, escolha **Adicionar outra máquina** quando a cópia chegar, ou **Adicionar uma máquina de sincronização…** no menu **Mais** do projeto, na máquina que mantém a sincronia. Escolha as máquinas que você quer, uma de cada vez. A mesma máquina conecta todas as cópias, então uma alteração pode ir do notebook, passando por essa máquina, até a estação de trabalho.

**O que é mantido em sincronia:**

- os **arquivos** do projeto (sua pasta),
- suas **habilidades** e sua **wiki** (quando houver uma),
- seus **detalhes**: nome, cor, assunto e diretrizes,
- seus **agentes**: os que trabalham no projeto e o agente com o qual suas sessões começam,
- suas **configurações**: memória wiki e o máximo de documentos que a wiki lê, se as sessões também pesquisam o conhecimento compartilhado, se outros projetos podem pesquisá-lo e quais habilidades estão ativadas ou desativadas nele,
- suas **notas da memória**: as notas e descobertas que os agentes escreveram. Os tópicos e os perfis são resumos próprios de cada máquina e permanecem como estão.

Algo que o projeto guardou (uma página, um documento, uma imagem…) é um arquivo na pasta dele, então é sincronizado como arquivo, e o projeto da outra máquina recebe uma alteração como uma nova versão daquilo.

**Como ficam os agentes.** Um agente que trabalha no projeto também é criado na outra máquina, trabalhando no projeto de lá. Os agentes das duas máquinas que têm o mesmo nome são considerados um só agente.

- Quando um deles é alterado, o que mudou passa para o outro, campo por campo; quando os dois alteraram o mesmo campo, vale o da máquina que mantém o vínculo.
- Um agente que você exclui em uma máquina também é excluído na outra, a menos que ele tenha agendamentos lá: nesse caso, ele fica.
  - Um agente que também trabalha em outros projetos lá é apenas removido deste projeto.
  - Um agente que apenas saiu do projeto na outra máquina e ainda existe lá, ou que trabalha em todos os projetos, não é excluído.
- Um agente integrado nunca é alterado nem excluído dessa forma.
- O que pertence a uma máquina fica nela: os agendamentos de um agente, sua caixa de entrada e seus resultados, as páginas para onde vão os resultados, os projetos em que ele trabalha e de onde foi importado.
- O agente com o qual as sessões de um projeto começam é o mesmo agente nas duas máquinas: um agente integrado por conta própria, e um dos seus como o agente ao qual está associado, que é criado primeiro.

**O que não é mantido em sincronia:**

- **A pasta própria do Git** (`.git`): cada máquina mantém seu próprio histórico. Use o próprio Git (push e pull) para compartilhar commits; o que está nos arquivos de trabalho é sincronizado como qualquer outra alteração.
- **O que o Git ignora**: em um projeto cuja pasta é um repositório Git, os arquivos que o Git ignora ficam na máquina em que estão; os arquivos que ele rastreia e os novos que ele não ignora são sincronizados. Um projeto que não é um repositório sincroniza todos os seus arquivos.
- **Pastas que um comando gera de novo**, como `node_modules`, ambientes Python e caches.
- Suas conversas, execuções de experimentos, **agendamentos** e documentos, como em uma cópia: ficam na máquina em que estão. Um agendamento pode ser movido sozinho para a outra máquina (veja [Mover uma tarefa para outra máquina](/guide/tasks#move-a-task-to-another-machine)). Um projeto com mais de 200.000 arquivos não pode ser mantido em sincronia.

**Quando:** uma rodada acontece quando o vínculo é criado e depois novamente:

- a cada 30 segundos a 5 minutos (quanto mais rápida foi a última rodada, mais cedo vem a próxima),
- quando você clica em **Sincronizar agora**, e
- poucos segundos depois de uma alteração na pasta do projeto em qualquer uma das máquinas: a máquina que não mantém o vínculo avisa a outra imediatamente, enquanto as duas estiverem ligadas.

Uma rodada leva as alterações nos dois sentidos: um arquivo novo ou alterado vai para a outra máquina, e um arquivo que você exclui também é excluído lá (ele vai para a Lixeira daquela máquina). As páginas abertas em qualquer uma das máquinas, como uma pasta em Arquivos ou um arquivo aberto, mostram os arquivos que chegam sem precisar atualizar.

```mermaid
flowchart TD
  A[Uma rodada começa] --> B{Um arquivo foi alterado nas duas máquinas}
  B -- Sim --> C[As duas versões são mantidas, a mais recente fica com o nome do arquivo]
  B -- Não --> D{Excluído em uma e alterado na outra}
  D -- Sim --> E[O arquivo alterado vence e volta]
  D -- Não --> F{Removeria mais de 20 arquivos e mais da metade do que conhecia}
  F -- Sim --> G[Essas remoções são retidas: Sincronizar mesmo assim ou Parar sincronização]
  F -- Não --> H[Arquivos novos e alterados passam, arquivos excluídos vão para a Lixeira de lá]
```

Se a outra máquina estiver desligada ou não puder ser alcançada, o projeto mostra "Waiting for GPU box" e nada se perde: ele sincroniza de novo quando a máquina voltar.

**Qual máquina mantém o vínculo.** Uma máquina faz a sincronização: aquela em que você abriu o app ao enviar o projeto (por isso manter em sincronia exige que uma das duas seja essa máquina); para um projeto enviado a uma máquina que usa esta (veja [Enviar para uma máquina que usa esta](#send-to-a-machine-that-uses-this-one)), essa máquina mantém o vínculo. **Sincronizar agora** existe apenas nela. Os dois projetos mostram o estado, e **Parar sincronização** funciona em qualquer um deles.

### Quando as duas cópias alteram o mesmo arquivo

Quando um arquivo foi alterado nas duas máquinas desde a última rodada, o Hydor mantém as duas versões. A alterada por último fica com o nome do arquivo, e a outra é mantida ao lado como:

> report (conflict, laptop, 2026-11-27 14.05).docx

ou seja, o nome do arquivo, depois "conflict", o nome da máquina de onde veio aquela versão e quando ela foi alterada pela última vez (UTC), depois a extensão. As duas cópias recebem os dois arquivos. Dê uma olhada neles, mantenha o que você quer e exclua o outro. Um aviso informa, uma vez por rodada, quando isso aconteceu, e o painel do projeto os lista em **Alterado nas duas** (veja abaixo).

Quando um arquivo foi excluído em uma máquina e alterado na outra, o alterado vence e volta para a máquina que o excluiu. Um detalhe (o nome, por exemplo), um agente ou uma configuração alterados nas duas vale conforme a máquina que mantém o vínculo. Uma nota da memória que uma máquina esqueceu também é esquecida na outra, e uma nota nova em uma é adicionada à outra.

### Quando uma rodada removeria muitos arquivos

A sincronização leva as exclusões de um lado para o outro, então um erro poderia se espalhar: uma pasta esvaziada, ou um disco que não foi montado, em uma máquina esvaziaria a outra. Quando uma rodada removeria mais de 20 arquivos de uma parte do projeto e mais da metade do que conhecia ali, o Hydor retém essas remoções.

O projeto mostra "Held back", e o painel diz o que ele faria: "… would remove 1,200 files on GPU box: Sync anyway, or Stop syncing". Nada mais fica parado.

Veja o que aconteceu naquela máquina. Se as remoções são o que você queria, clique em **Sincronizar mesmo assim** (no painel ou no menu do projeto); caso contrário, coloque os arquivos de volta ou escolha **Parar sincronização**. A mesma retenção vale para o esquecimento de muitas notas e para a exclusão de muitos agentes. Quando uma máquina perde todos os seus agentes de uma vez, nada é excluído nem criado na outra por causa disso até você clicar em **Sincronizar mesmo assim**.

### Ver e controlar a sincronização

Um projeto mantido em sincronia mostra seu estado sob o nome, na página do projeto e no cartão dele na página Projetos, com um ícone e uma linha:

- **In sync with GPU box · 2m ago**: a última rodada terminou com tudo em sincronia.
- **Sincronizando…**: uma rodada está movendo arquivos.
- **Waiting for GPU box**: a outra máquina não pode ser alcançada agora.
- **Retido**: há remoções esperando a sua palavra (veja acima).
- **Sem sincronia**: algo deu errado; o painel diz o quê.

Clique na linha para abrir **Mantido em sincronia**: o estado, "Its copy: *Thesis* on *GPU box*" ("Linked with *Thesis* on *GPU box*" para uma pasta compartilhada), os arquivos **Alterado nas duas** com o nome com que cada um foi mantido e quando, **O que é mantido em sincronia** (abre as duas listas do que é mantido em sincronia e do que fica em cada máquina, como o diálogo as mostra), e os botões:

- **Sincronizar agora** inicia uma rodada na hora (na máquina que mantém o vínculo). Quando há remoções retidas, ele mostra **Sincronizar mesmo assim**.
- **Parar sincronização** encerra a sincronia.
  - Na máquina que mantém o vínculo, ela encerra o vínculo para os dois projetos; as duas cópias ficam como estão, e nada é excluído.
  - Se feito na outra máquina, aquele projeto deixa de sincronizar, e a máquina que mantém o vínculo percebe isso e encerra o vínculo, com um aviso.
  - Se você excluir o projeto em uma máquina, o vínculo também termina.

Com várias máquinas, a linha de estado abre uma lista de cópias. Cada cópia mostra seu próprio estado e seus conflitos. **Sincronizar agora** e **Parar sincronização** valem para a cópia daquela máquina. O menu do projeto também tem essas ações quando há um único vínculo (veja [O menu do projeto](#the-projects-menu)). Um agente pode fazer as duas coisas por você (“Mantenha este projeto em sincronia com o notebook”).

### Usar uma pasta compartilhada

Use isto quando as duas máquinas já têm a pasta do projeto, cada uma com um caminho próprio: uma pasta em um NAS ou em outra unidade de rede que as duas montam, ou uma pasta que um contêiner vê em um caminho diferente do computador em que ele roda. Nada é copiado.

**Usar uma pasta compartilhada** vincula o projeto daqui ao projeto dessa pasta na outra máquina e mantém em sincronia o que o Hydor guarda de um projeto além dos arquivos: seus detalhes, seus agentes e configurações, suas habilidades e suas notas. Os arquivos são uma única pasta que as duas máquinas usam, então não há nada para sincronizar nela.

1. Abra a caixa de diálogo como em [Abrir a caixa de diálogo e escolher como](#open-the-dialog-and-choose-how), escolha a máquina em **Para** e **Usar uma pasta compartilhada** em **Como**.
2. Em **Its folder on** dessa máquina, o Hydor procura a pasta lá por conta própria (“Looking for it on GPU box…”) e a preenche quando a encontra.
   - Se ele não conseguir, ou se encontrar a pasta errada, digite o caminho como o Hydor dessa máquina o vê, como `/volume2/dev/shop`: em um contêiner, o caminho dentro dele.
   - O Hydor verifica o caminho um instante depois de você parar de digitar, ou quando você pressiona Enter ou sai do campo.
3. O Hydor confirma que os dois caminhos são uma só pasta: ele coloca um pequeno arquivo na pasta, por um instante, a partir da máquina em que o projeto está, e procura esse arquivo na outra máquina.
   - O arquivo é retirado logo em seguida; se algo interromper a verificação nesse meio-tempo, a máquina que o criou o retira por conta própria depois de um minuto.
   - Quando a máquina do próprio projeto não consegue gravar na pasta, o Hydor tenta ao contrário, com o caminho que você digitou.
   - “The same folder as this one”, abaixo do campo, quer dizer que é a mesma.
4. Quando a outra máquina já tem um projeto dessa pasta, a caixa de diálogo avisa (“There is a project of it there already, “Shop”: the two are linked. Where they differ, this one’s settings win.”), e é esse projeto que é vinculado.
   - Quando ela não tem nenhum, o Hydor cria um lá com o nome, a cor, a descrição e as diretrizes deste projeto, que é um projeto como qualquer outro.
5. Veja as duas listas abaixo do campo, **Em sincronia** e **Em cada máquina** (abaixo), e então clique em **Vincular**. Quando termina, a caixa de diálogo diz ““Shop” is linked with GPU box”, e “It is linked with the project that was there.” quando encontrou um projeto. Um aviso também informa você.

**O que é mantido em sincronia.** Seus detalhes (nome, cor, descrição e diretrizes), seus agentes, o agente com que suas sessões começam e suas configurações, suas habilidades e quais delas estão ligadas ou desligadas para ele, e suas notas, descobertas e wiki. O modo como agentes e configurações são tratados está descrito em [Manter duas cópias em sincronia](#keep-two-copies-in-sync).

**O que fica em cada máquina:** suas conversas e execuções de experimentos, suas agendas (você pode movê-las uma a uma), os documentos adicionados à sua Memória e seus links de compartilhamento, as outras pastas com que ele trabalha, e programas, logins e chaves.

**Nada na pasta é gravado, renomeado ou removido** pelo vínculo: o pequeno arquivo da verificação, que some logo, é tudo o que o Hydor coloca lá. A pasta não é listada, vigiada nem tocada por uma rodada.

**Quem prevalece.** Na primeira vez, onde os dois projetos têm um valor e eles diferem (um nome, uma diretriz, uma configuração, um campo de agente), prevalece o projeto a partir do qual você vinculou; o que só um deles tem vai para o outro. Depois disso, uma mudança em um vai para o outro, e o que mudou nos dois segue a máquina que mantém o vínculo (veja [Manter duas cópias em sincronia](#keep-two-copies-in-sync)).

As rodadas funcionam como em uma cópia mantida em sincronia: quando o vínculo é feito, a cada poucos minutos e quando você clica em **Sincronizar agora**. Uma pasta compartilhada não é vigiada, então uma mudança nela não inicia uma rodada.

**Quando não é possível vincular,** a caixa de diálogo diz o motivo, em palavras, e **Vincular** fica cinza:

- “That is not the same folder: a file put in one did not show up in the other”: os dois caminhos são duas pastas.
- “There is no folder at … on GPU box”.
- ““Shop” is kept in sync with … already: stop that first” (ou “…there already: stop that there first”, quando é o projeto da outra máquina): um projeto é vinculado ou mantido em sincronia com uma máquina por vez.
- “Neither machine can write in that folder, so Hydor can't tell that it is the same one”: uma pasta somente leitura nas duas.
- “The folder of “Shop” is not there now”: uma unidade que não está conectada. Conecte-a e tente de novo. Um vínculo já feito espera do mesmo jeito: enquanto a unidade estiver ausente, as notas esperam.
- “It is on that machine already: pick another machine”: a máquina que você escolheu é esta, com outro nome.

As duas máquinas precisam de um Hydor que vincule pastas compartilhadas: para uma que não tenha, a caixa de diálogo diz “… runs Hydor …: update it there to link a shared folder with it” (veja [Quando uma máquina tem um Hydor mais antigo](/guide/devices#when-a-machine-has-an-older-hydor)).

Uma máquina que apenas usa esta (veja [Enviar para uma máquina que usa esta](#send-to-a-machine-that-uses-this-one)) nunca é vinculada a partir daqui, já que o que ela tem da pasta (notas, agentes, habilidades) chegaria aqui sem a palavra da pessoa que a usa: a opção fica cinza com “Link it from Hydor on …”.

Vincule a partir do Hydor dessa máquina, onde esta é uma máquina como qualquer outra depois que ela permite que esta a abra (veja [Permitir que uma máquina que você usa abra esta](/guide/devices#let-a-machine-you-use-open-this-one)).

**Parando.** **Parar sincronização** encerra o vínculo como em uma cópia mantida em sincronia (veja [Ver e controlar a sincronização](#see-and-control-the-syncing)): os dois projetos e a pasta continuam como estão, e nada é excluído.

Um projeto vinculado por uma pasta compartilhada **não pode ser movido** (“Its folder is shared with …: stop that first”), pois movê-lo colocaria os arquivos da outra máquina na Lixeira. Seu estado aparece como o de uma cópia, e seu painel acrescenta “One folder, seen by both machines: its files are not copied.”

### Mover um projeto

**Mover** envia o projeto e, quando ele chegou inteiro e verificado, o remove daqui, junto com o que ele continha, já que tudo isso agora está na outra máquina. Ao contrário de **Excluir o projeto** (veja [Excluir um projeto](#delete-a-project)), nada dele fica para trás para o restante do seu trabalho nesta máquina:

- Sua pasta, suas habilidades e os arquivos colocados em seus documentos vão para a Lixeira (você pode recuperá-los de lá).
- Seus documentos, as coisas que ele guardou e os agentes só dele são removidos (um agente que também trabalha em outros projetos continua para eles).
- Suas notas de memória são esquecidas, o que você ainda pode ver no histórico da memória.
- Suas conversas continuam nesta máquina, em nenhum projeto; um projeto movido começa sem nenhuma.
- Se a Lixeira estiver em outro disco e não puder receber a pasta, a pasta continua onde estava e a caixa de diálogo avisa.

Nada é removido até que a cópia lá esteja inteira: se o envio falhar ou você o cancelar, o projeto continua aqui. A página de um projeto movido fecha depois que você fecha a caixa de diálogo, pois ele não está mais aqui. Para continuar trabalhando nos dois, use **Copiar** ou **Manter em sincronia**. Um projeto cuja pasta é compartilhada com outra máquina não pode ser movido, pois os arquivos da outra máquina iriam para a Lixeira: pare o vínculo primeiro (veja [Usar uma pasta compartilhada](#use-a-shared-folder)).

## Conhecimento compartilhado: documentos que todas as sessões podem pesquisar

Os agentes podem pesquisar documentos que você adiciona uma só vez: contratos, manuais, notas, artigos, uma pasta inteira. Eles encontram trechos pelas palavras ou pelo significado e citam o arquivo e a página que leram. Os documentos ficam em **bases de conhecimento**: coleções com nome de arquivos que você soltou e de pastas deste computador.

![A página Conhecimento compartilhado: uma base de conhecimento com seus documentos, pastas e a caixa para testar uma busca](images/projects-knowledge.webp)

- **Conhecimento compartilhado** ([a página Conhecimento compartilhado](/knowledge)): todas as sessões o pesquisam, também em um projeto, a menos que o projeto desative isso.
- **O conhecimento próprio de um projeto**, na aba **Memória** (o chip **Documentos**): só as sessões desse projeto o pesquisam, e as sessões de um grupo que inclui o projeto.

O Conhecimento compartilhado é uma página própria, sem a coluna de projetos ao lado. Para abri-la, clique em **Conhecimento compartilhado** no texto no alto de [Configurações → Memória](/settings?s=memory), ou digite “conhecimento compartilhado” na caixa de busca (Ctrl+K).

## Adicionar documentos

Quando ainda não há conhecimento compartilhado, a página diz “Add your documents once” acima de uma caixa grande para soltar documentos. Solte arquivos ou uma pasta ali, e uma base de conhecimento chamada “My documents” é criada para eles. **Começar com uma pasta deste computador** cria uma base “My documents” vazia, onde você então adiciona uma pasta.

Cada base de conhecimento tem sua própria caixa para soltar arquivos e seu próprio botão **Adicionar uma pasta neste computador**. Para começar outra base, clique em **Nova base de conhecimento** no alto da página (**Nova** em um celular). Bases separadas mantêm as coisas à parte, e um agente pode pesquisar uma base pelo nome, mas uma só basta para começar.

### Soltar ou escolher arquivos

Arraste documentos ou uma pasta para a caixa de uma base de conhecimento (“Drop documents or a folder here”), ou clique em **escolher arquivos**, ou em **pasta** para escolher uma pasta inteira. Os arquivos são copiados para a pasta de dados do app e lidos assim que entram, então mudanças posteriores nos originais não chegam à base. Um pequeno painel mostra o envio.

Se já existe na base um arquivo com o mesmo nome, o painel pergunta se você quer **Substituir**, **Ignorar existentes** ou **Cancelar**.

Os arquivos vêm do dispositivo que você está usando. Em um celular, **escolher arquivos** abre o seletor de arquivos do celular; escolher uma pasta inteira só é oferecido em um computador.

### Adicionar uma pasta neste computador

1. Em uma base de conhecimento, clique em **Adicionar uma pasta neste computador**.
2. No menu que abre (“A folder to read, and keep up to date”), digite o nome de uma pasta para encontrá-la entre as pastas que você usou recentemente e as da sua pasta pessoal, ou digite o caminho dela, como `~/Documents/Manuals`. Escolha-a.

A pasta é lida onde está: nada é copiado. Ela aparece como um chip na base, e a base se mantém atualizada com ela.

- Um minuto depois de o app iniciar, e a cada hora depois disso, o app lê o que é novo ou mudou na pasta e descarta o que foi excluído.
- Depois de uma inicialização, ele também tenta de novo os documentos que não puderam ser lidos, que uma versão mais nova talvez consiga ler.
- Para lê-la na hora, escolha **Ler de novo agora** no menu da base.

“Este computador” é aquele em que o Hydor roda, que pode não ser o dispositivo à sua frente.

Para parar de ler uma pasta, clique no × do chip dela. Os documentos dela saem da base; a pasta e seus arquivos não são tocados.

### O que pode ser lido

- **Documentos**: PDF, Word, Excel, PowerPoint, OpenDocument, EPUB, CSV e RTF; também arquivos .doc, .xls e .ppt antigos quando o LibreOffice está instalado neste computador.
- **Texto**: texto simples e Markdown, páginas da web (o texto delas, sem a marcação) e arquivos de código e de dados, como JSON, YAML, Python ou JavaScript.

Ficam de fora: imagens; arquivos e pastas cujos nomes começam com ponto (ocultos); e as pastas que as ferramentas criam, como `node_modules`, `.git`, `dist`, `build`, `target` e `venv`.

Limites:

- Uma pasta é lida até 20.000 arquivos e 12 níveis de profundidade.
- De um arquivo de texto com mais de 4 MB, como um log ou arquivo de dados grande, os primeiros 4 MB são lidos, e o último trecho diz onde ele foi cortado.
- Documentos com mais de 300 MB não são lidos.
- Um PDF escaneado sem camada de texto não tem texto para pesquisar.

Cada documento é dividido em trechos de até cerca de 1.400 caracteres, cada um mantendo a página, o slide, a planilha ou o título de onde veio, para que os agentes possam citá-lo.

## Ver o que uma base de conhecimento contém

Cada base de conhecimento é um cartão. Abaixo do nome, uma linha conta o que ela contém: seus documentos e trechos, quanto dela está pronto para a busca por significado (quando está ativada: “ready to search by meaning”, ou uma porcentagem enquanto ela se prepara, subindo aos poucos) e há quanto tempo foi lida pela última vez (“read 25m ago”). Enquanto está sendo lida, a linha começa com “Reading 12 of 40…”.

Enquanto a busca por significado está ativada mas não consegue deixar os trechos prontos agora, uma linha acima das bases de conhecimento diz o motivo, e os agentes encontram trechos pelas palavras até lá:

- **Search by meaning is setting itself up on this computer**, com o que ela está fazendo (instalando o PyTorch, por exemplo): uma vez, na primeira vez.
- **Search by meaning is starting**: carregando o modelo (baixando-o, na primeira vez).
- **Search by meaning is waiting for memory**, com quanto há livre e quanto ela precisa. Ela tenta de novo a cada poucos minutos; fechar alguns programas ajuda.
- **Search by meaning stopped**, com o motivo. Clique em **Tentar de novo** depois de resolver o problema (instalar o Python, por exemplo), ou tente de novo em [Configurações → Memória](/settings?s=memory&find=Search%20by%20meaning).

- **Mostrar os documentos** lista todos os documentos: o nome ou caminho, depois quantos trechos têm e o tamanho. Clique em um documento para abri-lo. **Ocultar os documentos** recolhe a lista.
  - Um alfinete marca um documento que você fixou para a memória wiki e, enquanto a memória wiki está ativada, o menu **Mais** da linha dele tem **Ler na memória wiki** (fixá-lo) ou **Não ler na memória wiki** (veja [Quando um projeto tem documentos demais](/guide/wiki-memory#when-a-project-has-too-many-documents)).
  - **sem texto** marca um documento sem nada para ler, e **não foi possível ler** um que falhou; aponte para ele para ver o motivo.
- Quando alguns documentos não puderam ser lidos, uma linha vermelha diz quantos, com os primeiros e o motivo de cada um.
- Um arquivo que você soltou pode ser removido com o × no fim da linha dele (em um computador, ele aparece quando você aponta para a linha). Isso exclui a cópia da base. Um documento de uma pasta deste computador não tem ×: remova-o da própria pasta, ou pare de ler a pasta.

## Renomear, mover, ler de novo ou excluir uma base de conhecimento

O botão ⋯ (**Mais**) no canto superior direito de uma base de conhecimento abre o menu dela:

- **Ler de novo agora**: lê de novo os arquivos e as pastas da base na hora, para arquivos recém-adicionados ou uma pasta que mudou, e tenta outra vez os documentos que não puderam ser lidos.
- **Renomear**: abre **Renomear a base de conhecimento**. Digite o novo nome (até 60 caracteres) e clique em **Salvar**.
- **Mover para**: **Conhecimento compartilhado**, ou um dos seus projetos; uma marca de seleção indica onde a base está agora. Em um projeto, só as sessões desse projeto a pesquisam; no conhecimento compartilhado, todas as sessões a pesquisam. Este item aparece quando você já tem projetos.
- **Excluir**: pergunta “Excluir *nome*?” Os trechos dela são apagados, e os arquivos soltos nela junto com eles; as pastas deste computador permanecem como estão. Clique em **Excluir** para continuar.

## Dar documentos próprios a um projeto

Abra os detalhes do projeto, vá até a aba **Memória** e escolha o chip **Documentos**.

- Adicione documentos com **Adicionar** → **Arquivos…**, ou solte arquivos ou uma pasta em qualquer lugar da aba: uma base de conhecimento com o nome do projeto é criada para eles, e os documentos entram na lista.
  - **Adicionar** → **Uma pasta para manter atualizada…** (ou **Adicionar uma pasta** sob o chip) lê uma pasta deste computador no lugar onde ela está, como em [Adicionar uma pasta neste computador](#add-a-folder-on-this-computer); um × ao lado de uma pasta para de lê-la, depois de perguntar.
  - Sem nenhum documento ainda, o chip é uma área de soltar, com **Adicionar uma pasta para manter atualizada** embaixo.
- Cada documento é uma linha (“Documento · 12 trechos · 2,1 MB · lido ontem”). Clique nela para ver de onde ele vem, o formato, o tamanho e os trechos, quando foi lido, **Abrir**, **Remover** e **Ler na memória wiki**.
  - **Remover** serve para um arquivo que você adicionou: isso exclui a cópia que o Hydor guardou.
  - **Ler os documentos novamente**, no menu **⋯**, lê de novo os arquivos e as pastas na hora.
- A caixa de busca acima da lista pesquisa os documentos junto com as notas e a wiki do projeto (veja [Faça uma busca você mesmo](#try-a-search-yourself)).
- Se as sessões do projeto também pesquisam o conhecimento compartilhado é uma opção na aba **Configurações** dele, **Pesquisar também o conhecimento compartilhado**, ativada a menos que você a desative.
  - Desativada, elas pesquisam apenas os documentos do próprio projeto (e, em um grupo, os dos projetos dele).
  - A linha abaixo diz quantos documentos compartilhados existem, com um link **Conhecimento compartilhado**.

Uma base de conhecimento pode ser movida para um projeto pelo menu dela na página Conhecimento compartilhado (**Mover para**), e de volta. O índice de busca próprio da wiki, uma base chamada “Project wiki”, não aparece entre os documentos de um projeto.

## Como os agentes pesquisam seus documentos

Quando há pelo menos uma base de conhecimento, os agentes ganham ferramentas para pesquisar os documentos que a sessão pode pesquisar, para ler mais de um documento ao redor de um trecho e para listar o que as bases de conhecimento contêm. Claude Code, Codex, Custom e os agentes que falam ACP e aceitam servidores MCP (servidores de ferramentas) recebem todas elas.

No início de uma sessão, o agente é informado de quais bases de conhecimento pode pesquisar e quantos documentos cada uma contém; em um projeto, também se cada uma é do próprio projeto, compartilhada ou de um projeto que o grupo dele reúne.

Ele é orientado a pesquisar ali primeiro, antes da web ou da memória, quando uma pergunta pode ser respondida por elas; a responder com base no que os trechos dizem; a citar cada trecho que usar com o arquivo e a página ou parte, e o caminho; e a avisar quando os documentos não respondem à pergunta.

Na conversa, uma busca aparece como uma etapa: **Pesquisou seus documentos**, o que ela procurou e quantos trechos encontrou, ou “nada encontrado”. Clique nela para ver os trechos, cada um com seu arquivo, página e base de conhecimento. Clique em um trecho para abrir o arquivo.

### Por palavras, por significado ou pelo texto exato

Os agentes pesquisam de três maneiras:

- **Por palavras**: trechos que contêm as palavras da pergunta, com as melhores correspondências primeiro. Sempre disponível.
- **Por significado**: trechos que significam o que a pergunta pede, mesmo com outras palavras ou em outro idioma. Isso exige a **Busca por significado**, que fica ativada a menos que você a desative em [Configurações → Memória](/settings?s=memory&find=Search%20by%20meaning).
  - Ela roda neste computador e, enquanto está ativada, todas as bases são preparadas para ela em segundo plano (veja [Memória](/guide/memory#search-by-meaning)).
  - Enquanto está desativada, a página Conhecimento compartilhado e a aba Conhecimento de cada projeto dizem onde ativá-la, e os agentes encontram trechos pelas palavras.
- **O texto exato**: uma frase entre aspas (“prazo de aviso prévio”) ou um padrão entre barras (uma expressão regular, como `/INV-\d+/`), encontrado como o comando grep o encontraria: para nomes, números e códigos. Esses trechos vêm na ordem em que aparecem nos documentos.

Um agente pesquisa por palavras e por significado ao mesmo tempo, a menos que peça apenas um, e uma pergunta entre aspas ou entre barras é buscada exatamente. Ele recebe 8 trechos por vez, a menos que peça mais (até 25), e pode pesquisar uma base de conhecimento pelo nome dela.

### Faça uma busca você mesmo

Na página Conhecimento compartilhado, acima das bases de conhecimento, um campo diz “Faça uma busca, como os agentes fazem: uma pergunta, ou “palavras exatas” entre aspas”. Digite e pressione Enter. Voltam até 10 trechos, cada um com seu arquivo e página, sua base de conhecimento e como foi encontrado: **por palavras**, **por significado**, ou ambos, ou **por exato** para texto exato. Clique em um para abrir o arquivo.

Na página Conhecimento compartilhado, esse campo pesquisa o que uma sessão fora de qualquer projeto pesquisa. Em um projeto, a caixa de busca da aba **Memória** dele pesquisa as notas, a wiki e os documentos do projeto juntos, e nunca o conhecimento compartilhado.

## Quais sessões pesquisam qual conhecimento

| Uma sessão… | pesquisa |
|---|---|
| fora de qualquer projeto | o conhecimento compartilhado |
| em um projeto | os documentos do próprio projeto, e o conhecimento compartilhado, a menos que o projeto o desative |
| em um grupo | os documentos do próprio grupo, os documentos de cada projeto que ele reúne e o conhecimento compartilhado, a menos que o grupo o desative |
| iniciada por outra sessão (um subagente do Hydor) | o que a sessão que a iniciou pesquisa |

As ferramentas de conhecimento nunca trazem os documentos de outro projeto, nem mesmo quando um agente pede um arquivo pelo caminho. Uma base de conhecimento cujo projeto foi excluído passa a ser compartilhada.

## Peça a um agente

- “Reproduza meu teste salvo e diga quais objetos da cena mudaram no último quadro.”
- “Crie um projeto chamado Impostos 2026 para meus recibos e minha declaração de imposto de renda. As sessões dele devem começar como Pesquisador, e todos os agentes nele devem saber que os valores estão em EUR.”
- “Crie um projeto chamado Loja para o meu código em ~/code/shop.”
- “O que o meu projeto Tese guarda nos arquivos dele? Mova a planilha de acompanhamento de leituras para dentro dele.”
- “Salve este relatório no meu projeto Tese, na pasta de relatórios dele.”
- “Em quais pastas tenho trabalhado que ainda não estão em um projeto? Crie projetos para as duas que mais uso.”
- “Quais dos meus projetos vieram do Claude Code ou do Codex?”
- “Mova minha sessão sobre os formulários de imposto para o projeto Impostos 2026.”
- “Tire estas três sessões do projeto delas.”
- “Abra Projetos e me mostre as sessões mais recentes do meu projeto Tese.”
- “Qual dos meus projetos está há um mês sem nenhuma sessão?”
- “Compartilhe meu projeto Tese com qualquer pessoa que tenha o link, só para visualização, por uma semana.”
- “Dê à conta da Maria acesso de edição ao meu projeto Tese.”
- “O que precisa de mim no meu projeto Dense retriever?”
- “O que aconteceu no meu projeto Dense retriever desde a última vez que olhei?”
- “Não crie por conta própria um projeto para ~/code/scratch.”
- “Copie ~/Downloads/contract.pdf para o meu projeto Impostos 2026 e faça com que ele trabalhe também com ~/Documents/Receipts.”
- “Agrupe meus projetos Tese e Notas de leitura em um só chamado Tudo para a tese.”
- “Dê ao meu projeto Tese uma habilidade: citar em APA 7 e verificar se todo DOI funciona antes de eu entregar um capítulo.”
- “Copie a habilidade de redação para o meu projeto Jardim e altere-a lá para usar palavras simples para crianças.”
- “No meu projeto Site da loja, ative a habilidade docker e desative a habilidade deploy do Claude Code, só para esse projeto.”
- “Adicione a pasta ~/Documents/Manuals ao meu conhecimento compartilhado.”
- “Torne meu projeto Impostos 2026 privado: outros projetos não devem poder pesquisá-lo.”
- “Mova a base de conhecimento Contratos para o projeto Impostos 2026 e faça esse projeto parar de pesquisar o conhecimento compartilhado.”
- “Quais bases de conhecimento eu tenho, e quais documentos não puderam ser lidos?”
- “Compartilhe meu projeto Tese com a Maria para que ela possa comentar, por um mês, e com o Nikos para que ele possa editar os documentos.”
- “Com quem o meu projeto Tese está compartilhado, e o que cada pessoa fez por último?”
- “Responda aos comentários da Maria no Capítulo 3 e depois resolva os que você tratou.”
- “Pare de compartilhar meu projeto Tese com o Nikos.”
- “Copie meu projeto Tese para a minha máquina com GPU, sem node_modules, e me avise quando ele estiver lá.”
- “Mantenha este projeto sincronizado com o notebook e a estação de trabalho.”
- “Minha pasta do NAS ~/nas/shop é a mesma pasta que /volume2/dev/shop no NAS. Vincule meu projeto Loja ao que está lá.”
- “Quais dos meus projetos compartilham a pasta com outra máquina?”
- “Meu notebook permite que este servidor o acesse. Envie meu projeto Tese daqui para o notebook e mantenha-o sincronizado.”
- “Mova meu projeto Impostos 2026 para o computador de mesa lá de casa.”
- “Envie o projeto Tese para o meu notebook.”
- “Quais dos meus projetos são mantidos em sincronia com outra máquina, e quais estão aguardando ou retidos?”
- “Sincronize agora meu projeto Tese com o notebook e me diga se algum arquivo foi alterado nos dois lados.”
- “Pare de sincronizar meu projeto Tese com a máquina com GPU.”
- “Quanto o projeto Tese custou a preços de API nos últimos 30 dias, e quais modelos ele usou?”
