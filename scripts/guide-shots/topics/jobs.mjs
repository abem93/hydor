// The Jobs topic's pictures (docs/guide/31-jobs.md): rows at work with their progress and time left, queued jobs and what they
// wait for, the finished list, a job's tags dialog, the timeline and a job's panel with its output. The demo runs nothing in the
// background, so every shot asks for made-up jobs (`jobs: true`: demo.mjs, run.mjs).
export default ({ sleep, main, bottomOf, around, last, button, anyButton }) => {
  const dialog = last('[role="dialog"]');
  const row = (name) => `js:[...document.querySelectorAll('[data-job]')].find((e) => e.querySelector('button')?.textContent.trim() === ${JSON.stringify(name)})`;
  const rowButton = (name) => `js:${row(name).slice(3)}.querySelector('button')`;
  const rowMenu = (name) => `js:${row(name).slice(3)}.querySelector('button[aria-label="More"]')`;
  /** The demo's folders live in a scratch folder: the pictures show them under ~. */
  const hideHome = (p) =>
    p.eval(`(() => { const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); for (let n = w.nextNode(); n; n = w.nextNode()) n.nodeValue = n.nodeValue.replace(/\\/dev\\/shm\\/guide-shots-demo-[A-Za-z0-9]+\\/home/g, '~'); })()`);
  const open = async (p, ctx, url = '/jobs') => {
    await ctx.go(url, { settle: 2000 });
    await p.park();
    await sleep(300);
  };
  return [
    {
      // Running: the rows with a bar, the percentage and the time left.
      id: 'jobs-running',
      jobs: true,
      height: 1000,
      async take(p, ctx) {
        await open(p, ctx);
        return p.shot(ctx.file, { clip: await around(p, [row('Fine-tune the reranker'), row('Download the passages')], 0) });
      },
    },
    {
      // Queued: what a job waits for (another job, its turn in a queue) and when it should start.
      id: 'jobs-queued',
      jobs: true,
      height: 1000,
      async take(p, ctx) {
        await open(p, ctx);
        await p.click('[data-job-scope="queued"]', { wait: 600 });
        await p.park();
        return p.shot(ctx.file, { clip: await around(p, [row('Evaluate on TREC DL 2023'), row('Sweep: batch sizes')], 0) });
      },
    },
    {
      // Finished: how each one ended (done, failed, stopped, never started, ended), by the day.
      id: 'jobs-finished',
      jobs: true,
      height: 1400,
      async take(p, ctx) {
        await open(p, ctx, '/jobs');
        await p.click('[data-job-scope="finished"]', { wait: 1200 });
        await p.park();
        await sleep(400);
        const last = `js:[...document.querySelectorAll('main section')].at(-1)`;
        return p.shot(ctx.file, { clip: await main(p, await bottomOf(p, last, 14)) });
      },
    },
    {
      // A job's tags: the dialog with who tagged it and the tags to pick from.
      id: 'jobs-tags',
      jobs: true,
      height: 1000,
      async take(p, ctx) {
        await open(p, ctx);
        await p.click(rowMenu('Build the search index'), { wait: 700 });
        await p.click(`js:[...document.querySelectorAll('[role="menuitem"], [role="menu"] button, button')].filter((e) => e.textContent.trim().startsWith('Edit tags')).pop()`, { wait: 900 });
        await p.park();
        await sleep(400);
        return p.shot(ctx.file, { clip: await around(p, [dialog], 0) });
      },
    },
    {
      // The Timeline view: a bar for each job that runs or waits.
      id: 'jobs-timeline',
      jobs: true,
      height: 900,
      async take(p, ctx) {
        await open(p, ctx);
        await p.click(button('Timeline'), { wait: 1200 });
        await p.park();
        await sleep(400);
        const chart = `js:[...document.querySelectorAll('main div')].filter((e) => e.className.includes('rounded-xl') && e.textContent.includes('Run so far')).pop()`;
        return p.shot(ctx.file, { clip: await around(p, [chart], 0) });
      },
    },
    {
      // A job's panel: its state, the time left and why, its tags, Stop, the command and its output.
      id: 'jobs-panel',
      jobs: true,
      height: 900,
      async take(p, ctx) {
        await open(p, ctx);
        await p.click(rowButton('Build the search index'), { wait: 1500 });
        await p.park();
        await sleep(500);
        await hideHome(p);
        return p.shot(ctx.file, { clip: await p.box('[data-job-inspector]') });
      },
    },
  ];
};
