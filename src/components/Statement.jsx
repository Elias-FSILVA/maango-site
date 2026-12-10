import { useRef } from 'react'
import { gsap, SplitText, useGSAP, reduced } from '../lib/gsap'

// As palavras acendem conforme a leitura avança (word-highlight)
export default function Statement() {
  const root = useRef(null)
  useGSAP(() => {
    if (reduced()) return
    const p = root.current.querySelector('p')
    const split = SplitText.create(p, { type: 'words', wordsClass: 'w' })
    gsap.fromTo(split.words, { color: 'rgba(20,48,43,.16)' }, {
      color: (i, el) => el.closest('b') ? '#F77F00' : '#14302B', stagger: 0.1, ease: 'none',
      scrollTrigger: { trigger: p, start: 'top 80%', end: 'bottom 45%', scrub: 0.5 },
    })
    return () => split.revert()
  }, { scope: root })

  return (
    <section ref={root} aria-label="Princípios" className="py-[clamp(100px,14vw,200px)]">
      <div className="mx-auto max-w-[1320px] px-[var(--pad)]">
        <p className="say max-w-[20em] font-display text-[clamp(30px,4.2vw,62px)] font-bold leading-[1.12] tracking-[-0.03em]">
          Tecnologia <b>inovadora</b> no que faz, <b>confiável</b> no que entrega e <b>acessível</b> no jeito de explicar. Sem jargão e sem caixa-preta: você entende cada etapa do que está sendo construído.
        </p>
      </div>
    </section>
  )
}
