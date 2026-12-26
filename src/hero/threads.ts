/**
 * The hero: loose threads drift in from the left and are drawn together into a twill cloth.
 *
 * Every vertex is computed in the vertex shader from its index, so there are no buffers to
 * upload. The cloth is really interlaced: each thread rises and falls in depth, and the depth
 * test decides which one is on top. Once the cloth has settled the loop stops, and it only
 * wakes again while the pointer is moving over it.
 */

const VERT = `#version 300 es
precision highp float;
uniform vec2 uRes;
uniform float uTime, uIntro, uPush, uGap, uWeave, uCount;
uniform vec2 uPtr;
uniform bool uWeft;
uniform int uSeg;
out float vSide;
out float vRise;
out float vLoose;
out float vX;
out float vFold;
flat out float vTone;
flat out float vGold;

const float PI = 3.14159265;
const float ANGLE = -0.2;

float hash(float n) { return fract(sin(n * 127.1 + 311.7) * 43758.5453); }
vec2 rot(vec2 p, float a) { float c = cos(a), s = sin(a); return vec2(c * p.x - s * p.y, s * p.x + c * p.y); }

float front() { return mix(uRes.x * 1.25, uWeave, smoothstep(0.12, 1.0, uIntro)); }
float woven(float x) { float f = front(); return smoothstep(f - uRes.x * 0.42, f + uRes.x * 0.02, x); }

float drape(vec2 p) {
  return sin(p.x * 0.0085 + p.y * 0.0042 + uTime * 0.35) * 0.6 + sin(p.x * 0.0031 - p.y * 0.0093 + 1.7 - uTime * 0.22) * 0.4;
}

vec2 finish(vec2 p) {
  vec2 d = p - uPtr;
  float g = exp(-dot(d, d) / (2.0 * 95.0 * 95.0));
  p += d / 95.0 * g * 24.0 * uPush;
  p.y += drape(p) * uGap * 1.5;
  return p;
}

vec2 warp(float i, float x) {
  float k = i / uCount;
  float target = (i - uCount * 0.5) * uGap;
  float r = hash(i), r2 = hash(i + 40.0), r3 = hash(i + 90.0);
  float loose = (k - 0.5) * uRes.y * 0.9 + (r - 0.5) * uRes.y * 0.75;
  loose += sin(x * (0.004 + r2 * 0.004) + r3 * 6.28 + uTime * (0.3 + r * 0.3)) * uRes.y * 0.075;
  loose += sin(x * 0.011 + r * 6.28 - uTime * 0.4) * uRes.y * 0.02;
  return vec2(x, mix(loose, target, woven(x + uRes.x * 0.5)));
}

void main() {
  float t = float(gl_VertexID / 2) / float(uSeg);
  vSide = float(gl_VertexID % 2) * 2.0 - 1.0;
  float i = float(gl_InstanceID);
  float span = uRes.x * 1.35;
  float e = 2.0;
  vec2 p, q;
  float z, width;
  vGold = 0.0;

  if (!uWeft) {
    float reveal = smoothstep(-0.12, 0.36, uIntro - hash(i + 7.0) * 0.12) * 1.02;
    float x = -span * 0.5 + span * t * reveal;
    p = finish(warp(i, x));
    q = finish(warp(i, x + e));
    float w = woven(x + uRes.x * 0.5);
    float j = (x + uRes.x * 0.5 - uWeave + uRes.x * 0.3) / uGap;
    float c = cos(PI * 0.5 * (i + j) + PI * 0.25);
    z = mix((hash(i + 3.0) - 0.5) * 0.6, c, smoothstep(0.75, 1.0, w));
    vRise = mix(0.45, 0.5 + 0.5 * c, smoothstep(0.75, 1.0, w));
    vLoose = 1.0 - w;
    vTone = hash(i + 17.0);
    float third = uCount / 3.0;
    if (abs(i - floor(third * 0.95)) < 0.5 || abs(i - floor(third * 1.5)) < 0.5 || abs(i - floor(third * 2.05)) < 0.5) vGold = 1.0;
    z = mix(z, max(z, 0.7), vGold * (1.0 - smoothstep(0.9, 1.0, w)));
    width = mix(0.9 + hash(i + 5.0) * 1.1 + vGold * 0.9, uGap * 0.47, w);
  } else {
    float x = uWeave - uRes.x * 0.3 + i * uGap - uRes.x * 0.5;
    float grown = smoothstep(0.0, 1.0, (woven(x + uRes.x * 0.5) - 0.9) / 0.1);
    float h = uCount * uGap;
    float y = -h * 0.5 + h * t * grown;
    p = finish(vec2(x, y));
    q = finish(vec2(x, y + e));
    float c = cos(PI * 0.5 * (i + (y / uGap + uCount * 0.5)) + PI * 0.25);
    z = -c;
    vRise = 0.5 - 0.5 * c;
    vLoose = 0.0;
    vTone = hash(i + 200.0) * 0.5;
    width = uGap * 0.47 * step(0.001, grown);
  }

  vFold = drape(p);
  vec2 dir = normalize(q - p);
  p += vec2(-dir.y, dir.x) * vSide * width;
  p = rot(p, ANGLE) + uRes * 0.5;
  vX = p.x / uRes.x;
  vec2 clip = p / uRes * 2.0 - 1.0;
  gl_Position = vec4(clip.x, -clip.y, -z * 0.4, 1.0);
}`

