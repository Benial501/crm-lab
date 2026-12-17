import { Link } from 'react-router-dom'
import { Icon } from '../components/Icon'
import { Picture } from '../components/Picture'
import { areaServed, founder, serviceLinks } from '../data/site'
import { useSectionLink } from '../hooks/useSectionLink'
import { trackEvent } from '../lib/analytics'
import './Hero.css'

const areas = [
  { icon: 'code', title: 'Siti web', body: 'Siti aziendali e landing page che portano richieste.', href: '/servizi/siti-web/' },
  { icon: 'bag', title: 'E-commerce', body: 'Negozi online costruiti sul catalogo reale.', href: '/servizi/e-commerce/' },
  { icon: 'flow', title: 'Automazioni AI', body: 'Processi ripetitivi tolti di mezzo, con controllo umano.', href: '/servizi/automazioni-ai/' },
  { icon: 'panel', title: 'Sistemi su misura', body: 'Dashboard e gestionali sui dati che hai già.', href: '/servizi/sistemi-su-misura/' },
] as const

export function Hero() {
  const goToSection = useSectionLink()

  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="hero__glow" aria-hidden="true" />
      <div className="board hero__inner">
        <div className="hero__top">
          <div className="hero__say">
            <p className="eyebrow">CRM LAB · Studio digitale indipendente</p>
            <h1 className="t-display hero__title" id="hero-title">
              Soluzioni digitali progettate intorno al tuo business.
            </h1>
            <p className="t-lead hero__lede">
              Sono {founder.name}. Progetto siti web, e-commerce, automazioni AI e sistemi su misura
              per attività e professionisti, seguendo direttamente ogni progetto dall’analisi alla
              consegna.
            </p>
            <p className="hero__area">
              Lavoro con attività tra {areaServed.join(', ')} e con progetti a distanza quando il
              lavoro lo consente.
            </p>
            <div className="hero__actions">
              <a
                href="/#contatti"
                className="btn"
                onClick={(event) => {
                  trackEvent('quote_cta_click', { placement: 'hero' })
                  goToSection('/#contatti')(event)
                }}
              >
                Richiedi un preventivo
                <Icon name="arrow" size={15} className="btn__arrow" />
              </a>
              <a href="/#progetti" className="btn btn--ghost" onClick={goToSection('/#progetti')}>
                Guarda i progetti
                <Icon name="arrow" size={15} className="btn__arrow" />
              </a>
            </div>
            <ul className="hero__proof" aria-label="Perché CRM LAB">
              <li>Referente diretto, senza passaggi intermedi</li>
              <li>Prezzi di partenza pubblici</li>
              <li>WALLT prodotto reale, concept dichiarati</li>
            </ul>
          </div>

          <div className="hero__media" aria-label="Schermate reali dei progetti CRM LAB">
            <Link to="/progetti/wallt" className="hero-shot hero-shot--main">
              <Picture
                base="/img/wallt-dashboard"
                widths={[800, 1200, 1600]}
                alt="Dashboard di WALLT, prodotto reale CRM LAB, con patrimonio, entrate, uscite e movimenti recenti."
                sizes="(min-width: 1000px) 760px, 94vw"
                loading="eager"
                fetchPriority="high"
                className="hero-shot__img"
                width={1600}
                height={1000}
              />
              <span className="hero-shot__label">WALLT · Prodotto reale</span>
            </Link>
            <Link to="/progetti/ordini-asporto" className="hero-shot hero-shot--small">
              <Picture
                base="/img/asporto-cliente"
                widths={[800, 1200, 1600]}
                alt="Schermata del concept dimostrativo Asporto per ordini da asporto."
                sizes="(min-width: 1000px) 360px, 46vw"
                className="hero-shot__img"
                width={1600}
                height={1000}
              />
              <span className="hero-shot__label">Asporto · Concept</span>
            </Link>
            <Link to="/progetti/atelier" className="hero-shot hero-shot--small hero-shot--offset">
              <Picture
                base="/img/atelier-home"
                widths={[800, 1200, 1600]}
                alt="Schermata del concept dimostrativo ATELIER, e-commerce collegato al gestionale."
                sizes="(min-width: 1000px) 360px, 46vw"
                className="hero-shot__img"
                width={1600}
                height={1000}
              />
              <span className="hero-shot__label">ATELIER · Concept</span>
            </Link>
          </div>
        </div>

        <nav className="hero__areas-wrap" aria-label="Servizi principali">
          <ul className="hero__areas">
            {areas.map((area) => (
              <li key={area.href}>
                <Link to={area.href} className="area">
                  <Icon name={area.icon} size={22} className="glyph area__glyph" />
                  <span className="area__title">{area.title}</span>
                  <span className="area__body">{area.body}</span>
                  <span className="area__more">Scopri il servizio <Icon name="arrow" size={13} /></span>
                </Link>
              </li>
            ))}
          </ul>
          <p className="hero__maintenance">
            Hai già un sito? <Link to={serviceLinks[4].href}>Manutenzione e assistenza</Link> anche
            per progetti non realizzati da CRM LAB.
          </p>
        </nav>
      </div>
    </section>
  )
}
