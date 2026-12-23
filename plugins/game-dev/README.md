# Game development

Hydor enables this plugin by default. Its skills join the skill library and its tools load when an agent starts with a game development request or in a recognized game project. You can turn it off or remove it in **Settings → Plugins**. Hydor remembers that choice. Editor connections, engine installations and third-party services are separate.

Use the game development tools in an agent session to check a project, run tests, build a player or export art. The plugin uses Python 3.9 or later. Browser playtests also need Python Playwright and its Chromium browser. Its process runner supports Linux and macOS. Each native engine operation requires its own command on the plugin server’s PATH. The editor and project versions should match.

## Check, test or build

Give `game_inspect` the absolute path of your project. It reports the project markers and executable paths it found. Give `game_run` the same `project`, an `engine` and an `operation`. For example, these arguments export the Godot preset **Linux** into a fresh project directory.

```json
{"project":"/work/Drift","engine":"godot","operation":"build","preset":"Linux","output":"release-pack","timeout":300}
```

| Engine | `check` | `test` | `build` |
| --- | --- | --- | --- |
| Godot 4 | Import project assets with `--headless --import`. | Start the configured main scene headless and quit after two iterations. This is a boot smoke test. | Export resources as `game.pck` with `--export-pack`. Supply an existing `preset` from `export_presets.cfg`. Running the pack requires the matching engine. |
| Unity | Run a batch import and compilation with `-batchmode -nographics`. | Run the Unity Test Framework’s EditMode tests. The result links to `TestResults.xml`; inspect its counts and failures. | Build a Linux x86-64 player with `-buildLinux64Player`. The editor needs the Linux build support module, a valid license and configured scenes. |
| Unreal Engine | Run the `DataValidation` commandlet. | Run the editor automation tests matching `Project`, using NullRHI. Check the log for the matched tests and their outcomes. | Use the engine’s `RunUAT.sh BuildCookRun` to build, cook, stage and archive a Linux Development build. Put `Engine/Build/BatchFiles` on PATH and install the matching target SDK ahead of time. |
| Blender | Open a `.blend` in background mode with factory settings and automatic Python execution disabled. | Count scene objects and check unpacked external paths for missing files. Inspect path patterns such as UDIM tiles manually. | Render frame 1 with Cycles on the CPU and export `frame-0001.png`. The scene needs a render camera and the Blender build needs Cycles. |

For Unreal and Blender, supply `file` with the project’s `.uproject` or `.blend` path. Project files and export destinations may be relative to the project or absolute within it. Builds and Unity test runs create a new output directory. Omit `output` for an automatically named `game-output-…` directory. A failed or interrupted run can leave partial output there.

Use trusted projects. Engine imports, tests and builds run project code and plugins with your account’s permissions. Engines can create caches and logs, update generated files and resolve project dependencies. The wrapper supplies fixed arguments with a deadline of 60 seconds by default. Set `timeout` to 1–1200 seconds. Results include the exit code, timeout status, final 32 KiB of combined console output and whether the plugin truncated it. Builds and exports report the expected artifact path. A missing or empty artifact, process failure or timeout returns a tool error with the available evidence. Native editor logs and build products use disk space outside the console limit.

If a Godot project contains raw `.blend` files, configure the Blender executable under **Editor Settings → Filesystem → Import → Blender** before the first headless import. Godot can otherwise wait for an editor prompt until the check times out. For a direct import without Blender’s background server, set the Blender RPC port to 0. Verify the imported scene contains the expected meshes.

## Playtest a browser game

Give `game_playtest` a trusted single-file HTML build inside the project. Install the optional browser tools in the Python environment that runs this plugin.

```sh
python3 -m pip install playwright
python3 -m playwright install chromium
```

Replay a Hydor recording with the same project-relative build name saved by the Game tab.

```json
{"project":"/work/Drift","build":"phaser-game.html","replay":"tests/beacon.playtest.json","screenshot":"beacon.png","timeout":90}
```

Or hold keys for a sequence of simulation frames. An empty key list releases the controls. Use `w`, `a`, `s`, `d` or the directions `left`, `right`, `up`, `down`. A run accepts up to 64 segments and 600 frames altogether.

```json
{"project":"/work/Drift","build":"phaser-game.html","inputs":[{"keys":["right","w"],"frames":30},{"keys":[],"frames":5}]}
```

The game must send Hydor runtime states to its parent and implement the corresponding pause, step or replay commands. Input runs start at the first acknowledged pause and verify each single-frame advance. Replays must acknowledge playback at the initial frame, then pause at the recorded frame with the same ordered objects, names and property values. The tool reports the final frame, game-reported FPS, scene comparison for replays and errors. Small scenes also include the objects. A missing state, runtime or browser error, mismatch or timeout fails the tool call. A screenshot is optional and must be a new PNG inside the project. A completed comparison can produce a screenshot even when it fails.

Each run uses a fresh headless browser profile, software rendering and a scripts-only sandboxed iframe. It serves only the selected HTML to the game. The browser context is offline. The runner can fetch the starter engines’ pinned Phaser 3.90.0 and Three.js 0.170.0 scripts from jsDelivr without redirects. Games that load other scripts, local assets or a development server need a single-file build for this tool.

