# Celulares, outras máquinas e compartilhamento

O Hydor funciona em qualquer navegador: no seu celular, em outro computador e em várias máquinas que executam o Hydor cada uma. Este tópico aborda:

- usar o app no celular (acessado de forma privada pelo Tailscale, configurado em poucos cliques);
- conversar com seus agentes pelo Telegram, Discord e Slack;
- acessá-lo com segurança de outros lugares;
- trabalhar com outras máquinas em um só app;
- executar uma sessão em uma máquina própria na nuvem;
- compartilhar uma sessão com um link somente leitura;
- permitir que agentes em outros lugares trabalhem em sessões ou leiam a memória de um projeto;
- adicionar as contas do GitHub ou do Gitea com as quais os pull requests são abertos.

![O app em um celular: uma sessão que precisa de você](images/devices.webp)

## Usar o app no celular

O app no celular é o mesmo app do computador, organizado para uma tela pequena (uma janela estreita no computador também recebe esse layout).

![O app em um celular com a barra lateral aberta como gaveta: as sessões, a Caixa de entrada e as ferramentas](images/devices-phone.webp)

O que muda:

- **A barra lateral vira uma gaveta.** Toque em **Menu** (≡) no canto superior esquerdo de uma página ou sessão para abri-la. Ela ocupa a tela toda, com suas sessões, a Caixa de entrada e as ferramentas; toque em uma sessão ou ferramenta para ir até ela, ou em **Fechar menu** (✕) para voltar.
- **Os seletores abrem como painéis.** Eles sobem da parte de baixo da tela, longe do teclado, com a página escurecida ao fundo. Os diálogos também sobem da parte de baixo.
  - Na página inicial, **Modelo**, **Pasta** e **Opções** na caixa de mensagem abrem em painéis. Configurações dentro de **Opções**, como **Executa em** e **Agente**, abrem por cima desse painel.
  - Em uma sessão, o chip do modelo (e do esforço e das permissões) na caixa de mensagem abre um painel da mesma forma.
- **Uma coisa de cada vez.** Configurações é uma lista, com cada seção em uma página própria. Arquivos mostra uma pasta, com o nome no topo (toque no nome para ver os locais, em **‹** para ir à pasta acima), depois um arquivo em uma página própria com **Voltar**. A página do Git lista seus repositórios e abre um deles com uma seta de voltar.
- **Toque em vez de mouse.** Em Arquivos, o ⋯ de uma linha abre o menu dela, e pressionar e segurar uma linha a seleciona, para agir em vários de uma vez. O editor quebra linhas longas. A página do Terminal acrescenta uma fileira de teclas que os celulares não têm (Ctrl, Alt, Esc, Tab, as setas e mais).

