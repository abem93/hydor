# すべての設定

設定のすべてのセクションとその内容を、アプリに表示される順に並べ、それぞれの場所と、このガイドの説明部分へのリンクを付けています。何がどこで設定できるかを探すときに使ってください。使い方は各トピックで説明しています。

## 設定の構成

アイコンバーから**設定**を開きます。パソコンでは、設定の左側にライブラリと同じような列があり、すべてのセクションが3つの見出しの下に1つのリストで並んでいます。**アプリ**（アプリそのもの）、**エージェント**（エージェントと、エージェントが読むもの）、**機能**（アプリがすべてのエージェントに加える機能：検索、ブラウザ、メモリなど）です。セクションをクリックすると、そのタイトルの下にページいっぱいに表示されます。**サイドバーを隠す**（Ctrl+B）で列を隠し、タイトルの先頭にある**サイドバーを表示**で元に戻せます。スマートフォンでは、設定のすべてのセクションが1つのリストに表示されます。タップして開き、上部の矢印で戻ります。

オプションの場所を知らなくてもかまいません。検索ボックス（Ctrl+K、Macでは⌘K）に「ダークモード」や「通知」のように探しているものを入力して選ぶと、アプリが正しいセクションを開き、そのオプションを示します。どのエージェントにも設定の変更を頼めます（[エージェントにアプリを操作してもらう](/guide/ask-agents)）。

## アプリ

### 一般

[設定 → 一般](/settings?s=general)：テーマと、エージェントの作業中のEnterの動作。詳しくは[外観、言語、アップデート](/guide/app)。

- [**外観**](/settings?s=general&find=Appearance)：ダーク、ライト、デバイスに合わせる、または専用のテーマ。
- [**新しいテーマ**](/settings?s=general&find=New%20theme)：いずれかを元に自分用のテーマを作成。
- [**インポート**](/settings?s=general&find=Import)：共有されたテーマを追加。
- [**言語**](/settings?s=general&find=Language)：アプリの表示言語と、エージェントが書く言語。
- [**動き**](/settings?s=general&find=Motion)：アプリの動きの量：フル、控えめ（ページやウィンドウを開くときにスライドやフェードをしない）、またはなし。
- [**文字サイズ**](/settings?s=general&find=Text%20size)：この端末でのメッセージ、ヘルプページ、入力ボックスの文字の大きさ：標準、大、特大。
- [**エージェントの作業中に送信**](/settings?s=general&find=Sending%20while%20an%20agent%20works)：Enterで実行中のターンに加わるか、終わるまで待ちます。
- [**ターミナルのサジェスト**](/settings?s=general&find=Terminal%20suggestions)：ターミナルでカーソルの後ろに表示されるグレーの入力候補。
- [**アクティブでスケジュール実行を非表示**](/settings?s=general&find=Hide%20scheduled%20runs%20in%20Active)：予定された実行は「アクティブ」でのみ非表示にし、プロジェクトまたは日付のグループには残します。
- [**技術的な詳細**](/settings?s=general&find=Technical%20details)：Webアプリをわかりやすい言葉で表示するか、ファイル、コマンド、ログも表示するか。
- [**使用量の上限後に再開**](/settings?s=general&find=Resume%20after%20usage%20limits)：プランの上限がリセットされた1分後にセッションを続行します。
- [**タイトルルール**](/settings?s=general&find=Title%20rules)：新しいセッションの名前の付け方を言葉でルール化します：先頭に日付、チケット番号、言語など。
- [**非アクティブなセッションを削除**](/settings?s=general&find=Delete%20inactive%20sessions)：1年間、または選んだ期間、誰も使っていないセッションを削除します。それまではすべての会話が保持されます。
- [**セッションごとに制限**](/settings?s=general&find=Limit%20each%20session)：1つのセッションのプログラムが使えるメモリとプロセッサの上限。
- [**このコンピューターの起動時に開始**](/settings?s=general&find=Start%20when%20this%20computer%20starts)：コンピューターの起動時にアプリを起動します。
- [**コンピューターをスリープさせない**](/settings?s=general&find=Keep%20the%20computer%20awake)：デスクトップアプリで、エージェントの作業中とスケジュールタスクの前に、コンピューターが自動でスリープしないようにします。
- [**クイック質問のショートカット**](/settings?s=general&find=Quick%20ask%20shortcut)：デスクトップアプリで、どのアプリからでもエージェントに質問できる小さなウィンドウを開くショートカットです。クリップボード、スクリーンショット、選択中のファイルを一緒に送れます。
- [**自動で更新**](/settings?s=general&find=Update%20automatically)：新しいバージョンを自動でインストールします：デスクトップアプリは公開後すぐに（1分前に通知）、gitのコピーはしばらく使っていないときに。Tauri はレビュー済みのフォークのビルドを使用します。
- [**Lean（証明チェッカー）**](/settings?s=general&find=Lean%20%28proof%20checker%29)：エージェントが数学の証明をチェックできるようになります。Leanが受理した証明は正しい証明です。
- [**Mathlibを追加**](/settings?s=general&find=Add%20Mathlib)：多くの数学で必要になるライブラリをLeanに追加。
- [**ツアーを始める**](/settings?s=general&find=Take%20the%20tour)：アプリの各部分の機能を確認。
- [**ヒント**](/settings?s=general&find=Tips)：ウェルカムツアーの後、アプリの各部分に初めて来たときにその部分を案内します。
- [**スターターアイデア**](/settings?s=general&find=Starter%20ideas)：スタートページの空のメッセージ欄の下に表示する例、アプリ、自動化。
- [**今すぐ確認**](/settings?s=general&find=Check%20now)：今すぐ新しいバージョンを確認。

### 通知

[設定 → 通知](/settings?s=notifications)：セッションが完了したとき、失敗したとき、回答が必要なとき。詳しくは[受信トレイと通知](/guide/inbox)。

- [**この端末に通知**](/settings?s=notifications&find=Notify%20this%20device)：セッションの完了、失敗、回答待ちをお知らせします。アプリを閉じていても届きます。
- [**音声**](/settings?s=notifications&find=Sound)：アプリを開いている間、通知のたびに短いチャイムを鳴らします。
- [**テストを送信**](/settings?s=notifications&find=Send%20a%20test)：このデバイスに今すぐ通知を送信。
- [**復習するカード**](/settings?s=notifications&find=Cards%20to%20review)：スタディページに5枚以上のカードがたまっているとき、指定した時刻に1日1回通知します。
- [**リマインダーの時刻**](/settings?s=notifications&find=Reminder%20hour)：カードのリマインダーを届ける時刻。
- [**1日の新しいカード**](/settings?s=notifications&find=New%20cards%20a%20day)：スタディページで1日に表示する新しいカードの上限。

### スマートフォンで使う

[設定 → スマートフォンで使う](/settings?s=phone)：Tailscaleで非公開のまま自分のスマートフォンでアプリを開き、通知もそこで受け取ります。詳しくは[スマートフォン、他のマシン、共有](/guide/devices)。

