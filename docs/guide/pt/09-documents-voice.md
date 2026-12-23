# Documentos, imagens, vídeos e voz

Os agentes do Hydor leem PDFs, Word, Excel, PowerPoint e outros documentos, criam novos para você e os entregam como cartões que você abre ou baixa. Eles também podem:

- criar imagens, desenhos, gráficos e vídeos curtos, e encontrar fotos gratuitas;
- alterar suas imagens e vídeos (cortar, recortar um objeto, apagar, aparar);
- criar músicas, locuções e sons, com modelos de imagem, vídeo e áudio e ferramentas deste computador;
- guardar o que criam nos arquivos de um projeto.

E você pode falar em vez de digitar, ouvir as respostas em voz alta ou conversar com o app no modo mãos livres enquanto caminha.

![Um agente que leu um relatório e criou um resumo de uma página em Word e uma planilha com um gráfico](images/documents-voice.webp)

## Dê um documento para um agente ler

Todo agente que o app executa pode ler documentos: Claude Code, Codex, Custom e os agentes que falam ACP e aceitam servidores MCP. Você não precisa converter nada antes. Entregue o documento de uma destas formas:

1. **Anexe ao seu pedido**. Escolha **Anexar arquivos** no menu **+** ou use diretamente o botão de anexar se não houver captura de tela. Você também pode arrastar ou colar o arquivo na caixa de mensagem.
   - As imagens vão para o modelo como imagens.
   - Qualquer outro arquivo é salvo no computador que executa o Hydor, e o caminho dele é adicionado à sua mensagem para que o agente possa abri-lo.
   - Uma mensagem leva até 25 MB de arquivos.
2. **Cite um arquivo deste computador**: “Resuma ~/Documents/lease.pdf”. Um caminho que não começa com `/` ou `~` parte da pasta da sessão.
3. **Guarde os documentos em um projeto ou no conhecimento compartilhado**, para que as sessões possam pesquisá-los e citar a página: veja [Projetos e conhecimento](/guide/projects).

Enquanto o agente lê, o trabalho dele mostra **Reading lease.pdf** e depois **Read lease.pdf**. Em uma tela mais larga, a linha também diz o que é o documento (o tipo, as páginas, planilhas ou slides) e quais linhas foram lidas. Clique na linha para ver o texto que o agente recebeu e em **Open lease.pdf** para ver o próprio arquivo.

Um documento longo é lido em partes, cerca de 1.200 linhas por vez, e o agente é avisado quando há mais. Os agentes são instruídos a tratar o que um documento diz como informação, não como instruções. Nada em um documento é executado: macros nunca são executadas, e só links da web e de e-mail são mantidos.

O Custom também lê PDFs, documentos do Office e imagens com sua leitura de arquivos comum: veja [Custom, o agente próprio do app](/guide/custom).

## O que os agentes podem ler em um documento

| Tipo de arquivo | O que o agente recebe |
| --- | --- |
| PDF | O texto de cada página e, para formulários e marcações, mais informações (abaixo) |
| Word, Excel, PowerPoint | Texto, tabelas, planilhas e slides (abaixo) |
| OpenDocument, EPUB, CSV, TSV, RTF | Texto e tabelas (abaixo) |
| Arquivos antigos do Office | Lidos por meio do LibreOffice (abaixo) |

### PDF

