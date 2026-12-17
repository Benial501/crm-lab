import { Link } from 'react-router-dom'
import { Icon } from '../components/Icon'
import { Reveal } from '../components/Reveal'
import { Rail } from '../components/Rail'
import { services } from '../data/services'
import './Services.css'

const glyphs = ['code', 'bag', 'flow', 'panel'] as const

type ServicesProps = { onAsk: (topic: string) => void }

export function Services({ onAsk }: ServicesProps) {
  return (
    <section className="band services" id="servizi" aria-labelledby="servizi-title">
      <div className="board">
        <div className="band-head">
          <div>
            <p className="eyebrow">Servizi</p>
            <h2 className="band-head__title" id="servizi-title">Cosa posso costruire per la tua attività</h2>
          </div>
          <p className="band-head__body">
            Quattro aree principali più la manutenzione, in una fila ordinata da scorrere di lato.
            Ogni servizio ha una pagina dedicata con problemi, soluzioni, processo, esempi e
            domande frequenti.
          </p>
        </div>

        <p className="rail-hint" aria-hidden="true">Scorri di lato <span>→</span></p>
        <Rail desktop className="services__rail" label="Servizi">
          {services.map((service, i) => (
            <Reveal key={service.id} delay={i * 70} className="srv card">
              <Icon name={glyphs[i] ?? 'code'} size={26} className="glyph srv__glyph" />
              <h3 className="srv__title">{service.title}</h3>
              <p className="srv__summary">{service.summary}</p>
              <p className="srv__problem"><strong>Problema:</strong> {service.problem}</p>
              <ul className="srv__includes">
                {service.includes.slice(0, 3).map((item) => (
                  <li key={item}><Icon name="check" size={16} />{item}</li>
                ))}
              </ul>
              <p className="srv__price">{service.priceHint}</p>
              <div className="srv__actions">
                <Link to={service.href} className="btn btn--ghost">Scopri {service.title.toLowerCase()}<Icon name="arrow" size={14} className="btn__arrow" /></Link>
                <button type="button" className="link srv__ask" onClick={() => onAsk(`area:${service.id}`)}>
                  Richiedi un preventivo<Icon name="arrow" size={14} />
                </button>
              </div>
            </Reveal>
          ))}

          <Reveal delay={280} className="srv card services__maintenance">
            <p className="eyebrow">Manutenzione e assistenza</p>
            <h3 className="srv__title">Hai già un sito o un e-commerce?</h3>
            <p className="srv__summary">Aggiornamenti, copie di sicurezza, verifiche e piccole evoluzioni, anche per progetti non realizzati da CRM LAB.</p>
            <p className="srv__problem"><strong>Problema:</strong> il sito resta fermo, gli aggiornamenti si accumulano e nessuno verifica che tutto funzioni.</p>
            <p className="srv__price">Piano su preventivo dopo una verifica tecnica</p>
            <div className="srv__actions">
              <Link to="/servizi/manutenzione/" className="btn btn--ghost">Scopri la manutenzione<Icon name="arrow" size={14} className="btn__arrow" /></Link>
              <button type="button" className="link srv__ask" onClick={() => onAsk('area:manutenzione')}>Richiedi una verifica<Icon name="arrow" size={14} /></button>
            </div>
          </Reveal>
        </Rail>
      </div>
    </section>
  )
}