- [**自分の端末に公開**](/settings?s=phone&find=Serve%20it%20on%20my%20devices)：アプリをHTTPSで公開します。公開先はTailscaleアカウントにサインインしているデバイスのみで、公開インターネットには出しません。
- [**このコンピューターのTailscale**](/settings?s=phone&find=Tailscale%20on%20this%20computer)：ここでTailscaleがインストールされ、サインインしているか。tailnet上でのこのコンピューターの名前。
- [**スマートフォンで開く**](/settings?s=phone&find=Open%20it%20on%20your%20phone)：スマートフォンのカメラで読み取れるアプリのアドレスのQRコードと、スマートフォンでの手順。
- [**公開を停止**](/settings?s=phone&find=Stop%20serving)：アプリをtailnetから外し、「自分のデバイスで公開」で行った設定を完全に元に戻します。
- [**ホーム画面に追加**](/settings?s=phone&find=Add%20to%20Home%20Screen)：スマートフォンで：専用アイコンでフルスクリーンのHydor。iPhoneの通知にはこれが必要です。

### チャットアプリ

[設定 → チャットアプリ](/settings?s=chat)：Telegram、Discord、Slack、Matrixからエージェントと会話：セッションの開始、写真・ファイル・音声メッセージの送信、返信の受け取り、質問への回答ができます。詳しくは[スマートフォン、他のマシン、共有](/guide/devices)。

- [**Telegram**](/settings?s=chat&find=Telegram)：@BotFatherで作成した専用のTelegramボット。チャットがこのボットと会話します。
- [**Discord**](/settings?s=chat&find=Discord)：Developer Portalで作成した専用のDiscordボット。チャットがこのボットと会話します。
- [**Slack**](/settings?s=chat&find=Slack)：マニフェストから作成した専用のSlackアプリ。チャットがこのアプリと会話します。
- [**Matrix**](/settings?s=chat&find=Matrix)：ご自分のSynapse（または別のホームサーバー）上の専用Matrixユーザー。ルームがこのユーザーと会話します。
- [**チャットをリンク**](/settings?s=chat&find=Link%20a%20chat)：1回だけ使えるコードで、Telegram、Discord、Slack、Matrixのチャットからエージェントを使えるようにします。
- [**ボットをサーバーに追加**](/settings?s=chat&find=Add%20the%20bot%20to%20a%20server)：必要な権限を付けて、Discordボットを自分のサーバーに追加するリンク。
- [**マニフェストをコピー**](/settings?s=chat&find=Copy%20manifest)：ソケットモードと必要なスコープを含むSlackアプリのマニフェスト。アプリの作成時に貼り付けます。
- [**新しいセッションで使うもの**](/settings?s=chat&find=New%20sessions%20use)：チャットがどのセッションにも属していないときに、チャットのメッセージが開始するエージェント。
- [**新しいセッションのエージェント**](/settings?s=chat&find=New%20sessions%20as)：チャットから新しいセッションを開始するときに使うエージェント。チャットで/asを使うと別のエージェントを選べます。
- [**すべてのセッションからの通知**](/settings?s=chat&find=Notices%20from%20every%20session)：チャットが開始したセッションだけでなく、すべてのセッションの通知をチャットに表示。

### パスワード

[設定 → パスワード](/settings?s=security)：ブラウザやスマートフォン用のパスワードと、サインアウト。詳しくは[外観、言語、アップデート](/guide/app)。

- [**パスワードを決めてください**](/settings?s=security&find=Choose%20a%20password)：パスワードを決めるまでは、デスクトップアプリでのみHydorを開けます。
- [**パスワードを変更**](/settings?s=security&find=Change%20password)：変更すると、他のすべてのブラウザがサインアウトされます。デスクトップアプリでは現在のパスワードは不要です。
- [**このブラウザをサインアウト**](/settings?s=security&find=Sign%20out%20of%20this%20browser)：戻るにはパスワードが必要です。

### ユーザー

[設定 → ユーザー](/settings?s=users)：このHydorを使う人のアカウント、ロール、権限、月間AI予算。詳しくは[外観、言語、アップデート](/guide/app)。

- [**ユーザーを追加**](/settings?s=users&find=Add%20user)：ユーザー名、パスワード、ロールを設定して、誰かのアカウントを作成します。
- [**ロールと機能を編集**](/settings?s=users&find=Edit%20role%20%26%20capabilities)：その人に許可されている操作です。ロール、プロジェクトの作成、エージェントの使用、コマンドの実行などがあります。
- [**月間AI予算（USD）**](/settings?s=users&find=Monthly%20AI%20budget%20%28USD%29)：その人のエージェントが1か月に使える上限額です。
- [**付与を管理**](/settings?s=users&find=Manage%20grants)：その人に付与されたプロジェクト、ページ、ファイル、フォルダ、セッションと、それぞれで許可されている操作です。
- [**パスワードをリセット**](/settings?s=users&find=Reset%20password)：メンバーのアカウントの新しいパスワードです。すべての場所でサインアウトされます。
- [**アカウントを無効にする**](/settings?s=users&find=Disable%20account)：アカウントを削除せずに、サインインできないようにします。
- [**ユーザーを削除**](/settings?s=users&find=Delete%20user)：アカウント、サインイン、付与された権限を削除します。プロジェクトとファイルは残ります。

### 署名

[設定 → 署名](/settings?s=signatures)：署名するドキュメント用に、一度描いた署名とイニシャルを暗号化して保管します。詳しくは[ページ、ドキュメント、画像](/guide/library)。

- [**新しい署名**](/settings?s=signatures&find=New%20signature)：署名またはイニシャルを描く、入力する、アップロードする。

### ソース管理

[設定 → ソース管理](/settings?s=scm)：プルリクエストを開くためのGitHubとGiteaのアカウント。詳しくは[スマートフォン、他のマシン、共有](/guide/devices)。

- [**アカウントを追加**](/settings?s=scm&find=Add%20an%20account)：プルリクエストを開くためのアカウント。

### ほかのエージェントを接続

[設定 → ほかのエージェントを接続](/settings?s=connect)：MCPを通じて、外部エージェントにセッションへのアクセスか、1つのプロジェクトのメモリへの読み取り専用アクセスを許可します。詳しくは[スマートフォン、他のマシン、共有](/guide/devices)。

- [**新しいトークン**](/settings?s=connect&find=New%20token)：トークンごとに、セッションへのアクセスか、1つのプロジェクトのメモリへの読み取り専用アクセスを選択します。
- [**できること**](/settings?s=connect&find=What%20they%20can%20do)：トークンを持つエージェントが使えるツール。

### マシン

[設定 → マシン](/settings?s=machines)：Hydorが動くほかのマシン（ここから使う用）と、このマシンへのアクセス。詳しくは[スマートフォン、他のマシン、共有](/guide/devices)。

- [**マシンを追加**](/settings?s=machines&find=Add%20a%20machine)：ここから使う、Hydorが動いている別のマシン。
- [**このマシンを使うマシン**](/settings?s=machines&find=Machines%20that%20use%20this%20one)：現在このマシンに接続中のマシンです。このマシンを開けるようにリクエストできます。
- [**ほかのマシンからのアクセス**](/settings?s=machines&find=Access%20from%20other%20machines)：他のマシンがこのマシンに接続するためのトークン。