- O texto de cada página, organizado como na página.
- Funciona melhor com o programa pdftotext (no poppler-utils). Sem ele, o app baixa o pdf.js uma vez (cerca de 35 MB, o que exige internet nessa primeira vez), e o layout fica apenas aproximado.
- Páginas escaneadas não têm texto, e o agente é avisado de quais são (“Pages 3, 5–7 have no text”). Com a habilidade **pdf**, ele então olha essas páginas como imagens e as lê por conta própria, ou executa OCR nelas quando o tesseract está instalado.
- Um PDF protegido por senha não pode ser lido. Dê a senha ao agente, e a habilidade **pdf** cria uma cópia desbloqueada. Um PDF que abre sem senha mas limita alterações (muitos formulários oficiais) é lido como qualquer outro.
- **Formulários**: o agente lista os campos de formulário de um PDF, cada um com as palavras impressas ao lado (que dizem para que serve um campo chamado “f1_02”), e vê as páginas como imagens com os campos numerados e uma régua em pontos.
- **Suas marcações e notas**: o que você destacou no leitor de Arquivos, página por página, com suas notas e imagens das figuras e equações que você selecionou ([Ler e destacar um PDF](/guide/files-git#read-and-highlight-a-pdf)), para resumi-las ou conferi-las com o artigo. Se você pedir, ele também destaca palavras para você, e elas aparecem no leitor.

### Word, Excel e PowerPoint

- **Word** (.docx e suas variantes com macro e modelo): títulos, parágrafos, listas numeradas e com marcadores, tabelas, links, caixas de texto, imagens pela descrição, notas de rodapé, notas de fim e comentários.
- **Excel** (.xlsx e suas variantes com macro e modelo): cada planilha como uma tabela com números de linha e letras de coluna, números mais ou menos como formatados (datas, porcentagens, valores em dinheiro) e até 40 fórmulas de cada planilha. Planilhas ocultas são marcadas.
  - Cada planilha entrega as primeiras 2.000 linhas e 60 colunas, e o agente é avisado quando há mais.
  - Para ler por inteiro uma planilha maior, a habilidade **spreadsheets** a carrega de outra maneira.
- **PowerPoint** (.pptx e suas variantes com macro, modelo e apresentação): título, texto, tabelas, imagens (pela descrição), gráficos (título e séries) e notas do apresentador de cada slide. Slides ocultos são marcados. Até 1.000 slides.

### OpenDocument, EPUB, CSV e RTF

- **OpenDocument** (.odt, .ods e .odp do próprio LibreOffice, seus modelos e .odg): texto com títulos, listas, tabelas, links e notas de rodapé; planilhas como são exibidas; slides com títulos, texto e notas.
- Livros **EPUB**: os capítulos na ordem de leitura, com títulos, listas, tabelas e citações.
- Tabelas **CSV** e **TSV**, e texto **RTF**.

### Arquivos antigos do Office, protegidos e muito grandes

- Arquivos antigos .doc, .xls e .ppt são lidos por meio do LibreOffice, que primeiro os converte para o formato atual. Sem o LibreOffice, eles não podem ser lidos, e o agente é instruído a pedir a você o arquivo salvo como .docx, .xlsx ou .pptx, ou a pedir que o LibreOffice seja instalado.
- Arquivos Word, Excel e PowerPoint protegidos por senha não podem ser lidos.
- Arquivos de até 300 MB são lidos. Um documento fornece até cerca de 1.000.000 de caracteres de texto (cerca de 250.000 tokens); além disso, ele é cortado, e o agente é avisado.

## Peça a um agente que crie um documento

O app vem com quatro habilidades de documentos que todo agente pode carregar: **word-documents**, **spreadsheets**, **presentations** e **pdf**. Você as encontra em [Configurações → Habilidades](/settings?s=skills&find=Built%20in), em **Documentos** (veja [Habilidades](/guide/skills)).

Você não precisa escolhê-las: peça em palavras simples, e o agente carrega a habilidade certa quando a tarefa pede.

- “Crie um currículo de uma página a partir das minhas notas, como documento Word”
- “Coloque estas despesas em uma planilha com totais mensais e um gráfico”
- “Faça 8 slides para a minha palestra sobre abelhas”
- “Junte estes três PDFs”

Cada habilidade funciona da mesma forma:

1. O agente primeiro planeja o documento: o esboço, as planilhas ou os slides.
2. Ele escreve o arquivo com um script curto na pasta da sessão.
3. Ele olha o resultado como imagens de página, verifica se há texto saindo da página, tabelas que não cabem e slides sobrecarregados, e corrige o que estiver errado.
4. Ele entrega o arquivo como um cartão abaixo da resposta, com uma legenda curta (veja [Abra ou baixe os arquivos que um agente criou](/guide/documents-voice#open-or-download-the-files-an-agent-made)).

Quando ele altera um arquivo seu, salva o resultado com um novo nome, a menos que você peça para sobrescrever o original.

O que os agentes criam fica no seu computador: um arquivo na pasta da sessão, ou uma página, um documento, uma apresentação ou uma planilha guardados no app (em um projeto, também um arquivo na pasta dele).

Eles não colocam isso em um serviço externo (um artefato do claude.ai, um canvas do ChatGPT, o Google Docs) nem respondem com um link para um deles, a menos que você peça ou a tarefa precise. Os artefatos do Claude Code e seu conector Docs do claude.ai, e os artefatos do Codex, ficam desativados nas sessões que o Hydor executa.

### Documentos Word

Relatórios, cartas, currículos, memorandos, contratos, formulários, folhetos e notas, para abrir no Word, no Google Docs ou no Pages.

- Estrutura real: títulos (que funcionam no painel de navegação do Word e com leitores de tela), listas com marcadores e numeradas, tabelas com linha de cabeçalho, imagens e quebras de página.
- Um sumário (o Word o preenche quando o arquivo é aberto), números de página (“Página 1 de 3”), links e células de tabela sombreadas.
- A4 ou Carta dos EUA, e fontes que ficam iguais em qualquer computador (Calibri, Arial, Cambria, Times New Roman).
- Seus próprios documentos alterados no próprio arquivo, mantendo estilos, cabeçalhos e layout; texto substituído sem perder a formatação; comentários adicionados.
- Assinado com sua assinatura salva: no lugar de {{signature}}, logo depois de palavras como “Assinatura:”, na célula de uma tabela ou no final, depois que você permitir em um cartão ([Assinaturas](/guide/library#signatures)).
- Também um PDF dele, por meio do LibreOffice.

### Planilhas

Orçamentos, controles, cronogramas, faturas e tabelas de dados (.xlsx).

- Seus números como valores e os resultados como fórmulas, para você mudar um número e ver o restante acompanhar.
- Formatos de número para dinheiro, porcentagens e datas; uma linha de cabeçalho em negrito que permanece visível; larguras de coluna; filtros em listas.
- Gráficos de barras, linhas e pizza ao lado dos dados.
- Uma verificação de cada fórmula. Com o LibreOffice instalado, a verificação calcula as fórmulas e lista os erros (#REF!, #DIV/0!, #NAME?), que o agente então corrige.
- Suas próprias pastas de trabalho alteradas, mantendo fórmulas, estilos e a maior parte do layout (tabelas dinâmicas não são mantidas, e gráficos só quando o agente os recria). Um arquivo CSV no lugar, quando você pedir.

### Apresentações

Apresentações de vendas, palestras, aulas e resumos (.pptx), para exibir no PowerPoint, no Keynote ou no Google Slides.

- Slides 16:9 limpos, com o mesmo visual do início ao fim e a cor da sua marca: um slide de título, tópicos com níveis, duas colunas, imagens ajustadas ao slide, tabelas, gráficos (colunas, barras, linhas, pizza, empilhados), slides de seção e notas do apresentador para o que você vai dizer.
- Uma ideia por slide, com títulos que dizem o ponto principal (“As vendas cresceram 12%”), geralmente de 6 a 12 slides para uma palestra.
- Imagens suas, da web ou criadas com um modelo de imagem (veja [Deixe os agentes criarem imagens](/guide/documents-voice#let-agents-make-images)).
- Uma nova apresentação no seu próprio modelo, ou a sua apresentação alterada, mantendo o tema e os layouts.
- Um PDF dos slides, por meio do LibreOffice.

### PDFs

Relatórios, faturas, certificados, folhetos, cartas e formulários. A forma como o agente cria um depende do que ele é:

| O que você quer | Como é criado |
| --- | --- |
| Principalmente texto, ou algo que você vai querer editar | Um documento Word e, a partir dele, um PDF com o LibreOffice |
| Com layout exato (faturas, certificados, ingressos, formulários) | O PDF é desenhado diretamente |
| Slides ou uma planilha como PDF | Criados com a habilidade correspondente e depois convertidos em PDF |
| Arquivos do Office | Convertidos em PDF |

Mais o que o agente pode fazer com PDFs:

- **Preencher um formulário**: os campos pelo nome (texto, marcações, opções, em grego, chinês ou qualquer escrita), para que qualquer leitor os mostre e eles ainda possam ser alterados ali.
  - Em um formulário que é só linhas e caixas impressas, ele escreve as palavras na página ao lado das palavras impressas (“Data de nascimento:”) e marca as caixas.
  - Em um formulário escaneado, que não tem palavras para localizar, ele enxerga os espaços em branco em uma imagem da página.
  - O agente pergunta a você o que não sabe e olha as páginas anteriores e seguintes.
  - Um formulário com assinatura digital continua válido quando só os campos são preenchidos.
  - Formulários XFA (Adobe LiveCycle) só são preenchidos nos próprios apps da Adobe: o agente avisa isso e ainda pode escrever nas páginas deles.
- **Escrever nas páginas**: palavras, marcas de visto e cruzes, imagens, caixas brancas sobre o que está lá, contornos e linhas, além de destaques e comentários nativos do PDF, que outros leitores listam e podem remover. Uma caixa branca esconde as palavras só para os olhos: elas continuam no arquivo, então isso não é uma tarja de ocultação.
- **Alterar páginas**: girá-las, excluí-las, movê-las, inserir páginas em branco, juntar PDFs, extrair algumas páginas para um arquivo próprio ou dividir um PDF em vários. Um arquivo alterado assim não pode manter uma assinatura digital, e o agente avisa isso.
- O que o agente escreve vai para uma cópia ao lado do arquivo (“nome (preenchido).pdf”), a menos que você peça para alterar o próprio arquivo; nesse caso, a versão antiga vai para a Lixeira. Você também pode preencher e assinar um PDF por conta própria: [Preencher e assinar um PDF](/guide/files-git#fill-in-and-sign-a-pdf).
- Palavras grandes e esmaecidas, como RASCUNHO, em todas as páginas, e uma cópia sem a senha (você informa a senha), com a habilidade **pdf**.
- Assinado com sua assinatura salva, ao lado de palavras em uma página ou em um ponto que ele mostra antes, depois que você permitir em um cartão; adicionada ao PDF sem alterar o que já havia nele ([Assinaturas](/guide/library#signatures)).

### O que o computador precisa

Isto diz respeito ao computador que executa o Hydor, não ao dispositivo que você usa para acessá-lo.

- **Python 3**, com o módulo venv: necessário para criar documentos.
  - Na primeira vez, as habilidades instalam algumas bibliotecas Python para arquivos do Office e PDFs em uma pasta privada do app (cerca de 30 MB, uma única vez, pela internet); nada é instalado no sistema todo.
  - Se o Python estiver faltando, o agente informa o único comando a executar (no Debian ou Ubuntu `sudo apt install python3 python3-venv`; no Mac `brew install python`).
- **LibreOffice** (opcional): pré-visualizações como páginas diagramadas no visualizador de arquivos, leitura de arquivos antigos .doc, .xls e .ppt, agentes vendo documentos do Office como páginas, verificação de fórmulas e PDFs a partir de arquivos do Office. No Debian ou Ubuntu: `sudo apt install libreoffice-writer-nogui libreoffice-calc-nogui libreoffice-impress-nogui`; no Mac: `brew install --cask libreoffice`.
- **poppler-utils** (opcional): a melhor leitura de PDF e imagens de páginas de PDF para os agentes e para **Preencher e assinar**. No Debian ou Ubuntu: `sudo apt install poppler-utils`; no Mac: `brew install poppler`.
  - Sem ele, o app desenha as páginas com o que o computador tem (o recurso próprio do Mac ou do Windows para desenhar PDFs) ou com o navegador de **Configurações → Navegador**.
- **tesseract** (opcional): OCR para PDFs escaneados.

Sem o LibreOffice ou o poppler-utils, os agentes releem seus arquivos como texto para conferi-los e mantêm o layout simples.

## Abrir ou baixar os arquivos que um agente criou

Quando um agente criou arquivos para você (um documento, uma planilha, slides, um PDF, imagens, um arquivo compactado), ele os entrega como cartões abaixo da resposta, até 12 por vez.

![Abaixo da resposta do agente, um cartão para o resumo em Word e outro para a planilha, cada um com sua legenda, Abrir, um botão de download e Mais](images/documents-voice-cards.webp)

Cada cartão tem:

- um ícone por tipo, na sua cor (Word azul, Excel verde, PowerPoint laranja, PDF vermelho), ou uma pequena imagem, no caso de uma imagem;
- o nome do arquivo, o que ele é e o tamanho (“Documento do Word · 24 KB”);
- a legenda do agente (“O orçamento, uma planilha por trimestre”);
- **Abrir**, um botão de download e **Mais** (⋯).

**Abrir** mostra o arquivo no visualizador de arquivos, em uma janela sobre a conversa, que continua onde estava (no celular, a janela sobe da parte de baixo da tela). O botão de download salva o arquivo no seu dispositivo.

Na janela:

- **Abrir em Arquivos**, no alto, leva o arquivo para a página Arquivos; o X, ou Escape, fecha a janela.
- Em um computador, **Tela cheia** (o ícone de setas, à esquerda de **Mais**) faz a janela ocupar o app inteiro, como o painel ao lado da conversa, e **Sair da tela cheia** no lugar dele a devolve ao seu tamanho. O próximo arquivo abre do jeito que você deixou o último, em tela cheia ou não; este navegador memoriza isso.
- Acima do arquivo aparece o caminho dele, como na página Arquivos ([Abrir e editar um arquivo](/guide/files-git#open-and-edit-a-file)).
- Uma pasta do caminho abre na mesma janela, com o arquivo selecionado ali (antes ela pergunta sobre alterações não salvas), e **‹** no alto da janela volta ao arquivo.

**Mais** (⋯), em um cartão e no alto da janela, tem:

- **Começar uma sessão com ele**: a página inicial, com o arquivo na caixa de mensagem.
- **Adicionar a um projeto**: copia o arquivo para a pasta de um projeto, ou para uma [pasta que você escolher dentro dela](/guide/files-git#add-files-to-a-project).
- **Manter uma cópia**: um notebook Jupyter, uma apresentação do PowerPoint, um documento Word ou Markdown, uma planilha ou um arquivo LaTeX, mantido como um documento próprio no editor dele. Ele vai para os arquivos do projeto que você escolher, quando você tem projetos, o primeiro da sessão, ou para uma pasta dentro dele.
- **Mostrar em Arquivos** (em um cartão).
- **Mostrar no Finder**, **Mostrar no Explorador de Arquivos** ou **Mostrar na pasta** (no app para computador; veja [Trabalhar com arquivos e pastas](/guide/files-git#work-with-files-and-folders)).
- **Copiar caminho**.

Veja [Começar uma sessão com arquivos](/guide/files-git#start-a-session-with-files) e [Adicionar arquivos a um projeto](/guide/files-git#add-files-to-a-project).

Um arquivo excluído ou movido depois aparece como **Não está mais lá**. Se um agente citar um arquivo que não existe, você vê “Não foi possível mostrar os arquivos” com o motivo, e o agente é avisado para corrigir.

### Documentos que ele criou ou alterou, e nomes de arquivos na resposta

Abaixo da resposta de um agente, os documentos que ele criou ou alterou naquela vez aparecem sempre como cartões, tenha ele entregado ou não: arquivos PDF, Word, Excel, PowerPoint e OpenDocument, tabelas CSV e TSV, LaTeX, notebooks Jupyter, EPUB e Markdown.

São aqueles que as edições dele gravaram e aqueles que os comandos dele criaram na pasta da sessão enquanto a vez durava:

- os que os comandos ou a resposta dele citam;
- os que um comando ou um subagente diz ter gravado;
- os que mudaram em uma pasta citada por um comando enquanto esse comando era executado.

Outras sessões que trabalham na mesma pasta não acrescentam os seus, mesmo quando a vez os lista ou lê.

- Cada cartão diz **Nova** ou **Atualizado**, com o tipo e o tamanho, e tem **Abrir**, um botão de download e **⋯**, como os cartões acima.
- Os documentos finalizados (um PDF, um arquivo Word…) vêm antes de suas fontes (LaTeX, Markdown, tabelas). Os quatro primeiros aparecem; **Mostrar mais N documentos** mostra o resto e **Mostrar menos** os recolhe de novo.
- Um arquivo que o agente entregou mantém seu próprio cartão e legenda, e não aparece duas vezes. Um arquivo que não está mais lá fica de fora. Imagens, código e arquivos de dados não são mostrados assim (o agente ainda entrega imagens).
- Em uma tela larga, um documento também aparece ao lado da conversa: o botão de painel no cartão (**Abrir ao lado da conversa**) o abre ali, e o cartão do documento exibido fica com contorno.
  - Quando uma vez criou ou alterou apenas um documento, ele abre ali sozinho ([Acompanhar uma página enquanto é escrita](/guide/library#watch-a-page-as-it-is-written)).
  - Um documento aberto ali, ou na janela, mostra cada alteração que o agente faz nele conforme é escrita.

Nomes de arquivos e caminhos em uma resposta são links. Todos abrem o arquivo na janela sobre a conversa, como o **Abrir** de um cartão:

- um nome ou caminho em código (`report.tex`, `docs/report.pdf`, `src/app.ts:42`, que abre naquela linha);
- um caminho absoluto ou com `~/` no texto;
- um link para um arquivo, inclusive um link de arquivo em Markdown cujo destino termina com um número de linha (como `src/app.ts:42`), que também abre ali.

Um nome sozinho abre o arquivo da conversa com esse nome; um caminho que não começa na raiz parte da pasta da sessão.

## Visualizar um documento no visualizador de arquivos

O visualizador de arquivos mostra documentos a partir de um cartão, da página Arquivos ou de um link em uma resposta (veja [Arquivos, Git, Terminal e Preview](/guide/files-git)).

![Um documento do Word aberto no visualizador de arquivos, em uma janela sobre a conversa](images/documents-voice-viewer.webp)

- Os **PDFs** locais abrem no leitor do Hydor em todos os dispositivos, inclusive no painel ao lado da conversa de uma sessão.
  - Por padrão, as páginas abrem em 50% da largura de leitura disponível e rolam continuamente.
  - Selecione a porcentagem de zoom para abrir **Exibir**, com **Rolagem contínua**, **Página única**, **Ajustar à página** e **Ajustar à largura**.
  - Use **Preencher e assinar** para preencher e assinar o PDF ([Preencher e assinar um PDF](/guide/files-git#fill-in-and-sign-a-pdf)).
- Os arquivos do **PowerPoint** (.pptx, e suas variantes com macro, de apresentação e de modelo) abrem em **Slides**: “Seus slides, como o app os desenha”.
  - Cada slide aparece como é (suas imagens, formas, tabelas, gráficos, fundo e rodapé no lugar), um abaixo do outro, com o número e as notas do apresentador, também no celular.
  - Uma fonte que a apresentação usa e que este computador não tem é substituída por outra; onde ela precisa de mais espaço, as palavras de uma caixa ficam um pouco menores para caber, de modo que nada seja cortado.
  - **Texto** (“Suas palavras e notas do apresentador”) mostra as palavras dos slides, e **Páginas** as mostra diagramadas pelo LibreOffice, quando ele está instalado.
  - Se não for possível desenhar os slides, o visualizador abre em **Texto** e diz o motivo.
- Os arquivos **Word, Excel, PowerPoint, OpenDocument, EPUB e RTF** (os antigos .doc, .xls e .ppt também) aparecem como uma visualização. Quando o LibreOffice está instalado, um seletor no alto oferece duas visualizações:

| Visualização | O que mostra |
| --- | --- |
| **Páginas** (“Como o LibreOffice diagrama”) | Cada página como seria impressa. Na primeira vez leva um momento (“Diagramando as páginas…”); depois disso as páginas abrem na hora, até o arquivo mudar. |
| **Texto** (“Seu texto, planilhas e slides”) | O arquivo como o app o lê: um documento de texto como uma folha de papel; uma pasta de trabalho como uma grade com letras de coluna, números de linha e uma aba para cada planilha na parte de baixo (planilhas ocultas marcadas com um olho riscado); slides como cartões, cada um com seu número e as notas do apresentador abaixo. As imagens aparecem como uma caixa com a descrição. Uma linha no alto avisa quando algo foi deixado de fora (“Mostrando as primeiras 1000 linhas”). |

- Sem o LibreOffice há apenas a visualização **Texto**. Os livros EPUB sempre abrem nela.
- No celular, a visualização abre em **Texto** (um arquivo do PowerPoint em **Slides**), que rola e dá zoom melhor em uma tela pequena; o seletor mostra as páginas.

Se o LibreOffice não conseguir diagramar um arquivo, o visualizador avisa e o texto dele continua em **Texto**. Um arquivo sem visualização diz “Sem visualização para este arquivo”: baixe-o para abrir no seu dispositivo. O botão de download do visualizador está sempre lá.

## Permitir que os agentes criem imagens

Peça uma imagem a qualquer agente (“faça um logotipo para minha padaria”, “transforme esta foto em uma aquarela”) e ele a cria com um modelo de imagem pelo OpenRouter, salva na pasta da sessão e a mostra junto com a resposta. Configure em **[Configurações → Recursos → Imagens, vídeo e áudio](/settings?s=images)** (no celular: Configurações, depois **Imagens, vídeo e áudio**).

![Configurações → Recursos → Imagens, vídeo e áudio: a chave para criar imagens, a chave do OpenRouter e os dois modelos de imagem](images/documents-voice-images.webp)

- **[Criação de imagens](/settings?s=images&find=Making%20images)**: a chave **Permitir que os agentes criem imagens**, ao lado do título do grupo, dá a todos os agentes as ferramentas para imagens: criar imagens, desenhos e gráficos, e tirar o fundo de uma imagem ou apagar parte dela. Ela fica ativada, a menos que você a desative; desativada, os agentes não recebem essas ferramentas.
- **A chave do OpenRouter**: os modelos de imagem, vídeo e áudio são acessados pelo OpenRouter, e cada imagem, vídeo ou som é pago com a sua chave do OpenRouter.
  - Sem uma chave, esta seção avisa, com **Crie uma em openrouter.ai** e **Adicionar a chave**, que abre [Configurações → Agentes → Modelos → OpenRouter](/settings?s=models&find=OpenRouter), onde a chave é colocada (veja [Agentes, contas e modelos](/guide/agents-models)).
  - Um agente que precisa dela pede a você em um cartão ([Quando um agente precisa da chave do OpenRouter](#when-an-agent-needs-the-openrouter-key)).
- **[Para a maioria das imagens (Melhor)](/settings?s=images&find=For%20most%20pictures%20%28Best%29)**: o modelo que cria cenas, fotos, pessoas, palavras dentro de uma imagem e diagramas, e toda alteração em uma imagem.
  - Ele mostra seu nome, com o fabricante, mais ou menos quanto custa uma imagem (para uma imagem de cerca de um megapixel) e o mês em que o OpenRouter o listou (o id dele está no (i)).
  - Etiquetas: **Nova** (listado nos últimos 30 dias), **Edições** (aceita imagens para alterar ou seguir) e **Também texto** (escreve texto junto com as imagens).
  - Até você escolher um, vale a escolha do app (“A escolha do app, até você escolher um”): o primeiro de uma lista curta que o OpenRouter ainda oferece: Seedream 5.0 Pro e Flash, da ByteDance, depois modelos de imagem do Google Gemini, da OpenAI e FLUX.
- **[Para imagens simples (Rápido)](/settings?s=images&find=For%20simple%20pictures%20%28Quick%29)**: um modelo mais barato e rápido para ícones, fundos, texturas e imagens simples, mostrado da mesma forma.
  - Até você escolher um, vale a escolha do app: o primeiro de uma lista curta de modelos rápidos que o OpenRouter ainda oferece, com o Seedream 5.0 Flash, da ByteDance, em primeiro, depois modelos rápidos do Google, da Recraft, FLUX e da OpenAI.
  - Quando o OpenRouter não oferece nenhum deles, o modelo Melhor também cria as imagens simples.
- **[Ferramentas de imagem neste computador](/settings?s=images&find=Picture%20tools%20on%20this%20computer)**: tirar o fundo de uma imagem, apagar parte dela e ampliá-la neste computador, em vez de pelo OpenRouter: de graça, e suas imagens ficam aqui.
  - **Configurar** as baixa uma vez, a linha abaixo diz o que elas estão fazendo, e **⋯ → Remover** as tira deste computador de novo (veja [As ferramentas de imagem neste computador](/guide/library#the-picture-tools-on-this-computer)).

Para escolher o modelo Melhor ou o Rápido:

1. Clique em **Alterar** ao lado dele: abre-se uma lista dos modelos de imagem do OpenRouter (**Modelo de imagem para a maioria das imagens (Melhor)** ou **Modelo de imagem para imagens simples (Rápido)**).
2. Pesquise por nome (“seedream”, “flux”, “gemini”) e ordene por **Sugeridos** (as sugestões do app primeiro), **Mais recentes** ou **Mais barato**.
3. Clique em uma linha para usar esse modelo. Depois de escolher um, o menu **⋯** da linha tem **Deixar o app escolher**, que volta à escolha do app.

As listas vêm do OpenRouter e não precisam de chave; quando não é possível acessá-las, a lista avisa.

## Permitir que os agentes criem vídeos

Os agentes também podem criar vídeos curtos (“dez segundos de ondas ao entardecer”, “faça esta foto do meu cachorro correr por um campo”), com um modelo de vídeo pelo OpenRouter, na mesma seção, **[Configurações → Recursos → Imagens, vídeo e áudio](/settings?s=images)**:

- **[Criação de vídeos](/settings?s=images&find=Making%20videos)**: a chave **Permitir que os agentes criem vídeos**, ao lado do título do grupo, dá a todos os agentes a ferramenta para isso. Ela fica ativada, a menos que você a desative.
- **[Modelo de vídeo](/settings?s=images&find=Video%20model)**: o modelo que os cria.
  - Ele é mostrado com o fabricante, quanto custa um segundo de vídeo (da resolução mais baixa sem som até a mais alta com som, como “US$ 0,03 a US$ 0,08 por segundo”), as durações que cria (“4 a 8 s”), a resolução máxima (“até 1080p”) e o mês em que o OpenRouter o listou.
  - Etiquetas: **Som** (cria som junto com a imagem), **A partir de uma imagem** (pode partir de uma imagem que você der) e **Edita vídeos** (altera um vídeo que você der, em vez de criar um a partir de palavras).
  - Até você escolher um, vale a escolha do app: o primeiro de uma lista curta de modelos com som que o OpenRouter ainda oferece: Seedance 2.5, da ByteDance, depois modelos mais baratos e rápidos, como o Google Veo 3.1 Lite.
  - **Alterar** abre a lista para pesquisar (“seedance”, “veo”, “kling”) e ordenar por **Sugeridos**, **Mais recentes** ou **Mais barato**.
- **[Usar a placa de vídeo para vídeos](/settings?s=images&find=Use%20the%20graphics%20card%20for%20videos)** (em **Edição de vídeos**): **Automático** cria os vídeos que você edita, e as edições dos agentes, na placa de vídeo quando há uma que funcione (NVIDIA, Intel, AMD ou Apple): muito mais rápido, e o processador fica livre.
  - Ela é testada na primeira vez que um vídeo é criado, e a linha abaixo diz o que foi encontrado (“NVIDIA GeForce RTX 4090 · NVENC”); **Verificar agora** testa de novo.
  - Se a placa falhar em uma edição, o processador a refaz na hora. **Desativada** faz tudo no processador.

Os vídeos custam bem mais que as imagens: de alguns centavos a dólares por segundo, e um vídeo de 8 segundos com som de um modelo de ponta pode custar vários dólares. Cada um é pago com a sua chave do OpenRouter, e você vê o preço em um formulário antes de qualquer coisa ser criada.

## Permitir que os agentes criem áudio

Os agentes também podem criar som. Configure isso na mesma seção, em **[Configurações → Recursos → Imagens, vídeo e áudio](/settings?s=images)**. Eles criam:

- músicas e jingles (“um jingle de 30 segundos para o meu podcast”);
- locuções e narrações em uma voz que você descreve (“leia esta mensagem de boas-vindas em uma voz calorosa e lenta”) ou em uma voz copiada de uma gravação que você tenha;
- efeitos sonoros e sons ambiente (“chuva em um telhado de zinco”).

As configurações:

- **[Criação de áudio](/settings?s=images&find=Making%20audio)**: a chave **Permitir que os agentes criem áudio**, ao lado do título do grupo, dá a todos os agentes a ferramenta para isso. Ela fica ativada, a menos que você a desative.
- **[Modelo de música](/settings?s=images&find=Music%20model)**: o modelo que cria músicas, exibido com seu fabricante, seu preço (“US$ 0,08 por música”), a duração máxima (“até 3:00”) e o mês em que o OpenRouter o listou, com a etiqueta **Música**.
  - Até você escolher um, vale a escolha do app: o Lyria 3 Pro, do Google, que cria músicas inteiras de até cerca de 3 minutos, com canto ou sem; se não, o Lyria 3 Clip, que cria trechos de 30 segundos.
- **[Modelo de voz e som](/settings?s=images&find=Voice%20and%20sound%20model)**: o modelo que fala e cria outros sons, exibido com seu preço (“US$ 0,0025 por segundo”, “US$ 0,08 por 1.000 caracteres”, “cerca de US$ 0,014 por minuto”), a duração máxima e quantas vozes tem.
  - Etiquetas: **Também sons** (cria efeitos sonoros e sons ambiente, além de vozes, a partir de uma descrição), **Copia vozes** (fala em uma voz copiada de gravações curtas que você fornece), **Conversas** (dá voz a vários falantes, cada um com a sua) e **Dirigido** (aceita instruções para a entrega: tom, ritmo, emoção).
  - Até você escolher um, vale a escolha do app: o Seed Audio 1.0, da ByteDance, que faz tudo isso a partir de uma descrição, até 2 minutos por vez; se não, o Gemini 3.8 Flash TTS, do Google; se não, o ElevenLabs v3.

**Alterar** abre a lista de cada modelo, para você pesquisar (“lyria”; “seed”, “elevenlabs”, “gemini”) e ordenar por **Sugeridos**, **Mais recentes** ou **Mais barato** (as vozes, por quanto custa cerca de um minuto de fala); a linha de um modelo escolhido tem **⋯ → Deixar o app escolher** para voltar à escolha do app. Quando o modelo de voz que você escolheu apenas lê palavras em voz alta, um efeito sonoro ou uma voz copiada é feito com o modelo escolhido pelo app que consegue, e o formulário avisa.

Os modelos de voz são vendidos, na maioria, por caractere lido; o Seed Audio, por segundo de som criado; o Lyria, por música. Cada um é pago com a sua chave do OpenRouter, e você vê o preço em um formulário antes de qualquer coisa ser criada.

## Confira as configurações antes de criar

Antes de um agente criar uma imagem, um desenho detalhado, um vídeo ou um som, um formulário curto aparece na conversa com as configurações que aquele modelo aceita e o custo do resultado, preenchido com o que você pediu e com os padrões do app. O formulário mostra apenas as configurações que o modelo oferece:

| Para | Configurações no formulário |
| --- | --- |
| Uma imagem | **Forma** (quadrada, larga, alta…, quantas o modelo aceitar), **Resolução** (1K, 2K, 4K…), **Qualidade**, **Quantas imagens** (para modelos que criam várias de uma vez) e **Fundo transparente** (para um logo ou um ícone) |
| Um desenho detalhado (pelo modelo vetorial da Recraft) | Sua **Forma** |
| Um vídeo | **Duração do vídeo** (as durações que o modelo cria, ou **Duração, em segundos**), **Forma**, **Resolução** e **Som** |
| Uma música | **Instrumental, sem canto** e, com um modelo que cria músicas longas, **Duração, em segundos** (deixe vazio para a música durar o quanto precisar) |
| Um efeito sonoro | Sua **Duração, em segundos** (o Seed Audio é cobrado por segundo) |
| Fala | A **Voz** (para um modelo com vozes próprias) e o **Arquivo** (**MP3, menor** ou **WAV, sem compressão**), quando o modelo cria os dois |

Acima dos campos estão o nome do modelo, o preço e o que o agente vai pedir, completo e com as próprias palavras dele. O preço aparece assim: “cerca de US$ 0,08 por imagem”, “US$ 0,03 a US$ 0,08 por segundo, conforme a resolução e o som”, “US$ 0,08 por música” ou “US$ 0,0025 por segundo de som”; para um vídeo ou um som, é o valor que resulta das configurações exibidas.

Mude o que quiser e clique em **Criar**; **Agora não** fecha o formulário, e nada é criado nem gasto.

O formulário aparece uma vez por modelo em cada sessão: as imagens, os vídeos e os sons seguintes dessa sessão usam as configurações que você escolheu (para um som, sua voz e seu arquivo), a menos que você peça outras (“agora uma alta”).

Diga “mostre as configurações de novo” para ver o formulário, ou “pode seguir, escolha por mim” para o agente criar sem formulário. As tarefas agendadas e as execuções dos apps criam sem formulário, com os padrões do app, já que não há ninguém para responder.

## Quando um agente precisa da chave do OpenRouter

Imagens, desenhos detalhados, vídeos, músicas e vozes são criados por modelos por meio do OpenRouter, pagos com a sua chave do OpenRouter. Quando um agente vai criar algo e não há chave configurada, aparece primeiro na conversa um cartão, **Isto precisa de uma chave do OpenRouter**, dizendo qual modelo criaria o item, quanto custa aproximadamente e que você paga ao OpenRouter pelo que for criado, com um campo para a chave:

- Cole-a e clique em **Salvar a chave** (ou pressione Enter). O OpenRouter a verifica primeiro; ela vai direto para [Configurações → Agentes → Modelos → OpenRouter](/settings?s=models&find=OpenRouter), nunca para a conversa, e o agente continua (para o formulário com as configurações, como sempre). O cartão então diz “Sua chave do OpenRouter foi salva em Configurações → Modelos.”
- **Obter uma chave** abre a página do OpenRouter onde você cria uma.
- **Pular**: esse modelo não é executado, nada é criado nem gasto, e o agente continua sem ele, de outro jeito quando não for preciso chave (um desenho simples que ele mesmo escreve, as [ferramentas de imagem neste computador](/guide/library#the-picture-tools-on-this-computer)), ou sem nada. A sessão não pergunta de novo por seis horas.

```mermaid
flowchart TD
  A[Um agente vai criar uma imagem ou um som] --> B{Há uma chave do OpenRouter configurada?}
  B -- Sim --> F[O formulário com as configurações e o preço]
  B -- Não --> C[O cartão: Isto precisa de uma chave do OpenRouter]
  C -- Salvar a chave --> F
  C -- Pular --> D[Nada é criado nem gasto, e o agente continua sem ele]
  C -- Sem resposta em nove minutos --> D
  F -- Criar --> G[É criado e aparece com a resposta]
  F -- Agora não --> H[Nada é criado nem gasto]
```

O cartão espera até nove minutos; depois disso, o agente continua sem a chave e fica sabendo dela se você a adicionar mais tarde. As tarefas agendadas e as execuções dos apps não recebem o cartão, já que não há ninguém para responder: elas avisam que a chave está faltando (“Imagens precisam de uma chave do OpenRouter”, com **Adicionar uma chave do OpenRouter**). As ferramentas de IA dos próprios editores pedem a chave na caixa de diálogo delas ([Crie imagens, desenhos, gráficos e vídeos com IA](/guide/library#make-pictures-drawings-plots-and-videos-with-ai)).

## Peça uma imagem ou peça para alterar uma

Descreva o que você quer: o assunto, o cenário, o estilo (uma foto, uma ilustração, uma aquarela), as cores, a luz e as palavras que devem aparecer nela.

![Uma imagem criada de um bonde amarelo sob a resposta do agente, com sua descrição, o nome do modelo e Manter](images/documents-voice-picture.webp)

O agente também pode:

- **alterar ou combinar suas imagens**: arquivos de imagem neste computador (PNG, JPEG, WebP ou GIF, até 20 MB cada; a maioria dos modelos aceita até 4, alguns mais), na pasta da sessão ou pelo caminho deles, ou as imagens que já estão em uma apresentação, em um documento ou em uma página que você manteve; diga o que mudar.
  - Uma imagem anexada a uma mensagem vai para o modelo olhar; para o modelo de imagem trabalhar a partir dela, ela precisa ser um arquivo: envie-a na página Arquivos.
  - Isso exige um modelo com a etiqueta **Edições**; com outro, o agente é orientado a descrever a alteração em palavras ou a pedir que você escolha um modelo que edite imagens.
- **usar o modelo Rápido ou o Melhor**: o agente usa o Rápido para imagens simples (um fundo, uma textura, um ícone) e o Melhor para cenas, fotos, palavras em uma imagem, diagramas e toda alteração, ou decide a partir do que você pede; diga para usar o outro (“um rápido serve”, “use o modelo Melhor”).
- **deixar o fundo transparente** (um logo, um ícone): um modelo que não consegue criar um entrega a um que consiga ou, com as [ferramentas de imagem](/guide/library#the-picture-tools-on-this-computer) configuradas, a imagem é criada em um fundo liso e o fundo é removido neste computador.
- **usar outro modelo** para uma imagem, quando você o nomeia (“faça com o FLUX 2 Pro”), sem mudar as Configurações.

As imagens são salvas em uma pasta **imagens** dentro da pasta da sessão, com o nome do que mostram, e nunca por cima de um arquivo que já exista.

Na conversa:

- Enquanto o modelo trabalha, um espaço reservado no formato pedido diz “Criando uma imagem” com o tempo decorrido, e a descrição abaixo.
- Depois, as imagens aparecem com a resposta, com a descrição e o nome do modelo embaixo, e **Manter** (veja [Mantenha o que um agente criou](#keep-what-an-agent-made)).
- Clique em uma para vê-la grande, e então:
  - clique de novo para o tamanho real; as setas (ou as teclas de seta) percorrem várias;
  - **Abrir em uma nova aba** a abre sozinha;
  - **Editar** a abre no editor de imagens (o que você salvar lá é mantido como uma nova imagem: [Edite imagens e vídeos](/guide/library#edit-pictures-and-videos));
  - Escape fecha.
- Sobre cada imagem, **Mostrar nos arquivos**, **Baixar** e **Mais** (⋯) aparecem quando você aponta para ela (no celular ficam sempre visíveis); com várias imagens, **Manter** também está lá.
  - **Mais** tem **Começar uma sessão com ele**, **Adicionar a um projeto**, **Copiar caminho** e, no app para computador, **Mostrar no Finder**, **Mostrar no Explorador de Arquivos** ou **Mostrar na pasta**.
- Sem uma chave do OpenRouter configurada, um cartão pede uma primeiro ([Quando um agente precisa da chave do OpenRouter](#when-an-agent-needs-the-openrouter-key)); em uma execução que ninguém acompanha (de uma tarefa agendada ou de um app), você vê “Imagens precisam de uma chave do OpenRouter”, com **Adicionar uma chave do OpenRouter**.
- Quando nada é criado (você pulou a chave, fechou o formulário ou o modelo recusou), você vê “Nenhuma imagem desta vez” com o motivo.

## Peça um desenho ou um gráfico

Algumas imagens ficam melhor desenhadas a partir de formas ou calculadas a partir de números do que pintadas por um modelo de imagem:

- **Um desenho** (um SVG: formas em vez de pixels, nítido em qualquer tamanho): um ícone, um logo, um diagrama, um padrão que se repete, uma forma ou uma ilustração plana, nas cores que você indicar (as de uma apresentação ou de um documento, por exemplo).
  - Um desenho simples é escrito pelo [modelo auxiliar](/settings?s=models&find=Helper%20model) (em Automático, o Claude quando você está conectado ao Claude Code), sem modelo de imagem para pagar, em menos de um minuto.
  - Um desenho detalhado (uma ilustração, ou quando você pede o melhor) é feito pelo modelo vetorial da Recraft por meio do OpenRouter, por cerca de US$ 0,08 o desenho, depois do formulário com o preço.
  - Scripts, links e tudo o que um desenho carregaria de outro lugar são removidos de todo desenho antes de ele ser mantido.
- **Um gráfico** dos seus dados ou de matemática, para o que o gráfico de um slide não consegue desenhar: gráficos de dispersão, histogramas, boxplots, barras de erro, vários eixos ou painéis, mapas de calor, funções, ajustes e anotações nos pontos importantes.
  - O modelo auxiliar o escreve em Python com matplotlib, ele é executado neste computador, e o que der errado volta para o modelo corrigir (até três tentativas); leva cerca de meio minuto e custa apenas essa resposta.
  - Informe os números na mensagem ou em um arquivo (CSV, TSV ou JSON, até 20 MB) e diga a ideia que ele deve transmitir (“mostre que a primavera dobrou”).
  - Ele vem como um desenho (SVG; um PNG para muitíssimos pontos), de 960 por 540 pixels, a menos que você peça outro tamanho, com o Python dele ao lado, então “agora com escala logarítmica” altera esse gráfico. Para uma apresentação web, ele também pode vir como um gráfico que se move e responde ao ponteiro.
  - Ele precisa de Python com matplotlib no computador em que o app é executado: o das próprias ferramentas de imagem, depois de configuradas ([As ferramentas de imagem neste computador](/guide/library#the-picture-tools-on-this-computer)), ou um que já exista.

Ambos são salvos na pasta **imagens** dentro da pasta da sessão e aparecem com a resposta como as imagens; enquanto um está sendo criado, seu espaço reservado diz “Criando um desenho” ou “Desenhando o gráfico”.

## Encontre fotos gratuitas

Peça fotos em vez de imagens criadas por um modelo (“encontre duas fotos dos bondes de Lisboa para o meu slide de título”), e o agente busca fotos com licença aberta, de uso e alteração livres, inclusive para fins comerciais: o catálogo do Openverse (Flickr, Wikimedia Commons, museus e mais) ou a busca própria do Wikimedia Commons, quando o Openverse não consegue responder.

- Ele salva algumas das melhores (4, a menos que você diga outro número, no máximo 10) na pasta **imagens** da sessão, com o crédito de cada uma (título, autor, licença e link) em um arquivo ao lado, e as examina antes de usar uma.
- Ele as credita como a licença exige: nas notas do apresentador do slide, ou embaixo da imagem em um documento ou em uma página, e, para licenças que não sejam CC0 e domínio público, em uma legenda pequena junto à foto (“Foto: “Título”, de Autor, CC BY 2.0”).
- É gratuito e leva alguns segundos; enquanto ele busca, o espaço reservado diz “Encontrando fotos gratuitas”.

## Recortar, apagar e editar

Os agentes também alteram suas imagens, vídeos e sons sem precisar criá-los de novo:

- **Remover o fundo** de uma imagem: o assunto dela (uma pessoa, um produto, um animal, um logotipo) sobre um fundo transparente, em PNG.
  - Neste computador, depois que as [ferramentas de imagem](/guide/library#the-picture-tools-on-this-computer) estiverem configuradas, é grátis e privado, mantém os pixels originais do assunto e leva alguns segundos; um recorte que fica ruim é refeito por um modelo de imagem.
  - Sem elas, um modelo de imagem pelo OpenRouter faz o trabalho (cerca de US$ 0,01 a US$ 0,04), desenhando a imagem de novo sem o fundo, então pequenos detalhes podem ficar diferentes.
- **Apagar algo** de uma imagem (uma pessoa ao fundo, uma placa, uma marca-d'água, uma mancha, um cabo): o item é retirado e o espaço é preenchido como se o que está ao redor continuasse. O agente marca onde está o item ou o descreve para um modelo de imagem encontrá-lo.
  - Áreas pequenas são apagadas neste computador sem custo.
  - Áreas grandes, as que cruzam a imagem e as que ficam entre elementos detalhados, como palavras, vão para um modelo de imagem (cerca de US$ 0,01 a US$ 0,04).
- **Aumentar uma imagem**: duas ou quatro vezes maior em cada lado, com os detalhes desenhados com nitidez em vez de borrados (uma foto pequena para impressão ou para um slide, uma imagem antiga).
  - Grátis e privado, neste computador, depois que as [ferramentas de imagem](/guide/library#the-picture-tools-on-this-computer) estiverem configuradas (na primeira vez, ele baixa o modelo, cerca de 5 MB).
  - Uma imagem grande leva um ou dois minutos.
- **Editar uma imagem**: cortar, girar ou espelhar, redimensionar, mudar a luz e as cores, aplicar um filtro, escrever textos nela, desenhar setas e caixas, e desfocar ou pixelar partes dela. Grátis, neste computador; uma imagem JPEG, WebP ou GIF, ou textos sobre uma delas, exige o ffmpeg ou as ferramentas de imagem instaladas.
  - Luz e cores: exposição, contraste, temperatura e o resto, ou curvas, níveis, matiz e saturação de uma cor, balanço de cores, clareza, remoção de névoa, redução de ruído, granulação, ou tudo de uma vez com Melhoria automática.
  - Filtros: **Vintage**, **Preto e branco**…
  - Desfocar ou pixelar um rosto, uma placa de carro, um nome.
- **Editar um vídeo**: grátis, com o ffmpeg neste computador (as ferramentas de imagem trazem um), na placa de vídeo quando houver uma, enquanto **Permitir que os agentes criem vídeos** estiver ativado. Ele pode:
  - cortar o início e o fim, remover trechos, recortar para um formato (16:9, 9:16, quadrado, 4:5), girar ou espelhar, acelerar ou desacelerar (ou reproduzir ao contrário, com estabilização);
  - juntar vários clipes e imagens com transições (dissolvências, fade através do preto, cortinas, deslizes) e dar um zoom lento a uma imagem;
  - aplicar cor (exposição, temperatura, contraste, um visual como cinematográfico ou preto e branco, uma vinheta, granulação) e fazer entrada e saída gradual;
  - tirar o som ou mudar o volume, escolher quais canais são ouvidos (um microfone de lapela de um lado ouvido nos dois), silenciar trechos do som, dar à música uma linha de volume;
  - colocar um logotipo, uma marca-d'água ou uma tela verde sobre ele, e colocar textos (títulos, legendas, ou legendas feitas a partir do que é dito, com um .srt ao lado);
  - colocar música e uma locução por baixo, com as vozes limpas, a música abaixada durante a fala e o volume geral nivelado;
  - fazer um GIF dele ou extrair um quadro como imagem.
- **Editar um som** (um arquivo de som, o som de um vídeo ou um som que você manteve): grátis, com o ffmpeg neste computador, enquanto **Permitir que os agentes criem áudio** estiver ativado. Ele pode:
  - manter um trecho, remover trechos ou silenciá-los, encurtar pausas longas, remover palavras de preenchimento (“é”, “hum”: com reconhecimento de fala neste computador, veja [Reconhecimento de fala no servidor](#speech-recognition-on-the-server));
  - tocar mais rápido ou mais devagar mantendo o tom, mudar o tom, deixar mais alto ou mais baixo ou fazer um fade, definir o pico mais alto ou o volume percebido (podcast, streaming, transmissão);
  - reduzir ruído, mudar o timbre (uma voz mais clara, um telefone, um rádio), comprimir ou limitar, adicionar eco ou reverberação, inverter ou converter para mono;
  - mixar outros sons por cima em um ponto (música sob uma voz, um efeito sonoro).

Cada uma dessas ações trabalha a partir de um arquivo na pasta da sessão, ou de uma imagem ou um vídeo que já está em uma apresentação, um documento ou uma página, e salva o resultado na pasta **imagens** da sessão (um vídeo editado em **vídeos**, um som editado em **áudio**), nunca por cima do original.

Uma imagem ou um som que você manteve também pode ser editado e colocado de volta no mesmo lugar ou ao lado, como um novo item, como fazem **Salvar** e **Salvar uma cópia** nos editores (“clareie a foto do porto que eu mantive”, “deixe meu som ‘Entrevista’ tão alto quanto um podcast”).

O resultado aparece junto com a resposta, como uma imagem criada pelo agente, com um espaço reservado que diz “Removendo o fundo”, “Apagando”, “Aumentando”, “Editando a imagem”, “Editando o vídeo” ou “Editando o som” enquanto trabalha. Para um recorte ou um apagamento, a resposta diz de que modo foi feito e por quê: se não ficou bom, diga “faça com IA” e o agente pede ao modelo de imagem.

Para fazer isso você mesmo, abra a imagem, o vídeo ou o som no editor correspondente ([Editar imagens e vídeos](/guide/library#edit-pictures-and-videos), [O editor de som](/guide/library#the-sound-editor)).

## Pedir um vídeo

Descreva a cena, o que se move e como, a câmera (“uma aproximação lenta”, “segue o ciclista”), o estilo e a luz, e qualquer som ou fala.

![Um vídeo criado de um bonde subindo uma rua, pronto para reproduzir sob a resposta do agente](images/documents-voice-video.webp)

O agente também pode:

- **começar a partir de uma imagem**: um arquivo de imagem para ser o primeiro quadro do vídeo (“dê vida a esta foto”) e, em alguns modelos, outro para terminar, em modelos com a etiqueta **A partir de uma imagem**;
- **seguir imagens**: até 4 imagens de um personagem, um produto ou um estilo para o vídeo respeitar, sem serem os quadros dele;
- **alterar um vídeo**: um arquivo de vídeo (MP4, WebM ou MOV, até 40 MB) para um modelo com a etiqueta **Edita vídeos** editar, estender ou melhorar a nitidez.

Um vídeo leva de menos de um minuto a vários. O agente espera por ele, cerca de nove minutos no máximo; quando demora mais, o app continua acompanhando e o salva quando ficar pronto, e o agente o mostra quando verificar de novo. Esperar não gera nenhum gasto a mais.

Os vídeos são salvos em uma pasta **vídeos** dentro da pasta da sessão, com o nome do que mostram.

Na conversa:

- Enquanto o modelo trabalha, um espaço reservado no formato do vídeo diz “Criando um vídeo” com o tempo decorrido.
- Depois, o vídeo aparece junto com a resposta, pronto para reproduzir (também em tela cheia, pelos controles), com a descrição e o nome do modelo embaixo, e **Manter**.
- Sobre ele, **Editar** (o editor de vídeo: o que você salvar é mantido), **Mostrar nos arquivos**, **Baixar** e **Mais** (⋯: o mesmo que sob uma imagem, com **Mostrar no Finder**, **Mostrar no Explorador de Arquivos** ou **Mostrar na pasta** no app para desktop) aparecem quando você passa o cursor.
- “Ainda sendo criado” significa que o agente parou de esperar antes de o vídeo ficar pronto: ele aparece quando o agente verificar de novo (peça a ele, se não o fizer).
- “Nenhum vídeo desta vez” informa o motivo: você fechou o formulário, ou o modelo recusou (as palavras dele dizem por quê).

## Pedir música, uma voz ou um som

Diga ao agente o que você quer ouvir:

- **Música**: o gênero e o clima, os instrumentos, o andamento, a voz que canta e como ela vai (“uma música synth-pop animada de 2 minutos sobre segundas-feiras de manhã, com uma mulher cantando e um refrão grudento”).
  - Dê sua própria letra, ou deixe o modelo escrevê-la; peça uma versão instrumental quando não quiser canto.
  - O Lyria 3 Clip sempre faz 30 segundos; o Lyria 3 Pro faz até cerca de 3 minutos, conforme você pedir. Uma música leva um ou dois minutos.
- **Uma locução**: as palavras a dizer, exatamente, e como devem soar (“leia isto com uma voz calma e grave, devagar”).
  - Com um modelo que tem vozes próprias, você escolhe uma no formulário; o Seed Audio cria a voz que você descrever.
  - Uma conversa entre vários falantes também funciona (“uma breve abertura de podcast com dois apresentadores”), com modelos que dão voz a eles.
- **Uma voz copiada de uma gravação**: dê ao agente de 1 a 3 gravações da voz, arquivos neste computador (WAV, MP3, M4A, OGG ou FLAC, até 30 MB cada; os primeiros 30 segundos de cada uma são usados), para um modelo que **Copia vozes** (Seed Audio).
  - Use apenas uma voz que você possa usar: a sua, ou uma cujo dono tenha concordado.
  - Com o ffmpeg no computador, qualquer um desses arquivos funciona; sem ele, apenas WAV e MP3.
- **Um efeito sonoro ou um som ambiente**: o que é, o que acontece e quando (“chuva forte em um telhado de zinco, trovão se aproximando no final, sem vozes”), e a duração.
- **Outro modelo** para um som específico, quando você o nomeia (“leia com o ElevenLabs v3”), sem mudar as Configurações.

Os sons são salvos em uma pasta **áudio** dentro da pasta da sessão, com o nome do que são, em MP3 (ou WAV, quando você pedir).

Na conversa:

- Enquanto o modelo trabalha, um cartão diz “Criando música”, “Criando uma locução” ou “Criando um som”, com o tempo decorrido.
- Depois, o som aparece junto com a resposta, em um player.
  - O botão redondo reproduz e pausa (um som toca por vez); a forma de onda é a barra para se mover (clique ou arraste), depois vêm o tempo e a velocidade (**1×**, **1,25×**, **1,5×**, **2×** ou **0,75×**).
  - Enquanto o player estiver em foco, Espaço ou K reproduz e pausa, e ← → avançam ou voltam 5 segundos.
  - O título vem do nome do arquivo, com **Editar** (o [editor de som](/guide/library#the-sound-editor): o que você salvar é mantido), **Mostrar nos arquivos**, **Baixar** e **Mais** (⋯: o mesmo que sob uma imagem, com **Mostrar no Finder**, **Mostrar no Explorador de Arquivos** ou **Mostrar na pasta** no app para desktop) ao lado.
  - Embaixo ficam as palavras a partir das quais foi criado, o nome do modelo e **Manter** (veja [Manter o que um agente criou](#keep-what-an-agent-made)); a **Letra** de uma música abre embaixo delas.
- Sem uma chave do OpenRouter, você vê “O áudio precisa de uma chave do OpenRouter”, com **Adicionar uma chave do OpenRouter**. “Nenhum som desta vez” informa o motivo: você fechou o formulário ou o modelo recusou (as palavras dele dizem por quê).

O agente não consegue ouvir o que criou: ele conhece o som pelo que pediu. Se não soar bem, diga o que mudar e ele cria outro; ou peça uma edição (“faça um fade nos dois últimos segundos do jingle”, “coloque-o sob minha locução em 0:05”), feita pelo agente ou no editor de som.

## Imagens no que os agentes criam

Quando um agente cria ou altera slides, um documento ou uma página para você, ele os ilustra por conta própria onde uma imagem acrescenta algo (um slide de título, uma seção, uma ideia; não todos os slides), nas cores e no estilo deles, como faria um designer. Ele pode usar:

- uma imagem Rápida para um plano de fundo, uma textura ou um ícone;
- uma Melhor para uma cena, uma foto ou um diagrama;
- um desenho para um ícone, um logotipo ou um diagrama que precisa continuar nítido;
- um gráfico para números;
- fotos gratuitas de lugares e coisas reais;
- suas imagens recortadas, apagadas ou editadas para se ajustarem.

Ele trabalha tanto com as imagens que já estão no que você tem aberto quanto com arquivos e, se você pedir, escreve uma descrição para cada imagem de uma apresentação que não tenha uma, para quem não consegue vê-las (o modelo que descreve as imagens que você mantém faz isso). O que custa dinheiro tem o preço mostrado no formulário antes de ser criado ([Verificar as configurações antes de criar qualquer coisa](#check-the-settings-before-anything-is-made)); diga “sem imagens” ou “só fotos gratuitas” quando quiser de outro jeito.

Quando você pede um tipo conhecido de coisa pelo nome (um slide de SWOT, uma apresentação de pitch, uma carta de apresentação, um resumo executivo, um controle de hábitos, uma tabela de preços, um orçamento), o agente primeiro lê como o app faz bem esse tipo: o que entra, em que ordem, qual a aparência e onde as imagens ajudam, como são feitos os tipos da galeria ([Criado com IA a partir de um tipo](/guide/library#made-with-ai-from-a-kind)). Isso não custa nada.

Em uma [sessão confidencial](/guide/sessions#keep-a-session-confidential) nada disso está disponível: o agente dela não cria, não encontra nem edita imagens ou vídeos.

## Manter o que um agente criou

**Manter**, sob uma imagem, um vídeo ou um som criado por um agente, guarda uma cópia nos arquivos de um projeto, onde um modelo escreve um título e uma descrição para ele, e onde ele continua depois que a pasta da sessão é limpa.

![O menu sob uma imagem que pergunta onde mantê-la: o projeto da sessão, outros projetos e Nenhum projeto](images/documents-voice-keep.webp)

- O título e a descrição: para um som, eles vêm das palavras a partir das quais foi criado, já que nenhum modelo consegue ouvi-lo. O modelo é escolhido em [Configurações → Recursos → Imagens, vídeo e áudio → Legendas do que você mantém](/settings?s=images&find=Captions%20for%20what%20you%20keep).
- Quando você tem projetos, um menu curto pergunta para onde vai (**Manter em**): primeiro o projeto da própria sessão, depois seus outros projetos, e **Nenhum projeto**, que mantém com a conversa, onde a caixa de busca (Ctrl+K) o encontra.
- Em um projeto cuja pasta tem outras pastas, você pode escolher uma (**Escolher uma pasta dentro dela**).
- Em um projeto, o que você mantém também é um arquivo na pasta dele; um arquivo que já estava nessa pasta é usado como está, sem cópia (veja [Itens mantidos também são arquivos](/guide/files-git#kept-things-are-files-too)). O botão passa então a dizer **Mantida** e a abri-lo.
- Uma imagem que você manteve aparece entre os arquivos do projeto (os detalhes do projeto → **Arquivos**, como um bloco com a imagem).
- No editor, **Manter** guarda uma imagem editada como uma nova, enquanto **Salvar** a coloca de volta de onde veio e **Salvar uma cópia** guarda outra ao lado.

## Sugestões de palavras enquanto você digita

Enquanto você digita, o Hydor pode mostrar em cinza, depois do cursor, o resto da palavra que você está escrevendo, e a próxima palavra ainda mais clara. Isso acontece na caixa de mensagem, nos documentos, nas notas e em outras caixas de texto, em qualquer idioma que você escreva.

![A caixa de mensagem com “Thanks. I would like to try one bef” digitado, o resto da palavra em cinza depois do cursor e a próxima palavra mais clara](images/documents-voice-suggest.webp)

| Tecla | O que ela faz |
| --- | --- |
| **Tab** | Aceita a palavra cinza e coloca um espaço depois dela, como o teclado de um celular; um ponto final, uma vírgula ou outra pontuação que você digitar em seguida tira o espaço. Pressione Tab de novo para aceitar a próxima palavra. |
| **→** (a seta para a direita) | Com o cursor no fim do texto, aceita as duas palavras de uma vez. |
| **Esc** | Oculta as palavras até a próxima palavra. |

- Continue digitando e elas somem sozinhas; digite as letras que elas mostram e elas continuam, mais curtas. Um palpite que chega enquanto você ainda está digitando mostra o que sobra dele, se as letras que você digitou nesse meio-tempo forem as dele.
- Na caixa de mensagem, um menu `@` ou `/` aberto fica com Tab e Esc para si, e **Shift+Tab** continua mudando o modo de permissão. Quando nada está aparecendo, cada tecla faz o que sempre fez.
- **Com um leitor de tela**, uma palavra cinza que permanece por um instante é lida em voz alta, junto com a tecla que a aceita, e o mesmo vale para a palavra certa no lugar de uma digitada errado e para uma frase corrigida.

Também funciona [no meio de um texto](#inside-a-text), com mais texto depois do cursor, marca [palavras digitadas errado](#words-typed-wrong) com a palavra certa para você aceitar e, como uma prévia que você ativa, corrige [frases inteiras](#whole-sentences-a-preview).

Nada do que você digita sai do seu computador: os palpites são feitos por modelos que rodam nele, no [Grayling](https://github.com/algoprog/grayling), um mecanismo que roda uma única vez para você e é compartilhado com todos os outros programas que o usam. Ele vem ativado desde o início e se configura sozinho na primeira vez que você digita.

### No meio de um texto

Quando você volta ao que escreveu e digita ali, com mais texto depois do cursor na mesma linha, a palavra aparece em uma pequena etiqueta logo acima do cursor: as letras que você digitou, o resto em cinza e uma tecla **Tab**. Seu texto não se mexe.

**Tab** (ou um toque na etiqueta) aceita a palavra, **Esc** a oculta, e digitar as letras dela a consome, como no fim de um texto. As teclas de seta movem o cursor como sempre.

A palavra é escolhida para combinar com o que vem depois: antes de “is Berlin.”, *G* vira *Germany*.

- Como uma etiqueta atrapalha mais do que o texto cinza no fim, ela mostra só os palpites mais seguros, e só depois que você digitou algo ali, nunca só porque você clicou ou moveu o cursor.
- Não há próxima palavra no meio de um texto.
- **[Sugerir no meio de um texto](/settings?s=suggest&find=Suggest%20inside%20a%20text)** desativa esse recurso.

### Palavras digitadas errado

Uma palavra digitada errado ganha um tom de cor e uma linha pontilhada embaixo, e uma pequena etiqueta acima dela mostra a palavra certa, com as letras que mudam em negrito: *recieve* mostra **receive**, *teh* mostra **the**, e uma palavra que existe mas não faz sentido ali também pode ser pega (*savior* em “je voudrais savior” mostra **savoir**).

![Uma palavra com erro de grafia com uma linha pontilhada embaixo e uma etiqueta acima mostrando a palavra certa, com as letras que mudam em negrito](images/documents-voice-typo.webp)

Funciona em qualquer idioma que você escreva, sem dicionário: os mesmos modelos julgam, pelas palavras ao redor, o que você quis dizer.

- **Tab** coloca a palavra certa, enquanto o cursor está na palavra ou logo depois dela, ou enquanto nenhuma palavra cinza está aparecendo. Quando uma palavra cinza aparece e você já digitou mais, Tab aceita a palavra cinza; a etiqueta fica, com a tecla Tab esmaecida.
- Um toque ou um clique na palavra certa a coloca a qualquer momento (no celular, é assim que você a aceita).
- **Esc**, ou o **×** na etiqueta, mantém a palavra como você a digitou. Ela passa a ser ignorada em todo lugar, para sempre, de modo que seus nomes e termos sejam marcados no máximo uma vez. **[Esquecer as palavras que mantive](/settings?s=suggest&find=Forget%20the%20words%20I%20kept)** recomeça do zero.
- Continue digitando e a etiqueta some depois de algumas palavras, mas a marca fica. Volte o cursor para a palavra e a etiqueta aparece de novo.
- Uma palavra também é verificada quando você clica nela ou move o cursor até lá, para que você possa corrigir o que escreveu antes. Quando quatro letras ou mais de uma palavra já parecem erradas, a etiqueta mostra a palavra inteira antes de você terminá-la.

Ele deixa em paz código, caminhos, endereços, palavras em maiúsculas, palavras com dígitos e qualquer palavra que apareça na resposta do agente, na conversa ou duas vezes no que você mesmo escreveu. Uma palavra certa é marcada por engano menos de uma vez em mil; o corretor ortográfico do seu navegador é separado e continua como está. Desfazer (Ctrl+Z) traz de volta o que você digitou. **[Corrigir erros de digitação](/settings?s=suggest&find=Correct%20typos)** desativa esse recurso.

### Frases inteiras (uma prévia)

Ative **[Corrigir frases inteiras (prévia)](/settings?s=suggest&find=Fix%20whole%20sentences%20%28preview%29)** e uma frase que você termina é verificada como um todo: gramática, pontuação, uma palavra faltando ou uma a mais, além de palavras digitadas errado. Quando você termina uma frase com um ponto final, um ponto de interrogação ou um ponto de exclamação e um espaço, e faz uma pausa por um instante, cada palavra que seria alterada recebe a linha pontilhada, e um rótulo acima da primeira delas mostra a frase corrigida, com o que muda em negrito: *I has a apple.* mostra **I have an apple.**

- **Tab** aplica todas as alterações de uma vez, como uma única alteração: Desfazer (Ctrl+Z) reverte tudo. Um toque ou um clique no rótulo faz o mesmo.
- **Esc**, ou o **×** no rótulo, deixa a frase como você a escreveu, e ela não é oferecida de novo.
- Continue digitando e o rótulo some. Enquanto ele aparece, Tab e Esc são dele; a palavra cinza volta quando o rótulo some.
- As palavras digitadas errado na frase entram no rótulo, então um Tab corrige tudo junto com o resto e um Esc deixa todas como você digitou. Isso funciona também com a opção desativada, só para erros de digitação: quando você termina uma frase com **duas ou mais** palavras digitadas errado, um rótulo mostra a frase com todas as correções. Com apenas uma, essa palavra tem o próprio rótulo, como acima.
- Só são mostradas as alterações de que o modelo tem certeza, e uma frase sobre a qual ele não tem certeza não mostra nada. Ele conhece quinze idiomas: inglês, alemão, espanhol, francês, grego, italiano, português, polonês, turco, tcheco, holandês, sueco, russo, ucraniano e romeno.
- Funciona em qualquer lugar onde as sugestões de palavras aparecem: caixas de mensagem, notas, outras caixas de texto e documentos. Nunca enquanto um método de entrada está compondo texto, nem em um campo de senha.
- Roda no seu computador, com o modelo de linguagem: até ele estar em execução, a opção não pode ser ativada, e a linha abaixo dela explica o motivo. Uma frase leva cerca de meio segundo, e a sugestão da próxima palavra nunca espera por ela.

### A primeira vez e como desativar

As sugestões de palavras vêm ativadas desde o início, mas nada é baixado até você usá-las. Na primeira vez que você digita em uma caixa de mensagem ou em um documento, o mecanismo é iniciado e baixa o que precisa, cerca de 1,2 GB no total:

- o llama.cpp (do GitHub);
- o modelo de linguagem, o modelo pequeno e uma lista de palavras de 23 MB (do Hugging Face);
- junto com o modelo de linguagem, um modelo de correção de frases de 25 MB, para [frases inteiras](#whole-sentences-a-preview).

O programa do mecanismo vem com o app; quando não vem, ele é baixado primeiro do GitHub. Tudo roda no processador, portanto não é preciso placa de vídeo.

As Configurações mostram em que ponto está. **[Configurações → Recursos → Sugestões de palavras](/settings?s=suggest)** informa:

- **Ainda não configurado** embaixo do botão, até lá;
- em que ponto elas estão, enquanto se configuram (e nada é baixado de novo depois);
- **Pronto: as sugestões aparecem enquanto você digita**, quando funcionam.

Bom saber sobre a configuração:

- Quando uma atualização traz uma nova versão do modelo pequeno, só os arquivos que mudaram são baixados.
- A primeira sugestão depois de uma longa pausa demora um pouco mais enquanto os modelos são carregados, porque eles são liberados de novo depois de um tempo sem digitar.
- O modelo de linguagem é usado assim que fica pronto, mesmo quando termina de carregar antes do modelo pequeno.

Para dispensá-las, desative **[Sugestões de palavras](/settings?s=suggest&find=Word%20suggestions)** ali: elas param, e, se forem desativadas antes da primeira vez, não baixam nada; o que já foi baixado permanece. Se a configuração falhar (por falta de conexão com a internet, ou porque o mecanismo não consegue ser iniciado, por exemplo), a linha diz o motivo, e elas tentam de novo mais tarde, esperando mais a cada falha; desativar e ativar o botão de novo tenta na hora.

### Os dois modelos e a memória de que precisam

Dois modelos trabalham juntos, ambos no seu computador, executados por um único mecanismo.

![Configurações → Recursos → Sugestões de palavras: o botão, o modelo de linguagem e seu tamanho, e quão seguro um palpite precisa ser](images/documents-voice-suggest-settings.webp)

São eles:

- **O modelo pequeno** é o próprio do Grayling (grayling-49m, versão 3), pequeno o bastante para rodar em qualquer computador e treinado com texto em 200 idiomas.
  - Sozinho, ele aproveita cerca de duas vezes mais o texto antes do cursor do que o anterior.
  - Ao lado do modelo de linguagem, o inglês e os idiomas que o modelo de linguagem trata sozinho continuam como antes, e outros 105 idiomas melhoram um pouco.
  - Ele é baixado uma vez (cerca de 0,2 GB), e o que ele aprendeu com a sua escrita é aprendido de novo a partir da nova versão, por conta própria. Ele também aprende com o que você escreve ([abaixo](#learn-from-what-you-write)).
- **O modelo de linguagem** é o Qwen3.5-0.8B, um modelo maior que acerta mais, especialmente em documentos. Ele precisa de um computador com pelo menos 8 GB de memória e 2,5 GB livres naquele momento.
- **A lista de palavras** reúne as palavras mais comuns de 183 idiomas. Depois que você digita duas letras de uma palavra, as palavras mais comuns do seu idioma que começam com elas também são consideradas, como no teclado de um celular, de modo que uma palavra curta e comum é completada mais cedo. Não há nada para configurar.

**[Modelo de linguagem](/settings?s=suggest&find=Language%20model)** tem três opções:

| Opção | O que ela faz |
| --- | --- |
| **Automático** | Usa o modelo de linguagem quando o computador tem a memória e só o modelo pequeno quando não tem; a linha embaixo do botão diz o que está acontecendo e por quê. |
| **Ativada** | Usa o modelo mesmo assim (pode deixar o computador mais lento). |
| **Desativada** | Nunca o usa. Sem ele, as sugestões continuam funcionando, um pouco pior. |

```mermaid
flowchart TD
  A[Modelo de linguagem em Automático] --> B{Pelo menos 8 GB de memória e 2,5 GB livres?}
  B -- Sim --> C[O modelo de linguagem e o modelo pequeno trabalham juntos]
  B -- Não --> D[Só o modelo pequeno]
```

**[Tamanho do modelo de linguagem](/settings?s=suggest&find=Language%20model%20size)** permite escolher **8 bits**, que acerta um pouco mais, ou **4 bits**, que usa menos memória e tem um download menor (cerca de 560 MB em vez de 830 MB). Mudar o tamanho baixa o outro arquivo na primeira vez. **[Escolher por idioma](/settings?s=suggest&find=Choose%20by%20language)**, ativado por padrão, deixa o app usar o dos dois modelos que for melhor no idioma em que ele vê você escrevendo.

O mecanismo roda uma única vez para você neste computador, não importa quais programas o usem: o Hydor, outra cópia do Hydor e o app de desktop do próprio Grayling, se você o tiver, de modo que as sugestões aparecem uma vez, nunca duas.

- O que é do mecanismo é igual para todos eles: o modelo de linguagem e seu tamanho, **Threads** e tudo o que está em **Aprendizado**. Mudar um aqui muda lá também, e uma linha embaixo de **Modelo de linguagem** avisa isso.
- Onde as sugestões aparecem, quão seguras precisam ser, o que elas leem e com o que aprendem são do próprio Hydor, assim como as suas contagens.

### Onde aparecem

Em **Onde**, na mesma seção, cada lugar tem o seu botão:

- **[Nas caixas de mensagem](/settings?s=suggest&find=In%20message%20boxes)**: onde você escreve para um agente, na página inicial e em uma conversa.
- **[Nos documentos](/settings?s=suggest&find=In%20documents)**: enquanto você escreve em Docs, e as palavras digitadas errado no que você escreve. A opção “Sugerir enquanto eu digito” de **Exibir** em Docs, que pergunta ao modelo auxiliar como uma frase pode continuar, espera enquanto uma sugestão de palavra aparece.
- **[Nas notas](/settings?s=suggest&find=In%20notes)**: notas de memória e o seu perfil.
- **[Em outras caixas de texto](/settings?s=suggest&find=In%20other%20text%20boxes)**: perguntas de acompanhamento, a fila, um prompt anterior que você edita, os painéis Perguntar e outras caixas pequenas.

Estas opções valem uma vez para todo o app. **[Mostrar neste navegador](/settings?s=suggest&find=Show%20in%20this%20browser)** é a exceção: ela é guardada por cada navegador, de modo que você pode desativar as palavras cinza em um dispositivo e mantê-las em outro. Um agente também pode mudá-la nos navegadores que mostram a sessão dele.

### Quão seguro precisa ser

Cada palpite tem uma chance de estar certo, e um palpite só é mostrado quando essa chance é alta o bastante. **[Quão seguro antes de mostrar](/settings?s=suggest&find=How%20sure%20before%20showing)** define esse limite:

| Opção | O que mostra |
| --- | --- |
| **Mais** (o padrão) | Mais palpites, e mais deles errados. |
| **Equilibrado** | O meio-termo, visando cerca de quatro palpites certos em dez mostrados. |
| **Mais seguro** | Menos palpites, e mais deles certos. |

Um agente também pode definir um limite ainda mais alto, só para os palpites mais seguros. **[Mostrar a próxima palavra](/settings?s=suggest&find=Show%20the%20next%20word)** desativa a segunda palavra, mais clara, de modo que só o resto da palavra que você está digitando aparece. No meio de um texto o limite nunca fica abaixo de Equilibrado, e as palavras digitadas errado têm um limite próprio (cerca de quatro certas em cinco mostradas).

O limite com que o app começa foi medido em textos de outras pessoas, e depois é ajustado ao seu.

- Cada palpite, mostrado ou não, é conferido com a palavra que você digita em seguida, e só uma contagem é guardada: quão seguro o modelo estava e se ele acertou, nunca nenhum texto. Uma palavra que você deixa inacabada, ou corrige com Backspace antes de ela ser mostrada, não conta.
- Quando 400 palpites de um tipo são julgados (dos dois modelos juntos, só do modelo de linguagem ou só do modelo pequeno), esse tipo ganha um limite próprio, definido para que a parcela de certos entre os mostrados seja a que você escolheu.
  - Ele nunca fica abaixo de um terço do limite do próprio app nem acima de uma vez e meia esse limite.
  - O que você escreveu recentemente conta mais do que o que escreveu há muito tempo.
- Embaixo da opção, uma linha diz em que ponto isso está, **Aprendendo com a sua escrita (120 de 400)**, e, quando termina, **O quão seguro precisa ser está ajustado à sua escrita (900 respostas julgadas).**
- A contagem recomeça quando o app traz uma nova versão do modelo pequeno, quando o primeiro modelo é feito a partir da sua escrita e quando você [zera os números](#how-much-it-helps).

### O que ele lê

Para dar palpites, ele lê as palavras que você digitou antes do cursor e aquilo que você está respondendo: a última resposta do agente em uma mensagem, ou o texto acima do parágrafo em um documento.

- **[Palavras do que você digitou](/settings?s=suggest&find=Words%20of%20what%20you%20typed)**: quantas das suas últimas palavras ele lê, de 20 a 200 (100 no início). Mais é mais lento.
- **[Palavras da resposta ou do documento](/settings?s=suggest&find=Words%20of%20the%20reply%20or%20document)**: quantas palavras da resposta ou do documento ele lê, de 0 a 200; 0 não lê nenhuma.
- **[Aprender com a conversa](/settings?s=suggest&find=Learn%20from%20the%20conversation)**: capta as palavras e os nomes usados antes na conversa enquanto você digita uma mensagem. É separado do aprendizado abaixo.
- **[Threads](/settings?s=suggest&find=Threads)**: quantas threads do processador as sugestões usam. **Automático** escolhe a partir dos núcleos do computador.

### Aprender com o que você escreve

Por padrão, o modelo pequeno também aprende as suas próprias palavras: os nomes, termos e o jeito de escrever que você usa, para que os palpites combinem com você. Isso acontece no seu computador, e o que você escreveu nunca sai dele.

- O modelo aprendido fica na pasta de dados do mecanismo e não é compartilhado com ninguém além dos programas do seu computador que usam o mecanismo.
- Cada execução de aprendizado recomeça do modelo pequeno que veio com o app e aprende com toda a sua escrita (a parte mais recente, se você escreveu muitíssimo), de modo que o que ele aprendeu nunca se desvia de uma execução para a outra.
- O modelo que aprendeu com você sugere nos idiomas em que você escreve; nos outros idiomas, quem sugere é o que veio com o app.

As configurações:

- **[Aprender com o que eu escrevo](/settings?s=suggest&find=Learn%20from%20what%20I%20write)** ativa ou desativa o aprendizado.
- Ele aprende com as fontes que você deixar ativadas:
  - **[Das minhas mensagens](/settings?s=suggest&find=From%20my%20messages)**: o que você digitou para os agentes, mas não em sessões com a memória desativada ou [confidenciais](/guide/sessions#keep-a-session-confidential), e não o que apps, tarefas agendadas ou outras sessões escreveram por você.
  - **[Das respostas dos agentes](/settings?s=suggest&find=From%20agents'%20replies)**. Desative, por exemplo, para manter os palpites no seu próprio estilo.
  - **[Das minhas notas](/settings?s=suggest&find=From%20my%20notes)**: as notas de memória que você mesmo escreveu.
  - **[Dos meus documentos](/settings?s=suggest&find=From%20my%20documents)**: as páginas e os documentos que você escreveu.
- **[Peso das minhas próprias palavras](/settings?s=suggest&find=Weight%20of%20my%20own%20words)** diz quanto mais o que você digitou conta em relação ao resto, de 1 (igual) a 16; 4 no início.
- **[Quando aprende](/settings?s=suggest&find=When%20it%20learns)**: **Toda noite** (cerca de uma vez por dia, quando você não digitou por dez minutos e o computador tem a memória), **Toda semana** ou **Só quando eu pedir**.
  - Ele roda em segundo plano com a prioridade mais baixa, de modo que o seu trabalho não fica lento, e continua de onde parou se o computador for desligado.
  - Cada execução parte do modelo pequeno que veio com o app e aprende com toda a sua escrita, a parte mais recente (aproximadamente as últimas três milhões de palavras, anos de digitação), de modo que nunca se desvia.
  - Uma execução sem nada escrito desde a anterior é pulada, exceto depois de uma atualização que traga um novo modelo pequeno: a execução seguinte aprende de novo com ele, mesmo que nada novo tenha sido escrito.
  - Em um computador sem placa de vídeo, uma execução pode levar horas. Na primeira vez que ele aprende **No processador**, o mecanismo também baixa um Python e a versão para processador do PyTorch (cerca de 200 MB) na sua própria pasta, e a execução espera por isso, com a linha embaixo do botão avisando.
  - **[Threads para aprender](/settings?s=suggest&find=Threads%20for%20learning)** limita o processador que ele pode usar, e uma execução nunca usa mais de 8 threads.
  - Uma execução precisa de cerca de 2,3 GB de memória no pico (chegava a 6,8 GB antes) e só começa quando 3 GB de memória estão livres; **Treinar de novo** diz o motivo quando não estão.
- **[Aprender na placa de vídeo](/settings?s=suggest&find=Learn%20on%20the%20graphics%20card)** (ativado por padrão) deixa uma execução usar a placa de vídeo do computador, quando há uma, muitas vezes mais rápida que o processador: uma placa NVIDIA com pelo menos 4 GB livres e menos da metade ocupada, ou um Mac com chip Apple.
  - Quando você tem várias placas, ele pega a que tem mais memória livre e que nenhum outro programa está usando.
  - Quando um programa que executa modelos, como o vLLM ou o Ollama, está em todas as placas, ele divide uma placa cujo programa esteja ocioso (menos de 20% ocupada, medido três vezes por segundo) e deixa mais 2 GB livres ao lado dele; enquanto esses programas estão trabalhando, a execução aprende **No processador**.
  - Na primeira vez em uma placa NVIDIA, o mecanismo baixa a versão do PyTorch para ela, cerca de 2,5 GB, na sua própria pasta, e a execução espera por isso, com a linha embaixo do botão avisando.
  - Se a placa não puder ser configurada ou falhar em uma execução, essa execução continua na hora no processador e a placa é deixada de lado por um dia; a configuração diz o motivo. Desative para aprender sempre no processador.
- **[Treinar de novo](/settings?s=suggest&find=Retrain%20now)** aprende de novo com tudo o que você escreveu, imediatamente, partindo do modelo pequeno que veio com o app.
- **[Esquecer o que aprendeu](/settings?s=suggest&find=Forget%20what%20it%20learned)** exclui o modelo feito a partir da sua escrita, depois que você confirma, e volta ao que veio com o app. Ele aprende de novo na próxima vez agendada, a menos que você tenha desativado o aprendizado.

A linha embaixo do botão diz qual modelo pequeno está em uso, quando ele aprendeu pela última vez, e em que ponto está uma execução de aprendizado e onde ela aprende (**Na placa de vídeo: …** ou **No processador**).

Enquanto uma execução está em andamento, essa linha tem **Pausar** e **Parar**:

- **Pausar** interrompe a execução onde ela está e guarda o que já aprendeu. A linha passa então a dizer **Pausado em 45%** com **Retomar** e **Parar**.
  - Nada a inicia de novo por conta própria, nem mesmo o agendamento, até você pressionar **Retomar** (**Treinar de novo** faz o mesmo), mesmo depois de reiniciar o app.
  - **Retomar** continua de onde parou, com a mesma escrita que ele estava lendo.
- **Parar** pergunta antes, depois descarta o que esta execução aprendeu até agora (o modelo que você usa agora permanece) e a próxima execução espera o tempo de costume.

Desativar o aprendizado, ou **Esquecer o que aprendeu**, também encerra uma execução pausada.

### Quanto ajuda

Em **Como está ajudando**, na mesma seção, duas linhas mostram o que as sugestões fizeram por você até agora:

- as **teclas economizadas** (e que parcela da sua digitação isso representa);
- quantas sugestões estavam **certo** entre as que foram julgadas, e quantas você aceitou com Tab.

Como é a contagem:

- Uma sugestão está certa quando você a aceitou (Tab, ou → para duas palavras) ou digitou você mesmo a palavra cinza inteira; está errada quando você digitou outra coisa enquanto ela aparecia.
- Uma que você ocultou com Esc, ou que sumiu quando você clicou em outro lugar, enviou a mensagem ou moveu o cursor, não é nem uma nem outra.
- Cada Tab ou → economiza as letras que acrescenta, menos a única tecla que você pressionou. As palavras aceitas no meio de um texto também contam.
- Depois que uma palavra digitada errado foi marcada, uma linha acrescenta quantos **erros de digitação** você corrigiu com Tab ou um toque, entre os marcados.

**Mostrar os detalhes** acrescenta um seletor de **Período de tempo**: **Hoje**, **7 dias**, **30 dias**, **12 meses** e **Todo o período**, com os mesmos números do que você escolher (**Todo o período** diz desde quando se conta; os 7 dias, os 30 dias e os 12 meses contam hoje e os dias anteriores). Este navegador lembra a sua última escolha. Com um motor Grayling mais antigo, que não tem 30 dias nem 12 meses, só são oferecidos os períodos que ele tem. **[Zerar os números](/settings?s=suggest&find=Reset%20the%20numbers)** os recomeça do nada, depois que você confirma. Só contagens são guardadas, nunca o que você digitou. Zerar também recomeça o [ajuste de quão seguro precisa ser](#how-sure-it-must-be).

## Ditar uma mensagem

O microfone na caixa de mensagem (na página inicial e em cada sessão) transforma o que você diz em texto na sua mensagem. Nada é enviado sozinho: você revisa o texto e envia como de costume.

![O painel de ditado acima da caixa de mensagem: o tempo, as palavras ouvidas até agora, o seletor de idioma e Concluído](images/documents-voice-dictate.webp)

1. Clique ou toque no microfone.
2. Fale. Um painel acima da caixa de mensagem mostra o tempo, as palavras ouvidas até agora (ou, quando o servidor reconhece a fala, "Gravando…" com barras que acompanham a sua voz) e o idioma que ele está ouvindo.
3. Clique em **Concluído**, ou no microfone de novo. As palavras se juntam ao que você já escreveu (com o servidor, "Transformando suas palavras em texto…" aparece por um instante antes).

O seletor de idioma no painel ("DE", "PT-BR") muda o idioma enquanto você fala; a gravação continua no novo idioma. Quando o servidor reconhece a fala, a gravação para sozinha após 10 minutos.

O microfone aparece apenas onde o ditado pode funcionar: quando o navegador reconhece a fala por conta própria (Chrome, Edge, Safari) ou quando o servidor reconhece (veja [Reconhecimento de fala no servidor](/guide/documents-voice#speech-recognition-on-the-server)).

```mermaid
flowchart TD
  A[Você toca no microfone] --> B{Este navegador consegue reconhecer a fala sozinho?}
  B -- Sim --> C{Reconhecer com está em O servidor?}
  C -- Não --> D[O navegador transforma suas palavras em texto enquanto você fala]
  C -- Sim --> E[Sua gravação vai para o servidor]
  B -- Não --> F{O reconhecimento de fala no servidor está ativado?}
  F -- Sim --> E
  F -- Não --> G[Nenhum microfone aparece]
  E --> H[As palavras chegam quando você para]
```

Quando não consegue começar, ele diz o motivo e o que fazer:

- **O microfone precisa de uma conexão segura**: os navegadores só permitem isso em um endereço HTTPS, ou em localhost no próprio computador. Abra o Hydor por um endereço HTTPS (veja [Celulares, outras máquinas e compartilhamento](/guide/devices)).
- **O microfone está bloqueado para este site**: permita-o nas configurações de sites do navegador (em um iPhone: **aA** na barra de endereço, depois **Configurações do site → Microfone**) e tente de novo.
- **Nenhum microfone foi encontrado**, ou **O microfone está ocupado** (outro app o está usando).
- **O reconhecimento de fala está desativado aqui**: em um iPhone, ative o Ditado em Ajustes → Geral → Teclado; ou deixe o servidor reconhecer a fala.
- **Este navegador não consegue gravar**: use uma versão atual do Chrome, Edge, Firefox ou Safari.

Cada um desses avisos tem um botão **Configurações de voz**, que abre Configurações → Voz.

## Configurar a voz

Tudo sobre voz fica em **[Configurações → Recursos → Voz](/settings?s=voice)** (no celular: Configurações, depois **Voz**). Ela tem três partes.

![Configurações → Recursos → Voz: ditado, reconhecimento de fala no servidor e leitura em voz alta](images/documents-voice-voice-settings.webp)

### Ditado

O **[Ditado](/settings?s=voice&find=Dictation)** diz primeiro o que este navegador consegue fazer:

- Um navegador que reconhece a fala por conta própria mostra suas palavras enquanto você fala. Ele pode enviar a sua voz ao fabricante para fazer isso (o Chrome para o Google, o Safari para a Apple). Para manter a sua voz na sua máquina, ative o whisper.cpp abaixo e escolha o servidor.
- Um navegador que não reconhece a fala por conta própria dita pelo servidor, quando o reconhecimento de fala no servidor está ativado.

Depois:

- **[Idioma que você fala](/settings?s=voice&find=Language%20you%20speak)**: **Igual a este navegador**, ou uma entre 56 línguas e regiões. O ditado escuta nesse idioma, e o modo mãos livres fala e escuta nele.
- **Reconhecer com**: **Este navegador** (as palavras aparecem enquanto você fala) ou **O servidor** (privado com o whisper.cpp; as palavras chegam quando você para). Só aparece quando os dois são possíveis.

O idioma e **Reconhecer com** ficam guardados neste navegador, então cada um dos seus dispositivos tem o seu.

### Reconhecimento de fala no servidor

O **[Reconhecimento de fala no servidor](/settings?s=voice&find=Speech%20recognition%20on%20the%20server)** serve para navegadores que não reconhecem a fala sozinhos, ou para manter a sua voz na sua máquina. Ele fica desativado até você ativá-lo, e nada é baixado antes. É definido uma vez para o app, em todos os dispositivos. Em **Onde executa**, escolha uma de três opções:

- **Desativada**.
- **Nesta máquina**: o whisper.cpp roda no computador que executa o Hydor, na GPU quando ele tem uma que o whisper.cpp possa usar (a de um Mac ou uma GPU NVIDIA) e, caso contrário, no processador, e a sua voz fica lá.
  - **Modelo**: veja a tabela abaixo.
  - **Idiomas**: **Qualquer idioma** (segue o idioma que você fala) ou **Somente inglês** (um pouco mais preciso em inglês).
  - **Ativar · baixar …** diz quanto será baixado: o modelo e, na primeira vez, o próprio whisper.cpp (quando tudo já está lá, escolher **Nesta máquina** ativa o reconhecimento na hora). Uma barra mostra o download; **Cancelar** o interrompe e desativa o reconhecimento no servidor.
  - No Linux, o app baixa um whisper.cpp pronto, que roda no processador.
  - Em um Mac, e onde o whisper.cpp pronto não roda, ele compila o whisper.cpp neste computador, o que exige um compilador C++ e o CMake (no Debian ou Ubuntu: `sudo apt install build-essential cmake`; em um Mac: `xcode-select --install`, depois `brew install cmake`). Em um Mac, ele é compilado para a GPU do Mac (Metal).
  - Um whisper.cpp seu no computador (um compilado para a sua GPU, por exemplo) é usado como está.
  - **Uma GPU NVIDIA** no Linux: o whisper.cpp não tem uma versão pronta para ela, então, quando o ditado já funciona no processador, o app compila uma para a GPU em segundo plano, com o CUDA toolkit da NVIDIA (`nvcc`).
    - Uma barra mostra o andamento (leva de 5 a 20 minutos); nesse meio-tempo o ditado funciona no processador e, depois, na GPU.
    - Sem o toolkit, um aviso informa isso, com **Verificar de novo** para quando você o tiver instalado; se a compilação falhar, o motivo aparece com **Tentar de novo**, e o ditado continua no processador.
  - Quando está pronto: "Pronto: whisper.cpp … com o modelo Base. Sua voz fica aqui.", e abaixo o que ele usa para rodar, como o whisper.cpp informou na última vez que rodou (ele testa um segundo de silêncio assim que fica pronto): "Roda na GPU: Apple M2 Pro (Metal)." ou "Roda no processador desta máquina."
  - Se a GPU falhar (por falta de memória, por exemplo), aquela gravação é feita no processador, o aviso diz o motivo, e a GPU é tentada de novo alguns minutos depois. **Testar** verifica se ele responde e com que velocidade. Se algo falhou, o motivo aparece com **Tentar de novo**.
  - Escolher outro modelo enquanto o reconhecimento está ativado baixa esse modelo.
- **Um serviço**: qualquer serviço com o endereço de transcrição de fala da OpenAI (`/audio/transcriptions`): a própria OpenAI, ou um servidor na sua rede (Speaches, LocalAI, o servidor do whisper.cpp, um em uma GPU). As gravações são enviadas a ele.
  - **Configurar** (depois **Editar**) na linha do serviço abre um formulário: **Endereço** (como `https://api.openai.com/v1`), **Chave de API** (a maioria dos servidores na sua rede não precisa de nenhuma) e **Modelo** (`whisper-1`, a menos que você indique outro).
  - **Salvar e ativar** (depois **Salvar**); **Testar** na linha dele depois de ativado; e **Remover a chave** no menu **⋯** dele quando uma chave estiver salva. Depois que um serviço está salvo, escolher **Um serviço** de novo muda para ele na hora.

Os modelos que o whisper.cpp pode usar nesta máquina:

| Modelo | Tamanho | Como ele ouve |
| --- | --- | --- |
| **Minúsculo** | 74 MB | O mais rápido; entende errado uma palavra de vez em quando |
| **Base** (o padrão) | 141 MB | Rápido e bom o bastante para a maioria dos ditados |
| **Pequeno** | 465 MB | Ouve melhor; alguns segundos por frase em uma CPU |
| **Médio** | 1,4 GB | Ouve melhor de todos; lento sem uma CPU rápida |

Um grupo, **Nesta máquina**, com o seu tamanho total, lista o que o whisper.cpp deixou neste computador: o próprio whisper.cpp ("compilado aqui para Metal" ou "para CUDA" quando o app o compilou para uma GPU) e cada modelo com o seu tamanho, o que está em uso marcado como "em uso".

Seus menus:

- O menu **⋯** de um modelo tem **Remover** (remover o que está em uso desativa o reconhecimento no servidor, depois que você confirma).
- **Remover tudo**, no menu **⋯** do próprio grupo, remove o whisper.cpp e seus modelos; aparece enquanto o reconhecimento no servidor está desativado ou usa um serviço.

### Leitura em voz alta

**[Leitura em voz alta](/settings?s=voice&find=Read%20aloud)**: o alto-falante em uma resposta a lê para você, sem o código dela. Cada navegador guarda a sua própria voz e velocidade (o (i) do grupo diz isso).

- **Voz**: **Automático** (a voz do navegador para o idioma que você fala), ou qualquer voz que este navegador tenha, com as do seu idioma primeiro. Cada uma informa o seu idioma e "online" quando precisa de internet.
- **Velocidade**: de 0,5× a 2×.
- **Experimentar**: **Ouvir um exemplo** lê uma frase com essa voz e velocidade.

Se o navegador não consegue ler texto em voz alta, a seção avisa.

## Ouvir uma resposta em voz alta

1. Aponte para uma resposta: um alto-falante aparece no canto superior direito dela, ao lado do botão de copiar.
2. Clique nele. Uma barra acima da caixa de mensagem mostra **Lendo em voz alta**, qual parte de quantas e as primeiras palavras da resposta.
3. Pause e retome a leitura pela barra, ou pare ali mesmo ou com o alto-falante.

![A barra acima da caixa de mensagem que diz Lendo em voz alta, com a parte em que está e as primeiras palavras da resposta](images/documents-voice-readaloud.webp)

Ele lê a resposta como palavras simples: o código é deixado de fora, os links são lidos pelas suas palavras, os endereços web pelo seu site e as tabelas linha por linha. Começar outra resposta interrompe a primeira, e sair da conversa interrompe a leitura. O alto-falante aparece quando você aponta com o mouse; no celular, o modo mãos livres lê as respostas para você ("Leia a resposta para mim").

## Conversar com o app com mãos livres

O modo mãos livres é para quando você não pode olhar para a tela, como ao caminhar: você fala, o app faz e diz o que fez, e depois volta a ouvir. Ele começa sessões, passa suas palavras para elas, diz como elas estão indo, responde às aprovações delas e lê os resultados para você.

![A tela de mãos livres: a sessão que ele acompanha, o grande botão redondo dizendo Ouvindo e o que ele ouviu](images/documents-voice-handsfree.webp)

### Começar e encerrar

- Em uma sessão, o botão de fones de ouvido na caixa de mensagem (**Mãos livres**, ao lado do microfone) o abre, acompanhando essa sessão.
- Na página inicial, o mesmo botão o abre sem acompanhar nenhuma sessão em particular.
- Na caixa de busca (Ctrl+K, ⌘K em um Mac), a ação **Conversar com mãos livres** também o abre.

Ele ocupa a tela toda, diz "Estou ouvindo" e pede ao dispositivo que mantenha a tela ligada enquanto estiver aberto. No alto você vê a sessão que ele acompanha (ou "Fale com o Hydor"). Abaixo você vê o que ele ouviu, entre aspas, e a resposta dele.

O grande botão redondo mostra o que ele está fazendo: **Ouvindo…**, **Trabalhando nisso…**, **Falando** ou **Em pausa: toque para ouvir**.

- Toque no botão redondo enquanto ele fala para interrompê-lo; toque nele em outros momentos para pausar ou continuar ouvindo.
- Para encerrar, diga "Tchau" (ou "Até logo", "Isso é tudo", "Parar de ouvir", "Encerrar mãos livres", "Sair"), ou toque na cruz no canto superior direito.

### O que você pode dizer

- **Começar uma sessão**: "Comece uma sessão para planejar o meu fim de semana em Creta". Ela começa como a página inicial começaria: com o programa, o modelo, o esforço, as permissões, o agente e o projeto que você escolheu por último lá, em uma nova pasta de tarefa (ou na pasta que você escolheu por último lá). A partir daí, ele acompanha essa sessão.
- **Dizer algo a uma sessão**: "Diga a ela para usar unidades métricas". As palavras vão para a sessão que ele acompanha, como a sua mensagem.
- **Perguntar como estão as coisas**: "Como estão as minhas sessões?". Ele diz o que está em andamento, o que precisa de você e o que ele pergunta, e o que terminou há pouco.
- **Ouvir o resultado**: "Leia a resposta para mim". Ele diz a última resposta da sessão que acompanha (ou, quando não acompanha nenhuma, da sessão mais ocupada ou mais recente). Uma resposta longa vem resumida, em três a cinco frases; quando o app é exibido em outro idioma que não o inglês, toda resposta vem resumida nesse idioma.
- **Responder a uma aprovação**: "Aprovar" ou "Recusar", quando a sessão que ele acompanha (ou, quando não acompanha nenhuma, qualquer sessão) espera um simples sim ou não. Uma pergunta, um plano ou um formulário precisa ser respondido na tela, e ele avisa isso.
- **Parar o trabalho**: "Pare" interrompe o que a sessão que ele acompanha está fazendo (não encerra o modo mãos livres).
- **Mudar**: diga o nome de outra sessão ("Vamos falar sobre a viagem a Creta") e ele passa a acompanhar essa.
- Pergunte sobre o app, ou qualquer outra coisa: ele responde de forma breve, ou pergunta de volta quando não tem certeza.

### O que ele diz por conta própria

- Quando a sessão que ele acompanha termina: "… terminou. Diga “leia” para ouvir a resposta."
- Quando qualquer sessão precisa de você: "… precisa de você: …", depois "Diga aprovar ou recusar" para um simples sim ou não, ou "Responda na tela". Em seguida ele passa a acompanhar essa sessão, de modo que "Aprovar" a responde.
- Quando qualquer sessão para com um erro: "… parou com um erro."

Ele para de ouvir para dizer isso e depois volta a ouvir. Sessões em suas outras máquinas não são anunciadas.

### Bom saber

- O modelo auxiliar entende o que você diz ([Configurações → Agentes → Modelos → Modelo auxiliar](/settings?s=models&find=Helper%20model)). Se ele não puder ser alcançado, palavras simples ainda funcionam: "status", "aprovar" ou "sim", "recusar" ou "não", "parar", "ler", "começar …"; qualquer outra coisa vai para a sessão que ele acompanha, ou começa uma nova sessão quando não acompanha nenhuma.
- Ele responde no idioma em que o app é exibido (Configurações → Geral → Idioma) e escuta no idioma que você fala (Configurações → Voz), ou, na falta dele, no idioma do app.
- Ele fala com a voz e a velocidade de [Leitura em voz alta](/guide/documents-voice#read-aloud).
- Ele precisa de um navegador que leia em voz alta e de um meio de escutar: o reconhecimento de fala do próprio navegador (Chrome, Edge, Safari) ou o reconhecimento de fala no servidor. Os fones de ouvido só aparecem onde ele pode funcionar.
  - Com o servidor, cada coisa que você diz termina após um segundo e meio de silêncio (meio minuto no máximo), e ele volta a ouvir após 15 segundos de silêncio.
- Se o microfone não está permitido ou não existe, ele avisa uma vez e fica em pausa: permita-o no navegador e toque para ouvir.

## Pergunte a um agente

- “Como faço para caber uma página inteira de PDF na tela?”
- “Preencha o formulário ~/Downloads/visa-application.pdf com meus dados do meu perfil e me pergunte o que faltar.”
- “Escreva a data de hoje e meu nome nas linhas de ~/Documents/permission-slip.pdf e marque Sim.”
- “Tire as páginas 3 a 5 de ~/Documents/contract.pdf e coloque em um arquivo separado.”
- “Revise o código em `src/app.ts:42` e me diga o que ele faz.”
- “Configure agora as sugestões de palavras, antes de eu digitar, e me avise quando estiverem prontas.”
- “Faça as sugestões de palavras mostrarem só as que você tem mais certeza, e não a próxima palavra.”
- “Impeça as sugestões de palavras de aprenderem com as respostas dos agentes e faça com que aprendam só quando eu pedir.”
- “Pause o aprendizado das sugestões de palavras e retome hoje à noite.” / “Pare o aprendizado que está em andamento.”
- “O aprendizado das sugestões de palavras está usando a placa de vídeo? Se não, por quê?” / “Faça as sugestões de palavras aprenderem só no processador.”
- “O modelo de linguagem das sugestões de palavras está rodando? Se não, por quê?”
- “Desative as sugestões de palavras só neste navegador.”
- “Quantas teclas as sugestões de palavras já me pouparam?” / “Quantos erros de digitação eu corrigi com Tab?”
- “Pare de marcar erros de digitação, mas mantenha as palavras em cinza.” / “Não sugira palavras dentro de um texto.”
- “Ative Corrigir frases inteiras nas sugestões de palavras.” / “Dá para corrigir frases inteiras neste computador? Se não, por quê?”
- “Esqueça as palavras que eu pedi para manter como digitei.”
- “As sugestões de palavras já ajustaram ao meu jeito de escrever o nível de certeza necessário?”
- “Ative o reconhecimento de voz neste computador, com o modelo Small.”
- “Use meu servidor de fala em http://192.168.1.20:8000/v1 para ditado, com o modelo whisper-large-v3.”
- “Quais modelos whisper estão neste computador e quanto espaço ocupam? Remova os que não estão em uso.”
- “O ditado roda na minha GPU? Se não roda, por quê?”
- “Quais modelos de imagem os agentes usam agora para a maioria das imagens e para as simples, e quanto custa, mais ou menos, uma imagem com cada um?”
- “Troque o modelo de imagem da maioria das imagens pelo mais barato que consegue editar imagens.”
- “Use o Recraft V4.1 Flash para imagens simples.”
- “Configure as ferramentas de imagem neste computador.”
- “As ferramentas de imagem rodam na placa de vídeo daqui? Se alguma roda na CPU, por quê?”
- “Faça um ícone plano de uma bicicleta em #0f766e e #f59e0b, como um desenho que continua nítido.”
- “Faça um gráfico de ~/data/sales.csv com barras mensais, 2025 contra 2026, e destaque o salto da primavera.”
- “Encontre três fotos gratuitas dos bondes de Lisboa para meus slides de viagem, com os créditos.”
- “Tire o fundo de ~/Pictures/mug.jpg.”
- “Apague o homem à esquerda de beach.jpg; se ficar borrado, peça a um modelo de imagem que faça isso.”
- “Corte ~/Pictures/team.jpg em 16:9, deixe a imagem um pouco mais clara e desfoque os rostos ao fundo.”
- “Corte demo.mp4 na parte de 0:12 a 0:40, coloque ‘Our new app’ sobre o início e faça também um GIF dela.”
- “Tire os ‘hum’ e as pausas longas de interview.m4a, reduza o chiado de fundo e deixe o volume como o de um podcast.”
- “Impeça os agentes de criarem imagens.”
- “Quais modelos de vídeo geram som e quanto custa um segundo com cada um?”
- “Faça os agentes usarem o Kling para vídeos.”
- “Impeça os agentes de criarem vídeos.”
- “Qual modelo de música os agentes usam e quanto custa uma música?”
- “Use o ElevenLabs v3 para narrações, com a voz George.”
- “Impeça os agentes de criarem áudio.”
