# 在终端中使用 Hydor

`hydor` 命令可以在终端里完成你在应用页面中做的事。它使用的 Hydor 与应用是同一个，所以在终端里开始的会话会显示在应用中，在应用里开始的会话也可以在终端里继续。

用它你可以：

- 与智能体对话，并实时跟进它的工作。
- 批准它的请求，回答它的问题。
- 在脚本中运行一次请求，并取回答案。
- 管理应用保存的所有内容：你的会话、项目、智能体、记忆、技能、插件、密钥、定时任务、用量以及每一项设置。

对于只有页面才能完成的操作（绘制签名、幻灯片和示意图编辑器），命令会给出该页面的地址。你输入时，shell 会为你补全它。

![hydor 命令：欢迎框，以及输入斜杠时打开的菜单](images/terminal.webp)

## 获取命令

- **通过安装程序安装**（`./install.sh`）：当 `~/.local/bin` 文件夹在你的 PATH 中时，安装程序会把 `hydor` 链接到该文件夹，并给出提示。
  - 否则它会告诉你命令的位置：Hydor 文件夹中的 `bin/hydor.mjs`，你可以直接运行它，也可以把它链接到你存放命令的位置。
- **使用 Docker**：镜像中已包含该命令。运行 `docker exec -it hydor hydor`，即可在容器内与智能体对话。
- **Mac 应用**每次启动时都会自动把它加入你的 PATH。
  - 它会把 `hydor` 链接到 `~/.local/bin`、`~/bin`、`/usr/local/bin` 或 `/opt/homebrew/bin`，选其中第一个在你的 PATH 中且你有写入权限的。
  - 如果都不满足，它会使用 `~/.local/bin`，并在你的 shell 启动文件（zsh 为 `~/.zprofile`）中添加一行标有 Hydor 标记的内容，让该文件夹进入你的 PATH。之后请打开一个新的终端窗口。
  - 该命令运行的是应用自带的 Node.js，应用关闭时，`hydor` 会把它打开。
  - 在磁盘映像中运行时，或在你把应用移到**应用程序**文件夹之前，它不会执行这些操作。
  - 在应用内，`hydor update`、`hydor service install` 和 `hydor serve` 只会提示这些事由应用自己完成。
