// Trusted module code for the opaque-origin frame. The file arrives separately as a Blob.
export const modelRuntime = String.raw`
async function openAsset(blob, report) {
  const bytes = await blob.arrayBuffer();
  const view = new DataView(bytes);
  const isBinary = bytes.byteLength >= 4 && view.getUint32(0, true) === 0x46546c67;
  let jsonBytes = bytes;
  if (isBinary) {
    if (bytes.byteLength < 20 || view.getUint32(4, true) !== 2 || view.getUint32(8, true) !== bytes.byteLength)
      throw new Error('Invalid GLB 2 header.');
    for (let offset = 12; offset < bytes.byteLength;) {
      if (offset + 8 > bytes.byteLength) throw new Error('Incomplete GLB chunk.');
      const length = view.getUint32(offset, true);
      const isJson = view.getUint32(offset + 4, true) === 0x4e4f534a;
      if (isJson !== (offset === 12) || length % 4 || offset + 8 + length > bytes.byteLength)
        throw new Error('Invalid GLB chunk.');
      if (isJson) jsonBytes = new Uint8Array(bytes, offset + 8, length);
      offset += length + 8;
    }
  }
  const doc = JSON.parse(new TextDecoder().decode(jsonBytes));
  if (doc?.asset?.version !== '2.0') throw new Error('Choose a glTF 2.0 or GLB 2 model.');
  for (const item of [...(doc.buffers || []), ...(doc.images || [])]) {
    if (item.uri !== undefined && (typeof item.uri !== 'string' || !/^data:/i.test(item.uri)))
      throw new Error('This model references another file. Export a GLB or embed its buffers and images to preview it.');
  }

  let T, GLTFLoader, OrbitControls;
  try {
    [T, { GLTFLoader }, { OrbitControls }] = await Promise.all([
      import('three'), import('three/addons/loaders/GLTFLoader.js'), import('three/addons/controls/OrbitControls.js')
    ]);
  } catch {
    throw new Error('Could not load the 3D viewer. Check the connection to the Three.js CDN.');
  }
  const manager = new T.LoadingManager();
  manager.setURLModifier(url => {
    // The loader makes blob URLs for embedded bufferViews. File-supplied blob URLs were rejected above.
    if (/^(data|blob):/i.test(url)) return url;
    throw new Error('Only embedded model resources can be previewed.');
  });
  const gltf = await new GLTFLoader(manager).parseAsync(isBinary ? bytes : doc, '');
  const root = gltf.scene || gltf.scenes[0];
  if (!root) throw new Error('The model has no scene.');
  const box = new T.Box3().setFromObject(root);
  const size = box.getSize(new T.Vector3()).toArray();
  const bounds = box.getBoundingSphere(new T.Sphere());
  if (!Number.isFinite(bounds.radius) || bounds.radius <= 0) throw new Error('The scene has no visible geometry.');

  const renderer = new T.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  document.body.append(renderer.domElement);
  const scene = new T.Scene();
  // Normalize outside the animated hierarchy so clips can still address the original node transforms.
  const pivot = new T.Group();
  pivot.scale.setScalar(1 / bounds.radius);
  pivot.position.copy(bounds.center).multiplyScalar(-1 / bounds.radius);
  pivot.add(root);
  scene.add(pivot, new T.HemisphereLight(0xffffff, 0x78859b, 2));
  const light = new T.DirectionalLight(0xffffff, 2.5);
  light.position.set(4, 6, 3);
  scene.add(light);
  const camera = new T.PerspectiveCamera(40, 1, 0.01, 120);
  const orbit = new OrbitControls(camera, renderer.domElement);
  orbit.minDistance = 0.12;
  orbit.maxDistance = 50;
  const mixer = new T.AnimationMixer(root);
  const materials = new Set();
  const bones = [];
  let meshes = 0;
  let triangles = 0;
  root.traverse(node => {
    if (node.isBone) bones.push(node.name.slice(0, 120));
    if (!node.isMesh) return;
    meshes++;
    const geometry = node.geometry;
    triangles += Math.floor((geometry.index?.count ?? geometry.attributes.position?.count ?? 0) / 3) * (node.isInstancedMesh ? node.count : 1);
    for (const material of [].concat(node.material)) materials.add(material);
  });

  let clip = -1;
  let lastTime = 0;
  const draw = () => renderer.render(scene, camera);
  function fit() {
    const halfAngle = Math.PI * camera.fov / 360;
    const distance = 1.1 / Math.sin(Math.min(halfAngle, Math.atan(Math.tan(halfAngle) * camera.aspect)));
    orbit.target.set(0, 0, 0);
    camera.position.set(1.2, 0.7, 1.8).setLength(distance);
    orbit.update();
    draw();
  }
  function resize() {
    const width = Math.max(1, innerWidth), height = Math.max(1, innerHeight);
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    draw();
  }
  resize();
  fit();
  addEventListener('resize', resize);
  orbit.addEventListener('change', draw);
  report({ meshes, triangles, size, bones, clips: gltf.animations.map(c => c.name) });
  let reset = 0;
  return options => {
    if (options.clip !== clip) {
      mixer.stopAllAction();
      clip = options.clip;
      const animation = gltf.animations[clip];
      if (animation) {
        mixer.clipAction(animation).play();
        lastTime = performance.now();
        renderer.setAnimationLoop(now => {
          mixer.update(Math.min(0.1, Math.max(0, now - lastTime) / 1000));
          lastTime = now;
          draw();
        });
      } else renderer.setAnimationLoop(null);
    }
    for (const material of materials) {
      if ('wireframe' in material) material.wireframe = options.wireframe;
    }
    if (options.reset !== reset) fit();
    reset = options.reset;
    draw();
  };
}
`;
