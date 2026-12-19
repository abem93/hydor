# Uso, limites e custos

Em **Uso**, você vê quanto suas sessões custariam pelos preços da API e quanto resta de cada plano. Também pode conferir quando cada limite é renovado, configurar a retomada automática das sessões e definir seus próprios preços para os modelos.

![Uso com atalho para Limites do plano, custo estimado da API em sete dias e detalhamento por programa](images/usage.webp)

## Abrir a página Uso

Abra **Uso** na barra de ícones (no celular, abra primeiro a barra lateral). Uma barra fina sob o ícone de Uso mostra, num relance, quanto resta em todas as suas assinaturas pagas do Claude Code, Codex, Grok Build e Antigravity CLI.

- Cada assinatura é contada pelo limite mais próximo de acabar. Se você só tem assinaturas gratuitas, elas são contadas; se não tem nenhuma, a barra não aparece.
- Ela fica vermelha quando não resta nada.
- Passe o mouse sobre ela para ver o que resta em cada assinatura. O Antigravity CLI é contado conforme a última leitura.

A [página Uso](/usage) abre com a opção **7 dias** selecionada, incluindo o dia de hoje. Tanto nessa opção quanto em **30 dias**, cada barra representa um dia no seu fuso horário. Em **24 horas**, há uma barra por hora, incluindo a hora atual. Se essa opção estiver indisponível em um computador com uma versão antiga do Hydor, atualize o app nesse computador.

- Escolha um total acima do gráfico para acompanhar sua evolução. **Custo da API (est.)** mostra quanto os tokens registrados custariam pelos preços da API, em dólares americanos. A estimativa exclui o valor das assinaturas. Sua fatura pode ser diferente.
- **Total de tokens** soma os tokens de entrada normal, de entrada em cache e de saída. **Tokens de saída** conta o que os modelos escreveram. **Prompts** inclui as suas mensagens e as enviadas por apps e tarefas agendadas.
- Em **Detalhamento**, escolha **Programa**, **Modelo** ou **Projeto**. As cores das barras correspondem às linhas da tabela. Cada porcentagem indica a participação da linha no total escolhido. As sessões sem projeto aparecem em **Nenhum projeto**. No celular, a tabela mostra o custo e mais um valor. Toque em um total para trocar esse valor. Quando uma conversa muda de programa, o detalhamento por programa e Atividade atribuem cada parte ao programa que a executou. Uma transcrição ACP sem informações do programa aparece em **Outros agentes**.
- Selecione uma barra para ver o detalhamento e o custo estimado daquela hora ou daquele dia. Os totais acima do gráfico continuam cobrindo o período inteiro. Para limpar a seleção, selecione a barra de novo, clique no **×** ao lado da data ou mude o período. Com o foco no gráfico, use as setas para a esquerda e para a direita para navegar, Enter para selecionar e Esc para limpar a seleção.

Ao lado de **Uso**, abra **Atividade** (`/stats`) para acompanhar linhas alteradas, tokens e sessões ao longo do tempo ou **Arena** (`/arena`) para comparar os modelos nas suas tarefas. Em qualquer uma das duas abas, escolha **Limites** para voltar ao gráfico e à seção **Limites do plano**.

### Com que frequência os números são lidos

O Hydor consulta o uso dos planos quando você abre a página e a cada cinco minutos enquanto o app está aberto. Clique em **Atualizar** ao lado de **Limites do plano** para atualizar os limites e o gráfico. Cada cartão mostra também os dados mais recentes que as sessões da conta receberam do provedor. Assim, você vê na hora se uma sessão atingiu um limite.

- **Grok Build**: o uso é lido do agente dele com alguns minutos de intervalo, e **Atualizar** também o lê na hora.
- O **Antigravity CLI** é uma exceção. O Google pede que os apps evitem consultas automáticas. O Hydor consulta o plano quando você abre **Uso** (reaproveita os dados se tiverem menos de dois minutos), quando você clica em **Atualizar** e logo depois de entrar na conta. O cartão informa há quanto tempo os dados foram lidos. Passado o horário de renovação de um limite, o uso correspondente aparece zerado.
- **Duas ou mais contas de um agente**: o app também as lê ao iniciar e quando uma sessão começa ou recebe uma mensagem e os números estão antigos.

## Ler os limites de um plano

No computador ou no celular, escolha **Limites do plano** ao lado de **Uso**, no topo da página, para ir direto às suas contas. Você também pode rolar a página até passar por **Detalhamento**. A seção ocupa toda a largura da página.

Em **Buscar contas**, filtre por programa, nome da conta, e-mail ou plano. Se aparecer **Nenhuma conta correspondente**, limpe a busca para ver todas as contas de novo.

A lista inclui o Claude Code e o Codex. O Grok Build e o Antigravity CLI aparecem quando você entra nas respectivas contas em **Contas** ou adiciona os programas em [Configurações → Agentes → Mais agentes](/settings?s=agents). Cada conta que você adiciona em [Configurações → Agentes → Contas](/settings?s=accounts) tem sua própria linha. Se a conta do programa estiver desconectada e você tiver adicionado outra conta, as sessões usam a conta adicionada e só ela aparece.

