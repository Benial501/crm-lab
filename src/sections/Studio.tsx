import { Icon } from '../components/Icon'
import { Reveal } from '../components/Reveal'
import { Rail } from '../components/Rail'
import { principles } from '../data/principles'
import { areaServed, founder } from '../data/site'
import './Studio.css'

/**
 * Chi sono.
 * Nessuna fotografia falsa o di repertorio: finché Christian non fornisce
 * una foto professionale reale, il segnaposto è un monogramma elegante.
 */
export function Studio() {
  return (
    <section className="band studio" id="chi-sono" aria-labelledby="chi-sono-title">
      <span id="studio" className="studio__legacy-anchor" aria-hidden="true" />
      <div className="board studio__grid">
        <div className="studio__profile card">
          <div className="studio__portrait" role="img" aria-label="Segnaposto per la fotografia professionale di Christian Maiolo">
            <span>CM</span>
            <small>Foto professionale in arrivo</small>
          </div>
          <p className="eyebrow">Chi sono</p>
          <h2 className="studio__title" id="chi-sono-title">
            Un referente diretto, dall’idea alla realizzazione.
          </h2>
          <p className="t-lead studio__text">
            Sono {founder.name}, fondatore di CRM LAB. Seguo personalmente pochi progetti alla
            volta per capire come funziona l’attività prima di progettare e sviluppare.
          </p>
          <p className="studio__text">
            Parli direttamente con me dall’analisi alla consegna: niente passaggi intermedi, niente
            team numeroso simulato. Se i tempi non consentono di seguire un nuovo progetto, te lo
            dico prima di iniziare.
          </p>
          <p className="studio__text">
            Seguo attività anche nell’area di {areaServed.join(', ')}, oltre a progetti a distanza
            quando il lavoro lo consente.
          </p>
          <a className="link studio__site" href={founder.personalSite} target="_blank" rel="noopener noreferrer">
            Visita christianmaiolo.it<Icon name="arrow" size={14} />
          </a>
        </div>

        <div>
          <p className="eyebrow">Principi di lavoro</p>
          <p className="rail-hint" aria-hidden="true">Scorri di lato <span>→</span></p>
          <Rail as="dl" desktop className="studio__facts" label="Principi di lavoro">
            {principles.map((principle, i) => (
              <Reveal key={principle.title} delay={i * 70} className="studio__fact">
                <dt>{principle.title}</dt>
                <dd>{principle.body}</dd>
              </Reveal>
            ))}
          </Rail>
        </div>
      </div>
    </section>
  )
}
