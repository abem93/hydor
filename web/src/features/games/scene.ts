// A structural preview of the two text formats. Values and resource references stay inert text.
type Property = { key: string; value: string };
export type SceneComponent = { type: string; properties: Property[] };
export type SceneNode = SceneComponent & { id: string; name: string; depth: number; components: SceneComponent[] };
export type ScenePreview = { nodes: SceneNode[] } | { error: 'Binary file' | 'File is too large to preview' | 'Preview unavailable' };
export type SceneFile = { content?: string | null; size?: number; binary?: boolean; tooLarge?: boolean };

const maxSize = 2 * 1024 * 1024;
const maxLines = 50_000;
const maxNodes = 1000;
const maxSections = 6000;
const maxProperties = 48;
const maxComponents = 128;
function tooLarge(): never {
  throw new RangeError();
}
function invalid(): never {
  throw new SyntaxError();
}
const clip = (s: string) => (s.length > 280 ? s.slice(0, 279) + '…' : s);

function property(target: SceneComponent, key: string, value: string) {
  if (target.properties.length >= maxProperties) tooLarge();
  target.properties.push({ key: clip(key), value: clip(value) });
}

function node(id: string, name: string, type: string): SceneNode {
  return { id, name: clip(name), type: clip(type), depth: 0, properties: [], components: [] };
}

// Preserve sibling order, including when components precede their owners. Walk iteratively
// so even broken parent links, cycles and very deep trees have bounded traversal.
function hierarchy(nodes: SceneNode[], parents: Map<string, string>, ranks = new Map<string, number>()): SceneNode[] {
  const ids = new Set(nodes.map((n) => n.id));
  const children = new Map<string, SceneNode[]>();
  for (const n of nodes) {
    const parent = parents.get(n.id);
    const key = parent && ids.has(parent) ? parent : '';
    if (!children.has(key)) children.set(key, []);
    children.get(key)!.push(n);
  }
  for (const group of children.values()) {
    group.sort((a, b) => (ranks.get(a.id) ?? Infinity) - (ranks.get(b.id) ?? Infinity));
  }
  const ordered: SceneNode[] = [];
  const seen = new Set<string>();
  function visit(start: SceneNode) {
    const stack = [{ n: start, depth: 0 }];
    while (stack.length) {
      const { n, depth } = stack.pop()!;
      if (seen.has(n.id)) continue;
      seen.add(n.id);
      n.depth = depth;
      ordered.push(n);
      const next = children.get(n.id) ?? [];
      for (let i = next.length - 1; i >= 0; i--) stack.push({ n: next[i], depth: depth + 1 });
    }
  }
  for (const root of children.get('') ?? []) visit(root);
  for (const n of nodes) if (!seen.has(n.id)) visit(n);
  return ordered;
}

function unquote(value: string) {
  if (value.startsWith('"') && value.endsWith('"')) {
    try {
      return String(JSON.parse(value));
    } catch {
      return value.slice(1, -1);
    }
  }
  if (value.startsWith("'") && value.endsWith("'")) return value.slice(1, -1).replace(/''/g, "'");
  return value;
}