## エージェント

### アカウント

[設定 → アカウント](/settings?s=accounts)：Claude、ChatGPT、Grok、Google AI（Gemini）のサブスクリプションを連携します。詳しくは[エージェント、アカウント、モデル](/guide/agents-models)。

- [**アカウント**](/settings?s=accounts&find=Accounts)：セッションで使うClaude、ChatGPT、Grok、Google AIのプランと、追加したアカウント。
- [**環境変数**](/settings?s=accounts&find=Environment%20variables)：アカウントのプログラムが起動時に使うNAME=value形式の行です。Codexがネットワークに接続するために必要なプロキシなどに使います。
- [**上限時にアカウントを切り替え**](/settings?s=accounts&find=Switch%20accounts%20at%20a%20limit)：新しいセッションは使用量の残りが最も多いアカウントで始まります。使用量が上限に達したアカウントやサインアウトしたアカウントのセッションは、別のアカウントで続行されます。
- [**上限時にAPIクレジットを使う**](/settings?s=accounts&find=Use%20API%20credit%20at%20a%20limit)：Claude CodeまたはCodexのアカウントが使用上限に達した場合、保存済みのAPIキーでセッションを続行できます。APIの利用料金は別途請求されます。
- [**エージェントプログラム**](/settings?s=accounts&find=Agent%20programs)：Grok Buildを含め、どのエージェントプログラムがインストールされているか。他のプログラムのインストール。
- [**自動で更新**](/settings?s=accounts&find=Update%20automatically)：Claude Code、Codex、その他のエージェントプログラムを常に最新バージョンに保ちます。

### その他のエージェント

[設定 → その他のエージェント](/settings?s=agents)：Gemini CLI、Antigravity CLI、Grok Build、OpenCode、Gooseなど、ACPに対応したエージェント。詳しくは[エージェント、アカウント、モデル](/guide/agents-models)。

- [**自分のエージェント**](/settings?s=agents&find=Your%20agents)：Claude CodeやCodexと並んで表示されるエージェント。
- [**自分で追加**](/settings?s=agents&find=Add%20your%20own)：ACPに対応したエージェントを、コマンドで追加。
- [**ACPに対応したエージェント**](/settings?s=agents&find=Agents%20that%20speak%20ACP)：Gemini CLI、Antigravity CLI、OpenCode、Qwen Code、Goose、Grok Buildを追加できます。

### エージェントをチェック

[設定 → エージェントをチェック](/settings?s=agentchecks)：すべてのエージェントプログラムに同じ短いチェックを実行し、Hydorの想定と異なる点を確認します。毎週の実行も可能です。詳しくは[エージェント、アカウント、モデル](/guide/agents-models)。

- [**エージェントをチェック**](/settings?s=agentchecks&find=Check%20your%20agents)：すべてのエージェントプログラムに同じ短いチェックを実行し、動作をHydorの想定と比較します。
- [**実行前に見るこの実行のコスト**](/settings?s=agentchecks&find=What%20this%20run%20costs%2C%20before%20it%20starts)：実行前に表示される、各プログラムを最安モデルで動かしたときのモデル呼び出し数、トークン数、金額。
- [**チェックを実行**](/settings?s=agentchecks&find=Run%20the%20checks)：上でチェックを入れたプログラムのチェックを開始し、求めに応じて停止します。
- [**結果**](/settings?s=agentchecks&find=Result)：各プログラムが各チェックで行った結果の表。Hydorの想定と異なる点にはすべて印が付きます。
- [**毎週**](/settings?s=agentchecks&find=Every%20week)：毎週自動でチェックを実行し、変更点を受信トレイに知らせます。
- [**毎週チェック**](/settings?s=agentchecks&find=Check%20every%20week)：週に1回、自動でチェックを実行します。
- [**曜日と時刻**](/settings?s=agentchecks&find=Day%20and%20time)：毎週の実行を開始するタイミング。
- [**プログラムが更新されたときのみ**](/settings?s=agentchecks&find=Only%20after%20a%20program%20updates)：プログラムにもHydorにも新しいバージョンがない週はスキップします。
- [**除外**](/settings?s=agentchecks&find=Leave%20out)：毎週の実行とボタンの対象外にするプログラム。
- [**以前の実行**](/settings?s=agentchecks&find=Earlier%20runs)：前回より前の実行。それぞれ表として開けます。

### モデル

[設定 → モデル](/settings?s=models)：アプリ独自のエージェントCustom用のモデル：Claude、ChatGPT、Grokのプラン、このコンピューター上のモデル、クラウドのOpenRouterなどのプロバイダー。詳しくは[エージェント、アカウント、モデル](/guide/agents-models)。

- [**補助モデル**](/settings?s=models&find=Helper%20model)：セッションとは別の、小さな作業用のモデル。
- [**ティア**](/settings?s=models&find=Tiers)：各プログラムで高速、標準、最高、最大が指すモデル：セッションは最高または最大で進行し、サブエージェントは標準と高速を使います。
- [**サブエージェントを主導**](/settings?s=models&find=Lead%20with%20subagents)：セッションの主エージェントが計画を立て、明確な部分をより低いティアのサブエージェントに任せ、その成果を確認します。
- [**難問には最大**](/settings?s=models&find=Max%20for%20hard%20problems)：自動の主エージェントは、最高では手に負えない難しい問題だと分かると、自分で最大に切り替えることがあります。
- [**契約中のサブスクリプション**](/settings?s=models&find=Your%20subscriptions)：Claude、ChatGPT、Grokの各プランのモデル。CustomがClaude Code、Codex、Grok Build経由で使えます。
- [**このマシン上**](/settings?s=models&find=On%20this%20machine)：ここにインストールされているモデルとそのダウンロード。
- [**Hugging Faceからモデルを追加**](/settings?s=models&find=Add%20a%20model%20from%20Hugging%20Face)：このコンピューター向けのおすすめ、または検索して、ここでの動作を確認し、インストールします。
- [**OpenRouter**](/settings?s=models&find=OpenRouter)：OpenRouter経由のモデル（自分のキーを使用）。
- [**ランタイムとエンドポイント**](/settings?s=models&find=Runtimes%20and%20endpoints)：Ollama、vLLM、その他のOpenAI互換エンドポイント。
- [**プロキシ（任意）**](/settings?s=models&find=Proxy%20%28optional%29)：OpenAI互換エンドポイントのリクエストを経由させるプロキシ。
- [**Hugging Faceトークン**](/settings?s=models&find=Hugging%20Face%20token)：制限付きまたは非公開のモデル専用。

### エージェントガイドライン

[設定 → エージェントガイドライン](/settings?s=guidelines)：すべてのエージェントが従う内容：すべてのセッション、プロジェクト、または1つのセッションで。詳しくは[エージェントガイドライン](/guide/guidelines)。

- [**すべてのセッション用**](/settings?s=guidelines&find=For%20every%20session)：すべてのセッションで、すべてのエージェントが従う内容。
- [**プロジェクト用**](/settings?s=guidelines&find=For%20a%20project)：プロジェクト内のセッションが従うガイドライン。
- [**1つのセッション用**](/settings?s=guidelines&find=For%20one%20session)：スタートページまたはセッションのメニューから設定する、1つのセッションのガイドライン。
- [**指示ファイル**](/settings?s=guidelines&find=Instruction%20files)：Claude CodeとCodexが自動で読むCLAUDE.mdとAGENTS.md。

