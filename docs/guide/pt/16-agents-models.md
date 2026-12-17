# Agentes, contas e modelos

O Hydor executa vários agentes de IA: Claude Code, Codex, Custom (o agente próprio do app, para qualquer modelo) e outros agentes que falam ACP, como Gemini CLI, OpenCode, Qwen Code, Goose, Grok Build ou Antigravity CLI (o agente do Google para o seu plano Google AI).

Este tópico explica:

- como os agentes se diferenciam;
- como os programas deles são instalados e se mantêm atualizados;
- como entrar com eles, inclusive com mais de uma conta;
- de onde vêm os modelos do Custom: OpenRouter, Ollama, modelos do Hugging Face executados neste computador ou qualquer endpoint compatível com OpenAI.

![Escolha do agente na página inicial: Claude Code, Codex ou Custom](images/agents-models.webp)

## Qual agente devo usar?

Um agente é o programa que faz o trabalho em uma sessão: ele lê sua mensagem, usa ferramentas (arquivos, comandos, a web) e responde. O modelo é a IA por trás dele. Todos os agentes daqui recebem a mesma ajuda do app (busca na web, o navegador, memória, habilidades, suas conexões), mas diferem em de onde vêm os modelos deles.

- **Claude Code** (Anthropic). Funciona com o seu plano do Claude ou cobra de uma conta da API da Anthropic. Os modelos dele são os da Anthropic (Opus, Sonnet, Haiku). Tem limites de uso próprios, que a [página Uso](/usage) mostra.
- **Codex** (OpenAI). Funciona com o seu plano do ChatGPT. Os modelos dele são os da OpenAI. Também tem limites de uso, exibidos na página Uso. O Codex já vem com o app.
- **Custom**, o agente próprio do app. Ele executa os modelos dos seus planos do Claude, do ChatGPT e do Grok (por meio das contas conectadas no Claude Code, no Codex e no Grok Build) e qualquer modelo que você adicionar em [Configurações → Agentes → Modelos](/settings?s=models):
  - modelos pelo OpenRouter;
  - modelos neste computador (com Ollama ou vLLM);
  - qualquer endpoint compatível com OpenAI.

  Use-o para modelos abertos, modelos mais baratos ou modelos que nunca saem do seu computador. Veja [Custom, o agente próprio do app](/guide/custom).
