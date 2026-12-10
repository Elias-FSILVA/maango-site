import { useRef } from 'react'
import { gsap, useGSAP, reduced } from '../lib/gsap'
import { EMAIL } from '../brand'
import { Button } from './ui'

// line-carries-colour: uma linha laranja sobe pela seção levando o fundo claro embora; cada bloco só aparece depois que a linha passa por ele
export default function Products() {
  const root = useRef(null)
  useGSAP(() => {
    const q = gsap.utils.selector(root)
    gsap.to(q('.sprout__l1'), { rotation: -8, svgOrigin: '104 104', duration: 2.4, yoyo: true, repeat: -1, ease: 'sine.inOut' })
    gsap.to(q('.sprout__l2'), { rotation: 7, svgOrigin: '101 124', duration: 2.8, yoyo: true, repeat: -1, ease: 'sine.inOut' })
    if (reduced() || window.innerWidth < 760) { gsap.set(q('.line-cover'), { display: 'none' }); return }
    const sec = root.current
    const blocks = q('[data-b]')
    const h = sec.offsetHeight
    const tl = gsap.timeline({ scrollTrigger: { trigger: sec, start: 'top 90%', end: 'top 12%', scrub: 0.4, invalidateOnRefresh: true } })
    tl.fromTo(q('.line-cover'), { clipPath: 'inset(0 0 0% 0)' }, { clipPath: 'inset(0 0 100% 0)', ease: 'none', duration: 1 }, 0)
      .fromTo(q('.line-cover i'), { top: '100%' }, { top: '0%', ease: 'none', duration: 1 }, 0)
    blocks.forEach((b) => {
      const top = b.getBoundingClientRect().top - sec.getBoundingClientRect().top
      // a linha está acima do bloco quando (1 - progresso) * altura < topo do bloco
      const at = gsap.utils.clamp(0, 0.95, 1 - top / h)
      tl.fromTo(b, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.12, ease: 'power2.out' }, at)
    })
  }, { scope: root })

  return (
    <section ref={root} id="produtos" className="relative isolate overflow-hidden bg-deep py-[clamp(100px,13vw,180px)] text-on-deep">
      <div className="line-cover" aria-hidden="true"><i /></div>
      <div className="mx-auto grid max-w-[1320px] items-center gap-[clamp(28px,5vw,80px)] px-[var(--pad)] lg:grid-cols-[6fr_5fr]">
        <div>
          <h2 data-b className="font-display text-[clamp(34px,4.2vw,60px)]">Produtos próprios, em desenvolvimento</h2>
          <p data-b className="mt-5 max-w-[32em] text-lg text-on-deep-2">Além dos projetos para clientes, a Maango cria produtos SaaS a partir de problemas que vemos se repetir em várias empresas. O primeiro está brotando.</p>
          <div data-b className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-4">
            <Button href={`mailto:${EMAIL}?subject=Aviso%20de%20lan%C3%A7amento`} variant="sun">Pedir aviso de lançamento</Button>
            <span className="text-[15px] text-on-deep-2">{EMAIL}</span>
          </div>
        </div>
        <div data-b className="sprout relative grid aspect-square place-items-center rounded-[32px]" aria-hidden="true">
          <svg viewBox="0 0 200 200" className="w-[72%] overflow-visible">
            <ellipse cx="100" cy="166" rx="70" ry="10" fill="#06140F" opacity=".35" />
            <path d="M100 152 C100 136 101 120 104 104" stroke="#5E9E45" strokeWidth="4" fill="none" strokeLinecap="round" />
            <g className="sprout__l1"><path d="M104 104 C96 86 104 70 128 66 C126 86 116 98 104 104Z" fill="#5E9E45" /></g>
            <g className="sprout__l2"><path d="M101 124 C104 108 94 96 72 96 C76 114 86 124 101 124Z" fill="#4F8F3A" /></g>
            <path d="M58 160 C58 146 78 140 100 140 122 140 142 146 142 160 Z" fill="#C7A878" />
          </svg>
          <span className="sprout__tag">Primeiro produto Maango · em desenvolvimento</span>
        </div>
      </div>
    </section>
  )
}
