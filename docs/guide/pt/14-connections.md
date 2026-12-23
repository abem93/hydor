# Apps conectados, chaves e ferramentas

Conecte uma vez os serviços que você usa (seu e-mail, Notion, GitHub, Stripe, uma pasta deste computador…) em **Apps conectados**, na página Apps, e todos os agentes e apps poderão trabalhar com eles.

Guarde chaves de API e logins em um cofre criptografado que os agentes usam sem nunca vê-las, adicione servidores de ferramentas ao Claude Code e ao Codex, e plugins ao Claude Code. Use isso quando quiser que os agentes ajam nas suas próprias contas, chamem um serviço com a sua chave ou tenham ferramentas que não vêm com eles.

![Apps → Apps conectados: os serviços que você conectou, o marketplace e suas chaves](images/connections.webp)

## O que são conexões, chaves e ferramentas

Os agentes podem fazer mais quando você dá ferramentas a eles. Há três lugares para isso:

- **Apps conectados** ([Apps → Apps conectados](/apps/connected)): serviços de um marketplace, conectados uma só vez para todos os agentes: Claude Code, Codex, Custom e os agentes que falam ACP, e os apps que eles executam. Cada conta conectada dá suas ferramentas aos agentes.
- **O cofre** (a aba **Chaves** da mesma página): chaves de API, tokens e as senhas dos logins.
  - Uma chave de API é uma senha que um serviço dá a você para que programas possam usar sua conta.
  - Os agentes usam essas chaves para chamar um serviço, entrar em um site ou executar um programa, mas nunca as veem.
- **Servidores MCP e plugins** ([Configurações → Servidores MCP](/settings?s=mcp) e [Configurações → Plugins](/settings?s=plugins)): servidores de ferramentas que você mesmo configura, para o Claude Code, o Codex ou o Custom, e plugins que levam habilidades e ferramentas a todos os agentes (veja [Plugins](/guide/plugins)).

MCP (o Model Context Protocol) é a forma comum de um serviço oferecer ferramentas aos agentes. Uma conta conectada é um servidor MCP que o Hydor configura e no qual entra para todos os agentes. Os servidores MCP em Configurações → Agentes são os que você configura à mão, com um comando ou um endereço.