### MCPサーバー

[設定 → MCPサーバー](/settings?s=mcp)：エージェントが呼び出せるツール。詳しくは[接続済みアプリ、キー、ツール](/guide/connections)。

- [**サーバーを追加**](/settings?s=mcp&find=Add%20server)：Claude Code、Codex、Custom向けのツールサーバー。
- [**接続を確認**](/settings?s=mcp&find=Check%20connections)：各MCPサーバーが応答するかを確認。

### スキル

[設定 → スキル](/settings?s=skills)：タスクに必要なときにエージェントが読み込む手順書：組み込み、自作、プラグイン由来、エージェント独自のもの。詳しくは[スキル](/guide/skills)。

- [**新しいスキル**](/settings?s=skills&find=New%20skill)：すべてのエージェント、またはClaude CodeかCodexだけに向けたスキルを書く。
- [**組み込み**](/settings?s=skills&find=Built%20in)：アプリに付属するスキル。
- [**自分用**](/settings?s=skills&find=Yours)：自分で書いたスキル、またはエージェントが提案して承認したスキル。
- [**プラグインから**](/settings?s=skills&find=From%20plugins)：プラグインが提供するスキル。
- [**Claude CodeとCodex**](/settings?s=skills&find=Claude%20Code%20and%20Codex)：エージェント専用のスキル（そのエージェントだけが使えます）。
- [**合うスキルを提案**](/settings?s=skills&find=Suggest%20skills%20that%20fit)：新しいセッションのエージェントが、最初のメッセージに合うスキルを知ることができます。
- [**キーワードでスキルを呼び出す**](/settings?s=skills&find=Bring%20skills%20in%20by%20keywords)：メッセージ内のキーワードでスキルが自動で読み込まれます。
- [**自分用のバージョンを作る**](/settings?s=skills&find=Make%20my%20own%20version)：組み込みスキルを変更：変更したバージョンが置き換わります。

### プラグイン

[設定 → プラグイン](/settings?s=plugins)：すべてのエージェントにスキル、ツール、指示を加える追加機能。詳しくは[接続済みアプリ、キー、ツール](/guide/connections)。

- [**自分のプラグイン**](/settings?s=plugins&find=Your%20plugins)：追加したプラグイン（すべてのエージェントでオンまたはオフ）。
- [**アプリに付属**](/settings?s=plugins&find=Come%20with%20the%20app)：アプリに付属する、追加可能なプラグイン。
- [**プラグインを作成**](/settings?s=plugins&find=Make%20a%20plugin)：独自のスキル、ツール、指示、ファイルをプラグインとしてまとめる。
- [**リンクから**](/settings?s=plugins&find=From%20a%20link)：GitHubなどのGitアドレスからプラグインを追加。
- [**.zipファイルから**](/settings?s=plugins&find=From%20a%20.zip%20file)：.zipにまとめられたプラグインを追加。
- [**.zipにまとめる**](/settings?s=plugins&find=Pack%20into%20a%20.zip)：共有できる1ファイルのプラグイン。
- [**Claude Code**](/settings?s=plugins&find=Claude%20Code)：Claude Code独自のプラグインとマーケットプレイス。
- [**Codex**](/settings?s=plugins&find=Codex)：Codex独自のプラグインとマーケットプレイス。

### スケジュールタスク

[設定 → スケジュールタスク](/settings?s=tasks)：スケジュール、1回限り、Webhookの呼び出しなどで、自動的に始まるエージェントの作業。詳しくは[スケジュールタスク](/guide/tasks)。

- [**新しいタスク**](/settings?s=tasks&find=New%20task)：自動で始まるエージェントの作業。
- [**週表示**](/settings?s=tasks&find=Week%20view)：自動で実行されるものすべてを週単位で表示：実行済みのものと次の実行。
- [**例から始める**](/settings?s=tasks&find=Start%20from%20an%20example)：すぐに使えるスケジュールタスク。
- [**朝のブリーフ**](/settings?s=tasks&find=Morning%20brief)：すぐ使えるスケジュールタスク。
- [**トピックのニュース**](/settings?s=tasks&find=News%20on%20a%20topic)：すぐ使えるスケジュールタスク。
- [**価格ウォッチ**](/settings?s=tasks&find=Price%20watch)：すぐ使えるスケジュールタスク。
- [**ページ変更アラート**](/settings?s=tasks&find=Page%20change%20alert)：すぐ使えるスケジュールタスク。
- [**フォルダからの週次レポート**](/settings?s=tasks&find=Weekly%20report%20from%20a%20folder)：すぐ使えるスケジュールタスク。
- [**受信トレイダイジェスト**](/settings?s=tasks&find=Inbox%20digest)：すぐ使えるスケジュールタスク。
- [**習慣のチェックイン**](/settings?s=tasks&find=Habit%20check-in)：すぐ使えるスケジュールタスク。
- [**新しいリリース**](/settings?s=tasks&find=New%20releases)：すぐ使えるスケジュールタスク。
- [**サイト稼働チェック**](/settings?s=tasks&find=Site%20up%20check)：すぐ使えるスケジュールタスク。
- [**ディスク容量アラート**](/settings?s=tasks&find=Disk%20space%20alert)：すぐ使えるスケジュールタスク。
- [**新しいプルリクエストをレビュー**](/settings?s=tasks&find=Review%20new%20pull%20requests)：すぐ使えるスケジュールタスク。
- [**CIドクター**](/settings?s=tasks&find=CI%20doctor)：すぐ使えるスケジュールタスク。
- [**Issueトリアージ**](/settings?s=tasks&find=Issue%20triage)：すぐ使えるスケジュールタスク。
- [**新しいIssueを修正**](/settings?s=tasks&find=Fix%20new%20issues)：すぐ使えるスケジュールタスク。
- [**依存関係ガーデナー**](/settings?s=tasks&find=Dependency%20gardener)：すぐ使えるスケジュールタスク。
- [**インシデント初動対応**](/settings?s=tasks&find=Incident%20first%20responder)：すぐ使えるスケジュールタスク。
- [**フォルダ内の新しいファイル**](/settings?s=tasks&find=New%20files%20in%20a%20folder)：すぐ使えるスケジュールタスク。
- [**リマインダー**](/settings?s=tasks&find=Reminder)：すぐ使えるスケジュールタスク。

## 機能

### 検索

[設定 → 検索](/settings?s=search)：エージェントのWeb検索の仕組み：Naget Searchとその他のプロバイダ。詳しくは[検索とブラウザ](/guide/web)。

- [**プロバイダ**](/settings?s=search&find=Providers)：エージェントが使う検索プロバイダと、その順序。
- [**Naget検索**](/settings?s=search&find=Naget%20Search)：アプリ独自のウェブ検索。
- [**SearXNG**](/settings?s=search&find=SearXNG)：自分で動かす検索エンジン。
- [**Brave Search**](/settings?s=search&find=Brave%20Search)：Braveのキーでウェブ検索。
- [**DuckDuckGo**](/settings?s=search&find=DuckDuckGo)：キーなしでウェブ検索。
- [**1回の検索あたりの結果数**](/settings?s=search&find=Results%20per%20search)：検索で表示する結果の数。

