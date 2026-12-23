# Sessões

O Codex mantém o turno atual em andamento quando chega um estado ocioso ou uma conclusão anterior. Uma resposta de início recebida depois de uma conclusão rápida não reabre o turno encerrado. Isso evita indicar ociosidade antes de o turno atual terminar.

Se o registro de um turno concluído chegar atrasado, a resposta e o estado de conclusão ainda aparecem juntos. Ao iniciar outro turno, esse estado é redefinido para o novo trabalho.

Uma sessão é uma conversa com um agente, em uma pasta: você diz o que quer, o agente trabalha, e você acompanha, aprova o que ele quer fazer e o orienta. Este tópico cobre tudo sobre sessões: a página inicial e suas opções, o que você vê enquanto um agente trabalha, como enviar mensagens a ele no meio de uma vez, e tudo o que há no menu de uma sessão, de bifurcar e objetivos a worktrees e compartilhamento.

O Hydor mantém as sessões em andamento acessíveis mesmo quando sua pasta de dados tem um caminho longo. O histórico da conversa permanece nessa pasta. Com esses caminhos longos no macOS e no Linux, iniciar uma sessão exige uma conexão temporária privada; se o Hydor não conseguir criá-la, a sessão mostra um erro antes de começar o trabalho.

![Uma sessão em andamento: os passos e as respostas do agente, e um cartão pedindo para executar um comando](images/sessions.webp)

## Começar uma sessão

**Nova sessão** no topo da barra lateral abre a página inicial. Escreva o que você quer que seja feito na caixa de mensagem, confira as opções dentro da caixa e pressione Enter (ou **Início**; no celular, a seta redonda). A página da sessão abre na hora, com a sua mensagem e o agente trabalhando nela (**Em andamento**).

![A página inicial com modelo, pasta e opções dentro da caixa de mensagem](images/sessions-start.webp)

Se a sessão não conseguir começar, a página dela explica o motivo, e **Voltar à página inicial** coloca sua mensagem (e o que você anexou) de volta na caixa.

Se a conexão cair antes de o app responder (o celular entrou em repouso ou a rede mudou), a página mostra **Reconectando…** e, assim que puder, pergunta ao app o que aconteceu com a sua mensagem: a sessão abre se tiver começado, e uma sessão nunca começa duas vezes. Se o app continuar inacessível por cerca de um minuto, a página mostra **Não foi possível acessar o app**; **Tentar de novo** pergunta mais uma vez.

Pouco depois de começar, a sessão recebe seu título: algumas palavras sobre o que você pediu (“Fim de semana em Lisboa”, “Corrigir os testes do checkout”). O modelo auxiliar ([Configurações → Agentes → Modelos](/settings?s=models&find=Helper%20model)) o escreve em segundo plano, sem que nada apareça na conversa.

- **Onde aparece**: a barra lateral, o cabeçalho da sessão e a caixa de busca (na barra lateral, as palavras dele surgem uma após a outra no lugar das da sua mensagem). O Claude Code e o Codex também o recebem, para as listas deles.
- **Até ele chegar**, e quando o modelo auxiliar não consegue responder, o início da sua mensagem ocupa o lugar.
- **Seu próprio título**: um título que você mesmo dá à sessão com **Renomear** nunca é substituído.
- **Uma primeira mensagem vaga** (um link e nada mais, “oi”, “continue”, um erro colado sem palavras suas, ou menos de quatro palavras) recebe um segundo nome, uma única vez, depois da primeira resposta do agente, a partir da sua mensagem e dessa resposta.
  - É mais uma pergunta curta ao modelo auxiliar, sem segunda tentativa.
  - Um título que você ou o agente definirem nesse meio-tempo permanece.