- **Linux 和 Windows 桌面应用**每次启动时都会执行同样的操作，无需密码，也不会询问。
  - 在 **Linux** 上（AppImage 或 .deb），该命令是 `~/.local/bin`、`~/bin` 或 `/usr/local/bin` 中的一个小型 `hydor` 文件，选其中第一个在你的 PATH 中且你有写入权限的。
    - 如果都不满足，它会使用 `~/.local/bin`，并在你的 shell 启动文件中添加一行标有 Hydor 标记的内容。
    - .deb 自带的 `/usr/bin/hydor` 会打开应用窗口，所以该命令要排在它之前。
  - 在 **Windows** 上，它会把 `hydor.cmd` 放进你的 WindowsApps 文件夹（Windows 本来就会搜索该文件夹）；否则放进 `%LOCALAPPDATA%\Hydor\bin`，并把它加入你的 PATH。之后请打开一个新的终端（Windows Terminal、PowerShell 或命令提示符）。
  - 和 Mac 上一样，该命令运行应用自带的 Node.js，应用关闭时 `hydor` 会把它打开，而 `hydor update`、`hydor service install` 和 `hydor serve` 只会提示这些事由应用自己完成。
  - 如果你的 PATH 中已经有另一个 `hydor`（安装程序为 git 副本创建的链接），应用不会改动任何内容。若要在另一台电脑上的 Hydor 副本中使用对方的 Hydor，请参阅[使用另一台电脑的 Hydor](#use-another-computers-hydor)。

### 帮助

- `hydor help` 按组列出它的所有功能，每项一行说明。
- `hydor help <command>` 给出某个命令的用法、选项和示例，`hydor help <command> <verb>` 则给出某个动词的说明。
- `hydor help options` 列出所有选项。
- 维护命令也使用同一个名称：`hydor service status`、`hydor setup-token`、`hydor update` 等等（`node dist/server/cli.js …` 同样可用）。
- 如果命令、选项或动词输错了，它会提示“Did you mean …?”。错误以红色显示。

以命令名开头的消息要放在引号中（`hydor "find the bug in login"`），或者写在 `hydor chat` 之后，这样它就不会被当成命令。

### 启动 Hydor

你不必先启动 Hydor。当这台电脑上没有任何 Hydor 响应时，该命令会在后台启动它，提示 **Starting Hydor…**，并在命令结束后让它继续运行，所以你的会话不会中断。

```mermaid
flowchart TD
  A[你运行 hydor] --> B{这台电脑上有 Hydor 响应吗?}
  B -->|有| C[命令使用它]
  B -->|没有| D{已安装桌面应用吗?}
  D -->|是| E[打开已关闭的应用]
  D -->|否| F[Hydor 在后台启动]
  E --> C
  F --> C
```

`hydor status` 会说明它使用的是哪个 Hydor、版本号、是否作为服务运行，以及哪些部分正在工作。在装有桌面应用的电脑上，会改为打开已关闭的应用：该命令不会自己启动服务器。

## 在 shell 中使用 Tab 补全

只需开启一次：

```bash
hydor completion install
```

它会为你使用的 shell（bash、zsh 或 fish）完成设置：

- 它会把脚本写到 shell 查找脚本的位置。
- 对于 zsh，以及没有 bash-completion 的 bash，它会在你的 `.zshrc` 或 `.bashrc` 中添加一行。
- 之后请打开一个新的终端。重复运行不会重复修改。
- `hydor completion bash`（或 `zsh`、`fish`）会改为打印脚本，你可以把它放在任何位置：`source <(hydor completion bash)`。

之后，按 Tab 就能补全你输入的内容：命令、它们的动词和选项，以及它们所接受的对象。 Tab 补全也支持 macOS 自带的 Bash。升级后再次运行 `hydor completion install`，即可更新已安装的脚本。

- 在 `hydor show ` 或 `hydor send ` 之后，它会列出你的会话的键，每个都带有标题。
- 在 `--model` 之后它会列出模型，在 `--as` 之后列出你的智能体，在 `--cwd` 之后列出文件夹。
- 同样地，它还会补全项目、技能、插件、设置、指南主题等等，内容以这个 Hydor 中的实际情况为准。

如果 Hydor 响应不及时，补全会提供不依赖它就能给出的内容，绝不会让你的 shell 卡住。

## 与智能体对话

在某个文件夹中运行 `hydor`，或者在 `hydor` 后面接上你的消息（`hydor fix the failing test`）。第一条消息会在该文件夹中开始一个会话。

![hydor show 在终端中打印的一段对话：你的消息在 › 之后，工作过程折叠成一行，然后是智能体的回复和本轮的结束](images/terminal-chat.webp)

聊天界面以一个欢迎面板开场，这是一个方框，上边框里有 **HYDΩR** 和它的版本号。方框里每行一项：

- 文件夹及其 git 分支（如果没有分支可显示，就不显示分支）。
- 将回答你的程序（**Claude Code**、**Codex** 或 **Custom**）、模型（在有档位的 Hydor 上，如果模型按任务而定，则显示为 **自动**）和权限模式，中间用 · 隔开。智能体无需询问就能行动时，模式显示为红色；计划模式显示为强调色。

- 一行提示：`/ commands · @ files · ! shell · ↑ history · Ctrl+R search · /help`。

无论文件夹名称多长，方框的宽度都保持不变。

你看到的内容会保留在终端自身的历史记录中，所以可以向上滚动并复制，通过 SSH 和在 tmux 中也一样：

- **你的消息**，在 `›` 之后。
- **智能体的文字**，随生成随显示，包括标题、列表、引用、表格、链接（地址跟在文字后面）和代码（不会重新换行，所以复制出来就能运行）。
- **每一步**占一行：读取了什么、搜索了什么、编辑了什么（含增加和删除的行数）、运行了什么（含耗时；失败时还有退出码，并在下面显示错误的第一行）。
- **想法**显示为一行暗色文字，例如“Thought for 8 s”。用 `--thinking` 启动可以查看完整内容，用 `-v` 启动可以查看每一步输出的前几行。
- **子智能体**：当智能体把一部分工作交给 [Hydor 子智能体](/guide/research#let-an-agent-hand-work-to-subagents)时，显示“Subagent started”；当它的回复回来时，显示“Subagent finished”（或“Subagent failed”）。
  - “Subagent carries on after a usage limit”和“Subagent runs again on Best”（它的回复不够好）表示它的回复稍后才会到来。
  - Claude Code 也可以在后台运行它自己的子智能体，并在它们工作时结束本轮：底部几行会说明哪些正在后台工作，每个结束时会显示“Finished in the background”，智能体会自行继续。
  - 它留在后台运行的命令（例如开发服务器）不会拖住任何事情。
  - `/subagents` 会列出所有子智能体以及各自正在做的事（还有子智能体的花费）。
- **每一轮的结束**：用了多长时间、花了多少钱、使用的模型，以及有多少个子智能体参与工作（“1 subagent”、“3 subagents”）。

底部有几行会在智能体工作时变化：仍在写的文字、正在进行的步骤、正在工作的子智能体、带有彩色的旋转图标和已用时间（“Working”上有微光掠过），以及你的输入行。按 Esc 或 Ctrl+C 可以停止本轮。

### 输入行

你的输入位于两条细线之间，下面是状态行：分支上的文件夹、模型和模式，以及目前的花费，右侧是 `/help`。

- **灰色建议**来自你之前的消息，显示在你输入的内容之后。按 **→** 接受整条建议，按 **Alt+→** 接受其中一个词。**设置 → 应用 → 通用 → 终端建议**可以关闭和开启它（[设置](/settings?s=general&find=Terminal%20suggestions)）。
- **Ctrl+R** 搜索你之前的消息：输入其中的一些词，用 **↑** 和 **↓** 移到某个匹配项，按 **Enter** 把它放进输入行但不发送，这样你可以先修改。按 **Esc** 放弃。
- 一条消息可以有多行，粘贴的内容会整段进入。

### 补全菜单

输入时，输入行下方会打开一个菜单，并随每次按键更新：

| 输入 | 菜单列出 |
| --- | --- |
| `/` | 各个命令及其作用：先是聊天界面自己的，然后是所用程序自己的（例如 Claude Code 的命令和技能）。 |
| `/model `、`/mode `、`/effort `、`/agent `、`/subagents `、`/open ` | 该命令的取值：模型、模式、思考强度、你的智能体、子智能体、打开的位置。 |
| `@` 加几个字母 | 会话所在文件夹中的文件，模糊匹配：`@clits` 能找到 `src/cli.ts`。以 `/` 结尾可浏览该文件夹。 |

- **↑** 和 **↓** 移动，**Tab** 补全高亮的一行，**Enter** 补全并运行它（需要取值的命令则改为打开该命令的取值列表）。
- **Esc** 关闭菜单。
- 匹配是模糊的，命令的字母不必相邻：`mdl` 能找到 `/model`。

### 选择器

不带取值输入 `/sessions`、`/resume`、`/model`、`/effort`、`/mode` 和 `/agent`，会打开一个选择器：一个带有一行高亮的列表。

- **↑** 和 **↓** 移动，输入文字可缩小列表，**Enter** 选择，**Esc** 离开。
- 当列表不超过九行时，仍可直接按数字键选择。
- 不带密钥的 `hydor resume` 会打开同样的会话选择器。

### 用 `!` 运行 Shell 命令

以 `!` 开头的一行，其余部分会在会话所在的文件夹中作为 Shell 命令运行：`!git status`、`!npm test`。

- 命令运行时，聊天界面会把终端交给它，所以交互式程序也能使用（`!vim notes.md`、`!htop`），结束后再收回终端。
- 当这一行以 `!` 开头时，提示符会变成黄色。
- 智能体看不到这条命令，也看不到它的输出；想让它看到，请在消息中说明。
- 它只适用于这台电脑上的 Hydor。

### 回答智能体的提问

当智能体需要你的批准时，请求会显示它的内容（命令、对文件的修改、计划），选项则在下方：

- 按 **y** 选择第一个允许的选项，按 **n** 拒绝，或按任意选项的**数字**（例如“Always allow”）。
- 想拒绝并告诉智能体改做别的，输入内容后按 Enter。

问题会以编号显示它的选项：

- 按数字选择一个（对于可多选的问题，选择多个后再按 Enter），或输入你自己的回答后按 Enter。按 Esc 跳过。
- 表单会逐个询问各字段：输入每个回答后按 Enter，或直接按 Enter 保留它显示的内容。
- 需要文件时，请提供它在这台电脑上的路径。

有些请求需要用到应用：例如关于签名的请求，或你某个应用所需的密钥。终端会提示这一点，并给出该会话在应用中的地址。

### 智能体的浏览器在等你时

智能体的浏览器在等待的事项会以卡片形式显示在聊天中，排在它前面的任何批准之后，措辞与应用中一致（见[智能体使用的浏览器](/guide/web#the-browser-agents-use)）：

- “Needs you in the browser: …”，用于登录、验证或智能体拿不准的任何事情，下面附有页面的地址。
- “Stopped before paying or ordering: …. That is yours to do”。
- “Wants to open localhost:3000, on this machine or its network”。
- “Wants to press “Send” on mail.example.com”，用于在浏览器已登录的网站上发送、发布、删除或转账的按钮（见[会发送、发布或删除的按钮](/guide/web#buttons-that-send-post-or-delete)）；卡片还会补充说明，只有你允许它才会点击。
- 网页弹出的提问：网站的说法（或询问是否离开），连同它的消息。

卡片会显示它的按键，按一下即可回答：

| 卡片用于 | 按键 |
| --- | --- |
| 地址或按钮 | **y** 允许（地址只在本会话中有效），**n** 不允许。 |
| 登录、验证或付款，只有你能在页面中完成 | **o** 在浏览器中打开该会话在应用中的页面，这样你可以在那里接手。**d** 表示你已完成，**n** 表示你做不了（付款则表示暂时不做）。 |
| 弹出的提问 | **y** 为确定（对于“Leave this page?”则是 Leave），**n** 为取消（Stay）。提示框只有“确定”。对于文本输入框，输入你的回答后按 Enter，或按 **y** 保留它显示的内容，或按 **n** 取消。 |

终端无法显示页面本身，所以请用 **o** 来接手。回答之后，卡片会缩成一行：“Done in the browser”、“Skipped”、“Allowed”或“Not allowed”。

### 智能体工作时

输入行始终归你使用。智能体工作时你发送消息，Enter 会怎么处理，由[设置 → 应用 → 通用](/settings?s=general&find=Sending%20while%20an%20agent%20works)中的**智能体工作时发送**决定：

- **加入本轮**（默认，与应用一致）会把消息放进正在运行的这一轮。
- **等它结束**会让消息排队，等本轮结束后再发送（显示为**排队中**）。

无论设置如何，有两个命令可以针对单条消息做决定：

- `/queue <message>` 始终等本轮结束。
- `/now <message>` 始终加入正在运行的这一轮。

这两项设备设置，**智能体工作时发送**和**终端建议**，属于聊天界面自己：可以在这里设置，用 `hydor settings set general.sending-while-an-agent-works wait` 设置，或让智能体修改其中一项（见[设置](#settings)），聊天界面会立即跟随。

### 按键

- **Enter** 发送。**Alt+Enter**、**Ctrl+J**，或在按 Enter 前行末加一个 `\`，可以换行。粘贴的内容会整段进入，保留其中的换行。
- **↑** 和 **↓** 翻阅你之前的消息（保留最近 500 条）；在多行消息中，它们先在各行之间移动。菜单打开时，它们在菜单中移动。
- **←**、**→**、**Home**、**End**、**Ctrl+A** 和 **Ctrl+E** 用于移动光标；**Alt+←** 和 **Alt+→** 一次移动一个词。
- **Ctrl+W** 删除光标前的一个词，**Ctrl+U** 和 **Ctrl+K** 分别删除光标之前和之后的本行内容。
- **Tab** 打开菜单，并接受高亮的一行。**Ctrl+R** 搜索之前的消息。
- **Esc** 关闭菜单，或停止本轮。
- **Ctrl+C** 在有一轮运行时停止本轮，有文字时清空输入行，其余情况下按两次则退出。
- 在空行上按 **Ctrl+D** 退出。**Ctrl+L** 清屏。**Ctrl+Z** 挂起聊天界面（用 `fg` 恢复）。

`/keys` 会在聊天中列出这些按键。你退出后，会话仍会继续：终端会告诉你如何回到它。

### 命令

在输入行中输入它们（输入 `/` 会列出）：

| 命令 | 作用 |
| --- | --- |
| `/help` | 命令、按键以及其他一些内容（`@`、`!`），分为几个部分：**命令**、**按键**、**其他**。 |
| `/keys` | 只列出按键。 |
| `/new`（加一条消息） | 在同一文件夹中新建会话。 |
| `/sessions`（或 `/resume`） | 选择另一个会话继续。 |
| `/model`、`/effort`、`/mode` | 更改模型、思考的深度，以及无需询问就能做的事。不带名称时，各自会打开一个选择器。 |
| `/agent` | 从下一条消息起，以[你的某个智能体](/guide/agents)的身份工作。 |
| `/subagents` | 子智能体，包括后台的，以及各自正在做的事（还有子智能体的花费）；`/subagents 2` 显示第二个子智能体的对话。 |
| `/tiers`、`/usage`、`/cost` | 每个档位对应哪个模型、你的套餐的用量和上限，以及本会话和它的子智能体花了多少。 |
| `/copy`、`/clear` | 把智能体的上一条回复复制到剪贴板（通过 SSH 和在 tmux 中也可以），以及清屏。 |
| `/queue`、`/now` | 发送一条消息，让它等待或加入，与当前设置相反或相同均可（[智能体工作时](#while-it-works)）。 |
| `/stop` | 停止本轮和后台的子智能体。 |
| `/rename`、`/open`、`/quit` | 重命名会话、显示它在应用中的地址、退出。 |
| `/hydor <command>` | 在聊天中运行后面各节的任意命令（[在聊天中](#inside-the-chat)）。 |

其他任何 `/command` 都会原样交给智能体，用于该程序自己的命令和技能。

在支持真彩色的终端中使用真彩色。`NO_COLOR` 和 `--no-color` 会关闭颜色，通过管道输出时也会关闭。

## 继续一个会话

- `hydor -c` 继续你所在文件夹的最近一个会话。
- `hydor resume` 会打开你最近会话的选择器；`hydor resume 6f1e2a3b` 继续那一个。

![hydor resume 打开的选择器：你最近会话的编号列表，每个都带有它的文件夹，还有一行可输入来缩小列表](images/terminal-resume.webp)

最近的几轮会先显示，每一轮的工作都折叠成一行（“Ran 3 commands, read 4 files”）；`hydor show` 会打印全部内容。

## 选择会话如何开始

这些选项可与 `hydor`、`hydor run` 和 `hydor resume` 一起使用：

| 选项 | 设置内容 |
| --- | --- |
| `--agent claude`、`codex`、`custom`，或[其他智能体程序](/guide/agents-models)的名称 | 由哪个程序来回答。 |
| `--model` | 模型的名称，或用 `auto` 表示自动。 |
| `--effort` | 模型思考的深度。 |
| `--mode ask`、`edits`、`plan` 或 `full` | 智能体无需询问就能做的事（或该程序自己的模式名称）。 |
| `--as Researcher` | 以[你的某个智能体](/guide/agents)的身份开始。 |
| `--cwd` | 一个文件夹；省略时为你所在的文件夹。 |
| `--worktree` | 独立的分支和文件夹。 |
| `--cap 2` | 最多花费 $2。 |
| `--no-memory`、`--title` | 不带记忆开始；给会话起一个标题。 |

你省略的内容，取自应用起始页上最近一次的选择，其次是应用的默认值。

## 通过脚本发出一次请求

`hydor run "…"`（或 `hydor -p "…"`）会用你的消息启动一个会话，一直跟进到工作完成，打印智能体的最后一条回复，然后结束。如果后面什么都不写，它会读取通过管道传入的内容作为消息：`git diff | hydor run "review this change"`。

“完成”指的是：

- 这一轮已经结束。
- 没有子智能体仍在工作，也没有子智能体还欠着回复（包括 Claude Code 在后台运行的子智能体，无论是智能体自己的还是某个子智能体的）。
- 队列中没有任何等待处理的内容。

如果智能体结束了自己的一轮是为了等待它的子智能体，那么子智能体的回复或结束会唤醒它，而运行也会等这一轮结束。在后台持续运行的命令（例如开发服务器）不会拖住运行。遇到 `--timeout` 或按下 Ctrl+C 时，后台的子智能体会随这一轮一起停止。

如果由智能体在 Hydor 的某个会话中运行 `hydor run`，新会话就会成为该会话的 Hydor 子智能体：

- 它会显示在该会话下方的侧边栏中，并随该会话一起归档和删除。
- 它按该会话的权限工作，并受其花费上限约束。
- 它的第一条回复就是命令打印出来的那条，所以智能体不会再把它当作一条消息收到第二次。

```mermaid
flowchart TD
  A[hydor run 带上你的消息] --> B[会话启动，命令开始跟进]
  B --> C{由什么结束？}
  C -->|工作完成| D[退出码 0，并打印最后一条回复]
  C -->|需要批准或回答问题| E[退出码 3，会话等你处理]
  C -->|出错或达到用量上限| F[退出码 1]
  C -->|超过 --timeout| G[退出码 124]
  C -->|Ctrl+C| H[先停止这一轮，然后退出码 130]
```

- 在终端中，侧边会显示简短的几行，说明正在发生什么（每个步骤、子智能体的启动和结束）；用 `-q` 可以关闭。
- 这时没有人可以回答，所以需要批准或回答的问题会让运行停下来，并说明被问了什么，会话则等你在应用中或用 `hydor resume` 来处理。
- 智能体的浏览器在等待的事情也一样（登录、付款、要允许的地址或按钮、弹出的提问），运行时会这样说明：“The agent’s browser: Wants to press “Delete” on mail.example.com”。
- 使用 `--mode full`（或 `-y`）时，智能体不会再询问任何事。
- `--timeout 300` 会在 300 秒后停止这一轮。
- `--json` 会在结束时打印一个对象：`key`、`url`、`status`、`reply`、`model`、`costUsd`（包含其子智能体的）、`tokens`、`durationMs`、`turns`、`children`，失败时还有 `error`。每个子项都是一个 Hydor 子智能体，带有它的 `title`、`label`、`tier`、`costUsd` 和 `status`。
- `--stream-json` 会在每次变化发生时打印一行（`item`、`live`、`note`），最后一行是上面那个对象。

它结束时会返回一个脚本可以检查的退出码：

| 退出码 | 发生了什么 |
| --- | --- |
| 0 | 完成 |
| 1 | 会话失败（出错，或达到套餐的用量上限，并会指明是哪一个），或 Hydor 拒绝了请求 |
| 2 | 命令用法不正确 |
| 3 | 需要你给出回答 |
| 124 | 耗时超过 `--timeout` |
| 130 | 你按下了 Ctrl+C（先停止了这一轮） |

## 在终端里使用应用的一切功能

应用的每个部分都有自己的命令，用动词表示该页面能做的事。省略动词就会列出内容：`hydor projects` 等同于 `hydor projects list`。`hydor help` 会按下面的分组显示这些命令，按 Tab 可以补全动词、选项以及它们所接受的对象。

所有命令的通用规则：

| | |
| --- | --- |
| **指定对象** | 只要命令需要指定某一项（会话、项目、智能体、技能……），就给出它的 id 或 id 的开头，或者它的名称或标题（不区分大小写，只要唯一匹配即可）。如果有两个或更多匹配项，会列出最多五个。在终端里，省略名称时，命令会给出一个列表供你选择。 |
| **修改对象** | 各字段以选项的形式给出（`--description`、`--name`）。较长的文本可以来自 `--file <path>`，也可以来自用 `-` 通过管道传入的内容；在终端里如果两者都没有，则会在编辑器（`$VISUAL`、`$EDITOR`）中打开当前文本：保存时若未做改动，则不会有任何变化。 |
| **删除对象** | 它会询问 `Remove “name”? [y/N]`。`-y`（或 `--yes`）表示回答“是”。没有终端且没有 `-y` 时，它会拒绝执行，而不是去猜。 |
| **`--json`** | 原样输出应用的 API 返回的内容，供脚本使用。 |
| **退出码** | 完成时为 0；Hydor 拒绝或失败时为 1（它会说明原因）；命令用法不正确时为 2（它会告诉你该输入什么）。 |
| **另一台电脑上的 Hydor** | 每个命令都可以配合 `--server` 和 `--token` 使用。 |
| **只有网页才能做的事** | 命令会告诉你这一点，并给出该网页的地址。`hydor open … --browser` 会打开它。 |

### 会话

| 命令 | 作用 |
| --- | --- |
| `hydor sessions` | 你最近的会话，每个会话带有一个标记：● 工作中、● 需要你处理、✓ 已完成、✗ 出错。它的动词与会话菜单里的功能一致（见下文）。 |
| `hydor inbox` | 等待你处理的事项（批准、问题、智能体索要的密钥、待审核的技能）：`list`，以及用于查看单个事项的 `show`，其中会告诉你在哪里回答。 |
| `hydor outbox` | 等待你确认的调用（已连接账户中设为“先询问”的工具）：`list`，查看某一项及其输入的 `show`，`send`（原样发送，或用 `--set NAME=value` 修改某个字段）以及 `drop`。 |
| `hydor away` | 自你上次访问以来发生的事，与起始页的 **你不在时** 显示的内容一致：等待你处理的事项、已完成或失败的会话、自动运行的任务及其花费，以及今天接下来要运行的任务。`hydor away seen` 会把这一切标记为已读。 |

![hydor sessions 打印的列表：每个会话的编号、标题、程序和模型、文件夹以及时间](images/terminal-sessions.webp)

`hydor show 6f1e2a3b` 与 `hydor sessions show 6f1e2a3b` 相同，`send` 和 `stop` 也是如此：这些简短的写法会保留。

`hydor sessions` 的动词：

| 动词 | 作用 |
| --- | --- |
| `search` | 按文字内容查找会话。 |
| `rename` | 给会话起一个新标题。 |
| `archive`、`unarchive` | 把会话收起来，或者把它取回。会话的 Hydor 子智能体会话会随它一起收起，也会随它一起取回。 |
| `pin`、`unpin` | 把会话置顶到侧边栏顶部，或取消置顶。 |
| `read`、`snooze` | 把会话标记为已读，或者暂时搁置。 |
| `move` | 把它移到某个项目（`hydor sessions move 6f1e thesis`），或移到 `none`。只有它所属的项目会改变：它仍然在原来的文件夹中工作，并离开侧边栏中的文件夹，它的子智能体会话也会随之移动。 |
| `fork` | 把会话分支成一个新会话。 |
| `goal` | 查看或调整会话的目标（参数见下文）。 |
| `share` | 生成只读链接。 |
| `changes` | 它修改过的文件。 |
| `commands` | 它运行过的命令。 |
| `queue` | 正在等待的消息，以及 `queue clear` 和 `queue remove`。 |
| `show`、`send`、`stop` | 打印对话、发送消息、停止当前一轮。 |
| `export` | 把对话导出为 Markdown 文件，用 `-o -` 直接打印，或用 `--library` 导出为会话所属项目中的一份文档。 |
| `delete` | 会先询问；如果会话有子智能体会话，还会列出将随它一起删除的那些会话的名称。删除后无法恢复。 |

不带任何文字的 `hydor sessions goal` 会显示目标：它的状态、当前轮次、每个检查项、已花费的内容以及它提出的问题。带上文字则会设定一个目标，由智能体提出检查项。在你按下 **开始** 之前什么都不会启动，无论是在这里还是在应用中按下都可以，并且每次调用只执行一个操作：

| 参数 | 作用 |
| --- | --- |
| `--start` | 对这些检查项按下 **开始**。 |
| `--answer 1,3` | 按显示的编号回答它的问题（可以搭配 `--other "a way of your own"` 和 `--note`）。 |
| `--wait` | 先搁置这个问题。 |
| `--more rounds=8,usd=5,minutes=60` | 给它更多额度。 |
| `--rule "…"` | 添加一条规则。 |
| `--pause`、`--resume`、`--clear` | 调整它的运行。 |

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

### 你的工作

| 命令 | 作用 |
| --- | --- |
| `hydor projects` | 你的项目（动词见下文）。 |
| `hydor tasks` | 你的[定时任务](/guide/tasks)以及其他会自动开始的工作（动词和启动方式见下文）。 |
| `hydor apps` | 你的[应用](/guide/apps)和现成的应用：`list`、`show`、`run`、`runs`、`run-show`（查看某一次运行）和 `remove`。`run` 接受表单的答案，写成 `field=value`，或者用 `--input` 传入 JSON，并打印回答及其花费。 |
| `hydor app`（不带 s） | 以文件形式制作应用：`new`、`folder`、`dev`、`try`、`export`、`import`。 |
| `hydor files`（也可用 `hydor library`） | 智能体为你做的内容以及你保留的内容，与项目的 **文件** 所显示的一致（[网页、图片、视频和站点](/guide/library)）。 |
| `hydor experiments` | 训练和评估运行：`list`（除非加 `--archived`，否则不含已归档的）、`show` 和 `stop`。启动运行由智能体和页面来完成。 |

`hydor projects` 的动词：

| 动词 | 作用 |
| --- | --- |
| `list`、`show`、`new`、`rename`、`remove` | 查看、创建、重命名和删除项目。 |
| `edit` | 修改它的描述、准则、启动时使用的智能体以及它的文件夹。 |
| `sessions` | 它的会话。 |
| `files` | 它读取的文档：`files add` 和 `files remove`。 |

`hydor tasks` 的动词：`list`、`show`、`new`、`edit`、`pause`、`resume`、`run`（立即运行，即使处于暂停状态）、`runs`（最近几次运行，用 `--reply` 查看最后一次回复）和 `remove`。`new` 会指定它何时运行：

| 选项 | 任务何时开始 |
| --- | --- |
| `--every 2h` | 重复运行。 |
| `--at 09:00 --days weekdays` | 在指定的时间，以及你指定的日子。 |
| `--cron`、`--once` | 按 cron 表达式，或只运行一次。 |
| `--webhook` | 当有东西调用它的地址时。 |
| `--watch-feed`、`--watch-page`、`--watch-folder` | 当某个订阅源、某个网页或某个文件夹发生变化时。 |
| `--watch-account` 搭配 `--tool` | 当已连接的应用中出现新项目时。 |
| `--before 30m` | 在日历中每个事件之前的某个时间。 |

监视某条命令或某个 JSON 地址需要在页面上设置。看板卡片的刷新会作为看板自己的任务列出（“Shop · Sales by day: refresh”）：`pause`、`resume` 和 `run` 对它们有效，而 `show` 会告诉你到哪里去修改它们，也就是在看板上。

`hydor files` 的动词：

| 动词 | 作用 |
| --- | --- |
| `list` | 列出现有内容（`--kind`、`--project`）。 |
| `search`、`show` | 查找某一项；显示文档的文本、看板的卡片，或者这一项是什么。 |
| `export` | 用 `--to pdf`、`docx`、`pptx`…… 保存，并用 `-o file` 指定文件。 |
| `open` | 它的编辑器的地址。 |
| `remove` | 删除它。 |
| `refreshes` | 你的看板上有哪些内容会刷新、何时刷新以及花费多少。 |
| `refresh` | 立即刷新某个看板的卡片，或者全部卡片。 |

```bash
hydor projects new Thesis
hydor projects edit thesis --file guidelines.md
hydor tasks new --at 09:00 --days weekdays "Summarise my unread email"
hydor apps run trip-planner destination=Lisbon days=5
hydor files export "Q3 report" --to pdf -o q3.pdf
```

### 智能体和模型

| 命令 | 作用 |
| --- | --- |
| `hydor models` | 各个程序提供的模型（Grok Build 和 Antigravity CLI 的模型在设置好之后才会显示）。 |
| `hydor tiers` | 每个[档位](/guide/agents-models#tiers-a-model-for-each-kind-of-job)对应哪个模型（见下文）。 |
| `hydor usage` | 每个账户的用量和上限，以及它们何时重置。Antigravity CLI 的用量在你于终端中运行它时读取；脚本得到的是最近一次的读数。 |
| `hydor agents` | [你的智能体](/guide/agents)：`list`、`show`、`new`、`edit`、`results`、`export`、`install` 和 `remove`（内置的智能体可以复制，但不能修改）。 |
| `hydor accounts` | Claude Code、Codex 和 Grok Build 的账户（以及 Antigravity CLI 的那一个），包括程序自带的和你添加的，一视同仁（见下文）。 |

`hydor tiers set claude best opus --effort high` 会设置某个档位的模型，`hydor tiers reset` 会把它们恢复原状。`hydor tiers team off` 和 `hydor tiers hard off` 会关闭 **主智能体带领子智能体** 和 **难题用最高档位**，`on` 则重新打开它们。

**智能体**：智能体的结果送到哪里，由 `new` 和 `edit` 上的 `--results-to` 指定，每个位置写一次：

| 值 | 结果送到哪里 |
| --- | --- |
| `library` | 同一个网页，并更新它。 |
| `library:new` | 每次生成一个新网页。 |
| `sheet` | 它自己的电子表格中的一行。 |
| `sheet:<spreadsheet>#<tab>` | 该电子表格和该标签页中的一行。 |
| `email:<addresses>` | 一封电子邮件。 |
| `notify` | 一条通知。 |
| `file:<path>` | 一个文件。 |
| `webhook:<url>` | 一个网址。 |
| `none` | 哪里都不送。 |

- 它的输出字段在它自己的页面上设置（`hydor open agents`）。`results` 会列出它交回的内容，每个结果占一行。
- `export` 会把智能体保存为 `.hydor-agent` 文件（用 `-o` 指定文件名），并说明省略了哪些内容。
- `install <file>` 会说明文件带来了什么、需要什么，然后询问你，并把它安装在与你已有的同名智能体旁边，除非加上 `--replace`。`--schedules` 会添加它建议的计划，并且处于暂停状态。参见[把智能体作为文件分享](/guide/agents#share-an-agent-as-a-file)。

**账户**：

| 动词 | 作用 |
| --- | --- |
| `list` | 列出账户。 |
| `show` | 查看一个账户：谁已登录以及套餐、新会话是否使用它启动、它的用量和上限、是否存有 API 密钥（绝不显示密钥本身），以及会话在达到上限时是否会切换。 |
| `add <program> <name>` | 添加另一个账户，并立即登录。 |
| `sign-in`、`sign-out`、`remove` | 登录或退出登录某个账户，或者删除它。 |
| `use <account>` | 选择新会话启动时使用的账户。`use claude` 选择 Claude Code 自带的账户，`use automatic [program]` 让 Hydor 重新选择，选用剩余用量最多的那个。你在终端中启动的会话会跟随这个选择。 |

用于 API 额度的 API 密钥以及达到用量上限时的切换开关属于设置（`accounts.*`）。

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

### 智能体知道什么、用什么

| 命令 | 作用 |
| --- | --- |
| `hydor memory` | 智能体记住的关于你的内容：`list`、`search`、`show`、`add`、`edit`、`forget`（30 天内可恢复）和 `restore`，以及 `profile` 和 `profile edit`，用于编辑每个智能体最先读取的内容。`--scope`、`--project` 和 `--session` 指明是谁的备注。 |
| `hydor guidelines` | `show` 和 `edit` 每个智能体都遵循的内容：适用于每个会话、某个项目（`--project`）或某一个会话（`--session`）。 |
| `hydor skills` | 智能体使用的技能：`list`、`show`、`on`、`off`、`add`（来自 `SKILL.md` 或一个文件夹）和 `remove`。`--agent claude` 或 `--agent codex` 用于这些程序自带的技能。 |
| `hydor plugins` | 带有技能和工具的附加组件：`list`、`show`、`on`、`off`、`add`（内置的、Git 地址、.zip 或文件夹）和 `remove`。制作你自己的插件在它的页面上进行（`hydor open plugins`）。 |
| `hydor mcp` | 供 Claude Code 和 Codex 使用的工具服务器（MCP）：`list`、`show`、`status`（逐个启动并说明哪些可用）、`add`、`edit` 和 `remove`。`show` 会给出某个服务器的程序、范围、命令或地址，其环境变量和请求头的名称（值被隐藏），它是开启还是关闭，以及加上 `--tools` 时它有多少个工具。 |
| `hydor connections` | [已连接的应用](/guide/connections)（Notion、GitHub、Gmail……）：`list`、`show`、`services`（可以连接哪些服务）、`connect <service>` 和 `disconnect`。`connect` 接受隐藏输入的密钥，或者在你的浏览器中登录，命令会等待登录完成。某个连接的哪些工具处于开启状态，要在它的页面上设置。 |
| `hydor keys` | [保险库](/guide/connections)：`list` 列出你的密钥的名称以及每个密钥可以发往哪里，`set <NAME>` 和 `remove <NAME>`。 |

密钥的值会在你隐藏输入时询问，或者从你通过管道传入的内容中读取；它绝不会作为选项键入（你的 shell 会把它保存下来），也绝不会被打印出来。

```bash
hydor memory add I prefer short answers
hydor memory forget 42
hydor skills off research
hydor mcp add github --env GITHUB_TOKEN -- npx -y gh-mcp
hydor keys set GITHUB_TOKEN --domain github.com
hydor guidelines edit --project thesis
hydor connections connect notion --browser
```

### 设置

`hydor settings` 可以访问[设置](/settings)中的每一个选项，分为三组（**应用**、**智能体**、**功能**）及其各个部分。每个选项都有一个 id，例如 `general.resume-after-usage-limits`：先是它所在的部分，再是它的名称。你可以用这个 id 来指定一个选项，也可以用它所在的部分加上名称开头的几个词（`general.resume`），或者在只有一个匹配时单用名称；按 Tab 可以补全它们。

在终端里，单独运行 `hydor settings` 会打开一个浏览界面：先选一个部分，再选一个选项。

![hydor settings 打开的设置浏览界面，位于“应用 → 通用”部分：每个选项及其值，底部是按键提示](images/terminal-settings.webp)

- **↑** 和 **↓** 以及直接输入文字都可以查找选项。
- **Enter** 打开一个部分或修改一个选项：开关会切换，选项会列出它的值，数字或文本需要输入，按钮会先询问。
- **Esc** 返回上一级。

通过管道使用时，它会列出每一个选项。用于脚本和快速修改：

| 命令 | 作用 |
| --- | --- |
| `hydor settings list [section]` | 列出每个选项及其值，或者只列出某一部分的。 |
| `hydor settings get <option>` | 某个选项的值以及它可接受的内容。 |
| `hydor settings set <option> <value>` | 修改它：开关接受 `on` 或 `off`，选项接受它的某个值，数字接受整数，列表用逗号分隔各项（`none` 表示清空）。密钥或令牌会隐藏输入，或者从你通过管道传入的内容中读取。较长的文本来自 `--file` 或你的编辑器。 |
| `hydor settings run <option>` | 按下页面上的一个按钮（**发送测试**、**立即检查**……），如果它会删除或下载内容，会先询问。 |
| `hydor settings open [section]` | 应用中某个部分或某个选项的地址。 |

```bash
hydor settings list memory
hydor settings get general.resume-after-usage-limits
hydor settings set general.resume-after-usage-limits on
hydor settings set search.providers duckduckgo,naget
hydor settings run notifications.send-a-test
```

应用保存在每个浏览器中的内容（主题、语言、通知声音）无法从这里修改：这样的选项会这样说明，并给出页面的地址。只能在页面上修改的选项也是如此。属于终端的两项设备设置，**智能体工作时发送** 和 **终端建议**，是聊天自己的设置，可以用 `hydor settings set` 修改。

### 查找、指南、打开和 api

| 命令 | 作用 |
| --- | --- |
| `hydor find rate limit` | 搜索搜索框（**Ctrl+K**）能搜索的一切内容：页面、设置及其选项、会话、记忆、技能……`--in settings` 只在设置中查找，`--urls` 会在每个结果下面显示它的地址，`--open 2` 会在你的浏览器中打开第二个结果。 |
| `hydor guide` | 列出指南的主题。`hydor guide projects` 在终端中阅读某个主题，`hydor guide projects "what a project is"` 则阅读其中的某一节。`--sections` 会列出某个主题的各节。 |
| `hydor open` | 打印应用的地址。`hydor open published`、`hydor open settings memory`、`hydor open project thesis`、`hydor open guide projects` 或 `hydor open 6f1e2a3b`（某个会话）会打印对应页面的地址。`--browser` 还会在你的浏览器中打开它。 |
| `hydor api GET /api/projects` | 调用应用 API 的任意端点并打印它的 JSON（`hydor api POST /api/projects -d '{"name":"Thesis"}'`；请求体可以来自 `@file` 或 `-`）。这些端点在 [API 主题](/guide/api)中。 |

想使用只有网页才能提供的功能，就用 `hydor open`：幻灯片、电子表格、图片和示意图的编辑器、签名、主题的颜色、登录某个服务。

### 在聊天中

`/hydor <command>` 可以在不离开对话的情况下运行上面的任何命令：`/hydor sessions`、`/hydor memory search docker`、`/hydor settings get general.resume-after-usage-limits`。它在 `/` 菜单中，也在 `/help` 的 **Also** 部分里。

- 输入 `/hydor ` 之后，它的菜单会先列出各个领域，然后是它们的动词，再然后是每个动词所接受的对象（你的项目、会话、设置、文件夹……，就像在 shell 中按 Tab 补全的那样），当你输入 `-` 时则列出它的选项。
- 命令打印的内容显示在输入行上方，用法错误或 Hydor 拒绝的回答会以红色显示；聊天会继续。
- 命令的询问方式与在 shell 中相同，只是发生在聊天里：
  - 一个问题（删除）会打开一个选择器，第一行是 **否**。
  - 密钥或令牌在输入行中键入，显示为圆点，并且绝不会保存在你的历史记录中。
  - 它需要的编辑器会得到终端的控制权，就像 `!` 那样。
- 聊天中没有管道输入，所以较长的文本请用 `--file <path>` 给出（或者省略它，改在编辑器中书写）。
- 如果某个命令有自己的斜杠命令（`models` 有 `/model`，`tiers` 有 `/tiers`，`usage` 有 `/usage`），或者是用于 shell 的（`run`、`serve`），它会这样说明，并告诉你该用哪一个。

## 管理这台 Hydor

- `hydor status` 会告诉你 Hydor 是否在运行、它的版本和地址、数据存放在哪里、它是否作为服务运行，以及哪些会话正在工作或需要你处理（标记与 `hydor sessions` 相同）。
- `hydor serve` 在这里于前台运行 Hydor，直到你按下 Ctrl+C。
- `hydor service install` 让它作为后台服务持续运行，`hydor update` 会拉取最新代码、构建并重启，而 `hydor set-password`、`hydor setup-token` 和 `hydor access-token` 的作用就如它们的名字所示。在 Mac 应用中，`hydor update`、`hydor service install` 和 `hydor serve` 会提示这些事应用会自行完成。
- `hydor open` 会打印应用的地址；加上 `--browser` 则会在浏览器中打开。
- `hydor machines phone` 会告诉你这台电脑上是否已安装并登录 Tailscale，以及应用在你的 tailnet 上的服务地址，并附带一个可用手机相机扫描的二维码。
  - `hydor machines phone serve` 会把应用发布给你自己的设备（如果通常的地址已被占用，请用 `--port 8443`），`hydor machines phone stop` 则会把它撤下，效果和 [设置 → 应用 → 在手机上使用](/settings?s=phone) 一样。

## 使用另一台电脑上的 Hydor

在那台电脑上创建一个访问令牌（在它的 [设置 → 应用 → 机器](/settings?s=machines&find=Access%20from%20other%20machines) → **新建令牌**，或在那台电脑上运行 `hydor access-token "my laptop"`），然后连同它的地址一起指定：

```bash
hydor --server https://hydor.example.com --token acm_… sessions
```

或者一次性设置好 `HYDOR_URL` 和 `HYDOR_TOKEN`。

- 文件夹指的是那台电脑上的文件夹：除非你用 `--cwd` 指定那台电脑上的某个文件夹，否则会话会在它的默认文件夹中启动（如果地址指向这台电脑本身，例如 `http://localhost:8790`，则会沿用你当前所在的文件夹）。
- `!` 命令只能用于这台电脑自己的 Hydor。
- 在这台电脑上，命令第一次运行时会为自己创建一个令牌，它会以“This computer's command line”的名称列在 [设置 → 应用 → 机器](/settings?s=machines&find=Access%20from%20other%20machines) 中。

如果想让这台 Hydor 显示另一台电脑上的会话和网页，请把它添加为一台机器：

- `hydor machines` 会列出这台 Hydor 所使用的机器，以及它们是否有响应。
- `hydor machines add Lab --url https://lab.example.com` 会添加一台机器。如果想通过 SSH 连接，请用 `--ssh <host>` 代替 `--url`；它的访问令牌以隐藏方式输入，或通过 `--file -` 提供。
- `hydor machines remove lab` 会停止使用这台机器。

## 颜色与管道

在终端中会显示颜色（如果终端支持，则为真彩色）；当输出写入文件或交给其他程序、设置了 `NO_COLOR` 或使用了 `--no-color` 时，则不显示颜色；`FORCE_COLOR` 会强制开启颜色。

- 当你输入的内容通过管道传入时（`echo "…" | hydor`），它的效果等同于 `hydor run`。
- 当只有输出被管道传走时，对话会不带颜色、也不带不断变化的行来打印，你输入的每一行都会被发送出去。
- 这时像 `hydor sessions` 这样的列表会打印相同的列，不带颜色，也不会截断过长的内容，方便脚本读取。
- 在较窄的终端中，列表会整列省略（先是描述，再是地址或时长等其他列），而不是把名称和标题截短。

在无法显示符号的环境中（Linux 控制台、非 UTF-8 的区域设置以及旧版 Windows 控制台），命令会改用普通字符绘制：方框用 `+-|`，提示符用 `>`，标记用 `*`、`+` 和 `x`，标志用 HYDOR。

欢迎框会缩短过长的文件夹路径，同时保留 Git 分支；使用纯 ASCII 符号时也能适应终端宽度。

- `HYDOR_ASCII=1` 会在任何地方开启这一模式，`HYDOR_ASCII=0` 则会将其关闭。
- 写入文件或交给其他程序的输出会保留其中的符号，除非设置了 `HYDOR_ASCII=1`。

代理和终端命令不会继承服务器的 `DATA_DIR`、`HYDOR_APPS_DIR`、`HOST` 和 `PORT`，避免项目命令误用服务器的数据文件夹或监听地址。代理配置目录仍然可用；`HYDOR_DATA_DIR` 和 `HYDOR_SERVER_PORT` 仍会让 `hydor` 命令连接到运行当前会话的后端。

## 向智能体提问

- "为什么我的项目命令不会继承服务器的 PORT 或 DATA_DIR？"

- “我怎样在终端里和智能体对话？”
- “在我的 shell 里为 hydor 命令开启 Tab 补全。”
- “给我一个脚本：用 hydor run 审查我暂存的更改，如果发现 bug 就让提交失败。”
- “hydor run 返回退出码 3 是什么意思？”
- “智能体的浏览器想在某个网站上点击“发送”：我在终端里该按什么？”
- “我的 hydor run 停住了，因为智能体的浏览器在等待登录：我该怎么继续？”
- “在我的笔记本电脑上设置 hydor 命令，让它使用这台电脑上的 Hydor。”
- “哪个 hydor 命令可以列出我的定时任务？我怎样在终端里关掉其中一个？”
- “哪个 hydor 命令可以把一个会话的对话保存为 Markdown 文件？”
- “让终端等到当前这一轮结束后，再发送我的消息。”
- “关掉终端里的灰色建议。”
