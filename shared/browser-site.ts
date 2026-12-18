import { parse as parseSiteHost } from 'tldts';

/** A website's registrable host; a public suffix itself is never a deletion scope. */
export function siteOfHost(host: unknown): string {
  const h = String(host || '').toLowerCase().replace(/\.$/, '');
  if (!h) return '';
  let hostname;
  try {
    const url = new URL(`http://${h}/`);
    if (url.username || url.password || url.port || url.pathname !== '/' || url.search || url.hash) return '';
    hostname = url.hostname.toLowerCase().replace(/\.$/, '');
  } catch { return ''; }
  const parsed = parseSiteHost(hostname, { allowPrivateDomains: true, extractHostname: false, validateHostname: true });
  if (!parsed.hostname) return '';
  if (parsed.isIp) return hostname;
  if ((parsed.isIcann || parsed.isPrivate) && parsed.publicSuffix === parsed.hostname) return '';
  return parsed.domain || parsed.hostname;
}

/** Ports identify an origin, not a registrable host. */
export function siteOfAddress(address:string):string {
  try {
    const url=new URL(address);
    return /^https?:$/.test(url.protocol)?siteOfHost(url.hostname):'';
  } catch {return '';}
}
