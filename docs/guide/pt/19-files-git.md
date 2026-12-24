# Arquivos, Git, Terminal e Prévia

Com **Arquivos**, **Git** e **Sistema** na barra de ícones, você pode explorar, encontrar, abrir e editar os arquivos deste computador, adicioná-los a projetos e a novas sessões e pesquisar no conteúdo deles. Também pode executar notebooks Jupyter, fazer commit e push com o Git, abrir pull requests e revisar as alterações de um branch.

Terminais, prévias dos apps web que estão rodando aqui, capturas de tela de antes e depois das alterações de um agente em um deles e uma visão ao vivo de como o computador está (Monitor) também ficam aqui, para que você possa conferir e concluir o trabalho de um agente sem sair do app.

![A página do Git: as alterações de um repositório ao lado do diff de um arquivo, a caixa de commit e Sync](images/files-git.webp)

No Tauri, soltar arquivos em uma área de envio cria cópias. Os originais ficam onde estão.

Os arquivos soltos mantêm seu conteúdo, inclusive os criados na memória. As pastas soltas mantêm os caminhos aninhados e as pastas vazias.

## Abrir o Sistema

Clique em **Sistema** na barra de ícones ou vá para [Sistema](/system). Uma fileira de abas sob o título leva você a cada parte, e cada uma tem o seu próprio endereço:

