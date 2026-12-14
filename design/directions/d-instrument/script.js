/* INSTRUMENT · direction D
   1. Masses: a wall of dense dark blocks; light leaks through the seams.
      The pointer is the viewpoint: seams open where you look, and the lamp
      behind the wall follows with lag. Slow idle drift when untouched.
      Frozen into one composed frame under prefers-reduced-motion.
      Paused when off-screen or when the tab is hidden. ~30 fps cap.
   2. Gauge: a fixed scale with a needle that tracks the reading position.
   3. Reveal: content settles in as it enters the viewport.            */
(() => {
  'use strict'

  const reducedMQ = window.matchMedia('(prefers-reduced-motion: reduce)')
  let reduced = reducedMQ.matches

  /* ------------------------------------------------------------------ */
  /* 1. MASSES                                                          */
  /* ------------------------------------------------------------------ */
  function mulberry32(a) {
    return function () {
      a |= 0; a = (a + 0x6D2B79F5) | 0
      let t = Math.imul(a ^ (a >>> 15), 1 | a)
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296
    }
  }
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v))

  // Module tokens: S<n> slab n units wide, B bar, G<n> grille of n fins.
  const MODES = {
    hero: {
      seed: 11,
      seq: ['S5', 'B', 'S3', 'G11', 'S4', 'B', 'S2', 'G7', 'S6', 'B', 'G9', 'S3', 'B', 'S5', 'G6', 'S4'],
      wallTop: -0.02, wallBottom: 0.62, floor: true,
      view: [0.58, 0.32], lamp: [0.62, 0.24],
      lights: [
        // [rgb, radius (×W), weight, role, blend]
        [[0, 110, 66], 0.46, 0.5, 'amb', 'lighter'],
        [[20, 150, 70], 0.52, 1.15, 'lamp', 'lighter'],
        [[163, 217, 45], 0.22, 1.0, 'lamp', 'source-over'],
        [[255, 107, 26], 0.12, 1.0, 'warm', 'source-over'],
      ],
      warm: [0.47, 0.2],
      amb: [0.14, 0.2],
      base: [8, 22, 15],
    },
    close: {
      seed: 29,
      seq: ['S4', 'G9', 'B', 'S5', 'G12', 'S3', 'B', 'S6', 'G7', 'B', 'S4'],
      wallTop: 0.7, wallBottom: 1.04, floor: false,
      view: [0.5, 0.84], lamp: [0.4, 0.78],
      lights: [
        [[0, 110, 66], 0.45, 0.45, 'amb', 'lighter'],
        [[20, 150, 70], 0.5, 1.0, 'lamp', 'lighter'],
        [[163, 217, 45], 0.2, 0.8, 'lamp', 'source-over'],
      ],
      amb: [0.82, 0.8],
      base: [8, 20, 14],
    },
  }

  const FACE = {
    std: ['#15281f', '#0f1d17', '#0b1612', '#08110d'],
    dark: ['#101e18', '#0b1612', '#08110e', '#060d0a'],
    lift: ['#1a3226', '#12231b', '#0d1a14', '#09130f'],
    aged: ['#1c1a13', '#13120d', '#0e0d09', '#090806'],
    fin: ['#1a2f24', '#112019', '#0c1712', '#08100c'],
  }

  class Masses {
    constructor(canvas, modeName) {
      this.canvas = canvas
      this.mode = MODES[modeName] || MODES.hero
      this.name = modeName
      this.ctx = canvas.getContext('2d', { alpha: false })
      this.light = document.createElement('canvas')
      this.lctx = this.light.getContext('2d', { alpha: false })
      this.bloom = [0, 1, 2, 3].map(() => {
        const c = document.createElement('canvas')
        return { c, x: c.getContext('2d') }
      })
      this.acc = document.createElement('canvas')
      this.actx = this.acc.getContext('2d')
      this.view = { x: this.mode.view[0], y: this.mode.view[1], tx: this.mode.view[0], ty: this.mode.view[1] }
      this.lamp = { x: this.mode.lamp[0], y: this.mode.lamp[1], tx: this.mode.lamp[0], ty: this.mode.lamp[1] }
      this.lastPointer = -1e9
      this.running = false
      this.onscreen = false
      this.raf = 0
      this.last = 0
      this.frames = 0
      this.cost = 0
      this.readouts = modeName === 'hero' ? {
        vx: document.querySelector('[data-readout="vx"]'),
        vy: document.querySelector('[data-readout="vy"]'),
        lx: document.querySelector('[data-readout="lx"]'),
        ly: document.querySelector('[data-readout="ly"]'),
      } : null
      this.resize()
      this.bind()
    }

    bind() {
      const ro = new ResizeObserver(() => { this.resize(); if (!this.running) this.draw(this.idleTime()) })
      ro.observe(this.canvas)
      const io = new IntersectionObserver((entries) => {
        this.onscreen = entries[0].isIntersecting
        this.sync()
      }, { rootMargin: '80px' })
      io.observe(this.canvas)
      document.addEventListener('visibilitychange', () => this.sync())
      const host = this.canvas.closest('section') || this.canvas.parentElement
      host.addEventListener('pointermove', (e) => {
        if (reduced) return
        const r = this.canvas.getBoundingClientRect()
        const px = (e.clientX - r.left) / r.width
        const py = (e.clientY - r.top) / r.height
        const m = this.mode
        this.lastPointer = performance.now()
        this.view.tx = clamp(px, 0.06, 0.94)
        this.view.ty = clamp(py, m.wallTop + 0.05, m.wallBottom - 0.04)
        this.lamp.tx = clamp(0.1 + px * 0.8, 0.08, 0.92)
        this.lamp.ty = clamp(m.wallTop + (py - m.wallTop) * 0.6, m.wallTop + 0.04, m.wallBottom - 0.1)
      }, { passive: true })
    }

    sync() {
      const shouldRun = this.onscreen && !document.hidden && !reduced && !this.frozen
      if (shouldRun && !this.running) {
        this.running = true
        this.last = 0
        this.raf = requestAnimationFrame((t) => this.tick(t))
      } else if (!shouldRun && this.running) {
        this.running = false
        cancelAnimationFrame(this.raf)
      }
      if (!shouldRun) this.draw(this.idleTime())
    }

    idleTime() { return reduced ? 14 : performance.now() / 1000 }

    resize() {
      const r = this.canvas.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, this.dprCap || 1.5)
      this.dpr = dpr
      this.W = Math.max(2, Math.round(r.width * dpr))
      this.H = Math.max(2, Math.round(r.height * dpr))
      this.canvas.width = this.W
      this.canvas.height = this.H
      this.light.width = Math.max(2, Math.round(this.W / 4))
      this.light.height = Math.max(2, Math.round(this.H / 4))
      this.bloom.forEach((b, i) => {
        const s = 2 ** (i + 1)
        b.c.width = Math.max(2, Math.round(this.W / s))
        b.c.height = Math.max(2, Math.round(this.H / s))
      })
      this.acc.width = this.bloom[1].c.width
      this.acc.height = this.bloom[1].c.height
      this.layout()
    }

    layout() {
      const rnd = mulberry32(this.mode.seed)
      const { W, H, dpr } = this
      const ctx = this.ctx
      const unit = Math.max(W / 34, 14 * dpr)
      const yA = H * this.mode.wallTop, yB = H * this.mode.wallBottom
      this.yA = yA; this.yB = yB
      const cols = []
      let x = 0, i = 0
      const pushCol = (c) => { cols.push(c); x += c.w + c.gap0 }
      const cutsFor = (n) => {
        const cuts = []
        for (let k = 0; k < n; k++) cuts.push(0.14 + rnd() * 0.72)
        cuts.sort((a, b) => a - b)
        for (let k = 1; k < cuts.length; k++) if (cuts[k] - cuts[k - 1] < 0.22) cuts[k] = Math.min(0.9, cuts[k - 1] + 0.22)
        return cuts
      }
      while (x < W + unit * 2) {
        const tok = this.mode.seq[i % this.mode.seq.length]
        const kind = tok[0], n = +tok.slice(1) || 1
        if (kind === 'G') {
          const fw = Math.max(4 * dpr, unit * 0.32), fg = Math.max(2 * dpr, Math.round(unit * 0.11))
          const cut = rnd() < 0.6 ? [0.28 + rnd() * 0.44] : []
          for (let f = 0; f < n; f++) {
            pushCol({ w: fw, gap0: f === n - 1 ? Math.round(dpr * (4 + rnd() * 6)) : fg, cuts: cut, hgap: Math.round(3 * dpr), k: 0.06, amp: 0.3, phase: f * 0.42 + i, face: 'fin' })
          }
        } else if (kind === 'B') {
          pushCol({ w: unit * (0.9 + rnd() * 0.7), gap0: Math.round(dpr * (2 + rnd() * 6)), cuts: cutsFor(rnd() < 0.5 ? 1 : 2), hgap: Math.round(dpr * (2 + rnd() * 4)), k: 0.012 + rnd() * 0.012, amp: 0.45, phase: rnd() * 6.28, face: rnd() < 0.5 ? 'std' : 'dark' })
        } else {
          const r = rnd()
          pushCol({ w: unit * n * (0.86 + rnd() * 0.28), gap0: Math.min(unit * 0.4, Math.round(dpr * (3 + rnd() * 8))), cuts: cutsFor(r < 0.35 ? 0 : r < 0.8 ? 1 : 2), hgap: Math.round(dpr * (3 + rnd() * 5)), k: 0.007 + rnd() * 0.009, amp: 0.45, phase: rnd() * 6.28, face: rnd() < 0.12 ? 'aged' : rnd() < 0.4 ? 'lift' : 'std', groove: rnd() < 0.5 ? 0.12 + rnd() * 0.3 : -1 })
        }
        i++
      }
      // vertical structure and per-block shading are fixed per layout
      for (const c of cols) {
        const bounds = c.cuts.map((f) => yA + (yB - yA) * f)
        c.blocks = []
        for (let b = 0; b <= bounds.length; b++) {
          const ys = b === 0 ? yA : bounds[b - 1] + c.hgap / 2
          const ye = b < bounds.length ? bounds[b] - c.hgap / 2 : yB
          const g = ctx.createLinearGradient(0, ys, 0, ye)
          const st = FACE[c.face]
          g.addColorStop(0, st[0]); g.addColorStop(Math.min(0.2, 40 / Math.max(1, ye - ys)), st[1]); g.addColorStop(0.55, st[2]); g.addColorStop(1, st[3])
          c.blocks.push({ ys, ye, g })
        }
      }
      this.cols = cols
      this.totalW = x
      this.unit = unit
    }

    sample(x, y, lamps) {
      let r = this.mode.base[0], g = this.mode.base[1], b = this.mode.base[2]
      for (const L of lamps) {
        const d = Math.hypot(x - L.x, y - L.y) / L.r
        if (d >= 1) continue
        const f = (1 - d) * (1 - d) * L.w
        r += L.c[0] * f; g += L.c[1] * f; b += L.c[2] * f
      }
      return [r, g, b]
    }

    lampsAt(t) {
      const W = this.W, H = this.H, m = this.mode
      const out = []
      for (const [c, rad, w, role, blend] of m.lights) {
        let x, y, ww = w
        if (role === 'lamp') { x = this.lamp.x * W; y = this.lamp.y * H }
        else if (role === 'warm') {
          x = (m.warm[0] + Math.sin(t * 0.05) * 0.025) * W
          y = (m.warm[1] + Math.sin(t * 0.09 + 1) * 0.04) * H
          ww = w * (0.82 + Math.sin(t * 0.21) * 0.18)
        } else { x = (m.amb[0] + Math.sin(t * 0.04) * 0.05) * W; y = (m.amb[1] + Math.cos(t * 0.05) * 0.04) * H }
        out.push({ x, y, r: rad * W, w: ww, c, blend })
      }
      return out
    }

    tick(now) {
      if (!this.running) return
      this.raf = requestAnimationFrame((t) => this.tick(t))
      if (this.last && now - this.last < (this.minDelta || 31)) return
      this.last = now
      const t = now / 1000
      if (now - this.lastPointer > 2600) {
        const m = this.mode
        this.view.tx = 0.5 + Math.sin(t * 0.11) * 0.32
        this.view.ty = (m.wallTop + m.wallBottom) / 2 + Math.sin(t * 0.07) * 0.08
        this.lamp.tx = m.lamp[0] + Math.sin(t * 0.083 + 1) * 0.22
        this.lamp.ty = m.lamp[1] + Math.cos(t * 0.061) * 0.05
      }
      this.view.x += (this.view.tx - this.view.x) * 0.07
      this.view.y += (this.view.ty - this.view.y) * 0.07
      this.lamp.x += (this.lamp.tx - this.lamp.x) * 0.035
      this.lamp.y += (this.lamp.ty - this.lamp.y) * 0.035
      const a = performance.now()
      this.draw(t)
      const cost = performance.now() - a
      this.cost = this.cost ? this.cost * 0.92 + cost * 0.08 : cost
      this.frames++
      if (this.readouts && this.frames % 8 === 0) {
        const r = this.readouts
        if (r.vx) r.vx.textContent = this.view.x.toFixed(2)
        if (r.vy) r.vy.textContent = this.view.y.toFixed(2)
        if (r.lx) r.lx.textContent = this.lamp.x.toFixed(2)
        if (r.ly) r.ly.textContent = this.lamp.y.toFixed(2)
      }
      if (this.frames % 20 === 0) {
        this.canvas.dataset.ms = this.cost.toFixed(2)
        // Adaptive guard for machines without GPU canvas: first lower resolution
        // and frame rate, then freeze on a still frame. Never hold the main thread.
        if (this.frames >= 20 && this.cost > 9 && !this.degraded) {
          this.degraded = 1; this.dprCap = 0.75; this.minDelta = 62; this.cost = 0; this.frames = 0
          this.resize()
        } else if (this.degraded === 1 && this.frames >= 20 && this.cost > 9) {
          this.degraded = 2; this.frozen = true
          this.canvas.dataset.frozen = 'true'
          this.sync()
        }
        this.canvas.dataset.degraded = String(this.degraded || 0)
      }
    }

    draw(t) {
      const { ctx, W, H, yA, yB, dpr } = this
      const m = this.mode
      const lamps = this.lampsAt(t)
      const vx = this.view.x * W, vy = this.view.y * H
      const px1 = Math.max(1, dpr)

      /* --- light field behind the wall (quarter resolution) --- */
      const l = this.lctx, lw = this.light.width, lh = this.light.height, s = lw / W
      l.globalCompositeOperation = 'source-over'
      l.globalAlpha = 1
      l.fillStyle = `rgb(${m.base[0]},${m.base[1]},${m.base[2]})`
      l.fillRect(0, 0, lw, lh)
      for (const L of lamps) {
        const g = l.createRadialGradient(L.x * s, L.y * s, 0, L.x * s, L.y * s, L.r * s)
        const [r, gg, b] = L.c
        const add = L.blend === 'lighter'
        const hot = L.c[0] > 200 && L.c[2] < 60
        g.addColorStop(0, `rgba(${r},${gg},${b},${(add ? 0.9 : 1) * L.w})`)
        g.addColorStop(hot ? 0.5 : add ? 0.35 : 0.3, `rgba(${r},${gg},${b},${(hot ? 0.85 : add ? 0.4 : 0.55) * L.w})`)
        g.addColorStop(1, `rgba(${r},${gg},${b},0)`)
        l.globalCompositeOperation = L.blend
        l.fillStyle = g
        l.fillRect(0, 0, lw, lh)
      }
      l.globalCompositeOperation = 'lighter'
      if (m.floor) {
        const g = l.createLinearGradient(0, yB * s - lh * 0.16, 0, yB * s)
        g.addColorStop(0, 'rgba(0,110,60,0)')
        g.addColorStop(1, 'rgba(70,150,40,0.5)')
        l.fillStyle = g
        l.fillRect(0, 0, lw, yB * s)
      } else {
        const g = l.createLinearGradient(0, yA * s, 0, yA * s + lh * 0.16)
        g.addColorStop(0, 'rgba(80,160,40,0.55)')
        g.addColorStop(1, 'rgba(0,110,60,0)')
        l.fillStyle = g
        l.fillRect(0, yA * s, lw, lh)
      }
      l.globalCompositeOperation = 'source-over'

      /* --- what is visible through the gaps --- */
      ctx.globalCompositeOperation = 'source-over'
      ctx.globalAlpha = 1
      ctx.imageSmoothingEnabled = true
      ctx.drawImage(this.light, 0, 0, W, H)

      /* --- columns: x moves as the seams breathe, centred so the wall does not drift --- */
      const cols = this.cols
      let delta = 0
      for (const c of cols) {
        const br = reduced ? 1 : 1 + Math.sin(t * 0.3 + c.phase) * c.amp
        c.gapNow = Math.max(1, c.gap0 * br)
        delta += c.gapNow - c.gap0
      }
      let x = -this.unit * 0.8 - delta / 2
      const front = new Path2D()
      for (const c of cols) {
        c.x = x
        for (const bl of c.blocks) front.rect(x, bl.ys, c.w, bl.ye - bl.ys)
        x += c.w + c.gapNow
      }

      /* --- front faces: anodised graphite, each block lit from its top edge --- */
      for (const c of cols) {
        if (c.x > W || c.x + c.w < 0) continue
        for (const bl of c.blocks) { ctx.fillStyle = bl.g; ctx.fillRect(c.x, bl.ys, c.w, bl.ye - bl.ys) }
      }
      const L0 = lamps[1]
      const sg = ctx.createRadialGradient(L0.x, L0.y, 0, L0.x, L0.y, L0.r * 0.85)
      sg.addColorStop(0, 'rgba(110,190,120,0.11)')
      sg.addColorStop(1, 'rgba(110,190,120,0)')
      ctx.fillStyle = sg
      ctx.fill(front)

      /* --- bevels and machined detail --- */
      const hi = new Path2D(), lo = new Path2D(), side = new Path2D(), groove = new Path2D()
      for (const c of cols) {
        if (c.x > W || c.x + c.w < 0) continue
        for (const bl of c.blocks) {
          hi.rect(c.x, bl.ys, c.w, px1)
          side.rect(c.x, bl.ys, px1, bl.ye - bl.ys)
          lo.rect(c.x, bl.ye - px1, c.w, px1)
          lo.rect(c.x + c.w - px1, bl.ys, px1, bl.ye - bl.ys)
        }
        if (c.groove > 0) {
          const bl = c.blocks[0]
          groove.rect(c.x + c.w * 0.1, bl.ys + (bl.ye - bl.ys) * c.groove, c.w * 0.8, px1)
        }
      }
      ctx.fillStyle = 'rgba(214,245,220,0.13)'; ctx.fill(hi)
      ctx.fillStyle = 'rgba(214,245,220,0.05)'; ctx.fill(side)
      ctx.fillStyle = 'rgba(0,0,0,0.55)'; ctx.fill(lo); ctx.fill(groove)
      ctx.save(); ctx.translate(0, px1); ctx.fillStyle = 'rgba(214,245,220,0.07)'; ctx.fill(groove); ctx.restore()

      /* --- seam walls seen in perspective: they close the gaps away from the viewpoint --- */
      const sidePath = new Path2D()
      for (let i = 0; i < cols.length; i++) {
        const c = cols[i]
        const xl = c.x, xr = c.x + c.w
        if (xr < -20 || xl > W + 20) continue
        if (xl > vx) {
          const room = i > 0 ? cols[i - 1].gapNow : 40
          const w = Math.min((xl - vx) * c.k, room + 0.5)
          if (w > 0.3) for (const bl of c.blocks) this.face(ctx, sidePath, xl - w, bl.ys, w, bl.ye - bl.ys, true, xl - w, (bl.ys + bl.ye) / 2, lamps, room - w)
        } else if (xr < vx) {
          const w = Math.min((vx - xr) * c.k, c.gapNow + 0.5)
          if (w > 0.3) for (const bl of c.blocks) this.face(ctx, sidePath, xr, bl.ys, w, bl.ye - bl.ys, false, xr + w, (bl.ys + bl.ye) / 2, lamps, c.gapNow - w)
        }
        for (let b = 0; b < c.blocks.length - 1; b++) {
          const ya = c.blocks[b].ye, yb = c.blocks[b + 1].ys
          const g = yb - ya
          if ((ya + yb) / 2 > vy) {
            const h = Math.min((yb - vy) * c.k * 1.2, g + 0.5)
            if (h > 0.3) this.face(ctx, sidePath, xl, yb - h, c.w, h, null, xl + c.w / 2, yb - h, lamps, g - h)
          } else {
            const h = Math.min((vy - ya) * c.k * 1.2, g + 0.5)
            if (h > 0.3) this.face(ctx, sidePath, xl, ya, c.w, h, null, xl + c.w / 2, ya + h, lamps, g - h)
          }
        }
      }

      /* --- floor or sky --- */
      if (m.floor) {
        const fh = H - yB
        const gap = Math.max(2, 3 * dpr)
        const fy = yB + gap
        const flg = ctx.createLinearGradient(0, fy, 0, H)
        flg.addColorStop(0, '#0c1913')
        flg.addColorStop(0.3, '#07110d')
        flg.addColorStop(1, '#050c09')
        ctx.fillStyle = flg
        ctx.fillRect(0, fy, W, fh)
        ctx.save()
        ctx.globalAlpha = 0.2
        const rh = Math.min(fh, (yB - yA) * 0.45)
        ctx.translate(0, yB * 2 + gap)
        ctx.scale(1, -1)
        ctx.drawImage(this.canvas, 0, yB - rh, W, rh, 0, yB - rh, W, rh)
        ctx.restore()
        ctx.globalCompositeOperation = 'lighter'
        ctx.globalAlpha = 0.38
        const row = clamp(Math.round(yB * s) - 1, 0, lh - 1)
        ctx.drawImage(this.light, 0, row, lw, 1, 0, fy, W, fh * 0.4)
        ctx.globalAlpha = 1
        ctx.globalCompositeOperation = 'source-over'
        const fade = ctx.createLinearGradient(0, fy, 0, fy + fh * 0.55)
        fade.addColorStop(0, 'rgba(6,17,12,0)')
        fade.addColorStop(0.22, 'rgba(6,17,12,0.5)')
        fade.addColorStop(1, 'rgba(6,17,12,0.96)')
        ctx.fillStyle = fade
        ctx.fillRect(0, fy, W, fh)
        ctx.globalCompositeOperation = 'lighter'
        ctx.drawImage(this.light, 0, row, lw, 1, 0, yB, W, gap)
        ctx.globalCompositeOperation = 'source-over'
      } else {
        ctx.fillStyle = '#06110c'
        ctx.fillRect(0, 0, W, yA)
        const sh = H * 0.14
        ctx.globalCompositeOperation = 'lighter'
        ctx.globalAlpha = 0.45
        const row = clamp(Math.round(yA * s) + 1, 0, lh - 1)
        ctx.drawImage(this.light, 0, row, lw, 1, 0, yA - sh, W, sh)
        ctx.globalAlpha = 1
        ctx.globalCompositeOperation = 'source-over'
        const fade = ctx.createLinearGradient(0, yA - sh, 0, yA)
        fade.addColorStop(0, 'rgba(6,17,12,1)')
        fade.addColorStop(0.35, 'rgba(6,17,12,0.9)')
        fade.addColorStop(0.7, 'rgba(6,17,12,0.6)')
        fade.addColorStop(1, 'rgba(6,17,12,0.25)')
        ctx.fillStyle = fade
        ctx.fillRect(0, yA - sh, W, sh)
        ctx.globalCompositeOperation = 'lighter'
        ctx.drawImage(this.light, 0, row, lw, 1, 0, yA - Math.max(2, 2 * dpr), W, Math.max(2, 2 * dpr))
        ctx.globalCompositeOperation = 'source-over'
      }

      /* --- bloom: only light that passes the seams, blurred by halving, composited once --- */
      const b0 = this.bloom[0]
      const bs = b0.c.width / W
      const bx = b0.x
      bx.globalCompositeOperation = 'source-over'
      bx.setTransform(1, 0, 0, 1, 0, 0)
      bx.clearRect(0, 0, b0.c.width, b0.c.height)
      bx.drawImage(this.light, 0, 0, b0.c.width, b0.c.height)
      bx.globalCompositeOperation = 'destination-out'
      bx.setTransform(bs, 0, 0, bs, 0, 0)
      bx.fill(front)
      bx.fill(sidePath)
      if (m.floor) bx.fillRect(0, yB + 3 * dpr, W, H)
      else bx.fillRect(0, 0, W, yA - 2 * dpr)
      bx.setTransform(1, 0, 0, 1, 0, 0)
      for (let i = 1; i < this.bloom.length; i++) {
        const src = this.bloom[i - 1], dst = this.bloom[i]
        dst.x.clearRect(0, 0, dst.c.width, dst.c.height)
        dst.x.drawImage(src.c, 0, 0, dst.c.width, dst.c.height)
      }
      const a = this.actx, aw = this.acc.width, ah = this.acc.height
      a.globalCompositeOperation = 'source-over'
      a.clearRect(0, 0, aw, ah)
      a.globalAlpha = 0.6; a.drawImage(this.bloom[1].c, 0, 0, aw, ah)
      a.globalCompositeOperation = 'lighter'
      a.globalAlpha = 0.9; a.drawImage(this.bloom[2].c, 0, 0, aw, ah)
      a.globalAlpha = 1; a.drawImage(this.bloom[3].c, 0, 0, aw, ah)
      a.drawImage(this.bloom[3].c, 0, 0, aw, ah)
      a.globalAlpha = 1
      ctx.globalCompositeOperation = 'lighter'
      ctx.drawImage(this.acc, 0, 0, W, H)
      ctx.globalCompositeOperation = 'source-over'
    }

    // a seam wall: dark at the front edge, catching light at the back edge
    face(ctx, path, x, y, w, h, leftSide, sx, sy, lamps, open) {
      const [r, g, b] = this.sample(sx, sy, lamps)
      const k = 0.16
      ctx.fillStyle = `rgb(${Math.min(255, 7 + r * k) | 0},${Math.min(255, 14 + g * k) | 0},${Math.min(255, 11 + b * k) | 0})`
      ctx.fillRect(x, y, w, h)
      path.rect(x, y, w, h)
      // the back edge glints when the seam is nearly open
      if (open > -0.5) {
        const k2 = 0.55
        ctx.fillStyle = `rgba(${Math.min(255, r * k2) | 0},${Math.min(255, g * k2) | 0},${Math.min(255, b * k2) | 0},0.9)`
        if (leftSide === true) ctx.fillRect(x, y, Math.min(w, this.dpr), h)
        else if (leftSide === false) ctx.fillRect(x + w - Math.min(w, this.dpr), y, Math.min(w, this.dpr), h)
      }
    }
  }

  const massesEls = Array.from(document.querySelectorAll('canvas[data-masses]'))
  const instances = []
  function initMasses() {
    for (const el of massesEls) {
      try { instances.push(new Masses(el, el.dataset.masses)) } catch (e) { /* decorative: fail silently */ }
    }
  }
  reducedMQ.addEventListener?.('change', (e) => {
    reduced = e.matches
    instances.forEach((m) => { m.sync(); if (reduced) m.draw(14) })
  })

  /* ------------------------------------------------------------------ */
  /* 2. GAUGE                                                           */
  /* ------------------------------------------------------------------ */
  const gauge = document.querySelector('[data-gauge]')
  const progress = document.querySelector('.progress-line')
  const sections = Array.from(document.querySelectorAll('[data-section]'))
  const gaugeLinks = gauge ? Array.from(gauge.querySelectorAll('a')) : []
  const needle = gauge ? gauge.querySelector('.gauge__needle') : null
  let gaugeQueued = false

  function updateGauge() {
    gaugeQueued = false
    const doc = document.documentElement
    const max = Math.max(1, doc.scrollHeight - window.innerHeight)
    const p = clamp(window.scrollY / max, 0, 1)
    if (progress) progress.style.setProperty('--p', p.toFixed(4))
    if (!sections.length) return
    const probe = window.scrollY + window.innerHeight * 0.38
    let idx = 0
    for (let i = 0; i < sections.length; i++) if (sections[i].offsetTop <= probe) idx = i
    const s = sections[idx]
    const frac = clamp((probe - s.offsetTop) / Math.max(1, s.offsetHeight), 0, 1)
    gaugeLinks.forEach((a, i) => (i === idx ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')))
    if (needle && gaugeLinks.length && gauge.offsetParent !== null) {
      const ol = gauge.querySelector('ol')
      const ys = gaugeLinks.map((a) => a.parentElement.offsetTop)
      const y0 = ys[idx], y1 = idx < ys.length - 1 ? ys[idx + 1] : ol.offsetHeight
      needle.style.setProperty('--needle', `${(y0 + (y1 - y0) * frac).toFixed(1)}px`)
    }
  }
  function queueGauge() { if (!gaugeQueued) { gaugeQueued = true; requestAnimationFrame(updateGauge) } }
  window.addEventListener('scroll', queueGauge, { passive: true })
  window.addEventListener('resize', queueGauge, { passive: true })

  /* ------------------------------------------------------------------ */
  /* 3. REVEAL                                                          */
  /* ------------------------------------------------------------------ */
  function initReveal() {
    const els = document.querySelectorAll('[data-reveal], [data-observe]')
    if (!('IntersectionObserver' in window)) { els.forEach((e) => e.classList.add('is-in')); return }
    const io = new IntersectionObserver((entries) => {
      for (const e of entries) if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target) }
    }, { rootMargin: '0px 0px -10% 0px', threshold: 0.08 })
    els.forEach((e) => io.observe(e))
  }

  initMasses()
  initReveal()
  updateGauge()
  window.__instrument = { instances }
})()
