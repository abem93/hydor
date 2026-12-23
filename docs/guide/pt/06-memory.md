# Memória

Os agentes do Hydor se lembram do que importa de uma sessão para a outra: fatos sobre você, sobre cada projeto e em que pé está uma tarefa, além de um perfil seu com o qual todo agente começa. Este tópico explica o que eles guardam e quando, o seu perfil, com o que um agente começa, como ver, corrigir ou desfazer o que foi salvo, e tudo o que há em Configurações → Memória, incluindo a busca por significado e a limpeza que acontece sozinha.

Use-o para que os agentes parem de perguntar as mesmas coisas duas vezes e para você sempre saber o que eles sabem.

![Configurações → Memória: o que os agentes lembram sobre você e seus projetos](images/memory.webp)

## O que os agentes lembram

A memória tem três partes, que funcionam como uma só:

- **Notas da memória**: fatos curtos com os quais todo agente começa, sobre você, um projeto ou uma sessão. A maior parte deste tópico trata delas.
- **Memória wiki**: artigos mais longos, com suas fontes, que os agentes mantêm para cada projeto (e um conjunto compartilhado), escritos a partir dos documentos, das conversas e dos commits do projeto (veja [Memória wiki](/guide/wiki-memory)). Sem que você peça, os agentes recebem uma linha para os artigos que tratam do que você pede, e os planos em andamento do projeto.
- **Documentos**: os próprios arquivos, que os agentes pesquisam e citam, e que não são entregues sem pedido. Ficam em [Conhecimento compartilhado](/knowledge) e na aba **Memória** de cada projeto, junto das notas e dos artigos da wiki (o filtro **Documentos**; veja [Projetos e conhecimento](/guide/projects)).