// Tokenize header fields without interpreting Godot expressions or splitting quoted names.
function headerFields(source: string) {
  const fields = new Map<string, string>();
  const tokens = /\s+([\w/]+)=("(?:\\.|[^"\\])*"|\w+\([^)]*\)|\[(?:"(?:\\.|[^"\\])*"|[^"\]])*\]|[^\s\]]+)/gy;
  let match;
  while ((match = tokens.exec(source))) fields.set(match[1], unquote(match[2]));
  return fields;
}

const godotProperty =
  /^(?:position|rotation(?:_degrees)?|quaternion|scale|transform|size|offset(?:_[a-z]+)?|anchor_[a-z]+|visible|script|material(?:_override|_overlay)?|surface_material_override\/\d+|mesh|texture|shape|animation|light_color|light_energy|collision_layer|collision_mask|text)$/;

function godot(lines: string[]) {
  const nodes: SceneNode[] = [];
  const parents = new Map<string, string>();
  const resources = new Map<string, string>();
  let current: SceneNode | undefined;
  let isScene = false;
  let sections = 0;
  for (const raw of lines) {
    const line = raw.trim();
    if (!line || line.startsWith(';') || line.startsWith('#')) continue;
    if (line.startsWith('[')) {
      current = undefined;
      if (++sections > maxSections || line.length > 16_384) tooLarge();
      const header = /^\[(\w+)([\s\S]*)\]$/.exec(line);
      if (!header) invalid();
      const [, kind, rest] = header;
      if (!isScene && kind !== 'gd_scene') invalid();
      isScene = true;
      if (kind !== 'node' && kind !== 'ext_resource' && kind !== 'sub_resource') continue;
      const fields = headerFields(rest);
      const type = fields.get('type');
      if (kind !== 'node') {
        const id = fields.get('id');
        const label = fields.get('path') || type;
        if (id && label) resources.set((kind === 'ext_resource' ? 'ExtResource' : 'SubResource') + '/' + id, clip(label));
        continue;
      }
      if (nodes.length >= maxNodes) tooLarge();
      const name = fields.get('name');
      if (!name) invalid();
      const parent = fields.get('parent');
      const id = parent === undefined ? '.' : parent === '.' ? name : parent + '/' + name;
      current = node(id, name, type || (fields.has('instance') ? 'PackedScene' : 'Node'));
      nodes.push(current);
      if (parent) parents.set(id, parent);
      for (const key of ['instance', 'groups']) if (fields.has(key)) property(current, key, fields.get(key)!);
    } else if (current) {
      const eq = line.indexOf('=');
      if (eq < 1 || eq > 100) continue;
      const key = line.slice(0, eq).trim();
      if (godotProperty.test(key)) property(current, key, line.slice(eq + 1).trim());
    } else if (!isScene) invalid();
  }
  if (!nodes.length || new Set(nodes.map((n) => n.id)).size !== nodes.length) invalid();
  for (const n of nodes) {
    for (const p of n.properties) {
      const ref = /^(ExtResource|SubResource)\(\s*("[^"]+"|\d+)\s*\)$/.exec(p.value);
      const resolved = ref && resources.get(ref[1] + '/' + unquote(ref[2]));
      if (resolved) p.value = clip(resolved + ' · ' + p.value);
    }
  }
  return hierarchy(nodes, parents);
}

type UnityDocument = SceneComponent & {
  id: string;
  name?: string;
  owner?: string;
  father?: string;
  prefab?: string;
  rootOrder?: number;
  components: string[];
  children: string[];
};
const unityProperty =
  /^(?:m_(?:IsActive|Layer|TagString|Enabled|LocalPosition|LocalRotation|LocalScale|LocalEulerAnglesHint|AnchorMin|AnchorMax|AnchoredPosition|SizeDelta|Pivot|Script|Materials|Material|Mesh|Sprite|Color|SourcePrefab|CorrespondingSourceObject)|field of view|orthographic size)$/;
const fileID = (value: string) => /\bfileID:\s*(-?\d+)\b/.exec(value)?.[1];
const transform = (d: UnityDocument) => d.type === 'Transform' || d.type === 'RectTransform';

function unity(lines: string[]) {
  const documents = new Map<string, UnityDocument>();
  let doc: UnityDocument | undefined;
  let list = '';
  for (const line of lines) {
    if (line.startsWith('---')) {
      const header = /^--- !u!\d+ &(-?\d+)(?: stripped)?\s*$/.exec(line);
      if (!header || documents.has(header[1])) invalid();
      if (documents.size >= maxSections) tooLarge();
      doc = { id: header[1], type: '', properties: [], components: [], children: [] };
      documents.set(doc.id, doc);
      list = '';
      continue;
    }
    if (!doc) {
      if (line.trim() && !line.startsWith('%') && !line.startsWith('#')) invalid();
      continue;
    }
    if (!doc.type) {
      const type = /^(\w+):\s*$/.exec(line);
      if (!type) invalid();
      doc.type = type[1];
      continue;
    }
    const item = /^  - (.*)/.exec(line);
    if (item) {
      const id = fileID(item[1]);
      if (list === 'm_Materials') property(doc, list, item[1]);
      if (id && list === 'm_Component') {
        if (doc.components.length >= maxComponents) tooLarge();
        doc.components.push(id);
      }
      if (id && (list === 'm_Children' || list === 'm_Roots')) {
        if (doc.children.length >= maxNodes) tooLarge();
        doc.children.push(id);
      }
      continue;
    }
    if (doc.type === 'PrefabInstance' && line.startsWith('    m_TransformParent:')) doc.father = fileID(line);
    if (!line.startsWith('  ') || line[2] === ' ') continue;
    const colon = line.indexOf(':', 2);
    if (colon < 3 || colon > 66) continue;
    const key = line.slice(2, colon);
    const value = line.slice(colon + 1).trim();
    list = value ? '' : key;
    if (key === 'm_Name') doc.name = unquote(value);
    else if (key === 'm_GameObject') doc.owner = fileID(value);
    else if (key === 'm_Father') doc.father = fileID(value);
    else if (key === 'm_PrefabInstance') doc.prefab = fileID(value);
    else if (key === 'm_RootOrder' && /^\d+$/.test(value)) doc.rootOrder = Number(value);
    else if (unityProperty.test(key) && value) property(doc, key, value);
  }

  const objects = new Map<string, SceneNode>();
  const owners = new Map<string, string>();
  for (const d of documents.values()) {
    if (d.type !== 'GameObject' && d.type !== 'PrefabInstance') continue;
    if (d.type === 'GameObject' && !d.name && d.prefab && documents.has(d.prefab)) continue; // Stripped object represented by its instance.
    if (objects.size >= maxNodes) tooLarge();
    const n = node(d.id, d.name || d.type + ' #' + d.id, d.type);
    n.properties = d.properties;
    objects.set(d.id, n);
    for (const component of d.components) owners.set(component, d.id);
  }
  function owner(d: UnityDocument) {
    const id = d.owner || owners.get(d.id);
    if (id && objects.has(id)) return id;
    return d.prefab || (id && documents.get(id)?.prefab);
  }
  function ownerOfTransform(id?: string) {
    const d = id && documents.get(id);
    return d && transform(d) ? owner(d) : undefined;
  }
  const parents = new Map<string, string>();
  const ranks = new Map<string, number>();
  let hasSceneRoots = false;
  for (const d of documents.values()) {
    if (d.type === 'SceneRoots' || transform(d)) {
      for (const [index, child] of d.children.entries()) {
        const childOwner = ownerOfTransform(child);
        if (childOwner) ranks.set(childOwner, index);
      }
      if (d.type === 'SceneRoots') hasSceneRoots = true;
    }
    const ownerID = owner(d);
    const n = objects.get(ownerID ?? '');
    if (transform(d) || d.type === 'PrefabInstance') {
      const id = d.type === 'PrefabInstance' ? d.id : ownerID;
      const parent = ownerOfTransform(d.father);
      if (parent && id) parents.set(id, parent);
      if (id && d.rootOrder !== undefined && !ranks.has(id)) ranks.set(id, d.rootOrder);
    }
    if (n && d.type !== 'GameObject' && d.type !== 'PrefabInstance') {
      if (n.components.length >= maxComponents) tooLarge();
      n.components.push(d);
    }
  }
  if (!objects.size && !hasSceneRoots) invalid();
  // Unity serializes component order in each GameObject, independently of document order.
  for (const n of objects.values()) {
    const order = new Map(documents.get(n.id)!.components.map((id, index) => [id, index]));
    const components = n.components as UnityDocument[];
    components.sort((a, b) => (order.get(a.id) ?? Infinity) - (order.get(b.id) ?? Infinity));
    n.components = components.map(({ type, properties }) => ({ type, properties }));
  }
  return hierarchy([...objects.values()], parents, ranks);
}

export function inspectScene(path: string, file: SceneFile | null): ScenePreview {
  if (file?.tooLarge || (file?.size ?? 0) > maxSize) return { error: 'File is too large to preview' };
  if (file?.binary) return { error: 'Binary file' };
  if (typeof file?.content !== 'string') return { error: 'Preview unavailable' };
  const text = file.content;
  if (text.length > maxSize) return { error: 'File is too large to preview' };
  if (!text.trim()) return { error: 'Preview unavailable' };
  if (/[\x00-\x08\x0b\x0c\x0e-\x1f]/.test(text)) return { error: 'Binary file' };
  try {
    const lines = text.replace(/^\uFEFF/, '').split(/\r?\n/, maxLines + 1);
    if (lines.length > maxLines) tooLarge();
    if (/\.tscn$/i.test(path)) return { nodes: godot(lines) };
    if (/\.(?:unity|prefab)$/i.test(path)) return { nodes: unity(lines) };
  } catch (e) {
    if (e instanceof RangeError) return { error: 'File is too large to preview' };
  }
  return { error: 'Preview unavailable' };
}
