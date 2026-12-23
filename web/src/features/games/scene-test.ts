import assert from 'node:assert/strict';
import { test } from 'node:test';
import { inspectScene } from './scene.ts';

function nodes(path: string, content: string) {
  const preview = inspectScene(path, { content });
  assert.ok('nodes' in preview, JSON.stringify(preview));
  return preview.nodes;
}

test('Godot hierarchy, local transforms, script and material references', () => {
  const scene = nodes(
    'world.TSCN',
    `\uFEFF[gd_scene load_steps=3 format=3]
[ext_resource type="Script" path="res://actors/player brain.gd" id="1_brain"]
[sub_resource type="StandardMaterial3D" id="Material_a"]
[node name="Root" type="Node3D"]
[node name="Left" type="Node3D" parent="."]
transform = Transform3D(1, 0, 0, 0, 1, 0, 0, 0, 1, 4, 8, 12)
[node name="Right" type="Node3D" parent="."]
[node name="Player" type="MeshInstance3D" parent="Left" groups=["main", "level one"]]
script = ExtResource("1_brain")
material_override = SubResource("Material_a")
[connection signal="ready" from="." to="." method="run"]
`.replaceAll('\n', '\r\n'),
  );
  assert.deepEqual(
    scene.map((n) => [n.name, n.depth]),
    [
      ['Root', 0],
      ['Left', 1],
      ['Player', 2],
      ['Right', 1],
    ],
  );
  assert.match(scene[1].properties[0].value, /^Transform3D/);
  assert.equal(scene[2].type, 'MeshInstance3D');
  assert.deepEqual(
    scene[2].properties.map((p) => p.value),
    ['["main", "level one"]', 'res://actors/player brain.gd · ExtResource("1_brain")', 'StandardMaterial3D · SubResource("Material_a")'],
  );
});

test('Godot 3 numeric resource IDs, instance nodes and literal user names', () => {
  const [root] = nodes(
    'item.tscn',
    `[gd_scene load_steps=2 format=2]
[ext_resource path="res://item.tscn" type="PackedScene" id=1]
[node name="<Example>" instance=ExtResource( 1 )]
position = Vector2( 2, 3 )
`,
  );
  assert.equal(root.type, 'PackedScene');
  assert.equal(root.name, '<Example>');
  assert.equal(root.properties[0].value, 'res://item.tscn · ExtResource( 1 )');
});

const unity = `%YAML 1.1
%TAG !u! tag:unity3d.com,2011:
--- !u!1 &9007199254740992
GameObject:
  m_Name: 'Left'
  m_Component:
  - component: {fileID: 42}
--- !u!1 &9007199254740993
GameObject:
  m_Name: Right
  m_Component:
  - component: {fileID: 43}
--- !u!1 &10
GameObject:
  m_Name: "Root"
  m_TagString: Player
  m_Component:
  - component: {fileID: 40}
  - component: {fileID: 99}
  - component: {fileID: 33}
--- !u!23 &33
MeshRenderer:
  m_GameObject: {fileID: 10}
  m_Materials:
  - {fileID: 2100000, guid: 01234, type: 2}
--- !u!114 &99
MonoBehaviour:
  m_GameObject: {fileID: 10}
  m_Enabled: 1
  m_Script: {fileID: 11500000, guid: abcde, type: 3}
--- !u!4 &40
Transform:
  m_GameObject: {fileID: 10}
  m_Father: {fileID: 0}
  m_Children:
  - {fileID: 43}
  - {fileID: 42}
  m_LocalPosition: {x: 1, y: 2, z: 3}
--- !u!4 &42
Transform:
  m_Father: {fileID: 40}
--- !u!224 &43
RectTransform:
  m_GameObject: {fileID: 9007199254740993}
  m_Father: {fileID: 40}
  m_AnchoredPosition: {x: 10, y: 20}`;

