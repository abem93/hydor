# Plugins

Um plugin traz aos agentes o que eles precisam para um tipo de trabalho, tudo de uma vez: habilidades, ferramentas, algumas linhas de instruções, arquivos próprios e o que for preciso instalar. Todo agente que o app inicia recebe os plugins que você ativar: Claude Code, Codex, Custom e os demais.

Este tópico explica os plugins que vêm com o app, como adicionar outros a partir de um link, de um arquivo ou de uma pasta, como criar e compartilhar os seus, e os plugins próprios do Claude Code e do Codex.

![Configurações → Plugins: seus plugins e os que vêm com o app](images/plugins.webp)

## O que é um plugin

Um plugin é uma pasta que pode conter:

- **Habilidades**: métodos escritos que os agentes carregam quando uma tarefa pede. Elas entram na [biblioteca de habilidades](/guide/skills) enquanto o plugin estiver ativado.
- **Ferramentas**: servidores de ferramentas (servidores MCP) que dão novas capacidades aos agentes, como ler texto em imagens ou consultar um banco de dados. Um servidor roda neste computador ou é um serviço em um endereço.
- **Instruções**: algumas linhas acrescentadas às instruções próprias de cada agente enquanto o plugin estiver ativado.
- **Arquivos próprios**: dados, modelos, imagens ou scripts que suas habilidades e ferramentas usam.
- **O que ele precisa**: outros plugins, pacotes Python ou Node, programas neste computador, arquivos para baixar e chaves do seu cofre.

Os plugins usam o formato aberto Agent Plugins, que outras ferramentas (VS Code, Cursor, Codex, OpenHands…) também leem. Plugins feitos para o Claude Code também podem ser adicionados aqui: suas habilidades e ferramentas chegam a todos os agentes.

## Abrir a página Plugins

Acesse **Configurações → Agentes → Plugins** ([abrir](/settings?s=plugins)). No celular, abra as Configurações e toque em **Plugins**, em Agentes.

![O menu Adicionar na página Plugins: Criar um plugin, Criar com um agente, De um link, De um arquivo .zip e De uma pasta](images/plugins-add.webp)

No alto, há três abas:

- **Todos os agentes**: os plugins deste app, para todos os agentes.
- **Claude Code** e **Codex**: os plugins próprios de cada agente (veja [Plugins próprios do Claude Code e do Codex](#claude-codes-and-codexs-own-plugins)).

Em **Todos os agentes**:

- Uma caixa de busca e o botão **Adicionar** ao lado do título da seção, com **Criar um plugin**, **Criar com um agente**, **De um link**, **De um arquivo .zip** e **De uma pasta**.
- Enquanto um plugin está sendo adicionado ou configurado, os passos dele, conforme acontecem.
- **Seus plugins**: os que você adicionou, cada um com seu interruptor e um menu **⋯** (**Detalhes** e, para um plugin que você criou ou usa a partir de uma pasta, **Alterar**).
  - O (i) ao lado do título diz que eles funcionam com todos os agentes.
  - Um plugin que você criou mostra **Seus**; um que você adicionou de um link, de um arquivo ou da pasta de outra pessoa mostra **Adicionados por você**.
- **Vêm com o app**: os plugins integrados que ainda não foram adicionados, cada um com **Adicionar**.

Cada plugin mostra o nome e a versão, para que serve, o que ele traz (“1 habilidade · 1 servidor de ferramentas”) e qualquer coisa que impeça seu funcionamento completo: a configuração falhou, falta um programa de que ele precisa, uma chave não foi salva. Clique no nome de um plugin (ou em **⋯ → Detalhes**) para abri-lo.

Você também encontra plugins pela caixa de busca (Ctrl+K, ⌘K no Mac): eles aparecem em **Plugins**.

## Adicionar um plugin que vem com o app

1. Em **Vêm com o app**, clique em **Adicionar** na linha dele, ou abra o plugin e clique em **Adicionar**.
2. Os passos aparecem no alto da página: primeiro a adição, depois a configuração (pacotes e downloads). Ele fica ativado assim que estiver pronto.

Um plugin que precisa de outros plugins os traz junto: eles são adicionados primeiro, e a página do plugin diz quais antes de você adicionar.

## Os plugins que vêm com o app

| Plugin | O que faz | O que ele precisa ou configura |
| --- | --- | --- |
| **Áudio e vídeo** | Converte, corta, junta, comprime e inspeciona áudio e vídeo, extrai o som, nivela o volume de um podcast, encurta pausas longas, corta uma gravação a partir de uma lista das partes a manter, faz clipes verticais, GIFs e miniaturas, adiciona legendas e baixa mídia que você tem o direito de baixar. | ffmpeg neste computador (a página dele diz como obter). Instala o yt-dlp em um ambiente próprio. |
| **Ebooks** | Lê os detalhes, o sumário e o texto de um EPUB, cria um EPUB válido com capa e sumário a partir de um manuscrito em Markdown ou HTML, e verifica ou repara um antes de ele ir para o Kindle, o Apple Books ou o Kobo. | Instala os pacotes Python de que precisa em um ambiente próprio. Com o EPUBCheck neste computador, também executa a verificação usada pelas lojas e, com o pandoc, aceita também arquivos do Word. |
| **Game development** | Verifica, testa e compila projetos de jogos locais. Exporta folhas de sprites com o Aseprite e mapas com o Tiled. | Python 3.9 ou posterior. Para executar ferramentas nativas, você precisa de Linux ou macOS e do comando da ferramenta que vai usar. |
| **Documentação de bibliotecas** | Documentação atual e exemplos de código de bibliotecas e frameworks de programação, do serviço do Context7, para que os agentes escrevam código para a versão que você usa. | Nada é instalado; as perguntas vão para o Context7. |
| **Gravações de reuniões** | Transforma a gravação de uma reunião, chamada ou entrevista em anotações: um resumo, decisões, itens de ação com responsáveis e datas, perguntas em aberto e um e-mail de acompanhamento, cada um com o momento em que foi dito. | Traz junto o **Fala em texto**. |
| **Python para dados** | Um Python próprio com pandas, NumPy, SciPy, Matplotlib, openpyxl e PyArrow, para analisar tabelas e fazer gráficos sem instalar nada no seu próprio Python. | Um ambiente Python próprio. |
| **Fala em texto** | Transforma gravações, notas de voz e vídeos em texto e legendas neste computador, com o Whisper, em cerca de 100 idiomas. | Traz junto o **Áudio e vídeo**; seus modelos são baixados uma vez, na primeira vez que cada um é usado. Veja abaixo sobre a placa de vídeo. |
| **Bancos de dados SQLite** | Ferramentas para olhar dentro de bancos de dados SQLite, consultá-los com segurança, alterá-los de uma só vez e levar dados de e para arquivos CSV. | Apenas o Python 3. |
| **Texto de imagens** | Lê o texto em imagens, fotos de documentos, capturas de tela, recibos e PDFs escaneados, neste computador. | Veja abaixo sobre a placa de vídeo. |

O plugin **Game development** vem ativado por padrão. Suas habilidades ficam disponíveis automaticamente para os agentes. Ao iniciar o agente, o Hydor carrega as ferramentas MCP do plugin se você pediu ao agente para criar um jogo ou se o Hydor identificou o projeto atual como um projeto de jogo. Se você desativar ou remover o plugin em **Plugins**, o Hydor mantém sua escolha. Conectar um editor ou um serviço pago é uma etapa separada e opcional.

**Fala em texto** e **Texto de imagens** usam a placa de vídeo quando há uma e, caso contrário, a CPU:

- **Fala em texto**: com uma placa de vídeo NVIDIA, a configuração adiciona as bibliotecas CUDA da NVIDIA (cerca de 1,3 GB). Um Mac transcreve na CPU: este Whisper não tem suporte à GPU da Apple.
- **Texto de imagens**: com uma placa NVIDIA, a configuração adiciona a versão para GPU do ONNX Runtime com as bibliotecas CUDA da NVIDIA (cerca de 2 GB), ou usa a placa de um Mac por meio do Core ML.
- Ambos também rodam na CPU quando a placa falha, e dizem o motivo.

## Abrir um plugin

Clique em um plugin. A janela dele mostra:

![A janela de um plugin: de onde vem, para que serve, o que ele dá aos agentes e o que ele precisa](images/plugins-window.webp)

- de onde ele vem (**Vem com o app**, um link, um arquivo, **Feito aqui** ou uma pasta), o autor, a licença e o site;
- o interruptor, depois de adicionado: **Ativado para todos os agentes** ou **Desativada**;
- para que serve;
- **O que ele dá aos agentes**: suas habilidades (com quando cada uma é usada), seus servidores de ferramentas (o que cada um executa, ou onde está) e suas instruções; e quais agentes o recebem;
- **O que ele precisa**, cada item com um visto ou um X: outros plugins, pacotes Python e Node, arquivos para baixar, programas neste computador (com como obter um que falta) e chaves (com **Adicionar** para uma ainda não salva);
- seus próprios arquivos, problemas na pasta dele, se houver, e **Sobre ele**: a descrição do próprio plugin;
- para um plugin que você adicionou, a pasta dele e a pasta de dados.

Um plugin que você adicionou tem um menu **⋯** na parte de baixo:

- **Alterar**, para plugins que você criou ou usa a partir de uma pasta.
- **Obter a versão mais recente**, para um que veio de um link.
- **Configurar de novo**.
- **Empacotar em .zip**.
- **Mostrar a pasta dele**, **Mostrar no Finder**, **Mostrar no Explorador de Arquivos** ou **Mostrar na pasta** (no app de computador; veja [Trabalhar com arquivos e pastas](/guide/files-git#work-with-files-and-folders)).
- **Remover**.

## O que um plugin precisa e a configuração dele

Quando um plugin precisa de pacotes ou downloads, adicioná-lo os configura em uma pasta de dados própria, nunca para o computador inteiro:

- **Pacotes Python** vão para um ambiente Python próprio (criado com o uv quando este computador o tem; caso contrário, com as ferramentas do próprio Python). Em um computador com GPU NVIDIA, um plugin pode adicionar os pacotes de que precisa para rodar nela, como as bibliotecas CUDA da NVIDIA; se a instalação deles falhar, ele funciona na CPU.
- **Pacotes Node** vão para uma pasta própria, instalados sem executar seus scripts de instalação.
- **Arquivos** são baixados para a pasta de dados dele e conferidos com a impressão digital, quando o plugin informa uma.

Os agentes são informados de onde estão o Python, os pacotes e os arquivos dele, e seus servidores de ferramentas os encontram primeiro. As ferramentas de um plugin só chegam aos agentes depois de a configuração terminar.

```mermaid
flowchart TD
  A[Você adiciona o plugin] --> B[Os plugins de que ele precisa são adicionados primeiro]
  B --> C[Seus pacotes e downloads são configurados na pasta de dados própria]
  C -- funcionou --> D[Ativado: suas habilidades e ferramentas chegam aos agentes]
  C -- falhou --> E[A linha avisa e a janela tem Tentar de novo]
  E --> C
  D -- o app ou o plugin muda o que ele precisa --> F[Configurar de novo]
  F --> C
```

Se a configuração falhar, a linha do plugin avisa. A janela dele mostra o motivo, com **Tentar de novo**, e **Mostrar o que foi impresso** exibe a saída completa.

Quando o que um plugin precisa muda (uma atualização do app ou do plugin), ele é configurado de novo: os integrados sozinhos, os outros quando você clica em **Configurar de novo**.

Os programas de que ele precisa (como o ffmpeg) não são instalados para você: um programa ausente aparece com a indicação de como obtê-lo. Uma chave de que ele precisa vem do seu cofre, pelo nome: adicione-a em [Apps → Apps conectados → Chaves](/apps/connected?tab=keys). Os servidores de ferramentas dele recebem a chave; os agentes nunca a veem.

## Ativar ou desativar um plugin

Use o interruptor na linha dele ou na janela dele. Desativado, os agentes deixam de receber suas habilidades, ferramentas e instruções a partir da próxima sessão; ele continua adicionado, com a configuração, para ser ativado de novo.

- Desativar um plugin de que outros precisam desativa esses também: o app pergunta antes e diz quais são.
- Ativar um plugin ativa os plugins de que ele precisa.

## Adicionar um plugin de um link, de um arquivo ou de uma pasta

Plugins de outro lugar entram pelo menu **Adicionar**. Você vê o que um plugin dá e precisa antes de qualquer coisa ser instalada.

![A caixa de diálogo Adicionar um plugin na aba De um link, com um repositório digitado e o campo para um branch ou uma pasta](images/plugins-link.webp)

1. Clique em **Adicionar** e depois em **De um link**, **De um arquivo .zip** ou **De uma pasta**.
2. Informe:
   - **De um link**: um repositório Git com um plugin, como owner/repo (para o GitHub) ou o endereço dele, ou um link para a pasta do plugin no GitHub. **Um branch ou uma pasta dentro do repositório…** aceita um branch ou uma tag, e uma pasta.
   - **De um arquivo .zip**: um plugin empacotado em um .zip, aqui ou em outro lugar. Escolha o arquivo ou solte-o na caixa.
   - **De uma pasta**: uma pasta neste computador. O plugin é usado onde está: as mudanças feitas na pasta dele chegam às novas sessões, o que serve para um plugin que você está criando.
3. Clique em **Dar uma olhada**. Você vê o que o plugin dá aos agentes e o que ele precisa, quais plugins integrados ele traz junto e quais, entre os que ele precisa, o app não tem (nesse caso ele não pode ser adicionado até você adicioná-los).
4. Clique em **Adicionar** (ou **Substituir**, quando já existe aqui um plugin com o nome dele; os dados dele permanecem).

Os passos aparecem enquanto ele é configurado. Um plugin com o nome de um integrado não pode ser adicionado: renomeie-o no plugin.json dele.

## Criar um plugin seu

Um plugin seu é criado no app, em algumas abas, sem arquivos para escrever à mão.

![O editor de um plugin feito aqui, na aba Habilidades: uma habilidade e os botões Escrever uma habilidade e Copiar uma das suas](images/plugins-make.webp)

1. Clique em **Adicionar** e depois em **Criar um plugin**.
2. Dê a ele um **Nome** e para que serve, e clique em **Criar**. Ele é adicionado, ativado, e o editor dele abre.
3. Preencha as abas e clique em **Salvar**:
   - **Sobre**: o nome que as pessoas veem, a versão (aumente-a quando compartilhar uma nova), para que serve, o grupo e a imagem.
   - **Habilidades**: **Escrever uma habilidade** (nome, grupo, quando usar e instruções), ou **Copiar uma das suas** a partir das suas habilidades. Clique em uma habilidade para alterá-la.
   - **Ferramentas**: **Adicionar um servidor de ferramentas**, seja **Um programa daqui** ou **Um endereço**.
     - **Um programa daqui**: o programa a iniciar, seus argumentos um por linha e o ambiente dele em linhas NOME=valor.
     - **Um endereço**: o endereço de um servidor MCP e cabeçalhos.
     - Use `${PLUGIN_ROOT}` para a pasta do plugin e `${PLUGIN_DATA}` para a pasta de dados dele: os argumentos de um servidor viram `${PLUGIN_ROOT}/files/server.py`, por exemplo.
   - **Precisa de**: pacotes Python, pacotes Node, programas, chaves, outros plugins e arquivos para baixar, um por linha.
   - **Arquivos**: **Adicionar arquivos** coloca arquivos nele (até 50 MB cada, 200 MB no total); a lixeira remove um. Os arquivos são adicionados e removidos na hora, sem **Salvar**.
   - **Instruções**: algumas linhas que todo agente recebe enquanto o plugin estiver ativado.

Ao salvar, tudo é verificado antes: uma habilidade precisa dizer quando usá-la, o programa de um servidor de ferramentas é um só programa (não uma linha de shell), e assim por diante; o app diz o que corrigir. Quando os pacotes mudaram, ele é configurado de novo.

Os plugins que você cria ficam na pasta de dados do app (plugins/mine). Para alterar um mais tarde, abra-o e escolha **Alterar** no menu **⋯** dele.

**Criar com um agente** abre uma nova sessão com o início de um pedido (“Me ajude a criar um plugin para o Hydor que…”): diga o que ele deve fazer, e o agente o escreve, o verifica e o adiciona a partir da pasta dele, com o seu sim.

## Compartilhar um plugin

- **Como arquivo**: abra o plugin e clique em **⋯ → Empacotar em .zip** (ou em **Empacotar em .zip** no editor dele). Qualquer pessoa o adiciona com **Adicionar → De um arquivo .zip**. A configuração dele não vai no pacote: ela é refeita onde o plugin for adicionado.
- **Como link**: coloque a pasta dele em um repositório Git (no GitHub, por exemplo). Qualquer pessoa o adiciona com **Adicionar → De um link** e recebe suas novas versões com **Obter a versão mais recente**.
- **Para suas outras máquinas**: os plugins que você escolher são mantidos iguais em outra máquina de [Configurações → Máquinas](/settings?s=machines). Se cada um está ativado e a configuração dele ficam em cada máquina (veja [Mantenha habilidades, plugins e conexões sincronizados](/guide/devices#keep-skills-plugins-and-connections-in-step)).

Outras ferramentas que leem o formato Agent Plugins também podem usar as habilidades e os servidores de ferramentas dele. As partes que só este app lê (o que ele precisa, as instruções) ficam guardadas na parte `com.naget.agent` do plugin, que as outras ferramentas ignoram.

## Atualizar ou remover um plugin

| Plugin vindo de | Como é atualizado |
| --- | --- |
| O app | Os plugins incluídos no app são atualizados junto com ele. |
| Um link | **⋯ → Obter a versão mais recente** baixa o plugin de novo e refaz a configuração se o que ele precisa mudou. |
| Um arquivo .zip | Adicione o arquivo mais novo; ele substitui o antigo. |
| Uma pasta | As mudanças na pasta chegam sozinhas às novas sessões. |

Para remover um: **⋯ → Remover** e confirme.

- Os plugins que dependem dele também são removidos (o app mostra os nomes antes).
- Os pacotes e downloads dele são excluídos.
- Um plugin que você criou aqui é excluído junto com a pasta dele: empacote-o em um .zip antes para guardar uma cópia.
- Um plugin usado a partir de uma pasta sua continua na pasta dele.

## Quais agentes recebem um plugin

Toda sessão que o app começa recebe os plugins que estão ativados, configurados e cujos plugins necessários também estão ativados:

- suas **habilidades**, pela biblioteca de habilidades, como as outras (veja [Quais agentes recebem quais habilidades](/guide/skills#which-agents-get-which-skills)). Uma habilidade com um nome que a biblioteca já tem fica de fora: a janela do plugin diz qual habilidade os agentes recebem no lugar;
- seus **servidores de ferramentas**, como servidores MCP, iniciados na pasta do plugin com os pacotes dele;
- suas **instruções**, com uma linha dizendo onde estão os pacotes e arquivos dele.

Um plugin pode ser só para alguns agentes; a janela dele informa quais. As sessões que já estão em execução recebem as mudanças de um plugin a partir da próxima vez que começarem.

Um [app](/guide/apps#what-an-app-needs-on-this-computer) pode precisar de um plugin: ele só funciona enquanto esse plugin estiver ativado, seus agentes recebem as habilidades e ferramentas do plugin, e seus passos podem chamar as ferramentas do plugin.

## Os plugins próprios do Claude Code e do Codex

O Claude Code e o Codex têm plugins próprios, vindos dos marketplaces deles, que só eles usam. Cada um tem uma aba na página Plugins:

- **Claude Code**:
  - **Instalado**: cada plugin com seu interruptor e **Desinstalar**.
  - **Procurar**: pesquise nos marketplaces, com os mais instalados primeiro, e use **Instalar**.
  - **Marketplaces**: adicione um por owner/repo, por um endereço Git ou por uma pasta; remova um.
- **Codex**:
  - **Adicionado ao Codex**: cada plugin com **Remover**.
  - **Encontrar mais**: pesquise nos marketplaces do Codex e use **Adicionar**.
  - **Marketplaces**: adicione, **Atualizar** ou remova um.

As habilidades deles aparecem na página Habilidades, junto das habilidades próprias do agente. Para usar um plugin do Claude Code com todos os agentes, adicione-o aos plugins deste app com **Adicionar → De um link**.

## Plugins e segurança

Os servidores de ferramentas de um plugin executam programas neste computador como você, e todo agente recebe as instruções dele. Adicione apenas plugins de pessoas em quem você confia.

Veja o que um plugin oferece e precisa antes de adicioná-lo: o app mostra isso antes de instalar qualquer coisa. Os plugins que vêm com o app são feitos e verificados junto com ele.

Chaves nunca ficam em um plugin: o plugin informa os nomes das chaves de que precisa, e os servidores dele as recebem do seu Cofre enquanto executam.

## Pergunte a um agente

- “Use o Game development para executar a cena principal do meu projeto Godot e me diga se ela inicia.”
- "Quais plugins eu tenho e o que cada um oferece aos agentes?"
- "Adicione o plugin Speech to text e transcreva ~/Recordings/standup.m4a."
- "Desative o plugin Library docs."
- "Crie um plugin com as três habilidades de redação da nossa equipe e empacote em um .zip."
- "Adicione o plugin que está em github.com/acme/agent-tools/tree/main/plugins/invoices."
- "Por que o plugin Text from pictures diz que a configuração dele falhou?"