To include real browser fixtures in the plugin test suite below, set `HYDOR_PLAYTEST_BROWSER_TEST=1` in its environment.

## Export sprites and maps

Call `game_export` with one of the following sets of arguments. The destination’s parent directory must exist, and the destination must be a new file. The exporter reserves that name before starting, so a failed export can leave an empty or partial file. A Tiled map may reference external tilesets and images, so keep their relative paths valid when moving the export.

```json
{"project":"/work/Drift","engine":"aseprite","source":"art/pilot.aseprite","destination":"art/pilot-sheet.png"}
```

```json
{"project":"/work/Drift","engine":"tiled","source":"maps/harbor.tmx","destination":"maps/harbor.json"}
```

Aseprite’s batch `--sheet` command packs animation frames into one PNG. The Tiled CLI uses `--export-map json` to convert `.tmx` or `.tmj` to `.json` or `.tmj`, with Qt in offscreen mode.

## Connect an editor bridge

A bridge has its own installation and connection steps. In `game_editor_bridge`, `discover` gives setup help for an editor. Configure one trusted MCP endpoint or installed command for each editor you use. Put the following kind of JSON in the **value** of the plugin server environment variable `HYDOR_GAME_BRIDGES`. You can set it in the launching environment or as a string under `mcpServers.game-dev.env` in your own copy of `mcp.json`. Replace the example paths and port with the ones on your computer, then start a fresh agent session.

```json
{
  "unity": {"url": "http://127.0.0.1:8080/mcp"},
  "blender": {"command": "/opt/blender-mcp/.venv/bin/mcp-for-blender"},
  "godot": {"command": "/usr/bin/node", "args": ["/opt/godot-mcp/build/index.js"]},
  "unreal": {
    "command": "/opt/unreal-mcp/.venv/bin/python",
    "args": ["/opt/unreal-mcp/Python/unreal_mcp_server.py"],
    "cwd": "/opt/unreal-mcp/Python"
  }
}
```

- In CoplayDev’s Unity MCP package, start its local HTTP server from the Unity MCP window and connect the editor. Copy the exact Streamable HTTP MCP URL into the Unity profile.
- For Blender, enable the bridge add-on in Blender and connect it from the sidebar. Configure the installed `mcp-for-blender` command as the stdio server. The add-on’s TCP port uses a separate protocol. [MCP for Blender](https://github.com/ahujasid/mcp-for-blender)
- For the [Godot MCP Toolkit](https://github.com/NPGameDev/godot-mcp-toolkit), enable the editor add-on and configure the installed Node server. Query `scene_get_tree` to check the editor connection.
- For Coding-Solo’s Godot MCP, configure Node and the built server entry point. Provide `projectPath` when querying a project. The project inspection tools can operate without a live editor connection.
- For chongdashu’s Unreal MCP, enable its editor plugin and open the project. Configure the bridge’s installed Python environment and server entry point for stdio. The MCP server connects to the editor plugin.

Stdio profiles take an absolute executable path, an optional array of fixed arguments and an optional absolute working directory. Use the paths from your installed bridge’s launch instructions. An agent tool call selects the editor profile. HTTP profiles accept a plain HTTP URL on `127.0.0.1`, `localhost` (IPv4) or `[::1]` with an explicit port. The optional tool argument `url` must match the configured endpoint. The client connects directly and refuses redirects, credentials, query strings and fragments.

First list the actual tools. `tools` contains all names the server advertises and `callable` contains the supported subset. This exchange tests the MCP connection; a scene query also exercises the editor connection.

```json
{"editor":"blender","operation":"test"}
```

Then call a supported tool by its exact name. For example, inspect a Blender object or list the Unity scene hierarchy.

```json
{"editor":"blender","operation":"query","tool":"get_object_info","arguments":{"name":"Cube"}}
```

```json
{"editor":"unity","operation":"query","tool":"manage_scene","arguments":{"action":"get_hierarchy"}}
```

Other supported queries include Godot’s `get_godot_version` and `get_project_info`, Unreal’s `get_actors_in_level` and Blender’s `get_scene_info`. The `action` operation supports `select_object` and `focus_object` with a single object `name` when the bridge advertises those exact tools. Use `discover` for each editor’s list. Bridge versions vary in tool names and arguments.

Each test, query or action initializes a fresh MCP session, sends the initialized notification and reads the tool catalog, including pagination. The HTTP client negotiates the protocol version, passes the session ID when supplied and supports JSON and SSE replies to POST requests. On completion it closes the stdio process or releases the negotiated HTTP session. Each exchange has a 15-second wall-clock deadline and a 256 KiB limit per incoming message. Legacy HTTP+SSE endpoints, authenticated endpoints and client callbacks such as sampling are unsupported.

## Verify the plugin

From the repository root, run the following command. The suite starts the plugin over real MCP stdio, connects it to a second stdio MCP process and a loopback HTTP fixture, and exercises native commands using executable stand-ins. It checks artifact handling, unsafe arguments, redirects, log bounds and timeouts. No editor installation or GPU is needed.

```bash
CUDA_VISIBLE_DEVICES='' PYTHONDONTWRITEBYTECODE=1 python3 -m unittest discover -s plugins/game-dev/server -p '*_test.py' -v
```
