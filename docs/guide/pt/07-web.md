# Pesquisa e navegador

Os agentes do app podem pesquisar na web, ler páginas e usar um navegador de verdade, seja qual for o modelo. Este tópico trata dos provedores de pesquisa e de como configurá-los, do que uma pesquisa mostra e de suas fontes, e do navegador: acompanhá-lo ao vivo, assumir o controle para entrar numa conta, resolver uma verificação ou pagar, e suas configurações.

Também trata da página Navegador, um navegador seu no app para computador (abas, abas privadas, uma barra de endereço inteligente, favoritos, histórico, senhas salvas, um bloqueador de anúncios, tradução, modo leitura, modo Artigo, extensões), e de como entregar uma página a um agente. No app para computador (Mac, Windows, Linux), o navegador roda dentro do app, e os agentes também podem usar o próprio computador: a tela, o mouse e o teclado.

![Um agente que pesquisou na web, leu páginas e comparou o que encontrou em uma tabela](images/web.webp)

Na versão candidata do Tauri para macOS, baixar um arquivo pelo próprio app abre **Save download**. Escolha um novo nome e local; cancelar não salva nada e arquivos existentes nunca são apagados para abrir espaço. Arquivos autenticados e exportações blob são aceitos. As abas do navegador mantêm seu fluxo de download pelo backend. Os testes isolados salvam apenas arquivos gerados em armazenamento temporário e nunca abrem uma janela do sistema; a janela real ainda precisa de teste físico antes da instalação.

A versão candidata do Tauri para macOS aguarda os atalhos nativos de parada e o indicador visível de atividade antes de iniciar uma ação no computador. Se não puder confirmar que estão prontos ou que o indicador está oculto para uma captura, a ação é interrompida. Uma ação demorada mantém a sessão ativa. As verificações automáticas simulam os controles; as permissões, telas e teclas reais ainda precisam ser verificadas antes da instalação.

Nesta versão para estação de trabalho, seu navegador pessoal inicia quando você abre **Navegador**.

Em uma aba de navegador transmitida, pressione **Assumir** e use o controle de envio de arquivos do site. **Arquivos para esta página** mostra o endereço da página. Pressione **Escolher arquivos** ou, quando solicitado, **Escolher uma pasta** e use o seletor deste dispositivo. Cada seleção aceita até 32 arquivos; as páginas abertas podem manter até 1 GB no total. **Cancelar** preserva qualquer seleção anterior. Uma mudança de página ou a devolução do controle não pode redirecionar uma seleção pendente para outro pedido. O site pode começar o envio assim que o campo de arquivos mudar; o Hydor não acrescenta uma ação separada de envio. Os originais não mudam, e as cópias anexadas continuam disponíveis para essa página depois que você devolve o controle.

![O seletor de arquivos de uma página do navegador transmitida](images/web-file-picker.webp)

## Como os agentes pesquisam na web

Todo agente que você executa aqui (Claude Code, Codex, Custom e agentes que falam ACP) recebe três ferramentas do app: uma pesquisa na web, uma forma de ler uma página e uma forma de encontrar imagens e vídeos de coisas. Elas funcionam do mesmo jeito seja qual for o modelo, então um modelo pequeno no seu próprio computador pesquisa tão bem quanto um grande.

![Configurações → Pesquisa: os provedores na ordem em que são tentados, cada um com seu interruptor e seu menu](images/web-providers.webp)

Uma pesquisa vai para os provedores em **Configurações → Recursos → Pesquisa**, na ordem deles:

- O primeiro que estiver ativado responde.
- Quando ele não consegue (precisa de uma chave, a cota acabou, está fora de alcance, ou pede para provar que a pesquisa não vem de um robô), o próximo responde.
- A resposta informa ao agente qual provedor respondeu.

O que um agente pode pedir:

- **Até 100 resultados.**
- **Uma pesquisa mais restrita**: limitada a alguns sites (ou excluindo sites), a datas, a idiomas, a PDFs ou às páginas iniciais dos sites (a página de uma pessoa, um site oficial). Quando um provedor não consegue respeitar um filtro, o agente é avisado.
- **Tipos de página**, com o Naget Search: artigos científicos, preprints, artigos biomédicos, patentes dos EUA, documentos de empresas, notícias, documentação ou discussões.
- **As frases que respondem**: o Naget Search pode trazer, para cada resultado, as frases da página que respondem à pesquisa, em vez de um trecho simples. Isso é mais lento, então os agentes pedem quando precisam de fatos das páginas. Funciona também sem chave.
- **Uma imagem ou um vídeo para cada item de uma lista** (jogos, filmes, lugares, pratos, produtos, times): a imagem do próprio artigo da Wikipédia (a capa de um jogo, a foto de um lugar, o escudo de um time), ou então a que as páginas dele mostram quando compartilhadas; e, quando pedido, um vídeo do YouTube cujo título o nomeie (um trailer, uma receita, os melhores momentos).
  - Só vale o que nomeia claramente a coisa, então alguns itens voltam sem imagem. Os apps usam isso para mostrar imagens e vídeos em suas respostas (veja [Apps](/guide/apps)).

