/**
 * A braided cord in raw WebGL2: a view-facing ribbon shaded as a cylinder, a procedural braid,
 * one shadow map for the shadows it casts on itself and on the page, and a small spring simulation.
 * World units: the viewport is 2 high (y from -1 to 1); x is scaled by the aspect ratio.
 */
export interface CordLook {
  radius: number;
  a: [number, number, number];
  b: [number, number, number];
  ground: [number, number, number];
}

const RIBBON_VS = `#version 300 es
layout(location=0) in vec3 c; layout(location=1) in vec3 t; layout(location=2) in vec2 sl;
uniform vec2 asp, shear; uniform float rad; uniform bool sh;
out float v; out float L; out vec3 T; out vec3 C;
void main() {
  vec3 q = normalize(t);
  vec3 s = normalize(vec3(-q.y, q.x, 0.) + vec3(1e-5, 0, 0));
  vec3 p = c + s * sl.x * rad;
  v = sl.x; L = sl.y; T = q; C = c;
  gl_Position = vec4((p.xy + (sh ? shear * p.z : vec2(0))) * asp * (sh ? .8 : 1.), -p.z * .4, 1.);
}`;

const PCF = `
float pcf(sampler2D m, vec2 xy, float z, float r, vec2 asp, vec2 shear, float seed) {
  vec2 u = ((xy + shear * z) * asp * .8) * .5 + .5;
  float d = (-z * .4) * .5 + .5, s = 0.;
  float a = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233)) + seed) * 43758.5453) * 6.2831;
  for (int i = 0; i < TAPS; i++) {
    float f = (float(i) + .5) / float(TAPS), an = a + float(i) * 2.39996;
    s += step(texture(m, u + vec2(cos(an), sin(an)) * sqrt(f) * r * asp * .4).r, d - .004);
  }
  return s / float(TAPS);
}`;

const RIBBON_FS = `#version 300 es
precision highp float;
#define TAPS 14
in float v; in float L; in vec3 T; in vec3 C;
uniform float rad; uniform sampler2D m; uniform vec2 asp, shear; uniform vec3 colA, colB, ground; uniform bool sh;
out vec4 o;
${PCF}
void main() {
  float h = sqrt(max(0., 1. - v * v));
  vec3 s = normalize(vec3(-T.y, T.x, 0.) + vec3(1e-5, 0, 0));
  vec3 u = cross(s, T); if (u.z < 0.) u = -u;
  vec3 n = normalize(s * v + u * h);
  float z = C.z + rad * n.z;
  gl_FragDepth = clamp((-z * .4) * .5 + .5, 0., 1.);
  if (sh) { o = vec4(1); return; }
  float a = asin(clamp(v, -1., 1.)) / 3.14159 * 7., l = L / rad * .62;
  vec2 g = vec2(a + l, a - l), id = floor(g), f = fract(g) - .5;
  float over = mod(id.x + id.y, 2.), aw = clamp(1. - fwidth(l) * 1.3, 0., 1.);
  float bump = 1. - smoothstep(.1, .5, max(abs(f.x), abs(f.y)));
  n = normalize(n + aw * .55 * (s * (f.x + f.y) + T * (f.x - f.y)));
  vec3 base = colA;
  if (over > .5 && mod(id.x, 9.) < 1.) base = colB;
  if (over < .5 && mod(id.y, 9.) < 1.) base = colB;
  base = mix(mix(colA, colB, .11), base, aw);
  vec3 light = normalize(vec3(-.45, .6, .75));
  float d = max(dot(n, light), 0.), sd = pcf(m, C.xy + s.xy * v * rad, z + .012, .035, asp, shear, 0.);
  vec3 col = base * (.42 + .28 * n.y + .12 * n.z + .95 * d * (1. - sd * .85)) * mix(1., .72 + .36 * bump, aw);
  col += ground * .1 * (1. - n.z) + .08 * pow(max(dot(reflect(-light, n), vec3(0, 0, 1)), 0.), 18.) * (1. - sd);
  o = vec4(col, 1.);
}`;

const QUAD_VS = `#version 300 es
layout(location=0) in vec2 p; out vec2 q;
void main() { q = p; gl_Position = vec4(p, .999, 1); }`;

/** Shadow on the page, drawn small: it is soft anyway. */
const SHADE_FS = `#version 300 es
precision highp float;
#define TAPS 28
in vec2 q; uniform sampler2D m; uniform vec2 asp, shear; out vec4 o;
${PCF}
void main() {
  vec2 xy = q / asp;
  o = vec4(0, 0, 0, pcf(m, xy, -.55, .15, asp, shear, 1.) * .3 + pcf(m, xy, -.4, .06, asp, shear, 2.) * .16);
}`;

