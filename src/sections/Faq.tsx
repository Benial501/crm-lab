import { Icon } from '../components/Icon'
import { Reveal } from '../components/Reveal'
import { assurances } from '../data/assurances'
import { faq } from '../data/faq'
import './Faq.css'

export function Faq() {
  const items = [...assurances.map((a) => ({ q: a.title, a: a.body })), ...faq]
  return (
    <section className="band faq" id="domande" aria-labelledby="domande-title">
      <div className="board">
        <div className="band-head">
          <div>
            <p className="eyebrow">Domande frequenti</p>
            <h2 className="band-head__title" id="domande-title">Prima di iniziare</h2>
          </div>
          <p className="band-head__body">
            Costi, tempi, aggiornamenti, dominio, assistenza e automazioni AI: risposte trasparenti
            prima di chiedere un preventivo.
          </p>
        </div>
        <div className="faq__list">
          {items.map((item, i) => (
            <Reveal key={item.q} delay={i * 35} className="faq__item">
              <details>
                <summary className="faq__q">
                  <span>{item.q}</span>
                  <Icon name="arrow" size={16} className="faq__mark" />
                </summary>
                <p className="faq__a">{item.a}</p>
              </details>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
