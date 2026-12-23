# Pesquisa aprofundada, segundas opiniões e vários agentes

Quando um agente trabalhando sozinho não basta, o app pode colocar vários na tarefa:

- **Pesquisa aprofundada** envia pesquisadores atrás de cada parte de uma pergunta e devolve um relatório com citações.
- **Subagentes** tiram partes de uma tarefa das mãos de um agente.
- **Um enxame** ataca um problema difícil de vários ângulos ao mesmo tempo.
- **Uma campanha** faz uma grande mudança em muitas partes.

Você também pode pedir que o modelo de outra empresa confira o trabalho de um turno, enviar um mesmo prompt para vários modelos e ficar com a melhor resposta, e definir um limite do que uma sessão pode gastar, para que nada disso saia do controle e consuma seu dinheiro.

| | Use para | Como funciona | Onde ativar |
| --- | --- | --- | --- |
| Pesquisa aprofundada | Uma pergunta que precisa de muitas fontes | Um líder envia pesquisadores atrás de cada parte, verifica as afirmações e escreve um relatório com citações | Página inicial → **Opções** → **Pesquisa** |
| Subagentes | Uma parte bem definida de um trabalho | Um agente a entrega a um subagente, que trabalha ao mesmo tempo e depois informa o resultado | Nada para ativar: peça em linguagem simples |
| Enxame | Um problema difícil com muitos caminhos possíveis | Os membros tentam ângulos diferentes e compartilham um painel | Página inicial → **Opções** → **Enxame** |
| Campanha | Uma grande mudança em todo um código | Os membros fazem as partes em branches próprios e o líder as une | **Opções** → **Enxame** → **Campanha** |
| Segunda opinião | Conferir o trabalho de um turno | O modelo de outra empresa o revisa | Menu da sessão (⋯) → **Segunda opinião** |
| Arena | Comparar modelos com um mesmo prompt | O mesmo prompt vai para dois ou três modelos | Página inicial → **Opções** → **Arena** |
| Limite de gastos | Manter tudo isso dentro do orçamento | A sessão para no valor que você definir | **Opções** → **Limite de gastos** |

![Pesquisa aprofundada na página inicial: pesquisadores por vez, rodadas, buscas no total e o relatório](images/research.webp)


Um subagente em inicialização conta uma única vez no limite da sessão principal, mesmo enquanto sua primeira mensagem está sendo enviada. Um modelo do plano do programa principal continua nesse programa quando indicado pelo ID do plano ou nome; o programa recebe seu nome de modelo nativo. Escolher outro programa ou Custom ainda exige seu pedido na conversa. As tarefas explícitas da barra lateral ficam sob a sessão principal; os auxiliares internos ficam na conversa e na bandeja.

## Executar uma pesquisa aprofundada

Uma pesquisa aprofundada serve para perguntas que precisam de muitas fontes: comparar opções, verificar uma afirmação, mapear um assunto, descobrir o que se sabe sobre algo. O agente que você inicia a lidera. Ele planeja as buscas, envia pesquisadores atrás de cada parte da pergunta, aprofunda o que eles deixam em aberto, confere as afirmações principais em duas fontes e entrega um relatório com todas as fontes citadas.

### Ativar

1. Na página inicial, abra **Opções** dentro da caixa de mensagem e escolha **Pesquisa**.
2. Escolha **Pesquisa aprofundada** (“Busca em muitas fontes, confere e cita”). As configurações aparecem logo abaixo.
3. Defina os números e o tipo de relatório que você quer (veja abaixo).
4. Digite sua pergunta na caixa de mensagem e pressione **Início**.

A linha Pesquisa passa a mostrar “Aprofundada · 60 buscas” (seu orçamento de buscas), e o botão Opções mostra o nome (“Pesquisa aprofundada”). Escolha **Desativada** (“Um agente responde, buscando conforme precisa”) para voltar a um único agente.

No celular, Opções abre como uma folha na parte de baixo da tela, e Pesquisa abre por cima dela.

Uma pesquisa aprofundada e um enxame (ou uma campanha) funcionam por meio de uma equipe de subagentes do Hydor, então você usa um ou outro: ativar um desativa o outro.

Na primeira vez que você escolher **Pesquisa aprofundada**, uma janela chamada “Antes de usar a Pesquisa aprofundada” explica o que ela faz, para que vale a pena, para que não vale a pena e quanto custa. Pressione **Usar Pesquisa aprofundada** para continuar ou **Cancelar** para deixar tudo como estava.

Ela aparece uma só vez para você, em todos os dispositivos, onde quer que você a escolha (a página inicial, as opções de uma tarefa agendada ou a janela de uma sessão), com as dicas ativadas ou não; pedir a um agente que mostre as dicas de novo também a traz de volta.

Você não precisa decidir na página inicial. Em uma sessão que já está em andamento, abra o menu dela (⋯) → **Configurações da sessão** → **Pesquisa aprofundada**; a dica mostra “Desativada” ou o número de buscas (“60 buscas”).

- A janela tem **Desativada** e **Pesquisa aprofundada** com as mesmas configurações descritas acima (**Pesquisadores por vez**, **Rodadas**, **Buscas no total**, **O relatório**); pressione **Salvar** quando terminar, ou **Cancelar**.
- A mudança vale a partir da sua próxima mensagem: o agente da sessão (Claude Code ou Codex) reinicia com as novas instruções e ferramentas antes dessa mensagem, e a conversa continua de onde estava.
- Ativar uma pesquisa aprofundada desativa um enxame, e vice-versa.
- O botão da caixa de mensagem ao lado do **+** (suas **Opções**) tem a mesma linha **Pesquisa aprofundada**, abaixo de **Permissões**.

Essa entrada não aparece em uma sessão confidencial, nem em uma sessão iniciada por outra sessão (um membro de enxame, um pesquisador, um subagente).

Uma tarefa agendada pode executar uma pesquisa aprofundada a cada execução: o editor dela tem a mesma configuração **Pesquisa** ([Tarefas agendadas](/guide/tasks)).

### Configurações