![Limites do plano com uma linha por conta, barras de uso e horários de renovação do Claude Code e do Codex](images/usage-limits.webp)

O cartão de cada conta ocupa uma linha compacta. Ele mostra o e-mail, o plano e o tempo desde a última atualização. Quando há espaço, os limites aparecem juntos ao lado dos dados da conta.

Cada limite define um teto de uso para um período. Uma barra mostra o consumo, junto com a porcentagem usada, a porcentagem restante e o tempo até a renovação (“renova em 2 h 15 min”). Passe o mouse sobre o tempo restante para ver a hora exata. A partir de 90%, aparece um aviso.

Os limites variam conforme o agente.

- **Claude Code**: **Sessão atual (5 h)**, **Semanal · todos os modelos** e limites semanais de um só modelo, como **Semanal · somente Sonnet**.
- **Codex**: **Janela de 5 horas**, **Semanal**, ou janelas de outras durações. Quando o Codex informa vários limites, cada barra traz o nome do limite correspondente. Depois de mudar de plano, selecione **Atualizar** para ver o nome do plano que o Codex informa junto com seus limites.
- **Grok Build**: quanto do uso do plano o período já consumiu, em regra **Semanal** (ou **Mensal** ou **Diário**, conforme o período do seu plano), com a data de renovação.
  - Os números são do próprio Grok. O cartão também informa o nome do plano (SuperGrok Heavy, por exemplo).
  - A conta própria do Grok Build tem o seu cartão, e cada conta Grok que você adicionou também tem um.
- **Antigravity CLI**: **5 horas · modelos Gemini** e **Semanal · modelos Gemini**, e os mesmos dois para **modelos Claude e GPT**, que têm limites próprios nos planos do Google.
  - Os planos Google AI Pro e Ultra são renovados a cada cinco horas até um limite semanal; Free e Plus têm um limite semanal.
  - Os números são do próprio Google, vindos do comando `/usage` do Antigravity CLI, que não executa nenhum turno e não consome nada do plano.
  - O cartão também informa o nome do plano (Google AI Pro, por exemplo) depois que uma sessão é aberta.

### Mais informações em um cartão

Conforme o plano, o cartão também mostra:

- **Uso extra** (Claude): se o uso pago além dos limites do plano está ativado e quanto do limite mensal dele já foi gasto.
- **Créditos** (Codex, Grok Build, Antigravity CLI): o saldo de créditos ou “Ilimitado”.
  - No Grok Build, é o saldo pré-pago em dólares; no Antigravity CLI, os créditos Google AI restantes.