for (const ext of ['unity', 'prefab']) {
  test('Unity .' + ext + ' joins 64-bit IDs and preserves hierarchy and component order', () => {
    const scene = nodes('scene.' + ext, unity);
    assert.deepEqual(
      scene.map((n) => [n.name, n.depth]),
      [
        ['Root', 0],
        ['Right', 1],
        ['Left', 1],
      ],
    );
    const [root, right] = scene;
    assert.deepEqual(
      root.components.map((c) => c.type),
      ['Transform', 'MonoBehaviour', 'MeshRenderer'],
    );
    assert.deepEqual(root.properties, [{ key: 'm_TagString', value: 'Player' }]);
    assert.deepEqual(root.components[0].properties, [{ key: 'm_LocalPosition', value: '{x: 1, y: 2, z: 3}' }]);
    assert.match(root.components[1].properties[1].value, /guid: abcde/);
    assert.match(root.components[2].properties[0].value, /guid: 01234/);
    assert.equal(right.components[0].properties[0].key, 'm_AnchoredPosition');
  });
}

test('Unity prefab instances keep source references and stripped transform parent links', () => {
  const scene = nodes(
    'variant.prefab',
    unity +
      `
--- !u!1001 &555
PrefabInstance:
  m_Modification:
    m_TransformParent: {fileID: 40}
  m_SourcePrefab: {fileID: 100100000, guid: 123abc, type: 3}
--- !u!4 &556 stripped
Transform:
  m_PrefabInstance: {fileID: 555}
--- !u!1 &557
GameObject:
  m_Name: Nested
--- !u!4 &558
Transform:
  m_GameObject: {fileID: 557}
  m_Father: {fileID: 556}
`,
  );
  const instance = scene.find((n) => n.id === '555')!;
  assert.equal(instance.depth, 1);
  assert.match(instance.properties[0].value, /guid: 123abc/);
  assert.equal(scene.find((n) => n.name === 'Nested')!.depth, 2);
});

test('missing parents and cyclic Unity links remain traversable', () => {
  const scene = nodes(
    'cycle.unity',
    unity
      .replace('m_Father: {fileID: 0}', 'm_Father: {fileID: 42}')
      .replace('  m_AnchoredPosition', '  m_Father: {fileID: 123456}\n  m_AnchoredPosition'),
  );
  assert.equal(scene.length, 3);
  assert.equal(new Set(scene.map((n) => n.id)).size, 3);
  assert.deepEqual(nodes('empty.unity', '--- !u!1660057539 &1\nSceneRoots:\n  m_Roots: []'), []);
});

test('rejects missing, binary, unsupported and unrecognizable content', () => {
  for (const file of [null, {}, { content: null }, { content: ' \n ' }, { content: '# no scene' }]) {
    assert.deepEqual(inspectScene('world.tscn', file), { error: 'Preview unavailable' });
  }
  assert.deepEqual(inspectScene('world.prefab', { binary: true, content: null }), { error: 'Binary file' });
  assert.deepEqual(inspectScene('world.unity', { content: unity + '\u0000' }), { error: 'Binary file' });
  assert.deepEqual(inspectScene('world.unity', { content: '--- invalid' }), { error: 'Preview unavailable' });
  assert.deepEqual(inspectScene('world.txt', { content: unity }), { error: 'Preview unavailable' });
  assert.deepEqual(inspectScene('world.tscn', { content: '[gd_scene format=3]\n[node type="Node"]' }), { error: 'Preview unavailable' });
});

test('limits file size, line count, rendered nodes, components and values', () => {
  const large = { error: 'File is too large to preview' };
  assert.deepEqual(inspectScene('size.prefab', { content: null, tooLarge: true }), large);
  assert.deepEqual(inspectScene('size.prefab', { content: 'x'.repeat(2 * 1024 * 1024 + 1) }), large);
  assert.deepEqual(inspectScene('lines.unity', { content: unity + '\n'.repeat(50_000) }), large);
  const siblings = Array.from({ length: 1001 }, (_, i) => '[node name="Object' + i + '" parent="."]');
  const content = '[gd_scene format=3]\n[node name="Root" type="Node"]\n' + siblings.join('\n');
  assert.deepEqual(inspectScene('wide.tscn', { content }), large);
  const components = Array.from({ length: 129 }, (_, i) => '  - component: {fileID: ' + (i + 2) + '}');
  assert.deepEqual(inspectScene('many.prefab', { content: '--- !u!1 &1\nGameObject:\n  m_Component:\n' + components.join('\n') }), large);
  const [leaf] = nodes('long.tscn', '[gd_scene format=3]\n[node name="Label" type="Label"]\ntext = ' + 'x'.repeat(300));
  assert.equal(leaf.properties[0].value.length, 280);
});
