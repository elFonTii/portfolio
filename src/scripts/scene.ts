// A small WebGL2 renderer for one job: 4,600 spring-driven blocks, one
// shadow-casting light and a sky that follows the hour of the chapter.
import { palette } from '../palettes';
import { N, coverageColors, layouts, linear, type Layout } from './layouts';

type V3 = [number, number, number];

interface Chapter {
  yaw: number; pitch: number; dist: number; lookY: number;
  sky: V3; horizon: V3; glow: V3;
  sun: V3; sunColor: V3; ambient: V3; shade: V3; lamp: number;
}

/** How far below centre each chapter sits on tall screens, under its text. */
const LOW = [-0.56, -0.38, -0.46, -0.3, -0.56];

const srgb = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255) as V3;
const scale = (c: V3, k: number) => c.map((v) => v * k) as V3;

const H = palette.hours;
const CHAPTERS: Chapter[] = [
  { yaw: -0.62, pitch: 0.2, dist: 98, lookY: 13.5, // early morning
    sky: srgb(H[0].sky), horizon: srgb(H[0].horizon), glow: srgb(H[0].glow),
    sun: [0.72, 0.62, 0.55], sunColor: scale(linear(H[0].sun), 2.5), ambient: scale(linear(H[0].ambient), 0.85), shade: srgb(H[0].shade), lamp: 0 },
  { yaw: 0.5, pitch: 0.52, dist: 104, lookY: 3, // late morning
    sky: srgb(H[1].sky), horizon: srgb(H[1].horizon), glow: srgb(H[1].glow),
    sun: [0.45, 0.85, 0.4], sunColor: scale(linear(H[1].sun), 2.1), ambient: scale(linear(H[1].ambient), 0.75), shade: srgb(H[1].shade), lamp: 0 },
  { yaw: -0.52, pitch: 0.36, dist: 108, lookY: 10.5, // golden hour
    sky: srgb(H[2].sky), horizon: srgb(H[2].horizon), glow: srgb(H[2].glow),
    sun: [-0.8, 0.52, 0.5], sunColor: scale(linear(H[2].sun), 2.4), ambient: scale(linear(H[2].ambient), 0.6), shade: srgb(H[2].shade), lamp: 0 },
  { yaw: 0.42, pitch: 0.4, dist: 96, lookY: 2, // night
    sky: srgb(H[3].sky), horizon: srgb(H[3].horizon), glow: srgb(H[3].glow),
    sun: [-0.55, 0.6, -0.5], sunColor: scale(linear(H[3].sun), 1.15), ambient: scale(linear(H[3].ambient), 0.38), shade: srgb(H[3].shade), lamp: 1 },
  { yaw: 0, pitch: 0.05, dist: 128, lookY: 21, // sunrise again
    sky: srgb(H[4].sky), horizon: srgb(H[4].horizon), glow: srgb(H[4].glow),
    sun: [0.35, 0.6, 0.75], sunColor: scale(linear(H[4].sun), 2.0), ambient: scale(linear(H[4].ambient), 0.95), shade: srgb(H[4].shade), lamp: 0 },
];

