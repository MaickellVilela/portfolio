<script setup lang="ts">
// The hero landscape: stacked ridges drawn as dark masses, lit along their
// crests by a light that follows the pointer, and one orange route that finds
// a way across. Complex terrain, one coherent line.
//
// The ridges are computed per pixel in a fragment shader, so the picture is
// redrawn on the GPU at the display's own rate with anti-aliased edges. The
// route is one path on a 2D canvas above it, using the same ridge function.
// Decorative: the page says the same thing in words.
const terrain = ref<HTMLCanvasElement | null>(null)
const overlay = ref<HTMLCanvasElement | null>(null)
// Without WebGL the ridges are drawn once, flat, under the route.
const flat = ref(false)

const LAYERS = 17

// Deterministic per-layer phases, so the landscape is the same on every visit.
const seed = (n: number) => {
  const x = Math.sin(n * 127.1 + 311.7) * 43758.5453
  return x - Math.floor(x)
}
const phases = Array.from({ length: LAYERS }, (_, i) => [seed(i) * 9, seed(i + 50) * 9, seed(i + 99) * 9])

const VERTEX = `
attribute vec2 position;
void main() { gl_Position = vec4(position, 0.0, 1.0); }
`

// Keep in step with ridge() below: the route is placed with the same maths.
const FRAGMENT = `
precision highp float;
uniform vec2 u_res;
uniform float u_time;
uniform float u_light;
uniform float u_dpr;
uniform vec3 u_phase[${LAYERS}];

const vec3 SKY = vec3(0.043, 0.122, 0.094);
const vec3 FAR = vec3(0.141, 0.439, 0.306);
const vec3 NEAR = vec3(0.016, 0.047, 0.035);
const vec3 LIME = vec3(0.769, 0.929, 0.263);

float ridge(vec3 p, float depth, float x) {
  float u = x / u_res.x;
  float base = u_res.y * (0.34 + 0.66 * pow(depth, 1.18));
  float amplitude = u_res.y * (0.045 + 0.085 * depth);
  float drift = u_time * (0.018 + 0.03 * depth);
  float wave = sin(u * (2.2 + depth * 1.6) + p.x + drift) * 0.55
             + sin(u * (5.1 + depth * 3.2) + p.y - drift * 1.4) * 0.3
             + sin(u * (11.0 + depth * 6.0) + p.z + drift * 0.6) * 0.15;
  float peak = exp(-pow((u - 0.72) / 0.26, 2.0)) * u_res.y * 0.2 * (1.0 - depth);
  return base - wave * amplitude - peak;
}

float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }

void main() {
  vec2 px = vec2(gl_FragCoord.x, u_res.y - gl_FragCoord.y);

  // The light source, low in the sky behind the massif.
  vec2 source = vec2(u_res.x * u_light, u_res.y * 0.3);
  float away = clamp(distance(px, source) / (max(u_res.x, u_res.y) * 0.55), 0.0, 1.0);
  float halo = (1.0 - away) * (1.0 - away);
  vec3 colour = mix(SKY, vec3(0.0, 0.52, 0.33), 0.55 * halo);

  float across = px.x / u_res.x - u_light;

  for (int i = 0; i < ${LAYERS}; i++) {
    float depth = float(i) / ${(LAYERS - 1).toFixed(1)};
    float below = px.y - ridge(u_phase[i], depth, px.x);
    float reach = 0.2 + 0.16 * (1.0 - depth);
    float strength = 0.2 + 0.7 * (1.0 - abs(depth - 0.42));
    float lit = strength * exp(-pow(across / (reach * 0.6), 2.0));

    // Light spills up from the seam onto whatever lies behind this mass.
    colour += LIME * lit * 0.34 * exp(-max(-below, 0.0) / (15.0 * u_dpr)) * step(below, 0.0);

    // The mass itself: a bright crest, and a little light grazing into it.
    float inside = max(below, 0.0);
    vec3 tone = mix(FAR, NEAR, pow(depth, 0.7));
    tone += LIME * lit * (0.9 * exp(-inside / (1.4 * u_dpr)) + 0.09 * exp(-inside / (30.0 * u_dpr)));
    colour = mix(colour, tone, smoothstep(-0.75, 0.75, below));
  }

  // The headline sits on the left (or over everything on a narrow screen):
  // hold the ground there back so the words stay the brightest thing.
  float narrow = step(u_res.x, u_res.y);
  float open = smoothstep(0.12, 0.62, px.x / u_res.x);
  colour *= mix(mix(0.42, 1.0, open), 0.55, narrow);

  // A little noise keeps the dark gradients from banding.
  colour += (hash(px) - 0.5) / 255.0;
  gl_FragColor = vec4(colour, 1.0);
}
`