const COPY_FS = `#version 300 es
precision highp float;
in vec2 q; uniform sampler2D m; out vec4 o;
void main() {
  vec2 u = q * .5 + .5, e = 1.5 / vec2(textureSize(m, 0));
  o = vec4(0);
  for (int i = -2; i <= 2; i++) for (int j = -2; j <= 2; j++) o += texture(m, u + vec2(i, j) * e);
  o *= .04;
}`;

const SHEAR = [0.42, -0.5];
const SHADOW_SIZE = 1536;

interface Program {
  p: WebGLProgram;
  u: Record<string, WebGLUniformLocation | null>;
}

export function createCord(canvas: HTMLCanvasElement, count: number) {
  const gl = canvas.getContext("webgl2", { antialias: true, alpha: true, premultipliedAlpha: true, powerPreference: "high-performance" });
  if (!gl) return null;

  const program = (vs: string, fs: string): Program => {
    const p = gl.createProgram();
    for (const [type, source] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]] as const) {
      const s = gl.createShader(type)!;
      gl.shaderSource(s, source);
      gl.compileShader(s);
      gl.attachShader(p, s);
    }
    gl.linkProgram(p);
    if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(`cord shader: ${gl.getProgramInfoLog(p)}`);
    const u: Program["u"] = {};
    for (let i = 0; i < gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS); i++) {
      const name = gl.getActiveUniform(p, i)!.name;
      u[name] = gl.getUniformLocation(p, name);
    }
    return { p, u };
  };
  const ribbon = program(RIBBON_VS, RIBBON_FS);
  const shade = program(QUAD_VS, SHADE_FS);
  const copy = program(QUAD_VS, COPY_FS);

  const vertices = new Float32Array(count * 2 * 8);
  const vbo = gl.createBuffer();
  const ribbonVao = gl.createVertexArray();
  gl.bindVertexArray(ribbonVao);
  gl.bindBuffer(gl.ARRAY_BUFFER, vbo);
  gl.bufferData(gl.ARRAY_BUFFER, vertices.byteLength, gl.DYNAMIC_DRAW);
  for (const [loc, size, offset] of [[0, 3, 0], [1, 3, 12], [2, 2, 24]]) {
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, size, gl.FLOAT, false, 32, offset);
  }
  const quadVao = gl.createVertexArray();
  gl.bindVertexArray(quadVao);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);

  const texture = (filter: number) => {
    const t = gl.createTexture();
    gl.bindTexture(gl.TEXTURE_2D, t);
    for (const k of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D, k, filter);
    for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, k, gl.CLAMP_TO_EDGE);
    return t;
  };
  const depthTex = texture(gl.NEAREST);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.DEPTH_COMPONENT24, SHADOW_SIZE, SHADOW_SIZE, 0, gl.DEPTH_COMPONENT, gl.UNSIGNED_INT, null);
  const depthFbo = gl.createFramebuffer();
  gl.bindFramebuffer(gl.FRAMEBUFFER, depthFbo);
  gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, depthTex, 0);
  gl.drawBuffers([gl.NONE]);
  const shadeTex = texture(gl.LINEAR);
  const shadeFbo = gl.createFramebuffer();
  let shadeW = 0;
  let shadeH = 0;

  const pos = new Float32Array(count * 3);
  const vel = new Float32Array(count * 3);
  const off = new Float32Array(count * 3);
  let first = true;
  /** World position of the pointer, and the held point of the cord (-1: none). */
  const hand = { x: 99, y: 99, held: -1 };

  function step(target: Float32Array) {
    if (first) {
      pos.set(target);
      first = false;
      return;
    }
    for (let i = 0; i < count * 3; i++) {
      vel[i] = (vel[i] + (target[i] - pos[i]) * 0.045) * 0.84;
      off[i] = pos[i] + vel[i] - target[i];
    }
    if (hand.held < 0) {
      for (let i = 0; i < count * 3; i += 3) {
        const dx = pos[i] - hand.x;
        const dy = pos[i + 1] - hand.y;
        const q = Math.exp(-(dx * dx + dy * dy) / 0.02);
        if (q < 0.02) continue;
        off[i] += dx * q * 0.13;
        off[i + 1] += dy * q * 0.13;
        off[i + 2] += q * 0.012;
      }
    }
    const h = hand.held * 3;
    for (let round = hand.held < 0 ? 6 : 50; round > 0; round--) {
      if (h >= 0) {
        off[h] = hand.x - target[h];
        off[h + 1] = hand.y - target[h + 1];
        off[h + 2] = 0.3 - target[h + 2];
        // A hand holds a few centimetres, not a point: no sharp fold.
        for (let k = Math.max(3, h - 21); k <= Math.min(count * 3 - 6, h + 21); k += 3) {
          for (let c = 0; c < 3; c++) off[k + c] = off[h + c];
        }
      }
      for (let i = 3; i < count * 3 - 3; i++) off[i] += 0.45 * ((off[i - 3] + off[i + 3]) * 0.5 - off[i]);
    }
    for (let i = 0; i < count * 3; i++) pos[i] = target[i] + off[i];
  }

  function draw(look: CordLook) {
    const w = canvas.width;
    const h = canvas.height;
    const asp = [h / w, 1];
    let length = 0;
    for (let i = 0; i < count; i++) {
      const c = i * 3;
      const a = Math.max(0, i - 1) * 3;
      const b = Math.min(count - 1, i + 1) * 3;
      if (i) length += Math.hypot(pos[c] - pos[c - 3], pos[c + 1] - pos[c - 2], pos[c + 2] - pos[c - 1]);
      for (let s = 0; s < 2; s++) {
        const o = (i * 2 + s) * 8;
        for (let k = 0; k < 3; k++) {
          vertices[o + k] = pos[c + k];
          vertices[o + 3 + k] = pos[b + k] - pos[a + k];
        }
        vertices[o + 6] = s ? 1 : -1;
        vertices[o + 7] = length;
      }
    }
    const g = gl!;
    g.bindBuffer(g.ARRAY_BUFFER, vbo);
    g.bufferSubData(g.ARRAY_BUFFER, 0, vertices);

    const cord = (shadow: boolean) => {
      g.useProgram(ribbon.p);
      g.uniform2fv(ribbon.u.asp, asp);
      g.uniform2fv(ribbon.u.shear, SHEAR);
      g.uniform1f(ribbon.u.rad, look.radius);
      g.uniform1i(ribbon.u.sh, shadow ? 1 : 0);
      g.uniform3fv(ribbon.u.colA, look.a);
      g.uniform3fv(ribbon.u.colB, look.b);
      g.uniform3fv(ribbon.u.ground, look.ground);
      g.bindVertexArray(ribbonVao);
      g.drawArrays(g.TRIANGLE_STRIP, 0, count * 2);
    };

    g.enable(g.DEPTH_TEST);
    g.bindTexture(g.TEXTURE_2D, null);
    g.bindFramebuffer(g.FRAMEBUFFER, depthFbo);
    g.viewport(0, 0, SHADOW_SIZE, SHADOW_SIZE);
    g.clear(g.DEPTH_BUFFER_BIT);
    cord(true);

    g.disable(g.DEPTH_TEST);
    const sw = Math.ceil(w / 4);
    const sh = Math.ceil(h / 4);
    if (sw !== shadeW || sh !== shadeH) {
      shadeW = sw;
      shadeH = sh;
      g.bindTexture(g.TEXTURE_2D, shadeTex);
      g.texImage2D(g.TEXTURE_2D, 0, g.RGBA8, sw, sh, 0, g.RGBA, g.UNSIGNED_BYTE, null);
      g.bindFramebuffer(g.FRAMEBUFFER, shadeFbo);
      g.framebufferTexture2D(g.FRAMEBUFFER, g.COLOR_ATTACHMENT0, g.TEXTURE_2D, shadeTex, 0);
    }
    g.bindFramebuffer(g.FRAMEBUFFER, shadeFbo);
    g.viewport(0, 0, sw, sh);
    g.bindTexture(g.TEXTURE_2D, depthTex);
    g.useProgram(shade.p);
    g.uniform2fv(shade.u.asp, asp);
    g.uniform2fv(shade.u.shear, SHEAR);
    g.bindVertexArray(quadVao);
    g.drawArrays(g.TRIANGLES, 0, 3);

    g.bindFramebuffer(g.FRAMEBUFFER, null);
    g.viewport(0, 0, w, h);
    g.clearColor(0, 0, 0, 0);
    g.clear(g.COLOR_BUFFER_BIT | g.DEPTH_BUFFER_BIT);
    g.bindTexture(g.TEXTURE_2D, shadeTex);
    g.useProgram(copy.p);
    g.drawArrays(g.TRIANGLES, 0, 3);
    g.enable(g.DEPTH_TEST);
    g.bindTexture(g.TEXTURE_2D, depthTex);
    cord(false);
  }

  /** Point of the cord nearest to a world position; the one in front wins when several are close. */
  function nearest(x: number, y: number, reach: number) {
    let best = -1;
    let score = Infinity;
    for (let i = 1; i < count - 1; i++) {
      const d = Math.hypot(pos[i * 3] - x, pos[i * 3 + 1] - y);
      if (d < reach && d - pos[i * 3 + 2] * 0.3 < score) {
        score = d - pos[i * 3 + 2] * 0.3;
        best = i;
      }
    }
    return best;
  }

  /** Moves the whole cord with the page, without the springs noticing. */
  function shift(dy: number) {
    for (let i = 1; i < count * 3; i += 3) pos[i] += dy;
  }

  function clear() {
    gl!.bindFramebuffer(gl!.FRAMEBUFFER, null);
    gl!.clearColor(0, 0, 0, 0);
    gl!.clear(gl!.COLOR_BUFFER_BIT);
  }

  return { pos, step, draw, nearest, shift, clear, hand, dispose: () => gl.getExtension("WEBGL_lose_context")?.loseContext() };
}
