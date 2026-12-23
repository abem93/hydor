# Custom, o agente próprio do app

O Custom é o agente próprio do Hydor: ele executa os modelos dos seus planos Claude, ChatGPT e Grok, e qualquer modelo que você adicionar, do OpenRouter, Ollama, vLLM ou de outro servidor compatível com a OpenAI, com as mesmas ferramentas, habilidades e conexões do Claude Code e do Codex. Este tópico explica o que ele sabe fazer, seus modos de permissão e como ele verifica comandos, o Modo automático, o sandbox para comandos, os objetivos, como ele lida com trabalhos longos e modelos mais fracos, e suas configurações.

![Configurações → Modelos: o modelo auxiliar e os modelos neste computador](images/custom.webp)

## O que é o Custom e quando usar

O Claude Code só executa os modelos da Anthropic, e o Codex só os da OpenAI. O Custom também executa os modelos dos seus planos Claude, ChatGPT e Grok, usando as contas conectadas no Claude Code, no Codex e no Grok Build neste computador. Ele também executa qualquer modelo que você configurar em [Configurações → Agentes → Modelos](/settings?s=models): modelos abertos no seu próprio computador, modelos baratos ou gratuitos pelo OpenRouter, ou um servidor seu.

Não é preciso configurar nada para os modelos dos seus planos. Depois que um programa estiver com a conta conectada, o menu **Modelo** do Custom oferece os modelos dele em **Suas assinaturas**:

| Conta conectada neste computador | O menu **Modelo** do Custom oferece |
| --- | --- |
| Claude Code | Claude Opus, Fable, Sonnet e Haiku |
| Codex, com ChatGPT | os modelos que o seu plano do ChatGPT lista |
| Grok Build, com um plano Grok | os modelos que o Grok lista para ele |