- A **Visão geral** ([abrir](/system)) mostra o uso de recursos, as sessões ativas, os terminais e as prévias. Veja [A visão geral](#the-overview).
- **Terminal** ([abrir](/terminal)): shells neste computador (veja [Usar o terminal](#use-the-terminal)).
- **Prévia** ([abrir](/preview)): os apps web que estão rodando aqui (veja [Ver um servidor de desenvolvimento na Prévia](#look-at-a-dev-server-with-preview)). Ela aparece apenas nas páginas da própria máquina, não enquanto você olha outra máquina.
- O **Monitor** ([abrir](/system/monitor)) mostra gráficos detalhados e indica quais sessões e processos usam os recursos do computador. Veja [Acompanhar este computador no Monitor](#watch-this-computer-in-monitor).

No celular, o título mostra a parte em que você está (**Sistema / Monitor**): toque nele para ver todas as partes do Sistema, quatro por linha, e toque em uma para ir até ela. Os botões de cada aba (como o de atualizar da Prévia) ficam à direita do título.

Abra **Arquivos** ou **Git** pela barra de ícones. No celular, ambos ficam na gaveta. Você também pode acessar [Arquivos](/files) (veja [Abrir a página Arquivos](#open-the-files-page)) ou [Git](/git) (veja [Ver seus repositórios na página Git](#see-your-repositories-on-the-git-page)). Experimentos também tem um ícone próprio (veja [Experimentos](/guide/experiments)).

## A visão geral

A **Visão geral** mostra o nome do computador, o sistema operacional e há quanto tempo ele está ligado.

Confira o uso do **Processador** (CPU) e da **Memória**, o tráfego de entrada e saída da **Rede** e, quando disponível, o uso da placa de vídeo em **Gráficos**. Pequenos gráficos mostram as mudanças recentes. O indicador de **Disco** mostra o espaço ocupado e livre no disco principal. Clique em um valor para abrir a seção correspondente no **Monitor**.

![Visão geral do sistema com as tendências recentes de uso de recursos, o consumo de CPU e memória por sessão, os terminais abertos e as prévias dos apps web](images/files-git-overview.webp)

Você pode filtrar as listas de sessões, terminais e prévias por nome, pasta ou porta. Clique no título de uma lista para abrir a visualização completa.

- Quando há dados disponíveis, **Sessões** mostra em tempo real o uso de CPU e memória de cada sessão ativa. Clique em uma sessão para abri-la.
- Clique em um terminal para voltar ao shell ou escolha **Novo terminal** para abrir outro.
- A **Prévia** lista os apps web que estão rodando aqui e suas portas. Clique em um app para vê-lo. Quando você muda para um computador remoto, a **Prévia** fica oculta.

## Abrir a página Arquivos

No computador, abra [Arquivos](/files) na barra de ícones à esquerda, logo abaixo de **Sessões**. No celular, abra a página pela gaveta. A página abre onde você parou. No computador, você pode manter várias pastas e arquivos abertos ao mesmo tempo.

- À esquerda, **Locais** reúne os arquivos recentes, as pastas e a lixeira (veja [Locais](/guide/files-git#places)).
- A pasta atual e seu conteúdo (veja [Navegar por uma pasta](/guide/files-git#browse-a-folder)). Clique em **+** para abrir outra aba no mesmo lugar. Enquanto o app estiver aberto, cada aba de pasta mantém o histórico, o filtro, a seleção e a posição de rolagem.

![A página Arquivos com os locais ao lado da pasta aberta](images/files-git-files.webp)

Os botões nas pontas da barra de abas mostram ou ocultam **Locais** à esquerda e o painel de detalhes à direita. Em uma janela estreita, eles se abrem sobre a pasta.

No celular, a pasta ocupa a tela toda. O nome dela, no alto à direita, abre os lugares, a partir da parte de baixo da tela; **‹** com o nome da pasta acima, sob o título, sobe uma pasta, e o botão Voltar do celular volta para a pasta em que você estava antes. Um arquivo abre em uma página própria, com **Voltar**.

Outras formas de chegar lá:

- Clique na pasta sob o título de uma sessão, ou use o menu da sessão (⋯) → **Pasta e código** → **Explorar a pasta**: Arquivos abre nessa pasta.
- Um arquivo que um agente alterou ou entregou a você, ou um link para um arquivo na resposta dele, abre em uma janela sobre a conversa, para você não perder o ponto em que estava.
  - **Abrir em Arquivos** leva o arquivo para a página Arquivos.
  - **Tela cheia** (o ícone de setas) faz a janela ocupar o app inteiro, e **Sair da tela cheia** a traz de volta (o próximo arquivo abre do jeito que você deixou o anterior, neste navegador).
  - ✕ ou Esc a fecha (se você alterou o arquivo sem salvar, ela pergunta antes “Descartar suas alterações?”).
  - O caminho do arquivo aparece acima dele, como na página Arquivos. Uma pasta dentro dele abre na mesma janela, com o arquivo selecionado ali (ela pergunta antes sobre alterações não salvas), e **‹** no alto da janela volta para o arquivo.
  - Veja [Documentos que ele criou ou alterou](/guide/documents-voice#documents-it-made-or-changed-and-file-names-in-its-reply).
- A aba **Arquivos** de um projeto mostra as pastas do próprio projeto (veja [Projetos e conhecimento](/guide/projects)).

## Lugares

- **Ir para uma pasta**: encontre uma pasta pelo nome ou digite o caminho dela (`~/code/shop`); os projetos e as pastas fixadas vêm primeiro. Tab, ou a seta no fim de uma linha, lista as pastas dentro dela.
- **Arquivos recentes**: os arquivos que você abriu recentemente neste navegador, o último primeiro, cada um com a sua pasta. Os que não existem mais indicam isso; **Limpar os que já se foram** os tira da lista.
- **Pasta pessoal**: a sua própria pasta, onde ficam os seus arquivos. A pasta em que as novas sessões começam aparece abaixo dela quando não é a sua pasta pessoal.
- **Fixados**: as pastas que você fixou, as mesmas em todos os dispositivos. Para fixar uma, use o menu dela ou o ⋯ da pasta → **Fixar em Locais**; para desafixá-la, aponte para ela e clique em ✕, ou use **Desafixar de Locais**.
- **Projetos**: a pasta de cada projeto.
- **Sessões trabalhadas em**: as pastas em que sessões trabalharam recentemente.
- **Lixeira**: o que você excluiu (veja [Excluir e restaurar](/guide/files-git#delete-and-put-back)).

Em **Locais**, clique na seta de uma pasta para expandi-la. Use Ctrl+clique (⌘+clique no Mac) ou o botão do meio do mouse para abrir a pasta em outra aba. Solte arquivos sobre uma pasta da lista ou sobre a aba dela.

## Navegar por uma pasta

Use **Voltar** e **Avançar** para percorrer o histórico da aba atual. A barra da pasta também tem os controles a seguir.

- **A pasta acima** (a seta para cima).
- O caminho da pasta, em etapas: uma casa para a sua pasta pessoal, depois **code › shop**; uma pasta fora da sua pasta pessoal começa em **Computador** (`/`).
  - Clique em uma etapa para ir até ela, ou solte linhas sobre ela para movê-las para lá.
  - Um caminho longo recolhe o meio em **…**, que lista as pastas intermediárias.
  - Clique na última pasta ou no lápis, digite um caminho como `~/code` ou `../notes` e pressione Enter. A seta pequena abre **Ir para uma pasta**.
- O campo **Filtrar** restringe a lista pelo nome enquanto você digita. Pressione Enter para pesquisar nomes e conteúdo também nas subpastas (veja [Pesquisar arquivos](/guide/files-git#search-files)).
- **Enviar arquivos** adiciona arquivos a esta pasta (veja [Enviar arquivos e pastas](#upload-files-and-folders)). A seta ao lado de **Nova pasta** abre **Nova**.
- **Nova**: **Nova pasta**, **Novo arquivo**, **Novo notebook**, **Enviar arquivos** e **Enviar uma pasta**. Na aba **Arquivos** de um projeto, ela também cria o que o app cria, dentro do projeto (veja [Arquivos](/guide/projects#files)).
- Alterne entre **Como lista** e **Como blocos, com imagens**. No computador, a página **Arquivos** começa com uma lista. O navegador lembra sua escolha.
- **Mais** (⋯): **Ordenar por** (**Nome**, **Data de alteração**, **Tamanho** ou **Tipo**, e **Ordem inversa**), **Mostrar arquivos ocultos**, **Fixar em Locais**, **Nova sessão nesta pasta**, **Abrir um terminal aqui**, **Copiar caminho**, **Mostrar no Finder**, **Mostrar no Explorador de Arquivos** ou **Mostrar na pasta** (no app para desktop; veja [Trabalhar com arquivos e pastas](/guide/files-git#work-with-files-and-folders)), **Baixar como .zip** e **Atualizar**.

![Uma pasta como lista, com a barra acima dela, duas pastas abertas no próprio lugar e as letras que o git coloca ao lado dos arquivos: U para um arquivo novo, M para um alterado](images/files-git-folder.webp)

Os **blocos** mostram o nome, uma imagem e, para alguns arquivos, uma etiqueta como PDF ou CSV. Passe o ponteiro sobre um bloco para ver o menu ⋯. A imagem depende do tipo de arquivo.

- para imagens, a própria imagem; para vídeos, um quadro;
- para PDFs, a primeira página; para arquivos Word, PowerPoint, Excel e OpenDocument, a primeira página, o primeiro slide ou as primeiras células (ou a imagem que o arquivo traz);
- para arquivos HTML e notebooks Jupyter, a aparência deles quando abertos;
- para arquivos de texto, Markdown, código, CSV e JSON, as primeiras linhas em um bloco que parece papel;
- para qualquer outra coisa, o ícone do tipo dela.

O app desenha essas imagens neste computador com o que tem: ffmpeg para vídeos e imagens, poppler para PDFs, o próprio navegador para documentos e páginas, e o Quick Look no Mac.

Um arquivo que ele não consegue desenhar (um tipo que ele não conhece, sem ferramenta para isso aqui, um arquivo grande demais ou um que deu erro) mostra o ícone do tipo dele, ou as primeiras linhas. As imagens ficam guardadas por 30 dias na pasta de dados do app, então uma pasta a que você volta as mostra na hora; um arquivo alterado ganha uma nova.

**A lista** coloca as pastas primeiro. Nela, as imagens mostram uma pequena miniatura no lugar do ícone. Para cada item, ela mostra o nome, quando foi alterado (“agora há pouco”, “há 5 min”, a hora, se for hoje, “Ontem”, ou a data) e o tamanho. Clique no título de uma coluna para ordenar por ela e, de novo, para inverter a ordem.

Na página **Arquivos**, clique uma vez para selecionar um arquivo ou uma pasta. O painel de detalhes mostra uma prévia. Se for uma página salva, o painel inclui um link para a sessão que a criou, quando disponível.

- Clique duas vezes ou pressione Enter para abrir o item. Em uma tela sensível ao toque, basta tocar uma vez. Na aba **Arquivos** de um projeto, um clique também basta. A seta de uma pasta a expande no lugar.
- Pressione Espaço para abrir a **Visualização rápida** em modo somente leitura. Use as setas para navegar, Enter para abrir o item e Esc para fechar a prévia. Ela mostra até 400 itens de uma pasta e arquivos de texto ou código com menos de 1 MB. Também reproduz áudio e vídeo. Outros arquivos podem aparecer apenas como miniatura ou ícone.
- A barra inferior mostra o número de itens e o tamanho dos arquivos selecionados.
- A lista é atualizada a cada 5 segundos enquanto você a olha, então os arquivos que os agentes criam aparecem sozinhos.

No celular, cada linha mostra o tamanho e a data sob o nome; o botão de busca abre o campo, **Mais** contém **Como lista**, **Como blocos, com imagens** e também **Selecionar vários**, e o botão **+** no canto inferior direito adiciona uma pasta, um arquivo ou envia arquivos.

Cada pasta tem um endereço próprio, então o botão Voltar do navegador volta para a pasta em que você estava. A pasta mostrada é também aquela a que outras partes do app se referem como “a pasta aberta em Arquivos”. Ela é guardada neste navegador, separadamente para cada máquina que você usa (veja [Outras máquinas](/guide/devices#use-other-machines-from-one-app)).

### O que significam as letras ao lado dos arquivos

Dentro de um repositório git (uma pasta cujo histórico o git guarda), os arquivos com alterações desde o último commit trazem uma letra e uma cor:

- **M**: alterado.
- **A**: novo e já adicionado ao git.
- **U**: novo e ainda fora do git.
- **D**: excluído.
- **R**: renomeado.
- **C**: um conflito a resolver.
- **•** em uma pasta: algo dentro dela foi alterado.

## Trabalhar com arquivos e pastas

Toda linha tem um menu. Aponte para a linha e clique em **Mais** (⋯) no fim dela, ou clique nela com o botão direito; no celular, toque no ⋯. Ele contém:

- **Abrir**. No computador, para uma pasta, você também pode escolher **Abrir em nova aba**.
- **Editar a imagem** ou **Editar o vídeo** (uma imagem ou um vídeo): abre no editor de imagens ou de vídeos, onde **Salvar** grava por cima do arquivo (a versão antiga vai para a Lixeira) e **Salvar uma cópia** coloca “nome (edited)” ao lado dele (veja [Editar imagens e vídeos](/guide/library#edit-pictures-and-videos)).
- **Começar uma sessão com ele** (um arquivo; veja [Começar uma sessão com arquivos](/guide/files-git#start-a-session-with-files)), ou **Nova sessão nesta pasta** (uma pasta: a página inicial, com essa pasta escolhida).
- **Adicionar a um projeto** (veja [Adicionar arquivos a um projeto](/guide/files-git#add-files-to-a-project)).
- **Fixar em Locais** ou **Desafixar de Locais** (uma pasta).
- **Renomear** (F2), **Duplicar**, **Mover para** e **Copiar para**.
- **Abrir um terminal aqui** (uma pasta): um novo shell nessa pasta, no painel inferior no computador ou na página Terminal no celular.
- **Copiar caminho**: o caminho completo, para colar onde quiser.
- **Mostrar no Finder** (Mac), **Mostrar no Explorador de Arquivos** (Windows) ou **Mostrar na pasta** (Linux): no app para desktop, para um arquivo ou pasta deste computador, abre o gerenciador de arquivos do próprio sistema com o item selecionado. O nome indica qual deles o seu sistema tem. Não existe no app web, nem para os arquivos de outra máquina.
- **Baixar**, ou **Baixar como .zip** para uma pasta.
- **Excluir** (a tecla Delete).

### Selecionar vários

Para agir em várias coisas de uma vez, selecione-as:

- No computador, clique na caixa no início de uma linha (ela aparece quando você aponta para a linha), use Ctrl+clique (⌘+clique no Mac) para adicionar uma, Shift+clique para selecionar tudo a partir da última selecionada, ou pressione Ctrl+A para selecionar tudo.
- No celular, mantenha uma linha pressionada e depois toque nas outras; ou **Mais** → **Selecionar vários**.

A barra mostra quantos itens você selecionou. Use ⋯ para mover, copiar ou excluir todos juntos. No celular, as ações ficam acima da lista. ✕ limpa a seleção.

### Usar o teclado

Primeiro, clique dentro de uma pasta na página **Arquivos**. No Mac, use ⌘ no lugar de Ctrl e Option no lugar de Alt.

| Teclas | O que fazem |
| --- | --- |
| ↑ ↓ | Ir para a linha acima ou abaixo (com Shift, seleciona ao passar) |
| → ← | Abrir ou fechar uma pasta no lugar; em blocos, o bloco ao lado |
| Enter | Abrir |
| Espaço | **Visualização rápida** |
| Alt+← / Alt+→ | **Voltar** / **Avançar** |
| Ctrl+F / Ctrl+L | **Filtrar** / Editar o caminho da pasta |
| Ctrl+Shift+N | **Nova pasta** |
| Ctrl+X / Ctrl+C / Ctrl+V | **Recortar** / **Copiar** / **Colar** |
| Shift+F10 | Abrir o menu do item |
| Backspace / Alt+↑ | Subir uma pasta |
| Delete | Excluir |
| F2 | Renomear |
| Ctrl+A | Selecionar tudo |
| Esc | Limpar a área de transferência de arquivos, depois a seleção e por fim o filtro |

Digite uma letra para começar a filtrar. Se o navegador usar Ctrl+L, clique no lápis ao lado do caminho.

### Criar um arquivo ou uma pasta

1. Clique em **Nova** → **Nova pasta**, **Novo arquivo** ou **Novo notebook** (no celular, o botão **+**).
2. Digite o nome no campo que aparece na lista e pressione Enter. Esc cancela.

Um arquivo novo está vazio e abre no editor na hora. Um novo notebook se chama `Untitled.ipynb` (`Untitled 2.ipynb` quando esse nome já existe) até você digitar outro nome; ele começa com uma célula de código vazia e abre como notebook. Um arquivo novo cujo nome termina em `.ipynb` também começa como um notebook vazio. Se o nome já existir, o app avisa e não cria nada.

### Renomear ou mover

- **Renomear** transforma o nome em um campo. Enter mantém o novo nome, Esc deixa como estava.
- **Mover para** lista primeiro seus projetos e pastas fixadas, depois as pastas usadas recentemente, com um campo para encontrar qualquer pasta pelo nome ou digitar o caminho dela. Escolha uma, e o arquivo ou a pasta vai para lá. Uma mensagem diz para onde foi, com **Desfazer**.
- No computador, arraste linhas para uma pasta (na lista, em uma etapa do caminho ou entre os locais) para movê-las para lá; arquivos selecionados juntos são movidos juntos. Segure Alt (Option no Mac) ao soltar para copiar em vez de mover.

Uma pasta não pode ir para dentro de si mesma, e mover não substitui nada: se o destino já tiver algo com esse nome, a movimentação é interrompida.

### Duplicar e copiar

- **Duplicar** cria uma cópia ao lado, com “copy” depois do nome (`report copy.pdf`, depois `report copy 2.pdf`).
- **Copiar para** copia para outra pasta, escolhida como em **Mover para**. Se o nome já existir lá, a cópia recebe um nome da mesma forma. **Mostrar** na mensagem abre essa pasta.

Na página **Arquivos**, escolha **Recortar** ou **Copiar**, abra a pasta de destino e escolha **Colar**. Isso funciona entre abas da mesma janela do Hydor e preserva a área de transferência do sistema. Salve as alterações antes de mover o arquivo. Ao recortar, o arquivo só é movido quando você o cola.

### Excluir e restaurar

**Excluir** move o arquivo, ou a pasta com tudo o que há nela, para a lixeira na hora, e uma mensagem avisa com **Desfazer**. Nada se perde até você esvaziar a lixeira.

**Lixeira**, entre os locais, lista o que você excluiu, do mais recente para o mais antigo: cada item com o lugar onde estava, quando saiu e seu tamanho.

- **Restaurar** devolve o item ao lugar onde estava. Se outra coisa tomou o lugar dele desde então, ele volta ao lado, com “copy” depois do nome. Itens excluídos antes de o app guardar de onde vieram pedem uma pasta.
- O **Mais** (⋯) dele tem **Colocar em outra pasta** e **Excluir para sempre**.
- **Esvaziar a lixeira** exclui tudo o que há nela para sempre, depois que você confirma.

A lixeira é uma pasta dentro da pasta de dados do app (por exemplo `~/.hydor/trash`); a página dela diz onde fica. Sua pasta pessoal e a pasta raiz (`/`) não podem ser excluídas. Algo que esteja em outro disco que não o da pasta de dados do app não pode ir para a lixeira: o app pergunta antes “Excluir … para sempre?”.

### Baixar

Um arquivo é baixado como ele mesmo. Uma pasta, ou várias coisas selecionadas juntas, são baixadas como um único arquivo .zip, criado durante o download. Um .zip deixa de fora as pastas `.git` e `node_modules`, e comporta até 4 GB e 65.000 arquivos.

## Adicionar arquivos a um projeto

Um projeto guarda os arquivos dele em sua pasta, e pode trabalhar com outras pastas suas onde elas estão (veja [Projetos e conhecimento](/guide/projects)). Para adicionar a um projeto:

1. Abra o menu de um arquivo ou pasta (ou selecione vários) e clique em **Adicionar a um projeto**.
2. Escolha o projeto, ou **Novo projeto** para criar um para eles primeiro.

Um arquivo é copiado para o topo da pasta do projeto, ou para uma pasta que você escolher dentro dela. Uma pasta não é copiada: ela passa a fazer parte das pastas com que o projeto trabalha, onde está. Uma mensagem diz o que foi adicionado, com **Mostrar**, que abre a aba **Arquivos** do projeto. O que já está no projeto permanece como está.

**Adicionar a um projeto** também fica no **Mais** (⋯) de um arquivo no editor, na janela em que um arquivo abre sobre uma sessão, nos cartões de arquivos que um agente entregou a você e nas imagens que um agente criou.

As sessões que você começar no projeto encontram os arquivos lá: cada uma é informada sobre o que a pasta do projeto contém e com quais outras pastas ele trabalha.

**Escolher uma pasta dentro do projeto.** Clicar em um projeto coloca o item no topo da pasta dele.

Um projeto cuja pasta tem pastas também mostra um botão de pasta no fim da linha dele (**Escolher uma pasta dentro dela**). Ele lista essas pastas:

- Clique em uma para colocar o item lá, ou no › dela (**Mostrar as pastas dentro dela**) para entrar.
- A primeira linha, **Top of** *o projeto* (**Esta pasta** quando você está dentro de uma), escolhe a pasta em que você está, e a linha acima volta um nível.

Você encontra a mesma escolha em **Manter** (no menu **Manter em**), **Manter uma cópia**, **Mover para um projeto** e **Mover para outro projeto**, no menu **Salvar** (▾) do Navegador e no projeto da janela **Nova**. Escolher uma pasta no projeto em que o item já está move o arquivo dele para lá. A mensagem então cita a pasta (“Added notes.pdf to drafts”, “Moved to drafts”).

## Itens mantidos também são arquivos

O que você ou um agente mantém em um projeto (veja [Manter uma página](/guide/library#keep-a-page)) também tem um arquivo próprio na pasta do projeto, com o nome do título. Assim ele aparece em **Arquivos**, no Finder ou no Explorador de Arquivos, e para os agentes que trabalham nessa pasta. O Hydor grava o arquivo de novo depois de cada salvamento, seu ou de um agente.

- Um documento é um arquivo do Word (.docx), uma planilha é um arquivo do Excel (.xlsx), um notebook é um arquivo .ipynb e um diagrama é um arquivo do draw.io (.drawio).
- Slides feitos para a web, o tipo usual, são uma página da web (.html); slides compatíveis com o PowerPoint são um arquivo do PowerPoint (.pptx).
- Uma página, um design ou uma página da web salva é um arquivo .html.
- Um documento LaTeX é um arquivo .tex, ou uma pasta com o nome dele quando tem imagens ou outros arquivos.
- Uma imagem, um vídeo ou um som é um arquivo do seu próprio tipo.

Isso vale também para o que os agentes salvam nas sessões de um projeto. Painéis não têm arquivo, pois seus cartões são dinâmicos, e nada que uma sessão marcada como **Confidencial** mantiver vai para a pasta.

Os itens que você manteve em um projeto antes de o Hydor fazer isso ganham os arquivos logo depois que ele inicia. Um agente pode indicar a pasta dentro do projeto em que um arquivo fica, e um agente que trabalha nessa pasta salva lá. Os agentes são instruídos a alterar um item mantido com as ferramentas que o salvam, e não editando o arquivo dele.

**Abrir um item.** Em **Arquivos** e na aba **Arquivos** de um projeto, o arquivo tem uma etiqueta que diz o que ele é (**Documento**, **Slides**, **Imagem**…).

- Abra o arquivo no editor do Hydor ou na página da imagem, do vídeo ou do áudio para ver versões, comentários e opções de compartilhamento.
- O menu ⋯ dele é o menu de um arquivo (veja [Trabalhar com arquivos e pastas](/guide/files-git#work-with-files-and-folders)); o que pertence ao próprio item, como compartilhá-lo, exportá-lo ou movê-lo para **Nenhum projeto**, fica na página que se abre.
- Se a pasta tiver a etiqueta **LaTeX**, abra a pasta e depois main.tex para editar o documento.

**Alterações feitas fora do Hydor.** Quando você, outro programa (como o Word) ou um script de um agente altera o arquivo, a alteração volta como uma nova versão, que as versões do item mostram como **alterado no arquivo**. Uma imagem, um vídeo ou um som guarda a que era entre suas **Versões anteriores**.

- Se você também o alterou no Hydor nesse meio-tempo, as duas são mantidas como versões, e a do Hydor continua sendo a atual.
- Antes de o Hydor gravar por cima de um arquivo que foi alterado fora, uma cópia dele vai para a Lixeira.
- Um arquivo que o Hydor não consegue ler de volta (o .html de slides feitos para a web, ou um arquivo danificado), ou o arquivo de uma página bloqueada, é mantido ao lado como “*nome* (changed outside Hydor)”, e um arquivo novo é gravado.
- Um arquivo excluído fora do Hydor é gravado de novo na próxima alteração do item. Renomear ou mover o arquivo fora do Hydor conta como excluí-lo: o arquivo que você moveu permanece como um arquivo comum.

**Renomear, mover e excluir.** O vínculo acompanha o arquivo:

- Renomeie ou mova o arquivo em **Arquivos** do Hydor e ele continua vinculado. Quando o título do item muda, o Hydor renomeia o arquivo também, a menos que você mesmo o tenha renomeado. Uma nova extensão (de .docx para .txt, por exemplo) o torna um arquivo comum, e o item ganha um novo na próxima alteração.
- Mova o arquivo para a pasta de outro projeto e o item passa para esse projeto. Mova-o para fora da pasta de todos os projetos e o item sai do projeto.
- Exclua o arquivo em **Arquivos** e o item sai do projeto. O item em si continua existindo, e a caixa de busca o encontra.
- Exclua o item no Hydor, ou mova-o para **Nenhum projeto**, e o arquivo dele vai para a Lixeira. Mova-o para outro projeto e o arquivo dele vai para a pasta desse projeto.
- Exclua o projeto e os arquivos ficam onde estão, como arquivos comuns.

**Uma imagem que você já tinha.** Quando você mantém uma imagem, um vídeo ou um som a partir de um arquivo que já está na pasta do projeto, esse arquivo é usado como o próprio item, sem cópia. O Hydor nunca o move nem o coloca na Lixeira. O que você edita no Hydor é salvo nele, e as versões anteriores são mantidas como em qualquer imagem.

## Começar uma sessão com arquivos

Para fazer uma nova sessão começar com alguns arquivos:

1. No computador, selecione até 20 arquivos ou pastas e escolha **Nova sessão** no painel de detalhes ou na barra inferior. O menu de um arquivo também oferece **Começar uma sessão com ele**. No celular, selecione os arquivos e toque em **Começar uma sessão**.
2. A página inicial abre com os arquivos na caixa de mensagem, marcados como “neste computador”. Remova um arquivo com o ✕ ou use **Anexar arquivos** para adicionar um do seu dispositivo. Escolha a pasta na caixa de mensagem e o agente em **Opções → Agente**.
3. Digite o que fazer com eles e pressione **Início**.

A mensagem informa ao agente os caminhos neste computador. Não é preciso fazer upload. As imagens (PNG, JPEG, GIF e WebP de até 5 MB) também são enviadas ao modelo.

Para trabalhar na pasta atual, limpe a seleção e escolha **Usar pasta**. Você também pode escolher **Nova sessão nesta pasta** no menu de uma pasta.

**Começar uma sessão com ele** também fica no **Mais** (⋯) de um arquivo no editor, na janela em que um arquivo abre sobre uma sessão, nos cartões de arquivos que um agente entregou a você e nas imagens que um agente criou.

## Enviar arquivos e pastas

- Escolha **Enviar arquivos** ou **Nova** → **Enviar uma pasta**. No celular, toque em **+** → **Enviar arquivos** para escolher arquivos ou fotos.
- No computador, arraste arquivos ou pastas inteiras da sua área de trabalho para a pasta, para uma pasta dentro dela ou para um local (“Drop files here to upload them”). Pastas vazias também vão junto.

Os envios aparecem no painel **Envios**, no canto inferior direito: quanto já foi, arquivo por arquivo. **Cancelar** interrompe um, e ✕ tira do painel um envio concluído. Arquivos grandes são enviados em partes de 32 MB.

Antes de qualquer coisa ser enviada, o app verifica se há arquivos com os mesmos nomes nessa pasta. Se algum existir, o painel os lista (“3 already exist”) com três opções:

- **Substituir**: enviar por cima dos existentes.
- **Ignorar existentes**: enviar apenas os novos.
- **Cancelar**: não enviar nada.

## Abrir e editar um arquivo

No computador, cada arquivo abre em sua própria aba. Escolha uma aba de pasta para voltar a navegar. Os últimos 12 arquivos ficam abertos em abas. Feche uma aba com ✕ ou com o botão do meio do mouse. **Arquivos recentes** lista os arquivos que você abriu há pouco.

![Um arquivo aberto no editor: o caminho e as ferramentas acima do texto, e o cursor, a linguagem, a indentação e as quebras de linha abaixo](images/files-git-editor.webp)

Acima do arquivo aparece o caminho dele: uma casa para a sua pasta pessoal (ou **Computador**, para um arquivo fora dela), depois as pastas e, por fim, o nome do arquivo.

- Cada pasta leva a essa pasta na página Arquivos, com o próximo passo do caminho já selecionado.
- “…” lista as pastas do meio quando o caminho é longo (**As pastas do meio**).
- O nome do arquivo o mostra na pasta dele, selecionado (**Mostrar na pasta**).
- No celular, a linha da pasta sob o nome do arquivo abre **Ir para uma pasta**: todas as pastas do caminho e, depois, **Mostrar na pasta**.

O mesmo caminho aparece acima dos arquivos dos editores de [arquivos Word, Excel, CSV e LaTeX](#edit-word-excel-csv-and-latex-files).

O editor numera as linhas, colore o texto conforme a linguagem do arquivo, destaca os pares de parênteses e, no computador, recolhe blocos e sugere complementos enquanto você digita. Tab indenta.

Para salvar, clique em **Salvar** (o botão se acende quando você altera algo) ou pressione Ctrl+S (⌘S no Mac). Um ponto ao lado do nome do arquivo indica que há alterações não salvas.

- O app as mantém enquanto estiver aberto: vá para a aba de outro arquivo e volte, e o arquivo estará como você o deixou, com o histórico de desfazer, o cursor e a posição.
- Um ponto na aba do arquivo indica que há alterações não salvas. Ao fechar uma aba assim (com o ✕ ou com um clique do meio), ou ao sair do arquivo com **Voltar** no celular, aparece **Salvar as alterações?**: **Salvar**, **Não salvar** ou **Cancelar**.
- Recarregar ou fechar a página perde o que não foi salvo, e o navegador pergunta antes.
- Um arquivo cujas linhas terminam no estilo do Windows (CRLF) é salvo do mesmo jeito, sem ser convertido para o outro.

### As ferramentas do editor

No computador, a barra acima do arquivo mostra o caminho dele e estes botões:

- **Prévia** (arquivos Markdown): o arquivo como ele é lido, com títulos, tabelas, as imagens dele (de ao lado do arquivo) e links para outros arquivos. Clique de novo para editar. Os arquivos Markdown abrem primeiro na prévia.
- **Mostrar como página** (arquivos HTML): executa a página em um quadro isolado do app, capaz de carregar os arquivos que estão ao lado dela. Os arquivos HTML abrem primeiro como página. O link da página dura uma hora; depois disso, abra o arquivo de novo.
- **Alterações desde o último commit**: as diferenças do arquivo em relação ao último commit, com as linhas adicionadas em verde e as removidas em vermelho. Mostra “Nenhuma alteração” quando o arquivo é igual ao último commit ou não está em um repositório git. Ir para **Prévia** ou **Alterações** e voltar deixa o texto como estava, com o histórico de desfazer, o cursor e a posição.
- **Quebra de linha**: quebra as linhas longas em vez de rolar para o lado. A escolha fica salva.
- **Perguntar**: pede a um agente que altere o arquivo ou pergunta algo sobre ele ([abaixo](#ask-an-agent-about-the-file)).
- **Terminal nesta pasta**: um novo shell na pasta do arquivo.
- **Baixar**.
- **Mais** (⋯): **Encontrar**, **Substituir**, **Ir para a linha**, **Perguntar sobre a seleção** e **Atalhos de teclado**; depois **Começar uma sessão com ele**, **Adicionar a um projeto**, **Mostrar na pasta**, **Mostrar no Finder**, **Mostrar no Explorador de Arquivos** ou **Mostrar na pasta** (no app para desktop) e **Copiar caminho**.
- **Salvar**.

Para encontrar texto no arquivo, pressione Ctrl+F (⌘F no Mac) com o cursor nele: uma barra de busca abre no alto, com substituição (Ctrl+H, ou ⌘⌥F no Mac). Ctrl+G (⌘⌥G no Mac) vai para uma linha.

Clique com o botão direito no texto (ou pressione a tecla de menu ou Shift+F10 para abrir o menu no cursor) para ver **Recortar**, **Copiar**, **Colar**, **Selecionar tudo**, **Encontrar**, **Substituir**, **Ir para a linha** e **Perguntar sobre a seleção**, que abre o [Perguntar](#ask-an-agent-about-the-file) com as linhas escolhidas citadas nele. **Mais** → **Atalhos de teclado** lista todas as teclas.

A faixa sob o texto mostra onde o cursor está (**Ln 12, Col 5**, com quantos caracteres estão selecionados; clique nela para ir a uma linha), a linguagem do arquivo, a indentação dele (**Espaços: 2**, **Espaços: 4**, **Tabs**: lida do arquivo; clique para escolher outra para o que você digitar a seguir), **LF** ou **CRLF** (como as linhas do arquivo terminam; clique para salvá-lo com a outra) e **Quebrar** ou **Sem quebra** (clique para alternar).

No celular, a barra mostra **Voltar**, o nome do arquivo sobre a pasta dele, **Prévia** ou **Mostrar como página**, **Perguntar a um agente** (✨), **Salvar** (depois que você altera algo) e **Mais** (⋯).

**Mais** reúne **Encontrar**, **Ir para a linha**, **Perguntar sobre a seleção**, **Quebra de linha**, **Alterações desde o último commit**, **Terminal nesta pasta**, **Baixar**, **Começar uma sessão com ele**, **Adicionar a um projeto**, **Mostrar na pasta**, **Mostrar no Finder**, **Mostrar no Explorador de Arquivos** ou **Mostrar na pasta** (no app para desktop) e **Copiar caminho**.

Os celulares quebram as linhas longas, a menos que você desative **Quebra de linha**.

### Perguntar a um agente sobre o arquivo

Clique em **Perguntar** na barra do editor (✨ no celular) e diga o que deve mudar (“Encontre e corrija os bugs”, “Adicione um resumo no início”) ou faça uma pergunta sobre o arquivo. O painel abre ao lado do arquivo (sobre ele, em uma tela estreita), com exemplos para começar, e mostra o agente e o modelo que você escolheu por último na página inicial.

- As alterações não salvas são salvas primeiro, para que o agente trabalhe nelas.
- O agente começa na pasta do arquivo, sabe a qual arquivo você se refere e altera esse arquivo por conta própria. Você vê cada alteração chegar ao editor assim que é escrita, com as linhas alteradas coloridas por um instante e a sua posição no arquivo mantida.
- A conversa continua no painel: escreva de novo para pedir mais. **Um novo pedido** recomeça, e **Abrir como sessão** abre a conversa por inteiro; ela também fica nas suas sessões. No celular, **Ver o arquivo** recolhe o painel para você ver o arquivo, e a barra na parte de baixo o traz de volta.
- O painel continua aberto enquanto você alterna entre as abas dos arquivos, cada uma com a própria conversa.
  - Funciona do mesmo jeito nos editores de Word, Excel, CSV e LaTeX e nos notebooks, nos quais o agente altera as células e mantém as saídas das outras.
  - Em um PDF, o agente o lê e responde, e você pode perguntar sobre uma passagem, uma equação ou uma figura que escolheu nele ([Perguntar sobre uma parte de um PDF](#ask-about-a-part-of-a-pdf)).
  - Como em [perguntar a partir de um editor](/guide/library#change-it-by-asking-an-agent), o modelo e as permissões lembrados do agente continuam como estavam.

### Editar um arquivo em conjunto, ao vivo

Um arquivo de texto é editado ao vivo por todos que o têm aberto ao mesmo tempo:

- você;
- pessoas com uma conta no seu Hydor (veja [Dar contas próprias a outras pessoas](/guide/app#give-other-people-accounts-of-their-own));
- pessoas que abriram um link de edição do arquivo ou da pasta dele (veja [Compartilhar um arquivo ou uma pasta](#share-a-file-or-a-folder)).

O cursor e as palavras selecionadas de cada pessoa aparecem na cor dela, com o nome, e o que uma digita aparece nos editores das outras à medida que é digitado. Uma barra no topo mostra quem está lá, com **Sincronização ao vivo conectada** enquanto a conexão está ativa e **Reconectando…** enquanto ela volta. O que um agente escreve no arquivo também aparece ao vivo.

O arquivo no disco só muda quando alguém pressiona **Salvar** (não há salvamento automático no disco), e as outras pessoas então o veem salvo, sem aviso de “alterado no disco”. [LaTeX](/guide/library#edit-together-live), documentos, planilhas, slides e diagramas na Biblioteca são editados ao vivo do mesmo jeito, mas se salvam sozinhos.

### Compartilhar um arquivo ou uma pasta

Para deixar alguém ler, ou editar, um arquivo ou uma pasta sua, sem dar acesso a mais nada: no editor de um arquivo, clique em **Compartilhar com pessoas** (o botão de compartilhar na barra do topo, ou no menu **Mais**), ou escolha **Compartilhar…** no menu do arquivo ou da pasta, na pasta.

A janela de compartilhamento é a mesma de [um projeto](/guide/projects#share-a-project-with-people): crie um link para uma **Pessoa específica** (o nome dela) ou para **Qualquer pessoa com o link**, escolha por quanto tempo ele vale e, se quiser, uma **Senha (opcional)**.

- **Somente visualização**: a pessoa navega (em uma pasta), vê e baixa o que você compartilhou. Não pode alterar nem enviar nada.
- **Editar**: a pessoa também edita os arquivos de texto, ao vivo com quem mais o tiver aberto (os arquivos de texto de uma pasta, ou o arquivo em questão).

Somente você e as contas de administrador podem compartilhar arquivos e pastas. Não há papel de comentário para arquivos.

O que um visitante recebe:

- Um visitante vê apenas o que você compartilhou, nunca a pasta acima nem os seus outros arquivos.
- Arquivos e pastas ocultos (os que começam com um ponto, como `.git`) ficam fora do link de uma pasta.
- Um arquivo com mais de 10 MB não é aberto para edição.
- Se o arquivo ou a pasta for excluído, os links deixam de funcionar.

Além do papel do link, **Contas do Hydor** na janela dá a uma conta do seu Hydor acesso a ele, como em um projeto.

### Quando o arquivo muda enquanto você o tem aberto

Agentes e terminais alteram arquivos o tempo todo. A cada poucos segundos (a cada segundo enquanto um agente trabalha), o editor verifica o arquivo:

- Sem alterações não salvas, ele insere a nova versão sozinho, onde você está lendo: só as linhas que mudaram mudam, coloridas por um instante.
- Com alterações suas não salvas, uma barra diz “O arquivo foi alterado no disco desde que você o abriu.”. Escolha **Recarregar (descartar a minha)** para ficar com a nova versão, ou **Sobrescrever com a minha versão** para salvar a sua por cima dela.

```mermaid
flowchart TD
  A[O editor verifica o arquivo a cada poucos segundos] --> B{Alterações suas não salvas?}
  B -- Não --> C[A nova versão entra sozinha, com as linhas alteradas coloridas]
  B -- Sim --> D[Uma barra diz que o arquivo foi alterado no disco]
  D --> E[Recarregar e ficar com a nova versão]
  D --> F[Sobrescrever e salvar a sua por cima]
```

Salvar nunca sobrescreve uma versão mais nova sem fazer essa pergunta.

### Arquivos que o editor não edita

- Arquivos com mais de 10 MB: “O arquivo é grande demais para ser editado aqui”. Baixe-o ou abra-o em um terminal. (Notebooks podem ter até 40 MB.)
- Arquivos binários (tudo que não é texto): “Arquivo binário”. Baixe-o para abri-lo no seu dispositivo.
- Outros tipos abrem em um visualizador próprio:
  - Arquivos Word, Excel, CSV e LaTeX abrem em editores próprios (a próxima seção).
  - Arquivos Parquet, Arrow, Feather e JSON Lines, e arquivos CSV e TSV com mais de 1 MB, abrem como tabelas ([Ver arquivos de dados como tabelas](#look-at-data-files-as-tables)).
  - Imagens, PDFs, vídeos, áudios e outros documentos do Office aparecem como prévias ([Ver imagens, PDFs, documentos e páginas da web](#see-images-pdfs-documents-and-web-pages)).

## Editar arquivos Word, Excel, CSV e LaTeX

Estes arquivos abrem nos editores próprios do app (o [editor de documentos](/guide/library#documents) e os parecidos com ele), e salvar grava o mesmo arquivo de novo, no formato original:

- **Documentos do Word** (.docx) abrem no editor de documentos, como no Word ou no Google Docs, em uma folha do tamanho do papel deles.
- **Arquivos do Excel** (.xlsx), **CSV** e **TSV** abrem no editor de planilhas, com suas abas e fórmulas funcionando (e, em um arquivo do Excel, os filtros, a formatação condicional, as listas suspensas e caixas de seleção, as células mescladas, as notas e os gráficos). Um arquivo CSV ou TSV com mais de 1 MB abre como [tabela](#look-at-data-files-as-tables).
- **Arquivos LaTeX** (.tex) abrem no editor de LaTeX, com o código-fonte ao lado das páginas já compostas.
  - Os arquivos que o documento lê (capítulos incluídos com `\input`, a bibliografia) abrem junto com ele, e a composição considera o restante da pasta (imagens, estilos e dados), que o TeX lê, mas nunca altera.
  - Um capítulo abre o documento ao qual pertence (o que ele indica com `% !TEX root = …` ou como subarquivo; na falta disso, o que está na mesma pasta, ou uma ou duas pastas acima, e que o lê).
  - Com o capítulo aberto, os arquivos do documento aparecem na [árvore de arquivos](/guide/library#the-files-tree): os arquivos que ele lê, em suas pastas e, em cinza, o que o TeX usa da pasta como está (imagens, estilos e classes, dados), apenas para consulta; para alterá-los, use **Arquivos**.
  - Em uma tela estreita, **Arquivos** acima do código-fonte abre a árvore.
  - Os comentários funcionam como em [documentos LaTeX](/guide/library#latex-documents): um arquivo guarda só o texto, então o app mantém os comentários ao lado dele, pelo caminho do arquivo, e eles são salvos com **Salvar**.
  - Eles acompanham o arquivo (ou a pasta dele) quando você o renomeia ou move por aqui, e um agente [consultado sobre o arquivo](#ask-an-agent-about-the-file) os lê, responde e resolve, com as respostas aparecendo conforme chegam.
  - **Resolver com IA**, em um comentário ou no topo de **Comentários**, envia os comentários a esse agente na hora ([Resolver comentários com IA](/guide/library#resolve-comments-with-ai)).
  - **Comparar versões** serve para documentos LaTeX que o app mantém (criados com **Nova** → **LaTeX**, ou por um agente), não para um arquivo .tex em uma pasta.

Altere como no [editor de documentos](/guide/library#documents) e clique em **Salvar** na barra inferior, ou pressione Ctrl+S (⌘S no Mac); **Descartar** volta o arquivo ao estado em que estava.

A barra acima mostra o caminho do arquivo, **Perguntar** ([perguntar a um agente](#ask-an-agent-about-the-file)), **Baixar** e **Mais** (⋯):

- **Editar como texto** (arquivos CSV, TSV e LaTeX), **Mostrar como tabela** (arquivos CSV e TSV) ou **Mostrar como prévia** (arquivos Word e Excel) mostra o arquivo dessa forma, com um botão na barra para voltar ao editor.
- As opções da página Arquivos: **Começar uma sessão com ele**, **Adicionar a um projeto**, **Mostrar na pasta**, **Mostrar no Finder**, **Mostrar no Explorador de Arquivos** ou **Mostrar na pasta** (no app para desktop) e **Copiar caminho**.

Um arquivo aberto em uma linha, a partir de uma busca, abre como texto.

O que o salvamento mantém do arquivo:

- **CSV e TSV**: as linhas e células que você não alterou mantêm o texto exatamente como estava, e o arquivo mantém o separador, as aspas e as quebras de linha. Um arquivo CSV guarda os valores de uma única planilha: se você adicionou fórmulas, abas ou formatação, o primeiro salvamento pergunta antes, e as fórmulas são salvas como os valores que resultam delas.
- **LaTeX**: apenas os arquivos que você alterou são gravados, cada um com as suas próprias quebras de linha. Um arquivo que você adiciona no editor vai para a pasta; um que você exclui vai para a [Lixeira](#delete-and-put-back).
- Os arquivos **Word e Excel** são gravados de novo a partir do que o editor guarda.
  - Os comentários, as alterações controladas, as equações, o sumário, o cabeçalho e o rodapé de um arquivo Word são mantidos, assim como os filtros, a formatação condicional, as listas suspensas e caixas de seleção, as células mescladas, as notas, os comentários e os gráficos de um arquivo Excel.
  - Quando um arquivo tem algo que o editor não guarda (notas de rodapé, gráficos ou um cabeçalho com imagem ou tabela em um arquivo Word; imagens, formas, tabelas dinâmicas, tabelas formatadas, hiperlinks, intervalos nomeados, macros ou linhas agrupadas em um arquivo Excel), uma barra acima avisa: "Saving replaces the file without what this editor does not keep", e diz quais itens.
  - O primeiro salvamento pergunta antes de substituir o arquivo, e **Salvar como cópia**, nessa barra, grava as suas alterações em um novo arquivo ao lado dele (“relatório (editado).docx”).
  - Na primeira vez que você salva um arquivo Word ou Excel, o arquivo como estava vai para a [Lixeira](#delete-and-put-back), onde **Restaurar** o traz de volta ao lado do novo.
- Um arquivo longo demais para o editor mostra o começo, só para leitura: **Editar como texto** ou **Mostrar como prévia** mostra tudo.

Quando um agente ou um terminal altera o arquivo enquanto ele está aberto, o editor adota a nova versão se você não alterou nada, ou pergunta, como faz o editor de texto: **Recarregar (descartar a minha)** ou **Sobrescrever com a minha versão**.

Arquivos do PowerPoint, arquivos mais antigos do Office (.doc, .xls, .ppt), arquivos OpenDocument, RTF e EPUB aparecem como prévia, como explica a próxima seção.

## Ver arquivos de dados como tabelas

Arquivos Parquet, Arrow e Feather, JSON Lines, CSV e TSV abrem como tabela no visualizador de arquivos, na página Arquivos e na janela em que um arquivo abre durante uma sessão: arquivos terminados em .parquet, .arrow, .arrows, .feather, .jsonl, .ndjson, .csv ou .tsv. Os arquivos de dados dos conjuntos de dados do Hugging Face abrem da mesma forma.

![Um arquivo JSON Lines como tabela: o tipo, as linhas e o tamanho acima dele, a caixa de busca e Filtrar, e os controles de página abaixo](images/files-git-table.webp)

Um arquivo CSV ou TSV de até 1 MB abre primeiro no [editor de planilhas](#edit-word-excel-csv-and-latex-files), com **Mostrar como tabela** em **Mais** (⋯). Um arquivo maior abre como tabela, com **Editar como planilha** e **Editar como texto** em **Mais** (⋯).

- **Um arquivo grande abre na hora.** O Hydor lê uma página de linhas por vez, e só as colunas exibidas, nunca o arquivo inteiro: um arquivo Parquet de 1 GB mostra as primeiras linhas em uma fração de segundo.
  - Um arquivo JSON Lines, CSV ou TSV também mostra as primeiras linhas na hora, e é contado em segundo plano (“cerca de 5.000.000 linhas · contando…”).
  - A linha acima da tabela diz o que é o arquivo: o tipo, como está compactado, as linhas e colunas e o tamanho.
  - Escolha 50, 100 ou 250 linhas por página; as setas abaixo vão para a primeira, a anterior, a próxima e a última página, e **Ir para a linha** pula para uma linha.
- **Ordenar**: clique no nome de uma coluna: crescente, depois decrescente, depois sem ordem de novo. O ⋯ no título de uma coluna tem as mesmas opções e **Ocultar esta coluna**.
- **Filtrar** com a caixa de busca, que mantém as linhas em que qualquer coluna contém suas palavras, e com **Filtrar**: escolha uma coluna, o que pedir dela (para números “≥”, para datas “é em ou depois de”, para texto “contém”) e um valor.
  - Cada filtro aparece como uma etiqueta acima da tabela, com um ✕ para removê-lo, e uma linha precisa passar por todos eles.
  - Ordenar e filtrar leem o arquivo todo em segundo plano: uma barra fina acima da tabela e “Lendo o arquivo… 42%” mostram até onde foi, e um filtro mostra suas linhas conforme são encontradas (“≥ 1.203 linhas correspondem” até terminar).
  - Uma tabela com mais de um milhão de linhas mostra apenas as primeiras 10.000 linhas na ordem escolhida, e avisa isso.
- **Colunas** abre um painel com o tipo de cada coluna, quantos valores estão vazios, quantos são diferentes e um pequeno histograma dos números ou datas, ou dos valores mais comuns quando ela contém palavras.
  - Abra uma coluna para ver o menor valor, o maior e a média.
  - Um arquivo com mais de 3.000.000 de linhas é lido em parte (espalhada por um arquivo Parquet ou Arrow, as primeiras linhas de um arquivo de texto), e a coluna avisa isso.
  - **Colunas exibidas** escolhe as colunas da tabela; uma tabela com mais de 40 começa com as 40 primeiras.
- Os **valores aninhados**, as listas e os registros em arquivos Parquet, Arrow e JSON Lines, aparecem dobrados em uma linha: `{3}` ou `[5]` para o número de partes, e depois as primeiras delas.
  - Clique em uma célula para lê-la por inteiro: um valor aninhado abre como uma árvore que você dobra e desdobra, **Copiar** o copia, e **Mostrar só este valor** ou **Ocultar este valor** adiciona um filtro.
  - Textos com mais de 1.000 caracteres são cortados na tabela.
- **Perguntar sobre estes dados** (acima da tabela) começa uma sessão com o arquivo anexado. A caixa de mensagem começa com as linhas e colunas do arquivo e os filtros que você tinha ativados, para você continuar a partir daí.

A tabela acompanha o arquivo: quando um agente ou um programa o grava, ele é lido de novo.

As colunas de um arquivo JSON Lines vêm das linhas tiradas do começo e do restante dele (uma chave que só aparece depois não vira coluna), e os nomes de um CSV vêm da primeira linha e os tipos, das primeiras 500 linhas.

Arquivos Feather versão 1, um arquivo Arrow mantido como um único lote de registros de mais de 768 MB, arquivos de texto compactados (.gz, .zst) e um arquivo .json que seja uma única lista não abrem como tabelas: o arquivo abre como antes, ou a tabela diz por que não pode abrir.

## Ver imagens, PDFs, documentos e páginas da web

O visualizador de arquivos mostra os arquivos como eles são:

- **Imagens** (PNG, JPEG, GIF, WebP, SVG, ICO, BMP, AVIF): mostradas inteiras, sobre um fundo quadriculado onde são transparentes. **Editar** no topo abre uma delas no editor de imagens ([Editar imagens e vídeos](/guide/library#edit-pictures-and-videos)).
- **PDFs**: os PDFs locais abrem no leitor do Hydor em todos os dispositivos, inclusive no painel ao lado da conversa de uma sessão.
  - Por padrão, as páginas abrem em 50% da largura de leitura disponível e rolam continuamente.
  - Digite um número de página para ir até ela, ou use **Página anterior** e **Próxima página** para percorrer o PDF.
  - Selecione a porcentagem de zoom para abrir **Exibir**, com **Rolagem contínua**, **Página única**, **Ajustar à página** e **Ajustar à largura**. No celular ou tablet, você também pode usar o gesto de pinça ou tocar duas vezes para dar zoom.
  - Use **Destacar** para marcar trechos e guardar anotações (veja [Ler e destacar um PDF](#read-and-highlight-a-pdf)) ou **Preencher e assinar** para preencher e assinar o PDF (veja [Preencher e assinar um PDF](#fill-in-and-sign-a-pdf)).
  - Use **Abrir o PDF** na barra de leitura para abrir o original em uma nova aba, onde você pode seguir os links do PDF ou imprimi-lo.
- **Vídeo** (MP4, WebM, MOV e M4V; MKV e OGV onde o seu navegador os reproduz): no player do próprio app (veja [Assistir a um vídeo](#watch-a-video) abaixo); **Editar** no topo abre um vídeo MP4, MOV, M4V ou WebM no editor de vídeo. **Áudio** (MP3, WAV, OGG) toca no próprio lugar.
- **Documentos do Office**: PowerPoint (.pptx, .ppt), arquivos mais antigos do Word e do Excel (.doc, .xls e semelhantes), OpenDocument (.odt, .ods, .odp), RTF e EPUB; e arquivos Word (.docx) e Excel (.xlsx) por **Mais** (⋯) → **Mostrar como prévia** nos respectivos editores. Um seletor no topo escolhe a visualização:
  - **Slides** (arquivos do PowerPoint: .pptx e suas variantes com macro, de apresentação e de modelo): cada slide como ele é, desenhado como o editor de slides desenha, com suas imagens, formas, tabelas, gráficos e fundo no lugar, o número acima dele e as notas do apresentador abaixo.
    - Quando este computador não tem uma fonte usada pela apresentação, o texto de uma caixa que precisa de mais espaço do que tem fica um pouco menor, para que nada seja cortado.
  - **Páginas**: o documento como o LibreOffice o organiza, página por página (“Laying out the pages…” na primeira vez). Esta visualização só existe quando o LibreOffice está instalado neste computador, e não para livros EPUB.
  - **Texto**: o texto, as planilhas e os slides como o app os lê.

  Um arquivo do PowerPoint abre em **Slides**, também no celular. Os outros documentos abrem em **Páginas** quando o LibreOffice está instalado, mas os celulares começam em **Texto**, que rola e dá zoom melhor ali.

  Se os slides de uma apresentação não puderem ser desenhados, ela abre em **Texto** e diz por quê. Se um documento não puder ser lido, aparece “No preview for this file”: baixe-o em vez disso.
- **Markdown** e **HTML**: veja **Prévia** e **Mostrar como página** acima.

**Baixar** está sempre na barra.

### Assistir a um vídeo

Um vídeo abre no player do próprio app, que preenche o visualizador:

- **Reproduzir e pausar**: o botão redondo no meio, o botão no canto inferior esquerdo, um clique na imagem ou a barra de espaço (K também funciona). Um clique duplo na imagem preenche a tela.
- **Percorrer o vídeo**: arraste ao longo da barra na parte inferior, ou clique em um ponto dela; ao deixar o ponteiro sobre a barra, aparece o tempo naquele ponto, e a parte mais clara é o que já foi carregado.
  - ← e → avançam ou voltam 5 segundos, J e L 10 segundos, e Home e End vão para o início e o fim.
  - 0 a 9 pulam para aquele décimo do vídeo, e , e . avançam um quadro por vez enquanto o vídeo está pausado.
- **Som**: o alto-falante silencia e reativa o som (M). No computador, deixe o ponteiro sobre o alto-falante para ver um controle de volume; ↑ e ↓ também mudam o volume.
- **Velocidade**: o botão **1×** escolhe de 0,5× a 2× (**Normal** é 1×).
- **Repetir** reproduz o vídeo de novo desde o início toda vez que ele termina, **Imagem em imagem** mantém o vídeo tocando em uma janela pequena sobre todo o resto (onde o seu navegador oferece isso), **Baixar** salva o arquivo, e **Tela cheia** (F) preenche a tela; o mesmo botão, ou Esc, volta ao normal.
- Os controles desaparecem enquanto o vídeo toca e voltam quando você move o ponteiro. O player lembra o seu volume e a sua velocidade para o próximo vídeo.
- **No celular**: toque na imagem para mostrar ou ocultar os controles, e toque duas vezes no lado esquerdo ou direito dela para voltar ou avançar 10 segundos. No iPhone, a tela cheia usa o player de vídeo do próprio celular.
- Um vídeo que o seu navegador não consegue reproduzir (arquivos MKV e AVI costumam usar codecs que os navegadores não têm) mostra “This video can’t play here”, com **Baixar** para assisti-lo em um app de vídeo.

## Preencher e assinar um PDF

Abra um PDF e toque em **Preencher e assinar** na parte de cima (no celular, a caneta ao lado do nome). As páginas aparecem como papel, com os campos do formulário em azul-claro sobre elas:

- **Campos**: digite em uma caixa de texto, marque uma caixa de seleção, escolha um botão de opção, a opção de uma lista suspensa ou as opções de uma lista. Um campo que o formulário bloqueia (somente leitura, ou bloqueado por uma assinatura digital que já está no arquivo) não pode ser alterado.
- **Um clique na página** coloca ali o que a barra de ferramentas tem selecionado: **Texto** (uma caixa para digitar, o padrão), **Marca de verificação**, **X** ou **Data** (a data de hoje, que você pode alterar). Clique em um espaço em branco após o outro: cada clique começa o seguinte. É assim que você preenche um formulário que tem apenas linhas e caixas impressas, ou um formulário digitalizado.
- **Assinatura** coloca na página uma das suas assinaturas salvas com um toque, ou uma que você desenha, digita ou envia ali mesmo (marque **Guardar para depois** para salvá-la; veja [Assinaturas](/guide/library#signatures)). O campo de assinatura do próprio formulário diz **Assine aqui**: toque nele, e a assinatura vai para a caixa.
- **Mover e redimensionar**: arraste uma marca de verificação, um X ou uma assinatura para movê-los, e o canto azul para redimensioná-los. Uma caixa de texto se move pela alça à esquerda, e **A−** e **A+** sobre ela deixam as palavras menores ou maiores. A lixeira sobre cada um deles, ou a tecla Delete, remove o item.
- **Zoom**: use o gesto de pinça no celular ou no tablet; no computador, Ctrl com a roda do mouse, ou Ctrl+= e Ctrl+−. **Ajustar à largura** (ou Ctrl+0) volta ao normal.

**Salvar** grava uma cópia ao lado do arquivo, “nome (filled).pdf”, e a abre. A seta ao lado tem **Salvar uma cópia ao lado** e **Substituir o arquivo**, cuja versão antiga vai para a [Lixeira](#delete-and-put-back). **Fechar** sai sem salvar, perguntando antes se você alterou algo.

Os campos guardam seus valores como campos do próprio formulário, de modo que qualquer leitor de PDF os mostra e eles ainda podem ser alterados lá, em fontes que comportam suas palavras (grego e chinês também). O que você colocou é desenhado nas páginas. Os bytes do arquivo original permanecem como estavam, com as alterações acrescentadas depois deles, portanto:

- um PDF com **assinatura digital** continua válido quando você apenas preenche os campos. Texto, marcas ou uma assinatura colocados nas páginas aparecem em outros leitores como uma alteração feita após a assinatura;
- um PDF **protegido** pelo proprietário (abre sem senha, mas limita alterações) só é preenchido até onde ele permite. Um que exige senha para abrir não pode ser preenchido aqui.

O que não é possível fazer:

- **Formulários XFA** (feitos com o Adobe LiveCycle Designer, muitas vezes por governos): os campos só podem ser preenchidos no Adobe Acrobat ou no Reader. Você ainda pode digitar e assinar nas páginas deles.
- **Formulários digitalizados** não têm campos nem palavras para localizar: seu texto e suas marcas ficam onde você clicar.
- Uma assinatura desenhada é uma imagem da sua assinatura, não uma assinatura digital que comprova quem assinou.
- Nada aqui remove palavras de um PDF de forma definitiva. Caixas brancas, que os agentes podem colocar sobre palavras, só as escondem aos olhos: as palavras continuam no arquivo.

Os agentes também preenchem, escrevem e alteram PDFs, com suas próprias ferramentas: veja [Documentos, imagens, vídeos e voz](/guide/documents-voice#pdfs).

## Ler e destacar um PDF

No leitor de PDF, toque em **Destacar** na parte de cima (o ícone de marcador no celular). Você pode selecionar palavras diretamente na página. Um PDF que você já destacou no Hydor abre com **Destacar** ativo, para que suas anotações estejam lá quando você voltar. **Fechar Destacar** leva você de volta à leitura.

- **Destacar palavras**: selecione-as com o mouse ou, no celular, mantenha uma palavra pressionada e arraste as alças. Uma barra pequena aparece:
  - Uma das quatro cores (amarelo, verde, azul ou rosa) as destaca.
  - **Nota** as destaca e abre uma nota para você escrever.
  - **Perguntar** pergunta a um agente sobre elas ([abaixo](#ask-about-a-part-of-a-pdf)).
  - **Copiar** as copia, juntando de novo uma palavra dividida no fim de uma linha.
  - Uma seleção segue de uma coluna de um artigo para a seguinte, na ordem em que você lê.
- **Destacar uma figura ou uma equação**: toque em **Selecionar uma área** e arraste uma caixa em volta dela; no computador, mantenha Alt pressionado e arraste, sem o botão. A mesma barra aparece para essa parte da página, que é guardada como uma imagem dela.
  - **Copiar** copia a imagem ou, onde o navegador não permite copiar imagens de uma página, as palavras dela.
- **Alterar um destaque**: clique nele para ver a barra, para escolher outra cor, **Editar nota**, **Perguntar**, **Copiar** ou excluí-lo (a lixeira, ou Delete; **Desfazer** na mensagem que aparece em seguida o traz de volta). Deixar o ponteiro sobre um destaque mostra a nota dele, e um pequeno ponto marca os que têm nota. Destacar as mesmas palavras de novo muda a cor delas.
- **Zoom**: use o gesto de pinça no celular ou no tablet; no computador, Ctrl com a roda do mouse, ou Ctrl+= e Ctrl+−. Abra **Exibir** a partir da porcentagem do zoom para escolher **Ajustar à página** ou **Ajustar à largura**. Ctrl+0 também ajusta à largura.
  - Os destaques permanecem sobre as palavras em qualquer tamanho.
  - No celular ou no tablet, um toque duplo aproxima onde você tocou e, de novo, volta.

Uma página que é apenas uma imagem (uma digitalização) não tem palavras para selecionar: destaque partes dela com **Selecionar uma área**. Palavras que correm na vertical da página (uma página virada de lado) também não podem ser selecionadas. Os destaques que outros apps salvaram em um PDF aparecem nas páginas, mas não em **Notas**.

### Suas notas

**Notas** lista seus destaques ao lado das páginas (como uma folha que sobe da parte de baixo no celular), página por página: as palavras de cada um ou a imagem da área, a nota dele, que você escreve ou altera ali mesmo, e a cor. Clique em um para ir até ele na página; a lixeira o exclui, e ✨ pergunta a um agente sobre ele.

O app guarda seus destaques e notas ao lado do arquivo, pelo caminho dele: o PDF em si não muda. Eles acompanham o arquivo quando você o renomeia ou move (ou move a pasta dele) aqui, e um arquivo movido de outra forma (em um terminal, por um agente) reencontra suas notas pelo conteúdo quando você o abre.

Quando o próprio arquivo muda (um artigo diagramado de novo), cada destaque é encontrado novamente pelas palavras, inclusive em outra página; um destaque cujas palavras não estão mais no arquivo fica onde estava, marcado com “O arquivo mudou, e estas palavras não estão mais nele”.

**Mais** (⋯) em Notas tem:

- **Manter em um projeto**: seus destaques e notas vão para o [conhecimento](/guide/projects#memory) de um projeto como um documento com o nome do artigo (“Sparse Retrieval with Learned Term Weights (notes).md”, por exemplo): o título do artigo, depois as palavras de cada destaque (uma linha para uma área) e a sua nota, página por página, para que as sessões do projeto os encontrem quando pesquisarem os documentos dele.
  - O projeto cuja pasta contém o PDF vem primeiro.
  - O documento acompanha cada alteração que você faz nas notas; **Abrir o conhecimento do projeto** o mostra lá, e **Parar de manter lá** o retira.
- **Salvar no PDF**: grava os destaques no arquivo como destaques do próprio PDF, cada nota como comentário do destaque, para que outros apps de PDF os mostrem.
  - **Salvar uma cópia ao lado** grava “nome (highlighted).pdf”, que também mantém suas notas; **Substituir o arquivo** grava por cima dele, e a versão antiga vai para a [Lixeira](#delete-and-put-back).
  - Salvar de novo coloca os destaques como estão naquele momento, no lugar dos salvos antes.
  - Um arquivo cujo proprietário proíbe comentários, ou um certificado contra eles, não pode recebê-los: eles ficam ao lado dele.
- **Copiar tudo**: as notas como texto, para colar em outro lugar.

### Perguntar sobre uma parte de um PDF

**Perguntar** na barra abre [Perguntar a um agente](#ask-an-agent-about-the-file) ao lado do PDF (sobre ele, em uma tela estreita) com o que você escolheu: as palavras, ou uma imagem da área, e a página dela.

Escolha um exemplo (“Explique esta passagem”, “O que esta equação diz?”, “Como isto se compara com a minha abordagem?”, “Resuma esta seção”) ou escreva sua própria pergunta; o agente também pode ler o PDF inteiro. Enquanto uma conversa sobre o arquivo está em andamento, **Perguntar** coloca a parte na caixa de mensagem dela, para que você pergunte sobre ela em seguida.

Os agentes também leem seus destaques e notas de um PDF quando você pede (“resuma meus destaques deste artigo”).

## Encontrar um arquivo pelo nome

Pressione Ctrl+P (⌘P no Mac) em qualquer página. “Ir para o arquivo em …” pesquisa pelo nome na pasta aberta em Arquivos: digite algumas letras do nome, em ordem (`invq3` encontra `invoices/q3-report.xlsx`). Os arquivos cujo próprio nome contém o que você digitou vêm primeiro. Mova-se com ↑ e ↓ e abra com Enter ou com um clique. Ele lista até 60 arquivos, inclusive os ocultos.

A caixa de pesquisa (Ctrl+K, ⌘K no Mac) também encontra arquivos pelo nome, na mesma pasta, assim que você digita duas letras.

## Pesquisar em arquivos

Para pesquisar nomes e conteúdo em toda a pasta, digite no campo **Filtrar** e pressione Enter ou vá para [Pesquisar em arquivos](/search).

![Uma pesquisa por “discount” em uma pasta: primeiro o arquivo com esse nome, depois as linhas correspondentes em cada arquivo, com a palavra marcada](images/files-git-search.webp)

1. Digite o que procurar em “Pesquisar nomes e o texto dentro dos arquivos”. Os resultados aparecem enquanto você digita.
2. Abaixo do campo, **Em** indica onde a pesquisa é feita: no início, a pasta de onde você veio. Clique nele para pesquisar em outro lugar: a pasta de um projeto, uma pasta fixada, uma em que as sessões trabalharam, sua **Pasta pessoal**, ou qualquer pasta que você encontre pelo nome ou cujo caminho você digite.
3. Restrinja a pesquisa se quiser:
   - **Todos os tipos de arquivo** escolhe o tipo: **Texto e notas**, **Código**, **Dados e configurações**, **Páginas da web** ou **Notebooks**. Ou digite nomes como estes no mesmo menu, separados por vírgulas (`*.md, *.py`); um `!` na frente exclui esses (`!dist/**`).
   - **Inclusive arquivos ocultos** pesquisa arquivos e pastas cujos nomes começam com um ponto.
   - No campo, **Diferenciar maiúsculas de minúsculas** faz a correspondência exata das maiúsculas (sem isso, uma pesquisa em minúsculas ignora a diferença, e uma com uma letra maiúscula diferencia), e **Expressão regular** lê o que você digita como um padrão (`colou?r`) em vez de texto simples.

Os resultados vêm em duas partes:

- **Arquivos com esse nome**: até 30 arquivos cujos nomes contêm o que você digitou, cada um com a sua pasta.
- **Dentro dos arquivos**: as linhas correspondentes, agrupadas por arquivo, cada arquivo com o seu número de ocorrências. Clique em uma linha para abrir o arquivo nessa linha, ou no nome de um arquivo para abri-lo.

O menu **Mais** (⋯) de cada resultado tem **Mostrar na pasta**, **Mostrar no Finder**, **Mostrar no Explorador de Arquivos** ou **Mostrar na pasta** (no app para desktop), **Começar uma sessão com ele**, **Adicionar a um projeto** e o restante do menu de um arquivo.

A pesquisa fica no endereço da página, então Voltar e recarregar a mantêm. Ela ignora os arquivos que o `.gitignore` da pasta deixa de fora e os arquivos com mais de 4 MB. Ela para em 50 ocorrências em um arquivo e 1.000 no total, ou após 15 segundos, e mostra as primeiras 30 linhas correspondentes de cada arquivo. PDFs, documentos do Word e outros são encontrados pelo nome, não pelo texto dentro deles; para que os agentes pesquisem dentro deles, adicione-os ao [conhecimento](/guide/projects#shared-knowledge-documents-every-session-can-search).

## Executar um notebook Jupyter

Um notebook (`.ipynb`) abre como notebook: com suas células, cada uma com sua saída. A barra no topo reúne o botão do kernel, **Executar todas as células**, **Interromper (I, I)**, **Reiniciar o kernel (0, 0)**, **Limpar todas as saídas**, **Ver o arquivo do notebook (JSON)**, **Baixar**, **Perguntar** (veja [Pergunte a um agente sobre o arquivo](#ask-an-agent-about-the-file)) e **Salvar**. No celular, os menos usados ficam em **Mais**: **Reiniciar o kernel**, **Reiniciar e executar tudo**, **Limpar todas as saídas**, **Ver o arquivo (JSON)** e **Baixar**.

![Um notebook: suas células com as saídas, e a barra acima com o botão do kernel, os botões de execução e Salvar](images/files-git-notebook.webp)

Crie um com **Nova** → **Novo notebook** em uma pasta (veja [Criar um arquivo ou pasta](/guide/files-git#make-a-file-or-folder)), ou peça um a um agente: ele escreve o notebook, executa do início para que as saídas já estejam lá, prepara um ambiente para executá-lo quando nenhum serve e entrega tudo em um cartão que o abre aqui.

### Escolher onde o código é executado

O botão do kernel (um ponto e um nome, ou “No kernel”) abre **Executar este notebook com**: os ambientes Python deste computador. Ele lista:

- ambientes virtuais chamados `.venv`, `venv` ou `env` na pasta do notebook ou nas pastas acima dela;
- ambientes conda;
- o Python do sistema;
- kernels Jupyter registrados aqui (de outras linguagens também).

Cada um mostra sua versão, e aquele que o notebook pede (ou um ambiente virtual ao lado dele) é marcado como **sugerido**.

- Um ambiente marcado como “needs ipykernel” tem um botão **Instalar**: ele executa `pip install ipykernel` nesse ambiente, depois que você confirma, e nada mais nele muda.
- Executar uma célula sem kernel ainda inicia um no ambiente sugerido. Se isso falhar, a lista abre para você escolher outro.
- Com um kernel em execução, o menu do botão mostra seu estado (Starting, Idle, Running, Restarting ou Stopped), quando ele começou, e **Interromper**, **Reiniciar** e **Encerrar**. Escolher outro ambiente pergunta antes, pois as variáveis do kernel em execução são perdidas.

Os kernels continuam em execução depois que você fecha o notebook e também quando o app é reiniciado: abra o notebook de novo e as saídas do que foi executado nesse meio-tempo estarão lá. Encerre um pelo menu dele, ou pela página [Sistema](/system), onde os kernels em execução são listados.

### Escrever e executar células

Uma célula é **Código**, **Texto** (Markdown) ou **Bruta**. Clique em uma célula de código para editá-la, ou clique duas vezes em uma célula de texto. Enquanto uma célula é executada, ela mostra `[*]` e um cronômetro; depois, o número da execução, `[3]`.

- Aponte para uma célula de código e um botão de execução toma o lugar do número dela (“Run (Shift+Enter)”: executa a célula e vai para a próxima; enquanto a célula é executada, ele interrompe o kernel).
  - As ferramentas dela aparecem no canto: **Editar** (células de texto), o tipo de célula, **Mover para cima**, **Mover para baixo**, **Adicionar uma célula abaixo**, **Excluir a célula** e **Mais opções para esta célula** (⋯, o menu da célula, abaixo).
  - No celular, toque em uma célula: as ferramentas dela aparecem acima, **Executar** incluído.
- No computador, apontar entre duas células mostra **+ Code** e **+ Text**. Os mesmos dois botões ficam abaixo da última célula.
- **O menu da célula**: clique com o botão direito em uma célula (ou em ⋯ no canto dela, que é como ele abre no celular). Ele tem:
  - **Executar esta célula**, **Executar todas as de cima**, **Executar esta e as de baixo** e **Executar todas as de baixo** (só células de código são executadas);
  - **Recortar**, **Copiar**, **Colar abaixo**, **Colar acima**, **Duplicar**, **Dividir no cursor** (enquanto você edita a célula, com o cursor onde ela deve ser dividida) e **Mesclar com a próxima célula**;
  - **Adicionar uma célula acima** e **abaixo**, **Mover para cima** e **para baixo**, **Tipo de célula**, **Limpar a saída**, **Recolher a saída** ou **Mostrar a saída**, e **Excluir a célula**;
  - cada um com a sua tecla.
  - Células recortadas, copiadas e duplicadas mantêm suas saídas; uma colagem pode ir para outro notebook enquanto o app estiver aberto. Dividir ou mesclar limpa as saídas das células que resultam.
- **Várias células juntas**: Shift+↑ / Shift+↓ (ou Shift+clique) escolhe as células entre onde você começou e onde você está, mostradas com um tom de fundo; o menu, **Copiar**, **Recortar**, **Duplicar**, **Merge** e D, D então funcionam em todas elas. Esc solta a seleção.
- **Recolher uma saída**: as setas pequenas ao lado do número da célula (ou **Recolher a saída** no menu dela) escondem a saída atrás de “Output hidden”; clique nisso para mostrá-la de novo. Isso fica guardado no arquivo do notebook (como o Jupyter faz), então ela continua recolhida quando você abre o notebook de novo.
- Quando o código pede uma entrada (o `input()` do Python), um campo aparece sob a célula: “Type, then Enter”. As senhas ficam ocultas.
- Enquanto você edita código, Tab depois de um nome pede sugestões de preenchimento ao kernel em execução.

As saídas mostram texto, erros em cores, imagens e gráficos, tabelas, HTML (em um quadro isolado), Markdown e fórmulas. “Interactive widgets do not run here”, e o mesmo vale para saídas em JavaScript. As barras de progresso aparecem como estavam por último, e o texto que uma célula imprime aos poucos aparece como um único bloco, como no Jupyter.

### Teclas

Enquanto você edita uma célula:

- Shift+Enter: executa a célula e vai para a próxima (uma nova, depois da última).
- Ctrl+Enter (⌘Enter no Mac): executa e permanece nela.
- Alt+Enter: executa e adiciona uma célula abaixo.
- Ctrl+Shift+Enter: executa a célula e as de baixo.
- Ctrl+Shift+- (⌘⇧-): divide a célula no cursor.
- Esc: para de editar.

Quando nenhuma célula está sendo editada:

- Enter: edita a célula selecionada. ↑ / ↓ (ou K / J): move entre as células. Shift+↑ / ↓: escolhe várias.
- A / B: adiciona uma célula acima / abaixo. D, D: exclui a célula (ou as células escolhidas). Z: traz de volta as células excluídas por último; pressione de novo para as anteriores.
- C / X: copia / recorta a célula (ou as células escolhidas). V / Shift+V: cola abaixo / acima. Shift+M: mescla a célula com a próxima (ou as células escolhidas juntas). Ctrl+Shift+Enter: executa esta célula e as de baixo.
- M, Y, R: transforma a célula em Texto, Código ou Bruta.
- I, I: interrompe o kernel. 0, 0: reinicia o kernel.

**Mais** (⋯) na barra acima do notebook tem **Executar todas as células**, **Executar todas as de cima**, **Executar esta e as de baixo** e **Executar todas as de baixo** (essas três últimas para a célula escolhida), **Reiniciar o kernel**, **Reiniciar e executar tudo**, **Limpar todas as saídas**, **Contorno** e **Atalhos de teclado**.

**Contorno** mostra os títulos das células de texto (as linhas que começam com #) em uma lista ao lado das células (uma folha no celular): clique em um para ir até a célula dele. **Atalhos de teclado** lista todas as teclas.

Uma célula executada enquanto o kernel ainda está iniciando espera por ele e é executada quando ele estiver pronto.

Ctrl+S (⌘S no Mac) salva. Como em outros arquivos, se o notebook mudar no disco enquanto você tem alterações não salvas, uma barra oferece **Recarregar (descartar a minha)** ou **Sobrescrever com a minha versão**. **Ver o arquivo do notebook (JSON)** mostra o arquivo como texto no editor; **Abrir como notebook** volta.

## Ver seus repositórios na página Git

Abra **Git** na barra de ícones ou acesse [Git](/git). Clique no nome do repositório na barra lateral para ver seus repositórios, começando pelos que você usou mais recentemente.

- aqueles em que suas sessões trabalharam (a pasta de uma sessão, ou um arquivo que uma sessão editou; lugares temporários como `/tmp` ficam de fora);
- aqueles que você mesmo adicionou.

Digite um nome ou uma pasta no campo de busca para filtrar a lista.

![A lista de repositórios, cada um com seu branch e marcas de alterações e commits para enviar, e o nome, o branch e as abas do repositório aberto](images/files-git-repos.webp)

Na primeira vez que você abre a página Git, um tour curto, escrito para quem é novo no Git, mostra como ela funciona. Ele aparece enquanto as dicas estão ativadas, depois do tour de boas-vindas.

Um cartão em palavras simples explica o que é o Git (pontos de salvamento para uma pasta: commits, em um repositório); depois cada parte da página se destaca por vez, com um cartão próprio: seus repositórios, **Alterações**, **Commit**, manter uma cópia online (**Push** e **Pull**), **Histórico**, **Branches**, e o fato de que você pode simplesmente pedir a um agente.

Avance com **Próxima** e **Voltar**; **Concluído** termina o tour, e **Pular** ou Esc o fecha antes. **Me mostre como funciona** (o botão de bússola ao lado do botão de atualizar) o inicia de novo a qualquer momento.

Cada repositório mostra seu nome e branch, e pequenas marcas quando há algo a fazer:

- **● 3**: três arquivos alterados e ainda sem commit.
- **↑ 2**: dois commits para enviar. **↓ 1**: um commit para receber.
- **Fazendo merge** ou **Fazendo rebase**: um merge parou em arquivos que entram em conflito (veja [Quando um merge para por conflitos](/guide/files-git#when-a-merge-stops-on-conflicts)).
- À direita, há quanto tempo foi feito o último commit.

No topo da página, **Buscar o remoto de cada repositório** (a nuvem) pergunta a cada remoto o que há de novo, e **Atualizar** lê a lista de novo.

Escolha um repositório. O botão abaixo do nome permite mudar de branch. A barra lateral mostra a situação do seu branch em relação ao remoto e reúne **Sincronizar**, o menu ⋯, os arquivos alterados e a mensagem do commit. Tudo continua ali quando você alterna entre **Alterações**, **Histórico**, **Branches** e **Stashes**.

- No computador, o repositório que você usou por último abre quando você chega à página.
- Em uma janela pequena ou no celular, toque na barra com os nomes do repositório e do branch para abrir a barra lateral. Escolha um arquivo para ver as alterações ou feche a barra lateral para voltar.
- No celular, primeiro escolha um repositório na lista. A seta de voltar na barra lateral leva você de volta à lista.

### Adicionar um repositório

**Adicionar** no topo da página tem dois caminhos:

- **Adicionar uma pasta neste computador**: digite ou escolha a pasta de um projeto e clique em **Adicionar**. Uma pasta dentro de um repositório adiciona esse repositório. Uma pasta que o git ainda não acompanha pode iniciar um repositório próprio: **Iniciar um repositório aqui** (o `git init` do git).
- **Clonar de um link**: cole o endereço de um repositório no GitHub, GitLab ou outro servidor git (`https://…`, `ssh://…` ou `git@host:owner/project`).
  - **Onde vai ficar** sugere uma pasta própria (em `~/code`, se você tiver uma); ela não pode existir ainda, ou deve estar vazia.
  - **Clonar** mostra o andamento; você pode fechar a caixa de diálogo e ele continua. O repositório abre quando termina.

O que você adiciona fica na lista até você tirar: ⋯ → **Remover da lista**. A pasta dele continua como está.

## Sincronizar com o remoto

O remoto é onde o repositório é compartilhado, como o GitHub. A linha sob o branch diz como o seu está: “2 to push · 1 to pull · fetched 5m ago”, **Atualizado**, **Ainda não está no remoto** ou **Sem remoto**.

![Sincronizar com sua seta para o commit a enviar, e o menu atrás do botão ⋯: Buscar, Pull, Push, Abrir um terminal aqui, Remotos e Enviar tags](images/files-git-sync.webp)

**Sincronizar** faz o necessário em um clique: pergunta ao remoto o que há de novo, traz esses commits e depois envia os seus. As setas mostram quantos vão para cada lado (**Sincronizar ↑2 ↓1**). Um branch que o remoto ainda não tem mostra **Publicar branch** no lugar: ele coloca o branch lá e mantém os dois em sincronia daí em diante.

Quando o seu branch e o do remoto avançaram os dois, Sincronizar ainda não muda nada e pergunta como juntá-los:

- **Colocar meus commits por cima**: seus commits vão depois dos do remoto, como se você os tivesse feito mais tarde, e o histórico fica em uma linha reta (o git chama isso de rebase).
- **Merge**: um commit de merge une as duas linhas; cada commit continua como estava.

Depois, Sincronizar envia os seus. Se os dois lados alteraram as mesmas linhas, ele para para você resolvê-las (veja [Quando um merge para por conflitos](/guide/files-git#when-a-merge-stops-on-conflicts)). Se suas alterações sem commit mexem em arquivos que mudaram no remoto, ele avisa: faça commit delas ou guarde-as de lado em um stash antes.

```mermaid
flowchart TD
  A[Clicar em Sincronizar] --> B[Perguntar ao remoto o que há de novo]
  B --> C{Os dois lados avançaram?}
  C -- Não --> D[Trazer os novos commits]
  C -- Sim --> E[Perguntar como juntá-los]
  E --> F[Colocar meus commits por cima ou Merge]
  D --> G{As mesmas linhas mudaram nos dois lados?}
  F --> G
  G -- Sim --> H[Parar para você resolver os arquivos]
  G -- Não --> I[Enviar seus commits]
```

O menu ⋯ tem os passos um a um, e o resto:

- **Buscar** pergunta ao remoto o que há de novo sem mudar nada aqui. **Pull** traz as novidades (quando os dois lados avançaram, ele faz a mesma pergunta). **Push** envia seus commits.
- **Abrir um terminal aqui**, **Mostrar em Arquivos**, **Mostrar no Finder**, **Mostrar no Explorador de Arquivos** ou **Mostrar na pasta** (no app para computador) e **Copiar caminho**.
- **Remotos**: os remotos do repositório e seus endereços. Um repositório sem remoto diz **Sem remoto · Add one**: cole um endereço e clique em **Adicionar remoto** (ele se chama origin), depois em **Publicar branch**.
- **Enviar tags**, quando o repositório tem tags.

Quando algo não dá certo, uma caixa vermelha diz o que aconteceu, em palavras simples quando possível, com **O que o git disse** para a mensagem do próprio git.

O git do app nunca pede senha: enviar e receber usam as chaves SSH deste computador ou as credenciais git salvas, e avisam quando elas não funcionam sem uma solicitação.

## Fazer commit das alterações

**Alterações** lista todos os arquivos alterados desde o último commit, com as letras que a página Arquivos usa (veja [O que significam as letras ao lado dos arquivos](/guide/files-git#what-the-letters-beside-files-mean)), o nome em negrito seguido da pasta e as linhas adicionadas e removidas.

![A aba Alterações: cada arquivo alterado com sua letra e as linhas adicionadas e removidas, a caixa que o inclui no commit e, abaixo, o resumo, a descrição, Escrever mensagem, Commit e Commit e push](images/files-git-commit.webp)

Use as setas abaixo das diferenças para passar de um arquivo a outro. Clique em um arquivo para ver as alterações dele ao lado da lista (no celular, em uma página própria). Onde há espaço, **Unificado** e **Lado a lado** mostram as linhas antigas e novas uma embaixo da outra ou uma ao lado da outra.

No início, todos os arquivos alterados estão marcados. Os dois grupos mostram quais arquivos entram no próximo commit e quais ficam de fora. Marque ou desmarque um arquivo, use o botão acima das diferenças ou mude a seleção do grupo inteiro. A seleção deixa o índice do Git intacto até você fazer o commit.

- **Descartar esta parte**, no topo de cada trecho das alterações de um arquivo, devolve só essas linhas ao estado em que estavam no último commit (após uma pergunta).
- O menu ⋯ de um arquivo:
  - **Abrir o arquivo**, **Mostrar em Arquivos**, **Mostrar no Finder**, **Mostrar no Explorador de Arquivos** ou **Mostrar na pasta** (no app para computador).
  - **Descartar as alterações** (para um arquivo novo, **Excluir o arquivo novo**; ambos perguntam antes e não podem ser desfeitos).
  - **Ignorar** (um arquivo novo) ou **Parar de rastrear e ignorar** (um arquivo que o git mantém: o próximo commit o tira do repositório, e ele continua neste computador). Ambos o adicionam ao `.gitignore`.
- O ícone de caixa ao lado da mensagem do commit põe todas as alterações de lado em um stash (veja [Deixar alterações de lado com um stash](/guide/files-git#put-changes-aside-with-a-stash)).

Para fazer o commit, na parte de baixo da lista:

1. Escreva um resumo da alteração e, se precisar, uma descrição. Ou clique em **Escrever mensagem**: o [modelo auxiliar](/settings?s=models&find=Helper%20model) lê as alterações que você marcou e redige os dois, no estilo dos commits recentes do repositório.
2. Clique em **Commit**, ou em **Commit e push** para enviá-lo ao remoto na hora (isso publica o branch se o remoto ainda não o tiver). Ctrl+Enter também faz o commit.

Só entram os arquivos marcados, mesmo que outros tenham sido incluídos no staging em outro lugar.

**Corrigir o último commit** aparece enquanto nenhum remoto tem o último commit: marque-o para alterar esse commit em vez de criar um novo. A mensagem dele é preenchida para você editar, os arquivos que você marcar entram nele, e os botões passam a ser **Corrigir** e **Corrigir e fazer push**.

Quando tudo já tem commit, Alterações mostra **Nada para fazer commit** e o último commit: clique nele para abri-lo no Histórico.

## Quando um merge para por conflitos

Quando os dois lados alteraram as mesmas linhas (uma sincronização que traz commits, o merge de um branch, a reversão de um commit), o git para no meio do caminho, e o repositório avisa abaixo das abas: "Merging origin/main into main stopped: 1 file clashes". Os arquivos em conflito aparecem listados ali e marcados com **C** em Alterações; clique em um para vê-lo.

Em cada um desses arquivos, o git colocou as duas versões entre marcadores: `<<<<<<<` e a sua, `=======`, depois a deles até `>>>>>>>`. Abra o arquivo, mantenha o que deve ficar e apague os marcadores. Um arquivo aparece como resolvido, com um visto, quando não restam marcadores. Então:

- **Peça a um agente para resolvê-los** abre a página inicial com um prompt para este repositório: um agente resolve os arquivos, verifica se ainda funcionam e conta o que escolheu. Nada começa até você enviar.
- **Continuar**, quando todos os arquivos estiverem resolvidos, conclui o que tinha parado (o commit do merge, ou o resto dos seus commits colocados por cima).
- **Interromper o merge** (ou **Parar de colocar por cima**, **Interromper a reversão**) devolve tudo ao que era antes de começar, após uma pergunta. O que você alterou para resolver os arquivos se perde.

Até lá, a sincronização e a caixa de commit ficam em espera: Continuar faz o commit.

## Ver o histórico

O **Histórico** lista os commits, do mais novo ao mais antigo, com um gráfico à esquerda de como os branches se dividem e se juntam: cada linha é um branch e cada ponto um commit; um anel é um commit que o remoto ainda não tem. Etiquetas mostram os branches (os seus com contorno), os branches do remoto (com uma nuvem) e as tags de cada commit, depois a mensagem, quem o fez e quando.

![A aba Histórico com todos os branches: o gráfico à esquerda, etiquetas de branches e tags e, ao lado, um commit aberto com a mensagem, o autor, o hash e os arquivos que ele alterou](images/files-git-history.webp)

- **Este branch** mostra o histórico que levou ao branch em que você está; **Todos os branches** mostra o de todos, inclusive o do remoto.
- **Encontrar um commit** busca commits por palavras da mensagem, pelo nome ou endereço do autor, ou pelo hash.
- **Encontrar o que quebrou**, o botão ao lado, faz um agente achar o commit que quebrou algo (veja [Encontrar o que quebrou](#find-what-broke-it)).
- **Carregar mais**, no final, mostra commits mais antigos.

Clique em um commit para abri-lo ao lado da lista (no celular, em uma página própria): a mensagem completa, o autor, a data e o hash (clique no hash para copiar), os branches e tags dele e os arquivos que alterou, cada um abrindo no seu diff. Um merge diz quais commits juntou.

- **Explicar** abre a página inicial com um prompt que pede a um agente para explicar o commit em palavras simples.
- **Desfazer este commit** aparece no último commit enquanto nenhum remoto o tem: o commit some, e o que ele alterou volta para Alterações, pronto para um novo commit.
- O menu ⋯ também tem:
  - **Copiar hash**.
  - **Encontrar o que quebrou** (a partir deste commit, como o ponto em que funcionava pela última vez).
  - **Novo branch a partir daqui** (um branch que começa neste commit; você muda para ele).
  - **Criar tag neste commit** (um nome como `v1.2.0` e, se quiser, uma mensagem; **Enviar tags**, no menu ⋯ do repositório, envia as tags ao remoto).
  - **Reverter este commit**: um novo commit que desfaz o que este alterou, após uma pergunta. O commit em si continua no histórico.

### Encontrar o que quebrou

Quando algo funcionava em uma versão anterior e agora está quebrado, abra o commit em que funcionava pela última vez e escolha **Encontrar o que quebrou** no menu ⋯ dele, ou selecione o botão **Encontrar o que quebrou** ao lado de **Encontrar um commit**. O formulário pergunta:

- **Funcionava em**: esse commit (pela tag, quando ele tiver uma) ou, na falta dela, a tag mais recente; qualquer tag, branch ou commit serve, e o commit que ela representa aparece abaixo.
- **Quebrou em**: `HEAD` para começar.
- **O que está quebrado**, com suas palavras, e **Como verificar (opcional)**: um comando que falha enquanto está quebrado.
- **Executada por**: o agente que faz o trabalho.

**Início** abre uma nova sessão em um worktree do repositório, para que a sua cópia continue como está. O agente dela escreve uma verificação, testa nas duas pontas, executa o git bisect para achar o primeiro commit em que quebrou e explica o que nesse commit quebrou e por quê, com uma correção para sugerir. Veja [Encontrar o que quebrou](/guide/engineering#find-what-broke-it).

## Trabalhar com branches

Clique no nome do branch, abaixo do nome do repositório, para mudar: os branches daqui vêm primeiro, do mais novo ao mais antigo, com ↑↓ em relação ao branch deles no remoto, e depois os **Somente no remoto**. Digite para encontrar um; um nome que ainda não é um branch oferece **Novo branch “…” a partir daqui**.

Com alterações sem commit, o app pergunta antes: elas vão junto, e se entrarem em conflito com aquele branch, o git recusa e nada muda. Um branch que está só no remoto vira um branch aqui que o acompanha.

![A aba Branches: o branch em que você está, os outros branches com suas marcas e um botão Mudar, e os branches do remoto em Somente no remoto](images/files-git-branches.webp)

**Branches** mostra primeiro o branch em que você está, depois os outros, cada um com o último commit e marcas: **merge feito** (o trabalho dele já está no seu branch), **somente aqui** (não está no remoto), **removido do remoto**, e ↑↓ em relação ao branch dele no remoto. **Novo branch** cria um a partir de onde você está e muda para ele. Cada branch tem **Mudar** e um menu ⋯:

- **Merge em** *seu branch*: o trabalho dele se junta ao seu. Se os dois alteraram as mesmas linhas, o merge para para você resolvê-las.
- **Comparar com** *seu branch*: os commits que cada um tem e o outro não. Clique em um para abri-lo.
- **Publicar** coloca no remoto um branch que só existe aqui.
- **Renomear**: o branch dele no remoto mantém o nome.
- **Excluir**: um branch com merge feito some na hora, pois nada se perde. Para um sem merge, a pergunta lista os commits que nenhum outro branch tem, e **Excluir mesmo assim** o exclui junto com eles.

Recolhidos em **Somente no remoto** ficam os branches do remoto que não existem aqui: **Fazer checkout** cria um aqui que o acompanha e muda para ele.

## Deixar alterações de lado com um stash

Um stash põe suas alterações sem commit de lado, para você trabalhar em outra coisa e trazê-las de volta depois. **Fazer stash das alterações** (na aba **Stashes**, ou no ícone de caixa no topo de Alterações) pergunta o que são as alterações e se deve **Incluir também os arquivos novos**; os arquivos então voltam a como estavam no último commit.

![A aba Stashes: um stash com sua mensagem, branch e hora, e o que ele guarda, com Aplicar e remover, Aplicar e a lixeira](images/files-git-stash.webp)

**Stashes** os lista com a mensagem, o branch em que foram feitos, quando e quantos arquivos. Clique em um para ver o que ele guarda, arquivo por arquivo:

- **Aplicar e remover** traz as alterações de volta e tira o stash da lista.
- **Candidatar-se** traz as alterações de volta e mantém o stash.
- A lixeira o descarta, após uma pergunta. Isso não pode ser desfeito.

Se as alterações entrarem em conflito com o que os arquivos têm agora, os arquivos em conflito ficam marcados com **C** em Alterações: resolva-os como após um merge e faça o commit.

## Abrir um pull request a partir de uma sessão

Um pull request pede às pessoas que cuidam de um repositório que incorporem as alterações de um branch. Você pode abrir um no GitHub ou no Gitea direto da sessão que fez as alterações.

O que é preciso:

- Uma conta do GitHub ou do Gitea em [Configurações → App → Source control](/settings?s=scm) para o servidor em que o repositório está (veja [Adicionar uma conta do GitHub ou do Gitea](/guide/devices#add-a-github-or-gitea-account)).
- A pasta da sessão está em um repositório git com remoto, em um branch próprio. Uma sessão que trabalha no próprio branch principal não pode abrir um: comece a sessão em um worktree (uma cópia separada do repositório em um novo branch) ou mude antes para um novo branch.

Para abrir um:

1. No menu da sessão (⋯), escolha **Pasta e código** → **Abrir um pull request**.
2. A caixa de diálogo mostra o branch e para onde ele vai (`my-branch → main on owner/repo`), quantos commits e arquivos ele tem e se o branch já foi enviado ("the branch is pushed when you open it", se não).
3. Se houver alterações sem commit, marque **Commit the … uncommitted changes first, with the title as the message** para incluí-las. Caso contrário, elas ficam de fora. (Vem marcado quando o branch ainda não tem commits.)
4. Escreva um título e uma descrição (Markdown), ou clique em **Escrever para mim**: o [modelo auxiliar](/settings?s=models&find=Helper%20model) lê os commits, as alterações e a tarefa dada à sessão e escreve os dois. É preciso pelo menos um commit.
5. Marque **Rascunho** para abri-lo como rascunho. (O Gitea marca um rascunho com "WIP:" antes do título.)
6. Clique em **Abrir pull request**. O app envia o branch, abre o pull request, o vincula à sessão e o abre em uma nova aba.

Se o branch já tiver um pull request aberto, a caixa de diálogo avisa e oferece **Vincular a esta sessão**. Para vincular qualquer outro, clique em **Vincular um pull request que já existe…**, cole o endereço dele e clique em **Link**.

### Acompanhar um pull request

Depois de vinculado, o número do pull request aparece ao lado da sessão na barra lateral e no cabeçalho da sessão, com um ícone do estado (aberto, rascunho, com merge feito ou fechado) e um ponto para as verificações (os testes que o servidor executa nele: em andamento, aprovados ou com falha). O app confere a cada poucos minutos e avisa quando o merge é feito ou as verificações terminam.

Clique no número no cabeçalho (ou em **Pull request #12** no menu da sessão → **Pasta e código**) para abrir a caixa de diálogo dele:

- **Open on GitHub** (ou Gitea).
- **Revisar as alterações**: a página de revisão, abaixo.
- **Verificar agora**: pede o estado e as verificações na hora.
- **Desvincular**: o tira da sessão (o pull request em si continua).

## Revisar o que um branch altera

A página de revisão mostra tudo o que o branch de uma sessão altera desde que saiu do branch base, com ou sem commit, inclusive os arquivos novos. Abra-a pelo menu da sessão (⋯) → **Pasta e código** → **Revisar as alterações**, pela caixa de diálogo de um pull request ou pela de um worktree (**Revisar as alterações**).

No topo: "Review:" e o título da sessão, o branch e a base dele, quantos arquivos e quantos estão "not committed", um link para o pull request, se houver, e **Sessão** para voltar.

Cada arquivo alterado mostra a letra de status (A adicionado, M alterado, D excluído, R renomeado), o caminho, uma etiqueta "not committed" quando for o caso, as linhas adicionadas e removidas e as alterações abaixo.

- Marque **Visto** em um arquivo que você já leu: ele se recolhe e conta para "… of … viewed". A marca dura até o arquivo mudar de novo e fica guardada neste navegador.
- Em uma tela larga, uma lista dos arquivos fica à esquerda com uma barra de progresso: clique em um arquivo para ir até ele.
- **Guiar-me pela revisão**: o [modelo auxiliar](/settings?s=models&find=Helper%20model) lê as alterações e escreve um resumo curto, uma ordem fácil de seguir (a ideia central primeiro, depois o que a usa, testes e documentação por último) e uma nota sobre cada arquivo com o que mudou e o que olhar com atenção.
  - Então **Ordem guiada** e **Por caminho** alternam entre essa ordem e os arquivos por nome.
  - O guia é guardado para exatamente estas alterações, então ele continua lá da próxima vez, até o branch mudar.
- **Recarregar** lê as alterações de novo.

Os arquivos novos que o git ainda não rastreia aparecem quando são arquivos de texto pequenos. Os arquivos binários dizem "A binary file: no text changes to show."

## Usar o terminal

Clique em **Sistema** e depois em **Terminal**, ou vá para [Terminal](/terminal): shells reais neste computador. Se nenhum estiver aberto, um é iniciado na sua pasta pessoal.

![A página Terminal com duas abas de shell e a saída de comandos do Git na aba selecionada](images/files-git-terminal.webp)

As abas do terminal e seus nomes continuam disponíveis mesmo quando seu computador não usa uma configuração regional UTF-8.

- Cada terminal é uma aba, nomeada segundo a pasta e o programa que está rodando nela. **Novo terminal** (+) abre outro, também na sua pasta pessoal.
- Ao voltar para uma aba, você encontra a pasta de trabalho do shell, o histórico de comandos, a saída e o comando que deixou pela metade. Se houver muitas abas abertas, role a barra de abas. **Novo terminal** fica sempre à vista.
- Para renomear uma aba, clique duas vezes nela ou coloque o foco na aba e pressione F2. Pressione Enter para salvar o nome ou Escape para cancelar.
- Com o foco em uma aba, use as setas para a esquerda e para a direita para trocar de aba. Pressione Home para ir à primeira aba, End para ir à última ou Delete para fechar a aba atual.
- ✕ fecha um terminal. Se algum programa ainda estiver rodando nele, o app pergunta antes, porque fechar encerra o shell e tudo o que ele executa.
- Os links na saída abrem em uma nova aba. Um link longo que um programa quebrou em várias linhas, como um link de login, abre inteiro a partir de qualquer uma das linhas e é copiado inteiro quando você seleciona tudo.

Os terminais rodam no servidor tmux privado do próprio app, então continuam rodando quando você sai da página, a recarrega ou fecha o navegador, e também durante reinicializações do app: volte e eles estarão como você os deixou.

Caminhos longos da pasta de dados também mantêm um endereço privado de terminal, para reconectar os shells após reiniciar o servidor. Uma cópia da pasta de dados recebe seu próprio servidor de terminais.

Para abrir um terminal em outra pasta, inicie-o a partir dela: na página Arquivos, o menu de uma pasta ou **Mais** (⋯) para a pasta em que você está (**Abrir um terminal aqui**), o editor (**Terminal nesta pasta**), um repositório na página Git (**Abrir um terminal aqui**) e o menu da sessão → **Pasta e código** → **Abrir um terminal aqui**.

### O painel do terminal

Em um computador, `` Ctrl+` `` (também no Mac) mostra ou oculta um painel de terminal na parte de baixo de qualquer página, com os mesmos terminais da página Terminal. Arraste a borda superior dele para deixá-lo mais alto ou mais baixo e clique em **Ocultar painel** para fechá-lo. A opção **Mostrar ou ocultar o painel do terminal** da caixa de busca faz o mesmo.

Os terminais abertos a partir de outras páginas aparecem neste painel. Um que o app abre para você entrar em algum serviço (um servidor MCP, por exemplo) deixa o painel mais alto até você arrastá-lo ou ocultá-lo.

### Sugestões em cinza

Enquanto um shell espera por um comando, o provável restante do que você está digitando aparece em cinza depois do cursor:

- → ou End aceita tudo; Ctrl+→ (ou Alt+→) aceita a próxima palavra.
- As sugestões vêm de comandos que você digitou antes (primeiro os executados na mesma pasta, e os recentes e frequentes antes dos antigos), do histórico do próprio shell e de comandos que agentes executaram recentemente.

Ctrl+Espaço (também no Mac), ou **Sugestões** na barra de abas, abre uma lista com mais opções:

- comandos anteriores que começam com o que você digitou;
- o que combina com a palavra que você está digitando: comandos e branches do git, os scripts do projeto (`npm run …`), alvos do make, hosts SSH, pastas e arquivos;
- depois de digitar algumas letras, **Escrever um comando para "…"**, mais abaixo.

↑ e ↓ escolhem, Enter ou um clique coloca o comando na linha, e Esc fecha a lista. Nada é executado sozinho: você ainda pressiona Enter no shell.

As sugestões funcionam apenas no prompt de um shell, não dentro de um programa como um editor ou o Python. Comandos que começam com um espaço e os que parecem conter uma senha ou chave não são memorizados. Desative o texto em cinza em [Configurações → App → Geral → Sugestões do terminal](/settings?s=general&find=Terminal%20suggestions); a lista do Ctrl+Espaço funciona de qualquer forma.

### Pedir um comando com palavras

Digite o que você quer em palavras simples no prompt, como `encontrar os maiores arquivos aqui`, pressione Ctrl+Espaço e escolha **Escrever um comando para "encontrar os maiores arquivos aqui"**. O [modelo auxiliar](/settings?s=models&find=Helper%20model) escreve até três comandos adequados ao seu shell e à sua pasta, cada um com uma breve nota sobre o que faz. Escolha um para colocá-lo na linha, leia-o e pressione Enter você mesmo para executá-lo.

### No celular

A página Terminal acrescenta uma fileira de teclas que os celulares não têm: **Ctrl** e **Alt** (valem para a próxima tecla que você digitar), **Sugestões**, ^C, ^D, ^Z, ^L, ^R, Esc, Tab, as setas, `|`, `/`, `-`, `~`, Home e End. Não há painel inferior no celular: os terminais abertos a partir de outras páginas abrem na página Terminal.

## Ver um servidor de desenvolvimento com a Prévia

Quando você ou um agente executa aqui o servidor de desenvolvimento de um app web (`npm run dev`, um servidor Python), a Prévia o mostra, neste computador ou em qualquer outro dispositivo que alcance o app. Clique em **Sistema** e depois em **Prévia**, ou vá para [Prévia](/preview).

![A Prévia: os apps web rodando neste computador à esquerda e um deles mostrado ao vivo à direita, com a barra de endereço, os tamanhos de tela e o botão de marcar acima](images/files-git-preview.webp)

À esquerda, **Apps web** lista os servidores deste computador que respondem com uma página web: cada um com o nome do seu projeto (o do pacote ou, se não houver, o da pasta), a porta, o título da página, o que a serve quando o app consegue saber (Vite, Next.js, Python…) e a pasta.

**Outros servidores**, recolhido, lista o restante: APIs, bancos de dados e similares. **Outra porta** abre um servidor que não está na lista. A lista é atualizada a cada 5 segundos; o botão de atualizar a lê na hora.

Clique em um app web para mostrá-lo à direita. Em um computador, o primeiro é mostrado de imediato; no celular, ele ocupa a tela toda, com **Todos os servidores** para voltar. Acima dele:

- **Voltar**, **Avançar** e **Recarregar**, e a barra de endereço com a porta e o caminho da página. Ela acompanha os links em que você clica dentro do app; digite outro caminho e pressione Enter para ir até ele.
- **Computador**, **Tablet** e **Telefone**: o app na largura daquela tela (a do telefone tem 390 pixels), reduzido para caber.
- **Marcar** (o botão de caneta): escolha partes da página, desenhe caixas, setas e linhas à mão livre e escreva uma nota ao lado de cada uma.
  - **Enviar ao agente** inicia uma sessão na pasta do app com uma imagem da página com suas marcas e, de cada parte escolhida, o seletor, as palavras e o HTML, além do arquivo e da linha de onde vem, quando os source maps do servidor de desenvolvimento informam.
  - Serve para uma página mostrada ao vivo, não como imagem (veja [Marcar uma página](/guide/web#mark-up-a-page)).
- **Mais** (⋯): **Abrir em uma aba própria**, **Perguntar a um agente sobre esta tela** (a página inicial abre com uma imagem da tela anexada, configurada para trabalhar na pasta do app, e com "Sobre esta tela de …" para você completar), **Salvar uma imagem** e **Mostrar como imagem** ou **Mostrar ao vivo**.

### Ao vivo ou como imagens

A Prévia mostra um servidor de desenvolvimento ao vivo pela porta de prévia do app (8791, a menos que sua instalação defina outra), que mantém o servidor de desenvolvimento separado do app: seu login nunca chega a ele, e o hot reload funciona. Um navegador visualiza um servidor por vez: mostrar outro move a porta de prévia para ele.

Quando seu navegador não consegue alcançar a porta de prévia (você acessa o app por um túnel ou um proxy com um único nome de host, por exemplo), a página abre em um navegador neste computador, no tamanho que você escolheu, e é transmitida à Prévia ao vivo: clique, digite, role e cole nela como em qualquer página, e o hot reload também aparece ali.

- No celular, toque e arraste; **Digitar** abaixo da página abre o teclado, além das teclas que os celulares não têm (Tab, Enter, Esc, as setas).
- A página alcança apenas aquele servidor de desenvolvimento, não os outros servidores deste computador.
- Ao voltar para a Prévia, ela está onde você a deixou; depois de 15 minutos sem ninguém olhando, ela se fecha e abre de novo quando você voltar.
- **Salvar uma imagem** e **Perguntar a um agente sobre esta tela** capturam a página como ela está na tela.

```mermaid
flowchart TD
  A[Escolha um app web na Prévia] --> B{Seu navegador alcança a porta de prévia?}
  B -- Sim --> C[O servidor de desenvolvimento aparece ao vivo e o hot reload funciona]
  B -- Não --> D[Um navegador neste computador transmite a página para você ao vivo]
```

Para ter a própria página no seu navegador em vez de transmitida:

- atrás da Cloudflare (um Cloudflare Tunnel, ou um nome que a Cloudflare encaminha ao Hydor por https), não é preciso configurar nada: a Prévia mostra a própria página no seu nome do Hydor na porta 8443, que a Cloudflare também leva até o Hydor.
  - `PREVIEW_CF_PORT` escolhe outra das portas que a Cloudflare transporta (2053, 2083, 2087 e 2096), e `0` desativa isso.
- na mesma rede, ou por uma VPN como Tailscale ou WireGuard, abra o app no endereço próprio deste computador: a porta funciona diretamente;
- atrás de um túnel ou de um proxy, dê à porta de prévia um nome de host próprio (preview.example.com → localhost:8791) e inicie o app com `PREVIEW_ORIGIN` definido com ele.

**Mostrar como imagem** em **Mais** (⋯) mostra imagens estáticas capturadas neste computador; **Recarregar** então tira uma nova.

A transmissão e as imagens precisam de um Chromium neste computador: o que o navegador usa ([Configurações → Recursos → Navegador](/settings?s=browser) pode baixar um). “As prévias estão desativadas” significa que o app foi iniciado com `PREVIEW_PORT=0`. A Prévia existe apenas para a máquina em que você abriu o app, não para outras máquinas para as quais você mude.

## Revisar as alterações de um agente em um app web

Quando um agente muda a aparência ou o funcionamento de um app web (um site ou um app com servidor de desenvolvimento, ou arquivos HTML), ele mostra capturas de tela para você revisar: antes da primeira alteração, uma imagem de cada tela que vai mudar e, quando termina, as mesmas telas de novo. Ele inicia o servidor de desenvolvimento do app antes, se não estiver rodando.

Um agente que tem capturas de tela como arquivos (ele as fez com um script, em outro navegador, ou as recebeu) as mostra do mesmo jeito, em um único cartão em vez de imagens coladas na resposta. Isso não precisa de Chromium neste computador e também funciona em uma [sessão confidencial](/guide/sessions#keep-a-session-confidential).

- As capturas de tela de uma resposta aparecem juntas, em um cartão de imagens pequenas, uma para cada tela.
  - O agente pode agrupar as telas sob títulos próprios (“Adicionar um servidor”, “Configurações”).
  - Um cartão **Antes** mostra as telas como eram; em um cartão **Antes e depois**, o par de uma tela é marcado como **Antes → depois**, com o antes e o depois divididos ao meio.
- As outras versões de uma tela fazem parte da imagem dela, não são imagens adicionais:
  - Um ícone de telefone marca uma tela que o agente capturou também no tamanho de um telefone, e um ícone de sol e lua marca uma que ele capturou também nos temas escuro e claro (quando só algumas telas têm os dois).
  - Quando uma resposta tem mais telas do que cabem em uma fileira, o cartão mostra a primeira fileira com **Mostrar tudo** embaixo (**Mostrar menos** as recolhe de novo).
- Clique em uma imagem para revisá-la: em uma tela larga, ela abre ao lado da conversa, como as páginas; em uma janela mais estreita ou no celular, sobre o app. As setas no topo vão para as outras telas da resposta. Se o agente escreveu uma nota sobre a tela, ela aparece no topo.
- Os botões de computador e telefone alternam entre os tamanhos, e os botões de lua e sol alternam entre os temas escuro e claro, quando o agente capturou os dois. **Ver em tamanho grande** abre as imagens sobre o app.
- Quando o agente forneceu uma imagem de antes para uma tela, o antes e o depois aparecem um sobre o outro: arraste o controle deslizante (ou pressione ← e →) para passar de um ao outro, ou escolha **Lado a lado**.
- Escolha **Marcar** para desenhar na imagem **Depois** com o tamanho e o tema selecionados ou na única imagem disponível. Para marcar a imagem **Antes**, abra-a primeiro com **Ver em tamanho grande**.
  - Desenhe à mão livre, adicione setas ou retângulos ou desfaça uma marca. No celular, faça o gesto de pinça para ajustar o zoom e arraste com dois dedos para se mover pela imagem.
  - Toque em um número para editar a nota ou em **Geral** para comentar a imagem inteira. **Adicionar à mensagem** coloca uma cópia marcada e os comentários no rascunho. Revise antes de enviar. O original permanece intacto.
- **Parece bom** e **Mudar algo** colocam uma linha sobre a tela na caixa de mensagem, para você completar e enviar.
- Em uma tela larga, o depois de uma tela abre ao lado da conversa automaticamente quando chega.
- Uma imagem de depois sem uma de antes aparece sozinha, com “Sem imagem de antes para comparar”; o agente é orientado a capturar a de antes primeiro da próxima vez.

Você também pode pedir uma captura de tela a qualquer momento: “mostre a página de configurações no celular” ou “no tema escuro” (um site que segue o claro ou escuro do seu computador aparece no que você indicar e, caso contrário, no claro).

Uma página que um agente criou para a conversa ou guardou em um projeto (um protótipo, um relatório) é mostrada como o app a exibe, no tema escuro, a menos que o claro seja pedido, para que o agente veja o que não ficaria legível antes de você.

As imagens que o app captura de um app web são feitas neste computador por um Chromium ([Configurações → Recursos → Navegador](/settings?s=browser)); as que um agente mostra a partir de arquivos são copiadas para o app. De qualquer forma, ficam guardadas com a sessão, então permanecem depois que o agente limpa os próprios arquivos: elas saem quando a sessão é excluída, e as mais antigas saem primeiro quando passam de 500 MB no total.

## Acompanhar este computador no Monitor

Clique em **Sistema** e depois em **Monitor**, ou vá para o [Monitor](/system/monitor). No topo, você vê o nome do computador e há quanto tempo ele está ligado. Em janelas mais largas, também aparece o sistema operacional.

![Monitor com leituras em tempo real, seis seções e gráficos de CPU, memória, rede e armazenamento](images/files-git-monitor.webp)

Os gráficos pequenos mostram os últimos dois minutos. Clique em um indicador para ver os detalhes.

- **CPU** mostra o uso do processador e as médias de carga. **Memória** indica quanto do total de RAM está em uso.
- **GPU × n** mostra o uso médio e a memória gráfica em uso quando há GPUs NVIDIA.
- **Rede** mostra quantos dados são recebidos e enviados por segundo. **Armazenamento** mostra quantos dados são lidos e gravados por segundo.

Use a barra abaixo dos indicadores para alternar entre as seis seções. Ela continua visível quando você rola a página.

- **Gráficos** é a primeira seção a abrir. Ela mostra a atividade da CPU, da memória, da rede e do armazenamento. Confira a carga de cada núcleo, a temperatura da CPU quando disponível, a RAM usada e disponível, o cache, os buffers e a memória de troca (swap). Escolha **Detalhes** no gráfico de rede ou de armazenamento para saber mais.
- **Sessões** mostra, no Linux e no Mac, quantos programas cada sessão ativa executa e quanto de CPU e memória eles usam. As sessões que mais usam memória aparecem primeiro. Clique no nome de uma sessão para abri-la.
  - Clique nos limites no topo para alterá-los, mesmo quando não há sessões ativas ([Limitar cada sessão](/guide/app#limit-each-session)).
- **Processos** mostra até 12 dos programas que mais usam **CPU** ou **Memória**. Escolha **GPU**, quando disponível, para ordenar pelo uso da memória gráfica (VRAM).
  - Pesquise por nome do processo, comando, usuário ou ID do processo (PID). A busca abrange todas essas listas e ordena os resultados pelo recurso escolhido.
  - Clique no nome de um processo para ver o comando, o PID e o usuário. Clique de novo para ocultar os detalhes. Você também pode passar o ponteiro sobre uma linha para ver o comando.
- **Rede** mostra como as velocidades de download e upload variam ao longo do tempo e as taxas atuais de cada interface de rede.
- **Armazenamento** mostra como variam as velocidades de leitura e gravação e, para cada disco, o sistema de arquivos, a capacidade e o espaço usado e livre.
- **Hardware** mostra o modelo do processador, o número de threads, o sistema operacional, o kernel e a memória gráfica quando disponível.
  - **Sensores** mostra as temperaturas, inclusive as das GPUs. Valores a partir de 85 °C aparecem em vermelho.
  - Cada **GPU** tem um gráfico de uso. Você também vê o uso de memória e o consumo de energia com seus limites, a temperatura, a velocidade da ventoinha, o estado de desempenho e a frequência de clock.

Em **Gráficos** e **Sessões**, você também vê os **Kernels de notebook** em execução, com o ambiente, o estado e o uso de memória de cada um. Clique no nome de um notebook para abri-lo. No app para desktop, use **Mostrar no Finder**, **Mostrar no Explorador de Arquivos** ou **Mostrar na pasta** para localizá-lo. Escolha **Encerrar** para parar um kernel.

Enquanto a página está aberta, os gráficos são atualizados a cada 2 segundos e mostram até 10 minutos de histórico.

## Peça a um agente

- “Compare os dois arquivos que anexei e liste as diferenças sem alterar nenhum deles.”
- "No arquivo que tenho aberto, adicione um comentário acima de cada função dizendo o que ela faz."
- "Compartilhe minha pasta ~/Documents/Thesis com quem tiver o link, somente para visualização, por uma semana."
- "Quem tem acesso ao arquivo notes.md que tenho aberto?"
- "Copie os PDFs de ~/Downloads desta semana para o meu projeto Impostos 2026."
- "Mova a planilha de acompanhamento de leituras do meu projeto Tese para a pasta de notas dele."
- "Como faço para ler um PDF uma página por vez?"
- "Preencha ~/Downloads/rental-application.pdf com os meus dados e me pergunte o que você não souber."
- "Resuma meus destaques e notas em ~/Papers/sparse-retrieval.pdf, com o número da página do PDF para cada ponto."
- "Quais das minhas notas sobre o artigo que tenho aberto discordam do que o artigo diz?"
- "Guarde minhas notas sobre ~/Papers/attention.pdf no meu projeto Tese."
- "Destaque em verde cada frase de ~/Papers/sparse-retrieval.pdf que apresenta um resultado, com uma nota dizendo de qual experimento ela vem."
- "Junte os PDFs de ~/Documents/Scans em um só arquivo, com a capa primeiro, e endireite as páginas que estão de lado."
- "Quais arquivos em ~/code/shop mencionam o checkout, e o que cada um faz com ele?"
- "Adicione uma coluna a ~/Documents/people.csv com a participação de cada pessoa no total."
- "Quantos pedidos em ~/data/orders.parquet não têm desconto, e o que eles têm em comum?"
- "Analise ~/data/events.jsonl e me diga por que os erros aumentaram na sexta-feira."
- "Crie um notebook em ~/code/ml que treine um pequeno classificador de imagens, execute-o e configure um ambiente em que eu possa executá-lo."
- "Abra um pull request para o branch desta sessão, com um título e uma descrição escritos a partir dos commits."
- "Vincule https://github.com/acme/site/pull/42 a esta sessão."
- "As verificações do pull request desta sessão já passaram?"
- "Escreva um guia de leitura para o que este branch muda."
- "Resolva os conflitos de merge em ~/code/shop-api: mantenha o que cada lado pretendia e depois me diga o que você escolheu."
- "Como reviso cada alteração em ~/code/shop-api e deixo os arquivos de teste de fora do próximo commit?"
- "A busca ficou lenta depois da v2.3 em ~/code/shop-api: encontre o commit que a deixou lenta."
- "Quais servidores de desenvolvimento estão em execução neste computador agora?"
- "Aumente o botão da página de checkout e me mostre o antes e o depois em um celular, no tema escuro."
- "Execute os testes do Playwright que tiram capturas de tela de cada página e depois me mostre as capturas sob um título para cada parte do app, com as do celular ao lado das do computador."
- "Como vejo qual sessão usa mais memória? Como encontro um processo pelo PID no Monitor?"
- “Como desenho nesta captura e envio as alterações para você?”

Os painéis de Navegador e Arquivos abrem sem deslizar enquanto o app está oculto, para estarem prontos quando você voltar. Sua escolha de movimento continua valendo em primeiro plano.

- Por que o painel Perguntar abre sem animação quando volto ao app?