const FRAG = `#version 300 es
precision highp float;
uniform bool uWeft;
uniform float uFade;
in float vSide;
in float vRise;
in float vLoose;
in float vX;
in float vFold;
flat in float vTone;
flat in float vGold;
out vec4 color;
void main() {
  vec3 ground = vec3(0.263, 0.063, 0.122);
  vec3 rose = vec3(0.886, 0.690, 0.722);
  vec3 madder = vec3(0.600, 0.140, 0.255);
  vec3 deep = vec3(0.420, 0.085, 0.175);
  vec3 weld = vec3(0.910, 0.745, 0.320);
  vec3 c = uWeft ? mix(deep, madder, vTone) : mix(madder * 1.12, rose, 0.35 + vTone * 0.65);
  c = mix(c, weld, vGold);
  float round = 1.0 - 0.5 * vSide * vSide;
  float light = mix(0.42, 1.0, vRise) * round * (0.86 + 0.26 * vFold);
  light = mix(light, 0.7 + 0.24 * vGold, vLoose);
  c *= light * mix(vec3(1.0), vec3(1.0, 0.84, 0.88), vLoose * (1.0 - vGold));
  c = mix(ground, c, smoothstep(0.0, uFade, vX));
  color = vec4(c, 1.0);
}`

/** Compiles in the background: asking for the result too early would freeze the page until it is ready. */
async function program(gl: WebGL2RenderingContext) {
  const parallel = gl.getExtension('KHR_parallel_shader_compile')
  const p = gl.createProgram()!
  for (const [type, src] of [
    [gl.VERTEX_SHADER, VERT],
    [gl.FRAGMENT_SHADER, FRAG],
  ] as const) {
    const s = gl.createShader(type)!
    gl.shaderSource(s, src)
    gl.compileShader(s)
    gl.attachShader(p, s)
  }
  gl.linkProgram(p)
  if (parallel) {
    while (!gl.isContextLost() && !gl.getProgramParameter(p, parallel.COMPLETION_STATUS_KHR)) {
      await new Promise((done) => setTimeout(done, 16))
    }
  }
  return gl.getProgramParameter(p, gl.LINK_STATUS) ? p : null
}

const INTRO_MS = 4400

