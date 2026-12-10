import { useRef } from 'react'
import { gsap, ScrollTrigger, useGSAP, lenisRef } from '../lib/gsap'

// Barra de rolagem da Maango: trilho fino à direita, polegar que amadurece de verde-folha a laranja
// conforme a página avança. Aparece ao rolar ou ao chegar perto da borda, some quando parada.
// Arrastável e clicável no trilho. Só em mouse/trackpad; no toque fica a barra nativa do sistema.
const ripe = gsap.utils.interpolate(['#4F8F3A', '#9DBE3C', '#FFB41F', '#F77F00'])
const MIN = 56

export default function Scrollbar() {
  const root = useRef(null)

  useGSAP(() => {
    const el = root.current
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) { el.remove(); return }
    document.documentElement.classList.add('has-mbar')
    const thumb = el.querySelector('.mbar__thumb')
    const leaf = el.querySelector('.mbar__leaf')
    let railH = 0, thumbH = MIN, max = 1, idle

    const measure = () => {
      railH = el.clientHeight
      max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight)
      thumbH = Math.max(MIN, (window.innerHeight / (max + window.innerHeight)) * railH)
      thumb.style.height = thumbH + 'px'
      paint()
    }
    const paint = () => {
      const p = gsap.utils.clamp(0, 1, window.scrollY / max)
      const c = ripe(p)
      gsap.set(thumb, { y: p * (railH - thumbH), '--c': c })
      gsap.set(leaf, { rotation: -20 + p * 40 })
    }
    const wake = () => {
      el.classList.add('is-on')
      clearTimeout(idle)
      idle = setTimeout(() => el.classList.contains('is-drag') || el.classList.remove('is-on'), 1200)
    }
    const st = ScrollTrigger.create({ start: 0, end: 'max', onUpdate: () => { paint(); wake() }, onRefresh: measure })
    const ro = new ResizeObserver(measure)
    ro.observe(document.body)
    measure()

    const go = (y, immediate) => {
      const l = lenisRef.current
      if (l) l.scrollTo(y, { immediate, duration: immediate ? 0 : 1.1 })
      else window.scrollTo({ top: y, behavior: immediate ? 'auto' : 'smooth' })
    }

    // arrastar o polegar
    let startY = 0, startScroll = 0
    const down = (e) => {
      e.preventDefault(); e.stopPropagation()
      thumb.setPointerCapture(e.pointerId)
      startY = e.clientY; startScroll = window.scrollY
      el.classList.add('is-drag', 'is-on')
      document.documentElement.classList.add('is-dragging')
    }
    const move = (e) => {
      if (!el.classList.contains('is-drag')) return
      const ratio = max / Math.max(1, railH - thumbH)
      go(startScroll + (e.clientY - startY) * ratio, true)
    }
    const up = (e) => {
      if (!el.classList.contains('is-drag')) return
      thumb.releasePointerCapture?.(e.pointerId)
      el.classList.remove('is-drag'); document.documentElement.classList.remove('is-dragging'); wake()
    }
    // clicar no trilho leva até ali
    const jump = (e) => {
      const r = el.getBoundingClientRect()
      const p = gsap.utils.clamp(0, 1, (e.clientY - r.top - thumbH / 2) / (railH - thumbH))
      go(p * max, false)
    }
    // chegar perto da borda direita mostra a barra
    const near = (e) => { if (window.innerWidth - e.clientX < 40) wake() }

    thumb.addEventListener('pointerdown', down)
    thumb.addEventListener('pointermove', move)
    thumb.addEventListener('pointerup', up)
    thumb.addEventListener('pointercancel', up)
    el.addEventListener('click', jump)
    window.addEventListener('pointermove', near, { passive: true })
    return () => {
      st.kill(); ro.disconnect(); clearTimeout(idle)
      window.removeEventListener('pointermove', near)
      document.documentElement.classList.remove('has-mbar')
    }
  }, { scope: root })

  return (
    <div ref={root} className="mbar" aria-hidden="true">
      <div className="mbar__thumb">
        <svg className="mbar__leaf" viewBox="100 2 56 48"><path d="M104 46C100 22 120 8 152 6c-2 26-16 38-42 42Z" /></svg>
      </div>
    </div>
  )
}