### ブラウザ

[設定 → ブラウザ](/settings?s=browser)：エージェントが使うウェブブラウザ。様子を見たり、操作を引き継いだりできます。詳しくは[検索とブラウザ](/guide/web)。

- [**エージェント用のブラウザ**](/settings?s=browser&find=A%20browser%20for%20agents)：エージェントがサイトを開き、クリックし、入力し、ページを読みます。
- [**Chromium**](/settings?s=browser&find=Chromium)：ブラウザが使うChromium。
- [**ウィンドウを表示**](/settings?s=browser&find=Show%20a%20window)：ブラウザを見えるウィンドウで実行。
- [**ページがこのマシンとそのネットワークに届かないようにする**](/settings?s=browser&find=Keep%20pages%20off%20this%20machine%20and%20its%20network)：このコンピューターとそのネットワーク上のサイトにはアクセスできません。
- [**画像を認識できるモデル向けのスクリーンショット**](/settings?s=browser&find=Screenshots%20for%20models%20that%20see%20images)：画像を認識できるモデルには、ページのスクリーンショットが渡されます。
- [**サイト**](/settings?s=browser&find=Sites)：これらのサイトのみ、またはこれらのサイトは常に除外。
- [**プロファイル**](/settings?s=browser&find=Profiles)：ブラウザ用の別々のサインイン。
- [**ログイン済みのサイトでの送信前に確認**](/settings?s=browser&find=Ask%20before%20sending%20on%20signed-in%20sites)：ログイン済みのサイトで、エージェントが送信、投稿、削除、送金を行う前。
- [**既定のブラウザ**](/settings?s=browser&find=Default%20browser)：Hydorがコンピューターの既定のブラウザかどうか。メールや他のアプリのリンクをここのタブで開けます。「既定にする」（デスクトップアプリ）から設定できます。
- [**ブックマーク**](/settings?s=browser&find=Bookmarks)：自分のものと、このコンピューターの他のブラウザのものを統合。
- [**拡張機能**](/settings?s=browser&find=Extensions)：Chrome拡張機能（デスクトップアプリ）。
- [**パスワード**](/settings?s=browser&find=Passwords)：自分のブラウジング用に保管庫に保存されたサインイン情報です。検索、表示、コピー、編集、インポート、漏洩の確認ができます。
- [**パスワードの保存を提案**](/settings?s=browser&find=Offer%20to%20save%20passwords)：サイトでサインインすると、ページの上のバーで保存するか確認します。
- [**強力なパスワードを提案**](/settings?s=browser&find=Offer%20a%20strong%20password)：新規登録フォームでは、アドレスバーの「パスワード」チップがパスワードを提案します。
- [**ページの内容を記憶**](/settings?s=browser&find=Remember%20what%20pages%20say)：読んだページの文章をこのコンピューターに保存し（最初はオフ）、アドレスバーや検索ボックスで、ページの内容から探せるようにします。メール、銀行、健康などに関するページは保存されません。サイトの鍵アイコンには専用のスイッチがあります。
- [**パスキー**](/settings?s=browser&find=Passkeys)：ここでパスキーに使えるもの：セキュリティキー、Windows Hello。Touch IDはオフです。
- [**保管庫のキーをシステムのキーストアに保管**](/settings?s=browser&find=Keep%20the%20vault%E2%80%99s%20key%20in%20the%20system%E2%80%99s%20key%20store)：保管庫のキーがシステムのキーストアにあるか、データベースの隣のファイルにあるか。
- [**復旧キー**](/settings?s=browser&find=Recovery%20key)：キーストアでキーが失われた場合に保管庫を開くためのファイル。
- [**ブラウザの設定**](/settings?s=browser&find=Browser%20settings)：ホームページ、検索エンジン、検索ショートカット、検索結果（非表示または優先表示するサイト、AIによる概要、スポンサー結果）、サイト調整（サイトの見た目の変更）、ページのズーム、スペルチェック、翻訳、ダークページ、未使用タブのスリープ、「論文」チップや「フォームに入力」チップを表示しないサイト、「前に見たページです」チップ（メモ、ドキュメント、ハイライトに近いページ）と一致の表示件数、広告ブロッカーとフィルターリスト、広告を許可する言語とサイト、AIチャットサイト（ChatGPT、Claude、Geminiでの「チャットを保存」と「Hydorが知っていることを追加」）、履歴と保存データの消去、ページの内容を記憶。

### コンピューターの操作

[設定 → コンピューターの操作](/settings?s=computer)：デスクトップアプリで、エージェントが画面を見て、マウスとキーボードを使います。詳しくは[検索とブラウザ](/guide/web)。

- [**コンピューターの操作**](/settings?s=computer&find=Computer%20use)：エージェントが画面を見て、あらゆるアプリでマウスとキーボードを使います（ウェブサイトはブラウザ内に限ります）。セッションごとに先に確認します。
- [**アクセシビリティ**](/settings?s=computer&find=Accessibility)：Hydorがマウスとキーボードを使うためのmacOSの権限。
- [**画面収録**](/settings?s=computer&find=Screen%20Recording)：Hydorが画面を見るためのmacOSの権限。

### メモリ

[設定 → メモリ](/settings?s=memory)：あなたやプロジェクト、各セッションについてエージェントが覚えていることと、その書き込み日時。詳しくは[メモリ](/guide/memory)。

