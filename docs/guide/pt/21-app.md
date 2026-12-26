# Aparência, idioma e atualizações

Ao sair normalmente do Tauri, o app salva suas abas normais e as estatísticas pendentes do bloqueador de anúncios e fecha seus navegadores. Se for necessário interromper um navegador à força, as contagens pendentes são salvas primeiro. Fechar a janela mantém o backend em execução.

A prévia do Tauri para macOS tem um ícone na barra de menus com **Open Hydor**, **Quick Ask**, **Open in Browser**, **Settings…**, **Check for Updates…** e **Quit Hydor**. **Stop** fica habilitado enquanto um agente controla o computador. Fechar a janela mantém o backend em execução; sair encerra o backend da aplicação. Nesta prévia, a opção de atualização abre Geral; as atualizações automáticas do Tauri ainda não estão disponíveis. Você pode habilitar a inicialização ao entrar em Geral; ela usa uma entrada própria do Tauri e não é ativada automaticamente nas versões de prévia.

O fork do Tauri recebe alterações por atualizações de código revisadas e suas próprias compilações. As atualizações do Electron original não devem substituí-lo. Alterações no servidor e na interface compartilhados ainda exigem revisão; correções exclusivas do Electron precisam de uma avaliação separada para o Tauri. Esta versão de prévia não tem atualizador automático do fork.

Em **Configurações → Geral**, a prévia do Tauri mostra **As atualizações vêm de compilações revisadas do fork**. As atualizações automáticas do original ficam desativadas tanto na janela quanto no servidor sem interface.

![Tauri](images/app-tauri-updates.webp)

Na inicialização normal do Tauri, o servidor privado carrega as configurações do seu shell de login e os arquivos de ambiente do Hydor. Ele preserva caminhos de agentes, perfis, variáveis de conexão e proxies personalizados. As verificações isoladas ignoram essas configurações. A pasta de dados aprovada, o servidor local e a interface incluída permanecem fixos; uma pasta de dados diferente impede a inicialização.

Como o app se apresenta e se comporta para você, e como ele se mantém atualizado. Este tópico trata de:

- modo escuro ou claro, os temas incluídos e os seus próprios;
- o idioma, quanto do app se move e o tamanho do texto;
- o que a tecla Enter faz enquanto um agente trabalha, a abertura junto com o computador e como manter o computador ativo enquanto os agentes trabalham;
- perguntar a um agente a partir de qualquer app com o Quick ask;
- atualizações e notas de versão;
- a senha para navegadores e celulares, sair da conta, contas para outras pessoas e onde o app guarda seus dados.

![Configurações → Geral: os temas](images/app.webp)

## Escolher o modo escuro, claro ou o do dispositivo

Em **Configurações**, busque uma seção ou opção pelo nome. Abaixo do campo de busca, **Aparência**, **Idioma**, **Movimento** e **Tamanho do texto** mostram os valores atuais neste dispositivo. Escolha um deles para ir direto ao ajuste.

Abra [Configurações → App → Geral](/settings?s=general&find=Appearance). O grupo **Aparência** tem um seletor ao lado do título:

- **Escuro**: sempre um tema escuro.
- **Claro**: sempre um tema claro.
- **Sistema**: acompanha o seu dispositivo, com um tema escuro quando ele está no modo escuro (à noite, por exemplo) e um claro nos demais casos.

O modo fica salvo neste navegador, então seu celular e seu computador podem ser diferentes. A caixa de busca (Ctrl+K, ⌘K no Mac) tem **Alternar entre claro e escuro**, que muda o modo para claro ou escuro na hora.

## Escolher um tema

As prévias **Escuro** e **Claro** mostram o tema escolhido para cada modo. Selecione uma prévia para mudar de modo. Abaixo de cada prévia, uma marca indica o tema selecionado. Cada tema tem seu próprio menu (⋯).

![As imagens dos temas, com o menu de uma delas aberto: Fazer uma cópia para editar e Copiar para compartilhar](images/app-theme-menu.webp)

Quatro temas já vêm com o app:

- **Hydor Escuro**: preto puro atrás das suas sessões, painéis azul-escuros frios e um destaque azul-pervinca. É o tema escuro inicial.
- **Meia-noite**: preto puro atrás das suas sessões, painéis quase pretos e quentes e um destaque dourado.
- **Hydor Claro**: branco quente e suave com um destaque dourado profundo. É o tema claro inicial.
- **Sálvia**: um papel cinza-esverdeado frio com um destaque verde-azulado profundo.

Clique em um tema para usá-lo. Ele passa a ser o tema do seu modo, e o modo muda para ele (a menos que o modo seja **Sistema**: nesse caso ele aparece sempre que o dispositivo estiver nesse modo).

- Cada modo guarda a própria escolha, então você pode ter o Meia-noite à noite e o Sálvia de dia.
- Com **Sistema** ativado, a prévia ativa indica o tema em uso.
- Para trocar de tema pelo nome, pressione Ctrl+K (⌘K no Mac), digite o nome e escolha o tema.

Abra ⋯ ao lado de um tema para ver estas opções.

- **Fazer uma cópia para editar**: abre o editor de temas com uma cópia dele.
- **Copiar para compartilhar**: copia o tema como texto, para importar em outro lugar.
- **Editar** e **Excluir**: só para temas que você criou. Ao excluir, o app pergunta antes, e os dispositivos que o usavam voltam ao tema Hydor.

O tema exibido é escolhido em cada navegador. Os temas que você cria ficam guardados no app e são oferecidos em todos os dispositivos que você usa.

## Criar seu próprio tema

O editor de temas é um painel à direita no computador e uma folha que sobe da parte inferior no celular. Enquanto você edita, o app inteiro mostra as alterações, e assim você vê cada cor onde ela é usada.

![O editor de temas aberto ao lado da página de configurações, com o destaque em verde e o app já usando essa cor](images/app-editor.webp)

1. Clique em [**Novo tema**](/settings?s=general&find=New%20theme) abaixo das imagens. O editor abre com uma cópia do tema atual, chamada “Meu tema” (ou use **Fazer uma cópia para editar** em qualquer tema).
2. Dê um nome a ele e escolha **Escuro** ou **Claro** como base. A base define as cores do código e as cores que os programas imprimem no terminal, e preenche qualquer cor que o tema deixar de fora.
3. Altere qualquer cor: clique na amostra para escolher uma ou digite um código hexadecimal, como `#1e3a2f`.
4. Clique em **Salvar tema**. O app passa a usá-lo imediatamente.

Nada é guardado até você salvar: **Cancelar**, ✕ (**Fechar sem salvar**) ou Esc restauram o tema que você tinha. **Copiar** copia o tema como texto, como **Copiar para compartilhar**.

Você pode ter até 40 temas próprios; nesse limite, **Novo tema** e **Importar** ficam cinza.

### As cores que você pode definir

- **Fundos**: Página (atrás de tudo), Barra lateral, Cartões (a caixa de mensagem, os cartões de configurações, os painéis), Menus e diálogos, Campos (entradas e preenchimentos discretos), Passar o ponteiro (linhas sob o ponteiro, chips), Selecionado (a linha aberta, botões secundários).
- **Texto**: Texto, Texto secundário, Texto discreto (dicas, horários, rótulos).
- **Bordas**: Bordas, Bordas fortes (campos de entrada e botões com contorno).
- **Destaque**: Destaque (botões principais, links, foco, seleção), Texto sobre o destaque.
- **Status**: Trabalhando; Precisa de você, avisos; Concluído, linhas adicionadas; Falhou, linhas removidas; Informação.
- **Agentes**: Claude, Codex.
- **Código e terminal**: Blocos de código, Fundo do terminal, Texto do terminal.

Uma cor de texto que fica difícil de ler sobre os fundos em que aparece mostra um aviso, “difícil de ler”, com o contraste dela (por exemplo, 2,8:1). 4,5:1 é uma boa leitura, ou 3:1 para texto discreto.

## Compartilhar um tema ou importar um

Para dar um tema a alguém, ou a outro Hydor seu:

1. No menu do tema (⋯), escolha **Copiar para compartilhar** (ou **Copiar** no editor). O tema é copiado como um pequeno trecho de texto.
2. Envie esse texto.

Para adicionar um tema que você recebeu:

1. Clique em [**Importar**](/settings?s=general&find=Import) abaixo das imagens dos temas.
2. Cole o texto em **Importar um tema** e clique em **Adicionar tema**.

O tema é adicionado aos seus e usado na hora. Se o texto não for um tema, o app diz “Isso não é um tema” e pede o que **Copiar para compartilhar** lhe deu.

## Mudar o idioma

