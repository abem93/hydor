# verify-env: a scratch Hydor to reproduce a problem and check a fix in

`scripts/verify-env` starts an isolated copy of Hydor from a built tree, signs it in, and prints how to reach it. It is
for an agent (the issue fixer's reproduction step, a reviewer, anyone who has to see a feature work) and for people. The
copy has nothing of the app you use: its own `HOME`, `TMPDIR`, `DATA_DIR`, `CLAUDE_CONFIG_DIR` and `CODEX_HOME` under
`/tmp`, a free port for the app, its preview and its web apps, `NODE_ENV=development` (so it never installs a service or an
autostart entry), search by meaning and word suggestions off (`HYDOR_EMBED=off`, `HYDOR_SUGGEST=off`) and no graphics card
(`CUDA_VISIBLE_DEVICES` empty).

Its environment is built from a short list (`PATH`, `LANG`, `TZ`, `TERM`) rather than copied from yours. Inside a Hydor
session `HYDOR_SERVER_PORT`, `HYDOR_DATA_DIR`, `GH_TOKEN` and the like are set: copied, they would aim the scratch copy at
the real app or hand it your keys. Add what a check needs with `--env NAME=value`.

## 1. Build the tree

It starts from a **built** tree: `dist/server` and `dist/web`. Build in a worktree or a copy of your own, never in the
checkout the app you use runs from (that `dist/` is live):

```bash
git worktree add -b fix/42 /tmp/issue-42 origin/main     # or the worktree you are in
cd /tmp/issue-42
npm ci                                                   # Node.js 22.12+; never with --ignore-scripts
nice npm run build                                       # the server and the web app into dist/
```

A tree with its `node_modules` already: `OUTDIR=dist/server node scripts/build-server.mjs && npx vite build`. Build again
after each change you want to see: the scratch copy runs what was built, not your source.

## 2. Start it

```bash
scripts/verify-env start                  # from the tree the script is in; --root DIR for another one
```

It prints the address, the password, a session cookie, the folders and how to stop it:

```
Scratch Hydor "default" is running (pid 824604).
  address   http://127.0.0.1:40099
  password  f2Jz0Zpytz9HG3pq   (sign in with the password alone)
  cookie    wa_session=…
  home      /tmp/hydor-verify-env-default/home
  data      /tmp/hydor-verify-env-default/data
  log       /tmp/hydor-verify-env-default/server.log
```

Behind it: the folder `/tmp/hydor-verify-env-<name>/` is made (it keeps a marker file; one without it is never touched), the
server starts detached from there, and once `/api/health` answers the script does what a first run does: asks
`node dist/server/cli.js setup-token` for the one-time token, then `POST /api/auth/setup` with it and a password.

Options: `--name N` (several at once; default `default`), `--port N` (default: a free one), `--password PW` (at least 10
characters; default random), `--base DIR` (where the folder goes, `/tmp`; see below), `--stubs` (stand-ins for `claude` and
`codex` that only say their version, so pages show the programs as installed; no agent runs), `--env NAME=value`
(repeatable), `--json` (the details as JSON). `status`, `list` and `env` read what is running; `env` prints
shell lines: `eval "$(scripts/verify-env env)"` sets `VERIFY_URL`, `VERIFY_PASSWORD`, `VERIFY_COOKIE`, `VERIFY_HOME`,
`VERIFY_DATA_DIR` and `VERIFY_ROOT`.

## 3. Stop it, always

```bash
scripts/verify-env stop          # --name N for another; --keep to keep its folder (the log, its data) to look at
```

It stops exactly what it started: its tmux server (a socket inside its data folder), the processes below the server, then the
server, each by the PID it saved, checked against the process's start time so a reused PID is left alone. It never kills by
name (never `pkill -f node`: that takes your own app too) and then removes the folder. Do it as the last step of every check,
also when the check failed. Deleting the folder alone also ends any agent it left running, within a minute, but the server
stays.

## 4. Drive it

**With curl.** Calls from a script need the cookie, and `POST`, `PUT`, `PATCH` and `DELETE` an `origin` header with the
address (the app refuses a cross-site write). Signing in again by hand:

```bash
eval "$(scripts/verify-env env)"
curl -s "$VERIFY_URL/api/health"                                           # {"ok":true,"version":"…"}
curl -s -c jar -X POST "$VERIFY_URL/api/auth/login" -H "origin: $VERIFY_URL" \
  -H 'content-type: application/json' -d "{\"password\":\"$VERIFY_PASSWORD\"}"   # {"ok":true}, the cookie in `jar`
curl -s -b jar "$VERIFY_URL/api/tasks"                                     # {"tasks":[]}
curl -s -H "cookie: $VERIFY_COOKIE" "$VERIFY_URL/api/sessions"             # or the cookie it printed
```

The routes are in `docs/guide/90-api.md`; a few that most checks use:

| To check | Call |
| --- | --- |
| Settings, one option | `GET /api/settings?q=<words>`, `PUT /api/settings/<id>` `{ value }` |
| A project and its sessions | `POST /api/projects` `{ name }`, `GET /api/sessions` |
| A scheduled task | `POST /api/tasks` (body in the guide), `POST /api/tasks/<id>/run`, `GET /api/tasks/<id>/runs` |
| A webhook task | `POST /hooks/<secret>` (the task's `hookPath`; no cookie), with a JSON body |
| What waits on you | `GET /api/inbox` |
| Memory, pages, apps | `GET /api/memory`, `GET /api/pages`, `GET /api/apps` |

**With a browser.** `scripts/guide-shots/cdp.mjs` drives Playwright's Chromium headless shell (set `CHROME=` if it is
not in `~/.cache/ms-playwright`) with real mouse and key events. It opens each page in a fresh browser context, so set the
cookie on it and do every step of one check in the same page:

```js
// node check.mjs "$VERIFY_URL" "${VERIFY_COOKIE#wa_session=}"        (a file outside the repository)
import { Browser, sleep } from '/path/to/tree/scripts/guide-shots/cdp.mjs';
const [url, cookie] = process.argv.slice(2);
const b = await Browser.launch();
const p = await b.page();
await p.viewport(1000, 900, { scale: 1 });
await p.cookie('wa_session', cookie, url);
await p.goto(`${url}/settings?s=tasks`, { settle: 1500 });
await p.click(p.byText('Show all examples'));
const row = p.byText('Fix new issues');
await p.eval(`(${row.slice(3)})?.scrollIntoView({ block: 'center' })`);
await p.click(row);                         // the example's form opens
await p.shot('/tmp/check.png');             // look at it; p.errors holds the page's script errors
await b.close();
```

`p.click(target)` takes a selector or `p.byText('label')`; `p.eval(js)` reads the page; `p.waitFor(js)` waits for a
condition; `p.type`, `p.key`, `p.hover`, `p.viewport(390, 844, { mobile: true })` (a phone) and `p.shot(file)` do the rest. Look at
the picture, and read `p.errors`: a page that renders can still have thrown. Pages worth opening: `/` (start page),
`/settings?s=<section>&find=<option>`, `/settings?s=tasks`, `/inbox`, `/projects`, `/apps`, `/git`.

**With the tests.** The scratch copy is for what you must see run; the tests (`npm run check`) are for the rest. A test
makes its own scratch `DATA_DIR` as `docs/development.md` says, so it needs no `verify-env`.

## What spoils a check

- **A stale build.** The copy runs `dist/`. If you changed code and did not build, you are checking the old one. `GET
  /api/health` gives the version, not the commit: after a build, start a fresh copy (`stop`, then `start`).
- **Building in the wrong place.** Never `npm run build` in the checkout the app you use is served from.
- **No agent signs in.** The scratch home has no Claude Code, Codex or other sign-in, on purpose: its sessions cannot run an
  agent, so a check that needs one (a real turn, a tool run) cannot be done here. Test the app's own side: the task, the
  webhook, the page, the route. `--stubs` only makes the pages show the programs as installed. A sign-in of your own folder
  (`--env CLAUDE_CONFIG_DIR=…`) must never come with a copy of the app's sessions or its database (`docs/development.md`): the
  copy would take them for its own and wake your sessions.
- **Temporary folders hide repositories.** The Git page does not list repositories found under `/tmp` or `/var/tmp`. To check
  something on it, start with `--base /dev/shm` (the copy then lives there) and make the repository under `$VERIFY_HOME`. The
  scratch home has no `~/.gitconfig`, so give a repository there an identity (`git -C <repo> config user.name x`, then
  `user.email x@example.com`) before committing in it.
- **Nothing to look at.** A new copy is empty: no projects, memory, tasks or sessions. Make what the check needs through the
  API (above) first.
- **Features that need a download or a service.** Search by meaning, word suggestions, the models for pictures and speech, and
  anything behind a connected account are off or empty. Say so in the report instead of calling the feature broken.
- **The cookie and the origin.** A write without an `origin` header, or a cookie from another copy (each start makes a new
  secret), is refused: 401 or 403 there is no bug in the feature.
- **Ports.** Each start picks free ports. Do not reuse an address from an earlier run: its server is gone.
- **Time.** The copy follows the computer's time zone (`TZ` passes on). A check of a time of day (a scheduled task) should
  set a time a few minutes ahead and wait, or use **Run now**.
- **Leaving it running.** A copy left behind keeps its port, its processes and, for an agent, its session showing as working.
  Stop it, also on failure (`trap 'scripts/verify-env stop' EXIT` in a shell script).
- **Secrets in the log.** `server.log` and the state file (mode 600) hold the password and the cookie of a throwaway copy,
  nothing of yours. Do not paste them into an issue or a pull request, and say "a scratch copy" there, not its address.

## For the issue fixer

The `issue-fixer` skill points here for Hydor's own issues: build the tree in a worktree, `start`, reproduce the report
through the routes or the page above (write down the calls and what came back), fix, build again, `stop`, `start`, show it
passes, `stop`. The pull request's "How it was reproduced" says which calls or pages and what was seen, as the steps a
reviewer can repeat.

For long scratch data paths, `stop` reads the built server's private terminal address resolver and stops that own tmux server. It does not create an address during cleanup. Older built trees retain their original data-folder socket handling.
