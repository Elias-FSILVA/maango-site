import { useRef, useState } from 'react'
import { gsap, ScrollTrigger, useGSAP, reduced } from '../lib/gsap'
import { GROW, SHADE, LEAF } from '../brand'

const STEPS = [
  ['Ideia', 'Começamos ouvindo. Numa conversa mapeamos o problema, quem vai usar e o que precisa funcionar primeiro.'],
  ['Protótipo', 'Um protótipo clicável para testar com gente de verdade antes de investir na versão completa.'],
  ['Produto', 'Desenvolvimento em ciclos curtos, com entregas que você acompanha e já usa a cada etapa.'],
  ['Colheita', 'Depois do lançamento seguimos junto: suporte, métricas e novas versões conforme o negócio cresce.'],
]
const leafAt = (s) => ({ x: s.tip[0] - 104, y: s.tip[1] - 46, s: Math.max(0.15, s.leaf), o: s.leaf < 0.01 ? 0 : 1 })

// A semente vira manga conforme a rolagem (MorphSVG + ScrollTrigger com pin). Cada etapa do processo é um estágio do fruto.
export default function Grow() {
  const root = useRef(null)
  const [step, setStep] = useState(0)

  useGSAP(() => {
    const q = gsap.utils.selector(root)
    const last = GROW.length - 1
    // a folha é posicionada por um objeto intermediário (evita o svgOrigin com escala perto de zero)
    const leafEl = q('#growLeaf')[0]
    const leaf = { ...leafAt(GROW[0]) }
    const paintLeaf = () => { leafEl.setAttribute('transform', `translate(${leaf.x} ${leaf.y}) translate(104 46) scale(${leaf.s}) translate(-104 -46)`); leafEl.style.opacity = leaf.o }
    paintLeaf()
    if (reduced()) {
      // estado final, sem pin
      gsap.set('#growBody', { morphSVG: GROW[last].body }); Object.assign(leaf, leafAt(GROW[last])); paintLeaf()
      gsap.set(['#gg0'], { attr: { 'stop-color': GROW[last].c[0] } }); gsap.set(['#gg1'], { attr: { 'stop-color': GROW[last].c[1] } })
      gsap.set('#growShade', { opacity: 0.9 }); gsap.set('#growStem', { opacity: 0 }); gsap.set(q('.grow__meter i'), { scaleX: 1 })
      return
    }
    const tl = gsap.timeline({
      defaults: { ease: 'power2.inOut', duration: 1 },
      scrollTrigger: {
        trigger: root.current, start: 'top top', end: () => '+=' + window.innerHeight * 3, pin: q('.grow__pin')[0], scrub: 0.7,
        onUpdate: (st) => setStep(Math.min(last, Math.floor(st.progress * GROW.length * 0.999))),
      },
    })
    tl.to({}, { duration: 0.3 })
    GROW.slice(1).forEach((s, i) => {
      const at = 0.3 + i * 1.3
      tl.to('#growBody', { morphSVG: { shape: s.body, shapeIndex: 'auto' } }, at)
        .to('#gg0', { attr: { 'stop-color': s.c[0] } }, at)
        .to('#gg1', { attr: { 'stop-color': s.c[1] } }, at)
        .to(leaf, { ...leafAt(s), ease: 'back.inOut(1.6)', onUpdate: paintLeaf }, at)
        .to('#growStem', { opacity: s.stem, drawSVG: s.stem ? '0% 100%' : '100% 100%' }, at)
    })
    tl.to('#growShade', { opacity: 0.9, duration: 0.5 }, '-=0.5')
      .to('#growBody', { scale: 1.04, svgOrigin: '100 170', duration: 0.25, yoyo: true, repeat: 1, ease: 'sine.inOut' })
      .to({}, { duration: 0.3 })
    tl.fromTo(q('.grow__meter i'), { scaleX: 0 }, { scaleX: 1, ease: 'none', duration: tl.duration() }, 0)
    gsap.set('#growStem', { drawSVG: '0% 0%', opacity: 0 })
    // folha balança sempre, de leve
    gsap.to('#growLeafSway', { rotation: 6, svgOrigin: '104 46', duration: 2.2, ease: 'sine.inOut', yoyo: true, repeat: -1 })
    ScrollTrigger.refresh()
  }, { scope: root })

  return (
    <section ref={root} id="processo" aria-labelledby="grow-h" className="grow">
      <div className="grow__pin flex min-h-svh items-center pb-10 pt-24 max-lg:items-start max-lg:pt-20">
        <div className="mx-auto grid w-full max-w-[1320px] items-center gap-[clamp(28px,5vw,80px)] px-[var(--pad)] lg:grid-cols-[6fr_5fr]">
          <div className="grow__stage relative mx-auto aspect-square w-full max-h-[72svh] rounded-[32px] max-lg:w-[min(100%,40svh)]" aria-hidden="true">
            <svg viewBox="0 0 200 200" className="absolute inset-[6%] size-[88%] overflow-visible">
              <defs><linearGradient id="gGrow" x1="0" y1="0" x2="1" y2="1"><stop id="gg0" offset="0" stopColor={GROW[0].c[0]} /><stop id="gg1" offset="1" stopColor={GROW[0].c[1]} /></linearGradient></defs>
              <ellipse cx="100" cy="184" rx="60" ry="6" fill="#14302B" opacity=".08" />
              <path id="growStem" d="M101 112 C101 100 102 90 104 80" fill="none" stroke="#4F8F3A" strokeWidth="3.5" strokeLinecap="round" />
              <path id="growBody" d={GROW[0].body} fill="url(#gGrow)" />
              <path id="growShade" d={SHADE} fill="#F77F00" opacity="0" />
              <g id="growLeaf"><g id="growLeafSway"><path d={LEAF} fill="url(#gLeaf)" /></g></g>
            </svg>
            <div className="grow__meter"><i /></div>
          </div>
          <div>
            <h2 id="grow-h" className="font-display text-[clamp(30px,4.2vw,60px)]">Como uma ideia vira produto</h2>
            <ol className="mt-9 grid gap-1 max-lg:mt-4">
              {STEPS.map(([t, d], i) => (
                <li key={t} className={`step ${step === i ? 'is-on' : ''}`} aria-current={step === i ? 'step' : undefined}>
                  <h3>{t}</h3><p>{d}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  )
}