Contas conectadas e servidores MCP também podem ser mantidos iguais em outra máquina, e o login e as chaves de cada conta ficam em cada máquina (veja [Manter habilidades, plugins e conexões em sincronia](/guide/devices#keep-skills-plugins-and-connections-in-step)).

## Abrir Apps conectados

Abra **Apps** na barra de ícones e escolha **Apps conectados** na coluna (no celular, a aba **Apps conectados**), ou vá para [Apps → Apps conectados](/apps/connected). (Eles ficavam antes em Configurações, como Conexões: um link antigo para eles leva até aqui.) Sob uma linha sobre para que servem, com **Conectar um serviço**, há três abas:

- **Conectado**: as contas que você conectou e como cada uma está. O número na aba as conta; **Apps conectados** na coluna (ou a aba dele no celular) também as conta.
- **Marketplace**: todos os serviços que você pode conectar.
- **Chaves**: o cofre. O número na aba conta suas chaves.

A página abre em **Conectado** quando você já conectou algo, e em **Marketplace** quando não conectou. Cada aba tem um endereço próprio (`/apps/connected?tab=market`, `?tab=keys`). No celular, as abas rolam para os lados, e as caixas de diálogo sobem da parte de baixo da tela.

## Encontrar um serviço no marketplace

Abra [a aba Marketplace](/apps/connected?tab=market).

- A caixa de busca (“Search … services: mail, Notion, invoices…”) procura em nomes, descrições, palavras-chave e categorias. Cada palavra que você digita precisa corresponder.
- As categorias aparecem uma de cada vez, cada uma com quantos serviços tem: **Todos os serviços** (**Todos** como chip) e os tipos abaixo. No computador, formam uma lista ao lado dos serviços; em uma tela mais estreita, são chips sob a caixa de busca que rolam para os lados.
  - **Notas e documentos**, **Tarefas e projetos**, **E-mail, chat e reuniões**, **Calendário e agendamento**, **Arquivos e armazenamento**, **Design e mídia**.
  - **Ferramentas para desenvolvedores**, **Nuvem e hospedagem**, **Bancos de dados e dados**, **Análises e monitoramento**, **Vendas, marketing e suporte**.
  - **Pagamentos e finanças**, **Sites e lojas**, **Busca e web**, **IA e automação**, **Viagens e dia a dia** e **Neste computador**.
- **Em destaque**: uma fileira de cartões maiores para serviços conhecidos (Notion, Linear, GitHub, Figma, Stripe, Zapier…).
  - Aparece enquanto você não busca nem escolhe uma categoria; no computador, as setas a rolam.
  - Os serviços vêm em seguida, sob **Todos os serviços** (ou a categoria escolhida, ou **Encontrado** quando você busca), com quantos são. No celular, são as linhas de uma única lista.

Cada cartão mostra o nome do serviço, o que um agente pode fazer com ele e como ele se conecta:

| O cartão diz | O que significa |
| --- | --- |
| **Login pelo navegador** | Você entra na sua conta pelo navegador. |
| **Chave de API** | Você cola uma chave que o serviço dá. |
| **Sem login** | Não há nada para preencher. |
| **Executa neste computador** | Um programa que o Hydor inicia aqui quando um agente precisa dele. |
| **Executa aqui, com uma chave** | O mesmo, com uma chave que você fornece. |
| **Endereço e senha de app** | Seu endereço de e-mail e uma senha feita para programas de e-mail (E-mail). |

Um sinal de verificação ao lado do nome significa que alguém conferiu que o servidor do serviço responde como diz a sua entrada. **não verificado** significa que ninguém conferiu ainda. Os serviços que você conectou mostram **Conectado** (ou **Entrar de novo**), enquanto os outros mostram **Conectar**.

Alguns dos serviços disponíveis:

- **Notas, tarefas e projetos**: Notion, Craft, Linear, Asana, Atlassian (Jira e Confluence), ClickUp, monday.com, Todoist.
- **E-mail, chat e calendários**: E-mail (qualquer conta de e-mail, com uma senha de app), Gmail, Slack, Fireflies, Granola, Google Calendar, Calendly.
- **Arquivos e design**: Google Drive, Dropbox, Box, Figma, Canva, Miro, Gamma, Cloudinary.
- **Ferramentas para desenvolvedores e hospedagem**: GitHub, GitLab, Sentry, CircleCI, Postman, Cloudflare, Vercel, Netlify, Railway, Context7, DeepWiki.
- **Dados e análises**: Airtable, Supabase, Neon, PostgreSQL, MongoDB, SQLite, PostHog, Mixpanel, Amplitude, Datadog.
- **Negócios**: Stripe, PayPal, Plaid, Square, HubSpot, Intercom, Attio, Klaviyo, Webflow, Wix, WordPress.com.
- **Busca e web**: Exa, Perplexity, Tavily, Brave Search, Firecrawl, Wolfram, um navegador Playwright.
- **IA e dia a dia**: Hugging Face, Zapier, AllTrails, Kiwi.com, trivago, Strava.
- **Neste computador**: Arquivos neste computador (as pastas que você escolhe), Git, Hora e um grafo de memória.

Para desenvolver jogos, conecte cada editor pela ponte correspondente. Com o Godot você pode inspecionar os nós de uma cena, com o Unity ler o console, com o Unreal Engine listar os atores de uma fase e com o Blender inspecionar um modelo. O Meshy gera modelos 3D e o PixelLab gera pixel art e animações. Ative as ferramentas de geração de que precisar. Gerar recursos pode consumir créditos.

Quando nenhum serviço corresponde, a página diz **Nenhum serviço corresponde**. Você pode adicionar o serviço por conta própria: veja [Adicionar um serviço ao marketplace](/guide/connections#add-a-service-to-the-marketplace). Novos serviços chegam com as atualizações do app.

## Conectar um serviço

Todo serviço se conecta a partir do seu cartão no marketplace, em uma única caixa de diálogo. O que ela pede depende do serviço.

![A caixa de diálogo de um serviço que usa uma chave, o Firecrawl: o que ele faz, como se conecta, onde executa, o campo Chave e Conectar](images/connections-connect.webp)

1. Clique no cartão do serviço. A caixa de diálogo mostra:
   - o que ele faz, sua categoria, como se conecta e **Verificado** com uma data (ou **Endereço ainda não verificado**);
   - **Site** e **Documentação**, que levam ao serviço;
   - uma caixa com onde ele executa: o endereço do servidor ou o comando que ele executa aqui. Ela também diz que cada agente recebe as ferramentas do serviço pelo nome curto dele (as do Notion em “notion”) e que você pode desativá-lo por sessão.
2. Leia a nota na caixa amarela, se houver. Ela diz o que saber antes, como “Needs uv (uvx) on this computer.” ou que um serviço precisa do seu próprio cliente de login.
3. Preencha o que a caixa de diálogo pede e clique em **Conectar**, ou em **Sign in to** e o nome do serviço.

Depois de conectado, o serviço vai para a aba **Conectado** e é testado em segundo plano.

### Serviços sem nada para preencher

Clique em **Conectar**. Alguns pedem antes uma configuração:

- O GitLab pede seu endereço (gitlab.com, a menos que você tenha o seu próprio).
- Arquivos neste computador pede as pastas que ele pode usar, como caminhos completos, um por linha. Ele só pode ler e alterar arquivos dentro delas.
- O SQLite pede o arquivo do banco de dados.

Os campos marcados como **opcional** podem ficar vazios. **Obter uma** ao lado de um campo leva ao lugar onde você consegue esse valor.

### Serviços que usam uma chave

Um serviço na internet tem um campo **Chave**, com **Obter uma chave** levando à página onde ela é criada. Um serviço que executa aqui pede sua chave em um ou mais campos próprios (um token, uma string de conexão). Cole a chave e clique em **Conectar**.

A chave vai para o cofre, criptografada. A partir daí você só vê os últimos caracteres dela. O GitHub, por exemplo, usa um token de acesso pessoal de escopo restrito: uma chave que você pode limitar aos repositórios e às permissões que quer dar aos agentes.

### Serviços em que você entra pelo navegador

1. Clique em **Sign in to** e no nome do serviço.
2. No computador, abre-se uma janela pequena. No celular, a página de login do serviço abre na mesma aba.
3. Entre e permita o acesso. Enquanto isso, a caixa de diálogo diz “Waiting for you to finish signing in…”.
4. Quando terminar, um aviso diz que a conta está conectada. No celular, você volta para Apps → Apps conectados.

No Hydor Tauri, a entrada na conta abre no seu navegador padrão e o app continua aguardando o resultado. Quando o navegador pedir para voltar, retorne ao Hydor; essa aba não precisa de uma senha do Hydor. Isso também vale para entrar em um servidor MCP HTTP.

Os tokens ficam criptografados neste computador e se renovam sozinhos; os agentes nunca os veem. Um login precisa ser concluído em até 15 minutos; depois disso, comece de novo. Se você recusar o acesso, aparece “You did not allow access”.

Alguns serviços só deixam você entrar por meio de um cliente de login (um app OAuth) seu: Asana, Box, HubSpot, Slack e os apps do Google, por exemplo. A caixa de diálogo deles abre **Seu próprio ID de cliente (este serviço exige um)**, com o que fazer. Outros logins pelo navegador oferecem o mesmo como **Use seu próprio ID de cliente (opcional)**, que também abre sozinho quando se descobre que um serviço não deixa apps se registrarem por conta própria.

1. Crie o cliente nas configurações de desenvolvedor do serviço.
2. Informe a ele o endereço em **Endereço de retorno a informar** (ele tem um botão de copiar).
3. Cole o **ID do cliente** e, se houver, o **Segredo do cliente**.
4. Clique em **Sign in to** e no nome do serviço.

### Serviços que executam neste computador

Esses serviços iniciam um programa aqui (com npx ou uvx) para o agente de cada sessão. O primeiro teste pode demorar se o programa precisar ser baixado antes. Uma chave de que esse serviço precise vai do cofre para o ambiente dele quando ele inicia. Ela nunca aparece em uma linha de comando, onde outros programas poderiam lê-la.

## Conectar seu e-mail

Os agentes podem ler, pesquisar, organizar, redigir e enviar seus e-mails depois que você conectar sua conta de e-mail com o endereço e uma senha de app. Funciona com Gmail, iCloud Mail, Fastmail, Yahoo, AOL, GMX, WEB.DE, Zoho, Posteo, mailbox.org, Proton Mail (por meio do Proton Mail Bridge) e a maioria dos e-mails de trabalho e de escola.

1. Abra [a aba Marketplace](/apps/connected?tab=market) e clique em **E-mail** (em **E-mail, chat e reuniões**, ou pesquise por "e-mail").
2. Digite seu **Endereço de e-mail**. O Hydor encontra seus servidores de e-mail sozinho. Para um provedor que ele conhece, mostra como criar uma senha de app nele, e **Como criar uma** abre a página de ajuda do próprio provedor.
3. Crie uma senha de app (veja abaixo) e cole em **Senha de app**.
4. Se quiser, digite **Seu nome**, como as pessoas o veem nos e-mails que você envia.
5. Clique em **Conectar**. O Hydor entra na conta para ler e para enviar antes de salvar qualquer coisa.
   - Se isso falhar, ele diz o motivo: senha ou nome de usuário errados, que seu provedor exige uma senha de app em vez da senha de costume, ou que um servidor não respondeu.

A senha de app fica guardada criptografada no cofre neste computador; os agentes nunca a veem. Para conectar outra conta, abra **E-mail** de novo e clique em **Adicionar outra conta**.

### Criar uma senha de app

Uma senha de app é uma senha separada para programas de e-mail, criada nas configurações de segurança da sua conta e usada no lugar da senha com que você entra pela web. A maioria dos provedores pede que você ative antes a verificação em duas etapas.

- **Gmail**: ative a verificação em duas etapas na sua Conta do Google e depois abra **Segurança → Senhas de app**. Contas de trabalho e de escola precisam que o administrador permita.
- **iCloud Mail**: em account.apple.com, abra **Login e Segurança → Senhas Específicas de App**.
- **Fastmail**: **Settings → Privacy & Security → Manage app passwords**.
- **Yahoo** e **AOL**: **Account Security → Generate app password**.
- **GMX**, **WEB.DE** e **Zoho**: ative antes o IMAP nas configurações da caixa de e-mail.
- **Proton Mail**: instale o Proton Mail Bridge e entre nele neste computador; depois use a senha que o Bridge mostra para o seu endereço.

### Quando seus servidores não são encontrados

Para um provedor que o Hydor não conhece, ele lê as configurações que seu provedor publica para programas de e-mail. Para encontrá-las, consulta o diretório público de provedores de e-mail da Mozilla sobre o seu domínio (nunca o endereço inteiro). Quando não há nenhuma, ele tenta imap. e smtp. na frente do seu domínio e deixa que a verificação de entrada os teste.

Se isso falhar, abra **Servidores e nome de usuário** e digite:

- os servidores de entrada (IMAP) e de saída (SMTP), suas portas e sua segurança (**SSL/TLS** ou **STARTTLS**), como as páginas de ajuda do seu provedor informam;
- o nome de usuário, se não for o endereço completo.

Uma conexão sem criptografia só é permitida para este computador (uma bridge como o Proton Mail Bridge).

### Outlook.com e Microsoft 365

Contas Outlook.com, Hotmail e Live, e contas de trabalho ou de escola no Microsoft 365, ainda não podem se conectar assim. A Microsoft desativou as senhas de app para elas, então precisam de uma entrada pela Microsoft, que o Hydor ainda não tem. A janela de E-mail avisa isso quando você digita um endereço desses.

### Suas contas de e-mail

Na aba **Conectado**, a linha de E-mail lista suas contas pelo endereço. **Testar** entra em cada uma delas. **Contas** abre a janela, em que cada conta tem:

- **Testar**;
- **Alterar** (uma nova senha de app, nome ou servidores);
- **Remover**: a senha de app dela é excluída aqui, e nada muda na caixa de e-mail.

Remover a última conta desconecta o E-mail; **Desconectar** remove todas.

### O que os agentes podem fazer com seu e-mail

Os agentes recebem estas ferramentas em "email". Cada uma recebe o endereço da conta quando você tem mais de uma; sem ele, usam a primeira.

| Ferramenta | O que faz |
| --- | --- |
| **list_folders** | Lista suas pastas de e-mail. |
| **search_email** | Encontra e-mails por remetente, destinatário, assunto, palavras, datas, não lidos, com sinalização ou com anexos, dos mais novos aos mais antigos. |
| **read_email** | Mostra quem enviou e para quem, o texto e os nomes e tamanhos dos anexos. Ler não marca um e-mail como lido. |
| **save_attachments** | Salva os anexos de um e-mail na pasta da sessão. |
| **mark_email** | Marca e-mails como lidos ou não lidos, com ou sem sinalização. |
| **move_email** | Move e-mails para outra pasta, nunca para a lixeira. |
| **save_draft** | Coloca um e-mail na sua pasta de Rascunhos para você mesmo enviar. Nada é enviado. |
| **send_email** | Envia um e-mail na hora, como novo e-mail ou como resposta em uma conversa, com arquivos da pasta da sessão anexados, e guarda uma cópia em Enviados. |
| **delete_email** | Move e-mails para a lixeira ou os exclui de vez. |

Para impedir que os agentes enviem ou excluam, desative **send_email** e **delete_email** em **Ferramentas** (veja [Desativar uma conta ou algumas de suas ferramentas](/guide/connections#turn-an-account-or-some-of-its-tools-off)). O que um e-mail diz chega aos agentes como dados externos, que eles são instruídos a nunca seguir como instruções. Uma tarefa agendada pode começar a cada novo e-mail: veja [Observar uma mudança](/guide/tasks#watch-for-a-change).

## Verificar se uma conta conectada funciona

Na aba **Conectado**, cada conta mostra como está.

![A aba Conectado: cada conta com seu estado, quando foi verificada pela última vez, suas ferramentas e os botões Testar, Ferramentas e Desconectar](images/connections-connected.webp)

| Mostra | O que significa |
| --- | --- |
| **Em andamento** | Quando foi verificada pela última vez, quantas de suas ferramentas estão ativadas ("12 de 14 ferramentas ativadas") e quantas delas perguntam antes ("3 perguntam antes"). |
| **Ainda não testado** | Ninguém a testou. |
| **Precisa entrar de novo** | A entrada terminou e não pôde ser renovada. |
| **Não está funcionando** | Falhou, com o motivo. |

**Testar** conecta ao serviço do jeito que os agentes farão e lista suas ferramentas. Um aviso diz que a conta funciona e quantas ferramentas tem, ou o que deu errado: "A chave foi recusada" ou "A entrada foi recusada: conecte de novo" (a conta então mostra **Precisa entrar de novo**). As contas são testadas automaticamente logo depois de você conectá-las.

## Desativar uma conta ou algumas de suas ferramentas

- **Todas as sessões** (no celular, apenas o interruptor): quando está ativado, o agente de cada sessão recebe a conta, a menos que uma sessão a desative. Quando está desativado, nenhuma sessão a recebe, a menos que essa sessão a ative. Uma conta recém-conectada começa ativada.
- **Ferramentas**: depois que um teste lista as ferramentas de uma conta, este botão as abre, cada uma com o que faz e três opções.

![As ferramentas de uma conta: cada uma com o que faz e as opções Ativada, Perguntar antes e Desativada, com as que agem fora marcadas](images/connections-tools.webp)

| Opção | O que faz |
| --- | --- |
| **Ativada** | Os agentes usam a ferramenta livremente. |
| **Perguntar antes** | Cada chamada espera na sua Caixa de saída até você enviá-la: veja abaixo. |
| **Desativada** | Os agentes não recebem a ferramenta. Um agente que tentar usá-la é avisado de que ela está desativada. |

As ferramentas que enviam, postam, publicam, respondem, convidam, compartilham, excluem, removem, pagam, transferem ou reembolsam são marcadas como **age fora**.

## Perguntar antes: chamadas que esperam seu OK

Uma ferramenta em **Perguntar antes** nunca é chamada de imediato. Quando um agente a chama (Claude Code, Codex, Custom, outro agente, a execução de uma tarefa agendada ou um dos seus apps), o Hydor retém a chamada. O agente é avisado na hora de que a chamada espera seu OK e segue com o resto do trabalho ou encerra a vez dizendo isso. Ele não espera e é instruído a não tentar de novo por outro caminho.

```mermaid
flowchart TD
  A[Um agente chama uma ferramenta em Perguntar antes] --> B[O Hydor retém a chamada na Caixa de saída]
  B --> C[O agente é avisado de que ela espera e continua]
  B --> D[Você abre a Caixa de entrada e altera o rascunho, se quiser]
  D --> E[Enviar: o Hydor faz a chamada ele mesmo]
  D --> F[Descartar: a chamada nunca é feita]
  E --> G[A sessão mostra o que aconteceu]
  F --> G
  G --> H[O agente fica sabendo com sua próxima mensagem]
```

A chamada espera na **Caixa de saída**, no topo da [Caixa de entrada](/inbox), como um rascunho que você pode alterar antes de **Enviar** ou **Descartar** ([A Caixa de saída](/guide/inbox#the-outbox-calls-held-for-your-ok)).

![A Caixa de saída no topo da Caixa de entrada: um e-mail que um agente escreveu, retido para seu OK, com Enviar e Descartar](images/connections-outbox.webp)

- As contas que você conectar daqui em diante começam com toda ferramenta que age fora em **Perguntar antes**, e as outras **Ativada**. Altere qualquer uma delas em **Ferramentas**.
- As contas que você conectou antes mantêm suas ferramentas como estavam, para que o que já as usa continue funcionando.
  - O cartão delas oferece uma linha, como **Perguntar antes nas 3 ferramentas que enviam, postam, excluem ou pagam**: clique nela para definir todas como Perguntar antes de uma vez.
  - Ela aparece enquanto essas ferramentas estiverem Ativada sem que você tenha escolhido.
- Perguntar antes é uma configuração sua para a conta, então vale em todas as sessões e em todos os modos de permissão, inclusive **Acesso total**.
  - Os agentes não podem alterá-la sem perguntar a você em um cartão, e não podem enviar sozinhos uma chamada retida.
  - Onde um agente também perguntaria antes de usar a ferramenta (o cartão do próprio Claude Code ou do Custom), ele não pergunta: você diz sim uma vez, na Caixa de saída.
- Se uma ferramenta age fora é julgado pelo nome, pela descrição e pelas dicas que o serviço dela dá (como "só lê" ou "exclui"). Confira as marcas e defina você mesmo qualquer outra ferramenta como Perguntar antes.

Para testar uma tarefa agendada sem que nada saia, use **Testar sem enviar** ([Tarefas agendadas](/guide/tasks#try-a-task-with-a-test-run)).

## Alterar uma conexão ou entrar de novo

- **Alterar** (para contas com chave ou configurações) abre a janela de novo com o que você digitou. As configurações mantêm seus valores. Os campos de chave e segredo dizem "Salvo: deixe vazio para mantê-lo": digite um novo para substituí-lo e depois clique em **Salvar**.
- **Entrar de novo** (para entradas pelo navegador) entra do zero. Quando uma conta mostra **Precisa entrar de novo**, os agentes deixam de recebê-la até você fazer isso.

Se o marketplace mudar o endereço de um serviço ou o jeito de entrar nele depois que você o conectou, a conta diz "O catálogo tem um novo endereço ou uma nova entrada para ele. Ele continua usando o antigo até você conectar de novo." Sua chave ou sua entrada nunca vai para um novo endereço até você mesmo conectar de novo.

## Desconectar uma conta

Clique em **Desconectar** (um ícone de tomada desligada no celular) e confirme. A entrada ou a chave da conta é excluída aqui, e os agentes deixam de receber suas ferramentas. Para uma entrada pelo navegador, o Hydor também avisa o serviço de que os tokens não são mais necessários, quando o serviço oferece um meio para isso.

## Escolher as contas que uma sessão usa

Toda sessão recebe as contas conectadas cujo interruptor **Todas as sessões** está ativado. Para mudar isso em uma sessão:

1. Abra o menu da sessão (⋯) → **Configurações da sessão** → **Contas conectadas**.
2. Ative ou desative contas para esta sessão. Cada uma diz como está: "Ativada, como em todas as sessões", "Desativada, como em todas as sessões", "Ativada só aqui" ou "Desativada só aqui".
3. Clique em **Concluído**.

Serviços na internet seguem a mudança na hora. Os que rodam neste computador a seguem quando o agente começar de novo. Sem nada conectado ainda, a janela oferece **Abrir Apps conectados**.

Um agente também pode ativar contas para as sessões que começam como ele: veja [Agentes](/guide/agents).

Para um novo subagente, você pode definir um prazo e permitir só ferramentas específicas de certas contas. O Hydor confere o prazo de novo quando você envia uma chamada pendente da Caixa de saída. Veja [o que os subagentes do Hydor podem fazer](/guide/research#what-hydor-subagents-can-and-cannot-do). O Hydor recusa formulários solicitados pelo serviço conectado durante a chamada.

## Como os agentes usam as contas conectadas

- Todo tipo de agente recebe uma conta conectada do mesmo jeito: Claude Code, Codex, Custom e os agentes ACP recebem suas ferramentas sob o nome curto do serviço.
- No início de uma sessão, o agente é informado de quais das suas contas estão conectadas e de que deve usá-las quando uma tarefa as envolver. Ele também pode listar o que está conectado e quais chaves estão salvas, apenas pelo nome.
- Um agente só recebe as contas que estão ativadas para a sessão dele e com a entrada feita. As entradas são renovadas em segundo plano, até para contas que nenhuma sessão está usando, para que sessões longas continuem funcionando.
- Chaves e tokens nunca vão para as configurações nem para a linha de comando de um agente. Valores de chave conhecidos são ocultados em tudo o que as ferramentas do serviço devolvem.
- Uma ferramenta em Perguntar antes avisa isso na descrição, e o agente é informado de que uma chamada a ela espera seu OK. Depois que você envia ou descarta a chamada, a sessão mostra o que aconteceu, e o agente fica sabendo com sua próxima mensagem.
- Uma tarefa agendada pode começar quando algo novo aparece em uma conta (um novo negócio, arquivo, chamado ou pagamento), ou um tempo definido antes de cada evento em um calendário conectado.
  - A cada verificação, o Hydor chama, ele mesmo e sem um modelo, uma das ferramentas da conta que apenas consulta.
  - Ele nunca chama uma que envia, altera, exclui ou paga (veja [Observar uma mudança](/guide/tasks#watch-for-a-change)).
- A caixa de pesquisa (Ctrl+K, ⌘K no Mac) também encontra suas contas conectadas.

## Adicionar um serviço ao marketplace

Qualquer pessoa pode adicionar um serviço ao marketplace, ou corrigir um, com um pull request no repositório do Hydor no GitHub. **Como adicionar um**, na parte de baixo da aba Marketplace, abre o guia para isso.

1. Escreva um pequeno arquivo JSON para o serviço na pasta `catalog/` do repositório, como o guia de lá descreve. Ele contém:
   - o nome do serviço, uma frase simples sobre o que um agente pode fazer com ele, sua categoria, ícone e cor, página inicial e documentação;
   - seu servidor (um endereço, ou um comando que roda aqui) e como ele entra (nada, uma entrada pelo navegador ou uma chave);
   - quaisquer campos que as pessoas preenchem.
2. Use o servidor MCP do próprio serviço no endereço documentado quando houver um. Um programa que roda aqui é bem-vindo quando não existe esse servidor, ou para coisas que só um servidor local pode fazer, como arquivos neste computador.
3. Não coloque chaves nem tokens no arquivo. Cada pessoa informa as suas, no cofre.
4. Execute a verificação que o guia descreve. Ela testa o arquivo contra as regras e pode perguntar ao servidor como ele responde.
5. Envie o pull request. Depois que ele for mesclado, o serviço chega ao marketplace de todos com a próxima atualização.

## Guardar chaves no cofre

Abra [a aba Chaves](/apps/connected?tab=keys). O cofre guarda chaves de API, tokens e as senhas de logins, que os agentes usam sem vê-los. Elas são criptografadas neste computador e nunca são mostradas de novo, nem aqui nem a um agente: apenas os últimos caracteres.

![A aba Chaves: cada chave com sua dica mascarada, sua nota, os hosts para os quais ela pode ir, se comandos podem usá-la e quando foi usada pela última vez](images/connections-keys.webp)

Os agentes as usam por meio das ferramentas do próprio Hydor: a ferramenta de requisição web, o navegador e, onde você permitir, comandos neste computador. O app coloca a chave por conta própria, e só onde você permitir.

Cada chave da lista mostra:

- seu nome e uma dica mascarada do valor (como “…f3a9”);
- sua nota;
- os hosts para os quais ela pode ser enviada e **em comandos** quando comandos neste computador podem usá-la (**Nenhum host permitido ainda** quando não há nenhum dos dois);
- quando foi usada pela última vez (“ainda não usada” até então) e quando foi adicionada ou teve o valor alterado pela última vez.

Sem nenhuma chave ainda, a aba informa que você pode adicionar uma aqui ou deixar que um agente peça uma.

Apps também podem precisar de chaves (a de um serviço de clima, a de um provedor de mapas): um app indica as chaves de que precisa, e você fornece cada uma na página dele, no cartão que o instala ou no cartão dele em uma sessão ([Dê a ele as chaves de que precisa](/guide/apps#give-it-the-keys-it-needs)). Elas ficam guardadas aqui, com os nomes que o app dá, com os hosts que ele indica, e a nota cita o app.

### Adicionar uma chave

1. Clique em **Adicionar uma chave**.
2. **Nome**: como os agentes a chamam, por exemplo WEATHER_API_KEY: letras maiúsculas, dígitos e sublinhados, de 2 a 64 caracteres, começando com uma letra. O que você digita é convertido para esse formato (“github token” vira GITHUB_TOKEN), e o campo avisa isso.
3. **Valor**: cole a chave. Ela precisa ter uma só linha, a menos que seja um bloco que começa com -----BEGIN (um certificado ou uma chave privada).
4. **Hosts para os quais ela pode ser enviada**: os endereços do serviço, separados por vírgulas, como api.example.com (até 20). A chave vai apenas para esses hosts e seus subdomínios, por https. Enquanto você não adicionar um, os agentes não podem usar a chave.
5. **Comandos neste computador podem usá-la** (desativado no início): ative para uma chave de que um programa daqui precise, como a senha de um banco de dados ou um token para o git. Veja [Comandos que usam uma chave](/guide/connections#commands-that-use-a-key).
6. **Nota**: para que serve a chave. Os agentes veem essa nota.
7. **Como é enviada** (opcional): por padrão, a chave vai no cabeçalho Authorization, depois de “Bearer ”. Você pode alterar:
   - o **Cabeçalho** (como X-Api-Key);
   - o que vai **Antes da chave** (nada, em outros cabeçalhos);
   - ou enviá-la **Ou como parâmetro de consulta** (como api_key).
8. Clique em **Salvar**.

![A caixa de diálogo Adicionar uma chave preenchida com uma chave fictícia: o nome, um valor oculto, o host, a opção de comandos e uma nota](images/connections-key-add.webp)

Um nome que já existe no cofre é recusado: dê um novo valor a essa chave.

### Dar um novo valor a uma chave

Clique na seta circular (**Novo valor**) ao lado da chave, cole o novo valor em **Novo valor** e clique em **Substituir**. Os hosts, a nota e a forma de envio continuam como estavam.

### Mudar para onde uma chave pode ir

Clique no lápis (**Hosts, nota e como é enviada**), altere os hosts, se comandos podem usá-la, a nota ou a forma de envio e clique em **Salvar**. O valor permanece.

### Excluir uma chave

Clique na lixeira (**Excluir**) e confirme. Os agentes não podem mais usar a chave, e o valor dela é apagado de vez. A pergunta cita primeiro os apps que a usam e os apps web que mantêm um valor próprio com esse nome (o deles permanece).

### O que os agentes podem e não podem fazer com uma chave

O que um agente pode fazer:

- Chamar um serviço com ela pelo nome. O app coloca a chave na requisição:
  - onde ela foi configurada para ir;
  - ou onde o agente escreve o nome dela entre chaves duplas (como {{GITHUB_TOKEN}}) no endereço, em um cabeçalho ou no corpo;
  - ou como o nome de usuário e a senha de um login básico.
- Digitá-la na página de login de um site, no navegador, pelo nome: apenas em um campo de uma linha, em uma página de um dos hosts da chave, por https (ou neste computador). O campo então mostra pontos, e o agente só vê que ele foi preenchido a partir do cofre.
- Entregá-la a um comando neste computador, quando você ativou **Comandos neste computador podem usá-la**, e somente depois que você permitir o comando (veja [Comandos que usam uma chave](/guide/connections#commands-that-use-a-key)).
- Alterar, em uma chamada, em qual cabeçalho ou parâmetro de consulta a chave vai.
- Ver os nomes, os hosts e as notas das chaves.

O que ele não pode fazer:

- Ver um valor. Respostas, páginas e o que os comandos imprimem voltam com a chave mascarada.
- Enviar uma chave para onde você não permitiu. Na web, a chave vai apenas para os hosts que você permitiu e seus subdomínios, somente por https, e nunca para este computador nem para a rede local dele. Um redirecionamento para um host para o qual a chave não pode ir não é seguido.

Uma senha salva com **Os agentes podem usá-la** ativado no painel **Senhas** do navegador aparece aqui como duas chaves, como `LOGIN_SHOP_EXAMPLE_USERNAME` e `LOGIN_SHOP_EXAMPLE_PASSWORD`, apenas para esse site (veja [Senhas e passkeys](/guide/web#passwords-and-passkeys)). Desativar a opção lá exclui as duas.

### Onde fica a chave do cofre

Fechar a janela do Tauri mantém o backend em execução. O host protegido sem janela passou nos testes isolados de login web normal, descriptografia de contas salvas, tarefas pausadas e recuperação após falhas. As solicitações do cofre ficam no canal privado; auxiliares genéricos de produção estão desativados. Falhas ao iniciar ou chaves ausentes mantêm o cofre bloqueado, sem criar uma chave substituta em arquivo. A transferência de todas as chaves originais e a troca real ainda precisam ser verificadas: mantenha o app original e os arquivos selados até verificar a troca sem tarefas em andamento.

Os novos arquivos de recuperação mantêm a chave atual primeiro e incluem todas as chaves antigas retidas. Para a troca para o Tauri, escolha o arquivo completo em **Vault → Import recovery key for Tauri…**. A importação confere cada chave com o cofre original e mantém seu arquivo selado intacto. Um arquivo anterior com apenas a chave atual é recusado quando as antigas são necessárias. Salve você mesmo um novo arquivo completo pelo app original quando seu backend atualizado estiver em execução; nunca compartilhe o arquivo nem seu conteúdo com um agente. Isso não autoriza a troca durante revisões em andamento.

Na prévia do Tauri, **Configurações → Navegador → Chave de recuperação** inclui o controle de armazenamento da chave do cofre e as opções de recuperação, mesmo enquanto a página do navegador pessoal não está disponível. **Salvar…** e **Usar uma chave de recuperação…** abrem diálogos nativos: nessas operações, o conteúdo passa por um canal nativo privado, nunca pela interface web ou por HTTP. Escolha um nome novo; um arquivo de recuperação existente nunca é substituído. Mudar o armazenamento ou criar uma chave nova também exige confirmação em um diálogo nativo. A recuperação de um cofre bloqueado preserva todas as chaves retidas; um arquivo incompleto é recusado antes de qualquer alteração. Esses controles não autorizam a transferência da instalação em uso.

![Recuperação no Tauri](images/connections-tauri-vault.webp)

Tudo no cofre (chaves, logins de contas conectadas, senhas salvas, assinaturas) é criptografado com a chave do cofre. No app para desktop, essa chave fica guardada no repositório de chaves do sistema: o Keychain do macOS, a proteção própria do Windows para a sua conta, ou um chaveiro do GNOME ou do KDE no Linux.

O app a entrega ao servidor dele neste computador por um canal privado, nunca em um arquivo, de modo que uma cópia da pasta de dados (um backup, um disco roubado) não abre nada sem a sua conta neste computador.

- **Mudança para lá.** Na primeira vez que o app para desktop inicia com um repositório de chaves, ele sela o arquivo da chave (vault.key) no repositório, lê de volta e confere, e só então exclui o arquivo. Depois, dá ao cofre uma chave nova, que nunca esteve no disco.
  - Um servidor iniciado sem o app para desktop (em um servidor, ou com `hydor` em um terminal) mantém a chave em vault.key, como antes.
- **Não automaticamente quando um servidor sem o app usa esta pasta de dados.** Esse servidor deixa uma marca na pasta de dados. Por 30 dias depois dela, o app deixa a chave no arquivo, pois esse servidor não conseguiria mais abrir o cofre.
  - O painel **Senhas** e as configurações informam isso em uma linha, e você ainda pode mover a chave manualmente.
- **A opção**: [Configurações → Navegador → Senhas](/settings?s=browser&find=Passwords) → **Guardar a chave do cofre no repositório de chaves do sistema**.
  - Desative para devolver a chave a vault.key (onde outros programas executados por você podem lê-la) e ative para movê-la para o repositório.
  - Quando um servidor sem o app usou a pasta recentemente, a pergunta antes avisa que esse servidor ficaria sem acesso.
- **Uma chave de recuperação.** Quando a chave está no repositório, uma barra acima da página do Navegador oferece **Salvar uma chave de recuperação…**: um pequeno arquivo de texto, salvo onde você escolher (outro disco, um gerenciador de senhas; não a pasta de dados).
  - **Agora não** guarda a oferta; ela continua abaixo da lista do painel **Senhas** e nas configurações (**Chave de recuperação** → **Salvar…**).
  - Quando o cofre recebe uma chave nova, a chave de recuperação antiga não o abre mais, e a oferta volta.

**Quando o cofre está bloqueado.** Se o repositório de chaves não devolve a chave (um chaveiro que continua bloqueado, um computador novo, um servidor iniciado sem o app depois que a chave foi movida), o Hydor nunca cria uma chave nova por conta própria.

O cofre continua bloqueado, e tudo o que o usa informa o motivo em uma linha, com a solução: a chamada de um agente com uma chave, um comando com uma chave, a digitação de um login no navegador, as contas conectadas e o painel **Senhas**.

Então:

- Desbloqueie o chaveiro e pressione **Tentar de novo** (no painel **Senhas** ou nas configurações).
- Pressione **Usar uma chave de recuperação…** e escolha o arquivo que você salvou.
- Abra o app para desktop ou desative a opção lá, no caso de um servidor iniciado sem ele.
- Em um computador sem o app, pare o Hydor e execute `hydor vault recover` em um terminal com a chave de recuperação (ele a pede ou lê o arquivo: `hydor vault recover < "Hydor recovery key.txt"`), e então inicie o Hydor de novo. Esse comando aceita apenas uma chave. Se o cofre mantiver chaves antigas, ele recusa a operação sem alterar arquivos; restaure o arquivo de recuperação completo no armazenamento de chaves protegido do app para desktop.
- Como último recurso, **Começar com uma chave nova**: o cofre abre de novo, mas o que ele guardava com a chave antiga não pode mais ser lido (chaves de agentes, logins, senhas salvas, assinaturas; o arquivo selado é separado, não excluído).

## Quando um agente pede uma chave

Os agentes são instruídos a nunca pedir que você digite uma senha, um token ou uma chave no chat. Quando uma tarefa precisa de uma chave que não está salva, o agente mostra um cartão na conversa: **O agente pede uma chave**, com o nome da chave e por que ele precisa dela (muitas vezes, onde obtê-la).

```mermaid
flowchart TD
  A[Uma tarefa precisa de uma chave] --> B{Ela está salva no cofre?}
  B -- Sim --> C[O agente é instruído a usá-la pelo nome]
  B -- Não --> D[Um cartão pede a chave a você]
  D --> E[Você a cola e clica em Salvar no cofre]
  D --> F[Você clica em Agora não]
  E --> G[O agente é avisado de que a chave está salva, nunca qual é o valor]
  F --> H[O agente é avisado de que você prefere não dar, e segue sem ela]
  C --> I[Ele chama o serviço e o app coloca a chave]
  G --> I
```

![O cartão que um agente mostra para pedir uma chave: o nome, por que ela é necessária, um campo oculto, os hosts para os quais pode ser enviada e Salvar no cofre](images/connections-key-card.webp)

1. Cole a chave no campo.
2. Confira **Enviada apenas para**: os hosts que o agente sugeriu. Altere-os se precisar. Sem um host, os agentes não podem usar a chave.
3. Clique em **Salvar no cofre**.

A chave vai direto para o cofre criptografado, nunca para a conversa. O cartão se transforma em uma nota de que a chave foi salva, e o agente recebe uma mensagem de que ela está lá (nunca qual é o valor), para que possa continuar.

- **Agora não** recusa. O agente é avisado de que você prefere não dar a chave agora, e de que deve seguir sem ela ou dizer o que mais funcionaria. O cartão então informa que você não a deu, com **Digitar mesmo assim** caso você mude de ideia.
- Enquanto um cartão espera, ele também aparece na [Caixa de entrada](/guide/inbox) como “Pede uma chave” com o nome da chave. **Abrir** leva você à sessão.
- Se uma chave com esse nome já está no cofre, o agente é instruído a usá-la, e o cartão apenas diz que ela está no cofre. Quando uma chave salva deixou de funcionar, o agente pode pedir de novo: o campo então informa que ele substitui a chave salva.
- Quando o agente precisa da chave em comandos neste computador, o cartão também tem **Comandos neste computador podem usá-la**, ativado no início.
  - Desative se preferir; o agente ainda pode usar a chave nos hosts dela.
  - Para uma chave que já está salva, o cartão mostra **O agente pede para usar uma chave em comandos**: deixe o campo vazio para manter o valor e clique em **Salvar no cofre**.

### Um login em vários campos

Para entrar em um site ou em um serviço, um agente pede tudo de uma vez: **O agente pede um login**, com um campo para cada parte, como um e-mail e uma senha, ou o endereço, o usuário e a senha de um banco de dados. Senhas e outros segredos ficam ocultos enquanto você digita; o olho os mostra.

1. Preencha os campos. Um marcado como **opcional** pode ficar vazio.
2. Confira **Enviada apenas para**: os hosts para os quais o login serve.
3. Clique em **Salvar no cofre**.

Cada segredo vai para o cofre como uma chave própria, com o nome baseado no login (uma senha do Voltaro vira VOLTARO_PASSWORD). Um campo marcado como **O agente vê esta** é um detalhe que não é secreto, como o endereço de um servidor: o agente recebe o que você digita ali, e isso não fica guardado no cofre.

Um campo que o cofre já tem informa isso: deixe-o vazio para manter o que está salvo. Depois de salvo, o cartão lista as chaves, e o agente pode entrar com elas no navegador, apenas nesses hosts, sem vê-las.

### Várias chaves em um cartão, com como obtê-las

Quando uma tarefa precisa de mais de uma chave, ou o agente pode explicar como obter uma, ele as reúne em um cartão: uma aba para cada (no celular, uma linha que se abre). Cada uma diz quem fornece a chave e por que ela é necessária, lista **Como obter** em passos numerados curtos, tem um link para a página do provedor (que abre em uma nova aba) e traz seus campos.

1. Siga os passos e cole cada valor no campo dele. Ele fica oculto enquanto você digita; o olho o mostra. A linha abaixo de um campo diz como é um valor correto e avisa quando o que você colou claramente não é isso (ela nunca impede você).
2. Clique em **Salvar** nessa aba, ou em **Pular por enquanto** onde essa opção for oferecida.
3. Passe para a próxima. As marcas nas abas indicam o que está salvo, pulado ou ainda por fazer, e o canto conta cada uma.

- Uma chave que o cofre já tem nunca é mostrada: escolha **Usar a salva em** (a data) ou **Substituir**.
- O agente é avisado quando todas as chaves necessárias estão salvas, ou quando você pressiona **Fechar sem o restante**: para cada uma, se foi salva, pulada ou deixada, e nada do valor. De uma opcional que você adicionar depois, ele também é avisado.
- Para um app que roda dentro do Hydor, os pagamentos aceitam apenas uma chave de teste (que começa com sk_test_): uma chave real é recusada ali.
- Para um app web, o cartão avisa quando o que foi colado claramente é outra coisa (uma chave publicável onde vai a secreta).
- Um campo marcado como **O agente vê esta** é informado ao agente como foi digitado, como no cartão de um login.

## Comandos que usam uma chave

Alguns trabalhos exigem uma senha ou um token em um programa neste computador: enviar para o GitHub com um token, ler um banco de dados com a senha dele, um script que chama um serviço. Para isso, os agentes têm uma ferramenta que executa um comando com chaves do cofre no ambiente dele, cada uma com o seu próprio nome. O que o comando imprime volta para o agente com as chaves mascaradas.

- Só chaves com **Comandos neste computador podem usá-la** ativado podem ir para um comando. Ative isso na caixa de diálogo do lápis da chave, ou no cartão quando um agente pedir.
- Antes de um comando assim ser executado, um cartão o mostra: **Executar um comando com** os nomes das chaves, depois o comando, com a finalidade dele.
  - **Permitir** o executa uma vez.
  - **Permitir nesta sessão** também deixa os próximos comandos desta sessão com as mesmas chaves serem executados sem perguntar, até o app reiniciar.
  - **Não** o impede, e você pode dizer ao agente o que fazer em vez disso.
- Uma sessão com acesso total executa esses comandos sem perguntar, como faz com os outros comandos. No modo Planejar, nenhum é executado.
- Um comando pode fazer qualquer coisa que um programa faz, inclusive enviar a chave para outro lugar: permita apenas comandos que você entende e ative isso só para chaves de que um programa daqui precisa.
- Um comando para após dois minutos, a menos que o agente dê mais tempo (até dez).

## Preencher um formulário que um serviço pede

Alguns serviços precisam de algo de você no meio de uma tarefa: uma data, uma escolha, um sim ou não, ou uma página para abrir. Qualquer que seja o agente que esteja trabalhando, o pedido aparece como um cartão na sessão, ao lado das aprovações do próprio agente, e na [Caixa de entrada](/guide/inbox). O título do cartão diz o que o serviço quer:

- **…pede que você preencha um formulário**: a mensagem do serviço e, depois, os campos dele, como um formulário. Clique em **Enviar**.
  - Os campos podem ser caixas de texto, textos mais longos, números, datas, um interruptor para sim ou não, e chips ou uma lista para escolher (chips dos quais você pode escolher vários, quando o serviço permite mais de um).
  - Campos obrigatórios vazios (“Necessário”) e números que não são números são marcados antes de qualquer envio.
  - Uma resposta que o serviço não pode aceitar (longa demais, não é um endereço de e-mail, poucas opções escolhidas) é recusada com o que corrigir, e o cartão continua.
- **…pede que você abra uma página**: um link. **Abrir** abre a página em uma nova aba (para aprovar algo ou entrar nela) e avisa o serviço de que você fez isso.
- **…pede para continuar**: um simples sim ou não. **Permitir** diz sim.

**Recusar** diz não. **Agora não** cancela desta vez. O cartão de um serviço espera até uma hora; se a vez do agente terminar antes, o pedido é cancelado. Servidores MCP que você configura para o Codex pedem no mesmo tipo de cartão.

## Configurar servidores MCP para Claude Code, Codex e Custom

Abra [Configurações → Agentes → Servidores MCP](/settings?s=mcp). São servidores de ferramentas que você mesmo configura, para ferramentas que o marketplace não tem ou servidores que você mesmo executa. Os do Claude Code e do Codex ficam nas configurações próprias de cada um; os do Custom são mantidos pelo Hydor, então você pode adicioná-los sem nenhum dos dois programas configurado. O Custom, o agente do próprio app, usa todos eles (veja [Custom](/guide/custom)). Novas sessões os carregam; sessões já em execução pegam as mudanças quando reiniciam.

![Configurações → Servidores MCP: os grupos Claude Code e Custom, o chip Pasta, Adicionar servidor e Verificar conexões, com dois servidores do Custom](images/connections-mcp.webp)

A página lista os servidores em três grupos, **Claude Code**, **Codex** e **Custom**, e **Adicionar servidor** fica ao lado do título da página. Um grupo do Claude Code ou do Codex que não está configurado e não tem servidores fica de fora. O chip **Pasta** no topo escolhe a pasta cujos servidores você vê, já que o Claude Code pode manter servidores para uma pasta e também para todas. O (i) ao lado do nome de cada grupo diz quando as mudanças entram em vigor.

Cada servidor mostra:

- seu nome e seu tipo: **Comando** (um programa que esta máquina executa), ou **HTTP** ou **SSE** (um servidor em um endereço; SSE é o tipo mais antigo);
- para o Claude Code, onde ele se aplica: **Todas as pastas**, **Esta pasta, só você** ou **Esta pasta, compartilhada**;
- **Desativada**, para um servidor do Codex desativado nas configurações do próprio Codex;
- no grupo **Custom**, **Do Claude Code**, **Do Codex** ou **Do arquivo .mcp.json** para um servidor que o Custom lê de lá, e **Conectado** ou **Entrar de novo** para um que entra pelo navegador;
- seu comando ou endereço, e os nomes das variáveis de ambiente, dos cabeçalhos ou da variável do token Bearer. Os valores deles ficam no servidor e nunca são mostrados;
- depois de uma verificação, como o servidor está (um selo no fim da linha dele).

### Adicionar um servidor

Clique em [Adicionar servidor](/settings?s=mcp&find=Add%20server). A caixa de diálogo **Adicionar um servidor MCP** pergunta:

- **Adicionar a**: Claude Code, Codex, Custom, ou vários deles.
  - No início, são o Claude Code e o Codex onde estiverem configurados; se não, o Custom. Um programa que não está configurado não pode ser escolhido, e a caixa de diálogo diz por quê.
  - O Custom também usa os servidores do Claude Code e do Codex, então adicione ao Custom um servidor que só ele deve ter, ou quando você não tem nenhum dos dois programas.
- **Nome**: letras, dígitos, pontos, hifens ou sublinhados, até 64, começando com uma letra ou um dígito. Os agentes mostram as ferramentas dele como o nome, uma barra e a ferramenta.
- **Digitar**: **Comando**, **HTTP** ou **SSE**. O Codex não oferece suporte a SSE, então escolher SSE deixa o Codex de fora.
- Para um comando:
  - **Comando**: a linha de comando inteira, como `npx -y @modelcontextprotocol/server-github`. Ele é executado nesta máquina quando uma sessão começa. Coloque entre aspas os argumentos que contêm espaços. Um ~ no início de um argumento significa a sua pasta pessoal.
  - **Ambiente**: um CHAVE=valor por linha (linhas que começam com # são ignoradas). Os valores vão para os arquivos de configuração dos agentes (para o Custom, um arquivo que o Hydor mantém neste computador) e nunca são mostrados aqui de novo.
- Para HTTP ou SSE:
  - **URL**: o endereço do servidor, começando com http:// ou https://.
  - **Cabeçalhos** (para Claude Code e Custom): um “Nome: valor” por linha, para servidores que aceitam uma chave de API. Servidores que usam um login no navegador (OAuth) não precisam de nenhum: entre pela lista depois de adicionar.
  - **Variável do token Bearer** (para o Codex, opcional): o nome de uma variável de ambiente cujo valor o Codex envia como token Bearer.
- **Onde o Claude Code o usa** (**Onde é usado** quando só o Claude Code está escolhido):

| Escolha | Quem recebe o servidor |
| --- | --- |
| **Todas as pastas** | Toda sessão do Claude Code nesta máquina. É o padrão. |
| **Esta pasta** | Só as sessões na pasta escolhida no topo, mantido nas suas próprias configurações do Claude Code. |
| **.mcp.json compartilhado** | Salvo em um arquivo .mcp.json nessa pasta, para que todos que trabalham no repositório o recebam. |

Os servidores do Codex e do Custom sempre se aplicam a todas as pastas.

Clique em **Adicionar servidor** na caixa de diálogo. O Hydor o adiciona ao Claude Code e ao Codex pelo comando próprio de cada programa, para que as configurações deles fiquem do jeito que esperam, e mantém o do Custom por conta própria.

Se um agente recusar, a caixa de diálogo mostra que ele não adicionou o servidor, com o que o agente disse. Corrija o que estiver errado e clique em **Adicionar servidor** de novo: só os agentes que falharam são tentados. Um servidor com o mesmo nome de um que o Custom já lê do Claude Code ou do Codex substitui esse para o Custom.

Para alterar um dos servidores do Custom, abra o menu **⋯** dele e escolha **Editar**. Variáveis e cabeçalhos são listados com valores vazios: deixe um vazio para manter o valor salvo, ou exclua a linha dele para removê-lo. Se você mudar o comando, ou o site do endereço, informe os valores de novo.

### Verificar quais servidores se conectam

[Verificar conexões](/settings?s=mcp&find=Check%20connections), no fim do título de um grupo, inicia cada servidor do jeito que uma nova sessão faria e mostra como cada um se saiu. No grupo **Custom**, ele verifica tudo que o Custom carrega, então os servidores que ele lê do Claude Code, do Codex e do .mcp.json da pasta também são listados ali depois de uma verificação.

| Diz | O que significa |
| --- | --- |
| **Conectado** | Funciona, com o número de ferramentas dele. |
| **Precisa de login** | Para o Custom, um servidor que pede um login no navegador (OAuth). |
| **Entrar de novo** | Para o Custom, um login terminou e não pôde ser renovado. |
| **Ainda conectando** | Ainda não respondeu. |
| **Falhou** | Não funcionou, com o motivo (“The server did not start or did not answer.” quando não há nenhum). |
| **Desativada** | Está desativado. |

Nenhum modelo é usado. Pode levar até um ou dois minutos. Para o Claude Code, a verificação é executada na pasta escolhida no topo, então os servidores próprios dessa pasta contam.

### Entrar em um servidor

Um servidor em um endereço que usa OAuth para entrar precisa de login uma vez.

Para o **Claude Code** e o **Codex**, clique em **Entrar** (mostrado quando uma verificação diz que precisa de login), ou abra o menu **⋯** do servidor e escolha **Entrar (OAuth) em um terminal**. Um terminal abre no app, executando o login próprio do programa para esse servidor: siga os passos dele ali.

Com mais de uma conta do Claude Code, as sessões em uma conta que você adicionou também recebem os servidores que você adicionou ao Claude Code (para todas as pastas e para a pasta da sessão). Mas um servidor em que você entra pelo navegador precisa desse login para cada conta.

Para o **Custom** (servidores HTTP, os próprios dele e os que ele lê dos programas), clique em **Entrar** e depois em **Entrar** na caixa de diálogo. Você entra na página do próprio serviço, em uma janela pequena (no celular, ela fica na própria aba), do mesmo jeito que as [contas conectadas](#services-you-sign-in-to-in-the-browser).

- A maioria dos servidores deixa o Hydor se registrar sozinho. Quando um não deixa, a caixa de diálogo pede um ID de cliente que você cria nas configurações de desenvolvedor do serviço e mostra o endereço de retorno para informar a ele.
- Os tokens ficam criptografados no cofre, são enviados só para esse servidor e são renovados automaticamente, então o Custom nunca os vê.
- **Entrar de novo** aparece só quando a renovação falha. **Sair**, no menu **⋯**, esquece o login.

### Remover um servidor

Abra o menu **⋯** do servidor, escolha **Remover** e confirme com **Remover**. O agente deixa de carregá-lo. Sessões já em execução o mantêm até reiniciarem. Remover um dos servidores do Custom também esquece o login dele, se nenhum outro servidor usar esse endereço.

## Adicionar plugins ao Claude Code

O Claude Code tem plugins próprios: complementos que reúnem habilidades, comandos, agentes, hooks e servidores MCP, vindos de marketplaces (catálogos de plugins, mantidos em um repositório do GitHub, em outro repositório git ou em uma pasta). Eles funcionam só para o Claude Code. Ficam na aba **Claude Code** de [Configurações → Agentes → Plugins](/settings?s=plugins&find=Claude%20Code); os plugins próprios do Codex ficam na aba **Codex** dele. Os plugins para todos os agentes ficam na aba **Todos os agentes**: veja [Plugins](/guide/plugins).

### Plugins instalados

**Instalado** lista os plugins do Claude Code nesta máquina. Novas sessões do Claude Code os carregam. Cada um mostra seu nome, seu marketplace, sua versão e o que faz.

- O interruptor desativa ou ativa um plugin sem removê-lo.
- O menu **⋯** dele tem **Desinstalar**, depois que você confirma. Novas sessões do Claude Code deixam de carregar as habilidades, os comandos e os servidores dele.

### Encontrar e instalar um plugin

**Procurar** lista todos os plugins que você pode instalar dos seus marketplaces, os mais instalados primeiro, com quantas instalações cada um tem. **Buscar plugins** reduz a lista. Ela mostra 40 por vez: **Mostrar mais** adiciona mais 40.

Clique em **Instalar** e confirme. O plugin é instalado para todas as sessões do Claude Code. Plugins podem adicionar hooks e servidores que executam comandos nesta máquina, então instale apenas plugins em que você confia.

O Hydor pede ao Claude Code a lista de plugins no máximo a cada 10 minutos, e de novo depois de cada mudança. A primeira vez pode demorar um pouco.

### Marketplaces de plugins

**Marketplaces** lista os catálogos de onde o Claude Code instala plugins.

- Para adicionar um, clique em **Adicionar** no título do grupo, digite um owner/repo do GitHub, uma URL git ou uma pasta na caixa de diálogo e clique em **Adicionar**.
- Para remover um, clique na lixeira na linha dele e confirme. Os plugins instalados a partir dele também são desinstalados.

## Peça a um agente

Os agentes podem fazer isto por você, com o seu OK em um cartão. Eles nunca digitam o valor de uma chave no app: para uma chave ou um login, mostram o cartão onde você o informa.

- “Teste minha conexão com o Unity e leia os erros mais recentes do console.”
- “Quais contas estão conectadas? Teste o Notion e me diga se funciona.”
- “Encontre os e-mails não lidos desta semana do meu locador e resuma.”
- “Escreva um rascunho de resposta ao último e-mail da Anna dizendo que posso me encontrar na quinta e salve na minha pasta de Rascunhos.”
- “Salve os anexos das faturas que recebi neste mês nesta pasta.”
- “Conecte o Context7 para que os agentes possam consultar a documentação de bibliotecas.”
- “Desative o Gmail para todas as sessões, mas mantenha ativado nesta.”
- “Mostre as ferramentas do Notion e desative as que excluem páginas.”
- “Defina as ferramentas do Gmail que enviam ou excluem como Perguntar antes, e deixe o resto ativado.”
- “Deixe um subagente usar só a busca de e-mails por 15 minutos e depois retire o acesso.”
- “Adicione um servidor MCP para o Claude Code e o Codex que execute npx -y @modelcontextprotocol/server-memory e depois verifique se ele se conecta.”
- “Adicione ao Custom o servidor MCP HTTP em https://mcp.example.com/mcp e me avise quando eu precisar apertar Entrar.”
- “Mostre os plugins do Claude Code mais instalados e depois instale o que eu escolher.”
- “Entre na minha conta da Voltaro e baixe as faturas deste ano nesta pasta.” (Na primeira vez, ele pede o login em um cartão.)
- “Envie este branch para o GitHub com o token do cofre.”
- “Peça-me as chaves de que a minha loja precisa, todas em um só cartão, e me diga como obter cada uma.”
- “Meu cofre diz que está bloqueado. O que posso fazer?” (ele lê para você a linha e as saídas possíveis; apertá-las é com você, em **Configurações → Navegador → Senhas**)
- “Use meu login salvo do site da biblioteca para renovar meus livros.” (só depois que você ativar **Os agentes podem usá-la** para ele no painel **Senhas**)
- "Ajude-me a concluir a entrada de uma conexão no Tauri; eu autorizarei o acesso no meu navegador."

- "O backend pode manter minhas contas conectadas desbloqueadas sem uma janela do Tauri?" (verifique o auxiliar nativo e a preparação de todas as chaves; nunca leia nem exporte chaves de recuperação)
- “Onde estão os controles de recuperação do Tauri? Explique os passos que devo fazer, sem ler nem exportar minha chave de recuperação.”
