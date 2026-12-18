# Hydor no terminal

O comando `hydor` faz no terminal o que você faz nas páginas do app. Ele usa o mesmo Hydor do app, então uma sessão começada no terminal aparece no app, e uma começada no app continua no terminal.

Com ele você pode:

- Conversar com um agente e acompanhar o trabalho dele em tempo real.
- Aprovar o que ele pede e responder às perguntas dele.
- Executar um pedido a partir de um script e receber a resposta de volta.
- Cuidar de tudo o que o app guarda: suas sessões, projetos, agentes, memória, habilidades, plugins, chaves, tarefas agendadas, uso e todas as configurações.

Onde só uma página consegue fazer a tarefa (desenhar uma assinatura, os editores de slides e de diagramas), o comando mostra o endereço da página. O seu shell o completa enquanto você digita.

![O comando hydor: a caixa de boas-vindas e o menu que abre quando você digita uma barra](images/terminal.webp)

## Instalar o comando

- **Instalado com o instalador** (`./install.sh`): o instalador cria um link de `hydor` em `~/.local/bin` quando essa pasta está no seu PATH, e avisa isso.
  - Caso contrário, ele diz onde está o comando: `bin/hydor.mjs`, na pasta do Hydor, que você pode executar como está ou linkar onde guarda seus comandos.
- **Com Docker**: a imagem já inclui o comando. Execute `docker exec -it hydor hydor` para conversar com um agente dentro do contêiner.
- **O app para Mac** coloca o comando no seu PATH sozinho, a cada vez que é iniciado.
  - Ele cria um link de `hydor` em `~/.local/bin`, `~/bin`, `/usr/local/bin` ou `/opt/homebrew/bin`, a primeira dessas pastas que estiver no seu PATH e na qual você tiver permissão de escrita.
  - Quando nenhuma serve, ele usa `~/.local/bin` e adiciona uma linha, marcada como do Hydor, ao arquivo de inicialização do seu shell (`~/.zprofile` para o zsh), para que essa pasta fique no PATH. Depois, abra uma nova janela do Terminal.
  - O comando usa o Node.js do próprio app e, quando o app está fechado, `hydor` o abre.
  - Ele não faz nada a partir da imagem de disco, nem antes de você mover o app para **Aplicativos**.
  - Dentro do app, `hydor update`, `hydor service install` e `hydor serve` apenas avisam que o próprio app faz isso.
