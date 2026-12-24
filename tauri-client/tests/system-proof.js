(async () => {
  if (window.__hydorSystemProofRunning) return;
  window.__hydorSystemProofRunning = true;
  let stage = 'visible native window';
  const assert = (value, message) => { if (!value) throw Error(message); };
  const wait = async (fn, label, ms = 25000) => {
    const end = performance.now() + ms;
    while (performance.now() < end) {
      window.__hydorScratchProof = {done: false, stage, waiting: label, documentVisibility: document.visibilityState};
      const value = await fn();
      if (value) return value;
      await new Promise(resolve => setTimeout(resolve, 100));
    }
    throw Error('Timeout: ' + label);
  };
  let originalFetch;
  try {
    assert(location.hostname === '127.0.0.1' && location.port !== '8790', 'Only an owned private scratch backend');
    await wait(() => document.visibilityState === 'visible', 'Actual native document must be visible', 8000);
    await wait(() => document.querySelector('[data-rail]') && window.hydorDesktop, 'Signed-in native application');
    const calls = [];
    let failNext = true;
    originalFetch = window.fetch;
    window.fetch = async (...args) => {
      const [input, options] = args;
      const url = new URL(typeof input === 'string' || input instanceof URL ? input : input.url, location.href);
      const method = options?.method || (input instanceof Request ? input.method : 'GET');
      if (url.origin === location.origin && url.pathname === '/api/system' && method === 'GET') {
        if (failNext && location.pathname.startsWith('/system')) {
          failNext = false;
          calls.push({path: url.pathname, status: 503, generated: true});
          return new Response('{"error":"Generated temporary reading failure"}', {status: 503, headers: {'content-type': 'application/json'}});
        }
        const response = await originalFetch.apply(window, args);
        calls.push({path: url.pathname, status: response.status, generated: false});
        return response;
      }
      return originalFetch.apply(window, args);
    };
    const tool = label => [...document.querySelectorAll('[data-rail] button')].find(button => button.getAttribute('aria-label')?.split(' (')[0] === label);
    stage = 'System loading and retry';
    (await wait(() => tool('System'), 'System sidebar shortcut')).click();
    const resources = await wait(() => location.pathname === '/system' && document.querySelector('.system-resources'), 'System Overview');
    await wait(() => resources.textContent.includes('Status unavailable') && [...resources.querySelectorAll('button')].some(button => button.textContent.trim() === 'Retry'), 'Initial reading failure has a retry');
    [...resources.querySelectorAll('button')].find(button => button.textContent.trim() === 'Retry').click();
    await wait(() => resources.querySelector('.resource-strip') && !resources.textContent.includes('Status unavailable'), 'Real host readings render after retry');
    assert(calls.some(call => !call.generated && call.status === 200), 'Actual read-only host snapshot completed');
    stage = 'Monitor polling and retained readings';
    [...resources.querySelectorAll('button')].find(button => button.textContent.includes('Open Monitor')).click();
    await wait(() => location.pathname === '/system/monitor' && document.querySelector('[data-monitor-panel="cpu"]'), 'Actual Monitor cards render');
    const beforePoll = calls.length;
    await wait(() => calls.length > beforePoll && calls.at(-1).status === 200, 'Visible Monitor polls real readings', 15000);
    failNext = true;
    await wait(() => document.querySelector('[role="alert"]')?.textContent.includes('Could not update'), 'A generated poll failure is shown', 15000);
    assert(document.querySelector('[data-monitor-panel="cpu"]'), 'Last good readings stay rendered during the error');
    [...document.querySelector('[role="alert"]').querySelectorAll('button')].find(button => button.textContent.trim() === 'Retry').click();
    await wait(() => !document.querySelector('[role="alert"]') && calls.at(-1).status === 200, 'Monitor retry restores real readings');
    document.querySelector('[data-monitor-reading="cpu"]').click();
    await wait(() => new URLSearchParams(location.search).get('section') === 'cpu' && document.activeElement?.getAttribute('data-monitor-panel') === 'cpu', 'CPU navigation focuses its panel');
    document.querySelector('[data-monitor-section="processes"]').click();
    await wait(() => new URLSearchParams(location.search).get('section') === 'processes' && document.querySelector('[data-monitor-panel="processes"]'), 'Monitor section navigation');
    stage = 'visible sidebar marker frames';
    const frames = [];
    let previous;
    for (let i = 0; i < 40; i++) {
      const stamp = await new Promise(resolve => requestAnimationFrame(resolve));
      if (previous !== undefined) frames.push(stamp - previous);
      previous = stamp;
    }
    for (const label of ['Settings', 'System', 'Settings', 'System', 'Settings', 'System']) {
      tool(label).click();
      await new Promise(resolve => requestAnimationFrame(resolve));
      const selected = document.querySelector('[data-rail] button[aria-current="page"]');
      const marker = selected?.querySelector('[data-rail-static-marker]');
      assert(selected?.getAttribute('aria-label')?.startsWith(label) && marker, 'The selected sidebar marker follows the actual tab');
      assert(document.querySelectorAll('[data-rail-static-marker]').length === 1, 'Exactly one native static marker');
      const box = marker.getBoundingClientRect(), parent = selected.getBoundingClientRect();
      assert(box.height > 0 && box.top >= parent.top && box.bottom <= parent.bottom, 'Marker stays aligned on the rendered frame');
    }
    assert(document.visibilityState === 'visible', 'Window remains genuinely visible');
    const sorted = [...frames].sort((a, b) => a - b);
    window.__hydorScratchProof = {done: true, ok: true, documentVisibility: document.visibilityState,
      initialReadingFailure: true, overviewRetry: true, realHostSnapshotRendered: true,
      realMonitorPolling: true, lastGoodReadingsRetained: true, monitorRetry: true,
      cpuPanelNavigation: true, sectionNavigation: true, markerAlignedAcrossSixSwitches: true,
      frameTimingMs: {samples: frames.length, median: sorted[Math.floor(sorted.length / 2)], p95: sorted[Math.floor(sorted.length * .95)], maximum: sorted.at(-1)},
      systemRequests: calls, hostMetricsReadOnly: true, rawHostMetricsRetained: false,
      generatedAppData: true, physicalInputTested: false, cookieExposed: document.cookie.includes('wa_session=')};
  } catch (error) {
    window.__hydorScratchProof = {done: true, ok: false, stage, error: String(error?.message || error), documentVisibility: document.visibilityState};
  } finally {
    if (originalFetch) window.fetch = originalFetch;
  }
})();