- **Pague conforme o uso** (Grok Build): quando o plano o tem ativado, quanto você gastou com ele neste mês em relação ao teto (“US$ 12,00 de US$ 50,00 neste mês”).
- **Renovações de limite**: renovações que você pode usar agora (veja [Usar uma renovação de limite](#use-a-limit-reset)).

Se a conta tiver gráficos, expanda **Detalhes** na linha da conta para vê-los.

- **Esta semana por superfície** (Claude): como o uso desta semana se divide entre os lugares onde você usa o Claude.
- **Tokens por dia** (Codex): um gráfico dos últimos 30 dias, com o seu total acumulado. Um token é um pedaço de palavra; os modelos contam o que leem e escrevem em tokens.

### Quando algo está errado

O cartão avisa:

- “Não conectado.” com **Entrar em Configurações**, quando a conta está desconectada.
- “Nenhum limite de uso informado para este plano”.
- Um erro com **Verifique o login em Configurações**.
- “Mostrando os últimos números conhecidos: …” quando a leitura mais recente falhou.
- No Antigravity CLI, “O Google pede que você verifique esta conta antes que o Antigravity CLI volte a funcionar.” com **Verificar sua conta**, que abre a página do Google para a verificação, e **Verificar de novo**, que lê o plano outra vez depois que você a concluir.

## O que acontece ao atingir um limite

Quando o uso de um plano acaba, o turno do agente é interrompido. Um aviso informa de quem é o limite atingido, qual limite é e quando ele é renovado.

No Grok Build, isso significa que o limite do plano foi totalmente usado, sem créditos pré-pagos nem pagamento conforme o uso restantes (o aviso diz “Limite semanal” ou “Limite de gastos”, quando foi esse teto que acabou). Um limite de taxa curto (uma rajada de solicitações) não conta e passa sozinho.

![O aviso na página inicial: Você atingiu o limite de uso do Claude Code, qual limite é, quando é renovado e Usar uma renovação](images/usage-limit-hit.webp)

O que o aviso diz depende das suas contas desse agente (contas desconectadas não contam):

| Suas contas | O aviso diz |
| --- | --- |
| Uma conta conectada | “Você atingiu o limite de uso do Claude Code” (ou do Codex, Grok Build ou Antigravity CLI) |
| Várias, nenhuma com uso restante | “Todas as suas contas do Claude Code atingiram o limite de uso” |
| Várias, outra ainda tem uso | A conta pelo nome ou e-mail: “Trabalho atingiu o limite de uso” |

O aviso aparece:

- na página inicial, acima da caixa de mensagem, para o agente (e a conta) que você escolheu; em **Automático**, só quando todas as contas conectadas estão no limite, e sobre a que volta primeiro;
- em uma sessão, acima da caixa de mensagem;
- no cartão desse plano na página Uso.

O aviso oferece o que você pode fazer:

- **Retomar na renovação** (em uma sessão, enquanto **Retomar após limites de uso** está desativado): a sessão continua sozinha um minuto depois da renovação do limite, com a mensagem “Continue de onde parou.” O aviso então diz “Esta sessão continua sozinha quando o limite for renovado”, com **Cancelar**.
- **Usar uma renovação**, quando a conta tem uma renovação de limite que pode ser usada agora (“2 renovações disponíveis”).

Quando o uso volta, mas uma sessão ainda está programada para continuar, o aviso diz “Continua sozinha em …”, com **Cancelar**.

### Antigravity CLI no limite

O Antigravity CLI informa o limite da mesma forma. Quando a cota acaba (“Individual quota reached… Resets in 2h39m52s”), o turno é interrompido, e o aviso diz que ele atingiu o limite de uso e quando é renovado.

- Como os outros, ele continua sozinho após a renovação quando **Retomar após limites de uso** está ativado, ou no horário definido com **Retomar na renovação**.
- Ele tem um único login, então **Trocar de conta no limite** nunca o move.
- O aviso também informa quando os créditos Google AI estão acabando (“Créditos de IA”).

### O que o app tenta, em ordem

O que acontece depende das configurações da próxima seção:

```mermaid
flowchart TD
  A[O uso de um plano acaba] --> B[O turno é interrompido e um aviso aparece]
  B --> C{A troca de conta está ativada e outro plano compatível tem uso disponível?}
  C -- sim --> D[A sessão continua com essa conta]
  C -- não --> E{Crédito de API ativado e uma chave salva para esta sessão do Claude Code ou do Codex?}
  E -- sim --> F[A sessão continua, cobrada na sua chave de API]
  E -- não --> G{Retomar após limites de uso ativado, ou Retomar na renovação pressionado?}
  G -- sim --> H[A sessão continua um minuto após a renovação]
  G -- não --> I[A sessão espera por você: Usar uma renovação, ou envie uma mensagem]
```

## Continuar as sessões automaticamente após um limite

Para que toda sessão que atingir um limite continue sozinha, abra [Configurações → App → Geral](/settings?s=general&find=Resume%20after%20usage%20limits) e ative **Retomar após limites de uso** (quando um turno é interrompido porque o uso de um plano acabou, a sessão continua sozinha um minuto depois da renovação do limite). Ela vem desativada até você ativá-la. Funciona mesmo sem nenhum navegador aberto e vale para todo agente com plano: Claude Code, Codex, Grok Build e Antigravity CLI.

Com ela ativada, uma sessão não mostra aviso quando um limite a interrompe. Uma linha acima da caixa de mensagem diz de quem é o limite atingido (como o aviso), qual limite e “Continua sozinha em …”, com **Usar uma renovação** quando a conta tem uma, e **Cancelar**.

![Uma sessão interrompida pelo limite: de quem é o limite, qual é, e Continua sozinha em 1 h 32 min, com Usar uma renovação e Cancelar](images/usage-resume.webp)

### Como funciona o tempo

Isto vale tanto com a opção ativada quanto com **Retomar na renovação**.

- **Quando ela continua.** A sessão está programada para um minuto depois da renovação do limite, conforme o último relato do provedor.
  - O app lê o uso de tempos em tempos enquanto uma sessão espera, com mais frequência perto da renovação, e muda o horário se o provedor mudar a renovação.
- **Se o limite for liberado antes** (você usou uma renovação ou entrou com outra conta), a sessão continua na hora.
  - Se ela já foi continuada assim nos últimos 15 minutos e atingiu o limite de novo, tenta outra vez quando esses 15 minutos passarem (ou na renovação, se esta vier primeiro), e o aviso informa quando.
  - Usar uma renovação de limite a continua na hora.
- **Só um turno que o limite realmente interrompeu** é continuado, não um que terminou justamente quando o uso do plano chegou a 100%.
- **Uma continuação programada é descartada** quando a sessão segue sem ela: você envia uma mensagem ou pressiona **Parar**, ou um turno passa normalmente.
  - Um turno que o agente inicia por conta própria enquanto espera (quando uma tarefa em segundo plano ou um subagente dele para no mesmo limite) não a descarta.
  - Uma sessão que você parou com **Parar** nunca é continuada sozinha, mesmo que o erro do limite tenha vindo antes, até você enviar uma mensagem a ela.
- **Cancelar** no aviso interrompe uma continuação programada.

### Continuar com outra conta

Para Claude Code, Codex e Grok Build, [**Trocar de conta no limite**](/settings?s=accounts&find=Switch%20accounts%20at%20a%20limit) tenta primeiro outra conta compatível com uso disponível (veja [Agentes, contas e modelos](/guide/agents-models#use-all-your-accounts-switch-at-a-limit)).

Se não houver uma conta compatível disponível ou a troca de conta estiver desativada, Claude Code e Codex podem continuar com [**Usar crédito de API no limite**](/settings?s=accounts&find=Use%20API%20credit%20at%20a%20limit), com cobrança em uma chave salva para o mesmo programa (veja [Usar crédito de API quando todas as contas estão no limite](/guide/agents-models#use-api-credit-when-every-account-is-at-its-limit)). A cobrança da API da OpenAI é separada da sua assinatura e dos seus créditos do ChatGPT.

## Usar uma renovação de limite

Alguns planos oferecem renovações de limite: créditos de renovação do Codex e concessões de renovação do Claude (o Grok Build não tem nenhuma). Usar uma limpa agora os limites de uso do plano, em vez de esperar que sejam renovados.

Cada cartão as lista em **Renovações de limite**, com quantas você tem. Cada renovação mostra:

- o nome dela (e quantos usos restam);
- “Expira em …” (em cor de alerta quando falta menos de um dia) ou “Não expira”;
- observações como “Funciona quando você atinge um limite” ou “Ainda não pode ser usada”.

Uma renovação retida por outro limite diz qual é e quando ele é liberado: “Bloqueada enquanto seu limite semanal estiver esgotado (utilizável em …)”. Algumas renovações do Claude limpam só parte da sua cota, então não podem ser usadas enquanto o limite semanal estiver esgotado; elas se tornam utilizáveis quando ele é renovado. Quando não há nenhuma: “Nenhuma renovação de limite no momento”, com a data da próxima, se o plano informar.

O app verifica as renovações de uma conta Claude a cada dez minutos, mais ou menos, já que a Anthropic recusa verificações mais frequentes, e mostra nesse meio-tempo a última lista lida, mesmo depois de reiniciar o app. Por isso, uma renovação pode levar alguns minutos para aparecer como utilizável. Uma que você usa sai da lista na hora.

1. Clique em **Usar** ao lado de uma renovação, ou em **Usar uma renovação** em um aviso de limite (ela pega a primeira renovação da lista que funciona agora).
2. Leia a confirmação. Ela diz qual renovação será usada, quando ela expira e quantas restarão. Se você não está em um limite, ela avisa (“Você não está em um limite agora”).
3. Clique em **Usar renovação**.

![A pergunta antes de usar uma renovação: Usar uma renovação de limite do Claude Code?, qual renovação será usada, quando ela expira e quantas restarão](images/usage-reset.webp)

O app informa como foi, por exemplo “Os limites de uso do Codex foram renovados.”, “O Claude não está em um limite de uso agora, então nada foi renovado.”, “As renovações estão em espera. Tente de novo mais tarde.” ou “Essa renovação já foi usada.” Quando dá certo, uma sessão que espera pelo limite continua na hora.

As renovações do Claude exigem o Claude Code conectado com uma assinatura do Claude (não com cobrança de API).

## Veja o que os agentes fizeram ao longo do tempo

A aba **Atividade** (`/stats`) conta o que os agentes fizeram, a partir das sessões que o app conhece neste computador.

![A aba Atividade: os seletores de período e de agente, os blocos com seus totais e o primeiro gráfico](images/usage-activity.webp)

### O topo da página

- **Diário**, **Semanal**, **Mensal** ou **Anual**: o período que os números contam, e uma barra por dia, semana, mês ou ano nos gráficos. A página lembra a sua escolha.
- **Todos**, ou um agente: **Claude**, **Codex**, **Custom** e qualquer outro agente que tenha feito algo aqui (Gemini CLI, OpenCode…).
- O chip de um modelo, quando você escolheu um único modelo em **Por modelo**, mais abaixo: a página passa a contar apenas esse modelo. Clique no chip (no **✕**) para ver todos os modelos de novo.
- O chip de um projeto, quando você mostra um projeto sozinho (com **Mostrar apenas este projeto** em **Por projeto**, mais abaixo, ou **Ver em Atividade** na página de um projeto): a página passa a contar apenas as sessões desse projeto. Clique no chip (no **✕**) para ver todos os projetos de novo.
- **Gráficos** ou **Tabela**.

A linha ao lado deles indica o intervalo que os gráficos e a tabela cobrem (os últimos 30 dias, as últimas 26 semanas, os últimos 12 meses ou desde o início do seu histórico, ou todos os anos) e o seu fuso horário. Dias, semanas e meses seguem o seu fuso horário, e a semana começa na segunda-feira.

### Os blocos

Logo abaixo está o período até agora, **Hoje**, **Esta semana**, **Este mês** ou **Este ano**, com suas datas. Os blocos mostram os totais dele:

- **Tempo do agente**: as horas que os agentes trabalharam no período, do início de cada turno até o último passo. Agentes trabalhando ao mesmo tempo se somam, e os subagentes do Hydor de uma sessão contam junto com ela.
- **Trabalho por prompt**: o tempo do agente para cada mensagem que você digitou, com o número de prompts digitados logo abaixo. A tarefa de uma execução agendada, a execução de um app, uma mensagem de outra sessão, a resposta de um subagente e os avisos do próprio app não são prompts digitados por você, então ficam fora dessa contagem, mas o tempo que os agentes gastaram com eles conta em **Tempo do agente**. A primeira mensagem de uma sessão iniciada por um subagente, por um app ou por uma tarefa agendada também pertence a eles.
- **Linhas adicionadas** e **Linhas removidas**
- **Tokens de entrada** (o que os modelos leram: novos e em cache) e **Tokens de saída** (o que eles escreveram)
- **Velocidade de saída**: tokens por segundo, enquanto as respostas eram escritas
- **Custo da API (est.)**: quanto os mesmos tokens custariam pela API
- **Prompts** (com o número de turnos), **Sessões**, **Comandos** (com o número de chamadas de ferramentas) e **Edições de arquivos**

O **Tempo do agente** e os prompts digitados contam a partir do dia em que o app os leu pela primeira vez: as sessões lidas antes disso têm seus prompts, linhas e tokens, mas não têm tempo do agente, e uma linha curta abaixo dos blocos diz a partir de quando a contagem vale. Nada é calculado para os dias anteriores.

A pequena seta em um bloco compara com o período anterior, até o mesmo ponto: numa quarta-feira às 15:00, esta semana com a semana passada da segunda-feira até quarta às 15:00; hoje com ontem até a mesma hora. A linha ao lado do nome do período diz isso (“comparado com a semana passada até o mesmo dia e hora”). Ela é neutra: mais não é melhor nem pior.

### Pull requests

Quando o app conhece pull requests (os que você abriu a partir de uma sessão, em **Controle de versão**), uma linha de **Pull requests** vem depois dos blocos, para o mesmo período: os blocos **Pull requests abertos** e **Pull requests mesclados**, a **Taxa de merge** (a parte dos que foram fechados no período que foi mesclada) e o **Tempo mediano até o merge** (da abertura até a mesclagem, para os mesclados no período). Cada um tem a seta do período anterior. A linha fica de fora quando o app não conhece nenhum. Ela usa as datas que o host informa (abertura, mesclagem, fechamento), que o app guarda desde a primeira vez que lê cada pull request; um pull request mais antigo recebe suas datas na próxima vez que o app o verificar. O agente, o modelo e o projeto que você escolher também valem para ela.

### Gráficos e tabela

**Gráficos** mostra as linhas alteradas (adicionadas para cima, removidas para baixo), **Tempo do agente**, **Trabalho por prompt**, tokens de entrada (novos e em cache), tokens de saída, velocidade de saída e pequenos gráficos de prompts, sessões, comandos e edições de arquivos, uma barra por dia, semana, mês ou ano no intervalo; a última barra é o período até agora. **Tabela** lista os mesmos números por período, do mais recente ao mais antigo, com o total de todo o intervalo.

### Por agente, por projeto, por modelo

Mais abaixo, nas duas visualizações, o período até agora de novo, como os blocos o contam:

- **Por agente**: cada agente pelo nome (Claude Code, Codex, Custom, Gemini CLI e os outros que fizeram algo), com sessões, prompts, tempo do agente, linhas, entrada e saída.
- **Por projeto**: as sessões, o tempo do agente, as linhas, a entrada, a saída e o custo da API de cada projeto, do mais caro ao mais barato, e **Fora de um projeto** por último, para as sessões que não estão em nenhum.
  - Uma sessão conta para o projeto em que está, e um subagente conta para o projeto do seu líder.
  - Clique em um projeto para ver os modelos dele logo abaixo, cada um com suas sessões, entrada, saída e custo da API. **Mostrar apenas este projeto**, abaixo deles, faz a página inteira contar apenas esse projeto (**Mostrar apenas estas sessões** para as sessões sem projeto).
  - Com mais de doze projetos, **Mostrar tudo** lista o restante.
- **Por modelo**: as sessões, os prompts, a entrada, a entrada em cache, a saída e o custo da API de cada modelo.
  - Ele lista os modelos do Custom (OpenRouter, Ollama, vLLM…) tanto quanto os do Claude e do Codex, e os do Grok Build e do Antigravity CLI, que informam o que cada turno usou quando ele termina.
  - Clique em um modelo para ver a página inteira só para ele.
  - Exceto nos modelos do OpenRouter, você verá **definir um preço** ao lado dos modelos sem preço conhecido. Passe o mouse sobre um modelo para ver o preço por milhão de tokens e de onde ele vem (“seu preço” ou “tabela pública de preços”).

No celular, os blocos ficam dois por linha, e algumas colunas da tabela são omitidas.

### Hoje na página inicial

A página inicial resume o dia em uma linha abaixo das sessões recentes assim que os agentes fizerem algo hoje: “Hoje · 7 sessões · 12 edições de arquivos · US$ 0,84”, omitindo a parte que for zero. O valor é o **Custo da API (est.)** do dia: em um plano (Claude Code, Codex) você paga a mensalidade do plano, como diz o texto ao passar o mouse.

Passe o mouse sobre a linha para ver as linhas adicionadas e removidas, os tokens de entrada e de saída e os prompts; clique nela para abrir Atividade.

## Como os custos são estimados

Os planos do Claude e do ChatGPT têm preço fixo. Para ver quanto o mesmo trabalho custaria pela API, expanda **Preços dos modelos** abaixo do gráfico. Você verá os preços de **Entrada**, **Em cache** e **Saída** de cada modelo em dólares americanos por milhão de tokens, além da quantidade de tokens de cada tipo em todo o período.

A mesma estimativa aparece em vários lugares:

- na linha de cada turno concluído em uma sessão (“≈ US$ 0,12”, com suas partes em **Tempo e custo**);
- na linha **Hoje** da página inicial (em um plano, as duas avisam isso quando você passa o mouse);
- em cada projeto: no cartão dele na página Projetos, para as últimas quatro semanas, e no cartão **Uso** da Visão geral dele (veja [Visão geral](/guide/projects#overview)).

Como os preços são calculados:

- Os preços vêm de uma tabela pública de preços (a do LiteLLM), que o app baixa no máximo uma vez por dia e guarda para quando estiver off-line.
- Os preços que você mesmo definir valem mais que os da tabela.
- Os tokens de cada sessão são cobrados pelo preço do modelo dela; uma sessão que trocou de modelo é cobrada pelo último que usou.
- A entrada em cache (texto que o modelo já leu antes, servido do seu cache) é cobrada pelo preço de cache, ou pelo preço de entrada quando não há preço de cache.
- Os tokens de um modelo sem preço conhecido continuam na contagem. Um traço na coluna de custo indica que não há estimativa disponível. Um asterisco indica uma estimativa parcial. Abaixo do gráfico, uma nota informa quantos tokens ficaram de fora do cálculo do custo. Quando o preço conhecido é zero, o uso é considerado gratuito.

Os modelos do OpenRouter usam preços obtidos automaticamente do OpenRouter, incluindo os preços de entrada em cache. Você não precisa digitá-los. Se o OpenRouter não tiver um preço disponível, **Por modelo** mostra um traço em vez de pedir que você defina um.

Os limites de gastos usam os mesmos preços, mas adotam o valor do próprio agente quando ele informa um: o custo do Claude Code, ou o que o OpenRouter diz que cada chamada do Custom custou. Um modelo neste computador não custa nada nesse cálculo.

## Defina seu próprio preço para um modelo

1. Em **Uso**, expanda **Preços dos modelos** abaixo do gráfico e clique no botão de mesmo nome acima da tabela. Você também pode abrir **Atividade** e clicar em **Preços dos modelos** no topo de **Por modelo** ou em **definir um preço** ao lado de um modelo.
2. Se você abrir **Preços dos modelos** em **Uso**, verá os modelos usados nos últimos 30 dias. Em **Atividade**, verá os da visualização atual. Nos dois casos, a lista inclui os modelos para os quais você já definiu preços. Os preços são em dólares americanos por milhão de tokens. Deixe toda a linha em branco para usar o preço público, quando disponível.
3. Preencha os campos **Entrada** e **Saída**. Se você deixar **Em cache** em branco, o preço de entrada também valerá para os tokens em cache.
4. Para precificar um modelo que não está na lista, digite o ID dele em **Outro ID de modelo** e clique em **Adicionar**.
5. Clique em **Salvar preços**.

![A caixa Preços dos modelos: um modelo com seus preços de Entrada, Em cache e Saída em dólares por milhão de tokens, Outro ID de modelo e Salvar preços](images/usage-prices.webp)

O ícone de lixeira em uma linha (**Usar o preço da tabela**) apaga o seu preço para aquele modelo. Para contar um modelo deste computador como gratuito, coloque 0 na entrada e na saída.

## Toda sessão é mantida

O app mantém toda sessão e seus números, não importa o que o programa do próprio agente faça. O Claude Code exclui suas conversas depois de 30 dias, a menos que se diga o contrário, então o app manda que ele as mantenha (em toda conta do Claude Code cujas configurações não dizem por quanto tempo).

O app também mantém um vínculo próprio com cada arquivo de conversa do Claude Code e do Codex: uma conversa que o programa do agente (ou qualquer pessoa) exclui volta, listada e abrível como antes. O vínculo é o mesmo arquivo com um segundo nome, então não ocupa espaço extra no disco.

O que sai é o que ninguém usa: sessões inativas por um ano são excluídas, a menos que você mude isso em [Configurações → Geral → Excluir sessões inativas](/settings?s=general&find=Delete%20inactive%20sessions) (veja [Excluir sessões inativas](/guide/app#delete-inactive-sessions)). Os números delas continuam em Atividade.

As conversas que o Claude Code excluiu antes disso, quando o app ainda não as mantinha, não podem voltar; o histórico de Atividade começa onde o app as contou pela primeira vez.

## Limite o que uma sessão gasta

Um limite de gastos interrompe uma sessão quando ela gastou um valor definido pelos preços da API, qualquer que seja o plano que você paga. Os subagentes que ela inicia também contam.

- **Para uma nova sessão**: na página inicial, **Opções** → **Limite de gastos**. Escolha US$ 1, US$ 5, US$ 10 ou US$ 25, ou digite um valor e clique em **Definir**. **Sem limite** o remove.
- **Para uma sessão em andamento**: o menu da sessão (⋯) → **Configurações da sessão** → **Limite de gastos**. A caixa de diálogo mostra quanto ela já gastou. Digite um limite (a partir de US$ 0,01) e clique em **Definir o limite** ou **Alterar**; **Remover o limite** o retira.

![A caixa Limite de gastos de uma sessão: quanto ela já gastou, o limite com atalhos de US$ 1,00 a US$ 25,00 e os pontos de controle de Perguntar em](images/usage-cap.webp)

Enquanto há um limite definido, uma barra acima da caixa de mensagem mostra “US$ 1,20 de US$ 5,00”, com **Alterar**. Quando o limite é atingido, o agente para logo depois da chamada ao modelo que o atingiu, uma nota abaixo do turno diz “Parado no limite de gastos”, e as novas mensagens esperam até você aumentar o limite (**Aumentar o limite…**) ou removê-lo. Veja [Sessões](/guide/sessions) para saber mais.

### Perguntar em pontos de controle

Um limite que só interrompe no final é uma ferramenta pouco precisa, então uma sessão com limite também pergunta a você pelo caminho. A caixa **Limite de gastos** da sessão tem **Perguntar em**: os pontos em que o turno faz uma pausa e pergunta, por padrão em 50% e 80% do limite.

- Clique em um ponto para retirá-lo, ou adicione o seu: uma porcentagem (“30%”) ou um valor (“US$ 2,50”).
- Você pode ter até oito, ou nenhum, se não quiser ser consultado.
- **Salvar pontos de controle** os guarda.

Quando a sessão passa por um ponto de controle, ela faz uma pausa (os subagentes do Hydor em execução também) e um cartão cita a sessão e diz “Gastou US$ 3,00 de US$ 5,00”, com quatro respostas:

- **Continuar**: o agente segue de onde parou.
- **Aumentar o limite para US$ 10,00**: dobra o limite e segue em frente.
- **Mudar para Padrão (…)**: move a sessão para o [nível](/guide/agents-models#tiers-a-model-for-each-kind-of-job) mais barato seguinte e segue em frente. Fica de fora quando não há nenhum, ou quando o agente mantém o próprio modelo.
- **Parar**: a sessão fica parada, e as novas mensagens esperam até você aumentar o limite ou removê-lo.

```mermaid
flowchart TD
  A[A sessão passa por um ponto de controle] --> B[O turno faz uma pausa e um cartão pergunta]
  B --> C[Continuar]
  B --> D[Dobrar o limite]
  B --> E[Mudar para o nível mais barato seguinte]
  B --> F[Parar]
  C --> G[O agente segue em frente]
  D --> G
  E --> G
  F --> H[A sessão fica parada até você aumentar ou remover o limite]
```

Responda no cartão na conversa, na [Caixa de entrada](/guide/inbox), nos botões da notificação ou em um app de chat que você tenha vinculado (Telegram, Discord e Slack mostram os quatro botões; a notificação push do celular mostra **Continuar** e **Parar**, e o restante espera no app). Uma mensagem que você enviar à sessão no lugar disso conta como **Continuar**, e o cartão some.

Cada ponto de controle pergunta uma vez. Se um salto passar por dois pontos de controle, você recebe um só cartão. Se você mudar o limite ou os pontos de controle depois, os que já ficaram para trás do valor gasto não perguntam de novo. A barra acima da caixa de mensagem mostra os pontos de controle como marcas, e “Em pausa: perguntando” enquanto um cartão espera.

As sessões que rodam sozinhas (subagentes do Hydor, tarefas agendadas, apps) não têm pontos de controle, a menos que você os defina, porque não haveria ninguém para responder; elas param no próprio limite, como antes.

### Uma parte da janela do seu plano

Em um plano (Claude, ChatGPT, Grok ou Google), um ponto de controle também pode ser uma parte da janela de uso do plano: digite “w30” e a sessão pergunta assim que usar 30% da sua janela de 5 horas, por exemplo.

- A caixa de diálogo diz quanto dela esta sessão usou e em quanto a janela inteira está.
- O Hydor conta o aumento enquanto a sessão trabalha, mas a janela é um número só para toda a sua conta, então outras sessões que rodam ao mesmo tempo se somam a ela.
- Quando o uso do plano não pode ser lido, o ponto de controle aparece como não medido e nunca pergunta.

## Orçamentos diários e mensais

Um orçamento é um limite para todas as suas sessões: em [Configurações → Uso → Orçamentos](/settings?s=usage) há um **Orçamento diário** (recomeça à meia-noite) e um **Orçamento mensal** (recomeça no primeiro dia do mês), ambos no fuso horário do seu computador e a preços de API, contando todas as sessões e subagentes. Deixe um deles vazio para não ter orçamento.

![Configurações → Uso → Orçamentos: o orçamento diário e o mensal com o que já foi gasto, os pontos de controle e o que acontece no limite](images/usage-budgets.webp)

Cada orçamento tem:

- **Pontos de controle** (**Pontos de controle diários**, **Pontos de controle mensais**): partes ou valores do orçamento, por padrão 50% e 80%. Um ponto de controle coloca um cartão na [Caixa de entrada](/guide/inbox) e envia uma notificação; ele nunca interrompe uma interação em andamento.
  - As respostas do cartão são **Continuar**, **Aumentar o orçamento de hoje para …** (só para este período: ele dobra), **Mover sessões para modelos Rápido** (ou o nível que você escolheu) e **Parar novas interações**.
- **No limite diário** / **No limite mensal**: o que acontece quando o orçamento se esgota.
  - **Parar novas interações**: as interações em andamento terminam; as novas mensagens esperam até o período acabar ou até você aumentar o orçamento.
  - **Perguntar**: um cartão na Caixa de entrada pergunta o que fazer, e as novas mensagens esperam pela sua resposta.
  - **Mudar para um modelo mais barato**: cada sessão continua, na próxima mensagem, em um nível mais barato. **Modelo mais barato para o limite diário** (e **…limite mensal**) escolhe o nível: Rápido por padrão.
- A página mostra o que já foi gasto no período e o que resta.

**Continuar** deixa todas as sessões seguirem até o fim do período. Quando começa um novo dia ou mês, o gasto volta a contar do zero e o orçamento fica aberto de novo. Mudar o valor, os pontos de controle ou a ação de um orçamento também o reabre para o período atual.

## A aba Arena

A aba **Arena** (`/arena`) mostra quais modelos vencem nas suas próprias tarefas. Na página inicial, **Opções** → **Arena** envia o seu prompt também para um ou dois outros modelos; você fica com a melhor resposta.

A aba classifica os modelos por uma pontuação (uma pontuação Elo, começando em 1000) sobre as disputas que você decidiu, com a frequência com que cada um foi escolhido e sua taxa de vitórias, e lista as disputas recentes, decididas ou ainda em aberto. Veja [Pesquisa aprofundada, segundas opiniões e vários agentes](/guide/research).

## Posso zerar os números?

Quando você limpa a seleção de uma hora ou de um dia, os dados são mantidos. Não há botão para apagar toda a atividade. Se você escolher **Excluir sessão** no menu de uma sessão, os números dela deixam de aparecer em **Uso** e **Atividade**. As sessões excluídas por inatividade mantêm seus números. O provedor renova os limites do plano conforme o calendário dele. Você também pode usar uma [redefinição de limite](#use-a-limit-reset).

## Pergunte a um agente

- “Como encontro minha conta de trabalho do Codex e vejo quantos tokens usei por dia?”
- “Mudei de plano no Codex. Como atualizo essa informação no Hydor?”
- "Quanto do meu plano do Grok ainda resta esta semana?"
- "Quanto do meu plano do Antigravity CLI ainda resta, e quando ele é zerado?"
- "Ative a retomada de sessões após os limites de uso."
- "Continue minha sessão “Refatorar autenticação” quando o limite do Codex for zerado."
- “Meus créditos do ChatGPT cobrem uma sessão do Codex que continua com uma chave de API da OpenAI?”
- “Troquei o Codex pelo Antigravity CLI. Quanto cada programa consumiu hoje?”
- “Qual dos últimos 7 dias teve o maior custo pelos preços da API? Detalhe o custo por projeto.”
- “Mostre os tokens de entrada em cache por modelo nos últimos 30 dias e indique quais modelos estão sem preço conhecido.”
- "Quanto o trabalho do mês passado teria custado a preços de API, por modelo?"
- "Quanto cada um dos meus projetos custou a preços de API neste mês, e com quais modelos?"
- "Como esta semana se compara com a semana passada até agora?"
- "Quantas horas os agentes trabalharam esta semana, e quanto trabalho cada um dos meus prompts rendeu?"
- "Qual projeto consumiu mais tempo de agente neste mês?"
- "Quantos pull requests foram integrados neste mês, e quanto tempo levaram?"
- "Por que a linha Hoje na minha página inicial mostra US$ 3,10 se eu estou em um plano?"
- "Conte meus modelos do Ollama como gratuitos nas estimativas de custo."
- "Quanto o Custom fez neste mês, e com quais modelos?"
- "Exclua as sessões após dois anos de inatividade, em vez de um."
- "Mostre meu uso e meus custos do OpenRouter sem eu informar preços de modelos."
- "Coloque um limite de gastos de US$ 5 nesta sessão e me pergunte em 30%, 60% e 90%."
- "Pergunte-me quando esta sessão tiver usado 30% da minha janela de 5 horas do Claude."
- "Defina um orçamento diário de US$ 20 para todas as minhas sessões e mude todas para Rápido quando ele acabar."
- "Defina um orçamento mensal de US$ 300 que me pergunte em 50% e 80%."
- "Quanto do orçamento de hoje eu já gastei?"
