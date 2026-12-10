import { useRef } from 'react'
import { gsap, ScrollTrigger, useGSAP, reduced } from '../lib/gsap'
import { BODY, SHADE, LEAF, EMAIL } from '../brand'
import { Button } from './ui'

// Pomar: mangas (o símbolo) caem, quicam e se empilham; o cursor empurra, o clique colhe mais uma.
// Física própria e mínima (círculos), sem biblioteca, pausada fora da tela.
function useOrchard(wrapRef) {
  useGSAP(() => {
    const wrap = wrapRef.current
    const cv = wrap.querySelector('canvas')
    const ctx = cv.getContext('2d')
    const pBody = new Path2D(BODY), pShade = new Path2D(SHADE), pLeaf = new Path2D(LEAF)
    const gB = ctx.createLinearGradient(0, 0, 200, 200); gB.addColorStop(0, '#FFB41F'); gB.addColorStop(1, '#F77F00')
    const gL = ctx.createLinearGradient(100, 0, 160, 50); gL.addColorStop(0, '#5E9E45'); gL.addColorStop(1, '#1F5A3A')
    let W = 0, H = 0, dpr = 1
    const resize = () => {
      dpr = Math.min(2, window.devicePixelRatio || 1); W = wrap.clientWidth; H = wrap.clientHeight
      cv.width = W * dpr; cv.height = H * dpr
    }
    resize()
    const ro = new ResizeObserver(resize); ro.observe(wrap)

    const R = () => (W < 640 ? 26 : 38) * (0.8 + Math.random() * 0.45)
    const bodies = []
    const add = (x) => {
      if (bodies.length > 46) bodies.shift()
      const r = R()
      bodies.push({ x: x ?? r + Math.random() * (W - 2 * r), y: -r - Math.random() * 60, vx: (Math.random() - 0.5) * 2, vy: 0, a: (Math.random() - 0.5) * 0.8, va: (Math.random() - 0.5) * 0.1, r })
    }
    const ptr = { x: -999, y: -999, vx: 0, vy: 0, on: false }

    const step = () => {
      const g = 0.5
      for (const b of bodies) {
        b.vy += g; b.vx *= 0.995; b.vy *= 0.995; b.va *= 0.97
        if (ptr.on) {
          const dx = b.x - ptr.x, dy = b.y - ptr.y, d = Math.hypot(dx, dy), min = b.r + 46
          if (d < min && d > 0.1) { const f = (min - d) / min; b.vx += (dx / d) * f * 3 + ptr.vx * 0.05; b.vy += (dy / d) * f * 3 + ptr.vy * 0.05; b.va += ptr.vx * 0.002 }
        }
        b.x += b.vx; b.y += b.vy; b.a += b.va
        if (b.y > H - b.r) { b.y = H - b.r; b.vy *= -0.35; b.vx *= 0.9; b.va = b.vx / b.r }
        if (b.x < b.r) { b.x = b.r; b.vx *= -0.5 }
        if (b.x > W - b.r) { b.x = W - b.r; b.vx *= -0.5 }
      }
      for (let k = 0; k < 2; k++) for (let i = 0; i < bodies.length; i++) for (let j = i + 1; j < bodies.length; j++) {
        const a = bodies[i], b = bodies[j], dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy), m = a.r + b.r
        if (d < m && d > 0.01) {
          const o = (m - d) / 2, nx = dx / d, ny = dy / d
          a.x -= nx * o; a.y -= ny * o; b.x += nx * o; b.y += ny * o
          const rv = (b.vx - a.vx) * nx + (b.vy - a.vy) * ny
          if (rv < 0) { const imp = -rv * 0.6; a.vx -= nx * imp; a.vy -= ny * imp; b.vx += nx * imp; b.vy += ny * imp; a.va -= imp * 0.01; b.va += imp * 0.01 }
        }
      }
    }
    const draw = () => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.clearRect(0, 0, W, H)
      for (const b of bodies) {
        const s = (b.r * 2.2) / 200
        ctx.save(); ctx.translate(b.x, b.y); ctx.rotate(b.a); ctx.scale(s, s); ctx.translate(-96, -100)
        ctx.fillStyle = gB; ctx.fill(pBody); ctx.globalAlpha = 0.9; ctx.fillStyle = '#F77F00'; ctx.fill(pShade); ctx.globalAlpha = 1; ctx.fillStyle = gL; ctx.fill(pLeaf)
        ctx.restore()
      }
    }
    const tick = () => { step(); draw() }

    if (reduced()) {
      for (let i = 0; i < 16; i++) add()
      bodies.forEach((b) => (b.y = Math.random() * H))
      for (let i = 0; i < 500; i++) step()
      draw()
      return () => ro.disconnect()
    }

    let started = false, running = false
    const play = (on) => { if (on === running) return; running = on; on ? gsap.ticker.add(tick) : gsap.ticker.remove(tick) }
    const st = ScrollTrigger.create({
      trigger: wrap, start: 'top 85%', end: 'bottom top',
      onToggle: (self) => {
        play(self.isActive)
        if (self.isActive && !started) {
          started = true
          const n = W < 640 ? 10 : 18
          for (let i = 0; i < n; i++) gsap.delayedCall(i * 0.12, () => add())
        }
      },
    })
    const move = (e) => {
      const r = cv.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top
      ptr.vx = x - ptr.x; ptr.vy = y - ptr.y; ptr.x = x; ptr.y = y; ptr.on = e.pointerType === 'mouse'
    }
    const leave = () => { ptr.on = false; ptr.x = ptr.y = -999 }
    const click = (e) => { const r = cv.getBoundingClientRect(); add(e.clientX - r.left) }
    wrap.addEventListener('pointermove', move); wrap.addEventListener('pointerleave', leave); wrap.addEventListener('click', click)
    return () => { play(false); st.kill(); ro.disconnect(); wrap.removeEventListener('pointermove', move); wrap.removeEventListener('pointerleave', leave); wrap.removeEventListener('click', click) }
  }, { scope: wrapRef })
}

export default function Contact() {
  const orchard = useRef(null)
  useOrchard(orchard)
  return (
    <section id="contato" className="relative bg-cream pt-[clamp(100px,13vw,170px)]">
      <div className="mx-auto grid max-w-[1320px] justify-items-center px-[var(--pad)] text-center">
        <h2 className="font-display text-[clamp(34px,4.2vw,60px)]">Conte sua ideia para a Maango</h2>
        <p className="mt-5 max-w-[34em] text-lg text-ink">Mande um e-mail com o que você quer resolver. Respondemos com os próximos passos e uma estimativa inicial.</p>
        <div className="mt-9 flex flex-col items-center gap-3.5">
          <Button href={`mailto:${EMAIL}?subject=Projeto`} size="xl" arrow>Conversar sobre um projeto</Button>
          <span className="text-[15px] text-ink">{EMAIL}</span>
        </div>
      </div>
      <div ref={orchard} className="orchard relative mt-10 h-[clamp(300px,42vh,440px)] cursor-pointer touch-pan-y">
        <canvas className="absolute inset-0 block size-full" aria-hidden="true" />
        <p className="pointer-events-none absolute left-1/2 top-2.5 -translate-x-1/2 whitespace-nowrap text-[13px] text-ink">
          <span className="max-lg:hidden">Clique para colher mais uma. Empurre as mangas com o cursor.</span><span className="lg:hidden">Toque para colher mais uma.</span>
        </p>
      </div>
    </section>
  )
}
