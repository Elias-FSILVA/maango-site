import { EMAIL } from '../brand'
import { Mark } from './ui'

export default function Footer() {
  return (
    <footer className="bg-deep pb-10 pt-14 text-on-deep">
      <div className="mx-auto grid max-w-[1320px] items-center gap-x-10 gap-y-6 px-[var(--pad)] md:grid-cols-[auto_1fr_auto]">
        <a href="#topo" aria-label="Maango, voltar ao início" className="flex items-center gap-1 font-display text-[26px] font-bold tracking-[-0.04em] no-underline"><Mark className="size-10" /><span aria-hidden="true">maango</span></a>
        <p className="font-display text-lg font-semibold text-sun">Ideias que dão fruto.</p>
        <p className="text-sm text-on-deep-2">© 2026 Maango</p>
        <ul className="col-span-full mt-4 flex flex-wrap gap-x-7 gap-y-3 border-t border-on-deep/15 pt-6 text-[15px]">
          <li><a className="link" href="#servicos">Serviços</a></li>
          <li><a className="link" href="#processo">Como trabalhamos</a></li>
          <li><a className="link" href="#produtos">Produtos</a></li>
          <li><a className="link" href={`mailto:${EMAIL}`}>{EMAIL}</a></li>
        </ul>
      </div>
    </footer>
  )
}