let gl: WebGLRenderingContext | null = null
let uniforms: Record<string, WebGLUniformLocation | null> = {}
let frame = 0
let running = false
let visible = true
let reduced = false
let width = 0
let height = 0
// On phones: the y below which the route may cross the screen (under the buttons).
let clearY = 0
let ratio = 1
let light = 0.7
let lightTarget = 0.7
let started = 0
let previous = 0
let observer: IntersectionObserver | undefined
let resizer: ResizeObserver | undefined

function ridge(layer: number, x: number, time: number) {
  const depth = layer / (LAYERS - 1)
  const [a = 0, b = 0, c = 0] = phases[layer] ?? []
  const u = x / width
  const base = height * (0.34 + 0.66 * Math.pow(depth, 1.18))
  const amplitude = height * (0.045 + 0.085 * depth)
  const drift = time * (0.018 + 0.03 * depth)
  const wave =
    Math.sin(u * (2.2 + depth * 1.6) + a + drift) * 0.55 +
    Math.sin(u * (5.1 + depth * 3.2) + b - drift * 1.4) * 0.3 +
    Math.sin(u * (11 + depth * 6) + c + drift * 0.6) * 0.15
  const peak = Math.exp(-Math.pow((u - 0.72) / 0.26, 2)) * height * 0.2 * (1 - depth)
  return base - wave * amplitude - peak
}

function setup() {
  const element = terrain.value
  if (!element) return
  gl = element.getContext('webgl', { antialias: false, alpha: false, powerPreference: 'high-performance' })
  if (!gl) {
    flat.value = true
    return
  }

  const program = gl.createProgram()!
  for (const [type, source] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]] as const) {
    const shader = gl.createShader(type)!
    gl.shaderSource(shader, source)
    gl.compileShader(shader)
    gl.attachShader(program, shader)
  }
  gl.linkProgram(program)
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    gl = null
    flat.value = true
    return
  }
  gl.useProgram(program)

  // One triangle that covers the whole canvas.
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer())
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
  const position = gl.getAttribLocation(program, 'position')
  gl.enableVertexAttribArray(position)
  gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0)

  uniforms = Object.fromEntries(
    ['u_res', 'u_time', 'u_light', 'u_dpr', 'u_phase'].map((name) => [name, gl!.getUniformLocation(program, name)]),
  )
  gl.uniform3fv(uniforms.u_phase!, new Float32Array(phases.flat()))
}

function drawFlat(context: CanvasRenderingContext2D, time: number) {
  context.fillStyle = '#0b1f18'
  context.fillRect(0, 0, width, height)
  for (let layer = 0; layer < LAYERS; layer++) {
    const depth = Math.pow(layer / (LAYERS - 1), 0.7)
    const tone = [36 - 32 * depth, 112 - 100 * depth, 78 - 69 * depth].map(Math.round)
    context.beginPath()
    context.moveTo(0, height)
    for (let x = 0; x <= width + 6; x += 6) context.lineTo(x, ridge(layer, x, time))
    context.lineTo(width, height)
    context.fillStyle = `rgb(${tone.join(',')})`
    context.fill()
    context.strokeStyle = 'rgba(196, 237, 67, 0.28)'
    context.lineWidth = 1
    context.stroke()
  }
}

// The route takes CLIMB ms to reach the summit; each beacon ring lives PULSE ms.
const CLIMB = 2600
const PULSE = 2600