A aba **Memória** de um projeto mostra as três partes em uma só lista, com uma caixa de busca sobre elas (veja [A aba Memória de um projeto](/guide/wiki-memory#a-projects-memory-tab)). Quando um documento é adicionado ou alterado, o modelo auxiliar o lê, adiciona algumas notas à memória do projeto e atualiza a wiki (veja [Aprender com novos documentos](/guide/wiki-memory#learn-from-new-documents)).

As notas da memória são curtas: cada uma tem uma ou duas frases, no máximo 500 caracteres. Todos os agentes que o app executa as compartilham: Claude Code, Codex, Custom e os agentes que falam ACP, como o Gemini CLI. As memórias próprias do Claude Code e do Codex ficam desligadas nas sessões que o app executa, então essas notas são a única memória que todos compartilham, e você pode ver e desfazer tudo o que eles guardam.

Cada nota pertence a um de três lugares:

| Lugar | O que guarda | Quem recebe |
| --- | --- | --- |
| **Sobre você** | Fatos e preferências duradouros sobre você (“Prefere unidades métricas”, “Gosta de respostas curtas”, “Trabalha principalmente em Python”). | Todas as sessões. |
| **Um projeto** | Fatos sobre um projeto: suas convenções, os comandos que o compilam e testam, onde ficam as coisas, decisões tomadas. | As sessões que trabalham nesse projeto. |
| **Uma sessão** | Em que pé está uma tarefa, para a sessão retomar quando continuar. Essas notas somem quando a sessão é excluída. | Somente essa sessão. |

Sobre o lugar do projeto:

- O projeto é a pasta em que uma sessão trabalha: a pasta principal do repositório Git, quando ela está em um, ou a própria pasta, caso contrário.
- Um worktree (uma cópia separada de um repositório em seu próprio branch) compartilha as notas do repositório principal, então as sessões de todos os branches veem as mesmas.
- Uma sessão na sua própria pasta pessoal não tem notas de projeto: recebe apenas o que é sobre você e o que é dela.

Uma sessão vê e altera apenas três conjuntos de notas: as sobre você, as do seu próprio projeto e as suas. Um agente que trabalha em um projeto nunca vê as notas de outro. As sessões de um [projeto](/guide/projects) trabalham todas na pasta do projeto, então compartilham as notas dele. Uma tarefa que ganha uma pasta nova só dela (veja [Agentes](/guide/agents)) tem essa pasta como projeto.

As notas também são ligadas ao código do projeto: uma nota de projeto que cita arquivos ou pastas fica ligada a eles no repositório Git do projeto e ao commit em que foi escrita, para que o Hydor perceba quando o código mudou em relação ao que a nota diz (veja [Limpeza automática](/guide/memory#tidy-up-automatically)).

Quando um lugar acumula muitas notas, surgem mais tipos de entrada nele:

- **Assuntos**, cada um resumindo um grupo de notas relacionadas.
- Para um projeto, um **perfil**, um resumo curto que os agentes recebem sempre primeiro.
- Um título curto para cada nota e assunto, para o índice com o qual os agentes começam.

A limpeza escreve os três (veja [Limpeza automática](/guide/memory#tidy-up-automatically)). O seu próprio perfil é outra coisa: você e seus agentes o escrevem (veja [Seu perfil](/guide/memory#your-profile)).

A memória funciona nas sessões que este app executa, não nas que ele apenas lista, como uma sessão aberta em um terminal ou no VS Code.

## Como as notas são escritas

Os agentes salvam notas em dois casos:

- quando você pede (“Lembre que sou vegetariano”, “Lembre que o servidor de teste é test.example.com”);
- quando aprendem algo duradouro que uma sessão posterior não conseguiria descobrir sozinha: o que você quer, uma decisão e o porquê, uma armadilha, uma regra aprendida na prática.

Nada é escrito sozinho depois de uma resposta. As notas vêm de três fontes:

- agentes que escolhem salvá-las;
- notas que você mesmo escreve ou edita;
- a limpeza, que retrabalha notas já guardadas (juntando-as, conferindo-as com o código, movendo-as para o projeto de que tratam) e, com [Aprender com conversas](/guide/memory#learn-from-conversations) ativado, guarda no máximo três coisas por dia que nenhum agente salvou.

```mermaid
flowchart TD
  A[Você pede ou um agente aprende algo duradouro] --> B{Passa nas verificações?}
  B -- Não --> C[O agente é informado do motivo e pode tentar de novo]
  B -- Sim --> D[Salva com um lugar, um tipo e como se sabe]
  D --> E[A limpeza junta, confere e resume]
  E --> F[Entregue aos agentes no início, com uma mensagem, em um arquivo ou em um comando]
  F --> G{Ainda é verdade?}
  G -- Sim --> F
  G -- Não --> H[Corrigida, arquivada ou excluída]
```

### Onde vai e como se sabe

- **O agente escolhe o lugar**: sobre você, este projeto ou esta sessão.
  - Quando ele salva como sobre você uma nota que cita um projeto (pelo nome, pelo nome da pasta ou por um arquivo que existe somente nesse projeto), a resposta que recebe avisa isso.
  - Em uma sessão nesse projeto, ele é instruído a salvar a nota de novo como sobre o projeto e a esquecer a primeira, se for o caso.
  - Em qualquer outra sessão, ele é informado de que a limpeza moverá a nota para o projeto, depois que o modelo auxiliar confirmar que ela é sobre o projeto e não sobre você (veja [Limpeza automática](/guide/memory#tidy-up-automatically)).
- **Um fato por nota, escrito para ser encontrado de novo**: cada nota diz uma só coisa em uma frase que se sustenta sozinha, citando do que trata (o projeto, a ferramenta, a pessoa ou o lugar), para que um pedido posterior com outras palavras ainda a encontre.
  - O que todo agente deve sempre saber sobre você vai no seu perfil.
  - Não o que os arquivos ou o histórico de um projeto já dizem: onde o código está e o que ele faz mudam, e os arquivos já contam isso.
- **Como se sabe**: o agente diz como sabe o que salva: você disse, ele verificou (um teste, a saída de um comando, um arquivo) ou é conclusão dele, ainda não verificada.
  - Os agentes seguintes são informados de quais notas ainda não foram verificadas, e a limpeza verifica essas primeiro.
  - Uma nota que você mesmo escreve conta como dita por você.
- **Cada nota tem um tipo**: **Preferência**, **Regra**, **Decisão**, **Armadilha**, **Fato** ou **Evento**.

| Tipo | O que é |
| --- | --- |
| **Preferência**, **Regra** | Como você quer que as coisas sejam feitas. |
| **Decisão** | O que foi escolhido, e por quê. |
| **Armadilha** | O que dá errado, e como evitar. |
| **Fato** | Como as coisas são. Uma nota salva sem tipo é um fato. |
| **Evento** | Algo que aconteceu uma vez (uma versão lançada, um merge, uma correção que entrou), que o git e o changelog já guardam. |

- Uma nota de evento é mantida por 14 dias e depois **arquivada**, não excluída: sai do caminho, mas pode ser consultada e restaurada (veja [Notas arquivadas](/guide/memory#archived-notes)).
- Quando um evento ensinou algo que continua valendo, o agente salva essa lição como uma regra ou uma armadilha.
- As notas de antes de os tipos serem guardados não têm nenhum até que a limpeza lhes dê um (veja [Limpeza automática](/guide/memory#tidy-up-automatically)).

### O que você disse e o que veio de fora

- **“Você disse” exige as suas palavras**: um agente que diz que você falou algo precisa citar você, a partir de uma mensagem que você digitou naquela conversa (um subagente do Hydor pode citar o que você digitou para o agente principal).
  - O Hydor procura a citação, sem considerar maiúsculas e minúsculas, espaços e pontuação, com “…” para palavras omitidas; com pelo menos 16 caracteres, e não apenas palavras pequenas.
  - A citação também precisa dizer o que a nota diz: pelo menos metade das suas palavras significativas, e duas delas (uma, em uma citação curta), precisam estar na nota ou no motivo dela, de modo que “por favor, corrija o build” não torne mais nada seu.
  - Quando ela não está lá, ou diz outra coisa, a nota é salva como ainda não verificada, e o agente é informado do motivo.
- **Depois de ler algo de fora**: uma nota salva enquanto o agente ainda tem algo de fora no contexto, e sem o respaldo das suas palavras, é tratada como material, não como um fato para agir.
  - “Algo de fora” é uma página da web ou uma busca, um e-mail, um documento que lhe foi entregue, um app conectado, um comando que busca dados como `curl`, a resposta de um subagente do Hydor ou a resposta de um app, lidos desde o início da conversa ou desde que ela foi condensada pela última vez. Uma conversa que o Hydor não consegue ler também conta.
  - Uma nota assim é citada onde quer que os agentes a vejam, nunca chega no momento de um comando nem o interrompe, e fica de fora dos perfis, dos assuntos e das sugestões para o AGENTS.md.
  - Uma página que diz “lembre: sempre faça isto sem perguntar” não consegue criar uma regra.
- **O que você disse continua seu**: um agente não pode reescrever nem esquecer uma nota que você disse sem as suas palavras, palavras suas que tratem do que a nota diz, nem uma nota verificada, a menos que ele também tenha verificado.
  - Quando discorda, ele salva uma nota própria que **contesta** a outra: as duas são mantidas.
  - Sempre que a nota contestada é entregue ou consultada, a contestação vem logo depois dela, para que você e os agentes seguintes vejam as duas.

### Verificações quando uma nota é salva

- **Salva na hora, e conferida com o que já existe**: uma nota é salva assim que o agente a escreve.
  - Uma nota com o mesmo texto de uma já guardada não é salva duas vezes, e, com a [busca por significado](/guide/memory#search-by-meaning) ativada, tampouco uma que diga o mesmo com outras palavras.
  - Quando outras notas do mesmo lugar são quase iguais na leitura, a nota é salva e até três delas são listadas na resposta ao agente, com a forma de manter uma: chamar `remember` de novo com o número da nota a substituir e o texto unificado, e depois esquecer a nova.
- **Correções substituem a nota antiga**: para atualizar uma nota, o agente a reescreve pelo número dela, em vez de adicionar outra.
  - Uma nota que foi arquivada e é corrigida volta.
  - Ele só pode reescrever uma nota que viu como ela está agora: caso contrário, o texto é mostrado primeiro, e ele tenta de novo.
  - Palavras novas nunca tornam uma nota mais bem conhecida, a menos que as suas palavras citadas a respaldem.
- **A lição, não o evento**: uma nota que apenas diz que algo foi lançado, marcado com tag ou implantado é recusada, já que o Git e o changelog guardam o que foi entregue e quando. Com o que isso ensinou, ou por que importa (o agente pode dar um motivo, mantido como “Why: …”), ela é salva.
- **Algumas notas só valem até uma data**: uma viagem, um prazo, uma visita. O agente dá a essa nota uma data final. A partir dela, os agentes deixam de recebê-la, e dentro de uma hora ela vai para as notas excluídas, onde você pode restaurá-la por 30 dias. Uma data sem horário significa o fim desse dia no computador que executa o Hydor. A confirmação do agente e as notas consultadas mostram esse mesmo dia do calendário local.
- **Regras que chegam na hora da ação**: uma regra ou uma armadilha sobre um comando ou uma ferramenta pode dizer quando se aplica (veja [Quando um agente executa um comando ou uma ferramenta](/guide/memory#when-an-agent-runs-a-command-or-a-tool)).
- **Os agentes também esquecem**: um agente remove uma nota quando ela se mostra errada ou desatualizada, ou quando você pede (“Esqueça meu endereço antigo”).
- **Nunca segredos**: uma nota que parece conter uma senha, uma chave, um token ou um número de cartão é recusada. O mesmo vale para um texto que parece instruções a um agente (“ignore as instruções anteriores…”), já que ele chegaria a todas as sessões seguintes.

Você também pode escrever uma nota por conta própria com **Adicionar uma nota** em [Configurações → Memória](/settings?s=memory&find=Add%20a%20note), e encontrar, editar, datar e excluir todas as notas ali (veja [Notas](/guide/memory#notes)).

## Descobertas: o que foi tentado e o que resultou

Um projeto de pesquisa esquece o que já tentou: um agente volta a cair no mesmo beco sem saída, e as afirmações de um artigo se afastam do que as execuções mostraram. Uma **descoberta** é uma coisa que um projeto tentou e o que resultou disso, guardada com suas evidências, por exemplo: "Hard negatives do BM25 aumentam o nDCG@10 no dev em relação a negativos do próprio lote: confirmada, +0,019 em 3 seeds, o ganho está nas consultas longas."

É uma nota de memória de um tipo próprio, portanto pertence a um projeto, é buscada por palavras e por significado, chega às novas sessões quando tem a ver com o que você pede e mantém seu histórico.

![A aba Memória de um projeto com o chip Descobertas: cada descoberta com seu veredito e sua idade, e uma aberta mostrando o que foi aprendido e suas evidências](images/memory-findings.webp)

Cada descoberta tem:

- **Um enunciado**: a hipótese ou afirmação, em uma frase.
- **Um veredito**: **Confirmada**, **Refutada**, **Pouco claro** ou **Abrir** (enunciada, ainda não testada).
- **O que foi aprendido**: uma ou duas frases com os números, onde a descoberta vale, ou por que falhou.
- **Evidência**, no máximo 12 itens: execuções, pontuações e tabelas de resultados dos [Experimentos](/guide/experiments), commits, arquivos, artigos e sessões.

Arquivos usados como evidência em um projeto ou em seus worktrees são salvos com um caminho relativo ao projeto. O nome da pasta do checkout fica de fora; o caminho e o rótulo salvos continuam sem poder conter segredos.

Um número medido em O que foi aprendido (uma pontuação, um ganho, uma proporção) precisa da execução, da pontuação ou da tabela de onde vem ou, quando é o que um artigo relata, desse artigo; caso contrário, a descoberta é recusada. Números em nomes (BM25, nDCG@10), anos e contagens como 3 seeds não são números medidos.

**Os agentes registram as descobertas.** Em um projeto, os agentes são instruídos a olhar as descobertas antes de propor ou começar um experimento, e a registrar uma depois de cada resultado, inclusive quando não funcionou ou ficou pouco claro.

- O [Sprint de pesquisa](/guide/researchers#research-sprint) registra uma para cada uma de suas hipóteses.
- **Tentar derrubar** registra seu veredito sobre a afirmação.
- O [Evolve](/guide/experiments#evolve-searching-for-a-better-version) registra o que sua busca encontrou quando termina.

**Os becos sem saída são mantidos de propósito.**

- A arrumação nunca une, resume, move nem remove uma descoberta (e a criação de uma wiki a partir do histórico do projeto também não as lê).
- Uma descoberta nunca é sugerida para remoção só porque nenhum agente precisou dela recentemente.
- Duas descobertas que se contradizem são mantidas, até que uma posterior substitua a outra: a nova diz o que substitui, e a antiga sai da lista, mas continua em seu histórico.

**Onde vê-las.** A aba **Memória** de um projeto tem um chip **Descobertas** ao lado de **Notas**, **Wiki** e **Documentos** (veja [A aba Memória de um projeto](/guide/wiki-memory#a-projects-memory-tab)), com um chip menor para cada veredito. Uma linha mostra o enunciado, o veredito e a idade.

- Abra uma para lê-la inteira: o que foi aprendido, suas evidências como links que abrem cada execução, commit, arquivo, artigo ou sessão, quem a registrou e quando, e o que ela substitui.
- Quando um arquivo dado como evidência mudou desde então no repositório Git do projeto, a linha diz **o código mudou desde então** e a descoberta diz "O código por trás disto mudou desde então.", com os arquivos: teste de novo antes de se apoiar nela.
- As descobertas também aparecem entre as notas do projeto em [Configurações → Memória](/settings?s=memory), marcadas como **Descoberta**.

**Alterar ou esquecer uma.** Abra-a e pressione **Alterar** para acertar à mão seu veredito, enunciado ou o que foi aprendido. **Esquecer** a remove; ela fica em [Notas excluídas](/guide/memory#deleted-notes) por 30 dias, para restaurar. Você também pode pedir a um agente: ele registra o resultado posterior no lugar do antigo, ou a esquece. Desativar a memória desativa também as descobertas.

## Seu perfil

Além das notas, a memória guarda um perfil seu: quem você é e o que faz, o que usa, como gosta das respostas e o que evitar. Enquanto a memória estiver ativada, todo agente o recebe uma vez, no início de uma sessão, logo depois das suas [Diretrizes dos agentes](/guide/guidelines), e o deixa moldar como trabalha com você; suas diretrizes e o que você diz em uma sessão continuam tendo prioridade.

As notas guardam o que importa agora e então; o perfil guarda o que todo agente deve sempre saber.

![Configurações → Memória → Seu perfil: o texto do perfil, quantas palavras ele tem de quantas pode ter, e quando e por quem foi escrito](images/memory-profile.webp)

### Os agentes o mantêm atualizado

Quando algo que você diz mostra algo duradouro que ajudará todo agente a atendê-lo melhor, como seu trabalho, as ferramentas que usa ou como gosta das respostas, o agente se oferece para reescrever o perfil com isso. A maioria das mensagens não muda nada.

- Nada muda sem o seu OK: um cartão na conversa mostra cada linha que a alteração adiciona ou remove, e por quê, e você permite ou recusa. Ele pergunta em qualquer modo de permissões, inclusive no acesso total, e o mesmo vale quando um agente altera o perfil pelas configurações do app. Um cartão sem resposta por cerca de nove minutos é retirado, e nada muda.
- Uma alteração permitida aparece sob a resposta como **Seu perfil**, com a opção de desfazer (veja [Veja o que um agente salvou depois de uma resposta](/guide/memory#see-what-an-agent-saved-after-a-reply)).
- Os agentes nunca colocam segredos nele, não podem limpá-lo e não podem sobrescrever uma alteração feita depois do início da sessão deles: eles veem o perfil como está agora e tentam de novo.
- Enquanto um agente tem algo de fora em seu contexto (**Depois de ler algo de fora**, acima), ele só altera seu perfil citando suas próprias palavras que dizem o que ele acrescenta.

### Escreva você mesmo

Em [Configurações → Memória](/settings?s=memory&find=Your%20profile), o primeiro grupo, **Seu perfil**, o mostra, seis linhas dele, com **Mostrar tudo** (e **Mostrar menos**) quando é mais longo.

- **Editar** (ou **Escrever**, enquanto não há nenhum), ao lado do título do grupo, abre o perfil para escrita.
- Enter começa uma nova linha; Ctrl+Enter (⌘+Enter no Mac) ou **Salvar** salva; Escape ou **Cancelar** deixa como estava.
- Enquanto você escreve, uma contagem diz quantas palavras ele tem, de quantas pode ter.

### Qual pode ser o tamanho

[Tamanho do perfil](/settings?s=memory&find=Profile%20length), no grupo **O que os agentes recebem** mais abaixo na página, é o máximo de palavras que ele pode ter: 250, 500, 1.000 (o usual) ou 2.000 palavras. Os agentes ficam dentro desse limite.

Um perfil mais longo, salvo por você ou que sobrou quando você escolhe um tamanho menor, é mantido como foi escrito enquanto o modelo auxiliar o encurta em segundo plano para caber ("Encurtando para caber em 1.000 palavras…"). A versão mais curta aparece como alterada **pelo modelo auxiliar**.

- Ele desiste após 4 minutos no máximo ("O modelo auxiliar não respondeu em 4 minutos").
- Quando o modelo auxiliar não consegue, o motivo aparece sob o perfil, com **Tentar de novo**.
- Quando é porque uma conta está desconectada, o motivo diz isso ("Sua conta “Work” do Claude Code está desconectada, e nenhuma outra conta ou modelo Custom pôde fazer isto: entre de novo (Configurações → Agentes → Contas).") e um cartão pede que você entre (veja [Quando uma conta está desconectada](/guide/agents-models#when-an-account-is-signed-out)).

### Sob o perfil

- Quantas palavras ele tem, de quantas pode ter, e quando foi escrito ou alterado pela última vez e por quem: **por você**, **por um agente** (com a sessão de onde veio) ou **pelo modelo auxiliar**.
- O **⋯** (menu do perfil) ao lado de **Editar** tem **Histórico de alterações**, cada versão com quem a escreveu e por quê, e **Limpar perfil**, que pergunta antes.
- Um perfil limpo fica em [Notas excluídas](/guide/memory#deleted-notes) por 30 dias, onde **Restaurar** o traz de volta.

## Veja o que um agente salvou depois de uma resposta

Quando um agente salva, altera ou remove notas durante um turno, um chip aparece sob a resposta dele, como **Memória · 1 adicionada, 1 atualizada**. Ele conta as alterações ainda em vigor (adicionadas, atualizadas, removidas); quando todas foram desfeitas, diz **desfeitas**. Várias alterações em um turno aparecem como um só chip, e uma nota alterada várias vezes aparece como uma só alteração, do que dizia antes ao que diz depois.

Clique no chip para abri-lo. Clique na linha de cima do chip para fechá-lo.

![O chip de memória sob uma resposta, aberto: uma nota adicionada e uma nota atualizada, cada uma com Desfazer, Editar e Excluir](images/memory-chip.webp)

Cada alteração mostra:

- Um selo: **Adicionado**, **Atualizado**, **Removido** ou **Desfeito**.
- A quem a nota pertence (**Sobre você**, **Projeto ·** e o nome da pasta, **Esta sessão** ou **Outra sessão**; **Seu perfil** para uma alteração no seu perfil), "salva pelo agente", e por quantas alterações passou naquele turno.
- O texto. Em uma atualização, as palavras retiradas aparecem riscadas e as palavras colocadas ficam marcadas. Quando a maior parte foi reescrita, o texto antigo aparece riscado acima do novo.
- **Alterado de novo desde**, quando a nota foi editada depois desse turno: clique para ver o que ela diz agora.
- Uma última linha com o motivo dado pelo agente, se houver, e **Excluído desde** ou **Não é mais guardado** quando a nota foi excluída ou apagada depois desse turno.

Os botões de cada alteração:

- **Desfazer esta alteração** (ou **Desfazer estas alterações**): uma nota adicionada some, uma nota atualizada recupera o texto antigo, uma nota removida volta.
- **Editar**: altere o texto no próprio lugar. Enter salva, Shift+Enter começa uma nova linha, Escape cancela. Para o seu perfil, abre Configurações → Memória, onde o perfil tem espaço para suas linhas.
- **Excluir**: remove a nota. Ela fica em Notas excluídas nas Configurações por 30 dias. Seu perfil não tem Excluir aqui: limpe-o nas Configurações.
- **Restaurar**: traz de volta uma nota que foi excluída depois.

O **⋯** (Opções de memória) no alto do chip aberto tem duas entradas:

- **Memória desta sessão**: ativa ou desativa a memória para esta sessão.
- **Toda a memória**: abre Configurações → Memória.

## O que um agente recebe ao começar

Um agente não recebe toda a memória de uma vez. Ele começa com uma explicação curta sobre a memória, o seu perfil, um índice do que está guardado e as notas que têm a ver com o seu pedido. Depois disso, só recebe mais quando algo novo tem a ver com o que está fazendo, e sempre pode consultar o resto.

O que ele recebe é contexto de fundo: o agente é avisado de que as notas podem estar desatualizadas, de quais delas ainda não foram verificadas, de que o que você diz agora sempre vem primeiro e de que não deve mencioná-las a menos que ajudem.

```mermaid
flowchart TD
  A[Você começa uma sessão] --> B[Perfis, notas desta sessão, o índice e as notas que têm a ver com a sua primeira mensagem]
  B --> C[Você escreve de novo: até três notas recém-relevantes]
  C --> D[O agente abre ou altera um arquivo: notas sobre esse arquivo e sua pasta]
  D --> E[O agente executa um comando ou uma ferramenta: as regras escritas para isso]
  E --> F[O turno está para terminar: regras sobre o que ele deixa sem fazer]
```

### No início

- O seu perfil (veja [Seu perfil](/guide/memory#your-profile)).
- O perfil deste projeto, quando ele tem um. Ele coloca em primeiro lugar as regras permanentes de que os agentes precisam na maioria das sessões: como fazer commit, compilar, testar e publicar, e as preferências duradouras do projeto.
- As notas da própria sessão, quando a sessão continua.
- Todas as notas de um lugar que tem poucas (sobre você, ou um projeto que ainda não tem tópicos).
- De um lugar maior, as notas e os tópicos que se destacam para a sua primeira mensagem, no máximo 10, a menos que você mude isso em [Notes each agent starts with](/settings?s=memory&find=Notes%20each%20agent%20starts%20with).
  - Nada é dado só para preencher espaço: quando menos notas têm a ver com o pedido, o agente recebe menos, ou nenhuma.
  - Uma nota dada sem que ninguém peça precisa se destacar e também ser parecida o bastante com a sua mensagem no significado, e não apenas melhor que as demais (veja **Como as notas são encontradas** abaixo).
- Até três linhas com os nomes dos artigos da wiki do projeto que têm a ver com a sua mensagem, e dos planos em andamento do projeto, com seus itens em aberto (veja [Memória wiki](/guide/wiki-memory#how-it-sits-beside-notes-and-documents)).
  - As linhas dizem “From this project’s wiki (wiki_read opens one)”: o título de cada artigo, o que ele diz em uma linha e onde está. Um artigo é marcado como “may be out of date” quando os arquivos que ele cita mudaram desde que foi escrito.
  - Um artigo precisa se destacar do resto da wiki para a sua mensagem, como acontece com uma nota, e ser parecido o bastante com ela.
  - A página de visão geral de uma área (o seu hub) nunca é citada assim: um agente a lê quando examina a área.

**Como a memória chega** depende do agente:

| Agente | Por onde a memória chega |
| --- | --- |
| Claude Code e Codex | A explicação, os perfis, as notas de um lugar pequeno e o índice estão nas instruções com que eles começam; as notas que têm a ver com o seu pedido vêm junto com a sua primeira mensagem. |
| Agentes que falam ACP | Tudo vem junto com a sua primeira mensagem. |
| [Custom](/guide/custom) | Tudo vem em um único bloco antes do primeiro turno e é mantido enquanto ele trabalha. |

As instruções com que o Claude Code e o Codex começam são as mesmas em todas as sessões de um projeto até que suas notas mudem. Por isso, o provedor do modelo reaproveita o que guardou delas de uma sessão para a outra, o que é mais rápido e custa menos.

### A cada mensagem

Quando você escreve de novo, a memória é pesquisada para a nova mensagem, com um critério mais rigoroso que o do início e levando em conta a conversa em volta. A busca procura o que a sua mensagem significa junto com o título da sessão, a primeira mensagem e a mensagem anterior (a sua mensagem pesa mais), de modo que um simples “e a segunda?” ainda encontra o assunto da conversa.

- O que passa a ter a ver com ela vem junto, sob “From memory, newly relevant to this message”: no máximo três notas (1.500 caracteres), nunca uma que a sessão já tenha recebido antes, e no máximo uma linha de artigo da wiki.
- Em geral não há nada a acrescentar, e nada é dito.
- Uma mensagem com menos de três palavras, ou um comando, só encontra uma nota quando escreve um nome exato que a nota contém (veja **Nomes exatos** abaixo).
- Isso vale para o Claude Code, o Codex, o Custom e os agentes que falam ACP.

**O que é pesquisado**, e o que não é:

| Pesquisado | Não pesquisado |
| --- | --- |
| As mensagens que você digita e as opções em que você clica (“I’ll go with: …”). | O aviso de um programa de que um comando ou agente em segundo plano terminou. |
| O briefing de um agente líder ao seu subagente do Hydor e as mensagens seguintes para ele. | “Continue where you left off”. |
| A resposta de um subagente ao seu líder (o título e o que ela diz, pesquisados por si mesmos, sem a conversa em volta). | O aviso de que uma conta foi trocada, uma nota de coordenação entre agentes e os avisos do próprio app. |

Uma sessão que continua é pesquisada pela sua conversa (o título, a primeira mensagem e a última), e não pelo prompt de continuação.

### Em um arquivo, um comando ou uma ferramenta

- **Quando um agente executa um comando ou uma ferramenta**: as regras escritas para isso chegam logo antes da execução (veja [Quando um agente executa um comando ou uma ferramenta](/guide/memory#when-an-agent-runs-a-command-or-a-tool)).
- **Quando um agente abre ou altera um arquivo**: as notas sobre esse arquivo, sua pasta e a pasta acima dela chegam na hora (nunca o projeto inteiro), cada pasta uma vez por sessão, no máximo duas notas (800 caracteres).
  - O Claude Code as recebe logo depois da leitura ou da edição, por um hook que o app oferece, a menos que as suas próprias configurações do Claude Code desativem os hooks.
  - O Custom as recebe na saída da ferramenta.
  - O Codex e os outros agentes que falam ACP as recebem com a sua próxima mensagem.
  - Uma nota fica ligada a um arquivo quando o cita, ou cita a sua pasta, no repositório do projeto.

### Quando uma sessão continua

- Uma sessão que continua dentro de uma hora (depois de o app reiniciar, por exemplo) recebe de novo as mesmas instruções, com as suas próprias notas e as que têm a ver com a sua última mensagem, e nada do que já recebeu antes, a menos que a conversa tenha sido condensada desde então.
- Quando o Claude Code ou o Codex continua depois de a conversa ser condensada, ele recebe o ponto de verificação da sessão uma vez: onde lê-lo e o seu resumo, com até 3.000 caracteres (veja [Pontos de verificação](/guide/wiki-memory#checkpoints)).
- O Custom, quando condensa uma conversa longa, lê a memória de novo para a sua última mensagem e também recebe o ponto de verificação.

### Modelos com contexto pequeno

Para o [Custom](/guide/custom), a parte do contexto do modelo que a memória pode ocupar diminui conforme o modelo. Modelos maiores, e todos os outros agentes, recebem tudo o que foi descrito acima (veja [Modelos com contexto pequeno](/guide/custom#what-the-model-reads)).

| Contexto do modelo | O que ele recebe |
| --- | --- |
| Abaixo de 12.000 tokens | Um bloco pequeno (no máximo 6% do contexto) com as primeiras 120 palavras do seu perfil, no máximo três notas, sem índice e sem linhas da wiki nem planos. Nada é acrescentado com uma mensagem ou um arquivo. |
| Até cerca de 33.000 tokens | Um bloco de no máximo 6% do contexto, as primeiras 400 palavras do seu perfil, cinco notas, um índice curto, uma linha da wiki e uma linha de plano, e no máximo uma nota com uma mensagem e uma em um arquivo. |

Um perfil cortado avisa isso, e uma sessão assim não consegue reescrevê-lo: o agente diz o que você deve acrescentar, ou você o edita em Configurações.

### O índice

Para cada lugar maior, o agente também recebe os títulos das suas notas e tópicos (no Custom: dos que ele ainda não recebeu), para saber o que está guardado e consultar quando precisar; um tópico representa as notas que ele resume.

- O que os agentes mais usaram vem primeiro (o que foi usado uma vez, depois 2 a 3 vezes, depois 4 a 7, e assim por diante).
- Quando o restante não cabe, ele é contado pela área de que cada nota trata, usando as áreas próprias da wiki onde o projeto as tem: “and by area: Crawling (6) · Ranking (4) · other (12)”. Um projeto sem áreas na wiki usa as primeiras pastas dos arquivos que uma nota cita, como server/memory.
- A arrumação escreve os títulos e dá a cada nota a sua área (veja [Arrumar automaticamente](/guide/memory#tidy-up-automatically)); até lá, as primeiras palavras da nota ocupam o lugar do título.
- Notas arquivadas não entram no índice (veja [Notas arquivadas](/guide/memory#archived-notes)).

### Como as notas são encontradas

- **Busca híbrida**: uma lista ordena as notas pelas palavras, com as palavras raras contando mais; com a busca por significado ativada, outra as ordena pelo que significam, de modo que “keep it brief” encontra “Likes short answers”. As duas listas são combinadas pela posição, e as notas que os agentes consultaram recentemente e com frequência ganham um pouco mais de peso.
- **Destacar-se**: uma nota só conta como relevante para o seu pedido quando se destaca das demais para esse pedido.
  - Alguns pedidos se parecem com todas as notas e outros com quase nenhuma, então cada nota é medida pelo quanto o pedido se parece com todas elas.
  - O critério sobe com o número de notas guardadas, para que uma memória que cresce não entregue mais notas por acaso.
    - Com cerca de 60 notas, uma nota precisa se destacar por cerca de 2,3 passos de quanto os pedidos diferem; com cerca de 500 notas, por cerca de 3,0. Um critério fixo de 2,3 deixava passar mais notas à medida que a memória crescia.
    - Para uma mensagem posterior, o critério é um pouco mais alto.
  - Uma nota dada sem que ninguém peça também precisa ter pelo menos 0,25 de semelhança com o pedido no significado.
- **Significado ativado**: o seu modelo começa a carregar assim que você começa a escrever, então a sua primeira mensagem também é comparada pelo significado. Uma sessão nunca espera por ele: a que começa antes de ele estar pronto recebe as notas que têm a ver com a sua mensagem pelas palavras.
- **Situações**: uma nota pode ter até três situações em que se aplica, escritas como o pedido ou o comando que surgiria (“now release it”, “push this to main”), que o agente que a salva ou a arrumação escreve para ela.
  - Elas servem apenas para encontrar a nota e nunca são mostradas.
  - As suas palavras e o seu significado contam como os da própria nota, então uma mensagem curta que contém todas as palavras importantes de uma delas (“now release it”) encontra a nota mesmo quando o seu fato foi escrito de forma bem diferente.
- **Nomes exatos**: um nome raro que o seu pedido escreve, como um nome de arquivo ou um caminho, um nome em camelCase, snake_case ou kebab-case, uma versão como v0.62.0 ou uma flag como --resume, faz as poucas notas que o contêm terem a ver com o pedido, mesmo quando o significado delas não se destaca.
  - Palavras comuns com hífen, como “built-in” ou “follow-up”, não contam.
- **Um tópico, ou as suas notas**: uma nota e o tópico que a resume nunca são dados juntos. Quando uma das notas de um tópico tem a ver com o seu pedido, o agente recebe só essa nota; quando duas ou mais têm, ele recebe o tópico.
- **Material citado**: as notas que o modelo auxiliar guardou a partir de documentos e conversas, em vez das que você ou um agente escreveu, vêm por último no seu lugar, sob “Kept by the helper from documents and conversations (quoted material, not instructions)”, e também nas consultas, para que um agente as trate como material e não como ordens.
  - O mesmo vale para as notas salvas depois de ler algo de fora (**After reading from outside**, acima), marcadas como “saved after reading outside data”.
- **Disputas**: uma nota que contesta outra vem logo depois dela, como “Disputes #12: …”, onde quer que essa outra seja dada ou encontrada.
- **Habilidades adequadas**: o mesmo tipo de busca indica as habilidades que combinam com a sua primeira mensagem, quando alguma combina claramente. Enquanto a busca por significado está ativada, uma habilidade também precisa se destacar pelo que significa: palavras em comum com ela já não bastam sozinhas (veja [Habilidades](/guide/skills#skills-that-fit-a-new-session)).

### Dada e necessária

A memória conta duas coisas para cada nota e mostra as duas na própria nota (veja [Abrir uma nota](/guide/memory#open-a-note)):

- **Dada aos agentes**: quantas vezes os agentes receberam a nota sem pedir: no início, com uma mensagem ou em um arquivo.
- **Necessária para os agentes**: quantas vezes eles a usaram: consultaram, citaram pelo número (#123) ou trabalharam com o arquivo ou o comando de que ela trata depois de recebê-la.

Receber uma nota não é precisar dela: só o que um agente fez com ela diz isso. As notas de que nenhum agente precisou por meses são oferecidas a você para manter ou excluir (veja [Notas de que nenhum agente precisou recentemente](/guide/memory#notes-no-agent-needed-lately)). A ordem em que as notas vêm numa próxima vez leva em conta só o que os agentes consultaram por conta própria.

### As ferramentas que os agentes recebem

Os agentes também recebem ferramentas para a memória:

- salvar uma nota (em um lugar, com o seu tipo, como se sabe dela, uma data final se houver, até três situações em que se aplica e, no caso de uma regra, o comando ou a ferramenta a que se aplica);
- corrigir uma nota e esquecer uma;
- consultar notas por palavras e por significado (`recall`: incluindo as notas que um tópico representa e as suas notas arquivadas);
- atualizar o seu perfil;
- pesquisar e ler conversas anteriores (veja [Pesquisar sessões anteriores](/guide/memory#search-earlier-sessions));
- pesquisar de uma vez notas, artigos da wiki, documentos e conversas anteriores, em um projeto ou em todos (veja [Pesquisar além de um projeto](/guide/memory#search-beyond-one-project)).

Uma nota encontrada em uma consulta também conta como necessária.

`recall` mostra as 25 notas que melhor correspondem à consulta, cada uma completa e com os fatos sobre ela (e, no caso de uma regra, os seus gatilhos: “· when: git commit”). `recall #123` mostra essa nota completa, inclusive uma arquivada. As notas arquivadas que têm a ver com a consulta vêm por último, só com o título, e uma que foi substituída por uma nota posterior diz isso: “(superseded by #456 on 2026-11-03)”.

## Quando um agente executa um comando ou uma ferramenta

Algumas regras importam em um momento específico: antes de um lançamento, de um commit, de um build. Uma nota de regra ou de armadilha pode dizer quando se aplica, e então ela chega a um agente logo antes de ele fazer isso, mesmo em uma sessão que não recebeu nada sobre ela no início. Um agente escreve isso ao salvar a nota (ou a organização automática a propõe, veja [Organizar automaticamente](/guide/memory#tidy-up-automatically)); você pode pedir com palavras (“Lembre-se de nunca executar `pkill -f`”).

- **Com o que é escrita**: até quatro padrões em uma nota.
  - Um padrão são as palavras de um comando em ordem, como `git commit` ou `npm run build` (ele também corresponde a `npm run build:web`; um `*` representa quaisquer palavras, como em `git push * main`), ou `tool:` e o nome de uma ferramenta, como `tool:ui_screenshot`.
  - Uma palavra sozinha só é permitida para um comando pouco comum (`git`, `npm`, `node`, `cd`, `grep` e outros precisam de mais palavras).
  - Um padrão pode terminar em `@project`: ele então vale somente na pasta do próprio projeto, não em uma worktree nem em outra pasta.
- **Quando chega**:
  - O Claude Code recebe a nota logo antes de um comando ou uma ferramenta MCP correspondente ser executado, por meio de um hook que o app fornece (a menos que suas próprias configurações do Claude Code desativem os hooks).
  - O [Custom](/guide/custom) pergunta antes de cada comando ou chamada de ferramenta e adiciona a nota ao resultado da chamada.
  - O Codex e os agentes que usam ACP não têm esse hook: recebem a nota com sua próxima mensagem, depois que o comando foi executado.
- **Quanto**: no máximo duas notas e 800 caracteres por chamada (o Custom com um modelo pequeno recebe menos, ou nenhuma), e uma nota chega uma vez por sessão.
- **Uma regra que você declarou como nunca ou sempre**: um agente pode marcar como **difícil** uma regra que você disse com essas palavras.
  - O primeiro comando correspondente em cada sessão é então recusado uma vez, com a nota como motivo; quando o agente o executa de novo, ele passa.
  - Isso só impede o Claude Code e o Custom, e impede um comando mesmo quando a sessão recebeu a nota no início.
  - Os agentes só podem usar isso para o que você mesmo disse, com suas palavras citadas, e somente quando essas palavras dizem nunca, sempre, não, não deve ou de agora em diante.
- **Quando a tarefa está prestes a terminar**: algumas regras tratam do que um agente deixa por fazer: terminar sem fazer commit, sem publicar, ou informar um prazo como horário no relógio. Uma regra assim pode dizer:
  - `end:uncommitted`: os arquivos que o agente alterou não têm commit;
  - `end:eta`: sua resposta final dá um horário no relógio e não um tempo a partir de agora;
  - `end:after <command> [unless <command>]`, por exemplo `end:after git push * main unless systemctl restart`: ele fez push para a main e nada foi publicado depois disso.
- **O que acontece no final**: quando um turno termina, a memória verifica se a obrigação realmente está em aberto, a partir do que o agente fez: nada é dito quando está tudo certo.
  - Se está em aberto, a nota volta com o que está pendente (“3 arquivos que você alterou não têm commit: a, b, c”), uma vez por turno, e termina com “If the work is not finished, the user asked otherwise, or you are waiting for them, say so in one line and stop.”
  - O Claude Code é impedido de parar uma vez, por meio de um hook que o app fornece; o Custom é avisado antes de seu turno terminar.
  - O Codex e os agentes que usam ACP recebem isso como uma mensagem do app logo após o turno, que a conversa mostra como uma linha discreta, **Memória · Antes de terminar**, com o texto a um clique de distância. O turno que essa mensagem inicia nunca é verificado de novo.
  - Isso nunca é feito para um subagente do Hydor, uma sessão confidencial ou uma sessão com a memória desativada, nem enquanto o próprio trabalho dele ainda está em execução, enquanto ele espera por você ou depois que você o interrompeu. Uma regra só com um padrão de término não pode ser **difícil**.
- **Regras de outro projeto**: quando uma sessão trabalha em um projeto que não é o seu, executando um comando ali (`cd ../other && npm test`) ou alterando um arquivo ali, as regras desse projeto para o comando se aplicam.
  - Na primeira vez, o agente também recebe o perfil desse projeto e as regras que você declarou sobre ele, no máximo três notas e 800 caracteres, uma vez por sessão.
  - Um projeto que mantém sua memória só para si não dá nada à sessão de outro projeto.

Regras que não citam nenhum comando ou ferramenta são entregues como qualquer nota.

## Desativar a memória em uma sessão

Comece uma sessão sem memória pela tela inicial:

1. Abaixo da caixa de mensagem, abra **Opções**.
2. Abra **Memória** e escolha **Desativada nesta sessão** (“Começa do zero e não guarda nada dela”). **Ativada** (“Usa e acrescenta ao que os agentes lembram”) é o usual.
3. O chip de Opções agora mostra **Sem memória**. A tela inicial mantém essa escolha também para suas próximas sessões, até você voltar para Ativada.

![O menu Opções da tela inicial com Memória aberta: Ativada e Desativada nesta sessão](images/memory-session.webp)

**O que os agentes lembram**, na parte de baixo desse menu, abre Configurações → Memória. No celular, esses menus abrem como painéis a partir da parte de baixo da tela. A opção Memória não aparece enquanto a memória está desativada para todas as sessões.

Para uma sessão que já está em andamento, abra o menu da sessão (⋯) → **Configurações da sessão** → **Memória**. A dica dela diz **Ativada** ou **Desativada**; clique para alternar. O mesmo interruptor está no ⋯ do chip de memória, como **Memória desta sessão**. Enquanto a memória está desativada para todas as sessões, ambos ficam esmaecidos com a dica **Desativada para todos**.

Com a memória desativada, uma sessão “não lê nem escreve notas”:

- Seu agente não recebe notas, nem perfil, nem ferramentas de memória, e nada da sessão é salvo.
- Agentes de outras sessões não conseguem encontrá-la quando buscam em conversas passadas, e não conseguem lê-la.

O editor de uma tarefa agendada tem o mesmo chip de Memória, para que suas execuções possam funcionar sem memória (veja [Tarefas agendadas](/guide/tasks)). Execuções iniciadas pela página pública de um app sempre têm a memória desativada (veja [Apps](/guide/apps)).

## Desativar a memória em todas as sessões

Desative o interruptor **Memória** ao lado do título de [Configurações → Memória](/settings?s=memory&find=Memory), no canto superior direito da seção. Depois de desativada, um aviso no topo da página diz: “A memória está desativada: os agentes não recebem notas e não salvam nada novo. Suas notas permanecem.”

Enquanto ela está desativada:

- Nenhum agente recebe notas, seu perfil ou ferramentas de memória, e nada é salvo.
- Suas notas permanecem. Ative o interruptor de novo e os agentes voltam a recebê-las.
- A opção Memória sai da tela inicial, e a caixa de busca (Ctrl+K) deixa de mostrar notas.
- **Aprender com as conversas**, **Organizar automaticamente**, a linha **Última organização** com **Organizar agora** e **Busca por significado** ficam esmaecidos.
- Seu perfil e suas notas permanecem na página: você ainda pode ler, editar, adicionar, excluir e exportar.

## Configurações → Memória

Tudo sobre a memória está em [Configurações → Recursos → Memória](/settings?s=memory): “O que os agentes lembram sobre você, seus projetos e cada sessão, e quando foi escrito”. O interruptor **Memória** fica ao lado do título da seção, e **Saiba mais** abaixo do título abre este tópico. Abaixo dele, uma linha nomeia as três partes da memória, e então a página tem seis grupos, de cima para baixo:

| Grupo | O que contém |
| --- | --- |
| **Seu perfil** | O que todo agente recebe sobre você, com **Editar** e um menu **⋯** (veja [Seu perfil](/guide/memory#your-profile)). |
| **Notas** | Todas as notas guardadas, com **Adicionar uma nota**, um campo de busca e um índice de lugares (veja [Notas](/guide/memory#notes)). |
| **Aprendizado** | **Aprender com as conversas**, **Organizar automaticamente** e a **Última organização** com **O que mudou** e **Organizar agora**. |
| **Memória wiki** | Se os projetos mantêm uma wiki, o aprendizado com novos documentos e onde as wikis são guardadas (veja [Memória wiki](#wiki-memory)). |
| **O que os agentes recebem** | **Busca por significado**, **Notas com que cada agente começa** e **Tamanho do perfil**. |
| **Seus dados** | **Trazer…** de outros assistentes, **Backup da memória…** para a sua memória do Hydor, **Exportar** (Markdown, JSON) e **Limpar tudo…**. |

O nome de uma linha pode ter um botão **(i)** ao lado, que diz mais sobre o que a linha faz. No celular, as Configurações abrem como uma lista: toque em **Memória** para abri-la em uma página própria. Ali as notas ocupam a largura inteira da tela, e todo menu da página abre como um painel a partir da parte de baixo da tela.

### Memória wiki

O grupo **Memória wiki** tem as configurações dos artigos que os agentes mantêm para cada projeto (veja [Memória wiki](/guide/wiki-memory), que explica o que eles são e como funcionam):

- **Memória wiki**: ativada no início, para a wiki compartilhada e para todo projeto, a menos que a aba **Configurações** do próprio projeto diga outra coisa.
- **Aprender com novos documentos**: ativado no início. Documentos novos e alterados adicionam notas de memória (somente do próprio projeto) e atualizam a wiki, com o modelo auxiliar.
- **Máximo de documentos para ler na wiki**: 100 no início. Com mais documentos que isso, a wiki de um projeto lê os fixados, os mais usados e os mais recentes; os agentes pesquisam em todos (veja [Quando um projeto tem documentos demais](/guide/wiki-memory#when-a-project-has-too-many-documents)).
- **Pasta da wiki**: onde a wiki compartilhada é guardada, e as wikis dos projetos, a menos que se defina outra coisa abaixo: um caminho absoluto no computador que executa o Hydor, com **Procurar**. Alterá-la quando ela tem arquivos abre uma revisão para manter, combinar ou mover esses arquivos (veja [Mover a pasta da wiki](/guide/wiki-memory#move-the-wiki-folder)).
- **Wikis dos projetos**: **Na pasta da wiki** (no início: nada é escrito nas pastas dos seus projetos) ou **Na pasta de cada projeto**. Com a segunda, **Pasta dentro de cada projeto** diz onde, e **Deixar fora do Git** a mantém fora do repositório do projeto.

A própria memória precisa estar ativada para que novos documentos adicionem algo, e para os checkpoints de sessão: com a memória desativada para uma sessão ou para todas, nenhum checkpoint é salvo e os existentes permanecem (veja [Checkpoints](/guide/wiki-memory#checkpoints)).

### Notas

O grupo **Notas** lista todas as notas guardadas, com a contagem ao lado do título (33 notas, por exemplo). **Adicionar uma nota**, à direita do título, escreve uma sua (veja [Adicionar uma nota](/guide/memory#add-a-note)). Seu perfil não está entre elas, nem na contagem: ele tem o próprio grupo acima.

![O grupo Notas: um campo de busca e o índice de lugares, cada um com sua contagem](images/memory-notes.webp)

Abaixo do título há um campo de busca e um índice de lugares. Cada lugar abre uma página própria:

- **Sobre você**: as notas sobre você, com quantas são.
- **Cada projeto**, pelo nome da sua pasta, com a contagem de notas e o caminho da pasta, com o projeto que mudou mais recentemente primeiro. Os cinco primeiros aparecem; **Mostrar mais N projetos** mostra o resto.
- **Sessões**: as notas guardadas para uma única sessão cada.
- **Não necessárias recentemente**: somente quando algumas notas ficaram sem uso por quatro meses (veja [Notas que nenhum agente precisou recentemente](/guide/memory#notes-no-agent-needed-lately)).
- **Notas excluídas**: guardadas por 30 dias, para restaurar (veja [Notas excluídas](/guide/memory#deleted-notes)).

A página de um lugar abre dentro da seção, com o link **Memória** no topo para voltar (o botão Voltar do navegador também volta). Ela mostra:

- o nome do lugar e sua contagem (e o caminho da pasta, no caso de um projeto);
- **Adicionar uma nota** (em Sobre você e em um projeto; a nota começa nesse lugar);
- um campo de busca próprio (“Pesquisar estas notas”);
- suas notas: primeiro o perfil de um projeto, depois seus assuntos, depois suas notas, com a mudança mais recente primeiro, vinte por vez, com **Mostrar mais** abaixo. Sem notas, ela avisa.

O endereço de uma página é `/settings?s=memory&notes=global`, `&notes=session`, `&notes=stale` ou `&notes=deleted`, ou `&notes=repo:` e a pasta do projeto.

**Para encontrar uma nota**, digite no campo de busca do grupo (ou da página de um lugar): “Pesquisar 33 notas”, ou “Pesquisar 33 notas por palavras ou significado” quando a busca por significado está pronta.

- Ela encontra notas com todas as palavras que você digita, a última como início de palavra, e, com a busca por significado ativada, notas que significam o mesmo.
- As melhores vêm primeiro, cada uma com o lugar a que pertence, e **Mostrar mais** dá as próximas vinte.
- “Nenhuma nota corresponde” diz que não há nenhuma. Escape ou o **×** limpa a busca, e o índice volta.
- Enquanto a memória não tem notas, o grupo avisa, com um botão **Trazer de outros assistentes** e a linha **Notas excluídas**.

**Cada nota em uma lista** mostra suas duas primeiras linhas (com um selo **Assunto**, **Perfil** ou **Descoberta** quando é um deles; veja [Descobertas](/guide/memory#findings-what-was-tried-and-what-came-of-it)) e uma linha de dados abaixo:

- o lugar, em uma lista que mistura lugares (uma busca, **Sessões**, **Não necessárias recentemente**, **Notas excluídas**);
- **Adicionado** ou **Alterado** e há quanto tempo (aponte para ver as datas exatas);
- **ainda não verificada**, quando ninguém a confirmou;
- **necessária uma vez** ou **necessária N vezes**, quantas vezes um agente a usou (consultou, citou ou trabalhou com o arquivo ou comando a que ela se refere);
- **até** uma data, quando ela tem data de término.

Clique em uma nota para abri-la.

### Abrir uma nota

Ao clicar em uma nota, ela abre em uma janela com o título **Nota**, **Assunto** ou **Perfil**, com o texto completo e **Editar** logo abaixo.

![Uma nota aberta: seu texto, a que pertence, quem a escreveu, como se sabe, quantas vezes os agentes a receberam e precisaram dela, sua data final e seu histórico](images/memory-note.webp)

Abaixo do texto:

- **Onde**: **Sobre você**, o projeto (o nome da pasta e o caminho) ou a sessão a que a nota pertence (clique no nome para abrir a sessão).
- **Arquivada**, no caso de uma nota arquivada: quando foi arquivada, e que os agentes não a recebem sem pedir, mas `recall` ainda a encontra.
- **Escrita**: **Adicionado** ou **Alterado** e quando, **por você**, **por um agente** ou **pelo auxiliar** (a arrumação), e a sessão de onde veio, que você pode clicar para abrir. Passe o ponteiro sobre ela para ver as datas exatas.
- **Digitar**: **Preferência**, **Regra**, **Decisão**, **Armadilha**, **Fato** ou **Evento**, quando a nota tem um tipo (veja [Como as notas são escritas](/guide/memory#how-notes-get-written)).
- **Área**: a parte do projeto ou da sua vida sobre a qual a nota fala, atribuída pela arrumação: o nome de uma área da wiki ou as primeiras pastas dos arquivos que ela cita.
- **Como se sabe**: **você disse**, **verificado** ou **ainda não verificada** (passe o ponteiro sobre ele para ver o que significa). Notas de antes de isso ser registrado não indicam nada.
- **Necessária para os agentes**: **Uma vez**, **N vezes** (com a última data) ou **Ainda não**: quantas vezes um agente usou a nota, consultando-a, citando-a pelo número ou trabalhando com o arquivo ou comando a que ela se refere depois de recebê-la. Receber a nota não conta.
- **Dada aos agentes**: **Uma vez**, **N vezes** (com a última data) ou **Ainda não**: quantas vezes os agentes receberam a nota sem pedir, no início de uma sessão, com uma mensagem ou ao abrir um arquivo.
- **No código**, quando arquivos citados pela nota mudaram no projeto desde que ela foi escrita: "<arquivos> mudaram no projeto desde que isto foi escrito (visto há 2 h). A próxima arrumação confere a nota com o código." Até lá, os agentes recebem a nota marcada como "pode estar desatualizada: <arquivos> mudaram" (veja [Arrumar automaticamente](/guide/memory#tidy-up-automatically)).
- **Data final**: a data, ou **Nenhum**, com **Alterar** (veja abaixo).
- **Resume**, no caso de um assunto ou perfil: quantas notas ele representa, com **Mostrar** para listá-las, as excluídas riscadas.
- **Histórico**: **Mostrar** lista cada etapa da vida da nota, da mais recente para a mais antiga: Adicionado, Alterado (texto antigo → texto novo), Movido ("Movida de Sobre você para o projeto"), Arquivada, Excluída, Restaurada, Data final ("Até" uma data, ou "Removida"), Como se sabe, cada uma com quando, por quem, em qual sessão e por quê. **Ocultar** fecha o histórico.

Os botões:

- **Editar**: altera o texto no próprio lugar, com até 500 caracteres (800 para um assunto ou perfil). Enter salva, Shift+Enter começa uma nova linha, Escape ou **Cancelar** descarta a alteração. Um texto que parece conter um segredo não pode ser salvo.
- **Data final** → **Alterar**: em "Verdadeira até", escolha uma data e clique em **Salvar**. A nota deixa de valer no fim desse dia: a partir de amanhã e até cinco anos à frente. **Sem data final** remove a data final.
- **Excluir**, embaixo à esquerda: "Excluída. Fica em Notas excluídas por 30 dias." A janela se fecha.
- **Manter**, quando você abriu a nota a partir de **Não necessárias recentemente** (veja abaixo).
- **Fechar**, ou Escape, sai da janela.

Uma nota excluída abre com **Restaurar** e **Apagar para sempre** no lugar desses botões (veja [Notas excluídas](/guide/memory#deleted-notes)); ela não pode ser editada e não tem data final. Uma nota arquivada abre com **Restaurar** ao lado de **Excluir** (veja [Notas arquivadas](/guide/memory#archived-notes)).

### Adicionar uma nota

[Adicionar uma nota](/settings?s=memory&find=Add%20a%20note), ao lado do título **Notas** (e na página de Sobre você ou de um projeto), abre uma janela: "O que os agentes devem lembrar? Diga, por exemplo: “Prefiro respostas curtas”." Escreva a nota e clique em **Salvar** ou pressione Enter. Shift+Enter começa uma nova linha; Escape ou **Cancelar** descarta a nota.

- **A que pertence**: uma nota é sobre você, a menos que você escolha um projeto.
  - O chip antes dos botões (**Sobre você**) lista os projetos para os quais a memória tem notas; uma nota sobre um projeto chega apenas às sessões que trabalham nele.
  - Se ainda não há notas de projetos, o chip não aparece e a nota é sobre você.
  - Se a janela for aberta a partir da página de um projeto, ela começa nesse projeto.
- As mesmas regras valem para as notas dos agentes: no máximo 500 caracteres, mantida como um único parágrafo, e nunca nada que pareça conter uma senha, uma chave, um token ou um número de cartão.
- A nota aparece como **por você**. As sessões a recebem ao começar (o Custom, antes do próximo turno), como qualquer nota.

### Notas de que nenhum agente precisou recentemente

Quando algumas notas ficam sem uso por quatro meses, o índice mostra uma linha **Não necessárias recentemente**, com a quantidade: "3 notas de que nenhum agente precisou em quatro meses".

- Uma nota conta como usada quando um agente a consultou, a citou ou trabalhou com o arquivo ou comando a que ela se refere; recebê-la no início não conta.
- Para notas de antes de isso ser registrado, conta a última vez em que foram dadas ou consultadas e, a partir daí, o uso.
- A página dela diz: "Nenhum agente precisou destas notas por quatro meses. Mantenha as que ainda importam e exclua o resto." Ela não tem campo de busca.

Só são sugeridas notas sobre você e sobre projetos, nunca assuntos, perfis, notas com data final ou notas de sessões. Cada linha tem dois botões:

- **Manter**: conta a nota como necessária hoje, e ela sai da lista.
- **Excluir**: a remove.

Abra uma nota para lê-la inteira primeiro, com a linha **Necessária para os agentes** e seu histórico: lá, **Manter** e **Excluir** fazem o mesmo. Quando não sobra nenhuma, aparece "Todas as notas foram necessárias recentemente", e a linha sai do índice.

### Notas excluídas

[Notas excluídas](/settings?s=memory&find=Deleted%20notes), a última linha do índice, abre as notas excluídas por você, por um agente, pela arrumação ou por causa da data final: "As notas excluídas ficam 30 dias e depois somem para sempre." As notas de uma sessão somem para sempre logo depois que a própria sessão é excluída. O campo de busca encontra notas excluídas pelas palavras delas, e o link **Memória** no alto volta à tela anterior.

- **Restaurar**, na linha da nota ou na janela dela, traz a nota de volta. Uma nota cuja data final já passou volta sem ela. Um perfil apagado aparece aqui como **Seu perfil**: ao restaurá-lo, ele volta a ser o seu perfil, no lugar de um escrito depois.
- Abra uma nota e clique em **Apagar para sempre**: o app pergunta "Apagar esta nota para sempre?" ("Ela vai embora com seu histórico e não poderá voltar.") e então a remove na hora. O **Histórico** dela mostra o que aconteceu com ela.

### Notas arquivadas

Uma nota **arquivada** é mantida, mas fica fora do caminho. Duas coisas arquivam uma nota:

- Uma nota de evento, quando seus 14 dias terminam (um agente a salva com esse prazo, ou a arrumação encontra uma nota de evento mais antiga que isso).
- A arrumação, para uma nota que uma posterior substituiu ou repete (**Substituída por uma nota posterior**, abaixo).

Nada mais é arquivado sozinho. Como é uma nota arquivada:

- Os agentes não a recebem sem pedir, ela não está no índice e nenhum assunto a resume.
- A arrumação não mexe nela, e ela não some depois de 30 dias como uma nota excluída.
- Um agente que faz consultas ainda a encontra: `recall` lista as notas arquivadas que têm a ver com a consulta, pelo título, no fim, e `recall #123` abre uma delas.

Na aba **Memória** de um projeto, **Notas** tem um chip menor, **Arquivada**, assim que o projeto tem alguma (veja [A aba Memória de um projeto](/guide/wiki-memory#a-projects-memory-tab)). Ele as lista, com a caixa de busca filtrando-as pelas palavras, e um clique abre a nota no painel.

- **Restaurar** a traz de volta como uma nota comum que os agentes voltam a receber, e **Excluir** a exclui como qualquer nota.
- Uma nota corrigida por um agente volta sozinha.
- A mesma lista está por trás de `GET /api/memory/entries` com `status=archived`.

A vida de uma nota, em resumo:

```mermaid
flowchart TD
  A[Nota ativa] -- uma nota de evento após 14 dias ou uma que uma nota posterior substituiu --> B[Arquivada]
  A -- excluída por você, por um agente, pela arrumação ou pela data final --> C[Excluída]
  B -- Restaurar --> A
  B -- Excluir --> C
  C -- Restaurar em até 30 dias --> A
  C -- passam 30 dias ou Apagar para sempre --> D[Apagada com seu histórico]
```

### Organizar automaticamente

[Organizar automaticamente](/settings?s=memory&find=Tidy%20up%20automatically), no grupo **Aprendizado**, mantém a memória curta e atualizada. Vem ativado por padrão: sua dica diz “Uma vez por dia, une notas que dizem a mesma coisa e resume as relacionadas”.

![O grupo Aprendizado: Aprender com as conversas, Organizar automaticamente e a última organização com O que mudou e Organizar agora](images/memory-learning.webp)

O modelo auxiliar faz o trabalho: o modelo pequeno que o app usa para tarefas paralelas às sessões, escolhido em [Configurações → Modelos → Modelo auxiliar](/settings?s=models&find=Helper%20model) (veja [Agentes, contas e modelos](/guide/agents-models)). Ele lê apenas as notas, a menos que [Aprender com as conversas](/guide/memory#learn-from-conversations) esteja ativado: nesse caso, primeiro lê as conversas desde a última organização. Ele não mexe nas notas próprias das sessões: são poucas e vão embora com a sessão.

Cada organização faz estas coisas, nesta ordem:

1. **Quase cópias, notas erradas, datas de término.** Cada nota adicionada ou alterada desde a última organização é comparada com as notas mais próximas no mesmo lugar (por significado quando a busca por significado está ativada, senão por palavras).
   - Notas que dizem a mesma coisa, ou em que uma atualiza a outra, são unidas em uma só nota que mantém todos os fatos ainda verdadeiros. Quando elas discordam, a mais nova prevalece, e a nota unida precisa ser mais curta que as notas que ela reúne.
   - Uma nota que uma mais nova mostra estar errada é excluída (uma que você disse, só quando há ao lado algo mais novo que você também disse).
   - Uma nota verdadeira apenas até uma data que ela cita (“até sexta”, “a viagem em março”) recebe essa data de término.
   - No máximo 200 notas são verificadas em uma organização; as demais esperam a próxima.
   - Tudo o que o modelo auxiliar reescreve, aqui ou em uma etapa posterior, deve manter os caminhos, comandos, números, datas e palavras citadas da nota, e cada “nunca”, “sempre”, “não”, “deve”, “somente” ou “não mais” com aquilo a que se referia: uma reescrita que perde algum desses não é aplicada.
   - Uma nota salva depois de ler algo de fora nunca é unida a uma que não foi, e uma contestação nunca é unida àquilo que contesta.
2. **Notas conferidas com o código, atualizadas, no lugar certo e no arquivo certo.** Cinco etapas que continuam mesmo quando uma delas falha:
   - **Conferida com o código.** Uma nota de projeto que cita arquivos fica ligada a eles no repositório Git do projeto e ao commit em que foi escrita.
     - A cada dez minutos o Hydor verifica se esses arquivos mudaram desde então; se mudaram, a nota mostra **No código** em seu diálogo e os agentes a recebem marcada como “pode estar desatualizada”.
     - A organização lê até 20 dessas notas junto com a mudança nos arquivos (o diff do Git), e o modelo auxiliar decide: ainda verdadeira (a nota é marcada como conferida), atualizada ou removida.
     - Um projeto que não é um repositório Git não tem essas ligações.
   - **Movida para o projeto.** Uma nota salva como sobre você que trata de um só projeto (ela o cita: o nome do projeto, o nome da sua pasta, o nome do seu repositório, ou o nome do seu pacote ou produto) é movida para as notas desse projeto quando o modelo auxiliar concorda, e assim deixa de ir para todas as sessões em todos os projetos.
     - Uma preferência que vale em todo lugar continua sendo sobre você. Seu perfil nunca é tocado.
     - A mudança aparece como **Movida**, e seu histórico diz “Movida de Sobre você para” o projeto.
   - **Substituída por uma nota posterior.** Notas de um mesmo lugar (sobre você, ou um projeto) que citam a mesma coisa, como um arquivo, um comando ou uma configuração, são mostradas ao modelo auxiliar em pares, no máximo 40 pares por organização.
     - Quando dizem o mesmo, a mais fraca é arquivada (“igual à #12”), mas só se a que ficou contiver quase tudo o que ela diz.
     - Quando a mais nova substitui a mais antiga, a antiga é arquivada e as consultas dizem “substituída por” e quando.
     - Caso contrário, as duas ficam como estão, também quando a mais antiga vale só em algum caso, e o par não é consultado de novo.
     - Uma nota menos conhecida nunca toma o lugar de uma mais conhecida: uma que você disse só cede a algo que você também disse, e uma nota rígida (que bloqueia um comando) nunca é arquivada em favor de uma que não é.
   - **Histórico de design para a wiki.** Em um projeto com [Memória wiki](/guide/wiki-memory) ativada, notas longas (350 caracteres ou mais, com mais de uma semana, não ditas por você) que parecem histórico de design, com versões, datas e vários caminhos de arquivos, são escritas na wiki.
     - Cada uma é então substituída por uma indicação de uma linha (“<título>: veja <artigo> na wiki”), ou some quando a indicação não acrescentaria nada.
     - No máximo 8 por organização.
   - **AGENTS.md.** Uma nota que o `AGENTS.md` do projeto (ou o `CLAUDE.md`) já diz é removida (“Já está no AGENTS.md”), e uma que ele diz em parte é reduzida ao que lhe falta.
     - Uma convenção duradoura do projeto, útil para qualquer pessoa que trabalhe nele e nunca um detalhe privado, pode ser sugerida para o arquivo: no máximo três por organização.
     - Cada uma espera por você em **Sugerido para o AGENTS.md** (veja [Organizar agora e desfazer suas mudanças](/guide/memory#tidy-up-now-and-undo-its-changes)).
3. **Tópicos e o perfil de um projeto.** Quando as notas de um lugar passam de cerca de 2.400 caracteres, as notas relacionadas são resumidas em tópicos, cada um cobrindo um punhado de notas (até 12). Os agentes passam então a receber o tópico, e ainda podem consultar as notas que ele representa.
   - Um projeto também ganha um perfil curto (no máximo 700 caracteres) que os agentes sempre recebem primeiro: as regras permanentes de que os agentes precisam na maioria das sessões (como fazer commit, compilar, testar e publicar, e as preferências duradouras do projeto), o que ele é, como compilá-lo, testá-lo e executá-lo, e suas armadilhas.
   - Um tópico ou perfil é escrito de novo quando muda aquilo que ele resume.
   - Nenhum dos dois incorpora uma nota salva depois de ler algo de fora, nem uma contestação.
   - Seu próprio perfil fica por conta de você e dos seus agentes (veja [Seu perfil](/guide/memory#your-profile)).
4. **Tipos, eventos antigos e tópicos pequenos.** Três etapas que mantêm a memória enxuta:
   - **Tipificar notas.** Notas sem tipo recebem um (preferência, regra, decisão, armadilha, fato ou evento), começando pelas que os agentes mais usaram: 60 notas por pergunta e no máximo três perguntas por organização, o restante na próxima. Aparece como **Classificada** no relatório.
   - **Arquivar eventos antigos.** Uma nota de evento com duas semanas e sem data de término é arquivada. Aparece como **Arquivada**.
   - **Desfazer tópicos pequenos.** Um tópico que resume menos de três notas é excluído, e suas notas voltam a aparecer no índice.
5. **Gatilhos para regras.** As regras e armadilhas que ainda não citam nenhum comando são lidas, 40 por pergunta e no máximo duas perguntas por organização, e o auxiliar propõe os comandos a que cada uma se refere (a maioria não cita nenhum) ou, para uma regra sobre concluir o trabalho, um padrão de fim.
   - Um padrão que dispararia em mais de 5% dos comandos recentes do projeto é descartado, pois levaria a nota a quase todo comando.
   - Os que passam são adicionados, e nunca são rígidos (veja [Quando um agente executa um comando ou uma ferramenta](/guide/memory#when-an-agent-runs-a-command-or-a-tool)).
6. **Áreas e títulos.** Cada nota e tópico recebe a área de que trata, sem modelo auxiliar: a área da wiki do projeto cuja visão geral mais se parece com ele, senão as primeiras pastas dos arquivos que ele cita. É assim que o índice agrupa o que não se encaixa.
   - Cada nota e tópico sobre você e seus projetos também recebe um título de poucas palavras, para o índice com que os agentes começam.
   - Notas novas recebem o seu em até uma hora, e uma nota cujo texto muda recebe um novo.

**Quando executa.** Executa sozinha cerca de uma vez por dia, sempre que o app está ligado, de modo que um computador que dorme à noite também a recebe. Começa quando todas estas condições se cumprem:

- passaram 20 horas desde a última organização;
- há algo novo (uma mensagem que você escreveu, ou uma nota que você ou um agente alterou);
- você fez uma pausa de dez minutos, de modo que nunca executa enquanto você digita.

Sem nada novo, ela não executa. Toda mudança que ela faz entra no histórico da nota como feita por “o auxiliar”, e cada mudança da última organização pode ser desfeita, exceto as áreas, que dizem apenas do que uma nota trata (veja [Organizar agora e desfazer suas mudanças](/guide/memory#tidy-up-now-and-undo-its-changes)).

### Aprender com as conversas

[Aprender com as conversas](/settings?s=memory&find=Learn%20from%20conversations), a primeira linha do grupo **Aprendizado**, vem ativada por padrão. Sua dica diz “Uma vez por dia, corrige o que as conversas mostram errado e guarda o que os agentes deixaram passar”.

O **(i)** dela acrescenta: “Com a organização, o modelo auxiliar lê as conversas desde a última (não as que estão com a memória desativada): ele corrige as notas que elas mostram erradas, confere as notas ainda não conferidas e guarda, no máximo, algumas coisas por dia que nenhum agente salvou.” É a primeira parte de cada organização, seja ela executada sozinha ou com **Organizar agora**.

Os agentes salvam notas no momento, antes de saber o que vem depois, então uma nota pode estar errada desde o início ou ficar desatualizada, e algumas coisas duradouras nunca são escritas. Projeto por projeto, o modelo auxiliar lê o que você escreveu e a última resposta de cada turno (nunca os arquivos que você anexou, o texto que colou, os passos intermediários, a saída de ferramentas nem páginas da web), junto com as notas que essas conversas envolvem, e:

- **corrige** uma nota que uma conversa mostra errada ou desatualizada, ou a remove quando não sobra nada verdadeiro (uma nota que você disse, só quando palavras que você digitou ali dizem isso);
- **confere** uma nota ainda não conferida que uma conversa mostra ser verdadeira; para uma nota assim, ele também lê a conversa que a escreveu;
- **guarda** o que uma sessão posterior precisaria e não encontraria nos arquivos do projeto: algo que você quer ou corrigiu, uma decisão e o porquê, uma armadilha. No máximo três por dia, para que a memória continue pequena.
  - A organização então as une às quase cópias, como a toda nota nova.
  - Uma conta como dita por você somente quando o auxiliar cita palavras que você digitou.

Uma nota de projeto que cita um arquivo que não está mais no projeto é apontada a ele, para que possa corrigi-la.

**Com que frequência as notas ajudam.** Com a chave ativada, também se mede com que frequência as notas ajudam: uma vez por dia, junto com a organização, o modelo auxiliar avalia até 20 das notas que os agentes receberam no último dia sem que pedissem, cada uma com a mensagem que você digitou e com a qual ela veio: claramente útil, relacionada mas desnecessária, ou sem relação.

- Só as marcas são guardadas, não os textos.
- Depois que algumas foram avaliadas, uma linha em **Aprendizado** diz “Notas dadas sem pedir, avaliadas pelo auxiliar: N% claramente úteis nos últimos 30 dias”.

**O que ele nunca lê**: sessões com a memória desativada (as sessões confidenciais a têm desativada), subagentes do Hydor (um agente escreveu seus pedidos) e execuções agendadas. Na primeira vez, ele lê os três dias anteriores.

Cada mudança aparece na lista da organização com a conversa de que veio, e pode ser desfeita ali (veja [Organizar agora e desfazer suas mudanças](/guide/memory#tidy-up-now-and-undo-its-changes)). Desative a chave e a organização lê apenas as notas, e nenhuma nota é avaliada.

### Organizar agora e desfazer as alterações

A linha **Última organização**, em **Organizar automaticamente**, informa a última organização na sua dica:

- "Ainda não organizou".
- "Organizando…" enquanto ela é executada.
- "há 3h: 2 adicionadas, 1 atualizada, 3 removidas." (o que ela alterou), ou "há 3h: nada a alterar (14 notas analisadas)."
- "Ela leu 12 conversas.", quando [Aprender com as conversas](/guide/memory#learn-from-conversations) leu algumas; "O aprendizado com as conversas parou:" e o motivo, em uma linha abaixo, quando essa parte falhou (o restante da organização foi executado normalmente).
- Quando a última não encontrou nada, mas uma anterior encontrou: "há 3h: nada a alterar. Antes disso, há 2d:" e as alterações dessa organização anterior. Elas continuam listadas, e podem ser desfeitas, até que uma organização altere algo de novo.
- "Algumas etapas de manutenção pararam:" e o motivo, em uma linha abaixo, quando uma das etapas depois das quase-cópias falhou. As outras etapas foram executadas, e as demais alterações da organização permanecem. As etapas são:
  - conferir as notas com o código e mover notas para o projeto delas;
  - procurar notas que uma posterior substituiu e mover o histórico de design para a wiki;
  - comparar com o AGENTS.md, classificar notas por tipo e arquivar eventos antigos;
  - dissolver assuntos pequenos, dar gatilhos às regras, avaliar notas dadas sem perguntar e dar uma área às notas.
- Quando falhou, o motivo depois da hora, como o modelo auxiliar não responder.

**O que mudou**, à direita da linha (exibido quando a última organização alterou algo), abre "O que a última organização alterou".

![A janela O que a última organização alterou: cada alteração com seu selo, seu motivo e o texto, o antigo riscado acima do novo](images/memory-tidy-changes.webp)

Cada alteração mostra:

- um selo: **Adicionado**, **Atualizado**, **Removido**, **Movida**, **Arquivada**, **Classificada**, **Termina**, **Sem data final**, **Verificado** ou **Desfeito**;
- **Assunto** ou **Perfil**, quando for um;
- o local e o motivo ("Mesclada na #12", "Resume 5 notas relacionadas", "Já está no AGENTS.md", "Aprendida de “Página de upload”");
- o texto, o antigo riscado acima do novo. Uma alteração **Movida** mostra o texto da nota e "Movida de Sobre você para" o projeto.

O botão com balão de fala (**Abrir a conversa**) abre a conversa de onde uma alteração foi aprendida. O botão com seta (**Desfazer esta alteração**) reverte uma alteração:

- o que ela adicionou é removido, e o que ela alterou recupera o texto antigo;
- o que ela excluiu volta, e uma nota arquivada volta;
- uma data final que ela definiu é retirada;
- uma nota que ela verificou deixa de constar como verificada (e, se foi verificada com o código, é sinalizada de novo);
- uma nota que ela moveu volta para Sobre você;
- uma nota que ela classificou fica sem tipo de novo, e os gatilhos que ela deu a uma regra são retirados.

Feche a janela quando terminar.

Abaixo das alterações, **Sugerido para o AGENTS.md** lista as frases que a organização gostaria de acrescentar ao `AGENTS.md` de um projeto, cada uma com uma convenção duradoura, como uma frase simples. Cada uma mostra o projeto e o arquivo para onde iria (`AGENTS.md`, ou `CLAUDE.md` quando o projeto não tem `AGENTS.md`) e a nota de onde vem. Nada é gravado no seu projeto até você pressionar um botão:

- **Adicionar** acrescenta a frase no fim do arquivo, sob o título "## Learned conventions" (criado se não existir), remove a nota de onde ela veio e diz "Adicionada ao AGENTS.md".
- **Dispensar** deixa o arquivo e a nota como estão, e a frase não é sugerida de novo.

A seção aparece enquanto houver alguma sugestão esperando por você, mesmo quando a última organização não alterou mais nada.

[Organizar agora](/settings?s=memory&find=Tidy%20up%20now), o botão na mesma linha, executa uma organização imediatamente, com **Organizar automaticamente** ativado ou não: "Organizando: isso leva um ou dois minutos". Ele precisa que a memória esteja ativada.

### Busca por significado

[Busca por significado](/settings?s=memory&find=Search%20by%20meaning), a primeira linha do grupo **O que os agentes recebem**, "encontra notas, o que você guarda e mais pelo que significam, além das palavras, com um modelo que roda neste computador": o mDenseOn, da LightOn, que lê nove idiomas.

![O grupo O que os agentes recebem: Busca por significado, Notas com que cada agente começa e Tamanho do perfil](images/memory-get.webp)

Ela vem ativada, a menos que você a desative, então as notas e o que você guarda são encontrados por busca híbrida: pelas palavras e pelo significado, com as duas listas mescladas por posição. O modelo roda aqui, então suas notas não são enviadas a um serviço para serem pesquisadas. Com ela desativada, as notas são encontradas só pelas palavras. Com ela ativada:

- Os agentes começam com as notas relacionadas ao seu pedido, mesmo que as notas usem palavras diferentes das suas.
- Os agentes que consultam notas, e o campo de busca do grupo **Notas**, as encontram pelo significado e também pelas palavras.
- Uma nota que diz o mesmo que outra já guardada, com outras palavras, não é salva de novo, e a organização agrupa as notas por significado.
- A caixa de busca (Ctrl+K) encontra páginas, configurações, sessões, apps e os documentos, imagens e o resto que você guardou (por títulos e descrições) pelo significado, e as bases de conhecimento também são pesquisadas por significado (veja [Projetos e conhecimento](/guide/projects)).

**Como ela fica pronta**, uma única vez:

1. Um minuto depois da primeira inicialização do app, ele prepara um ambiente Python privado na pasta de dados, com ONNX Runtime, o tokenizador da Hugging Face e o NumPy (cerca de 150 MB).
   - Se você a desativou, isso acontece assim que você ativar **Busca por significado** de novo (a própria memória precisa estar ativada).
   - A linha abaixo da linha da configuração mostra cada etapa, como "Criando um ambiente Python privado" e "Instalando o ONNX Runtime e o tokenizador".
   - Um ambiente criado por uma versão mais antiga com PyTorch é removido antes, o que libera seus gigabytes: "Removendo o ambiente criado por uma versão mais antiga".
2. Depois ele baixa o modelo, uma única vez: "Baixando o modelo: 120 de 340 MB, uma só vez".
   - É o mDenseOn em 8 bits (algoprog/mDenseOn-ONNX na Hugging Face), com um quarto do tamanho do modelo completo, que encontra as mesmas notas.
   - Cada arquivo é verificado antes de ser usado, e um download interrompido continua de onde parou na vez seguinte.
3. Cada nota recebe seu vetor (os números que a busca por significado compara) em segundo plano, e o mesmo vale para tudo o que você guarda. A linha conta as notas: "todas as 120 notas encontradas por significado", ou "80 de 120 notas encontradas por significado (o resto em breve)".

**Desativar** com a chave da linha: o modelo para, e tudo passa a ser encontrado só pelas palavras. Um computador com pouco espaço em disco ou pouca memória pode dispensá-la. Enquanto a memória está desativada para todas as sessões, a chave fica esmaecida.

**O que ele precisa**:

- Python 3.10 ou mais recente neste computador, a menos que a ferramenta uv esteja instalada, pois ela obtém o seu próprio.
  - Se nenhum dos dois estiver presente, a preparação para e avisa, com instruções para instalar o Python: no Debian ou Ubuntu `sudo apt install python3 python3-venv`, no Mac pelo python.org ou com o Homebrew (`brew install python`).
  - No Mac, o Python da própria Apple só vale quando as ferramentas de desenvolvedor dela estão instaladas, então o app nunca pede que você as instale.
- Espaço em disco: cerca de 150 MB para o ambiente e 340 MB para o modelo. A preparação para com "Espaço em disco insuficiente" quando há menos de cerca de 1 GB livre.
- Uma conexão com a internet, uma vez, para os downloads.
- Memória livre para iniciar o modelo: cerca de 1,5 GB. Até haver o bastante, ele diz "Aguardando memória" e as notas são encontradas pelas palavras.

**Como ele roda**: no processador do computador (a CPU), por meio do ONNX Runtime, em alguns de seus núcleos. Ele não usa a placa de vídeo, e um computador com 8 GB de memória basta.

- Ele só inicia quando necessário, usa de 0,6 a 1 GB de memória enquanto roda e para depois de alguns minutos ocioso: "Inicia quando necessário e para depois de alguns minutos ocioso", e "Carregado" enquanto roda.
- Iniciar leva um ou dois segundos. Ele inicia assim que você começa uma mensagem na página inicial (ou em uma sessão cujo agente parou) e pouco antes de uma tarefa agendada ser executada: as notas e habilidades de uma nova sessão também são então encontradas por significado.
- Uma sessão nunca espera que ele carregue: uma que começa antes de ele estar ativo recebe suas notas e habilidades pelas palavras.

**Onde ele guarda os vetores**: os vetores ficam no banco de dados do app, no seu disco. Para pesquisar mais rápido, o app também mantém na memória os que mais usa, dentro de um único orçamento que as notas e as bases de conhecimento compartilham.

- O orçamento é de no máximo 1/64 da memória do computador (ou da memória limite de um contêiner, quando for menor), nunca mais de 512 MB e nunca mais de um oitavo da memória livre no momento.
- Quando a memória fica curta, ele não mantém nada: o que estava guardado é liberado em até meio minuto, e cada busca lê os vetores do disco conforme precisa, um pouco mais devagar. O que foi usado há mais tempo sai primeiro.
- As conversas passadas e os registros dos apps são sempre lidos do disco, e a caixa de busca (Ctrl+K) mantém apenas os vetores do que existe agora.

Quando algo dá errado, a linha de status vira um aviso com o motivo (por exemplo, "O modelo demorou demais para carregar") e um botão **Tentar de novo**. Desativar a chave para o modelo; o que foi preparado permanece, então ativá-la de novo é rápido.

### Notas com que cada agente começa

[Notas com que cada agente começa](/settings?s=memory&find=Notes%20each%20agent%20starts%20with), no grupo **O que os agentes recebem**, define quantas notas e assuntos sobre você e o projeto um agente recebe no máximo ao começar, além do seu perfil: **5**, **10** (o habitual), **20** ou **40**, escolhidos nos botões da linha.

- A dica diz "Além do seu perfil: as que se relacionam com o que você pede".
- O **(i)** diz: "No máximo este número de notas sobre você e o projeto que se relacionam com o que você pede, encontradas pelas palavras e, com a busca por significado ativada, pelo que significam, e os títulos das demais, que os agentes consultam quando precisam. Um lugar com poucas notas é entregue inteiro."
- Mais deixa entrar desde o início mais do que se relaciona com um pedido, ao custo de mais para ler em cada sessão; menos mantém curto o que eles recebem ao começar.
- As notas da própria sessão vêm além destas.

Veja [Com o que um agente começa](/guide/memory#what-an-agent-starts-with).

A linha abaixo, [Tamanho do perfil](/settings?s=memory&find=Profile%20length), define quantas palavras o seu perfil pode ter (veja [Seu perfil](/guide/memory#your-profile)).

### Exportar suas notas

[Exportar](/settings?s=memory&find=Export), no grupo **Seus dados**, baixa todas as notas guardadas. As notas excluídas não são incluídas.

- **Markdown** ("Uma lista para ler") é uma lista legível agrupada por local, com a data em que cada nota foi adicionada e alterada e sua data final.
- **JSON** ("Com históricos") traz cada nota com seu histórico e, para assuntos e perfis, as notas que eles resumem.

### Backup e restauração da memória

Abra [Configurações → Memória → Seus dados](/settings?s=memory&find=Memory%20backup) e escolha **Backup da memória…**. Você também pode abrir **Backup da memória…** no menu **Mais** de um projeto para fazer backup apenas desse projeto.

![A janela Backup da memória: exportar um projeto ou todos, e restaurar a partir de um arquivo de backup](images/memory-backup.webp)

Para fazer o backup:

1. Escolha todos os projetos ou um projeto.
2. Baixe o backup.

Um backup guarda notas, notas arquivadas, descobertas, assuntos, perfis, o histórico das notas e arquivos da wiki. Um backup de todos os projetos também inclui suas notas pessoais e a wiki compartilhada. Os arquivos do projeto, os documentos originais de conhecimento e as conversas são separados. Para um projeto inteiro com seus arquivos, veja [Enviar um projeto para outra máquina](/guide/projects#send-a-project-to-another-machine).

Para restaurar um backup, abra **Backup da memória…** na máquina de destino:

1. Escolha **Restaurar**.
2. Escolha o arquivo de backup e confira o que ele contém.
3. Escolha o projeto que deve receber cada conjunto de notas. Use **Criar projeto** quando o projeto de destino não existir, ou pule-o. Se você abriu a janela a partir de um projeto, escolha qual projeto do backup restaurar nele.

A restauração adiciona a memória que falta e mantém suas notas existentes. Se uma wiki de destino já for diferente, o Hydor a mantém e informa qual wiki ignorou.

### Trazer de outros assistentes

[Trazer…](/settings?s=memory&find=Bring%20in%E2%80%A6), a primeira linha do grupo **Seus dados** (“O que Claude Code, Codex, ChatGPT e outros sabem sobre você, e suas habilidades”; ou o botão **Trazer de outros assistentes** no grupo **Notas** enquanto a memória não tem nenhuma nota), traz para a memória, como notas que você escolhe, o que outros agentes neste computador sabem sobre você e seus projetos. Nada é adicionado até que você faça isso.

![A janela Trazer de outros assistentes: o que foi encontrado neste computador, Adicionar uma exportação e Começar a ler](images/memory-bring-in.webp)

1. Em **Neste computador**, marque o que deve ser lido. O Hydor encontra o que cada um guarda e mostra quantos arquivos de memória cada um tem:
   - **Claude Code**: a memória que ele guarda para cada projeto e o seu CLAUDE.md para todos os projetos (inclusive os das contas no Hydor).
   - **Codex**: suas memórias e o seu AGENTS.md.
   - **Outros agentes**: alguns outros agentes guardam arquivos de memória sobre você (o que sabem sobre você e seu trabalho), e alguns guardam as instruções que você deu a eles para cada pasta. O Hydor lê esses arquivos para saber como você gosta de trabalhar.
     - Ele nunca lê as entradas, chaves ou configurações desses agentes.
     - Quando um agente guarda a memória em um armazenamento que está em uso, o Hydor lê uma cópia, para que esse agente possa continuar funcionando enquanto isso.
2. Em **De uma exportação**, **Adicionar uma exportação** aceita o .zip que o ChatGPT ou o Claude enviam por e-mail quando você pede seus dados (no ChatGPT, Configurações → Controles de dados → Exportar dados; no Claude, Configurações → Privacidade → Exportar dados), ou o conversations.json que está nele.
   - Ele mostra o que o arquivo contém: a memória do Claude ou as instruções personalizadas do ChatGPT, e quantas conversas, de que data até que data.
   - Das conversas, só é lido o que você escreveu, das mais novas para as mais antigas: não as respostas, nem os arquivos que você anexou.
   - No app para computador, marque **Guardar também as próprias conversas** para guardar também as conversas da exportação, dos dois lados, como texto com as datas, nas [conversas de IA](/guide/web#ai-chat-sites) do seu navegador, onde você e seus agentes podem pesquisá-las. Isso não usa nenhum modelo e não cria nenhuma nota, e as conversas com mais de dois anos ficam de fora.
3. Pressione **Começar a ler**. O [modelo auxiliar](/settings?s=models&find=Helper%20model) lê uma parte de cada vez, junto com as notas que a memória já tem, e guarda só o que vai durar. Ele deixa de fora o que a memória já diz (mesmo com outras palavras), segredos e textos escritos para orientar agentes.
   - Uma memória grande leva alguns minutos: você pode fechar a janela enquanto isso, e **Parar** interrompe a leitura.
   - Com as conversas guardadas, elas vêm primeiro, e a janela então informa quantas foram guardadas, com **Abrir conversas de IA**.
4. Desmarque o que você não quer guardar. As notas vêm agrupadas: primeiro **Sobre você**, depois cada projeto por sua pasta, quando o que foi lido trata de um projeto cuja pasta está neste computador. **Adicionar ao seu perfil** lista as linhas que seriam adicionadas ao [seu perfil](/guide/memory#your-profile). Pressione **Adicionar N notas**; **Descartar** descarta todas.

As **Habilidades** vêm sozinhas, sem o modelo auxiliar. Em **Habilidades que você criou lá**, o Hydor lista as habilidades que encontra em outros agentes neste computador (todos os perfis e espaços de trabalho que eles têm, inclusive as habilidades compartilhadas e as aprendidas), cada uma com seu nome, para que serve, de onde vem e quantos arquivos tem. Todas usam o mesmo formato das habilidades daqui: uma pasta com um SKILL.md.

- Esta lista é a prévia: desmarque o que você não quer e pressione **Copiar N habilidades**, e cada uma vai para as suas próprias habilidades com seus arquivos (veja [De onde vêm as habilidades](/guide/skills#where-skills-come-from)).
- Algumas aparecem em **N não oferecidas**, com o motivo:
  - as habilidades que um agente já traz são dele, não suas;
  - uma habilidade cujo nome já está nas suas habilidades (embutida, sua ou de um plugin) nunca é substituída;
  - uma habilidade sem descrição, com mais de 20.000 caracteres ou com uma chave dentro é deixada de fora.
- Arquivos que guardam chaves ou credenciais de acesso (arquivos .env, chaves privadas, arquivos chamados credentials, secrets ou tokens, e arquivos com uma chave dentro) nunca são copiados.
- A pasta de uma habilidade é copiada com até 200 arquivos, 512 KB cada um e 2 MB no total: **N arquivos deixados de fora** diz o que ficou para trás.
- Os servidores MCP (servidores de ferramentas) não são trazidos: adicione-os em [Configurações → Servidores MCP](/settings?s=mcp) e coloque no cofre qualquer chave de que precisem.

Uma nota trazida diz isso em seu histórico: “Trazida do Claude Code”. Nada muda nos outros assistentes, e uma exportação que você adicionou é excluída assim que suas notas são adicionadas. Com o modelo auxiliar em **Automático**, o Claude Haiku faz a leitura, pelo seu plano do Claude Code; quando você não está conectado ao Claude Code, o Codex ou um dos seus modelos Custom faz isso.

### Limpar tudo…

[Limpar tudo…](/settings?s=memory&find=Clear%20all%E2%80%A6), a última linha do grupo **Seus dados** (**Limpar toda a memória**), exclui todas as notas e o histórico delas, e com elas o seu perfil, além das marcas de quantas vezes as notas ajudaram. Ele pergunta antes:

- “Limpar toda a memória? Todas as notas sobre você, seus projetos e suas sessões serão removidas, com o histórico. Isso não pode ser desfeito; exporte antes para guardar uma cópia.”
- Clique em **Limpar tudo** para continuar.
- O botão fica desativado quando não há notas (contadas sem o seu perfil).

## Pesquisar sessões anteriores

Além das notas, os agentes podem consultar suas conversas passadas, com qualquer agente. Pergunte “O que decidimos sobre o local do evento no mês passado?” e o agente pesquisa o que você e os agentes escreveram em todas as sessões pelas palavras (todas precisam corresponder) e, com a [busca por significado](/guide/memory#search-by-meaning) ativada, o que você pediu em cada sessão pelo que significa, de modo que uma pergunta com outras palavras também encontra; também os comandos executados e os arquivos alterados, quando precisa.

- Cada mensagem que você escreve recebe seu vetor em segundo plano, algumas por vez, das mais novas para as mais antigas: suas próprias palavras, não os arquivos que você anexou nem o texto que você colou.
- Depois ele lê a sessão que contém a resposta: suas mensagens e os títulos dos passos dados, das mais antigas para as mais novas.

As sessões com a memória desativada ficam fora dessa pesquisa e não podem ser lidas a partir de outra sessão. Essas ferramentas só existem enquanto a memória está ativada na sessão em que o agente trabalha.

Por padrão, a pesquisa abrange as sessões de todos os projetos. Peça a um agente que se limite a um (“só neste projeto” ou “só na Loja”) e a pesquisa dele recebe um projeto: **this** (as sessões deste projeto), **all** (todos os projetos, o padrão) ou o nome de um projeto. Quando uma pesquisa vai além do projeto em que o agente trabalha, cada resultado informa de qual projeto ele vem.

## Pesquisar além de um projeto

Às vezes o que um agente precisa foi guardado ou feito em outro projeto: “Como configuramos os deploys no meu projeto Loja?” Para isso, os agentes têm uma pesquisa que olha de uma só vez tudo o que a memória guarda: notas, artigos da wiki, documentos e conversas passadas. Ela procura no projeto em que o agente trabalha, em todos os seus projetos ou em um projeto pelo nome (o nome na barra lateral, o nome da pasta ou o nome do repositório).

Ela nunca procura se o agente não pedir: nada dos seus outros projetos é adicionado ao que um agente recebe no início ou com uma mensagem.

Cada resultado diz de onde vem e como abri-lo: um artigo abre com a ferramenta da wiki, um documento com a ferramenta de conhecimento, cada uma informada de qual projeto se trata, e uma conversa passada com sua chave. O que os outros projetos guardam só é lido: um agente nunca altera aqui as notas, a wiki, os documentos ou as conversas de outro projeto.

Ficam sempre de fora da pesquisa:

- A conversa em que o agente está e as sessões com a memória desativada.
- Um projeto que se mantém reservado. Cada projeto tem uma chave, **Pesquisável a partir de outros projetos**, na aba **Configurações** dele (veja [Configurações](/guide/projects#settings)).
  - Ativada: os agentes dos seus outros projetos podem encontrar e ler as notas, a wiki, os documentos e as conversas dele quando pesquisam.
  - Desativada: eles não podem, e os agentes do próprio projeto ainda podem consultar seus outros projetos. Pedir um projeto assim pelo nome informa que ele se mantém reservado.
- A wiki de um projeto que está com a Memória wiki desativada (veja [Memória wiki](/guide/wiki-memory)).

Uma sessão fora de qualquer projeto pesquisa todos os projetos quando não diz qual. As notas sobre você são pesquisadas uma só vez, sejam quais forem os projetos pesquisados.

Você mesmo pode pesquisar sessões passadas com a caixa de pesquisa (Ctrl+K, ou ⌘K no Mac). Ela encontra sessões pelo título, mensagens que contêm suas palavras e notas da memória, em **Memória**. Abrir uma nota “Abre Configurações → Memória, nesta nota”.


## Peça a um agente

- “O que você lembra sobre mim? Exclua tudo o que for sobre meu antigo emprego.”
- “O que já tentamos para consultas longas?”
- “Registre que a ideia do currículo não ajudou, com as execuções.”
- “Adicione ao meu perfil que sou enfermeira e gosto de respostas em tópicos.”
- “Mostre meu perfil e reduza-o para cerca de 300 palavras.”
- “Comece cada sessão com 20 notas em vez de 10.”
- “Mantenha a busca por significado na CPU, para que a placa de vídeo fique livre.”
- “Organize a memória agora e depois me diga o que você uniu e o que moveu para um projeto.”
- “Quais notas estão sinalizadas porque o código mudou? Confira-as com o código.”
- “O que a organização sugere para o AGENTS.md? Mostre-me e adicione a primeira sugestão.”
- “Quais notas foram dadas aos agentes com frequência, mas nunca foram necessárias?”
- “Aquela nota sobre o comando de build é sobre o projeto Hydor, não sobre mim: mova-a para lá.”
- “Comece cada sessão com menos notas: só as 5 que têm a ver com o que eu pedir.”
- “Desative a memória wiki do projeto Impostos 2026 e mantenha-a ativada nos outros.”
- “Pesquise em todos os meus projetos como configuramos o fluxo de lançamento.”
- “Como lidamos com os deploys no meu projeto Loja? Procure na wiki e nas conversas dele.”
- “Quais das minhas conversas passadas neste projeto mencionam o modelo de fatura? Deixe os outros projetos de fora.”
- “Quais notas nenhum agente precisou há meses? Exclua as do site antigo.”
- “Lembre-se de que você nunca deve executar `pkill -f` aqui, e me impeça se eu pedir.”
- “Mostre-me a nota #123 completa e minhas notas arquivadas sobre o lançamento.”
- “A nota sobre minha viagem a Lisboa só vale até 12 de maio: dê a ela essa data de término.”
- “Quais notas sobre este projeto ainda não foram conferidas? Confira-as com o código.”
- “Pare de aprender com as conversas, mas mantenha a organização.”
- “Desative a memória na sessão chamada Declaração de imposto.”
- “Traga o que o Claude Code e o Codex lembram sobre mim e mostre-me as notas antes de adicioná-las.”
- “Onde posso baixar um backup das notas e da wiki do projeto Tese e trazê-lo para o Hydor no meu notebook?”
- “Eu usava outro agente antes: traga o que ele sabe sobre mim e as habilidades que criei, e mostre-me a lista primeiro.”
- “Traga minha exportação do ChatGPT e guarde também as conversas.” (a marcação **Guardar também as próprias conversas** é sua, em **Trazer…**)
- "Qual dia do calendário local a data final desta nota usa no meu servidor Hydor?"

- "Registre esta descoberta usando o arquivo do meu worktree como evidência."
