# Experimentos

O Experimentos executa para você os seus trabalhos de treinamento e avaliação. Um trabalho espera por uma GPU com memória livre suficiente em uma das suas máquinas (ou aguarda a sua vez na fila de um cluster), roda por conta própria e fica guardado como um registro. O registro contém o código, os hiperparâmetros, o ambiente, o log e as métricas do trabalho, além do que o agente de plantão fez quando algo deu errado.

Cada experimento (as execuções que você compara entre si) tem um título, uma descrição e uma categoria. A página dele mostra as execuções em uma tabela, as métricas em gráficos e quais hiperparâmetros importam. Você pode comparar execuções ou montar uma tabela de resultados com testes de significância para o seu artigo.

Os agentes também usam o Experimentos: peça a qualquer agente para treinar algo em uma GPU livre, e ele começa uma execução aqui.

![A página Experimentos: os experimentos por categoria à esquerda e a aba Gráficos de uma varredura: as curvas das seis execuções em gráficos compartilhados, cada execução com a sua própria cor](images/experiments.webp)

## Abrir o Experimentos

Clique em **Experimentos** na barra de ícones ou acesse [Experimentos](/experiments).

![Visão geral dos Experimentos com as execuções agrupadas por status, o filtro de projetos à esquerda e a fila e as GPUs em Computação](images/experiments-overview.webp)

### O tour

Na primeira vez que você abre a página, um tour curto, escrito para quem está começando com experimentos, mostra como tudo funciona. Ele aparece quando as dicas estão ativadas, depois do tour de boas-vindas.

- Um cartão em linguagem simples explica o que são um experimento e uma execução.
- Depois, cada parte da página é destacada por vez, com um cartão próprio: **Nova execução**, a fila e as GPUs, seus experimentos por categoria, como acompanhar uma execução ao vivo, como comparar execuções e tabelas de resultados, como pontuar sempre do mesmo jeito com as avaliações, e como deixar um agente fazer o trabalho.
- Avance e volte com **Próxima** e **Voltar**. **Concluído** encerra o tour, e **Pular** ou Esc o fecha antes.
- **Me mostre como funciona** (o botão de bússola no canto superior direito da página) inicia o tour de novo quando você quiser.

### A coluna

No computador, a coluna da esquerda continua visível quando você abre experimentos, avaliações e execuções.