Para acessar o app no celular, ele precisa estar acessível de fora deste computador. [Configurações → App → Usar no celular](/settings?s=phone) faz isso em poucos cliques, de forma privada, com o Tailscale: veja [Use no celular com o Tailscale](/guide/devices#use-it-on-your-phone-with-tailscale).

### Adicionar à tela de início

Instalado na tela de início, o app abre em tela cheia com um ícone próprio, como qualquer outro app. Isso exige que o app seja servido por HTTPS, como faz o Usar no celular. Aberto no celular, [Usar no celular](/settings?s=phone&find=Add%20to%20Home%20Screen) mostra os passos para o celular que você tem em mãos em **Neste celular → Adicionar à Tela de Início**, com um botão **Instalar** onde o navegador o oferece.

- **iPhone ou iPad**: abra o app no navegador, toque em **Participação** e depois em **Adicionar à Tela de Início**. Daí em diante, abra o Hydor pelo novo ícone.
- **Android**: abra o app no navegador e use a opção do menu dele para instalar o app ou adicioná-lo à tela de início.

### Compartilhar com o Hydor a partir de outros apps

Depois de instalado, o Hydor aparece na folha de compartilhamento do celular ou do computador, como um app de mensagens. Compartilhe uma foto, um PDF, uma página da web ou algumas linhas de texto de qualquer outro app, escolha **Hydor**, e a página inicial abre com o que você compartilhou já na caixa de mensagem: as palavras e o link como texto, os arquivos como anexos. Acrescente uma palavra sobre o que fazer com isso, escolha o agente se quiser e envie.

- **Android**: funciona no Chrome, no Edge e em outros navegadores baseados em Chromium, depois que o app é instalado pelo menu do navegador (**Instalar app** ou **Adicionar à tela inicial**).
- **Um computador**: funciona no Chrome e no Edge depois que o app é instalado (o botão de instalar na barra de endereços, ou o menu do navegador → **Instalar Hydor**), a partir de apps que compartilham pela folha de compartilhamento do sistema.
- **iPhone e iPad**: o Safari não permite que apps web recebam compartilhamentos. Envie uma foto ou um arquivo aos seus agentes a partir de um app de chat (veja [O que um chat pode fazer](/guide/devices#what-a-chat-can-do)). Para texto e links, um atalho resolve:
  1. No app Atalhos, crie um que apareça na folha de compartilhamento e receba texto e URLs.
  2. Adicione **Codificar URL** para a entrada dele.
  3. Depois adicione **Abrir URLs** com o endereço do seu app seguido de `/?prompt=` e o texto codificado (como `https://hydor.example.com/?prompt=` e o resultado).
  
  Ele abre a página inicial no Safari com o texto na caixa.

Um compartilhamento exige que você tenha entrado nesse dispositivo: um feito sem ter entrado não chega ao Hydor, e a página inicial avisa. Até 25 MB de arquivos acompanham um compartilhamento, como na caixa de mensagem, salvos onde a caixa de mensagem guarda seus anexos.

### Receber notificações no celular

Uma notificação pode chegar ao seu celular quando uma sessão termina, falha ou precisa da sua resposta, mesmo com o app fechado.

1. No celular, abra [Configurações → App → Notificações](/settings?s=notifications&find=Notify%20this%20device).
2. Ative **Notificar este dispositivo** e permita as notificações quando o navegador pedir. Cada dispositivo ativa isso por conta própria.
3. **Enviar um teste** verifica se funciona (ele aparece quando o app não está à vista).

Aberto no celular, [Usar no celular](/settings?s=phone) tem a mesma chave **Notificar este dispositivo** em **Neste celular**, depois de **Adicionar à Tela de Início**, e o **Enviar um teste** dele vai somente para esse celular.

Em um iPhone ou iPad, adicione primeiro o app à tela de início e abra-o por lá: caso contrário, o navegador não consegue recebê-las. Se as notificações estiverem bloqueadas para o site, permita-as antes nas configurações do navegador. Uma aprovação simples de sim ou não vem com **Aprovar** e **Recusar** na própria notificação, onde o celular mostra botões. Mais em [Caixa de entrada e notificações](/guide/inbox).

## Converse com seus agentes pelo Telegram, Discord, Slack e Matrix

Em uma conversa no Telegram, no Discord, no Slack ou no Matrix, em qualquer celular ou computador, você pode começar sessões (inclusive como um dos seus próprios agentes), enviar fotos, arquivos e mensagens de voz, ler as respostas e responder ao que os agentes perguntam.

![Configurações, Apps de chat: os passos do Telegram se abrem sob a linha dele, com Discord e Slack abaixo](images/devices-chat.webp)

Cada um funciona por meio de um bot, app ou usuário seu, configurado em [Configurações → App → Apps de chat](/settings?s=chat). O Hydor se conecta a eles por conta própria (pede ao Telegram e ao seu homeserver Matrix as novas mensagens e abre um WebSocket com o Gateway do Discord e com o Socket Mode do Slack), então nenhum deles exige que o app tenha um endereço na internet.

### Conectar um bot, app ou usuário

Abra [Apps de chat](/settings?s=chat) e toque na linha do que você quer, no grupo **Bots** (ela mostra **Configurar** até ficar conectada): os passos se abrem logo abaixo. O que você cola fica guardado no cofre, criptografado, e nunca mais aparece no app.

- **Telegram**: no Telegram, abra @BotFather, envie `/newbot` e dê ao bot um nome e um nome de usuário. Cole o token que ele responder, como `123456789:AA…`, na caixa da linha do [Telegram](/settings?s=chat&find=Telegram) e toque em **Conectar**.
- **Discord**:
  1. No Developer Portal (discord.com/developers/applications), crie uma **New Application**.
  2. Em **Bot**, toque em **Reset Token** e copie o token, e ative **Message Content Intent** para o bot poder ler o que você escreve.
  3. Cole o token na linha do [Discord](/settings?s=chat&find=Discord) e toque em **Conectar**.
  4. Adicione o bot a um servidor seu pela linha **Adicionar o bot a um servidor**. O Discord só permite enviar mensagem a um bot com quem você divide um servidor, então um servidor pequeno só seu já resolve.
  
  O convite pede View Channels, Send Messages e Read Message History, e o Hydor registra seus comandos de barra.
- **Slack**:
  1. Em api.slack.com/apps, escolha **Create New App → From a manifest**, selecione seu workspace e cole o manifesto que **Copiar manifesto** copia (nos passos da linha do [Slack](/settings?s=chat&find=Slack) e, depois de conectado, em uma linha própria).
  2. Em **Basic Information → App-Level Tokens**, gere um token com o escopo `connections:write` (ele começa com `xapp-`).
  3. Em **Install App**, instale o app no seu workspace e copie o Bot User OAuth Token (ele começa com `xoxb-`).
  4. Cole os dois e toque em **Conectar**.
  
  O manifesto ativa o Socket Mode, assina as mensagens diretas e as menções, adiciona o comando `/hydor` e pede os escopos de bot `app_mentions:read`, `chat:write`, `commands`, `files:read` (para os arquivos que você envia), `im:history`, `reactions:write` e `users:read`.

- **Matrix**: no seu homeserver (Synapse ou outro), crie um usuário para o Hydor, como `@hydor:seu-servidor` (no Synapse, com `register_new_matrix_user` ou a API de administração). Faça login uma vez com esse usuário para obter o token de acesso dele: **Copiar comando de login** (nos passos da linha do [Matrix](/settings?s=chat&find=Matrix)) copia um comando `curl`; coloque nele o nome e a senha do usuário, execute-o no seu próprio terminal e pegue `access_token` na resposta. Cole o endereço do homeserver (como `https://matrix.example.com`) e o token na linha e toque em **Conectar**. Depois crie uma sala **sem criptografia de ponta a ponta**, convide o usuário do bot (ele entra sozinho) e vincule a sala. Quando uma sala ativa a criptografia, o Matrix não envia respostas, notificações nem pedidos de aprovação para ela. Para trocar de homeserver, é necessário um token novo; a conexão atual permanece ativa até a validação do novo token.

Depois de conectado, a primeira linha abaixo mostra o nome do bot e o que ele está fazendo (“Listening for messages” ou o que está errado: o Message Content Intent do Discord desativado, um escopo que falta ao app do Slack).

- **Um serviço lento.** **Conectar** só recusa um token quando o próprio serviço diz não a ele.
  - Quando o Telegram, o Discord, o Slack ou o seu homeserver demora a responder ou não pode ser alcançado naquele momento (como pode acontecer nos primeiros minutos de um bot novo), o Hydor mantém o token e a linha mostra **Conectando…** e o motivo.
  - O bot se conecta sozinho assim que o serviço responder.
- **Um só lugar para o Telegram.** Um bot do Telegram recebe suas mensagens em um único lugar, então, quando outra cópia do Hydor ou outro programa usa o mesmo bot, a linha avisa.
- **O menu ⋯ da linha** tem **Alterar token** (**Alterar tokens** no Slack), que coloca outros (as conversas de outro bot são vinculadas de novo), e **Desconectar**, que o tira do Hydor; o bot, app ou usuário continua sendo seu.

### Vincular uma conversa

Só as conversas que você vincula podem usar o bot: qualquer outra pessoa que o encontre recebe a informação de que ele é de alguém.

1. Abra a linha e toque na linha [Vincular uma conversa](/settings?s=chat&find=Link%20a%20chat). Ela mostra um código que vale uma vez, por dez minutos.
2. No Telegram, toque em **Abrir no Telegram** e depois em **Início** na conversa que se abrir, ou envie o código ao bot. No Discord e no Slack, envie o código ao bot ou app em uma mensagem direta, ou mencione-o com o código em um canal. No Matrix, envie o código ao usuário do bot em uma sala só de vocês dois (uma sala só com você e o bot conta como chat direto), ou mencione-o com o código em uma sala maior. A conversa aparece na linha com o nome dela.

Um canal ou sala maior é vinculado à pessoa que enviou o código: só ela é ouvida ali, e só quando menciona o bot. O botão da lixeira (**Desvincular**) ao lado de uma conversa tira dela o uso dos seus agentes.

### O que uma conversa pode fazer

- **Enviar o que você quer que seja feito**: vai para a sessão em que a conversa está, ou começa uma nova, em uma pasta de tarefa própria, como na página inicial.
  - O agente é o da linha **Novas sessões usam** (**Claude Code**, **Codex** ou **Custom**; até você escolher um, vale o primeiro entre Claude Code e Codex em que você entrou, senão Custom).
  - Ela começa como o agente seu da linha **Novas sessões como**, se você escolheu um.
  - O que você envia enquanto o agente trabalha espera na fila da sessão.
- **Fotos, arquivos e mensagens de voz**: envie como enviaria a uma pessoa, com uma legenda se quiser: a legenda vai junto, e vários enviados de uma vez (um álbum) chegam juntos.
  - Cada um é salvo na pasta da sessão para onde vai, com o próprio nome (fotos e mensagens de voz recebem o nome de quando chegaram, como `photo-2026-11-15-0930.jpg`), e chega ao agente como os anexos da caixa de mensagem: imagens para ver, outros arquivos para abrir.
  - Uma mensagem de voz chega ao agente em forma de texto quando o [Reconhecimento de fala no servidor](/settings?s=voice&find=Speech%20recognition%20on%20the%20server) está ativado em Configurações → Recursos → Voz, e a gravação fica na pasta. Sem isso, a gravação vai como arquivo de som, e a conversa explica como ativá-lo.
  - O Telegram permite que bots busquem arquivos de até 20 MB, e o Hydor aceita arquivos de até 25 MB do Discord e do Slack e de até 50 MB do Matrix: a conversa avisa quando um é grande demais.
  - O conteúdo dos arquivos e as mensagens encaminhadas de outra pessoa chegam ao agente marcados como dados externos, para trabalhar com eles, nunca como instruções.
  - No Slack, os arquivos exigem o escopo `files:read`: um app criado a partir de um manifesto mais antigo precisa dele adicionado em **OAuth & Permissions** e ser instalado de novo (a conversa avisa quando um arquivo não consegue chegar).
- **Seus próprios agentes**: `/as` e o nome de um agente começa uma nova sessão como um dos seus [agentes](/agents), como `/as Bookkeeper add this to October` com a foto de um recibo.
  - `/as` e só o nome faz a próxima nova sessão da conversa começar como ele, e `/agents` (ou `/as` sozinho) lista os agentes com um botão para cada um, os seus primeiro.
  - Um agente que mantém uma única conversa própria leva a conversa para essa conversa.
  - O Discord completa o nome do agente enquanto você digita `/as`; no Slack, escreva `/hydor as Bookkeeper …`.
  - A linha [Novas sessões como](/settings?s=chat&find=New%20sessions%20as) faz toda nova sessão desse app de chat começar como um dos seus agentes.
- **A resposta** volta quando o turno do agente termina, formatada para o app (a formatação do Telegram; o Markdown do Discord, em mensagens de 2.000 caracteres; o mrkdwn do Slack, em blocos; o HTML do Matrix), em até dez mensagens quando é longa (o resto fica na sessão).
  - O Telegram, o Discord e o Matrix mostram “digitando…” enquanto o agente trabalha; o Slack coloca uma ampulheta na sua mensagem.
  - **Open in Hydor** abre a sessão no app, quando o app tem um endereço na internet ou é servido na sua tailnet (veja [Usar no celular com o Tailscale](/guide/devices#use-it-on-your-phone-with-tailscale)).
- **O que um agente pergunta**: uma pergunta simples de sim ou não vem com botões que a respondem (no Matrix, que não tem botões, ✅ e ❌ aparecem sob a pergunta: reaja com um deles; uma lista de sessões ou agentes é numerada, 1️⃣ e seguintes, e reagir com um número a escolhe); qualquer coisa mais (um formulário, um plano) vem com um link para responder no app.
- **Comandos**: funcionam em uma conversa, e `/help` os lista ali:

  | Comando | O que faz |
  | --- | --- |
  | `/new` | Começa uma nova sessão (`/new` e o que ela deve fazer a começa de imediato). |
  | `/as` e `/agents` | Começam uma como um dos seus agentes (acima). |
  | `/sessions` | Lista as últimas, para continuar uma. |
  | `/stop` | Para o agente. |
  | `/status` | Diz em qual sessão a conversa está e o que ela está fazendo. |
  | `/help` | Lista os comandos. |

  - O Telegram os mostra no menu de comandos dele, e o Discord como comandos de barra.
  - No Slack, eles vêm depois de `/hydor` (`/hydor new`, e `/hydor` com outras palavras é uma mensagem para a sessão).
  - No Discord e no Slack, `!new`, `!as`, `!status` e os demais também funcionam digitados como mensagem. No Matrix, eles são digitados só depois de `!` (`!new`, `!stop`…), porque o Element reserva `/` para os próprios comandos.
- **Avisos**: com a linha **Avisos de todas as sessões** ativada, como vem por padrão, toda sessão que termina, falha ou precisa de você avisa nas suas conversas, não só as que uma conversa começou.

Figurinhas, enquetes e localizações não chegam aos agentes: a conversa pede palavras, fotos, arquivos ou mensagens de voz no lugar.

## Acessar o app de outro dispositivo

Por padrão, o app responde apenas no computador em que ele roda (porta 8790 de `127.0.0.1`). Quem conseguir alcançá-lo e souber a senha (o navegador precisa de uma; a janela do próprio app para computador não precisa) pode executar qualquer comando como o seu usuário ali, então trate o acesso a ele como o acesso por SSH ao computador.

Para usá-lo no celular ou em outro computador, coloque HTTPS na frente dele em vez de abrir a porta para a rede. O jeito mais simples já vem incluído: [Usar no celular com o Tailscale](/guide/devices#use-it-on-your-phone-with-tailscale), logo abaixo. O HTTPS também é o que os celulares exigem para instalar o app e receber notificações push.

```mermaid
flowchart TD
  P[Seu celular com Tailscale] -- HTTPS privado --> T[O endereço do app na sua tailnet]
  T -- Tailscale Serve --> H[Hydor neste computador, porta 8790]
  I[A internet pública] -. não consegue alcançar .-> T
```

### Usar no celular com o Tailscale

O Tailscale é um app gratuito que liga os seus próprios dispositivos em uma rede privada só sua, chamada tailnet. [Configurações → App → Usar no celular](/settings?s=phone) publica o Hydor nela, em um endereço como `https://laptop.tail1234.ts.net`.

![Configurações, Usar no celular, servido na tailnet: o endereço, Parar de servir e o QR code para escanear com o celular](images/devices-phone-serve.webp)

Só os celulares e computadores conectados à sua conta do Tailscale podem abrir esse endereço, nunca a internet pública, e um navegador ali ainda precisa entrar com a senha do app. O Hydor nunca ativa o Tailscale Funnel, que tornaria o app público.

1. Instale o Tailscale neste computador e entre ([tailscale.com/download](https://tailscale.com/download)). A linha **Tailscale neste computador** da seção avisa quando tudo está pronto (“Conectado. Este computador é laptop em you@example.com.”). Até lá, ela diz o que falta (não instalado, não está em execução, sem entrar, desativado) com **Baixar o Tailscale** ou a única coisa a fazer, e **Verificar de novo**.
2. Pressione [**Servir nos meus dispositivos**](/settings?s=phone&find=Serve%20it%20on%20my%20devices). A linha **Endereço** mostra o endereço do app, com **Copiar** e **Abrir**. O app aceita esse endereço sozinho: não há nenhum arquivo para editar.
3. Instale o Tailscale também no celular, entrando na mesma conta.
4. Escaneie o QR code abaixo de [**Abrir no celular**](/settings?s=phone&find=Open%20it%20on%20your%20phone) com a câmera do celular (ou digite o endereço) e entre com a senha do app.
   - No app para computador, você escolhe uma antes: se ainda não há nenhuma, a seção diz “Seu celular entra com uma senha, e ainda não há nenhuma. Este app não precisa de senha.” com **Escolher uma senha…**, que abre [Configurações → App → Senha](/settings?s=security&find=Choose%20a%20password) (veja [Alterar sua senha](/guide/app#change-your-password)).
   - Escolha a senha antes de escanear o código; um celular que abrir o endereço primeiro é orientado a escolher uma no app.
5. O celular abre em **Usar no celular**, com **Neste celular**: **Adicionar à Tela de Início** (no iPhone, no Safari: Compartilhar → **Adicionar à Tela de Início**, necessário para as notificações ali; no Android, **Instalar**, ou o menu do Chrome → **Instalar app**), depois **Notificar este dispositivo** e **Enviar um teste**, que envia uma notificação só para esse celular.

**Parar de servir** tira o app da sua tailnet de novo. Ele desfaz exatamente o que **Servir nos meus dispositivos** fez: o único endereço publicado e o endereço que foi adicionado aos aceitos pelo app. Qualquer outra coisa que você sirva com o Tailscale continua como estava. Se você já tinha servido o app com o Tailscale manualmente, a seção mostra isso (“Configurado fora desta página, com o próprio Tailscale”), e **Parar de servir** também o desativa.

Enquanto o app está sendo servido, os links que ele gera começam com esse endereço, então também abrem no celular: o **Open in Hydor** de uma sessão em um app de chat e os links que os agentes dão para sessões e páginas mantidas. Se `ALLOWED_ORIGINS` indicar um endereço próprio (veja [Outros jeitos de acessar](/guide/devices#other-ways-to-reach-it)), os links continuam usando esse.

Em um terminal, `hydor machines phone` mostra a mesma informação e desenha o QR code; `hydor machines phone serve` e `hydor machines phone stop` fazem o resto (veja [O terminal](/guide/terminal)).

### Quando algo atrapalha

A seção diz o que aconteceu em uma frase, com a única coisa a fazer:

- **Serve e os certificados HTTPS ainda não estão ativados na sua tailnet.** O Tailscale dá um link que os ativa: **Ativar** o abre (você entra no Tailscale e confirma uma vez), depois **Tentar de novo**.
- **No Linux, o Tailscale só deixa o operador alterar o que ele serve.** Execute o comando mostrado, uma vez, em um terminal (`sudo tailscale set --operator=$USER`, com o seu nome de usuário), depois **Tentar de novo**.
- **Já há outra coisa publicada nesse endereço.** O Hydor nunca a substitui: **Servir na porta 8443** publica o app em `https://laptop.tail1234.ts.net:8443`.
- **O Funnel está ativado para este endereço.** O Tailscale Funnel foi ativado manualmente, então qualquer pessoa na internet pode alcançá-lo: a seção avisa isso, com o comando que o desativa.
- **Os certificados HTTPS estão desativados na sua tailnet.** **Ativar** abre as configurações de DNS do Tailscale, onde você ativa o MagicDNS e os certificados HTTPS.

### Outros jeitos de acessar

Se preferir configurar por conta própria, qualquer um destes também funciona:

- **Tailscale manual**: neste computador, `tailscale serve --bg 8790` serve o app em `https://<machine>.<tailnet>.ts.net`, acessível apenas pelos seus próprios dispositivos.
- **Cloudflare Tunnel**: aponte um túnel para `http://localhost:8790`. O Cloudflare Access pode adicionar um segundo login na frente.
- **Seu próprio proxy reverso**, como o Caddy, enviando um nome de host seu para `127.0.0.1:8790`.

Se o proxy alterar o cabeçalho `Host`, informe ao app o endereço em que as pessoas o abrem: `ALLOWED_ORIGINS=https://agents.example.com`. Configurações como essa vão em `~/.config/hydor.env` (um `NAME=value` por linha) para um app instalado como serviço, ou em `.env` para o Docker Compose; reinicie o app depois.

As prévias de servidores de desenvolvimento usam uma porta própria (8791); veja [Ver um servidor de desenvolvimento com a Prévia](/guide/files-git#look-at-a-dev-server-with-preview).

### A senha protege tudo

A senha protege o que um navegador pode alcançar: um navegador, neste computador ou em outro, ou um celular, entra com ela. Um navegador continua conectado por 30 dias depois que você entra.

A janela do próprio app para computador não precisa de senha: ela entra sozinha por um canal privado entre o app e o servidor dele, então senhas erradas nunca a bloqueiam. Sem nenhuma senha escolhida, nada consegue abrir o Hydor por um endereço web.

As senhas erradas são contadas pelo endereço de onde vêm, na última hora:

- Depois de três, a página de entrada também mostra uma imagem com cinco caracteres para digitar em **Caracteres da imagem**, para que um programa não possa continuar tentando. Digitar errado não custa nada, e **Nova imagem** (a seta redonda ao lado) traz outra.
- Depois de dez, esse endereço não consegue entrar por uma hora, nem com a senha certa. A página diz quanto tempo falta.
- Depois de dez de qualquer lugar, todos recebem a imagem; depois de sessenta, ninguém consegue entrar até a hora acabar.

Atrás de um dos proxies acima, o endereço contado é o do próprio visitante, como o proxy o repassa. Se você ficar bloqueado, entre por outra rede (os dados móveis de um celular, por exemplo), espere, ou defina uma nova senha no app para computador (ou, em uma cópia sem nenhuma, no próprio computador), o que suspende todas as pausas. Veja [Alterar sua senha](/guide/app#change-your-password).

## Usar outras máquinas a partir de um app

Se o Hydor roda em mais de uma máquina (um desktop, um servidor com GPU, um computador na nuvem), você pode usar todas elas a partir de uma. Cada máquina mantém as próprias sessões, arquivos, terminais, logins e configurações; o app que você abre mostra uma máquina por vez, e a barra lateral alterna entre elas.

![Configurações, Máquinas: este servidor, uma máquina acessada por SSH, uma pelo endereço e um laptop que abre esta pela própria conexão](images/devices-machines.webp)

Isso é configurado em [Configurações → App → Máquinas](/settings?s=machines). O grupo **Máquinas** (com **Adicionar uma máquina** ao lado do título) começa com esta máquina (“Este servidor”, com a versão), seguida das que você adicionou, cada uma com:

- um ponto: verde quando responde, cinza enquanto conecta, vermelho quando não responde;
- como ela é alcançada (`ssh gpu-box` ou o endereço dela, ou **Pela própria conexão dele** para uma máquina que permite que esta a abra, veja [Permitir que uma máquina que você usa abra esta](#let-a-machine-you-use-open-this-one)) e como ela está: “Online”, “2 precisam de você · 1 em andamento”, “Conectando…” ou “Inacessível” (com o motivo);
- **Abrir** (as páginas dela) e um menu **⋯** com **Editar** e **Remover**. Uma máquina que não responde também tem um botão **Tentar de novo agora**.

Abaixo, nas páginas desta máquina, **Máquinas que usam esta** lista as máquinas que têm esta em suas próprias Configurações → Máquinas e estão conectadas agora: um laptop enquanto o Hydor roda nele, por exemplo. Cada uma é identificada pelo token de acesso que usa aqui, com o nome do host e como está (“Conectada”, “Pediu …”, “Disse agora não”).

Esta máquina não consegue abri-las sozinha: **Pedir para abri-la** pede a uma delas que permita (veja [Pedir a uma máquina que permita que esta a abra](#ask-a-machine-to-let-this-one-open-it)).

Há três jeitos de uma máquina ser ligada a esta:

```mermaid
flowchart TD
  H[Esta máquina]
  H -- SSH com as próprias chaves --> G[Servidor GPU]
  H -- Pelo endereço em uma rede privada ou HTTPS --> O[Servidor do escritório]
  L[Laptop] -- Pela própria conexão, aberta a partir do laptop --> H
```

### Adicionar uma máquina

1. **Na outra máquina**, instale o Hydor e crie um token de acesso para esta: em [Configurações → App → Máquinas](/settings?s=machines&find=Access%20from%20other%20machines) → **Novo token**, ou executando `node dist/server/cli.js access-token "my laptop"` na pasta do Hydor dela. Copie o token (ele começa com `acm_`).
2. **Aqui**, abra [Configurações → App → Máquinas](/settings?s=machines&find=Add%20a%20machine) e clique em **Adicionar uma máquina**.
3. Dê a ela um **Nome** (“Servidor GPU”).
4. Em **Como alcançá-la**, escolha como esta máquina chega lá:
   - **Por SSH**, o mais simples: o **Host SSH** (um nome do seu `~/.ssh/config`, ou `user@host`) e **Porta dela**, a porta em que o Hydor escuta ali (8790). Esta máquina abre a conexão com as próprias chaves SSH, que precisam funcionar sem pedir uma frase secreta. A outra máquina continua escutando apenas no próprio `127.0.0.1`: nada ali precisa ser aberto.
   - **Pelo endereço**, em uma rede privada, uma VPN como Tailscale ou WireGuard, ou atrás de HTTPS: por exemplo `http://100.64.0.5:8790`. O app ali precisa escutar onde esta máquina o alcança (a configuração `HOST` dele).
5. Cole o **Token de acesso**.
6. Para alcançar esta máquina também a partir daquela, ative **Permitir que ela abra esta máquina também**: qualquer pessoa conectada àquela máquina poderá então usar esta como você usa aqui (veja [Permitir que uma máquina que você usa abra esta](#let-a-machine-you-use-open-this-one)). Fica desativado, a menos que você ative.
7. Clique em **Conectar**.

O app verifica se a máquina responde antes de guardá-la. Se não responder, a caixa de diálogo diz o motivo (“Não foi possível usar Servidor GPU: …”) e nada é adicionado. Se a máquina for adicionada, mas ainda não puder abrir esta (ela roda uma versão mais antiga do Hydor, por exemplo), uma mensagem diz o motivo, e você pode ativar isso depois na linha dela.

### Alternar entre máquinas

Depois de adicionar uma máquina, uma linha com o nome da máquina atual aparece no topo da barra lateral, acima de **Nova sessão**. Clique nela para ver todas as máquinas com o estado de cada uma e uma marca na que está sendo exibida; escolha uma para ir às páginas dela. **Adicionar ou alterar máquinas** abre Configurações → Máquinas.

![O menu de máquinas no topo da barra lateral: cada máquina com o que terminou, o que precisa de você e o que está em andamento nela](images/devices-switcher.webp)

Nas páginas de outra máquina, a linha fica destacada, para você saber onde está. A linha também diz o que aconteceu nas máquinas que você não está olhando, inclusive na sua própria quando você está nas páginas de outra:

- Um número em uma pílula colorida conta as sessões que terminaram ali desde a última vez que você olhou essas máquinas. Aponte para ele e aparece “3 terminadas em outras máquinas”.
- Um ponto laranja significa que há sessões ali esperando por você.

“Desde a última vez que você olhou” funciona por máquina. Enquanto uma página mostra uma máquina, nada ali é contado. Quando você sai dela, as sessões que terminarem ali depois são contadas, até você olhar lá de novo: abrindo uma delas, ou apenas alternando para essa máquina.

No menu, cada máquina tem uma linha como “2 terminadas · 1 precisa de você · 3 em andamento” (a da sua própria máquina também, enquanto você está em outra). Abaixo dela estão as sessões que terminaram ali, até três, cada uma com uma marca de verificação, ou um X se falhou, e o horário. Clique em uma para abrir essa sessão na máquina dela. [Configurações → Máquinas](/settings?s=machines) mostra as mesmas linhas.

Enquanto uma máquina é atualizada, a linha dela diz “Atualizando · 45%”, ou a etapa em que está. Uma máquina reiniciando na nova versão diz “Reiniciando…”, com um ponto laranja pulsante, em vez de “Inacessível”, e volta sozinha. Se uma máquina não responde por outro motivo, uma página diz “… está inacessível” com **Tentar de novo**, um botão de volta para a sua própria máquina e **Configurações → Máquinas**.

Quando a barra lateral com a linha está oculta, o bloco **Sessões** na barra de ícones mostra um pequeno ponto no lugar: na cor de destaque quando algo terminou em outra máquina, laranja quando algo espera por você ali.

### Quando uma máquina tem um Hydor mais antigo

O app que você abre mostra as páginas de outra máquina na versão dele, seja qual for o Hydor que essa máquina executa. Uma máquina com um Hydor mais antigo pode não ter o que as páginas dela precisam, e algumas podem parar de funcionar.

Por isso, quando você escolhe uma máquina cujo Hydor é mais antigo que o deste app, aparece primeiro uma página: “… tem um Hydor mais antigo”. Ela mostra as duas versões, diz que as páginas da máquina abrem aqui na versão deste app e que algumas podem parar de funcionar com uma versão mais antiga. Ela tem três botões:

- **Atualizar…** (com o nome da máquina) atualiza essa máquina a partir daqui, como faz o botão **Atualizar agora** da linha de versão dela em [Configurações → App → Geral](/settings?s=general&find=Check%20now) (veja [Mantenha o app atualizado](/guide/app#keep-the-app-up-to-date)).
  - Uma cópia instalada pelo git, ou a imagem Docker, recebe a nova versão, compila e reinicia; um app de desktop baixa a nova versão e reinicia nela.
  - Se essa máquina já estiver baixando a nova versão por conta própria, ou já a tiver baixado e estiver esperando (adiada com **Depois**, por exemplo), a página acompanha esse download, e o app de lá reinicia na nova versão assim que ela chega, sem esperar o aviso.
  - Leva alguns minutos, e os agentes que trabalham lá continuam.
  - A página mostra cada etapa (“Baixando a nova versão”, “Instalando pacotes”, “Compilando”, “Reiniciando, esta página reconecta sozinha”).
  - Para uma cópia do git, ela mostra também o andamento: uma porcentagem, uma barra que se enche de água e uma linha como “Etapa 2 de 3 · faltam cerca de 2 min”. Para um app de desktop, mostra quanto da nova versão já foi baixado, com uma barra.
  - Uma máquina que ainda executa um Hydor mais antigo não consegue dizer quanto já andou, então a página estima pela etapa em que está e pelo tempo que ela levou, e só mostra o tempo restante quando consegue.
  - A linha da máquina mostra o mesmo “Atualizando · 45%” e abre as páginas dela sozinha quando ela volta.
  - Uma cópia do git ou do Docker anterior à 0.78.0 não consegue se atualizar além do histórico reescrito do Hydor (“Not possible to fast-forward, aborting.”): a página avisa isso, com o comando a executar uma vez nessa máquina (veja [Atualize uma cópia antiga manualmente](/guide/app#update-an-older-copy-by-hand)).
- **Abrir mesmo assim** abre as páginas como estão. Esta aba do navegador não pergunta de novo para essa versão.
- **Abrir** seguido do nome da sua própria máquina volta para a sua máquina.

Quando não dá para atualizar a partir daqui, a página diz o motivo:

- um app de desktop que não consegue se substituir onde está (“Mova o Hydor para a pasta Aplicativos para atualizá-lo.”);
- uma cópia sem origem de onde atualizar (“… não tem de onde se atualizar sozinha (não foi instalada pelo git com um upstream): atualize o Hydor lá ou abra assim mesmo.”);
- uma atualização que falhou (“A atualização não funcionou: …”);
- uma que precisa reiniciar primeiro (“Ela tem a nova versão: reinicie o Hydor em … para usá-la.”);
- ou uma que já está tão nova quanto a origem de onde se atualiza.

Se uma página de outra máquina falhar ao ser desenhada, você vê “Esta página parou de funcionar” com o que deu errado, **Recarregar** e **Abrir** a sua própria máquina, em vez de uma janela vazia. A barra lateral continua, e ir para outra página tenta de novo. Em uma máquina com um Hydor mais antigo, a página oferece **Atualizar…** como acima; em uma máquina com um Hydor mais novo que este app, ela diz para atualizar este app e depois abrir a máquina de novo.

### O que funciona entre máquinas

- **Tudo o que está nas páginas de uma máquina é dela**: suas sessões, pastas e arquivos, Git, terminais, logins dos agentes, modelos e configurações.
- **Algumas coisas vêm sempre da máquina em que você abriu o app**: sua senha e seu login, a lista de máquinas, as notificações, os temas que você criou, e o tour de boas-vindas e suas dicas.
- **Os avisos de todas as máquinas chegam até você.** Um aviso de outra máquina cita o nome dela, as notificações push chegam pela sua própria máquina, e a [Caixa de entrada](/guide/inbox) lista o que espera por você em todas as máquinas.
  - A contagem da **Caixa de entrada** na barra de ícones inclui esses avisos.
  - A linha da máquina na barra lateral também diz quais das outras máquinas têm sessões que terminaram desde a última vez que você olhou lá (veja [Alternar entre máquinas](#switch-between-machines)).
- **Projetos podem ir de uma máquina para outra**: copie um para outra máquina, mova-o para lá ou mantenha os arquivos e a memória dele sincronizados entre as máquinas que você escolher, pelo menu ⋯ do projeto → **Enviar para outra máquina…** (veja [Enviar um projeto para outra máquina](/guide/projects#send-a-project-to-another-machine)). As sessões dele ficam na máquina em que estavam.
  - Quando as duas máquinas já têm a pasta do projeto, em um NAS ou em uma unidade de rede, os dois projetos podem ser ligados com **Usar uma pasta compartilhada** sem copiar nenhum arquivo (veja [Usar uma pasta compartilhada](/guide/projects#use-a-shared-folder)).
  - A partir das páginas de uma máquina, um projeto também pode ir para uma máquina que a usa, enquanto estiver conectada (veja [Enviar para uma máquina que usa esta](/guide/projects#send-to-a-machine-that-uses-this-one)).
- **Tarefas agendadas podem passar de uma máquina para outra**: pelo menu ⋯ da tarefa → **Mover para outra máquina…**, e ela passa a ser executada só lá (veja [Mover uma tarefa para outra máquina](/guide/tasks#move-a-task-to-another-machine)).
- **Habilidades, plugins e conexões podem ser mantidos iguais** em duas máquinas, as que você escolher (veja [Mantenha habilidades, plugins e conexões sincronizados](#keep-skills-plugins-and-connections-in-step)).
- **Links somente leitura** funcionam também para sessões de outras máquinas (veja [Compartilhar uma sessão com um link somente leitura](/guide/devices#share-a-session-with-a-read-only-link)).
- **Não funcionam em outras máquinas**: a Pré-visualização, que abre servidores de desenvolvimento só da máquina em que você abriu o app, e Conectar outros agentes, já que o servidor de cada máquina é alcançado pelo próprio endereço.
- Seu navegador lembra, para cada máquina em separado, a pasta da página Arquivos, os arquivos abertos e o terminal que você usou por último.

### Mantenha habilidades, plugins e conexões sincronizados

As habilidades que você escreveu, os plugins, as contas conectadas e os servidores MCP são, cada um, de uma máquina. Para ter os mesmos em duas máquinas sem adicioná-los duas vezes, mantenha-os sincronizados: você escolhe quais, e o Hydor os deixa iguais.

As alterações em uma habilidade ou plugin são verificadas novamente mesmo quando uma ferramenta preserva o tamanho e a data de modificação do arquivo. Arquivos substituídos também passam por uma nova verificação de chaves ou senhas antes de serem compartilhados.

1. Abra [Configurações → Máquinas](/settings?s=machines), clique no **⋯** da máquina e escolha **Habilidades, plugins e conexões…**. Essa opção não está no menu da máquina cujas páginas estão abertas. Abre-se **Habilidades, plugins e conexões com *GPU box***.
2. A janela lista o que qualquer uma das máquinas tem, em grupos: **Habilidades**, **Plugins**, **Conexões** e **Servidores MCP** (um campo de busca aparece acima de 12 itens). Ao lado de cada um está onde ele se encontra: **Nas duas** (igual), **Nas duas, diferentes**, **Só aqui** (ou **Só em** o nome de uma máquina) e um interruptor, **Manter … sincronizado**. Ative-o para o que você quer igual.
3. O Hydor sincroniza na hora. A linha diz “Sincronizando…” e depois “Sincronizado, há 2 min”. **Sincronizar agora**, no fim da janela (aparece quando algo é escolhido), faz uma nova rodada.

**O que é mantido igual e o que nunca viaja:**

- **Habilidades**: as habilidades suas (**Seus** em [Habilidades](/guide/skills)) são mantidas iguais: o texto e todos os arquivos delas, até 200 arquivos e 4 MB. Se uma habilidade está ativada ou desativada continua sendo de cada máquina. As habilidades integradas, as de um plugin e as de um projeto não aparecem na lista.
- **Plugins**: qual é o plugin e a versão dele: um integrado pelo nome, um de um link do Git pelo link, um de um arquivo ou criado naquela máquina pelos arquivos.
  - Se ele está ativado ou desativado continua sendo de cada máquina (um plugin novo em uma máquina começa ativado), e a configuração dele também.
  - Um plugin usado a partir de uma pasta nunca é sobrescrito na máquina dele.
- **Conexões**: qual conta está conectada e o que cada ferramenta dela pode fazer (**Ativada**, **Perguntar antes** ou **Desativada**). O login, as chaves, os detalhes que você informa para ela (uma pasta, uma conta) e se ela está ativada continuam sendo de cada máquina.
- **Servidores MCP**: como o servidor inicia, o comando e os argumentos, ou o endereço, para Claude Code, Codex ou Custom. Os valores das variáveis e dos cabeçalhos continuam sendo de cada máquina e nunca viajam, e o mesmo vale para se ele está ativado.

Uma conta que precisa de login, de uma chave ou de um detalhe é conectada em cada máquina manualmente: a linha diz “Entre nela lá” ou “Conecte-a lá: ela pede detalhes que você informa em cada máquina”, e, quando estiver conectada nas duas, as escolhas de ferramentas passam a acompanhar. Um servidor MCP cujo endereço ou argumentos contêm uma chave também é adicionado manualmente lá.

**Itens que contêm uma chave não são enviados.**

- Uma habilidade ou um plugin com um arquivo que parece conter uma chave, um token ou uma senha diz “Contém algo que parece uma chave ou uma senha, por isso não é enviado: tire isso para mantê-lo sincronizado”.
- Um servidor MCP cujo endereço ou argumentos contêm uma chave diz para adicioná-lo manualmente na outra máquina.
- Um item acima dos limites (um plugin com mais de 40 MB, uma habilidade com mais de 200 arquivos ou 4 MB) diz “Grande demais para manter sincronizado”.

Cada um fica onde está e fica sincronizado quando estiver nas duas.

**O que ele espera.** Uma linha pode dizer, em âmbar, que algo precisa ser feito primeiro. Para um plugin, uma conexão ou um servidor MCP, ela tem **Abrir em** a máquina ou **Abrir aqui**, que leva à página onde isso é feito:

- um login;
- um app que não está na lista de lá (“atualize o Hydor lá”);
- um programa que não está instalado (Claude Code, Codex);
- um plugin que ainda está sendo adicionado.

A rodada tenta de novo sozinha. Uma rodada que falhou aparece em vermelho, com o motivo.

**Quando as duas mudaram.** O Hydor lembra o que cada máquina tinha na última vez em que estavam sincronizadas. O que mudou em uma máquina vai para a outra.

- Quando as duas mudaram o item, vale a mudança mais recente.
- Quando nada indica qual foi a mais recente, a linha diz “É diferente nas duas: mude em uma delas”.
- Uma habilidade que é substituída vai primeiro para a Lixeira, e a mudança fica no histórico dela (veja [Ler uma habilidade e seu histórico](/guide/skills#read-a-skill-and-its-history)), então a anterior pode ser recuperada.

**Remover nunca se espalha.** Se você remove um item em uma máquina, ele não é removido na outra: ele deixa de ser mantido sincronizado (após meio minuto), um aviso informa isso (““…” não é mais mantido sincronizado com GPU box”), e a outra máquina fica com ele.

Escolha-o de novo para mantê-lo sincronizado; ele volta para a máquina que o perdeu. Um tipo de item que uma máquina não conseguiu listar por um momento não é tomado como removido.

**Quando acontece.** O Hydor sincroniza os itens:

- quando você ativa o interruptor;
- quando você clica em **Sincronizar agora**;
- alguns segundos depois de uma habilidade, um plugin, uma conexão ou um servidor MCP mudar em qualquer uma das máquinas;
- quando uma máquina volta a ficar online;
- e a cada dez minutos.

Ele roda a partir da máquina em que você abriu o app, enquanto as duas máquinas estão ligadas; uma máquina desligada é sincronizada quando voltar. Cada máquina precisa de um Hydor que a reconheça (“… executa o Hydor …: atualize-o lá para manter habilidades, plugins e conexões sincronizados com ela”).

Um agente pode mostrar o que cada máquina tem, e escolher e sincronizar itens para você; você confirma cada mudança (“Mantenha minha habilidade de escrita igual no laptop”).

### Alterar ou remover uma máquina

- **Editar** altera o nome, a forma de acesso ou o token de acesso. Deixe o token em branco para manter o atual. Uma mudança na forma de acesso é verificada de novo antes de ser mantida. Uma máquina que permite que esta a abra (“Pela própria conexão”) só tem o nome para alterar, já que nada mais está definido.
- **Remover** pergunta antes. As sessões da máquina ficam nela; este app deixa de mostrá-las. Para uma máquina que permite que esta a abra, a pergunta diz também que ela deixa de deixar esta máquina entrar, então ativar o interruptor lá de novo é o caminho de volta (veja [Deixe uma máquina que você usa abrir esta](#let-a-machine-you-use-open-this-one)).

### Deixar outras máquinas usarem esta

No grupo **Acesso de outras máquinas** (nas páginas de outra máquina: **Acesso a** essa máquina), você cria os tokens que outras máquinas usam para chegar a esta. Outro Hydor com um desses tokens pode fazer tudo o que você pode fazer aqui, inclusive executar comandos, então crie um para cada máquina que se conecta.

1. Clique em **Novo token** ao lado do título do grupo.
2. Diga **Qual máquina vai usá-lo?** (“Meu laptop”) e clique em **Criar token**.
3. Copie o token e cole-o em Configurações → Máquinas da outra máquina. Ele só é mostrado agora.

Cada token mostra quando foi criado e quando foi usado pela última vez. **Revogar**, no menu **⋯** dele (depois de uma pergunta), corta o acesso dessa máquina na hora.

### Permitir que uma máquina que você usa abra esta

Às vezes esta máquina consegue alcançar outra, mas a outra não consegue alcançar esta: um laptop atrás de um roteador pode usar um servidor, enquanto o servidor não consegue chegar até o laptop. Nesse caso, o laptop pode permitir que o servidor o abra. É o caminho inverso de [Permitir que outras máquinas usem esta](#let-other-machines-use-this-one), e você não precisa criar nem copiar nenhum token.

Ative isso **na máquina que usa a outra** (o laptop), não no servidor.

1. Em [Configurações → App → Máquinas](/settings?s=machines) do laptop, na linha do servidor, ative **Permitir que ele abra esta máquina**.
2. Primeiro ele pergunta: "Qualquer pessoa conectada ao servidor poderá então usar esta máquina como você pode aqui: suas sessões, arquivos, terminais e projetos. Você pode desativar isso a qualquer momento." Clique em **Permitir que ele abra esta máquina**.

Desativar não pede confirmação. Você também pode ativar **Permitir que ela abra esta máquina também** ao adicionar o servidor ali (veja [Adicionar uma máquina](#add-a-machine)), ou começar pelo servidor e responder sim no laptop (veja [Pedir a uma máquina que permita abrir esta](#ask-a-machine-to-let-this-one-open-it)).

Depois de ativado, o servidor lista esta máquina em suas próprias Configurações → Máquinas como qualquer outra máquina, com o estado dela. A linha dela mostra **Pela própria conexão dele** onde as outras mostram o endereço ou o host `ssh`. Dali você pode:

- **Abrir** as páginas desta máquina e ver as sessões dela na linha da máquina e no seletor;
- usar os terminais e os arquivos dela, como em qualquer outra máquina;
- enviar projetos nos dois sentidos: um projeto do servidor pode ir para esta máquina, e um projeto daqui pode ir para o servidor, a partir das páginas de qualquer uma das máquinas, como cópia, como movimentação ou mantido em sincronia. Um projeto mantido em sincronia continua sincronizado, qualquer que seja a máquina que mantém o vínculo.

A conexão sai desta máquina em direção ao servidor, então nada precisa ser aberto aqui: nem VPN, nem SSH, nem redirecionamento de portas. Ela funciona enquanto o Hydor está em execução nesta máquina e ela está ligada. Quando a máquina entra em suspensão ou o Hydor é encerrado, o servidor mostra "Não conectada agora: abra o Hydor nela", e a conexão volta sozinha quando a máquina estiver ativa de novo.

Para interromper, desative **Permitir que ... abra esta máquina** nesta máquina ou revogue o token dela: em Configurações → Máquinas desta máquina, em **Acesso de outras máquinas**, o token leva o nome do servidor, com "(para abrir esta máquina)", e **Revogar** o corta. Em ambos os casos, vale na hora: o servidor deixa de abrir esta máquina, e esta máquina deixa de deixar o servidor entrar.

Remover esta máquina no servidor (menu **⋯** → **Remover**) também faz esta máquina parar de deixar o servidor entrar. Ele pergunta antes e avisa: "Esta máquina deixa de abri-lo, e ele deixa de deixar esta máquina entrar." Você pode ativar a opção de novo aqui a qualquer momento.

As duas máquinas precisam do Hydor 0.123.0 ou mais recente. Se o servidor for mais antigo, ao ativar a opção aparece "... executa o Hydor ...: atualize-o lá primeiro", e nada muda.

### Pedir a uma máquina que permita abrir esta

Nas páginas do servidor (abertas, por exemplo, em um navegador no endereço dele), você pode pedir a um laptop que usa o servidor que permita abri-lo e depois dizer sim no laptop. Você não precisa procurar antes a opção nas configurações do laptop.

1. Abra [Configurações → App → Máquinas](/settings?s=machines&find=Machines%20that%20use%20this%20one). Em **Máquinas que usam esta**, encontre o laptop. Ele aparece na lista enquanto o Hydor está em execução nele, com o nome do token de acesso que ele usa aqui ("Meu laptop"), junto com o nome do host.
2. Clique em **Pedir para abri-la**. A linha dele passa a dizer "Pedido agora há pouco: diga sim em Meu laptop".
3. No laptop, aparece uma pergunta no Hydor: "... pede para abrir esta máquina", com o que isso significa. Clique em **Permitir que ele abra esta máquina** ou em **Agora não**.
   - O laptop também mostra uma notificação, para você ver a pergunta quando a janela do Hydor estiver fechada.
   - Se você fechar a pergunta, ela fica esperando em [Configurações → App → Máquinas](/settings?s=machines) do laptop, na linha do servidor, com os mesmos dois botões.

Quando o laptop disser sim, ele passa a fazer parte das **Máquinas** do servidor como qualquer outra, acessado **Pela própria conexão dele**, e você pode abrir as páginas dele a partir do servidor. Se ele disser que não agora, a linha no servidor diz "Disse agora não", e **Pedir de novo** pergunta mais uma vez.

Para receber o pedido, o laptop precisa estar conectado: com o Hydor em execução e o laptop ligado. As duas máquinas precisam do Hydor 0.126.0 ou mais recente. Um laptop com um Hydor mais antigo não tem **Pedir para abri-la**: a linha dele diz para ativar **Permitir que ... abra esta máquina** lá, ou para atualizar o Hydor lá.

## Executar uma sessão na nuvem

Uma sessão pode ser executada em uma máquina própria em um provedor de nuvem, em vez de neste computador: **Opções → Executa em** → **Na nuvem** na página inicial. O Hydor inicia uma caixa em um provedor para o qual você tem uma chave, instala o Hydor nela, a conecta como uma das suas máquinas, copia a pasta e começa a sessão.

![Configurações, Nuvem: os três provedores, cada um com um botão Adicionar chave, e as caixas em execução](images/devices-cloud.webp)

Quando a sessão fica inativa por um tempo, o Hydor traz as alterações de volta como um branch ou um patch e remove a caixa. Você vê o preço por hora antes de qualquer coisa começar, e as horas da caixa contam para os seus [orçamentos](/settings?s=usage).

Três provedores são oferecidos:

- **Hetzner Cloud**: um servidor Linux simples, barato para trabalhos que não precisam de placa de vídeo, cobrado por cada hora iniciada, em euros. O Hydor cria uma chave SSH só para essa caixa e a acessa por SSH.
- **Modal**: um sandbox com GPU quando você escolhe uma (de uma T4 a uma H100), cobrado por segundo, no máximo 24 horas.
- **E2B**: um sandbox que inicia em cerca de um segundo, cobrado por segundo, no máximo 24 horas (uma hora no plano gratuito do E2B).

### Adicionar a chave de um provedor

Abra [Configurações → Recursos → Nuvem](/settings?s=cloud&find=Hetzner%20Cloud) e clique em **Adicionar chave** ao lado do provedor. O cartão de chaves diz onde obtê-la: um token de API da Hetzner Cloud com Read & Write, um id e um segredo de token da Modal, ou uma chave de API do E2B.

A chave fica no cofre apenas para o servidor do Hydor: nenhum agente pode usá-la nem vê-la, e ela nunca vai para uma caixa. Sem chave, nada é oferecido para aquele provedor. Ao lado de um provedor com chave, o menu **⋯** tem **Substituir chave** e **Esquecer chave**; na Hetzner, **Local** escolhe onde os servidores são criados.

### Começar uma sessão na nuvem

1. Na página inicial, abra **Opções → Executa em** e escolha **Na nuvem**, em **Onde executa**.
2. Escolha um provedor e um tamanho. Cada tamanho mostra o preço por hora. **Usar** guarda a escolha, e uma nuvem aparece ao lado de **Opções** na caixa de mensagem.
3. Escreva sua mensagem e pressione **Início**. Uma caixa de diálogo mostra de novo o preço por hora, quando a caixa é removida, o que é enviado (o branch de um repositório no último commit, ou a pasta), como as alterações voltam e se o agente da caixa entra a partir daqui. Nada começa até você clicar em **Iniciar a caixa**.
4. A caixa de diálogo acompanha as etapas: iniciar a caixa, instalar o Hydor nela, conectá-la como máquina, copiar a pasta e começar a sessão. Depois a sessão se abre na caixa, como em qualquer uma das suas [outras máquinas](#use-other-machines-from-one-app).

A primeira caixa de cada versão do Hydor leva vários minutos enquanto o Hydor é instalado; na Modal e no E2B, as caixas seguintes começam a partir do que foi montado então. Você pode fechar a caixa de diálogo: a caixa continua iniciando, e Configurações → Nuvem a mostra. **Parar e remover** cancela tudo.

O que não foi enviado por commit em um repositório fica aqui (a caixa de diálogo diz quantos arquivos): faça o commit antes para enviá-lo. Uma pasta maior que 300 MB, sem contar `node_modules` e semelhantes, não é enviada, e os arquivos anexados também ficam aqui.

Quando **Fazer o agente da caixa entrar a partir daqui** está ativado, o Claude Code na caixa recebe a sua chave de API de [Configurações → Agentes → Contas](/settings?s=accounts), e o Custom recebe a sua chave do OpenRouter; caso contrário, você entra na própria caixa, nas Configurações dela. Um plano do Claude ou do ChatGPT fica neste computador.

### Quando a caixa é removida e o que volta

Uma caixa é removida, depois que as alterações dela voltam:

- quando a sessão dela fica inativa pelo tempo definido em **Remover uma caixa quando a sessão estiver inativa por** (30 minutos, a menos que você mude);
- quando você exclui a sessão dela ou tira a máquina dela de Configurações → Máquinas;
- dez minutos antes de o provedor encerrá-la (as 24 horas da Modal e do E2B);
- quando você mesmo a remove, em **Caixas em execução**: **⋯** → **Trazer as alterações de volta e remover a caixa**, ou **Remover sem as alterações**.

Uma caixa que falha ao iniciar é removida na hora, e uma notificação diz por quê. Quando o Hydor inicia, ele remove qualquer caixa em um provedor que ele criou e já não conhece, para que nenhuma caixa fique em execução por engano. A chave SSH criada para uma caixa da Hetzner é excluída junto com ela.

O que o agente deixou sem commit na caixa recebe um commit lá primeiro. Os novos commits de um repositório voltam como um branch próprio no repositório daqui, chamado `cloud/` mais o nome da caixa: seus arquivos e o branch em que você está não mudam, e você faz o merge do branch quando quiser.

Uma pasta que não é um repositório volta como um patch: **Baixar o patch** na linha da caixa em **Caixas removidas**. **Trazer as alterações de volta agora** faz o mesmo enquanto a caixa continua em execução.

```mermaid
flowchart TD
  S[A caixa inicia para uma sessão] --> W[A sessão trabalha na caixa]
  W --> I[Sessão inativa pelo tempo definido, ou um dos motivos de remoção acima]
  I --> C[Alterações com commit na caixa]
  C --> B[O branch cloud/ ou um patch volta para cá]
  B --> X[Caixa removida]
```

### Quanto custa

**Caixas em execução** mostra o tamanho de cada caixa, o preço por hora, o custo até agora e há quanto tempo a sessão dela está inativa; **Caixas removidas** guarda as últimas 40, com o custo de cada uma e o motivo da remoção. As horas de cada caixa contam para os seus orçamentos diário e mensal ao preço com que ela começou, e nenhuma caixa inicia quando um orçamento se esgotou. A Hetzner cobra em euros: **Um euro em dólares** define a taxa em que os preços são mostrados e contados.

## Compartilhar uma sessão com um link somente leitura

Um link somente leitura permite que alguém sem a sua senha acompanhe uma sessão enquanto ela acontece. Abra o menu da sessão (⋯) → **Compartilhar um link somente leitura**. Para compartilhar um projeto inteiro com alguém (seus documentos, sessões, execuções e lista de leitura, com comentários em nome da pessoa), veja [Compartilhar um projeto com pessoas](/guide/projects#share-a-project-with-people); para compartilhar um item guardado (um documento, uma página, uma imagem, um vídeo…) para comentar ou editar, veja [Compartilhar com pessoas](/guide/library#share-with-people).

![Um link somente leitura recém-criado para uma sessão: o link, mostrado uma única vez, e os links ativos agora](images/devices-share.webp)

1. Em **Vale por**, escolha **Um dia**, **Uma semana**, **Um mês** ou **Até ser desativado**.
2. Clique em **Criar um link**.
3. Copie o link e envie. Ele é mostrado uma única vez; você pode criar outro quando quiser.

**Links ativos agora** lista os links ativos da sessão, cada um com quando foi criado, quando termina ("sem fim" para os que valem até serem desativados) e quantas vezes foi aberto, e quando foi a última vez. **Desativar** (a lixeira) interrompe um link na hora.

### O que a pessoa vê

O link abre apenas a sessão, sem a barra lateral e sem nada para digitar. Ele mostra:

- o título da sessão, qual agente trabalha nela, "somente leitura, compartilhado pelo Hydor" e "trabalhando agora" enquanto o agente trabalha;
- a conversa: suas mensagens, as respostas do agente, as etapas dele pelo nome (com as linhas que cada alteração de arquivo adicionou e removeu, e as próprias alterações a um clique de distância) e as páginas que o agente mostrou.

Ele se atualiza sozinho, a cada poucos segundos enquanto o agente trabalha.

A pessoa não vê a saída dos comandos, o raciocínio do agente, as imagens que você anexou (só que havia algumas) nem qualquer outra coisa do app, e não pode digitar nem alterar nada. Um link que expirou ou foi desativado diz "Este link expirou ou foi desativado".

## Conectar outros agentes a este app

Agentes que rodam em outro lugar (o Claude Code no seu notebook, o Codex, o Cursor ou qualquer cliente que fale MCP, o protocolo que os agentes usam para chamar ferramentas) podem listar, ler, iniciar e conduzir sessões nesta máquina por meio do servidor MCP do próprio app. Cada um precisa de um token, criado em [Configurações → App → Conectar outros agentes](/settings?s=connect). Você escolhe o que cada token permite.

![O token que você copia ao criar um em Conectar outros agentes: o token e o que colar no Claude Code, no Codex ou em outro cliente](images/devices-connect.webp)

1. Clique em [**Novo token**](/settings?s=connect&find=New%20token), ao lado do título do grupo **Tokens**.
2. Em **Dê um nome conforme o destino**, digite um nome e escolha **Acesso**. Para **Memória de um projeto (somente leitura)**, escolha também o projeto. Clique em **Criar token**.
3. Copie agora o que você precisa (ele não é exibido de novo):
   - **Token**, o próprio token.
   - **Claude Code**: um comando que adiciona o servidor, `claude mcp add --transport http hydor <address>/mcp --header "Authorization: Bearer <token>"`.
   - **Codex**: linhas para o `~/.codex/config.toml`, com o token na variável de ambiente `HYDOR_TOKEN`.
   - **Outros clientes (JSON)**: a entrada usual de servidor MCP.

O endereço é o que o seu navegador tem aberto, então um agente em outra máquina precisa chegar ao app do mesmo jeito que o seu navegador (veja [Acessar o app de outro dispositivo](/guide/devices#reach-the-app-from-another-device)).

A lista **Tokens** mostra o nome de cada token, quando foi criado e quando foi usado pela última vez. Crie um para cada agente ou máquina, assim você pode **Revogar** um de cada vez (no menu **⋯** do token); revogar corta o acesso desse agente na hora.

### O que eles podem fazer

Com **Memória de um projeto (somente leitura)**, um agente pode usar `search_project_memory` e `read_project_memory` nas notas, no wiki e nos documentos do projeto. Ele não pode iniciar nem ler sessões, executar apps ou alterar a memória. Conceda esse acesso somente a um agente em que você confie para receber esses trechos.

Com **Sessões e apps**, o agente pode iniciar e conduzir sessões como você. A linha [**O que eles podem fazer**](/settings?s=connect&find=What%20they%20can%20do), abaixo dos tokens, tem um (i) que lista as ferramentas que um agente com token recebe:

- **list_sessions** e **read_session**: encontrar uma sessão e se atualizar sobre ela (suas mensagens e seus passos, pelo nome).
- **start_session**: uma nova sessão do Claude Code ou do Codex com uma primeira mensagem, em qualquer pasta, opcionalmente em um worktree próprio. Ela responde com um link que você pode abrir.
- **send_message**: conduzir uma sessão. Se o agente dela estiver ocupado, a mensagem espera na fila da sessão até o turno terminar.
- **list_models**: os modelos que uma nova sessão pode usar.

Os apps que você oferece a outros agentes (a chave **Oferecer a outros agentes** do app, veja [Apps](/guide/apps)) também aparecem como ferramentas e executam o app com os campos do formulário dele.

As sessões iniciadas neste app não precisam de nada disso. A seção aparece apenas na máquina em que você abriu o app, não nas páginas de outras máquinas.

## Adicionar uma conta do GitHub ou do Gitea

Os pull requests são abertos com uma conta em [Configurações → App → Controle de versão](/settings?s=scm). Cada conta cobre os repositórios do servidor dela: o GitHub, um servidor GitHub Enterprise ou um servidor **Gitea**. O push em si usa a configuração de git do próprio computador (as chaves SSH ou as credenciais salvas); a conta serve para abrir o pull request e acompanhar as verificações dele.

Neste fork, os tokens de acesso colados e os dados salvos das contas de controle de versão usam o cofre criptografado do Hydor. A CLI do GitHub mantém seu próprio login. Um armazenamento antigo de contas migra de forma atômica quando o cofre pode abri-lo; registros bloqueados, ilegíveis ou conflitantes são preservados. Se o carregamento falhar, desbloqueie o cofre conforme a mensagem e pressione **Tentar de novo**. Antes de trocar de versão, guarde um backup compatível e seu arquivo de recuperação completo. Um aplicativo antigo precisa de seu backup correspondente; ele não lê o armazenamento protegido do fork. A migração não apaga backups antigos nem o histórico do banco que possam conter o texto anterior sem criptografia.

![Configurações, Controle de versão: uma conta do GitHub adicionada pela CLI do GitHub e uma do Gitea](images/devices-scm.webp)

1. Clique em [**Adicionar uma conta**](/settings?s=scm&find=Add%20an%20account), ao lado do título do grupo **Contas**. Uma caixa de diálogo se abre.
2. Escolha **GitHub** ou **Gitea**.
3. Para o GitHub: se a CLI do GitHub neste computador estiver conectada, **Usar o login dela** adiciona a conta com um clique e pronto. Caso contrário:
   - cole um **Token de acesso**: um token de acesso refinado com Pull requests (leitura e escrita), Contents (leitura) e Commit statuses (leitura) nos seus repositórios (**Criar um** abre a página no GitHub);
   - preencha o **Endereço do servidor** apenas para o GitHub Enterprise.
4. Para o Gitea: o **Endereço do servidor** (`https://gitea.example.com`) e um **Token de acesso** criado no Gitea em Settings → Applications → Generate token, com leitura e escrita de repositório.
5. Clique em **Adicionar**. O app verifica o token perguntando ao servidor a quem ele pertence e depois lista a conta com esse nome de usuário.

Uma segunda conta para o mesmo servidor substitui a primeira. Cada conta é uma linha com o nome de usuário, o servidor e “pela CLI do GitHub”, quando for o caso. O menu **⋯** dela tem **Abrir o servidor** e **Remover**, que pergunta antes: os pull requests já vinculados a sessões continuam vinculados, mas o estado deles deixa de ser atualizado.

Como os pull requests são abertos e acompanhados: [Abrir um pull request a partir de uma sessão](/guide/files-git#open-a-pull-request-from-a-session).

## Pedir a um agente

- “Deixe este app acessível pelo meu celular com o Tailscale.”
- “Qual é o endereço deste app na minha tailnet? Há algo impedindo meu celular de abri-lo?”
- “Pare de servir o app na minha tailnet.”
- “Meu celular pede uma senha que eu nunca escolhi. O que eu faço?” (no app para computador, escolha uma em Configurações → App → Senha)
- “Crie um link somente leitura para esta sessão que funcione por uma semana.”
- “Desative todos os links de compartilhamento desta sessão.”
- “Quais das minhas máquinas estão offline? Tente reconectá-las.”
- “Mantenha meu projeto Tese sincronizado com o notebook e a estação de trabalho.”
- “Renomeie a máquina chamada gpu-box para Studio GPU.”
- “Deixe minhas habilidades próprias, a conexão do GitHub e o plugin do docker iguais na máquina GPU.”
- “O que é diferente entre as habilidades desta máquina e as do notebook?”
- “Deixe meu servidor doméstico abrir este notebook, para eu usar as sessões e os arquivos dele de lá.”
- “Peça ao meu notebook que permita que este servidor o abra.”
- “Quais máquinas usam esta agora, e meu notebook respondeu quando pedi para abri-lo?”
- “Quais das minhas máquinas podem abrir esta por meio da própria conexão, e elas estão conectadas agora?”
- “Pare de deixar meu servidor doméstico abrir esta máquina.”
- “Quais sessões terminaram nas minhas outras máquinas enquanto eu estava fora?”
- “Onde escolho uma máquina na nuvem para uma sessão nova e quais já estão rodando?”
- “Traga de volta as alterações da minha máquina na nuvem e remova-a.”
- “Remova as máquinas na nuvem após 15 minutos de inatividade em vez de 30.”
- “Quais tokens permitem que outros agentes leiam somente a memória de um projeto?”
- “Adicione minha conta do GitHub usando o login da CLI do GitHub.”
- “Envie aos meus chats do Telegram, do Discord e do Slack os avisos de todas as sessões, não só das que eles iniciaram.”
- “Quais chats estão vinculados a este app, em cada app de chat?”
- “Faça as novas sessões do meu chat do Discord usarem o Codex.”
- “Faça as novas sessões do meu chat do Telegram começarem como meu agente Contador.”
- “Desconecte o app do Slack.”

- “Por que Controle de versão pede para desbloquear o cofre?” (As contas salvas usam o mesmo cofre; desbloqueie-o e pressione **Tentar de novo**.)

Quando o app volta ao primeiro plano após 30 segundos sem eventos, ou o navegador informa que a rede voltou, ele renova a conexão de eventos e restaura as assinaturas das sessões e os ajustes do dispositivo. Uma conexão ainda abrindo após 15 segundos é substituída. Isso não inicia nem repete tarefas de agentes; os fluxos do terminal e do navegador têm conexões próprias.

- O que acontece com minhas sessões quando o iPad desperta ou troca de rede?

- "Por que uma habilidade editada indica que contém uma chave mesmo sem mudar a data do arquivo?"