- **Regras para títulos**: você pode dizer ao modelo auxiliar, em palavras, como nomear as sessões (uma data na frente, um número de chamado, um idioma) em [**Regras de título**](/settings?s=general&find=Title%20rules), e um projeto pode acrescentar regras próprias (veja [Configurações](/guide/projects#settings)). Elas valem tanto para a primeira quanto para a segunda pergunta.
- **Sessões confidenciais**: uma [sessão confidencial](#keep-a-session-confidential) é nomeada apenas a partir das suas primeiras palavras ou por um modelo auxiliar neste computador, e nunca uma segunda vez.
- **Na barra lateral**, a sessão aparece listada desde o momento em que você a envia, no topo de **Ativas** (**Iniciando**).

Enquanto a sessão está começando, você pode preparar a próxima mensagem e enviá-la quando estiver pronta.

Na caixa de mensagem, escolha **Modelo** e **Pasta** ou **Projeto**. No computador, o seletor de programa **Executa em** fica logo antes de **Modelo**. A mesma escolha também fica em **Opções → Executa em** em todos os dispositivos. No celular, esses menus abrem na parte de baixo da tela. Abra **Opções** para acessar **Agente**, **Esforço**, **Permissões** e as outras configurações.

### Escolher o agente e o modelo

Em **Opções → Executa em**, você encontra os programas disponíveis e escolhe onde vão rodar.

- **Claude Code**: o agente da Anthropic, com um plano Claude ou uma chave de API.
- **Codex**: o agente da OpenAI, com um plano ChatGPT ou uma chave de API.
- **Custom**: o agente do próprio app, para qualquer modelo: do OpenRouter, do Ollama ou do vLLM. Veja [Custom, o agente do próprio app](/guide/custom).
- Qualquer outro agente que você adicionou e que fale ACP (Gemini CLI, OpenCode, Qwen Code, Goose…), com o comando dele embaixo do nome.

Um Claude Code ou Codex em que você não entrou é tratado assim:

- Ele aparece em cinza, com **Não configurado**: não pode ser escolhido, e **Configurar** ao lado dele abre [Configurações → Agentes → Contas](/settings?s=accounts), onde você entra.
- Se algum lugar já o tinha escolhido, a escolha permanece: **Executa em** o mostra com um ponto âmbar (**Não configurado** quando você aponta para ele), uma linha abaixo da caixa explica o motivo, e nada começa até você entrar ou escolher outro. O Hydor nunca coloca outro programa no lugar por você.
- Na primeira vez, antes de você ter escolhido qualquer coisa, **Executa em** é o Claude Code se você entrou nele, senão o Codex, senão o Custom.

Quando **Executa em** é Custom e o Custom ainda não tem modelo (nenhum adicionado e nenhum plano Claude, ChatGPT ou Grok conectado), uma linha abaixo da caixa avisa isso e a mensagem não pode ser enviada: **Adicionar um modelo** abre [Configurações → Agentes → Modelos](/settings?s=models), e **Configurar o Claude Code ou o Codex** abre [Configurações → Agentes → Contas](/settings?s=accounts).

Na parte de baixo, **Modelos do Custom** abre [Configurações → Modelos](/settings?s=models) e **Adicionar ou gerenciar agentes** abre [Configurações → Mais agentes](/settings?s=agents). Veja [Agentes, contas e modelos](/guide/agents-models).

**Modelo** abre em **Automático**: a sessão começa com o modelo do nível Melhor, o agente principal repassa partes bem definidas a subagentes em níveis mais baratos, e pode passar por conta própria para o do Máximo quando um problema se mostra difícil demais (veja [Níveis: um modelo para cada tipo de trabalho](/guide/agents-models#tiers-a-model-for-each-kind-of-job)). Abaixo dele, o menu lista apenas os modelos do próprio agente escolhido, os de todas as contas dele em que você entrou, juntos:

- O padrão do agente é marcado como “padrão”.
- Versões mais antigas de um modelo ficam atrás de “2 modelos mais antigos”.
- Uma lista longa tem um campo **Buscar modelos** (Enter escolhe a primeira correspondência).
- O Custom lista os modelos que você adicionou em Configurações → Modelos. Outro agente ACP lista os modelos que ele ofereceu na última vez em que foi executado, e o chip só aparece depois que ele for executado.

### Escolher uma pasta, um projeto ou uma nova pasta de tarefa

O chip **Pasta** diz onde o agente trabalha. O menu dele (“Projeto ou pasta para trabalhar”) tem um campo, **Procure um projeto ou pasta, ou digite um caminho**, sobre duas listas curtas, cada linha com a indicação de onde fica:

- **Projetos**: seus projetos por nome, os cinco usados mais recentemente (e o escolhido), cada um com a sua pasta.
  - Escolher um define a pasta como a do próprio projeto, o agente dele e as diretrizes dele para a sessão; o chip passa a mostrar **Projeto** e o nome do projeto.
  - Um grupo de projetos funciona do mesmo jeito, com todos os seus projetos.
  - **Nova**, no fim do título, cria um projeto (sessões, arquivos e memória juntos) e o escolhe. Veja [Projetos e conhecimento](/guide/projects) e [Diretrizes dos agentes](/guide/guidelines).
- **Pastas**: a pasta em uso e as três últimas pastas que você escolheu, cada uma com a pasta em que está. **Procurar**, no fim do título, lista as pastas da sua pasta pessoal.
- **Nova pasta de tarefa** (“uma pasta nova em ~/Hydor”): uma pasta nova para esta tarefa, nomeada pelo dia e por algumas palavras da sua mensagem (como `2026-11-01-plan-trip-lisbon`), em `~/Hydor`, a menos que você defina outro lugar em [Pastas de tarefa](/settings?s=assistants&find=Task%20folders) (Configurações → Recursos → Seus agentes).

A pasta própria de um projeto é o projeto: o menu a lista apenas como projeto, e uma sessão iniciada nela trabalha no projeto, mesmo que a página inicial tivesse a pasta escolhida em vez do projeto.

O menu abre acima ou abaixo do chip, onde houver mais espaço, e cabe sem rolagem: em uma janela pequena ele mostra menos pastas, depois menos projetos, e uma linha como “mais 2” abaixo dos projetos traz de volta o resto.

Digite no campo para encontrar mais:

- Um nome encontra projetos correspondentes, e pastas entre as que você usou recentemente, na pasta em uso e na sua pasta pessoal. A pasta de um projeto, encontrada pelo nome, aparece como o projeto.
- Um caminho (`~/code/`, ou `code/` a partir da sua pasta pessoal) lista as pastas que há ali, como **Procurar** faz. A seta no fim do campo sobe uma pasta; o X, ou Escape, volta às listas.
- ↑ ↓ e Enter escolhem. Tab, ou a seta no fim de uma linha, lista as pastas dentro dela.

Quando a pasta está em um repositório git (e você não escolheu uma nova pasta de tarefa), o menu termina com um interruptor: **Novo worktree a partir de main** (ou de qualquer branch que esteja em uso), “Um novo branch, em uma cópia do” repositório. Com ele ativado, a sessão trabalha em uma cópia própria, em um novo branch; o chip mostra “· novo worktree”. Veja [Trabalhar em um worktree](#work-in-a-worktree).

Se uma sessão ganha uma nova pasta de tarefa por padrão depende do agente: a maioria começa em uma, a menos que você escolha uma pasta; o Programador trabalha na pasta que você escolher, e um agente de um projeto, nesse projeto.

### Escolher um agente

Em **Opções → Agente**, você escolhe quem assume a sessão.

- **Geral** (até você escolher outro; em um projeto que tem um agente próprio, esse agente).
- **Pesquisador**, **Redator**, **Programador**, **Tutor**, **Planejador**, **Analista** ou **Criador de apps**.
- Um dos seus, em **Seus** (os que funcionam em qualquer lugar e os do projeto escolhido).

Aponte para um para ler o que ele faz e qual programa e modelo ele usa. Escolher um também pode definir o programa, o modelo e as permissões que ele sugere (o modelo do nível dele, quando ele pensa com um) e ativar os apps conectados dele. **Criar ou alterar agentes** abre a [página Agentes](/agents). Veja [Agentes](/guide/agents).

### Opções: esforço, permissões e mais

**Opções** reúne o restante. O chip mostra "Opções" ou indica o que você definiu fora do padrão, como "Esforço alto · Planejar · Limite de $5,00". No computador, o menu termina com um lembrete: Shift+Tab na caixa de mensagem alterna as permissões.

![O menu Opções da página inicial com Executa em, Agente, Esforço, Permissões e outras configurações](images/sessions-options.webp)

- **Esforço**: quanto o modelo pensa.
  - **Padrão** usa o esforço do próprio modelo; depois vêm os níveis que o modelo oferece: **Baixo** (raciocínio rápido e leve), **Médio** (equilibrado), **Alto** (raciocínio mais profundo), **Xhigh** (raciocínio extra profundo), **Máximo** (raciocínio máximo) e, em alguns modelos, **Minimalista**, **Nenhum** ou **Ultra**.
  - O Custom oferece esse ajuste para um modelo do seu plano Claude, ChatGPT ou Grok (os esforços que o programa dele lista para o modelo), para um [modelo do OpenRouter](/guide/agents-models#effort-for-openrouter-models) que raciocina (em que **Padrão** é médio) e para o [modelo de um endpoint](/guide/agents-models#other-openai-compatible-endpoints) que raciocina (Baixo, Médio e Alto, ou os níveis que você definir para ele).
  - Outros agentes ACP oferecem esse ajuste quando listam níveis, e modelos sem níveis não têm esse ajuste.
- **Permissões**: o que o agente pode fazer sem perguntar antes. Cada agente tem seus próprios modos; veja [O que significa cada modo de permissão](#what-each-permissions-mode-means).
  - Shift+Tab na caixa de mensagem passa para o próximo.
  - A troca vale na hora, deixando seguir os cartões de aprovação abertos quando o novo modo os permite, e atualiza também os subagentes do Hydor atuais e futuros da sessão.
- **Conta**: só quando o agente tem duas ou mais contas para escolher (Claude Code, Codex ou Grok Build, com outra adicionada em [Configurações → Agentes → Contas](/settings?s=accounts&find=Accounts)).
  - **Automático** ("A que tiver mais uso restante"), a primeira linha e o padrão, começa a sessão em uma conta conectada que ainda tenha uso disponível, a menos usada primeiro.
  - Escolha uma conta e as novas sessões começam nela enquanto ela puder recebê-las; cada conta tem uma linha dizendo quanto dela já foi usado.
  - **Gerenciar contas** abre as Configurações.
- **Confidencial**, um interruptor com um cadeado ("Só modelos neste computador. Nada sai dele."): para um artigo que você está revisando, dados de pacientes ou o código de um cliente. **Executa em** passa a ser **Custom** e **Modelo** passa a ser o melhor modelo instalado aqui. Veja [Manter uma sessão confidencial](#keep-a-session-confidential).
- **Memória**: só quando a memória está ativada nas Configurações. **Ativada** usa e acrescenta o que os agentes lembram; **Desativada nesta sessão** começa do zero e não guarda nada dela. Veja [Memória](/guide/memory).
- **Limite de gastos**: o máximo que esta sessão pode gastar, a preços de API.
  - Digite um valor e pressione **Definir**, ou escolha $1, $5, $10 ou $25; **Sem limite** o remove.
  - A sessão para no limite até você aumentá-lo e avisa você pelo caminho, em 50% e 80% dele, a menos que você mude isso. Veja [Uso, limites e custos](/guide/usage#cap-what-a-session-spends).
- **Regras**: quantas regras chegam à sessão ("2 regras" ou **Nenhum**), e se este agente não consegue aplicar algumas delas aqui. Abre as regras da sessão, onde você adiciona as suas e testa uma etapa. Veja [Regras: o que os agentes podem fazer](#rules-what-agents-may-do).
- **Enxame**: **Desativada**, **Enxame** ou **Campanha**.
  - **Enxame**: um agente líder divide a tarefa em frentes de ataque e inicia um membro para cada uma, com quantos trabalhando ao mesmo tempo o **Tamanho do enxame** permitir ([Configurações → Recursos → Subagentes](/settings?s=children&find=Swarm%20size)). Os membros compartilham o que encontram em um painel e trocam mensagens entre si. Para problemas difíceis; custa várias vezes o que um agente custa.
  - **Campanha** ("Uma grande mudança em partes, cada uma em um worktree"): o líder divide uma grande mudança em partes, cada membro faz uma delas em um branch próprio, com os testes dela, e o líder junta tudo. A pasta precisa ser um repositório git (veja [Campanhas](/guide/engineering#campaigns-a-big-change-in-many-parts)).
- **Pesquisa**: **Desativada** ou **Pesquisa aprofundada**: o agente planeja as buscas, envia pesquisadores atrás de cada parte, confere as afirmações principais em duas fontes e entrega um relatório com citações.
  - Defina **Pesquisadores por vez** (1 a 8), **Rodadas** (1 a 5), **Buscas no total** (10 a 500) e **O relatório** (**Página** ou **Word**).
- **Objetivo**: **Desativada** ("O agente trabalha até achar que terminou") ou **Até terminar** ("Ele trabalha rodada após rodada até que as verificações com que você concorda se cumpram"); o chip de Opções passa então a mostrar "Modo objetivo".
  - Sua primeira mensagem é o objetivo, o agente primeiro descobre como verificá-lo e mostra a você, e nada começa antes de você concordar.
  - Em **Quanto ele pergunta a você**, escolha com que frequência ele pergunta qual caminho seguir.
  - Funciona com todos os agentes, custa muitos turnos e para nos limites com que você concordar (rodadas, dinheiro, tempo). Veja [Objetivos](/guide/goals).
- **Arena**: **Desativada** ou **Comparar modelos**: a mesma mensagem também vai para um ou dois outros modelos que você marcar (um campo **Encontrar um modelo** ajuda em uma lista longa), cada um em uma sessão própria na mesma pasta.
  - Você compara as respostas e fica com a melhor; as outras são arquivadas.
  - Em um repositório git, ative **Novo worktree** no menu da pasta para que cada modelo trabalhe em sua própria cópia.

Algumas opções se excluem:

- Enxame (ou uma campanha) e pesquisa aprofundada comandam subagentes do Hydor, então ativar uma desativa a outra.
- **Objetivo** combina com um enxame (o líder dele tem o objetivo: [Um objetivo para um enxame](/guide/goals#a-goal-for-a-swarm)), mas não com uma campanha, a pesquisa aprofundada nem a arena. Ativar **Objetivo** desativa essas opções, ativar uma delas desativa o objetivo, e uma sessão que lidera uma delas não pode ter um objetivo (o menu dela não tem **Definir um objetivo**).
- **Confidencial** desativa Enxame, pesquisa aprofundada e arena, e ativar uma delas desativa Confidencial (um objetivo pode rodar em uma sessão confidencial).

Enxame, pesquisa aprofundada, arena e objetivo não são mantidos para a próxima sessão, porque custam mais; os números da pesquisa e os modelos da arena que você escolheu ficam guardados neste navegador para quando você os ativar de novo. Veja [Pesquisa aprofundada, segundas opiniões e vários agentes](/guide/research).

### O que significa cada modo de permissão

Cada programa tem seus próprios modos. Escolha um em **Opções → Permissões** ou passe para o próximo com Shift+Tab.

**Claude Code**

| Modo | O que o agente pode fazer |
| --- | --- |
| Perguntar (o padrão dele) | Pergunta antes de edições e comandos que não são permitidos nas configurações dele |
| Aceitar edições | Edita arquivos livremente, pergunta antes de outros comandos |
| Automático | Uma verificação de segurança aprova ações de rotina e pergunta a você sobre as arriscadas |
| Planejar | Só lê e planeja, depois propõe um plano para você aprovar |
| Ignorar | Nunca pergunta (acesso total) |

**Codex**

| Modo | O que o agente pode fazer |
| --- | --- |
| Planejar | Conversa e planeja primeiro; pode fazer perguntas de esclarecimento a você |
| Somente leitura | Lê arquivos e responde; pergunta antes de alterar qualquer coisa |
| Automático (o padrão dele) | Edita arquivos e executa comandos na pasta dele; pergunta para ir além dela |
| Revisão automática | Como o Automático, mas um agente revisor responde aos pedidos de aprovação |
| Acesso total | Sem sandbox e sem aprovações |

Dentro do Docker, o sandbox próprio do Codex não consegue iniciar, então **Acesso total** é o padrão ali e o menu explica o motivo.

**Custom**

| Modo | O que o agente pode fazer |
| --- | --- |
| Perguntar (o padrão dele) | Pergunta antes de editar arquivos e antes de executar comandos; olhar ao redor é livre |
| Aceitar edições | Edita arquivos da pasta livremente, pergunta antes de executar comandos |
| Automático | As etapas de rotina seguem; uma verificação rápida pergunta a você sobre as arriscadas |
| Acesso total | Executa ferramentas e comandos sem pedidos de aprovação nem o sandbox de comandos, usando as permissões da conta do seu computador |
| Planejar | Só lê e planeja: sem edições, sem comandos |

Fora do Acesso total, o Custom pergunta a você antes de comandos arriscados. Em Perguntar, Aceitar edições e Planejar, ele também pergunta antes de ler ou alterar arquivos fora da pasta, ou arquivos que guardam chaves ou senhas; em Automático, a verificação rápida julga esses casos primeiro. Veja [Custom, o agente próprio do app](/guide/custom).

**Antigravity CLI**

| Modo | O que o agente pode fazer |
| --- | --- |
| Perguntar (o padrão dele) | Pergunta antes de edições e comandos, e antes de ler fora da pasta, conforme as configurações dele |
| Aceitar edições | Edita arquivos da pasta livremente, pergunta antes de executar comandos |
| Automático | As etapas de rotina seguem; uma verificação rápida pergunta a você sobre as arriscadas |
| Planejar | Planeja primeiro e espera o seu aval |
| Ignorar | Nunca pergunta (acesso total) |

O **Grok Build** tem os mesmos modos **Perguntar**, **Aceitar edições** e **Ignorar**. Ele planeja sozinho quando percebe que precisa, então não há **Planejar** para escolher, e ele não tem **Automático**.

**Outros agentes ACP** oferecem seus próprios modos, listados depois que o agente for executado.

Algumas coisas valem para todos os programas:

- **Troca**: você pode trocar a qualquer momento, inclusive no meio de um turno. **Ignorar** deixa seguir uma etapa que espera em um cartão e, com qualquer outro modo, a próxima pergunta de novo.
- **Ignorar no Antigravity CLI e no Grok Build**: nenhum dos dois programas oferece a outros apps um modo que nunca pergunta, então em **Ignorar** o Hydor responde aos pedidos deles por conta própria, cada um com sim. Uma pergunta a você continua aparecendo.
- **Automático fora do Custom**: é o próprio do Antigravity CLI, quando ele oferece um (isso exige que o sandbox de terminal dele funcione neste computador). Nos demais, é o do Hydor: segue [as regras e a verificação rápida do Automático do Custom](/guide/custom#auto-mode), e o que isso barraria de vez vira um cartão para você.

### Manter uma sessão confidencial

Algum trabalho não pode sair do seu computador: um artigo que lhe enviaram para revisar (a maioria das conferências e revistas proíbe entregar um manuscrito a uma IA online), registros de pacientes ou clientes, ou o código de uma empresa em que você trabalha sob contrato. Uma sessão confidencial roda em um modelo neste computador, e nada dela é enviado a lugar nenhum.

1. Na página inicial, abra **Opções** e ative **Confidencial** ("Só modelos neste computador. Nada sai dele."). O chip passa então a mostrar "Confidencial".
2. **Executa em** passa a ser **Custom** e **Modelo** passa a ser o melhor modelo instalado aqui; enquanto estiver ativado, os menus deles oferecem só esses. Se ainda não houver nenhum, isso é informado: [Configurações → Agentes → Modelos](/settings?s=models) instala os sugeridos para este computador com um clique.
3. Escreva o que você quer, anexe o artigo ou escolha a pasta dele e pressione Enter. Por exemplo: "Revise o manuscrito anexado como um revisor do NeurIPS: resumo, pontos fortes, pontos fracos, perguntas para os autores e uma nota."

Modelos neste computador são os do Ollama e do vLLM daqui, e endpoints cujo endereço é este computador ou a sua rede privada: `localhost`, `127.0.0.1`, `::1`, `10.…`, `192.168.…`, `172.16.…` a `172.31.…`, ou um nome terminado em `.local` (veja [Conectar o Ollama, o vLLM ou outro endpoint](/guide/agents-models#connect-ollama-vllm-or-another-endpoint)). Os modelos na nuvem do Ollama, cujos nomes terminam em "cloud", rodam em ollama.com e não contam. A página inicial mantém o interruptor ativado para as próximas sessões até você desativá-lo.

Uma sessão confidencial tem um cadeado ao lado do título, no cabeçalho e na barra lateral, e a caixa de mensagem tem uma borda verde discreta; uma linha acima da caixa explica o que isso significa até você fechá-la. Clique no cadeado para ver o que fica ativado e desativado.

- **Desativado**:
  - busca na web e páginas da web, o navegador e a sua tela;
  - apps conectados e suas chaves, apps, publicação e tarefas agendadas;
  - criar, encontrar ou editar imagens, desenhos, gráficos, vídeos ou sons;
  - modelos de fora (pesquisa aprofundada, enxame e arena; uma [segunda opinião](/guide/research) vem apenas de um modelo de outro fabricante neste computador);
  - passar a conversa para outro agente e salvar qualquer coisa na memória;
  - exportar uma página como arquivo (exporte você mesmo a partir da página).
- **Comandos sem rede**: os comandos do agente rodam isolados da rede, em todos os modos de permissão, então nada pode ser baixado, instalado pela internet, enviado por push ou transmitido.
  - Quando o sistema recusa a criação de uma conexão de rede, o resultado do comando também lembra ao agente que esta sessão não tem acesso à rede.
  - Onde isso não é possível (Windows, alguns contêineres), cada comando pergunta a você antes, seja qual for o modo, e a nota do cadeado informa isso.
  - No Linux, comandos isolados da rede também não podem se conectar a sockets Unix locais que poderiam encaminhar solicitações por outro programa. Os canais privados entre o comando e seus processos filhos continuam funcionando. As permissões de arquivos do modo escolhido continuam valendo: cortar a rede não impede outro programa de reagir aos arquivos que o comando pode gravar.
- **Continua ativado**:
  - os arquivos da pasta e os documentos (lidos neste computador);
  - as páginas, imagens e arquivos que você guardou, e a busca nos [chats de IA que você guarda](/guide/web#ai-chat-sites);
  - capturas de tela que ele mostra a você a partir de arquivos, e o conhecimento compartilhado;
  - suas notas de memória e seu perfil (lidos, nunca acrescentados);
  - os subagentes do Hydor, que também são confidenciais;
  - UIs de resposta (sem imagens ou mapas da web).
- **Nada enviado para fora sobre ela**:
  - o título vem do modelo auxiliar quando ele roda neste computador; senão, vem das primeiras palavras da sua mensagem;
  - as notificações dizem apenas "Uma sessão confidencial" e se ela terminou, precisa de você ou falhou;
  - não há link somente leitura, pull request pelo menu dela, nem automação ou app criados a partir dela;
  - agentes de outras sessões e agentes de fora não conseguem lê-la;
  - as respostas dela não mostram imagens da web, e as páginas que ela mostra não carregam nada de fora (então um gráfico que precisa de uma biblioteca da web não será desenhado);
  - o ditado só funciona com reconhecimento de voz neste computador ([Configurações → Recursos → Voz](/settings?s=voice)), e as respostas só são lidas em voz alta com uma voz do seu dispositivo.
- **Continua confidencial**: bifurcações e **Editar a partir daqui** também são confidenciais, e não dá para desativar, para que o que foi dito fique onde está. Para um trabalho que possa sair do computador, comece uma nova sessão.

O que ela não pode prometer: o Hydor verifica onde fica o servidor de um modelo, não o que esse servidor faz; então um endpoint que você configurou na sua rede e que repassa os pedidos a um serviço online é online do mesmo jeito.

O que você copia da sessão, ou abre ou envia de outro lugar por conta própria (um link em uma resposta, uma página que ela criou aberta a partir dos arquivos do projeto, um push feito pela página do Git), fica por sua conta vigiar. O mesmo vale para o que você lê dela em outro dispositivo: as páginas do app chegam até ele como sempre (pelo seu túnel, se você usa um).

### Anexar arquivos, apontar para arquivos, usar comandos

- Escolha **Anexar arquivos** no menu **+** à esquerda da caixa de mensagem. Se não houver captura de tela, o botão de anexar abre o seletor de arquivos diretamente. Você também pode arrastar ou colar arquivos na caixa.
  - Uma mensagem leva até 25 MB de arquivos.
  - As imagens (PNG, JPEG, GIF, WebP) vão para o modelo como imagens, até 8 por mensagem; os outros arquivos (até 20) são salvos neste computador e listados no fim da sua mensagem, para que o agente os abra.
  - Remova um deles com o × antes de enviar.
  - Os arquivos que você anexou ficam esperando na caixa até você enviá-los, mesmo que você vá para outra página (recarregar a página os remove).
- **Anexar uma captura de tela** fica no menu **+** quando há suporte a captura. Escolha uma tela, janela ou aba quando o navegador pedir.
- **@**: digite @ e parte do nome de um arquivo para listar os arquivos correspondentes na pasta; use ↑ ↓ para se mover, Enter ou Tab para inseri-lo e Esc para fechar.
- **/**: bem no início da mensagem, / lista os comandos e as habilidades do agente (do Claude Code), com o que cada um faz.
- **&**: digite & e parte do título de uma sessão para endereçar a mensagem também a outras sessões; veja [Endereçar outras sessões com &](#address-other-sessions-with-).
- O microfone (ditar sua mensagem) e os fones de ouvido (modo de voz mãos livres) ficam ao lado do botão de enviar quando o navegador ou este computador consegue reconhecer fala. Veja [Documentos, imagens, vídeos e voz](/guide/documents-voice).

### O que a página inicial lembra

A página inicial guarda as escolhas de cada lugar em que você trabalha: cada projeto, cada pasta e **Nova pasta de tarefa**, em todos os dispositivos.

- Um lugar guarda o seu **Executa em** (o programa) e o **Modelo** de cada programa.
- Em **Opções**, ele guarda o **Esforço** e as **Permissões**, a **Memória**, o **Limite de gastos**, **Confidencial** e a chave **Novo worktree**. Ele guarda também o **Agente**.
- A conta (**Opções → Conta**) não é guardada por lugar: ela fica em **Automático**, ou na que você escolheu, em todos os lugares.
- Escolher um programa em um lugar traz de volta o que você usou por último com ele ali.

Quando as escolhas de um lugar são guardadas e usadas:

- Um lugar guarda suas escolhas assim que você muda uma delas ali ou começa uma sessão ali; apenas olhar para um lugar não guarda nada.
- Escolha um lugar no chip **Pasta** (um projeto, uma pasta ou **Nova pasta de tarefa**) e a caixa abre com as escolhas desse lugar, enquanto o que você escreveu e anexou continua nela.
- Começar a partir de um projeto (**Nova sessão** no cartão ou na página dele, ou o projeto na barra lateral) abre a página inicial com as escolhas desse projeto, e **Nova sessão nesta pasta** em uma pasta (em Arquivos ou na barra lateral) a abre com as escolhas dessa pasta.
- A página abre no lugar que você escolheu por último.

Um lugar em que você ainda não escolheu nem começou nada abre com os padrões:

- O agente é **Geral**, ou o agente próprio do projeto, quando o projeto tem um (e o que esse agente sugere vale, como quando você o escolhe: o programa dele, o modelo do nível dele e as permissões dele).
- O **Modelo** é **Automático** onde isso é oferecido; senão, o padrão do programa.
- **Esforço** e **Permissões** são os habituais do programa.
- A memória fica ativada, não há limite de gastos, e **Confidencial** e **Novo worktree** ficam desativados.
- **Executa em** continua sendo o programa que você usou por último (na primeira vez: Claude Code, se você entrou nele; senão Codex; senão Custom).

O lugar que você tinha escolhido por último antes de isto ser adicionado mantém as escolhas que você tinha.

Um link para a página inicial pode preenchê-la, por exemplo `/?prompt=Summarize%20my%20notes&agent=codex`. Ele apenas preenche a caixa e as escolhas; nunca começa nada por conta própria. Caracteres invisíveis são removidos de uma mensagem vinda de um link, com um aviso. Você pode adicionar:

- `model=`
- `cwd=` (o caminho de uma pasta)
- `assistant=` (o id de um agente, como `app-builder`, que também escolhe o programa, o modelo e as permissões que ele sugere, a menos que o link indique um programa ou um modelo)
- `confidential=1` (**Confidencial** ativado)

O que você escreve na caixa fica esperando ali enquanto você vai para outras páginas:

- a mensagem e os arquivos que você anexa;
- as opções só para esta tarefa (**Enxame**, **Pesquisa aprofundada**, **Arena**, **Diretrizes** desta sessão);
- a pasta em que um link ou **New agent session here** a abriu.

A caixa se esvazia quando a sessão começa: enquanto o agente se prepara, a seta em **Início** continua subindo; depois a página inicial vira a sessão, com a caixa descendo até o lugar dela na parte de baixo e o que você escreveu subindo como a sua primeira mensagem. A mensagem e essas opções ficam guardadas neste navegador, então continuam ali depois de recarregar a página; os arquivos anexados não.

## Acompanhar o trabalho em uma sessão

Escolha uma sessão na barra lateral para abrir a conversa. No celular, abra primeiro o **Menu**. Você pode trocar de sessão enquanto um agente trabalha. Cada conversa mantém seu próprio rascunho.

Para encontrar uma sessão, expanda o projeto dela na barra lateral ou escolha **Filtrar e agrupar sessões**. Para responder às solicitações de várias sessões, abra a **Caixa de entrada**.

### O cabeçalho

O cabeçalho mostra o ícone, o título, o status e a pasta da sessão. Também indica o nome do programa em que a sessão é executada, como Claude Code ou Codex.

![O cabeçalho de uma sessão concluída: o status com os arquivos que ela alterou, a pasta, o branch e o modelo, Retomar, Detalhes com as linhas adicionadas e removidas, e o menu](images/sessions-header.webp)

- **O ícone do agente e o título** (clique duas vezes nele para renomear), e um cadeado para uma [sessão confidencial](#keep-a-session-confidential).
- **Um status**: **Em andamento**, **Precisa de você**, **Pronto**, **Iniciando**, **Criando memória**, **Parando**, ou “Open in VS Code” para uma sessão que roda em outro lugar. Aponte para ele para ver o que fazer em seguida.
  - **Pronto** aparece quando o agente termina o trabalho, incluindo os comandos e as tarefas em segundo plano. A sessão continua ativa enquanto o Hydor entrega as respostas dos subagentes ou o agente processa as mensagens da fila. Mensagens retidas e tarefas em **Servidores** não contam.
  - Quando o agente dela não está mais em execução, o status diz como o trabalho terminou.
  - **Concluído**: o último turno terminou (com “· 2 files made” ou “· 3 files changed” quando ela criou ou alterou arquivos).
  - **Interrompida**: você a parou ou ela foi cortada antes de terminar.
  - **Falhou**: ela terminou com um erro.
- **A pasta** (clique nela para navegá-la em Arquivos), um selo de pull request, a conta quando ela roda como uma conta adicionada e, em telas mais largas, o branch do git e o modelo.
- **Um botão para o que você pode fazer agora**:
  - **Parar** enquanto um turno está em execução.
  - **Retomar** quando o agente não está em execução (depois de **Interrompida** ou **Falhou**; mais discreto depois de **Concluído**, já que uma mensagem na caixa continua a sessão de qualquer forma).
  - **Continuar aqui** para uma sessão do Claude Code aberta no VS Code ou em um terminal.
- **Detalhes** (mostrando as linhas adicionadas e removidas depois que arquivos mudaram), que abre [o painel de detalhes](#the-details-panel-changes-commands-and-info).
- **Zoom**: enquanto a conversa está com [zoom](#zoom-in-and-full-screen), **− 125% +** com o nível em que ela está.
- **O menu da sessão** (⋯): veja [Tudo no menu da sessão](#everything-in-the-sessions-menu).

### Turnos, passos e respostas

A conversa se lê como um chat. Cada turno é a sua mensagem, o trabalho do agente e a resposta com que ele terminou.

![Um turno concluído: sua mensagem, o resumo do trabalho do agente em quatro partes, a resposta e o botão Arquivos alterados aberto nos dois arquivos](images/sessions-turn.webp)

- **Sua mensagem** aparece à direita, com as imagens e os arquivos anexados, no instante em que você a envia, antes mesmo de o agente recebê-la: o agente aparece trabalhando logo abaixo, e a caixa de mensagem fica livre para a próxima.
  - Se ela não for enviada (sem conexão, limite de gastos atingido), volta a sair da conversa e retorna para a caixa de mensagem, com um aviso que diz o motivo.
  - Uma mensagem longa é recolhida nas primeiras linhas; **Mostrar mais** a abre.
- **O trabalho** fica sob uma linha que o resume: “Trabalhou por 2m 10s · 3 comandos”, “Pensou”, “Interrompido após 40s” ou “Falhou após 5s”, com o custo do turno à direita (“≈ US$ 0,12”).
  - Clique no custo para ver o [tempo e custo](/guide/sessions#a-turns-time-and-cost) do turno.
  - Em um plano (Claude Code, Codex), esse valor é o que seus tokens custariam nos preços da API, não o que você paga; se o preço do modelo não for conhecido, aparecem os tokens no lugar.
  - Enquanto o turno é executado, a linha diz “Trabalhando · 1m 2s” (ou “Aguardando você”) e o resumo do trabalho cresce conforme as coisas acontecem. Depois de turnos anteriores, ela acrescenta quanto tempo a sessão já trabalhou ao todo, somando todos os turnos: “Trabalhando · 1m 2s (47m)”.
  - Um turno concluído recolhe o trabalho; clique na linha para abri-lo.
- **O resumo do trabalho**: cada nota curta que o agente escreve entre os passos (o que encontrou, o que fará em seguida) inicia uma parte, e os passos dados depois ficam dentro dela.
  - Uma parte concluída vira uma linha com um visto: a nota em poucas palavras (“Executar primeiro os testes do checkout para ver o que falha”, “Aplicar o desconto primeiro e arredondar uma só vez”), quantos passos deu e as linhas que alterou. Clique nela para ver a nota inteira e cada passo.
  - A parte em andamento mostra a nota do agente por inteiro e, abaixo dela, o passo em curso, como “Editando total.ts · 4 s”; clique nessa linha para ver os passos da parte até agora.
  - Os passos dados antes da primeira nota do agente formam uma parte com o nome do que fizeram (“Executou 3 comandos, leu 2 arquivos”).
  - Um turno longo mostra as partes mais recentes; **Mostrar 12 partes anteriores** exibe o restante.
- Os **Passos** têm nomes em linguagem simples: “Executar os testes”, “Ler index.ts”, “Pesquisou na web”, com o próprio comando em letra mais discreta. Clique em um para ver o que ele fez.
  - Um comando que verifica o trabalho informa como foi em uma linha própria, lida do que ele imprimiu, sem custo em tokens: “214 passaram” ou “2 com falha · 212 aprovados” para testes, “Sem erros” ou “3 erros” para uma verificação de tipos ou um linter, “Compilado” ou “Falha na montagem” para uma compilação. Ele lê a saída do test runner do node, de `npm test` e `npm run check` do próprio Hydor, vitest, jest, pytest, cargo, go, tsc, eslint, ruff, mypy, pyright, clippy, vite e webpack, e qualquer outra verificação pelo código de saída. No celular, só a primeira contagem aparece.
  - O Claude Code executa por conta própria um comando, ou outro passo que altera algo. Os passos do próprio Hydor que o agente pediu depois dele, na mesma mensagem (pesquisas na web, leitura de páginas…), esperam até que ele termine.
  - Um passo assim mostra **Aguardando** no lugar do relógio, discretamente, até começar de fato; então o relógio conta a partir desse momento, e um passo concluído mostra o tempo que realmente levou.
  - A linha do resumo para o passo em andamento nomeia o passo que está realmente em execução.
- Os **Pensamentos** aparecem como “Pensou por 12s” com o primeiro título; clique para lê-los.
- **A resposta** é o que o agente escreveu depois do último passo. As páginas que o agente mostrou ficam junto dela.
  - Enquanto o agente trabalha, uma nota curta escrita depois do último passo aparece no resumo, como a parte em andamento; se o turno termina ali, ela se torna a resposta.
- **O que não funcionou**: quando um agente tenta mostrar algo a você (capturas de tela, arquivos, uma página, um documento que ele salva) e não dá certo, ele lê o motivo e, na maioria das vezes, tenta de novo.
  - A tentativa é um dos passos dele, marcado em vermelho, como “Não foi possível mostrar as capturas de tela”; clique nele para ver o que foi pedido e o que voltou. Só quando o turno termina sem que funcione é que essa linha aparece junto com a resposta.
  - Um agente que pede algo ao Hydor com palavras um pouco diferentes das que o Hydor espera é entendido do mesmo jeito, então a maioria desses casos nunca falha.
- **Respostas entre passos**: o que o agente escreve entre os passos e que tem cara de resposta (a resposta a uma mensagem que você enviou enquanto ele trabalhava, ou o que ele encontrou antes de seguir, em vários parágrafos, uma lista ou uma tabela) também aparece como resposta, no seu lugar, sem ficar recolhido dentro do trabalho.
  - O trabalho de antes e o de depois ficam, cada um, sob uma linha própria, como “Trabalhou por 20s · 2 comandos”.
- **Arquivos alterados**: sob a resposta, um botão informa quantos arquivos o turno alterou, com as linhas adicionadas e removidas.
  - Clique nele para ver a lista e depois em um arquivo para ver seu diff (com um só arquivo, o diff abre direto); **Abrir arquivo** o abre.
  - Mais de cinco ficam recolhidos em “Mostrar mais 3 arquivos”.
  - Os botões de commit e de memória do turno ficam na mesma linha, ao lado, e cada um abre abaixo dessa linha.
- **Verificações e git**: ao lado, um chip diz no que deram as verificações do turno (testes, verificação de tipos, lint, compilação), contando apenas as que rodaram depois da última edição: **Verificações aprovadas**, “2 testes com falha”, “3 erros de tipo” ou **Não executado de novo após a última edição** quando ele alterou arquivos depois da última verificação.
  - Clique nele para ir até esse comando: o trabalho se abre, e o passo com ele, no que falhou primeiro.
  - No último turno da sessão, um segundo chip mostra em que pé estão as alterações no git, consultado ao git quando o turno terminou e apenas sobre os arquivos que o turno alterou (outra sessão pode trabalhar no mesmo repositório): **Sem commit**, “2 commits · não enviados”, **Commit feito** ou **Enviado**. Ele aparece quando a sessão está em um repositório git e o turno alterou arquivos ou fez um commit.
- **Pull requests, issues e sessões em palavras**: um link para um pull request ou uma issue no GitHub ou no Gitea, em uma resposta ou na sua própria mensagem, aparece como um pequeno chip: o ícone e a cor do estado (aberto, rascunho, mesclado ou fechado), o título, o número e um ponto para as verificações (verde, vermelho ou em execução). Ele abre a página no servidor de origem. Um `#123` (ou `owner/repo#123` para o mesmo repositório) em uma resposta ou na sua mensagem aparece da mesma forma quando a pasta da sessão é um repositório git cujo remoto está em uma das suas contas. Um link para outra sessão do app (`/s/…`) aparece como um chip com o título dessa sessão e um ponto pulsante enquanto ela está trabalhando; ele abre essa sessão aqui.
  - É preciso ter uma conta para esse servidor em [Configurações → Controle de versão](/settings?s=scm) (ou o GitHub CLI conectado). O app consulta o servidor por conta própria e guarda a resposta por alguns minutos; seu token nunca chega ao navegador.
  - Links para os quais o autor escreveu palavras (`[the dark mode change](…)`) mantêm essas palavras, com o ícone do estado na frente.
  - Sem conta, com um servidor desconhecido ou sem resposta, o link ou o `#123` fica exatamente como foi escrito. Em uma [sessão confidencial](#keep-a-session-confidential) nada é consultado em um servidor.
- **Documentos criados**: sob a resposta, os documentos que o agente criou ou alterou no turno (PDF, Word, Excel, PowerPoint, LaTeX, notebooks, Markdown e outros) aparecem como cartões marcados como **Nova** ou **Atualizado**, quer o agente os tenha entregado, quer não.
  - Nomes de arquivos e caminhos na resposta são links que abrem o arquivo em uma janela sobre a conversa ([Documentos que ele criou ou alterou](/guide/documents-voice#documents-it-made-or-changed-and-file-names-in-its-reply)).
  - Em uma tela larga, quando o turno criou ou alterou apenas um, ele também abre ao lado da conversa.
- **Commits**: quando o agente fez commits no turno, um botão sob a resposta avisa: **Commit feito** · o título do commit, ou “3 commits” com os branches, e as linhas adicionadas e removidas.
  - Clique nele (com vários, depois em um commit) para ler a mensagem inteira, quem o fez e quando, seu hash (clique para copiar) e todos os arquivos que ele alterou, cada um com seu diff.
  - **Abrir no Git** o abre no repositório da sessão na [página do Git](/git).
  - Um commit que o agente corrigiu (amend) ou desfez com rebase no mesmo turno fica de fora.

Outras coisas que você pode ver em uma conversa:

- O agente também pode manter uma lista de verificação (**Planejar** ou **Afazeres**, com quantos itens estão concluídos), que vai sendo marcada conforme ele trabalha.
- As notas do app vêm depois do turno a que se referem: o que a memória guardou, uma segunda opinião, um limite de gastos atingido ou um ponto de verificação cruzado, a troca para um modelo mais barato, o cartão dos subagentes que um turno iniciou.
- As mensagens de outras sessões aparecem como “De …”, e a resposta de um subagente (do Hydor, do Claude Code ou do Codex) como “Resposta de …” (clique para ler a resposta).
- A execução de uma tarefa agendada começa com uma linha que nomeia a tarefa.

Como se movimentar pela conversa:

- Linhas de dia (“Ontem”, “Hoje”) separam os dias; uma conversa toda de hoje não tem nenhuma.
- As mensagens mais antigas são carregadas conforme você rola para cima, ou com **Mostrar mensagens anteriores**.
- As mensagens e respostas novas entram no fim da conversa, sem deixar espaço vazio embaixo delas.
- Quando uma resposta fica longa o bastante para preencher a tela, a visualização para na primeira linha e fica ali enquanto a resposta cresce, para que você leia uma resposta longa desde o começo; uma resposta curta simplesmente fica embaixo do que veio antes.
- Quando você rola para cima enquanto o agente trabalha, a visualização fica onde você está. **Mais recente** leva você de volta ao fim, e também aparece enquanto uma resposta continua sendo escrita abaixo da tela.

Sob cada mensagem:

- Sob cada resposta concluída ficam **Copiar mensagem**, **Bifurcar a partir desta resposta** e **Ler em voz alta**. **Bifurcar a partir desta resposta** funciona em qualquer resposta do Claude Code, e na última resposta de um turno concluído no Codex e no Custom, pois esses bifurcam um turno inteiro.
- Sob a última resposta de um turno em que o agente usou uma ferramenta ou mostrou um cartão, **Fazer isto de novo…** (as setas em círculo) faz esse trabalho outra vez sem que você precise pedi-lo de novo (não em uma sessão confidencial):
  - **Transformar em app** cria o rascunho de um app a partir do turno, mantendo suas correções ao longo do caminho na tarefa dele e seus cartões como resposta ([A partir de uma sessão que deu certo](/guide/apps#make-your-own-app)).
  - **Executar a cada…** abre uma nova [tarefa agendada](/guide/tasks) com o que você pediu.
- Sob cada mensagem sua, **Copiar mensagem**, **Editar a partir daqui** e a hora em que foi enviada aparecem sempre, não só quando você passa o mouse.

### Tempo e custo de um turno

O custo à direita da linha de um turno concluído (“≈ US$ 0,12”, ou os tokens quando o preço do modelo não é conhecido) abre **Tempo e custo**, para você ver por que um turno demorou ou custou muito.

![O painel Tempo e custo de um turno: uma barra com o destino do tempo, os tokens lidos, em cache e gerados, e o custo com o que o cache economizou](images/sessions-cost.webp)

- **Duração**: uma barra mostrando para onde foi o tempo do turno, cada parte com sua fatia e sua duração:
  - **O modelo** (ler o que recebeu, pensar e escrever);
  - **Comandos**;
  - **Leitura e edição de arquivos**;
  - **A web**;
  - **Outras etapas** (subagentes, ferramentas de apps conectados);
  - **Aguardando você** (aprovações, perguntas e formulários, do momento em que cada cartão apareceu até você responder);
  - **O restante** (a inicialização e o intervalo entre os passos).
  - Passos executados ao mesmo tempo contam uma só vez.
  - Sob a barra, “Primeira resposta ou passo após 3 s” diz com que rapidez o agente começou.
- **Tokens**:
  - **Lido do zero**;
  - **Gravado no cache** (lido do zero e guardado pelo provedor do modelo, para que a próxima requisição o leia por menos);
  - **Lido do cache**, com sua fatia do total lido;
  - **Gerado** (respostas, pensamentos e passos).
- **Custo**: o custo do turno e, quando o preço do modelo é conhecido, o de cada tipo, com “O cache economizou cerca de US$ 0,80.”
  - Em um plano (Claude Code e Codex, a menos que uma sessão use crédito de API), aparece “Nos preços da API: em um plano você paga a mensalidade do seu plano”.
  - Se o preço do modelo não é conhecido, aparece que o custo dele não é contabilizado.

Os turnos do Claude Code informam o tempo do próprio modelo e a primeira resposta; nos outros agentes, a parte do modelo é o seu pensamento. O custo e este painel aparecem em telas mais largas.

### Matemática, diagramas, figuras e imagens nas respostas

Os agentes escrevem as respostas para este app, não para um terminal, então uma resposta pode conter mais do que texto. Todo agente sabe fazer isso e usa estes recursos por conta própria quando deixam a resposta mais clara:

- **Formatação**: títulos, listas, tabelas, negrito e código, organizados para facilitar a leitura.
  - Um bloco de código tem **Quebrar linhas** na barra (ao lado de **Tela cheia** e **Copiar**): ativado, as linhas longas quebram na borda em vez de escapar para o lado. Vale para cada bloco e volta ao normal quando você recarrega.
- **Matemática**: equações desenhadas como em um livro didático, dentro de uma frase ou isoladas em uma linha própria, e equações químicas (2H₂ + O₂ → 2H₂O).
  - Números entre pares de cifrões (`$1$`, `$0$`) também são matemática; preços comuns como US$ 4,70 continuam sendo dinheiro.
- **Diagramas**: fluxogramas, diagramas de sequência e de estados, linhas do tempo, mapas mentais, gráficos de Gantt e de pizza, desenhados nas cores do app, claro ou escuro.
  - A barra acima de um diagrama tem **Mostrar o código** (o que o agente escreveu; o mesmo botão mostra o diagrama de novo), **Salvar como imagem (SVG)**, **Tela cheia** e um botão que copia o código.
  - Um diagrama que não pode ser desenhado mostra o código, com o motivo.
- **Figuras e pequenas ferramentas**: um gráfico, uma figura anotada, uma calculadora, uma simulação com controles deslizantes ou um quiz curto rodam dentro da resposta, isolados do app e dos seus arquivos, como as páginas que os agentes mostram.
  - Assumem o visual do app e crescem para caber (**Ver tudo** abre uma figura alta).
  - A barra tem **Mostrar o código** (**Mostrar** volta), **Salvar como arquivo** e **Tela cheia**.
  - As opções em que você clica nela vão para a sua caixa de mensagem.
  - Enquanto a resposta ainda está sendo escrita, ela se monta no lugar (“Escrevendo…” até ter algo para mostrar) e ganha vida quando está completa.
- **Imagens**: fotos da web (um lugar, um produto, uma planta, uma obra de arte) e imagens deste computador, ajustadas à resposta.
  - Clique em uma para vê-la grande, onde **Editar** a abre no editor de imagens ([Editar imagens e vídeos](/guide/library#edit-pictures-and-videos)).
  - Em uma sessão, escolha **Marcar** para desenhar na imagem. **Adicionar à mensagem** coloca uma cópia marcada e as notas no rascunho. Revise antes de enviar. O original não muda.
  - Várias imagens em sequência aparecem em grade, cada uma com a descrição embaixo: duas lado a lado, quatro em duas por duas, mais de quatro em três por linha (duas no celular). Clique em qualquer imagem de uma resposta e o visualizador reúne todas, com setas para passar de uma à próxima.
  - Capturas de tela de um app ou de uma página vêm como um único cartão, que você revisa ao lado da conversa ([Revisar as alterações de um agente em um app web](/guide/files-git#review-an-agents-changes-to-a-web-app)).
  - As imagens da web chegam pelo servidor deste app, então o site que as hospeda nunca vê o seu navegador. Uma que não pode ser carregada aparece como um link para ela.

Para receber apenas texto simples, diga isso nas suas [Diretrizes dos agentes](/guide/guidelines) (“Responda em texto simples, sem diagramas nem imagens”) ou na sua mensagem. Você também pode pedir qualquer um desses recursos com palavras simples: “desenhe os passos como um fluxograma”, “mostre uma imagem disso”, “me dê um controle deslizante para testar outros valores”.

### UIs de resposta: cartões, gráficos e mapas nas respostas

Quando parte de uma resposta é algo para olhar, comparar, escolher, acompanhar, experimentar ou praticar em vez de ler, o agente a mostra em uma das UIs de resposta do app: mais de 230 cartões, tabelas, gráficos, mapas, galerias, linhas do tempo e pequenas ferramentas prontos, preenchidos com o conteúdo da própria resposta. A maioria das respostas com mais de algumas linhas tem uma parte assim, então você os verá em quase todas.

Alguns exemplos do que vira um cartão:

- Opções para comparar viram uma tabela com o melhor valor de cada linha marcado.
- Uma receita vira um cartão cujas porções ajustam as quantidades.
- Uma previsão do tempo vira as próximas horas e os próximos dias.
- Lugares viram um mapa com marcadores numerados.
- Um quiz ou problemas de prática viram perguntas que você responde ali mesmo.

Cada um se monta aos poucos conforme a resposta chega, no visual do app, claro ou escuro. No celular, cada um se ajusta à tela estreita:

- Nomes e rótulos passam para mais linhas em vez de serem cortados.
- Uma tabela que é principalmente texto mostra cada linha como um bloco próprio (**Ordenar por** os ordena).
- Uma tabela larga de números rola para o lado, com a primeira coluna sempre à vista.
- Tocar em um gráfico mostra os valores que aparecem ao apontar para ele no computador.

O que você pode fazer com eles e como funcionam:

- **O que você pode fazer em um**: ordenar e filtrar uma tabela, trocar um gráfico pelos seus números, marcar itens de uma lista de verificação, iniciar os temporizadores de uma receita, virar flashcards, associar pares ou preencher lacunas, responder às perguntas de um guia de solução de problemas, girar uma roleta para escolher por você, mover os controles deslizantes de uma calculadora ou do gráfico de uma função, reproduzir um vídeo.
  - O que você marca ou responde continua lá quando você volta à conversa neste dispositivo (as respostas de prática também).
  - Um botão com **Enviar** (**Enviar minha escolha**, **Enviar minha pontuação**, **Enviar meu resultado**, **Enviar** e semelhantes) envia na hora o que ele indica como sua próxima mensagem, como se você a tivesse digitado e pressionado Enter: a opção que você escolheu, a pontuação do seu quiz, onde a roleta parou. **Enviado** ao lado indica que foi enviado.
  - O que você estiver escrevendo continua na caixa de mensagem; quando a sessão não pode receber uma mensagem naquele momento (outra ainda está a caminho), as palavras vão para a caixa, para você enviar.
  - Alguns vão além:
    - Os **Problemas de prática** que você responde com suas próprias palavras ou números são corrigidos na hora (um número dentro de uma tolerância, palavras sem se importar com maiúsculas; uma resposta certa cujo único deslize é um acento avisa isso).
      - **Mostrar uma dica** dá as dicas uma de cada vez; a solução passo a passo aparece depois de uma tentativa, ou quando todas as dicas já foram mostradas.
      - Você recebe uma pontuação, e **Enviar meus resultados** a envia ao agente.
      - A sua resposta a uma pergunta aberta vai com **Enviar para correção**, para o agente corrigir.
    - **Código que você pode executar e alterar**: um playground executa JavaScript, Python ou uma pequena página web ali mesmo, isolado do app, com a saída (e os gráficos do Python) logo abaixo.
      - **Executar**, **Redefinir**, **Copiar** e **Enviar meu código** (ele vai para o agente dar uma olhada) estão nele, e ele pode propor tarefas para experimentar.
      - O Python é carregado da web na primeira vez, por isso não funciona em uma [sessão confidencial](/guide/sessions#keep-a-session-confidential).
    - **Um passo a passo de código** explica o código como uma visita guiada: passos numerados ao lado do código, cada um destacando as linhas que explica enquanto o restante fica esmaecido.
      - Percorra-os com as setas (ou as teclas **←** e **→**), ou toque em uma linha para abrir o passo que a explica.
      - **Perguntar sobre este passo** coloca uma pergunta sobre ele na sua caixa de mensagem.
    - **Um programa executado passo a passo** mostra em que ponto o programa está a cada passo: a linha em que ele está, suas variáveis (o que acabou de mudar fica marcado), as chamadas em andamento e o que ele já imprimiu até agora.
      - Volte e avance, arraste o controle deslizante ou toque em reproduzir.
      - Quando ele pede que você preveja a saída antes, digite seu palpite e pressione **Verificar**.
      - **Perguntar sobre este passo** também funciona aqui.
    - **Um grafo de rede** mostra como as coisas se conectam (um mapa de conceitos, os personagens de um romance, o que depende do quê): toque em um nó para destacar suas ligações e ler sua nota, arraste os nós, leia a legenda ou mude para a visualização em **Lista**.
    - **Texto anotado** marca trechos de um texto: toque em um para ler sua nota (uma correção, um comentário, um significado) e a mudança que ele sugere, ou **Perguntar sobre isto**. Filtre as notas por tipo, alterne entre **Original** e **Corrigido** e use **Copiar texto corrigido**, ou ouça o texto.
    - **Uma checagem de fatos** examina afirmações uma a uma, cada uma com seu veredito, o motivo, o grau de certeza do agente e as evidências a favor e contra, com fontes. O resumo dos vereditos no alto filtra as afirmações quando você toca nele.
    - **Acompanhamentos** são de dois a cinco botões com próximas perguntas ou passos no fim de uma resposta: toque em um para enviá-lo como sua próxima mensagem quando a caixa de mensagem estiver vazia, ou para acrescentá-lo ao que você está escrevendo. Um botão que você já usou ganha uma marca de verificação.
    - **Listas que você reorganiza e devolve**: mova itens entre os níveis de uma lista de níveis, escolha um de dois por vez até achar seu favorito, mude o impacto ou o esforço de uma ideia e veja as prioridades se reordenarem, ou marque com estrela as ideias de um painel de brainstorming.
      - **Enviar minha lista de níveis**, **Enviar meu ranking**, **Enviar minhas prioridades** e **Desenvolver estas** enviam o resultado ao agente.
    - **Cartões que você continua usando**: marque os remédios de hoje, uma lista de mala ou uma lista de compras conforme avança, anote a pontuação rodada a rodada, ou marque uma tarefa de manutenção como **Feito hoje**. O que você marca ou acrescenta continua neste dispositivo quando você volta.
    - **Números que o cartão calcula**: a quitação de uma dívida, um plano de aposentadoria, ofertas de emprego, um contracheque, um ritmo de corrida, horários de sono, o tamanho de uma amostra, os aumentos de um telescópio, uma razão de contraste ou uma tabela-verdade são calculados no próprio cartão a partir do que você muda, então os valores ficam certos seja o que for que o agente tenha escrito.
- **Imagens**: um item sem imagem, ou cuja imagem não consegue carregar, aparece sem ela, com o texto ocupando o espaço, para não sobrar uma caixa vazia.
- **Links**: tudo o que uma resposta cita e que você possa querer abrir (um lugar, um produto, um artigo, um livro, um filme, um evento, uma página) tem um link para a sua própria página, nas palavras do agente e nos cartões, para você nunca precisar procurar de novo.
  - Em um cartão, um nome com link aparece sublinhado com um pequeno ↗ depois dele, para você perceber que é um link também no celular: toque ou clique para abrir a página em uma nova aba (em um cartão em que você escolhe uma opção, ele abre a página sem escolher a opção).
  - O endereço de um lugar o abre no Google Maps, e uma tabela pode transformar uma coluna de nomes em links.
- **Números de uma planilha ou de um arquivo**: uma tabela, um gráfico, números-chave, um ranking, um histograma ou valores em um mapa podem ler seus números de uma das suas planilhas (veja [Planilhas](/guide/library#spreadsheets)), ou de um arquivo CSV, TSV, JSON ou JSONL na pasta da conversa ou na do seu projeto, em vez de guardá-los.
  - Os agentes fazem isso quando os números estão lá, quando há mais de algumas dezenas de linhas, ou para um cartão que você talvez queira guardar: o cartão soma, conta, agrupa, filtra e ordena os números por conta própria, então nada é digitado de novo.
  - Ele mostra os números mais recentes a cada vez que é exibido (as linhas que você acrescentar depois também, a menos que ele indique um intervalo fixo de células).
  - Uma linha abaixo diz de onde eles vieram (**Dados de** *Shop numbers · Sales*, um link que abre a planilha ou o arquivo), quando foram lidos e, quando mostra apenas uma parte, quanto (“1.000 de 12.400 exibidas”). **Ler de novo** os lê mais uma vez, e quando você salva a planilha o cartão se redesenha sozinho.
  - Se a planilha, sua aba, uma coluna ou o arquivo não existir mais, o cartão avisa isso em palavras simples, com **Tentar de novo**.
  - Um cartão lê apenas arquivos nas pastas da sua conversa, não em outros lugares do seu computador, de até 50 MB (20 MB para um arquivo JSON) e suas primeiras 1.000.000 de linhas.
  - Uma planilha feita em uma [sessão confidencial](/guide/sessions#keep-a-session-confidential) só é lida por cartões dessa sessão.
- **Dados escritos de outra forma**: às vezes um agente escreve os dados de um cartão em uma forma diferente da que o cartão aceita, por exemplo as linhas de uma tabela como listas simples, ou os pontos bons e ruins de cada opção sob a opção em vez de em linhas.
  - O cartão mostra tudo do mesmo jeito: o app coloca cada coisa onde o cartão tem lugar para ela e mostra os dados com os quais não consegue montar um cartão como rótulos e valores simples, para que nada da resposta se perca.
  - O agente fica sabendo disso com a sua próxima mensagem, para que o próximo cartão já saia certo.
- **Ao passar o mouse** (ou ao chegar nele pelo teclado), uma pequena barra no canto superior direito:
  - **Mostrar os dados** mostra o que o agente escreveu (para um cartão que lê uma planilha ou um arquivo, de onde ele lê e o que mostra disso; **Mostrar** volta).
  - **Copiar como texto** o copia como texto simples.
  - **Tela cheia** mostra o cartão sozinho sobre a página, tão largo quanto a sua janela (no celular, a tela inteira), com rolagem quando for alto; **Esc**, **Fechar** ou um clique ao lado dele leva você de volta.
  - Em **Mais** (…): **Fixar em um painel** guarda uma cópia do cartão em um dos seus painéis, um que você escolher ou um **Novo painel…** que você nomear ali, para voltar a ele ao lado de outros cartões (veja [Painéis](/guide/library#boards)).
  - Também em **Mais**: **Salvar como imagem** salva um PNG do cartão como ele aparece, no tema em que você o vê e com o dobro do tamanho para continuar nítido, com o nome do seu título.
  - **Copiar como imagem** coloca a mesma imagem na área de transferência, para colar em uma mensagem ou em um documento (onde o seu navegador permite que páginas façam isso). A tela cheia tem esses mesmos dois botões no alto.
  - Um cartão com um mapa, um gráfico desenhado por uma biblioteca de gráficos, um reprodutor de vídeo ou a saída de um playground de código dentro dele não tem botões de imagem (ele ainda pode ser fixado): essas partes não podem ser desenhadas em uma imagem.
- **Quando os agentes os usam**: os agentes são instruídos a usar um para cada parte de uma resposta que seja algo para olhar, comparar, escolher, acompanhar, experimentar, praticar ou guardar, o que acontece na maior parte do tempo em uma resposta com mais de algumas linhas.
  - Essas partes são: opções para ponderar, coisas com imagens e detalhes (lugares, produtos, filmes, livros, pessoas, artigos, notícias), números, tempo e planos, coisas a fazer, coisas a aprender, textos a revisar, afirmações a verificar e próximos passos que você talvez queira dar. Eles preenchem as imagens e reproduzem um vídeo onde assistir ajuda mais do que uma foto.
  - O que um cartão não consegue dizer (o raciocínio, o conselho, as ressalvas) fica nas palavras do agente. Conversa comum, uma resposta curta a uma pergunta curta e alterações de código continuam como texto.
  - Cada resposta, a primeira e todas as seguintes, pode conter vários, um para cada uma de suas partes (o roteiro de uma viagem, a previsão do tempo e uma lista de mala), então uma conversa reúne quantos suas respostas precisarem; uma resposta posterior pode mostrar um de novo com os dados atualizados.
  - O agente encontra os que servem com uma só busca: pelo nome, para os que já conhece, e com algumas palavras sobre o que cada outra parte mostra (por palavras e, quando a **Busca por significado** está ativada em [Configurações → Memória](/settings?s=memory), também por significado), então nunca recebe todos de uma vez.
  - Os [agentes integrados](/guide/agents#the-built-in-agents) apoiam-se cada um nos que combinam com o seu trabalho.
- **Nos seus apps**: a resposta de um app também pode ser um cartão desses, preenchido pelo agente do app a cada execução (veja [A resposta](/guide/apps#the-answer)), e **Fazer isto de novo…** sob uma resposta que mostrou cartões cria um app cuja resposta são esses cartões.
- **Veja todos**: [UIs de resposta](/answers) mostra cada uma com um exemplo, por grupo: resumos, comparações, compras, lugares e viagens, comida, planos, trabalho e negócios, números e gráficos, dinheiro, aprendizado, ciência, mídia, pessoas e esportes, escrita e código. **Reproduzir durante o streaming** mostra uma chegando como uma resposta a traria.

Peça uma também com palavras simples: “compare em uma tabela”, “coloque em um mapa”, “me faça um quiz sobre isso”, “me dê problemas de prática sobre isto”, “marque meu ensaio com o que corrigir”. Suas [Diretrizes dos agentes](/guide/guidelines) (“Responda em texto simples, sem cartões nem gráficos”) ou a sua mensagem podem pedir texto simples.

### Zoom e tela cheia

Uma conversa pode ser exibida maior ou menor por conta própria, enquanto a barra lateral, o cabeçalho e a caixa de mensagem continuam como estão. Tudo nela aumenta ou diminui (texto, código, cartões e imagens) e as linhas são quebradas de novo para caber. Os níveis são 67, 80, 90, 100, 110, 125, 150, 175 e 200%; cada dispositivo guarda o seu, para todas as suas sessões.

- **Chaves**: **Ctrl** (**⌘** no Mac) com **+** ou **=** aumenta o zoom, com **−** diminui e com **0** volta a 100%.
  - No app para desktop, estes atalhos também estão em **Exibir → Aumentar zoom**, **Diminuir zoom** e **Tamanho real**; fora de uma sessão, eles aplicam o zoom à janela inteira.
  - Com a conversa já em 100%, **0** redefine o zoom do próprio navegador ou da janela.
- **Mouse e trackpad**: segure **Ctrl** e role, ou faça o gesto de pinça no trackpad. No Safari, a pinça também funciona.
- **O cabeçalho**: enquanto o nível não for 100%, **− 125% +** aparece ao lado de **Detalhes**; clique na porcentagem para voltar a 100%.
- **O menu**: o menu ⋯ da sessão sempre tem uma linha **Zoom**, inclusive no celular.

O trecho que você estava lendo no alto da tela permanece ali quando o nível muda. Um terminal ou um editor de código reserva essas teclas para si.

O zoom não é o mesmo que [Configurações → App → Geral → Aparência → Tamanho do texto](/settings?s=general&find=Text%20size). O **Tamanho do texto** aumenta o texto de leitura em todo o app (mensagens, as páginas da Ajuda e a caixa em que você digita) e mantém os cartões e as imagens como estão; o zoom amplia toda a conversa de uma sessão, e nada fora dela.

**Tabelas, código e diagramas em tela cheia**: uma tabela tem um pequeno botão no canto superior direito, um bloco de código tem um ao lado de **Copiar** (com **Quebrar linhas** ao lado, para quebrar as linhas longas em vez de rolar para o lado; a visualização em tela cheia mantém essa configuração), e um diagrama tem **Tela cheia** na sua barra. Cada um abre sobre a página, onde:

- **− 100% +** no alto aplica o zoom ao que é mostrado, e clicar na porcentagem volta a 100%;
- **Ctrl** ou **⌘** com **+**, **−** e **0** fazem o mesmo, e **Ctrl** com a rolagem, ou uma pinça, aplicam o zoom em torno do ponteiro;
- com o zoom aplicado, arraste com o mouse para se mover (a rolagem também funciona);
- **Esc**, **Fechar** ou um clique ao lado fazem você voltar.

As imagens já abrem em tamanho grande quando você clica nelas.

### Abra uma etapa para ver a saída

Clique em qualquer etapa para abri-la. O que você vê depende da etapa:

- **Um comando**: o comando, a pasta em que foi executado, seu código de saída e quanto tempo levou, um botão de copiar e a saída (**Carregar saída completa** quando ela foi cortada).
  - Uma verificação que falhou lista primeiro o que falhou, até oito e depois “mais 3” (testes pelo nome, erros de tipo e de lint por arquivo e linha). Clique em um para rolar a saída até a linha dele e marcá-la por um instante.
- **Uma edição de arquivo**: o diff (**Carregar o diff completo** quando ele foi cortado).
- **Uma leitura de arquivo**: um link para o arquivo e o que foi lido. Ao abrir uma etapa de leitura de imagem, você vê o arquivo como está agora. Clique na imagem para ampliá-la.
- **Uma página da web**: seu endereço e o que foi lido dela.
- **Uma tarefa atribuída a um subagente**: **Tarefa atribuída** e o que voltou.
- **Qualquer outra coisa**: o que o agente enviou e o que voltou.

Uma etapa pode ser marcada como **segundo plano** (continua em execução), **Automático** (o modo Automático do Custom decidiu, com o motivo ao passar o ponteiro) ou mostrar um código de saída em vermelho.

Alguns trabalhos são executados ao lado da conversa e ficam listados acima da caixa de mensagem, junto com os subagentes da sessão:

- **Tarefas em segundo plano** (um comando deixado em execução, um monitor, um fluxo de trabalho): abra uma tarefa para ver a saída (Claude Code) e **Parar** a tarefa, o que pede confirmação antes.
- **Subagentes**: um subagente abre como uma sessão própria. Veja [Subagentes](/guide/sessions#subagents).
- **Jobs que a sessão iniciou** que estão aguardando ou em execução (o comando `job`, jobs SLURM enviados, execuções de Experimentos) também aparecem listados ali, antes dos trabalhos concluídos, pois contam em seu “N em segundo plano”. Abra um job para ver seu painel e sua saída.

### O plano

Uma sessão pode ter um **Planejar**: as etapas do trabalho, cada uma com um estado (**A fazer**, **Em andamento**, **Concluído**, **Precisa de você** ou **Falhou**), uma nota quando ajuda e as versões anteriores do plano. Ele aparece acima da conversa, recolhido em uma linha (“Plano · 3 de 7 concluídas”, com a etapa em que o agente está) e se abre nas suas etapas quando você clica nele. Abra-o pelo menu da sessão (⋯) → **Adicionar um plano** ou **Mostrar o plano**.

Abra **Plano** para ver o trabalho em andamento, as etapas que precisam da sua atenção e o que vem a seguir. **Concluído** mostra todas as etapas na ordem original. **Notas** mostra as notas do plano, das mais recentes às mais antigas. As duas seções começam recolhidas para deixar espaço para a conversa.

![O plano aberto com a etapa atual em destaque, as próximas etapas e o número de etapas concluídas](images/sessions-plan.webp)

O agente não precisa fazer nada de novo para que ele exista. A lista de tarefas do Claude Code e as atualizações de plano do Codex e do Antigravity CLI são copiadas para ele conforme o agente as escreve, e todo agente também pode ler e escrever nele com suas próprias ferramentas (`plan_get`, `plan_set`, `plan_step` e `plan_note`).

O app guarda o plano em seu próprio banco de dados, fora da conversa, de modo que ele sobrevive a uma compactação, a uma reinicialização e a uma mudança para outra conta, e um [fork](#fork-a-session) recebe uma cópia dele.

Você também pode alterá-lo:

- **Editar as etapas**: digite uma etapa em **Adicionar uma etapa** e pressione Enter.
  - Clique no texto de uma etapa para alterá-lo ou na marca redonda da etapa para escolher outro estado.
  - Abra **Mais ações** (⋯) ao lado da etapa para adicionar ou editar uma nota, mover a etapa ou removê-la. Quando você move uma etapa, o plano inteiro aparece para que você veja a nova posição dela.
- **Versões anteriores**: o botão de relógio lista o que mudou, quem mudou e quando, com **Voltar a ela** para restaurar uma versão (como uma nova versão). Toda alteração sua ou do agente gera uma, e as últimas 60 são mantidas. O botão de lixeira limpa o plano.
- **Chegar ao agente**: o que você altera chega ao agente com a sua próxima mensagem, como uma nota curta dizendo o que mudou e o que o plano diz agora; até lá, o plano mostra “Suas alterações chegam ao agente com a sua próxima mensagem”.
  - Se o agente escrever a lista de tarefas dele a partir de um estado anterior à sua alteração, as suas alterações prevalecem, e `plan_set` mostra a ele primeiro a sua versão em vez de sobrescrevê-la.

Quando o plano volta ao agente:

- Depois que a conversa é compactada, o plano volta ao agente em uma nota curta, com a sua próxima mensagem ou com a próxima chamada das ferramentas do próprio app.
- Uma sessão que recomeça recebe o plano com a primeira mensagem enquanto restar alguma etapa.
- As mensagens que você [fixou](#pin-messages) voltam com ele, mesmo quando não resta nenhuma etapa.
- A próxima execução de uma [tarefa agendada](/guide/tasks) recebe o plano e as notas da última execução, para retomar de onde parou, e as rodadas de um [objetivo](/guide/goals#rounds-kept-or-undone) aparecem entre as etapas (o objetivo as mantém: você não pode editá-las).
- O agente de uma [sessão confidencial](#keep-a-session-confidential) não tem ferramentas de plano e sua própria lista de tarefas não é copiada para o plano; as etapas que você adicionar ainda chegam a ele.

## Criar a memória de um projeto antes de o agente começar

Quando você começa uma sessão na página inicial em um projeto cuja [memória wiki](/guide/wiki-memory) ainda é nova (menos de 10 artigos, nenhuma criação a partir do histórico executada) e o projeto tem algo a partir do qual criá-la (conversas, mensagens de commit, documentos, notas, um README ou uma pasta docs/), a sessão pergunta primeiro.

Um cartão sob a sua mensagem diz **Criar primeiro a memória de <projeto>?**, com o que ele leria e cerca de quanto tempo leva antes de o agente começar. A sessão mostra **Precisa de você** (e você recebe a notificação) até você escolher:

- **Criar memória e começar**: a memória começa a ser criada, o cartão se transforma no seu andamento e a sessão mostra **Criando memória**.
  - Sua mensagem espera (“Enviada ao agente quando a memória estiver pronta”) e vai para o agente assim que a parte mais importante estiver escrita: uma visão geral do projeto a partir dos arquivos, das notas e das conversas com mais conteúdo.
  - O restante continua sendo criado em segundo plano, e os agentes o encontram conforme ele fica pronto.
  - **Começar agora** envia a sua mensagem na hora e deixa a criação continuar; **Parar a criação** a interrompe (o que foi escrito permanece) e inicia o agente.
  - Você pode fechar o app: o agente começa sozinho.
  - Se a criação falhar antes desse ponto, o cartão avisa, com **Tentar de novo** e **Começar mesmo assim**.
  - Se o agente terminou antes de receber a sua mensagem (travou, ou o computador reiniciou durante a espera) e não pode ser iniciado de novo, o cartão oferece **Começar em uma nova sessão**: uma nova sessão com as mesmas configurações recebe a sua mensagem, assume o que você enviou nesse meio-tempo, e a sessão vazia é arquivada.
- **Começar sem memória**: o agente começa agora, e este projeto não pergunta de novo por uma semana.
- **Não perguntar para este projeto**: ele nunca mais pergunta para este projeto. **Criar a wiki a partir do histórico…** continua no menu **⋯** da aba **Memória** dos detalhes do projeto.

Tudo o que você enviar enquanto ele espera vai para o agente depois da sua primeira mensagem. Ele só pergunta quando você mesmo começa uma sessão na página inicial, nunca para execuções agendadas, apps, subagentes ou sessões que um agente inicia, e não para um projeto que já teve uma criação.

## Aprovar ou recusar o que o agente quer fazer

Quando o agente quer fazer algo que as suas permissões não o deixam fazer sozinho, ele espera e pergunta com um cartão no fim da conversa: o que ele quer executar, uma alteração de arquivo com o seu diff, ou outra ferramenta e seus detalhes, com há quanto tempo está esperando.

![Um cartão de aprovação: o comando que o agente quer executar, com os botões Permitir, Sempre permitir Bash npm test e Recusar](images/sessions-approval.webp)

O indicador da sessão fica âmbar, a caixa de entrada a conta, e você recebe uma notificação se as ativou. Você pode responder pelo cartão, pela [caixa de entrada](/guide/inbox) ou, para um simples sim ou não, pela própria notificação, onde o navegador mostra botões.

Os botões vêm do agente:

- **Claude Code**: **Permitir**, **Recusar** e, muitas vezes, uma regra como “Sempre permitir Bash npm test” ou “Permitir todas as edições nesta sessão”.
- **Codex**:
  - **Permitir**, **Permitir nesta sessão**, **Sempre permitir este comando**, **Recusar**, **Recusar e parar**.
  - Para alterações de arquivos: **Permitir edições nesta sessão**.
  - Para permissões mais amplas: **Permitir nesta vez** e **Permitir nesta sessão**.
- **Custom**: **Permitir**, **Sempre permitir** seguido exatamente do que isso cobre (apenas o comando que você aprovou, para que nada possa vir junto depois dele) e **Rejeitar**.
- Outros agentes: as opções que eles oferecem.

**Recusar** primeiro abre uma caixa, “Opcional: diga ao agente o que fazer em vez disso”; pressione **Recusar** de novo para enviar, com ou sem uma nota. (O **Rejeitar** do Custom e o **Recusar e parar** do Codex respondem na hora.)

A ferramenta de uma conta conectada que você definiu como **Perguntar antes** não pergunta na sessão: a chamada fica retida na Caixa de saída e o agente segue em frente. Uma linha na conversa diz **Aguarda sua aprovação na Caixa de saída** e, depois, se ela foi enviada ou descartada ([A Caixa de saída](/guide/inbox#the-outbox-calls-held-for-your-ok)).

No modo **Automático** do Claude Code, a verificação de segurança pode recusar um comando de vez em vez de perguntar. Um cartão acima da caixa de mensagem então diz “O Claude bloqueou um comando” e o motivo. **Aprovar e tentar de novo** muda a sessão para Perguntar e pede ao agente que o execute de novo, de modo que ele volte para você como uma aprovação normal; **Dispensar** deixa como está.

## Regras: o que os agentes podem fazer

As regras dizem o que os agentes podem fazer, seja qual for o modo de permissão: **Permitir** (segue em frente sem perguntar), **Perguntar** (espera o seu OK em um cartão) ou **Bloco** (nunca é feito). Você escreve uma regra com as suas próprias palavras, como “nunca fazer push na main em algoprog/hydor”, “perguntar antes de enviar qualquer e-mail” ou “Drive: só alterar arquivos que o agente criou”.

![Configurações → Recursos → Regras: três regras, cada uma com Bloco ou Perguntar, o que ela cobre e um interruptor, e a caixa abaixo de Nova regra](images/sessions-rules.webp)

O Hydor confere cada passo com as suas regras antes de o passo ser executado, tanto para o Claude Code e o Codex quanto para o Custom e para os agentes que usam o ACP.

Uma regra cobre um ou mais destes itens:

- **Comandos**: um programa e o que ele faz, lido do jeito que o shell lê o comando, então aspas, pipes, `&&`, `sudo` ou `env` na frente não o escondem: `git push` para um branch ou um repositório, ou com `--force`; `rm` em arquivos fora da pasta da sessão; `curl` para um site.
- **Arquivos**: ler, alterar ou excluir arquivos, por caminho (`~/.ssh/**`, `*.env`), ou dentro ou fora da pasta da sessão. Um link é seguido até onde o arquivo realmente está.
- **Ferramentas dos apps conectados**: uma ferramenta de um [app conectado](/guide/connections), com condições sobre o que ela recebe: as ferramentas do Gmail que enviam, mas não as que criam rascunhos; o GitHub só nos repositórios que você indicar; o Drive só nos arquivos que esta sessão criou.
- **A web**: os sites de onde os agentes buscam páginas ou para onde enviam coisas.

### Escrever uma regra

1. Abra [Configurações → Recursos → Regras](/settings?s=rules&find=New%20rule).
2. Escreva a regra em **Nova regra** e pressione **Criar a regra**.
3. O modelo auxiliar lê as suas palavras, e o Hydor mostra a regra de volta: o que acontece (**Permitir**, **Perguntar** ou **Bloco**, que você pode mudar ali), cada parte do que ela cobre e alguns passos que ela **Pegaria** e **Não pegaria**.
   - O Hydor confere esses exemplos por conta própria, então eles mostram o que a regra realmente faz.
   - Quando suas palavras não foram claras o bastante, uma linha diz o que não pôde entrar na regra.
4. Pressione **Salvar regra** quando ela estiver certa, ou **Alterar as palavras** para tentar de novo.

Uma regra vale na hora, inclusive nas sessões em andamento. O interruptor da regra a desativa sem excluí-la.

### Todas as sessões, um agente, um projeto ou uma sessão

As regras são mantidas em quatro níveis, e todo nível que alcança uma sessão vale:

- **Todas as sessões**: em [Configurações → Recursos → Regras](/settings?s=rules).
- **Um agente**: a seção **Regras** das configurações do agente ([Agentes](/guide/agents#change-an-agent)). As sessões dele seguem essas regras.
- **Um projeto**: a aba **Regras** do projeto ([Projetos](/guide/projects#rules)). Toda sessão do projeto segue essas regras.
- **Uma sessão**: **Opções** → **Regras** abaixo da caixa de mensagem, ou o menu da sessão → **Configurações da sessão** → **Regras**. A caixa de diálogo também lista todas as regras que alcançam a sessão.

Quando várias regras se aplicam a um passo, vale a mais rígida: **Bloco** sobre **Perguntar** sobre **Permitir**, seja qual for o nível.

- Uma regra **Permitir** só deixa um passo seguir quando ele está inteiramente coberto: `npm test && rm -rf build` precisa de uma regra para as duas partes.
- Um passo que o Hydor não consegue ler com certeza (um comando guardado em uma variável, código executado na hora, um branch que ele não consegue determinar) nunca é liberado por uma regra, e, onde um **Bloco** poderia se aplicar, ele pergunta a você.

### Testar uma regra

Em **Testar uma regra**, digite um passo do jeito que um agente poderia dá-lo e pressione **Testar**: um comando (`git push origin main`), `read ~/.ssh/config` ou `write ~/notes.txt`, uma chamada de ferramenta (`gmail: send_email {"to": "someone@example.com"}`) ou um endereço da web. Você vê o que as suas regras fariam com ele (**Bloqueada**, **Pergunta primeiro**, **Permitido sem perguntar**, ou que nenhuma regra se aplica) e a regra responsável. Em **Regras** de uma sessão, o teste usa todas as regras que alcançam essa sessão.

### Quando uma regra bloqueia ou pergunta

- Um passo que uma regra bloqueia não é feito: o agente é avisado de qual regra o impediu, e uma linha discreta abaixo do turno diz **Bloqueado pela sua regra** e a nomeia.
- Um passo sobre o qual uma regra pergunta espera em um cartão como qualquer outra aprovação, com a regra nomeada nele, e a linha diz **Pergunta primeiro por causa da sua regra**. Os cartões que uma regra pede esperam por você em todos os modos de permissão, inclusive em **Ignorar** e **Acesso total**.

Depois que você permite o mesmo tipo de passo três vezes, o cartão dele oferece transformá-lo em regra: escolha onde ela vale (todas as sessões, o agente, o projeto ou esta sessão) e pressione **Permitir e criar uma regra**, ou **Não oferecer de novo**.

### Não aplicada aqui

A maioria dos agentes deixa o Hydor conferir cada passo antes. Alguns não conseguem em certas configurações, e então a regra diz **Não aplicada aqui**, com o motivo:

- **Claude Code** com os hooks desativados nas próprias configurações: o Hydor confere apenas os passos sobre os quais o Claude Code pergunta a você (em **Ignorar**, nenhum).
- **Codex** cuja versão não deixa o Hydor conferir cada passo antes, ou com os hooks desativados: apenas os passos sobre os quais ele pergunta, os que saem do sandbox (em **Acesso total**, nenhum).
- **Antigravity CLI**, **Grok Build** e outros agentes que usam o ACP: apenas os passos sobre os quais eles perguntam a você antes.

As regras sobre as [ferramentas dos apps conectados](/guide/connections) e sobre as ferramentas do próprio Hydor valem em todos os casos, já que essas chamadas passam pelo Hydor. O Custom confere todos os passos.

## Responder perguntas e aprovar planos

Quando o agente pergunta algo a você, um cartão com borda âmbar mostra as perguntas e as opções.

![Um cartão de pergunta: a pergunta Onde você gostaria de ficar? com três opções e Outro, Anexar arquivos, Enviar respostas e Pular](images/sessions-question.webp)

- Escolha uma opção, ou várias quando aparecer “Escolha quantas quiser”. **Outro — digite sua própria resposta** aceita as suas próprias palavras.
- **Anexar arquivos** adiciona arquivos a uma resposta.
- As teclas de 1 a 9 escolhem uma opção da primeira pergunta ainda não respondida.
- **Enviar resposta** a envia como a sua próxima mensagem.
  - Se a sessão parou enquanto perguntava, **Retomar e responder** a inicia de novo com a sua resposta.
  - Em uma sessão do Claude Code que espera no VS Code ou em um terminal, **Responder aqui** a encerra lá e a continua aqui com a sua resposta; uma sessão do Codex nesse caso precisa ser respondida lá.

Quando o Antigravity CLI faz uma única pergunta com opções numeradas, escolha uma no cartão para enviar o número dela e ver a sua escolha no histórico. Você também pode responder na caixa de mensagem.

Quando a pergunta vem como um cartão de aprovação, os botões são **Enviar respostas** e, para o Claude Code, **Pular**.

**Planos.** O plano do agente é aprovado em um cartão, e como isso funciona depende do agente:

- **Claude Code**: no modo **Planejar**, o agente lê e planeja, e depois mostra o plano em um cartão.
  - **Aprovar, aceitar edições automaticamente**: seguir em frente, editando sem perguntar.
  - **Aprovar, perguntar antes de editar**.
  - **Continuar planejando**: ele continua em Planejar; diga a ele o que mudar.
- **Codex**: no modo Planejar dele, o Codex conversa e planeja primeiro e pode fazer perguntas para esclarecer.
- **Custom**: o modo Planejar dele termina com um plano numerado; troque as permissões (Shift+Tab) e responda para que ele o execute.

## Preencher formulários que um serviço pede

Quando um serviço que você conectou precisa de algo de você no meio de uma tarefa (uma data, uma escolha, uma página para aprovar), o formulário dele aparece como um cartão, seja qual for o agente que está trabalhando: “O Linear pede que você preencha um formulário”, “… pede que você abra uma página” ou “… pede para prosseguir”.

- Preencha os campos e pressione **Enviar** (ou **Abrir**, que abre a página, ou **Permitir**).
- Ou pressione **Recusar** ou **Agora não**.

Os servidores de ferramentas do próprio Codex perguntam do mesmo jeito. Veja [Apps conectados, chaves e ferramentas](/guide/connections).

## Quando um turno pode estar travado

A barra lateral mostra o que cada sessão em execução está fazendo (veja [O que uma linha mostra](/guide/start#what-a-row-shows)): “Testando · 2m 10s · npm run check”. Duas situações deixam a linha âmbar e colocam um pequeno aviso no fim do turno em andamento, na conversa:

- **Sem saída**: um comando que mostra a saída enquanto roda (os comandos do Codex fazem isso) não disse nada de novo por cinco minutos: “Sem saída de npm run build há 7 min”. Comandos que só esperam (`waitfor`, `job wait`, `sleep`) nunca contam, nem um programa que não mostra saída até terminar.
- **Falhando de novo**: o mesmo comando terminou com erro três vezes seguidas neste turno: “npm test falhou 3 vezes seguidas”. O aviso permanece enquanto ele roda de novo ou enquanto a última execução é a que falhou.

O aviso não é uma parada. A sessão continua trabalhando, não está esperando por você, seu ponto continua pulsando (âmbar), e nada é enviado ao seu celular ou computador. Ele tem três botões:

- **Enviar uma dica** coloca o cursor na caixa de mensagem: uma mensagem que você enviar orienta o turno em andamento (veja [Enviar mensagens ao agente enquanto ele trabalha](#message-the-agent-while-it-works)).
- **Parar** interrompe o turno, como Parar no cabeçalho.
- **Continuar** guarda o aviso para esse comando neste turno. Ele volta para outro comando e no próximo turno.

O aviso some sozinho quando o comando termina bem ou o turno termina.

## Enviar mensagens ao agente enquanto ele trabalha

Você pode digitar enquanto um turno está em andamento. O que a tecla Enter faz então é definido por **Enviar enquanto um agente trabalha** em [Configurações → App → Geral](/settings?s=general&find=Sending%20while%20an%20agent%20works), para cada navegador:

- **Entrar no turno** (o padrão): o Enter adiciona a sua mensagem ao turno em andamento, e o agente a leva em conta na hora. Ctrl+Enter (⌘Enter no Mac) a coloca na fila.
- **Esperar**: o Enter coloca a sua mensagem na fila, para sair quando o turno terminar. Ctrl+Enter a adiciona ao turno.

A caixa de mensagem mostra “Enviar uma mensagem agora” ou “Colocar uma mensagem na fila”. Em uma tela de toque, o botão de enviar faz o que o Enter faria.

Todos os agentes aceitam entrar em um turno em andamento, tanto nas mensagens de acompanhamento enviadas enquanto ele trabalha quanto em **Enviar agora** em uma mensagem na fila:

- O Claude Code, o Codex, o Custom, o Antigravity CLI, o Grok Build e o Hermes levam a sua mensagem para o turno em andamento sem cancelá-lo.
  - O Custom a recebe no próximo passo do modelo, depois que as ferramentas em execução terminam.
  - Se uma sessão antiga do Custom, mantida após uma atualização do app, ainda não consegue receber mensagens de acompanhamento ao vivo, ou se o Antigravity CLI está esperando em um cartão de permissão, a mensagem fica na fila até que seja possível.
- Outros agentes ACP que só aceitam um prompt por vez interrompem o passo atual e continuam logo em seguida com a sua mensagem.

Uma mensagem que entrou enquanto o agente trabalhava mostra “enviada durante o trabalho” abaixo dela. A resposta do agente a ela aparece como uma resposta sob a sua mensagem, mesmo que o agente depois continue com o trabalho dele.

## Gerenciar a fila

A **Fila de mensagens** aparece recolhida por padrão acima da caixa de mensagem. O cabeçalho mostra quantas mensagens estão na fila, quando serão enviadas e uma prévia da próxima. Toque nele para ver todas as mensagens. Ao abrir a fila, você recolhe o painel **Trabalho em segundo plano** e vice-versa.

Quando chega uma mensagem de outra sessão, você vê quem a enviou e uma prévia do conteúdo. Selecione a prévia para ler a mensagem inteira. Você pode enviar uma mensagem de outro agente ou removê-la da fila. Só pode editar as suas próprias mensagens.

![A fila acima da caixa de mensagem mostra quantas mensagens aguardam o envio e qual será a próxima](images/sessions-queue.webp)

- Se a fila não estiver em pausa, a próxima mensagem será enviada automaticamente quando o turno terminar. Se houver várias, os números indicam a ordem de envio. Arraste uma mensagem pela alça para mudar a ordem.
- **Enviar agora** envia só aquela mensagem. Se o agente estiver trabalhando, ele a recebe no turno atual. Se a fila estiver em pausa, as demais mensagens continuam em pausa.
- Na linha da sua mensagem, escolha **⋯ → Editar** para mudar o texto ou remover anexos. Para adicionar arquivos, use **Anexar**, cole os arquivos ou arraste-os para o campo de texto. Enter salva e Esc cancela.
- **⋯ → Remover** tira a mensagem da fila e exclui os anexos dela.
- A resposta de um subagente do Hydor não espera o fim do turno quando o agente consegue recebê-la enquanto trabalha ([Como as respostas voltam](/guide/research#how-replies-come-back)).
  - Ela aparece com “entra no próximo passo” até o agente recebê-la, e **Remover** a recolhe (o Codex não a devolve).
  - As respostas que esperam o fim do turno saem juntas, em uma só mensagem.
- Quando você para o agente ou o app reinicia, o cabeçalho mostra **Pausado**. Escolha **Retomar fila** para que as mensagens sejam enviadas em ordem à medida que o agente fica livre.
  - As mensagens que os agentes enviam entre si (as mensagens de uma sessão para os subagentes do Hydor e as respostas deles) não pausam com uma reinicialização: se o agente que elas esperam ainda está trabalhando, uma resposta entra no turno dele e as outras saem quando o turno termina.
  - Um limite de gastos atingido também segura a fila; aumentar o limite a deixa seguir.

## Enviar depois e repetir

Não agora, mas mais tarde: a seta ao lado do botão de enviar (**Enviar depois**; no celular, um toque longo no botão de enviar também a abre) guarda o que você escreveu e envia no horário que você escolher. O texto fica na caixa até você escolher um horário.

- **Em uma hora**, **Hoje à noite** (18:00), **Amanhã de manhã** (09:00) e **Próxima segunda-feira de manhã** (09:00). Um horário que já passou (**Hoje à noite** às 20:00) não é oferecido.
- **Escolher um horário…**: uma data e uma hora, no seu fuso horário.
- **Repetir…**: todo dia, todo dia útil, toda semana em um dia que você escolher, ou todo mês em uma data, no horário que você definir, com uma data opcional de **Termina em**. A janela informa quando sai o primeiro envio (“Primeiro envio: seg 09:00”). Um mês sem essa data (o dia 31) é ignorado.

![Duas mensagens aguardando envio posterior sob a fila, acima da caixa de mensagem: uma para amanhã de manhã e outra que se repete todo dia útil, cada uma com Enviar agora, Editar e Cancelar](images/sessions-later.webp)

Cada mensagem fica esperando sob a fila, acima da caixa de mensagem, em todos os dispositivos que você usa:

- O texto dela (duas linhas, depois **mais**) e quando ela sai: “Envia seg 09:00” ou, no caso de uma repetição, “Todo dia útil às 09:00 · próximo seg 09:00 · até 21 jan 2027”.
- **Enviar agora** envia na hora. Uma mensagem que se repete continua como antes, e uma de envio único é concluída.
- **Editar** muda o texto e o horário, ou transforma uma mensagem de envio único em uma repetição.
- **Cancelar** a remove.

Quando chega a hora, a mensagem entra na sessão como uma mensagem sua, palavra por palavra: nada é acrescentado a ela, e o agente trabalha com o modelo e as permissões da própria sessão, como em qualquer mensagem que você envia. Se o agente estiver trabalhando nesse momento, ela entra na fila como uma mensagem que você colocou na fila. Uma mensagem de envio único some depois de enviada, e uma repetição some depois da data de término. A sessão pode estar parada nesse meio-tempo: a mensagem a acorda.

Alguns limites mantêm tudo simples:

- Anexos só vão com **Enviar agora**: com arquivos na caixa, o menu avisa isso.
- Uma sessão guarda até 20 mensagens em espera.
- Uma mensagem para uma sessão que você excluir é descartada, com um aviso. Uma que não puder ser enviada três vezes seguidas para e mostra o motivo; **Editar** a envia de novo.

Essas mensagens também aparecem em [Configurações → Tarefas agendadas](/settings?s=tasks) com a marca **Mensagem** e o nome da sessão, onde cada uma pode ser enviada agora, pausada ou cancelada ([Mensagens enviadas depois](/guide/tasks#messages-sent-later)). Peça a um agente para configurar uma na conversa (“envie isto para mim na segunda às 9”): ele mostra um cartão para confirmar, como qualquer tarefa agendada.

## Mudar o agente, o modelo, o esforço ou as permissões

A caixa de mensagem de uma sessão tem o **Agente** da página inicial e as suas três escolhas **Modelo**, **Esforço** e **Permissões**, em um único botão ao lado do **+** (que abre **Opções**, uma folha que sobe da parte de baixo no celular). O botão mostra o agente e o modelo, e o esforço e as permissões quando não são os usuais; ele fica âmbar enquanto o agente pode fazer qualquer coisa sem perguntar (**Ignorar**, ou **Acesso total** do Codex).

O menu também inclui estas configurações da sessão.

- **Conta**: outra conta assume a sessão a partir da sua próxima mensagem; aparece quando o agente tem duas ou mais contas.
- **Confidencial** e **Arena**: aparecem como estão. Os dois são escolhidos quando a sessão começa, e um clique diz como obter o outro.
- **Memória** e **Limite de gastos**.
- **Enxame**, **Pesquisa** e **Diretrizes**: as mesmas escolhas e caixas de diálogo de [Configurações da sessão](/guide/research#turn-it-on), no menu da sessão. O Enxame e a Pesquisa mudam a partir da sua próxima mensagem.

O que cada mudança faz:

- Outro agente vale a partir da sua próxima mensagem (veja [Trocar de agente em uma sessão](/guide/agents#switch-agents-in-a-session)).
- Uma mudança de modelo, esforço ou permissões vale para o agente em execução na hora e fica com a sessão. Shift+Tab passa para o próximo modo de permissão.
- O menu **Modelo** também permite escolher um modelo de outro programa — Claude Code, Codex, Antigravity CLI, Grok Build, Custom ou outro agente adicionado — usando as abas no alto ou pesquisando em todos eles. Escolher um continua a conversa nesse programa a partir da sua próxima mensagem (veja [Continuar em outro agente](#continue-in-another-agent)).

## Citar parte de uma resposta

Selecione um texto em uma das respostas do agente, ou em uma das suas próprias mensagens: um botão **Orçamento** aparece acima dele (abaixo dele em uma tela de toque). Ele coloca o texto na caixa de mensagem como uma citação, com o cursor depois dela, para você responder àquela parte ou retomar algo que disse antes.

## Fixar mensagens

Fixe uma mensagem importante (uma regra que você deu, uma decisão, o pedido inicial) para que o agente a mantenha mesmo quando a conversa for compactada.

1. Toque em **Fixar** embaixo de qualquer mensagem: a sua ou a resposta do agente. O botão fica ao lado de **Copiar mensagem** e vira **Desafixar** quando a mensagem está fixada.
2. Uma linha **Fixada · 2** aparece acima da conversa, abaixo do plano (no celular também, abaixo do título). Ela fica recolhida como o plano; clique nela para abrir as primeiras linhas de cada mensagem fixada.
3. **Ir até ela** rola até a mensagem e a destaca, carregando partes mais antigas da conversa se ela estiver muito atrás. **Desafixar** a remove.

O app guarda uma cópia do texto da mensagem (até 4.000 caracteres) com o lugar dela na conversa, então a fixação continua quando a conversa muda por baixo: depois de uma compactação ou quando você [continua em outro agente](#continue-in-another-agent). Dá para fixar até 20 mensagens por sessão. Uma [sessão confidencial](#keep-a-session-confidential) não guarda nada, então não tem mensagens fixadas.

O que o agente fica sabendo:

- **Quando você fixa enquanto ele trabalha**, ele é avisado com a sua próxima mensagem ("The user pinned a message in this session, so it matters to them: …"), para saber que a mensagem importa.
- **Depois de uma compactação**, e quando uma sessão volta a começar, as mensagens fixadas voltam para ele junto com o plano, sob "Messages the user pinned in this session:". As longas são cortadas ali; `plan_get` lista todas por inteiro.
- **Uma [bifurcação](#fork-a-session)** recebe uma cópia das mensagens fixadas, como recebe uma cópia do plano.
- Os agentes não podem fixar nem desafixar: fixar é coisa sua. Limpar o plano mantém as mensagens fixadas.

## Buscar texto em uma sessão

Pressione Ctrl+F (⌘F) em uma sessão. **Buscar nesta sessão** procura nas suas mensagens e nas do agente, inclusive nas partes ainda não carregadas (não na saída de comandos). Digite duas letras ou mais; ela pula para a ocorrência mais recente, destaca as palavras e mostra “3 de 12”.

- Enter vai para a ocorrência mais antiga, Shift+Enter para a mais nova (ou use as setas), e Esc fecha a busca.
- Uma mensagem longa recolhida se abre no trecho encontrado.
- Uma mensagem escolhida na caixa de busca (Ctrl+K) abre a sessão dela com esta barra já preenchida.

## Mais sobre a caixa de mensagem

- ↑ em uma caixa vazia traz de volta as suas mensagens anteriores nesta sessão, da mais nova para a mais antiga; ↓ avança de novo.
- O que você digita é guardado como rascunho de cada sessão neste navegador, então continua lá quando você volta.
- Ctrl+S (⌘S) põe o rascunho de lado e esvazia a caixa; Ctrl+S em uma caixa vazia o traz de volta.
- Uma colagem muito longa (32.000 caracteres ou mais) é anexada como um arquivo de texto em vez de encher a caixa.
- O texto de exemplo diz o que o envio vai fazer: “Mensagem para o Claude…”, ou “Mensagem para continuar…” quando o agente não está em execução: enviar o inicia de novo com a conversa inteira.

## O painel de detalhes: alterações, comandos e informações

**Detalhes** no cabeçalho abre um painel com cinco abas. Em uma tela larga, ele fica ao lado da conversa e continua aberto enquanto você passa de uma sessão para outra. Em uma tela mais estreita, ele desliza sobre a página. No celular, só abre quando você pede.

![A aba Info do painel de detalhes: o agente, o status, a pasta, o branch e o modelo, quando começou, a atividade, os tokens, a velocidade de saída e onde foi iniciada](images/sessions-details.webp)

- Em **Saída**, você pode abrir arquivos e páginas da sessão.
- **Atividade** mostra as mensagens e ações recentes, começando pelas mais novas.
- **Alterações**: todos os arquivos que a sessão alterou, os mais alterados primeiro, com as linhas adicionadas e removidas. Clique em um arquivo para ver o diff de cada edição; **Abrir** abre o arquivo.
- **Comandos**: todos os comandos de shell que o agente executou, os mais recentes primeiro, com os filtros **Todos**, **Falhou** e **Fundo**. Clique em um comando para ver a saída dele.
- **Info**: os dados da sessão.
  - O agente, o status (como no cabeçalho: **Concluído**, **Interrompida**, **Falhou** ou o que ele está fazendo agora), a pasta, o branch, o modelo e o esforço, e quanto do contexto está em uso.
  - Quando a sessão começou e quando teve a última atividade, a atividade dela (prompts, turnos, chamadas de ferramentas, comandos), os tokens (de entrada, em cache e de saída), o custo de API (quanto o mesmo trabalho custaria nos preços da API) e a velocidade de saída.
  - Onde ela foi iniciada (Hydor, VS Code, um terminal, o app de desktop do Claude…).
  - Enquanto o agente da sessão está em execução, **Seus programas**: o que eles usam agora (CPU, memória e quantos são), com os [limites](/guide/app#limit-each-session) sob os quais funcionam.
  - Mais abaixo: as tarefas em segundo plano da sessão (abra uma para ver o que ela fez, ou clique em **Parar**) e **Continuar em um terminal**: o comando que retoma a sessão em um terminal e o id da sessão, cada um com um botão de copiar (Claude Code e Codex).

## Entenda os indicadores: contexto, cache e velocidade

Em caixas de mensagem estreitas, **Opções** pode mostrar apenas o ícone de controles deslizantes. O indicador de contexto permanece separado.

Um pequeno anel com uma porcentagem, ao lado do microfone, vai se preenchendo conforme a conversa usa a janela de contexto do modelo; o restante fica no pé do menu do chip Opções:

- **Contexto**: o anel e a linha **Contexto** em Opções (“42% em uso”). Aponte para o anel para ver o número exato de tokens. Ele fica âmbar acima de 85%.
  - Clique no anel, ou em **Compactar** em Opções, para compactar a conversa (não enquanto um turno está em andamento).
  - Em uma sessão Custom, aponte para o anel para ver os tokens e uma divisão do que os consome; essa divisão fica sob a seta da linha **Contexto**. O Custom condensa sozinho, então não há **Compactar** e clicar no anel não faz nada (veja [Conversas longas e saídas longas](/guide/custom#long-conversations-and-long-output)).
- **cache 4m** (Claude Code): o cache do prompt mantém a conversa pronta por um tempo (5 minutos ou uma hora), de modo que a próxima mensagem fica mais barata e mais rápida.
  - Ele faz uma contagem regressiva enquanto você não envia nada; uma mensagem enviada antes disso o reaproveita e reinicia a contagem.
  - **cache frio** significa que a próxima mensagem vai reconstruí-lo.
- **85 tok/s**: a velocidade com que a última resposta foi escrita, em tokens por segundo.

## Parar um turno, parar o agente ou retomar

O botão **Parar** ao lado da caixa de mensagem tem um anel giratório enquanto o agente está iniciando ou trabalhando. O anel pausa quando o agente precisa de você e fica parado se o seu dispositivo pede movimento reduzido.

Como uma sessão passa pelos estados que o cabeçalho mostra:

```mermaid
flowchart TD
  A[Você envia uma mensagem] --> B[Em andamento]
  B <-- uma aprovação ou uma pergunta, depois sua resposta --> C[Precisa de você]
  B --> D{Como termina essa resposta?}
  D -- ela finaliza --> E[Concluído]
  D -- você clica em Parar --> F[Interrompida]
  D -- termina com erro --> G[Falhou]
  E & F & G --> H[Uma mensagem ou Retomar inicia de novo]
  H --> B
```

Quando o turno termina, o botão Parar continua aparecendo, com o anel, enquanto ainda houver tarefas em segundo plano ou subagentes iniciados pelo agente em execução, como um subagente do Hydor, um subagente do Claude Code, um comando deixado rodando ou um monitor. O botão de enviar fica ao lado dele, e a caixa recebe suas mensagens normalmente.

Aponte para Parar para ver o que ele interrompe: “Interrompe este turno, 2 subagentes e 1 tarefa em segundo plano” ou “Interrompe 2 subagentes”. Ele interrompe tudo isso de uma vez: o turno, cada subagente em execução e cada tarefa em segundo plano em execução, além das que essas iniciaram.

- Um subagente do Hydor interrompido dessa forma não envia um relatório ao agente principal. Se o relatório já estiver a caminho, ele aguarda na fila pausada do agente principal sem reativá-lo. Pressione **Retomar fila** para liberar o envio.
- Os Jobs que a sessão iniciou (com o comando `job` ou por execuções de Experimentos) e o trabalho que o agente deixou rodando por conta própria (o Hydor o encontra sozinho) mantêm a sessão trabalhando até terminarem: a linha dela na barra lateral mostra “Aguardando 2 jobs · etapa 1200/5000 · faltam 6 min” (ou “Aguardando 3 execuções · nDCG@10 0.412 ↑ · faltam 38 min”) e “Trabalhando · 1 em segundo plano” quando um comando próprio também está rodando. Parar não os interrompe, então o botão não aparece só por causa deles: interrompa-os em **Jobs**.

O que você pode fazer:

- **Parar um turno**: pressione **Parar** no cabeçalho, ou o botão de quadrado arredondado ao lado da caixa de mensagem, que também interrompe o que a sessão iniciou (veja acima). (Esc não interrompe: ele só fecha o que estiver aberto, como a barra de busca ou uma lista.)
  - O agente para o que está fazendo; o turno mostra “Interrompido após…”.
  - A sessão mostra que foi interrompida no instante em que você pressiona **Parar**, mesmo que o agente leve alguns segundos para terminar (para encerrar um comando em execução, por exemplo); se o agente ainda estiver trabalhando 20 segundos depois, a sessão volta a mostrá-lo trabalhando.
  - O agente fica pronto para sua próxima mensagem, e a fila fica pausada até você retomá-la.
- **Parar o processo do agente**: menu da sessão (⋯) → **Mais** → **Parar o processo do agente**, quando nenhum turno está em andamento. O programa do agente termina; a sessão e o histórico dela permanecem, e ela mostra como o último turno terminou (**Concluído**, **Interrompida** ou **Falhou**).
- **Retomar**: o botão **Retomar** do cabeçalho inicia o agente de novo com a conversa inteira; ou então basta enviar uma mensagem (“Mensagem para continuar…”), o que também o inicia de novo, tanto para Claude Code e Codex quanto para Custom.
  - Depois de **Concluído**, **Retomar** é um botão mais discreto, já que sua próxima mensagem é tudo o que é preciso.
  - Se a sessão recebeu uma gravação há poucos segundos, talvez do VS Code ou de um terminal, o app pergunta antes, porque dois programas gravando na mesma sessão podem danificar o histórico dela.
- Um agente deixado ocioso para sozinho depois de três horas (quando nada espera por você e nenhuma tarefa em segundo plano está em execução); sua próxima mensagem o inicia de novo.

## Dar um objetivo à sessão

Um objetivo mantém o agente trabalhando, rodada após rodada, até que as verificações combinadas com você se cumpram. Defina um pelo menu da sessão (⋯) → **Definir um objetivo**, ou comece uma sessão com um em **Opções**, na tela inicial. Como os objetivos funcionam, desde combinar as verificações até conduzir um objetivo enquanto ele roda, está em [Objetivos](/guide/goals).

## Bifurcar uma sessão

Uma bifurcação é uma nova sessão que começa com esta conversa e depois tenta outra coisa; esta sessão permanece como está.

1. Abra o menu da sessão (⋯) → **Bifurcar**, ou pressione **Bifurcar a partir desta resposta** sob uma resposta (qualquer resposta do Claude Code; a última resposta de um turno concluído no Codex e no Custom) para manter a conversa só até ali.
2. Escreva o que a bifurcação deve fazer (“O que a bifurcação deve tentar em vez disso?”).
3. Pressione **Bifurcar** (ou Ctrl+Enter).

A bifurcação abre com o título “… · fork”, com o mesmo agente, modelo, esforço, permissões e conta (quando essa conta está desconectada ou no limite, a sessão que você bifurca passa antes para outra conta). Uma linha no topo diz “Bifurcada de …” com **Abrir** (uma bifurcação do Codex mostra apenas o que veio depois; a conversa anterior fica no original).

- Bifurcações funcionam para Claude Code, Codex e Custom, e não para uma sessão aberta em outro app.
- Uma resposta do Claude Code de antes da compactação da conversa também pode ser bifurcada: a bifurcação começa com a conversa inteira até aquela resposta, como era antes de ser compactada.
- A bifurcação também recebe uma cópia do [plano](#the-plan) desta sessão e fica sabendo dele na primeira mensagem.

## Editar a partir daqui

Volte a uma das suas mensagens e diga outra coisa no lugar:

1. Pressione **Editar a partir daqui** sob a sua mensagem.
2. Altere o texto.
3. Marque **Restaurar os arquivos como estavam antes desta mensagem** se as alterações feitas pelo agente desde então também devem ser desfeitas.
4. Pressione **Enviar a partir daqui** (Enter) ou **Cancelar** (Esc).

A conversa continua em uma cópia até logo antes dessa mensagem, que assume o título desta sessão; esta sessão é arquivada. Pare o agente antes, se um turno estiver em andamento. Editar a partir daqui funciona para Claude Code, Codex e Custom.

Restaurar os arquivos:

- Funciona para o Claude Code (a partir dos checkpoints próprios das mensagens enviadas por este app), para o Custom (os arquivos alterados pelas edições dele; o que os comandos alteraram permanece) e para qualquer sessão em uma worktree (um instantâneo é feito cada vez que você envia uma mensagem).
- As sessões do Codex só podem restaurar arquivos em uma worktree.
- A restauração é recusada enquanto o [objetivo](/guide/goals) da sessão está verificando os arquivos ou restaurando-os (“O objetivo desta sessão está verificando os arquivos agora: espere terminar ou pause o objetivo primeiro”); o próprio objetivo termina quando a sessão é substituída.

## Continuar em outro agente

Passe a conversa para outro agente e continue por lá:

1. Abra **Opções** → **Modelo** sob a caixa de mensagem, escolha a aba de outro programa (ou pesquise em todos) e selecione um modelo — ou abra o menu da sessão (⋯) → **Continuar em** e escolha **Claude Code**, **Codex**, **Custom**, **Antigravity CLI**, **Grok Build** ou outro agente adicionado.
2. Uma nota acima da caixa de mensagem avisa que sua próxima mensagem vai para lá; as escolhas de modelo, esforço e permissões passam a valer para o novo agente. Pressione × (“Ficar aqui”) ou escolha um dos modelos desta sessão para cancelar.
3. Escreva uma mensagem ou apenas envie para continuar. Quando você envia um pedido, ele aparece na hora na mesma conversa. Se a troca falhar, seu rascunho volta para a caixa de mensagem.

- O agente começa com o modo mostrado em **Opções → Permissões** antes de você enviar, incluindo o padrão exibido do novo programa quando você não escolheu um modo. Uma escolha explícita tem prioridade; por exemplo, o Codex mantém **Acesso total** quando é isso que a opção mostra.
- A conversa continua na mesma sessão e no mesmo URL, com o chat anterior visível. A pasta, o projeto, a worktree, os arquivos, as páginas salvas e outros artefatos permanecem com ela.
- O novo agente recebe a compactação nativa do agente anterior, quando disponível; caso contrário, recebe o contexto recente e um ponteiro para a transcrição completa.
- Isso funciona entre quaisquer agentes seus (exceto sessões confidenciais e sessões só de navegador). Uma bifurcação continua criando uma sessão separada.

## Compactar a conversa

Compactar substitui o histórico até agora por um resumo, o que libera espaço no contexto do modelo para o que vem a seguir. Use o menu da sessão (⋯) → **Mais** → **Compactar a conversa**, ou clique no indicador de contexto na caixa de mensagem, e confirme com **Compactar**. Funciona para Claude Code e Codex, entre turnos. O Custom condensa sozinho uma conversa longa. O [plano](#the-plan) da sessão permanece: o agente o recebe de novo em uma nota curta.

## Renomear, fixar, adiar, encerrar, arquivar ou excluir

A maioria destas ações está no menu da sessão (⋯) e no menu da linha dela na barra lateral: aponte para a linha e clique em **⋯** no fim dela, ou clique nela com o botão direito (no celular, toque no **⋯** dela).

- **Renomear**: digite um novo título (até 200 caracteres); Enter salva, Esc cancela. Dar um clique duplo no título no cabeçalho ou na barra lateral, ou F2 em uma linha selecionada, faz o mesmo.
- **Renomear pasta** (na barra lateral, para uma sessão que não está em um projeto): um nome seu para a pasta em que ela trabalha, que a barra lateral, as linhas das sessões e os menus de pastas mostram em todos os dispositivos; a pasta mantém o próprio nome no disco. Deixe vazio para usar o nome da própria pasta.
- **Selecionar** (na barra lateral): marca a linha, para arquivar, adiar, mover, encerrar ou excluir várias sessões de uma vez. Veja [Selecionar várias sessões](/guide/start#select-several-sessions).
- **Mover para pasta** (na barra lateral): coloca a sessão em uma das suas pastas de sessões, ou a tira de lá, ou cria uma nova pasta para ela. Você também pode arrastar a sessão até o título de uma pasta. Veja [Organizar sessões em pastas](/guide/start#sort-sessions-into-folders).
- **Mover para o projeto** (na barra lateral, quando você já tem projetos): coloca a sessão em outro projeto, ou em nenhum. Você também pode arrastar a linha até o título de um projeto. Veja [Mover uma sessão para outro projeto](/guide/start#move-a-session-to-another-project).
  - Só o projeto dela muda; por isso, a partir da próxima mensagem, ela passa a usar as diretrizes, a memória e os documentos desse projeto.
  - Ela continua trabalhando na pasta dela, sai da pasta da barra lateral, e as sessões dos subagentes do Hydor dela vão junto.
  - Uma mensagem informa para onde ela foi, com **Desfazer**.
- **Fixar no topo** / **Desafixar**: as sessões fixadas ficam no grupo **Fixados**, na ordem em que você as arrastar. Você também pode arrastar uma sessão dos grupos abaixo (de um projeto ou de uma pasta, Hoje, Ontem…) até Fixados, ou até “Solte aqui para fixar” quando ainda não houver nada fixado.
- **Adiar**: esconde a sessão no grupo **Adiadas**, no fim da lista, até **Por uma hora**, **Por 3 horas**, **Hoje à noite** (enquanto forem menos de 17h), **Amanhã de manhã**, **Próxima semana** (segunda-feira de manhã) ou **Escolher data e hora**. Ela volta sozinha, com um aviso, ou antes, se precisar de você. **Reativar** a traz de volta agora.
- **Notificações**: quais notificações esta sessão envia: **Todos**, **Só quando precisar de mim** (aprovações, perguntas e falhas) ou **Nenhum**, cada uma por uma hora, até amanhã de manhã (9h) ou até você mudar. A escolha dela vale mais que a do projeto. Veja [Silenciar uma sessão ou um projeto](/guide/inbox#mute-a-session-or-a-project).
- **Encerrar: por enquanto, concluída**: para trabalhos terminados. O agente para (a opção não aparece enquanto um turno está em andamento) e a sessão conta como lida; o histórico e qualquer worktree continuam. Para uma sessão em um worktree, abre-se a caixa de diálogo do worktree para você poder removê-lo.
- **Arquivar** / **Desarquivar**: tira a sessão da lista; nada é excluído.
  - As sessões de subagentes do Hydor dela, em qualquer nível, que ainda não estejam arquivadas são arquivadas junto.
  - As sessões arquivadas são encontradas na caixa de busca (Ctrl+K), marcadas como **Arquivada**; abra uma e escolha **Desarquivar** no menu dela.
  - As sessões de subagentes que foram arquivadas junto com ela também voltam, enquanto uma que você arquivou separadamente continua arquivada.
- **Excluir sessão**: depois que você confirmar, o histórico da sessão é removido do disco, e por isso ele também desaparece da linha de comando do próprio agente e do VS Code. **Excluir** no menu da linha dela na barra lateral faz o mesmo.
  - As sessões de subagentes do Hydor dela são excluídas junto, inclusive as arquivadas, e a pergunta informa quantas são (“Suas 3 sessões de subagentes são excluídas junto.”).
  - Isso não pode ser desfeito.

Até você excluir a sessão, o app guarda todas elas, mesmo quando o programa do próprio agente apaga a conversa (o Claude Code faz isso após 30 dias, a menos que se configure o contrário): ela volta, listada e podendo ser aberta. As sessões que ninguém usa há um ano são excluídas automaticamente, a menos que você as fixe ou mude isso em Configurações → Geral (veja [Excluir sessões inativas](/guide/app#delete-inactive-sessions)).

Fixar, desafixar, arquivar, desarquivar e adiar mostram um aviso com **Desfazer**, e Ctrl+Z desfaz essas ações em até 8 segundos. Para fazer qualquer uma delas com várias sessões de uma vez, selecione-as na barra lateral (veja [Selecionar várias sessões](/guide/start#select-several-sessions)).

## Compartilhar um link somente leitura

O menu da sessão (⋯) → **Compartilhar um link somente leitura** cria um link que qualquer pessoa pode abrir sem a sua senha (não vale para uma [sessão confidencial](#keep-a-session-confidential)). Ela vê a conversa conforme ela acontece (mensagens, os nomes das etapas, alterações em arquivos e páginas que o agente mostrou), mas não vê a saída de comandos nem o raciocínio do agente, e não pode digitar nem alterar nada.

1. Escolha por quanto tempo ele funciona (**Um dia**, **Uma semana**, **Um mês**, **Até ser desativado**).
2. Pressione **Criar um link**; o link aparece uma única vez.

A mesma caixa de diálogo lista os links que estão funcionando agora, quantas vezes cada um foi aberto, e permite desativar um deles. Veja [Celulares, outras máquinas e compartilhamento](/guide/devices).

## Exportar uma conversa

O menu da sessão (⋯) → **Exportar** tira a conversa do chat:

- **Exportar como Markdown** baixa a conversa como um arquivo Markdown com o título da sessão como nome, para guardar, enviar ou abrir em qualquer app de notas.
- **Copiar como Markdown** coloca o mesmo texto na área de transferência, para colar em notas, em um e-mail ou em outro app.
- **Manter como documento** cria um documento com ela, mantido no projeto da sessão (aparece em **Arquivos** do projeto; sem projeto, ele fica com esta conversa), para ler, editar, comentar, imprimir e exportar como Word ou PDF lá. Uma mensagem avisa quando estiver pronto; **Abrir** leva você até ele.

O que entra:

- O título e a data, depois cada uma das suas mensagens e cada resposta do agente, em ordem, com os horários.
- As etapas de um turno ficam de fora, com uma linha como “Trabalhou por 2 min · 5 etapas” no lugar. Os arquivos que o agente entregou aparecem listados pelo nome.
- Os cartões de resposta viram texto legível, com tabelas como tabelas (uma comparação, uma tabela de dados, os números de um gráfico).
- Os diagramas ficam como o código Mermaid e as fórmulas matemáticas como LaTeX, do jeito que o agente escreveu.
- No documento, as imagens que você anexou às suas mensagens e as imagens que o agente entregou também aparecem.

Uma [sessão confidencial](#keep-a-session-confidential) também pode ser exportada, e o documento dela fica neste computador, como o resto do trabalho dela: as imagens da web ficam como links, em vez de serem baixadas. Em um terminal, `hydor sessions export` faz o mesmo ([Hydor em um terminal](/guide/terminal)).

## Trabalhar em um worktree

Um worktree é uma cópia separada dos arquivos de um repositório em um novo branch, para que um agente possa alterar coisas sem mexer na sua própria cópia, e para que vários agentes trabalhem em um mesmo repositório ao mesmo tempo.

- **Começar um**: na página inicial, abra **Pasta** e ative **Novo worktree a partir de …** (a pasta precisa estar em um repositório git). O app cria um branch chamado `agent/` mais algumas palavras da sua tarefa, a partir do branch em uso, e uma pasta para ele na pasta de dados do app. A opção fica guardada para a próxima vez.
- **Instantâneos**: em um worktree, o app guarda um instantâneo dos arquivos a cada mensagem que você envia, para que [Editar a partir daqui](#edit-from-here) possa restaurá-los.
- **Ver**: o menu da sessão (⋯) → **Pasta e código** → **Worktree: agent/…** mostra o branch e aquele de que ele partiu, a pasta dele, quantos commits ele tem à frente ou atrás, e as alterações ainda sem commit, com **Revisar as alterações** e **Abrir no Git**.
- **Remover** quando o trabalho terminar: na mesma caixa de diálogo, **Remover worktree**. A pasta some; a sessão mantém o histórico.
  - O branch permanece, então nada do que foi commitado se perde, a menos que você marque **Excluir também o branch …** (um branch sem nada novo é excluído de qualquer jeito).
  - Se houver alterações sem commit, marque antes **Descartar as … alterações sem commit**.
  - O agente para, se estava em execução, e as bifurcações ou edições que compartilham o worktree o perdem também.

## Abrir um pull request

A partir do branch de uma sessão, o menu da sessão (⋯) → **Pasta e código** → **Abrir um pull request** abre um pull request no GitHub ou no Gitea. Você precisa de uma conta em [Configurações → Controle de versão](/settings?s=scm).

- **Escrever para mim** cria um rascunho do título e da descrição a partir dos commits e do diff.
- Uma caixa de seleção pode fazer commit das alterações pendentes antes.
- **Rascunho** marca o pull request como rascunho.
- O branch é enviado quando você pressiona **Abrir pull request**.
- **Vincular um pull request que já existe…** vincula um que foi aberto em outro lugar.

Links para pull requests e issues dos servidores das suas contas também aparecem como chips em [respostas e mensagens](#turns-steps-and-replies).

Depois de vinculado, o estado e as verificações dele aparecem como um selo na barra lateral e no cabeçalho, e são atualizados a cada poucos minutos, com um aviso quando ele é mesclado ou quando as verificações terminam. O mesmo item de menu, agora **Pull request #12**, tem **Abrir no GitHub** (ou no Gitea), **Revisar as alterações**, **Verificar agora** e **Desvincular**. **Revisar as alterações** no submenu percorre o que o branch altera, arquivo por arquivo. Veja [Arquivos, Git, Terminal e Preview](/guide/files-git).

## Quando um limite de uso interrompe uma sessão

Quando um plano do Claude Code ou do Codex fica sem uso, um aviso acima da caixa de mensagem diz de quem é o limite atingido, qual limite e quando ele é renovado. O que a sessão faz em seguida depende das suas outras contas e das suas configurações:

```mermaid
flowchart TD
  A[Um plano esgota o uso] --> B{Outra conta desse agente ainda tem uso?}
  B -- Sim --> C{Trocar de conta no limite está ativado?}
  C -- Sim --> D[A sessão passa para essa conta e continua]
  C -- Não --> E[O aviso mostra essa conta e oferece Ativar]
  B -- Não --> F{Retomar após limites de uso está ativado, ou você clicou em Retomar no reinício?}
  F -- Sim --> G[A sessão continua sozinha um minuto após o reinício]
  F -- Não --> H[O aviso diz quando o limite reinicia]
```

O aviso diz de quem é o limite atingido de uma destas formas:

- “Você atingiu o limite de uso do Claude Code” quando há uma única conta conectada desse agente.
- “Todas as suas contas do Claude Code atingiram o limite de uso” quando você tem várias e nenhuma tem uso restante.
- A conta pelo nome ou e-mail (“Work atingiu o limite de uso”) quando outra ainda tem uso disponível.

Contas desconectadas não contam. Quando nenhuma tem uso restante e **Trocar de conta no limite** está ativado, o aviso diz qual conta é renovada primeiro, onde a sessão continua então (“Work é renovada primeiro, em 3 h 36 min”).

Quando outra conta desse agente ainda tem uso restante, você não vê aviso enquanto **Trocar de conta no limite** estiver ativado: a sessão passa para essa conta e continua (as novas sessões também começam em uma que tenha uso restante).

- Se essa conta está reservada para as sessões que acabaram de passar para ela, a sessão espera, e o aviso dela informa isso (“Work 3 ainda tem uso restante, reservado para as 4 sessões que passaram para lá.”).
- Com a opção desativada, o aviso diz o nome dessa conta e oferece **Ativar**.

- **Retomar na renovação** continua a sessão sozinho um minuto depois que o limite é renovado, com a mensagem “Continue de onde parou.” O aviso então diz quando isso acontece, com **Cancelar**.
- **Usar uma renovação**: quando a sua conta tem renovações de limite disponíveis, o aviso diz quantas, e esta opção usa uma agora.
- [Retomar após limites de uso](/settings?s=general&find=Resume%20after%20usage%20limits) em Configurações → App → Geral faz isso em todas as sessões que um limite interrompe.
  - Com essa opção ativada, você não vê nenhum alerta na sessão. Uma linha acima da caixa de mensagem diz de quem é o limite atingido (como o aviso faz), qual limite e quando a sessão continua (“Todas as suas contas do Claude Code atingiram o limite de uso”, depois “Sessão atual (5 h) · Continua sozinha em 3 h 15 min.”).
  - A linha tem **Usar uma renovação**, quando você tem uma, e **Cancelar**.
  - Uma sessão que você mesmo interrompeu com **Parar** não continua sozinha.

O horário acompanha o limite: se a renovação mudar, ou o uso voltar antes, a sessão continua nesse momento. Veja [Uso, limites e custos](/guide/usage).

## Sessões em execução no VS Code ou em um terminal

As sessões interativas do Claude Code e do Codex neste computador aparecem na lista, inclusive as que você executa no VS Code, em um terminal ou no app de desktop do Claude. Enquanto elas rodam lá, a lista mostra “Trabalhando no VS Code”, “Precisa de você no terminal” ou “Abrir no VS Code” (um ponto cinza), e você pode acompanhar o trabalho delas. Se uma delas ficar esperando por você lá, o app só avisa se ela ainda estiver esperando um minuto depois.

- **Assumir uma sessão do Claude Code**: pressione **Continuar aqui** no cabeçalho dela, ou simplesmente envie uma mensagem (“Abrir no VS Code — enviar traz para cá”).
  - O app pergunta antes: ele encerra a sessão naquele app, interrompendo o que ela estiver fazendo, e a retoma aqui com todo o histórico.
  - Aquele app mostra a sessão como encerrada; você pode reabri-la lá depois.
- **As sessões do Codex** abertas em outro lugar são somente leitura aqui, porque um único processo do Codex lá atende todas as suas conversas. Continue-a lá, ou feche-a lá e depois retome-a aqui.
- Bifurcar não está disponível enquanto uma sessão está aberta em outro app.

## Subagentes

Um agente pode passar partes de um trabalho para subagentes e receber os resultados de volta. Há dois tipos, e o app informa qual é qual.

![Três subagentes do Hydor: um trabalhando, um aguardando uma dependência e um concluído](images/sessions-subagents.webp)

### Os dois tipos

- Um **subagente do Hydor** é uma sessão própria que o Hydor inicia, no mesmo programa da sessão principal (outro só quando você pede por nome).
  - Você pode abri-lo pela conversa ou bandeja principal e conversar com ele.
  - Ele tem custo próprio e uma parte própria do limite de gastos da sessão principal, e a resposta dele volta para a sessão principal como uma mensagem.
- Um **subagente do Claude Code** (no Codex, um “subagente do Codex”: o nome do programa da própria sessão) é aquele que esse programa executa dentro da sessão durante uma parte curta do trabalho.
  - O Hydor desativa esses subagentes nas sessões que ele executa, então você só os vê em sessões executadas no VS Code ou em um terminal, e em sessões antigas.
  - Ele abre pela conversa ou bandeja principal, com a conversa completa em uma página própria, sem uma linha separada na barra lateral.
  - Mas você não pode conversar com ele (o agente principal pode), o que ele gasta conta como gasto do agente principal, e ele não tem parte em nenhum limite de gastos.

### Na barra lateral e na conversa

Somente tarefas que você pede para acompanhar separadamente aparecem sob a sessão principal (`sidebar_role: task`). O trabalho interno, incluindo revisões adversariais e subagentes do programa, fica na conversa e bandeja principal. Novos filhos são internos por padrão; os antigos sem classificação mantêm o agrupamento.

- Clique no grupo de tarefas para ver suas tarefas filhas.
- As tarefas filhas continuam agrupadas ao terminar; o grupo fica aberto enquanto você vê uma.
- Os membros de um enxame aparecem como “membros do enxame”, e os de uma campanha como “membros da campanha”.

Na conversa da sessão principal, os subagentes que um turno iniciou aparecem juntos em um cartão sob esse turno: os subagentes do Hydor em um cartão, os do próprio programa (do Claude Code ou do Codex) em outro.

- A linha de cima diz quantos são e de que tipo, com o que todos têm em comum (“6 subagentes do Claude Code · Sonnet 5.5”, “3 subagentes do Hydor · Claude Code · Sonnet 5.5”, “4 pesquisadores” em uma pesquisa aprofundada), e como estão (“5 trabalhando · 1 concluído”, também “1 precisa de você”, “1 parado”, “1 com falha”).
- Clique nessa linha para recolher ou expandir o cartão: ele fica aberto enquanto algum deles trabalha ou precisa de você, e se recolhe nessa única linha quando todos terminam.

Abaixo dela, cada subagente tem uma linha:

- **Um ponto** na cor do estado: azul enquanto trabalha, pulsando suavemente; âmbar quando precisa de você; verde quando concluído; cinza quando parado; vermelho quando falhou.
- **O título dele** e, em uma tela larga, o que ele tem que os outros não têm (o tipo ou modelo, o agente seu como o qual ele trabalha, o nível).
- **Como ele está**: há quanto tempo trabalha até agora, “Precisa de você”, quando terminou (“há 3 min”), “Parado” ou “Falhou”.
- A linha de um subagente do Hydor mostra também quanto ele custou, e, ao apontar para um que subiu de nível, aparece “Subiu de” seu primeiro nível e o motivo.
- Clique em uma linha para abrir o subagente.

Enquanto outros ainda trabalham, os que terminaram se recolhem em uma só linha, como “4 concluídos: ” e os títulos deles: clique nela para vê-los. Os que falharam continuam como linhas próprias. Com mais de seis trabalhando, cinco aparecem, com **Mostrar mais 3**.

Um turno que iniciou apenas um subagente o mostra como um cartão de uma linha: o ícone dele com um ponto de status, o título, o que ele é (“Subagente do Claude Code · Explore · Sonnet 5.5”, ou “Subagente do Hydor · Claude Code · Sonnet 5.5”, com o agente como o qual ele trabalha e o nível dele quando tem) e como ele está.

### Reproduzir o trabalho da equipe

Abra **⋯ → Reprodução da execução** na sessão principal para ver o trabalho dos subagentes do Hydor, incluindo membros de enxames e campanhas, e dos subagentes do próprio programa com histórico salvo.

![Reprodução da execução com quatro faixas de agentes e um arquivo editado durante turnos sobrepostos](images/sessions-replay.webp)

Cada agente tem sua própria faixa. As barras indicam os turnos registrados, e as setas conectam delegações e mensagens. Use **Reproduzir**, **Pausar**, o controle deslizante ou a lista de eventos para percorrer a reprodução. Selecione uma leitura ou edição para ver o caminho do arquivo. O indicador de arquivo compartilhado mostra que dois agentes acessaram o mesmo caminho durante turnos sobrepostos e que pelo menos um deles o editou.

Selecione **Ir para a fonte** para abrir a etapa na conversa ou a publicação no quadro da equipe, quando estiver disponível. A contagem de tokens e o custo aparecem quando constam no histórico. A reprodução mostra a atividade recente com data das sessões que você pode ler.

### Parar um subagente

Para parar um, aponte para a linha dele (ou chegue nela com Tab) e **Parar** aparece no lugar do tempo; em uma tela de toque, um pequeno botão de parar fica sempre visível.

- Um subagente do Claude Code pergunta antes (“Parar este subagente?”).
- Um subagente do Hydor para na hora.
- Um subagente do Codex não pode ser parado individualmente por aqui.
- O menu **⋯** do cartão tem **Parar 5 subagentes** (com quantos podem ser parados), que para todos sem perguntar.

A chamada que iniciou um subagente continua como uma etapa no trabalho recolhido do turno.

### Quando um subagente responde

Quando um subagente que trabalhou em segundo plano volta, a conversa da sessão principal mostra uma linha: “Resposta de” e o título dele, ou “… foi parado”, ou “… parou com um erro”, com o início do que ele escreveu.

- Clique nela para ler a resposta, e em **Abrir a sessão** para ir até ela.
- A resposta de um subagente do Codex é buscada na conversa própria dele quando você abre a linha.
- Uma resposta que chegou enquanto a sessão principal ainda trabalhava aparece no lugar, entre as etapas anteriores e as seguintes.

### Dentro da sessão de um subagente

Dentro de um subagente do Hydor, uma barra acima da caixa de mensagem diz “Subagente de” e o título da sessão principal (“as respostas dele voltam para lá”), com **Abrir sessão principal**.

Um subagente do Claude Code ou do Codex também abre como uma sessão, somente leitura:

- Ele mostra a tarefa que recebeu, as etapas e a resposta, ao vivo enquanto trabalha, sem caixa de mensagem e sem **Retomar** nem menu da sessão.
- No lugar da caixa de mensagem, uma barra diz “Subagente do Claude Code de” e o título da sessão principal (“as respostas dele voltam para lá”), com **Abrir sessão principal**.
- Enquanto um subagente do Claude Code trabalha, **Parar** no cabeçalho dele o interrompe, perguntando antes.
- Enviar uma mensagem a ele, retomá-lo, bifurcá-lo, transferi-lo ou excluí-lo é recusado: o programa dele o executa dentro da sessão principal, então converse com a sessão principal.

### Uma sessão principal cujos subagentes ainda executam

Uma sessão principal cujo próprio turno acabou, mas cujos subagentes ainda executam, não está concluída: o ponto dela continua pulsando em azul, o anel no botão de parar da caixa de mensagem continua girando, o status dela diz “Trabalhando · 2 subagentes executando”, ela não mostra o marcador “Concluída”, continua em Ativas, e você ainda pode enviar uma mensagem a ela. Isso vale para uma sessão do Claude Code e para uma sessão do Codex.

Um subagente do Hydor também conta como em execução enquanto subagentes ou tarefas em segundo plano que ele iniciou (um comando, um monitor), ou trabalhos que ele iniciou ou deixou rodando por conta própria, ainda executam depois que o turno dele terminou, então a sessão principal dele aparece como trabalhando, não como concluída. Um limite de gastos na sessão principal cobre os subagentes do Hydor dela, e o que um subagente do Claude Code ou do Codex gasta já é gasto da própria sessão principal. Veja [Pesquisa aprofundada, segundas opiniões e vários agentes](/guide/research).

Um subagente do Hydor é uma sessão própria, mas acompanha o agente principal quando você arquiva, exclui ou move o agente principal:

- Arquivar o agente principal arquiva também as sessões dos subagentes dele, em qualquer profundidade, e desarquivá-lo traz de volta as que foram arquivadas com ele.
- Excluí-lo exclui essas sessões, inclusive as arquivadas, depois de uma pergunta que diz quantas são.
- Movê-lo para outro projeto move também essas sessões para esse projeto.

Veja [Renomear, fixar, adiar, encerrar, arquivar ou excluir](#rename-pin-snooze-settle-archive-or-delete).

### A bandeja de trabalho

Acima da caixa de mensagem, **Trabalho em segundo plano** mostra quantos itens estão em execução, quantos estão aguardando e quantos falharam. A contagem de itens em espera inclui os jobs na fila e os subagentes que aguardam outra sessão, um job ou uma resposta.

- Toque no cabeçalho para ver as linhas agrupadas por status. Os itens que precisam de você e os que falharam aparecem primeiro. Toque em um grupo para expandi-lo ou recolhê-lo. Uma sessão do Hydor aparece como **Ocioso** se não houver resultado registrado nem nada pendente. **Concluído** indica que o turno terminou e não há dependências pendentes.
- Toque em um subagente para abrir a sessão dele, ou em uma tarefa ou trabalho para ver a saída.
- Abra um motivo com link para ver a sessão que precisa da sua resposta, o trabalho que ainda está em execução ou a sessão da qual se espera uma resposta. Uma dependência ausente não tem registro disponível. Uma dependência desatualizada não tem resultado aproveitável nem forma conhecida de avançar, por exemplo quando outra sessão termina o turno sem responder. Em um ciclo, a espera volta a uma sessão que já está aguardando na sequência.
- Quando a linha tiver o botão **Parar**, use-o para parar aquele subagente ou tarefa. O app pede confirmação antes de parar uma tarefa. Para parar um job, use o menu dele.
- Ao lado de **Trabalho em segundo plano**, escolha **⋯ → Parar tudo** e confirme. O Hydor interrompe o turno atual, os subagentes e as tarefas que ele pode parar. As mensagens da fila ficam em pausa. Os jobs continuam em execução.
- Enquanto houver trabalho em andamento, os itens ociosos, concluídos e interrompidos ficam recolhidos por padrão. Quando não houver mais trabalho ativo, as linhas aparecem assim que você abre a bandeja.
- Uma sessão aberta no VS Code ou em um terminal lista as tarefas dela na bandeja, mas não pode pará-las.
- Os membros de enxames e de campanhas aparecem no painel deles, não aqui.

Os agentes podem usar `session_dependencies` para ver o estado da equipe e informar que aguardam uma sessão da equipe do Hydor, um trabalho próprio ou a resposta a uma mensagem que enviaram a outra sessão. Um novo turno limpa essa informação. O Hydor continua acompanhando os registros de subagentes, trabalhos, aprovações e mensagens.

### Quantos executam ao mesmo tempo

Quantos subagentes do Hydor uma sessão executa ao mesmo tempo é definido em [Configurações → Recursos → Subagentes](/settings?s=children): essas configurações valem para subagentes do Hydor, porque os subagentes do próprio Claude Code e do Codex executam dentro da sessão deles. Com [Liderar com subagentes](/settings?s=models&find=Lead%20with%20subagents) ativado em Configurações → Modelos → Níveis, o agente principal de uma sessão planeja, passa partes claras para subagentes em níveis mais baratos e confere o trabalho deles.

## Sessões que escrevem umas às outras

Um agente pode escrever para outra das suas sessões, seja qual for o agente que a executa (Claude Code, Codex, Custom ou outro agente): para avisá-la de uma mudança no trabalho dela, ou para perguntar algo. Basta pedir: "Avise a sessão que executa os jobs de treinamento que os scripts dela estão em uma pasta nova agora."

- **Você permite cada mensagem** em um card que mostra para onde ela vai e o que diz. Em uma sessão com **Acesso total**, o agente não pergunta.
- **Uma sessão em andamento** recebe a mensagem quando a interação atual dela termina.
- **A mensagem aparece lá como vinda da sessão que a enviou**, não de você: uma linha "De …" que se abre na mensagem, com **Abrir** para ir até essa sessão. O agente dela sabe que a mensagem não é sua, e as suas próprias instruções vêm primeiro.
- **O outro agente pode responder**, e a resposta dele chega à primeira sessão como uma mensagem.
- **Você vê como ela vai**: a mensagem aparece na conversa de envio como **Mensagem para…**, e uma pequena marca sob ela a acompanha ao vivo (abaixo).
- **Não para subagentes**: um agente escreve diretamente para os próprios subagentes do Hydor. Subagentes de outra sessão, sessões arquivadas e sessões abertas no VS Code ou em um terminal não recebem mensagens, e um projeto com **Pesquisável a partir de outros projetos** desativado não recebe nenhuma de sessões de outros projetos. Uma sessão do Antigravity CLI mostra a mensagem para você enviar.
- **No máximo seis seguidas**: entre duas sessões quaisquer, seis mensagens podem ir e vir, em qualquer sentido, até você escrever em uma delas; uma mensagem sua em qualquer das sessões reinicia a contagem. Depois disso, o agente é orientado a dizer a você o que falta. Um limite de segurança de 60 mensagens por hora de uma sessão fica por trás disso. As mensagens que um agente envia aos próprios subagentes do Hydor não contam.

### Como vai uma mensagem para outra sessão

A etapa mostra, sob ela, uma marca que se atualiza sozinha:

- **✓ Na fila**: ela espera a interação atual da outra sessão terminar.
- **✓✓ Entregue**: ela entrou na interação do outro agente.
- **Trabalhando nisso: …**: essa interação está em andamento, com o que a sessão está fazendo agora (as mesmas palavras que **sessions_at_work** e a barra lateral usam).
- **Respondido**: a outra sessão respondeu com `message_session`, durante essa interação ou logo depois. Clique nele para ir até a resposta na conversa.
- **Concluído, sem resposta**: a interação terminou e a outra sessão não escreveu nada de volta.
- **Parou:** (em vermelho): a interação terminou com um erro, com a primeira linha do erro (sem links, chaves, endereços e caminhos).
- **Limite de uso, volta ~21:00** (em âmbar): um limite de uso a interrompeu e, com **Retomar após limites de uso** ativado, ela continua nesse horário. Sem um horário, o Hydor não a continua por conta própria.

Clique no nome da sessão para abri-la.

O agente que envia não é avisado de cada etapa: apenas quando a mensagem **parou com um erro** ou **atingiu um limite de uso**, ele recebe uma nota curta do app, mostrada na conversa dele como uma linha discreta, e pode responder então. Nada é enviado para **Concluído, sem resposta**. Um agente pode consultar o estado por conta própria: `message_session` retorna o id da mensagem e, com `status` (um id, ou a chave ou o link de uma sessão), diz como estão as mensagens que ele enviou.

## Endereçar outras sessões com &

Escreva **&** na caixa de mensagem para enviar a mesma mensagem também a outras sessões suas: "Esta mudança no esquema é segura para &Data-cleanup?" O agente daqui recebe sua mensagem como de costume; as sessões que você nomeia recebem uma cópia.

1. Digite **&**. Uma lista das suas outras sessões se abre, junto com seus [agentes que mantêm uma conversa](/guide/agents#an-agent-with-a-conversation-of-its-own); digite parte de um título para restringi-la. As sessões no mesmo checkout que esta vêm primeiro, depois as que estão em andamento e depois as demais, pela atividade mais recente.
2. Escolha uma com ↑ ↓ e Enter ou Tab (ou com um clique). O título curto dela é escrito na mensagem como **&Titulo-curto**, e a caixa a mostra em **Também vai para**, onde o × a retira de novo. Você pode nomear até 5 sessões em uma mensagem.
3. Envie. Cada sessão nomeada recebe sua mensagem **como sua**: lá ela aparece como **De você, em “…”** com **Voltar para lá** para retornar aqui, e o agente dela a trata como um pedido seu, não como a nota de um colega. Um agente que mantém uma conversa a recebe na **Caixa de entrada** dele.

O que acontece depois:

- **Cada cópia tem a sua marca**: sob a sua mensagem, uma linha para cada sessão nomeada acompanha a cópia ao vivo, com os mesmos estados de [uma mensagem para outra sessão](#how-a-message-to-another-session-is-going): **Na fila**, **Entregue**, **Trabalhando nisso: …**, **Respondido**, **Concluído, sem resposta**, **Parou:** com o erro, ou **Limite de uso, volta ~21:00**. Clique no nome da sessão para abri-la.
- **As respostas voltam**: quando termina a interação da sessão nomeada que recebeu a sua cópia, a última resposta dela chega aqui como uma mensagem **Dessa sessão**, como as mensagens entre sessões, e o agente desta sessão a ouve como qualquer outra. **Respondido** sob a sua mensagem leva até ela. De uma interação que parou com um erro ou que você interrompeu, nada volta.
- **O agente daqui sabe quem mais recebeu**: sua mensagem leva uma linha, que a página omite, com as sessões que receberam uma cópia.
- **Sem limite de cadeia**: você escreveu a mensagem, então ela não conta em nenhum limite de [seis mensagens seguidas](#sessions-that-write-to-each-other), e uma cópia e a resposta dela também não contam.
- **Quem você pode nomear**: as mesmas sessões para as quais um agente pode escrever. Sessões arquivadas, subagentes, sessões abertas no VS Code ou em um terminal, projetos com **Pesquisável a partir de outros projetos** desativado e [sessões confidenciais](#keep-a-session-confidential) não estão na lista. Uma sessão em andamento recebe a cópia quando a interação dela termina.
- **& em código é texto comum**: dentro de `` `crases` `` ou de um bloco de código, & não nomeia ninguém, e no meio de uma palavra ("R&D") não faz nada.

A mensagem de um agente para outra sessão é diferente: ela vai **desse agente** e conta no limite. Veja [Sessões que escrevem umas para as outras](#sessions-that-write-to-each-other).

## Sessões que sabem umas das outras

Quando uma sessão começa, e a cada mensagem seguinte, o Hydor avisa o agente dela sobre as suas **outras** sessões que têm a ver com o trabalho dele, para que duas não editem os mesmos arquivos nem façam duas vezes a mesma tarefa. Ele nunca lista todas as sessões: olha as recentes (em andamento, com jobs rodando ou ativas nas últimas 3 horas) e as ordena por:

- **Onde trabalham**: primeiro o mesmo checkout, depois o mesmo repositório em outro worktree, depois o mesmo projeto.
- **O que pode entrar em conflito**: arquivos que elas alteraram e ainda não commitaram, principalmente arquivos que esta sessão também alterou.
- **Se estão em andamento agora**, ou têm jobs ou execuções rodando.
- **O quanto a tarefa delas se parece**, por significado (com os vetores de sessão da caixa de busca, quando a **Busca por significado** está ativada em [Configurações → Memória](/settings?s=memory)) e por palavras.

Só as poucas que ficam mais no alto são avisadas, no máximo cinco. Cada uma vem com o que está fazendo agora, a etapa do plano, os jobs e os arquivos não commitados, e o agente é aconselhado a se coordenar com `message_session` e a deixar em paz as mudanças da outra sessão. Uma mensagem posterior só menciona o que é novo. Uma sessão de outro projeto só conta quando a tarefa dela é muito parecida com a desta (trabalho repetido).

Quando uma sessão começa em um projeto Git, o agente recebe, além do ranking, uma lista curta das suas outras sessões que atendem aos critérios no mesmo repositório, incluindo as que trabalham em outros worktrees. Para cada sessão, a lista mostra o branch em uso, a chave e a tarefa. Sessões em andamento ou que estiveram ativas nas últimas 3 horas (o intervalo padrão) podem aparecer mesmo que as tarefas não tenham relação. O agente pode se coordenar com `message_session` e consultar os branches quando precisar com `sessions_at_work` e `branches: true`.

- **Peça quando quiser**: os agentes também têm uma ferramenta `sessions_at_work` que dá o mesmo ranking sob demanda. Ela aceita algumas palavras para buscar, todos os projetos em vez de só este, quantas horas olhar para trás (de 1 a 48, 3 por padrão), quantas sessões mostrar (10 por padrão, no máximo 25) ou uma sessão em detalhe: o plano dela, os pedidos e os arquivos que ela alterou nas últimas 24 horas.
- **Um aviso antes de um conflito**: quando um agente altera um arquivo que outra sessão em andamento alterou e não commitou, ele é avisado. O Claude Code ouve o aviso logo antes da edição, o Custom junto com a resposta da edição, e o Codex e outros agentes na próxima etapa que chamar o Hydor, ou na próxima mensagem. Cada arquivo e cada outra sessão são avisados uma única vez, e a edição nunca é bloqueada.
- **Quem fica de fora**: de uma [sessão confidencial](#keep-a-session-confidential) nunca se avisa, nem das sessões de outra pessoa. Os subagentes do Hydor da própria sessão e o agente principal dela ficam de fora (a bandeja **Trabalho em segundo plano** e `child_sessions` cuidam deles), mas os outros subagentes do mesmo agente principal entram, porque compartilham um checkout.
- **Sempre ativo**: não há configuração para isso.

## Tudo no menu da sessão

O botão ⋯ no canto superior direito de uma sessão abre o menu dela. Alguns itens só aparecem quando se aplicam; o menu de uma [sessão confidencial](#keep-a-session-confidential) não tem **Compartilhar um link somente leitura**, **Abrir um pull request**, **Abrir um navegador**, **Contas conectadas**, **Transformar em automação** nem **Salvar como app**, e a memória dela fica desativada.

![O menu da sessão: Renomear, Fixar, Adiar, Notificações, Encerrar, Bifurcar, Definir um objetivo, Segunda opinião, Adicionar um plano, Compartilhar um link somente leitura, Exportar, Pasta e código, Configurações da sessão, Mais, Zoom, Arquivar e Excluir](images/sessions-menu.webp)

**Manter a sessão em ordem**

- **Renomear**: edite o título no próprio lugar.
- **Zoom**: **−**, o nível e **+**, para [a conversa](#zoom-in-and-full-screen) neste dispositivo; clique no nível para voltar a 100%.
- **Fixar no topo** / **Desafixar**.
- **Adiar** (um submenu de horários), ou **Cancelar adiamento (volta às …)** enquanto ela está adiada.
- **Notificações** (um submenu): **Todos**, **Só quando precisar de mim** ou **Nenhum**, e depois por quanto tempo (veja [Silenciar uma sessão ou um projeto](/guide/inbox#mute-a-session-or-a-project)).
- **Encerrar: por enquanto, concluída**: para o agente e marca a sessão como lida (não enquanto um turno executa).
- **Arquivar** / **Desarquivar**: junto com as sessões dos subagentes do Hydor dela.
- **Excluir sessão**: remove o histórico dela do disco, e o das sessões dos subagentes do Hydor dela também, depois que você confirma.

**Trabalhar com a conversa**

- **Bifurcar**: uma nova sessão a partir desta conversa (Claude Code, Codex, Custom).
- **Continuar em** (ou **Continuar no Codex**, **Continuar no Claude Code**, …): leva a conversa para outro agente (Claude Code, Codex, Custom, Antigravity CLI, Grok Build ou outro agente adicionado).
- **Definir um objetivo**: o agente e você combinam verificações, e ele trabalha rodada após rodada até que se cumpram; todos os agentes; enquanto nenhum objetivo estiver definido. Veja [Objetivos](/guide/goals).
- **Adicionar um plano**, ou **Mostrar o plano** / **Recolher o plano** quando a sessão já tem um: o [plano](#the-plan) acima da conversa.
- **Segunda opinião**: o modelo de outra empresa confere o trabalho de um turno com o que você pediu, e as conclusões dele aparecem sob esse turno. Veja [Pesquisa aprofundada, segundas opiniões e vários agentes](/guide/research).
- **Compartilhar um link somente leitura**.
- **Exportar** (um submenu): **Exportar como Markdown**, **Copiar como Markdown** e **Manter como documento**. Veja [Exportar uma conversa](#export-a-conversation).

**Pasta e código** (um submenu, para sessões com uma pasta):

- **Revisar as alterações**: o que o branch altera, arquivo por arquivo.
- **Abrir um pull request**, ou **Pull request #12** quando já existe um.
- **Worktree: agent/…**: a caixa de diálogo do worktree (sessões em um worktree).
- **Explorar a pasta**: abre Arquivos na pasta da sessão.
- **Mostrar no Finder**, **Mostrar no Explorador de Arquivos** ou **Mostrar na pasta**: no app para computador, a pasta da sessão selecionada no gerenciador de arquivos do sistema (veja [Trabalhar com arquivos e pastas](/guide/files-git#work-with-files-and-folders)).
- **Abrir um terminal aqui**: Um novo terminal começa no worktree da sessão, se houver um; caso contrário, na pasta de trabalho. Ele abre no painel inferior no computador ou na página Terminal no celular.

**Configurações da sessão** (um submenu):

- **Memória**, com **Ativada** ou **Desativada** ao lado: ativa ou desativa a memória nesta sessão (“Desativada para todos” quando a memória está desativada nas Configurações). Veja [Memória](/guide/memory).
- **Limite de gastos**, com o limite ao lado: defina, altere ou aumente, e escolha onde ele pergunta a você pelo caminho (**Perguntar em**). Veja [Uso, limites e custos](/guide/usage).
- **Regras**: todas as regras que alcançam a sessão, as regras próprias dela para adicionar, e **Testar uma regra**. Veja [Regras: o que os agentes podem fazer](#rules-what-agents-may-do).
- **Contas conectadas**: ative ou desative cada conta conectada somente para esta sessão. Veja [Apps conectados, chaves e ferramentas](/guide/connections).
- **Enxame**, com **Desativado**, **Ativado** ou **Campanha** ao lado: abre uma caixa de diálogo para ativar ou desativar um enxame ou uma campanha a partir da sua próxima mensagem. Veja [Pesquisa aprofundada, segundas opiniões e vários agentes](/guide/research#set-a-swarm-on-a-hard-problem).
- **Pesquisa aprofundada**, com **Desativada** ou o número de buscas ao lado: abre uma caixa de diálogo para ativar, desativar ou alterar uma pesquisa aprofundada a partir da sua próxima mensagem. Veja [Pesquisa aprofundada, segundas opiniões e vários agentes](/guide/research#turn-it-on). (Enxame e Pesquisa aprofundada não aparecem em uma sessão confidencial, nem em uma sessão iniciada por outra sessão.)
- **Agente**, com o nome dele ao lado: abre a página do agente (sessões com um agente). A caixa de mensagem o troca.

**Mais** (um submenu):

- **Abrir um navegador** / **Mostrar o navegador**: o navegador dos agentes para esta sessão, que você pode acompanhar e assumir. Veja [Busca e navegador](/guide/web).
- **Transformar em automação**: o modelo auxiliar lê a sessão e redige uma tarefa agendada a partir dela; altere o que quiser, teste com uma execução de teste e depois salve. Veja [Tarefas agendadas](/guide/tasks).
- **Salvar como app**: começa um novo app a partir desta sessão. Veja [Apps](/guide/apps).
- **Compactar a conversa** (Claude Code e Codex).
- **Copiar o comando de retomada da CLI**: o comando para continuar esta sessão em um terminal.
- **Parar o processo do agente** (enquanto o agente executa e nenhum turno está em andamento).

## Use o espaço de trabalho da sessão

Abra o **Terminal** ou o **Navegador** desta sessão para trabalhar ao lado da conversa. Ajuste a **Largura da área de trabalho** em janelas largas ou a **Altura do espaço de trabalho** em janelas estreitas; a ferramenta e os dois tamanhos ficam salvos para esta sessão neste dispositivo. O terminal inicia no worktree, se houver, ou na pasta de trabalho, e se reconecta após recarregar. As abas do navegador permanecem na sua sessão.

![QA](images/session-workspace-compact.webp)

## Pedir a um agente

- “Como anexo uma captura de tela a uma nova sessão?”
- “Como vejo a imagem que o Antigravity CLI leu?”
- “O que falta fazer neste plano e quais etapas precisam da minha participação?”
- “Como abro a conversa a partir de uma solicitação na minha caixa de entrada?”
- "Comece uma sessão do Claude Code em ~/code/blog em um novo worktree que adicione um feed RSS, com um limite de gastos de US$ 5."
- "Me pergunte quando esta sessão tiver gastado US$ 2, e de novo aos US$ 4."
- "Quais sessões terminaram desde esta manhã? Conclua as que estão prontas e arquive as da semana passada."
- "Por que esta sessão diz Falhou, e o que devo enviar para tentar de novo?"
- "Aumente o zoom da conversa para 125% neste dispositivo."
- "O texto das minhas sessões está pequeno no meu notebook: deixe a conversa maior."
- "Quanto custou a última vez que o agente respondeu nesta sessão, e quanto disso foi do cache?"
- "Adie a sessão sobre os formulários de imposto até segunda-feira às 9h."
- "Silencie esta sessão por uma hora, mas me avise se ela precisar de uma aprovação."
- "Nomeie minhas novas sessões com a data na frente."
- "Mova esta sessão para o meu projeto Tese e arquive as sessões que ela começou quando terminarem."
- "Coloque o gráfico de vendas e os números principais que você acabou de me mostrar no meu painel Loja."
- "Faça um fork da sessão release-notes e tente uma versão mais curta."
- "O que cada uma das minhas sessões em execução está fazendo agora, e qual delas parece travada?"
- "Faça um plano para esta refatoração e marque cada etapa quando terminar."
- "O que falta no plano desta sessão, e qual etapa precisa de mim?"
- "Mostre as versões anteriores do plano desta sessão e volte para a anterior à minha última mudança."
- "Quais mensagens eu fixei nesta sessão, e o que elas dizem?"
- "Fixe a minha primeira mensagem desta sessão." (Os agentes não podem fixar: eles dizem para você tocar em **Fixar** embaixo da mensagem.)
- "Mude a sessão 'Limpeza de dados' para Aceitar edições e envie: continue com o próximo arquivo."
- "Continue esta conversa no Codex e mantenha na mesma sessão."
- "Quais permissões o Codex vai usar se eu continuar esta conversa lá?"
- "Envie esta correção para minha sessão Custom em andamento; se ela for anterior à atualização, deixe na fila até o fim da vez do agente."
- "Envie 'verificar o deploy' para esta sessão amanhã às 9."
- "Todo dia útil às 9, peça a esta sessão o status do build, até o fim do mês."
- "Quais mensagens estão esperando para ser enviadas depois nesta sessão? Cancele a de segunda."
- "O que significa o anel giratório no botão Parar?"
- “Depois de usar Parar tudo, como envio só uma mensagem da fila e deixo as outras em pausa?”
- “Qual subagente precisa de mim e quais estão esperando outra sessão ou um trabalho?”
- "Quais destes subagentes o Hydor começou, e quais o Claude Code começou?"
- "Abra o subagente que escreveu os testes."
- "Reproduza o trabalho desta equipe e me mostre onde dois agentes acessaram o mesmo arquivo."
- "Avise a sessão sobre o retriever que os scripts de avaliação moveram, e me avise se ela parar ou atingir o limite."
- "A sessão para a qual escrevi antes respondeu à minha mensagem?"
- "Vincule o pull request que você abriu na sua resposta, para eu ver se ele foi mesclado e se as verificações passam."
- "Quais sessões posso endereçar com & a partir desta, e quais delas estão em andamento?"
- "Enviei minha pergunta à sessão de dados com &: o que ela respondeu?"
- "Alguma outra sessão está trabalhando agora neste repositório, e alguma delas está alterando arquivos que estou prestes a editar?"
- "Qual das minhas sessões das últimas 24 horas mexeu nos arquivos de `server/`? Mostre-me a que mais se parece com esta tarefa."
- "Quais branches minhas sessões ativas ou recentes usam neste repositório, incluindo as que estão em outros worktrees? Mostre a chave e a tarefa de cada sessão."
- "Explique como funciona uma bomba de calor, com um diagrama do ciclo e uma imagem de uma."
- "Compare os três e-readers em uma tabela e escolha um para mim."
- "Guarde nossa conversa sobre bicicletas elétricas como um documento no meu projeto Tese."
- "Mostre em um mapa os melhores lugares de lámen perto da estação Shibuya."
- "Faça um quiz sobre a Revolução Francesa: cinco perguntas."
- "Me dê exercícios de prática sobre resolução de equações quadráticas, com dicas."
- "Marque no meu ensaio o que corrigir e me dê a versão corrigida."
- "Verifique os fatos destas cinco afirmações do artigo."
- "Quero testar este trecho de Python e modificá-lo."
- "Quais dos meus modelos podem executar uma sessão confidencial, e qual deles ela usaria?"
- "Comece uma sessão confidencial em ~/reviews/4711 que revise o artigo que está lá para o ICLR."
- "Por que minha sessão confidencial não pode pesquisar na web, e o que ainda funciona nela?"
- "Mostre por que os pesos de atenção somam 1, com as equações e um exemplo numérico."
- "Faça um gráfico da aba Vendas da minha planilha de números da loja por mês, uma linha por região, e mantenha-o atualizado."
- "Por que minha nova sessão perguntou se devia criar primeiro a memória do projeto, e o que acontece se eu escolher Começar agora?"
- "Por que minha sessão ainda está em andamento depois que o agente respondeu?"
- "Posso acompanhar no Hydor enquanto uma sessão do Codex roda no VS Code?"
- "Diga à minha sessão do Codex que os scripts de treinamento dela agora estão em uma pasta nova, e pergunte se os jobs dela ainda rodam."
- "Crie uma regra para todas as sessões: nunca fazer push para main em algoprog/hydor."
- "Quais das minhas regras impediriam `git push --force origin main` nesta sessão?"
- "Por que minha regra sobre enviar e-mail diz Não aplicada aqui para o Grok Build?"

- "Explique em qual pasta o terminal do menu da sessão abre quando ela usa um worktree."

- “Por que uma resposta concluída ainda aparece em andamento?”

- "Por que o Codex continua trabalhando após um evento ocioso anterior?"

- "Como redimensiono o terminal ou navegador da sessão em uma tela estreita?"

- "Por que Opções vira um ícone em um painel de sessão estreito?"

Uma sessão continua trabalhando enquanto seu programa tiver comandos inacabados, mesmo entre respostas. Esses comandos contam como trabalho em segundo plano, inclusive em sessões filhas. Comandos concluídos deixam de contar; contagens antigas não mantêm ativo um programa encerrado ou com falha.

- Por que minha sessão continua trabalhando depois que o agente respondeu?

- "Por que esta sessão não conseguiu criar uma conexão privada?"

- "Por que o comando desta sessão confidencial informou que não tem acesso à rede?"

- “Como desenho nesta captura e envio as alterações para você?”
