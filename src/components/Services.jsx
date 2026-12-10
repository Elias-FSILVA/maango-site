import { useState } from 'react'
import { LEAF } from '../brand'
import { Mark } from './ui'

const SERVICES = [
  { t: 'Sistemas sob medida', d: 'Plataformas web feitas para o seu processo, e não o contrário: portais de clientes, painéis internos e ERPs enxutos.' },
  { t: 'Apps web e mobile', d: 'Aplicativos rápidos e acessíveis, com design próprio, para iOS, Android e navegador.' },
  { t: 'Automação de processos', d: 'Tarefas repetitivas viram fluxos que rodam sozinhos e avisam a equipe quando algo foge do esperado.' },
  { t: 'Integrações e APIs', d: 'Conectamos ERP, CRM, pagamentos e WhatsApp para os dados circularem sem retrabalho.' },
]

const ORDERS = [['#2041', 'Padaria Sol', 'ok', 'Entregue'], ['#2042', 'Mercado Lima', 'go', 'Em rota'], ['#2043', 'Café Aroma', 'wait', 'Separando'], ['#2044', 'Hortifruti Vale', 'go', 'Em rota']]

function Previews({ on }) {
  return (
    <div className="preview relative min-h-[460px] overflow-hidden rounded-[32px] bg-mist max-lg:min-h-[400px] max-sm:min-h-[360px]" aria-hidden="true">
      <div className={`pv ${on === 0 ? 'is-on' : ''}`}>
        <div className="win">
          <div className="win__bar"><i /><i /><i /><span>Painel · Pedidos</span></div>
          <div className="tbl">
            <div className="tbl__row tbl__row--h"><span>Pedido</span><span>Cliente</span><span>Status</span></div>
            {ORDERS.map(([n, c, k, s]) => <div key={n} className="tbl__row"><span className="tabular-nums">{n}</span><span>{c}</span><span className={`chip chip--${k}`}>{s}</span></div>)}
          </div>
        </div>
      </div>
      <div className={`pv ${on === 1 ? 'is-on' : ''}`}>
        <div className="phone"><div className="phone__notch" />
          <div className="phone__scr">
            <p className="font-display text-xl font-bold">Olá, Ana</p>
            <div className="phone__card"><b>Pedido #2042</b><span>Chega hoje, entre 14h e 16h</span><div className="bar"><i /></div></div>
            <div className="phone__row"><span /><span /></div><div className="phone__row"><span /><span /></div>
            <div className="phone__btn">Acompanhar entrega</div>
          </div>
        </div>
      </div>
      <div className={`pv ${on === 2 ? 'is-on' : ''}`}>
        <div className="flow">
          {['Novo pedido', 'Validar estoque', 'Emitir nota fiscal', 'Avisar cliente'].map((n, i, a) => (
            <div key={n} className="contents">
              <div className={`flow__n ${i === a.length - 1 ? 'flow__n--end' : ''}`}>{n}</div>
              {i < a.length - 1 && <div className="flow__l"><i style={{ animationDelay: `${i * 0.5}s` }} /></div>}
            </div>
          ))}
        </div>
      </div>
      <div className={`pv ${on === 3 ? 'is-on' : ''}`}>
        <div className="hub">
          <svg className="hub__lines" viewBox="0 0 400 300" preserveAspectRatio="none">
            {['M70 60 L200 150', 'M200 150 L330 60', 'M70 240 L200 150', 'M200 150 L330 240'].map((p, i) => (
              <g key={p}><path d={p} /><circle className="pulse" r="4"><animateMotion dur="2.4s" begin={`${i * 0.6}s`} repeatCount="indefinite" path={p} /></circle></g>
            ))}
          </svg>
          <div className="hub__c"><Mark className="size-16" /></div>
          {[['ERP', 17.5, 20], ['CRM', 82.5, 20], ['Pagamentos', 17.5, 80], ['WhatsApp', 82.5, 80]].map(([n, l, t]) => <span key={n} className="hub__n" style={{ left: `${l}%`, top: `${t}%` }}>{n}</span>)}
        </div>
      </div>
    </div>
  )
}

export default function Services() {
  const [on, setOn] = useState(0)
  return (
    <section id="servicos" className="py-[clamp(88px,12vw,160px)]">
      <div className="mx-auto max-w-[1320px] px-[var(--pad)]">
        <div className="mb-14 grid items-end gap-10 max-lg:mb-9 max-lg:gap-4 lg:grid-cols-[7fr_5fr]">
          <h2 className="font-display text-[clamp(34px,4.2vw,60px)]">Serviços para empresas que querem sair da planilha</h2>
          <p className="max-w-[36em] text-ink">Cada projeto começa pelo problema, não pela tecnologia. Passe o cursor ou toque em um serviço para ver um exemplo do que entregamos.</p>
        </div>
        <div className="grid items-stretch gap-[clamp(24px,4vw,64px)] lg:grid-cols-[5fr_6fr]">
          <ul className="svc border-t-[1.5px] border-deep/15">
            {SERVICES.map((s, i) => (
              <li key={s.t} className={`svc__item border-b-[1.5px] border-deep/15 ${on === i ? 'is-on' : ''}`} onPointerEnter={(e) => e.pointerType === 'mouse' && setOn(i)}>
                <button className="svc__btn" aria-expanded={on === i} aria-controls={`svc-${i}`} onClick={() => setOn(i)} onFocus={() => setOn(i)}>
                  <svg className="svc__leaf" viewBox="100 2 56 48" aria-hidden="true"><path d={LEAF} /></svg><span>{s.t}</span>
                </button>
                <div className="svc__body" id={`svc-${i}`}><div><p>{s.d}</p></div></div>
              </li>
            ))}
          </ul>
          <Previews on={on} />
        </div>
      </div>
    </section>
  )
}
