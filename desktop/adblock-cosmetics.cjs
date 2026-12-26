'use strict';
// Pure engine calculations shared by desktop browser hosts; no browser or IPC authority.

/**
 * A scriptlet's code for its arguments, as the page's own world should run it. The engine's own (`filter.getScript`) puts the
 * arguments in raw, and the code decodes them with decodeURIComponent: an argument with a % in it (a pattern, a percentage)
 * made the whole scriptlet fail with "URI malformed". Here each is encoded, so it comes out as written. And the code is a
 * block of its own: scriptlets bring the helpers they need as declarations (some are classes, such as the one that reads JSON
 * paths), which a second scriptlet in the same page would declare again, a SyntaxError that stopped it; in a block each has
 * its own (`var`s and functions still reach the page's world, so the scriptlets keep sharing `scriptletGlobals`).
 */
function scriptOf(e, filter) {
  const parsed = filter.parseScript();
  if (!parsed) return undefined;
  let code = e.resources.getScriptlet(parsed.name);
  if (code === undefined) return undefined;
  parsed.args.forEach((arg, i) => {
    code = code.replace(`{{${i + 1}}}`, () => encodeURIComponent(arg));
  });
  return `{${code}\n}`;
}

/**
 * What the engine says for a frame (the engine's own `getCosmeticsFilters`, but with the scriptlets made by `scriptOf`):
 * { active, scripts, styles, extended }.
 */
function cosmeticsFor(e, p) {
  if (e.config.loadCosmeticFilters === false) return { active: false, scripts: [], styles: '', extended: [] };
  const { matches, allowGenericHides } = e.matchCosmeticFilters({ ...p, getExtendedRules: true });
  const filters = [];
  const scripts = [];
  const seen = new Set();
  for (const { filter, exception } of matches) {
    if (!filter || exception !== undefined) continue;
    // Ancestor matching can return the same rule more than once.
    const id = filter.getId();
    if (seen.has(id)) continue;
    seen.add(id);
    if (filter.isScriptInject()) {
      const code = scriptOf(e, filter);
      if (code) scripts.push(code);
    } else filters.push(filter);
  }
  const { extended, styles } = e.injectCosmeticFilters(filters, { url: p.url, injectScriptlets: false, injectExtended: true, allowGenericHides, getBaseRules: p.getBaseRules });
  return { active: true, scripts, styles, extended };
}

module.exports = {scriptOf, cosmeticsFor};