- **Agentes que falam ACP**: Gemini CLI, OpenCode, Qwen Code, Goose, Kimi CLI, Auggie, Grok Build (o agente de programação da xAI, com os modelos Grok), Antigravity CLI (o agente de programação do Google, com o seu plano Google AI) e outros, ou um comando seu.
  - ACP (Agent Client Protocol) é uma forma comum de um app conversar com um programa de agente.
  - Cada um entra uma vez e usa os próprios modelos. A maioria entra no próprio programa. O Grok Build e o Antigravity CLI entram em [Configurações → Agentes → Contas](/settings?s=accounts), onde aparecem listados desde o início: **Entrar** configura os dois.
  - Desde 18 de junho de 2026, o Gemini CLI não atende mais os planos Google AI Pro e Ultra (nem o Gemini Code Assist para indivíduos): para esses planos, o agente de terminal do Google é o Antigravity CLI (veja [Antigravity CLI](#antigravity-cli)). O Gemini CLI continua para uma chave da API Gemini ou uma licença do Gemini Code Assist Standard ou Enterprise.

O que cada um pode fazer no app:

| O quê | Quais agentes |
| --- | --- |
| Objetivos (o app mantém o agente trabalhando, rodada após rodada, até que as verificações combinadas se cumpram; veja [Objetivos](/guide/goals)) | Todos os agentes: Claude Code, Codex, Custom e os outros agentes ACP |
| Forks (uma cópia da sessão a partir de uma resposta anterior) | Claude Code, Codex e Custom. Não os outros agentes ACP |
| **Continuar em…** (passar a conversa para outro agente), direto do seletor de **Modelo** da sessão ou do menu dela (⋯) | De qualquer agente para qualquer outro: Claude Code, Codex, Custom, Antigravity CLI, Grok Build ou outro agente adicionado |
| Esforço (quanto o modelo pensa) | Claude Code, Codex, Grok Build e Antigravity CLI, e qualquer outro agente ACP cujos modelos o ofereçam |
| Mais de uma conta e troca de conta ao atingir um limite | Claude Code, Codex e Grok Build |
| Limites de uso do plano exibidos na página Uso | Esses três e o Antigravity CLI, cujos limites são lidos quando você olha |
| Níveis, **Automático** e um agente principal que lidera subagentes em níveis mais baratos (veja [Níveis: um modelo para cada tipo de trabalho](#tiers-a-model-for-each-kind-of-job)) | Claude Code, Codex, Custom, Grok Build e Antigravity CLI. Uma sessão de outro agente ACP mantém o próprio modelo |
| Redefinição de limites e crédito da API ao atingir um limite | Somente Claude Code e Codex |

Mais dois pontos:

- Um `/goal` digitado em um chat do Claude Code ou do Codex é o objetivo próprio, mais simples, desse programa.
- O Antigravity CLI tem apenas uma conta de entrada e só funciona em sessões que você começa e como subagente: veja [Antigravity CLI](#antigravity-cli).

## Escolher o agente e o modelo de uma nova sessão

Na página inicial (`/`), escolha o programa em **Opções** e o modelo diretamente na caixa de mensagem.

1. Abra **Opções → Executa em**. A lista mostra:
   - **Claude Code** (“Anthropic · plano Claude ou chave de API”);
   - **Codex** (“OpenAI · plano ChatGPT ou chave de API”);
   - **Custom** (“Qualquer modelo: OpenRouter, Ollama, vLLM”);
   - cada agente que você adicionou em Configurações → Mais agentes (“Agente ACP · ” e o comando dele; o Grok Build diz “xAI · plano Grok ou chave de API” e o Antigravity CLI “Google · plano de IA (Gemini)”).

   Na parte de baixo, **Vincular uma assinatura** abre Configurações → Contas, **Modelos do Custom** abre Configurações → Modelos e **Adicionar ou gerenciar agentes** abre Configurações → Mais agentes.

![O menu Executa em na página inicial: Claude Code, Codex e Custom, onde executa, e Vincular uma assinatura, Modelos do Custom e Adicionar ou gerenciar agentes na parte de baixo](images/agents-models-runs-on.webp)

2. Clique em **Modelo** e escolha um.
   - **Automático**, no topo e escolhido de início, deixa que os níveis decidam: Melhor e, se o problema se mostrar difícil demais, Máximo (veja [Níveis: um modelo para cada tipo de trabalho](#tiers-a-model-for-each-kind-of-job)).
   - Abaixo dele, a lista mostra apenas os modelos do próprio agente. O padrão do agente aparece marcado com “padrão”.
   - Versões mais antigas de um modelo ficam atrás de uma linha como “2 modelos mais antigos”; clique nela para vê-las.
   - Quando há mais de oito modelos, uma caixa **Buscar modelos** aparece no topo: digite algumas letras e pressione Enter para escolher a primeira correspondência.
   - Quando o agente não iniciou como o app pediu para listar os modelos, o menu avisa, com as palavras do próprio agente sobre o motivo, e **Tentar de novo** pede outra vez.
3. Em **Opções** você encontra **Esforço** (para agentes e modelos que o têm: Padrão, Baixo, Médio, Alto e assim por diante; para o Grok Build, veja [Esforço no Grok Build](#effort-for-grok-build)) e **Permissões** (o que o agente pode fazer sem perguntar a você). Shift+Tab na caixa de mensagem também alterna as permissões.

A página inicial lembra o que você escolheu para cada lugar em que trabalha (cada projeto, cada pasta e **Nova pasta de tarefa**), em todos os dispositivos: o modelo, o esforço e as permissões de cada programa voltam ali como você os deixou (veja [O que a página inicial lembra](/guide/sessions#what-the-start-page-remembers)).

Um agente ACP que não seja o Custom mostra as escolhas de **Modelo** e **Permissões** só depois da primeira sessão: elas listam o que o agente ofereceu na última vez que foi executado. O Grok Build e o Antigravity CLI são as exceções: os modelos deles (com os esforços que cada um aceita) e os modos de permissão aparecem assim que são configurados, porque o app pede os modelos aos programas deles e conhece os modos.

Com **Opções** → **Confidencial** ativado, **Executa em** fica em **Custom** e **Modelo** lista apenas os modelos deste computador ou da sua rede privada, com o melhor deles escolhido primeiro: veja [Manter uma sessão confidencial](/guide/sessions#keep-a-session-confidential).

No celular, cada um desses menus abre como uma folha na parte de baixo da tela.

## Trocar de modelo no meio de uma sessão

Em uma sessão, o modelo, o esforço e as permissões ficam sob a caixa de mensagem. Eles formam um único chip que se lê como “Opus 5.5 · Alto · Planejar”: clique nele para ver **Modelo**, **Esforço** e **Permissões**.

Escolha outro modelo e a sessão continua com ele:

- O Claude Code troca na hora.
- O Codex usa o novo modelo a partir do próximo turno.
- O Custom o usa a partir do próximo passo, até no meio de um turno.
- Outro agente ACP troca se oferecer a escolha de modelos.

O **Esforço** da sessão funciona do mesmo jeito. Escolha um e o agente em execução o usa a partir do próximo turno. Se o modelo para o qual você trocou não aceita o esforço que você tinha, o seletor mostra o padrão desse modelo, e o modelo roda com ele.

O menu de modelos começa pelos modelos do agente da própria sessão, os de todas as contas conectadas dele juntos, já que um plano pode ter um modelo que outro não tem. O de uma sessão confidencial lista apenas os deste computador ou da sua rede privada.

Em qualquer outra sessão (exceto uma só de navegador), abas no topo do menu **Modelo** e a caixa **Buscar modelos** permitem escolher um modelo de outro programa também:

- As abas são **Claude Code**, **Codex**, **Custom**, **Antigravity CLI**, **Grok Build** ou qualquer outro agente adicionado, como no menu (⋯) da sessão → **Continuar em**.
- Claude Code e Codex só aparecem quando você está conectado a eles.
- Escolher um modelo de outro programa prepara uma passagem: sua próxima mensagem continua naquele programa, na mesma sessão, com a conversa ainda visível.

Uma sessão parada é retomada com o último modelo que usou, a menos que você escolha outro antes de enviar.

## Esforço no Grok Build

Os modelos do Grok aceitam um esforço de raciocínio, a mesma escolha que Claude Code e Codex oferecem:

- Grok 4.6 (e modelos mais novos que ofereçam o mesmo): **xhigh**, **alto**, **médio** ou **baixo**. **Alto** é o padrão.
- Grok 4.5: **alto**, **médio** ou **baixo**.

Na página inicial, escolha **Grok Build** em **Opções → Executa em** e depois **Opções** → **Esforço**: a lista mostra os esforços do modelo escolhido, com **Padrão**. Eles aparecem assim que o Grok Build é adicionado, mesmo antes da primeira sessão.

Uma sessão do Grok Build em execução muda o esforço no próprio seletor de **Esforço** (o chip sob a caixa de mensagem), e a execução de um [app](/guide/apps) também aceita um. Quando você troca uma sessão para um modelo que não aceita o esforço que você tinha (xhigh no Grok 4.5), o seletor mostra o padrão desse modelo, e é com ele que o modelo roda.

Isso não vale só para o Grok: qualquer outro agente que fale ACP e cujos modelos ofereçam esforços recebe a mesma escolha de **Esforço**.

## Níveis: um modelo para cada tipo de trabalho

Os agentes escolhem modelos por nível, e não pelo nome:

- **Rápido**: trabalhos pequenos e muito claros, cujo resultado pode ser verificado.
- **Padrão**: tarefas claras de tamanho médio.
- **Melhor**: o agente principal de uma sessão, que planeja, lidera os subagentes e verifica o trabalho deles.
- **Máximo**: os problemas mais difíceis.

A maior parte de um trabalho é feita de partes claras, que um modelo mais barato faz bem. Assim, uma sessão custa menos sem que o resultado piore: o modelo mais forte da sala continua planejando o trabalho e verificando.

Na página inicial, **Modelo** abre em **Automático**: a sessão começa no nível Melhor (o mesmo **Automático** inicia as sessões de uma [tarefa agendada](/guide/tasks#model-effort-permissions-and-other-options), e um [app](/guide/apps) pode pensar com um nível em vez de um modelo pelo nome).

- O agente principal entrega as partes claras a subagentes nos níveis Padrão e Rápido.
- Ele pode passar para o nível Máximo quando um problema se mostra mais difícil do que o Melhor consegue resolver (uma correção que falhou duas vezes, uma causa que ele não encontra, uma demonstração). Uma linha na conversa avisa isso, com o motivo.
- Um pedido não vai para o Máximo só pela forma como foi escrito: o Melhor resolve a maior parte do que parece difícil, por menos.

Se você escolher um modelo pelo nome, a sessão pensa com ele; os subagentes dela continuam recebendo níveis. Um agente seu pode pensar com um só nível (veja [Com o que um agente pensa: níveis](/guide/agents#what-an-agent-thinks-with-tiers)).

[Configurações → Agentes → Modelos → Níveis](/settings?s=models&find=Tiers) diz o que cada nível significa para cada programa:

- Uma linha para cada nível, com um seletor ao lado do título do grupo para escolher o programa: **Claude Code**, **Codex** ou **Custom**, e **Grok Build** e **Antigravity CLI** quando estiverem entre os seus agentes. Com mais de três, o seletor fica sozinho na primeira linha do grupo.
- Em cada linha, um modelo e, para todos os programas exceto o Custom, um esforço. O (i) de um nível explica mais sobre ele.
- Um Claude Code ou Codex em que você não entrou aparece esmaecido no seletor, com uma linha dizendo **Não configurado** e um botão **Configurar**.
  - A seção abre no primeiro programa que você pode usar.
  - Os níveis salvos para o programa em que você não entrou continuam como estão, para quando você entrar.
- Um nível que você não mexe acompanha o modelo mais novo desse tipo no programa.
- **Voltar aos padrões**, no menu **⋯** ao lado do título, restaura tudo, inclusive as escolhas do Custom.

![Configurações, Modelos, Níveis: uma linha para cada nível com seu modelo e esforço, um seletor para escolher o programa e os dois seletores de Níveis nas sessões](images/agents-models-tiers.webp)

No início, os níveis de cada programa são:

| Programa | Rápido | Padrão | Melhor | Máximo |
| --- | --- | --- | --- | --- |
| Claude Code | Haiku | Sonnet | Opus | O Fable mais novo |
| Codex | Luna | Terra | Sol | Astra |
| Grok Build | O Grok mais novo, esforço baixo | O Grok mais novo, esforço médio | O Grok mais novo, esforço alto | O Grok mais novo, esforço xhigh |
| Antigravity CLI | Gemini 4 Hydrogen, baixo | Gemini 4 Neon, médio | Gemini 4 Neon, alto | Gemini 4 Carbon, alto |

O que a tabela não mostra:

- **Codex**: em um plano sem algum deles, o mais próximo que ele oferece, com mais esforço no nível mais alto quando dois compartilham um modelo.
- **Grok Build**: os esforços vão até onde o modelo permite. Um modelo mini, quando o plano tem um, é o Rápido. Um chamado Fast nunca é escolhido, pois é o mesmo modelo pelo dobro do preço.
- **Antigravity CLI**: em um plano sem algum deles, o mais próximo que ele oferece, com mais esforço no nível mais alto quando dois compartilham um modelo e, com só o Hydrogen, os quatro níveis com mais esforço cada um.
- **Custom**: seus níveis se preenchem sozinhos, como a próxima parte explica.

### Os níveis do Custom

Um nível do Custom que você não mexe usa o modelo mais novo do seu tipo entre os modelos que o Custom tem. Ele procura nesta ordem e para no primeiro que tiver algum:

1. Seu plano Claude: Haiku para Rápido, Sonnet para Padrão, Opus para Melhor e o Fable mais novo para Máximo.
2. Seu plano ChatGPT: Luna, Terra, Sol e Astra.
3. Os modelos do seu plano Grok: o Grok mais novo e um mini para o Rápido, quando houver.
4. Os modelos que você adicionou e que não estão neste computador (OpenRouter, um endpoint) cujos nomes indiquem uma dessas famílias.

```mermaid
flowchart TD
  A[Um nível do Custom que você não mexeu] --> B{Entrou no plano Claude?}
  B -- Sim --> B1[Haiku, Sonnet, Opus e o Fable mais novo]
  B -- Não --> C{Entrou no plano ChatGPT?}
  C -- Sim --> C1[Luna, Terra, Sol e Astra]
  C -- Não --> D{Plano Grok vinculado?}
  D -- Sim --> D1[O Grok mais novo e um mini para o Rápido]
  D -- Não --> E{Um modelo adicionado na nuvem cujo nome indica uma família?}
  E -- Sim --> E1[O mais novo desse tipo]
  E -- Não --> F[O nível fica vazio até você escolher]
```

- Um modelo neste computador nunca é escolhido por você, porque o nome dele não diz o quanto ele é forte.
- Um modelo pequeno (Haiku, Luna) nunca vira o Melhor.
- Com apenas modelos pequenos ou locais, os níveis ficam vazios até você escolher, e uma sessão Custom então mantém o modelo que escolheu.
- Quando o Melhor tem um modelo, a página inicial oferece **Automático** para o Custom, e as sessões dele lideram subagentes (subagentes do Hydor, como em toda sessão).
- Na aba **Custom** você pode indicar qualquer um dos modelos dele para um nível (veja [De onde vêm os modelos do Custom](#where-customs-models-come-from)).

### Níveis nas sessões

Dois seletores no grupo **Níveis nas sessões**, abaixo dos níveis, dizem como as sessões os usam:

- **Liderar com subagentes** (ativado no início): o agente principal de uma sessão é instruído a planejar, entregar as partes claras a subagentes em níveis mais baratos e verificar o trabalho deles, e um subagente pedido sem nível recebe o Padrão. Desativado, os agentes trabalham sozinhos, a menos que escolham outra coisa, e a página inicial e o formulário de tarefa não têm Automático.
- **Máximo para problemas difíceis** (ativado no início): um agente principal em Automático pode passar para o Máximo quando um problema se mostra difícil demais para o Melhor. Desativado, as sessões em Automático ficam no Melhor.

## Os programas de agentes se instalam e se atualizam sozinhos

Claude Code, Codex, Gemini CLI, Grok Build e os outros são programas deste computador. Você não precisa instalá-los à mão. O Antigravity CLI vem do instalador do próprio Google, que é executado quando você entra nele (veja [Antigravity CLI](#antigravity-cli)). Ele se atualiza sozinho.

Abra [Configurações → Agentes → Contas](/settings?s=accounts&find=Agent%20programs) e veja o grupo **Programas de agentes**. Ele lista Claude Code, Codex, Gemini CLI, OpenCode, Qwen Code, Auggie, Grok Build e os agentes que precisam de um adaptador ACP, cada um com a versão que as sessões executam e de onde ela vem:

- **instalação própria**: você mesmo instalou (no Grok Build, também pode ser com o instalador da própria xAI, que o coloca em `~/.grok/bin`).
- **instalado pelo app**: o app o instalou na própria pasta.
- **vem com o app**: o Codex acompanha o app.
- **Não está aqui: instala sozinho no primeiro uso**: está faltando. Clique em **Instalar** para obtê-lo agora.

![Configurações, Contas, Programas de agentes: cada programa com sua versão e de onde ela vem, e abaixo deles Atualizar automaticamente com Verificar agora](images/agents-models-programs.webp)

Uma linha também diz "… is out" quando há uma versão mais nova. A linha do Codex acrescenta "yours in the terminal: …" quando você também tem um Codex próprio: as sessões executam o do app, e um terminal executa o seu.

Um programa que está faltando também se instala sozinho na primeira vez que for necessário:

- Claude Code, quando você entra nele ou começa uma sessão do Claude Code.
- Um agente ACP, quando você o adiciona em Configurações → Agentes → Mais agentes ou começa uma sessão com ele.
- Grok Build, quando você pressiona **Entrar** nele.

O app os instala com o npm na própria pasta, então você não precisa de direitos de administrador.

Goose, Kimi CLI e alguns outros agentes não estão nesta lista: instale-os você mesmo (Configurações → Agentes → Mais agentes mostra onde obtê-los). O Antigravity CLI também não está: **Entrar** em Contas o instala. Um agente que precisa de um adaptador ACP se instala em duas partes, o adaptador e o próprio agente; a lista mostra uma linha para os dois.

## Manter os programas de agentes atualizados

Com [**Atualizar automaticamente**](/settings?s=accounts&find=Update%20automatically) ativado, a última linha de **Programas de agentes** (vem ativado, a menos que você desative), o app leva cada programa de agente à versão mais nova uma vez por dia. A primeira execução acontece cerca de dez minutos depois que o app inicia.

Como cada programa se atualiza:

- As cópias que o app instalou se atualizam com o npm, na própria pasta. O Codex passa para uma cópia mais nova do que a que veio com o app.
- Suas instalações próprias se atualizam com o atualizador delas:
  - `claude update` para o Claude Code;
  - `codex update` para o Codex (o que o seu terminal executa);
  - `opencode upgrade` para o OpenCode;
  - `grok update` para o Grok Build.
- Gemini CLI, Qwen Code, Auggie, Grok Build ou um agente com adaptador ACP que você instalou com `npm install -g` se atualizam com o npm, quando o seu usuário pode escrever nessa pasta. O que foi instalado de outra forma fica para você atualizar do jeito que instalou.
- O Claude Code segue a própria linha de versões: a estável quando as configurações dele dizem `"autoUpdatesChannel": "stable"`, senão a mais recente.
- Se você desativou as atualizações do próprio Claude Code com `DISABLE_AUTOUPDATER=1` (a imagem Docker faz isso), o app também não atualiza seu Claude Code sozinho. **Atualizar agora** continua atualizando.

O app só mantém uma versão nova depois que ela funciona do jeito que as sessões a usam:

- O Claude Code deve responder quando uma sessão começa e listar seus modelos.
- O Hydor verifica a versão do executável do Codex que realmente vai executar e confirma que ele inicia o servidor do app e lista seus modelos.
- Os outros devem iniciar e dizer a versão.

Nada disso exige entrar em uma conta nem usa nada do seu plano. Cada um tem um minuto para responder, e só conta o tempo em que o computador está ativo, então um Mac que entra em repouso no meio da verificação não gasta o minuto.

Um programa que demora a responder na primeira vez (o Mac examina um programa novo antes de executá-lo pela primeira vez) é iniciado de novo com mais dois minutos, e só falha se também não responder então.

Uma versão que falha é desfeita:

- Uma cópia que o app instalou, ou uma sua que ele atualizou com o npm, volta à versão anterior.
- Para o seu próprio Claude Code, as sessões continuam executando a versão anterior, que o instalador do Claude Code mantém ao lado da nova. O comando `claude` em um terminal continua na nova. A linha diz "… did not work here".
- Uma versão que falhou não é tentada de novo sozinha, mas a próxima é, e **Atualizar agora** a tenta de novo.

Abaixo dessa linha, o app diz quando olhou pela última vez, como "Up to date · checked 2h ago", com **Verificar agora** para olhar de novo. Quando há versões mais novas, ele avisa, com **Atualizar agora** para instalá-las todas de uma vez (não há um botão por programa); enquanto trabalha, mostra qual programa está atualizando. As linhas abaixo dizem o que a última atualização mudou, como "Claude Code 2.1.308 → 2.1.316", ou por que uma versão não pôde ser instalada.

As sessões em andamento continuam com a versão com que começaram; as novas sessões usam a nova. Com **Atualizar automaticamente** desativado, o app ainda olha uma vez por dia e mostra o que há de novo, mas não instala nada até você clicar em **Atualizar agora**.

## Entrar no Claude Code, no Codex e no Grok Build

O Claude Code e o Codex precisam de um login para funcionar, assim como o Grok Build e o Antigravity CLI: eles já aparecem listados aqui desde o início, então não é preciso adicioná-los antes em Mais agentes (veja [Adicionar o Gemini CLI, o OpenCode e outros agentes ACP](#add-gemini-cli-opencode-and-other-acp-agents)).

Abra [Configurações → Agentes → Contas](/settings?s=accounts). No celular, as Configurações são uma lista de seções: toque em **Contas** em Agentes; o título no alto leva você de volta.

![Configurações, Contas: Claude Code, Codex, Grok Build e Antigravity CLI, cada um com suas contas conectadas, o plano e um botão Entrar ou Trocar de conta](images/agents-models-accounts.webp)

O grupo **Contas** lista o Claude Code, o Codex, o Grok Build e o Antigravity CLI nessa ordem, cada um com todas as suas contas: a própria (aquela em que o programa em um terminal está conectado) e as que você adicionou.

- O (i) do grupo diz que cada linha é o login de um agente, usado por suas sessões; que entrar em um deles o adiciona aos agentes com que você pode começar uma sessão; e que você pode adicionar outra assinatura, uma de trabalho e uma pessoal, por exemplo: cada sessão começa em uma que ainda tenha uso disponível, ou na que você escolher.
- As contas são todas iguais; as que estão conectadas aparecem primeiro.
- Cada uma mostra o e-mail, o plano e o método de login, ou, em vermelho, “Não conectado” ou o que deu errado.
- Um Grok Build ou Antigravity CLI que ainda não foi vinculado mostra “xAI · plano Grok ou chave de API” ou “Google · plano de IA (Gemini)”, com um botão **Entrar**.
- A conta própria de um programa que está desconectada enquanto outra conta dele está conectada mostra discretamente “Não conectado, e não é necessário: as sessões usam suas outras contas”.

Para entrar:

1. Clique em **Entrar** ao lado do agente.
2. Escolha como:
   - Claude Code: **Assinatura do Claude** (seu plano do Claude) ou **Console (cobrança por API)** (uma conta de API da Anthropic).
   - Codex: **Código do dispositivo** ou **Redirecionamento do navegador**.
   - Grok Build: não há o que escolher, ele sempre entra com um código.
3. Clique em **Obter link de login**.
4. Siga os passos que a janela mostra:
   - Claude Code: abra o link (**Abrir página de login**), aprove o acesso no navegador, cole o código que a página mostra em **Cole o código da página** e clique em **Concluir login**.
   - Codex, Código do dispositivo: abra o link em qualquer dispositivo, entre no ChatGPT e digite o código de uso único mostrado na janela. A janela percebe sozinha quando você termina.
   - Codex, Redirecionamento do navegador: depois que você entra, o navegador tenta abrir uma página “localhost” e falha. Copie o endereço dessa página, cole em **Cole o endereço localhost do seu navegador** e clique em **Concluir login**.
   - Grok Build: você recebe um link e um código de uso único. Abra o link em qualquer dispositivo, entre com sua conta do Grok e confirme o código (**2. Confirme este código**). Não é preciso colar nada de volta: a janela percebe sozinha quando você termina.
     - Quando o Grok Build não está neste computador, a janela diz primeiro “Instalando o Grok Build antes: isso leva um ou dois minutos.”

Quando dá certo, você vê “Claude Code está conectado” (ou Codex, ou Grok Build). Se falhar, a janela diz o motivo; clique em **Tentar de novo**. Se você já entrou no Grok Build ou no Antigravity CLI por um terminal, **Entrar** apenas os vincula (“Já conectado”). Um login concluído adiciona o agente aos que você pode usar para começar uma sessão.

O Antigravity CLI, o agente do Google para o seu plano de IA do Google, tem uma linha **Antigravity CLI** própria no mesmo grupo. O login funciona do mesmo jeito, com um código para colar de volta, e instala primeiro o programa do Google quando ele não está aqui: veja [Antigravity CLI](#antigravity-cli).

Depois de entrar, o botão passa a dizer **Trocar de conta**: ele inicia o mesmo login para outra conta (no Grok Build, um novo código). **Sair** fica no menu **⋯** da linha: ele desconecta o programa neste computador, para todos os terminais e editores que o usam, depois que você confirma.

Se você começar uma sessão do Grok Build enquanto ele está desconectado, a página da nova sessão diz “O Grok Build não está conectado. Entre e a sessão começa.” e abre o login; assim que você o conclui, a sessão começa.

Quando o Grok Build é desconectado no meio de uma sessão, um aviso acima da caixa de mensagem pede que você entre, e a sessão continua assim que você o fizer (veja [Quando uma conta está desconectada](#when-an-account-is-signed-out)). Uma chave de API da xAI em `XAI_API_KEY`, no ambiente dos agentes, funciona no Grok Build no lugar de uma assinatura.

O tour de boas-vindas (em **Ajuda** na barra de ícones) pergunta quais agentes e modelos você quer usar (Claude, ChatGPT, Grok e Google AI (Gemini), entre outros) e também guia você por esses logins, em uma só etapa.

## Adicionar uma segunda conta (trabalho e pessoal)

Você pode entrar com mais de uma conta do Claude Code, do Codex ou do Grok Build, por exemplo um plano de trabalho e um plano pessoal. O Hydor começa cada sessão na conta com mais uso disponível, ou na que você escolher.

1. Abra [Configurações → Agentes → Contas](/settings?s=accounts&find=Accounts).
2. Clique em **Adicionar uma conta**, ao lado do título do grupo **Contas**.
3. Escolha **Claude Code**, **Codex** ou **Grok Build** (o Antigravity CLI nunca é oferecido: ele tem apenas um login, veja [Antigravity CLI](#antigravity-cli)), digite um nome (até 40 caracteres, como “Trabalho” ou “Pessoal”) e clique em **Adicionar e entrar**.
4. A janela de login abre para a nova conta. Entre como descrito acima.

O que uma conta adicionada compartilha e o que mantém separado:

- Cada conta adicionada entra por conta própria e mantém seu próprio histórico de sessões.
- Suas configurações, instruções, habilidades e plugins são compartilhados com a conta própria do programa, então as mudanças valem para as duas.
- No Claude Code, uma pasta em que você confiou com a conta própria também é confiável com uma conta adicionada, então as regras de permissão da própria pasta valem nas sessões dela.
- As sessões dela também recebem os servidores MCP que você adicionou ao Claude Code, para todo o seu trabalho e para a pasta. Um servidor em que você entra pelo navegador ainda exige esse login para cada conta.
- Duas contas do mesmo agente não podem ter o mesmo nome.
- Uma conta adicionada do Grok Build tem uma pasta própria com o login e o histórico de sessões do próprio Grok. Ela compartilha as configurações do próprio Grok Build: a configuração, as regras (`AGENTS.md`), as habilidades, os plugins e os logins de MCP.

Cada conta adicionada tem sua própria linha, com **Entrar** ou **Trocar de conta**; o menu **⋯** dela tem **Sair**, **Renomear** e **Remover**:

- **Renomear** pede um novo nome.
- **Sair** desconecta a conta. Uma sessão que roda nela passa para outra conta com a sua próxima mensagem (com **Trocar de conta no limite** ativado), ou não consegue funcionar até que a conta entre de novo.
- **Remover** tira a conta do app. As sessões dela saem da lista, mas o histórico fica no disco, a menos que você marque também **Excluir também o login e o histórico das sessões dela**. Não é possível remover uma conta enquanto há sessões rodando nela: pare-as primeiro.

A [página Uso](/usage) mostra um cartão para cada conta adicionada do Claude Code, do Codex ou do Grok Build, com os limites dela.

## Escolher a conta em que uma sessão roda

Quando o agente que você escolheu tem duas ou mais contas para escolher, as **Opções** da página inicial mostram uma linha **Conta** (a conta própria de um programa que está desconectada fica de fora depois que você adiciona outra). Clique nela:

![A linha Conta na página inicial: Automático, depois cada conta com quanto do uso dela foi gasto, e Gerenciar contas](images/agents-models-account-pick.webp)

- **Automático** (“A que tiver mais uso disponível”) é a primeira linha e o padrão. O Hydor começa cada sessão em uma conta conectada com uso disponível para o modelo, a menos usada primeiro.
  - As sessões em andamento contam um pouco, para que as sessões que você começa juntas sejam distribuídas entre suas contas.
  - Contas com plano vêm primeiro, depois os planos gratuitos e, por fim, as contas sem limites de plano (cobradas por uso).
  - Uma conta desconectada nunca é usada, nem uma cujo plano recusou o modelo.
  - Quando todas as contas estão no limite, a sessão começa na que reinicia primeiro (uma sessão do Claude Code pode continuar com crédito de API, veja abaixo).
- Cada conta tem uma linha sob o nome: quanto do uso dela foi gasto (“49% usado”), “No limite · reinicia em 2 dias”, “Sem limites de plano” ou “Não conectado” (essa você não pode escolher).
  - A conta própria de um programa é nomeada pelo e-mail dela, ou “Conta própria do Claude Code” enquanto o e-mail não é conhecido.
  - As outras têm os nomes que você deu.
- **Gerenciar contas** abre Configurações → Agentes → Contas.

Escolha uma conta e as novas sessões desse agente começam nela, enquanto ela puder recebê-las; a página inicial lembra a escolha, igual em todos os lugares. Quando ela está desconectada ou esgotada, outra assume (com **Trocar de conta no limite** ativado, abaixo). Com essa configuração desativada não há **Automático**: a sessão começa na conta que você escolheu, senão na primeira que estiver conectada, e fica nela.

Os subagentes do Hydor também usam o Automático, assim como o trabalho que começa sozinho, como as tarefas agendadas. Quando você escolheu uma conta para uma sessão, os subagentes do Hydor que ela inicia por conta própria no mesmo programa rodam nessa conta.

Quando o agente dela tem duas ou mais contas, uma sessão mostra o nome da conta, com um ícone de pessoa, no alto da sessão. Se essa conta atingir um limite de uso, o aviso de limite acima da caixa de mensagem é sobre essa conta. Na página inicial, o aviso aparece no Automático só quando todas as contas conectadas estão no limite, e é sobre a que volta primeiro; contas desconectadas não contam.

Para mover uma sessão para outra conta por conta própria, clique no chip **Conta** da própria sessão e escolha uma (ele lista as contas, sem o Automático). Isso vale para sessões do Claude Code, do Codex e do Grok Build, e tem efeito a partir da sua próxima mensagem. O histórico do Grok de uma sessão do Grok Build vai junto; se o Grok não conseguir reabri-la na outra conta, ela começa do zero lá, com uma nota.

## Dar variáveis de ambiente a uma conta (um proxy)

Um programa de agente começa com o ambiente do seu shell de login, que o Hydor lê uma vez com `bash -lic`. Algumas configurações precisam de mais: o Codex atrás de um proxy local precisa de `https_proxy`, `http_proxy` e `all_proxy` definidas, como você faria com `export` em um terminal antes de executar `codex`. Dê essas variáveis à conta:

1. Abra [Configurações → Agentes → Contas](/settings?s=accounts&find=Accounts).
2. Na linha da conta, clique em **Variáveis de ambiente**. Toda conta tem uma: o login do próprio programa e cada conta adicionada. A caixa está lá assim que a página abre, enquanto as linhas ainda mostram um indicador de carregamento da verificação do login, então você pode definir um proxy antes de essa verificação terminar (atrás de um proxy, ela pode levar até um minuto).
3. Digite um `NAME=value` por linha, como `https_proxy=http://localhost:7890`. Linhas em branco e linhas que começam com `#` são ignoradas, e `export ` na frente de uma linha ou aspas em volta de um valor não causam problema.
4. Clique em **Salvar**. Uma linha que não seja `NAME=value`, ou um nome que o Hydor recusa, mostra a mensagem embaixo da caixa.

O que você precisa saber:

- **Elas valem para as sessões iniciadas depois que você salva.** Uma sessão em andamento mantém o ambiente com que começou. O programa ocioso da conta (o que lê os modelos e o uso dela) é iniciado de novo com elas, e o login da linha é verificado de novo na hora (enquanto isso, a linha mostra um indicador de carregamento).
- **Um erro de rede abre a caixa para você.** Quando a verificação do login de uma linha falha como falharia sem um proxy (tempo esgotado, conexão recusada, um nome que não é resolvido), a linha diz “Não foi possível acessar a rede. Atrás de um proxy? Configure-o abaixo, em Variáveis de ambiente.” e a caixa dela fica aberta. A mensagem do Claude Code “Não foi possível ler o status de login do Claude Code” não diz por que falhou, então ali a linha só pergunta “Atrás de um proxy?”.
- **Antes do primeiro login**, a mesma caixa está na janela de login (**Entrar** ou **Adicionar uma conta**): uma seção recolhida **Atrás de um proxy?** que salva as mesmas variáveis para aquela conta, antes de você pedir o link de login.
- **Elas vêm depois do ambiente do seu shell de login**, então uma variável daqui prevalece sobre a mesma variável de lá. As variáveis de pasta da própria conta (`CLAUDE_CONFIG_DIR`, `CODEX_HOME`, `GROK_HOME`) nunca são alteradas.
- **Limites.** No máximo 50 variáveis por conta, nomes com letras, dígitos e `_` (sem começar por dígito), valores de até 4.096 caracteres sem quebra de linha. Nomes que o próprio Hydor define são recusados: `PATH`, `HOME`, `USER`, `SHELL`, `CODEX_HOME`, `CLAUDE_CONFIG_DIR`, `GROK_HOME`, `ANTHROPIC_API_KEY` (o Hydor a usa para crédito de API) e qualquer nome que comece com `HYDOR_`.
- **Um proxy deixa este computador de fora.** Quando `http_proxy`, `https_proxy` ou `all_proxy` (em minúsculas ou maiúsculas) acaba definida para uma conta, o Hydor adiciona `localhost`, `127.0.0.1` e `::1` a `no_proxy` e `NO_PROXY` (depois do que você escreveu, sem repetir), para que o agente continue alcançando as ferramentas do próprio Hydor.
- **As requisições do próprio Hydor para a conta também usam o proxy**: as requisições do Custom aos modelos do seu plano do ChatGPT, a verificação de uma chave de API da Anthropic, a leitura das redefinições de limite do Claude Code. Elas passam por um proxy `http://` ou `https://` (com usuário e senha, se o endereço os tiver) e ignoram os hosts que `no_proxy` cita. Um proxy `socks5://` funciona para o próprio programa do agente, que recebe a variável como você a escreveu, mas não para essas requisições, que então seguem direto.
- **Um proxy para tudo o que o próprio Hydor solicita** (listas de modelos, OpenRouter, busca na web, leitura de páginas…) vai em `~/.config/hydor.env` (`%USERPROFILE%\.config\hydor.env` no Windows), o arquivo que o serviço e os apps de desktop leem: `https_proxy=http://localhost:7890`, `http_proxy=…` e, para hosts que devem ir direto, `no_proxy=…`, um por linha. Depois reinicie o Hydor (feche e abra de novo o app de desktop). Iniciar o Hydor a partir de um shell que as exporte também funciona. `localhost`, `127.0.0.1` e `::1` sempre vão direto, o proxy de uma conta ou de um endpoint vem primeiro para as requisições dele, e um proxy `socks5://` não é usado para essas requisições. Os programas dos agentes não recebem essas variáveis: eles usam as da conta, descritas acima.
- **Seu shell de login é lido com bash.** O que você define com `export` em `.zshrc` ou na configuração do fish não é visto, então coloque aqui, ou em `~/.bashrc` ou `~/.profile`.
- **Os valores aparecem na caixa** para qualquer pessoa que consiga abrir as Configurações, então a senha de um proxy também aparece.

## Usar todas as suas contas: trocar de conta no limite

Com duas ou mais contas para o mesmo agente, o app usa todas elas: as novas sessões começam em uma que ainda tenha uso disponível e, quando uma conta chega ao fim, seu trabalho continua em outra.

Abra [Configurações → Agentes → Contas](/settings?s=accounts&find=Switch%20accounts%20at%20a%20limit) e encontre **Trocar de conta no limite**, no grupo **No limite de uso** em **Contas**.

![O grupo No limite de uso em Configurações, Contas: as opções Trocar de conta no limite e Usar crédito de API no limite](images/agents-models-limit.webp)

- Ela aparece assim que você adiciona qualquer conta, inclusive a do Grok Build.
- O (i) dela explica que as novas sessões começam na conta com mais uso disponível e que, quando a conta de uma sessão fica sem uso ou é desconectada, a sessão passa para outra conta daquele agente com uso disponível e continua.
- Ela já vem ativada e funciona mesmo sem nenhum navegador aberto.
- Desative-a ali se preferir escolher a conta você mesmo: assim não há **Automático**, e nenhuma sessão troca de conta sozinha.

Isto é o que acontece quando a conta de uma sessão atinge um limite:

```mermaid
flowchart TD
  A[Um turno para porque a conta da sessão atingiu o limite de uso] --> B{Trocar de conta no limite está ativado?}
  B -- Não --> Z[A sessão fica na conta dela]
  B -- Sim --> C{Outra conta conectada desse agente tem uso disponível para o modelo?}
  C -- Sim --> D[A sessão passa para a menos usada, com todo o histórico, e continua]
  C -- Não --> E{Claude Code, com Usar crédito de API no limite ativado?}
  E -- Sim --> F[A sessão continua cobrada em uma chave de API]
  E -- Não --> G{Retomar após limites de uso está ativado?}
  G -- Sim --> H[Ela continua na conta que renova primeiro]
  G -- Não --> I[Ela espera até você retomá-la]
```

### O que acontece quando uma conta fica sem uso

- Quando um turno para porque a conta da sessão atingiu o limite de uso, o app escolhe outra conta conectada do mesmo agente que ainda tenha uso (a menos usada) e passa a sessão para lá com todo o histórico.
  - Ele envia "… reached its usage limit, so this session now runs on …. Continue where you left off."
  - Uma nota curta na parte de baixo da tela informa para qual conta a sessão passou.
- Contam todas as contas de um programa, as próprias e as que você adicionou. Contas do Claude Code substituem contas do Claude Code, as do Codex as do Codex, as do Grok Build as do Grok Build. O Antigravity CLI não tem outras contas para onde passar, então isso nunca se aplica a ele (veja [Antigravity CLI](#antigravity-cli)).
- Um objetivo conduzido pelo app é do app, então ele continua na nova conta. Um objetivo digitado como `/goal` no Codex passa junto com a sessão e continua.
- As sessões abertas no VS Code ou em um terminal ficam na conta delas.
- As renovações de limite (créditos de renovação do Codex, concessões de renovação do Claude) e o crédito de API continuam valendo apenas para o Claude Code e o Codex.

Subagentes:

- Os subagentes que uma sessão do Claude Code executa em segundo plano também continuam. Os que ainda estão trabalhando quando o limite chega param no próximo passo, com o trabalho mantido, e o app espera por eles (no máximo dois minutos) antes de passar a sessão. A mensagem então os cita, e o agente continua cada um de onde parou.
- Se só os subagentes atingirem um limite (um limite só do modelo deles), a sessão passa quando o turno dela termina e nenhum deles está mais trabalhando.
- Os subagentes do Hydor (as sessões que um agente inicia para fazer parte do trabalho) são sessões próprias, então cada um passa sozinho quando um limite interrompe o turno. O agente que o iniciou fica sabendo que ele continua, não que falhou, e recebe a resposta quando ele termina.

### O que conta como limite

- O que conta é o uso restante do modelo em que a sessão roda. Um limite só de um modelo, como um limite semanal do Fable, segura apenas as sessões nesse modelo: uma sessão no Sonnet ou no Opus ainda passa para uma conta que esgotou só a cota do Fable.
- Uma conta cujo plano não inclui o modelo da sessão é ignorada para ela (o Claude Code diz que o modelo "requires usage credits", como acontece com o Fable em um plano Pro). A sessão passa para uma conta cujo plano inclui o modelo, ou espera a primeira delas renovar, e a nota diz "…'s plan does not include …".
- Uma conta do Grok Build está no limite quando o uso do plano no período (uma semana, em geral) acabou e ela não tem mais créditos pré-pagos nem pagamento conforme o uso.
  - A sessão então passa para outra conta Grok conectada com uso disponível (a menos usada) e continua com "… reached its usage limit, so this session now runs on …".
  - Um limite de taxa curto (uma rajada de requisições) não move nada: passa sozinho.
  - O aviso de limite acima da caixa de mensagem também aparece nas sessões do Grok.

### Um problema de cobrança da assinatura

Se o Claude Code interrompe sua solicitação por causa de um problema de cobrança da assinatura (ele não consegue usar a assinatura da conta, em geral porque um pagamento está atrasado), o turno é marcado como falho e essa conta é ignorada a partir daí, também após reiniciar: nenhuma sessão passa para ela nem começa nela.

- Ela volta a ser usada quando o uso dela mostrar de novo os limites do plano (depois que você pagar ou renovar), quando um turno nela der certo, ou quando você entrar de novo nela ou a escolher para uma sessão. Caso contrário, é tentada de novo depois de um dia, no máximo.
- Com **Trocar de conta no limite** ativado, o Hydor continua sua última solicitação em outra assinatura do Claude conectada cujo uso mostre folga para o modelo.
- Quando nenhuma tem folga, a sessão continua sozinha na primeira conta que voltar, com **Retomar após limites de uso** ativado, e o aviso dela diz quando. O agente que iniciou um subagente do Hydor fica sabendo que ele continua, não que falhou.
- Se o Hydor não consegue trocar, o erro de cobrança continua visível na sessão.

### Quando todas as contas estão no limite

Nada se move (a menos que **Usar crédito de API no limite** esteja ativado, abaixo, para o Claude Code). Com **Retomar após limites de uso** ativado, a sessão continua quando a primeira conta renova, nessa conta. O aviso de limite na página inicial então cita essa conta e quando ela renova ("Work resets first, in 3 h 36 min"). Isso vale também para as sessões do Grok Build. Mais em [Uso, limites e custos](/guide/usage#continue-sessions-automatically-after-a-limit).

### Quando várias sessões esperam

- Logo depois que o limite de uma conta renova, o app lê o uso dela de novo antes de decidir para onde vai uma sessão que espera, para que a sessão passe para lá de uma vez, em vez de ser enviada à conta cujo limite ela ainda está atingindo.
- As sessões que passam sozinhas vão uma de cada vez: quando uma conta volta a ter uso e várias sessões esperam, cada uma passa só depois que o custo da anterior aparece no uso dessa conta.
- Quando as sessões que passaram para lá já usaram cerca de metade da folga que a conta tinha quando a primeira chegou, ela não recebe mais nenhuma enquanto elas trabalham, para que tenham espaço para continuar.
  - As outras esperam a próxima conta que voltar, e o aviso delas diz por quê ("Work 3 still has usage left, kept for the 4 sessions that moved there.").
- Uma mensagem que você envia a uma sessão que espera, ou uma nova sessão que você começa, nunca é segurada por isso.

### Quando uma sessão não pode passar, e novas mensagens

- Se uma sessão não pode ser movida, uma nota curta na parte de baixo da tela diz por quê, e a sessão fica na conta dela: com **Retomar após limites de uso** ativado, ela continua quando essa conta renova.
- Uma cópia do histórico da sessão que uma troca anterior deixou na outra conta não impede a troca: o histórico substitui essa cópia, e tudo o que for diferente na cópia vai para a **Lixeira** na página Arquivos.
- Uma nova sessão em uma conta que você escolheu e que está no limite ou desconectada começa em uma com uso disponível (quando nenhuma tem, na que renova primeiro, e o aviso dela diz quando continua ali).
- Uma mensagem que você envia a uma sessão cuja conta está no limite ou desconectada passa a sessão primeiro, para que a mensagem não seja recusada; o mesmo vale para um fork.
  - Com a sua mensagem, o agente fica sabendo que agora roda em uma conta com uso disponível, então não espera a renovação da conta antiga.
  - Ele também fica sabendo quais dos subagentes dele podem continuar.

### Perguntas rápidas

As perguntas rápidas do próprio app ao Claude Code ou ao Codex (o modelo auxiliar em **Automático**, as etapas rápidas de modelo de um app, mensagens de commit, descrições de pull request, sugestões de comando) consultam primeiro as suas contas conectadas com uso disponível e passam para a próxima quando uma não consegue responder. Quando nem o Claude Code nem o Codex conseguem responder, um dos seus modelos Custom entra em ação (veja [Quando uma conta é desconectada](#when-an-account-is-signed-out)).

## Quando uma conta está desconectada

Uma conta do Claude Code, do Codex ou do Grok Build pode ser desconectada: o login dela terminou ou foi revogado, e o programa diz "Not logged in · Please run /login" ou "401 Unauthorized". O Hydor lê isso do próprio programa (do status e do uso dele), então sabe antes de uma mensagem ser recusada.

- Uma conta desconectada é ignorada até você entrar nela de novo, aqui ou em um terminal (o app percebe em alguns minutos enquanto está aberto).
- Um login revogado ainda pode parecer ativo para o programa: quando ele é recusado, a conta é ignorada por 15 minutos e depois testada de novo.
- O app contorna o problema sempre que possível e pede para você entrar de novo só quando nada mais pode fazer o trabalho.
- Para um Claude Code ou Codex em que você nunca entrou aqui, ele pede para você entrar, sem o "de novo", e o Hydor não começa as sessões nem os subagentes do Hydor dele: em vez disso, explica o motivo.

### Sessões do Grok Build e do Antigravity CLI

Quando uma delas é recusada por causa do login no meio de uma vez, a sessão para, e um aviso acima da caixa de mensagem diz "<conta> está desconectada" com um botão **Entrar**; depois que você entra, ela continua sozinha.

- Uma sessão do Antigravity CLI só faz isso se você mesmo concluiu o login, na janela do aviso ou em Configurações. Quando o Hydor apenas percebe um login, o aviso some e a sessão diz "O Antigravity CLI voltou a funcionar. Envie uma mensagem para continuar.", pois o Hydor não envia ao Antigravity CLI nenhuma mensagem que você não tenha enviado.
- O Antigravity CLI não tem outra conta para a qual mudar, e a linha dele em Contas aparece como desconectada. Uma sessão do Grok Build também pode mudar para outra conta conectada com a sua próxima mensagem, com **Trocar de conta no limite** ativado.
- Se você começar uma sessão enquanto a conta dela está desconectada, a página da nova sessão diz "O Antigravity CLI não está conectado. Entre, e a sessão começa." (ou Grok Build) e abre o mesmo login; quando você o conclui, a sessão começa. Se, em vez disso, você fechar o login, sua mensagem fica esperando na caixa da página inicial.

### O que acontece com suas sessões e com o trabalho em segundo plano

- **Suas sessões.** Quando a conta de uma sessão é desconectada e [Trocar de conta no limite](/settings?s=accounts&find=Switch%20accounts%20at%20a%20limit) está ativado (ele vem ativado desde o início), a sessão passa, com todo o histórico, para outra conta conectada do mesmo agente que ainda tenha uso disponível.
  - Uma mensagem que você envia, ou um fork, a move antes, para que não seja recusada. Depois de uma vez do Claude Code ou do Codex que foi recusada, a sessão muda de conta e continua lá.
  - Uma breve nota na parte de baixo da tela diz "<sessão>: <conta> está desconectada, então ela continua em <outra conta>", e o agente recebe a mensagem "… está desconectada, então esta sessão agora roda em …. Continue de onde parou."
- **Quando uma sessão não pode mudar de conta.** Com **Trocar de conta no limite** desativado, ou quando nenhuma outra conta desse agente tem uso disponível, a sessão para.
  - Um aviso acima da caixa de mensagem diz "<conta> está desconectada" e "Esta sessão continua quando você entrar de novo.", com um botão **Entrar**.
  - Quando você entra de novo, aqui ou em um terminal, a sessão continua sozinha, e o agente recebe a mensagem "Login refeito. Continue de onde parou."
- **Trabalho em segundo plano.** Os pequenos trabalhos do [modelo auxiliar](/settings?s=models&find=Helper%20model) em **Automático** (títulos de sessões, notas de memória, resumo do [seu perfil](/guide/memory#your-profile), etapas rápidas de modelo de um app, mensagens de commit, descrições de pull request…) ignoram uma conta desconectada.
  - As contas conectadas do Claude Code são consultadas primeiro, as que ainda têm uso antes das que estão no limite, e depois as do Codex, do mesmo jeito. Um programa em que você não entrou não é iniciado.
  - Quando nem o Claude Code nem o Codex podem responder (desconectados, no limite ou não instalados), um dos seus modelos **Custom** faz o trabalho.
  - É o modelo que o nível **Rápido** do Custom indica em [Configurações → Agentes → Modelos → Níveis](/settings?s=models&find=Tiers) (depois **Padrão** e, para os raros trabalhos maiores, **Melhor** e então **Máximo**), ou, se não houver, o modelo mais barato que você adicionou (um modelo neste computador conta como gratuito).
  - Os modelos de um plano do Grok vinculado também contam, pois respondem pelo Grok Build, outro programa além desses dois; assim, com apenas um plano do Grok vinculado, esse trabalho roda nele.
  - No máximo dois são testados. O custo conta como o uso de qualquer modelo Custom.

### O aviso para entrar

Somente quando nada pôde fazer o trabalho e uma conta estava desconectada, um cartão aparece em todas as páginas, no canto inferior direito (acima da caixa de mensagem no celular).

- O título dele é "Entre no Claude Code de novo" (ou Codex, Grok Build ou Antigravity CLI; "Entre no Claude Code" quando você nunca entrou nele aqui).
- Abaixo dele está "<conta> está desconectada." (o nome ou e-mail da conta, ou "a conta do próprio Claude Code"), e o motivo do pedido: "O trabalho em segundo plano precisa dela (resumo do seu perfil), e nenhuma outra conta nem modelo Custom pôde fazê-lo." ou, para uma sessão que ele parou, "… continua quando você entrar."
- **Entrar** abre a mesma janela de login de [Configurações → Agentes → Contas](/settings?s=accounts).
- **Agora não** oculta o cartão por uma hora; uma sessão que para por causa disso mostra o cartão de novo, e o aviso nessa sessão permanece. Enquanto uma sessão que ele parou está na tela, o aviso acima da caixa de mensagem pede no lugar dele, e o cartão sai do caminho.
- No máximo dois cartões aparecem ao mesmo tempo; depois, "+N mais" leva você a Configurações → Agentes → Contas.
- Um cartão some quando a conta é conectada de novo, pelo cartão, pelas Configurações ou em um terminal (o app percebe em alguns minutos enquanto está aberto).
  - Um login do Antigravity CLI feito em um terminal não é percebido assim: use **Entrar** no cartão.
  - Ele também some quando o trabalho em segundo plano volta a ser feito de outro jeito (outra conta ou um modelo Custom responde).
- Quando o Claude Code e o Codex estão ambos desconectados, só o Claude Code, que responde primeiro, é perguntado.

O seu perfil também mostra isso: quando o resumo dele falhou porque uma conta está desconectada, o motivo abaixo dele diz isso (“Sua conta “Work” do Claude Code está desconectada, e nenhuma outra conta nem modelo Custom pôde fazer isso: entre de novo (Configurações → Agentes → Contas).”, ou “O Claude Code está desconectado, e nenhuma outra conta nem modelo Custom pôde fazer isso: …” para a conta do próprio programa enquanto o e-mail dela não é conhecido) e o cartão aparece.

### Quando o Google pede para verificar a conta

O Google pode pedir isso antes de o Antigravity CLI voltar a funcionar. As sessões dele ainda abrem, mas uma mensagem recebe de volta apenas "Verification Required". O Hydor então lê uma vez o uso do seu plano com o Antigravity CLI, que é de onde vem a página do Google, e pergunta a você na sessão.

- Um aviso acima da caixa de mensagem diz "O Google pede que você verifique esta conta antes de o Antigravity CLI voltar a funcionar." e "Esta sessão continua quando você tiver feito isso.", com **Verificar sua conta**, que abre a página do Google, e **Verificar de novo**.
- Em outras páginas, um cartão diz o mesmo, com **Agora não** também.

- Depois de verificar a conta, pressione **Verificar de novo** no aviso: quando o Antigravity CLI voltar a funcionar, o aviso some e a sessão continua na hora, e o agente recebe a mensagem "Conta verificada. Continue de onde parou."
- Uma verificação em outro lugar (abrir a [página de Uso](/usage), o botão **Atualizar** dela ou o **Verificar de novo** do cartão dela) apenas limpa o aviso, e a sessão diz "O Antigravity CLI voltou a funcionar. Envie uma mensagem para continuar."
- Enquanto o Google ainda pede, uma nota diz "O Google ainda pede que você verifique esta conta".
- Entrar de novo, com outra conta por exemplo, também limpa o aviso, e a sessão continua.

## Usar crédito de API quando todas as contas estão no limite

Se você tem uma chave de API da Anthropic (em [console.anthropic.com](https://console.anthropic.com) → API keys), suas sessões do Claude Code podem continuar com ela quando todas as contas do Claude Code estão no limite de uso, em vez de parar. Isso custa dinheiro: a sessão é cobrada pela Anthropic pelos preços da API enquanto roda assim, sem ser coberta pela sua assinatura.

1. Abra [Configurações → Agentes → Contas](/settings?s=accounts&find=Use%20API%20credit%20at%20a%20limit). Na linha de uma conta do Claude Code em **Contas** (a conta do próprio programa ou uma que você adicionou), clique em **⋯** e depois em **Adicionar chave de API…**.
2. Cole a chave em **Chave de API da Anthropic** e clique em **Salvar chave**. O app a verifica com a Anthropic e a guarda criptografada neste computador. A linha passa a mostrar uma etiqueta **Crédito da API**. **Alterar chave de API…** a substitui e **Remover chave de API** a exclui.
3. Ative **Usar crédito de API no limite**, no grupo **No limite de uso**. Ele aparece quando o Claude Code está conectado ou você adicionou uma conta do Claude Code.
   - O (i) dele diz que, quando todas as contas do Claude Code estão no limite de uso, as sessões continuam cobradas na chave de API da Anthropic de uma conta, em vez de parar.
   - Ele também diz que a configuração fica desativada até você ativá-la.

O que acontece então:

- Quando a conta de uma sessão do Claude Code atinge o limite de uso, o app primeiro tenta o que **Trocar de conta no limite** faz: outra conta com uso disponível. Só quando nenhuma tem uso disponível, e a configuração está ativada, a sessão continua cobrada na chave de API.
- A sessão permanece na própria conta, então o histórico dela não muda de lugar. Se essa conta não tem chave, usa-se a chave de outra conta do Claude Code.
- A sessão mostra uma etiqueta **Crédito da API** ao lado da conta dela, no alto. Passe o mouse sobre ela para ver o motivo.
- Quando um plano volta a ter uso, a sessão volta a ele depois que o próximo turno terminar: para a própria conta ou para outra com uso disponível. Você não precisa fazer nada.
- Se o app não consegue ler o uso de uma conta, ele nunca move o seu trabalho para a cobrança da API.
- O Codex não é afetado: ele não tem crédito de API.

## Adicionar Gemini CLI, OpenCode e outros agentes ACP

Abra [Configurações → Agentes → Mais agentes](/settings?s=agents&find=Agents%20that%20speak%20ACP).

![Configurações, Mais agentes: Seus agentes (Custom e os que você adicionou) e os Agentes que falam ACP que você pode adicionar](images/agents-models-more-agents.webp)

- **Seus agentes** (aparecem ao lado do Claude Code e do Codex quando você começa uma sessão) lista primeiro o Custom e depois os agentes que você adicionou. Cada um mostra um visto quando o programa está instalado aqui, ou uma cruz e “não instalado”.
- **Agentes que falam ACP** (instale um, entre uma vez no CLI dele e depois adicione aqui) lista os conhecidos que você ainda não adicionou: Gemini CLI, OpenCode, Qwen Code, Goose, Kimi CLI, Auggie, Grok Build, Antigravity CLI e outros.
  - Os instalados vêm primeiro.
  - Uma linha que diz “Não instalado” explica como obtê-lo.
  - A lista mostra os primeiros que não estão instalados; **Mostrar tudo** mostra o restante.

Para adicionar um:

1. Clique em **Adicionar** no fim da linha dele. O botão fica em destaque quando o programa já está instalado.
2. Se o app sabe como instalá-lo (Gemini CLI, OpenCode, Qwen Code, Auggie, Grok Build e os agentes que precisam de um adaptador ACP), ele o instala agora, em segundo plano. Goose, Kimi CLI e os outros você mesmo instala, com o comando ou o endereço que aparece na linha. O Antigravity CLI é instalado quando você entra nele.
3. Entre uma vez no programa do próprio agente: abra o [Terminal](/terminal), execute o comando dele (por exemplo `gemini`) e siga o login. Se você pular essa etapa, uma sessão avisa: “O Gemini CLI não está conectado. Execute gemini uma vez em um terminal e entre por lá, depois tente de novo.”
   - Grok Build e Antigravity CLI são as exceções: eles entram em [Configurações → Agentes → Contas](/settings?s=accounts).
   - Depois de **Adicionar** qualquer um dos dois, o aviso na parte de baixo da tela tem um botão **Entrar** que leva até lá.

O Gemini CLI serve para uma chave de API do Gemini ou uma licença Gemini Code Assist Standard ou Enterprise; a predefinição dele aqui o inicia com `--acp`. Desde 18 de junho de 2026 ele não atende mais o Google AI Pro e o Ultra (nem o Gemini Code Assist para indivíduos): use o Antigravity CLI para esses planos.

O agente agora aparece na lista **Opções → Executa em** da página inicial.

Para alterar um agente adicionado, clique em **Editar**. Para tirá-lo, abra o menu **⋯** dele, escolha **Remover** e confirme: as sessões dele continuam na lista, mas para continuá-las é preciso configurar o agente de novo. O Custom é nativo: a linha dele diz “Nativo: modelos do OpenRouter, Ollama e vLLM, em Configurações → Modelos” e tem um botão **Modelos** no lugar de Editar e Remover.

### Grok Build

O **Grok Build** é o agente de programação da xAI (o programa `grok`). Clique em **Entrar** na linha **Grok Build** em [Configurações → Agentes → Contas](/settings?s=accounts), e pronto (**Adicionar** na linha dele aqui também funciona).

- O app o instala pelo npm (`@xai-official/grok`) na primeira vez que ele é necessário, ou usa um que já esteja aqui, inclusive um do instalador da própria xAI em `~/.grok/bin`.
- Depois ele aparece em **Programas de agentes** e é mantido atualizado junto com os outros.
- O Hydor o executa por ACP, com as ferramentas do próprio app, os cartões de aprovação e os modelos do Grok.

**Permissões.** Uma sessão tem **Perguntar**, **Aceitar edições** e **Ignorar** em **Opções**, como a do Claude Code (veja [O que cada modo de permissão significa](/guide/sessions#what-each-permissions-mode-means)).

Ele entra de um jeito diferente dos outros agentes ACP: não no Terminal, mas em [Configurações → Agentes → Contas](/settings?s=accounts), onde a linha **Grok Build** já existe desde o início (veja [Entrar no Claude Code, no Codex e no Grok Build](#sign-claude-code-codex-and-grok-build-in)). Você também pode adicionar mais contas do Grok lá.

### Antigravity CLI

O **Antigravity CLI** é o agente de programação do Google para o terminal (o programa `agy`), e o que funciona com o seu plano Google AI. Desde 18 de junho de 2026 o Gemini CLI não atende mais o Google AI Pro e o Ultra (nem o Gemini Code Assist para indivíduos). O Gemini CLI continua valendo para uma chave de API do Gemini ou uma licença Gemini Code Assist Standard ou Enterprise.

**Instalação.**

O Google pede que outros apps não incluam nem alterem o programa, e que ele seja instalado com o instalador do próprio Google. Por isso o app vem sem ele, e quando o `agy` não está neste computador, **Obter link de login** na linha **Antigravity CLI** em [Configurações → Agentes → Contas](/settings?s=accounts) primeiro executa o instalador do Google, do jeito que ele é, em segundo plano: “Instalando primeiro o Antigravity CLI, com o instalador do Google: isso leva um ou dois minutos.”

- Não há nada para abrir nem digitar. Ele coloca o `agy` em `~/.local/bin` (no Windows, em `%LOCALAPPDATA%\agy\bin`), e fechar a caixa de diálogo deixa que ele termine.
- Quando não consegue, a caixa de diálogo diz o motivo e mostra o comando para você executar; **Página do Google**, na caixa de diálogo, explica mais. A linha dele em [Configurações → Agentes → Mais agentes](/settings?s=agents&find=Agents%20that%20speak%20ACP) também mostra o comando.

No macOS e no Linux, o comando é:

```
curl -fsSL https://antigravity.google/cli/install.sh | bash
```

No Windows, no PowerShell:

```
irm https://antigravity.google/cli/install.ps1 | iex
```

Ele se atualiza sozinho, por isso não está entre os **Programas de agentes** que o app mantém atualizados.

**Entrar.**

[Configurações → Agentes → Contas](/settings?s=accounts) mostra uma linha **Antigravity CLI** desde o início, com um login próprio (quando você já entrou no `agy` em um terminal, **Entrar** apenas o vincula, e um login concluído o adiciona aos agentes com os quais você pode começar uma sessão):

1. Clique em **Entrar** e depois em **Obter link de login**. Se o Antigravity CLI ainda não estiver instalado, isso leva primeiro um ou dois minutos.
2. Clique em **1. Abra este link**: é a página de login do Google. Entre com sua conta do Google, uma conta pessoal com Google AI Pro, Ultra, Plus ou o plano gratuito do Antigravity. A página então mostra um código.
3. Cole o código em **2. Cole o código da página** (ou o endereço inteiro da página em que você chegar) e clique em **Concluir login**.

A linha então mostra o e-mail e o plano (Google AI Pro, por exemplo) depois que uma sessão for aberta.

- **Sair**, no menu **⋯** da linha, desconecta o Antigravity CLI neste computador, para todos os programas que o usam.
- No app de terminal, `hydor accounts sign-in antigravity` faz o mesmo login.
- Se você começar uma sessão enquanto ele está desconectado, a página da nova sessão oferece o login e inicia a sessão assim que você o concluir; se ele for desconectado no meio de uma sessão, ela pede que você entre ali mesmo.
- O Google também pode pedir que você verifique a conta antes que o programa volte a funcionar (veja [Quando uma conta é desconectada](#when-an-account-is-signed-out)).

**Modelos e esforço.**

Na página inicial e em uma sessão, **Modelo** lista os modelos do próprio Antigravity CLI (modelos Gemini 4, modelos Claude e outros que o seu plano oferece) e **Esforço** (em **Opções** na página inicial) os níveis de raciocínio do que você escolheu, como low, medium, high e xhigh.

- Os Orchestrators do Google (um modelo que planeja, combinado com o Hydrogen, que faz o trabalho) ficam fora do menu: os [níveis](#tiers-a-model-for-each-kind-of-job) fazem isso com subagentes que você pode ver, abrir e parar. Uma sessão que já roda em um deles o mantém.
- **Permissões** tem **Perguntar**, **Aceitar edições**, **Automático**, **Planejar** e **Ignorar**, como o do Claude Code: em **Ignorar** ele nunca pergunta (veja [O que cada modo de permissão significa](/guide/sessions#what-each-permissions-mode-means)).
- Os cartões de aprovação dele funcionam como nos outros agentes ACP, e as ferramentas do próprio app (busca, páginas, subagentes) executam sem pedir, como no Claude Code e no Codex.
- O Antigravity CLI mostra ao modelo apenas parte de uma longa lista de ferramentas, então o Hydor entrega a ele as principais diretamente (subagentes, busca na web, o navegador e o uso do computador, entre elas) e mais uma, `call_tool`, que alcança todas as outras.

**Automático e subagentes.**

**Modelo** abre em **Automático**, como no Claude Code e no Codex: uma sessão que você começa pensa com o Melhor (Gemini 4 Neon em high para começar), entrega partes bem definidas a subagentes do Hydor em Padrão (Gemini 4 Neon em medium) e Rápido (Gemini 4 Hydrogen em low), e pode subir sozinha para Máximo (Gemini 4 Carbon em high).

Os subagentes dele também rodam no Antigravity CLI, com o seu plano e no modo de permissão da própria sessão: eles perguntam antes de executar comandos quando a sessão pergunta, e nunca em **Ignorar**. As respostas deles voltam para ele sozinhas. Quando o limite do plano o interrompeu, elas esperam na fila acima da caixa de mensagem até você clicar em **Retomar**.

**O que os termos do Google significam aqui.**

Desde 30 de novembro de 2026, os [termos do Google](https://antigravity.google/terms) (ponto 6) permitem executar o Antigravity CLI sem modificações dentro da interface de outro app (por ACP, como o Hydor faz), como subagente de outro agente e em modo headless. Eles não permitem o login dele em outros softwares, o programa como um modelo bruto por trás de outro agente, nem compartilhar ou juntar um plano entre pessoas: o Google pode então suspender o acesso ao Antigravity (você pode recorrer, e a conta do Google não é afetada).

Depois de configurado, o app diz abaixo da linha dele: “O Google permite o Antigravity CLI em sessões de outros apps e como subagente. O Hydor o limita às sessões que você começa e aos subagentes delas, com um único login: sem agendamentos, nada mais que comece sozinho.” No Hydor, isso significa:

- **Só um login.** O Google não oferece suporte à troca entre contas, então você não pode adicionar mais contas do Antigravity CLI: **Adicionar uma conta** não o oferece, e **Trocar de conta no limite** nunca se aplica a ele.
- **Sessões que você começa e os subagentes delas.**
  - A página inicial, o app de terminal, um app de chat (Telegram e similares) e a voz em modo mãos livres podem começar uma, e ele pode ser outro modelo de uma partida da [arena](/guide/research#compare-models-in-the-arena) que você começa.
  - Uma sessão do Antigravity CLI lidera subagentes próprios; uma sessão em outro programa entrega uma parte a ele só quando você pede pelo nome (“peça ao Antigravity CLI para revisar isto”).
  - Um agendamento, uma execução de [app](/guide/apps) ou qualquer outra coisa que comece sozinha é recusada: “O Antigravity CLI roda em sessões que você começa e como subagente delas, não em trabalhos que começam sozinhos (agendamentos, apps): o Hydor limita o seu plano Google AI ao que os termos do Google citam. Escolha outro agente para isto.”
- **Nenhuma mensagem do próprio app, exceto para o trabalho dos subagentes.** O que o agente de uma sessão pediu ali é enviado sozinho: o briefing e as mensagens que os subagentes recebem, as respostas que eles devolvem e o aviso de que as execuções que ele começou em Experimentos terminaram, para que ele continue com o que esperava.
  - Os termos do Google citam como permitidos tanto os apps por ACP quanto os subagentes; antes de serem reescritos, a equipe do Google havia classificado essas respostas como fora dos limites em um plano pessoal ([a resposta deles no GitHub](https://github.com/google-antigravity/antigravity-cli/issues/1993), 30 de novembro de 2026).
  - Se você preferir não tê-las, desative **Liderar com subagentes** em [Configurações → Modelos → Níveis](/settings?s=models&find=Lead%20with%20subagents): as sessões dele então trabalham sozinhas, a menos que você peça subagentes.
  - O que mais o app enviaria (a resposta de um app, um lembrete) aparece na sessão como uma nota seguida do texto.
  - A nota diz: “Não enviado: o Hydor não inicia turnos próprios no seu plano Google AI, então o Antigravity CLI recebe apenas as mensagens que você envia, as respostas dos subagentes e o fim das execuções dele em Experimentos. Para repassar, envie você mesmo:”
  - O que você faz por conta própria (responder a um cartão, salvar uma chave, sua voz) continua chegando a ele.
- **Continuar depois de um limite.** O único turno que ele toma sozinho: uma sessão que você começou, interrompida pelo limite do plano, continua após a renovação, como a de todos os agentes quando **Retomar após limites de uso** está ativado (um subagente dele também), ou no horário que você definir em **Retomar na renovação**. Veja [Uso, limites e custos](/guide/usage#what-happens-when-you-hit-a-limit).
- **Não emprestado a outros modelos.** Os modelos dele não são oferecidos no Custom nem ao modelo auxiliar, porque os termos não permitem que o programa dele sirva como modelo bruto por trás de outro agente.

Para trabalho sem supervisão, como agendamentos e apps, o caminho é uma chave de API do Gemini com o Gemini CLI.

O uso dele aparece como um cartão na [página Uso](/usage), com o e-mail, o plano e um medidor para cada limite, lido quando você olha: veja [Ler os limites de um plano](/guide/usage#read-a-plans-limits).

### Adicionar um agente seu

Qualquer programa que fale ACP pode rodar aqui.

1. Clique em **Adicionar o seu**, ao lado do título de **Seus agentes**.
2. Preencha:
   - **Nome**: como ele aparece nas listas, por exemplo “Gemini CLI”.
   - **Comando**: o programa a iniciar, por exemplo `gemini`, ou um caminho completo.
   - **Argumentos**: o que o inicia em modo ACP, por exemplo `--acp`.
   - **Ambiente (opcional, NOME=valor por linha)**: configurações de que o programa precisa, como uma variável de chave de API.
3. Clique em **Salvar**.

O comando deve iniciar o agente em modo ACP, conversando pela entrada e saída padrão.

### Agentes que você configura no próprio programa

Alguns agentes da lista são programas que você mesmo configura, e algumas coisas diferem dos que o app instala para você:

- A linha deles em **Mais agentes** mostra o comando ou o endereço para instalá-los. O app não executa um script da web por você (só o instalador do Google, quando você entra no Antigravity CLI): instale você mesmo, no [Terminal](/terminal) ou do jeito que a linha indicar.
- Entre uma vez no programa do próprio agente, também no Terminal (por exemplo, execute o comando dele e siga o login, ou escolha o modelo dele por lá). A partir daí o app o inicia. Ele guarda as próprias sessões e a própria memória na pasta dele, e os cartões de aprovação são os que ele oferece.
- Um deles se conecta a um gateway próprio: configure-o primeiro, com o comando de configuração do próprio agente, e mantenha o gateway em execução.
- Quando um agente não fala ACP por conta própria, ele precisa de um adaptador ACP. O app instala o adaptador junto com o agente, ambos com npm na própria pasta, sem executar os scripts de instalação deles. Um agente que você mesmo instalou é usado quando está no PATH.
- Um agente que não aceita servidores MCP funciona apenas com as próprias ferramentas: as ferramentas do app (páginas, busca…) não chegam a ele, e a sessão avisa isso quando começa. Ele ainda recebe as diretrizes do app, as notas de memória e as habilidades junto com a primeira mensagem.

### O que os agentes ACP podem e não podem fazer aqui

O app abre uma sessão na pasta que você escolher, mostra as mensagens e os passos do agente e pergunta a você sempre que o agente pede permissão. Algumas coisas funcionam de forma diferente do Claude Code e do Codex:

- As mensagens que você envia enquanto ele trabalha, e **Enviar agora** em uma mensagem da fila, entram no turno em andamento. Custom, Antigravity CLI, Grok Build e Hermes conduzem o turno no próprio lugar sem cancelá-lo, e os agentes que só aceitam um prompt por vez interrompem o passo atual e continuam logo em seguida com a sua mensagem.
- Um agente que não consegue reabrir sessões anteriores recomeça do zero quando você continua uma antiga, sem a conversa anterior. A sessão avisa isso. O mesmo acontece quando um agente conseguia reabrir uma sessão antes mas não consegue mais: ele continua do zero, com uma nota, em vez de falhar.
- As imagens que você anexa só chegam a ele se ele aceitar imagens.
- Forks e transferências não estão disponíveis (o Custom tem forks). Objetivos estão: o laço do próprio app os conduz para todos os agentes.
- O Antigravity CLI roda apenas em sessões que você começa e como subagente, com um único login (veja [Antigravity CLI](#antigravity-cli)).
- As ferramentas do app (páginas, busca, memória…) chegam a um agente como um servidor MCP: por endereço quando o agente aceita isso, ou então por meio de um pequeno programa que o app inicia para ele.
  - Um agente que as nomeia como o app as conhece (o Grok Build e o Antigravity CLI fazem isso) as usa sem pedir.
  - Um agente que não aceita nenhuma delas funciona apenas com as próprias ferramentas, mas ainda recebe as diretrizes, as notas de memória e as habilidades.

## Verifique se seus agentes funcionam como o Hydor espera

Os programas de agentes são atualizados com frequência, e uma atualização pode tirar algo em que o Hydor se apoia (perguntar antes de gravar um arquivo, ler uma imagem, retomar uma sessão) ou acrescentar algo que o Hydor ainda não usa. [Configurações → Agentes → Verificar agentes](/settings?s=agentchecks) testa todos os programas de agentes instalados aqui com as mesmas verificações curtas e marca cada ponto em que um deles difere do que o Hydor espera dele.

![Configurações, Verificar agentes: quanto uma execução custa antes de começar, os programas a testar, o botão Executar as verificações e a verificação semanal](images/agents-models-checks.webp)

Cada programa passa por essas verificações em uma cópia de rascunho própria do Hydor, onde não há nenhuma das suas sessões, projetos ou memória, no modelo mais barato dele e no menor esforço. O Custom roda no modelo que você escolheu para o nível Rápido quando esse modelo vem do seu plano do Claude ou do Codex. Os modelos dele que precisam de uma chave não são testados, porque as verificações nunca copiam suas chaves; a linha informa isso.

As verificações:

- **Inicia e responde**: inicia uma sessão e responde a uma mensagem curta.
- **Ferramenta do Hydor**: usa uma das ferramentas do próprio Hydor e informa o que ela devolveu.
- **Pede aprovação**: pergunta antes de gravar um arquivo e o grava quando você permite.
  - A sessão é colocada primeiro no modo que pergunta, e a verificação espera até a sessão confirmar; se esse modo não puder ser definido, a verificação não é testada e não conta como falha.
  - A mensagem diz para pedir aprovação quando for preciso; um programa cujo modelo não pergunta nem grava (desistiu) também não é testado, e isso não é uma diferença em relação ao que o Hydor espera.
- **Respeita uma recusa**: deixa o arquivo sem gravar quando você diz não e segue em frente. Roda no mesmo modo.
- **Lê uma imagem**: olha para uma imagem pequena e diz o nome da cor dela.
- **Para no meio do turno**: interrompe uma resposta longa quando pedido e aceita a mensagem seguinte.
- **Retoma após reiniciar**: depois que o Hydor e o programa reiniciam, ainda sabe o que lhe foi dito. A verificação primeiro espera até a sessão mostrar de novo a conversa anterior e lê apenas a resposta à sua própria mensagem.
- **Forks**: uma cópia da conversa sabe o que veio antes. Se a cópia não disser a palavra-código de início, ela é perguntada mais uma vez.
- **Informa o uso**: diz o que seus turnos usaram.
- **Troca o modelo** e **Troca o esforço**: passa para outro modelo, ou outro esforço, no meio de uma sessão e continua respondendo.

Cada uma é julgada pelo que aconteceu, nunca pelo que o programa diz de si mesmo: o arquivo existe ou não, a resposta diz a cor, a ferramenta aparece na conversa.

### Veja quanto uma execução custa e execute

1. Abra [Configurações → Agentes → Verificar agentes](/settings?s=agentchecks). **Quanto esta execução custa, antes de começar** mostra quantas chamadas ao modelo a execução faz, os tokens que ela lê e grava, quanto isso dá aproximadamente em preços de API e o máximo que ela pode demorar (uma execução leva alguns minutos).
   - Os tokens lidos incluem os que estão em cache: cada chamada lê de novo as instruções do próprio programa e as ferramentas do Hydor, por isso o número é grande.
   - Quando um programa já foi verificado antes, os valores são os que a última execução dele realmente usou.
   - Claude Code, Codex, Grok Build e Antigravity CLI usam seus planos, então, para eles, os dólares são o que os mesmos tokens custariam em preços de API.
2. Desmarque um programa para deixá-lo fora da execução; os valores acompanham.
3. Clique em **Executar as verificações**. A página diz em qual programa e em qual verificação ela está. **Parar** encerra a execução e todos os programas que ela iniciou.

Nada da execução permanece nas suas sessões nem nos históricos dos próprios programas:

- O Hydor deixa as sessões de uma verificação fora da sua lista enquanto ela roda e as remove quando ela termina ou é interrompida (a menos que você mantenha a pasta de rascunho com `--keep`).
- Primeiro ele espera até que todos os programas da execução tenham realmente terminado, já que um programa pode gravar o histórico mais uma vez enquanto avança, e a execução informa quantos arquivos e pastas removeu.
- O que uma execução encerrada à força deixou para trás é removido quando a próxima execução começa e pouco depois de o app iniciar.

### Leia o resultado

**Resultado** é uma tabela com uma linha para cada programa e uma coluna para cada verificação:

- ✓ funciona;
- ✗ não funciona;
- – o programa não consegue fazer isso (ou o Hydor não o oferece para esse programa);
- · não testado (uma verificação anterior de que ela depende não passou).

Uma célula com um círculo ao redor difere do que o código do Hydor diz que aquele programa faz. Clique em uma célula para ver o que aconteceu e o que o Hydor diz. As diferenças são listadas abaixo da tabela, cada uma de um destes três tipos:

- **Não funciona**: o Hydor espera isso, e não funcionou.
- **Ausente**: o Hydor espera isso, e o programa diz que não consegue.
- **Funciona além do que o Hydor oferece**: funciona, embora o Hydor não ofereça isso para esse programa (um fork do Gemini CLI, por exemplo).

Um programa que não está instalado, não está com a conta conectada ou não está configurado diz isso na sua linha. Depois da tabela, a página informa o que a execução usou. **Execuções anteriores** guarda as últimas doze, cada uma aberta como a sua tabela.

### Execute toda semana

Ative **Verificar toda semana** para executar as verificações automaticamente no **Dia e hora** que você escolher.

- Com **Somente depois que um programa for atualizado** ativado, uma semana em que nem o Hydor nem nenhum programa tenha uma versão nova é ignorada.
- Quando uma execução semanal encontra uma diferença que a execução anterior não tinha, ou uma que desapareceu, ou um programa que foi atualizado, ela coloca uma nota na sua [Caixa de entrada](/inbox) listando essas mudanças, e **Dispensar** guarda a nota.
- **Deixar de fora** ignora os programas que você não quer testar.
- A execução semanal usa seus planos, por isso fica desativada até você ativá-la.

## De onde vêm os modelos do Custom

O Custom roda os modelos dos seus planos do Claude, do ChatGPT e do Grok, modelos neste computador e modelos na nuvem, com as mesmas ferramentas, habilidades e servidores MCP dos outros agentes. Escolha o Custom na tela inicial e depois o modelo. Eles vêm de três lugares:

- **Suas assinaturas**: os modelos dos seus planos do Claude, do ChatGPT e do Grok, por meio das contas conectadas do Claude Code, do Codex e do Grok Build neste computador.
  - Não há nada para configurar além de entrar na conta. O menu **Modelo** do Custom passa então a oferecer:
    - Claude Opus, Fable, Sonnet e Haiku (sempre o mais novo de cada), quando o Claude Code está com a conta conectada;
    - os modelos que o seu plano do ChatGPT lista (por exemplo, GPT-6 Luna), quando o Codex está conectado com o ChatGPT;
    - os modelos que o Grok lista para ele, quando o Grok Build está conectado a um plano do Grok.
  - Um programa sem conta conectada perde seus modelos no menu até você entrar com uma. O Codex conectado com uma chave de API em vez do ChatGPT não empresta nenhum, e o Grok Build com uma chave de API da xAI também não.
  - Eles usam o uso do seu plano, não uma chave de API nem dinheiro por token, então uma sessão do Custom com um deles mostra $0 nesses passos (o Grok Build também faz uma pequena chamada para um título a cada passo, no seu plano).
  - Os modelos do Grok não recebem imagens: elas são descritas para eles. O Google não permite isso nos planos Google AI: use o Antigravity CLI em uma sessão.
  - O menu **Esforço** oferece a cada um os esforços que o programa dele lista; enquanto **Padrão** está selecionado, é usado o esforço do próprio programa.
  - As contas conectadas do programa que ainda têm uso disponível são consultadas primeiro, como em outros trabalhos avulsos: uma conta no limite de uso ou desconectada passa o passo para a sua próxima conta (com **Trocar de conta no limite** ativado). Os modelos do Claude Code e do Codex são os de todas as contas conectadas deles juntas.
  - Uma [sessão confidencial](/guide/sessions#keep-a-session-confidential) nunca os usa, porque eles rodam nos servidores da Anthropic, da OpenAI ou da xAI.
  - Veja [Custom](/guide/custom#what-custom-is-and-when-to-use-it) para saber como eles respondem.
- **Neste computador**: modelos instalados aqui (Ollama, vLLM) e endpoints na sua rede.
- **Na nuvem**: OpenRouter, endpoints em outros lugares e os modelos na nuvem do Ollama.

Você pode escolhê-los em qualquer lugar em que os modelos do Custom podem ser escolhidos: a tela inicial, o menu de modelo de uma sessão, os níveis do Custom, o modelo auxiliar e o modelo de um agente ou app.

[Configurações → Agentes → Modelos](/settings?s=models) reúne tudo de que os modelos do Custom precisam. A página tem sete partes, de cima para baixo:

- **Modelo auxiliar**: o modelo para os pequenos trabalhos do app.
- **Níveis**: um modelo para cada tipo de trabalho (veja [Níveis: um modelo para cada tipo de trabalho](#tiers-a-model-for-each-kind-of-job)).
- **Suas assinaturas**: uma linha para cada um entre Claude Code, Codex e Grok Build, com os modelos que ele empresta ao Custom. Uma linha pode dizer:
  - “Desconectado: entre novamente para usar estes modelos”, com um link para **Contas**;
  - “Não instalado neste computador”;
  - para um Grok Build ainda não vinculado, “Ainda não vinculado: entre para usar os modelos dele”, com um botão **Contas**.
- **Nesta máquina**: o que este computador tem e os modelos instalados aqui.
- **Adicionar um modelo do Hugging Face**: pesquisar, verificar e instalar modelos abertos.
- **OpenRouter**: centenas de modelos com uma só chave, em três grupos: a sua chave, os modelos que você adicionou e uma busca para adicionar mais.
- **Runtimes e endpoints**: Ollama, vLLM, outros servidores compatíveis com OpenAI e um token do Hugging Face.

No menu **Modelo** do Custom, os modelos ficam agrupados em **Suas assinaturas**, **Neste computador** e **Na nuvem**, e cada linha diz por onde ele passa: “Claude Code”, “Codex”, “Grok Build”, “OpenRouter”, “Ollama”, “vLLM” ou o nome de um endpoint. Passe o mouse sobre um modelo para ver onde ele roda e quanto ele lê de uma vez, por exemplo “OpenRouter · 128K context” ou “vLLM, on this machine · 32K context · starts when used”. As listas são atualizadas sozinhas a cada minuto.

## Escolha o modelo auxiliar

O modelo auxiliar faz pequenos trabalhos ao lado das suas sessões, fora de qualquer conversa:

- dar nome a cada nova sessão a partir do seu pedido (o título dela na Barra lateral);
- verificar passos no modo Auto do Custom e julgar as verificações de um objetivo que um revisor precisa achar verdadeiras (um revisor é um modelo que não fez nenhum do trabalho e, em uma sessão confidencial, é um modelo neste computador);
- organizar a memória cerca de uma vez por dia, aprendendo com as conversas desde então, e dar título às notas do índice com que os agentes começam;
- responder a uma pergunta sobre uma página da web que o navegador tem aberta;
- ler os filtros (sites, datas, tipos de página, idiomas) que as palavras de uma busca na web indicam, antes de o Naget Search pesquisar (veja [Como os agentes pesquisam na web](/guide/web#how-agents-search-the-web));
- descrever imagens para um modelo do Custom que não consegue vê-las;
- escrever uma mensagem de commit, a descrição de um pull request e o guia de leitura dele, um comando de terminal a partir das suas palavras e o código de desenhos e gráficos;
- resumir uma resposta longa de um subagente do Hydor;
- redigir um app ou uma tarefa agendada a partir de uma sessão;
- o modo de voz de mãos livres.

Abra [Configurações → Agentes → Modelos](/settings?s=models&find=Helper%20model) e clique no menu **Modelo** no grupo **Modelo auxiliar** (o (i) dele lista os pequenos trabalhos).

![Configurações, Modelos, Modelo auxiliar: o menu Modelo, definido como Automático](images/agents-models-helper.webp)

- **Automático** (o padrão): Claude Haiku pelo Claude Code, ou o Codex quando o Claude Code não consegue responder. O diagrama abaixo mostra a ordem.
- Qualquer um dos modelos do Custom, agrupados como no menu **Modelo** do Custom (**Suas assinaturas**, **Neste computador** e **Na nuvem**), com o caminho por onde ele passa (Claude Code, Codex, OpenRouter, Ollama, vLLM ou o nome de um endpoint) e “sees images” para os que enxergam.
  - Um modelo do seu plano do Claude, do ChatGPT ou do Grok também pode ser o auxiliar: ele responde pelo Claude Code, pelo Codex ou pelo Grok Build, no uso do seu plano.

No modo **Automático**, um trabalho segue assim:

```mermaid
flowchart TD
  A[Um pequeno trabalho para o modelo auxiliar] --> B[Contas do Claude Code: conectadas, primeiro as com uso disponível]
  B -- não consegue responder --> C[Contas do Codex, do mesmo jeito]
  C -- não consegue responder --> D[Um dos seus modelos do Custom]
  D --> E[O nível Rápido do Custom, depois o Padrão, senão o mais barato que você adicionou]
  D -- nenhum conseguiu --> F[Um cartão pede que você entre de novo, ou um erro diz o motivo de cada um]
```

Como funciona:

- Só os programas em que você está conectado são consultados: um em que você não entrou nunca é iniciado.
- As contas conectadas com uso disponível são consultadas primeiro; uma conta no limite de uso passa a pergunta para a próxima (com **Trocar de conta no limite** ativado), e uma conta desconectada é ignorada.
- Quando nenhum dos dois programas consegue responder, ou você não está conectado a nenhum, um dos seus modelos do Custom faz o trabalho (o que o nível **Rápido** do Custom indica, depois o **Padrão**, senão o mais barato que você adicionou).
  - Os modelos dos seus planos do Claude e do ChatGPT são ignorados aqui, já que passam pelos mesmos dois programas.
  - Os modelos de um plano do Grok vinculado contam, já que o Grok Build é outro programa.
- Uma pergunta longa vai primeiro a um modelo que consiga ler tudo.
- Só quando nada conseguiu fazer o trabalho um cartão pede que você entre de novo em um programa que usou aqui (veja [Quando uma conta é desconectada](#when-an-account-is-signed-out)). Se você nunca configurou nenhum dos dois e não adicionou nenhum modelo, o erro diz para adicionar um em [Configurações → Modelos](/settings?s=models) ou configurar o Claude Code ou o Codex.
- Quando nada responde, o erro diz o motivo de cada um: “You've hit your weekly limit”, um modelo que o seu plano do Codex não oferece…

Pelo Claude Code ou pelo Codex, o Automático não consegue olhar imagens; quando você não está conectado a nenhum dos dois, ele consulta um dos seus modelos do Custom que enxerga imagens. Se você usa o Custom com um modelo que não enxerga imagens, escolha um modelo auxiliar que enxergue imagens, ou o Custom não poderá ter suas imagens descritas.

## Ver o que este computador consegue executar

A seção **Nesta máquina** de [Configurações → Agentes → Modelos](/settings?s=models&find=On%20this%20machine) começa com um resumo deste computador:

- **Gráficos**: as placas de vídeo (GPUs) e a memória delas; em um Mac com Apple silicon, o chip dele (“Apple M3 Max”, cujos gráficos compartilham a memória do computador); ou “Sem GPU” (os modelos então rodam no processador).
- **Memória e disco**: a memória do computador, total e livre, e o espaço livre no disco com quanto os modelos instalados ocupam.
- **Roda com**: se o **Ollama** e o **vLLM** estão instalados, com as versões deles, ou um link para instalá-los.
- Com uma placa de vídeo, o tamanho de modelo que cabe: “Cabe cerca de 30B de parâmetros em 4 bits em uma GPU” (em um Mac: “Cabe cerca de 40B de parâmetros em 4 bits”). Parâmetros são uma medida do tamanho de um modelo; 4 bits é uma forma comprimida comum que precisa de cerca de um quarto da memória.

Abaixo dele:

- **Downloads em andamento**, cada um com uma barra de progresso, quanto já foi feito e se é para o Ollama ou para o vLLM. **Cancelar** interrompe um. Um download que falhou ou foi cancelado mostra o motivo, com **Dispensar**.
- **Modelos instalados** (os primeiros, depois **Mostrar tudo**), cada um com seu runtime (Ollama ou vLLM), tamanho, detalhes (como o tamanho e a compressão nos modelos do Ollama), “vê imagens” quando for o caso e se está em execução.
  - Um modelo do vLLM tem **Início** e **Parar**. Ele começa sozinho quando uma sessão o usa pela primeira vez (a primeira inicialização leva um ou dois minutos):
    - na placa de vídeo com mais memória livre (em 8 bits, quando não coubesse nela como está);
    - ou dividido entre 2, 4 ou 8 delas, quando nenhuma placa sozinha tem espaço para ele (“rodando nas GPUs 1, 2”);
    - em um Mac, no Apple silicon dele.
  - Ele continua rodando, mesmo quando o app reinicia, até você clicar em **Parar**. Se não conseguir iniciar, o motivo aparece embaixo dele.
  - **Remover**, no menu **⋯** do modelo, exclui os arquivos do modelo deste computador, depois que você confirma. Você pode instalá-lo de novo mais tarde.

Quando ainda não há nenhum: “Ainda não há modelos aqui: adicione um do Hugging Face abaixo.”

## Adicionar um modelo do Hugging Face

O Hugging Face é o principal site de modelos abertos. O grupo [Adicionar um modelo do Hugging Face](/settings?s=models&find=Add%20a%20model%20from%20Hugging%20Face) (sugeridos para este computador, ou pesquise em todo o site) sugere alguns, faz a pesquisa e informa, antes de baixar qualquer coisa, como cada modelo rodaria neste computador.

![Configurações, Modelos, Adicionar um modelo do Hugging Face: os modelos sugeridos para este computador, cada um com como rodaria e um botão Instalar, e a caixa de pesquisa](images/agents-models-huggingface.webp)

### Sugeridos para este computador

Antes de você pesquisar, o grupo lista os modelos que o app recomenda e que rodam neste computador, de acordo com o que ele tem:

- **LFM3-VL 2B** (Liquid AI): pequeno e rápido, e lê imagens. Roda em quase qualquer computador.
- **Gemma 4 12B** (Google): um modelo versátil e capaz que lê imagens, para um computador com uma boa placa de vídeo.
- **Flint** (Recursive): feito para agentes de programação, para um Mac com Apple silicon e 32 GB ou mais.
- **GLM-5.3 Flash** (Z.ai): entre os modelos abertos mais fortes, para um servidor com várias placas de vídeo grandes.

Cada um mostra se roda bem ou devagar aqui, como rodaria (“vLLM em 8 bits, na GPU 0”, “vLLM, dividido entre 2 GPUs”, “vLLM, no Apple silicon”), o tamanho do download e **Instalar**. **Melhor aqui** marca o mais forte que roda bem.

- Eles rodam com o vLLM por padrão; um computador sem placa de vídeo NVIDIA nem Apple silicon recebe, em vez disso, a versão do modelo pequeno para o Ollama.
- Um aviso aparece quando o que os executa ainda não está configurado (“O vLLM não está configurado”, “O Ollama não está em execução”): veja [Conectar o Ollama, o vLLM ou outro endpoint](#connect-ollama-vllm-or-another-endpoint).
- A linha **Mais 2 para computadores maiores** (ou quantos forem) mostra os outros, com o que cada um precisa.
- O tour de boas-vindas sugere os mesmos.

### Pesquisar e filtrar

1. Digite em **Pesquise no Hugging Face ou cole org/nome**: um nome como `qwen3`, ou o nome completo de um modelo (`org/name`) ou o endereço dele no huggingface.co. Antes de você digitar, ele sugere alguns nomes, ou **ver os mais baixados**.
2. Restrinja a lista com os filtros (você pode combiná-los):
   - **Roda bem aqui**: apenas modelos que rodariam bem neste computador.
   - **GGUF · Ollama**: modelos na forma GGUF, que o Ollama executa.
   - **vLLM**: modelos na forma safetensors, que o vLLM executa em uma placa de vídeo.
   - **Vê imagens**: modelos que também leem imagens.
3. Mude a ordem com o menu à direita: **Mais baixados**, **Em alta**, **Mais curtidos** ou **Mais recentes**.

Você recebe até 40 modelos, os oito primeiros no início e **Mostrar tudo** para o restante. Um modelo que você informou pelo nome completo aparece primeiro, mesmo que a pesquisa não o liste, e pressionar Enter o verifica na hora.

Cada linha mostra o criador e o nome, a forma (**GGUF** ou **vLLM**), **Imagens** se ele vê imagens, **Restrito** se o criador pede que você aceite termos antes, o tamanho em parâmetros, os downloads nos últimos 30 dias, as curtidas e quando mudou pela última vez.

### O primeiro veredito

Embaixo de cada modelo, uma etiqueta colorida dá um primeiro palpite só pelo tamanho:

- **Roda bem com o vLLM** ou **Roda bem com o Ollama**, com uma velocidade aproximada (“cerca de 40 tokens/s”; um token é um pedaço de palavra): ele cabe na memória da sua placa de vídeo.
- **No processador, devagar** ou **No processador, muito devagar**: ele só cabe na memória do computador, então roda no processador. Só o Ollama consegue fazer isso.
- **Grande demais para este computador**: ele não cabe, ou o download não cabe no disco.
- **Em 4 bits com o Ollama: roda bem…**: o modelo como está armazenado é grande demais, mas a versão comprimida em 4 bits rodaria bem com o Ollama.

Passe o mouse sobre a etiqueta para ver os números por trás dela.

### Verificar antes de baixar

Clique em **Verificar** em um modelo para ver exatamente como ele rodaria aqui. O painel mostra o tamanho dele, quanto ele lê de uma vez (o contexto), se ele vê imagens e, em seguida:

- Para um modelo GGUF: “Roda com o Ollama” e cada tamanho disponível (arquivos menores trocam um pouco de qualidade por velocidade e memória), do menor para o maior.
  - Cada linha mostra o veredito, a memória de que ele precisa, a velocidade aproximada e o tamanho do download, com um botão **Instalar**.
  - Instalar fica desativado enquanto o Ollama não está em execução aqui, ou para um tamanho grande demais.
- Para um modelo do vLLM: “Roda com o vLLM, que o inicia em uma GPU quando uma sessão o usa”, os mesmos números, observações sobre qual placa de vídeo ele usaria e um botão **Baixar**.
  - Se o vLLM não está instalado, ou se o seu vLLM ainda não consegue executar esse tipo de modelo, isso é informado.
  - Quando existe uma versão GGUF, ele oferece **verificar** para ela.
- Para qualquer outra coisa: “Nenhum peso que este app consiga executar (safetensors para o vLLM, GGUF para o Ollama).”

Os números supõem uma conversa de até cerca de 32.000 tokens, o tamanho que um modelo neste computador recebe. **Fechar** recolhe o painel.

### Instalar e o que acontece depois

Clique em **Instalar** (Ollama) ou **Baixar** (vLLM). O download aparece em **Nesta máquina** com o progresso. Quando termina, o modelo aparece no menu **Modelo** do Custom.

- Um download do vLLM que foi interrompido continua de onde parou quando você tenta de novo.
- Um modelo do vLLM grande demais para qualquer placa de vídeo sozinha é armazenado em 8 bits (FP8) ao iniciar, o que reduz pela metade a memória ocupada pelos pesos, com pouca perda (placas da série RTX 30 da NVIDIA e A100 em diante).
- Se ainda assim não couber, ele é dividido entre várias placas, se juntas tiverem espaço.

### Modelos restritos e privados

Alguns criadores pedem que você aceite os termos antes; os modelos deles mostram **Restrito**. Aceite os termos na página do modelo no huggingface.co e depois adicione um token do Hugging Face (veja [Token do Hugging Face](#hugging-face-token)). Modelos privados também precisam do token.

## Usar modelos pelo OpenRouter

O OpenRouter (openrouter.ai) dá acesso a centenas de modelos de muitos criadores com uma só chave, paga por uso.

![Configurações, Modelos, OpenRouter: sua chave, os modelos que você adicionou e os modelos Sugeridos para adicionar](images/agents-models-openrouter.webp)

### Adicionar sua chave

1. Obtenha uma chave em openrouter.ai (o link da seção leva até lá).
2. Em [Configurações → Agentes → Modelos](/settings?s=models&find=OpenRouter), clique em **Adicionar chave** na linha **Sua chave do OpenRouter**, cole-a em **Sua chave do OpenRouter: sk-or-…** na caixa de diálogo e clique em **Salvar**.

A linha passa a mostrar **Conectado ao OpenRouter** com o começo e o fim da sua chave. **Remover chave**, no menu **⋯** dela, esquece a chave. A chave fica no servidor e nunca é mostrada de novo.

Você também pode adicioná-la quando for necessária pela primeira vez: um agente que vai criar uma imagem, um desenho, um vídeo ou um som sem ela pede a chave em um cartão na conversa ([Quando um agente precisa da chave do OpenRouter](/guide/documents-voice#when-an-agent-needs-the-openrouter-key)), e as ferramentas de IA dos editores pedem na caixa de diálogo delas. Em ambos os casos ela fica guardada aqui.

### Modelos sugeridos

Antes de você pesquisar, **Sugeridos**, no grupo **Adicionar modelos do OpenRouter**, lista quatro modelos para o Custom, cada um com o motivo:

- **GPT-6 Luna** (Rápido e barato)
- **Grok 4.7** (Bom, com menos recusas)
- **GPT-6.1 Sol** (Melhor)
- **Claude Opus 5.5** (O melhor no geral)

**Adicionar** coloca um nos seletores. Para imagens, música, vozes e vídeos, as escolhas do app são Seedream 5.0 Pro (e Flash, mais rápido e barato), Lyria 3 Pro, Seed Audio 1.0 e Seedance 2.5: veja [Configurações → Recursos → Imagens, vídeo e áudio](/settings?s=images).

### Pesquisar no catálogo

No mesmo grupo, digite em **Pesquisar no OpenRouter: deepseek, qwen, claude…**, ou clique em um dos nomes sugeridos, ou em **ver os mais recentes**. Filtros:

- **Chamadas de ferramentas**: modelos que chamam ferramentas de forma nativa, do jeito que o Custom as usa melhor (Melhor correspondência coloca esses primeiro).
- **Vê imagens**
- **Raciocínio**: modelos que pensam antes de responder.
- **Livre**

O menu à direita ordena os resultados: **Melhor correspondência** (enquanto você pesquisa por nome), **Mais recentes**, **Mais barato** ou **Maior contexto**. Você recebe até 50 modelos, os oito primeiros no início e **Mostrar tudo** para o restante.

Cada modelo mostra o criador, o nome e etiquetas:

- **Mais recente** (sempre a versão mais nova do criador);
- **Nova** (listado nas últimas três semanas);
- **Livre**;
- **Raciocínio**;
- **Imagens**;
- **Sem ferramentas nativas** (o Custom então descreve suas ferramentas nas instruções e lê as chamadas a partir do texto).

Abaixo: quanto ele lê de uma vez (“contexto de 128K”), a resposta mais longa (“16K de saída”), o preço por milhão de tokens de entrada e saída, o mês em que foi listado, uma breve descrição e o nome dele no OpenRouter.

### Adicionar modelos aos seletores

Clique em **Adicionar** em um modelo. A linha dele passa a dizer **Adicionado**, e o modelo aparece no grupo **Seus modelos do OpenRouter** (“Nos seletores de modelo”) acima da pesquisa e no menu **Modelo** do Custom. Clique no × em um deles para tirá-lo dos menus. Enquanto você não adicionar pelo menos um, o OpenRouter não oferece nenhum modelo (“Adicione pelo menos um modelo para usar o OpenRouter.”).

### Esforço para modelos do OpenRouter

Um modelo que raciocina oferece, no menu **Esforço**, os esforços que o OpenRouter lista para ele, entre **Nenhum** (sem raciocínio), **Minimalista**, **Baixo**, **Médio**, **Alto**, **Xhigh** e **Máximo**.

- O Custom pede esforço médio enquanto **Padrão** estiver selecionado e, caso contrário, o esforço que você escolher.
- Um modelo cujos esforços não incluem o médio mantém o próprio padrão.
- Um modelo que não lista nenhum não tem a configuração **Esforço** e recebe o pedido de esforço médio.

## Conectar o Ollama, o vLLM ou outro endpoint

O grupo **Runtimes e endpoints** conecta os programas que executam modelos. Abra-o em [Configurações → Agentes → Modelos](/settings?s=models&find=Runtimes%20and%20endpoints).

![Configurações, Modelos, Runtimes e endpoints: Ollama e vLLM com suas versões e endereços, o botão Adicionar endpoint e a linha do token do Hugging Face](images/agents-models-endpoints.webp)

### Ollama

O Ollama é um programa gratuito que executa modelos no seu computador, na placa de vídeo ou no processador. A linha dele mostra "em execução" com a versão, ou "não está em execução neste endereço" com um link **Instalar o Ollama**. O endereço dele é `http://127.0.0.1:11434`, a menos que você o mude: digite outro no campo, e **Salvar** aparece ao lado. Todo modelo desse Ollama aparece na lista de modelos do Custom, inclusive os que você baixou fora do app.

### vLLM

O vLLM é um servidor rápido para modelos em placas de vídeo NVIDIA, e é a forma como os modelos do Hugging Face são executados aqui por padrão. Um modelo grande demais para uma só placa roda nele em 8 bits, ou dividido entre 2, 4 ou 8 placas. No Mac, o vLLM roda em Apple silicon com o plugin Metal (vllm-metal).

O app o encontra sozinho no PATH ou em um ambiente conda ou venv, e mostra a versão e onde ele está. Se aparecer "não encontrado (pip install vllm), ou informe o comando dele", instale-o, ou digite no campo o caminho completo do comando `vllm` e clique em **Salvar** (o botão aparece quando você digita). Deixe o campo vazio para que o app procure sozinho.

### Outros endpoints compatíveis com a OpenAI

Muitos programas e serviços respondem do mesmo jeito que a API da OpenAI: LM Studio, o servidor do llama.cpp, outros provedores. Para adicionar um:

1. Clique em **Adicionar endpoint**, ao lado do título do grupo.
2. Na caixa de diálogo, digite um **Nome**, o endereço dele (como `http://localhost:1234/v1`), uma **Chave (opcional)** e, quando o endpoint só puder ser acessado por um proxy, um **Proxy (opcional)** como `http://localhost:7890`.
3. Clique em **Adicionar**.

O endpoint aparece como uma linha com o endereço e a quantidade de modelos que oferece, e "via a proxy" quando tem um proxy. Os modelos dele aparecem na lista do Custom como "modelo (nome)". O lápis o altera (deixe **Chave** vazio para manter a chave salva); o × o remove. Adicionar outro endpoint com o mesmo nome substitui o primeiro.

O proxy é um endereço `http://` ou `https://`, com usuário e senha se precisar (`http://user:password@host:3128`). O Hydor lista os modelos do endpoint e envia as requisições do Custom a ele por esse proxy sempre, não importa o que `no_proxy` diga. A senha não é mostrada de novo depois de salva. Um proxy `socks5://` não é aceito aqui.

Clique em **Definir o que cada modelo pode fazer** abaixo da linha para ver os modelos dele, cada um com duas opções: **Vê imagens** e **Esforço de raciocínio**. Cada uma pode ser **Automático**, **Sim** ou **Não**. Um modelo que raciocina tem uma terceira, **Níveis de esforço**.

- Um modelo que vê imagens recebe capturas de tela e imagens como imagens, enquanto um modelo que não vê recebe uma descrição delas (veja [Imagens para modelos que não veem](/guide/custom#images-for-models-that-dont-see)).
- Um modelo que raciocina oferece seus níveis no menu **Esforço** (Low, Medium e High, a menos que você defina outros), e o Custom envia o que você escolher como `reasoning_effort`, a configuração que os servidores compatíveis com a OpenAI aceitam (nada é enviado enquanto **Padrão** estiver escolhido).
- **Automático** segue o que o endpoint diz sobre o modelo, e o menu mostra o que é isso: servidores que descrevem seus modelos (no estilo do OpenRouter, da Mistral e outros) informam isso na lista de modelos, e, para um gateway LiteLLM, o Hydor também consulta as informações do modelo, com a mesma chave.
- Um endpoint que não diz nada conta como não: defina **Sim** para os modelos que você sabe que veem imagens ou raciocinam. O que você definir é mantido quando você adicionar o endpoint de novo.

Para mudar os níveis de um modelo, clique em **Níveis de esforço** ao lado dele:

- Marque os que ele aceita entre `none`, `minimal`, `low`, `medium`, `high`, `xhigh` e `max`, ou digite em **Outro nível** outro que o endpoint aceite e clique em **Adicionar** (uma palavra; pelo menos um nível continua marcado).
- **Usar low, medium e high** restaura os três usuais.
- Quais níveis um modelo aceita é o servidor dele quem diz: se ele recusar um, o Custom envia a solicitação de novo sem ele, e o modelo roda no próprio padrão.

Uma [sessão confidencial](/guide/sessions#keep-a-session-confidential) pode usar um endpoint cujo endereço seja este computador ou sua rede privada: `localhost`, `127.0.0.1`, `::1`, `10.…`, `192.168.…`, `172.16.…` a `172.31.…`, ou um nome terminado em `.local`. Qualquer outro endereço conta como online, mesmo que leve ao seu próprio servidor: use o endereço privado dele. O mesmo vale para o endereço do Ollama, e os modelos em nuvem do Ollama (os nomes deles terminam em "cloud") sempre contam como online.

### Token do Hugging Face

Um [token do Hugging Face](/settings?s=models&find=Hugging%20Face%20token) permite que o app baixe modelos com acesso restrito ou privados (a linha diz "Somente para modelos restritos ou privados"). Crie um nas configurações da sua conta do Hugging Face, clique em **Adicionar token**, cole-o na caixa de diálogo (ele começa com `hf_`) e clique em **Salvar**. A linha então mostra o início e o fim dele, com **Remover token** no menu **⋯**.

## Pergunte a um agente

- "Quais programas de agentes estão instalados aqui? Instale o Gemini CLI."
- "O Claude Code e o Codex estão atualizados? Atualize os dois agora."
- "Adicione o OpenCode aos meus agentes."
- "Onde eu vinculo minha assinatura do Grok ao Hydor?"
- "Mostre como vincular meu plano Google AI Pro pelo Antigravity CLI."
- "O Antigravity CLI está instalado aqui e eu já entrei nele?"
- "Por que uma tarefa agendada não pode usar o Antigravity CLI?"
- "Peça ao Antigravity CLI para revisar esta alteração."
- "Que modelos Rápido, Padrão, Melhor e Máximo significam para o Antigravity CLI e o Grok Build?"
- "Adicione uma segunda conta do Grok para o trabalho e comece minha próxima sessão com ela."
- "O Codex só acessa a rede pelo meu proxy em http://localhost:7890: configure isso na minha conta do Codex."
- "Quais variáveis de ambiente a minha conta de trabalho do Claude Code tem?"
- "Envie as requisições do endpoint do meu gateway pelo proxy em http://localhost:7890."
- "Qual das minhas contas do Claude tem mais uso restante?"
- "Deixe o Hydor escolher de novo a conta das minhas novas sessões do Claude Code."
- "Comece minha próxima sessão do Grok com esforço xhigh."
- "Ofereça os níveis de esforço low, high e xhigh para o modelo gpt do meu endpoint de gateway."
- "Quanto do meu plano do Grok ainda resta nesta semana?"
- "Use todas as minhas contas do Grok: quando uma atingir o limite, continue com outra."
- "Adicione o Gemini CLI e o Goose aos meus agentes e diga o que ainda preciso instalar."
- "Encontre no Hugging Face um modelo que rode bem neste computador e veja imagens, verifique-o e instale o melhor tamanho."
- "Adicione o modelo DeepSeek mais recente do OpenRouter aos meus modelos." (depois de definir sua chave do OpenRouter)
- "Faça do modelo auxiliar um que veja imagens."
- "Use o Sonnet do meu plano do Claude em uma sessão do Custom e mostre quanto custa."
- "Quais dos meus planos emprestam seus modelos ao Custom? Faça do modelo mais novo do meu plano do Grok o modelo auxiliar."
- "Pare o modelo do vLLM que está em execução, para liberar a placa de vídeo."
- "Use todas as minhas contas do Claude: quando uma atingir o limite, continue com outra."
- "Quando todas as minhas contas do Claude acabarem, continue com meu crédito de API."
- "Qual modelo cada nível usa no Claude Code e no Codex? Faça Máximo significar Opus no Claude Code."
- "Quais modelos os níveis do Custom usam, e por que Melhor está vazio?"
- "Por que o Hydor me pede para entrar no Claude Code de novo?"
- "Minha conta do Claude Code foi desconectada: quais das minhas sessões estão esperando por ela, e elas podem continuar com outra conta?"
- "O Claude Code parou com um erro de cobrança. Esta sessão pode continuar em outra das minhas assinaturas do Claude?"
- "Coloque minha sessão do Antigravity CLI em Bypass."
- "Verifique se todos os agentes que tenho instalados ainda funcionam como o Hydor espera e diga primeiro quanto isso custa."
- "Qual dos meus programas de agentes difere do que o Hydor espera, segundo a última verificação?"
- "Execute as verificações dos agentes toda segunda-feira às 3 da manhã, somente quando algo tiver sido atualizado."
- "Deixe o Goose de fora das verificações dos agentes."
