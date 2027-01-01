const TAU = 2 * Math.PI
const root = document.documentElement

// Each strand narrows into the code mark. Pulses use exactly the same
// curve as the underlying wire, even when the pointer bends the field.
function signal(ctx, w, h, t, mx, my, night) {
  const strands = 18
  const height = h * (0.28 + 0.07 * Math.sin(t * 1.6))
  const color = night ? '84,255,196' : '0,120,96'
  for (let i = 0; i < strands; i++) {
    const k = i / (strands - 1) - 0.5
    const phase = 3.4 * k + t * 1.15
    function ordinate(s) {
      const u = (s - 0.5) * 2
      const outer = Math.min(1, Math.abs(u) * 4)
      const bend = my * Math.exp(-(((u - mx) * 3) ** 2)) * height
      return (
        h / 2 +
        outer *
          (height *
            (0.82 * Math.sin(7 * u + phase) +
              k * Math.cos(10 * u - phase) +
              0.27 * Math.sin(u * 14 - t * 2)) +
            bend)
      )
    }
    ctx.beginPath()
    for (let j = 0; j <= 180; j++) ctx.lineTo((w * j) / 180, ordinate(j / 180))
    ctx.strokeStyle =
      'rgba(' + color + ',' + (0.16 + 0.33 * Math.cos(k * 3)) + ')'
    ctx.lineWidth = i % 6 === 0 ? 1.5 : 0.8
    ctx.stroke()
    if (i % 2) continue
    const s = (t * (0.21 + i * 0.005) + i * 0.383) % 1
    for (let j = 12; j >= 0; j--) {
      const u = s - 0.002 * j
      ctx.beginPath()
      ctx.arc(w * u, ordinate(u), j === 0 ? 2.6 : 1.6, 0, TAU)
      ctx.fillStyle = 'rgba(' + color + ',' + (1 - j / 12) + ')'
      ctx.fill()
    }
  }
}

// A torus knot with a rolling cross section. Project the wire mesh onto
// canvas in depth order so it can render on devices without WebGL.
function knot(ctx, w, h, t, mx, my, night) {
  const radius = Math.min(w, h) * 0.149
  const angle = t * 0.33 + mx * 0.85
  const pitch = 0.36 + 0.28 * Math.sin(t * 0.65) + my * 0.75
  const sin = Math.sin,
    cos = Math.cos
  const rings = []
  for (let i = 0; i < 124; i++) {
    const a = (i * TAU) / 124,
      b = a * 3 + t * 0.23
    const z0 = sin(b)
    const r = 1.64 + 0.76 * cos(b)
    const points = []
    for (let j = 0; j < 20; j++) {
      const phi = (j * TAU) / 20 + a * 2 + t * 0.55
      const tube = 0.5 + 0.1 * sin(b * 2 + t)
      const x = (r + tube * cos(phi)) * cos(a * 2 + angle)
      const y = (r + tube * cos(phi)) * sin(a * 2 + angle)
      const z = z0 + tube * sin(phi)
      const depth = z * cos(pitch) + y * sin(pitch)
      const scale = radius * (1 + depth * 0.105)
      points.push([
        w * 0.5 + x * scale,
        h * 0.5 + (y * cos(pitch) - z * sin(pitch)) * scale,
        depth,
      ])
    }
    rings.push(points)
  }
  ctx.lineWidth = 0.85
  const layers = [...rings].sort((a, b) => a[0][2] - b[0][2])
  for (const ring of layers) {
    const depth = (ring[0][2] + 2.6) / 5.2
    ctx.strokeStyle = night
      ? 'rgba(100,255,198,' + (0.14 + depth * 0.65) + ')'
      : 'rgba(0,108,99,' + (0.15 + depth * 0.62) + ')'
    ctx.beginPath()
    for (const [x, y] of ring) ctx.lineTo(x, y)
    ctx.closePath()
    if (ring[0][2] > 0.5) {
      ctx.fillStyle = night ? '#07312738' : '#daf7f138'
      ctx.fill()
    }
    ctx.stroke()
  }
  for (let j = 0; j < 20; j += 2) {
    ctx.strokeStyle = night ? '#83ffdb55' : '#00736355'
    ctx.beginPath()
    for (const ring of rings) ctx.lineTo(ring[j][0], ring[j][1])
    ctx.closePath()
    ctx.stroke()
    const [x, y] = rings[Math.floor((t * 25 + j * 15) % rings.length)][j]
    ctx.fillStyle = night ? '#befff0' : '#006f58'
    ctx.beginPath()
    ctx.arc(x, y, 2.2, 0, TAU)
    ctx.fill()
  }
}

function artwork(canvas, draw) {
  const ctx = canvas.getContext('2d')
  if (!ctx) return
  let w,
    h,
    frame,
    previous = 0,
    time = 0,
    x = 0,
    y = 0,
    tx = 0,
    ty = 0,
    visible = false
  const paused = () => root.classList.contains('paused')
  function paint() {
    ctx.clearRect(0, 0, w, h)
    draw(ctx, w, h, time, x, y, root.classList.contains('night'))
  }
  function tick(now) {
    if (now - previous >= 1000 / 48) {
      time += Math.min(0.05, (now - previous) / 1000)
      x += (tx - x) * 0.075
      y += (ty - y) * 0.075
      paint()
      previous = now
    }
    frame = requestAnimationFrame(tick)
  }
  function sync() {
    cancelAnimationFrame(frame)
    if (!visible || document.hidden || !w || !h) return
    paint()
    if (!paused()) frame = requestAnimationFrame(tick)
  }
  canvas.parentElement.addEventListener('pointermove', (event) => {
    if (paused() || event.pointerType !== 'mouse') return
    const box = canvas.getBoundingClientRect()
    tx = Math.max(-1, Math.min(1, ((event.clientX - box.x) / w) * 2 - 1))
    ty = Math.max(-1, Math.min(1, ((event.clientY - box.y) / h) * 2 - 1))
  })
  canvas.parentElement.addEventListener('pointerleave', () => {
    tx = ty = 0
  })
  new ResizeObserver(([entry]) => {
    w = entry.contentRect.width
    h = entry.contentRect.height
    const ratio = Math.min(1.6, devicePixelRatio)
    canvas.width = Math.ceil(w * ratio)
    canvas.height = Math.ceil(h * ratio)
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0)
    sync()
  }).observe(canvas)
  // The entrance clips the canvas, so track the unclipped section instead.
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting
    sync()
  }).observe(canvas.parentElement)
  new MutationObserver(sync).observe(root, { attributeFilter: ['class'] })
  document.addEventListener('visibilitychange', sync)
}

export function mountArtwork() {
  artwork(document.querySelector('.signal canvas'), signal)
  artwork(document.querySelector('.orbit'), knot)
}

