import { useRef } from 'react'
import { gsap, useGSAP, reduced, finePointer } from './gsap'

// Botão magnético: segue levemente o cursor e volta com mola (só em mouse, nunca com reduced motion)
export function useMagnet(strength = 0.28) {
  const ref = useRef(null)
  useGSAP(() => {
    const el = ref.current
    if (!el || reduced() || !finePointer()) return
    const xTo = gsap.quickTo(el, 'x', { duration: 0.5, ease: 'power3.out' })
    const yTo = gsap.quickTo(el, 'y', { duration: 0.5, ease: 'power3.out' })
    const move = (e) => {
      const r = el.getBoundingClientRect()
      xTo((e.clientX - (r.left + r.width / 2)) * strength)
      yTo((e.clientY - (r.top + r.height / 2)) * strength)
    }
    const leave = () => gsap.to(el, { x: 0, y: 0, duration: 1, ease: 'elastic.out(1, 0.35)' })
    el.addEventListener('pointermove', move)
    el.addEventListener('pointerleave', leave)
    return () => { el.removeEventListener('pointermove', move); el.removeEventListener('pointerleave', leave) }
  }, { scope: ref })
  return ref
}