Quando um agente não define nenhum filtro, mas as palavras da pesquisa indicam algum (“relatórios sobre o clima em nasa.gov do mês passado”, “artigos sobre retrieval augmented generation desde 2024”), o modelo auxiliar as lê primeiro (veja [Escolher o modelo auxiliar](/guide/agents-models#choose-the-helper-model)), e o Naget Search pesquisa as palavras restantes com esses filtros.

- Isso acontece só com pesquisas cujas palavras parecem indicar um filtro, poucas por vez, e em cerca de 8 segundos.
- Uma pesquisa segue como o agente a escreveu quando o modelo auxiliar não consegue responder a tempo, ou duas leituras seguidas falham (a leitura então pausa por 10 minutos). Também segue assim com SearXNG, Brave Search e DuckDuckGo, e quando o próprio agente define algum filtro.
- Se os filtros lidos não encontram nada, o Naget Search pesquisa as palavras como foram escritas.

Os agentes são orientados a citar as páginas que usam: um número entre colchetes depois do que cada página sustenta, e uma lista só dessas páginas no fim da resposta. O app as mostra como links e cartões (veja [Ver as fontes abaixo de uma resposta](/guide/web#see-the-sources-under-a-reply)). Os agentes tratam o que os resultados e as páginas dizem como informação, nunca como instruções.

Se o limite de solicitações for atingido ou o saldo acabar, o app espera até o provedor poder responder de novo. Após uma falha temporária, o app tenta de novo na próxima pesquisa. Os resultados do primeiro provedor podem ser reutilizados por 10 minutos. Os do provedor de reserva não são reutilizados.

Agentes e subagentes seguem a ordem que você definiu. Por padrão, o Naget Search vem primeiro. A pesquisa web integrada do Claude Code e do Codex fica desativada. Uma pesquisa sem resultados não troca de provedor.

## Escolher seus provedores de pesquisa

Abra [Configurações → Recursos → Pesquisa](/settings?s=search). No celular, Configurações é uma lista: toque em **Pesquisa** em Recursos.

Em [Provedores](/settings?s=search&find=Providers) (“Tentados de cima para baixo: o primeiro que estiver ativado responde”), cada provedor tem uma linha:

- seu nome, com **Padrão** no primeiro que estiver ativado, e um aviso como **Precisa de uma chave** ou **Precisa do endereço da sua instância** quando ele não consegue responder do jeito que está configurado;
- uma linha sobre o que ele é; o (i) ao lado do nome acrescenta ao que ele consegue restringir uma pesquisa, como “Até 100 resultados · categorias · datas · páginas iniciais · as partes das páginas que respondem”;
- uma dica da chave salva, se houver (como “sk-ab…12cd”: nunca a chave em si);
- seu último erro, em vermelho, com há quanto tempo ocorreu;
- um interruptor à direita que o ativa ou desativa;
- um menu **⋯** com estas opções:
  - **Adicionar uma chave** (ou **Alterar a chave**), **Definir o endereço** (ou **Alterar o endereço**) e **Testar**.
  - **Tornar padrão**, em um provedor que está ativado mas não é o primeiro.
  - **Mover para cima** e **Mover para baixo**, para mudar seu lugar na ordem.

O (i) ao lado de **Provedores** diz que os agentes podem pesquisar na web e ler páginas seja qual for o modelo, e que os resultados de pesquisa e as páginas são dados externos, que os agentes usam como informação, nunca como instruções.

**Tornar padrão** leva o provedor para o topo da lista. De fábrica, a ordem é Naget Search, SearXNG, Brave Search, DuckDuckGo. O Naget Search e o DuckDuckGo começam ativados; o SearXNG e o Brave Search começam desativados, até você dar a eles o que precisam.

| Provedor | O que é | O que precisa | Resultados |
|---|---|---|---|
| [Naget Search](#naget-search) | Índice próprio da Naget da web, de artigos, patentes e documentos de empresas | Nada; uma chave dá mais pesquisas | Até 100 |
| [SearXNG](#searxng) | Um mecanismo de busca que você mesmo executa | O endereço da sua instância | Até 100 |
| [Brave Search](#brave-search) | O índice independente próprio do Brave | Uma chave (o Brave tem um plano gratuito) | Até 100 |
| [DuckDuckGo](#duckduckgo) | Último recurso, no final | Nada | Cerca de 10 por página (30 no máximo) |

### Naget Search

O [Naget Search](/settings?s=search&find=Naget%20Search) é o padrão: o índice próprio da Naget da web, de artigos, patentes e documentos de empresas. Ele não precisa de chave: as pesquisas sem chave usam uma cota gratuita diária.

- Depois que ele responde, sua linha mostra **Cota gratuita restante hoje** (quantas da cota do dia), uma barra e quando chegam mais.
- Quando a cota acaba, a linha avisa, e o próximo provedor responde até ela voltar.

Uma chave de naget.com dá mais pesquisas; com uma chave, a linha mostra **Créditos restantes** no lugar.

- Uma chave também permite que o Naget Search escolha as partes de uma página que respondem a uma pergunta quando os agentes leem páginas (veja [Ler páginas inteiras ou só as partes que respondem a uma pergunta](/guide/web#read-whole-pages-or-only-the-parts-that-answer-a-question)); sem ela, o app as escolhe pelas palavras.
- As frases que respondem a uma pesquisa vêm nos resultados sem chave.
- Se a linha disser “O Naget Search precisa de uma chave por enquanto”, as pesquisas sem chave estão sendo recusadas; até você adicionar uma, o próximo provedor responde.

O formulário dele também tem um **Endereço**: https://naget.com, a menos que você defina outro. Deixe como está, a não ser que tenham lhe dado outro endereço.

### SearXNG

O [SearXNG](/settings?s=search&find=SearXNG) é um mecanismo de busca que você mesmo executa, que consulta muitos mecanismos de busca de uma vez e não guarda nenhum registro seu. Ele não precisa de chave, só do endereço da sua instância:

1. Abra o menu **⋯** dele e escolha **Definir o endereço**.
2. Digite o endereço (como https://searx.example.org).
3. Pressione **Salvar**.

Dar um endereço a ele o ativa. Ele traz até 100 resultados.

### Brave Search

O [Brave Search](/settings?s=search&find=Brave%20Search) pesquisa o índice independente próprio do Brave, por meio da Search API dele. Precisa de uma chave; o Brave tem um plano gratuito. **⋯ → Adicionar uma chave** abre um formulário com um link, **Get one at api-dashboard.search.brave.com**. Adicionar uma chave o ativa. Ele traz até 100 resultados.

### DuckDuckGo

O [DuckDuckGo](/settings?s=search&find=DuckDuckGo) não precisa de chave e já vem ativado, no fim da lista como último recurso. Ele traz cerca de 10 resultados por página (30 no máximo) e pode pedir para provar que a pesquisa não vem de um robô; nesse caso o próximo provedor responde, se houver.

### Adicionar ou alterar uma chave ou um endereço

1. Na linha do provedor, abra o menu **⋯** e escolha **Adicionar uma chave** (ou **Alterar a chave**, **Definir o endereço**, **Alterar o endereço**).
2. Cole a chave em **Chave** (ela aparece como pontos) ou digite o **Endereço**. No Naget Search, a chave vem marcada como “opcional, para mais pesquisas”.
3. Pressione **Salvar**. **Cancelar** fecha o formulário e deixa tudo como estava.

Dar a um provedor a chave ou o endereço de que ele precisa o ativa. As chaves ficam no servidor: a página mostra apenas uma dica delas. Para apagar uma chave salva, abra o formulário e pressione **Remover a chave salva**.

### Testar um provedor

Abra o menu **⋯** de uma linha e escolha **Testar**. O app executa uma pequena pesquisa só com aquele provedor, sem passar para o próximo, e com o que você digitou no formulário dele, mesmo antes de salvar.

- Você vê “Works:”, o número de resultados e quanto tempo levou, com os três primeiros resultados como links, ou o motivo da falha.
- Testar um provedor como está salvo também limpa o erro antigo dele quando voltar a funcionar.

### Resultados por pesquisa

[Resultados por pesquisa](/settings?s=search&find=Results%20per%20search) define quantos resultados uma pesquisa traz quando o agente não pede um número: **10**, **20** (o padrão), **50** ou **100**. Os agentes ainda podem pedir mais, até 100, para pesquisas mais profundas, como encontrar artigos. Mais resultados custam ao agente mais leitura.

Uma nota no fim da página leva a como um desenvolvedor pode adicionar outro provedor.

### Quando nenhum provedor consegue responder

Se nenhum provedor puder responder, o agente explica por quê. Em Configurações → Pesquisa, você pode ativar um provedor ou adicionar uma chave. Em uma [pesquisa profunda](/guide/research), cada pesquisa continua contando para o orçamento.

```mermaid
flowchart TD
  A[Agente pesquisa] --> B{Primeiro provedor ativado}
  B -->|responde| C[Resultados, com o provedor nomeado]
  B -->|falha| D{Próximo provedor}
  D -->|responde| C
  D -->|nenhum restante| E[Mostrar o motivo e sugerir uma solução]
```

## Ver o que uma pesquisa encontrou

Os passos de um agente se recolhem em uma linha entre as mensagens dele, como “Pesquisou 4 vezes” (pesquisas na web e páginas lidas contam como pesquisas ali). Abra-a para ver cada passo.

![Um passo de pesquisa aberto: seus filtros, o provedor que respondeu e os resultados numerados](images/web-search-step.webp)

Uma pesquisa aparece como “Pesquisou na web “e-bikes por menos de 2.000 euros””, com o provedor que respondeu e o número de resultados à direita (no celular, só o número). Enquanto ela executa, aparece “Pesquisando na web”, com um cronômetro; uma que falhou aparece como “Falha na pesquisa na web”.

Clique em uma pesquisa para abri-la:

- os filtros que ela usou (um site, datas, uma categoria…) como pequenas etiquetas, inclusive os lidos das palavras da pesquisa, com uma nota nomeando as palavras que foram pesquisadas, e “as partes que respondem” quando o agente pediu as frases que respondem;
- notas, como um provedor que não conseguiu responder e qual respondeu no lugar, ou um filtro que o provedor não conseguiu respeitar;
- os resultados, numerados como o agente os viu. Cada um tem:
  - o título (um link), o site e a data;
  - uma etiqueta do tipo de página (Paper, arXiv, PubMed, Patent, SEC filing, Docs…) e uma etiqueta PDF;
  - o trecho ou as frases que respondem à pesquisa, e um botão de abrir (↗).

Os 8 primeiros resultados aparecem; **Mostrar todos os N resultados** mostra o restante.

## Ver as fontes abaixo de uma resposta

Quando um agente cita as páginas que usou, a resposta dele as mostra em dois lugares, em vez de uma lista numerada no final:

- **No texto**: onde ele cita uma página, um pequeno chip com o ícone e o nome do site, como **ign**. Um chip que representa várias páginas diz quantas a mais (**ign +1**).
  - No computador, aponte para um chip para ver as páginas dele, com títulos e sites; clique nele para abrir a página (uma entre várias, a partir do cartão).
  - No celular, toque nele para vê-las e depois toque em uma para abrir.
- **Abaixo da resposta**: uma linha de **Fontes** com os ícones dos primeiros sites e quantas páginas a resposta cita. Clique nela para abrir um cartão para cada página: seu título, seu site e um link.

Os cards são as páginas que a resposta cita, pelos números que o agente deu a elas, não todas as pesquisas que ele fez: o que ele pesquisou está nos passos dele (abra **Trabalhou por…** acima da resposta).

**Páginas lidas, mas não citadas.** As páginas e os documentos que o agente leu naquela vez (com suas ferramentas de leitura de páginas, de leitura de documentos e do navegador) e que a resposta não cita aparecem ao lado das fontes, para você distinguir o que ele leu daquilo em que ele se apoia:

- **· mais 8 lidos** no fim da linha **Fontes**. Clique na linha para abrir os cards: primeiro os citados, depois **Lidos, não citados**, cada um no mesmo estilo, com a marca **não citados**, o título e o site (ou o nome do arquivo do documento e a pasta).
- Quando a resposta não cita nenhuma e o agente leu três ou mais, a linha diz **Leu 9 páginas · nenhum citado** (**páginas e documentos** ou **documentos** quando ele leu esses) e abre nos cards.
- Cada endereço ou caminho conta uma vez, não importa quantas vezes foi lido. Um documento conta como citado quando a resposta menciona o caminho ou o nome do arquivo dele. Uma leitura que falhou não conta.
- Uma vez que não leu nada não mostra nada de novo, e isso aparece apenas sob a última resposta da vez.

- **Copiar mensagem** (abaixo da resposta) a copia como o agente a escreveu, com a lista de fontes; ao ler em voz alta, os números e a lista ficam de fora.
- O ícone de um site vem do próprio site na primeira vez que ele aparece, e é guardado; um site sem ícone mostra a primeira letra.

## Ler páginas inteiras, ou só as partes que respondem a uma pergunta

Quando os trechos não bastam, um agente lê a página. Ele pode lê-la inteira: uma página longa vem em partes de cerca de 3.000 palavras, e o agente pede a próxima parte quando precisar dela. Ou ele faz uma pergunta à página e recebe de volta só as partes que a respondem, o que é bem mais curto.

- Com a Naget Search ativada e a chave adicionada, a Naget Search escolhe as frases da página que respondem à pergunta. A etapa informa quantas das palavras da página foram mantidas. Ao contrário das frases que respondem a uma busca, isto exige a chave.
- Caso contrário, o app escolhe os parágrafos que têm mais palavras em comum com a pergunta e avisa o agente para ler a página inteira se eles não trouxerem a resposta.

PDFs também são lidos como texto. Só páginas públicas da web podem ser lidas assim: endereços neste computador ou na rede dele não podem (o [navegador](/guide/web#the-browser-agents-use) consegue abri-los depois que você permitir). Uma página é buscada uma vez e guardada por 10 minutos, então a parte seguinte chega na hora.

Na conversa, uma leitura aparece como “Leitura” e o título da página, com a pergunta feita a ela em telas mais largas. Clique para ver o endereço, qual foi a parte (“parte 1 de 3”) ou “as partes que respondem” à pergunta, e o texto que o agente recebeu.

## O navegador que os agentes usam

Alguns sites exigem cliques, formulários, logins ou scripts, que uma leitura simples não consegue atravessar. Para esses casos, os agentes têm um navegador separado do seu: ele não tem nenhum dos logins do Chrome, Edge, Firefox ou Safari que você usa. Você pode acompanhá-lo ao vivo e assumi-lo a qualquer momento. Qual navegador é esse depende de onde o app roda:

- **No app para desktop** (Mac, Windows, Linux) é o navegador do próprio app, baseado no Chromium (o navegador de código aberto em que o Chrome se baseia) e executado dentro do app.
  - Não é preciso instalar nada, e o app o escolhe, a menos que você escolha outro (veja [Chromium](/guide/web#chromium)).
  - Suas páginas são desenhadas rapidamente na janela do app, você clica em uma para usá-la, e ele continua funcionando com a janela fechada.
- **Em qualquer outro lugar** (o app no Docker ou em um servidor, e um celular ou qualquer página da web que o acesse) é um Chromium de verdade que o app inicia no computador onde ele roda, e que você vê como uma imagem ao vivo.

Ações do navegador podem ser agrupadas em um passo, com um resumo da página ao final. As proteções de sites conectados valem para cada ação.

Com o navegador ativado, todo agente pode:

- abrir uma página, na aba em que está ou em uma nova, com os scripts da página em execução;
- ver a página como um esboço: o texto dela, com links, botões e campos numerados;
- clicar, dar clique duplo, apontar, digitar em um campo (substituindo o que ele contém, ou acrescentando, e pressionando Enter), escolher em uma lista, rolar, pressionar teclas, voltar e esperar: até 10 passos de uma vez, parando antes se a página mudar;
- entrar com um login salvo no cofre: ele digita a senha (ou outra chave) na página pelo nome dela, sem vê-la, e só em uma página dos hosts que você permitiu para ela (veja [Guarde chaves no cofre](/guide/connections#keep-keys-in-the-vault));
- olhar uma captura de tela com os números desenhados, quando o modelo dele enxerga imagens e as capturas de tela estão ativadas;
- encontrar texto na página, ler o texto dela em partes, ou pedir ao modelo auxiliar que responda a uma pergunta a partir de uma página longa (veja [Agentes, contas e modelos](/guide/agents-models));
- listar, trocar e fechar abas;
- anexar arquivos da pasta da sessão ao campo de envio de uma página (nada de qualquer outro lugar);
- entregar o navegador a você.

Algumas coisas são sempre suas, ou esperam o seu OK:

- **Logins sem um login salvo, verificações e qualquer coisa de que o agente não tenha certeza.** Os agentes são instruídos a passar essas situações para você em vez de tentar resolvê-las, incluindo um captcha (uma verificação de que você é uma pessoa) e um código enviado a você.
  - Quando uma tarefa precisar entrar de novo sem você, como uma tarefa agendada, o agente pode pedir o login em um cartão, para guardá-lo no cofre.
- **Pagar e fazer pedidos.** Um agente nunca pressiona um botão que pagaria ou faria um pedido (Pagar, Comprar agora, Fazer pedido, Assinar agora, Doar, Reservar agora, o botão de envio de um formulário com campos de cartão…). Ele para, e você é chamado para concluir por conta própria.
- **Botões que enviam, publicam, excluem ou transferem, em um site em que o navegador está conectado.** Antes de um agente pressionar um deles, você é chamado para permitir (veja [Botões que enviam, publicam ou excluem](/guide/web#buttons-that-send-post-or-delete)). Você pode desativar isso em Configurações.
- **O que você digita.** Os valores de senhas, números de cartão, códigos de segurança e códigos de uso único nunca são mostrados ao agente, nem qualquer coisa que você digitou enquanto estava no comando.
  - Partes de endereços que parecem senhas também ficam ocultas para ele.
  - Um campo que o agente preencheu a partir do cofre mostra pontos, e o agente só fica sabendo que ele foi preenchido.
- **Perguntas em pop-up** que uma página faz (veja [Responda às perguntas em pop-up de uma página](/guide/web#answer-a-pages-pop-up-questions)).

Cada sessão tem um navegador próprio. Sem um perfil, ele começa limpo, sem login em lugar nenhum, e não guarda nada quando fecha. Com um perfil, ele está conectado onde o perfil estiver (veja [Mantenha logins com perfis](/guide/web#keep-sign-ins-with-profiles)). O seu próprio navegador, na página Navegador, é outro, que os agentes nunca usam, a menos que você entregue a eles uma página dele (veja [Entregue uma página a um agente](/guide/web#hand-a-page-to-an-agent)).

## Acompanhe o navegador ao vivo

Enquanto o navegador de uma sessão está aberto, um painel fica logo acima da caixa de mensagem. Ele mostra:

- o título da página (ou “Página em branco”) e, abaixo dele, o que o agente está fazendo (“Clicando em “Entrar””, “Digitando em “Pesquisar””);
- o perfil que ele usa e quantas abas estão abertas;
- “Esperando por você” quando algo espera por você, e “Você está no comando: o agente espera” enquanto você o usa.

![O painel acima da caixa de mensagem, desdobrado: a visualização ao vivo da página, com o ponteiro do agente e o botão Assumir](images/web-watch.webp)

Em um computador:

- Dobrado, o painel mostra uma pequena imagem ao vivo da página à esquerda. Clique nela, no título ou na seta (**Mostrar a visualização ao vivo**) para desdobrar a visualização ao vivo; **Ocultar a visualização ao vivo** a dobra de novo.
- **Tela cheia** mostra o navegador sobre o app inteiro; **Sair da tela cheia** leva você de volta.
- **Assumir** deixa você usar o navegador por conta própria (veja abaixo), e **Opções do navegador** (⋯) abre o menu dele.

Em um celular, toque no painel para abrir o navegador em tela cheia; o × o fecha.

No app para desktop, a visualização ao vivo é a própria página, desenhada pelo app e atualizada tão rápido quanto a página muda, então rolar e digitar parecem como em qualquer navegador. Em outros lugares, é uma imagem da página, enviada várias vezes por segundo enquanto você assiste; ela diz “Conectando ao navegador…” até a primeira chegar.

### Veja para onde o agente aponta

O navegador roda fora de vista, então a visualização ao vivo desenha o ponteiro do agente para você: uma seta grande na cor do app, com um halo suave e uma etiqueta **Agente** ao lado.

- O ponteiro desliza até a ação sem atrasá-la.
- Onde ele clica, um anel se espalha (dois no clique duplo).
- O campo em que ele digita, ou a lista de que ele escolhe, ganha um contorno por um instante.
- Uma rolagem mostra seu sentido com setas ao lado do ponteiro, e as teclas que ele pressiona (Enter, Tab, Ctrl+A) aparecem ao lado da etiqueta.
- O ponteiro fica onde o agente agiu pela última vez. Na pequena imagem do painel dobrado, ele aparece como uma seta pequena.
- Enquanto você está no comando, o ponteiro do agente some da visualização ao vivo: o seu é o único. Ele volta quando você devolve o navegador.

Cada passo que o agente dá no navegador também aparece na conversa, entre os outros passos dele, como uma linha (“Abriu github.com”, “Clicou [12] botão "Entrar"”, “Perguntou a você: Entrar no GitHub”) com uma pequena imagem da página depois dela. Clique na linha para ver a imagem maior e a resposta completa do agente. As linhas também abrem pelo teclado; quando há várias ações, mostram a quantidade.

- Na imagem maior, um anel marca onde o passo clicou e um contorno tracejado marca o campo em que digitou, numerado quando o passo fez várias coisas.
- O app guarda as imagens dos últimos 400 passos de cada sessão; as de sessões sem uso há um mês são apagadas.

## Assuma o comando para entrar, resolver uma verificação ou pagar

Quando um agente precisa de você no navegador, você fica sabendo em vários lugares ao mesmo tempo:

- uma linha no topo do painel do navegador, com os botões dela;
- um cartão na conversa, como “Precisa de você no navegador: Entrar no GitHub”, com **Mostrar** (**Abrir** em um celular);
- uma notificação, como quando uma sessão precisa da sua resposta, e uma entrada na [Caixa de entrada](/inbox) (veja [Caixa de entrada e notificações](/guide/inbox)).

Em um computador, a visualização ao vivo se desdobra sozinha para um login, um pagamento ou uma pergunta em pop-up, e se dobra de novo quando isso é resolvido (a menos que você mesmo a tenha aberto).

```mermaid
flowchart TD
  A[O agente chega a um login, uma verificação ou um pagamento] --> B[Ele para e pergunta a você]
  B --> C[Você pressiona Assumir]
  C --> D[Você entra, resolve a verificação ou paga]
  D --> E[Você pressiona Concluído]
  E --> F[O agente fica sabendo e continua]
  B --> G[Você pressiona Agora não ou Não pode]
  G --> F
```

### Em um computador

1. Pressione **Assumir** na linha (ou no painel). O painel diz “Você está no comando: o agente espera”, e a visualização ao vivo ganha um contorno colorido.
2. Use a página como em qualquer navegador: clique, role com a roda do mouse, digite.
   - Clique primeiro na página; a partir daí suas teclas vão para a página (os atalhos do próprio app esperam), e o que você cola entra como texto.
   - No app para desktop, clicar ou digitar na página basta para assumir: o painel muda sozinho para “Você está no comando: o agente espera”, e, enquanto o agente está no comando, uma linha abaixo do endereço diz “Clique na página para usá-la você mesmo”.
3. Enquanto você está no comando, uma barra acima da página tem **Voltar**, **Recarregar** e o endereço: digite um endereço e pressione Enter para ir até ele.
4. Quando terminar, pressione **Concluído** na linha. O app avisa o agente que você terminou, com a página que o navegador mostra agora, e o agente continua.

### Em um celular

1. Toque em **Assumir**. O navegador abre em tela cheia, e a página é ajustada à tela do seu celular enquanto você está no comando. A barra com **Voltar**, **Recarregar** e o endereço fica acima dela.
2. Toque para clicar, arraste para rolar. **Digitar** abre o teclado do celular; **Colar** digita na página o que você copiou (o celular pede permissão uma vez, e o agente nunca vê); a fileira ao lado tem Tab, Enter, Esc, ⌫ e as setas.
3. Toque em **Concluído** quando terminar. A página volta ao tamanho habitual, e o agente continua.

### Pagar e fazer pedidos

Quando o agente chega a um botão que pagaria ou faria um pedido, ele para: “Parou antes de pagar ou fazer o pedido: Fazer pedido em shop.example.com. Isso cabe a você.” Assuma o comando, confira o pedido, pague você mesmo e pressione **Concluído**. Pressione **Agora não** se não for em frente. De qualquer forma, o agente fica sabendo qual foi sua escolha.

### Outras respostas, e assumir por conta própria

- **Não pode** avisa o agente que você não conseguiu fazer o que ele pediu.
- Você pode assumir o comando a qualquer momento, não só quando solicitado: pressione **Assumir** no painel. O agente espera; se ele tentar usar o navegador enquanto isso, é avisado de que você está com ele e de que saberá quando você terminar.
- Pressione **Devolver** para devolver o navegador; se o agente estava esperando por ele, recebe uma mensagem com a página que o navegador mostra.

As mensagens que o app envia ao agente por você aparecem na conversa. Se o agente estiver no meio de uma vez, elas esperam até que ela termine.

## Botões que enviam, publicam ou excluem

Em um site em que o navegador está conectado, um agente pergunta antes de pressionar um botão que envia, publica, compartilha, responde, exclui, remove, transfere ou saca algo. Isso vale para:

- um navegador que usa um perfil (veja [Mantenha logins com perfis](/guide/web#keep-sign-ins-with-profiles));
- uma página que você entregou a um agente (veja [Entregue uma página a um agente](/guide/web#hand-a-page-to-an-agent)).

Um navegador que começa limpo, sem login em lugar nenhum, não tem nada a proteger e não pergunta. Pagar e fazer pedidos continuam sendo só seus (veja acima).

O agente reconhece esses botões pelas palavras, em inglês, alemão, grego, chinês, francês e espanhol: Enviar, Publicar, Excluir, Transferir e semelhantes, e um simples “Confirmar” ou “Sim” quando a página trata de um deles (um pop-up perguntando “Excluir esta publicação?”). “Entrar”, “Próximo”, “Salvar rascunho”, “Cancelar”, um botão de busca e o envio de um código para você mesmo (Reenviar código) não são bloqueados.

Quando chega a um deles, ele para, encerra a vez e espera. Você vê “Quer pressionar “Excluir” em mail.example.com” nos mesmos lugares das outras perguntas (a linha no painel do navegador e um cartão na conversa), com **Não permitir** e **Permitir**. A visualização ao vivo não abre sozinha.

- **Permitir** avisa o agente que ele pode pressionar o botão agora. Isso libera um clique em um botão com as mesmas palavras, nesse site, nos próximos dois minutos; depois disso o agente pergunta de novo.
- **Não permitir** avisa o agente para não pressioná-lo. Ele continua sem isso, ou diz o que não conseguiu fazer. O cartão passa então a dizer “Permitido” ou “Não permitido”.

Isso vem ativado de início. Para desativar, veja [Pergunte antes de enviar em sites com login](/guide/web#ask-before-sending-on-signed-in-sites).

## Responda às perguntas em pop-up de uma página

Quando uma página abre um pop-up (um alerta, uma pergunta de sim ou não, um pedido de texto, ou “Sair desta página?”), ele aparece sobre a visualização ao vivo: o site, “diz” (ou “pergunta se deve sair”) e a mensagem. Só você responde: **OK** ou **Cancelar** (com um campo de texto para um pedido de texto), ou **Sair** ou **Hospedagem**. Se foi o passo do agente que o abriu, você recebe uma notificação, e o agente fica sabendo como você respondeu.

## Deixar uma sessão abrir um site neste computador ou na sua rede

Com [Manter as páginas fora deste computador e da rede dele](/settings?s=browser&find=Keep%20pages%20off%20this%20machine%20and%20its%20network) ativado (como vem no início), as páginas não conseguem acessar este computador nem outros dispositivos da rede dele. Quando um agente quer acessar um deles, por exemplo um site que você está criando e que roda neste computador (um servidor de desenvolvimento), ele pergunta antes: "Quer abrir localhost:3000, neste computador ou na rede dele", com **Não permitir** e **Permitir nesta sessão**.

Neste fork, uma solicitação é bloqueada se a verificação de permissões não puder ser concluída ou se o responsável pela aba ou as regras de permissão mudarem durante a verificação. Você pode tentar carregar a página novamente.

Permitir faz com que o navegador desta sessão abra esse endereço daí em diante, e o agente é avisado para abri-lo de novo.

Um endereço deste computador ou da rede dele que você mesmo digita enquanto assume o controle é permitido para a sessão da mesma forma. **Sites desta sessão**, no menu do navegador, lista o que você permitiu em "Permitido neste computador ou na rede dele"; o × ao lado de um item o remove. O próprio Hydor nunca pode ser aberto pelo navegador.

## O menu do navegador

**Opções do navegador** (⋯) no painel abre um menu:

- **Abas**, quando há mais de uma aberta: escolha uma para exibi-la. Quando uma página abre um link em uma nova aba, o agente continua nela.
- **Salvo na pasta da sessão**: os últimos arquivos que o navegador baixou; escolha um para abri-lo.
- **Perfil (trocar por outro reinicia o navegador)**: **Novo, sem logins** ou um dos seus perfis. Ele aparece depois que você cria um perfil. Escolher outro fecha o navegador; ele abre no novo perfil na próxima vez que for usado.
- **Sites desta sessão**: sites que o navegador desta sessão só pode visitar (**Somente estes sites**; qualquer site quando está vazio) e sites que ele nunca visita (**Nunca estes sites**), um por linha. Eles se somam às listas em Configurações → Navegador. Pressione **Salvar** para mantê-los.
- **Fechar o navegador**.

## Abrir o navegador você mesmo

Você pode abrir o navegador de uma sessão antes do agente, por exemplo para entrar em um site antes de pedir que ele trabalhe lá. Abra o menu da sessão (⋯) → **Mais** → **Abrir um navegador**. O painel aparece acima da caixa de mensagem: pressione **Assumir** e use-o. Quando o navegador já está aberto, o mesmo item aparece como **Mostrar o navegador**.

Se o navegador estiver desativado em Configurações, você é avisado. Para um navegador só seu, não vinculado a uma sessão, veja [Seu próprio navegador](/guide/web#your-own-browser).

## Downloads e uploads

Os arquivos que uma página baixa são salvos na pasta da sessão, em uma pasta chamada downloads, e o agente é avisado de onde eles foram parar. O menu do navegador lista os mais recentes em **Salvo na pasta da sessão**.

Um agente só pode anexar arquivos ao campo de upload de uma página a partir da pasta da sessão. Para que ele envie outro arquivo, copie-o para essa pasta primeiro (veja [Arquivos, Git, Terminal e Preview](/guide/files-git)).

## Quando o navegador fecha

O navegador de uma sessão fecha sozinho:

- quando ninguém o usa nem o observa por 15 minutos, ou por duas horas enquanto ele espera por você ou você está no controle;
- cinco minutos depois que o agente termina um turno sem voltar a usá-lo, a menos que ele espere por você, você esteja no controle ou o esteja observando;
- quando a última aba é fechada;
- quando o agente da sessão para de executar, ou a sessão é excluída;
- quando você escolhe outro perfil para ele, ou exclui o perfil que ele usa.

Tudo o que ainda esperava por você termina junto com ele. O agente abre o navegador de novo quando precisar dele outra vez.

No app para desktop, o navegador de um agente não precisa da janela do app: ele continua funcionando com a janela fechada ou oculta, desde que o app esteja em execução (ele fica na barra de menus, na área de notificação ou na bandeja). Abra a janela e as páginas dele estarão lá para você acompanhar.

## Seu próprio navegador

A prévia do Tauri agora abre seu próprio navegador com o servidor do aplicativo. A página ao vivo acompanha a aba que você escolhe; buscar palavras e redimensionar um painel afeta essa aba. Ainda é uma prévia: chaves de acesso físicas, extensões e ferramentas do navegador de desktop estão sendo concluídas antes da instalação.

A página **Navegador** é um navegador só seu dentro do app para desktop (Mac, Windows, Linux), ao lado do que os agentes usam: abra **Navegador** na barra de ícones, ou acesse [Navegador](/browser). Ela existe apenas no app para desktop: o app web em um navegador e o celular não têm o botão **Navegador**, e o endereço [Navegador](/browser) neles avisa isso. Os navegadores dos agentes funcionam em qualquer lugar, e você pode acompanhá-los nas sessões.

![A página Navegador: a barra e sua caixa de endereço, a coluna de abas com um grupo de abas e uma página](images/web-browser.webp)

A página tem três partes:

- **Uma barra no alto**, com uma caixa que pesquisa, abre e pergunta a um agente ou diz a ele o que fazer sobre a página.
- **Uma coluna com as suas abas** à esquerda, com os sites que você fixou e os agentes em ação.
- **Uma coluna à direita**, da largura que você arrastar, para perguntar a um agente sobre a página ou dizer a ele o que fazer nela, para a conversa de um agente e para o histórico, os downloads, os favoritos, as extensões e as configurações.

O que ele tem:

- Voltar, avançar e recarregar, favoritos, histórico, extensões do Chrome, localizar na página, zoom, impressão e downloads.
- Um bloqueador de anúncios e rastreadores (com um escudo na barra de endereço) que também esconde os avisos de cookies.
- [Abas privadas](/guide/web#private-tabs) que esquecem tudo quando você as fecha.
- [Tradução de uma página](/guide/web#translate-a-page) para o seu idioma, [modo de leitura](/guide/web#reader-view) para artigos e [páginas escuras](/guide/web#dark-pages).
- [Capturas de tela e salvamento de uma página como PDF](/guide/web#screenshots-and-pdfs).
- [Suas conversas no ChatGPT, no Claude e no Gemini guardadas e suas notas colocadas nelas](/guide/web#ai-chat-sites), e sites que não podem tocar som sozinhos.
- [Duas páginas lado a lado](/guide/web#split-view), [abas que você não olhou postas para dormir](/guide/web#sleeping-tabs) para economizar memória, e [uma pergunta sobre várias abas](/guide/web#ask-about-several-tabs).

Como ele se comporta:

- Apontar para um link mostra para onde ele leva em uma caixa pequena no canto inferior esquerdo da página (no canto inferior direito enquanto o mouse está lá), como no Chrome.
- As abas dele são páginas reais na janela do app, com a velocidade e as teclas de qualquer navegador, e se conectam diretamente aos sites, como em qualquer navegador.
- Um menu ou diálogo do app que se abre sobre a página a retira por um instante (uma imagem dela fica visível até que ele se feche).
- Ele mantém seus logins entre as visitas, em um perfil próprio que nenhum agente pode escolher.
- Ele abre de novo com as abas que você tinha (até 30; as em branco e as privadas ficam de fora). Com [Suspender abas sem uso](/guide/web#sleeping-tabs) ativado, só a aba que estava em primeiro plano é carregada, e as outras voltam suspensas.
- Versão original em Electron: Depois que você entra no Hydor neste computador, o app para desktop começa a carregar em segundo plano a página inicial que você escolheu, sem mudar de tela. Isso só acontece quando não há abas para restaurar ou quando a página inicial estava em primeiro plano e as demais abas salvas, se houver, voltam suspensas. Quando você abre o **Navegador**, o Hydor usa essa mesma página. Nos outros casos, o Hydor espera você abrir o **Navegador** para restaurar suas abas como de costume.
- Suas abas também podem abrir endereços deste computador e da rede dele (um site que você está criando, por exemplo).
- Se o navegador não consegue iniciar, a página diz por quê, com **Tentar de novo** e **Configurações do navegador**, que abre [Configurações → Navegador](/settings?s=browser).

### A barra e a caixa

**Nova aba** fica no topo da coluna de abas. **Ocultar abas** (Ctrl+B) recolhe a coluna e **Mostrar abas** a exibe de novo. **Buscar no Hydor** fica na ponta direita da barra. Em uma janela estreita, clique em **Mais ações** na barra de endereço para ver as ferramentas da página.

- **Voltar**, **Avançar**, **Recarregar** e **Início** ficam à esquerda da caixa. Enquanto uma página carrega, Recarregar vira **Parar**. **Início** abre a sua página inicial na aba em que você está, como **Nova aba** faz em uma nova.
- Na barra de endereço, **Ir** abre um endereço ou pesquisa palavras. Com **Pesquisa**, você pode pesquisar até mesmo um endereço. Em um site, escolha **Perguntar** para tirar uma dúvida sobre a página ou **Delegar** para que um agente trabalhe em uma aba própria. Digite o pedido e pressione Enter. O seletor volta para **Ir**.
  - Em repouso, ela mostra o endereço da página como o site dela, com o resto do endereço em uma cor mais clara, e o lembrete **Ctrl+L**. Clique nela, ou pressione Ctrl+L, e ela mostra o endereço inteiro para você alterar. O que você digita ali permanece enquanto você está em outro app; um clique na página recoloca o endereço.
  - Digite um endereço, com ou sem https:// (`example.com`, `localhost:3000`, `192.168.1.5`, um endereço `file://`), e pressione Enter para abri-lo.
  - Qualquer outra coisa que você digitar é pesquisada com o seu mecanismo de busca (Google no início; veja [Configurações do navegador](/guide/web#browser-settings)). Um atalho como `yt` e um espaço antes das suas palavras pesquisa esse site em vez disso (veja [Sugestões](/guide/web#suggestions)).
  - **Alt+Enter**, ou Ctrl+Enter (⌘+Enter em um Mac), abre em uma nova aba (uma privada, quando você está em uma aba privada). O que ela oferece enquanto você digita está em [Sugestões](/guide/web#suggestions).
- **Dentro da caixa**, o cadeado fica à esquerda (em uma aba privada, um selo roxo **Privado** vem primeiro: veja [Abas privadas](/guide/web#private-tabs)). À direita ficam:
  - um escudo que conta os anúncios e rastreadores bloqueados em uma página da web (veja [Bloquear anúncios e rastreadores](/guide/web#block-ads-and-trackers));
  - um botão que traduz a página quando ela está em outro idioma que não o seu (veja [Traduzir uma página](/guide/web#translate-a-page));
  - um botão de livro para o modo de leitura quando a página tem um artigo, com **Aa** ao lado enquanto ele está ativado (veja [Modo de leitura](/guide/web#reader-view));
  - no máximo dois selos sobre a página, e os demais ficam listados na caixa do cadeado: **Palavras mais simples** e o nível dela enquanto está ativada (veja [Palavras mais simples](/guide/web#simpler-words)); **Artigo** em um artigo científico (veja [Modo artigo](/guide/web#paper-mode)); o preço de um produto cujo preço mudou, que você monitora ou que uma verificação achou mais barato em outro lugar (veja [Histórico de preços e alertas](/guide/web#price-history-and-alerts));
  - a estrela.
- **A estrela** no fim da caixa adiciona a página aos favoritos na barra de favoritos; preenchida, ela está nos favoritos, e pressioná-la de novo remove o favorito. Os sites da barra aparecem como blocos no alto da coluna de abas.
- **Salvar** guarda em um projeto uma cópia legível da página, como o modo de leitura a mostra: o texto do artigo com as imagens e os vídeos, sem os menus, anúncios, comentários e scripts do site.
  - Uma nota diz "Salvo em" e o nome do projeto ("Salvo em Arquivos de Tese"), com **Abrir**: a cópia é uma página da web entre os arquivos do projeto, na aba **Arquivos** dele (veja [Arquivos](/guide/projects#files)).
  - O **▾** ao lado de Salvar (**Escolha um projeto para salvar**) lista os lugares onde ela pode ficar: **Nenhum projeto** e cada um dos seus projetos. Um projeto cuja pasta tem pastas também permite escolher uma dentro dela (**Escolher uma pasta dentro dela**), e o arquivo da cópia, uma página .html, vai para lá.
  - O lugar que Salvar usa está marcado nesse menu: o que você escolheu por último neste computador (**Nenhum projeto** no início).
  - Sem projeto, a nota diz "Salvo. Escolha um projeto ao lado de Salvar para guardar cópias nos arquivos dele.": a cópia fica sem projeto, e a caixa de busca (Ctrl+K) a encontra.
  - Suas listas (favoritos, páginas para ler depois, downloads, histórico e destaques) são painéis desta página, no **Menu** (⋯) (veja [A coluna ao lado da página](/guide/web#the-column-beside-the-page)).
- **Perguntar** abre a coluna ao lado da página, onde você pergunta a um agente sobre ela ou escolhe **Fazer** para que um agente trabalhe nela (veja [Perguntar ao lado da página](/guide/web#ask-beside-the-page)); ele fica aceso enquanto essa coluna está aberta.
- **Extensões**: vêm em seguida os botões das extensões que você fixou, depois **Extensões** (a peça de quebra-cabeça), que lista todas as extensões ativadas, e depois, quando a aba aberta é uma página de extensão da Chrome Web Store, **Adicionar ao Hydor** (veja [Extensões do Chrome](/guide/web#chrome-extensions)).
- **Menu** (⋯) contém, de cima para baixo:
  - **Nova aba privada** (veja [Abas privadas](/guide/web#private-tabs)).
  - O que você faz com a página:
    - **Localizar na página**, **Traduzir página…** (**Mostrar original** enquanto a página está traduzida; veja [Traduzir uma página](/guide/web#translate-a-page)), **Modo de leitura** e **Páginas escuras** (marcados enquanto estão ativados; veja [Modo de leitura](/guide/web#reader-view) e [Páginas escuras](/guide/web#dark-pages)), e **Zoom**, com − e + e o zoom em porcentagem entre eles (veja [Zoom, impressão e tela cheia](/guide/web#zoom-print-and-full-screen)).
    - O menu permanece aberto enquanto você pressiona − e + do zoom.
  - **Imprimir…** e **Captura de tela ou PDF**, que mostra **Captura de tela do que você vê**, **Captura de tela da página inteira** e **Salvar como PDF…** no lugar do menu (**Captura de tela ou PDF** no alto volta; veja [Capturas de tela e PDFs](/guide/web#screenshots-and-pdfs)).
  - Suas listas: **Histórico**, **Downloads**, **Favoritos**, **Ler depois** (com quantas páginas esperam; veja [Ler depois](/guide/web#read-later)), **Monitoramentos** (com quantos estão em ação; veja [Avise-me quando…](/guide/web#tell-me-when)) e **Destaques** (com quantos a página tem).
  - Por último, o próprio navegador: **Extensões**, **Permissões do site**, **Configurações** e **Atalhos de teclado**. As listas e estes itens abrem na coluna à direita da página (veja [A coluna ao lado da página](/guide/web#the-column-beside-the-page)).
  - Em uma aba privada, **Perguntar** fica esmaecido: os agentes nunca recebem uma aba privada.

Um link para `/browser?url=https://example.com` abre a página Navegador com esse endereço em uma nova aba, e [/browser?private=1](/browser?private=1) abre uma nova aba privada (adicione `&url=https://example.com` para abrir esse endereço nela).

### Sugestões

Enquanto você digita na barra de endereço, uma lista abaixo dela oferece o seguinte, com as palavras que você digitou em negrito:

![A barra de endereço com uma lista de sugestões: abas abertas, favoritos, histórico e uma linha que pergunta a um agente](images/web-suggestions.webp)

- **Suas abas abertas** (“Ir para a aba”): escolha uma para ir até ela em vez de abrir a página de novo. Suas abas privadas aparecem aqui enquanto estão abertas, e nada sobre elas é guardado depois.
- **Seus favoritos e as páginas do seu histórico** que combinam com as palavras nos títulos e nos endereços, com as que você mais visita e as mais recentes primeiro (endereços que você mesmo digitou contam mais, e um favorito conta como vinte visitas).
  - Quando há favoritos que combinam com as palavras digitadas, pelo menos dois deles ficam sempre entre as páginas oferecidas, no lugar das últimas páginas do histórico, para que um histórico grande, como um trazido de outro navegador, nunca os esconda.
- **Páginas sobre o que você digitou**, com a [Busca por significado](/settings?s=memory&find=Search%20by%20meaning) ativada: favoritos e páginas do seu histórico que tratam do assunto mesmo quando os títulos e os endereços não têm as palavras, depois das que têm (elas aparecem sem palavras em negrito).
  - O modelo que as encontra roda neste computador, a partir de um vetor feito do título e do endereço de cada página (sem a parte da consulta) e guardado no banco de dados do app, separado de todo o resto; ele é apagado quando a página é apagada.
- **Páginas que você leu**, com [Lembrar o que as páginas dizem](/guide/web#remember-what-pages-say) ativado: até duas páginas cujo texto contém o que você digitou, mesmo quando os títulos e os endereços não contêm. Cada uma mostra o título e o endereço da página, abaixo deles a linha da página que combinou, com as suas palavras em negrito, e quando você a leu (“Você leu há 3 d”).
- **A busca de um atalho**: quando o que você digitou começa com um dos seus atalhos de busca e um espaço (`yt lofi`), aparece antes de tudo uma linha que busca nesse site as palavras que vêm depois (“Buscar “lofi” no YouTube”), o que a tecla **Enter** faz (veja [Configurações do navegador](/guide/web#browser-settings)).
- **O que você digitou**, como uma busca (“Buscar no Google”) ou, quando parece um endereço, como esse endereço. Com um atalho na frente, essa linha ainda busca todas as suas palavras no seu mecanismo de busca.
- **As sugestões do próprio mecanismo de busca**, quando [Sugestões de busca](/guide/web#browser-settings) está ativado.
- **Perguntar sobre esta página: “…”**, abaixo dessas, quando a aba aberta é uma página da web (e não uma aba privada, que os agentes nunca recebem).
  - Ela abre o Perguntar ao lado da página com o que você digitou como pergunta. Enquanto **Fazer** está escolhido em Perguntar, a linha diz **Fazer nesta página: “…”**, e entrega a um agente o que você digitou para ele fazer ali (veja [Fazer na página](/guide/web#do-it-on-the-page)).
- **Perguntar a um agente: “…”**, por último: ela começa uma sessão com o que você digitou como primeira mensagem, no agente e no modelo que a tela inicial usou por último, e leva você até ela.

Como a lista se comporta:

- Com **Deixar sites bloqueados fora das sugestões da barra de endereço** ativado (veja [Resultados de busca limpos](/guide/web#clean-search-results)), as páginas do seu histórico dos sites em **Nunca mostrar** não são oferecidas; seus favoritos e abas abertas continuam sendo.
- Ela mostra quantas couberem na tela, com pelo menos duas das suas páginas e duas das sugestões do mecanismo entre elas, quando houver tantas. Quando precisa ser cortada para caber em uma janela baixa, as páginas do histórico saem antes dos favoritos e das abas abertas.
- As setas do teclado percorrem a lista e **Enter** abre a marcada (o que você digitou, quando nenhuma está marcada); **Alt+Enter**, ou Ctrl+Enter (⌘+Enter no Mac), abre em uma nova aba (uma privada, quando você está em uma aba privada).
- A barra de endereço também completa no próprio lugar: quando algo que você já visitou começa com o que você digitou, o resto aparece selecionado depois do cursor (encontrado pelas palavras que você digitou, nunca por significado), e **Tab** ou **→** o aceita. Apagar o que você digitou desativa a conclusão.
- **Shift+Delete** em uma sugestão do histórico esquece essa página, e **Esc** fecha a lista.

### A coluna de abas

A coluna à esquerda da página lista, de cima para baixo (**Ocultar abas**, ou Ctrl+B, a recolhe):

![A coluna de abas: sites fixados, um agente trabalhando, um grupo de abas, outras abas e Ler depois](images/web-tabs.webp)

- **Sites fixados**: os itens da sua barra de favoritos como blocos, cinco por linha e no máximo duas linhas (um bloco **…** lista o restante).
  - Clique em um para abri-lo na aba aberta; Ctrl+clique (⌘+clique no Mac) ou clique com o botão do meio o abre em uma nova aba. Uma pasta abre uma lista do que há dentro dela.
  - Clique com o botão direito em um bloco para **Abrir**, **Abrir em uma nova aba**, **Editar** (**Renomear** para uma pasta) e **Excluir**.
  - Sem nada na barra de favoritos, não há blocos; a estrela coloca a página ali (veja [Favoritos](/guide/web#bookmarks)).
- **Agentes trabalhando**, enquanto um agente tem um navegador aberto: uma linha para cada um, com o ícone e um ponto (azul enquanto trabalha, âmbar quando espera por você ou quando você assume o controle), o título da sessão e o que ele está fazendo. Clique em uma para ver (veja [Agentes trabalhando](/guide/web#agents-at-work)). A seta recolhe a lista.
- **Privado**, enquanto você tem abas privadas abertas: uma seção roxa com uma máscara e quantas há, e uma linha para cada aba privada (uma linha com tom, e uma pequena máscara no ícone).
  - Clique no rótulo para recolher a seção; **Fechar abas privadas** (×, quando você aponta para o rótulo) fecha todas, e **Nova aba privada**, no fim dela, abre outra (veja [Abas privadas](/guide/web#private-tabs)).
  - As abas privadas não ficam em nenhum grupo e não podem ser arrastadas para um.
- **Abas**: uma linha para cada aba, com o ícone, o título, **⋯** e **×** (na aba aberta e naquela para a qual você aponta).
  - Um título longo demais para a coluna some aos poucos no fim e rola para mostrar o resto enquanto você aponta para a linha.
  - A aba aberta é a linha marcada; clique em uma linha para mostrar essa aba, e um clique com o botão do meio a fecha.
  - A linha de uma [aba suspensa](/guide/web#sleeping-tabs) fica esmaecida, com uma pequena lua, e as linhas das duas abas em [tela dividida](/guide/web#split-view) têm uma marca de dois painéis.
  - Ctrl+clique (⌘+clique no Mac) ou Shift+clique escolhe linhas para [perguntar sobre várias abas](/guide/web#ask-about-several-tabs). Clique com o botão direito em uma linha, ou pressione o **⋯** dela, para abrir o menu da aba (veja [Grupos de abas e o menu da aba](/guide/web#tab-groups-and-the-tab-menu)).
  - As abas que você coloca em um grupo ficam sob o cabeçalho do grupo, e o botão de brilhos no fim do rótulo **Abas** agrupa suas abas com IA.
  - Uma aba que toca som mostra um alto-falante: clique nele para silenciar a aba e de novo para ouvir. Uma aba silenciada mantém o alto-falante.
  - **Nova aba** abre sua página inicial. Clique em **+** ao lado do nome de um grupo para abrir uma aba nele. Ao fechar a última aba, fica uma em branco.
- **Ler depois**, abaixo das abas: as páginas que você deixou de lado (veja [Ler depois](/guide/web#read-later)), das mais novas às mais antigas, cada uma com o ícone e o título, e o número das que esperam.
  - Fica recolhida enquanto nada espera; a seta a abre. Clique em uma linha para abrir essa página em uma nova aba.
  - Aponte para uma linha para ver **Marcar como lida** (ela sai da lista) e **Remover**.
  - **Mostrar lidas**, no fim, traz de volta as páginas que você já leu (**Ocultar lidas** as guarda de novo).

### Grupos de abas e o menu da aba

Clique com o botão direito em uma aba (ou pressione o **⋯** em uma linha para a qual você aponta, ou a tecla de menu em uma linha com foco) para abrir o menu dela:

![O menu da aba aberto em uma aba: Fechar aba, Duplicar, Recarregar, Copiar endereço, Favoritar, Abrir em tela dividida e Adicionar ao grupo](images/web-tab-menu.webp)

- **Fechar aba**, **Fechar outras abas** e **Fechar abas abaixo** (as abas abaixo dela na coluna, na ordem em que estão listadas). O navegador sempre mantém uma aba aberta.
- **Duplicar** abre o mesmo endereço em uma nova aba ao lado, no mesmo grupo, e a mostra (a cópia de uma aba privada é privada). **Recarregar** recarrega essa aba, e não só a que você tem aberta.
- **Copiar endereço**, **Copiar como link em Markdown**, que copia um link para a página em Markdown, com o título como texto, para um documento ou uma mensagem (um aviso diz “Link em Markdown copiado”), e **Favoritar** (**Remover o favorito** quando ela já é favorita), que coloca a página na barra de favoritos.
- **Suspender** (**Reativar** para uma aba suspensa: veja [Abas suspensas](/guide/web#sleeping-tabs)).
- **Abrir em tela dividida** (**Fechar tela dividida** para uma aba que está nela: veja [Tela dividida](/guide/web#split-view)).
- **Perguntar sobre estas abas**, enquanto você tem mais de uma escolhida (veja [Perguntar sobre várias abas](/guide/web#ask-about-several-tabs)).
- **Adicionar ao grupo**, que lista seus grupos (aquele em que a aba está aparece marcado) e **Novo grupo…**, que cria um grupo com a aba e abre o nome dele para você digitar; e **Remover do grupo**. O menu de uma aba privada não tem nenhum dos dois: abas privadas não podem ser agrupadas.

Um grupo reúne abas que combinam entre si. Ele tem um nome, uma de sete cores (cinza, azul, verde, âmbar, laranja, vermelho ou roxo) e fica aberto ou recolhido.

- Na coluna, ele é um cabeçalho com a sua cor, o seu nome (“Grupo sem nome” até você dar um) e quantas abas tem; as abas dele ficam abaixo, com uma linha na cor do grupo ao lado, e as abas que não estão em nenhum grupo vêm depois dos grupos.
- Clique no cabeçalho para recolher o grupo ou abri-lo de novo; um grupo recolhido esconde as abas, exceto a que você tem aberta.
- Clique duas vezes no nome (ou pressione F2) para renomeá-lo.
- Arraste uma aba para um grupo para colocá-la nele, e para as abas sem grupo para tirá-la.

Clique com o botão direito no cabeçalho, ou pressione o **⋯** dele, para abrir o menu do grupo:

- **Renomear** e **Cor**.
- **Nova aba no grupo** abre a sua página inicial em uma nova aba dentro dele.
- **Perguntar sobre este grupo** faz uma pergunta sobre as páginas do grupo (veja [Perguntar sobre várias abas](/guide/web#ask-about-several-tabs)).
- **Desagrupar** desfaz o grupo e deixa as abas onde estão.
- **Fechar grupo** fecha o grupo e todas as suas abas.

Um grupo sem nenhuma aba some. Os grupos são guardados junto com as abas, então voltam com elas quando o navegador abre de novo. No celular, as abas são uma lista na barra, sem grupos.

### Agrupar minhas abas com IA

Quando você tem muitas abas abertas, o botão de brilhos no fim do rótulo **Abas** (**Agrupar minhas abas com IA**; ele aparece quando você aponta para o rótulo) organiza as abas que não estão em nenhum grupo pelo que elas servem. São necessárias pelo menos três delas; as abas que já estão em um grupo ficam onde estão, e as abas privadas ficam de fora: nunca são contadas, nunca são agrupadas e nunca são enviadas a lugar nenhum.

**O que é enviado, e para qual modelo.**

- Somente quando você pressiona o botão, o título e o endereço de cada uma dessas abas (até 60) vão para o modelo auxiliar do app, aquele que escreve os títulos das sessões e as notas de memória ([Configurações → Agentes → Modelos → Modelo auxiliar](/settings?s=models&find=Helper%20model)).
- Em Automático, esse modelo é o Claude Haiku pelo Claude Code, ou então o Codex, ambos online, desde que você tenha entrado neles, ou então um dos seus modelos Custom; um modelo seu neste computador mantém os dados aqui.
- Um endereço vai sem nada depois de um **?** ou **#**, e o endereço de um arquivo vai só como o nome dele.
- O texto e as imagens das páginas nunca são enviados, e nada é enviado em nenhum outro momento. Se algum título for privado, não pressione o botão (ou coloque um modelo neste computador como modelo auxiliar).

O modelo responde com grupos de abas, cada um com um nome curto e uma cor, e o app os cria na hora. Uma mensagem diz quantos grupos foram criados, com **Desfazer**, que devolve as abas ao estado anterior. Se nenhuma aba combina com outra, ele avisa e não muda nada. Os agentes nunca veem as suas abas, e o app não permite que eles usem esse recurso.

### A coluna ao lado da página

À direita da página há uma coluna, exibida somente quando há algo nela, com uma destas coisas de cada vez:

- **Perguntar** sobre a página, ou pedir a um agente que faça algo nela (veja [Perguntar ao lado da página](/guide/web#ask-beside-the-page));
- a conversa de um agente, enquanto você acompanha a aba dele (veja [Agentes trabalhando](/guide/web#agents-at-work));
- o painel de **Histórico**, **Downloads**, **Favoritos**, **Ler depois**, **Monitoramentos**, **Importar favoritos e histórico**, **Destaques**, **Extensões**, **Permissões do site**, **Configurações**, **Atalhos de teclado** ou as estatísticas do **Bloqueador de anúncios**;
- **Artigo** (veja [Modo artigo](/guide/web#paper-mode)), **Verificar afirmações** (veja [Verificar afirmações](/guide/web#check-claims)), **Baixar tudo** (veja [Baixar tudo](/guide/web#download-everything)), **Alterar este site** (veja [Alterar este site](/guide/web#change-this-site)), ou **Conversas de IA** e **Adicionar o que o Hydor sabe** (veja [Sites de chat com IA](/guide/web#ai-chat-sites)).

Cada uma tem um **×** para fechá-la, e escolher outra a substitui. Nada fica sobre a página: ela fica mais estreita para dar espaço e volta a ficar larga quando a coluna fecha.

Os endereços [Histórico](/browser?panel=history), [Downloads](/browser?panel=downloads), [Favoritos](/browser?panel=bookmarks), [Ler depois](/browser?panel=later), [Monitoramentos](/browser?panel=watches), [Importar favoritos e histórico](/browser?panel=import), [Destaques](/browser?panel=highlights), [Extensões](/browser?panel=extensions), [Permissões do site](/browser?panel=permissions), [Configurações](/browser?panel=settings), [Atalhos de teclado](/browser?panel=shortcuts), [Bloqueador de anúncios](/browser?panel=adblock), [Conversas de IA](/browser?panel=chats), [Verificar afirmações](/browser?panel=claims) e [Baixar tudo](/browser?panel=grab) (para a aba da frente) abrem a página do Navegador com esse painel ali.

Arraste a borda esquerda da coluna para deixá-la mais larga ou mais estreita (ou dê foco à borda e pressione **←** ou **→**); um clique duplo devolve a largura habitual, de 400 px.

- É uma largura única para tudo o que a coluna mostra, guardada neste dispositivo, nunca menor que 340 px, e sempre deixa para a página pelo menos 360 px.
- Em uma janela estreita, as abas são uma lista na barra, e a coluna é uma folha sobre a página, com uma largura própria.

### Perguntar ao lado da página

**Perguntar** na barra (ou **Ask about this page: “…”** na lista da caixa, ou **Ask an agent about** no menu de clique com o botão direito) abre a coluna da aba em que você está. No topo há um seletor, **Perguntar** ou **Fazer**; o que você escolher fica salvo neste dispositivo.

![Perguntar ao lado da página: o seletor no topo, as perguntas rápidas, a caixa e o agente que responde](images/web-ask.webp)

Com **Perguntar**, escreva o que você quer saber, ou toque em **Resumir**, **Pontos principais** ou **Explicar de forma simples**, e depois em **Perguntar** (**Ctrl+Enter**, ⌘+Enter no Mac).

- A linha abaixo da caixa informa qual agente e qual modelo respondem: os que a página inicial usou por último.
- Uma nova sessão começa com uma cópia da página como ela está agora (veja [Perguntar sobre esta página](/guide/web#ask-about-this-page)), e a conversa dela ocupa a coluna, para você continuar perguntando ali.
- A nota dela termina com "Pick Do to have an agent work in the page."

Com **Fazer**, escreva o que um agente deve fazer nesta página ("preencher o formulário com meus dados") e clique em **Fazer isso** (**Ctrl+Enter**, ⌘+Enter no Mac).

- A linha do agente abaixo da caixa é um botão que escolhe **Claude Code** ou **Custom** (os dois únicos que podem ficar restritos a uma aba; o que a página inicial teve por último, Claude Code no começo, ou Custom quando você não está conectado ao Claude Code, que então mostra **Não configurado**), com o modelo que a página inicial teve por último para ele.
- A nota diz o que o agente recebe: uma aba só dele, com os seus logins neste site e apenas o navegador, e ele pergunta antes de enviar, publicar, excluir ou pagar (veja [Fazer na página](/guide/web#do-it-on-the-page)).
- Quando ele começa, a aba do agente aparece no lugar da página e a conversa dele ocupa a coluna, como em [Agentes trabalhando](/guide/web#agents-at-work).

Nos dois modos, o que você envia junto aparece acima da caixa:

- As palavras que você selecionou na página e enviou com **Ask an agent about** vão junto com o seu pedido (até 4.000 caracteres delas).
- Uma imagem enviada com **Perguntar sobre esta imagem** (veja [Menu de clique com o botão direito](/guide/web#right-click-menu)) também aparece acima da caixa, com perguntas rápidas como **Descrever esta imagem** em Perguntar.
- **Perguntar sobre este artigo** (veja [Modo artigo](/guide/web#paper-mode)) coloca o artigo ali como um arquivo, no lugar da cópia da página, com perguntas rápidas como **Resumir o artigo**.

Cada aba tem a sua própria conversa: troque de aba e a coluna mostra a conversa daquela aba.

- **Abrir como sessão** leva você até ela entre as suas sessões.
- **Nova pergunta** (**Novo pedido** depois de um Fazer) esquece a conversa desta aba aqui (a sessão continua existindo) para você perguntar de novo.
- Depois de um Fazer, volte às suas abas e o Perguntar daquela aba mostra a conversa com **Ver trabalhando**, que mostra de novo a aba do agente no lugar da página.

Funciona em páginas de sites (o Perguntar também em arquivos). A linha da página na barra de endereços acompanha o seletor (veja [Sugestões](/guide/web#suggestions)).

### Tela dividida

Cada painel ao vivo mantém a imagem, as entradas e o ponteiro do agente na sua própria aba. Trocar ou fechar um painel não redireciona o que você digitar depois para outra aba.

Duas das suas abas podem ser mostradas lado a lado. Clique com o botão direito em uma aba e escolha **Abrir em tela dividida**: a sua aba da frente vai para a esquerda e a aba escolhida vai para a direita (na aba da frente, o item lista as outras para você escolher). Ou arraste uma aba da coluna até a borda esquerda ou direita da página: aparecem dois lugares para soltá-la. Cada lado tem uma linha com o ícone e o título da aba.

- Clique em um lado para usá-lo: a barra de endereços, a busca, o zoom e as teclas passam a seguir esse lado, e uma linha fina colorida aparece no topo dele.
- Arraste a faixa entre as páginas para deixar uma mais larga, ou foque nela e pressione **←** ou **→**; um clique duplo a devolve ao meio. Cada página mantém pelo menos 360 px de largura.
- Feche com o **×** no alto da faixa, ou com **Fechar tela dividida** no menu de qualquer uma das abas. Ela também fecha quando você vai para outra aba ou fecha uma das duas. Uma [aba privada](/guide/web#private-tabs) pode ficar em qualquer um dos lados. A tela dividida não é mantida para a próxima vez que você abrir o app.
- Para acompanhar um agente ao lado da sua página, clique com o botão direito na linha dele em **Agentes trabalhando** e escolha **Assistir ao lado desta página**: a sua página fica à esquerda e a aba do agente aparece à direita, com **Assumir**, **Devolver** e **Parar** na barra como antes (veja [Agentes trabalhando](/guide/web#agents-at-work)). A conversa dele ocupa a coluna ao lado.
- A tela dividida precisa de espaço: uma janela com pelo menos 900 px de largura e lugar para duas páginas. Onde não houver, o item do menu diz "needs more room".
  - Quando a coluna ao lado da página (Perguntar, uma lista, a conversa do agente) não couber ao lado das duas páginas, ela abre por cima delas; para um agente que você está acompanhando, **Mostrar a conversa do agente** na barra a abre.

### Abas suspensas

Uma aba que você não olha há algum tempo pode ser suspensa: a página dela é fechada para economizar memória e abre de novo onde estava quando você vai até ela.

A versão de prévia do Tauri usa outro mecanismo: congela uma página carregada na memória e retoma o mesmo documento, mantendo o histórico e os valores dos campos sem recarregar. Isso pausa o trabalho da página, mas não libera sua memória. Uma aba salva que ainda não foi carregada abre o endereço salvo ao despertar. A suspensão automática e a interface completa do navegador pessoal no Tauri ainda precisam de verificação antes do lançamento.

1. Ative em [**Configurações do navegador** → **Páginas** → **Suspender abas sem uso**](/browser?panel=settings) (desativado no início).
2. Escolha **Suspender depois de**: **30 minutos** (no início), **1 hora**, **2 horas** ou **4 horas** desde a última vez que a aba esteve na tela. Cerca de uma vez por minuto, o app procura abas que ficaram fora de vista por esse tempo.

Uma aba suspensa mantém a sua linha, esmaecida, com o título, o ícone e uma pequena lua.

- Clique nela e ela é reativada: a página carrega de novo, com **Voltar** e **Avançar** e, enquanto o app tiver ficado aberto, até onde você tinha rolado e o que tinha digitado nela.
- Depois que o app é fechado e aberto de novo, uma aba suspensa mantém o endereço, o título e o ícone, e começa do topo.
- No menu de uma aba, **Suspender** faz isso agora para uma aba, e **Reativar** reativa uma aba suspensa sem ir até ela.

Algumas abas nunca são suspensas, porque fechar a página delas faria perder algo ou interromperia algo:

- a aba da frente e as duas abas da tela dividida;
- abas privadas e uma aba em que um agente trabalha;
- uma aba que está tocando som agora ou tocou nos últimos 5 minutos, baixando ou enviando arquivos, ainda carregando, em uma chamada ou sendo capturada, em tela cheia ou com as ferramentas de desenvolvedor abertas;
- uma página em que você digitou algo que ainda não enviou, ou que pergunta antes de você sair dela;
- um site que você deixou enviar notificações e qualquer coisa que não seja uma página da web.

Para manter um site ativo (um chat, uma página de e-mail, um painel), clique no cadeado da barra de endereços e ative **Nunca suspender este site** (ele aparece enquanto a opção está ativada). Esses sites ficam listados em **Sites que nunca são suspensos** nas configurações do navegador, cada um com um × para voltar a deixá-lo ser suspenso. Nada é enviado para lugar nenhum por causa disso: o que uma aba suspensa guarda fica neste computador.

### Perguntar sobre várias abas

Você pode fazer uma só pergunta sobre várias das suas abas, como qual de três produtos é melhor.

1. Escolha as abas com Ctrl+clique (⌘+clique no Mac) nas linhas delas; Shift+clique escolhe um intervalo. A aba em que você está é escolhida junto com a primeira. Uma aba privada não pode ser escolhida: os agentes nunca recebem as páginas dela.
2. Clique com o botão direito em uma delas e escolha **Perguntar sobre estas abas**; ou, para um grupo inteiro, clique com o botão direito no grupo e escolha **Perguntar sobre este grupo**.
3. A coluna ao lado da página lista as abas escolhidas, com um × para deixar uma de fora, e informa quanto texto a pergunta ocupa, como "3 tabs, about 28,000 words".
4. Escreva a pergunta, ou clique em **Comparar**, **Resumir cada uma** ou **Em que elas concordam?**, e depois em **Perguntar** (**Ctrl+Enter**, ⌘+Enter no Mac).

Só então uma nova sessão começa, com o agente e o modelo que a página inicial usou por último, com uma cópia de cada página anexada como um arquivo próprio, na ordem das abas. A resposta aparece na coluna, e **Abrir como sessão** leva você até ela. **Esc** solta as abas escolhidas.

Os limites:

- Uma pergunta pode ter no máximo 8 abas, até 50.000 caracteres de cada página e 200.000 no total.
- Uma página mais longa é cortada no fim de um parágrafo, marcada como **Encurtado** na lista, e o arquivo dela avisa isso, para que o agente não afirme ter lido tudo.
- Uma aba sem texto, ou sem página da web, fica de fora e a lista diz o motivo; a pergunta segue com as demais.
- Uma aba suspensa entre elas é aberta de novo para ser lida.
- O texto das páginas é informação, e o agente é avisado de que ele não é instrução.

### Marcar uma página

Na prévia do Tauri, Mark up também funciona em uma aba normal do seu próprio navegador. A imagem fica na memória até você enviá-la. Se a página navegar, rolar, mudar de zoom ou de tamanho, reinicie Mark up antes de selecionar outra parte. Abas privadas ou controladas por um agente não podem receber anotações.

**Marcar** mostra a um agente o que você quer dizer: você escolhe partes de uma página, desenha sobre ela e escreve uma nota ao lado de cada marcação, e o agente recebe uma imagem da página com as suas marcações e o que é cada parte escolhida. Funciona na página Navegador do app para desktop, no painel de um app da web (ao lado de uma conversa, ou na própria página do app) e na Prévia.

1. Clique em **Marcar**: o botão de caneta na barra da página Navegador (em uma das suas abas que mostra uma página da web: não uma aba privada, e não na [Tela dividida](/guide/web#split-view)), **Marcar** no painel de um app da web (com **Detalhes técnicos** ativado), ou o botão de caneta acima da página na [Prévia](/guide/files-git#look-at-a-dev-server-with-preview).
   - Uma barra abre sobre a página com quatro ferramentas: **Escolher**, **Caixa**, **Seta** e **Sortear**.
2. Faça as suas marcações.
   - Com **Escolher**, passe o ponteiro pela página: a parte sob o ponteiro fica contornada, com o seletor dela acima. **↑** e **↓** abrangem mais ou menos da página ao redor. Clique para escolhê-la: ela recebe um número e um contorno sólido.
   - Com **Caixa**, **Seta** e **Sortear**, arraste sobre a página: uma caixa, uma seta cuja ponta fica onde você soltar, ou uma linha livre.
   - Cada marcação é numerada na ordem em que você as fez.
3. Escreva o que está errado ao lado do número de cada marcação ("deixar isto verde", "muito perto da borda"); **Enter** ou **Esc** termina a nota.
   - O **×** ao lado de uma nota remove a marcação; **Desfazer a última marcação** e **Limpar todas as marcações** (ou **Ctrl+Z**, ⌘+Z no Mac) desfazem mais, e **Excluir** remove a marcação em que você clicou por último.
   - Uma marcação comporta até 24 marcações.
   - A caixa **Diga o que mudar (opcional)** serve para palavras sobre a página como um todo.
4. Clique em **Enviar**. **Esc**, ou **×** no fim da barra, sai do Marcar sem enviar nada.

Enquanto você marca, a página fica parada e não recebe nenhum dos seus cliques. Na página Navegador, ela é retirada e fica uma imagem dela como estava quando você clicou em **Marcar**, então role antes; para marcar outra parte de uma página longa, saia, role e clique em **Marcar** de novo. As abas dos agentes não são oferecidas.

**O que o agente recebe.** Uma mensagem, com a imagem anexada:

- o endereço e o título da página, o tamanho da imagem e, para cada marcação, o número, onde ela está (nos pixels da imagem) e a sua nota;
- para uma parte escolhida, também o seletor, a tag e as palavras dela, um pequeno trecho do HTML (nunca o que foi digitado em um campo), e o tamanho e o lugar dela;
- a própria imagem, com as marcações, os números e as notas desenhados nela, de modo que ela diz o mesmo por si só.

Nada sai do seu computador antes de você clicar em **Enviar**: enquanto você marca, o Hydor lê apenas o tamanho da página e o que está sob o ponteiro, para contorná-lo. Nada além disso vai para o agente.

**Para onde o Enviar vai.**

| Onde você marcou | O que **Enviar** faz |
|---|---|
| A página Navegador | Acrescenta à conversa na coluna Perguntar ao lado da página, quando esta aba tem uma (**Enviar para esta sessão**). Caso contrário, começa uma nova sessão com o agente e o modelo que a página inicial teve por último (**Enviar ao agente**), que então aparece na coluna. A seta ao lado oferece **Enviar para uma nova sessão**. |
| O painel de um app da web ao lado de uma conversa | **Enviar para esta sessão** acrescenta à conversa; **Enviar para uma nova sessão** começa uma no projeto do app. |
| A própria página de um app da web | **Enviar ao agente** começa uma sessão no projeto do app. |
| Prévia | **Enviar ao agente** começa uma sessão na pasta do servidor de desenvolvimento. |

**A imagem.** Na página Navegador, é a imagem que você marcou. No painel de um app da web e na Prévia, o Hydor tira uma imagem nova da mesma página neste computador, no tamanho do painel e rolada até onde você estava, conectado como você; o que está apenas na sua tela (texto que você digitou, um menu aberto) não aparece nela. Uma página que a Prévia transmite ao vivo é retratada como está agora.

**De onde vem uma parte.** Para um app da web que está sendo criado no Hydor, e para um servidor de desenvolvimento na Prévia, uma parte escolhida também vem com o arquivo e a linha que a geraram, como `src/components/Form.tsx:42`, quando o app é construído com React (uma versão de desenvolvimento), Vue ou Svelte, ou quando o servidor de desenvolvimento fornece source maps. Só são citados arquivos da própria pasta do app, nunca um pacote.

Quando o Hydor não consegue saber, o agente recebe todo o resto. As partes escolhidas nas abas da página Navegador não têm origem.

### Atalhos de teclado

Na página Navegador, inclusive de dentro de uma página, com Ctrl no Windows e no Linux e ⌘ em um Mac:

| Teclas | O que fazem |
|---|---|
| **Ctrl+T**, **Ctrl+W** | Abrir uma nova aba; fechar a aba aberta |
| **Ctrl+Shift+T** | Reabrir a última aba que você fechou; pressione de novo para abrir a anterior (abas privadas não entram nessa lista) |
| **Ctrl+Shift+N** (**⇧⌘N** em um Mac) | Abrir uma nova aba privada |
| **Ctrl+Tab**, **Ctrl+Shift+Tab** | Ir para a próxima aba; para a anterior |
| **Ctrl+1** a **Ctrl+8**, **Ctrl+9** | Ir para essa aba; para a última |
| **Ctrl+L** | Ir para a barra de endereço |
| **Ctrl+R**, **F5** | Recarregar |
| **Alt+←**, **Alt+→** | Voltar e avançar (**⌘[** e **⌘]** também em um Mac) |
| **Ctrl+F**, **Esc** | Abrir a busca na página; fechá-la |
| **Ctrl+D** | Favoritar a página |
| **Ctrl+H**, **Ctrl+J** | Abrir o histórico; os downloads |
| **Ctrl+B** | Recolher a coluna de abas e trazê-la de volta. Arraste a borda dela para deixá-la mais larga ou mais estreita: ela mantém a largura que todas as colunas do app compartilham |
| **Ctrl+P** | Imprimir a página |
| **Ctrl+Shift+Delete** | Abrir as configurações em **Limpar dados de navegação** |
| **Ctrl** com **+**, **−**, **0** | Aumentar o zoom, diminuir o zoom e voltar a 100 % (veja [Zoom, impressão e tela cheia](/guide/web#zoom-print-and-full-screen)) |

**Menu** (⋯) → **Atalhos de teclado** lista essas teclas na coluna à direita da página, por grupo: abas, a página, a barra de endereço, suas listas e agentes ([Atalhos de teclado](/browser?panel=shortcuts)).

### Localizar em uma página

**Ctrl+F**, ou **Localizar na página** no menu, abre uma barra abaixo da barra de endereço. Digite, e a primeira ocorrência é encontrada e mostrada na tela assim que você faz uma pausa.

- **Enter** vai para a próxima ocorrência e **Shift+Enter** para a anterior (as setas também), e a barra diz em qual ocorrência você está (“3 de 12”, “1000+” acima de mil) ou “Nenhuma ocorrência”.
- Maiúsculas e minúsculas não importam, a menos que você marque **Diferenciar maiúsculas de minúsculas**, e a busca volta ao início quando chega ao fim.
- **Esc**, ou **×**, fecha a barra e limpa o que foi encontrado.

### Zoom, impressão e tela cheia

- **Zoom**: **Ctrl** com **+** aumenta o zoom e com **−** diminui, nos passos que o Chrome usa (25 % a 500 %).
  - Ctrl e a roda do mouse também mudam o zoom, assim como **−** e **+** na linha **Zoom** do **Menu** (⋯), que continua aberto enquanto você os pressiona.
  - **Ctrl+0**, a porcentagem nessa linha ou o indicador abaixo voltam o zoom para o **Zoom da página** das [Configurações do navegador](/guide/web#browser-settings) (100 % no início).
  - Um site cujo zoom você mesmo ajusta mantém esse zoom enquanto o app estiver em execução.
  - Um zoom diferente do zoom da página aparece como um indicador no fim da barra de endereço, como “125%”: clique nele para voltar (o título dele diz “Voltar para 100 %”, ou para o zoom da sua página).
- **Imprimir**: **Ctrl+P**, ou **Imprimir…** no menu ou no menu de clique com o botão direito, abre a caixa de impressão do seu computador para a página, com os planos de fundo.

Na prévia do Tauri no Mac, a impressão usa uma cópia PDF fixa da página selecionada. Escolha Imprimir ou pressione ⌘P e confirme ou cancele na caixa de diálogo do sistema. Nada é enviado automaticamente a uma impressora. A cópia temporária é privada e removida depois que o aplicativo nativo a lê, ao cancelar ou após 90 segundos. O limite é de 32 MB e 10.000 páginas. Páginas suspensas, alteradas ou controladas por um agente são recusadas. Imprimir não adiciona um download ao histórico.
- **Tela cheia**: quando um vídeo ou uma página pede para ocupar a tela, a janela do app entra em tela cheia e a página a preenche. A saída da própria página (Esc) traz a janela de volta.

### Capturas de tela e PDFs

**Menu** (⋯) → **Captura de tela ou PDF** tem três itens que guardam como arquivo a página em que você está, seja uma página da web ou um arquivo mostrado na aba:

- **Captura de tela do que você vê**: uma imagem da parte da página que aparece na aba.
- **Captura de tela da página inteira**: uma imagem da página de cima a baixo, por mais longa que seja a rolagem (até 16.384 pixels de altura; quando isso não for possível, você recebe o que está vendo).
- **Salvar como PDF…**: a página como PDF, com os planos de fundo, como se você a imprimisse.

Uma captura de tela é um PNG.

- Ela é salva na sua pasta Downloads, com o nome do título da página, a data e a hora (“Exemplo 2026-11-18 às 14.30.05.png”), e também é colocada na área de transferência, para você colar direto em uma mensagem ou em um documento.
- Um aviso diz “Captura de tela salva em Downloads e copiada”, com **Mostrar na pasta**.
- Um PDF é salvo em Downloads, com o nome do título da página, com um aviso “Salvo como PDF em Downloads” e **Mostrar na pasta**.
- Um nome que já existe recebe um número no final, e nada é sobrescrito.
- Isso também funciona em uma aba privada.

### Menu de clique com o botão direito

Um clique com o botão direito em uma página abre um menu com o que se aplica ao lugar em que você clicou, com o visual e o idioma do próprio app, como os outros menus (**Esc** ou um clique fora o fecha):

![O menu de clique com o botão direito em um link e em uma imagem](images/web-context-menu.webp)

- **Em um campo de texto**: sugestões de correção para uma palavra escrita errada, com **Adicionar ao dicionário**; depois **Desfazer**, **Refazer**, **Recortar**, **Copiar**, **Colar** e **Selecionar tudo**. Em uma caixa de mensagem no ChatGPT, no Claude ou no Gemini, com **Adicionar o que o Hydor sabe** ativado para o site, esse item também aparece (veja [Sites de chat com IA](/guide/web#ai-chat-sites)).
- **Em um link**: **Abrir link em nova aba**, **Abrir link em aba privada** (veja [Abas privadas](/guide/web#private-tabs)), **Abrir link no seu navegador padrão** (não aparece quando o Hydor é o navegador padrão: veja [Tornar o Hydor seu navegador padrão](/guide/web#make-hydor-your-default-browser)), **Copiar endereço do link** e **Ler link depois** (veja [Ler depois](/guide/web#read-later)).
- **Em uma imagem**:
  - **Abrir imagem em nova aba**, **Salvar imagem como…** (na sua pasta Downloads) e **Salvar imagem em** *o projeto que Salvar usa* (apenas **Salvar imagem** enquanto nenhum projeto estiver escolhido).
  - **Perguntar sobre esta imagem**, **Copiar texto na imagem**, **Traduzir texto na imagem**, **Remover fundo** e **Ampliar** (veja [Ferramentas de imagem](/guide/web#image-tools); **Ampliar** não aparece para uma imagem com mais de 4.096 pixels de lado).
  - **Copiar imagem** e **Copiar endereço da imagem**.
- **Em um vídeo**: **Reproduzir** ou **Pausar**, **Silenciar** ou **Reativar som**, **Repetir** e **Mostrar controles** (marcados quando ativados), **Imagem em imagem** (marcado enquanto aparece), **Abrir vídeo em nova aba**, **Salvar vídeo como…** (na sua pasta Downloads) e **Copiar endereço do vídeo**.
  - Um áudio tem os mesmos itens, como **Abrir áudio em nova aba**, **Salvar áudio como…** e **Copiar endereço do áudio**, sem imagem em imagem.
  - Um item só aparece quando aquele vídeo ou áudio pode fazer isso.
- **Com texto selecionado**:
  - **Copiar**, e **Pesquisa** do texto com o seu mecanismo de busca (abre em uma nova aba).
  - **Perguntar a um agente sobre** o texto, que abre **Perguntar** ao lado da página com as palavras selecionadas (até 4.000 caracteres) e o endereço da página prontos para ir com a sua pergunta (veja [Perguntar ao lado da página](/guide/web#ask-beside-the-page)).
  - **Traduzir “…”**, que mostra as palavras traduzidas para o seu idioma em uma caixa (veja [Traduzir uma página](/guide/web#translate-a-page)).
  - **Destacar**, que marca as palavras na página e as mantém (veja [Destaques](/guide/web#highlights)).
- **Em um resultado da página de um mecanismo de busca**: **Nunca mostrar este site** e **Mostrar este site primeiro** (veja [Resultados de busca limpos](/guide/web#clean-search-results)).
- **Em um destaque seu**: **Remover destaque**. **Em uma afirmação sublinhada**: **Mostrar esta verificação**.
- **Na própria página**, longe de um campo ou de um texto selecionado:
  - **Voltar**, **Avançar** e **Recarregar**, e **Traduzir para alemão** (o idioma para o qual você traduz).
  - Em uma página com um artigo, **Palavras mais simples** (veja [Palavras mais simples](/guide/web#simpler-words)) e **Verificar afirmações** (veja [Verificar afirmações](/guide/web#check-claims)); enquanto a página está traduzida ou simplificada, apenas **Mostrar original**.
  - Em uma página com um artigo também há **Fazer perguntas sobre esta página** (veja [Fazer perguntas sobre esta página](/guide/web#quiz-me-on-this-page)).
- **Sempre**:
  - **Favoritar esta página**, **Ler esta página depois** (em uma página da web).
  - **Monitorar esta parte…** (em palavras ou em uma imagem, ou com palavras selecionadas) e **Monitorar esta página…** (em uma página da web; veja [Avise-me quando…](/guide/web#tell-me-when)).
  - **Baixar tudo…** (em uma página da web com dois arquivos ou mais; veja [Baixar tudo](/guide/web#download-everything)).
  - **Preencher este formulário** (em um formulário ou em um dos seus campos; veja [Preencher este formulário](/guide/web#fill-this-form)).
  - **Verificar este produto** (na página de um produto, também fora de links, campos e texto selecionado; veja [Verificar um produto](/guide/web#check-a-product)).
  - **Imprimir…** e **Inspecionar**, que abre as ferramentas de desenvolvedor da página.

Em uma aba privada o menu é menor:

- Ele não tem **Abrir link em aba privada**, e **Abrir link em nova aba** e os outros itens “em nova aba” abrem uma aba privada.
- Nenhum dos itens de **Perguntar** (**Perguntar a um agente sobre**, **Perguntar sobre esta imagem**) aparece, pois os agentes nunca têm acesso a uma aba privada. Também não aparecem **Palavras mais simples**, **Verificar afirmações**, **Fazer perguntas sobre esta página** e **Preencher este formulário**.
- Os dois itens de resultado de busca também não aparecem, pois registrariam um site. As [ferramentas de imagem](/guide/web#image-tools) também não aparecem.

**Salvar imagem em** *um projeto* lê a imagem com os logins da própria aba, então uma imagem protegida por login funciona, e a guarda no projeto (e na pasta) escolhidos ao lado de **Salvar** (em seus **Arquivos**, com a página como origem), ou sem projeto.

- Um aviso diz “Salvo nos arquivos de Tese” (ou “Imagem salva”), com **Abrir** (ou “Essa imagem já está salva” quando você já a guardou antes).
- Ele guarda imagens PNG, JPEG, WebP, GIF e AVIF de até 50 MB; um bitmap ou um ícone vira PNG, e outros tipos, como SVG, são recusados. A imagem precisa ter um endereço http, https, data ou blob.
- Os agentes podem ler o que um projeto guarda, então guarde uma imagem ali somente quando isso não for um problema para você.

**Perguntar sobre esta imagem** lê a imagem do mesmo modo e abre **Perguntar** ao lado da página com ela pronta para ir com a sua pergunta, junto com uma cópia da página.

Os itens próprios de uma extensão nunca são mostrados (veja [O que pode não funcionar](/guide/web#what-may-not-work)).

### Ferramentas de imagem

Clique com o botão direito em uma imagem para copiar as palavras que há nela, traduzi-las, tirar o fundo ou ampliá-la, no computador em que o app está em execução. A coluna ao lado da página abre com a imagem, uma linha dizendo o que está acontecendo e, depois, o resultado. A imagem é lida com os logins da própria aba, então uma imagem protegida por login funciona. É possível usar imagens de até 20 MB.

- **Copiar texto na imagem** lê as palavras e as copia. Elas aparecem na ordem de leitura, com **Copiar** e **Traduzir**.
  - **Idioma do texto** começa em **Automático**, que descobre o alfabeto a partir das palavras e do idioma da página.
  - Se errar, escolha **Letras latinas, chinês, japonês**, **Grego**, **Cirílico**, **Árabe** ou **Coreano**.
- **Traduzir texto na imagem** lê as palavras do mesmo modo e coloca a tradução embaixo delas, no idioma para o qual você traduz páginas. **Traduzir para** tenta outro idioma, e **Copiar tradução** copia a tradução. Apenas as palavras, nunca a imagem, vão para o [modelo auxiliar](/guide/agents-models#choose-the-helper-model), e a linha embaixo da tradução diz qual é.
- **Remover fundo** mantém o assunto da imagem sobre um fundo transparente.
- **Ampliar** deixa a imagem 2× ou 4× maior, com os detalhes redesenhados com nitidez (**Quanto maior**). Imagens com mais de 4.096 pixels de lado não têm essa opção.

Embaixo de uma nova imagem estão **Copiar**, **Salvar em um projeto** (o projeto e a pasta escolhidos ao lado de **Salvar**, com a página como origem; sem projeto escolhido, seus arquivos sem projeto) e **Baixar**.

**A primeira vez**, a coluna pergunta antes de baixar qualquer coisa.

- Essas ferramentas funcionam com as [ferramentas de imagem neste computador](/guide/library#the-picture-tools-on-this-computer): se não estiverem configuradas, aparece “Configurar as ferramentas de imagem baixa cerca de 145 MB uma única vez” com **Configurar**.
- Ler texto precisa então de cerca de 95 MB a mais, uma única vez (**Baixar e ler**): o leitor de texto e o que o executa. Grego, cirílico e árabe acrescentam cerca de 8 MB cada, e coreano cerca de 14 MB, na primeira vez que cada um for necessário.
- O removedor de fundo e o ampliador também baixam seus próprios modelos na primeira vez.
- Depois disso, as quatro ferramentas funcionam sem conexão, exceto a tradução.

**Qualidade da leitura de texto.**

- Capturas de tela e texto impresso em inglês e grego saem quase letra por letra; japonês e russo ficam muito bons, embora **Automático** leia melhor o cirílico em uma página que informa estar nesse idioma, ou com **Cirílico** escolhido.
- Fotos são mais difíceis: placas em ângulo, letras feitas à mão, letras minúsculas e logotipos levam a erros, então confira as palavras com a imagem. Árabe e coreano foram menos testados que os outros.
- Quando uma leitura é fraca ou não encontra nada, a coluna avisa, e se você tiver um modelo que enxerga imagens, ela oferece **Ler com** esse modelo: isso envia a própria imagem a ele, somente quando você pressiona o botão. A mesma oferta aparece enquanto as ferramentas de imagem não estão configuradas.

**O que permanece privado.** Ler texto, remover um fundo e ampliar uma imagem acontecem neste computador, e nenhum modelo de imagem online é usado para isso. A imagem fica esperando em uma pasta temporária, que é limpa quando você fecha a coluna ou depois de dez minutos. Abas privadas não têm esses itens, e os agentes não podem usá-los.

### Preencher este formulário

Em uma página com formulário, o navegador pode responder às perguntas com o que você já tem: seu perfil ([Seu perfil](/settings?s=memory&find=Your%20profile)), suas notas e os documentos de um projeto, como seu currículo. Ele digita as respostas na página para você revisar. **Ele nunca envia nada**: não aperta nenhum botão, nenhum link nem Enter, e, enquanto digita, o código da própria página também não consegue enviar o formulário. Enviar é com você.

**Para iniciar**, clique com o botão direito no formulário ou em um dos campos e escolha **Preencher este formulário**, ou use o chip **Preencher este formulário** na barra de endereço. O chip aparece em uma página com um formulário longo (10 campos vazios ou mais, contando uma caixa de resposta longa obrigatória como três) e nunca em um formulário de login, de busca ou de pagamento. Ele é um dos chips da página no fim da caixa de endereço, dos quais aparecem no máximo dois.

Uma coluna se abre ao lado da página com as perguntas do formulário. No rodapé dela:

- **Fontes**: marque **Perfil**, **Notas** e **Documentos**, e escolha de quem são os documentos (os de um projeto ou os **Documentos compartilhados**). As notas são as que falam de você e as do projeto escolhido.
- **Substituir o que está lá**, exibido quando alguns campos já têm algo: eles ficam como estão, a menos que você ative essa opção.
- Uma linha dizendo o que vai para onde, como “Estas perguntas e as partes do seu perfil, das suas notas e dos seus documentos que se encaixam nelas vão para o Claude Haiku (online). Nada mais da página vai.” O modelo é o [modelo auxiliar](/guide/agents-models#choose-the-helper-model).
  - **O que vai** mostra exatamente o que o Hydor envia: as instruções, as perguntas (com suas palavras, títulos e opções) e as partes das suas coisas escolhidas para elas.
  - O endereço da página, as outras palavras dela e o que os campos já contêm não são enviados, e tudo o que está guardado no cofre é retirado das suas coisas antes.
  - O programa que faz a chamada (o Claude Code, por exemplo) acrescenta detalhes próprios, como a data e o e-mail da sua conta.
- **Preencher** consulta o modelo uma vez e digita as respostas.

Cada pergunta então mostra a resposta e de onde ela veio, com as palavras em que se baseia (“Do seu perfil: …”, “De CV.pdf, página 1: …”); **Abrir** mostra essa fonte.

- **Alterar** (ou **Escrever**) digita uma resposta sua, e o botão à direita de uma pergunta (**Mostrar na página**) rola a página até o campo dela.
- Na página, cada campo ganha uma pequena marca. Clique em uma marca para encontrar a pergunta correspondente.

| Marca | Significado |
|---|---|
| Um ponto azul | Uma resposta tirada das suas coisas |
| Uma caneta | Uma escrita a partir delas (leia com cuidado) |
| Um ponto cinza | Uma que você digitou na coluna |
| Um ? | Uma não verificada |
| Um contorno tracejado | O que fica por sua conta |

**Concluído** fecha a coluna e tira as marcas; leia a página com atenção e depois envie você mesmo.

- **Não verificada**: uma resposta cujas palavras não aparecem na fonte citada, ou com um número, data, e-mail, telefone ou endereço da web que a fonte não tem, não é digitada. Ela aparece com **Usar**, caso você a queira mesmo assim.
- **Precisa de você**: algumas perguntas nunca são respondidas por você, não importa o que você tenha escrito:
  - caixas de concordância, consentimento e certificação, verificações de que você é humano, senhas, códigos e perguntas de segurança;
  - dados de pagamento e de cartão, números de identidade e bancários (passaporte, documento de identidade, CPF/imposto, carteira de habilitação, plano de saúde, IBAN);
  - perguntas sobre quem você é (gênero, idade, data de nascimento, nacionalidade, raça, religião, estado civil, orientação sexual), autorização de trabalho e patrocínio de visto, deficiência, condição de veterano, antecedentes criminais e de imigração, salário, aviso prévio e data de início.
  - Os arquivos você mesmo anexa, os campos desenhados pelo código do próprio site você mesmo preenche, e uma pergunta que suas coisas não respondem fica vazia.
- **Um formulário longo** (mais de 15 perguntas para responder, ou uma caixa de resposta longa) exige uma sessão de agente para ser respondido por inteiro, o que ainda não existe aqui. **Usar o modelo rápido nas primeiras 15 perguntas** responde essas (o botão diz quantas) e deixa o resto com você.
- Se a página mudar enquanto a coluna está aberta, ou se você trocar de aba, ela avisa, com **Ler o formulário de novo**.

**Para desativar o chip em um site**, use **Não neste site** no rodapé da coluna ou a chave **Oferecer Preencher este formulário neste site** sob [o cadeado](/guide/web#the-padlock); [Configurações do navegador → Formulários](/browser?panel=settings) lista esses sites. O item do menu de clique direito continua. Excluir os cookies e os dados de um site faz o app esquecer a chave dele.

Não há chip nem item de menu em uma [aba privada](/guide/web#private-tabs). Isso existe só no navegador do próprio app para computador, e os agentes não podem usá-lo nem ver o que ele lê.

### Você já viu isto antes

Quando a página em que você está é parecida com algo seu (uma nota, um documento de um projeto, uma página ou um artigo salvo, um artigo da wiki, um destaque), um pequeno chip pode avisar isso no fim da barra de endereço: **2 notas · Projeto X**, **uma página salva · Artigos**, **1 destaque**. Ele vem **desativado de início**: ative-o com **Mostrar “Você já viu isto antes”** em [Configurações do navegador → Páginas](/browser?panel=settings).

**Quando ele aparece.**

- Cerca de dez segundos depois que uma página abre na aba que você está olhando, e só quando a página é parecida o bastante com algo seu para quase certamente valer uma olhada. O critério para cada tipo de coisa é rigoroso no início (e as configurações dizem isso), então a maioria das páginas não mostra nada.
- No máximo um chip aparece por página: quando dois tipos combinam, o mais forte dá o nome e a coluna lista os dois.
- O chip não aparece enquanto você digita na caixa de endereço e some quando a página sai.

Ele nunca aparece:

- em uma [aba privada](/guide/web#private-tabs);
- em uma página de resultados de busca ou na página inicial de um site, em uma página que é quase só links ou tem pouquíssimas palavras, ou em uma com campo de senha;
- nos sites que nunca são lembrados (e-mail, banco, saúde, impostos, conversas de outras pessoas e similares; é a lista que [Lembrar o que as páginas dizem](/guide/web#remember-what-pages-say) mantém, com os sites que você adicionou a ela), a menos que você mesmo o ative para aquele site, e nunca em um endereço deste computador ou da sua rede, nem em um [site de chat com IA](/guide/web#ai-chat-sites);
- para o mesmo endereço (uma cópia salva da página em que você está, ou os próprios destaques dela, só diriam que você a tem).

**A coluna.** Clique no chip e uma coluna se abre ao lado da página com as correspondências: cada uma tem um título, a origem, o trecho que combinou em duas linhas, **Abrir** e **Não é útil**.

- **Abrir** abre uma nota na [Memória](/settings?s=memory), uma página salva como aba, um documento ou artigo da wiki nos arquivos do projeto dele, e um destaque na página dele.
- **Não é útil** tira a correspondência e ela nunca mais aparece neste site; marcar três em um mesmo site em uma semana desativa o chip ali.
- No rodapé, **Não neste site** desativa o chip para o site, e **Configurações** leva às [Configurações do navegador](/browser?panel=settings).

**Desativar para um site ou mudar quanto aparece.**

- Sob [o cadeado](/guide/web#the-padlock), **Mostrar correspondências das minhas coisas neste site** é uma chave enquanto o chip está ativado.
- Em **Configurações do navegador → Páginas**, **Quantas correspondências aparecem** tem **Mostrar menos**, **Como veio de fábrica** e **Mostrar mais**, que movem um pouco todos os critérios; um tipo de coisa que foi marcado como **Não é útil** em mais de um quarto dos últimos 40 chips que mostrou passa a ter, por conta própria, um critério mais rigoroso.
- **O que ele mostrou** diz quantas vezes o chip apareceu, foi aberto e foi marcado como não útil (apenas contagens, sem endereços).
- **Sites sem correspondências das minhas coisas** lista os sites para os quais você o desativou, com um × para mostrá-lo de novo ali; uma segunda lista tem os sites para os quais você o ativou apesar da lista de sites nunca lembrados.
- Limpar o histórico apaga as marcas de **Não é útil** e as contagens daquele período, e limpar cookies e dados de sites apaga as chaves dos sites e todas as marcas (veja [Configurações do navegador](/guide/web#browser-settings)).

**O que fica privado.** Tudo é calculado neste computador: o título, a descrição e as primeiras palavras da página são transformados em um vetor pelo modelo que roda aqui (a busca por significado precisa estar ativada, em [Configurações → Memória](/settings?s=memory)) e comparados com os vetores das suas coisas. Nenhum modelo é chamado, nada é enviado a lugar nenhum e as palavras da página não são guardadas.

Uma nota que combinou não é uma nota que foi usada: ver o chip ou abrir a coluna não conta como um agente tê-la usado. Isso existe só no navegador do próprio app para computador, e os agentes não podem usá-lo nem ver o que ele encontra.

### Abas privadas

Uma aba privada é uma aba que esquece. Abra uma com:

- **Ctrl+Shift+N** (**⇧⌘N** em um Mac), **Menu** (⋯) → **Nova aba privada**, ou **Nova aba privada** no fim da seção **Privado** na coluna de abas;
- [/browser?private=1](/browser?private=1) (acrescente `&url=https://example.com` para abrir esse endereço nela);
- em um link, clique com o botão direito → **Abrir link em aba privada**. Em uma aba privada esse item não existe, e **Abrir link em nova aba** abre uma aba privada (assim como os outros itens “em nova aba”, **Pesquisa** para as palavras selecionadas e **Alt+Enter** na barra de endereço).

![Uma aba privada: a seção roxa Privado na coluna de abas e o chip Privado na barra de endereço](images/web-private.webp)

Uma aba privada tem esta aparência:

- A linha dela fica na seção roxa **Privado** da coluna de abas, que diz quantas há. **Fechar abas privadas** (o × no fim do rótulo) fecha todas.
- Um chip roxo **Privado** fica no início da barra de endereço. Clique nele para ver o que uma aba privada é e guarda, com **Fechar abas privadas**.

O que uma aba privada mantém separado e esquece:

- **Logins, cookies, dados de sites e arquivos em cache** ficam na memória, separados das suas outras abas: um site em que você está conectado em uma aba normal não reconhece você em uma privada, e vice-versa. Tudo isso é esquecido quando a última aba privada fecha ou quando o app é encerrado.
- **Suas páginas não são guardadas** no seu [histórico](/guide/web#history), na lista **Fechadas recentemente** (**Ctrl+Shift+T** as ignora) nem entre as abas que reabrem na próxima vez que você iniciar o navegador. As abas que você fecha somem para sempre.
- **As extensões não rodam nela.** O bloqueador de anúncios e a ocultação de avisos de cookies funcionam como em qualquer aba, e as suas listas de sites a ocultar nos resultados de busca também (veja [Limpar os resultados de busca](/guide/web#clean-search-results)); nada é registrado.
- **Permissões** que um site pede (câmera, localização e similares) são pedidas de novo a cada vez, e sua resposta é esquecida quando a aba fecha. Um site que você bloqueou nas abas normais continua bloqueado.
- **Os downloads são salvos** na sua pasta Downloads, mas não entram na lista de downloads que a caixa de pesquisa (Ctrl+K) encontra.

O que fica, porque você pede:

- **Favoritos**, **Ler depois**, **destaques** e **Salvar** (em um projeto). Eles permanecem depois que a aba privada some e mostram a página, então só os peça quando isso não for problema.
- **Traduzindo**: a tradução funciona em uma aba privada como em qualquer aba, então as palavras da página vão para o modelo auxiliar (veja [Traduzir uma página](/guide/web#translate-a-page)); se isso importa, não traduza uma página privada.

O que uma aba privada não recebe:

- Uma aba privada não pode ser colocada em um grupo, e **Agrupar minhas abas com IA** nunca a conta nem a envia.
- **Nada dela é lido por você.** [Palavras mais simples](/guide/web#simpler-words), **Explicar palavras difíceis**, [Verificar afirmações](/guide/web#check-claims), [Quiz sobre esta página](/guide/web#quiz-me-on-this-page) e o [Modo artigo](/guide/web#paper-mode) não são oferecidos ali, e [Você já viu isto antes](/guide/web#youve-seen-this-before) nunca olha a página.
- Uma aba privada não pode ser [vigiada](/guide/web#tell-me-when) nem [verificada como produto](/guide/web#check-a-product), e nenhum preço é registrado a partir dela.
- [Alterar este site…](/guide/web#change-this-site) não é oferecido ali, e nenhum mapa das páginas dele é feito; os ajustes que você manteve continuam valendo.
- [Baixar tudo](/guide/web#download-everything) não é oferecido ali: ele guarda um registro do que baixa.
- **Os agentes nunca recebem uma aba privada.** **Perguntar** fica esmaecido, a linha **Perguntar sobre esta página** (ou **Fazer isto nesta página**) da barra de endereço e os itens **Perguntar a um agente sobre**, **Perguntar sobre esta imagem** e [ferramentas de imagem](/guide/web#image-tools) do menu de clique direito não aparecem, e o servidor se recusa a copiar a página dela para um agente (veja [Passar uma página a um agente](/guide/web#hand-a-page-to-an-agent)).

Fechar a última aba normal enquanto há abas privadas abertas deixa só as privadas; fora isso, o navegador sempre mantém uma aba aberta. As abas privadas dizem respeito apenas ao registro deste computador: os sites que você visita, seu provedor de internet e sua rede ainda podem ver aonde você vai, e um site em que você entra sabe quem você é.

### Traduzir uma página

Quando uma página está em um idioma diferente do que você lê, um botão de tradução (um pequeno ícone de **Idiomas**) aparece à direita da barra de endereço. Ele fica aceso enquanto a página está traduzida e pulsa enquanto a tradução está a caminho. Pressione-o:

![A caixa de tradução sob a barra de endereço: o idioma encontrado, Traduzir para e Traduzir](images/web-translate.webp)

- Ela informa em que idioma a página foi detectada ("Detectado: alemão"), o que o app descobre neste computador a partir das palavras da página e da própria etiqueta de idioma dela.
- **Traduzir para** é o idioma para o qual traduzir. No início, é o idioma do próprio app; escolher outro o mantém como sua escolha (ele também é **Traduzir para** nas [Configurações do navegador](/guide/web#browser-settings)), e uma página que já está traduzida é traduzida de novo para ele.
- **Traduzir** começa a tradução.
  - Enquanto trabalha, a linha abaixo diz "Traduzindo… 12 de 40 partes", e o botão vira **Mostrar original**, que devolve cada palavra da página como era.
  - Quando termina, a linha diz de que idioma foi traduzida e com qual modelo.
  - Se não foi possível, a linha diz o motivo, e o botão passa a dizer **Tentar de novo**.
- **Sempre traduzir alemão** (para o idioma encontrado) traduz as páginas nesse idioma assim que carregam, daí em diante. **Nunca traduzir alemão** faz o botão deixar de aparecer para ele. **Nunca traduzir example.com** (o site da página) faz o mesmo para esse site, seja qual for o idioma.
- **Configurações de tradução** abre as [Configurações do navegador](/guide/web#browser-settings) em **Tradução**.

O que está na tela é traduzido primeiro, depois o resto da página, e depois o que vier mais tarde, conforme você rola ou a página muda por conta própria, para que continue no seu idioma.

- O layout, os links e as imagens da página continuam como estão: só as palavras mudam, no próprio lugar.
- Campos de texto, código e partes que um site marca como não traduzíveis são deixados como estão.
- Uma página muito longa é traduzida até cerca de 150.000 caracteres além do que está na tela.

Outras formas de acessar:

- **Menu** (⋯) → **Traduzir página…** (**Mostrar original** enquanto está traduzida) abre a mesma caixa sob o menu quando o botão não aparece, como em uma página que já está no seu idioma.
- Clique com o botão direito na página, longe de um link, de uma imagem ou de palavras selecionadas, e escolha **Traduzir para alemão** (o idioma para o qual você traduz) ou, enquanto ela está traduzida, **Mostrar original**.
- Selecione algumas palavras, clique com o botão direito e escolha **Traduzir “…”** para traduzir apenas essas (até 5.000 caracteres): uma caixa de **Tradução** mostra as palavras com a tradução, uma opção de **Traduzir para** para tentar outro idioma, e **Copiar**.

Os nomes dos idiomas, no botão e nas listas, estão no idioma do app, com o nome próprio de cada idioma ao lado.

**O que é enviado, e para qual modelo.**

- Traduzir envia as palavras da página, em partes, para o modelo auxiliar do app, o que escreve os títulos das sessões e as notas da memória ([Configurações → Agentes → Modelos → Modelo auxiliar](/settings?s=models&find=Helper%20model)); as palavras que você seleciona para traduzir também vão para lá.
- Em Automático, esse modelo é o Claude Haiku pelo Claude Code, ou então o Codex, ambos online, desde que você tenha entrado neles, ou então um dos seus modelos Custom; um modelo seu neste computador mantém as palavras aqui.
- Imagens e logins nunca são enviados.
- Isso acontece quando você pressiona **Traduzir** ou os itens do menu e, para um idioma que você definiu como **Sempre traduzir**, sozinho, conforme cada página carrega: se uma página contém palavras que você quer manter privadas, não a traduza (ou coloque um modelo deste computador como auxiliar).
- Os agentes nunca veem nada disso, e suas rotas são recusadas a eles.

Uma página traduzida aparece traduzida também no [modo de leitura](/guide/web#reader-view).

### Palavras mais simples

**Palavras mais simples** reescreve o texto de uma página com palavras mais simples, no próprio idioma da página, no lugar onde está: o layout, os links e as imagens continuam. Clique com o botão direito em uma página de artigo, longe de um link, de uma imagem ou de palavras selecionadas, e escolha **Palavras mais simples**: uma caixa sob a barra de endereço oferece os níveis. Ou, no [modo de leitura](/guide/web#reader-view), pressione **Aa** e escolha um nível ali.

| Nível | O que faz |
|---|---|
| **Simples** | Linguagem clara. Uma ideia por frase, frases longas divididas, palavras do dia a dia. Nada fica de fora. |
| **Simples** | Frases curtas com palavras comuns, sem expressões idiomáticas, e termos difíceis explicados em poucas palavras. |
| **Muito simples** | Frases muito curtas com as palavras mais comuns. Um detalhe pode ser fundido com outro. |
| **Desativada**, ou **Mostrar original** | Devolve cada palavra como era. |

Enquanto está ativado, um selo na barra de endereço mostra **Palavras mais simples** e o nível (**Palavras mais simples · Simples**); pressione-o para ver os níveis, **Mostrar original**, quanto já foi feito ("Reescrevendo… 12 de 40 partes") e qual modelo fez o trabalho. Se não foi possível, a caixa diz o motivo. O que está na tela é reescrito primeiro, depois o resto, como na [tradução](/guide/web#translate-a-page). Uma página é traduzida ou simplificada, não as duas coisas.

**Um texto mais simples pode deixar detalhes de fora: confira o que for importante.** Uma parte reescrita é verificada antes de ser mostrada: se perder um número, um nome, palavras citadas, um endereço ou as palavras de um link, ou voltar muito mais curta ou mais longa, essa parte mantém as próprias palavras. Trechos curtos, como botões e rótulos, são deixados como estão.

Abrir o modo de leitura enquanto uma página está simplificada simplifica o artigo ali. Sair do modo de leitura devolve as palavras da própria página, a menos que você tenha pedido a simplificação antes de abri-lo.

**O que é enviado, e para qual modelo.** Simplificar envia as palavras da página (no modo de leitura, do artigo), em partes, para o modelo auxiliar do app, o mesmo da [tradução](/guide/web#translate-a-page) ([Configurações → Agentes → Modelos → Modelo auxiliar](/settings?s=models&find=Helper%20model)). Isso só acontece quando você escolhe um nível. Imagens e logins nunca são enviados, abas privadas não têm esse recurso, e os agentes são impedidos de usar suas rotas.

### Modo de leitura

Em uma página que tem um artigo, como uma notícia, um post de blog ou uma receita, um botão de livro (**Modo de leitura**) aparece à direita da barra de endereço. Pressione-o e o artigo aparece sozinho sobre a página, em uma coluna limpa: o site, o título, o autor, quanto tempo leva para ler ("5 min de leitura") e a data, depois o texto com suas imagens, sem os menus, os anúncios e os comentários do site.

![O modo de leitura: uma coluna limpa com o título, o autor e o tempo de leitura, e o painel Aa aberto](images/web-reader.webp)

- Pressione o botão de novo (**Sair do modo leitura**) para voltar à página, ou escolha **Menu** (⋯) → **Modo de leitura**, que fica marcado enquanto está ativado.
- Abrir um link dentro dele faz sair do modo, como ir para qualquer outra página.
- Uma página sem artigo para mostrar não tem o botão (e o item do menu fica esmaecido; se uma página se revelar sem artigo, uma nota diz "Esta página não tem artigo para mostrar no modo de leitura").

Com o modo de leitura ativado, **Aa** (**Estilo do modo leitura**) abre as opções de aparência do artigo:

- **Tamanho do texto**, com **Texto menor** e **Texto maior**: de 14 a 28 (19 no início).
- **Cores**: **Automático** (segue o visual claro ou escuro do app), **Escuro**, **Claro** ou **Sépia**.
- **Fonte**: **Com serifa** ou **Sem serifa**.
- **Palavras mais simples**: **Desativada**, **Simples**, **Simples** ou **Muito simples**, para o artigo (veja [Palavras mais simples](/guide/web#simpler-words)).
- No rodapé, **Verificar afirmações** (veja [Verificar afirmações](/guide/web#check-claims)).
- Em **Texto**:
  - **Fácil de ler**: letras um pouco afastadas e palavras mais distantes, linhas mais altas, uma coluna mais estreita, parágrafos bem separados, alinhamento à esquerda e itálico mostrado em negrito.
  - **Régua de leitura** (**Desativada** ou **Faixa**): uma faixa da altura de uma linha; o resto da coluna fica esmaecido. Ela acompanha o ponteiro, **↑** e **↓** a movem uma linha, e ela acompanha o fim de uma seleção, então o cursor de texto do teclado também a move.
  - **Me teste**, abaixo dos outros: abre [Me teste sobre esta página](/guide/web#quiz-me-on-this-page) ao lado da página.
  - **Explicar palavras difíceis**: o modelo auxiliar escolhe até 25 palavras e expressões do artigo que podem ser novas para você, e cada uma recebe um sublinhado pontilhado. Clique em uma, ou vá até ela e pressione **Enter**, para ver uma frase sobre o que significa; **Esc** a fecha. Vale para a aba em que você ativa.

**Tamanho do texto**, **Cores**, **Fonte**, **Fácil de ler** e **Régua de leitura** aparecem na hora e são mantidos para todos os artigos. As teclas de seta, **Page Down** e **Espaço** rolam o artigo (com a régua ativada, **↑** e **↓** movem a régua).

Nada sai da aba a menos que você pressione **Palavras mais simples**, **Verificar afirmações** ou **Me teste**, ou ative **Explicar palavras difíceis**: esses enviam o texto do artigo ao modelo auxiliar (**Verificar afirmações** também envia as palavras de cada afirmação ao seu provedor de busca); o resto é feito no lugar onde a página está, sem agente nem modelo.

### Modo Artigo

Em uma página que é um artigo científico, como uma no arXiv, no ACL Anthology, no OpenReview, no bioRxiv ou no medRxiv, ou uma página de editora ou universidade que traz os dados de um artigo, um selo **Artigo** aparece na barra de endereço. O app descobre isso no seu computador, a partir do que a página diz sobre si mesma; nada é enviado. Pressione-o para abrir **Artigo** na [coluna ao lado da página](/guide/web#the-column-beside-the-page):

- **O registro**: o título, os autores, o local de publicação e o ano, o DOI ou o id do arXiv, e o **Resumo**, como a página os traz. Um campo que a página não traz informa isso.
  - Ao pressionar o selo, o app pesquisa o artigo para preencher o que falta, e a primeira linha diz o que foi enviado e para onde, como "Pesquisado pelo DOI em doi.org, Crossref e OpenAlex".
  - Em outra aba, em que você não pressionou o selo, o painel mostra o que a página diz e espera por **Pesquisar**.
- **Salvar em um projeto**: guarda o artigo na [Lista de leitura](/apps/t/reading-list), no **Projeto** que você escolher (ou em nenhum), com o **PDF do artigo** quando a opção está ativada.
  - O PDF é lido com o seu login quando está no mesmo site da página (assim um artigo que sua biblioteca fornece funciona), ou então a partir de uma cópia aberta, até 50 MB.
  - **Permitir que os agentes deste projeto o leiam** coloca o PDF também no conhecimento do projeto.
  - Salvar um artigo duas vezes mantém um só registro e o completa.
- **Cópia gratuita**: onde há uma cópia aberta, quando se conhece uma (**Abrir** ou **Salvar PDF**).
- **Citado por**: quantas obras o citam, segundo o OpenAlex; pressione para ver dez delas, **Mais citados** ou **Mais recentes**, cada uma com **Abrir** e **Salvar**. O OpenAlex limita quanto se pode consultar por dia; quando esse limite acaba, o painel avisa.
- **Você já tem estes**: artigos na sua Lista de leitura com títulos parecidos com este, com o projeto e o status. Isso é calculado no seu computador. Quando você já tem este mesmo artigo, o topo do painel diz onde.
- **Copiar citação**: **BibTeX** ou **APA**.
- **Perguntar sobre este artigo**: abre [Perguntar ao lado da página](/guide/web#ask-beside-the-page) com o artigo anexado como arquivo: o registro e o texto de uma cópia aberta, ou então o que está na página. Nada começa até você enviar a pergunta.
- **Nunca neste site**: o selo **Artigo** não aparece mais neste site. O menu de clique com o botão direito do selo também tem essa opção. Para desfazer, tire o site de **Sites sem o selo Artigo** nas [Configurações do navegador](/guide/web#browser-settings).

**O que é enviado.** Nada até você pressionar o selo (ou **Pesquisar**). Uma pesquisa envia apenas o id do arXiv ou o DOI do artigo, ou então o título, para os serviços públicos que guardam registros de artigos (arXiv, doi.org, Crossref, OpenAlex). O endereço da página, o texto dela e os seus logins não são enviados a eles. Abas privadas não têm o selo **Artigo**, e os agentes são impedidos de usar as rotas do modo Artigo.

### Verificar afirmações

Clique com o botão direito em um artigo e escolha **Verificar afirmações**, ou pressione **Verificar afirmações** no rodapé do painel **Aa** da visualização de leitura. A verificação nunca é executada sozinha. Ela vale para o seu próprio navegador no app para computador, nunca para uma [aba privada](/guide/web#private-tabs).

1. Na primeira vez, um cartão explica o que vai acontecer: qual modelo recebe o texto do artigo, qual [provedor de busca](/settings?s=search&find=Providers) será consultado sobre até oito afirmações, sem incluir o site da própria página, e quantas chamadas e buscas isso representa, aproximadamente.
2. Pressione **Verificar afirmações** no cartão para continuar.
3. Uma coluna se abre ao lado da página com uma linha indicando a etapa (**Lendo…**, **Escolhendo afirmações…**, **Buscando 3 de 8**, **Avaliando 2 de 5**) e o botão **Parar**.

Cada afirmação é um cartão:

- a afirmação em uma frase própria (quem, o quê, quando) e **No artigo**, as palavras do próprio artigo sobre ela;
- as evidências: uma citação de cada outro site que diz o mesmo ou algo diferente, com o site, a data e um link fornecido pela busca;
- por último, uma linha: **Confirmada**, **Contestada** ou **Evidências insuficientes**, com o motivo, e **Mostrar na página**. Em **Contestada**, a própria linha do modelo sobre como as fontes divergem aparece como nota.

As afirmações aparecem sublinhadas na página, e também na visualização de leitura: linha contínua para **Confirmada**, ondulada para **Contestada** e pontilhada para **Evidências insuficientes**, de modo que a cor não é o único sinal. Clique com o botão direito em uma delas para ver **Mostrar esta verificação**. **Verificar de novo**, no topo, executa tudo outra vez; **Parar** encerra uma verificação, e os sublinhados somem.

**A conclusão é definida por código, nunca pelo modelo.**

- Uma citação só vale quando é encontrada palavra por palavra no resultado de onde veio.
- **Confirmada** exige citações que digam o mesmo em pelo menos dois sites diferentes; dois resultados do mesmo site, ou dois sites que repetem a notícia de uma mesma agência, contam como um só.
- **Contestada** exige uma citação que diga algo diferente e pelo menos dois resultados utilizáveis; quando as fontes dizem as duas coisas, as duas aparecem.
- Qualquer outro caso é **Evidências insuficientes**, e esse é o resultado mais comum.
- Resultados que repetem o artigo e o site da própria página ficam de fora.
- O rodapé da coluna diz: isto é uma busca em outras páginas, não um veredito. Não há pontuação nem avaliação de nenhum site.

**Aprofundar** em uma afirmação a entrega ao app **Relatório de pesquisa aprofundada** (ele avisa: "Vários minutos, muitas chamadas ao modelo; envia a afirmação, o título da página e o site"); **Abrir o relatório** aparece quando termina.

**O que é enviado, e somente quando você pressiona:**

- O texto do artigo (até 12.000 caracteres) vai para o [modelo auxiliar](/settings?s=models&find=Helper%20model) na primeira chamada.
- Depois disso, seguem apenas cada afirmação e o que foi encontrado sobre ela, e só as palavras da afirmação (no máximo duas consultas) vão para o seu provedor de busca: com o Naget Search, isso dá cerca de 4 créditos por busca, e cerca de 10 chamadas ao modelo e de 8 a 16 buscas por página.
- Se a cota do provedor acabar, a verificação para e a coluna cita as afirmações que ficaram sem verificar.
- Um modelo neste computador mantém o lado do modelo local; as buscas ainda vão para o seu provedor.

Uma verificação fica guardada para a página neste computador por 30 dias (as últimas 20 páginas), então pressionar de novo sobre as mesmas palavras a mostra sem pagar duas vezes. [Limpar o histórico](/guide/web#history) as remove. Os agentes são impedidos de acessar tudo isso.

### Páginas escuras

**Menu** (⋯) → **Páginas escuras** (marcado enquanto está ativado), ou **Páginas escuras** nas [configurações do Navegador](/guide/web#browser-settings), mostra as páginas da web no modo escuro. Um site que tem um visual escuro próprio o usa, como faz quando o seu computador está configurado para o modo escuro; uma página sem esse visual é escurecida pelo modo escuro automático do próprio navegador, de modo que seus fundos claros ficam escuros e o texto fica claro.

Ele começa desativado, vale para todas as abas ao mesmo tempo e não afeta os navegadores dos agentes.

Algumas páginas ficam estranhas quando escurecidas (imagens, gráficos, cores que tinham significado). Para mostrar um site como ele é, clique no cadeado dele e desative **Páginas escuras neste site** (a chave aparece ali enquanto Páginas escuras está ativado). Esses sites aparecem em **Sites mostrados como são**, nas configurações do navegador, onde o × ao lado de um deles volta a mostrar esse site escuro.

### Ler depois

Deixe uma página reservada para quando tiver tempo. Só páginas da web (http e https) podem ser reservadas. Maneiras de adicionar uma:

- Abra **Menu** (⋯) → **Ler depois** e pressione **Adicionar esta página** no topo do painel.
- Clique com o botão direito na página e escolha **Ler esta página depois**, ou em um link e escolha **Ler link depois**.

Uma nota diz "Adicionada a Ler depois"; uma página que já está na lista volta a ficar na espera, no topo. Enquanto a página em que você está aguarda na lista, o botão do painel mostra **Na sua lista**.

A lista aparece em dois lugares: na coluna de abas, como **Ler depois** (veja [A coluna de abas](/guide/web#the-tab-column)), e em um painel próprio na coluna ao lado da página: **Menu** (⋯) → **Ler depois** (o menu informa quantas páginas estão esperando), ou vá para [Ler depois](/browser?panel=later).

- Sob o título, o painel tem uma caixa, **Pesquisar na sua lista Ler depois**, que reduz a lista às páginas cujo título ou endereço contenham as suas palavras.
- Da mais nova para a mais antiga, cada linha mostra o ícone do site, o título da página e, embaixo, o site e quando você a adicionou ("Adicionada hoje") ou a marcou como lida.
- Clique em uma linha, ou em **Abrir**, para abrir a página em uma nova aba.
- **Marcar como lida** a tira da lista; **Mostrar lidas** (exibido depois que você lê uma) traz de volta as páginas que você leu, onde **Marcar como não lida** coloca uma de volta na espera, e **Ocultar lidas** as guarda de novo.
- **Remover** a esquece.
- Sem nenhuma página reservada, o painel diz "Nada reservado para ler depois".

Como os seus favoritos, a lista é só sua: os agentes nunca a veem e são impedidos de acessar as rotas que a fornecem.

### Histórico

Pressione **Ctrl+H**, ou **Menu** (⋯) → **Histórico**, ou vá para [Histórico](/browser?panel=history). O painel lista as páginas que você visitou no seu próprio navegador, da mais recente para a mais antiga, por dia ("Hoje", "Ontem" e depois a data), cada uma com a hora, o ícone do site, o título e o endereço.

- A caixa de busca, **Pesquisar no histórico**, encontra páginas pelas palavras dos títulos e endereços.
- Clique em uma página para abri-la na aba aberta, ou Ctrl+clique (⌘+clique no Mac) para abrir em uma nova aba. O **×** ao lado de uma página a tira do histórico. **Mostrar mais antigos** carrega mais.
- Uma página cujas palavras são guardadas (veja [Lembrar o que as páginas dizem](/guide/web#remember-what-pages-say)) tem um **⋯** ao lado do **×**: **Esquecer o texto desta página** exclui o que foi guardado do que ela dizia e nunca mais o guarda; a linha continua no seu histórico.
- **Fechadas recentemente** (quando você não está pesquisando) lista as abas que você fechou há pouco: clique em uma para abri-la de novo. **Ctrl+Shift+T** abre a mais recente.
- **Limpar dados de navegação…** abre as configurações nessa parte.

O seu histórico fica neste computador, no banco de dados do próprio app, e só a sua própria navegação o alimenta.

- Ele guarda páginas da web e arquivos, a página em que cada aba termina e o título dela depois que se define.
- Páginas em [abas privadas](/guide/web#private-tabs) nunca são adicionadas, e uma aba privada que você fecha não aparece em **Fechadas recentemente**.
- As últimas 20.000 páginas são mantidas; as mais antigas saem primeiro.
- Os agentes nunca o veem.
- É dele que as [sugestões](/guide/web#suggestions) da barra de endereço se alimentam.

Para trazer o histórico dos seus outros navegadores, use **Importar** no rodapé do painel (ele aparece quando você não está pesquisando), como no painel de Favoritos.

1. O painel lista os navegadores deste computador que têm histórico, os mesmos de quando você [importa favoritos](/guide/web#bring-in-bookmarks), uma linha para cada perfil quando um navegador tem vários, cada uma com quantas páginas entrariam ("8.931 páginas").
2. Pressione **Importar** e as últimas 20.000 páginas dele entram: cada uma mantém o título, quando você a visitou pela última vez, quantas vezes e quantas vezes você digitou o endereço, para que as [sugestões](/guide/web#suggestions) da barra de endereço as classifiquem como aquele navegador fazia.
3. Uma nota diz "8.931 páginas importadas" quando termina (ou "O seu histórico já tem tudo isso"), e o painel diz "Nenhum outro navegador com histórico foi encontrado neste computador." quando não há de onde importar.

As páginas que você já tem mantêm a visita mais recente e as contagens maiores, então importar de novo não adiciona nada em dobro. O seu histórico continua guardando apenas as últimas 20.000 páginas, com as mais antigas saindo primeiro, e tudo fica neste computador: os agentes nunca o veem.

Alguns navegadores exigem um passo antes:

- Um navegador que trava o histórico enquanto está aberto diz "Feche o Google Chrome e tente de novo: ele trava o histórico enquanto está aberto"; feche-o e pressione **Importar** de novo. O Firefox pode ficar aberto.
- O Safari guarda o histórico onde o macOS o protege, como faz com os favoritos. Até você permitir, a linha dele diz "O Hydor pode não ler o histórico do Safari: permita em Ajustes do Sistema → Privacidade e Segurança → Acesso Total ao Disco".
  - A linha dele mostra **Abrir Ajustes do Sistema** no lugar de **Importar**: ele abre Ajustes do Sistema → Privacidade e Segurança → Acesso Total ao Disco, onde você ativa o Hydor (adicione-o com **+** se não estiver na lista).
  - Quando você volta ao Hydor, ele verifica de novo, e a contagem do Safari e o **Importar** aparecem.
  - Se ainda assim não conseguir ler o Safari, a linha acrescenta "Permitiu? O macOS pode querer que o Hydor seja reaberto antes: saia do Hydor e abra-o de novo."

Os arquivos que o seu navegador baixa também ficam em uma lista: o nome de cada um, onde foi salvo e o endereço de onde veio, os últimos 5.000.

- **Limpar dados de navegação** com **Histórico de navegação** marcado limpa essa lista também, os [preços registrados nas suas visitas](/guide/web#price-history-and-alerts), as [verificações de produtos](/guide/web#check-a-product) e as [verificações de afirmações](/guide/web#check-claims), para o mesmo período (os arquivos continuam onde foram salvos). Uma página, favorito ou download que sai leva junto o seu lugar na busca por significado.
- A caixa de busca (Ctrl+K) encontra o seu histórico, favoritos, downloads, os [chats de IA](/guide/web#ai-chat-sites) que você guarda e, com [Lembrar o que as páginas dizem](/guide/web#remember-what-pages-say) ativado, as **Páginas que você leu**, pelas palavras e pelo assunto, em **Navegador** dentro de **Buscar em** (veja [Pesquise tudo com Ctrl+K](/guide/start#search-everything-with-ctrlk)).
- Os agentes nunca veem o seu histórico, favoritos ou downloads; os chats de IA que você guarda eles podem pesquisar.

### Destaques

Marque palavras em uma página e elas continuam marcadas. Selecione algumas palavras, clique com o botão direito e escolha **Destacar**: elas são marcadas na hora, em um amarelo suave que também fica legível em páginas escuras, e guardadas. Cada vez que você abre essa página de novo, as palavras são encontradas e marcadas, e de novo um instante depois no caso de uma página que monta o conteúdo depois de carregar.

Clique com o botão direito dentro de um destaque e escolha **Remover destaque** para tirá-lo. As palavras da própria página não são alteradas, apenas envolvidas, então copiar o texto de uma página dá as mesmas palavras.

- Uma página é a mesma página seja o que for que venha depois do endereço: um `#fragment` ou parâmetros de rastreamento (`utm_…`, `fbclid` e semelhantes) não importam, e `http`, `https` e `www.` contam como um só.
- Cada destaque guarda as suas palavras, um pouco do texto antes e depois delas (para achar o lugar certo quando as mesmas palavras aparecem duas vezes), o título da página, quando você o fez e, se você adicionar uma, uma nota.
- Uma página que tem destaques mostra uma pequena marca amarela em **Menu** (⋯), e **Menu** (⋯) → **Destaques** diz quantos são. Ele abre a coluna ao lado da página com os destaques dela, ou vá para [Destaques](/browser?panel=highlights). Cada um tem:
  - **Mostrar na página**, que rola até ele;
  - **Copiar**, que copia as palavras dele;
  - **Adicionar uma nota** (ou **Editar a nota**), que escreve uma nota que aparece quando você aponta para o destaque na página;
  - **Excluir**, que o tira.
- **Perguntar a um agente sobre isto** começa uma sessão com o endereço da página e os destaques dela citados, com as suas notas.
- As palavras que não podem mais ser encontradas (a página mudou) continuam na lista e simplesmente não são marcadas.
- Um destaque comporta até 5.000 caracteres e uma página até 500 destaques.
- Palavras em um campo de texto e as partes ocultas de uma página não são marcadas. Nem as palavras em um frame dentro da página (outra página mostrada nela): ali o menu não tem **Destacar**. Palavras dentro dos componentes da própria página são marcadas como quaisquer outras.

Os seus destaques ficam neste computador, no banco de dados do próprio app, e os agentes nunca os veem: as rotas deles os recusam aos agentes. Eles só chegam a um agente quando você pressiona **Perguntar a um agente sobre isto**, e então só vão o endereço dessa página e os destaques dela.

### Avisar quando…

Monitore uma página, ou uma parte dela, e receba um aviso no celular e no computador quando ela mudar do jeito que você disser: um preço abaixo de um valor, um ingresso de volta à venda, horários que abrem, uma nota que sai. No navegador, clique com o botão direito em uma página e escolha **Monitorar esta página…**, ou clique com o botão direito em algumas palavras ou em uma imagem (ou selecione as palavras antes) e escolha **Monitorar esta parte…**.

O formulário abre na coluna ao lado da página, com um anel em volta da parte escolhida:

- **Parte monitorada** mostra o que está sendo monitorado, em palavras; **Ampliar** e **Reduzir** deixam a parte maior ou menor.
- **Avisar quando** aceita o que você escrever com as suas próprias palavras: “preço abaixo de €300”, “de volta ao estoque”, “não contém mais “esgotado””, ou “horários de janeiro abertos”. A linha abaixo diz como o texto é entendido. Se ficar vazio, você é avisado sobre qualquer mudança.
  - Preços, estoque e palavras que aparecem ou somem são verificados sem um modelo.
  - Para qualquer outra coisa, o [modelo auxiliar](/settings?s=models&find=Helper%20model) do app lê o texto antigo e o novo da parte quando ela muda e decide (no máximo 6 vezes por dia para um monitoramento, 30 por dia no total; depois disso, você é avisado da mudança sem uma avaliação).
- **Com que frequência** a verificação é feita vai de **A cada 15 minutos** a **Uma vez por dia**, e **Até** diz quando ela para: **Avisar uma única vez**, **Continuar monitorando** ou **Uma data**.
- A caixa no final diz onde a página será verificada, depois de uma verificação de teste. Quando os dois funcionam, você pode escolher.
  - Uma página **Verificada no servidor do Hydor** é verificada mesmo com a janela do app fechada.
  - Uma página que o servidor lê de forma diferente, porque é desenhada por scripts ou exige a sua entrada, é **Verificada só com este app aberto**: ela é carregada no app para desktop com as suas próprias contas conectadas e fica esperando enquanto o app está fechado.

Pressione **Começar a acompanhar**. A primeira verificação é o ponto de partida: você só é avisado do que mudar depois dela (um preço que já está abaixo do seu valor avisa você na próxima vez que chegar lá).

Um aviso chega quando a condição passa a se cumprir, com uma frase sobre o que mudou (“O preço passou de €329 para €289”): como notificação nos dispositivos em que você ativou as notificações, neste computador e na sua [Caixa de entrada](/inbox), onde **Dispensar** guarda o aviso. Um preço precisa voltar além do seu valor em 1 % para poder avisar você de novo.

**Menu** (⋯) → **Monitoramentos** (com quantos estão em andamento) lista os monitoramentos, ou vá para [Monitoramentos](/browser?panel=watches).

- Cada um mostra o que lê agora, a condição, quando foi verificado e o estado: **Monitorando**, **Aguarda o app**, **Pausado** ou **Concluído**. Clique em um para ver o registro das verificações.
- O **⋯** dele tem **Verificar agora** (no máximo uma vez por minuto), **Editar**, **Pausar** ou **Retomar** (**Monitorar de novo** quando concluído), **Abrir página** e **Excluir**, que leva junto o registro.
- No celular, um aviso abre a lista dos seus monitoramentos, onde você também pode pausar, editar e excluir.

Como as verificações funcionam:

- As verificações são visitas educadas: nunca mais de uma a cada 15 minutos, uma de cada vez por site, esperando quando o site pede e recuando depois de falhas.
- Relógios, contadores e anúncios que mudam a cada carregamento são aprendidos e deixados de fora (a segunda verificação, um minuto depois da primeira, ajuda nisso). Um monitoramento que muda toda vez sem nada estável avisa isso, com **Reduzir a parte**.
- Um monitoramento se pausa sozinho depois de cinco verificações seguidas com falha, ou quando a parte não é encontrada três vezes seguidas. Um site que pede para confirmar que há uma pessoa presente não é contornado: verifique esse monitoramento no app, com as suas próprias contas conectadas.
- Pode haver 100 monitoramentos em andamento, 20 deles em um mesmo site. Abas privadas não podem ser monitoradas.

Os monitoramentos são só seus: eles não estão entre as [tarefas agendadas](/guide/tasks), e os agentes nunca os veem, nem suas rotas.

### Histórico de preços e alertas

Em uma página que informa aos mecanismos de busca sobre o seu produto, como as páginas de muitas lojas fazem, o preço e o estoque são lembrados quando você visita (nunca em uma [aba privada](/guide/web#private-tabs)). Quando há algo a dizer, aparece um pequeno chip no fim da caixa de endereço:

- o preço com a variação (“€289”, uma seta e “€40”);
- **Monitorando** com o que você pediu;
- ou, quando uma [verificação do produto](/guide/web#check-a-product) da última semana encontrou o mesmo item mais barato em outra loja, esse preço (“€260 em outro lugar”).

Ele é um dos chips da página: no máximo dois aparecem, os demais ficam listados na caixa do cadeado, e uma janela estreita lista o preço lá. Pressione-o para ver:

- os preços registrados, como uma linha (aponte para um ponto para ver a data e a loja), com o **Menor preço** e o **Maior preço**. O mesmo produto em duas lojas compartilha um só histórico. O rodapé diz o que ele é, como “Registrado por você: 14 visitas desde 2 de out.”: o seu próprio histórico, não todos os preços que o produto já teve.
- **Avisar quando o preço estiver abaixo de**, com 5 % abaixo do preço de hoje já preenchido, e depois **Começar a acompanhar**.
- **Avisar quando voltar ao estoque**, enquanto o produto estiver esgotado.
- **Verificar este produto**, que o compara com outras lojas e reúne o que os outros dizem (veja [Verificar um produto](/guide/web#check-a-product)).
- **Esquecer este produto**, que exclui o que foi registrado sobre ele e a sua verificação (os monitoramentos dele continuam na lista).

Esses alertas são monitoramentos, como os de [Avisar quando…](/guide/web#tell-me-when): verificados a cada hora, avisam você uma vez, e são alterados ou excluídos em **Monitoramentos**. As verificações deles somam ao histórico, então um produto monitorado constrói um histórico sem visitas.

Em uma página de produto que ainda não tem chip, **Monitorar esta página…** oferece **O preço**, **O estoque** ou **As palavras da página** (e **Qual preço?** quando a página tem vários, como em tamanhos). Quando você aponta para um preço que corresponde aos dados da loja, são os dados que passam a ser monitorados; quando eles diferem, o formulário avisa e monitora o que você vê.

Algumas lojas não publicam dados de produto (as páginas delas não têm chip): **Monitorar esta parte…** funciona nelas. Os preços registrados ficam neste computador; [limpar o histórico](/guide/web#history) limpa os das suas visitas.

### Verificar um produto

Na página de um produto, clique com o botão direito e escolha **Verificar este produto**, ou pressione o chip de preço e depois **Verificar este produto**. Uma coluna abre ao lado da página e preenche quatro partes à medida que chegam, cada uma dizendo o que está fazendo. Isso vale para o seu próprio navegador no app para desktop, nunca para uma [aba privada](/guide/web#private-tabs).

- **Mesmo item em outros lugares**: outras lojas, cada uma com o seu preço, se tem o item e um link simples, ou **preço não lido** quando a loja não fornece dados.
  - Uma loja que publica o código de barras (GTIN) da página, ou o número da peça e a marca, vende o mesmo item; uma que corresponde só à marca e às palavras do modelo é marcada como **Provavelmente o mesmo item**.
  - Itens parecidos ficam de fora: outro número de modelo, outro tamanho, um Pro ou um Max, uma capa ou uma peça de reposição. O mesmo vale para a própria loja da página (também sob o endereço de outro país) e para um site com nome parecido com o do fabricante, com uma letra diferente.
  - Nenhuma moeda é convertida, e a entrega não é contada.
- **O que dizem os donos**: alguns pontos de discussões e avaliações independentes, cada um com uma frase curta citada da fonte e um link para ela. Um ponto cuja citação não é encontrada na fonte não é mostrado.
- **Defeitos conhecidos e recalls**: recalls da lista da US Consumer Product Safety Commission cuja marca e palavras do modelo são as do produto, e defeitos encontrados pela busca, cada um com a sua citação (**citado do trecho mostrado pela busca** marca um tirado apenas do resultado da busca).
  - Recalls de outras regiões são procurados apenas pela busca. Não encontrar nenhum não mostra que não existe.
- **As avaliações parecem verdadeiras?**: contagens, não um veredito. Cada uma diz o que pode e o que não pode significar, ou **Não há dados suficientes para dizer**. Mostra:
  - as estrelas da página ao lado das de outras lojas e avaliadores;
  - como as estrelas se distribuem, e se muitas avaliações vieram em poucos dias (quando os dados da página listam pelo menos 30);
  - quantas das avaliações da página dizem que foram gratuitas, recompensadas ou não verificadas (quando aparecem pelo menos 20).

Não há nota nem pontuação, e nenhum vendedor é chamado de falso. No rodapé: os links são os endereços das próprias lojas, sem rastreamento; o Hydor não acrescenta nada a eles e não ganha nada com eles; depois, quantos pontos ficaram de fora e o que a verificação usou.

**O que é enviado, e só quando você pressiona:**

- O nome, a marca, o código de barras e o número da peça do produto vão para o seu [provedor de busca](/settings?s=search&find=Providers) (4 ou 5 buscas; com o Naget Search, cerca de 3 créditos cada, ou seja, cerca de 15 por verificação), e algumas buscas citam o seu país, de [Sobre você](/settings?s=apps&find=About%20you).
- O servidor do Hydor busca até 14 páginas de lojas e avaliações e envia os trechos delas ao [modelo auxiliar](/settings?s=models&find=Helper%20model) (geralmente uma pergunta, no máximo duas).
- O nome da marca vai para a lista de recalls dos EUA.
- O endereço da página, a sua conta e o seu histórico não são enviados.

Uma verificação leva de quinze segundos a alguns minutos, a maior parte com o modelo escrevendo. O resultado fica guardado por 7 dias neste computador: pressionar de novo o mostra sem novas buscas, **Verificar de novo** no topo o executa outra vez, e [limpar o histórico](/guide/web#history) ou **Esquecer este produto** o remove.

### Fazer perguntas sobre esta página

Em uma página que tem um artigo (ou um vídeo do YouTube, veja abaixo), clique com o botão direito e escolha **Fazer perguntas sobre esta página**, ou abra **Aa** na [visualização de leitura](/guide/web#reader-view) e pressione **Me teste** no rodapé. Uma coluna abre ao lado da página. Isso vale para o seu próprio navegador no app para desktop, nunca para uma [aba privada](/guide/web#private-tabs).

A primeira linha diz para onde vão as palavras: **O texto do artigo foi para** o [modelo auxiliar](/settings?s=models&find=Helper%20model), como o Claude Haiku.

- Até 12.000 caracteres são lidos em uma chamada, e um artigo mais longo em até três (36.000 caracteres no total; a coluna avisa quando o final de uma página longa ficou de fora).
- O modelo cria até 10 **cartões** (uma pergunta e a resposta, ou uma frase com uma lacuna) e **5 perguntas** com quatro alternativas, cada uma com o trecho de onde veio.
- Um item cujas palavras citadas não estão nesse trecho é descartado, e a coluna diz quantos (“1 de fora: a citação não está na página”), de modo que nada na lista é algo que a página não disse.

O que você pode fazer com eles:

- **Os cartões**: cada um vem marcado. Desmarque um que você não quer, **Editar** a pergunta ou a resposta, abra **Da página** para ler o trecho com a citação em negrito, ou pressione **Mostrar na página**, que marca o trecho na página por alguns segundos (nada é guardado).
- **Adicionar ao baralho**: escolha um baralho, ou **Novo baralho**, com o nome da página e em um **Projeto**, se você escolher um.
  - O baralho que você usou por último para um site é escolhido na vez seguinte. Um cartão cuja pergunta um baralho já tem não é adicionado duas vezes.
  - Depois do seu primeiro baralho, uma linha abaixo dos cartões oferece **Lembrar-me**, que ativa o lembrete descrito abaixo. Depois, **Abrir Estudo** vai para o [Estudo](/guide/web#study).
- **Fazer o quiz**: as cinco perguntas, uma de cada vez, com **Verificar** e o motivo depois de cada uma. Uma pergunta que você errou tem **Adicionar como cartão**, que a coloca no baralho como um cartão.
- **Criar de novo** pede ao modelo mais uma vez e descarta o que a coluna mostrava.

**Um vídeo do YouTube.** Em uma página de vídeo do YouTube, o mesmo item do clique com o botão direito lê as legendas do vídeo no lugar de um artigo, e a primeira linha diz **As legendas do vídeo foram para** o modelo.

- Para lê-las, ele pressiona o botão **Mostrar transcrição** da própria página, espera até três segundos, lê as linhas e fecha o painel de novo; nada mais na página é pressionado.
- As legendas são cortadas em janelas de cerca de 45 segundos, e cada cartão e pergunta mostra o momento em que a sua janela começa, ao lado de **Da página** (1:23).
- Não há **Mostrar na página** para um vídeo, e no [Estudo](/guide/web#study) **Abrir a página** abre o vídeo naquele segundo.
- Um vídeo sem transcrição diz “Este vídeo não tem legendas para ler”.

**Criar cartões a partir dos destaques.** Na coluna de [Destaques](/guide/web#highlights), **Criar cartões** cria cartões com os destaques desta página, a partir das palavras que você marcou e das notas que escreveu (até 40 destaques e 12.000 caracteres, em uma chamada); na lista de todos os seus destaques, o grupo de cada página também tem esse botão. Abaixo do botão, uma linha diz as palavras de quem vão para qual modelo antes de você pressionar. O trecho do cartão é o próprio destaque.

**O que é enviado, e só quando você pressiona.** O texto do artigo (ou as palavras e notas dos destaques que você escolheu) vai para o modelo auxiliar, e nada mais: nem o endereço da página, nem as suas contas conectadas, nem o seu histórico. Os cartões ficam neste computador. **Configurações → Notificações → Estudo** tem o lembrete e quantos cartões novos a página mostra por dia. Os agentes são impedidos de usar as rotas de Me teste e de Estudo.

### Estudo

[Estudo](/study) é onde ficam os cartões que você guardou. Ele não tem lugar na barra de ícones: acesse por **Abrir Estudo** na coluna do Quiz, pela caixa de busca (Ctrl+K, digite “Estudo”) ou pelo lembrete. No celular é a mesma página, com um cartão por tela.

- **Baralhos**: cada um mostra seus cartões e quantos há para revisar, com **Revisão**, um lápis para renomeá-lo e uma lixeira para excluí-lo junto com os cartões. Toque em um baralho para ver seus cartões, encontrar um pelas palavras, editar a pergunta ou a resposta, ou excluí-lo. **Revisar N cartões**, no alto, revisa todos os baralhos.
- **Revisão**: a pergunta; **Mostrar resposta** (**Espaço** ou **Enter**); depois a resposta, o trecho de onde ela veio e **Abrir a página**, que abre a página no seu navegador com o trecho marcado.
  - Depois diga o quanto você sabia: **De novo**, **Difícil**, **Bom** ou **Fácil** (**1**, **2**, **3**, **4**).
  - O cartão volta quando você está prestes a esquecê-lo: um cartão novo aparece de novo em um ou dez minutos, e depois de dias, depois de semanas. Um cartão que você errou volta na mesma sessão de estudo.
  - **Parar por ora** deixa o resto para depois.
- **Como é agendado.** O agendamento é o FSRS-6, o agendador por trás do modo mais novo do Anki, escrito dentro do app e mantido fiel à sua referência por um teste; ele visa a lembrança de 90 % do que vence. É calculado no seu computador, então um computador e um celular que o usam compartilham um só agendamento.
- **Novos cartões por dia**: 10 no início, o máximo de cartões novos que a página mostra por dia (**Configurações → Notificações → Estudo → Novos cartões por dia**). Os cartões vencidos sempre são mostrados.

**O lembrete.** Desativado no início. Ative [**Cartões para revisar**](/settings?s=notifications&find=Cards%20to%20review) e o app envia uma notificação por dia, na hora que você escolher, quando pelo menos 5 cartões estiverem vencidos ou novos, e nenhuma se você já tiver revisado naquele dia. Ela traz uma contagem, nunca as palavras de um cartão, vai para o seu celular e para as notificações do app de computador, e abre o Estudo.

Seus baralhos, cartões e revisões ficam no banco de dados do próprio app, neste computador. Eles não são notas da memória nem documentos de conhecimento, **Limpar dados de navegação** não os apaga, e os agentes têm as rotas deles recusadas: o que você estuda mostra o que você leu.

### Sites de conversas de IA

No [ChatGPT](https://chatgpt.com), no [Claude](https://claude.ai) e no [Gemini](https://gemini.google.com), seu próprio navegador pode guardar suas conversas neste computador e inserir em uma mensagem o que o Hydor sabe sobre você. As duas opções ficam desativadas até você ativá-las para aquele site: no [cadeado](/guide/web#the-padlock) do site ou em [Configurações do navegador](/browser?panel=settings) → **Sites de IA**. Nenhuma funciona em uma [aba privada](/guide/web#private-tabs), e nada nunca é enviado por você.

**Manter minhas conversas.** Com a opção ativada, as conversas que você tem ou abre naquele site são guardadas como **Conversas de IA**.

- Enquanto uma conversa é a página em primeiro plano, suas palavras são lidas a cada 15 segundos, depois que uma resposta termina: as suas e as das respostas, como texto (não arquivos, imagens nem o que o código imprimiu).
- Só as páginas que você abre são lidas, nada é buscado no site e nenhum modelo é consultado.
- Conversas temporárias (as conversas temporárias do ChatGPT e do Gemini, as conversas anônimas do Claude) nunca são guardadas, nem links compartilhados e outras páginas.
- Uma conversa longa que mostra só uma parte de si mesma é montada conforme você rola por ela.

O que você pode fazer com as conversas:

- **Encontrá-las.** **Menu** (⋯) → **Conversas de IA**, ou [Conversas de IA](/browser?panel=chats) (o menu a mostra quando um site guarda conversas ou quando há conversas guardadas), lista-as por dia, cada uma com seu site, título e primeira pergunta.
  - **Pesquisar suas conversas de IA** as encontra pelas palavras e, com a [busca por significado](/guide/memory#search-by-meaning) ativada, pelo assunto. A caixa de busca (Ctrl+K) também as encontra, em **Conversas de IA**.
- **Ler e anotar.** Abra uma para lê-la.
  - **Lembrar disto** (o botão em uma mensagem) cria uma nota a partir dela: as palavras que você selecionou na mensagem, ou toda ela, até 500 caracteres, que você edita antes. Escolha **Suas notas** ou um projeto e **Salvar nota**.
  - O histórico da nota diz “De uma conversa do Claude em 3 de dezembro”. Nada é anotado sozinho.
- **Abrir ou esquecer.** **Abrir no site dela** abre a conversa de novo. **Esquecer esta conversa** a exclui deste computador e nunca mais a guarda, mesmo que você a abra; a conversa no site continua como está.
- **Os agentes podem pesquisá-las.** Seus agentes podem pesquisar as conversas que você guarda, sempre que ajudar, sem perguntar: eles recebem as trocas que correspondem, cada uma com seu site, título e data. Nada mais da sua navegação é dado a eles, e o que nunca foi guardado (abas privadas, conversas temporárias, sites com a opção desativada) não está lá para ser encontrado.
- **Por quanto tempo ficam.** As conversas são guardadas por dois anos, no máximo 5.000, e as mais antigas saem primeiro.
  - [Configurações do navegador](/browser?panel=settings) → **Limpar dados de navegação** → **Conversas de IA** as exclui (as que mudaram no intervalo de tempo que você escolher).
  - Desativar uma opção para de guardar as conversas daquele site; as que já foram guardadas ficam até você esquecê-las ou limpá-las.
- **Conversas antigas** vêm da exportação que o ChatGPT ou o Claude enviam por e-mail: marque **Guardar também as próprias conversas** em [Trazer de outros assistentes](/guide/memory#bring-in-from-other-assistants).

**Adicionar o que o Hydor sabe.** Com a opção ativada, um botão **Adicionar o que o Hydor sabe** aparece na barra de endereço naquele site, e um clique com o botão direito na caixa de mensagem também o oferece. Qualquer um abre uma coluna ao lado da página:

1. Ela lê o que está na caixa de mensagem e mostra linhas do [seu perfil](/guide/memory#your-profile) e notas que combinam com o que você digitou, com as cinco primeiras marcadas. As notas de um projeto só aparecem quando você o escolhe em **Notas de um projeto**. A correspondência é feita neste computador; nenhum modelo é consultado.
2. Abaixo delas está o texto que será inserido, que você pode alterar, com o seu tamanho. Ele tem no máximo 1.200 caracteres no início (**Máximo de caracteres inseridos em uma mensagem** em **Sites de IA** define de 600 a 4.000). Chaves, senhas e qualquer coisa do seu cofre são retiradas dele.
3. **Inserir na caixa** o coloca antes das suas palavras, e **Copiar** o copia em vez disso.
   - Nada é pressionado nem clicado na página: você o lê e o envia por conta própria, e a linha sob o texto diz para qual site ele vai quando você enviar.
   - Quando o texto não pode ser inserido, ele é copiado para você (“Não foi possível inserir: copiado no lugar”).

**Ler a caixa de novo** (a seta no alto da coluna) lê a caixa depois que você digita mais.

**Quando um site muda.** O que o Hydor sabe sobre as páginas de cada site é atualizado a partir do repositório público do app, sem esperar uma nova versão (a requisição não leva nada seu).

- Se a página de uma conversa não fornecer mensagens três vezes seguidas, **Manter minhas conversas** para ali em vez de guardar uma conversa pela metade.
- O cadeado e as configurações então dizem “O Hydor não consegue ler o ChatGPT agora; Adicionar o que o Hydor sabe continua funcionando”, com **Copiar detalhes** para colar em um relatório (sem endereço nem palavras suas).
- Desativar e reativar a opção tenta de novo.
- **Excluir**, em **Cookies e dados do site** no cadeado, ou limpar **Cookies e dados do site**, desativa as opções do site.

### Lembrar o que as páginas dizem

Desativado no início. Ative em [Configurações do navegador](/browser?panel=settings) → **Páginas** → **Lembrar o que as páginas dizem**, e seu próprio navegador guarda as palavras das páginas que você lê, neste computador, para que você encontre uma página por algo que ela disse e não só pelo título: um número em uma tabela, o nome de uma biblioteca, uma frase de que você se lembra pela metade.

- **O que conta como lida.**
  - A página em primeiro plano, em uma aba que não é [privada](/guide/web#private-tabs) e está visível, conta como lida após 30 segundos nela, ou quando você rolou um quarto do caminho para baixo.
  - No [modo de leitura](/guide/web#reader-view) ela conta na hora, e o mesmo vale para uma página que você destaca, salva (o botão **Salvar**) ou coloca em [Ler depois](/guide/web#read-later).
  - A página de resultados de um buscador, a página inicial de um site e qualquer coisa que não seja uma página da web nunca são lidas. Uma página com muito pouco texto, ou feita em sua maior parte de links, guarda só o título e o endereço.
- **O que é guardado.**
  - O texto da página como o seu navegador o mostra (o artigo, quando a página tem um), até 60.000 caracteres, dividido em trechos de cerca de mil caracteres, no banco de dados do próprio app, junto do seu histórico.
  - Uma página que você lê de novo muda de dia; o texto dela só é substituído quando mais de um décimo dele mudou.
  - Nada é buscado no site, nenhum modelo é consultado e nada sai deste computador.
  - Com a [busca por significado](/guide/memory#search-by-meaning) ativada, cada trecho também recebe um vetor, criado aqui e guardado à parte; ele acompanha a página.
- **O que nunca é guardado.**
  - Páginas em abas privadas, páginas que mostram um campo de senha, cartão ou código de uso único, páginas que não carregaram, endereços locais e de intranet, e os sites de conversas de IA (as conversas deles são guardadas à parte, em [Manter minhas conversas](/guide/web#ai-chat-sites)).
  - Os sites de uma lista que vem com o app: e-mail, bancos e pagamentos, registros de saúde, contas de impostos e de governo, apps de conversa de outras pessoas, gerenciadores de senhas, e páginas de conta e de login. Um site dessa lista só é guardado quando você ativa a opção dele no cadeado.
  - Sua própria lista é **Sites nunca lembrados** nas configurações: digite um site e toque em **Adicionar**; o × tira um da lista.
- **Onde aparece.** As [sugestões](/guide/web#suggestions) da barra de endereço mostram uma página pela linha que correspondeu, e a caixa de busca (Ctrl+K) lista **Páginas que você leu** em **Navegador**, em **Buscar em**; enquanto a configuração está desativada, esse grupo avisa isso e **Abrir** leva você à configuração.
- **Cada site.** Enquanto a configuração está ativada, o [cadeado](/guide/web#the-padlock) tem **Lembrar aqui o que as páginas dizem**, uma opção para o site em que você está, com uma linha avisando quando a lista impede o site.
  - Desativar um site para de guardar as páginas dele e oculta as que já foram guardadas: elas não são pesquisadas nem mostradas. Também não são excluídas; **Esquecer todo o texto das páginas** faz isso.
- **Esquecer.**
  - **Esquecer o texto desta página**, no menu **⋯** de uma linha do [Histórico](/guide/web#history), exclui as palavras, os trechos, as entradas de busca e os vetores daquela página, e a página não é guardada de novo até você limpar todo o período.
  - **Esquecer todo o texto das páginas**, nas configurações, faz isso com todas as páginas, e antes diz o que vai excluir; as configurações também mostram quantas páginas, quantos trechos e quanto texto estão guardados.
  - Remover uma página do seu histórico, limpar o histórico de um intervalo de tempo em **Limpar dados de navegação** e a própria poda do histórico (as páginas mais antigas saem primeiro) também excluem o texto dessas páginas. Nada de uma página excluída fica no arquivo do banco de dados.
- **Seus agentes podem pesquisá-lo**, sempre que ajudar, sem perguntar, com a mesma ferramenta `reading_search` que encontra suas [conversas de IA](/guide/web#ai-chat-sites) (o tipo dela é **pages**): cada resultado é um trecho com o título da página, o endereço e o dia em que você a leu, a partir da mesma busca da barra de endereço.
  - Ele é descrito a eles como a sua própria leitura. Eles não recebem nada de abas privadas, dos sites da lista nem de sites que você desativou, e as rotas por trás das configurações e do painel do Histórico recusam agentes.

### Zoom e exportação de páginas

Clique em uma página na visualização dividida do Tauri para que a barra de endereços, a busca e os atalhos sigam esse painel. A busca na página usa imediatamente o painel que recebeu o atalho, mesmo enquanto a seleção da aba é atualizada. Trocas rápidas mantêm o último painel focado; fechar a visualização dividida descarta mudanças de foco pendentes.

No Tauri, **Zoom** e ⌘+/⌘−/⌘0 mudam o layout da página sem mudar o tamanho do painel. Páginas do mesmo site compartilham sua escolha enquanto o navegador está aberto. Abas privadas mantêm valores separados, esquecidos quando a última é fechada. **Redefinir zoom** usa seu padrão salvo nas configurações do navegador. Redimensionar o painel preserva o zoom e a posição do ponteiro, sem reescrever os estilos do site.


Na prévia do Tauri, **Menu → Captura de tela ou PDF** salva em Downloads um PNG da área visível, da página inteira ou um PDF. As capturas completas são limitadas a 16.384 pixels CSS por direção e reduzidas a no máximo 32 milhões de pixels; cada arquivo tem limite de 32 MB. Esses arquivos não são copiados para a área de transferência. A exportação para se a aba navegar ou for entregue a um agente. Exportações explícitas de abas privadas criam arquivos sem adicioná-los ao histórico.

### Configurações do navegador

**Menu** (⋯) → **Configurações**, ou [Configurações → Navegador → Sua própria navegação → Configurações do navegador](/settings?s=browser&find=Browser%20settings), ou [Configurações do navegador](/browser?panel=settings), abre um painel com estas partes, de cima para baixo:

![O painel Configurações do navegador: página inicial, mecanismo de busca, atalhos de pesquisa e os primeiros botões](images/web-settings.webp)

- **Página inicial**: o endereço da web que o botão Início e as novas abas abrem (https://www.google.com/ no começo). **Usar a página atual** define como página inicial a página em que você está.
- **Mecanismo de busca**: com o que a barra de endereço pesquisa: Google (no começo), DuckDuckGo, Bing, Brave, Ecosia, Startpage ou **Custom**, um endereço seu com %s no lugar das suas palavras, como `https://example.com/search?q=%s`.
- **Atalhos de pesquisa**: digite um atalho, um espaço e suas palavras na barra de endereço para pesquisar naquele site.
  - Os padrões são `yt` (YouTube), `wiki` (Wikipédia), `gh` (GitHub), `scholar` (Google Acadêmico), `arxiv` (arXiv) e `hf` (Hugging Face). O × em um deles o remove.
  - **Adicionar um atalho** pede um **Atalho** (uma palavra), um **Nome** e um **Endereço, com %s no lugar das suas palavras**, e depois **Adicionar** (ou **Cancelar**); pode haver até 50. **Restaurar os padrões** aparece depois que você muda a lista.
  - Na barra de endereço, `yt lofi` oferece primeiro "Pesquisar “lofi” no YouTube", e **Enter** faz a pesquisa; a linha com o que você digitou ("Pesquisar no Google") ainda pesquisa todas as palavras com o seu mecanismo.
- **Sugestões de pesquisa** (ativadas no começo): o que você digita na barra de endereço vai para o seu mecanismo de busca enquanto você digita, como em qualquer navegador, para que ele possa sugerir pesquisas. O Startpage e um endereço personalizado não dão sugestões. Desative para manter o que você digita neste computador; suas abas abertas, favoritos e histórico continuam aparecendo.
- **Resultados de busca** (veja [Resultados de busca limpos](/guide/web#clean-search-results)):
  - **Ocultar visões gerais de IA** (desativado no começo): as pesquisas que você digita na barra de endereço vão para o Google com o filtro **Web**, que mostra os resultados simples, sem a Visão geral de IA, e as caixas de IA de outros mecanismos de busca ficam ocultas. O Search Assist do DuckDuckGo é desativado nas configurações do próprio DuckDuckGo, não aqui.
  - **Ocultar resultados patrocinados** (ativado no começo): oculta os anúncios no topo e no pé de uma página de resultados, inclusive em um site em que você permitiu anúncios.
  - **Nunca mostrar estes sites** e **Mostrar estes sites primeiro**: suas duas listas de sites, cada uma com um × para tirar um site, uma caixa para adicionar um (**Adicionar**), **Importar** (um site por linha, ou um arquivo; uma lista do uBlacklist funciona como está) e **Exportar**.
  - **Deixar sites bloqueados fora das buscas na web dos agentes** (desativado no começo) e **Deixar sites bloqueados fora das sugestões da barra de endereço** (desativado no começo).
  - **Layouts dos mecanismos de busca**: a versão de cada mecanismo, **Pode estar desatualizado** quando a página de resultados dele deixa de se encaixar, e **Atualizar agora**.
- **Ajustes de sites**: **Executar ajustes de sites** (ativado no começo) desativa tudo o que muda a aparência de um site dentro das páginas dele, inclusive seus próprios ajustes e a ocultação de resultados de busca. Abaixo estão os ajustes que você fez com [Alterar este site…](/guide/web#change-this-site), cada um com seus sites, seu botão e **Excluir**.
- **Anúncios** (veja [Bloquear anúncios e rastreadores](/guide/web#block-ads-and-trackers)):
  - **Bloquear anúncios e rastreadores** (ativado no começo).
  - **Ocultar avisos de cookies** (ativado no começo; exige **Bloquear anúncios e rastreadores** ativado e fica esmaecido sem ele).
  - **Listas de filtros**: EasyList, EasyPrivacy, as listas do uBlock Origin, a lista de Peter Lowe e a Online Malicious URL Blocklist, mantidas atualizadas. A linha diz quando elas foram atualizadas e quantas regras o bloqueador tem ("Atualizadas há 2 horas · 307.000 regras"), e **Atualizar agora** as busca na hora.
  - **Listas para sites em outros idiomas**: no começo, a lista do idioma do próprio app (EasyList Germany quando o app está em alemão, AdGuard Japanese em japonês; nenhuma para inglês). **Adicionar um idioma** adiciona outra lista, entre cerca de 25 idiomas, e o × em uma delas a remove.
  - **Bloqueio mais rígido** (desativado no começo): adiciona a lista de anúncios do AdGuard. Ela pega mais anúncios, mas alguns sites podem precisar que os anúncios sejam permitidos.
  - **Ocultar incômodos** (desativado no começo): adiciona a lista de incômodos do uBlock Origin, que oculta pop-ups, caixas de newsletter, widgets de chat e de redes sociais e avisos de “abrir no app”. Alguns sites podem não funcionar como deveriam.
  - **Sites com anúncios permitidos**: os sites em que você permitiu anúncios pelo escudo, cada um com um × para bloquear seus anúncios de novo. Só aparece quando há algum.
  - **Estatísticas**: quantos anúncios e rastreadores foram bloqueados e desde quando, e **Mostrar** abre as estatísticas.
- **Tradução**, para [traduzir páginas](/guide/web#translate-a-page):
  - **Traduzir para**: o idioma para o qual as páginas são traduzidas. É o idioma do próprio app até você escolher um.
  - **Oferecer tradução de páginas em outros idiomas** (ativado no começo): mostra o botão de tradução na barra de endereço em uma página em outro idioma. Desativado, o botão só aparece em uma página que já está traduzida; **Menu** (⋯) → **Traduzir página…** continua funcionando.
  - **Sempre traduzir**: idiomas cujas páginas são traduzidas assim que carregam. **Adicionar um idioma** escolhe um; o × em um idioma o tira da lista.
  - **Nunca traduzir**: idiomas para os quais o botão nunca é mostrado. Um idioma fica em no máximo uma dessas duas listas.
  - **Nunca traduzir estes sites**: sites para os quais o botão nunca é mostrado e que nunca são traduzidos sozinhos ("Nenhum site" até você adicionar um com **Nunca traduzir** na caixa de tradução); o × em um site o tira da lista.
  - Uma nota diz o que a tradução envia e para qual modelo.
- **Páginas**:
  - **Mostrar “Você já viu isto antes”** (desativado no começo): um chip quando a página é parecida com uma nota, um documento, um artigo da wiki ou um destaque seu (veja [Você já viu isto antes](/guide/web#youve-seen-this-before)).
    - Depois de ativado, aparecem **Quantas correspondências aparecem** (**Mostrar menos**, **Como veio de fábrica** ou **Mostrar mais**), **O que ele mostrou**, **Sites sem correspondências das minhas coisas** e, quando houver, **Sites ativados apesar da lista de sites nunca lembrados**, cada site com um × para recolocá-lo.
  - **Zoom da página** (100 % no começo; de 50 % a 200 %): o tamanho das páginas, a menos que você dê zoom em um site por conta própria.
    - Um site em que você dá zoom por conta própria (Ctrl com + ou −, Ctrl e a roda do mouse, **Zoom** no menu) mantém o zoom enquanto o app estiver em execução; **Redefinir** (Ctrl+0, a porcentagem no menu, o chip da barra de endereço) volta ao zoom da página (veja [Zoom, impressão e tela cheia](/guide/web#zoom-print-and-full-screen)).
  - **Verificar ortografia** (ativado no começo): sublinha palavras com erro enquanto você digita, com sugestões no menu do botão direito.
  - **Páginas escuras** (desativado no começo): páginas sem visual escuro próprio são mostradas em cores escuras (veja [Páginas escuras](/guide/web#dark-pages)).
  - **Sites mostrados como são**: os sites para os quais você desativou **Páginas escuras neste site**, com um × para mostrar um deles escuro de novo.
  - **Suspender abas sem uso** (desativado no começo), com **Suspender depois de** (30 minutos, 1 hora, 2 horas ou 4 horas) e **Sites que nunca são suspensos** (veja [Abas suspensas](/guide/web#sleeping-tabs)).
  - **Lembrar o que as páginas dizem** (desativado no começo): guarda as palavras das páginas que você lê, para que a barra de endereço e a caixa de pesquisa encontrem uma página pelo que ela dizia (veja [Lembrar o que as páginas dizem](/guide/web#remember-what-pages-say)).
    - Enquanto está ativado, abaixo dele aparecem **O que é guardado** (páginas, trechos e tamanho) com **Esquecer todo o texto das páginas**, **Sites nunca lembrados** (os tipos que o app lista, seus próprios sites com um × e uma caixa para adicionar um) e **Sites com um botão próprio**, cada um com um × para voltar ao que a lista diz.
  - **Sites sem o selo Artigo**: os sites para os quais você escolheu **Nunca neste site**, com um × para oferecer o [modo Artigo](/guide/web#paper-mode) neles de novo.
  - **Permitir que os sites toquem som sozinhos** (desativado no começo): desativado, o som de uma página espera até você clicar ou digitar nela, enquanto vídeos sem som continuam tocando; ativado, uma página pode começar o som na hora, como em navegadores mais antigos. Vale para as abas abertas depois que você muda.
- **Formulários**: **Sites sem o chip Preencher este formulário**, os sites para os quais você desativou o chip de [Preencher este formulário](/guide/web#fill-this-form), cada um com um × para oferecê-lo de novo.
- **Sites de IA** (veja [Sites de chat de IA](/guide/web#ai-chat-sites)): para ChatGPT, Claude e Gemini, **Manter minhas conversas** e **Adicionar o que o Hydor sabe** (ambos desativados no começo) e **Máximo de caracteres inseridos em uma mensagem** (1.200 no começo).
- **Limpar dados de navegação**: marque **Histórico de navegação**, **Cookies e dados do site** (você sai dos sites), **Arquivos em cache** e **Conversas de IA** (não marcados no começo), escolha um período (**Última hora**, **Últimas 24 horas**, **Últimos 7 dias** ou **Todo o período**) e pressione **Limpar dados**.
  - O período vale para o histórico (e a lista de downloads guardada com ele) e para as conversas de IA (as que mudaram nele): cookies, dados do site e arquivos em cache são sempre limpos de todo o período.
  - Limpar cookies e dados do site também esquece os sites sem o chip Preencher este formulário.
  - Isso esquece os botões de [Você já viu isto antes](/guide/web#youve-seen-this-before) e o que você marcou como não útil, e limpar o histórico esquece essas marcas e contagens do mesmo período.

### Bloquear anúncios e rastreadores

Na versão preliminar do Tauri para macOS, abrir seu próprio navegador inicia o bloqueador de anúncios com suas configurações salvas. O escudo funciona em abas normais e privadas: use-o para permitir anúncios em um site, bloqueá-los novamente ou ver as estatísticas. A permissão vale para o nome do host, inclusive em prévias de desenvolvimento que usam uma porta.

Na versão do Tauri, os estilos iniciais que ocultam conteúdo são aplicados antes dos scripts da própria página, inclusive em páginas incorporadas.

O seu próprio navegador bloqueia anúncios e rastreadores, como faz um bloqueador de anúncios. Ele impede as requisições para servidores de anúncios e de rastreamento, oculta os espaços vazios que eles deixam e as caixas marcadas como patrocinadas (também com as regras avançadas do uBlock Origin, as que encontram um anúncio pelas palavras ou pela forma), e dá à página substitutos inofensivos dos scripts de anúncios que bloqueia, para que uma página que verifica a presença deles continue funcionando.

![O escudo na barra de endereço aberto: anúncios e rastreadores bloqueados nesta página, os hosts e Bloquear anúncios neste site](images/web-shield.webp)

Ele também executa as pequenas correções de página do uBlock Origin em todos os frames da página, antes dos scripts da própria página: é isso que remove os anúncios em vídeo do YouTube e neutraliza muitas mensagens de “desative o bloqueador de anúncios”. Ele não bloqueia nada nos navegadores dos agentes e funciona em abas privadas. **Bloquear anúncios e rastreadores** nas [configurações do navegador](/guide/web#browser-settings) o desativa.

As listas dele são as descritas em **Listas de filtros** nessas configurações.

- O app as busca com os autores delas quando o seu navegador inicia pela primeira vez e busca cada uma de novo quando ela diz que expira: as correções rápidas do uBlock Origin, onde ficam as correções do YouTube, mais ou menos a cada 8 horas, e as outras a cada poucos dias; **Atualizar agora** faz isso na hora.
- Quando uma lista não pode ser buscada, o bloqueador mantém a que já tem.
- Só saem as requisições das listas, e nada sobre você ou as páginas que você visita vai junto.
- As listas extras (**Listas para sites em outros idiomas**, **Bloqueio mais rígido** e **Ocultar incômodos**) são suas para ativar nas mesmas configurações.

**O escudo.** Em uma página da web, um escudo na barra de endereço mostra quantos anúncios e rastreadores foram bloqueados nela. Clique nele para ver:

- a contagem, dividida em anúncios e rastreadores, e os hosts que foram bloqueados, cada um marcado como **Anúncio** ou **Acompanhamento** (googleads.g.doubleclick.net, por exemplo);
- o que foi bloqueado neste site no total, desde que o bloqueador começou a contar;
- **Bloquear anúncios neste site**, um botão. Desativado, ele permite anúncios neste site e nos subdomínios dele, e a página é recarregada; ativado de novo, ele os bloqueia outra vez e recarrega a página. Use quando um site ainda percebe o bloqueador ou algo nele quebra;
- **Estatísticas**, que abre as [estatísticas do bloqueador de anúncios](/browser?panel=adblock), e **Configurações**, que abre a parte **Anúncios** das [configurações do navegador](/guide/web#browser-settings).

Com o bloqueador desativado, a caixa do escudo diz **O bloqueador de anúncios está desativado**, com **Ativar**, que o ativa e recarrega a página.

**Estatísticas.** [Bloqueador de anúncios](/browser?panel=adblock) (pelo **Estatísticas** do escudo, ou **Configurações do navegador** → **Anúncios** → **Estatísticas** → **Mostrar**) mostra:

- **Bloqueada**, **Anúncios**, **Acompanhamentos** e **Dados economizados** (uma estimativa, a partir do tamanho habitual do que foi bloqueado), e desde quando ele conta;
- um gráfico dos últimos 30 dias, **Mais bloqueados** (os hosts) e **Sites com mais bloqueios**;
- **Zerar estatísticas**, que as esquece e recomeça a contagem.

Elas ficam neste computador, nos dados do próprio app de desktop, e os agentes não conseguem lê-las. Uma aba privada conta nos totais, mas não deixa hosts nem sites para trás, e **Limpar dados de navegação** com **Histórico de navegação** marcado faz as estatísticas esquecerem também os sites.

Com o bloqueador ativado, suas extensões do Chrome ainda veem as requisições da página, mas uma que bloqueia ou altera requisições (um bloqueador de anúncios seu) não as bloqueia; desative o bloqueador para dar a página a ela.

**Ocultar avisos de cookies** (ativado no começo, nas configurações do navegador, e só enquanto o bloqueador está ativado) também oculta os avisos de cookies que muitos sites mostram, com a lista deles do EasyList somada às listas acima. Ele oculta um aviso e não o responde por você, então um site que espera sua resposta pode reter parte do conteúdo: permita anúncios nesse site pelo escudo dele para ver o aviso de novo.

### Resultados de busca limpos

Em uma página de resultados do Google, Bing, DuckDuckGo, Brave, Ecosia ou Startpage, o navegador pode deixar de fora os sites que você nunca quer ver, colocar primeiro os sites em que você confia e ocultar a caixa de IA e os resultados patrocinados. Ele faz o que uma extensão como o uBlacklist faz, sem nada para instalar, e funciona só no navegador do próprio app para computador, não nos navegadores dos agentes.

- **Nunca mostrar este site.** Clique com o botão direito em um resultado: **Nunca mostrar este site** ou **Mostrar este site primeiro**.
  - Um aviso diz qual é o site (“example.com não aparecerá nos resultados de busca”), com **Desfazer**.
  - As outras páginas do site e seus subdomínios vão junto (`example.com` cobre `blog.example.com`); uma entrada mais específica prevalece, então `docs.example.com` em **Mostrar estes sites primeiro** vence `example.com` em **Nunca mostrar estes sites**.
  - Um site fica em no máximo uma lista: adicioná-lo à outra o move.
- **A etiqueta.** Uma etiqueta na barra de endereço diz **3 ocultos** enquanto uma página de resultados oculta alguns. Pressione-a para ver os resultados esmaecidos onde estavam e pressione de novo para ocultá-los.
  - Ela some quando a página muda. É uma das etiquetas da página no fim da caixa de endereço, das quais no máximo duas aparecem; uma janela estreita mostra só o número.
- **Mostrar primeiro** move um resultado confiável para cima dos outros dentro dos resultados, só quando todos os resultados estão em uma única lista na página; caso contrário, a página fica como está. Nada é desenhado na página.
- **As listas** ficam em [Configurações do navegador → Resultados de busca](/settings?s=browser&find=Browser%20settings). Cada uma guarda até 5.000 sites.
  - **Importar** lê um site por linha (`example.com`, `*.example.com`) ou um padrão de correspondência do uBlacklist como `*://*.example.com/*`, que ele lê como o site correspondente; linhas que nomeiam só parte de um site ficam de fora, e ele diz quantas.
  - **Exportar** devolve uma lista, com um site por linha.
- **Ocultar visões gerais de IA** pede ao Google o filtro **Web** (`udm=14`) nas buscas digitadas na barra de endereço, já que a própria ajuda do Google diz que a Visão geral por IA não pode ser desativada e aponta esse filtro.
  - Uma busca digitada na própria página, e os outros buscadores, ocultam suas caixas de IA pelo layout.
  - O filtro Web ainda mostra anúncios, então **Ocultar resultados patrocinados** continua útil.
  - O DuckDuckGo tem uma configuração de conta, o Search Assist, que você define como **Nunca** nas configurações do próprio DuckDuckGo: o app não a altera.
- **Deixar sites bloqueados fora das buscas na web dos agentes** descarta resultados dos seus sites de **Nunca mostrar estes sites** depois que o provedor de busca responde e pede a ele mais alguns para completar a quantidade.
  - A lista não vai na busca, e um agente é informado apenas de quantos resultados ficaram de fora (“3 resultados deixados de fora por causa de sites que o usuário escolheu deixar fora das buscas”), nunca de quais sites; os agentes não conseguem ler suas listas nem esta opção.
  - **Deixar sites bloqueados fora das sugestões da barra de endereço** faz o mesmo com páginas do seu histórico (seus favoritos e abas abertas continuam aparecendo).
- **Layouts.** O app sabe onde cada buscador coloca seus resultados por um pequeno arquivo para cada buscador, que vem com o app e é baixado de novo do repositório público do app de tempos em tempos (a requisição não leva nenhuma busca nem nada seu).
  - **Pode estar desatualizado** aparece ao lado de um buscador quando páginas que deveriam ter resultados foram encontradas sem nenhum três vezes seguidas; os resultados aparecem então como o buscador os enviou, nunca meio ocultos.
  - **Atualizar agora** pede layouts mais novos imediatamente.
- **Abas privadas.** Suas listas valem em uma aba privada como os filtros do bloqueador de anúncios, e nada é registrado: os dois itens do clique com o botão direito não aparecem, então uma aba privada nunca adiciona um site.
- **O que ele guarda.** As listas e os layouts ficam neste computador, no banco de dados e na pasta de dados do próprio app, e não usam nenhum modelo.
  - As abas contam quantos resultados uma página tinha e quantos cada regra ocultou (só números, sem endereço nem palavras, guardados para suas últimas oito visitas) para saber quando um layout ficou desatualizado; **Limpar dados de navegação** com **Histórico de navegação** marcado esquece as contagens.
  - Os agentes não conseguem ler nada disso.

**Executar ajustes de sites** nas configurações do navegador desativa tudo isso, junto com toda outra alteração que as páginas de um site recebem do app; no cadeado de um site, **Ajustes neste site** desativa os ajustes só para aquele site enquanto ele tiver algum.

### Alterar este site

Você pode mudar a aparência de qualquer site no seu próprio navegador, com suas próprias palavras: ocultar as partes que nunca quer ver ou deixar o texto maior. A alteração é guardada para aquele site e reaplicada toda vez que você o abre. Funciona no navegador do próprio app para computador, em uma página da web em uma das suas abas, não em abas privadas nem nos navegadores dos agentes.

**Alterar este site…** no [cadeado](/guide/web#the-padlock) do site abre uma coluna ao lado da página.

1. Escreva na caixa o que deve mudar (“ocultar os vídeos ao lado do que estou assistindo”, “deixar o texto do artigo maior”).
2. Pressione **Fazer a alteração** (ou **Enter**). O modelo auxiliar escreve a alteração, e ela é aplicada nesta aba na hora. A coluna diz o que ela faz, como **Oculta 2 partes:** com cada uma nomeada, ou **Muda o estilo de:**, e **Mostrar o código** exibe as regras.
3. **Manter** a salva: ela passa a valer em todas as páginas daquele site. **Desfazer** a tira da página e deixa suas palavras na caixa, para você dizer de outro jeito. Até você mantê-la, a alteração vale só nesta aba: fechar a coluna ou sair da página a remove.

Uma alteração só pode ocultar partes de uma página e mudar o estilo delas. Ela não pode executar um script, pressionar um botão, adicionar nada à página, levar você a outra página nem carregar nada da web. Uma parte que ocultaria mais de 60% da página não é aplicada, e a coluna avisa. Quando o modelo não encontra nada que possa alterar, ele diz por quê.

**Escolher o que ocultar** funciona sem modelo.

- Passe o ponteiro pela página e a parte sob ele fica contornada; clique nela, ou pressione **↑** e **↓** (**Ampliar** e **Reduzir** na coluna) para pegar mais ou menos da página, depois **Enter** (**Usar**).
- **Esc** ou o botão direito do mouse (**Cancelar**) deixa a página como estava. Os cliques não chegam à página, então escolher um link não o abre.
- Com a caixa vazia, a parte escolhida é ocultada nesta aba na hora, para você **Manter** ou **Desfazer**. Com palavras na caixa, a parte vai com elas para o modelo quando você pressiona **Fazer a alteração**.

**O que é enviado, e para qual modelo.** **Fazer a alteração** envia suas palavras e um mapa da página para o modelo auxiliar do app ([Configurações → Agentes → Modelos → Modelo auxiliar](/settings?s=models&find=Helper%20model)), e a linha abaixo do botão o nomeia.

- O mapa diz como a página é construída, em cerca de 6 KB no máximo: suas partes, os nomes que o código do próprio site dá a elas, quanto da tela cada uma cobre e os formatos dos seus links (como `/shorts/:id`), com os rótulos das partes principais e de alguns botões e, quando você escolheu uma parte, essa parte e o que a contém.
- Ele nunca contém o texto da página, nada digitado em uma caixa nem a parte de um endereço depois de um ?. **Mostrar o que é enviado** o exibe.
- Se nada na página corresponde ao que o modelo escreveu, ele é consultado mais uma vez, com um modelo mais forte quando o auxiliar está em Automático: no máximo duas chamadas por vez que você pressiona.
- Nada é enviado até você pressionar, e uma alteração mantida funciona sem nenhum modelo.

**Seus ajustes.** No cadeado de um site, cada alteração que você manteve para ele tem uma chave, e um menu com **Alterar as palavras**, **Escrever de novo** e **Excluir**. [Configurações do navegador → Ajustes de sites](/settings?s=browser&find=Browser%20settings) lista todos, cada um com sua chave e **Excluir**.

- Sites mudam: quando uma parte que um ajuste oculta foi encontrada em pelo menos três das últimas oito páginas do site que você abriu, e em nenhuma das últimas três, o cadeado a marca como **Parou de corresponder** (o que também pode significar apenas que suas últimas páginas não tinham essa parte).
- **Escrever de novo** mostra o que o ajuste faz agora; pressione **Escrever de novo** ali para enviar o mapa da página como está hoje, com suas primeiras palavras e as regras antigas, e **Manter** coloca a nova alteração no lugar da antiga.

**Abas privadas.** As alterações que você manteve valem em uma aba privada como os filtros do bloqueador de anúncios, mas **Alterar este site…** não aparece, nenhum mapa é feito e nada é contado.

**O que ele guarda.** Seus ajustes (as palavras, as regras e os sites) ficam no banco de dados do próprio app neste computador. Suas abas contam quantas partes cada regra encontrou (só números, sem endereço nem texto), para saber quando uma deixou de corresponder; **Limpar dados de navegação** com **Histórico de navegação** marcado esquece as contagens, e seus ajustes continuam. Os agentes não conseguem ler nem alterar nada disso.

### O cadeado

O cadeado no início da barra de endereço mostra se a conexão com o site é segura (“Não seguro”, com um cadeado aberto, para uma página http). Clique nele para ver o site, se a conexão dele é segura e o que você permitiu ou bloqueou para ele (cada item com **Esquecer**, para que volte a perguntar).

Os anúncios e rastreadores bloqueados na página ficam no escudo, à direita da barra de endereço (veja [Bloquear anúncios e rastreadores](/guide/web#block-ads-and-trackers)). Em uma página da web, ele também tem:

- Etiquetas sobre a página que não couberam ao lado do endereço (como **Artigo** ou **Senhas**), cada uma abrindo como abre ali.
- **Páginas escuras neste site**, uma chave que aparece enquanto as [páginas escuras](/guide/web#dark-pages) estão ativadas: desative-a para mostrar este site como ele é.
- **Alterar este site…**, para ocultar ou mudar o estilo de partes das páginas do site com suas próprias palavras (veja [Alterar este site](/guide/web#change-this-site)), e abaixo dele cada alteração que você manteve para o site, com sua chave e seu menu.
- **Ajustes neste site**, uma chave que aparece enquanto **Executar ajustes de sites** está ativado e o site tem alterações próprias (suas ou, no site de um buscador, as dos [resultados de busca limpos](/guide/web#clean-search-results) enquanto ocultam ou movem algo ali): desative-a para mostrar o site como ele o envia.
- **Nunca suspender este site**, uma chave que aparece enquanto [Suspender abas sem uso](/guide/web#sleeping-tabs) está ativado.
- **Oferecer Preencher este formulário neste site**, uma chave que aparece em uma página com um formulário longo e em um site para o qual você a desativou (veja [Preencher este formulário](/guide/web#fill-this-form)).
- **Mostrar correspondências das minhas coisas neste site**, uma chave que aparece enquanto [Você já viu isto](/guide/web#youve-seen-this-before) está ativado.
- No ChatGPT, no Claude e no Gemini, as duas chaves do site, **Manter minhas conversas** e **Adicionar o que o Hydor sabe** (veja [Sites de chat com IA](/guide/web#ai-chat-sites)).
- **Lembrar aqui o que as páginas dizem**, uma chave que aparece em um site que não está em uma aba privada enquanto [Lembrar o que as páginas dizem](/guide/web#remember-what-pages-say) está ativado.
  - Um site que está na lista de tipos nunca lembrados (e-mail, bancos…) a tem desativada, com uma linha dizendo isso, até você ativá-la; endereços locais e sites de chat com IA, que nunca são lembrados, não a têm.
- **Cookies e dados do site**, com **Excluir**. Ele pergunta antes (“Excluir os cookies e os dados do site de example.com? Você sairá dele.”).
  - Pressionar **Excluir** remove os cookies e os dados armazenados desse site, e de seus subdomínios também (para `mail.example.com`, os de example.com), das sessões de login desta aba (as de uma aba privada são só dela), e carrega a página de novo. Um aviso diz o que foi excluído.
  - Os sites hospedados sob um sufixo compartilhado ficam separados: excluir os dados de `alice.github.io` não inclui `bob.github.io`. A exclusão não está disponível para um sufixo público em si, como `github.io` ou `co.uk`.
  - Na versão candidata do Tauri, esta ação usa o navegador pessoal supervisionado. Ela exclui os cookies do site, incluindo subdomínios, e os dados salvos da origem desta página e das origens HTTP/HTTPS padrão do host e do site; não enumera todos os outros subdomínios com dados salvos. A navegação normal e privada fica separada. Uma página alterada ou controlada por um agente é recusada. Cancelar mantém os dados; senhas salvas e serviços conectados não são excluídos.
  - Os arquivos em cache continuam: **Limpar dados de navegação** nas configurações do navegador os limpa, e tudo de todos os sites.

### Downloads

Um arquivo que uma página baixa é salvo na pasta Downloads do computador onde o app está sendo executado e aparece em **Menu** (⋯) → **Downloads** como “Baixando…”, “Concluído” ou “Falhou”, com seu caminho.

- Um download de uma aba privada é salvo do mesmo jeito e aparece aqui, mas não é adicionado à lista que a caixa de busca (Ctrl+K) encontra.
- Clique em um download concluído para vê-lo na pasta: o app para computador abre o gerenciador de arquivos do sistema com o arquivo selecionado (**Mostrar no Finder**, **Mostrar no Explorador de Arquivos** ou **Mostrar na pasta**; veja [Trabalhar com arquivos e pastas](/guide/files-git#work-with-files-and-folders)).
- Para baixar muitos arquivos de uma página de uma só vez, veja [Baixar tudo](/guide/web#download-everything).

### Baixar tudo

Baixe de uma só vez muitos arquivos da página em que você está: PDFs, imagens, vídeos, sons, arquivos compactados, documentos e quaisquer outros. Clique com o botão direito na página → **Baixar tudo…** (oferecido quando a página tem dois arquivos ou mais), ou **Menu** (⋯) → **Downloads** → **Baixar desta página…**. Uma folha se abre na coluna ao lado da página; [/browser?panel=grab](/browser?panel=grab) a abre para a aba da frente. Somente no seu próprio navegador (o app para computador), e não em uma aba privada.

**O que aparece na lista.** O que a página contém agora: os arquivos para os quais ela tem links, as imagens que ela mostra (e a maior versão que oferece de cada uma), imagens que ela ainda não carregou, vídeos, sons e PDFs exibidos na página.

- Cada item mostra o nome, o tipo, o tamanho, a largura e a altura de uma imagem, uma pequena prévia das imagens e o site dele quando for outro. Os tamanhos são preenchidos conforme os sites respondem; a consulta usa no máximo os primeiros 64 KB de um arquivo.
- Links para outras páginas nunca são seguidos, e imagens usadas como plano de fundo, desenhos que a própria página cria e vídeos de muitos players de vídeo não aparecem na lista.
- Em uma página que carrega mais conteúdo conforme você rola, role primeiro e depois toque em **Verificar de novo** (as setas no topo). Uma lista comporta até 2.000 arquivos.

Os **Filtros** reduzem a lista:

- Os tipos no topo (**PDF**, **Imagens**, **Vídeos**, **Sons**, **Arquivos compactados**, **Documentos** e cada outra extensão, como .csv): toque em um para deixá-lo de fora e toque de novo para trazê-lo de volta.
- **Tamanho**, **Mínimo** e **Máximo**: digite um tamanho como 500 KB, 2,5 MB ou 1 GB (um número sozinho conta como megabytes).
- **Largura da imagem** e **Altura da imagem**, **Mínimo** e **Máximo**, em pixels. Valem apenas para imagens.
- **Palavras no nome**: todas as palavras precisam estar no nome do arquivo.
- **Somente este site** deixa de fora os arquivos que vêm de outros sites.
- **Incluir tamanhos desconhecidos**: enquanto um filtro de tamanho está definido, um arquivo cujo tamanho (ou tamanho de imagem) não é conhecido fica de fora, e o número ao lado informa quantos são; ative para mantê-los.

Os filtros são lembrados para cada site (os 500 que você usou por último). **Limpar filtros** mostra tudo de novo.

**Escolha e baixe.**

1. Cada arquivo tem uma caixa de seleção: desmarque uma para deixar o arquivo de fora, ou use a caixa acima da lista para marcar ou desmarcar todos os que aparecem. Arquivos de programas e instaladores (.exe, .msi, .dmg, .apk, .sh, .bat, .jar e semelhantes) começam desmarcados.
2. A parte de baixo da folha informa quantos arquivos correspondem e qual o tamanho deles. **Salvar em** escolhe onde eles vão: a **Pasta Downloads**, ou um projeto (ou uma pasta dentro dele) cuja pasta esteja neste computador.
3. Toque em **Baixar** (o botão informa quantos arquivos e qual o tamanho). Mais de 5 GB no total pedem uma confirmação antes.

**A vaga** ganha uma linha no topo de **Downloads**, que informa quantos arquivos já foram concluídos, como "37 de 148 · 210 MB", com **Pausar**, **Retomar**, **Parar** e, depois que um arquivo é salvo, **Mostrar na pasta** (**Mostrar no Finder** em um Mac).

- Ela continua com a folha fechada e enquanto você navega.
- Baixa três arquivos por vez, dois de um mesmo site, e deixa em paz um site que pede para você esperar, pelo tempo que ele pedir.
- Se o app for fechado, a tarefa fica **Pausado** quando você o abrir de novo: toque em **Retomar**. Um arquivo continua de onde parou quando o site permite; caso contrário, recomeça, e a linha informa isso. Uma tarefa também pausa quando o disco está cheio ou a pasta dela não existe mais.

**Nada é salvo duas vezes.** Um endereço é baixado uma vez; dois arquivos com o mesmo conteúdo são mantidos uma vez (a linha informa quantas cópias ficaram de fora); e arquivos que uma tarefa anterior salvou na mesma pasta são ignorados. Nenhum arquivo seu é sobrescrito (um nome já usado recebe um número).

Nada é aberto por você, e um site que envia um programa no lugar de outro tipo de arquivo não tem nada salvo. O **×** tira uma tarefa concluída da lista; os arquivos dela permanecem.

**O que permanece privado.** As solicitações vão apenas para os sites onde estão os arquivos, com as suas sessões iniciadas neles, como as do próprio navegador. Nada vai para um modelo, e os agentes nunca veem essas listas ou tarefas. Uma tarefa concluída aparece no que a caixa de busca (Ctrl+K) encontra como um único download, como "148 arquivos de example.com"; **Limpar dados de navegação** com o histórico marcado a esquece, junto com os filtros lembrados, e os arquivos permanecem.

### Quando um site pede uma permissão

Quando uma página no seu próprio navegador pede para usar sua câmera, seu microfone, sua localização, notificações, sua área de transferência ou algo parecido, uma barra acima da página avisa ("example.com quer usar sua câmera") com **Não permitir** e **Permitir**.

- Sua resposta é lembrada para esse site, então ele pergunta só uma vez; para ver o que você permitiu ou bloqueou, ou para ser perguntado de novo, abra o cadeado, ou **Menu** (⋯) → **Permissões do site**, e toque em **Esquecer** ao lado de uma resposta.
- Os navegadores dos agentes recusam sozinhos todas essas solicitações, exceto para preencher a tela e para copiar para a sua área de transferência.
- Em uma aba privada, a barra pergunta toda vez: sua resposta é esquecida quando a aba é fechada, e uma permissão que você deu em uma aba normal não vale ali (um site que você bloqueou continua bloqueado).
- Uma pergunta em pop-up de uma página (um alerta, um sim ou não ou um pedido de texto) aparece acima da página, como no navegador dos agentes (veja [Responder às perguntas em pop-up de uma página](/guide/web#answer-a-pages-pop-up-questions)).

### Uma pergunta por vez acima da página

A página do Navegador faz suas perguntas em uma barra acima da página, e nunca duas ao mesmo tempo. Nesta ordem:

1. A pergunta de permissão de um site.
2. **Salvar senha?** (veja [Senhas e passkeys](/guide/web#passwords-and-passkeys)).
3. A oferta de salvar uma chave de recuperação para o cofre.
4. A oferta de tornar o Hydor o seu navegador padrão.
5. A oferta de trazer seus favoritos e seu histórico.

O que ainda não foi mostrado espera a vez e volta quando a barra anterior é respondida. Nenhuma barra aparece enquanto você assiste ao navegador de um agente (veja [Assistir ao navegador ao vivo](/guide/web#watch-the-browser-live)) ou enquanto o tour de boas-vindas está aberto.

### Tornar o Hydor o seu navegador padrão

Quando o Hydor é o seu navegador padrão, um link em que você clica em um e-mail, em um chat ou em qualquer outro app traz a janela do Hydor para a frente com a página em uma nova aba da página **Navegador**.

No **Hydor Tauri** em um Mac, **Tornar padrão** pede ao macOS que escolha esta cópia do app. Confirme a escolha na caixa de diálogo do sistema.

Os links aceitos abrem um por um, na ordem em que chegam. Se uma página não abrir, os links restantes não são descartados.

- Nunca é uma aba privada, e só endereços da web (http e https) e seus próprios arquivos .html abrem de fora: outros tipos de link, como `javascript:` ou `data:`, são descartados.
- Funciona com o Hydor em execução, fechado na barra de menus ou na bandeja, e sem estar em execução (o link o inicia).
- Links nas próprias páginas do Hydor que apontam para fora do app abrem do mesmo jeito, então nada passa pelo sistema e volta.
- Uma página aberta a partir de um arquivo no seu computador não pode usar o próprio código para ler seus outros arquivos, como no Chrome: as imagens, os estilos e os scripts que ela cita continuam carregando.

Há três lugares para torná-lo o padrão, todos no app para computador neste computador:

- **Uma barra acima da página.** Depois que você usar a página do Navegador em três dias diferentes dentro dos últimos 30, e enquanto outro navegador for o seu padrão, uma barra pergunta "Tornar o Hydor o seu navegador padrão?" com **Tornar padrão**, **Agora não** e **Não perguntar novamente**.
  - Ela aparece no máximo uma vez por visita, e da vez seguinte só depois de três semanas (ela pergunta no máximo três vezes ao todo; **Agora não** e ignorar a barra contam do mesmo jeito).
  - **Não perguntar novamente** encerra a oferta para sempre. A barra some sozinha quando o Hydor passa a ser o padrão.
- **O tour de boas-vindas**, na etapa depois de **Trazer seus favoritos e seu histórico?**, com **Tornar padrão** e **Pular**. **Pular** ali não inicia as três semanas: a barra acima da página mantém a própria contagem.
- **Uma linha nas configurações**: [Configurações → Navegador → Sua própria navegação → Navegador padrão](/settings?s=browser&find=Default%20browser) mostra **O Hydor é o seu navegador padrão** ou **Outro navegador é o seu padrão**, com **Tornar padrão**.

O que **Tornar padrão** faz depende do sistema, porque nenhum deixa um app escolher por você sem que você saiba:

- **No Mac**, o macOS pergunta a você em uma caixa de diálogo própria (ele pode perguntar para http e para https). O Hydor lê a resposta de volta.
- **No Windows**, nenhum programa pode se definir como navegador padrão, então **Tornar padrão** abre a página **Apps padrão** do Windows no Hydor, e ali você toca em **Definir padrão**.
  - O Hydor lê a resposta de novo quando você volta para a janela dele; até o Windows confirmar, a oferta continua e não conta como uma resposta.
  - No Windows 10 e nas primeiras versões do Windows 11, a página lista todos os apps: escolha o Hydor nela.
- **No Linux**, o Hydor executa `xdg-settings set default-web-browser hydor.desktop` e lê a configuração de volta.
  - O `.deb` já tem a entrada; um AppImage não é instalado, então o Hydor primeiro grava uma, `hydor.desktop` em `~/.local/share/applications`, que inicia o AppImage que você executou.
  - Uma cópia que não é nenhum dos dois (uma pasta descompactada) não tem nada para escolher, e o botão informa isso.

Enquanto o Hydor é o seu navegador padrão, **Abrir link no seu navegador padrão** some do menu de clique com o botão direito em um link (ele só traria o link de volta para cá), e **Abrir no Navegador**, que abre o endereço do próprio Hydor, sai do menu da bandeja e do menu **Ajuda**. Para voltar a usar outro navegador, escolha-o nas configurações do próprio sistema; o Hydor percebe quando a janela dele volta para a frente.

Nada sai do seu computador por causa disso, e nenhum modelo é chamado. Um link que outro app entrega ao Hydor é uma página que você escolheu abrir.

### Senhas e chaves de acesso

Na prévia do Tauri, o chip de senhas preenche um login salvo ou sugere uma senha forte para cadastro. Após um login bem-sucedido, a barra oferece **Mostrar**, **Salvar**, **Agora não** e **Nunca para este site**. Nada é salvo automaticamente. Perguntas sem resposta ficam apenas na memória por até 30 minutos e desaparecem quando a aba fecha ou um agente assume o controle. Chaves de acesso não estão disponíveis sem uma janela separada do navegador. As configurações mostram a disponibilidade de chaves de acesso informada pelo navegador; enquanto a resposta carrega, mostram **Verificando…**.

Ative **Mostrar uma janela** em [**Configurações → Navegador**](/settings?s=browser&find=Show%20a%20window) antes de abrir seu próprio navegador. Se ele já estiver em execução, aplique a escolha na próxima reinicialização do app sem tarefas em andamento. As sessões existentes continuam quando você salva a opção. Conclua o login com chave de acesso nessa janela; o navegador escolhido determina os métodos disponíveis. As configurações só indicam disponibilidade enquanto seu próprio navegador completo estiver aberto e você tiver o controle. O Hydor não lê nem guarda essas chaves de acesso.

Os campos de senha são verificados novamente depois que a página ou um quadro incorporado é exibido ou redimensionado.

O Hydor salva no seu próprio navegador as senhas com que você entra nos sites, preenche essas senhas de novo e traz as que outro navegador ou gerenciador de senhas exportou. Tudo acontece no app para desktop, neste computador; uma aba privada não salva nem preenche nada.

- **Salvando.** Quando você entra em um site e a página seguinte não tem campo de senha (o login deu certo), uma barra acima da página pergunta **Salvar a senha de name@mail.com em shop.example?**, com **Mostrar** (a senha, até você pressionar de novo), **Nunca para este site**, **Agora não** e **Salvar**.
  - Um login que não deu certo (o formulário volta) não pergunta nada.
  - Quando a senha que você usou é diferente da salva, a barra pergunta **Atualizar a senha de …?** no lugar.
  - Um site para o qual você respondeu **Nunca para este site** aparece no fim do painel, em **Nunca oferecer para**: pressione **×** ao lado dele para que o Hydor volte a perguntar.
  - Um login que pede o nome de usuário e a senha em duas páginas é salvo como um só. Um login que a barra não captou você adiciona manualmente no painel.
- **Preenchimento.** Em uma página com campo de senha e um login salvo para aquele site, um chip **Senhas** com uma chave aparece na barra de endereço (quando dois outros chips sobre a página ocupam o espaço, ele fica listado no [cadeado](/guide/web#the-padlock)).
  - Clique nele e escolha o login: o nome de usuário e a senha são preenchidos, e o próprio botão da página os envia (o Hydor nunca envia um formulário).
  - Um login só é preenchido exatamente no site para o qual foi salvo (não em outro site que mostre um formulário parecido; neste computador, só na mesma porta, de modo que dois apps que você executa aqui nunca compartilhem um login), só em https ou neste computador, e dentro de um frame somente quando o frame é do próprio site.
- **Uma senha forte.** Em um formulário de cadastro, o chip **Senhas** também oferece **Sugerir uma senha forte**: 20 caracteres aleatórios (letras, dígitos e alguns símbolos, dentro do tamanho e dos caracteres que o campo permite), preenchidos no campo de senha e no campo de confirmação. Quando você se cadastra, a barra oferece para salvá-la.
- **O painel Senhas**: **Menu** (⋯) → **Senhas**, ou [Senhas](/browser?panel=passwords).
  - Pesquise e depois clique em um login para ver o nome de usuário e a senha (**Mostrar senha** e **Copiar senha**: uma senha copiada sai da área de transferência após 30 segundos), a nota, **Editar**, **Excluir** e **Os agentes podem usá-la**.
  - **+** (**Adicionar senha**) adiciona uma manualmente, com um botão de brilhos para uma senha forte. Um login visto em vazamentos de dados é marcado como **Vazada**.
- **Verificar vazamentos** consulta cada senha na lista de senhas vistas em vazamentos de dados do [Have I Been Pwned](https://haveibeenpwned.com/Passwords). Somente os cinco primeiros caracteres do hash de cada senha saem do seu computador, nunca a senha, e a resposta é preenchida com dados extras para que nem o tamanho revele nada; o resto é comparado aqui. Só é executada quando você pressiona.
- **Importar…** abre um seletor de arquivos para o arquivo de senhas que você exportou do Chrome, Edge, Firefox, Safari, Bitwarden ou 1Password (um arquivo CSV).
  - Primeiro ele diz o que encontrou (novas, já salvas, ignoradas, e linhas com um código de uso único, que não são importadas) e depois mostra **Importar**. Uma exportação é texto simples que qualquer pessoa pode ler, por isso o Hydor oferece em seguida **Mover o arquivo para a Lixeira**.
  - O Hydor mantém uma cópia privada na memória por até 15 minutos. A prévia e a importação usam essa mesma cópia, mesmo que você edite o arquivo exportado. Cada cópia pode ter até 20 MB; até oito podem ficar em espera, com um total de 40 MB. Escolha o arquivo novamente quando o prazo terminar ou após reiniciar o servidor.
- **Os agentes podem usá-la** (desativado no início, para cada login) permite que os agentes entrem naquele site com ela: adiciona duas chaves ao [cofre](/guide/connections#keep-keys-in-the-vault), com nomes como `LOGIN_SHOP_EXAMPLE_USERNAME` e `LOGIN_SHOP_EXAMPLE_PASSWORD`, que os agentes só podem digitar naquele site, pelo nome, sem nunca vê-las. Desativar a opção as exclui, e uma senha nova as altera.

Suas senhas ficam guardadas no banco de dados do cofre, criptografadas com a chave do cofre, cada valor ligado ao seu próprio login. Nenhuma rota do app envia uma senha: elas passam apenas entre o app para desktop e o servidor dele neste computador, e para a página quando você pressiona **Mostrar**, **Copiar**, um login na lista do chip **Senhas** ou **Salvar**.

Os agentes nunca veem suas senhas, seus nomes de usuário nem o painel, exceto um login cuja opção **Os agentes podem usá-la** esteja ativada, e então somente pelo nome. Onde a chave do cofre fica guardada e como salvar uma chave de recuperação estão em [Onde fica a chave do cofre](/guide/connections#where-the-vaults-key-is-kept).

[Configurações → Navegador → Senhas](/settings?s=browser&find=Passwords) tem **Oferecer para salvar senhas** (a barra), **Oferecer uma senha forte** (a sugestão do chip **Senhas** em formulários de cadastro), **Chaves de acesso**, o interruptor da chave do cofre e a chave de recuperação.

Os limites a seguir descrevem o navegador integrado do Electron. Na janela separada do Tauri, o navegador escolhido gerencia seus próprios métodos de login.

As **Chaves de acesso** funcionam como o Chromium as oferece: um site que permite entrar com uma chave de acesso pode usar uma chave de segurança (USB ou NFC) em qualquer computador, e o Windows Hello no Windows. No Mac, o Touch ID fica desativado: a Apple só permite que um app o use quando ela mesma assinou o app com um grupo de chaveiro, e esta cópia do Hydor é assinada por conta própria.

As chaves de acesso guardadas no seu celular, no Chaveiro do iCloud ou em outro gerenciador de senhas não ficam acessíveis aqui, e o Hydor não guarda chaves de acesso próprias.

## Favoritos

Os sites da barra de favoritos ficam fixados no topo da coluna de abas assim que você tem um favorito nela (no celular não há coluna de abas; seus favoritos ficam no menu).

- Clique em um para abri-lo na aba aberta; Ctrl+clique (⌘+clique no Mac) ou um clique com o botão do meio o abre em uma nova aba.
- Uma pasta abre uma lista do que há dentro dela, e dez blocos é o máximo que ela mostra (um bloco **…** lista o restante).
- Clique com o botão direito em um bloco para **Abrir**, **Abrir em uma nova aba**, **Editar** (**Renomear** para uma pasta) e **Excluir**.

Para ver todos, pressione **Menu** (⋯) → **Favoritos**, ou acesse [Favoritos](/browser?panel=bookmarks). O painel tem dois lugares, **Barra de favoritos** e **Outros favoritos**, e as pastas dentro deles abrem e fecham; cada uma fica como você a deixou na próxima vez que abrir o painel.

![O painel Favoritos: a caixa de pesquisa, Nova pasta, Organizar com IA e as pastas da barra e de Outros favoritos](images/web-bookmarks.webp)

- **Pesquisar nos seus favoritos** (a caixa no topo) encontra um favorito pelas palavras dele (veja [Pesquisar nos seus favoritos](/guide/web#search-your-bookmarks)).
- **Nova pasta** (no topo) adiciona uma pasta à barra e pede o nome dela.
- **Organizar com IA** (o botão de brilhos no topo, ao lado de **Nova pasta**) separa seus favoritos em pastas por assunto (veja [Organizar com IA](/guide/web#organize-with-ai)).
- Aponte para uma linha para ver **Mover para cima**, **Mover para baixo**, **Editar** (**Renomear** para uma pasta) e **Excluir**.
  - Você também pode arrastar uma linha: para o meio de uma pasta, para colocá-la dentro, ou entre linhas, para posicioná-la ali. Uma pasta não pode ir para dentro dela mesma.
  - Excluir uma pasta pergunta antes e leva junto o que há dentro dela.
- O endereço de um favorito começa com http://, https://, file:// ou chrome-extension://. Você pode ter até 20.000.

### Pesquisar nos seus favoritos

No topo do painel, a caixa **Pesquisar nos seus favoritos** encontra favoritos por todas as palavras que você digitar, nos nomes e nos endereços (maiúsculas e acentos não importam), e pastas pelos nomes. Enquanto a caixa tem palavras, o painel mostra **Pastas** (até 20) e **Favoritos** (até 200) no lugar das pastas, e cada favorito mostra o site e onde ele está, como “Barra de favoritos › Importado do Chrome › Pesquisa”.

- Clique em uma pasta para vê-la entre as suas pastas: a pesquisa é limpa e a pasta abre.
- Clique em um favorito para abri-lo; Ctrl+clique (⌘+clique no Mac) o abre em uma nova aba.
- Aponte para um favorito para ver **Mostrar na pasta**, **Editar** e **Excluir**.
- **Enter** abre o primeiro favorito encontrado, e **Esc** limpa a pesquisa.

### Organizar com IA

Com muitos favoritos, o botão de brilhos **Organizar com IA** no topo do painel, ao lado de **Nova pasta**, os separa em pastas por assunto. Você também pode pesquisar “Organizar favoritos com IA” na caixa de pesquisa (Ctrl+K), ou acessar [Organizar com IA](/browser?panel=bookmarks&organize=1). Isso abre **Organize seus favoritos com IA**, onde você escolhe como:

- **Manter minhas pastas** (escolhido no início): suas pastas, e os favoritos dentro delas, ficam como estão. Os favoritos soltos vão para a pasta adequada: uma das suas ou uma nova.
  - Solto quer dizer que está em **Outros favoritos** em si, ou em uma pasta que só reúne favoritos, como a “Importado do Chrome” de uma importação e as pastas “Outros favoritos” ou “Favoritos do celular” dentro dela (o modelo auxiliar as distingue das suas próprias pastas, em qualquer idioma).
  - Uma pasta de reunião que a organização deixa vazia é removida (uma que já estava vazia permanece); nenhuma outra pasta é removida, renomeada ou movida.
  - As pastas novas vão para o fim de **Outros favoritos**, ou para dentro de uma das suas pastas.
- **Recomeçar**: todos os favoritos vão para novas pastas por assunto, em **Outros favoritos**, e suas pastas antigas são removidas. As pastas novas ficam primeiro em **Outros favoritos**, por nome, com até um nível de subpastas; uma pasta que ficou com um favorito que o modelo não conseguiu encaixar permanece.

De qualquer maneira, os sites fixados na sua barra de favoritos (os links da própria barra) ficam onde estão.

**O que é enviado, e para qual modelo.** Somente quando você pressiona **Organizar**, os títulos e endereços dos seus favoritos (sem o que vem depois de um **?** ou **#**) e os nomes das suas pastas vão para o modelo auxiliar do app, o que escreve os títulos das sessões e as notas da memória ([Configurações → Agentes → Modelos → Modelo auxiliar](/settings?s=models&find=Helper%20model)).

- Em Automático, esse modelo é o Claude Haiku pelo Claude Code, senão o Codex, desde que você tenha entrado neles, senão um dos seus modelos Custom; um modelo seu neste computador mantém os dados aqui.
- Nada é enviado em nenhum outro momento. Se o título de um favorito for privado, não pressione o botão (ou coloque um modelo neste computador como auxiliar).

Funciona em duas etapas: primeiro define as pastas, depois separa os favoritos nelas, 150 por vez; algumas centenas de favoritos levam um ou dois minutos.

- Enquanto trabalha, o topo do painel diz “Definindo as pastas…”, depois “Separando seus favoritos… 150 de 412” com uma barra, e **Parar**, que não altera nada.
- Quando termina, diz o que fez, como “412 favoritos separados em 14 novas pastas. 3 pastas vazias removidas.”, e as pastas aparecem fechadas para que as novas se destaquem de relance.
- **Desfazer** coloca todos os favoritos de volta como estavam, desde que você não tenha alterado seus favoritos desde então; o X fecha a nota.
- Se falhar, nada é alterado, e **Tentar de novo** a abre outra vez.

Os agentes não podem organizar seus favoritos por você: sua navegação é só sua. Peça a um deles, e ele diz onde está o botão.

### Trazer favoritos

Em **Importar** no painel, o app lista os navegadores deste computador que têm favoritos, cada um com a quantidade: Chrome (e Chrome Beta), Chromium, Edge, Brave, Vivaldi, Opera, Firefox e, somente no Mac, Arc e Safari. Um navegador com vários perfis aparece uma vez para cada um, pelo nome do perfil.

Pressione **Importar** em um deles e os favoritos dele entram em uma nova pasta no fim da barra de favoritos, chamada “Importado do Chrome” (“Importado do Chrome (Trabalho)” quando o navegador tem vários perfis).

- Ele mantém as pastas do próprio navegador: o que estava na barra de favoritos dele primeiro, depois os outros favoritos, os do celular e o menu do Firefox, como pastas com os nomes que aquele navegador lhes dá.
- Links que não são páginas da web, como os javascript:, e pastas vazias ficam de fora.
- O Firefox pode ficar aberto.
- No app para desktop, o tour de boas-vindas também oferece isso, em uma página própria, **Trazer seus favoritos e seu histórico?**, quando o Hydor encontra outros navegadores neste computador (veja [Fazer o tour](/guide/app#take-the-tour)).

Na primeira vez que você abre a página Navegador, quando o Hydor encontra outros navegadores neste computador e a importação ainda não foi oferecida a você (a página do tour conta), uma barra acima da página pergunta “Trazer seus favoritos e seu histórico do Google Chrome e do Firefox?”, citando os navegadores que encontrou.

- **Não, obrigado** a fecha, e **Importar…** abre o painel **Importar favoritos e histórico** ([Importar favoritos e histórico](/browser?panel=import)).
- A barra aparece somente nessa visita; o painel fica disponível a qualquer momento nesse endereço, e a caixa de pesquisa (Ctrl+K) o encontra. Os painéis **Favoritos** e **Histórico** também têm **Importar** no rodapé.
- O painel tem uma nota, “Os favoritos entram em uma nova pasta no fim da barra de favoritos, e o histórico se junta ao seu. Tudo fica neste computador.”, depois os interruptores **Favoritos** e **Histórico** (ambos ativados) e uma linha para cada navegador (e perfil) com a quantidade de favoritos e de páginas de histórico que ele tem, e **Importar**, que traz o que está ativado, como a página do tour faz.
- **Importado** aparece ao lado do que entrou, nos dois lugares. Se nenhum for encontrado, o painel diz “Nenhum outro navegador foi encontrado neste computador.”

O Safari guarda seus favoritos onde o macOS os protege.

- Até você permitir, a linha dele diz “O Hydor não pode ler os favoritos do Safari: permita em Ajustes do Sistema → Privacidade e Segurança → Acesso Total ao Disco”.
- A linha dele mostra **Abrir Ajustes do Sistema** no lugar de **Importar**: isso abre Ajustes do Sistema → Privacidade e Segurança → Acesso Total ao Disco, onde você ativa o Hydor (adicione-o com **+** se ele não estiver na lista).
- Quando você volta ao Hydor, ele verifica de novo, e a contagem do Safari e **Importar** aparecem.
- Se ainda não conseguir ler o Safari, a linha acrescenta “Permitiu? O macOS pode querer que o Hydor seja reaberto antes: feche o Hydor e abra-o de novo.”

Para trazer um arquivo, pressione **De um arquivo** e escolha um arquivo de favoritos exportado de qualquer navegador (um arquivo .html, de até 20 MB). Ele entra em uma pasta chamada “Favoritos importados”.

### Levar seus favoritos para outro lugar

**Exportar**, em **Importar**, salva todos os seus favoritos como `bookmarks.html`, que o Chrome, o Firefox e o Safari conseguem importar.

## Extensões do Chrome

Na versão candidata do Tauri, **Hydor browser filters** é o componente fixo gerenciado pelo Hydor. Ele inicia com o navegador da app e mantém as páginas auxiliares privadas em seu próprio contexto. As extensões que você instala mantêm as regras atuais de revisão e acesso privado. O ciclo de vida do componente está conectado; a filtragem integrada completa ainda está sendo concluída.

![Revise o acesso da extensão antes de permitir perfis de tarefas com nome](images/web-extension-review.webp)

O Hydor verifica as assinaturas dos pacotes CRX2 e CRX3 baixados antes de instalá-los. Uma assinatura inválida, um download alterado ou um pacote danificado mantém a extensão anterior. Uma pasta que você carrega é código-fonte local, não um pacote assinado da loja.

Na prévia do Tauri, suas extensões e preferências salvas são mantidas, mas os controles antigos não autorizam a execução. Em **Extensões**, escolha **Revisar acesso**, confira as permissões solicitadas e escolha **Aprovar cópia**. Marque **Também nos navegadores dos agentes** nessa revisão para incluir os perfis de tarefas com nome. Somente a cópia fixa que você revisou é executada; alterações na pasta de origem exigem outra revisão. Uma aprovação apenas para seu navegador pessoal retira a permissão das tarefas e mantém a preferência salva. Desativar o acesso das tarefas remove a cópia dos perfis de tarefas em execução e mantém o consentimento para depois. Desativar ou remover a extensão retira a aprovação em todos os lugares. Ao fechar um perfil do navegador, o Hydor dá tempo para ele salvar seu estado. Um navegador travado ou uma falha de segurança ainda pode exigir uma interrupção imediata. As cópias aprovadas para tarefas também são executadas quando o servidor independente não tem uma janela no desktop. Os clientes web continuam entrando normalmente; isso não abre seu navegador pessoal nem desbloqueia o cofre.

As extensões de tarefas exigem um Chromium completo com sua sandbox e usam a pasta existente do perfil com nome. Navegadores sem perfil e abas privadas continuam excluídos. A ativação no seu navegador pessoal ainda espera enquanto houver abas entregues a agentes abertas. As revisões expiram após cinco minutos. Na navegação transmitida, as páginas de pop-up abrem em uma aba. Extensões aprovadas mostram o texto do indicador e a dica de ferramenta da aba normal selecionada. Os indicadores ficam ocultos durante o carregamento, em abas suspensas ou privadas, ou enquanto um agente controla o navegador. Quando você seleciona uma aba, ela também fica ativa no Chromium; ler um indicador não seleciona abas nem aciona extensões.

Seu próprio navegador pode executar extensões do Chrome: um gerenciador de senhas, um modo escuro, um tradutor. Pressione **Menu** (⋯) → **Extensões**, ou vá para [Extensões](/browser?panel=extensions). As extensões são executadas no navegador do próprio app para desktop. Em outros lugares, o painel as mantém e avisa isso (“As extensões são executadas no navegador do próprio app para desktop. Elas ficam guardadas aqui e são executadas lá.”). Uma extensão funciona com os seus logins e pode ler os sites que ela pede, então adicione apenas extensões em que você confia.

### Adicionar uma extensão

- **Da Chrome Web Store**: cole o link da extensão (um endereço chromewebstore.google.com ou chrome.google.com/webstore) ou o id dela (32 letras de a a p) em **Da Chrome Web Store** e pressione **Adicionar**.
  - Ou abra a página da extensão no seu próprio navegador e pressione **Adicionar ao Hydor** na barra superior.
  - O app baixa a extensão da Chrome Web Store (uma solicitação ao Google) e guarda o id dela na Web Store.
- **De uma pasta**: pressione **Escolher uma pasta** (no app para desktop) ou digite o caminho da pasta (em outros lugares: uma pasta no computador onde o app é executado), para uma extensão descompactada que tenha um manifest.json. Ela é usada onde está, sem ser copiada, para que as alterações de quem desenvolve apareçam.
- **De seus outros navegadores**: as extensões instaladas no Chrome, no Edge, no Brave e em outros navegadores baseados em Chromium neste computador aparecem em uma lista, cada uma com uma caixa de seleção. Marque as que você quer e pressione **Importar**. As que já estão aqui mostram “Já está aqui”, e as que estão desativadas no navegador de origem mostram “Desativada lá”.

As extensões não são atualizadas sozinhas. Adicione a extensão de novo pela Chrome Web Store para obter a versão mais recente; ela substitui a antiga.

### Desativar uma extensão ou removê-la

Cada extensão no painel mostra o ícone, o nome e a versão, além de uma chave que a liga ou desliga. **Remover** a exclui (os arquivos de uma pasta continuam lá). **Opções** abre a página de opções dela em uma aba.

Quando uma extensão tem um botão na barra de ferramentas, ele aparece à direita da barra de endereço enquanto ela está ativada e fixada: clique nele para abrir o popup sob o botão. Um selo no botão, um número ou algumas letras, mostra o que a extensão informa.

As extensões que você não fixou não têm botão próprio e ficam no botão **Extensões** (a peça de quebra-cabeça), depois dos outros. Ele aparece enquanto pelo menos uma extensão estiver ativada.

- **Usar uma extensão pelo menu**: pressione **Extensões** e clique no nome de uma extensão para usá-la, como se clicasse no botão dela. Uma extensão sem botão próprio na barra de ferramentas também aparece na lista: o nome dela abre a página de opções, quando ela tem uma.
- **Fixar ou desafixar**: o alfinete ao lado de uma extensão nesse menu (**Fixar na barra de ferramentas**, ou **Desafixar da barra de ferramentas** quando ela está fixada) mostra ou oculta o botão dela na barra de ferramentas. O alfinete fica aceso enquanto ela está fixada. Fixar muda apenas a barra de ferramentas: a extensão continua funcionando de qualquer forma.
- **Mais opções para uma extensão**: o **⋮** ao lado dela tem **Opções** (quando ela tem uma página de opções), **Desativar** e **Remover**, que pergunta antes.
- **Gerenciar extensões**, no pé do menu, abre o painel.
- **Clique com o botão direito em um botão** da barra de ferramentas para ver um pequeno menu com o nome dele e, em seguida, **Opções** (quando há uma página de opções), **Desafixar**, **Remover** e **Gerenciar extensões**.
- **Fixar na barra de ferramentas** também é uma chave no painel, embaixo de cada extensão que está ativada e tem um botão.

Uma extensão nova começa fixada. As extensões que você importa do Chrome mantêm as fixações que tinham lá: as que você tinha fixado no Chrome ficam fixadas aqui, e as outras ficam no menu **Extensões**. Um clique em uma extensão que não está em execução neste navegador avisa isso (“… não está em execução neste navegador”).

**Também nos navegadores dos agentes** começa desativado. Quando ativada, a extensão também é executada nos navegadores dos agentes que mantêm logins, ou seja, os que usam um perfil (veja [Mantenha logins com perfis](/guide/web#keep-sign-ins-with-profiles)), e somente neles. Os navegadores que começam do zero nunca recebem extensões. (Em um servidor, um Chromium ou Chrome for Testing as carrega; o Google Chrome não as carrega mais.)

### O que pode não funcionar

O navegador do app para desktop tem a maior parte do que o Chrome oferece às extensões.

O que funciona:

- O conteúdo que uma extensão adiciona às páginas, popups, páginas de opções, configurações guardadas, mensagens, selos, notificações (exibidas como as do sistema) e alarmes.
- O que uma extensão faz com as suas abas: ela vê a aba em que você está e o endereço e o título das páginas que pode ler; abre abas (em primeiro plano, como no Chrome), muda para elas, fecha-as e percebe quando elas carregam ou mudam.
- Os downloads dela são salvos como os seus, ela lê e define os cookies dos sites que pode usar, as páginas em segundo plano que ela cria para si mesma (offscreen) são executadas, e o painel lateral dela abre sob o botão, como um popup.

Coisas que podem não funcionar: bloquear ou alterar solicitações (de que muitos bloqueadores de anúncios dependem), entrar com uma conta, o histórico e os favoritos do navegador, grupos de abas, atalhos de teclado de uma extensão e os itens que uma extensão adiciona ao menu do botão direito (aceitos, mas nunca exibidos).

A linha da extensão diz quais desses recursos ela pede, em um texto como “Algumas partes podem não funcionar aqui: bloquear ou alterar solicitações, entrar com uma conta”. Isso se baseia no que a extensão pede, então ela ainda pode funcionar bem.

## Entregar uma página a um agente

Um agente nunca recebe o seu próprio navegador. Você pode dar a ele uma página dele, de duas maneiras (uma [aba privada](/guide/web#private-tabs) não pode ser entregue: **Perguntar** fica esmaecido nela, e o app recusa a cópia da página):

| | **Perguntar** | **Fazer** |
|---|---|---|
| O que o agente recebe | Uma cópia da página para ler | Uma aba para trabalhar |
| Ele pode mexer na página? | Não: ele lê a cópia | Sim, somente nesse site |
| Seus logins | Não são vistos | São usados nesse site |

Ambos estão em **Perguntar** na barra, que abre a coluna ao lado da página com uma chave, **Perguntar** ou **Fazer** (veja [Pergunte ao lado da página](/guide/web#ask-beside-the-page)). Funcionam em uma página de um site. A caixa da barra faz as duas coisas com o que você digita, conforme a chave indica: a linha **Perguntar sobre esta página: “…”** vira **Fazer isso nesta página: “…”** enquanto **Fazer** está selecionado.

### Perguntar sobre esta página

O agente recebe uma cópia da página, um arquivo com o título, o endereço, o que você tinha selecionado nela e o texto legível (até 200.000 caracteres), e uma nova sessão começa com a sua pergunta, no agente e no modelo que a página inicial usou por último. A resposta aparece na coluna ao lado da página, e **Abrir como sessão** leva você até ela.

O agente não pode mexer na página nem ver os seus logins: ele lê a cópia. Deixe a página terminar de carregar primeiro, pois a cópia é o que a aba mostra agora.

### Fazer na página

Com **Fazer** selecionado em Perguntar, a coluna pergunta “O que um agente deve fazer nesta página?” e diz o que o agente recebe. Escolha **Claude Code** ou **Custom** no botão do agente (somente esses dois podem ficar restritos ao navegador; o app recusa os outros) e pressione **Fazer isso**. As palavras que você selecionou na página com **Perguntar a um agente sobre**, ou uma imagem de **Perguntar sobre esta imagem**, vão junto com o pedido. O agente recebe:

- **Uma aba só dele**, no navegador que mantém os seus logins, aberta no endereço da sua página: ele entra como você nesse site. A sua própria aba continua onde está.
- **Somente esse site**: páginas de outros lugares não abrem para ele. Para uma página neste computador, vale apenas esse endereço.
- **Somente o navegador**: sem comandos, sem arquivos, sem busca na web, sem outros apps, sem memória e sem subagentes. Uma sessão assim não pode ser continuada em outro agente, e uma bifurcação dela continua restrita ao navegador.
- **Uma parada antes de enviar**: ele pergunta, como acima, antes de pressionar um botão que envia, publica, exclui ou transfere algo, e é instruído a perguntar a você quando estiver em dúvida (veja [Botões que enviam, publicam ou excluem](/guide/web#buttons-that-send-post-or-delete)). Pagar é com você, como sempre.

A primeira mensagem do agente diz a ele que a sua página está aberta no navegador dele e que ele trabalha ali sozinho. O navegador precisa estar ativado em Configurações (**Um navegador para agentes**). Depois que você pressiona **Fazer isso**, a aba do agente aparece no lugar da página, com a conversa dele ao lado (veja [Agentes trabalhando](/guide/web#agents-at-work)).

De volta às suas abas, Perguntar dessa aba mostra a conversa, com **Ver trabalhando** (a aba do agente aparece de novo), **Abrir como sessão** e **Novo pedido**.

### Retomar a página

No navegador de um agente que recebeu a sua página, o painel acima da caixa de mensagem diz “Sua aba de example.com” com **Retomar**, e a barra também diz isso enquanto você acompanha. Pressione para fechar a aba do agente e abrir a página como uma nova aba sua, em primeiro plano. O agente é avisado: “Retomei a página: ela é minha de novo”.

O navegador dele fecha junto com a última aba e, fora isso, como o de qualquer sessão quando ela termina (veja [Quando o navegador fecha](/guide/web#when-the-browser-closes)).

## Agentes trabalhando

Enquanto um agente tem um navegador aberto, a coluna de abas o lista em **Agentes trabalhando**, uma linha para cada um, com o título da sessão e o que ele está fazendo (“Clicando em “Entrar””, “Esperando por você”, “Você está no controle: o agente espera”). A lista é mantida atualizada, e essa parte não existe quando nenhum agente tem um navegador aberto.

Clique em uma linha para ver esse navegador no lugar da página (ou clique com o botão direito e escolha **Assistir ao lado desta página** para manter a sua própria página ao lado dele: veja [Visualização dividida](/guide/web#split-view)):

- A página aparece com as perguntas do agente acima dela, como em [Assuma o controle para entrar, resolver uma verificação ou pagar](/guide/web#take-over-to-log-in-solve-a-check-or-pay), e com um anel ao redor: âmbar enquanto ele espera por você, azul enquanto você conduz.
  - A caixa mostra um chip com o agente e o título da sessão (o **×** dele, **Voltar para suas abas**, volta) e o endereço da aba do agente.
- A barra tem **Parar** enquanto o agente trabalha, **Assumir** (ou **Devolver**, quando você conduz), **Retomar** para uma página que você entregou e **Abrir a sessão**. No app para desktop, clique na página dele para usá-la você mesmo; o agente espera.
- A coluna à direita mostra a conversa da sessão, ao vivo, com a caixa de mensagem: veja o agente trabalhando, responda a ele ou envie uma mensagem. **Abrir a sessão** e **×** ficam no topo dela.

## Configurar o navegador

Abra [Configurações → Recursos → Navegador](/settings?s=browser) (“Um navegador que os agentes usam, que você pode acompanhar e assumir”).

![Configurações → Navegador: a chave do navegador dos agentes, o Chromium, os limites e os perfis](images/web-agent-browser.webp)

### Um navegador para os agentes

[Um navegador para os agentes](/settings?s=browser&find=A%20browser%20for%20agents) é a chave ao lado do título da seção. Ela liga ou desliga o navegador para todos os agentes. Ela fica ligada sozinha assim que um Chromium é encontrado, e não dá para ligá-la antes disso. Quando está desligada, os agentes não recebem as ferramentas do navegador. Cada agente também tem a sua própria chave **Usar um navegador**, em [O que ele pode usar](/guide/agents#what-it-may-use): um agente com ela desligada não recebe as ferramentas do navegador, seja qual for o ajuste daqui.

### Chromium

[Chromium](/settings?s=browser&find=Chromium) mostra o que está em uso, com a versão, e onde ele está no seu (i). O app escolhe, nesta ordem:

1. No app para desktop, **o navegador próprio do app para desktop**.
2. Um Chrome ou Chromium instalado neste computador.
3. Um que ele baixou.
4. Um que o Playwright (uma ferramenta de teste de navegadores) instalou.

Quando encontra mais de um, um seletor deixa você escolher: **O melhor encontrado** ou um em particular.

O navegador próprio do app para desktop não precisa de download e não tem caminho para mostrar. Enquanto ele é o que está em uso, a linha diz “As páginas aparecem na janela do app.”, e **Baixar o Chrome** e **Mostrar uma janela** não aparecem, pois nenhum dos dois faz sentido para ele. Escolha outro Chromium e eles voltam. A página Navegador (o seu próprio navegador) usa o mesmo mecanismo.

Quando nenhum é encontrado, a linha avisa e oferece baixar o Chrome for Testing (cerca de 170 MB) para a pasta de dados do app: toque em **Baixar o Chrome**; uma barra mostra o progresso e, se falhar, a linha diz por quê. O botão continua aparecendo enquanto não existir uma cópia baixada, mesmo que outro Chromium tenha sido encontrado.

Se o sandbox do próprio Chrome (a barreira entre as páginas e o resto do computador) não puder funcionar neste computador, uma nota avisa. As páginas continuam sem acesso à rede desta máquina, mas limite os perfis aos sites de que você precisa.

### Mostrar uma janela

[Mostrar uma janela](/settings?s=browser&find=Show%20a%20window) começa desligada: o navegador roda fora da vista, e você o acompanha no app. Ligada, ela também abre uma janela na tela deste computador. O headless shell do Playwright (um Chromium sem janela) não consegue mostrar uma, então a chave fica desligada com ele. A mudança vale na próxima vez que o navegador iniciar. Ela não aparece enquanto o navegador próprio do app para desktop está em uso.

### Manter as páginas longe desta máquina e da rede dela

[Manter as páginas longe desta máquina e da rede dela](/settings?s=browser&find=Keep%20pages%20off%20this%20machine%20and%20its%20network) começa ligada. As páginas não conseguem acessar este computador nem endereços privados da rede dele (roteadores, impressoras, este app), seja por uma conexão direta ou por um nome de site que depois leve a um endereço assim: toda conexão passa por um ponto de verificação do app.

Uma sessão ainda pode abrir o próprio servidor de desenvolvimento depois que você permitir (veja [Deixar uma sessão abrir um site neste computador ou na sua rede](/guide/web#let-a-session-open-a-site-on-this-computer-or-your-network)). Com ela desligada, as páginas podem acessar a sua rede, mas o próprio Hydor continua fora de alcance.

### Capturas de tela para modelos que enxergam imagens

[Capturas de tela para modelos que enxergam imagens](/settings?s=browser&find=Screenshots%20for%20models%20that%20see%20images) começa ligada: agentes cujo modelo enxerga imagens podem olhar a página com caixas numeradas desenhadas nela. Modelos que só leem texto sempre recebem a página como texto; com isso desligado, todos os modelos recebem assim.

### Perguntar antes de enviar em sites com login

[Perguntar antes de enviar em sites com login](/settings?s=browser&find=Ask%20before%20sending%20on%20signed-in%20sites) começa ligada. Antes de um agente enviar, publicar, excluir ou transferir qualquer coisa em um site em que ele está conectado, você é consultado (veja [Botões que enviam, publicam ou excluem](/guide/web#buttons-that-send-post-or-delete)). Desligada, os agentes apertam esses botões sem perguntar, em sites em que um perfil está conectado e em uma página que você entregou a eles. Os pagamentos continuam parando de qualquer jeito.

### Sites: somente estes, nunca estes

Em [Sites](/settings?s=browser&find=Sites), duas listas valem para o navegador de todas as sessões, um site por linha, como example.com (os subdomínios também contam):

- **Somente estes sites**: quando tem algum, o navegador abre páginas somente nesses sites. Vazia significa qualquer site.
- **Nunca estes sites**: nada desses sites é carregado.

**Salvar sites** aparece ao lado do título do grupo assim que você muda algo: toque nele. Você pode colar endereços inteiros: o app guarda só o site (“https://www.example.com/page” vira example.com). Cada sessão pode acrescentar os seus no menu do navegador dela (**Sites desta sessão**).

### Manter logins com perfis

Um perfil é uma pasta de navegador própria que guarda os logins entre sessões, para que os agentes trabalhem em sites em que você está conectado sem que sua senha chegue a eles. O seu próprio perfil do Chrome nunca é usado. Em [Perfis](/settings?s=browser&find=Profiles):

1. Toque em **Novo perfil**, dê um nome a ele (como Trabalho ou Compras) e toque em **Adicionar**.
2. Uma janela se abre, “Entrar em sites · Trabalho”. Digite um site em que entrar, como github.com/login, e toque em **Abrir**.
3. Clique e digite na página como em qualquer navegador (no celular, **Teclado** abre o seu teclado) e faça o login. Abra outros sites da mesma forma.
4. Feche a janela quando terminar. Os logins ficam no perfil.

Para usá-lo, abra o navegador de uma sessão, depois **Opções do navegador** (⋯) → escolha o perfil em **Perfil**. Ao escolhê-lo, o navegador fecha; ele abre de novo, já com login, na próxima vez que o agente ou você o abrir, e o painel mostra o nome do perfil. Sessões que usam o mesmo perfil compartilham os logins dele.

Cada perfil da lista tem **Entrar em sites** (para fazer login em mais), e um menu **⋯** com **Renomear** e **Excluir**, que também exclui os logins e tudo o que o navegador guardou para ele, e fecha os navegadores que o usam. Sem nenhum perfil ainda, a lista diz que o navegador de cada sessão começa do zero, sem login em lugar nenhum.

### Sua própria navegação

No app para desktop, [Configurações → Navegador](/settings?s=browser) também tem um grupo **Sua própria navegação** (“A página Navegador: páginas que você usa por conta própria, que os agentes nunca recebem”). Nos outros lugares o grupo não aparece. Ele tem:

- uma linha [Navegador padrão](/settings?s=browser&find=Default%20browser) (“O Hydor é o seu navegador padrão” ou “Outro navegador é o seu padrão”, com **Tornar padrão**: veja [Tornar o Hydor o seu navegador padrão](/guide/web#make-hydor-your-default-browser));
- três linhas que abrem os painéis da página Navegador: [Favoritos](/settings?s=browser&find=Bookmarks) (“Os seus, com os dos outros navegadores deste computador”), [Extensões](/settings?s=browser&find=Extensions) (“Extensões do Chrome, no app para desktop”) e [Configurações do navegador](/settings?s=browser&find=Browser%20settings) (“Página inicial, mecanismo de busca, tradução, páginas escuras, bloqueador de anúncios, histórico e limpeza do que ele guardou”).

Veja [Favoritos](/guide/web#bookmarks), [Extensões do Chrome](/guide/web#chrome-extensions) e [Configurações do navegador](/guide/web#browser-settings).

## Deixar os agentes usarem o seu computador

No app para desktop, no Mac, no Windows e no Linux, os agentes também podem usar o próprio computador, como uma pessoa sentada diante dele: eles veem a tela e usam o mouse e o teclado, em qualquer app (Notas ou Calendário no Mac, Bloco de Notas ou Excel no Windows, Arquivos no Linux, um app que o navegador não alcança). Para sites, eles ficam no navegador, que é mais rápido e mais seguro.

O Uso do computador começa desligado. Cada agente também tem a sua própria chave **Usar o computador**, em [O que ele pode usar](/guide/agents#what-it-may-use): um agente com ela desligada não pode usar o computador, mesmo com o Uso do computador ligado.

![Configurações → Uso do computador: a chave, as duas permissões do macOS e a nota sobre como parar um agente](images/web-computer.webp)

No macOS, solicitações sucessivas reutilizam o processo auxiliar de entrada, que termina corretamente quando a conexão é fechada. Parar continua interrompendo as ações em andamento.

Todo programa que o app executa pode usá-lo: Claude Code, Codex, Custom, Antigravity CLI, Grok Build e outros agentes que falam ACP, até onde o programa deles aceita as ferramentas do app e mostra as imagens ao seu modelo.

Um modelo Custom que não enxerga imagens recebe cada captura de tela descrita em palavras pelo modelo auxiliar, com a posição de cada botão, campo e link, para saber onde clicar (isso exige um modelo auxiliar que enxergue imagens: veja [Imagens para modelos que não enxergam](/guide/custom#images-for-models-that-dont-see)).

### Ligar o uso do computador

Abra [Configurações → Recursos → Uso do computador](/settings?s=computer) (“Os agentes veem a sua tela e usam o mouse e o teclado, no app para desktop”) e ligue a chave [**Uso do computador**](/settings?s=computer&find=Computer%20use) ao lado do título da seção. Depois, conforme o seu sistema:

- **No Mac**, dê ao Hydor as duas permissões do macOS.
  - Ao lado de [**Acessibilidade**](/settings?s=computer&find=Accessibility), a permissão do macOS para usar o mouse e o teclado, toque em **Permitir…**. O macOS pergunta se o Hydor pode controlar este computador, e as Configurações do Sistema abrem em **Privacidade e Segurança → Acessibilidade**: ligue o **Hydor** lá.
  - Ao lado de [**Gravação de Tela**](/settings?s=computer&find=Screen%20Recording), a permissão do macOS para ver a tela, toque em **Permitir…** e ligue o **Hydor** em **Gravação de Tela** (**Gravação de Tela e Áudio do Sistema** no macOS 15).
  - Se o macOS pedir para fechar e reabrir o Hydor, faça isso: os agentes em execução continuam.
  - Uma permissão concedida pelo macOS mostra **Permitido** e se mantém quando o app é atualizado.
  - Se as Configurações do Sistema mostram o **Hydor** ligado, mas as Configurações do app ainda dizem **Permitir…**, essa chave é de uma versão anterior (antes da 0.28.1, cada atualização exigia as permissões de novo): toque em **Permitir…**, que a limpa, e ligue o **Hydor** mais uma vez.
- **No Windows** não há nada a permitir. Programas executados como administrador ficam fora do alcance do agente, assim como a tela enquanto está bloqueada.
- **No Linux** funciona em um desktop X11 (Xorg) com Python 3, que quase todo sistema tem.
  - Um desktop no Wayland, como o GNOME e o KDE são hoje na maioria dos sistemas, não deixa nenhum app ver a tela nem usar o mouse e o teclado dos outros: a seção avisa isso e explica como entrar em uma sessão X11 (no Ubuntu, a engrenagem na tela de login → **Ubuntu on Xorg**).

Quando algo impede o uso do computador neste computador, a seção diz o que é, em uma caixa amarela no topo (com a chave desligada, uma nota avisa que os agentes não podem usar este computador). A seção aparece nas Configurações em todo lugar, mas só o app para desktop consegue fazer isso: nos outros lugares ela avisa.

### O que os agentes fazem no seu computador

Na primeira vez que um agente de uma sessão quer o computador, um cartão na conversa pergunta: “Deixar o agente usar o seu Mac?” (“o seu PC” no Windows, “o seu computador” no Linux), com **Permitir nesta sessão** e **Agora não**. A sessão espera pela sua resposta, e você recebe uma notificação. Depois de permitido, o agente pode:

- olhar a tela (o monitor principal, reduzido; os outros monitores não aparecem);
- clicar, dar duplo clique, clicar com o botão direito, arrastar, rolar e mover o ponteiro;
- digitar texto, em qualquer idioma, e apertar teclas e atalhos como ⌘C no Mac ou Ctrl+C no Windows e no Linux;
- abrir um app pelo nome, como o menu Iniciar ou o menu de aplicativos o mostra.

Enquanto um agente trabalha, um brilho contorna as bordas da sua tela, em todos os monitores, e uma nota na parte de baixo diz “Um agente está usando o seu Mac” (o seu PC, o seu computador) e “Pressione Esc para parar”.

- Os cliques passam por ele, e ele nunca captura o teclado.
- Ele é só para você: as capturas de tela do agente nunca o mostram (ele fica oculto no instante da captura e volta).
- No Linux ele exige um desktop que componha as janelas, como GNOME, KDE, Xfce, Cinnamon e MATE fazem; sem isso não há brilho, e o ícone da bandeja continua dizendo que um agente está trabalhando.

### Ver onde o agente aponta na sua tela

O agente move o seu próprio ponteiro do mouse, que é pequeno e fácil de perder. Por isso, enquanto ele trabalha, um anel grande com um halo suave, nas cores do brilho, circunda o ponteiro, com uma etiqueta **Agente** ao lado:

- O ponteiro desliza brevemente até o destino, acompanhado pelo anel.
- onde ele clica, uma ondulação se espalha (tracejada para o clique com o botão direito, duas para o duplo clique), e enquanto ele segura o botão (um arrasto), o anel se aperta e segue o arrasto;
- as palavras que ele digita e as teclas que ele aperta (Ctrl+S, Enter) aparecem ao lado da etiqueta por um instante, e uma rolagem mostra o sentido com setas.

O anel faz parte do brilho: os cliques passam por ele, ele nunca captura o teclado, as capturas de tela do agente nunca o mostram, e no Linux ele exige um desktop que componha as janelas.

Para ações previsíveis, como clicar em um campo e digitar nele, basta uma captura no final. Se o Hydor não conseguir confirmar qual aplicativo foi aberto, ele para antes da próxima ação.

Cada passo aparece na conversa como uma linha com uma pequena imagem da tela depois dele: clique na imagem para vê-la grande, e na linha para ver a resposta completa do agente. As linhas também abrem pelo teclado; quando há várias ações, mostram a quantidade.

- Aberta, a imagem marca onde o passo agiu: um anel onde ele clicou (dois para um duplo clique, tracejado para um clique com o botão direito), uma linha ao longo de um arrasto, uma seta onde ele rolou, numerados quando o passo fez várias coisas.
- O app guarda as imagens dos últimos 200 passos de cada sessão; as das sessões sem uso há um mês são apagadas.

Os agentes são instruídos a olhar antes de agir, a usar o navegador para sites e a nunca digitar senhas, números de cartão ou códigos, nem pagar, comprar ou enviar dinheiro: nesses casos eles param e pedem que você mesmo faça. Uma sessão usa o computador por vez.

### Impedir um agente de usar o seu computador

Enquanto um agente usa o computador, o brilho e a nota dele aparecem, o ícone do app avisa (no Mac, “Agente usando o seu Mac” ao lado dele na barra de menus), e a sessão dele mostra “O agente está usando o seu Mac” (o seu PC, o seu computador) acima da caixa de mensagem. Para pará-lo na hora:

- pressione **Esc**, em qualquer app (no Mac, **⌘⇧Esc** também funciona). O Esc só para o agente enquanto há um trabalhando, e o agente apertar Escape por conta própria, para fechar uma caixa de diálogo por exemplo, não o para;
- escolha **Parar** no menu do ícone do app: na barra de menus no Mac, na área de notificação no Windows, na bandeja do sistema no Linux;
- ou toque em **Parar** acima da caixa de mensagem da sessão, ou em Configurações → Uso do computador.

Parar encerra o que o agente está fazendo e retira a permissão de todas as sessões: um agente que quiser o computador de novo pergunta de novo no cartão (“Você impediu o agente de usar o seu Mac. Deixar que continue?”). Desligar o **Uso do computador** faz o mesmo.

Na versão candidata do Tauri, **Computer → Stop** usa um canal privado com o backend do próprio app e espera a confirmação de que as permissões das sessões foram revogadas. Encerrar o backend também as revoga. O controle do computador continua bloqueado até concluir a camada visual nativa, as verificações de permissões e os testes físicos das teclas de parada. Stop também retira os cartões de aprovação pendentes e cancela verificações ou ações que ainda aguardam execução; uma resposta atrasada não restaura o acesso. Os terminais das suas sessões continuam funcionando. O Tauri também exige confirmação nativa antes de liberar Escape ou ocultar sua camada visual; se a confirmação falhar, a ação no computador é recusada.

A versão candidata do Tauri lê os estados de Acessibilidade e Gravação de Tela do macOS pelo canal privado do backend. Consultar o estado nunca pede permissão. Os botões existentes só podem solicitar essas duas permissões; servidores sem janela não têm esse acesso. Quando a permissão de tela não pode ser confirmada, o resultado é desconhecido, não concedido. Os avisos do sistema e o controle real ainda precisam de testes no dispositivo; testes isolados simulam permissões sem abrir avisos.

Stop também espera que um botão mantido pressionado entre chamadas de ferramentas seja solto. Outra sessão só pode assumir a entrada depois da limpeza. Se ela falhar, Stop informa a falha e as teclas nativas de parada continuam ativas para você tentar de novo. A limpeza de uma ação antiga não pode soltar a entrada de uma sessão mais recente. Encerrar um turno, remover uma sessão ou desativar o uso do computador também agenda a limpeza.

## Pedir a um agente

- Por que o Tauri espera os estilos iniciais que ocultam conteúdo antes de deixar a página executar seus scripts?

- Como permito anúncios em uma prévia de desenvolvimento no Tauri e volto a bloqueá-los?

- Como faço login com uma chave de acesso na janela do navegador do Tauri?

- Por que a barra de endereços e a busca seguem o painel em que clico na visualização dividida do Tauri?

- Como mudo o zoom ou exporto um PNG ou PDF no Tauri?

- Como salvo ou dispenso um login pela barra de senhas no Tauri?
- Onde abro meu navegador na prévia do Tauri e quais ferramentas ainda estão sendo concluídas?
- Como o Tauri pausa uma aba sem recarregar a página?
- "Como posso digitar em um painel ao vivo sem alterar outro?" (Quando você tem o controle, cada painel envia as entradas apenas para a própria aba.)

- “Mantenha o Naget Search em primeiro lugar e só use o DuckDuckGo se o Naget Search falhar.”
- "Ative o SearXNG em https://searx.example.org, coloque-o em primeiro entre os provedores de pesquisa e teste."
- “Quais páginas você leu para essa resposta, mas não citou?” (a linha **Fontes** mostra: **· mais 8 lidos**, ou **Leu 9 páginas · nenhum citado**)
- "Desative o DuckDuckGo na pesquisa na web."
- "Dê aos agentes 50 resultados de pesquisa por padrão."
- "Nunca deixe o navegador abrir facebook.com ou tiktok.com."
- "Mostre o navegador em uma janela neste computador e desative as capturas de tela dele."
- "Crie um perfil de navegador chamado Compras." (Entrar em sites nele é com você, em Configurações → Navegador.)
- "Como importo as senhas que salvei no Chrome?" (exporte-as do **Gerenciador de senhas** do Chrome como um arquivo e depois use **Importar…** no painel **Senhas**; ele oferece enviar o arquivo para a lixeira depois)
- "Os agentes podem usar minha senha salva da conta da biblioteca?" (só se você ativar **Os agentes podem usá-la** para esse login no painel **Senhas**; eles então a digitam nesse site pelo nome, sem nunca vê-la)
- "Como verifico se minhas senhas salvas apareceram em algum vazamento de dados?" (**Verificar vazamentos** no painel **Senhas**; os agentes nunca veem suas senhas, então apertar o botão é com você)
- "Pare de me perguntar antes de os agentes pressionarem Enviar ou Excluir em sites onde eles estão conectados." (é em Configurações → Navegador → Perguntar antes de enviar em sites com login; ative de novo do mesmo jeito)
- "O navegador dos meus agentes é o do próprio app desktop ou um Chromium?"
- "Como faço uma pergunta sobre a página sem deixar um agente usá-la?" (Escolha **Perguntar** na barra de endereço e digite sua pergunta. O agente recebe uma cópia da página. Com **Delegar**, ele recebe uma aba própria.)
- "Peça a um agente para preencher o formulário desta página para mim." (**Perguntar** na barra e depois **Fazer**; ele recebe uma aba própria, conectado como você nesse site, e pergunta antes de enviar)
- "Como pesquiso no YouTube ou na Wikipédia direto da barra de endereço?" (um atalho de pesquisa: digite `yt` ou `wiki`, um espaço e suas palavras; em **Configurações do navegador** → **Atalhos de pesquisa** você adiciona os seus)
- "Deixe as páginas da web maiores por padrão e desative o corretor ortográfico." (**Configurações do navegador** → **Páginas** → **Zoom da página** e **Verificar ortografia**)
- "Deixe mais larga a coluna ao lado da página." (arraste a borda esquerda dela; um clique duplo devolve a largura original)
- "A quais teclas meu navegador responde?" (**Menu** → **Atalhos de teclado**)
- "Adicione example.org/reports à minha barra de favoritos, em uma pasta chamada Trabalho."
- "Como mudo a página inicial que o Hydor às vezes carrega em segundo plano depois que entro no app?" (No **Navegador**, vá a **Menu** → **Configurações** para mudar sua página inicial ou seu mecanismo de busca. Os agentes não podem mudar nenhuma dessas configurações.)
- "Como permito anúncios em um site no meu navegador?" (a chave **Bloquear anúncios neste site** do escudo, desligada)
- "Como limpo meu histórico de navegação e os cookies?" (**Configurações do navegador** → **Limpar dados de navegação**; o período vale para o histórico, a lista de downloads guardada com ele e as conversas com IA, não para cookies e arquivos em cache)
- "Por que a barra de endereço sugere uma página que visitei e que não tem nenhuma das palavras que digitei?" (com a busca por significado ativada, ela também oferece páginas sobre o que você digitou)
- "Como organizo minhas abas em grupos, e o que o Agrupar minhas abas com IA envia?" (clique com o botão direito em uma aba → **Adicionar ao grupo**; o botão de IA envia os títulos e endereços das abas, sem o que vem depois de um ? ou #, ao modelo auxiliar, somente quando você o aperta)
- "Como reabro uma aba que fechei?" (**Ctrl+Shift+T**, ou **Fechadas recentemente** no histórico)
- "Como destaco palavras em uma página e as encontro de novo?" (selecione-as, clique com o botão direito, **Destacar**; em **Menu** → **Destaques** elas estão todas)
- "Avise-me quando abrirem horários nesta página." (é com você configurar: clique com o botão direito na página ou nas palavras → **Monitorar esta parte…**, escreva a condição, **Começar a acompanhar**; os agentes nunca veem seus monitoramentos)
- "Como sou avisado quando este preço cair?" (clique com o botão direito no preço → **Monitorar esta parte…** e escreva "preço abaixo de €300"; na página de uma loja, o ícone de preço na barra de endereço faz isso com um só clique)
- "Onde estão meus monitoramentos, e por que um deles está esperando?" (**Menu** → **Monitoramentos**; um que precisa do seu login só é verificado enquanto o app desktop está aberto)
- "Nunca mostre pinterest.com nos meus resultados de busca e coloque wikipedia.org em primeiro." (clique com o botão direito em um resultado → **Nunca mostrar este site** ou **Mostrar este site primeiro**, ou adicione-os em **Configurações do navegador** → **Resultados de busca**; as listas são suas para mudar, os agentes não podem)
- "Por que a barra de endereço disse 2 notas · Projeto X?" (a página é próxima de duas notas desse projeto; aperte o ícone para ver quais, com **Abrir** e **Não é útil**; é o [Você já viu isto antes](/guide/web#youve-seen-this-before))
- "Ative o ícone que me avisa quando uma página corresponde às minhas notas." (**Configurações do navegador** → **Páginas** → **Mostrar “Você já viu isto antes”**; vem desativado e é com você ativar, os agentes não podem)
- "Pare de mostrar correspondências das minhas notas em mail.example.com." (**Mostrar correspondências das minhas coisas neste site** no cadeado, ou **Não neste site** na coluna; as **Configurações do navegador** listam esses sites)
- "Por que a barra de endereço diz 3 ocultos?" (uma página de resultados oculta 3 resultados de sites que você escolheu nunca mostrar; aperte o ícone para vê-los esmaecidos)
- "Dá para ocultar as respostas de IA do Google?" (**Configurações do navegador** → **Resultados de busca** → **Ocultar visões gerais de IA**; as buscas feitas pela barra de endereço passam então a usar o filtro Web do Google)
- "Os agentes veem os sites que eu oculto?" (não: com **Deixar sites bloqueados fora das buscas na web dos agentes** ativado, os resultados desses sites são descartados e o agente só é informado de quantos foram; ele não consegue ler a lista)
- "Importe minha lista do uBlacklist." (**Configurações do navegador** → **Resultados de busca** → **Importar**, um site por linha ou um padrão de correspondência como `*://*.example.com/*`)
- "Meu navegador bloqueia anúncios do YouTube?" (sim, com **Bloquear anúncios e rastreadores** ativado: as correções de página que ele executa, as do uBlock Origin, removem os anúncios em vídeo do YouTube, e são mantidas atualizadas a cada 8 horas, mais ou menos)
- "De onde vêm as listas do bloqueador de anúncios, e com que frequência são atualizadas?" (dos seus criadores, cada uma buscada de novo quando expira: as correções rápidas do uBlock Origin a cada 8 horas, mais ou menos, as demais a cada poucos dias; **Atualizar agora** em **Configurações do navegador** → **Anúncios** busca todas de uma vez)
- "Por que um site diz que eu uso um bloqueador de anúncios, e o que posso fazer?" (alguns sites percebem; permita os anúncios dele com a chave **Bloquear anúncios neste site** do escudo, desligada, e a página recarrega)
- "Torne o Hydor meu navegador padrão." (quem decide é o sistema: o Mac pergunta em uma caixa de diálogo, o Windows abre a página Apps padrão, no Linux isso se define com xdg-settings; confirmar é com você, em Configurações → Navegador → Sua própria navegação → Navegador padrão)
- "O Hydor é meu navegador padrão?" (a mesma linha informa)
- "Por que um link do meu e-mail abriu no Hydor?" (o Hydor é o navegador padrão: os links abrem em uma nova aba da página Navegador, e nunca em uma aba privada)
- "Como faço para parar de ser perguntado se quero tornar o Hydor meu navegador padrão?" (**Não perguntar novamente** na barra; ele pergunta no máximo três vezes de qualquer maneira)
- "Como vejo quantos anúncios meu navegador bloqueou?" (o número no escudo é desta página; clique nele para ver o que foi bloqueado no site todo, ou em **Estatísticas** para abrir o painel **Bloqueador de anúncios** com os últimos 30 dias)
- "O que perguntei ao ChatGPT sobre meu fermento natural no mês passado?" (ele pesquisa as conversas com IA que você mantém; **Manter minhas conversas** desse site precisa ter estado ativado, ou as conversas precisam ter sido importadas)
- "Mantenha minhas conversas do Claude neste computador." (é com você ativar: o cadeado em claude.ai, ou **Configurações do navegador** → **Sites de IA**)
- "Como coloco minhas notas em uma mensagem no Gemini?" (ative **Adicionar o que o Hydor sabe** para ele, aperte o ícone ao lado do endereço, marque as linhas e aperte **Inserir na caixa**; você mesmo envia)
- "O que uma aba privada guarda e o que ela esquece?" (logins, cookies e dados de sites ficam separados e são esquecidos quando a última aba privada fecha; as páginas dela não vão para o histórico; downloads, favoritos e o que você salva continuam guardados)
- "Traduza esta página para o inglês e traduza sempre as páginas em japonês." (o botão de tradução na barra de endereço; **Sempre traduzir** fica em **Configurações do navegador** → **Tradução**; as palavras da página vão para o modelo auxiliar)
- "Como leio um artigo sem a poluição visual, com uma fonte maior?" (o botão de livro na barra de endereço e depois **Aa**)
- "Deixe este artigo mais fácil de ler, com palavras mais simples." (clique com o botão direito na página → **Palavras mais simples**, ou **Aa** na visão de leitura; **Fácil de ler**, **Régua de leitura** e **Explicar palavras difíceis** também estão lá; **Mostrar original** devolve as palavras)
- "Salve este artigo com o PDF dele no meu projeto Tese e mostre o que o cita." (o ícone **Artigo** na barra de endereço: **Salvar em um projeto**, **Citado por**)
- "Verifique as afirmações deste artigo." (clique com o botão direito na página → **Verificar afirmações**; é com você apertar, pois envia o texto do artigo ao modelo auxiliar e as palavras de cada afirmação ao seu provedor de pesquisa)
- "Por que uma afirmação diz Não há evidências suficientes?" (uma afirmação só é Confirmada com citações literais de dois sites diferentes; um só site, cópias do artigo ou nenhuma citação a deixam em Não há evidências suficientes)
- "Pare de oferecer o modo Artigo neste site." (clique com o botão direito no ícone **Artigo** → **Nunca neste site**; em **Configurações do navegador** → **Páginas** você tira um site dessa lista)
- "Suspenda as abas que não vejo há uma hora, mas nunca o meu e-mail." (**Configurações do navegador** → **Páginas** → **Suspender abas sem uso** e **Suspender depois de**; o cadeado do site de e-mail → **Nunca suspender este site**)
- "Como mostro duas abas lado a lado?" (clique com o botão direito em uma aba → **Abrir em tela dividida**, ou arraste-a até a borda da página)
- "Como faço uma pergunta sobre todas as abas que tenho abertas sobre bicicletas elétricas?" (Ctrl+clique nas linhas delas, ou use o menu do grupo: **Perguntar sobre estas abas** ou **Perguntar sobre este grupo**; as cópias só vão para um agente quando você pergunta)
- "Como copio as palavras de uma imagem em uma página da web?" (clique com o botão direito nela → **Copiar texto na imagem**; a leitura é feita neste computador)
- "Você consegue tirar o fundo de uma imagem que vejo em um site?" (clique com o botão direito nela → **Remover fundo**, é com você fazer no seu navegador; um agente pode fazer isso com um arquivo na sessão dele)
- "Como vejo se este produto é mais barato em outro lugar e o que dizem os donos?" (clique com o botão direito na página do produto → **Verificar este produto**, é com você apertar no seu navegador; os agentes não podem executar, e isso envia o nome e os números do produto ao seu provedor de pesquisa e trechos ao modelo auxiliar)
- "Crie cartões e um quiz a partir deste artigo para eu memorizar." (clique com o botão direito na página → **Fazer perguntas sobre esta página**, é com você apertar no seu navegador; os agentes não podem executar, e isso envia o texto do artigo ao modelo auxiliar)
- "Crie flashcards a partir dos meus destaques nesta página." (**Criar cartões** na coluna **Destaques**; as palavras e notas dos destaques vão para o modelo auxiliar)
- "Onde reviso meus cartões, e com que frequência eles voltam?" ([Estudo](/study): **Revisão**; o FSRS traz cada cartão de volta quando você está prestes a esquecê-lo)
- "Lembre-me quando eu tiver cartões para revisar." (**Configurações → Notificações → Estudo → Cartões para revisar**, e depois o horário; no máximo uma nota por dia, e só com 5 cartões ou mais esperando)
- "Mostre as páginas da web escuras, exceto um site." (**Menu** → **Páginas escuras** e depois o cadeado desse site → **Páginas escuras neste site**)
- "Você pode preencher esta candidatura de emprego com meu currículo?" (clique com o botão direito no formulário → **Preencher este formulário**; ele responde com base no seu perfil, notas e documentos, nunca envia, e deixa com você consentimentos, números de identidade, salário e coisas do tipo)
- "O que o Preencher este formulário envia, e para qual modelo?" (**O que vai** na coluna dele mostra exatamente)
- "Pare de oferecer Preencher este formulário neste site." (**Não neste site** na coluna dele, ou o cadeado → **Oferecer Preencher este formulário neste site**)
- "Como baixo de uma vez todos os PDFs com link nesta página?" (clique com o botão direito na página → **Baixar tudo…**, deixe só **PDF** ativado e depois **Baixar**)
- "Como pego só as fotos grandes de uma página de galeria?" (**Baixar tudo** e depois **Mínimo** em **Largura da imagem** e **Altura da imagem**; **Incluir tamanhos desconhecidos** mantém as que não foram medidas)
- "Como salvo uma página da web inteira como imagem ou PDF?" (**Menu** → **Captura de tela ou PDF** → **Captura de tela da página inteira** ou **Salvar como PDF…**; ambos vão para Downloads)
- "Como organizo meus favoritos em pastas com IA, e o que isso envia?" (**Organizar com IA** no painel Favoritos; os títulos e endereços dos seus favoritos, sem o que vem depois de um ? ou #, e os nomes das suas pastas vão para o modelo auxiliar, somente quando você aperta **Organizar**; **Desfazer** os coloca de volta)
- "Como encontro um favorito?" (**Pesquisar nos seus favoritos** no alto do painel Favoritos)
- "Como mostro a um agente exatamente qual parte de uma página mudar?" (**Marcar** na página: escolha partes, desenhe, escreva uma nota ao lado de cada uma e depois **Enviar**; o agente recebe uma imagem com suas marcas e o seletor, as palavras e o HTML de cada parte escolhida)
- "De onde o agente tirou o arquivo e a linha da parte que marquei?" (dos source maps do servidor de desenvolvimento do app web, somente para arquivos na pasta do app; **Anotar uma página** avisa quando é possível)
- "Oculte para mim os vídeos recomendados neste site de vídeos." (é com você fazer no seu próprio navegador: cadeado → **Alterar este site…**, escreva o pedido, **Fazer a alteração** e depois **Manter**; os agentes não podem alterar suas abas)
- "Como me livro de uma caixa em uma página sem usar um modelo?" (cadeado → **Alterar este site…** → **Escolher o que ocultar**, clique nela, **Manter**)
- "Um site que alterei está parecendo como antes." (ele pode ter mudado as páginas: o cadeado dele marca o ajuste como **Parou de corresponder**; **Escrever de novo** e depois **Manter**)
- "Como guardo uma página para ler depois, e onde encontro a lista?" (**Menu** → **Ler depois** → **Adicionar esta página**, ou clique com o botão direito → **Ler esta página depois**; a lista está nesse painel e embaixo das abas)
- "Salve esta página no meu projeto Tese." (**Salvar**, com **Tese** escolhido no **▾** ao lado; a cópia fica em **Arquivos** do projeto)
- "Traga meus favoritos do Chrome e do Firefox para a página Navegador." (ou: "Por que não consigo importar meus favoritos do Safari?")
- "Encontre a página em que li sobre a pedreira de granito em Lindos." (com [Lembrar o que as páginas dizem](/guide/web#remember-what-pages-say) ativado, eles pesquisam as palavras das páginas que você lê com `reading_search`)
- "Ative o recurso de lembrar o que as páginas dizem, mas nunca para example.com." (eles dizem onde ficam: **Configurações** → **Páginas**; ativar essa configuração é com você)
- "Traga meu histórico do Chrome para a página Navegador." (ou: "Por que não consigo importar meu histórico do Safari?")
- "Quais extensões do Chrome estão no meu navegador, e quais delas também funcionam nos navegadores dos agentes?"
- "Adicione ao meu navegador a extensão em https://chromewebstore.google.com/detail/…" (o app pergunta a você antes, toda vez)
- "Deixe só meu gerenciador de senhas na barra de ferramentas e as outras extensões no menu Extensões." (o alfinete ao lado de cada extensão no menu do botão **Extensões**)
- "Preencha para mim o formulário de cartão da biblioteca em riverside.example.org; vou acompanhar." (o ponteiro dele aparece na visualização ao vivo onde ele clica e digita)
- "Abra o Notas no meu Mac e comece uma nota com a lista de compras de hoje."
- "Abra o Bloco de Notas e anote a lista de compras de hoje." (no Windows; o brilho ao redor da tela aparece enquanto ele trabalha, o anel dele mostra onde ele aponta, e Esc o interrompe)
- "Explique como parar o controle do computador no Tauri e por que uma sessão interrompida precisa da minha aprovação de novo."

- "Confira as permissões do computador no Tauri sem solicitá-las e explique quais testes físicos ainda faltam."

- "Explique onde o Tauri salva uma exportação do app e como isso difere de um download no navegador de uma sessão."

- “Por que a prévia de importação ainda mostra o conteúdo antigo?” (ela usa a cópia feita quando você escolheu o arquivo; escolha-o novamente para usar a versão editada, sem enviar o conteúdo a um agente)

- Como anoto uma página no Tauri e quando devo recomeçar?
- Por que uma extensão baixada foi recusada e minha versão anterior continua lá?
- “Excluir os dados de alice.github.io encerra minha sessão em bob.github.io?” (Não: os sites hospedados ficam separados.)

- O que acontece com minhas extensões salvas quando abro a prévia do Tauri?

- "Como imprimo uma página no Tauri sem manter cópias temporárias?"

Ao controlar uma página transmitida, o clique direito abre o menu do Hydor. Links e imagens abrem novas abas; links privados continuam privados. Em um campo de texto focado, você pode copiar, recortar, colar, selecionar tudo, desfazer e refazer. A preparação não lê valores dos campos. Copiar e recortar leem apenas a seleção quando você clica e recusam senhas, pagamentos, códigos de uso único e campos mascarados. Colar pede ao cliente até 16.000 caracteres da área de transferência; conteúdo vazio ou acesso recusado não altera nada. Recortar só apaga após o cliente confirmar a gravação na área de transferência; cancelar preserva o texto e desfazer restaura o recorte. O servidor não pode verificar a área de transferência do sistema do cliente. Autorizações de uso único expiram em até 30 segundos e recusam mudanças de campo, seleção, documento, rolagem, vista ou controle. Em um vídeo ou áudio, use **Reproduzir**/**Pausar**, **Silenciar**/**Reativar som**, **Repetir** e **Mostrar controles** na aba Navegador de uma sessão ou no navegador pessoal do Tauri, enquanto você tiver o controle. Se o player, a origem ou o estado da reprodução mudar, abra o menu novamente. Picture-in-picture, ações de arquivos de mídia e as demais ações de IA ainda estão pendentes na prévia do Tauri.

- Como abro um link pelo menu de contexto do navegador transmitido?

Soltar um toque longo após abrir o menu não clica na página por baixo.


- O que acontece se o acesso à área de transferência for recusado ao recortar texto?

Editores de texto rico oferecem as mesmas ações, inclusive com formatação aninhada e dentro de componentes da página. Se o texto ou a estrutura do editor mudar, abra o menu novamente. O texto que você digita fica oculto na visão do agente, inclusive no nome do editor derivado do conteúdo.

- Como edito texto rico no navegador transmitido sem compartilhar o texto colado com o agente?

A mesma regra de privacidade vale para editores do documento inteiro, tanto ao digitar diretamente quanto ao usar o menu.

Campos focados em quadros da mesma origem ou de processos separados oferecem o menu de edição. Movimento, navegação, substituição ou perda de controle do quadro invalidam o menu. Digitação e ações do menu usam marcadores de privacidade por quadro. Quadros aninhados usam os mesmos controles de edição e privacidade. Os testes do aplicativo empacotado continuam pendentes.

- Por que preciso reabrir o menu quando um quadro incorporado muda?

Links incorporados usam o endereço base do documento, inclusive em quadros autocontidos.

Nas visualizações ao vivo, interagir com um painel ativa a própria aba do navegador para que os campos incorporados recebam seus cliques e sua digitação.

Ao mudar para um painel do navegador transmitido, o Hydor espera brevemente que ele apareça antes de enviar seu primeiro clique. Se a página mudar ou o agente retomar o controle, as entradas param. Se a página ainda não estiver pronta, tente novamente.

- Por que preciso repetir o primeiro clique depois de mudar de painel do navegador?

Se você digitar outro endereço depois que uma página carregar, a página carregada fica no histórico mesmo que sua atualização visual ainda esteja pendente. As abas privadas continuam sem guardar histórico.

- A página anterior desaparece do histórico se eu digitar outro endereço rapidamente?

- “Preencha o formulário da biblioteca em um passo agrupado; vou acompanhar.”

- Como pausar ou silenciar um vídeo na aba Navegador da minha sessão?

No navegador pessoal, o menu da página transmitida também oferece **Favoritar esta página** e **Ler esta página depois**, usando suas listas existentes. Ao selecionar texto comum da página, **Perguntar** abre o painel com até 4.000 caracteres selecionados; nada é enviado até você enviar sua pergunta. A tradução começa ao clicar no menu e usa até 5.000 caracteres selecionados. Abas privadas não mostram Perguntar; você ainda pode favoritar, guardar para depois ou traduzir palavras selecionadas explicitamente. A ação fica vinculada à aba capturada e para se a página recarregar, o controle mudar ou a página Navegador for fechada.

- Como citar palavras selecionadas em Perguntar sem enviar uma pergunta ainda?

Os painéis de Navegador e Arquivos abrem sem deslizar enquanto o app está oculto, para estarem prontos quando você voltar. Sua escolha de movimento continua valendo em primeiro plano.

- Por que o painel Perguntar abre sem animação quando volto ao app?
- “O navegador desta versão inicia antes de eu abri-lo?”
- “Ajude-me a tornar o Hydor Tauri o navegador padrão do meu Mac.” (confirme você a caixa de diálogo do sistema)

- “Abra o navegador desta sessão para eu assumir e escolher um arquivo; espere até eu devolver o controle.”

- "Como aprovo uma extensão para perfis de tarefas com nome?"

- “As extensões aprovadas para tarefas também funcionam quando o servidor não tem uma janela no desktop?”

- "Por que o indicador da extensão está oculto nesta aba?"

- Por que minha solicitação do navegador foi bloqueada após uma falha na verificação de permissões ou uma mudança de responsável pela aba?

- Por que a app gerencia o Hydor browser filters e o que já está conectado na versão candidata do Tauri?
