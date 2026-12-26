/** The blocker keeps hostname allowances; display addresses and credential origins retain their ports. */
export function adblockSiteOf(address: string): string {
  try {
    const url = new URL(address);
    return /^https?:$/.test(url.protocol) ? url.hostname.toLowerCase().replace(/^www\./, '').replace(/\.$/, '') : '';
  } catch {return '';}
}
