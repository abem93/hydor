# Apps

Um app é uma tarefa que você executa várias vezes: você preenche um formulário curto, pressiona Executar, e um agente faz o trabalho e devolve o resultado, em uma visualização feita para ele (páginas para percorrer e agir, com mapas, gráficos, imagens e vídeos) ou como um cartão e tabelas.

Este tópico aborda:

- os apps prontos e como executar um, com as chaves de que um app precisa;
- como pedir a um agente que execute um app para você em qualquer sessão;
- como criar seus próprios apps (etapas, uma visualização, arquivos próprios, dados, memória, uma tela);
- como compartilhar um app (uma chave de API, outros agentes, uma página pública, linhas de um CSV) e repassá-lo como arquivo;
- apps web, que têm páginas próprias.

Os serviços aos quais os agentes se conectam ficam ao lado dos apps: veja [Apps conectados, chaves e ferramentas](/guide/connections).

![Apps: os seus e os prontos, que já vêm instalados](images/apps.webp)

O aplicativo Tauri completo para macOS também executa seus aplicativos web e prévias de desenvolvimento neste Mac.

## O que é um app

Um app é uma pequena ferramenta para uma tarefa específica que ajuda você a ver e encontrar informações: você responde a algumas perguntas, as etapas dele pesquisam e calculam, e a resposta aparece em uma visualização feita para ele (mapas, gráficos, tabelas, cartões). Os apps são pequenos de propósito: cada um responde bem a um tipo de pergunta, em vez de ser um programa grande.

Você usa um app de duas maneiras:

- Abra-o na página Apps e preencha o formulário.
- Peça o que ele faz em qualquer sessão, e o agente o executa para você ali.

Um app reúne tudo de que uma tarefa precisa, exceto os detalhes que mudam a cada vez:

- **O formulário**: as perguntas que alguém responde antes de cada execução (“Para onde?”, “Quantos dias”).
- **A tarefa**: o que se pede ao agente, com as respostas inseridas.
- **A resposta**: os campos do resultado (um resumo, uma lista, uma tabela) que o agente preenche ao terminar. Um app sem campos de resposta devolve a resposta do agente.
- **Quem faz**: o agente, o modelo ou nível dele, o modo e as ferramentas que ele pode usar.

Sempre que você envia o formulário, o Hydor começa uma **execução**. Ela pode realizar uma tarefa ou seguir vários passos. Algumas execuções fazem uma pausa para aguardar sua resposta ou aprovação. Quando o resultado estiver pronto, você pode pedir alterações na mesma execução.

Abra a página Apps pelo bloco **Apps** na barra de ícones, ou acesse [/apps](/apps). No celular, a barra lateral é uma gaveta: abra-a primeiro. Você também pode encontrar qualquer app, seu ou pronto, digitando o nome dele na caixa de busca (Ctrl+K, ⌘K no Mac).

## Conheça a página Apps

No computador, a coluna **Biblioteca** ao lado da barra de ícones mostra a seção aberta e o número de apps. No topo, **Novo app** abre o menu de criação. Use **Ocultar barra lateral** e **Mostrar barra lateral** (Ctrl+B) para ocultar ou exibir a coluna.

![A página Apps: a coluna de lugares à esquerda, a caixa de busca e seus próprios apps à direita](images/apps-places.webp)

**Novo app** tem um menu:

- **Escolher o que criar**
- **Descreva para um agente**
- **Começar do zero**
- **Instalar a partir de um arquivo**

Os lugares da coluna:

- **Todos os apps**: a página inteira, como descrito abaixo.
- **Favoritos** mostra os apps fixados, **Recentes** os que você executou há pouco e **Seus próprios apps** os que você criou ou adicionou. As três seções aparecem mesmo vazias.
- Em **Categorias**, você vê quantos apps há em cada categoria. Escolha **Pesquisa**, **Compras** ou outra categoria para ver seus apps junto com os apps prontos.
- **Apps web**: os apps web que você criou ou adicionou ([Um app web em palavras simples](#a-web-app-in-plain-words)).
- **Apps conectados**, depois de uma linha: os serviços que todo agente pode usar, conectados uma só vez, com as chaves que eles usam ([Abrir Apps conectados](/guide/connections#open-connected-apps)). A linha dele os conta.

O lugar fica no endereço, então um link o abre:

- `/apps`, `/apps?place=pinned`, `/apps?place=recent`, `/apps?place=own`
- `/apps?kind=Research`
- `/apps?place=web`
- `/apps/connected`

No celular ou em uma janela estreita, use o menu abaixo de **Apps** para acessar as mesmas seções, incluindo **Apps web** e **Apps conectados**. **Novo app** continua no topo.

**Todos os apps**, de cima para baixo (os outros lugares mostram apenas a sua parte, sob a mesma linha):

- Busque na seção atual por tarefa, nome, categoria, pergunta, campo do resultado ou título de página. Ao mudar de seção, a busca é limpa. Em **Todos os apps**, a busca abrange toda a biblioteca.
  - Cada palavra digitada precisa corresponder a algo, e um plural encontra o singular: “receitas” encontra um app de receita.
  - Ela procura entre os seus, os prontos, os que você desinstalou e os blocos de construção, com a melhor correspondência primeiro.
  - Enter abre o primeiro; Esc limpa a caixa.
- **Favoritos** aparece primeiro. Selecione **Usar** para abrir o formulário ou a página de um app. Toque no alfinete no canto superior direito do cartão para adicionar o app aos favoritos ou removê-lo.
  - **Fixar no topo**, no **Mais** (⋯) do cartão de um app ou no menu **Mais** da página dele, o coloca aqui, e **Desafixar** ali o tira.
  - Arraste um bloco para movê-lo (no celular, pressione e segure primeiro), ou use o **Mais** (⋯) do bloco: **Desafixar**, **Mover para a esquerda** e **Mover para a direita**.
  - Até 12 apps; o app os guarda, então todos os dispositivos mostram os mesmos.
- **Recentes**: os apps que você executou há pouco, cada um uma vez, o mais recente primeiro (até 8).
  - Conta as execuções feitas pelo formulário, pela página ou tela do próprio app, ou executadas para você por um agente em um chat.
  - Cada cartão diz o que foi pedido por último, em que pé está essa execução e quando.
  - Seus botões: **Abrir o resultado** (um app com visualização própria abre na página dele), **Responder** enquanto espera por você, **Acompanhar** enquanto trabalha, ou **Abrir a execução** quando falhou ou foi interrompida; e **Executar de novo**, que abre o formulário preenchido com as mesmas respostas.
  - **Últimas execuções**, ao lado do título, desdobra suas últimas execuções (até seis) como uma lista. Antes de você usar um app, elas são a parte, sob esse nome.
  - As execuções a partir de linhas de um CSV e de páginas públicas ficam fora dessa lista, sob o app delas. O mesmo vale para as de um app que abre em página própria (Explore), que mostra as últimas execuções ali.
- Antes da primeira execução, **Começar com** oferece até quatro apps instalados, como **Previsão do tempo** e **Planejador de viagens**. Os apps fixados ficam em **Favoritos**. **Saiba mais** abre [O que é um app](#what-an-app-is).
- Em **Seus próprios apps**, você vê os apps que criou ou instalou a partir de um arquivo. Você também pode [escolher o que criar](#choose-what-to-make). Se tiver quatro apps próprios ou mais, use o botão ao lado do título para ordenar por **Mais usados**, **De A a Z** ou **Mais recentes**. Este dispositivo lembra sua escolha.
- Os apps prontos são agrupados pelo que você quer fazer, como **Planejar uma viagem ou um passeio**. Use as categorias da biblioteca para filtrar a lista. Cada cartão mostra uma prévia das páginas que você pode abrir no resultado.

Todo cartão, inclusive os seus, tem o mesmo tamanho. Ele mostra:

- o ícone, o nome e o que o app faz;
- pequenas marcas (aponte para uma para ver o texto): a resposta abre em uma visualização própria, com mapas, gráficos e tabelas; funciona em chats, então você pode pedir o que ele faz em qualquer sessão e o agente o executa ali; precisa de uma chave que o app ainda não tem; **Público** quando a página pública está aberta;
- **Não instalado** ou **Bloco de construção**, quando for o caso, e quando foi executado pela última vez.

Em **Mais** (⋯), no canto inferior direito, você encontra as perguntas do formulário e as opções **Abrir**, **Fixar no topo** ou **Desafixar** e **Baixar como arquivo**. Se não encontrar nada em **Todos os apps**, **Descreva para um agente** inicia o Criador de apps com suas palavras.

Abaixo deles:

- **Apps prontos para instalar**: aparece depois que você desinstala um app pronto. Cada cartão mostra o tipo, o que ele faz e o que você obtém dele (as páginas da visualização, como **Sua viagem**, **Dia a dia**, **Reservar com antecedência** e **Orçamento** do Planejador de viagens), e **Instalar** (veja [Instalar ou desinstalar um app pronto](#install-or-uninstall-a-ready-made-app)).
- **Blocos de construção** (recolhidos, com a contagem): pequenos apps feitos para serem etapas dos seus próprios (resumir uma página, traduzir, responder a partir da web, classificar em tipos, extrair os fatos), com os blocos que você mesmo criou; **Adicionar uma etapa** os oferece nas etapas de todos os apps.

O estado de uma execução aparece como um selo: **Aguardando** (na fila), **Iniciando**, **Em andamento**, **Precisa de você** (espera uma aprovação ou uma resposta), **Concluído**, **Falhou** ou **Interrompida**.

Solte o arquivo de um app (`.hydor-app` ou `.json`) em qualquer lugar da página para instalá-lo: o cartão que diz o que ele é abre primeiro (veja [Compartilhar um app como arquivo](#share-an-app-as-a-file)).

No celular, a página é uma coluna, sem os lugares (as duas abas e os chips de tipos os substituem). Os apps fixados e os usados recentemente são linhas que rolam para o lado, assim como os chips de tipos, e os cartões mostram apenas o nome e o que fazem.

## Usar um app pronto

Estes vêm com o Hydor, já instalados: estão entre **Seus apps** desde o início, e os agentes podem executá-los para você nas suas sessões (veja [Peça a um agente que execute um app para você](#have-an-agent-run-an-app-for-you)).

- Cada um funciona em etapas: a página dele mostra **Como funciona**, e **Como grafo** (ou **Torná-lo meu**) os abre no construtor.
- Cada um devolve a resposta em uma tela própria, com páginas para cada parte e botões que fazem coisas (veja [A tela do app](#its-view)).
- As etapas de agente deles são executadas com o primeiro entre Claude Code, Codex e Custom que estiver conectado aqui, a menos que você [escolha outro](#pick-the-agent-model-effort-and-mode). As etapas rápidas consultam o modelo auxiliar (Configurações → Modelos).
- Os que têm uma pergunta “Deixar-me…” só esperam por você no meio do caminho quando você marca a opção e há alguém para responder: ao executar pelo formulário do app, ou por um agente em uma das suas sessões.

**Os apps de pesquisa e trabalho**

- **Relatório de pesquisa aprofundada**: um relatório com fontes sobre qualquer pergunta, com busca na web, fatos conferidos entre si e cada afirmação citada.
  - Você informa o assunto, o foco, a profundidade e para quem é. **Profundidade**, **Escrito para** e **Deixar-me verificar as perguntas primeiro** partem da sua última resposta.
  - Ele planeja as perguntas, pesquisa três por vez, classifica as fontes, lê as melhores páginas lado a lado, pesquisa de novo onde falta fonte para uma pergunta e escreve o relatório com citações numeradas. **Deixar-me verificar as perguntas primeiro** faz com que ele espere você manter ou alterar as perguntas.
  - A tela dele tem **Resumo** (a pergunta, o grau de certeza e as principais conclusões, cada uma com **Aprofundar**, que inicia um relatório próprio sobre ela), **Relatório completo** (com **Copiar o relatório**) e **Fontes**, que você pode mostrar por editora.
  - O relatório é escrito no seu idioma, assim como os títulos e a lista de fontes. Ele pesquisa no idioma que encontra as melhores fontes e considera governos, universidades, emissoras públicas e agências de notícias de outros países como fontes estabelecidas, e não só as de língua inglesa.
- **Planejador de viagens**: um plano dia a dia conferido com as suas datas (horários de funcionamento, eventos, tempos de deslocamento), com orçamento e o que reservar com antecedência.
  - Ele define as datas e depois busca eventos e feriados, o clima (a previsão, quando a viagem está a dez dias ou menos), o que ver, onde ficar e como se locomover, tudo lado a lado.
  - Em seguida planeja os dias e soma o orçamento. **Deixar-me escolher antes de planejar** faz com que ele pergunte onde ficar e o que não pode faltar.
  - O que ele descobre sobre o clima, o que está acontecendo e como se locomover entra na resposta como foi encontrado. A região de cada dia é consultada (Open-Meteo, depois OpenStreetMap) para o mapa, em vez de adivinhada, então uma viagem de carro mantém suas paradas.
  - Um orçamento em outra moeda que não a da viagem é convertido pela taxa do Frankfurter, e o orçamento informa de que dia é a taxa.
  - Ele escreve no seu idioma: os dias da semana, os números e o total do orçamento são escritos como o seu idioma escreve, as temperaturas ficam nas suas unidades, e um orçamento em outra moeda é convertido para a que está em [Sobre você](/settings?s=apps&find=About%20you).
  - **Quem vai**, **O que você gosta**, **Ritmo** e **Deixar-me escolher antes de planejar** partem da sua última resposta.
  - A tela dele tem estas páginas:
    - **Sua viagem**: a viagem em números, o plano, os dias de relance e dicas. **Tranquilo**, **Equilibrado** ou **Mala pronta**, e **+ Mais um dia**, planejam de novo desse jeito.
    - **Dia a dia**: uma linha do tempo em que você marca cada manhã, tarde e noite, com cada dia encabeçado por uma imagem do seu principal ponto turístico, e um mapa da região de cada dia.
    - Uma página para cada dia: a imagem dele, com **Copiar o dia** e **Pesquisa** sobre a região.
    - **Mapa**: a região de cada dia em um mapa, numerada e ligada em ordem.
    - **Reservar com antecedência**: uma lista para marcar conforme você reserva.
    - **Bom saber**: o clima nas suas datas e o que levar, o que está acontecendo com as datas, feriados e fechamentos, como chegar e como se locomover.
    - **Orçamento**: um gráfico e cada estimativa.
- **Comparar produtos**: preços atuais, avaliações independentes e problemas conhecidos, ponderados pelo que importa para você, com uma escolha clara.
  - Quando você descreve uma necessidade em vez de citar produtos, ele encontra primeiro as opções (**Deixar-me escolher quais comparar**). Depois examina cada uma, três por vez, dá notas e as classifica pelo que importa para você.
  - A tela dele tem **A escolha** (o produto com sua imagem, seu preço e o motivo, e os outros que ele considerou), **Lado a lado** (a nota de cada um de 100 em um gráfico, depois cada um com sua imagem, pontos fortes e fracos, com a escolha marcada), uma página para cada produto (com **Pesquisar como isso se sustenta**) e **Atenção**.
  - A resposta dele também nomeia **A escolha**, como a comparação a lista, para os programas.
  - **Onde você vai comprar** parte do seu país em [Sobre você](/settings?s=apps&find=About%20you), e os preços vêm primeiro de lojas desse país.
  - Ele distingue as lojas dos testadores independentes de muitos países (Grécia, Japão, Espanha, Itália, Países Baixos, Polônia, Brasil, Alemanha, França e outros), de modo que uma loja local nunca é confundida com uma avaliação. Ele escreve no seu idioma, até a tabela de notas.
- **Perguntas sobre documento**: respostas a partir de um documento que você anexa, cada uma com a passagem exata e onde ela está.
  - Ele lê o documento, encontra as passagens para cada pergunta, responde três por vez com um resumo ao lado e pede a um agente que leia tudo quando uma pergunta continua sem resposta.
  - A tela dele tem **Respostas** (cada uma com sua passagem e onde ela está; **Encontrar uma pergunta** reduz a lista, e **Perguntar mais sobre este documento** executa de novo com novas perguntas e o mesmo arquivo) e **O documento**.
  - Ele encontra passagens em um documento em qualquer escrita, inclusive japonês e chinês, e responde no idioma da sua pergunta; uma citação fica como o documento a escreve.
- **Das notas de reunião às ações**: decisões, itens de ação com responsáveis e datas, perguntas em aberto e um e-mail de acompanhamento, a partir de notas brutas ou de uma transcrição.
  - Ele divide as notas, extrai o que foi decidido, calcula os prazos a partir de hoje e pergunta quem assume as ações que ninguém assumiu (**Pergunte-me quem assume o que ninguém assumiu**). **Quem estava presente** e essa pergunta partem da última vez.
  - A tela dele tem **Visão geral** (quem veio, a reunião em números, o resumo e o que foi decidido), **Ações** (marque cada uma quando for concluída, ou mostre as de uma pessoa), **E-mail de acompanhamento** (com **Copiar o e-mail**) e **Ainda em aberto**.
  - Ele escreve o resumo, as ações e o e-mail de acompanhamento no idioma das notas e lê cada prazo delas em qualquer idioma (o modelo calcula a partir do dia da reunião, e o programa lê as palavras em inglês para o que sobrar).
- **Carta de apresentação**: uma carta para uma vaga, baseada em evidências reais da sua experiência, com as lacunas apontadas com honestidade.
  - Ele lê o anúncio da vaga, identifica o que o cargo pede, pesquisa a empresa enquanto relaciona as suas evidências, escreve a carta e depois a confere e revisa até duas vezes.
  - A tela dele tem **A carta** (em uma página própria, com **Copiar a carta**; **Quente**, **Confiante** ou **Formal**, e **Curto** ou **Padrão**, escrevem-na de novo desse jeito), **Por que você se encaixa** (cada requisito ao lado da sua evidência) e **Lacunas para se preparar**, para marcar.
  - **Sua experiência**, **Tom** e **Comprimento** partem da sua última resposta, então você cola o seu currículo uma só vez.
  - A carta é escrita no idioma do anúncio, já que a empresa a lê; o seu encaixe e as lacunas ficam no seu. Uma carta em japonês, chinês ou tailandês tem as palavras contadas corretamente, e a empresa pode ser citada em qualquer forma do nome.
- **Plano de aula**: uma aula com horários, planejada a partir dos objetivos, com atividades, verificações de compreensão, apoio e desafio extra.
  - Ele confere os fatos que ensina e distribui os minutos para que a soma feche.
  - A tela dele tem **Visão geral** (os objetivos e os materiais para marcar conforme você os prepara), **Linha do tempo** (a aula como uma faixa só, cada atividade tão larga quanto seus minutos, depois cada atividade), **Apoio e verificações** e **Plano completo** (com **Copiar o plano**).
  - **Ensinado em** define o idioma da aula, dos materiais impressos e dos títulos do plano (se ficar vazio, é o seu idioma). **Alunos**, **Duração em minutos**, **Configuração**, **Com o que você tem para trabalhar** e **Ensinado em** partem da sua última resposta.
- **Estúdio de podcast**: uma conversa de podcast entre duas pessoas sobre o que dizem as fontes de um projeto. Dura de 2 a 15 minutos e você pode ouvir no Hydor ou baixar em MP3.
  - Com o plugin incluído **Podcast Studio**, o Hydor extrai texto de arquivos `.txt`, `.md` e `.html`, além de arquivos PDF, Office e OpenDocument, na pasta `podcast/` do projeto selecionado. Antes de **Executar**, o formulário estima o texto legível sem chamar uma IA. Se fontes e instruções couberem, o redator recebe o texto completo. Caso contrário, o modelo auxiliar do Hydor lê material longo em partes e o condensa em notas por arquivo focadas no tema, o que pode usar mais tempo e processamento do modelo. Não há limite fixo de caracteres no total. Os limites de segurança de quantidade de arquivos e bytes permanecem. Só arquivos que não podem ser lidos ou condensados são ignorados, com o motivo no aplicativo. O Hydor usa os demais arquivos. Se nenhum for legível, o processo para. O conhecimento indexado continua usando trechos selecionados e exclui projetos compartilhados e de membros.
  - Você escolhe o **Comprimento** (2, 3, 5, 10 ou 15 minutos), o público em **Para quem é** (de crianças de 6 a 9 anos a pesquisadores) e a **Expressividade (de 0 a 10)** (0 para uma conversa calma e direta, 3 amigável e natural, 6 animada com discordâncias respeitosas e 10 muito animada). Você também escolhe o **nome** e a **voz** de cada pessoa e decide se quer **Gerar também o áudio**. O Gemini TTS oferece 30 vozes com indicação de gênero. Se deixar um nome em branco, o app sorteia um que combine com a voz.
  - Antes de aprovar o áudio, você revisa o roteiro completo. Com sua aprovação ou com **Aprovar o roteiro automaticamente** ativado, as falas exatas, as vozes e as instruções de interpretação são enviadas ao Gemini TTS pelo OpenRouter, o que pode gerar cobrança. Os documentos de origem nunca são enviados ao TTS.
  - Episódios longos são gerados em partes de cerca de 25 falas e reunidos em um único MP3, sempre com as mesmas duas vozes.
  - A tela do episódio inclui **Ouvir** (o áudio), **Roteiro da conversa** (cada fala com quem fala, como a fala é dita e de qual fonte vem, além de **Copiar o roteiro**) e **Fontes usadas**.
- **Resumo semanal de notícias**: a última semana nos assuntos que você acompanha, a partir de reportagens originais, com duplicatas unidas e o porquê de cada notícia importar.
  - Ele pesquisa a semana de cada assunto, três por vez, une as mesmas notícias, lê as melhores e escolhe quais manter, com espaço para pelo menos uma notícia de cada assunto que tenha uma (doze no máximo). Um assunto diz “Nenhuma notícia de verdade esta semana” só quando não teve nenhuma.
  - A tela dele tem **Reportagens** (cada uma com a imagem da própria página; mostre as de um assunto, marque cada uma como lida ou use **Pesquisa** em uma) e **O resumo** (com **Copiar o resumo**).
  - Ele escreve no seu idioma e, quando não é o inglês, busca as notícias nele e em inglês.
  - **Região ou idioma** parte do seu país em [Sobre você](/settings?s=apps&find=About%20you); **Assuntos**, **Deixar de fora** e **Comprimento** partem da sua última resposta. Sites de outros países não são tomados por agregadores nem por não originais, porque uma lista de sites em inglês não os inclui.
- **Explicar um contrato**: o que um acordo diz em palavras simples: termos-chave, datas, o que é incomum e o que perguntar antes de assinar. Anexe o arquivo ou cole o texto.
  - Ele o divide em cláusulas, lê as partes lado a lado e pede a um agente que dê uma segunda olhada em qualquer ponto grave. **Seu lado** parte da sua última resposta.
  - A tela dele tem **Resumindo** (o que diz, os sinais de alerta em números e as perguntas a fazer, com **Copiar as perguntas**), **Sinais de alerta** (por gravidade, para mostrar um tipo), **Termos-chave** e **Datas**.
  - Ele explica no seu idioma, seja qual for o idioma do contrato, citando as palavras exatas dele.
  - Ele reconhece cláusulas escritas como “Article 5”, “Artikel 5”, “Artículo 5”, “Άρθρο 5”, “§ 5” ou “第5条”, além das numeradas. Quando o contrato era longo demais para ser lido inteiro, a primeira página da tela dele informa quanto foi lido.
- **Criar um app web pequeno**: um app funcionando a partir de uma descrição, em HTML, CSS e JavaScript simples que abre a partir de um arquivo, testado antes de ser entregue.
  - Ele planeja o app (**Deixar-me verificar o plano antes de criar**), cria, testa e corrige até os testes passarem, no máximo duas vezes. **Para quem é**, **Aparência** e a pergunta sobre o plano partem da sua última resposta.
  - A tela dele tem **O que foi criado** (como abrir, seus arquivos e **Criar de novo com uma mudança**) e **Próximos passos**, para marcar. Os textos do próprio app ficam no seu idioma.

**Os apps para o dia a dia**

Estes são menores e mais rápidos. Eles obtêm dados reais de serviços gratuitos quando há (Open-Meteo para o clima, TheSportsDB, TheMealDB para receitas, TVmaze, CheapShark, Open Library, Wikipedia, Wikidata, OpenStreetMap), um programa calcula o que precisa ser exato e um modelo rápido lê, escolhe e diz tudo em palavras simples. Nenhum precisa de chave.

Eles conhecem você e leem e escrevem no seu idioma. Uma pergunta sobre algo que [Sobre você](#what-apps-know-about-you) guarda parte dessa informação:

| Uma pergunta sobre | Parte de Sobre você em |
| --- | --- |
| Suas unidades (**Métrica** ou **Imperial**) | **Previsão do tempo**, **Melhor época para ir** |
| Onde você mora | o lugar em **Previsão do tempo** e **O que fazer**; **Onde você vai comprar** em **Ideias de presente** |
| Sua moeda | **Plano de economia** |
| O que você come | **Cozinhe com o que você tem**, **Plano de refeições e lista de compras** |
| As pessoas da casa | o plano de refeições |
| Seus serviços de streaming e país | **O que assistir** |
| Os times que você acompanha | **Acompanhamento de time** e **Prévia da partida** (com vários, o primeiro é consultado, e você pode citar outro) |

O que você não precisa ver se recolhe em uma linha sob o formulário, com **Alterar**; o lugar fica no formulário, preenchido.

O que Sobre você não tem campo para guardar parte da sua última resposta:

- com quantos dias de antecedência olhar o clima, o tempo de preparo, o que você gosta e não gosta no plano de refeições;
- filme ou série, a plataforma, o orçamento e o que você gosta em **Buscador de jogos**;
- a dificuldade e o número de perguntas do quiz, a ficção ou o tamanho em **Buscador de livros**;
- o que você gosta em **O que fazer**, o interesse do plano de economia, quanto de uma linha do tempo e a que distância ao redor de um lugar.

Eles escrevem no idioma que você usa:

- o céu em palavras, os dias e os meses, os anos antes da era comum;
- dinheiro: **Plano de economia** o escreve como o seu idioma faz, “€20.000” ou “20.000 €”;
- a Wikipedia é consultada primeiro no seu idioma e em inglês quando não há página.

**Cozinhe com o que você tem** entende uma lista da geladeira em grego, japonês ou qualquer outro idioma e mostra o que cada receita usa nas suas próprias palavras.

- **Previsão do tempo**: os dias à frente em qualquer lugar: máximas, mínimas e chance de chuva em gráficos, as próximas 48 horas, os melhores dias para o que você planeja, o que vestir e o que observar.
  - Informe um lugar (uma cidade, ou uma com sua região, como “Paris, Texas”).
  - A tela dele tem **Previsão** (o tempo agora, cada dia como um bloco que abre suas horas, e os gráficos; **Em °F** ou **Em °C**, e **Olhar 14 dias à frente**, executam de novo desse jeito), **Próximas 48 horas** e **O que vestir** (com **Copiar a previsão**, **Melhores meses para ir** e um mapa do lugar).
- **Melhor época para ir**: o clima mês a mês em qualquer lugar, com a média dos últimos cinco anos: temperaturas, dias de chuva e horas de sol em gráficos, cada mês com nota para o que você quer fazer lá (passeios pela cidade, praia, trilhas, neve, fugir do calor).
  - A tela dele tem **Mês a mês** (uma foto do lugar no alto, os melhores meses, os doze meses coloridos conforme o quanto cada um serve, os gráficos; **Ideal para** escolhe outro tipo de viagem), **Quando ir** (os melhores meses e por quê, os meses a evitar, dicas) e **Os números**.
- **Acompanhamento de time**: as próximas partidas, os últimos resultados e a forma de qualquer time, onde ele está na tabela e as notícias da semana.
  - A tela dele tem **A equipe** (seu escudo, sua forma em letras coloridas, a próxima partida com **Ver prévia**), **Resultados** (gols marcados e sofridos em um gráfico), **Próximos jogos** (cada um com **Prévia**, que inicia uma Prévia da partida) e **Notícias**.
- **Prévia da partida**: dois times antes de se enfrentarem: a forma deles, os últimos confrontos, as notícias dos times e o que os especialistas esperam, com as chances de cada resultado.
  - A tela dele tem **Prévia** (os dois escudos, o resultado provável, as chances em uma barra só), **Forma e reuniões** (quem venceu os últimos confrontos, em um gráfico) e **Notícias do time** (com **Copiar a prévia** e **Acompanhar** o time).
- **Cozinhe com o que você tem**: receitas para o que está na sua geladeira: o que cada uma usa do que você tem e o que você precisaria, com fotos, os passos cronometrados e um vídeo quando há.
  - Diga a sua dieta e quanto tempo você tem; sal, óleo e temperos contam como disponíveis, a menos que você diga o contrário (e **Pescetariano** está entre as dietas).
  - A tela dele tem **Receitas** (**Algo mais rápido** executa de novo), uma página para cada receita (seus passos em uma faixa só de minutos, marcados conforme você cozinha, seus ingredientes marcados quando você os tem, **Copiar os passos**) e **O que comprar**.
- **Plano de refeições e lista de compras**: jantares para uma semana (até duas) escolhidos para a sua casa, dieta e gostos, cada um com sua receita e foto, e uma lista de compras para todos.
  - A lista soma as quantidades e as ajusta ao número de pessoas (as receitas rendem quatro porções, e a lista informa isso), por corredor.
  - O que você não quer (“sem cogumelos”) também é entendido no seu idioma. Um jantar que não serve à dieta é trocado por um das opções que serve; só aquele que nada pôde substituir é citado sob a semana.
  - A tela dele tem **A semana** (**Planejar outra semana**), uma página para cada jantar (seus ingredientes, modo de preparo e vídeo), **Lista de compras** (mostre um corredor, marque os itens conforme compra, **Copiar a lista**) e **Dicas**.
- **Ideias de presente**: presentes pensados para alguém dentro do seu orçamento, objetos e experiências, cada um com o motivo de servir à pessoa, seu preço usual e um para comprar agora, com preço e loja.
  - A tela dele tem **Ideias** (cada uma com uma imagem do que comprar, por tipo; **☆ Guardar** as que você gosta, **Mais como este** executa de novo) e **Por preço** (as faixas de preço em um gráfico).
- **O que assistir**: filmes e séries escolhidos para o seu humor de hoje à noite, com onde cada um está disponível no seu país (nos seus serviços primeiro), sua duração, seu trailer e por que combina.
  - A tela dele tem **Hoje à noite** (a escolha para hoje à noite, depois as outras; um ▶ em uma imagem indica que há trailer), uma página para cada (com o trailer rodando ali, com **Já vi: escolher de novo**) e **Lado a lado**.
- **Buscador de jogos**: jogos escolhidos pelo que você gosta e onde joga (Nintendo Switch 2 entre as opções), já lançados, em breve (com a data de cada um), ou ambos, cada um com sua imagem e trailer, por que combina e quanto tempo leva.
  - Para PC, mostra o melhor preço de hoje e o menor de todos os tempos, apenas quando o título da loja é o do próprio jogo (ou o mesmo com uma palavra de edição: Deluxe, GOTY, Definitive…), nunca o de outro jogo.
  - As lojas cobram em dólares americanos, que ele escreve como “US$”. Quando a sua moeda é outra, ele acrescenta quanto o preço dá nela, pela taxa do dia.
  - A tela dele tem **Jogos** (um ▶ em uma imagem indica que há trailer, e um jogo que ainda vai sair diz quando sai), uma página para cada (com o trailer rodando ali, com a oferta dele e **Mais como este**), **Preços** (agora e no menor valor, em um gráfico) e **Tempo para concluir**.
- **Quiz sobre qualquer tema**: um quiz para jogar na própria página, com fatos lidos da Wikipedia: escolha uma resposta e ele mostra se você acertou e por quê, com sua pontuação no alto; as respostas são embaralhadas a cada vez.
  - A tela dele tem **Jogar o quiz** (**Recomeçar**, **Uma mais difícil**, **Novas perguntas**), **Respostas** e **Sobre o assunto** (com **Copiar o quiz**).
- **Buscador de livros**: livros que você provavelmente vai amar, a partir dos que você amou, cada um conferido no Open Library para capa, páginas e nota.
  - A tela dele tem **Sua estante** (uma página para cada livro, com **Mais como este**) e **Lista de leitura** (**Marcar como lido**).
- **O que fazer**: coisas para fazer em uma cidade nos dias que você escolher (o próximo fim de semana, a menos que você diga outro): shows, feiras, exposições e passeios em família encontrados na web, com o clima de cada dia.
  - A tela dele tem **Por dia** (cada evento com a imagem da própria página), **Mapa** (cada local numerado) e **Por tipo**; marque a que você vai (**Vai?**), ou **Copiar a lista**.
- **Plano de economia**: como alcançar uma meta de economia até uma data: o que guardar a cada mês com os juros somados, o saldo crescendo em um gráfico e quando você chegaria economizando 20% a mais ou a menos.
  - Informe a moeda como símbolo ou código (EUR).
  - A tela dele tem **O plano** (**Economizar 50 a mais por mês** ou **Economizar 50 a menos**, quando você informou um valor), **Mês a mês** (os marcos e cada mês) e **Dicas**.
- **Criar gráficos dos meus dados** transforma uma planilha, um CSV ou os números que você colar em até três gráficos e explica em poucas frases o que eles mostram. O app avisa quando a análise usa apenas as primeiras 2.000 linhas ou um gráfico mostra apenas os primeiros 300 pontos.
  - Os números são lidos do jeito que a coluna os escreve (“12,5”, “1.234,56”, “1,234.56”) e as datas no seu idioma.
  - A tela dele tem **Gráficos**, **O que os dados mostram** (cada conclusão, para copiar) e **Os dados** (as colunas resumidas e **Fazer outra pergunta sobre estes dados**).
- **Um assunto como linha do tempo**: qualquer assunto como uma linha do tempo, lido da Wikipedia: seus momentos-chave com datas (até trinta **Em detalhes**), suas eras e a história resumida.
  - A tela dele tem **A linha do tempo** (mostre uma vertente; **Me teste sobre isso** inicia um quiz sobre o assunto) e **Em um gráfico** (os momentos por ano, os pontos de virada maiores e as eras).
- **Explorar um lugar**: o que há ao redor de qualquer lugar (uma cidade, um bairro ou um ponto turístico), em um mapa.
  - Primeiro aparecem os tipos de lugar que você indicar em **O que você gosta** (parques para cães, cafés, parquinhos…), com dados do OpenStreetMap. Em seguida vêm os pontos turísticos mais conhecidos da Wikipédia e do Wikidata e, por fim, os museus, parques e monumentos. Cada lugar tem uma imagem e uma breve descrição. As paradas que você escolher são ordenadas pela distância em linha reta de uma à outra. Se você não indicar nada, o app usa apenas os pontos turísticos.
  - Em **Paradas**, você vê as paradas numeradas e ligadas no mapa. Pode marcar cada uma como visitada e consultar **O clima por lá**. Em **Tudo ao redor**, você pode mostrar um só tipo de lugar.

**Os apps para pesquisa e laboratório**

Estes acompanham a sua área, leem e conferem artigos e cuidam dos seus experimentos e relatórios. Vários abrem em uma página própria e podem se atualizar sozinhos, como o Explorar faz; o tópico [Pesquisa](/guide/researchers) explica como eles se encaixam.

- **Radar de artigos**: toda manhã, os novos artigos da sua área, classificados de acordo com seus projetos, assuntos e perfil, cada um com o que faz em uma frase e por que importa para você, escritos no seu idioma.
  - Os artigos vêm do arXiv (nas categorias, nos assuntos e das pessoas que você acompanha) e do OpenAlex nos seus assuntos. Seus campos e assuntos partem de Sobre você.
  - Ele abre em uma página própria e pode atualizar todo dia.
  - A tela dele tem **Hoje** (os artigos sob o projeto ou assunto a que cada um pertence, com **☆ Salvar**, **Citar**, **PDF**, **Aprofundar**, **Testar no meu código** e **Não é para mim**) e **Artigos salvos** (com **Copiar tudo como BibTeX**, **Adicionar à lista de leitura** e **Testar no meu código**).
  - Salvar um artigo e **Não é para mim** orientam as escolhas dos próximos dias. **Testar no meu código** escreve para um agente um pedido para testar a ideia do artigo no seu próprio código, na tela inicial, sem enviar.
  - Veja [Acompanhe a sua área](/guide/researchers#keep-up-with-your-field).
- **Alertas de citações**: quem citou os seus artigos desde a última consulta, com a frase que cita você (a menção ao seu artigo destacada) e se ela se baseia no seu trabalho, o compara, o contesta ou o menciona.
  - Ele encontra você pelo nome, ORCID ou id do OpenAlex que você guarda em Sobre você; um nome que você deu antes continua funcionando.
  - Quando as frases que citam não podem ser lidas (o Semantic Scholar limita requisições, mesmo depois de o Hydor tentar de novo), ele avisa acima da lista e tenta de novo na próxima atualização.
  - Ele abre em uma página própria. A tela dele tem **Nova** (as novas citações por artigo seu; mostre um tipo) e **Seus artigos** (cada um com suas citações e quantas são novas).
- **Monitor de novos modelos**: novos modelos de um tipo no Hugging Face (rerankers, embedders e mais), conferidos com as suas licenças, tamanho e downloads, com a ficha de cada um resumida no seu idioma.
  - Com o seu comando de avaliação, cada modelo é executado em Experimentos, que avisa você apenas quando um supera o seu melhor.
  - Ele abre em uma página própria. A tela dele tem **Modelos** (onde cada um está, o que diz a ficha, a nota) e **Sua avaliação**.
- **Radar de prazos**: os prazos das suas conferências, a partir das listas abertas ccfddl e ai-deadlines, convertidos de AoE (ou do fuso que o edital indica) para o seu.
  - Ele envia lembretes nos dias que você definir (14, 3 e 1) em uma única notificação e traz o limite de páginas e o modelo de cada edital.
  - Suas conferências partem de Sobre você, e as notas dele sobre cada edital ficam no seu idioma. Uma conferência que nenhuma das listas tem é buscada no próprio site, e o prazo é marcado como tirado de lá.
  - Ele abre em uma página própria. A tela dele tem **Linha do tempo** (cada prazo com quanto tempo falta, **Copiar os prazos**, **Mostrar os passados**) e **Conferências**.
- **Trabalhos relacionados vivos**: uma página por assunto que cresce conforme surgem artigos (os do arXiv e do OpenAlex, e os artigos que citam os seus artigos-semente), cada artigo resumido e com a relação dele dita, agrupados em temas, com os novos marcados.
  - Ele abre em uma página própria. A tela dele tem **Trabalhos relacionados** e **Novo desta vez**.
  - **Trabalhos relacionados** mostra cada assunto tema por tema. Tem **Redigir os trabalhos relacionados** (uma seção em LaTeX com chaves `\cite` escritas pelo modelo auxiliar, e qualquer chave que não seja de um artigo do assunto é retirada), **Exportar BibTeX** e, em um artigo, **Testar no meu código** e **Sem relação**.
- **Buscador de lacunas**: ideias de projeto a partir dos seus artigos cruzados com os deste mês em uma área, cada uma conferida quanto a trabalhos anteriores e dimensionada para a capacidade de computação que você tem, com o primeiro experimento, três ideias conferidas por vez.
  - Cada ideia é marcada como **novo**, **parcialmente concluído**, **já feito** ou **não verificado**, com o artigo mais próximo.
  - Seus artigos (pelo seu nome, ou exatamente pelo ORCID ou id do OpenAlex que Sobre você guarda), a área (seus campos; vários, separados por vírgulas, são pesquisados juntos) e a capacidade de computação partem de Sobre você, e as ideias são escritas no seu idioma.
  - A tela dele tem **Ideias de pesquisa** (cada uma com **Planejar**, que abre com ela o app Sprint de pesquisa, e **Aprofundar**) e **O que ele cruzou**.
- **Lista de leitura**: seus artigos por projeto, cada um com seu PDF, BibTeX, etiquetas, status e notas, mantidos em sincronia com o Zotero.
  - Ela abre nos seus artigos: **+ Adicionar** busca um pelo DOI, id do arXiv, link ou título e o preenche (um que você já tem é completado, não adicionado de novo). Pesquise, mostre um status, etiqueta ou projeto e marque cada um como **A ler**, **Lendo agora** ou **Leitura concluída**.
  - A página de um artigo tem seus links, notas e BibTeX, e **Reproduzir**; **Por projeto** conta os artigos de cada projeto.
  - **Mais** tem **Importar um .bib**, **Exportar um .bib** e **Sincronizar com o Zotero** (a chave dele é pedida na primeira vez), e os artigos marcados formam uma **Matriz de literatura**.
  - Veja [Leia e organize artigos](/guide/researchers#read-and-organise-papers).
- **Matriz de literatura**: artigos lidos lado a lado em uma planilha: uma linha para cada, uma coluna para cada coisa que você compara, cada célula com a página de onde vem.
  - As colunas são tarefa, dados, método, métricas, resultados e limites até você mudá-las, depois as que você usou por último.
  - Informe os artigos um por linha, ou “minha lista de leitura” com uma etiqueta, um projeto ou um status. Ele lê três por vez e guarda a matriz como planilha nos arquivos do projeto que você indicar.
  - A tela dele tem **A matriz** (**Abrir a planilha**, **Copiar como tabela**, os artigos que não pôde ler e por quê, e **Outra coluna**), **Artigos** e **Entre os artigos**.
- **Reproduzir um artigo**: o código de um artigo executado para conferir os números dele.
  - Ele encontra o código (no artigo, ou no GitHub e na web), monta um ambiente limpo, obtém os dados e checkpoints, executa primeiro uma pequena fatia e depois a execução real (uma longa em [Experimentos](/guide/experiments), aguardada).
  - Ele respeita os limites que você dá (os últimos até você mudar) e o que Sobre você diz que você pode executar, e compara cada número com o do artigo.
  - A tela dele tem **Foi reproduzido?** (os números do artigo ao lado dos nossos, **Abrir a pasta**, **Tentar de novo**), **O que foi preciso** e **Relatório**.
- **Simulador de revisores**: seu rascunho avaliado no formulário e nas notas da própria conferência (ACL Rolling Review, SIGIR, NeurIPS, ICLR, ICML, KDD, CIKM, WSDM, TheWebConf ou um periódico), por até cinco revisores, cada um com um ângulo próprio, com a meta-revisão de um chair da área.
  - A conferência é a que você escolheu por último. Um artigo que não pode ser lido (sem cópia aberta, um PDF sem texto) interrompe a execução na hora, dizendo como fornecê-lo de outra forma.
  - A tela dele tem **As revisões**, **Meta-revisão** (com o que poderia derrubá-lo, o mais perigoso primeiro), **Linhas de base e ablações** que os revisores vão pedir e **Antes de enviar** (uma lista para marcar, e **Responder a estas avaliações**, que inicia a Bancada de respostas aos revisores).
  - Veja [Revise, responda e apresente o seu artigo](/guide/researchers#review-answer-and-present-your-paper).
- **Bancada de respostas aos revisores**: os pontos das revisões agrupados entre revisores e classificados (mal interpretado, precisa de experimento, precisa de texto, menor), uma resposta redigida para cada um dentro do limite da conferência, no tom que você escolher (ambos como você deu por último), com marcadores onde um novo resultado é necessário.
  - A tela dele tem **Pontos levantados** (cada um com seu rascunho, seu tamanho em relação à sua parte e **Copiar**), **A fazer** (os experimentos e mudanças para marcar) e **Resposta completa** (com **Copiar a resposta completa**).
- **Do artigo à palestra, pôster e thread**: a partir do seu artigo, os que você escolher entre: slides cronometrados com as figuras e equações reais e o que dizer, um pôster A0 (um documento LaTeX), uma thread para X e Bluesky e um post para o LinkedIn, e uma página do projeto, guardados nos arquivos do projeto que você indicar.
  - Um artigo que não pode ser lido interrompe a execução na hora, dizendo como fornecê-lo de outra forma.
  - A tela dele tem **O que foi criado** (cada um com **Abrir**), **A apresentação oral** (seus slides em uma faixa só de minutos) e **Conversa** (os posts de cada plataforma para copiar).
- **Médico de figuras**: seus scripts de gráficos preparados para o artigo: a largura da coluna para o modelo da conferência, a fonte do artigo, cores que leitores daltônicos distinguem, PDFs vetoriais com as fontes incorporadas (nenhuma Type 3) e um arquivo de estilo para todos, com os originais mantidos ao lado.
  - O modelo, a largura em polegadas e a fonte partem das suas últimas respostas.
  - A tela dele tem **Antes e depois**, **Arquivo de estilo** (com **Copiar**) e **O que mudou**.
- **Bancada de anotação**: você e um modelo classificam a mesma amostra de textos.
  - Informe os rótulos (até nove), suas diretrizes e os textos: um arquivo CSV ou JSON lines, um conjunto de dados do Hugging Face pelo nome, ou textos colados. Ele tira uma amostra aleatória e pede ao modelo auxiliar que a classifique com as suas diretrizes.
  - A execução dele é onde você classifica: **Classificação** (um texto por vez, um botão grande e uma tecla de 1 a 9 para cada rótulo, com o rótulo do modelo mostrado só depois que você der o seu), **Divergências** lado a lado, **Concordância** (com que frequência vocês concordam, o κ de Cohen e a matriz de confusão) e **Exportar**.
  - **Exportar** é um download em CSV ou JSON lines, ou **Publicar no Hugging Face** com a ficha do conjunto de dados.
  - Veja [Conduza o trabalho do seu laboratório](/guide/researchers#run-your-labs-work).
- **Sprint de pesquisa**: uma pergunta de pesquisa levada por um sprint no seu próprio código, esperando você manter as hipóteses e iniciar as execuções.
  - Ele cria hipóteses (cada uma conferida quanto a trabalhos anteriores, com o artigo mais próximo), um plano e código em um branch próprio (em um worktree que ele cria), execuções em [Experimentos](/guide/experiments) dentro das suas horas de GPU, um notebook de análise e um relatório curto.
  - O repositório parte do último que você informou, e o que Sobre você diz que você pode executar vai para o planejamento dele.
  - A tela dele tem **O sprint** (cada hipótese com seu veredito e evidências), **Execuções** (com uma tabela de resultados contra a linha de base) e **Relatório**.
- **Planejador de varreduras**: uma varredura de hiperparâmetros de um script de treinamento dentro de um orçamento de execuções ou horas de GPU.
  - Um agente lê os argumentos do script e propõe as configurações e valores só quando você deixa as configurações vazias ou informa o orçamento em horas de GPU (caso contrário, um programa monta o plano com o que você escreveu). Experimentos as executa e interrompe cedo os testes ruins, e um programa calcula o quanto cada configuração importou.
  - A pasta dele parte da última que você informou, e o que Sobre você diz que você pode executar vai para o agente que o planeja.
  - A tela dele tem **Resultados** (a melhor execução, o que ele encontrou, o que tentar a seguir), **Por configuração** (um gráfico para cada) e **Todas as execuções**.
- **Relatório semanal de progresso**: sua semana como uma atualização para o seu orientador, sua equipe ou um gerente (o que foi feito, resultados com seus números, problemas e bloqueios, o plano da próxima semana, perguntas a fazer).
  - Ele é feito a partir das suas sessões (inclusive as do VS Code e do terminal), commits, execuções e leituras, no idioma do seu trabalho, já que vai para outras pessoas.
  - Ele abre em uma página própria com o da semana, com **Copiar como Markdown**, **Copiar como e-mail** e **Salvar como documento**, e as semanas anteriores abaixo. Com **Atualizar automaticamente** ativado, um novo vem toda sexta-feira às 16:00.
  - Veja [Relatórios: sua semana e seu caderno de laboratório](/guide/researchers#reports-your-week-and-your-lab-notebook).
- **Caderno de laboratório**: uma entrada datada para cada dia em que você trabalhou: o que foi tentado, encontrado e decidido, e o que está em aberto, com links para as sessões, commits, execuções e arquivos do dia, escrita no seu idioma.
  - Ele abre em uma página própria com as entradas, da mais nova para a mais antiga, uma busca por palavras e por significado, e o link de cada entrada para citar. Com **Atualizar automaticamente** ativado, ele escreve a entrada do dia toda noite às 21:00.

Você não pode alterar um app pronto em si. Para ajustar um, abra-o e pressione **Torná-lo meu** (no celular, **Editar**): o construtor abre com uma cópia que se torna o seu próprio app quando você a cria.

### Explorar

**Explorar** é uma revista feita para você: artigos e notícias recentes sobre o que você faz e o que lhe interessa. Abra-a em **Explorar**, no canto superior direito da página inicial, ou na página Apps. Ela não tem formulário para preencher a cada vez: abre na própria página, na edição mais recente, e os agentes não a executam nas suas sessões.

- **Como ela escolhe**: lê o seu perfil, as notas que a Memória guarda sobre você e os títulos das suas sessões mais recentes, e pede ao modelo auxiliar que escolha cerca de seis temas de que você gostaria agora.
  - Ela deixa de fora as sessões com a memória desativada, as sessões que os agentes começam para partes do trabalho deles e as execuções de apps que ninguém acompanhou.
  - Cerca de metade dos temas vem do seu trabalho e metade do resto da sua vida, nunca algo privado.
  - Para cada tema, ela pesquisa em sites de notícias reportagens das últimas duas semanas e procura leituras longas (explicações, análises, ensaios), lê as melhores páginas ao mesmo tempo, resume cada uma e encontra a imagem dela. Um site que bloqueia programas é resumido a partir do que a pesquisa mostrou dele.
  - Uma reportagem que uma edição mostrou fica de fora das próximas por três semanas, para que as edições diárias não se repitam.
  - A revista é escrita no seu idioma (as reportagens mantêm o próprio). Uma edição leva um ou dois minutos.
- **Uma edição**: tem a data e a linha de capa, uma nota do editor, os temas (clique em um para mostrar só as reportagens dele, **Tudo** para todas), a reportagem de capa e depois uma seção para cada tema.
  - Cada reportagem tem a imagem, **Notícias** ou **Leitura longa**, a fonte e a data, o que ela diz e por que está na sua edição.
  - Clique na imagem ou no título para ler no site dela: ela passa a ser marcada como **✓ Lido**, também nas edições seguintes. **Aprofundar** inicia um relatório de pesquisa aprofundada sobre ela.
  - Abaixo da edição, **Anteriores** lista as anteriores a ela, e cada uma abre como era.
- **Atualizar**, no alto, cria uma nova edição agora. Enquanto trabalha, uma linha diz o que ela está fazendo, com **Acompanhar**, e a edição que você tem continua até a nova ficar pronta. Antes da primeira, **Fazer o primeiro** faz o mesmo.
- **Configurações**, os controles deslizantes ao lado de **Atualizar**:
  - **Atualizar automaticamente** (desativado até você ativar) deixa uma nova edição pronta toda manhã. Abaixo, escolha os dias (**Todos os dias**, **Em dias úteis** ou **Uma vez por semana** em um dia à sua escolha) e o horário (07:00, se você não mudar).
  - É uma [tarefa agendada](/guide/tasks), então Configurações → Tarefas agendadas também a lista; desativá-la a remove.
  - Abaixo, **Sessões recentes para ler** (quantos títulos das suas sessões mais recentes ela lê: 1.000, se você não mudar, no máximo 1.000), **Cobrir também** (temas sempre incluídos, um por linha) e **Deixar de fora** (temas ou sites a ignorar, separados por vírgulas). **Salvar** mantém essas opções em todas as atualizações, inclusive as diárias.
- **Torná-lo meu** e **Desinstalar** ficam no menu **Mais** (⋯).

Cada edição faz ao modelo auxiliar cerca de vinte perguntas rápidas e pesquisa na web uma dúzia de vezes; com o Claude Code conectado, as perguntas saem do seu plano.

### Instalar ou desinstalar um app pronto

Um app pronto que você não usa pode sair: abra-o, depois **Mais** (⋯) → **Desinstalar**, e confirme.

- Ele sai de **Seus apps**, os agentes deixam de executá-lo nas suas sessões e ele fica esperando em **Apps prontos para instalar** na página Apps.
- As execuções dele permanecem, e também o que ele guardou (os artigos da Lista de leitura, por exemplo): a página dele mostra **Ainda guardado** com quantos registros, a lista deles e **Baixar CSV**.

Para tê-lo de volta, clique no cartão dele ali. Um cartão mostra o que o app é antes de qualquer mudança:

- o que ele faz, **O que ele pergunta a você** (as perguntas opcionais são marcadas), **O que você recebe**, **Como funciona** em palavras simples e **Os agentes podem usá-lo**, com um interruptor;
- **Instalar**, que o coloca de volta entre os seus apps e o abre.

A página dele diz "Você desinstalou este app", também com **Instalar**.

## Executar um app

1. Abra um app. Comece pelas perguntas principais. **Mais opções** mostra as demais configurações e resume suas escolhas.
2. Responda às perguntas marcadas com um **\*** vermelho. Se houver exemplos, escolha um para preencher as respostas em branco e depois edite-as. O formulário avisa se faltam fontes, se as datas estão invertidas ou se há números fora do intervalo permitido.
3. Confira a linha sob o formulário: ela diz quem executa o app, como “Claude Code · Sonnet · esforço alto · Automático”. Em um app pronto, **Alterar** mostra os seletores (veja abaixo); no seu próprio app, mude isso com **Editar**.
4. Pressione **Executar**. A página da execução abre e acompanha o trabalho ao vivo.

![Um app pronto com uma prévia das páginas do resultado, as perguntas principais e Mais opções](images/apps-form.webp)

A página do app também mostra os detalhes a seguir acima ou abaixo do formulário.

- **O que você recebe**: as páginas em que a resposta dele abre, ou os campos da resposta.
- **Nas suas sessões**: se os agentes podem executá-lo por você (veja [Peça a um agente para executar um app por você](#have-an-agent-run-an-app-for-you)).
- **Últimas execuções**: cada uma abre a sua execução.
- **Como funciona**, para um app com etapas: as etapas em ordem, cada uma com a forma como é executada (**para cada** item, várias **de uma vez**, **lado a lado**), e **Como grafo**, que as abre no construtor.

As perguntas sobre você (suas unidades, sua moeda, onde você mora) já começam preenchidas a partir de [Sobre você](#what-apps-know-about-you). As que não são obrigatórias ficam reunidas em uma linha sob o formulário, como “Para Tessalônica · métrico · EUR”. Um texto livre aparece com a pergunta e o início da resposta (“O poder de processamento que você tem: Um notebook e uma de 24 GB…”; no máximo duas linhas). **Alterar** mostra essas perguntas, já preenchidas, para você alterar nesta execução.

Se algo estiver faltando, a página diz “Preencha primeiro as perguntas marcadas” e aponta o problema sob cada pergunta (“Obrigatório”, “Um número, por favor”, **Escolher um arquivo**).

Um app pode precisar de um [plugin](/guide/plugins). Quando um plugin de que ele precisa não foi adicionado ou não está ativado, a página dele mostra **Precisa do plugin …** acima do formulário, e o cartão dele na página Apps também avisa.

- A página tem um botão que adiciona o plugin, ativa ou configura (**Adicionar o plugin**, **Ativar o plugin**, **Configurar o plugin**) e **Abrir Plugins**.
- Até lá, a execução não começa: pelo formulário, pela API, por um agendamento ou por um agente, ela é recusada com o nome do plugin e o que fazer.

Uma pergunta sobre você para a qual Sobre você ainda não tem nada mostra **Lembrar para todos os apps** abaixo dela, marcada, depois que você a responde. Quando a execução começa, sua resposta vai para Sobre você, e todo app que fizer essa pergunta passa a partir dela. Desmarque para manter a resposta só nesta execução. Algumas perguntas começam, em vez disso, pela sua própria última resposta a elas naquele app (quem criou o app escolhe quais), em todos os dispositivos.

A execução escreve no idioma em que a página está: um app feito para responder no seu idioma faz isso (veja [O que os apps sabem sobre você](#what-apps-know-about-you)).

Um link pode preencher o formulário por você: o endereço de um app com `?in.`, o nome de uma pergunta, `=` e a resposta abre a página dele com essa resposta no formulário, pronta para ser alterada. Nada é executado até você pressionar **Executar**.

- [Este aqui](/apps/t/reproduce-paper?in.paper=2104.08663) abre Reproduce a paper com um artigo preenchido; mais respostas vêm com `&in.` (arquivos nunca).
- Os agentes dão links assim para você, e os botões nas visualizações também (o **Reproduzir** de um artigo na Lista de leitura).
- Um app que abre em uma página própria abre, nesse caso, no formulário.

### Os tipos de perguntas

- **Texto curto** e **Texto longo**: uma linha, ou uma caixa que cresce conforme você digita.
- **Número**: números simples; “$1,250.50” é lido como 1250,5.
- **Data**: um seletor de data.
- **Escolha**: algumas escolhas curtas aparecem como chips; mais do que isso aparecem como uma lista.
  - Clique de novo em um chip marcado para limpar uma escolha opcional.
  - Uma escolha que permite várias mostra chips que você marca, cada um com um sinal de verificação; o que você marca é guardado uma escolha por linha.
- **Sim / não**: um interruptor.
- **Arquivo**: um arquivo para anexar.
- **Projeto**: um dos seus [projetos](/guide/projects), escolhido pelo nome. A execução trabalha nesse projeto: na pasta dele, com as sessões dos agentes dele no projeto, e as consultas dela por meio da busca nos seus documentos também pesquisam o conhecimento do projeto.
  - Só você o escolhe: nas páginas do app, nas suas sessões, nos seus agendamentos e com os seus próprios tokens.
  - Uma execução que outra pessoa inicia (com a chave de um app, o que inclui um app web e as pessoas dele, ou por um webhook ou um observador que o deixa de fora ou o preenche) usa o projeto que o app define em **Preenchido no início**, ou nenhum. Indicar outro é recusado.
  - Uma página pública não o pergunta, e as execuções dela não trabalham em nenhum projeto.

Uma pergunta pode ter uma linha de ajuda abaixo dela, um exemplo de resposta na caixa e um valor preenchido no início.

### Escolha o agente, o modelo, o esforço e o modo

Em um app pronto, **Alterar** ao lado da linha sob o formulário mostra os seletores (e **Concluído** os recolhe):

![Os seletores sob o formulário: o programa, o modelo, o esforço e o modo](images/apps-pickers.webp)

- O programa: Claude Code, Codex, Custom (o agente próprio do Hydor para qualquer modelo) ou outro agente que você adicionou.
- **Modelo**: **Rápido**, **Padrão**, **Melhor** e **Máximo** vêm primeiro, cada um com o modelo que significa agora para aquele programa (veja [Níveis: um modelo para cada tipo de trabalho](/guide/agents-models#tiers-a-model-for-each-kind-of-job)); depois vêm os modelos do agente, pelo nome.
  - Um nível acompanha [Configurações → Modelos → Níveis](/settings?s=models&find=Tiers) conforme os modelos mudam.
  - Um modelo escolhido pelo nome vale mais que um nível. Trocar o programa mantém um nível, mas não um modelo escolhido pelo nome.
- **Esforço**: o quanto o modelo pensa, para modelos que oferecem níveis (no Custom, só um modelo de endpoint que raciocina; não para os outros agentes adicionados).
- **Modo**: o que o agente pode fazer sem perguntar a você. Começa em **Automático**, porque ninguém acompanha uma execução. Um modo que pergunta antes de cada passo deixa a execução esperando por você.

O que você escolhe vale só para esta execução, como diz a linha sob os seletores (**Só nesta execução**, com **Desfazer**), até você pressionar **Manter para este app**.

- O programa, o modelo, o esforço e o modo passam então a pertencer a esse app pronto, em todos os dispositivos e para todas as execuções dele: pela página dele, por uma [tarefa agendada](#run-an-app-by-itself), por um agente em uma sessão ou pela API.
- Aparece como **Mantido para este app**, e **Voltar ao padrão** o esquece.

Um app sem escolha mantida é executado com [Configurações → Apps → Apps prontos são executados com](/settings?s=apps&find=Ready-made%20apps%20run%20with): **Automático** (o primeiro entre Claude Code, Codex e Custom com login feito aqui), **Claude Code**, **Codex** ou **Custom**; um que não tenha login feito não pode ser escolhido ali.

```mermaid
flowchart TD
  A[A run starts] --> B{Did you pick a program or model for this run?}
  B -- Yes --> C[It runs with your pick]
  B -- No --> D{Did you keep a choice for this app?}
  D -- Yes --> E[It runs with the kept choice]
  D -- No --> F[It runs with Settings - Ready-made apps run with]
  C & E & F --> G[It thinks with the app's own tier]
```

O nível próprio do app é o que [Configurações → Modelos → Níveis](/settings?s=models&find=Tiers) indica para aquele programa.

- Uma execução que precisa de um Claude Code ou Codex sem login feito aqui não começa: ela nomeia o programa e diz onde entrar ou trocá-lo, e nenhum outro toma o lugar dele.
- Os apps prontos cujas etapas usam um agente vêm com um nível próprio, mostrado aqui até você escolher outro:
  - **Melhor** para Deep research report, Reproduce a paper e Research sprint;
  - **Padrão** para Trip planner, Explain a contract, Small web app, Paper to talk, poster and thread, Figure doctor e Sweep planner;
  - **Rápido** para a busca de Document Q&A em todo o documento.
- Nenhuma etapa define um nível próprio, então o que você escolhe aqui é com o que todos os agentes de um app pensam.

### Anexar arquivos

Uma pergunta de arquivo mostra **Escolher um arquivo**, ou você pode soltar um arquivo sobre ela (no computador). Cada arquivo pode ter até 25 MB. O arquivo é salvo na pasta da execução e o agente recebe o caminho dele, então consegue ler PDFs, documentos do Word, planilhas e outros arquivos como lê qualquer arquivo. O **×** ao lado de um arquivo escolhido o remove.

### Forneça as chaves de que ele precisa

Alguns apps funcionam com um serviço que exige uma chave: uma chave de API ou um token (um serviço de previsão do tempo, um provedor de mapas, uma conta sua em algum lugar). Um app nomeia as chaves de que precisa, nunca os valores delas: você fornece cada uma uma vez, e ela fica guardada no seu cofre ([Guarde chaves no cofre](/guide/connections#keep-keys-in-the-vault)), onde os agentes a usam pelo nome sem vê-la.

- Na página do app, **Uma chave de que ele precisa** (ou **Chaves de que ele precisa**) sob o formulário lista cada uma: o que ela é, o nome dela no cofre, uma linha sobre como obtê-la, uma caixa para colá-la e **Obter uma**, que abre a página onde você a obtém.
  - Pressione **Executar**: a chave vai primeiro para o cofre, depois a execução começa.
  - Uma chave que o cofre já tem aparece como **Salvo**, com os últimos caracteres e **Alterar**; uma de que o app pode abrir mão é marcada como **opcional**.
- Quando você instala um app a partir de um arquivo, o cartão dele também pede as chaves: forneça-as nessa hora, ou na primeira execução.
- Quando um agente o executa por você em uma sessão, o cartão dele ali pede uma chave que falta; a chave vai direto para o cofre, nunca para a conversa.
- Uma chave de que só uma parte de um app precisa (a chave do Zotero da Lista de leitura, para **Sincronizar com o Zotero**) não é pedida no formulário: a página dele a pede na primeira vez que você usa essa parte.

Uma execução sem uma chave de que precisa não começa. No formulário, a chave é pedida (“Necessária para executar”). Pela API, por um agendamento ou por linhas de um CSV, a execução é recusada e diz qual chave adicionar (na página dele, ou em **Apps → Apps conectados → Chaves** com esse nome). Quando uma chave que você salvou talvez não possa ir para um site para o qual o app a envia, a linha dela avisa, com **Permitir**.

Alguns apps usam um modelo pelo OpenRouter (um que desenha imagens, por exemplo). Esses pedem a sua **Chave de API do OpenRouter** do mesmo jeito, com **Obter uma**.

- Ela fica guardada em [Configurações → Modelos](/settings?s=models) em vez do cofre, para os seus outros apps e para o Custom também, e o modelo é adicionado aos seus modelos automaticamente quando o app é executado pela primeira vez.
- Um modelo que roda no Ollama, no vLLM ou em um endpoint é configurado à mão em Configurações → Modelos: até lá, a execução é recusada e diz qual modelo e como.

### Onde uma execução trabalha

Cada execução recebe uma pasta nova só dela, dentro de uma pasta `hydor-apps` na sua pasta pessoal, com o nome do app e a hora.

- Um app pode indicar uma pasta em vez disso (veja [Quem faz](#who-does-it)); então toda execução trabalha ali.
- Quando o formulário pede um **Projeto** e você escolhe um, a execução trabalha na pasta do projeto; os arquivos que você anexa ficam separados, sem se misturar a ela.

A sessão de uma execução que você inicia pelo formulário aparece na lista de sessões da barra lateral como qualquer outra, com o nome do app e as suas primeiras respostas como título. As execuções pela API, por outros agentes, por uma página pública ou por linhas de um CSV são arquivadas, então ficam fora da lista e aparecem sob o app delas.

## Peça a um agente para executar um app para você

Você não precisa abrir um app para usá-lo: peça o que ele faz em qualquer sessão (“Planeje uma viagem de 4 dias a Lisboa em maio para nós dois”), e o agente o executa ali mesmo.

![Uma sessão em que o agente executou o Trip planner: seu card abaixo da resposta, com o status da execução e sua visualização](images/apps-agent-card.webp)

```mermaid
flowchart TD
  A[Você pede o que um app faz] --> B[O agente encontra o app e preenche o que você disse]
  B --> C{O app está na sua lista de apps que executam sem perguntar?}
  C -- Sim --> E[O app é executado]
  C -- Não --> D[O card pergunta antes: Executar, Sempre executar ou Não executar]
  D -- Executar ou Sempre executar --> E
  D -- Não executar --> G[O agente faz o trabalho de outro jeito, ou pergunta a você]
  E --> F[O card acompanha a execução e mostra a resposta]
  F --> H[O agente diz em uma linha o que resultou]
  H --> I[Você pede uma alteração e a execução do app atualiza o card]
```

1. **O agente encontra o app.** Ele escolhe o app que faz o que você pediu e preenche o que você disse: o lugar, os dias, quem vai.
   - Quando sua mensagem pede claramente o que um dos seus apps faz, o agente recebe a indicação de qual app junto com a sua mensagem, então ele o executa em vez de fazer o trabalho por conta própria.
   - Com muitos apps, ele os busca pelo que fazem (por palavras, e por significado quando a busca por significado está ativada) e escolhe entre os vinte que melhor se encaixam.
2. **O card pergunta antes**, a menos que o app esteja na sua lista de apps que executam sem perguntar (veja abaixo). O card diz “Um agente quer executar este app para você.” e mostra:
   - o ícone e o nome do app, o que ele faz e **O que ele faz** (seus passos em ordem, até seis, depois “e mais 3”);
   - **Da sua mensagem:** e o que ele tirou das suas palavras;
   - **Última execução:** (quanto tempo levou a execução mais recente e quanto custou) e **Sobre este app**, que abre a página do app.
3. **Preencha o que falta.** Quando o app precisa de algo que você não disse, as perguntas que sobram também aparecem no card.
   - Uma chave de que ele precisa e que você ainda não forneceu é pedida ali mesmo, e vai para o seu cofre, não para a conversa.
   - Preencha as marcadas com um **\*** vermelho e deixe as opcionais em branco, se preferir.
   - As perguntas sobre você que a sua mensagem não cobriu aparecem preenchidas a partir de **Sobre você** (ou da sua última resposta); um app da sua lista as aceita como estão.
   - Uma pergunta que ele não conseguiu aceitar como você disse (“em maio” para uma data) mostra as suas palavras logo abaixo.
4. **Pressione um botão.** **Executar** executa o app uma vez; **Sempre executar** coloca o app na sua lista e o executa, de modo que o card não pergunta mais; **Não executar** fecha o card e não executa nada: o agente faz o trabalho de outro jeito ou pergunta a você.
   - Enquanto o card espera, a sessão mostra **Precisa de você**, e a caixa de entrada a lista.
   - Um app da sua lista ainda mostra o card quando precisa de detalhes que a sua mensagem não trouxe; nesse caso os botões são **Executar** e **Agora não**.
   - A sessão própria de uma tarefa agendada executa apps sem perguntar: você configurou a tarefa, e não há ninguém ali para responder.
5. **O card acompanha a execução.** Ele fica na conversa, abaixo da resposta do agente: mostra em que ponto está e os passos que passam, depois a resposta como o app a apresenta (sua visualização, com suas páginas e botões; **Resposta simples** mostra o card e as tabelas).
   - Uma pergunta feita por um dos passos (uma do tipo “Deixe-me…”) também espera ali.
   - **Abrir** vai para a página da execução, e o nome do app leva ao app.
6. **O agente conta o que resultou**, em uma ou duas linhas; a resposta da própria execução fica na página da execução.
   - Quando a resposta do app não serve para o que você pediu e o agente responde por conta própria, ele tira o card do app da conversa, para que você receba uma resposta só, não duas; a execução continua nas execuções do app.
   - Uma execução longa continua depois que o agente para de esperar: o card segue acompanhando, e quando ela termina o agente recebe a resposta (nenhuma mensagem sua aparece para isso) e responde, com o card se movendo sob essa resposta.
   - Uma resposta mais alta que a tela aparece a partir do topo, com as palavras do agente sobre ela acima; o resto está a uma rolagem de distância, e **Mais recente** vai até o fim.
7. **Peça uma alteração** no que o app entregou (“Troque os dias 2 e 3”, “Mais curto e mais caloroso”, “Adicione uma coluna para o preço”), e o agente pede ao app em vez de responder ao lado do card.
   - O agente da própria execução faz a alteração (veja [Peça alterações no resultado](#ask-for-changes-to-the-result)), o card se move para baixo da resposta do agente com a nova resposta, e o agente diz em uma linha o que mudou.
   - Uma pergunta nova (outra cidade, outras datas) é uma nova execução do app.

As execuções dele aparecem com **De uma sessão** nas execuções do app.

A página de cada app tem **Nas suas sessões** ao lado do formulário, com a chave **Os agentes podem usá-lo** (seus próprios apps também a têm em **API e compartilhamento**).

- Desative-a, e os agentes deixam de executar esse app; ative de novo quando quiser. Todo app começa com ela ativada.
- Blocos de construção e apps feitos para serem usados na própria página (com uma tela, ou uma visualização do que guardam) informam isso ali, e os agentes não os executam.
- Quando um app seu faz o mesmo que um pronto, os agentes preferem o seu.

**Executar sem perguntar** em [Configurações → Apps](/settings?s=apps&find=Run%20without%20asking) lista os apps que os agentes executam sem perguntar antes: o **×** ao lado de um faz os agentes voltarem a perguntar, e **Adicionar um app** adiciona um antes de você ser perguntado.

Cada sessão é informada dos seus apps: os poucos que você mais executa, com o que fazem, e os outros pelo nome, até 40 no total. Com mais do que isso, os agentes encontram os demais quando um pedido exige um deles.

O agente informa ao app o idioma em que você escreve para ele, e o app responde nesse idioma.

## O que os apps sabem sobre você

Muitos apps fazem as mesmas perguntas toda vez: suas unidades, sua moeda, onde você mora, o que você come, os serviços de streaming que você paga, seus campos de pesquisa. Você guarda isso uma só vez em **Sobre você**, em [Configurações → Apps](/settings?s=apps&find=About%20you), e os apps preenchem essas perguntas a partir dali.

![Configurações → Apps: Sobre você, qual programa executa os apps prontos e os apps que executam sem perguntar](images/apps-about-you.webp)

Um app que abre em uma página própria (Paper radar, Citation alerts, Deadline radar…) preenche também suas **Configurações** e sua primeira página a partir daí: uma pergunta necessária aparece ali preenchida, e as outras se recolhem em uma linha com **Alterar**. Uma resposta que você salva ali e que é igual à de Sobre você continua acompanhando Sobre você quando você a altera; uma que você muda passa a ser do próprio app.

- **Você**: **Onde você mora** (como você digitaria, “Thessaloniki, Grécia”), **País**, **Idioma**, **Unidades** (métricas ou imperiais) e **Moeda**.
- **Vida em casa**: **O que você come**, **Pessoas em casa**, **Serviços de streaming** e **Times que você acompanha**.
- **Pesquisa**: **Seus campos**, **Tópicos que você acompanha**, **Conferências e periódicos que você lê**, **Você como autor** (seu nome como nos seus artigos, com seu ORCID ou id do OpenAlex, se quiser) e **Em que você pode executar** (“um laptop e uma GPU de 24 GB”).

**Vida em casa** e **Pesquisa** ficam recolhidas em uma linha até você abri-las. Cada alteração é salva conforme você a faz; separe os itens de uma lista com vírgulas.

O que você deixa em branco é deduzido quando possível e aparece em cinza com a origem: o país a partir do seu fuso horário, as unidades e a moeda a partir do país, o idioma a partir do que você usa no Hydor. Defina um você mesmo e ele prevalece.

Sobre você é um registro curto que nunca cresce sozinho: só você o altera, aqui ou com **Lembrar para todos os apps** em um formulário. Um agente que queira alterá-lo pergunta a você antes, todas as vezes. As páginas públicas nunca o veem: as execuções dos visitantes começam sem nada seu.

Uma execução também escreve em um idioma. É o primeiro destes que se aplicar:

1. o idioma da página dela, quando você a executa a partir de um formulário ou de um teste;
2. o idioma em que você escreve para um agente, quando ele executa um app para você;
3. o do próprio visitante, em uma página pública;
4. o **Idioma** de Sobre você; se não houver, inglês.

**Executar de novo a partir daqui** e os botões da visualização dela mantêm o mesmo idioma. Os apps feitos para responder no seu idioma (veja [Apps com passos](#apps-with-steps)) o fazem; os outros respondem como foram escritos.

## Acompanhar uma execução e ler o resultado

A página da execução mostra o nome do app, as respostas que ele recebeu em uma linha (“Lisboa · 2026-11-20 · 3”), de onde veio (“Do formulário”, “Execução de teste”, “Da API”, “De outro agente”, “Página pública”, “Linha 3”) e quando começou. Depois que ela termina, **Executar de novo**, no alto, abre o formulário preenchido da mesma forma.

![Uma execução concluída: de onde veio, o cartão de status e o resultado na tela do app](images/apps-run.webp)

A linha de status mostra o andamento da execução. Se uma atualização falhar, o último resultado continua visível com um aviso. Tente de novo para ver se houve mudanças. Se a execução precisar retornar campos específicos, só poderá ser concluída com sucesso se a resposta for válida.

- **Aguardando a vez**, **Iniciando…** ou **Em andamento**, com o tempo até agora. Enquanto trabalha, você vê os passos mais recentes (“Pesquisou na web”, “Leu uma página”, “Atualizou o plano”) e o início do que o agente disse por último.
- **Precisa da sua aprovação na sessão** ou **Ele tem uma pergunta para você. na sessão**: o agente está esperando por você. Abra a sessão para responder; as aprovações também aparecem na [caixa de entrada](/inbox).
- **Concluída em** o tempo que levou, com o custo.
- **Interrompida**, ou **Não terminou** com o motivo.

```mermaid
flowchart LR
  A[Aguardando a vez] --> B[Iniciando]
  B --> C[Em andamento]
  C <--> D[Precisa de você]
  C --> E[Concluída]
  C --> F[Falhou]
  C --> G[Interrompida]
```

Quando um app com etapas não consegue obter algo que buscou (um site que barra programas, um serviço que limita requisições), uma linha discreta logo abaixo avisa, como **3 coisas não puderam ser obtidas**, recolhida: um clique abre a lista (veja [Quando a web deixa uma etapa na mão](#when-the-web-lets-a-step-down)).

Ao abrir uma execução concluída, você vê o resultado. Se o app tiver [uma tela própria](#its-view), escolha **Resposta simples** para ler os campos e as tabelas e depois **Tela do app** para voltar. Se o app não tiver tela própria, o resultado aparece nos formatos a seguir.

- Campos de resposta curtos (texto, números, datas, links, sim ou não) ficam juntos em um só cartão.
- Textos longos, listas e tabelas ganham cada um um cartão sob o seu título. O texto longo tem um botão **Copiar**; as tabelas têm **Copiar** e **CSV** (um download), e uma coluna de imagens as mostra pequenas (um clique abre uma grande).
- Imagens, vídeos, sons e arquivos: as imagens em uma grade (um clique abre uma grande, e as setas passam pelas outras), vídeos e sons para tocar, outros arquivos para baixar. Um item em outro site (um vídeo no YouTube, uma página) abre lá.
- Cartões (uma comparação, um roteiro, uma receita, um gráfico…) aparecem com a mesma largura do resto, desenhados como em uma conversa, sob o seu título, a menos que o cartão tenha um título próprio.
  - Aponte para um deles para ver o que um cartão tem em uma conversa: **Mostrar os dados**, **Copiar como texto**, **Tela cheia** e, em **…**, **Fixar em um painel** (o cartão do painel então indica que veio desta execução) e o cartão como imagem.
- No celular, uma tabela larga demais para a tela aparece como um cartão para cada linha.

Em um app com etapas, o resultado vai sendo preenchido enquanto a execução trabalha: conforme cada etapa termina, o que ela encontrou aparece sob o cartão de status como ficará quando a execução acabar (o clima, os eventos e o mapa de uma viagem, por exemplo, enquanto o agente ainda planeja os dias), e o cartão de status fica no alto com as etapas passando.

- Em uma tela, uma parte cuja resposta ainda não chegou fica de fora até chegar, e uma página com partes por vir mostra **Ainda trabalhando nesta parte…**.
- A tela abre na primeira página que tem algo para mostrar, e as abas das páginas ainda sem nada ficam esmaecidas (você ainda pode abri-las).
- O que você marca ou escolhe nesse meio-tempo é mantido, mas os botões que executariam de novo, começariam outro app, pediriam uma alteração ou mudariam o que ela guarda esperam, esmaecidos, até a execução terminar. Quando termina, a tela vai para a primeira página, a menos que você mesmo tenha escolhido uma.
- As imagens da web aparecem na hora; os arquivos que as etapas criaram neste computador aparecem quando a execução termina.
- O mesmo vale para o cartão do app em uma conversa e para a sua página pública.

A resposta do próprio agente vem em seguida. Ela fica aberta, sob **Resposta**, quando o app não tem campos de resposta; caso contrário, fica recolhida sob **A resposta do agente**. **O que foi pedido** (recolhido) lista as respostas que a execução recebeu.

O agente recebe um lembrete uma vez se terminar sem entregar os campos de resposta. Uma execução que termina sem resposta nem resultado conta como falha (“O agente terminou sem uma resposta”).

Na parte de baixo, **Executar de novo com estas respostas** abre o formulário preenchido da mesma forma, pronto para alterar e executar. Os arquivos não são mantidos: escolha-os de novo.

**Abrir a sessão** (no celular, **Sessão**), no alto, abre a conversa completa da execução.

### Sua tela

A tela de um app é feita para a sua resposta: páginas que a mostram em elementos próprios (cartões, linhas do tempo, gráficos, listas para marcar) e botões que fazem coisas com ela.

![A página “Dia a dia” do Planejador de viagens: uma linha do tempo em que cada manhã, tarde e noite pode ser marcada como feita](images/apps-view.webp)

- Abra as **Páginas** pelas abas no topo. Use as setas do teclado para trocar de aba, Home para ir à primeira e End para ir à última. Nas páginas de detalhes, como a de um dia de viagem, a opção de voltar fica no topo.
- **Marcações e escolhas**: o que você marca como feito (uma reserva feita, uma ação concluída) fica com a execução, em todos os dispositivos; filtros e seleções (um tema, um responsável) duram enquanto a página está aberta.
- **Botões que executam de novo**: **Tranquilo** ou **+ Mais um dia** em uma viagem, **Formal** em uma carta, uma caixa de novas perguntas sobre o mesmo documento. Cada um pergunta antes e então começa uma nova execução com as suas outras respostas como estavam (os arquivos também) e a abre.
- **Botões que começam outro app**: **Pesquisa** em uma notícia ou na região de uma viagem, **Aprofundar** em uma descoberta: cada um pergunta antes, depois começa a execução desse app e a abre.
- **Copiar**: uma parte para colar em outro lugar (um e-mail, uma carta, as perguntas a fazer).
- **Mapas, gráficos, imagens e vídeos**:
  - um mapa dos lugares da resposta (arraste e dê zoom; um lugar mostra o seu nome, e um clique nele pode abrir a sua página);
  - um gráfico ou um gráfico 3D (aponte para uma barra ou um ponto para ler, dê zoom, gire um 3D);
  - imagens que abrem grandes (um item sem imagem, ou cuja imagem não carrega, aparece sem ela, com o texto ocupando o espaço);
  - vídeos e sons para tocar, de um arquivo ou do YouTube ou Vimeo.
- Em um app seu, uma tela também pode pedir uma alteração no resultado (veja [Peça alterações no resultado](#ask-for-changes-to-the-result)), executar um dos outros fluxos do app ou guardar um registro no que ele mantém.

Mapas, gráficos e os desenhos próprios de uma tela carregam as suas bibliotecas da web (e os mapas, o próprio mapa, do OpenFreeMap, claro ou escuro conforme o app), então este dispositivo precisa estar online.

Uma tela aparece na página da execução, em **Resultado** da sessão dela e na página pública do app, onde as páginas e as marcações funcionam, mas nada chega ao app (sem executar de novo, sem novas execuções, nada guardado).

Uma tela ainda não consegue colocar um campo de cartão entre os seus próprios blocos: **Resposta simples** mostra os cartões. Para uma resposta que um cartão desenha bem, um campo de cartão é o caminho mais simples, e uma tela serve para o que nenhum cartão desenha.

## Peça alterações no resultado

Uma execução não é definitiva. No pé da página da execução, uma caixa diz **Peça uma alteração no resultado…** (ou **Peça uma alteração…** quando o app não tem campos de resposta).

![A caixa no pé da página de uma execução, com uma alteração digitada](images/apps-followup.webp)

1. Digite o que quer alterar, por exemplo, “Deixe mais tempo livre no dia 2”. Em um app pronto, você também pode escolher uma sugestão de alteração e editá-la antes de enviar.
2. Pressione Enter ou o botão de seta. Shift+Enter começa uma nova linha. No celular, Enter começa uma nova linha: toque na seta para enviar.

O pedido de acompanhamento vai para a sessão da execução. O agente faz o trabalho e entrega o que mudou: as partes que ele deixa de fora ficam como estavam, e o resultado na página é atualizado.

- Cada acompanhamento aparece em **Acompanhamentos** com a resposta do agente, e **Resultado atualizado** quando o resultado mudou.
- O cartão de status passa a dizer **Atualizada em …**, ou **Respondida em …** quando o acompanhamento só precisou de uma resposta (uma pergunta, um agradecimento).
- Se você enviar um acompanhamento enquanto o agente ainda está trabalhando, ele espera com a nota “aguardando a vez” e vai para o agente quando o turno atual termina.
- Um acompanhamento pode ter até 20.000 caracteres.

Um app com etapas também aceita acompanhamentos, depois que a execução termina. O primeiro começa uma sessão para a execução com o agente do próprio app (o nível dele, ou **Padrão** quando não tem nenhum), as suas ferramentas e a pasta da execução, dentro do que sobrar do máximo que uma execução pode gastar.

- O agente é informado do que o app faz e das suas etapas, em ordem, e encontra na pasta da execução as respostas dadas ao formulário, o resultado como está e o que cada etapa produziu.
- A maioria das alterações precisa só disso (outra ordem, mais curto, algo removido ou acrescentado, um detalhe corrigido); algumas exigem uma consulta com as suas ferramentas.
- Quando o que você pede é na verdade outra pergunta (outra cidade, outras datas), o agente avisa e indica **Executar de novo** com essas respostas.
- Os acompanhamentos seguintes vão para a mesma sessão, e o que custam é somado ao custo da execução.

Algumas execuções não aceitam acompanhamentos:

- Execuções de uma página pública, uma execução cuja sessão foi excluída e uma cuja sessão está aberta em outro programa (continue por lá).
- Uma execução com etapas não aceita nenhum enquanto trabalha, quando não terminou (execute-a de novo) ou quando executou outro fluxo do app (o formulário ou o botão de uma tela). Se a sessão dela para alterações foi excluída, o próximo acompanhamento começa uma nova.

## Trabalhar com a sessão de uma execução

Uma execução com etapas ganha uma sessão quando você pede a primeira alteração. Aberta pela barra lateral, a sessão de uma execução mostra **Resultado** primeiro, a mesma tela da página da execução, com um seletor para **Conversa** no alto. (**Abrir a sessão**, na página da execução, vai direto para a conversa.)

A caixa de mensagem da sessão passa então a dizer **Peça uma alteração no resultado…**: tudo o que você enviar ali é um acompanhamento, como na página da execução, e um rascunho que você começa em um lugar continua no outro.

- Na visão **Resultado**, os cartões de aprovação do agente aparecem sob o resultado, e você pode aprovar ou recusar ali. Quando ele tem uma pergunta, um cartão diz **Ele tem uma pergunta para você.** com **Responder**, que muda para a conversa.
- Na conversa, o momento em que o agente entrega o resultado aparece como **Resultado entregue**, com **Abrir o resultado**.
- Se o que ele entregou não coube nos campos de resposta, aparece **O resultado ainda não coube nos campos de resposta** e o que estava errado; o agente corrige e entrega de novo.

## Parar uma execução ou removê-la

- **Parar** (no alto enquanto uma execução está em andamento): uma execução que espera na fila termina na hora; uma em andamento é interrompida e mostra **Interrompida**.
- Depois que uma execução termina, o botão da lixeira (**Remover da lista**) pergunta “Remover esta execução?” e a tira da lista de execuções do app. A sessão continua: exclua-a pelo menu da sessão se quiser que ela também suma.

## Ver todas as execuções de um app

A página de um app seu tem quatro abas: **Executar**, **Execuções**, **Para cada linha** e **API e compartilhamento**. **Execuções** mostra quantas rodaram hoje e lista todas, da mais nova para a mais antiga: as respostas que recebeu, de onde veio, há quanto tempo, o custo e o estado. **Mostrar execuções mais antigas** carrega mais, 50 por vez.

Os apps prontos não têm a aba Execuções: encontre as execuções deles em **Últimas execuções** na página Apps, ou como sessões na barra lateral.

## Escolher o que criar

**Novo app** → **Escolher o que criar**, o bloco **Criar um app**, ou [/apps/make](/apps/make) abre **O que você quer criar?**: uma única porta de entrada para um novo app.

![O que você quer criar?: uma caixa grande, três frases para começar e os tipos de app como cartões com um desenho de cada](images/apps-make.webp)

- **Uma caixa grande.** Diga com suas próprias palavras quem usa o app e o que as pessoas fazem nele, ou toque em uma das três frases abaixo da caixa e depois pressione **Início**.
  - Início cria o app (uma pasta própria, um projeto e o cartão dele na página Apps) e abre uma conversa com o Criador de apps.
  - Nada mais é perguntado antes: o agente sugere um nome, e você pode mudá-lo depois.
- **Ou comece a partir de uma ideia**: cartões pequenos com um desenho da primeira tela de cada tipo (uma página de destino com lista de espera, uma ferramenta interna, um SaaS, um app com agentes trabalhando, um site de conteúdo, um app de IA, um portfólio, um diretório, uma loja, reservas, cursos, um marketplace, uma comunidade e um app em tempo real).
  - Ao tocar em um, ele é adicionado à caixa. São ideias para começar, não modelos prontos.
  - Um portfólio ou site pessoal que não guarda nada é feito como páginas publicadas em um link próprio, sem servidor para alugar e sem chaves para obter; só um formulário de contato que guarda mensagens o tornaria um app web.
- Com **Detalhes técnicos** ativado, você também pode informar o nome, e cada ideia diz para quem é e o que um app desse tipo **Geralmente precisa de**.
- **Ou uma pequena ferramenta, sem páginas próprias**, abaixo deles: um app de agente (uma única tarefa, um formulário na entrada e uma resposta na saída, sem ninguém entrar nele). **Descreva para um agente**, **Começar do zero** e **Instalar a partir de um arquivo** estão ali; veja [Crie seu próprio app](#make-your-own-app).

**As etapas.** O agente conduz você por elas. Com **Detalhes técnicos** ativado, a página do app mostra em que ponto ele está:

1. **Resumo**: um esboço do para que ele serve, quem o usa, o que ele guarda e quem pode ver o quê, antes de qualquer coisa ser criada.
2. **Design**: dois ou três visuais, cada um uma pequena página da primeira tela do app, lado a lado em um cartão como imagens (computador e celular, escuro e claro). Escolha um e diga o que aproveitar de outro.
3. **Construir**: o agente escreve o app, com uma etapa para cada coisa que funciona; **Voltar para antes disto** retorna a uma etapa anterior.
4. **Verificar**: o Hydor testa o que o app diz que faz e examina as páginas dele em um navegador, e o agente o testa em uma tela do tamanho de um celular.
5. **Lançamento** e **Executar**: [Lance um app web e mantenha-o em execução](#launch-a-web-app-and-keep-it-running).

**Por que do zero.** Um agente escreve cada app com o que for mais adequado ([Um app web criado do zero](#a-web-app-built-from-scratch)), sem um framework próprio do Hydor: o Hydor testou um, e construir com ele custou de duas a três vezes mais em uso de modelo, passando nas mesmas verificações.

**Em uma conversa.** Quando você pede um app a um agente e não diz de que tipo, ele pode mostrar **Que tipo de app é?** em um cartão com as mesmas ideias. Escolha um e pressione **Usar este tipo**, ou **Você decide**; um tipo que o agente considera adequado é marcado com **Parece combinar**.

## Criar seu próprio app

Há quatro maneiras de começar:

- **Do zero**: **Novo app** → **Começar do zero** na página Apps, ou vá para [/apps/new](/apps/new).
- Para começar **descrevendo o app**, escolha **Descreva** na página Novo app. Diga o que você vai fornecer ao app e o que quer receber ou edite um exemplo. Pressione **Começar uma sessão**.
  - Pressione Enter para começar a sessão e Shift+Enter para começar uma nova linha. Ao mudar para **Criar manualmente**, sua descrição e seu rascunho manual continuam separados.
  - Uma sessão começa na hora com o **Criador de apps** ([Agentes](/guide/agents)) e abre, com suas palavras como primeira mensagem, no programa e nas permissões que você escolheu por último. O Criador de apps pensa com **Melhor** (veja [Níveis](/settings?s=models&find=Tiers)).
  - **Nenhum app faz isso ainda**, quando uma busca na página Apps não encontra nada, começa uma sessão da mesma forma com o que você buscou.
  - **Novo app** → **Descreva para um agente** abre **Descreva** diretamente.
  - Antes de criar qualquer coisa, o Criador de apps lê os apps prontos mais parecidos com o seu e mostra um esboço do app (veja [O esboço](#the-sketch)). Depois que você disser para criá-lo, ele cria o app, testa e entrega.
- **A partir de um app pronto**: abra-o e pressione **Torná-lo meu** (no celular, **Editar**).
- **A partir de uma sessão que deu certo**: abaixo da última resposta do agente em um turno em que ele usou uma ferramenta ou mostrou um card, pressione **Fazer isto de novo…** (as setas circulares, ao lado de **Ler em voz alta**) → **Transformar em app**. Ou, no menu da sessão (⋯), **Mais** → **Salvar como app**, que parte do último turno.
  - A página mostra "Drafting an app from the session…" enquanto o modelo auxiliar lê suas mensagens até essa resposta, a própria resposta com seus cards e as ferramentas que o agente chamou.
  - Ele encontra a mensagem com a qual o trabalho começou. As partes dela que mudariam de um uso para o outro viram perguntas, e o que você disse depois dela ("em euros", "mais curto", "não esse") vai para a tarefa, como o que você quer em toda vez.
  - Os cards da resposta viram campos de card da resposta, e as palavras dela ao lado deles, quando passam de uma ou duas linhas, um **Resumo**. Uma resposta sem cards vira campos de resposta de outros tipos.
  - Suas respostas na sessão viram o primeiro exemplo dele, **Da sessão**, com verificações a partir da resposta (cada campo obrigatório preenchido, um card contendo tantos itens quanto o da resposta).
  - O rascunho mantém o programa, o modelo, o esforço, o modo e o agente da sessão.
  - Quando o agente chamou ferramentas que uma etapa pode chamar sozinha (leu uma página, pesquisou na web), o rascunho também tem etapas: essas chamadas como etapas de ferramenta, com as respostas do formulário nos lugares certos, e depois uma etapa de modelo ou de agente para o resto.
  - Etapas que não se confirmam são deixadas de fora, e a tarefa de um só agente permanece; confira as etapas e teste antes de salvar.
  - Se o modelo auxiliar não conseguir criar o rascunho, você recebe o pedido como estava, em uma única pergunta **Pedido**, com uma nota dizendo por quê; o modelo auxiliar é definido em [Configurações → Agentes → Modelos](/settings?s=models&find=Helper%20model).

  No topo da página, **O que muda a cada vez?** mostra seu pedido com as palavras que cada pergunta substitui em cor.

  - Clique em uma delas para manter essas palavras como estão: a pergunta sai do formulário, e as palavras voltam para a tarefa.
  - Selecione outras palavras, e **Perguntar isto a cada vez** as transforma em uma pergunta própria, colocada na tarefa onde elas estavam.
  - As abas abaixo funcionam como em qualquer app.

  **Fazer isto de novo…** → **Executar a cada…**, em vez disso, abre o formulário de uma nova [tarefa agendada](/guide/tasks) com o que você pediu naquele turno, para ser executada em um horário como está. Nenhuma das duas opções é oferecida em uma sessão confidencial.

Você também pode pedir a um agente em qualquer sessão que crie um app para você (veja [Perguntar a um agente](#ask-an-agent)). Os agentes que criam apps os fazem pensar com um nível, o mais baixo que faz bem o trabalho:

| Nível | Para |
| --- | --- |
| **Rápido** | tarefas curtas e claras (um resumo, uma formatação, uma consulta) |
| **Padrão** | a maioria dos apps |
| **Melhor** | pesquisa e raciocínio difícil |
| **Máximo** | raramente |

Você pode mudá-lo em **Quem faz** (veja [Quem faz](#who-does-it)).

Em **Criar manualmente**, clique no nome ou na descrição para fazer alterações. Escolha a seção que quer editar. Em telas largas, cada seção mostra um resumo, como o número de perguntas ou o agente escolhido.

![O construtor em um app salvo: as abas O que ele faz, Forma, Resposta, Design, Exemplos e Configurações, e o formulário com sua prévia](images/apps-builder.webp)

- As abas são **O que ele faz** primeiro, depois **Forma**, **Resposta**, **Design**, **Exemplos** e **Configurações**.
- **Configurações** reúne quem faz, suas ferramentas, seus limites, o que ele guarda, se ele responde no idioma da pessoa, se é um bloco e, depois de salvo, sua pasta e versões, cada uma recolhida em uma linha que diz como está configurada até você abri-la.
- As seções ficam à esquerda em telas largas e acima do editor em janelas estreitas. Use os botões abaixo de cada seção para voltar ou avançar.
- Em uma tela larga, **Forma** e **Resposta** têm uma **Prévia** ao lado que muda conforme você digita: o formulário como a página do app o pergunta, e uma resposta de exemplo como uma execução a mostra.

Preencha as abas, teste com **Execução de teste** e pressione **Criar**. A página do app abre, pronta para executar.

### O esboço

A primeira resposta do Criador de apps para um novo app é um card na conversa, um esboço do app antes de qualquer coisa ser criada:

![O esboço de um novo app feito pelo Criador de apps: o que ele pergunta, o que ele faz, o que você recebe, o que ele supôs e suas perguntas, com Criar](images/apps-sketch.webp)

- seu ícone, nome e descrição, marcados com "A sketch: nothing is made yet";
- **O que ele pergunta**: seu formulário, como a página do app o perguntará;
- **O que ele faz**: suas etapas em ordem, em palavras, cada uma com o ícone do seu tipo (**Usar uma ferramenta**, **Perguntar a um modelo**, **Perguntar a um agente**…), e uma linha como "A run takes about 1–3 min and costs about $0.10–0.40", uma estimativa aproximada a partir dessas etapas (veja [Quanto custa uma execução](#what-a-run-costs));
- **O que você recebe**: uma resposta de exemplo na visualização que ela terá, ou como o card simples;
- **Chaves de que ele precisa**, quando ele chama um serviço que exige uma: você as fornece antes da primeira execução;
- **O que ele supôs**, uma linha para cada uma, e no máximo três perguntas cujas respostas mudam o design, cada uma com suas respostas prováveis para clicar.

**Criar** envia "Build it." e as respostas em que você clicou como sua mensagem, e o Criador de apps o cria; o que você deixar sem clicar permanece como ele supôs. **Alterar…** coloca o cursor na caixa de mensagem, para dizer o que mudar: ele faz o esboço de novo. Depois que você responde, o card permanece na conversa sem seus botões. Quando você pede para ele alterar um app que você já tem, ou simplesmente para criá-lo, ele cria sem esboço.

### Nome, descrição e ícone

- Clique no ícone para escolher sua cor (11 cores) e imagem (32 ícones).
- **Nome** (obrigatório, até 60 caracteres), por exemplo "Planejador de viagem".
- Uma descrição: o que ele faz, em uma frase (até 300 caracteres).

O endereço do app vem do nome dele quando você o cria ("Trip planner" vira `trip-planner`). Renomeá-lo depois mantém o endereço, então os links, as chaves e a ferramenta que outros agentes chamam continuam funcionando.

### O formulário

As perguntas que alguém responde antes de cada execução. **Adicionar uma pergunta** adiciona uma linha com:

- A pergunta, como a pessoa a lê ("Para onde?").
- Seu tipo: **Texto curto**, **Texto longo**, **Número**, **Data**, **Escolha**, **Sim / não**, **Arquivo** ou **Projeto**.
  - Em uma pergunta de **Projeto**, **Preenchido no início** escolhe um dos seus projetos: seu formulário começa com ele, e é o único projeto que uma execução iniciada por outra pessoa pode usar. **Lembrar a última resposta** inicia seu formulário com o projeto que você escolheu por último.
- **Obrigatório**: a execução não pode começar sem ela.
- Para **Escolha**: as opções, uma por linha (se ficar vazio, oferece Sim e Não), e **Dá para escolher vários**, que permite marcar mais de uma (a resposta então terá uma opção por linha).
- **Texto de ajuda, exemplo, padrão…** abre mais três caixas: **Ajuda abaixo da pergunta**, **Um exemplo de resposta** (mostrado em cinza na caixa vazia) e **Preenchido no início**. Ele também oferece mais duas maneiras de a pergunta começar preenchida, em vez de perguntar toda vez:
  - **Preenchido a partir de**: um campo de [Sobre você](#what-apps-know-about-you) (**Sobre você: Unidades**, **Sobre você: Moeda**…). A pergunta começa com o que a pessoa guarda ali. Uma escolha usa a opção correspondente (Métrico para métrico).
  - **Lembrar a última resposta**: a pergunta começa com a última resposta da pessoa a ela neste app, para o que Sobre você não tem campo (um tom, uma fonte favorita). Uma coisa ou a outra; nenhuma para um arquivo.

Onde **Preenchido a partir de** se aplica:

- Na página do app, a pergunta se recolhe em uma linha abaixo do formulário, a menos que seja **Obrigatório**.
- Execuções pela API, linhas de um CSV, agendamentos e agentes a usam quando a deixam de fora.
- Recolhida, a linha abaixo da pergunta diz qual é ("From About you: Units").

O menu **⋯** de uma pergunta tem **Mover para cima**, **Mover para baixo** e **Remover**. Abaixo de cada pergunta você vê seu marcador, como `{{destination}}`: é assim que a tarefa se refere à resposta dela, e o nome que os programas usam para ela. O marcador de uma nova pergunta segue o texto dela até a tarefa usá-lo. Um app pode ter até 30 perguntas.

### A tarefa

O que o agente é solicitado a fazer, com as respostas inseridas (até 30.000 caracteres; obrigatório). Escreva como você pediria ao agente você mesmo, e diga como trabalhar, não só o que fazer.

- **O que ele faz** mostra o trabalho do app como **Uma tarefa** (esta caixa), uma **Lista** de etapas ou um **Gráfico** delas; veja [Apps com etapas](#apps-with-steps). Uma linha discreta diz, aproximadamente, o que uma execução leva e custa (veja [Quanto custa uma execução](#what-a-run-costs)).
- Os chips de **Inserir** colocam o marcador de uma pergunta onde está o cursor. As perguntas que a tarefa ainda não usa ficam destacadas.
  - **hoje**, **agora** e **dia da semana** inserem a data, a data e a hora, e o dia da semana de onde você está.
  - **Sobre você…** insere **O idioma em que escrever** (`{{language}}`) ou um campo de [Sobre você](#what-apps-know-about-you), como `{{me.units}}` (uma lista entra como uma linha; nada, em uma execução de uma página pública).
- `{{question}}` é substituído pela resposta dela.
- O texto entre `{{#question}}` e `{{/question}}` fica apenas quando a pergunta foi respondida (e não com Não). O texto entre `{{^question}}` e `{{/question}}` fica apenas quando ela foi deixada vazia.
- **Prévia**, no fim da fileira de chips de **Inserir**, mostra a tarefa com o padrão de cada pergunta, ou o nome dela entre colchetes, preenchido, **hoje**, **agora** e **dia da semana** como estão agora, e os valores de Sobre você como você os guarda. **Editar** volta.

Avisos abaixo da caixa dizem quando um marcador não nomeia nenhuma pergunta (ele permanece como escrito; os valores embutidos `{{today}}`, `{{now}}`, `{{weekday}}` e `{{timezone}}` se preenchem sozinhos) e quando uma pergunta obrigatória nunca é usada na tarefa.

### A resposta

Os campos que o agente preenche quando termina. Eles aparecem como um card ou uma tabela, e os programas os recebem de volta como JSON. Sem campos de resposta, a resposta do agente é a resposta.

**Adicionar um campo de resposta** adiciona uma linha com:

- Um título ("Recomendação").
- Seu tipo: **Texto**, **Texto longo** (texto formatado), **Número**, **Sim / não**, **Data**, **Link**, **Lista**, **Tabela**, **Imagens, vídeos ou arquivos** ou **Um card…**.
- **Obrigatório**: o agente deve preenchê-lo.
- **O que vai aqui, para o agente (opcional)**: uma dica para o agente.
- Para uma **Tabela**: suas **Colunas**, cada uma com um nome e um tipo (**Texto**, **Número**, **Sim / não**, **Data**, **Link** ou **Imagem**). **Adicionar uma coluna** adiciona uma; uma tabela mantém pelo menos uma.

O menu **⋯** de um campo de resposta tem **Mover para cima**, **Mover para baixo** e **Remover**.

**Um card…** abre **Escolher um card**: os cards em que os agentes mostram respostas durante uma conversa (as [UIs de resposta](/answers)), com uma caixa para encontrar um ("comparar", "receita", "mapa") e seus grupos, cada um desenhado em pequeno com um exemplo.

- Escolha um, e o campo mostra **Card:** e o nome dele, com **Alterar** para escolher outro.
- O agente dele então preenche o card quando termina, informado do que o card recebe e com um exemplo curto, e com imagens apenas de endereços reais (uma busca, uma página que ele leu, um arquivo neste computador).
- O card aparece onde quer que a resposta apareça: a página da execução, o **Resultado** da sessão, o card do app em uma conversa, a página pública e uma execução de teste (veja [Acompanhar uma execução e ler seu resultado](#follow-a-run-and-read-its-result)). A **Prévia** ao lado da aba o desenha com seu exemplo.
- Um app feito apenas de campos curtos e cards fica tão bom quanto uma resposta em uma conversa, sem uma visualização própria.
- Cards que leem seus números de uma planilha ou de um arquivo ainda não são oferecidos nos apps.

Um campo **Imagens, vídeos ou arquivos** (e uma coluna **Imagem**) recebe o que o agente encontrou ou criou: um endereço na web, ou um arquivo neste computador (uma foto na sua pasta Imagens, um gráfico que ele desenhou, uma gravação), cada um com uma legenda.

O Hydor guarda uma cópia de um arquivo neste computador, e de uma imagem na web (até 15 MB), para que apareça onde quer que a resposta apareça; vídeos na web continuam sendo links. As execuções de uma página pública só podem apontar para a web.

O Hydor verifica o que o agente entrega: números devem ser números, datas devem ser datas reais, links devem ser endereços web completos, os dados de um card devem ser o que o card recebe. Quando algo não se encaixa, o agente é informado do que corrigir. Um app pode ter até 30 campos de resposta, e uma tabela até 16 colunas. Um novo campo de resposta recebe seu nome para os programas a partir do título quando você salva; depois disso o nome permanece, para que os programas que o leem continuem funcionando.

### Exemplos

Os exemplos são respostas para testar o app e verificações do que uma execução devolve, para você poder testar uma mudança e perceber quando o app piora. **Adicionar um exemplo** adiciona um: dê um nome se quiser, preencha suas respostas e use **Adicionar uma verificação** para cada coisa que uma boa execução entrega.

Uma verificação é uma regra sobre os valores da execução, como a regra de uma etapa: `{{answer.unread}} > 0`, `{{find.count}} = 3`, `{{reply}} contains Lisbon`. O botão **{ }** insere um valor: as respostas do formulário, o que as etapas entregaram, **A resposta dele** (`{{answer.field}}`) e **A resposta dele**.

Um app criado a partir de uma sessão começa com um exemplo, **Da sessão**: as respostas do pedido de onde ele veio, com verificações a partir da resposta.

**Testá-los** executa cada exemplo como uma execução de teste, com o app como está na tela, salvo ou não; o botão de frasco ao lado de um testa só aquele. Cada um mostra como foi sua última tentativa, **Passou**, quantas verificações falharam ou **Não terminou**, com quanto tempo levou e quanto custou; um exemplo aberto diz o que cada verificação que falhou viu ("answer.unread is 2").

### Quem faz

A seção diz: "Runs go ahead without anyone watching, so pick a mode that does not stop to ask (Auto, or one that allows edits)."

- Os seletores de programa, **Modelo**, **Esforço** e **Modo**, como em um app pronto. O modo começa em **Automático**.
  - O menu **Modelo** lista primeiro os níveis (**Rápido**, **Padrão**, **Melhor** e **Máximo**, cada um com o modelo que significa agora para aquele programa), e depois os modelos pelo nome.
  - Um app que pensa com um nível segue [Configurações → Modelos → Níveis](/settings?s=models&find=Tiers) conforme os modelos mudam, e funciona com qualquer programa que o execute.
  - Escolha o nível mais baixo que faz bem o trabalho: **Rápido** para tarefas curtas e claras (um resumo, uma formatação, uma consulta), **Padrão** para a maioria, **Melhor** para pesquisa e raciocínio difícil, **Máximo** raramente.
  - Um modelo escolhido pelo nome prevalece sobre um nível, e trocar o programa mantém o nível, mas limpa um modelo escolhido pelo nome.
  - Um novo app começa com o primeiro entre Claude Code, Codex e Custom com login feito aqui, e a lista de programas deixa de fora o que não está com login. Um app cujo programa não está com login não executa: ele avisa, e você escolhe outro aqui.
- **Agente**: **Nenhum**, ou um agente com o qual cada execução trabalha (Pesquisador, Redator… ou um dos seus), com suas instruções, nível e orçamento. Veja [Agentes](/guide/agents).
- **Pasta**: **Uma pasta nova para cada execução** por padrão. **Escolha um** faz cada execução trabalhar em uma pasta que você escolher (ela deve existir quando uma execução começar); **Usar um novo a cada vez** volta ao padrão. Com uma pasta escolhida, os arquivos anexados são guardados em uma pasta separada de uploads, em vez de misturados aos seus.

### Ferramentas

O que as execuções podem usar das ferramentas do próprio Hydor: busca na web, o navegador, páginas, memória e o resto. **Todos** vem ativado no início. Desative para ver uma lista com o nome de cada ferramenta e o que ela faz, e marque as que as execuções podem usar. As ferramentas de arquivo e de comando do próprio agente seguem o modo dele, não esta lista.

### Chaves de que ele precisa

**Chaves de que ele precisa** (em **Configurações**) lista as chaves que suas execuções usam, pelos nomes delas no seu cofre. Cada uma mostra:

- o que ela é, **Para onde ela pode ir (hosts)**, **Onde obter uma**, e uma linha sobre como;
- as opções **Ele pode executar sem ela** e **Comandos neste computador a usam**.

**Adicionar uma chave de que ele precisa** adiciona uma. Suas execuções recebem o nome de cada chave e como usá-la; quem instala o app fornece os valores (veja [Fornecer as chaves de que ele precisa](#give-it-the-keys-it-needs)), que nunca fazem parte do app nem do arquivo dele.

### Limites

As etapas de código atualmente precisam de um backend Linux com bubblewrap. Se o isolamento estrito não estiver disponível, a etapa para. Etapas Python têm limite de espaço de endereçamento de 2 GiB, aplicado aos limites flexível e rígido do processo.

- **Execuções por dia (de qualquer lugar)**: o máximo de execuções que este app pode fazer em um dia, contando execuções pelo formulário, pela API, por outros agentes, por linhas de um CSV e pela página pública, e conversas na tela dele, a partir da meia-noite. Acima disso, uma execução é recusada com "This app has run … times today, its limit". Vazio: sem limite.
- **Gasto máximo de uma execução (US$)**: o limite de gastos de cada execução. A execução para quando o atinge. Vazio: sem limite. Veja [Uso, limites e custos](/guide/usage).

### Testar antes de salvar

**Execução de teste** (no celular, o botão de frasco) abre uma janela com o formulário como está na tela, salvo ou não. Preencha-o e pressione **Executar o teste**: a execução acontece na janela.

- **Abrir a sessão** mostra a conversa dela, e **Testar de novo** volta ao formulário.
- As execuções de teste de um app salvo aparecem na aba **Execuções** como "Test run".
- **Manter como exemplo** guarda as respostas de uma execução de teste concluída como um novo exemplo, para dar verificações em **Exemplos**.

## Alterar, copiar ou excluir um app

Na página do seu app:

- **Editar** abre o construtor, com o título **Editar** seguido do nome do app. Pressione **Salvar** quando terminar; até lá, **Ainda não salvo** aparece ao lado. As alterações valem para as próximas execuções; as execuções que já estão em andamento mantêm a versão com que começaram.
- **Mais** (⋯) → **Duplicar** cria uma cópia com " copy" no fim do nome, em um endereço próprio. A tela dele vem junto como uma página própria; a página pública começa fechada, e as chaves e os registros que ele guarda não são copiados.
- **Mais** (⋯) → **Excluir** pergunta "Excluir …?": as execuções, as chaves e a página pública dele vão junto, e as execuções ainda em andamento são interrompidas. As sessões que ele iniciou permanecem. Um app que você instalou a partir de um arquivo mostra **Desinstalar** no lugar: ele é excluído por completo, do mesmo modo, e, para tê-lo de novo, você instala o arquivo dele outra vez.

O **Mais** (⋯) de um app pronto tem **Desinstalar**, que o mantém em **Apps prontos para instalar** (veja [Instalar ou desinstalar um app pronto](#install-or-uninstall-a-ready-made-app)).

### Versões

Cada salvamento que muda o que um app faz é uma versão: **Versões**, perto do fim do **Editar** dele, lista as versões da mais nova para a mais antiga. Cada uma mostra:

- o que mudou (ou o que o agente disse ter feito);
- quem salvou (**Você**, **Um agente**, **Pasta do app** ou **Instalado**) e quando;
- para as versões cujos exemplos foram testados como salvos, quantos passaram e quanto uma execução levou e custou, para você ver se uma alteração o deixou melhor.

**Restaurar** coloca uma versão anterior na tela, e **Salvar** a torna a versão mais nova de novo. Mudar os passos de lugar no grafo e mexer nas telas dele (que têm versões próprias) não criam uma nova versão. Cada execução mantém a versão com que foi executada.

### Trabalhar nele como arquivos

**Pasta do app**, perto do fim do **Editar** de um app salvo, coloca o app em uma pasta de arquivos (**Criar a pasta do app**; por padrão em Hydor/Apps, na sua pasta pessoal), para alterá-lo em qualquer editor ou com um agente de programação aberto nessa pasta.

- app.json é o app (o que ele pergunta, faz e devolve).
- instructions/ guarda as instruções de cada passo em Markdown, steps/ cada passo de código como a função que ele executa, screens/ as telas dele, e graph.json onde os passos dele ficam.
- .naget/ tem um esquema do app.json e os tipos de um passo de código, para que seu editor complete e verifique esses arquivos.

Cada alteração que você salva lá chega aqui como uma versão de **Pasta do app**, e o app aberto no **Editar** muda junto (ou avisa: **Ele foi alterado na pasta enquanto você o alterava aqui.**); um erro lá é informado aqui e não altera nada.

Um salvamento aqui grava a pasta de novo, e **Parar de manter sincronizado** deixa os arquivos onde estão. Os dados dele ficam aqui, não na pasta. No app para desktop, um botão ao lado do caminho da pasta a mostra no gerenciador de arquivos do sistema (**Mostrar no Finder**, **Mostrar no Explorador de Arquivos** ou **Mostrar na pasta**).

No computador em que o Hydor roda, a linha de comando faz o mesmo, dentro da pasta dele: `node dist/server/cli.js app new "Reading list"` cria um app e a pasta dele.

- `app folder <app>` cria a pasta de um app.
- `app dev <app>` testa os exemplos dele a cada alteração que você salva lá, e `app try <app>` o testa uma vez (e falha quando uma verificação falha).
- `app export` e `app import` levam o app para outro computador como um único arquivo, dizendo o que ele fará lá antes de ser instalado.
- `app help` lista esses comandos; eles usam uma chave própria, que **Configurações → Máquinas** lista como “This computer’s command line”.

## Chamar um app a partir dos seus próprios programas

Scripts, atalhos e outros programas podem executar seu app com uma chave e receber a resposta dele. Abra seu app → **API e compartilhamento** → **API**.

![A aba API e compartilhamento de um app: a API com a chamada de exemplo, Nas suas sessões, Outros agentes e a Página pública](images/apps-sharing.webp)

1. Pressione **Nova chave**, diga o que vai usá-la (para distinguir as chaves) e pressione **Criar a chave**.
2. Copie a chave imediatamente: "Your new key. Copy it now: it is not shown again."

Uma chave abre somente este app, nada mais no Hydor. A lista mostra o nome de cada chave, os primeiros e os últimos caracteres dela e quando foi usada pela última vez. **Revogar** encerra uma chave: os programas que a usam param de funcionar na hora.

A aba mostra uma chamada de exemplo com o endereço do seu app e respostas de amostra. Para um app seu chamado Trip planner, ela fica parecida com isto:

```bash
curl -X POST https://your-address/api/apps/trip-planner/run \
  -H "Authorization: Bearer napp_…" \
  -H "Content-Type: application/json" \
  -d '{"inputs": {"destination": "Lisbon", "start": "2026-11-20", "days": 4}, "wait": 300}'
```

- Envie as respostas do formulário em `inputs`, pelos nomes dos campos. Para uma pergunta de arquivo, informe o caminho de um arquivo neste computador, ou envie o arquivo em `files` com o `name` dele e o conteúdo em base64 como `data`.
- `wait` é quantos segundos esperar pela resposta, no máximo 900. Sem ele (ou com 0), a chamada responde na hora com a execução como está, e você pergunta de novo pelo resto. Uma execução ainda em andamento quando a espera termina volta como está.
- Envie `flow` para iniciar outro fluxo do app pelo nome (um app com passos pode ter vários; o formulário é o desse fluxo). Se for omitido, o fluxo principal do app é executado.

A resposta tem:

- o `id` da execução, o `flow` dela e o `status` dela nas palavras do próprio Hydor (`queued`, `starting`, `running`, `waiting`, `done`, `failed` ou `stopped`);
- o `state` dela, o mesmo momento em palavras mais simples, que um programa novo deve ler: `waiting` (ainda não começou), `working`, `needs-you` (parou em uma pergunta para uma pessoa), `done`, `failed` ou `stopped`;
- `result` (os campos da resposta; um campo de card como os dados do card, o JSON que um bloco ```ui guarda), `reply` (as últimas palavras do agente), `session` (um link para ela), `costUsd`;
- os horários `createdAt`, `startedAt` e `endedAt` (milissegundos desde 1970);
- para um app com passos, `steps`: cada passo com o `title` dele e em que ponto está;
- `error`, em uma frase, para uma execução que falhou;
- `question` para uma execução cujo `state` é `needs-you`: o que ela pergunta, com o formulário a preencher ou um sim ou não.

Mais formas de usar a API:

- Uma execução ainda em andamento pode ser consultada em `GET …/run/<run>?wait=60` e acompanhada, sem consultar repetidamente, em `GET …/run/<run>/events`: um fluxo de eventos enviados pelo servidor que informa cada passo conforme ele muda e o fim, e então se fecha.
- `GET …/run` lista as execuções iniciadas com uma chave, da mais nova para a mais antiga (`limit`, `before` e `person`).
- `POST …/run/<run>/answer` responde à pergunta de uma execução cujo `state` é `needs-you` (`values` para um formulário, `yes` para um sim ou não, verificados como na página da própria execução), e `POST …/run/<run>/stop` interrompe uma execução que não terminou. Ambos valem para execuções iniciadas por uma chave.
- `GET …/flows` descreve os fluxos do app para as páginas de um web app que os iniciam: o nome e o `id` de cada fluxo (o que `flow` é, "run" para o principal), o formulário dele (as perguntas com seus tipos, opções e quais são obrigatórias) e os campos da resposta, para que essas páginas não precisem repeti-los.
- Uma execução pode ser iniciada com um `ref`, uma referência curta sua (uma linha de no máximo 120 caracteres, como o id da linha do seu app a que a execução pertence): ele volta com a execução, e `GET …/run?ref=` lista as execuções que o têm.
- Atrás de um proxy que corta requisições longas (o da Cloudflare corta aos 100 segundos), espere menos e pergunte de novo, ou acompanhe os eventos da execução: um fluxo se mantém ativo sozinho.

**Executar para uma pessoa.** Um app vinculado a um web app (um web app que o Hydor mantém em execução, cujas páginas iniciam e acompanham o trabalho dos agentes do Hydor) pode ser chamado para executar **para uma pessoa**, mas a pessoa precisa ser comprovada, não apenas informada.

- O web app envia `personToken`, o cabeçalho assinado que o Hydor colocou na requisição da pessoa que está na tela dele, exatamente como o recebeu.
- O Hydor verifica se ele foi feito para esse web app e não expirou, e tira dele a pessoa; a execução a mostra na página dela.
- Somente a chave do próprio web app pode fazer isso, e uma pessoa escrita diretamente na chamada é recusada. Uma tarefa do web app sem ninguém na tela começa sem token, e a execução não age em nome de ninguém.

**As funções de um web app como ferramentas.** As funções de um web app podem ser ferramentas para os agentes dele.

- Um web app diz quais das próprias funções os agentes dele podem chamar em `functions.json`, na raiz dele.
- As ferramentas do app de agente as permitem uma a uma (`fn:<name>`, ou `fn:*` para as que só leem). Um novo vínculo não permite nenhuma.
  - `PUT /api/webapps/<id>/flows/functions` as define, ou você as escreve na lista `tools` do `app.json` do app de agente.
  - A lista **Ferramentas** nas configurações do app ainda não as mostra, e as mantém como estão quando você escolhe outras ferramentas.
- Então cada passo de agente, e o próprio agente da execução, as tem como ferramentas (`appfn_<name>`), e um passo de ferramenta pode chamar uma (`fn:<name>`).
- Uma chamada é feita como a pessoa em nome de quem a execução age (a comprovada por `personToken`, ou a pessoa conectada nas páginas do próprio Hydor), de modo que as regras do próprio app decidem o que ela pode tocar: as linhas de outra pessoa ficam fora de alcance.
- Uma execução que não age em nome de ninguém não recebe nenhuma e informa isso. Cada chamada aparece como um passo da execução.

Uma chave pode fazer até 30 chamadas por minuto (listar, responder, interromper e acompanhar também contam), e o limite diário do app vale para cada execução que ela inicia, com o máximo que uma execução pode gastar. Mais sobre a API do próprio Hydor em [A API do app](/guide/api).

## Deixar outros agentes executarem um app como ferramenta

O Claude Code, o Cursor ou outro agente conectado ao servidor MCP do próprio Hydor (uma forma padrão de os agentes alcançarem ferramentas) pode executar seu app como uma ferramenta. Em **API e compartilhamento** → **Outros agentes**, a chave **Oferecer a outros agentes** o oferece como uma ferramenta com o nome do endereço dele, como `app_trip_planner`. Ela vem ativada nos apps novos.

- O agente preenche o formulário como a entrada da ferramenta e espera pela resposta (um campo de card chega a ele como texto, uma tabela como tabela).
- Uma execução longa volta com o id dela, que o agente consulta com uma segunda ferramenta, `app_run_status`.
- O endereço e os tokens de que esses agentes precisam estão em [Configurações → App → Conectar outros agentes](/settings?s=connect).

## Abrir uma página pública que qualquer pessoa possa usar

Uma página pública permite que qualquer pessoa com o link preencha o formulário e veja a resposta, sem entrar e sem acesso a mais nada aqui. Ela fica em **API e compartilhamento** → **Página pública**.

As execuções públicas sempre usam o Custom, então primeiro adicione um modelo para o Custom em [Configurações → Agentes → Modelos](/settings?s=models). Depois:

1. Ative a chave. O estado muda de **Fechada** para **Aberto a qualquer pessoa com o link**, e o primeiro modelo do Custom é escolhido para ela (altere abaixo).
2. Copie o link (o endereço do Hydor seguido de `/a/` e do endereço do app), ou use **Abrir**.
3. Defina o resto:
   - **Modelo (um dos do Custom)**: o modelo que as execuções públicas usam.
   - **Pesquisar e ler a web**: ativado no início. Desativado, o agente responde com o que sabe.
   - **Execuções por visitante, por hora** (5 no início), **Execuções públicas por dia** (50) e **Máximo que podem gastar por dia** (US$ 2). Uma linha mostra as execuções públicas e os gastos de hoje.

O que os visitantes recebem:

- o nome, o ícone, a descrição e o formulário do app, a execução deles conforme ela avança e as execuções anteriores deles (as últimas 10, distinguidas por um cookie no navegador deles);
- eles nunca veem a tarefa, as configurações, as execuções de outras pessoas, a sessão nem o custo, e os erros chegam a eles em palavras gerais;
- os arquivos que anexam podem ter até 3 MB, e as respostas deles são mantidas mais curtas que as suas;
- o rodapé da página lembra que as respostas podem estar erradas.

O que as execuções públicas podem fazer:

- Elas usam o Custom com o modelo escolhido, sem comandos e sem arquivos, com memória, plugins e conexões desativados, em uma pasta descartável que é excluída quando a execução termina. Um app que precisa de um plugin não pode ser executado a partir de uma página pública.
- Elas só podem entregar os campos da resposta e, quando você permite, pesquisar na web e ler páginas públicas. Um arquivo anexado chega ao agente como texto.
- O gasto de cada execução é limitado pelo que resta do orçamento do dia.

Para manter tudo sob controle:

- No máximo 3 execuções públicas de um app acontecem ao mesmo tempo (8 em todos os apps), um visitante espera a última execução dele terminar antes de começar outra, e um mesmo endereço faz no máximo 60 execuções por hora em todas as páginas.
- As execuções públicas contam para o limite diário do app, e elas não aceitam perguntas de acompanhamento.
- Desative a chave para fechar a página; os visitantes passam a ver "This page is not open".

## Executar um app uma vez para cada linha de um CSV

Execute seu app em uma lista inteira de uma só vez: uma execução por linha de uma planilha salva como CSV. Abra seu app → **Para cada linha**. (Um app pronto precisa primeiro de **Torná-lo meu**.)

1. **Escolher um arquivo CSV**, ou solte-o na caixa. A primeira linha dá nome às colunas. Vírgulas, pontos e vírgulas e tabulações funcionam, até 500 linhas.
2. Em **Qual coluna responde a cada pergunta**, cada pergunta recebe uma coluna (o app sugere pelo nome) ou **O mesmo para todas as linhas…** com um único valor. As perguntas obrigatórias precisam de uma coluna ou de um valor.
3. Confira **As primeiras linhas, como o formulário vai recebê-las**.
4. Leia a estimativa de custo (veja [Quanto custa uma execução](#what-a-run-costs)) e escolha quantas execuções rodam **Ao mesmo tempo**: 1, 2, 3, 4 ou 6 (2 no início).
5. Pressione **Executar** e o número de linhas.

Uma pergunta de arquivo recebe a célula como texto: um caminho neste computador ou um endereço da web. Uma linha cujos valores não se encaixam no formulário falha de imediato, com o motivo na tabela, para que você saiba o que corrigir. Se as linhas fizessem o app passar do limite diário, o Hydor recusa antes de começar.

Enquanto as linhas são executadas, uma tabela vai sendo preenchida: o número da linha, as duas primeiras perguntas, o estado, até quatro campos de resposta (ou a resposta) e um link para cada execução. Acima dela: quantas já terminaram, quantas não terminaram, o custo até agora e quantas rodam ao mesmo tempo, com uma barra de progresso.

- **Parar** encerra as linhas que ainda aguardam e interrompe as que estão em execução.
- **CSV** baixa os resultados: as respostas de cada linha, cada campo de resposta (um cartão como texto, como **Copiar como texto** o entrega), seu estado, qualquer erro, seu custo e um link para sua sessão. As células que uma planilha trataria como fórmula começam com um apóstrofo.
- O **×** fecha a tabela.

As linhas continuam se o Hydor for reiniciado. **Tabelas anteriores** lista suas execuções de linhas anteriores (as últimas 30) com o progresso e se estão **Executando**, **Interrompida** ou **Concluídas**; clique em uma para abrir a tabela de novo.

## Executar um app sozinho

Um app pode ser executado sozinho: em um horário do dia, de tempos em tempos, uma vez, quando outro serviço chama um webhook ou quando um observador vê uma mudança (um feed, uma página, um valor, uma pasta). Cada vez, ele é executado com as respostas que você definiu, como se fosse pelo formulário, e a execução se junta às outras em **Execuções**.

- **Para configurar uma**: abra o app, depois **Execuções** → **Quando ele executa sozinho** → **Adicionar um agendamento**. Dê um nome, preencha as respostas que cada execução recebe e escolha quando ela roda, como em qualquer [tarefa agendada](/guide/tasks#when-it-runs). **Execução de teste** a experimenta uma vez, sem salvar.
- **Respostas de fora**: as respostas de um webhook podem usar partes da chamada (`{{body.title}}`, `{{headers.name}}`, `{{query.name}}`), e as de um observador, `{{change}}`, o que ele viu mudar. A execução as recebe como dados, nunca como instruções.
- Cada execução avisa você com o que entregou, ou com o motivo de não ter terminado, e o aviso abre a execução. A linha dela em **Quando ele executa sozinho** a pausa, a executa agora, mostra seu histórico ou a remove; a tarefa também está em [Configurações → Tarefas agendadas](/settings?s=tasks).
- **Um app que abre em sua própria página** ([Explorar](#explore), o Relatório semanal de progresso, o Caderno de laboratório) tem isso mais à mão: em suas **Configurações**, os controles deslizantes no topo da página, **Atualizar automaticamente** o executa com as respostas guardadas ali.
  - Para uma pergunta que você deixou como Sobre você ou sua última resposta, a execução usa o que elas contêm no dia.
  - Escolha **Todos os dias**, **Em dias úteis** ou **Uma vez por semana em** um dia à sua escolha, em um horário à sua escolha.
  - Um app pronto pode começar em dias próprios: o Relatório semanal de progresso às sextas-feiras às 16:00, o Caderno de laboratório toda noite às 21:00.

## Quanto custa uma execução

O custo de cada execução aparece em sua página quando ela termina, e na lista **Execuções**. É o valor que o agente informa, ou o uso dele precificado pelas tarifas da API (para o Custom, estimado a partir do que leu e escreveu); modelos executados neste computador custam US$ 0.

Antes de um app ser executado, o **O que ele faz** (e o esboço do Criador de apps) diz quanto tempo e quanto custo uma execução deve ter, aproximadamente, a partir de suas etapas:

| Uma etapa que é | Leva | Custa |
| --- | --- | --- |
| uma ferramenta, código, um valor calculado ou o que ele guarda | um ou três segundos | nada |
| uma pergunta rápida a um modelo | alguns segundos | quase nada |
| um agente em **Rápido** | cerca de 30 segundos a um minuto | centavos |
| um agente em **Padrão** | cerca de 1 a 3 minutos | US$ 0,10–0,40 |
| um agente em **Melhor** | cerca de 3 a 6 minutos | US$ 0,50–2 |

- Um **Repetir** percorre o máximo de rodadas (5, se não for definido), algumas por vez.
- Etapas lado a lado levam o tempo da mais longa e custam todas juntas.
- Uma etapa que pergunta a você também espera sua resposta.
- Quando o app já tiver execuções concluídas, a linha mostra a mediana delas (até as últimas 30); aponte para ela para ver qual é.

Antes de você executar um CSV, o Hydor estima o lote inteiro: “Cerca de US$ … para … linhas”, a partir do custo mediano das últimas execuções concluídas do app (até 30). Com um limite por execução, ele soma o máximo que as linhas poderiam gastar. Quando o app nunca concluiu uma execução, aparece “Execute o app uma vez para ver quanto custa uma execução.”

Para manter os custos sob controle, defina **Gasto máximo de uma execução (US$)** e **Execuções por dia (de qualquer lugar)** em **Limites** do app e, para uma página pública, seu orçamento diário. Veja [Uso, limites e custos](/guide/usage) para saber o que todas as sessões gastam.

## Apps com passos

Um app também pode fazer o trabalho em **passos**: um agente faz uma parte, uma pergunta rápida a um modelo resolve algo, uma ferramenta busca uma página, uma regra decide por qual caminho seguir, os mesmos passos percorrem cada item de uma lista. Cada passo entrega o que encontrou ao seguinte, e a execução devolve os campos de resposta no final.

Passos deixam um app mais barato, mais rápido e mais seguro do que um único agente fazendo tudo, e permitem que ele faça mais: guardar dados entre as execuções, chamar seus outros apps, executar partes lado a lado.

![Os passos de um app como um gráfico: o formulário e os valores integrados no alto, os passos abaixo deles ligados por fios](images/apps-graph.webp)

Você cria um app com passos em **Editar**, ou pedindo a um agente. Em **Editar**, **O que ele faz** mostra o trabalho dele como **Uma tarefa**, uma **Lista** de passos ou um **Gráfico** deles (no computador, onde ele abre no gráfico até você escolher a lista).

- Para um app que é uma tarefa só, **Lista** ou **Gráfico** transforma a tarefa em um primeiro passo, um agente que a executa, e **Uma tarefa** transforma de volta um passo de agente isolado.
- **Adicionar uma etapa** escolhe um tipo; um passo abre suas configurações quando você clica nele, e o menu **⋯** dele o move, o copia ou o remove.
- Os passos dentro de **Decidir**, **Repetir** ou **Ao mesmo tempo** aparecem sob ele, cada lista com seu próprio **Adicionar uma etapa**.
- O que precisa de correção aparece sob o passo à medida que você avança, e **Execução de teste** experimenta o que está na tela.
- **De onde vem a resposta dele** diz qual valor preenche cada campo de resposta (se ficar vazio: o último passo que deu um valor com o nome dele).

O botão **{ }** de uma caixa de texto (**Colocar um valor**) insere um valor: uma resposta do formulário, o que um passo anterior deu (`{{find.records}}`) ou um valor integrado:

| Valor integrado | Dá |
| --- | --- |
| **Hoje** (`{{today}}`) | a data, onde você está |
| **Agora** (`{{now}}`) | a data e a hora |
| **O dia da semana** (`{{weekday}}`) | o dia da semana |
| **O fuso horário** (`{{timezone}}`) | o fuso horário |
| **O que iniciou a execução** (`{{run.source}}`) | web para o formulário dele, api, task, screen, batch para uma linha… |
| **A execução** (`{{run.id}}`) | o id da execução |
| **A pasta da execução** (`{{run.folder}}`) | onde ficam os arquivos dela |
| **O nome do projeto** e **A pasta do projeto** (`{{project_name}}`, `{{project_folder}}`) | vazios sem uma pergunta de **Projeto** respondida |
| **O idioma em que escrever** (`{{language}}`) | como Greek |
| **Seu código de idioma** (`{{lang}}`) | como el |

Em **Sobre você**, ele oferece o que a pessoa guarda ali (`{{me.home}}`, `{{me.units}}`, `{{me.currency}}`, `{{me.services}}`, `{{me.fields}}`, `{{me.author}}`…; listas continuam listas, e todos ficam vazios em uma execução a partir de uma página pública). Nenhum deles é traduzido: `{{weekday}}` é Monday em todos os idiomas, então as regras podem compará-lo.

O **Gráfico** mostra os passos como nós e fios:

- os fios cinzas são a ordem (os caminhos de um Decidir e os ramos lado a lado, os passos de um Repetir em uma moldura, o que executa quando um passo falha em vermelho);
- os coloridos mostram qual passo usa quais valores.

Você também pode construir no gráfico (no computador; o celular mantém a lista). Ele mostra a execução inteira: **O formulário** no alto, com **Integrado** ao lado quando os passos usam os valores integrados, os passos abaixo deles e **A resposta** no final.

- Fios tracejados vão do formulário e dos valores integrados até os passos que os usam, e dos passos que dão a resposta até ela. Um clique em **O formulário** ou em **A resposta** abre a aba dele.
- Um clique no nó de um passo abre as configurações dele ao lado do gráfico, com **Mais** (⋯) para mover, copiar ou remover o passo.
- O **+** em um fio coloca um novo passo ali, e **Adicionar uma etapa** começa um caminho vazio.
- Arraste o ponto à direita de um nó até outro passo para colocar um dos valores dele nesse passo (as instruções, a entrada de uma ferramenta, uma regra…), ou solte em um espaço vazio para criar um novo passo que o use.
- Arraste os nós para posicioná-los (os passos dentro de um Decidir ou de um Repetir se movem junto) e dê um duplo clique no fio de um valor para curvá-lo ali (arraste a curva, ou dê um duplo clique nela para tirá-la).
- **Organizar: dispor tudo de novo** os dispõe automaticamente; com Shift, clique em vários para **Agrupá-las, com uma nota**.
- Arraste o fundo para se deslocar, use Ctrl e a roda para dar zoom, e **Tela cheia** dá a ele a janela inteira.

**Experimentar**, entre os botões do gráfico, executa o app como está na tela como uma execução de teste, ali mesmo no gráfico.

- Cada passo se acende ao executar e ao terminar, e os fios que entram nos passos que executaram se acendem junto. Aponte para o fio de um valor para ver o que ele carregou, e as configurações de um passo começam com como ele foi **No último teste**.
- Nas configurações de um passo, **Pausar um teste antes dela** interrompe um teste ali até você pressionar **Continuar** (ou **Uma etapa**, que pausa de novo antes do próximo).
- O floco de neve (**Congelar**) faz um teste dar o que o passo deu no último, de modo que os passos depois de um passo caro possam ser testados várias vezes sem custo.

**Recolher em um bloco**, entre os botões do gráfico quando há passos selecionados (com Shift, clique em vários que se seguem), transforma-os em um app próprio, um bloco, que um passo **Chamar um app** executa no lugar deles.

- O que eles usavam de fora (as respostas do formulário, os valores dos passos anteriores) vira o formulário dele, que a chamada preenche, e o que os passos seguintes usavam dos valores deles vira a resposta dele.
- Outros apps também podem chamar o bloco, e uma mudança nele é uma mudança para todos.
- Passos que guardam dados ficam no app, já que um bloco guarda dados próprios, e listas e tabelas chegam a um bloco como texto.

Ou peça a um agente: “Crie um app que leia cada link que eu der, resuma com um modelo rápido e guarde em uma lista de leitura.” O agente escreve os passos, verifica e testa, e depois você pode alterá-los em **Editar**.

Os agentes têm ferramentas próprias para isso, em qualquer sessão. Eles:

- leem seus apps e os prontos (os mais próximos do que constroem, para construir do mesmo jeito);
- mostram um esboço antes de criar um novo (veja [O esboço](#the-sketch));
- salvam um app (verificado antes, com os erros ditos em palavras; um app inteiro, algumas partes dele ou um passo);
- testam os exemplos dele e esperam o resultado, e olham imagens da tela dele (veja [Projete a aparência](#design-how-it-looks));
- dão uma tela a ele, leem os registros que ele guarda ou adicionam alguns (alterá-los ou removê-los cabe a você, na tela dele, ou é pedido a você antes);
- consultam os serviços de dados gratuitos que os apps prontos usam (previsões do tempo, lugares, páginas de enciclopédia, taxas de câmbio) em vez de chamar um endereço de memória;
- antes de entregar um app, dizem quanto custa uma execução.

Na conversa, cada app que o agente salva aparece como um cartão e, em uma tela larga, o app abre ao lado da conversa enquanto é construído (**Abrir ao lado** no cartão o abre de novo, **Abrir a página do app** abre a página própria dele).

- O que você altera e salva ali chega ao agente com sua próxima mensagem, então ele constrói sobre a sua versão: um agente que salva depois de você ter alterado lê primeiro a sua versão.
- Quando o agente salva enquanto você tem alterações suas na tela, uma nota oferece **Carregar** ou **Manter o meu**.
- No menu **⋯** dos passos ali, **Perguntar ao agente sobre isso** começa uma mensagem sobre esse passo na caixa de mensagem da conversa.

Os tipos de passos:

- **Perguntar a um agente**: uma sessão trabalha na parte dela com suas ferramentas (e as ferramentas e habilidades dos plugins de que o app precisa) e entrega o que encontrou.
  - Cada um tem uma sessão própria, que você pode abrir pela página da execução.
  - Os menus de **Com o que ele pensa** (modelo e esforço) oferecem primeiro os níveis, como os do app: um nível ou um modelo escolhido ali substitui o do app só para este passo, e um passo que executa outro programa mantém o nível do app, mas não o modelo pelo nome.
- **Perguntar a um modelo**: uma resposta rápida de um modelo, sem ferramentas: separar, extrair, resumir. Custa pouco, e nada com um modelo neste computador.
  - Uma etapa que redige a partir de dados que recebeu (um relatório a partir de um log, um conselho a partir de uma tabela) pode conferir seus números, para que nenhum seja inventado: é a configuração `grounded`, que os agentes que criam o app definem e que os apps prontos que redigem a partir dos seus números usam. Todo número em sua resposta precisa então estar no que a etapa recebeu: o mesmo valor na precisão em que está escrito (0.4312 sustenta 0.431 e 43.1%), ou, para um número com sinal, como +0.012, ou um múltiplo, como 2x, a diferença ou a razão entre dois números que ela recebeu. Anos, datas e horários, contagens até 12 e nomes como GPT-4 ou nDCG@10 não são verificados. Quando alguns números não são encontrados, o modelo é consultado mais uma vez, com os números citados; a execução fica com a melhor resposta e anota o que ainda não conseguiu encontrar (veja [When the web lets a step down](#when-the-web-lets-a-step-down)).
- **Usar uma ferramenta**: uma das ferramentas do próprio Hydor com entradas definidas.
  - Ela pode pesquisar na web, ler uma página, encontrar uma imagem (e um vídeo) de cada coisa de uma lista, chamar um endereço com uma chave salva, ler um documento, criar uma imagem, enviar uma notificação, ler o que o Hydor sabe sobre você ou colocar coisas em ordem do que mais importa para você.
  - Ela também pode guardar o que criou (slides, um documento, uma planilha, um documento LaTeX ou uma página, nos arquivos do projeto que ela nomeia, ou então do projeto da execução).
  - Ela também pode chamar uma ferramenta de um plugin de que o app precisa, escrita `plugin:`, o nome do plugin, `/` e o da ferramenta (`plugin:sqlite/sqlite_query`).
  - O servidor de ferramentas do plugin inicia no primeiro passo desse tipo, para enquanto a execução espera por você, após dez minutos sem uma chamada e quando a execução termina, e inicia de novo no próximo passo que precisar dele, de modo que não guarda nada na memória entre eles.
  - Para artigos: encontrar e ler um (de uma cópia aberta, com seu registro e BibTeX), manter uma lista de leitura e sincronizá-la com o Zotero.
  - As imagens encontradas assim vão na coluna de imagens de uma resposta, e os vídeos (links do YouTube ou Vimeo) são reproduzidos no elemento de vídeo de uma tela.
- **Decidir**: um caminho ou outro, por uma regra (“o preço é menor que 100”) ou por uma pergunta em palavras que o modelo auxiliar responde.
- **Repetir**: seus passos uma vez para cada item de uma lista (alguns de cada vez, se quiser), ou de novo até que algo se cumpra.
- **Ao mesmo tempo**: ramos que executam lado a lado; o fluxo continua quando todos terminam.
- **Chamar um app**: outro dos seus apps, como um passo.
  - Abaixo dos tipos, **Adicionar uma etapa** oferece blocos: apps feitos para serem passos de outros, os seus (os marcados como **Um bloco**, sob os campos de resposta de um app, e os que Recolher em um bloco cria) e os prontos (**Resumir uma página**, **Traduzir**, **Responder com a web**, **Separar por tipos** e **Extrair os fatos**, cada um tornado seu ao entrar).
  - Um bloco entra como uma chamada com o formulário dele para preencher, e as perguntas que o formulário do próprio app tem com o mesmo nome já vêm preenchidas; uma mudança em um bloco é uma mudança para todos os apps que o chamam.
- **Guardar dados**: adicionar, encontrar, alterar ou remover os registros que o app guarda (veja abaixo).
- **Perguntar a uma pessoa**: a execução espera pela sua resposta, sim ou não ou um formulário curto: uma notificação abre a execução, onde um cartão a pergunta, e a Caixa de entrada a lista. Ela espera uma semana, a menos que você defina outro limite, e depois falha.
  - As perguntas de **Escolha** do formulário dela podem oferecer o que a execução encontrou: escreva sozinho, como uma escolha, um valor de um passo anterior, como `{{find.items}}`, e quando o passo perguntar, o cartão oferece cada item dessa lista (ou cada linha de um texto) como uma escolha, de modo que uma execução possa perguntar qual das coisas que encontrou investigar.
  - Com **Dá para escolher vários**, você marca quantos quiser, e `{{step.field}}` são os marcados, um por linha.
  - Outras palavras da pergunta, do texto de ajuda e das escolhas também são preenchidas com valores, e uma escolha que fica sem nada a oferecer vira uma caixa de texto simples.
- **Executar código**: um programa seu, em JavaScript, TypeScript ou Python, recebe os valores que você der e devolve os valores do passo (**O que ele dá** os nomeia, para os passos seguintes). `ctx.locale` informa a ele o idioma da execução e onde a pessoa está (país, fuso horário, moeda e unidades), para escrever datas, números e preços do jeito dela.
  - Ele executa em um sandbox: sem rede e sem nenhum arquivo deste computador, exceto os pacotes que o app instala.
  - Ele só se comunica com o exterior por `ctx`, cada chamada sendo um passo da execução: `ctx.model` consulta um modelo, `ctx.agent` um agente, `ctx.tool` usa uma das ferramentas do app, `ctx.ask` espera pela sua resposta, `ctx.data` guarda registros e `ctx.app` executa outro app.
  - Assim, um fluxo inteiro pode ser um só programa, com ifs e laços próprios; as chamadas dele aparecem na página da execução como passos.
  - Quando a execução recomeça após uma reinicialização, o programa executa de novo e as chamadas que fez antes dão o que deram então, sem executar de novo. Um arquivo de app com passos de código diz isso no cartão de instalação.
- **Calcular um valor**: um valor a partir de outro, na hora e sem custo. Ele dá `{{id.value}}` e aparece no gráfico como uma pequena pílula.
  - A partir de uma lista: o primeiro ou o último item, quantos são, uma soma, média, menor ou maior (de um campo de cada), um campo de cada, os itens unidos em texto, sem repetições, ou ordenados por um campo.
  - Fora isso: um valor como número, ou uma data alguns dias depois.

Em **Configurações**, **Respostas no idioma da pessoa** (ativada para todo app novo) faz com que seus passos **Perguntar a um modelo** e **Perguntar a um agente**, e o agente de um app que é uma tarefa só, escrevam o que as pessoas leem no idioma da execução (veja [O que os apps sabem sobre você](#what-apps-know-about-you)), mantendo como estão os nomes dos campos, as escolhas que lhes foram dadas, códigos e números. Em inglês nada muda; desativada, o app escreve como suas instruções dizem.

Um passo pode executar só quando uma regra se cumpre, e dizer o que acontece quando ele falha: outros passos no lugar, seguir sem ele ou (para um passo de ferramenta, modelo, código, dados ou app) **Um agente faz o trabalho**.

Com **Um agente faz o trabalho**, um agente recebe o que foi dado ao passo e por que ele falhou, entrega os valores que os passos seguintes usam, e a execução continua. A página da execução então diz **Um agente fez o trabalho** ao lado do passo, com o motivo da falha.

Enquanto uma execução trabalha, a página dela lista os passos à medida que avançam. Depois que termina, **Passos** mostra cada um com como foi, quanto tempo levou e quanto custou; o botão de sessão abre a conversa de um passo de agente.

- Um passo que falhou enquanto a execução seguia (foi ignorado, ou outros passos executaram no lugar dele) mostra **A execução seguiu sem ele**, com o motivo em palavras simples.
- Depois de concluída, você pode pedir alterações no resultado (veja [Peça alterações no resultado](#ask-for-changes-to-the-result)), ou mudar as respostas e executar de novo.

Depois que uma execução com passos termina, cada um de seus passos tem **Executar de novo a partir daqui** (↺): uma nova execução com as mesmas respostas, em que os passos anteriores a esse dão o que deram desta vez (marcados como **Da última execução**, sem custo) e o restante executa como o app está agora. Uma **Execução de teste** em **Editar** também tem esse botão, com o que está na tela: altere um passo posterior e teste de novo sem executar os primeiros.

### Quando a web falha com um passo

Sites e serviços nem sempre respondem: alguns limitam a frequência com que podem ser consultados, alguns estão fora do ar ou lentos por um momento, e algumas páginas barram programas. Os passos de um app (um passo **Usar uma ferramenta** e `ctx.tool` em um programa) lidam com isso da melhor forma possível; os agentes em suas sessões decidem por conta própria.

- O Hydor **tenta ler de novo** se uma leitura falhar por um problema que pode ser temporário (um serviço que limita as solicitações, fica lento ou sai do ar por um momento, ou uma queda de conexão). São até três tentativas no total. O Hydor aguarda o tempo indicado pelo serviço ou, se não houver indicação, cerca de um segundo antes da segunda tentativa e três antes da terceira.
  - Cada chamada espera no máximo 20 segundos. Se uma reinicialização interromper uma ferramenta que pode fazer alterações, verifique se elas foram aplicadas antes de executar a ferramenta de novo. O Hydor interrompe a execução quando o resultado é desconhecido.
  - Uma que não pode dar certo (uma página que não existe, uma chave que falta, uma requisição que o serviço recusou) não é repetida.
- **Não com muita frequência**: as chamadas a um serviço que pede isso são espaçadas, para todos os seus apps e execuções ao mesmo tempo: Semantic Scholar e o Nominatim do OpenStreetMap uma vez por segundo, arXiv uma vez a cada três segundos. Quando um serviço manda esperar, todas as execuções esperam.
- **Não duas vezes**: uma página lida, uma busca na web ou uma requisição que só busca é mantida por cinco minutos (um dia para lugares e artigos de enciclopédia), para que os botões de uma tela que executam o app de novo não peçam a mesma coisa outra vez. Um passo **Usar uma ferramenta** pode manter a resposta por mais tempo, ou não manter.
- **No navegador**: uma página que barra programas (uma verificação que pergunta se você é humano, ou uma recusa) é aberta uma vez no próprio navegador do Hydor, fora de vista, quando este computador tem um (não para os visitantes de uma página pública). Nada é enviado a outros serviços para lê-la por você.

O que ainda assim não pôde ser obtido aparece na página da execução como uma linha recolhida no cartão de status, como **3 things could not be had**: um clique abre a lista, cada item com seu passo, o que ele queria e por quê (“ele limita requisições”, “ele barra programas”, “sem resposta a tempo”, “ele precisa da chave SEMANTIC_SCHOLAR_API_KEY”).

- Uma chave de que o app pode prescindir diz “faria mais com a chave … (opcional)”: informe-a na página do app (veja [Dê a ele as chaves de que precisa](#give-it-the-keys-it-needs)).
- Um agente que executou o app para você recebe o mesmo em uma linha, para contar a você, e a tela de um app também pode mostrá-lo.
- Uma etapa de modelo que confere seus números acrescenta algo à mesma linha quando alguns de seus números ainda não estavam no que ela recebeu, como **2 números não encontrados no que ela leu: 0.83, 12%**.

### Torná-lo firme

Sobre os passos em **Editar**, as últimas execuções de um app dizem duas coisas.

- Um passo que falhou e teve um agente fazendo o trabalho diz em quantas execuções isso aconteceu e por que falhou da última vez. **Pedir a um agente para corrigir** pede ao agente ao lado (quando o app está aberto ao lado de uma conversa) ou começa uma sessão com o **Criador de apps** na hora.
- Um passo de agente que fez o mesmo em cada uma de suas últimas execuções (leu a página que recebeu, depois respondeu, por exemplo) oferece **Torná-lo firme**: passos fixos que poderiam fazer isso por menos.
  - Ele cria um passo de ferramenta para cada chamada que o agente fez, com os valores com que as fez, e depois um passo de modelo com as instruções dele e o que as ferramentas deram.

**Testá-los nos exemplos dele** (ou **Testá-los**, com as respostas dessas execuções, quando ele não tem exemplos) executa-os primeiro e mostra o que uma execução leva e custa com o agente e com os passos. **Usar estes passos** coloca-os no lugar dele na tela, e **Salvar** os mantém. Os passos de ferramenta que ele cria têm um agente fazendo o trabalho deles se falharem, então uma execução que funcionava antes continua funcionando.

Os agentes que criam um app veem o mesmo, com os passos para testar.

### O que um app guarda

Um app pode guardar dados entre as execuções: listas de registros, como os links de uma lista de leitura ou os clientes de um pequeno CRM. Os passos dele os adicionam, encontram e alteram, e os agentes dele também, com uma ferramenta própria.

Uma lista pode dizer o que cada registro contém (um título, uma pontuação, uma data…), e o app então verifica o que entra. Em **Editar**, **O que ele guarda** as lista: **Adicionar uma lista**, depois dê a ela um nome e, se quiser, os campos que os registros dela contêm (sem campos, qualquer registro entra).

Os apps prontos também guardam registros: a [Lista de leitura](/guide/researchers#reading-list) guarda seus artigos, que a página dela mostra e altera, e que outros apps leem (a Matriz de literatura usa “minha lista de leitura”).

Passos e agentes também podem pesquisar os registros a partir de uma pergunta, do jeito que suas bases de conhecimento são pesquisadas: pelas palavras deles e pelo significado quando a [Busca por significado](/settings?s=memory&find=Search%20by%20meaning) está ativada, os melhores primeiro. Um passo também pode pesquisar suas bases de conhecimento e notas de memória, com as ferramentas knowledge_search e recall.

O que um app guarda fica com ele até você excluir o app. As execuções a partir da página pública dele nunca chegam a isso. Os apps prontos também guardam registros: a Bancada de anotação os conjuntos de textos com seus rótulos, o Caderno de laboratório as entradas dele; os registros deles permanecem enquanto você desinstala o app e voltam com ele.

### Um app que lembra

Um app pode lembrar entre as execuções: os agentes dele guardam o que as execuções seguintes devem saber (uma preferência que você mostrou, uma fonte que funciona, um erro a evitar) em uma memória própria do app, e cada execução começa com ela. [Configurações → Memória](/settings?s=memory) a lista como um projeto, com o nome do app. Ative com **Lembra entre as execuções**, em **O que ele guarda** no **Editar** dele.

### O que um app precisa neste computador

Um app pode precisar de [plugins](/guide/plugins): eles devem ser adicionados e estar ativados (e funcionar com o agente em que o app executa) antes de uma execução começar, e os agentes dele recebem as ferramentas e habilidades deles (veja [Execute um app](#run-an-app)). Instalar um app não os adiciona; o cartão de instalação dele os lista.

Um app pode precisar de coisas neste computador: pacotes Node ou Python que os agentes dele usam, e comandos como ffmpeg.

- Os pacotes são instalados na pasta própria do app, nunca para o computador inteiro, assim que você instala ou altera o app, e a primeira execução dele espera por eles.
- Na página do app, uma linha informa enquanto eles são instalados ou quando não puderam ser, com **Mostrar a saída** e **Instalar de novo**.
- Um comando que ele usa e que este computador não tem também é citado ali: instale esse você mesmo.

## Projetar a aparência

A visualização de um app é a aparência da resposta dele: páginas (abas e páginas que um clique abre), elementos feitos para a resposta (um cartão de dia, um produto com seus pontos fortes e fracos) e eventos, que dizem o que um clique faz. Sem uma visualização, a resposta aparece como um cartão simples e tabelas.

Em **Editar** de um app, a aba **Design** mostra a visualização com a resposta da última execução; **Resposta de exemplo** mostra uma no formato dela, e o que corrigir nela aparece listado abaixo. Na pré-visualização, um clique leva a páginas e marca itens; o que chega ao app (perguntar ao agente dele, executá-lo de novo) funciona na página de uma execução.

![A aba Design: a visualização do Planejador de viagens com a resposta da última execução e um botão para alternar para uma resposta de exemplo](images/apps-design.webp)

- **Peça a um agente para projetá-lo** (depois que o app for salvo): uma sessão começa na hora como **Criador de apps** com uma mensagem sobre ele ou, com o app aberto ao lado de uma conversa, a mensagem vai para esse agente.
  - Ele escreve a visualização, testa com uma execução, olha imagens da resposta daquela execução nela e corrige o que não se encaixa ou fica ruim de ler.
  - As imagens são de um computador no modo escuro e no claro, e de um celular no modo escuro, desenhadas pelo Chromium com o qual o Hydor tira imagens: [Configurações → Recursos → Navegador](/settings?s=browser) pode baixar um.
- **Começar pela resposta**: uma página com um bloco para cada campo da resposta, para você alterar a partir dela.
- **Peça a um agente para alterá-lo**: como acima, para uma visualização que ele já tem.
- **Alterar como código**: a visualização como JSON, com suas páginas, elementos (HTML com valores como `{{result.days}}`, e CSS) e eventos, como o tópico de API do guia os descreve ([Apps: visualizações](/guide/api#apps-views)); a pré-visualização acompanha o que você digita.
- **Remover a visualização**: a resposta dele volta a aparecer como um cartão simples depois que você salvar.

Os eventos de uma visualização podem:

- ir para uma página (com o item clicado), marcar algo, definir um filtro (mantido com a execução quando assim se indica), copiar ou abrir um endereço;
- pedir uma alteração no resultado, executar um de seus outros fluxos, executá-lo de novo com algumas respostas alteradas ou iniciar outro app;
- colocar uma lista de experimentos, ou a ideia de um artigo para testar no seu código, em um pedido na página inicial para você ler e enviar;
- adicionar, alterar ou remover um registro que ele guarda.

As páginas marcadas como a página própria do app aparecem ali no lugar do formulário, com o que ele guarda e a última execução.

- Uma página assim tem **Atualizar** no topo, que executa o app agora, e **Configurações** ao lado: as respostas do formulário dele, mantidas para essas execuções, e **Atualizar automaticamente** (todo dia, em dias úteis ou uma vez por semana, em um horário que você escolher), como em [Explorar](#explore).
- Um app cuja página é um lugar para trabalhar com o que ele guarda (a Lista de leitura) não tem nenhum dos dois: a página mostra os registros dele de uma vez, e os botões executam o formulário dele.

Uma visualização faz parte do app: tem versões junto com ele, viaja no arquivo dele, e os elementos dela são arquivos próprios na pasta do app (ui/).

Além dos próprios elementos, uma visualização tem elementos embutidos: texto, listas para marcar, tabelas e gráficos de barras, e estes para mídia:

- **Imagens**: uma, ou várias lado a lado, cada uma com sua legenda.
- **Vídeos**: um arquivo, reproduzido na visualização, ou um link do YouTube ou do Vimeo, que mostra a imagem de capa e reproduz sobre a página quando você clica.
- **Sons**: uma gravação ou uma música para tocar.
- **Mapas**: os lugares da resposta, a partir da latitude e da longitude, numerados e ligados em ordem quando a visualização pede.
- **Gráficos**: de linhas, de barras (empilhadas também), de área, de dispersão, de pizza, histograma, boxplot e mapa de calor, e em 3D pontos, linhas e superfícies, desenhados com Plotly.

Uma visualização também pode ter **widgets**: elementos desenhados por um script próprio (uma cena 3D, um jogo, um gráfico de uma biblioteca de sua escolha), que carregam da web (jsDelivr) as bibliotecas que citam, cada uma em uma versão exata. Tudo em uma visualização é desenhado no mesmo sandbox das páginas: não consegue acessar este computador, sua conta nem seus outros apps, só fazer o que seus eventos permitem.

**Arquivos próprios**, na aba **Design**, guarda imagens, vídeos, sons e dados que acompanham o app.

- **Adicionar arquivos** os adiciona (até 100 MB cada, 150 MB no total), uma imagem abre em tamanho grande, e o botão de copiar dá o nome pelo qual uma visualização a mostra (`asset:tram.jpg`, em um bloco de imagem, vídeo ou som, ou no `src` de um modelo).
- Eles viajam no arquivo dele. A pré-visualização preenche a visualização com a última execução, ou com uma resposta de exemplo cujas imagens e vídeos são arquivos próprios dele.

## Dar uma tela a um app

Um app pode ter uma tela própria: uma página no lugar do formulário, que o executa e mostra o que ele guarda. Uma lista de leitura pode mostrar seus links em uma tabela que você pesquisa e organiza, um pequeno CRM, seus clientes com um botão que escreve um rascunho de acompanhamento, um rastreador, a contagem do que registrou.

A tela funciona ao vivo: o que você envia no formulário executa o app, a resposta aparece quando fica pronta, e as tabelas mudam conforme os passos e os agentes dele alteram os registros.

- **Para dar uma tela a ele**: abra o app e vá em **Mais** (⋯) → **Dar uma tela a ele**. A tela é montada com as partes dele: o formulário, a resposta, uma tabela para cada lista que ele guarda (com uma conversa com o agente dele embaixo) e as execuções anteriores. A página dele passa então a abrir na tela.
- **Para alterá-la**: **Mais** (⋯) → **Editar a tela** abre a tela no editor de páginas, onde você a altera como qualquer página ([Alterar uma página você mesmo](/guide/library#change-a-page-yourself)): mova e refaça o estilo das partes, ou peça ao agente.
  - **Adicionar** tem uma aba **App** com as partes do próprio app: **O formulário dele**, **A resposta dele**, **Suas execuções**, **Uma conversa com o agente dela**, um formulário e um botão para cada um dos outros fluxos dele, e uma tabela e uma contagem para cada lista que ele guarda.
- **Ou peça a um agente**: “Dê à minha Lista de leitura uma tela com os links não lidos no topo e um botão que gera o resumo desta semana.” Os agentes escrevem telas com as mesmas partes e podem dar a um app mais fluxos para os botões de uma tela iniciarem.

**Conversar com o agente dele.** A conversa de uma tela (**Perguntar ao agente dele**, em uma tela montada com as partes dele) é um chat com o agente do próprio app, com o modelo e as ferramentas dele: escreva uma mensagem e pressione **Enviar** (ou Enter), e ele responde ali.

- Ele pode encontrar e alterar o que o app guarda, e executar os fluxos do app por você e esperar o que eles devolvem, então “adicione Piranesi, eu já li” ou “quais destes eu ainda não li?” simplesmente funcionam.
- Quando você volta, a última conversa está lá; **Nova conversa** começa outra, e **Conversas anteriores** abre uma que você teve antes. As conversas são mantidas com o app, separadas das execuções dele.

Uma tela é uma página do próprio app: ela não está entre os arquivos de nenhum projeto, some quando você exclui o app e viaja no arquivo do app. Para executar o app a partir do formulário com respostas anteriores, use **Executar de novo com estas respostas** na página de uma execução.

## Dar a um app um app próprio

Um app, seu ou pronto, também pode ter **um app próprio**: um app web cujas páginas iniciam o trabalho dele, acompanham e mostram o que ele encontra. Continua sendo o mesmo app: seus passos, seu endereço, suas chaves e suas agendas permanecem como estão, os agentes nas suas sessões ainda o executam, e o card dele em uma conversa ganha **Abrir o app**.

1. Abra o app e escolha **Mais** (⋯) → **Dar a ele um app próprio**. Um app pronto passa a ser seu primeiro.
2. Dê um nome a ele, diga quem o usa e pressione **Início**. Abre-se uma conversa com o Criador de apps, já informado de qual app se trata, de suas perguntas e dos campos de sua resposta.
3. O agente cria o app web, vincula os dois (um card pergunta a você antes) e escreve páginas que iniciam o trabalho, acompanham e mostram a resposta.

Um app web vinculado a um app de agente tem uma aba **Fluxos**:

- os fluxos do app, com suas perguntas e respostas em palavras simples;
- as execuções recentes (para quem agiram, como foram, quando), com um jeito de abrir cada uma na sua página de execução;
- as funções próprias do app web que os agentes dele podem usar (todas desativadas até você ativar uma; uma que altera coisas pergunta a você em um card na primeira vez que um agente a usa em uma execução, a menos que você tenha escolhido **Sem perguntar a você** para ela);
- quanto as execuções dele gastaram hoje em relação ao limite diário;
- **Desvincular**, que devolve o app de agente à sua lista de apps, com a definição mantida como arquivos.

**Adicionar trabalho de agentes**, na **Visão geral** de um app web, faz o mesmo pelo outro lado, com uma pequena receita inicial ou com um dos seus apps de agentes.

**Funções nas suas sessões.** Cada função tem um segundo interruptor, **Nas sessões**, ao lado do interruptor dos agentes do próprio app.

- Ativado, os agentes nas suas sessões podem listar as funções que você ofereceu, por app (`webapp_list_functions`), e chamar uma (`webapp_call_function`). Nada é oferecido até você ativar.
- Eles agem como você: o app é informado de quem você é do mesmo jeito que num clique nas páginas dele, então as regras do próprio app decidem no que você pode mexer, e em nada do que é de outras pessoas.
- Uma função que altera coisas pergunta a você em um card na primeira vez que uma sessão a chama (uma vez para cada função nessa sessão), a menos que você tenha escolhido **Sem perguntar a você** para ela, e o modo Planejar a recusa. A chamada aparece na conversa como um passo.
- Um app lançado dentro do Hydor é chamado na versão lançada; um que ainda está sendo criado, na versão que está sendo criada.
- O card mostra o que o agente daria à função, como rótulos e valores, lidos da descrição que a própria função faz de suas entradas (o nome de cada entrada em forma legível, textos longos dobrados em poucas linhas com **Mostrar tudo**).
  - **Mostrar como foi enviado** mostra a entrada como o agente a escreveu.
  - Uma função dos agentes do próprio app pergunta em uma execução no mesmo tipo de card.

**Busca por significado em um app web.** Um app web cujo hydor.json lista `embed` encontra coisas pelo que significam e também pelas palavras.

- Dentro do Hydor, ele pede os vetores ao Hydor, com uma chave que abre somente isso, e o Hydor os cria com o modelo que a memória e a caixa de busca usam, no processador deste computador: a [busca por significado](/guide/memory#search-by-meaning) precisa estar ativada e o modelo dela configurado (**Configurações → Memória**).
- Caso contrário, o app busca por palavras e avisa; um app nunca faz o Hydor baixar o modelo.
- Sua própria busca tem prioridade: os textos de um app vão ao modelo poucos por vez e esperam enquanto o Hydor está respondendo a você.
- Um app pode enviar 64 textos por chamada, 30 chamadas por minuto e 20.000 textos por dia; a contagem de hoje fica na aba **Fluxos** dele e em **Detalhes** na Visão geral.

**Os modelos de um app web.** Um app web cujo hydor.json lista `ai` não carrega chave própria dentro do Hydor: ele pede ao Hydor, que responde com os seus próprios modelos.

- O app pede um nível (**Rápido**, **Padrão** ou **Melhor**), e o Hydor usa o modelo que [Configurações → Agentes → Modelos → Níveis](/settings?s=models&find=Tiers) indica para o **Custom** (senão o seu [modelo auxiliar](/settings?s=models&find=Helper%20model), quando ele é um dos do Custom, senão Automático: respostas simples, sem ferramentas). Um app só pode pedir os níveis que o arquivo dele lista.
- **Nada é usado até você permitir.** A **Visão geral** dele tem um card, **O que ele pode usar**, que diz “Ele usaria os seus modelos (Padrão), até US$ 1 por dia” e tem **Permitir**. Até lá, o app é informado de que você não permitiu, e o card diz quantas vezes ele tentou.
- Permitido, o card tem um interruptor para cada nível, **Desativar**, e **O máximo que ele pode gastar por dia, em dólares** (um dólar para começar).
  - Ele também mostra quanto o app gastou hoje em relação a esse valor, as respostas e as pessoas para quem foram.
  - Quando o limite do dia é atingido, ele mostra **Parado até** a hora em que é liberado (meia-noite neste computador).
- O limite é um só para o app: o que o trabalho dos agentes dele gasta (a aba **Fluxos**) também conta nele.
- O Hydor conta por pessoa, comprovada pelo cabeçalho que ele assinou, e guarda só isso: quem, qual nível, quantos tokens, quanto custou, nunca uma palavra do que alguém perguntou ou recebeu como resposta.
- O app recebe a resposta de um modelo e nada mais do Hydor: nenhuma ferramenta sua, nenhuma memória, nenhum arquivo. Uma função que o modelo pede é do próprio app: o app a executa como a pessoa, e o Hydor nunca chama o app para isso.
- Um modelo que não custa dinheiro aqui (um deste computador ou do seu plano) conta como nada contra o limite, então um limite diário de cinco milhões de tokens também o interrompe.
- Um app pode fazer 60 chamadas por minuto, 20 para uma mesma pessoa, e quatro ao mesmo tempo.

**E-mail de um app web.** Dentro do Hydor, a única pessoa conectada a um app é você, então o e-mail ali serve para o que um app envia além das contas: o aviso de um formulário para você e a resposta ao remetente, uma boas-vindas ou um lembrete a uma pessoa de quem o app tem o endereço, uma newsletter.

- Um app web cujo hydor.json lista `mail` não carrega conta de e-mail: ele pede ao Hydor, que envia de uma conta de e-mail que você conectou em [Apps → Apps conectados → E-mail](/apps/connected?tab=market). O e-mail sai em seu nome, para quem o app disser, então **nada é enviado até você permitir**.
- A **Visão geral** do app tem um card, **E-mails que ele pode enviar**: ele diz o que aconteceria (“Ele enviaria e-mails de you@example.com, até 100 por dia”), deixa você escolher a conta (**Enviar de**) e **Máximo de e-mails por dia** (100 para começar), e tem **Permitir**.
- Permitido, o card mostra a contagem de hoje em relação a esse número, quantos foram enviados, estão esperando ou não saíram, e os últimos pedidos; você pode mudar a conta ou o número, ou **Desativar**, o que também descarta o que ainda está esperando.
- **Links nesse e-mail** só abrem para quem abriu o app a partir do Hydor: ninguém de fora consegue, então não conte com um destinatário seguindo um deles. A menos que `APPS_DOMAIN` dê aos apps um endereço próprio, os links apontam para `<name>.localhost` e só abrem neste computador. O card avisa isso, antes de você permitir e depois.
- **Só a versão lançada envia.** Enquanto o app está sendo criado (a Prévia, e tudo dele até você lançá-lo), o Hydor mantém o e-mail dele no app e não envia nenhum, então experimentar nunca manda e-mail a uma pessoa real.
  - O segundo interruptor do card, **Enviar também enquanto está em criação**, desativado no início, muda isso, e volta a ficar desativado quando você desativa o e-mail.
  - Cada lado tem sua própria contagem do dia.
- A cada pessoa para quem um e-mail vai é enviado um e-mail só dela, então ninguém vê o endereço de outra, e cada uma conta como um. O dia recomeça à meia-noite UTC.
- Um app também pode enviar no máximo 60 e-mails por minuto, para 50 pessoas de uma vez, com um assunto de 900 caracteres e 200.000 caracteres de texto.
- O remetente é sempre a conta que você escolheu, com o nome do app ao lado; o app pode dizer para onde vão as respostas. O Hydor repassa o texto e o e-mail formatado do app como estão, sem verificar os links nem limpá-los.
- Por 30 dias ele guarda quando, qual app, quantas pessoas, o tamanho do assunto e como terminou, nunca um endereço nem uma palavra do e-mail. Ele não adiciona cópia à sua pasta de enviados, embora alguns provedores (Gmail) guardem uma por conta própria.
- Enquanto você não permitiu, ou o Hydor não tem conta que possa enviar, o app guarda o e-mail e diz que não foi entregue; o que ele guardou não é enviado depois. E-mails que ainda esperam para ser tentados de novo se perdem se o Hydor reiniciar.

## Um app web em palavras simples

Os apps web aparecem em palavras simples, a menos que você ative **Detalhes técnicos** ([Configurações → Geral](/settings?s=general&find=Technical%20details), ou **Mais** na página de um app). Cada navegador guarda a sua própria escolha, e o agente fala do mesmo jeito.

**Na conversa**, cinco passos acima da caixa de mensagem mostram em que ponto está: **Descreva**, **Escolha um visual**, **Ele é montado**, **Experimentar** e **Colocar on-line**, com uma frase sobre o que está acontecendo.

- O trabalho do agente é dobrado em uma linha discreta, que **Mostrar o trabalho** abre.
- O agente pergunta uma coisa de cada vez, em um card, e todo card tem **Você decide**.
- Quando ele pede permissão para qualquer outra coisa, diz em uma frase para quê, com **Mostrar o comando** por trás; as respostas **Sempre permitir** aparecem quando você o abre.
- Os visuais para escolher ficam lado a lado; pressione uma imagem para vê-la em tamanho grande.

**A página de um app** mostra só aquilo em que você age: uma linha sobre o estado dele, **Precisa de você** quando algo precisa (uma chave a adicionar, uma escolha a fazer, algo a corrigir, ou o que a verificação semanal encontrou), e o próprio app com **Abrir**. Ao lado:

- **Experimentar**: de três a cinco coisas para testar, escritas pelo agente. Pressione **Funciona** ou **Há algo errado**, diga o que aconteceu e **Apontar a parte**, se quiser: isso vai para o agente. Quando todas funcionam, a lista se dobra para mostrar quantas são.
- Uma caixa: diga o que deve ser diferente e pressione **Alterar**.
- **Colocar on-line** (ou **Compartilhar**, depois que estiver) e **Desfazer a última mudança**: antes de desfazer, ele diz qual mudança. O que as pessoas salvaram no app permanece.
- **Verificado: tudo certo**, ou quantas coisas há para corrigir, com **Corrigir**. As verificações rodam sozinhas depois de cada mudança.
- **Mais**: **O que ele guarda**, **Backups**, **Chaves e serviços**, **Verificações** e **Versões anteriores**.

**Colocar on-line** pede uma coisa em cada tela. Há dois jeitos de começar:

| Escolha | O que é |
| --- | --- |
| **Só aqui** | Grátis e pronto em um instante: só você pode usar, neste computador. |
| **Na internet** | Usa um servidor que você aluga. Você escolhe onde. |

Para **Na internet**:

1. O Hydor dá a você um texto para colar em **Startup scripts** ao criar o servidor lá, em três cliques.
2. Depois você cola o endereço do servidor: o Hydor só se conecta se a máquina for a criada com o seu texto, então não há nada para comparar, e o servidor se configura sozinho.
3. Depois você escolhe um endereço web (seu, um novo, ou um endereço de teste do sslip.io), adiciona as chaves do app e pressiona **Colocar on-line**.

O texto vale para aquele único servidor, e o que ele contém serve só para a primeira conexão: assim que o Hydor se conecta, o servidor cria para si uma nova prova de quem ele é, então o que a empresa guarda do texto não pode mais se passar pelo seu servidor. Se isso não puder ser feito, o Hydor não aceita o servidor e avisa. O app no servidor não consegue alcançar o endereço em que a empresa responde sobre a máquina.

**Já tenho um servidor**, na primeira tela, é o outro caminho: você cola uma linha nele, compara um código com o mostrado lá (**São iguais** ou **Não são iguais**) e deixa o Hydor configurá-lo. Você pode sair em qualquer tela e voltar.

Depois que o app está on-line, uma cópia do que ele guarda é feita toda noite. Toda semana o Hydor a verifica, e se precisar de você, diz isso em uma frase que abre a página do app.

**Com Detalhes técnicos ativados**, você tem as abas descritas abaixo e, na **Visão geral**, a pasta dele em **Arquivos**, no editor e em um terminal, **Baixar o código**, o hydor.json dele para ler e alterar, os nomes com que cada lugar é iniciado, seus servidores e suas chaves, e as mudanças de cada passo.

## Lançar um web app e mantê-lo funcionando

O que segue é o que você vê com **Detalhes técnicos** ativado. Com ele desativado, **Colocar on-line** leva você pelas mesmas coisas, uma tela por vez ([Um web app em palavras simples](#a-web-app-in-plain-words)).

Um web app tem duas etapas finais, cada uma em uma aba da sua página: **Lançamento** e, depois que algo é lançado, **Executar**.

**Para onde ele pode ir.** **Lançamento** começa com um cartão de lugares, cada um dizendo o que significa, o que exige de você e quanto custa por mês.

- **Dentro deste Hydor** é para você, neste computador: só você está conectado a um app ali.
- **Um servidor próprio** coloca o app em um servidor que você aluga, em um endereço próprio, para outras pessoas.
- Um app que deixa o Hydor dizer quem está conectado não pode ir para um servidor, onde não há Hydor para dizer isso: o cartão mostra **Não serve para este app**, e o caminho é pedir ao agente que dê a ele contas próprias.

**Dentro deste Hydor.** **Lançar dentro do Hydor** faz estas coisas, e as etapas aparecem à medida que terminam:

1. Salva como uma etapa o que ainda não foi salvo e pega a versão com commit.
2. Executa o build do app e o verifica. Uma linha reprovada que importa interrompe o lançamento, e um cartão permite deixar passar uma delas, o que fica registrado no histórico do lançamento com o seu nome.
3. Dá ao app uma pasta de dados própria, faz backup do que a versão anterior gravou, inicia o app e confere se ele está funcionando.

A partir daí o app tem dois lados, lado a lado: a **versão lançada**, que você usa (o commit lançado, com seus próprios dados), e a **versão em alteração**, que é a **Prévia**, com dados próprios.

- Editar nunca muda o que as pessoas usam até **Lançar de novo**.
- **Voltar ao lançamento anterior** inicia o lançamento anterior com os dados como estão agora; o backup feito logo antes é mantido.
- **Histórico de lançamentos** lista cada lançamento.

**O que interrompe um lançamento.** Toda linha reprovada sobre o que o hydor.json do app diz o interrompe. Entre as páginas, só o que poderia prejudicar alguém interrompe:

- uma chave em uma página, um formulário no qual outro site pode postar, um cookie de login sem suas proteções e uma página que responde com erro do servidor.

O restante fica na aba **Verificações** e não interrompe nada. Um arquivo que não pode ser lido, um build que falha e um app que nunca diz que está pronto não podem ser deixados passar.

**It works under any path** lista, por arquivo e linha, os endereços do próprio app que começam com `/`, que quebram quando o Hydor o mostra sob um caminho; isso é algo a corrigir e não interrompe um lançamento.

### Um servidor próprio

Você precisa de um servidor com endereço próprio (Debian ou Ubuntu é o mais fácil; um pequeno basta) e de um nome que aponte para ele.

1. **Adicionar um servidor** (na aba **Lançamento**): dê um nome a ele e diga onde ele está, como `user@address`. **Criar a chave** cria uma chave para este servidor, guardada na pasta do próprio Hydor, nunca as suas chaves SSH, e mostra a linha única que deve ser colocada no servidor.
2. **Conectar e mostrar**, depois compare a impressão digital com a que o seu provedor mostra para o servidor. Pressione **É a mesma** só se forem iguais: a partir daí, uma máquina que mostrar outra é recusada, e nada é enviado a ela.
3. **Verificar o servidor** diz o que há ali e o que falta. **Preparar este servidor** o instala (Docker do seu próprio repositório e um firewall que deixa entrar SSH, 80 e 443), depois de um cartão que avisa isso.
4. Escolha o servidor, escreva o endereço que o app deve ter (`https://app.example.com`) e pressione **Lançar no servidor**. Se o app precisar de chaves para esse lugar, o [cartão de chaves](/guide/connections#several-keys-on-one-card-with-how-to-get-them) pede por elas primeiro. Depois, um cartão diz o que é enviado, para onde e quais chaves vão junto.

O lançamento pega a versão salva, nunca a pasta que você está editando, a verifica, a envia ao servidor por SSH, faz o build lá ao lado da versão em execução, obtém um certificado para ela, faz backup dos dados, troca para a nova, confere o endereço e faz um backup que é lido de volta; cada etapa aparece à medida que termina.

Se falhar depois da troca, a versão anterior é recolocada automaticamente, com os dados dela quando a nova os tiver alterado. As chaves do app vão para o servidor e para nenhum outro lugar; o Hydor lembra o que colocou onde e não escreve nada na pasta do app.

O que roda em um servidor aparece em **Seus servidores**, com **Abrir**, **Voltar ao lançamento anterior** (se o banco de dados mudou de formato desde então, ele pergunta se os dados também devem ser recolocados) e **Retirar do servidor**, que o para e deixa lá seus dados, chaves e backups. Um servidor comporta um app. Remover um servidor aqui, ou esquecer o app, deixa em execução o que roda lá.

**Executar.** **Executar** diz, para cada lugar para onde o app foi lançado, se ele está no ar, mostra o log (em um servidor também os do Caddy e dos backups), reinicia o app e mantém backups: um por dia, **Fazer backup agora**, recolocar um e **Baixar**.

Um banco de dados SQLite que o app nomeia é copiado enquanto roda; caso contrário, o app é parado enquanto a pasta é copiada, e a lista diz isso. Uma vez por semana o Hydor confere se ele está no ar e se tem um backup recente, e avisa você só quando algo precisa de você.

**Chaves.** Um app nomeia as chaves de que precisa, e o Hydor pede por elas em um único cartão, com como obter cada uma ([Várias chaves em um cartão](/guide/connections#several-keys-on-one-card-with-how-to-get-them)).

- As chaves de um web app são **próprias**: outro app tem as suas, e os agentes não podem usá-las.
- O cartão aparece quando o agente chega a uma etapa que precisa de uma e antes de um lançamento que ainda não tem uma (**Continuar para o lançamento** segue então para a pergunta do próprio lançamento).
- Quando outro app ou o seu cofre tem um valor com esse nome, o cartão o oferece (**Usar a salva para** …) e guarda uma cópia; ele nunca pega uma sozinho e não oferece nenhuma onde uma chave de teste e uma real podem diferir (pagamentos entre elas). Dentro do Hydor, os pagamentos aceitam apenas uma chave de teste.
- A **Prévia** recebe as mesmas chaves da versão lançada e reinicia para pegar uma nova.
- As chaves marcadas como geradas (um segredo de assinatura) o Hydor gera, uma para a versão lançada e outra para a Prévia: nunca são mostradas nem pedidas. Cada lugar em um servidor próprio tem valores próprios, e o servidor gera as suas próprias chaves geradas.
- A aba **Chaves** lista cada chave com quem a fornece e o que está definido, **Como obter**, **Adicionar**, **Substituir** e **Remover**. **Esquecer este app** remove as chaves dele, depois de nomeá-las.

**Serviços externos.** Quando um app precisa de um serviço externo (um banco de dados, e-mail, busca na web, arquivos, um modelo, pagamentos, login com outra conta, mensagens de texto, visitas e erros, um domínio, verificações contra robôs, mapas), o agente os oferece a partir do catálogo do Hydor em um cartão, ou você escolhe um na **Visão geral** do app, em **Serviços**.

- O cartão mostra no máximo três lado a lado, o primeiro marcado como **Recomendado**: a frase única pela qual cada um é escolhido, o que um app pequeno paga (**Livre**, depois o primeiro nível pago, com o dia em que esses preços foram lidos; depois de noventa dias aparece **Conferir o preço atual** no lugar) e o seu porém.
- **Por que não** lista o que o catálogo deixa de fora e por quê; um serviço que não pode ser obtido por enquanto também está ali, com **Ver o motivo** levando à página que explica.
- Quando as páginas do próprio provedor não confirmaram uma etapa para obter uma chave, o cartão diz isso e aponta para a página em vez de explicar.
- Onde só um serviço é oferecido, não há cartão: o agente diz qual usa e segue em frente. Onde um app pode dispensar o serviço (SQLite no seu disco, seu próprio log), isso é dito primeiro.
- Depois de uma escolha, o agente escreve as linhas para o hydor.json e o que as usa, e o cartão de chaves pede as chaves desse serviço. **Alterar** escolhe outro.

## Um web app construído do zero

Todo web app é escrito por um agente do zero, na stack que lhe convier. Ele roda no Hydor porque tem um arquivo na raiz, **hydor.json**, que diz:

- como construí-lo (se precisar de build) e o único comando que o inicia;
- as variáveis de ambiente de onde ele lê a porta, a pasta de dados, o endereço e o segredo, e o endereço em que escuta;
- um endereço que responde quando ele está pronto, quem faz o login das pessoas e as chaves de que precisa;
- quais dos seus serviços ele chama (modelos, vetores de busca, e-mail) e onde fica o arquivo do seu banco de dados;
- se quiser, como testá-lo depois de um lançamento e como criar uma pessoa de teste para as verificações.

O agente que o constrói escreve o arquivo. Para adicionar um app que você já tem, escolha **Novo app** → **Adicionar um web app de uma pasta** e selecione a pasta dele; se o arquivo ainda não puder ser usado, o Hydor diz o que está errado, uma frase para cada problema.

**Sua página** (com **Detalhes técnicos** ativado):

- **Visão geral** diz em que ponto das etapas ele está e como o Hydor o executa.
- **Prévia** é a versão em alteração, como celular ou computador. Tem **Ponto** (toque em uma parte e uma referência curta vai para a caixa de mensagem) e **Marcar**.
  - Com **Marcar** você escolhe partes, desenha e escreve anotações, depois envia ao agente uma imagem com as suas marcas e o seletor, as palavras, o HTML de cada parte e o arquivo e a linha de onde vem; veja [Marcar uma página](/guide/web#mark-up-a-page).
- **Dados** aparece quando ele nomeia um banco de dados SQLite.
- Depois **Verificações**, **Chaves**, **Lançamento** e **Executar**, quando ele já foi lançado.

**Quem faz o login.** Ou o Hydor faz, e você o usa sem uma segunda conta (o Hydor diz ao app quem está ali em cada requisição, assinada para que o app possa conferir), ou o app tem contas próprias. Hoje só você está conectado a um app dentro do Hydor.

Por um túnel que dá ao Hydor um único endereço, um app é mostrado no endereço do próprio Hydor sob um caminho só dele, também na sua **Prévia**, separado do Hydor; o Hydor guarda para ele os seus cookies e o que ele armazena no navegador.

Ali, um endereço que o app escreve começando com `/` sai do seu caminho, por isso os apps usam endereços relativos, e a verificação **It works under any path** lista os que não usam. `APPS_DOMAIN` dá a cada app um endereço próprio.

**As duas versões.** A que está em alteração e a lançada têm cada uma uma pasta de dados própria. A que está em alteração executa o comando de desenvolvimento quando o arquivo indica um, senão o comando de produção (depois de **Construir**, quando há algo para construir).

O app roda neste computador em um sandbox: só a sua pasta de dados é mantida e gravada, nada do Hydor está no seu ambiente, e ele deve escutar apenas onde lhe for dito (este computador dentro do Hydor, todos os endereços em um servidor).

**Onde um build roda.** **Construir**, e o build de um lançamento, rodam em um sandbox: leem e gravam só a pasta do app e um diretório pessoal próprio para o build, sem nada do Hydor no ambiente, e alcançam apenas o registro de pacotes de que a pasta precisa (npm, PyPI, Go, crates.io ou RubyGems).

- Um build que baixa de qualquer outro lugar falha, e a página do app diz então aonde ele tentou ir e o que você pode fazer a respeito.
- A linha sob **Construir** diz como ele roda neste computador: onde o sandbox não consegue limitar a rede, um build pode usá-la; onde não há sandbox algum, ele roda com o seu próprio acesso, e a linha diz isso antes de você construir.
- No sandbox, o histórico git do app pode ser lido e não alterado.

### O que a verificação examina

**Verificações** → **Executar as verificações** copia o app, o constrói, inicia a cópia com chaves inventadas e um substituto dos serviços do Hydor, e testa cada coisa que o arquivo diz:

- ele responde quando está pronto e escuta apenas onde lhe é dito;
- ele deixa entrar só as pessoas que o Hydor indica (quando o Hydor faz o login delas) e mantém as chaves fora do navegador;
- ele pede modelos, vetores e e-mail do jeito que o Hydor os fornece;
- ele passa no seu próprio teste rápido e para quando solicitado;
- ele mantém os seus dados após uma reinicialização e grava só na sua pasta de dados.

Depois examina as páginas dessa cópia em um navegador, enviando também os seus formulários, já que nada ali é real:

- no celular (páginas largas, texto pequeno, botões pequenos, coisas cobertas);
- leitura (contraste, títulos, cabeçalhos, rótulos, o teclado) e peso;
- segurança (chaves em uma página, formulários nos quais outro site pode postar, o cookie de login, cabeçalhos);
- coisas quebradas (páginas, links, imagens, erros).

As linhas vêm primeiro as reprovadas, com as que interrompem um lançamento marcadas; as demais são agrupadas, e **Corrigir** pede ao agente.

As páginas com login são examinadas quando o Hydor faz o login das pessoas ou quando o arquivo diz como criar uma pessoa de teste; caso contrário, a aba diz que elas não foram examinadas. No final está o que nenhum script pode julgar, para você olhar.

A verificação do que o arquivo diz também roda sem o Hydor, na pasta do app, com o único script que vem com a habilidade que os agentes usam para construir web apps (`node hydor-check.mjs`).

**Chaves e serviços.** A aba **Chaves** lista as chaves que o arquivo nomeia, cada uma com quem a fornece, por que ela é necessária e como obtê-la, pedidas no [cartão de chaves](/guide/connections#several-keys-on-one-card-with-how-to-get-them). Seus modelos, vetores de busca e e-mail só são usados depois que você os permite na **Visão geral**, dentro dos seus limites.

## Compartilhar um app como arquivo

Um app pode viajar em um único arquivo, para guardar ou para instalar em outro Hydor.

- **Para baixar um**: abra o app e vá em **Mais** (⋯) → **Baixar como arquivo**, ou use **Mais** (⋯) no cartão dele na página Apps. Apps prontos são baixados da mesma forma.
  - O arquivo (`.hydor-app`) contém tudo o que o app faz e de que precisa, seus próprios arquivos (imagens, vídeos, dados) e os apps que as etapas dele chamam. Quando o app guarda dados, **Incluir os registros que ele guarda** coloca esses dados no arquivo também.
  - A pasta dele, as chaves, a página pública e os projetos de onde as perguntas dele começam ficam aqui: as chaves de que ele precisa viajam apenas pelos nomes e são pedidas no lugar onde ele for instalado.
- **Para instalar um**: pressione **Novo app** na página Apps, depois **Instalar a partir de um arquivo**, e escolha um arquivo `.hydor-app`, `.zip` ou `.json` (até 160 MB); ou solte o arquivo na página Apps.

Antes de qualquer coisa ser criada, um cartão mostra o que o app é, em palavras simples:

- o nome e o que ele faz, **O que ele pergunta a você** (as perguntas opcionais são marcadas), **O que você recebe**, **Como funciona**, **Os agentes podem usá-lo**, com um botão para impedir que os agentes o executem, e **Uma chave de que ele precisa** (ou **Chaves de que ele precisa**), para informar agora ou na primeira execução;
- **O que ele usa aqui** (recolhido, e aberto automaticamente quando algo precisa de atenção):
  - quem faz o trabalho, as etapas, os arquivos próprios, os scripts da tela dele e as bibliotecas que eles carregam, as telas;
  - as ferramentas que ele pode usar, os modelos que ele usa, os apps que vêm com ele, o que ele instala e os comandos que ele usa;
  - o que ele guarda, se ele tem memória e os limites dele.

Cada modelo aparece como está configurado aqui, aqui com outro nome, via OpenRouter (adicionado aos seus modelos na primeira execução, com a chave pedida junto com as chaves do app) ou não configurado aqui: nesses casos, escolha um dos seus modelos para substituí-lo ou deixe com o padrão do agente. Pressione **Instalar**.

Algumas coisas mudam na entrada, e o cartão diz quais:

- uma pasta em que ele trabalhava em outro lugar fica de fora (cada execução recebe uma própria);
- um modo que permite todas as etapas sem perguntar passa a ser **Automático**;
- um agente que este computador não tem é descartado;
- um app que vem com ele e é igual a um que você já tem é reaproveitado; caso contrário, é instalado ao lado do seu;
- a página pública começa fechada, e ele não tem chaves de API.

O arquivo de um app pronto diz de qual app se trata: onde você desinstalou esse app, instalar o arquivo o traz de volta (**Instalado de novo**); onde você o tem, o arquivo é instalado como uma cópia sua, para mudar como quiser.

Ao baixar o código de um aplicativo web no macOS e no Linux, os nomes de arquivos com espaços ou quebras de linha são preservados. Ao vincular seus fluxos, a pasta de um aplicativo de agente não pode ser movida para dentro dela mesma, mesmo quando caminhos diferentes apontam para a mesma pasta.

As alterações no **hydor.json** de um app web entram em vigor quando você abre a página ou consulta o estado novamente, mesmo que a data do arquivo não mude. Ao corrigir um arquivo inválido, o erro desaparece na próxima leitura.

## Peça a um agente

- Qual backend pode executar etapas de código e qual é o limite de memória do Python?

Os agentes do Hydor podem criar e executar apps para você pela API dele, com o seu OK em um cartão. Por exemplo:

- “Encontre o app que mostra no mapa o roteiro de uma viagem de três dias. Planeje meu fim de semana em Lisboa e agrupe as paradas próximas para reduzir o tempo de deslocamento.”
- "Use o Podcast Studio para criar um roteiro com a minha pasta podcast/ e me mostre quais arquivos foram ignorados. Estime o texto legível antes de executar."
- "Faça um app chamado Relatório semanal que pergunte um projeto e um período, e responda com um resumo e uma tabela do que mudou."
- "Faça um app que me diga os melhores dias de praia desta semana perto de uma cidade que eu indicar." (o Criador de apps mostra primeiro um esboço e cria o app quando você mandar)
- "Faça um app web para a minha oficina de bicicletas onde os clientes agendem consertos e paguem um sinal." (se você não disser de que tipo, o agente pode mostrar os tipos em um cartão e, depois, um esboço antes de criar qualquer coisa)
- "Verifique o meu app de reservas e corrija o que as verificações encontrarem nas páginas dele."
- "Ative os Detalhes técnicos neste navegador."
- "Adicione o meu servidor em deploy@203.0.113.7 e lance lá o app da minha oficina de bicicletas como https://bikes.example.com." (ele pergunta em um cartão antes de cada etapa que muda algo, e você mesmo compara a impressão digital)
- "O app da minha oficina de bicicletas no servidor está no ar? Mostre os últimos erros dele."
- "Transforme esta sessão em um app que eu possa executar de novo."
- "Deixe o assistente do meu app de atendimento usar os meus modelos, até dois dólares por dia." (o cartão na página dele pergunta antes)
- "Deixe o app da minha oficina de bicicletas enviar e-mails pela minha conta, até 50 por dia." (ele pergunta em um cartão antes)
- "Mostre a resposta do meu app Verificação de preços como um cartão de comparação em vez de uma tabela."
- "Fixe o Planejador de viagens e o meu Relatório semanal no topo da página Apps, o relatório primeiro."
- "Quais apps eu usei recentemente, e como foram as últimas execuções deles?"
- "Execute o meu Verificação de preços de novo com as mesmas respostas da última vez."
- "Planeje uma viagem de 4 dias a Lisboa em maio para nós dois." (o Planejador de viagens é executado aqui e pergunta o que precisa)
- "Troque os dias 2 e 3, e deixe o último dia mais leve." (depois que um app foi executado aqui: a mudança vai para o cartão dele, que é atualizado)
- "Como vai ser o tempo em Zermatt esta semana? E o que posso cozinhar com ovos, espinafre e batatas?" (o Previsão do tempo e o Cozinhe com o que você tem são executados aqui, cada um mostrando a resposta na sua tela)
- "Me faça um quiz sobre o Império Romano, dez perguntas difíceis."
- "Encontre parques para cães e cafés perto da Alexanderplatz, em Berlim." (o app Explorar um lugar é executado aqui, perguntando antes, a menos que esteja na sua lista)
- "Execute o meu Planejador de viagens sem me perguntar a cada vez." (o agente o coloca em **Executar sem perguntar**, como faz **Sempre executar** no cartão dele)
- "Execute o app Planejador de viagens para Lisboa, quatro dias a partir de 20 de novembro, e me mostre o resultado quando terminar."
- "Execute o meu app Pesquisa de empresas para cada uma destas 20 empresas e me dê a tabela."
- "Execute o meu Planejador de viagens toda sexta-feira às 18:00 para Lisboa, três dias."
- "Abra uma página pública para o meu app Carta de apresentação, com no máximo US$ 1 por dia."
- "Pare todas as execuções do meu app Verificação de preços e revogue as chaves de API dele."
- "Desinstale o app Resumo semanal de notícias e impeça que os agentes executem o meu Verificação de preços nas sessões."
- "Faça um app com etapas que leia cada link que eu enviar, resuma com um modelo rápido e guarde em uma lista de leitura."
- "Faça um app que peça um dos meus projetos, encontre o que os documentos dele dizem sobre um assunto e escreva um resumo de duas páginas."
- "Faça um app que precise do plugin de áudio e vídeo e me diga quanto tempo dura uma gravação."
- "Faça o meu app Quiz pensar com Rápido."
- "Execute os apps prontos com Custom, mas mantenha o Codex para o Relatório de pesquisa aprofundada."
- "Defina Sobre você: moro em Lyon, sou vegetariano e temos Netflix e Canal+." (o agente pede o seu OK antes de mudar Sobre você)
- "Faça o meu app Ideias de receitas perguntar a dieta só uma vez, a partir de Sobre você, e responder no meu idioma."
- "Adicione uma etapa ao meu app Vigia de concorrentes que me avise só quando algo mudar."
- "No meu app Caçador de compras, depois de encontrar os produtos, pergunte quais devo comparar, como opções que eu possa marcar, e compare só esses."
- "Instale o app que está em reading-list.hydor-app, na minha pasta Downloads."
- "Faça um app que resuma o tempo de uma cidade usando o OpenWeather. Ele precisa da minha chave de API do OpenWeather."
- "Adicione à tela do meu app Escapada urbana um mapa das paradas e um gráfico do custo de cada dia."
- "Adicione ao meu app Escapada urbana as fotos de ~/Pictures/Lisbon e mostre-as na primeira página."
- "Dê à tela do meu app Relatório semanal um gráfico 3D dos números, como um widget com three.js."
- "Dê ao meu app Lista de leitura uma tela com os links não lidos no topo e um botão que gera o resumo desta semana."
- "Crie uma tela para o meu app Relatório semanal: uma página com o resumo e os números no topo, e uma página que mostre cada mudança como um cartão que eu possa marcar."
- "Na tela do meu app Verificação de preços, adicione em cada loja um botão que o execute de novo só para aquela loja."
- "Reforce o meu app Resumo de links e teste primeiro com os exemplos dele."
- "Faça a etapa Buscar o título do meu app Resumo de links passar o trabalho para um agente quando ela falhar."
- "A minha última execução do Alertas de citações voltou quase vazia: o que ela pode não ter tido, e por quê?"
- "Faça o Explorar criar uma nova edição todas as manhãs às 6:30, sempre com a Fórmula 1."
- "Dê ao meu Planejador de viagens um app próprio, com uma lista das minhas viagens."
- "Deixe os agentes das minhas sessões consultarem as descobertas do meu app Mesa de pesquisa, mas sem adicionar nenhuma." (o agente ativa **Nas sessões** no app que só lê, em um cartão)
- "Encontre o que a minha Mesa de pesquisa diz sobre o bonde 28." (um agente em uma sessão chama a busca do próprio app como você)
- "Lance o app da minha oficina de bicicletas dentro do Hydor." (o agente pergunta antes em um cartão, e as etapas aparecem à medida que terminam)
- "O app da minha oficina de bicicletas está no ar, e quando foi o último backup dele?"
- "Restaure o backup desta manhã."
- "Quais chaves o app da minha oficina de bicicletas ainda precisa antes de poder ser lançado? Peça-as para mim."
- "Adicione ao Hydor o app que está na minha pasta de notas, verifique o hydor.json dele e corrija o que falhar."
- "Qual serviço de e-mail o app da minha oficina de bicicletas deve usar? Deixe-me escolher." (o agente coloca a escolha em um cartão e depois pede as chaves dele)

- "Abra meu aplicativo web e sua prévia de desenvolvimento neste Mac."
- "Baixe o código deste aplicativo web e confira se os nomes dos arquivos de origem foram preservados."

As fontes de uma pasta são verificadas em relação ao arquivo aberto e à pasta escolhida antes e depois da leitura. Um caminho alterado é ignorado antes de enviar seu conteúdo ao redator.

O plugin independente Podcast Studio aplica as mesmas verificações às fontes de pastas.