const BLOCK_VS = `#version 300 es
precision highp float;
layout(location=0) in vec3 aPos; layout(location=1) in vec3 aNor;
layout(location=2) in vec4 iPos; layout(location=3) in vec4 iRot; layout(location=4) in vec3 iCol;
uniform mat4 uView, uLight; uniform vec2 uShift;
out vec3 vNor, vCol, vWorld; out vec4 vShadow;
vec3 turn(vec4 q, vec3 v){ return v + 2.0*cross(q.xyz, cross(q.xyz, v) + q.w*v); }
void main(){
  vec3 w = turn(iRot, aPos)*iPos.w + iPos.xyz;
  vNor = turn(iRot, aNor); vCol = iCol; vWorld = w;
  vShadow = uLight*vec4(w + vNor*.12, 1.);
  gl_Position = uView*vec4(w,1.); gl_Position.xy += uShift*gl_Position.w;
}`;
const DEPTH_VS = `#version 300 es
precision highp float;
layout(location=0) in vec3 aPos; layout(location=2) in vec4 iPos; layout(location=3) in vec4 iRot;
uniform mat4 uLight;
vec3 turn(vec4 q, vec3 v){ return v + 2.0*cross(q.xyz, cross(q.xyz, v) + q.w*v); }
void main(){ gl_Position = uLight*vec4(turn(iRot,aPos)*iPos.w + iPos.xyz, 1.); }`;
const DEPTH_FS = `#version 300 es
precision mediump float; void main(){}`;
const SHADOW = `
uniform highp sampler2DShadow uShadow; uniform float uTexel;
float lit(vec4 s, float bias){
  vec3 p = s.xyz/s.w*.5+.5;
  if(p.z>1.||any(lessThan(p.xy,vec2(0)))||any(greaterThan(p.xy,vec2(1)))) return 1.;
  float a=0.;
  for(int x=-1;x<=1;x++)for(int y=-1;y<=1;y++) a+=texture(uShadow, vec3(p.xy+vec2(x,y)*uTexel*1.3, p.z-bias));
  return a/9.;
}`;
const BLOCK_FS = `#version 300 es
precision highp float;
in vec3 vNor, vCol, vWorld; in vec4 vShadow; out vec4 o;
uniform vec3 uSun, uSunColor, uAmbient, uEye, uLamp, uLampColor;
${SHADOW}
void main(){
  vec3 n = normalize(vNor), v = normalize(uEye-vWorld), h = normalize(v+uSun);
  float nl = max(dot(n,uSun),0.), s = nl>0. ? lit(vShadow,.0012) : 0.;
  vec3 c = vCol*(uSunColor*nl*s + uAmbient*(.62+.38*n.y));
  c += uSunColor*s*nl*pow(max(dot(n,h),0.),48.)*.16;
  c += uAmbient*pow(1.-max(dot(n,v),0.),4.)*.22;
  vec3 L = uLamp-vWorld; float d2 = dot(L,L);
  c += vCol*uLampColor*max(dot(n,normalize(L)),0.)*60./(d2+14.);
  float peak = max(c.r,max(c.g,c.b)); c *= 1./(1.+max(peak-.7,0.)*.8);
  o = vec4(pow(c,vec3(1./2.2)),1.);
}`;
const FLOOR_VS = `#version 300 es
precision highp float;
layout(location=0) in vec2 aPos; uniform mat4 uView, uLight; uniform vec2 uShift;
out vec4 vShadow; out vec2 vP;
void main(){ vec4 w=vec4(aPos.x*90.,0.,aPos.y*90.,1.); vP=w.xz; vShadow=uLight*w; gl_Position=uView*w; gl_Position.xy+=uShift*gl_Position.w; }`;
// The floor is only its shadow, multiplied over the sky, so it has no edge.
const FLOOR_FS = `#version 300 es
precision highp float;
in vec4 vShadow; in vec2 vP; out vec4 o; uniform vec3 uShade, uHorizon;
${SHADOW}
void main(){ float s=(1.-lit(vShadow,.002))*smoothstep(62.,20.,length(vP)); o=vec4(mix(vec3(1.),uShade/uHorizon,s),1.); }`;
const SKY_VS = `#version 300 es
layout(location=0) in vec2 aPos; out vec2 vUv; void main(){ vUv=aPos*.5+.5; gl_Position=vec4(aPos,0.,1.); }`;
const SKY_FS = `#version 300 es
precision highp float;
in vec2 vUv; out vec4 o; uniform vec3 uSky, uHorizon, uGlow; uniform float uAspect;
void main(){
  vec3 c = mix(uHorizon, uSky, smoothstep(.3,1.12,vUv.y));
  vec2 d = (vUv-vec2(.72,.4))*vec2(uAspect,1.35);
  c = mix(c, uGlow, .75*exp(-dot(d,d)*4.5));
  float n = fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453);
  o = vec4(c+(n-.5)/255.,1.);
}`;