| Configuração | Intervalo | Valor inicial | O que define |
| --- | --- | --- | --- |
| **Pesquisadores por vez** | 1 a 8 | 4 | Quantos pesquisadores buscam ao mesmo tempo em cada rodada, ou seja, a amplitude de cada rodada |
| **Rodadas** | 1 a 5 | 2 | Quantas rodadas de pesquisa, cada uma indo atrás do que a anterior deixou em aberto; uma rodada de verificação vem depois delas |
| **Buscas no total** | 10 a 500, de 10 em 10 | 60 | As buscas na web que toda a pesquisa pode usar, somando as do líder e as dos pesquisadores |
| **O relatório** | **Página** ou **Word** | **Página** | Em que formato o relatório sai (veja [O relatório](#the-report)) |

Este navegador lembra os números para a sua próxima pesquisa aprofundada. O modo em si não é guardado: cada nova sessão começa com a Pesquisa desativada, porque uma pesquisa aprofundada custa várias vezes mais do que uma resposta comum.

```mermaid
flowchart TD
  A[Você faz uma pergunta] --> B[O líder planeja subperguntas e buscas]
  B --> C[Os pesquisadores buscam, um por subpergunta]
  C --> D[O líder lê os relatórios]
  D --> E{Restam lacunas ou afirmações de fonte única, e restam rodadas?}
  E -- Sim --> C
  E -- Não --> F[Conferir as afirmações principais em duas fontes]
  F --> G[O relatório, com todas as fontes citadas]
```

### O que acontece, passo a passo

1. **Planejar.** O líder descobre o que a pergunta realmente pede e o que uma resposta completa deve cobrir.
   - Ele a divide em subperguntas e escreve algumas buscas para cada uma, com formulações variadas, em outros idiomas quando isso ajuda, e voltadas às fontes que resolvem a questão (dados oficiais, artigos, documentos primários, reportagens confiáveis).
   - Se algo crucial não estiver claro, ele pergunta a você uma vez, de forma breve; caso contrário, declara suas hipóteses e segue em frente.
2. **Primeira rodada.** Ele inicia até o número de pesquisadores que você definiu, um por subpergunta.
   - Cada pesquisador é um subagente do Hydor com um briefing próprio: a pergunta inteira, a parte dele, as buscas para começar, mais ou menos quantas buscas são a parte dele e o que deve relatar.
   - Em seguida o líder espera; o relatório de cada pesquisador volta para ele como uma mensagem.
4. **Mais rodadas.** O líder lê os relatórios e envia novos pesquisadores atrás das lacunas, das contradições e das afirmações que dependem de uma única fonte. Ele pula uma rodada quando não resta nada importante em aberto. Depois de cada rodada, conta a você em uma linha o que foi encontrado e o que vem a seguir.
5. **Verificar.** Ele lista as afirmações em que a resposta se apoia. Cada uma precisa de duas fontes independentes, ou é marcada como apoiada em uma só, ou como contestada. Um pesquisador (ou o próprio líder) abre as páginas citadas para confirmar que cada afirmação e número importante realmente consta nelas; o que não se confirma é corrigido ou descartado.
6. **Relatório.** Ele escreve o relatório: um título claro, primeiro a resposta em poucas frases, depois as seções, uma citação numerada após cada afirmação e as fontes no final (título, site, data e link). Diz o que é incerto ou contestado e por quê, e dá a você um resumo curto na conversa.

Os pesquisadores buscam com a busca na web do próprio app e leem as páginas com o leitor de páginas dele ([Busca e navegador](/guide/web)). Para que toda busca conte no orçamento, a busca na web embutida no Claude Code e no Codex fica desativada em uma pesquisa aprofundada.

Quando o orçamento acaba, uma busca é recusada e o agente é instruído a escrever o relatório com o que tem. Do mesmo modo, depois que as rodadas que você definiu e a rodada de verificação terminam, o líder não pode iniciar mais pesquisadores.

### Acompanhar na sessão

Uma barra acima da caixa de mensagem da sessão do líder mostra o que a pesquisa está fazendo e quanto do orçamento já foi usado (“12 de 60 buscas”).

![Uma pesquisa aprofundada em andamento: o cartão dos pesquisadores na conversa do líder e a barra acima da caixa de mensagem mostrando Rodada 1 de 2 com 12 buscas usadas](images/research-bar.webp)

Ela começa com **Pesquisa aprofundada** e depois mostra:

- “Planejando” no início.
- “Rodada 1 de 2 · 4 pesquisadores trabalhando” enquanto uma rodada está em andamento.
- “Lendo os relatórios” entre as rodadas.
- “Conferindo as fontes” enquanto os pesquisadores verificam as afirmações principais.
- “Escrevendo o relatório” e, no fim, “Relatório pronto”.

Quando o relatório estiver pronto, **Abrir relatório**, à direita da barra, o abre: a página ou o documento Word. Aponte para a barra para ver as configurações da pesquisa e o que será o relatório.

Cada pesquisador tem uma linha no cartão único que os pesquisadores compartilham na conversa do líder (“4 pesquisadores”) e aparece sob o líder na barra lateral, como qualquer [subagente do Hydor](/guide/research#follow-subagents).

- O que cada um devolve aparece como uma linha, “Resposta de” e o título dele, com o início do que encontrou: clique na linha para ler.
- Abra um pesquisador para vê-lo trabalhar: a barra dele diz “Pesquisando para” e o título do líder, com **Líder** para voltar.

### O relatório

- **Página**: o relatório é salvo como uma página que você mantém. Ele aparece na conversa e fica guardado nos arquivos do projeto da sessão (seus detalhes → **Arquivos**), ou fica com a conversa quando a sessão não tem projeto ([Páginas, documentos e imagens](/guide/library)).
- **Word**: o relatório é um documento Word (.docx) na pasta da sessão, feito com a habilidade **word-documents** do app, e aparece como um cartão de arquivo que você pode abrir ou baixar ([Documentos, imagens, vídeos e voz](/guide/documents-voice#open-or-download-the-files-an-agent-made)).

Uma pesquisa aprofundada executa muitos agentes ao mesmo tempo. Defina um limite de gastos no mesmo menu Opções antes de começar: ele cobre o líder e todos os pesquisadores ([Defina um limite de gastos para uma sessão](/guide/research#put-a-spending-cap-on-a-session)).

## Deixe um agente passar trabalho para subagentes

Qualquer agente pode passar uma parte independente do seu trabalho para um subagente, que trabalha nela ao mesmo tempo e depois informa o resultado. Nas sessões que o Hydor executa, todo subagente é um **Subagente do Hydor**: uma sessão própria que o Hydor começa, no mesmo programa da sessão que a iniciou, a menos que você peça outro.

Um subagente do Hydor:

- tem uma linha no cartão de subagentes da conversa;
- fica abaixo da sessão principal na barra lateral;
- tem custo próprio e sua própria parte do limite de gastos;
- pode ser aberto e conversar com você, como qualquer sessão;
- envia a resposta de volta para a sessão principal como uma mensagem.

Os programas dos agentes não podem começar subagentes próprios nessas sessões: o Hydor desativa a ferramenta Agent do Claude Code, seus fluxos de trabalho e seus agentes na nuvem, além dos subagentes do Codex. Assim, cada parte de um trabalho aparece, custa e para do mesmo jeito, e os outros agentes são orientados a usar os do Hydor.

Um **subagente do Claude Code** (ou um "subagente do Codex") ainda aparece quando uma sessão executada no VS Code ou em um terminal, ou uma sessão anterior, o começou. Ele tem uma linha no cartão e uma página própria que você pode ler, mas você não pode conversar com ele, e o que ele gasta conta como gasto da própria sessão ([Subagentes](/guide/sessions#subagents)).

Não há nada para ativar: peça em palavras simples (“peça a três subagentes que cada um pesquise um fornecedor”, “deixe o Codex escrever os testes enquanto você faz a documentação”) ou deixe o agente decidir quando um trabalho se divide bem.

O agente principal de uma sessão já é orientado a trabalhar assim por conta própria: ele fica com o planejamento e a verificação e passa partes bem definidas para subagentes em níveis mais baratos, para que o trabalho custe menos (veja [Níveis: um modelo para cada tipo de trabalho](/guide/agents-models#tiers-a-model-for-each-kind-of-job); **Liderar com subagentes** nessa tela desativa isso).

Para cada subagente do Hydor, o agente escolhe:

- **O agente e o modelo**: um subagente do Hydor é executado no programa que você escolheu para a sessão que o iniciou, com o modelo do nível dele.
  - Os subagentes de uma sessão do Claude Code pensam com os modelos do Claude; os de uma sessão do Codex, com os da OpenAI; os de uma sessão do Custom, com os próprios do Custom; os de uma sessão do Grok Build, com o Grok; e os de uma sessão do Antigravity CLI, com os modelos do seu plano Google AI.
  - Ele começa na conta desse programa que tiver mais uso restante; quando você escolheu uma conta para a sessão que o inicia, começa nessa, a menos que seja executado em outro programa.
  - Ele é executado em outro programa (Codex em uma sessão do Claude Code, Custom com um dos seus modelos em [Configurações → Modelos](/settings?s=models), ou outro agente que você adicionou, como Gemini CLI ou OpenCode) somente quando você pede por nome nessa conversa, como em “deixe o Codex escrever os testes”.
  - O agente nunca escolhe outro programa por conta própria, nem quando um limite de uso interrompe o da própria sessão: um subagente interrompido por um limite continua quando o limite é liberado (no Antigravity CLI, quando o agente principal lhe entrega o trabalho de novo), e o trabalho que não pode esperar é algo que o agente deve perguntar a você.
  - Só vale o que você digita (na caixa de mensagem, na página inicial, em um objetivo que você define, em um app de chat ou por voz), nunca as notas do app nem as palavras de um agente, e somente um nome usado como nome: “atualize o CLAUDE.md” ou “GPT Image” não pede nada. Diga o nome do programa para os subagentes que você quer (“subagentes do Codex para os testes”, “subagentes do Custom com Sol”): em um enxame, o líder inicia os membros nele da mesma forma.
  - Um agente só recebe os programas nos quais você entrou. Se pedir um Claude Code ou um Codex em que você não entrou (por nome, ou como um dos seus agentes que o usa), ele é avisado disso, em vez de receber outro programa sem aviso.
- **Um nível** para a sua parte, em [Configurações → Modelos → Níveis](/settings?s=models&find=Tiers), de onde vem o modelo do nível para esse programa:
  - **Rápido** para um trabalho pequeno e muito claro.
  - **Padrão** para uma tarefa clara de tamanho médio (o que um subagente do Hydor recebe quando nenhum é pedido).
  - **Melhor** para uma parte difícil que se sustenta sozinha.
  - Um subagente do Hydor nunca pensa com um nível acima do da sessão principal, e um agente seu pode limitar os níveis dos seus subagentes a um valor menor.
- **Um dos seus agentes**, pelo nome, em vez de um subagente comum: ele trabalha com as próprias instruções, ferramentas e nível (veja [Agentes que passam trabalho para outros agentes](/guide/agents#agents-that-hand-work-to-other-agents)).
  - Um que é executado em outro programa que não o da sessão só aceita o trabalho quando você o nomeia, ou nomeia o programa dele, na conversa.
  - Um agente que mantém uma conversa própria recebe o trabalho na sua caixa de entrada, e a resposta dele volta quando ele chegar a esse item.
- **A pasta**: a da sessão principal, a menos que ele indique outra.
- **Uma worktree**, se ele quiser: uma cópia separada do repositório git da pasta em um novo branch, para que as alterações do subagente não se misturem com as de mais ninguém.
- **Um título curto**, que é o nome que você vê.

Um subagente do Hydor não vê nada da conversa da sessão principal, então o agente escreve para ele um resumo com tudo de que precisa. Ninguém o acompanha enquanto trabalha: ele decide sozinho as questões pequenas, diz o que decidiu e só para para perguntar quando não consegue continuar.

### Como as respostas voltam

Quando a rodada de um subagente do Hydor termina, a resposta dele volta para a sessão principal como uma mensagem, que a desperta. Uma sessão principal que está trabalhando a recebe sem que a sua rodada precise terminar antes:

- Com Claude Code, Codex, Custom, Antigravity CLI, Grok Build e Hermes, a resposta entra na rodada em andamento, entre dois passos da sessão principal, junto com as outras que tiverem chegado.
  - Até a sessão principal recebê-la, ela espera acima da caixa de mensagem com “entra no próximo passo” (várias em uma linha: “3 respostas entram no próximo passo”).
- Com outros agentes ACP que não aceitam mensagens sem cancelamento no meio da rodada, as respostas que chegam durante uma rodada vão juntas para a sessão principal quando a rodada termina.

Uma resposta a caminho quando você aperta **Parar** espera na fila pausada.

Na conversa da sessão principal, a resposta aparece como uma linha: “Resposta de”, o título do subagente e o começo do que ele escreveu. Clique na linha para ler a resposta (o resumo dela, quando era longa) e depois em **Abrir a sessão** ou **Ler a resposta inteira** para ir até o subagente.

A linha diz como o subagente terminou:

- “… foi interrompido”: ele foi interrompido antes de terminar.
- “… parou com um erro”: ele falhou.
- “… continua após um limite de uso”, com a forma como continua: ele atingiu um limite de uso e continua.
- “… é executado de novo no nível Melhor”, com o motivo: a resposta dele ficou aquém do resumo recebido.

Uma resposta que chegou enquanto a sessão principal ainda trabalhava aparece no lugar, entre os passos anteriores e posteriores.

Um subagente do Claude Code ou do Codex que trabalhou em segundo plano volta do mesmo jeito: uma linha, “Resposta de” e o título dele (ou “… foi interrompido”, “… parou com um erro”), com o começo do que ele escreveu; clique nela para ler a resposta e depois em **Abrir a sessão** para ir até ele. A resposta de um subagente do Codex é buscada na própria conversa dele quando você abre a linha (“Carregando a resposta”).

- Uma resposta com mais de cerca de 4.000 caracteres chega como um resumo curto escrito pelo modelo auxiliar ([Agentes, contas e modelos](/guide/agents-models)); a sessão principal ainda pode lê-la inteira.
- Se um subagente do Hydor para com um erro, ou é interrompido antes de terminar, a sessão principal também é avisada.
- Se um limite de uso interrompe a rodada de um subagente do Hydor e ele continua (com outra conta, com crédito de API ou por conta própria quando o limite é renovado), a sessão principal é avisada disso em vez de um erro, para não começar o trabalho de novo.
  - A resposta do subagente chega quando ele termina; só um que continua parado é informado como erro.
  - Mais em [Use todas as suas contas: troque ao atingir um limite](/guide/agents-models#use-all-your-accounts-switch-at-a-limit).
- Um subagente do Hydor iniciado em Rápido ou Padrão cuja resposta não passa por uma verificação rápida (o modelo auxiliar lê o resumo recebido e a resposta), ou que para com um erro, é executado de novo um nível acima, até Melhor e nunca acima do mais alto que o agente principal permite; a sessão principal é avisada de que isso aconteceu e por quê.
  - Só a resposta ao resumo recebido é verificada, não as respostas posteriores a mensagens.
  - Um agente seu pode desativar isso (**Subir de nível quando uma verificação falhar**).
  - A sessão principal também pode subir um subagente de nível por conta própria quando acha o resultado dele insuficiente.
- A sessão principal pode consultar seus subagentes do Hydor a qualquer momento (o que cada um está fazendo, seu agente e modelo, quanto gastou, o começo da última resposta) e enviar a um deles mais trabalho.
- As respostas de rodadas que terminaram enquanto o app estava parado são repassadas quando ele começa de novo.

Você pode abrir um subagente do Hydor e conversar com ele como com qualquer outra sessão. O que ele responder no fim de uma rodada também volta para a sessão principal.

### Acompanhe os subagentes

![Três subagentes do Hydor: um trabalhando, um aguardando uma dependência e um concluído](images/research-subagents.webp)

- **Na conversa da sessão principal**: os subagentes iniciados por uma rodada aparecem juntos em um cartão abaixo dessa rodada, os do Hydor em um cartão e os do próprio programa em outro.
  - **A linha de cima** diz quantos são e de que tipo, com o que todos têm em comum (“3 subagentes do Hydor · Claude Code · Sonnet 5.5”, “6 subagentes do Claude Code · Sonnet 5.5”, “4 pesquisadores” em uma pesquisa profunda), e como estão (“5 trabalhando · 1 concluído”, também “1 precisa de você”, “1 interrompido”, “1 com falha”).
    - Clique nela para recolher ou expandir o cartão.
    - Ele fica aberto enquanto algum deles trabalha ou precisa de você, e se recolhe nessa linha quando todos terminam.
  - **Cada subagente tem uma linha**: um ponto na cor do seu estado (azul enquanto trabalha, âmbar quando precisa de você, verde quando concluído, cinza quando interrompido, vermelho quando falhou), o título e como ele está (há quanto tempo trabalha, “Precisa de você”, “há 3 min” quando terminou, “Interrompido”, “Falhou”).
    - Em uma tela larga, a linha também mostra o que ele tem que os outros não têm (seu tipo ou modelo, o agente seu com que trabalha, seu nível).
    - Clique em uma linha para abrir o subagente.
  - **Custo e subidas de nível**: a linha de um subagente do Hydor também mostra quanto ele gastou, e ao apontar para um que subiu de nível aparece “Subiu de” seu primeiro nível e o motivo. Um subagente do Claude Code ou do Codex não tem custo próprio.
  - **Muitos ao mesmo tempo**: enquanto outros ainda trabalham, os que terminaram se recolhem em uma linha (“4 concluídos: ” e seus títulos; clique para vê-los), os que falharam continuam em linhas próprias e, com mais de seis trabalhando, cinco aparecem, com **Mostrar mais 3**.
  - **Um subagente** iniciado por uma rodada aparece como um cartão de uma linha com o seu tipo (“Subagente do Claude Code · Explore · Sonnet 5.5”).
  - **Parando**: aponte para uma linha (ou chegue a ela com Tab) e **Parar** aparece no lugar do tempo (em uma tela de toque, há sempre um pequeno botão de parar).
    - Um subagente do Hydor para na hora, um subagente do Claude Code pergunta antes (“Parar este subagente?”) e um subagente do Codex não pode ser parado um a um daqui.
    - O menu **⋯** do cartão tem **Parar 5 subagentes** (com quantos podem ser parados), que para todos sem perguntar.
- **Na barra lateral**: os subagentes ficam abaixo da sessão principal, recolhidos em uma linha como “3 subagentes · 1 precisa de você · 2 trabalhando”, ou “5 subagentes · 1 trabalhando” quando há algum do próprio programa entre eles.
  - Clique na linha para expandi-los (a linha de um subagente de programa não tem menu ⋯); ela continua aberta enquanto você está em um deles.
  - No celular, onde a barra lateral é uma gaveta, tocar na linha a expande sem fechar a gaveta.
- **No subagente**: uma barra acima da caixa de mensagem diz “Subagente de” e o título da sessão principal (“as respostas dele voltam para lá”), com **Abrir sessão principal**.
  - A página de um subagente do Claude Code ou do Codex é somente leitura: mostra a tarefa recebida, os passos e a resposta, ao vivo enquanto ele trabalha, com uma barra que diz “Subagente do Claude Code de” e o título da sessão principal no lugar da caixa de mensagem, com **Abrir sessão principal**, e sem **Retomar** nem menu da sessão.
  - Enquanto um subagente do Claude Code trabalha, **Parar** no cabeçalho dele o interrompe, perguntando antes.
  - Enviar uma mensagem a ele, retomá-lo, bifurcá-lo, transferi-lo ou excluí-lo é recusado: o programa dele o executa dentro da sessão principal, então converse com a sessão principal.

Um subagente do Hydor que precisa da sua aprovação ou de uma resposta espera por você como qualquer sessão e aparece na Caixa de entrada ([Caixa de entrada e notificações](/guide/inbox)).

Abra um motivo de espera na barra lateral ou na bandeja de trabalho para ver qual sessão ou trabalho está bloqueando um subagente do Hydor. O agente principal pode consultar o mesmo estado com `session_dependencies`.

### O que os subagentes do Hydor podem e não podem fazer

- **Um nível só.** Um subagente do Hydor não pode começar subagentes do Hydor próprios: ele faz a parte dele e diz o que mais é preciso.
- **Nunca permissões mais livres.** Um subagente do Hydor nunca recebe permissões mais livres que as da sessão que o iniciou.
  - Quando ele é executado em outro entre Claude Code, Codex e Custom, recebe as permissões mais livres desse agente que não sejam mais livres que as da sessão principal; os outros agentes (Gemini CLI e semelhantes) começam com o padrão deles.
  - Quando você troca as permissões na sessão principal, os subagentes do Hydor atuais e futuros dela mudam junto na hora (ainda nunca mais livres que a sessão principal nem que o modo mais restrito do próprio agente nomeado).
- **Uma parte do limite.** Se a sessão principal tem um limite de gastos, cada novo subagente do Hydor recebe uma parte do que resta dele, e o limite da sessão principal cobre todos eles ([Limites para subagentes](/guide/research#caps-for-subagents)).
- **A mesma conta.** Um subagente do Hydor que executa o mesmo agente da sessão principal (Claude Code ou Codex) usa a conta dela.
- **Alguns por vez.** Apenas certo número de subagentes do Hydor de uma sessão trabalha ao mesmo tempo; o agente espera um terminar antes de começar outro.
- **Acesso temporário a ferramentas conectadas.** Ao iniciar um subagente, peça ao agente principal que permita por um tempo determinado apenas as ferramentas que você indicar de certas contas remotas ou integradas. Cada ferramenta já precisa estar disponível para o agente principal e para um subagente novo. O agente principal pode revogar o acesso antes do prazo. Retomar o subagente ou tentar de novo em um nível superior preserva o prazo original e a revogação.
  - O Hydor confere o acesso atual do agente principal e as regras das duas sessões a cada chamada. **Perguntar antes** continua dependendo da sua aprovação. Quando o acesso expira ou é revogado, o Hydor também recusa chamadas pendentes na Caixa de saída. Chamadas já enviadas podem terminar. Esse limite vale para as ferramentas das contas conectadas do Hydor. Um subagente com acesso restrito não pode usar apps conectados que executem um comando local. O terminal, o navegador, o cofre e as ferramentas configuradas separadamente têm permissões próprias.

### Defina quantos trabalham ao mesmo tempo

Em [Configurações → Recursos → Subagentes](/settings?s=children), defina **Trabalhando ao mesmo tempo, por sessão** com − e + (no grupo **Subagentes**; o (i) dele lista os limites que valem para os subagentes do Hydor) ([ir para lá](/settings?s=children&find=Working%20at%20once%2C%20per%20session)): de 1 a 12, com 4 de início. Ele conta os subagentes do Hydor de cada sessão separadamente, não os do app inteiro. Uma pesquisa profunda usa os próprios **Pesquisadores por vez**, e um enxame, o seu **Tamanho do enxame**.

## Pôr um enxame em um problema difícil

Um enxame coloca uma equipe de agentes em um único problema. Um agente líder divide o problema em abordagens realmente diferentes (métodos, premissas ou jeitos de enxergá-lo diferentes) e inicia um membro para cada uma. Os membros publicam em um painel compartilhado o que tentam e descobrem, leem as publicações uns dos outros e trocam mensagens entre si; o líder orienta, inicia mais membros à medida que outros terminam e manda verificar a resposta antes de entregá-la a você.

Ele serve para problemas difíceis com muitos caminhos possíveis: uma demonstração, um bug teimoso, uma pergunta para a qual ninguém tem um caminho claro. Custa várias vezes o que um único agente custa.

### Iniciar um enxame

1. Na página inicial, abra **Opções** e escolha **Enxame**.
2. Escolha **Enxame** (“Até 5 agentes ao mesmo tempo, cada um com sua própria abordagem”; o número é o tamanho do seu enxame).
3. Digite a tarefa e pressione **Início**.

A linha Enxame mostra “Ativada · 5 ao mesmo tempo”, e o chip de Opções leva o nome dele.

- **Tamanho do enxame**, no fim desse menu, leva você à configuração correspondente.
- Assim como na pesquisa aprofundada, o modo não é mantido para a sua próxima sessão, e só um dos dois pode estar ativado.
- Um limite de gastos definido no mesmo menu Opções vale para o líder e para todos os membros.
- O editor de uma tarefa agendada tem a mesma configuração de **Enxame**, para ter um enxame a cada execução.

Na primeira vez que você escolhe **Enxame** (ou **Campanha**), uma caixa de diálogo chamada “Antes de usar o Enxame” explica o que ele faz, para que vale a pena, para que não vale a pena e quanto custa. Pressione **Usar Enxame** para continuar ou **Cancelar** para deixá-lo desativado. Ela aparece uma vez para cada modo, para você, em todos os dispositivos, com as dicas ativadas ou não; pedir a um agente que mostre as dicas de novo também a traz de volta.

Você também pode ativar ou desativar um enxame, ou trocá-lo por uma campanha, dentro de uma sessão: abra o menu dela (⋯) → **Configurações da sessão** → **Enxame** (a dica mostra **Desativada**, **Ativada** ou **Campanha**) e escolha **Desativada**, **Enxame** ou **Campanha**.

- A mudança vale a partir da sua próxima mensagem: o agente da sessão (Claude Code ou Codex) reinicia com as novas instruções e ferramentas antes dessa mensagem, e a conversa continua.
- Ativar um enxame desativa uma pesquisa aprofundada, e vice-versa.
- A entrada não aparece em uma sessão confidencial, nem em uma sessão iniciada por outra sessão (um membro, um pesquisador, um subagente).
- O chip da caixa de mensagem ao lado do **+** (suas **Opções**) tem a mesma linha de **Enxame**, abaixo de **Permissões**.

### Como um enxame funciona

O líder divide o problema em abordagens, os membros trabalham nelas lado a lado e compartilham o que descobrem em um painel, e o líder orienta e manda verificar a resposta antes de ela chegar a você.

```mermaid
flowchart TD
  A[Você dá a tarefa] --> B[O líder escolhe abordagens diferentes]
  B --> C[Membro da abordagem 1]
  B --> D[Membro da abordagem 2]
  B --> E[Membro da abordagem 3]
  C & D & E <--> F[O painel: progresso, descobertas, perguntas, notas]
  F --> G[O líder orienta, repassa descobertas, inicia mais membros]
  G --> H[Uma verificação independente da resposta]
  H --> I[A resposta para você, com as abordagens que falharam]
```

1. O líder entende o que a tarefa pede e como é uma resposta verificada, e escolhe até o tamanho do seu enxame em abordagens diferentes (para uma demonstração: um argumento direto, contradição, indução, casos pequenos e busca por computador, resultados conhecidos).
2. Ele inicia um membro por abordagem. Cada membro é um subagente do Hydor com uma instrução: o problema inteiro, sua abordagem, o que conta como concluído e como verificar, com o título da própria abordagem. Os membros usam o mesmo modelo e esforço do líder, a menos que o líder escolha outros.
3. Os membros publicam no painel enquanto trabalham: **Progresso** (o que tentaram e em que ponto estão), **Descoberta** (um resultado que os outros podem usar agora), **Pergunta** (algo que precisam que seja respondido) e **Nota**. Eles leem o painel a cada poucos passos, aproveitam as descobertas uns dos outros, pulam o que alguém já descartou e respondem às perguntas feitas a eles.
4. O líder recebe notícias do painel em lotes: uma descoberta, uma pergunta ou uma mensagem para o líder chega a ele em cerca de um minuto; só progresso, a cada poucos minutos.
   - Ele repassa as descobertas úteis, redireciona para uma nova abordagem um membro que está travado ou repetindo outro, pede a um membro que verifique o resultado de outro e inicia membros para ideias que ninguém tentou à medida que outros terminam.
   - A cada vez que recebe notícias deles, ele primeiro procura membros ociosos, travados ou repetindo uns aos outros, execuções que claramente estão perdendo (ele as interrompe) e um resultado promissor no qual ninguém está se apoiando, e age na hora em vez de perguntar a você.
   - Ele mesmo responde às perguntas dos membros e repassa a você apenas o que só você pode decidir (o objetivo, os limites, dinheiro, chaves, qualquer coisa publicada).
   - Quando a maior parte do tempo ou do orçamento já foi gasta, ele não abre novas abordagens e manda verificar e finalizar o melhor resultado.
5. Antes de concluir, o líder manda verificar a resposta de forma independente: por outro membro, por um cálculo ou por uma verificação cuidadosa dele mesmo.
6. Quando o problema é resolvido ou as abordagens se esgotam, ele interrompe os membros que ainda estão trabalhando e entrega a você a resposta: o resultado, como foi encontrado e verificado, e quais abordagens falharam e por quê.

Um membro que termina sua abordagem envia seu relatório ao líder. Uma mensagem para um membro que não está trabalhando o desperta.

**Um enxame com um objetivo**: uma sessão que lidera um enxame pode ter um objetivo que o app verifica. Cada rodada é então o trabalho de todo o enxame, e é o app, não o líder, que decide quando terminou. Veja [Um objetivo para um enxame](/guide/goals#a-goal-for-a-swarm).

### Acompanhar: a barra e o painel

A sessão do líder tem uma barra acima da caixa de mensagem: **Enxame** · “escolhendo suas abordagens” no início, depois algo como “3 trabalhando · 2 concluídos · 14 publicações”, e **Painel**.

![O painel do enxame: seus membros, cada um com o que está fazendo, e as publicações que fizeram, das mais recentes às mais antigas](images/research-swarm.webp)

A sessão de cada membro também tem uma barra: “No enxame de” e o título do líder (“suas publicações e relatório vão para lá”), com **Painel** e **Líder**. Na barra lateral, os membros ficam sob o líder, reunidos em uma linha como “5 membros do enxame · 3 trabalhando”.

**Painel** abre o painel do enxame (a partir da parte de baixo da tela no celular):

- **Membros**: quantos estão trabalhando e quantos podem trabalhar ao mesmo tempo, depois cada membro com o que está fazendo agora, ou “Terminou sua vez”, “Parado” ou “Parado com erro”. Clique em um membro para abrir a sessão dele; **Abrir o líder** vai até o líder. Antes de o líder escolher suas abordagens, a lista informa que nenhum começou ainda.
- **Publicações**: tudo o que foi publicado, das mais recentes às mais antigas. Cada publicação mostra quem a escreveu (Líder, ou o título do membro), para quem era, quando foi para um só membro ou para o líder, seu tipo (Progresso, Descoberta, Pergunta, Nota) e há quanto tempo. Alterne entre **Todos**, **Descobertas** e **Perguntas**. As novas publicações aparecem conforme chegam.

### Parar os membros

**Parar tudo** no painel (presente enquanto há membros trabalhando) interrompe todos os membros que ainda estão trabalhando. Os membros parados mantêm o que fizeram, e novas publicações não os despertam mais. O líder é avisado de que você os parou e ainda pode dar mais trabalho a um deles. O próprio líder interrompe os membros quando o problema é resolvido.

### Definir o tamanho do enxame

Em [Configurações → Recursos → Subagentes](/settings?s=children), **Tamanho do enxame** (no grupo **Enxame**; [ir até lá](/settings?s=children&find=Swarm%20size)) define quantos membros de um mesmo enxame ou campanha trabalham ao mesmo tempo: de 1 a 16, sendo 5 o padrão inicial. Cada membro custa cerca do que um agente custa; o líder inicia mais à medida que outros terminam.

## Fazer uma grande mudança com uma campanha

Uma campanha é o outro tipo de enxame, para uma grande mudança em uma base de código, e não para um problema difícil: uma migração, uma atualização de framework, uma renomeação em todo lugar. Ela precisa de uma pasta que seja um repositório git.

- **Iniciar** no mesmo lugar: **Opções** → **Enxame** → **Campanha** (“Uma grande mudança em partes, cada uma em um worktree”). A linha Enxame passa a mostrar “Campanha · 5 ao mesmo tempo”.
- **Em uma sessão que já está em andamento**, o menu dela (⋯) → **Configurações da sessão** → **Enxame** → **Campanha** faz o mesmo a partir da sua próxima mensagem.

Como ela funciona:

1. O líder divide a mudança em partes (pacotes, módulos, pastas) e as publica como seu plano.
2. Um membro faz cada parte em um branch próprio em um novo worktree, no máximo o tamanho do seu enxame ao mesmo tempo, executa suas verificações e publica a parte como concluída ou com falha; uma parte com falha ganha mais uma tentativa.
3. O líder faz o merge das partes concluídas uma de cada vez, executando as verificações após cada uma (ou abre um pull request para cada, se você pediu isso), e relata o que mudou e o que falhou.

A barra dela mostra “Campanha · 12 de 40 partes concluídas · 2 com falha”, e o painel mostra as partes e a situação de cada uma ao lado das publicações. Veja [Campanhas: uma grande mudança em muitas partes](/guide/engineering#campaigns-a-big-change-in-many-parts).

## Pedir uma segunda opinião sobre uma vez

Uma segunda opinião faz o modelo de outra empresa verificar o que um agente fez em uma vez em relação ao que você pediu: os arquivos que ele alterou, os comandos que executou e a resposta dele. Ela trata a resposta do agente como afirmações a verificar, não como evidência.

O revisor procura o que está:

- **faltando**: pedido mas não feito, ou afirmado mas não feito;
- **errado**: bugs, fatos ou números errados, um pedido mal interpretado;
- **arriscado**: mudanças que podem quebrar algo, perder dados ou vazar segredos;
- **extra**: mudanças que ninguém pediu e que atrapalham.

### Pedir uma

1. Abra o menu da sessão (⋯) e escolha **Segunda opinião**.
2. Em **Quem verifica**, escolha o revisor. O sugerido vem primeiro.
3. Em **Qual vez**, escolha a vez a verificar. A última vez concluída já vem escolhida; até 12 recentes são listadas, cada uma com quando foi e quantos arquivos alterou.
4. Pressione **Perguntar** (o botão traz o nome do revisor: **Perguntar ao Codex**, por exemplo).

Um cartão aparece logo abaixo dessa vez e é preenchido quando o revisor responde, em geral em um ou dois minutos. Uma vez que ainda está em execução não pode ser verificada até terminar. No celular, a caixa de diálogo abre a partir da parte de baixo da tela.

### Quem pode verificar o trabalho

Apenas um modelo de uma empresa diferente da que fez o trabalho, para que ninguém verifique o próprio trabalho:

| A sessão usa | Pode ser verificada por |
| --- | --- |
| **Claude Code**, ou qualquer sessão com um modelo da Anthropic | **Codex** (pelo programa Codex), ou um dos modelos do Custom que não seja da Anthropic |
| **Codex**, ou qualquer sessão com um modelo da OpenAI | **Claude** (Sonnet, pelo Claude Code), ou um dos modelos do Custom que não seja da OpenAI |
| Qualquer outra sessão (Custom ou outro agente com modelo de outro fabricante) | Claude, Codex, ou um dos modelos do Custom de um fabricante diferente do modelo da sessão |

Claude e Codex só são oferecidos quando você está conectado a eles (e os modelos dos planos deles também). Sem o outro programa, o revisor sugerido é um dos seus modelos do Custom de outro fabricante: um que o nível **Melhor**, **Máximo** ou **Padrão** do Custom indique, quando houver. Se também não houver nenhum modelo de outro fabricante, adicione um em [Configurações → Modelos](/settings?s=models).

Os modelos do Custom são os que você adicionou em [Configurações → Modelos](/settings?s=models). O revisor apenas lê: Claude e Codex podem abrir arquivos na pasta da sessão para verificar algo específico, mas não alteram nada. Além da própria vez, o revisor vê a sua primeira mensagem na sessão e a sua mensagem anterior a essa vez, para ter contexto. Quando as mudanças são grandes demais para serem mostradas por inteiro, parte delas fica de fora, e o cartão avisa.

### O que o cartão mostra

O título do cartão diz **Segunda opinião** e o nome do revisor, e depois:

- Enquanto trabalha: “Verificando o trabalho” e quanto tempo levou, com uma linha dizendo o que o revisor está lendo.
- Quando termina: as descobertas por gravidade (“1 crítica · 2 importantes”), **Parece bom** (com a contagem de pontos leves, se houver) ou **Sem veredito claro** quando a resposta não pôde ser lida como descobertas.
- Se falhou: **Sem resposta**, com o motivo (o programa do revisor não está instalado aqui, não deu resposta em 8 minutos, ou o app reiniciou nesse meio-tempo) e **Tentar de novo**.


![O cartão de uma segunda opinião sob uma vez, aberto: o resumo do revisor e sua descoberta mais grave, com as leves recolhidas](images/research-opinion.webp)

Clique no título para abrir ou recolher o cartão. Dentro estão o resumo do revisor e suas descobertas, das piores às menos graves. Cada descoberta tem:

- sua gravidade: **Crítico** (errado, quebrado ou inseguro como está), **Importante** (corrija antes de confiar no trabalho) ou **Leve** (vale uma olhada, pode deixar como está);
- um título curto, e o arquivo e a linha a que se refere (clique para abrir o arquivo nesse ponto);
- o que está errado, por que importa e como corrigir.

Quando há descobertas piores, as leves ficam recolhidas em **Mostrar N leves** (**Ocultar as menores** as recolhe de novo). O × dispensa o cartão.

### Enviar os pontos ao agente

- O botão de enviar ao lado de uma descoberta (um avião de papel: **Enviar ao agente**) a coloca na caixa de mensagem, pronta para enviar ou editar.
- **Enviar todas ao agente** coloca de uma vez na caixa de mensagem todas as descobertas mostradas.
- Enquanto o agente está trabalhando, **Enfileirar todas** (ou **Enfileirar**) as adiciona à fila da sessão, para irem ao agente quando a vez dele terminar.

A mensagem cita o revisor, lista cada ponto com sua gravidade e arquivo, e pede ao agente que verifique cada um em relação ao próprio trabalho, corrija o que se sustentar e diga quais deixa de lado e por quê.

## Comparar modelos na arena

A arena de modelos envia o mesmo prompt a dois ou três modelos de uma vez, para que você compare as respostas lado a lado e mantenha a melhor. Antes de manter uma, os modelos podem debater as respostas uns dos outros e um deles pode mesclar as respostas em uma só.

Um Claude Code ou Codex no qual você não entrou não é oferecido. Cada resposta que você mantém conta para uma avaliação que mostra quais modelos vencem nas suas próprias tarefas.

```mermaid
flowchart TD
  A[Um prompt] --> B[Seu primeiro modelo]
  A --> C[Um segundo modelo]
  A --> D[Um terceiro modelo, se você escolheu um]
  B & C & D --> E[Comparar as respostas lado a lado]
  E --> F[Opcional: um debate de 1 a 3 rodadas]
  F --> G[Opcional: um modelo mescla as respostas]
  E --> H[Manter esta]
  F --> H
  G --> H
  H --> I[As outras sessões são arquivadas e as avaliações mudam]
```

### Começar uma disputa

1. Na página inicial, escolha o programa em **Opções → Executa em** e o **Modelo** na caixa de mensagem. Esse é o primeiro modelo da disputa.
2. Abra **Opções** → **Arena** e escolha **Comparar modelos** (“O mesmo prompt para mais modelos, lado a lado”) ou **Debater** (“Eles leem as respostas uns dos outros e revisam, depois um as mescla”).
3. Em “Além do modelo que você escolheu, pergunte também a (até 2)”, marque mais um ou dois modelos. A lista oferece alguns modelos de cada um entre Claude Code, Codex e Custom, e dos outros agentes que você adicionou; quando ela é longa, um campo **Encontrar um modelo** filtra a lista.
4. Digite o prompt e pressione **Início**.

A linha da Arena mostra “+1 modelo” ou “+2 modelos” (“Debater · +2 modelos” para um debate), e o chip de Opções a nomeia. Este navegador lembra suas últimas escolhas, mas a arena não fica ligada para a sua próxima sessão.

![O menu Opções na escolha da Arena: Comparar modelos selecionado e os modelos a executar ao lado do primeiro](images/research-arena-start.webp)

Com **Debater**, **Rodadas** permite escolher de uma a três (duas por padrão). Depois que todos os modelos respondem, a disputa executa as rodadas e em seguida a mesclagem por conta própria, como descrito abaixo; você ainda escolhe qual resposta manter.

Na primeira vez que você escolhe **Comparar modelos** ou **Debater**, uma caixa de diálogo chamada “Antes de usar a Arena” explica o que ela faz, para que vale a pena, para que não vale a pena e quanto custa; pressione **Usar a Arena** para continuar, ou **Cancelar**. Ela aparece uma vez para você, em todos os dispositivos, com as dicas ativadas ou não.

Diferente de uma pesquisa profunda ou de um enxame, a arena é uma escolha apenas da página inicial: ela envia a sua primeira mensagem aos outros modelos, então não pode ser adicionada a uma sessão que já está em andamento.

Cada modelo trabalha em uma sessão própria, com o mesmo prompt, os mesmos anexos, a mesma pasta e as mesmas configurações da sessão (agente, memória, limite de gastos), e com o esforço e as permissões habituais do seu agente. Em um repositório git, ative **Novo worktree** no menu de pasta para que cada modelo tenha a sua própria cópia do código, em vez de todos alterarem uma só pasta. Se um modelo não conseguir começar, o app avisa e a disputa continua sem ele.

### Comparar as respostas e manter a melhor

Cada sessão de uma disputa tem uma barra acima da caixa de mensagem: **Arena** · “o mesmo prompt foi para outros modelos”, com **Comparar as respostas**. Isso abre a página de comparação: o prompt no alto e uma coluna por modelo com a resposta mais recente, preenchendo conforme ela chega. As colunas ficam lado a lado em uma tela larga e uma embaixo da outra no celular.

![A página de comparação: o prompt, os controles de Debater e Mesclar, e uma coluna para a resposta de cada modelo com Manter esta embaixo](images/research-arena.webp)

- **Manter esta** (depois que esse modelo responder) mantém a resposta dele. A sessão dele vence a disputa e as outras sessões são arquivadas: saem da sua lista de sessões, mas continuam lá para abrir. As colunas então mostram **Mantida** e **Arquivada**.
- **Abrir** vai para a sessão de um modelo. Na que foi mantida, mostra **Continuar aqui**, para seguir a conversa com a vencedora.
- **Quais modelos vencem** (**Painel** no celular) abre Uso → Arena.

### Debater e mesclar antes de manter

Quando todos os modelos respondem, **Debater** e **Merge** aparecem acima das colunas. Nada é mantido automaticamente: você ainda pressiona **Manter esta**.

**Debater** faz os modelos discutirem por 1, 2 ou 3 rodadas (**1 rodada**, **2 rodadas**, **3 rodadas** ao lado; duas por padrão). Em cada rodada, cada modelo:

1. lê as respostas mais recentes dos outros, que ele vê como Resposta A, B e C, sem os nomes dos modelos;
2. diz onde discorda e por quê;
3. responde de novo.

Isso acontece na sessão de cada modelo, então as mensagens também estão nessas conversas. Depois de cada rodada, um modelo auxiliar lista os pontos em que as respostas concordam e os pontos ainda em disputa. Um debate termina antes quando nenhum ponto está mais em disputa ou nenhuma resposta muda, e um modelo que para com um erro sai enquanto os outros continuam.

- As abas acima das colunas, **Primeiras respostas**, **Rodada 1**, **Rodada 2** e assim por diante, mostram cada rodada nas colunas. As partes novas ou alteradas desde a rodada anterior são marcadas ao lado. **Onde há discordância**, embaixo do nome de um modelo, abre aquilo a que ele se opôs.
- Uma faixa acima das colunas lista **De acordo** e **Ainda em disputa** para a rodada exibida, com a posição de cada modelo em um ponto em disputa. Quando nenhum modelo auxiliar consegue responder, a faixa avisa isso em vez de listar algo.
- Com **Novo worktree** ativado, uma rodada é uma revisão de código: cada modelo lê as alterações dos outros como diffs, deixa **Comentários da revisão** por arquivo e linha, e pode alterar os próprios arquivos.
- **Parar** encerra um debate ou uma mesclagem em andamento; o que foi feito até ali permanece. **Debater de novo** começa um novo debate depois de um debate interrompido ou que falhou. Uma disputa é debatida uma vez, e não depois de ser mesclada ou de uma resposta ser mantida.

**Merge** faz um modelo escrever uma única resposta com o melhor de cada uma.

- **escrita por**, ao lado do botão, nomeia o modelo, que por padrão é o mais bem avaliado na sua arena, e abre uma lista para escolher outro.
- A resposta mesclada é uma sessão própria, exibida embaixo das colunas como **Mesclado**, com cada parte marcada pelo modelo de onde veio e uma lista **Ainda em disputa** com o que as respostas não resolveram.
- Depois de um debate, ela parte do ponto em que o debate deixou as respostas.
- Em uma disputa com worktree, ela trabalha na pasta do modelo que a escreve e aplica ali as melhores ideias das alterações dos outros.
- Mantenha-a como qualquer outra resposta. **Mesclar de novo** arquiva a primeira mesclagem e escreve outra com o modelo que você escolher.

Um debate custa mais uma rodada de resposta para cada modelo em cada rodada, além de uma breve chamada ao modelo auxiliar para listar os pontos. Uma mesclagem custa mais uma sessão.

### Ver quais modelos vencem

[Uso → Arena](/arena) (na caixa de busca, Ctrl+K, aparece como “Arena de modelos”) mostra **Quais modelos vencem nas suas tarefas**: cada modelo com sua **Avaliação**, quantas vezes foi **Mantida** nas disputas de que participou, e sua **Taxa de vitórias** (não exibida no celular). A avaliação é uma classificação Elo, do tipo usado para ranquear jogadores de xadrez, começando em 1000: em cada disputa que você decidiu, a resposta que você manteve venceu cada uma das outras.

Uma resposta mesclada que é mantida, ou superada por outra, conta como uma linha chamada **Mesclado**, seja qual for o modelo que a escreveu: isso mostra se mesclar é melhor do que escolher. Abaixo dela, **Disputas** lista suas disputas mais recentes (até 100): o prompt, os modelos e quando, marcadas com a vencedora, ou **Abrir** para uma disputa que você não decidiu. Clique em uma para comparar as respostas.

## Definir um limite de gastos em uma sessão

Um limite de gastos é o máximo que uma sessão pode gastar, a preços de API: o que seus tokens custariam pela API, seja qual for o plano que você realmente paga. Quando ela chega lá, o agente para até que você aumente o limite. É um bom complemento para qualquer coisa que execute muitos agentes: uma pesquisa profunda, um enxame, subagentes, uma disputa na arena.

### O que conta

- As chamadas de modelo da própria sessão, incluindo os subagentes do próprio agente (subagentes do Claude Code, por exemplo).
- Os subagentes do Hydor que ela iniciou: o limite dela cobre esses também.
- Modelos neste computador (por Ollama ou vLLM) não custam nada.
- Tokens sem preço conhecido não podem ser contados. A caixa de diálogo do limite avisa quando a sessão pode ter gasto mais por esse motivo.

Veja [Uso, limites e custos](/guide/usage) para saber quanto as sessões custam no geral.

### Definir um limite ao começar

Na página inicial, abra **Opções** → **Limite de gastos**. Digite um valor em dólares e pressione **Definir** (ou Enter), ou escolha US$ 1,00, US$ 5,00, US$ 10,00 ou US$ 25,00. **Sem limite** o remove. O chip de Opções então mostra o limite (“limite de US$ 5,00”).

Diferente de uma pesquisa profunda, de um enxame ou da arena, o limite que você escolhe permanece: suas próximas sessões começam com ele, em qualquer dispositivo, até você mudá-lo.

### Definir ou alterar o limite de uma sessão

Abra o menu da sessão (⋯) → **Configurações da sessão** → **Limite de gastos** (o limite atual aparece ao lado).

![A janela Limite de gastos: o que a sessão gastou até agora, o limite com seus valores rápidos e os pontos em que ela pergunta a você](images/research-cap.webp)

A caixa de diálogo mostra **Gasto até agora**, dividido entre esta sessão e seus subagentes do Hydor quando ela tem algum (“Esta sessão US$ 1,20, seus subagentes do Hydor US$ 0,80”; a caixa de diálogo acrescenta “Os subagentes que ela inicia também contam.”) e, para um subagente do Hydor, quanto do limite da sessão-mãe já foi gasto. Digite um valor em **Limite** ou escolha US$ 1,00, US$ 5,00, US$ 10,00 ou US$ 25,00, e então pressione **Definir o limite** (ou **Alterar**). **Remover o limite** o retira.

Um limite pode ir de US$ 0,01 a US$ 100.000. Se ele não for maior do que a sessão já gastou, a caixa de diálogo avisa que a sessão continua parada. No celular, a caixa de diálogo abre a partir da parte de baixo da tela.

### A barra acima da caixa de mensagem

Enquanto uma sessão tem um limite, uma barra acima da caixa de mensagem mostra quanto ela gastou dele (“US$ 1,20 de US$ 5,00”) com uma linha que vai se preenchendo: âmbar a partir de 80%, vermelha no limite, onde aparece **Limite atingido**. Quando subagentes do Hydor gastaram parte dele, ela acrescenta “com subagentes” (em uma tela mais larga); aponte para os valores para ver a divisão. **Alterar** (ou **Aumentar**, depois que ele é atingido) abre a caixa de diálogo do limite.

### Pontos de controle: perguntar no caminho

Uma sessão com limite também pergunta a você antes de chegar a ele: **Perguntar em**, na caixa de diálogo do limite, lista os pontos (por padrão 50% e 80% do limite).

- **Adicionar o seu** como uma parcela como “30%”, um valor como “US$ 2,50”, ou uma parcela da janela de uso do seu plano como “w30”, e então **Salvar pontos de controle**.
- **Em um ponto de controle** o turno é pausado, e os subagentes do Hydor em execução também, e um cartão diz “Gasto US$ 3,00 de US$ 5,00” com **Continuar**, **Aumentar o limite para …**, **Trocar por um modelo mais barato** e **Parar**.
- **A barra** acima da caixa de mensagem mostra os pontos de controle como marcas, e “Pausado: perguntando” enquanto o cartão espera.
- Cada ponto de controle pergunta uma vez. Sessões que executam por conta própria (subagentes do Hydor, tarefas agendadas, apps) não têm nenhum, a menos que você defina.

[Uso, limites e custos](/guide/usage#ask-me-at-checkpoints) traz tudo isso por completo, e os orçamentos diários e mensais de todas as sessões.

### O que acontece no limite

O limite é verificado depois de cada chamada de modelo, então um turno para logo depois da chamada que o atinge (o total pode terminar um pouco acima do limite):

- O agente para, e uma nota embaixo do turno diz “Parado no limite de gastos” com o quanto foi gasto do limite, e **Aumentar o limite…**. Um aviso nomeia a sessão que parou.
- Os subagentes do Hydor dela que estão em execução também param. A nota deles diz que a sessão que os iniciou atingiu o limite de gastos, com **Abrir** para ir até ela.
- Novas mensagens esperam. Uma mensagem que você envia não é enviada: um aviso diz que o limite foi atingido, e o seu texto volta para a caixa de mensagem. As mensagens na fila ficam retidas (“A fila está em espera”) até você aumentar ou remover o limite.

### Aumentar ou remover o limite

Clique em **Aumentar** na barra ou em **Aumentar o limite…** na nota (ou use o menu da sessão), e então defina um limite acima do que a sessão gastou, ou remova-o. As mensagens retidas na fila então são enviadas. Um subagente do Hydor parado pelo limite da sessão-mãe volta a receber mensagens quando o limite dela é aumentado.

### Limites para subagentes

Cada novo subagente do Hydor recebe um limite próprio: uma parte igual do que resta do limite da sessão-mãe, reservada para ela e para quantos subagentes do Hydor puderem trabalhar ao mesmo tempo. O limite da sessão-mãe ainda cobre todos eles, então quando é atingido, todos param. Quando não resta nada dele, o agente não pode iniciar mais subagentes do Hydor e é orientado a terminar com o que tem.

### Limites em tarefas agendadas e apps

- **Tarefas agendadas**: o editor de uma tarefa ([Configurações → Tarefas agendadas](/settings?s=tasks), **Nova tarefa**, ou o menu de uma tarefa → **Editar**) tem o **Limite de gastos** da página inicial na sua linha de configurações, e **Para acima de US$** em **A cada execução** define o mesmo limite; deixe vazio para não ter limite.
  - A sessão de cada execução para nele.
  - Vale para execuções que começam uma nova sessão; uma execução que publica em uma sessão existente funciona dentro do limite próprio dessa sessão.
  - Uma tarefa que um agente configura para você a partir de uma conversa começa cada execução com as configurações dessa conversa, incluindo o limite. Veja [Tarefas agendadas](/guide/tasks).
- **Apps**: os **Limites** de um app têm **Gasto máximo de uma execução (US$)**. Veja [Apps](/guide/apps).

## Pergunte a um agente

- "Comece uma pesquisa aprofundada sobre bombas de calor para uma casa dos anos 1930, com 6 pesquisadores por vez, um relatório em Word e um limite de US$ 10."
- "Em que ponto está a pesquisa aprofundada na minha sessão “EV chargers compared”?"
- "Na minha sessão “EV chargers compared”, ative a pesquisa aprofundada com 6 pesquisadores e um relatório em Word, a partir da minha próxima mensagem."
- "Mude minha sessão “Flaky tests” para um enxame e volte para um só agente quando eu pedir."
- "Defina um limite de gastos de US$ 5 nesta sessão e me diga quanto ela já gastou."
- "Pergunte a mim quando chegar a US$ 2 e a US$ 4 nesta sessão, com um limite de US$ 5."
- "Permita até 6 subagentes trabalhando ao mesmo tempo por sessão e defina os enxames com 8 agentes."
- “Inicie um subagente que só possa usar a busca da conta de e-mail conectada durante 15 minutos. Revogue o acesso quando ele terminar.”
- "Quais destes subagentes foram iniciados pelo Hydor e quais pelo Claude Code?"
- “Diga o que a equipe de pesquisa está aguardando e se alguém precisa da minha aprovação.”
- "Peça uma segunda opinião sobre a última vez do agente na minha sessão “Billing refactor” e me diga o que foi encontrado."
- "Quais modelos vencem na minha arena? Na última partida, mantenha a resposta do Claude Code."
- "Faça um debate entre as respostas da minha última partida da arena por duas rodadas e depois una todas com o modelo mais bem avaliado."

- “Um subagente conta duas vezes enquanto sua primeira mensagem é enviada?” (Não: ele ocupa uma única vaga.)