[Configurações → App → Geral → Preferências → Idioma](/settings?s=general&find=Language) é um menu com os idiomas em que o app pode ser exibido.

![O menu Idioma aberto, com os oito idiomas em que o app é exibido](images/app-language.webp)

- **English** (inglês)
- **Deutsch** (alemão)
- **Español** (espanhol)
- **Français** (francês)
- **Português (Brasil)**
- **Ελληνικά** (grego)
- **日本語** (japonês)
- **中文（简体）** (chinês simplificado)

Ao escolher um, a página é recarregada nesse idioma. A escolha fica salva neste navegador; no início, o app segue o idioma do seu navegador, quando o tem, e o inglês nos demais casos.

### O que muda

Só as palavras do próprio app mudam, e as datas e horas são escritas como esse idioma as escreve. O que pessoas e agentes escreveram continua como estava: conversas, notas da memória, os nomes e descrições que você deu às coisas, arquivos, código e terminais.

### O que os agentes fazem

Os agentes escrevem para você no idioma que você escolher: eles são instruídos a isso, a menos que você escreva em outro idioma ou peça um, e código, comandos e nomes de arquivos permanecem como estão.

- Isso chega a cada agente quando ele começa ou retoma.
- As notificações também vêm no idioma, inclusive no celular.
- O app informa o idioma aos agentes a cada vez que é aberto; por isso, se seus dispositivos estiverem em idiomas diferentes, agentes e notificações seguem o do que foi aberto por último.

## Escolher quanto se move

[Configurações → App → Geral → Preferências → Movimento](/settings?s=general&find=Motion) define quanto do app se move neste dispositivo.

![As linhas Idioma, Movimento e Tamanho do texto do grupo Preferências](images/app-motion.webp)

Alguns exemplos do que se move:

- Quando você ordena uma tabela em uma resposta, as linhas deslizam para a nova ordem nos modos **Total** e **Suave**.
- Em um computador com movimento **Total**, um pin viaja até a confirmação com o nome do painel que você escolheu.
- Abrir ou fechar o resultado de uma ferramenta ou um projeto na lista de sessões desdobra ou dobra o conteúdo abaixo do título.

| Escolha | O que se move |
| --- | --- |
| **Total** (inicial) | Tudo, como listado abaixo |
| **Suave** | Tudo isso, exceto as cinco coisas que se movem quando você abre algo (abaixo): nada desliza nem aparece gradualmente quando você abre uma página ou uma janela |
| **Desativada** | Nada disso. Só o trabalho em andamento continua se movendo: o fluxo de água que corre pelo Ω enquanto algo carrega e os pontos das sessões em andamento |

### O que se move no modo Total

- **Pequenos toques**: um botão afunda um pouco enquanto você o pressiona e volta, uma cópia vira um visto que se desenha sozinho, e um seletor dá um pequeno salto.
- **Onde você está**: a barra da barra de ícones desliza até a página que você abriu, e o ponto de uma sessão muda conforme o status dela (um anel se espalha quando o trabalho termina, dois pulsos quando ela precisa de você).
- **Listas e números**: as listas deslizam para os novos lugares e se fecham onde algo saiu, os números contam até os novos valores e o contador da Caixa de entrada dá um pulo.
- **Espera e conclusão**: a água do logotipo sobe uma vez quando uma sessão termina, as imagens brilham até chegarem, e uma etapa que termina desenha o próprio visto.

### As cinco que se movem quando você abre algo

O modo **Suave** deixa estas de fora:

- A barra lateral desliza quando você a oculta ou exibe.
- A coluna ao lado de uma página (a coluna direita do Navegador, o painel **Perguntar a um agente** da página Arquivos) desliza para dentro e para fora.
- As páginas se misturam gradualmente quando você vai de uma para outra (menos de ou para o Navegador).
- Os visuais claro e escuro se misturam quando você troca de tema.
- As janelas entram ao abrir, sobre uma página que escurece atrás delas.

Um diálogo ou uma janela (os detalhes de um projeto, a janela de um arquivo, uma página aberta sobre o app, o editor de agentes) sobe um pouco enquanto cresce até o tamanho final. No celular, onde essas janelas ficam na parte inferior da tela, ela sobe da borda de baixo como uma folha.

Um painel lateral (os detalhes de uma sessão em uma tela estreita, o painel de uma tarefa em segundo plano) desliza para dentro vindo da direita. A caixa de busca (Ctrl+K) e o visualizador de imagens e vídeos aparecem rapidamente. Eles se fecham na hora.

### Regras que sempre valem

- Cada uma dessas interações dura menos de meio segundo, nunca atrasa o que você abre e nunca se repete, exceto o trabalho em andamento.
- A configuração **Reduzir movimento** do seu dispositivo sempre vence: com ela ativada, o app age como se **Desativada** estivesse escolhida, seja qual for a escolha aqui.
- A escolha fica salva neste navegador.
- No celular, os deslizes da barra lateral e das colunas e as transições graduais entre páginas não acontecem, mas as janelas ainda sobem da parte inferior.

## Aumentar o texto

Se o texto está pequeno para ler, por exemplo no celular, [Configurações → App → Geral → Preferências → Tamanho do texto](/settings?s=general&find=Text%20size) o aumenta neste dispositivo:

| Escolha | Tamanho |
| --- | --- |
| **Padrão** | Como o app vem |
| **Grande** | Cerca de 15% maior |
| **Maior** | Cerca de 30% maior |

Isso aumenta o que você lê e escreve: as mensagens de uma conversa (as respostas do agente e as suas), as páginas da Ajuda e a caixa em que você digita. Os menus, a barra lateral, os editores e os cartões que um agente mostra mantêm o tamanho. A escolha fica salva neste navegador, então seu celular e seu computador podem ser diferentes.

## Decidir o que o Enter faz enquanto um agente trabalha

No grupo **Sessões**, [**Enviar enquanto um agente trabalha**](/settings?s=general&find=Sending%20while%20an%20agent%20works) decide o que acontece quando você envia uma mensagem enquanto o agente está no meio de um turno.

![O grupo Sessões de Configurações → Geral: Enviar enquanto um agente trabalha, Retomar após limites de uso e Regras de título](images/app-sessions.webp)

| Escolha | Enter | Ctrl+Enter (⌘Enter no Mac) |
| --- | --- | --- |
| **Entrar no turno** (inicial) | Adiciona sua mensagem ao turno em andamento, e o agente a leva em conta na hora | Espera o turno terminar |
| **Esperar** | Coloca sua mensagem na fila, e ela é enviada quando o turno termina | Adiciona ao turno em andamento |

A escolha fica salva neste navegador. Mais sobre a fila em [Sessões](/guide/sessions).

## Ativar ou desativar as sugestões do terminal