- [**メモリ**](/settings?s=memory&find=Memory)：エージェントは過去のセッションが残した内容を踏まえて始まり、頼むとメモを保存します。
- [**Wikiメモリ**](/settings?s=memory&find=Wiki%20memory)：エージェントがプロジェクトごとにドキュメントと作業内容から保つ記事。プロジェクト自体の設定で変えない限り、すべてのプロジェクトでオンです。
- [**新しいドキュメントから学習**](/settings?s=memory&find=Learn%20from%20new%20documents)：新規および変更されたドキュメントから、補助モデルがメモリのメモを追加し、Wikiを更新します。
- [**Wikiに読み込むドキュメントの上限数**](/settings?s=memory&find=Most%20documents%20to%20read%20into%20the%20wiki)：ドキュメントがこの数を超えると、プロジェクトのWikiはピン留め、最も使われたもの、最新のものを読み込みます。エージェントはすべてを検索できます。
- [**Wikiフォルダ**](/settings?s=memory&find=Wiki%20folder)：共有Wikiの保存場所。下で設定しない限り、プロジェクトのWikiも同じ場所です。
- [**プロジェクトのWiki**](/settings?s=memory&find=Project%20wikis)：各プロジェクトのWikiの保存場所：wikiフォルダ内、または各プロジェクトのフォルダ内。
- [**各プロジェクト内のフォルダ**](/settings?s=memory&find=Folder%20inside%20each%20project)：各プロジェクトのフォルダ内で、Wikiを保存する場所。
- [**Gitの対象から外す**](/settings?s=memory&find=Leave%20it%20out%20of%20Git)：プロジェクトのwikiフォルダを.gitignoreに追加します（Gitリポジトリのみ）。
- [**意味で検索**](/settings?s=memory&find=Search%20by%20meaning)：メモやこの検索内のあらゆるものを、意味で検索します。
- [**各エージェントが最初に受け取るメモ**](/settings?s=memory&find=Notes%20each%20agent%20starts%20with)：プロフィールに加えて、質問に関係するメモを最大この件数と、残りのメモのタイトルを渡します。
- [**自動で整理**](/settings?s=memory&find=Tidy%20up%20automatically)：新しい内容が増えたあと、1日に1回ほど、同じ内容のメモを統合し、関連するメモをまとめてタイトルを付けます。
- [**会話から学習**](/settings?s=memory&find=Learn%20from%20conversations)：整理と同時に、会話から誤りと分かったメモを訂正し、未確認のものを確認し、新しい内容を少し保存します。
- [**今すぐ整理**](/settings?s=memory&find=Tidy%20up%20now)：メモリをすぐに整理します。
- [**プロフィール**](/settings?s=memory&find=Your%20profile)：セッション開始時にすべてのエージェントに渡される、ユーザーについての情報。エージェントが最新の状態に保ちます。
- [**プロフィールの長さ**](/settings?s=memory&find=Profile%20length)：プロフィールの最大語数。超えると補助モデルが短くします。
- [**メモ**](/settings?s=memory&find=Notes)：保存されているすべてのメモを場所別に表示。
- [**メモを追加**](/settings?s=memory&find=Add%20a%20note)：ユーザーやプロジェクトについて、エージェントに覚えてもらうメモを書く。
- [**削除したメモ**](/settings?s=memory&find=Deleted%20notes)：過去30日間に削除されたメモ（復元できます）。
- [**取り込む…**](/settings?s=memory&find=Bring%20in%E2%80%A6)：他のアシスタントがあなたについて把握している内容のメモと、そこで作成したスキル：Claude Code、Codex、その他のエージェント、またはChatGPTやClaudeのエクスポート。
- [**エクスポート**](/settings?s=memory&find=Export)：有効なメモを閲覧用のMarkdownか、履歴付きのJSONで書き出す。
- [**メモリのバックアップ**](/settings?s=memory&find=Memory%20backup)：1つまたはすべてのプロジェクトのメモとWikiをダウンロードまたは復元します。
- [**すべて消去…**](/settings?s=memory&find=Clear%20all%E2%80%A6)：すべてのメモとその履歴を削除します。

### サブエージェント

[設定 → サブエージェント](/settings?s=children)：エージェントが作業の一部をサブエージェントに任せたり、難しい問題にスウォームで取り組んだりします。詳しくは[ディープリサーチ、セカンドオピニオン、複数のエージェント](/guide/research)。

- [**セッションごとの同時作業数**](/settings?s=children&find=Working%20at%20once%2C%20per%20session)：1つのセッションが同時に実行するHydorサブエージェントの数。
- [**スウォームの規模**](/settings?s=children&find=Swarm%20size)：スウォームやキャンペーンのエージェントが同時に作業する数。

### ルール

[設定 → ルール](/settings?s=rules)：エージェントができること：コマンド、ファイル、アプリ、Webサイトごとに、許可、先に確認、ブロックを設定します。詳しくは[セッション](/guide/sessions)。

- [**新しいルール**](/settings?s=rules&find=New%20rule)：普段の言葉でルールを書けます。ルールとして有効になる前に、Hydorが一致する例と一致しない例を見せます。
- [**ルールをテスト**](/settings?s=rules&find=Test%20a%20rule)：コマンド、ファイル、ツール呼び出し、Webアドレスを入力すると、ルールでどう扱われるかと、その根拠となるルールがわかります。

### ゴール

[設定 → ゴール](/settings?s=goals)：新しいゴールの初期値：ラウンド数、確認する頻度、エージェント自身の選択で進めるタイミング。詳しくは[ゴール](/guide/goals)。

- [**ゴールを実行できるラウンド数**](/settings?s=goals&find=Rounds%20a%20goal%20may%20run)：新しいゴールに割り当てるラウンド数です。上限に達すると停止します。エージェントがこれより少ない数を提案した場合や、合意時に変更した場合は、そちらが優先されます。
- [**ゴールが確認する頻度**](/settings?s=goals&find=How%20much%20a%20goal%20asks%20you)：新しいゴールを、自律的に進めるか、分岐点で確認するか、毎ラウンド確認するかを選びます。
- [**自動で進めるまでの時間**](/settings?s=goals&find=Goes%20on%20with%20its%20own%20pick%20after)：新しいゴールが質問への回答を待つ時間です。この時間を過ぎると、エージェント自身の選択で進めます。0の場合は回答を待ち続けます。

### 使用量

[設定 → 使用量](/settings?s=usage)：すべてのセッションにわたる日次・月次の予算と、上限に達したときの動作。詳しくは[使用量、上限、コスト](/guide/usage)。

- [**日次予算**](/settings?s=usage&find=Daily%20budget)：すべてのセッションの合計で1日に使える上限額です（API料金で計算）。午前0時にリセットされます。
- [**日次チェックポイント**](/settings?s=usage&find=Daily%20checkpoints)：日次予算の上限前に確認するタイミングです。割合または金額で指定します。
- [**日次の上限に達したとき**](/settings?s=usage&find=At%20the%20daily%20limit)：1日の予算を使い切ったときの動作です。新しいターンを停止、確認する、または低コストのモデルに切り替えるから選べます。
- [**日次の上限用の低コストモデル**](/settings?s=usage&find=Cheaper%20model%20for%20the%20daily%20limit)：日次の上限に達したときに、低コストのモデルへ切り替える場合の移行先ティアです。
- [**月次予算**](/settings?s=usage&find=Monthly%20budget)：すべてのセッションの合計で1か月に使える上限額です（API料金で計算）。毎月1日にリセットされます。
- [**月次チェックポイント**](/settings?s=usage&find=Monthly%20checkpoints)：月次予算の上限前に確認するタイミングです。割合または金額で指定します。
- [**月次の上限に達したとき**](/settings?s=usage&find=At%20the%20monthly%20limit)：1か月の予算を使い切ったときの動作です。新しいターンを停止、確認する、または低コストのモデルに切り替えるから選べます。
- [**月次の上限用の低コストモデル**](/settings?s=usage&find=Cheaper%20model%20for%20the%20monthly%20limit)：月次の上限に達したときに、低コストのモデルへ切り替える場合の移行先ティアです。

### クラウド

[設定 → クラウド](/settings?s=cloud)：Hetzner Cloud、Modal、E2Bのクラウドボックスでのセッション：キー、サイズ、料金、実行中のボックス。詳しくは[スマートフォン、他のマシン、共有](/guide/devices)。