function drawRoute(time: number, now: number) {
  const context = overlay.value?.getContext('2d')
  if (!context) return
  context.setTransform(ratio, 0, 0, ratio, 0, 0)
  context.clearRect(0, 0, width, height)
  if (flat.value) drawFlat(context, time)

  // The route crosses every ridge once, from the viewer to the summit. It is
  // sampled densely and eased between ridges, so it reads as one line.
  // On a narrow, tall screen a straight climb would be a vertical line, so the
  // route there winds in switchbacks across the open ground at the bottom and
  // then goes up the right-hand side, clear of the text. It reaches that side
  // before it is level with the buttons, so it never runs behind them.
  const narrow = width < 640
  let turn = 0.24
  if (narrow && clearY > 0) {
    // how far along the climb the route is still below the buttons
    for (let step = 1; step <= 60; step++) {
      const along = step / 60
      const layer = (1 - along) * (LAYERS - 1)
      const near = Math.min(LAYERS - 1, Math.ceil(layer))
      const far = Math.max(0, near - 1)
      const between = near - layer
      const y = ridge(near, width * 0.6, time) + (ridge(far, width * 0.6, time) - ridge(near, width * 0.6, time)) * between
      if (y < clearY) { turn = Math.max(0.1, (step - 1) / 60); break }
    }
  }
  const origin = 0.46
  const ease = (t: number) => {
    const x = Math.min(1, Math.max(0, t))
    return x * x * (3 - 2 * x)
  }
  const SAMPLES = 220
  const route: [number, number][] = []
  for (let index = 0; index <= SAMPLES; index++) {
    const along = index / SAMPLES
    const layer = (1 - along) * (LAYERS - 1)
    const near = Math.min(LAYERS - 1, Math.ceil(layer))
    const far = Math.max(0, near - 1)
    const between = near - layer
    const eased = between * between * (3 - 2 * between)
    const x = narrow
      ? width * (0.14 + 0.73 * ease(along / turn) - 0.05 * ease((along - 0.78) / 0.22)
        + 0.05 * Math.sin((along / turn) * Math.PI * 2) * (1 - ease(along / turn))
        + 0.03 * Math.sin(along * 11 + 0.6) * ease((along - turn) / 0.15)
        + 0.012 * Math.sin(along * 29))
      : width * (origin + (0.78 - origin) * Math.pow(along, 0.85) + 0.018 * Math.sin(along * 6))
    const y = ridge(near, x, time) + (ridge(far, x, time) - ridge(near, x, time)) * eased
    route.push([x, y - 1])
  }

  if (!started) started = now
  const progress = reduced ? 1 : Math.min(1, Math.max(0, now - started) / CLIMB)
  const reach = (1 - Math.pow(1 - progress, 3)) * SAMPLES
  const whole = Math.floor(reach)

  context.beginPath()
  context.moveTo(route[0]![0], route[0]![1])
  for (let index = 1; index <= whole; index++) context.lineTo(route[index]![0], route[index]![1])
  if (whole < SAMPLES) {
    // The tip moves by fractions of a sample, not sample by sample.
    const [ax, ay] = route[whole]!
    const [bx, by] = route[whole + 1]!
    context.lineTo(ax + (bx - ax) * (reach - whole), ay + (by - ay) * (reach - whole))
  }
  context.lineJoin = 'round'
  context.lineCap = 'round'
  // A soft halo, then the line: two strokes cost far less than a blur.
  context.strokeStyle = 'rgba(255, 122, 47, 0.16)'
  context.lineWidth = 9
  context.stroke()
  context.strokeStyle = '#ff7a2f'
  context.lineWidth = 2.5
  context.stroke()

  const [startX, startY] = route[0]!
  context.fillStyle = '#ff7a2f'
  context.beginPath()
  context.arc(startX, startY, 5, 0, Math.PI * 2)
  context.fill()
  if (progress === 1) {
    const [endX, endY] = route[route.length - 1]!
    if (reduced) {
      // Still picture: the point and one ring.
      context.beginPath()
      context.arc(endX, endY, 3.5, 0, Math.PI * 2)
      context.fill()
      context.strokeStyle = 'rgba(255, 122, 47, 0.5)'
      context.lineWidth = 1
      context.beginPath()
      context.arc(endX, endY, 9, 0, Math.PI * 2)
      context.stroke()
      return
    }
    // A beacon at the summit: the point grows out of the line's end, then
    // rings leave its centre one after another and fade as they widen.
    const since = now - started - CLIMB
    const grow = Math.min(1, since / 520)
    const overshoot = 1 + 2.4 * Math.pow(grow - 1, 3) + 1.4 * Math.pow(grow - 1, 2)
    context.beginPath()
    context.arc(endX, endY, 3.5 * Math.max(0, overshoot), 0, Math.PI * 2)
    context.fill()
    for (let ring = 0; ring < 2; ring++) {
      const age = since - 420 - ring * (PULSE / 2)
      if (age < 0) continue
      const t = (age % PULSE) / PULSE
      const spread = 1 - Math.pow(1 - t, 3)
      context.strokeStyle = `rgba(255, 122, 47, ${(0.62 * Math.pow(1 - t, 1.8)).toFixed(3)})`
      context.lineWidth = 1.5 - 0.7 * t
      context.beginPath()
      context.arc(endX, endY, 3.5 + 22 * spread, 0, Math.PI * 2)
      context.stroke()
    }
  }
}

