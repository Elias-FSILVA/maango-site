import { useRef } from 'react'
import { gsap, ScrollTrigger, useGSAP, reduced } from '../lib/gsap'
import { Button } from './ui'

const LINKS = [['#servicos', 'Serviços'], ['#processo', 'Como trabalhamos'], ['#produtos', 'Produtos']]

// Ao rolar, o wordmark "maango" se recolhe até sobrar só o símbolo; passar o cursor abre de novo.
export default function Nav() {
  const root = useRef(null)
  useGSAP(() => {
    const rest = root.current.querySelector('.logo__rest')
    const leaf = root.current.querySelector('.logo__leaf')
    const logo = root.current.querySelector('.logo')
    let collapsed = false
    const fast = reduced()
    const set = (c) => {
      gsap.to(rest, { width: c ? 0 : 'auto', opacity: c ? 0 : 1, duration: fast ? 0 : 0.6, ease: 'expo.out', overwrite: true })
    }
    const check = (y) => { const c = y > 120; if (c === collapsed) return; collapsed = c; root.current.classList.toggle('is-scrolled', c); set(c) }
    ScrollTrigger.create({ start: 0, end: 'max', onUpdate: (self) => check(self.scroll()) })
    check(window.scrollY)
    const enter = () => {
      if (collapsed) set(false)
      if (!fast) gsap.fromTo(leaf, { rotation: 0 }, { rotation: 14, duration: 0.18, ease: 'power2.out', yoyo: true, repeat: 1, svgOrigin: '106 46', onComplete: () => gsap.to(leaf, { rotation: 0, svgOrigin: '106 46', duration: 0.9, ease: 'elastic.out(1,0.3)' }) })
    }
    const leave = () => collapsed && set(true)
    logo.addEventListener('pointerenter', enter)
    logo.addEventListener('pointerleave', leave)
    logo.addEventListener('focus', enter)
    logo.addEventListener('blur', leave)
  }, { scope: root })

  return (
    <header ref={root} className="nav fixed inset-x-0 top-0 z-50">
      <div className="mx-auto flex max-w-[1320px] items-center gap-7 px-[var(--pad)]">
        <a className="logo mr-auto flex items-center text-deep no-underline" href="#topo" aria-label="Maango, voltar ao início">
          <svg className="size-11 overflow-visible" viewBox="0 0 200 200" aria-hidden="true">
            <use href="#mark" />
            <g className="logo__leaf"><path d="M104 46C100 22 120 8 152 6c-2 26-16 38-42 42Z" fill="url(#gLeaf)" /></g>
          </svg>
          <span className="-ml-1 flex pb-[3px] font-display text-[27px] font-bold leading-none tracking-[-0.04em]" aria-hidden="true">
            <span>m</span><span className="logo__rest inline-block overflow-hidden whitespace-nowrap">aango</span>
          </span>
        </a>
        <nav aria-label="Principal" className="max-lg:hidden">
          <ul className="flex gap-7 text-[15px] font-medium">
            {LINKS.map(([h, t]) => <li key={h}><a className="link" href={h}>{t}</a></li>)}
          </ul>
        </nav>
        <Button href="#contato" size="sm"><span className="max-sm:hidden">Conversar sobre um projeto</span><span className="sm:hidden">Contato</span></Button>
      </div>
    </header>
  )
}