- [**Hetzner Cloud**](/settings?s=cloud&find=Hetzner%20Cloud)：Hetzner CloudのAPIトークンと作成先のロケーションです。専用サーバーでセッションを実行するために使います。
- [**Modal**](/settings?s=cloud&find=Modal)：Modalのトークンです。選んだときにGPU付きサンドボックスでセッションを実行するために使います。
- [**E2B**](/settings?s=cloud&find=E2B)：E2BのAPIキーです。約1秒で起動するサンドボックスでセッションを実行するために使います。
- [**実行中のボックス**](/settings?s=cloud&find=Boxes%20running)：実行中のクラウドボックス、それぞれの費用、変更の取り込み、削除。
- [**セッションがアイドル状態になってからボックスを削除するまでの時間**](/settings?s=cloud&find=Remove%20a%20box%20when%20its%20session%20has%20been%20idle%20for)：セッションがアイドル状態になってからクラウドボックスを残す時間です。変更は先に戻されます。
- [**ボックスのエージェントをここからサインインさせる**](/settings?s=cloud&find=Sign%20the%20box%E2%80%99s%20agent%20in%20from%20here)：クラウドボックスのClaude CodeにAPIキーを、CustomにOpenRouterキーを、ここから渡すかどうかの設定です。
- [**1ユーロのドル換算**](/settings?s=cloud&find=A%20euro%20in%20dollars)：Hetznerのユーロ料金を表示し、予算に計上するときのレートです。

### 画像、動画、音声

[設定 → 画像、動画、音声](/settings?s=images)：エージェントがOpenRouter経由で作る画像、動画、音楽、音声と、そのキャプションを書く担当。詳しくは[ドキュメント、画像、動画、音声](/guide/documents-voice)。

- [**画像の生成**](/settings?s=images&find=Making%20images)：エージェントによる画像の生成を許可。
- [**ほとんどの画像向け（最高）**](/settings?s=images&find=For%20most%20pictures%20%28Best%29)：ほとんどの画像と、その変更をすべて作成するモデル。
- [**シンプルな画像向け（高速）**](/settings?s=images&find=For%20simple%20pictures%20%28Quick%29)：アイコン、背景、テクスチャ、シンプルな画像向けの、より安価で高速なモデル。
- [**このコンピューターの画像ツール**](/settings?s=images&find=Picture%20tools%20on%20this%20computer)：画像の背景を削除、一部を消去、または拡大します。ここで無料で行え、画像はこのコンピューターから出ません。
- [**動画の生成**](/settings?s=images&find=Making%20videos)：エージェントによる動画の生成を許可。
- [**動画モデル**](/settings?s=images&find=Video%20model)：動画を作成するモデル。
- [**動画の処理にグラフィックカードを使う**](/settings?s=images&find=Use%20the%20graphics%20card%20for%20videos)：グラフィックカードがある場合は、編集した動画をグラフィックカードで作成します：より高速で、プロセッサに余裕ができます。
- [**音声の生成**](/settings?s=images&find=Making%20audio)：エージェントによる音声の生成を許可。
- [**音楽モデル**](/settings?s=images&find=Music%20model)：音楽を作成するモデル。
- [**音声・サウンドモデル**](/settings?s=images&find=Voice%20and%20sound%20model)：音声と効果音を作成するモデル。
- [**保存したものの説明文**](/settings?s=images&find=Captions%20for%20what%20you%20keep)：保存した画像、動画、音声のタイトルと説明を書くモデル。

### 音声

[設定 → 音声](/settings?s=voice)：メッセージを音声で入力し、返信を読み上げさせます。詳しくは[ドキュメント、画像、動画、音声](/guide/documents-voice)。

- [**音声入力**](/settings?s=voice&find=Dictation)：入力する代わりに話してメッセージを送る。
- [**話す言語**](/settings?s=voice&find=Language%20you%20speak)：音声入力が聞き取る言語。
- [**サーバーでの音声認識**](/settings?s=voice&find=Speech%20recognition%20on%20the%20server)：このコンピューターまたはサービスで音声を認識します。
- [**読み上げ**](/settings?s=voice&find=Read%20aloud)：返信を読み上げる。

### 単語候補

[設定 → 単語候補](/settings?s=suggest)：入力中の単語の続きと次の単語を、入力内容から学習する小型モデルがグレーで表示します。詳しくは[ドキュメント、画像、動画、音声](/guide/documents-voice)。

