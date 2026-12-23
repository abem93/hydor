// The editor sends GLSL as data. Only the WebGL compiler receives its contents.
export const shaderRuntime = String.raw`
async function openAsset(blob, report) {
  const source = (await blob.text()).replace(/^\uFEFF/, '');
  const modern = /^\s*#version\s+300\s+es\b/m.test(source);
  const canvas = document.createElement('canvas');
  const gl = canvas.getContext(modern ? 'webgl2' : 'webgl', { alpha: false, antialias: false });
  if (!gl) throw new Error('WebGL is unavailable in this browser.');
  document.body.append(canvas);
  function compile(type, code) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, code);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(shader) || 'Shader compilation failed.');
    return shader;
  }
  // Keep #version and extension directives before declarations. Remove comments only for signature detection.
  const bare = source.replace(/\/\*[\s\S]*?\*\/|\/\/[^\n]*/g, '');
  const toy = /\bvoid\s+mainImage\s*\(/.test(bare) && !/\bvoid\s+main\s*\(/.test(bare);
  const vertex = (modern ? '#version 300 es\nin' : 'attribute') + ' vec2 aPosition;\n' +
    (modern ? 'out' : 'varying') + ' vec2 vUv;\nvoid main(){vUv = aPosition * .5 + .5; gl_Position = vec4(aPosition,0.,1.);}';
  const header = /^(?:(?:\s+|\/\/[^\n]*(?:\n|$)|\/\*[\s\S]*?\*\/)|#\s*(?:version|extension)[^\n]*(?:\n|$))*/.exec(source)[0];
  let declarations = '#ifdef GL_FRAGMENT_PRECISION_HIGH\nprecision highp float;\n#else\nprecision mediump float;\n#endif\n';
  if (toy) {
    for (const [type, name] of [['vec3','iResolution'], ['float','iTime'], ['vec4','iMouse'], ['int','iFrame']]) {
      if (!new RegExp('\\buniform\\s+(?:(?:highp|mediump|lowp)\\s+)?' + type + '\\s+' + name + '\\b').test(bare))
        declarations += 'uniform ' + type + ' ' + name + ';\n';
    }
    if (modern) declarations += 'out vec4 hydorColor;\n';
  }
  const footer = toy ? '\nvoid main(){mainImage(' + (modern ? 'hydorColor' : 'gl_FragColor') + ', gl_FragCoord.xy);}' : '';
  const program = gl.createProgram();
  gl.attachShader(program, compile(gl.VERTEX_SHADER, vertex));
  gl.attachShader(program, compile(gl.FRAGMENT_SHADER, header + '\n' + declarations + '#line ' + header.split('\n').length + '\n' + source.slice(header.length) + footer));
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(program) || 'Shader link failed.');
  gl.useProgram(program);
  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1,3,-1,-1,3]), gl.STATIC_DRAW);
  const position = gl.getAttribLocation(program, 'aPosition');
  gl.enableVertexAttribArray(position);
  gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);

  let elapsed = 0, last = 0, frames = 0, raf = 0;
  let options = { playing: true, speed: 1, reset: 0 };
  const pointer = [0,0,0,0];
  const uniforms = Array.from({ length: gl.getProgramParameter(program, gl.ACTIVE_UNIFORMS) }, (_, i) => {
    const { name, type } = gl.getActiveUniform(program, i);
    return { name, type, loc: gl.getUniformLocation(program, name) };
  });
  function draw(now) {
    raf = 0;
    if (options.playing && last) elapsed += Math.min(0.1, (now - last) / 1000) * options.speed;
    last = now;
    const width = canvas.width, height = canvas.height;
    for (const {name, type, loc} of uniforms) {
      if (['u_time','uTime','time','iTime'].includes(name) && type === gl.FLOAT) gl.uniform1f(loc, elapsed);
      if (name === 'iFrame' && type === gl.INT) gl.uniform1i(loc, frames);
      if (['u_resolution','uResolution','resolution','iResolution'].includes(name)) {
        if (type === gl.FLOAT_VEC3) gl.uniform3f(loc, width, height, 1);
        if (type === gl.FLOAT_VEC2) gl.uniform2f(loc, width, height);
      }
      if (['u_mouse','uMouse','mouse','iMouse'].includes(name)) {
        if (type === gl.FLOAT_VEC4) gl.uniform4fv(loc, pointer);
        if (type === gl.FLOAT_VEC2) gl.uniform2f(loc, pointer[0], pointer[1]);
      }
    }
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    if (options.playing) { frames++; raf = requestAnimationFrame(draw); }
  }
  const invalidate = () => { if (!raf) raf = requestAnimationFrame(draw); };
  function resize() {
    const scale = Math.min(devicePixelRatio, 2);
    canvas.width = Math.max(1, Math.round(innerWidth * scale));
    canvas.height = Math.max(1, Math.round(innerHeight * scale));
    gl.viewport(0,0,canvas.width,canvas.height);
    invalidate();
  }
  function mouse(e) {
    pointer[0] = e.clientX * canvas.width / innerWidth;
    pointer[1] = (innerHeight - e.clientY) * canvas.height / innerHeight;
    if (e.type === 'pointerdown') {
      canvas.setPointerCapture(e.pointerId);
      pointer[2] = pointer[0]; pointer[3] = pointer[1];
    } else if (e.type === 'pointerup' || e.type === 'pointercancel') {
      pointer[2] = -Math.abs(pointer[2]); pointer[3] = -Math.abs(pointer[3]);
    }
    invalidate();
  }
  for (const type of ['pointermove','pointerdown','pointerup','pointercancel']) canvas.addEventListener(type, mouse);
  addEventListener('resize', resize);
  resize();
  report({});
  return next => {
    if (options.reset !== next.reset) { elapsed = 0; frames = 0; }
    options = next;
    last = 0;
    invalidate();
  };
}
`;
