# Pesquisa: artigos, escrita e laboratório

O Hydor ajuda com o trabalho ao redor da pesquisa: acompanhar a sua área, ler e organizar artigos, verificar um artigo antes de enviá-lo, responder a revisões e apresentar o seu trabalho, além dos experimentos e relatórios do seu laboratório.

A maior parte vem como apps prontos em **Pesquisa**, **Escrita**, **Laboratório** e **Trabalho** na página [Apps](/apps), que os agentes também executam para você quando você pede. As verificações de um artigo ficam no [editor LaTeX](/guide/library), e as suas execuções de treinamento ficam em [Experimentos](/guide/experiments). Vai revisar a submissão de outra pessoa? Use uma [sessão confidencial](/guide/sessions#keep-a-session-confidential).

![Os apps para pesquisa na página Apps](images/researchers.webp)

| Você quer | Vá para |
| --- | --- |
| Acompanhar novos artigos, citações, modelos e prazos | [Acompanhar a sua área](#keep-up-with-your-field) |
| Guardar os artigos que você lê, compará-los, conferir seus números | [Ler e organizar artigos](#read-and-organise-papers) |
| Verificar o seu artigo antes de enviá-lo | [Verificar um artigo antes de submetê-lo](#check-a-paper-before-you-submit) |
| Verificar uma prova ou uma conjectura | [Provas: verificando com Lean](#proofs-checking-them-with-lean) |
| Ensaiar as revisões, respondê-las, apresentar o artigo | [Revisar, responder e apresentar o seu artigo](#review-answer-and-present-your-paper) |
| Rotular dados, testar uma ideia, ajustar um modelo | [Executar o trabalho do seu laboratório](#run-your-labs-work) |
| Escrever o resumo da sua semana | [Relatórios: sua semana e o caderno do laboratório](#reports-your-week-and-your-lab-notebook) |

## Acompanhe a sua área

Seis apps prontos mantêm você em dia com a sua área: eles ficam na página Apps, em **Pesquisa** (abra [Apps](/apps) e escolha o filtro **Pesquisa**).

| App | O que ele traz | Como funciona |
| --- | --- | --- |
| [Radar de artigos](#paper-radar) | Os novos artigos da sua área, ordenados para você | Página própria, pode atualizar todo dia |
| [Alertas de citações](#citation-alerts) | Quem citou os seus artigos | Página própria, pode atualizar todo dia |
| [Monitor de novos modelos](#new-model-watch) | Novos modelos do Hugging Face que superam o seu melhor | Página própria, pode atualizar todo dia |
| [Radar de prazos](#deadline-radar) | Os prazos dos seus locais de publicação em uma única linha do tempo | Página própria, pode atualizar todo dia |
| [Trabalhos relacionados vivos](#living-related-work) | Uma página para cada assunto que cresce conforme surgem novos artigos | Página própria, pode atualizar todo dia |
| [Buscador de lacunas](#gap-finder) | Ideias de projeto, verificadas quanto a trabalhos anteriores | Executa quando você pede, com um formulário; os agentes podem executá-lo para você em qualquer sessão |

### Onde eles leem e as chaves que ajudam

Eles leem serviços abertos, com delicadeza: arXiv, OpenAlex, Semantic Scholar, Hugging Face e as listas de prazos ccfddl e ai-deadlines no GitHub.

- O Hydor mantém as chamadas a cada serviço separadas (os três segundos do arXiv, o segundo do Semantic Scholar) e tenta de novo, algumas vezes, quando um deles está ocupado por um momento.
- O que ainda assim não pôde ser obtido aparece sob a execução como uma linha que você pode abrir (veja [Quando a web deixa um passo de fora](/guide/apps#when-the-web-lets-a-step-down)).

Nenhum precisa de chave, mas duas ajudam:

- **Chave da API do OpenAlex**: gratuita. Sem ela, o OpenAlex é consultado no máximo duas vezes por atualização, a partir de um orçamento pequeno que todos na sua rede compartilham.
- **Chave da API do Semantic Scholar**: gratuita mediante solicitação. Sem ela, o Semantic Scholar costuma estar ocupado, e o OpenAlex responde no lugar, sem as frases que citam você.

Informe-as nas configurações do app, os controles deslizantes no alto da página dele, em **Chaves de que ele precisa**: elas vão para o seu cofre, e só para esses serviços.

### O que “Sobre você” preenche

O que você mantém em [Sobre você](/settings?s=apps&find=About%20you) preenche as perguntas desses apps por você, para que você diga uma vez só:

- **Seus campos**, **Tópicos que você acompanha**, **Conferências e periódicos que você lê**, **Você como autor** e **Em que você pode executar**.
- Em um formulário, aparece como uma linha discreta com **Alterar**, e um app que abre na própria página começa suas configurações a partir dela (veja [O que os apps sabem sobre você](/guide/apps#what-apps-know-about-you)).

O que você define na página própria de um app fica nela. Nos outros apps, o que “Sobre você” não tem onde guardar parte da sua última resposta: o local de publicação de um formulário de revisão, o limite e o tom de uma resposta aos revisores, as colunas de uma matriz de literatura, um repositório ou uma pasta.

Onde as palavras são só para você, o app as escreve no seu idioma:

- A linha sobre cada artigo no **Radar de artigos**, o resumo de cada frase citante nos **Alertas de citações**, os resumos do **Monitor de novos modelos** e as notas sobre cada chamada no **Radar de prazos**.
- As ideias do **Buscador de lacunas**, a revista do [Explorar](/guide/apps#explore) e as entradas do **Caderno de laboratório**.
- Os tipos de citação, os veredictos, os tamanhos, as buscas e os nomes de artigos e locais de publicação ficam como foram escritos, para que nada que os leia quebre.

Tudo o que vai para outras pessoas ou para dentro de um artigo fica no idioma do artigo: revisões, respostas aos revisores, seções de trabalhos relacionados, matrizes de literatura, slides, pôsteres, threads, figuras e o relatório semanal.

### A página própria de um app

Na página própria de um app, **Atualizar** no alto gera uma nova agora, e os controles deslizantes guardam as configurações dele: **Atualizar automaticamente** (desligado até você ativar), o horário e as perguntas.

- Abaixo da página, **Anteriores** lista as anteriores, cada uma abrindo como era.
- Antes da primeira, a página pergunta só o que o app não pode dispensar (seu nome como autor, seus locais de publicação). **Fazer o primeiro** guarda suas respostas como as configurações dele.
- Quando ele atualiza todo dia, Configurações → Tarefas agendadas também o lista (veja [Tarefas agendadas](/guide/tasks)).

### Radar de artigos

O [Radar de artigos](/apps/t/paper-radar) traz toda manhã os novos artigos da sua área, ordenados conforme o que você trabalha, cada um com uma linha sobre o que faz e por que importa para você.

![Página Hoje do Radar de artigos: os artigos do dia sob o projeto ou assunto a que cada um se encaixa, com Salvar, Citar, PDF, Aprofundar e Testar no meu código](images/researchers-radar.webp)

- **O que ele lê**: os novos artigos do arXiv nas categorias que você acompanha (algumas centenas no máximo, enviados nos últimos três dias, mais depois de uma pausa), os dos seus assuntos de qualquer área e os das pessoas que você segue; também os do OpenAlex sobre os seus assuntos (periódicos e anais).
  - Um artigo que uma atualização anterior mostrou nunca volta; um que ele encontrou mas ficou abaixo do corte pode voltar em outro dia.
- **Como ele ordena**: com base nos seus projetos (nomes, descrições e últimas sessões), nos seus assuntos e no seu perfil.
  - Por significado, com o modelo de embeddings do seu computador, quando a [Busca por significado](/settings?s=memory&find=Search%20by%20meaning) está ativada; senão, pelas palavras.
  - Os artigos que você salva puxam a ordenação para perto deles; os que você põe de lado a afastam. Os artigos de pessoas que você segue vêm sempre primeiro.
- **A página**: **Hoje**, os artigos do dia sob o projeto ou assunto a que cada um mais se encaixa (escolha um no alto, ou **Todos**).
  - Cada cartão traz onde e quando saiu, o título (um link para ele), os autores, o que faz em uma frase e por que é para você.
  - Seus botões são **☆ Salvar**, **Citar** (copia o BibTeX), **PDF**, **Aprofundar** (um [relatório de pesquisa profunda](/apps/t/deep-research) sobre ele, de alguns minutos), **Testar no meu código** e **Não é para mim** (ele se recolhe, com **Desfazer**).
  - **Artigos salvos** lista o que você salvou, do mais novo ao mais antigo, com **Copiar tudo como BibTeX** e, para cada um, **Citar**, **Adicionar à lista de leitura**, **Aprofundar**, **Testar no meu código** e **Remover**.
- **Testar no meu código** entrega a um agente a tarefa de testar a ideia do artigo no seu próprio código e medir se ela ajuda.
  - A página inicial abre com o pedido escrito, mas não enviado, na pasta que o Research sprint ou o Sweep planner recebeu por último: você confere a pasta e o agente, lê o pedido e o envia.
  - O agente lê o artigo (e o código dele) e olha o que o seu projeto já tentou.
  - Ele mostra o plano e as horas aproximadas de GPU (ou que executa na CPU) e pergunta qual caminho seguir antes de qualquer execução.
  - Ele compara com o seu código como está no branch de onde parte (e com o melhor do seu projeto até agora).
  - Ele tenta explicar um ganho de outra forma antes de chamá-lo de ganho, e confere se uma mudança sem ganho de fato entrou em vigor.
  - Ele registra o que resultou, inclusive quando não ajudou.
- **Suas configurações**: **Campos a acompanhar**, **Assuntos**, **Pessoas a seguir** e **Quantos artigos**. Se ficarem vazios, ele deduz campos e assuntos a partir do seu perfil e dos seus projetos.
  - **Campos a acompanhar**: categorias do arXiv, por nome ou código (Information Retrieval ou cs.IR, Computation and Language ou cs.CL). Um campo que não é categoria é tratado como assunto. Eles começam a partir de **Seus campos** em “Sobre você”.
  - **Assuntos**: um por linha; a partir de **Tópicos que você acompanha**.
  - **Pessoas a seguir**: uma por linha, como seus artigos imprimem os nomes.
  - **Quantos artigos**: 15, a menos que você mude, entre 5 e 40.

Uma atualização faz ao modelo auxiliar uma ou duas perguntas rápidas (o que cada artigo significa para você) e leva um ou dois minutos.

### Alertas de citações

Os [Alertas de citações](/apps/t/citation-alerts) dizem quem citou os seus artigos desde a última vez que olhou, com a frase que cita você e se ela se baseia no seu trabalho, o compara ou o contesta.

- **A página**: **Nova**, as novas citações por artigo seu. Cada uma mostra:
  - como ela cita você: **builds on**, **compares with**, **disputes** ou **mentions**, escolhido a partir da frase pelo modelo auxiliar (mostre um tipo no alto);
  - a frase com a menção ao seu artigo destacada e uma palavra sobre o que ela diz do seu trabalho;
  - o artigo que cita (um link), os autores, onde e quando, com **Copiar a frase**.
- **Seus artigos** lista os seus artigos com as citações deles e quantas são novas.
- **Como ele as encontra**: ele encontra você no Semantic Scholar (ou no OpenAlex quando aquele está fora do ar).
  - Usa o id de “Sobre você” quando você informou um (um id do OpenAlex ou um ORCID), o que encontra você com exatidão, onde um nome pode encontrar um homônimo.
  - Pega os seus artigos que têm citações (os mais citados e os mais recentes, trinta por atualização) e pergunta quem citou cada um recentemente.
  - As citações que ele já viu são guardadas, então cada atualização mostra só o que é novo; na primeira vez, só as do último mês contam como novas.
  - Um artigo citante sem frase é um que o serviço não leu por inteiro.
- **Quando o Semantic Scholar está ocupado demais** para dar as frases, o OpenAlex diz quem citou você.
  - A página diz claramente, acima da lista, que as frases não puderam ser lidas desta vez e serão tentadas de novo na próxima atualização.
  - Essas citações ficam à espera de leitura: a próxima atualização mostra cada uma de novo com a sua frase assim que o Semantic Scholar responder.
- **Suas configurações**: **Você, como autor** e **Apenas estes artigos**.
  - **Você, como autor**: seu nome como seus artigos o imprimem, ou seu id do Semantic Scholar (dígitos), id do OpenAlex (A e dígitos) ou ORCID. Começa a partir de **Você como autor** em “Sobre você”, e o id dele é usado enquanto o nome ainda for o seu.
  - **Apenas estes artigos**: títulos, DOIs ou ids do arXiv, um por linha; vazio significa todos os seus.

Uma vez por semana basta para a maioria das pessoas: ative **Atualizar automaticamente** ou peça a um agente que o torne semanal.

### Monitor de novos modelos

O [Monitor de novos modelos](/apps/t/new-model-watch) vigia o Hugging Face em busca de novos modelos de um tipo (rerankers, embedders e outros), confere-os com os seus limites e executa a sua própria avaliação em cada um, para que você saiba só daqueles que superam o seu melhor.

- **O que ele observa**: os modelos mais novos do tipo (com as palavras que você der nos nomes), quando já têm a idade que você indicou (7 dias, a menos que você mude) e downloads suficientes até lá; os oito mais baixados por atualização (os demais esperam a próxima).
  - Cópias de um modelo em outro formato (GGUF, ONNX, quantizado) ficam de fora, a menos que as suas palavras as peçam.
  - Ele lê a página e o cartão de cada modelo para saber a licença, o tamanho e o que é, e deixa de fora os que as suas licenças ou o seu tamanho excluem.
- **Sua avaliação**: informe um comando com `{model}` onde vai o nome do modelo (`python eval.py --model {model}`), a pasta dele, a pontuação que ele imprime (`ndcg@10`), se maior ou menor é melhor, e o seu melhor até agora.
  - Cada modelo novo que vale a pena testar é então executado em [Experimentos](/experiments) (grupo “New-model watch”, uma GPU cada, na fila dele), que avisa quando um se sai melhor que o seu melhor; a próxima atualização lê a pontuação de cada execução.
  - Sem um comando, ele apenas lista os novos modelos.
- **A página**: **Modelos**, cada um com a situação em que está, o que o cartão diz, o tamanho, a licença, os downloads e as curtidas, e a pontuação; os que superam o seu melhor vêm primeiro. **Sua avaliação** diz o que é executado, com **Abrir Experimentos**.

A situação de um modelo é uma entre **novo**, **evaluating**, **evaluated**, **beats** o seu melhor, **not run**, **ignorado** ou **too new**.

### Radar de prazos

O [Radar de prazos](/apps/t/deadline-radar) coloca os prazos dos seus locais de publicação em uma única linha do tempo no seu fuso horário, lembra você antes de cada um e traz o link da chamada de trabalhos, do limite de páginas e do modelo.

- **De onde vêm as datas**: duas listas abertas no GitHub, a do ccfddl e a do ai-deadlines, combinadas.
  - Um local que nenhuma das listas tem é procurado na web: ele busca o próximo prazo do local, lê a melhor página e faz o modelo auxiliar anotar a data, o fuso horário e o nome e o ano da conferência.
  - Esse prazo diz que foi tirado do site dela, com um link para a página, para que você possa conferir lá.
  - Só um local que a web também não fornece é listado em **Conferências** como não encontrado.
  - Cada prazo é convertido do fuso horário que a chamada informa (a maioria diz AoE, Anywhere on Earth, que é UTC−12) para o seu, que o app toma do seu navegador.
- **A página**: **Linha do tempo**, cada prazo à frente com:
  - o dia e a hora onde você está, o que vence (como a chamada informa) e onde é a conferência;
  - a página da **Chamada de trabalhos** (a que foi encontrada, mantida de uma atualização para outra, ou então o site da conferência), os links do **Modelo** e o limite de páginas;
  - quanto tempo falta (no momento em que você olha).
  - O próximo prazo de resumo ou de artigo de cada local se destaca.
  - Mostre um local no alto; **Copiar os prazos** os copia como linhas; **Mostrar os passados** abre os dos últimos meses.
  - **Conferências** mostra cada local por inteiro, o ranking, o próximo prazo e o site, e os nomes que nenhuma das listas conhece.
- **Lembretes**: cada atualização envia uma notificação sobre os prazos nos dias que você indicou (14, 3 e 1, a menos que você mude), cada lembrete uma vez, todos em uma só notificação. Ative **Atualizar automaticamente** para que cheguem a tempo.
- **Suas configurações**: **Seus locais de publicação** e **Lembrar-me**.
  - **Seus locais de publicação**: como você os diz, separados por vírgulas (SIGIR, ACL, EMNLP, NeurIPS, The Web Conference, KDD…). Eles começam a partir de **Conferências e periódicos que você lê** em “Sobre você”.
  - **Lembrar-me**: dias antes, separados por vírgulas; vazio significa sem lembretes.
  - Para achar o limite de páginas e o modelo de cada chamada, ele busca a chamada uma vez por conferência e a lê (o modelo auxiliar os anota).

### Trabalhos relacionados vivos

Os [Trabalhos relacionados vivos](/apps/t/living-related-work) mantêm uma página para cada um dos seus assuntos que cresce conforme surgem novos artigos: cada artigo resumido, com sua relação explicada, agrupado em temas, com os novos marcados.

- **Como cresce**: na primeira vez, ele pega os melhores artigos do arXiv sobre cada assunto e os mais recentes do último ano, e os mais citados do OpenAlex; depois disso, o que saiu desde então.
  - Os artigos que citam os seus artigos de partida entram para todos os assuntos.
  - O modelo auxiliar mantém os que uma seção de trabalhos relacionados deveria citar, resume cada um em uma frase, diz como ele se relaciona (com o assunto e com os seus artigos de partida) e o põe em um tema.
- **A página**: **Trabalhos relacionados**, cada assunto com seus artigos tema por tema, do mais novo ao mais antigo, e os que a última atualização acrescentou marcados como **Nova** (escolha um assunto no alto).
  - Cada artigo tem sua chave de citação, **BibTeX** (copia a entrada dele), **Testar no meu código** (como no Radar de artigos) e **Sem relação** (ele sai do assunto para sempre).
  - **Exportar BibTeX** reúne todas as entradas do assunto para copiar. **Novo desta vez** lista o que a última atualização acrescentou.
- **Redigir os trabalhos relacionados** faz o modelo auxiliar escrever a seção do assunto em LaTeX, um parágrafo por tema.
  - Ele usa até cerca de 60.000 caracteres dos seus artigos (os mais novos; ele diz quantos deixou de fora), com chaves `\cite` dos seus artigos (uma chave que não é de nenhum deles é retirada, e a página avisa).
  - Ele aparece com **Copiar o LaTeX** e **Copiar o .bib** quando termina (alguns minutos; continua se você sair).
- **Suas configurações**: **Assuntos** (um por linha), **Artigos de partida** (títulos, ids do arXiv ou DOIs, um por linha) e **Máximo de artigos por tópico** (80, a menos que você mude).

### Buscador de lacunas

O [Buscador de lacunas](/apps/t/gap-finder) cruza os seus artigos com os deste mês em uma área para gerar ideias de projeto, verifica cada uma quanto a trabalhos anteriores e a dimensiona para a capacidade de computação que você tem. Ele executa a partir do formulário, ou um agente o executa para você em uma sessão.

![Formulário do Buscador de lacunas: seus artigos, a área, a capacidade de computação que você tem e quantas ideias](images/researchers-gap.webp)

- **O que você informa**:
  - **Seus artigos**: seu nome como autor, o que traz os seus artigos mais recentes e mais citados, ou os títulos ou ids do arXiv deles, um por linha. Seu nome começa a partir de **Você como autor** em “Sobre você”, e o ORCID ou id do OpenAlex guardado com ele encontra você com exatidão enquanto o nome for esse.
  - **A área**: em palavras, ou uma categoria do arXiv (conversational search, cs.IR); várias separadas por vírgulas são buscadas juntas. Começa a partir de **Seus campos**.
  - **A capacidade de computação que você tem**: uma GPU de 24 GB, a menos que você diga outra coisa; começa a partir de **Em que você pode executar**.
  - **Quantas ideias**: 5.
- **O que ele faz**: ele lê os seus artigos e os do último mês na área, ordena os do mês em relação aos seus e faz o modelo auxiliar propor ideias que cruzam uns com os outros.
  - Cada ideia, três por vez, é então verificada quanto a trabalhos anteriores: várias buscas que a encontrariam sob outros nomes são feitas no arXiv, no OpenAlex e no Semantic Scholar, e acrescentam-se os trabalhos que citam os artigos mais próximos ou que se relacionam com eles.
  - O modelo auxiliar (o mais forte dele) compara os mais próximos com a ideia: **novo**, **parcialmente concluído** ou **já feito**, com o artigo mais próximo. Uma ideia que a verificação não pôde julgar diz **não verificado**, nunca novo.
  - Depois vêm o primeiro experimento a executar, o que ele exige da sua capacidade de computação e se ela **cabe**, está **apertada** ou é **grande demais**.
- **A visualização**: **Ideias de pesquisa**, as novas primeiro (mostre um veredicto no alto), cada uma com o que cruza, o porquê do veredicto, o trabalho mais próximo (um link), o primeiro experimento e o custo dele.
  - **Planejar** abre o app Research sprint com a ideia como pergunta; **Aprofundar** é um relatório de pesquisa profunda sobre o trabalho próximo a ela; **Copiar** a copia.
  - **O que ele cruzou** lista os seus artigos e os do mês que ele usou.
- **A mesma verificação em qualquer sessão**: os agentes a usam em qualquer ideia ou resultado antes de persegui-los ou de chamá-los de novos.
  - Leva até dois minutos e aparece como um cartão, **Isso é novo?**, dizendo **Parece novo**, **Conhecido em parte**, **Já conhecido** ou **Não avaliado**, com os artigos mais próximos (cada um um link para a sua fonte) e o que é igual e o que difere.
  - O cartão recolhido mostra a ideia avaliada junto ao veredito. Abra-o para ver a ideia completa, o resumo e os artigos.
  - Não encontrar nada não é prova de que seja novo.
  - As buscas vão para esses três serviços, então as sessões confidenciais não a têm.

## Ler e organizar artigos

Três apps prontos, em **Pesquisa**, na [página de Apps](/apps), ajudam com os artigos que você lê:

- A **Lista de leitura** guarda os artigos.
- A **Matriz de literatura** compara vários em uma planilha.
- **Reproduzir um artigo** verifica se os números de um artigo se sustentam, executando o código dele.

Abra-os por lá, ou peça o que eles fazem em qualquer sessão ("Adicione 1706.03762 à minha lista de leitura"), e o agente os executa para você ([Peça a um agente para executar um app](/guide/apps#have-an-agent-run-an-app-for-you)).

Eles encontram um artigo seja qual for a forma como você o informa: um DOI, um id do arXiv, um link (do arXiv, de um DOI, do ACL Anthology, do OpenReview, da página de uma editora ou de um PDF), o título ou um PDF neste computador. Eles leem artigos apenas a partir de cópias abertas (arXiv, as cópias abertas que o OpenAlex conhece, a própria página do artigo), nunca além de um acesso pago: um artigo sem cópia aberta é lido a partir do resumo, e o app avisa isso.

### Lista de leitura

[A Lista de leitura](/apps/t/reading-list) abre nos seus artigos, e não em um formulário: é um lugar para trabalhar.

![A Lista de leitura: quantos artigos há para ler, em leitura e concluídos, a caixa de busca e os artigos com o status de cada um](images/researchers-reading-list.webp)

- **Adicionar um artigo**: **+ Adicionar**, depois **O artigo** (um DOI, um id do arXiv, um link ou o título) e, se quiser, o **Projeto**, as **Tags** (separadas por vírgulas) e o **Status**. **Adicionar** busca o artigo e o guarda com autores, ano, veículo de publicação, resumo, links para ele e para um PDF aberto, e a entrada BibTeX.
  - Na página de um artigo no seu próprio navegador, o chip **Artigo** também o adiciona, com o PDF (veja [Modo artigo](/guide/web#paper-mode)).
  - Um artigo que você já tem não é adicionado de novo (mesmo DOI, id do arXiv ou título): o que faltava nele é preenchido, e suas notas, tags e status permanecem como estavam.
  - Um artigo que nada encontra é guardado com o título que você informou e uma entrada feita a partir dele: confira esse.
- **Encontrar seus artigos**: o topo mostra quantos você tem para ler, está lendo e já leu (clique em um para mostrar só esses) e em quantos projetos.
  - **Buscar nos seus artigos** os encontra por qualquer uma das palavras, e **Todos**, **A ler**, **Lendo agora** e **Leitura concluída** mostram um único status.
  - Cada artigo mostra seus autores, veículo e ano, seu projeto e suas tags (clique em uma para mostrar só os artigos dela; o **✕** dela mostra todos de novo), e **A ler**, **Lendo agora** e **Leitura concluída**, para mudar em que ponto ele está: **Leitura concluída** anota o dia.
- **A página do artigo**: clique no título.
  - Ela tem **Sua página** e **O PDF** (ou **Abrir o PDF**, para um que está neste computador), em que ponto ele está, o resumo, o projeto e as tags (cada um com **Salvar**), suas **Notas** (**Salvar as notas**), o BibTeX (**Copiar o BibTeX**) e **Remover da lista**.
  - **Reproduzir** abre [Reproduzir um artigo](#reproduce-a-paper) com o artigo já preenchido.
- **Por projeto**: cada projeto com quantos artigos ele tem e quantos você já leu; clique em um para mostrar os artigos dele. Dê o nome de um dos seus [projetos](/guide/projects) e os artigos passam a fazer parte desse projeto (eles o acompanham quando você o renomeia), ou use o nome que quiser.
- **Mais** tem três opções:
  - **Importar um .bib**: cole o conteúdo ou informe o caminho de um arquivo .bib neste computador, com um projeto e tags para os artigos que ele adiciona. Os que você já tem são completados, e o que é seu é mantido.
  - **Exportar um .bib**: **Os exibidos**, como a sua busca e os seus filtros os mostram, ou **Todos**; um arquivo para baixar, ou **Copiar**.
  - **Sincronizar com o Zotero** (abaixo).
- **Criar uma matriz de literatura**: marque artigos (a caixa à esquerda deles) e uma barra mostra quantos você escolheu, com **Criar uma matriz de literatura**, que inicia a [Matriz de literatura](#literature-matrix) com eles, e **Limpar**.

Quando um agente adiciona um artigo para você, o cartão dele mostra **O artigo**: o artigo como a lista o tem agora, se era novo, **Abrir sua lista de leitura** e o BibTeX para copiar.

### Manter tudo em sincronia com o Zotero

**Mais** → **Sincronizar com o Zotero** → **Sincronizar agora** mantém a lista e a sua biblioteca do Zotero em sincronia.

1. Na primeira vez, a página pede a sua **Chave da API do Zotero**: **Obter uma** abre a página de chaves do Zotero, onde você cria uma que possa ler a sua biblioteca (e escrever nela, para que os artigos também vão para lá).
   - Cole-a e pressione **Salvar**: ela vai para o seu cofre, só para o Zotero ([Guardar chaves no cofre](/guide/connections#keep-keys-in-the-vault)).
   - O **ID de usuário do Zotero** pode ficar vazio: ele é encontrado a partir da chave (para a biblioteca de um grupo, informe `groups/` e o número do grupo).
   - Depois pressione **Sincronizar agora** de novo.
2. O que está no Zotero entra: os artigos novos são adicionados, e os que você já tem são completados, combinados por DOI, id do arXiv ou título. Os detalhes do Zotero prevalecem onde forem diferentes, e o seu status, as suas notas e o seu projeto continuam seus.
3. Os artigos que só existem aqui vão para o Zotero, como itens novos.

Cada sincronização depois da primeira move apenas o que mudou desde a anterior. Um artigo que você exclui no Zotero continua aqui, sem vínculo, e nunca é enviado de volta. Uma linha no topo dos seus artigos diz quando houve a última sincronização e o que ela fez ("12 novos do Zotero, 3 enviados a ele"), com **Sincronizar de novo**.

### Matriz de literatura

[A Matriz de literatura](/apps/t/literature-matrix) lê vários artigos lado a lado e preenche uma planilha: uma linha para cada artigo, uma coluna para cada coisa que você compara e, em cada célula, o que o artigo diz, com o lugar onde ele diz (a página ou a seção).

- **Os artigos**: um por linha (no máximo trinta), cada um com um DOI, um id do arXiv, um link, um título ou um PDF neste computador.
  - Ou da sua lista de leitura: uma linha como "minha lista de leitura, tag: dense" (ou um projeto, ou um status: "minha lista de leitura, a ler").
  - **Criar uma matriz de literatura** na Lista de leitura preenche o campo com os artigos que você escolheu.
- **As colunas**: uma por linha; **Tarefa**, **Dados**, **Método**, **Métricas**, **Resultados** e **Limites** até você mudá-las, e depois as que você usou por último.
- **Projeto**: o projeto seu em que a planilha é guardada. Uma linha "minha lista de leitura" sem nada depois passa então a pegar os artigos desse projeto.

Ela lê três artigos por vez (o artigo inteiro a partir de uma cópia aberta, ou o resumo quando não há cópia), faz um modelo rápido preencher cada linha, escreve o que os artigos dizem em conjunto e guarda a matriz como uma [planilha](/guide/library#spreadsheets) nos arquivos do projeto, com uma segunda aba que lista os artigos.

A tela dela tem três páginas:

- **A matriz**: quantos artigos ela leu, **Abrir a planilha**, **Copiar como tabela**, a matriz em si e os artigos que ela não conseguiu ler, com o motivo.
  - **Outra coluna**: dê o nome de uma, e **Fazer de novo com ele** a executa de novo também com essa coluna.
- **Artigos**: cada um com o que faz em uma frase e a partir de que foi lido.
- **Entre os artigos**: onde concordam e discordam e o que ainda está em aberto, com **Copiar**.

### Artigos que sustentam uma afirmação

Ao escrever no [editor de LaTeX](/guide/library#latex-documents), escolha uma frase que precisa de citação e selecione **Inserir → Encontrar uma citação para isso**. O modelo auxiliar transforma a afirmação em buscas no OpenAlex e no arXiv e lê os resumos do que encontra.

- A caixa de diálogo lista os artigos que sustentam a afirmação, forte ou parcialmente, cada um com o motivo em uma linha, os autores, o ano e o veículo, e o resumo.
- **Citar** adiciona o BibTeX do artigo à sua bibliografia (a entrada do doi.org ou do próprio arXiv, sob uma chave que ainda não existe) e coloca o `\cite` depois da afirmação, e um segundo se junta ao primeiro.
- **Adicionar** apenas o adiciona.
- Apenas a afirmação e as palavras ao redor dela são enviadas, nunca o resto do artigo.

O mesmo editor faz mais pelo seu artigo (veja [Documentos LaTeX](/guide/library#latex-documents)):

- Ele revisa o seu artigo (**Ferramentas → Revisar com IA**).
- Ele reescreve as palavras que você escolhe, mantendo todos os comandos, fórmulas, `\cite` e `\ref` (**Editar → Reescrever com IA**).
- Ele escreve uma equação, uma tabela ou um algoritmo que você descreve (Ctrl+K) e lê um a partir de uma imagem.
- Ele explica e corrige os erros do TeX e organiza a bibliografia.

### Reproduzir um artigo

[Reproduzir um artigo](/apps/t/reproduce-paper) executa o código do próprio artigo para ver se os números se sustentam: ele encontra o código, monta o ambiente, obtém os dados e os checkpoints, executa a avaliação, compara os números com a tabela do artigo e diz o que foi preciso.

Os **Limites** começam pelos que você informou por último, e o que você guarda em Sobre você como **Em que você pode executar** também vai para o agente, para que ele escolha execuções que caibam na sua máquina.

- **O artigo** (ou **Ou enviar**).
- **Código**: um link ou uma pasta neste computador; se ficar vazio, ele é procurado.
- **O que reproduzir**: como o artigo o nomeia ("Tabela 2, a linha BM25 + monoT5 no MS MARCO dev").
- **Limites**: o tempo, o disco e as GPUs que ele pode usar ("No máximo 4 horas, 100 GB de disco e 1 GPU" até você mudar).
- **Onde trabalhar**: uma pasta; uma nova a cada execução quando vazio.

Ele lê o artigo e procura nele o código; quando o artigo não cita nenhum, busca no GitHub e na web ao mesmo tempo e escolhe o repositório mais provável.

```mermaid
flowchart TD
  A[Artigo e seu código] --> B[Configuração exata e números a igualar]
  B --> C[Ambiente limpo, dados e checkpoints]
  C --> D[Executar em uma pequena parte]
  D --> E[A execução real]
  E --> F{Precisa de GPU ou de horas?}
  F -- sim --> G[Experimentos executa e espera]
  F -- não --> H[Comparar com a tabela do artigo]
  G --> H
  H --> I[Relatório: REPRODUCTION.md]
```

1. Um modelo rápido define a configuração exata (os dados e a divisão, o modelo e o checkpoint, as configurações) e os números a igualar, como impressos.
2. Depois um agente faz o trabalho como a habilidade **reproduce-paper** manda: um ambiente limpo conforme o repositório indica (venv, conda ou Docker), os dados e os checkpoints, uma execução em uma pequena parte primeiro e, depois, a execução real.
   - Cada mudança que ele faz é anotada, com o motivo, em um relatório, `REPRODUCTION.md`, na pasta de trabalho.
3. Uma execução real que precisa de GPU ou de horas vai para [Experimentos](/guide/experiments), que espera por GPUs livres e guarda o registro e o log da execução. O app espera o fim das execuções sem manter uma sessão ocupada; então um agente lê os números delas e termina o relatório.
4. Por fim, cada número é colocado ao lado do número do artigo: dentro de meio ponto em uma escala de 0 a 100 (0,005 em uma escala de 0 a 1) conta como reproduzido.

A tela dela tem três páginas:

- **Foi reproduzido?**: o veredito, quantos números chegaram perto, as horas que levou e as correções que fez, o repositório, **Abrir a pasta**, as execuções em Experimentos e **Tentar de novo** quando não reproduziu.
  - Depois, os números do artigo ao lado dos nossos, com a diferença, os próximos em verde, e a configuração como o artigo a dá.
- **O que foi preciso**: cada etapa com seus minutos, e cada mudança e correção.
- **Relatório**: com **Copiar o relatório**.

Ele executa código neste computador e pode levar horas: ele respeita os seus limites e, quando um fosse ultrapassado, para e relata o que tem. Código que não consegue obter, ou dados que não são públicos, ele diz com clareza.

### Destacar artigos enquanto você lê

Abra o PDF de um artigo em Arquivos e pressione **Destacar**: selecione um trecho, ou arraste uma caixa ao redor de uma equação ou de uma figura, para destacá-lo em uma de quatro cores e escrever uma nota nele.

- **Perguntar** pergunta a um agente sobre apenas aquela parte ("O que esta equação diz?").
- **Notas** lista tudo o que você marcou, página por página.
- **Manter em um projeto** coloca seus destaques e suas notas no conhecimento de um projeto como um único documento com o nome do artigo, mantido atualizado, para que as sessões do projeto os encontrem.
- **Salvar no PDF** os grava no arquivo, para outros apps.

Veja [Ler e destacar um PDF](/guide/files-git#read-and-highlight-a-pdf).

## Verificar um artigo antes de enviar

Antes de um artigo ser enviado, o editor LaTeX o verifica como a triagem de um evento e seus revisores fariam: as referências, se ele revela a sua identidade, as páginas e as fontes, as partes que o evento pede e os números das tabelas. Abra seu artigo (um documento LaTeX, entre os arquivos do projeto: os detalhes do projeto → **Arquivos**) e escolha **Ferramentas → Verificar antes de enviar**.

![A janela Verificar antes de enviar: o evento escolhido e os resultados em grupos, cada um marcado como Precisa corrigir, Verificar ou Para sua informação](images/researchers-check.webp)

1. Escolha para onde ele vai: **ACL Rolling Review** (um artigo longo ou curto; **EMNLP** e **NAACL** recebem artigos por ele), **SIGIR** (completo ou curto), **CIKM**, **WSDM**, **TheWebConf**, **KDD**, **NeurIPS**, **ICLR**, **ICML**, **AAAI**, **Um periódico da IEEE**, **Um periódico da ACM** ou **Outros**, com um limite de páginas e **Revisado anonimamente** à sua escolha.
   - Uma linha abaixo diz o que o evento pede: o limite de páginas, o que não conta para ele, se a revisão é anônima e as partes obrigatórias.
   - Os eventos mudam suas regras todo ano, então a linha também leva à chamada de artigos.
   - A verificação lembra o evento de cada artigo e, na primeira vez, escolhe aquele para o qual o estilo do próprio artigo aponta.
2. **Verificar** compila o artigo, lê o PDF, busca as referências on-line e mostra o que encontra à medida que avança.
   - Apenas os títulos, os DOIs e os ids do arXiv das referências são enviados, a Crossref, arXiv, OpenAlex, Semantic Scholar e DBLP. O que os serviços responderam fica guardado por alguns dias, e um serviço que não respondeu é citado abaixo dos resultados.
   - OpenAlex e Semantic Scholar atendem programas com mais facilidade com uma chave gratuita sua: adicione-a em [Chaves](/apps/connected?tab=keys) como OPENALEX_API_KEY (para api.openalex.org) ou SEMANTIC_SCHOLAR_API_KEY (para api.semanticscholar.org), e a verificação a usará.

O que ela encontra vem em cinco grupos, cada resultado marcado como **Precisa corrigir**, **Verificar** ou **Para sua informação**:

- **Referências**: chaves citadas que não estão em nenhuma entrada da bibliografia (ou citadas com maiúsculas diferentes das da entrada), entradas nunca citadas, o mesmo artigo sob duas chaves e entradas sem o que o tipo delas exige (o periódico de um artigo de periódico, os anais de um artigo de evento, um ano).
  - Cada entrada citada é buscada pelo DOI, pelo id do arXiv ou, na falta deles, pelo título, e comparada com o que os serviços listam: título, autores, ano e onde foi publicada.
  - Busca-se para um preprint uma versão publicada, que os revisores esperam que você cite.
  - Um artigo que não é encontrado em lugar nenhum é apontado como possivelmente inexistente: verifique você mesmo, pois os serviços também podem deixar passar coisas.
- **Anonimato**, onde a revisão é anônima:
  - seus nomes, quando o modelo está na versão final (os da ACL, da NeurIPS, da ICML, da ICLR e o acmart têm uma versão anônima);
  - notas **\thanks** e uma seção de agradecimentos;
  - links que possam citar você ou seu laboratório (seu próprio repositório, uma página pessoal) e “nosso trabalho anterior” junto a uma citação;
  - os campos Author e Title do próprio PDF.
- **Formatar**: as páginas que contam para o limite (até onde começam as referências, ou as partes que o evento não conta, como as Limitations da ACL), as páginas das referências e o total de páginas onde o evento impõe um teto.
  - Fontes Type 3 e fontes não incorporadas.
  - Alterações nas margens, nas fontes e no espaçamento do modelo e **\vspace**s negativos (como indicações: alguns são permitidos).
  - Referências e citações que aparecem como ??; marcas **TODO**, **XXX** e **\todo**; linhas que avançam muito na margem; e os erros, quando o artigo não compila.
- **Partes obrigatórias**: um resumo e o que o evento pede: a seção Limitations da ACL, o Paper Checklist da NeurIPS (e suas respostas ainda em **\answerTODO**), o Impact Statement da ICML, a declaração de uso de IA da ICLR, a declaração de uso de GenAI da CIKM, os Index Terms da IEEE, os conceitos CCS e as palavras-chave da ACM.
- **Números**: veja [Números que batem com suas execuções](#numbers-that-match-your-runs).

O botão com o arquivo e a linha de um resultado o mostra no código-fonte. Onde uma mudança é segura, **Corrigir** a faz:

- a entrada como os serviços a listam, sob a mesma chave, para que suas citações continuem como estão (**A entrada** a mostra antes);
- a versão publicada de um preprint e o modelo trocado para a versão anônima;
- os agradecimentos comentados, o campo Author do PDF limpo e uma nota **\todo** removida;
- o negrito movido e uma tabela atualizada.

Uma correção é uma alteração no editor como qualquer outra: **Desfazer** a desfaz, e **Salvar** a mantém como uma nova versão. Onde nenhuma mudança é segura, **Pedir ao agente** pede ao agente ao lado do editor, com o resultado no pedido; **Pedir ao agente que corrija** pede todos de uma vez.

**Adicionar como comentários** coloca os resultados em aberto sobre as suas palavras como comentários do documento (veja [Documentos LaTeX](/guide/library#latex-documents)), para que você, as pessoas com quem você compartilha o artigo e os agentes vejam cada um onde está; um agente a quem se pede que responda aos comentários os corrige e os resolve. Verifique de novo, e ela diz quantos foram corrigidos desde a última verificação, quantos restam e quantos são novos; **Adicionar como comentários** então resolve os comentários dos que foram corrigidos.

Os agentes executam a mesma verificação em um artigo que você guardou ou em um projeto LaTeX seu: “verifique meu artigo para a ACL antes de eu enviá-lo”.

### Números que batem com suas execuções

A verificação lê todas as tabelas do artigo, número por número:

- **Negrito no melhor valor.** Em cada coluna, o negrito deve marcar o melhor valor.
  - Qual sentido é melhor vem do cabeçalho da coluna: perda, erro, latência ou perplexidade, menor; acurácia, F1, nDCG ou BLEU, maior; uma seta (↓ ou ↑) diz isso explicitamente.
  - Onde o cabeçalho não diz, considera-se melhor o maior, e o resultado avisa.
  - Negrito no melhor de cada bloco de linhas (entre duas réguas), empates e tabelas com as métricas nas linhas estão corretos. **Mover o negrito** o coloca no melhor valor.
- **Tabelas feitas pelos Experimentos.** Uma tabela que você coloca no artigo a partir de [Experimentos](/experiments) (**Criar uma tabela** e depois **Colocar em um documento LaTeX**) tem uma linha `% hydor:table …` acima dela.
  - A verificação a recalcula a partir das execuções como estão agora e aponta cada número que mudou desde então, além das marcas de significância que apareceram ou sumiram.
  - **Atualizar a tabela** coloca a nova.
- **As outras tabelas.** Seus números são buscados nas execuções concluídas do projeto do artigo (ou da pasta dele), arredondados como a tabela os arredonda e também como porcentagens. Quantos foram encontrados é informado apenas para sua informação, nunca como um problema: um número pode vir de outro artigo ou de uma execução feita em outro lugar.
- **Nas respostas de um agente.** Os números que um agente informa sobre suas execuções são verificados do mesmo jeito que você os lê: cada um que ele leu no registro de uma execução ou de uma pontuação aparece sublinhado e leva a essa execução, e um decimal que nenhum registro tem, ao lado de uma métrica que tem, é marcado com um **?** discreto. O tópico Experimentos explica como.

### O pacote do arXiv

**Exportar → Pacote do arXiv (.zip)**, no alto de um documento LaTeX aberto (no celular, **Mais** (⋯) → **Baixar como**), cria um .zip do artigo salvo para enviar ao arXiv, que publica o código-fonte como você o envia. O que ele fará aparece marcado:

- **Remover os comentários**, com segurança: `\%` permanece, e também o que o TeX toma como está (texto verbatim, listings, **\verb**, os endereços de **\url** e **\href**). Os blocos `\begin{comment}` saem, e com **Remover também os blocos \iffalse … \fi**, esses também.
- **Somente os arquivos que o artigo usa**: as imagens que **\includegraphics** mostra, os arquivos que ele lê, seus próprios estilos e classes.
- **Adicionar o .bbl e deixar o .bib de fora**: a bibliografia como foi compilada aqui, que o arXiv usa. Desmarque para enviar o .bib e deixar o arXiv executar o BibTeX.
- **Colocar os arquivos \input e \include no main.tex** e **Colocar \pdfoutput=1 primeiro** (o jeito antigo do arXiv de pedir pdfLaTeX), quando você os marca.

Nomes com espaços recebem hifens, e o código-fonte os acompanha. **Criar o pacote** compila o pacote como está, no mesmo ambiente isolado de qualquer documento, para ver se ele compila, e o baixa.

A caixa de diálogo diz o que há nele, o que ficou de fora ou foi renomeado, como foi compilado, o tamanho dele em relação ao limite de 50 MB do arXiv e qual processador escolher no arXiv. Ela lembra suas escolhas.

### Pronto para impressão, outro modelo e seu artigo nos apps

**Ferramentas → Seu artigo** tem o resto:

- **Deixar pronto para impressão** pede ao agente ao lado do editor a versão final, escrita a partir das regras do evento: a versão final do modelo, os autores e suas afiliações de volta, os agradecimentos de volta, o bloco de direitos autorais, o que a versão final acrescenta e o limite de páginas dela.
  - Informe os autores, suas afiliações e os agradecimentos se eles não estiverem no código-fonte.
- **Mudar para outro modelo** pede ao agente que mude o artigo para o modelo de outro evento (ou o LNCS da Springer, o da Elsevier, um artigo simples), como versão para revisão ou versão final, mantendo suas palavras, figuras, tabelas e referências.
- **Pacote do arXiv (.zip)**, como acima.
- **Revisar como os revisores fariam**, **Responder às revisões** e **Criar uma apresentação, um pôster e uma thread** abrem esses apps com seu artigo já preenchido (o PDF dele ou, para a apresentação, a pasta com seus arquivos-fonte): veja [Revisar, responder e apresentar seu artigo](#review-answer-and-present-your-paper).

O que ainda não foi salvo é salvo antes, de modo que cada um recebe o artigo como você o vê.

## Demonstrações: verificando com o Lean

[Lean](https://lean-lang.org) é um verificador de demonstrações: um programa que lê uma demonstração escrita na sua própria linguagem e só a aceita se cada passo for consequência do anterior, de modo que uma demonstração aceita por ele está correta. Os agentes escrevem demonstrações em palavras que soam bem e estão erradas; com o Lean, eles podem verificá-las.

![Configurações → Geral → Lean (verificador de demonstrações): o que faz, o tamanho e o botão Configurar](images/researchers-lean.webp)

### Configurar

**Configurar** uma vez, em [Configurações → Geral → Lean (verificador de demonstrações)](/settings?s=general&find=Lean%20%28proof%20checker%29):

| Etapa | Download | No seu computador | Observações |
| --- | --- | --- | --- |
| **Configurar** | cerca de 620 MB | cerca de 3 GB | Se você já tem um Lean próprio, o seu é usado e nunca é alterado. |
| **Adicionar Mathlib** | cerca de 600 MB | cerca de 8 GB depois de descompactado (cerca de 11 GB com o próprio Lean) | É preciso ter 10 GB livres; leva alguns minutos e requer o git. |

A maior parte da matemática real precisa do **Mathlib**, a grande biblioteca do Lean.

- Verificar um arquivo que importa todo o Mathlib leva alguns segundos (cerca de meio minuto na primeira vez depois que o computador é ligado), e um veredito leva cerca de três vezes mais.
  - Enquanto roda, usa de 6 a 8 GB de memória, a maior parte com os próprios arquivos do Mathlib.
  - Um arquivo que importa apenas as partes de que precisa é muito mais leve.
- **Remover**, no menu da linha, tira o que o app adicionou.
- Um projeto Lean seu que usa o Mathlib mantém a própria cópia, como de costume: a que o app adiciona serve para arquivos avulsos e trechos de código.
  - Baixe a cópia de um projeto uma vez, com `lake exe cache get` na pasta dele (cerca de 8 GB a mais por projeto).
  - Até lá, o app não executa nada nele e avisa isso, em vez de baixar sem que você peça ou de compilar o Mathlib a partir do código-fonte por horas.
- Um agente que percebe que o Lean não está instalado pergunta a você em um cartão, com o tamanho, antes de baixar qualquer coisa.
- Um projeto que pede outra versão do Lean baixa essa versão na primeira vez.

### O que os agentes fazem com ele

Os agentes verificam uma demonstração enquanto a escrevem, pesquisam nas bibliotecas do Lean o que já foi demonstrado e dão um veredito.

- **A busca** passa pelo [Loogle](https://loogle.lean-lang.org), para nomes e padrões, e pelo [LeanSearch](https://leansearch.net), para palavras comuns. São dois serviços públicos, então o que os agentes pesquisam sai do seu computador; uma [sessão confidencial](/guide/sessions#keep-a-session-confidential) verifica demonstrações, mas não faz buscas.
- **Cada resultado** tem um link para a página do lema na documentação do Mathlib.
- **Antes de se apoiar em um lema**, um agente pode verificar se o nome dele existe no Lean e no Mathlib do seu computador (isso leva alguns segundos e requer o Mathlib), já que os serviços conhecem um Mathlib recente.
- **Verificar um arquivo Lean executa o código escrito nele**, por isso nunca é feito no modo Planejar.
  - Quando o agente perguntaria a você antes de executar um comando, a verificação roda em um sandbox que a restringe à pasta da sessão, sem rede.
  - Em um computador sem sandbox, você é consultado antes.

### Primeiro se combina o enunciado

O Lean só consegue dizer que uma demonstração corresponde ao enunciado como ele está escrito, e um enunciado escrito em Lean pode diferir do que você queria dizer (um número inteiro onde você queria um real, “menor que” no lugar de “no máximo”, uma hipótese que nunca pode valer).

```mermaid
flowchart TD
  A[Você pede uma demonstração] --> B[O agente escreve o enunciado em Lean]
  B --> C[Ele repete em matemática comum e lista as diferenças]
  C --> D{Sua resposta}
  D -- Não exatamente --> B
  D -- Diz o que eu quero dizer --> E[O agente anota o pin do enunciado]
  E --> F[Ele escreve a demonstração e o Lean a verifica]
  F --> G{Veredito}
  G -- Demonstrado --> H[Pronto: nada deixado de fora]
  G -- Lacunas nomeadas --> F
```

Então, antes de demonstrar, um agente faz quatro coisas:

1. Escreve o enunciado em Lean.
2. Repete para você em matemática comum, só a partir do texto em Lean.
3. Lista em que ele difere do que você pediu.
4. Espera você responder **Diz o que eu quero dizer** ou **Não exatamente**.

Ele não muda um enunciado combinado sem perguntar de novo.

### O veredito e o seu pin

**O veredito** é um destes dois:

- **Demonstrado**: o arquivo é compilado sem erro, nada foi deixado de fora, cada teorema se apoia apenas nas três hipóteses padrão do Lean, e o verificador central do Lean aceita cada passo.
- **Demonstrado, exceto por lacunas nomeadas.** Um **sorry** é a palavra do Lean para “demonstração deixada de fora”: um arquivo com um deles ainda pode compilar, mas nada ali foi demonstrado ainda.

**O que foi demonstrado e o seu pin.** O veredito também mostra o que cada teorema afirma, como o Lean o lê (cada número com o seu tipo, para que um número inteiro não passe por um real), e as definições suas em que o enunciado se apoia.

Junto vem um **pin**: doze letras e dígitos calculados a partir do enunciado.

- O pin continua o mesmo, não importa como a demonstração seja escrita, como o arquivo seja organizado ou como as variáveis se chamem.
- Ele muda quando o enunciado muda (uma hipótese adicionada, um limite afrouxado, uma conclusão enfraquecida) ou quando uma dessas definições passa a dizer outra coisa.
- Depois que você combina um enunciado, o agente anota o pin dele e verifica a demonstração em relação a ele, de modo que um enunciado alterado depois falha, mesmo que o novo esteja demonstrado.
- O veredito continua sem poder dizer se o enunciado é o que você queria dizer: isso é o que você combina.
- Um Lean ou Mathlib mais novo pode ler o mesmo texto de forma um pouco diferente e dar outro pin.

### Como verificação de um objetivo

Toda sessão tem um comando para o mesmo veredito, o **leancheck**. Defina um [objetivo](/guide/goals) cuja verificação por comando seja `leancheck Proofs/Main.lean --theorem main_theorem@3fa2c1d9ab12` (o nome do teorema, depois **@** e o pin do enunciado que você combinou) e o agente continua trabalhando até que esse enunciado esteja demonstrado.

- Só com o nome (`--theorem main_theorem`), o teorema com esse nome é verificado, seja qual for o seu enunciado, e sem `--theorem`, todos os teoremas do arquivo são verificados.
- Com `--allow-sorry`, que deixa passar uma demonstração inacabada, um teorema que ainda tem uma lacuna aparece como **espaçamento**, nunca como **ok**.

O comando termina com um código:

| Código | Significado |
| --- | --- |
| 0 | Verificado |
| 1 | Não verificado |
| 2 | A pergunta está errada: não existe o arquivo ou o teorema, ou um pin foi escrito errado |
| 3 | Um enunciado não é mais o do pin |

### No editor de LaTeX

Três itens em **Ferramentas** pedem um trabalho ao agente ao lado do editor. Os três apenas colocam o pedido na caixa: você o lê e o envia.

- **Ferramentas → Verificar uma demonstração…** pede que ele percorra a demonstração no cursor (ou as linhas selecionadas) e relate lacuna por lacuna, com números de linha: se ela vale como está escrita, vale depois de preenchidas as lacunas, ou falha.
- **Ferramentas → Formalizar em Lean…** pede que ele enuncie esse teorema em Lean e combine o enunciado com você antes de demonstrá-lo.
- **Ferramentas → Explorar uma conjectura…** pede que ele investigue a afirmação ali (veja abaixo).

Verificar uma demonstração em palavras não requer o Lean.

### Explorar uma conjectura

Quando você tem um palpite, um padrão ou uma afirmação em matemática e quer saber se vale o seu tempo, use **Ferramentas → Explorar uma conjectura…** ou peça em qualquer sessão. O agente:

1. Enuncia a afirmação com exatidão.
2. Procura um contraexemplo: os casos extremos e, depois, uma busca por computador em um intervalo declarado, em aritmética exata.
3. Calcula os casos pequenos, pesquisa os números e verifica se isso já foi feito.

Ele termina com uma de três respostas: falsa, com um contraexemplo; conhecida, com a indicação de onde; ou em aberto, até onde ele consegue dizer, com o intervalo em que vale. Casos pequenos nunca demonstram nada, e ele diz isso.

Sequências de números inteiros ele pesquisa na [OEIS](https://oeis.org), a enciclopédia on-line de sequências de números inteiros, com a ferramenta oeis_lookup. O que é pesquisado é enviado a oeis.org (uma sessão confidencial não tem essa ferramenta), e uma correspondência em poucos termos é apenas uma pista. Isso não requer o Lean.

### Um painel de lemas

Para uma cadeia de resultados, como os lemas de uma seção de um artigo, o agente combina antes com você cada enunciado e fixa o pin de cada um, escreve todos em Lean com as demonstrações deixadas de fora e mantém um painel no projeto: cada resultado, o seu pin, no que ele se apoia e em que pé está.

Depois ele os demonstra começando por aqueles que não se apoiam em nenhum outro ou, quando você quer que sejam feitos lado a lado, os distribui como uma [Campanha](/guide/engineering#campaigns-a-big-change-in-many-parts), um resultado por parte. O conjunto só conta como demonstrado quando todos estiverem, sem nenhuma lacuna.

## Revisar, responder e apresentar seu artigo

Quatro apps prontos, em **Escrita** na [página Apps](/apps), ajudam com o seu próprio artigo:

- O **Simulador de revisores** avalia seu rascunho como os revisores de um evento fariam.
- A **Bancada de respostas aos revisores** redige sua resposta às avaliações que você recebeu.
- **Do artigo à palestra, pôster e thread** cria o material para você apresentar.
- O **Médico de figuras** deixa os gráficos do artigo prontos para impressão.

Os três primeiros leem seu artigo a partir de um PDF, de um arquivo .tex ou da pasta de um projeto LaTeX neste computador, de um link ou de um documento LaTeX que você guardou (cole o endereço dele); **Ou enviar** aceita um PDF no lugar.

### Simulador de revisores

[O Simulador de revisores](/apps/t/reviewer-simulator) avalia seu rascunho antes dos revisores de verdade, no formulário e nas notas do próprio evento, e lista o que eles provavelmente vão pedir, o mais perigoso primeiro.

![O formulário do Simulador de revisores: seu artigo, o evento, quantos revisores e em que focar](images/researchers-reviewer.webp)

- **Seu artigo**.
- **O evento**: **ACL Rolling Review**, **SIGIR**, **NeurIPS**, **ICLR**, **ICML**, **KDD**, **CIKM**, **WSDM**, **TheWebConf**, **Um periódico** ou **Outros**, cada um com seu formulário de 2025.
- **Quantos revisores**: de 1 a 5; 3 se você não mudar.
- **Algo em que focar**.

O evento que você escolheu por último aparece de novo na próxima vez. Um artigo que não pode ser lido (sem cópia aberta, um PDF sem texto) interrompe a execução na hora e avisa, dizendo como fornecê-lo de outro jeito: o PDF dele em **Ou enviar**, o caminho do arquivo .tex ou da pasta LaTeX, ou o id do arXiv ou um link.

Ele reúne os revisores, cada um com um ângulo próprio, e cada um preenche o formulário do evento, lado a lado:

1. O especialista no método.
2. O especialista na área.
3. Um empirista cético.
4. Um leitor atento de uma área vizinha.
5. Um revisor de reprodutibilidade.

Depois, um coordenador de área escreve a meta-revisão com o resultado provável, e as fraquezas são ordenadas pela chance de cada uma derrubar o artigo. As avaliações vêm de um modelo: elas encontram pontos fracos antes dos revisores de verdade e não são uma previsão da decisão.

A visualização tem quatro páginas:

- **As revisões**: o evento, o resultado provável, a nota geral média e, depois, cada avaliação com seu revisor e ângulo, notas, resumo, pontos fortes, pontos fracos e perguntas.
- **Meta-revisão**: com **Copiar** e **Copiar todas as avaliações**; depois, **O que pode derrubá-lo, o mais perigoso primeiro**, com cada fraqueza, o motivo, a probabilidade e o que a corrige.
- **Linhas de base e ablações**: o que os revisores vão pedir, por quê e o trabalho que isso dá.
  - **Executar estes…**, abaixo da lista, abre a tela inicial com um pedido para um agente executá-los, para você escolher a pasta do código do seu artigo e o agente, ler o pedido e enviá-lo.
- **Antes de enviar**: uma lista para ir marcando e **Responder a estas avaliações**, que inicia a Bancada de respostas aos revisores com elas, para você ensaiar sua resposta.

### Bancada de respostas aos revisores

[A Bancada de respostas aos revisores](/apps/t/rebuttal-workbench) redige sua resposta às avaliações que você recebeu, ponto a ponto, dentro do limite do evento.

- **As revisões**: cole todas, cada uma sob o seu revisor (“Reviewer 1”, “R2”, o “Reviewer xYz1” do OpenReview…).
- **Seu artigo** (ou **Ou enviar**): opcional, para que as respostas apontem para as seções dele.
- **O limite**: como o evento define, em caracteres ou palavras, por revisor, por ponto ou no total (“2.500 caracteres por revisor” se você não mudar).
- **Tom**: **Cortês e firme**, **Caloroso e agradecido** ou **Breve e direto ao ponto**.
- O limite e o tom começam com os que você deu por último.

Ela trabalha em etapas:

1. Separa as avaliações por revisor, extrai os pontos de cada uma lado a lado e junta o mesmo ponto levantado por vários revisores.
2. Classifica os pontos: mal lidos (seu artigo já responde), precisam de um experimento, precisam de palavras (um esclarecimento, uma justificativa, uma citação) ou leves.
3. Encontra o que seu artigo diz sobre cada um, redige cada resposta dentro da sua parte do limite e monta a resposta completa, contada em relação ao limite.

Uma resposta que precisa de um resultado novo deixa [espaços reservados] para você preencher: ela nunca inventa resultados.

A visualização tem três páginas:

- **Pontos levantados**: a resposta em uma linha; **Todos os pontos**, **Mal lidos**, **Precisam de um experimento**, **Precisam de palavras** e **Leve** mostram um tipo de cada vez. Cada ponto traz quem o levantou, nas palavras da pessoa, a resposta rascunhada, o tamanho dela em relação à sua parte e **Copiar**.
- **A fazer**: os experimentos a executar e as mudanças a fazer no artigo, para ir marcando. **Executar estes…**, abaixo dos experimentos, abre a tela inicial com um pedido para um agente executá-los, que você envia depois de escolher a pasta do código do seu artigo.
- **Resposta completa**: a resposta a cada revisor em relação ao limite e **Copiar a resposta completa**.

### Do artigo à palestra, pôster e thread

[Do artigo à palestra, pôster e thread](/apps/t/paper-to-talk) cria o material com que você apresenta seu artigo: slides com as figuras e equações de verdade, cronometrados, com o que dizer; um pôster A0; publicações para X, Bluesky e LinkedIn; e uma página do projeto.

- **Seu artigo**: o ideal é a pasta do projeto LaTeX, por causa das figuras; no caso do arXiv, o código-fonte é baixado para obtê-las.
- **A duração da palestra, em minutos**: 15 se você não mudar.
- **Público**: **Pesquisadores da área**, **Pesquisadores de outras áreas** ou **Um público geral**.
- O que criar: **Slides**, **Um pôster A0**, **Uma thread (X, Bluesky, LinkedIn)** e **Uma página do projeto**.
- **Projeto**: o projeto seu em que o que ele cria será guardado.

Um artigo que não pode ser lido interrompe a execução do mesmo jeito, dizendo como fornecê-lo de outro jeito. Ele planeja a palestra (cerca de um slide por minuto, uma ideia em cada um, do problema à mensagem final), e um programa distribui os minutos para que somem a duração escolhida.

Depois, cria lado a lado o que você pediu:

- Os slides, que você edita e apresenta a partir dos arquivos do projeto ([Slides](/guide/library#slides)).
- O pôster como um documento LaTeX ([Documentos LaTeX](/guide/library#latex-documents)).
- As publicações.
- A página do projeto, pronta para você publicar ([Publicar uma página](/guide/library#publish-a-page)).

A visualização tem três páginas:

- **O que foi criado**: a mensagem da palestra e uma frase de abertura, depois cada item criado, com **Abrir**.
- **A apresentação oral**: a palestra como uma faixa só, cada slide com a largura de seus minutos, depois cada slide com seus minutos, título, pontos, figura, equação e o que dizer.
- **Conversa**: **X**, **Bluesky** e **LinkedIn** mostram as publicações de cada um, numeradas, cada uma com **Copiar**, e **Copiar a thread**; a única publicação do LinkedIn tem **Copiar a publicação**.

### Médico de figuras

[O Médico de figuras](/apps/t/figure-doctor) deixa os gráficos do seu artigo prontos para impressão: na largura da coluna, na fonte do artigo, em cores que leitores daltônicos conseguem distinguir, salvos como PDFs vetoriais com as fontes incorporadas, tudo com um único arquivo de estilo.

- **Seu código de gráficos**: um script, um notebook ou uma pasta deles neste computador, feitos com matplotlib ou seaborn.
- **O modelo do evento**: **ACL, EMNLP, NAACL**, **ACM (SIGIR, KDD, CIKM, WSDM, TheWebConf)**, **IEEE**, **ICML**, **NeurIPS, ICLR**, **Springer LNCS** ou **Outro (informe a largura)**. Ele, **Ou a largura em polegadas** e **A fonte do artigo** começam com suas últimas respostas.
- **Largura**: **Uma coluna** ou **Ambas as colunas**.
- **Ou a largura em polegadas**: para outro modelo.
- **A fonte do artigo**: **Como no modelo**, **Times New Roman**, **Computer Modern**, **Linux Libertine** ou **Helvetica**.

Um programa define o estilo (a largura em polegadas, a fonte e seus tamanhos, uma paleta para leitores daltônicos), e um agente altera seus scripts no lugar, depois de copiar cada um ao lado dele mesmo (name.orig.py) e de guardar uma imagem de cada figura como estava.

Depois, todo script passa a usar um único arquivo de estilo, `paper.mplstyle`, ao lado deles; cada figura é salva como PDF vetorial, e suas fontes são verificadas: todas incorporadas, nenhuma Type 3, que muitos eventos recusam. Ele executa seus scripts, então precisa do que eles precisam neste computador (Python, matplotlib e os dados deles).

A visualização tem três páginas:

- **Antes e depois**: o tamanho, a fonte e as cores que usou, depois cada figura como era e como ficou, com **Abrir o PDF** e o que mudou.
- **Arquivo de estilo**: `paper.mplstyle`, com **Copiar** e como usá-lo.
- **O que mudou**: cada mudança e o que a verificação das fontes encontrou.

Os agentes das suas sessões também conhecem esses ofícios, por habilidades que vêm com o Hydor (**peer-review**, **reproduce-paper** e **figures-for-papers**: veja [Habilidades](/guide/skills)): peça a um deles para revisar um artigo com você, responder a um revisor ou corrigir uma única figura, e ele trabalha do mesmo jeito.

## Executar o trabalho do seu laboratório

Três apps prontos, em **Laboratório** na página de [Apps](/apps), ajudam no trabalho diário de um laboratório:

- **Bancada de anotação**: classificar dados e conferir um modelo com base nos seus rótulos.
- **Sprint de pesquisa**: testar uma ideia no seu próprio código, das hipóteses até um relatório.
- **Planejador de varreduras**: ajustar as configurações de um modelo.

O sprint e a varredura executam seus trabalhos em [Experimentos](/guide/experiments), então precisam que ele tenha um computador (ou um cluster) com GPUs. A aba **Pesquisa** de um projeto é onde você vê o que eles e seus outros agentes fizeram durante a noite, o que precisa de você e como a pontuação variou (veja [Pesquisa](/guide/projects#research)).

### Bancada de anotação

A **Bancada de anotação** faz você e um modelo rotularem a mesma amostra de textos, para que você veja onde divergem e até que ponto dá para confiar no modelo com o restante. Abra-a em **Apps** e preencha:

- **Os rótulos**, separados por vírgulas: até nove, um para cada tecla de 1 a 9.
- **Como rotular**: suas diretrizes, com suas próprias palavras; o modelo também rotula com base nelas.
- Os textos, de uma de três maneiras:
  - **um arquivo CSV ou de linhas JSON**;
  - **um dataset do Hugging Face** pelo nome (como stanfordnlp/imdb) ou pelo endereço, com **Split dele** quando houver vários (e a configuração dele antes de uma barra, como plain_text/test);
  - textos colados, um por linha.
- **A coluna com o texto** é encontrada automaticamente (uma chamada text, review ou sentence, ou então a que tiver os textos mais longos): indique-a quando o palpite estiver errado.
- **Quantos rotular**: escolhidos ao acaso, 100 se você não mudar, no máximo 1.000.

Ele lê os textos (um dataset pelo servidor de datasets do Hugging Face, algumas páginas de linhas de pontos aleatórios), tira a amostra em ordem aleatória e faz o modelo auxiliar rotulá-los de vinte em vinte, cada um com um motivo curto. A página da execução é então onde você trabalha:

- **Classificação**: um texto de cada vez, com um botão grande para cada rótulo.
  - Aperte um deles, ou a tecla dele (**1** a **9**): só então o rótulo do modelo aparece, em uma linha acima do texto seguinte (com o motivo quando você discorda), para que ele nunca influencie você.
  - **Pular por enquanto** (**S**) manda um texto para o fim, **Alterar** (**Z**) desfaz o último, e uma nota (**N** para começar uma) fica com o texto dela.
  - A barra mostra até onde você já foi.
- **Divergências**: cada texto que você e o modelo rotularam de forma diferente, com seu rótulo e suas notas ao lado do rótulo e do motivo do modelo. **Classificar de novo** o devolve para **Classificação**.
- **Concordância**: com que frequência vocês deram o mesmo rótulo, o κ de Cohen e o que o acaso sozinho daria, e a matriz de confusão: seus rótulos na lateral, os do modelo no topo.
  - O κ é a concordância além do que o acaso sozinho daria: 1 é perfeita, 0 não é melhor que o acaso, acima de 0,6 é substancial.
- **Exportar**: **CSV** ou **Linhas JSON** baixa os textos que você rotulou, cada um com seu rótulo, o do modelo e o motivo dele, e suas notas. **Remover seus textos** exclui os textos e os rótulos de um conjunto.
  - **Publicar no Hugging Face** cria lá um dataset próprio (privado, a menos que você escolha **Todos**), com os dados e um cartão que diz como foi feita a rotulagem, com suas diretrizes e o quanto você e o modelo concordaram.
  - Ele precisa de um token do Hugging Face com permissão de escrita: o app funciona sem ele nos demais casos, então na primeira vez que você publicar ele avisa. Adicione-o abaixo do formulário do app (**Token do Hugging Face**, marcado como opcional) ou em **Apps → Apps conectados → Chaves** como HF_TOKEN.

Cada conjunto é uma execução própria e guarda seus textos e seus rótulos como os registros do app: a página do app lista seus conjuntos entre as últimas execuções, e cada um abre de onde você parou.

### Sprint de pesquisa

O **Sprint de pesquisa** leva uma pergunta de pesquisa por um sprint curto no seu próprio código, com você aprovando cada etapa.

![O formulário do Sprint de pesquisa: a pergunta, o repositório, o que ele deve saber, as horas de GPU e quantas hipóteses](images/researchers-sprint.webp)

Preencha:

- **Sua pergunta de pesquisa**.
- **O repositório**: um repositório Git neste computador; começa pelo último que você indicou.
- **O que ele deve saber**: a métrica que importa, o baseline e seus números, como treinar e avaliar, o que não mudar.
- **Horas de GPU que ele pode usar**: 8 se você não mudar, para todas as execuções dele juntas.
- **Quantas hipóteses**: de uma a cinco.

O que você guarda em Sobre você como **Em que você pode executar** vai para o modelo que propõe as hipóteses e para o agente que planeja as execuções, para que se ajustem à sua máquina. Em seguida:

1. O modelo auxiliar propõe hipóteses a partir da sua pergunta e do README do repositório, cada uma com o que a apoiaria e o que contaria contra ela, e o experimento que a testa. Cada uma é então verificada quanto a trabalhos anteriores, como o Gap finder verifica suas ideias, e o trabalho anterior mais próximo vai junto com ela; uma que já é conhecida diz isso.
2. Com **Quero aprovar cada etapa** marcado (é o padrão, a menos que você desmarque), a execução espera por você: mantenha as hipóteses, ou escreva as que devem ser testadas no lugar delas, uma por linha. Abaixo de cada hipótese está o trabalho anterior mais próximo encontrado. A pergunta aparece na página da execução, na sua caixa de entrada e como um aviso.
3. Um agente cria um worktree do repositório em um novo branch (sprint/…), ao lado do seu checkout, que ele nunca altera. Ali ele escreve o plano (SPRINT.md) e o código de que as execuções precisam, faz o commit deles e lista as execuções: uma de baseline e uma de cada hipótese, com seeds. As que ultrapassariam suas horas de GPU ficam de fora, e são nomeadas.
4. Ele espera por você de novo, antes que qualquer tempo de GPU seja gasto: inicie as execuções, ou diga não, e o sprint para ali (o plano e o código ficam no branch).
5. Experimentos as executa, marcadas com o sprint, e o sprint espera todas terminarem.
6. Uma tabela de resultados compara cada condição com o baseline, com significância. Um agente analisa as execuções em um notebook Jupyter, guardado nos arquivos do projeto, decide cada hipótese (apoiada, não apoiada ou indefinida, com a evidência dela) e escreve um relatório curto.
7. Cada hipótese é guardada como uma das [descobertas](/guide/memory#findings-what-was-tried-and-what-came-of-it) do projeto (apoiada, refutada, indefinida, ou aberta quando não foi testada), com suas execuções e o branch do sprint como evidência, para que as sessões futuras saibam o que foi tentado.

A visualização dele tem três páginas:

- **O sprint**: a pergunta, como foi, o branch dele, e cada hipótese com seu veredito, evidência e trabalho mais próximo.
- **Execuções**: a tabela de resultados, e cada execução com sua métrica.
- **Relatório**: para ler e copiar, com **Abrir o notebook** e o que tentar em seguida.

Executado pela API ou por uma agenda, não há ninguém para aprovar, então ele passa direto.

### Planejador de varreduras

O **Planejador de varreduras** planeja uma varredura de hiperparâmetros de um script de treinamento dentro de um orçamento, a inicia, para cedo as tentativas ruins e escreve o que importou. Preencha:

- **O script ou comando**.
- **Pasta do app**: começa pela última que você indicou; o que você guarda em Sobre você como **Em que você pode executar** vai para o agente que planeja a varredura.
- **A métrica**: como o script a imprime ou escreve (linhas metric=value, ou JSON), e **Qual direção é melhor**.
- **Configurações a ajustar**: uma por linha, com os valores a testar, como lr: 1e-4, 3e-4, 1e-3. Deixe vazio para que sejam encontradas a partir do script.
- **Orçamento**: execuções ou horas de GPU (“20 execuções”, “10 horas de GPU”).
- **Parar cedo as tentativas ruins**.

O que acontece:

- Um agente lê o script, sem executá-lo nem alterá-lo: seus argumentos, quanto tempo leva uma execução e quando uma execução ruim aparece. Ele propõe as configurações e os valores a testar (as suas, quando você as indicou), e um programa os ajusta ao orçamento: todas as combinações quando cabem, senão tantos sorteios aleatórios quanto o orçamento permitir.
- Com **Quero conferir o plano antes**, a execução espera por você: inicie-a como está, ou escreva alterações, uma configuração por linha (lr: 3e-4, 1e-3 para outros valores, drop dropout para deixar uma de fora).
- Experimentos executa a varredura como um único experimento; com **Parar cedo as tentativas ruins**, uma execução claramente pior que a melhor até então é interrompida, para economizar o tempo de GPU dela.
- Quando as execuções terminam, um programa encontra a melhor execução e o quanto cada configuração importou (a parcela da dispersão da métrica entre as execuções que os valores dela explicam), e o modelo auxiliar diz o que isso significa e o que tentar em seguida.

A visualização dele tem três páginas:

- **Resultados**: as configurações e a métrica da melhor execução, o que ele encontrou, o que tentar em seguida, e uma barra com o peso de cada configuração.
- **Por configuração**: a métrica para cada um dos valores de uma configuração, como caixas.
- **Todas as execuções**.

## Relatórios: sua semana e seu caderno de laboratório

Dois apps prontos, em **Trabalho** na página de [Apps](/apps), escrevem o que você fez a partir do que o Hydor sabe do seu trabalho:

- Suas sessões: as daqui, e as sessões do Claude Code e do Codex no VS Code ou em um terminal que o Hydor lê.
- Seus commits nos repositórios Git em que elas trabalharam, e suas execuções de Experimentos.
- O que você fez ou guardou, e os artigos que você marcou como lidos na sua lista de leitura.

Sessões com a memória desativada e sessões confidenciais ficam de fora, e o trabalho das sessões que os agentes iniciam para partes de uma tarefa também (ele conta como o da sessão que as criou). Os dois apps abrem em uma página própria e podem se atualizar sozinhos.

Os relatórios tratam uma pasta vinculada e sua pasta real como o mesmo projeto, incluindo os worktrees desse repositório. Os caminhos originais das pastas de trabalho continuam visíveis.

### Relatório semanal de progresso

O **Relatório semanal de progresso** transforma sua semana em uma atualização para seu orientador, sua equipe ou um gestor: o que foi feito, resultados com seus números, problemas e o que bloqueia você, o plano da próxima semana e perguntas a fazer.

![A página do Relatório semanal de progresso: o resumo e os números da semana, com o que foi feito, os resultados, os problemas e a próxima semana](images/researchers-weekly.webp)

Ele abre em uma página própria com o relatório desta semana (os sete dias até o dia em que é escrito): seu título e resumo, a semana em números, depois **Concluído nesta semana**, **Resultados**, **Problemas e bloqueios**, **Próxima semana** e **Perguntas**.

- **Copiar como Markdown** e **Copiar como e-mail** (uma linha de assunto, depois uma nota curta que abre e fecha como a sua faria) o colocam na sua área de transferência; **Salvar como documento** o guarda como um documento, para você alterar e exportar como Word ou PDF.
- **Atualizar** escreve o relatório desta semana agora. **Anteriores**, abaixo dele, lista as semanas anteriores, cada uma a um clique.
- **Os números são conferidos**: todo número do relatório precisa estar no que o app leu da sua semana (um resultado de 0,4312 pode ser escrito 0,431 ou 43,1%, um ganho como a diferença de dois números que ele leu).
  - Quando um número não está, o modelo é consultado mais uma vez, e o que ainda não for encontrado aparece abaixo do cartão de status, na linha recolhida, como **1 item não pôde ser obtido**, com **2 números não encontrados no que ele leu: 0,83, 12%**.
  - Confira esses números com suas execuções antes de enviar. Anos, datas e contagens até doze não são conferidos.
- **Configurações**, os controles deslizantes no alto:
  - **Atualizar automaticamente** (desligado até você ativar) escreve um novo toda sexta-feira às 16:00; abaixo do interruptor, escolha outros dias (**Todos os dias**, **Em dias úteis**, **Uma vez por semana em** um dia) e o horário. É uma [tarefa agendada](/guide/tasks), então [Configurações → Tarefas agendadas](/settings?s=tasks) também a lista.
  - **Para quem é**: seu orientador, sua equipe ou um gestor; ele escreve para essa pessoa.
  - **Projetos**: todos eles, ou alguns, pelo nome.
  - **O que incluir**: “só pesquisa, sem custos”.

### Caderno de laboratório

O **Caderno de laboratório** guarda uma entrada datada para cada dia em que você trabalhou: o que foi tentado, o que foi encontrado e decidido, e o que ainda está em aberto, com links para as sessões, os commits, as execuções, os arquivos e os itens guardados daquele dia. Suas entradas são os registros do próprio app, mantidos à parte da [memória](/guide/memory). Ele abre em uma página própria com elas, das mais recentes para as mais antigas:

- **Pesquisar no notebook** encontra entradas pelas palavras e pelo significado (quando a [Busca por significado](/settings?s=memory&find=Search%20by%20meaning) está ativada), das melhores para as piores; **Todas as entradas** traz todas de volta.
- **Copiar o link dele**, abaixo de cada entrada, copia o endereço da página própria dela, que mostra a entrada como foi escrita: para citá-la em um artigo, um relatório ou uma nota.
- **Atualizar** escreve a entrada de hoje agora, e **Escrever um dia anterior** um dia que você perdeu. Um dia escrito de novo toma o lugar da sua entrada; um dia em que você não fez nada não recebe nenhuma.
- **Configurações**: **Atualizar automaticamente** (desligado até você ativar) escreve a entrada do dia toda noite às 21:00, nos dias e no horário que você escolher; **Projetos** a limita a alguns projetos.
- **Os números são conferidos**, como no relatório semanal: um número que não está no registro daquele dia é consultado mais uma vez, e um ainda não encontrado é anotado na linha recolhida abaixo do cartão de status da execução que escreveu a entrada.
- **Seu idioma**: as entradas são suas próprias notas, então são escritas no idioma em que você usa o Hydor. O relatório semanal não: ele vai para seu orientador ou sua equipe, e fica no idioma do seu trabalho.

## Pergunte a um agente

- "Configure o Paper radar para acompanhar cs.IR e cs.CL, com recuperação densa e predição de desempenho de consultas como temas, e faça com que ele atualize todo dia às 7:30."
- "O que o Paper radar encontrou para mim hoje? Quais artigos tocam no meu projeto do Hydor?"
- "Teste a ideia deste artigo no meu retriever e me diga se ajuda: 2004.12832."
- "Ative os Alertas de citação para os meus artigos (eu publico como Gerard Salton) e me diga quem citou “A vector space model for automatic indexing” recentemente."
- "Adicione SIGIR, ACL e EMNLP ao Deadline radar e me lembre 21, 7 e 2 dias antes de cada prazo."
- "Fique de olho no Hugging Face para novos rerankers com menos de 1B de parâmetros e licença Apache ou MIT, e execute minha avaliação em cada um: python eval.py --model {model} em ~/rerank-eval, ndcg@10, meu melhor é 0,512."
- "Comece um trabalho relacionado vivo sobre recuperação esparsa aprendida, com SPLADE e ColBERT como ponto de partida, e redija a seção de trabalhos relacionados."
- "Encontre lacunas entre os meus artigos e os trabalhos deste mês sobre busca conversacional; eu tenho uma GPU de 24 GB."
- "Esta ideia é nova: treinar um recuperador denso com um currículo que vai de consultas curtas a longas?"
- "Adicione 2104.08663 e o artigo do ColBERT à minha lista de leitura, no projeto Dense retrieval."
- "Importe ~/papers/refs.bib para a minha lista de leitura, com a etiqueta survey."
- "Sincronize a minha lista de leitura com o Zotero."
- "Quais artigos da minha lista de leitura ainda faltam ler para o projeto Dense retrieval?"
- "Faça uma matriz de literatura dos artigos com a etiqueta dense na minha lista de leitura, com uma coluna indicando se o código deles foi publicado."
- "Reproduza a Tabela 2 do artigo do BEIR, BM25 no SciFact, em no máximo uma hora e sem GPU."
- "Abra Reproduce a paper preenchido para 2104.08663, mas ainda não execute."
- "Revise meu rascunho em ~/papers/draft como três revisores do SIGIR fariam e me diga o que pode derrubá-lo."
- "Aqui estão minhas avaliações do ARR: redija uma resposta (rebuttal) de no máximo 2.500 caracteres por revisor."
- "Execute as ablações que os revisores pediram e coloque os números em uma tabela."
- "Faça uma apresentação de 12 minutos, um pôster A0 e uma thread a partir do meu artigo em ~/papers/colbert, no projeto ColBERT."
- "Corrija os gráficos em ~/papers/colbert/plots para um artigo da ACL, com largura de uma coluna, em Times."
- "Verifique meu artigo para a ACL antes de eu enviá-lo e corrija o que for seguro corrigir."
- "Verifique a demonstração do Lema 2 no meu artigo."
- "Enuncie este teorema em Lean e demonstre-o."
- "Isto é verdade: todo número da forma n² + n + 41 é primo? Procure um contraexemplo primeiro."
- "Formalize os três lemas da seção 4 como um painel e demonstre-os em ordem."
- "Defina um objetivo: Proofs/Main.lean passa no leancheck para main_theorem, fixado no enunciado que combinamos."
- "Todas as referências do meu artigo em LaTeX são reais, com os autores e anos certos? Corrija as que não forem."
- "Una as entradas duplicadas na bibliografia do meu artigo e preencha o que os DOIs informam."
- "Algum preprint citado no meu artigo foi publicado desde então? Cite as versões publicadas."
- "Deixe meu artigo do NeurIPS anônimo para a revisão: nomes, links, agradecimentos, os campos do próprio PDF."
- "Meu artigo está dentro do limite de páginas do EMNLP? Se passou, enxugue-o para caber."
- "Os números das minhas tabelas de resultados ainda batem com as minhas execuções?"
- "Meu artigo do SIGIR foi aceito: prepare a versão final (camera-ready)."
- "Mude meu artigo para o modelo do ICLR, como a versão para revisão."
- "Carregue 200 textos da parte de sentimento do tweet_eval no Hugging Face para a bancada de anotação, com os rótulos positivo, negativo e neutro e estas diretrizes: …"
- "Quanto eu concordo com o modelo no meu conjunto de anotações mais recente? Quais rótulos mais confundimos?"
- "Faça um sprint de pesquisa sobre se um currículo de consultas curtas para longas ajuda o recuperador em ~/code/retriever, com 6 horas de GPU."
- "Planeje uma varredura da taxa de aprendizado e do tamanho do lote de ~/code/model/train.py em até 10 horas de GPU; quanto menor o val_loss, melhor."
- "Ative meu relatório semanal de progresso: para o meu orientador, às sextas às 15:00, só o projeto Retriever."
- "O que eu decidi sobre negativos difíceis na semana passada? Procure no meu caderno de laboratório."
- "Escreva a entrada do meu caderno de laboratório para a última terça-feira."
- "Inclua no meu relatório semanal o trabalho da pasta vinculada do meu projeto e de seus worktrees."

- “Onde vejo os artigos por trás deste veredito?”
