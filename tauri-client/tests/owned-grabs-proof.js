// Exercises existing controls in actual native WebKit; pages and files belong only to this fixture.
(async () => {
  if (window.__hydorDownloadsRunning) return; window.__hydorDownloadsRunning = true;
  const fixture = __FIXTURE__;
  const assert = (value, message) => {if (!value) throw Error(message);};
  const wait = async (fn, label) => {const end = Date.now() + 25000; while (Date.now() < end) {window.__hydorScratchProof = {done: false, waiting: label}; const value = await fn(); if (value) return value; await new Promise(r => setTimeout(r, 100));} throw Error('Timeout: ' + label);};
  const call = async (url, body, method = body === undefined ? 'GET' : 'POST') => {const res = await fetch(url, {method, headers: {'content-type': 'application/json'}, ...(body === undefined ? {} : {body: JSON.stringify(body)})}); assert(res.ok, url + ': ' + res.status + ' ' + (!res.ok ? await res.text() : '')); return res.json();};
  const view = async () => (await call('/api/browser/sessions/browsing')).view;
  const jobs = async () => (await call('/api/browser/browsing/grabs')).jobs;
  const button = label => [...document.querySelectorAll('button,[role="menuitem"]')].find(el => !el.disabled && (el.textContent.trim() === label || el.querySelector(':scope > span.flex-1')?.textContent.trim() === label));
  let jobIds = [];
  try {
    await wait(async () => (await fetch('/api/sessions')).ok, 'private sign-in');
    assert(window.hydorDesktop?.browserMode === 'streamed', 'Actual owned browser capability');
    const previous = sessionStorage.getItem('download-proof');
    if (previous) {jobIds = JSON.parse(previous); assert(Array.isArray(jobIds) && jobIds.length === 4, 'Saved job identifiers'); const kept = await jobs(); assert(jobIds.every(id => kept.some(job => job.id === id)), 'Jobs survive WebKit reload'); window.__hydorScratchProof = {done: true, ok: true, actualDownloadControls: true, scanProbePreview: true, unexpectedProgramRefused: true, pauseResume: true, stopCleanup: true, privateRefused: true, reload: true, jobIds, cookieExposed: document.cookie.includes('wa_session=')}; return;}
    if (location.pathname !== '/browser') {location.href = '/browser?url=' + encodeURIComponent(fixture.pageOrigin + '/files'); return;}
    const normal = await wait(async () => (await view()).tabs.find(t => t.title === 'Generated downloads' && t.url.endsWith('/files')), 'Generated normal download page');
    const menu = await wait(() => document.querySelector('button[aria-label="Menu"]'), 'Browser menu'); menu.click();
    (await wait(() => button('Downloads'), 'Downloads menu item')).click();
    (await wait(() => button('Download from this page…'), 'Download page shortcut')).click();
    await wait(() => document.body.textContent.includes('2 files') && document.body.textContent.includes('report.txt') && document.body.textContent.includes('picture.png'), 'Existing scan list');
    const download = await wait(() => [...document.querySelectorAll('button')].find(el => !el.disabled && el.textContent.trim().startsWith('Download 2 files (')), 'Existing download button'); download.click();
    const first = await wait(async () => (await jobs()).find(job => job.saved === 2), 'Real native marked downloads'); jobIds.push(first.id);
    const open = async suffix => {await call('/api/browser/browsing/tabs', {url: fixture.pageOrigin + suffix}); return wait(async () => (await view()).tabs.find(t => t.url.endsWith(suffix) && t.title === 'Generated downloads'), 'Generated ' + suffix + ' page');};
    const unexpected = await open('/unexpected'), scan = await call('/api/browser/browsing/grabs/scan', {tab: unexpected.id});
    const failed = await call('/api/browser/browsing/grabs', {tab: unexpected.id, scan: scan.scan, ids: [scan.files[0].id]}); jobIds.push(failed.job.id);
    await wait(async () => (await jobs()).find(job => job.id === failed.job.id && job.failed === 1 && /sent a program/.test(job.error)), 'Unexpected executable refused');
    const long = await open('/slow'), list = await call('/api/browser/browsing/grabs/scan', {tab: long.id});
    const start = async suffix => {const file = list.files.find(f => new URL(f.url).search === suffix); assert(file, 'Listed generated slow file'); return (await call('/api/browser/browsing/grabs', {tab: long.id, scan: list.scan, ids: [file.id]})).job;};
    const paused = await start(''); jobIds.push(paused.id);
    await wait(async () => (await jobs()).find(job => job.id === paused.id && job.bytes > 0 && job.saved === 0), 'Partial bytes before pause');
    await call('/api/browser/browsing/grabs/' + paused.id, {action: 'pause'}, 'PATCH');
    assert((await jobs()).find(job => job.id === paused.id).state === 'paused', 'Job paused');
    await call('/api/browser/browsing/grabs/' + paused.id, {action: 'resume'}, 'PATCH');
    await wait(async () => (await jobs()).find(job => job.id === paused.id && job.saved === 1), 'Range resume completes');
    const stopped = await start('?stop=1'); jobIds.push(stopped.id);
    await wait(async () => (await jobs()).find(job => job.id === stopped.id && job.bytes > 0 && job.saved === 0), 'Partial bytes before stop');
    await call('/api/browser/browsing/grabs/' + stopped.id, {action: 'stop'}, 'PATCH'); assert((await jobs()).find(job => job.id === stopped.id).state === 'stopped', 'Job stopped');
    await call('/api/browser/browsing/tabs', {url: fixture.pageOrigin + '/files', private: true});
    const priv = await wait(async () => (await view()).tabs.find(t => t.private && t.title === 'Generated downloads'), 'Private generated tab');
    const denied = await fetch('/api/browser/browsing/grabs/scan', {method: 'POST', headers: {'content-type': 'application/json'}, body: JSON.stringify({tab: priv.id})}); assert(denied.status === 409, 'Private scan refused');
    await call('/api/browser/browsing/tabs/' + priv.id, undefined, 'DELETE');
    await call('/api/browser/sessions/browsing/tab', {id: normal.id});
    sessionStorage.setItem('download-proof', JSON.stringify(jobIds)); location.reload();
  } catch (error) {let state; try {state = await jobs();} catch {} window.__hydorScratchProof = {done: true, ok: false, error: String(error.message || error), jobs: state, jobIds, path: location.pathname, body: document.body.innerText.slice(-1800)};}
})();