No grupo **Terminais**, [**Sugestões do terminal**](/settings?s=general&find=Terminal%20suggestions) (ativadas no início) mostra um texto cinza depois do cursor nos terminais do app com o resto mais provável do comando; → o aceita. Desativar só oculta o texto cinza: Ctrl+Espaço ainda lista sugestões. Fica salvo neste navegador. Veja [Sugestões em cinza](/guide/files-git#grey-suggestions).

## Retomar sessões após um limite de uso

[**Retomar após limites de uso**](/settings?s=general&find=Resume%20after%20usage%20limits) (desativado no início): quando um turno para porque o uso de um plano acabou, a sessão continua sozinha um minuto depois que o limite é renovado. Isso fica guardado no app, então funciona sem nenhum navegador aberto. Mais em [Uso, limites e custos](/guide/usage).

## Dar nome às novas sessões do seu jeito

[**Regras de título**](/settings?s=general&find=Title%20rules) são regras escritas em palavras sobre como as novas sessões são nomeadas: “Comece com a data de hoje, como 2026-12-08.”, “Escreva os títulos em grego.”, “Coloque o número do ticket primeiro.”

- Elas vão para o modelo auxiliar junto com o prompt dele e a data de hoje, a cada vez que ele dá nome a uma sessão.
- Um projeto pode acrescentar regras próprias na aba **Configurações**, e o modelo recebe as duas.
- A resposta continua sendo um título curto em uma linha.
- As regras ficam guardadas no app, então funcionam sem nenhum navegador aberto, e cabem até 600 caracteres.

Uma sessão cuja primeira mensagem é vaga demais para dar nome a ela (um link e mais nada, “oi”, “continue”, um erro colado sem palavras suas, menos de quatro palavras) é nomeada de novo uma vez, depois da primeira resposta do agente: mais uma pergunta curta ao modelo auxiliar, com as mesmas regras. Um título definido por você ou pelo agente nunca é substituído. Sessões confidenciais nunca são nomeadas uma segunda vez. Veja [O título de uma nova sessão](/guide/sessions#start-a-session).

## Excluir sessões inativas

O app guarda todas as sessões, seja qual for o comportamento do programa do próprio agente (veja [Toda sessão é guardada](/guide/usage#every-session-is-kept)), até que ninguém as use por muito tempo. [**Excluir sessões inativas**](/settings?s=general&find=Delete%20inactive%20sessions) (ativado no início) exclui sessões inativas há **1 ano**, no máximo algumas centenas por dia.

- Escolha por quanto tempo uma sessão pode ficar inativa no menu ao lado do seletor, na linha dele: **Após 3 meses**, **Após 6 meses**, **Após 1 ano**, **Após 2 anos** ou **Após 5 anos**.
- Desative o seletor para manter todas as sessões para sempre.
- Uma sessão conta como inativa a partir da última vez que algo aconteceu nela.
- Algumas sessões sempre ficam: as fixadas e as que estão trabalhando, esperando por você, com mensagens na fila, adiadas, previstas para retomar após um limite, executadas no VS Code ou em um terminal, ou com um pull request aberto.
- Uma sessão excluída sai da lista e a conversa dela desaparece, mas os números dela continuam em [Atividade](/stats).

Isso fica guardado no app, então funciona sem nenhum navegador aberto.

## Limitar cada sessão

[**Limitar cada sessão**](/settings?s=general&find=Limit%20each%20session) define o máximo que uma sessão pode usar: o programa do agente e tudo o que ele executa (comandos, os servidores que ele inicia). Escolha a memória (de **2 GB de memória** até **16 GB de memória**, ou **Sem limite de memória**) e os processadores (de **1 processador** até **8 processadores**, ou **Sem limite de processadores**).

- Os limites valem a partir da próxima vez que o agente de uma sessão for iniciado; as sessões que já estão em execução mantêm os limites com que começaram.
- Ao passar da memória, o programa que pediu mais é interrompido, não o app nem outra sessão: o agente vê o comando terminar e pode continuar. A Info da sessão e Sistema → Monitor avisam: "one stopped at its memory limit".
- Ao chegar ao limite de processadores, os programas da sessão ficam mais lentos, e o resto do computador continua livre.
- Os limites funcionam no Linux, por meio do systemd do seu usuário: cada sessão é executada em um escopo próprio.
- Em outros sistemas, ou sem um systemd de usuário em execução, os menus ficam desativados e o (i) da linha explica o motivo. O que cada sessão usa continua aparecendo no [Monitor](/system/monitor).

## Iniciar o app quando o computador ligar

No grupo **Inicialização e atualizações**, [**Iniciar quando este computador ligar**](/settings?s=general&find=Start%20when%20this%20computer%20starts) faz o app voltar depois que o computador reinicia e depois de uma falha. Ele vem ativado: o instalador configura o app como um serviço, e uma cópia iniciada manualmente a partir de um clone do git configura um na primeira vez que é executada.

O que a chave pode fazer depende de como o app é executado, e a linha abaixo dela (e o seu (i)) informa qual é o caso:

| Como o app é executado | O que a chave faz |
| --- | --- |
| **Como um serviço do seu usuário** (a instalação habitual) | Ativa ou desativa. Ele inicia na hora da inicialização do sistema, mesmo antes de alguém entrar; se a linha disser que ele só inicia depois que você entrar, execute `sudo loginctl enable-linger $USER` uma vez no computador para mudar isso |
| **Como um serviço do sistema** | Alterar exige direitos de administrador no computador |
| **No Docker** | A política de reinício dele o traz de volta (`restart: unless-stopped`), e a chave não pode alterá-la |
| **Em um app de desktop** | Ele abre em segundo plano quando você entra, com o ícone na barra de menus (no Windows, na área de notificação da barra de tarefas; no Linux, na bandeja do sistema) e com a janela fechada. Fica ativado desde a primeira vez que você o abre (o app do Mac, a partir da pasta Aplicativos) |
| **Iniciado de outra forma** | Ativar configura o app como um serviço do seu usuário. Onde isso não é possível (sem systemd para o seu usuário), a linha informa |

No Mac, quando você fecha a janela, o Hydor continua em execução e o ícone permanece no Dock e na barra de menus. Clique no ícone do Dock para reabrir a janela. Para encerrar o Hydor, clique com o botão direito nesse ícone e escolha **Encerrar**. Se o Hydor iniciar em segundo plano quando você entrar no Mac, a janela ficará oculta.

Enquanto o app carrega, em um navegador ou enquanto um app de desktop inicia, o logotipo aparece com um fluxo de água brilhante correndo pelo Ω. Assim que o app fica pronto, ele aparece atrás do logotipo, que se dissolve enquanto o Ω se acende por inteiro e a tela ao redor clareia. Você pode clicar e digitar imediatamente. Se o seu dispositivo pedir movimento reduzido, o logotipo simplesmente some.

## Manter o computador ativo

Nos apps de desktop (Mac, Windows e Linux), [**Manter o computador ativo**](/settings?s=general&find=Keep%20the%20computer%20awake), abaixo de **Iniciar quando este computador ligar**, impede que o computador entre em repouso sozinho enquanto há trabalho a fazer: uma execução longa não é interrompida no meio, e uma tarefa marcada para as 7:00 é executada às 7:00, e não quando você abrir a tampa novamente. Ele tem três opções:

- **Enquanto agentes trabalham e antes de tarefas agendadas** (o padrão): enquanto qualquer agente trabalha neste computador, e desde alguns minutos antes de uma tarefa agendada vencer até o início da execução dela.
  - Execuções agendadas, execuções de apps, subagentes e experimentos em andamento contam como agentes trabalhando.
  - A tarefa pode ser uma das suas tarefas agendadas, um dos agendamentos dos seus agentes ou o agendamento de um app.
- **Enquanto agentes trabalham**: somente enquanto agentes trabalham. Uma tarefa agendada é executada quando o computador está ativo.
- **Nunca**: o computador entra em repouso conforme as configurações dele.

### O que conta como trabalho

- Uma sessão esperando sua resposta não conta como trabalhando.
- Observadores que verificam a cada poucos minutos (veja [Observar uma mudança](/guide/tasks#watch-for-a-change)) não mantêm o computador ativo por conta própria: só a execução que uma mudança inicia o faz, enquanto trabalha.
- Só conta o que é executado neste computador, não o que é executado nas suas outras máquinas.
- A linha abaixo da opção informa quando o computador está sendo mantido ativo agora, e por quê ("Awake now: agents are working"). Alguns segundos depois que o trabalho termina, ele pode voltar a entrar em repouso.

### O que ele não consegue fazer

Só o computador é mantido em funcionamento: a tela ainda pode desligar normalmente. Fechar a tampa de um notebook ainda o põe em repouso, e escolher Repouso você mesmo também: quem decide isso é o sistema operacional, não o app.

Um computador que já está em repouso não acorda por causa de uma tarefa; a execução começa assim que ele estiver ativo de novo. Para trabalho que precisa ser executado a qualquer hora, use um computador que fique ligado, como um desktop ou um servidor, e acesse-o do seu notebook ou celular (veja [Usar outras máquinas em um só app](/guide/devices#use-other-machines-from-one-app) e [Acessar o app de outro dispositivo](/guide/devices#reach-the-app-from-another-device)).

A opção aparece apenas nos apps de desktop. O app instalado como serviço (ou no Docker) não interfere no repouso do computador.

## Pergunte de qualquer lugar com a Pergunta rápida

A versão candidata do Tauri para macOS usa esta página do Quick ask em uma janela flutuante separada com permissões nativas restritas e restaura seu atalho salvo em um novo perfil do WebKit. Somente essa janela pode ler sua cópia da área de transferência, os arquivos selecionados ou as opções de captura. Os anexos de telas e janelas agora usam um provedor nativo. O Quick ask se oculta antes da captura; ao fechá-lo, os resultados pendentes são descartados. As verificações automáticas usam imagens geradas e respostas simuladas. As permissões, pixels reais, versões anteriores do macOS e várias telas ainda precisam ser verificados no dispositivo. Se uma sessão não iniciar, o Quick ask reaparece e envia um aviso de falha sem solicitar permissão para notificações. Se a entrega não estiver disponível, o Hydor mostra o aviso dentro do aplicativo. Um atalho ocupado gera um aviso na inicialização uma vez para esse atalho e motivo. Escolha outro em **Configurações → Geral → Quick ask**. Os conflitos reais e a entrega pelo sistema ainda precisam ser verificados no dispositivo. O Quick ask pode renovar sua própria sessão local quando ela expira, sem senha nem ajuda da janela principal.

A versão candidata do Tauri explica por que precisa do microfone e da câmera. Novas solicitações das janelas do aplicativo e de pergunta rápida usam a confirmação de permissão do WebKit; as demais janelas e as verificações isoladas as recusam. As restrições existentes da câmera continuam valendo. A gravação real e as confirmações de permissão do macOS ainda precisam ser verificadas no aparelho.

Nos apps de desktop (Mac, Windows e Linux), um atalho que funciona em qualquer app abre uma janela pequena sobre o que estiver na frente, para você perguntar a um agente sem abrir o Hydor. Funciona com a janela principal fechada, desde que o app esteja em execução na barra de menus (no Windows, a área de notificação; no Linux, a bandeja do sistema).

- O atalho é **⇧⌘Space** no Mac e **Ctrl+Shift+Space** nos outros sistemas.
- [Configurações → App → Geral → Pergunta rápida](/settings?s=general&find=Quick%20ask%20shortcut) permite alterá-lo.
- O menu do ícone do Hydor também tem **Quick Ask**.

Quando o ditado estiver disponível, pressione o microfone, fale, pressione-o novamente e revise o texto antes de enviar. Ocultar ou fechar a janela descarta o ditado inacabado, inclusive os resultados que chegam depois. O ditado nunca envia uma solicitação por conta própria.

A janela tem uma caixa de mensagem, o agente e o projeto a usar (os que você usou por último; mude-os na janela) e chips para o que pode acompanhar a pergunta. Nada acompanha a menos que você ative o chip correspondente:

- **Área de transferência**: o texto ou a imagem que você copiou, exibido apenas quando a área de transferência tem algo. Um texto longo vai como arquivo.
- **Captura de tela**: uma lista de imagens pequenas das suas telas e janelas para escolher. A janela do Hydor sai da frente para a captura. No Mac, o macOS pede uma vez para permitir que o Hydor grave a tela.
- **Arquivo selecionado**: os arquivos selecionados no Finder ou no Explorador de Arquivos (no Mac, o macOS pede uma vez para permitir que o Hydor controle o Finder).
  - Os gerenciadores de arquivos do Linux não informam o que está selecionado, então lá são usados os arquivos que você copiou com Ctrl+C.
  - Sem nada selecionado, o chip abre uma caixa de diálogo para escolher um arquivo.

O que cada tecla faz:

- **Enter** inicia uma sessão em segundo plano e a janela fecha.
  - Uma notificação avisa quando terminar, mesmo que a execução tenha sido curta, e clicar nela abre a sessão.
  - Se a sessão não conseguir iniciar (por exemplo, o agente não está conectado), a janela volta com o que você escreveu e informa o motivo.
- **Alt+Enter** (⌥Enter no Mac), ou **Perguntar**, dá uma resposta rápida na janela a partir do [modelo auxiliar](/settings?s=models&find=Helper%20model): uma chamada de um modelo pequeno, sem sessão, sem ferramentas e sem arquivos próprios, então ele não pode ler seus arquivos nem executar nada.
  - O texto da área de transferência, arquivos de texto e imagens podem acompanhar (uma imagem só se o modelo auxiliar enxergar imagens).
  - **Abrir como sessão** então inicia uma sessão com a sua pergunta e a resposta até aqui, e a abre.
- **Shift+Enter** insere uma nova linha.
- **Esc** fecha a janela, e o mesmo fazem pressionar o atalho de novo ou clicar em outro app.

### Escolher o atalho

No grupo **Pergunta rápida** de [Configurações → App → Geral](/settings?s=general&find=Quick%20ask%20shortcut):

- **Alterar atalho** espera as teclas que você pressionar (Esc cancela).
- **Desativar** remove o atalho.
- **Use ⇧⌘Space** (ou **Ctrl+Shift+Space**) volta ao primeiro.
- **Experimentar agora** abre a janela.

Um atalho precisa de uma tecla além do Shift, como Ctrl ou Alt, para nunca tomar uma tecla simples dos seus outros apps. Cada computador guarda o seu próprio atalho.

Se outro app já usa o atalho, a linha diz "… is used by another app" e oferece um que esteja livre ("Use Ctrl+Alt+Space"). Quando o app não consegue ficar com o atalho ao iniciar, uma notificação avisa uma vez.

- No Linux com X11, o atalho funciona em todos os apps.
- No Wayland, a área de trabalho pode recusar atalhos de todo o sistema (ou só deixá-los funcionar enquanto uma janela do Hydor tem o teclado). A linha então informa isso, e a Pergunta rápida continua a um clique no menu do ícone do Hydor na bandeja do sistema.

## Manter o app atualizado

Uma cópia instalada pelo git (a do instalador ou a do Docker) procura uma versão mais nova alguns minutos depois de iniciar e, em seguida, uma vez por dia. Os apps para computador procuram um minuto depois de abrir e, em seguida, a cada 4 horas. A linha da versão, a última linha de **Inicialização e atualizações** em [Configurações → App → Geral](/settings?s=general&find=Check%20now), tem o nome da versão que você executa (**Hydor…**) e mostra como as coisas estão.

![O grupo Inicialização e atualizações: iniciar com o computador e a linha da versão, com Verificar agora e Notas da versão](images/app-updates.webp)

```mermaid
flowchart TD
  A[O app procura uma versão mais nova] --> B{Há uma disponível?}
  B -- Não --> C[Atualizado e verificado há algum tempo]
  B -- Sim --> D[Um ponto em Configurações e Atualizar agora na linha da versão]
  D --> E[Baixando a nova versão]
  E --> F[Instalando pacotes só se a nova versão os alterou]
  F --> G[Compilando]
  G --> H[Reiniciando enquanto os agentes em execução continuam]
  H --> I[Esta aba recarrega sozinha na nova versão]
```

A linha mostra:

- “Atualizado · verificado há …”, com **Verificar agora** para procurar de novo imediatamente.
- Quando há uma versão mais nova: “… atualizações disponíveis”, o título da última alteração e **Atualizar agora**.
  - Ele baixa a nova versão, compila e reinicia o app; os agentes em execução continuam durante a reinicialização, e esta aba recarrega sozinha na nova versão.
  - Se o app não conseguir se reiniciar sozinho, ele baixa e compila a nova versão, e você reinicia o app para usá-la.
- Enquanto uma cópia instalada pelo git atualiza: a etapa em que está, com uma porcentagem, uma barra que se enche de água e uma pequena linha embaixo (veja abaixo).
- Durante uma semana depois, como foi a última atualização: quando atualizou (e de qual versão para qual) ou por que falhou.

Quando há uma versão mais nova, aparece um ponto em **Configurações** na barra de ícones. Uma cópia que não foi instalada pelo git não consegue verificar: **Verificar agora** avisa isso. O (i) da linha diz onde as sessões são executadas e de onde vem o histórico delas.

### Quanto falta para a atualização terminar

Enquanto uma cópia instalada pelo git atualiza, a linha mostra a etapa em que está (“Baixando a nova versão”, “Instalando pacotes”, “Compilando”) com uma porcentagem, e uma linha como “Etapa 2 de 3 · cerca de 2 min restantes” (ou “menos de um minuto restante”). Depois aparece “Reiniciando, esta página se reconecta sozinha…”, que mantém suas palavras. Uma atualização iniciada com **Atualizar agora** também aparece em uma nota no canto de todas as outras páginas.

- Instalar pacotes só é uma etapa quando a nova versão os alterou.
- A porcentagem é o quanto cada etapa avançou de verdade: a porcentagem de download do próprio Git, os pacotes já baixados em relação a quantos a última instalação tinha, e os arquivos compilados em relação à contagem da última compilação.
- Uma etapa que não imprime nada é medida pelo relógio, em uma curva que continua andando e nunca diz que terminou antes da hora.
- As etapas são ponderadas pelo tempo que levaram da última vez neste computador (na primeira vez, por estimativas razoáveis), e a porcentagem nunca volta atrás.
- Quando uma etapa dessas já durou uma vez e meia o esperado, a linha diz “demorando mais que o normal” no lugar do tempo restante.

### Atualizar automaticamente

[**Atualizar automaticamente**](/settings?s=general&find=Update%20automatically) (ativado no início, a linha acima da versão) instala uma versão mais nova por conta própria:

- **Uma cópia instalada pelo git**: após 5 horas sem nenhuma mensagem sua, no máximo uma vez por dia.
- **Os apps para computador**: assim que uma versão sai, com um minuto de aviso (o .deb do Linux pede sua senha antes).

Os agentes em execução continuam. Isso exige um app que consiga se reiniciar sozinho (o serviço do instalador, o Docker ou um app para computador que consiga se substituir, como o app do Mac na pasta Aplicativos); caso contrário, a chave fica desativada e diz por quê.

### Quando uma página está desatualizada

Outras páginas abertas nos seus dispositivos percebem quando o app tem uma versão mais nova do que a que elas executam e oferecem **Recarregar** (“O Hydor foi atualizado”). Uma página que falha ao ser desenhada mostra “Esta página parou de funcionar”, o que deu errado e **Recarregar**, em vez de uma janela vazia; a barra lateral continua, e ir para outra página tenta de novo.

### Atualizar uma cópia mais antiga manualmente

O histórico do Hydor no GitHub foi reescrito na versão 0.78.0, e uma cópia instalada pelo git ou pelo Docker antes disso não consegue se atualizar além dela. **Atualizar agora** para com “Not possible to fast-forward, aborting.”, e o mesmo acontece ao atualizar essa máquina pelo app de outra máquina (veja [Usar outras máquinas a partir de um só app](/guide/devices#use-other-machines-from-one-app)), cuja página então diz o que fazer. Atualize-a uma vez na própria máquina, da maneira como foi instalada; a partir daí ela volta a se atualizar sozinha.

- **Com o instalador**: execute-o de novo lá. Ele move a cópia para o novo histórico (os arquivos que você alterou nela permanecem), compila e reinicia o serviço, e os agentes em execução continuam: `curl -fsSL https://raw.githubusercontent.com/algoprog/hydor/main/install.sh | bash`.
  - Se você instalou em uma pasta de sua escolha, informe essa pasta: `curl -fsSL https://raw.githubusercontent.com/algoprog/hydor/main/install.sh | HYDOR_DIR=/that/folder bash`.
- **No Docker**: baixe a nova imagem e inicie o contêiner de novo a partir dela, na pasta com o seu `compose.yaml`: `docker compose pull && docker compose up -d` (ou `docker pull algoprog/hydor` e execute-a como antes).
  - O que o app guarda fica no volume dele, então nada se perde.
  - Se você mesmo constrói a imagem, primeiro atualize seu clone como no próximo item e depois use `docker compose up -d --build`.
- **De um clone git seu**: na pasta dele, `git fetch && git reset --keep @{u} && npm ci && npm run build`, e depois inicie o app de novo.
  - `git reset --keep` mantém os arquivos que você alterou e para antes de sobrescrever algum.
  - Se você fez commits seus, mova-os para o novo histórico com `git rebase --onto`.

Cópias mais novas lidam sozinhas com um histórico reescrito: quando a cópia não tem commits próprios, **Atualizar agora** a move para o novo histórico, mantendo os arquivos que você alterou; quando tem, ele avisa e deixa tudo como está.

### Atualizações nos apps para computador

Os apps para computador (Mac, **Windows** e Linux) seguem as versões lançadas.

```mermaid
flowchart TD
  A[Uma nova versão é lançada] --> B{Atualizar automaticamente está ativado?}
  B -- Sim --> C[Ele baixa e confere se é a compilação que o lançamento indica]
  C --> D[Uma notificação e uma nota no canto fazem a contagem regressiva de um minuto]
  D --> E{Você pressiona Depois?}
  E -- Sim --> F[Ambas voltam depois de 4 horas]
  F --> D
  E -- Não --> G[O app reinicia na nova versão e a janela volta]
  B -- Não --> H[A linha da versão diz que a versão está disponível]
  H --> I[Você pressiona Atualizar agora]
  I --> J[Ele baixa e confere]
  J --> G
```

Com [**Atualizar automaticamente**](/settings?s=general&find=Update%20automatically) ativado, o app baixa uma nova versão assim que ela sai e confere se é a compilação que o lançamento indica, sem esperar que você se ausente. Depois ele avisa você em dois lugares:

- Uma notificação: “Hydor … está pronto”, reiniciando em um minuto para instalá-lo. Clicar nela abre o app; o botão **Reiniciar agora** dela instala a nova versão na hora.
- Uma nota no canto de todas as páginas abertas do app, que faz a contagem regressiva dos segundos (“Reiniciando em 42 s para instalar”), com **Reiniciar agora** e **Depois**.

Quando o minuto acaba, o app reinicia na nova versão: os agentes em execução continuam, e a janela volta sozinha.

Durante a instalação, a janela mostra apenas o logotipo do Hydor, um fio de água correndo pelo seu Ω, e “Atualizando para o Hydor …”, até fechar e abrir de novo na nova versão, no mesmo logotipo (o .deb do Linux pede sua senha nesse meio-tempo). Se a nova versão não puder ser colocada no lugar, o logotipo dá lugar ao app como estava, com uma nota que diz o motivo.

**Depois** adia por 4 horas, quando a notificação e a nota voltam. Até lá, **Reiniciar para atualizar para …** a instala quando você quiser. Você a encontra no menu do ícone do app (na barra de menus, na área de notificação ou na bandeja do sistema, e no menu do próprio app), e **Reiniciar agora** na linha da versão faz o mesmo: a linha diz “A versão … está pronta para instalar” e quando perguntará de novo.

### Apps para computador com Atualizar automaticamente desativado

Nada é baixado sozinho: a linha da versão diz “A versão … está disponível”, e **Atualizar agora** a baixa, confere e a abre no lugar da que você executa.

- Enquanto baixa, a linha da versão mostra o quanto já avançou (“Baixando o Hydor … 40%”, uma barra que se enche de água e “38 de 94 MB”), depois “Conferindo a nova versão…”.
- Em outras páginas, uma nota no canto mostra o mesmo, já que o app reinicia na nova versão assim que ela está instalada.
- Um download que o app iniciou sozinho mostra o progresso apenas na linha da versão.

### Downloads do computador que são interrompidos

Um download interrompido continua de onde parou: quando o computador entra em repouso, ou a conexão cai ou fica em silêncio por um minuto, ele retoma assim que possível. Se mesmo assim não avançar depois de alguns minutos, ele guarda o que já tem, a linha embaixo da linha da versão diz até onde chegou, e ele tenta de novo uma hora depois, continuando dali; **Atualizar agora** faz o mesmo.

### Atualizações do computador em cada sistema

- **Windows**: o instalador da nova versão roda sem janela, instala sobre o app e o abre de novo.
- **.deb do Linux**: pede sua senha para instalar. Uma versão baixada sozinha espera, e **Reiniciar para atualizar** (ou **Reiniciar agora**) pede a senha e abre a nova versão.
- **App do Mac e AppImage**: se a nova versão não iniciar, a versão anterior volta sozinha e a linha embaixo da linha da versão diz por quê; essa versão só é instalada quando você pressiona **Atualizar agora**.
  - O app do Mac só consegue se atualizar a partir da pasta Aplicativos (ou de outra pasta em que você possa gravar): aberto a partir da imagem de disco, ele diz para movê-lo para lá.
  - Um AppImage também precisa de uma pasta em que você possa gravar, como a sua pasta pessoal.

Um app para computador nunca precisa que você esteja conectado para atualizar: mesmo um que ficou em uma página de entrada se atualiza sozinho (o servidor baixa e instala no próprio cronômetro, ou **Reiniciar para atualizar** no menu do ícone do app), e depois da atualização ele abre com a conta já conectada, com todos os seus dados.

## Ler as notas da versão

Cada versão tem notas da versão: o que mudou para quem a usa.

![As notas da versão: cada versão com sua data, da mais nova para a mais antiga, e a que você executa marcada como Esta versão](images/app-releases.webp)

- Na linha da versão, no fim de **Inicialização e atualizações** em [Configurações → App → Geral](/settings?s=general), clique em **Notas da versão**.
- Ou digite “notas da versão” ou “novidades” na caixa de busca.

As notas listam todas as versões, da mais nova para a mais antiga, cada uma com sua data; a que você executa é marcada como “Esta versão”, e as Configurações abrem as notas ali.

Uma vez depois que o app atualiza, uma nota no canto diz “Atualizado para o Hydor …” com **Novidades**, que abre as notas nessa versão. Cada navegador a mostra uma vez, e a primeira visita de um navegador não a mostra.

## Fazer o tour

Em toda instalação nova, abre a tela **Boas-vindas ao Hydor**, logo depois de você definir uma senha na web. Ela mostra um Ω de vidro cheio de água em movimento. Toque no Ω para pausar ou retomar a animação. A água começa parada se **Reduzir movimento** estiver ativado no dispositivo ou se a opção **Movimento** estiver em **Desativada** no Hydor. Você também pode iniciar o tour pela Ajuda. Os dados de contas, modelos e agentes carregam em segundo plano; se falharem, **Tentar novamente** os carrega no mesmo lugar e mantém suas escolhas de agentes.

![Boas-vindas ao Hydor, com um Ω de vidro cheio de água](images/app-tour.webp)

Em telas pequenas, o tour usa espaçamentos menores para manter as opções e a navegação visíveis.

**Começar** abre **Escolha seus agentes**, com **Claude**, **ChatGPT**, **Google AI (Gemini)** e **Grok** em uma só lista. **Mais opções** mostra **Pague conforme o uso**, **Grátis, neste computador** e **Outros agentes**. As opções extras já selecionadas continuam visíveis.

### Configurar o que você escolheu

O tour configura cada opção que você escolher em páginas que ocupam a tela inteira:

- entrar na conta;
- adicionar a sua chave do OpenRouter e escolher os modelos para o seu agente, depois os modelos que criam imagens, músicas, vozes e vídeos;
- instalar com um clique um dos modelos sugeridos para este computador.

Os pontos na parte de baixo mostram onde você está e se ajustam às suas etapas.

### Trazer o que você já tem

**Vindo do ChatGPT ou do Claude?** oferece a opção de importar uma exportação do ChatGPT ou do Claude. **Traga o que eles sabem** abre [Trazer](/guide/memory#bring-in-from-other-assistants) sobre o tour para você revisar as notas e escolher o que guardar.

Para solicitar o arquivo .zip por e-mail, acesse Configurações → Controles de dados → Exportar dados no ChatGPT ou Configurações → Privacidade → Exportar dados no Claude.

Se o Hydor encontrar outro agente neste computador, como Claude Code ou Codex, a página se chama **Vindo de outro agente?**. Ela lista os agentes encontrados e também oferece a opção de importar a memória e as habilidades deles. Escolha **Próxima** para continuar sem importar.

### Trazer seus favoritos e seu histórico

No app para computador, quando o Hydor encontra outros navegadores neste computador, a página seguinte é **Trazer seus favoritos e seu histórico?**. Ela diz: "O Hydor tem um navegador próprio. Traga o que os navegadores deste computador sabem, para que seus sites fiquem a um clique e a barra de endereço os sugira. Tudo fica neste computador." Se nenhum outro navegador for encontrado, ou fora do app para computador, essa página não aparece.

- Ela tem dois botões de alternância, **Favoritos** e **Histórico** (ambos ativados), depois cada navegador (e cada um dos seus perfis) com a quantidade de favoritos e de páginas de histórico, e ao lado **Importar**, que traz o que está ativado.
- Os favoritos vão para uma nova pasta no fim da barra de favoritos, “Imported from Chrome”, como em [Trazer favoritos](/guide/web#bring-in-bookmarks), e o histórico como em [Histórico](/guide/web#history).
- Ela mostra **Importado** quando termina, e um problema (a permissão do Safari, um arquivo bloqueado) na linha desse navegador, com **Importar** ali para tentar de novo.
- No Mac, enquanto o macOS impede o Hydor de ler o Safari, a linha do Safari tem **Abrir Ajustes do Sistema** em vez de **Importar**. Esse botão abre Ajustes do Sistema → Privacidade e Segurança → Acesso Total ao Disco, onde você ativa o Hydor, e quando você volta a linha verifica de novo. Se o Hydor precisar ser reaberto antes, o tour volta a esta página.
- **Próxima** segue sem importar.

### Tornar o Hydor o seu navegador padrão

Enquanto outro navegador for o padrão do seu computador, a página seguinte pergunta **Tornar o Hydor o seu navegador padrão?**, com **Tornar padrão** e **Pular**, que não pede mais nada a você depois (veja [Tornar o Hydor o seu navegador padrão](/guide/web#make-hydor-your-default-browser)).

- **Mac**: o seu Mac pergunta em uma caixa de diálogo própria.
- **Windows**: abre a página de Aplicativos padrão, onde você escolhe o Hydor.
- **Linux**: define na hora.

### Pelo app

Depois, o tour mostra o app parte por parte, com algo para experimentar pelo caminho: uma primeira tarefa que você pode colocar na caixa de mensagem com um clique.

- **A caixa de mensagem**: digite um pedido ou escolha um exemplo. Arraste arquivos ou imagens, pressione Tab para aceitar uma sugestão e Enter para enviar.
- **Conheça o aplicativo** apresenta **Projetos**, **Arquivos**, **Caixa de entrada** e **Pesquisa** em um só passo, além de **Navegador** no app para computador.
- **Apps**: o passo seguinte destaca **Apps** na barra lateral e traz três pedidos para experimentar, como “Planejar 4 dias em Lisboa em maio”.
  - Ele explica o que é um app: um trabalho que você faz várias vezes, que faz algumas perguntas e responde em uma tela própria, que os agentes executam para você em qualquer conversa e que você pode criar descrevendo-o.
- **Ouça quando terminar**: ativa as notificações para este dispositivo. Em um app para computador, **Ativar notificações** mostra uma notificação de teste ou, quando o seu sistema ainda não exibe as notificações do Hydor, abre as configurações onde você as permite (no Mac, Ajustes do Sistema, nas notificações do Hydor) e verifica de novo quando você volta.
- **Usar também no celular?**: em um app para computador, **Configurar** encerra o tour em [Configurações → App → Usar no celular](/settings?s=phone), para acessar o app pelo celular de forma privada com o Tailscale, e **Agora não** segue em frente.
- **Tudo pronto**: a última página traz as mesmas primeiras tarefas para você começar e **Veja o que o Hydor pode fazer**, que encerra o tour e abre [Ajuda → O que o Hydor pode fazer](/guide#what-hydor-can-do).

### Fazer de novo

Para fazer de novo: [Configurações → App → Geral → Ajuda → Tour de boas-vindas → **Fazer o tour**](/settings?s=general&find=Take%20the%20tour), **Fazer o tour** na caixa de busca, ou **Fazer o tour** no topo de **Ajuda** na barra de ícones. Mais em [Primeiros passos](/guide/start).

![O grupo Ajuda de Configurações → Geral: Tour de boas-vindas com Fazer o tour, Dicas e Ideias para começar](images/app-help.webp)

### Dicas depois do tour

Depois do tour, as dicas mostram o resto do app à medida que você chega a cada parte. Na primeira vez que uma parte do app aparece na sua tela (a caixa de entrada, o menu de uma sessão, **Configurações → Memória**…), um pequeno cartão ao lado diz para que ela serve, e **Saiba mais** abre este guia no ponto em que há mais detalhes. As dicas aparecem uma de cada vez e com um intervalo entre elas, nunca enquanto você digita ou está com um menu aberto.

Elas também apontam recursos que só aparecem durante o uso:

- as **sugestões de palavras** em cinza, na primeira vez que uma aparece em uma caixa de mensagem (um palpite feito neste computador; Tab aceita a palavra, → aceita as duas, continuar digitando a ignora);
- um **cartão de resposta** em uma resposta (eles abrem em tela cheia, são salvos como imagem e podem ser fixados em um painel);
- o **cartão de um app** em uma conversa (peça uma mudança ali mesmo ou abra o app);
- **Criar um app** na página Apps;
- o painel **ao lado da conversa**, onde páginas e documentos abrem enquanto um agente os escreve.

As páginas Git e Experimentos mostram um tour curto na primeira vez, que **Me mostre como funciona**, no canto superior direito da página, inicia de novo (veja [Veja seus repositórios na página Git](/guide/files-git#see-your-repositories-on-the-git-page) e [Abrir Experimentos](/guide/experiments#open-experiments)).

- **Entendi**, ou usar a parte para a qual a dica aponta, guarda a dica para sempre, em todos os dispositivos.
- **Pular dicas** interrompe todas elas, em todos os dispositivos. **Pular o tour** nas primeiras telas pede confirmação e também desativa as dicas. Fechar o tour com ✕ ou Esc mantém a configuração das dicas.
- Separadamente, na primeira vez que você escolhe um modo que custa várias vezes o que custa um agente (**Enxame**, **Campanha**, **Pesquisa aprofundada** ou **Arena**), uma caixa de diálogo explica para que ele serve e quanto custa antes de ele ser ativado.
  - Ela aparece uma vez para cada modo, em todos os dispositivos, com as dicas ativadas ou não.
  - Peça a um agente para mostrar as dicas de novo e ela também volta.
- Para ativá-las ou desativá-las de novo: [Configurações → App → Geral → Ajuda → **Dicas**](/settings?s=general&find=Tips).

## Alterar a senha

A senha serve apenas para abrir o Hydor a partir de um endereço da web: um navegador neste ou em outro computador, ou o seu celular (veja [Usar no celular com o Tailscale](/guide/devices#use-it-on-your-phone-with-tailscale)).

![Configurações → App → Senha: Alterar senha e Sair deste navegador](images/app-password.webp)

**Os apps para computador (Mac, Windows e Linux) nunca pedem a senha.** O app conecta a própria janela sozinho, por um canal privado entre o app e o seu servidor, então uma instalação nova para computador não tem etapa de senha: a janela abre direto no tour de boas-vindas, e senhas erradas nunca a bloqueiam. No app para computador não há senha até você escolher uma.

Cópias instaladas pelo git, pelo serviço do instalador ou pelo Docker são diferentes: a primeira página delas é onde você escolhe a senha, com o link de configuração que o instalador mostra.

### No app para computador

Abra [Configurações → App → Senha](/settings?s=security&find=Choose%20a%20password). O grupo diz "Apenas para abrir o Hydor em um navegador ou em outro dispositivo, como o seu celular. Este app nunca pede a senha."

- Sem senha ainda, a linha é **Escolha uma senha**. Clique em **Escolher…**: uma caixa de diálogo pede a **Nova senha** (pelo menos 10 caracteres) e **Repita a nova senha**, e **Salvar senha** a salva. Faça isso antes de abrir o Hydor no celular: a página do celular avisa quando não há senha.
- Depois que houver uma, a linha é [**Alterar senha**](/settings?s=security&find=Change%20password) com **Alterar…**. A caixa de diálogo não pede a senha atual, apenas a nova duas vezes, e o botão dela é **Alterar senha**.

Salvar ou alterar a senha desconecta todos os navegadores e encerra a pausa após senhas erradas; o próprio app para computador continua conectado. Esta senha é a do proprietário. As contas de outras pessoas têm a sua própria senha, definida em [Configurações → App → Usuários](#give-other-people-accounts-of-their-own).

Se você esqueceu a senha, a solução é esta: defina uma nova aqui. Nada mais se perde: suas sessões, configurações e dados continuam como estão. O app para computador não tem a linha **Sair deste navegador**, já que nunca se desconecta.

Um navegador que acessa o servidor de um app para computador antes de qualquer senha ser escolhida vê "Ainda sem senha" e "Escolha uma senha primeiro no app … Configurações → Senha … Depois entre aqui." Faça isso no app e depois clique em **Verificar de novo**.

### Em um navegador

Abra [Configurações → App → Senha](/settings?s=security&find=Change%20password) e clique em **Alterar…** na linha **Alterar senha**. Uma caixa de diálogo abre:

1. Digite a sua **Senha atual**.
2. Digite a **Nova senha** (pelo menos 10 caracteres) e **Repita a nova senha**.
3. Clique em **Alterar senha** (o botão fica cinza até a senha atual ser digitada e a nova ter 10 caracteres).

Alterar a senha desconecta todos os outros navegadores: celulares e outros computadores, em todo lugar menos neste (o app para computador continua conectado). Se a senha atual estiver errada, ou as duas novas forem diferentes, nada muda e o app diz o motivo.

### Se você esquecer a senha

```mermaid
flowchart TD
  A[Você esqueceu a senha] --> B{O app para computador está nesse computador?}
  B -- Sim --> C[Abra Configurações, depois App, depois Senha e escolha uma nova]
  B -- Não --> D[Execute hydor set-password em um terminal nesse computador]
  C --> E[Todos os navegadores são desconectados]
  D --> E
  E --> F[Suas sessões e dados continuam como estão]
```

Se você esqueceu a senha, abra o app para computador nesse computador e escolha uma nova como descrito acima. Uma cópia sem app para computador (um servidor, o Docker) é redefinida em um terminal no computador onde ela roda, na pasta do app:

- `node dist/server/cli.js set-password` (`hydor set-password`)
- Com o Docker: `docker compose exec -it hydor node dist/server/cli.js set-password`

Todos os navegadores são desconectados, e os endereços pausados após senhas erradas podem entrar de novo.

## Sair deste navegador

Em um navegador, [Configurações → App → Senha → Este navegador → Sair deste navegador](/settings?s=security&find=Sign%20out%20of%20this%20browser) → **Sair** desconecta este navegador, e somente este. Você precisa da senha para voltar. O app para computador não tem essa linha: ele nunca pede a senha, então não há de onde sair.

## Dê contas próprias a outras pessoas

A senha acima é sua, a do proprietário. Se você quer que outras pessoas também usem o seu Hydor (um orientador, alunos, um colega, a família), crie para cada uma uma conta própria em [Configurações → App → Usuários](/settings?s=users): um nome de usuário e uma senha, uma função e o que a pessoa pode fazer.

![Configurações → App → Usuários: duas contas, um membro e um visualizador, cada uma com o que já gastou do orçamento mensal](images/app-users.webp)

Essas pessoas entram com a conta, veem apenas o que você der a elas, e as suas configurações, a memória dos seus agentes, as suas chaves e as coisas de todas as outras pessoas ficam fora do alcance delas. Para quem não precisa de uma conta, um [link de compartilhamento](/guide/projects#share-a-project-with-people) basta. Só você e as contas de administrador podem criar links de compartilhamento.

### Adicionar alguém

![A caixa Adicionar usuário: nome de usuário, nome de exibição, senha, função e os recursos a marcar](images/app-add-user.webp)

1. Abra [Configurações → App → Usuários](/settings?s=users) e clique em **Adicionar usuário**.
2. Digite o **Nome de usuário** (de 2 a 32 caracteres: a–z, 0–9, `.`, `_`, `-`; não pode ser alterado depois), o **Nome de exibição** (o que os outros veem nos comentários e nas mensagens da pessoa) e uma **Senha** (de pelo menos 10 caracteres). Passe a senha para a pessoa você mesmo.
3. Escolha a **Função** (veja abaixo).
4. Em **Recursos**, marque o que a pessoa pode fazer. Cada função já preenche as escolhas mais comuns, e você pode alterá-las:
   - **Criar projetos**: criar novos projetos no espaço de trabalho da pessoa.
   - **Usar agentes em ambiente isolado**: começar sessões com o agente próprio do app (veja [O que os agentes dela podem fazer](#what-their-agents-can-do)).
   - **Executar comandos em ambiente isolado**: deixar esse agente executar comandos de shell, em ambiente fechado.
5. Defina o **Orçamento mensal de IA (USD)**: o máximo que os agentes da pessoa podem gastar em um mês; deixe em branco para não ter limite. Um membro começa com 10 dólares, um visualizador sem nada.
6. Clique em **Criar usuário**.

| Função | O que ela pode fazer |
| --- | --- |
| **Administrador** | Tudo o que você pode fazer, inclusive esta página. Dê esta função apenas a alguém em quem você confie para o app inteiro |
| **Membro** | Somente o que você der a ela, e um espaço de trabalho próprio |
| **Visualizador** | Acesso somente de leitura ao que você der a ela; sem projetos e sem agentes |

A linha de cada conta mostra a função, quanto ela gastou neste mês do orçamento, quando entrou pela última vez e quantas coisas recebeu. O menu **Mais** (⋯) da conta tem:

- **Editar função e recursos**
- **Gerenciar concessões**
- **Redefinir senha**: uma nova senha para a pessoa; ela é desconectada de todos os lugares.
- **Desativar conta** (ou **Ativar conta**): enquanto estiver desativada, a pessoa não consegue entrar.
- **Excluir usuário**: a conta, os acessos e as concessões somem; os projetos e os arquivos permanecem.

### Dar a elas algo para abrir

Uma conta nova ainda não vê nada. Dê coisas a ela, cada uma em um nível: **Exibir** (ler), **Comentar**, **Editar** ou **Gerenciar** (também mudar com quem está compartilhado).

- **Um projeto, uma página, um arquivo ou uma pasta**: na caixa **Participação** do item, em **Contas do Hydor** (veja [Dar acesso a uma conta do Hydor](/guide/projects#give-a-hydor-account-access) e, para um arquivo ou uma pasta, [Compartilhar um arquivo ou uma pasta](/guide/files-git#share-a-file-or-a-folder)).
  - Em **Editar**, um documento, uma planilha, slides ou um diagrama são editados ao vivo junto com todas as outras pessoas que o têm aberto (veja [Editar junto, ao vivo](/guide/library#edit-together-live)).
  - Em **Exibir**, a pessoa acompanha as alterações ao vivo, mas não pode mudar nada.
- **Uma sessão sua (ou de um administrador)**: na caixa de compartilhamento da sessão, **Compartilhar com usuários do Hydor** permite que uma conta acompanhe a conversa enquanto ela acontece (**Ver ao vivo**).
  - A pessoa só pode assistir: ninguém além de você escreve nas suas sessões.
  - Ela só pode conversar em uma sessão quando é uma sessão Custom da própria conta, ou uma que essa conta compartilhou com ela (**Colaborar / conversar**); as mensagens dela levam o nome dela.
- **Tudo o que uma conta tem**: **Gerenciar concessões**, no menu da conta, lista tudo isso e adiciona uma concessão por **Tipo de recurso** (**Projeto**, **Página**, **Arquivo**, **Pasta** ou **Sessão**), o id ou o caminho e o **Nível de permissão**. Os apps são só para administradores: uma conta nunca pode abrir nem executar um.

Um administrador vê tudo e não precisa de concessão.

### Como elas entram

Depois que existe uma conta, a página de entrada ganha um campo **Nome de usuário**. A pessoa digita o nome de usuário e a senha.

- Você ainda pode entrar só com a sua senha, deixando o campo em branco (aparece “leave blank for owner”).
- Antes de existir qualquer conta, um link **Entrar com nome de usuário** abaixo da senha mostra o campo.
- Depois de dez senhas erradas, um endereço fica em pausa, como acontece com a sua (veja [Acessar o app de outro dispositivo](/guide/devices#reach-the-app-from-another-device)).

### O que elas veem

Quem não é administrador encontra um app menor: os projetos, as páginas, os arquivos, as pastas e as sessões que recebeu, e o próprio espaço de trabalho. Não tem configurações do host, terminal, memória, chaves, máquinas, apps seus nem coisas de outras pessoas.

[Configurações](/settings) é a página **Minha conta** da pessoa:

- o nome, o nome de usuário e a função, e o que ela pode fazer (**O que você pode fazer**);
- quanto ela gastou neste mês do orçamento;
- **Alterar senha** (a dela, com a senha atual) e **Sair**;
- **Aparência** e **Preferências** (tema e idioma do navegador da pessoa).

Uma conta de administrador vê tudo o que você vê.

### O que os agentes dela podem fazer

Uma conta que não é de administrador e tem **Usar agentes em ambiente isolado** pode iniciar apenas o agente próprio do Hydor, o Custom, em ambiente bem fechado: não os seus, e nenhum outro programa.

- Ele usa apenas modelos que funcionam com uma chave de API (OpenRouter e semelhantes), que você adiciona em Configurações → Modelos, com preço calculado sobre o orçamento mensal da conta. Seus planos do Claude, ChatGPT e Grok e os modelos deste computador são só seus; sem nenhum modelo com chave de API configurado, o agente dela não consegue começar.
- Ele trabalha na pasta do espaço de trabalho da pessoa, ou em uma pasta de projeto que ela possa editar, e em nenhum outro lugar.
- Ele não recebe nada da sua memória, das suas diretrizes, das suas ferramentas, dos seus apps conectados nem das suas chaves.
- Ele só executa comandos se a conta tiver **Executar comandos em ambiente isolado**, e então sem acesso à rede e sem ver os seus arquivos.
- O gasto dele conta contra o **Orçamento mensal de IA (USD)** da conta; quando acaba, o agente dela para com “Monthly AI budget limit reached” até o mês seguinte, ou até você aumentar o orçamento.

Quando várias pessoas usam a mesma sessão, cada mensagem mostra quem a escreveu, como “[Nome]: …”, para que o agente saiba quem está pedindo.

## Onde o app guarda os dados

O app guarda os próprios dados em uma única pasta, a pasta de dados: `~/.hydor` na sua pasta pessoal (`~/.web-agent` em instalações anteriores à versão 0.5, ou onde a configuração `DATA_DIR` indicar). Os arquivos que você exclui na página Arquivos vão para a lixeira dessa pasta; **Lixeira**, entre os locais da página Arquivos, mostra onde fica. Ela contém:

- a senha para navegadores, como um hash (a senha em si nunca é guardada), se você escolheu uma;
- o banco de dados com a lista de sessões, a busca, as configurações e os outros registros do app;
- os logs dos agentes em execução agora;
- os anexos à espera de envio (as cópias do app são excluídas após 14 dias e mantidas abaixo de 2 GB no total);
- a lixeira da página Arquivos;
- os kernels de notebook e o servidor privado em que os Terminais funcionam;
- depois que a busca por significado é ativada, o ambiente Python privado dela;
- depois que as [sugestões de palavras](/guide/documents-voice#word-suggestions-as-you-type) são ativadas, o ambiente Python privado delas, o llama.cpp e o modelo que aprendeu com a sua escrita.

As conversas em si ficam onde os agentes as escrevem, `~/.claude/projects` para o Claude Code e `~/.codex/sessions` para o Codex: o app as lê ali (o (i) ao lado da versão em Configurações → Geral explica isso). Com o Docker, tudo isso fica em `/home/node` dentro do contêiner, guardado no volume de dados dele.

### O que cada navegador guarda

Algumas escolhas pertencem ao navegador em que você as faz, então cada dispositivo pode ser diferente:

- o modo (escuro, claro ou do sistema) e qual tema escuro e qual tema claro aparecem;
- o idioma;
- quanto as coisas se movem (**Movimento**);
- o tamanho do texto (**Tamanho do texto**);
- o que a tecla Enter faz enquanto um agente trabalha;
- o atalho de Pergunta rápida do app para desktop;
- as sugestões do terminal, as [sugestões de palavras](/guide/documents-voice#word-suggestions-as-you-type), o som de notificação e se este dispositivo recebe notificações;
- a pasta da página Arquivos, os arquivos abertos, os arquivos recentes e como as pastas aparecem (lista ou blocos, e a ordem); as pastas fixadas ficam no servidor, iguais em todos os dispositivos;
- os arquivos marcados como **Visto** ao revisar um branch;
- se a nota “Novidades” já foi mostrada.

O resto é guardado pelo app e é igual em todos os dispositivos: os temas que você criou, **Retomar após limites de uso**, **Excluir sessões inativas**, **Iniciar quando este computador ligar**, **Atualizar automaticamente**, se o tour foi feito e as dicas (ativadas ou não, e quais já foram mostradas).

## Peça a um agente

- Ao sair do Tauri, minhas abas e as estatísticas do bloqueador são salvas?

- “O que faço se os dados dos agentes não carregarem no tour de boas-vindas?”
- “O que acontece com as minhas dicas se eu escolher **Pular o tour** ou fechar o tour de boas-vindas com Esc?”
- “Crie para mim um tema escuro com fundo verde-escuro e um destaque laranja.”
- “Exclua o meu tema chamado Teste.”
- “Existe uma versão mais nova do Hydor? O que mudou nela?”
- “Instale agora a nova versão do Hydor que está esperando.”
- “Desative as atualizações automáticas.”
- “Faça o app iniciar quando este computador ligar.”
- “Como faço para encerrar o Hydor no Mac depois de fechar a janela?”
- “Mantenha meu computador ativo só enquanto os agentes trabalham, não antes das tarefas agendadas.”
- “Mude o atalho de Pergunta rápida para Alt+Espaço.” ou “Desative o atalho de Pergunta rápida.”
- “Por que a Pergunta rápida não abre quando aperto o atalho?”
- “Ative a retomada das sessões após limites de uso.”
- “Comece sempre os títulos das minhas sessões com a data.” ou “Dê nomes em grego às sessões do meu projeto Tese.”
- “Ative as dicas de novo e mostre todas outra vez desde o início.”
- “Esqueci a senha que uso no celular. Como defino uma nova?”
- “Quais contas existem neste Hydor, e quanto cada uma gastou neste mês?”
- “Mude o orçamento mensal de IA da Maria para 20 dólares e deixe que ela execute comandos.”
- “Dê à conta da Maria acesso de edição ao meu projeto Tese e acesso de exibição à pasta Notas.”
- “Desative a conta do Alex por enquanto.”
- “Como uma pessoa com conta entra, e o que os agentes dela podem fazer?”
- “Mantenha as linhas se movendo quando eu ordenar uma tabela, mas abra os resultados das ferramentas na hora.” ou “Desative as animações neste dispositivo.”
- “Deixe o texto maior neste dispositivo.” ou “Defina Tamanho do texto como Maior.”
- "Quais verificações do Quick ask ainda faltam na versão candidata do Tauri?"

- "Quais verificações do microfone e da câmera ainda estão pendentes no aplicativo Tauri?"

- “Como reabro o Hydor depois de fechar a janela do Tauri?”

- "Quais configurações o servidor do Tauri preserva ao iniciar?"

- "Como o fork do Tauri recebe correções do projeto original sem perder nossas alterações?"

- “Como acesso o Tamanho do texto direto da lista de Configurações no celular?”
