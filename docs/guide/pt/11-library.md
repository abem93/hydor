# Páginas, documentos e imagens

Os agentes podem responder com uma página em vez de texto simples: um relatório, um gráfico, uma tabela para comparar opções ou uma pequena ferramenta, como um acompanhamento ou uma lista de verificação. Eles também fazem slides, documentos, planilhas, documentos LaTeX, notebooks e diagramas que você edita como no PowerPoint, Word, Excel, Overleaf, Jupyter ou draw.io.

O que você mantém fica nos arquivos do projeto (os detalhes do projeto → **Arquivos**), junto com as imagens, os vídeos, os sons e as páginas da web que você manteve. Este tópico trata de acompanhar uma página enquanto ela é escrita, alterar e manter uma página, imagens, vídeos e sons, criar os seus próprios, designs, diagramas, painéis, slides, exportação, pedir alterações a um agente e publicação.

![A aba Arquivos de um projeto, na página dele: seus documentos, slides e imagens como blocos entre os arquivos da pasta](images/library.webp)

## Páginas na conversa

Quando uma imagem diz mais do que palavras, um agente mostra uma página: um relatório, um gráfico, uma tabela, um diagrama, um protótipo ou opções para escolher. Qualquer agente do app pode fazer isso; peça com palavras simples (“mostre isso como um gráfico”, “compare os três notebooks em uma tabela”). Um único gráfico, diagrama ou imagem costuma vir na própria resposta (veja [Matemática, diagramas, figuras e imagens nas respostas](/guide/sessions#maths-diagrams-figures-and-pictures-in-replies)).

Em uma tela larga, a página abre ao lado da conversa assim que o agente começa a escrevê-la (veja [Acompanhe uma página enquanto ela é escrita](#watch-a-page-as-it-is-written)), e a conversa mantém um pequeno cartão para ela: o título, o que ela é (“Uma página · 24 KB”, “Nos arquivos de Tese · versão 2”) e **Abrir**, ou **Ao lado** para a que está sendo mostrada ali. Clique em um cartão para mostrar a página dele ao lado da conversa.

Quando uma rodada cria ou altera várias páginas ou documentos, nenhum abre sozinho: cada um espera atrás do seu cartão.

Em uma janela mais estreita, em um celular ou com o painel ao lado da conversa fechado, a página fica na resposta, com a largura da conversa, e cresce para caber o que contém. Uma página alta para na metade da altura da janela, para que a conversa ao redor continue à vista, e mostra **Ver a página inteira** na borda inferior (os slides sempre aparecem inteiros). A barra acima da página tem:

- o título da página.
- **Manter**: mantém a página nos arquivos de um projeto (veja [Mantenha uma página](#keep-a-page)).
- **Editar** (o lápis): abre a página para alterá-la (veja [Altere uma página você mesmo](#change-a-page-yourself)).
- **Salvar como arquivo** (o ícone de download): salva a página como um arquivo `.html` que você pode abrir em qualquer navegador, com a aparência já pronta.
- **Tela cheia** (o ícone de expandir): abre a página sobre o app. Pressione Escape, toque no botão de fechar (✕) ou clique ao lado dela para fechar.

Uma página roda em um quadro próprio, separado do app: ela não consegue acessar o app, seus arquivos nem a sua conta. Ela pode carregar da web bibliotecas de gráficos e outras.

As imagens que um agente faz para uma página (uma imagem, um desenho, um gráfico, uma foto livre) ficam dentro da própria página, reduzidas quando este computador consegue (uma página pode ter até 2 MB no total), para aparecerem onde quer que a página abra.

Um vídeo do seu dispositivo, um que você manteve ou um feito com IA é guardado pelo app e toca na página onde quer que ela abra (no endereço próprio dele e também publicado); uma página também mostra vídeos do YouTube e do Vimeo pelo endereço deles.

As páginas parecem parte do app: os agentes as fazem no tema dele, claro ou escuro como o app está, com as cores do seu tema (inclusive as suas próprias) e a fonte do app, e uma página aberta muda junto quando você troca de tema. Uma página escrita com aparências própria para claro e escuro mostra a do tema em que o app está, seja qual for a configuração do seu dispositivo.

Peça outra aparência quando quiser: “nas cores da nossa marca”, “uma página escura com detalhes em neon”.

Os slides que um agente faz aparecem na conversa como uma apresentação: clique no slide ou nas setas dele para avançar, no botão de grade para ver todos os slides e no botão de tela cheia para apresentá-los ([Slides](#slides)).

Se você compartilhar a sessão com um link somente leitura, a pessoa também vê as páginas dela, mas não pode mantê-las nem alterá-las, e o que ela escolher nelas não vai a lugar nenhum ([Compartilhe um link somente leitura](/guide/sessions#share-a-read-only-link)).

## Acompanhe uma página enquanto ela é escrita

Enquanto um agente escreve uma página, você a vê crescer: títulos, depois o texto, as tabelas e os cartões, conforme chegam. Até ela ter algo para mostrar (os estilos de uma página muitas vezes vêm primeiro), a marca do app e “Escrevendo a página…” ficam no lugar dela. Em uma tela larga (1.100 pixels ou mais), ela abre sozinha em um painel ao lado da conversa, para a sessão que está na tela.

A linha de cima do painel diz **Escrita** com o quanto já chegou; o botão de código ao lado mostra o HTML da página chegando, e o botão do olho volta para a página. Em uma janela mais estreita, ou em um celular, a página cresce no cartão dela na conversa. Os scripts dela esperam até a página estar completa; então ela é executada.

O painel também abre para um arquivo HTML que um agente escreve de uma vez (o `index.html` de um site estático, por exemplo), com as imagens e os estilos da pasta do arquivo.

Um documento, slides, uma planilha ou um documento LaTeX cresce do mesmo jeito enquanto um agente o escreve, no painel (no editor próprio dele) e, se você o tiver aberto em página própria, também ali; em um celular, ou em uma janela estreita, **Abrir** na linha dele na conversa o mostra sobre tudo.

Sob o título, “Um agente está escrevendo uma nova versão” e um ponto indicam que isso está acontecendo; enquanto isso o documento fica somente leitura (a barra de ferramentas esmaecida), e o cursor do agente, com uma pequena bandeira **Agente**, mostra onde as palavras dele estão chegando, mantido à vista a menos que você role para longe.

Um documento longo escrito de novo continua como estava e só se move o que muda: as palavras novas assumem o lugar das antigas conforme chegam.

Nos slides, o slide que está sendo escrito fica à vista, com uma caixa em volta da parte que está sendo escrita; em uma planilha, a célula que está sendo escrita fica numa caixa, com as fórmulas calculadas conforme chegam; o código-fonte de um documento LaTeX cresce, e as páginas dele são compostas depois que ele é salvo.

Quando o salvamento do agente termina, a versão dele toma o lugar do que você acompanhou; se falhar ou se você o interromper, a página continua como estava. As alterações suas ainda não salvas ficam como estão: uma nota diz que um agente está escrevendo uma nova versão, e elas continuam sendo suas até você salvá-las.

Se você estiver no meio de uma digitação quando ele começar (as palavras de um slide, uma célula, um comentário), a versão do agente espera até você terminar, e o que você digitou conta como uma alteração sua. Um agente que trabalha em etapas (uma seção, alguns slides ou algumas células por vez) mostra cada etapa aqui conforme ela chega.

Um documento que o agente cria como arquivo também abre no painel: um arquivo Markdown, um arquivo Word, Excel ou PowerPoint, um PDF, um arquivo LaTeX, uma tabela CSV ou TSV, um notebook ou um e-book, seja porque o agente o escreveu, seja porque um comando dele o criou, seja porque ele o entregou.

Um arquivo Markdown, LaTeX, CSV ou TSV que o agente escreve de uma vez aparece conforme o texto chega (o Markdown como ficará), sob **Escrita** e o quanto já chegou; qualquer outro arquivo aparece quando já está pronto.

Daí em diante o painel mostra o arquivo como a janela de arquivos mostra, para ler, alterar e salvar ([Visualize um documento no visualizador de arquivos](/guide/documents-voice#preview-a-document-in-the-file-viewer)), e incorpora cada alteração que o agente faz nele assim que ela chega. Um documento em várias formas conta como um só: o `report.md` que um agente escreveu e o `report.pdf` que ele fez a partir dele, ou um documento que o app mantém e o PDF exportado dele.

O painel mantém o que você acompanhou; só um arquivo cede lugar, a outra forma dele que o agente entrega.

Peça ao agente para alterar uma página ou um documento que está aberto, ao lado da conversa ou em tela cheia, e você vê a alteração sendo feita ali, nessa rodada ou em qualquer rodada posterior, quer os documentos abram sozinhos quer não:

- Um documento, slides, uma planilha, um documento LaTeX ou um diagrama que o app mantém mostra a nova versão conforme ela chega, como acima.
- Uma página mostrada ou salva de novo mostra a nova versão conforme é escrita, no lugar da antiga.
- Em um arquivo Markdown, cada edição aparece no lugar conforme o agente a escreve: a parte que está sendo alterada fica iluminada na cor do agente com a bandeira **Agente** (antes, uma caixa tracejada em volta das palavras que ele está prestes a alterar), mantida à vista a menos que você role para longe, e a luz some quando a alteração entra no arquivo.
  - A linha de cima do arquivo diz **Alterando** enquanto isso. Uma alteração que chega de uma vez (de um agente que entrega as edições inteiras, ou de um comando) fica iluminada por um instante onde caiu, sem a bandeira.
- Em um arquivo LaTeX, o código-fonte mostra cada edição conforme ela é escrita, com o cursor do agente; em um arquivo HTML, a página a mostra.
- Um arquivo Word ou Excel, ou uma tabela CSV, que o agente altera com os comandos dele mostra cada alteração depois que ela é feita, onde você estava lendo.

As alterações suas ainda não salvas ficam como estão. Um arquivo aberto na janela sobre a conversa (**Abrir** no cartão dele) mostra as edições do agente do mesmo jeito.

O painel abre sozinho para uma página ou um documento por vez: o primeiro que uma rodada cria ou altera, quer você tenha pedido, quer o agente o tenha feito por conta própria.

Se o agente passar a criar ou alterar um segundo na mesma rodada, o painel volta ao que mostrava antes (ou fecha), e nada mais abre sozinho nessa rodada: cada página e cada documento tem o seu cartão na conversa, que o abre ao lado.

Uma página com o mesmo título de uma que a rodada já criou é essa mesma página de novo, não uma segunda: um agente que escreve um protótipo em um arquivo HTML para conferi-lo e depois o mostra a você fez uma página só, e o painel passa para a que ele mostra.

Um painel que você fecha continua fechado pelo resto da rodada, e o que ele mostrava não abre sozinho de novo, nessa rodada ou em uma posterior, até o agente começar a escrevê-lo ou editá-lo outra vez. Um painel que guarda alterações suas ainda não salvas fica como está.

```mermaid
flowchart TD
  A[Um agente começa a escrever uma página ou um documento] --> B{Janela com 1.100 pixels de largura ou mais e o painel não está fechado?}
  B -- não --> C[Ela cresce no cartão dela na conversa]
  B -- sim --> D{É o primeiro desta rodada?}
  D -- sim --> E[Abre ao lado da conversa conforme é escrito]
  D -- não --> F[O cartão dele espera você abri-lo ao lado]
  E --> G[Um segundo na mesma rodada: o painel volta ao que mostrava antes]
  G --> F
```

- Arraste a borda esquerda do painel para deixá-lo mais largo ou mais estreito; o app lembra a largura neste dispositivo.
- Quando uma conversa tem várias páginas, clique no título da página no painel para trocar de página.
- **Tela cheia** (o ícone de setas, à esquerda de **Mais**) mostra a página ou o documento sobre o app inteiro; **Mostrar ao lado da conversa**, no lugar dele ali, o coloca de volta. Ele abre de novo no lugar para onde vai, então as alterações suas ainda não salvas são salvas antes, quando você disser que sim (para um arquivo, você é perguntado antes de elas serem descartadas).
- **Mais** (⋯) no painel tem **Abrir em página própria** (uma página salva), **Mostrar em Arquivos** (um arquivo HTML), **Mostrar no Finder**, **Mostrar no Explorador de Arquivos** ou **Mostrar na pasta** (no app para computador; veja [Trabalhe com arquivos e pastas](/guide/files-git#work-with-files-and-folders))
  - **Salvar como arquivo** (ou, para uma página salva ou slides, **Baixar como** PDF, documento Word, arquivo PowerPoint ou página da web)
  - **Abrir documentos aqui conforme são escritos**: desative, e as páginas e os documentos esperam você abri-los a partir dos cartões deles.
  - Para um arquivo, **Mais** tem **Abrir em Arquivos**, o mesmo interruptor, **Começar uma sessão com ele**, adicioná-lo a um projeto, **Manter uma cópia** e **Copiar caminho**.
- Os slides abrem no painel no editor de slides ([Edite slides](#edit-slides)).
- ✕ fecha o painel. **Detalhes** no cabeçalho da sessão abre os detalhes da sessão no lugar dele.

## Altere uma página você mesmo

Qualquer página que um agente mostra ou salva, qualquer página que você manteve e qualquer arquivo HTML que um agente escreve pode ser alterado, de três maneiras. Escolha uma com os botões no alto da página (no painel ao lado da conversa eles são ícones: o olho, o lápis e o sinal de código):

![Uma página aberta em Editar: uma tabela selecionada, com a barra dela por cima e a aba Parte à direita](images/library-edit.webp)

- **Usar**: a página em si, funcionando: digite nos campos, marque as caixas, escolha as opções.
- **Editar**: altere a página clicando nela. Os scripts dela ficam retidos enquanto você faz isso, para que a página fique parada.
- **Código**: o HTML dela, com a página ao lado (abaixo dele em um painel estreito) mostrando suas alterações um instante depois de você digitar.

Ao lado deles, os botões de tela mostram a página como em um **Computador**, um **Tablet** ou um **Telefone** (no painel e em uma janela estreita, um botão só com um menu), e o campo **Largura** dá a ela qualquer largura que você digitar, de 240 a 3.000 pixels.

O botão de zoom (**Ajustar**, ou **50%** a **200%**) deixa a página maior ou menor para olhar: **Ajustar** mostra o máximo que o espaço permite, e, com zoom além do espaço, a página rola para os lados. Em **Editar**, Ctrl+roda do mouse sobre a página, Ctrl+= e Ctrl+- aumentam e diminuem o zoom, e Ctrl+0 volta para **Ajustar**.

Uma página abre com a largura que o espaço permite; a largura de um tablet ou de um celular, uma largura sua e o zoom valem enquanto a página está aberta. Em **Editar**, o que você altera com um tablet ou um celular escolhido vale para esse tamanho de tela ([Altere para celulares e tablets](#change-it-for-phones-and-tablets)).

### Editar com cliques

1. Clique em uma parte da página: um título, um parágrafo, uma imagem, um card, uma tabela. Ela recebe uma moldura com o nome dela (“Título 2”, “Imagem”, “Card”) e uma pequena barra ao lado.
2. Clique nela de novo (ou dê um duplo clique) para escrever nela: o cursor vai para onde você clicou. Enquanto você escreve, um clique em outras palavras continua a escrita ali.
   - Selecione algumas palavras e uma barra sobre elas mostra o tipo de bloco em que estão (**Texto**, **Título 1**, **Lista com marcadores**…, para transformá-lo em outro), **Negrito**, **Itálico**, **Sublinhado**, **Tachado**, **Código** (Ctrl+E), **Cor e destaque** (uma cor para as palavras ou uma atrás delas), **Transformar em link** (Ctrl+K), **Não é um link**, **Palavras simples** e **Concluído**.
   - No celular, a barra aparece assim que você começa a escrever. Esc para de escrever e seleciona o bloco.
   - Um link que você digita como `example.com` leva a esse site (`https://` é colocado na frente), um endereço de e-mail vira um link de e-mail e um número de telefone vira um link de chamada; um endereço que executaria código (`javascript:`) ou mostraria um arquivo (`data:`) é recusado, e o campo avisa isso.
3. A barra ao lado de uma parte selecionada:
   - **Arraste a alça** (⠿) para mover a parte para outro lugar no fluxo da página. Uma linha mostra onde ela vai ficar: na horizontal quando as partes estão uma sob a outra, ao longo do lado daquela ao lado da qual ela vai ficar quando estão em uma linha ou em uma grade. Segure Ctrl, ou ⌥ no Mac, para soltar uma cópia.
   - **Clique nela** para abrir o menu da parte (o mesmo que o clique com o botão direito abre, e o ⋮⋮ ao lado de um bloco, mais abaixo). Ele tem:
     - **Escolher a parte ao redor** (Esc faz o mesmo), **Alterar as palavras**, **Mover para cima** e **Mover para baixo**, **Duplicar** (Ctrl+D) e **Excluir** (a tecla Delete).
     - **Editar imagem** para uma imagem (**Editar vídeo** para um vídeo do seu dispositivo, um que você guardou ou um feito com IA: [Editar imagens e vídeos](#edit-pictures-and-videos)).
   - **Arraste as alças pequenas** em qualquer lado ou canto para deixá-la mais larga ou mais alta. Shift mantém a proporção. O que você arrasta é a borda que você vê: o preenchimento e a borda ficam dentro do tamanho, e uma parte em uma linha de irmãs mantém o tamanho que você der.
   - **Suas bordas se encaixam** nas bordas e nos tamanhos das partes ao redor, com guias rosa e o tamanho em uma pequena etiqueta. Segure Alt (⌘ no Mac) para dimensionar sem encaixar.

As teclas funcionam como em outros editores: Ctrl+C, Ctrl+X e Ctrl+V copiam, recortam e colam a parte selecionada (também em outra página, enquanto o app estiver aberto); Ctrl+G a envolve em um bloco e Ctrl+Shift+G tira o que há dentro dele; as setas selecionam a parte acima, abaixo, ao redor ou dentro; Alt+↑ e Alt+↓ a movem.

Ctrl+C, Ctrl+X e Ctrl+V também alcançam a área de transferência do sistema (a parte vai para lá como HTML e como texto, então pode ser colada em outros apps e, de volta em uma página, como a mesma parte), Ctrl+A seleciona todas as partes da página (Delete tira todas elas, em um único passo) e as setas movem uma parte posicionada em vez de selecionar a vizinha (abaixo).

O botão de teclado no fim da barra sobre a página (ou Ctrl+Shift+/) lista todas as teclas, com um campo para encontrar uma.

Use **Clique com o botão direito** em uma parte para selecioná-la e abrir o menu dela (Shift+clique com o botão direito deixa o menu do próprio navegador, para a ortografia; a tecla de menu ou Shift+F10 o abre na parte selecionada; no celular, mantenha a parte pressionada ou toque na alça dela).

É o menu do bloco com o que está sob o ponteiro no topo: para um link, **Abrir o link**, **Alterar o link** e **Remover o link**; para uma imagem, **Substituir a imagem**, **Editar imagem** e **Descrição**.

Para qualquer parte, **Posicionar livremente** (ou, depois de posicionada, **De volta ao fluxo**, **Trazer para frente** e **Enviar para trás**); depois **Transformar em**, **Cor**, **Duplicar**, **Mover para cima**, **Mover para baixo**, **Recortar**, **Copiar**, **Colar**, **Excluir**, **Comentar** e **Pedir ao agente**. Enquanto você escreve, ele começa com as opções próprias das palavras: **Recortar**, **Copiar**, **Colar**, **Colar sem formatação**, **Selecionar tudo**, **Link**, **Negrito** e **Itálico**.

Na própria página, fora de uma parte, ele oferece **Colar** e **Selecionar todas as partes**.

**Posicionar livremente**, nesse menu ou em **Posição** na aba **Parte** (**Posicionar livremente e depois arrastar**), faz de uma parte uma que é movida a partir de onde a página a coloca, sem nada pular; arraste-a pela alça, ou pressionando nela, e ela vai para onde o ponteiro for.

Ela encaixa suas bordas e seu meio nos das partes ao redor, da caixa em que está e da página, com linhas rosa finas entre eles e as distâncias em pequenas etiquetas, e adota o mesmo espaço que as partes ao lado têm entre si.

Shift mantém o movimento reto, Alt (⌘ no Mac) desativa o encaixe, e Ctrl (⌥ no Mac) arrasta uma cópia e deixa a parte onde estava. As setas movem uma parte posicionada em um pixel, Shift em dez, e uma sequência de pressionamentos é um único passo para desfazer.

O que ela escreve são os números que **Posição** já tem (**A partir do topo**, **A partir da esquerda**…), que você ainda pode digitar; **De volta ao fluxo** os remove.

Uma parte que **Fica fixa ao rolar** é arrastada da mesma forma até onde deve ficar fixa na tela: o que muda é o **A partir do topo** dela (ou o **Da parte de baixo**, quando é esse que ela tem), e ela se encaixa no topo, no meio e na parte de baixo da tela e logo abaixo de uma parte que fica na tela, como um cabeçalho.

Até você rolar, ela fica onde cai na página, e um contorno rosa tracejado mostra onde ela vai ficar fixa. ↑ e ↓ movem o ponto em que ela fica fixa (← e → só em uma caixa que rola para os lados), e **De volta ao fluxo** faz com que ela pare de ficar fixa.

**Localizar e substituir**: Ctrl+F abre uma barra sobre a página para encontrar palavras (Enter para a próxima ocorrência, Shift+Enter para a anterior; **Diferenciar maiúsculas de minúsculas**, **Palavras inteiras** e **Expressão regular**); Ctrl+H adiciona **Substituir por**, **Substituir** e **Substituir tudo**. Cada ocorrência é destacada e a que está à vista, com mais força. Só as palavras mudam: as tags, as classes e os endereços de uma parte nunca mudam, e **Substituir tudo** é um passo para desfazer.

No celular, toque em uma parte para selecioná-la e toque nela de novo para escrever. As abas abaixo da página (**Parte**, **Camadas**, **Página**) abrem uma gaveta com o que você pode alterar; a seta a recolhe, e ela se recolhe sozinha enquanto você digita.

**Adicionar** coloca uma nova parte depois da selecionada, dentro dela ou no final da página (escolha onde com **Colocar**: **Depois dele**, **Dentro dele** ou **No final**). Ele lista:

- **Básicos**: um título, um texto, um botão, um link, uma imagem, uma lista, uma lista de tarefas, um destaque, uma citação, um divisor, um espaço vazio.
- **Layout**: uma seção, duas ou três colunas, um card, cards, uma tabela, números, um bloco expansível, um sumário, um campo.
- **Seções**, prontas: uma introdução, recursos, preços, passos, perguntas, elogios, uma chamada para ação, um formulário de contato, um rodapé.

As palavras dele já vêm prontas para você digitar por cima, quando faz sentido. **Adicionar um bloco feito com IA**, abaixo delas, faz um agente criar um dos tipos de bloco que ele conhece (uma tabela de preços, perguntas e respostas, uma equipe) onde **Colocar** indica ([Feito com IA a partir de um tipo](#made-with-ai-from-a-kind)).

**Desfazer** (Ctrl+Z) e **Refazer** (Ctrl+Shift+Z) percorrem suas alterações. Enquanto você escreve, Ctrl+Z desfaz primeiro as últimas palavras que você digitou, depois cada alteração anterior, um bloco por vez, e o cursor volta para onde estava.

### Escrever como no Notion

Quando você escreve em um parágrafo, um título ou uma lista, as palavras fluem de bloco em bloco como no Notion ou em um processador de texto:

- **Enter** no fim de um bloco cria o próximo e coloca o cursor nele: um parágrafo depois de um título, o próximo item em uma lista. Enter no meio divide o bloco em dois; Enter em um item vazio sai da lista. **Shift+Enter** é uma quebra de linha no mesmo bloco.
- **Backspace** no início de um bloco o une ao bloco anterior (um bloco vazio some).
  - No início de um item de lista, ele primeiro sobe o item um nível, ou o tira da lista.
  - No início de uma citação, um destaque, um bloco expansível ou um código, ele o transforma em parágrafo.
  - No início de um bloco depois de uma imagem ou de uma linha horizontal, ele seleciona essa parte, de modo que outro Backspace a exclui.
- **↑** e **↓** na primeira ou na última linha continuam para o bloco acima ou abaixo; **Tab** e **Shift+Tab** aninham um item de lista sob o anterior e o tiram de lá. Tab em um parágrafo (ou qualquer bloco) logo depois de uma lista o coloca sob o último item da lista, como no Notion; Shift+Tab o tira de lá.
- Um bloco vazio mostra uma dica discreta (“Pressione ‘espaço’ para a IA, ‘/’ para comandos”, “Título 1”, “Tarefa”, “Lista”) que nunca faz parte da página. Espaço em uma linha vazia pede à IA que escreva ali ([Escrever com IA](#write-with-ai)).
- Clique abaixo do último bloco para começar um novo parágrafo no final; o **+** sob o último bloco faz o mesmo e lista os blocos que você pode adicionar.
- As tarefas são marcadas também em **Editar** (um clique na caixa), e a página guarda a marca; o triângulo de um bloco expansível o abre ou o recolhe. Em **Usar**, as tarefas são marcadas e os blocos expansíveis abrem e recolhem como em qualquer lugar.

O Markdown funciona enquanto você digita: "# ", "## " e "### " no início de um parágrafo criam títulos, "- " ou "* " uma lista com marcadores, "1. " uma lista numerada, "[] " uma tarefa, "> " uma citação, "```" um bloco de código e "---" uma linha horizontal. \*\*negrito\*\*, \*itálico\*, \`código\` e \~\~tachado\~\~ mudam assim que você digita a marca de fechamento. Ctrl+Z logo depois desfaz a mudança e volta ao que você digitou.

Colar várias linhas cria um bloco para cada uma. As palavras copiadas de uma página da web, de um arquivo do Word ou do Google Docs mantêm o **Negrito**, o **Itálico**, o sublinhado, o tachado, o código, os links, os títulos e as listas quando você as cola enquanto escreve; scripts, estilos, cores, tamanhos e manipuladores nunca vêm junto.

Ctrl+Shift+V (ou **Colar sem formatação** no menu do botão direito) cola só as palavras, e um endereço da web colado sobre palavras selecionadas faz delas um link.

### Escrever com IA

Como o Notion AI faz, o modelo auxiliar (o escolhido em [Configurações → Modelos](/settings?s=models)) escreve na sua página com você. Abra-o de qualquer uma destas formas:

- **Espaço** em uma linha vazia, ou **/ai** (o **Perguntar à IA** da lista **/**): para escrever algo novo ali.
- **Ctrl+J** (⌘J no Mac): sobre as palavras que você selecionou, o bloco em que está escrevendo ou os blocos selecionados, ou, sem nada selecionado, a página.
- **Perguntar à IA** no menu de um bloco (⋮⋮), ou no início da barra sobre as palavras selecionadas.

Uma barra se abre sob aquilo de que se trata, com um campo para pedir qualquer coisa (“uma lista de itens para uma semana de trilha”, “faça soar como uma carta para um amigo”) e uma lista do que ela faz, que se reduz conforme você digita:

- Sobre palavras ou blocos selecionados: **Melhorar a escrita**, **Corrigir ortografia e gramática**, **Encurtar**, **Alongar**, **Mudar o tom** (**Profissional**, **Casual**, **Direto**, **Confiante**, **Amigável**), **Simplificar a linguagem**, **Traduzir** (um idioma da lista, ou **Outro idioma**), **Explicar isto**, **Resumir**, **Encontrar itens de ação** (uma lista de tarefas com quem faz o quê e até quando), **Fazer uma tabela disso** e **Continuar escrevendo**.
- Em uma linha vazia ou sem nada selecionado: **Continuar escrevendo** (a partir da página até aqui), **Escrever sobre…**, **Pensar em ideias sobre…**, **Fazer uma lista de…** e **Fazer uma tabela de…** (diga o quê, depois das palavras que aparecem no campo), e sobre a própria página **Resumir a página**, **Encontrar os itens de ação**, **Explicar a página** e **Traduzir a página**.

Enquanto escreve, a barra avisa, com **Parar**. A resposta aparece no lugar, como blocos (títulos, listas, tarefas, tabelas, código), marcada como da IA, e nada na página mudou ainda.

Abaixo dela: **Substituir as palavras selecionadas** (ou **Substituir o que foi selecionado**) e **Inserir abaixo**, ou **Concluído** em uma linha vazia e **Inserir no final** para a página; **Continuar escrevendo** e **Alongar** seguem a partir da resposta; **Tentar de novo** pergunta outra vez; **Descartar** a joga fora. Digite no campo para pedir que a resposta seja alterada (“mais curta, e em francês”).

Mantê-la é um único passo: **Desfazer** (Ctrl+Z) desfaz tudo. Até você mantê-la ou descartá-la, a página fica parada: um clique em outro lugar avisa você, e **Esc** duas vezes a descarta.

O pé da barra diz qual modelo escreveu, e quanto custou quando o modelo é pago por solicitação (com **Automático**, o Claude pelo Claude Code, não custa nada a mais). Uma página que uma [sessão confidencial](/guide/sessions) salvou só recebe escrita de um modelo auxiliar que roda neste computador.

### Adicionar blocos

Digite **/** em um bloco vazio, ou depois de um espaço, e uma lista de blocos se abre sob o cursor. Continue digitando para filtrar (“/to” encontra **Lista de tarefas**), escolha com as setas e Enter (ou com um clique), e Esc fecha a lista. O que você digitou depois da / desaparece. Em um bloco vazio, o bloco passa a ser o que você escolheu; depois de algumas palavras, o novo bloco vem abaixo delas.

![A lista de blocos que se abre sob o cursor quando você digita uma barra em um bloco vazio](images/library-add.webp)

- **Texto**, **Título 1** a **Título 3**, **Lista com marcadores**, **Lista numerada**, **Lista de tarefas**, **Lista expansível** (um título que se abre para mostrar o que está sob ele), **Orçamento** (uma citação), **Destaque** (um emoji e palavras em uma caixa colorida: clique no emoji para trocá-lo), **Divisor** e **Código**.
- **Tabela**, **Botão**, **Duas colunas**, **Três colunas**, **Cartão**, **Sumário** (links para os títulos da página, mantidos atualizados conforme você os altera) e **Banco de dados** (veja [Bancos de dados](#databases)).
- **Imagem**: **Uma imagem deste dispositivo**, **Criar com IA**, **Um desenho (SVG)**, **Fotos gratuitas**, ou o endereço web de uma imagem (veja [Crie imagens, desenhos, gráficos e vídeos com IA](#make-pictures-drawings-plots-and-videos-with-ai)).
- **Vídeo**: um endereço do YouTube ou do Vimeo (a página mostra a imagem de capa, e um clique o reproduz), ou **Deste dispositivo**, **Dos seus vídeos salvos** ou **Criar com IA** (o vídeo é reproduzido na página, com seus controles).
- **Matemática** (LaTeX, desenhado conforme você digita; mude depois na aba **Parte**) e **Emoji** (escolhido pelo nome, com os usados recentemente primeiro).
- **Incorporar**: um mapa do Google Maps ou do OpenStreetMap, um Documento, uma Planilha ou uma apresentação do Google, um arquivo do Figma, Spotify, CodePen, Loom, Miro, Airtable… ou qualquer página que permita ser exibida em outras. Cole o endereço dela; um endereço do YouTube ou do Vimeo entra como vídeo.
- **Favoritar**: um link exibido como um cartão com título, descrição e imagem, que o app lê da página dele.
- **Arquivo** (para baixar, até 50 MB) e **Som** (um som deste dispositivo, com o seu player).
- **PDF**: exibido na página, uma página por vez conforme você rola, com **Abrir**.
- **Diagrama (Mermaid)**: escrito em Mermaid, desenhado ao lado conforme você digita, claro ou escuro como a página.
- **Gráfico**: barras, uma linha, uma área ou uma pizza, a partir de um [banco de dados](#databases) da página (suas linhas agrupadas por uma coluna e seus números somados, com a média calculada ou contados, desenhado de novo conforme as linhas mudam) ou de uma tabela pequena que você digita.
- **Trilha de navegação** (onde a página está guardada: o projeto dela, a um clique) e **Abas** (blocos em painéis, com uma aba exibida por vez).
  - Clique em uma aba para exibi-la, clique de novo para renomeá-la; **Adicionar uma aba** e **Remover a aba exibida** ficam no menu dela, ⋮⋮.
- **Link para uma página**, ou **@** enquanto você escreve (no início de um bloco ou depois de um espaço): as páginas que você guardou, as mais recentes primeiro.
  - Digite algumas letras do nome de uma página para encontrá-la e pressione Enter: entra um link para ela, exibido com o ícone e o nome da página, e que acompanha o nome quando você a renomeia. Em **Usar**, um clique nele abre essa página.

Uma imagem ou um vídeo criado ou encontrado ali ocupa o seu lugar quando fica pronto, reduzido para caber na página; o crédito de uma foto gratuita vai embaixo dela quando a licença pede um. Cada um desses abre o que precisa ao lado do cursor; o menu dele (⋮⋮) o altera depois (**Alterar o endereço**, **Editar o diagrama**, **Configurações do gráfico**, **Outro arquivo**). **Adicionar** também tem esses itens, em **Mídia**.

Solte arquivos do seu computador na página, ou cole uma imagem, e eles ficam onde você os soltou (uma linha mostra onde; ou depois do bloco em que você está escrevendo): uma imagem reduzida para caber na página, um PDF como **PDF**, um vídeo guardado pelo app e exibido com seus controles, um som com o seu player, e qualquer outro arquivo como um **Arquivo** para baixar (até 50 MB cada, 200 MB para um vídeo).

Vários arquivos mantêm a ordem em que você os soltou.

**Adicionar → Importar para a página…** traz blocos de um arquivo, onde **Colocar** indica: Markdown ou texto (.md, .txt), uma página web (.html, sem seus scripts), um arquivo do Word (.docx), um arquivo CSV (como um [banco de dados](#databases)), ou uma exportação do Notion (um .zip de **Markdown & CSV**: a página dela, suas imagens, seus bancos de dados com todas as linhas e as páginas próprias das linhas, suas subpáginas como seções depois dela).

Um bloco de **Código** colore o código conforme você o escreve (palavras-chave, textos, números, comentários, nomes), no visual claro ou escuro da página, também em **Usar**.

O idioma dele aparece no canto superior direito quando você aponta para o bloco ou o seleciona: **Automático** identifica o idioma pelo código; clique nele para escolher outro (Bash, C, C++, C#, CSS, Diff, Go, HTML, Java, JavaScript, JSON, Kotlin, Lua, Markdown, PHP, Python, Ruby, Rust, SQL, Swift, TypeScript, YAML, ou **Texto simples** para nenhum). O menu do bloco (⋮⋮) também tem **Idioma**, e a aba **Parte** também.

A página guarda o código como texto simples, com o idioma, e o colore onde quer que ela abra, inclusive uma página salva como arquivo.

O código que um agente escreveu em uma página à sua maneira também é colorido, no visual próprio da página para ele: no idioma que o agente indicou ou, quando não indicou nenhum, só quando o código é claramente código (a saída de um comando continua simples), e é mantido como o agente o escreveu.

### Bancos de dados

**Banco de dados**, a partir de **/** ou de **Adicionar**, coloca na página uma tabela só sua, como as do Notion: um título, colunas que guardam cada uma um tipo de valor, e linhas. Um novo tem uma coluna **Nome**, uma **Status** (A fazer, Fazendo, Feito) e uma **Data**, e três linhas vazias.

- Escreva em uma célula diretamente nela.
  - Uma célula **Selecionar** ou **Seleção múltipla** abre as opções quando você clica nela (digite uma nova e pressione Enter para adicioná-la), uma **Caixa de seleção** marca, e uma **URL**, um **E-mail** ou um **Telefone** abre com a seta ao lado.
  - **Nova** sob a tabela adiciona uma linha; o × no fim de uma linha a remove.
- Clique no nome de uma coluna para abrir o menu dela: renomeie-a, mude o **Tipo**, mude as **Opções** de um seletor e suas cores, **Ordem crescente**, **Ordem decrescente**, **Filtrar por isso**, **Mover para a esquerda**, **Mover para a direita** ou **Excluir a coluna**. O + no fim do cabeçalho adiciona uma coluna.
  - Os tipos: **Texto**, **Número**, **Selecionar**, **Seleção múltipla**, **Data**, **Caixa de seleção**, **URL**, **E-mail**, **Telefone**, **Arquivos e imagens** (solte arquivos na célula ou clique no + dela; as imagens aparecem pequenas, e um clique as mostra grandes), **Fórmula**, **Data de criação** e **Data da última edição** (quando uma linha foi criada e alterada pela última vez, mantidas automaticamente) e **Coluna de IA** (abaixo).
  - Os valores de uma coluna são mantidos onde couberem no novo tipo.
- Uma **Fórmula** calcula o valor a partir das outras colunas da linha, como você a escreve no menu da coluna (**Fórmula**), com o valor da primeira linha abaixo enquanto você digita: `prop("Price") * prop("Count")`, `if(prop("Done"), "✓", "to do")`, `dateBetween(prop("Due"), today(), "days")`, `concat(prop("First"), " ", prop("Last"))`, `round(prop("Cost") / 3, 2)`.
  - Ela tem + − × ÷, comparações, and, or, not, e funções para números (round, floor, ceil, abs, min, max, sum, average, median), palavras (concat, lower, upper, length, contains, replace, slice, format) e datas (now, today, dateAdd, dateSubtract, dateBetween, formatDate, year, month, day, week).
  - Uma fórmula que não pode ser calculada mostra ⚠, com o motivo ao passar o mouse.
- **Ordenar** e **Filtrar**, acima da tabela, ordenam as linhas por uma coluna e mostram só as linhas que correspondem (contém, é, é antes de, está marcado…).
  - **Grupo**, também ali, agrupa as linhas da tabela por uma coluna (as opções de um seletor, marcado ou não, uma data, as mesmas palavras), cada grupo com sua contagem, uma dobra e seu próprio **+**. O banco de dados os mantém para a próxima vez.
- Sob cada coluna, **Calcular** (aparece quando você aponta para o rodapé) resume as linhas dela. Ele conta as linhas exibidas.
  - Qualquer coluna: **Contar tudo**, **Contar valores**, **Contar vazios**, **Contar valores únicos**, **Porcentagem vazia** e **Porcentagem não vazia**.
  - Números e fórmulas: **Soma**, **Média**, **Mediana**, **Mín.**, **Máximo** e **Intervalo**.
  - Caixas de seleção: **Verificado**, **Desmarcado** e **Porcentagem marcada**.
  - Datas: **Data mais antiga**, **Data mais recente** e **Intervalo de datas**.
- Cada linha se abre como uma página própria: aponte para a primeira célula dela e clique em **Abrir como página** (nas outras visualizações, clique no cartão ou na linha dela).
  - Ela se abre ao lado do banco de dados com seu título, todas as colunas e espaço para escrever blocos próprios (Markdown conforme você digita: "# ", "- ", "1. ", "[] ", "> "). ↑ e ↓ vão para a linha anterior ou seguinte; Esc a fecha.
- As abas acima dele mostram as linhas de outro jeito, e o banco de dados guarda aquela em que você o deixou:

| Visualização | O que mostra |
| --- | --- |
| **Tabela** | As linhas como uma tabela. |
| **Visualização em painel** | Cartões em raias, uma raia para cada opção de uma coluna de seleção (**Agrupar por** escolhe qual). Arraste um cartão para outra raia para mudar a opção dele (no celular, para o lado). Clique em um cartão para ver e alterar tudo dele, ou em **Abrir como página**. **Nova** em uma raia adiciona um cartão ali. |
| **Galeria** | Um cartão para cada linha, com uma imagem de uma coluna **Arquivos e imagens** ou **URL** quando **Imagem do cartão** indica uma. |
| **Lista** | Uma linha para cada linha, com seu título e alguns de seus valores. |
| **Calendário** | As linhas nos dias de uma coluna de data (**Por** escolhe qual), um mês por vez, com **Hoje**. Arraste uma linha para outro dia, ou clique no **+** de um dia para adicionar uma nele. |
| **Linha do tempo** | Cada linha é uma barra **De** uma coluna de data **Para** outra. Arraste uma barra para movê-la, e a borda direita para alongá-la; hoje é a linha vermelha. |
- **Mais** (⋯) tem **Importar um CSV** (suas linhas adicionadas, suas colunas combinadas com as do banco de dados pelo nome, as outras criadas, do tipo que seus valores têm: em um banco de dados novo, nas linhas vazias dele, as colunas do arquivo tomam o lugar) e **Exportar como CSV** (as linhas exibidas, com as fórmulas calculadas, como um arquivo para uma planilha).
- Uma **Coluna de IA** é preenchida pelo modelo auxiliar a partir das outras colunas de cada linha ([Configurações → Modelos](/settings?s=models)).
  - No menu dela, **O que ela preenche** escolhe **Um resumo da linha**, **Algo extraído da linha** (diga o quê: “o nome da empresa”), **Uma entre algumas opções** (informe-as, separadas por vírgulas), **Uma tradução** (e o idioma) ou **O que você pede** (com suas próprias palavras). Depois, **Preencher todas as linhas** ou **Preencher as linhas vazias**.
  - O ✦ em uma célula preenche só aquela linha (ou a preenche de novo). Ele só preenche quando você pede, nunca por conta própria, uma solicitação por linha; você também pode escrever nas células dela.
  - Enquanto trabalha, o banco de dados informa até onde chegou, com **Parar**, e depois quanto custou, quando o modelo é pago por solicitação. As colunas de IA são preenchidas em **Editar**.

As linhas dele são guardadas com os dados da página (veja [Os dados que uma página guarda](#the-data-a-page-keeps)), não na página em si: tudo o que você muda, em **Usar** ou em **Editar**, é guardado na hora, sem **Salvar**, aparece em todos os dispositivos e permanece nas versões da página. **Duplicar** cria um banco de dados próprio, com as linhas como estão agora.

Onde nada poderia guardar uma alteração (uma página salva como arquivo, um PDF, uma imagem da página, uma cópia publicada), um banco de dados mostra as linhas como estão, para ler e imprimir. Os agentes veem as colunas de cada banco de dados (fórmulas e colunas de IA com o que fazem), suas linhas e as páginas próprias delas, e adicionam, alteram ou removem linhas, mudam a visualização dele e preenchem uma coluna de IA quando você pede.

### Mover, transformar e colorir blocos

Aponte para um bloco e dois botões aparecem na margem à esquerda dele:

- **+** adiciona um bloco abaixo dele e abre a lista de blocos (Alt+clique adiciona acima).
- **⋮⋮** o move: arraste para cima ou para baixo, e uma linha mostra onde ele vai parar, entre blocos ou em uma coluna vazia.
  - Clique nele para abrir o menu do bloco:
    - **Transformar em**: qualquer tipo de bloco, mantendo as palavras. Um item de uma lista aninhada transformado em texto, título, citação ou tarefa continua onde estava, sob o item pai, e os itens sob ele continuam sob ele.
    - **Cor**: uma cor para as palavras, ou uma atrás do bloco inteiro, a partir de uma paleta que combina com páginas claras e escuras.
    - **Adicionar um bloco abaixo**, **Duplicar**, **Mover para cima**, **Mover para baixo**, **Copiar** e **Excluir**.
    - **Pedir ao agente**, em uma conversa: coloca uma nota na sua caixa de mensagem dizendo a qual bloco você se refere.

No celular, toque em um bloco para selecioná-lo e depois toque na alça dele (⠿) na barra ao lado para abrir o mesmo menu.

Teclas para blocos: Ctrl+/ abre **Transformar em**; Ctrl+Alt+0 transforma um bloco em texto, Ctrl+Alt+1 a 3 em um título, Ctrl+Shift+7 em uma lista numerada, Ctrl+Shift+8 em uma lista com marcadores e Ctrl+Shift+9 em uma lista de tarefas (as mesmas teclas de novo transformam uma lista de volta em texto); Ctrl+Shift+↑ e Ctrl+Shift+↓ movem o bloco; Ctrl+D o duplica; Ctrl+Enter marca uma tarefa, abre ou dobra uma lista expansível e sai de um bloco de código.

Para selecionar vários blocos, use Shift+clique (do selecionado até o que você clicar, quando estão juntos), ou arraste sobre eles como no Notion: pressione na margem de qualquer lado deles, entre eles, ao lado das palavras de um bloco (ou sobre o **+**) e arraste; uma caixa mostra o que você seleciona, os itens de uma lista um a um, e a página rola quando você chega ao topo ou ao fim dela.

Um arraste que começa nas palavras de um bloco só seleciona quando sai desse bloco, então um clique continua sendo um clique. Excluir, Duplicar, Mover, Copiar, **Transformar em** e **Cor** passam a agir em todos eles, e as alterações na aba **Parte** também.

### Comentários nos blocos

Como no Notion, uma página que você manteve pode ter comentários nos blocos: uma nota para depois, ou uma alteração para pedir a um agente. Escolha um bloco (ou selecione algumas palavras nele) e depois **Comentar** no menu ⋮⋮ do bloco ou na barra sobre as palavras, ou pressione Ctrl+Alt+M.

A aba **Comentários** ao lado da página abre com uma caixa para isso, com as palavras do bloco (ou as que você escolheu) acima dela; Ctrl+Enter ou **Comentar** mantém o comentário. Um bloco com comentários mostra uma marca com o número deles à direita: clique nela para vê-los.

Cada comentário tem **Resposta** e **Resolver** (✓) e, no menu ⋯, **Editar** e **Excluir**; os resolvidos ficam esperando em “… resolvidos”, onde **Reabrir** traz um de volta. Clique em um comentário para destacar o bloco dele na página.

Os comentários ficam guardados com a página, não nela: não mudam como ela parece ou funciona, aparecem só aqui em **Editar** (nunca no endereço da própria página nem onde ela é publicada), e adicionar um não cria uma nova versão. Eles continuam nos seus blocos conforme você muda a página: um bloco que você move, em que você escreve ou que transforma em outro tipo mantém os comentários.

Um agente consultado sobre a página os lê, responde ou resolve, e pode deixar os dele: **Resolver com IA** em um comentário, ou no topo da aba **Comentários** para todos eles, faz um agente fazer as alterações pedidas e resolvê-los ([Resolver comentários com IA](#resolve-comments-with-ai)).

### Um ícone e uma capa

Como no Notion, uma página pode ter um ícone (um emoji acima do título) e uma capa (uma faixa de cor ou uma imagem no topo). Passe o ponteiro sobre o primeiro título da página e **Adicionar um ícone** e **Adicionar uma capa** aparecem acima dele; a aba **Página** também os tem, em **Ícone e capa**. Um ícone é escolhido pelo nome, como um emoji.

Uma capa pode ser um de alguns gradientes, **Uma imagem deste dispositivo**, uma imagem feita para ela (**Criar com IA**, na largura de uma capa) ou o endereço web de uma imagem. Clique no ícone para alterá-lo ou **Remover o ícone**; passe o ponteiro sobre a capa para ver **Alterar capa** e **Remover**.

### Parte, Camadas e Página

Ao lado da página (embaixo dela em um painel estreito ou no celular), três abas mostram o que você pode alterar (e, para uma página que você manteve, uma quarta com seus [comentários](#comments-on-blocks)).

**Parte** é a parte escolhida, com as partes ao redor dela acima (clique em uma para escolhê-la).

No topo: **Pedir ao agente** (em uma conversa: coloca na sua caixa de mensagem uma nota dizendo a qual parte você se refere, para você só dizer o que mudar; as alterações ainda não salvas são salvas antes, para o agente vê-las), **Copiar**, **Colar** e **Mais** (⋯) com **Recortar**, **Colar dentro dele**, **Envolver em um bloco**, **Tirar o que está dentro dele**, **Duplicar**, **Mostrar na página** e **Excluir**.

Com vários blocos escolhidos, uma nota avisa isso, e o que você alterar vale para todos eles. Depois vêm os grupos, que podem ser recolhidos; os que a maioria das pessoas usa ficam abertos (**Conteúdo**, **Texto**, **Preenchimento e borda**), os outros esperam até você abri-los, e cada um lembra se você o deixou aberto:

- **Conteúdo**: o que a parte contém, por tipo.
  - Um bloco de texto: suas palavras e seu **Tipo** (texto, um título, uma lista, uma lista de tarefas, uma lista recolhível, uma citação, um destaque ou código: escolha outro para transformá-lo nele, mantendo as palavras).
  - Um link: para onde ele **Vai para** e se abre em uma **Nova aba**.
  - Uma imagem: seu endereço ou **Uma imagem deste dispositivo** (reduzida o bastante para caber na página), a varinha (**Uma imagem feita com IA**, uma nova no lugar dela) e sua **Descrição**.
    - **Editar** (**Editar imagem**: cortar, girar, mudar a luz e as cores, um filtro, palavras e marcas sobre ela: [Editar imagens e vídeos](#edit-pictures-and-videos)).
    - **Com IA** (**Alterar com IA**: mudá-la com palavras, tirar o fundo ou apagar parte dela).
  - Matemática: seu LaTeX.
  - Um vídeo do seu dispositivo, dos seus vídeos salvos ou feito com IA: **Editar vídeo** e como ele **Reproduz** (**Com controles** ou **Em movimento, sem som**: ele se repete sozinho, como um fundo em movimento).
- **Aparência da imagem** (uma imagem): um visual (**Vívido**, **Quente**, **Frio**, **Preto e branco**, **Sépia**, **Desbotado**, **Noir**, **Vintage**, **Dramático**), seu **Brilho**, **Contraste**, **Saturação** e **Desfoque**, uma **Forma** para recortá-la (um círculo, um arco, uma mancha, uma estrela, um coração…) e **Dentro da caixa**: **Inteira** ou **Cortada para preencher**, com qual parte dela aparece (**Na horizontal**, **Para cima e para baixo**).
- Para quais partes valem as alterações abaixo: **Esta parte**, todas as partes do seu tipo (“Todo Título 2”) ou todas as partes com uma de suas classes (“Todo .card”); e **Normal** ou **Ao passar o ponteiro**, o visual enquanto o ponteiro está sobre ela (a página mostra esse visual enquanto você altera).
- **Texto**: **Cor**, tamanho e peso, **Estilo** (itálico, sublinhado, riscado, maiúsculas), **Alinhar**, **Fonte** e **Espaçamento** (a altura das linhas, o espaço entre as letras).
- **Preenchimento e borda**: **Preencher**, **Cantos**, **Borda**, **Sombra**, uma **Imagem** atrás dela e **Transparente**.
- **Espaço**: o espaço **Externo** à borda e **Dentro** dela, lado a lado como a parte os tem. Digite um número ou arraste um para cima ou para baixo.
- **Tamanho**: sua **Largura** e a largura máxima que ela pode ter, sua **Altura** e a altura mínima, e como uma imagem se **Ajustar** ao seu tamanho.
- **Layout**: como as partes dentro dela se **Mostrar** (uma sob a outra, em uma linha, em uma coluna, em uma grade ou ocultas), como se alinham e se distribuem, o espaço entre elas e sua **Posição**: onde ela cai, movida a partir dali, sobre o bloco dela, na tela, ou fixa enquanto a página rola.
- **Classe, nome e CSS**: suas classes, seu id e o que está definido para ela como CSS.

O nome de uma configuração fica dourado quando algo está definido ali; o ✕ ao lado o limpa. Arraste a letra de um número para o lado para alterá-lo, ou use as teclas de seta (com Shift, de dez em dez). As amostras são as cores da própria página; a arco-íris escolhe qualquer outra.

**Camadas** mostra as partes da página como uma árvore, como elas se encaixam umas dentro das outras. Passe o ponteiro sobre uma para vê-la na página; clique nela para escolhê-la, mesmo uma parte pequena ou coberta demais para clicar na página.

**Página** é a página inteira:

- **A página**: seu **Título** (o nome na aba de um navegador), **Fundo**, **Largura** (a largura que o conteúdo ocupa em uma tela grande, no meio: **Total**, **Largo**, **Médio** ou **Estreita**), **Espaço interno** e **Idioma**.
- **Ícone e capa**: o ícone da página (um emoji acima do título) e sua capa (um gradiente, ou uma imagem deste dispositivo ou da web), como em [Um ícone e uma capa](#an-icon-and-a-cover).
- **Cores**: as cores que a página nomeia (suas variáveis CSS; para uma página feita com o visual pronto do app, seu **Fundo**, **Cartões**, **Texto**, **Destaque** e o resto). Elas começam como as cores do seu tema. Altere uma e tudo que a usa muda junto, e fica assim em qualquer tema.
- **Fontes**: a fonte do seu **Texto** e dos seus **Títulos**: a do próprio dispositivo ou uma do Google, que a página então carrega.
- **Estilos de texto**: como **Texto**, **Título 1** a **Título 3**, **Links** e **Botões** aparecem em toda a página. Uma parte que você alterou individualmente mantém a alteração.
- **Seu CSS**: regras suas para a página inteira, mantidas nela como estão.

### Alterar para celulares e tablets

Escolha **Tablet** ou **Telefone** no topo e a página aparece com essa largura, com **Para tablets** ou **Para celulares** na barra acima dela.

O que você alterar então vale para telas dessa largura ou mais estreitas (900 pixels para tablets, 600 para celulares), e a página continua como estava em um computador: um título menor nos celulares, duas colunas que ficam uma sob a outra, uma parte oculta nos celulares (**Layout** → **Mostrar** → **Oculto**). Escolha **Computador** de novo para alterar para todas as telas.

As alterações ao passar o ponteiro, para um tamanho de tela e para todas as partes de um tipo vão em uma folha de estilo que o editor mantém na página; uma alteração em uma parte isolada vai no estilo próprio dessa parte. De qualquer forma, ela faz parte da página que você salva, e um agente que alterar a página depois a vê.

### Salvar ou descartar

Assim que você alterar algo, uma barra na parte de baixo mostra **Ainda não salvo**, com **Descartar** e **Salvar** (Ctrl+S, também de dentro da página). Alternar entre **Usar**, **Editar** e **Código** mantém suas alterações.

- Uma página mantida ganha uma nova versão: as versões do agente continuam, e você pode voltar a qualquer uma delas ([Voltar a uma versão anterior](#go-back-to-an-earlier-version)). Se a página foi salva de novo enquanto você alterava (por um agente, por exemplo), o app pergunta antes de colocar a sua por cima; a outra fica entre as versões.
- Uma página mostrada na conversa e ainda não mantida mostra **Manter com as alterações**: ela é mantida, com a página do agente como versão 1 e a sua como versão 2.
- Um arquivo HTML é salvo no mesmo lugar. Se ele mudou no disco desde que você o abriu, o app avisa em vez de sobrescrevê-lo.

### O agente fica sabendo das suas alterações

Quando você salva alterações no editor, o agente que mostrou a página (e, para uma página salva, o agente da sessão que a criou) fica sabendo do que mudou com a sua próxima mensagem. A conversa mostra uma nota, “Plano da viagem” (versão 3) · o agente a vê com a sua próxima mensagem. Quando a mensagem é enviada, a nota diz “o agente a viu”. Clique na nota para abrir a página de novo.

## Escolher uma opção ou preencher um formulário em uma página

Algumas páginas perguntam algo a você: qual de três planos você prefere, as datas de uma viagem, quais itens manter. Sua resposta vai para a caixa de mensagem, nunca direto para o agente:

- **Clique em uma opção**, e uma linha como `Chose: B` ou `Color: Blue` aparece na caixa de mensagem. Onde a página permite escolher várias, elas entram juntas (`Color: Blue, Green`). Escolha outra opção no mesmo grupo e a linha dela toma o lugar da primeira; nada se acumula.
- **Preencha um formulário e envie**, e as respostas entram como uma lista curta sob o nome do formulário, uma linha por campo.

Acrescente o que quiser à mensagem e depois envie como de costume. O agente lê suas escolhas como parte da sua mensagem.

Enquanto uma página está em tela cheia, suas escolhas esperam e vão para a caixa de mensagem quando você a fecha (a caixa de mensagem fica sob a página).

## Manter uma página

Uma página mostrada na conversa dura o mesmo tempo que a conversa. Para voltar a ela depois, mantenha-a:

1. Clique em **Manter** na barra acima da página. Quando você tem projetos, um menu curto pergunta onde ela vai (**Manter em**): primeiro o projeto da própria sessão, marcado como **Desta sessão**, depois seus outros projetos e **Nenhum projeto**.
   - Um projeto cuja pasta tem pastas também permite escolher uma dentro dela (**Escolher uma pasta dentro dela**: veja [Adicionar arquivos a um projeto](/guide/files-git#add-files-to-a-project)).
2. “Mantida nos arquivos de Tese” confirma (apenas “Mantida” sem projeto, ou “Mantida em rascunhos” para uma pasta que você escolheu). O botão agora mostra **Mantida**; clique nele para abrir a página.
   - Em um projeto, ela aparece nos **Arquivos** do projeto (veja [Encontrar suas páginas](#find-your-pages)), como um arquivo próprio na pasta do projeto (veja [Coisas mantidas também são arquivos](/guide/files-git#kept-things-are-files-too)).

Alterar uma página mostrada e salvá-la também a mantém (**Manter com as alterações**, veja [Salvar ou descartar](#save-or-discard)).

```mermaid
flowchart TD
  A[Um agente mostra uma página] --> B[Ela dura o mesmo tempo que a conversa]
  B --> C[Você clica em Manter]
  C --> D{Há um projeto para mantê-la?}
  D -- sim --> E[Um arquivo nos Arquivos do projeto]
  D -- não --> F[Mantida sem projeto]
  E --> G[Abri-la depois em Arquivos]
  F --> G
  G --> H[Cada salvamento é uma nova versão a que você pode voltar]
```

O que você digitou na página enquanto ela estava na conversa vai com ela. Antes de você mantê-la, uma página lembra o que você digita só enquanto ela está na tela; depois de mantida, ela guarda seus dados para sempre (veja [Os dados que uma página guarda](#the-data-a-page-keeps)).

Você também pode pedir a um agente algo para manter desde o início: “faça para mim um monitor de hábitos que eu possa usar no celular”, “uma lista de verificação para a mudança de casa”. O agente o mantém sozinho (no projeto da sessão, quando a sessão está em um: ele aparece nos **Arquivos** do projeto), e um cartão aparece na conversa com:

- o título da página e **Nos arquivos de Tese · versão 2** (ou **Salva · versão 2** quando a sessão não tem projeto; a versão que esta resposta salvou: quando o agente salva a página várias vezes em uma resposta, a resposta tem um cartão, para a última versão, e os salvamentos anteriores são listados entre seus passos).
- **Abrir**, que a abre em sua própria página, **Editar** (o lápis) e **Tela cheia**.
- para uma planilha que a resposta alterou, **Ver o que mudou**: o que essa resposta alterou, marcado na planilha ([Ver o que mudou em uma planilha](#see-what-changed-in-a-spreadsheet)).
- a própria página, funcionando, com seus dados, bem no cartão.

Em uma tela larga, enquanto as páginas aparecem ao lado da conversa, o cartão fica pequeno e a página abre ao lado dele.

Quando uma versão mais nova é salva depois (em uma resposta posterior, ou por você), o cartão antigo fica só com a linha do título e diz **há uma mais nova**: **Abrir** mostra a mais nova. Enquanto o agente salva a página de novo na mesma resposta, o cartão dele continua mostrando a versão anterior, com **salvando uma nova versão…**. Se a página foi excluída, o cartão avisa.

Os agentes também podem alterar uma página que você manteve: peça “adicione uma coluna de notas ao meu monitor de hábitos” e o agente salva uma nova versão dela. Seus dados continuam, e as versões mais antigas continuam como estavam.

## Encontre suas páginas

O que você mantém pertence a um projeto ou a nenhum (veja [Organizar por projeto](#sort-it-by-project)).

**Em um projeto**, abra os detalhes dele pela barra lateral (clique no nome do projeto na barra lateral) e escolha **Arquivos** (veja [Abrir os detalhes de um projeto](/guide/projects#open-a-projects-details)). O que foi mantido no projeto aparece ali como arquivos da pasta do projeto, cada um na pasta em que o arquivo está; os painéis aparecem no topo da pasta do próprio projeto, depois das pastas e antes dos arquivos.

A aba **Visão geral** mostra os mais recentes no cartão **Arquivos**, com **Todos os arquivos** para continuar (veja [A aba Arquivos de um projeto](/guide/projects#files)).

**Fora de um projeto**, o que uma conversa criou ou o que você manteve ali fica com essa conversa: o cartão dela a abre. Você também pode encontrar uma página, uma imagem ou um vídeo pelo título ou pela descrição na caixa de busca (Ctrl+K, ⌘K no Mac): os resultados de itens mantidos aparecem como “Arquivos › Tese”, e a lista **Buscar em** tem **Arquivos mantidos** para ver só esses itens.

Abra o item, e a página dele tem **Mover para um projeto** quando você quiser colocá-lo em um.

Em **Arquivos**, o arquivo de um item mantido tem um selo que diz o que ele é (**Página**, **Slides**, **Documento**, **Página da web**, **Planilha**, **LaTeX**, **Notebook**, **Diagrama**, **Imagem**, **Vídeo** ou **Áudio**), o nome do arquivo e quando ele mudou. Clique nele para abrir o item; o menu ⋯ dele é o menu de um arquivo (veja [Itens mantidos também são arquivos](/guide/files-git#kept-things-are-files-too)).

No cartão **Arquivos** da **Visão geral**, e para um painel em **Arquivos**, um item aparece como um bloco com uma imagem dele: uma página como ela abre, com os dados; slides pelo primeiro slide; um documento, uma planilha ou um LaTeX pelo topo da primeira página ou planilha; uma imagem ou um vídeo por um quadro.

O bloco mostra o título e quando o item mudou pela última vez (uma página da web: **Salvo há …**; veja [Páginas da web do seu navegador](#web-pages-from-your-browser)), com pessoas quando ele é compartilhado com pessoas, um globo quando é publicado e um cilindro quando guarda dados.

Passe o ponteiro sobre o nome para ler a descrição.

O **Mais** (⋯) dele tem **Editar** (**Apresentar** para slides), **Renomear**, **Abrir a página original** (uma página da web salva), **Compartilhar com pessoas** (veja [Compartilhar com pessoas](#share-with-people)), **Mover para outro projeto**, **Duplicar** (uma cópia sem os dados), **Transformar em** (slides, um documento ou uma página feita a partir dele por um agente: veja [Feito com IA a partir de um tipo](#made-with-ai-from-a-kind)), **Baixar como** (veja [Exportar para um arquivo](#export-to-a-file)) e **Excluir**.

O de uma imagem, de um vídeo ou de um som tem **Começar uma sessão com ele**, **Compartilhar com pessoas**, **Mover para outro projeto**, **Baixar**, **Mostrar no Finder**, **Mostrar no Explorador de Arquivos** ou **Mostrar na pasta** (no app para computador), **Escrever o título e a descrição de novo** e **Excluir**.

Na barra acima dos arquivos, **Buscar em “Tese”** reduz o que aparece aos nomes que combinam com suas palavras, painéis e arquivos juntos (o arquivo de um item mantido, pelo nome do arquivo); Enter procura também dentro dos arquivos. Todo o resto da aba Arquivos (a opção **Como lista** e **Como blocos, com imagens**, **Nova**, **Enviar**, pastas) é descrito em [Trabalhar com arquivos e pastas](/guide/files-git#work-with-files-and-folders).

Os sites que você publicou têm uma página própria, [Publicados](/published), acessada pela caixa de busca e pelo menu **Participação** de uma página (veja [Ver e cancelar a publicação do que você publicou](#see-and-unpublish-what-you-published)).

## Páginas da web do seu navegador

No app para computador, **Salvar** no [seu próprio navegador](/guide/web#your-own-browser) mantém a página que você está vendo nos arquivos de um projeto como uma cópia de leitura, como a visualização de leitura de um navegador mostra uma página: o título do artigo, uma linha com quem o escreveu, o site e o dia em que saiu (quando a página informa), uma linha com o endereço de onde foi salvo e a data, e o que você tinha selecionado (quando tinha selecionado algo) citado acima do artigo.

Depois vem o próprio artigo, em uma coluna de cerca de 720 pixels de largura, com uma tipografia fácil de ler por muito tempo: títulos, texto, listas, tabelas, citações e código, as imagens centralizadas com suas legendas, e os vídeos.

Os menus, anúncios, comentários, scripts e o visual do site não são mantidos; o endereço é, para que o original ainda possa ser aberto.

As imagens dele são baixadas e mantidas com a página, até 40 delas, 8 MB cada uma e 60 MB no total, para que a cópia continue existindo quando as imagens do site sumirem; uma que não pôde ser obtida (um site que recusa, um arquivo grande demais, uma além desses limites) aparece da web enquanto ela estiver lá.

Um vídeo do YouTube ou do Vimeo aparece como a imagem dele, que toca sobre a página quando você clica; um vídeo de outro site conhecido (Loom, Dailymotion…) é um player na página, com um link embaixo para abrir o vídeo no site dele; um arquivo de vídeo toca na página. Claro e escuro seguem o app, como em qualquer página.

Quando a página não tem um artigo que a visualização de leitura consiga encontrar (um app, uma lista, um painel de controle), a cópia é o texto da página, como um documento. Uma mensagem na parte de baixo diz que foi mantida (“Salvo nos arquivos de Tese”), com **Abrir** para ir até ela.

O **▾** ao lado de **Salvar** (**Escolha um projeto para salvar**) diz para onde vai: cada um dos seus projetos (ou uma pasta dentro de um), ou **Nenhum projeto**; o que você escolheu fica marcado no menu, e **Salvar** usa o que você escolheu por último neste computador.

Sem projeto escolhido, uma mensagem diz “Salvo. Escolha um projeto ao lado de Salvar para manter cópias nos arquivos dele.” Um clique com o botão direito em uma imagem de uma página tem **Salvar imagem em Tese** (ou **Salvar imagem**, sem projeto escolhido).

Uma página da web salva é um item mantido como os outros. Ela aparece em **Arquivos** do projeto como um arquivo .html com um selo **Página da web**, e não é contada entre as páginas ou os documentos. Salva com **Nenhum projeto**, ela fica sem projeto: a caixa de busca (Ctrl+K) a encontra, e **Mover para um projeto** na página dela a coloca em um.

Abra-a para ler, ou para alterá-la como qualquer página (veja [Alterar uma página você mesmo](#change-a-page-yourself)). **Abrir a página original** no **Mais** (⋯) da página aberta abre o endereço de onde ela foi salva, no seu próprio navegador no app para computador e em uma nova aba nos demais (a linha da cópia com o endereço também leva até lá). **Duplicar** mantém o endereço na cópia.

### Listas do que seu navegador mantém

O que seu próprio navegador mantém para você tem painéis na página **Navegador** do app para computador, no **Menu** (⋯) dela: **Histórico**, **Downloads**, **Favoritos**, **Ler depois** e **Destaques**. Cada um abre também pelo endereço (`/browser?panel=bookmarks`, `later`, `downloads`, `history` ou `highlights`). Cada um tem sua própria seção em [Busca e navegador](/guide/web):

- **Favoritos**: seus favoritos e as pastas deles, para abrir, organizar e remover (veja [Favoritos](/guide/web#bookmarks)).
- **Ler depois**: as páginas que você separou, das mais novas para as mais antigas, cada uma com seu site e quando você a adicionou.
  - Clique em uma para abri-la no seu próprio navegador; **Marcar como lida** a tira da lista e **Remover** a esquece, e **Mostrar lidas** traz de volta as páginas que você já leu, onde **Marcar como não lida** a recoloca na espera (veja [Ler depois](/guide/web#read-later)).
- **Histórico**: as páginas que você visitou, das mais novas para as mais antigas, agrupadas por dia (**Hoje**, **Ontem**, depois a data), com **Remover do histórico** e **Mostrar mais antigos** (veja [Histórico](/guide/web#history)).
- **Destaques**: as palavras que você marcou nas páginas com **Destacar** no menu de clique com o botão direito do navegador, agrupadas por página, cada uma com sua nota e **Copiar**, **Adicionar uma nota** (ou **Editar a nota**) e **Excluir**.
  - **Criar cartões**, em uma página, cria flashcards com os destaques e as notas dela para a página [Estudo](/guide/web#study) (veja [Me teste sobre esta página](/guide/web#quiz-me-on-this-page)); **Perguntar a um agente sobre isto**, em uma página, começa uma sessão com o endereço da página e os destaques dela citados (veja [Destaques](/guide/web#highlights)).
- **Downloads**: os arquivos que seu navegador baixou, dos mais novos para os mais antigos, agrupados por dia, cada um com a pasta em que foi salvo (**Salvo em** …) ou **Falhou**; **Abrir o endereço de onde veio** abre a página de onde foi baixado; **Remover da lista** o tira só desta lista, e o arquivo continua onde está (veja [Downloads](/guide/web#downloads)).

### Quem pode ver

Seus favoritos, sua lista de Ler depois, seus downloads, seu histórico e seus destaques são mostrados só para você. Eles nunca são copiados entre as coisas que você mantém, não são contados em um projeto, e os agentes são impedidos de acessá-los. Uma página da web salva é diferente: é um item mantido como qualquer outro, então os agentes podem lê-la como leem o resto do que você mantém, e encontrá-la pelo título e pela descrição.

Salve uma página só quando você estiver de acordo com que um agente leia o texto dela. O endereço de onde ela veio é mantido com ela, sem nenhum login no endereço.

## Descrições

Além do título, cada item que você mantém tem uma descrição: duas ou três frases, de no máximo 100 palavras, sobre o que ele é e para que serve. A caixa de busca e os agentes encontram itens pelas descrições e também pelos títulos, então você pode procurar pelo assunto de algo em vez do nome dele.

- **Os agentes escrevem uma** com tudo o que salvam para você, e uma nova quando o que o item é muda.
- **Páginas que você mantém** de uma conversa, e documentos, planilhas, slides e similares que você cria a partir de um arquivo seu (veja [Adicionar arquivos seus](#add-files-of-yours)), recebem uma do modelo auxiliar (veja [Configurações → Modelos](/settings?s=models)), que lê o início de cada um em segundo plano, um de cada vez.
  - O que uma sessão confidencial salvou é lido apenas por um modelo auxiliar que roda neste computador. Uma página que você cria vazia com **Nova** não recebe nenhuma até você escrever uma.
- **Imagens, vídeos e sons** recebem a deles junto com o título (veja [Títulos e descrições](#titles-and-descriptions)).
- **Escreva ou altere você mesmo**: **Renomear** no **Mais** (⋯) de um bloco na **Visão geral** do projeto, **Editar o título e a descrição** no **Mais** (⋯) de uma página que você abriu, ou clique no título do que você abriu.
  - Um bloco mostra a descrição quando você passa o ponteiro sobre o nome. A caixa de busca também procura nas descrições; o campo **Buscar em “…”** em Arquivos olha os nomes.

## Organizar por projeto

Tudo o que você mantém pertence a um projeto ou a nenhum (veja [Projetos e conhecimento](/guide/projects)):

- O que um agente salva (uma página, slides, um documento, uma planilha, um documento LaTeX) vai para o projeto da sessão dele, quando a sessão está em um. Em uma sessão sem projeto, fica com a conversa.
- O que você mesmo mantém (**Manter** em uma página, **Manter** sob uma imagem, um vídeo ou um som) pergunta para onde vai quando você tem projetos, com o projeto da própria sessão primeiro; sem projetos, é mantido na hora.
- **Nova** em **Arquivos** de um projeto cria o item nesse projeto; **Em um projeto** na janela Nova escolhe outro, ou **Nenhum projeto** (veja [Criar uma página](#make-a-page)).
- Os arquivos que você solta em **Arquivos** de um projeto vão para a pasta dele como arquivos (veja [Adicionar arquivos seus](#add-files-of-yours)).
- Para mover algo, abra a página dele e **Mais** (⋯) → **Mover para um projeto** (**Mover para outro projeto** em um bloco), e escolha um projeto, uma pasta dentro de um ou **Nenhum projeto**. “Movido para Tese” confirma.
  - O arquivo dele na pasta do projeto vai junto (para a Lixeira com **Nenhum projeto**); as versões, os dados e os endereços continuam. Mover o próprio arquivo em **Arquivos** também move o item (veja [Itens mantidos também são arquivos](/guide/files-git#kept-things-are-files-too)).

Os detalhes de um projeto mostram o que ele contém nas abas **Visão geral** e **Arquivos** (veja [Detalhes de um projeto](/guide/projects#a-projects-details)). Excluir um projeto mantém o que ele continha, sem projeto: a caixa de busca o encontra, e a página dele pode movê-lo para outro projeto. Os arquivos que eles tinham continuam na pasta como arquivos comuns.

Para manter sua própria ordem, crie pastas de verdade em **Arquivos** do projeto (**Nova** → **Nova pasta**) e arraste arquivos para elas: são pastas comuns da pasta do projeto, como em todo o [Trabalhar com arquivos e pastas](/guide/files-git#work-with-files-and-folders). Para trazer uma pasta inteira deste computador, envie-a (**Enviar** → **Enviar uma pasta**) ou solte-a na aba **Arquivos**.

## Imagens, vídeos e sons que você mantém

Imagens, vídeos e sons que os agentes criam para você ficam na pasta da sessão (veja [Peça uma imagem, ou peça para alterar uma](/guide/documents-voice#ask-for-a-picture-or-have-one-changed), [Peça um vídeo](/guide/documents-voice#ask-for-a-video) e [Peça música, uma voz ou um som](/guide/documents-voice#ask-for-music-a-voice-or-a-sound)).

Para manter um, clique em **Manter** embaixo dele na conversa (com projetos, escolha aquele para onde ele vai): uma cópia é mantida, e continua lá depois que a pasta da sessão for limpa, e um modelo escreve o título e a descrição dela (veja [Títulos e descrições](#titles-and-descriptions)).

Em um projeto, ele também ganha um arquivo na pasta do projeto, ou em uma pasta que você escolher dentro dela; quando a imagem já era um arquivo nessa pasta, esse arquivo é usado, sem cópia (veja [Itens mantidos também são arquivos](/guide/files-git#kept-things-are-files-too)).

“Salvo; um título e uma descrição estão sendo escritos para ele” confirma (“Salvo em rascunhos; …” com uma pasta escolhida), e o botão passa a dizer **Mantida** e a abri-la.

Imagens, vídeos e sons seus entram do mesmo jeito: envie-os para **Arquivos** de um projeto, onde são arquivos como os outros, ou use **Enviar arquivos** na janela Nova para que sejam mantidos com um título e uma descrição escritos para eles (veja [Adicionar arquivos seus](#add-files-of-yours)).

O que você manteve em um projeto aparece em **Arquivos** como o arquivo dele, com um selo **Imagem**, **Vídeo** ou **Áudio**; clique nele para abri-lo (veja [Abrir uma imagem, um vídeo ou um som](#open-an-image-a-video-or-a-sound)).

Na **Visão geral** do projeto, ele aparece como um bloco com um quadro dele e o nome (enquanto está sendo escrito, “Escrevendo o título…”); o bloco de um vídeo mostra a duração sobre o quadro, e o bloco de um som mostra a forma de onda.

O **Mais** (⋯) do bloco tem:

- **Começar uma sessão com ele**, **Compartilhar com pessoas** (veja [Compartilhar com pessoas](#share-with-people)), **Mover para outro projeto** e **Baixar**.
- **Mostrar no Finder**, **Mostrar no Explorador de Arquivos** ou **Mostrar na pasta** (no app para computador).
- **Escrever o título e a descrição de novo** e **Excluir**, que o tira do que você manteve (o arquivo de onde ele foi salvo, se ainda estiver lá, continua) e coloca o arquivo dele na pasta do projeto na Lixeira (nunca um arquivo que já era seu).

O app mantém imagens (PNG, JPEG, WebP, GIF, AVIF), vídeos (MP4, WebM, MOV) e sons (MP3, WAV, M4A, AAC, OGG, OPUS, FLAC) desse modo, até 1 GB cada um e 5.000 no total, na pasta de dados do app. Os agentes podem trabalhar a partir do que você manteve: peça “use a imagem do barco que mantive para um cartão de aniversário”, e o agente a encontra.

## Títulos e descrições

Cada imagem ou vídeo que você guarda recebe um título e uma descrição escritos por um modelo que enxerga imagens: ele olha a imagem, ou dez quadros do vídeo distribuídos do início ao fim, reunidos em uma só imagem, com as palavras a partir das quais foi feito como pista.

Um som ele não consegue ouvir: o título e a descrição são escritos a partir do que o originou (suas palavras, sua letra ou roteiro, o modelo que o fez), e nada do som em si é enviado ao modelo. Eles são escritos no idioma do app.

Escolha o modelo em **[Configurações → Recursos → Imagens, vídeo e áudio → Legendas para o que você guarda](/settings?s=images&find=Captions%20for%20what%20you%20keep)**:

- **Onde executa**:
  - **Automático** (um modelo barato pelo OpenRouter quando você tem uma chave do OpenRouter, começando pelo Gemini Flash Lite do Google; senão o Claude Haiku pelo seu login do Claude Code quando você está conectado a ele, senão um dos seus modelos Custom que enxerga imagens)
  - **OpenRouter** (qualquer modelo do catálogo dele que enxerga imagens: **Escolher um modelo** abre a lista para pesquisar), **Claude** (**Claude Haiku**, **Claude Sonnet** ou **Claude Opus**, pelo seu login do Claude Code), **Ollama** ou **vLLM** (um modelo neste computador que enxerga imagens, em [Configurações → Modelos](/settings?s=models))
  - **Seus endpoints** (o modelo de um endpoint compatível com OpenAI; não se sabe se ele enxerga imagens, então aparece “pode não enxergar imagens”).
- **Modelo**: para Claude, Ollama, vLLM e seus endpoints, o modelo a usar.
- Abaixo deles, “Escrito por” e o modelo em uso, ou o motivo de nenhum modelo poder escrevê-los agora.

Escrevê-los custa uma fração de centavo pelo OpenRouter, e nada com um modelo neste computador. Os quadros de um vídeo precisam do ffmpeg no computador em que o app executa; sem ele, a seção avisa, e os vídeos recebem título e descrição a partir das palavras com que foram feitos, e aparecem sem imagem de capa. O ffmpeg também dá a um som o seu comprimento e a sua forma; sem ele, o cartão de um som mostra um ícone.

Quando nenhum modelo pôde escrevê-los, eles vêm das palavras com que a imagem, o vídeo ou o som foi feito (ou do nome do arquivo), e a página avisa, com **Tentar de novo** e **Escolher o modelo**. Você também pode escrever os seus: **Editar o título e a descrição** na página dele. O que você escrever permanece, até você escolher **Escrever de novo**.

## Abrir uma imagem, um vídeo ou um som

Uma imagem, um vídeo ou um som abre em uma página própria.

![Uma imagem guardada em sua própria página: a imagem, seu título e descrição, comentários e a origem de sua criação](images/library-media.webp)

A barra no alto tem:

- a seta de voltar (**Suas imagens guardadas**, **Seus vídeos guardados** ou **Seus sons guardados**), que vai para os Arquivos do projeto dele, ou para a página inicial quando ele não está em nenhum.
- o título, com “Uma imagem”, “Um vídeo” ou “Áudio” e o comprimento embaixo.
- **Começar uma sessão com ele**: a página inicial abre com ele na caixa de mensagem, e a nova sessão o recebe com a sua primeira mensagem. Escreva o que você quer fazer com ele, como “faça um pôster a partir disto”, e envie.
- **Editar**: uma imagem, um vídeo ou um som, em seu editor (veja [Editar imagens e vídeos](#edit-pictures-and-videos)).
- **Participação**: com pessoas, cada uma por um link próprio, com a quantidade ao lado (veja [Compartilhar com pessoas](#share-with-people)).
- **Baixar** e **Mais** (⋯), que tem:
  - **Editar o som** (o de um vídeo, no [editor de som](#the-sound-editor), salvo como um novo som), **Editar o título e a descrição** e **Escrever de novo**.
  - **Versões anteriores** (quando foi salvo por cima: veja [Voltar a uma versão anterior](#go-back-to-an-earlier-version)) e **Abrir a sessão** (a conversa de onde foi salvo).
  - **Mostrar no Finder**, **Mostrar no Explorador de Arquivos** ou **Mostrar na pasta** (no app para computador), **Mover para um projeto** (o projeto em que ele está aparece ao lado) e **Excluir**.

Abaixo, a imagem (clique nela para ver em tamanho real), ou o vídeo ou o som, para reproduzir (um som em um player grande, com a sua forma para avançar, o tempo e a velocidade), e ao lado (embaixo, em um celular):

- seu título e descrição, com o lápis para alterá-los, e o modelo que os escreveu.
- **Comentários**: em um ponto da imagem (um marcador numerado sobre ela), em um momento do vídeo ou do som (uma marca ao longo do tempo), ou no todo.
  - **Adicionar um comentário**, depois clique na imagem onde ele vai (ou deixe no todo); o comentário de um vídeo ou de um som fica no momento em que ele está (**No vídeo todo, então**, ou **No momento está em**).
  - Clique no momento de um comentário para ir até ele, ou em um marcador para escolher o comentário; responda, resolva, altere ou exclua como em um documento. Os comentários das pessoas com quem você compartilhou aparecem sob o nome delas, e os agentes os leem e respondem;
- **Feito com** (o modelo que o fez), **A partir das palavras** (do que foi feito), seu **Tamanho**, seu **Comprimento** (um vídeo, um som), o tamanho do **Arquivo**, quando foi **Mantida**, e **Salvo por** quando alguém com quem você compartilhou salvou esta versão (com **Versões anteriores**).
- para um vídeo, **Os quadros a partir dos quais a descrição foi escrita**: os dez quadros que o modelo viu (clique para ver em tamanho real).
- para um som, **Cantado ou falado**: a letra de uma música, ou as palavras lidas em voz alta.

## Criar uma página

Nos detalhes de um projeto, **Arquivos** → **Nova**, depois **Documento**, **Slides**, **Planilha**, **Página**, **Design**, **LaTeX**, **Diagrama**, **Painel** ou **Imagem**, cria um seu naquele projeto. As ações **Nova página**, **Novo documento**, **Novos slides**… da caixa de busca (Ctrl+K) abrem a mesma janela na página inicial ([Nova página](/?new=1)).

![A janela Nova no primeiro tipo, Página: uma caixa para descrevê-la a um agente e os pontos de partida prontos abaixo](images/library-new.webp)

O que abre lista os tipos ao longo do lado esquerdo (no alto, em um celular), então você ainda pode trocar o que criar:

- **Página**.
- **Design**: um pôster, um panfleto, uma postagem para redes sociais ou um cartão (veja [Designs: pôsteres, panfletos e postagens para redes sociais](#designs-posters-flyers-and-social-posts)).
- **Slides** (veja [Criar slides](#make-slides)).
- **Documento**, **Planilha**, **LaTeX**, **Notebook** e **Diagrama** (veja [Documentos](#documents), [Planilhas](#spreadsheets), [Documentos LaTeX](#latex-documents), [Notebooks](#notebooks) e [Diagramas](#diagrams)).
- **Painel**: um painel vazio, para fixar cartões de resposta (veja [Painéis](#boards)).
- **Imagem**: uma imagem em branco. Escolha o tamanho e o fundo, e o editor de imagens abre nela.

Uma linha no alto diz o que cada um é, e então vêm duas maneiras de criá-lo: descrevê-lo na caixa abaixo dessa linha, para um agente fazer, ou escolher o ponto de partida em **Ou comece por**, cada um desenhado como vai ficar. Para uma página:

1. Em **Ou comece por**, escolha por onde começar:
   - **Página em branco**: um título e algumas palavras, para você continuar.
   - **Notas**: uma página para escrever, salva enquanto você digita.
   - **Lista de tarefas**: coisas a fazer, marcadas conforme você avança.
   - **Acompanhamento**: um número por dia, com os últimos 30 dias desenhados.
   - Páginas feitas com os blocos e os bancos de dados do editor, para alterar como qualquer coisa que você cria:
     - **Notas de reunião**: a pauta, as decisões e os itens de ação.
     - **Plano do projeto**: objetivos, marcos e tarefas em um painel e em uma linha do tempo.
     - **Wiki**: um sumário, pessoas, perguntas e respostas.
     - **Diário**: uma entrada por dia em um calendário, cada uma sua própria página.
     - **Lista de leitura**: uma galeria de livros com situação e avaliação.
     - **Plano da viagem**: dias em um calendário, o que levar, um orçamento que soma sozinho.
     - **Controle de hábitos**: uma linha por dia, uma caixa para cada hábito, uma pontuação calculada.
   - **Importar uma página**, o último cartão: uma página feita a partir de Markdown, de uma exportação do Notion (.zip de **Markdown & CSV**, com seus bancos de dados), de um arquivo do Word ou de uma página da web, que abre em **Editar**.
2. Altere o **Nome**, na parte de baixo, se quiser.
   - Com projetos, **Em um projeto**, abaixo da lista à esquerda (abaixo dos cartões em um celular), diz onde ele vai (o projeto dos Arquivos em que você estava, e a pasta aberta ali, ou o projeto escolhido na página inicial, ou **Nenhum projeto**): clique nele para escolher outro, ou uma pasta dentro de um.
   - Clique em **Criar**, ou dê um clique duplo em um cartão para criá-lo na hora. Uma página em branco abre em **Editar**; as outras abrem prontas para usar.

Os slides começam pelo visual que você escolher, ou de um arquivo seu com **Abrir um arquivo do PowerPoint**, o último cartão (.pptx; veja [Criar slides](#make-slides)).

Um documento, uma planilha ou um documento LaTeX começa vazio, só com o nome (um documento LaTeX a partir do modelo que você escolher, um artigo se você não escolher outro), ou de um arquivo seu: **Abrir um arquivo do Word, PDF ou de texto** (.docx, .pdf, .md, .txt ou .html), **Abrir um arquivo do Excel ou CSV** (.xlsx, .ods, .csv ou .tsv) ou **Abrir um arquivo .tex ou .zip** (um arquivo LaTeX, ou um projeto inteiro em um .zip).

Um notebook começa com o nome dele como título e uma célula de código vazia, ou de **Abrir um notebook (.ipynb)**. Um diagrama começa como uma página em branco, ou de **Abrir um arquivo do draw.io ou Mermaid** (veja [Criar um diagrama](#make-a-diagram)). O arquivo vira uma página do seu tipo; o arquivo em si permanece como estava.

Para alterar o próprio arquivo, abra-o em Arquivos: ele abre no mesmo editor e salva de volta no arquivo (veja [Editar arquivos do Word, Excel, CSV e LaTeX](/guide/files-git#edit-word-excel-csv-and-latex-files)).

Ou descreva o que você quer na caixa no alto, **Descreva, e um agente faz** (“uma lista de bagagem para uma semana de trilha”, “um orçamento mensal para duas pessoas”), e clique em **Criar com IA** (ou pressione Enter): uma sessão começa na hora, e o agente cria e guarda o item com o nome que você deu, no projeto escolhido em **Em um projeto**.

O agente e o modelo são os que você escolheu por último na página inicial.

Para uma página, um design, slides, um documento, uma planilha ou um diagrama, a caixa tem abaixo os tipos que mais se pedem aos agentes (uma lista de bagagem, uma apresentação de pitch, uma carta de apresentação, um orçamento, um fluxograma…), e **Mais tipos** para todos os tipos que um agente sabe fazer bem ([Criado com IA a partir de um tipo](#made-with-ai-from-a-kind)).

O tipo que você escolhe fica marcado (clique nele de novo para tirar), e a caixa mostra o que dizer sobre ele: diga do que se trata, se quiser, e depois **Criar com IA**. Enquanto a caixa tiver palavras ou um tipo, **Faça você mesmo**, ao lado de **Criar com IA**, cria o que estiver escolhido em **Ou comece por**.

**Enviar arquivos**, no canto inferior esquerdo (o botão de envio na parte de baixo, em um celular), adiciona arquivos seus em vez disso, quantos você escolher, cada um transformado no que é, no projeto indicado em **Em um projeto** (veja [Adicionar arquivos seus](#add-files-of-yours)).

## Adicionar arquivos seus

Solte arquivos do seu computador em qualquer lugar dos **Arquivos** de um projeto para adicioná-los: quantos quiser, ou pastas inteiras (com seus arquivos e pastas vazias). Enquanto eles estão sobre a aba, uma linha diz para onde vão: “Solte para adicionar a ‘Tese’”.

Sem mouse, use **Enviar** na barra acima dos arquivos: ele adiciona arquivos, e o ▾ (**Mais formas de enviar**) tem **Enviar arquivos** e **Enviar uma pasta**, que **Nova** também tem. No celular, o **+** redondo na parte de baixo (**Adicionar a esta pasta**) tem as mesmas opções.

Eles são enviados como descreve [Enviar arquivos e pastas](/guide/files-git#upload-files-and-folders): o painel **Envios** no canto inferior direito mostra cada arquivo conforme ele vai, e um nome já usado pergunta se você quer **Substituir**, **Ignorar existentes** ou **Cancelar**.

- Os arquivos vão para a pasta mostrada como são, sem virar documentos: um PDF continua sendo PDF, um arquivo do Word continua sendo do Word. Uma pasta vem com seus arquivos. Eles aparecem como blocos entre os outros arquivos do projeto, cada um com sua primeira página ou a própria imagem.
- Um arquivo do Word, do Excel, CSV ou LaTeX em **Arquivos** abre nos editores do próprio app e é salvo de volta no arquivo (veja [Editar arquivos do Word, Excel, CSV e LaTeX](/guide/files-git#edit-word-excel-csv-and-latex-files)).
- Para manter a sua própria ordem, crie pastas nos **Arquivos** do projeto (**Nova** → **Nova pasta**) e arraste os arquivos para dentro delas.

Para que um arquivo seu vire uma página do app, use **Enviar arquivos** na janela Nova (veja [Criar uma página](#make-a-page)). Cada arquivo vira o que ele é, no projeto, em **Em um projeto**:

- Documentos e similares viram páginas do seu tipo, como **Nova** os cria a partir de um arquivo (veja [Criar uma página](#make-a-page)), até 30 MB:
  - Um arquivo do Word (.docx), Markdown, texto ou uma página da web (.html) vira um documento.
  - Um arquivo do Excel, OpenDocument ou CSV vira uma planilha, e um arquivo do PowerPoint (.pptx) vira slides.
  - Um arquivo .tex ou o .zip de um projeto LaTeX vira um documento LaTeX, e um notebook Jupyter (.ipynb) vira um notebook.
  - Um arquivo do draw.io (.drawio, .drawio.svg ou .drawio.png) ou Mermaid (.mmd) vira um diagrama.
- Uma imagem, um vídeo ou um som é guardado com um título e uma descrição escritos para ele (veja [Títulos e descrições](#titles-and-descriptions)): até 1 GB. Um que o app já tem, o mesmo arquivo com qualquer nome, não é guardado duas vezes: aparece “Já guardado”.
- Qualquer outro arquivo (um PDF, um .zip que não é projeto LaTeX, um arquivo grande demais para virar documento) não é guardado desta forma: a bandeja avisa, e para guardá-lo, solte-o nos **Arquivos** de um projeto, onde ele vai para a pasta do projeto.

Uma pequena bandeja no canto inferior direito mostra cada um desses arquivos conforme ele vai: quanto já foi, depois no que ele virou e em qual projeto, ou por que não pôde ser adicionado, em palavras simples. Clique em um arquivo ali para abrir no que ele virou. **Cancelar** interrompe os arquivos ainda não adicionados, e o ✕ ao lado de um interrompe só aquele.

Alguns arquivos vão por vez, os outros esperam a sua vez, e um arquivo grande vai em partes, para que uma conexão lenta ou instável não o perca.

No app para desktop neste computador, um arquivo escolhido assim é movido, não copiado: o original de um documento feito a partir dele vai para a Lixeira do app, de onde **Restaurar** o traz de volta (veja [Excluir e restaurar](/guide/files-git#delete-and-put-back)).

A exceção é uma página que não conseguiu guardar todo o arquivo (as notas de rodapé de um arquivo do Word, os gráficos de um arquivo do Excel, um arquivo LaTeX que lê outros da sua pasta): nesse caso o arquivo fica onde estava, e a bandeja diz o que falta na página.

Um arquivo na pasta de um projeto, nas pastas do próprio app ou nas do sistema é copiado, e o original continua lá. Em um navegador, e no app para desktop nas páginas de outra máquina (veja [Usar outras máquinas em um só app](/guide/devices#use-other-machines-from-one-app)), os arquivos são enviados e os originais continuam onde estavam.

## Abrir uma página

Uma página abre em tela cheia dentro do app, em uma tela própria. A barra no topo tem:

- a seta de voltar (**Voltar para os arquivos de Tese** para uma página em um projeto, que abre os detalhes do projeto em **Arquivos**; **Voltar** para uma página sem projeto, que vai para a página inicial).
- o título da página e, abaixo dele, a versão, quando mudou pela última vez e quantos dados ela guarda. Clique no título para mudar o título e a descrição.
- **Usar**, **Editar** e **Código**, e os tamanhos **Computador**, **Tablet** e **Telefone** (veja [Alterar uma página você mesmo](#change-a-page-yourself)).
- **Versões** (o relógio): as versões anteriores (veja [Voltar a uma versão anterior](#go-back-to-an-earlier-version)).
- **Exportar**: a página como PDF, documento do Word ou página da web (veja [Exportar para um arquivo](#export-to-a-file)).
- **Participação**: **Compartilhar com pessoas** (cada uma por um link próprio, para comentar ou editar), o endereço próprio da página para o seu celular e a publicação em um link (veja [Compartilhar com pessoas](#share-with-people), [Usar uma página no celular](#use-a-page-on-your-phone) e [Publicar uma página](#publish-a-page)).
- **Perguntar**: um agente altera a página enquanto você acompanha (veja [Alterar pedindo a um agente](#change-it-by-asking-an-agent)).
- **Mais** (⋯):
  - **O que ele guarda** (veja [Os dados que uma página guarda](#the-data-a-page-keeps)), **Bloquear a página** e **Com link de…** (veja [Bloquear uma página e as páginas que apontam para ela](#lock-a-page-and-the-pages-that-link-to-it)), **Editar o título e a descrição**, **Duplicar**, **Transformar em**
  - **Mover para um projeto** (com projetos; o projeto em que ela está aparece ao lado), **Abrir a página original** (uma página da web salva), **Abrir em uma nova aba** (abre a página no próprio endereço) e **Excluir**.
  - No rodapé, quantas palavras a página tem, seus caracteres e quanto tempo leva, aproximadamente, para ler.

No celular, **Usar**, **Editar** e **Código** são ícones, **Participação** é o ícone de compartilhar, **Perguntar** é o ícone de brilhos, **Exportar** fica em **Mais** (⋯) como **Baixar como**, e os tamanhos ficam de fora (o celular já é o tamanho).

Slides, documentos, planilhas, documentos LaTeX, notebooks, diagramas e painéis abrem, em vez disso, em seus próprios editores, com a mesma barra (veja [Editar slides](#edit-slides), [Documentos](#documents), [Planilhas](#spreadsheets), [Documentos LaTeX](#latex-documents), [Notebooks](#notebooks) e [Diagramas](#diagrams)).

As páginas feitas com o visual pronto do app seguem o tema claro ou escuro do app.

## Exportar para um arquivo

**Exportar** no topo de uma página, slides, documento, planilha, documento LaTeX, notebook ou diagrama aberto (no celular, **Mais** (⋯) → **Baixar como**), ou **Baixar como** no **Mais** (⋯) do bloco dele na **Visão geral** do projeto, salva-o como um arquivo nos seus downloads:

![O menu Exportar de uma apresentação de slides, listando PowerPoint, PDF, imagens dos slides e uma página da web](images/library-export.webp)


| O que você exporta | Os arquivos que ele gera |
| --- | --- |
| Um design | **Imagem (.png)**, **Imagem (.jpg)**, **PDF para imprimir**, **Página da web (.html)** |
| Uma página | **PDF**, **Documento do Word (.docx)**, **Página da web (.html)** |
| Slides | **PowerPoint (.pptx)**, **PDF**, **Imagens dos slides (.png)**, **Página da web (.html)** |
| Um documento | **Documento do Word (.docx)**, **OpenDocument (.odt)**, **PDF**, **Markdown (.md)**, **EPUB (.epub)**, **Texto simples (.txt)**, **Página da web (.html)** |
| Uma planilha | **Excel (.xlsx)**, **CSV (.csv)**, **PDF** |
| Um documento LaTeX | **PDF**, **Código-fonte LaTeX (.tex)**, **Projeto LaTeX (.zip)**, **Pacote do arXiv (.zip)** |
| Um notebook | **Notebook Jupyter (.ipynb)**, **Script Python (.py)**, **PDF**, **Página da web (.html)** |
| Um diagrama | **Imagem (.png)**, **Imagem SVG (.svg)**, **PDF**, **Arquivo do draw.io (.drawio)**, **Página da web (.html)** |
| Um painel | **PDF**, **Markdown (.md)**, **Página da web (.html)** |

### O que cada arquivo contém

**Um design**:

- **Imagem (.png)** ou **Imagem (.jpg)**: exatamente o seu tamanho, com o dobro de pixels. Um design de várias páginas gera uma imagem de cada, em um .zip.
- **PDF para imprimir**: cada página no seu próprio tamanho no papel. **Página da web (.html)**.
- **Baixar** no editor dele também tem 1× e 3× e um fundo transparente ([Redimensionar e baixar](#resize-and-download)).

**Uma página**:

- **PDF**: como aparece, em papel A4, ou Carta onde esse é o tamanho usual, com seus dados e seus fundos.
- **Documento do Word (.docx)**: seus títulos, parágrafos, listas, tabelas e links como os do próprio Word, seus gráficos e imagens como imagens, os valores dos campos como texto.
- **Página da web (.html)**: um arquivo que qualquer navegador abre, com o visual pronto dela.

**Slides**:

- **PowerPoint (.pptx)**, para PowerPoint, Keynote ou Google Slides. Ele tem:
  - cada slide com suas caixas de texto, formas, imagens (recortadas, com as cores alteradas), tabelas (inclusive células mescladas), gráficos e grupos ainda editáveis
  - ícones como imagens que continuam nítidas, e equações como imagens
  - vídeos do seu dispositivo como os do próprio PowerPoint (os do YouTube e do Vimeo como a imagem deles com um link)
  - os números dos slides e o rodapé, as cores e as fontes do tema, e as notas do apresentador
  - comentários (os do próprio PowerPoint, os abertos), transições (Morph como a do próprio PowerPoint) e animações.
- Ele fica no PowerPoint como fica aqui:
  - As fontes que seus slides usam vão dentro do arquivo (compactadas, como o PowerPoint guarda fontes), de modo que um computador sem nenhuma delas ainda as mostra. As palavras quebram, se espaçam e se ajustam como aqui.
  - Os gráficos são dispostos como aqui, com seus números em uma pasta de trabalho ao lado para o **Edit Data** do PowerPoint.
  - Cada layout do editor é um dos do PowerPoint, então **New Slide** os oferece e **Reset Slide** coloca as partes de um slide de volta no lugar.
  - O rodapé fica nas caixas de rodapé do próprio PowerPoint (**Insert → Header & Footer** as liga e desliga), e suas guias são as guias do PowerPoint.
  - As partes interativas e os efeitos de uma apresentação para a web viram imagens ou o equivalente mais próximo do PowerPoint, e um aviso depois do download diz o que mudou (veja [Slides para a web ou para o PowerPoint](#slides-for-the-web-or-for-powerpoint)).
- **PDF**: um slide por página.
- **Imagens dos slides (.png)**: um zip com uma imagem por slide, com o dobro do tamanho do slide. **Slide → Salvar este slide como imagem** no editor salva aquele em que você está.
- **Página da web (.html)**: a apresentação em um único arquivo pequeno, para apresentar de qualquer navegador, com suas fontes, imagens, modelos 3D e vídeos do seu dispositivo dentro dele (vídeos de até 40 MB cada), e com seus questionários, código e efeitos funcionando.

**Um documento**:

- **Documento do Word (.docx)**, para Word, Google Docs ou LibreOffice: diagramado como o editor o diagrama, de modo que as páginas do Word quebram onde as suas quebram.
  - Suas fontes vão dentro do arquivo, como o Word as guarda, de modo que o Word no Windows ou no Mac as mostra mesmo onde não estão instaladas (o Word na web mostra a fonte do Office mais próxima de cada uma, Arial no lugar de Inter).
  - Seus estilos, listas, listas de tarefas, citações, código, destaques, tabelas, imagens e legendas, equações, sumário, cabeçalho e rodapé, links, comentários e sugestões vêm como os do próprio Word.
- **OpenDocument (.odt)**: o arquivo do próprio LibreOffice, com seu papel, estilos, listas, tabelas, imagens, notas de rodapé, cabeçalho e rodapé, e um sumário que o **Atualizar** do LibreOffice preenche com os números das páginas. As equações vêm como seu LaTeX.
- **PDF**: no tamanho de papel e nas margens dele, com suas quebras de página.
- **Markdown (.md)**: suas palavras, títulos, listas, tabelas e links como texto simples.
- **EPUB (.epub)**: um e-book para Apple Books, Kobo ou qualquer leitor de e-books, com um capítulo em cada Título 1, seu índice a partir dos títulos, e suas imagens, equações e notas de rodapé dentro dele.
- **Texto simples (.txt)**: só as suas palavras, com listas com seus marcadores, as células de uma tabela separadas por tabulações e as notas de rodapé no final. **Página da web (.html)**.
- As alterações sugeridas vêm já aplicadas, e os comentários ficam no app.

**Uma planilha**:

- **Excel (.xlsx)**, para Excel, Google Sheets ou LibreOffice: todas as abas, com suas fórmulas, formatos, larguras de coluna e alturas de linha como são aqui, linhas congeladas, filtros, células mescladas, notas, comentários e gráficos.
  - Suas regras de como as células aparecem e do que aceitam vêm junto (as opções coloridas de uma lista, nas suas cores).
  - A impressão é como o app imprime: o nome no topo, a linha de cabeçalho em cada página, e na largura da página quando ela é larga.
  - O Excel não consegue levar fontes, então as células ficam em Arial, a fonte do Office mais próxima da do app.
- **CSV (.csv)**: os valores da primeira aba como aparecem. **PDF**: todas as abas como tabela.

**Um documento LaTeX**:

- **PDF**: composto pelo LaTeX, como a visualização o mostra.
- **Código-fonte LaTeX (.tex)**: o arquivo principal. **Projeto LaTeX (.zip)**: todos os arquivos e imagens, para compor em outro lugar, no Overleaf, por exemplo.
- **Pacote do arXiv (.zip)**: preparado antes para o arXiv (veja [O pacote do arXiv](/guide/researchers#the-arxiv-package)).

**Um notebook**:

- **Notebook Jupyter (.ipynb)**: suas células com as saídas, para Jupyter, VS Code ou Colab.
- **Script Python (.py)**: seu código, seu texto como comentários, cada célula marcada com `# %%`.
- **PDF**: suas células e saídas como aparecem. **Página da web (.html)**.

**Um diagrama**:

- **Imagem (.png)**: o dobro do tamanho, sobre fundo branco. **Imagem SVG (.svg)**: nítida em qualquer tamanho, para slides, documentos e sites, com suas imagens dentro dela. Um diagrama de várias páginas gera uma imagem ou um SVG de cada, em um .zip.
- **PDF**: cada página em papel do seu próprio tamanho.
- **Arquivo do draw.io (.drawio)**: todas as páginas, suas formas, conectores e aparências, para abrir no draw.io ou no diagrams.net.
- **Página da web (.html)**: o diagrama para mover e ampliar, em qualquer navegador.

**Um painel**:

- **PDF**, **Markdown (.md)** ou **Página da web (.html)**, cada cartão sob o seu título com seus dados como texto e tabelas. Os cartões em si só são desenhados no app; o botão de imagem no topo do painel o salva como aparece (veja [Painéis](#boards)).

Uma versão mais antiga em exibição é exportada como está. Os PDFs e arquivos do Word das páginas, os PDFs de slides, documentos e planilhas, e as imagens dos slides são feitos pelo navegador com o qual o app tira imagens; sem um, o app avisa, e **Configurações → Navegador** pode baixar um ([Configurações do navegador](/settings?s=browser)).

Os slides ainda podem ser impressos como PDF pelo seu próprio navegador: escolha **Save as PDF** na janela de impressão dele. O PDF de um documento LaTeX é feito pelo LaTeX no computador em que o app roda (veja [Documentos LaTeX](#latex-documents)).

Os agentes também podem exportar: peça “me envie a apresentação como arquivo do PowerPoint”, “faça um PDF da página do relatório” ou “me dê o orçamento como um arquivo do Excel”, e o agente entrega o arquivo na conversa.

## Designs: pôsteres, panfletos e posts para redes sociais

Um design é uma página formada por uma ou mais pranchetas de tamanho fixo, como no Canva ou no Adobe Express: um pôster, um panfleto, um post ou story do Instagram, uma miniatura do YouTube, um banner, um convite, um cartão de visita, um certificado, um menu, um cartão-postal ou um logo.

Você coloca palavras, formas, imagens, ícones e vídeos em qualquer lugar dele e o baixa como imagem ou como PDF para imprimir. Ele continua sendo uma página que você guarda: abre, salva, mantém suas versões, exporta e é publicado como as páginas, e seu próprio endereço o mostra ajustado à tela.

### Fazer um design

**Nova** em **Arquivos** de um projeto, depois **Design** ([ou Novo design na caixa de busca](/?new=design)):

![A janela Nova de um design: seus tamanhos (Post do Instagram no início) e os designs prontos para começar](images/library-design-new.webp)

1. Escolha o tamanho:
   - o botão sob **Ou comece por** o mostra (**Post do Instagram** no início), e um clique abre os tamanhos: **Redes sociais** (**Post do Instagram**, 1080 × 1080, e **Post do Instagram (retrato)**, 1080 × 1350; **Story, Reel ou TikTok**, 1080 × 1920; **Post do Facebook** e **Capa do Facebook**; **Post do X**; **Banner do LinkedIn**; **Miniatura do YouTube**, 1280 × 720, e **Banner do YouTube**)
   - **Imprimir** (**Pôster** em A4, A3, US Letter ou 18 × 24 pol.; **Panfleto (A5)**; **Convite (5 × 7 pol.)**; **Cartão de visita**; **Certificado**; **Menu**; **Cartão-postal (6 × 4 pol.)**) ou **Outros** (**Logo**).
   - **Tamanho personalizado** aceita largura e altura em pixels, milímetros ou polegadas.
2. Escolha um design pronto para esse tamanho (cada um aparece como ficará, com palavras e lugares de imagem para substituir), ou **Começar em branco**. As cores ao lado do tamanho o iniciam com as cores **Próprio**, as de **Seu tema**, as de **Sua marca** (com um [kit de marca](#your-brand-kit)) ou as de uma paleta (**Pôr do sol**, **Oceano**, **Floresta**…).
3. Mude o **Nome** se quiser e clique em **Criar** (ou dê um clique duplo no design): ele abre em **Editar**.

Ou descreva-o na caixa no alto, **Descreva, e um agente faz** (“um pôster para a nossa festa de rua em 14 de junho”), ou escolha um tipo abaixo dela ou em **Mais tipos** (um pôster de evento, um panfleto de promoção, um post de citação, uma miniatura do YouTube, um convite de festa ou casamento, um cartão de visita, um certificado, um menu, um logo…: [Feito com IA a partir de um tipo](#made-with-ai-from-a-kind)).

O agente o faz no tamanho que você escolheu, com as cores e as fontes do seu kit de marca, quando você tem um.

### Editar um design

**Editar** mostra as páginas do design sobre uma tela cinza, o painel **Adicionar** à esquerda, o que está selecionado à direita e uma barra no alto com **Desfazer**, **Refazer**, **Redimensionar**, **Baixar**, **Atalhos de teclado** e o zoom (**Ajustar**, **Zoom no que está selecionado**, ou de 25% a 400%; Ctrl+roda do mouse ou um gesto de pinça dá zoom onde está o ponteiro, Ctrl+0 ajusta de novo, Shift+2 dá zoom no que está selecionado; arraste a tela com Espaço pressionado ou com o botão do meio para se mover).

![Um design aberto em Editar: o painel Adicionar à esquerda, a prancheta no meio e suas cores e fontes à direita](images/library-design.webp)

- **Selecionar e mover**: clique em qualquer coisa para selecioná-la e arraste-a para onde quiser. Enquanto ela se move, guias rosa finas mostram o alinhamento com as bordas e o meio da página e com todas as outras partes da página (as dentro de grupos também), e ela se encaixa ali.
  - Entre duas outras partes em uma fileira, ou a uma distância igual à delas, os espaços aparecem com sua medida; e pequenos rótulos rosa dizem a que distância está a parte mais próxima de cada lado.
  - Segure Alt (⌘ no Mac) para mover sem encaixar, Shift para manter em linha reta e Ctrl (⌥ no Mac) para arrastar uma cópia e deixar a primeira onde estava.
  - Se houver uma parte bloqueada entre as selecionadas, as outras se movem e as bloqueadas ficam (uma nota avisa). As teclas de seta deslocam a parte em um pixel (com Shift, dez).
- **Tamanho e giro**: arraste um canto ou uma borda; os cantos mantêm a forma de uma imagem, de um ícone, de um grupo e de um texto (Shift mantém a de qualquer parte: a borda que você mais move conduz e o outro lado a acompanha).
  - As bordas que você move se encaixam nas bordas e nos meios das outras partes e nos da página, ou deixam a parte tão larga ou tão alta quanto outra (um **=** aparece nas duas), e um rótulo mostra sua largura e altura; Alt (⌘ no Mac) redimensiona sem encaixar.
  - Um texto redimensionado por um canto cresce junto; por um lado, ele flui para a nova largura. A alça redonda embaixo dele o gira (Shift: de 15° em 15°; ele para em 0° e nos passos de 45°).
- **Selecionar vários**: Shift+clique neles, ou arraste uma caixa pela página a partir de um ponto vazio. Mova-os juntos ou redimensione todos por um canto da caixa ao redor deles.
- **Camadas**: a última aba de **Adicionar** (ou **Camadas** no menu do botão direito) lista o que está na página, com o da frente primeiro, e os grupos com o que contêm.
  - Clique em uma para selecioná-la (Shift+clique ou Ctrl+clique seleciona mais), aponte para uma para vê-la contornada na página e arraste uma para cima ou para baixo para colocá-la na frente ou atrás das outras ao lado (no celular, pela alça à esquerda).
  - O olho a oculta: ela continua no design, mas não aparece, um clique na página não a seleciona e os downloads a deixam de fora (Ctrl+Shift+H oculta ou mostra o que está selecionado). O cadeado a mantém no lugar.
  - Dê um clique duplo em um nome (ou no lápis da que está selecionada) para dar a ela um nome seu; um nome vazio devolve o nome do tipo.
- **A barra sobre o que está selecionado**:
  - **Editar imagem** e **Cortar** para uma imagem, **Editar vídeo** para um vídeo, **Grupo** para várias partes, **Desagrupar** para um grupo, **Duplicar**, **Excluir**
  - **Bloquear no lugar** (uma parte bloqueada pode ser selecionada, mas não movida nem alterada até **Desbloquear**) e **Mais** (⋯, ou um clique com o botão direito, ou a tecla de menu, ou Shift+F10): **Recortar**, **Copiar**, **Colar**, **Duplicar**, **Excluir**, **Ordem** (**Trazer para frente**, **Trazer para a frente**, **Enviar para trás**, **Enviar para o fundo**)
  - **Alinhar à página** e **Alinhar entre si** (bordas esquerdas, centros, bordas direitas, topos, meios, bases; com três ou mais, **Distribuir na horizontal** e **Distribuir na vertical**), **Bloquear** ou **Desbloquear**, **Ocultar**, **Grupo** e **Desagrupar**
  - **Copiar o estilo** e **Colar o estilo** (suas cores, fonte e efeitos para outra parte), **Selecionar tudo**, **Camadas** e, em uma conversa, **Pedir ao agente**.
  - Um clique com o botão direito na própria página tem **Colar**, **Selecionar tudo**, **Camadas** e **Adicionar uma página**.
- **Palavras**: dê um clique duplo nelas (ou pressione Enter) para escrever; Enter começa uma nova linha, Esc para. Quando selecionadas, suas palavras também mudam na caixa do inspetor.
- **Grupos**: Ctrl+G agrupa o que está selecionado, Ctrl+Shift+G desagrupa; dê um clique duplo em um grupo para selecionar o que há nele (Esc volta para fora).
- **Páginas**: a linha acima de cada página tem **Mover esta página para cima**, **Mover esta página para baixo**, **Duplicar esta página** e **Excluir esta página**, e **Adicionar uma página** fica embaixo da última.

Palavras que você copia de outro lugar e cola aqui (Ctrl+V) viram uma caixa de texto na fonte do corpo do design.

Teclas:

| Teclas | O que fazem |
| --- | --- |
| Ctrl+Z, Ctrl+Shift+Z | Desfazer e refazer |
| Ctrl+D | Duplica |
| Ctrl+C, Ctrl+X, Ctrl+V | Copiar, recortar e colar (em outro design também, enquanto o app está aberto) |
| Ctrl+Alt+C, Ctrl+Alt+V | Copiar e colar o estilo |
| Ctrl+], Ctrl+[ | Trazer para frente e enviar para trás (com Shift, para a frente de tudo e para o fundo) |
| Alt+Shift+L | Bloqueia |
| Ctrl+Shift+H | Oculta |
| Ctrl+A | Seleciona tudo na página |
| Delete | Exclui |
| Ctrl+S | Salva |
| Shift+2 | Dá zoom no que está selecionado |
| Espaço com arrastar | Move a tela |
| Ctrl+/ | Lista todas as teclas (ou **Atalhos de teclado** na barra) |

### O que adicionar

**Adicionar** (à esquerda; em uma janela estreita, o botão **Adicionar**):

- **Texto**: **Adicionar um título**, **Adicionar um subtítulo**, **Adicionar um pouco de texto do corpo**, **Adicionar um pouco de texto** e **Combinações de fontes** (um título com uma linha embaixo, em duas fontes que combinam: **Ousado e moderno**, **Clássico**, **Amigável**…). Elas vêm nas fontes da sua marca ou nas do próprio design.
- **Elementos**:
  - **Formas** (retângulos, arredondados, círculos, triângulos, estrelas, um brilho, uma explosão, corações, setas, balões de fala, um arco, manchas, ondas, uma fita, um selo…), **Linhas** (lisa, tracejada, pontilhada, uma seta)
  - **Molduras para imagens** (um retângulo, arredondado, um círculo, um arco, manchas, uma flor, uma estrela, um coração, um hexágono…: solte uma imagem em uma delas para preenchê-la), **Adesivos** (uma explosão de promoção, um selo de “novo”, uma fita, um balão de fala, brilhos, uma seta)
  - **Ícones** e **Emoji**, e um **QR code** (um link ou quaisquer palavras, nas cores que você escolher).
- **Imagens**: **Deste dispositivo** (ou solte-as na página: sobre uma moldura ou uma imagem, elas entram nela), **Das suas imagens salvas**, **Fotos gratuitas**, **Criar com IA**, **Um desenho (SVG)** e **Colagens** (dois, três, quatro ou seis lugares de imagem lado a lado).
  - **Vídeos**: **Deste dispositivo**, **Dos seus vídeos salvos** ou **Criar com IA**: um vídeo é reproduzido no design, em movimento e sem som ou com seus controles.
- **Fundo**: uma cor, um degradê, um padrão (pontos, uma grade, listras, xadrez, linhas, ondas), uma imagem **Deste dispositivo** ou uma que **Criar com IA** desenha no formato da página.
- **Marca**: as cores, fontes e logos do seu kit de marca, **Aplicar minha marca a este design** e **Editar o kit de marca**.
- **Camadas**: o que está na página, com o da frente primeiro, para selecionar, reordenar, ocultar, bloquear e nomear ([Editar um design](#edit-a-design)).

O que você adiciona vai para o meio da parte visível da página, já selecionado.

### Mudar o que está selecionado

O inspetor à direita mostra o que está selecionado (sem nada selecionado, mostra a página: seu tamanho, seu fundo, **Cores neste design**, em que um clique em uma cor a muda em todos os lugares onde é usada, **Novas cores** para o design inteiro (uma paleta pronta, uma lida **A partir de uma imagem** neste computador, ou uma que **Sugerir** encontra para um clima com o modelo auxiliar), **Fontes** para o design inteiro e **Aplicar minha marca**).

- **Palavras**: o texto (e **Reescrever** ou **Escrever para mim**, que escreve palavras novas com o [modelo auxiliar](/settings?s=models&find=Helper%20model)), **Fonte** (as fontes do Google, com as da sua marca primeiro), tamanho e peso, **Negrito**, **Itálico**, **Sublinhado**, **Tachado**, **Maiúsculas**, **Cor**, **Alinhar**, **Altura da linha** e **Espaçamento entre letras**.
  - **Efeitos**: **Sombra**, **Elevar**, **Vazado**, **Contorno**, **Brilho**, **Neon**, **Eco**, **Emenda** ou **Degradê**, em uma cor que você escolher; **Destacar**, uma cor atrás das palavras; e **Curva**, que as curva para cima ou para baixo ao longo de um arco.
- **Imagens**:
  - **Editar imagem** (o [editor de imagens](#edit-pictures-and-videos), em uma aba: **Salvar** coloca a nova imagem na moldura, com um passo para desfazer), **Cortar** (ou um clique duplo: arraste a imagem dentro da moldura, e os cantos para dimensioná-la; Enter ao terminar)
  - **Substituir** (deste dispositivo, das suas imagens salvas, de fotos gratuitas ou criada com IA), **Alterar com IA**, **Remover o fundo** e **Apagar parte dela**
  - seu **Quadro** (uma forma em que ela é recortada), **Cantos**, **Borda** e **Sombra**; sua **Aparência** (**Vívido**, **Quente**, **Frio**, **Preto e branco**, **Sépia**, **Desbotado**, **Noir**, **Vintage**, **Dramático**) e seu **Brilho**, **Contraste**, **Saturação** e **Desfoque**; e sua **Descrição**.
- **Vídeos**: **Editar vídeo** (o [editor de vídeo](#the-video-editor): **Salvar** coloca o novo vídeo e seu quadro estático no lugar), um novo deste dispositivo ou dos seus vídeos salvos, e como ele **Reproduz**: **Em movimento, sem som** (repete sozinho, como um fundo em movimento) ou **Com controles**. Uma imagem ou um PDF do design mostra o quadro estático.
- **Formas e caixas**: seu preenchimento, contorno ou borda, cantos e sombra, e **Outra forma**. **Ícones**: sua cor, **Largura da linha** e **Outro ícone**. **Linhas**: cor, espessura, lisa, tracejada ou pontilhada, e uma seta na ponta. **Códigos QR**: seu link ou palavras e cores.
- **Posição**: seu lugar (X e Y), tamanho (L e A) e giro, onde ele se alinha **Na página** (esquerda, o meio na horizontal, direita, topo, o meio na vertical, base), sua **Ordem**, **Lançar** (imagens, formas e ícones) e o quanto ele é **Transparente**.
  - Com várias partes selecionadas: **Alinhar** (entre si), **Na página** (cada uma alinhada com a página), **Espaçado** (espaços iguais entre três ou mais), **Ordem** e **Agrupar**.

### Redimensionar e Baixar

**Redimensionar** faz uma cópia do design em outro tamanho (como o Magic Resize do Canva): escolha um tamanho e clique em **Fazer uma cópia** (ela abre ao lado, e o design em si não muda) ou em **Redimensionar este**. Suas partes são dimensionadas para caber e postas onde estavam: o que cruzava a página cruza a nova, o que tocava uma borda continua tocando e o que ficava na margem de uma borda a mantém. Confira a cópia: palavras longas podem precisar de um ajuste.

**Baixar** salva o design como você o vê (com as mudanças ainda não salvas): **PNG** (todos os pixels, e um **Fundo transparente** se quiser), **JPG** (arquivos menores) em 1×, 2× ou 3× o tamanho, ou **PDF para imprimir** (cada página no próprio tamanho no papel: um pôster A4 imprime em A4, um cartão de visita em 3,5 × 2 pol.).

Um design de várias páginas dá uma imagem de cada uma em um .zip, ou **Página** *n* sozinha. **Exportar** no alto de um design salvo oferece os mesmos arquivos ([Exportar para um arquivo](#export-to-a-file)). Eles são feitos pelo navegador com o qual o app tira imagens: sem um, o app avisa e [Configurações → Navegador](/settings?s=browser) pode baixar um.

### Seu kit de marca

**Marca** no painel **Adicionar**, **Editar o kit de marca** (ou **Configurar seu kit de marca**): o nome da sua marca, suas cores (escolhidas, ou **A partir de uma imagem**, lidas neste computador, ou sugeridas a partir de um clima com **Sugerir**, pelo modelo auxiliar), uma **Fonte do título** e uma **Fonte do corpo**, e seus logos. O app o guarda para todos os designs, em todos os dispositivos:

- os campos de cor e a lista de fontes as oferecem primeiro, e **Marca** em **Adicionar** põe seus logos, fontes e cores na página com um clique.
- **Aplicar minha marca** (em **Marca**, ou no inspetor da página) põe suas cores no lugar das principais do design e suas fontes nas palavras dele, com um passo para desfazer.
- **Nova** → **Design** oferece as cores de **Sua marca** para os modelos, e os agentes que fazem um design para você recebem o seu kit de marca.

## Slides

Os slides são guardados como páginas, com versões, uma imagem entre os arquivos do projeto e um endereço próprio. Você os edita como no PowerPoint, no Google Slides, no Keynote ou no Canva, com quizzes, 3D, código que executa e os efeitos da web neles (ou só o que o PowerPoint tem), imagens criadas e alteradas com IA, ideias de design e narração.

![O editor de slides: os slides à esquerda, o slide no meio com um título escolhido e o painel Formatar à direita](images/library-slides.webp)

Apresente-os em tela cheia ou com a visão do apresentador, usando o celular como controle remoto; salve-os como uma página web pequena, um arquivo do PowerPoint ou um PDF; e abra seus arquivos do PowerPoint como slides.

### Criar slides

- **Perguntar a um agente**: “faça 8 slides sobre o nosso primeiro ano, com um gráfico das vendas”, “transforme este relatório em uma apresentação curta com notas do apresentador”. O agente cria a apresentação e a guarda (nos **Arquivos** do projeto), e ela aparece na conversa como uma apresentação de slides; ao lado, você acompanha a criação, slide por slide.
- **Nova** nos **Arquivos** de um projeto, depois **Slides** ([ou Novos slides pela caixa de busca](/?new=slides)): escolha um visual (**Luz do dia**, **Meia-noite**, **Brasa**, **Floresta**, **Oceano**, **Noir**, **Flor** ou **Ardósia**, depois os temas que você salvou: veja [Meus temas e um logotipo](#charts-from-a-spreadsheet-slides-from-another-deck-and-my-themes)), **Widescreen (16:9)** ou **Padrão (4:3)**, um nome e **Criar**.
  - Descreva a apresentação na caixa no alto, **Descreva, e um agente faz**, ou escolha um tipo logo abaixo ou em **Mais tipos** (uma apresentação para investidores, uma aula, uma defesa de tese…: [Feito com IA a partir de um tipo](#made-with-ai-from-a-kind)).
  - Uma apresentação nova é feita para a web ([Slides para a web ou para o PowerPoint](#slides-for-the-web-or-for-powerpoint)).
- **A partir de um arquivo do PowerPoint**: **Nova** → **Slides** → **Abrir um arquivo do PowerPoint** (um .pptx, também .ppsx, .potx ou .pptm), ou **Manter uma cópia** no menu ⋯ de um arquivo desses que um agente entregou em uma conversa (os slides ficam no projeto da sessão).
  - Os slides dele se tornam slides que você edita aqui:
    - Cada parte onde estava: caixas de texto e formas com as palavras como aparecem (fontes, tamanhos, cores, marcadores, numeração e espaçamento, conforme o layout e o slide mestre), imagens (recortadas, com as cores alteradas) e tabelas.
    - Gráficos (a partir dos números guardados neles), grupos, conectores, vídeos dentro do arquivo e as equações do PowerPoint (como LaTeX).
    - Planos de fundo, notas do apresentador, comentários com as respostas, o rodapé, transições e animações simples.
  - As cores e as fontes do arquivo se tornam o tema dos slides.
  - O que não pôde vir junto é informado ao abrir: formas para as quais o editor não tem equivalente entram como caixas, desenhos livres como imagens deles, e SmartArt e objetos incorporados são deixados de fora; as fontes que o arquivo traz só aparecem onde o seu computador as tem.
  - Os arquivos feitos aqui voltam como os slides que eram (os de uma apresentação web, como o arquivo do PowerPoint os tem). Arquivos do PowerPoint 97–2003 (.ppt) não podem ser abertos: salve-os como .pptx no PowerPoint ou no LibreOffice antes. Uma apresentação aberta a partir de um arquivo do PowerPoint é feita para o PowerPoint.

### Editar slides

O editor de slides tem os slides à esquerda (na horizontal, abaixo do slide, no celular ou em uma janela estreita), o slide em edição no meio, os menus e uma barra de ferramentas acima dele, o painel lateral à direita (uma gaveta abaixo do slide no celular) e as **Notas do apresentador** abaixo do slide.

- **Os menus**: **Editar**, **Exibir**, **Inserir**, **Formatar**, **Organizar**, **Slide** e **Ferramentas**, ao lado do nome da apresentação (no celular ou em uma janela estreita, um único botão **Menus** os reúne). Cada ação tem suas teclas ao lado, e o que não serve para o que você escolheu fica esmaecido.
  - **Pesquisar nos menus** (a lupa no final deles, ou Alt+/) encontra qualquer ação pelas palavras: digite “recortar” ou “rodapé” e pressione Enter.
- **Os slides**: clique em um para editá-lo; arraste um para movê-lo na ordem.
  - O **Mais** dele (⋯, um clique com o botão direito ou a tecla de menu) tem **Novo slide** (um layout depois dele), **Slide feito com IA** ([Feito com IA a partir de um tipo](#made-with-ai-from-a-kind)), **Duplicar slide**, **Recortar**, **Copiar**, **Colar depois dele**, **Excluir slide**, **Pular este slide** (um slide pulado fica esmaecido, com um olho riscado), **Mover para cima**, **Mover para baixo**, **Plano de fundo…** e **Transição…**.
  - **Um slide** abaixo da lista adiciona um no final. Clique com Ctrl ou com Shift nos slides da lista para escolher vários e depois arraste, duplique, copie, recorte, exclua, pule ou mova todos juntos.
- **A barra de ferramentas**: **Desfazer** e **Refazer**.
  - **Novo slide** (**Slide feito com IA** no alto, depois um layout: **Título**, **Título e texto**, **Duas colunas**, **Seção**, **Texto e imagem**, **Imagem**, **Números grandes**, **Cartões**, **Passos**, **Orçamento**, **Gráfico**, **Tabela**, **Somente título**, **Encerramento** ou **Em branco**, e embaixo **Slides de outra apresentação**);
  - depois **Caixa de texto**, **Forma** (vinte, de retângulos a setas, estrelas e balões de fala), **Imagem** (**Deste dispositivo**, **De um endereço da web**, **Fotos gratuitas**, **Criar com IA**, **Desenho (SVG)** ou **QR code**), **Linha ou seta** (e conectores), **Tabela** e **Gráfico**, o **Pincel de formatação** e **Ideias de design** (a lâmpada: [Ideias de design e outros ajudantes para slides](#design-ideas-and-other-helpers-for-slides)).
  - Com palavras escolhidas, ela também tem **Reescrever**, a fonte delas, o tamanho, **Negrito**, **Itálico**, **Sublinhado**, **Tachado**, cor, alinhamento, **Lista com marcadores**, **Lista numerada**, recuo e **Link**. **Formatar → Texto** tem o resto: **Sobrescrito**, **Subscrito**, **Texto maior** e **Texto menor** (Ctrl+Shift+. e Ctrl+Shift+,), **Limpar a formatação**.
- **Escolher** uma parte é clicar nela; Shift+clique adiciona uma, e arrastar pelo slide escolhe tudo que o arrasto toca.
  - Arraste uma parte para movê-la: ela se encaixa no meio e nas bordas do slide, em outras partes e nas guias, com linhas rosa que mostram com o que ela se alinha ([Alinhar elementos](#line-things-up); segure Alt para movê-la livremente, Shift para mantê-la reta, Ctrl para arrastar uma cópia).
  - Arraste as alças dela para redimensioná-la (uma imagem, um ícone, uma equação ou um grupo mantém a forma; Shift faz o contrário) e a alça redonda acima dela para girá-la (Shift: de 15° em 15°). Uma linha tem uma alça em cada ponta.
  - Com várias partes escolhidas, uma moldura envolve todas: arraste as alças dela para redimensioná-las juntas (um canto mantém a forma que elas preenchem; Shift a libera) e a alça redonda acima dela para girá-las juntas.
  - **Caixa de texto**, **Forma** e **Linha ou seta** (Inserir, ou a barra de ferramentas) transformam o ponteiro em uma mira: arraste no slide para desenhar a parte nesse tamanho (ela se encaixa como uma parte em movimento), ou clique para colocá-la ali no tamanho padrão; Esc interrompe.
- **Grupos**: escolha duas partes ou mais e pressione Ctrl+G (**Organizar → Agrupar**, o mesmo no painel lateral, ou um clique com o botão direito); elas são escolhidas, movidas, redimensionadas, giradas, copiadas e animadas como uma só.
  - Clique duas vezes em um grupo para escolher uma parte dele (para alterar as palavras ou a cor dela separadamente); Esc, ou um clique fora dele, sai do grupo. Ctrl+Shift+G (**Organizar → Desagrupar**) torna-as partes independentes de novo.
- **Alterar palavras**: clique duas vezes nelas (ou escolha a parte e pressione Enter). Tab e Shift+Tab movem um marcador um nível para dentro ou para fora; Esc ou um clique em outro lugar conclui.
  - Clique duas vezes em uma imagem para recortá-la, na célula de uma tabela para digitar nela (Enter desce, Tab vai para a próxima célula), em um gráfico para alterar os números dele, em uma equação para alterar o LaTeX dela, em um ícone para escolher outro.
- **Localizar e substituir**: Ctrl+F encontra palavras em todos os slides (caixas de texto, formas, grupos, tabelas, títulos, rótulos e nomes de séries de gráficos, LaTeX de equações, quizzes, pontuações de quizzes e código) e nas notas do apresentador, marcando cada ocorrência e indo até o slide dela (um gráfico ou uma equação é escolhido, com os números ou o LaTeX no painel lateral).
  - Enter e Shift+Enter vão para a próxima e para a anterior. **Diferenciar maiúsculas de minúsculas**, **Palavras inteiras** e **Expressão regular** ficam ao lado das palavras.
  - Ctrl+H (**Editar → Localizar e substituir**) adiciona **Substituir** e **Substituir tudo**; a substituição assume o estilo das palavras que ela troca, e **Desfazer** desfaz de uma vez tudo o que um **Substituir tudo** fez.
- **O pincel de formatação** (o pincel na barra de ferramentas, ou **Formatar → Pincel de formatação**) copia o estilo da parte escolhida (o preenchimento, a borda, os cantos, a sombra e o estilo das palavras dela) para a próxima parte em que você clicar; clique duas vezes no pincel para aplicá-lo a várias e pressione Esc quando terminar.
  - **Editar → Copiar o estilo** (Ctrl+Shift+C) e **Colar o estilo** (Ctrl+Shift+V) fazem o mesmo pelas teclas.
- **Zoom**: **Exibir → Zoom** (**Ajustar o slide**, ou de 50% a 400%), Ctrl+Alt+= e Ctrl+Alt+-, Ctrl+rolagem (ou o gesto de pinça do trackpad) onde está o ponteiro, ou dois dedos em uma tela sensível ao toque. Um slide maior que o espaço dele rola; a porcentagem no canto inferior direito ajusta o slide de novo.
- **Chaves**: Ctrl+C, Ctrl+X, Ctrl+V e Ctrl+D copiam, recortam, colam e duplicam partes (também em outra apresentação enquanto o app estiver aberto; uma cópia também coloca as palavras das partes na área de transferência do sistema, e Ctrl+V cola as partes apenas enquanto essa cópia ainda for o que a área de transferência guarda, senão cola o que está lá agora: uma imagem, ou palavras como uma nova caixa de texto).
  - Delete as remove; as teclas de seta as deslocam um pouco (com Shift, de dez em dez); Ctrl+↑ e Ctrl+↓ as trazem para frente ou as enviam para trás (com Shift, para a frente de tudo ou para o fundo); Ctrl+A escolhe todas; Ctrl+M adiciona um slide;
  - sem nada escolhido, as teclas de seta vão para o próximo slide ou o anterior. Uma imagem colada ou solta no slide se torna uma parte dele, assim como um arquivo de vídeo solto nele, e um endereço do YouTube ou do Vimeo colado se torna um vídeo.
  - Um clique com o botão direito (ou a tecla de menu, Shift+F10, no que está escolhido) abre um menu feito das mesmas ações dos menus acima: em uma parte, **Recortar**, **Copiar**, **Colar**, **Duplicar**, **Excluir**, **Ordem**, **No slide** (**Alinhar** para várias), **Agrupar**, **Travar no lugar**
    - **Link…**, **Descrição (texto alternativo)…**, **Copiar o estilo**, o que a parte oferece (as ferramentas de uma imagem, **Comentar**, **Perguntar ao agente sobre isso**)
  - no slide vazio, **Colar**, **Selecionar tudo**, **Novo slide**, **Plano de fundo…**, as réguas, a grade e o encaixe, **Comentar** e **Apresentar a partir deste slide**; na célula de uma tabela, as linhas, as colunas, a mesclagem e o preenchimento dela. Ctrl+/ (**Ferramentas → Atalhos de teclado**) lista todas as teclas.
- **Todos os slides** (o botão de grade ao lado de **Apresentar**) mostra todos os slides de uma vez, para arrastá-los até a ordem certa; clique em um para editá-lo.

Ele se salva sozinho enquanto você edita, e uma linha na parte inferior diz **Salvo** ou **Salvando…** (veja [Editar em conjunto, ao vivo](#edit-together-live)); **Salvar** (Ctrl+S) guarda uma versão agora.

### Alinhar elementos

- **Guias inteligentes**: enquanto você arrasta uma parte, linhas rosa mostram com o que ela se alinha: as bordas ou o meio dela com os de outra parte (uma linha entre as duas, com pequenas marcas onde se encontram), ou com o meio e as bordas do slide e as suas guias (uma linha por todo o slide), e ela se encaixa ali quando está a poucos pixels.
  - A linha aparece sempre que há alinhamento, também quando você cai exatamente nele. As **distâncias** também aparecem: o espaço, em pixels do slide, até a parte vizinha de cada lado, e até a borda do slide onde não há nada no meio.
  - Um pequeno rótulo junto ao ponteiro diz onde a parte está (x, y) enquanto você a move, a largura × altura dela enquanto você a redimensiona e o ângulo dela enquanto você a gira.
  - O redimensionamento também se encaixa, a partir de qualquer alça: o canto de uma imagem (que mantém a forma) encaixa a borda que mais se move, uma parte girada se encaixa pela caixa que mostra, e uma largura ou altura igual à de outra parte recebe um **=** nas duas.
  - Segure **Alt** (**⌘** em um Mac) para mover ou redimensionar sem encaixar, **Shift** para manter um movimento reto, um redimensionamento proporcional (ou livre, para uma imagem) e uma rotação em passos de 15°, e **Ctrl** (**⌥** em um Mac) para arrastar uma cópia e deixar o original onde estava.
  - **Exibir → Encaixar em partes e guias** liga ou desliga tudo isso (ligado no início, lembrado neste dispositivo).
- **Guias**: **Exibir → Réguas e guias** mostra réguas ao longo do alto e da esquerda do slide (com zoom, elas ficam no alto e à esquerda da visão enquanto você rola).
  - Arraste uma guia para fora de uma régua (para baixo a partir da de cima, para o lado a partir da da esquerda); as partes se encaixam nela ao se mover.
  - Arraste uma guia para movê-la, ou de volta para a régua dela para removê-la; **Exibir → Guias** adiciona uma pelo meio na horizontal ou na vertical, ou remove todas. As guias são guardadas com a apresentação.
- **Conectores**: **Inserir → Linha ou seta → Conector reto** ou **Conector em cotovelo** (também sob o botão de linha da barra de ferramentas): com duas partes escolhidas, ele as une; senão, aparece solto no meio do slide.
  - Arraste uma ponta para perto de uma parte para ver o meio dos lados dela e solte em um deles para fixá-la ali; uma ponta fixada acompanha a parte quando ela é movida, redimensionada ou girada, e um conector em cotovelo mantém os ângulos retos.
  - Arraste uma ponta para longe para soltá-la (Alt: sem fixar); um conector movido sozinho se solta das partes que ficam. O **Caminho** do painel lateral torna qualquer linha **Reta** ou **Cotovelo**. No PowerPoint, eles são conectores próprios, ainda unidos às suas formas.
- **A grade**: **Exibir → Mostrar grade** a desenha, **Encaixar na grade** faz as partes se encaixarem nas linhas dela, e **Tamanho da grade** define a distância entre elas (de 10 a 80 pixels).
- **Espaços iguais**: enquanto você arrasta uma parte ao lado de outras em uma fileira (ou uma coluna), ela se encaixa onde o espaço é tão largo quanto o espaço entre as outras, ou na metade entre duas, e marcas rosa mostram os espaços com a largura deles.
- **Organizar**: **Agrupar** e **Desagrupar**; **Ordem** (**Trazer para a frente**, **Trazer para frente**, **Enviar para trás**, **Enviar para o fundo**).
  - **No slide** (até uma borda ou o meio; em um grupo, dentro do grupo) ou, com várias escolhidas, **Alinhar** umas com as outras (ou com o slide quando você marca **Alinhar ao slide**, aqui e no painel lateral) e distribuí-las por igual;
  - uma parte girada se alinha pela caixa que mostra; **Girar** para a direita ou para a esquerda de 90°, e inverter uma imagem; **Travar no lugar** (para cada parte escolhida).

### Imagens, ícones, equações e vídeos

- **Cortar uma imagem**: clique duas vezes nela (ou em **Cortar** no painel lateral, em **Formatar → Cortar a imagem**, ou clique com o botão direito).
  - A imagem inteira aparece, escurecida fora da moldura: arraste as bordas e os cantos da moldura, ou arraste a imagem por baixo da moldura; Enter mantém o corte, Esc deixa a imagem como estava. **Remover corte** no painel lateral mostra a imagem inteira de novo.
- **As cores de uma imagem**: em **Cores** no painel lateral há **Brilho**, **Contraste**, **Saturação**, **Desfoque**, **Transparente** e **Preto e branco**; **Redefinir** volta ao original.
- **Editar imagem** (no menu **Formatar**, com o botão direito ou no painel lateral) abre a imagem no editor de imagens, e o que você salvar lá toma o lugar dela ([Editar imagens e vídeos](#edit-pictures-and-videos)); **Alterar com IA** altera a imagem com palavras, tira o fundo dela ou apaga uma parte ([Criar imagens, desenhos, gráficos e vídeos com IA](#make-pictures-drawings-plots-and-videos-with-ai)).
- **A forma e a moldura de uma imagem**: em **Imagem** no painel lateral, **Forma** coloca a imagem em uma forma (**Retângulo**, **Cantos arredondados**, **Círculo**, **Elipse**, **Arco**, **Forma orgânica**, **Flor**, **Hexágono**, **Estrela**, **Coração**, **Triângulo**, **Losango**, **Pentágono** ou **Octógono**), e **Quadro** em uma moldura (**Foto instantânea**, **Telefone**, **Notebook** ou **Janela do navegador**, para uma captura de tela exibida em um dispositivo), com a imagem ajustada por dentro.
  - O PowerPoint mantém a forma como o contorno da imagem e a moldura como formas ao redor dela.
- **Inserir → Imagem → Fotos gratuitas**: fotos com licença aberta (Openverse: Flickr, Wikimedia Commons, museus e mais), de uso e alteração livres.
  - Pesquise (só as **Largo**, **Vertical** ou **Quadrado (1:1)**, se quiser), escolha uma e clique em **Usar** (ou clique duas vezes nela): ela vai para o slide com o título como descrição e o crédito nas notas do apresentador e, quando a licença pede crédito, com uma pequena legenda ao lado (**Crédito da foto**, uma parte que você pode mover).
  - Documentos e páginas também têm essas fotos.
- **Inserir → Imagem → QR code**: um link (ou qualquer texto) como um QR code que a câmera de um celular lê, nas cores que você escolher (**Seus quadrados**, **Seu fundo**, que pode ser transparente); o painel lateral as muda depois. No PowerPoint, ele é uma imagem do código.
- **Inserir → Ícone ou emoji**: cerca de dois mil ícones, encontrados pelos nomes (“arrow”, “chart”, “user”, “rocket”), e, na outra aba, emojis, colocados no slide como texto.
  - Um ícone fica nítido em qualquer tamanho; o painel lateral dá a ele uma cor (também a do tema, para mudar junto com o tema) e uma **Largura da linha**, e **Outro ícone** coloca um diferente no lugar.
- **Inserir → Equação**: uma equação escrita em LaTeX (`\frac{a}{b}`, `x^{2}`, `\sum_{i=1}^{n}`), desenhada tão grande quanto a caixa permitir, na cor do texto do tema. Altere-a no campo **Equação** do painel lateral (os botões abaixo dele inserem uma fração, uma raiz, uma soma, uma integral, uma matriz ou um símbolo), com a cor e o alinhamento dela.
- **Inserir → Vídeo**:
  - **Do YouTube ou do Vimeo** (o endereço do vídeo; a imagem dele aparece no slide, guardada com a apresentação)
  - **Deste dispositivo** (um arquivo MP4, MOV ou WebM de até 200 MB, guardado com a apresentação, com o primeiro quadro no slide; você também pode soltar o arquivo sobre o slide) ou **Criar com IA** ([Criar imagens, desenhos, gráficos e vídeos com IA](#make-pictures-drawings-plots-and-videos-with-ai)).
  - Ele toca quando você clica nele na apresentação, na visão do apresentador e na janela do público; o painel lateral define onde ele **Começa em** e **Termina em** (o player do Vimeo toca até o fim), e se ele **Toca quando o slide aparece**, toca **Sem som** ou **Toca de novo desde o início**.
  - **Editar vídeo** (no menu **Formatar**, com o botão direito ou no painel lateral) abre um vídeo do seu dispositivo no editor de vídeo ([Editar imagens e vídeos](#edit-pictures-and-videos)).
  - Na página própria de uma apresentação, no endereço dela ou publicada, um vídeo do seu dispositivo também toca ali, e um do YouTube ou do Vimeo abre no site dele.
- **Tabelas**: clique duas vezes em uma célula e depois clique em outra com Shift para marcar as células entre elas.
  - o painel lateral então tem **Mesclar células** (o texto delas vai junto na primeira), **Desmesclar células** e **Preenchimento da célula**, e botões para colocar uma linha ou uma coluna ao lado da célula marcada (**Inserir linha acima**, **Inserir linha abaixo**, **Inserir coluna à esquerda**, **Inserir coluna à direita**) ou tirar a linha ou a coluna dela (**Excluir linha**, **Excluir coluna**);
  - clicar com o botão direito em uma célula também mostra essas opções. **Mais uma linha** e **Mais uma coluna** acrescentam no fim.
- **Slide → Números dos slides e rodapé** (ou **Rodapé** na aba **Slide**): o **Número do slide**, a **Data** (**O dia em que é exibido**, ou **Escrita como** você digitar) e o texto do **Rodapé** na parte de baixo de todos os slides, **Não no slide de título** se quiser; **Não mostrar neste slide** (também na aba **Slide**) para um slide só.

### Gráficos de uma planilha, slides de outra apresentação e Meus temas

- **Inserir → Gráfico → De uma planilha**: escolha uma planilha que você salvou (**Buscar por nome**), a **Planilha** dela, uma de **Suas tabelas** ou as **Células** (“A1:D7”), a **Série** (**Ao longo das colunas** ou **Ao longo das linhas**) e o **Tipo** (colunas, barras, linhas, área, pizza ou rosca), e **Inserir o gráfico**.
  - O gráfico guarda de onde veio: quando a planilha mudar, **Atualizar a partir da planilha**, no painel lateral, o desenha de novo (cada série mantém a cor). Até 80 rótulos e 12 séries.
- **Slides de outra apresentação** (**Inserir → Novo slide**, ou a parte de baixo de **Novo slide** na barra de ferramentas): escolha uma apresentação que você salvou, marque os slides dela (**Marcar todas** ou **Desmarcar todas**) e clique em **Inserir slides**: eles entram depois do slide em exibição, com as imagens, os vídeos e as notas do apresentador (os comentários ficam na apresentação de origem), ajustados ao formato desta apresentação.
  - Onde as duas apresentações têm visuais diferentes, escolha **Manter o visual deles** ou **Usar o tema desta apresentação**; um slide que manteve o visual diz isso no alto da aba **Tema**, com **Usar o tema desta apresentação**.
- **Meus temas** (a aba **Tema**): **Salvar como meu tema** guarda as cores e as fontes desta apresentação (e o logotipo) com um nome. Eles ficam em **Meus temas** na aba **Tema** de todas as apresentações (clique em um para usá-lo; o menu **Mais** dele tem **Renomear** e **Excluir**) e entre os visuais em **Nova → Slides**. Até 60.
- **Um logotipo em todos os slides** (o **Logo** da aba **Tema**): uma imagem do seu dispositivo em um **Canto** de todos os slides, no **Tamanho** que você definir, **Não no slide de título** se quiser; na apresentação e no arquivo do PowerPoint também.

### Comentários nos slides

Escolha uma parte de um slide (ou nada, para o slide inteiro), depois **Inserir → Comentar** (Ctrl+Alt+M, ou **Comentar** com o botão direito), escreva o comentário e clique em **Comentar** (ou Ctrl+Enter). Uma pequena marca aparece no canto superior direito da parte (só no editor: nunca na apresentação, na página própria da apresentação nem nos arquivos); clique nela para ler o comentário.

**Comentários** no painel lateral (o balão de fala depois de **Tema**, com o número de comentários abertos) lista os comentários de todos os slides em ordem, cada um sob a parte em que está: clique em um para ir ao slide dele e escolher a parte. Cada um tem **Resposta**, **Resolver** (o visto) e, no menu **Mais** (⋯), **Editar** e **Excluir**; **Mostrar comentários resolvidos** traz de volta os resolvidos, com **Reabrir**.

Os comentários são salvos com os slides (**Salvar**); uma parte excluída deixa os comentários dela no slide.

Os agentes também leem os comentários e a parte em que cada um está. **Resolver com IA**, em um comentário ou no alto dos comentários para todos eles, faz um agente realizar as alterações pedidas, responder a cada um e resolvê-lo ([Resolver comentários com IA](#resolve-comments-with-ai)); as respostas dele aparecem como **Agente**. No arquivo do PowerPoint, os comentários abertos são os do próprio PowerPoint, com as respostas e tudo.

### Formatar, Animar, Slide e Tema

As quatro abas do painel lateral:

- **Formatar**: a parte escolhida. O nome dela, **Bloquear no lugar**, **Excluir** e **Perguntar ao agente sobre isso**.
  - para textos, a **Fonte**, o **Tamanho**, a cor, onde ficam **Para cima e para baixo**, o **Espaçamento entre linhas** (e o espaço depois de um parágrafo), o espaço **Dentro**, e **Texto menor quando não cabe**; o **Preencher** dela (uma cor, nenhuma, ou esmaecendo em outra), a **Borda** (cor, largura, tracejado, cantos) e a **Sombra**; o tipo de uma forma;
  - de uma imagem, o **Ajustar** (**Preencher**, **Inteira** ou **Esticar**), **Cortar**, **Forma**, **Quadro**, cantos, inversões, borda, descrição e **Cores**, com **Editar imagem** e **Alterar com IA**;
  - de uma linha, a cor, a largura, o estilo e o que ela **Começa com** e **Termina com** (uma seta ou um ponto); de uma tabela, as linhas, as colunas, a linha de cabeçalho, as linhas sombreadas, as cores e as células mescladas;
  - de um gráfico, o **Tipo** (colunas, barras, linhas, área, pizza ou rosca), o título, a legenda, os valores, o empilhamento, a grade e os **Dados**, uma linha por rótulo e uma coluna por série, com **Fazer um gráfico disto** (qualquer tipo de gráfico dos números dele, desenhado por um código que um agente escreve, no lugar dele) e, para um gráfico de uma planilha, **Atualizar a partir da planilha**;
  - a cor e a largura da linha de um ícone; o LaTeX de uma equação; o endereço de um vídeo e como ele toca; o texto e as cores de um QR code; as configurações próprias de uma parte interativa ([Partes interativas](#interactive-parts)); o **Desagrupar** de um grupo.
  - Em uma apresentação para a web, os textos também têm um **Efeito de texto**, os preenchimentos têm **Vidro fosco**, e toda parte tem **Quando o ponteiro está sobre ele** ([Efeitos para a web](#effects-for-the-web)). Todo seletor de cor tem as cores do tema, **Outra cor** e, onde o navegador tem esse recurso (Chrome e Edge), **Pegar uma cor da tela**.
  - Depois **Posição e tamanho** (em pixels do slide, 1280 de largura; uma parte em um grupo mostra onde está no slide, e uma posição ou giro que você digitar ali a move no slide), o giro e o quanto ela é transparente
    - **No slide** (até uma borda ou o meio) e a ordem da frente para trás, e um **Link** (um endereço, ou #3 para o slide 3).
  - Com várias partes escolhidas: **Agrupar**, alinhe, distribua uniformemente ou exclua.
- **Animar**: **Animar todos os slides**, no alto, anima a apresentação inteira de uma vez ([Ideias de design e outros ajudantes para slides](#design-ideas-and-other-helpers-for-slides)).
  - Escolha uma parte e depois um efeito em **Entra** (**Aparecer**, **Esmaecer**, **Voar**, **Flutuar**, **Zoom**, **Revelar**, **Quicar**), **Se destaca** (**Pulsar**, **Girar**, **Expandir**, **Tremer**) ou **Sai**; uma apresentação para a web tem mais efeitos, e animações que começam quando uma parte é clicada ([Efeitos para a web](#effects-for-the-web)).
  - **Em ordem** lista as animações do slide com o clique em que cada uma começa;
  - abra uma para mudar o efeito, o lado de onde ela entra (**De**) ou para onde sai (**Para**), quando ela **Começa** (**Em um clique**, **Com o anterior** ou **Depois da anterior**), quanto tempo leva e quanto espera antes, e, para textos, **Um parágrafo por vez**.
  - As setas a movem para antes ou depois; **Reproduzir** mostra o slide como ele vai tocar. Um grupo é animado como um só.
- **Slide**: o **Fundo** dele (o do tema, uma cor, uma cor esmaecendo em outra, ou **Uma imagem**, escurecida atrás de textos, ou uma feita para ele com **Criar com IA**; em uma apresentação para a web também um **Fundo animado** ou **Um vídeo ao fundo**) e **Usar em todos os slides**.
  - a **Transição** dele ao entrar (**Esmaecer**, **Entrar empurrando**, **Revelar**, **Capa**, **Zoom**, **Dividir** ou **Transformar**, e em uma apresentação para a web **Cubo**, **Virar**, **Dissolver**, **Círculo**, **Persianas** e **Glitch**; de qual lado, quanto tempo), se ele **Continua** **Em um clique** ou **Sozinho** depois de alguns segundos, e **Usar em todos os slides**;
  - a **Narração** dele ([Narrar, ensaiar e gravar uma apresentação](#narrate-rehearse-and-record-a-slideshow)); **Pular este slide**; e o **Rodapé**.
  - **Transformar** desliza o que este slide tem em comum com o anterior de onde estava para onde está, crescendo, girando e mudando de cor pelo caminho, enquanto o resto esmaece: duplique um slide, mova, redimensione, gire ou mude a cor das partes dele e dê à cópia **Transformar**.
  - As partes combinam quando uma foi copiada da outra, ou pelo nome, pelo texto ou pela imagem.
- **Tema**: um visual **Pronto para usar**, um de **Meus temas**, ou as **Cores** da própria apresentação (fundo, texto, títulos, texto discreto, destaque, sobre o destaque, preenchimento suave e seis para gráficos) e as **Fontes** dos títulos e do corpo; um **Logo**; o **Formato do slide**.
  - e **Feito para** (**A web** ou **PowerPoint**: [Slides para a web ou para o PowerPoint](#slides-for-the-web-or-for-powerpoint)), com, em uma apresentação para a web, a **Barra de progresso na apresentação**. As partes coloridas com as cores do tema mudam junto com ele.

### Apresentar

**Apresentar** inicia a apresentação de slides a partir do slide em que você está, em tela cheia; a seta ao lado tem **Desde o início**, **Deste slide** e **Modo do apresentador, com notas** (também no menu **Slide**), e **Tocar a narração**, **Ensaiar com o treinador** e **Gravar um vídeo** (também em **Slide → Mais formas de apresentar**: veja [Narrar, ensaiar e gravar uma apresentação](#narrate-rehearse-and-record-a-slideshow)). Na apresentação:

- um clique, →, ↓, Espaço, N ou Page Down avança (a próxima animação, depois o próximo slide); ←, ↑, Backspace ou Page Up volta; em uma tela de toque, deslize ou toque.
- o número de um slide e Enter vai até ele; Home e End vão ao primeiro e ao último.
- **B** (ou .) deixa a tela preta e **W** (ou ,) branca (de novo para voltar); **G** mostra todos os slides, para ir direto a um.
- **L** transforma o ponteiro em um ponteiro laser; **P** é uma caneta para desenhar no slide, em uma de algumas cores, e **E** apaga o que ela desenhou (os desenhos somem quando o slide muda); **C** mostra legendas ao vivo do que você diz na parte de baixo do slide, onde o navegador transforma fala em texto (o Chrome e o Edge fazem isso).
- **V** mostra você, pela sua câmera, em uma bolha redonda sobre os slides: arraste-a para onde quiser, deixe-a **Menor** ou **Maior**, espelhe-a ou não, e V de novo a esconde (este navegador lembra onde ela estava); **K** pausa e toca uma narração ([Narrar, ensaiar e gravar uma apresentação](#narrate-rehearse-and-record-a-slideshow)).
- um vídeo toca quando você clica nele; código personalizado, páginas da web e 3D são executados, e os quizzes recebem suas respostas ([Partes interativas](#interactive-parts)).
- os controles no canto inferior esquerdo aparecem quando o ponteiro se mexe, com botões para o laser, a caneta e as legendas, **Sua câmera (V)**, **Controle remoto no celular** (seu celular como controle remoto: [Narrar, ensaiar e gravar uma apresentação](#narrate-rehearse-and-record-a-slideshow)) e, em uma apresentação narrada, **Pausar a narração (K)**; Esc encerra (ou guarda antes o laser ou a caneta).

O **modo do apresentador** mostra o slide, o próximo (ou que ainda vem mais coisa neste), as notas do apresentador (maiores ou menores com − e +), um cronômetro que você pode pausar e reiniciar, a hora, e **Voltar** e **Próxima**; o slide dele tem também os controles da apresentação, sua câmera e o controle remoto no celular.

**Abrir a janela do público** abre a apresentação em uma janela própria: arraste-a para a outra tela ou para o projetor e dê um clique duplo nela para ir à tela cheia. Ela acompanha o modo do apresentador, e o modo do apresentador a acompanha; o laser, a caneta, as legendas e a tela preta ou branca aparecem nela também, e ela mostra sua câmera se você a ligar lá.

Os slides também podem ser apresentados a partir do próprio endereço em um celular ou de um link publicado, e a exportação como **Página da web** os executa em qualquer navegador ([Slides para a web ou para o PowerPoint](#slides-for-the-web-or-for-powerpoint)); as equações são desenhadas em qualquer lugar, mesmo sem internet.

## Slides para a web ou para o PowerPoint

Uma apresentação é feita para a web ou para o PowerPoint. Feita para a web, ela tem tudo o que o PowerPoint tem e mais o que só um navegador faz: [partes interativas](#interactive-parts) (código que é executado, páginas da web, quizzes e 3D) e [efeitos](#effects-for-the-web) (animações que um clique em uma parte inicia, palavras que surgem uma a uma, transições de cubo e de glitch, fundos animados).

Feita para o PowerPoint, ela se limita ao que o PowerPoint tem, então seu arquivo do PowerPoint abre igual no PowerPoint, no Keynote e no Google Slides. Uma nova apresentação é feita para a web; uma apresentação aberta a partir de um arquivo do PowerPoint é feita para o PowerPoint.

- **Tema → Feito para**: **A web** (tudo: código personalizado, quizzes, 3D, os efeitos da web) ou **PowerPoint** (só o que o PowerPoint tem). **Ferramentas → Compatível com o PowerPoint**, com um visto, faz o mesmo.
- Tornar uma apresentação compatível com o PowerPoint pergunta antes
  - **Tornar compatível com PowerPoint?**, com o que o PowerPoint não consegue manter e no que isso se transforma, slide por slide (“O código personalizado vira a sua imagem”, “Um quiz vira caixas de texto, com a resposta nas notas do apresentador”, “Um efeito vira o mais próximo dos efeitos do PowerPoint”, “O fundo animado é deixado de fora”…), ou “Nada muda nela.” **Tornar compatível** faz isso, e Desfazer traz tudo de volta
  - **Feito para → A web** depois dá de novo o formato web, sem essas partes.
  - Enquanto uma apresentação é compatível com o PowerPoint, as partes e os efeitos do formato web não são oferecidos, exceto por **Inserir → Interativo**, que pergunta antes, **Usar o formato web?**: a apresentação deixa de ser compatível com o PowerPoint quando a parte entra. **Inserir → Código** funciona nos dois.
- **Uma apresentação web salva como PowerPoint** (**Exportar → PowerPoint (.pptx)**): só o arquivo muda.
  - Uma parte ao vivo vira uma imagem dela em execução (tirada pelo navegador do app: [Configurações → Navegador](/settings?s=browser)) ou, se não, a sua própria imagem.
  - Um quiz vira caixas de texto com a resposta nas notas do apresentador, e uma pontuação de quiz vira palavras. O código vira palavras coloridas, e um vídeo atrás de um slide vira um vídeo ao fundo.
  - Cada efeito e transição vira o mais próximo dos efeitos do próprio PowerPoint (um cubo vira Empurrar, uma máquina de escrever vira Aparecer).
  - Fundos animados, efeitos de texto, vidro fosco, efeitos de ponteiro e a barra de progresso são deixados de fora. Uma nota depois do download diz o que mudou (“Feito para o PowerPoint: …”). Uma parte ao vivo sem nenhuma imagem é deixada de fora do arquivo.
- **A apresentação como página da web** (**Exportar → Página da web (.html)**): um arquivo pequeno que se apresenta sozinho em qualquer navegador, com suas fontes, imagens, modelos 3D e vídeos do seu dispositivo dentro dele (até 40 MB cada; um maior mostra a imagem estática).
  - Funciona sem internet, exceto o 3D (que carrega seu código da web), as páginas da web nos slides, os vídeos do YouTube e do Vimeo, e o que o código personalizado carrega.
  - Ela não toca a narração. Os agentes também a entregam (“me envie a apresentação como uma página da web”).

## Partes interativas

Uma apresentação web pode ter partes que fazem algo, em **Inserir → Interativo** (**Código personalizado**, **Página da web**, **Quiz**, **Pontuação do quiz** e **3D**) e **Inserir → Código**. Cada uma tem suas configurações na aba **Formatar** do painel lateral:

- **Código** (também em uma apresentação para o PowerPoint): código mostrado com cores, como em um editor: seu **Idioma** (Python, JavaScript, SQL e muitos outros, ou **Texto simples**), **Cores** (**Escuro**, **Claro** ou **O da apresentação**), **Tamanho**, **Números de linha** e **Linhas iluminadas** (“2-4,7”: elas se destacam, o resto fica esmaecido). No PowerPoint, palavras coloridas.
- **Código personalizado**: uma pequena página da web própria (HTML, com seu CSS e JavaScript), executada em um quadro que não alcança nada além dele; as cores e as fontes da apresentação são suas variáveis de CSS.
  - Comece por uma opção **Pronto para usar** (**Um botão que conta**, **Um cronômetro regressivo**, **Bolas quicando**, **Barras que crescem**), escreva no painel ou use **Pedir a um agente que escreva**.
  - **Recebe cliques na apresentação** dá a ele os cliques e as teclas lá (senão, um clique nele passa para o que vem a seguir); **Sua imagem** aparece onde ele não pode ser executado (no PowerPoint, no papel) e até ele começar. Ele pode carregar bibliotecas do jsDelivr, unpkg ou cdnjs.
  - Um gráfico feito em uma apresentação web também vem como um desses, em movimento e respondendo ao ponteiro ([Criar imagens, desenhos, gráficos e vídeos com IA](#make-pictures-drawings-plots-and-videos-with-ai)).
- **Página da web** (**Uma página da web**: um endereço, ou o código de incorporação que um site fornece, depois **Adicionar**): um site no slide, que recebe cliques na apresentação; os do YouTube e do Vimeo viram seus players.
  - Só aparecem sites que permitem que outros os mostrem em um quadro (alguns que exigem que você esteja conectado a eles podem não funcionar), e endereços deste computador ou da sua rede são recusados. Tem **Cantos** e **Sua imagem**.
- **Quiz**: uma **Pergunta** e suas opções (até 8; **Uma opção** adiciona uma), cada uma com o que é **Dito quando é escolhido**.
  - Marque a certa, ou, com **Várias estão certas**, as certas (as pessoas então tocam em **Conferir as respostas**), ou nenhuma para uma enquete (o que as pessoas escolhem aparece, e nada é pontuado); **Dito depois que é respondido** aparece quando há uma resposta.
  - Seu visual: **Opções** em uma coluna ou duas a duas, a fonte, o tamanho e as cores. Na apresentação, uma escolha mostra na hora se está certa ou errada.
- **Pontuação do quiz**: palavras com a pontuação até o momento, dos quizzes da apresentação respondidos durante a apresentação: {right}, {total} e {percent} viram os números (“Você acertou {right} de {total}”).
- **3D**:
  - uma forma (**Cubo**, **Bola**, **Anel**, **Nó**, **Cone**, **Cilindro**, **Gema** ou **Palavras** suas) ou um modelo seu (um arquivo .glb, ou um .gltf escolhido junto com seus arquivos, até 12 MB, de um app 3D ou de um site de modelos gratuitos), seu **Material** (**Próprio** para um modelo, **Fosco**, **Brilhante**, **Metal**, **Vidro**, **Estrutura de arame** ou **Desenho animado**)
  - **Cor**, **Iluminação** (**Luzes de estúdio**, **Luz suave**, **Luz dramática** ou **Luzes de neon**) e o que fica **Atrás dela**
  - em **Girando**, **Sozinho** (graus por segundo), **Os espectadores podem girar e dar zoom**, **Visto de** e **Quão perto**.

Código personalizado, páginas da web e 3D são executados na apresentação, no modo do apresentador, na janela do público e na página da web da própria apresentação. No editor, eles mostram sua imagem: escolha um e toque em **Executar** embaixo dele (ou **Formatar → Executar aqui**) para testá-lo ali, e **Parar**.

No PowerPoint, no papel e nas imagens dos slides, eles também mostram sua imagem. O 3D carrega seu código do jsDelivr, então precisa de internet; a apresentação de uma sessão confidencial não carrega nada da web, então nela o código personalizado que não precisa de mais nada é executado, mas páginas da web e 3D não.

## Efeitos para a web

Uma apresentação web tem mais do que os efeitos do PowerPoint (uma apresentação feita para o PowerPoint não os oferece):

- Aba **Animar**: mais efeitos, depois dos do PowerPoint: entrada, **Desfoque**, **Subir**, **Cair**, **Virar**, **Balançar**, **Entrar rolando**, **Surgir**, **Máquina de escrever** e **Contagem crescente** (para palavras), e **Desenhar as linhas** (linhas, formas e ícones).
  - destaque, **Brilho**, **Mexer**, **Batimento**, **Balanço de gelatina**, **Piscar**, **Subir e descer** e **Explosão de confete**; saída, **Desfoque**, **Cair**, **Virar**, **Entrar rolando** e **Surgir**. Uma animação também tem:
  - **Começa** → **Quando uma parte é clicada**: escolha **A parte** na lista, ou **Escolher no slide** (Esc interrompe). Na apresentação, cada clique nessa parte a executa de novo, à parte dos cliques do próprio slide, e uma parte que entra assim fica escondida até então.
  - **Mexe**: **Suavemente**, **Com uma mola**, **Com um quique**, **De forma constante** ou **Com agilidade**.
  - **Palavras** (caixas de texto e formas): **Tudo de uma vez**, **Palavra por palavra** ou **Letra por letra**.
  - **Continuar** (um efeito de destaque): ele segue sem parar (∞ na lista).
- Aba **Slide**: as transições **Cubo**, **Virar**, **Dissolver**, **Círculo**, **Persianas** e **Glitch**.
  - um **Fundo animado** (**Aurora boreal**, **Partículas à deriva**, **Céu estrelado**, **Ondas**, **Malha de cores**, **Grade animada** ou **Luzes suaves**, nas cores do tema, em movimento na apresentação e parado aqui, mais lento onde o seu dispositivo pede menos movimento);
  - e **Um vídeo ao fundo** (**Deste dispositivo** ou **Um neste apresentação**), tocado sem som, sem parar, atrás do slide (**Mais escuro** o escurece).
- Aba **Formatar**: um **Efeito de texto** para palavras (**Gradiente de cor**, **Brilho**, **Letras com contorno**, **Neon** ou **Sombra longa**), **Vidro fosco** para um preenchimento (o que está sob a parte aparece através, desfocado), e **Quando o ponteiro está sobre ele** para qualquer parte (**Sobe**, **Cresce**, **Brilha** ou **Inclina-se na direção dele**, na apresentação em um computador).
- Aba **Tema**: **Barra de progresso na apresentação**, uma linha fina no topo na cor de destaque.

Um arquivo do PowerPoint recebe, em vez disso, o mais próximo dos efeitos dele ([Slides para a web ou para o PowerPoint](#slides-for-the-web-or-for-powerpoint)).

## Ideias de design e outros auxiliares para slides

- **Ideias de design** (a lâmpada na barra de ferramentas, ou **Slide → Ideias de design**): três maneiras de organizar o slide em que você está, feitas com as próprias palavras, imagens e números dele (nada inventado, nada deixado de fora), no lugar do painel lateral.
  - São as que combinam com o que ele contém: **Imagem ao fundo**, **Número grande**, **Meio a meio**, **Cartões**, **Passos**, **Uma afirmação**, **Faixa lateral**, **Em colunas**, **Grade de imagens**, **Gráfico primeiro**, **Orçamento**, **Página de revista** ou **Centralizado**.
  - Clique em uma para colocá-la no slide (“No slide” a marca, e Desfazer a tira); **Mais ideias** desenha outras. O [modelo auxiliar](/settings?s=models&find=Helper%20model) as desenha (“Por Claude” quando o app o escolhe).
- **Reescrever** (o primeiro na barra de ferramentas de texto, com uma caixa de texto ou uma forma selecionada): as palavras selecionadas (ou todas) **Mais curto**, **Mais longo**, **Mais simples**, **Mais formal**, **Mais amigável**, com **Corrigir ortografia e gramática**, **Traduzir para** (doze idiomas, ou **Outro idioma**) ou **Diga como reescrever**, pelo modelo auxiliar, com o mesmo visual.
  - Desfazer traz de volta. Os documentos também têm isso.
- **Animar todos os slides** (no topo da aba **Animar**):
  - **Sutil** (as coisas surgem com um esmaecer, calmo e rápido)
  - **Animado** (as coisas sobem e deslizam para dentro, as linhas se desenham, os números contam para cima) ou **Marcante** (as coisas caem, surgem e viram, e os slides giram como um cubo; em uma apresentação feita para o PowerPoint, eles dão zoom), no lugar das animações que os slides têm, com o título de cada slide primeiro
  - uma pequena prévia o reproduz (**Reproduzir de novo**). **Remover todas as animações** remove as animações e as transições. Desfazer traz qualquer um dos dois de volta.
- **Verificar acessibilidade** (**Ferramentas**):
  - o painel **Verificação de acessibilidade** lista o que pode impedir alguém de ver, ler ou acompanhar os slides, slide por slide, e se mantém atualizado conforme você os altera: um slide sem título (**Transformar em título**, quando uma de suas linhas pode ser o título)
  - um título lido depois de outras palavras (**Ler o título primeiro**)
  - uma imagem sem descrição (**Descrever com IA**: o modelo que descreve as imagens que você guarda escreve uma, no idioma do slide)
  - palavras que se destacam pouco do que está atrás delas (**Usar uma cor que se destaque**, ou, sobre a imagem de fundo do slide, **Escurecer a imagem e clarear o texto**)
  - palavras com menos de 18 px (**Deixar com 18 px**)
  - um vídeo que começa sozinho com som (**Reproduzir sem som**) e uma tabela sem linha de cabeçalho (**Adicionar linha de cabeçalho**).
  - **Ir para** seleciona a parte; quando várias podem ser corrigidas, um botão corrige tudo o que puder (**Corrigir as 3 possíveis**). Slides ocultos não são verificados.
- **Traduzir os slides** (**Ferramentas**): escolha um idioma, ou **Outro idioma** (digite-o, depois **Pedir ao agente**), e o painel **Perguntar** abre com o pedido escrito para todos os slides (suas palavras, gráficos, quizzes e notas do apresentador, com o layout mantido). Envie, e o agente os traduz enquanto você acompanha.

## Narrar, ensaiar e gravar uma apresentação

- **Narração** (na aba **Slide**): uma voz para o slide. **Gravar** lê as suas notas do apresentador enquanto você fala (um medidor mostra que o app está ouvindo você; depois, **De novo** ou **Manter**).
  - **Criar com IA** faz um modelo de voz ler as notas (ou o texto do slide, se não houver notas) pelo OpenRouter, em uma voz que você escolhe ou descreve, com o preço mostrado antes; **Narrar todos os slides com IA** faz isso com todos de uma vez.
  - A narração toca ali mesmo, e a lixeira a remove. O modelo de voz é o definido em [Configurações → Imagens, vídeo e áudio](/settings?s=images&find=Voice%20and%20sound%20model); sem uma chave do OpenRouter, a caixa de diálogo pede uma.
- **Tocar a narração** (a seta de **Apresentar**, ou **Slide → Mais formas de apresentar**): a apresentação desde o início, com a narração de cada slide tocando conforme ele aparece, as animações distribuídas ao longo dela, e o próximo slide entrando quando ela termina (um slide sem narração espera por você).
  - **K** pausa a narração e a toca de novo. Um arquivo do PowerPoint mantém a narração de cada slide, tocada conforme o slide aparece.
- **Ensaiar com o treinador**: faça a apresentação como faria de verdade, com **O tempo planejado** se quiser.
  - O treinador cronometra cada slide e, onde o navegador transforma fala em texto (Chrome, Edge e Safari fazem isso), mostra o seu ritmo em palavras por minuto, com uma dica discreta quando você vai rápido ou devagar demais, conta as suas palavras de preenchimento (ele conhece as do inglês, chinês, grego, espanhol, francês e alemão) e avisa quando você está lendo o slide em voz alta.
  - Depois vem **Como foi o ensaio**: o seu tempo em relação ao planejado, o seu ritmo, as suas palavras de preenchimento, os slides que você leu em voz alta, apressou ou demorou demais, e o tempo de cada slide. **Usar estes tempos** faz cada slide avançar sozinho depois do tempo ensaiado.
- **Gravar um vídeo** (no computador): a apresentação em tela cheia, gravada enquanto você apresenta, com a sua voz, a sua câmera em um balão redondo e, se quiser, a narração.
  - O navegador pergunta o que compartilhar (escolha esta aba), uma contagem regressiva inicia a gravação, e **Pausar** e **Parar** ficam no alto. Depois, **Salvar o vídeo** ou **Baixar** (MP4 onde o navegador permite, senão WebM).
- **Sua câmera** (**V**, ou **Sua câmera (V)** nos controles): você, em um balão redondo sobre os slides, na apresentação, na visão do apresentador ou na janela do público ([Apresentar](#present)).
- **Controle remoto no celular** (nos controles da apresentação e do apresentador): um QR code para o seu celular, que abre o controle remoto quando você está conectado ao app: **Voltar** e **Próxima** (com a imagem do próximo slide), **Ir para um slide**, **Tela preta**, as suas notas (**Notas menores**, **Notas maiores**) e um cronômetro.
  - O celular precisa alcançar o endereço do app: um que ele consiga abrir, não o do próprio computador (localhost).

As narrações são mantidas junto com a apresentação (até 40 MB cada). A página web da própria apresentação não as toca, e a narração de um arquivo do PowerPoint não é importada quando você o abre.

## Documentos

Os documentos são guardados como páginas, com versões, uma imagem entre os arquivos do projeto e um endereço próprio. Você escreve e edita como no Word ou no Google Docs, em uma página do tamanho do papel, e salva como arquivos do Word, OpenDocument, PDF, Markdown, EPUB, texto simples ou página da web.

![Um documento no editor: o contorno à esquerda, a página no meio e a barra de ferramentas acima dela](images/library-doc.webp)

- **Criar um**:
  - peça a um agente ("escreva uma carta de apresentação para esta vaga", "transforme minhas anotações em um relatório de duas páginas")
  - **Nova** nos **Arquivos** de um projeto, depois **Documento** ([ou Novo documento na caixa de busca](/?new=doc)), para começar:
    - em branco.
    - A partir de um arquivo seu com **Abrir um arquivo do Word, PDF ou de texto** (um PDF entra como as palavras dele: título, títulos de seção, parágrafos e listas, sem as imagens; um PDF digitalizado não tem palavras para trazer). Títulos grandes mantêm seu estilo mesmo quando ficam na mesma linha que um texto menor na coluna ao lado.
    - A partir de um dos tipos que um agente faz bem (um currículo, uma ata de reunião, uma proposta de financiamento: [Feito com IA a partir de um tipo](#made-with-ai-from-a-kind)).
- **Os menus**, acima da página:
  - **Editar** (**Desfazer**, **Refazer**, **Recortar**, **Copiar**, **Colar**, **Colar sem formatação**, **Selecionar tudo**, **Encontrar** e **Localizar e substituir**)
  - **Exibir** (**Contorno**, **Comentários**, **Mostrar comentários resolvidos**, **Editando ou sugerindo**, **Zoom** de 50% a 200% ou **Ajustar à largura**, **Verificar ortografia**, **Sugerir enquanto eu digito**, **Perguntar sobre este documento** e **Mostrar a contagem de palavras enquanto você digita**), **Inserir**
  - **Formatar** e **Ferramentas** (**Contagem de palavras**, **Atalhos de teclado**, **Digitação por voz**, **Ler em voz alta**, **Revisar**, **Mudar o tom**, **Traduzir o documento**, **Perguntar sobre este documento**, **Aceitar todas as sugestões**, **Recusar todas as sugestões**, **Comparar com uma versão**, **Pincel de formatação** e **Imprimir**).
  - A lupa no final deles, ou Alt+/, é **Pesquisar nos menus**: digite o que você quer ("contagem de palavras", "mesclar") e pressione Enter. No celular, e em uma janela estreita, os menus ficam atrás de um único botão.
- **A barra de ferramentas** tem o que você mais usa: **Desfazer** e **Refazer**; o estilo do parágrafo (**Texto normal**, **Título**, **Subtítulo**, **Título 1** a **Título 4**, **Orçamento**, **Código** ou **Destaque**); a fonte e o tamanho dela; **Negrito**, **Itálico** e **Sublinhado**; **Cor do texto** e **Destacar**.
  - **Link** (Ctrl+K); **Comentar**; **Escrever com IA** (a faísca); **Reescrever**; o **Pincel de formatação**; **Alinhamento**; **Marcadores**, **Números** e **Lista de tarefas**; e **Tabela**, enquanto você estiver em uma. No celular, ela rola para os lados.
- **Reescrever** (com algumas palavras selecionadas) faz o [modelo auxiliar](/settings?s=models&find=Helper%20model) reescrevê-las: **Mais curto**, **Mais longo**, **Mais simples**, **Mais formal**, **Mais amigável**, **Corrigir ortografia e gramática**, **Traduzir para** (doze idiomas, ou **Outro idioma**) ou **Diga como reescrever** ("deixe mais empolgante").
  - As palavras novas mantêm o visual das antigas, e Desfazer as traz de volta; enquanto você sugere alterações, o resultado é uma sugestão. Ao lado, a faísca (**Escrever com IA**) explica as palavras selecionadas, resume ou transforma em tabela (veja [Escrever com IA](#write-with-ai)).
- **Inserir**:
  - **Seção feita com IA** (um agente escreve um dos tipos de seção que conhece, como um resumo executivo: [Feito com IA a partir de um tipo](#made-with-ai-from-a-kind)), **Escrever com IA** (o modelo auxiliar escreve no cursor: [Escrever com IA](#write-with-ai))
  - **Imagem** (**Uma imagem deste dispositivo**, **Uma imagem da web**, **Fotos gratuitas**, **Uma imagem feita com IA**, **Um desenho (SVG)** ou **Um gráfico**: veja [Crie imagens, desenhos, gráficos e vídeos com IA](#make-pictures-drawings-plots-and-videos-with-ai))
  - **Assinatura** (uma das suas assinaturas salvas, ou uma que você desenha ali: veja [Assinaturas](#signatures)), **Tabela** (escolha o tamanho), **Link**, **Comentar**, **Equação** (em uma linha própria, ou **Matemática no meio do texto**), **Caracteres especiais** (emojis e símbolos, encontrados pelo nome)
  - **Destaque** (uma caixa colorida com um emoji: clique no emoji para trocá-lo e escolha a cor em **Formatar → Destaque**)
  - **Referências** (**Nota de rodapé**: [Notas de rodapé](#footnotes); **Citação** e **Bibliografia**: [Citações e bibliografia](#citations-and-a-bibliography); **Legenda**, **Referência cruzada** e **Favoritar**: [Legendas, referências cruzadas e favoritos](#captions-cross-references-and-bookmarks); e **Sumário**, feito a partir dos títulos e mantido atualizado: clique em uma linha para ir ao título dela)
  - **Uma linha ou uma quebra de página** (**Uma linha horizontal** ou **Uma quebra de página**), **Data de hoje**, **Cabeçalho e rodapé** e **Numeração de páginas**.
  - Com o cursor na célula de uma tabela, uma imagem, uma tabela ou uma linha vai logo depois da tabela.
- **Digite "/"** no início de uma linha, ou depois de um espaço, para ver uma lista curta do que colocar ali:
  - **Escrever com IA**, títulos, listas, uma lista de tarefas, uma citação, código, um destaque, uma tabela, uma imagem, uma **Imagem feita com IA**, um **Desenho (SVG)**, um **Gráfico**, uma assinatura, uma equação, uma linha horizontal, uma quebra de página, um sumário ou a data de hoje.
  - Continue digitando para filtrar ("/tab"), depois Enter (as setas percorrem a lista, ← e → entre as duas colunas); Esc ou um espaço a fecha.
- **Formatar**:
  - **Texto** (também **Tachado**, **Sobrescrito**, **Subscrito**, **Código**, e **MAIÚSCULAS**, **minúsculas**, **Maiúsculas Em Cada Palavra** ou **Maiúscula só na primeira letra da frase**), **Estilos de parágrafo**, **Alinhamento e recuo**, **Espaçamento de linhas e parágrafos** (**Simples**, **1,15**, **1,5** ou **Duplo**, adicionando ou removendo o espaço antes e depois de um parágrafo, e **Espaçamento personalizado**), **Marcadores e numeração**
  - **Tabela** enquanto você estiver em uma, **Estilo de citação** (**APA (7ª edição)**, **MLA (9ª edição)**, **Chicago (autor-data)** ou **IEEE**), **Pincel de formatação**, **Limpar a formatação** e **Configurar página**.
  - **Estilos de parágrafo** também tem **Atualizar “Título 1” para corresponder** (o estilo do parágrafo em que o cursor está), **Alterar os estilos** e **Redefinir os estilos** ([Estilos de parágrafo](#paragraph-styles)).
- **Localizar e substituir** (Ctrl+F, ou Ctrl+H para substituir): cada ocorrência é marcada na página e a que você está se destaca; **Diferenciar maiúsculas de minúsculas**, **Palavras inteiras** e **Expressão regular** refinam a busca. **Substituir** altera a ocorrência em que você está, **Substituir tudo** altera todas, inclusive em tabelas, e Ctrl+Z desfaz tudo de uma vez.
- **Pincel de formatação** (o rolo de tinta): clique nele, depois selecione algumas palavras, e elas assumem o visual das palavras onde estava o cursor, e o estilo do parágrafo delas. Clique duas vezes para mantê-lo ativo para mais palavras, até você pressionar Esc.
- **Clique com o botão direito** em qualquer lugar da página para ver um menu do que você pode fazer onde está apontando (a tecla de menu ou Shift+F10 o abre no cursor; no celular, mantenha o dedo pressionado sobre uma palavra: ela é selecionada e o menu abre).
  - Em palavras, ele tem **Recortar**, **Copiar**, **Colar**, **Colar sem formatação**, **Selecionar tudo**, **Link**, **Comentar**, **Escrever com IA**, **Estilos de parágrafo** e **Limpar a formatação**, e com palavras selecionadas também **Negrito**, **Itálico**, **Sublinhado**, **Alterar maiúsculas e minúsculas**, **Pincel de formatação**, **Reescrever com IA** e **Perguntar ao agente sobre isso**.
  - Em um link: **Abrir link**, **Copiar link**, **Editar link** e **Remover link**. Em uma tabela: as linhas, colunas e células dela, contando as que você selecionou ("Inserir 2 linhas acima", "Excluir 3 colunas"), com as outras ações em **Texto**.
  - Em uma imagem: **Recortar**, **Copiar**, **Excluir**, o alinhamento dela, **Legenda**, **Descrição (texto alternativo)**, **Editar imagem**, **Substituir imagem**, **Alterar com IA** e **Perguntar ao agente sobre isso**.
  - Em palavras que têm um comentário: **Resposta**, **Resolver**, **Editar o comentário**, **Resolver com IA** e **Excluir o comentário**; em uma sugestão: **Aceitar a sugestão** e **Recusar a sugestão**; em uma nota de rodapé, citação, referência cruzada ou equação: **Editar** e **Excluir**. Uma versão antiga tem **Copiar**, **Selecionar tudo** e **Encontrar**.
  - O cursor vai para onde você clica, a menos que você clique dentro das palavras já selecionadas, que então continuam selecionadas. Shift+clique com o botão direito mostra o menu do próprio navegador, com as sugestões de ortografia dele (a última linha do nosso avisa isso enquanto **Exibir → Verificar ortografia** está ativado).
  - Tudo isso também está nos menus acima.
- **Ao digitar**, o documento arruma o que você escreve, como o Google Docs faz:
  - Um endereço da web seguido de um espaço ou Enter vira um link.
  - " e ' viram aspas curvas; -- um travessão curto e --- um travessão longo; (c), (r) e (tm) seus símbolos; -> e <- setas; ... reticências; e 1/2, 1/4 e 3/4 suas frações quando a palavra termina.
  - Ctrl+Z logo depois de uma delas desfaz só essa mudança. Ele deixa código, links e equações em paz, e não faz nada enquanto você sugere alterações.
  - **Ferramentas → Links automáticos** e **Ferramentas → Aspas e símbolos inteligentes** os desativam (a escolha fica guardada neste computador ou celular).
  - Um endereço da web colado sobre palavras selecionadas faz delas um link para ele.
- **Arrastar palavras**: selecione algumas palavras e arraste-as para movê-las; segure Ctrl (⌥ em um Mac) para copiá-las. Soltas sobre si mesmas, nada muda, e Ctrl+Z desfaz um movimento em um só passo.
  - **Editar → Colar** traz uma imagem que você copiou, como Ctrl+V faz; um arquivo que não é imagem solto na página informa quais tipos um documento aceita.
- **A alça ao lado de um bloco** (⋮⋮, exibida quando você aponta para ela): arraste-a para mover o bloco, ou clique nela para **Transformar em**, **Duplicar**, **Excluir**, **Mover para cima**, **Mover para baixo**, **Comentar** e, em um título, **Copiar link para este título** (colado sobre palavras selecionadas no mesmo documento, faz delas um link para esse título).
  - No celular, **Editar → Duplicar o parágrafo**, **Mover o parágrafo para cima** e **Mover o parágrafo para baixo** fazem o mesmo com o parágrafo em que você está.
- **Mais teclas**: Ctrl+Shift+> e Ctrl+Shift+< (ou Ctrl+Shift+. e Ctrl+Shift+,) deixam as palavras maiores ou menores, um passo de cada vez (**Formatar → Texto → Texto maior** e **Texto menor**).
  - Ctrl+] e Ctrl+[ aumentam ou diminuem o recuo.
  - Ctrl+Alt+C copia o visual das palavras no cursor e Ctrl+Alt+V o aplica nas palavras selecionadas (**Formatar → Copiar a formatação** e **Colar a formatação**).
  - Com várias linhas ou colunas de uma tabela selecionadas, inserir ou remover linhas ou colunas atua em todas elas, em um só passo.
  - **Ferramentas → Idioma** diz em que idioma estão as palavras: o navegador verifica a ortografia por ele, e o arquivo do Word também o registra.
- **Listas numeradas**:
  - com o cursor em um item numerado
  - **Formatar → Marcadores e numeração** (e um clique com o botão direito nele) tem **Formato do número** (**Números: 1. 2. 3.**, **Letras minúsculas: a. b. c.**, **Números romanos minúsculos: i. ii. iii.**, **Letras maiúsculas: A. B. C.** ou **Números romanos maiúsculos: I. II. III.**, para a lista inteira)
  - **Reiniciar numeração** (este item recomeça no 1), **Continuar numeração** (depois de outros parágrafos, a lista segue a partir da lista anterior) e **Começar em** (um número que você informa).
  - As páginas, o PDF, a impressão e o arquivo do Word contam do mesmo jeito, e os formatos e números iniciais próprios dos arquivos do Word são aproveitados.
- **Equações**: clique em uma para alterá-la. Você a escreve em LaTeX (`\frac{a}{b}`, `x^2`, `\sqrt{x}`), com botões para as partes mais comuns, e a vê desenhada enquanto digita.
- **Tabelas**: arraste a borda entre duas colunas para ajustar o tamanho.
  - Em **Formatar → Tabela** (ou **Tabela** na barra de ferramentas): inserir e remover linhas e colunas, **Mesclar células** (arraste sobre as células antes), **Desmesclar células**, **Cor da célula**, **Alinhamento vertical**, **Linha de cabeçalho** e **Fazer um gráfico desta tabela** (um gráfico dos números dela, colocado depois dela).
  - Tab vai para a próxima célula, com uma nova linha depois da última.
- **Páginas**: o documento é organizado em páginas do tamanho do papel, como no Word: quando uma página enche, o que vem depois segue para a próxima.
  - Um parágrafo longo continua no topo da próxima página (com pelo menos duas linhas em cada uma), uma tabela longa também, com a linha de cabeçalho mostrada de novo; um título vai junto com o parágrafo seguinte, e **Uma quebra de página** (Ctrl+Enter) começa uma nova página.
  - As notas de rodapé de uma página ficam no pé dela, com as palavras terminando acima delas; em duas ou três colunas, cada parágrafo permanece inteiro na sua coluna. As páginas saem como as do PDF e do arquivo do Word.
  - No celular, e em uma janela estreita demais para o papel, as palavras preenchem a tela, sem páginas.
- **Cabeçalho e rodapé**: palavras no topo e na base de cada página, à esquerda, no centro ou à direita, com **Número da página** e **Número de páginas** ("Página 3 de 9"), e **Primeira página diferente** para uma página de título.
  - **Inserir → Numeração de páginas** os coloca para você. Cada página os mostra nas margens, com o número próprio; o PDF, o arquivo do Word e as páginas impressas também. Clique em um para alterá-los.
- **Imagens**: clique em uma para selecioná-la e arraste um canto para ajustar o tamanho.
  - A barra dela a coloca **À esquerda**, **No centro** ou **À direita**, e dá a ela uma **Legenda** e uma **Descrição** (para quem não consegue vê-la).
  - Ela também a abre no editor de imagens (**Editar imagem**: [Editar imagens e vídeos](#edit-pictures-and-videos)), coloca **Outra imagem** no lugar dela, a altera com IA (a varinha, **Alterar com IA**: **Alterar com IA**, **Remover o fundo** ou **Apagar parte dela**), ou a exclui.
  - Uma imagem colada ou solta na página vai para onde você a solta. O crédito de uma foto gratuita vira a legenda dela quando a licença exige um.
- **Chaves**: Ctrl+B, Ctrl+I e Ctrl+U; Ctrl+Alt+1 a 4 para um título e Ctrl+Alt+0 para texto normal; Ctrl+Shift+7, 8 e 9 para números, marcadores e uma lista de tarefas; Tab e Shift+Tab para recuar uma lista; Ctrl+Enter para uma quebra de página.
  - Ctrl+Alt+M para comentar; Ctrl+Alt+F para uma nota de rodapé; Ctrl+J (ou Espaço em uma linha vazia) para escrever com IA; Ctrl+Shift+S para digitação por voz; Ctrl+Alt+Shift+X para sugerir alterações; Ctrl+Shift+C para a contagem de palavras; Ctrl+P para imprimir.
  - No início de uma linha, `# `, `- `, `1. `, `[] ` e `> ` criam um título, uma lista, uma lista de tarefas ou uma citação. **Ferramentas → Atalhos de teclado** (Ctrl+/) lista todos.
- **Colar** do Word, do Google Docs ou de uma página da web: títulos, negrito, itálico, links, listas, tabelas e equações vêm junto, e o resto fica de fora.
- No topo:
  - **Contorno** (os títulos, para ir a um deles; ao lado da página em uma tela larga) e **Configurar página**: **Tamanho do papel** (**A4**, **US Letter**, **US Legal**, **A3** ou **A5**, em uma lista)
  - **Margens** (**Estreita**, **Médio**, **Largo**, ou em milímetros, para todos os lados; **Cada lado** dá a cada um a sua: **Margem superior**, **Margem inferior**, **Margem esquerda** e **Margem direita**), a **Fonte** e o **Tamanho** do documento, **Orientação** (**Retrato** ou **Paisagem**), **Colunas** (1, 2 ou 3 em todas as páginas)
  - **Cor da página**, uma **Marca d'água** (palavras como RASCUNHO em todas as páginas, ou uma **Imagem**, esmaecida; **Nenhum** a retira) e **Cabeçalho e rodapé**.
  - O PDF e o arquivo do Word são configurados do mesmo jeito, e um arquivo do Word que você abre mantém o papel e a margem de cada lado.
  - O número de palavras aparece no canto inferior direito; clique nele para ver a **Contagem de palavras**: palavras, caracteres, parágrafos, páginas e tempo de leitura, das palavras selecionadas se você selecionou algumas (as páginas delas, as que elas ocupam).
- **Imprimir** (Ctrl+P, ou **Ferramentas → Imprimir**) imprime o documento como o PDF dele aparece, com as suas alterações, o cabeçalho e rodapé, a numeração de páginas, as notas de rodapé de cada página no pé dela, as colunas, a cor e a marca d'água.
- **Ferramentas → Comparar com uma versão**: escolha uma das versões do documento, e ele mostra o que mudou desde então: palavras acrescentadas em verde e sublinhadas, palavras retiradas em vermelho e tachadas, parágrafos acrescentados ou retirados, cada alteração listada ao lado (clique em uma para ir até ela).
  - **Restaurar esta versão** traz essa versão de volta, como **Restaurar** em **Versões** faz; **Voltar ao documento** sai dela. Uma versão antiga aberta em **Versões** (o relógio) mostra o que mudou desde ela do mesmo jeito; **Esta versão como era** a mostra sem marcações.

Selecione algumas palavras e **Comentar** e **Perguntar ao agente sobre isso** aparecem acima delas. O documento se salva sozinho enquanto você edita, e uma linha na parte de baixo diz **Salvo** ou **Salvando…** (veja [Edite em conjunto, ao vivo](#edit-together-live)); **Salvar** (Ctrl+S) guarda uma versão agora.

### Comentários

Selecione algumas palavras e clique em **Comentar** (acima das palavras, na barra de ferramentas, em **Inserir → Comentar**, ou Ctrl+Alt+M), escreva o comentário e pressione **Comentar** (ou Ctrl+Enter). As palavras ficam com uma marca amarela; o que você digitar logo depois delas (ou antes delas) fica fora do comentário, como no Google Docs.

Em uma tela larga, os comentários ficam ao lado da página, cada um na altura de suas palavras; em uma tela mais estreita, e no celular, o botão com o número de comentários abertos, no alto, abre um painel com todos eles.

Cada comentário tem **Resposta**, **Resolver** (o visto) e, no menu **Mais** (⋯), **Editar** e **Excluir**. A marca de um comentário resolvido some; **Exibir → Mostrar comentários resolvidos** os mostra de novo, com **Reabrir**. Clique em um comentário para levar suas palavras à vista, ou clique nas palavras para escolher o comentário delas.

Os agentes também leem os comentários e as palavras a que cada um se refere. **Resolver com IA**, em um comentário ou no alto dos comentários para resolver todos, faz um agente realizar as alterações pedidas, responder a cada um e resolvê-lo, como sugestões enquanto você está sugerindo ([Resolver comentários com IA](#resolve-comments-with-ai)); as respostas dele aparecem como **Agente**.

Os comentários vão para o arquivo do Word como comentários nativos do Word, com as respostas e tudo, e voltam dos arquivos do Word com o nome de quem escreveu cada um: os comentários de um colega mostram o nome e as iniciais (“Maria Lopez”), os seus aparecem como **Você** e os de um agente como **Agente**.

### Sugerir alterações

**Exibir → Editando ou sugerindo → Sugerir alterações** (ou o lápis no fim da barra de ferramentas, ou Ctrl+Alt+Shift+X) transforma suas alterações em sugestões, como o modo Sugerindo do Google Docs e o Controle de alterações do Word: as palavras que você digita ficam sublinhadas na sua cor, as palavras que você exclui permanecem, riscadas, até a alteração ser aceita, um novo visual (negrito, uma cor) fica com sublinhado pontilhado, e um parágrafo dividido em dois ou unido ao anterior ganha uma barra ao lado.

Palavras coladas, uma tabela ou uma imagem que você insere, e uma que você exclui também são sugestões; o estilo, o alinhamento e o espaçamento de um parágrafo mudam como na edição normal. Excluir palavras que você mesmo sugeriu as remove na hora. **Editar diretamente** (o mesmo menu, ou a mesma tecla de novo) volta a alterar o documento.

Cada sugestão aparece ao lado da página, junto com os comentários (no painel, em uma tela estreita e no celular): quem a fez, quando, e o que ela faz (“Excluir: “10%”, Adicionar: “12%””, “Formato: Negrito”, “Um novo parágrafo”), com **Aceitar** (o visto), **Rejeitar** (o x) e **Resposta**. **Ferramentas → Aceitar todas as sugestões** e **Recusar todas as sugestões** fazem tudo de uma vez; Ctrl+Z desfaz qualquer uma delas.

A busca deixa de fora as palavras marcadas para sair, **Substituir** durante a sugestão sugere a alteração, a contagem de palavras as deixa de fora, e **Copiar** copia as palavras como as sugestões as deixariam.

Os agentes veem as sugestões e as aceitam, rejeitam ou respondem, e podem sugerir as alterações deles em vez de fazê-las (“sugira suas edições no meu relatório”). Os arquivos do Word as mantêm como alterações controladas, nos dois sentidos, com quem fez cada uma e quando; o PDF e a página própria do documento as mostram como aparecem aqui, e um arquivo Markdown tem as palavras como ficariam com todas as sugestões aceitas.

### Escrever com IA

**Inserir → Escrever com IA**, a faísca na barra de ferramentas, **Escrever com IA** na lista do “/”, Ctrl+J, ou Espaço em uma linha vazia abre uma caixa no cursor: diga o que escrever (“um parágrafo sobre os riscos da mudança”, “três perguntas para a entrevista”) e pressione Enter, ou escolha **Continuar escrevendo**, **Resumir o documento acima**, **Redigir uma conclusão**, **Fazer uma lista de…** ou **Fazer uma tabela de…**.

O [modelo auxiliar](/settings?s=models&find=Helper%20model) escreve a partir do documento ao redor do cursor, no idioma e no tom dele, e não inventa fatos (onde um for necessário, deixa uma lacuna como [data]). O que ele escreve entra logo depois do parágrafo do cursor, com um tom de cor, junto com **Manter**, **Tentar de novo** e **Descartar**; enquanto você sugere alterações, entra como sugestão sua.

Com palavras selecionadas, a caixa oferece **Explicar** (mostrado na caixa, para **Adicionar como comentário** ou **Copiar**), **Resumir** e **Fazer uma tabela com estas palavras** (ambos colocados depois das palavras). A caixa diz qual modelo escreveu e quanto custou, quando o modelo auxiliar é um pago por palavra.

**Exibir → Sugerir enquanto eu digito** (desligado, a menos que você ligue) mostra, depois de uma pausa no fim do que você está escrevendo, como a frase poderia continuar, em cinza: Tab a aceita, Esc ou qualquer outra tecla a descarta. Cada palpite é uma pergunta ao modelo auxiliar, então ele chega tão rápido quanto esse modelo responde.

Para o resto da palavra que você está digitando, veja [Sugestões de palavras enquanto você digita](/guide/documents-voice#word-suggestions-as-you-type); enquanto uma delas aparece, esta espera.

### Revisar, mudar o tom ou traduzir

**Ferramentas → Revisar** faz o modelo auxiliar ler o documento inteiro, parte por parte (uma barra mostra até onde ele chegou; **Parar** mantém o que ele fez), em busca de erros de ortografia, gramática, pontuação e clareza. Cada correção entra como uma sugestão da **IA**, ao lado da página, com uma resposta que diz o que foi corrigido (Ortografia, Gramática…): aceite ou rejeite cada uma, ou use **Ferramentas → Aceitar todas as sugestões**. Os parágrafos com sugestões pendentes ficam de fora.

**Ferramentas → Mudar o tom** reescreve cada parágrafo de forma **Mais formal**, **Mais amigável**, **Mais confiante**, **Mais simples**, **Mais persuasivo**, **Mais acadêmico** ou **Mais conciso**, **Como sugestões** ou direto no texto (**Alterar diretamente**). **Ferramentas → Traduzir o documento** o traduz para um de doze idiomas (ou **Outro idioma**): **Uma cópia como novo documento** (o documento fica como está; a cópia abre), ou **Sugestões aqui**.

### Perguntar sobre este documento

**Exibir → Perguntar sobre este documento** (ou **Ferramentas**) abre um painel ao lado da página: pergunte sobre o que o documento diz (“O que ele decide sobre o orçamento?”, “Quem está fazendo os testes?”) e o modelo auxiliar responde somente a partir do documento, com cada afirmação seguida de links (¶3) para os trechos em que se baseia; um clique leva ao trecho e o marca. Pergunte de novo para continuar; nada é guardado depois que o documento é fechado.

### Notas de rodapé

**Inserir → Referências → Nota de rodapé** (Ctrl+Alt+F) coloca uma marca numerada no cursor e abre uma caixa para o texto dela (**Concluído**, ou Enter; Ctrl+B e Ctrl+I funcionam nela). As notas de rodapé são numeradas na ordem em que suas marcas aparecem e ficam no pé da página em que está a marca, sob uma linha curta; sem páginas (um celular, uma janela estreita), são listadas no fim.

Clique em uma marca ou em uma nota de rodapé para alterar o texto, ou em **Excluir a nota de rodapé**. O PDF e as páginas impressas as têm no pé de suas páginas, o arquivo do Word como notas de rodapé nativas do Word (e as notas de rodapé e notas de fim de um arquivo do Word que você abre entram como notas de rodapé), e o Markdown como [^1].

### Citações e uma bibliografia

**Inserir → Referências → Citação** abre uma caixa: **Encontrar** por um DOI, um id do arXiv ou palavras do título ou dos autores (buscadas no Crossref, no arXiv e no doi.org; só o que você digita é enviado), escolha uma fonte **Neste documento**, ou **Digitar** (um livro, uma página da web…).

**Citar** coloca a citação no cursor no estilo do documento: **APA (7ª edição)** “(Vaswani et al., 2017)”, **MLA (9ª edição)** “(Vaswani et al.)”, **Chicago (autor-data)** “(Vaswani, Shazeer, and Parmar 2017)” ou **IEEE** “[1]”. Clique em uma citação para indicar qual parte de uma fonte ela cita (“p. 4”), tirar uma fonte dela, adicionar **Outra fonte**, ou excluí-la.

**Inserir → Referências → Bibliografia** coloca um título e a lista das fontes que o documento cita, na ordem e no visual do estilo, mantida atualizada conforme você cita. **Formatar → Estilo de citação** altera todas as citações e a bibliografia de uma vez. O arquivo do Word as mantém como citações e bibliografia nativas do Word (a guia Referências dele pode alterá-las), e as citações de um arquivo do Word entram como as do documento.

### Legendas, referências cruzadas e favoritos

A legenda de uma imagem é numerada quando você ativa **Numerada** na caixa **Legenda** dela (“Figura 1: …”); **Inserir → Referências → Legenda** faz o mesmo para a imagem selecionada, e dá a uma tabela (com o cursor nela) uma legenda acima, numerada “Tabela 1”, ou a uma equação um número à direita, “(1)”. Cada tipo é numerado separadamente, na ordem em que aparecem, e renumerado quando você os move.

**Inserir → Referências → Referência cruzada** lista o que você pode indicar: imagens, tabelas e equações numeradas, títulos e favoritos. A referência cruzada mostra o nome daquilo a que aponta (“veja a Figura 2”, as palavras de um título) e se mantém atualizada quando é renumerado ou renomeado; clique nela para apontá-la para outro lugar.

**Inserir → Referências → Favoritar** dá um nome ao parágrafo em que o cursor está (uma fita na margem o mostra), e **Link** (Ctrl+K) pode levar a um título ou a um favorito do documento em vez de a um endereço (Ctrl+clique vai até lá). Os arquivos do Word os mantêm como legendas numeradas, referências cruzadas e favoritos.

### Estilos de parágrafo

**Formatar → Estilos de parágrafo → Alterar os estilos** altera a aparência de um estilo neste documento: texto normal, título, subtítulo, cabeçalhos, citações, código e destaques, cada um com sua **Fonte**, **Tamanho**, **Cor**, **Negrito**, **Itálico**, **Espaçamento entre linhas**, **Espaço antes**, **Espaço depois** e **Alinhamento**, em todos os parágrafos dele de uma vez.

**Atualizar “Título 1” para corresponder** pega a aparência do parágrafo em que o cursor está para o estilo dele; **Redefinir este estilo** e **Redefinir os estilos** restauram a aparência do app. Eles ficam guardados no documento, no PDF dele e no arquivo do Word (como estilos do Word).

### Digitação por voz e leitura em voz alta

**Ferramentas → Digitação por voz** (Ctrl+Shift+S) escuta com o ditado do próprio app (o reconhecimento de voz do navegador, ou o do servidor: [Configurações → Voz](/settings?s=voice)); uma barra sobre a página mostra o que ele ouve, e as palavras entram no cursor quando você pressiona **Concluído**. **Ferramentas → Ler em voz alta** lê o documento a partir do cursor (ou das palavras selecionadas) com a voz do seu navegador (a voz e a velocidade em Configurações → Voz), marcando a frase que está sendo lida; **Pausar** e **Parar** ficam na barra dela.

## Assinaturas

Desenhe sua assinatura (e suas iniciais) uma vez e coloque-a no que você assina: seus documentos aqui, e os arquivos do Word, PDFs, imagens e documentos que um agente assina por você, sempre só depois que você permite. Uma assinatura aqui é uma imagem da sua assinatura, como a tinta no papel: mostra que você assinou, mas não é uma assinatura digital criptográfica, que prova quem assinou um arquivo e que nada nele mudou desde então.

- **Criar uma**: **Configurações → App → Assinaturas → Nova assinatura** (ao lado do título de **Suas assinaturas**; o (i) ali diz o que uma assinatura aqui é e o que não é).
  - Escolha **Assinatura** ou **Iniciais** e depois **Desenhar** com um mouse, um dedo ou uma caneta (o traço acompanha a pressão da caneta, ou a velocidade com que você se move; tinta preta, azul ou azul-escura; **Desfazer** e **Limpar**, ou Ctrl+Z)
    - **Digite seu nome** e escolha um dos três estilos de letra manuscrita, ou **Enviar uma imagem**: uma foto ou digitalização da sua assinatura em papel liso, com o papel tornado transparente.
  - Dê um nome a ela e **Salvar**. Ela é guardada como uma imagem recortada rente à tinta, transparente ao redor, e criptografada no computador em que o app roda.
- **Alterar** também ali: o menu **⋯** de cada uma tem **Renomear**, **Desenhar de novo** e **Excluir** (e **Guardar para depois**, para uma que foi dada a um agente só por um dia). Os documentos e arquivos em que ela já está continuam com ela.
- **Assinar um documento**: coloque o cursor onde ela vai e use **Inserir → Assinatura** (ou digite “/signature”, ou encontre-a com a busca nos menus). Escolha uma das suas, ou **Desenhar uma nova** ali, marcando **Guardar para depois** para guardá-la também.
  - Ela entra como uma imagem à esquerda, no tamanho de uma linha de assinatura (as iniciais, menores); clique nela para mudar o tamanho ou movê-la como qualquer imagem. O arquivo do Word, o PDF e as outras exportações a mantêm.
- **Quando um agente pede**: um cartão na conversa, **Sua assinatura, por favor**, tem o mesmo quadro. Desenhe, digite ou envie, confira o nome (**Salvar como**) e **Salvar**; desmarque **Guardar para depois** para guardá-la só por um dia. O agente fica sabendo que ela foi salva e o nome dela: ele nunca vê a imagem.
- **Quando um agente assina algo por você** (um arquivo do Word, um PDF, uma imagem PNG ou um documento que você guardou): um cartão pergunta antes, **Colocar sua assinatura “…”?**
  - Ele mostra o arquivo, onde ela vai (“Logo depois de “Assinatura:””, “No lugar de “{{signature}}””, “Página 3 de 4 · Acima de “Assinado pelo locatário””) e a página como ficará, ou as palavras ao redor do ponto.
  - **Permitir** a coloca uma vez; **Permitir nesta sessão** deixa o agente dessa sessão colocar essa assinatura de novo sem perguntar; **Recusar** deixa tudo como está.
  - Um arquivo ganha uma cópia assinada ao lado (“Contrato (assinado).docx”), a menos que você tenha pedido para assinar no próprio arquivo; em um arquivo do Word, uma assinatura logo depois de palavras flutua na frente do texto, como se assinada sobre a linha, e não move nada.
  - Um documento que você guardou ganha uma nova versão.

## Planilhas

As planilhas são guardadas como as páginas, com versões, uma imagem entre os arquivos do projeto e um endereço próprio. Você trabalha nelas como no Excel, no Google Sheets ou no Airtable, com fórmulas, filtros, regras para a aparência das células e o que elas aceitam, caixas de seleção, listas suspensas, gráficos, tabelas dinâmicas, células mescladas, notas e comentários, e um painel Kanban, com IA que escreve fórmulas, preenche colunas e responde a perguntas sobre seus dados, e você pode salvá-las como arquivos Excel, CSV ou PDF.

![Uma planilha com um orçamento, seus totais calculados por fórmulas e um gráfico dos meses ao lado](images/library-sheet.webp)

- **Criar um**: peça a um agente (“faça uma planilha de orçamento mensal para duas pessoas, com totais”, “coloque estes números em uma planilha e adicione uma coluna com a participação de cada um”), ou:
  - **Nova** em **Arquivos** de um projeto, depois **Planilha** ([ou Nova planilha na caixa de busca](/?new=sheet)): vazia, ou a partir de um arquivo seu com **Abrir um arquivo do Excel ou CSV** (.xlsx, .ods, .csv ou .tsv).
  - Um agente seu também pode adicionar uma linha a uma planilha a cada execução, para que os números dela se somem ao longo do tempo ([Uma linha em uma planilha](/guide/agents#a-row-in-a-spreadsheet)).
- **Células**: clique em uma, ou arraste por várias (Shift+clique amplia o intervalo; Ctrl+clique ou Ctrl+arrastar seleciona outro intervalo ao lado, para um gráfico com vários intervalos; clique na letra de uma coluna ou no número de uma linha para selecioná-la inteira).
  - Digite para substituir o que a célula contém, ou clique duas vezes nela (ou F2) para alterá-la; Enter desce, Tab vai para a direita, Alt+Enter começa uma nova linha na célula, Esc cancela.
  - Um valor que começa com = é uma fórmula: `=SUM(B2:B9)`, `=B2*C2`, `=IF(C2>100,"high","ok")`.
  - As funções do Excel estão aqui, quase trezentas (290):
    - De SUM, AVERAGE e IF a VLOOKUP, XLOOKUP, SUMIFS, TEXT, SUBTOTAL, as de datas, as de empréstimos, depreciação e distribuição normal.
    - As mais novas: LET e LAMBDA, MAP, REDUCE e SCAN, VSTACK, TAKE, CHOOSECOLS e as outras que moldam matrizes, TEXTSPLIT, TEXTBEFORE e TEXTAFTER, expressões regulares com REGEXMATCH, REGEXEXTRACT e REGEXREPLACE, TREND, LINEST, FORECAST e as outras de estatística.
    - SPLIT, JOIN, ARRAYFORMULA, COUNTUNIQUE, FLATTEN e SORTN do Google Sheets, que um arquivo do Excel guarda como os valores que elas dão.
  - HYPERLINK cria um link, IMAGE coloca uma imagem na célula e SPARKLINE um pequeno gráfico: `=SPARKLINE(B2:M2, {"charttype","column"})`.
  - Enquanto você digita uma fórmula, clique em células para incluí-las; os nomes das funções que combinam aparecem abaixo dela, e a função em que você está mostra seus argumentos, com o argumento atual em negrito, e uma linha sobre o que ela devolve.
  - F4 alterna a referência sob o cursor entre os sinais de $ ($A$1, A$1, $A1).
  - FILTER, SORT, UNIQUE, SEQUENCE e as outras funções que devolvem matrizes espalham os resultados pelas células abaixo e ao lado (`=SORT(A2:C20,3,-1)`, `=UNIQUE(B2:B50)`, `=ARRAYFORMULA(LEFT(A2:A20, 3))`), que precisam estar vazias: ao selecionar uma dessas células, a matriz é contornada e sua fórmula aparece, esmaecida, na barra.
- **Todas as funções**: **Inserir → Função** lista algumas das mais comuns; **Todas as funções…**, no fim dela, abre uma lista de todas as funções, cada uma com a forma de escrevê-la e o que ela devolve, com um campo para achar uma pelo nome ou por palavras dela; ao escolher uma, ela é iniciada na célula.
- **A caixa de nome**, no canto superior esquerdo, mostra a célula selecionada (ou o nome dela, quando é um [intervalo nomeado](#named-ranges-protected-cells-and-groups)); digite uma célula, um intervalo (C12, B2:D9) ou um nome e pressione Enter para ir até lá.
  - Ao lado dela fica a fórmula ou o valor da célula, que também pode ser alterado ali, e no fim dela o brilho que [escreve uma fórmula](#ai-in-spreadsheets) para você. Um leitor de tela anuncia a célula para a qual você se move: o nome dela, o que ela mostra e a fórmula.
- **Os menus**: **Editar**, **Exibir**, **Inserir**, **Formatar**, **Dados** e **Ferramentas** reúnem tudo o que o editor faz, cada um com seus atalhos; onde não há espaço para eles (uma janela estreita, um celular), um botão **Menus** reúne todos. **Pesquisar nos menus** (a lupa ao lado deles, ou Alt+/) encontra uma ação pelas palavras dela e a executa.
- **A barra de ferramentas** tem os mais usados: **Desfazer** e **Refazer**; **Como os números aparecem**, com **Formatar como moeda** ($), **Formatar como porcentagem** (%), **Menos casas decimais** e **Mais casas decimais**; **Tamanho da fonte**; **Negrito**, **Itálico**, **Tachado** e **Cor do texto**.
  - **Cor de preenchimento**, **Bordas** (onde vão as linhas: todas, internas, externas, um lado ou nenhuma; e o tipo e a cor da linha) e **Mesclar células**; **Alinhamento** (à esquerda, centralizado ou à direita; em cima, no meio ou embaixo) e **Quebrar texto na célula**;
  - o **Pincel de formatação** (o rolo de tinta: clique nele e depois selecione as células a pintar com a aparência da célula que estava selecionada; clique duas vezes para pintar vários lugares e pressione Esc para parar; também em **Formatar → Pincel de formatação**);
  - **AutoSoma** (Σ: **Soma**, **Média**, **Contar números**, **Máximo** ou **Mín.** dos números acima da célula ou à esquerda dela, ou embaixo de cada coluna selecionada); e **Criar um filtro**.
- **Colunas e linhas**: arraste a borda da letra de uma coluna ou do número de uma linha para dimensioná-la; clique duas vezes para ajustá-la ao que ela contém.
  - Clique com o botão direito em uma letra ou em um número para inserir, excluir, ocultar ou ordenar; uma linha ou coluna oculta se dobra em uma pequena marca entre as vizinhas, na qual você clica para mostrá-la de novo (também em **Exibir → Mostrar todas as linhas ocultas** e **Mostrar todas as colunas ocultas**, ou em **Formatar → Linhas e colunas**).
  - **Exibir → Congelar** mantém as primeiras linhas ou colunas à vista enquanto você rola (**Linhas até 12** e **Colunas até D** congelam quantas você quiser; a janela sempre mantém espaço para rolar, então um congelamento longo mostra só as que couberem).
  - Um clique com o botão direito em uma letra ou em um número (colunas ou linhas selecionadas contam juntas) também tem **Redimensionar coluna…** e **Redimensionar linha…** (um tamanho exato em pixels), **Ajustar aos dados**, **Congelar até aqui**, **Agrupar linhas** (ou **Agrupar colunas**) e **Desagrupar linhas** (ou **Desagrupar colunas**), e **Mover para a esquerda**, **Mover para a direita**, **Mover para cima** e **Mover para baixo** (o mesmo que arrastá-las).
  - Para mover linhas ou colunas, selecione-as (clique no número ou na letra) e arraste o número ou a letra até o lugar para onde elas devem ir: uma linha mostra onde elas vão cair, e as fórmulas que as usavam as acompanham.
- **Planilhas**: as abas na parte de baixo, com **Adicionar uma planilha** (+). O menu de uma aba tem **Renomear**, **Duplicar**, **Cor da aba** (uma barra colorida sob o nome), **Ocultar esta planilha**, **Mover para a esquerda**, **Mover para a direita**, **Adicionar uma planilha a partir de um arquivo CSV** e **Excluir esta planilha**.
  - Clique duas vezes em uma aba para renomeá-la e arraste uma aba para movê-la (em um celular, **Mover para a esquerda** e **Mover para a direita** fazem o mesmo).
  - Uma planilha oculta continua na pasta de trabalho, com suas fórmulas funcionando: o menu da aba lista as planilhas ocultas (**Mostrar “Planilha 2”**), e **Exibir → Mostrar planilhas ocultas** também. As cores das abas e as planilhas ocultas são mantidas nos arquivos do Excel, nos dois sentidos.
  - Solte um arquivo .xlsx, .ods, .csv ou .tsv no editor para adicionar as planilhas dele depois da que você está usando (um passo para desfazer).

### IA nas planilhas

A IA aqui é o [modelo auxiliar](/settings?s=models&find=Helper%20model) que você escolhe em **Configurações → Modelos**. Cada ferramenta diz, sob o campo dela, quanto custa: com **Automático**, o Claude pelo Claude Code responde como parte do seu plano, um modelo neste computador responde de graça, e outro modelo custa o que o provedor dele cobra por uma pergunta curta.

- **A função AI**: `=AI("Which country is this city in?", A2)` coloca a resposta do modelo auxiliar na célula, como a função de IA do Google Sheets: um prompt, depois as células sobre as quais ele trata.
  - A resposta é calculada uma vez e guardada com a planilha; ela só é pedida de novo quando o prompt ou essas células mudam, ou quando você pede com **Dados → Atualizar células de IA** (ou clique com o botão direito → **Atualizar a resposta da IA**).
  - Preencha uma coluna para baixo e as células são consultadas juntas, em uma só pergunta em vez de uma por linha. Uma célula de IA tem um pequeno brilho no canto e mostra **Perguntando à IA…** enquanto a resposta não chega.
  - Abrir uma planilha nunca faz pergunta alguma: as células de IA que esperam uma resposta (um agente as escreveu, ou vieram em um arquivo) mostram **Ainda não perguntado**, e **Perguntar agora**, no pé da planilha, as consulta.
- **Escrever uma fórmula**: o brilho no fim da barra de fórmulas (ou **Inserir → Fórmula com IA**). Diga o que você quer, como “total da coluna C onde B é Pago”, e clique em **Escrever**: a fórmula vem com uma linha sobre o que ela faz, e **Inserir** a coloca na célula selecionada.
- **Explicar esta fórmula**: o ponto de interrogação no fim da barra de fórmulas, em uma célula com fórmula (ou clique com o botão direito → **Explicar esta fórmula**, ou **Ferramentas → Explicar esta fórmula**), diz o que ela faz em palavras simples.
- **Preencher com IA** (Ctrl+E, ou **Dados → Preencher com IA**): digite o que você quer nas primeiras células de uma coluna ao lado dos seus dados, como “J. Smith” ao lado de “John Smith”, e pressione Ctrl+E na coluna.
  - O resto é preenchido do mesmo jeito. Um padrão encontrado nos seus exemplos faz isso de graça (uma palavra ou parte extraída, palavras unidas, maiúsculas e minúsculas trocadas, iniciais, dígitos); o modelo auxiliar faz o que nenhum padrão explica.
- **Analisar os dados** (**Dados → Analisar os dados**, ou **Ferramentas**): um painel sobre a tabela em que você está, com o que cada coluna contém e ideias para inserir com um clique (gráficos e tabelas dinâmicas feitas de fórmulas).
  - Faça uma pergunta em **Perguntar sobre os dados**, como “Qual mês vendeu mais?”, ou clique em **O que se destaca e mais ideias com IA**: a resposta vem com mais ideias.
- **Limpar os dados** (**Dados → Limpar os dados**): um painel que encontra o que está desorganizado na tabela: espaços nas pontas das palavras, números e datas guardados como texto, grafias diferentes da mesma coisa em uma coluna (“pago”, “Pago”, “Recebdo”), linhas duplicadas e linhas vazias dentro da tabela.
  - **Corrigir** acerta um, **Corrigir tudo** acerta todos, em um único passo que você pode desfazer; **Mostrar** seleciona as células. Ele roda no seu computador, de graça.
- **Tabela criada com IA** (**Inserir → Tabela criada com IA**): diga para que ela serve, como “uma lista de bagagem para uma semana na Islândia, com quantidades e caixas de seleção”, e clique em **Criar a tabela**.
  - Você a vê antes de ela entrar: **Inserir aqui** a coloca na célula selecionada, **Em uma nova planilha** a coloca em uma planilha própria, com as caixas de seleção, listas suspensas, estrelas, datas e valores prontos.

Com vários números selecionados, a barra de baixo mostra a **Soma**, a **Média** e a **Contagem** deles (de todos os intervalos selecionados, e do que as fórmulas espalharam neles também). Em um celular, toque em uma célula para selecioná-la e toque de novo para digitar; um toque longo abre o menu, a alça redonda estica o que está selecionado, os menus ficam sob um botão e os painéis sobem a partir da parte de baixo.

Ela se salva sozinha enquanto você edita, e uma linha na parte de baixo diz **Salvo** ou **Salvando…** (veja [Edite junto, ao vivo](#edit-together-live)); **Salvar** (Ctrl+S) guarda uma versão agora.

### Copiar, preencher e localizar

- **Copiar e colar**: Ctrl+C, Ctrl+X e Ctrl+V copiam, recortam e colam, também de e para o Excel e o Google Sheets (as fórmulas coladas se movem com suas células, e um valor colado em várias células preenche todas elas).
  - **Colar especial** (clique com o botão direito, ou **Editar → Colar especial**) cola **Somente valores** (Ctrl+Shift+V), **Somente formatos**, **Somente fórmulas** ou **Transposto** (linhas como colunas).
  - As células que você recorta se movem de verdade, como no Excel e no Google Sheets: com seus formatos, notas e comentários, e toda fórmula, intervalo nomeado, gráfico, regra e lista suspensa que as usava as acompanha até onde elas caírem (mesmo em outra planilha), de modo que nada vira zero nem uma referência quebrada.
  - Para mover células com o mouse, arraste a borda das células selecionadas (o ponteiro vira um cursor de movimento) até onde elas devem ir; segure Ctrl (⌥ no Mac) para soltar uma cópia. Mover funciona como recortar e colar: o que apontava para as células as acompanha.
  - Uma tabela copiada do Excel, do Google Sheets, do LibreOffice ou de uma página da web mantém a aparência ao ser colada: negrito, itálico, sublinhado, tachado, cores do texto e de preenchimento, alinhamento e formatos de número (porcentagem, moeda, datas, os códigos próprios do Excel) vêm junto com os valores.
  - Se o que você copiou for uma imagem, o editor avisa que ela não pode ser colada em células, em vez de não fazer nada.
- **Preencher com IA** (Ctrl+E): uma coluna preenchida do jeito que você começou (veja [IA nas planilhas](#ai-in-spreadsheets)).
- **A alça de preenchimento**: o pequeno quadrado no canto do que está selecionado.
  - Arraste-a para baixo ou para o lado para continuar uma série (1, 2, 3; 5, 10, 15; datas por dia, ou por mês ou ano quando as células avançam assim; segunda, terça; janeiro, fevereiro; Item 1, Item 2) ou para copiar as células (um número é copiado; segure Ctrl para continuar a contagem a partir dele);
  - as fórmulas se movem junto como quando são copiadas, e a aparência de cada célula também vem. Clique duas vezes nela para preencher para baixo até onde a coluna ao lado tiver dados. Ctrl+D e Ctrl+R preenchem para baixo e para a direita a partir da primeira linha ou coluna selecionada.
- **Localizar e substituir** (Ctrl+F, Ctrl+H, ou **Editar → Localizar e substituir**) encontra palavras no que as células mostram, ou nas fórmulas delas com **Em fórmulas**.
  - **Diferenciar maiúsculas de minúsculas**, **Palavras inteiras**, **Expressão regular** (um padrão como `^\d{4}-` ou `colou?r`, com `$1` na substituição para um grupo), **Célula inteira**
    - **Todas as abas** e **Somente nas células selecionadas** (selecione as células primeiro e depois marque a opção: a busca e **Substituir tudo** ficam dentro delas) restringem ou ampliam a busca, e as setas (ou Enter) vão de uma célula encontrada para a próxima.
  - **Substituir** altera a célula em vista, **Substituir tudo** altera todas, em um único passo que você pode desfazer.
- **Chaves**: Ctrl+P abre a configuração de impressão; Ctrl+B, Ctrl+I e Ctrl+U; Alt+Shift+5 tacha; Delete limpa; Ctrl+Z desfaz e Ctrl+Shift+Z (ou Ctrl+Y) refaz; Ctrl e uma seta vão até a borda dos dados; Ctrl+Espaço seleciona a coluna, Shift+Espaço a linha.
  - Ctrl+; insere a data de hoje e Ctrl+Shift+; a hora; Ctrl+\ limpa a formatação;
  - Ctrl+` mostra as fórmulas nas células; Ctrl+Alt+M comenta; Ctrl+K insere um link; Ctrl+E preenche com IA; Alt+Shift+→ agrupa linhas e Alt+Shift+← as desagrupa; Ctrl+/ lista todos os atalhos.
  - Um clique com o botão direito em células tem **Recortar**, **Copiar**, **Colar**, **Colar especial**, inserir, excluir e ocultar linhas e colunas, ordenar, **Inserir nota**, **Comentar**, **Expandir linha**, **Limpar** e **Perguntar ao agente sobre isso**. No número de uma linha ou na letra de uma coluna, ele trata dessa linha ou coluna.
  - Formatos de número rápidos como no Excel: Ctrl+Shift+1 número, 2 hora, 3 data, 4 moeda, 5 porcentagem e 6 científico. Alt+= é AutoSoma (também em **Inserir → AutoSoma**).

### Ordenar, filtrar e organizar dados

- **Filtros**: **Dados → Criar um filtro** (o botão de filtro da barra de ferramentas, ou Ctrl+Shift+L) coloca um botão em cada coluna da linha de cabeçalho da tabela.
  - O botão de uma coluna tem **Ordenar de A a Z** e **Ordenar de Z a A**, **Filtrar por condição** (está vazio, o texto contém, começa com, é exatamente, maior que, entre, uma data antes ou depois, ou uma fórmula personalizada) e **Filtrar por valores** (cada valor com a quantidade de linhas que o têm, um campo para encontrar um valor, **Selecionar tudo** e **Limpar**).
  - As linhas que ele oculta ficam escondidas, não removidas, e as fórmulas ainda as contam; os números das linhas que ele abrange aparecem em cor, e uma linha digitada logo abaixo da tabela passa a fazer parte dela. **Dados → Remover o filtro** o tira.
- **Ordenação**: **Dados → Ordenar intervalo** ordena as células selecionadas (ou a tabela ao redor da célula selecionada) por várias colunas em sequência, cada uma de A a Z ou de Z a A, com **Os dados têm uma linha de cabeçalho** ou não; **Dados → Ordenar planilha por coluna** ordena a tabela inteira pela coluna da célula ativa.
- **Dados → Remover duplicatas** tira as linhas cujos valores nas colunas que você escolher coincidem com os de uma linha acima delas, e informa quantas foram removidas.
  - **Dividir texto em colunas** separa as palavras de cada célula em uma vírgula, um ponto e vírgula, um espaço, uma tabulação ou o que você digitar (ele descobre o separador sozinho) nas colunas à direita; **Remover espaços** tira os espaços ao redor das palavras e transforma sequências deles em um só.
- **Dados → Resumir por** resume uma tabela como uma tabela dinâmica faz, em uma nova planilha: uma linha para cada valor da coluna que você escolher (e uma coluna para cada valor de uma segunda, se quiser), cada coluna de valores somada, contada, com a média, ou com seu valor mais baixo ou mais alto, e os totais.
  - Ela é feita de fórmulas, então acompanha as mudanças nas células da tabela.
- **Dados → Tabela dinâmica** abre um painel para criar uma mais completa:
  - **Linhas** por uma coluna (ou duas), **Colunas** por outra
  - **Valores** (cada um com **Soma**, **Contagem**, **Média**, **Mais baixo** ou **Mais alto** de uma coluna; adicione quantos quiser) e **Filtros** (desmarque os valores de uma coluna para deixá-los de fora), depois **Criar**: uma planilha própria, de fórmulas que acompanham a tabela.
  - Nessa planilha, **Dados → Editar a tabela dinâmica** abre o painel de novo para alterá-la, e **Atualizar** a refaz (um valor novo na tabela ganha a sua linha).
- **Dados → Limpar os dados** encontra e corrige o que está desorganizado em uma tabela (veja [IA em planilhas](#ai-in-spreadsheets)).

### Formatação condicional, caixas de seleção e listas suspensas

- **Formatação condicional** (**Formatar → Formatação condicional**) abre um painel com as regras da planilha, em ordem: a primeira cuja condição vale para uma célula dá a ela a sua aparência.
  - Uma regra se aplica a um intervalo, como **Cor única**: uma condição e a aparência que ela dá.
    - A condição: maior que, entre, o texto contém, está vazio, uma data antes, depois ou hoje, valores duplicados ou únicos, os 10 ou 10% maiores ou menores, acima ou abaixo da média, ou uma fórmula como `=$C2>100`.
    - A aparência: negrito, itálico, sublinhado, tachado, uma cor de texto ou um preenchimento.
    - **Escala de cores** (duas ou três cores do valor mais baixo ao mais alto) ou **Barras de dados** (uma barra tão longa quanto cada valor).
  - As regras sobem e descem na lista.
- **Caixas de seleção**: **Inserir → Caixa de seleção** coloca uma caixa em cada célula selecionada; um clique ou a barra de espaço a marca, e ela contém TRUE ou FALSE para as fórmulas (`=COUNTIF(E2:E20,TRUE)`).
- **Listas suspensas**: **Inserir → Lista suspensa** abre o painel **Validação de dados** com os valores das próprias células como opções, cada uma com a cor do seu marcador. A célula então mostra a sua opção como um marcador colorido; um clique na seta (ou Alt+↓) abre a lista, e digitar algumas letras escolhe a opção que começa com elas.
- **Avaliações**: **Inserir → Avaliação** dá cinco estrelas às células; clique em uma para avaliar.
- **Datas**: clique duas vezes em uma data (ou pressione Alt+↓ nela, ou use **Inserir → Data**) para escolher um dia em um calendário.
- **Dados → Validação de dados** lista todas as regras da planilha: uma lista suspensa de opções ou dos valores de um intervalo, uma caixa de seleção, uma avaliação, um número ou uma data em um intervalo (entre, maior que…), palavras de um certo tamanho, ou uma fórmula personalizada.
  - **Se os dados não forem permitidos**: **Mostrar um aviso** mantém o que você digita e marca a célula com um canto vermelho, **Rejeitar a entrada** a recusa e diz o que a célula aceita.

### Aparência, mesclagens, notas e comentários

- **Formatar → Número**:
  - **Automático**, **Texto simples**, **Número**, **Porcentagem**, **Científico**, **Contábil**, **Moeda** (dólares, euros ou libras), **Data** (2026-11-05, 05/11/2026, 11/05/2026, 5 Nov 2026 ou Thursday, 5 November 2026), **Tempo**, **Data e hora**
  - **Duração** (horas além de um dia, 26:30:00) e **Formato de número personalizado**: um código do Excel como `#,##0.00;[Red]-#,##0.00`, `0.0%` ou `d mmm yyyy`, com o que a célula mostraria e códigos para começar.
  - **Formatar** também tem **Fonte**, **Tamanho da fonte**, **Alinhamento**, **Rotação** (inclinado ou virado para cima ou para baixo), **Bordas** e **Limpar formatação**.
- **Células mescladas**: **Formatar → Mesclar células** (ou o botão da barra de ferramentas) tem **Mesclar tudo**, **Mesclar na horizontal**, **Mesclar na vertical** e **Desfazer mesclagem**. Uma célula mesclada aparece como uma só, selecionar qualquer parte dela seleciona tudo, e o que você digita vai para a sua primeira célula (só o valor dela é mantido quando as células são mescladas).
- **Notas**: clique com o botão direito em uma célula e em **Inserir nota** (Shift+F2) para deixar uma nota nela: um pequeno canto laranja marca a célula, e apontar para ela (ou selecioná-la) mostra a nota. **Editar nota** a altera ou a exclui.
- **Comentários**, ao lado das notas, como o Planilhas Google tem os dois, são conversas para discutir uma célula: clique nela com o botão direito e em **Comentar** (ou **Inserir → Comentar**, ou Ctrl+Alt+M), escreva e pressione **Comentar** (ou Ctrl+Enter).
  - Um canto roxo marca a célula enquanto o comentário está aberto, e apontar para ela (ou selecioná-la) mostra o comentário resumido; clique nele para abrir **Comentários**, o painel com todas as conversas da planilha (**Exibir → Comentários** também o abre), com a célula selecionada no alto e as conversas abertas primeiro.
  - Cada uma tem **Resposta**, **Resolver** (o visto) ou **Reabrir**, e no seu menu (⋯) **Editar** e **Excluir**, com quem escreveu cada parte (**Você** ou **Agente**) e quando; clique na célula de uma conversa para ir até ela.
  - Os comentários acompanham as suas células quando linhas e colunas entram ou saem, quando as linhas são ordenadas e quando as células são recortadas e coladas.
  - Os agentes os leem, respondem, os resolvem e acrescentam os seus: **Resolver com IA**, em uma conversa ou no alto de **Comentários** para as da planilha, faz um agente executar as alterações que eles pedem ([Resolver comentários com IA](#resolve-comments-with-ai)).
- **Zoom**: **Exibir → Zoom**, de 50% a 200%, ou Ctrl+rolagem (o gesto de pinça do trackpad) sobre a grade; mantido neste dispositivo.

### Intervalos nomeados, células protegidas e grupos

- **Dados → Intervalos nomeados** lista os nomes da pasta de trabalho, cada um representando um intervalo, um valor ou uma LAMBDA: **Adicionar um nome** com o seu intervalo (as células selecionadas, no início), para **Toda a pasta de trabalho** ou **Esta planilha**.
  - As fórmulas os usam pelo nome (`=SUM(Sales)`, `=B2*TaxRate`, `=Net(B2)` para uma LAMBDA nomeada), a barra de fórmulas os oferece enquanto você digita, e a caixa de nome vai até eles. Um nome acompanha as suas células quando linhas, colunas e planilhas mudam; renomeá-lo altera as fórmulas que o usam.
- **Dados → Proteger planilhas e intervalos**: proteja **Um intervalo** ou **A planilha inteira** (com células deixadas abertas), para **Recusar alterações** (elas esperam até você tirar a proteção, no mesmo painel) ou **Mostrar um aviso** (você é perguntado antes de elas mudarem; depois, não de novo por cinco minutos).
- **Dados → Agrupar linhas** (ou **Agrupar colunas**, com colunas inteiras selecionadas; Alt+Shift+→) coloca as linhas selecionadas sob um colchete ao lado dos seus números, com − no fim para recolhê-las e + para mostrá-las de novo; os grupos podem ficar dentro uns dos outros. **Desagrupar linhas** (Alt+Shift+←) tira um grupo.
- **Inserir → Link** (Ctrl+K) dá um link a uma célula: um endereço da web, ou um lugar na pasta de trabalho (`Sheet2!A1`, um intervalo nomeado). O texto de um link aparece na cor de link; selecione a célula e o seu cartão tem **Abrir** (ou **Ir para lá**).
- **Exibir → Linhas de grade** mostra ou oculta as linhas da grade.

### Atingir meta e rastreamento de fórmulas

- **Ferramentas → Atingir meta**: o valor de uma célula que faz uma fórmula dar o resultado que você quer. **Definir célula** (a da fórmula), **Para o valor**, **Alterando a célula** (um número que ela usa), depois **Buscar**: ele diz o que encontrou, e **Colocar em** coloca o valor na célula.
- **Ferramentas → Rastrear precedentes** contorna em azul as células que a fórmula selecionada usa; **Rastrear dependentes** contorna em verde as células cujas fórmulas usam a célula selecionada (as de outras planilhas são citadas em uma nota). **Remover rastros** tira os contornos.

### Configuração de impressão e PDF

**Ferramentas → Configuração de impressão e PDF** define como a planilha é impressa e vai para PDF: **Orientação** (**Pela largura**, **Em pé** ou **Na horizontal**), **Tamanho** (**Ajustar à largura da página**, **Ajustar a uma página** ou **Tamanho real**), uma **Área de impressão** (**As células selecionadas**, ou toda a planilha), as **Linhas de cabeçalho repetidas em cada página** (as suas linhas congeladas, ou uma primeira linha de palavras, quando você a deixa vazia) e **Linhas de grade**. O arquivo Excel dela as mantém como a configuração de página do Excel.

### Gráficos

**Inserir → Gráfico** desenha as células selecionadas (ou a tabela ao redor da célula selecionada) como um gráfico ao lado delas: um gráfico de colunas, barras, linhas, área, pizza, rosca, dispersão, combinado (colunas e uma linha), histograma, bolhas ou radar.

Para fazer um gráfico de intervalos separados entre si, selecione o primeiro e use Ctrl+clique ou Ctrl+arrastar nos outros antes de **Inserir → Gráfico**: os rótulos vêm do primeiro, os valores dos outros (A1:A7 e F1:F7 desenham a coluna F contra os nomes da coluna A, deixando de fora B a E).

Clique em um gráfico para selecioná-lo, arraste-o para movê-lo, arraste as alças para redimensioná-lo e pressione Delete para removê-lo. Clique duas vezes nele para abrir o seu painel:

- O seu **Tipo**, o seu **Intervalo de dados** (um intervalo, ou vários separados por vírgulas: `A1:A7,F1:F7`), séries **Em colunas** ou **Em linhas**, e a primeira linha e coluna como nomes e rótulos.
- **Empilhado** ou **100% empilhado**, **Rótulos de dados** (os valores no gráfico) e os **Intervalos** de um histograma.
- **Cada série**: desenhada como **Colunas** ou uma **Linha**, no **Eixo esquerdo** ou em um segundo **Eixo direito**, com uma **Linha de tendência linear** ou uma **Linha de tendência exponencial**.
- O **Mínimo e máximo do eixo**, o seu **Título**, os **Títulos dos eixos**, a **Legenda** e as **Cores**.

Um gráfico fica sobre as células embaixo dele, como os gráficos do Excel que se movem e mudam de tamanho com as células: linhas ou colunas inseridas acima ou antes dele o movem, as inseridas embaixo dele o esticam, e o mesmo vale para uma linha mais alta ou uma coluna mais larga; ocultar as linhas ou colunas embaixo dele o recolhe com elas, e o seu intervalo também acompanha as células.

Ele acompanha as células conforme elas mudam, deixa de fora as linhas que um filtro oculta, e aparece na página da pasta de trabalho, no seu PDF e no seu arquivo Excel como um gráfico do próprio Excel. Um intervalo a partir do qual ele não consegue desenhar (intervalos de tamanhos diferentes, em duas planilhas, ou palavras que não são um intervalo) diz por quê, no gráfico e sob o seu **Intervalo de dados**, em vez de o gráfico sumir.

### Linhas como cartões e um painel kanban

O botão no número de uma linha (ou a barra de espaço em uma linha selecionada com Shift+Espaço, ou clicar com o botão direito → **Expandir linha**, ou **Ferramentas → Expandir linha**) abre a linha como um cartão, como o Airtable abre um registro: as suas células sob os cabeçalhos das colunas, para ler e alterar, com caixas de seleção, listas suspensas e estrelas como a grade as tem; as setas no alto dele vão para a linha anterior e a seguinte.

**Exibir → Painel kanban** mostra uma tabela com uma coluna de lista suspensa como um painel: uma coluna de cartões para cada uma das suas opções (e uma para as linhas sem opção), cada cartão uma linha, com a primeira célula como título e os campos que você escolher embaixo dela.

Arraste um cartão para outra coluna para mudar a opção da sua linha, clique nele para abrir a linha como um cartão e use **Adicionar uma linha** para colocar uma nova sob a tabela. **Agrupar por** escolhe outra coluna de lista suspensa, **Campos do cartão** quais colunas os cartões mostram, e arrastar uma coluna de cartões pelo nome coloca as colunas em outra ordem; o × volta para a grade.

O painel é mantido com a sua planilha como você o configurou, e **Exibir → Abrir a planilha no painel** faz a planilha abrir nele.

Um arquivo Excel que você abre ou salva mantém tudo isto:

- Os seus filtros, a formatação condicional, as listas suspensas (com as cores dos seus marcadores, e opções com vírgulas ou aspas, ou em maior número do que o Excel comporta em uma regra, em uma planilha oculta de listas), as caixas de seleção e as outras regras.
- Células mescladas, linhas e colunas ocultas, grupos, bordas e formatos de número.
- Notas, comentários (como os comentários encadeados do Excel), intervalos nomeados, links e a proteção de uma planilha inteira.
- A configuração de impressão e os gráficos sobre as suas células (um histograma como um gráfico de colunas dos seus intervalos).

As funções mais novas ficam como o Excel as escreve (as do Planilhas Google como as do Excel: JOIN como TEXTJOIN, REGEXMATCH como REGEXTEST); as células de IA e SPARKLINE, que o Excel não consegue calcular, vão como os valores que mostram. Um arquivo OpenDocument (.ods) traz as suas células mescladas, notas, listas de validação e regras, e a formatação condicional que o LibreOffice dá a ele. A página da pasta de trabalho e o seu PDF também os mostram.

### Ver o que mudou em uma planilha

Quando você entrega uma planilha a um agente ("adicione os números do mês passado", "atualize o orçamento"), você pode ver exatamente o que ele mudou e restaurar o que não quiser.

- **Pela conversa**: o cartão de uma planilha que um agente alterou naquela resposta tem **Ver o que mudou** (no celular, o ícone dele; ao lado da conversa, uma linha sob o cartão). Ele abre a planilha com o que aquela resposta mudou, em comparação com a versão anterior.
- **Na planilha**: **Ferramentas → Comparar com a versão anterior** compara a planilha com a versão anterior; **Ferramentas → Comparar com uma versão** permite escolher qualquer uma das versões. Uma versão mais antiga aberta em **Versões** (o relógio) é comparada da mesma forma, com a versão anterior a ela.

A planilha então mostra as mudanças no próprio lugar:

- as células cujo valor ou fórmula mudou ficam em âmbar; um formato de número ou só a aparência (negrito, uma cor) fica em azul; as fórmulas que só dão outro resultado porque aquilo que elas usam mudou ficam em âmbar claro.
- as linhas e colunas adicionadas ficam em verde, e as removidas aparecem onde estavam, em vermelho e riscadas.
- as abas sob a planilha indicam quais abas são **novo**, **removido** ou renomeadas (**era Notes**), e quantas mudanças cada uma tem.

Ao lado, as mudanças são listadas aba por aba: cada célula com o que era e o que passou a ser (para uma fórmula, a fórmula e o que ela mostra), cada linha ou coluna adicionada ou removida com suas primeiras células, linhas movidas (por uma ordenação) e as outras partes da aba que mudaram (gráficos, o filtro, células mescladas e coisas parecidas).

Clique em uma mudança para ir até a célula dela, ou em uma célula colorida para achar a mudança na lista; **O resultado de uma fórmula mudou com elas** lista as fórmulas cujos resultados mudaram. O topo diz quando aquela versão foi salva e conta as mudanças: "10 células alteradas em 1 aba · 1 linha adicionada · 1 aba removida".

Para alinhar as duas versões, as linhas são pareadas por uma coluna-chave quando a tabela tem uma (uma coluna de nomes, ids ou datas, toda preenchida e sem repetições) ou, se não tiver, pelo que cada linha contém; e as fórmulas são comparadas acompanhando suas referências através das linhas e colunas inseridas ou retiradas. Assim, uma linha inserida marca só essa linha, e não todas as que estão abaixo dela.

Sob as mudanças de cada aba, uma linha diz como as linhas dela foram alinhadas.

- **Restaurar a versão 2**, no topo, traz aquela versão de volta por inteiro, como uma nova versão: a que você tinha continua entre as versões, então nada se perde. Se você tiver alterações ainda não salvas, ele pergunta antes, pois elas serão descartadas.
- **Restaurar isto** (a seta em uma mudança) desfaz só aquela mudança: uma célula como era (com a fórmula escrita para o lugar onde está agora), uma linha ou coluna adicionada é retirada, uma removida volta para onde estava, uma aba adicionada é retirada, uma removida volta, e uma renomeada recebe de volta o nome dela.
  - É uma mudança como qualquer outra: **Desfazer** a desfaz, e **Salvar** na barra de baixo a mantém.
- **Outra versão** compara com outra versão; **Voltar à planilha** (ou Esc) sai.

Um agente também pode contar isso a você: pergunte "o que você mudou no meu orçamento?" e ele lista as mudanças como a comparação faz, célula por célula.

## Documentos LaTeX

Um documento LaTeX é o seu código-fonte (o arquivo principal, main.tex, e os outros que ele lê, como um .bib de referências) e as suas imagens, compilados em páginas pelo LaTeX no computador em que o app está rodando. Você edita o código-fonte ao lado das páginas compiladas, como no Overleaf, como código ou exibido como um documento, e salva o PDF, o arquivo .tex ou o projeto inteiro.

![Um documento LaTeX: o código-fonte à esquerda e a página compilada à direita](images/library-tex.webp)

- **Criar um**:
  - peça a um agente (“escreva estes resultados como um artigo curto em LaTeX, com as equações numeradas”) e veja o código-fonte sendo escrito
  - **Nova** em **Arquivos** de um projeto, depois **LaTeX** ([ou Novo documento LaTeX na caixa de busca](/?new=tex)), e escolha com o que ele começa: **Artigo**, **Relatório**, **Livro ou tese**, **Carta**, **Slides Beamer**, **Currículo**, **Lição de casa**
  - **Artigo de conferência** ou **Pôster** (os que o TeX do computador consegue compilar; uma linha embaixo deles cita os outros e o que instalar para eles).
  - Um artigo de conferência tem o seu **Estilo de artigo** sob os cartões: **Duas colunas**, ou, conforme você pedir, **IEEE**, **ACM** ou **Springer LNCS**, cada um com a sua própria classe, o seu bloco de título, o seu estilo de bibliografia e um refs.bib para começar.
  - Abra o seu próprio com **Abrir um arquivo .tex ou .zip** (um arquivo, ou a pasta de um projeto em um .zip; as imagens em PDF dentro dele viram imagens PNG).
- **O código-fonte**: um documento de um só arquivo tem uma aba para ele e uma para **Imagens** (para adicionar, renomear, colocar em uma figura ou remover), e o **+** ao lado delas tem **Novo arquivo**, **Nova pasta**, **Adicionar imagens** e **Adicionar um arquivo deste dispositivo**.
  - Um documento com mais de um arquivo (um capítulo, uma bibliografia, uma imagem) tem seus arquivos em uma árvore à esquerda, e as abas são os arquivos que você abriu (veja [A árvore de arquivos](#the-files-tree)).
- **Código ou Visual**, a chave acima do código-fonte: **Visual** mostra o código-fonte como um documento enquanto você digita, com títulos, palavras em negrito e itálico, matemática desenhada, marcadores e números nas listas, imagens, figuras e tabelas emolduradas com as suas legendas, citações, referências e rótulos como pequenos chips, notas de rodapé recolhidas em uma marca (aponte para ela para ler) e comentários discretos.
  - O que está sob o cursor aparece de novo como código-fonte, para você alterá-lo como ele é: o texto é o mesmo nos dois modos. O editor lembra da sua escolha neste dispositivo.
- **Ao digitar**, o editor oferece o que se encaixa: uma barra invertida oferece comandos do LaTeX, cada um com o que faz (com os `\newcommand` do próprio documento e os dos pacotes que ele carrega); `\begin{` oferece ambientes e coloca o `\end{…}` correspondente.
  - `\usepackage{` oferece pacotes comuns e diz quais deles faltam neste computador;
  - `\cite{`, `\ref{` e `\includegraphics{` oferecem as referências, os rótulos e as imagens do documento: a chave de uma citação mostra quem a escreveu e o que ela é (“Knuth 1984 — The TeXbook”), e um rótulo mostra de que ele é o título ou a legenda (“Figura: O modelo”, “Seção: Introdução”).
  - No celular, a lista também se abre enquanto você digita isso, em linhas grandes o bastante para tocar, cada uma dizendo o que faz; toque em uma para escolhê-la (Return ainda começa uma nova linha). Tab vai para o próximo lugar a preencher.
  - Colchetes e `$` se fecham sozinhos, e Enter depois de um `\begin{…}` que você digitou coloca o `\end{…}` embaixo dele. Com o cursor em uma fórmula (`$…$`, `\[…\]`, uma equação, equações alinhadas…), um cartão acima dela a mostra desenhada, com os seus próprios `\newcommand`.
- **Os menus**:
  - **Editar** (desfazer, **Localizar e substituir** com Ctrl+F, **Localizar em todos os arquivos**, **Ir para a linha**, **Ir para a definição**, **Comentar ou descomentar** com Ctrl+/, **Organizar o código-fonte** e **Reescrever com IA**)
  - **Inserir** (títulos, listas, uma tabela, uma figura com imagem, equações, um símbolo, uma referência, uma citação, uma referência cruzada, uma nota de rodapé, um comentário, **Escrever com IA**, **LaTeX a partir de uma imagem**, **Encontrar uma citação para isso** e, em **Mais**, um link, uma citação em bloco, uma demonstração, um sumário ou uma quebra de página)
  - **Formatar** (**Negrito** com Ctrl+B e **Itálico** com Ctrl+I, que também tornam as palavras simples de novo, sublinhado, máquina de escrever, versaletes, sobrescrito e subscrito, **Tamanho do texto**, **Alinhamento**, **Cor do texto** e **Limpar formatação**), **Exibir** e **Ferramentas**, como palavras na barra superior.
  - **Pesquisar nos menus** (a lupa, ou Alt+/) encontra qualquer um deles pelas suas palavras.
  - A barra de ferramentas mantém **Negrito**, **Itálico**, **Símbolos**, **Equação**, **Figura com imagem**, **Contorno**, **Localizar e substituir**, **Mostrar esta linha no PDF**, **Pedir ao agente** e, enquanto há palavras selecionadas, **Reescrever**; em uma janela estreita, o que não cabe vai para os menus, o menos usado primeiro, e **Pedir ao agente** também está em **Ferramentas**.
  - No celular, os menus ficam atrás de um só botão. **Ferramentas → Atalhos de teclado** lista as teclas.
- **Chaves**: **Exibir → Chaves** tem **Normal**, **Vim** e **Emacs**; o editor lembra da sua escolha neste dispositivo. No Vim, `:w` salva; no Emacs, C-x C-s salva; Ctrl+Enter compila nos três.
- **Menus de clique com o botão direito**: clique com o botão direito no código-fonte (ou pressione a tecla de menu, ou Shift+F10, para o menu no cursor) para **Recortar**, **Copiar**, **Colar**, **Comentar ou descomentar**, **Negrito**, **Itálico**, **Ênfase**, **Reescrever com IA**, **Ir para a definição**, **Mostrar esta linha no PDF** e **Inserir** (uma figura, uma tabela, uma equação, uma citação ou uma referência cruzada).
  - Clique com o botão direito em uma página nas páginas compiladas para **Ir para este ponto no código-fonte** e **Copiar o texto** (as palavras selecionadas, ou a que está sob o ponteiro). No celular, as mesmas ações estão nos menus.
- **Ir para a definição**: Ctrl+clique (⌘+clique no Mac) no nome em um `\ref`, `\eqref`, `\cref` ou `\autoref` (o seu `\label`), em um `\cite` (a sua entrada na bibliografia, ou o seu `\bibitem`), em um `\input` ou `\include` (o arquivo) ou em um `\includegraphics` (a imagem), ou ponha o cursor nele e pressione F12, ou escolha **Editar → Ir para a definição** (também no menu de clique com o botão direito).
  - O arquivo abre com o nome selecionado; uma imagem abre no lugar do código-fonte. Com Ctrl pressionado, um nome para o qual você pode ir mostra o ponteiro como uma mão.
- **Localizar em todos os arquivos** (**Editar → Localizar em todos os arquivos**, ou Ctrl+Shift+F): uma aba **Pesquisa** ao lado de **Arquivos** e **Contorno** (uma folha em uma tela estreita), iniciada com as palavras selecionadas.
  - Ela lista cada ocorrência em cada arquivo do documento como o seu arquivo e linha com as palavras, e um clique vai até lá.
  - **Aa**, **ab** e **.\*** ativam **Diferenciar maiúsculas de minúsculas**, **Palavras inteiras** e **Expressão regular** (com `$1` para um grupo no que substitui); as escolhas são lembradas neste dispositivo. **Substituir tudo** coloca o que você digitou em todos os lugares de uma vez; desmarque um arquivo para deixá-lo de fora.
  - O editor de cada arquivo recebe as alterações como um só passo, então Desfazer nesse arquivo as desfaz.
- **Configurações do editor** (**Exibir → Configurações do editor**): o **Tamanho do texto** do código-fonte, **Quebrar linhas longas** e **Números de linha**, lembrados neste dispositivo.
- **Organizar o código-fonte** (**Editar**): as linhas selecionadas, ou o arquivo inteiro, indentados conforme os ambientes, itens de lista e grupos `{ }` em que estão (como o latexindent faz), e as células das linhas de uma tabela alinhadas em seus `&` e `\\`.
  - Só os espaços mudam, nunca as palavras de uma linha, e o texto verbatim continua como está; Desfazer reverte.
- **Reescrever com IA**: selecione palavras e escolha **Mais curto**, **Mais claro**, **Mais acadêmico**, **Corrigir gramática**, **Traduzir para** um idioma, ou **Diga como** (o **Reescrever** da barra de ferramentas, ou **Editar → Reescrever com IA**).
  - O modelo auxiliar reescreve apenas as palavras: todos os comandos, a matemática, as chaves de `\cite`, `\ref` e `\label`, os endereços e os comentários permanecem exatamente como estão.
  - A reescrita é verificada, e se ela omitiu, alterou ou inventou algum deles (uma citação que ninguém citou, uma fórmula que não é a mesma), um cartão sobre o código-fonte diz o quê e não coloca nada.
  - Caso contrário, o cartão mostra as palavras novas sobre as antigas, palavra por palavra: **Aceitar** as coloca (um passo para desfazer; enquanto Controlar alterações está ativado, como alterações feitas por IA para aceitar ou rejeitar), **Tentar de novo** pede outra vez.
- **Escrever com IA** (Ctrl+K no cursor, ou **Inserir → Escrever com IA**): descreva o que vai ali, como uma equação, uma tabela de resultados, um algoritmo, uma figura TikZ ou um parágrafo, e o modelo auxiliar escreve o LaTeX para aquele lugar, no estilo e nos pacotes do próprio documento.
  - O cartão o mostra antes de ele entrar, desenhado quando é uma equação, e diz primeiro quais linhas `\usepackage` ele adiciona ao preâmbulo; **Inserir** coloca os dois.
- **LaTeX a partir de uma imagem**: cole uma imagem no código-fonte (uma captura de tela de uma equação, uma foto de uma tabela ou de escrita à mão), solte uma sobre ele, ou use **Inserir → LaTeX a partir de uma imagem**, e escolha **Seu LaTeX** (ou **Uma figura**: a imagem vai para o projeto em `figures/` com uma figura onde está o cursor).
  - Um modelo que lê imagens a escreve como LaTeX, mostrado antes de entrar: o modelo auxiliar quando ele enxerga imagens, senão um pelo OpenRouter (o cartão diz qual, e quanto custa mais ou menos uma imagem: uma fração de centavo), senão o Claude pelo Claude Code quando você está conectado a ele, senão um dos seus modelos Custom que enxergam imagens.
- **Encontrar uma citação para isso** (**Inserir**): selecione uma afirmação, e artigos que a sustentam são encontrados no OpenAlex e no arXiv por buscas que o modelo auxiliar escreve, e depois avaliados com base em seus resumos.
  - Cada um mostra o quanto sustenta a afirmação e por quê, com o seu resumo; **Citar** adiciona o seu BibTeX à bibliografia (a entrada do próprio doi.org ou do arXiv) e o `\cite` depois da afirmação, **Adicionar** apenas o adiciona.
- **Revisar com IA** (**Ferramentas**): as palavras selecionadas, ou o arquivo inteiro, lidas para ortografia, gramática, pontuação e palavras erradas, nunca os seus comandos, matemática, chaves ou comentários.
  - As correções chegam em um painel ao lado do código-fonte conforme são encontradas, cada uma com o motivo: clique em uma para vê-la no código-fonte, **Aceitar** ou dispensá-la, **Aceitar tudo**, ou **Como alterações controladas** para colocar todas como alterações feitas por IA para revisar em **Comentários**.
- **Símbolos** (Ω na barra de ferramentas, ou **Inserir → Símbolo**): símbolos matemáticos por grupo (letras gregas, operadores, relações, setas, colchetes, acentos, grandes operadores e mais), com um campo para encontrar um pelo nome; os usados recentemente vêm primeiro. Um clique coloca o seu comando, em `$…$` quando o cursor não está na matemática, e carrega o pacote de que ele precisa.
- **Tabelas**: **Inserir → Tabela** abre uma grade para digitar as células: adicione e remova linhas e colunas, defina o alinhamento de cada coluna, uma linha de cabeçalho, as linhas entre as linhas (**Booktabs**, **Com linhas**, **Todas as linhas** ou **Sem linhas**), linhas entre as colunas, e uma legenda e um rótulo para uma tabela que o LaTeX posiciona.
  - Linhas copiadas de uma planilha podem ser coladas. Com o cursor em uma tabela, **Inserir → Editar esta tabela** a lê de volta na grade (tabelas sem células mescladas).
- **Referências**: **Inserir → Referência da web**, ou **Encontrar uma referência por DOI, ID do arXiv ou título** na aba de uma bibliografia: cole um DOI, um ID do arXiv ou o seu endereço, ou digite palavras do título ou dos autores.
  - O app busca o BibTeX no doi.org, no arXiv e no Crossref (só o que você digita é enviado) e lista o que encontrou, cada um com o seu BibTeX para você olhar.
  - **Citar** o adiciona à bibliografia sob uma chave que nenhuma outra entrada tem e o cita onde está o cursor; **Adicionar** apenas o adiciona. Um documento sem bibliografia ganha um refs.bib, lido no seu final.
- **Organizar a bibliografia** (**Organizar** na aba de uma bibliografia, ou **Ferramentas**):
  - marque o que fazer, **Ordenar as entradas por chave**, **Mesclar duplicatas** (o mesmo DOI, ou o mesmo título e ano: uma é mantida, com os campos que faltavam nela, e as citações das outras apontam para ela)
  - **Corrigir chaves** (caracteres em que o BibTeX tropeça, uma chave que duas entradas compartilham, uma citação cuja chave difere da de sua entrada nas maiúsculas), **Preencher campos que faltam a partir dos DOIs** (o doi.org é consultado para cada entrada que não tem local de publicação, ano, páginas…)
  - **Remover as entradas que ninguém cita** e **Escrever todas as entradas do mesmo jeito**, e então **Aparência** lista o que mudaria
  - **Candidatar-se** faz disso uma só alteração a desfazer, e as citações no documento acompanham as chaves que mudaram.
- **Exibir**:
  - **Código** ou **Visual**, **Contorno**, **Buscar em todos os arquivos**, **Verificar ortografia** (a verificação ortográfica do navegador nas palavras, sem os comandos e a matemática), **Chaves**, **Configurações do editor**
  - **Dobrar tudo** e **Expandir tudo** (ambientes, seções, o preâmbulo e grupos longos também se dobram pelas setas ao lado dos números de linha), **Mostrar esta linha no PDF**
  - **Páginas escuras** (as páginas mostradas claras sobre escuro, no tema escuro) e **Apresentar as páginas** (uma de cada vez sobre a tela inteira: as setas avançam e voltam, Esc sai; uma apresentação beamer aparece como slides).
- **Ferramentas**:
  - **Recompilar agora**, **Recompilar ao digitar**, **Rascunho: imagens como caixas**, **Parar no primeiro erro**, **Limpar os arquivos em cache**, **Compilar com** (o motor), **Revisar com IA**, **Organizar a bibliografia**
  - **Contagem de palavras** (as palavras do texto, os títulos, e as legendas e notas de rodapé, com os títulos, figuras, tabelas e fórmulas, contadas como o texcount faz, para **O documento inteiro** ou um arquivo), **Comparar versões**, **Dar um nome a esta versão**, **Controlar alterações**, **Aceitar todas as alterações**, **Recusar todas as alterações**
  - **Mostrar o log**, **Abrir o PDF**, **Pedir ao agente que corrija** (quando há erros) e **Atalhos de teclado**.
- **Comentários**: selecione palavras no código-fonte e use **Comentar** (ele aparece sobre as palavras), **Inserir → Comentar** ou Ctrl+Alt+M para escrever um.
  - ele aparece em **Comentários** ao lado do código-fonte (**Exibir → Comentários**, ou o botão de comentários da barra de ferramentas com quantos estão abertos; uma folha no celular), com as suas palavras marcadas no código-fonte, e continua nelas conforme o texto muda.
  - Cada um tem **Resposta**, **Resolver** e, em seu menu, **Editar** e **Excluir**; os resolvidos estão a um clique.
  - Os comentários são salvos com o documento, e um agente a quem se pergunta sobre ele os lê, responde e resolve, ou adiciona os seus próprios: **Resolver com IA**, em um comentário ou no alto de **Comentários** para os de todos os arquivos, faz um agente fazer as alterações que eles pedem ([Resolver comentários com IA](#resolve-comments-with-ai)).
  - Um arquivo .tex que você abre em [Arquivos](/guide/files-git#edit-word-excel-csv-and-latex-files) também tem comentários, que o app guarda ao lado do arquivo.
- **Controlar alterações** (**Ferramentas → Controlar alterações**), como no Overleaf: enquanto está ativado, o que você digita é marcado como inserido (sublinhado em verde) e o que você exclui continua onde estava, riscado em vermelho, como removido; aponte para um para ver quem o fez e quando.
  - As alterações esperam em **Comentários** ao lado do código-fonte, acima dos comentários, cada uma com quem e quando: clique em uma para ir até ela, **Aceitar** a mantém, **Rejeitar** devolve o texto como era, e **Aceitar tudo** e **Recusar tudo** (também **Ferramentas → Aceitar todas as alterações** e **Recusar todas as alterações**) decidem todas;
  - Desfazer reverte qualquer uma delas. As páginas são compiladas como se todas as alterações fossem aceitas.
  - As alterações são salvas com o documento, e enquanto Controlar alterações está ativado, o que um agente altera ao salvar é marcado como do agente, e o que você aceita da IA no editor (uma reescrita, uma correção, LaTeX que ela escreveu, uma revisão) como da IA, para você aceitar ou rejeitar;
  - um agente a quem se pede também pode aceitá-las ou rejeitá-las. Isso vale para documentos que você mantém como do próprio app: um arquivo aberto de Arquivos guarda apenas o seu texto.
- **Comparar versões** (**Ferramentas → Comparar versões**): escolha uma versão anterior para ver as linhas de cada arquivo adicionadas e removidas desde então, **Lado a lado** ou **Um embaixo do outro**, em comparação com o que está no editor agora. **Restaurar** devolve um arquivo como era naquela versão (ele fica sem salvar até você salvar, e Desfazer reverte).
- **Dar um nome a esta versão** (**Ferramentas**): dê um nome à última versão, como “Enviado ao ICML” (suas alterações são salvas antes). O lápis ao lado de uma versão em **Comparar versões** dá nome a qualquer uma delas, ou muda ou apaga o seu nome.
  - Os nomes aparecem em **Comparar versões** e em **Versões**, e uma versão com nome é mantida além das 40 mais recentes (veja [Voltar a uma versão anterior](#go-back-to-an-earlier-version)).
- **Compilação**: as páginas acompanham o que você digita, um instante depois de você parar. Onde o código-fonte e as páginas estão lado a lado, **Recompilar** (Ctrl+Enter) e a sua seta ficam no alto das páginas, ao lado do zoom.
  - **Recompilar** compila na hora, e a sua seta tem:
    - **Compilar com** (abaixo) e **Recompilar ao digitar** (para desativar isso)
    - **Rascunho: imagens como caixas** (mais rápido: cada imagem desenhada como uma caixa com o seu nome), **Parar no primeiro erro** (o TeX para ali em vez de seguir adiante além do que consegue contornar)
    - **Limpar os arquivos em cache** (o que foi guardado de compilações anteriores, como referências cruzadas e a bibliografia, é descartado e ele compila do zero), **Mostrar o log** e **Abrir o PDF**
  - embaixo deles, quanto tempo durou a última compilação e o máximo que uma pode levar (45 segundos). Rascunho e Parar no primeiro erro são lembrados neste dispositivo.
  - **Compilar com** é o motor: **pdfLaTeX** (o de costume), **XeLaTeX** (qualquer idioma, e as fontes deste computador) ou **LuaLaTeX**; ele também está em **Ferramentas → Compilar com**.
  - Conforme o lado das páginas fica estreito, a contagem de páginas, **Apresentar as páginas**, **Abrir o PDF** e **Localizar nas páginas** cedem primeiro (cada um está também nos menus, ou a uma tecla de distância), depois a palavra de Recompilar (o seu ▷ permanece).
  - As páginas aumentam e diminuem o zoom e **Ajustar à largura**; a caixa de página acima delas diz qual página está à vista e vai para a que você digitar; **Apresentar as páginas** fica ao lado dela. Dê um clique duplo em um ponto de uma página para ir à sua linha no código-fonte.
- **O texto das páginas compiladas**: **Localizar nas páginas** (a lupa acima delas, ou Ctrl+F depois de um clique nelas) marca cada ocorrência nas páginas; Enter vai para a próxima (Shift+Enter para a anterior), e o código-fonte mostra a sua linha. As palavras selecionadas com o mouse em uma página vão para o seu lugar no código-fonte, também selecionadas lá.
- **Erros e avisos** aparecem sob o código-fonte e ao lado de suas linhas: clique em um para ir até ele, ou **Pedir ao agente que corrija**.
  - Ao lado de cada um, **Explicar** diz em palavras simples o que significa e por que aconteceu ali, e **Corrigir** (para um erro) faz o modelo auxiliar alterar as linhas de onde ele vem, mostrado como uma alteração a aceitar, sem começar uma sessão. **Log** mostra tudo o que o TeX disse.
- **Verificado ao digitar**: antes de o TeX rodar, o que certamente vai falhar é marcado onde está: um `\begin` sem o seu `\end`, uma chave ou um `$` deixado aberto, um `\ref` para um rótulo que nenhum arquivo do documento define e, quando as bibliografias são todas do próprio documento, um `\cite` de uma chave que nenhuma delas tem.
- **Verificar antes de enviar** (**Ferramentas**): escolha o evento, e ele verifica o artigo como a secretaria e os revisores do evento fariam:
  - as suas referências (em relação à sua bibliografia, e on-line: elas existem, os autores, anos e locais estão certos, um preprint foi publicado desde então)
  - se ele entrega a sua identidade, as suas páginas e fontes, as partes que o evento exige e os números das suas tabelas.
  - Cada achado mostra a sua linha, com **Corrigir** onde uma alteração é segura ou **Pedir ao agente**, e **Adicionar como comentários** os coloca sobre as suas palavras. Veja [Verifique um artigo antes de enviá-lo](/guide/researchers#check-a-paper-before-you-submit).
- **Ferramentas → Seu artigo**: **Deixar pronto para impressão** e **Mudar para outro modelo** pedem ao agente ao lado do editor, com um pedido escrito a partir das regras do evento; **Revisar como os revisores fariam**, **Responder às revisões** e **Criar uma apresentação, um pôster e uma thread** abrem esses apps com o artigo preenchido. Veja [Pronto para impressão, outro modelo, e o seu artigo nos apps](/guide/researchers#camera-ready-another-template-and-your-paper-in-the-apps).
- **Demonstrações**:
  - **Ferramentas → Verificar uma demonstração…** pede ao agente ao lado do editor que verifique a demonstração no cursor (ou as linhas que você selecionou) lacuna por lacuna, **Ferramentas → Formalizar em Lean…** para enunciar esse teorema em Lean e combinar com você antes de demonstrá-lo
  - **Ferramentas → Explorar uma conjectura…** para descobrir se a afirmação ali é falsa, conhecida ou em aberto.
  - Os três apenas preenchem a caixa para você enviar. Veja [Demonstrações: verificando-as com Lean](/guide/researchers#proofs-checking-them-with-lean).
- **O pacote do arXiv**: **Exportar → Pacote do arXiv (.zip)** cria um .zip para enviar ao arXiv, sem os comentários, só com os arquivos que o artigo usa e o .bbl incluído, compilado antes para ver se ele funciona. Veja [O pacote do arXiv](/guide/researchers#the-arxiv-package).

No celular, ou onde a janela é estreita demais para os dois lado a lado, **Código-fonte LaTeX** e **Prévia** são duas abas no início da barra de ferramentas, ao lado de **Recompilar**, e o motor fica na seta de **Recompilar** e em **Ferramentas**. Ele se salva sozinho enquanto você edita, e uma linha no rodapé diz **Salvo** ou **Salvando…** (veja [Edite junto, ao vivo](#edit-together-live)); **Salvar** (Ctrl+S) guarda uma versão agora.

O LaTeX precisa estar instalado no computador em que o app está rodando (TeX Live ou MiKTeX). Sem um motor TeX, um documento LaTeX ainda é guardado e editado, mas não compilado, e o editor diz o que instalar. Quando a compilação informa que falta uma classe ou um pacote do TeX, o Hydor tenta instalá-lo e depois tenta de novo no mesmo sandbox.

No Debian ou Ubuntu, ele usa pacotes conhecidos do TeX e, quando disponível, o índice de arquivos do TeX; no Fedora, usa o DNF. Essas instalações no sistema precisam de uma permissão de instalação não interativa já existente. Com o TeX Live nativo no macOS e no Linux, incluindo o BasicTeX, ele usa o `tlmgr` no modo de usuário. O MiKTeX usa o seu instalador automático configurado.

Artigos IEEE, ACM e Springer LNCS precisam das classes das editoras (no Debian ou Ubuntu, `texlive-publishers`; o artigo ACM também precisa de `texlive-fonts-extra`); o MacTeX já as tem. Um arquivo de projeto ausente ou uma instalação que não consegue terminar ainda recebe um diagnóstico.

O TeX trabalha em uma pasta própria: um documento não pode ler nem alterar outros arquivos nem executar programas, e onde o bubblewrap está instalado, o TeX também roda no seu sandbox (o LuaLaTeX só roda ali).

### A árvore de arquivos

Um documento LaTeX com mais de um arquivo (capítulos, uma bibliografia, imagens) mostra seus arquivos como uma árvore à esquerda do código-fonte, em uma tela larga. **Exibir → Arquivos** mostra e oculta a árvore, e o app lembra essa escolha neste dispositivo. O painel tem três abas, **Arquivos**, **Contorno** e **Pesquisa** (**Exibir → Contorno** abre o painel no contorno, **Editar → Localizar em todos os arquivos** abre na pesquisa).

No celular, ou em uma janela estreita, **Arquivos**, no início da fileira de abas sobre o código-fonte, abre a árvore em uma folha que sobe da parte de baixo.

- **O que ele mostra**: primeiro o arquivo principal, marcado como **principal**, depois as pastas e os arquivos que o documento usa, em uma ordem que faz sentido: em cada pasta, primeiro suas pastas, depois seus códigos-fonte (os capítulos na ordem em que o documento os lê), sua bibliografia, seus estilos e classes, suas imagens, seus dados e o resto.
  - Ele lê o documento como o TeX: o que `\input`, `\include`, `\subfile` e `\import` incluem, as bibliografias de `\bibliography` e `\addbibresource`, as imagens de `\includegraphics` (encontradas com `\graphicspath` e as extensões que o TeX tenta), os estilos e classes próprios do documento que `\usepackage` e `\documentclass` carregam, listagens e os dados de gráficos.
  - O que está comentado não conta.
- **Não usado**: os arquivos que o documento mantém, mas não lê, aparecem em cinza em **Não usado**, depois dos demais. Eles continuam no documento (e no seu .zip) e só são compostos quando algo passar a lê-los.
- **Abrir um arquivo**: clique nele.
  - Um código-fonte ou uma bibliografia abre em seu editor, como uma aba; uma imagem aparece no lugar do código-fonte, com seu tamanho, onde o documento a usa (clique para ir a essa linha), **Inserir como figura**, **Copiar o nome**, **Renomear** e **Remover**.
  - O arquivo em exibição fica marcado na árvore. As abas sobre o código-fonte são os arquivos que você abriu, cada uma com × para fechá-la.
- **Alterar**: o **+** da árvore tem **Novo arquivo**, **Nova pasta**, **Adicionar imagens** e **Adicionar um arquivo deste dispositivo**.
  - O **⋯** de uma pasta tem as mesmas opções, dentro dessa pasta, além de **Renomear** e **Excluir** (com os arquivos que ela contém); o **⋯** de um arquivo, ou um clique com o botão direito nele, tem **Renomear** e **Excluir**. Um nome com barra coloca o arquivo em uma pasta (`chapters/intro.tex`).
  - Renomear ou mover um arquivo ou uma pasta também muda onde o documento os nomeia (`\input`, `\includegraphics`, `\bibliography`…), do jeito como ele os nomeava (a partir da pasta do `\graphicspath`, sem a extensão).
  - No computador, arraste arquivos e pastas para uma pasta para movê-los para lá (para **main.tex**, para o topo), e solte arquivos do seu computador em uma pasta para adicioná-los a ela. Uma pasta nova só permanece quando houver algo dentro dela.

Um arquivo .tex aberto em Arquivos mostra os arquivos do seu documento da mesma forma, com o que o TeX pega da pasta dele como está (imagens, estilos, classes, dados) em cinza, só para consulta (veja [Editar arquivos Word, Excel, CSV e LaTeX](/guide/files-git#edit-word-excel-csv-and-latex-files)).

## Comentar em um PDF de LaTeX

Em **Prévia**, selecione um texto e escolha **Adicionar um comentário ao PDF**, ou escolha **Adicionar um comentário ao PDF** na barra de ferramentas da prévia e depois clique ou toque em um ponto da página. No computador, o menu de clique com o botão direito do PDF adiciona um comentário no ponteiro ou no texto selecionado. Escreva-o em **Comentários** e depois escolha **Resolver com IA** para pedir uma revisão.

O agente vê a página do PDF, a posição e as palavras citadas, além do local no código-fonte quando o SyncTeX consegue mapeá-lo; ao salvar o LaTeX revisado, a prévia é compilada de novo. Um marcador acompanha o texto selecionado quando há exatamente uma correspondência no PDF revisado. Todas as conversas ficam em **Comentários**. Os comentários são mantidos com o projeto LaTeX (um arquivo .tex local usa o armazenamento de comentários que já tem); os marcadores não afetam o PDF exportado.

## Notebooks

Um notebook mantido é um notebook Jupyter que o app guarda para você: células de texto e células de código, cada célula de código com o que sua última execução mostrou (texto, tabelas, gráficos, imagens, erros). Ele abre na mesma visualização de um notebook em Arquivos (veja [Executar um notebook Jupyter](/guide/files-git#run-a-jupyter-notebook)), com versões, uma imagem dele entre os arquivos do projeto e um endereço próprio, e é salvo como um arquivo .ipynb, um script Python, um PDF ou uma página da web.

![Um notebook com uma célula de texto, uma célula de código com sua saída e uma célula de código ainda não executada](images/library-notebook.webp)

- **Criar um**: peça a um agente (“crie um notebook que faça um gráfico dos meus gastos mensais a partir deste CSV”), ou use **Nova** em **Arquivos** de um projeto e depois **Novo notebook** ([ou Novo notebook na caixa de busca](/?new=notebook)): o nome dele como título e uma célula de código vazia, ou o seu próprio com **Abrir um notebook (.ipynb)**.
  - Um notebook que um agente escreveu e executou como arquivo é mantido com suas saídas.
- **Executar**: o botão do kernel no alto (**Sem kernel** até que um seja executado) escolhe o ambiente Python em que o código roda, entre os que há neste computador, com **Executar todas as células**, **Interromper**, **Reiniciar o kernel** e **Limpar todas as saídas** ao lado (no celular, em uma fileira abaixo da barra).
  - Um notebook mantido roda em uma pasta só dele, dentro da pasta de dados do app: o que o código escreve ali (dados que baixa, modelos que salva) fica com ele e é apagado quando você o exclui.
- **Células**: como em Arquivos, clique em uma célula de código para editá-la, dê um duplo clique em uma célula de texto, execute uma com Shift+Enter ou Ctrl+Enter, e mova, adicione ou exclua células com as ferramentas delas.
  - as ferramentas de uma célula também têm **Perguntar a um agente sobre esta célula** e **Mais opções para esta célula** (⋯), que abre o menu da célula, como um clique com o botão direito: executar a célula, as de cima ou as de baixo, copiar, recortar, colar, duplicar, dividir, mesclar, mudar o tipo, limpar ou recolher a saída ([o menu da célula](/guide/files-git#write-and-run-cells)).
  - **Mais** (⋯) na barra tem **Executar todas as de cima**, **Executar esta e as de baixo**, **Executar todas as de baixo**, **Contorno** (os títulos em Markdown, para ir até eles) e **Atalhos de teclado**.

O que uma execução mostra aparece na hora, mas continua sem salvar até **Salvar** (Ctrl+S) na barra de baixo; **Descartar** volta à versão mantida. Cada salvamento é uma versão, com as saídas e tudo. Uma versão mais antiga em exibição aparece como era, sem nada para editar ou executar.

## Diagramas

Um diagrama pode ser um fluxograma, um organograma, um mapa mental, um processo com raias, uma arquitetura de rede ou de nuvem, um diagrama UML ou de banco de dados (ER), um diagrama de sequência, uma linha do tempo ou um quadro branco de notas adesivas, desenhado como no draw.io, no Lucidchart ou no Visio: formas que você posiciona onde quiser e conectores que as ligam e as acompanham quando elas se movem.

![Um diagrama aberto no editor: as formas para escolher à esquerda, o fluxograma no meio e o estilo e o layout à direita](images/library-diagram.webp)

Ele pode ter várias páginas, cada uma em uma aba na parte de baixo. Os agentes desenham para você (eles dizem o que se liga a quê, e o app organiza tudo), e você altera como quiser.

### Criar um diagrama

Clique em **Nova** em **Arquivos** de um projeto, depois em **Diagrama** ([ou em Novo diagrama na caixa de busca](/?new=diagram)): mude o **Nome** se quiser e clique em **Criar**, para ter uma página em branco para desenhar. Ou **Abrir um arquivo do draw.io ou Mermaid**: um arquivo .drawio (ou um .svg ou .png salvo pelo draw.io com o diagrama dentro) ou um texto Mermaid (.mmd).

Ou descreva o diagrama na caixa do alto, **Descreva, e um agente faz** (“um fluxograma de como tratamos um reembolso”), ou escolha um tipo logo abaixo dela ou em **Mais tipos** (um fluxograma, um processo com raias, uma árvore de decisão, um organograma, um mapa mental, uma arquitetura de sistema, um esquema de banco de dados, um diagrama de sequência, uma máquina de estados, uma linha do tempo…: [Criado com IA a partir de um tipo](#made-with-ai-from-a-kind)).

O agente diz o que há nele e o que se liga a quê; o app ajusta o tamanho de cada forma ao seu texto e as organiza, e você vê o diagrama crescer enquanto o agente o escreve.

### Desenhar e conectar

O editor do diagrama tem as formas à esquerda, a página no meio e o painel de formato à direita (**Painel de formas** e **Painel de formato**, nas pontas da barra de ferramentas, mostram e ocultam esses painéis; ao lado de uma conversa e no celular, eles abrem sobre a página).

- **Adicionar formas**: clique em uma no painel de formas para colocá-la no meio da área visível (ao lado da forma selecionada, quando houver uma) ou arraste-a para onde quiser; em um contêiner (uma caixa de grupo ou uma raia), ela entra nele.
  - Os grupos do painel: **Geral**, **Conectores**, **Fluxograma**, **Contêineres**, **UML**, **Entidade-relacionamento**, **BPMN**, **Rede e nuvem** (ícones de servidores, bancos de dados, celulares, roteadores, usuários…) e **Notas adesivas**. **Buscar formas e ícones** encontra qualquer uma delas, e também todos os ícones da biblioteca de ícones do app.
  - Um clique duplo em um espaço vazio mostra algumas formas para adicionar ali; a barra de ferramentas adiciona **Texto**, uma **Nota adesiva**, um **Ícone** e uma **Imagem** deste dispositivo.
- **Conectar**: aponte para uma forma e quatro setas azuis aparecem ao redor dela.
  - Clique em uma para adicionar uma forma semelhante nessa direção, ligada à primeira e pronta para receber texto; arraste uma seta até outra forma para ligar as duas (até um de seus pequenos círculos, para fixar o conector nesse ponto) ou até um espaço vazio para criar ali uma nova forma.
  - Um conector ligado a formas as acompanha quando elas se movem.
- **Selecionar e mover**: clique para selecionar (Shift+clique seleciona mais; arrastar sobre um espaço vazio seleciona o que ficar dentro da área) e arraste para mover.
  - Ao mover, finas guias rosa alinham a forma com as outras, e ela se encaixa nelas, em intervalos iguais aos que existem entre as formas ou na grade; pequenos rótulos rosa indicam a distância até a forma mais próxima em cada lado.
  - Ctrl+arrastar (⌥ no Mac) arrasta uma cópia; Alt+arrastar (⌘ no Mac) move sem encaixar em nada; Shift mantém o movimento em linha reta; as setas do teclado deslocam a forma um pixel (com Shift, um passo da grade). O que um contêiner guarda se move com ele.
- **Redimensionar e girar**: arraste uma alça: as bordas dela se alinham com as das outras formas (suas bordas e seus meios) ou ficam com a mesma largura ou altura de outra forma (um **=** aparece nas duas); caso contrário, vão para a grade, com as mesmas guias rosa, e um rótulo mostra a largura e a altura.
  - Alt (⌘ no Mac) redimensiona sem encaixar, e Shift mantém as proporções da forma (a borda que você mais move comanda). A alça redonda acima dela a gira (ela para em passos de 15°; Shift gira livremente).
  - Com várias formas selecionadas, uma moldura tracejada as envolve: arraste suas alças para redimensioná-las juntas (com as mesmas guias, e Shift para manter as proporções) e a alça redonda para girá-las juntas em torno do centro (um rótulo mostra o ângulo).
- **Uma forma depois da outra**: com uma forma selecionada, **Tab** adiciona uma cópia dela à direita, ligada a ela, selecionada e pronta para receber texto; **Shift+Tab** a adiciona abaixo. Continue pressionando Tab para montar uma cadeia.
- **Imagens do computador**: solte arquivos de imagem na página e eles entram onde você soltar (vários de uma vez, desfeitos em um único passo).
- **Palavras**: clique duas vezes em uma forma ou em um conector (ou pressione Enter) para escrever nele; ou simplesmente comece a digitar com uma forma selecionada. Esc ou um clique em outro lugar encerra a edição. Em uma classe, uma entidade ou uma tabela, um clique duplo nas linhas permite escrevê-las, uma linha por linha (`---` desenha uma divisória entre as partes).
- **Conectores**: selecione um para ver suas pontas (arraste uma até outra forma ou ponto), o meio de cada trecho (arraste-o para o lado para mover esse trecho; ele mantém as curvas que você fizer) e a alça do texto (arraste-a ao longo do conector). Conectores retos e curvos mostram seus pontos: arraste um deles, ou o ponto entre dois para adicionar um novo ponto.

### Estilo, texto e organização

O painel de formato mostra o que está selecionado:

- **Estilo**: um visual pronto (um preenchimento e uma linha que combinam, em dezesseis cores), **Preencher** (com um **Degradê**), **Linha** (cor, espessura e tracejado), **Cantos**, **Opacidade**, **Sombra** e **Desenhado à mão** (como em um quadro branco).
- **Conector**: sua linha, **Curso** (**Ângulos retos**, **Reta** ou **Curvo**), suas pontas, **Termina** (uma seta, um triângulo vazado, losangos, pontos, barras e os pés de galinha dos diagramas ER), **Trocar as pontas**, **Curvas arredondadas**, **Fluido** (tracejados que correm ao longo dele), **Remover as curvas** e textos **Perto das pontas** (“1”, “0..*”).
- **Texto**: **Fonte** (sem serifa, com serifa, monoespaçada ou manuscrita), o tamanho, **Negrito**, **Itálico**, **Sublinhado**, a cor, **Alinhar** na horizontal e na vertical, e onde ficam as **Palavras** (dentro, ou embaixo, em cima ou ao lado da forma).
- **Forma**: seu **Tipo** (uma caixa vira um losango, um cilindro, uma nuvem… mantendo o texto e o visual), **Alterar o ícone**, **Substituir a imagem**, as linhas de uma classe ou de uma tabela, um **Link** que ela abre e uma **Nota** exibida quando se aponta para ela.
- **Organizar**:
  - posição e tamanho, **Girar**, **Inverter na horizontal** e **Inverter para baixo**, **Trazer para a frente**, **Trazer para frente**, **Enviar para trás**, **Enviar para o fundo**, **Grupo** e **Desagrupar**, **Bloquear**
  - **Copiar estilo** e **Colar estilo** (o visual da forma ou do conector selecionado, aplicado a outros: o preenchimento e a sombra de uma forma vão só para formas, as pontas e o fluxo de um conector vão só para conectores, e a cor, a espessura e o tracejado da linha e o visual do texto vão para ambos)
  - com várias formas selecionadas, o alinhamento (**Alinhar bordas esquerdas**, **Alinhar centros**… **Alinhar pela base**), **Distribuir na horizontal** e **Distribuir na vertical**, e **Mesmo tamanho**.

Sem nada selecionado, o painel mostra a página: seu **Nome** e **Fundo**, **Mostrar a grade**, **Alinhar à grade e às guias**, **Desenhar tudo à mão**, o tamanho da grade, a **Fonte** de todo o texto, **Todas as formas** (um visual pronto para todas) e **Layout**.

### Organizar o layout

**Layout** (no painel de formato com nada selecionado, ou em **Organizar → Layout**) posiciona todas as formas de novo a partir do que se liga a quê, com os conectores traçados outra vez: **Fluxo para baixo** e **Fluxo para a direita** (um fluxograma, em camadas, com poucos cruzamentos), **Árvore** e **Árvore horizontal** (um organograma), **Mapa mental** (a primeira forma no meio e seus ramos ao redor), **Anéis**, **Círculo** ou **Grade**. As raias continuam sendo raias, com o fluxo correndo através delas, e um contêiner cresce em volta do que guarda. **Desfazer** devolve tudo como estava.

### Páginas, menus e teclas

As abas na parte de baixo são as páginas do diagrama: **+** adiciona uma, um clique duplo renomeia e um clique com o botão direito mostra **Renomear**, **Duplicar**, **Mover para a esquerda**, **Mover para a direita** e **Excluir**.

Os menus ao lado do título reúnem tudo: **Editar** (desfazer, recortar, copiar, colar, duplicar, excluir, **Copiar estilo**, **Colar estilo**, selecionar, **Localizar e substituir**), **Exibir** (zoom, **Ajustar à página**, a grade, os painéis), **Inserir** (texto, uma nota adesiva, um ícone, uma imagem, uma caixa de grupo, uma tabela, **De Mermaid…**, **De um arquivo draw.io…**, uma página), **Organizar** (ordem, alinhar, distribuir, agrupar, bloquear, **Conector**, **Layout**) e **Arquivo** (**Baixar como imagem…**, **Copiar como imagem**, **Atalhos de teclado**).

Um clique com o botão direito (ou a tecla de menu, ou Shift+F10; no celular, um toque longo) em uma forma ou em um conector mostra as mesmas ações para o que está selecionado: **Recortar**, **Copiar**, **Colar**, **Duplicar**, **Excluir**, **Ordem**, **Alinhar** e **Distribuir** com várias formas selecionadas, **Grupo**, **Desagrupar**, **Bloquear**, **Copiar estilo**, **Colar estilo** e, para um conector, **Conector** (**Ângulos retos**, **Reta**, **Curvo**, **Trocar as pontas**), **Adicionar uma forma ligada a ela** e **Perguntar ao agente sobre isso**.

Na própria página, o menu tem **Colar**, **Adicionar uma forma aqui**, **Selecionar tudo**, **Ajustar à página** e **Organizar**.

Aplique zoom com Ctrl+roda do mouse ou um gesto de pinça, e role a página com a roda, com um arraste mantendo Espaço pressionado, com o botão do meio ou com dois dedos. Copiar e colar funcionam entre diagramas e janelas, e colar formas do draw.io, um texto Mermaid, uma imagem ou um texto cria o que cada um for.

Teclas:

| Teclas | O que fazem |
| --- | --- |
| Ctrl+Z, Ctrl+Shift+Z | Desfazer e refazer |
| Ctrl+C, Ctrl+X, Ctrl+V, Ctrl+D | Copiar, recortar, colar e duplicar |
| Ctrl+G, Ctrl+Shift+G | Agrupar e desagrupar |
| Ctrl+], Ctrl+[ | Para frente e para trás (com Shift, para a frente de tudo e para o fundo) |
| Ctrl+Shift+L | Bloqueia |
| Ctrl+Alt+C, Ctrl+Alt+V | Copiar e colar um estilo |
| Tab, Shift+Tab | Adicionar uma forma conectada |
| Ctrl+A | Seleciona tudo |
| Ctrl+F | Localiza |
| Ctrl+0 | O tamanho real |
| Ctrl+Shift+H | Ajusta à página |
| Ctrl+S | Salva |
| Ctrl+/ | Lista todos |

As alterações ficam sem salvar até você clicar em **Salvar**; **Descartar** volta à versão guardada.

### Trazer arquivos do draw.io e do Mermaid

**Inserir → De um arquivo draw.io…** traz as páginas de um arquivo do draw.io como novas páginas (suas formas, conectores, contêineres, grupos, tabelas e estilos; os stencils do draw.io, como os ícones da AWS, entram como caixas com seus nomes, e uma nota avisa isso). **Inserir → De Mermaid…** transforma um fluxograma, mapa mental ou diagrama de classes, ER, de estados ou de sequência do Mermaid em formas e conectores que você pode alterar, já organizados. **Exportar** devolve o diagrama como um **Arquivo do draw.io (.drawio)** ([Exportar para um arquivo](#export-to-a-file)).

### Baixar

**Arquivo → Baixar como imagem…** salva a página (ou **Somente a seleção**) como **PNG** (de 1× a 4× o tamanho) ou **SVG**, com um **Fundo transparente** ou **Escuro**, se você preferir; **Copiar como imagem** a coloca na área de transferência, para colar em uma mensagem ou em um documento.

**Exportar**, no alto, salva o diagrama inteiro como uma imagem, um SVG, um PDF, um arquivo do draw.io ou uma página da web ([Exportar para um arquivo](#export-to-a-file)), e o endereço próprio do diagrama o mostra para deslocar e dar zoom.

## Painéis

Um painel reúne cartões de resposta: os gráficos, números-chave, previsões, tabelas, listas de verificação e outros cartões com que os agentes respondem, fixados a partir das respostas deles e dispostos em uma grade que você organiza. Deixe as vendas desta semana ao lado da sua sequência de leitura e do tempo, e volte a eles em vez de perguntar de novo.

![Um painel com cartões fixados: números-chave, um gráfico de vendas e uma previsão do tempo](images/library-board.webp)

### Fixar um cartão em um painel

Aponte para um cartão de resposta em uma resposta (no celular, toque nele), abra o menu **Mais** (…) no canto superior direito e escolha **Fixar em um painel**:

1. **Título dele no painel** é o título do próprio cartão: mude se quiser.
2. Em **Fixar em**, clique em um dos seus painéis (o alterado por último vem primeiro) ou em **Novo painel…**, digite o nome dele e clique em **Fixar** (ou pressione Enter).

Um aviso diz para onde o cartão foi, com **Abrir**. O painel guarda uma cópia do cartão como ele está agora: os dados, o título, e a conversa e a resposta de onde veio. Fixar funciona em qualquer lugar onde apareçam cartões de resposta: em uma conversa, nas continuações de uma execução de app, no **Histórico** de uma tarefa agendada e na galeria de cartões de resposta. Um painel comporta até 100 cartões.

### Organizar um painel

Um painel abre em uma página própria, como qualquer outra coisa guardada, com os cartões desenhados exatamente como estavam na resposta, no tema claro ou escuro que você usa. Em um computador, eles ficam em uma grade de doze colunas; em uma janela mais estreita, em duas; no celular, um embaixo do outro.

Acima de cada cartão ficam o título e uma linha como “Fixado há 2 dias · de Relatório semanal de vendas”: clique no nome da conversa para abri-la naquela resposta. Quando o cartão mostra o mesmo título como cabeçalho, a linha acima dele omite o título, para você lê-lo só uma vez.

Um cartão que se mantém atualizado mostra, no lugar, quando foi atualizado pela última vez ([Manter os cartões atualizados](#keep-cards-up-to-date)).

Aponte para um cartão (no celular, os botões aparecem sempre) para ver:

- **Tamanho**: **S** (um quarto da largura), **M** (um terço), **L** (metade) ou **Largo** (a largura toda).
- **Tela cheia**: o cartão sozinho, o mais largo que couber.
- **Mais** (…): **Atualizar agora** e **Manter atualizado…** ([Manter os cartões atualizados](#keep-cards-up-to-date)), **Renomear** (ou clique duas vezes no título), **Mover para cima** e **Mover para baixo**, **Salvar como imagem**, **Abrir a conversa** (ou a execução do app, ou a tarefa agendada, de onde veio) e **Remover** (uma nota tem **Desfazer**).

Em um computador, arraste um cartão pela alça à esquerda do título para movê-lo. Cada mudança é salva na hora, como uma nova versão: **Versões**, no alto, mostra todas e traz de volta uma anterior ([Voltar a uma versão anterior](#go-back-to-an-earlier-version)).

**Salvar o painel como imagem**, o botão de imagem no alto, salva o painel inteiro como PNG, do jeito que aparece (não quando um cartão contém um mapa, uma figura ou um player).

Um painel ainda sem cartões explica como preenchê-lo.

### Criar um painel ou pedir um a um agente

**Nova** em **Arquivos** de um projeto e depois **Painel** ([ou Novo painel na caixa de busca](/?new=board)) cria um painel vazio para fixar cartões; ou fixe um cartão em **Novo painel…**. Ou peça a um agente: “faça um painel com o uso da minha GPU, meus experimentos e o tempo”, ou “fixe isto no meu painel Loja”.

Ele cria os cartões e os coloca no painel, nos tamanhos que combinam com cada um; os cartões que ele adiciona dizem que vieram da conversa dele. Os agentes também podem mudar os cartões de um painel por você: “atualize meu painel Loja”, “deixe o cartão do tempo largo”.

Um painel é compartilhado, exportado e movido como qualquer outra coisa que você guarda: **Participação** dá às pessoas um link para ver o painel (elas veem os cartões como você e não mudam nada: [Compartilhar com pessoas](#share-with-people)); **Exportar** salva os títulos e os dados dos cartões como texto e tabelas, em **PDF**, **Markdown (.md)** ou **Página da web (.html)**; **Mais** (⋯) tem **Duplicar**, **Mover para um projeto** e **Excluir**.

Em um link compartilhado, um cartão que lê os números de uma das suas planilhas ou de arquivos de dados também os mostra: o app lê essa fonte para a pessoa, e nada mais seu. Os cartões que se mantêm atualizados mostram ali os dados mais recentes, com a data da atualização; só você pode atualizá-los.

### Manter os cartões atualizados

Um cartão guarda uma cópia do que mostrava quando você o fixou. Para que ele seja atualizado por você, um agente pode refazer a pergunta, em um horário agendado ou quando você pedir, e redesenhar o cartão com o que encontrar. (Um cartão que lê os números de uma planilha ou de um arquivo de dados não precisa disso: ele os lê toda vez que o painel abre.)

1. Abra o **Mais** (…) do cartão e escolha **Manter atualizado…**.
2. **A pergunta** é o que o agente descobre a cada vez. Para um cartão que você fixou, ela começa como o pedido de onde ele veio: mude como quiser (“Como estão as vendas desta semana, por dia?”).
3. **Com que frequência**: **Quando eu pedir** (somente com **Atualizar agora**), **A cada hora**, **Todos os dias**, **Dias úteis** ou **Toda semana**, em um horário (e, para toda semana, em um dia) no seu fuso horário.
4. **O agente pensa com**: **Rápido** (o mais barato e suficiente para a maioria dos cartões), **Padrão**, **Melhor** ou **Máximo**.
5. Antes de salvar, a caixa abaixo deles diz quanto custa, aproximadamente, uma atualização e quanto isso dá por mês, com base no que as atualizações desse cartão custaram antes ou, se não houver, no que custam as atualizações desse nível. Clique em **Salvar** ou em **Salvar e atualizar agora**.

Cada atualização executa um agente em uma conversa própria, que não aparece na sua lista, e não envia nada: tudo o que ele enviaria, publicaria ou pagaria fica retido, como em um teste que não envia nada. A resposta dele precisa ser um cartão do mesmo tipo, com dados compatíveis; então os dados do cartão são substituídos, como uma nova versão do painel, e nada mais no painel muda.

No painel, um cartão que se atualiza diz isso na linha acima dele: “Atualizado 07:00 · ≈US$ 0,04 · todos os dias às 07:00” (quando foi atualizado pela última vez, quanto custa aproximadamente uma atualização, com que frequência). Enquanto uma atualização é executada, a linha diz **Atualizando…**. **Atualizar agora**, no **Mais** (…) do cartão, executa uma na hora; **Atualizar tudo**, no alto do painel, atualiza todos os cartões que se mantêm atualizados.

**Parar de atualizar** (em **Mais** ou nas configurações do cartão) desativa a atualização; o cartão mantém o que mostra.

Quando uma atualização falha (o agente não encontrou o que o cartão precisa ou respondeu com outro tipo de cartão), o cartão mantém os últimos dados bons, e uma linha acima dele diz “Não foi possível atualizar:” e o motivo, com **Tentar de novo**. Depois de três atualizações seguidas com falha, o agendamento do cartão é pausado e avisa isso, e você recebe um aviso; um **Tentar de novo** que funcione o ativa de novo.

**Uma cópia começa pausada**: um painel feito de cartões que se atualizam (**Duplicar**, ou um painel que um agente cria a partir dos cartões de outro painel) mantém as configurações deles, mas eles não se atualizam sozinhos: uma cópia nunca começa a gastar por conta própria.

O painel avisa no alto: “As atualizações estão pausadas nesta cópia: ative-as cartão por cartão ou todas de uma vez.” **Ativar todos** primeiro lista os cartões com quanto custam por mês e depois os ativa; ou abra o **Manter atualizado…** de um cartão, onde **Salvar** ativa só aquele.

**Quanto custa e um limite**: cada painel tem um limite mensal para as atualizações dele, de US$ 5, a menos que você mude. O botão de moeda no alto do painel mostra quanto as atualizações gastaram neste mês (“US$ 1,20 de US$ 5”): clique nele para mudar o limite ou escolha **Sem limite**.

Quando o limite é atingido, as atualizações param até o fim do mês, o painel avisa no alto (com **Aumentar o limite**) e você recebe um aviso. A conversa de cada atualização também fica limitada ao que sobrou.

As atualizações aparecem em [Agentes → Agendas](/agents/schedules) com tudo o mais que roda sozinho, como as do painel ([Veja a semana](/guide/tasks#see-the-week-what-ran-and-what-runs-next)): cada execução, como foi e quanto custou. O interruptor de lá também pausa o agendamento de um cartão. No celular, os mesmos botões ficam no cartão e no alto do painel.

## Criar imagens, desenhos, gráficos e vídeos com IA

Slides, documentos e páginas criam imagens com IA exatamente onde você quer colocá-las: uma imagem, um desenho (SVG), um gráfico e, nos slides, um vídeo. Cada um tem uma caixa de diálogo (uma folha que sobe da parte de baixo no celular) que diz quanto vai custar antes de qualquer gasto e mostra o que foi criado antes de você usar. Onde encontrar:

- **Slides**: **Inserir → Imagem → Criar com IA** ou **Desenho (SVG)**, **Inserir → Gráfico**, **Inserir → Vídeo → Criar com IA**, o **Fundo** da aba **Slide** (**Criar com IA**) e, para um gráfico selecionado, **Fazer um gráfico disto** (no menu **Formatar** e no painel lateral).
  - Em uma imagem selecionada, **Alterar com IA**, **Remover o fundo** e **Apagar parte dela** ficam no menu **Formatar**, e em **Alterar com IA** no clique com o botão direito e no painel lateral.
- **Documentos**: **Inserir → Imagem → Uma imagem feita com IA**, **Um desenho (SVG)** ou **Um gráfico**, ou "/" (**Imagem feita com IA**, **Desenho (SVG)**, **Gráfico**).
  - Com o cursor em uma tabela, **Formatar → Tabela → Fazer um gráfico desta tabela** (também no menu **Tabela** da barra de ferramentas) desenha a tabela, e o gráfico vai depois dela.
  - A varinha de uma imagem selecionada (**Alterar com IA**) tem **Alterar com IA**, **Remover o fundo** e **Apagar parte dela**.
- **Páginas** (em **Editar**): **Criar com IA** ou **Um desenho (SVG)** onde você adiciona uma imagem, **Criar com IA** para a capa e, onde você adiciona um vídeo, **Criar com IA**; e, na aba **Parte** de uma imagem selecionada, a varinha (**Uma imagem feita com IA**, uma nova no lugar) e **Alterar com IA**.
- **Designs**: **Adicionar → Imagens** (**Criar com IA**, **Um desenho (SVG)**, um vídeo **Criar com IA**), **Adicionar → Fundo** (**Criar com IA**) e, em uma imagem selecionada, **Substituir**, **Alterar com IA**, **Remover o fundo** e **Apagar parte dela** ([Designs: pôsteres, folhetos e posts para redes sociais](#designs-posters-flyers-and-social-posts)).

**Uma imagem** (**Criar uma imagem com IA**): descreva-a (ou comece por um exemplo) e escolha:

- **Para**: **Imagem**, **Foto**, **Ilustração**, **Fundo**, **Ícone**, **Diagrama**, **Textura** ou **Logo**: cada um é pedido conforme o uso exige (um fundo calmo e vazio nas bordas, um ícone com uma coisa simples no meio, uma textura que se repete).
- **Aparência**: **Qualquer aparência**, **Fotografia**, **Aquarela**, **Chapado**, **Render 3D**, **Desenho de linhas**, **Esboço a lápis** ou **Pintura a óleo**.
- **Forma**: **Quadrado (1:1)**, **Paisagem**, **Largo**, **Retrato** ou **Vertical**, ou a forma do lugar onde ela vai.
- **Qualidade**: **Automático** (Rápido ou Melhor, conforme o que você pedir), **Rápido** (mais barato e veloz: ícones, fundos, texturas) ou **Melhor** (cenas, fotos, palavras em uma imagem, diagramas), os dois modelos de [Configurações → Imagens, vídeo e áudio](/settings?s=images&find=For%20most%20pictures%20%28Best%29).
- **Quantas** (de 1 a 4), **Fundo transparente** para um ícone ou um logo, nos slides **Nestas cores** (as cores do tema da apresentação) e, em um documento, **Seguindo a imagem escolhida**, para criar uma depois dela.

A linha abaixo deles informa o modelo e quanto vai custar (“Cerca de US$ 0,04 com …”), e o botão também. Depois as imagens aparecem (clique em uma para escolhê-la), com “Feita com” o modelo e quanto custou: **Alterar as palavras**, **Criar de novo** ou **Usar esta**.

**Uma alteração em uma imagem** (**Alterar uma imagem**) tem três abas:

- **Alterar com IA**: diga o que mudar (“deixe o céu como um pôr do sol”, “tire a xícara”), em toda a imagem, ou com **Só onde eu pintar** apenas onde você pintar. O modelo Melhor faz isso, com o preço no botão.
- **Remover o fundo**: neste computador, sem custo, depois que as [ferramentas de imagem](#the-picture-tools-on-this-computer) estiverem configuradas (**Remover o fundo (grátis)**; na primeira vez, ele baixa o modelo). Sem elas, aparece o cartão que as configura, ou **Usar o OpenRouter**, com o preço.
- **Apagar parte dela**: pinte sobre o que deve sair (**Pincel**, **Desfazer o último traço**, **Limpar a pintura**) e depois **Apagar (grátis)** neste computador, ou pelo OpenRouter, como acima.

Depois, um controle deslizante mostra **Antes** e **Depois** (arraste-o ou use ← e →), com a indicação de como foi feito. **Manter** coloca o resultado; **Tentar de novo**; **Alterar com IA** continua a partir dele; e, após um resultado feito neste computador, **Fazer com IA** pede ao modelo de imagem que refaça (com preço).

**Um desenho** (**Um desenho (SVG)**): formas em vez de pixels, nítido em qualquer tamanho e leve.

Descreva-o e escolha **O que é** (**Ícone**, **Ilustração**, **Diagrama**, **Padrão**, **Logo** ou **Forma**), sua **Forma**, suas **Cores** (nos slides, as da própria apresentação; clique em uma para mudá-la, + adiciona uma, até 6) e **Rápido** ou **Melhor**: no modo Rápido, o [modelo auxiliar](/settings?s=models&find=Helper%20model) o escreve (em Automático, o Claude quando você está conectado ao Claude Code), sem modelo de imagem para pagar, em até um minuto;

- no modo Melhor, um modelo vetorial (o da Recraft) o desenha pelo OpenRouter, com preço. **Desenhar**, depois **Sortear de novo** ou **Usar**.

**Um gráfico** (**Um gráfico**): um gráfico desenhado por código, para o que o gráfico de um slide não consegue desenhar (um gráfico de dispersão, um histograma, barras de erro, uma função). Diga o que representar (“vendas mensais em barras, 2025 contra 2026”). Os dados vêm do lugar onde ele vai (a tabela de um documento, o gráfico de um slide: **Mostrar os dados** os exibe), de **Um arquivo** (CSV, TSV, JSON ou texto, até 200 KB) ou coladas.

Nos slides, **Também uma versão animada, para a apresentação** adiciona um gráfico que responde ao ponteiro, como código personalizado com a imagem como pôster ([Partes interativas](#interactive-parts)). O modelo auxiliar escreve o Python dele, que roda neste computador: sem preço e sem chave, mas exige Python com matplotlib, que as ferramentas de imagem trazem.

**Criar o gráfico**; depois diga uma mudança (**Alterar**), ou abra **O código (Python)**, mude o código e use **Executar de novo** (Ctrl+Enter); **Usar**.

**Um vídeo** (**Um vídeo**, nos slides): diga o que acontece nele e como a câmera se move, o **Comprimento**, a **Forma**, **Com som** (onde o modelo cria som) e **Começar pela imagem escolhida** (onde o modelo permite). A linha informa quanto pode custar (“Cerca de US$ 0,40 a US$ 0,80 por 5 segundos com …. Vídeos custam muito mais que imagens.”), e o botão também.

Leva alguns minutos: **Fechar: ele continua** permite que você siga com a apresentação, e um aviso, “O vídeo está pronto”, com **Inserir**, o coloca quando terminar. Depois, **Criar outro** ou **Usar**. O modelo de vídeo é o de [Configurações → Imagens, vídeo e áudio](/settings?s=images&find=Video%20model).

**Sem uma chave do OpenRouter**, uma caixa de diálogo a pede ali mesmo: “Isto usa um modelo pelo OpenRouter, que precisa da sua chave do OpenRouter”, com um campo, **Salvar a chave** (ela vai para [Configurações → Modelos](/settings?s=models&find=OpenRouter)) e **Pular** (nada é criado nem gasto) e, quando cabe, um caminho sem chave: **Desenhar em vez disso (SVG)** para uma imagem, **Desenhar no modo Rápido** para um desenho.

Gráficos não precisam de chave, nem remover um fundo e apagar, depois que as ferramentas de imagem estão configuradas.

Slides e documentos guardam as imagens como foram criadas (até 12 MB cada); uma página as guarda dentro de si, reduzidas (no máximo 1.600 pixels no lado mais longo e cerca de 450 KB). Os vídeos vão para slides, páginas e designs, guardados pelo app. Para cortar uma imagem, mudar suas cores ou pôr palavras sobre ela por conta própria, veja [Editar imagens e vídeos](#edit-pictures-and-videos).

## As ferramentas de imagem neste computador

Tirar o fundo de uma imagem, apagar parte dela e ampliá-la podem rodar no computador em que o app roda, em vez de passar por um modelo de imagem: de graça, com privacidade (suas imagens ficam neste computador) e com exatidão (um recorte mantém os pixels do próprio assunto).

Configure-as uma vez com **Configurar** em **[Configurações → Recursos → Imagens, vídeo e áudio → Ferramentas de imagem neste computador](/settings?s=images&find=Picture%20tools%20on%20this%20computer)**, ou pelo cartão que uma ferramenta mostra onde elas ajudariam (**Configurar (cerca de 145 MB, uma vez)**, ou cerca de 2,1 GB em um computador com placa de vídeo NVIDIA).

- **O que elas baixam**: um Python próprio e privado, na pasta de dados do app, com ONNX Runtime, NumPy, Pillow, Matplotlib, pandas e ffmpeg (cerca de 145 MB, uma vez) e, depois, o modelo de cada ferramenta na primeira vez que ela é usada: o removedor de fundo (BiRefNet-lite, 192 MB), o apagador (LaMa, 208 MB) e o ampliador (Real-ESRGAN, 5 MB).
  - Com as três, ocupam cerca de 1,3 GB de disco.
  - Em um computador com placa de vídeo NVIDIA, o ONNX Runtime vem na versão para essa placa, com as bibliotecas CUDA e cuDNN da NVIDIA (cerca de 2,1 GB, uma vez, e cerca de 4 GB de disco no total); onde essa versão não se instala, a comum é usada.
  - Enquanto são configuradas ou baixam, a linha abaixo delas diz o que estão fazendo (“Baixando o removedor de fundo (192 MB, uma vez): 40%”); depois diz que estão prontas, quais modelos foram baixados, quais estão na memória e onde rodam.
- **Onde elas rodam**: na placa de vídeo, quando este computador tem uma que elas possam usar: uma placa NVIDIA (por CUDA) ou a de um Mac com Apple silicon (por Core ML); caso contrário, no processador, de alguns segundos a meio minuto por imagem.
  - A linha abaixo delas diz qual (**Onde rodam: a GPU NVIDIA (CUDA).**). Um modelo que a placa de vídeo não consegue executar (por erro ou falta de espaço nela) é executado de novo no processador na hora e fica lá até o app ser reiniciado ou você configurá-las de novo;
  - a linha avisa (**O removedor de fundo roda na CPU por enquanto: a GPU falhou com ele.**), com o motivo logo abaixo.
- **Memória**: cada modelo só é carregado quando sua ferramenta é usada e sai da memória após cerca de três minutos parado, e o programa que os executa para pouco depois.
  - Enquanto trabalha em uma imagem, o removedor de fundo precisa de até cerca de 2 GB de memória, o apagador cerca de 1 GB e o ampliador algumas centenas de MB (ele trabalha na imagem um quadrado por vez) e cerca de 10 MB para cada milhão de pixels do que cria;
  - quando essa quantidade não está livre, a ferramenta diz de quanto precisa e oferece o OpenRouter. Elas pedem essa quantidade onde quer que rodem, já que um modelo que a placa de vídeo não consegue executar segue na hora no processador (e a placa de vídeo de um Mac divide a memória com o sistema).
  - No processador, ampliar uma imagem grande leva até um ou dois minutos.
- **Quando elas não dão conta**: um recorte que fica ruim é refeito por um modelo de imagem, e uma área a apagar que é grande (mais de cerca de um oitavo da imagem, ou que atravessa mais de dois quintos dela) ou que está entre coisas detalhadas, como palavras, vai para um modelo de imagem, que redesenha a imagem ao redor dela.
  - Um resultado diz de que modo foi feito e, abaixo de um feito neste computador, **Fazer com IA** pede ao modelo de imagem (com o preço mostrado antes).
- **Ampliar uma imagem**: duas ou quatro vezes maior em cada lado, com o detalhe desenhado com nitidez em vez de borrado (**IA → Ampliar** no editor de imagens e upscale_image dos agentes), até 8.192 pixels por lado e 40 milhões no total. Exige as ferramentas de imagem: não há caminho pelo OpenRouter.
- **Ler texto em imagens**: as [ferramentas de imagem](/guide/web#image-tools) do Navegador também leem as palavras de uma imagem com estas ferramentas.
  - Na primeira vez, elas adicionam OpenCV e pyclipper ao mesmo Python (cerca de 64 MB) e baixam o leitor de texto PP-OCR da PaddlePaddle (cerca de 31 MB; outros alfabetos, de 8 a 14 MB cada).
  - Ler uma imagem exige algumas centenas de MB de memória, até cerca de 1 GB para uma muito grande, e roda no processador.
- **Gráficos e vídeos**: os gráficos rodam no mesmo Python ([Criar imagens, desenhos, gráficos e vídeos com IA](#make-pictures-drawings-plots-and-videos-with-ai)), e o editor de vídeo usa o ffmpeg delas em um computador sem um próprio ([Editar imagens e vídeos](#edit-pictures-and-videos)).
- **Remover**, depois que elas estão configuradas, tira o Python e os modelos delas deste computador, após perguntar (“Remover as ferramentas de imagem?”); fundos e apagamentos passam então pelo OpenRouter, com preço, e as imagens deixam de ser ampliadas aqui. Você pode configurá-las de novo.

Elas precisam de Python 3.10 ou mais recente neste computador, ou do uv; sem nenhum dos dois, a seção diz por que não podem ser configuradas. Os agentes também as usam ([Recortar, apagar e editar](/guide/documents-voice#cut-out-erase-and-edit)); um agente a quem você pede para configurá-las pergunta antes, todas as vezes.

## Editar imagens e vídeos

Imagens, vídeos e sons abrem em editores próprios, dentro do app: trabalhe em uma imagem em camadas, como no Photoshop (selecionar, pintar e retocar, ajustar, cortar e redimensionar, colocar texto e formas), ou tire o fundo, apague elementos, mude-o ou aumente a imagem com IA.

Edite um vídeo como no DaVinci Resolve ou no Premiere (clipes e imagens em uma linha do tempo, com transições, sobreposições e telas verdes, texto e legendas, cor, som e exportação pela placa de vídeo); corte, limpe, mixe e grave som. Eles abrem a partir de:

- **Uma imagem exibida em tamanho grande** (em uma conversa, uma resposta ou o resultado de um app): **Editar** no topo dela. O que você salva é mantido como uma nova imagem.
- **Uma imagem, um vídeo ou um som guardado**: **Editar** no topo da página dele, seja a página de uma imagem, de um vídeo ou de um som, e **Editar o som** em **Mais** (⋯) de um vídeo.
  - **Salvar** coloca a versão editada no lugar da original (o título, a descrição, o projeto, a pasta e os comentários continuam; a versão anterior é mantida, veja [Voltar a uma versão anterior](#go-back-to-an-earlier-version)); **Salvar uma cópia** guarda uma nova ao lado, "… (editada)".
- **Arquivos**: **Editar** no topo de uma imagem, um vídeo ou um som aberto, ou **Editar a imagem**, **Editar o vídeo**, **Editar o som** (ou **Editar o som** de um vídeo) em **Mais** (⋯) de um arquivo.
  - **Salvar** grava por cima do arquivo, e a versão antiga vai para a Lixeira; **Salvar uma cópia** coloca "nome (editado)" ao lado dele.
  - Uma imagem que não seja PNG, JPEG ou WebP, ou que seja salva como outro tipo de arquivo, é salva como cópia; o mesmo vale para um som que não seja MP3, WAV, M4A, OGG ou FLAC e para o som de um vídeo.
- **Slides**: **Editar imagem**, e **Editar vídeo** para um vídeo do seu dispositivo, no menu **Formatar**, com o botão direito e no painel lateral. **Um documento**: **Editar imagem** na barra de uma imagem selecionada.
  - **Uma página** (em **Editar**): **Editar imagem** na barra de uma imagem selecionada e na aba **Parte** dela, e **Editar vídeo** para um vídeo do seu dispositivo, dos seus vídeos salvos ou feito com IA.
  - **Um design**: **Editar imagem** e **Editar vídeo** na barra sobre o que está selecionado e no inspetor. Ali, **Salvar** coloca a versão de volta no lugar, como um único passo que Desfazer desfaz, e **Salvar uma cópia** a guarda como uma nova imagem.
- **Um vídeo que um agente fez ou editou**: **Editar** sobre ele. O que você salva é mantido.
- **Um som que um agente fez ou editou**: **Editar** ao lado do nome, no player dele. O que você salva é mantido.

No editor de imagens, a seta ao lado de **Salvar**, **Como é salvo**, diz para onde cada uma vai; no editor de vídeo, é a área **Exportar** que faz isso.

### Editores em abas

Um editor abre em uma aba própria: uma faixa no topo mostra primeiro a página de onde você veio (a apresentação, o documento, a sessão, os Arquivos de um projeto…), depois uma aba para cada editor, “Imagem · nome”, “Vídeo · nome” ou “Som · nome”.

Clique em uma para ir até ela: a página mantém o lugar e as alterações, e **Editar** na mesma imagem de novo volta para a aba dela. Um ponto no lugar do × de uma aba indica alterações não salvas; ao fechá-la, o app pergunta “Fechar “…” sem salvar?” (**Fechar sem salvar** ou **Cancelar**), e sair do app também avisa você.

No celular, um editor ocupa a tela toda, com uma seta de volta para a página e, com dois editores ou mais, **Editores abertos** para alternar entre eles.

### O editor de imagens

Ele é organizado como o Photoshop. No alto ficam os menus (**Arquivo**, **Editar**, **Imagem**, **Camada**, **Selecionar**, **Filtrar**, **Exibir** e **IA**, cada ação com seus atalhos ao lado; **Pesquisar nos menus**, Alt+/, encontra qualquer uma delas), depois **Desfazer**, **Refazer**, **Segure para comparar com o original**, **Salvar uma cópia** e **Salvar**. Abaixo deles ficam as opções da ferramenta em uso; à esquerda, as ferramentas, com as cores na parte de baixo.

![O editor de imagens: menus e opções no alto, ferramentas à esquerda, a imagem no meio, e ajustes e camadas à direita](images/library-image-editor.webp)

À direita ficam os painéis (**Histograma** e **Cor**; **Ajustes**, **Propriedades** e **IA**; **Camadas** e **Histórico**: recolha um grupo pela seta, arraste a linha entre dois grupos ou a borda dos painéis para aumentá-los); na parte de baixo ficam o zoom, o tamanho da imagem, a posição do ponteiro e a cor sob ele, e como a imagem será salva.

Clique no zoom na parte de baixo para escolher **Ajustar à tela**, 25%, 50%, 100%, 200%, 400% ou um tamanho que você digitar. Ctrl com a roda do mouse (ou um gesto de pinça) dá zoom, a roda move a imagem, e arrastar com a barra de espaço pressionada também; Ctrl+0 ajusta a imagem à tela e Ctrl+1 mostra o tamanho real.

No celular, o editor ocupa a tela toda: os menus ficam sob um botão, e as ferramentas ficam na parte de baixo, ao lado das cores e de **Painéis**, que abre os painéis em uma folha.

**As ferramentas**, cada uma com sua tecla (uma pequena marca no canto de uma ferramenta indica que há outras atrás dela: clique nela com o botão direito ou mantenha-a pressionada):

- **Mover** (V): arraste a camada escolhida; um clique em um texto ou em uma forma a seleciona, e com **Seleção automática**, qualquer camada sob o ponteiro; as teclas de seta movem a camada um pixel (com Shift, dez).
  - Ao arrastar, ela **se ajusta** às bordas e ao meio da tela, às guias e às outras camadas, indicados por linhas rosa finas e pelos espaços em pequenas pílulas rosa.
    - Shift mantém o movimento em linha reta; Ctrl, ou ⌥ no Mac, arrasta uma cópia da camada; Alt, ou ⌘ no Mac, move sem ajuste.
    - **Exibir → Ajuste** desativa o ajuste, e a escolha é lembrada neste dispositivo.
  - **Camada → Alinhar à tela**, os botões ao lado de **Alinhar** nas opções e o menu de clique com o botão direito da camada a colocam à **Esquerda**, no **Centro**, à **Certo**, no **Topo**, no **Meio** ou **Embaixo** da tela.
  - **Transformação livre** (Ctrl+T, ou **Editar → Transformação livre**) coloca alças em volta da camada: arraste por dentro para movê-la, um canto para redimensioná-la (mantendo a proporção; com Shift, livremente), um lado para esticá-la, fora de um canto para girá-la (com Shift, de 15° em 15°); Enter aplica, Esc cancela.
  - Em um navegador, Ctrl+T pode abrir uma nova aba: use o menu nesse caso.
- **Seleção retangular** e **Seleção elíptica** (M), **Laço** e **Laço poligonal** (L: clique em cada canto e depois no primeiro de novo, ou dê um clique duplo, ou pressione Enter) e **Varinha mágica** (W):
  - Um clique com a varinha seleciona uma cor e o que está perto dela, conforme a **Tolerância**, só o que está **Contíguo** a ela ou em qualquer lugar, na camada escolhida ou em **Todas as camadas**. **Selecionar o assunto** fica ao lado.
  - Shift adiciona à seleção, Alt subtrai, e os dois juntos mantêm só a interseção (ou escolha **Nova**, **Adicionar**, **Subtrair** ou **X**); **Suavizar** amacia a borda de uma nova seleção. O que está selecionado aparece com suas formigas marchando.
  - Arraste dentro de uma seleção para movê-la (Shift mantém o movimento reto; ela se ajusta como uma camada); **Selecionar → Transformar seleção** coloca as alças de uma transformação livre em volta do contorno para redimensionar, mover e girar.
- **Cortar** (C): arraste a caixa, seus lados ou seus cantos, escolha sua **Forma** (**Qualquer formato**, **Original**, **Quadrado (1:1)**, 4:3, 3:2, 16:9, 9:16 ou 4:5), **Endireitar** a imagem (até 45° para cada lado), ou gire e espelhe; depois **Aplicar o corte** (Enter) ou **Cancelar** (Esc).
- **Conta-gotas** (I): um clique pega a cor sob ele como cor de frente (Alt+clique: a cor de fundo).
- **Pincel de correção pontual** (J): pinte sobre uma mancha, uma imperfeição ou algo pequeno a remover, e o espaço é preenchido com o que está em volta; uma área maior vai para a borracha neste computador quando as [ferramentas de imagem](#the-picture-tools-on-this-computer) estão configuradas.
- **Pincel** (B), **Carimbo de clone** (S: Alt+clique de onde copiar, depois pinte onde deve ficar) e **Borracha** (E), com seu **Tamanho** ([ e ] o diminuem e aumentam), **Dureza** ({ e } o deixam mais macio e mais duro), **Opacidade** (as teclas numéricas a definem: 1 é 10%, 0 é 100%) e **Fluxo**.
  - Shift+clique desenha uma linha reta a partir de onde o último traço terminou; Alt+clique com o pincel pega a cor sob ele; e uma caneta pressionada de leve pinta menor e mais fraco (**Pressão da caneta**, ativada por padrão).
- **Degradê** e **Balde de tinta** (G): arraste um degradê **Linear** ou **Radial**, da cor de frente para a cor de fundo ou **Para transparente**; um clique do balde preenche uma área de uma só cor com a cor de frente (conforme sua **Tolerância**).
- **Superexposição** e **Subexposição** (O): pinte sobre uma parte para clareá-la ou escurecê-la, conforme sua **Exposição**.
- **Texto** (T): clique e digite, com uma **Fonte**, um **Tamanho**, **Negrito**, **Itálico**, linhas alinhadas à esquerda, ao meio ou à direita, uma cor e com o que fica **Atrás** das palavras (**Nada**, **Escuro** ou **Claro**); um clique duplo em um texto permite reescrevê-lo.
  - A lista de **Fonte** é organizada por tipo (**Sem serifa**, **Com serifa**, **Display**, **Script**, **Monoespaçada**), cada fonte escrita nela mesma: as que vêm com o app e as do Google, carregadas conforme você as vê, e em **Este computador** suas próprias fontes, onde o navegador permitir (ele pergunta antes).
  - **Propriedades** tem tudo isso para o texto escolhido, e também **Altura da linha**, um **Contorno** e uma **Sombra** (sua cor, largura ou suavidade, e a distância em que cai). Um agente pode pedir o mesmo ao editar uma imagem.
- **Formas** (U): **Retângulo**, **Oval**, **Linha reta**, **Seta**, **Linha à mão livre**, **Marca-texto** e **Emoji**, na cor de frente, com sua **Espessura** (um retângulo ou oval **Preenchido** com a cor de fundo); e **Desfocar uma área** e **Pixelizar uma área**, para esconder um rosto, uma placa ou um nome.
- **Mão** (H) e **Zoom** (Z: um clique aproxima, Alt+clique afasta).

As cores de frente e de fundo ficam na parte de baixo da barra de ícones: clique em qualquer uma para escolher uma cor (um quadrado de tons, uma faixa de matizes, seu código e o conta-gotas da tela onde o navegador tiver um); X as troca, D as volta a preto e branco.

**Camadas** (o painel **Camadas**): a imagem abre como a camada **Fundo**. Sobre ela entram camadas de pixels (**Camada → Nova camada**, Ctrl+Shift+N; uma imagem de **Arquivo → Abrir uma imagem como camada…**, das suas imagens guardadas, da área de transferência, ou solta sobre o editor; pinte), textos e formas (cada um uma camada própria, que você pode mover e alterar em **Propriedades** até salvar) e camadas de ajuste.

Cada camada tem seu olho (mostrar ou ocultar), sua imagem e seu nome (clique duas vezes para renomear), um cadeado, um **Modo de mesclagem** (**Normal**, **Escurecer**, **Multiplicar**, **Subexposição de cor**, **Clarear**, **Tela**, **Superexposição de cor**, **Sobreposição**, **Luz suave**, **Luz forte**, **Diferença**, **Exclusão**, **Matiz**, **Saturação**, **Cor** ou **Luminosidade**) e uma **Opacidade**; arraste-a para cima ou para baixo para mudar a ordem.

**Duplicar camada** (Ctrl+J; com uma seleção, **Camada via cópia**), **Camada via recorte** (Ctrl+Shift+J), **Mesclar para baixo** (Ctrl+E), **Mesclar visíveis** (Ctrl+Shift+E), **Mesclar tudo**, **Excluir camada** e **Organizar** (Ctrl+] e Ctrl+[ movem uma camada para cima e para baixo) estão no menu **Camada**, e as mais usadas na parte de baixo do painel.

Clique com o botão direito em uma camada (ou mantenha um dedo sobre ela, ou toque em **Mais para esta camada** na parte de baixo do painel) para ver seu menu: **Duplicar camada**, **Mesclar para baixo**, **Renomear…**, **Bloquear a camada**, **Ocultar a camada**, uma lista de **Modo de mesclagem**, **Selecionar os pixels da camada**, **Alinhar à tela** e **Excluir camada**. Uma camada oculta não é mesclada: mostre as duas camadas primeiro.

**Clique com o botão direito na imagem** para ver um menu do que você pode fazer ali: **Recortar** e **Copiar**, **Colar** (no ponteiro) e **Colar no mesmo lugar**, **Selecionar tudo**, **Desfazer seleção**, **Inverter seleção**, **Transformação livre**, **Cortar na seleção** (quando algo está selecionado), **Ajustar à tela** e, para a camada escolhida, **Duplicar camada**, **Mesclar para baixo** e uma lista **Esta camada**.

Um clique com o botão direito que não se move o abre; arrastar com o botão direito, arrastar com a barra de espaço pressionada ou com o botão do meio ainda move a imagem. Em uma tela de toque, mantenha um dedo parado sobre a imagem (com a ferramenta Mover, Mão ou de seleção); pelo teclado, a tecla de menu ou Shift+F10.

**As seleções** limitam o que você faz: a pintura, a borracha, o balde e o degradê ficam dentro delas;

- **Editar → Limpar** (Delete) deixa o que está selecionado transparente, **Preencher** o preenche e **Contornar a seleção…** desenha em volta.
- **Recortar**, **Copiar** e **Copiar o que aparece** (Ctrl+X, Ctrl+C, Ctrl+Shift+C) e **Colar** (Ctrl+V: uma nova camada, de onde foi copiado, também quando Copiar a colocou na área de transferência; uma imagem copiada de outro lugar entra no meio) e **Colar no mesmo lugar** (Ctrl+Shift+V).
- **Imagem → Cortar na seleção**.
- Um ajuste feito com uma seleção altera só essa parte.
- **Apagar** e **Alterar com IA**, das ferramentas de IA, usam a seleção em vez de pintura. O menu **Selecionar** tem **Todos** (Ctrl+A), **Desfazer seleção** (Ctrl+D), **Selecionar de novo**, **Inverter** (Ctrl+Shift+I), **Assunto** (aquilo de que a imagem trata, encontrado por IA), **Os pixels da camada**, **Suavizar bordas…**, **Expandir…** e **Reduzir…**.

**Ajustes** (o painel **Ajustes** e **Imagem → Ajustes**): mover qualquer coisa ali cria uma camada de ajuste sobre a camada escolhida, que altera tudo o que está abaixo dela (com **Só a camada abaixo**, apenas essa camada), dentro da seleção que havia quando foi criada; oculte-a, reduza sua **Opacidade** ou altere-a quando quiser.

Suas partes:

- **Luz e sombra** (**Exposição**, **Brilho**, **Contraste**, **Destaques**, **Sombras**), **Cor** (**Saturação**, **Vibração**, **Calor**, **Matiz**)
- **Curvas** (para RGB ou cada canal, sobre o histograma da imagem: arraste um ponto; um clique na linha adiciona um, um clique duplo o remove)
- **Níveis** (o preto, o cinza e o branco sob o histograma, o **Mais escuro** e o **Mais claro** da saída, e **Automático**)
- **Matiz, saturação e luminosidade** (de **Todos** ou de uma cor: vermelhos, laranjas, amarelos, verdes, verde-águas, azuis, roxos ou magentas)
- **Equilíbrio de cores** (**Sombras**, **Tons médios** e **Destaques**, cada um com **Ciano – Vermelho**, **Magenta – Verde** e **Amarelo – Azul**, com **Manter a luminosidade**)
- **Detalhe** (**Nitidez local**, **Remover névoa**, **Nitidez**, **Redução de ruído**, **Desfoque**), **Efeitos** (**Vinheta**, **Granulação**, **Inverter**, **Posterizar**, **Limiar**) e **Estilos** (cada filtro mostrado na sua imagem, e sua **Intensidade**).

**Melhorar automaticamente** (Ctrl+Shift+B) faz tudo em um clique, e **Restaurar todos** os desfaz. O menu **Filtrar** abre as mesmas partes, e **Imagem → Ajustes** tem **Preto e branco** e **Inverter**, e **Posterizar…** e **Limiar…**, que abrem **Efeitos** nessa configuração.

O painel **Histograma** mostra as cores da imagem conforme elas mudam; **Propriedades** mostra o que é a camada escolhida (sua posição e tamanho; a cor, a linha, o texto ou o emoji de uma marca; o quanto uma área está oculta; a máscara de um ajuste); **Histórico** lista cada passo pelo nome, e um clique volta até ele.

**Uma nova imagem**: **Arquivo → Novo…** no editor de imagens (Ctrl+Alt+N), ou **Nova → Imagem** nos **Arquivos** de um projeto ([ou Nova imagem na caixa de busca](/?new=picture)), cria uma imagem em branco em uma aba própria.

Escolha **Post quadrado** (1080 × 1080), **Story do Instagram** (1080 × 1920), **HD** (1920 × 1080), **A4 a 300 dpi** (2480 × 3508) ou **Tamanho personalizado** com qualquer largura e altura, e um fundo (**Branco**, **Transparente** ou uma **Cor**); **Salvar** a guarda, no projeto em que você a criou.

**A imagem**: **Imagem → Tamanho da imagem…** a deixa maior ou menor (em pixels ou por cento, mantendo a proporção ou não); **Tamanho da tela…** adiciona espaço em volta dela, ou o remove, nos lados que você escolher (transparente ou de uma cor); **Girar para a esquerda**, **Girar para a direita**, **Espelhar** e **De cabeça para baixo** giram todas as camadas.

Em **Exibir**: **Réguas** (Ctrl+R: arraste uma guia delas, e de volta para elas para removê-la), **Grade**, **Guias** e **Ajuste** (uma guia que você arrasta se alinha às bordas e ao meio da tela e às bordas das camadas também; com Alt pressionado, não se alinha).

**IA** (o painel **IA** e o menu **IA**): **Remover o fundo** e **Apagar** funcionam na camada de pixels escolhida;

- **Alterar com IA** altera o que aparece como você disser, em toda parte, dentro da seleção ou onde você pintar, e coloca o resultado em uma nova camada.
- **Expandir a imagem** (para 16:9, 4:3, **Quadrado (1:1)**, 4:5, 9:16 ou **Em volta toda**) aumenta a tela e desenha a parte nova sob as suas camadas.
- **Ampliar** deixa a imagem inteira duas ou quatro vezes maior, com os detalhes desenhados com nitidez.
- **Selecionar o assunto** seleciona aquilo de que a imagem trata.

Remover o fundo, apagar, ampliar e selecionar o assunto são grátis neste computador depois que as [ferramentas de imagem](#the-picture-tools-on-this-computer) são configuradas (**Remover o fundo (grátis)**, **Apagar (grátis)**, **Ampliar 2× (grátis)**, **Selecionar o assunto (grátis)**); sem elas, um cartão oferece configurá-las, ou **Usar o OpenRouter**, com preço (ampliar não tem outro jeito).

Alterar e expandir vão para o modelo de imagem Melhor por meio do OpenRouter, com o preço no botão. Cada resultado diz como foi feito (“Done on this computer, for nothing” ou “Made with”, o modelo e quanto custou), e Desfazer o desfaz; depois de um resultado grátis, **Fazer com IA** pede ao modelo de imagem que o faça.

Sem uma chave do OpenRouter, o editor pede uma ali mesmo, como fazem as caixas de diálogo ([Crie imagens, desenhos, gráficos e vídeos com IA](#make-pictures-drawings-plots-and-videos-with-ai)).

**Como é salvo** (a seta ao lado de **Salvar**, ou o fim da barra de status): **Tamanho, em pixels** (**Tamanho total**, 75%, 50%, 25% ou qualquer tamanho, até 8.192 de cada lado), **Tipo de arquivo** (**PNG** mantém cada pixel e as partes transparentes; **JPEG** serve para fotos e gera arquivos pequenos, com as partes transparentes em branco; **WebP** gera arquivos pequenos e mantém as partes transparentes) e **Qualidade** para JPEG e WebP.

As camadas são reunidas em uma só imagem ao salvar; o editor as mantém até você fechá-lo. **Arquivo → Exportar como** baixa a imagem para este dispositivo como arquivo PNG, JPEG ou WebP. Ctrl+S salva; Ctrl+Z e Ctrl+Shift+Z desfazem e refazem (até 60 passos, menos com uma imagem muito grande); **Editar → Atalhos de teclado** (Ctrl+/) lista todas as teclas.

Uma imagem maior que 8.192 pixels de cada lado ou 40 milhões no total (16 milhões em uma tela de toque) é editada em tamanho menor, e o editor avisa.

### O editor de vídeo

O editor de vídeo é organizado como o DaVinci Resolve ou o Premiere: uma barra de menus (**Arquivo**, **Editar**, **Clipe**, **Linha do tempo**, **Exibir**, **Ajuda**, cada comando com suas teclas, e **Pesquisar nos menus**), os espaços de trabalho **Editar**, **Cor**, **Áudio** e **Exportar** (Alt+1 a Alt+4), depois **Desfazer**, **Refazer**, **Salvar uma cópia** e **Salvar**; uma linha de status na parte de baixo mostra o tamanho do vídeo, os quadros por segundo, a duração e os clipes.

![O editor de vídeo: a mídia à esquerda, o player no meio, o inspetor à direita e a linha do tempo com suas faixas embaixo](images/library-video-editor.webp)

Arraste as linhas entre os painéis para ajustar o tamanho deles: o editor guarda esses tamanhos para a próxima vez. Tudo aparece como será feito: a cor exatamente, o restante o mais próximo que um navegador consegue.

**Editar** tem quatro painéis:

- **Mídia** (canto superior esquerdo): os vídeos, imagens e sons desta edição, cada um com sua duração. **Adicionar** traz mais itens **Deste dispositivo…**, **Do que você guardou…** ou **De Arquivos…**; **Gravar** grava uma narração com o microfone (ela vai para a faixa A3, na posição do cursor).
  - Arraste um item para uma faixa da linha do tempo, ou clique duas vezes nele para colocá-lo no fim dos clipes (um som: embaixo do vídeo, como música).
  - Arquivos da sua área de trabalho podem ser soltos no painel (são adicionados a ele) ou em uma faixa da linha do tempo (são adicionados e colocados onde você soltou: um vídeo ou imagem em V1 entre os clipes, em V2 ou V3 como sobreposição, um som em A2 ou A3);
  - um arquivo de legendas (.srt ou .vtt) solto ali vira legendas.
- **O visualizador**: o vídeo na posição do cursor.
  - Embaixo dele: reproduzir e pausar (Space), um quadro para trás ou para frente (← e →, com Shift um segundo), o início e o fim (Home, End), o timecode, **Marcar Entrada** e **Marcar Saída** (I e O), **Áreas seguras**, **Grade de terços** e **Ajustar** ou **100%**.
  - J, K e L reproduzem para trás, param e reproduzem para frente, mais rápido a cada toque. Palavras selecionadas ou uma sobreposição podem ser arrastadas nele e redimensionadas pela alça redonda no canto (em torno do centro).
  - Enquanto você arrasta, linhas rosa mostram onde uma borda ou o meio se alinha com os do quadro, da área segura ou de outra parte (a parte se encaixa ali), a distância até as partes vizinhas, e uma etiqueta informa o tamanho enquanto você redimensiona;
  - segure **Shift** para manter um movimento reto, **Alt** (⌘ no Mac) para não encaixar em nada e **Ctrl** (⌥ no Mac) para arrastar uma cópia.
- **Inspetor** (à direita): o que pode ser ajustado no que você selecionou, em seções que se recolhem (descritas abaixo); sem nada selecionado, o vídeo inteiro: sua **Forma** (**Do primeiro clipe**, 16:9, 9:16, 1:1 ou 4:5), seus esmaecimentos de e para o preto, **Adicionar texto na posição do cursor** e **Criar legendas a partir da fala**.
- **A linha do tempo**, na parte de baixo: uma régua de timecode (Entrada e Saída sombreadas, marcadores sinalizados; arraste ao longo dela para mover o cursor de reprodução), depois as faixas: **T1** textos e legendas, **V3** e **V2** sobreposições (V3 aparece sobre V2), **V1** os clipes um após o outro, **A1** o som próprio deles com sua forma, **A2** música e **A3** narração.
  - O cabeçalho de cada faixa a mostra ou oculta (ou a silencia, **M**, e a toca sozinha, **S**, no caso de som), a bloqueia (nada em uma faixa bloqueada é movido, cortado, excluído, colado nem solto nela) e a deixa mais alta.
  - A faixa principal (V1) não tem espaços vazios: excluir ou cortar um clipe move os seguintes para cima.

As ferramentas, sobre a linha do tempo: **Selecionar** (A ou V) seleciona, move (um clipe para outro lugar em V1, qualquer outra coisa no tempo; uma parte movida se alinha pelo início ou pelo fim, o que estiver mais perto de algo) e ajusta pelas pontas;

- **Lâmina** (B) corta o que você clicar, no ponto em que clicar.
- **Trim** (T) desloca o corte entre dois clipes (um fica mais longo enquanto o outro fica mais curto).
- **Mão** (H) move a visualização. **Ajuste magnético** (N) puxa para o cursor de reprodução, as pontas das coisas, os marcadores, Entrada e Saída. Dê zoom com o controle deslizante, + e −, Ctrl e a roda do mouse, ou **Ajustar ao tamanho** (Shift+Z).

S divide o que está selecionado no cursor de reprodução (quando nada está selecionado, o clipe que estiver sob ele); **Q** e **W** (**Cortar o início até o cursor de reprodução**, **Cortar o fim até o cursor de reprodução**) removem do que está selecionado o que vem antes ou depois do cursor de reprodução, e em V1 os clipes seguintes se fecham; **↑** e **↓** levam o cursor de reprodução ao corte anterior ou seguinte (o início, cada corte entre clipes, o fim).

Delete remove, e Shift+Delete remove e move para cima o que vem depois (**Excluir e fechar o espaço**). M adiciona um marcador (clique em um para ir até ele; clique com o botão direito para **Ir para o marcador**, **Marcar Entrada aqui**, **Marcar Saída aqui** e **Excluir o marcador**).

**Selecione mais de uma** coisa com Shift ou Ctrl (⌘ no Mac) e um clique (em um som, Ctrl e um clique: Shift e arrastar seleciona uma parte dele), ou arraste uma caixa sobre um espaço vazio da linha do tempo para selecionar o que ela cruzar (com Shift ou Ctrl, para somar ao que já está selecionado);

- **Selecionar tudo** (Ctrl+A) seleciona todos os clipes, sobreposições, textos e sons, e Esc desmarca tudo. Depois, arraste um deles e todos se movem juntos (clipes como um bloco em V1; sobreposições, textos e sons juntos no tempo, alinhados como um só), S corta os que estiverem sob o cursor de reprodução, Delete remove todos, Shift+Delete fecha o espaço, e cada ação é um passo de **Desfazer**.

**Recortar**, **Copiar**, **Colar** e **Duplicar** (menu **Editar**, ou clique com o botão direito; Ctrl+X, Ctrl+C, Ctrl+V e Ctrl+D) funcionam no que está selecionado. **Colar** coloca clipes no corte mais próximo do cursor de reprodução, e sobreposições, textos e sons a partir do cursor de reprodução, na faixa da sobreposição ou do som selecionado ou, se não houver, na faixa de onde vieram; **Duplicar** coloca a cópia logo depois do que está selecionado.

**Colar atributos** (Ctrl+Alt+V) aplica aos clipes selecionados a aparência de um clipe copiado (ajustado ou preenchendo, girado, espelhado, estabilizado), velocidade, cor, volume, canais, correções de som e esmaecimentos; o mesmo vale para a posição, o tamanho, a transparência e os esmaecimentos de uma sobreposição, o tamanho e a aparência dos textos, e o nível e os esmaecimentos de um som. A parte própria, a posição no tempo e as palavras permanecem.

Um clique com o botão direito em um clipe mostra os comandos da área de transferência, **Dividir no cursor de reprodução**, **Cortar o início até o cursor de reprodução**, **Cortar o fim até o cursor de reprodução**, **Excluir**, **Excluir e fechar o espaço**, sua velocidade, **Reproduzir para trás**, **Congelar este quadro**, **Estabilizar**, **Desvincular o som**, **Editar o som…**, **Preencher o quadro com ele** e **Cor…**; a tecla de menu ou Shift+F10 o abre para o que está selecionado. **Ajuda → Atalhos de teclado** (Ctrl+/ ou ?) lista todas as teclas.

### Clipes, transições, sobreposições e textos

Ao exportar cortes e transições juntos, cada transição usa a taxa de quadros da exportação, inclusive após cortes ou transições anteriores. Isso evita que transições posteriores interrompam a exportação.

Um clipe selecionado aparece no inspetor:

- sua parte (**Em** e **Saída**, no próprio vídeo; ou arraste as pontas), sua **Velocidade** (0,25× a 4×), se **O som mantém o tom**, **Reproduzir para trás** (mantido inteiro na memória: no máximo cerca de 13 segundos em 1080p), **Estabilizar** e **Manter este quadro por 2 segundos** (o clipe é dividido no cursor de reprodução, com o quadro congelado no meio).
  - uma imagem tem seu **Comprimento** e um **Zoom e movimento** (**Parado**, **Aumentar o zoom**, **Diminuir o zoom**, **Panorâmica para a esquerda**, **Panorâmica para a direita**, **Panorâmica para cima**, **Panorâmica para baixo** e **Até onde**);
- **Quadro**: **Ajustado** (aparece inteiro, com barras onde sua forma difere da do vídeo) ou **Preenchimento** (as bordas são cortadas), **Cortar** para uma forma (**Qualquer**, 16:9, 9:16, 1:1, 4:5), **Cortar no visualizador** para arrastar a caixa, girado e espelhado, **Quadro inteiro**.
- **Cor**: **Exposição**, **Contraste**, **Saturação** e **Temperatura**, e a **Página de cor** para o resto.
- **Som**:
  - **Sem o som**, seus **Canais** (**Estéreo**, **Somente esquerdo**, **Somente direito**, **Esquerdo nos dois lados**, **Direito nos dois lados**, **Mixar em mono**, **Trocar esquerdo e direito**: um microfone de lapela gravado em um só canal é ouvido nos dois lados com **Esquerdo nos dois lados**), seu **Volume** em dB (até +12)
  - **Fade de entrada** e **Fade de saída**, sua linha de volume (**Nivelar**), as partes silenciadas (**Ouvir de novo**), **Limpar a voz**, **Equilibrar o volume** e **Normalizar** (seu momento mais alto levado a -1 dB)
  - **Som dele** (o próprio, ou um dos sons da edição no lugar dele, com a mesma temporização)
  - **Editar o som…** (abre no [editor de som](#the-sound-editor), para efeitos, uma visão espectral e cortes pelas palavras; a duração é mantida, e o que você salvar ali toca no lugar dele) e **Desvincular o som** (para A3, para mover, cortar e dividir por conta própria, para um corte em J ou em L; **Vincular de novo ao clipe dele** o devolve)
- **Para o próximo clipe**: um corte, ou uma transição (**Dissolução cruzada**, **Esmaecer pelo preto**, **Esmaecer pelo branco**, cortinas e deslizamentos para a esquerda, direita, cima e baixo, **Abrir em círculo**, **Fechar em círculo**, **Aumentar o zoom**) e seu **Comprimento**.
  - Uma transição sobrepõe os clipes que une (o vídeo fica mais curto pela duração dela), no máximo pela metade do clipe mais curto. Um + em um corte em V1 (ou Ctrl+T, no corte mais próximo do cursor de reprodução) adiciona uma dissolução cruzada; clique em uma transição para mudá-la.

Todo som mostra sua forma na linha do tempo: o próprio de um clipe em A1, a música em A2, uma narração ou um som desvinculado em A3. Arraste as pontas para cortá-lo, corte com a **Lâmina** (o som de um clipe junto com o clipe: desvincule-o para cortá-lo sozinho), e use **Excluir** ou **Excluir e fechar o espaço** (em A1, Delete remove o som do clipe e mantém a imagem).

As pequenas alças nos cantos superiores arrastam os fades de entrada e de saída, desenhados como rampas sobre a forma; dois sons que se sobrepõem em uma faixa fazem fade cruzado na sobreposição. A linha que o atravessa é o volume: clique nela para adicionar um ponto, arraste uma parte dela para cima ou para baixo (ou um ponto para qualquer lugar), clique duas vezes em um ponto para removê-lo.

Shift e arrastar em um som seleciona uma parte dele, que Delete silencia, mantendo a imagem; **Silêncio de Entrada a Saída** no menu de clique direito faz o mesmo entre Entrada e Saída (no menu **Linha do tempo**, para o som de todos os clipes). Um selo mostra seus canais (“L”, “R”, “LL”…).

O menu de clique direito dele também tem os canais, **Limpar a voz**, **Equilibrar o volume**, **Normalizar**, **Nivelar a linha de volume**, **Desvincular o som** ou **Vincular de novo ao clipe dele**, e **Editar o som…**. Você ouve os canais, fades, linha de volume e partes silenciadas enquanto reproduz; a limpeza e o equilíbrio, no vídeo salvo.

Uma sobreposição (uma imagem ou um vídeo em V2 ou V3: um logotipo, uma marca-d'água, um vídeo em um canto) tem **X**, **Y** e **Largura**, **Opacidade**, quando **Começa** e seu **Comprimento**, sua faixa, posições (**Superior esquerdo**, **Superior direito**, **Meio**, **Inferior esquerdo**, **Inferior direito**, **Quadro inteiro**), **Tela verde** (**Remover uma cor**: a cor, **Quão perto uma cor pode estar** e **Bordas suaves**) e **Esmaecimentos**.

Os textos têm o que dizem, sua **Aparência** (tamanho, cor, **Nada atrás**, **Caixa escura** ou **Caixa clara**, **Um contorno ao redor das letras**, **Negrito**) e **Onde e quando**.

**Criar legendas a partir da fala** (no inspetor com nada selecionado, ou no menu **Clipe**) escuta o som dos clipes e a narração com o reconhecimento de fala de [Configurações → Voz](/settings?s=voice) neste computador (whisper.cpp), e coloca cada linha em T1 como uma legenda que você pode alterar, mover e ajustar no tempo.

Uma legenda selecionada tem **Legendas**: um estilo para todas elas (**Clássico**, **Amarelo forte**, **Contorno branco**, **Grande, no centro**, **Escuro sobre claro**), **Salvar como .srt**, **Salvar como .vtt**, **Importar de um arquivo…** e **Excluir**.

**Importar legendas (.srt, .vtt)…** (o menu **Arquivo**, o inspetor com nada selecionado, ou um arquivo de legendas solto no painel de mídia ou na linha do tempo) coloca as falas de um arquivo de legendas em T1 como legendas, no estilo das que já estão ali. Criar legendas de novo, ou importar, substitui as legendas em T1, inclusive as que você alterou, então o editor pergunta antes (**Desfazer** as traz de volta).

### Cor, som e exportação

**Cor** funciona como a página Color do Resolve, só que mais simples. Escolha o clipe na faixa no alto (ou na linha do tempo). **Antes e depois** divide o visualizador com uma linha que você pode arrastar; **Usar em todos os clipes** copia a cor do clipe para todos; **Redefinir a cor** a remove. Abaixo do visualizador:

- **Rodas**: **Lift (sombras)**, **Gamma (tons médios)**, **Gain (realces)** e **Offset (tudo)**: arraste o ponto em direção a uma cor (com Shift, de forma mais fina; clique duas vezes para centralizá-lo) e defina o **Nível** dele.
- **Primárias**: **Exposição**, **Temperatura**, **Matiz**, **Contraste**, **Brilho**, **Destaques**, **Sombras**, **Saturação** e **Vibração**.
- **Curvas**: **Todos**, **Vermelho**, **Verde** e **Azul**: clique para adicionar um ponto, arraste-o, clique duas vezes para removê-lo.
- **Estilos**, cada um mostrado no próprio quadro do clipe (**Cinematográfico (azul-petróleo e laranja)**, **Quente**, **Frio**, **Preto e branco**, **Vintage**, **Bleach bypass**, **Filme desbotado**, **Vívido**, **Noir**, **Hora dourada**, **Fosco**, **Noite americana**), com a **Intensidade** de cada um.
- **Efeitos**: **Vinheta**, **Nitidez**, **Reduzir ruído** e **Granulação de filme**.

Os **Escopos**, à direita, leem a imagem do visualizador: **Forma de onda** (o brilho ao longo da imagem), **Vectorscope** (as cores, com a linha em que caem os tons de pele) e **Histograma**.

**Áudio** tem um mixer: para **A1** (o som dos clipes), **A2** (música) e **A3** (narração), um medidor de nível durante a reprodução, um fader, o pan, **M** (silenciar) e **S** (solo), e o medidor do conjunto (**Mixagem**).

**Ajustes rápidos** para o vídeo inteiro: **Limpar as vozes** (ruído e estrondo removidos do som dos clipes e da narração), **Equilibrar o volume** (**Web**, para YouTube e celulares, ou **Transmissão**), **Baixar a música durante a fala** e **Aplicar fade de entrada e saída na música**. Os ajustes são ouvidos no vídeo salvo. **Editar o som…** abre o som do clipe ou do áudio escolhido no editor de som.

**Exportar** tem:

- Configurações prontas: **YouTube 1080p**, **YouTube 4K**, **Reels, TikTok e Shorts**, **Post quadrado** e **Post vertical (4:5)**. Cada uma define o formato e o tamanho.
- O **Tipo de arquivo** (MP4, MOV, WebM ou GIF) e o **Codec** (H.264 toca em qualquer lugar; H.265 e AV1, onde o ffmpeg deste computador os tiver, geram arquivos menores que nem todo player reproduz).
- **Feito em**: **A placa de vídeo, quando possível**, informando qual foi encontrada, ou **O processador**.
- O **Tamanho** (maior que o dos clipes, se você escolher assim), **Quadros por segundo**, **Qualidade** (**Arquivo menor**, **Padrão**, **Alto**) e **O que é feito** (**Tudo**, ou **Da entrada à saída**).

**Salvar** e **Salvar uma cópia** vão para o local que o editor indica logo abaixo; enquanto o vídeo é gerado, uma barra mostra até onde ele chegou e o tempo restante, com **Parar** (nada é salvo). Depois, ela informa como o vídeo foi feito (“Feito na placa de vídeo (NVIDIA NVENC)” ou “no processador”).

Se a placa de vídeo falhar, o processador refaz o vídeo na hora, e a placa não é usada de novo até o app ser reiniciado. Se a placa de vídeo será usada ou não é uma opção em [Configurações → Imagens, vídeo e áudio → Usar a placa de vídeo para vídeos](/settings?s=images&find=Use%20the%20graphics%20card%20for%20videos).

**Arquivo** também tem **Usar este quadro como imagem**, **Salvar como GIF** (até 60 segundos, sem som), **Usar este quadro como imagem estática** (o vídeo de um slide), **Importar legendas (.srt, .vtt)…**, **Salvar as legendas como .srt** e **Salvar as legendas como .vtt**; **Editar** tem **Voltar ao original**. Um quadro ou um GIF fica ao lado do arquivo, ou é mantido. Um vídeo editado pode ter até uma hora de duração.

No celular, o editor mostra o visualizador e a faixa principal, e **Adicionar**, **Editar**, **Cor**, **Áudio** e **Exportar** abrem cada um como uma folha na parte de baixo; os menus ficam em um único botão no alto, e **Dividir**, **Excluir** (**Mais** tem **Excluir e fechar o espaço**), **Palavras**, **Transição** e **Mais** (**Recortar**, **Copiar**, **Colar**, **Colar atributos**, **Duplicar**, os cortes de ajuste e mais) da folha **Editar** fazem o que as teclas fazem.

O editor de vídeo precisa do ffmpeg no computador em que o app roda: o próprio dele, ou o que as [ferramentas de imagem](#the-picture-tools-on-this-computer) trazem. Sem um, ele mostra “Video editing needs ffmpeg”, com **Abra Configurações → Imagens, vídeo e áudio**. Ele abre vídeos MP4, MOV, M4V e WebM, e aceita imagens PNG, JPEG, WebP e GIF e sons MP3, WAV, M4A, OGG, OPUS e FLAC.

### O editor de som

O editor de som é organizado como editores de som como o Audition e o Audacity. No alto ficam os menus (**Arquivo**, **Editar**, **Efeitos**, **Gerar**, **Exibir**, **Ajuda**, cada comando com seu atalho), depois **Desfazer**, **Refazer**, **Salvar uma cópia** e **Salvar** (a seta dele é **Como é salvo**).

Abaixo deles fica o transporte: **Para o início**, reproduzir e pausar (Espaço; Shift+Espaço reproduz o trecho escolhido), **Parar** (volta ao ponto em que a reprodução começou), **Gravar** (R), **Repetir** (Q), **Para o fim**, o tempo em que está o cursor de reprodução, o trecho escolhido (**Início**, **Fim** e **Comprimento**: digite um tempo ou arraste a palavra para mudá-lo), **Ajuste** (aos clipes, aos marcadores, ao cursor de reprodução e à grade de tempo), o zoom e o medidor (o pico de cada lado, mantido por um instante, e o volume percebido em LUFS).

Na parte de baixo, uma linha indica a taxa de amostragem, mono ou estéreo, a duração e como o som será salvo.

**As faixas.** Cada faixa é uma pista com um cabeçalho: seu nome (clique duas vezes para renomear), **M** (silenciar), **S** (solo: só as faixas em solo são ouvidas), o botão redondo **Gravar nesta faixa**, a chave entre forma de onda e espectrograma, seu volume e seu pan (arraste a palavra ou digite) e seu menu (**Espectrograma**, **Renomear**, **Excluir a faixa**). Uma faixa contém clipes, partes de sons colocadas uma após a outra; os dois canais de um som estéreo aparecem. Em uma pista:

- arraste sobre a forma de onda para escolher um trecho (arraste por várias pistas para escolhê-lo em várias faixas; Shift+clique o estende; clique duas vezes em um clipe para escolhê-lo inteiro; Ctrl+A escolhe tudo); as bordas do que você escolhe caem no cruzamento por zero mais próximo.
- clique para mover o cursor de reprodução até ali (ou clique ou arraste na régua).
- arraste a barra de nome de um clipe para movê-lo ao longo da faixa ou para outra faixa; arraste as pontas dele para cortá-lo; arraste as pequenas alças nos cantos superiores dele para fazer o fade de entrada e de saída; segure Ctrl (⌥ no Mac) ao arrastar um clipe para arrastar uma cópia dele, e Alt (⌘ no Mac) para arrastar sem ajuste.
- clique com o botão direito em um clipe, no trecho escolhido, em um lugar vazio, na régua ou em um marcador para abrir o menu dele (um toque longo no celular).
- clique na linha fina sobre o clipe escolhido para adicionar um ponto à linha de volume dele e arraste um ponto para alterá-lo.
- Ctrl e a roda do mouse dão zoom em torno do ponteiro, a roda para o lado (ou com Shift) move ao longo da faixa, e a borda inferior de uma pista a redimensiona.
  - **Exibir** tem **Aumentar o zoom** (+), **Diminuir o zoom** (-), **Ampliar até o trecho escolhido** (Ctrl+E), **Ajustar ao tamanho** (Ctrl+F), **Formas de onda mais altas** (Alt+=) e **Formas de onda mais baixas** (Alt+-), **Faixas mais altas** e **Faixas mais baixas**, **Espectrograma**, **Mostrar as palavras**, **Ajuste**, **Ajustar aos cruzamentos por zero**
    - **Grade** (**Desativada**, **Segundos** ou **Batidas em um tempo**: as linhas dela aparecem nas pistas e as coisas se ajustam a elas), **Manter as faixas sincronizadas** e **Repetir** (Q)
- **M** coloca um marcador no cursor de reprodução, na régua: clique nele para ir até lá, arraste-o, clique duas vezes para renomeá-lo.

**Editar**:

- **Recortar** (Ctrl+X), **Copiar** (Ctrl+C), **Colar** (Ctrl+V: no cursor de reprodução ou no lugar do trecho escolhido; também cola o que você copiou no editor de outro som)
- **Excluir** (Delete: o que vem depois recua para fechar o espaço; sem nada escolhido, exclui o clipe escolhido)
- **Excluir e fechar o espaço** (Shift+Delete: o tempo sai de todas as faixas e os marcadores recuam junto)
- **Silêncio** (Ctrl+L: fica em silêncio, nada se move), **Duplicar** (Ctrl+D), **Dividir no cursor de reprodução** (S ou Ctrl+I)
- **Cortar para o trecho escolhido** (Ctrl+T), **Inserir silêncio…**, **Selecionar tudo**
- **Desmarcar tudo** (Escape), **Adicionar um marcador**, **Marcador anterior ou borda de clipe** ([) e **Próximo marcador ou borda de clipe** (])
- **Excluir os marcadores** e **Adicionar uma faixa**.

Uma edição é feita nas faixas do trecho escolhido; se não houver, na faixa escolhida; se também não houver, em todas elas. **Efeitos → Mudar velocidade…** reproduz um trecho mais rápido ou mais devagar mantendo o tom, e **Efeitos → Encurtar pausas…** encontra, na faixa escolhida, toda pausa mais longa do que você indicar e mantém só um pouco de cada uma.

**Menus do botão direito.** Clique com o botão direito (no celular, mantenha pressionado; com o teclado, a tecla de menu ou Shift+F10) em: um clipe, para **Recortar**, **Copiar**, **Colar depois dele**, **Dividir no cursor de reprodução**, **Duplicar**, **Excluir**, **Excluir e fechar o espaço**, **Fade de entrada** e **Fade de saída** (cada um com algumas durações), **Fades suaves**, **Redefinir a linha de volume** e **Propriedades…**.

O trecho escolhido, para **Recortar**, **Copiar**, **Colar**, **Excluir**, **Excluir e fechar o espaço**, **Silêncio**, **Cortar para o trecho escolhido**, **Efeitos nele** (a lista do menu **Efeitos**), **Ampliar até o trecho escolhido** e **Repetir em loop**; um lugar vazio em uma pista, para **Colar aqui**, **Adicionar um marcador aqui** e **Adicionar uma faixa**; a régua, para **Adicionar um marcador** e **Reproduzir daqui**; um marcador, para **Renomear** e **Excluir**.

Um ponto de uma linha de volume, para **Remover o ponto**. Eles usam as mesmas palavras e mostram as mesmas teclas dos menus do alto.

**Manter as faixas sincronizadas.** Com **Exibir → Manter as faixas sincronizadas** ativado (ele vem ativado), uma exclusão, um recorte ou uma colagem em algumas faixas fecha ou abre o mesmo tempo em todas as faixas e move os marcadores junto, de modo que o que você alinhou continua alinhado, como o sync-lock do Audacity. **Excluir e fechar o espaço** faz isso esteja a marcação como estiver; com a marcação desativada, **Excluir** fecha o espaço apenas nas faixas escolhidas.

**A linha de volume.** Escolha um clipe e uma linha fina aparece sobre ele. Clique na linha para adicionar um ponto, arraste um ponto para cima e para baixo (silêncio na parte de baixo, como está no meio, o dobro do volume no alto; ele encaixa em como está e em silêncio) e ao longo do clipe, e clique duas vezes em um ponto (ou use **Remover o ponto** no menu dele) para removê-lo.

O clipe fica mais alto e mais baixo ao longo da linha, como você ouve e como é salvo; os pontos permanecem com o som quando você divide, corta ou muda a velocidade do clipe. Os fades de um clipe são **Reta** ou **Suave** (**Formato do fade** em **Propriedades**, ou **Fades suaves** no menu do clipe).

**Ajuste e grade.** Enquanto **Ajuste** está ativado, o que você arrasta cai nas bordas dos clipes, no cursor de reprodução, nos marcadores, no trecho escolhido e nas linhas da grade; segure Alt (⌘ no Mac) para arrastar sem ajuste.

Enquanto **Ajustar aos cruzamentos por zero** está ativado (ele vem ativado), as bordas de um trecho que você escolhe e **Dividir no cursor de reprodução** vão para o lugar mais próximo em que a onda passa por zero, de modo que um corte não estala.

**Exibir → Grade** desenha linhas a cada tantos segundos, ou a cada batida em um tempo (uma linha mais forte para cada compasso de quatro; **Batidas em um tempo** pede o tempo, **Tempo da grade**).

**Chaves.** J reproduz para trás, L para a frente (cada novo toque dobra a velocidade, até quatro vezes, como no editor de vídeo) e K para; **Repetir** passou para Q. [ e ] saltam para o marcador anterior e o próximo, ou para a borda de clipe. **Ajuda → Atalhos de teclado** (Ctrl+/ ou ?) lista todas as teclas, inclusive as que não estão em nenhum menu.

**Trazer sons**: **Arquivo → Adicionar um som salvo…** ou **Adicionar um som deste dispositivo…** coloca o som em uma faixa própria no cursor de reprodução, com volume, pan e fades próprios: música sob uma voz, um efeito sonoro em um momento.

Você também pode soltar sons, ou vídeos pelo som deles, do seu computador sobre o editor: solto em uma faixa, o som vai naquele momento dessa faixa (depois do clipe que estiver ali, onde não couber); solto em qualquer outro lugar, ele ganha uma nova faixa no cursor de reprodução.

**Gravar** (R) grava do microfone no cursor de reprodução enquanto o resto toca: na faixa cujo botão redondo está ativado (sobre o que está ali) ou em uma nova faixa; o som cresce na faixa conforme você fala, e **Gravar** de novo (ou **Parar**) encerra a gravação.

**Efeitos**: o painel **Efeitos** é um rack. **Adicionar** (ou o menu **Efeitos**) coloca um efeito no que está escolhido: no trecho escolhido das faixas dele, senão na faixa escolhida, senão no som inteiro (todas as faixas misturadas); a linha no alto do painel diz qual.

Cada efeito é um cartão com suas configurações (cada uma com seu valor para digitar e um clique duplo para voltar ao original), suas predefinições, aquilo em que ele está aplicado (**Tudo**, ou o trecho escolhido: clique para mudar), uma chave para desativá-lo e ativá-lo e **Mais** (⋯: **Mover para cima**, **Mover para baixo**, **Remover**); arraste a alça dele para movê-lo.

Os efeitos de uma faixa vêm antes dos do som inteiro. Os efeitos:

- **Volume**, **Fade de entrada** e **Fade de saída** (sobre o trecho escolhido, ou os primeiros ou últimos segundos; **Reta** ou **Suave**), **Normalizar** (seu pico mais alto em um nível) e **Volume percebido** (**Podcast (−16 LUFS)**, **Streaming (−14 LUFS)** ou **Transmissão (−23 LUFS)**, com os picos mantidos abaixo de −1 dB).
- **Redução de ruído** (**Suave**, **Médio** ou **Forte**: chiado, zumbido, um ventilador).
- **Equalizador** (**Graves**, **Meio**, **Agudos**, **Corte de graves**, **Corte de agudos**; predefinições **Voz mais clara**, **Telefone**, **Rádio**, **Mais quente**, **Mais brilhante**, **Menos estrondo**, **Mais graves**), **Passa-altas** e **Passa-baixas**.
- **Compressor** (**Suave**, **Voz**, **Forte**, **Música**, ou seu limiar, razão, ataque, liberação e ganho de compensação) e **Limitador**.
- **Tom** (mais agudo ou mais grave na mesma velocidade), **Inverter**, **Eco**, **Reverberação** (**Sala pequena**, **Sala**, **Salão** ou **Catedral**) e **Para mono**.

Você os ouve enquanto edita, como serão, exceto a redução de ruído, que só é ouvida depois de salvo; normalizar, volume percebido e o compressor ficam perto do que é salvo.

**Propriedades** mostra o clipe escolhido (onde ele começa, a parte do som dele que toca, sua **Velocidade (mantendo o tom)**, **Ganho**, **Fade de entrada** e **Fade de saída**, **Formato do fade**, sua **linha de volume** com **Redefinir**, **Excluir o clipe**) ou a faixa escolhida (**Volume**, **Pan**, **Silenciar**, **Solo**). **Histórico** lista cada passo: clique em um para voltar a ele (e avançar de novo, até você mudar alguma coisa).

**IA**: **Criar com IA** cria **Música**, **Uma voz** (as palavras a dizer, como ela soa, a voz) ou **Um efeito sonoro**, com os modelos de [Configurações → Imagens, vídeo e áudio](/settings?s=images), e o coloca em uma nova faixa no cursor de reprodução.

O modelo e o preço dele aparecem antes de qualquer coisa ser criada (“Lyria 3 Pro, cerca de US$ 0,08”), e o botão também; sem uma chave do OpenRouter, ele pede uma ali mesmo, como os outros editores fazem.

**Ler o que é dito** usa o reconhecimento de fala neste computador ([Reconhecimento de fala no servidor](/guide/documents-voice#speech-recognition-on-the-server), com whisper.cpp) para ler as palavras da faixa escolhida, sem custo: elas aparecem sob a forma de onda (clique em uma palavra para escolhê-la, Shift+clique para escolher mais, e Delete as remove), e **Remover palavras de preenchimento** tira de uma vez todos os “hum” e “é” .

**Salvar** gera o som com o ffmpeg, com uma linha que diz até onde ele chegou, e **Parar**. **Como é salvo**: o **Tipo de arquivo** (**MP3** toca em todo lugar; **M4A** é pequeno e bom para dispositivos Apple e vídeo; **OGG** (Opus) é o menor; **WAV** e **FLAC** mantêm todas as amostras), sua **Qualidade** (quilobits por segundo) ou **Bits por amostra**, **Canais** (**Como está**, **Mono** ou **Estéreo**) e **Taxa de amostragem**.

Salvo sobre um arquivo, ele mantém o tipo. O editor abre sons MP3, WAV, M4A, AAC, OGG, Opus, FLAC e WebM, e o som de um vídeo MP4, MOV, M4V, WebM ou MKV; um som longo toca em qualidade mais leve enquanto você edita (o salvo é feito a partir do próprio arquivo), e um som editado pode ter até 4 horas de duração.

Ele precisa do ffmpeg no computador em que o app roda, como o editor de vídeo.

O som de um vídeo, aberto a partir do editor de vídeo, mantém a duração do vídeo: excluir deixa silêncio onde estava, colar vai sobre o que está ali, e nada muda de velocidade; **Salvar** o coloca de volta no vídeo.

No celular, as faixas ocupam a tela sem os cabeçalhos, o transporte fica na parte de baixo com **Efeitos**, **Clipe**, **Histórico** e **IA** abaixo dele (cada um abre como uma folha) e os menus ficam sob um botão; um toque longo faz o que o botão direito faz.

## Feito com IA a partir de um tipo

O app sabe fazer bem 254 tipos de coisas:

- Slides (uma análise SWOT, uma linha do tempo, uma pergunta de quiz) e apresentações (uma apresentação para investidores, uma aula, uma defesa de tese).
- Documentos (uma carta de apresentação, uma ata de reunião, uma proposta de financiamento) e seções de um documento (um resumo executivo, uma tabela de riscos).
- Páginas (um controle de hábitos, uma página de destino, uma calculadora de financiamento) e blocos de uma página (uma tabela de preços, perguntas e respostas).
- Planilhas (um orçamento, um cronograma de financiamento).
- Designs (um cartaz de evento, um folheto de liquidação, uma miniatura do YouTube, um cartão de visita).
- Diagramas (um fluxograma, um processo com raias, um organograma, um mapa mental, uma arquitetura de sistema, um esquema de banco de dados).

Escolha um, diga sobre o que ele é, se quiser, e um agente o faz a partir do que já existe, com o visual dele:

- **Slides**: **Inserir → Slide feito com IA**, o topo do menu **Novo slide** da barra de ferramentas, ou **Um slide feito com IA depois dele** em **Mais** (⋯) de um slide na lista de slides. Ele vai depois do slide que está na tela (ou desse slide).
- **Um documento**: **Inserir → Seção feita com IA**, onde está o cursor.
- **Uma página** (em **Editar**): **Adicionar → Adicionar um bloco feito com IA**, onde **Colocar** indicar (**Depois dele**, **Dentro dele** ou **No final**).
- **Algo novo**: em **Nova**, os tipos em **Descreva, e um agente faz**, ou **Mais tipos** para todos eles (para uma página, um design, slides, um documento, uma planilha ou um diagrama: veja [Criar uma página](#make-a-page)).
- **A partir do que você tem**: **Transformar em** em **Mais** (⋯) da página aberta, depois **Slides**, **Um documento**, **Uma página** ou **Um diagrama** (os tipos que ela ainda não é): um novo é feito a partir dela, e ela continua como está.

A galeria mostra os tipos como cartões, com **Buscar por nome** e um chip para cada grupo (os slides, por exemplo, em **Aberturas**, **Conteúdo**, **Números**, **Passos e tempo**, **Negócios**, **Ensino**, **Imagens** e **Fechamentos**). Escolha um e a descrição dele aparece; escreva sobre o que ele é em **Sobre o quê? (opcional)** e clique em **Criar**.

Em uma apresentação feita para PowerPoint, os tipos que precisam do formato da web (uma pergunta de quiz, uma enquete, flashcards, um modelo 3D, uma parte interativa) são marcados com **Formato da web** e são feitos o mais perto possível do que o PowerPoint permite ([Slides para a web ou para PowerPoint](#slides-for-the-web-or-for-powerpoint)).

Depois:

- **Em um editor**, o painel **Perguntar** dele abre e o agente começa na hora (suas alterações são salvas antes), com o agente e o modelo que você escolheu por último na página inicial.
  - Você vê seu pedido em uma linha ("Adicionar um slide depois do slide 3: análise SWOT — o primeiro ano da nossa padaria"), e o agente primeiro lê como o app faz esse tipo ("Lendo como fazer “Análise SWOT”"), depois o faz, enquanto você acompanha ([Alterar pedindo a um agente](#change-it-by-asking-an-agent)).
- **De Nova com um tipo, e de Transformar em**, uma sessão começa na hora ("Fazer slides: Apresentação para investidores — …", "Transformar “Plano da padaria” em slides"), com o agente e o modelo que você escolheu por último, no projeto em que você está (a pasta e o agente dele) ou em uma nova pasta de tarefa, e o que ele faz fica guardado nesse projeto.
- **Ao lado de uma conversa**, no painel em que páginas e slides abrem, o pedido vai para a caixa de mensagem dessa conversa, para você enviar.

## Alterar pedindo a um agente

**Perguntar** no topo de uma página, slides, documento, planilha, documento LaTeX, notebook ou diagrama abertos abre um painel ao lado (sobre ele, no celular) em que um agente o altera para você:

![Um documento com Perguntar aberto: uma caixa para dizer o que deve mudar e exemplos para começar](images/library-ask.webp)

1. Escolha sobre o que é: para slides, **Este slide**, **Todos os slides** ou **O que está selecionado** (as partes escolhidas no slide); para um documento, **O documento inteiro**, **Esta seção** (a em que você está), **As palavras selecionadas** ou **A imagem selecionada**;
   - para uma planilha, **A pasta de trabalho inteira**, **Esta planilha** ou as células escolhidas; para um documento LaTeX, **O documento inteiro**, **Este arquivo**, **Esta seção** ou as linhas escolhidas; para um notebook, **O notebook inteiro** ou a célula escolhida (**Cell 3**);
   - para um diagrama, **O diagrama inteiro**, **Esta página** ou as formas e conectores escolhidos; para uma página, **A página inteira** ou **O trecho escolhido** (depois de **Pedir ao agente** em um trecho em **Editar**).
2. Diga o que deve mudar ("deixe os títulos mais curtos", "adicione um slide com um gráfico desses números", "deixe esta seção mais amigável", "adicione uma linha de total embaixo dos números", "corrija os erros para ele compilar") e envie. As alterações ainda não salvas são salvas antes, para o agente trabalhar nelas.
3. O agente começa com o agente e o modelo que você escolheu por último na página inicial; o painel mostra o trabalho e a resposta dele, e o que você tem aberto mostra as alterações enquanto ele as escreve, com o cursor do agente onde as palavras dele chegam ([Acompanhar uma página enquanto ela é escrita](#watch-a-page-as-it-is-written)).
   - Uma alteração grande pode vir em etapas, uma seção ou alguns slides por vez, cada uma aparecendo conforme é salva. Cada alteração é uma versão, então você pode voltar atrás ([Voltar a uma versão anterior](#go-back-to-an-earlier-version)).

Diga mais na caixa de mensagem do painel; os botões acima dela colocam na sua mensagem qual slide ou trecho você quer dizer. **Um novo pedido** recomeça do zero, e **Abrir como sessão** abre a conversa na própria página (ela fica entre as suas sessões). No celular, **Ver a página** recolhe o painel enquanto o agente trabalha; o botão na parte de baixo o traz de volta.

**Perguntar ao agente sobre isso** abre o painel com o que você escolheu: uma parte de um slide, um trecho de uma página em **Editar**, palavras ou uma imagem em um documento, células em uma planilha (no menu de clique direito delas), linhas em um documento LaTeX (**Pedir ao agente** na barra de ferramentas dele), a célula de um notebook (**Perguntar a um agente sobre esta célula** nas ferramentas dele) ou as formas de um diagrama (**Perguntar ao agente sobre isso** no menu de clique direito delas, ou as faíscas na barra de ferramentas dele).

O agente de um notebook também pode apenas responder: "o que a célula 4 faz?". **Pedir ao agente que corrija**, embaixo dos erros de um documento LaTeX, pede que todos sejam corrigidos.

O agente ao lado da página sabe exatamente o que você escolheu (um slide por número e título, uma parte e a imagem dela, as células, as linhas, a célula de um notebook) e o que o editor pode fazer.

Além de mudar palavras, partes e células, um agente faz com a página inteira o que o editor faz em um clique, cada ação como uma versão própria que aparece na hora:

- Ele anima todos os slides, corrige o que a verificação de acessibilidade encontra, deixa uma apresentação compatível com PowerPoint ou aplica um tema nela, e atualiza os gráficos feitos a partir de uma planilha.
- Ele aceita ou rejeita as alterações sugeridas, ordena uma planilha ou tira as linhas duplicadas dela, e resume uma tabela em uma nova planilha.
- Ele move os arquivos de um documento LaTeX, limpa as saídas de um notebook, ou reorganiza um diagrama e dá às formas dele um só visual ([Peça a um agente o que um editor faz](/guide/ask-agents#have-an-agent-do-what-an-editor-does)).

Ele cria, altera e edita a imagem selecionada com as próprias ferramentas de imagem e coloca o resultado no lugar dela.

## Resolver comentários com IA

Os comentários são um jeito de pedir alterações exatamente onde elas são necessárias. Selecione palavras e comente enquanto lê (em um documento, um documento LaTeX, slides, uma planilha ou uma página), depois peça a um agente que trabalhe neles, sem digitar nada:

- **Resolver com IA**, a faísca em um comentário, envia esse comentário a um agente.
- **Resolver 3 comentários com IA**, no topo dos comentários, envia todos os abertos: em um documento LaTeX os de todos os arquivos, em uma planilha os da planilha.
- **Perguntar à IA**, ao lado de **Comentar** enquanto você escreve um novo comentário (ou Ctrl+Shift+Enter), o guarda e o envia na hora.

O agente faz a alteração que cada comentário pede e, ao salvar, responde ao comentário em uma frase dizendo o que mudou e o resolve; a resposta dele aparece como **Agente** entre os comentários resolvidos. Um comentário que só faz uma pergunta recebe uma resposta e continua aberto para você ler, e o mesmo vale para um que ele não consegue fazer, com o motivo.

Enquanto ele trabalha, cada comentário em que está diz "A IA está trabalhando nisso", o topo dos comentários diz quantos são, e você vê as alterações dele chegarem ([Acompanhar uma página enquanto ela é escrita](#watch-a-page-as-it-is-written)).

Isso passa pelo painel **Perguntar** ([Alterar pedindo a um agente](#change-it-by-asking-an-agent)), com o agente e o modelo que você escolheu por último na página inicial, e suas alterações ainda não salvas são salvas antes.

Quando uma conversa está aberta no painel, o pedido continua nela (depois da vez dela, se o agente estiver trabalhando), então você pode enviar os comentários um a um enquanto os escreve; onde o painel cobriria a página, ele se recolhe no botão da parte de baixo.

Ao lado de uma conversa, o pedido vai para essa conversa; para um arquivo LaTeX aberto em [Arquivos](/guide/files-git#edit-word-excel-csv-and-latex-files), vai para o painel **Perguntar** de lá.

Para conferir cada alteração antes de ela entrar, faça um documento sugerir alterações primeiro ([Sugerir alterações](#suggest-changes)): as alterações do agente então vêm como sugestões para aceitar ou rejeitar. Em um documento LaTeX, ative **Controlar alterações**. Cada salvamento é uma versão, então você sempre pode voltar atrás ([Voltar a uma versão anterior](#go-back-to-an-earlier-version)).

## Renomear uma página

Clique no título da página no topo, ou use **Mais** (⋯) → **Editar o título e a descrição** na página aberta, ou **Renomear** em **Mais** (⋯) do bloco dela na **Visão geral** do projeto. Digite o novo nome (até 120 caracteres), mude a descrição se quiser (veja [Descrições](#descriptions)) e clique em **Salvar**. O nome da página também é o nome que ela recebe quando você a adiciona à tela inicial do celular.

## Bloquear uma página e as páginas que têm link para ela

**Mais** (⋯) → **Bloquear a página** impede que ela mude por acidente: ela abre só para uso (sem **Editar** nem **Código**), uma faixa avisa que ela está bloqueada, e ninguém faz uma nova versão dela, nem mesmo um agente, até você clicar em **Desbloquear** ali (ou **Mais** → **Desbloquear a página**). Os bancos de dados dela ainda aceitam linhas, e o que ela guarda continua como estava.

**Mais** → **Com link de…** lista as páginas que têm link para esta (com **@**, ou **Link para uma página**): clique em uma para abri-la.

## Voltar a uma versão anterior

Cada salvamento de uma página é uma versão própria: a primeira (guardada ou feita por você, ou salva por um agente), cada alteração que um agente salva, cada alteração que você salva no editor, cada alteração salva pela API ou pela CLI, cada alteração feita no arquivo dela na pasta de um projeto e cada versão mais antiga que você restaura. Nada se perde quando uma página muda.

1. Abra a página e clique em **Versões**.
2. A lista mostra cada versão (`v3`), o título dela (**A mais recente** para a atual), quando foi feita, de onde veio (**pelo agente**, **guardado por você**, **Editado**, **Salvo pela API**, **feita por você**, **alterado no arquivo** ou **restaurada**) e o tamanho dela.
3. Clique em uma versão para vê-la.
   - Uma faixa acima da página diz "Uma versão anterior, como estava há 2 dias. O que você mudar aqui não é mantido." A versão anterior funciona com os dados da página, mas tudo o que você mudar nela é descartado.
   - Um documento abre com o que mudou desde essa versão marcado nas palavras e listado ao lado ([Comparar com uma versão](#documents)); em uma planilha, **Ferramentas → Comparar com a versão anterior** mostra o que essa versão mudou ([Ver o que mudou em uma planilha](#see-what-changed-in-a-spreadsheet)).
4. Clique em **Restaurar** para torná-la a atual, ou em **Voltar à mais recente** para sair.

Restaurar uma versão a adiciona como uma nova versão no topo ("A versão 3 voltou, como versão 6"), então as versões depois dela também ficam. Os dados da página não são alterados.

Um agente que salva uma página várias vezes seguidas enquanto responde a uma mensagem (um documento escrito uma seção por vez, por exemplo) deixa uma versão: a última, com a linha dela dizendo quantos salvamentos ela reúne (**4 salvamentos**). Uma versão que você salvou ou restaurou nunca é substituída assim, e a próxima mensagem que você enviar começa uma nova.

Os salvamentos de um período de edição ao vivo (um documento, planilha, slides, diagrama ou documento LaTeX que pessoas editam como em [Editar junto, ao vivo](#edit-together-live)) se juntam em uma versão do mesmo jeito, com a linha dela dizendo quantos salvamentos ela reúne, por até 10 minutos. **Salvar** (ou Ctrl+S) guarda a versão agora, e o que vier depois começa uma nova; uma versão a que você deu um nome nunca recebe outros salvamentos.

Uma página guarda as 40 versões mais recentes. As mais antigas saem primeiro, também quando as versões juntas passam de 24 MB; a versão atual sempre fica. Uma versão a que você deu um nome (em um documento LaTeX, **Ferramentas → Dar um nome a esta versão**) é mantida além das 40 mais recentes e mostra o nome dela na lista.

Uma imagem, um vídeo ou um som guardado mantém o que era cada vez que é salvo por cima: por você no editor dele, por um agente, pelo arquivo dele na pasta de um projeto, ou por alguém com quem você [o compartilhou](#share-with-people).

Na página dele, **Mais** (⋯) → **Versões anteriores** lista essas versões, da mais recente para a mais antiga, cada uma com quando foi salva por cima, o tamanho e a duração dela, e quem a fez quando foi alguém com quem você compartilhou.

Clique na de uma imagem para vê-la em tamanho real, no botão de baixar para salvar o arquivo dela, ou em **Restaurar** para mostrá-la de novo: a que está sendo mostrada agora é guardada entre as versões anteriores, por sua vez. Cada um guarda as últimas cinco, no máximo 2 GB delas; as mais antigas saem primeiro. Os comentários dele continuam por todas as versões.

## Os dados que uma página guarda

Uma ferramenta pequena precisa lembrar de coisas: os treinos que você registrou, as caixas que marcou, os lançamentos do seu orçamento. Uma página mantida guarda tudo isso junto com o app, no computador em que ele roda, e não em um único navegador. Assim ela mostra os mesmos dados onde quer que você a abra: na própria página, no cartão dela na conversa e no endereço próprio dela no seu celular.

- A barra superior da página mostra quanto ela guarda (`keeps 14 KB`), e o bloco dela na **Visão geral** do projeto indica que ela guarda dados.
- Uma página pode guardar cerca de 2 MB no total, até 512 KB em uma única entrada e até 1.000 entradas. Além disso, ela não consegue salvar mais.
- Novas versões e versões restauradas mantêm os mesmos dados.
- Os agentes podem ler os dados de uma página, para responder perguntas sobre ela (“quantas corridas eu registrei neste mês?”) ou para adaptar a página a eles.
- As linhas de um [banco de dados](#databases) também ficam guardadas aqui, sob o nome dele (`n-db:` e o nome).
- Uma cópia publicada de uma página não guarda dados (veja [Publicar uma página](#publish-a-page)).

Para ver o que uma página guarda, abra-a e use **Mais** (⋯) → **O que ele guarda**. Cada valor aparece listado pelo nome, com o tamanho e a data da última alteração; clique em um para lê-lo. A lixeira dele remove apenas aquele valor; **Baixar** salva todos em um arquivo `.json`, e **Esquecer tudo** esvazia os dados da página (a página em si permanece). Ambos pedem confirmação antes e não podem ser desfeitos.

## Editar em conjunto, ao vivo

Um documento, uma planilha, uma apresentação, um diagrama ou um documento LaTeX é editado ao mesmo tempo, ao vivo, por todas as pessoas que o têm aberto: você, pessoas com uma conta no seu Hydor ([Dar contas próprias a outras pessoas](/guide/app#give-other-people-accounts-of-their-own)) e pessoas que abriram um link de **Editar** (veja [Compartilhar com pessoas](#share-with-people)). Não há nada para ativar.

- **Quem está aqui**: uma barra na parte superior do editor mostra uma marca colorida para cada pessoa que está com o mesmo item aberto, com o nome dela quando você aponta o cursor, e informa se a conexão ao vivo está ativa (**Sincronização ao vivo conectada**, ou **Reconectando…** enquanto ela volta). Se houver mais pessoas do que cabem, a última marca conta as restantes.
- **Um documento LaTeX** é um texto em que todos digitam ao mesmo tempo, como no Overleaf: o cursor e as palavras selecionadas de cada pessoa aparecem na cor dela, com o nome, e o que alguém digita aparece no código-fonte das outras pessoas conforme é digitado.
  - As páginas de cada pessoa são compostas para ela como antes. Ele se salva da mesma forma (veja abaixo), e **Salvar** cria uma versão como antes.
- **Um documento, uma planilha, uma apresentação ou um diagrama** é editado alteração por alteração, e não salvo como um todo: cada alteração aparece nos editores das outras pessoas assim que é feita, e nada espera que alguém salve.
  - Duas pessoas podem digitar no mesmo parágrafo ou na mesma caixa de texto ao mesmo tempo, e ambas mantêm o que digitaram; quando duas pessoas digitam na mesma célula de uma planilha, vale o que foi digitado por último.
  - O cursor e as palavras selecionadas de cada pessoa (documentos), as células selecionadas (planilhas: o nome da pessoa na caixa e um ponto na aba da planilha quando ela está em outra aba), as partes selecionadas (apresentações: contornadas com o nome da pessoa) e as formas selecionadas (diagramas: contornadas com o nome da pessoa) aparecem na cor dela.
- **Desfazer e Refazer** (Ctrl+Z, Ctrl+Shift+Z) desfazem apenas as suas próprias alterações, nunca as de outra pessoa.
- **Ele se salva sozinho.** Uma linha na parte inferior do editor mostra **Salvo**, **Salvando…**, **Offline — as alterações ficam guardadas aqui** ou **Somente leitura**. Cerca de 2 segundos depois que a digitação para, ele salva (no máximo a cada 10 segundos enquanto a digitação continua).
  - Offline, suas alterações esperam no editor e são enviadas quando a conexão volta. **Somente leitura** vale para uma conta que só pode visualizar: o editor acompanha os outros ao vivo, mas não pode alterar nada.
  - **Salvar** (ou Ctrl+S) guarda a página agora, como uma versão própria (veja [Voltar a uma versão anterior](#go-back-to-an-earlier-version)).
- **O salvamento de um agente** (ou feito pela API) enquanto as pessoas estão digitando é mesclado com o que elas digitaram: nada do que elas escreveram se perde, e as alterações do agente aparecem ao vivo nos editores delas.
- Os **arquivos de texto** em [Arquivos](/guide/files-git#open-and-edit-a-file) funcionam como o LaTeX, com cursores, e as alterações de um agente em um arquivo também aparecem ao vivo. Um arquivo no disco só muda quando alguém pressiona **Salvar**: não há salvamento automático no disco, e as outras pessoas então o veem salvo, sem aviso de “alterado no disco”.

## Compartilhar com pessoas

Você pode compartilhar uma coisa que mantém sozinho (um documento, uma apresentação, uma planilha, um documento LaTeX, um notebook, um painel, uma página, um design, uma imagem, um vídeo ou um som) com as pessoas que escolher, cada uma com um link próprio, ou com um único link para qualquer pessoa que o tenha, e com uma senha, se quiser (somente você e as contas de administrador podem criar links de compartilhamento).

![O menu Compartilhar de uma apresentação: compartilhar com pessoas, um endereço próprio para o celular e a publicação](images/library-share.webp)

Sem a sua senha, elas abrem apenas aquela coisa e, com **Somente visualização**, só olham; com **Ver e comentar**, comentam nela com o próprio nome; e com **Editar**, fazem alterações. Elas nunca chegam aos seus agentes, aos seus arquivos, às suas configurações nem a qualquer outra coisa do app.

```mermaid
flowchart TD
  A[Você quer que outras pessoas a abram] --> B{Quem?}
  B -- pessoas que você escolher --> C[Compartilhar com pessoas: um link próprio para ver, comentar ou editar]
  B -- qualquer pessoa com um link --> D[Publicar em um link que outras pessoas possam abrir]
  B -- você, no celular --> E[Endereço próprio, adicionado à tela de início]
```

Para compartilhar um projeto inteiro, veja [Compartilhar um projeto com pessoas](/guide/projects#share-a-project-with-people); para compartilhar um arquivo ou uma pasta, veja [Compartilhar um arquivo ou uma pasta](/guide/files-git#share-a-file-or-a-folder). Para dar acesso a uma conta do seu Hydor em vez de um link, veja [Dar acesso a uma conta do Hydor](#give-a-hydor-account-access).

### Convidar alguém

1. Abra **Compartilhar com pessoas**: em uma página, um documento, uma apresentação, uma planilha, um documento LaTeX ou um design, clique em **Participação** na parte superior e depois em **Compartilhar com pessoas**; em uma imagem, um vídeo ou um som, clique em **Participação** na parte superior; ou escolha o item em **Mais** (⋯) no bloco dele na **Visão geral** do projeto.
2. Em **Criar link**, escolha **Pessoa específica** ou **Qualquer pessoa com o link**. Para uma pessoa específica, digite **Nome da pessoa**: os comentários e as alterações dela aparecem com esse nome. Um link para qualquer pessoa com o link não precisa de nome: quem o abrir pode digitar um nome de exibição próprio (**Seu nome de exibição**), e quem não digitar aparece como **Anônimo**.
3. Escolha o que a pessoa pode fazer: **Somente visualização**, **Ver e comentar** ou **Editar**. Uma linha abaixo explica o que isso significa para esse tipo de item.
4. Escolha por quanto tempo o link funciona: **Uma semana**, **Um mês** ou **Até você parar**.
5. Para pedir uma senha quando o link for aberto, digite uma em **Senha (opcional)**.
6. Clique em **Gerar o link da pessoa** (**Gerar link** para qualquer pessoa com o link). Copie-o com o botão de copiar e envie, ou clique no botão de QR code para exibi-lo como um QR code para a câmera de um celular.
   - O link só é mostrado agora: o app guarda apenas uma impressão digital dele, então não consegue mostrá-lo de novo. Você sempre pode gerar um novo.

Uma coisa que está compartilhada mostra as pessoas ao lado de quando foi alterada pela última vez no bloco dela, e o número de pessoas ao lado de **Compartilhar com pessoas**. Um agente também pode compartilhar, com o seu OK a cada vez: “Compartilhe o Capítulo 3 com a Maria para que ela possa comentar, por um mês.”

### O que elas podem fazer

O link da pessoa abre a coisa isoladamente, com o visual do app: o nome dela no alto, **Baixar** (os arquivos dela: um PDF, um documento Word, a imagem, o vídeo…) e, à direita, o nome da própria pessoa, cujo menu diz o que ela pode fazer, até quando e quem compartilhou com ela, com **Idioma** e **Tema** para o navegador dela.

- **Somente visualização**: a pessoa abre, lê e baixa, e nada mais: sem comentários, sem edição, e um documento LaTeX não é composto para ela. Ela vê o item como estava salvo quando o abriu; abri-lo de novo mostra a versão mais recente.
- **Comentários**, com **Ver e comentar** ou **Editar**, em:
  - palavras de um documento, de um documento LaTeX ou de uma página (a pessoa cola as palavras a que o comentário se refere, ou as deixa de fora para comentar o todo)
  - um slide (a pessoa o escolhe) e uma célula de planilha (a planilha e a célula, como B4)
  - um ponto de uma imagem (a pessoa clica nele: um marcador numerado), ou um momento de um vídeo ou de um som (onde ele está sendo reproduzido: uma marca ao longo do tempo).
  - A pessoa responde a qualquer comentário e resolve ou reabre um, mas só altera ou exclui os próprios. Um notebook é compartilhado para leitura: nunca é executado por um link e não recebe comentários.
  - Um painel também é compartilhado para leitura: os cartões aparecem como aparecem para você, sem nada para alterar. Os comentários aparecem ao vivo nos editores das outras pessoas conforme são feitos.
- **Editar**: documentos, planilhas, apresentações, diagramas e documentos LaTeX abrem nos editores do próprio app (o LaTeX só onde este computador faz a composição em ambiente isolado, no Linux), como em [Editar documentos de um projeto](/guide/projects#changes-under-their-name), e todas as pessoas que têm um aberto, você inclusive, o editam em conjunto, ao vivo, com uma marca para cada pessoa (veja [Editar em conjunto, ao vivo](#edit-together-live)).
  - Uma página ou um design também abre no editor dele: a pessoa altera as palavras, as imagens e o layout, mas nunca o código (os scripts e o que é executado quando algo é clicado), e uma imagem vem do dispositivo dela, não de um endereço da web.
  - Uma imagem, um vídeo ou um som tem **Editar** na parte superior, que abre o [editor de imagens](#the-picture-editor), o [editor de vídeo](#the-video-editor) ou o [editor de som](#the-sound-editor); o **Salvar** dele coloca o novo no lugar do anterior.
  - Por um link, esses editores não têm ferramentas de IA nem nada seu para adicionar (apenas o que a pessoa traz do próprio dispositivo), e um vídeo é feito no processador deste computador, nunca na placa de vídeo.

O que a pessoa altera é guardado como uma nova versão com o nome dela, e você mantém a anterior: a de uma página entre as suas **Versões**, a de uma imagem, de um vídeo ou de um som entre as suas **Versões anteriores** (veja [Voltar a uma versão anterior](#go-back-to-an-earlier-version)). Um documento, uma planilha, uma apresentação, um diagrama ou um documento LaTeX se salva sozinho enquanto a pessoa o edita ao vivo, e um período de edição é uma versão.

Se uma página ou um design mudou enquanto a pessoa o tinha aberto, ela é consultada antes de salvar a versão dela por cima.

### O que você vê

Quando alguém comenta ou responde, você recebe um aviso (“Maria comentou: …”) e uma linha na sua [Caixa de entrada](/inbox), que fica lá até que você ou um agente responda ou até que seja resolvido. Os comentários aparecem com o nome da pessoa onde os seus também aparecem: no editor de um documento, de uma apresentação ou de uma planilha, nos blocos de uma página, ao lado de uma imagem, de um vídeo ou de um som na página dele.

Os agentes os leem e respondem como respondem aos seus (“Responda aos comentários da Maria na imagem do barco”), e são instruídos a tratá-los como pedidos sobre aquela coisa apenas, nunca para fazer qualquer outra coisa que alguém peça.

### Dar acesso a uma conta do Hydor

Se você criou [contas para outras pessoas](/guide/app#give-other-people-accounts-of-their-own), pode dar a uma delas esta página, documento, apresentação, planilha, documento LaTeX ou design sem um link: em **Compartilhar com pessoas**, clique em **Contas do Hydor** (ao lado de **Compartilhar links**; só você, como administrador, vê essa opção), escolha uma conta em **Escolha uma conta…**, escolha **Exibir**, **Comentar**, **Editar** ou **Gerenciar** e clique em **Conceder acesso**.

**Contas com acesso** as lista, para alterar ou retirar com **Revogar acesso**. Elas entram com o próprio nome de usuário e senha e encontram o item na própria Biblioteca. Uma imagem, um vídeo ou um som só pode ser compartilhado por links.

### Alterar ou parar de compartilhar

**Compartilhar com pessoas** lista com quem o item está compartilhado, o que cada pessoa pode fazer, até quando e o que ela fez por último. Um link para qualquer pessoa com o link mostra **Qualquer pessoa com o link**, e um com senha mostra **Protegido por senha**.

O **Mais** (⋯) de cada pessoa tem **Somente visualização**, **Ver e comentar** ou **Editar**, **Definir senha** (ou **Alterar senha** e **Remover senha**), por quanto tempo o link dela funciona (**Por uma semana a partir de agora**, **Por um mês a partir de agora** ou **Até você parar**), **Gerar um novo link** (o antigo deixa de funcionar na hora) e **Parar de compartilhar** (o link da pessoa deixa de funcionar na hora; o que ela escreveu permanece, com o nome dela).

Na parte inferior, **Ela vê seus comentários como** mostra o nome com que os seus comentários aparecem (“Owner” até você alterá-lo; é o mesmo para todos os links).

Abrir um link com senha pede a senha primeiro (**Senha necessária**). Excluir a coisa também faz seus links deixarem de funcionar. Um link que expirou, foi interrompido ou foi gerado de novo informa isso quando é aberto, e a pessoa pode pedir um novo a você.

Cada link é um código aleatório longo que abre uma coisa para uma pessoa; um código que não abre nada conta como uma senha errada do lugar de onde veio (veja [Acessar o app de outro dispositivo](/guide/devices#reach-the-app-from-another-device)).

## Usar uma página no celular

Toda página mantida tem um endereço próprio. Ele abre apenas a página, com os dados dela, em qualquer dispositivo, sem entrar no Hydor: útil para um controle que você preenche no celular.

1. Abra a página e clique em **Participação**.
2. **No seu celular** mostra o endereço. Clique no botão de copiar, ou no botão de abrir ao lado dele para testá-lo.
3. Abra o endereço no celular. Para adicioná-lo à tela de início:
    - **iPhone**: abra-o no Safari e depois **Participação** → **Adicionar à Tela de Início**.
    - **Android**: abra-o no Chrome e depois **⋮** → **Adicionar à Tela de Início**.

Na tela de início, a página abre em tela cheia, como um app, com o nome dela. No endereço próprio, ela segue a configuração de tema claro ou escuro do celular.

Qualquer pessoa que tenha o endereço pode abrir a página e alterar o que ela guarda, então compartilhe-o apenas com pessoas em quem você confia para isso. Seu celular também precisa conseguir acessar o endereço do app ([Acessar o app de outro dispositivo](/guide/devices#reach-the-app-from-another-device)).

### Dar um novo endereço a uma página

Se um endereço foi parar onde não devia, substitua-o:

1. Abra a página, clique em **Participação** e depois em **Dar um novo endereço (o antigo deixa de funcionar)**.
2. Confirme **Novo endereço**. O endereço antigo deixa de funcionar na hora, inclusive nas telas de início em que foi adicionado. “A página tem um novo endereço” confirma a alteração.

Adicione o novo endereço à sua tela de início de novo, onde quiser.

## Excluir uma página

Use **Mais** (⋯) → **Excluir** no bloco da página ou na página aberta e confirme. A página vai embora com todas as suas versões, os dados que ela guarda e qualquer cópia publicada dela. O endereço dela deixa de funcionar, e o arquivo dela na pasta do projeto vai para a Lixeira. Excluir esse arquivo em **Arquivos**, por outro lado, apenas tira a página do projeto dela.

O app guarda até 1.000 páginas e slides. O HTML de uma página pode ter até 2 MB; as palavras dos slides, até 3 MB, sem contar as imagens (até 12 MB cada).

## Publicar uma página

Publicar coloca uma página em um link que as pessoas podem abrir sem a senha do app. Use isso para mostrar a alguém um relatório ou uma pequena ferramenta que você criou.

1. Abra a página, clique em **Participação** e depois em **Publicar em um link que outras pessoas possam abrir**.
2. Confira o **Nome** (até 60 caracteres).
3. Confira a **Descrição, onde o link é compartilhado** (a princípio, a própria descrição da página) e a **Imagem social**: **A página como ela aparece** (a imagem dela), **Uma imagem sua** (deste dispositivo) ou **Nenhum**. Elas aparecem quando o link é colado em um chat ou em uma postagem (o og:image dela).
4. Escolha o tipo de link:
    - **Link privado**: um link impossível de adivinhar, então só abre quem receber o link de você.
    - **Link público**: um link legível feito a partir do nome (como `/site/trip-plan/`), para que qualquer pessoa possa encontrá-lo e abri-lo.
5. Clique em **Publicar**. A caixa mostra o link, com botões para copiá-lo e abri-lo. Clique em **Concluído**.

Uma cópia publicada mostra a página como ela está agora, e as versões posteriores também aparecem nela. Ela não guarda dados: o que alguém digitar se perde quando a página for recarregada. Para usar uma página você mesmo no celular, com os dados dela, abra-a no endereço próprio dela ([Usar uma página no celular](#use-a-page-on-your-phone)).

O link começa com o endereço pelo qual você acessa o app, então as pessoas só conseguem abri-lo se puderem acessar esse endereço. Se apenas os seus próprios dispositivos conseguem acessar o app (com o Tailscale, por exemplo), só eles podem abrir o link ([Acessar o app de outro dispositivo](/guide/devices#reach-the-app-from-another-device)).

## Publicar um site a partir de uma pasta

Você também pode publicar um site que um projeto gera, como um app feito com Vite ou um gerador de sites estáticos: a pasta onde a compilação grava os arquivos, com um `index.html` dentro.

1. Abra [Publicados](/published) (pela caixa de busca, ou por **Ver todos os sites publicados** no menu **Participação** de uma página) e clique em **Publicar uma pasta**.
2. Escolha **A pasta**: um site compilado com um `index.html` (`dist/`, `build/` ou `out/` depois da compilação).
3. O **Nome** é preenchido a partir do nome da pasta; mude-o se quiser.
4. Escolha **Link privado** ou **Link público** e clique em **Publicar**.

O site é servido a partir da pasta como ela está no disco, então uma nova compilação aparece na hora, sem precisar publicar de novo. O que pode ser publicado:

- a pasta deve conter um `index.html`.
- não pode ser a sua pasta pessoal, a pasta acima dela, o topo do disco, os dados do próprio app, nem uma pasta dentro de uma pasta oculta (aquela cujo nome começa com um ponto).
- no máximo 5.000 arquivos e 300 MB.
- arquivos e pastas cujos nomes começam com um ponto (`.env`, `.git`) nunca são servidos.

Um endereço dentro do site sem arquivo correspondente e sem extensão de arquivo (`/site/…/about`) recebe o `index.html` do site, para que apps que trocam de página por conta própria continuem funcionando. Se a pasta for movida ou excluída, o link mostra que ela sumiu: publique-a de novo.

### O que um site publicado pode fazer

Um site publicado roda em um projeto isolado só dele, separado do app: sem cookies, sem nada do login ou dos dados do app, e o que ele salva no navegador é esquecido ao recarregar. Ele não tem código de servidor próprio. Pode carregar scripts dos próprios arquivos e de três hospedagens públicas de scripts (jsDelivr, unpkg e cdnjs), e chamar serviços externos por HTTPS. Links privados são mantidos fora dos mecanismos de busca.

Sites compilados que carregam seus arquivos a partir da raiz do endereço (`/assets/…`) não os encontram sob o link do site. Compile-os com caminhos relativos (no Vite, `base: './'`). Um agente que pede para publicar uma pasta assim é avisado para compilá-la de novo antes.

## Quando um agente pede para publicar

Os agentes também podem publicar, mas só com o seu sim. Peça “publique meu site” ou “coloque o plano da viagem no ar”, e o agente mostra um cartão na conversa:

- **Publicar “Trip plan”?**, com o que seria publicado: a página salva, ou a pasta com o número de arquivos e o tamanho.
- **Link privado** ou **Link público** para escolher, com o significado de cada um: “Ele abre em uma sandbox, separada deste app; cancele a publicação quando quiser em Publicados.”.
- **Publicar** e **Agora não**.

Nada é publicado até você clicar em **Publicar**. O agente então recebe uma mensagem com o resultado e o link. O cartão muda para **Publicado “Trip plan”** com o link para copiar ou abrir, para **Não publicado: “Trip plan”** quando você clicou em **Agora não**, ou para **“Trip plan” não foi publicado** com o motivo, quando houve falha.

Um agente pode ter até cinco pedidos de publicação aguardando em uma mesma sessão.

## Ver e cancelar a publicação do que você publicou

[Publicados](/published) lista tudo o que foi publicado, do mais novo para o mais antigo. Cada item mostra seu nome, **Link privado** ou **Link público**, o que ele serve (o título de uma página ou o caminho de uma pasta) e quando foi publicado, com o link para copiar ou abrir.

Para tirar um do ar:

1. Clique em **Cancelar publicação** ao lado dele.
2. Confirme em **Cancelar publicação**. “O link dele deixa de funcionar na hora.” “Publicação cancelada” confirma.

Você pode publicá-lo de novo depois; um link privado será então um link novo. Excluir uma página guardada também cancela a publicação dela. Até 200 sites podem estar publicados ao mesmo tempo.

Sem nada publicado, aparece “Nada publicado”, com **Publicar uma pasta**, que também fica no canto superior direito enquanto **Publicados** está aberto.

## Perguntar a um agente

Os agentes podem ler e alterar o que você guarda, com a sua autorização em um cartão. Algumas ideias para experimentar:

- "Faça para mim um registro de treinos que eu possa usar no celular e guarde no meu projeto Viagem."
- "Escreva os resultados e salve o relatório na pasta de relatórios do meu projeto Tese."
- "Mova minha lista de bagagem para o projeto Viagem."
- "Salvei novos títulos na página da viagem. Use essa versão e acrescente um mapa embaixo deles."
- "Compartilhe meu documento “Tese, capítulo 3” com quem tiver o link, somente para visualização, por uma semana."
- "Dê à conta da Maria acesso de edição ao meu documento “Proposta de bolsa”, para escrevermos juntas."
- "Meu controle de orçamento estava melhor ontem: traga de volta a versão anterior à sua última alteração."
- "O que exatamente você mudou agora há pouco na minha planilha “Orçamento da casa”? Liste as células e depois coloque de volta o mercado de outubro como estava."
- "O que eu registrei esta semana no meu controle de hábitos? Faça um resumo."
- "Renomeie a página “Lista sem título” para “Mudança de casa”."
- "Encontre a planilha em que calculei quanto custa a viagem a Lisboa."
- "Dê à minha página “Plano do jardim” uma descrição dizendo que ela trata dos canteiros elevados e dos dias de rega."
- "Enviei o endereço da minha lista de bagagem para a pessoa errada: dê a ela um novo endereço."
- "Publique o plano da viagem em um link privado" ou "cancele a publicação do site que fizemos semana passada."
- "Deixe os títulos da minha landing page menores no celular e os botões mais arredondados."
- "Na minha página da viagem, transforme a lista de bagagem em uma lista de tarefas, coloque as dicas em um destaque e adicione um sumário no topo."
- "Dê à minha página da lista de leitura uma capa e um livro como ícone."
- "Responda aos comentários da minha página da viagem, faça as alterações que eles pedem e resolva-os."
- "Resolva os comentários do meu relatório do 3º trimestre como sugestões que eu possa aceitar ou rejeitar."
- "Compartilhe meu documento “Capítulo 3” com a Maria para que ela possa comentar, por um mês."
- "Responda aos comentários da Maria sobre a imagem do barco e traga de volta a versão anterior ao momento em que ela salvou por cima."
- "Na minha página de notas, vincule a palavra “orçamento” à minha página Orçamento e defina os blocos de código como Python."
- "Adicione à minha página de livros um banco de dados de lista de leitura, com status e nota, e coloque nele os cinco livros que mencionei."
- "Marque como Em andamento tudo o que vence esta semana no banco de dados de tarefas da minha página da viagem."
- "Adicione ao banco de dados da minha página de orçamento uma coluna de fórmula Total, Preço vezes Quantidade, com uma soma embaixo, e mostre-o como galeria."
- "Preencha a coluna de IA “País” no banco de dados da minha página “Clientes”."
- "Bloqueie minha página “Plano do casamento” para que nada a altere por acidente."
- "Adicione um calendário dos dias da minha página da viagem e um gráfico de barras do orçamento por item."
- "Faça para mim 10 slides para uma palestra sobre o nosso primeiro ano, com um gráfico de vendas e notas do apresentador."
- "Nos meus slides “Plano de lançamento”, deixe todos os títulos mais curtos e adicione um slide de encerramento."
- "Nos meus slides “Plano de lançamento”, altere apenas os slides 3 e 5 e adicione dois slides depois do slide 7."
- "Envie-me os slides “Plano de lançamento” como um arquivo do PowerPoint e a página do relatório como PDF."
- "Abra o quarterly-review.pptx da minha pasta Downloads como slides no meu projeto Trabalho e depois deixe os títulos mais curtos."
- "Nos meus slides “Plano de lançamento”, numere todos os slides, menos o de título, e coloque “Acme · Confidencial” no rodapé de cada um."
- "Coloque um ícone ao lado de cada etapa do slide 3 e a fórmula dos juros compostos no slide 5."
- "Faça do slide 4 uma cópia do slide 3 em que o gráfico se move para a direita e cresce, com Morph entre eles."
- "Responda aos comentários dos meus slides “Plano de lançamento”, faça as alterações que eles pedem e resolva-os."
- "No meu documento da tese, cite estes três DOIs em APA onde couberem e adicione uma bibliografia no final."
- "Adicione uma nota de rodapé a cada figura do meu relatório dizendo de onde vêm os números."
- "Numere as imagens e as tabelas do meu relatório e transforme cada “veja o gráfico abaixo” em uma referência cruzada."
- "Coloque minha proposta em páginas na horizontal, em duas colunas, com RASCUNHO em todas as páginas."
- "Deixe os títulos do meu relatório em Georgia azul-escuro e dê ao texto normal espaçamento entre linhas de 1,5."
- "No slide 4 do meu “Plano de lançamento”, una as etapas com conectores em cotovelo e coloque meu demo.mp4 no slide 6."
- "Adicione um quiz sobre os planetas depois do slide 5 dos meus slides “Espaço” e um slide com a pontuação no final."
- "Deixe meus slides “Plano de lançamento” compatíveis com o PowerPoint e depois envie-me o arquivo do PowerPoint."
- "Envie-me meus slides “Plano de lançamento” como uma única página web que eu possa abrir em qualquer lugar."
- "Coloque uma imagem de um farol ao amanhecer no meu slide de título e tire o fundo do logo no slide 2."
- "Plote os totais mensais da minha planilha “Vendas” no slide 5 dos meus slides “Revisão”, como um gráfico que se move na apresentação."
- "Narre todos os slides do meu “Plano de lançamento” a partir das notas do apresentador, com uma voz calma."
- "Adicione um slide de análise SWOT depois do slide 3 dos meus slides “Plano da padaria”."
- "Transforme meu documento “Plano da padaria” em slides."
- "Corte a foto do slide 2 dos meus slides “Viagem” em formato quadrado e deixe-a mais quente."
- "Limpe o interview.m4a: menos ruído de fundo, uma voz mais clara, as pausas longas mais curtas e volume de podcast."
- "Coloque a minha música “Manhã” que guardei sob o voiceover.mp3, baixinho, com fade out no final."
- "Deixe duas vezes maior a foto antiga do porto que guardei, depois escureça o céu dela com curvas e suavize os verdes."
- "Junte o tram.mp4, a foto do porto e o boat.mp4 em um único vídeo vertical para Reels, com dissoluções cruzadas, um visual quente e legendas do que é dito."
- "Coloque meu logo no canto superior direito do vídeo do barco, abaixe a música enquanto eu falo e uniformize o volume para o YouTube."
- "Encontre uma foto gratuita de um lago de montanha para a capa da minha página da viagem, com o crédito embaixo."
- "Escreva uma carta de apresentação para este anúncio de vaga e guarde-a: eu mesmo vou alterá-la."
- "Escreva para mim um relatório de 20 páginas sobre o nosso primeiro ano, uma seção por vez, para que eu veja chegando."
- "No meu documento “Relatório de campo”, reescreva apenas a seção “Resultados” e adicione um resumo no final."
- "Responda aos meus comentários no documento “Relatório de campo” e resolva os que você tratou."
- "Sugira suas edições ao meu documento “Relatório de campo” em vez de fazê-las, para que eu aceite ou rejeite cada uma."
- "No documento “Orçamento”, aceite as sugestões da Maria e rejeite as do agente."
- "Adicione um sumário e números de página ao meu documento “Notas da tese” e coloque as fórmulas como equações."
- "Assine minha carta de apresentação com a minha assinatura, abaixo de “Atenciosamente”."
- "Assine o contrato de aluguel que está na minha pasta Downloads na linha depois de “Assinatura do locatário” e coloque minhas iniciais ao lado de “Iniciais:” na página 2 do PDF."
- "Na minha planilha “Orçamento da casa”, adicione uma coluna com a participação de cada item no total."
- "Preencha março na minha planilha “Orçamento da casa”: só essas células, deixe o resto como está."
- "Transforme estas notas em um artigo curto em LaTeX, com as equações numeradas."
- "Comece para mim uma tese em LaTeX a partir do modelo de livro, com capítulos para os meus três estudos."
- "Transforme minhas notas em LaTeX em um artigo de conferência IEEE, com os trabalhos relacionados em uma seção própria."
- "Quantas palavras tem o meu artigo em LaTeX, sem as legendas?"
- "Meu artigo em LaTeX não compilou. Verifique se falta algum arquivo do projeto ou se um pacote TeX não pôde ser instalado e diga-me o que corrigir."
- "Responda aos comentários da visualização do PDF do meu artigo em LaTeX, faça as alterações que eles pedem e resolva-os."
- "Ative o Controle de alterações no meu artigo em LaTeX e deixe a introdução mais enxuta, para que eu aceite ou rejeite cada edição."
- "Escreva de novo a seção de método do meu artigo em LaTeX e adicione uma conclusão antes da bibliografia."
- "Na minha tese em LaTeX, coloque cada capítulo em uma pasta chapters e mantenha as linhas \include corretas."
- "Organize a bibliografia do meu artigo em LaTeX: ordene, una as duplicatas, preencha o que os DOIs informam e retire o que nada cita."
- "Organize o código-fonte do meu artigo em LaTeX e alinhe as colunas das tabelas."
- "Crie uma pasta Capítulos no meu projeto Tese e coloque nela os rascunhos dos meus capítulos."
- "Salve esta revisão da literatura no meu projeto Tese."
- "O que eu guardei no meu projeto Tese esta semana? Liste os títulos."
- "Abra meu artigo em LaTeX que está em ~/papers/thesis como um documento LaTeX no meu projeto Tese."
- "Envie-me a planilha “Orçamento da casa” como um arquivo do Excel."
- "Responda aos comentários da minha planilha “Orçamento da casa”, corrija o que eles apontam e resolva-os."
- "Na minha planilha “Vendas”, faça um gráfico da coluna F contra os meses da coluna A, ao lado da tabela."
- "Na minha planilha “Contatos”, adicione uma coluna com o país de cada cidade, usando a função de IA."
- "Faça uma tabela dinâmica da minha planilha “Vendas”: vendas por região e mês, sem a região Oeste."
- "Na minha planilha “Empréstimo”, que taxa de juros faz a parcela mensal ser 500? Coloque-a."
- "Na minha planilha “Orçamento”, dê à célula da alíquota o nome TaxRate, proteja a linha de totais e faça com que ela seja impressa na largura da página."
- "Faça para mim um notebook que mostre em gráfico meus gastos mensais a partir deste CSV, execute-o e guarde-o no meu projeto Trabalho."
- "No meu notebook “Classificador de imagens”, explique o que a célula de treinamento faz e depois faça-a treinar por 20 épocas."
- "Quais imagens eu guardei neste mês? Liste os títulos."
- "Renomeie o vídeo do barco que guardei para “Teste no lago” e escreva a descrição dele de novo."
- "Faça um cartão de aniversário com a imagem do bonde que guardei."
- "Faça para mim um pôster A3 para a nossa festa de rua em 14 de junho, nas cores da minha marca."
- "Faça uma publicação e um story no Instagram anunciando nosso novo horário de funcionamento e envie-me os dois como arquivos PNG."
- "Transforme minha publicação “Promoção de fim de semana” também em uma miniatura do YouTube."
- "Coloque o vídeo do meu produto na minha página “Nova coleção”, tocando sem som atrás do título."
- "Quais sons eu guardei? Liste os títulos e as durações."
- "Guarde as fotos de ~/Downloads/Lisbon no meu projeto Viagem."
- "Desenhe um fluxograma de como tratamos um reembolso, com as decisões em losangos, e guarde-o no meu projeto Trabalho."
- "Faça um organograma da minha equipe a partir desta lista de nomes e funções."
- "Desenhe a arquitetura do nosso app: o app de celular, a API, os workers, o Postgres e o Redis, dentro de uma caixa de nuvem."
- "No meu diagrama “Reembolsos”, adicione uma etapa de conferência do recibo depois de “Dentro de 30 dias?” e pinte as etapas por equipe."
- "Transforme meu documento “Integração” em um diagrama de raias, com uma raia para cada função."
- "Organize meu diagrama “Fluxo de compra” da esquerda para a direita e envie-o para mim como SVG e como arquivo draw.io."
- "Abra o checkout.drawio da minha pasta Downloads como um diagrama no meu projeto Trabalho."
- "Faça para mim um painel com o uso da minha GPU, meus experimentos e o clima em Amherst."
- "Fixe este gráfico no meu painel Loja, em formato largo."
- "Atualize todos os cartões do meu painel Loja e coloque o gráfico de vendas em primeiro."
- "Mantenha o cartão do clima do meu painel Loja atualizado todas as manhãs às 7."
- "O que é atualizado no meu painel Loja, quando e quanto isso custa por mês?"
- "Pare de atualizar o cartão de visitantes e faça o gráfico de vendas ser atualizado nos dias úteis com Padrão."
- "Exporte estes clipes com cortes e dissoluções a 30 quadros por segundo."

- "Abra este PDF de duas colunas como documento e mantenha o estilo do título."
