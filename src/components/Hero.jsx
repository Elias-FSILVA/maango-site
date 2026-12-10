import { useRef, useState } from 'react'
import { gsap, SplitText, useGSAP, reduced } from '../lib/gsap'
import { BODY, SHADE, LEAF } from '../brand'
import { Button, Mark } from './ui'

const STEPS = ['Testes automáticos aprovados', 'Publicado em produção', 'Cliente avisado no WhatsApp']
const Check = () => <svg viewBox="0 0 12 12" fill="none"><path d="M2.5 6.2 5 8.5l4.5-5" stroke="#FBF6EA" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>

export default function Hero() {
  const root = useRef(null)
  const loop = useRef(null)
  const [paused, setPaused] = useState(false)

  useGSAP((ctx, contextSafe) => {
    const q = gsap.utils.selector(root)
    const art = q('.hero__art')[0]
    const svg = q('#heroMango')[0]
    const calm = reduced()

    // 1. Entrada: título linha a linha, a manga se desenha, a folha brota
    const split = SplitText.create(q('.hero__h1'), { type: 'lines', mask: 'lines', autoSplit: true,
      onSplit: (self) => calm ? null : gsap.from(self.lines, { yPercent: 105, duration: 1.1, stagger: 0.09, ease: 'expo.out', delay: 0.1 }) })
    if (!calm) {
      const tl = gsap.timeline({ defaults: { ease: 'expo.out' } })
      tl.from(q('.enter-up'), { y: 24, opacity: 0, filter: 'blur(6px)', duration: 0.9, stagger: 0.08 }, 0.45)
        .from(art, { clipPath: 'inset(8% 8% 8% 8% round 48px)', duration: 1.3, ease: 'expo.inOut' }, 0)
        .from('#hmOutline', { drawSVG: '0%', duration: 1.1, ease: 'power2.inOut' }, 0.35)
        .from('.hm-fill', { opacity: 0, duration: 0.7, stagger: 0.06, ease: 'power1.out' }, 0.95)
        .from('#hmBody', { scale: 0.92, svgOrigin: '100 170', duration: 1.2, ease: 'elastic.out(1,0.5)' }, 0.95)
        .from('#hmLeaf', { scale: 0.2, rotation: -50, svgOrigin: '106 46', duration: 1.4, ease: 'elastic.out(1,0.4)' }, 1.15)
        .from(q('.deploy, .hero__hint'), { y: 16, opacity: 0, duration: 0.8, stagger: 0.1 }, 1.3)
    }

    // 2. Card de deploy: três etapas chegam 0,7 s uma após a outra, em loop
    const items = q('.deploy__steps li')
    loop.current = gsap.timeline({ repeat: -1, repeatDelay: 1.8, delay: calm ? 0 : 2.2, paused: calm })
      .set(items, { opacity: 0, x: -8 })
      .to(items, { opacity: 1, x: 0, duration: 0.5, stagger: 0.7, ease: 'power3.out' })
      .from(q('.deploy__steps i'), { scale: 0.5, duration: 0.6, stagger: 0.7, ease: 'back.out(3)' }, '<')
      .to({}, { duration: 2.4 })
    if (calm) loop.current.progress(0.99).pause()

    if (calm) return () => split.revert()

    // 3. A manga segue o cursor (mola), a luz do fundo acompanha, a folha balança com a velocidade
    const rot = gsap.quickTo('#hmAll', 'rotation', { duration: 0.9, ease: 'power3.out' })
    const mx = gsap.quickTo('#hmAll', 'x', { duration: 0.9, ease: 'power3.out' })
    const my = gsap.quickTo('#hmAll', 'y', { duration: 0.9, ease: 'power3.out' })
    const sx = gsap.quickTo('#hmShine', 'attr:cx', { duration: 0.8, ease: 'power3.out' })
    const sy = gsap.quickTo('#hmShine', 'attr:cy', { duration: 0.8, ease: 'power3.out' })
    const shx = gsap.quickTo('#hmShadowEl', 'x', { duration: 0.9, ease: 'power3.out' })
    const light = { x: 50, y: 40 }
    const lightTo = (x, y) => gsap.to(light, { x, y, duration: 1.1, ease: 'power3.out', overwrite: true,
      onUpdate: () => { art.style.setProperty('--lx', light.x + '%'); art.style.setProperty('--ly', light.y + '%') } })
    gsap.set('#hmAll', { svgOrigin: '100 170' })

    let last = { x: 0, t: 0 }, leafBusy = 0
    const onMove = contextSafe((e) => {
      const r = art.getBoundingClientRect()
      const px = gsap.utils.clamp(-1, 1, (e.clientX - (r.left + r.width / 2)) / (r.width / 2))
      const py = gsap.utils.clamp(-1, 1, (e.clientY - (r.top + r.height / 2)) / (r.height / 2))
      rot(px * 7); mx(px * 14); my(py * 8)
      sx(70 + px * 22); sy(82 + py * 18); shx(px * 10)
      lightTo(((e.clientX - r.left) / r.width) * 100, ((e.clientY - r.top) / r.height) * 100)
      const now = performance.now(), dt = Math.max(16, now - last.t)
      const v = (e.clientX - last.x) / dt
      last = { x: e.clientX, t: now }
      if (Math.abs(v) > 0.6 && now - leafBusy > 160) {
        leafBusy = now
        gsap.timeline({ overwrite: true })
          .to('#hmLeaf', { rotation: gsap.utils.clamp(-28, 28, v * 9), svgOrigin: '106 46', duration: 0.22, ease: 'power2.out' })
          .to('#hmLeaf', { rotation: 0, svgOrigin: '106 46', duration: 1.6, ease: 'elastic.out(1.1,0.22)' })
      }
    })
    const onLeave = contextSafe(() => { rot(0); mx(0); my(0); sx(70); sy(82); shx(0); lightTo(50, 40) })

    // 4. Clique: a manga pula (squash & stretch) e solta folhinhas
    const pop = contextSafe(() => {
      gsap.timeline({ overwrite: 'auto' })
        .to('#hmBody', { scaleX: 1.1, scaleY: 0.86, svgOrigin: '100 170', duration: 0.12, ease: 'power2.out' })
        .to('#hmBody', { y: -46, scaleX: 0.94, scaleY: 1.08, svgOrigin: '100 170', duration: 0.32, ease: 'power3.out' })
        .to('#hmBody', { y: 0, scaleX: 1, scaleY: 1, svgOrigin: '100 170', duration: 0.9, ease: 'bounce.out' })
      gsap.fromTo('#hmLeaf', { rotation: 0 }, { rotation: 360, svgOrigin: '106 46', duration: 1.1, ease: 'expo.out' })
      gsap.to('#hmShadowEl', { scale: 0.7, opacity: 0.5, transformOrigin: '50% 50%', duration: 0.3, yoyo: true, repeat: 1, ease: 'power2.out' })
      const r = svg.getBoundingClientRect(), a = art.getBoundingClientRect()
      for (let i = 0; i < 9; i++) {
        const el = document.createElement('div')
        el.className = 'burst'
        el.innerHTML = `<svg viewBox="100 2 56 48"><path d="${LEAF}" fill="${i % 3 ? '#4F8F3A' : '#FFB41F'}"/></svg>`
        art.appendChild(el)
        const ang = -Math.PI / 2 + (Math.random() - 0.5) * 2.4, dist = 120 + Math.random() * 160
        gsap.set(el, { x: r.left - a.left + r.width * 0.55, y: r.top - a.top + r.height * 0.22, rotation: Math.random() * 360, scale: 0.4 + Math.random() * 0.6 })
        gsap.to(el, { x: `+=${Math.cos(ang) * dist}`, y: `+=${Math.sin(ang) * dist}`, rotation: `+=${(Math.random() - 0.5) * 540}`, duration: 1.2, ease: 'expo.out' })
        gsap.to(el, { y: '+=160', opacity: 0, duration: 1, delay: 0.7, ease: 'power2.in', onComplete: () => el.remove() })
      }
    })
    const onKey = (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); pop() } }

    // 5. Respiração lenta quando ninguém mexe
    gsap.to('#hmFloat', { y: -8, duration: 2.6, ease: 'sine.inOut', yoyo: true, repeat: -1 })

    window.addEventListener('pointermove', onMove, { passive: true })
    art.addEventListener('pointerleave', onLeave)
    svg.addEventListener('click', pop)
    svg.addEventListener('keydown', onKey)
    return () => {
      split.revert()
      window.removeEventListener('pointermove', onMove)
      art.removeEventListener('pointerleave', onLeave)
      svg.removeEventListener('click', pop)
      svg.removeEventListener('keydown', onKey)
    }
  }, { scope: root })

  const togglePause = () => { const t = loop.current; if (!t) return; t.paused(!t.paused()); setPaused(t.paused()) }

  return (
    <section ref={root} id="topo" className="flex min-h-svh items-center pb-12 pt-28 max-lg:min-h-0 max-lg:pt-24">
      <div className="mx-auto grid w-full max-w-[1320px] items-center gap-[clamp(28px,4vw,64px)] px-[var(--pad)] lg:grid-cols-[5fr_6fr]">
        <div>
          <h1 className="hero__h1 font-display text-[clamp(42px,5.4vw,84px)] leading-[1] tracking-[-0.04em]">
            Software sob medida para o seu negócio dar <em className="not-italic text-orange">fruto</em>.
          </h1>
          <p className="enter-up mt-7 max-w-[34em] text-[clamp(17px,1.4vw,20px)] text-ink">
            A Maango é um estúdio de tecnologia: criamos sistemas, apps, automações e integrações para empresas, e desenvolvemos nossos próprios produtos SaaS.
          </p>
          <div className="enter-up mt-8 flex flex-wrap gap-3">
            <Button href="#contato" arrow>Conversar sobre um projeto</Button>
            <Button href="#processo" variant="ghost" magnet={false}>Como trabalhamos</Button>
          </div>
          <p className="enter-up hero__fact mt-7 flex items-center gap-2.5 text-sm text-ink">Estúdio de software brasileiro, fundado em 2026.</p>
        </div>

        <div className="hero__art relative isolate h-[min(78svh,720px)] min-h-[420px] overflow-hidden rounded-[32px] bg-deep max-lg:h-[58svh] max-lg:min-h-[360px]">
          <div className="hero__light absolute inset-0 -z-10" aria-hidden="true" />
          <div className="hero__dots absolute inset-0 -z-10" aria-hidden="true" />
          <svg id="heroMango" className="hero__mango" viewBox="-30 -30 260 260" role="button" tabIndex="0" aria-label="Símbolo da Maango. Ative para a manga pular.">
            <defs>
              <clipPath id="hmClip"><path d={BODY} /></clipPath>
              <radialGradient id="hmShineG" cx=".5" cy=".5" r=".5"><stop offset="0" stopColor="#FFF6D6" stopOpacity=".8" /><stop offset="1" stopColor="#FFF6D6" stopOpacity="0" /></radialGradient>
              <radialGradient id="hmShadowG" cx=".5" cy=".5" r=".5"><stop offset="0" stopColor="#030B08" stopOpacity=".6" /><stop offset="1" stopColor="#030B08" stopOpacity="0" /></radialGradient>
            </defs>
            <ellipse id="hmShadowEl" cx="98" cy="214" rx="70" ry="10" fill="url(#hmShadowG)" />
            <g id="hmFloat">
              <g id="hmAll">
                <g id="hmBody">
                  <path className="hm-fill" d={BODY} fill="url(#gBody)" />
                  <path className="hm-fill" d={SHADE} fill="#F77F00" opacity=".9" />
                  <g clipPath="url(#hmClip)"><ellipse id="hmShine" className="hm-fill" cx="70" cy="82" rx="48" ry="36" fill="url(#hmShineG)" /></g>
                  <path id="hmOutline" d={BODY} fill="none" stroke="#FFC651" strokeWidth="1.4" strokeLinejoin="round" opacity=".9" />
                </g>
                <g id="hmLeaf"><path d={LEAF} fill="url(#gLeaf)" /></g>
              </g>
            </g>
          </svg>
          <p className="hero__hint pointer-events-none absolute right-6 top-5 text-[13px] text-on-deep-2 max-sm:left-4 max-sm:right-auto max-sm:top-4" aria-hidden="true">
            <span className="max-lg:hidden">Mova o cursor. Clique na manga.</span><span className="lg:hidden">Toque na manga.</span>
          </p>

          <div className="deploy absolute bottom-6 left-6 w-[290px] rounded-[20px] bg-cream/95 px-[18px] pb-3.5 pt-4 text-deep shadow-[0_24px_40px_-20px_rgba(0,0,0,.55)] max-sm:inset-x-3.5 max-sm:bottom-3.5 max-sm:w-auto">
            <div className="mb-2.5 flex items-center gap-2 font-display text-sm font-bold"><Mark className="size-[22px]" />App de pedidos · versão 1.4</div>
            <ol className="deploy__steps grid gap-2 text-sm">
              {STEPS.map((s) => <li key={s} className="flex items-center gap-2.5"><i className="grid size-[18px] flex-none place-items-center rounded-full bg-leaf"><Check /></i>{s}</li>)}
            </ol>
            <button className="deploy__pause" onClick={togglePause} aria-label={paused ? 'Retomar animação do card' : 'Pausar animação do card'}>
              {paused ? <svg viewBox="0 0 10 10"><path d="M2 1l7 4-7 4z" fill="currentColor" /></svg> : <svg viewBox="0 0 10 10"><path d="M2 1h2v8H2zM6 1h2v8H6z" fill="currentColor" /></svg>}
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
