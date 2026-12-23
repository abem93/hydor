import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { zipParts } from '../pages/ooxml.ts';
import { which } from './tools.ts';
import { readSourceFolder } from './folder.ts';

const root = fs.mkdtempSync(path.join(os.tmpdir(), 'hydor-folder-test-'));
const put = (name: string, data: string | Buffer) => fs.writeFileSync(path.join(root, name), data);
try {
  assert.ok((await readSourceFolder(root)).error);
  if (process.platform !== 'win32') {
    const owned = path.join(root, 'owned'), saved = path.join(root, 'saved');
    const other = fs.mkdtempSync(path.join(os.tmpdir(), 'hydor-folder-other-'));
    fs.mkdirSync(owned);
    fs.writeFileSync(path.join(owned, 'source.txt'), 'selected source');
    fs.writeFileSync(path.join(other, 'source.txt'), 'unrelated fixture contents');
    const target = fs.realpathSync(path.join(owned, 'source.txt'));
    const originalOpen = fs.promises.open;
    let changed = false;
    fs.promises.open = (async (...args: Parameters<typeof originalOpen>) => {
      if (!changed && args[0] === target) {
        changed = true;
        fs.renameSync(owned, saved); fs.symlinkSync(other, owned);
        try { return await originalOpen(...args); }
        finally { fs.unlinkSync(owned); fs.renameSync(saved, owned); }
      }
      return originalOpen(...args);
    }) as typeof originalOpen;
    try {
      const read = await readSourceFolder(root);
      assert(changed);
      assert(!read.text.includes('unrelated fixture contents'), 'changed source paths cannot contribute unrelated contents');
    } finally {
      fs.promises.open = originalOpen;
      fs.rmSync(owned, { recursive: true, force: true });
      fs.rmSync(other, { recursive: true, force: true });
    }
  }

  put('bad.txt', Buffer.from([0xff, 0xfe]));
  put('empty.md', '   ');
  put('photo.png', 'not a source');
  const none = await readSourceFolder(root);
  assert.ok(none.error);
  assert.match(none.report, /Skipped.*bad\.txt.*UTF-8/);
  assert.match(none.report, /Skipped.*empty\.md.*text/);
  assert.match(none.report, /Skipped.*photo\.png.*unsupported/);

  const fixture = path.resolve('server/documents/pdf/test-files/printed-form.pdf');
  if (process.platform !== 'win32') fs.symlinkSync(fixture, path.join(root, 'linked.pdf'));
  // Avoid downloading the fallback PDF reader when running offline.
  const pdf = which('pdftotext');
  if (pdf) {
    fs.copyFileSync(fixture, path.join(root, 'form.pdf'));
    // A cover page with a short title and a blank page. Poppler repairs the missing xref.
    const page = (id: number, contents: string) => `${id} 0 obj << /Type /Page /Parent 2 0 R /MediaBox [0 0 400 400] /Resources << /Font << /F1 5 0 R >> >> ${contents} >> endobj`;
    const cover = 'BT /F1 12 Tf 20 350 Td (Short title) Tj ET';
    put('cover.pdf', [
      '%PDF-1.4', '1 0 obj << /Type /Catalog /Pages 2 0 R >> endobj',
      '2 0 obj << /Type /Pages /Count 2 /Kids [3 0 R 4 0 R] >> endobj',
      page(3, '/Contents 6 0 R'), page(4, ''),
      '5 0 obj << /Type /Font /Subtype /Type1 /BaseFont /Helvetica >> endobj',
      `6 0 obj << /Length ${cover.length} >> stream\n${cover}\nendstream\nendobj`,
      'trailer << /Root 1 0 R /Size 7 >>', '%%EOF',
    ].join('\n'));
  }
  put('notes.docx', zipParts([{ name: 'word/document.xml', data: '<w:document><w:body><w:p><w:r><w:t>Office text</w:t></w:r></w:p></w:body></w:document>' }]));
  put('other.odt', zipParts([{ name: 'content.xml', data: '<office:document-content><office:body><office:text><text:p>OpenDocument text</text:p></office:text></office:body></office:document-content>' }]));
  put('page.html', '<h1>Useful text</h1><script>secret()</script>');
  put('long.txt', 'a'.repeat(16_000) + 'END_MARKER');
  const got = await readSourceFolder(root);
  assert.equal(got.error, undefined, got.report);
  if (pdf) {
    assert.match(got.text, /Application form/);
    assert.ok(got.text.includes('Short title'), got.report);
    assert.match(got.report, /Included.*form\.pdf/);
    assert.match(got.report, /Included.*cover\.pdf.*blank/);
  }
  assert.match(got.text, /Office text/);
  assert.match(got.text, /OpenDocument text/);
  assert.match(got.text, /Useful text/);
  assert.doesNotMatch(got.text, /secret|linked\.pdf|bad\.txt|photo\.png/);
  assert.match(got.text, /a{16000}END_MARKER/);
  if (process.platform !== 'win32') assert.match(got.report, /Skipped.*linked\.pdf.*link/);

  put('long.txt', 'x'.repeat(56_822));
  const big = await readSourceFolder(root);
  assert.match(big.error!, /28,?000/);
  assert.equal(big.text, '');
  assert.match(big.report, /long\.txt.*56,?822/);
} finally {
  fs.rmSync(root, { recursive: true, force: true });
}
console.log('Folder source tests passed');