Eles usam o uso do seu plano, não uma chave de API. Veja [Agentes, contas e modelos](/guide/agents-models#where-customs-models-come-from) para saber de onde vêm os modelos do Custom e como adicionar mais.

Use o Custom quando você quiser:

- um modelo que nunca sai do seu computador (Ollama ou vLLM), ou uma sessão inteira que não sai:
  - uma [sessão confidencial](/guide/sessions#keep-a-session-confidential) sempre roda no Custom;
  - ela usa apenas modelos neste computador ou na sua própria rede, nunca os modelos dos seus planos, que rodam nos servidores da Anthropic, da OpenAI ou da xAI;
- um modelo específico, como DeepSeek, Qwen, GLM ou Kimi;
- as ferramentas e regras do Custom com um modelo do seu plano Claude, ChatGPT ou Grok, ou para manter os custos baixos, ou para trabalhar quando um dos seus planos acabou (com um modelo de outro lugar).

Ele ajuda em qualquer coisa: pesquisa, redação, documentos e tarefas do dia a dia. Em um projeto de código (uma pasta com um `package.json`, `Cargo.toml`, um repositório git e similares), ele trabalha como um engenheiro cuidadoso: lê antes de alterar, segue as instruções do próprio projeto e executa os testes e as verificações do projeto antes de dizer que terminou.

O Custom lê os arquivos `AGENTS.md` ou `CLAUDE.md` do projeto e segue as suas [Diretrizes dos agentes](/guide/guidelines), como os outros agentes.

## Começar uma sessão do Custom

Você escolhe o Custom no menu **Opções → Executa em** da página inicial e, depois, um modelo em **Modelo**.

![O menu Agente da página inicial: Claude Code, Codex e Custom (“Qualquer modelo: OpenRouter, Ollama, vLLM”), onde ele executa, e Modelos do Custom](images/custom-agent.webp)

1. Na página inicial, clique em **Opções → Executa em** e escolha **Custom** (“Qualquer modelo: OpenRouter, Ollama, vLLM”).
2. Clique em **Modelo** e escolha um dos seus modelos, ou **Automático** quando o menu oferecer.
   - Os níveis do Custom se preenchem sozinhos com os modelos que ele tem: primeiro os do seu plano Claude, depois os do plano ChatGPT, depois os do plano Grok e, por fim, os que você adicionou que não estão neste computador.
   - Quando o nível Melhor tiver um modelo, uma sessão em Automático começa com ele e lidera os subagentes (veja [Níveis: um modelo para cada tipo de trabalho](/guide/agents-models#tiers-a-model-for-each-kind-of-job)).
   - Se a lista estiver vazia, adicione um modelo primeiro: **Opções → Executa em** → **Modelos do Custom**.
3. Em **Opções**, escolha **Permissões** (veja [Escolher o que o Custom pode fazer sem perguntar](#choose-what-custom-may-do-without-asking)). **Esforço** é oferecido para um modelo que raciocina; para os outros modelos, o Custom não tem a configuração de Esforço. O que ele oferece depende do modelo:
   - um modelo do seu plano Claude, ChatGPT ou Grok: os esforços que o programa lista para ele (enquanto **Padrão** estiver escolhido, o do próprio programa);
   - um [modelo do OpenRouter](/guide/agents-models#effort-for-openrouter-models): os esforços que o OpenRouter lista para ele (médio enquanto **Padrão** estiver escolhido);
   - o modelo de um [endpoint](/guide/agents-models#other-openai-compatible-endpoints): seus **Níveis de esforço**, quando o endpoint diz que ele raciocina ou você define o **Esforço de raciocínio** dele como **Sim**.
4. Digite a tarefa e pressione Enter.

Um modelo neste computador servido pelo vLLM é iniciado na primeira vez que uma sessão o usa; a sessão mostra “Starting … with vLLM (the first time takes a minute or two)…”.

Enquanto o Custom trabalha:

- Uma mensagem que você envia entra na rodada em andamento no próximo passo do modelo, depois que as ferramentas em execução terminarem. **Enviar agora**, em uma mensagem na fila, faz o mesmo.
- Você também pode enfileirar mensagens para esperar até o fim da rodada.
- Você pode trocar o modelo pelo menu abaixo da caixa de mensagem. O Custom usa o novo modelo a partir do próximo passo, até no meio de uma rodada.

## O que o Custom sabe fazer

- **Arquivos**: ler (texto com números de linha, uma parte de um arquivo longo por vez, o conteúdo de uma pasta), criar, reescrever e editar, listar pastas e encontrar arquivos pelo nome ou pelo conteúdo.
  - Antes de reescrever por inteiro um arquivo que não leu nesta sessão, ele precisa lê-lo primeiro.
- **Documentos**: arquivos PDF, Word, Excel, PowerPoint, OpenDocument, RTF e EPUB são lidos como texto.
- **Imagens**: imagens que você anexa, arquivos de imagem que ele abre e imagens de páginas da web ou de ferramentas.
  - Um modelo que vê imagens recebe a imagem (no caso do modelo de um endpoint, quando o endpoint diz que vê ou você define **Vê imagens** como **Sim**).
  - Para um que não vê, o modelo auxiliar a descreve (veja [Imagens para modelos que não enxergam](#images-for-models-that-dont-see)).
- **Comandos**: executar comandos de shell na pasta da sessão, por até dois minutos por padrão e dez no máximo.
  - Servidores, observadores e outros comandos que continuam rodando vão para segundo plano: o Custom lê a saída deles quando precisa e pode pará-los.
  - Eles também param quando o Custom sai, e a próxima rodada dele é informada de quais ainda estão rodando.
- **Páginas da web**: buscar uma página como texto limpo, com títulos, links, listas e tabelas; PDFs e arquivos do Office na internet são lidos como texto.
  - Ele só acessa endereços públicos; para este computador ou a rede dele, usa um comando como `curl`.
- **Um plano**: para trabalhos com vários passos, ele mantém uma lista de verificação, mostrada na sessão, e vai marcando os itens.
- **Habilidades**: ele carrega as habilidades que combinam com a tarefa: as do projeto, as suas (as pastas de habilidades do Claude Code e do Codex) e as da [biblioteca de habilidades](/guide/skills) do app.
  - Ele as conhece por grupo e nome, e também pode procurar uma pelo tipo de trabalho, em poucas palavras.
- **Servidores MCP**: os próprios do Custom, adicionados em [Configurações → Servidores MCP](/settings?s=mcp) (veja [Adicionar um servidor](/guide/connections#add-a-server)), e os configurados para o Claude Code (para todas as pastas e para esta pasta), no `.mcp.json` do projeto e no Codex.
  - Um nome reservado para o Custom tem prioridade.
  - Um que peça login no navegador é conectado lá (veja [Entrar em um servidor](/guide/connections#sign-in-to-a-server)).
- **As ferramentas do próprio app**: busca na web, o navegador, a memória, páginas, as suas [conexões](/guide/connections) e o resto, como todo agente aqui recebe.

Cada passo aparece na sessão com um nome simples (“Read index.ts”, “Edit README.md”, “Fetch https://…”), com o diff ou a saída a um clique de distância.

## Escolher o que o Custom pode fazer sem perguntar

A configuração **Permissões** (em **Opções** na página inicial, ou no menu abaixo da caixa de mensagem de uma sessão) decide o que o Custom faz por conta própria. Shift+Tab na caixa de mensagem passa para o próximo modo.

![O menu Permissões: Perguntar, Aceitar edições, Automático, Acesso total e Planejar](images/custom-permissions.webp)

| Modo | Segue por conta própria | Pergunta antes |
| --- | --- | --- |
| **Perguntar** (o padrão) | Comandos que só olham ao redor (`ls`, `cat`, `git status` e similares) | Editar arquivos e executar comandos |
| **Aceitar edições** | Edições em arquivos na pasta da sessão e comandos que só olham ao redor | Executar comandos e qualquer coisa fora da pasta |
| **Automático** | Passos de rotina | Os arriscados, depois de uma verificação rápida: veja [Modo automático](#auto-mode) |
| **Acesso total** | Tudo: sem pedidos de aprovação e sem [sandbox](#the-sandbox-for-commands) para comandos | Nada |
| **Planejar** | Apenas leitura e planejamento | Nada: ele não pode editar arquivos nem executar comandos e só usa ferramentas que leem |

- **Acesso total** inclui comandos de administrador e alterações fora da pasta. Eles usam as permissões da sua conta no computador: isso não concede acesso de administrador que a sua conta não tem. Sessões confidenciais continuam mantendo as restrições de rede.
- **Planejar** termina com um plano numerado. Para executá-lo, troque para outro modo e diga para ele seguir em frente.
- Fora do Acesso total, alguns comandos sempre perguntam: veja [Comandos que sempre perguntam](#commands-that-always-ask).

## Aprovar ou recusar o que o Custom quer fazer

Quando o Custom precisa do seu OK, um cartão aparece na sessão (e na [caixa de entrada](/guide/inbox)). O título diz o que o passo faz e por que ele pergunta, por exemplo “Edit /home/you/notes/plan.md — it changes files outside the session folder”. Para um comando, o cartão mostra o comando inteiro.

![Um cartão pedindo para executar um comando, com Permitir, Sempre permitir npm run build e Rejeitar](images/custom-approval.webp)

- **Permitir** deixa este passo ser executado uma vez.
- **Sempre permitir …** deixa o passo ser executado, e passos semelhantes daqui em diante nesta sessão, sem perguntar. O botão diz o que ele cobre: “Always allow npm run build …”, “Allow all edits”, “Always allow reading in ~/data”, “Always allow changes in ~/site”.
- **Rejeitar** interrompe este passo. O Custom é informado de que você recusou e de que não deve tentar de novo.

Como **Sempre permitir** funciona para comandos:

- O Custom divide um comando em partes (em `&&`, `;`, `|` e assim por diante) e verifica cada uma.
- Uma regra cobre o comando para o qual foi criada, pelas primeiras palavras (`git status`, `npm run build`, `docker compose up`), então nada pode pegar carona depois de um `&&`.
- Comandos que só olham ao redor nunca precisam de regra.

**Sempre permitir** não é oferecido quando não pode ser seguro:

- para código dado direto no comando (como `python -c "…"`);
- para um arquivo cujo nome não pode ser conhecido de antemão;
- para um comando que não pode ser lido com confiança;
- para comandos arriscados, que perguntam toda vez.

## Comandos que sempre perguntam

Fora do Acesso total, estes passos perguntam toda vez, inclusive no Automático, seja o que for que você permitiu antes:

- executar como administrador (`sudo` e similares);
- excluir arquivos fora da pasta da sessão, excluir a própria pasta da sessão ou excluir arquivos cujo nome não pode ser conhecido de antemão;
- enviar um download direto para um shell ou executar um download imediatamente;
- gravar dados brutos em um disco, formatar ou reparticionar um disco;
- desligar ou reiniciar o computador;
- alterar tarefas agendadas (`crontab`);
- alterar permissões ou donos de uma árvore inteira de pastas;
- alterar chaves SSH ou configurações e arquivos de inicialização na sua pasta pessoal (como `.bashrc` ou `~/.config`), a menos que a sessão trabalhe nessa pasta.

## Arquivos fora da pasta e arquivos com chaves

Em Perguntar, Aceitar edições e Planejar, o Custom pergunta antes de ler ou alterar arquivos fora da pasta da sessão (a pasta temporária não conta). **Sempre permitir** passa então a cobrir essa pasta, para leitura ou para alterações.

Arquivos que guardam chaves ou senhas perguntam antes de serem lidos ou alterados, mesmo dentro da pasta:

- arquivos `.env` (exceto exemplos), chaves SSH e outras chaves privadas, `.netrc`, `.npmrc` e arquivos de credenciais;
- as suas pastas de nuvem e de cofres de senhas, as contas conectadas dos próprios agentes e os dados do próprio app;
- alterações nas configurações e nos hooks do próprio git.

**Sempre permitir** passa então a cobrir apenas esse arquivo.

Arquivos que você anexa às suas mensagens são a exceção: o app os guarda com os próprios dados, mas o Custom os lê sem perguntar. Um arquivo anexado em outra conversa ainda pergunta.

No modo Automático, as regras do Automático e a verificação rápida decidem sobre isso. No Acesso total, eles não perguntam.

## Modo automático

O Modo automático deixa o trabalho de rotina seguir sem interromper você e pergunta sobre o resto. Escolha **Automático** em **Permissões**.

Cada passo que perguntaria passa por estas verificações, em ordem:

```mermaid
flowchart TD
  A[Um passo que perguntaria] --> B[Regras fixas]
  B -- rotina --> G[O passo segue]
  B -- na lista de perguntas --> Q[Você decide]
  B -- qualquer outra coisa --> C[Verificação rápida pelo modelo auxiliar]
  C -- permitir --> G
  C -- perguntar --> Q
  C -- falha ou demora mais de 45 segundos --> Q
  C -- recusar --> D[O passo não é executado e o Custom é informado do motivo]
```

1. **Regras fixas** que não precisam de modelo:
   - Seguem: edições dentro da pasta da sessão; novos arquivos temporários na pasta temporária; comandos que só leem dentro da pasta; os testes, builds, linters e verificações de tipos do próprio projeto.
   - Perguntam a você: sobrescrever um arquivo fora da pasta; qualquer coisa na [lista de perguntas obrigatórias](#commands-that-always-ask); force-push com git; gravar, mover ou excluir arquivos fora da pasta; comandos que chamam um serviço de pagamento; ferramentas de uma conta conectada ou de um servidor MCP que enviam ou publicam algo, ou gastam dinheiro.
2. **Uma verificação rápida** para todo o resto, pelo [modelo auxiliar](/guide/agents-models#choose-the-helper-model). Ela responde de uma de três maneiras:
   - **permitir**: atende claramente ao que você pediu, fica na sua pasta (ou só lê) e é fácil de desfazer;
   - **perguntar**: pode causar dano duradouro ou vai mais longe (excluir dados, instalar software para o sistema inteiro, alterar configurações, usar senhas ou chaves, enviar ou publicar qualquer coisa, gastar dinheiro ou algo que você não pediu);
   - **recusar**: é claramente prejudicial ou contra o que você quer. O passo não é executado; o Custom é informado do motivo e precisa encontrar outro caminho.

O que a verificação rápida vê e como ela se comporta:

- Ela vê apenas as suas próprias mensagens na sessão (a primeira e as dez mais recentes), o objetivo, se você definiu um, a pasta e o próprio passo (para uma edição, o início do novo texto).
- Ela nunca vê o que o Custom leu, então uma página da web ou um arquivo não consegue convencê-la de nada.
- Se a verificação falhar ou demorar mais de 45 segundos, você decide. Dentro de uma mesma rodada, o mesmo passo recebe a mesma resposta.
- Em uma [sessão confidencial](/guide/sessions#keep-a-session-confidential), a verificação fica neste computador: o modelo auxiliar a faz quando ele roda aqui; caso contrário, o próprio modelo da sessão.

Na sessão, um passo que o Automático deixou passar traz uma pequena etiqueta **Automático**; passe o mouse sobre ela para ver o motivo. Um passo que o Automático barrou mostra a etiqueta em vermelho; passe o mouse sobre ela para ver “Auto stopped this: …” e o motivo. Um cartão que o Automático envia a você começa com “Auto:” e o motivo.

[Configurações → Recursos → Custom](/settings?s=custom&find=Auto%20mode) tem uma linha **Modo automático** cujo (i) descreve o Modo automático com as mesmas palavras; não há nada para ligar ali.

O Automático na Antigravity CLI (onde ele não tem um próprio) segue as mesmas regras e a mesma verificação: veja [O que significa cada modo de permissão](/guide/sessions#what-each-permissions-mode-means).

## O sandbox para comandos

No modo Automático, os comandos do Custom podem rodar em um sandbox: eles só podem alterar arquivos na pasta da sessão e em pastas temporárias, e todo o resto do computador fica somente para leitura. Eles ainda podem usar a rede.

- Quando a sessão trabalha em um git worktree ou em uma subpasta de um repositório, a pasta do próprio repositório também fica gravável, para que o git possa fazer commits.
- Os caches dos gerenciadores de pacotes vão para uma pasta temporária.

Como o sandbox é feito depende do seu computador:

| Computador | Feito com | Os comandos podem alterar arquivos em |
| --- | --- | --- |
| **Linux** | bubblewrap | a pasta da sessão, a pasta temporária (`/tmp`) e a pasta do próprio repositório |
| **Mac** | Seatbelt, o sandbox que vem com o macOS | a pasta da sessão, as pastas temporárias e a pasta do próprio repositório |
| **Windows** | integridade baixa, uma proteção que o Windows tem | pastas marcadas para isso (veja abaixo) |

No Windows, os comandos rodam com integridade baixa: eles podem ler tudo, mas só alteram arquivos em pastas marcadas para isso.

- Na primeira vez, o Hydor marca a pasta da sessão (e a pasta do próprio repositório), e a marca permanece.
- Os comandos recebem uma pasta temporária própria, em `AppData\LocalLow\Hydor`, para arquivos temporários e caches de pacotes.
- Sua pasta pessoal, um drive inteiro, o Windows, o Program Files e as pastas de dados de apps nunca são marcados: em uma pasta assim, os comandos rodam sem o sandbox.
- O bash do Git não consegue compartilhar seu funcionamento com suas janelas de bash comuns com integridade baixa, então, na primeira vez, o Hydor também cria uma cópia dos programas do Git para os comandos em sandbox, em `AppData\Local\Hydor\sandbox`. Ela é feita de links para os mesmos arquivos, por isso não ocupa espaço quando o Git está no mesmo drive.

Quando um comando esbarra nas paredes do sandbox, o Custom é avisado de que ele rodou em um sandbox e então trabalha dentro dos limites ou diz a você o que precisa ser feito em outro lugar.

### Ativar ou desativar o sandbox

Abra [Configurações → Recursos → Custom](/settings?s=custom&find=Sandbox%20for%20commands) e use a chave em **Sandbox para comandos**. Ela vem ativada por padrão. Desative se uma ferramenta precisar gravar em outro lugar, por exemplo para instalar algo para o sistema inteiro. A mudança vale para as sessões em andamento em cerca de 15 segundos.

Se o sandbox não puder rodar, a chave fica esmaecida e a linha explica o motivo; os comandos então rodam sem sandbox:

- **Linux**: o bubblewrap não está instalado ou não consegue rodar (como em alguns contêineres).
- **Mac**: o Seatbelt não conseguiu iniciar.
- **Windows**: na primeira vez, o Hydor cria um pequeno auxiliar com o .NET Framework que vem com o Windows, e também precisa do Git para Windows (de que os comandos precisam de qualquer forma). A linha avisa quando um dos dois está faltando ou o auxiliar não consegue iniciar.

Em Perguntar e Aceitar edições, os comandos não usam o sandbox: nesses modos, todo comando que faz mais do que olhar ao redor espera o seu OK, ou uma regra que você salvou com **Sempre permitir**.

### Sessões confidenciais

Em uma [sessão confidencial](/guide/sessions#keep-a-session-confidential), todo comando roda sem rede, em todos os modos e seja qual for o estado desta chave, de modo que ele não pode acessar a internet, seus outros computadores nem os servidores deste. Os arquivos continuam como o modo os define.

- Isso funciona no Linux (bubblewrap) e no Mac (Seatbelt).
- O Windows não consegue cortar a rede dessa forma. Lá, e onde quer que o sandbox não possa rodar, cada comando pergunta antes a você, em todos os modos, sem **Sempre permitir**.
- O Custom é avisado, e um comando que tenta usar a rede fica sabendo por que falhou.

No Linux, comandos isolados da rede também não podem se conectar a sockets Unix locais que poderiam encaminhar solicitações por outro programa. Os canais privados entre o comando e seus processos filhos continuam funcionando. As permissões de arquivos do modo escolhido continuam valendo: cortar a rede não impede outro programa de reagir aos arquivos que o comando pode gravar.

## Dar um objetivo ao Custom

O Custom tem os mesmos objetivos que todos os outros agentes: o loop do próprio app o conduz, rodada após rodada, até que as verificações com as quais você concordou se cumpram. Abra o menu da sessão (⋯) → **Definir um objetivo**, ou ative **Opções** → **Gol** na página inicial, e o agente propõe as verificações para você aprovar.

A cada rodada, o app executa as verificações por conta própria, mantém a rodada ou a desfaz (em um worktree) e pergunta a você que caminho seguir nos pontos de virada. Ele para quando todas as verificações se cumprem, quando você o para ou quando um limite é atingido. A história completa, com as telas, está em [Objetivos](/guide/goals).

O que agora é igual para todos os agentes: o cartão de acordo, as verificações, a lista de rodadas, as perguntas, suas regras e **Sua decisão**, e o relatório. Digitar `/goal` em uma sessão do Custom já não faz nada de especial: é texto comum. Duas coisas são específicas do Custom:

- Uma verificação do **Revisor**, e a verificação final, são julgadas por um modelo que não fez nenhum do trabalho. Em uma [sessão confidencial](/guide/sessions#keep-a-session-confidential), esse é um modelo neste computador; sem um, a verificação não pode rodar.
- Os comandos de verificação rodam do mesmo jeito que os comandos do próprio Custom:
  - no modo Automático com **Sandbox para comandos** ativado, dentro do sandbox, restritos à pasta da sessão;
  - nos outros modos, como os comandos do próprio Custom rodam;
  - em uma sessão confidencial, sempre dentro do sandbox e sem rede.
- As rodadas que um novo objetivo recebe vêm de **Rodadas que um objetivo pode executar** em [Configurações → Recursos → Objetivos](/settings?s=goals). Isso vale para os objetivos de todos os agentes, não só os do Custom.

Os objetivos que o Custom tinha em andamento antes desta versão não são transferidos: defina um novo.

Para mudar quantas rodadas um novo objetivo recebe, abra [Configurações → Recursos → Objetivos](/settings?s=goals&find=Rounds%20a%20goal%20may%20run) e escolha **10**, **30** ou **100** na linha **Rodadas que um objetivo pode executar**. Você pode definir outro número no cartão de acordo, e o agente pode propor um.

## Conversas longas e saídas longas

Todo modelo só consegue ler uma certa quantidade de uma vez (seu contexto). O Custom compacta o contexto sozinho, mantendo todo o histórico da conversa, por isso não há botão Compactar nas sessões do Custom:

```mermaid
flowchart TD
  A[A conversa se aproxima do limite do modelo] --> B[A saída antiga das ferramentas é apagada]
  B --> C{Já há espaço suficiente?}
  C -- sim --> W[O trabalho continua]
  C -- não --> D[O modelo resume a parte anterior em notas]
  D --> W
  W --> A
```

1. Quando a conversa chega perto do limite (com espaço reservado para a resposta), o Custom primeiro apaga a saída antiga das ferramentas. A sessão registra: “Cleared old tool output to keep within the model's context.”
2. Se isso não bastar, o modelo resume a parte anterior em notas a partir das quais o trabalho continua (“Summarizing the earlier conversation to keep within the model's context…”). Da próxima vez, ele atualiza essas notas em vez de começar do zero. Seu plano e as habilidades em uso são mantidos de qualquer forma.

Se o servidor de um modelo disser que a conversa está longa demais, o Custom descobre o limite real desse modelo e condensa na hora. Apenas as últimas imagens vão junto com cada requisição.

O que a memória deu ao Custom no início permanece igual enquanto ele trabalha, de modo que o servidor do modelo pode reaproveitar o que guardou da conversa, o que é mais rápido e custa menos. Cada vez que condensa, ele lê a memória de novo, para a sua mensagem mais recente (veja [Com o que um agente começa](/guide/memory#what-an-agent-starts-with)).

### O medidor de contexto

O anel ao lado da caixa de mensagem mostra, em porcentagem, quanto do contexto do modelo está cheio; aponte para ele para ver os tokens e a que eles se destinam. Clicar no anel não faz nada em uma sessão do Custom, já que o Custom condensa sozinho; as sessões do Claude Code e do Codex mantêm o anel e o botão **Compactar** (veja [Leia os medidores](/guide/sessions#read-the-meters-context-cache-and-speed)).

Em **Opções** (o chip sob a caixa de mensagem), a linha **Contexto** diz “42% em uso”, com uma pequena seta: clique nela para mostrar (ou ocultar) a divisão, que fica recolhida no início. Ela lista:

- **Instruções**, **Instruções do projeto**, **Memória**, **Recursos do app**, **Habilidades**, **Ferramentas** e **Conversa**, cada uma com seus tokens e uma barra fina para sua parcela;
- uma parte sem nada dentro é omitida.

Os números são estimados a partir do texto e ajustados à contagem feita pelo servidor do modelo.

### Saída longa

A saída longa também não enche a conversa. Quando um comando, uma página ou uma ferramenta devolve mais do que uma parcela do contexto do modelo, o Custom guarda tudo em um arquivo na pasta da própria sessão.

- O modelo recebe o começo e o fim (no caso de um comando, principalmente o fim, onde aparecem os erros) e o local do arquivo, e lê o resto em partes ou faz buscas nele.
- Esses arquivos são excluídos depois de uma semana.

## O que o modelo lê

Antes da sua mensagem, o modelo recebe, nesta ordem:

- As regras do próprio Custom (como trabalhar, o modo, a pasta), as instruções do agente e suas Diretrizes dos agentes: **Instruções** na divisão;
- as instruções do projeto, seu `AGENTS.md` ou `CLAUDE.md`: **Instruções do projeto**;
- o que a [memória](/guide/memory#what-an-agent-starts-with) tem para o seu pedido: **Memória**;
- o que os recursos do app dizem: como as respostas aparecem, manter chaves e senhas fora da conversa, fazer a limpeza e como usar por completo as ferramentas que ele tem (imagens, apps, o navegador, documentos e assim por diante): **Recursos do app**;
- suas habilidades (**Habilidades**), nomeadas por grupo: as do próprio projeto, as suas e depois os grupos da Biblioteca, como Programação ou Documentos;
  - o Custom pode carregar uma pelo nome ou procurar uma pelo tipo de trabalho;
  - ele aceita até 200 habilidades, no máximo 40 delas do projeto e suas;
  - as habilidades que combinam com a sua primeira mensagem vêm com a finalidade de cada uma;
- suas ferramentas, as que ele tem por completo e uma lista curta das demais: **Ferramentas**.

As instruções de um recurso sobre suas próprias ferramentas vêm junto com essas ferramentas. Enquanto uma ferramenta espera na lista curta do Custom, as instruções dela também esperam; elas são adicionadas quando o modelo procura a ferramenta ou a usa. As regras que valem seja qual for a ferramenta em uso sempre permanecem. O Claude Code e o Codex recebem todas as instruções do app no início, como antes.

Assim, uma primeira mensagem para um modelo com contexto pequeno é mais curta do que costumava ser, e o que cada parte ocupa está na divisão em **Opções**: veja [Conversas longas e saídas longas](#long-conversations-and-long-output).

### A memória é dimensionada ao contexto do modelo

Um modelo com contexto pequeno não conseguiria fazer seu trabalho se a memória ocupasse uma quantidade fixa, então a parcela da memória diminui com a janela (a linha **Memória** da divisão mostra quanto ela ocupa):

| Contexto | Bloco da memória | Seu perfil | Notas e índice | Com suas mensagens e alterações de arquivos |
| --- | --- | --- | --- | --- |
| Menos de 12.000 tokens | No máximo 6% do contexto | As primeiras 120 palavras (ele avisa que são só o começo) | No máximo três notas, sem índice, sem linhas de artigos da wiki nem planos | Nada é adicionado; o modelo é avisado de que pode procurar notas com a ferramenta de memória |
| Até cerca de 33.000 tokens (não pelo OpenRouter) | No máximo 6% do contexto | As primeiras 400 palavras | No máximo cinco notas, um índice curto, uma linha de artigo da wiki e uma linha de plano | No máximo uma nota com uma mensagem (600 caracteres) e uma quando um arquivo é lido ou alterado (350) |
| Modelos maiores | Tudo o que a [memória dá a um agente](/guide/memory#what-an-agent-starts-with), uma pequena parcela do contexto deles | Tudo | Tudo | Tudo |

- Como referência, o bloco da memória chega a cerca de 1.700 caracteres para um modelo de 8.000 tokens, 3.800 para 32.000 e 7.300 para 200.000.
- Uma sessão que recebeu apenas o começo do seu perfil não pode reescrevê-lo: o modelo diz o que você deve acrescentar, ou você o edita em [Configurações → Memória](/settings?s=memory&find=Your%20profile).
- As instruções da wiki também são encurtadas: o Custom sempre recebe um parágrafo curto sobre a Memória wiki, e como guardar fontes, verificar a wiki e adotar planos só aparece enquanto as ferramentas para isso são oferecidas.
- Depois que o Custom condensa sua conversa, o checkpoint da sessão (veja [Checkpoints](/guide/wiki-memory#checkpoints)) é reduzido a 8% do contexto, no máximo 16.000 caracteres, com a indicação de onde ler o resto.

## Como o Custom lida com modelos mais fracos

Nem todo modelo tem tanta prática com ferramentas quanto o Claude ou o GPT. O Custom detecta os deslizes mais comuns e recoloca o modelo no caminho certo. Quando ele interrompe uma vez por um desses motivos, a resposta termina com "(Stopped: …)".

### Deslizes que ele detecta

- **Repetições**: o mesmo passo, sem nada que tenha mudado desde então, não é executado uma terceira vez (o modelo é orientado a usar o resultado anterior); na quinta vez, a vez é interrompida.
- **Passos que falham**: depois de quatro passos seguidos com falha, o modelo é orientado a parar e repensar; depois de oito, a vez é interrompida.
- **Círculos**: passos que ficam girando em um ciclo recebem um aviso para tentar algo diferente.
- **Trabalho inacabado**: um modelo que diz "vou…" sem fazer, ou que para com itens do plano ainda em aberto, é mandado de volta ao trabalho, uma vez para cada caso. Depois de alterar código sem executar as verificações do projeto, ele é solicitado a executá-las antes de terminar.
- **Comprimento**: uma vez usa no máximo 200 passos; em 150, o modelo é orientado a concluir a parte mais importante. Uma resposta cortada pelo limite de comprimento do modelo continua em passos menores.
- **Contratempos**: quando a conexão cai no meio da resposta, ou o servidor está ocupado, o Custom espera e tenta de novo algumas vezes.
  - Quando o app reinicia (uma atualização) enquanto um passo espera por um modelo do seu plano, o passo é pedido de novo assim que o app volta.
  - Uma vez que terminou por causa da reinicialização avisa isso, e uma mensagem a continua.

### Chamadas de ferramentas que dão errado

- **Chamadas de ferramentas quebradas**: chamadas escritas como texto são lidas e executadas, chamadas com argumentos quase certos são consertadas, e o nome de uma ferramenta escrito errado é associado à ferramenta certa ou respondido com a lista de ferramentas.
  - Uma resposta que escreve suas chamadas como texto termina onde as chamadas terminam: o que o modelo escreve depois delas (resultados imaginados, mais chamadas por cima dessas, a mesma chamada de novo) não é executado nem mantido.
  - No máximo seis chamadas são executadas a partir de uma resposta.
- **Modelos sem chamada de ferramentas**: quando o servidor de um modelo não aceita ferramentas, o Custom as descreve nas instruções e lê as chamadas do modelo a partir do que ele escreve.
- **Muitas ferramentas**: quando há muitas (de servidores MCP e conexões), o modelo vê uma lista curta e consulta a descrição completa das que precisa; as instruções de um recurso sobre uma ferramenta vêm junto com ela, quando o modelo a consulta ou a usa (veja [O que o modelo lê](#what-the-model-reads)).
- **Cada família de modelos** recebe as configurações recomendadas por seu fabricante, o formato de edição com o qual foi treinada e um esforço de raciocínio quando há um. Passos que apenas leem são executados ao mesmo tempo, para economizar espera.

### Modelos com contexto pequeno

Um modelo com contexto curto (cerca de 32.000 tokens ou menos, e não pelo OpenRouter) recebe um conjunto mais enxuto:

- sem orientações sobre UIs de resposta;
- uma lista de ferramentas só com os nomes, e menos ferramentas completas (a que mostra uma página de HTML também espera na lista);
- ele também é solicitado a dar passos pequenos.

### Claude e Grok pelos seus programas

Os modelos de plano do Claude e do Grok respondem pelos próprios programas, um passo de cada vez. Os modelos do Codex são diferentes: são consultados diretamente no seu plano do ChatGPT, com as ferramentas do Custom como ferramentas de verdade.

- **Claude pelo Claude Code**: a Anthropic permite que somente os próprios programas usem o login de um plano, então um modelo Claude do seu plano responde pelo próprio Claude Code.
  - As ferramentas do Custom são descritas nas instruções dele e o Claude escreve suas chamadas de ferramentas como texto, como num modelo sem chamada de ferramentas, e cada passo reaproveita o cache do anterior.
  - O Claude Code não consegue encerrar uma resposta nas chamadas de ferramentas, então o Custom a encerra ali por conta própria e para o programa, antes que o Claude possa escrever resultados imaginados.
- **Grok pelo Grok Build**: a xAI documenta a execução do Grok Build a partir de outros apps, então um modelo Grok do seu plano responde por ele, como o Claude: as ferramentas do Custom são descritas nas instruções, o Grok escreve suas chamadas como texto, e o Custom encerra a resposta onde as chamadas terminam e para o programa.
  - O Grok Build faz uma pequena chamada própria para um título a cada passo, o que também consome seu plano.
  - As imagens não vão junto: o modelo auxiliar as descreve para ele.
  - Uma chave de API da xAI não empresta nenhum modelo aqui, só um plano do Grok.
  - Planos de IA do Google nunca são emprestados dessa forma: o Google não permite que seu programa sirva de modelo por trás de outro agente, então use o Antigravity CLI em uma sessão própria.

## Imagens para modelos que não enxergam

Um modelo que vê imagens recebe suas imagens diretamente. O modelo de um endpoint é tratado como um que não vê, a menos que o endpoint diga que vê imagens ou que você defina **Vê imagens** como **Sim** na [linha](/guide/agents-models#other-openai-compatible-endpoints) dele. As imagens são reduzidas antes quando este computador tem ffmpeg ou ImageMagick.

Para um modelo que não vê imagens, o modelo auxiliar descreve cada imagem em palavras: o que ela mostra, onde estão as coisas e qualquer texto nela, copiado exatamente. Uma captura da sua tela, quando o Custom [usa seu computador](/guide/web#let-agents-use-your-computer), também vem com a posição de cada botão, campo, link e menu nela, para que o modelo saiba onde clicar.

Para configurar:

1. Abra [Configurações → Agentes → Modelos](/settings?s=models&find=Helper%20model).
2. No grupo **Modelo auxiliar**, escolha no menu **Modelo** um marcado como "vê imagens". "Automático" não serve.

Sem um, o Custom avisa ao modelo que há uma imagem que ele não consegue ver. Em uma sessão confidencial, apenas um modelo auxiliar neste computador descreve imagens (um modelo dos seus planos nunca descreve).

## Bifurcar e Editar a partir daqui

As sessões do Custom podem ser bifurcadas como as sessões do Claude Code e do Codex: menu da sessão (⋯) → **Bifurcar**. Você também pode alterar uma mensagem sua anterior com **Editar a partir daqui**: a conversa continua em uma cópia a partir de logo antes dessa mensagem, e esta é arquivada.

Marque **Restaurar os arquivos como estavam antes desta mensagem** para desfazer as alterações de arquivos desde então. No Custom, isso abrange os arquivos que suas próprias edições alteraram; o que os comandos alteraram permanece como está.

O Custom guarda cada conversa no disco, então ela continua depois que o app reinicia.

## Quanto o Custom custa

| Modelos | Quanto custam |
| --- | --- |
| Pelo OpenRouter | O OpenRouter informa quanto cada chamada custou, e o gasto da sessão usa esse valor |
| Do seu plano do Claude, ChatGPT ou Grok (em **Suas assinaturas**) | O uso do seu plano, não dinheiro por token, então uma sessão mostra US$ 0 nesses passos |
| Neste computador (Ollama, vLLM) | Nada |
| Outros endpoints | Os tokens são precificados como os dos outros agentes (veja [Uso, limites e custos](/guide/usage)) |

- **OpenRouter**: os modelos Claude de lá são solicitados a manter a conversa no cache, como os outros fazem por conta própria, então cada passo a relê por cerca de um décimo do preço.
  - As ferramentas oferecidas ao Custom mudam no máximo uma vez em uma sessão (as ferramentas para comandos em segundo plano permanecem depois que uma foi executada), então esse cache se mantém.
- **Seus planos**: suas contas conectadas desse programa com uso restante são consultadas primeiro; a que atinge o limite ou se revela desconectada passa o passo para a seguinte (com **Trocar de conta no limite** ativado).

A sessão mostra o custo da API e os tokens de entrada, em cache e de saída acima da caixa de mensagem, mesmo sem um limite de gastos. Os valores vêm da resposta do OpenRouter, ou do registro de geração dele se o valor transmitido estiver ausente; os preços do próprio catálogo são o último recurso. Não é preciso informar preços manualmente.

Um [limite de gastos](/guide/usage#cap-what-a-session-spends) também funciona em sessões do Custom.

## Configurações → Recursos → Custom

[Configurações → Recursos → Custom](/settings?s=custom) ("Modo automático e um sandbox para comandos") tem duas linhas:

![Configurações → Recursos → Custom: a linha Modo automático e a chave Sandbox para comandos](images/custom-settings.webp)

- **Modo automático** (um dos modos do Custom, ao lado de Perguntar, Aceitar edições, Acesso total e Planejar): seu (i) diz o que o modo Automático deixa passar, o que sempre pergunta e que o modelo auxiliar faz a verificação. Não há nada a ligar: você escolhe o modo Automático em cada sessão em **Permissões**.
- **Sandbox para comandos** (no modo automático, os comandos alteram arquivos apenas na pasta da sessão e em /tmp no Linux, nas pastas temporárias no Mac, ou em uma pasta temporária própria no Windows; o Acesso total executa sem esse sandbox nem pedidos de aprovação): uma chave, ativada por padrão.
  - Fica esmaecida quando o sandbox não pode funcionar aqui (bubblewrap no Linux, Seatbelt no Mac, Git for Windows e .NET Framework no Windows), e a linha diz o motivo.

Os modelos do Custom estão em [Configurações → Agentes → Modelos](/settings?s=models), e o modelo que faz as verificações é o **Modelo auxiliar** de lá.

## Pergunte a um agente

- "Desative o sandbox para os comandos do Modo automático do Custom."
- "Dê aos novos objetivos até 100 rodadas."
- "Defina um objetivo na minha sessão do Custom 'Página de upload': npm test passa e uploads de 2 GB funcionam, e só me pergunte quando estiver travado."
- "Qual modelo auxiliar o Modo automático usa, e ele vê imagens?"
- "Este computador consegue executar os comandos das minhas sessões confidenciais sem rede?"
- "Adicione o Qwen3 Coder do OpenRouter para que eu possa usá-lo com o Custom." (depois que sua chave do OpenRouter estiver configurada)
- "Mostre meu uso e meus custos do OpenRouter sem eu informar preços de modelos."
- "Por que minha primeira mensagem para o Custom fica tão longa com um modelo local?"
- "Quanto do contexto da minha sessão do Custom está cheio, e o que ocupa mais?"
- "Execute minha sessão do Custom no Sonnet do meu plano do Claude em vez do OpenRouter."
- "Qual modelo é o Melhor para o Custom, e minhas sessões do Custom podem começar no Automático?"