- **Os apps de desktop para Linux e Windows** fazem o mesmo a cada início, sem senha e sem perguntas.
  - No **Linux** (o AppImage ou o .deb), o comando é um pequeno arquivo `hydor` em `~/.local/bin`, `~/bin` ou `/usr/local/bin`, a primeira dessas pastas que estiver no seu PATH e na qual você tiver permissão de escrita.
    - Quando nenhuma serve, ele usa `~/.local/bin` e adiciona uma linha, marcada como do Hydor, ao arquivo de inicialização do seu shell.
    - O `/usr/bin/hydor` do próprio .deb abre a janela do app, então o comando precisa vir antes dele no seu PATH.
  - No **Windows**, ele coloca `hydor.cmd` na sua pasta WindowsApps, que o Windows já pesquisa; se não der, em `%LOCALAPPDATA%\Hydor\bin`, que ele adiciona ao seu PATH. Depois, abra um novo terminal (Windows Terminal, PowerShell ou Prompt de Comando).
  - Como no Mac, o comando usa o Node.js do próprio app, quando o app está fechado `hydor` o abre, e `hydor update`, `hydor service install` e `hydor serve` apenas avisam que o próprio app faz isso.
  - Se já houver outro `hydor` no seu PATH (o link que o instalador cria para uma cópia vinda do git), o app não mexe em nada. A partir de uma cópia do Hydor em outro computador, você ainda pode usar o Hydor dele: veja [Usar o Hydor de outro computador](#use-another-computers-hydor).

### Ajuda

- `hydor help` lista tudo o que ele faz, em grupos, com uma linha para cada comando.
- `hydor help <command>` mostra o uso de um comando, as opções e exemplos, e `hydor help <command> <verb>` mostra os de um verbo.
- `hydor help options` lista todas as opções.
- Os comandos de manutenção funcionam com o mesmo nome: `hydor service status`, `hydor setup-token`, `hydor update` e os demais (`node dist/server/cli.js …` continua funcionando também).
- Se você digitar errado um comando, uma opção ou um verbo, ele pergunta “Did you mean …?”. Os erros aparecem em vermelho.

Uma mensagem que começa com o nome de um comando vai entre aspas (`hydor "find the bug in login"`), ou depois de `hydor chat`, para não ser confundida com o comando.

### Iniciar o Hydor

Você não precisa iniciar o Hydor antes. Quando nada responde neste computador, o comando inicia o Hydor em segundo plano, mostra **Starting Hydor…** e o deixa em execução quando termina, para que suas sessões continuem.

```mermaid
flowchart TD
  A[Você executa hydor] --> B{Algum Hydor responde neste computador?}
  B -->|Sim| C[O comando usa esse Hydor]
  B -->|Não| D{O app de desktop está instalado?}
  D -->|Sim| E[O app fechado é aberto]
  D -->|Não| F[O Hydor inicia em segundo plano]
  E --> C
  F --> C
```

`hydor status` diz qual Hydor está em uso, a versão dele, se ele roda como serviço e o que está funcionando. Em um computador com o app de desktop, um app fechado é aberto no lugar: o comando não inicia um servidor próprio.

## Autocompletar com Tab no seu shell

Ative uma vez:

```bash
hydor completion install
```

Ele configura o shell que você usa (bash, zsh ou fish):

- Grava o script onde o shell o procura.
- Para o zsh, e para o bash sem bash-completion, adiciona uma linha ao seu `.zshrc` ou `.bashrc`.
- Depois, abra um novo terminal. Executá-lo de novo não muda nada em dobro.
- `hydor completion bash` (ou `zsh`, `fish`) mostra o script no lugar, para você colocar onde quiser: `source <(hydor completion bash)`.

Depois disso, a tecla Tab completa o que você digita: os comandos, os verbos e as opções deles, e as coisas que eles recebem. A conclusão com Tab também funciona com o Bash incluído no macOS. Execute `hydor completion install` novamente após atualizar para renovar um script instalado.

- Depois de `hydor show ` ou `hydor send `, ele lista as chaves das suas sessões, cada uma com o título.
- Depois de `--model`, lista os modelos; depois de `--as`, seus agentes; depois de `--cwd`, as pastas.
- Da mesma forma, ele completa projetos, habilidades, plugins, configurações, tópicos do guia e mais, como estão neste Hydor.

Se o Hydor não responder logo, o autocompletar oferece o que consegue sem ele e nunca trava o seu shell.

## Conversar com um agente

Em uma pasta, execute `hydor`, ou `hydor` seguido da sua mensagem (`hydor corrija o teste que está falhando`). A primeira mensagem começa uma sessão nessa pasta.

![Uma conversa impressa no terminal por hydor show: sua mensagem depois de um ›, o trabalho resumido em uma linha, a resposta do agente e o fim do turno](images/terminal-chat.webp)

O chat abre com um painel de boas-vindas, uma caixa com **HYDΩR** e a versão dele na borda superior. Dentro dela, uma linha para cada item:

- A pasta “em” seu branch do git (nenhum branch aparece quando o git não tem um para nomear).
- O programa que vai responder a você (**Claude Code**, **Codex** ou **Custom**), o modelo (**Automático** quando o modelo é escolhido conforme o trabalho, em um Hydor com níveis) e o modo de permissão, com um · entre eles. O modo aparece em vermelho quando o agente age sem perguntar, e na cor de destaque para planejar.
- Uma linha de dicas: `/ commands · @ files · ! shell · ↑ history · Ctrl+R search · /help`.

A caixa mantém a mesma largura, seja qual for o nome da pasta.

O que você vê fica no histórico do próprio terminal, então você pode rolar para trás e copiar dele, também por SSH e no tmux:

- **Suas mensagens**, depois de um `›`.
- **O texto do agente** conforme chega, com seus títulos, listas, citações, tabelas, links (o endereço depois das palavras) e código (nunca quebrado em novas linhas, para que o que você copiar funcione).
- **Cada passo** em uma linha: o que leu, pesquisou, editou (com as linhas adicionadas e removidas) e executou (com o tempo que levou e, se falhou, o código de saída, com a primeira linha do erro embaixo).
- **Pensamentos** em uma linha discreta, como “Thought for 8 s”. Comece com `--thinking` para vê-los por inteiro e com `-v` para ver as primeiras linhas da saída de cada passo.
- **Subagentes**: “Subagent started” quando o agente entrega parte do trabalho a um [subagente do Hydor](/guide/research#let-an-agent-hand-work-to-subagents), e “Subagent finished” (ou “Subagent failed”) quando a resposta dele volta.
  - “Subagent carries on after a usage limit” e “Subagent runs again on Best” (a resposta dele ficou aquém) indicam que a resposta dele vem depois.
  - O Claude Code também pode executar subagentes próprios em segundo plano e encerrar o turno enquanto eles trabalham: as linhas de baixo dizem quais estão trabalhando em segundo plano, “Finished in the background” aparece quando cada um termina, e o agente continua por conta própria.
  - Um comando que ele deixa rodando em segundo plano, como um servidor de desenvolvimento, não segura nada.
  - `/subagents` lista todos eles com o que cada um está fazendo (e quanto um subagente custou).
- **O fim de cada turno**: quanto tempo levou, quanto custou, o modelo e quantos subagentes trabalharam (“1 subagent”, “3 subagents”).

Na parte de baixo, algumas linhas mudam enquanto o agente trabalha: o texto que ainda está sendo escrito, o passo em andamento, os subagentes trabalhando, um indicador giratório colorido com o tempo até agora (um brilho corre sobre “Working”) e a sua linha de entrada. Pressione Esc ou Ctrl+C para interromper o turno.

### A linha de entrada

Sua entrada fica entre duas linhas finas, com uma linha de status embaixo: a pasta em seu branch, o modelo e o modo, e o custo até agora, com `/help` à direita.

- **Uma sugestão em cinza** das suas mensagens anteriores aparece depois do que você digita. **→** aceita a sugestão inteira, **Alt+→** aceita uma palavra dela. **Configurações → App → Geral → Sugestões do terminal** ativa e desativa isso ([Configurações](/settings?s=general&find=Terminal%20suggestions)).
- **Ctrl+R** pesquisa suas mensagens anteriores: digite algumas palavras, vá até uma correspondência com **↑** e **↓**, e **Enter** a coloca na linha sem enviar, para que você possa alterá-la antes. **Esc** desiste.
- Uma mensagem pode ter várias linhas, e um texto colado entra por inteiro.

### O menu de preenchimento

Um menu abre embaixo da linha conforme você digita e acompanha cada tecla:

| Digite | O menu lista |
| --- | --- |
| `/` | Os comandos, cada um com o que faz: primeiro os do próprio chat, depois os do próprio programa (os comandos e as habilidades do Claude Code, por exemplo). |
| `/model `, `/mode `, `/effort `, `/agent `, `/subagents `, `/open ` | Os valores desse comando: os modelos, os modos, os esforços, seus agentes, os subagentes, onde abrir. |
| `@` e algumas letras | Os arquivos da pasta da sessão, encontrados de forma aproximada: `@clits` encontra `src/cli.ts`. Termine com `/` para navegar por essa pasta. |

- **↑** e **↓** movem, **Tab** completa a linha destacada, e **Enter** a completa e a executa (um comando que precisa de um valor abre os valores desse comando).
- **Esc** fecha o menu.
- A correspondência é aproximada, e as letras de um comando não precisam estar juntas: `mdl` encontra `/model`.

### Seletores

`/sessions`, `/resume`, `/model`, `/effort`, `/mode` e `/agent`, digitados sem um valor, abrem um seletor: uma lista com uma linha destacada.

- **↑** e **↓** movem, digitar reduz a lista, **Enter** escolhe, **Esc** sai.
- Um dígito ainda escolhe quando a lista tem nove linhas ou menos.
- `hydor resume` sem chave abre o mesmo seletor das suas sessões.

### Comandos de shell com `!`

Comece uma linha com `!` e o resto é executado como um comando de shell na pasta da sessão: `!git status`, `!npm test`.

- O chat entrega o terminal enquanto o comando roda, então programas interativos funcionam (`!vim notes.md`, `!htop`), e o retoma quando ele termina.
- O prompt fica amarelo enquanto a linha começa com `!`.
- O agente não vê o comando nem o que ele imprimiu; para mostrar algo a ele, diga isso em uma mensagem.
- Só funciona com o Hydor deste computador.

### Responder ao que o agente pergunta

Quando o agente precisa da sua aprovação, o pedido aparece com o assunto dele (o comando, a alteração em um arquivo, o plano) e as opções embaixo:

- Pressione **y** para a primeira opção que permite, **n** para recusar, ou o **número** de qualquer opção (como “Always allow”).
- Para recusar e dizer ao agente o que fazer em vez disso, digite isso e pressione Enter.

Uma pergunta mostra as opções numeradas:

- Pressione um número para escolher uma (várias, em uma pergunta que aceita várias, e depois Enter), ou digite sua própria resposta e pressione Enter. Esc pula.
- Um formulário pergunta os campos um por um: digite cada resposta e pressione Enter, ou pressione Enter para manter o que ele mostra.
- Um arquivo é pedido pelo caminho dele neste computador.

Alguns pedidos precisam do app: um sobre uma assinatura, ou uma chave para um dos seus apps. O terminal avisa e informa o endereço da sessão no app.

### Quando o navegador do agente espera por você

O que o navegador de um agente espera aparece como um cartão no chat, depois de qualquer aprovação que esteja na frente, com as palavras que o app usa (veja [O navegador que os agentes usam](/guide/web#the-browser-agents-use)):

- “Needs you in the browser: …”, para um login, uma verificação ou qualquer coisa de que o agente não tenha certeza, com o endereço da página embaixo.
- “Stopped before paying or ordering: …. That is yours to do”.
- “Wants to open localhost:3000, on this machine or its network”.
- “Wants to press “Send” on mail.example.com”, para um botão que envia, publica, exclui ou transfere em um site em que o navegador está conectado (veja [Botões que enviam, publicam ou excluem](/guide/web#buttons-that-send-post-or-delete)); o cartão acrescenta que só o pressiona se você permitir.
- A pergunta de um pop-up da página: o site diz (ou pergunta se deve sair), com a mensagem dele.

O cartão mostra suas teclas, e um toque o responde:

| O cartão é para | Pressione |
| --- | --- |
| Um endereço ou um botão | **y** permite (um endereço, para esta sessão), **n** não permite. |
| Um login, uma verificação ou um pagamento, que só você pode fazer na página | **o** abre a página da sessão no app em seu navegador, para que você assuma por lá. **d** diz que você terminou, **n** diz que você não pode (ou não agora, no caso de um pagamento). |
| Uma pergunta de pop-up | **y** é OK (Sair, para “Leave this page?”), **n** é Cancelar (Ficar). Um alerta tem só OK. Para uma pergunta de texto, digite sua resposta e pressione Enter, ou pressione **y** para manter o que ela mostra, ou **n** para cancelar. |

O terminal não consegue mostrar a página em si, então use **o** para assumir. Quando é respondido, o cartão se reduz a uma linha: “Done in the browser”, “Skipped”, “Allowed” ou “Not allowed”.

### Enquanto ele trabalha

Sua linha de entrada continua sua. O que Enter faz com uma mensagem que você envia enquanto o agente trabalha é definido por **Enviar enquanto um agente trabalha** em [Configurações → App → Geral](/settings?s=general&find=Sending%20while%20an%20agent%20works):

- **Entrar no turno** (o padrão, como no app) a coloca no turno em andamento.
- **Esperar** a põe na fila, para ir quando o turno terminar (ela aparece como **na fila**).

Qualquer que seja a configuração, dois comandos decidem por uma mensagem:

- `/queue <mensagem>` sempre espera o turno terminar.
- `/now <mensagem>` sempre entra no turno em andamento.

As duas configurações do dispositivo, **Enviar enquanto um agente trabalha** e **Sugestões do terminal**, são do próprio chat: defina-as aqui, com `hydor settings set general.sending-while-an-agent-works wait`, ou peça ao agente para alterar uma (veja [Configurações](#settings)), e o chat acompanha na hora.

### Teclas

- **Enter** envia. **Alt+Enter**, **Ctrl+J**, ou uma `\` no fim da linha antes de Enter, adiciona uma linha. Um texto colado entra por inteiro, com suas quebras de linha.
- **↑** e **↓** percorrem suas mensagens anteriores (as últimas 500 são guardadas); em uma mensagem de várias linhas, elas se movem primeiro entre as linhas dela. Com o menu aberto, movem-se nele.
- **←**, **→**, **Início**, **Fim**, **Ctrl+A** e **Ctrl+E** movem; **Alt+←** e **Alt+→** movem uma palavra por vez.
- **Ctrl+W** exclui a palavra antes do cursor, **Ctrl+U** e **Ctrl+K** o resto da linha antes e depois dele.
- **Tab** abre o menu e aceita a linha destacada. **Ctrl+R** pesquisa mensagens anteriores.
- **Esc** fecha o menu ou interrompe o turno.
- **Ctrl+C** interrompe o turno quando um está em andamento, limpa a linha quando há texto e, fora isso, sai quando você o pressiona duas vezes.
- **Ctrl+D** em uma linha vazia sai. **Ctrl+L** limpa a tela. **Ctrl+Z** suspende o chat (`fg` o traz de volta).

`/keys` as lista no chat. Quando você sai, a sessão continua: o terminal diz como voltar a ela.

### Comandos

Digite-os na linha de entrada (`/` os lista):

| Comando | O que faz |
| --- | --- |
| `/help` | Os comandos, as teclas e mais algumas coisas (`@`, `!`), em seções: **Comandos**, **Chaves**, **Also**. |
| `/keys` | Só as teclas. |
| `/new` (e uma mensagem) | Uma nova sessão na mesma pasta. |
| `/sessions` (ou `/resume`) | Escolher outra sessão para continuar. |
| `/model`, `/effort`, `/mode` | Mudam o modelo, o quanto ele pensa e o que ele pode fazer sem perguntar. Sem um nome, cada um abre um seletor. |
| `/agent` | Trabalhar como um dos [seus agentes](/guide/agents), a partir da próxima mensagem. |
| `/subagents` | Os subagentes, os de segundo plano também, o que cada um está fazendo (e quanto um subagente custou); `/subagents 2` mostra a conversa do segundo subagente. |
| `/tiers`, `/usage`, `/cost` | Qual modelo cada nível significa, o uso e os limites dos seus planos, e quanto esta sessão e seus subagentes custaram. |
| `/copy`, `/clear` | Copiam a última resposta do agente para a área de transferência (também por SSH e no tmux) e limpam a tela. |
| `/queue`, `/now` | Enviam uma mensagem para esperar ou para entrar no turno, conforme o que estiver definido ([Enquanto ele trabalha](#while-it-works)). |
| `/stop` | Interrompe o turno e os subagentes em segundo plano. |
| `/rename`, `/open`, `/quit` | Renomeiam a sessão, mostram o endereço dela no app, saem. |
| `/hydor <comando>` | Executa qualquer comando das próximas seções no chat ([Dentro do chat](#inside-the-chat)). |

Qualquer outro `/comando` vai para o agente como está, para os comandos e as habilidades do próprio programa.

As cores são true color nos terminais que a têm. `NO_COLOR` e `--no-color` as desativam, e um pipe também.

## Continuar uma sessão

- `hydor -c` continua a última sessão da pasta em que você está.
- `hydor resume` abre um seletor das suas últimas sessões; `hydor resume 6f1e2a3b` continua aquela.

![O seletor que hydor resume abre: uma lista numerada das suas últimas sessões, cada uma com sua pasta, e uma linha para digitar e reduzir a lista](images/terminal-resume.webp)

Os últimos turnos aparecem primeiro, cada um com o trabalho resumido em uma linha (“Ran 3 commands, read 4 files”); `hydor show` imprime tudo.

## Escolher como uma sessão começa

Estas opções valem para `hydor`, `hydor run` e `hydor resume`:

| Opção | O que define |
| --- | --- |
| `--agent claude`, `codex`, `custom`, ou o nome de [outro programa de agente](/guide/agents-models) | Qual programa responde. |
| `--model` | O nome de um modelo, ou `auto` para Automático. |
| `--effort` | O quanto o modelo pensa. |
| `--mode ask`, `edits`, `plan` ou `full` | O que o agente pode fazer sem perguntar (ou o nome do próprio programa para um modo). |
| `--as Researcher` | Começar como um dos [seus agentes](/guide/agents). |
| `--cwd` | Uma pasta; a pasta em que você está quando for omitida. |
| `--worktree` | Um branch e uma pasta próprios. |
| `--cap 2` | Gastar no máximo US$ 2. |
| `--no-memory`, `--title` | Começar sem memória; dar um título à sessão. |

O que você omite vem do que a página inicial do app escolheu por último e, depois, dos padrões do app.

## Uma solicitação a partir de um script

`hydor run "…"` (ou `hydor -p "…"`) começa uma sessão com a sua mensagem, acompanha até o trabalho terminar, imprime a última resposta do agente e encerra. Sem nada depois dele, lê a mensagem do que é enviado por pipe: `git diff | hydor run "revise esta alteração"`.

Concluído significa:

- O turno terminou.
- Nenhum subagente ainda está trabalhando nem deve uma resposta (inclusive os subagentes do Claude Code em segundo plano, os do agente ou os de um subagente).
- Nada está esperando na fila.

Um agente que termina o turno para esperar seus subagentes é despertado pelas respostas ou pelo fim deles, e a execução também espera esse turno. Um comando deixado rodando em segundo plano, como um servidor de desenvolvimento, não a atrasa. Com `--timeout` ou Ctrl+C, os subagentes em segundo plano são parados junto com o turno.

Quando executado por um agente em uma das sessões do Hydor, `hydor run` faz da nova sessão um subagente do Hydor daquela sessão:

- Ela aparece abaixo da sessão na barra lateral, e é arquivada e excluída junto com ela.
- Ela trabalha com as permissões e dentro do limite de gastos da sessão.
- A primeira resposta dela é a que o comando imprime, então o agente não a recebe uma segunda vez como mensagem.

```mermaid
flowchart TD
  A[hydor run com a sua mensagem] --> B[A sessão começa e o comando a acompanha]
  B --> C{O que a encerra?}
  C -->|O trabalho termina| D[Saída 0 e a última resposta é impressa]
  C -->|Uma aprovação ou uma pergunta| E[Saída 3 e a sessão espera por você]
  C -->|Um erro ou um limite de uso| F[Saída 1]
  C -->|Mais que --timeout| G[Saída 124]
  C -->|Ctrl+C| H[O turno é parado primeiro, depois saída 130]
```

- Em um terminal, linhas curtas ao lado dizem o que acontece (cada etapa, subagentes começando e terminando); `-q` desativa essas linhas.
- Como não há ninguém para responder, uma aprovação ou uma pergunta interrompe a execução, diz o que foi perguntado, e a sessão espera por você no app ou com `hydor resume`.
- O que o navegador do agente espera faz o mesmo (um login, um pagamento, um endereço ou um botão a permitir, uma pergunta em pop-up), e a execução avisa: “O navegador do agente: Quer pressionar “Excluir” em mail.example.com”.
- Com `--mode full` (ou `-y`), o agente não pergunta nada.
- `--timeout 300` interrompe o turno após 300 segundos.
- `--json` imprime um objeto no final: `key`, `url`, `status`, `reply`, `model`, `costUsd` (com o dos seus subagentes), `tokens`, `durationMs`, `turns`, `children` e `error` quando falhou. Cada filho é um subagente do Hydor, com `title`, `label`, `tier`, `costUsd` e `status`.
- `--stream-json` imprime uma linha para cada mudança conforme ela acontece (`item`, `live`, `note`) e, por último, esse objeto como a última linha.

Ela termina com um código de saída que um script pode verificar:

| Código | O que aconteceu |
| --- | --- |
| 0 | Concluído |
| 1 | A sessão falhou (um erro, ou o limite de uso do plano, que ele nomeia), ou o Hydor recusou |
| 2 | O comando não foi usado corretamente |
| 3 | Precisa de uma resposta sua |
| 124 | Levou mais tempo que `--timeout` |
| 130 | Você pressionou Ctrl+C (o turno foi parado primeiro) |

## Tudo o que o app faz, pelo terminal

Cada parte do app tem um comando próprio, com verbos para o que a página dela faz. Se você omitir o verbo, ele lista: `hydor projects` é o mesmo que `hydor projects list`. `hydor help` mostra os comandos agrupados como abaixo, e a tecla Tab completa os verbos, as opções e as coisas que eles recebem.

Como todos funcionam:

| | |
| --- | --- |
| **Dar nome às coisas** | Sempre que um comando recebe uma coisa (uma sessão, um projeto, um agente, uma habilidade…), informe o id dela ou o começo dele, ou o nome ou título (em maiúsculas ou minúsculas, quando só um corresponder). Se houver duas ou mais correspondências, ele lista até cinco. Em um terminal, se você omitir o nome, o comando oferece uma lista para escolher. |
| **Alterar coisas** | Os campos são opções (`--description`, `--name`). Um texto longo vem de `--file <path>`, do que você envia por pipe com `-` ou, em um terminal sem nenhum dos dois, do seu editor (`$VISUAL`, `$EDITOR`) aberto no texto atual: salvar sem mudar nada não altera nada. |
| **Remover coisas** | Ele pergunta `Remove “name”? [y/N]`. `-y` (ou `--yes`) responde sim. Sem terminal e sem `-y`, ele recusa, em vez de adivinhar. |
| **`--json`** | Imprime o que a API do app devolve, do jeito que devolveu, para uso em scripts. |
| **Códigos de saída** | 0 quando terminou, 1 quando o Hydor recusou ou falhou (ele diz o motivo), 2 quando o comando foi usado de forma errada (ele diz o que digitar). |
| **O Hydor de outro computador** | Todos os comandos funcionam com `--server` e `--token`. |
| **Só uma página consegue fazer** | O comando avisa e informa o endereço da página. `hydor open … --browser` a abre. |

### Sessões

| Comando | O que faz |
| --- | --- |
| `hydor sessions` | Suas sessões mais recentes, cada uma com uma marca: ● trabalhando, ● precisa de você, ✓ concluída, ✗ erro. Seus verbos fazem o que o menu de uma sessão faz (abaixo). |
| `hydor inbox` | O que aguarda você (aprovações, perguntas, uma chave que um agente pediu, uma habilidade para revisar): `list` e `show` para um item, com o local onde respondê-lo. |
| `hydor outbox` | Chamadas retidas à espera do seu OK (as ferramentas de uma conta conectada em Perguntar antes): `list`, `show` para uma com sua entrada, `send` (como está, ou com `--set NAME=value` para mudar um campo) e `drop`. |
| `hydor away` | O que aconteceu desde a sua última visita, como o mostra o **Enquanto você estava fora** da página inicial: o que aguarda você, sessões que terminaram ou falharam, o que rodou sozinho com seu custo e o que roda em seguida hoje. `hydor away seen` marca tudo como visto. |

![A lista que hydor sessions imprime: cada sessão com sua chave, título, programa e modelo, pasta e idade](images/terminal-sessions.webp)

`hydor show 6f1e2a3b` é o mesmo que `hydor sessions show 6f1e2a3b`, e o mesmo vale para `send` e `stop`: as formas curtas continuam.

Os verbos de `hydor sessions`:

| Verbo | O que faz |
| --- | --- |
| `search` | Encontra sessões pelas palavras delas. |
| `rename` | Dá um novo título a uma sessão. |
| `archive`, `unarchive` | Guardam uma sessão e a trazem de volta. As sessões de subagentes do Hydor de uma sessão vão com ela e voltam com ela. |
| `pin`, `unpin` | Fixam uma sessão no topo da barra lateral ou a desafixam. |
| `read`, `snooze` | Marcam uma sessão como lida ou a adiam. |
| `move` | Move a sessão para um projeto (`hydor sessions move 6f1e thesis`), ou para `none`. Só o projeto muda: ela continua trabalhando na pasta dela e sai da pasta da barra lateral, e as sessões de subagentes dela se movem junto. |
| `fork` | Cria uma ramificação de uma sessão em uma nova. |
| `goal` | Mostra ou conduz o objetivo de uma sessão (as flags estão abaixo). |
| `share` | Um link somente para leitura. |
| `changes` | Os arquivos que ela alterou. |
| `commands` | Os comandos que ela executou. |
| `queue` | As mensagens em espera, além de `queue clear` e `queue remove`. |
| `show`, `send`, `stop` | Imprimem a conversa, enviam uma mensagem e interrompem a vez. |
| `export` | A conversa como um arquivo Markdown, `-o -` para imprimi-la, ou `--library` para um documento no projeto da sessão. |
| `delete` | Pergunta antes e nomeia as sessões de subagentes que são excluídas junto com a sessão, quando houver. Elas não podem ser recuperadas. |

`hydor sessions goal` sem palavras mostra o objetivo: o estado, a rodada, cada verificação, o que ele gastou e qualquer pergunta. Com palavras, define um objetivo, e o agente propõe as verificações. Nada começa até você pressionar **Início**, aqui ou no app, e cada chamada faz uma ação:

| Flag | O que faz |
| --- | --- |
| `--start` | Pressiona **Início** nas verificações. |
| `--answer 1,3` | Responde à pergunta pelos números mostrados (`--other "a way of your own"` e `--note` vão junto). |
| `--wait` | Mantém a pergunta em espera. |
| `--more rounds=8,usd=5,minutes=60` | Dá mais a ele. |
| `--rule "…"` | Adiciona uma regra. |
| `--pause`, `--resume`, `--clear` | Conduzem o objetivo. |

```bash
hydor sessions search login          # sessions about login
hydor sessions rename 6f1e "Fix the login bug"
hydor sessions move 6f1e thesis        # put it in the Thesis project (none: out of its project)
hydor sessions fork 6f1e "try it with a cache instead"
hydor sessions export 6f1e -o notes.md  # the conversation as Markdown
hydor sessions goal 6f1e "all tests pass and the PR is open"  # set a goal: the agent proposes the checks
hydor sessions goal 6f1e                  # look: state, round, checks, spending, its question
hydor sessions goal 6f1e --start          # press Start: the rounds begin
hydor sessions goal 6f1e --answer 1,3    # answer its question: ways 1 and 3, in that order
hydor sessions goal 6f1e --more rounds=20,usd=10  # give it more, also at a limit
hydor inbox
hydor away                           # what happened while you were away
```

### Seu trabalho

| Comando | O que faz |
| --- | --- |
| `hydor projects` | Seus projetos (verbos abaixo). |
| `hydor tasks` | Suas [tarefas agendadas](/guide/tasks) e o outro trabalho que começa sozinho (verbos e formas de começar abaixo). |
| `hydor apps` | Seus [apps](/guide/apps) e os prontos: `list`, `show`, `run`, `runs`, `run-show` (uma execução) e `remove`. `run` recebe as respostas do formulário como `field=value`, ou JSON em `--input`, e imprime a resposta e quanto custou. |
| `hydor app` (sem o s) | Cria apps como arquivos: `new`, `folder`, `dev`, `try`, `export`, `import`. |
| `hydor files` (também `hydor library`) | O que os agentes criaram para você e o que você guardou, como os **Arquivos** dos projetos mostram ([páginas, imagens, vídeos e sites](/guide/library)). |
| `hydor experiments` | Execuções de treinamento e avaliação: `list` (sem as arquivadas, a menos que use `--archived`), `show` e `stop`. Iniciar uma execução é coisa dos agentes e da página. |

Verbos de `hydor projects`:

| Verbo | O que faz |
| --- | --- |
| `list`, `show`, `new`, `rename`, `remove` | Ver, criar, renomear e remover um projeto. |
| `edit` | Altera a descrição, as diretrizes, o agente com o qual ele começa e suas pastas. |
| `sessions` | Suas sessões. |
| `files` | Os documentos que ele lê: `files add` e `files remove`. |

Verbos de `hydor tasks`: `list`, `show`, `new`, `edit`, `pause`, `resume`, `run` (agora, mesmo em pausa), `runs` (as últimas execuções, `--reply` para a última resposta) e `remove`. `new` diz quando ela é executada:

| Opção | Quando a tarefa começa |
| --- | --- |
| `--every 2h` | Em repetição. |
| `--at 09:00 --days weekdays` | Em um horário, nos dias que você indicar. |
| `--cron`, `--once` | Por uma linha cron, ou uma única vez. |
| `--webhook` | Quando algo chama o endereço dela. |
| `--watch-feed`, `--watch-page`, `--watch-folder` | Quando um feed, uma página ou uma pasta muda. |
| `--watch-account` com `--tool` | Para novos itens em um app conectado. |
| `--before 30m` | Um tempo antes de cada evento de um calendário. |

Observar um comando ou um endereço JSON fica na página. As atualizações do cartão de um painel são listadas como do painel (“Shop · Sales by day: refresh”): `pause`, `resume` e `run` funcionam nelas, e `show` diz onde alterá-las, no painel.

Verbos de `hydor files`:

| Verbo | O que faz |
| --- | --- |
| `list` | O que existe (`--kind`, `--project`). |
| `search`, `show` | Encontram um item; mostram o texto de um documento, os cartões de um painel ou o que o item é. |
| `export` | Salva como `--to pdf`, `docx`, `pptx`…, com `-o file`. |
| `open` | O endereço do editor dele. |
| `remove` | Remove o item. |
| `refreshes` | O que nos seus painéis é atualizado, quando e quanto custa. |
| `refresh` | Atualiza agora o cartão de um painel, ou todos eles. |

```bash
hydor projects new Thesis
hydor projects edit thesis --file guidelines.md
hydor tasks new --at 09:00 --days weekdays "Summarise my unread email"
hydor apps run trip-planner destination=Lisbon days=5
hydor files export "Q3 report" --to pdf -o q3.pdf
```

### Agentes e modelos

| Comando | O que faz |
| --- | --- |
| `hydor models` | Os modelos que cada programa oferece (os do Grok Build e do Antigravity CLI depois de configurados). |
| `hydor tiers` | Qual modelo cada [nível](/guide/agents-models#tiers-a-model-for-each-kind-of-job) significa (abaixo). |
| `hydor usage` | O uso e os limites de cada conta, e quando são reiniciados. O do Antigravity CLI é lido quando você o executa em um terminal; um script recebe a última leitura. |
| `hydor agents` | [Seus agentes](/guide/agents): `list`, `show`, `new`, `edit`, `results`, `export`, `install` e `remove` (os integrados podem ser copiados, não alterados). |
| `hydor accounts` | As contas do Claude Code, do Codex e do Grok Build (e a do Antigravity CLI), a própria do programa e as que você adicionou, todas iguais (abaixo). |

`hydor tiers set claude best opus --effort high` define o modelo de um nível, e `hydor tiers reset` os restaura. `hydor tiers team off` e `hydor tiers hard off` desativam **Liderar com subagentes** e **Máximo para problemas difíceis**, e `on` os ativa novamente.

**Agentes**: para onde vão os resultados de um agente é `--results-to` em `new` e `edit`, uma vez para cada destino:

| Valor | Para onde vão os resultados |
| --- | --- |
| `library` | A mesma página, atualizada. |
| `library:new` | Uma página nova a cada vez. |
| `sheet` | Uma linha em uma planilha própria. |
| `sheet:<spreadsheet>#<tab>` | Uma linha nessa planilha e nessa aba. |
| `email:<addresses>` | Um e-mail. |
| `notify` | Uma notificação. |
| `file:<path>` | Um arquivo. |
| `webhook:<url>` | Um endereço web. |
| `none` | Em lugar nenhum. |

- Os campos de saída dele são definidos na página dele (`hydor open agents`). `results` lista o que ele entregou, uma linha para cada resultado.
- `export` salva um agente como um arquivo `.hydor-agent` (`-o` para dar o nome) e diz o que ficou de fora.
- `install <file>` diz o que um arquivo traz e exige, depois pergunta, e o instala ao lado do seu de mesmo nome, a menos que use `--replace`. `--schedules` adiciona os agendamentos que ele sugere, em pausa. Veja [Compartilhar um agente como arquivo](/guide/agents#share-an-agent-as-a-file).

**Contas**:

| Verbo | O que faz |
| --- | --- |
| `list` | As contas. |
| `show` | Uma conta: quem está conectado e o plano, se as novas sessões começam com ela, seu uso e limites, se há uma chave de API registrada (nunca a chave), e se uma sessão troca de conta em um limite. |
| `add <program> <name>` | Outra conta, com a entrada feita na hora. |
| `sign-in`, `sign-out`, `remove` | Entram em uma conta, saem dela ou a removem. |
| `use <account>` | Escolhe aquela em que as novas sessões começam. `use claude` escolhe a própria do Claude Code, e `use automatic [program]` deixa o Hydor escolher de novo, a que tiver mais uso restante. As sessões que você começa no terminal seguem a escolha. |

A chave de API para crédito de API e as trocas em um limite de uso são configurações (`accounts.*`).

```bash
hydor agents new Bookkeeper --tools read,edit --tier standard
hydor agents edit bookkeeper --results-to sheet --results-to email:sam@example.com
hydor agents export bookkeeper -o ~/Desktop/bookkeeper.hydor-agent
hydor agents install bookkeeper.hydor-agent --schedules
hydor tiers set claude best opus --effort high
hydor accounts add claude Work
hydor accounts use work
hydor accounts use automatic
```

### O que os agentes sabem e usam

| Comando | O que faz |
| --- | --- |
| `hydor memory` | O que os agentes lembram sobre você: `list`, `search`, `show`, `add`, `edit`, `forget` (restaurável por 30 dias) e `restore`, além de `profile` e `profile edit` para o que todo agente lê primeiro. `--scope`, `--project` e `--session` dizem de quem são as notas. |
| `hydor guidelines` | `show` e `edit` o que todo agente segue: para todas as sessões, para um projeto (`--project`) ou para uma sessão (`--session`). |
| `hydor skills` | As habilidades que os agentes usam: `list`, `show`, `on`, `off`, `add` (a partir de um `SKILL.md` ou de uma pasta) e `remove`. `--agent claude` ou `--agent codex` serve para as habilidades próprias desses programas. |
| `hydor plugins` | Complementos com habilidades e ferramentas: `list`, `show`, `on`, `off`, `add` (integrado, um endereço Git, um .zip ou uma pasta) e `remove`. Criar um plugin seu está na página dele (`hydor open plugins`). |
| `hydor mcp` | Servidores de ferramentas (MCP) para o Claude Code e o Codex: `list`, `show`, `status` (inicia cada um e diz quais funcionam), `add`, `edit` e `remove`. `show` informa o programa, o escopo, o comando ou endereço de um servidor, os nomes de suas variáveis de ambiente e cabeçalhos com os valores ocultos, se ele está ativado ou desativado e, com `--tools`, quantas ferramentas ele tem. |
| `hydor connections` | Os [apps conectados](/guide/connections) (Notion, GitHub, Gmail…): `list`, `show`, `services` (o que pode ser conectado), `connect <service>` e `disconnect`. `connect` recebe uma chave digitada de forma oculta, ou uma entrada no seu navegador que o comando aguarda. Quais ferramentas de uma conexão estão ativadas fica na página dela. |
| `hydor keys` | O [cofre](/guide/connections): `list` os nomes das suas chaves e para onde cada uma pode ir, `set <NAME>` e `remove <NAME>`. |

O valor de uma chave é pedido com o que você digita oculto, ou lido do que você envia por pipe; nunca é digitado como opção (seu shell o guardaria) e nunca é impresso.

```bash
hydor memory add I prefer short answers
hydor memory forget 42
hydor skills off research
hydor mcp add github --env GITHUB_TOKEN -- npx -y gh-mcp
hydor keys set GITHUB_TOKEN --domain github.com
hydor guidelines edit --project thesis
hydor connections connect notion --browser
```

### Configurações

`hydor settings` alcança todas as opções de [Configurações](/settings), nos três grupos (**App**, **Agentes**, **Recursos**) e em suas seções. Cada opção tem um id, como `general.resume-after-usage-limits`: a seção dela, depois as palavras dela. Você pode nomear uma opção por esse id, pela seção e o começo das palavras (`general.resume`), ou só pelas palavras, quando apenas uma corresponder; Tab as completa.

Em um terminal, `hydor settings` sozinho abre um navegador de opções: escolha uma seção e depois uma opção.

![O navegador de configurações que hydor settings abre, na seção App → Geral: cada opção com seu valor e as teclas na parte de baixo](images/terminal-settings.webp)

- **↑** e **↓** e digitar as encontram.
- **Enter** abre uma seção ou altera uma opção: um interruptor alterna, uma escolha oferece seus valores, um número ou texto é digitado, um botão pergunta antes.
- **Esc** volta.

Com pipe, ele lista todas as opções. Para scripts e mudanças rápidas:

| Comando | O que faz |
| --- | --- |
| `hydor settings list [section]` | Todas as opções com seu valor, ou as de uma seção. |
| `hydor settings get <option>` | O valor de uma opção e o que ela aceita. |
| `hydor settings set <option> <value>` | Altera a opção: um interruptor aceita `on` ou `off`, uma escolha um de seus valores, um número um número inteiro, uma lista seus itens separados por vírgulas (`none` a esvazia). Uma chave ou token é pedido de forma oculta, ou lido do que você envia por pipe. Um texto longo vem de `--file` ou do seu editor. |
| `hydor settings run <option>` | Pressiona um botão da página (**Enviar um teste**, **Verificar agora**…), depois de perguntar quando ele remove ou baixa algo. |
| `hydor settings open [section]` | O endereço de uma seção ou de uma opção no app. |

```bash
hydor settings list memory
hydor settings get general.resume-after-usage-limits
hydor settings set general.resume-after-usage-limits on
hydor settings set search.providers duckduckgo,naget
hydor settings run notifications.send-a-test
```

O que o app guarda em cada navegador (o tema, o idioma, o som de notificação) não pode ser alterado por aqui: essa opção avisa e informa o endereço da página. Uma opção que só a página pode alterar faz o mesmo. As duas configurações de dispositivo que pertencem a um terminal, **Enviar enquanto um agente trabalha** e **Sugestões do terminal**, são do próprio chat, e `hydor settings set` as altera.

### Find, guide, open e api

| Comando | O que faz |
| --- | --- |
| `hydor find rate limit` | Pesquisa tudo o que a caixa de busca pesquisa (**Ctrl+K**): páginas, configurações e suas opções, sessões, memória, habilidades… `--in settings` procura só nas configurações, `--urls` mostra o endereço de cada resultado abaixo dele, e `--open 2` abre o segundo no seu navegador. |
| `hydor guide` | Lista os tópicos do guia. `hydor guide projects` lê um no terminal, e `hydor guide projects "what a project is"` uma seção dele. `--sections` lista as seções de um tópico. |
| `hydor open` | Imprime o endereço do app. `hydor open published`, `hydor open settings memory`, `hydor open project thesis`, `hydor open guide projects` ou `hydor open 6f1e2a3b` (uma sessão) imprimem o da página correspondente. `--browser` também a abre no seu navegador. |
| `hydor api GET /api/projects` | Chama qualquer endpoint da API do app e imprime seu JSON (`hydor api POST /api/projects -d '{"name":"Thesis"}'`; o corpo pode vir de `@file` ou de `-`). Os endpoints estão no [tópico da API](/guide/api). |

`hydor open` é como você chega ao que só uma página faz: os editores de slides, planilhas, imagens e diagramas, uma assinatura, as cores de um tema, a entrada em um serviço.

### Dentro do chat

`/hydor <command>` executa qualquer comando acima sem sair da conversa: `/hydor sessions`, `/hydor memory search docker`, `/hydor settings get general.resume-after-usage-limits`. Ele está no menu `/` e na parte **Also** de `/help`.

- Depois de `/hydor `, o menu dele lista as áreas, depois seus verbos, depois o que cada um recebe (seus projetos, sessões, configurações, pastas… como o Tab completa em um shell) e suas opções quando você digita um `-`.
- O que o comando imprime aparece acima da linha de entrada, e um uso errado ou uma resposta que o Hydor recusa aparece em vermelho; o chat continua.
- O comando pergunta como faz em um shell, mas no chat:
  - Uma pergunta (uma remoção) abre um seletor cuja primeira linha é **Não**.
  - Uma chave ou um token é digitado na linha de entrada, mostrado como pontos e nunca guardado no seu histórico.
  - Um editor de que ele precise recebe o terminal, como faz o `!`.
- Não há entrada por pipe no chat, então informe um texto longo com `--file <path>` (ou omita-o para escrevê-lo no editor).
- Um comando que tem um comando de barra próprio (`models` tem `/model`, `tiers` tem `/tiers`, `usage` tem `/usage`) ou que serve para um shell (`run`, `serve`) avisa isso e diz qual usar.

## Cuidar deste Hydor

- `hydor status` informa se o Hydor está em execução, a versão e o endereço, onde ficam os dados, se ele é um serviço e quais sessões estão trabalhando ou precisam de você (com as mesmas marcas de `hydor sessions`).
- `hydor serve` executa o Hydor aqui, em primeiro plano, até você apertar Ctrl+C.
- `hydor service install` mantém o Hydor rodando como serviço em segundo plano, `hydor update` baixa o código mais recente, compila e reinicia, e `hydor set-password`, `hydor setup-token` e `hydor access-token` fazem o que o nome indica. No app para Mac, `hydor update`, `hydor service install` e `hydor serve` avisam que o próprio app faz isso.
- `hydor open` mostra o endereço do app; `--browser` o abre.
- `hydor machines phone` informa se o Tailscale está instalado e com login feito aqui, e o endereço em que o app é servido na sua tailnet, com um QR code para a câmera do seu celular.
  - `hydor machines phone serve` publica o app para os seus próprios dispositivos (`--port 8443` quando outra coisa estiver no endereço usual) e `hydor machines phone stop` o tira do ar, como faz [Configurações → App → Usar no celular](/settings?s=phone).

## Usar o Hydor de outro computador

Crie um token de acesso naquele computador (em [Configurações → App → Máquinas](/settings?s=machines&find=Access%20from%20other%20machines) → **Novo token**, ou com `hydor access-token "meu notebook"` lá) e depois indique o endereço dele:

```bash
hydor --server https://hydor.example.com --token acm_… sessions
```

ou defina `HYDOR_URL` e `HYDOR_TOKEN` uma única vez.

- As pastas são as daquele computador: uma sessão começa na pasta padrão dele, a menos que você passe `--cwd` com uma pasta de lá (um endereço neste mesmo computador, como `http://localhost:8790`, mantém a pasta em que você está).
- Os comandos com `!` só funcionam com o Hydor deste computador.
- Neste computador, o comando cria um token próprio na primeira vez, que [Configurações → App → Máquinas](/settings?s=machines&find=Access%20from%20other%20machines) lista como “This computer's command line”.

Para que este Hydor mostre as sessões e as páginas de outro computador, adicione-o como máquina:

- `hydor machines` lista as máquinas que este Hydor usa e se elas respondem.
- `hydor machines add Lab --url https://lab.example.com` adiciona uma. Use `--ssh <host>` em vez de `--url` para acessá-la por SSH; o token de acesso dela é digitado oculto, ou vem de `--file -`.
- `hydor machines remove lab` deixa de usá-la.

## Cores e pipes

As cores ficam ativadas no terminal (cores reais, quando ele as tem) e desativadas quando a saída vai para um arquivo ou outro programa, com `NO_COLOR` definido ou com `--no-color`; `FORCE_COLOR` as ativa.

- Quando o que você digita chega por pipe (`echo "…" | hydor`), funciona como `hydor run`.
- Quando só a saída vai por pipe, a conversa é impressa sem cores nem linhas que mudam, e cada linha que você digita é enviada.
- Listas como `hydor sessions` então imprimem as mesmas colunas, sem cores e sem cortar o que é longo, para que scripts possam lê-las.
- Em um terminal estreito, a lista omite colunas inteiras (primeiro a descrição, depois outras, como endereço ou idade) em vez de cortar nomes e títulos.

Onde os símbolos não aparecem (o console do Linux, um locale que não é UTF-8 e o console antigo do Windows), o comando desenha com caracteres simples: `+-|` para a caixa, `>` para o prompt, `*`, `+` e `x` para as marcas, e HYDOR para o logotipo.

Caminhos longos são encurtados no quadro de boas-vindas e a branch Git continua visível; o quadro também cabe ao usar símbolos ASCII simples.

- `HYDOR_ASCII=1` ativa isso em qualquer lugar e `HYDOR_ASCII=0` desativa.
- O que vai para um arquivo ou outro programa mantém os símbolos, a menos que `HYDOR_ASCII=1` esteja definido.

Os comandos de agentes e do terminal não herdam `DATA_DIR`, `HYDOR_APPS_DIR`, `HOST` nem `PORT` do servidor. Assim, os comandos do projeto não recebem a pasta de dados nem o endereço de escuta dele. Os locais dos seus perfis continuam disponíveis; `HYDOR_DATA_DIR` e `HYDOR_SERVER_PORT` ainda direcionam `hydor` ao backend da sua sessão.

## Pergunte a um agente

- "Por que meu comando do projeto não herda PORT ou DATA_DIR do servidor?"

- “Como converso com um agente pelo terminal?”
- “Ative o autocompletar com Tab do comando hydor no meu shell.”
- “Me dê um script que execute uma revisão das minhas alterações no stage com hydor run e faça o commit falhar quando encontrar um bug.”
- “O que significa o código de saída 3 do hydor run?”
- “O navegador do agente quer clicar em Enviar em um site: o que eu aperto no terminal?”
- “Meu hydor run parou com o navegador do agente esperando um login: como continuo?”
- “Configure o comando hydor no meu notebook para usar o Hydor deste computador.”
- “Qual comando hydor lista minhas tarefas agendadas e como desativo uma pelo terminal?”
- “Qual comando hydor salva a conversa de uma sessão como arquivo Markdown?”
- “Faça o terminal esperar um turno terminar antes de enviar minha mensagem.”
- “Desative as sugestões em cinza no terminal.”
