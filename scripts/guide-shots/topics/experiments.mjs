// The Experiments topic's pictures (docs/guide/24-experiments.md): the page and its column, an experiment's runs table and
// hyperparameters, New run and New sweep, a run's page, Compare, an evaluation, an evolution, a results table and Where runs go.
// The demo's three experiments of a dense retriever, its evaluation and its finished evolution (demo.mjs) are what they show;
// every run is a few lines of Python or awk on the CPU, and the GPUs are made up (run.mjs).
export default ({ sleep, main, bottomOf, around, last, button, anyButton, cardWith, session }) => {
  /** Waits for the demo's own runs to end: they take a few seconds. */
  const quiet = async (ctx) => {
    for (let i = 0; i < 90; i++) {
      const r = await ctx.api('GET', '/api/experiments/runs?status=active&limit=50').catch(() => null);
      if (r && !r.runs?.length) return;
      await sleep(1000);
    }
  };
  const open = async (p, ctx, url, settle = 2200) => {
    await quiet(ctx);
    await ctx.go(url, { settle });
    // The evaluation's scores of the demo's runs come after them.
    await p.waitFor(`!document.body.innerText.includes('Scoring…')`, { timeout: 60000 }).catch(() => {});
    await p.park();
    await sleep(600);
  };
  const tableBottom = (p) => bottomOf(p, 'main table', 26);
  const tag = (sel) => `js:document.querySelector(${JSON.stringify(sel)})`;
  const field = (ph) => `textarea[placeholder^="${ph}"], input[placeholder^="${ph}"]`;
  const evaluationId = async (ctx) => (await ctx.api('GET', '/api/experiments/evaluations')).evaluations[0].id;
  const evolutionId = async (ctx) => (await ctx.api('GET', '/api/experiments/evolutions')).evolutions?.[0]?.id;
  /** The latest run of an experiment with this seed (the hard negatives' seed 1 has earlier attempts). */
  const runOf = async (ctx, group, seed) => (await ctx.api('GET', `/api/experiments/runs?group=${group}&limit=100`)).runs.filter((r) => r.seed === seed).sort((a, b) => b.createdAt - a.createdAt)[0];
  const dialog = last('[role="dialog"]');
  /** The demo's folders live in a scratch folder: the pictures show them under ~. */
  const hideHome = (p) =>
    p.eval(`(() => { const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); for (let n = w.nextNode(); n; n = w.nextNode()) n.nodeValue = n.nodeValue.replace(/\\/dev\\/shm\\/guide-shots-demo-[A-Za-z0-9]+\\/home/g, '~'); for (const i of document.querySelectorAll('input, textarea')) if (/guide-shots-demo/.test(i.value)) { const set = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(i), 'value').set; set.call(i, i.value.replace(/\\/dev\\/shm\\/guide-shots-demo-[A-Za-z0-9]+\\/home/g, '~')); } })()`);
  const full = async (p) => ({ clip: await main(p) });

  return [
    {
      // Show the launches in one reply, without submitting work to the real queue.
      id: 'experiments-session',
      height: 1020,
      async take(p, ctx) {
        const now = Date.now();
        const runs = ['Short queries', 'Long queries', 'Passages', 'Articles', 'Baseline'].map((label, i) => ({
          id: 'a0010' + i, name: 'Retriever | ' + label, status: ['running', 'running', 'waiting', 'waiting', 'done'][i],
          startedAt: now - (6 - i) * 60_000,
          why: i === 2 || i === 3 ? 'Waiting for one of your runs without a GPU to end.' : undefined,
        }));
        const items = [
          { kind: 'user', text: 'Compare the retrievers and tell me which runs are still waiting.' },
          ...runs.map((r) => ({ kind: 'tool', tool: { name: 'mcp__hydor__experiment_run', category: 'other', status: 'ok', title: r.name, output: JSON.stringify({ id: r.id, name: r.name }) } })),
          { kind: 'assistant', text: 'The baseline finished. Two runs are still waiting.' },
          { kind: 'turn', status: 'completed', durationMs: 5000 },
        ].map((item, seq) => ({ ...item, seq, id: 'comparison' + seq, ts: now - 10_000 + seq * 1000 }));
        // Ignore the demo transcript's live edits. Its turn end would replace the second
        // launch in the mocked timeline, splitting the group in the first capture.
        await p.initScript(`(() => {
          const on = Object.getOwnPropertyDescriptor(WebSocket.prototype, 'onmessage');
          Object.defineProperty(WebSocket.prototype, 'onmessage', { ...on, set(fn) {
            on.set.call(this, fn && function (ev) {
              const update = JSON.parse(ev.data);
              if (update.t !== 'items' || update.key !== ${JSON.stringify(ctx.sessions.pretrain.key)}) fn.call(this, ev);
            });
          }});
        })();`);
        p.routes.unshift(
          { test: /\/api\/sessions\/[^/]+\/timeline\b/, handler: async () => ({ json: { items, total: items.length, start: 0 } }) },
          { test: /\/api\/experiments\/runs\/a0010\d/, handler: async (req) => ({ json: { run: runs.find((r) => new URL(req.url).pathname.endsWith('/' + r.id)) } }) },
        );
        await ctx.go(session(ctx, 'pretrain'), { settle: 1900 });
        await p.waitFor("document.querySelector('.turn-runs .tr-counts')?.textContent.includes('2 running')");
        await p.eval("document.querySelector('.turn-runs details').open = true");
        await p.waitFor("document.querySelectorAll('.turn-runs details[open] .tr-row').length === 5");
        await sleep(450);
        await p.park();
        return p.shot(ctx.file, { clip: await around(p, ['.turn-runs:has(details[open])'], 12) });
      },
    },
    {
      id: 'experiments-overview',
      height: 760,
      async take(p, ctx) {
        // The demo's short CPU jobs have already finished. Illustrate the queue with those
        // records so the overview shows more than a single Finished section.
        await quiet(ctx);
        const { runs } = await ctx.api('GET', '/api/experiments/runs?limit=500');
        const { spaces } = await ctx.api('GET', '/api/projects');
        const thesis = spaces.find((s) => s.name === 'Thesis');
        const sample = runs.map((r, i) => {
          if (i >= 5) return r;
          const now = Date.now();
          const status = ['running', 'running', 'waiting', 'failed', 'queued'][i];
          const running = status === 'running';
          return {
            ...r, status, project: i === 1 || i === 4 ? thesis?.id : r.project,
            startedAt: running ? now - 720000 : undefined, endedAt: undefined,
            why: i === 2 ? 'Waiting for a GPU with 16 GB free.' : i === 3 ? 'Not enough GPU memory.' : undefined,
            gpus: 1, gpuIds: running ? [i] : [],
            metrics: running ? { ...r.metrics, progress: { done: i ? 32 : 68, total: 100, at: now } } : undefined,
          };
        });
        p.routes.unshift({ test: /\/api\/experiments\/runs\?/, handler: async () => ({ json: { runs: sample } }) });
        await open(p, ctx, '/experiments');
        await p.waitFor("document.querySelectorAll('.xpo-block[data-scope=running] .xpr-progress').length === 2");
        return p.shot(ctx.file, await full(p));
      },
    },
    {
      id: 'experiments-runs',
      height: 860,
      async take(p, ctx) {
        await open(p, ctx, '/experiments?e=dense-retriever-hardneg&tab=runs');
        await p.click(button('Table'), { wait: 400 });
        return p.shot(ctx.file, { clip: await main(p, await tableBottom(p)) });
      },
    },
    {
      id: 'experiments-hyperparameters',
      height: 1100,
      async take(p, ctx) {
        await open(p, ctx, '/experiments?e=dense-retriever-lr-sweep&tab=params');
        return p.shot(ctx.file, { clip: await main(p, await bottomOf(p, cardWith('Which hyperparameters matter', '.rounded-xl, .rounded-2xl'), 24)) });
      },
    },
    {
      id: 'experiments-new-run',
      height: 1000,
      async take(p, ctx) {
        await open(p, ctx, '/experiments?new=1', 1500);
        await p.click(field('python train.py'), { wait: 200 });
        await p.type('python train.py --lr 3e-4 --batch 64');
        await hideHome(p);
        await p.park();
        await sleep(400);
        return p.shot(ctx.file, { clip: await around(p, [dialog], 0) });
      },
    },
    {
      id: 'experiments-run',
      height: 900,
      async take(p, ctx) {
        const run = await runOf(ctx, 'dense-retriever-hardneg', 1);
        await open(p, ctx, `/experiments/${run.id}`);
        return p.shot(ctx.file, await full(p));
      },
    },
    {
      id: 'experiments-run-record',
      height: 900,
      async take(p, ctx) {
        const run = await runOf(ctx, 'dense-retriever-hardneg', 1);
        await open(p, ctx, `/experiments/${run.id}`);
        await p.eval(`[...document.querySelectorAll('main details')].find((e) => e.querySelector('summary')?.textContent.trim() === 'Reproducibility').open = true`);
        await p.eval(`([...document.querySelectorAll('main h2, main h3, main div')].find((e) => e.children.length === 0 && e.textContent.trim() === 'Details'))?.scrollIntoView({ block: 'start' })`);
        await sleep(800);
        const details = await p.box(`js:([...document.querySelectorAll('main h2, main h3, main div')].find((e) => e.children.length === 0 && e.textContent.trim() === 'Details'))`);
        const bottom = await bottomOf(p, anyButton('Open its code'), 28);
        return p.shot(ctx.file, { clip: { x: details.x - 16, y: 74, width: p.size.width - details.x + 16, height: bottom - 74 } });
      },
    },
    {
      id: 'experiments-compare',
      height: 1100,
      async take(p, ctx) {
        await open(p, ctx, '/experiments?e=dense-retriever-lr-sweep&tab=runs');
        for (const i of [0, 2, 3]) await p.click(`js:document.querySelectorAll('main tbody input[type="checkbox"]')[${i}]`, { wait: 300 });
        await p.click(button('Compare'), { wait: 1200 });
        await p.park();
        await sleep(500);
        const top = await p.box(dialog);
        const table = await bottomOf(p, `js:document.querySelector('[role="dialog"] table')`, 20);
        return p.shot(ctx.file, { clip: { x: top.x, y: top.y, width: top.width, height: table - top.y } });
      },
    },
    {
      id: 'experiments-evaluation',
      height: 1000,
      async take(p, ctx) {
        await open(p, ctx, `/experiments?evaluation=${await evaluationId(ctx)}`);
        return p.shot(ctx.file, { clip: await main(p, await bottomOf(p, cardWith('Raise nDCG@10 by reranking better, without making it slower', '.rounded-xl, .rounded-lg, button'), 20)) });
      },
    },
    {
      id: 'experiments-evolve',
      height: 1100,
      async take(p, ctx) {
        await open(p, ctx, `/experiments?evolution=${await evolutionId(ctx)}`);
        return p.shot(ctx.file, await full(p));
      },
    },
    {
      id: 'experiments-table',
      height: 1300,
      async take(p, ctx) {
        await open(p, ctx, '/experiments?e=dense-retriever-lr-sweep&tab=runs');
        await p.click(button('Make a table'), { wait: 1500 });
        for (const c of ['params', 'train_examples', 'train_loss', 'dev_ndcg@10', 'test_ndcg@10']) await p.click(`js:[...document.querySelectorAll('[role="dialog"] button')].find((b) => b.textContent.trim().startsWith(${JSON.stringify(c)}))`, { wait: 250 });
        await p.eval(`(() => { const sel = [...document.querySelectorAll('[role="dialog"] select')].find((x) => [...x.options].some((o) => o.text === 'A row per value of lr')); if (!sel) return; const o = [...sel.options].find((o) => o.text === 'A row per value of lr'); Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype, 'value').set.call(sel, o.value); sel.dispatchEvent(new Event('change', { bubbles: true })); })()`);
        await sleep(800);
        await p.park();
        return p.shot(ctx.file, { clip: await around(p, [dialog], 0) });
      },
    },
    {
      id: 'experiments-sweep',
      height: 1150,
      async take(p, ctx) {
        await open(p, ctx, '/experiments?new=sweep', 1500);
        await p.click(field('python train.py'), { wait: 200 });
        await p.type('python train.py --lr {lr} --batch {batch}');
        await p.click('input[placeholder="lr sweep"]', { wait: 200 });
        await p.type('retriever-lr-sweep');
        await p.click('input[placeholder="lr"]', { wait: 200 });
        await p.type('lr');
        await p.click('input[placeholder="0.001, 0.0003, 0.0001"]', { wait: 200 });
        await p.type('0.00001, 0.00002, 0.00005');
        await p.click(button('Add a hyperparameter'), { wait: 400 });
        await p.click(`js:[...document.querySelectorAll('[role="dialog"] input[placeholder="lr"]')].pop()`, { wait: 200 });
        await p.type('batch');
        await p.click(`js:[...document.querySelectorAll('[role="dialog"] input[placeholder="0.001, 0.0003, 0.0001"]')].pop()`, { wait: 200 });
        await p.type('32, 64');
        await p.click('input[placeholder^="val_loss"]', { wait: 200 });
        await p.type('dev_ndcg@10');
        await p.click(button('Higher is better'), { wait: 300 });
        await p.park();
        await sleep(600);
        await hideHome(p);
        await sleep(300);
        return p.shot(ctx.file, { clip: await around(p, [dialog], 0) });
      },
    },
    {
      id: 'experiments-places',
      height: 1100,
      async take(p, ctx) {
        await open(p, ctx, '/experiments?places=1', 1500);
        return p.shot(ctx.file, { clip: await around(p, [dialog], 0) });
      },
    },
  ];
};