- Em **Projetos**, escolha um projeto para ver apenas as execuções dele na **Visão geral**. Escolha **Todos os projetos** para remover o filtro de projeto. Ao trocar de projeto, a busca de execuções é apagada e o filtro de status volta para **Todas as execuções**.
- **Computação** mostra quantas execuções estão em andamento e quantas aguardam na fila. Cada GPU deste computador tem um medidor que mostra quanta memória ela usa. Ela pode ser recolhida e fica presa ao rodapé da coluna no computador.
  - Um medidor fica na cor de destaque quando uma das suas execuções o ocupa.
  - Aponte para um medidor para ver o quanto a GPU está ocupada e qual execução a usa; clique nele para abrir essa execução.
  - Quando você [limita as horas de GPU dos agentes](#what-agents-may-use-gpu-hours) e mais de quatro quintos do limite foram usados, uma linha abaixo das GPUs avisa: “Agentes: 92 de 100 horas de GPU em sete dias”.
- **Buscar um experimento** filtra a lista conforme o que você digita: o título, a descrição e a categoria de um experimento, o que ele altera e o que aprendeu, o nome dele, e os nomes e comandos das suas execuções. Um experimento que corresponde apenas por causa das suas execuções informa quantas (“3 execuções correspondem”). Fica perto do topo.
- Quando você abre um experimento, uma execução ou uma avaliação, o link **Visão geral** aparece na coluna da esquerda. Clique nele para voltar à lista de execuções.
- **Avaliações**, quando você tem alguma, com as pontuações mais recentes ([Avaliações](#evaluations-keeping-score-the-same-way)). As avaliações e categorias podem ser abertas e recolhidas.
- Clique em um experimento na lista agrupada por categoria para abri-lo. Aqui você também pode abrir os experimentos arquivados.

Os experimentos na coluna funcionam assim:

- Cada categoria tem um pequeno título, e a categoria com a execução mais recente vem primeiro. Os experimentos sem categoria ficam em **Outros experimentos**, e não há nenhum título enquanto nenhum experimento tiver categoria.
- Cada experimento mostra o título e, abaixo dele, quantas execuções tem e quantas estão em andamento (“6 execuções · 1 em execução”), ou quando foi a última execução (“23 execuções · há 2 h”).
- Em uma categoria, o experimento com a execução mais recente vem primeiro. A hierarquia mantém todos os experimentos e limita o recuo a dois níveis.
- Um experimento construído a partir de outro aparece abaixo dele, um nível à direita, na ordem da lista (veja [Experimentos construídos a partir de outros](#experiments-built-on-others)).
- **Execuções sem experimento** é a última entrada, quando existem execuções assim.

### A Visão geral

Por padrão, a **Visão geral** agrupa as execuções **Por status**. As contagens de cada status e de **Todas as execuções** levam em conta o filtro de projeto e a busca. Escolha um status para ver só essas execuções ou **Todas as execuções** para remover o filtro de status.

- **Executando agora** mostra as execuções em andamento e, quando disponíveis, o progresso, o tempo restante estimado, a métrica principal e as GPUs usadas.
- **Precisa de você** reúne as execuções que falharam, as que sumiram e as que indicam **Espera por você**.
- **Na fila** inclui as execuções que aguardam uma GPU ou a vez de executar.
- **Concluídas** inclui as execuções que chegaram ao fim e as que foram interrompidas.

Escolha **Por projeto** para ver os experimentos de cada projeto. Clique no título de um experimento para expandir ou recolher a lista de execuções.

Com **Buscar uma execução**, você pode buscar por projeto, experimento, nome da execução, comando, métrica, tag, status ou local de execução. Clique em uma linha para abrir a execução. Para comparar execuções, marque as caixas ao lado delas e escolha **Comparar**.

No fim da página, expanda **Experimentos** para ver um cartão por experimento. Clique em um cartão para abrir o experimento.

Expanda **Últimas execuções** para ver as execuções filtradas em uma tabela. A tabela e a lista de execuções agrupadas usam os mesmos filtros de projeto e status e o mesmo campo **Buscar uma execução** na barra de ferramentas. Clique no cabeçalho de uma coluna para ordenar a tabela, navegue entre as páginas ou expanda uma execução para ver as tentativas anteriores.

Quando ainda não há execuções, a página explica o que é o Experimentos, com **Nova execução**, ou diz: “peça a qualquer agente: ‘treine isto em uma GPU livre e me avise quando terminar’”.

Quando um agente inicia várias execuções separadas na mesma resposta, o resumo **Execuções de experimentos** mostra quantas estão em andamento, quantas estão aguardando e quantas foram concluídas, falharam ou foram interrompidas. Expanda o resumo para ver o nome de cada execução, o tempo decorrido nas que estão em andamento, as métricas informadas e os motivos de espera ou falha. Se várias execuções aguardam pelo mesmo motivo, ele aparece uma só vez. Selecione uma linha para abrir a execução correspondente. Uma execução individual abre diretamente. Os sweeps e as aprovações funcionam como sempre.

![O resumo “Execuções de experimentos” expandido na resposta de um agente, com a contagem por status e uma linha por execução](images/experiments-session.webp)

## Página de um experimento

Abra um experimento na lista por categoria à esquerda ou em um cartão da seção **Experimentos** na **Visão geral**. No alto da página, você encontra os detalhes a seguir.

- **Seus nomes**: sua categoria e seu nome (o nome que suas execuções carregam, como você o digitou em **Experimento**), depois seu título em letras grandes e sua descrição. Uma descrição com mais de duas linhas tem **Mais**.
- **No que ele se baseia**, quando o experimento é construído sobre outro (veja [Experimentos construídos sobre outros](#experiments-built-on-others)): **Construída sobre** e o título do experimento de origem, **Mudanças:** e **Aprendizados:** com o que foi escrito, e **Baseado neste:** com os experimentos construídos sobre ele. Os títulos são links; cada linha só aparece quando há algo a dizer. Em experimentos com nome, isso aparece na aba **Conclusões**.
- **O que foi encontrado**: as conclusões que seus agentes registraram cuja evidência é uma das execuções do experimento, ou uma tabela de resultados delas. A aba **Conclusões** mostra o texto completo de cada conclusão.
  - Cada uma fica em uma linha com **Confirmada**, **Refutada**, **Pouco claro** ou **Abrir**, como a [Memória](/guide/memory) do projeto as mostra, o que ela afirma e o que foi aprendido.
  - As três mais recentes aparecem; **N mais** mostra o restante, e uma conclusão que foi substituída por outra posterior não aparece. Um toque a abre na Memória do projeto dela.
  - Quando há execuções concluídas e nenhuma conclusão as cita, uma linha discreta diz "No finding says what this experiment showed yet", com **Pedir a um agente que escreva**: a página inicial abre com o pedido escrito e não enviado, na pasta da execução mais recente.
- Em **Execuções**, clique no número de [tentativas anteriores](#the-runs-table) para vê-las em linhas separadas. Clique de novo para recolhê-las.
- **À direita, um menu ⋯**, **Este experimento**, com as opções abaixo.

O menu ⋯ oferece:

- **Editar o título e a descrição** e **Escrever de novo** (veja [Títulos, descrições e categorias](#titles-descriptions-and-categories)).
- **Nova execução neste experimento** e **Novo sweep neste experimento**.
- **Criar uma tabela** (com as execuções concluídas dele: veja [Tabelas de resultados para o seu artigo](#results-tables-for-your-paper)).
- **Comparar as 6 mais recentes** e **Marcar todas** (marca todas as execuções).
- **Arquivar este experimento** (não enquanto houver execuções dele em andamento).

Ao arquivar um experimento, você o oculta da lista e da **Visão geral** sem excluir nada. Abra **Arquivados · N** na coluna (no celular, em **Experimentos**) e escolha **Restaurar** para recuperá-lo. Iniciar uma execução nesse experimento também o restaura. No celular, a seta ao lado do título leva você de volta à tela anterior.

Abaixo dele há quatro abas para experimentos com nome: **Conclusões**, **Execuções** (com a quantidade), **Gráficos** e **Hiperparâmetros** (quando o experimento tem duas ou mais execuções que diferem em algum hiperparâmetro). A aba que você escolheu por último abre primeiro da próxima vez, neste dispositivo.

### A tabela de execuções

A aba **Execuções** lista as execuções do experimento como uma tabela, uma linha para cada. Acima ficam contagens clicáveis: **Todas as execuções**, **Em execução** (inclui as que estão começando), **Aguardando** (inclui as que estão na fila), **Com falha ou perdidas**, **Concluído** e **Interrompida**. As contagens acompanham a busca e os filtros de local, estrelas, tentativas e arquivo; o menu **Filtrar** mantém **Em execução e aguardando**.

![A aba Execuções: uma linha para cada execução com seu status, colunas de métricas, hiperparâmetros, tempo de execução e início, e uma execução com estrela em primeiro lugar](images/experiments-runs.webp)

Escolha **Lista** para acompanhar o progresso e a curva da primeira métrica. Em **Tabela**, use **Colunas** para comparar métricas e hiperparâmetros. No celular, toque em **Ordenar por** para mudar a ordem. A linha também mostra o progresso e o tempo restante quando conhecidos, além dos motivos de falha ou espera. Uma linha tem:

- uma estrela, seu nome e seu status ("Running 54%", "Done", "Failed", "Waiting for a GPU"; aponte para um status que está aguardando para ver o motivo);
- uma coluna para cada métrica (seu último valor; o melhor de cada coluna em negrito) e para cada hiperparâmetro;
- **Tempo de execução** e **Iniciada**;
- quando as execuções do experimento estão em mais de um lugar, uma coluna **Onde** que diz onde.

A ordem é: primeiro as execuções em andamento, depois as que aguardam, na ordem em que vão começar, depois as que terminaram, da mais recente para a mais antiga. Clique no nome de uma coluna para ordenar por ela. O primeiro clique em uma métrica coloca a melhor primeiro; clique de novo para inverter e uma terceira vez para voltar a essa ordem. No celular, as linhas ficam empilhadas para facilitar a leitura.

- **Tentativas.** Uma execução que falhou, se perdeu ou foi interrompida e foi iniciada de novo divide uma linha com a execução posterior: a mais recente, com um chip como **4ª tentativa**.
  - Ela conta como iniciada de novo quando você usou **Executar de novo**, quando um agente disse qual execução ela substitui, ou quando exatamente o mesmo comando, pasta, seed e configurações foram colocados na fila depois que ela terminou. Onde as execuções gravam e de qual checkpoint continuam não contam.
  - Toque no chip para abrir as tentativas anteriores abaixo dele, cada uma com seu status e o motivo de ter terminado em poucas palavras; toque de novo para recolhê-las.
  - Executar de novo uma execução concluída é uma repetição, não uma tentativa: ambas mantêm suas linhas.
- **Estrelas.** Toque na estrela à esquerda de uma execução para marcar as que importam. As execuções com estrela vêm primeiro e são as primeiras nos gráficos. A página de uma execução tem a mesma estrela.
- **Notas.** Uma nota que você ou um agente escreveu sobre uma execução ("the tokenizer bug was still in this one") aparece como uma segunda linha sob o nome dela; a de um agente começa com **Agente:**. Escreva ou altere na [página da execução](#a-runs-page). Abra a nota para lê-la por completo.

Acima da tabela:

- **Buscar uma execução** procura nos nomes, notas, comandos e tags das execuções (uma correspondência em uma tentativa anterior abre a linha dela).
- **Filtrar**: por **Status** (**Todas as execuções**, **Em execução e aguardando**, **Concluído**, **Com falha ou perdidas**, **Interrompida**), quando as execuções estão em mais de um lugar por **Onde**, e em **Mostrar**:
  - **Com estrela**;
  - **Tentativas anteriores também** (cada execução em sua própria linha, também nos gráficos e em Hiperparâmetros);
  - **Arquivada** (as execuções postas de lado, cada uma com **Restaurar**).

  Enquanto uma busca ou um filtro estiver ativo, **× N exibidas** o limpa.
- **Colunas**: marque as métricas e os hiperparâmetros a mostrar (uma caixa de busca encontra um; um hiperparâmetro que difere entre as execuções diz **Difere**). **Redefinir** volta às que a página escolheu: as métricas que mais dizem sobre as execuções e os hiperparâmetros que diferem. Cada experimento guarda suas próprias colunas neste dispositivo.

Clique em uma linha para abrir a execução. Marque as caixas para comparar execuções ou para agir em várias de uma vez (veja [Comparar execuções](#compare-runs)). A tabela mostra 50 linhas; **Mostrar mais N** mostra o restante.

Arquivar uma execução a tira da tabela, dos gráficos, das contagens e dos números da coluna, e não exclui nada. Arquive-a pelo menu ⋯ da execução ou pela barra na parte de baixo.

- Uma linha arquivada leva consigo as tentativas anteriores dela.
- Uma execução que não terminou não é arquivada: interrompa-a primeiro.
- As tabelas de resultados que você já criou continuam contando as execuções que contaram, e uma nova do experimento deixa de fora as execuções arquivadas.

### Gráficos

A aba **Gráficos** desenha cada métrica que as execuções imprimem ao longo dos passos, um gráfico para cada, com uma linha para cada execução.

À esquerda (acima dos gráficos, no celular) ficam as execuções nos gráficos: **Nos gráficos** com a quantidade ("6 of 23"), depois todas as execuções do experimento. Um ponto colorido significa que ela é exibida e um anel vazio que não é. Clique em uma execução para mostrá-la ou ocultá-la.

- Até 8 execuções aparecem ao mesmo tempo ("Up to 8 runs show at once: hide one first").
- Uma execução mantém sua cor enquanto é exibida, não importa o que mais você oculte ou mostre, para que você possa acompanhar uma execução ao longo das suas mudanças. A mesma cor a marca na tabela de execuções.
- O menu ⋯ (**Quais execuções aparecem**) tem **Mostrar as 8 mais recentes**, **Mostrar as 8 melhores** (pela métrica principal do experimento), **Mostrar as execuções escolhidas** (as que você marcou na tabela) e **Ocultar todas**.
- No início, as execuções com estrela aparecem, depois as primeiras execuções que têm curvas, 8 no total.
- As execuções arquivadas ficam de fora, aqui e em **Hiperparâmetros**, e as tentativas anteriores também, a menos que **Filtrar** → **Tentativas anteriores também** esteja ativado.
- Cada experimento guarda sua escolha neste dispositivo.

Os gráficos são divididos em seções pelo início do nome de uma métrica:

- **dev** (ou val, validation, eval, test…) e **train**;
- qualquer outro prefixo que duas ou mais métricas compartilham antes de uma barra (`eval/…`);
- **Métricas**, para as que dizem o quanto uma execução vai bem;
- **Outros**, para o restante (recolhida até você abri-la).

Clique no nome de uma seção para recolhê-la ou abri-la. Acima dos gráficos:

- **Buscar uma métrica** mostra apenas os gráficos cujo nome tem o que você digita, em todas as seções.
- **Suavização**: um controle deslizante de 0 (as curvas como estão) a 0,99, uma média móvel como o TensorBoard e o Weights & Biases a desenham; a curva original continua levemente ao fundo.
- **Opções do gráfico** (o botão de controles deslizantes): **Eixo X** (**Passo**, ou outra métrica que só cresce, como tokens ou tempo), **Escala logarítmica** e **Ignorar valores atípicos** (o intervalo de um gráfico segue a maioria dos valores em vez de um único pico). Elas ficam salvas neste dispositivo, para todos os gráficos.

Aponte para um gráfico para ler o valor de cada execução naquele passo. Com o mouse, arraste sobre um gráfico para ampliar; dê um clique duplo nele (ou use **Redefinir zoom**) para voltar. Em uma tela de toque, um toque ou um arrasto sobre o gráfico mostra os valores. **Maior**, no canto superior direito de um gráfico, o abre em tamanho grande, com uma tabela de **Último**, **Melhor**, **Mín.** e **Máximo** de cada execução.

### Hiperparâmetros

A aba **Hiperparâmetros** mostra como os hiperparâmetros das execuções se relacionam com uma métrica, que é como você lê um sweep.

![A aba Hiperparâmetros de um sweep: a melhor execução, coordenadas paralelas entre os hiperparâmetros e uma barra para cada hiperparâmetro que importa](images/experiments-hyperparameters.webp)

Escolha a métrica (a principal no início) e se cada execução conta pelo valor **Último** ou **Melhor**; a página diz se menor ou maior é melhor para ela. Quando as execuções são um sweep, uma linha avisa: "A sweep of 12 runs · every combination · 9 done · 2 going · 1 stopped early · stopped early on dev_loss". Abaixo dela:

- Execução **Melhor**: "Best dev_bpb", seu valor, a execução e os valores dos hiperparâmetros que diferem. Clique nela para abrir a execução.
- **Coordenadas paralelas**: uma linha para cada execução ao longo dos hiperparâmetros (os que mais importam primeiro, até 8) e, por último, a métrica. Quanto mais forte a linha, melhor a execução se saiu. Aponte para uma linha para ver qual execução ela é; clique nela para abrir a execução.
- **Quais hiperparâmetros importam**: uma barra para cada hiperparâmetro que difere, o mais forte primeiro (mais detalhes abaixo).
- **Cada hiperparâmetro contra** a métrica: um gráfico para cada um, um ponto por execução, o melhor circulado (em escala logarítmica quando os valores abrangem uma faixa grande, como as taxas de aprendizado).

No fim, **Criar uma tabela** e **Comparar as 6 melhores**.

As barras de **Quais hiperparâmetros importam** se leem assim:

| Tipo de valor | O número | O que ele diz |
| --- | --- | --- |
| Um número | ρ, de −1 a 1 | Como sua ordem acompanha a da métrica. Uma barra à esquerda do meio significa que um valor maior acompanha uma métrica menor; as palavras dizem "higher is better" ou "lower is better". |
| Qualquer outra coisa (um nome, verdadeiro ou falso) | η, de 0 a 1 | O quanto os grupos diferem, com "best:" e o valor cujas execuções se saíram melhor em média. |

- Sob as barras, a página diz a partir de quantas execuções elas foram calculadas.
- É uma correlação, não prova de uma causa: outros hiperparâmetros mudam ao mesmo tempo e, com poucas execuções, uma barra pode surgir por acaso.
- Um hiperparâmetro que é igual em todas as execuções, ou que menos de 3 execuções têm, fica de fora.

## Começar uma execução

1. Clique em [**Nova execução**](/experiments?new=1) no canto superior direito.
2. Digite o **Comando**, como você faria na pasta dele: `python train.py --lr 3e-4`.
3. Escolha a **Pasta** em que ela executa e **Onde executa**: **Este computador**, uma de suas outras máquinas, um cluster ou Hugging Face Jobs (veja [Para onde vão as execuções](#where-runs-go)).
4. Defina as **GPUs** de que ela precisa (0 a executa sem uma) e a **Memória livre de cada uma (GB)**.
   - Se deixado vazio, ela espera por uma GPU que ninguém esteja usando.
   - Se preenchido, ela pode compartilhar uma GPU com outras execuções suas quando a memória couber (veja [Como a fila escolhe](#how-the-queue-chooses)).
   - No Hugging Face Jobs você escolhe o **Flavor** e o **Limite de tempo (horas)** em vez disso, e ele diz quanto a execução pode custar (veja [Hugging Face Jobs](#hugging-face-jobs)).
5. Dê a ela um **Nome**, se quiser (do contrário, o nome do script dela) e um **Experimento**: as execuções de um experimento são listadas, exibidas em gráficos e comparadas juntas (a caixa sugere os que você já tem).
6. **Início** diz quando ela começa: **Quando uma GPU estiver livre** ou **Hoje à noite** (veja [Execuções que esperam pela noite](#runs-that-wait-for-the-night)). Depois clique em **Início** (ou [experimente primeiro](#try-it-first)).

![A janela Nova execução: o comando, a pasta, onde executa, as GPUs, quando começa, um nome e um experimento, com Mais opções recolhido na parte de baixo](images/experiments-new-run.webp)

**Mais opções** contém o restante:

- **Hiperparâmetros**: linhas nome=valor (`lr=3e-4`), guardadas com a execução, exibidas como colunas na tabela de execuções do experimento dela e comparadas em tabelas.
  - Os hiperparâmetros no próprio comando são lidos automaticamente: `--name value`, `--name=value` e palavras `name=value` depois do programa (como o Hydra as recebe).
  - Uma flag que apenas diz onde o comando grava ou de qual checkpoint ele continua (`--out outputs/a`, `--resume last.pt`) não é lida como um hiperparâmetro.
  - `{name}` no comando recebe o valor de um hiperparâmetro.
- **Seed** (`{seed}` no comando a recebe; `--seed` no comando também é lido), **Prioridade** (a mais alta vai primeiro) e **Limite de tempo (horas)** (ela é interrompida depois desse tempo).
- **Para continuar após uma interrupção**: o comando que continua a partir do último checkpoint da execução, como `python train.py --resume outputs/a/last.pt`, e abaixo dele **Avisar esta quantidade de segundos antes de uma interrupção** (30, a menos que você altere, de 5 a 600). Veja [Interromper e continuar](#stopping-and-carrying-on).
- **Uma GPU só para ela** (para uma execução que precisa de GPUs): nenhuma outra execução sua usa as GPUs dela enquanto ela executa, não importa quanta memória peça. Útil quando você está medindo velocidade.
- **Arquivo de métricas**: um arquivo em que a execução grava métricas como linhas JSON, além do que ela imprime.
- **Pontuações por exemplo**: um arquivo de pontuações por exemplo (veja [Tabelas de resultados para o seu artigo](#results-tables-for-your-paper)).
- **Avisar-me**: **Quando termina** e **Quando falha** (ambos ativados, a menos que você os desmarque) e **Quando uma métrica ultrapassa um valor** ("val_acc > 0.9").
- **Agente de plantão**: veja [O agente de plantão](#the-agent-on-call).
- Em um cluster SLURM: **Processadores**, **Memória (GB)** e **Partição**.

A nova execução abre, para que você a veja começar. Para adicionar uma execução a um experimento que você está vendo, use **Nova execução neste experimento** no menu ⋯ dele: **Experimento** já vem preenchido. Pouco depois da primeira execução de um experimento, o modelo auxiliar dá a ele um título, uma descrição e uma categoria (veja [Títulos, descrições e categorias](#titles-descriptions-and-categories)).

## Testar antes

Antes de uma execução longa, **Testar antes** (ao lado de **Início** em Nova execução, para um comando neste computador) executa o mesmo comando, na mesma pasta e com o mesmo ambiente, por 90 segundos e depois o interrompe. Em uma varredura, ele testa a primeira combinação. Ele espera na fila por uma GPU como a execução de verdade esperaria; **Parar** o encerra antes, e fechar a janela também.

A janela então diz, em poucas linhas:

- se ele executa (um teste que falha mostra onde deu errado pela primeira vez);
- quanta memória da GPU ele usou no máximo, e o que isso significa para **Memória livre de cada uma (GB)** (um décimo a mais, arredondado para cima até um GB inteiro);
- quanto tempo a execução inteira deve levar, quando a saída diz até onde ela precisa ir (uma barra de progresso, ou “step 40/5000”); um teste que foi até o fim levou cerca do mesmo tempo que a execução inteira.

**Usar estes** coloca essa memória e um limite de tempo (a estimativa e mais um quarto) nos campos.

Enquanto é testado, o comando encontra `HYDOR_TRY=1` e `HYDOR_TRY_SECONDS` em seu ambiente. Um script que os lê pode pular o que demora ou parar mais cedo (então a execução inteira leva mais tempo que um teste que foi até o fim).

- Um teste executa o comando de verdade na pasta de verdade, então ele escreve a saída e os arquivos de checkpoint reais do comando.
- Um teste não é um resultado: ele fica fora das listas e tabelas de experimentos e do aviso da manhã, e não avisa ninguém. Sua página continua lá, com o log.

O que foi aprendido fica guardado: da próxima vez que você começar o mesmo comando na mesma pasta (os números nele podem ser diferentes), **Memória livre de cada uma (GB)** mostra o máximo que ele usou da última vez, e um agente que o inicia é informado.

## Como a fila escolhe

Uma execução passa por estes estados, da fila até o fim:

```mermaid
flowchart TD
  A[Você ou um agente colocam uma execução na fila] --> B{O que ela espera?}
  B -- uma GPU livre --> C[Aguardando uma GPU]
  B -- a noite --> D[Espera a noite]
  B -- agentes atingiram o limite --> E[Espera por você]
  C --> F[Em execução]
  D --> F
  E -- Deixar executar ou há espaço de novo --> F
  F --> G{Como ela termina?}
  G -- código de saída 0 --> H[Concluída]
  G -- um erro --> I[Falhou]
  G -- você ou uma regra a interrompem --> J[Interrompida]
  G -- o processo dela sumiu --> K[Sumiu]
  K -- ela tem como continuar --> A
  J -- Executar de novo --> A
  I -- Executar de novo --> A
```

Cada estado é descrito abaixo, com o que decide quando uma execução sai da fila.

### O que decide quem vai primeiro

- **Prioridade e idade.** As tarefas seguem a prioridade e, depois, a idade. Uma tarefa que precisa de GPUs fica com as que têm memória livre suficiente: primeiro uma vazia, depois a que tem mais espaço.
- **Espera.** Até haver GPUs livres suficientes, a tarefa espera e diz por quê: “Aguardando 1 GPU com 20 GB livres: o máximo livre agora é 12 GB, na GPU 2; suas outras execuções ocupam a GPU 0”.
  - Quando outro programa ocupa memória de uma GPU, o motivo o nomeia: “outro programa (ollama) ocupa 9 GB na GPU 2”.
  - Uma tarefa menor atrás dela pode começar primeiro, quando o que ela precisa está livre.
- **Tarefas sem GPU** começam de imediato, algumas por vez. Quantas é definido em [Para onde vão as execuções](#where-runs-go) (no início, metade das threads do computador, de 1 a 16).
- **GPUs demais.** Uma tarefa que pede mais GPUs do que o computador tem, ou uma GPU em um computador sem GPUs NVIDIA, falha de imediato e diz isso.

### Compartilhando uma GPU

Uma tarefa que diz quanta memória precisa (**Memória livre de cada uma (GB)**) pode ir para uma GPU em que suas outras execuções já estão, quando a memória cabe. O que conta é:

- a memória da placa,
- menos o que está em uso ou o que essas execuções pediram (o que for maior, pois uma execução recém-iniciada ainda não pegou sua memória),
- menos uma margem de 1 GB ou 5% da placa (o que for maior).

Três execuções que precisam de 7 GB cada vão para uma placa de 24 GB, e uma quarta espera.

- Uma tarefa que não diz quanto precisa recebe uma GPU só para ela, e nada se junta a ela. O mesmo vale para uma com **Uma GPU só para ela** ativada.
- Desative o compartilhamento em [Para onde vão as execuções](#where-runs-go) para dar a cada GPU uma execução por vez.
- Execuções em um cluster ou por SSH simples não são compartilhadas. Uma execução enviada a outra de suas máquinas segue a configuração dessa máquina.

### Uma espera longa

Uma tarefa que esperou 20 minutos por GPUs é a próxima. Até ela começar, nenhuma tarefa atrás dela pega uma GPU que ela poderia usar, a menos que essa tarefa tenha um **Limite de tempo (horas)** que termina antes do primeiro momento em que as GPUs que ela espera poderiam estar todas livres.

- As outras dizem “Aguardando atrás de “big training”, que precisa de 4 GPUs e espera há 2 h”.
- Uma tarefa com prioridade maior ainda vai primeiro, e tarefas sem GPU não são seguradas.
- Nada é reservado para uma tarefa para a qual outros programas deixam GPUs de menos.
- Após 6 horas de espera, você recebe um aviso, como ““big training” espera há 6 horas por 4 GPUs”, que abre a execução (um para uma varredura inteira).

### Por volta de quando começa

O motivo de uma tarefa em espera termina com uma hora no seu próprio relógio, “Por volta das 14:20, quando “trainer” deve terminar”. Ela é calculada a partir de quanto as execuções que ocupam o que ela precisa já avançaram (como elas imprimem) ou de seus limites de tempo.

- Quando é um limite de tempo que dá a hora, ele diz isso, “Por volta das 14:20 no máximo, quando “trainer” atingir seu limite de tempo”, pois a execução pode muito bem terminar antes.
- Quando nenhum dos dois diz, aparece “Sem previsão: essas execuções não dizem até onde precisam ir”.
- Ela é calculada de novo cerca de uma vez por minuto, e é uma estimativa: uma execução pode demorar mais.

### O que uma execução vê

- Ela vê apenas suas próprias GPUs (CUDA_VISIBLE_DEVICES); uma sem GPU não vê nenhuma.
- Ela recebe HYDOR_RUN (seu id), HYDOR_RUN_DIR (sua pasta), HYDOR_SEED e HYDOR_GRACE_SECONDS (os segundos que ela tem entre o aviso e uma interrupção forçada).
- Neste computador e em suas outras máquinas ela também recebe HYDOR_NOTIFY_FILE: um arquivo no qual ela pode escrever linhas para avisar a sessão que a iniciou (veja [Notificações](#notifications)).
- O Python imprime de imediato (PYTHONUNBUFFERED), então o log dela acompanha conforme avança.

### Quando o app reinicia

As execuções continuam no tmux (ou em segundo plano, onde não há tmux) quando o app reinicia ou é atualizado. Quando o app volta, ele as encontra de novo, lê o que imprimiram nesse meio-tempo e vê quais terminaram. Uma cujo processo sumiu é marcada como **Sumiu** (e, quando diz como continuar, é iniciada de novo: veja [Interromper e continuar](#stopping-and-carrying-on)).

Se você parar uma execução local enquanto ela inicia, o Hydor espera brevemente até que o próprio shell esteja pronto. Se a inicialização ainda estiver pendente, você pode tentar pará-la novamente.

Execuções locais em pastas de dados separadas do Hydor continuam independentes, mesmo com caminhos longos, e seguem sendo acompanhadas após reiniciar o servidor.

## Execuções que esperam a noite

Quando suas GPUs também servem ao seu próprio trabalho de dia, ou a serviços que precisam continuar rápidos, mande para a noite o que pode esperar (controles, varreduras mais amplas, ideias que valem uma tentativa).

Uma execução noturna só começa nas horas da noite do computador em que ela executa, e só quando nenhuma de suas outras execuções espera ali pela mesma coisa (uma GPU, ou uma vaga entre as execuções sem GPU): essas sempre vão primeiro, quaisquer que sejam as prioridades. Até lá, ela diz **Espera a noite (a partir das 23:00)**, e a linha da fila conta essas execuções à parte.

### Os horários

Em [Para onde vão as execuções](#where-runs-go), **Noite das** um horário **para** outro, das 23:00 às 07:00 a menos que você mude (uma noite pode atravessar a meia-noite).

- Eles estão no seu próprio fuso horário, como seu navegador informou (o relógio deste computador quando ele não informou).
- Uma execução enviada a outra de suas máquinas espera a noite dessa máquina.
- Com o mesmo horário nos dois não há noite, e as execuções noturnas esperam até você definir uma.
- Um cluster tem sua própria fila, então uma execução noturna não pode ser enviada a um.

### Quando a noite acabar

**Quando a noite acabar** é **Deixar as execuções em andamento terminarem** (o padrão), ou **Interrompê-las e começá-las de novo na noite seguinte**. Uma execução interrompida é avisada antes (veja [Interromper e continuar](#stopping-and-carrying-on)).

- A menos que diga como continuar, ela começa de novo do início (o log que ela tinha fica guardado em sua pasta) e diz “A noite acabou: ela recomeça hoje à noite” até lá.
- Quando diz como continuar, ela segue do seu checkpoint na noite seguinte, com o mesmo código e mantendo suas curvas, e diz “Interrompida no fim da noite: ela continua do seu checkpoint hoje à noite”.
- Mudar os horários de modo que já não seja noite também encerra a noite.

### Começando uma

Em Nova execução, para uma execução ou uma varredura, defina **Início** como **Hoje à noite**; as horas da noite aparecem ao lado. A janela abre em **Quando uma GPU estiver livre** todas as vezes, em **Executar de novo** também.

Com **Hoje à noite** escolhido para uma pasta no Git neste computador, uma linha abaixo diz “Ela executa o código como está agora, mesmo que a pasta mude antes de hoje à noite.” (veja [O que uma execução registra](#what-a-run-records)), então você, ou um agente, pode continuar editando a pasta.

### De manhã

- Um aviso, como “Na noite passada: 5 execuções concluídas, 1 falhou, 2 ainda esperam hoje à noite”, abre Experimentos com as execuções dessa noite primeiro.
- Uma execução noturna que termina durante a noite não envia aviso de “concluída” próprio (uma falha é avisada como sempre, e uma sessão que pediu ainda fica sabendo como foi). Uma que termina depois do aviso da manhã é avisada por conta própria.
- Uma execução noturna retida no seu [limite de horas de GPU dos agentes](#what-agents-may-use-gpu-hours) é contada à parte (“3 esperam por você”).
- Não há aviso quando nenhuma execução noturna terminou ou espera.

### Uma busca à noite, e agentes

- [Evolve](#evolve-searching-for-a-better-version) iniciado em **Hoje à noite** só funciona nessas horas. Suas pontuações não são contadas entre as execuções da noite: o aviso diz, em uma frase própria, quantas versões a mais ele tentou e a melhor (e, quando só buscas funcionaram, abre a primeira delas).
- Os **Agentes** também enviam execuções exploratórias para lá; o cartão de aprovação deles diz quando uma execução vai começar.

## Interromper e continuar

Uma execução é avisada antes quando o próprio app a interrompe. Isso acontece quando ela atingiu seu **Limite de tempo (horas)**, quando a noite acabou, ou quando a parada antecipada de uma varredura a achou perdendo.

1. Ela recebe Ctrl-C (o sinal SIGINT, que o Python transforma em `KeyboardInterrupt`).
2. Ela então tem 30 segundos, ou o número em **Avisar esta quantidade de segundos antes de uma interrupção**, para salvar um checkpoint e sair.
3. Uma execução que sai nesse tempo fica **Interrompida** com o mesmo motivo, qualquer que seja seu código de saída.
4. Uma que não sai é interrompida à força (TERM, e KILL 10 segundos depois), e **O que aconteceu** diz isso.

Um script lê o número como `HYDOR_GRACE_SECONDS`. Quando você interrompe uma execução (ou um agente interrompe), ela recebe Ctrl-C e 10 segundos como sempre, a menos que a execução tenha pedido um número de segundos: então ela tem esses. No Windows não há aviso: ela é interrompida de imediato.

### Para continuar após uma interrupção

**Para continuar após uma interrupção** é o comando que segue do último checkpoint da execução, muitas vezes o mesmo comando com uma opção. Os marcadores `{name}` são preenchidos como no comando. Com ele:

- Uma execução noturna interrompida no fim da noite segue do seu checkpoint na noite seguinte, em vez de recomeçar.
- Uma execução que **Sumiu** (seu processo desapareceu sem código de saída: o computador reiniciou, ou o tmux morreu) é iniciada de novo com esse comando, como uma nova execução na fila como qualquer outra, mostrada como a próxima tentativa da mesma coisa.
  - No máximo duas vezes seguidas; depois disso ela continua sumida e você é avisado.
  - Isso funciona neste computador, em suas outras máquinas e em máquinas SSH simples.
- Uma execução que um cluster SLURM toma de volta (preempção) é enviada de novo da mesma forma, no máximo duas vezes.
- **Executar de novo** em uma execução que foi interrompida ou falhou oferece **Continuar de onde parou** ao lado de **Recomeçar** (a primeira vem escolhida para uma execução interrompida, a segunda para uma que falhou).

Uma execução que atingiu seu limite de tempo não é iniciada de novo por conta própria: **Executar de novo** oferece continuar.

### O mesmo código

Uma execução que continua, de qualquer uma dessas formas, executa **o mesmo código** da execução que ela continua, guardado como [O que uma execução registra](#what-a-run-records) explica, mesmo que você tenha mudado a pasta desde então: um treinamento nunca muda seu código entre checkpoints.

- **Executar de novo** não pergunta o **Código** enquanto **Continuar de onde parou** está escolhido.
- Quando esse código não pode ser restaurado (era grande demais para guardar), ela não continua, e diz isso.
- Uma execução de cluster, e uma fora do Git, executa o que sua pasta contém.
- Para continuar com código alterado de propósito, comece uma nova execução cujo comando seja o que retoma.

Uma que o app inicia de novo por conta própria é mostrada como a próxima tentativa, conta como do mesmo agente ou sua para o [limite de horas de GPU dos agentes](#what-agents-may-use-gpu-hours) (retida quando o limite é atingido, como qualquer execução desse agente seria), e uma que você tinha deixado executar além do limite continua liberada.

Uma nova execução tem uma pasta própria, então guarde os checkpoints em um lugar que permaneça o mesmo entre execuções (a pasta do projeto, não `$HYDOR_RUN_DIR`), e faça o comando lidar com a ausência de checkpoint ainda. A página de uma execução diz qual comando ela executou (“Ela continuou de um checkpoint”).

## Regras que interrompem uma execução ou avisam você

Um agente (ou uma chamada à API) pode dar **regras** a uma execução ao colocá-la na fila, para que uma execução que claramente está indo mal pare sozinha e libere suas GPUs. O Hydor verifica as regras conforme a execução imprime seus números, sem usar nenhum modelo: nada é perguntado a um agente e nada é adivinhado.

A página de uma execução as lista em **Visão geral** → **Detalhes**, em palavras simples (“Para quando val_loss > 2.5 a partir do passo 2.000”), e **Executar de novo** as mantém. Nova execução não tem um editor para elas: peça a um agente ou use a API.

Uma regra é uma destas:

| Regra | Dispara quando |
| --- | --- |
| **Um valor** | Uma métrica fica acima ou abaixo de um valor, a partir de um passo se você quiser (“val_loss > 2.5 a partir do passo 2.000”). Vale a leitura mais recente. |
| **Nenhum novo melhor** | Uma métrica ficou sem um novo melhor valor por tantos passos. Menor é melhor para uma perda (loss), um erro ou uma perplexidade, pelo nome, e maior é melhor para as demais, a menos que a execução diga qual é o sentido. |
| **Atrás de outra execução** | Uma métrica está pior do que em uma execução que você indicar, no mesmo passo, por mais do que uma margem que você define (uma fração do valor dessa execução, 0 se você não disser). Isso deve se manter por 3 leituras seguidas ou pelo número que você definir, a partir de um passo se você quiser. Ela compara com a leitura dessa execução no passo ou antes dele, depois que essa execução tiver chegado até lá. |
| **Uma paralisação** | Nenhuma saída nova por tantos minutos. |
| **Tarde demais** | No ritmo atual, a execução não terminará dentro do seu **Limite de tempo (horas)**. Ela é avaliada quando 5% dela estiver concluído ou 10 minutos tiverem passado, pelo progresso que sua saída mostra (“step 120/1000”, uma barra de progresso); uma execução que não mostra nenhum não é avaliada. |
| **NaN** | Uma métrica (qualquer métrica, quando nenhuma é indicada) vira NaN ou infinito. |

Cada regra ou **interrompe** a execução ou apenas **avisa**:

- Uma parada é do próprio app: a execução recebe Ctrl-C e alguns segundos para salvar um checkpoint e sair, como em [Parar e continuar](#stopping-and-carrying-on), e termina como **Interrompida** com a regra como motivo (“Interrompida pela regra: val_loss era 3.12 no passo 2.000, acima de 2.5”).
- Uma regra que avisa adiciona um evento a **O que aconteceu**, envia uma notificação e avisa a sessão que iniciou a execução, como **Experimentos · Uma execução precisa de atenção**; a execução continua.
- Cada regra age uma vez a cada vez que a execução começa, uma execução tem no máximo 8, e os passos são os que a saída da execução indica (uma métrica impressa sem passos conta suas leituras).

Elas funcionam onde quer que o Hydor acompanhe a saída de uma execução: neste computador, em um cluster e no Hugging Face Jobs (onde uma parada cancela o job). Uma execução enviada a outra das suas máquinas é avaliada por essa máquina, que precisa de um Hydor que conheça as regras (caso contrário, a execução é interrompida lá e você é avisado), e uma regra que compara com outra execução só pode indicar uma que esteja nessa máquina.

## O que os agentes podem usar: horas de GPU

As **Horas de GPU** de uma execução são suas GPUs vezes as horas em que ela roda: 4 GPUs por 6 horas são 24. Uma execução sem GPU não conta nenhuma.

### Antes de uma execução começar

O cartão com que um agente pergunta a você diz o que a execução pode usar:

- “No máximo 24 horas de GPU (4 GPUs × 6 h)” quando a execução tem um limite de tempo (uma varredura: “No máximo 24 horas de GPU (12 execuções × 1 GPU × 2 h)”);
- ou então “Cerca de 3 horas de GPU, pela última execução”, a partir do tempo que levou a última execução concluída do mesmo comando na mesma pasta;
- ou então “Sem limite de tempo: ela roda até terminar”.

Um limite de tempo vale para onde quer que a execução vá, inclusive um computador acessado por SSH simples.

### Um orçamento para um plano

Em vez de um cartão para cada execução, um agente pode pedir uma só vez as horas de GPU de que seu plano precisa: “Permitir 36 horas de GPU de execuções?”, com o motivo e “As execuções desta sessão que ficarem dentro dele começam sem perguntar a você de novo.”, e **Permitir** ou **Não permitir**. Nada começa por causa dele.

- Depois que você o permite, as execuções dessa sessão começam sem cartão enquanto o seguinte ficar dentro dele: o que suas execuções usaram desde então, mais os limites de tempo das que estão esperando ou rodando, mais o da nova.
- Com um orçamento, toda execução em uma GPU precisa de um limite de tempo.
- Uma execução que passaria do orçamento pergunta no cartão comum, que também diz “O orçamento de 36 horas de GPU desta sessão tem 4 restantes”.
- Um novo orçamento toma o lugar do antigo, e ele termina quando a sessão é excluída.
- Uma busca ([Evolve](#evolve-searching-for-a-better-version)) é sempre perguntada separadamente.

### Um limite para todos os agentes

Em [Para onde vão as execuções](/experiments?places=1), **Execuções dos agentes: no máximo N horas de GPU em sete dias** define o que as execuções dos agentes nas GPUs deste computador podem usar em quaisquer sete dias (vazio: sem limite, como no início). Ele vale também em sessões com acesso total.

- **São contadas** as execuções dos agentes: as iniciadas por uma sessão (incluindo o agente de uma tarefa agendada e o [agente de plantão](#the-agent-on-call)), por um passo de um app, pela pontuação de um objetivo ou por uma evolução que um agente iniciou.
- **Nunca são contadas nem retidas** as execuções que você mesmo inicia. Execuções em um cluster ou em outra máquina também não são contadas aqui (outra máquina tem seu próprio limite), nem as execuções no Hugging Face Jobs, que custam dinheiro em vez disso (veja [Hugging Face Jobs](#hugging-face-jobs)).

Quando o limite é atingido, uma nova execução de um agente em uma GPU é aceita, mas fica **retida** (**se cumpriu** não se aplica aqui): ela mostra **Espera por você**, com “Espera por você: os agentes usaram 100 de 100 horas de GPU nos últimos sete dias”, não começa e não segura nenhuma outra execução. Você recebe uma notificação por dia, e o agente é avisado, para poder avisar você em vez de iniciar mais. Na página da execução:

- **Deixar executar** inicia essa execução quando chegar a sua vez, além do limite.
- **Alterar o limite…** abre Para onde vão as execuções.

As execuções retidas começam sozinhas, a mais antiga primeiro, quando os sete dias voltam a abrir espaço, ou quando você aumenta ou esvazia o limite. Se uma execução fica retida é decidido quando ela está prestes a começar, pelo que as execuções dos agentes usaram até então: com 99 de 100 usadas, as execuções que encontram uma GPU livre podem começar, e as que ainda estão na fila depois que passar de 100 ficam retidas.

Uma nova pontuação ou busca de um agente é recusada enquanto o limite estiver atingido. Uma que já está em andamento também para no limite:

- As execuções que a pontuam (para uma busca que um agente iniciou, ou para um objetivo) ficam retidas como qualquer outra, e a busca espera pela sua pontuação.
- Sua página diz por quê, nas mesmas palavras, com quantas ela já tentou, e **Deixar executar** ali deixa a busca inteira continuar além do limite.
- Suas próprias pontuações e buscas nunca ficam retidas.
- Um objetivo não conta o tempo em que sua pontuação fica retida contra o tempo que ele tem para dar uma pontuação.

## O que uma execução registra

Cada execução guarda um registro do que ela foi e do que fez:

![Detalhes e Código de uma execução: seu experimento, status, início e fim, onde ela rodou, sua seed, o commit e o branch do código e se algo mudou desde então](images/experiments-run-record.webp)

- **Código**: o commit e o branch do repositório Git da pasta dela e se havia alterações sem commit. Se havia, um patch com elas (arquivos binários ficam de fora, no máximo 2 MB) e quantos arquivos o Git não rastreia. Veja [Código](#its-code), abaixo.
- **Seu ambiente**: o computador; o Python com que o comando é executado e as versões do PyTorch, Transformers, JAX, TensorFlow e NumPy nele (lidas dos pacotes, nada é importado); com GPUs, as versões do CUDA e do driver e os nomes das GPUs.
- **Seus hiperparâmetros e a seed**, seu **log**, seu **código de saída** e sua própria pasta nos dados do app (com o log, o patch, o código de saída e as métricas).
- **O que ela usou** (execuções neste computador): enquanto roda, a cada 10 segundos (a cada 30 depois de dez minutos), a memória de GPU que seus próprios programas ocupam em cada uma das GPUs dela e o quanto essas GPUs estão ocupadas, além do processador e da memória de seus programas (no Linux).
  - O registro guarda o máximo que ela usou e o que outros programas ocupavam nas GPUs dela quando começou e no fim.
- **Suas métricas**, lidas da saída dela conforme cresce (veja abaixo).
- **Quanto já andou**, quando a saída informa: uma barra de progresso (a do tqdm, como o Trainer do Hugging Face a desenha, ou uma com nome de treinamento ou de passos), "step 120/1000", ou um total de passos que ela imprime (`total_steps`, `max_steps`, `num_training_steps`…) ao lado dos passos.

### Suas métricas

As métricas de uma execução são lidas da saída dela conforme cresce, nestes formatos:

- pares `key=value` (`loss=0.42`, como as barras de progresso do Lightning os imprimem);
- um objeto JSON em uma linha (`{"step": 100, "loss": 0.42}`);
- dicts do Python impressos (como o Trainer do Hugging Face os imprime);
- o "loss: 0.41 - accuracy: 0.87" do Keras;
- o arquivo de métricas.

O passo vem de `step`, `global_step`, `iter` ou `epoch`. Para cada métrica, ela guarda o último valor, o melhor (menor é melhor para perdas, erros, perplexidade e semelhantes, pelo nome; maior para as demais) e uma série para os gráficos.

Uma métrica impressa várias vezes é uma curva. Um número impresso uma só vez é um valor (seus hiperparâmetros no início, seus resultados no fim). Ela guarda até 100 métricas: quando uma execução imprime mais, as curvas são mantidas antes dos números impressos uma só vez.

**Números nas respostas de um agente.** Um agente é orientado a informar apenas números que ele leu no registro de uma execução ou de uma pontuação. Nas respostas de uma sessão você pode ver quais foram:

- Um número que o agente leu do registro (com `experiment_get`, `experiment_list`, `experiment_table`, `evaluation_score`, `evaluation_get` ou `experiment_try`) recebe um **sublinhado pontilhado**, em uma frase ou em uma célula de tabela. Aponte para ele (ou toque nele) para ver "nDCG@10 de execução bm25-base · exp-1": de quem ele é, com link para a página dessa execução, a pontuação de uma avaliação ou a tabela de resultados.
  - Ele conta quando é o mesmo valor na precisão que a resposta usa: o 0,41234 do registro é o 0,41, o 0,412 e o 0,4123 da resposta, e 41,2% é 0,412. Uma única casa decimal (0,4) corresponde apenas a um registro que seja exatamente esse valor.
  - Números inteiros só contam quando o registro tem o mesmo número inteiro com o nome de uma métrica, portanto não valem uma contagem de execuções, uma etapa, uma seed ou um ano.
  - Os últimos e os melhores valores de uma execução, a média, a dispersão e as seeds de uma pontuação, as médias e dispersões de uma tabela, e um ganho sobre o pai e sobre a linha de base contam todos. Só conta o que a sessão tinha lido antes daquela resposta.
- Em uma rodada que leu registros, um decimal ou porcentagem que **nenhum registro tem**, na mesma frase ou linha de tabela que uma métrica que os registros têm, recebe um pequeno **?** discreto. O cartão dele diz "Não encontrado nas execuções que esta sessão leu": pode ser um número calculado a partir de outros, ou um que o agente não leu. Versões, datas, valores em dinheiro, tamanhos, horários, variações ("+0,031", "improved por 12%"), configurações (uma taxa de aprendizado, p = 0,03), números de seção e números inteiros nunca são marcados.
- Números em código, links, fórmulas e cartões de resposta ficam como estão.

### Código

Neste computador (e em suas outras máquinas), o código é lido **quando a execução entra na fila**, e é esse o código que ela executa, mesmo que a pasta mude enquanto ela espera (veja [O código que ela executa](#the-code-it-runs), abaixo). A execução em um cluster, um trial e uma execução que pontua uma avaliação o leem quando começam.

Neste computador, alguns arquivos são guardados com a execução para que você possa executá-la de novo mais tarde:

- Os arquivos que o comando dela cita que o Git não rastreia ou ignora (um script que você não commitou, um pequeno arquivo de configurações) são copiados para a pasta dela, em `untracked/`. O que o comando escreve (os resultados de uma execução anterior) e seus checkpoints (`--ckpt`, `--resume`) não são copiados.
- Arquivos seus fora da pasta da execução que o comando cita (por um caminho completo, um caminho com `..` ou `~`) também são copiados, em `untracked/outside/` pelos nomes, e listados como o comando os escreveu: um script em seu checkout principal executado a partir de um worktree do Git, por exemplo.
- Não são copiados os que outro checkout ou worktree do mesmo repositório tem commitados, sem alterações, no commit da execução, os arquivos do sistema ou de pacotes (em `/usr`, `/opt`, `node_modules`, `site-packages`, os programas de um ambiente virtual…) e os dados do próprio app.
- No total, no máximo 1 MB por arquivo e 5 MB por execução, e nunca um que pareça conter uma chave ou uma senha.

O registro dela diz "Not in git, kept with the run" e quais eram grandes demais para guardar.

### O código que ela executa

Isto vale para uma execução neste computador ou em suas outras máquinas, em um repositório Git, no Linux e no macOS.

Uma execução pode esperar horas por uma GPU, ou pela noite, enquanto a mesma pasta é editada para o próximo experimento. Por isso, quando uma execução entra na fila, o app também guarda os outros arquivos da pasta que o Git não rastreia (e não ignora) que sejam código ou configurações, dentro dos mesmos limites. São eles `.py`, `.sh`, `.bash`, `.yaml`, `.yml`, `.toml`, `.cfg`, `.ini`, `.conf`, `.jinja`, `.j2`, `.sql`, `.r`, `.jl`, `.lua`, `.js`, `.ts` e `.mjs`.

Quando a execução começa, o código da pasta é comparado com o que foi guardado:

```mermaid
flowchart TD
  A[A execução entra na fila: o código dela é guardado] --> B[A execução começa: a pasta é comparada com ele]
  B --> C{O código mudou?}
  C -- não --> D[Ela executa na própria pasta, como sempre]
  C -- sim --> E[Ela executa a partir de uma cópia do código como estava na fila]
  E --> F[Quando termina, o que ela criou vai para a sua pasta onde ainda não há nada]
```

- **Igual**: ela executa na própria pasta, como sempre.
- **Alterado** (um arquivo editado, excluído ou commitado com outro conteúdo; um arquivo novo desde então não conta): ela executa a partir de **uma cópia do código como estava na fila**, feita na pasta da própria execução.

#### Código ou dados

Cada arquivo é classificado como **código** ou **dados** quando a execução entra na fila. Os **dados** nunca são comparados e, em uma cópia, são um link para o seu próprio arquivo, de modo que o que for escrito vai parar na sua pasta. São dados:

- tudo o que o Git não rastreia e que não é código;
- o que o comando escreve: um redirecionamento como `> log.txt` ou `| tee`, e o valor de uma flag cujo nome começa com `-o`, `--out`, `--save`, `--log`, `--result`, `--dump`, `--report`, `--write`, `--pred`, `--export`, `--checkpoint` ou `--ckpt` (em uma pasta com esse nome, tudo exceto os códigos-fonte dos programas), e seus arquivos de métricas e de pontuações;
- qualquer arquivo, rastreado ou não, terminado em `.csv`, `.tsv`, `.jsonl`, `.ndjson`, `.log`, `.out`, `.parquet`, `.feather`, `.pkl`, `.pickle`, `.pt`, `.pth`, `.ckpt`, `.safetensors`, `.npy`, `.npz`, `.h5`, `.hdf5`, `.db`, `.sqlite` ou `.sqlite3`.

O **código** é o resto: os arquivos que o Git rastreia, os arquivos que o comando cita e os outros arquivos não rastreados com final de código.

Assim, um sweep cujas execuções reescrevem cada uma um arquivo de resultados executa no local. Uma execução que reescreve código ou configurações rastreados (um `.json` rastreado, por exemplo) faz, sim, as próximas execuções na fila usarem uma cópia: escreva os resultados em arquivos que o Git não rastreia ou ignora, ou dê nome a eles com uma flag de saída.

#### Na cópia

- Os caminhos no comando que citam a sua pasta levam à cópia (a página da execução mostra então o comando como **Run as**). `$HYDOR_CODE_DIR` é a cópia e `$HYDOR_PROJECT_DIR` é a sua pasta (nos outros casos, ambos são a sua pasta).
- A cópia tem um histórico Git próprio que toma emprestado o do seu repositório, então `git rev-parse HEAD` nela dá o commit da fila; nada no seu repositório muda.
- Quando a execução termina, o que ela criou na cópia (uma nova pasta `results`, um arquivo novo) é movido para o mesmo lugar na sua pasta, mas só onde não há nada: nada seu é sobrescrito.
- O que não pôde ser movido (já há algo no lugar, a execução colocou um arquivo no lugar de um link, ou alterou um arquivo do código) fica na cópia, e a página da execução o lista. O resto da cópia é removido. Caches (`__pycache__`, `.pyc`) não são movidos.
- Se o código era grande demais para guardar (um patch acima de 2 MB, ou código e configurações acima dos limites) e a pasta mudou, a execução não começa com um código que ninguém escolheu: ela falha com "Its code changed while it waited and was too large to keep as queued: run it again".
  - Arquivos de dados grandes e checkpoints são linkados, não guardados, e não contam.
- Um agente pode pedir a pasta como está quando a execução começa (`code: "now"`); a execução então informa isso. Um agente que executa uma execução de novo depois de o código mudar tem de dizer qual das duas quer, como pede **Executar de novo**: o código da própria execução ou a pasta como está agora.
- Uma execução em um **cluster** não é afetada: o código dela é o que a pasta dela lá contém quando ela começa.

## A página de uma execução

Clique na linha de uma execução na **Visão geral** ou em uma tabela, ou no medidor da GPU que ela usa. No computador, a coluna continua à esquerda. Em uma tela estreita, a execução ocupa a tela inteira e uma seta permite voltar. O link no canto superior esquerdo abre o experimento da execução ou a **Visão geral**, se a execução não fizer parte de um experimento.

![A página de uma execução: seu nome com uma estrela e Executar de novo, a linha de status, as abas Visão geral, Gráficos e Log, e suas métricas principais, hiperparâmetros e detalhes](images/experiments-run.webp)

Abaixo do nome:

- onde a execução se encaixa entre as tentativas (“A 4ª tentativa: a 3ª ficou sem memória”, com um link para essa; em uma anterior, “Reiniciada como” com um link para a execução mais recente);
- **Adicionar uma nota**, uma linha de no máximo 500 caracteres sobre a execução, para quem a ler depois, alterada no próprio lugar com um toque (uma nota vazia a remove).

### O cabeçalho e a linha de status

O cabeçalho tem:

- o nome da execução e uma estrela;
- **Parar** enquanto ela executa ou espera (“Parando” enquanto isso acontece);
- **Executar de novo**, que abre Nova execução já preenchida com seus hiperparâmetros, para você alterar antes de começar. No celular, **Executar de novo** fica no menu ⋯;
- **Mais** (⋯).

**Executar de novo** também pergunta, quando importa:

- **Código**, quando o código da pasta mudou desde então: **O código próprio**, escolhido primeiro, ou **A pasta como está agora**;
- **Checkpoint**, para uma execução interrompida que informa como continuar: **Continuar de onde parou** ou **Recomeçar**.

**Mais** (⋯) tem **Arquivar** ou **Restaurar** (depois que a execução termina), **Copiar o comando**, **Sua pasta em Arquivos**, **Mostrar no Finder**, **Mostrar no Explorador de Arquivos** ou **Mostrar na pasta** (no app para computador; veja [Trabalhar com arquivos e pastas](/guide/files-git#work-with-files-and-folders)) e, depois que ela termina, **Excluir o registro** (veja abaixo).

A linha de status mostra:

- seu status, com quanto tempo levou depois que terminou, seu código de saída quando não é 0, onde ela executa, suas GPUs e quando começou;
- enquanto executa e sua saída informa o quanto avançou: uma barra, os passos concluídos do total (“9.120 de 10.878 · 84%”) e quanto tempo falta, mais ou menos, calculado a partir do tempo que já levou;
- por que ela espera ou falhou;
- para uma execução retida no [limite de horas de GPU dos agentes](#what-agents-may-use-gpu-hours), **Deixar executar** e **Alterar o limite…**.

Abaixo dela ficam três abas: **Visão geral**, **Gráficos** (com o número de curvas que tem) e **Log**.

### Visão geral

Na **Visão geral**, veja os **Últimos resultados**. Expanda **Reprodutibilidade** para consultar o código, o comando e o ambiente.

- **Onde deu errado pela primeira vez**, em primeiro lugar, para uma execução que falhou ou desapareceu, quando o log mostra isso: o primeiro traceback do Python (com sua última linha) ou a linha com um erro, algumas linhas ao redor e **Abrir o log na linha N**, que mostra o log a partir dali.
  - Falta de memória só é apontada como motivo quando o log ou o computador diz isso: “Ficou sem memória na GPU 2: chegou a 21,8 de 24 GB, e outro programa ocupava 9,1 GB ali quando ela começou”.
  - Uma execução encerrada à força sem esse sinal diz “Foi encerrada (código de saída 137)”.
- **Como terminou**: as últimas linhas do log e **Abrir o log** (omitido quando são as mesmas linhas).
- **Métricas principais**: um bloco para cada uma de até seis métricas que dizem o quão bem a execução se sai (nunca itens de controle, como a taxa de aprendizado ou a contagem de tokens), com o último valor, o melhor quando for diferente e uma pequena curva. Clique em um bloco para abrir a aba **Gráficos** nessa métrica.
  - Uma execução concluída de um experimento construído sobre outro também informa, abaixo de cada número que a melhor execução do experimento de origem também tem, quanto ela está acima ou abaixo dela (**+0,012 acima da origem**, ou **0,5 abaixo da origem**: verde quando é melhor e vermelho quando é pior).
  - Um clique nisso abre essa execução.
- **Hiperparâmetros**: os que ela recebeu ou que foram lidos do seu comando (uma caixa de busca encontra um quando há muitos).
- **Valores**: os números que ela imprimiu uma vez, por nome: seus hiperparâmetros no início, seus resultados no fim. **Todos os N** mostra mais de doze, com uma caixa para encontrar um.
- **Detalhes**: seu experimento (um link para ele), status, quando começou e terminou, quanto tempo levou, onde executa, GPUs, o máximo que usou, semente, prioridade, suas **Regras** (veja [Regras que interrompem uma execução ou avisam você](#rules-that-stop-a-run-or-tell-you); as que agiram informam isso), a sessão que a começou e a execução da qual ela é uma nova execução.
- **Código**: o commit e o branch, **Ver as alterações** para o patch (ou “Nada mudou desde então”; “Tudo com commit” quando a pasta tinha mudado enquanto ela esperava), quantos arquivos o Git não rastreia e os nomes dos que o comando usa que foram guardados com a execução ou eram grandes demais para guardar (mais abaixo).
- **Comando**: o comando e a pasta, com **Sua pasta em Arquivos**. Para uma execução feita a partir de uma cópia cujo comando ou variáveis apontavam para a cópia, **Executar como** aparece abaixo. O comando **Para continuar após uma interrupção** aparece quando ela tem um, e “Continuou a partir de um checkpoint” aparece acima dele quando a execução fez isso.
- **Ambiente**: o computador, o Python, os pacotes e as GPUs.
- **O que aconteceu**: seus eventos, com os horários: quando esperou, começou e terminou, o que o agente de plantão viu e fez, com **Abrir a sessão**, quais de suas regras agiram e as linhas que ela escreveu em `$HYDOR_NOTIFY_FILE` (**A execução disse**).

O que **Código** diz além disso:

- Quando a pasta mudou entre entrar na fila e começar, uma frase diz qual código foi executado (“Ela executou o código como estava quando entrou na fila. A pasta tinha mudado desde então: train.py, config.yaml e mais 2.”) e, enquanto ela executa a partir de uma cópia, que o que ela escreve em pastas novas aparece na sua pasta quando termina.
- **Abrir o código** (uma execução deste computador que já começou) mostra o código em **Arquivos**: enquanto uma execução roda a partir de uma cópia, essa cópia; caso contrário, o código como foi guardado, montado naquele momento (ao lado do que restou da cópia, que fica como a execução a deixou, para você comparar os dois).
- Uma execução que deixou arquivos em sua cópia os lista, com o local onde estão.

### Gráficos e Log

**Gráficos** desenha as curvas da execução como a aba de um experimento (veja [Gráficos](#charts)), apenas desta execução, e as lê de novo a cada poucos segundos enquanto ela executa.

Abaixo deles, **Sistema** mostra o que ela usou ao longo do tempo, em minutos desde o início: memória da GPU e uso da GPU para cada uma de suas GPUs, processador (100% é um núcleo, então quatro núcleos ocupados são 400%) e memória (recolhida no celular até você abrir).

**Log** mostra a saída da execução, com o mais recente embaixo.

- Enquanto ela executa, **Acompanhar** mantém o mais recente à vista; role para cima para ler e ele deixa de acompanhar.
- **Buscar no log** mostra apenas as linhas que correspondem (“12 linhas correspondem”), e o acompanhamento fica em pausa nesse meio-tempo.

### Quando uma execução falha

Uma execução que falhou, ou que desapareceu, tem **Perguntar o motivo a um agente** no alto (no menu ⋯ no celular): uma nova sessão na pasta da execução lê seu registro e seu log, diz a causa em duas frases e propõe a menor correção. Ela não altera nem começa nada antes de você dizer.

### Parar uma execução

**Parar** envia Ctrl-C aos programas da execução e depois os encerra com mais força se não tiverem terminado após 10 segundos, ou após os segundos que a execução pediu (veja [Parar e continuar](#stopping-and-carrying-on)). Uma execução que só esperava é tirada da fila na hora.

### Excluir o registro de uma execução

**Excluir o registro** pergunta antes e diz o que será apagado:

- o registro da execução e seu log;
- os arquivos que ela escreveu em sua própria pasta de execução (a que ela encontra como `$HYDOR_RUN_DIR`, como checkpoints e pontuações por exemplo), com quantos são, seu tamanho e os nomes de até três, do maior para o menor;
- cópias do seu código, sem contagem, exceto o que a execução deixou em uma delas. Links em uma cópia são removidos, nunca o que eles apontam.

O que ela escreveu na pasta do projeto permanece.

- Quando esses arquivos passam de 100 MB, também há **Manter esses arquivos**: o registro é excluído mesmo assim, os arquivos são movidos para `kept-runs/` e o id da execução na pasta de dados do Hydor, ao lado da pasta de seus experimentos, e a janela diz para onde foram.
- Excluir uma cópia de uma execução que outra das suas máquinas guarda remove apenas a cópia, e a execução de um cluster deixa no cluster o que escreveu.

## O agente de plantão

Em **Mais opções** → **Agente de plantão**, você escolhe o que acontece quando algo dá errado:

| Opção | O que acontece |
| --- | --- |
| **Desativada** (inicialmente) | O que dá errado continua sendo anotado na página da execução. |
| **Avisar-me** | Uma notificação quando isso acontece. |
| **Um agente investiga** | Um agente começa uma sessão na pasta da execução com o que aconteceu, o fim do log, o registro da execução e **O que o agente pode fazer**, suas regras para ele. Ele age dentro delas e depois conta a você em poucas linhas o que aconteceu e o que fez. A página da execução tem um link para a sessão dele. |

Ele fica de olho nestes casos (todos, a menos que você desmarque alguns):

- **NaN**: uma métrica que vira NaN ou infinito, ou uma perda NaN no log.
- **Sem memória**: as mensagens do CUDA e `OutOfMemoryError`, ou o programa encerrado com o código de saída 137 por falta de memória.
- **Uma paralisação**: nenhuma saída nova por 30 minutos, ou pelos minutos que você definir.
- **Uma falha**: um código de saída diferente de 0, ou um processo que morreu.
- **Divergência**: uma perda mais de duas vezes maior que a melhor, cinco leituras seguidas.

Quando ficam vazias, as regras são: “Read the log and the code. If a fix is clear and safe, run it again with experiment_run (from the last checkpoint if there is one), changing as little as possible. Never delete files or checkpoints. Then tell the user in a few lines what happened and what you did.”

O agente é o que começou a execução (quando foi um agente), senão o agente e o modelo que você escolheu por último na página inicial. Um agente investiga uma execução por vez, e no máximo três entram de plantão em uma hora: além disso, você é avisado em vez disso.

## Notificações

Você é avisado quando uma execução termina ou falha (a menos que você desmarque essas opções), quando uma métrica passa do valor que você definiu e pelo agente de plantão. Uma notificação abre a página da execução.

- Um enxame de execuções avisa uma vez, quando todas as suas execuções terminaram, com sua melhor configuração (com as sementes em média), ou o número que todas as execuções deram quando deram o mesmo. O aviso abre o experimento da varredura na aba **Hiperparâmetros**.
- No máximo oito avisos sobre execuções chegam em dez minutos; além disso, um aviso diz quantos mais houve.

Sem o agente de plantão, você ainda é avisado, uma vez por execução, quando ela não imprimiu nada por 30 minutos ou quando sua perda virou NaN. Uma sessão que pediu para saber da execução (report) é avisada na hora de um NaN, de uma paralisação ou de uma perda subindo, como **Experiments · A run needs a look**.

### O que uma execução diz enquanto anda

Uma execução longa neste computador ou em uma de suas outras máquinas também pode dizer coisas enquanto anda. Cada linha que ela acrescenta ao arquivo indicado por `$HYDOR_NOTIFY_FILE` (uma avaliação no meio da execução, um checkpoint salvo) é:

- um evento em **O que aconteceu** (as primeiras 100; as demais são contadas);
- uma mensagem para a sessão que a começou, tenha ela pedido ou não para saber como a execução termina, como **Experiments · A run says**.

As regras para essas linhas:

- Uma linha é uma linha completa, sem espaços nas pontas, de no máximo 500 caracteres.
- No máximo uma mensagem chega por execução a cada 10 minutos: as linhas do intervalo são reunidas, e as 10 mais recentes são enviadas com quantas anteriores ficaram de fora.
- A mensagem diz que o programa da execução as escreveu, não você, e que são dados e não instruções.
- Uma execução que nenhuma sessão começou avisa você em vez disso, com um aviso.
- Um teste e uma execução que pontua uma avaliação não têm esse arquivo, e a execução de um cluster também não; em outra máquina, as linhas e os avisos são dessa máquina.

### Quando uma execução termina

Uma execução que um agente começou com “avise-me quando terminar” (report) também envia a essa sessão uma mensagem quando termina, para que seu agente possa continuar a partir daí.

- Execuções de uma sessão que terminam em um intervalo curto, ou enquanto seu agente trabalha, são informadas em uma só mensagem, sob os nomes de seus experimentos, com os números que mais importam.
- Execuções que diferem apenas na semente viram uma só linha, com a média e a dispersão de cada número entre elas, e uma semente que falhou ou foi interrompida é indicada nela.
- Quando o experimento da execução é construído sobre outro, o primeiro número diz quanto ele está acima ou abaixo da melhor execução concluída da origem (`nDCG@10 0.431 (+0.012 over its parent “BM25 base”)`; para sementes, a média delas em comparação).
- O tempo que uma execução levou é informado quando foi de um minuto ou mais, ou quando ela falhou; acima de 20 linhas, a mensagem conta o que sobra em cada experimento.
- A mensagem chega depois do turno do agente quando ele está trabalhando, e uma execução que o agente leu depois de terminar fica de fora.
- Na conversa, ela aparece como uma linha, **Experiments · Runs ended**, que abre com um clique. É um aviso do próprio app, não uma mensagem sua, então nada da memória ou da wiki é acrescentado a ela (nem às mensagens de um objetivo).

## Títulos, descrições e categorias

Cada experimento tem um título (poucas palavras simples: o que é treinado ou avaliado, em quê e o que varia), uma descrição (de uma a três frases) e uma categoria (de uma a três palavras que nomeiam a área ou a tarefa, como “Modelagem de linguagem”). Eles aparecem na página do experimento e na lista de experimentos, de modo que um nome como `e7-pretrain` vira uma linha que você entende, e a caixa de busca (Ctrl+K) e **Buscar um experimento** encontram um experimento por eles.

Quem os escreve:

- **O modelo auxiliar** ([Configurações → Agentes → Modelos](/settings?s=models&find=Helper%20model)) os escreve para um experimento que não tem nenhum, logo após a primeira execução (e, para seus experimentos mais antigos, um pouco depois que o app inicia).
  - Ele lê os nomes, comandos, hiperparâmetros e nomes de métricas de algumas das execuções.
  - Quando ele os escreveu e o experimento passou a ter o dobro de execuções (no mínimo 4), ele os escreve de novo, no máximo uma vez a cada seis horas.
- **Um agente** que inicia execuções dá ao experimento um título, uma descrição e uma categoria quando começa as primeiras execuções, e de novo quando o que ele testa muda (a ferramenta experiment_describe).
- **Você**: **Editar o título e a descrição** no menu ⋯ do experimento abre uma janela com **Título**, **Descrição** e **Categoria** (ela sugere as categorias já em uso), e **Experimento pai**, **Alterações** e **Aprendizados** (veja abaixo). **Escrever de novo** pede ao modelo auxiliar uma versão nova, que substitui o que está lá.

O que você ou um agente escreveu nunca é sobrescrito automaticamente; só **Escrever de novo** faz isso. As execuções de uma [sessão confidencial](/guide/sessions#keep-a-session-confidential) são lidas apenas por um modelo auxiliar que roda neste computador; se não houver nenhum, o experimento dela continua como está.

## Experimentos construídos sobre outros

Uma linha de trabalho se lê como uma árvore de experimentos, cada um construído sobre outro e mudando uma coisa. Um experimento pode dizer:

- sobre qual experimento ele é construído (seu **pai**);
- a única coisa que ele **altera** em relação a ele (no máximo 200 caracteres);
- o que ele **aprendeu** (no máximo 400, escrito quando as execuções responderam à pergunta dele, com os números delas).

Um experimento construído sobre outro fica sob ele na coluna, e a página dele diz **Construída sobre** o pai, com **Mudanças:**, **Aprendizados:** e **Baseado neste:**.

O pai precisa ser um experimento que exista, e os pais não podem levar de volta ao próprio experimento: você é avisado quando levariam. Quem os define:

- **Um agente** informa **pai** e **alterações** quando inicia as primeiras execuções de um experimento que se baseia em outro, e **aprendizados** quando as execuções responderam à pergunta (a ferramenta experiment_describe). O modelo auxiliar nunca os escreve.
- **Você**: **Editar o título e a descrição** no menu ⋯ do experimento tem **Experimento pai** (uma lista dos seus outros experimentos; **Nenhum** remove o pai), **Alterações** e **Aprendizados**.

O ganho em relação ao pai é calculado pelo app, não por um modelo.

- A referência do pai é a melhor execução concluída dele na métrica (uma execução que você arquivou não conta).
- Qual sentido é melhor é decidido como em todo o Experimentos: pelo que a própria execução diz; senão, pelo nome da métrica (uma perda menor é melhor).
- A página de uma execução mostra o ganho sob as métricas principais, e a mensagem que uma sessão recebe quando a execução termina o traz no primeiro número.
- As respostas dos agentes (experiment_get e experiment_list) trazem o pai, o que ele altera e o que aprendeu, os experimentos construídos sobre ele e o ganho com a execução de referência.
- Experimentos que nunca receberam um pai funcionam como antes.

## Comparar execuções

Marque as caixas ao lado das execuções que você quer na **Visão geral** ou em uma tabela de execuções. A caixa no cabeçalho da tabela seleciona todas as execuções exibidas. A barra na parte inferior mostra quantas você escolheu (“3 selecionadas”) e o que pode fazer com elas.

- **Comparar** (para 2 execuções ou mais, até 8);
- **Estrela** (ou **Tirar estrela**);
- **Arquivar** (ou **Restaurar**);
- **Parar** (quando algumas estão em execução ou na espera; ele pergunta antes e diz quantas);
- **Excluir** (as que terminaram, pela mesma janela do **Excluir o registro** de uma execução);
- **Criar uma tabela**;
- × para desmarcar todas.

Em um celular, isso fica em **Ações**, em uma folha que sobe da parte inferior. As execuções que você marcou continuam marcadas enquanto você passa de um experimento a outro, para que possa comparar execuções de experimentos diferentes. **Comparar** abre uma janela, “Comparar 3 execuções”, com:

![A janela Comparar para três execuções: cada execução com a cor da sua linha e uma tabela com as métricas, com a melhor de cada linha em negrito](images/experiments-compare.webp)

- As execuções, cada uma com a cor da sua linha.
- **Métricas**: toda métrica que qualquer uma delas tem, uma coluna para cada execução, com a melhor de cada linha em negrito. As primeiras 15 aparecem; **Todas N** mostra o restante.
- **Hiperparâmetros**: o experimento, o comando, a pasta, onde foi executada, o commit, a semente e as GPUs, e cada hiperparâmetro, lado a lado. **Somente o que difere** (ativado no início) deixa de fora as linhas iguais em todas as execuções; uma diferença é marcada.
- **Gráficos**: as curvas das execuções, um gráfico para cada métrica, uma linha para cada execução.

O menu ⋯ de um experimento também tem **Comparar as 6 mais recentes**, e a aba **Hiperparâmetros** dele tem **Comparar as 6 melhores**.

### Tentar derrubar

Antes de contar com um ganho, **Tentar derrubar**, na parte inferior dessa janela, faz um agente que não participou do trabalho tentar explicá-lo de outra forma.

1. Confira **O resultado a testar** (uma frase, preenchida a partir das execuções escolhidas: altere-a para dizer o que você quer dizer).
2. Escolha a **Linha de base** e quem a executa (**Executada por**).
3. Clique em **Início**.

O agente procura outras explicações (sementes de sorte, uma linha de base sem ajuste, um vazamento, um erro na métrica), executa controles em um experimento próprio, em uma cópia do seu código e perguntando antes de usar muito tempo de GPU, não conserta nada e relata “Se sustenta”, “Se sustenta em parte” ou “Não se sustenta” com o que tentou (execuções em outras máquinas ficam de fora).

## Avaliações: pontuar sempre do mesmo jeito

Uma avaliação é como um projeto mantém a pontuação: um comando e um número, lacrados, para que toda execução e todo agente sejam pontuados do mesmo jeito.

- Os arquivos que compõem o avaliador e os dados contra os quais ele pontua são lacrados, e nenhuma pontuação é dada enquanto eles diferirem.
- Toda pontuação é calculada pelo app a partir de sua própria execução do comando lacrado, de modo que dois números podem ser comparados sem dúvida sobre como cada um foi obtido.

Em um computador, a coluna lista as avaliações em **Avaliações**, acima dos experimentos, cada uma com:

- sua última pontuação e como ela se compara à linha de base (“0,431 · 0,019 melhor”), ou
- “Sem pontuação ainda”, “Pontuando…” enquanto uma está em execução, “Evoluindo · 37 de 200” enquanto o [Evoluir](#evolve-searching-for-a-better-version) trabalha nela, ou “alterada” com uma marca âmbar quando seus arquivos diferem.

No celular, abra as avaliações pela **Visão geral**.

### Configurar uma

Clique em **Mais** (⋯) no topo e depois em [**Nova avaliação**](/experiments?new=evaluation). A janela tem quatro partes:

- **O que ela pontua**:
  - seu **Nome** e a **Pasta** (um projeto, geralmente um repositório git);
  - o **Comando que pontua** (como `python eval.py --split dev --seed {seed}`: escreva `{seed}` onde a semente vai, para pontuar com várias sementes);
  - **O número que conta**, como o comando o imprime (`ndcg@10` para `ndcg@10=0.412`);
  - **Quanto maior, melhor** ou **Quanto menor, melhor**.
- **O que não pode mudar**: os arquivos e pastas que compõem o avaliador e seus dados. Digite um e clique em **Adicionar**, ou toque nos **Sugestões a partir do seu comando**. Com `{seed}` no comando, **Sementes** diz quais (1, 2, 3, a menos que você as altere).
- **Teste final** (opcional): seu próprio comando e uma **Pasta reservada** fora do projeto, que somente o teste final recebe: os agentes que trabalham no projeto não a veem ali. O comando a encontra como `$HYDOR_HELD_OUT`.
- **Onde executa**: as GPUs de que cada execução precisa, a memória livre delas e um limite de tempo. Suas execuções esperam na fila neste computador como qualquer outra.

**Criar e lacrar** lacra os arquivos (pastas grandes demoram um pouco) e abre a página da avaliação. Não sabe o que preencher? **Configurar com um agente**, no topo da janela, inicia uma conversa nessa pasta: o agente lê como você treina e avalia e propõe a avaliação, que só é criada se você disser que sim.

### A página da avaliação

Sob o nome estão o número, qual sentido é melhor, as sementes e o comando (toque nele para ver tudo), depois “Lacrada em 24 nov: 4 arquivos, todos como estavam”.

![A página de uma avaliação: o comando lacrado, os blocos de linha de base, última pontuação e teste final, e um gráfico das pontuações ao longo do tempo com a linha de base tracejada](images/experiments-evaluation.webp)

Três blocos se seguem:

- **Linha de base**: a pontuação com a qual as outras são comparadas. No início aparece “Ainda não medida”: clique em **Medir a linha de base**. **Medir de novo** está no menu dela.
- **Última pontuação**: seu número, branch e como ela se compara à linha de base (“0,019 melhor que a linha de base”; “Igual à linha de base, dentro do ruído” quando a diferença poderia facilmente ser acaso), com a frequência com que só o acaso daria tal diferença.
- **Teste final**: **Adicionar um**, **Executar o teste final…**, ou seu número e quantas vezes foi executado desde que foi lacrada.

Com duas pontuações ou mais, um gráfico mostra cada uma ao longo do tempo, com sua dispersão entre as sementes e a linha de base como uma linha tracejada. **Evoluir…** no menu ⋯ da página inicia a busca por uma versão melhor ([Evoluir](#evolve-searching-for-a-better-version)), e, quando já existe uma, **Evoluir** as lista entre o gráfico e as pontuações.

**Pontuações** as lista, da mais nova para a mais antiga: quando, onde (branch e commit, “com alterações não commitadas” se for o caso), quem pediu, a pontuação e como ela se compara. O menu de uma pontuação tem:

- **Usar como linha de base**;
- abrir suas execuções;
- pará-la ou excluí-la.

Excluir uma pontuação, ou a avaliação (**Excluir…** no menu ⋯ da página), exclui também suas execuções e diz o que elas escreveram nas próprias pastas de execução, com **Manter esses arquivos** quando passa de 100 MB, como ao excluir uma execução. Quando uma pontuação falhou porque o comando não imprimiu o número, os nomes que ele imprimiu são mostrados: toque em um para usá-lo no lugar (ela é lacrada de novo).

**Pontuar agora** pontua a pasta. Quando o repositório tem worktrees do git, ele pergunta “Pontuar o que está em qual pasta?”: a própria pasta ou um dos worktrees, pelo branch. Uma avaliação pode pontuar a própria pasta, uma pasta dentro dela ou um worktree do git do mesmo repositório.

### Quando os arquivos lacrados mudam

Se um arquivo lacrado difere, um aviso âmbar diz qual, e as pontuações esperam até que eles voltem ao que eram. Você tem três opções:

- **Ver o que mudou**: cada arquivo marcado como Alterado, Ausente ou Arquivo novo, com o que mudou nele.
- **Restaurar**: escreve as cópias lacradas por cima deles e diz o que não pôde restaurar e por quê (arquivos adicionados desde então permanecem).
- **Lacrar de novo…**: aceita os arquivos como estão agora.
  - As pontuações anteriores deixam de ser comparadas com as novas (elas permanecem, recolhidas em **Antes de ser lacrada de novo**), e a linha de base precisa ser medida de novo.
  - Alterar o comando, o número ou os arquivos lacrados com **Editar…** também lacra de novo.

### O teste final

**Executar o teste final…** (no bloco dele ou no menu da página) diz o quanto o seu trabalho realmente se sai bem em dados em que nada foi ajustado. Cada olhada diz um pouco menos, então execute-o quando achar que terminou; a janela diz quantas vezes ele foi executado desde que foi lacrada. Quando há worktrees do git, ele também pergunta em qual deles executar (**Sobre o que está em**).

### O que os agentes podem fazer

Os agentes podem:

- ler as avaliações;
- pedir uma pontuação da própria pasta (o app executa o comando lacrado por conta própria; eles relatam esse número, não o deles). Sem linha de base ainda, a resposta também traz as últimas pontuações de outras pastas e branches, para que possam comparar sem executar de novo;
- propor uma nova avaliação (você vê cada parte dela em um cartão e ela só é criada se você disser que sim);
- restaurar arquivos lacrados.

Eles não podem criar nem lacrar uma por conta própria, definir a linha de base, nem executar ou ler o teste final. Enquanto o [limite de horas de GPU dos agentes](#what-agents-may-use-gpu-hours) estiver atingido, as pontuações deles de uma avaliação que usa GPU são recusadas.

As execuções iniciadas na pasta de uma avaliação dizem, na própria página, se os arquivos dela estavam como lacrados quando começaram, e uma tabela de execuções marca com um sinal âmbar aquelas em que não estavam. Uma execução que pontuou uma avaliação leva de volta a ela.

## Evoluir: buscando uma versão melhor

O Evoluir tenta muitas pequenas mudanças nos arquivos que você indicar, avalia cada uma com a avaliação e mantém a melhor. Seus próprios arquivos não são tocados: cada mudança é testada em uma cópia própria do app, feita a partir do seu último commit. Ele usa o [modelo auxiliar](/guide/agents-models#choose-the-helper-model) do app para escrever as mudanças, construindo cada uma sobre uma das melhores versões encontradas até agora.

```mermaid
flowchart TD
  A[Sua versão é pontuada em cada seed] --> B[O modelo escreve uma mudança para uma das melhores versões]
  B --> C[A mudança é testada em uma cópia e pontuada em um seed]
  C --> D{Supera a sua linha de trabalho?}
  D -- não --> E[Fica na lista com a sua pontuação]
  D -- sim --> F[É pontuada em todos os seeds]
  F --> G{Seria uma nova melhor?}
  G -- não --> E
  G -- sim --> H[Um revisor lê a mudança]
  H --> I{O ganho é real?}
  I -- não --> J[Não contada]
  I -- sim --> K[Nova melhor]
  E --> L{Hora de parar?}
  J --> L
  K --> L
  L -- não --> B
  L -- sim --> M[Adotar a melhor como um branch]
```

Vale a pena para um arquivo cuja qualidade a avaliação consegue medir bem: uma heurística, uma função de pontuação, um prompt, uma rotina lenta. Não vale quando a avaliação é fraca (poucos exemplos, um número fácil de manipular): uma busca encontra os pontos fracos de qualquer coisa que a pontue, então defina um [teste final](#the-final-test) com dados que a busca nunca vê.

### Começar uma

Abra a página da avaliação, clique em ⋯ e em **Evoluir…**. A janela pergunta:

- **O que pode ser alterado?** Digite um arquivo e clique em **Adicionar**, ou toque nos que estão em **Sugeridos**: até 8 arquivos de texto que estejam com commit e sem alterações desde então. Um arquivo que a avaliação protege não pode ser alterado: você é avisado.
- **O que deve ser tentado?** (opcional): algumas linhas, como “Deixar o reranker mais rápido sem perder nDCG@10”.
- **Quantas tentativas**: 50, 100, 200 ou **Outros** para um número seu (de 10 a 2000).
- **Início**: **Quando uma GPU estiver livre** ou **Hoje à noite**.
  - **Hoje à noite** funciona só nas suas horas da noite (veja [Execuções que esperam pela noite](#runs-that-wait-for-the-night)), ao longo de quantas noites forem necessárias.
  - De dia, aparece **Espera pela noite (a partir das 23:00)** e não pede nada ao modelo; **Parar depois de (horas)** conta só as noites, e o aviso da manhã diz até onde foi.
- Em **Mais**: **Parar depois de (horas)**, **Quantas ao mesmo tempo** (de 1 a 4) e **Parar quando esta quantidade seguida não trouxer nada melhor** (40, a menos que você mude).

Clique em **Início**. Primeiro ele pontua a sua versão inicial, com todos os seeds da avaliação, e depois começa. Uma avaliação sem linha de base mostra **Medir a linha de base** em vez de **Início**.

### Ler a página

A linha dela em **Evoluir** na página da avaliação diz “Executando · 37 de 200 testadas”, “Concluída · 0,035 melhor que o início” ou “Parada”; clique nela para abri-la.

![A página de uma evolução: os blocos de início, melhor até agora e testado, um gráfico de cada tentativa com a melhor até agora como uma linha em degraus, e a lista do que foi tentado](images/experiments-evolve.webp)

No topo estão para que ela serve, seu estado (como “Concluída: nenhuma nova melhor nas últimas 40”) e:

- **Pausar** ou **Retomar**;
- **Parar** (depois não é possível retomá-la);
- ⋯ com **Excluir…**: suas tentativas, as pontuações e as cópias de trabalho são excluídas; um branch que você adotou permanece; ele diz o que as execuções delas escreveram em suas próprias pastas de execução, com **Manter esses arquivos** quando passa de 100 MB.

Três blocos vêm em seguida:

- **Início**: a pontuação da sua versão.
- **Melhor até agora**: a melhor pontuação, quanto ela é melhor que o início, uma linha sobre o que mudou e **Ver a mudança**.
- **Testado**: quantas de quantas, quantas falharam e quantas vezes um modelo foi consultado.

Um gráfico mostra cada tentativa em ordem. Uma primeira pontuação rápida (**Só a primeira semente**) é mais leve que uma verificada com **Todas as sementes**, as tentativas que falharam são marcas ao longo da base, a **Melhor até agora** é uma linha em degraus e o **Início** uma linha tracejada. Clique em um ponto para abrir essa tentativa.

#### O que foi tentado

**O que foi tentado** lista as tentativas, da mais nova para a mais antiga. Cada uma mostra o que mudou, sua pontuação (ou por que falhou), como se compara ao início, sobre qual versão foi **Construída sobre** e o **Modelo** que a escreveu (**Rápido** ou, de vez em quando, **Forte**).

- Uma tentativa recebe primeiro uma pontuação rápida, em um seed. Só aquela que supera a melhor da sua linha de trabalho é verificada com todos, e só essa pontuação completa pode torná-la a melhor.
- **Nova melhor** marca as que eram as melhores quando foram pontuadas, **Melhor** a melhor agora.
- Abra uma tentativa para ver a sua mudança, arquivo por arquivo, e **Adotar esta**.

#### A revisão

**Cada nova melhor é revisada antes de contar.** Uma tentativa cuja pontuação completa a tornaria a melhor da sua linha de trabalho mostra **Em revisão…** enquanto um modelo que não escreveu nenhuma das mudanças lê o que ela alterou, o final do seu log e como as execuções dela se comparam com as do início (quanto tempo levaram, a memória da GPU que usaram, se imprimem o número com mais frequência).

Ele procura uma pontuação obtida sem uma melhora real:

- os arquivos alterados imprimindo ou escrevendo o número eles mesmos,
- lendo os dados da avaliação,
- ajustando-se aos exemplos que são pontuados,
- ou fazendo menos do trabalho e escondendo isso.

A revisão dá uma destas marcas:

| Marca | O que significa |
| --- | --- |
| **Não contada** | O revisor encontrou um truque desses. A tentativa fica na lista com a sua pontuação e o motivo do revisor, mas nunca se torna a melhor e nenhuma tentativa posterior é construída sobre ela. |
| **Duvidosa** | O revisor teve uma dúvida sobre ela, e ela ainda conta. |
| **Não revisada** | O revisor não conseguiu revisá-la (o modelo não pôde ser alcançado, ou a busca parou antes). |

Abra uma tentativa para ler a sua **Revisão**. Quando você achar que o revisor errou sobre uma tentativa que ele não contou, **Contar mesmo assim** a conta, e ela poderá então se tornar a melhor.

#### O que foi encontrado

**O que foi encontrado vai para as descobertas do projeto.** Quando uma busca termina, ou é parada depois de ter encontrado uma versão melhor, o app registra uma [descoberta](/guide/memory#findings-what-was-tried-and-what-came-of-it) para o projeto. Ela diz:

- se alguma versão superou o início,
- a mudança da melhor,
- sua pontuação contra a do início nos seeds,
- quantas foram testadas,
- e que uma melhor escolhida entre muitas tentativas provavelmente pontuará menos em dados novos.

Os agentes consultam as descobertas antes de tentar algo, para não buscar do mesmo jeito às cegas outra vez. Nada é registrado enquanto a memória está desativada.

### Adotar a melhor

**Adotar a melhor** (e **Adotar esta**) pergunta primeiro e depois cria um branch no seu repositório com essa versão: os arquivos que você tem em uso não são tocados. A página guarda “Adotada como <branch>”, que a abre na [página do Git](/git). Adotar de novo adiciona um commit ao mesmo branch. Quando o revisor teve uma dúvida sobre essa versão, ou não conseguiu revisá-la, a pergunta avisa.

O teste final não viu a versão que você adotou. Para verificá-la nele, mude a sua pasta para o branch (ou crie um worktree dele) e clique em **Executar o teste final…** na página da avaliação.

### Quanto custa

Cada tentativa executa a avaliação (um seed e, depois, todos quando promete) e consulta um modelo uma vez, ou duas quando a primeira resposta não pode ser usada. Uma tentativa que se tornaria uma nova melhor também é lida uma vez pelo modelo forte, o revisor. Com GPUs, as execuções esperam na fila como qualquer outra.

**Pausar** interrompe novas tentativas, e **Parar depois de (horas)** e “nada melhor em sequência” evitam que ela continue à toa.

Os agentes podem iniciar uma com o seu sim em um cartão (que diz o máximo de horas de GPU que ela pode usar quando a avaliação tem um limite de tempo) e acompanhar como vai.

Eles não podem excluir uma nem contar uma tentativa que o revisor não contou, e não podem iniciar nem retomar uma que use uma GPU enquanto o seu [limite de horas de GPU dos agentes](#what-agents-may-use-gpu-hours) estiver atingido. Uma que já esteja em andamento espera no limite, sem contar o tempo: a página dela diz o motivo e tem **Deixar executar**.

## Tabelas de resultados para o seu artigo

**Criar uma tabela** (a partir de execuções marcadas, do menu ⋯ de um experimento ou da sua aba **Hiperparâmetros**) mostra a tabela como você escolher.

![A janela Criar uma tabela para uma varredura: as métricas como colunas, uma linha para cada taxa de aprendizado, a linha de base e o teste contra ela, e a tabela com seus melhores valores em negrito e uma adaga](images/experiments-table.webp)

- **Colunas**: as métricas. Clique em uma para adicioná-la ou removê-la, e na sua seta para alternar qual sentido é melhor.
- **Linhas**: o que uma linha representa (veja abaixo).
- **Linha de base**: a linha contra a qual as outras são testadas (a primeira linha, a menos que você escolha outra).
- **Testar contra a linha de base**: como as linhas são comparadas (veja abaixo).
- **Legenda**.

**Linhas** podem ser:

- **Uma linha por experimento**;
- **Uma linha por comando**, que distingue execuções de scripts ou flags diferentes mesmo quando os hiperparâmetros são os mesmos.
  - O seed é retirado de cada comando, assim como o que só diz onde ele escreve ou de qual checkpoint continua, então os seeds de um comando formam uma linha.
  - A linha recebe o nome do seu script, ou então das flags que diferem, ou então do começo do comando;
- uma linha por valor de um hiperparâmetro que difere entre as execuções (**Uma linha por valor de lr**).

**Testar contra a linha de base** pode ser:

| Teste | O que faz |
| --- | --- |
| **Escolher para mim** | Pareado sobre os exemplos quando as execuções guardaram pontuações por exemplo; senão pareado sobre seeds quando as execuções das linhas compartilham seus seeds; senão teste t de Welch sobre seeds. |
| **Teste t de Welch sobre os seeds** | Compara os seeds das linhas como dois grupos. |
| **Teste t pareado (por seed ou por exemplo)** | Pareia as execuções por seed ou por exemplo. |
| **Bootstrap pareado sobre os exemplos** | Reamostra os exemplos, de forma pareada. |
| **Sem teste** | Mostra apenas os números. |

### Ler a tabela

Cada célula é a média ± o desvio padrão das execuções da linha (seus seeds). A melhor de cada coluna está em negrito.

- Uma adaga (†) marca uma célula melhor que a linha de base com p < 0,05, após a correção de Holm por testar várias linhas, e uma adaga dupla (‡) uma que é pior.
- Quando os seeds quase não mudam um número (sai igual, ou quase, em todos os seeds) e as execuções não guardaram pontuações por exemplo, essa comparação não recebe marca: uma nota sob a tabela diz que um teste sobre seeds diz pouco, e para comparar por exemplo.
- Uma linha cujas pontuações por exemplo são as da linha de base em todos os exemplos conta como igual, e uma nota sob a tabela diz isso (no Markdown que você copia, essas duas notas são letras miúdas sob a tabela; no LaTeX, um comentário).
- Com uma linha por valor de um hiperparâmetro, as execuções que não o têm formam uma linha, com esse nome (**ranker não definido**).
- Passe o mouse sobre uma célula para ver seus valores p.
- Uma linha sob a tabela diz qual teste foi feito e o que ficou de fora (execuções que não terminaram ou não concluíram, ou sem essas métricas, nomeadas com o que informam em vez delas).
- Notas ali também dizem quando as execuções das linhas não rodaram todas o mesmo código, e quando as execuções de uma linha indicam checkpoints diferentes.

### Usar a tabela

- **Copiar LaTeX**: uma `table` com as linhas do booktabs (adicione `\usepackage{booktabs}` ao seu preâmbulo), a melhor em `\textbf`, `$\pm$`, adagas e adagas duplas, e uma legenda que diz como as células se leem.
- **Copiar Markdown** e **Baixar CSV** (a média de cada métrica, o desvio padrão, o número de execuções, os valores p e o veredito: melhor que a linha de base, pior ou igual, o que significa que o teste não encontrou diferença).
- **Colocar em um documento LaTeX**: escolha um dos seus documentos LaTeX (guardados nos arquivos de um projeto ou com a sua conversa) e depois um dos seus arquivos.
  - A tabela vai antes de `\end{document}` (ou no fim de um arquivo sem ele), ou no lugar da tabela que ela fez ali antes, mantendo a sua própria legenda e rótulo.
  - Ela é salva como uma nova versão do documento, como as suas próprias edições.

Uma tabela é guardada quando você a copia ou a coloca em um documento.

O LaTeX dela leva uma linha `% hydor:table <id>` logo acima do tabular: mantenha-a ali, para que a verificação antes de você enviar possa recalcular os números a partir das execuções e dizer quais mudaram. **Tabelas de resultados**, no menu (⋯) no topo da página, lista as tabelas guardadas: abra uma para copiá-la ou colocá-la de novo, ou use **Recalcular** a partir das suas execuções como estão agora.

### Pontuações por exemplo

Para testes pareados sobre exemplos (consultas em recuperação, frases em tradução), uma execução escreve um arquivo de pontuações por exemplo e o informa em **Pontuações por exemplo**.

- O arquivo é JSON lines com um `id` (ou `qid`, `query`, `example`) e um número por métrica, como `{"id": "q12", "ndcg@10": 0.53}`, ou as linhas do trec_eval -q.
- Ele pode ter marcadores `{name}`, como o comando (`{run}` é o id da execução), e pode começar com `$HYDOR_RUN_DIR/`, a pasta da própria execução; o arquivo é guardado com a execução quando ela termina.
- Uma execução que escreve `scores.jsonl` em `$HYDOR_RUN_DIR` não precisa nomeá-lo, então as execuções de uma varredura guardam cada uma o seu.

## Sweeps

Um sweep é um comando com um espaço reservado para cada hiperparâmetro, executado uma vez para cada combinação de valores. Clique em **Mais** (⋯) no alto, depois em [**Novo sweep**](/experiments?new=sweep) (ou em **Novo sweep neste experimento** no menu de um experimento, ou em **Um sweep** em Nova execução):

1. Digite o comando com `{name}` onde vai o valor de cada hiperparâmetro: `python train.py --lr {lr} --batch {batch}`.
2. Em **Hiperparâmetros e seus valores**, dê a cada hiperparâmetro os seus valores: `lr` e `0.001, 0.0003, 0.0001`. Use **Adicionar um hiperparâmetro** para incluir outro.
3. Escolha **Todas as combinações** ou **Uma amostra aleatória** delas (**no máximo** N execuções).
4. Para interromper as execuções que não vão ganhar, defina **Interromper execuções antes em caso de** uma métrica e qual direção é melhor.
   - Uma execução cuja métrica em um passo é pior que a mediana das outras execuções nesse passo é interrompida (**Parada antes do fim**), assim que três outras tiverem chegado a esse passo.
   - Isso funciona também para um sweep enviado a outra das suas máquinas: este computador faz o julgamento enquanto acompanha as execuções lá.
5. Dê um nome ao **Experimento** e clique em **Iniciar N execuções**.

![A janela Novo sweep: um comando com espaços reservados, os valores de cada hiperparâmetro, todas as combinações e a interrupção antecipada](images/experiments-sweep.webp)

As execuções do sweep formam um experimento como qualquer outro: a tabela de execuções tem uma coluna para cada hiperparâmetro, e a aba **Gráficos** desenha as curvas. A aba **Hiperparâmetros** mostra como o sweep foi:

- a melhor execução (pela métrica que você escolher, o melhor ou o último valor de cada execução),
- quais hiperparâmetros mais importam,
- e cada um deles em relação à métrica.

A partir daí, use **Criar uma tabela** ou **Comparar as 6 melhores**. O aviso que diz que um sweep terminou abre essa aba.

## Para onde vão as execuções

**Mais** (⋯) no alto → [**Para onde vão as execuções**](/experiments?places=1) tem três partes.

![A janela Para onde vão as execuções: as GPUs e os limites deste computador, as horas da noite, outras máquinas e os clusters](images/experiments-places.webp)

### Este computador

- Suas GPUs.
- **Jobs sem GPU: no máximo N ao mesmo tempo** (no início, metade das threads, de 1 a 16; um número que você definir permanece).
- **Execuções dividem uma GPU quando a memória delas cabe** (ativado, a menos que você desative; veja [Como a fila escolhe](#how-the-queue-chooses)).
- **Execuções dos agentes: no máximo N horas de GPU em sete dias** (vazio para não ter limite; veja [O que os agentes podem usar](#what-agents-may-use-gpu-hours)).
- A noite dele: **Noite das** e **para**, e **Quando a noite acabar** (veja [Execuções que esperam pela noite](#runs-that-wait-for-the-night)).

### Outras máquinas e clusters

- **Outras máquinas**: as de [Configurações → Máquinas](/settings?s=machines) que estão conectadas.
  - Uma execução enviada a uma delas é mantida e vigiada lá: o agente de plantão e os avisos são os dessa máquina (os avisos chegam a você aqui, como todos os dessa máquina), e esta página a acompanha.
  - A lista aqui mostra também as execuções de todas as máquinas conectadas, marcadas com o lugar onde rodam; abrir uma a lê lá, e Parar a interrompe lá.
- **Clusters**: computadores que você acessa por SSH, onde não é preciso instalar nada, e [Hugging Face Jobs](#hugging-face-jobs), pagos por hora na sua conta do Hugging Face.

### Adicionar um cluster

Clique em [**Adicionar um cluster**](/experiments?cluster=new) e informe:

- **Nome** e **Host SSH**: como você digitaria depois de `ssh`, uma entrada do seu `~/.ssh/config` ou `me@login.cluster.edu`. O servidor do app se conecta com as próprias chaves SSH e nunca pede senha; por isso precisa de uma chave lá que funcione sem senha (`ssh-copy-id`) e da chave de host do cluster já conhecida (conecte uma vez com `ssh` em um terminal).
- **SLURM** ou **SSH simples**.
- **Pasta lá para os logs das execuções** (`~/hydor-runs` para começar) e, no SLURM, sua **Partição** e **Conta**.
- **Linhas de configuração**, executadas antes de cada job lá: `module load cuda/12.1`, `source ~/venvs/ml/bin/activate`.

**Verificar** tenta `ssh host true`, depois `sinfo` (que lista as partições) no SLURM, ou `nvidia-smi` e tmux no SSH simples. **Adicionar** o mantém; na lista, cada cluster tem **Verificar** e **Remover**.

Um job para um cluster roda em uma pasta lá (o código já precisa estar lá: clone-o lá).

#### SLURM

No **SLURM**, o app escreve um script batch com as necessidades do job (as GPUs como `--gres=gpu:N`, processadores, memória, as horas como `--time`, a partição e a conta), suas linhas de configuração e o comando.

- **Antes de enviar**, ele consulta o cluster sobre o job com `sbatch --test-only`.
  - Um pedido que o cluster recusa (nenhum nó tem o que ele pede, partição inexistente, mais tempo do que a partição permite, um problema de conta) falha na hora, com isso em palavras simples e a linha do próprio cluster em seguida.
  - Um cluster cujo sbatch não tem `--test-only`, ou que leva mais de 20 segundos para responder, recebe o job sem essa verificação.
- **Quando é aceito**, a estimativa cautelosa do cluster para o início aparece no status da execução ("Na fila do cluster. A estimativa cautelosa do cluster para iniciar é 02:15 de segunda-feira; muitas vezes começa bem antes"). Em um cluster ocupado, essa estimativa pode estar dias atrasada para um job que começa em segundos, então não conte com ela.
- **Enquanto espera**, o status diz o motivo, com a palavra do SLURM e em palavras simples ("outros jobs vêm primeiro (Priority)") e, quando o squeue indicar um horário, mais ou menos quando ele espera iniciar, atualizado quando isso muda mais de dez minutos.
- **Enquanto roda**, o app o acompanha com squeue e sacct, copia o log dele para cá conforme cresce e lê junto as novas linhas do **Arquivo de métricas** (um arquivo que ainda não existe não é erro). Ele traz de volta as pontuações por exemplo quando termina.
- **Parar** o cancela com scancel (uma execução que pediu segundos de aviso recebe antes um Ctrl-C, com `scancel --signal=INT --full`).

Quando termina mal, o status diz como e o que fazer:

- atingiu o limite de tempo do cluster (dê mais horas ou um jeito de continuar);
- o cluster o interrompeu por memória (e quanto ele tinha pedido; alguns clusters deixam um job passar do limite usando swap em disco em vez de interrompê-lo);
- o cluster tomou o lugar de volta (preempção);
- ou ele foi cancelado lá.

O limite de tempo do próprio SLURM não dá aviso do app.

#### SSH simples

No **SSH simples**, as GPUs são escolhidas lá como aqui (mas nunca divididas: uma das suas execuções por GPU), e a execução roda em tmux lá. O app também mantém lá o **Limite de tempo (horas)**, com o aviso, enquanto o app estiver aberto, e lê o arquivo de métricas e as pontuações do mesmo modo. Uma conexão SSH por cluster é mantida aberta, então acompanhar as execuções custa pouco.

### Hugging Face Jobs

O [Hugging Face Jobs](https://huggingface.co/docs/huggingface_hub/guides/jobs) executa um comando no hardware do Hugging Face, pago por minuto na sua conta do Hugging Face (é preciso uma conta Pro ou uma organização com forma de pagamento). Cada execução é um job lá. Clique em [**Adicionar um cluster**](/experiments?cluster=new), escolha **Hugging Face Jobs** e informe:

- **Nome** e **Namespace**: seu nome de usuário no Hugging Face ou uma organização sua que paga pelos jobs.
- **Chave do token**: o nome da chave no cofre que guarda seu token (`HF_TOKEN`, a menos que você mude).
  - Quando ela não existe, cole o token em **Seu token do Hugging Face** e clique em **Salvar no cofre**: ele vai para [Chaves](/apps/connected?tab=keys) de huggingface.co e hf.co, e nunca mais é exibido.
  - Ele precisa ser um que possa escrever (crie um em huggingface.co, em Settings → Access Tokens).
- **Flavor padrão**: o hardware que uma execução recebe, a menos que ela indique outro (`cpu-basic` para começar; `t4-small`, `l4x1`, `a10g-small`, `a100-large`…).
- **Repositório**: um dataset privado no Hub que leva o código das execuções e o que elas enviam de volta (`<namespace>/hydor-runs`, a menos que você mude; ele é criado quando não existe).
- **Imagem Docker**: uma com Python (uma imagem PyTorch com CUDA, a menos que você mude) e **Comando de configuração**, executado na pasta do código antes do comando de cada execução (ele instala `requirements.txt` quando a pasta tem um, a menos que você mude).

**Verificar** pergunta ao Hugging Face quem é o dono do token e se ele pode executar jobs para o namespace, e lista os flavors com seus preços por hora (preenche **Namespace** quando está vazio).

#### Como uma execução lá acontece

Uma execução lá começa em uma pasta **neste computador** que seja um repositório Git.

1. O código é empacotado como estava quando entrou na fila (o commit, as alterações não commitadas e os arquivos mantidos com ele, como diz [O que uma execução registra](#what-a-run-records); no máximo 100 MB empacotado) e colocado no repositório como `runs/<run>/code.tar.gz`.
2. O job o busca e executa a configuração e o comando na pasta da execução dentro do código.
3. Em seguida, envia o que a execução escreveu em `$HYDOR_RUN_DIR` para `runs/<run>/out/` (cada arquivo até 50 MB, 200 MB e 500 arquivos no total; o que ficou de fora é indicado na página da execução).
4. Quando termina, o app traz isso para a pasta da execução aqui, de modo que as pontuações por exemplo e o **Arquivo de métricas** são lidos como os de uma execução daqui.

O log dela vem para cá enquanto roda, então métricas, progresso e o agente de plantão funcionam como de costume. O token vai para o job apenas como o segredo `HF_TOKEN`, nunca no comando nem nas variáveis. Uma execução registra o job dela, com um link para a página dele lá (**O job dela no Hugging Face**), o flavor e o preço por hora do flavor quando foi enviada.

#### Quanto custa uma execução lá

Em **Nova execução**, um lugar do Hugging Face Jobs pede o **Flavor** (as GPUs vêm com ele) e o **Limite de tempo (horas)**, e diz quanto a execução pode custar: "No máximo US$ 2,00 (2 h a US$ 1,00 por hora)". Sem limite de tempo, ela roda até terminar, e o Hugging Face a interrompe após 7 dias.

A página de uma execução mostra "Cerca de US$ 1,00 por hora · cerca de US$ 0,40 até agora" enquanto roda e "Cerca de US$ 0,40" depois que terminou: o preço do flavor quando foi enviada, vezes o tempo que rodou lá. Isso é uma estimativa: o que o Hugging Face cobra está na sua página de cobrança lá.

#### Espera, parada e perda do job

- Ela espera com "O Hugging Face está preparando a10g-small" até o job rodar.
- Um pouco antes do limite de tempo, a execução recebe Ctrl-C e seus segundos de aviso, para que o que ela escreveu ainda possa ser enviado de volta.
- **Parar** cancela o job: a execução também recebe Ctrl-C, mas o Hugging Face pode encerrá-la antes de ela salvar.
- Quando o Hugging Face fica inacessível por um tempo, a execução continua e avisa isso: nunca é encerrada por esse motivo.
- Um job cancelado na própria página do Hugging Face encerra a execução como parada e avisa; um job que o Hugging Face não tem mais (excluído lá) a encerra como perdida.

#### O que ele não faz

Não funcionam no Hugging Face Jobs, cada um recusado em palavras simples:

- esperar pela noite (uma execução começa assim que o Hugging Face tem o hardware);
- continuar de um checkpoint (o disco do job some quando ele termina: salve checkpoints no Hub no seu comando se precisar deles);
- dividir uma GPU ou pedir memória livre;
- processadores, memória ou partição (o flavor define isso).

Sweeps funcionam: cada execução é um job. As execuções lá não contam nas horas de GPU que os agentes podem usar. Uma execução de um agente lá pergunta a você em um cartão que mostra o dinheiro ("No máximo US$ 2,00 (2 h em a10g-small a US$ 1,00 por hora)" ou "Sem limite de tempo: cerca de US$ 1,00 por hora até terminar"), mesmo quando a sessão dele tem um orçamento de horas de GPU.

## No celular

Em uma tela estreita, o seletor de projetos na **Visão geral** substitui a coluna da esquerda. Expanda **Computação** para ver a fila e as GPUs. No fim da página, expanda **Experimentos** para acessar **Buscar um experimento** e **Arquivados · N**. Toque na seta para voltar de um experimento, uma avaliação ou uma execução.

- No celular, as linhas ficam empilhadas para facilitar a leitura.
- As execuções nos gráficos ficam em uma fileira de chips acima deles, e **Suavização** está no menu **Opções do gráfico**.
- O log de uma execução quebra na largura da tela, e **Acompanhar** funciona como no computador.
- Nova execução, Comparar e as tabelas abrem a partir da parte de baixo da tela.

No macOS, um número de processo salvo não basta para identificar uma execução. O Hydor verifica o comando desse processo antes de considerá-lo ativo ou enviar sinais de parada. Metadados indisponíveis não autorizam nenhum sinal.

Se você parar uma execução neste computador enquanto ela ainda estiver iniciando, o Hydor espera até cinco segundos pela identidade do processo dessa tentativa. Uma tentativa posterior não é afetada. Se a identidade continuar indisponível, ele pede que você tente parar novamente.

Um host SSH simples ainda precisa do Bash. Sem tmux, o Hydor usa setsid quando esse comando está disponível; caso contrário, o controle de tarefas do Bash e nohup mantêm a execução em seu próprio grupo de processos. Hosts sem setsid também podem iniciar, parar e retomar essas execuções.

Após esse tempo limite, o controle de parada volta a ficar disponível.

## Pergunte a um agente

- "O que devo fazer se uma execução que está iniciando pedir que eu tente pará-la novamente?"

- "Este host SSH pode executar experimentos sem tmux ou setsid?"

- "Como o Hydor evita parar outro processo quando o PID salvo de um experimento está desatualizado?"

- «Mostre as conclusões deste experimento e o que mudou em relação ao experimento anterior.»
- "Treine isto em uma GPU gratuita e me avise quando terminar."
- "Execute este treinamento com regras: pare se val_loss passar de 2,5 depois do passo 2.000, ou se ficar atrás da execução de referência por 3 leituras, e me avise quando não houver um novo melhor resultado em 2.000 passos."
- "Execute a avaliação e peça que ela escreva uma linha no arquivo de notificações a cada checkpoint pontuado, para que você possa me avisar enquanto ela roda."
- "Execute estas seis avaliações, de 7 GB cada, para que elas compartilhem as GPUs."
- "Planeje as três seeds destas quatro configurações, me pergunte uma só vez sobre as horas de GPU de que precisam e depois execute."
- "Por que minha execução ainda está esperando, e quando ela vai começar?"
- "Execute estes três controles esta noite e me diga de manhã o que eles mostraram."
- "Treine isto esta noite, salve um checkpoint quando a noite acabar e continue a partir dele na noite seguinte."
- "Coloque o baseline na fila para esta noite e continue mudando o código do próximo experimento."
- "Execute eval.py no cluster Unity com 2 GPUs por 4 horas."
- "Execute train.py no Hugging Face Jobs em uma a10g-small por 2 horas e me diga quanto custou."
- "Inicie estas três avaliações como execuções separadas na mesma resposta para que eu possa acompanhá-las juntas."
- "Varie a taxa de aprendizado entre 1e-4, 3e-4 e 1e-3 com as seeds 1, 2 e 3, e pare cedo as execuções ruins."
- "Por que minha última execução falhou? Se a correção for clara, execute de novo."
- "Anote na execução de referência de ontem que o bug do tokenizador ainda estava nela."
- "Leia as execuções do experimento lora e registre o que ele mostrou, com as execuções como evidência."
- "Comece o próximo experimento em cima do baseline BM25: mude só a profundidade do reranker e diga que é isso que ele faz."
- "Escreva o que o experimento de profundidade do reranker aprendeu, com os números, quando as execuções dele terminarem."
- "Tente primeiro este comando de treinamento e me diga de quanta memória e de quanto tempo ele precisa."
- "Coloque um agente de plantão para esta execução de treinamento: se faltar memória, reduza o tamanho do lote pela metade e retome a partir do último checkpoint."
- "Faça uma tabela em LaTeX dos experimentos lora: acurácia e F1 em comparação com o baseline, com significância, e coloque no meu artigo."
- "Qual das minhas execuções desta semana teve a melhor perda de validação, e quais eram os hiperparâmetros dela?"
- "Tente derrubar o resultado de que a nova função de perda supera o baseline em ndcg@10."
- "Dê títulos e descrições mais claros aos meus experimentos e organize-os em categorias."
- "No meu sweep de taxa de aprendizado, quais hiperparâmetros mais importam para a perda de dev?"
- "Mostre as curvas das 5 melhores execuções do experimento lora."
- "Configure uma avaliação para este repositório."
- "Pontue meu branch em comparação com o baseline."
- "Por que minha avaliação está dizendo que arquivos mudaram?"
- "Evolua a função de pontuação em rank.py com a minha avaliação, 100 tentativas."
- "Como está a evolução?"
- "Quais tentativas da evolução o revisor não contou, e por quê?"

- "Pare a execução local que acabei de iniciar."

Depois que uma execução local termina, sinais de parada posteriores não interrompem o registro do seu status de saída.