/** Starts the animation. Resolves to a clean-up function, or null when the device cannot run it well. */
export async function startThreads(canvas: HTMLCanvasElement, onFail: () => void): Promise<(() => void) | null> {
  // A machine that would draw this in software gets the still image instead.
  const gl = canvas.getContext('webgl2', { antialias: true, alpha: false, failIfMajorPerformanceCaveat: true })
  if (!gl) return null
  const prog = await program(gl)
  if (!prog) return null

  const vao = gl.createVertexArray()
  gl.bindVertexArray(vao)
  gl.useProgram(prog)
  gl.enable(gl.DEPTH_TEST)
  gl.clearColor(0.263, 0.063, 0.122, 1)
  const u = (name: string) => gl.getUniformLocation(prog, name)
  const loc = {
    res: u('uRes'), time: u('uTime'), intro: u('uIntro'), push: u('uPush'), gap: u('uGap'),
    weave: u('uWeave'), count: u('uCount'), ptr: u('uPtr'), weft: u('uWeft'), seg: u('uSeg'), fade: u('uFade'),
  }

  let w = 0, h = 0, gap = 10, warpCount = 0, weftCount = 0, seg = 0
  let raf = 0, last = 0, elapsed = 0, drift = 0
  let push = 0, pushTarget = 0
  const ptr = { x: 0, y: 0, tx: 0, ty: 0 }
  let visible = true

  const resize = () => {
    const box = canvas.getBoundingClientRect()
    if (!box.width || !box.height) return
    w = box.width
    h = box.height
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    canvas.width = Math.round(w * dpr)
    canvas.height = Math.round(h * dpr)
    gl.viewport(0, 0, canvas.width, canvas.height)
    gap = w < 600 ? 8.5 : 11.5
    warpCount = Math.ceil((h * 1.12 + w * 0.3) / gap)
    weftCount = Math.ceil((w * 1.05) / gap)
    seg = Math.ceil(((w * 1.35) / gap) * 5)
    gl.uniform2f(loc.res, w, h)
    gl.uniform1f(loc.gap, gap)
    gl.uniform1f(loc.weave, w * 0.56)
    gl.uniform1f(loc.count, warpCount)
    gl.uniform1f(loc.fade, w < 600 ? 0.12 : 0.34)
    gl.uniform1i(loc.seg, seg)
    wake()
  }

  const frame = (now: number) => {
    raf = 0
    const dt = Math.min(now - last, 50)
    last = now
    elapsed += dt
    const intro = Math.min(elapsed / INTRO_MS, 1)
    // The drift slows to nothing as the cloth finishes, so nothing moves on its own for long.
    drift += (dt / 1000) * (1 - intro) * 1.6
    push += (pushTarget - push) * Math.min(dt * 0.006, 1)
    ptr.x += (ptr.tx - ptr.x) * Math.min(dt * 0.01, 1)
    ptr.y += (ptr.ty - ptr.y) * Math.min(dt * 0.01, 1)

    gl.uniform1f(loc.time, drift)
    gl.uniform1f(loc.intro, 1 - Math.pow(1 - intro, 1.7))
    gl.uniform1f(loc.push, push)
    gl.uniform2f(loc.ptr, ptr.x, ptr.y)
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT)
    const verts = (seg + 1) * 2
    gl.uniform1i(loc.weft, 0)
    gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, verts, warpCount)
    gl.uniform1i(loc.weft, 1)
    gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, verts, weftCount)

    const moving = intro < 1 || Math.abs(pushTarget - push) > 0.002 || Math.hypot(ptr.tx - ptr.x, ptr.ty - ptr.y) > 0.3
    if (moving && visible) raf = requestAnimationFrame(frame)
  }

  const wake = () => {
    if (raf || !visible) return
    last = performance.now()
    raf = requestAnimationFrame(frame)
  }

  const onMove = (e: PointerEvent) => {
    if (e.pointerType === 'touch') return
    const box = canvas.getBoundingClientRect()
    const x = e.clientX - box.left - w / 2
    const y = e.clientY - box.top - h / 2
    // Undo the cloth's tilt so the give appears under the pointer.
    const c = Math.cos(0.2), s = Math.sin(0.2)
    ptr.tx = c * x - s * y
    ptr.ty = s * x + c * y
    if (push < 0.01) {
      ptr.x = ptr.tx
      ptr.y = ptr.ty
    }
    pushTarget = 1
    wake()
  }
  const onLeave = () => {
    pushTarget = 0
    wake()
  }
  const onLost = (e: Event) => {
    e.preventDefault()
    onFail()
  }

  const host = canvas.closest('section') ?? canvas
  host.addEventListener('pointermove', onMove as EventListener)
  host.addEventListener('pointerleave', onLeave)
  canvas.addEventListener('webglcontextlost', onLost)
  const ro = new ResizeObserver(resize)
  ro.observe(canvas)
  const io = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting
    if (visible) wake()
  })
  io.observe(canvas)
  resize()

  return () => {
    cancelAnimationFrame(raf)
    ro.disconnect()
    io.disconnect()
    host.removeEventListener('pointermove', onMove as EventListener)
    host.removeEventListener('pointerleave', onLeave)
    canvas.removeEventListener('webglcontextlost', onLost)
    gl.deleteProgram(prog)
    gl.deleteVertexArray(vao)
  }
}