- [**単語候補**](/settings?s=suggest&find=Word%20suggestions)：入力中の単語の続きと次の単語を、このコンピューター上で動くモデルがカーソルの後ろにグレーで表示します。初回は約1.2 GBをダウンロードします。
- [**このブラウザで表示**](/settings?s=suggest&find=Show%20in%20this%20browser)：このブラウザで単語候補を表示するかどうか（ブラウザごとに保持されます）。
- [**言語モデル**](/settings?s=suggest&find=Language%20model)：小型モデルに加えてQwen3.5を使います：コンピューターに十分なメモリがあるときは自動、常に使用、または使用しない。
- [**言語モデルのサイズ**](/settings?s=suggest&find=Language%20model%20size)：言語モデルを8ビット（高精度）または4ビット（小さい分、やや精度が下がる）で使います。
- [**表示する確信度**](/settings?s=suggest&find=How%20sure%20before%20showing)：候補を表示するために必要な確信度：多めに表示するか、少なめでより正確にするか。
- [**次の単語を表示**](/settings?s=suggest&find=Show%20the%20next%20word)：その次の単語も、薄く表示します。
- [**テキストの途中でも候補を表示**](/settings?s=suggest&find=Suggest%20inside%20a%20text)：カーソルの後ろにテキストがある場合も候補を表示します。単語はすぐ上に表示されます。
- [**誤字を修正**](/settings?s=suggest&find=Correct%20typos)：入力ミスした単語の正しい候補を表示します。Tabで入力、Escでそのまま残します。
- [**文全体を修正（プレビュー）**](/settings?s=suggest&find=Fix%20whole%20sentences%20%28preview%29)：文を書き終えると、間違いに印が付き、ラベルに修正後の文が表示されます。Tabですべての変更をまとめて反映し、Escでそのまま残します。
- [**数値をリセット**](/settings?s=suggest&find=Reset%20the%20numbers)：節約できたキー入力数と正しかった提案の数をゼロから数え直し、提案に必要な確信度も学習し直します。
- [**残した単語を忘れる**](/settings?s=suggest&find=Forget%20the%20words%20I%20kept)：入力どおりに残した単語を、もう一度誤字としてマークできるようにします。
- [**メッセージ欄**](/settings?s=suggest&find=In%20message%20boxes)：エージェントにメッセージを書く欄での候補。
- [**ドキュメント内**](/settings?s=suggest&find=In%20documents)：ドキュメントを書くときの候補。
- [**メモ内**](/settings?s=suggest&find=In%20notes)：メモでの候補。
- [**その他のテキスト欄**](/settings?s=suggest&find=In%20other%20text%20boxes)：フォローアップ、キュー、以前のプロンプト、質問パネルなど、その他の入力場所での候補。
- [**入力した単語数**](/settings?s=suggest&find=Words%20of%20what%20you%20typed)：カーソルより前に入力した単語のうち、どのくらいを読み取るか。
- [**返信またはドキュメントの単語数**](/settings?s=suggest&find=Words%20of%20the%20reply%20or%20document)：エージェントの最後の返信、または段落より前のドキュメントのうち、どのくらいの単語数を読み取るか。
- [**言語で選ぶ**](/settings?s=suggest&find=Choose%20by%20language)：書いている言語に最も合うモデルを選びます。
- [**会話から学習**](/settings?s=suggest&find=Learn%20from%20the%20conversation)：メッセージの入力中に、会話の前半で使われた単語を利用します。
- [**Threads**](/settings?s=suggest&find=Threads)：候補に使うプロセッサスレッド数（デフォルトは自動）。
- [**入力内容から学習**](/settings?s=suggest&find=Learn%20from%20what%20I%20write)：小型モデルが、このコンピューター上でバックグラウンドで入力内容から学習します。毎回、アプリに付属のモデルからやり直します。
- [**学習するタイミング**](/settings?s=suggest&find=When%20it%20learns)：毎晩、毎週、または「今すぐ再学習」を押したときだけ。10分間入力がないときに実行されます。
- [**自分のメッセージから**](/settings?s=suggest&find=From%20my%20messages)：エージェントに書いたメッセージから学習します。
- [**エージェントの返信から**](/settings?s=suggest&find=From%20agents'%20replies)：エージェントが返した内容から学習します。
- [**自分のメモから**](/settings?s=suggest&find=From%20my%20notes)：書いたメモリのメモから学習します。
- [**自分のドキュメントから**](/settings?s=suggest&find=From%20my%20documents)：書いたドキュメントやページから学習します。
- [**自分の言葉の重み**](/settings?s=suggest&find=Weight%20of%20my%20own%20words)：学習の対象のうち、入力した単語を他のテキストよりどのくらい重視するか。
- [**学習用スレッド数**](/settings?s=suggest&find=Threads%20for%20learning)：学習に使うプロセッサスレッド数（デフォルトは自動）。
- [**グラフィックスカードで学習**](/settings?s=suggest&find=Learn%20on%20the%20graphics%20card)：空いているNVIDIAのグラフィックスカードやApple siliconのMacがあれば、そこで学習します。プロセッサより何倍も高速です。
- [**今すぐ再学習**](/settings?s=suggest&find=Retrain%20now)：アプリに付属の小型モデルから始めて、これまでに書いた内容すべてを、バックグラウンドで今すぐ学習します。
- [**学習内容を消去**](/settings?s=suggest&find=Forget%20what%20it%20learned)：入力内容から学習したモデルを削除し、アプリに付属のモデルに戻します。

### 受信トレイ

[設定 → 受信トレイ](/settings?s=inbox)：受信トレイの提案：再開すること、変更されたこと、やると言っていたこと。それぞれ送信できるメッセージが用意されています。詳しくは[受信トレイと通知](/guide/inbox)。

- [**候補**](/settings?s=inbox&find=Suggestions)：受信トレイに1日数枚のカードを表示します。再開すること、変更されたこと、作業に関係する新しい情報、やると言っていたことをお知らせします。
- [**朝の実行**](/settings?s=inbox&find=Morning%20pass)：平日に作業を確認する時刻です。1日以上空けて戻ってきたときにも実行されます。
- [**新しい動きを確認**](/settings?s=inbox&find=Check%20for%20new%20activity)：週末を含め、3時間ごとに新しい約束や変更を探します。各処理には個別の費用上限があります。
- [**メール、カレンダー、会議メモ**](/settings?s=inbox&find=Mail%2C%20calendar%20and%20meeting%20notes)：リマインダーにこれらのソースからの最近の抜粋を含めます。候補モデルに送信される場合があります。
- [**提案モデル**](/settings?s=inbox&find=Suggestion%20model)：カードを作成するモデルです。補助モデル、またはCustomのモデルから選べます。
- [**1回の実行の上限額**](/settings?s=inbox&find=Most%20a%20pass%20may%20cost)：1回の実行にかかる上限額です。上限に収まるよう、送信する内容を減らします。
- [**今すぐ実行**](/settings?s=inbox&find=Run%20now)：最近の作業を確認して、今すぐカードを作成します。
- [**再開の提案**](/settings?s=inbox&find=Pick%20up%20suggestions)：未完了の作業についてのカードです。質問で終わったセッションや失敗したセッション、残っているToDo、プルリクエストのないブランチが対象です。
- [**お知らせの提案**](/settings?s=inbox&find=Heads-up%20suggestions)：進行中の作業で変更があったことについてのカードです。
- [**関連の提案**](/settings?s=inbox&find=Related%20suggestions)：プロジェクトに関係するウェブ上の新しい情報についてのカードです。アプリ自身の検索で見つけます。
- [**リマインダーの提案**](/settings?s=inbox&find=Reminder%20suggestions)：やると言っていたことや、メモリのメモにある日付付きの予定についてのカードです。
- [**利用**](/settings?s=inbox&find=Acted%20on)：その種類の候補のうち、タスクを完了した割合です。次回の処理では、完了したタスクと「役に立たない」とした内容が反映されます。

### 自分のエージェント

[設定 → 自分のエージェント](/settings?s=assistants)：タスクフォルダの保存先とタスク後の片付け。エージェント自体はエージェントページにあります。詳しくは[エージェント](/guide/agents)。

- [**自分のエージェント**](/settings?s=assistants&find=Your%20agents)：エージェントはエージェントページにあります。
- [**タスク後に片付ける**](/settings?s=assistants&find=Clean%20up%20after%20a%20task)：エージェントが作業の途中で作り、不要になったものを片付けます。
- [**タスクフォルダ**](/settings?s=assistants&find=Task%20folders)：フォルダなしで開始したセッションで、新しいタスクフォルダを作る場所。

### アプリ

[設定 → アプリ](/settings?s=apps)：アプリがユーザーについて知っていること、確認なしで実行されるもの。詳しくは[アプリ](/guide/apps)。

- [**ユーザーについて**](/settings?s=apps&find=About%20you)：アプリが質問の初期値に使う情報。毎回聞かれずに済みます。
- [**すぐに使えるアプリの実行プログラム**](/settings?s=apps&find=Ready-made%20apps%20run%20with)：すぐに使えるアプリを実行するプログラム：自動、Claude Code、Codex、Custom。
- [**確認せずに実行**](/settings?s=apps&find=Run%20without%20asking)：エージェントが確認なしで実行するアプリ。1つ取り除くと、再び確認されます。

### Custom

[設定 → Custom](/settings?s=custom)：自動モードとコマンド用サンドボックス。詳しくは[Custom、アプリ独自のエージェント](/guide/custom)。

- [**自動モード**](/settings?s=custom&find=Auto%20mode)：Customは安全な手順を自動で承認します。
- [**コマンド用サンドボックス**](/settings?s=custom&find=Sandbox%20for%20commands)：自動モードのコマンドはサンドボックス内で実行されます。フルアクセスではサンドボックスなしで実行されます。

## エージェントに質問

- 「エージェントの作業中にEnterで何が起きるかは、どこで変えられますか？」
- 「通知音をオンにして。」
- 「検索の設定を見せて。」
- 「補助モデルをいちばん安いものにして。」
- 「新しいセッションではメモリをオフにして。」
