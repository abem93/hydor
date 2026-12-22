// Ordinary generated mail only: no server, account, network request or vulnerability payload.
import assert from 'node:assert/strict';
import {simpleParser} from 'mailparser';
import {createRequire} from 'node:module';
const require=createRequire(import.meta.url);
const {parseDocument}=require('htmlparser2');
const {textContent,getElementsByTagName}=require('domutils');
const html='<html><body><h1>Generated summary</h1><p>Review <strong>ready</strong> &amp; waiting.</p><ul><li>First task</li><li>Second task</li></ul><a href="https://example.invalid/review">Open review</a></body></html>';
const document=parseDocument(html);
assert(textContent(document).includes('Review ready & waiting.'));
assert.equal(getElementsByTagName('li',document.children,true).length,2,'Fixed utilities accept the mail parser DOM node version');
const attachment='Generated attachment only';
const raw=[
 'From: Generated Sender <sender@example.invalid>',
 'To: Generated Recipient <recipient@example.invalid>',
 'Subject: Generated parser compatibility',
 'MIME-Version: 1.0',
 'Content-Type: multipart/mixed; boundary="generated-boundary"',
 '',
 '--generated-boundary',
 'Content-Type: text/html; charset=utf-8',
 'Content-Transfer-Encoding: 8bit',
 '',html,
 '--generated-boundary',
 'Content-Type: text/plain; name="generated.txt"',
 'Content-Disposition: attachment; filename="generated.txt"',
 'Content-Transfer-Encoding: base64',
 '',Buffer.from(attachment).toString('base64'),
 '--generated-boundary--','',
].join('\r\n');
const mail=await simpleParser(Buffer.from(raw));
assert.equal(mail.subject,'Generated parser compatibility');
assert.equal(mail.html,html);
const htmlOnly=await simpleParser('Content-Type: text/html; charset=utf-8\r\n\r\n'+html);
for(const text of ['GENERATED SUMMARY','Review ready & waiting.','First task','Second task','Open review'])assert(htmlOnly.text?.includes(text),'HTML-only mail derives text: '+text);
assert.equal(mail.attachments.length,1);
assert.equal(mail.attachments[0].filename,'generated.txt');
assert.equal(mail.attachments[0].content.toString(),attachment);
console.log('PASS generated mail/parser compatibility: CommonJS-to-ESM utilities, existing DOM nodes, HTML-only text, links and attachment bytes.');