/** A cube with chamfered edges; corner normals are shared so light rolls over them. */
function blockMesh() {
  const h = 0.5, b = 0.09;
  const verts: number[] = [];
  const at = (s: V3, axis: number) => {
    const c = (s[0] > 0 ? 1 : 0) + (s[1] > 0 ? 2 : 0) + (s[2] > 0 ? 4 : 0);
    return c * 3 + axis;
  };
  for (let c = 0; c < 8; c++)
    for (let a = 0; a < 3; a++) {
      const s = [c & 1 ? 1 : -1, c & 2 ? 1 : -1, c & 4 ? 1 : -1];
      verts.push(...s.map((v, i) => v * (i === a ? h : h - b)), ...s.map((v, i) => (i === a ? v : 0)));
    }
  const idx: number[] = [];
  const P = (i: number) => verts.slice(i * 6, i * 6 + 3);
  const tri = (i: number, j: number, k: number) => {
    const [p, q, r] = [P(i), P(j), P(k)];
    const u = q.map((v, n) => v - p[n]), w = r.map((v, n) => v - p[n]);
    const n = [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]];
    if (n[0] * (p[0] + q[0] + r[0]) + n[1] * (p[1] + q[1] + r[1]) + n[2] * (p[2] + q[2] + r[2]) > 0) idx.push(i, j, k);
    else idx.push(i, k, j);
  };
  const quad = (i: number, j: number, k: number, l: number) => { tri(i, j, k); tri(i, k, l); };
  const S = (a: number, u: number, v: number, sa: number, su: number, sv: number) => {
    const s: V3 = [0, 0, 0]; s[a] = sa; s[u] = su; s[v] = sv; return s;
  };
  for (let a = 0; a < 3; a++) {
    const u = (a + 1) % 3, v = (a + 2) % 3;
    for (const sa of [-1, 1]) {
      quad(at(S(a, u, v, sa, -1, -1), a), at(S(a, u, v, sa, 1, -1), a), at(S(a, u, v, sa, 1, 1), a), at(S(a, u, v, sa, -1, 1), a));
      for (const su of [-1, 1]) {
        const p = S(a, u, v, sa, su, -1), q = S(a, u, v, sa, su, 1);
        quad(at(p, a), at(p, u), at(q, u), at(q, a));
      }
    }
  }
  for (let c = 0; c < 8; c++) tri(c * 3, c * 3 + 1, c * 3 + 2);
  return { verts: new Float32Array(verts), idx: new Uint16Array(idx) };
}