function draw(now: number) {
  const time = reduced || flat.value ? 40 : now / 1000
  // Ease the light toward the pointer at the same speed whatever the frame rate.
  const elapsed = previous ? Math.min(0.1, (now - previous) / 1000) : 0.016
  previous = now
  light += (lightTarget - light) * (1 - Math.exp(-elapsed * 5))

  if (gl) {
    gl.viewport(0, 0, gl.drawingBufferWidth, gl.drawingBufferHeight)
    gl.uniform2f(uniforms.u_res!, gl.drawingBufferWidth, gl.drawingBufferHeight)
    gl.uniform1f(uniforms.u_time!, time)
    gl.uniform1f(uniforms.u_light!, light)
    gl.uniform1f(uniforms.u_dpr!, ratio)
    gl.drawArrays(gl.TRIANGLES, 0, 3)
  }
  drawRoute(time, now)
}

function loop(now: number) {
  if (!running) return
  draw(now)
  frame = requestAnimationFrame(loop)
}

function start() {
  if (running || reduced || !visible || document.hidden) return
  running = true
  previous = 0
  frame = requestAnimationFrame(loop)
}

function stop() {
  running = false
  cancelAnimationFrame(frame)
}

function resize() {
  const element = terrain.value
  if (!element) return
  const box = (overlay.value ?? element).getBoundingClientRect()
  ratio = Math.min(window.devicePixelRatio || 1, 2)
  width = box.width
  height = box.height
  const row = document.querySelector('[data-route-clear]')?.getBoundingClientRect()
  clearY = row ? row.bottom - box.top + 14 : 0
  for (const canvas of [element, overlay.value]) {
    if (!canvas) continue
    canvas.width = Math.round(width * ratio)
    canvas.height = Math.round(height * ratio)
  }
  if (!running) draw(performance.now())
}

function onPointer(event: PointerEvent) {
  lightTarget = Math.min(0.95, Math.max(0.05, event.clientX / window.innerWidth))
}

function onVisibility() {
  if (document.hidden) stop()
  else start()
}

onMounted(() => {
  const element = terrain.value
  if (!element) return
  reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  setup()
  resizer = new ResizeObserver(resize)
  // the buttons move when the webfont arrives; measure them again then
  document.fonts?.ready.then(resize)
  resizer.observe(overlay.value ?? element)
  observer = new IntersectionObserver(([entry]) => {
    visible = entry?.isIntersecting ?? true
    if (visible) start()
    else stop()
  })
  observer.observe(overlay.value ?? element)
  if (!reduced) window.addEventListener('pointermove', onPointer, { passive: true })
  document.addEventListener('visibilitychange', onVisibility)
  resize()
  start()
})

onBeforeUnmount(() => {
  stop()
  observer?.disconnect()
  resizer?.disconnect()
  window.removeEventListener('pointermove', onPointer)
  document.removeEventListener('visibilitychange', onVisibility)
  gl?.getExtension('WEBGL_lose_context')?.loseContext()
})
</script>

<template>
  <div class="relative h-full w-full" aria-hidden="true">
    <canvas v-show="!flat" ref="terrain" class="absolute inset-0 block h-full w-full" />
    <canvas ref="overlay" class="absolute inset-0 block h-full w-full" />
  </div>
</template>
