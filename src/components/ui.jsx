import { BODY, SHADE, LEAF } from '../brand'
import { useMagnet } from '../lib/useMagnet'

// Gradientes e símbolo compartilhados (um <svg> oculto no topo da página)
export function BrandDefs() {
  return (
    <svg width="0" height="0" className="absolute" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="gBody" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#FFB41F" /><stop offset="1" stopColor="#F77F00" /></linearGradient>
        <linearGradient id="gLeaf" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#5E9E45" /><stop offset="1" stopColor="#1F5A3A" /></linearGradient>
        <symbol id="mark" viewBox="0 0 200 200">
          <path d={BODY} fill="url(#gBody)" />
          <path d={SHADE} fill="#F77F00" opacity=".9" />
          <path d={LEAF} fill="url(#gLeaf)" />
        </symbol>
      </defs>
    </svg>
  )
}

export const Mark = ({ className = '' }) => (
  <svg viewBox="0 0 200 200" className={className} aria-hidden="true"><use href="#mark" /></svg>
)

export const Arrow = () => (
  <svg className="arr" viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M4 10h11m-4-5 5 5-5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
)

export function Button({ href, children, variant = '', size = '', magnet = true, arrow = false }) {
  const ref = useMagnet()
  return (
    <a ref={magnet ? ref : undefined} href={href} className={`btn ${variant && 'btn--' + variant} ${size && 'btn--' + size}`}>
      <span>{children}</span>{arrow && <Arrow />}
    </a>
  )
}