const mul = (a: Float32Array, b: Float32Array) => {
  const o = new Float32Array(16);
  for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) for (let k = 0; k < 4; k++) o[c * 4 + r] += a[k * 4 + r] * b[c * 4 + k];
  return o;
};
const norm = (v: V3): V3 => { const l = Math.hypot(...v); return [v[0] / l, v[1] / l, v[2] / l]; };
const cross = (a: V3, b: V3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const dot = (a: V3, b: V3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
function lookAt(eye: V3, to: V3) {
  const z = norm([eye[0] - to[0], eye[1] - to[1], eye[2] - to[2]]);
  const x = norm(cross([0, 1, 0], z)), y = cross(z, x);
  return { x, y, z, m: new Float32Array([x[0], y[0], z[0], 0, x[1], y[1], z[1], 0, x[2], y[2], z[2], 0, -dot(x, eye), -dot(y, eye), -dot(z, eye), 1]) };
}

const smooth = (t: number) => { t = Math.min(1, Math.max(0, t)); return t * t * (3 - 2 * t); };

export interface Scene {
  /** 0..4: whole numbers are chapters, fractions are the way between them. */
  progress: number;
  /** 0..1, drives the lit part of the towers. */
  coverage: number;
  /** Runs or stops the loop; the page stops it while the canvas is covered. */
  run(on: boolean): void;
  /** Draws one settled frame. */
  still(): void;
  pulse(clientX: number, clientY: number): void;
}

export function createScene(canvas: HTMLCanvasElement, reduced: boolean): Scene | null {
  const gl = canvas.getContext('webgl2', { antialias: true, alpha: false, powerPreference: 'high-performance' });
  if (!gl) return null;

  const program = (vs: string, fs: string) => {
    const p = gl.createProgram()!;
    for (const [type, src] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]] as const) {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, src); gl.compileShader(s); gl.attachShader(p, s);
    }
    gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p) ?? 'link');
    const cache: Record<string, WebGLUniformLocation | null> = {};
    return { p, u: (n: string) => (cache[n] ??= gl.getUniformLocation(p, n)) };
  };
  const block = program(BLOCK_VS, BLOCK_FS), depth = program(DEPTH_VS, DEPTH_FS);
  const floor = program(FLOOR_VS, FLOOR_FS), sky = program(SKY_VS, SKY_FS);

  const buffer = (target: number, data: AllowSharedBufferSource, usage: number = gl.STATIC_DRAW) => {
    const b = gl.createBuffer(); gl.bindBuffer(target, b); gl.bufferData(target, data, usage); return b;
  };
  const mesh = blockMesh();
  const STRIDE = 11;
  const inst = new Float32Array(N * STRIDE);
  const blocksVao = gl.createVertexArray();
  gl.bindVertexArray(blocksVao);
  buffer(gl.ARRAY_BUFFER, mesh.verts);
  gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 24, 0);
  gl.enableVertexAttribArray(1); gl.vertexAttribPointer(1, 3, gl.FLOAT, false, 24, 12);
  buffer(gl.ELEMENT_ARRAY_BUFFER, mesh.idx);
  const instBuf = buffer(gl.ARRAY_BUFFER, inst, gl.DYNAMIC_DRAW);
  [[2, 4, 0], [3, 4, 16], [4, 3, 32]].forEach(([loc, size, off]) => {
    gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, size, gl.FLOAT, false, STRIDE * 4, off); gl.vertexAttribDivisor(loc, 1);
  });
  const quadVao = gl.createVertexArray();
  gl.bindVertexArray(quadVao);
  buffer(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]));
  gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);

  const small = Math.min(innerWidth, innerHeight) < 600;
  const SHADOW_SIZE = small ? 1024 : 2048;
  const shadowTex = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, shadowTex);
  gl.texStorage2D(gl.TEXTURE_2D, 1, gl.DEPTH_COMPONENT24, SHADOW_SIZE, SHADOW_SIZE);
  for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_COMPARE_MODE, gl.COMPARE_REF_TO_TEXTURE], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]])
    gl.texParameteri(gl.TEXTURE_2D, k, v);
  const shadowFbo = gl.createFramebuffer();
  gl.bindFramebuffer(gl.FRAMEBUFFER, shadowFbo);
  gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, shadowTex, 0);
  gl.drawBuffers([gl.NONE]);
  gl.bindFramebuffer(gl.FRAMEBUFFER, null);

  const shapes: Layout[] = layouts.map((make) => make());
  const pos = shapes[0].pos.slice(), vel = new Float32Array(N * 3), ang = shapes[0].ang.slice();
  const axis = new Float32Array(N * 3), seed = new Float32Array(N);
  for (let i = 0; i < N; i++) {
    const r = (k: number) => { const s = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453; return s - Math.floor(s); };
    axis.set(norm([r(1) - 0.5, r(2) - 0.5, r(3) - 0.5 || 0.1]), i * 3);
    seed[i] = r(4);
  }

  let quality = Math.min(devicePixelRatio || 1, small ? 1.5 : 1.75);
  let W = 0, H = 0;
  const resize = () => {
    const w = Math.round(canvas.clientWidth * quality), h = Math.round(canvas.clientHeight * quality);
    if (w !== W || h !== H) { W = canvas.width = w; H = canvas.height = h; }
  };

  // Pointer: a ray through the scene that nudges blocks, and a drag that spins it.
  const pointer = { x: 0, y: 0, on: false, px: 0, py: 0 };
  let spin = 0, spinVel = 0, dragging = false, lastX = 0;
  if (!reduced && matchMedia('(hover: hover)').matches) {
    addEventListener('pointermove', (e) => {
      pointer.x = (e.clientX / innerWidth) * 2 - 1; pointer.y = 1 - (e.clientY / innerHeight) * 2; pointer.on = true;
      if (dragging) { const d = (e.clientX - lastX) * 0.005; spin += d; spinVel = d * 60; lastX = e.clientX; }
    }, { passive: true });
    document.addEventListener('pointerleave', () => (pointer.on = false));
    addEventListener('pointerdown', (e) => {
      if (e.button || (e.target as Element).closest('a,button,input,p,h1,h2,h3,[data-solid]')) return;
      dragging = true; lastX = e.clientX;
    });
    addEventListener('pointerup', () => (dragging = false));
  }

  const cov = coverageColors;
  let time = 0, lastProgress = 0;

  function simulate(dt: number, settle: boolean) {
    const f = Math.min(4, Math.max(0, api.progress));
    const k = Math.min(3, Math.floor(f)), t = f - k;
    const A = shapes[k], B = shapes[k + 1];
    const ray = pointer.on && !settle && !dragging ? rayFrom(pointer.x, pointer.y) : null;
    const drift = settle && reduced ? 0 : 1;
    for (let i = 0; i < N; i++) {
      const j = i * 3;
      // Blocks leave in order, left to right, with some scatter.
      const delay = (i / N) * 0.42 + seed[i] * 0.16;
      const e = smooth((t - delay) / 0.42);
      const arc = Math.sin(e * Math.PI) * (3 + seed[i] * 7);
      const w0 = k === 0 ? (1 - e) * Math.min(1, Math.abs(A.ang[i])) : k === 3 ? e : 0;
      const bob = Math.sin(time * 0.9 + seed[i] * 6.3) * 0.45 * w0 * drift;
      let tx = A.pos[j] + (B.pos[j] - A.pos[j]) * e;
      let ty = A.pos[j + 1] + (B.pos[j + 1] - A.pos[j + 1]) * e + arc + bob;
      let tz = A.pos[j + 2] + (B.pos[j + 2] - A.pos[j + 2]) * e;
      if (ray) {
        const rx = pos[j] - ray.o[0], ry = pos[j + 1] - ray.o[1], rz = pos[j + 2] - ray.o[2];
        const along = rx * ray.d[0] + ry * ray.d[1] + rz * ray.d[2];
        const qx = rx - along * ray.d[0], qy = ry - along * ray.d[1], qz = rz - along * ray.d[2];
        const q = Math.hypot(qx, qy, qz) || 1;
        if (q < 5) { const s = ((1 - q / 5) ** 2 * 3.4) / q; tx += qx * s; ty += Math.max(qy * s, 0.5 - ty); tz += qz * s; }
      }
      const ta = A.ang[i] + (B.ang[i] - A.ang[i]) * e + Math.sin(e * Math.PI) * (seed[i] - 0.5) * 5 + bob * 0.5;
      if (settle) { pos[j] = tx; pos[j + 1] = ty; pos[j + 2] = tz; vel[j] = vel[j + 1] = vel[j + 2] = 0; ang[i] = ta; }
      else {
        const K = 70 + seed[i] * 50, C = 13;
        vel[j] += ((tx - pos[j]) * K - vel[j] * C) * dt; pos[j] += vel[j] * dt;
        vel[j + 1] += ((ty - pos[j + 1]) * K - vel[j + 1] * C) * dt; pos[j + 1] += vel[j + 1] * dt;
        vel[j + 2] += ((tz - pos[j + 2]) * K - vel[j + 2] * C) * dt; pos[j + 2] += vel[j + 2] * dt;
        ang[i] += (ta - ang[i]) * Math.min(1, dt * 9);
      }
      const s = Math.sin(ang[i] / 2), n = i * STRIDE;
      inst[n] = pos[j]; inst[n + 1] = pos[j + 1]; inst[n + 2] = pos[j + 2]; inst[n + 3] = 1;
      inst[n + 4] = axis[j] * s; inst[n + 5] = axis[j + 1] * s; inst[n + 6] = axis[j + 2] * s; inst[n + 7] = Math.cos(ang[i] / 2);
      const ca = k === 2 ? covered(A.level[i], i) : null, cb = k === 1 ? covered(B.level[i], i) : null;
      for (let c = 0; c < 3; c++) {
        const a = ca ? ca[c] : A.col[j + c], b = cb ? cb[c] : B.col[j + c];
        inst[n + 8 + c] = a + (b - a) * e;
      }
    }
  }
  const covered = (level: number, i: number) => (level < api.coverage + (seed[i] - 0.5) * 0.07 ? cov.lit : cov.unlit);

  // Camera
  const FOV = 0.46;
  let cam = { eye: [0, 0, 1] as V3, x: [1, 0, 0] as V3, y: [0, 1, 0] as V3, z: [0, 0, 1] as V3, tan: 1, shift: [0, 0] };
  const rayFrom = (nx: number, ny: number) => {
    const a = (nx - cam.shift[0]) * cam.tan * (W / H), b = (ny - cam.shift[1]) * cam.tan;
    return { o: cam.eye, d: norm([0, 1, 2].map((i) => cam.x[i] * a + cam.y[i] * b - cam.z[i]) as V3) };
  };
  let lookX = 0, lookY = 0;

  function draw() {
    resize();
    const f = Math.min(4, Math.max(0, api.progress)), k = Math.min(3, Math.floor(f)), t = smooth(f - k);
    const a = CHAPTERS[k], b = CHAPTERS[k + 1];
    const m = (u: number, v: number) => u + (v - u) * t;
    const m3 = (u: V3, v: V3) => [m(u[0], v[0]), m(u[1], v[1]), m(u[2], v[2])] as V3;
    const wide = W / H > 1;
    const shift = wide ? [canvas.dataset.center !== undefined ? 0 : 0.43, -0.02] : [0, m(LOW[k], LOW[k + 1])];
    const dist = m(a.dist, b.dist) * (wide ? 1 : Math.min(1.9, 1.06 / (W / H) ** 0.75));
    const yaw = m(a.yaw, b.yaw) + spin + lookX * 0.1, pitch = Math.max(0.02, m(a.pitch, b.pitch) - lookY * 0.05);
    const at: V3 = [0, m(a.lookY, b.lookY), 0];
    const eye: V3 = [at[0] + Math.sin(yaw) * Math.cos(pitch) * dist, at[1] + Math.sin(pitch) * dist, at[2] + Math.cos(yaw) * Math.cos(pitch) * dist];
    const view = lookAt(eye, at), tan = Math.tan(FOV / 2), near = 5, far = 400;
    const proj = new Float32Array(16);
    proj[0] = 1 / (tan * (W / H)); proj[5] = 1 / tan; proj[10] = (far + near) / (near - far); proj[11] = -1; proj[14] = (2 * far * near) / (near - far);
    const viewProj = mul(proj, view.m);
    cam = { eye, x: view.x, y: view.y, z: view.z, tan, shift };

    const sun = norm(m3(a.sun, b.sun)), R = 56;
    const lv = lookAt([sun[0] * 90, sun[1] * 90 + 10, sun[2] * 90], [0, 10, 0]);
    const ortho = new Float32Array([1 / R, 0, 0, 0, 0, 1 / R, 0, 0, 0, 0, -2 / 190, 0, 0, 0, -1, 1]);
    const light = mul(ortho, lv.m);

    gl!.bindBuffer(gl!.ARRAY_BUFFER, instBuf); gl!.bufferSubData(gl!.ARRAY_BUFFER, 0, inst);

    gl!.enable(gl!.DEPTH_TEST); gl!.enable(gl!.CULL_FACE); gl!.disable(gl!.BLEND);
    gl!.bindFramebuffer(gl!.FRAMEBUFFER, shadowFbo); gl!.viewport(0, 0, SHADOW_SIZE, SHADOW_SIZE); gl!.clear(gl!.DEPTH_BUFFER_BIT);
    gl!.useProgram(depth.p); gl!.uniformMatrix4fv(depth.u('uLight'), false, light);
    gl!.bindVertexArray(blocksVao); gl!.drawElementsInstanced(gl!.TRIANGLES, mesh.idx.length, gl!.UNSIGNED_SHORT, 0, N);

    gl!.bindFramebuffer(gl!.FRAMEBUFFER, null); gl!.viewport(0, 0, W, H); gl!.clear(gl!.DEPTH_BUFFER_BIT);
    const horizon = m3(a.horizon, b.horizon);
    gl!.disable(gl!.DEPTH_TEST); gl!.disable(gl!.CULL_FACE);
    gl!.useProgram(sky.p); gl!.bindVertexArray(quadVao);
    gl!.uniform3fv(sky.u('uSky'), m3(a.sky, b.sky)); gl!.uniform3fv(sky.u('uHorizon'), horizon); gl!.uniform3fv(sky.u('uGlow'), m3(a.glow, b.glow)); gl!.uniform1f(sky.u('uAspect'), W / H);
    gl!.drawArrays(gl!.TRIANGLE_STRIP, 0, 4);

    gl!.enable(gl!.BLEND); gl!.blendFunc(gl!.DST_COLOR, gl!.ZERO);
    gl!.useProgram(floor.p);
    for (const p of [floor, block]) {
      gl!.useProgram(p.p); gl!.uniformMatrix4fv(p.u('uView'), false, viewProj); gl!.uniformMatrix4fv(p.u('uLight'), false, light);
      gl!.uniform2fv(p.u('uShift'), shift); gl!.uniform1i(p.u('uShadow'), 0); gl!.uniform1f(p.u('uTexel'), 1 / SHADOW_SIZE);
    }
    gl!.useProgram(floor.p); gl!.uniform3fv(floor.u('uShade'), m3(a.shade, b.shade)); gl!.uniform3fv(floor.u('uHorizon'), horizon);
    gl!.drawArrays(gl!.TRIANGLE_STRIP, 0, 4);

    gl!.disable(gl!.BLEND); gl!.enable(gl!.DEPTH_TEST); gl!.enable(gl!.CULL_FACE);
    gl!.useProgram(block.p);
    gl!.uniform3fv(block.u('uSun'), sun); gl!.uniform3fv(block.u('uSunColor'), m3(a.sunColor, b.sunColor)); gl!.uniform3fv(block.u('uAmbient'), m3(a.ambient, b.ambient));
    gl!.uniform3fv(block.u('uEye'), eye);
    const lamp = m(a.lamp, b.lamp), orbit = reduced ? 0.6 : time * 0.35;
    gl!.uniform3fv(block.u('uLamp'), [Math.sin(orbit) * 24, 9, Math.cos(orbit * 0.8) * 12]);
    gl!.uniform3fv(block.u('uLampColor'), scale(linear(palette.lamp), lamp * 9));
    gl!.bindVertexArray(blocksVao); gl!.drawElementsInstanced(gl!.TRIANGLES, mesh.idx.length, gl!.UNSIGNED_SHORT, 0, N);
  }

  let raf = 0, then = 0, slow = 0, frames = 0;
  const frame = (now: number) => {
    raf = requestAnimationFrame(frame);
    const raw = (now - then) / 1000; then = now;
    const dt = Math.min(raw, 1 / 30); time += dt;
    lookX += ((pointer.on ? pointer.x : 0) - lookX) * Math.min(1, dt * 3);
    lookY += ((pointer.on ? pointer.y : 0) - lookY) * Math.min(1, dt * 3);
    if (!dragging) { spin += spinVel * dt; spinVel *= Math.exp(-dt * 2.6); spin *= Math.exp(-dt * 0.55); }
    if (Math.abs(api.progress - lastProgress) > 1.2) simulate(dt, true);
    else simulate(dt, false);
    lastProgress = api.progress;
    draw();
    // Drop resolution, never motion, on machines that cannot keep up.
    if (raw < 0.25 && ++frames > 20) { slow += raw > 0.024 ? 1 : -0.5; slow = Math.max(0, slow); if (slow > 25 && quality > 0.8) { quality = Math.max(0.75, quality * 0.75); slow = 0; } }
  };

  const api: Scene = {
    progress: 0,
    coverage: 0.2,
    run(on) {
      if (reduced) return;
      if (on && !raf) { then = performance.now(); raf = requestAnimationFrame(frame); }
      if (!on && raf) { cancelAnimationFrame(raf); raf = 0; }
    },
    still() { simulate(0, true); lastProgress = api.progress; draw(); },
    pulse(x, y) {
      if (reduced) return;
      const ray = rayFrom((x / innerWidth) * 2 - 1, 1 - (y / innerHeight) * 2);
      for (let i = 0; i < N; i++) {
        const j = i * 3, r = [0, 1, 2].map((n) => pos[j + n] - ray.o[n]) as V3, al = dot(r, ray.d);
        const q = r.map((v, n) => v - al * ray.d[n]) as V3, d = Math.hypot(...q) || 1;
        const s = (Math.exp(-d / 5) * 46) / d;
        for (let n = 0; n < 3; n++) vel[j + n] += q[n] * s;
      }
    },
  };
  return api;
}
